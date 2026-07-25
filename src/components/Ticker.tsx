const HEADLINES = [
  "Makhachev locks in title defense for UFC 330",
  "Volkanovski ties Aldo's featherweight defense record",
  "Aspinall calls out winner of next heavyweight eliminator",
  "Women's flyweight rankings shake-up after Shevchenko decision",
  "Rising Brazilian prospect signs with PFL",
];

export default function Ticker() {
  const items = [...HEADLINES, ...HEADLINES];
  return (
    <div className="flex h-[34px] items-center overflow-hidden bg-accent">
      <div className="flex h-full shrink-0 items-center bg-black px-4">
        <span className="font-cond text-xs font-bold uppercase tracking-[0.12em] text-white">
          Breaking
        </span>
      </div>
      <div className="relative flex-1 overflow-hidden">
        <div className="ticker-track flex w-max items-center gap-3 whitespace-nowrap">
          {items.map((headline, i) => (
            <span
              key={i}
              className="font-cond text-xs font-semibold uppercase tracking-[0.06em] text-black"
            >
              {headline}
              <span className="mx-3 opacity-60">◆</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
