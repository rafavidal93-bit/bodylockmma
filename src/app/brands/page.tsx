import type { Metadata } from "next";
import BrandsExplorer from "@/components/brands/BrandsExplorer";

export const metadata: Metadata = {
  title: "Brands — Body Lock MMA",
  description:
    "The leading MMA and BJJ gear brands, spotlighted by Body Lock MMA.",
};

export default function BrandsPage() {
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
            Home / Brands
          </div>
          <h1 className="font-display mt-3 text-[40px] leading-[0.9] text-white sm:text-[56px] lg:text-[76px]">
            TOP BRANDS
          </h1>
          <div className="mt-[18px] h-1 w-16 bg-accent shadow-glow" />
          <p className="font-body mt-4 max-w-[60ch] text-base leading-[1.55] text-text-muted">
            The gear that defines the sport — the leading MMA and BJJ brands,
            spotlighted by Body Lock MMA.
          </p>
        </div>
      </section>

      <BrandsExplorer />
    </>
  );
}
