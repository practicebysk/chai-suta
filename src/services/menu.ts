import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase/config";
import type { MenuItem, MenuItemInput } from "@/types";

const menuRef = collection(db, "menu");

/** Fetch all menu items, ordered by their `order` field (grouped by category in the UI). */
export async function getMenuItems(): Promise<MenuItem[]> {
  const snap = await getDocs(query(menuRef, orderBy("order", "asc")));
  return snap.docs.map((d) => {
    const data = d.data();
    return {
      id: d.id,
      name: data.name ?? "",
      price: data.price ?? "",
      category: data.category ?? "Others",
      description: data.description ?? "",
      order: data.order ?? 0,
      createdAt: data.createdAt ?? null,
    };
  });
}

export async function addMenuItem(data: MenuItemInput): Promise<string> {
  // const created = await addDoc(menuRef, {
  //   ...data,
  //   category: data.category || "Others",
  //   order: data.order ?? 0,
  //   createdAt: serverTimestamp(),
  // });
  // return created.id;
  try {
    const created = await addDoc(menuRef, {
      ...data,
      category: data.category || "Others",
      order: data.order ?? 0,
      createdAt: serverTimestamp(),
    });

    return created.id;
  } catch (error) {
    console.error("Add Menu Error:", error);
    throw error;
  }

}

export async function updateMenuItem(
  id: string,
  data: Partial<MenuItemInput>
): Promise<void> {
  await updateDoc(doc(db, "menu", id), data);
}

export async function deleteMenuItem(id: string): Promise<void> {
  await deleteDoc(doc(db, "menu", id));
}
