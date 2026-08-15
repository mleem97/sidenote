import test from "node:test";
import assert from "node:assert/strict";
import { createTranslator } from "../src/lib/i18n.js";

test("uses the extension i18n API and substitutions", () => {
  const t = createTranslator({ getMessage: (key, values) => key === "importedCount" ? `${values[0]} Elemente importiert` : "" });
  assert.equal(t("importedCount", ["4"]), "4 Elemente importiert");
});

test("falls back to English when the extension API is unavailable", () => {
  const t = createTranslator();
  assert.equal(t("markAsDone", ["Release"]), "Mark Release as done");
});
