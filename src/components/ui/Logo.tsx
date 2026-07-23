import Image from "next/image";
import { Coffee } from "lucide-react";
import { cn } from "@/utils/cn";

interface LogoProps {
  logo?: string;
  name: string;
  className?: string;
  /** Text color — use "light" on dark backgrounds. */
  variant?: "dark" | "light";
}

/**
 * Brand logo: shows the uploaded image if present, else a themed fallback mark.
 * Used across header, footer, and login page.
 */
export default function Logo({ logo, name, className, variant = "dark" }: LogoProps) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      {logo ? (
        <Image
          src={logo}
          alt={`${name} logo`}
          width={44}
          height={44}
          className="h-11 w-11 rounded-full object-cover ring-2 ring-brand-500/30"
        />
      ) : (
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-600 text-white shadow-soft">
          <Coffee className="h-6 w-6" />
        </span>
      )}
      <span
        className={cn(
          "font-display text-lg font-bold leading-tight sm:text-xl",
          variant === "light" ? "text-white" : "text-ink"
        )}
      >
        {name}
      </span>
    </span>
  );
}
