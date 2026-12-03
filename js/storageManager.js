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

  try
  {
    const raw = localStorage.getItem(STORAGE_KEY);

    if (raw === null)
      {
        return [];
      }

    const parsed = JSON.parse(raw);
    return Array.isArray(parsed)? parsed : [];
  }

  catch (error)
  {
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
  
  const newItem = {
    id: Date.now().toString(),
    title: title.trim(),
    category: category.trim(),
    status: status,
    createdAt: new Date().toISOString()
  };

  const allItems = getAllItems();
  allItems.push(newItem);

  try
  {
    console.log(localStorage.setItem(STORAGE_KEY, JSON.stringify(allItems)));
  }

  catch (error)
  {
    throw new Error("createItem() is not implemented yet.");
  }

  return newItem;
}

/**
 * 3. Find and return a single record matching `id`, or `null` if not found.
 */
function getItemById(id) {
  // TODO: Search getAllItems() for matching id

  const items = getAllItems();
  const found = items.find((item) => item.id === id);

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
  const index = items.findIndex((item) => item.id === id);

  const item = items[index];

  if (updates.title) {
    item.title = updates.title;
  }
  if (updates.category) {
    item.category = updates.category;
  }
  if (updates.status) {
    item.status = updates.status;
  }

  console.log(localStorage.setItem(STORAGE_KEY, JSON.stringify(items)));
  return item;

}

/**
 * 5. Delete a record by `id`.
 * - Persist the filtered array to localStorage.
 * - Return true if a record was removed, or false if id was not found.
 */
function deleteItem(id) {
  // TODO: Remove matching item, save to localStorage, and return boolean result

  const items = getAllItems();
  const newItems = items.filter((item) => item.id !== id);

  if (newItems.length === items.length)
  {
    return false;
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(newItems));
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

  let items;

  try
  {
    items = JSON.parse(rawJsonString);
  }
  
  catch (error)
  {
    throw new Error("Invalid JSON string");
  }

  if (!Array.isArray(items) || items.length === 0)
  {
    throw new Error("JSON must be a non-empty array");
  }

  for (let i = 0; i < items.length; i++)  
  {
    const item = items[i];

    if (!item || typeof item !== "object")
    {
      throw new Error("Invalid item in array");
    }

    if (typeof item.id !== "string" || item.id.trim() === "")
    {
      throw new Error("Item id must be a non-empty string");
    }

    if (typeof item.title !== "string" || item.title.trim() === "")
    {
      throw new Error("Item title must be a non-empty string");
    }

    if (typeof item.category !== "string" || item.category.trim() === "")
    {
      throw new Error("Item category must be a non-empty string");
    }
  }

  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  return items;
}