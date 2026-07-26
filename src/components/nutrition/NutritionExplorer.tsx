"use client";

import { useState } from "react";
import PhotoSlot from "@/components/PhotoSlot";
import { ARTICLES, FILTER_PILLS } from "@/data/nutrition";

export default function NutritionExplorer() {
  const [filter, setFilter] = useState<string>("All");

  const visible = ARTICLES.filter((a) => filter === "All" || a.category === filter);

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
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((a) => (
            <div
              key={a.headline}
              className="bl-card-lift flex flex-col overflow-hidden border border-border bg-surface"
            >
              <div className="relative">
                <PhotoSlot
                  label="Photo"
                  className="aspect-[16/10] grayscale bg-gradient-to-br from-surface-raised to-[#190f33]"
                />
                <span className="font-cond absolute left-[14px] top-[14px] bg-accent px-[9px] py-[5px] text-[10px] font-bold uppercase tracking-[0.12em] text-black">
                  {a.category}
                </span>
              </div>
              <div className="px-5 py-[18px]">
                <div className="font-cond text-lg font-bold uppercase leading-[1.1] text-white">
                  {a.headline}
                </div>
                <p className="font-body mt-2 text-sm leading-[1.5] text-text-muted">
                  {a.blurb}
                </p>
                <div className="font-cond mt-3 text-[11px] uppercase tracking-[0.1em] text-text-faint">
                  {a.readTime}
                </div>
              </div>
            </div>
          ))}
        </div>
        {visible.length === 0 && (
          <p className="font-body text-sm text-text-faint2">
            No articles in this category yet — check back soon.
          </p>
        )}
      </section>
    </>
  );
}
