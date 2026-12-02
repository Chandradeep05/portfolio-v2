import React from "react";
import Image from "next/image";
import { Camera, ShieldCheck } from "lucide-react";
import type { AnvayaMediaSlot } from "@/data/anvaya";
import { ImageInspectButton } from "@/components/ui/ImageInspectTrigger";

interface AnvayaScreenshotFrameProps {
  slot: AnvayaMediaSlot;
  priority?: boolean;
  className?: string;
}

/**
 * Displays verified raster assets (e.g., Graph Hacks 2026 certificate) with
 * uncompressed full-resolution inspection, or honest visual-capture placeholders.
 */
export function AnvayaScreenshotFrame({
  slot,
  priority = false,
  className = "",
}: AnvayaScreenshotFrameProps) {
  if (slot.verifiedAsset && slot.src) {
    return (
      <figure
        className={`group relative overflow-hidden rounded-[22px] border border-[var(--hairline-dark-strong)] bg-[#0b1110] ${className}`}
      >
        <div className="relative w-full" style={{ aspectRatio: slot.aspectRatio }}>
          <Image
            src={slot.src}
            alt={slot.alt}
            fill
            quality={95}
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 58vw, 760px"
            className="bg-[#060908] object-contain transition-transform duration-500 group-hover:scale-[1.01]"
          />
        </div>

        <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--hairline-dark)] bg-[#0d1413] px-4 py-3 sm:px-5">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-mint)]">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Verified Hackathon Artifact · {slot.id}</span>
            </div>
            <p className="mt-1 text-xs leading-relaxed text-[var(--ink-light-soft)] sm:text-sm">
              {slot.caption}
            </p>
          </div>
          <ImageInspectButton
            src={slot.src}
            alt={slot.alt}
            title={slot.title}
            label="Inspect"
          />
        </figcaption>
      </figure>
    );
  }

  return (
    <figure
      className={`overflow-hidden rounded-[20px] border border-dashed border-[var(--hairline-dark-strong)] bg-[#0b1010] p-5 ${className}`}
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.15em] text-[var(--accent-gold)]">
            <Camera className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{slot.id} · Runtime UI Screenshot Not Checked Into Source</span>
          </div>
          <div className="font-display-grotesk mt-1.5 text-base font-semibold text-[var(--ink-light)]">
            {slot.title}
          </div>
          <p className="mt-1 text-xs leading-relaxed text-[var(--ink-light-soft)]">
            {slot.caption}
          </p>
        </div>
        <div className="min-w-0 shrink-0 rounded-lg border border-[var(--hairline-dark)] bg-[#111918] px-3 py-2">
          <span className="block font-tech-mono text-[9px] uppercase tracking-[0.14em] text-[var(--ink-muted-dark)]">
            Reserved Capture Slot
          </span>
          <code className="block break-all font-tech-mono text-[11px] text-[var(--accent-mint)]">
            {slot.intendedFilename}
          </code>
        </div>
      </div>
    </figure>
  );
}
