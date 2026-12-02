import React from "react";
import Image from "next/image";
import { Camera, Lock } from "lucide-react";
import type { ArthScreenshotSlot } from "@/data/arth";
import { ImageInspectButton } from "@/components/ui/ImageInspectTrigger";

interface ArthScreenshotFrameProps {
  slot: ArthScreenshotSlot;
  priority?: boolean;
  sizes?: string;
  frameClassName?: string;
}

/**
 * Reusable ARTH media frame delivering Q95 responsive assets inline plus
 * uncompressed original-asset lightbox inspection.
 */
export function ArthScreenshotFrame({
  slot,
  priority = false,
  sizes = "(max-width: 1280px) 94vw, 1240px",
  frameClassName = "",
}: ArthScreenshotFrameProps) {
  return (
    <figure className={`overflow-hidden rounded-[24px] border border-[var(--hairline-dark-strong)] bg-[#0b1010] ${frameClassName}`}>
      <div className={`relative w-full bg-[#070a0a] ${slot.aspectClass}`}>
        {slot.src ? (
          <Image
            src={slot.src}
            alt={slot.alt}
            fill
            quality={95}
            sizes={sizes}
            priority={priority}
            className="bg-[#060908] object-contain"
          />
        ) : (
          <div className="flex h-full min-h-[220px] flex-col items-center justify-center border-b border-dashed border-[var(--hairline-dark)] px-6 py-8 text-center">
            <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.15em] text-[var(--accent-amber)]">
              <Camera className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {slot.id} · Priority {slot.priority} · Capture Pending
              </span>
            </div>
            <h4 className="font-display-grotesk mt-2.5 text-lg font-semibold text-[var(--ink-light)] sm:text-xl">
              {slot.title}
            </h4>
            <code className="mt-1 font-tech-mono text-[11px] text-[var(--accent-gold)]">
              {slot.routeTarget}
            </code>
            <p className="mt-3 max-w-xl text-xs leading-relaxed text-[var(--ink-light-soft)] sm:text-sm">
              {slot.placeholderSpec}
            </p>
            <div className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline-dark)] bg-[#0d1312] px-3 py-1 font-tech-mono text-[10px] text-[var(--ink-muted-dark)]">
              <Lock className="h-3 w-3 text-[var(--accent-mint)]" aria-hidden="true" />
              <span>Neutral Slot · Zero Mock UI Generated</span>
            </div>
          </div>
        )}
      </div>

      <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--hairline-dark)] px-4 py-3 font-tech-mono text-[11px] leading-relaxed text-[var(--ink-light-soft)] sm:px-5">
        <span className="min-w-0 flex-1">{slot.caption}</span>
        {slot.src && (
          <ImageInspectButton
            src={slot.src}
            alt={slot.alt}
            title={slot.title}
          />
        )}
      </figcaption>
    </figure>
  );
}
