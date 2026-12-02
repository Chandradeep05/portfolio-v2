import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, CheckCircle2, Compass, Shield } from "lucide-react";
import {
  ARTH_META,
  ARTH_SCREENSHOT_SLOTS,
  DISCONNECTED_SOURCES,
  PROBLEM_CHALLENGES,
} from "@/data/arth";
import { buildProjectMetadata, getNextShowcaseProject, getProjectById } from "@/data/projects";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { ApertureMedia } from "@/components/motion/ApertureMedia";
import { DualArrowCta } from "@/components/ui/DualArrowCta";
import { ArthScreenshotFrame } from "@/components/case-study/arth/ArthScreenshotFrame";
import { ArthSectionReveal } from "@/components/case-study/arth/ArthSectionReveal";
import { QuantPipelineExplorer } from "@/components/case-study/arth/QuantPipelineExplorer";
import { MemoryArchitectureComparison } from "@/components/case-study/arth/MemoryArchitectureComparison";
import { ProviderRoutingSimulator } from "@/components/case-study/arth/ProviderRoutingSimulator";
import { ArthArchitectureSections } from "@/components/case-study/arth/ArthArchitectureSections";

export const metadata: Metadata = buildProjectMetadata("arth", {
  description:
    "Flagship engineering case study for ARTH: multi-provider equity intelligence, walk-forward XGBoost forecasting with SHAP attributions, memory-bounded RAG, and fail-closed quota governance.",
});

