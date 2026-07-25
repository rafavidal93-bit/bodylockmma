import PhotoSlot from "../PhotoSlot";

const LIST_ITEMS = [
  { category: "Rankings", title: "P4P shake-up after UFC 325" },
  { category: "Prospects", title: "Three Dagestani wrestlers to watch in 2026" },
  { category: "Business", title: "Sponsorship deals fighters actually keep" },
  { category: "Gear", title: "What pros actually wear in the gym" },
];

export default function LatestNews() {
  return (
    <section className="mx-auto max-w-content px-[28px] py-16">
      <div className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="h-[22px] w-[3px] bg-accent" />
          <h2 className="font-display text-2xl text-text-primary">Latest news</h2>
        </div>
        <a href="/news" className="nav-link font-cond text-sm uppercase tracking-[0.08em] text-text-secondary hover:text-accent">
          All stories →
        </a>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-[1.4fr_1fr]">
        <article className="bl-card-lift border border-border">
          <PhotoSlot label="Photo" className="aspect-video w-full" />
          <div className="p-6">
            <span className="font-cond bg-surface-raised px-2 py-1 text-xs uppercase tracking-[0.1em] text-accent">
              Feature
            </span>
            <h3 className="font-cond mt-3 text-[28px] font-bold uppercase leading-tight text-text-primary">
              Inside the camp that's rewriting welterweight
            </h3>
            <p className="font-body mt-2 text-sm text-text-dim">
              A look at how one team's approach to wrestling and recovery is changing
              what a title camp looks like.
            </p>
            <p className="font-cond mt-4 text-xs uppercase tracking-[0.08em] text-text-faint">
              By the Body Lock staff
            </p>
          </div>
        </article>

        <div className="flex flex-col divide-y divide-border">
          {LIST_ITEMS.map((item) => (
            <div key={item.title} className="flex items-center gap-4 py-4">
              <PhotoSlot label="" className="h-[88px] w-[88px] shrink-0" />
              <div>
                <span className="font-cond text-xs uppercase tracking-[0.08em] text-accent">
                  {item.category}
                </span>
                <h4 className="font-cond text-[17px] font-semibold uppercase leading-tight text-text-primary">
                  {item.title}
                </h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
