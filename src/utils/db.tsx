import { openDB } from "idb";

export async function getDB() {
  return openDB("cards", 1, {
    upgrade(db) {
      if (!db.objectStoreNames.contains("cards")) {
        db.createObjectStore("cards", { keyPath: "cardInfo" });
      }
    },
  });
}
