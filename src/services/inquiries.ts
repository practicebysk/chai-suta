import {
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  doc,
  query,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase/config";
import type { ContactInquiry, ContactInquiryInput } from "@/types";

const inquiriesRef = collection(db, "contact_inquiries");

/** Fetch all contact inquiries, newest first (admin view). */
export async function getInquiries(): Promise<ContactInquiry[]> {
  const snap = await getDocs(query(inquiriesRef, orderBy("createdAt", "desc")));
  return snap.docs.map((d) => {
    const data = d.data();
    return {
      id: d.id,
      name: data.name ?? "",
      phone: data.phone ?? "",
      email: data.email ?? "",
      message: data.message ?? "",
      createdAt: data.createdAt ?? null,
    };
  });
}

/** Store a new contact inquiry (called from the public contact form). */
export async function addInquiry(
  data: ContactInquiryInput
): Promise<string> {
  const created = await addDoc(inquiriesRef, {
    ...data,
    createdAt: serverTimestamp(),
  });
  return created.id;
}

export async function deleteInquiry(id: string): Promise<void> {
  await deleteDoc(doc(db, "contact_inquiries", id));
}
