import type { Metadata } from "next";
import { CATEGORIES, ONLINE_NOW, RECENT_THREADS, TOP_POSTERS } from "@/data/forum";

export const metadata: Metadata = {
  title: "Forum — Body Lock MMA",
  description:
    "Break down fights, argue rankings and talk technique with the Body Lock MMA community.",
};

function MessageIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ff2e9a" strokeWidth="2">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

export default function ForumPage() {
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
            Home / Forum
          </div>
          <h1 className="font-display mt-3 text-[40px] leading-[0.9] text-white sm:text-[56px] lg:text-[76px]">
            THE FORUM
          </h1>
          <div className="mt-[18px] h-1 w-16 bg-accent shadow-glow" />
          <p className="font-body mt-4 max-w-[60ch] text-base leading-[1.55] text-text-muted">
            Break down fights, argue rankings and talk technique. Create an
            account, post your takes and climb the leaderboard.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-content px-[28px] pt-[34px]">
        <div
          className="flex flex-wrap items-center justify-between gap-6 border border-border-strong px-7 py-6"
          style={{
            background: "linear-gradient(100deg, rgba(214,50,170,.16), #1c1240 60%)",
          }}
        >
          <div>
            <div className="font-display text-[22px] text-white">GET IN THE CAGE</div>
            <div className="font-body mt-1 text-sm text-text-muted">
              Create a free account to post, reply and follow threads.
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <button className="font-cond bg-accent px-6 py-[13px] text-sm font-bold uppercase tracking-[0.1em] text-black shadow-glow">
              Create account
            </button>
            <button className="font-cond border border-text-faint2 px-6 py-[13px] text-sm font-bold uppercase tracking-[0.1em] text-white">
              Log in
            </button>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-content grid-cols-1 gap-9 px-[28px] py-9 lg:grid-cols-[1fr_320px]">
        <div>
          <div className="mb-[18px] flex items-center justify-between">
            <h2 className="font-display text-2xl text-white sm:text-3xl">
              CATEGORIES
            </h2>
            <button className="font-cond bg-accent px-[18px] py-[10px] text-[13px] font-bold uppercase tracking-[0.1em] text-black shadow-glow">
              + New thread
            </button>
          </div>

          <div className="flex flex-col gap-[10px]">
            {CATEGORIES.map((c) => (
              <div
                key={c.name}
                className="grid grid-cols-[52px_1fr_auto] items-center gap-[18px] border border-border bg-surface p-5"
              >
                <div className="flex h-[52px] w-[52px] items-center justify-center border border-border-hairline bg-surface-raised">
                  <MessageIcon />
                </div>
                <div>
                  <div className="font-cond text-lg font-bold uppercase text-white">
                    {c.name}
                  </div>
                  <div className="font-body mt-[2px] text-[13px] text-text-dim">
                    {c.description}
                  </div>
                </div>
                <div className="font-cond text-right text-xs uppercase tracking-[0.06em] text-text-dim">
                  {c.threads} threads
                  <br />
                  <span className="text-text-faint">{c.posts} posts</span>
                </div>
              </div>
            ))}
          </div>

          <h2 className="font-display mb-[14px] mt-9 text-2xl text-white sm:text-3xl">
            RECENT THREADS
          </h2>
          <div className="border border-border bg-surface">
            {RECENT_THREADS.map((t, i) => (
              <div
                key={t.title}
                className={`grid grid-cols-[1fr_auto_auto] items-center gap-[18px] px-5 py-4 ${
                  i < RECENT_THREADS.length - 1 ? "border-b border-border-subtle" : ""
                }`}
              >
                <div>
                  <div className="font-cond text-[15px] font-semibold uppercase text-text-bright sm:text-base">
                    {t.title}
                  </div>
                  <div className="font-body text-xs text-text-faint">
                    in {t.category} · by {t.author}
                  </div>
                </div>
                <div className="font-cond min-w-[44px] text-center text-[15px] font-bold text-accent">
                  {t.replies}
                </div>
                <div className="font-cond min-w-[52px] text-right text-[11px] uppercase tracking-[0.06em] text-text-dim">
                  {t.timeAgo}
                </div>
              </div>
            ))}
          </div>
        </div>

        <aside>
          <div className="mb-[18px] border border-border bg-surface-alt">
            <div className="font-cond border-b border-border-subtle2 px-[18px] py-[14px] text-xs font-bold uppercase tracking-[0.12em] text-text-secondary">
              Online now
            </div>
            <div className="font-cond flex items-center gap-2 px-[18px] py-4 text-[13px] uppercase tracking-[0.06em] text-positive">
              <span className="h-2 w-2 rounded-full bg-positive" />
              {ONLINE_NOW.toLocaleString()} members online
            </div>
          </div>

          <div className="border border-border bg-surface-alt">
            <div className="font-cond border-b border-border-subtle2 px-[18px] py-[14px] text-xs font-bold uppercase tracking-[0.12em] text-text-secondary">
              Top posters
            </div>
            {TOP_POSTERS.map((p, i) => (
              <div
                key={p.name}
                className={`flex items-center gap-3 px-[18px] py-3 ${
                  i < TOP_POSTERS.length - 1 ? "border-b border-border-subtle" : ""
                }`}
              >
                <div className="h-8 w-8 shrink-0 border border-border-hairline bg-surface-raised" />
                <div className="font-cond flex-1 text-sm font-semibold uppercase text-text-bright">
                  {p.name}
                </div>
                <div className="font-cond text-xs text-accent">{p.posts}</div>
              </div>
            ))}
          </div>
        </aside>
      </section>
    </>
  );
}
