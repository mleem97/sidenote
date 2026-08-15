export const EMPTY_DATA = Object.freeze({
  schemaVersion: 1,
  notes: [],
  todos: [],
  importFingerprints: [],
});

export function newId(prefix = "item") {
  if (globalThis.crypto?.randomUUID) return `${prefix}_${crypto.randomUUID()}`;
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2)}`;
}

export function createNote({ title, body, scope, tags = [], createdAt }) {
  const now = new Date().toISOString();
  return {
    id: newId("note"),
    title: String(title || "Untitled").trim().slice(0, 160) || "Untitled",
    body: String(body || "").trim(),
    tags: tags.map(String).filter(Boolean).slice(0, 20),
    scope,
    createdAt: createdAt || now,
    updatedAt: now,
  };
}

export function createTodo({ text, scope, completed = false, createdAt }) {
  const now = new Date().toISOString();
  return {
    id: newId("todo"),
    text: String(text || "").trim().slice(0, 500),
    completed: Boolean(completed),
    scope,
    createdAt: createdAt || now,
    updatedAt: now,
  };
}

export function sanitizeData(value) {
  if (!value || typeof value !== "object") return structuredClone(EMPTY_DATA);
  return {
    schemaVersion: 1,
    notes: Array.isArray(value.notes) ? value.notes : [],
    todos: Array.isArray(value.todos) ? value.todos : [],
    importFingerprints: Array.isArray(value.importFingerprints)
      ? value.importFingerprints
      : [],
  };
}
