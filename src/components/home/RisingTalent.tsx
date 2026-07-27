import CharacterPortrait from "../CharacterPortrait";

const PROSPECTS = [
  { name: "L. Ferreira", division: "Featherweight", record: "9-0-0", country: "Brazil", gender: "men" as const },
  { name: "A. Gadzhiev", division: "Lightweight", record: "8-0-0", country: "Russia", gender: "men" as const },
  { name: "T. Okafor", division: "Welterweight", record: "7-1-0", country: "UK", gender: "men" as const },
  { name: "M. Silva", division: "Bantamweight", record: "10-0-0", country: "Brazil", gender: "men" as const },
];

export default function RisingTalent() {
  return (
    <section className="mx-auto max-w-content px-[28px] py-16">
      <div className="mb-8 flex items-center gap-3">
        <span className="h-[22px] w-[3px] bg-accent" />
        <h2 className="font-display text-2xl text-text-primary">Rising talent</h2>
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {PROSPECTS.map((p) => (
          <a key={p.name} href="/rookies" className="bl-card-lift block border border-border">
            <div className="aspect-[4/5] w-full overflow-hidden">
              <CharacterPortrait name={p.name} gender={p.gender} />
            </div>
            <div className="p-3">
              <h3 className="font-cond text-lg font-bold uppercase text-text-primary">
                {p.name}
              </h3>
              <p className="font-cond text-xs uppercase tracking-[0.06em] text-accent">
                {p.division} · {p.record}
              </p>
              <p className="font-body text-xs text-text-dim">{p.country}</p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
