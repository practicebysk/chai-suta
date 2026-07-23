"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Inbox,
  Images,
  GalleryHorizontal,
  Palette,
  FileText,
  Phone,
  Share2,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { AdminHeader } from "@/components/admin/AdminUI";
import Skeleton from "@/components/ui/Skeleton";
import { useAuth } from "@/context/AuthContext";
import { getInquiries } from "@/services/inquiries";
import { getGalleryImages } from "@/services/gallery";
import { getBanners } from "@/services/banners";

interface Stat {
  label: string;
  value: number;
  icon: LucideIcon;
  href: string;
  color: string;
}

const QUICK_LINKS = [
  { href: "/admin/brand", label: "Brand & Logo", icon: Palette },
  { href: "/admin/banners", label: "Banners", icon: GalleryHorizontal },
  { href: "/admin/gallery", label: "Gallery", icon: Images },
  { href: "/admin/content", label: "Website Content", icon: FileText },
  { href: "/admin/contact-info", label: "Contact Info", icon: Phone },
  { href: "/admin/social", label: "Social Links", icon: Share2 },
];

/** Admin dashboard: welcome, live counts, and quick navigation. */
export default function DashboardPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState<Stat[] | null>(null);

  useEffect(() => {
    Promise.all([getInquiries(), getGalleryImages(), getBanners()])
      .then(([inquiries, gallery, banners]) => {
        setStats([
          {
            label: "Inquiries",
            value: inquiries.length,
            icon: Inbox,
            href: "/admin/inquiries",
            color: "bg-brand-100 text-brand-700",
          },
          {
            label: "Gallery Images",
            value: gallery.length,
            icon: Images,
            href: "/admin/gallery",
            color: "bg-accent-100 text-accent-700",
          },
          {
            label: "Banners",
            value: banners.length,
            icon: GalleryHorizontal,
            href: "/admin/banners",
            color: "bg-brand-100 text-brand-700",
          },
        ]);
      })
      .catch((e) => console.error(e));
  }, []);

  return (
    <div>
      <AdminHeader
        title={`Welcome back 👋`}
        description={user?.email ? `Signed in as ${user.email}` : "Manage your website"}
      />

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        {stats
          ? stats.map((s) => (
              <Link
                key={s.label}
                href={s.href}
                className="group flex items-center gap-4 rounded-3xl border border-black/5 bg-white p-6 shadow-soft transition hover:-translate-y-0.5 hover:shadow-glow"
              >
                <span className={`flex h-14 w-14 items-center justify-center rounded-2xl ${s.color}`}>
                  <s.icon className="h-7 w-7" />
                </span>
                <div>
                  <p className="font-display text-3xl font-bold text-ink">{s.value}</p>
                  <p className="text-sm text-ink/50">{s.label}</p>
                </div>
              </Link>
            ))
          : Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-[104px]" />
            ))}
      </div>

      {/* Quick links */}
      <h2 className="mb-4 mt-10 font-display text-lg font-semibold text-ink">
        Manage
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {QUICK_LINKS.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="group flex items-center justify-between rounded-3xl border border-black/5 bg-white p-5 shadow-soft transition hover:-translate-y-0.5 hover:shadow-glow"
          >
            <span className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-700">
                <Icon className="h-5 w-5" />
              </span>
              <span className="font-medium text-ink">{label}</span>
            </span>
            <ArrowRight className="h-5 w-5 text-ink/30 transition group-hover:translate-x-1 group-hover:text-brand-600" />
          </Link>
        ))}
      </div>
    </div>
  );
}
