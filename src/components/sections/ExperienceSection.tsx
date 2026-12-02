"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  FileCode2,
  Lock,
  Server,
  ShieldCheck,
  Users,
} from "lucide-react";
import { EXPERIENCE_CARDS } from "@/data/experience";
import { getProjectById, getProjectRoute, isProjectFeatured } from "@/data/projects";
import type { ExperienceId, ExperienceRecord, ExperienceTrack } from "@/data/types";
import { SplitHeading } from "@/components/motion/SplitHeading";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

type TrackFilter = "all" | ExperienceTrack;

const FOCUS_FILTERS: { id: TrackFilter; label: string; count: string }[] = [
  { id: "all", label: "All Contributions", count: "04" },
  { id: "leadership", label: "Leadership & Outreach", count: "01" },
  { id: "engineering", label: "Backend & Systems", count: "03" },
];

/**
 * Editorial 4-card Experience & Leadership section pairing:
 * 01. SupanovaLabs — Builder Intern
 * 02. IIC-GTBIT — Management & Outreach / Student Vice President (leadership aesthetic)
 * 03. IIC-GTBIT — Website Backend Development + DocEngine (engineering aesthetic)
 * 04. FlyRank — AI Backend Engineering Intern
 */
export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeTrack, setActiveTrack] = useState<TrackFilter>("all");
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});

  const toggleCardDrawer = (id: ExperienceId) => {
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const blocks = sectionRef.current?.querySelectorAll<HTMLElement>(".exp-editorial-card");
        if (!blocks?.length) return;

        gsap.fromTo(
          blocks,
          { y: 22, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.58,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              once: true,
            },
          }
        );

        const connector = sectionRef.current?.querySelector<HTMLElement>(".iic-progression-line");
        if (connector) {
          gsap.fromTo(
            connector,
            { scaleX: 0, transformOrigin: "left center" },
            {
              scaleX: 1,
              duration: 0.65,
              ease: "power3.out",
              clearProps: "transform",
              scrollTrigger: {
                trigger: connector,
                start: "top 88%",
                once: true,
              },
            }
          );
        }
      });
    },
    { scope: sectionRef }
  );

  const isDimmed = (card: ExperienceRecord) =>
    activeTrack !== "all" && card.track !== activeTrack;

  return (
    <section
      ref={sectionRef}
      id="experience"
      aria-label="Experience, engineering ownership and leadership"
      className="relative z-10 border-t border-[var(--hairline-dark)] bg-[var(--bg-slate)] px-5 py-20 text-[var(--ink-light)] sm:px-8 lg:py-28"
    >
      <div className="mx-auto max-w-[var(--max-width)]">
        {/* ── Section Eyebrow & Meta ── */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--hairline-dark)] pb-4">
          <span className="font-tech-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent-mint)]">
            04 / Experience, Leadership &amp; Engineering Ownership
          </span>
          <span className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted-dark)]">
            Institutional Governance · Platform Backends · Remote Execution
          </span>
        </div>

        {/* ── Headline + Track Lens Switcher ── */}
        <div className="mt-8 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <SplitHeading
              text="Leadership where initiatives coordinate—and backend ownership where systems hold."
              as="h2"
              trigger="scroll"
              className="font-display-grotesk text-[clamp(1.85rem,3.6vw,3.15rem)] leading-[1.06] font-semibold tracking-[-0.03em] text-[var(--ink-light)]"
            />
          </div>

          <div
            role="group"
            aria-label="Highlight experience discipline"
            className="flex flex-wrap items-center gap-1.5"
          >
            {FOCUS_FILTERS.map((filter) => {
              const selected = activeTrack === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setActiveTrack(filter.id)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-tech-mono text-[10px] uppercase tracking-[0.11em] transition-colors duration-300 ease-[var(--ease-master)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-mint)] ${
                    selected
                      ? "border-transparent bg-[var(--btn-primary-bg)] font-semibold text-[var(--btn-primary-ink)]"
                      : "border-[var(--hairline-dark)] bg-[var(--bg-card)] text-[var(--ink-light-soft)] hover:border-[var(--hairline-dark-strong)] hover:text-[var(--ink-light)]"
                  }`}
                >
                  <span>{filter.label}</span>
                  <span className={selected ? "opacity-75" : "text-[var(--ink-muted-dark)]"}>
                    {filter.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* ════════════════════════════════════════════════════════════════
            EXACTLY 4 ORDERED EXPERIENCE CARDS (2x2 Asymmetric Composition)
            ════════════════════════════════════════════════════════════════ */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {EXPERIENCE_CARDS.map((card) => {
            const dimmed = isDimmed(card);
            const drawerOpen = Boolean(expandedCards[card.id]);

            /* ── CARD 01: Leadership & Outreach Aesthetic (Warm Champagne / Gold) ── */
            if (card.id === "iic-leadership") {
              return (
                <article
                  key={card.id}
                  className={`exp-editorial-card flex min-w-0 flex-col justify-between rounded-[28px] border border-[var(--accent-gold)]/30 bg-[var(--bg-card-lead)] p-6 transition-opacity duration-300 sm:p-8 lg:col-span-6 ${
                    dimmed ? "opacity-40" : "opacity-100"
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-gold)]">
                        <Users className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{card.indexLabel}</span>
                      </span>
                      <span className="font-tech-mono text-[10px] text-[var(--ink-muted-dark)]">
                        {card.period}
                      </span>
                    </div>

                    <div className="mt-4">
                      <div className="font-tech-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-light-soft)]">
                        {card.organization}
                      </div>
                      <h3 className="font-display-grotesk mt-1.5 text-2xl font-semibold tracking-tight text-[var(--ink-light)] sm:text-[1.75rem]">
                        {card.role}
                      </h3>
                    </div>

                    {/* Multi-step Progression Indicator */}
                    {card.progression && card.progression.length >= 2 && (
                      <div className="mt-5 rounded-2xl border border-[var(--accent-gold)]/25 bg-[var(--bg-card-lead-inner)] p-4">
                        <div className="font-tech-mono text-[9.5px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                          Institutional Progression
                        </div>
                        <div className="mt-2.5 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2.5">
                          {card.progression.map((stage, idx) => {
                            const isLast = idx === (card.progression?.length ?? 0) - 1;
                            return (
                              <React.Fragment key={stage}>
                                <div className="flex items-center gap-2">
                                  <span
                                    className={`h-2 w-2 shrink-0 rounded-full ${
                                      isLast
                                        ? "bg-[var(--accent-gold)]"
                                        : "border border-[var(--accent-gold)] bg-transparent"
                                    }`}
                                    aria-hidden="true"
                                  />
                                  <span
                                    className={`font-tech-mono text-[11px] leading-snug ${
                                      isLast
                                        ? "font-semibold text-[var(--accent-gold)]"
                                        : "text-[var(--ink-light-soft)]"
                                    }`}
                                  >
                                    {stage}
                                  </span>
                                </div>
                                {!isLast && (
                                  <div
                                    className="hidden min-w-4 flex-1 items-center sm:flex"
                                    aria-hidden="true"
                                  >
                                    <div className="iic-progression-line h-[1px] w-full bg-[var(--accent-gold)]/45" />
                                    <ArrowRight className="ml-1 h-3 w-3 shrink-0 text-[var(--accent-gold)]" />
                                  </div>
                                )}
                              </React.Fragment>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    <p className="mt-5 font-editorial-serif text-xl italic leading-snug text-[var(--ink-light)] sm:text-[1.35rem]">
                      “{card.summary}”
                    </p>

                    <ul className="mt-5 space-y-2.5 border-t border-[var(--hairline-dark)] pt-5">
                      {card.highlights.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--ink-light-soft)] sm:text-sm"
                        >
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent-gold)]" aria-hidden="true" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Optional Expandable Initiatives & Responsibilities Drawer */}
                    {card.structuredContributions && card.structuredContributions.length > 0 && (
                      <div className="mt-4 pt-2">
                        <button
                          type="button"
                          onClick={() => toggleCardDrawer(card.id)}
                          aria-expanded={drawerOpen}
                          className="inline-flex items-center gap-1.5 font-tech-mono text-[10px] uppercase tracking-[0.12em] text-[var(--accent-gold)] transition-colors hover:text-[var(--ink-light)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-mint)]"
                        >
                          <span>
                            {drawerOpen
                              ? "Hide Initiatives"
                              : `Selected Initiatives & Responsibilities (${String(card.structuredContributions.length).padStart(2, "0")})`}
                          </span>
                          <ChevronDown
                            className={`h-3 w-3 transition-transform duration-300 ${
                              drawerOpen ? "rotate-180" : ""
                            }`}
                            aria-hidden="true"
                          />
                        </button>

                        <div
                          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[var(--ease-master)] ${
                            drawerOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                          }`}
                        >
                          <div className="overflow-hidden">
                            <ul className="mt-3 space-y-2 rounded-xl border border-[var(--accent-gold)]/20 bg-[var(--bg-card-lead-inner)] p-3.5 text-xs leading-relaxed text-[var(--ink-light-soft)]">
                              {card.structuredContributions.map((item) => (
                                <li key={item.title} className="flex items-start gap-2">
                                  <span
                                    className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--accent-gold)]"
                                    aria-hidden="true"
                                  />
                                  <span>
                                    <strong className="font-medium text-[var(--ink-light)]">
                                      {item.title}:
                                    </strong>{" "}
                                    {item.detail}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mt-6 border-t border-[var(--hairline-dark)] pt-4 font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted-dark)]">
                    Focus: Faculty Coordination · Onboarding · Webinars · Outreach
                  </div>
                </article>
              );
            }

            /* ── CARD 02: IIC Website Backend + DocEngine (Emerald Engineering) ── */
            if (card.id === "iic-backend") {
              return (
                <article
                  key={card.id}
                  className={`exp-editorial-card flex min-w-0 flex-col justify-between rounded-[28px] border border-[var(--accent-mint)]/30 bg-[#0a1211] p-6 transition-opacity duration-300 sm:p-8 lg:col-span-6 ${
                    dimmed ? "opacity-40" : "opacity-100"
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
                        <Server className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{card.indexLabel}</span>
                      </span>
                      <span className="font-tech-mono text-[10px] text-[var(--ink-muted-dark)]">
                        {card.period}
                      </span>
                    </div>

                    <div className="mt-4">
                      <div className="font-tech-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-light-soft)]">
                        {card.organization}
                      </div>
                      <h3 className="font-display-grotesk mt-1.5 text-2xl font-semibold tracking-tight text-[var(--ink-light)] sm:text-[1.75rem]">
                        {card.role}
                      </h3>
                    </div>

                    {/* Explicit Ownership Boundary */}
                    {card.ownershipBoundary && (
                      <div className="mt-4 rounded-xl border-l-2 border-[var(--accent-mint)] bg-[#0f1917] px-3.5 py-2.5 font-tech-mono text-[11px] leading-relaxed text-[var(--ink-light-soft)]">
                        {card.ownershipBoundary}
                      </div>
                    )}

                    <p className="mt-4 text-sm leading-[1.68] text-[var(--ink-light-soft)]">
                      {card.summary}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {card.highlights.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--ink-light)] sm:text-[13px]"
                        >
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--accent-mint)]" aria-hidden="true" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {/* DocEngine Compact Subsystem Block */}
                    {card.docEngine && (
                      <div className="mt-5 rounded-2xl border border-[var(--accent-mint)]/25 bg-[#0e1a18] p-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-mint)]">
                            <FileCode2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{card.docEngine.title}</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => toggleCardDrawer(card.id)}
                            aria-expanded={drawerOpen}
                            className="inline-flex items-center gap-1 font-tech-mono text-[10px] uppercase tracking-[0.11em] text-[var(--accent-gold)] transition-colors hover:text-[var(--ink-light)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-mint)]"
                          >
                            <span>{drawerOpen ? "Hide Stages" : "Capabilities"}</span>
                            <ChevronDown
                              className={`h-3 w-3 transition-transform duration-300 ${
                                drawerOpen ? "rotate-180" : ""
                              }`}
                              aria-hidden="true"
                            />
                          </button>
                        </div>

                        <p className="mt-2 text-xs leading-relaxed text-[var(--ink-light-soft)]">
                          {card.docEngine.summary}
                        </p>

                        <div
                          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[var(--ease-master)] ${
                            drawerOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                          }`}
                        >
                          <div className="overflow-hidden">
                            <div className="mt-3 grid grid-cols-1 gap-1.5 border-t border-[var(--hairline-dark)] pt-3 sm:grid-cols-2">
                              {card.docEngine.capabilities.map((cap) => (
                                <div
                                  key={cap}
                                  className="flex items-center gap-1.5 font-tech-mono text-[10px] text-[var(--ink-light)]"
                                >
                                  <span className="h-1 w-1 shrink-0 rounded-full bg-[var(--accent-mint)]" aria-hidden="true" />
                                  <span>{cap}</span>
                                </div>
                              ))}
                            </div>
                            <div className="mt-2.5 flex flex-wrap items-center gap-1.5 font-tech-mono text-[9.5px] uppercase text-[var(--accent-gold)]">
                              <span>Pipeline packages:</span>
                              {card.docEngine.implementationStack.map((pkg) => (
                                <code
                                  key={pkg}
                                  className="rounded border border-[var(--hairline-dark)] bg-[#091210] px-1.5 py-0.5 text-[var(--ink-light)]"
                                >
                                  {pkg}
                                </code>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Verified Stack Pills */}
                  {card.technologies && (
                    <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--hairline-dark)] pt-4">
                      {card.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[var(--hairline-dark)] bg-[#111918] px-2.5 py-1 font-tech-mono text-[10px] uppercase tracking-[0.07em] text-[var(--ink-light-soft)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </article>
              );
            }

            /* ── CARDS 03 & 04: FlyRank AI & SupanovaLabs ── */
            const isSupanova = card.id === "supanova-labs";

            return (
              <article
                key={card.id}
                className={`exp-editorial-card flex min-w-0 flex-col justify-between rounded-[28px] border border-[var(--hairline-dark-strong)] bg-[#0b1010] p-6 transition-opacity duration-300 sm:p-8 lg:col-span-6 ${
                  dimmed ? "opacity-40" : "opacity-100"
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
                      {isSupanova ? (
                        <Lock className="h-3.5 w-3.5 shrink-0 text-[var(--accent-gold)]" aria-hidden="true" />
                      ) : (
                        <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      )}
                      <span>{card.indexLabel}</span>
                    </span>
                    <span className="font-tech-mono text-[10px] text-[var(--ink-muted-dark)]">
                      {card.period}
                    </span>
                  </div>

                  <div className="mt-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="font-tech-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-light-soft)]">
                        {card.organization}
                      </span>
                      {card.confidentialityNote && (
                        <span className="rounded-full border border-[var(--hairline-dark)] bg-[var(--bg-card-elevated)] px-2.5 py-0.5 font-tech-mono text-[9.5px] uppercase tracking-[0.08em] text-[var(--accent-gold)]">
                          {card.confidentialityNote}
                        </span>
                      )}
                    </div>
                    <h3 className="font-display-grotesk mt-1.5 text-2xl font-semibold tracking-tight text-[var(--ink-light)] sm:text-[1.75rem]">
                      {card.role}
                    </h3>
                    {card.subtitle && (
                      <div className="mt-1.5 font-tech-mono text-[10.5px] uppercase tracking-[0.11em] text-[var(--accent-mint)]">
                        {card.subtitle}
                      </div>
                    )}
                  </div>

                  <p className="mt-4 text-sm leading-[1.68] text-[var(--ink-light-soft)]">
                    {card.summary}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {card.highlights.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--ink-light)] sm:text-[13px]"
                      >
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--accent-mint)]" aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Optional Technical Contributions / Scope Disclosure Drawer */}
                  {(card.structuredContributions?.length || card.boundaryNotes?.length) ? (
                    <div className="mt-4 pt-2">
                      <button
                        type="button"
                        onClick={() => toggleCardDrawer(card.id)}
                        aria-expanded={drawerOpen}
                        className="inline-flex items-center gap-1.5 font-tech-mono text-[10px] uppercase tracking-[0.12em] text-[var(--accent-gold)] transition-colors hover:text-[var(--ink-light)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-mint)]"
                      >
                        <span>
                          {card.structuredContributions?.length
                            ? drawerOpen
                              ? "Hide Contributions"
                              : `Technical Contributions (${String(card.structuredContributions.length).padStart(2, "0")})`
                            : drawerOpen
                            ? "Hide Scope Boundaries"
                            : "Scope & Attribution Notes"}
                        </span>
                        <ChevronDown
                          className={`h-3 w-3 transition-transform duration-300 ${
                            drawerOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      <div
                        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[var(--ease-master)] ${
                          drawerOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="mt-3 space-y-2.5 rounded-xl border border-[var(--hairline-dark)] bg-[#0f1514] p-3.5 text-xs leading-relaxed text-[var(--ink-light-soft)]">
                            {card.structuredContributions && card.structuredContributions.length > 0 && (
                              <ul className="space-y-2">
                                {card.structuredContributions.map((item) => (
                                  <li key={item.title} className="flex items-start gap-2">
                                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--accent-mint)]" aria-hidden="true" />
                                    <span>
                                      <strong className="font-medium text-[var(--ink-light)]">
                                        {item.title}:
                                      </strong>{" "}
                                      {item.detail}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            )}

                            {card.boundaryNotes && card.boundaryNotes.length > 0 && (
                              <ul
                                className={`space-y-1.5 text-[11px] text-[var(--ink-muted-dark)] ${
                                  card.structuredContributions?.length
                                    ? "border-t border-[var(--hairline-dark)] pt-2.5"
                                    : ""
                                }`}
                              >
                                {card.boundaryNotes.map((note) => (
                                  <li key={note} className="flex items-start gap-2">
                                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--accent-gold)]" aria-hidden="true" />
                                    <span>{note}</span>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  ) : null}
                </div>

                {/* Bottom Footer: Verified Tech Chips + Case Study / Credential Links */}
                <div className="mt-5 space-y-4 border-t border-[var(--hairline-dark)] pt-4">
                  {card.technologies && (
                    <div className="flex flex-wrap gap-1.5">
                      {card.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-[var(--hairline-dark)] bg-[#111918] px-2.5 py-1 font-tech-mono text-[10px] uppercase tracking-[0.07em] text-[var(--ink-light-soft)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  {(card.caseStudyId || card.credentialUrl) && (
                    <div className="flex flex-wrap items-center gap-4 font-tech-mono text-[10.5px] uppercase tracking-[0.12em]">
                      {card.caseStudyId && isProjectFeatured(card.caseStudyId) ? (
                        <Link
                          href={getProjectRoute(card.caseStudyId)}
                          className="inline-flex items-center gap-1 rounded-full bg-[var(--btn-primary-bg)] px-3.5 py-1.5 font-semibold text-[var(--btn-primary-ink)] transition-transform hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-mint)]"
                        >
                          <span>Capstone Case Study</span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        </Link>
                      ) : card.caseStudyId ? (
                        <a
                          href={getProjectById(card.caseStudyId).repositoryUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-full bg-[var(--btn-primary-bg)] px-3.5 py-1.5 font-semibold text-[var(--btn-primary-ink)] transition-transform hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-mint)]"
                        >
                          <span>Capstone Repository</span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        </a>
                      ) : null}
                      {card.credentialUrl && (
                        <a
                          href={card.credentialUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[var(--ink-light-soft)] underline-offset-4 transition-colors hover:text-[var(--ink-light)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-mint)]"
                        >
                          <span>Internship Certificate</span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
