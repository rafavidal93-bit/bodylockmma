"use client";

import { useState } from "react";

export default function BrandLogo({
  slug,
  name,
  className = "",
}: {
  slug: string;
  name: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-surface-raised to-surface-alt ${className}`}
      >
        <span className="font-cond text-xs uppercase tracking-[0.12em] text-text-faint2">
          {name}
        </span>
      </div>
    );
  }

  return (
    <div className={`flex items-center justify-center bg-white/[0.03] ${className}`}>
      <img
        src={`/brand-logos/${slug}.png`}
        alt={`${name} logo`}
        className="max-h-[60%] max-w-[60%] object-contain"
        onError={() => setFailed(true)}
      />
    </div>
  );
}
