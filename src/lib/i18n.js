const fallbackMessages = {
  recently: "Recently",
  browserPage: "Browser page",
  noPageContext: "No page context",
  notes: "Notes",
  todos: "Todos",
  note: "Note",
  todo: "Todo",
  newNote: "New note",
  newTodo: "New todo",
  editNote: "Edit note",
  editTodo: "Edit todo",
  nothingFound: "Nothing found",
  noNotesYet: "No notes here yet",
  noTodosYet: "No todos here yet",
  tryDifferentSearch: "Try a different search or scope.",
  addFirstNote: "Add your first note for this context.",
  addFirstTodo: "Add your first todo for this context.",
  untitled: "Untitled",
  deleteNote: "Delete note",
  deleteTodo: "Delete todo",
  markAsOpen: "Mark $1 as open",
  markAsDone: "Mark $1 as done",
  noAdditionalText: "No additional text",
  global: "Global",
  domain: "Domain",
  page: "Page",
  addTextBeforeSaving: "Add some text before saving.",
  noteSaved: "Note saved",
  todoSaved: "Todo saved",
  deleteConfirmNote: "Delete this note?",
  deleteConfirmTodo: "Delete this todo?",
  deleted: "Deleted",
  backupExported: "Backup exported",
  importedCount: "Imported $1 items",
  invalidCount: "$1 invalid",
  loadError: "SideNote could not load its local data",
  unsupportedBrowser: "UNSUPPORTED BROWSER",
  operaUnsupported: "SideNote does not support Opera.",
  useSupportedBrowser: "Use Chrome, Edge, Firefox, or Thunderbird to install and run SideNote.",
};

function interpolate(message, substitutions) {
  return substitutions.reduce((result, value, index) => result.replaceAll(`$${index + 1}`, String(value)), message);
}

export function createTranslator(i18nApi = null) {
  return (key, substitutions = []) => {
    const values = Array.isArray(substitutions) ? substitutions : [substitutions];
    const localized = i18nApi?.getMessage?.(key, values);
    return localized || interpolate(fallbackMessages[key] || key, values);
  };
}

export function applyDocumentTranslations(root = document, i18nApi = null) {
  const t = createTranslator(i18nApi);
  root.documentElement.lang = i18nApi?.getUILanguage?.().toLowerCase().startsWith("de") ? "de" : "en";
  root.querySelectorAll("[data-i18n]").forEach((element) => { element.textContent = t(element.dataset.i18n); });
  root.querySelectorAll("[data-i18n-placeholder]").forEach((element) => { element.placeholder = t(element.dataset.i18nPlaceholder); });
  root.querySelectorAll("[data-i18n-label]").forEach((element) => {
    const label = t(element.dataset.i18nLabel);
    element.setAttribute("aria-label", label);
    if (element.hasAttribute("title")) element.title = label;
  });
  return t;
}
