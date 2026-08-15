import { EMPTY_DATA, sanitizeData } from "./model.js";
import { extensionApi } from "./runtime.js";

const STORAGE_KEY = "sidenoteData";
const api = extensionApi();

export async function loadData() {
  const result = await api.storage.local.get(STORAGE_KEY);
  return sanitizeData(result[STORAGE_KEY] ?? EMPTY_DATA);
}

export async function saveData(data) {
  await api.storage.local.set({ [STORAGE_KEY]: sanitizeData(data) });
}

export function onDataChanged(callback) {
  const listener = (changes, areaName) => {
    if (areaName === "local" && changes[STORAGE_KEY]) {
      callback(sanitizeData(changes[STORAGE_KEY].newValue));
    }
  };
  api.storage.onChanged.addListener(listener);
  return () => api.storage.onChanged.removeListener(listener);
}
