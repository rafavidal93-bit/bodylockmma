export default function LegalSection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-9">
      <h2 className="font-display mb-3 text-xl text-white">{title}</h2>
      <div className="font-body space-y-3 text-[15px] leading-[1.7] text-text-muted">
        {children}
      </div>
    </div>
  );
}
