import test from "node:test";
import assert from "node:assert/strict";
import { detectBrowser } from "../src/lib/runtime.js";

test("supports Chromium browsers", () => {
  assert.deepEqual(detectBrowser({ userAgent: "Mozilla/5.0 Chrome/151.0.0.0 Safari/537.36" }), {
    family: "chromium",
    supported: true,
  });
});

test("supports Firefox", () => {
  assert.deepEqual(detectBrowser({ userAgent: "Mozilla/5.0 Firefox/147.0" }), {
    family: "firefox",
    supported: true,
  });
});

test("supports Microsoft Edge", () => {
  assert.deepEqual(
    detectBrowser({ userAgent: "Mozilla/5.0 Chrome/151.0.0.0 Safari/537.36 Edg/151.0.0.0" }),
    { family: "edge", supported: true },
  );
});

test("supports Thunderbird", () => {
  assert.deepEqual(
    detectBrowser({ userAgent: "Mozilla/5.0 Gecko/20100101 Thunderbird/140.0" }),
    { family: "thunderbird", supported: true },
  );
});

test("rejects Opera from both UA and client hint brands", () => {
  assert.equal(detectBrowser({ userAgent: "Mozilla/5.0 Chrome/151.0.0.0 OPR/122.0" }).supported, false);
  assert.equal(detectBrowser({ userAgent: "Mozilla/5.0 Chrome/151.0.0.0", brands: [{ brand: "Opera", version: "122" }] }).supported, false);
});
