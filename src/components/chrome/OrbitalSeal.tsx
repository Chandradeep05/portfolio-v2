import React from "react";

interface OrbitalSealProps {
  className?: string;
}

/**
 * Reference-2 inspired rotating orbital engineering stamp.
 * Uses explicit textLength around r=45 (circumference ~282.7) so glyphs distribute
 * evenly around the full circle without colliding or leaving an empty arc.
 */
export function OrbitalSeal({ className = "" }: OrbitalSealProps) {
  return (
    <div
      className={`relative flex h-24 w-24 items-center justify-center select-none ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 120 120" className="orbital-spin h-full w-full">
        <defs>
          <path
            id="orbital-seal-path"
            d="M 60, 60 m -45, 0 a 45,45 0 1,1 90,0 a 45,45 0 1,1 -90,0"
          />
        </defs>
        <text
          fill="var(--accent-gold)"
          fontSize="7.2"
          fontWeight="500"
          textLength="266"
          lengthAdjust="spacing"
          className="font-tech-mono uppercase opacity-85"
        >
          <textPath href="#orbital-seal-path" startOffset="0%">
            FULL-STACK • AI RUNTIME • SYSTEMS •
          </textPath>
        </text>
      </svg>
      <svg viewBox="0 0 32 32" className="absolute h-5 w-5 text-[var(--accent-gold)]">
        <path
          fill="currentColor"
          d="M16 1L18.4 13.6L31 16L18.4 18.4L16 31L13.6 18.4L1 16L13.6 13.6Z"
        />
      </svg>
    </div>
  );
}
