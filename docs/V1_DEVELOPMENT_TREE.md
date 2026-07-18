# ORYN State OS — V1 Development Tree

**Version:** 1.0  
**Date:** 14 июля 2026  
**Authors:** Valeriy (founder) + Arseniy (dev)  
**Context:** Master Context v4, current prototype (Next.js 15, React 19, TypeScript, Tailwind, localStorage, mock data)

**Release constraint:** This tree supports, but does not replace,
`ROADMAP_4_MONTH_APP_STORE.md`. The V1 target is App Store submission within 16
weeks. B1-B15 alone are not release completion; iOS/TestFlight/submission work is
required in B16-B18 below. Phase estimates must be timeboxed and may overlap on
independent tracks.

---

## Общие правила дерева

- **Фаза** = крупный этап (2–6 недель)
- **Ветка (B-XXX)** = фича/feature)** = фича с понятным outcome (0.5–2 дня)
- **Лист** = атомарная подзадача (1–4 часа)
- Каждая ветка содержит: `Цель`, `Scope / Out-of-scope`, `Шаги (листья)`, `Файлы`, `Acceptance Criteria`, `Риски / Rollback`, `Dependencies`
- **Definition of Done** для каждого листа: `pnpm build && pnpm typecheck` + ручной mobile QA + обновлён `docs/01_CURRENT_STATE.md` + handoff в `handoffs/`
- **Не делать:** массовый рефакторинг, backend до Фазы 2, Telegram/Stripe/FastAPI до V1

---

# ФАЗА 1 — Frontend Transition (2–4 недели)

> **Цель:** Перевести прототип на новую грамматику: Situations, Today, Capture→draft Situation. Сохранить mock data и localStorage.

---

### B1 — Situations Data Model & Types Migration

**Цель:** Завести типы `Situation`, `Assertion`, `Entity`, `Observation`, `Watch` в `lib/types.ts`. Мигрировать mock data под новые типы.

**Scope:** Только типы и mock data. Никакого UI.

**Out-of-scope:** API, Supabase, AI, реальный парсинг.

#### Листья:

| ID | Подзадача | Описание |
|----|-----------|----------|
| B1.1 | Определить `Situation` type | По мастер-контексту: `id, title, outcome, status, assertions[], people[], money[], watches[], sourceArtifactId, confidence, createdAt, updatedAt` |
| B1.2 | Определить `Assertion` type | `id, kind (observed|inference|hypothesis|confirmed|superseded|retracted), subject, predicate, object, confidence, sourceSpan, validTime, systemTime, status` |
| B1.3 | Определить `Entity` type | `id, kind (person|org|project|payment|document|place), canonicalName, aliases[], evidence[]` |
| B1.4 | Определить `Observation` type | `id, artifactId, span, extractedText, entityRef?, assertionRef?` |
| B1.5 | Определить `Watch` type | `id, situationId, condition, dueAt, status (active|triggered|resolved), createdAt` |
| B1.6 | Определить `Artifact` type | `id, kind (text|image|voice|file), rawContent, sourceChannel, ingestedAt, metadata` |
| B1.7 | Обновить `lib/types.ts` | Экспортировать все новые типы, пометить старые (`WorkItem`, `Card`) как `@deprecated` |
| B1.8 | Мигрировать `lib/mock-data.ts` | Создать 3–4 реалистичных `Situation` с assertions, people, money, watches. Удалить старый `mockWorkItems` или оставить как `legacyMockWorkItems` для обратной совместимости |
| B1.9 | Добавить type guards / utilities | `isSituationActive()`, `getAssertionsByKind()`, `getPrimaryPerson()`, `getMoneySummary()` |

**Файлы:** `lib/types.ts`, `lib/mock-data.ts`

**Acceptance:**
- `pnpm typecheck` проходит без ошибок
- Новые типы используются в `oryn-prototype.tsx` без `any`
- Mock данные покрывают: booking, option, shoot, invoice — с разными confidence

**Риски:**
- Коллизия имен со старыми типами → использовать namespace `SituationTypes` или префикс `V1_`
- Слишком большие типы → вынести в отдельные файлы `lib/types/situation.ts` и т.д.

**Rollback:** Вернуть старый `lib/types.ts` и `lib/mock-data.ts` из git.

---

### B2 — Today Surface (Know / Decide / Do / Watch)

**Цель:** Заменить Radar на Today с четырьмя сигналами. Показывать только 3–5 элементов.

**Scope:** UI компонент `TodayScreen` + логика агрегации сигналов из Situations.

