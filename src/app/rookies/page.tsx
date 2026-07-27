import type { Metadata } from "next";
import Link from "next/link";
import CharacterPortrait from "@/components/CharacterPortrait";
import RookiesExplorer from "@/components/rookies/RookiesExplorer";
import { PROSPECT_OF_MONTH } from "@/data/rookies";
import { slugify } from "@/lib/slug";

export const metadata: Metadata = {
  title: "Rookies — Body Lock MMA",
  description:
    "The prospects and next-generation talents to watch, tracked division by division with the stats that matter.",
};

export default function RookiesPage() {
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
            Home / Rookies
          </div>
          <h1 className="font-display mt-3 text-[40px] leading-[0.9] text-white sm:text-[56px] lg:text-[76px]">
            RISING TALENT
          </h1>
          <div className="mt-[18px] h-1 w-16 bg-accent shadow-glow" />
          <p className="font-body mt-4 max-w-[60ch] text-base leading-[1.55] text-text-muted">
            The prospects and next-generation talents to watch — tracked
            division by division with the stats that matter.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-content px-[28px] pt-[34px]">
        <Link
          href={`/fighters/${slugify(PROSPECT_OF_MONTH.name)}`}
          className="grid grid-cols-1 overflow-hidden border border-border-strong sm:grid-cols-[280px_1fr]"
          style={{
            background:
              "radial-gradient(70% 140% at 15% 0%, rgba(214,50,170,.18), #1e1444 62%)",
          }}
        >
          <div className="aspect-square overflow-hidden border-b border-border sm:border-b-0 sm:border-r bg-gradient-to-b from-surface-raised to-surface-alt">
            <CharacterPortrait
              name={PROSPECT_OF_MONTH.name}
              gender={PROSPECT_OF_MONTH.gender}
            />
          </div>
          <div className="px-[28px] py-7 sm:py-7 sm:pr-[34px]">
            <div className="font-cond text-xs font-bold uppercase tracking-[0.16em] text-accent">
              Prospect of the Month
            </div>
            <h2 className="font-display mt-2 text-[28px] leading-[0.92] text-white sm:text-[36px] lg:text-[44px]">
              {PROSPECT_OF_MONTH.name}
            </h2>
            <p className="font-body mt-3 max-w-[56ch] text-[15px] leading-[1.6] text-text-muted">
              {PROSPECT_OF_MONTH.bio}
            </p>
            <div className="mt-[18px] flex flex-wrap gap-[22px]">
              <div>
                <span className="font-display text-[28px] text-white">
                  {PROSPECT_OF_MONTH.record}
                </span>{" "}
                <span className="font-cond text-xs uppercase tracking-[0.1em] text-text-dim">
                  Record
                </span>
              </div>
              <div>
                <span className="font-display text-[28px] text-white">
                  {PROSPECT_OF_MONTH.finishRate}
                </span>{" "}
                <span className="font-cond text-xs uppercase tracking-[0.1em] text-text-dim">
                  Finish rate
                </span>
              </div>
              <div>
                <span className="font-display text-[28px] text-white">
                  {PROSPECT_OF_MONTH.age}
                </span>{" "}
                <span className="font-cond text-xs uppercase tracking-[0.1em] text-text-dim">
                  Age
                </span>
              </div>
            </div>
          </div>
        </Link>
      </section>

      <RookiesExplorer />
    </>
  );
}
