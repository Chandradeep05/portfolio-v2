import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, CheckCircle2, ClipboardCheck } from "lucide-react";
import { IM_MEDIA_SLOTS, IM_META } from "@/data/instant-mechanic";
import { buildProjectMetadata, getNextShowcaseProject, getProjectById } from "@/data/projects";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { ApertureMedia } from "@/components/motion/ApertureMedia";
import { DualArrowCta } from "@/components/ui/DualArrowCta";
import { ImSectionReveal } from "@/components/case-study/instant-mechanic/ImSectionReveal";
import { ImScreenshotFrame } from "@/components/case-study/instant-mechanic/ImScreenshotFrame";
import { InstantMechanicSections } from "@/components/case-study/instant-mechanic/InstantMechanicSections";

export const metadata: Metadata = buildProjectMetadata("instant-mechanic", {
  description:
    "Full-stack roadside assistance dispatch cockpit engineered as a technical evaluation with Django, DRF, Channels, PostgreSQL state invariants, and React/TypeScript.",
});

export default function InstantMechanicCaseStudyPage() {
  const project = getProjectById("instant-mechanic");
  const nextProject = getNextShowcaseProject("instant-mechanic");

  return (
    <main className="min-h-screen bg-[var(--bg-obsidian)] pt-24 pb-20 text-[var(--ink-light)]">
      <div className="mx-auto max-w-[var(--max-width)] px-5 sm:px-8">
        {/* ── Return Breadcrumb & Links ── */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--hairline-dark)] pb-5">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--hairline-dark-strong)] bg-[#0d1312] px-4 py-2 font-tech-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-light)] transition-colors hover:border-[var(--accent-mint)] hover:text-[var(--accent-mint)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Showcase</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <DualArrowCta label="Live Demo" href={project.liveUrl ?? IM_META.liveDemoUrl} variant="mint" external />
            <DualArrowCta label="GitHub Repo" href={project.repositoryUrl} variant="outline-light" external />
          </div>
        </div>

        {/* ── SECTION 1: Hero & Product Summary ── */}
        <header className="mt-10">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-tech-mono text-[11px] uppercase tracking-[0.15em]">
            <span className="inline-flex items-center gap-1.5 text-[var(--accent-mint)]">
              <ClipboardCheck className="h-3.5 w-3.5" aria-hidden="true" />
              Company-Assigned Technical Evaluation
            </span>
            <span className="text-[var(--ink-muted-dark)]">·</span>
            <span className="text-[var(--accent-gold)]">Backend-Focused Full-Stack Implementation</span>
          </div>

          <SplitHeading
            text={IM_META.title}
            as="h1"
            trigger="mount"
            className="font-display-grotesk mt-3 text-[clamp(2.5rem,6vw,5.25rem)] leading-[0.95] font-bold tracking-[-0.04em] text-[var(--ink-light)]"
          />

          <p className="mt-3 max-w-4xl font-editorial-serif text-2xl italic leading-snug text-[var(--accent-mint)] sm:text-3xl">
            {IM_META.subtitle}
          </p>

          <p className="mt-4 max-w-3xl text-base leading-[1.7] text-[var(--ink-light-soft)] sm:text-lg">
            {IM_META.description}
          </p>

          {/* Attribution & Stack Callout */}
          <div className="mt-7 grid grid-cols-1 gap-px overflow-hidden rounded-[24px] border border-[var(--hairline-dark-strong)] bg-[var(--hairline-dark)] lg:grid-cols-12">
            <div className="bg-[#0b1211] p-6 sm:p-7 lg:col-span-7">
              <div className="font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-gold)]">
                Evaluation Attribution &amp; Stack
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-light-soft)]">
                {IM_META.attributionNote}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--hairline-dark)] pt-4">
                {IM_META.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[var(--hairline-dark)] bg-[#101817] px-2.5 py-1 font-tech-mono text-[10px] uppercase tracking-[0.08em] text-[var(--ink-light)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-[#0b1010] p-6 sm:p-7 lg:col-span-5">
              <div className="font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
                Project Framing
              </div>
              <ul className="mt-3 space-y-2.5">
                {IM_META.evaluationContext.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--ink-light-soft)] sm:text-sm"
                  >
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-mint)]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </header>

        {/* Hero Visual: IM-IMG-01 */}
        <section className="mt-10" aria-label="Instant Mechanic Overview Cockpit preview">
          <ApertureMedia mode="mount" radius="24px">
            <ImScreenshotFrame slot={IM_MEDIA_SLOTS["IM-IMG-01"]} priority />
          </ApertureMedia>
        </section>

        {/* ── SECTIONS 2–10 ── */}
        <ImSectionReveal className="mt-20">
          <InstantMechanicSections />
        </ImSectionReveal>

        {/* ── Closing Links & Next Project Navigation ── */}
        <section className="mt-20 space-y-10 border-t border-[var(--hairline-dark)] pt-12">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-[24px] border border-[var(--hairline-dark-strong)] bg-[#0b1211] p-6 sm:p-8">
            <div>
              <span className="font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
                Explore Source or Live Evaluation App
              </span>
              <p className="mt-1.5 text-sm text-[var(--ink-light-soft)] sm:text-base">
                Synthetic seeded deployment on Vercel &amp; Render alongside full Django + React source on GitHub.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <DualArrowCta label="Open Live Demo" href={project.liveUrl ?? IM_META.liveDemoUrl} variant="mint" external />
              <DualArrowCta label="GitHub Repo" href={project.repositoryUrl} variant="outline-light" external />
            </div>
          </div>

          <Link
            href={nextProject.route}
            className="group flex flex-col justify-between gap-4 rounded-[28px] border border-[var(--hairline-dark-strong)] bg-[var(--bg-paper)] p-7 text-[var(--ink-dark)] transition-transform duration-500 ease-[var(--ease-master)] hover:-translate-y-1 sm:flex-row sm:items-center sm:p-10"
          >
            <div>
              <span className="font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted-light)]">
                Next Case Study
              </span>
              <div className="font-display-grotesk mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">
                {nextProject.displayName}
              </div>
              <p className="mt-1 font-editorial-serif text-xl italic text-[var(--accent-mint-deep)]">
                {nextProject.subtitle}
              </p>
            </div>
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[var(--ink-dark)] text-[var(--bg-paper)] transition-transform duration-300 group-hover:translate-x-1">
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </span>
          </Link>
        </section>
      </div>
    </main>
  );
}
