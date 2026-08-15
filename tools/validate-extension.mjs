import { access, readFile } from "node:fs/promises";
import { constants } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];

async function validateManifest(filename, browser) {
  const manifest = JSON.parse(await readFile(resolve(root, filename), "utf8"));
  if (manifest.manifest_version !== 3) errors.push(`${filename}: manifest_version must be 3`);
  if (manifest.default_locale !== "en") errors.push(`${filename}: default_locale must be en`);
  if (manifest.name !== "__MSG_extensionName__" || manifest.description !== "__MSG_extensionDescription__") {
    errors.push(`${filename}: localized name and description are required`);
  }
  if (browser === "chromium" && !manifest.side_panel?.default_path) {
    errors.push(`${filename}: side_panel.default_path is required`);
  }
  if (browser === "firefox" && !manifest.sidebar_action?.default_panel) {
    errors.push(`${filename}: sidebar_action.default_panel is required`);
  }
  if (browser === "thunderbird" && !manifest.action?.default_popup) {
    errors.push(`${filename}: action.default_popup is required`);
  }
  if (browser === "thunderbird" && !manifest.browser_specific_settings?.gecko?.id) {
    errors.push(`${filename}: Thunderbird add-on ID is required`);
  }
  if (browser === "firefox" && manifest.browser_specific_settings?.gecko?.data_collection_permissions?.required?.[0] !== "none") {
    errors.push(`${filename}: Firefox no-data declaration is required`);
  }
  if (browser === "firefox" && Number.parseFloat(manifest.browser_specific_settings?.gecko?.strict_min_version) < 142) {
    errors.push(`${filename}: Firefox 142+ is required for data_collection_permissions on desktop and Android validation`);
  }

  const referencedFiles = [
    manifest.side_panel?.default_path,
    manifest.sidebar_action?.default_panel,
    manifest.background?.service_worker,
    manifest.action?.default_popup,
    ...(manifest.background?.scripts || []),
    ...Object.values(manifest.icons || {}),
    ...Object.values(manifest.action?.default_icon || {}),
    ...Object.values(manifest.sidebar_action?.default_icon || {}),
  ].filter(Boolean);

  for (const file of new Set(referencedFiles)) {
    try {
      await access(resolve(root, file), constants.R_OK);
    } catch {
      errors.push(`${filename}: missing referenced file ${file}`);
    }
  }
  return referencedFiles.length;
}

for (const locale of ["de", "en", "es", "fr"]) {
  const catalog = JSON.parse(await readFile(resolve(root, "_locales", locale, "messages.json"), "utf8"));
  for (const key of ["extensionName", "extensionDescription", "actionTitle", "notes", "todos", "save"]) {
    if (!catalog[key]?.message) errors.push(`_locales/${locale}/messages.json: missing ${key}`);
  }
}

const chromiumFiles = await validateManifest("manifest.json", "chromium");
const edgeFiles = await validateManifest("manifest.edge.json", "chromium");
const firefoxFiles = await validateManifest("manifest.firefox.json", "firefox");
const thunderbirdFiles = await validateManifest("manifest.thunderbird.json", "thunderbird");

if (errors.length) {
  console.error(errors.join("\n"));
  process.exitCode = 1;
} else {
  console.log(`Validated Chrome (${chromiumFiles}), Edge (${edgeFiles}), Firefox (${firefoxFiles}), and Thunderbird (${thunderbirdFiles}) Manifest V3 packages.`);
}
