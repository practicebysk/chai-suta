import Link from "next/link";
import { Home, Coffee } from "lucide-react";

/** Global 404 page. */
export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-br from-brand-800 to-brand-950 px-5 text-center text-white">
      <Coffee className="mb-6 h-16 w-16 text-brand-300" />
      <h1 className="font-display text-6xl font-bold sm:text-8xl">404</h1>
      <p className="mt-4 text-lg text-white/70">
        Oops! This page seems to have gone for a chai break.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent-500 px-7 py-3.5 font-semibold text-white transition hover:bg-accent-600"
      >
        <Home className="h-5 w-5" /> Back to Home
      </Link>
    </main>
  );
}
