const THREADS = [
  { title: "Who wins Makhachev vs Machado Garry?", category: "Rankings & Debates", replies: 84 },
  { title: "Underrated prospects nobody's talking about", category: "Off-Topic", replies: 41 },
  { title: "Best gyms for BJJ in Europe right now", category: "BJJ", replies: 27 },
];

export default function ForumCta() {
  return (
    <section className="mx-auto max-w-content px-[28px] py-16">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-[1fr_1.1fr]">
        <div>
          <span className="font-cond text-xs uppercase tracking-[0.2em] text-accent">
            The community
          </span>
          <h2 className="font-display mt-2 text-3xl text-text-primary">
            Join the conversation
          </h2>
          <p className="font-body mt-3 max-w-md text-sm text-text-dim">
            Debate the rankings, break down fights, and talk shop with people who
            actually know the sport.
          </p>
          <div className="mt-6 flex gap-3">
            <button className="font-cond bg-accent px-[18px] py-[10px] text-[13px] font-bold uppercase tracking-[0.04em] text-black shadow-glow">
              Create account
            </button>
            <button className="font-cond border border-border-strong px-[18px] py-[10px] text-[13px] font-bold uppercase tracking-[0.04em] text-text-primary">
              Browse forum
            </button>
          </div>
        </div>

        <div className="border border-border p-5">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-cond text-sm font-bold uppercase tracking-[0.08em] text-text-primary">
              Hot threads
            </h3>
            <span className="font-cond flex items-center gap-1 text-xs text-positive">
              <span className="h-2 w-2 rounded-full bg-positive" /> 312 online
            </span>
          </div>
          <div className="divide-y divide-border">
            {THREADS.map((t) => (
              <div key={t.title} className="flex items-center justify-between py-3">
                <div>
                  <p className="font-cond text-sm font-semibold uppercase text-text-primary">
                    {t.title}
                  </p>
                  <p className="font-cond text-xs uppercase tracking-[0.06em] text-text-muted">
                    in {t.category}
                  </p>
                </div>
                <span className="font-cond text-sm font-bold text-accent">
                  {t.replies}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