**Out-of-scope:** Реальные уведомления, push, background sync.

#### Листья:

| ID | Подзадача | Описание |
|----|-----------|----------|
| B2.1 | Создать `components/screens/TodayScreen.tsx` | Новый экспорт в `screens.tsx`. Layout: заголовок "Today", 4 секции: Know, Decide, Do, Watch |
| B2.2 | Реализовать `KnowSignal` компонент | Карточка: "Call time перенесли на 16:00" — источник assertion.confirmed, только чтение |
| B2.3 | Реализовать `DecideSignal` компонент | Карточка с выбором: "Подтвердить дату при конфликте?" — две кнопки: "Подтвердить", "Уточнить" |
| B2.4 | Реализовать `DoSignal` компонент | Карточка с подготовленным действием: "Отправить reply: 'Ок, жду call sheet'" — кнопка "Отправить" (пока только лог) |
| B2.5 | Реализовать `WatchSignal` компонент | Карточка: "Ждём договор до пятницы" — показывает dueAt, условие |
| B2.6 | Написать агрегатор `getTodaySignals(situations)` в `lib/today-signals.ts` | Правила: Know — confirmed assertions за 24ч; Decide — situations с `status: needs_decision`; Do — situations с `proposedAction`; Watch — active watches с `dueAt < 7 дней` |
| B2.7 | Заменить Radar таб на Today в `app-shell.tsx` | Bottom nav: Radar → Today (иконка календаря/галочки) |
| B2.8 | Обновить `oryn-prototype.tsx` | Добавить `todaySignals` в состояние, подписаться на изменения situations |

**Файлы:** `components/screens.tsx` (или новый `components/screens/TodayScreen.tsx`), `components/app-shell.tsx`, `components/oryn-prototype.tsx`, `lib/today-signals.ts`

**Acceptance:**
- Today открывается как первый таб
- Каждая секция показывает 0–2 сигнала из mock данных
- Decide сигнал имеет интерактивные кнопки (пока console.log)
- Нет регрессий в навигации

**Риски:**
- Слишком много сигналов → жёсткий лимит 5 всего
- Пустое состояние → показать пустой экран с подсказкой "Capture your first work message"

**Rollback:** Вернуть Radar таб, удалить TodayScreen.

---

### B3 — Capture → Draft Situation Adapter

**Цель:** Результат Capture превращается в draft Situation с source, confidence, correction UI.

**Scope:** Адаптер в `lib/capture-adapter.ts`, UI в `CaptureSheet`, сохранение в localStorage.

**Out-of-scope:** Реальный AI (Фаза 3), отправка сообщений.

#### Листья:

| ID | Подзадача | Описание |
|----|-----------|----------|
| B3.1 | Создать `lib/capture-adapter.ts` | Функция `parseCaptureToDraftSituation(text: string): DraftSituation` — обёртка над существующим `capture-parser.ts` |
| B3.2 | Определить `DraftSituation` type | `situation: Partial<Situation>, assertions: Assertion[], entities: Entity[], observations: Observation[], rawText: string, confidence: number, missingFields: string[]` |
| B3.3 | Обновить `CaptureSheet` preview | Показать: title, client, date, money, missing fields, confidence badge (high/med/low), source snippet |
| B3.4 | Добавить correction UI |Inline edit для title, client, date, money; кнопка "Add missing field"; toggle assertion kind (observed ↔ inference) |
| B3.5 | Кнопка "Save as Situation" | При подтверждении: генерировать `Situation` с `status: draft`, сохранять в `oryn-prototype.tsx` state + localStorage |
| B3.6 | Сохранить `Artifact` | Raw текст + метаданные → `artifacts` array в state |
| B3.7 | Duplicate prevention | Проверить по `sourceArtifactId` и `client+date` — не создавать дубль |
| B3.8 | Empty/cancel states | "Nothing captured yet", "Discard changes?" |

**Файлы:** `lib/capture-adapter.ts`, `components/capture-sheet.tsx`, `components/oryn-prototype.tsx`, `lib/types.ts`

**Acceptance:**
- Пользователь вводит "Beymen option tomorrow 11:30, 420/day" → видит draft Situation с client=Beymen, date=tomorrow, money=420, confidence=high
- Может отредактировать date → сохраняет исправленную версию
- При повторном вводе того же текста — не создаёт дубль
- Draft Situation появляется в списке Situations (пока не видно, ждёт B4)

**Риски:**
- Парсер ломается на русском → fallback на старый парсер + низкий confidence
- UI слишком сложный → оставить только inline edit ключевых полей

