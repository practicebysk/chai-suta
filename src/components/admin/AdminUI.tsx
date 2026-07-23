import type { ReactNode } from "react";

/** Page title + optional description for admin pages. */
export function AdminHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="font-display text-2xl font-bold text-ink sm:text-3xl">
          {title}
        </h1>
        {description && <p className="mt-1 text-sm text-ink/50">{description}</p>}
      </div>
      {action}
    </div>
  );
}

/** White rounded card used to group admin form sections. */
export function Panel({
  title,
  children,
}: {
  title?: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-3xl border border-black/5 bg-white p-6 shadow-soft sm:p-8">
      {title && (
        <h2 className="mb-5 font-display text-lg font-semibold text-ink">{title}</h2>
      )}
      {children}
    </section>
  );
}
