export default function LegalPageHeader({
  crumb,
  title,
  updated,
}: {
  crumb: string;
  title: string;
  updated: string;
}) {
  return (
    <section
      className="border-b border-border"
      style={{
        background:
          "radial-gradient(90% 140% at 50% -30%, rgba(214,50,170,.20), #160d2e 62%)",
      }}
    >
      <div className="mx-auto max-w-content px-[28px] pb-10 pt-12">
        <div className="font-cond text-xs font-semibold uppercase tracking-[0.14em] text-text-dim">
          Home / {crumb}
        </div>
        <h1 className="font-display mt-3 text-[36px] leading-[0.95] text-white sm:text-[48px] lg:text-[60px]">
          {title}
        </h1>
        <div className="mt-4 h-1 w-16 bg-accent shadow-glow" />
        <p className="font-cond mt-4 text-xs uppercase tracking-[0.1em] text-text-faint">
          Last updated {updated}
        </p>
      </div>
    </section>
  );
}
