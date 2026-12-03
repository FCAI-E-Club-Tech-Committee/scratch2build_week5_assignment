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

/**
 * 1. Read and parse all records from localStorage safely.
 * - If key does not exist (null), return [].
 * - Wrap JSON.parse() in try/catch; if corrupted or not an Array, return [].
 */
function getAllItems() {
  // TODO: Implement safe retrieval from localStorage
try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data === null) {
      return [];
    }
    const parsedData = JSON.parse(data);
    if (Array.isArray(parsedData)) {
      return parsedData;
    } else {
      return [];
    }
  } catch (err) {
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
if (!title || typeof title !== "string" || title.trim() === "") {
    throw new Error("Title is required");
  }
  if (!category || typeof category !== "string" || category.trim() === "") {
    throw new Error("Category is required");
  }

  const newItem = {
    id: `rec_${Date.now()}`,
    title: title.trim(),
    category: category.trim(),
    status: status || "open",
    createdAt: new Date().toISOString()
  };

  const items = getAllItems();
  items.push(newItem);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));

  return newItem;
}
/**
 * 3. Find and return a single record matching `id`, or `null` if not found.
 */
function getItemById(id) {
  // TODO: Search getAllItems() for matching id
const items = getAllItems();
  const found = items.find(function (item) {
    return item.id === id;
  });
  return found || null;
}

/**
 * 4. Update an existing record by `id` with fields from `updates` (e.g., { title, category, status }).
 * - If id is not found, return null.
 * - Merge updates without overwriting `id` or `createdAt`, save to localStorage, and return updated record.
 */
function updateItem(id, updates) {
  // TODO: Find item by id, merge updates, persist updated array, and return updated item
const items = getAllItems();
  const index = items.findIndex(function (item) {
    return item.id === id;
  });

  if (index === -1) {
    return null;
  }

  if (updates.title !== undefined) {
    items[index].title = updates.title.trim();
  }
  if (updates.category !== undefined) {
    items[index].category = updates.category.trim();
  }
  if (updates.status !== undefined) {
    items[index].status = updates.status;
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  re
/**
 * 5. Delete a record by `id`.
 * - Persist the filtered array to localStorage.
 * - Return true if a record was removed, or false if id was not found.
 */
function deleteItem(id) {
  // TODO: Remove matching item, save to localStorage, and return boolean result
const items = getAllItems();
  const newItems = items.filter(function (item) {
    return item.id !== id;
  });

  if (newItems.length === items.length) {
    return false;
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(newItems));
  return true;
}

/**
 * 6. Return a formatted (pretty-printed) JSON string of all stored records.
 */
function exportJSON() {
  // TODO: Return JSON.stringify(getAllItems(), null, 2)
const items = getAllItems();
  return JSON.stringify(items, null, 2);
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
  } catch (err) {
    throw new Error("Invalid JSON format");
  }

  if (!Array.isArray(parsed)) {
    throw new Error("Data must be an array");
  }

  for (let i = 0; i < parsed.length; i++) {
    const item = parsed[i];
    if (
      !item ||
      typeof item !== "object" ||
      typeof item.id !== "string" ||
      typeof item.title !== "string" ||
      typeof item.category !== "string"
    ) {
      throw new Error("Invalid item schema");
    }
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
  return parsed;
}