/** Reusable page hero/banner for inner pages (below the fixed header). */
export default function PageHeader({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-800 via-brand-700 to-brand-950 pt-32 pb-16 text-center text-white sm:pt-40 sm:pb-20">
      <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full bg-brand-500/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-16 h-72 w-72 rounded-full bg-accent-500/20 blur-3xl" />
      <div className="relative mx-auto max-w-3xl px-5">
        <h1 className="font-display text-4xl font-bold sm:text-5xl">{title}</h1>
        {subtitle && (
          <p className="mx-auto mt-4 max-w-xl text-white/75">{subtitle}</p>
        )}
      </div>
    </section>
  );
}
