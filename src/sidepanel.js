import { contextFromUrl, filterByView, scopeFor } from "./lib/context.js";
import { applyDocumentTranslations } from "./lib/i18n.js";
import { importKeepRecords } from "./lib/keep-import.js";
import { createNote, createTodo, sanitizeData } from "./lib/model.js";
import { currentBrowser, extensionApi } from "./lib/runtime.js";
import { loadData, onDataChanged, saveData } from "./lib/storage.js";

const api = extensionApi();
const t = applyDocumentTranslations(document, api.i18n);

function localizedScopeLabel(scope) {
  return t(scope?.type === "domain" ? "domain" : scope?.type === "page" ? "page" : "global");
}

const elements = {
  addButton: document.querySelector("#add-button"),
  addButtonLabel: document.querySelector("#add-button span"),
  bodyInput: document.querySelector("#item-body-input"),
  bodyLabel: document.querySelector("#body-label"),
  contentList: document.querySelector("#content-list"),
  contextLabel: document.querySelector("#context-label"),
  dialog: document.querySelector("#editor-dialog"),
  editorForm: document.querySelector("#editor-form"),
  editorTitle: document.querySelector("#editor-title"),
  exportButton: document.querySelector("#export-button"),
  importButton: document.querySelector("#import-button"),
  itemId: document.querySelector("#item-id"),
  keepFiles: document.querySelector("#keep-files"),
  noteTitleField: document.querySelector("#note-title-field"),
  noteTitleInput: document.querySelector("#note-title-input"),
  notesCount: document.querySelector("#notes-count"),
  saveButton: document.querySelector("#save-button"),
  scopeSelect: document.querySelector("#scope-select"),
  searchInput: document.querySelector("#search-input"),
  toast: document.querySelector("#toast"),
  todosCount: document.querySelector("#todos-count"),
};

const state = {
  activeTab: "notes",
  context: contextFromUrl(null),
  data: sanitizeData(null),
  editingId: null,
  search: "",
  view: "all",
};

let toastTimer;

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => elements.toast.classList.remove("is-visible"), 2600);
}

function node(tag, options = {}, children = []) {
  const element = document.createElement(tag);
  if (options.className) element.className = options.className;
  if (options.text !== undefined) element.textContent = options.text;
  for (const [key, value] of Object.entries(options.attrs || {})) {
    element.setAttribute(key, value);
  }
  for (const child of children) element.append(child);
  return element;
}

function iconButton(label, action, id) {
  const button = node("button", {
    className: "item-menu",
    attrs: { type: "button", "aria-label": label, title: label, "data-action": action, "data-id": id },
  });
  const svg = node("svg", { attrs: { viewBox: "0 0 24 24", "aria-hidden": "true" } });
  const path = node("path", { attrs: { d: "M6 7h12M10 7V5h4v2m-7 0 1 13h8l1-13M10 11v5m4-5v5" } });
  svg.append(path);
  button.append(svg);
  return button;
}

function formatDate(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return t("recently");
  return new Intl.DateTimeFormat(undefined, { dateStyle: "medium" }).format(date);
}

function matchingItems() {
  const source = state.activeTab === "notes" ? state.data.notes : state.data.todos;
  const query = state.search.trim().toLocaleLowerCase();
  return filterByView(source, state.view, state.context)
    .filter((item) => {
      if (!query) return true;
      return [item.title, item.body, item.text, ...(item.tags || [])]
        .filter(Boolean)
        .join(" ")
        .toLocaleLowerCase()
        .includes(query);
    })
    .sort((a, b) => {
      if (state.activeTab === "todos" && a.completed !== b.completed) return a.completed ? 1 : -1;
      return new Date(b.updatedAt) - new Date(a.updatedAt);
    });
}

function renderEmpty() {
  const type = state.activeTab === "notes" ? "notes" : "todos";
  const wrapper = node("div", { className: "empty-state" });
  const svg = node("svg", { attrs: { viewBox: "0 0 24 24", "aria-hidden": "true" } });
  svg.append(node("path", { attrs: { d: type === "notes" ? "M6 4h12v16H6zM9 9h6M9 13h6" : "M5 7l2 2 4-4M12 7h7M5 15l2 2 4-4M12 15h7" } }));
  wrapper.append(
    svg,
    node("h3", { text: state.search ? t("nothingFound") : t(type === "notes" ? "noNotesYet" : "noTodosYet") }),
    node("p", { text: state.search ? t("tryDifferentSearch") : t(type === "notes" ? "addFirstNote" : "addFirstTodo") }),
  );
  return wrapper;
}

