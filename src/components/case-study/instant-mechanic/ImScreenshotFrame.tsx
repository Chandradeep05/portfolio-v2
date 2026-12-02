import React from "react";
import Image from "next/image";
import { Film } from "lucide-react";
import type { ImMediaSlot } from "@/data/instant-mechanic";
import { ImageInspectButton } from "@/components/ui/ImageInspectTrigger";

interface ImScreenshotFrameProps {
  slot: ImMediaSlot;
  priority?: boolean;
  sizes?: string;
}

/**
 * Reusable Instant Mechanic media container delivering Q95 responsive assets,
 * constrained 390x844 mobile portrait frames, and full-res original inspection.
 */
export function ImScreenshotFrame({
  slot,
  priority = false,
  sizes = "(max-width: 1280px) 94vw, 1240px",
}: ImScreenshotFrameProps) {
  return (
    <figure className="overflow-hidden rounded-[24px] border border-[var(--hairline-dark-strong)] bg-[#0b1010]">
      <div className="flex w-full justify-center bg-[#070a0a]">
        {slot.src ? (
          <div
            className={`relative w-full ${
              slot.portrait
                ? "my-6 max-w-[300px] overflow-hidden rounded-[22px] border border-[var(--hairline-dark-strong)] sm:max-w-[330px]"
                : ""
            } ${slot.aspectClass}`}
          >
            <Image
              src={slot.src}
              alt={slot.alt}
              fill
              quality={95}
              sizes={slot.portrait ? "(max-width: 640px) 300px, 330px" : sizes}
              priority={priority}
              className="bg-[#060908] object-contain"
            />
          </div>
        ) : (
          <div
            className={`flex min-h-[220px] w-full flex-col items-center justify-center border-b border-dashed border-[var(--hairline-dark)] px-6 py-8 text-center ${slot.aspectClass}`}
          >
            <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.15em] text-[var(--accent-gold)]">
              <Film className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{slot.id} · Reserved Motion Asset</span>
            </div>
            <h4 className="font-display-grotesk mt-2.5 text-lg font-semibold text-[var(--ink-light)] sm:text-xl">
              {slot.title}
            </h4>
            <code className="mt-1 break-words font-tech-mono text-[11px] text-[var(--accent-mint)]">
              {slot.target}
            </code>
            {slot.missingNote && (
              <p className="mt-3 max-w-xl text-xs leading-relaxed text-[var(--ink-light-soft)] sm:text-sm">
                {slot.missingNote}
              </p>
            )}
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