**Rollback:** Вернуть старый `CaptureSheet` без preview, парсер как был.

---

### B4 — Situation Detail Screen

**Цель:** Один сильный экран детали Situation: outcome, assertions, people, money, watches, actions, history.

**Scope:** Read-only + inline edit assertions + add watch + propose action.

**Out-of-scope:** Реальная отправка reply, календарь, платежи.

#### Листья:

| ID | Подзадача | Описание |
|----|-----------|----------|
| B4.1 | Создать `components/screens/SituationDetailScreen.tsx` | Роутинг: тап на Situation в списке → открывает деталь |
| B4.2 | Header: title, status badge, outcome, confidence | Status: `draft | active | needs_decision | waiting | resolved | archived` |
| B4.3 | Assertions panel | Список assertions с иконками kind (fact/inference/hypothesis), source snippet, confidence, кнопка "Confirm/Retract" |
| B4.4 | People panel | Связанные люди (из assertions), их role, last interaction, suggested message |
| B4.5 | Money panel | Expected / Invoiced / Received / Overdue — связанные money records |
| B4.6 | Watches panel | Активные watches, кнопка "Add watch" (модалка: условие, due date) |
| B4.7 | Actions panel | Proposed actions (reply, follow-up, calendar), кнопка "Approve" → логирует approval |
| B4.8 | History / Timeline | События: created, assertion_confirmed, watch_added, action_approved — из event log (пока mock) |
| B4.9 | Navigation: назад в Today / Situations list | Header back button + swipe back |

**Файлы:** `components/screens/SituationDetailScreen.tsx`, `components/oryn-prototype.tsx` (state для selectedSituation), `components/app-shell.tsx` (routing logic)

**Acceptance:**
- Открывается из Today сигнала (Decide/Do) и из списка Situations
- Все панели рендерятся из mock Situation
- Можно confirm/retract assertion (обновляется локально)
- Можно добавить watch (появляется в Today Watch секции)
- Нет консольных ошибок

**Риски:**
- Экран слишком тяжёлый → lazy load panels
- Нет роутинга в Next.js app router → использовать client-side state `selectedSituationId`

**Rollback:** Удалить экран, вернуть старый Card detail.

---

### B5 — People ↔ Situation Link

**Цель:** People таб показывает контакты, связанные с Situations. Тап на человека → его situations.

**Scope:** Двусторонняя связь: Situation → People, People → Situations.

**Out-of-scope:** CRM фичи, импорт контактов, синхронизация с телефоном.

#### Листья:

| ID | Подзадача | Описание |
|----|-----------|----------|
| B5.1 | Обновить `Person` type в `lib/types.ts` | Добавить `situationIds: string[]`, `lastSituationAt`, `totalMoneyExpected`, `totalMoneyReceived` |
| B5.2 | Обновить `lib/mock-data.ts` | People с привязкой к mock Situations |
| B5.3 | Обновить PeopleScreen | Список аватаров → тап → PersonDetail с: summary, situations list, money summary, suggested message |
| B5.4 | SituationDetail → тап на человека → PersonDetail | Переиспользовать PersonDetail |
| B5.5 | Агрегация в `oryn-prototype.tsx` | При создании Situation — обновить связанных people (derivation) |

**Файлы:** `lib/types.ts`, `lib/mock-data.ts`, `components/screens.tsx` (PeopleScreen, PersonDetail), `components/oryn-prototype.tsx`

**Acceptance:**
- People таб показывает 3–4 контакта из mock
- Тап открывает деталь с их situations
- Из SituationDetail можно перейти к человеку
- Деньги агрегируются корректно

**Риски:**
- Циклические зависимости типов → использовать `string[]` IDs, не объекты

**Rollback:** Вернуть старый People без связей.

---

### B6 — Money Layer ↔ Situation Link

**Цель:** Money таб показывает aggregated view + drill-down в situations. SituationDetail показывает money panel.

**Scope:** Read-only aggregation + связь Situation ↔ MoneyRecord.

**Out-of-scope:** Платежи, Stripe, инвойсы, банковские интеграции.

#### Листья:

