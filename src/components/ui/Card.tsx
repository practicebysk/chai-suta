import type { HTMLAttributes } from "react";
import { cn } from "@/utils/cn";

/** Rounded, soft-shadow card with optional glassmorphism. */
export default function Card({
  className,
  glass = false,
  ...props
}: HTMLAttributes<HTMLDivElement> & { glass?: boolean }) {
  return (
    <div
      className={cn(
        "rounded-3xl border p-6 transition-shadow duration-300",
        glass
          ? "border-white/40 bg-white/60 backdrop-blur-xl shadow-soft"
          : "border-black/5 bg-white shadow-soft hover:shadow-glow",
        className
      )}
      {...props}
    />
  );
}
