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
        if (!data) {
            return [];
        }
        const parsed = JSON.parse(data);
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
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
  if (typeof title !== "string" || !title.trim()) {
        throw new Error("Title must be a non-empty string.");
    }

    if (typeof category !== "string" || !category.trim()) {
        throw new Error("Category must be a non-empty string.");
    }

    const newItem = {
        id: `rec_${Date.now()}`,
        title: title.trim(),
        category: category.trim(),
        status,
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
  return items.find(item => item.id === id) || null;
}

/**
 * 4. Update an existing record by `id` with fields from `updates` (e.g., { title, category, status }).
 * - If id is not found, return null.
 * - Merge updates without overwriting `id` or `createdAt`, save to localStorage, and return updated record.
 */
function updateItem(id, updates) {
  // TODO: Find item by id, merge updates, persist updated array, and return updated item
  const items = getAllItems();
  const index = items.findIndex(item => item.id === id);
  
  if (index === -1) {
        return null;
    }
    const allowedFields = ["title", "category", "status"];
    const updatedFields = {};

    for (const field of allowedFields) {
        if (Object.hasOwn(updates, field)) {
            if (
                typeof updates[field] !== "string" ||
                !updates[field].trim()
            ) {
                throw new Error(`${field} must be a non-empty string.`);
            }
            updatedFields[field] = updates[field].trim();
        }
    }

    items[index] = {
        ...items[index],
        ...updatedFields
    };

    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    return items[index];
}

/**
 * 5. Delete a record by `id`.
 * - Persist the filtered array to localStorage.
 * - Return true if a record was removed, or false if id was not found.
 */
function deleteItem(id) {
  // TODO: Remove matching item, save to localStorage, and return boolean result
  const items = getAllItems();
  const index = items.findIndex(item => item.id === id);

  if (updateItem.length === items.length) {
        return false;
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updateItem));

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
  try {
        const importedItems = JSON.parse(rawJsonString);

        if (
            !Array.isArray(importedItems) ||
            importedItems.length === 0
        ) {
            return false;
        }

        const isValid = importedItems.every(item =>
            item !== null &&
            typeof item === "object" &&
            !Array.isArray(item) &&
            typeof item.id === "string" &&
            item.id.trim() !== "" &&
            typeof item.title === "string" &&
            item.title.trim() !== "" &&
            typeof item.category === "string" &&
            item.category.trim() !== ""
        );

        if (!isValid) {
            return false;
        }

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(importedItems)
        );

        return true;
    } catch (error) {
        return false;
    }
}
