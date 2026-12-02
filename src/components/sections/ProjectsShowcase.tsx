"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowLeft, ArrowRight, Layers, ShieldCheck } from "lucide-react";
import { SHOWCASE_PROJECTS } from "@/data/projects";
import { ApertureMedia } from "@/components/motion/ApertureMedia";
import { DualArrowCta } from "@/components/ui/DualArrowCta";
import { ProgressToggleButton } from "@/components/ui/ProgressToggleButton";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const SLIDE_INTERVAL_MS = 3800;

/**
 * ProjectsShowcase — Scroll-Driven Interactive Presentation Stage + Bottom Spatial Selector
 * - Desktop (>=1024px, motion enabled): ScrollTrigger pins the stage while scrubbing smoothly across
 *   all 6 systems without aggressive snap-trapping; clicking any bottom selector item smoothly seeks
 *   the pinned scroll position to keep scroll telemetry and selection synchronized.
 * - Mobile/Tablet (<1024px) & Reduced Motion: Non-pinned interactive layout with swipe, click/tap,
 *   arrow buttons, and full keyboard navigation.
 * - Bottom 6-project selector acts as a refined character/system-select rail with unambiguous
 *   active highlight, scale elevation, scrub indicator, and explicit MVP designation strictly
 *   on featured public case studies (ARTH, ASTRA-OS, Instant Mechanic).
 */
