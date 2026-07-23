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
import type { GalleryImage, GalleryImageInput } from "@/types";

const galleryRef = collection(db, "gallery");

/** Fetch gallery images, newest first. */
export async function getGalleryImages(): Promise<GalleryImage[]> {
  const snap = await getDocs(query(galleryRef, orderBy("createdAt", "desc")));
  return snap.docs.map((d) => {
    const data = d.data();
    return {
      id: d.id,
      image: data.image ?? "",
      imagePublicId: data.imagePublicId ?? "",
      title: data.title ?? "",
      createdAt: data.createdAt ?? null,
    };
  });
}

export async function addGalleryImage(
  data: GalleryImageInput
): Promise<string> {
  const created = await addDoc(galleryRef, {
    ...data,
    createdAt: serverTimestamp(),
  });
  return created.id;
}

export async function updateGalleryImage(
  id: string,
  data: Partial<GalleryImageInput>
): Promise<void> {
  await updateDoc(doc(db, "gallery", id), data);
}

export async function deleteGalleryImage(id: string): Promise<void> {
  await deleteDoc(doc(db, "gallery", id));
}