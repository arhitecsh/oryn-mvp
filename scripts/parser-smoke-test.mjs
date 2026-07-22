import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { rmSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(tmpdir(), `oryn-parser-test-${Date.now()}`);

execFileSync(
  path.join(repoRoot, "node_modules", ".bin", "tsc"),
  [
    "lib/capture-parser.ts",
    "lib/types.ts",
    "--target",
    "ES2020",
    "--module",
    "NodeNext",
    "--moduleResolution",
    "NodeNext",
    "--outDir",
    outDir,
    "--skipLibCheck",
    "--esModuleInterop"
  ],
  { cwd: repoRoot, stdio: "inherit" }
);

const parser = await import(pathToFileURL(path.join(outDir, "capture-parser.js")).href);

function parse(text) {
  return parser.buildWorkFromCapture({ tab: "Paste", text }, "work");
}

function expectWork(text, expected) {
  const work = parse(text);
  for (const [key, value] of Object.entries(expected)) {
    assert.equal(work[key], value, `${text}: expected ${key} to be ${value}, got ${work[key]}`);
  }
  return work;
}

expectWork("21 июля у меня съемка для Dior, платят 20 000 €", {
  client: "Dior",
  date: "21 July",
  type: "Shoot",
  gross: 20000,
  currency: "EUR"
});

const hourlyRu = expectWork("Добрый день, съемка с 14:19 до 19:00, оплата 100$ за час", {
  type: "Shoot",
  startTime: "14:19",
  endTime: "19:00",
  gross: 100,
  currency: "USD",
  rateUnit: "hour"
});
assert.match(hourlyRu.notes, /Hourly rate captured/);
assert.equal(hourlyRu.client, "New client");

expectWork("Фитинг завтра, ставка 700 долларов", {
  date: "Tomorrow",
  type: "Fitting",
  gross: 700,
  currency: "USD"
});

expectWork("Option на 25 июля, 50 тысяч рублей", {
  date: "25 July",
  type: "Option",
  status: "Option",
  gross: 50000,
  currency: "RUB"
});

expectWork(
  "Привет! Съемка для Luma Studio 26 июля в Стамбуле, гонорар 1200 евро. Подтверди доступность сегодня, договор пришлют завтра.",
  {
    client: "Luma Studio",
    date: "26 July",
    type: "Shoot",
    gross: 1200,
    currency: "EUR",
    location: "Istanbul"
  }
);

expectWork("Shoot for Nike on July 21, fee €2000", {
  client: "Nike",
  date: "21 July",
  type: "Shoot",
  gross: 2000,
  currency: "EUR"
});

expectWork("Fitting tomorrow, rate $700", {
  date: "Tomorrow",
  type: "Fitting",
  gross: 700,
  currency: "USD"
});

expectWork("Option on July 25, 50000 RUB", {
  date: "25 July",
  type: "Option",
  status: "Option",
  gross: 50000,
  currency: "RUB"
});

expectWork("Shoot from 14:00 to 19:00, $100 per hour", {
  type: "Shoot",
  startTime: "14:00",
  endTime: "19:00",
  gross: 100,
  currency: "USD",
  rateUnit: "hour"
});

assert.deepEqual(parser.extractMoneyDetails("20.000 €"), {
  amount: 20000,
  currency: "EUR",
  rateUnit: "flat"
});
assert.deepEqual(parser.extractMoneyDetails("50к рублей"), {
  amount: 50000,
  currency: "RUB",
  rateUnit: "flat"
});
assert.equal(parser.isMeaningfulCaptureText("hi", "work"), false);
assert.equal(parser.isMeaningfulCaptureText("Фитинг завтра, ставка 700 долларов", "work"), true);

rmSync(outDir, { force: true, recursive: true });
console.log("Parser smoke tests passed.");
