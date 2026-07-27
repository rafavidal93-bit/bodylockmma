import CharacterPortrait from "../CharacterPortrait";

const RESULTS = [
  { opponent: "J. Della Maddalena", result: "win" },
  { opponent: "D. Porier", result: "win" },
  { opponent: "A. Volkanovski", result: "win" },
  { opponent: "C. Oliveira", result: "win" },
];

export default function FighterSpotlight() {
  return (
    <section className="hero-sunset py-16">
      <div className="mx-auto max-w-content px-[28px]">
        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-3">
          <div className="space-y-6 text-center md:text-left">
            <div>
              <span className="font-cond text-xs uppercase tracking-[0.1em] text-accent">
                Win streak
              </span>
              <p className="font-display text-4xl text-text-primary">16</p>
            </div>
            <div>
              <span className="font-cond text-xs uppercase tracking-[0.1em] text-accent">
                Title defenses
              </span>
              <p className="font-display text-4xl text-text-primary">1</p>
            </div>
          </div>

          <div className="relative aspect-[3/4] w-full overflow-hidden">
            <CharacterPortrait name="Islam Makhachev" gender="men" />
            <p className="font-display absolute bottom-4 left-4 text-2xl text-text-primary">
              Islam Makhachev
            </p>
          </div>

          <div className="space-y-6 text-center md:text-left">
            <div>
              <span className="font-cond text-xs uppercase tracking-[0.1em] text-accent">
                Record
              </span>
              <p className="font-display text-4xl text-text-primary">28-1-0</p>
            </div>
            <div>
              <span className="font-cond text-xs uppercase tracking-[0.1em] text-accent">
                Division
              </span>
              <p className="font-display text-4xl text-text-primary">Welterweight</p>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4">
          {RESULTS.map((r) => (
            <div
              key={r.opponent}
              className="border border-border-subtle p-4 text-center"
            >
              <span
                className={`font-cond text-xs font-bold uppercase tracking-[0.1em] ${
                  r.result === "win" ? "text-positive" : "text-negative"
                }`}
              >
                {r.result}
              </span>
              <p className="font-cond mt-1 text-sm uppercase text-text-secondary">
                vs {r.opponent}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
