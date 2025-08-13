import { getDB } from "./db";
import { ObjectType } from "@/constants/CardType";

export async function addCardIndexDB(cards: ObjectType) {
  const db = await getDB();
  await db.add("cards", cards);
}

export async function getAllCardsIndexDB() {
  const db = await getDB();
  return await db.getAll("cards");
}

export async function deleteCardByIdIndexDB(id: number) {
  const db = await getDB();
  await db.delete("cards", id);
}

export async function deleteAllCardsIndexDB() {
  const db = await getDB();
  const tx = db.transaction("cards", "readwrite");
  await tx.objectStore("cards").clear();
  await tx.done;
}

export async function updateCardIndexDB(card: ObjectType) {
  const db = await getDB();
  const key = JSON.stringify(card);
  await db.put("cards", { cardInfo: key, ...card });
}
