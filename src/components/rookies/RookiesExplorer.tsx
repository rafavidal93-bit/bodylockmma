"use client";

import { useState } from "react";
import Link from "next/link";
import CharacterPortrait from "@/components/CharacterPortrait";
import { FILTER_PILLS, PROSPECTS } from "@/data/rookies";
import { slugify } from "@/lib/slug";

export default function RookiesExplorer() {
  const [filter, setFilter] = useState<string>("All");

  const visible = PROSPECTS.filter((p) => {
    if (filter === "All") return true;
    if (filter === "Women's") return p.gender === "women";
    return p.division === filter;
  });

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
          {visible.map((p) => (
            <Link
              key={p.name}
              href={`/fighters/${slugify(p.name)}`}
              className="bl-card-lift overflow-hidden border border-border bg-surface"
            >
              <div className="aspect-[4/5] overflow-hidden bg-gradient-to-b from-surface-raised to-surface-alt">
                <CharacterPortrait name={p.name} gender={p.gender} />
              </div>
              <div className="px-[18px] py-4">
                <div className="font-cond text-lg font-bold uppercase text-white">
                  {p.name}
                </div>
                <div className="font-cond mt-[3px] text-xs uppercase tracking-[0.08em] text-accent">
                  {p.division} · {p.record}
                </div>
                <div className="font-cond mt-2 text-xs uppercase tracking-[0.06em] text-text-dim">
                  {p.note}
                </div>
              </div>
            </Link>
          ))}
        </div>
        {visible.length === 0 && (
          <p className="font-body text-sm text-text-faint2">
            No prospects in this division yet — check back soon.
          </p>
        )}
      </section>
    </>
  );
}
