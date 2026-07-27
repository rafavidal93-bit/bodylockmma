import CharacterPortrait from "../CharacterPortrait";

export default function EventHero() {
  return (
    <section className="hero-sunset relative min-h-[560px] overflow-hidden">
      <svg
        className="pointer-events-none absolute left-1/2 top-1/2 h-[700px] w-[700px] -translate-x-1/2 -translate-y-1/2 opacity-[0.05]"
        viewBox="0 0 200 200"
        fill="none"
      >
        <polygon
          points="183.15,134.44 134.44,183.15 65.56,183.15 16.85,134.44 16.85,65.56 65.56,16.85 134.44,16.85 183.15,65.56"
          stroke="#f3ebff"
          strokeWidth="4"
        />
      </svg>

      <div className="relative mx-auto grid max-w-content grid-cols-1 gap-6 px-[28px] py-16 md:grid-cols-3">
        <div className="flex flex-col justify-end">
          <div className="aspect-[3/4] w-full overflow-hidden">
            <CharacterPortrait name="Makhachev" gender="men" />
          </div>
          <h3 className="font-display mt-4 text-[clamp(30px,4vw,58px)] leading-[0.95] text-text-primary">
            Makhachev
          </h3>
          <p className="font-cond text-sm uppercase tracking-[0.08em] text-text-muted">
            28-1-0 · Welterweight Champion
          </p>
        </div>

        <div className="flex flex-col items-center justify-center text-center">
          <span className="font-cond text-xs uppercase tracking-[0.2em] text-accent">
            Coming event
          </span>
          <span className="font-display my-2 text-[clamp(56px,9vw,116px)] leading-none text-accent drop-shadow-[0_0_20px_rgba(255,46,154,0.6)]">
            VS
          </span>
          <p className="font-cond text-sm uppercase tracking-[0.08em] text-text-secondary">
            UFC 330 · Aug 15, 2026
          </p>
          <div className="mt-6 flex gap-3">
            <button className="font-cond bg-accent px-[18px] py-[10px] text-[13px] font-bold uppercase tracking-[0.04em] text-black shadow-glow">
              Full card
            </button>
            <button className="font-cond border border-border-strong px-[18px] py-[10px] text-[13px] font-bold uppercase tracking-[0.04em] text-text-primary">
              Buy tickets
            </button>
          </div>
        </div>

        <div className="flex flex-col justify-end items-end text-right">
          <div className="aspect-[3/4] w-full overflow-hidden">
            <CharacterPortrait name="Machado Garry" gender="men" />
          </div>
          <h3 className="font-display mt-4 text-[clamp(30px,4vw,58px)] leading-[0.95] text-text-primary">
            Machado Garry
          </h3>
          <p className="font-cond text-sm uppercase tracking-[0.08em] text-text-muted">
            17-1-0 · Challenger
          </p>
        </div>
      </div>
    </section>
  );
}
