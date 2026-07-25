import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Fighter Profile — Body Lock MMA",
};

export default function FighterProfilePage() {
  return (
    <section className="mx-auto max-w-content px-[28px] py-24 text-center">
      <div className="font-cond text-xs font-semibold uppercase tracking-[0.14em] text-text-dim">
        Home / Fighters / Profile
      </div>
      <h1 className="font-display mt-4 text-4xl text-white sm:text-5xl">
        FIGHTER PROFILE
      </h1>
      <p className="font-body mx-auto mt-4 max-w-md text-text-muted">
        Individual fighter profiles — full stats, fight history, and bio — are
        coming in the next build phase.
      </p>
    </section>
  );
}
