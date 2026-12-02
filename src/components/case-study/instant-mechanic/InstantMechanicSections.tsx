import React from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Compass,
  Database,
  Layers,
  Scale,
  Server,
} from "lucide-react";
import {
  ANALYTICS_IST_NOTE,
  ARCHITECTURE_TIERS,
  ATTENTION_RULES,
  DATA_PATHS,
  IM_MEDIA_SLOTS,
  KEY_DECISIONS,
  LIFECYCLE_DETAILS,
  OPERATIONAL_PROBLEMS,
  RELATIONAL_HIGHLIGHTS,
  SCOPE_AND_FUTURE,
  VERIFICATION_MATRIX,
} from "@/data/instant-mechanic";
import { ImScreenshotFrame } from "./ImScreenshotFrame";
import { RealtimePipelineExplorer } from "./RealtimePipelineExplorer";
import { LifecycleFsmExplorer } from "./LifecycleFsmExplorer";

/**
 * Modular sections 2 through 10 of the Instant Mechanic LiveOps case study.
 */
export function InstantMechanicSections() {
  return (
    <div className="space-y-20">
      {/* ── SECTION 2: The Operational Problem ── */}
      <section aria-labelledby="problem-heading" className="im-reveal-item space-y-6">
        <div className="rounded-[26px] border border-[var(--hairline-dark-strong)] bg-[#0b1010] p-6 sm:p-8 lg:p-10">
          <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-gold)]">
            <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>02 / The Operational Problem</span>
          </div>
          <div className="mt-3 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2
                id="problem-heading"
                className="font-display-grotesk text-2xl font-semibold tracking-tight text-[var(--ink-light)] sm:text-3xl"
              >
                Why Dispatch Systems Need Strict State &amp; Concurrency Guarantees
              </h2>
              <p className="mt-3 text-sm leading-[1.7] text-[var(--ink-light-soft)]">
                The assignment models the transactional, UI, and consistency challenges an on-demand vehicle dispatch team faces when multiple operators manage concurrent field bookings.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-8">
              {OPERATIONAL_PROBLEMS.map((item) => (
                <div
                  key={item.index}
                  className={`rounded-2xl border border-[var(--hairline-dark)] bg-[#0f1615] p-4 sm:p-5 ${
                    item.index === "05" ? "sm:col-span-2" : ""
                  }`}
                >
                  <div className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-mint)]">
                    Challenge {item.index}
                  </div>
                  <h3 className="font-display-grotesk mt-1 text-base font-semibold text-[var(--ink-light)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-light-soft)] sm:text-sm">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 3: System Architecture ── */}
      <section aria-labelledby="architecture-heading" className="im-reveal-item space-y-6">
        <div className="border-b border-[var(--hairline-dark)] pb-5">
          <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
            <Layers className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>03 / System Architecture</span>
          </div>
          <h2
            id="architecture-heading"
            className="font-display-grotesk mt-2 text-2xl font-semibold tracking-tight text-[var(--ink-light)] sm:text-3xl"
          >
            Three-Tier Dispatch Architecture &amp; Dual Synchronization Loop
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {ARCHITECTURE_TIERS.map((tier) => (
            <div
              key={tier.id}
              className="rounded-[22px] border border-[var(--hairline-dark-strong)] bg-[#0b1010] p-5 sm:p-6"
            >
              <div className="font-tech-mono text-[10px] uppercase tracking-[0.15em] text-[var(--accent-gold)]">
                {tier.layerLabel}
              </div>
              <h3 className="font-display-grotesk mt-1.5 text-lg font-semibold text-[var(--ink-light)]">
                {tier.title}
              </h3>
              <ul className="mt-4 space-y-3">
                {tier.items.map((item) => (
                  <li
                    key={item.name}
                    className="border-b border-[var(--hairline-dark)] pb-3 last:border-b-0 last:pb-0"
                  >
                    <div className="font-tech-mono text-xs font-medium text-[var(--accent-mint)]">
                      {item.name}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--ink-light-soft)]">
                      {item.role}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Command vs Event Paths */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {DATA_PATHS.map((path) => (
            <div
              key={path.name}
              className="rounded-2xl border border-[var(--hairline-dark)] bg-[#0f1615] p-5 sm:p-6"
            >
              <div className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                {path.name}
              </div>
              <div className="mt-2 break-words rounded-lg border border-[var(--hairline-dark)] bg-[#090d0c] px-3 py-2 font-tech-mono text-xs text-[var(--accent-mint)]">
                {path.flow}
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[var(--ink-light-soft)] sm:text-sm">
                {path.summary}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── SECTION 4: Engineering Highlight — Booking Lifecycle & Concurrency ── */}
      <section aria-labelledby="concurrency-heading" className="im-reveal-item space-y-6">
        <div className="border-b border-[var(--hairline-dark)] pb-5">
          <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
            <Server className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>04 / Highlight · Booking Lifecycle &amp; Pessimistic Concurrency</span>
          </div>
          <h2
            id="concurrency-heading"
            className="font-display-grotesk mt-2 text-2xl font-semibold tracking-tight text-[var(--ink-light)] sm:text-3xl"
          >
            {LIFECYCLE_DETAILS.flowString}
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--ink-light-soft)]">
            {LIFECYCLE_DETAILS.cancellationNote}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {LIFECYCLE_DETAILS.highlights.map((hl) => (
            <div
              key={hl.title}
              className="rounded-2xl border border-[var(--hairline-dark)] bg-[#0b1010] p-5 sm:p-6"
            >
              <h3 className="font-display-grotesk text-lg font-semibold text-[var(--ink-light)]">
                {hl.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--ink-light-soft)] sm:text-sm">
                {hl.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <ImScreenshotFrame
            slot={IM_MEDIA_SLOTS["IM-IMG-02"]}
            sizes="(max-width: 1024px) 94vw, (max-width: 1280px) 48vw, 620px"
          />
          <ImScreenshotFrame
            slot={IM_MEDIA_SLOTS["IM-IMG-04"]}
            sizes="(max-width: 1024px) 94vw, (max-width: 1280px) 48vw, 620px"
          />
        </div>
      </section>

      {/* ── SECTION 5: Engineering Highlight — Real-Time Updates ── */}
      <section aria-label="Real-time updates and recovery explorer" className="space-y-6">
        <RealtimePipelineExplorer />
        <ImScreenshotFrame slot={IM_MEDIA_SLOTS["IM-VID-01"]} />
      </section>

      {/* ── SECTION 6: Engineering Highlight — Relational Data Correctness ── */}
      <section aria-labelledby="relational-heading" className="im-reveal-item space-y-6">
        <div className="border-b border-[var(--hairline-dark)] pb-5">
          <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
            <Database className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>06 / Highlight · Relational Data Correctness</span>
          </div>
          <h2
            id="relational-heading"
            className="font-display-grotesk mt-2 text-2xl font-semibold tracking-tight text-[var(--ink-light)] sm:text-3xl"
          >
            Subquery-Isolated Customer LTV &amp; Derived Mechanic State
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-[22px] border border-[var(--hairline-dark-strong)] bg-[#0b1010] p-6 lg:col-span-6">
            <div className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
              Multi-Vehicle Customer Spend
            </div>
            <h3 className="font-display-grotesk mt-1.5 text-xl font-semibold text-[var(--ink-light)]">
              {RELATIONAL_HIGHLIGHTS.ltvTitle}
            </h3>
            <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink-light-soft)] sm:text-sm">
              {RELATIONAL_HIGHLIGHTS.ltvProblem}
            </p>
            <p className="mt-2.5 text-xs leading-relaxed text-[var(--accent-mint)] sm:text-sm">
              {RELATIONAL_HIGHLIGHTS.ltvSolution}
            </p>
          </div>

          <div className="rounded-[22px] border border-[var(--hairline-dark-strong)] bg-[#0b1010] p-6 lg:col-span-6">
            <div className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
              Prefetched Fleet Annotations
            </div>
            <h3 className="font-display-grotesk mt-1.5 text-xl font-semibold text-[var(--ink-light)]">
              {RELATIONAL_HIGHLIGHTS.mechanicTitle}
            </h3>
            <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink-light-soft)] sm:text-sm">
              {RELATIONAL_HIGHLIGHTS.mechanicSummary}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <ImScreenshotFrame
            slot={IM_MEDIA_SLOTS["IM-IMG-05"]}
            sizes="(max-width: 1024px) 94vw, (max-width: 1280px) 48vw, 620px"
          />
          <ImScreenshotFrame
            slot={IM_MEDIA_SLOTS["IM-IMG-07"]}
            sizes="(max-width: 1024px) 94vw, (max-width: 1280px) 48vw, 620px"
          />
        </div>
      </section>

      {/* ── SECTION 7: Attention Engine & IST Analytics ── */}
      <section aria-labelledby="attention-heading" className="im-reveal-item space-y-6">
        <div className="border-b border-[var(--hairline-dark)] pb-5">
          <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
            <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>07 / Highlight · Four-Rule Attention Engine &amp; IST Analytics</span>
          </div>
          <h2
            id="attention-heading"
            className="font-display-grotesk mt-2 text-2xl font-semibold tracking-tight text-[var(--ink-light)] sm:text-3xl"
          >
            Deterministic SLA Escalation &amp; Asia/Kolkata Time Bucketing
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--ink-light-soft)]">
            {ANALYTICS_IST_NOTE}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {ATTENTION_RULES.map((rule) => (
            <div
              key={rule.rule}
              className="flex flex-col justify-between rounded-2xl border border-[var(--hairline-dark)] bg-[#0b1010] p-5"
            >
              <div>
                <span
                  className={`inline-block rounded px-2 py-0.5 font-tech-mono text-[10px] uppercase tracking-[0.11em] ${
                    rule.severity === "CRITICAL"
                      ? "bg-[#2a1515] text-[#f29b9b]"
                      : rule.severity === "HIGH"
                      ? "bg-[#26180f] text-[var(--accent-amber)]"
                      : "bg-[#1e1a11] text-[var(--accent-gold)]"
                  }`}
                >
                  {rule.severity}
                </span>
                <h3 className="font-display-grotesk mt-2.5 text-base font-semibold text-[var(--ink-light)]">
                  {rule.rule}
                </h3>
                <p className="mt-2 font-tech-mono text-[11px] leading-relaxed text-[var(--accent-mint)]">
                  {rule.condition}
                </p>
              </div>
              <p className="mt-3 border-t border-[var(--hairline-dark)] pt-2.5 text-xs leading-relaxed text-[var(--ink-light-soft)]">
                {rule.action}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <ImScreenshotFrame
              slot={IM_MEDIA_SLOTS["IM-IMG-03"]}
              sizes="(max-width: 1024px) 94vw, (max-width: 1280px) 62vw, 800px"
            />
          </div>
          <div className="lg:col-span-4">
            <ImScreenshotFrame slot={IM_MEDIA_SLOTS["IM-IMG-06"]} />
          </div>
        </div>
      </section>

      {/* ── SECTION 8: Interactive Lifecycle Explorer ── */}
      <section aria-label="Interactive booking lifecycle explorer">
        <LifecycleFsmExplorer />
      </section>

      {/* ── SECTION 9: Verification & Engineering Decisions ── */}
      <section aria-labelledby="verification-heading" className="im-reveal-item space-y-8">
        <div className="border-b border-[var(--hairline-dark)] pb-5">
          <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>09 / Verification Scope &amp; Engineering Decisions</span>
          </div>
          <h2
            id="verification-heading"
            className="font-display-grotesk mt-2 text-2xl font-semibold tracking-tight text-[var(--ink-light)] sm:text-3xl"
          >
            Observed Checks &amp; Architectural Design Choices
          </h2>
        </div>

        {/* Exact Scoped Evidence Strip */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {VERIFICATION_MATRIX.map((row) => (
            <div
              key={row.check}
              className="rounded-2xl border border-[var(--hairline-dark)] bg-[#0b1010] p-4 sm:p-5"
            >
              <div className="font-tech-mono text-[10px] uppercase tracking-[0.13em] text-[var(--accent-gold)]">
                {row.check}
              </div>
              <div className="font-display-grotesk mt-1.5 text-lg font-semibold text-[var(--accent-mint)]">
                {row.result}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--ink-light-soft)]">
                {row.scope}
              </p>
            </div>
          ))}
        </div>

        {/* Selected Decisions */}
        <div className="rounded-[24px] border border-[var(--hairline-dark-strong)] bg-[#0b1010] p-6 sm:p-8">
          <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.15em] text-[var(--accent-gold)]">
            <Scale className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Selected Engineering Decisions</span>
          </div>
          <div className="mt-5 divide-y divide-[var(--hairline-dark)]">
            {KEY_DECISIONS.map((dec) => (
              <div
                key={dec.title}
                className="grid grid-cols-1 gap-3 py-4 first:pt-0 last:pb-0 lg:grid-cols-12"
              >
                <div className="font-display-grotesk text-base font-semibold text-[var(--ink-light)] lg:col-span-5">
                  {dec.title}
                </div>
                <p className="text-xs leading-relaxed text-[var(--ink-light-soft)] sm:text-sm lg:col-span-7">
                  {dec.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 10: Current Scope & Future Direction ── */}
      <section aria-labelledby="scope-heading" className="im-reveal-item">
        <div className="rounded-[24px] border border-[var(--hairline-dark-strong)] bg-[#0b1211] p-6 sm:p-8">
          <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-gold)]">
            <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>10 / Current Scope &amp; Future Direction</span>
          </div>
          <h2
            id="scope-heading"
            className="font-display-grotesk mt-2 text-2xl font-semibold tracking-tight text-[var(--ink-light)] sm:text-3xl"
          >
            Evaluation Boundary &amp; Logical Next Steps
          </h2>

          <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[var(--hairline-dark)] pt-6 md:grid-cols-2">
            <div>
              <div className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-mint)]">
                Current Assignment Scope
              </div>
              <ul className="mt-3 space-y-2.5">
                {SCOPE_AND_FUTURE.currentScope.map((item) => (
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
                Potential Next Steps
              </div>
              <ul className="mt-3 space-y-2.5">
                {SCOPE_AND_FUTURE.nextSteps.map((item) => (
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
      </section>
    </div>
  );
}
