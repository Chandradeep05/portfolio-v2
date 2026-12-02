import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, CheckCircle2, Globe } from "lucide-react";
import { INNOVAHUB_MEDIA_SLOTS, INNOVAHUB_META } from "@/data/innovahub";
import { buildProjectMetadata, getNextShowcaseProject, getProjectById } from "@/data/projects";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { ApertureMedia } from "@/components/motion/ApertureMedia";
import { DualArrowCta } from "@/components/ui/DualArrowCta";
import { IhScreenshotFrame } from "@/components/case-study/innovahub/IhScreenshotFrame";
import { IhSectionReveal } from "@/components/case-study/innovahub/IhSectionReveal";
import { InnovaHubSections } from "@/components/case-study/innovahub/InnovaHubSections";

export const metadata: Metadata = buildProjectMetadata("innovahub", {
  title: "InnovaHub — Community Portal & DocEngine PDF Automation | Portfolio",
  description:
    "Solo-built full-stack Express 5, React 19, Three.js, and 19-table Supabase platform pairing a 3D glassmorphic portal with DocEngine (coordinate-mapped pdf-lib renderer, Brevo REST backoff, and archiver ZIP export).",
  openGraphTitle: "InnovaHub — Community Portal & DocEngine PDF Automation",
});

export default function InnovaHubCaseStudyPage() {
  const project = getProjectById("innovahub");
  const nextProject = getNextShowcaseProject("innovahub");

  return (
    <main className="min-h-screen bg-[var(--bg-obsidian)] pt-24 pb-20 text-[var(--ink-light)]">
      <div className="mx-auto max-w-[var(--max-width)] px-5 sm:px-8">
        {/* ── Return Breadcrumb & Repository / Live Links ── */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--hairline-dark)] pb-5">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--hairline-dark-strong)] bg-[#0d1312] px-4 py-2 font-tech-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-light)] transition-colors hover:border-[var(--accent-mint)] hover:text-[var(--accent-mint)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Showcase</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <DualArrowCta label="Live Frontend Demo" href={project.liveUrl} variant="mint" external />
            )}
            <DualArrowCta label="GitHub Repo" href={project.repositoryUrl} variant="outline-light" external />
          </div>
        </div>

        {/* ── SECTION 01: HERO ── */}
        <header className="mt-10">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-tech-mono text-[11px] uppercase tracking-[0.15em]">
            <span className="inline-flex items-center gap-1.5 text-[var(--accent-mint)]">
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              {INNOVAHUB_META.eyebrow}
            </span>
            <span className="text-[var(--ink-muted-dark)]">·</span>
            <span className="text-[var(--accent-gold)]">{INNOVAHUB_META.commitBaseline}</span>
          </div>

          <SplitHeading
            text={INNOVAHUB_META.title}
            as="h1"
            trigger="mount"
            className="font-display-grotesk mt-3 text-[clamp(2.75rem,6.5vw,5.5rem)] leading-[0.94] font-bold tracking-[-0.04em] text-[var(--ink-light)]"
          />

          <p className="mt-3 max-w-4xl font-editorial-serif text-2xl italic leading-snug text-[var(--accent-mint)] sm:text-3xl">
            {INNOVAHUB_META.subtitle}
          </p>

          <p className="mt-4 max-w-3xl text-base leading-[1.7] text-[var(--ink-light-soft)] sm:text-lg">
            {INNOVAHUB_META.oneLiner}
          </p>

          {/* Thesis + Metrics Grid */}
          <div className="mt-7 grid grid-cols-1 gap-px overflow-hidden rounded-[24px] border border-[var(--hairline-dark-strong)] bg-[var(--hairline-dark)] lg:grid-cols-12">
            <div className="bg-[#0b1211] p-6 sm:p-7 lg:col-span-7">
              <div className="font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-gold)]">
                Core Architectural Thesis
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-light-soft)]">
                {INNOVAHUB_META.heroThesis}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--hairline-dark)] pt-4">
                {INNOVAHUB_META.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[var(--hairline-dark)] bg-[#101817] px-2.5 py-1 font-tech-mono text-[10px] uppercase tracking-[0.08em] text-[var(--ink-light)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-px bg-[var(--hairline-dark)] lg:col-span-5">
              {INNOVAHUB_META.heroMetrics.map((metric) => (
                <div key={metric.label} className="flex flex-col justify-between bg-[#090e0d] p-4 sm:p-5">
                  <span className="font-tech-mono text-[9px] uppercase tracking-[0.14em] text-[var(--accent-mint)]">
                    {metric.label}
                  </span>
                  <div className="font-display-grotesk mt-2 text-2xl font-bold tracking-tight text-[var(--ink-light)]">
                    {metric.value}
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-[var(--ink-light-soft)]">
                    {metric.note}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 rounded-2xl border border-[var(--hairline-dark)] bg-[#0b1010] px-5 py-3.5 text-xs text-[var(--ink-light-soft)]">
            {[
              "18/18 solo commits on Chandradeep05/InnovaHub",
              "y = height - field.y pdf-lib coordinate mapping",
              "p-limit(5) + 10-min stale-lock recovery",
              "NAT-safe 60 req/15m IP lookup limiter",
            ].map((pillar) => (
              <div key={pillar} className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[var(--accent-mint)]" aria-hidden="true" />
                <span>{pillar}</span>
              </div>
            ))}
          </div>
        </header>

        {/* Hero Visual Centerpiece: Verified IH-EXIST-01 */}
        <section className="mt-10" aria-label="InnovaHub landing showcase capture">
          <ApertureMedia mode="mount" radius="24px">
            <IhScreenshotFrame slot={INNOVAHUB_MEDIA_SLOTS["IH-EXIST-01"]} priority />
          </ApertureMedia>
        </section>

        {/* ── SECTIONS 02–10 ── */}
        <IhSectionReveal className="mt-20">
          <InnovaHubSections />
        </IhSectionReveal>

        {/* ── Closing Links & Next Case Study ── */}
        <section className="mt-20 space-y-10 border-t border-[var(--hairline-dark)] pt-12">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-[24px] border border-[var(--hairline-dark-strong)] bg-[#0b1211] p-6 sm:p-8">
            <div className="max-w-2xl">
              <span className="font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
                Explore Source &amp; Live Frontend
              </span>
              <p className="mt-1.5 text-sm text-[var(--ink-light-soft)] sm:text-base">
                CommonJS Express 5 API, 19 Supabase SQL tables, React 19 + Three.js frontend, and DocEngine modules on GitHub alongside the live Vercel SPA.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {project.liveUrl && (
                <DualArrowCta label="Open Live Demo" href={project.liveUrl} variant="mint" external />
              )}
              <DualArrowCta label="View on GitHub" href={project.repositoryUrl} variant="outline-light" external />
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
