import type { MoneyRecord, Person, WorkItem } from "./types";
import { linkedSituationId } from "./money-utils";

// B5: People <-> Situation link. Situations (WorkItems) are the source of truth;
// people are derived from them so the link cannot go stale when a Situation is
// created, edited, or deleted. IDs are used for the link to avoid cyclic types.
// Money->situation linking reuses the single resolver in money-utils so B5 and
// B6 never disagree about which situation a record belongs to.

export function getPersonSituations(workItems: WorkItem[], personId: string): WorkItem[] {
  return workItems.filter((item) => item.personId === personId);
}

function moneyForSituations(moneyRecords: MoneyRecord[], situationIds: Set<string>) {
  let expected = 0;
  let received = 0;

  for (const record of moneyRecords) {
    const linkedId = linkedSituationId(record);
    if (!linkedId || !situationIds.has(linkedId)) {
      continue;
    }

    if (record.status === "Paid") {
      received += record.amount;
    } else {
      expected += record.amount;
    }
  }

  return { expected, received };
}

export function derivePerson(person: Person, workItems: WorkItem[], moneyRecords: MoneyRecord[]): Person {
  const situations = getPersonSituations(workItems, person.id);
  const situationIds = situations.map((situation) => situation.id);
  const money = moneyForSituations(moneyRecords, new Set(situationIds));

  return {
    ...person,
    situationIds,
    lastSituationAt: situations[0]?.date,
    totalMoneyExpected: money.expected,
    totalMoneyReceived: money.received
  };
}

export function derivePeople(people: Person[], workItems: WorkItem[], moneyRecords: MoneyRecord[]): Person[] {
  return people.map((person) => derivePerson(person, workItems, moneyRecords));
}
