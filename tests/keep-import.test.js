import test from "node:test";
import assert from "node:assert/strict";
import { importKeepRecords, parseKeepRecord } from "../src/lib/keep-import.js";

const scope = { type: "global", key: "*" };

test("imports a Keep text record as a tagged note", () => {
  const result = parseKeepRecord({ title: "Idea", textContent: "Build it", labels: [{ name: "Work" }] }, scope);
  assert.equal(result.notes.length, 1);
  assert.equal(result.notes[0].title, "Idea");
  assert.deepEqual(result.notes[0].tags, ["Work"]);
});

test("imports Keep list entries as todos and preserves checked state", () => {
  const result = parseKeepRecord({ title: "Shopping", listContent: [{ text: "Tea", isChecked: true, childListItems: [{ text: "Green tea", isChecked: false }] }, { text: "Milk", isChecked: false }] }, scope);
  assert.deepEqual(result.todos.map(({ text, completed }) => ({ text, completed })), [
    { text: "Shopping: Tea", completed: true },
    { text: "Shopping: Green tea", completed: false },
    { text: "Shopping: Milk", completed: false },
  ]);
});

test("skips trashed and duplicate Keep records", () => {
  const record = { title: "Once", textContent: "Only once" };
  const first = importKeepRecords([record, { title: "Trash", isTrashed: true }], scope);
  const second = importKeepRecords([record], scope, first.fingerprints);
  assert.equal(first.notes.length, 1);
  assert.equal(second.notes.length, 0);
  assert.equal(second.skipped, 1);
});
