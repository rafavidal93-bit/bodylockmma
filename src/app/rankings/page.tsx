import type { Metadata } from "next";
import DivisionCard from "@/components/rankings/DivisionCard";
import { ORGANISATIONS, UFC_DIVISIONS } from "@/data/rankings";

export const metadata: Metadata = {
  title: "Rankings — Body Lock MMA",
  description:
    "Champions and contenders across every major MMA organisation, broken down by weight division.",
};

export default function RankingsPage() {
  const otherOrgs = ORGANISATIONS.filter((o) => o.id !== "UFC");

  return (
    <>
      <section
        className="border-b border-border"
        style={{
          background:
            "radial-gradient(90% 140% at 50% -30%, rgba(214,50,170,.20), #160d2e 62%)",
        }}
      >
        <div className="mx-auto max-w-content px-[28px] pb-10 pt-12">
          <div className="font-cond text-xs font-semibold uppercase tracking-[0.14em] text-text-dim">
            Home / Rankings
          </div>
          <h1 className="font-display mt-3 text-[40px] leading-[0.9] text-white sm:text-[56px] lg:text-[76px]">
            RANKINGS
          </h1>
          <div className="mt-[18px] h-1 w-16 bg-accent shadow-glow" />
          <p className="font-body mt-4 max-w-[60ch] text-base leading-[1.55] text-text-muted">
            Champions and contenders across every major organisation, broken
            down by weight division and updated after each event by the Body
            Lock MMA panel.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-content px-[28px] pb-2 pt-8">
        <div className="font-cond mb-3 text-xs font-bold uppercase tracking-[0.14em] text-accent">
          Organisations
        </div>
        <div className="flex flex-wrap gap-[9px]">
          {ORGANISATIONS.map((org) => (
            <a
              key={org.id}
              href={`#${org.id}`}
              className={`font-cond whitespace-nowrap px-[18px] py-[10px] text-[13px] font-bold uppercase tracking-[0.08em] ${
                org.id === "UFC"
                  ? "border border-accent bg-accent/10 text-white"
                  : "border border-border-strong bg-transparent text-text-dim"
              }`}
            >
              {org.label}
            </a>
          ))}
        </div>
      </section>

      <section id="UFC" className="border-t border-border">
        <div className="mx-auto max-w-content px-[28px] py-10">
          <div className="mb-6 flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center border border-border-strong bg-surface-alt grayscale">
              <span className="font-cond text-[9px] uppercase tracking-[0.1em] text-text-faint2">
                Logo
              </span>
            </div>
            <div className="flex-1">
              <h2 className="font-display text-3xl leading-none text-white sm:text-4xl">
                UFC
              </h2>
              <div className="font-cond mt-1 text-xs font-semibold uppercase tracking-[0.1em] text-text-dim">
                Champions & contenders · updated Jul 25
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-x-10 sm:grid-cols-2">
            {UFC_DIVISIONS.map((division) => (
              <DivisionCard key={division.id} division={division} />
            ))}
          </div>
        </div>
      </section>

      {otherOrgs.map((org) => (
        <section
          key={org.id}
          id={org.id}
          className="border-t border-border"
          style={{ background: "#150c2c" }}
        >
          <div className="mx-auto flex max-w-content items-center gap-4 px-[28px] py-[26px]">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center border border-border-strong bg-surface-alt grayscale">
              <span className="font-cond text-[9px] uppercase tracking-[0.1em] text-text-faint2">
                Logo
              </span>
            </div>
            <div className="flex-1">
              <h2 className="font-display text-3xl leading-none text-white sm:text-4xl">
                {org.label}
              </h2>
              <div className="font-cond mt-1 text-xs font-semibold uppercase tracking-[0.1em] text-text-dim">
                Tap to view divisions
              </div>
            </div>
            <span className="font-cond whitespace-nowrap text-[13px] font-bold tracking-[0.08em] text-accent">
              View →
            </span>
          </div>
        </section>
      ))}

      <div className="h-10" />
    </>
  );
}
