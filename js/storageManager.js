const STORAGE_KEY = "s2b_w5_activity_records";
const ALLOWED_STATUSES = ["open", "in-progress", "in_progress", "completed", "done", "closed"];

/**
 * 1. Safely retrieve all records from localStorage.
 */
function getAllItems() {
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
 * 2. Create a new activity record, append it, and persist to localStorage.
 */
function createItem({ title, category, status = "open" }) {
  if (!title || typeof title !== "string" || title.trim() === "") {
    throw new Error("Title is required");
  }
  if (!category || typeof category !== "string" || category.trim() === "") {
    throw new Error("Category is required");
  }

  const normalizedStatus =
    typeof status === "string" && status.trim() !== ""
      ? status.trim().toLowerCase()
      : "open";

  if (!ALLOWED_STATUSES.includes(normalizedStatus)) {
    throw new Error(`Invalid status: ${status}`);
  }

  const newItem = {
    id: `rec_${Date.now()}`,
    title: title.trim(),
    category: category.trim(),
    status: normalizedStatus,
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
  const items = getAllItems();
  const found = items.find(function (item) {
    return item.id === id;
  });
  return found || null;
}

/**
 * 4. Update an existing record by `id` with type checks and persist to localStorage.
 */
function updateItem(id, updates = {}) {
  const items = getAllItems();
  const index = items.findIndex(function (item) {
    return item.id === id;
  });
  if (index === -1) {
    return null;
  }

  if (updates.title !== undefined) {
    if (typeof updates.title !== "string" || updates.title.trim() === "") {
      throw new Error("Title must be a non-empty string");
    }
    items[index].title = updates.title.trim();
  }

  if (updates.category !== undefined) {
    if (typeof updates.category !== "string" || updates.category.trim() === "") {
      throw new Error("Category must be a non-empty string");
    }
    items[index].category = updates.category.trim();
  }

  if (updates.status !== undefined) {
    if (
      typeof updates.status !== "string" ||
      !ALLOWED_STATUSES.includes(updates.status.trim().toLowerCase())
    ) {
      throw new Error("Invalid status value");
    }
    items[index].status = updates.status.trim().toLowerCase();
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  return items[index];
}

/**
 * 5. Delete a record by `id` and persist the filtered array to localStorage.
 */
function deleteItem(id) {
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
  const items = getAllItems();
  return JSON.stringify(items, null, 2);
}

/**
 * 7. Parse `rawJsonString` and safely replace stored records ONLY IF valid and non-empty.
 */
function importJSON(rawJsonString) {
  let parsed;
  try {
    parsed = JSON.parse(rawJsonString);
  } catch (err) {
    throw new Error("Invalid JSON format");
  }

  if (!Array.isArray(parsed) || parsed.length === 0) {
    throw new Error("Data must be a non-empty array");
  }

  for (let i = 0; i < parsed.length; i++) {
    const item = parsed[i];
    if (
      !item ||
      typeof item !== "object" ||
      typeof item.id !== "string" ||
      item.id.trim() === "" ||
      typeof item.title !== "string" ||
      item.title.trim() === "" ||
      typeof item.category !== "string" ||
      item.category.trim() === ""
    ) {
      throw new Error("Invalid item schema");
    }
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
  return true;
}

export {
  getAllItems,
  createItem,
  getItemById,
  updateItem,
  deleteItem,
  exportJSON,
  importJSON
};