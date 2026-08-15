import test from "node:test";
import assert from "node:assert/strict";
import { contextFromUrl, filterByView, scopeFor } from "../src/lib/context.js";

test("normalizes a web context without query or hash", () => {
  assert.deepEqual(contextFromUrl("https://Example.com/docs/start?q=1#part"), {
    available: true,
    domain: "example.com",
    page: "https://example.com/docs/start",
    display: "example.com",
  });
});

test("falls back to global scope for browser pages", () => {
  const context = contextFromUrl("chrome://extensions");
  assert.equal(context.available, false);
  assert.deepEqual(scopeFor("domain", context), { type: "global", key: "*" });
});

test("relevant view combines matching global, domain and page records", () => {
  const context = contextFromUrl("https://example.com/a");
  const items = [
    { id: "g", scope: { type: "global", key: "*" } },
    { id: "d", scope: { type: "domain", key: "example.com" } },
    { id: "p", scope: { type: "page", key: "https://example.com/a" } },
    { id: "x", scope: { type: "domain", key: "other.example" } },
  ];
  assert.deepEqual(filterByView(items, "all", context).map(({ id }) => id), ["g", "d", "p"]);
});
