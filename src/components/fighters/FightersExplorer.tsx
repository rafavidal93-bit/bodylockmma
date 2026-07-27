"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import CharacterPortrait from "@/components/CharacterPortrait";
import {
  MEN_DIVISIONS,
  WOMEN_DIVISIONS,
  getDivisionFighters,
  type Gender,
} from "@/data/fighters";
import { slugify } from "@/lib/slug";

const TOTAL_LABEL = 500;

function MoveIndicator({ move, amount }: { move: "up" | "down" | "same"; amount: number }) {
  if (move === "up") {
    return <span className="text-positive">▲ {amount}</span>;
  }
  if (move === "down") {
    return <span className="text-negative">▼ {amount}</span>;
  }
  return <span className="text-text-dim">— {amount}</span>;
}

export default function FightersExplorer() {
  const [gender, setGender] = useState<Gender>("men");
  const [divisionId, setDivisionId] = useState<string>("men-lightweight");
  const [visibleCount, setVisibleCount] = useState(15);

  const divisions = gender === "men" ? MEN_DIVISIONS : WOMEN_DIVISIONS;
  const activeDivision =
    divisions.find((d) => d.id === divisionId) ?? divisions[0];

  const fighters = useMemo(
    () => getDivisionFighters(activeDivision.id, 30),
    [activeDivision.id]
  );
  const visibleFighters = fighters.slice(0, visibleCount);

  function handleGenderChange(next: Gender) {
    setGender(next);
    const firstOfGender = (next === "men" ? MEN_DIVISIONS : WOMEN_DIVISIONS)[0];
    setDivisionId(firstOfGender.id);
    setVisibleCount(15);
  }

  function handleDivisionChange(id: string) {
    setDivisionId(id);
    setVisibleCount(15);
  }

  return (
    <section className="mx-auto max-w-content px-[28px] pb-20 pt-8">
      {/* Gender toggle */}
      <div className="mb-6 flex gap-[10px]">
        {(["men", "women"] as Gender[]).map((g) => (
          <button
            key={g}
            onClick={() => handleGenderChange(g)}
            className={`font-display px-6 py-[11px] text-[15px] uppercase tracking-[0.02em] ${
              gender === g
                ? "bg-accent text-black shadow-glow"
                : "border border-border-strong bg-transparent text-text-dim"
            }`}
          >
            {g === "men" ? "Men" : "Women"}
          </button>
        ))}
      </div>

      {/* Division pills */}
      <div className="font-cond mb-3 text-xs font-bold uppercase tracking-[0.14em] text-accent">
        {gender === "men" ? "Men's Divisions" : "Women's Divisions"}
      </div>
      <div className="mb-8 flex flex-wrap gap-2">
        {divisions.map((d) => {
          const active = d.id === activeDivision.id;
          return (
            <button
              key={d.id}
              onClick={() => handleDivisionChange(d.id)}
              className={`font-cond whitespace-nowrap px-[14px] py-2 text-xs font-semibold uppercase tracking-[0.06em] ${
                active
                  ? "border border-accent bg-accent/10 text-white"
                  : "border border-border-strong bg-transparent text-text-dim"
              }`}
            >
              {d.label} · {d.weight}
            </button>
          );
        })}
      </div>

      {/* Rankings table */}
      <div className="mb-1 flex items-baseline gap-4">
        <h2 className="font-display text-2xl text-white sm:text-3xl">
          {gender === "men" ? "MEN'S" : "WOMEN'S"} {activeDivision.label.toUpperCase()}
        </h2>
        <span className="inline-block h-[14px] w-[3px] bg-accent" />
        <span className="font-cond text-xs font-semibold uppercase tracking-[0.1em] text-text-dim">
          Top {TOTAL_LABEL} · updated Jul 25
        </span>
      </div>

      <div className="font-cond mt-4 hidden grid-cols-[56px_44px_1fr_120px_90px_60px] gap-[14px] px-4 py-[6px] text-[11px] font-bold uppercase tracking-[0.1em] text-text-faint2 sm:grid">
        <div>Rank</div>
        <div />
        <div>Fighter</div>
        <div>Country</div>
        <div>Record</div>
        <div className="text-right">Move</div>
      </div>

      <div className="mt-2 flex flex-col gap-[6px]">
        {visibleFighters.map((f) => {
          const top3 = f.rank <= 3;
          return (
            <Link
              key={f.rank}
              href={`/fighters/${slugify(f.name)}`}
              className={`bl-card-lift grid grid-cols-[40px_36px_1fr_60px] items-center gap-3 border px-4 py-[11px] sm:grid-cols-[56px_44px_1fr_120px_90px_60px] sm:gap-[14px] ${
                top3
                  ? "border-border-strong bg-gradient-to-r from-surface-raised to-surface"
                  : "border-border bg-surface"
              }`}
            >
              <div
                className={`font-display leading-none ${
                  top3 ? "text-[26px] text-accent" : "text-xl text-text-faint2"
                }`}
              >
                {String(f.rank).padStart(2, "0")}
              </div>
              <div className="aspect-square overflow-hidden border border-border-hairline bg-surface-alt">
                <CharacterPortrait name={f.name} gender={gender} />
              </div>
              <div className="font-cond truncate text-[15px] font-bold uppercase text-white sm:text-base">
                {f.name}
              </div>
              <div className="font-cond hidden text-xs uppercase tracking-[0.06em] text-text-dim sm:block">
                {f.country}
              </div>
              <div className="font-cond hidden text-[13px] font-semibold uppercase text-text-secondary sm:block">
                {f.record}
              </div>
              <div className="font-cond text-right text-[13px] font-bold">
                <MoveIndicator move={f.move} amount={f.amount} />
              </div>
            </Link>
          );
        })}
      </div>

      <div className="mt-[18px] flex flex-wrap items-center justify-between gap-3">
        <span className="font-cond text-xs uppercase tracking-[0.08em] text-text-dim">
          Showing 1–{visibleFighters.length} of {TOTAL_LABEL}
        </span>
        {visibleCount < fighters.length && (
          <button
            onClick={() => setVisibleCount((c) => Math.min(c + 15, fighters.length))}
            className="font-cond border border-text-faint2 px-[22px] py-[11px] text-[13px] font-bold uppercase tracking-[0.1em] text-white"
          >
            Load more
          </button>
        )}
      </div>

      <p className="font-body mt-5 text-xs text-text-faint2">
        Rankings structure modelled on FightMatrix Top 500. Fighter data shown is
        placeholder — connect a live data source at build time.
      </p>
    </section>
  );
}
