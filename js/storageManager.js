/**
 * Scratch2Build — Week 5 Assignment #5
 * File: js/storageManager.js
 *
 * INSTRUCTIONS:
 * Implement all 7 functions below using window.localStorage, JSON.stringify(),
 * JSON.parse(), and defensive try / catch blocks.
 *
 * Storage Key: "s2b_w5_activity_records"
 *
 * Record Schema:
 * {
 *   id: string,        // e.g., "rec_1733150000000"
 *   title: string,     // non-empty trimmed string
 *   category: string,  // non-empty trimmed string
 *   status: string,    // "open" | "in_progress" | "completed"
 *   createdAt: string  // ISO timestamp: new Date().toISOString()
 * }
 */

const STORAGE_KEY = "s2b_w5_activity_records";
const VALID_STATUSES = ["open", "in_progress", "completed"];

function isNonEmptyString(value) {
  return typeof value === "string" && value.trim() !== "";
}

function saveItems(items) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

/**
 * 1. Read and parse all records from localStorage safely.
 * - If key does not exist (null), return [].
 * - Wrap JSON.parse() in try/catch; if corrupted or not an Array, return [].
 */
function getAllItems() {
  // TODO: Implement safe retrieval from localStorage
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) return [];

    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.warn("Could not read stored records:", error);
    return [];
  }
}

/**
 * 2. Create a new activity record, prepend or append it, and persist to localStorage.
 * - Validate that title and category are non-empty strings (throw Error if invalid).
 * - Generate a unique string id (e.g., `rec_${Date.now()}`) and ISO createdAt timestamp.
 * - Save updated array via JSON.stringify() and return the newly created record object.
 */
function createItem({ title, category, status = "open" }) {
  // TODO: Validate inputs, build record object, save to localStorage, and return new item
  if (!isNonEmptyString(title)) {
    throw new Error("Title must be a non-empty string.");
  }
  if (!isNonEmptyString(category)) {
    throw new Error("Category must be a non-empty string.");
  }
  if (!VALID_STATUSES.includes(status)) {
    throw new Error(`Status must be one of: ${VALID_STATUSES.join(", ")}.`);
  }

  const items = getAllItems();

  let timestamp = Date.now();
  while (items.some((item) => item?.id === `rec_${timestamp}`)) {
    timestamp++;
  }

  const newItem = {
    id: `rec_${timestamp}`,
    title: title.trim(),
    category: category.trim(),
    status,
    createdAt: new Date().toISOString(),
  };

  items.push(newItem);
  saveItems(items);
  return newItem;
}

/**
 * 3. Find and return a single record matching `id`, or `null` if not found.
 */
function getItemById(id) {
  // TODO: Search getAllItems() for matching id
  return getAllItems().find((item) => item?.id === id) ?? null;
}

/**
 * 4. Update an existing record by `id` with fields from `updates` (e.g., { title, category, status }).
 * - If id is not found, return null.
 * - Merge updates without overwriting `id` or `createdAt`, save to localStorage, and return updated record.
 */
function updateItem(id, updates) {
  // TODO: Find item by id, merge updates, persist updated array, and return updated item
  const items = getAllItems();
  const index = items.findIndex((item) => item?.id === id);
  if (index === -1) return null;

  const updated = {
    ...items[index],
    ...updates,
    id: items[index].id,
    createdAt: items[index].createdAt,
  };

  if (!isNonEmptyString(updated.title)) {
    throw new Error("Title must be a non-empty string.");
  }
  if (!isNonEmptyString(updated.category)) {
    throw new Error("Category must be a non-empty string.");
  }
  if (updates && "status" in updates && !VALID_STATUSES.includes(updates.status)) {
    throw new Error(`Status must be one of: ${VALID_STATUSES.join(", ")}.`);
  }

  updated.title = updated.title.trim();
  updated.category = updated.category.trim();

  items[index] = updated;
  saveItems(items);
  return updated;
}

/**
 * 5. Delete a record by `id`.
 * - Persist the filtered array to localStorage.
 * - Return true if a record was removed, or false if id was not found.
 */
function deleteItem(id) {
  // TODO: Remove matching item, save to localStorage, and return boolean result
  const items = getAllItems();
  const remaining = items.filter((item) => item?.id !== id);
  if (remaining.length === items.length) return false;

  saveItems(remaining);
  return true;
}

/**
 * 6. Return a formatted (pretty-printed) JSON string of all stored records.
 */
function exportJSON() {
  // TODO: Return JSON.stringify(getAllItems(), null, 2)
  return JSON.stringify(getAllItems(), null, 2);
}

/**
 * 7. Parse `rawJsonString` and safely replace stored records ONLY IF valid.
 * - Must parse inside try/catch.
 * - Parsed value MUST be an Array where every element is a non-null object
 *   with non-empty string `id`, `title`, and `category` fields.
 * - If invalid, throw an Error WITHOUT modifying existing localStorage data!
 * - If valid, save to localStorage and return the imported array.
 */
function importJSON(rawJsonString) {
  // TODO: Parse, validate schema of every item, save if valid, or throw Error
  let parsed;
  try {
    parsed = JSON.parse(rawJsonString);
  } catch (error) {
    throw new Error("Import failed: invalid JSON.");
  }

  if (!Array.isArray(parsed)) {
    throw new Error("Import failed: data must be an array.");
  }

  const allValid = parsed.every(
    (item) =>
      item !== null &&
      typeof item === "object" &&
      isNonEmptyString(item.id) &&
      isNonEmptyString(item.title) &&
      isNonEmptyString(item.category)
  );

  if (!allValid) {
    throw new Error("Import failed: every record needs a non-empty id, title, and category.");
  }

  saveItems(parsed);
  return parsed;
}