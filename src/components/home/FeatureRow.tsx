import PhotoSlot from "../PhotoSlot";

const FEATURES = [
  { category: "Business of MMA", headline: "Fighter pay is finally becoming public" },
  { category: "Analysis", headline: "Why the welterweight division just got scary" },
];

export default function FeatureRow() {
  return (
    <section className="mx-auto max-w-content px-[28px] py-8">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {FEATURES.map((f) => (
          <div
            key={f.headline}
            className="bl-card-lift relative min-h-[300px] overflow-hidden border border-border"
          >
            <PhotoSlot label="Photo" className="absolute inset-0 h-full w-full" />
            <div className="relative flex h-full min-h-[300px] flex-col justify-between p-6">
              <span className="font-cond w-fit bg-black/60 px-2 py-1 text-xs uppercase tracking-[0.1em] text-accent">
                {f.category}
              </span>
              <h3 className="font-display text-[clamp(26px,3vw,40px)] leading-[0.95] text-text-primary">
                {f.headline}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