| ID | Подзадача | Описание |
|----|-----------|----------|
| B6.1 | Обновить `MoneyRecord` type | Добавить `situationId`, `kind (expected|invoiced|received|overdue|expense)`, `currency`, `status` |
| B6.2 | Обновить `MoneySnapshot` | Вычисляется из situations: `currentBalance, monthlyTarget, confirmed, expected, pending, paid, overdue` |
| B6.3 | Обновить `lib/mock-data.ts` | MoneyRecords привязанные к mock Situations |
| B6.4 | MoneyScreen: агрегированный вид | Balance card (goal progress), раскрывающийся details: Expected, Invoiced, Received, Overdue — каждый с суммой и списком situations |
| B6.5 | SituationDetail Money panel | Показывает money records для этой situation |
| B6.6 | Тап на money record в MoneyScreen → SituationDetail | Навигация |
| B6.7 | Добавить "Mark paid" в SituationDetail (mock) | Обновляет money record status локально |

**Файлы:** `lib/types.ts`, `lib/mock-data.ts`, `components/screens.tsx` (MoneyScreen), `components/screens/SituationDetailScreen.tsx`, `components/oryn-prototype.tsx`

**Acceptance:**
- Money таб показывает balance, goal, breakdown
- Раскрытие Details показывает situations
- SituationDetail money panel синхронизирован
- "Mark paid" работает локально

**Риски:**
- Дублирование логики агрегации → вынести в `lib/money-utils.ts`

**Rollback:** Вернуть старый Money без связей.

---

## ФАЗА 2 — Backend & Supabase (4–6 недель)

> **Цель:** Перенести данные из localStorage в Supabase. Auth, RLS, API routes, sync.

---

### B7 — Supabase Schema (Artifacts, Assertions, Situations, People, Money, Watches, Events)

**Цель:** SQL миграции для всех сущностей. Включить RLS policies.

**Scope:** Только схема. Никакого кода приложения.

**Out-of-scope:** Edge Functions, Realtime, Storage (пока).

#### Листья:

| ID | Подзадача | Описание |
|----|-----------|----------|
| B7.1 | Создать проект Supabase | `valeriy-pakhomov/oryn-mvp` → new project, получить URL + anon key |
| B7.2 | Написать миграцию `001_init_schema.sql` | Таблицы: `artifacts`, `entities`, `assertions`, `situations`, `people`, `money_records`, `watches`, `events` (append-only log) |
| B7.3 | Добавить индексы | `situations.user_id`, `assertions.situation_id`, `events.aggregate_id`, `people.user_id` |
| B7.4 | Включить RLS | `ALTER TABLE ... ENABLE ROW LEVEL SECURITY` |
| B7.5 | Написать policies | `user_id = auth.uid()` для всех таблиц. `events` — insert only, select own |
| B7.6 | Добавить `updated_at` trigger | Автообновление `updated_at` на всех таблицах |
| B7.7 | Протестировать в Supabase Dashboard | SQL editor → insert тестовые rows → проверить RLS |
| B7.8 | Зафиксировать env vars | `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` в `.env.local` (не в git) |

**Файлы:** `supabase/migrations/001_init_schema.sql`, `.env.local` (local only)

**Acceptance:**
- Миграция применяется без ошибок
- RLS блокирует чужой доступ
- Индексы созданы
- Env vars работают локально

**Риски:**
- Сложные policies → начать с простых, усложнять позже
- pgvector не нужен в V1 → не добавлять

**Rollback:** `supabase db reset` локально.

---

### B8 — Supabase Auth + Client Setup

**Цель:** Email/password + magic link auth. Client в `lib/supabase/client.ts` и `lib/supabase/server.ts`.

**Scope:** Auth flow, protected routes, session persistence.

**Out-of-scope:** OAuth providers, MFA, team invites.

#### Листья:

| ID | Подзадача | Описание |
|----|-----------|----------|
| B8.1 | Установить `@supabase/supabase-js` | `pnpm add @supabase/supabase-js` |
| B8.2 | Создать `lib/supabase/client.ts` | `createBrowserClient` для клиентских компонентов |
| B8.3 | Создать `lib/supabase/server.ts` | `createServerClient` для Server Components / API routes |
| B8.4 | Создать `lib/supabase/middleware.ts` | Next.js middleware для session refresh |
| B8.5 | Добавить Auth UI | `app/auth/login/page.tsx`, `app/auth/callback/route.ts` |
| B8.6 | Защитить app | Middleware redirect unauthenticated → `/auth/login` |
| B8.7 | Добавить UserProvider в `oryn-prototype.tsx` | `user`, `session`, `signOut` в контексте |
| B8.8 | Тестировать: signup → login → refresh → logout | Все флоу работают |

**Файлы:** `lib/supabase/client.ts`, `lib/supabase/server.ts`, `lib/supabase/middleware.ts`, `app/auth/...`, `components/oryn-prototype.tsx`, `middleware.ts`

