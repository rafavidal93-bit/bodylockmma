import BrandLogo from "./BrandLogo";
import { BRANDS } from "@/data/brands";

export default function BrandsExplorer() {
  return (
    <section className="mx-auto max-w-content px-[28px] py-[34px]">
      <div className="flex flex-col gap-6">
        {BRANDS.map((b) => (
          <div
            key={b.slug}
            className="grid grid-cols-1 overflow-hidden border border-border-strong sm:grid-cols-[1fr_300px]"
            style={{
              background:
                "radial-gradient(70% 160% at 85% 0%, rgba(214,50,170,.18), #1e1444 60%)",
            }}
          >
            <div className="order-2 px-[28px] py-7 sm:order-1">
              <div className="font-cond text-xs font-bold uppercase tracking-[0.16em] text-accent">
                {b.category}
              </div>
              <h2 className="font-display mt-2 text-[28px] leading-[0.92] text-white sm:text-[36px] lg:text-[46px]">
                {b.name.toUpperCase()}
              </h2>
              <p className="font-body mt-3 max-w-[52ch] text-[15px] leading-[1.6] text-text-muted">
                {b.seoText}
              </p>
              <a
                href={b.website}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="font-cond mt-[18px] inline-block bg-accent px-[22px] py-3 text-[13px] font-bold uppercase tracking-[0.1em] text-black shadow-glow"
              >
                Visit brand
              </a>
            </div>
            <BrandLogo
              slug={b.slug}
              name={b.name}
              className="order-1 aspect-square border-b border-border sm:order-2 sm:aspect-auto sm:border-b-0 sm:border-l"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