function renderNote(note) {
  const header = node("div", { className: "card-header" }, [
    node("h3", { text: note.title || t("untitled") }),
    iconButton(t("deleteNote"), "delete", note.id),
  ]);
  const meta = node("div", { className: "card-meta" }, [
    node("span", { className: "scope-badge", text: localizedScopeLabel(note.scope) }),
    node("span", { text: formatDate(note.updatedAt) }),
  ]);
  const card = node("article", { className: "card", attrs: { tabindex: "0", "data-action": "edit", "data-id": note.id } }, [
    header,
    node("p", { text: note.body || t("noAdditionalText") }),
    meta,
  ]);
  return card;
}

function renderTodo(todo) {
  const checkbox = node("input", { attrs: { type: "checkbox", "aria-label": t(todo.completed ? "markAsOpen" : "markAsDone", [todo.text]), "data-action": "toggle", "data-id": todo.id } });
  checkbox.checked = todo.completed;
  return node("article", { className: `card todo-card${todo.completed ? " is-complete" : ""}`, attrs: { tabindex: "0", "data-action": "edit", "data-id": todo.id } }, [
    checkbox,
    node("span", { className: "todo-text", text: todo.text }),
    iconButton(t("deleteTodo"), "delete", todo.id),
    node("div", { className: "todo-meta", text: `${localizedScopeLabel(todo.scope)} · ${formatDate(todo.updatedAt)}` }),
  ]);
}

function render() {
  const relevantNotes = filterByView(state.data.notes, "all", state.context).length;
  const relevantTodos = filterByView(state.data.todos, "all", state.context).filter((todo) => !todo.completed).length;
  elements.notesCount.textContent = String(relevantNotes);
  elements.todosCount.textContent = String(relevantTodos);
  elements.contextLabel.textContent = state.context.available ? state.context.display : t(state.context.display === "Browser page" ? "browserPage" : "noPageContext");
  elements.contextLabel.title = state.context.page || state.context.display;
  elements.addButtonLabel.textContent = t(state.activeTab === "notes" ? "newNote" : "newTodo");

  document.querySelectorAll(".scope-chip").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.view === state.view);
    if (["domain", "page"].includes(button.dataset.view)) button.disabled = !state.context.available;
  });
  document.querySelectorAll(".tab").forEach((button) => {
    const active = button.dataset.tab === state.activeTab;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-selected", String(active));
  });

  const items = matchingItems();
  elements.contentList.replaceChildren(...(items.length
    ? items.map((item) => state.activeTab === "notes" ? renderNote(item) : renderTodo(item))
    : [renderEmpty()]));
}

async function refreshContext() {
  const [tab] = await api.tabs.query({ active: true, currentWindow: true });
  state.context = contextFromUrl(tab?.url || tab?.pendingUrl);
  if (!state.context.available && ["domain", "page"].includes(state.view)) state.view = "all";
  render();
}

function openEditor(item = null) {
  const isNote = state.activeTab === "notes";
  state.editingId = item?.id || null;
  elements.itemId.value = item?.id || "";
  elements.editorTitle.textContent = t(item ? (isNote ? "editNote" : "editTodo") : (isNote ? "newNote" : "newTodo"));
  elements.noteTitleField.hidden = !isNote;
  elements.bodyLabel.textContent = t(isNote ? "note" : "todo");
  elements.noteTitleInput.value = item?.title || "";
  elements.bodyInput.value = isNote ? item?.body || "" : item?.text || "";
  elements.bodyInput.rows = isNote ? 8 : 3;
  elements.scopeSelect.value = item?.scope?.type || (state.context.available ? "domain" : "global");
  for (const option of elements.scopeSelect.options) {
    option.disabled = ["domain", "page"].includes(option.value) && !state.context.available;
  }
  elements.dialog.showModal();
  setTimeout(() => (isNote ? elements.noteTitleInput : elements.bodyInput).focus(), 0);
}

async function saveEditor(event) {
  event.preventDefault();
  if (event.submitter?.value === "cancel") {
    elements.dialog.close();
    return;
  }
  const isNote = state.activeTab === "notes";
  const body = elements.bodyInput.value.trim();
  const title = elements.noteTitleInput.value.trim();
  if ((!isNote && !body) || (isNote && !title && !body)) {
    showToast(t("addTextBeforeSaving"));
    return;
  }

  const collection = isNote ? state.data.notes : state.data.todos;
  const scope = scopeFor(elements.scopeSelect.value, state.context);
  const existingIndex = collection.findIndex((item) => item.id === state.editingId);
  if (existingIndex >= 0) {
    collection[existingIndex] = {
      ...collection[existingIndex],
      ...(isNote ? { title: title || t("untitled"), body } : { text: body }),
      scope,
      updatedAt: new Date().toISOString(),
    };
  } else {
    collection.push(isNote ? createNote({ title, body, scope }) : createTodo({ text: body, scope }));
  }
  await saveData(state.data);
  elements.dialog.close();
  showToast(t(isNote ? "noteSaved" : "todoSaved"));
}

