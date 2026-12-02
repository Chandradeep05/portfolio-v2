import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, CheckCircle2, Database } from "lucide-react";
import { FLYRANK_META } from "@/data/flyrank";
import { buildProjectMetadata, getNextShowcaseProject, getProjectById } from "@/data/projects";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { ApertureMedia } from "@/components/motion/ApertureMedia";
import { DualArrowCta } from "@/components/ui/DualArrowCta";
import { HeroBillingArchitectureSvg } from "@/components/case-study/flyrank/FlyRankArchitectureDiagrams";
import { FlyRankSectionReveal } from "@/components/case-study/flyrank/FlyRankSectionReveal";
import { FlyRankSections } from "@/components/case-study/flyrank/FlyRankSections";

export const metadata: Metadata = buildProjectMetadata("flyrank", {
  title: "FlyRank — Usage Metering & Billing Engine | Portfolio",
  description:
    "Backend engineering case study for FlyRank Usage Metering & Billing Engine: SHA-256 request idempotency, row-locked quota enforcement, integer microdollar accounting, Stripe test-mode webhooks, and ledger reconciliation.",
});

export default function FlyRankCaseStudyPage() {
  const project = getProjectById("flyrank");
  const nextProject = getNextShowcaseProject("flyrank");

  return (
    <main className="min-h-screen bg-[var(--bg-obsidian)] pt-24 pb-20 text-[var(--ink-light)]">
      <div className="mx-auto max-w-[var(--max-width)] px-5 sm:px-8">
        {/* ── Return Breadcrumb & Repository CTA ── */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--hairline-dark)] pb-5">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--hairline-dark-strong)] bg-[#0d1312] px-4 py-2 font-tech-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-light)] transition-colors hover:border-[var(--accent-mint)] hover:text-[var(--accent-mint)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Showcase</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <DualArrowCta label="GitHub Repo" href={project.repositoryUrl} variant="mint" external />
            <DualArrowCta label="Inspect Architecture" href="#architecture" variant="outline-light" />
          </div>
        </div>

        {/* ── SECTION 01: HERO ── */}
        <header className="mt-10">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-tech-mono text-[11px] uppercase tracking-[0.15em]">
            <span className="inline-flex items-center gap-1.5 text-[var(--accent-mint)]">
              <Database className="h-3.5 w-3.5" aria-hidden="true" />
              {FLYRANK_META.eyebrow}
            </span>
            <span className="text-[var(--ink-muted-dark)]">·</span>
            <span className="text-[var(--accent-gold)]">{FLYRANK_META.commitRange}</span>
          </div>

          <SplitHeading
            text={FLYRANK_META.title}
            as="h1"
            trigger="mount"
            className="font-display-grotesk mt-3 text-[clamp(2.75rem,6.5vw,5.5rem)] leading-[0.94] font-bold tracking-[-0.04em] text-[var(--ink-light)]"
          />

          <p className="mt-3 max-w-4xl font-editorial-serif text-2xl italic leading-snug text-[var(--accent-mint)] sm:text-4xl">
            {FLYRANK_META.subtitle} — {FLYRANK_META.tagline}
          </p>

          <p className="mt-4 max-w-3xl text-base leading-[1.7] text-[var(--ink-light-soft)] sm:text-lg">
            {FLYRANK_META.hook}
          </p>

          {/* Thesis + Metrics Grid */}
          <div className="mt-7 grid grid-cols-1 gap-px overflow-hidden rounded-[24px] border border-[var(--hairline-dark-strong)] bg-[var(--hairline-dark)] lg:grid-cols-12">
            <div className="bg-[#0b1211] p-6 sm:p-7 lg:col-span-7">
              <div className="font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-gold)]">
                Core Engineering Question
              </div>
              <p className="font-display-grotesk mt-2 text-lg font-medium leading-snug text-[var(--ink-light)] sm:text-xl">
                {FLYRANK_META.centralQuestion}
              </p>

              <p className="mt-3 border-l border-[var(--hairline-dark-strong)] pl-3 text-xs leading-relaxed text-[var(--ink-muted-dark)]">
                {FLYRANK_META.internshipNote}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--hairline-dark)] pt-4">
                {FLYRANK_META.stack.map((tech) => (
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
              {FLYRANK_META.heroMetrics.map((metric) => (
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

          {/* Ground-Truth Invariants Bar */}
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 rounded-2xl border border-[var(--hairline-dark)] bg-[#0b1010] px-5 py-3.5 text-xs text-[var(--ink-light-soft)]">
            {[
              "Append-only usage_events ledger",
              "SHA-256 idempotency (200 replay / 409 conflict)",
              "Integer microdollars ($1 = 1,000,000 µ$)",
              "HMAC-SHA256 Stripe webhook dedup",
            ].map((pillar) => (
              <div key={pillar} className="flex items-center gap-2">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[var(--accent-mint)]" aria-hidden="true" />
                <span>{pillar}</span>
              </div>
            ))}
          </div>
        </header>

        {/* Hero Visual Centerpiece */}
        <section className="mt-10" aria-label="FlyRank dual-plane architecture topology">
          <ApertureMedia mode="mount" radius="24px">
            <HeroBillingArchitectureSvg />
          </ApertureMedia>
        </section>

        {/* ── SECTIONS 02–12 ── */}
        <FlyRankSectionReveal className="mt-20">
          <FlyRankSections />
        </FlyRankSectionReveal>

        {/* ── Closing Links & Next Case Study ── */}
        <section className="mt-20 space-y-10 border-t border-[var(--hairline-dark)] pt-12">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-[24px] border border-[var(--hairline-dark-strong)] bg-[#0b1211] p-6 sm:p-8">
            <div className="max-w-2xl">
              <span className="font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
                Inspect Source, Tests &amp; Alembic Schema
              </span>
              <p className="mt-1.5 text-sm text-[var(--ink-light-soft)] sm:text-base">
                Full FastAPI routers, domain services, SQLAlchemy models, 43 pytest tests, and clean stranger-run verification script on GitHub.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <DualArrowCta label="View on GitHub" href={project.repositoryUrl} variant="mint" external />
              <DualArrowCta label="All Selected Work" href="/#projects" variant="outline-light" />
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
