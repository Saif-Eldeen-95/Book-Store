// Temporary in-browser database, used until the Back-End is ready.
// Only the files in src/api should import it.
import { createSeed } from "./seed";

const KEY = "bookstore-mock-db";
let memory = null;

export function readDb() {
  if (memory) return memory;
  try {
    memory = JSON.parse(localStorage.getItem(KEY));
  } catch {
    memory = null;
  }
  memory ??= createSeed();
  return memory;
}

// Runs a change on a copy, so a failed operation leaves the data untouched.
export function updateDb(change) {
  const draft = structuredClone(readDb());
  const result = change(draft);
  memory = draft;
  try {
    localStorage.setItem(KEY, JSON.stringify(draft));
  } catch {
    // Storage is unavailable: the data lives until the page is reloaded.
  }
  return structuredClone(result);
}

export const query = (select) => Promise.resolve(structuredClone(select(readDb())));

export const mutate = async (change) => updateDb(change);
