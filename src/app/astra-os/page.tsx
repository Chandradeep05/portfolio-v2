import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight, Compass, Cpu, GitCommitHorizontal } from "lucide-react";
import { ASTRA_META, PROBLEM_QUESTIONS } from "@/data/astra-os";
import { buildProjectMetadata, getNextShowcaseProject, getProjectById } from "@/data/projects";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { ApertureMedia } from "@/components/motion/ApertureMedia";
import { DualArrowCta } from "@/components/ui/DualArrowCta";
import { ImageInspectButton } from "@/components/ui/ImageInspectTrigger";
import { AstraSectionReveal } from "@/components/case-study/astra-os/AstraSectionReveal";
import { ArchitectureExplorer } from "@/components/case-study/astra-os/ArchitectureExplorer";
import { CognitiveRagSections } from "@/components/case-study/astra-os/CognitiveRagSections";
import { ExecutionTrustWalkthrough } from "@/components/case-study/astra-os/ExecutionTrustWalkthrough";
import { EngineeringAuditSections } from "@/components/case-study/astra-os/EngineeringAuditSections";

export const metadata: Metadata = buildProjectMetadata("astra-os", {
  description:
    "Engineering case study of ASTRA-OS v0.5.1: a local-first AI assistant runtime built around intent routing, OTPAR orchestration, 4-tier memory, and human-in-the-loop execution boundaries.",
});