**Acceptance:**
- Новый пользователь может зарегистрироваться
- Сессия.persists после reload
- Middleware защищает `/` и API routes
- `pnpm typecheck` проходит

**Риски:**
- Cookie issues на Vercel → использовать `@supabase/ssr` пакет
- Middleware loops → тщательно тестировать matcher

**Rollback:** Удалить auth, вернуть localStorage-only прототип.

---

### B9 — API Routes (Capture, Situations, People, Money, Watches)

**Цель:** REST-ish API для CRUD операций. Заменяют localStorage вызовы.

**Scope:** `POST /api/capture`, `GET/POST/PATCH /api/situations`, `GET /api/people`, `GET /api/money`, `POST /api/watches`.

**Out-of-scope:** Realtime subscriptions, batch operations, webhooks.

#### Листья:

| ID | Подзадача | Описание |
|----|-----------|----------|
| B9.1 | Создать `app/api/capture/route.ts` | Принимает `{ text, sourceChannel }`, возвращает `DraftSituation` (пока через адаптер), сохраняет `Artifact` |
| B9.2 | Создать `app/api/situations/route.ts` | `GET` — список situations пользователя; `POST` — создать situation из draft |
| B9.3 | Создать `app/api/situations/[id]/route.ts` | `GET` — деталь; `PATCH` — обновить (assertions, status, watches) |
| B9.4 | Создать `app/api/people/route.ts` | `GET` — агрегированные people с money summary |
| B9.5 | Создать `app/api/money/route.ts` | `GET` — snapshot + records |
| B9.6 | Создать `app/api/watches/route.ts` | `POST` — создать watch; `PATCH` — resolve/trigger |
| B9.7 | Добавить валидацию (Zod) | Схемы для каждого эндпоинта |
| B9.8 | Добавить error handling | `400` validation, `401` auth, `404` not found, `500` server |
| B9.9 | Написать интеграционные тесты | `pnpm test:api` (vitest) — smoke тесты каждого эндпоинта |

**Файлы:** `app/api/.../route.ts`, `lib/validators.ts`, `tests/api/*.test.ts`

**Acceptance:**
- Все эндпоинты отвечают 200/201 на валидные запросы
- RLS работает (пользователь А не видит данные Б)
- Валидация отбраковывает плохие данные
- TypeScript типы совпадают с `lib/types.ts`

**Риски:**
- Слишком много boilerplate → использовать общий `apiHandler` wrapper
- N+1 queries → использовать `select(*, people(*))` где нужно

**Rollback:** Оставить localStorage, API routes не вызывать.

---

### B10 — localStorage → Supabase Sync + Export/Delete

**Цель:** Миграция существующих пользователей. Export/Delete для GDPR.

**Scope:** One-way sync при первом логине. Export JSON. Delete account.

**Out-of-scope:** Two-way sync, conflict resolution, offline-first.

#### Листья:

| ID | Подзадача | Описание |
|----|-----------|----------|
| B10.1 | Добавить флаг `syncedAt` в localStorage schema | `localStorage.setItem('oryn_synced_at', timestamp)` |
| B10.2 | Написать `lib/sync/local-to-supabase.ts` | Читает localStorage, POST в `/api/situations`, `/api/people`, `/api/money` |
| B10.3 | Вызвать sync при первом логине | В `UserProvider` после получения session |
| B10.4 | Показать прогресс синхронизации | Toast / индикатор "Syncing your data..." |
| B10.5 | Добавить Export кнопку в Settings | `GET /api/export` → возвращает весь JSON пользователя |
| B10.6 | Добавить Delete Account | `DELETE /api/account` → каскадное удаление + `signOut` |
| B10.7 | Тестировать: чистый пользователь → данные из localStorage появляются в Supabase | End-to-end |

**Файлы:** `lib/sync/local-to-supabase.ts`, `app/api/export/route.ts`, `app/api/account/route.ts`, `components/screens/SettingsScreen.tsx` (новый), `components/oryn-prototype.tsx`

**Acceptance:**
- Существующий пользователь (с localStorage) логинится → данные появляются в Supabase
- Export возвращает валидный JSON со всеми данными
- Delete account удаляет всё и логаутит
- Нет дублей при повторной синхронизации

**Риски:**
- Большие данные → чанки по 50 записей
- Конфликты ID → использовать UUID v7 для новых, старые ID мапить

**Rollback:** Отключить sync флагом, оставить localStorage.

---

## ФАЗА 3 — AI Integration (2–3 недели)

