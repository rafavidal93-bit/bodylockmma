import Link from "next/link";
import LogoMark from "./LogoMark";

const NAV = [
  { label: "News", href: "/" },
  { label: "Rankings", href: "/rankings" },
  { label: "Fighters", href: "/fighters" },
  { label: "Rookies", href: "/rookies" },
  { label: "Brands", href: "/brands" },
  { label: "Nutrition", href: "/nutrition" },
  { label: "Forum", href: "/forum" },
];

export default function Header() {
  return (
    <header
      className="sticky top-0 z-50 border-b"
      style={{
        background: "rgba(22,13,46,0.9)",
        backdropFilter: "blur(10px)",
        borderColor: "#372272",
      }}
    >
      <div className="mx-auto flex h-[72px] max-w-content items-center gap-8 px-[28px]">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <LogoMark size={42} />
          <span className="font-display text-[19px] tracking-tight text-text-primary">
            BODYLOCK<span className="text-accent"> MMA</span>
          </span>
        </Link>

        <nav className="hidden flex-1 items-center gap-8 md:flex">
          {NAV.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="nav-link font-cond text-sm uppercase tracking-[0.08em] text-text-secondary hover:text-accent"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-5">
          <button aria-label="Search" className="text-text-secondary hover:text-accent">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
          <Link href="/login" className="font-cond text-sm uppercase tracking-[0.06em] text-text-secondary hover:text-accent">
            Log in
          </Link>
          <Link
            href="/join"
            className="font-cond rounded-none bg-accent px-[18px] py-[10px] text-[13px] font-bold uppercase tracking-[0.04em] text-black shadow-glow"
          >
            Join
          </Link>
        </div>
      </div>
    </header>
  );
}
