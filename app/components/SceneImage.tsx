"use client";

import { useEffect, useState } from "react";

const PLACEHOLDER = "/scenes/placeholder.svg";

export function SceneImage({
  src,
  location,
}: {
  src: string;
  location?: string;
}) {
  const [current, setCurrent] = useState(src);

  // Reset to the new scene image when it changes (and retry past failures).
  useEffect(() => {
    setCurrent(src);
  }, [src]);

  return (
    <div className="relative h-full w-full overflow-hidden bg-black">
      {/* key forces a fresh fade-in on each scene change */}
      <img
        key={current}
        src={current}
        alt={location ?? "Сцена"}
        onError={() => {
          if (current !== PLACEHOLDER) setCurrent(PLACEHOLDER);
        }}
        className="de-fade-in h-full w-full object-cover"
      />

      {/* Grain + vignette to sell the painterly DE look */}
      <div className="de-grain pointer-events-none absolute inset-0 opacity-30" />
      <div className="pointer-events-none absolute inset-0 shadow-[inset_0_0_180px_60px_rgba(0,0,0,0.75)]" />

      {location && (
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/85 to-transparent px-6 pb-5 pt-16">
          <p className="font-mono text-[0.7rem] uppercase tracking-[0.25em] text-de-gold/80">
            {location}
          </p>
        </div>
      )}
    </div>
  );
}
