"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Compass,
  FileWarning,
  PauseCircle,
  Shield,
  ShieldAlert,
  ShieldCheck,
  Terminal,
  XCircle,
} from "lucide-react";
import {
  EXECUTION_LIFECYCLE_STEPS,
  PYTHON_BOUNDARY_SPECS,
  REGISTERED_TOOLS,
  TRUST_SCENARIOS,
} from "@/data/astra-os";

type RiskFilter = "ALL" | "SAFE" | "MODERATE" | "RISKY";

/**
 * Interactive Walkthrough of ASTRA-OS's Intended Execution Lifecycle:
 * User Intent -> Tool Selection -> Risk Classification -> Human Approval ->
 * Controlled Execution -> Result Delivery -> Activity Traceability.
 */
export function ExecutionTrustWalkthrough() {
  const [scenarioId, setScenarioId] = useState<string>(TRUST_SCENARIOS[0].id);
  const [activeStep, setActiveStep] = useState<number>(4);
  const [decision, setDecision] = useState<"pending" | "approved" | "rejected">("pending");
  const [riskFilter, setRiskFilter] = useState<RiskFilter>("ALL");

  const scenario =
    TRUST_SCENARIOS.find((item) => item.id === scenarioId) ?? TRUST_SCENARIOS[0];
  const currentStepMeta =
    EXECUTION_LIFECYCLE_STEPS.find((s) => s.step === activeStep) ?? EXECUTION_LIFECYCLE_STEPS[0];

  const filteredTools =
    riskFilter === "ALL"
      ? REGISTERED_TOOLS
      : REGISTERED_TOOLS.filter((tool) => tool.risk === riskFilter);

  const handleScenarioChange = (id: string) => {
    setScenarioId(id);
    setDecision("pending");
    if (id === "repetition_guard") {
      setActiveStep(4);
    } else if (id === "python_execution") {
      setActiveStep(5);
    } else {
      setActiveStep(4);
    }
  };

  const getStepText = () => {
    if (activeStep === 5 && scenario.requiresApproval) {
      if (decision === "approved") {
        return "Simulated choice: APPROVE -> Agent unlocks controlled write inside backend/agent_output/.";
      }
      if (decision === "rejected") {
        return "Simulated choice: REJECT -> Execution skipped cleanly; agent receives denial notice.";
      }
    }
    if (activeStep === 6 && scenario.requiresApproval) {
      if (decision === "approved") return scenario.approvedOutcome;
      if (decision === "rejected") return scenario.rejectedOutcome;
      return "Select 'Simulate Approve' or 'Simulate Reject' below to inspect the resulting observation.";
    }
    return scenario.stepOutcomes[activeStep];
  };

  return (
    <div className="space-y-8">
      {/* ── Main Interactive Controlled Execution Lifecycle ── */}
      <div className="rounded-[26px] border border-[var(--hairline-dark-strong)] bg-[#0b1010] p-4 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--hairline-dark)] pb-5">
          <div className="min-w-0 max-w-full">
            <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
              <Shield className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>06 / Controlled Execution &amp; Trust Boundaries</span>
            </div>
            <h2 className="font-display-grotesk mt-2 break-words text-2xl font-semibold tracking-tight text-[var(--ink-light)] sm:text-3xl">
              From User Intent to Approval-Gated Execution
            </h2>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--ink-light-soft)]">
              Explore the seven-stage execution lifecycle separating low-risk read operations from persistent filesystem writes, constrained computations, and bounded agent loops.
            </p>
          </div>

          <div className="max-w-full rounded-xl border border-[rgba(212,188,148,0.3)] bg-[#19160f] px-3.5 py-2 font-tech-mono text-[10px] uppercase tracking-[0.11em] text-[var(--accent-gold)]">
            Conceptual Architecture Walkthrough · No Live Backend Calls
          </div>
        </div>

        {/* Scenario Selector */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="mr-1 font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted-dark)]">
            Lifecycle Scenario:
          </span>
          {TRUST_SCENARIOS.map((item) => {
            const selected = item.id === scenario.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={selected}
                onClick={() => handleScenarioChange(item.id)}
                className={`rounded-full border px-3.5 py-1.5 font-tech-mono text-[10px] uppercase tracking-[0.11em] transition-colors ${
                  selected
                    ? "border-transparent bg-[var(--accent-mint)] font-semibold text-[#0b1010]"
                    : "border-[var(--hairline-dark)] bg-[#0f1615] text-[var(--ink-light-soft)] hover:border-[var(--hairline-dark-strong)] hover:text-[var(--ink-light)]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* 7-Stage Stepper */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-2 lg:col-span-5">
            {EXECUTION_LIFECYCLE_STEPS.map((st) => {
              const selected = st.step === activeStep;
              const isApprovalGate = st.step === 4 && scenario.requiresApproval;
              const isLoopBound = st.step === 4 && scenario.tripsLoopGuard;
              return (
                <button
                  key={st.id}
                  type="button"
                  aria-current={selected ? "step" : undefined}
                  onClick={() => setActiveStep(st.step)}
                  className={`flex w-full items-center justify-between gap-3 rounded-xl border px-4 py-3 text-left transition-all ${
                    selected
                      ? "border-[var(--accent-mint)] bg-[#11201d] text-[var(--ink-light)]"
                      : "border-[var(--hairline-dark)] bg-[#0d1312] text-[var(--ink-light-soft)] hover:border-[var(--hairline-dark-strong)]"
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-tech-mono text-[11px] font-semibold ${
                        selected
                          ? "bg-[var(--accent-mint)] text-[#0b1010]"
                          : "border border-[var(--hairline-dark-strong)] text-[var(--ink-muted-dark)]"
                      }`}
                    >
                      {st.step}
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-medium text-[var(--ink-light)]">
                        {st.title}
                      </div>
                      <div className="truncate font-tech-mono text-[10px] text-[var(--ink-muted-dark)]">
                        {st.conceptTag}
                      </div>
                    </div>
                  </div>

                  {isApprovalGate && (
                    <span className="shrink-0 rounded-full border border-[rgba(229,169,109,0.45)] bg-[#23170e] px-2 py-0.5 font-tech-mono text-[9px] uppercase tracking-[0.1em] text-[var(--accent-amber)]">
                      HITL Gate
                    </span>
                  )}
                  {isLoopBound && (
                    <span className="shrink-0 rounded-full border border-[rgba(212,188,148,0.4)] bg-[#1d1810] px-2 py-0.5 font-tech-mono text-[9px] uppercase tracking-[0.1em] text-[var(--accent-gold)]">
                      Loop Bound
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Step Inspector Panel */}
          <div
            aria-live="polite"
            className="flex flex-col justify-between rounded-2xl border border-[var(--hairline-dark)] bg-[#0f1615] p-5 sm:p-7 lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--hairline-dark)] pb-4">
                <div className="font-tech-mono text-[11px] uppercase tracking-[0.15em] text-[var(--accent-gold)]">
                  Stage 0{currentStepMeta.step} of 07 · {scenario.toolName}
                </div>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-tech-mono text-[10px] uppercase tracking-[0.11em] ${
                    scenario.riskLevel === "RISKY"
                      ? "border-[rgba(229,169,109,0.45)] bg-[#24160e] text-[var(--accent-amber)]"
                      : scenario.riskLevel === "MODERATE"
                      ? "border-[rgba(212,188,148,0.4)] bg-[#1c1710] text-[var(--accent-gold)]"
                      : "border-[rgba(139,224,197,0.35)] bg-[#0f241f] text-[var(--accent-mint)]"
                  }`}
                >
                  {scenario.riskLevel === "RISKY" && <ShieldAlert className="h-3 w-3" aria-hidden="true" />}
                  {scenario.riskLevel === "MODERATE" && <FileWarning className="h-3 w-3" aria-hidden="true" />}
                  {scenario.riskLevel === "SAFE" && <ShieldCheck className="h-3 w-3" aria-hidden="true" />}
                  <span>Risk Tier: {scenario.riskLevel}</span>
                </span>
              </div>

              <div className="mt-4 rounded-xl border border-[var(--hairline-dark)] bg-[#090d0c] px-4 py-3">
                <span className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted-dark)]">
                  Scenario Prompt
                </span>
                <p className="mt-1 text-xs text-[var(--ink-light)] sm:text-sm">
                  &ldquo;{scenario.promptExample}&rdquo;
                </p>
              </div>

              <h3 className="font-display-grotesk mt-5 text-2xl font-semibold text-[var(--ink-light)]">
                {currentStepMeta.title}
              </h3>
              <div className="mt-1 font-tech-mono text-xs text-[var(--accent-gold)]">
                {currentStepMeta.conceptTag}
              </div>

              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-light-soft)]">
                {currentStepMeta.detail}
              </p>

              <div className="mt-5 rounded-2xl border border-[var(--hairline-dark-strong)] bg-[#0b1010] p-4">
                <div className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-mint)]">
                  Lifecycle Behavior at Stage 0{activeStep}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-light)]">
                  {getStepText()}
                </p>
              </div>

              {/* Interactive HITL Approval Controls on RISKY write_file */}
              {scenario.requiresApproval && (
                <div className="mt-5 rounded-2xl border border-[rgba(229,169,109,0.38)] bg-[#1b140d] p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-amber)]">
                      <PauseCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>Human Approval Gate · Explicit Consent Required</span>
                    </div>
                    <span className="font-tech-mono text-[10px] text-[var(--ink-muted-dark)]">
                      Write-scoped output directory
                    </span>
                  </div>

                  <p className="mt-2 text-xs leading-relaxed text-[var(--ink-light-soft)]">
                    Simulate the confirmation branch for <code className="text-[var(--accent-gold)]">write_file</code>:
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setDecision("approved");
                        setActiveStep(6);
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-tech-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                        decision === "approved"
                          ? "border-transparent bg-[var(--accent-mint)] font-semibold text-[#0b1010]"
                          : "border-[var(--hairline-dark-strong)] bg-[#0b1010] text-[var(--accent-mint)] hover:border-[var(--accent-mint)]"
                      }`}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Simulate Approve</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setDecision("rejected");
                        setActiveStep(6);
                      }}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-tech-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                        decision === "rejected"
                          ? "border-transparent bg-[var(--accent-amber)] font-semibold text-[#0b1010]"
                          : "border-[var(--hairline-dark-strong)] bg-[#0b1010] text-[var(--accent-amber)] hover:border-[var(--accent-amber)]"
                      }`}
                    >
                      <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Simulate Reject</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="mt-5 flex items-center justify-between gap-2 border-t border-[var(--hairline-dark)] pt-4">
              <button
                type="button"
                disabled={activeStep <= 1}
                onClick={() => setActiveStep((s) => Math.max(1, s - 1))}
                className="rounded-full border border-[var(--hairline-dark-strong)] px-3.5 py-1.5 font-tech-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-light)] disabled:opacity-40"
              >
                Prev Stage
              </button>
              <button
                type="button"
                disabled={activeStep >= 7}
                onClick={() => setActiveStep((s) => Math.min(7, s + 1))}
                className="rounded-full border border-[var(--hairline-dark-strong)] px-3.5 py-1.5 font-tech-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-light)] disabled:opacity-40"
              >
                Next Stage
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Tool Risk Tiers & Python Execution Boundaries ── */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-[24px] border border-[var(--hairline-dark)] bg-[#0b1010] p-5 sm:p-7 lg:col-span-6">
          <div className="border-b border-[var(--hairline-dark)] pb-4">
            <span className="font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-gold)]">
              Tool Risk Registry
            </span>
            <h3 className="font-display-grotesk mt-1 text-xl font-semibold text-[var(--ink-light)]">
              12 Registered Tools by Risk Classification
            </h3>
          </div>

          <div className="mt-4 flex flex-wrap gap-1.5" role="group" aria-label="Filter registered tools by risk level">
            {(["ALL", "SAFE", "MODERATE", "RISKY"] as RiskFilter[]).map((level) => {
              const selected = riskFilter === level;
              return (
                <button
                  key={level}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setRiskFilter(level)}
                  className={`rounded-full border px-3 py-1 font-tech-mono text-[10px] uppercase tracking-[0.11em] transition-colors ${
                    selected
                      ? "border-transparent bg-[var(--ink-light)] font-semibold text-[#0b1010]"
                      : "border-[var(--hairline-dark)] text-[var(--ink-muted-dark)] hover:text-[var(--ink-light)]"
                  }`}
                >
                  {level}
                </button>
              );
            })}
          </div>

          <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
            {filteredTools.map((tool) => (
              <div
                key={tool.name}
                className="rounded-xl border border-[var(--hairline-dark)] bg-[#0f1615] p-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <code className="font-tech-mono text-xs font-medium text-[var(--ink-light)]">
                    {tool.name}
                  </code>
                  <span
                    className={`rounded px-1.5 py-0.5 font-tech-mono text-[9px] uppercase tracking-[0.08em] ${
                      tool.risk === "RISKY"
                        ? "bg-[#26160e] text-[var(--accent-amber)]"
                        : tool.risk === "MODERATE"
                        ? "bg-[#1e1911] text-[var(--accent-gold)]"
                        : "bg-[#0e221d] text-[var(--accent-mint)]"
                    }`}
                  >
                    {tool.risk}
                  </span>
                </div>
                <div className="mt-1 text-xs text-[var(--ink-light-soft)]">{tool.role}</div>
                <div className="mt-1.5 font-tech-mono text-[10px] text-[var(--ink-muted-dark)]">
                  {tool.boundaryNote}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dedicated In-Process Python Boundary Panel */}
        <div className="flex flex-col justify-between rounded-[24px] border border-[var(--hairline-dark)] bg-[#0b1010] p-5 sm:p-7 lg:col-span-6">
          <div>
            <div className="border-b border-[var(--hairline-dark)] pb-4">
              <div className="flex items-center gap-1.5 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-gold)]">
                <Terminal className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Programmatic Computation Boundary</span>
              </div>
              <h3 className="font-display-grotesk mt-1 text-xl font-semibold text-[var(--ink-light)]">
                Constrained In-Process Python Evaluation
              </h3>
            </div>

            <div className="mt-4 space-y-4">
              <div className="rounded-2xl border border-[var(--hairline-dark)] bg-[#0f1615] p-4">
                <div className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-mint)]">
                  {PYTHON_BOUNDARY_SPECS.staticLayerTitle}
                </div>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[var(--ink-light-soft)]">
                  {PYTHON_BOUNDARY_SPECS.staticLayerChecks.map((item) => (
                    <li key={item}>· {item}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[var(--hairline-dark)] bg-[#0f1615] p-4">
                <div className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                  {PYTHON_BOUNDARY_SPECS.runtimeLayerTitle}
                </div>
                <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[var(--ink-light-soft)]">
                  {PYTHON_BOUNDARY_SPECS.runtimeLayerChecks.map((item) => (
                    <li key={item}>· {item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-2xl border border-[rgba(212,188,148,0.32)] bg-[#14120c] p-4">
            <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
              <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Execution Boundary Scope</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[var(--ink-light)]">
              {PYTHON_BOUNDARY_SPECS.accurateScopeNote}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
