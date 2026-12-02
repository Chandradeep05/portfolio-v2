"use client";

import React, { useCallback, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Award, ArrowUpRight, Sparkles } from "lucide-react";
import { FEATURED_CREDENTIALS } from "@/data/credentials";
import { ImageInspectButton } from "@/components/ui/ImageInspectTrigger";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

/**
 * Editorial Certificate Exhibition (#credentials)
 * Visually distinct from Experience cards (no 2x2 boxed card grid) and from Projects (no scroll pinning):
 * - Left: Museum-matte Exhibition Plinth presenting the active certificate at readable scale
 *   with coordinated clip-path + opacity reveal on selection changes and full-res lightbox inspection.
 * - Right: Archival Folio Ledger displaying all 6 selected certificates with live artwork thumbnails,
 *   keyboard navigation (Up/Down/Home/End), and clear verification boundaries.
 */
export function CredentialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const plinthMediaRef = useRef<HTMLDivElement>(null);
  const plinthMetaRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useSmoothScroll();

  const [activeIndex, setActiveIndex] = useState(0);
  const activeCred = FEATURED_CREDENTIALS[activeIndex];

  // Subtle one-shot viewport entrance on gallery mount
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const els = sectionRef.current?.querySelectorAll<HTMLElement>(".cred-exhibit-enter");
        if (!els?.length) return;

        gsap.fromTo(
          els,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.62,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 82%",
              once: true,
            },
          }
        );
      });
    },
    { scope: sectionRef }
  );

  // Coordinated clip-path + opacity reveal when switching active certificate
  const selectCredential = useCallback(
    (nextIdx: number) => {
      const bounded = (nextIdx + FEATURED_CREDENTIALS.length) % FEATURED_CREDENTIALS.length;
      if (bounded === activeIndex) return;
      setActiveIndex(bounded);

      if (reducedMotion) return;

      if (plinthMediaRef.current) {
        gsap.fromTo(
          plinthMediaRef.current,
          {
            clipPath: "inset(4% 4% 4% 4% round 16px)",
            opacity: 0.45,
          },
          {
            clipPath: "inset(0% 0% 0% 0% round 16px)",
            opacity: 1,
            duration: 0.44,
            ease: "power3.out",
            overwrite: "auto",
            clearProps: "clipPath,opacity",
          }
        );
      }

      if (plinthMetaRef.current) {
        gsap.fromTo(
          plinthMetaRef.current,
          { opacity: 0.35, y: 8 },
          {
            opacity: 1,
            y: 0,
            duration: 0.38,
            ease: "power3.out",
            overwrite: "auto",
            clearProps: "transform,opacity",
          }
        );
      }
    },
    [activeIndex, reducedMotion]
  );

  const handleFolioKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      selectCredential(activeIndex + 1);
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      selectCredential(activeIndex - 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      selectCredential(0);
    } else if (e.key === "End") {
      e.preventDefault();
      selectCredential(FEATURED_CREDENTIALS.length - 1);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="credentials"
      aria-label="Credentials exhibition gallery"
      className="relative z-10 border-t border-[var(--hairline-dark)] bg-[var(--bg-credentials)] px-5 py-20 text-[var(--ink-light)] sm:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-[var(--max-width)]">
        {/* ── Section Eyebrow ── */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--hairline-dark)] pb-4">
          <span className="font-tech-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent-mint)]">
            05 / Credentials &amp; Certifications
          </span>
          <span className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted-dark)]">
            Curated Certificate Exhibition · 0{activeIndex + 1} / 0{FEATURED_CREDENTIALS.length}
          </span>
        </div>

        {/* ── Headline Band ── */}
        <div className="mt-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <SplitHeading
              text="Selected institutional credentials, participation & coursework."
              as="h2"
              trigger="scroll"
              className="font-display-grotesk text-[clamp(1.8rem,3.2vw,2.85rem)] leading-[1.07] font-semibold tracking-[-0.03em] text-[var(--ink-light)]"
            />
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[var(--ink-muted-dark)] sm:text-sm">
            Inspect any certificate in the exhibition frame below or open full-resolution
            scans alongside original issuer verification records.
          </p>
        </div>

        {/* Screen reader live region */}
        <div className="sr-only" aria-live="polite">
          Exhibiting certificate {activeIndex + 1} of {FEATURED_CREDENTIALS.length}: {activeCred.title} from{" "}
          {activeCred.issuer}
        </div>

        {/* ════════════════════════════════════════════════════════════════
            EDITORIAL EXHIBITION: LARGE PLINTH (L) + ARCHIVAL FOLIO LEDGER (R)
            ════════════════════════════════════════════════════════════════ */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* Left / Primary: Featured Exhibition Frame */}
          <div className="cred-exhibit-enter lg:col-span-7">
            <div className="rounded-[24px] border border-[var(--hairline-dark-strong)] bg-[#0b100f] p-3 sm:p-5">
              {/* Uncropped Museum Matte Artwork Plate */}
              <div
                ref={plinthMediaRef}
                className="relative aspect-[16/10] w-full overflow-hidden rounded-[16px] border border-[var(--hairline-dark)] bg-[#040606]"
              >
                <Image
                  key={activeCred.previewSrc}
                  src={activeCred.previewSrc}
                  alt={activeCred.alt}
                  fill
                  quality={95}
                  sizes="(max-width: 1024px) 94vw, 760px"
                  className="object-contain p-2 sm:p-3"
                  priority={activeIndex === 0}
                />

                {/* Top Corner Index Marker */}
                <div className="pointer-events-none absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline-dark-strong)] bg-[var(--bg-card)]/92 px-3 py-1 font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                  <span>Artifact 0{activeIndex + 1}</span>
                </div>
              </div>

              {/* Coordinated Exhibition Ledger Metadata */}
              <div ref={plinthMetaRef} className="mt-5 px-1 sm:px-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-tech-mono text-[10px] uppercase tracking-[0.15em] text-[var(--accent-mint)]">
                    <Award className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{activeCred.kind}</span>
                  </span>
                  <span className="font-tech-mono text-[10px] text-[var(--ink-muted-dark)]">
                    {activeCred.dateLabel}
                  </span>
                </div>

                <div className="mt-3 font-tech-mono text-[11px] uppercase tracking-[0.1em] text-[var(--accent-gold)]">
                  {activeCred.issuer}
                </div>

                <h3 className="font-display-grotesk mt-1 text-xl font-semibold leading-snug tracking-tight text-[var(--ink-light)] sm:text-2xl">
                  {activeCred.title}
                </h3>

                <p className="mt-2 font-tech-mono text-[11px] leading-relaxed text-[var(--ink-light-soft)]">
                  {activeCred.verifiedDetail}
                </p>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--hairline-dark)] pt-4">
                  <ImageInspectButton
                    src={activeCred.previewSrc}
                    alt={activeCred.alt}
                    title={`${activeCred.issuer} — ${activeCred.title}`}
                    label="Inspect Full Resolution"
                  />

                  <a
                    href={activeCred.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-tech-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--ink-light-soft)] underline-offset-4 transition-colors hover:text-[var(--accent-mint)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-mint)]"
                  >
                    <span>Verify Drive Record</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right / Secondary: Archival Folio List (All 6 Credentials Always Readable) */}
          <div className="cred-exhibit-enter lg:col-span-5">
            <div className="mb-3 flex items-center justify-between px-1 font-tech-mono text-[10px] uppercase tracking-[0.15em] text-[var(--ink-muted-dark)]">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-3 w-3 text-[var(--accent-gold)]" aria-hidden="true" />
                <span>Exhibition Folio Index (01 → 06)</span>
              </span>
              <span className="hidden sm:inline">Select to exhibit</span>
            </div>

            <div
              role="tablist"
              aria-label="Select credential to exhibit"
              aria-orientation="vertical"
              onKeyDown={handleFolioKeyDown}
              className="divide-y divide-[var(--hairline-dark)] border-t border-b border-[var(--hairline-dark)]"
            >
              {FEATURED_CREDENTIALS.map((cred, idx) => {
                const selected = idx === activeIndex;
                return (
                  <button
                    key={cred.id}
                    role="tab"
                    aria-selected={selected}
                    type="button"
                    onClick={() => selectCredential(idx)}
                    className={`group flex w-full items-center gap-3.5 px-2.5 py-3.5 text-left transition-all duration-300 ease-[var(--ease-master)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent-mint)] sm:gap-4 sm:px-3.5 ${
                      selected
                        ? "border-l-2 border-l-[var(--accent-mint)] bg-[var(--bg-card-elevated)]"
                        : "border-l-2 border-l-transparent hover:border-l-[var(--hairline-dark-strong)] hover:bg-[var(--bg-card)]"
                    }`}
                  >
                    {/* Crisp Miniature Certificate Plate */}
                    <div
                      className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border bg-[var(--bg-media-well)] transition-transform duration-300 ease-[var(--ease-master)] sm:h-16 sm:w-24 ${
                        selected
                          ? "scale-[1.03] border-[var(--accent-mint)]/60 shadow-[0_0_18px_-6px_var(--accent-glow-rgba)]"
                          : "border-[var(--hairline-dark)] group-hover:scale-[1.02]"
                      }`}
                    >
                      <Image
                        src={cred.previewSrc}
                        alt={cred.title}
                        fill
                        quality={92}
                        sizes="96px"
                        className="object-contain p-0.5"
                      />
                    </div>

                    {/* Verbatim Title, Issuer & Classification */}
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-1.5">
                        <span
                          className={`font-tech-mono text-[9.5px] uppercase tracking-[0.14em] ${
                            selected ? "text-[var(--accent-mint)]" : "text-[var(--accent-gold)]"
                          }`}
                        >
                          0{idx + 1} · {cred.kind}
                        </span>
                        <span className="font-tech-mono text-[9.5px] text-[var(--ink-muted-dark)]">
                          {cred.dateLabel.split("·")[0].trim()}
                        </span>
                      </div>

                      <div
                        className={`mt-1 line-clamp-2 font-display-grotesk text-sm font-semibold leading-snug tracking-tight sm:text-[15px] ${
                          selected
                            ? "text-[var(--ink-light)]"
                            : "text-[var(--ink-light-soft)] group-hover:text-[var(--ink-light)]"
                        }`}
                      >
                        {cred.title}
                      </div>

                      <div className="mt-0.5 truncate font-tech-mono text-[10px] text-[var(--ink-muted-dark)]">
                        {cred.issuer}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
