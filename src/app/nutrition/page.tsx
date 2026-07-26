import type { Metadata } from "next";
import PhotoSlot from "@/components/PhotoSlot";
import NutritionExplorer from "@/components/nutrition/NutritionExplorer";
import { FEATURED_ARTICLE } from "@/data/nutrition";

export const metadata: Metadata = {
  title: "Nutrition — Body Lock MMA",
  description:
    "Articles and research on how combat athletes fuel, hydrate and recover. Informational only, not medical or dietary advice.",
};

export default function NutritionPage() {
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
            Home / Nutrition
          </div>
          <h1 className="font-display mt-3 text-[40px] leading-[0.9] text-white sm:text-[56px] lg:text-[76px]">
            NUTRITION
          </h1>
          <div className="mt-[18px] h-1 w-16 bg-accent shadow-glow" />
          <p className="font-body mt-4 max-w-[60ch] text-base leading-[1.55] text-text-muted">
            Articles and the latest research on how combat athletes fuel,
            hydrate and recover — reported by the Body Lock MMA team.
            Informational only, not medical or dietary advice.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-content px-[28px] pt-[34px]">
        <div
          className="grid grid-cols-1 overflow-hidden border border-border-strong sm:grid-cols-[340px_1fr]"
          style={{
            background:
              "radial-gradient(70% 150% at 12% 0%, rgba(214,50,170,.18), #1e1444 60%)",
          }}
        >
          <PhotoSlot
            label="Photo"
            className="min-h-[220px] grayscale border-b border-border sm:border-b-0 sm:border-r bg-gradient-to-b from-surface-raised to-surface-alt"
          />
          <div className="px-[28px] py-8">
            <div className="font-cond text-xs font-bold uppercase tracking-[0.16em] text-accent">
              Latest Research
            </div>
            <h2 className="font-display mt-2 text-[26px] leading-[0.95] text-white sm:text-[34px] lg:text-[42px]">
              {FEATURED_ARTICLE.headline}
            </h2>
            <p className="font-body mt-3 max-w-[60ch] text-[15px] leading-[1.6] text-text-muted">
              {FEATURED_ARTICLE.blurb}
            </p>
            <div className="font-cond mt-4 text-[11px] uppercase tracking-[0.1em] text-text-faint">
              {FEATURED_ARTICLE.meta}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-content px-[28px] pb-3 pt-11">
        <div className="mb-5 flex items-baseline gap-4">
          <h2 className="font-display text-2xl text-white sm:text-3xl">
            ARTICLES &amp; RESEARCH
          </h2>
          <span className="inline-block h-[14px] w-[3px] bg-accent" />
        </div>
      </section>

      <NutritionExplorer />
    </>
  );
}