> **Цель:** Заменить локальный парсер на OpenAI structured extraction. Fallback на локальный.

---

### B11 — OpenAI Capture Endpoint + Structured Output

**Цель:** `POST /api/ai/capture` → OpenAI → возвращает `DraftSituation` с assertions, entities, confidence.

**Scope:** Один эндпоинт, один промпт, JSON schema валидация.

**Out-of-scope:** Multi-provider, routing, fine-tuning, RAG.

#### Листья:

| ID | Подзадача | Описание |
|----|-----------|----------|
| B11.1 | Установить `openai` SDK | `pnpm add openai zod` |
| B11.2 | Создать `lib/ai/prompts/capture-extraction.md` | Промпт: система → извлечь observations, entities, assertions, situation draft. Output: JSON schema (Zod) |
| B11.3 | Определить Zod схему `AICaptureOutput` | `situationDraft, assertions[], entities[], observations[], confidence, missingFields[]` |
| B11.4 | Создать `app/api/ai/capture/route.ts` | Принимает `{ text, locale? }`, вызывает OpenAI `chat.completions.create` с `response_format: { type: "json_schema" }`, валидирует через Zod |
| B11.5 | Добавить `OPENAI_API_KEY` в `.env.local` | Не в git |
| B11.6 | Обновить `lib/capture-adapter.ts` | Попробовать AI → при успехе вернуть результат; при ошибке → fallback на локальный парсер |
| B11.7 | Добавить логирование prompt/response (без PII) | `console.log('[AI] capture', { tokens, latency, confidence })` |
| B11.8 | Тестировать на 20 RU/EN примерах | Сохранить fixtures в `tests/fixtures/capture-examples.json` |

**Файлы:** `lib/ai/prompts/capture-extraction.md`, `lib/ai/schemas.ts`, `app/api/ai/capture/route.ts`, `lib/capture-adapter.ts`, `.env.local`

**Acceptance:**
- AI возвращает валидный JSON по схеме
- Confidence коррелирует с качеством извлечения
- Fallback работает при ошибке API / таймауте / невалидном JSON
- PII не логируется

**Риски:**
- Высокая стоимость / latency → кэшировать одинаковые запросы (hash текста), таймаут 10с
- Галлюцинации → низкий confidence → UI показывает "Low confidence, please review"

**Rollback:** `lib/capture-adapter.ts` использует только локальный парсер.

---

### B12 — Parser Fallback + Confidence / Correction UI

**Цель:** Плавный UX когда AI ошибается. Пользователь видит confidence, может исправить.

**Scope:** UI индикаторы, inline correction, сохранение исправлений как user-confirmed assertions.

**Out-of-scope:** Обучение на коррекциях, active learning.

#### Листья:

| ID | Подзадача | Описание |
|----|-----------|----------|
| B12.1 | Добавить confidence badge в CaptureSheet preview | High (зеленый) / Medium (жёлтый) / Low (красный) |
| B12.2 | Показать source snippet для каждого assertion | "From your message: 'Beymen option tomorrow'" |
| B12.3 | Inline edit assertion kind | Toggle: Observed ↔ Inference ↔ Hypothesis |
| B12.4 | Кнопка "Confirm" на assertion | Меняет `kind: 'user_confirmed'`, сохраняет в situation |
| B12.5 | Сохранять коррекции как events | `user.corrected` event в local event log (потом в Supabase) |
| B12.6 | Показать "AI may be wrong" banner при low confidence | Неблокирующий, dismissible |
| B12.7 | Добавить "Report bad extraction" → отправляет в админку (пока console) | Для сбора датасета |

**Файлы:** `components/capture-sheet.tsx`, `components/screens/SituationDetailScreen.tsx`, `lib/types.ts` (event types), `components/oryn-prototype.tsx`

**Acceptance:**
- Low confidence capture показывает banner
- Пользователь может изменить date/client/money inline
- Confirmation меняет assertion kind
- Коррекции сохраняются и переживают reload

**Риски:**
- UI перегружен → скрыть advanced correction за "More options"

**Rollback:** Убрать confidence UI, оставить только save/discard.

---

## ФАЗА 4 — Security, QA, Launch (2–3 недели)

> **Цель:** Production-ready release candidate. Security baseline,
> observability, TestFlight-oriented usage, and blocker fixes before launch.

---

### B13 — Sentry + PostHog Integration

**Цель:** Error tracking + product analytics.

**Scope:** Client + server error capture. Key events: capture_completed, situation_created, watch_triggered, correction_made.

**Out-of-scope:** Complex funnels, A/B testing.

