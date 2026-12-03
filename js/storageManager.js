const STORAGE_KEY = "s2b_w5_activity_records";

function saveItems(items) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function getAllItems() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(data) ? data : [];
  } catch (error) {
    return [];
  }
}

function createItem({ title, category, status = "open" }) {
  if (typeof title !== "string" || title.trim() === "") {
    throw new Error("Title is required.");
  }
  if (typeof category !== "string" || category.trim() === "") {
    throw new Error("Category is required.");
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


function getItemById(id) {
  return getAllItems().find((item) => item.id === id) || null;
}


function updateItem(id, updates) {
  const items = getAllItems();
  const item = items.find((item) => item.id === id);
  if (!item) return null;

  if (updates.title) item.title = updates.title.trim();
  if (updates.category) item.category = updates.category.trim();
  if (updates.status) item.status = updates.status;

  saveItems(items);
  return item;
}


function deleteItem(id) {
  const items = getAllItems();
  const remaining = items.filter((item) => item.id !== id);
  if (remaining.length === items.length) return false;

  saveItems(remaining);
  return true;
}


function exportJSON() {
  return JSON.stringify(getAllItems(), null, 2);
}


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
        typeof item.category === "string"
    );

  if (!isValid) {
    throw new Error("JSON must be a non-empty array of valid records.");
  }

  saveItems(data);
  return data;
}