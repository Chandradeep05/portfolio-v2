import React from "react";
import { Globe, HardDrive, Layers } from "lucide-react";
import type { BoundaryType } from "@/data/astra-os";

export function BoundaryBadge({
  boundary,
  label,
}: {
  boundary: BoundaryType;
  label?: string;
}) {
  const config: Record<
    BoundaryType,
    { defaultLabel: string; style: string; Icon: React.ComponentType<{ className?: string }> }
  > = {
    local: {
      defaultLabel: "Local Boundary",
      style: "border-[rgba(139,224,197,0.35)] bg-[#0e231d] text-[var(--accent-mint)]",
      Icon: HardDrive,
    },
    hybrid: {
      defaultLabel: "Hybrid Boundary",
      style: "border-[rgba(212,188,148,0.35)] bg-[#1b1711] text-[var(--accent-gold)]",
      Icon: Layers,
    },
    external: {
      defaultLabel: "External Network",
      style: "border-[rgba(229,169,109,0.45)] bg-[#22160f] text-[var(--accent-amber)]",
      Icon: Globe,
    },
  };

  const { defaultLabel, style, Icon } = config[boundary];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-tech-mono text-[10px] uppercase tracking-[0.11em] ${style}`}
    >
      <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />
      <span>{label ?? defaultLabel}</span>
    </span>
  );
}