#### Листья:

| ID | Подзадача | Описание |
|----|-----------|----------|
| B13.1 | Создать проекты в Sentry и PostHog | Получить DSN / API keys |
| B13.2 | Установить `@sentry/nextjs`, `posthog-js` | `pnpm add @sentry/nextjs posthog-js` |
| B13.3 | Настроить `sentry.client.config.ts`, `sentry.server.config.ts` | `tracesSampleRate: 0.1`, `profilesSampleRate: 0.1` |
| B13.4 | Настроить `posthog.init` в `lib/analytics.ts` | `capture('capture_completed', { confidence, locale })` и т.д. |
| B13.5 | Добавить `NEXT_PUBLIC_SENTRY_DSN`, `NEXT_PUBLIC_POSTHOG_KEY` в env | |
| B13.6 | Протестировать: бросить ошибку → видно в Sentry; сделать capture → видно в PostHog | |

**Файлы:** `sentry.*.config.ts`, `lib/analytics.ts`, `components/capture-sheet.tsx`, `components/oryn-prototype.tsx`, `.env.local`

**Acceptance:**
- Ошибки попадают в Sentry с source maps
- Ключевые события в PostHog
- Нет PII в событиях

**Риски:**
- Ad blockers блокируют PostHog → не критично для release candidate

**Rollback:** Удалить пакеты, оставить console.log.

---

### B14 — Loading / Empty / Error / Offline States

**Цель:** Production-grade UX для всех состояний.

**Scope:** Каждый экран и действие.

**Out-of-scope:** Service Worker, полноценный offline mode.

#### Листья:

| ID | Подзадача | Описание |
|----|-----------|----------|
| B14.1 | Skeleton loaders для Today, Situations, People, Money | `components/ui/Skeleton.tsx` |
| B14.2 | Empty states с CTA | "No situations yet — Capture your first work message" |
| B14.3 | Error boundaries на каждый таб | `components/ui/ErrorBoundary.tsx` → fallback UI + "Retry" |
| B14.4 | Toast система | `components/ui/Toast.tsx` — success/error/info |
| B14.5 | Offline detection | `navigator.onLine` listener → banner "You're offline, changes will sync later" |
| B14.6 | Retry логика для API вызовов | `lib/api/retry.ts` — exponential backoff 3 раза |
| B14.7 | Проверить все флоу: clean install → first capture → error → offline → online | |

**Файлы:** `components/ui/Skeleton.tsx`, `components/ui/ErrorBoundary.tsx`, `components/ui/Toast.tsx`, `lib/api/retry.ts`, `components/oryn-prototype.tsx`, `components/capture-sheet.tsx`, `components/screens/*`

**Acceptance:**
- Каждый экран имеет skeleton при загрузке
- Empty state с CTA на всех основных вкладках
- Error boundary перехватывает краш без белого экрана
- Offline баннер появляется и исчезает корректно
- Retry работает на сетевых ошибках

**Риски:**
- Слишком много toasts → очередь, максимум 3 одновременно

**Rollback:** Убрать boundary, вернуть простые экраны.

---

### B15 — 5–10 User Testing + Fixes

**Цель:** Провести закрытое тестирование с реальными креаторами, собрать фидбек, исправить критические баги.

**Scope:** Скрипт тестирования, сессии, triage багов, hotfixes.

**Out-of-scope:** Новые фичи, редизайн.

#### Листья:

| ID | Подзадача | Описание |
|----|-----------|----------|
| B15.1 | Написать `docs/10_USER_TESTING_SCRIPT.md` | Скрипт: 8 вопросов, задачи, metric capture |
| B15.2 | Собрать 5–10 реальных креаторов | Telegram/Instagram outreach, 30–45 мин сессия |
| B15.3 | Записать сессии (screen + audio) | Согласие на запись обязательно |
| B15.4 | Triage багов в `handoffs/testing-bugs.md` | Категории: blocker / major / minor |
| B15.5 | Hotfix blockers в той же ветке | Без новых фич |
| B15.6 | Измерить метрики | Time to First Value, Capture completion, Correction rate, Rescue rate, D1/D7 retention |
| B15.7 | Написать `handoffs/V1_TESTING_REPORT.md` | Резюме, quotes, метрики, рекомендации |

**Файлы:** `docs/10_USER_TESTING_SCRIPT.md`, `handoffs/testing-bugs.md`, `handoffs/V1_TESTING_REPORT.md`

**Acceptance:**
- Минимум 5 завершённых сессий
- Все blocker баги исправлены
- Метрики записаны
- Отчёт готов для ревью с командой

