export default function PhotoSlot({
  label = "Photo",
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div
      className={`relative flex items-center justify-center bg-gradient-to-br from-[#3a3a44] to-[#1c1c22] ${className}`}
    >
      <span className="font-cond text-xs uppercase tracking-[0.12em] text-white/40">
        {label}
      </span>
    </div>
  );
}
