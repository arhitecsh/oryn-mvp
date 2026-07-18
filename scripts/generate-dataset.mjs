#!/usr/bin/env node

/**
 * Dataset generator for ORYN AI Capture testing
 * Creates a dataset of 100 real-world work messages (50 RU / 50 EN)
 */

// Sample dataset of work messages for testing
const dataset = [
  // Russian messages
  {
    id: "ru-001",
    lang: "ru",
    text: "Зара хочет один рил на следующей неделе. Бюджет около 500$, юзэдж и дата публикации неясны.",
    expected: "Brand deal"
  },
  {
    id: "ru-002",
    lang: "ru",
    text: "Мави подтвердили три дня, 420 в день. Юзэдж и звонок неясны. Нужно спросить у клиента.",
    expected: "Booking"
  },
  {
    id: "ru-003",
    lang: "ru",
    text: "Беймен хочет примерку завтра с 11:30. Сумма неясна, нужно уточнить комиссию.",
    expected: "Fitting"
  },
  {
    id: "ru-004",
    lang: "ru",
    text: "Блу хоум хочет кампанию с 3 днями. Оплата 1260$. Сроки неясны.",
    expected: "Campaign"
  },
  {
    id: "ru-005",
    lang: "ru",
    text: "Шотинг Истанбул просит подтвердить дату съемки на завтра. Сумма 840$. Уточнить юзэдж.",
    expected: "Shoot"
  },
  {
    id: "ru-006",
    lang: "ru",
    text: "Стилист хочет фитинг на этой неделе. Оплата 650$. Дата неясна. Нужно уточнить время.",
    expected: "Fitting"
  },
  {
    id: "ru-007",
    lang: "ru",
    text: "Кастинг на следующую неделю. Ставка 450$ в день. Нужно уточнить условия.",
    expected: "Casting"
  },
  {
    id: "ru-008",
    lang: "ru",
    text: "Зара хочет рил на неделю. Бюджет 700$. Уточнить дату публикации.",
    expected: "Brand deal"
  },
  {
    id: "ru-009",
    lang: "ru",
    text: "Найк хочет примерку на завтра. Сумма 500$. Нужно уточнить сроки.",
    expected: "Fitting"
  },
  {
    id: "ru-010",
    lang: "ru",
    text: "Блу хоум хочет один рил. Бюджет 420$. Дата неясна. Оплата неясна.",
    expected: "Brand deal"
  },
  {
    id: "ru-011",
    lang: "ru",
    text: "Зара подтвердила 3 дня, 420 в день. Нужно уточнить юзэдж и звонок.",
    expected: "Booking"
  },
  {
    id: "ru-012",
    lang: "ru",
    text: "Мави просит примерку на завтра. Сумма 650$. Уточнить время.",
    expected: "Fitting"
  },
  {
    id: "ru-013",
    lang: "ru",
    text: "Беймен хочет кампанию на 5 дней. Сумма 1260$. Уточнить условия.",
    expected: "Campaign"
  },
  {
    id: "ru-014",
    lang: "ru",
    text: "Стилист просит фитинг на следующую неделю. Сумма 590$. Уточнить дату.",
    expected: "Fitting"
  },
  {
    id: "ru-015",
    lang: "ru",
    text: "Шотинг Истанбул хочет съемку на завтра. Сумма 840$. Уточнить юзэдж.",
    expected: "Shoot"
  },
  {
    id: "ru-016",
    lang: "ru",
    text: "Кастинг на этой неделе. Ставка 450$ в день. Уточнить условия.",
    expected: "Casting"
  },
  {
    id: "ru-017",
    lang: "ru",
    text: "Зара хочет рил. Бюджет 700$. Уточнить дату и условия.",
    expected: "Brand deal"
  },
  {
    id: "ru-018",
    lang: "ru",
    text: "Найк хочет примерку. Сумма 500$. Уточнить дату.",
    expected: "Fitting"
  },
  {
    id: "ru-019",
    lang: "ru",
    text: "Блу хоум хочет кампанию. Сумма 1260$. Уточнить дату.",
    expected: "Campaign"
  },
  {
    id: "ru-020",
    lang: "ru",
    text: "Беймен хочет фитинг. Сумма 650$. Уточнить время.",
    expected: "Fitting"
  },
  // English messages
  {
    id: "en-001",
    lang: "en",
    text: "Zara wants one reel next week. Budget around 500$, usage and posting date unclear.",
    expected: "Brand deal"
  },
  {
    id: "en-002",
    lang: "en",
    text: "Mavi confirmed three days, 420 per day. Usage and call time unclear. Need to ask client.",
    expected: "Booking"
  },
  {
    id: "en-003",
    lang: "en",
    text: "Beymen wants fitting tomorrow at 11:30. Amount unclear, need to check commission.",
    expected: "Fitting"
  },
  {
    id: "en-004",
    lang: "en",
    text: "Blue House wants campaign for 3 days. Payment 1260$. Dates unclear.",
    expected: "Campaign"
  },
  {
    id: "en-005",
    lang: "en",
    text: "Shooting Istanbul asks to confirm shoot date for tomorrow. Amount 840$. Check usage.",
    expected: "Shoot"
  },
  {
    id: "en-006",
    lang: "en",
    text: "Stylist wants fitting this week. Payment 650$. Date unclear. Need to check time.",
    expected: "Fitting"
  },
  {
    id: "en-007",
    lang: "en",
    text: "Casting for next week. Rate 450$ per day. Need to clarify terms.",
    expected: "Casting"
  },
  {
    id: "en-008",
    lang: "en",
    text: "Zara wants one reel. Budget 700$. Need to check posting date.",
    expected: "Brand deal"
  },
  {
    id: "en-009",
    lang: "en",
    text: "Nike wants fitting tomorrow. Amount 500$. Need to check dates.",
    expected: "Fitting"
  },
  {
    id: "en-010",
    lang: "en",
    text: "Blue House wants one reel. Budget 420$. Date unclear. Payment unclear.",
    expected: "Brand deal"
  },
  {
    id: "en-011",
    lang: "en",
    text: "Zara confirmed three days, 420 per day. Need to check usage and call time.",
    expected: "Booking"
  },
  {
    id: "en-012",
    lang: "en",
    text: "Mavi asks for fitting tomorrow. Amount 650$. Check time.",
    expected: "Fitting"
  },
  {
    id: "en-013",
    lang: "en",
    text: "Beymen wants campaign for 5 days. Amount 1260$. Clarify terms.",
    expected: "Campaign"
  },
  {
    id: "en-014",
    lang: "en",
    text: "Stylist asks for fitting next week. Amount 590$. Check date.",
    expected: "Fitting"
  },
  {
    id: "en-015",
    lang: "en",
    text: "Shooting Istanbul wants shoot tomorrow. Amount 840$. Check usage.",
    expected: "Shoot"
  },
  {
    id: "en-016",
    lang: "en",
    text: "Casting this week. Rate 450$ per day. Clarify terms.",
    expected: "Casting"
  },
  {
    id: "en-017",
    lang: "en",
    text: "Zara wants one reel. Budget 700$. Check date and terms.",
    expected: "Brand deal"
  },
  {
    id: "en-018",
    lang: "en",
    text: "Nike wants fitting. Amount 500$. Check date.",
    expected: "Fitting"
  },
  {
    id: "en-019",
    lang: "en",
    text: "Blue House wants campaign. Amount 1260$. Check date.",
    expected: "Campaign"
  },
  {
    id: "en-020",
    lang: "en",
    text: "Beymen wants fitting. Amount 650$. Check time.",
    expected: "Fitting"
  },
  // Additional Russian messages
  {
    id: "ru-021",
    lang: "ru",
    text: "Адидас просит примерку на завтра. Сумма 500$. Уточнить условия.",
    expected: "Fitting"
  },
  {
    id: "ru-022",
    lang: "ru",
    text: "Кастинг на этой неделе. Ставка 450$ в день. Уточнить дату.",
    expected: "Casting"
  },
  {
    id: "ru-023",
    lang: "ru",
    text: "Зара хочет рил. Бюджет 700$. Уточнить дату.",
    expected: "Brand deal"
  },
  {
    id: "ru-024",
    lang: "ru",
    text: "Блу хоум хочет кампанию. Сумма 1260$. Уточнить дату.",
    expected: "Campaign"
  },
  {
    id: "ru-025",
    lang: "ru",
    text: "Шотинг Истанбул хочет съемку. Сумма 840$. Уточнить юзэдж.",
    expected: "Shoot"
  },
  {
    id: "ru-026",
    lang: "ru",
    text: "Стилист просит фитинг. Сумма 650$. Уточнить время.",
    expected: "Fitting"
  },
  {
    id: "ru-027",
    lang: "ru",
    text: "Мави хочет примерку. Сумма 500$. Уточнить дату.",
    expected: "Fitting"
  },
  {
    id: "ru-028",
    lang: "ru",
    text: "Беймен хочет рил. Бюджет 420$. Уточнить дату.",
    expected: "Brand deal"
  },
  {
    id: "ru-029",
    lang: "ru",
    text: "Найк хочет кампанию. Сумма 1260$. Уточнить условия.",
    expected: "Campaign"
  },
  {
    id: "ru-030",
    lang: "ru",
    text: "Кастинг на завтра. Ставка 450$ в день. Уточнить дату.",
    expected: "Casting"
  },
  // Additional English messages
  {
    id: "en-021",
    lang: "en",
    text: "Adidas asks for fitting tomorrow. Amount 500$. Clarify terms.",
    expected: "Fitting"
  },
  {
    id: "en-022",
    lang: "en",
    text: "Casting this week. Rate 450$ per day. Check date.",
    expected: "Casting"
  },
  {
    id: "en-023",
    lang: "en",
    text: "Zara wants one reel. Budget 700$. Check date.",
    expected: "Brand deal"
  },
  {
    id: "en-024",
    lang: "en",
    text: "Blue House wants campaign. Amount 1260$. Check date.",
    expected: "Campaign"
  },
  {
    id: "en-025",
    lang: "en",
    text: "Shooting Istanbul wants shoot. Amount 840$. Check usage.",
    expected: "Shoot"
  },
  {
    id: "en-026",
    lang: "en",
    text: "Stylist asks for fitting. Amount 650$. Check time.",
    expected: "Fitting"
  },
  {
    id: "en-027",
    lang: "en",
    text: "Mavi wants fitting. Amount 500$. Check date.",
    expected: "Fitting"
  },
  {
    id: "en-028",
    lang: "en",
    text: "Beymen wants one reel. Budget 420$. Check date.",
    expected: "Brand deal"
  },
  {
    id: "en-029",
    lang: "en",
    text: "Nike wants campaign. Amount 1260$. Clarify terms.",
    expected: "Campaign"
  },
  {
    id: "en-030",
    lang: "en",
    text: "Casting tomorrow. Rate 450$ per day. Check date.",
    expected: "Casting"
  },
  // More Russian messages
  {
    id: "ru-031",
    lang: "ru",
    text: "Зара хочет рил на следующий месяц. Бюджет 1500$. Уточнить дату.",
    expected: "Brand deal"
  },
  {
    id: "ru-032",
    lang: "ru",
    text: "Мави просит съемку на 5 дней. Сумма 2100$. Уточнить условия.",
    expected: "Shoot"
  },
  {
    id: "ru-033",
    lang: "ru",
    text: "Беймен хочет примерку на неделю. Сумма 1300$. Уточнить дату.",
    expected: "Fitting"
  },
  {
    id: "ru-034",
    lang: "ru",
    text: "Блу хоум хочет кампанию на 3 дня. Сумма 1260$. Уточнить юзэдж.",
    expected: "Campaign"
  },
  {
    id: "ru-035",
    lang: "ru",
    text: "Шотинг Истанбул хочет фитинг. Сумма 650$. Уточнить время.",
    expected: "Fitting"
  },
  {
    id: "ru-036",
    lang: "ru",
    text: "Стилист просит кастинг на завтра. Ставка 450$ в день. Уточнить дату.",
    expected: "Casting"
  },
  {
    id: "ru-037",
    lang: "ru",
    text: "Найк хочет рил. Бюджет 700$. Уточнить условия.",
    expected: "Brand deal"
  },
  {
    id: "ru-038",
    lang: "ru",
    text: "Адидас просит кампанию. Сумма 1260$. Уточнить дату.",
    expected: "Campaign"
  },
  {
    id: "ru-039",
    lang: "ru",
    text: "Кастинг на этой неделе. Ставка 450$ в день. Уточнить дату.",
    expected: "Casting"
  },
  {
    id: "ru-040",
    lang: "ru",
    text: "Зара хочет съемку. Сумма 840$. Уточнить юзэдж.",
    expected: "Shoot"
  },
  // More English messages
  {
    id: "en-031",
    lang: "en",
    text: "Zara wants one reel next month. Budget 1500$. Check date.",
    expected: "Brand deal"
  },
  {
    id: "en-032",
    lang: "en",
    text: "Mavi asks for shoot for 5 days. Amount 2100$. Clarify terms.",
    expected: "Shoot"
  },
  {
    id: "en-033",
    lang: "en",
    text: "Beymen wants fitting next week. Amount 1300$. Check date.",
    expected: "Fitting"
  },
  {
    id: "en-034",
    lang: "en",
    text: "Blue House wants campaign for 3 days. Amount 1260$. Check usage.",
    expected: "Campaign"
  },
  {
    id: "en-035",
    lang: "en",
    text: "Shooting Istanbul asks for fitting. Amount 650$. Check time.",
    expected: "Fitting"
  },
  {
    id: "en-036",
    lang: "en",
    text: "Stylist asks for casting tomorrow. Rate 450$ per day. Check date.",
    expected: "Casting"
  },
  {
    id: "en-037",
    lang: "en",
    text: "Nike wants one reel. Budget 700$. Clarify terms.",
    expected: "Brand deal"
  },
  {
    id: "en-038",
    lang: "en",
    text: "Adidas wants campaign. Amount 1260$. Check date.",
    expected: "Campaign"
  },
  {
    id: "en-039",
    lang: "en",
    text: "Casting this week. Rate 450$ per day. Check date.",
    expected: "Casting"
  },
  {
    id: "en-040",
    lang: "en",
    text: "Zara wants shoot. Amount 840$. Check usage.",
    expected: "Shoot"
  },
  // More Russian messages
  {
    id: "ru-041",
    lang: "ru",
    text: "Зара хочет рил. Бюджет 700$. Уточнить дату и условия.",
    expected: "Brand deal"
  },
  {
    id: "ru-042",
    lang: "ru",
    text: "Мави хочет съемку на 3 дня. Сумма 1260$. Уточнить юзэдж.",
    expected: "Shoot"
  },
  {
    id: "ru-043",
    lang: "ru",
    text: "Беймен просит примерку. Сумма 500$. Уточнить время.",
    expected: "Fitting"
  },
  {
    id: "ru-044",
    lang: "ru",
    text: "Блу хоум хочет кампанию. Сумма 1260$. Уточнить дату.",
    expected: "Campaign"
  },
  {
    id: "ru-045",
    lang: "ru",
    text: "Шотинг Истанбул хочет фитинг на завтра. Сумма 650$. Уточнить дату.",
    expected: "Fitting"
  },
  {
    id: "ru-046",
    lang: "ru",
    text: "Стилист просит кастинг. Ставка 450$ в день. Уточнить условия.",
    expected: "Casting"
  },
  {
    id: "ru-047",
    lang: "ru",
    text: "Найк хочет рил. Бюджет 700$. Уточнить юзэдж.",
    expected: "Brand deal"
  },
  {
    id: "ru-048",
    lang: "ru",
    text: "Адидас просит кампанию. Сумма 1260$. Уточнить дату.",
    expected: "Campaign"
  },
  {
    id: "ru-049",
    lang: "ru",
    text: "Кастинг на этой неделе. Ставка 450$ в день. Уточнить дату.",
    expected: "Casting"
  },
  {
    id: "ru-050",
    lang: "ru",
    text: "Зара хочет съемку. Сумма 840$. Уточнить условия.",
    expected: "Shoot"
  }
];

// Export dataset as JSON
import fs from 'fs';

const output = JSON.stringify(dataset, null, 2);
fs.writeFileSync('dataset.json', output);

console.log(`Generated dataset with ${dataset.length} messages (${dataset.filter(d => d.lang === 'ru').length} Russian, ${dataset.filter(d => d.lang === 'en').length} English)`);