export default function AstraOsCaseStudyPage() {
  const project = getProjectById("astra-os");
  const nextProject = getNextShowcaseProject("astra-os");

  return (
    <main className="min-h-screen bg-[var(--bg-obsidian)] pt-24 pb-20 text-[var(--ink-light)]">
      <div className="mx-auto max-w-[var(--max-width)] px-5 sm:px-8">
        {/* ── Return Breadcrumb Bar ── */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--hairline-dark)] pb-5">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--hairline-dark-strong)] bg-[#0d1312] px-4 py-2 font-tech-mono text-[11px] uppercase tracking-[0.14em] text-[var(--ink-light)] transition-colors hover:border-[var(--accent-mint)] hover:text-[var(--accent-mint)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <DualArrowCta
              label="GitHub Repo"
              href={ASTRA_META.repoUrl}
              variant="outline-light"
              external
            />
          </div>
        </div>

        {/* ── SECTION A: Cinematic Hero ── */}
        <header className="mt-10">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-tech-mono text-[11px] uppercase tracking-[0.15em]">
            <span className="inline-flex items-center gap-1.5 text-[var(--accent-mint)]">
              <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
              {ASTRA_META.version}
            </span>
            <span className="text-[var(--ink-muted-dark)]">·</span>
            <span className="inline-flex items-center gap-1.5 text-[var(--accent-gold)]">
              <GitCommitHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              {ASTRA_META.commit} ({ASTRA_META.branch})
            </span>
            <span className="text-[var(--ink-muted-dark)]">·</span>
            <span className="text-[var(--ink-light-soft)]">{ASTRA_META.ownership}</span>
          </div>

          <SplitHeading
            text={ASTRA_META.title}
            as="h1"
            trigger="mount"
            className="font-display-grotesk mt-3 text-[clamp(2.7rem,6.5vw,5.4rem)] leading-[0.94] font-bold tracking-[-0.04em] text-[var(--ink-light)]"
          />

          <p className="mt-3 max-w-4xl font-editorial-serif text-2xl italic leading-snug text-[var(--accent-mint)] sm:text-3xl">
            {ASTRA_META.subtitle}
          </p>

          <p className="mt-4 max-w-3xl text-base leading-[1.7] text-[var(--ink-light-soft)] sm:text-lg">
            {ASTRA_META.supportingLine}
          </p>

          {/* Identity & Core Thesis Callout */}
          <div className="mt-6 rounded-[22px] border border-[var(--hairline-dark-strong)] bg-[#0b1211] p-5 sm:p-6">
            <div className="font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-gold)]">
              Central Engineering Question · {ASTRA_META.classificationLabel}
            </div>
            <p className="font-display-grotesk mt-2 text-lg font-medium leading-snug text-[var(--ink-light)] sm:text-xl">
              {ASTRA_META.coreQuestion}
            </p>
            <div className="mt-4 flex flex-wrap gap-1.5 border-t border-[var(--hairline-dark)] pt-4">
              {ASTRA_META.stackPills.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[var(--hairline-dark)] bg-[#101817] px-2.5 py-1 font-tech-mono text-[10px] uppercase tracking-[0.08em] text-[var(--ink-light)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </header>

        {/* Hero Visual: Original Dashboard.jpeg */}
        <section className="mt-10" aria-label="ASTRA-OS Command Center preview">
          <ApertureMedia mode="mount" radius="28px">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[28px] border border-[var(--hairline-dark-strong)] bg-[#0d1312]">
              <Image
                src={ASTRA_META.heroScreenshot.src}
                alt={ASTRA_META.heroScreenshot.alt}
                fill
                quality={95}
                sizes="(max-width: 1280px) 94vw, 1240px"
                className="bg-[#060908] object-contain"
                priority
              />
            </div>
          </ApertureMedia>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <p className="font-tech-mono text-[11px] leading-relaxed text-[var(--ink-muted-dark)]">
              {ASTRA_META.heroScreenshot.caption}
            </p>
            <ImageInspectButton
              src={ASTRA_META.heroScreenshot.src}
              alt={ASTRA_META.heroScreenshot.alt}
              title="ASTRA-OS Command Center"
            />
          </div>
        </section>

        {/* ── SECTION B: The Engineering Problem ── */}
        <AstraSectionReveal className="mt-16">
          <section
            aria-labelledby="problem-heading"
            className="astra-reveal-item rounded-[26px] border border-[var(--hairline-dark-strong)] bg-[#0b1010] p-6 sm:p-8 lg:p-10"
          >
            <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-gold)]">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              <span>01 / The Engineering Problem · Beyond Text Generation</span>
            </div>

            <div className="mt-3 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h2
                  id="problem-heading"
                  className="font-display-grotesk text-2xl font-semibold tracking-tight text-[var(--ink-light)] sm:text-3xl"
                >
                  Capability Introduces New Failure Modes &amp; Trust Questions
                </h2>
                <p className="mt-3 text-sm leading-[1.7] text-[var(--ink-light-soft)] sm:text-[15px]">
                  A conversational assistant only generates text. A useful runtime needs persistent context, grounded retrieval, file tools, automation, and the ability to act—turning every step into a question of latency, isolation, and explicit permission.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
                {PROBLEM_QUESTIONS.map((item) => (
                  <div
                    key={item.index}
                    className={`rounded-2xl border border-[var(--hairline-dark)] bg-[#0f1615] p-4 ${
                      item.index === "05" ? "sm:col-span-2" : ""
                    }`}
                  >
                    <div className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-mint)]">
                      Question {item.index}
                    </div>
                    <h3 className="font-display-grotesk mt-1 text-base font-semibold text-[var(--ink-light)]">
                      {item.question}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-light-soft)]">
                      {item.whyItMatters}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </AstraSectionReveal>

        {/* ── SECTIONS C & D: Interactive System Architecture + Intent Routing ── */}
        <section className="mt-16" aria-label="Interactive system architecture and intent routing">
          <ArchitectureExplorer />
        </section>

        {/* ── SECTIONS E & F: OTPAR Agent + 4-Tier Memory & RAG ── */}
        <AstraSectionReveal className="mt-16">
          <CognitiveRagSections />
        </AstraSectionReveal>

        {/* ── SECTION G: Flagship Interactive Controlled Execution & Trust Boundaries ── */}
        <section className="mt-16" aria-label="Controlled execution and trust boundaries">
          <ExecutionTrustWalkthrough />
        </section>

        {/* ── SECTIONS H, I, J, K & Capture Inventory ── */}
        <AstraSectionReveal className="mt-16">
          <EngineeringAuditSections />
        </AstraSectionReveal>

        {/* ── SECTION L: Closing Lesson & Navigation ── */}
        <section
          aria-labelledby="closing-heading"
          className="mt-20 space-y-10 border-t border-[var(--hairline-dark)] pt-12"
        >
          <div className="rounded-[26px] border border-[var(--hairline-dark-strong)] bg-[#0b1211] p-7 sm:p-10">
            <span className="font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
              11 / Engineering Takeaway
            </span>
            <h2 id="closing-heading" className="sr-only">
              Engineering Takeaway
            </h2>
            <blockquote className="font-editorial-serif mt-3 text-2xl italic leading-snug text-[var(--ink-light)] sm:text-4xl">
              &ldquo;{ASTRA_META.closingLesson}&rdquo;
            </blockquote>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <DualArrowCta
                label="View ASTRA-OS on GitHub"
                href={project.repositoryUrl}
                variant="mint"
                external
              />
              <DualArrowCta
                label="Back to Projects"
                href="/#projects"
                variant="outline-light"
              />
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
