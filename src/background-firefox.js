import { currentBrowser, extensionApi } from "./lib/runtime.js";

const api = extensionApi();

api.action.onClicked.addListener(() => {
  if (!currentBrowser().supported) return;
  api.sidebarAction.toggle().catch(console.error);
});
