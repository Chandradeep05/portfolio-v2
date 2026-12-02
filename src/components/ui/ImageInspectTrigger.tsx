"use client";

import React, { useEffect, useState } from "react";
import { ExternalLink, Maximize2, X } from "lucide-react";

interface ImageInspectButtonProps {
  src: string;
  alt: string;
  title: string;
  label?: string;
  className?: string;
}

/**
 * Minimal trigger + lightbox displaying the exact, untouched original image asset
 * at full resolution without lossy re-encoding.
 */
export function ImageInspectButton({
  src,
  alt,
  title,
  label = "Full Res",
  className = "",
}: ImageInspectButtonProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`Inspect full resolution: ${title}`}
        className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--hairline-dark-strong)] bg-[var(--bg-card-elevated)]/90 px-2.5 py-1 font-tech-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-light-soft)] backdrop-blur-sm transition-colors hover:border-[var(--accent-mint)] hover:text-[var(--accent-mint)] ${className}`}
      >
        <Maximize2 className="h-3 w-3 shrink-0" aria-hidden="true" />
        <span>{label}</span>
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Full-resolution view: ${title}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-3 backdrop-blur-sm sm:p-6"
          onClick={() => setOpen(false)}
        >
          <div
            className="flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-[22px] border border-[var(--hairline-dark-strong)] bg-[var(--bg-card)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--hairline-dark)] px-4 py-3 sm:px-5">
              <div className="min-w-0">
                <span className="block truncate font-tech-mono text-[11px] uppercase tracking-[0.14em] text-[var(--accent-mint)]">
                  {title} · Uncompressed Original Asset
                </span>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline-dark-strong)] bg-[var(--bg-card-elevated)] px-3 py-1 font-tech-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-light)] transition-colors hover:border-[var(--accent-mint)] hover:text-[var(--accent-mint)]"
                >
                  <span>Open Raw File</span>
                  <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close full-resolution preview"
                  className="rounded-full border border-[var(--hairline-dark-strong)] p-1.5 text-[var(--ink-light)] transition-colors hover:border-[var(--accent-mint)] hover:text-[var(--accent-mint)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="flex min-h-0 flex-1 items-center justify-center overflow-auto bg-[var(--bg-media-well)] p-3 sm:p-5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={alt}
                className="h-auto max-h-[80vh] w-auto max-w-full rounded-lg object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
