import React from "react";
import { Compass, Cpu, Layers, ShieldCheck } from "lucide-react";
import {
  ARCHITECTURE_LAYERS,
  ARTH_SCOPE_AND_DIRECTION,
  ARTH_SCREENSHOT_SLOTS,
  INFRASTRUCTURE_TRADEOFFS,
  TRUST_PRINCIPLES,
} from "@/data/arth";
import { ArthScreenshotFrame } from "./ArthScreenshotFrame";

/**
 * Chapter 04 (Engineering Under Constraints) & Chapter 05 (Trust, Access, Workflows & Current Scope).
 * Server component pairing clear layered topology with mature public scope & direction.
 */
export function ArthArchitectureSections() {
  const workspaceSlots = [
    ARTH_SCREENSHOT_SLOTS["ARTH-IMG-06"],
    ARTH_SCREENSHOT_SLOTS["ARTH-IMG-07"],
    ARTH_SCREENSHOT_SLOTS["ARTH-IMG-12"],
    ARTH_SCREENSHOT_SLOTS["ARTH-IMG-08"],
    ARTH_SCREENSHOT_SLOTS["ARTH-IMG-13"],
    ARTH_SCREENSHOT_SLOTS["ARTH-IMG-09"],
  ];
  const mobileSlot = ARTH_SCREENSHOT_SLOTS["ARTH-IMG-10"];

  return (
    <div className="space-y-20">
      {/* ── SECTION 06 / CHAPTER 04: Engineering Under Constraints ── */}
      <section aria-labelledby="constraints-heading" className="arth-reveal-item space-y-8">
        <div className="border-b border-[var(--hairline-dark)] pb-5">
          <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
            <Layers className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Chapter 04 · Engineering Under 512 MB &amp; Free-Tier Constraints</span>
          </div>
          <h2
            id="constraints-heading"
            className="font-display-grotesk mt-2 text-2xl font-semibold tracking-tight text-[var(--ink-light)] sm:text-4xl"
          >
            Six-Layer System Topology &amp; Bounded Cloud Architecture
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--ink-light-soft)] sm:text-[15px]">
            ARTH runs across Vercel, Render (512 MB RAM), Supabase PostgreSQL, Upstash Redis, Groq inference, and stateless GitHub Actions crons. Separating client views, data orchestration, analytics, persistence, and background scheduling keeps resource footprints predictable.
          </p>
        </div>

        {/* 6 Clear Architectural Layers */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {ARCHITECTURE_LAYERS.map((layer) => (
            <div
              key={layer.number}
              className="flex flex-col justify-between rounded-[22px] border border-[var(--hairline-dark-strong)] bg-[#0b1010] p-5 sm:p-6"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 font-tech-mono text-[10px] uppercase tracking-[0.15em]">
                  <span className="text-[var(--accent-gold)]">Layer {layer.number}</span>
                  <span className="text-[var(--accent-mint)]">{layer.boundary}</span>
                </div>
                <h3 className="font-display-grotesk mt-2 text-lg font-semibold text-[var(--ink-light)]">
                  {layer.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--ink-light-soft)] sm:text-sm">
                  {layer.responsibility}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {layer.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-[var(--hairline-dark)] bg-[#101716] px-2 py-0.5 font-tech-mono text-[10px] text-[var(--ink-light)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 border-t border-[var(--hairline-dark)] pt-3 font-tech-mono text-[10px] leading-relaxed text-[var(--ink-muted-dark)]">
                Design Priority: {layer.constraintNote}
              </div>
            </div>
          ))}
        </div>

        {/* 512 MB Infrastructure Trade-off Register */}
        <div className="rounded-[24px] border border-[var(--hairline-dark-strong)] bg-[#0b1010] p-6 sm:p-8">
          <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-gold)]">
            <Cpu className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>512 MB Deployment Discipline · Architectural Trade-Offs</span>
          </div>

          <div className="mt-5 divide-y divide-[var(--hairline-dark)]">
            {INFRASTRUCTURE_TRADEOFFS.map((row) => (
              <div
                key={row.decision}
                className="grid grid-cols-1 gap-4 py-4 first:pt-0 last:pb-0 lg:grid-cols-12"
              >
                <div className="font-display-grotesk text-base font-semibold text-[var(--ink-light)] lg:col-span-4">
                  {row.decision}
                </div>
                <div className="text-xs leading-relaxed text-[var(--accent-mint)] sm:text-sm lg:col-span-4">
                  {row.constraint}
                </div>
                <div className="text-xs leading-relaxed text-[var(--ink-light-soft)] sm:text-sm lg:col-span-4">
                  {row.tradeoff}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 07 / CHAPTER 05: Trust, Access, User Workflows & Current Scope ── */}
      <section aria-labelledby="trust-heading" className="arth-reveal-item space-y-8">
        <div className="border-b border-[var(--hairline-dark)] pb-5">
          <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Chapter 05 · Trust, Access Governance &amp; User Workflows</span>
          </div>
          <h2
            id="trust-heading"
            className="font-display-grotesk mt-2 text-2xl font-semibold tracking-tight text-[var(--ink-light)] sm:text-4xl"
          >
            Separating Identity, Access, Quotas, Provenance &amp; Uncertainty
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--ink-light-soft)] sm:text-[15px]">
            ARTH avoids collapsing platform reliability into vague assurances. Authentication, invite-controlled onboarding, quota protection, persistent user workflows, and forecast uncertainty each occupy distinct layers of the architecture.
          </p>
        </div>

        {/* Distinct Trust Planes */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {TRUST_PRINCIPLES.map((layer) => (
            <div
              key={layer.id}
              className={`flex flex-col justify-between rounded-[22px] border border-[var(--hairline-dark)] bg-[#0b1010] p-5 sm:p-6 ${
                layer.id === "uncertainty" ? "md:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <div>
                <div className="font-tech-mono text-[10px] uppercase tracking-[0.15em] text-[var(--accent-gold)]">
                  {layer.category}
                </div>
                <h3 className="font-display-grotesk mt-1.5 text-lg font-semibold text-[var(--ink-light)]">
                  {layer.title}
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink-light-soft)] sm:text-sm">
                  {layer.mechanism}
                </p>
              </div>
              <div className="mt-4 border-t border-[var(--hairline-dark)] pt-3">
                <p className="text-xs leading-relaxed text-[var(--accent-mint)]">
                  {layer.designIntent}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* ── Current Scope & Future Direction ── */}
        <div className="rounded-[24px] border border-[var(--hairline-dark-strong)] bg-[#0b1211] p-6 sm:p-8">
          <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-gold)]">
            <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Current Scope &amp; Future Direction</span>
          </div>

          <p className="mt-3 max-w-3xl text-sm leading-[1.7] text-[var(--ink-light)] sm:text-base">
            {ARTH_SCOPE_AND_DIRECTION.summary}
          </p>

          <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[var(--hairline-dark)] pt-6 md:grid-cols-2">
            <div>
              <div className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-mint)]">
                Current Product Scope
              </div>
              <ul className="mt-3 space-y-2.5">
                {ARTH_SCOPE_AND_DIRECTION.currentScope.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--ink-light-soft)] sm:text-sm"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent-mint)]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                Planned Evolution
              </div>
              <ul className="mt-3 space-y-2.5">
                {ARTH_SCOPE_AND_DIRECTION.futureDirection.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--ink-light-soft)] sm:text-sm"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent-gold)]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Workspace & Workflow Surface Captures (ARTH-IMG-06 .. ARTH-IMG-13) */}
        <div className="space-y-6">
          <div className="font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
            Live Product Captures · Workspace, Fundamentals, Alerts, Infrastructure &amp; Mobile
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {workspaceSlots.map((slot) => (
              <div key={slot.id}>
                <ArthScreenshotFrame slot={slot} sizes="(max-width: 768px) 94vw, (max-width: 1280px) 48vw, 620px" />
              </div>
            ))}
          </div>

          {/* Dedicated Portrait Container for Mobile Terminal Capture (390×844) */}
          <div className="grid grid-cols-1 items-center gap-8 rounded-[24px] border border-[var(--hairline-dark-strong)] bg-[#0b1010] p-6 sm:p-8 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-6">
              <div className="font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-gold)]">
                Responsive Execution · 390×844 Mobile Viewport
              </div>
              <h3 className="font-display-grotesk text-xl font-semibold text-[var(--ink-light)] sm:text-2xl">
                {mobileSlot.title}
              </h3>
              <p className="text-xs leading-relaxed text-[var(--ink-light-soft)] sm:text-sm">
                The live production terminal at <code className="text-[var(--accent-mint)]">arth-five.vercel.app</code> collapses sidebar navigation into a compact top drawer trigger, groups NVDA, META, SBIN.NS, and ICICIBANK.NS into a dense 2×2 card matrix, and stacks sector breadth cleanly with zero horizontal overflow.
              </p>
            </div>
            <div className="flex justify-center lg:col-span-6">
              <ArthScreenshotFrame
                slot={mobileSlot}
                frameClassName="w-full max-w-[340px]"
                sizes="340px"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
