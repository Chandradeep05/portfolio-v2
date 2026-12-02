"use client";

import React from "react";
import { Pause, Play } from "lucide-react";

interface ProgressToggleButtonProps {
  isPaused: boolean;
  progress: number; // 0..1
  onToggle: () => void;
  label?: string;
}

/**
 * Zoox-inspired 40x40 circular play/pause control with conic-gradient progress border.
 */
export function ProgressToggleButton({
  isPaused,
  progress,
  onToggle,
  label,
}: ProgressToggleButtonProps) {
  const clamped = Math.max(0, Math.min(1, progress));
  const deg = Math.round(clamped * 360);

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={label ?? (isPaused ? "Play preview cycle" : "Pause preview cycle")}
      className="group relative flex h-8 w-8 items-center justify-center rounded-lg transition-transform duration-300 ease-[var(--ease-master)] hover:scale-105 active:scale-95 sm:h-10 sm:w-10 sm:rounded-xl"
      style={{
        background: `conic-gradient(var(--accent-mint) ${deg}deg, rgba(239,232,219,0.22) ${deg}deg)`,
        padding: "1.5px",
      }}
    >
      <span className="flex h-full w-full items-center justify-center rounded-[6.5px] bg-[#0b1010]/90 text-[var(--ink-light)] sm:rounded-[10.5px]">
        {isPaused ? (
          <Play className="h-3.5 w-3.5 translate-x-[0.5px]" aria-hidden="true" />
        ) : (
          <Pause className="h-3.5 w-3.5" aria-hidden="true" />
        )}
      </span>
    </button>
  );
}
