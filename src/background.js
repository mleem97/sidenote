import { currentBrowser } from "./lib/runtime.js";

const configurePanel = () => {
  if (!currentBrowser().supported) return Promise.resolve();
  return chrome.sidePanel.setPanelBehavior({ openPanelOnActionClick: true });
};

chrome.runtime.onInstalled.addListener(() => {
  configurePanel().catch(console.error);
});

chrome.runtime.onStartup.addListener(() => {
  configurePanel().catch(console.error);
});
