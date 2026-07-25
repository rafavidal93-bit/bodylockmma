const P4P = [
  { rank: 1, name: "Islam Makhachev", division: "Welterweight" },
  { rank: 2, name: "Alexander Volkanovski", division: "Featherweight" },
  { rank: 3, name: "Tom Aspinall", division: "Heavyweight" },
  { rank: 4, name: "Justin Gaethje", division: "Lightweight" },
  { rank: 5, name: "Kayla Harrison", division: "Women's Bantamweight" },
];

export default function RankingsTeaser() {
  return (
    <section className="mx-auto max-w-content px-[28px] py-16">
      <div className="grid grid-cols-1 gap-10 md:grid-cols-[340px_1fr]">
        <div>
          <span className="font-cond text-xs uppercase tracking-[0.2em] text-accent">
            Pound for pound
          </span>
          <h2 className="font-display mt-2 text-3xl text-text-primary">The top 15</h2>
          <p className="font-body mt-3 text-sm text-text-dim">
            Updated after every card, with a transparent methodology behind every
            move.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {["Men's P4P", "Women's P4P"].map((d) => (
              <span
                key={d}
                className="font-cond border border-border-strong px-3 py-1 text-xs uppercase tracking-[0.06em] text-text-secondary"
              >
                {d}
              </span>
            ))}
          </div>
          <button className="font-cond mt-6 bg-accent px-[18px] py-[10px] text-[13px] font-bold uppercase tracking-[0.04em] text-black shadow-glow">
            Full rankings
          </button>
        </div>

        <div className="divide-y divide-border border border-border">
          {P4P.map((f) => (
            <div key={f.rank} className="flex items-center gap-4 px-4 py-3">
              <span
                className={`font-display w-8 text-2xl ${
                  f.rank <= 3 ? "text-accent" : "text-text-faint2"
                }`}
              >
                {f.rank}
              </span>
              <div className="flex-1">
                <p className="font-cond text-sm font-bold uppercase text-text-primary">
                  {f.name}
                </p>
                <p className="font-cond text-xs uppercase tracking-[0.06em] text-text-muted">
                  {f.division}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
