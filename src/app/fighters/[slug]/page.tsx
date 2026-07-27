import type { Metadata } from "next";
import Link from "next/link";
import CharacterPortrait from "@/components/CharacterPortrait";
import { FIGHTER_PROFILES } from "@/data/fighterProfiles";

function titleizeSlug(slug: string): string {
  return slug
    .split("-")
    .map((w) => (w.length ? w[0].toUpperCase() + w.slice(1) : w))
    .join(" ");
}

export function generateStaticParams() {
  return Object.keys(FIGHTER_PROFILES).map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const profile = FIGHTER_PROFILES[params.slug];
  const name = profile ? profile.name : titleizeSlug(params.slug);
  return {
    title: `${name} — Body Lock MMA`,
  };
}

export default function FighterProfilePage({ params }: { params: { slug: string } }) {
  const profile = FIGHTER_PROFILES[params.slug];

  if (!profile) {
    return (
      <section className="mx-auto max-w-content px-[28px] py-24 text-center">
        <div className="font-cond text-xs font-semibold uppercase tracking-[0.14em] text-text-dim">
          Home / Fighters / {titleizeSlug(params.slug)}
        </div>
        <h1 className="font-display mt-4 text-4xl text-white sm:text-5xl">
          {titleizeSlug(params.slug).toUpperCase()}
        </h1>
        <p className="font-body mx-auto mt-4 max-w-md text-text-muted">
          This fighter&apos;s full profile — stats, bio, and fight history — is
          coming as we roll out real data. Check back soon.
        </p>
        <Link
          href="/fighters"
          className="font-cond mt-8 inline-block border border-text-faint2 px-6 py-3 text-[13px] font-bold uppercase tracking-[0.1em] text-white"
        >
          Back to Fighters
        </Link>
      </section>
    );
  }

  return (
    <>
      <section
        className="border-b border-border"
        style={{
          background:
            "radial-gradient(80% 120% at 20% -20%, rgba(214,50,170,.20), #160d2e 60%)",
        }}
      >
        <div className="mx-auto grid max-w-content grid-cols-1 items-end gap-8 px-[28px] py-10 sm:grid-cols-[280px_1fr] lg:grid-cols-[360px_1fr] lg:gap-11">
          <div className="aspect-[3/4] overflow-hidden border border-border-strong bg-gradient-to-b from-surface-raised to-surface-alt">
            <CharacterPortrait name={profile.name} gender={profile.gender} />
          </div>
          <div className="pb-3">
            <div className="font-cond text-[13px] font-bold uppercase tracking-[0.16em] text-accent">
              {profile.division} · Rank #{profile.rank}
            </div>
            <h1 className="font-display mt-2 text-[44px] leading-[0.86] text-white sm:text-[64px] lg:text-[88px]">
              {profile.name.split(" ").map((part, i) => (
                <span key={i} className="block">
                  {part}
                </span>
              ))}
            </h1>
            <div className="font-cond mt-3 text-base uppercase tracking-[0.14em] text-text-muted">
              {profile.nickname} · {profile.record}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <button className="font-cond bg-accent px-[26px] py-[13px] text-sm font-bold uppercase tracking-[0.1em] text-black shadow-glow">
                Follow
              </button>
              <Link
                href="/rankings"
                className="font-cond border border-text-faint2 px-[26px] py-[13px] text-sm font-bold uppercase tracking-[0.1em] text-white"
              >
                Rankings
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-content px-[28px] pt-9">
        <div className="flex flex-wrap gap-3">
          {profile.stats.map((s) => (
            <div
              key={s.label}
              className="min-w-[120px] border border-border bg-surface px-4 py-[14px]"
            >
              <div className="font-cond text-[11px] uppercase tracking-[0.12em] text-accent">
                {s.label}
              </div>
              <div className="font-display mt-1 text-2xl leading-[1.1] text-white">
                {s.value}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-content grid-cols-1 gap-11 px-[28px] py-11 lg:grid-cols-[1fr_380px]">
        <div>
          <h2 className="font-display mb-4 text-[26px] text-white">BIOGRAPHY</h2>
          <p className="font-body max-w-[64ch] text-[15px] leading-[1.65] text-text-muted">
            {profile.bio}
          </p>

          <h2 className="font-display mb-[18px] mt-[34px] text-[26px] text-white">
            PERFORMANCE
          </h2>
          <div className="flex flex-col gap-4">
            {profile.performance.map((p) => (
              <div key={p.label}>
                <div className="font-cond mb-[6px] flex justify-between text-xs uppercase tracking-[0.08em] text-text-secondary">
                  <span>{p.label}</span>
                  <span>{p.percent}%</span>
                </div>
                <div className="h-2 border border-border bg-surface-raised">
                  <div
                    className="h-full bg-accent shadow-glow"
                    style={{ width: `${p.percent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="border border-border bg-surface-alt">
          <div className="font-cond border-b border-border-subtle2 px-5 py-4 text-[13px] font-bold uppercase tracking-[0.12em] text-text-secondary">
            Next Fight
          </div>
          <div className="px-5 py-[22px]">
            <div className="font-display text-[30px] leading-none text-accent">
              {profile.nextFight.headline}
            </div>
            <div className="font-cond mt-[10px] text-[13px] font-semibold uppercase tracking-[0.1em] text-text-bright">
              {profile.nextFight.subline}
            </div>
            <div className="font-cond mt-[6px] text-xs uppercase tracking-[0.1em] text-text-dim">
              {profile.nextFight.dateLine}
            </div>
            <button className="font-cond mt-[18px] inline-block bg-accent px-5 py-[11px] text-[13px] font-bold uppercase tracking-[0.1em] text-black shadow-glow">
              Full card
            </button>
          </div>
        </div>
      </section>

      <section className="border-t border-border" style={{ background: "#1a1038" }}>
        <div className="mx-auto max-w-content px-[28px] py-[52px]">
          <div className="mb-6 flex items-baseline gap-4">
            <h2 className="font-display text-2xl text-white sm:text-3xl">
              FIGHT HISTORY
            </h2>
            <span className="inline-block h-[14px] w-[3px] bg-accent" />
          </div>
          <div className="flex flex-col gap-[9px]">
            {profile.fightHistory.map((row, i) => (
              <div
                key={i}
                className="grid grid-cols-[64px_1fr] items-center gap-4 border border-border bg-surface px-5 py-4 sm:grid-cols-[80px_1fr_auto]"
              >
                <div
                  className={`font-cond text-sm font-bold uppercase tracking-[0.08em] ${
                    row.result === "WIN" ? "text-positive" : "text-negative"
                  }`}
                >
                  {row.result}
                </div>
                <div>
                  <div className="font-cond text-[17px] font-semibold uppercase text-white">
                    {row.opponent}
                  </div>
                  <div className="font-body text-[13px] text-text-faint">
                    {row.method}
                  </div>
                </div>
                <div className="font-cond hidden text-xs uppercase tracking-[0.08em] text-text-dim sm:block">
                  {row.event}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