export default function ArthCaseStudyPage() {
  const project = getProjectById("arth");
  const nextProject = getNextShowcaseProject("arth");

  return (
    <main className="min-h-screen bg-[var(--bg-obsidian)] pt-24 pb-20 text-[var(--ink-light)]">
      <div className="mx-auto max-w-[var(--max-width)] px-5 sm:px-8">
        {/* ── Return Breadcrumb & Live Destinations ── */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--hairline-dark)] pb-5">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--hairline-dark-strong)] bg-[#0d1312] px-4 py-2 font-tech-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-light)] transition-colors hover:border-[var(--accent-mint)] hover:text-[var(--accent-mint)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Showcase</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <DualArrowCta label="Open Live ARTH" href={project.liveUrl ?? ARTH_META.liveUrl} variant="mint" external />
            <DualArrowCta label="GitHub Repo" href={project.repositoryUrl} variant="outline-light" external />
          </div>
        </div>

        {/* ── SECTION 01: Hero — Financial Intelligence, Engineered ── */}
        <header className="mt-10">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-tech-mono text-[11px] uppercase tracking-[0.15em]">
            <span className="text-[var(--accent-mint)]">{ARTH_META.statusBadge}</span>
            <span className="text-[var(--ink-muted-dark)]">·</span>
            <span className="text-[var(--accent-gold)]">{ARTH_META.ownership}</span>
          </div>

          <SplitHeading
            text={ARTH_META.title}
            as="h1"
            trigger="mount"
            className="font-display-grotesk mt-3 text-[clamp(2.9rem,6.5vw,5.6rem)] leading-[0.94] font-bold tracking-[-0.04em] text-[var(--ink-light)]"
          />

          <p className="mt-3 max-w-4xl font-editorial-serif text-2xl italic leading-snug text-[var(--accent-mint)] sm:text-4xl">
            {ARTH_META.headline}
          </p>

          <p className="mt-4 max-w-3xl text-base leading-[1.7] text-[var(--ink-light-soft)] sm:text-lg">
            {ARTH_META.supportingCopy}
          </p>

          <p className="mt-2 font-tech-mono text-xs text-[var(--ink-muted-dark)]">
            {ARTH_META.sanskritNote}
          </p>

          {/* Central Engineering Question & Confirmed Settings Strip */}
          <div className="mt-7 grid grid-cols-1 gap-px overflow-hidden rounded-[24px] border border-[var(--hairline-dark-strong)] bg-[var(--hairline-dark)] lg:grid-cols-12">
            <div className="bg-[#0b1211] p-6 sm:p-7 lg:col-span-7">
              <div className="font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-gold)]">
                Central Engineering Question
              </div>
              <p className="font-display-grotesk mt-2 text-lg font-medium leading-snug text-[var(--ink-light)] sm:text-xl">
                {ARTH_META.centralQuestion}
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--hairline-dark)] pt-4">
                {ARTH_META.stackTags.map((tech) => (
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
              <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
                <Shield className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Verified Scope &amp; Production Configuration</span>
              </div>
              <ul className="mt-3 space-y-2.5">
                {ARTH_META.confirmedSettings.map((item) => (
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

        {/* Hero Terminal Frame (ARTH-IMG-01) */}
        <section className="mt-10" aria-label="ARTH Dashboard Terminal preview">
          <ApertureMedia mode="mount" radius="24px">
            <ArthScreenshotFrame slot={ARTH_SCREENSHOT_SLOTS["ARTH-IMG-01"]} priority />
          </ApertureMedia>
        </section>

        {/* ── SECTION 02: The Product and the Problem ── */}
        <ArthSectionReveal className="mt-20">
          <section
            aria-labelledby="problem-heading"
            className="arth-reveal-item rounded-[26px] border border-[var(--hairline-dark-strong)] bg-[#0b1010] p-6 sm:p-8 lg:p-10"
          >
            <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-gold)]">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Section 02 · The Product &amp; The Engineering Problem</span>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h2
                  id="problem-heading"
                  className="font-display-grotesk text-2xl font-semibold tracking-tight text-[var(--ink-light)] sm:text-3xl"
                >
                  Unifying Seven Disconnected Research Disciplines on Free-Tier Infra
                </h2>
                <p className="mt-3 text-sm leading-[1.7] text-[var(--ink-light-soft)] sm:text-[15px]">
                  Retail market portals split prices, financial statements, technicals, news, and AI chat into isolated tabs—while ignoring provider rate limits, overlapping ML target leakage, and 512 MB RAM ceilings.
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {DISCONNECTED_SOURCES.map((src) => (
                    <span
                      key={src}
                      className="rounded-full border border-[var(--hairline-dark)] bg-[#0f1615] px-3 py-1 font-tech-mono text-[10px] text-[var(--ink-light)]"
                    >
                      {src}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
                {PROBLEM_CHALLENGES.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-2xl border border-[var(--hairline-dark)] bg-[#0f1615] p-4 sm:p-5"
                  >
                    <h3 className="font-display-grotesk text-base font-semibold text-[var(--accent-mint)]">
                      {item.label}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--ink-light-soft)] sm:text-sm">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </ArthSectionReveal>

        {/* ── SECTION 03 / CHAPTER 01: Quantitative Intelligence ── */}
        <section aria-labelledby="quant-heading" className="mt-20 space-y-6">
          <div className="border-b border-[var(--hairline-dark)] pb-5">
            <div className="font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
              Chapter 01 · Quantitative Intelligence &amp; Honest Uncertainty
            </div>
            <h2
              id="quant-heading"
              className="font-display-grotesk mt-2 text-2xl font-semibold tracking-tight text-[var(--ink-light)] sm:text-4xl"
            >
              Walk-Forward XGBoost Forecasting &amp; SHAP Attribution
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--ink-light-soft)] sm:text-[15px]">
              Forecasting runs on an expanding-window chronological split with a 5-bar purge gap, forcing low-confidence caps whenever validation R² &lt;= 0—never pretending 5-day equity forecasting is guaranteed.
            </p>
          </div>

          <QuantPipelineExplorer />

          <ArthScreenshotFrame slot={ARTH_SCREENSHOT_SLOTS["ARTH-IMG-03"]} />
        </section>

        {/* ── SECTION 04 / CHAPTER 02: Grounded AI Research ── */}
        <section aria-labelledby="research-heading" className="mt-20 space-y-6">
          <div className="border-b border-[var(--hairline-dark)] pb-5">
            <div className="font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
              Chapter 02 · Grounded AI Research &amp; Memory Bounds
            </div>
            <h2
              id="research-heading"
              className="font-display-grotesk mt-2 text-2xl font-semibold tracking-tight text-[var(--ink-light)] sm:text-4xl"
            >
              Citation-Backed Synthesis Without 512 MB OOMKills
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--ink-light-soft)] sm:text-[15px]">
              Research memos index live snapshots, statements, and news into per-symbol ChromaDB collections before streaming citation-tagged Groq responses—choosing compact 128-dimensional deterministic hashing on <code className="text-[var(--accent-gold)]">main</code> to fit within a 512 MB application budget.
            </p>
          </div>

          <MemoryArchitectureComparison />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <ArthScreenshotFrame
              slot={ARTH_SCREENSHOT_SLOTS["ARTH-IMG-05"]}
              sizes="(max-width: 1024px) 94vw, (max-width: 1280px) 48vw, 620px"
            />
            <ArthScreenshotFrame
              slot={ARTH_SCREENSHOT_SLOTS["ARTH-IMG-11"]}
              sizes="(max-width: 1024px) 94vw, (max-width: 1280px) 48vw, 620px"
            />
          </div>
        </section>

        {/* ── SECTION 05 / CHAPTER 03: Market Intelligence Infrastructure ── */}
        <section aria-labelledby="infra-heading" className="mt-20 space-y-8">
          <div className="border-b border-[var(--hairline-dark)] pb-5">
            <div className="font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
              Chapter 03 · Multi-Provider Market Infrastructure
            </div>
            <h2
              id="infra-heading"
              className="font-display-grotesk mt-2 text-2xl font-semibold tracking-tight text-[var(--ink-light)] sm:text-4xl"
            >
              Capability Routing, Atomic Lua Quotas &amp; Fail-Closed Recovery
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--ink-light-soft)] sm:text-[15px]">
              ARTH orchestrates TwelveData, Finnhub, FMP, NSE, and production-enabled Upstox adapters through quota-aware routing and circuit breakers—surfacing clear availability states when upstream sources change.
            </p>
          </div>

          <ProviderRoutingSimulator />

          {/* Verified Real Captures for Market Workbench & Analytical Panels */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <ArthScreenshotFrame
              slot={ARTH_SCREENSHOT_SLOTS["ARTH-IMG-02"]}
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <ArthScreenshotFrame
              slot={ARTH_SCREENSHOT_SLOTS["ARTH-IMG-04"]}
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </div>
        </section>

        {/* ── SECTIONS 06 & 07: Architecture Constraints + Trust, Workflows & Limitations ── */}
        <ArthSectionReveal className="mt-20">
          <ArthArchitectureSections />
        </ArthSectionReveal>

        {/* ── Closing Links & Next Project Navigation ── */}
        <section className="mt-20 space-y-10 border-t border-[var(--hairline-dark)] pt-12">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-[24px] border border-[var(--hairline-dark-strong)] bg-[#0b1211] p-6 sm:p-8">
            <div>
              <span className="font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
                Inspect Live System or Source
              </span>
              <p className="mt-1.5 text-sm text-[var(--ink-light-soft)] sm:text-base">
                Deployed at <code className="text-[var(--accent-gold)]">arth-five.vercel.app</code> (invite-gated) with full FastAPI &amp; Next.js source on GitHub.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <DualArrowCta label="Open Live ARTH" href={project.liveUrl ?? ARTH_META.liveUrl} variant="mint" external />
              <DualArrowCta label="Source on GitHub" href={project.repositoryUrl} variant="outline-light" external />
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