async function handleListClick(event) {
  const target = event.target.closest("[data-action]");
  if (!target) return;
  const { action, id } = target.dataset;
  const collection = state.activeTab === "notes" ? state.data.notes : state.data.todos;
  const item = collection.find((entry) => entry.id === id);
  if (!item) return;

  if (action === "delete") {
    event.stopPropagation();
    const confirmed = confirm(t(state.activeTab === "notes" ? "deleteConfirmNote" : "deleteConfirmTodo"));
    if (!confirmed) return;
    const index = collection.findIndex((entry) => entry.id === id);
    collection.splice(index, 1);
    await saveData(state.data);
    showToast(t("deleted"));
  } else if (action === "toggle") {
    item.completed = target.checked;
    item.updatedAt = new Date().toISOString();
    await saveData(state.data);
  } else if (action === "edit") {
    openEditor(item);
  }
}

function exportBackup() {
  const blob = new Blob([JSON.stringify({ ...state.data, exportedAt: new Date().toISOString() }, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `sidenote-backup-${new Date().toISOString().slice(0, 10)}.json`;
  anchor.click();
  URL.revokeObjectURL(url);
  showToast(t("backupExported"));
}

async function importKeepFiles(files) {
  const records = [];
  let invalid = 0;
  for (const file of files) {
    if (!file.name.toLocaleLowerCase().endsWith(".json")) continue;
    try {
      records.push(JSON.parse(await file.text()));
    } catch {
      invalid += 1;
    }
  }
  const requestedScope = ["global", "domain", "page"].includes(state.view) ? state.view : "global";
  const selectedScope = scopeFor(requestedScope, state.context);
  const imported = importKeepRecords(records, selectedScope, state.data.importFingerprints);
  state.data.notes.push(...imported.notes);
  state.data.todos.push(...imported.todos);
  state.data.importFingerprints.push(...imported.fingerprints);
  await saveData(state.data);
  const total = imported.notes.length + imported.todos.length;
  showToast(`${t("importedCount", [String(total)])}${invalid ? ` · ${t("invalidCount", [String(invalid)])}` : ""}`);
  elements.keepFiles.value = "";
}

function renderUnsupportedBrowser() {
  document.body.classList.add("is-unsupported");
  const section = node("main", { className: "unsupported-browser" }, [
    node("img", { attrs: { src: "assets/icons/mark.svg", alt: "", width: "48", height: "48" } }),
    node("p", { className: "eyebrow", text: t("unsupportedBrowser") }),
    node("h1", { text: t("operaUnsupported") }),
    node("p", { text: t("useSupportedBrowser") }),
  ]);
  document.body.replaceChildren(section);
}

async function initialize() {
  document.querySelector(".tabs").addEventListener("click", (event) => {
    const tab = event.target.closest("[data-tab]");
    if (!tab) return;
    state.activeTab = tab.dataset.tab;
    render();
  });

  document.querySelector(".scope-row").addEventListener("click", (event) => {
    const chip = event.target.closest("[data-view]");
    if (!chip || chip.disabled) return;
    state.view = chip.dataset.view;
    render();
  });

  elements.searchInput.addEventListener("input", () => {
    state.search = elements.searchInput.value;
    render();
  });
  elements.addButton.addEventListener("click", () => openEditor());
  elements.editorForm.addEventListener("submit", saveEditor);
  elements.contentList.addEventListener("click", handleListClick);
  elements.contentList.addEventListener("keydown", (event) => {
    if (["Enter", " "].includes(event.key) && event.target.dataset.action === "edit") {
      event.preventDefault();
      handleListClick(event);
    }
  });
  elements.exportButton.addEventListener("click", exportBackup);
  elements.importButton.addEventListener("click", () => elements.keepFiles.click());
  elements.keepFiles.addEventListener("change", () => importKeepFiles([...elements.keepFiles.files]));

  api.tabs.onActivated.addListener(refreshContext);
  api.tabs.onUpdated.addListener((_, changeInfo, tab) => {
    if (changeInfo.url && tab.active) refreshContext();
  });
  onDataChanged((data) => {
    state.data = data;
    render();
  });

  try {
    state.data = await loadData();
    await refreshContext();
  } catch (error) {
    console.error(error);
    showToast(t("loadError"));
    render();
  }
}

const browserIdentity = currentBrowser();
if (browserIdentity.family === "opera") renderUnsupportedBrowser();
else {
  if (browserIdentity.family === "thunderbird") document.body.classList.add("is-thunderbird");
  initialize();
}
