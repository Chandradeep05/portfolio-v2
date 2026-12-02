import React from "react";
import Image from "next/image";
import { Camera, ShieldCheck } from "lucide-react";
import type { InnovaHubMediaSlot } from "@/data/innovahub";
import { ImageInspectButton } from "@/components/ui/ImageInspectTrigger";

interface IhScreenshotFrameProps {
  slot: InnovaHubMediaSlot;
  priority?: boolean;
  sizes?: string;
}

/**
 * Displays verified InnovaHub captures at Q95 inline with uncompressed full-res modal
 * inspection, or neutral labeled capture slots for admin/runtime screens not yet captured.
 */
export function IhScreenshotFrame({
  slot,
  priority = false,
  sizes = "(max-width: 1280px) 94vw, 1240px",
}: IhScreenshotFrameProps) {
  if (slot.verifiedAsset && slot.src) {
    return (
      <figure className="overflow-hidden rounded-[24px] border border-[var(--hairline-dark-strong)] bg-[#0b1010]">
        <div className={`relative w-full bg-[#060908] ${slot.aspectClass}`}>
          <Image
            src={slot.src}
            alt={slot.alt}
            fill
            quality={95}
            priority={priority}
            sizes={sizes}
            className="bg-[#060908] object-contain"
          />
        </div>

        <figcaption className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--hairline-dark)] px-4 py-3 font-tech-mono text-[11px] leading-relaxed text-[var(--ink-light-soft)] sm:px-5">
          <div className="min-w-0 flex-1">
            <div className="mb-1 flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-[var(--accent-mint)]">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Verified Capture · {slot.id}</span>
            </div>
            <span>{slot.caption}</span>
          </div>
          <ImageInspectButton src={slot.src} alt={slot.alt} title={slot.title} />
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="flex flex-col justify-between rounded-[20px] border border-dashed border-[var(--hairline-dark-strong)] bg-[#0a0f0e] p-5">
      <div>
        <div className="inline-flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.15em] text-[var(--accent-gold)]">
          <Camera className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{slot.id} · Pending Runtime Capture</span>
        </div>
        <div className="font-display-grotesk mt-1.5 text-base font-semibold text-[var(--ink-light)]">
          {slot.title}
        </div>
        <code className="mt-1 block break-words font-tech-mono text-[10.5px] text-[var(--accent-mint)]">
          {slot.routeTarget}
        </code>
        <p className="mt-2 text-xs leading-relaxed text-[var(--ink-light-soft)]">
          {slot.caption}
        </p>
      </div>
      <div className="mt-4 rounded-lg border border-[var(--hairline-dark)] bg-[#101716] px-3 py-1.5 font-tech-mono text-[10px] text-[var(--ink-muted-dark)]">
        Slot: <code className="text-[var(--ink-light)]">{slot.intendedFilename}</code>
      </div>
    </figure>
  );
}
