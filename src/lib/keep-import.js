import { createNote, createTodo } from "./model.js";

function timestampFromUsec(value) {
  const microseconds = Number(value);
  if (!Number.isFinite(microseconds) || microseconds <= 0) return undefined;
  return new Date(Math.floor(microseconds / 1000)).toISOString();
}

function stableHash(input) {
  let hash = 0x811c9dc5;
  for (let index = 0; index < input.length; index += 1) {
    hash ^= input.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, "0");
}

function flattenListEntries(entries) {
  const flattened = [];
  for (const entry of entries || []) {
    flattened.push(entry);
    if (Array.isArray(entry?.childListItems)) {
      flattened.push(...flattenListEntries(entry.childListItems));
    }
  }
  return flattened;
}

export function parseKeepRecord(record, scope) {
  if (!record || typeof record !== "object" || record.isTrashed) {
    return { notes: [], todos: [], fingerprint: null };
  }

  const title = String(record.title || "").trim();
  const createdAt = timestampFromUsec(
    record.userEditedTimestampUsec || record.createdTimestampUsec,
  );
  const labels = Array.isArray(record.labels)
    ? record.labels.map((label) => String(label?.name || "").trim()).filter(Boolean)
    : [];
  const fingerprint = `keep_${stableHash(JSON.stringify(record))}`;

  if (Array.isArray(record.listContent)) {
    const todos = flattenListEntries(record.listContent)
      .filter((entry) => String(entry?.text || "").trim())
      .map((entry) =>
        createTodo({
          text: title ? `${title}: ${entry.text}` : entry.text,
          completed: Boolean(entry.isChecked),
          scope,
          createdAt,
        }),
      );
    return { notes: [], todos, fingerprint };
  }

  const body = String(record.textContent || "").trim();
  if (!title && !body) return { notes: [], todos: [], fingerprint: null };
  return {
    notes: [createNote({ title: title || "Imported note", body, tags: labels, scope, createdAt })],
    todos: [],
    fingerprint,
  };
}

export function importKeepRecords(records, scope, knownFingerprints = []) {
  const known = new Set(knownFingerprints);
  const result = { notes: [], todos: [], fingerprints: [], skipped: 0 };

  for (const record of records) {
    const parsed = parseKeepRecord(record, scope);
    if (!parsed.fingerprint || known.has(parsed.fingerprint)) {
      result.skipped += 1;
      continue;
    }
    known.add(parsed.fingerprint);
    result.notes.push(...parsed.notes);
    result.todos.push(...parsed.todos);
    result.fingerprints.push(parsed.fingerprint);
  }
  return result;
}