export function ProjectsShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const pinStageRef = useRef<HTMLDivElement>(null);
  const mediaTransitionRef = useRef<HTMLDivElement>(null);
  const infoTransitionRef = useRef<HTMLDivElement>(null);
  const railProgressRef = useRef<HTMLDivElement>(null);
  const scrollTriggerRef = useRef<ScrollTrigger | null>(null);
  const dragStartRef = useRef<{ x: number; y: number; active: boolean } | null>(null);

  const { reducedMotion, scrollTo } = useSmoothScroll();

  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const [subSlideIndex, setSubSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isInView, setIsInView] = useState(false);
  const [cycleProgress, setCycleProgress] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);

  const activeProject = SHOWCASE_PROJECTS[activeIndex];
  const screenshots = activeProject.screenshots;
  const activeScreenshot = screenshots[subSlideIndex % screenshots.length] ?? screenshots[0];
  const isFeatured = activeProject.visibility === "featured";

  const runStageTransition = useCallback(() => {
    if (reducedMotion) return;
    if (mediaTransitionRef.current) {
      gsap.fromTo(
        mediaTransitionRef.current,
        { opacity: 0.45, scale: 0.985 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.36,
          ease: "power3.out",
          overwrite: "auto",
          clearProps: "transform,opacity",
        }
      );
    }
    if (infoTransitionRef.current) {
      gsap.fromTo(
        infoTransitionRef.current,
        { opacity: 0.35, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.36,
          ease: "power3.out",
          overwrite: "auto",
          clearProps: "transform,opacity",
        }
      );
    }
  }, [reducedMotion]);

  const applyActiveProject = useCallback(
    (nextIdx: number) => {
      const wrapped = (nextIdx + SHOWCASE_PROJECTS.length) % SHOWCASE_PROJECTS.length;
      if (wrapped === activeIndexRef.current) return;
      activeIndexRef.current = wrapped;
      setActiveIndex(wrapped);
      setSubSlideIndex(0);
      setCycleProgress(0);
      runStageTransition();
    },
    [runStageTransition]
  );

  // Restore last viewed project index asynchronously after returning from a case study
  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      try {
        const savedId = sessionStorage.getItem("portfolio_v2_last_project");
        if (savedId) {
          const idx = SHOWCASE_PROJECTS.findIndex((p) => p.id === savedId || p.slug === savedId);
          if (idx >= 0) {
            activeIndexRef.current = idx;
            setActiveIndex(idx);
          }
          sessionStorage.removeItem("portfolio_v2_last_project");
        }
      } catch {
        // Ignore storage access errors
      }
    });
    return () => window.cancelAnimationFrame(raf);
  }, []);

  // Track viewport visibility to pause screenshot sub-cycler when off-screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Desktop scroll-driven pinning & bottom selector synchronization
  useGSAP(
    () => {
      const stage = pinStageRef.current;
      if (!stage) return;

      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const count = SHOWCASE_PROJECTS.length;
        const st = ScrollTrigger.create({
          trigger: stage,
          start: "top top",
          end: "+=2100",
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (railProgressRef.current) {
              gsap.set(railProgressRef.current, { scaleX: Math.max(0.04, self.progress) });
            }
            const nextIdx = Math.min(count - 1, Math.floor(self.progress * count));
            if (nextIdx !== activeIndexRef.current) {
              applyActiveProject(nextIdx);
            }
          },
        });

        scrollTriggerRef.current = st;

        return () => {
          scrollTriggerRef.current = null;
          st.kill();
        };
      });

      return () => {
        scrollTriggerRef.current = null;
      };
    },
    { scope: sectionRef, dependencies: [applyActiveProject] }
  );

  // Auto-advance screenshots inside the active project when visible & not paused
  useEffect(() => {
    if (reducedMotion || isPaused || !isInView || screenshots.length <= 1) {
      return;
    }

    const tickMs = 60;
    let elapsed = 0;

    const timer = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      elapsed += tickMs;
      setCycleProgress(Math.min(1, elapsed / SLIDE_INTERVAL_MS));

      if (elapsed >= SLIDE_INTERVAL_MS) {
        elapsed = 0;
        setCycleProgress(0);
        setSubSlideIndex((prev) => (prev + 1) % screenshots.length);
      }
    }, tickMs);

    return () => window.clearInterval(timer);
  }, [activeIndex, screenshots.length, isPaused, isInView, reducedMotion]);

  // Direct jump via click or keyboard: syncs scroll position when ScrollTrigger pin is active
  const goToProject = useCallback(
    (nextIdx: number) => {
      const wrapped = (nextIdx + SHOWCASE_PROJECTS.length) % SHOWCASE_PROJECTS.length;
      const st = scrollTriggerRef.current;

      if (st && st.isActive) {
        const span = st.end - st.start;
        const segmentProgress = (wrapped + 0.38) / SHOWCASE_PROJECTS.length;
        const targetY = st.start + span * segmentProgress;
        applyActiveProject(wrapped);
        scrollTo(targetY);
        return;
      }

      applyActiveProject(wrapped);
      if (railProgressRef.current) {
        gsap.to(railProgressRef.current, {
          scaleX: (wrapped + 1) / SHOWCASE_PROJECTS.length,
          duration: reducedMotion ? 0 : 0.3,
          ease: "power2.out",
        });
      }
    },
    [applyActiveProject, reducedMotion, scrollTo]
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === "mouse") return;
    dragStartRef.current = { x: e.clientX, y: e.clientY, active: true };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current?.active) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;

    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 8) {
      setDragOffset(Math.max(-90, Math.min(90, dx * 0.45)));
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStartRef.current?.active) return;
    const dx = e.clientX - dragStartRef.current.x;
    dragStartRef.current = null;
    setDragOffset(0);

    if (dx < -55) {
      goToProject(activeIndex + 1);
    } else if (dx > 55) {
      goToProject(activeIndex - 1);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    const tag = (e.target as HTMLElement)?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") return;

    if (e.key === "ArrowRight") {
      e.preventDefault();
      goToProject(activeIndex + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goToProject(activeIndex - 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      goToProject(0);
    } else if (e.key === "End") {
      e.preventDefault();
      goToProject(SHOWCASE_PROJECTS.length - 1);
    }
  };

  const rememberProject = () => {
    try {
      sessionStorage.setItem("portfolio_last_project", activeProject.id);
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      aria-label="Selected systems scroll showcase"
      aria-roledescription="carousel"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      className="relative z-10 -mt-10 bg-[var(--bg-showcase)] pt-16 pb-16 text-[var(--ink-light)] outline-none sm:-mt-12 sm:pt-20 lg:pt-0 lg:pb-10"
    >
      {/* ── Pinned Stage Container (Fits 100% inside >=768px desktop height) ── */}
      <div
        ref={pinStageRef}
        className="mx-auto flex max-w-[var(--max-width)] flex-col justify-center px-5 sm:px-8 lg:min-h-[100svh] lg:py-3 xl:py-5"
      >
        {/* ── Top Compact Header Strip (Zero static project tabs above) ── */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--hairline-dark)] pb-2.5 lg:pb-3">
          <div>
            <span className="font-tech-mono text-[10px] uppercase tracking-[0.18em] text-[var(--accent-mint)]">
              03 / Selected Systems
            </span>
            <h2 className="font-display-grotesk mt-0.5 text-[clamp(1.5rem,2.5vw,2.2rem)] leading-[1.04] font-semibold tracking-[-0.03em] text-[var(--ink-light)]">
              Engineered Systems Showcase
            </h2>
          </div>

          <div className="flex items-center gap-2.5">
            <span className="hidden font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted-dark)] lg:inline">
              Scroll or Select Below · 0{activeIndex + 1} / 0{SHOWCASE_PROJECTS.length}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => goToProject(activeIndex - 1)}
                aria-label="Previous project"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--hairline-dark-strong)] bg-[#0f1514] text-[var(--ink-light)] transition-all duration-300 ease-[var(--ease-master)] hover:border-[var(--accent-mint)] hover:text-[var(--accent-mint)] active:scale-95"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => goToProject(activeIndex + 1)}
                aria-label="Next project"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--hairline-dark-strong)] bg-[#0f1514] text-[var(--ink-light)] transition-all duration-300 ease-[var(--ease-master)] hover:border-[var(--accent-mint)] hover:text-[var(--accent-mint)] active:scale-95"
              >
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Screen reader status */}
        <div className="sr-only" aria-live="polite">
          Showing system {activeIndex + 1} of {SHOWCASE_PROJECTS.length}: {activeProject.displayName}
          {isFeatured ? " (MVP Case Study)" : ""}
        </div>

        {/* ════════════════════════════════════════════════════════════════
            PERSISTENT MAIN PRESENTATION FRAME (Screenshot + Engineering Brief)
            ════════════════════════════════════════════════════════════════ */}
        <div className="mt-4 grid grid-cols-1 gap-5 lg:mt-3.5 lg:grid-cols-12 lg:items-stretch lg:gap-5 xl:gap-6">
          {/* Left / Top: Persistent Media Viewport */}
          <div
            ref={mediaTransitionRef}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            style={{
              touchAction: "pan-y",
              transform: dragOffset ? `translate3d(${dragOffset}px, 0, 0)` : undefined,
            }}
            className="relative flex flex-col justify-between cursor-grab select-none active:cursor-grabbing lg:col-span-7"
          >
            <ApertureMedia mode="scroll-once" initialInset="4% 3%" radius="24px">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[24px] border border-[var(--hairline-dark-strong)] bg-[#060908] lg:aspect-auto lg:h-[clamp(300px,46svh,440px)]">
                {!activeScreenshot.isPlaceholder ? (
                  <Image
                    key={`${activeProject.id}-${activeScreenshot.src}`}
                    src={activeScreenshot.src}
                    alt={activeScreenshot.alt}
                    fill
                    unoptimized={activeScreenshot.src.endsWith(".svg")}
                    quality={95}
                    sizes="(max-width: 768px) 94vw, (max-width: 1200px) 58vw, 760px"
                    className="object-contain transition-opacity duration-500 ease-[var(--ease-master)]"
                    priority={activeIndex === 0}
                  />
                ) : (
                  <div
                    className="flex h-full w-full flex-col justify-between p-5 sm:p-7"
                    style={{
                      backgroundImage:
                        "radial-gradient(circle at 75% 25%, var(--bg-hero-radial) 0%, var(--bg-card) 65%)",
                    }}
                  >
                    <div className="flex items-center justify-between gap-2 font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-mint)]">
                      <span>Architecture Schematic · {activeProject.title}</span>
                      <span className="hidden rounded-full border border-[var(--hairline-dark)] px-2.5 py-0.5 text-[var(--ink-muted-dark)] sm:inline">
                        Preview Plate
                      </span>
                    </div>

                    <div className="my-auto grid grid-cols-1 gap-2.5 sm:grid-cols-3 sm:gap-3">
                      {activeProject.invariants.map((inv, i) => (
                        <div
                          key={inv}
                          className="rounded-xl border border-[var(--hairline-dark)] bg-[#090d0d]/85 p-3 sm:rounded-2xl sm:p-3.5"
                        >
                          <div className="font-tech-mono text-[10px] text-[var(--accent-gold)]">
                            NODE 0{i + 1}
                          </div>
                          <p className="mt-1.5 line-clamp-3 text-[11px] leading-relaxed text-[var(--ink-light-soft)] sm:text-xs">
                            {inv}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="hidden font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted-dark)] sm:block">
                      {activeProject.stack.slice(0, 5).join(" · ")}
                    </div>
                  </div>
                )}

                {/* Readability bottom gradient */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#070909]/85 via-[#070909]/35 to-transparent sm:h-24"
                  aria-hidden="true"
                />

                {/* Sub-slide Controls */}
                <div className="absolute bottom-3 left-3 z-20 flex items-center gap-2 sm:bottom-4 sm:left-4 sm:gap-2.5">
                  {screenshots.length > 1 && (
                    <>
                      <ProgressToggleButton
                        isPaused={isPaused}
                        progress={cycleProgress}
                        onToggle={() => setIsPaused((p) => !p)}
                      />
                      <div className="flex items-center gap-1.5 rounded-full border border-[var(--hairline-dark)] bg-[#090c0c]/88 px-2.5 py-1.5 sm:px-3">
                        {screenshots.map((shot, sIdx) => (
                          <button
                            key={shot.src}
                            type="button"
                            onClick={() => {
                              setSubSlideIndex(sIdx);
                              setCycleProgress(0);
                            }}
                            aria-label={`View screen ${sIdx + 1}`}
                            className={`h-1.5 rounded-full transition-all duration-300 ${
                              sIdx === subSlideIndex
                                ? "w-4 bg-[var(--accent-mint)] sm:w-5"
                                : "w-1.5 bg-[var(--ink-light)]/30 hover:bg-[var(--ink-light)]/60"
                            }`}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>

                {/* Bottom-Right Zoox-Inspired Status Notch */}
                <div className="absolute right-0 bottom-0 z-20 flex items-center gap-2 rounded-tl-[18px] bg-[#090c0c] pt-2 pr-2.5 pb-1.5 pl-3.5 sm:rounded-tl-[20px] sm:pt-2.5 sm:pr-3 sm:pb-1.5 sm:pl-4">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-mint)]" aria-hidden="true" />
                  <span className="font-tech-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-light)] sm:tracking-[0.14em]">
                    0{activeIndex + 1} / 0{SHOWCASE_PROJECTS.length}
                    <span className="hidden sm:inline"> · {activeProject.status}</span>
                  </span>
                </div>
              </div>
            </ApertureMedia>

            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 px-1 font-tech-mono text-[10.5px] text-[var(--ink-muted-dark)]">
              <span className="truncate">{activeScreenshot.caption}</span>
              <span className="hidden sm:inline">Scroll, click selector, or drag</span>
            </div>
          </div>

          {/* Right / Bottom: Persistent Engineering Narrative & Invariants */}
          <div
            ref={infoTransitionRef}
            className="flex flex-col justify-between rounded-[24px] border border-[var(--hairline-dark)] bg-[#0d1211] p-4 sm:p-5 lg:col-span-5"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-tech-mono text-[9.5px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                  {activeProject.category} · {activeProject.year}
                </span>
                {isFeatured ? (
                  <span
                    className="inline-flex items-center gap-1 rounded-full border border-[var(--accent-mint)]/45 bg-[var(--accent-mint)]/12 px-2 py-0.5 font-tech-mono text-[9px] font-semibold uppercase tracking-[0.13em] text-[var(--accent-mint)]"
                    title="Primary featured portfolio case study"
                  >
                    MVP Case Study
                  </span>
                ) : (
                  <span className="font-tech-mono text-[9.5px] uppercase tracking-[0.12em] text-[var(--ink-muted-dark)]">
                    Step 0{activeProject.journeyOrder}
                  </span>
                )}
              </div>

              <div className="mt-1.5 flex flex-wrap items-baseline gap-2">
                <h3 className="font-display-grotesk text-xl font-semibold tracking-tight text-[var(--ink-light)] sm:text-2xl">
                  {activeProject.displayName}
                </h3>
                {isFeatured && (
                  <span className="rounded border border-[var(--accent-gold)]/45 bg-[var(--accent-gold)]/10 px-1.5 py-0.5 font-tech-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                    MVP
                  </span>
                )}
              </div>

              <p className="mt-0.5 line-clamp-1 font-editorial-serif text-base italic leading-snug text-[var(--accent-mint)] sm:text-lg">
                {activeProject.subtitle}
              </p>

              <p className="mt-2 line-clamp-3 text-xs leading-[1.55] text-[var(--ink-light-soft)]">
                {activeProject.shortDescription}
              </p>

              {/* Verified Architectural Invariants */}
              <div className="mt-3 border-t border-[var(--hairline-dark)] pt-2.5">
                <div className="flex items-center gap-1.5 font-tech-mono text-[9px] uppercase tracking-[0.14em] text-[var(--ink-muted-dark)]">
                  <ShieldCheck className="h-3 w-3 text-[var(--accent-mint)]" aria-hidden="true" />
                  <span>Technical Highlights</span>
                </div>
                <ul className="mt-1.5 space-y-1">
                  {activeProject.invariants.map((inv) => (
                    <li
                      key={inv}
                      className="flex items-start gap-2 text-[11px] leading-snug text-[var(--ink-light)]"
                    >
                      <span
                        className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--accent-mint)]"
                        aria-hidden="true"
                      />
                      <span className="line-clamp-2">{inv}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Stack Metadata */}
              <div className="mt-2.5 flex flex-wrap gap-1">
                {activeProject.stack.slice(0, 5).map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[var(--hairline-dark)] bg-[#131b19] px-2 py-0.5 font-tech-mono text-[9px] uppercase tracking-[0.06em] text-[var(--ink-light-soft)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Action Row */}
            <div className="mt-3 flex flex-wrap items-center gap-2.5 border-t border-[var(--hairline-dark)] pt-3">
              {isFeatured ? (
                <>
                  <DualArrowCta
                    label="Read Case Study"
                    href={activeProject.route}
                    variant="mint"
                    onClick={rememberProject}
                    className="px-4 py-2.5"
                  />
                  {activeProject.liveUrl && (
                    <DualArrowCta
                      label="Live App"
                      href={activeProject.liveUrl}
                      variant="outline-light"
                      external
                      className="px-4 py-2.5"
                    />
                  )}
                  <a
                    href={activeProject.repositoryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-2.5 py-2 font-tech-mono text-[10.5px] uppercase tracking-[0.12em] text-[var(--ink-muted-dark)] transition-colors hover:text-[var(--ink-light)]"
                  >
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>GitHub ↗</span>
                  </a>
                </>
              ) : (
                <>
                  {activeProject.liveUrl ? (
                    <>
                      <DualArrowCta
                        label="Open Live Demo"
                        href={activeProject.liveUrl}
                        variant="mint"
                        external
                        className="px-4 py-2.5"
                      />
                      <DualArrowCta
                        label="Source Repository"
                        href={activeProject.repositoryUrl}
                        variant="outline-light"
                        external
                        className="px-4 py-2.5"
                      />
                    </>
                  ) : (
                    <DualArrowCta
                      label="View Repository"
                      href={activeProject.repositoryUrl}
                      variant="mint"
                      external
                      className="px-4 py-2.5"
                    />
                  )}
                </>
              )}
            </div>
          </div>
        </div>

        {/* ════════════════════════════════════════════════════════════════
            BOTTOM INTERACTIVE SPATIAL SELECTOR RAIL (6 Systems / MVP Tags)
            ════════════════════════════════════════════════════════════════ */}
        <div className="mt-3.5 lg:mt-4">
          {/* Continuous Scroll-Sync Progress Hairline */}
          <div className="relative mb-2 h-[2px] w-full overflow-hidden rounded-full bg-[var(--hairline-dark)]">
            <div
              ref={railProgressRef}
              className="h-full w-full origin-left bg-gradient-to-r from-[var(--accent-mint)] to-[var(--accent-gold)]"
              style={{ transform: `scaleX(${(activeIndex + 1) / SHOWCASE_PROJECTS.length})` }}
              aria-hidden="true"
            />
          </div>

          <div
            role="tablist"
            aria-label="Select engineered system"
            className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6 lg:gap-2.5"
          >
            {SHOWCASE_PROJECTS.map((proj, idx) => {
              const selected = idx === activeIndex;
              const projIsMvp = proj.visibility === "featured";
              const displayTabName =
                proj.id === "instant-mechanic" ? "Instant Mechanic" : proj.shortLabel;

              return (
                <button
                  key={proj.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => goToProject(idx)}
                  className={`group relative flex min-w-0 flex-col justify-between rounded-2xl border px-2.5 py-2 text-left transition-all duration-300 ease-[var(--ease-master)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-mint)] ${
                    selected
                      ? "z-10 scale-[1.03] border-[var(--accent-mint)]/80 bg-[var(--bg-card-elevated)] shadow-[0_0_26px_-8px_var(--accent-glow-rgba)]"
                      : "border-[var(--hairline-dark)] bg-[var(--bg-card)] opacity-65 hover:border-[var(--hairline-dark-strong)] hover:opacity-95"
                  }`}
                >
                  {/* Top Active Accent Bar */}
                  <span
                    className={`absolute inset-x-3 top-0 h-[2px] rounded-full transition-opacity duration-300 ${
                      selected
                        ? "bg-[var(--accent-mint)] opacity-100"
                        : "bg-[var(--ink-light-soft)] opacity-0"
                    }`}
                    aria-hidden="true"
                  />

                  <div className="flex items-center justify-between gap-1.5">
                    <span
                      className={`font-tech-mono text-[10px] tracking-[0.14em] ${
                        selected ? "font-semibold text-[var(--accent-mint)]" : "text-[var(--ink-muted-dark)]"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    {projIsMvp && (
                      <span
                        className={`rounded px-1.5 py-[1px] font-tech-mono text-[8.5px] font-semibold uppercase tracking-[0.12em] ${
                          selected
                            ? "border border-[var(--accent-mint)]/50 bg-[var(--accent-mint)]/18 text-[var(--accent-mint)]"
                            : "border border-[var(--accent-gold)]/35 bg-[var(--accent-gold)]/10 text-[var(--accent-gold)]"
                        }`}
                      >
                        MVP
                      </span>
                    )}
                  </div>

                  <div
                    className={`mt-1.5 truncate font-display-grotesk text-xs font-semibold tracking-tight sm:text-[13px] ${
                      selected ? "text-[var(--ink-light)]" : "text-[var(--ink-light-soft)]"
                    }`}
                  >
                    {displayTabName}
                  </div>

                  <div className="mt-0.5 truncate font-tech-mono text-[9px] uppercase tracking-[0.08em] text-[var(--ink-muted-dark)]">
                    {proj.category.split("&")[0].trim()}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
