import type { Metadata } from "next";
import PhotoSlot from "@/components/PhotoSlot";
import BrandsExplorer from "@/components/brands/BrandsExplorer";
import { BRAND_OF_MONTH } from "@/data/brands";

export const metadata: Metadata = {
  title: "Brands — Body Lock MMA",
  description:
    "The leading MMA and BJJ gear brands, rated and reviewed by the Body Lock MMA community.",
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
            rated and reviewed by the Body Lock MMA community.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-content px-[28px] pt-[34px]">
        <div
          className="grid grid-cols-1 overflow-hidden border border-border-strong sm:grid-cols-[1fr_300px]"
          style={{
            background:
              "radial-gradient(70% 160% at 85% 0%, rgba(214,50,170,.18), #1e1444 60%)",
          }}
        >
          <div className="order-2 px-[28px] py-7 sm:order-1">
            <div className="font-cond text-xs font-bold uppercase tracking-[0.16em] text-accent">
              Brand of the Month
            </div>
            <h2 className="font-display mt-2 text-[28px] leading-[0.92] text-white sm:text-[36px] lg:text-[46px]">
              {BRAND_OF_MONTH.name}
            </h2>
            <p className="font-body mt-3 max-w-[52ch] text-[15px] leading-[1.6] text-text-muted">
              {BRAND_OF_MONTH.blurb}
            </p>
            <button className="font-cond mt-[18px] inline-block bg-accent px-[22px] py-3 text-[13px] font-bold uppercase tracking-[0.1em] text-black shadow-glow">
              Visit brand
            </button>
          </div>
          <PhotoSlot
            label="Logo"
            className="order-1 aspect-square grayscale border-b border-border sm:order-2 sm:border-b-0 sm:border-l bg-gradient-to-br from-surface-raised to-surface-alt"
          />
        </div>
      </section>

      <BrandsExplorer />
    </>
  );
}
