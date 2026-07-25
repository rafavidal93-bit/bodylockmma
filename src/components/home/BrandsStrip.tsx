import PhotoSlot from "../PhotoSlot";

export default function BrandsStrip() {
  return (
    <section className="mx-auto max-w-content px-[28px] py-16">
      <div className="mb-8 flex items-center gap-3">
        <span className="h-[22px] w-[3px] bg-accent" />
        <h2 className="font-display text-2xl text-text-primary">Brands</h2>
      </div>
      <div className="grid grid-cols-3 gap-4 md:grid-cols-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <PhotoSlot key={i} label="Logo" className="aspect-square w-full" />
        ))}
      </div>
    </section>
  );
}
