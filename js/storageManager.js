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
const RecordSchema = {
  id: "string",
  title: "string",
  category: "string",
  status: "string",
  createdAt: "string",
};


/**
 * 1. Read and parse all records from localStorage safely.
 * - If key does not exist (null), return [].
 * - Wrap JSON.parse() in try/catch; if corrupted or not an Array, return [].
 */
function getAllItems() {

  try {
    const getdata= localStorage.getItem(STORAGE_KEY);
  if(getdata === null){
    return [];
  }
    const parsed=JSON.parse(getdata);
    
    if(!Array.isArray(parsed)){
      return [];
    }
    return parsed;
  }
  catch{
   return [];
  }
 
}

/**
 * 2. Create a new activity record, prepend or append it, and persist to localStorage.
 * - Validate that title and category are non-empty strings (throw Error if invalid). done
 * - Generate a unique string id (e.g., `rec_${Date.now()}`) and ISO createdAt timestamp.
 * - Save updated array via JSON.stringify() and return the newly created record object.
 */
function createItem({ title, category, status = "open" }) {
  // TODO: Validate inputs, build record object, save to localStorage, and return new item
   if(title.length == 0 || category.length == 0 ){
  throw new Error("createItem() is not implemented yet.");
  }
  let f=getAllItems();
 

  const createdAt = new Date().toISOString();
const id = `rec_${Date.now()}`;
   const newitem={id,title,category,status,createdAt};
   f.push(newitem);
 localStorage.setItem(STORAGE_KEY,JSON.stringify(f));
 return newitem;
}

/**
 * 3. Find and return a single record matching `id`, or `null` if not found.
 */
function getItemById(id) {
  // TODO: Search getAllItems() for matching id
  const search =getAllItems();
  const find=search.find(((item) => item.id === id));
  if(!find){
    return null;
  }
  else{
 return find;
  }
}

/**
 * 4. Update an existing record by `id` with fields from `updates` (e.g., { title, category, status }).
 * - If id is not found, return null.
 * - Merge updates without overwriting `id` or `createdAt`, save to localStorage, and return updated record.
 */
function updateItem(id, updates) {
  let data = getAllItems();
  let getdata = data.findIndex((item) => item.id === id);

  if (getdata === -1) {
    return null;
  }

  data[getdata].title = updates.title !== undefined ? updates.title : data[getdata].title;
  data[getdata].category = updates.category !== undefined ? updates.category : data[getdata].category;
  data[getdata].status = updates.status !== undefined ? updates.status : data[getdata].status;

  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  return data[getdata];
}
/**
 * 5. Delete a record by `id`.
 * - Persist the filtered array to localStorage.
 * - Return true if a record was removed, or false if id was not found.
 */
function deleteItem(id) {
  let data = getAllItems();
  let getdata = data.findIndex((item) => item.id === id);

  if (getdata === -1) {
    return false;
  }

  data = data.filter((item) => item.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  return true;
}

/**
 * 6. Return a formatted (pretty-printed) JSON string of all stored records.
 */
function exportJSON() {
  // TODO: Return JSON.stringify(getAllItems(), null, 2)
  const alldata=getAllItems();
  return JSON.stringify(alldata,null,2);
  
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
  
  try{
    const test=JSON.parse(rawJsonString);
    if(!Array.isArray(test)){
       throw new Error("WITHOUT modifying existing localStorage data!");
    }
    if(test.id=='null' || test.title=='null' || test.category=='null'){
      throw new Error("WITHOUT modifying existing localStorage data!");
    }
    else{
      localStorage.setItem(STORAGE_KEY,JSON.stringify(test));
      return test;
    }

  }
  catch{
  throw new Error("importJSON() is not implemented yet.");
  }
}
