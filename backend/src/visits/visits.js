import { getOwnerId, pool } from "../db/pool.js";

export const MAX_VISIT_ITEMS = 100;
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export class VisitError extends Error {
  constructor(message, status = 400) {
    super(message);
    this.name = "VisitError";
    this.status = status;
  }
}

const isObject = (value) => Boolean(value) && typeof value === "object" && !Array.isArray(value);
const isDate = (value) => typeof value === "string" && !Number.isNaN(Date.parse(value));
const cents = (value) => value === null || (Number.isInteger(value) && value >= 0 && value <= 1_000_000_000);
const text = (value, max) => typeof value === "string" && value.length <= max;

function validateItem(item) {
  if (!isObject(item) || !text(item.id, 64) || !text(item.sourceBookId, 120) || !/^[A-Za-z0-9_-]+$/.test(item.sourceBookId)
    || !text(item.title, 500) || !item.title.trim() || !Array.isArray(item.authors)
    || !cents(item.priceCents) || !["must", "want", "maybe"].includes(item.priority) || typeof item.bought !== "boolean") {
    throw new VisitError("One of the books in this visit is not valid.");
  }
  return {
    id: item.id,
    sourceBookId: item.sourceBookId,
    title: item.title,
    authors: item.authors.filter((author) => text(author, 200)).slice(0, 20),
    firstPublishedYear: Number.isInteger(item.firstPublishedYear) ? item.firstPublishedYear : null,
    coverUrl: text(item.coverUrl, 300) && item.coverUrl.startsWith("https://covers.openlibrary.org/") ? item.coverUrl : null,
    isbn: text(item.isbn, 20) ? item.isbn : null,
    priceCents: item.priceCents,
    priority: item.priority,
    bought: item.bought,
  };
}

export function validateVisit(id, input) {
  if (!uuid.test(id)) throw new VisitError("Choose a valid store visit.");
  if (!isObject(input) || !text(input.storeName, 120) || !cents(input.budgetCents) || !/^[A-Z]{3}$/.test(input.currency)
    || !isDate(input.startedAt) || !(input.endedAt === null || isDate(input.endedAt))
    || !Array.isArray(input.items) || input.items.length > MAX_VISIT_ITEMS) {
    throw new VisitError("The store visit details are not valid.");
  }
  return {
    id,
    storeName: input.storeName,
    budgetCents: input.budgetCents,
    currency: input.currency,
    startedAt: input.startedAt,
    endedAt: input.endedAt,
    items: input.items.map(validateItem),
  };
}

export async function listVisits() {
  const ownerId = await getOwnerId();
  const result = await pool.query("SELECT data FROM store_visits WHERE user_id = $1 ORDER BY started_at DESC LIMIT 200", [ownerId]);
  return result.rows.map((row) => row.data);
}

export async function saveVisit(id, input) {
  const visit = validateVisit(id, input);
  const ownerId = await getOwnerId();
  await pool.query(`
    INSERT INTO store_visits (id, user_id, data, started_at) VALUES ($1, $2, $3, $4)
    ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data, updated_at = now()
  `, [id, ownerId, visit, visit.startedAt]);
  return visit;
}

export async function deleteVisit(id) {
  if (!uuid.test(id)) throw new VisitError("Choose a valid store visit.");
  const ownerId = await getOwnerId();
  await pool.query("DELETE FROM store_visits WHERE id = $1 AND user_id = $2", [id, ownerId]);
}
