"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Trash2,
  Eye,
  X,
  Mail,
  Phone,
  Calendar,
  Clock,
  ChevronLeft,
  ChevronRight,
  Inbox,
} from "lucide-react";
import { AdminHeader } from "@/components/admin/AdminUI";
import { Input } from "@/components/ui/Input";
import Skeleton from "@/components/ui/Skeleton";
import { useToast } from "@/components/admin/Toast";
import { getInquiries, deleteInquiry } from "@/services/inquiries";
import { formatDate, formatTime, sanitizePhone } from "@/utils/format";
import type { ContactInquiry } from "@/types";

const PAGE_SIZE = 8;

/** Contact Inquiry Management: search, paginate, view details and delete. */
export default function InquiriesPage() {
  const toast = useToast();
  const [inquiries, setInquiries] = useState<ContactInquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<ContactInquiry | null>(null);

  async function load() {
    setLoading(true);
    try {
      setInquiries(await getInquiries());
    } catch {
      toast("error", "Failed to load inquiries");
    } finally {
      setLoading(false);
    }
  }
  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Filter by name / email / phone / message.
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return inquiries;
    return inquiries.filter((i) =>
      [i.name, i.email, i.phone, i.message].some((f) =>
        f.toLowerCase().includes(q)
      )
    );
  }, [inquiries, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, totalPages);
  const pageItems = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  async function handleDelete(id: string) {
    if (!confirm("Delete this inquiry?")) return;
    try {
      await deleteInquiry(id);
      setInquiries((prev) => prev.filter((i) => i.id !== id));
      if (selected?.id === id) setSelected(null);
      toast("success", "Inquiry deleted");
    } catch {
      toast("error", "Delete failed");
    }
  }

  return (
    <div>
      <AdminHeader
        title="Contact Inquiries"
        description={`${inquiries.length} total message${inquiries.length === 1 ? "" : "s"} received.`}
      />

      {/* Search */}
      <div className="relative mb-6 max-w-md">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink/40" />
        <Input
          id="search"
          className="pl-12"
          placeholder="Search by name, email, phone…"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />
      </div>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Skeleton key={i} className="h-16" />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div className="flex flex-col items-center gap-3 rounded-3xl border border-dashed border-black/10 py-16 text-ink/50">
          <Inbox className="h-10 w-10" />
          <p>{search ? "No matching inquiries." : "No inquiries yet."}</p>
        </div>
      ) : (
        <>
          {/* Table (desktop) */}
          <div className="hidden overflow-hidden rounded-3xl border border-black/5 bg-white shadow-soft md:block">
            <table className="w-full text-left text-sm">
              <thead className="bg-brand-50 text-xs uppercase tracking-wide text-ink/50">
                <tr>
                  <th className="px-5 py-3 font-semibold">Name</th>
                  <th className="px-5 py-3 font-semibold">Phone</th>
                  <th className="px-5 py-3 font-semibold">Email</th>
                  <th className="px-5 py-3 font-semibold">Date</th>
                  <th className="px-5 py-3 text-right font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5">
                {pageItems.map((i) => (
                  <tr key={i.id} className="transition hover:bg-brand-50/40">
                    <td className="px-5 py-3 font-medium text-ink">{i.name}</td>
                    <td className="px-5 py-3 text-ink/70">{i.phone}</td>
                    <td className="px-5 py-3 text-ink/70">{i.email}</td>
                    <td className="px-5 py-3 text-ink/70">
                      {formatDate(i.createdAt)}
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex justify-end gap-1">
                        <button
                          onClick={() => setSelected(i)}
                          className="flex h-9 w-9 items-center justify-center rounded-full text-brand-600 hover:bg-brand-50"
                          aria-label="View details"
                        >
                          <Eye className="h-5 w-5" />
                        </button>
                        <button
                          onClick={() => handleDelete(i.id)}
                          className="flex h-9 w-9 items-center justify-center rounded-full text-red-600 hover:bg-red-50"
                          aria-label="Delete"
                        >
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Cards (mobile) */}
          <ul className="space-y-3 md:hidden">
            {pageItems.map((i) => (
              <li
                key={i.id}
                className="rounded-3xl border border-black/5 bg-white p-4 shadow-soft"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <p className="font-semibold text-ink">{i.name}</p>
                    <p className="truncate text-sm text-ink/60">{i.email}</p>
                    <p className="text-sm text-ink/60">{i.phone}</p>
                    <p className="mt-1 text-xs text-ink/40">
                      {formatDate(i.createdAt)} · {formatTime(i.createdAt)}
                    </p>
                  </div>
                  <div className="flex shrink-0 gap-1">
                    <button
                      onClick={() => setSelected(i)}
                      className="flex h-9 w-9 items-center justify-center rounded-full text-brand-600 hover:bg-brand-50"
                      aria-label="View details"
                    >
                      <Eye className="h-5 w-5" />
                    </button>
                    <button
                      onClick={() => handleDelete(i.id)}
                      className="flex h-9 w-9 items-center justify-center rounded-full text-red-600 hover:bg-red-50"
                      aria-label="Delete"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-6 flex items-center justify-center gap-2">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={current === 1}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-ink/60 transition hover:bg-brand-50 disabled:opacity-30"
                aria-label="Previous page"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <span className="text-sm text-ink/60">
                Page {current} of {totalPages}
              </span>
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={current === totalPages}
                className="flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-ink/60 transition hover:bg-brand-50 disabled:opacity-30"
                aria-label="Next page"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          )}
        </>
      )}

      {/* Details modal */}
      {selected && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/50 p-4 backdrop-blur"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-soft sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-5 flex items-start justify-between">
              <div>
                <h3 className="font-display text-2xl font-bold text-ink">
                  {selected.name}
                </h3>
                <p className="text-sm text-ink/50">Inquiry details</p>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-black/5 text-ink/60 hover:bg-black/10"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <Row icon={Phone} label="Phone">
                <a href={`tel:${sanitizePhone(selected.phone)}`} className="text-brand-700 hover:underline">
                  {selected.phone}
                </a>
              </Row>
              <Row icon={Mail} label="Email">
                <a href={`mailto:${selected.email}`} className="text-brand-700 hover:underline">
                  {selected.email}
                </a>
              </Row>
              <Row icon={Calendar} label="Date">
                {formatDate(selected.createdAt)}
              </Row>
              <Row icon={Clock} label="Time">
                {formatTime(selected.createdAt)}
              </Row>
            </div>

            <div className="mt-5 rounded-2xl bg-brand-50 p-4">
              <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-ink/50">
                Message
              </p>
              <p className="whitespace-pre-line text-sm leading-relaxed text-ink/80">
                {selected.message}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Row({
  icon: Icon,
  label,
  children,
}: {
  icon: typeof Mail;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700">
        <Icon className="h-4 w-4" />
      </span>
      <span className="w-16 text-ink/40">{label}</span>
      <span className="font-medium text-ink">{children}</span>
    </div>
  );
}
