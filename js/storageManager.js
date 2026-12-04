const STORAGE_KEY = "s2b_w5_activity_records";
const ALLOWED_STATUSES = ["open", "in_progress", "completed", "closed"];

// Save the array to localStorage (it only stores strings, so we use JSON.stringify)
function saveItems(items) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

// 1) Get all items. Returns [] if storage is empty or broken
function getAllItems() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(data) ? data : [];
  } catch (error) {
    return [];
  }
}

// 2) Create a new item
function createItem({ title, category, status = "open" }) {
  if (typeof title !== "string" || title.trim() === "") {
    throw new Error("Title is required.");
  }
  if (typeof category !== "string" || category.trim() === "") {
    throw new Error("Category is required.");
  }
  if (!ALLOWED_STATUSES.includes(status)) {
    throw new Error("Invalid status.");
  }

  const newItem = {
    id: Date.now().toString(),
    title: title.trim(),
    category: category.trim(),
    status: status,
    createdAt: new Date().toISOString(),
  };

  const items = getAllItems();
  items.push(newItem);
  saveItems(items);
  return newItem;
}

// 3) Find one item by id
function getItemById(id) {
  return getAllItems().find((item) => item.id === id) || null;
}

// 4) Update title, category and status only
function updateItem(id, updates = {}) {
  const items = getAllItems();
  const item = items.find((item) => item.id === id);
  if (!item) return null;

  if (updates.title !== undefined) {
    if (typeof updates.title !== "string" || updates.title.trim() === "") {
      throw new Error("Title is required.");
    }
    item.title = updates.title.trim();
  }
  if (updates.category !== undefined) {
    if (typeof updates.category !== "string" || updates.category.trim() === "") {
      throw new Error("Category is required.");
    }
    item.category = updates.category.trim();
  }
  if (updates.status !== undefined) {
    if (!ALLOWED_STATUSES.includes(updates.status)) {
      throw new Error("Invalid status.");
    }
    item.status = updates.status;
  }

  saveItems(items);
  return item;
}

// 5) Delete an item
function deleteItem(id) {
  const items = getAllItems();
  const remaining = items.filter((item) => item.id !== id);
  if (remaining.length === items.length) return false;

  saveItems(remaining);
  return true;
}

// 6) Export all items as formatted JSON text
function exportJSON() {
  return JSON.stringify(getAllItems(), null, 2);
}

// 7) Import items from JSON text (only saves if everything is valid)
function importJSON(rawJsonString) {
  let data;
  try {
    data = JSON.parse(rawJsonString);
  } catch (error) {
    throw new Error("Invalid JSON.");
  }

  const isValid =
    Array.isArray(data) &&
    data.length > 0 &&
    data.every(
      (item) =>
        item &&
        typeof item.id === "string" &&
        typeof item.title === "string" &&
        item.title.trim() !== "" &&
        typeof item.category === "string" &&
        item.category.trim() !== ""
    );

  if (!isValid) {
    throw new Error("JSON must be a non-empty array of valid records.");
  }

  saveItems(data);
  return data;
}