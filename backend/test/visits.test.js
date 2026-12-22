import assert from "node:assert/strict";
import { test } from "node:test";
import { validateVisit } from "../src/visits/visits.js";

const id = "1b4e28ba-2fa1-41d2-883f-0016d3cca427";
const visit = {
  storeName: "Corner Books", budgetCents: 5000, currency: "KES",
  startedAt: "2026-12-22T10:00:00.000Z", endedAt: null,
  items: [{ id: "a", sourceBookId: "OL1W", title: "Piranesi", authors: ["Susanna Clarke"], firstPublishedYear: 2020,
    coverUrl: "https://example.test/x.jpg", isbn: null, priceCents: 1200, priority: "must", bought: false }],
};

test("a store visit is accepted and foreign cover links are dropped", () => {
  const saved = validateVisit(id, visit);
  assert.equal(saved.id, id);
  assert.equal(saved.items[0].coverUrl, null);
});

test("invalid visits are rejected", () => {
  for (const bad of [{ ...visit, budgetCents: -1 }, { ...visit, currency: "money" }, { ...visit, items: [{ ...visit.items[0], priority: "urgent" }] }]) {
    assert.throws(() => validateVisit(id, bad), { name: "VisitError" });
  }
  assert.throws(() => validateVisit("../x", visit), { name: "VisitError" });
});
