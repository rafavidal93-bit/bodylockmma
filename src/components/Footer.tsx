import Link from "next/link";
import LogoMark from "./LogoMark";

export default function Footer() {
  return (
    <footer style={{ background: "#0f0820", borderTop: "1px solid #372272" }}>
      <div className="mx-auto grid max-w-content grid-cols-1 gap-10 px-[28px] py-16 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="mb-4 flex items-center gap-2">
            <LogoMark size={32} />
            <span className="font-display text-base text-text-primary">
              BODYLOCK<span className="text-accent"> MMA</span>
            </span>
          </div>
          <p className="font-body max-w-xs text-sm text-text-dim">
            The reference for MMA news, fighter data, and the business of the sport —
            rankings, prospects, gear, and the community that follows it all.
          </p>
        </div>

        <div>
          <h4 className="font-cond mb-4 text-xs uppercase tracking-[0.12em] text-text-muted">
            Explore
          </h4>
          <ul className="font-body space-y-2 text-sm text-text-secondary">
            <li><Link href="/fighters" className="hover:text-accent">Fighters</Link></li>
            <li><Link href="/rankings" className="hover:text-accent">Rankings</Link></li>
            <li><Link href="/rookies" className="hover:text-accent">Rookies</Link></li>
            <li><Link href="/brands" className="hover:text-accent">Brands</Link></li>
            <li><Link href="/nutrition" className="hover:text-accent">Nutrition</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-cond mb-4 text-xs uppercase tracking-[0.12em] text-text-muted">
            Community
          </h4>
          <ul className="font-body space-y-2 text-sm text-text-secondary">
            <li><Link href="/forum" className="hover:text-accent">Forum</Link></li>
            <li><Link href="/join" className="hover:text-accent">Join</Link></li>
            <li><Link href="/login" className="hover:text-accent">Log in</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-cond mb-4 text-xs uppercase tracking-[0.12em] text-text-muted">
            Newsletter
          </h4>
          <div className="flex">
            <input
              type="email"
              placeholder="Email address"
              className="font-body w-full border border-r-0 border-border bg-surface px-3 py-2 text-sm text-text-primary placeholder:text-text-faint focus:outline-none"
            />
            <button className="font-cond shrink-0 bg-accent px-4 text-sm font-bold uppercase text-black">
              Go
            </button>
          </div>
        </div>
      </div>

      <div className="border-t" style={{ borderColor: "#372272" }}>
        <div className="mx-auto flex max-w-content flex-col gap-2 px-[28px] py-5 text-xs text-text-faint2 md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} Body Lock MMA. All rights reserved.</span>
          <span className="space-x-4">
            <Link href="/privacy" className="hover:text-accent">Privacy</Link>
            <Link href="/terms" className="hover:text-accent">Terms</Link>
            <Link href="/contact" className="hover:text-accent">Contact</Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
