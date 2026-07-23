"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  Palette,
  GalleryHorizontal,
  Images,
  UtensilsCrossed,
  FileText,
  Phone,
  Share2,
  Inbox,
  LogOut,
  Menu,
  X,
  ExternalLink,
} from "lucide-react";
import { cn } from "@/utils/cn";
import { logout } from "@/lib/firebase/auth";
import { useSettings } from "@/hooks/useSettings";
import Logo from "@/components/ui/Logo";

const LINKS = [
  { href: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/brand", label: "Brand", icon: Palette },
  { href: "/admin/banners", label: "Banners", icon: GalleryHorizontal },
  { href: "/admin/gallery", label: "Gallery", icon: Images },
  { href: "/admin/menu", label: "Menu", icon: UtensilsCrossed },
  { href: "/admin/content", label: "Content", icon: FileText },
  { href: "/admin/contact-info", label: "Contact Info", icon: Phone },
  { href: "/admin/social", label: "Social Links", icon: Share2 },
  { href: "/admin/inquiries", label: "Inquiries", icon: Inbox },
];

/** Admin sidebar navigation (collapsible on mobile). */
export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { settings } = useSettings();
  const [open, setOpen] = useState(false);

  async function handleLogout() {
    await logout();
    router.replace("/admin/login");
  }

  const nav = (
    <nav className="flex h-full flex-col">
      <div className="px-5 py-6">
        <Logo logo={settings.logo} name={settings.websiteName} variant="light" />
      </div>
      <ul className="flex-1 space-y-1 px-3">
        {LINKS.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <li key={href}>
              <Link
                href={href}
                onClick={() => setOpen(false)}
                className={cn(
                  "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition",
                  active
                    ? "bg-brand-600 text-white shadow-soft"
                    : "text-white/70 hover:bg-white/10 hover:text-white"
                )}
              >
                <Icon className="h-5 w-5" />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="space-y-1 border-t border-white/10 p-3">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-white/70 transition hover:bg-white/10 hover:text-white"
        >
          <ExternalLink className="h-5 w-5" /> View Website
        </Link>
        <button
          onClick={handleLogout}
          className="flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-red-300 transition hover:bg-red-500/20"
        >
          <LogOut className="h-5 w-5" /> Logout
        </button>
      </div>
    </nav>
  );

  return (
    <>
      {/* Mobile top bar */}
      <div className="sticky top-0 z-30 flex items-center justify-between border-b border-black/5 bg-white px-4 py-3 lg:hidden">
        <Logo logo={settings.logo} name={settings.websiteName} />
        <button
          onClick={() => setOpen(true)}
          aria-label="Open menu"
          className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-50 text-brand-700"
        >
          <Menu className="h-6 w-6" />
        </button>
      </div>

      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 bg-ink lg:block">
        {nav}
      </aside>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/50"
            onClick={() => setOpen(false)}
          />
          <div className="absolute left-0 top-0 h-full w-72 bg-ink">
            <button
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="absolute right-3 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white"
            >
              <X className="h-5 w-5" />
            </button>
            {nav}
          </div>
        </div>
      )}
    </>
  );
}
