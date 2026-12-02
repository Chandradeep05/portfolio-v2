"use client";

import React, { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowDown, Sparkles } from "lucide-react";
import { FEATURED_PROJECTS, SHOWCASE_PROJECTS } from "@/data/projects";
import { DualArrowCta } from "@/components/ui/DualArrowCta";
import { OrbitalSeal } from "@/components/chrome/OrbitalSeal";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

/**
 * HeroSection — Slide 6 Editorial Poster Composition
 * Preserves the approved baseline palette tokens while isolating hero poster accents into
 * component-level CSS custom properties (--hero-poster-accent / --hero-poster-surface)
 * for straightforward future recolouring.
 *
 * Portrait renders the exact untouched transparent cutout (/images/hero-cutout.png, 433x577)
 * directly in front of the stacked condensed "SOFTWARE DEVELOPER" backdrop.
 */
export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitParallaxRef = useRef<HTMLDivElement>(null);
  const { scrollTo } = useSmoothScroll();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1080px) and (prefers-reduced-motion: no-preference)", () => {
        if (!portraitParallaxRef.current || !sectionRef.current) return;

        gsap.to(portraitParallaxRef.current, {
          y: -18,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.5,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="hero"
      aria-label="Introduction"
      className="relative overflow-hidden bg-[var(--hero-poster-surface)] pt-16 pb-8 text-[var(--hero-poster-ink)] sm:pt-20 sm:pb-12"
      style={
        {
          "--hero-poster-surface": "var(--bg-obsidian)",
          "--hero-poster-wordmark": "var(--poster-wordmark)",
          "--hero-poster-accent": "var(--accent-mint)",
          "--hero-poster-secondary": "var(--accent-gold)",
          "--hero-poster-ink": "var(--ink-light)",
          backgroundImage:
            "radial-gradient(ellipse 68% 54% at 52% 44%, var(--bg-hero-radial) 0%, var(--bg-obsidian) 72%)",
        } as React.CSSProperties
      }
    >
      {/* Subtle architectural top rule */}
      <div
        className="pointer-events-none mx-auto max-w-[var(--max-width)] px-5 sm:px-8"
        aria-hidden="true"
      >
        <div className="border-t border-[var(--hairline-dark)]" />
      </div>

      <div className="relative mx-auto flex max-w-[var(--max-width)] flex-col justify-between px-5 pt-4 sm:px-8 sm:pt-5">
        {/* ── Top Asymmetric Corner Micro-Labels (Slide 6 Header Row) ── */}
        <div className="relative z-30 flex items-start justify-between gap-4">
          <div className="font-poster-condensed uppercase tracking-[0.06em] leading-[0.96]">
            <div className="text-base text-[var(--hero-poster-accent)] sm:text-lg">
              AI &amp; Backend
            </div>
            <div className="text-base text-[var(--hero-poster-ink)] sm:text-lg">
              Systems Engineer
            </div>
          </div>

          <div className="flex items-center gap-2 text-right font-tech-mono text-[10px] uppercase tracking-[0.15em] text-[var(--ink-light-soft)] sm:text-[11px]">
            <span>New Delhi · GTBIT IT (8.44 CGPA)</span>
            <Sparkles
              className="h-3.5 w-3.5 shrink-0 text-[var(--hero-poster-accent)]"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* ════════════════════════════════════════════════════════════════
            DESKTOP EDITORIAL POSTER COMPOSITION (Slide 6 Fidelity, >=1024px)
            ════════════════════════════════════════════════════════════════ */}
        <div className="relative mt-2 hidden min-h-[590px] flex-col justify-end lg:flex xl:min-h-[640px]">
          {/* Layer 1: Monumental Stacked Condensed Backdrop ("SOFTWARE / DEVELOPER") */}
          <div
            className="pointer-events-none relative z-10 flex w-full flex-col items-center select-none text-center uppercase"
            aria-hidden="true"
          >
            <span className="font-poster-condensed block w-full text-[clamp(8.5rem,17.2vw,15rem)] leading-[0.79] tracking-[0.015em] text-[var(--hero-poster-wordmark)] opacity-90">
              SOFTWARE
            </span>
            <span className="font-poster-condensed mt-1 block w-full text-[clamp(7.8rem,15.8vw,13.8rem)] leading-[0.79] tracking-[0.015em] text-[var(--hero-poster-wordmark)] opacity-90">
              DEVELOPER
            </span>
          </div>

          {/* Layer 2 & 3: Foreground 12-Col Poster Grid (Left Identity · Center Cutout · Right Telemetry) */}
          <div className="relative z-20 -mt-[230px] grid grid-cols-12 items-end gap-4 xl:-mt-[255px]">
            {/* Left Identity Stack over "DEV..." */}
            <div className="relative z-30 col-span-4 pb-5">
              <div className="font-handwritten -rotate-2 text-[2.6rem] leading-none text-[var(--hero-poster-ink)] drop-shadow-[0_2px_12px_rgba(7,9,9,0.98)] xl:text-[3rem]">
                Hello, I&apos;m
              </div>

              <h1 className="font-poster-condensed mt-1 text-[clamp(3.3rem,5.2vw,4.9rem)] leading-[0.84] tracking-[0.02em] text-[var(--hero-poster-ink)] uppercase drop-shadow-[0_6px_26px_rgba(7,9,9,0.98)]">
                CHANDRA
                <span className="block">DEEP</span>
              </h1>

              <div className="mt-2 font-poster-condensed text-lg tracking-[0.08em] text-[var(--hero-poster-accent)] uppercase drop-shadow-[0_2px_10px_rgba(7,9,9,0.95)] xl:text-xl">
                Chandradeep Saxena · Software Developer
              </div>

              <p className="mt-2.5 max-w-[300px] rounded-xl bg-[var(--bg-obsidian)]/80 px-3 py-2 text-xs leading-[1.62] text-[var(--ink-light)] backdrop-blur-[3px] xl:text-[13px]">
                I design and build verifiable AI runtimes, financial intelligence platforms, and
                concurrency-safe backend systems.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <DualArrowCta
                  label="Explore Systems"
                  href="#projects"
                  variant="mint"
                  onClick={() => scrollTo("#projects", -24)}
                  className="px-4 py-2.5"
                />
                <DualArrowCta
                  label="ARTH Study"
                  href="/arth"
                  variant="outline-light"
                  className="bg-[var(--bg-obsidian)]/85 px-4 py-2.5"
                />
              </div>
            </div>

            {/* Center Untouched Transparent Portrait Cutout (Interacts directly with "DEVELOPER") */}
            <div
              ref={portraitParallaxRef}
              className="relative z-20 col-span-4 flex items-end justify-center"
            >
              <div className="relative flex justify-center">
                <Image
                  src="/images/hero-cutout.png"
                  alt="Chandradeep Saxena — Studio Portrait"
                  width={433}
                  height={577}
                  unoptimized
                  priority
                  className="h-auto w-[320px] max-w-none select-none object-contain drop-shadow-[0_18px_36px_rgba(0,0,0,0.75)] xl:w-[370px]"
                />
                {/* Soft base seam blending suit jacket edge cleanly into dark poster base */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[var(--bg-obsidian)] via-[var(--bg-obsidian)]/65 to-transparent"
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Right Asymmetric Supporting Column & Verified Metadata Stack */}
            <div className="relative z-30 col-span-4 flex flex-col items-end justify-end pb-5 text-right">
              <div className="mb-6 flex flex-col items-end gap-3">
                <OrbitalSeal className="shrink-0" />
                <p className="max-w-[215px] rounded-xl bg-[var(--bg-obsidian)]/78 px-3 py-2 text-xs leading-relaxed text-[var(--ink-light)] backdrop-blur-[2px]">
                  Turning complex architectural ideas into measurable, verifiable systems.
                </p>
              </div>

              <div className="w-full max-w-[235px] divide-y divide-[var(--hairline-dark)] rounded-xl border-t border-b border-[var(--hairline-dark)] bg-[var(--bg-obsidian)]/82 px-3.5 py-1 backdrop-blur-[3px]">
                <div className="flex items-center justify-between gap-3 py-2">
                  <span className="font-poster-condensed text-2xl leading-none text-[var(--hero-poster-accent)]">
                    0{FEATURED_PROJECTS.length}
                  </span>
                  <span className="font-tech-mono text-[9.5px] uppercase tracking-[0.12em] text-[var(--ink-light-soft)]">
                    Featured MVP Studies
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3 py-2">
                  <span className="font-poster-condensed text-2xl leading-none text-[var(--hero-poster-accent)]">
                    0{SHOWCASE_PROJECTS.length}
                  </span>
                  <span className="font-tech-mono text-[9.5px] uppercase tracking-[0.12em] text-[var(--ink-light-soft)]">
                    Showcase Systems
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3 py-2">
                  <span className="font-poster-condensed text-2xl leading-none text-[var(--hero-poster-secondary)]">
                    VP
                  </span>
                  <span className="font-tech-mono text-[9.5px] uppercase tracking-[0.12em] text-[var(--ink-light-soft)]">
                    Student VP · IIC-GTBIT
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ════════════════════════════════════════════════════════════════
            MOBILE & TABLET RECOMPOSED POSTER (<1024px) — Zero text collision
            ════════════════════════════════════════════════════════════════ */}
        <div className="mt-4 flex flex-col lg:hidden">
          <div className="relative flex flex-col items-center overflow-hidden pt-2">
            {/* Stacked Poster Typography behind centered cutout */}
            <div
              className="pointer-events-none relative z-10 w-full select-none text-center uppercase"
              aria-hidden="true"
            >
              <span className="font-poster-condensed block text-[clamp(3.35rem,17vw,7rem)] leading-[0.82] tracking-[0.02em] text-[var(--hero-poster-wordmark)] opacity-90">
                SOFTWARE
              </span>
              <span className="font-poster-condensed block text-[clamp(3.05rem,15.6vw,6.4rem)] leading-[0.82] tracking-[0.02em] text-[var(--hero-poster-wordmark)] opacity-90">
                DEVELOPER
              </span>
            </div>

            <div className="relative z-20 -mt-10 flex justify-center sm:-mt-16">
              <Image
                src="/images/hero-cutout.png"
                alt="Chandradeep Saxena — Studio Portrait"
                width={433}
                height={577}
                unoptimized
                priority
                className="h-auto w-[220px] select-none object-contain drop-shadow-[0_14px_28px_rgba(0,0,0,0.75)] sm:w-[270px]"
              />
              <div
                className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[var(--bg-obsidian)] via-[var(--bg-obsidian)]/65 to-transparent"
                aria-hidden="true"
              />
            </div>
          </div>

          <div className="relative z-30 mt-3 flex flex-col">
            <div className="font-handwritten -rotate-1 text-3xl leading-none text-[var(--hero-poster-ink)] sm:text-4xl">
              Hello, I&apos;m
            </div>
            <h1 className="font-poster-condensed mt-1 text-5xl leading-[0.86] tracking-[0.02em] text-[var(--hero-poster-ink)] uppercase sm:text-6xl">
              CHANDRADEEP SAXENA
            </h1>
            <div className="mt-1.5 font-tech-mono text-[10.5px] uppercase tracking-[0.15em] text-[var(--hero-poster-accent)]">
              Software Developer · Full-Stack &amp; AI Systems
            </div>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-light-soft)]">
              I design and build verifiable AI runtimes, financial intelligence platforms, and
              concurrency-safe backend systems.
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <DualArrowCta
                label="Explore Systems"
                href="#projects"
                variant="mint"
                onClick={() => scrollTo("#projects", -48)}
                className="px-4 py-2.5"
              />
              <DualArrowCta
                label="ARTH Study"
                href="/arth"
                variant="outline-light"
                className="px-4 py-2.5"
              />
            </div>

            <div className="mt-5 grid grid-cols-3 divide-x divide-[var(--hairline-dark)] rounded-2xl border border-[var(--hairline-dark)] bg-[var(--bg-card)] py-2.5 text-center">
              <div className="px-2">
                <div className="font-poster-condensed text-2xl text-[var(--hero-poster-accent)]">
                  0{FEATURED_PROJECTS.length}
                </div>
                <div className="font-tech-mono text-[9px] uppercase tracking-[0.08em] text-[var(--ink-muted-dark)]">
                  MVPs
                </div>
              </div>
              <div className="px-2">
                <div className="font-poster-condensed text-2xl text-[var(--hero-poster-accent)]">
                  0{SHOWCASE_PROJECTS.length}
                </div>
                <div className="font-tech-mono text-[9px] uppercase tracking-[0.08em] text-[var(--ink-muted-dark)]">
                  Systems
                </div>
              </div>
              <div className="px-2">
                <div className="font-poster-condensed text-2xl text-[var(--hero-poster-secondary)]">
                  VP
                </div>
                <div className="font-tech-mono text-[9px] uppercase tracking-[0.08em] text-[var(--ink-muted-dark)]">
                  IIC-GTBIT
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Bottom Scroll Cue ── */}
        <div className="mt-6 flex items-center justify-between gap-4 border-t border-[var(--hairline-dark)] pt-4 sm:mt-8">
          <span className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted-dark)] sm:tracking-[0.18em]">
            Systems Architecture · Portfolio
          </span>
          <button
            type="button"
            onClick={() => scrollTo("#about", -40)}
            className="inline-flex shrink-0 items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--ink-light-soft)] transition-colors hover:text-[var(--accent-mint)]"
          >
            <span>Scroll to Journey</span>
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