**Риски:**
- Мало участников → продлить набор, не снижать бар
- Субъективный фидбек → фокус на поведенческих метриках

**Rollback:** Отложить релиз, вернуться к Фазе 4 QA.

---

## ФАЗА 5 — iOS & App Store Launch (overlapping, complete by week 16)

> **Цель:** Превратить reliable core в публичную iPhone V1 и отправить её в App
> Store в пределах четырёх месяцев.

### B16 — iOS Shell + TestFlight

**Цель:** Выбрать и реализовать минимальный production iOS shell, signing,
permissions и TestFlight distribution.

**Acceptance:** clean install открывает основной flow; auth/session работают;
safe areas и keyboard проверены; signed build доступен в TestFlight.

### B17 — Notifications + Minimal Widget

**Цель:** Доставлять только material Watch changes и дать один полезный widget с
quick Capture/следующим важным состоянием.

**Acceptance:** push permission и delivery работают; duplicate triggers
предотвращены; widget обновляется; причины уведомления понятны; quiet behavior
проверено.

### B18 — Security, Legal, Store Submission

**Цель:** Privacy/security review, export/delete verification, App Store assets,
privacy labels, reviewer account, final build и submission.

**Acceptance:** нет известных critical security/data-loss issues; launch
checklist подписан Валерием и Арсением; приложение отправлено на App Review до
конца недели 16.

---

## Cross-cutting — Engineering Rules

### Anti-goals (не делаем в V1)
- ORYN не становится generic CRM
- ORYN не становится бухгалтерией или банком
- ORYN не становится общим AI-чатом
- ORYN не требует постоянного ручного заполнения
- ORYN не выполняет high-stakes actions скрыто
- ORYN не строит экосистему устройств до сильного core

### Workflow (по мастер-контексту)
1. Прочитать README, AGENTS/CLAUDE, current state, decisions, архитектуру, data model, UI spec, последний handoff
2. Проверить реальный repo и текущую branch
3. Сформулировать задачу: outcome, scope, out-of-scope, files, risks, acceptance
4. Создать отдельную branch (`feature/B1-situations-types`)
5. Минимальное изменение без массового рефactor
6. `pnpm install && pnpm build && pnpm typecheck && pnpm test`
7. Ручной mobile QA (iPhone viewport, safe-area, sheet)
8. Проверить loading/empty/error/correction states
9. Обновить `docs/01_CURRENT_STATE.md`, decisions, handoff
10. PR с summary, screenshots, QA, risks, rollback
11. Merge только после review и working preview

### Git rules
- GitHub — единственный source of truth
- Small commits с понятным intent
- Никаких secrets, generated dumps, user data, local env в git
- Одна PR = одна логическая задача (одна ветка B-XXX)
- Не удалять working flow до проверенного migration path

### Definition of Done (для каждого листа)
- Acceptance criteria выполнены
- `pnpm build` и `pnpm typecheck` проходят
- Основной mobile flow проверен вручную
- Нет regression в Capture и навигации
- Raw source отделён от interpretation
- AI output typed, editable, source-linked
- High-impact action не может выполниться без approval
- Loading/empty/error/retry states существуют
- No secrets/data leakage
- Docs/handoff обновлены
- Rollback понятен

### Role reminder (AI assistant)
- Verify repo before coding
- Keep tasks small (0.5–2 дня)
- Tell the truth about timelines/architecture
- Protect from rewrites, scope explosion, security debt, AI spaghetti
- Never claim "done" without verification

---

### Процесс
1. Открыть этот файл, выбрать следующую ветку B-XXX
2. Разбить на листья, назначить исполнителя
3. Создать branch `feature/BXXX-short-name`
4. Реализовать листья по очереди
5. PR → review → merge
6. Обновить `docs/01_CURRENT_STATE.md` + handoff

### Приоритет веток внутри фазы
- Фаза 1: B1 → B2 → B3 → B4 → B5 → B6
- Фаза 2: B7 → B8 → B9 → B10
- Фаза 3: B11 → B12
- Фаза 4: B13 → B14 → B15
- Фаза 5: B16 → B17 → B18 (частично параллельно Фазам 3–4)

### Чек-лист перед стартом каждой фазы
- [ ] Предыдущая фаза merged и задеплоена на preview
- [ ] `pnpm build && pnpm typecheck` зелёные
- [ ] Docs обновлены
- [ ] Handoff записан

---

**Конец файла. Версия 1.0. Обновлять при каждом meaningful change.**
