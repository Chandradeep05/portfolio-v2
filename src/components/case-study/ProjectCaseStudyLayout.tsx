import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Layers, AlertTriangle, CheckCircle2 } from "lucide-react";
import type { ProjectEntry } from "@/data/types";
import { getNextShowcaseProject } from "@/data/projects";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { ApertureMedia } from "@/components/motion/ApertureMedia";
import { DualArrowCta } from "@/components/ui/DualArrowCta";
import { ImageInspectButton } from "@/components/ui/ImageInspectTrigger";
import { CircuitBreakerExplorer } from "./CircuitBreakerExplorer";

interface ProjectCaseStudyLayoutProps {
  project: ProjectEntry;
}

export function ProjectCaseStudyLayout({ project }: ProjectCaseStudyLayoutProps) {
  const nextProject = getNextShowcaseProject(project.id);

  const cover = project.screenshots[0];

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
            <span>Back to Showcase</span>
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <DualArrowCta label="Live App" href={project.liveUrl} variant="mint" external />
            )}
            <DualArrowCta label="GitHub Repo" href={project.repositoryUrl} variant="outline-light" external />
          </div>
        </div>

        {/* ── Case Study Hero ── */}
        <header className="mt-10">
          <div className="flex flex-wrap items-center gap-3 font-tech-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent-gold)]">
            <span>Journey 0{project.journeyOrder}</span>
            <span>·</span>
            <span>{project.year}</span>
            <span>·</span>
            <span className="text-[var(--accent-mint)]">{project.status}</span>
          </div>

          <SplitHeading
            text={project.displayName}
            as="h1"
            trigger="mount"
            className="font-display-grotesk mt-3 text-[clamp(2.6rem,6vw,5.25rem)] leading-[0.95] font-bold tracking-[-0.04em] text-[var(--ink-light)]"
          />

          <p className="mt-3 font-editorial-serif text-2xl italic text-[var(--accent-mint)] sm:text-3xl">
            {project.subtitle}
          </p>

          <p className="mt-5 max-w-3xl text-base leading-[1.7] text-[var(--ink-light-soft)] sm:text-lg">
            {project.summary}
          </p>
        </header>

        {/* ── Cover Visual ── */}
        {cover && (
          <div className="mt-10">
            <ApertureMedia mode="mount" radius="28px">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[28px] border border-[var(--hairline-dark-strong)] bg-[#0d1312]">
                {!cover.isPlaceholder ? (
                  <Image
                    src={cover.src}
                    alt={cover.alt}
                    fill
                    unoptimized={cover.src.endsWith(".svg")}
                    quality={95}
                    sizes="(max-width: 1280px) 94vw, 1240px"
                    className="bg-[#060908] object-contain"
                    priority
                  />
                ) : (
                  <div className="flex h-full flex-col items-center justify-center p-8 text-center">
                    <span className="font-tech-mono text-xs uppercase tracking-[0.16em] text-[var(--accent-mint)]">
                      Visual Preview Unavailable · {project.title}
                    </span>
                    <p className="mt-2 max-w-lg text-sm text-[var(--ink-light-soft)]">
                      {cover.caption}
                    </p>
                  </div>
                )}
              </div>
            </ApertureMedia>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <p className="font-tech-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted-dark)]">
                {cover.caption}
              </p>
              {!cover.isPlaceholder && (
                <ImageInspectButton
                  src={cover.src}
                  alt={cover.alt}
                  title={`${project.title} Overview`}
                />
              )}
            </div>
          </div>
        )}

        {/* ── Metadata & Stack Grid ── */}
        <section className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-[22px] border border-[var(--hairline-dark)] bg-[var(--hairline-dark)] md:grid-cols-2">
          <div className="bg-[#0b1010] p-6 sm:p-8">
            <span className="font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-gold)]">
              Problem &amp; Constraints
            </span>
            <p className="mt-3 text-sm leading-[1.7] text-[var(--ink-light-soft)] sm:text-[15px]">
              {project.problemStatement}
            </p>
          </div>
          <div className="bg-[#0b1010] p-6 sm:p-8">
            <span className="font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
              System Architecture
            </span>
            <p className="mt-3 text-sm leading-[1.7] text-[var(--ink-light-soft)] sm:text-[15px]">
              {project.architectureOverview}
            </p>
          </div>
        </section>

        {/* ── Architecture Node Breakdown (if authored) ── */}
        {project.architectureNodes.length > 0 && (
          <section className="mt-14">
            <div className="flex items-center gap-2 font-tech-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted-dark)]">
              <Layers className="h-3.5 w-3.5 text-[var(--accent-mint)]" aria-hidden="true" />
              <span>Layered System Topology</span>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {project.architectureNodes.map((node, idx) => (
                <div
                  key={node.id}
                  className={`flex flex-col justify-between rounded-2xl border border-[var(--hairline-dark)] bg-[#0d1312] p-4 ${
                    idx === project.architectureNodes.length - 1 &&
                    project.architectureNodes.length % 2 === 1
                      ? "sm:col-span-2 lg:col-span-1"
                      : ""
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between font-tech-mono text-[10px] text-[var(--accent-gold)]">
                      <span>0{idx + 1}</span>
                      <span>{node.layer}</span>
                    </div>
                    <h3 className="font-display-grotesk mt-2 text-base font-semibold text-[var(--ink-light)]">
                      {node.label}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--ink-light-soft)]">
                      {node.detail}
                    </p>
                  </div>
                  {node.metric && (
                    <div className="mt-4 border-t border-[var(--hairline-dark)] pt-2.5 font-tech-mono text-[10px] uppercase tracking-[0.1em] text-[var(--accent-mint)]">
                      {node.metric}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── Project-Specific Interactive Module ── */}
        {project.slug === "arth" && (
          <section className="mt-14">
            <CircuitBreakerExplorer />
          </section>
        )}

        {/* ── Verified Features & Challenges ── */}
        <section className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-[22px] border border-[var(--hairline-dark)] bg-[#0d1312] p-6 sm:p-8 lg:col-span-6">
            <div className="flex items-center gap-2 font-tech-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Verified Capabilities</span>
            </div>
            <ul className="mt-4 space-y-3">
              {project.features.map((feat) => (
                <li key={feat} className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink-light-soft)]">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent-mint)]" aria-hidden="true" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[22px] border border-[var(--hairline-dark)] bg-[#0d1312] p-6 sm:p-8 lg:col-span-6">
            <div className="flex items-center gap-2 font-tech-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent-amber)]">
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              <span>Engineering Challenges &amp; Stack</span>
            </div>
            {project.challenges.length > 0 ? (
              <ul className="mt-4 space-y-3">
                {project.challenges.map((ch) => (
                  <li key={ch} className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink-light-soft)]">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent-amber)]" aria-hidden="true" />
                    <span>{ch}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-4 text-sm text-[var(--ink-muted-dark)]">
                Architecture overview and trade-off notes are summarized above.
              </p>
            )}

            <div className="mt-6 flex flex-wrap gap-1.5 border-t border-[var(--hairline-dark)] pt-5">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-[var(--hairline-dark)] bg-[#131b19] px-2.5 py-1 font-tech-mono text-[10px] uppercase tracking-[0.08em] text-[var(--ink-light)]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ── Engineering Decisions & Trade-offs ── */}
        {project.decisions.length > 0 && (
          <section className="mt-14">
            <span className="font-tech-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted-dark)]">
              Key Technical Decisions &amp; Trade-offs
            </span>
            <div className="mt-4 space-y-4">
              {project.decisions.map((item) => (
                <div
                  key={item.title}
                  className="grid grid-cols-1 gap-6 rounded-[22px] border border-[var(--hairline-dark)] bg-[#0d1312] p-6 sm:p-7 lg:grid-cols-12"
                >
                  <div className="lg:col-span-4">
                    <h3 className="font-display-grotesk text-lg font-semibold text-[var(--ink-light)]">
                      {item.title}
                    </h3>
                  </div>
                  <div className="lg:col-span-4">
                    <div className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-mint)]">
                      Decision
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-light-soft)]">
                      {item.decision}
                    </p>
                  </div>
                  <div className="lg:col-span-4">
                    <div className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                      Trade-off
                    </div>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-light-soft)]">
                      {item.tradeoff}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── Secondary Screenshot Gallery ── */}
        {project.screenshots.length > 1 && (
          <section className="mt-14">
            <span className="font-tech-mono text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted-dark)]">
              Interface Captures
            </span>
            <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
              {project.screenshots.slice(1).map((shot) => (
                <div
                  key={shot.src}
                  className="overflow-hidden rounded-[22px] border border-[var(--hairline-dark)] bg-[#0d1312]"
                >
                  <div className="relative aspect-[16/10] w-full">
                    <Image
                      src={shot.src}
                      alt={shot.alt}
                      fill
                      unoptimized={shot.src.endsWith(".svg")}
                      quality={95}
                      sizes="(max-width: 768px) 94vw, (max-width: 1280px) 48vw, 620px"
                      className="bg-[#060908] object-contain"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--hairline-dark)] px-4 py-3 font-tech-mono text-[11px] text-[var(--ink-light-soft)]">
                    <span className="min-w-0 flex-1">{shot.caption}</span>
                    {!shot.isPlaceholder && (
                      <ImageInspectButton
                        src={shot.src}
                        alt={shot.alt}
                        title={shot.caption}
                      />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── Next Project Curtain Navigation ── */}
        <section className="mt-20 border-t border-[var(--hairline-dark)] pt-12">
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
