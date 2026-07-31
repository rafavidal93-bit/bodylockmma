"use client";

import { useState } from "react";
import PhotoSlot from "@/components/PhotoSlot";
import { BRANDS, FILTER_PILLS } from "@/data/brands";

export default function BrandsExplorer() {
  const [filter, setFilter] = useState<string>("All");

  const visible = BRANDS.filter((b) => filter === "All" || b.category === filter);

  return (
    <>
      <section className="mx-auto max-w-content px-[28px] pb-3 pt-[30px]">
        <div className="flex flex-wrap gap-[9px]">
          {FILTER_PILLS.map((pill) => (
            <button
              key={pill}
              onClick={() => setFilter(pill)}
              className={`font-cond whitespace-nowrap px-4 py-[9px] text-[13px] font-semibold uppercase tracking-[0.06em] ${
                filter === pill
                  ? "border border-accent bg-accent/10 text-white"
                  : "border border-border-strong bg-transparent text-text-dim"
              }`}
            >
              {pill}
            </button>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-content px-[28px] pb-[72px] pt-[22px]">
        <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {visible.map((b) => (
            <div
              key={b.name}
              className="bl-card-lift overflow-hidden border border-border bg-surface"
            >
              <PhotoSlot
                label="Logo"
                className="aspect-[16/10] grayscale bg-gradient-to-br from-surface-raised to-[#190f33]"
              />
              <div className="px-[18px] py-4">
                <div className="font-cond text-[17px] font-bold uppercase text-white">
                  {b.name}
                </div>
                <div className="font-cond mt-1 text-[11px] uppercase tracking-[0.1em] text-accent">
                  {b.category}
                </div>
                <div className="font-body mt-[6px] text-[13px] text-text-dim">
                  {b.specialty}
                </div>
              </div>
            </div>
          ))}
        </div>
        {visible.length === 0 && (
          <p className="font-body text-sm text-text-faint2">
            No brands in this category yet — check back soon.
          </p>
        )}
      </section>
    </>
  );
}
