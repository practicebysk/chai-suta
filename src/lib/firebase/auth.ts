import {
  signInWithEmailAndPassword,
  signOut as fbSignOut,
  onAuthStateChanged,
  type User,
} from "firebase/auth";
import { auth } from "./config";

/** Sign in an admin with email + password. Throws on failure. */
export function login(email: string, password: string) {
  console.log(process.env.NEXT_PUBLIC_FIREBASE_API_KEY);
  return signInWithEmailAndPassword(auth, email, password);
}

/** Sign out the current admin. */
export function logout() {
  return fbSignOut(auth);
}

/** Subscribe to auth state changes. Returns an unsubscribe fn. */
export function subscribeToAuth(cb: (user: User | null) => void) {
  return onAuthStateChanged(auth, cb);
}

export type { User };
