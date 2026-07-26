import Link from "next/link";
import PhotoSlot from "@/components/PhotoSlot";
import type { DivisionRanking } from "@/data/rankings";
import { slugify } from "@/lib/slug";

export default function DivisionCard({ division }: { division: DivisionRanking }) {
  return (
    <div className="mb-4">
      <div className="flex items-center gap-3 py-[10px]">
        <h3 className="font-display whitespace-nowrap text-lg uppercase text-white">
          {division.label}
        </h3>
        <span className="h-[2px] flex-1 bg-border-subtle2" />
        <Link
          href="/fighters"
          className="font-cond whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.1em] text-text-dim hover:text-accent"
        >
          Full top 15 →
        </Link>
      </div>

      <div className="flex flex-col gap-[7px]">
        {division.fighters.map((f) => {
          const isChamp = f.rank === "champ";
          return (
            <Link
              key={f.rank}
              href={`/fighters/${slugify(f.name)}`}
              className={`bl-card-lift grid grid-cols-[44px_40px_1fr_auto] items-center gap-3 border px-4 py-[11px] ${
                isChamp
                  ? "border-border-strong bg-gradient-to-r from-surface-raised to-surface"
                  : "border-border bg-surface"
              }`}
            >
              <div
                className={`font-display leading-none ${
                  isChamp ? "text-[22px] text-accent" : "text-2xl text-text-faint2"
                }`}
              >
                {isChamp ? "👑" : f.rank}
              </div>
              <PhotoSlot label="" className="aspect-square grayscale border border-border-hairline bg-surface-alt" />
              <div className="font-cond truncate text-[15px] font-bold uppercase text-white">
                {f.name}
              </div>
              <div className="font-cond text-xs uppercase tracking-[0.06em] text-text-dim">
                {f.record}
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
