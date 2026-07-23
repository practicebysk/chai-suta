import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  orderBy,
} from "firebase/firestore";
import { db } from "@/lib/firebase/config";
import type { Banner, BannerInput } from "@/types";

const bannersRef = collection(db, "banners");

/** Fetch all banners ordered by their `order` field ascending. */
export async function getBanners(): Promise<Banner[]> {
  const snap = await getDocs(query(bannersRef, orderBy("order", "asc")));
  return snap.docs.map((d) => ({ id: d.id, ...(d.data() as BannerInput) }));
}

export async function addBanner(data: BannerInput): Promise<string> {
  const created = await addDoc(bannersRef, data);
  return created.id;
}

export async function updateBanner(
  id: string,
  data: Partial<BannerInput>
): Promise<void> {
  await updateDoc(doc(db, "banners", id), data);
}

export async function deleteBanner(id: string): Promise<void> {
  await deleteDoc(doc(db, "banners", id));
}
