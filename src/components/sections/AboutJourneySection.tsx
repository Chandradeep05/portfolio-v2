"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import { JOURNEY_MILESTONES, TECHNICAL_STACK_LAYERS } from "@/data/journey";
import { getProjectRoute, isProjectFeatured } from "@/data/projects";
import { SplitHeading } from "@/components/motion/SplitHeading";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

/**
 * AboutJourneySection — Editorial Engineering Journey Showcase
 * - Desktop (>=1024px): Bounded CSS sticky left narrative + interactive Milestone Spotlight card
 * - Mobile/Tablet (<1024px): Inline smooth accordion drawer directly inside the selected milestone row
 *   so tapping steps 06–08 reveals details immediately in place without offscreen scrolling
 * - Preserves exact 1..8 chronological project progression & 44px curved bottom cap
 */
export function AboutJourneySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeOrder, setActiveOrder] = useState<number>(4);

  const activeMilestone =
    JOURNEY_MILESTONES.find((m) => m.order === activeOrder) ?? JOURNEY_MILESTONES[0];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const lines = sectionRef.current?.querySelectorAll<HTMLElement>(".journey-hairline");
        if (lines && lines.length > 0) {
          gsap.fromTo(
            lines,
            { scaleX: 0, transformOrigin: "left center" },
            {
              scaleX: 1,
              duration: 0.65,
              stagger: 0.06,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 78%",
                once: true,
              },
            }
          );
        }
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-label="Engineering journey and technical identity"
      className="relative z-20 rounded-b-[32px] bg-[var(--bg-paper)] text-[var(--ink-dark)] sm:rounded-b-[44px]"
    >
      <div className="mx-auto max-w-[var(--max-width)] px-5 py-16 sm:px-8 sm:py-20 lg:py-28">
        {/* ── Section Eyebrow ── */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--hairline-light)] pb-4">
          <span className="font-tech-mono text-[11px] uppercase tracking-[0.18em] text-[var(--ink-muted-light)]">
            02 / Journey &amp; Systems Evolution
          </span>
          <span className="font-tech-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-dark-soft)]">
            2024 Script Origins → 2026 Distributed &amp; Graph Systems
          </span>
        </div>

        {/* ── Two-Column Sticky Split ── */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Column on >=1024px */}
          <div className="lg:sticky lg:top-24 lg:col-span-5 lg:self-start">
            <SplitHeading
              text="From first Flask routes to verifiable AI & backend systems."
              as="h2"
              trigger="scroll"
              className="font-display-grotesk text-[clamp(1.85rem,3.6vw,3.1rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-[var(--ink-dark)]"
            />

            <p className="mt-4 text-sm leading-[1.7] text-[var(--ink-dark-soft)] sm:mt-5 sm:text-base">
              I build across the full lifecycle of a product—from data contracts and failure modes
              to interfaces people enjoy using. Every system in my progression compounded a specific
              engineering discipline: HTTP state, relational constraints, local SLM routing,
              Redis Lua rate governance, atomic transactions, and Cypher graph verification.
            </p>

            {/* Desktop-only Sticky Spotlight Card (Mobile/Tablet uses inline expandable rows below) */}
            <div className="mt-8 hidden rounded-[22px] border border-[var(--hairline-light-strong)] bg-[var(--bg-paper-soft)] p-6 transition-all duration-300 ease-[var(--ease-master)] lg:block">
              <div className="flex items-center justify-between gap-2">
                <span className="font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint-deep)]">
                  Milestone 0{activeMilestone.order} · {activeMilestone.year}
                </span>
                <span className="rounded-full border border-[var(--hairline-light)] bg-[var(--bg-paper)] px-2.5 py-0.5 font-tech-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-dark)]">
                  {activeMilestone.eraTag}
                </span>
              </div>

              <h3 className="font-display-grotesk mt-3 text-2xl font-semibold tracking-tight text-[var(--ink-dark)]">
                {activeMilestone.title}
              </h3>

              <p className="mt-2 text-sm font-medium leading-relaxed text-[var(--ink-dark)]">
                {activeMilestone.engineeringLeap}
              </p>

              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-dark-soft)]">
                {activeMilestone.summary}
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {activeMilestone.stackHighlights.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[var(--hairline-light)] bg-[var(--bg-paper)] px-2.5 py-1 font-tech-mono text-[10px] uppercase tracking-[0.08em] text-[var(--ink-dark)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-4 border-t border-[var(--hairline-light)] pt-4 font-tech-mono text-[11px] uppercase tracking-[0.12em]">
                <a
                  href={activeMilestone.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[var(--ink-dark)] underline-offset-4 hover:underline"
                >
                  Source Repo <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                {activeMilestone.caseStudyId && isProjectFeatured(activeMilestone.caseStudyId) && (
                  <Link
                    href={getProjectRoute(activeMilestone.caseStudyId)}
                    className="inline-flex items-center gap-1 rounded-full bg-[var(--ink-dark)] px-3.5 py-1.5 text-[var(--bg-paper)] transition-transform hover:scale-[1.02]"
                  >
                    Inspect Architecture <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>
          </div>

          {/* Right Column: Exact 8-Project Chronological Progression + Stack Matrix */}
          <div className="lg:col-span-7">
            <div className="flex items-center justify-between pb-3">
              <span className="font-tech-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted-light)]">
                Chronological Engineering Arc (01 → 08)
              </span>
              <span className="font-tech-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted-light)]">
                Tap step to inspect
              </span>
            </div>

            <div className="divide-y divide-[var(--hairline-light)] border-t border-b border-[var(--hairline-light)]">
              {JOURNEY_MILESTONES.map((step) => {
                const isActive = step.order === activeOrder;
                return (
                  <div
                    key={step.slug}
                    className={`transition-colors duration-300 ease-[var(--ease-master)] ${
                      isActive ? "bg-[var(--bg-paper-soft)]" : "hover:bg-[var(--bg-paper-soft)]/55"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveOrder(step.order)}
                      aria-expanded={isActive}
                      className="group relative flex w-full flex-col gap-1.5 px-3 py-4 text-left sm:px-4"
                    >
                      <div className="flex w-full items-baseline justify-between gap-3">
                        <div className="flex items-baseline gap-3 sm:gap-4">
                          <span
                            className={`font-tech-mono text-xs transition-colors ${
                              isActive
                                ? "font-semibold text-[var(--accent-mint-deep)]"
                                : "text-[var(--ink-muted-light)]"
                            }`}
                          >
                            0{step.order}
                          </span>
                          <span className="font-display-grotesk text-lg font-semibold tracking-tight text-[var(--ink-dark)] transition-transform duration-300 ease-[var(--ease-master)] group-hover:translate-x-1 sm:text-xl">
                            {step.title}
                          </span>
                        </div>

                        <div className="flex shrink-0 items-center gap-2.5">
                          <span className="hidden font-tech-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted-light)] sm:inline">
                            {step.eraTag}
                          </span>
                          <span className="font-tech-mono text-[11px] text-[var(--ink-dark-soft)]">
                            {step.year}
                          </span>
                          <ChevronDown
                            className={`h-3.5 w-3.5 text-[var(--ink-muted-light)] transition-transform duration-300 lg:hidden ${
                              isActive ? "rotate-180 text-[var(--accent-mint-deep)]" : ""
                            }`}
                            aria-hidden="true"
                          />
                        </div>
                      </div>

                      <p className="pl-7 text-sm leading-relaxed text-[var(--ink-dark-soft)] sm:pl-8">
                        {step.engineeringLeap}
                      </p>
                      <div className="journey-hairline ml-7 h-[1px] w-12 bg-[var(--accent-mint-deep)]/40 sm:ml-8" />
                    </button>

                    {/* Mobile / Tablet Inline Expandable Details (<1024px) */}
                    <div
                      className={`grid transition-[grid-template-rows,opacity] duration-400 ease-[var(--ease-master)] lg:hidden ${
                        isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="mx-3 mb-4 rounded-2xl border border-[var(--hairline-light)] bg-[var(--bg-paper)] p-4 sm:mx-4">
                          <div className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-mint-deep)]">
                            {step.eraTag}
                          </div>
                          <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-dark-soft)]">
                            {step.summary}
                          </p>
                          <div className="mt-3 flex flex-wrap gap-1.5">
                            {step.stackHighlights.map((tech) => (
                              <span
                                key={tech}
                                className="rounded-md border border-[var(--hairline-light)] bg-[var(--bg-paper-soft)] px-2 py-0.5 font-tech-mono text-[10px] uppercase text-[var(--ink-dark)]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                          <div className="mt-4 flex flex-wrap items-center gap-4 border-t border-[var(--hairline-light)] pt-3 font-tech-mono text-[11px] uppercase tracking-[0.12em]">
                            <a
                              href={step.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[var(--ink-dark)] underline-offset-4 hover:underline"
                            >
                              Source Repo <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                            {step.caseStudyId && isProjectFeatured(step.caseStudyId) && (
                              <Link
                                href={getProjectRoute(step.caseStudyId)}
                                className="inline-flex items-center gap-1 rounded-full bg-[var(--ink-dark)] px-3 py-1 text-[var(--bg-paper)]"
                              >
                                Inspect <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                              </Link>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Layered Technical Stack Matrix */}
            <div className="mt-10 sm:mt-12">
              <div className="font-tech-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted-light)]">
                Technical Stack Architecture
              </div>
              <div className="mt-4 grid grid-cols-1 gap-px overflow-hidden rounded-[20px] border border-[var(--hairline-light)] bg-[var(--hairline-light)] sm:grid-cols-2">
                {TECHNICAL_STACK_LAYERS.map((layer) => (
                  <div key={layer.category} className="bg-[var(--bg-paper)] p-5">
                    <div className="font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint-deep)]">
                      {layer.category}
                    </div>
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {layer.items.map((item) => (
                        <span
                          key={item}
                          className="rounded-md border border-[var(--hairline-light)] bg-[var(--bg-paper-soft)] px-2.5 py-1 text-xs font-medium text-[var(--ink-dark)]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
