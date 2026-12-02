"use client";

import React, { useState } from "react";
import { AlertTriangle, CheckCircle2, Play, ShieldCheck, XCircle } from "lucide-react";
import {
  ACTION_LIFECYCLE_STATES,
  EVIDENCE_SCENARIOS,
  type ActionStateKey,
} from "@/data/anvaya";

/**
 * Section 6 Interactive Evidence Verification Playground covering supported answers
 * and all four fail-closed refusal codes (NO_PATH, LOW_EVIDENCE, OUT_OF_SCOPE, STALE_DATA).
 */
export function EvidenceVerificationPlayground() {
  const [selectedId, setSelectedId] = useState<string>(EVIDENCE_SCENARIOS[0].id);
  const scenario =
    EVIDENCE_SCENARIOS.find((s) => s.id === selectedId) ?? EVIDENCE_SCENARIOS[0];
  const isVerified = scenario.status === "VERIFIED";

  return (
    <div className="rounded-[24px] border border-[var(--hairline-dark-strong)] bg-[#0a100f] p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--hairline-dark)] pb-4">
        <div>
          <span className="font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
            Interactive Evidence Verification Playground
          </span>
          <p className="mt-0.5 text-xs text-[var(--ink-light-soft)]">
            Rule: No <code className="text-[var(--ink-light)]">evidence_id</code>, no factual claim. Missing proof fails closed before narration.
          </p>
        </div>
        <span className="rounded-full border border-[#5d4f2c] bg-[#17140b] px-3 py-1 font-tech-mono text-[10px] uppercase tracking-[0.12em] text-[var(--accent-gold)]">
          Interactive architecture demonstration — not a live database query.
        </span>
      </div>

      {/* Scenario Buttons */}
      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Evidence verification scenarios">
        {EVIDENCE_SCENARIOS.map((item) => {
          const active = item.id === scenario.id;
          const isOk = item.status === "VERIFIED";
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              className={`rounded-full border px-3.5 py-1.5 font-tech-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                active
                  ? isOk
                    ? "border-[var(--accent-mint)] bg-[#0f2620] text-[var(--accent-mint)]"
                    : "border-[var(--accent-gold)] bg-[#1f180b] text-[var(--accent-gold)]"
                  : "border-[var(--hairline-dark)] bg-[#0d1413] text-[var(--ink-light-soft)] hover:text-[var(--ink-light)]"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Scenario Output */}
      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="min-w-0 rounded-2xl border border-[var(--hairline-dark)] bg-[#0d1413] p-5 lg:col-span-5">
          <div className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted-dark)]">
            Submitted Engineering Question
          </div>
          <p className="font-editorial-serif mt-2 text-lg italic leading-snug text-[var(--ink-light)]">
            “{scenario.question}”
          </p>

          <div className="mt-4 space-y-2 border-t border-[var(--hairline-dark)] pt-3 text-xs">
            <div className="flex justify-between gap-2">
              <span className="text-[var(--ink-muted-dark)]">Repository</span>
              <code className="break-all font-tech-mono text-[var(--accent-mint)]">{scenario.repository}</code>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-[var(--ink-muted-dark)]">Target</span>
              <code className="break-all font-tech-mono text-[var(--ink-light)]">{scenario.target}</code>
            </div>
            <div className="pt-1">
              <span className="block text-[var(--ink-muted-dark)]">Pipeline Decision Point</span>
              <span className="mt-0.5 block font-medium text-[var(--ink-light-soft)]">
                {scenario.pipelineStageStopped}
              </span>
            </div>
          </div>
        </div>

        <div
          className={`min-w-0 rounded-2xl border p-5 lg:col-span-7 ${
            isVerified
              ? "border-[#27574b] bg-[#081512]"
              : "border-[#634c22] bg-[#16120a]"
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-tech-mono text-[11px] uppercase tracking-[0.14em]">
              {isVerified ? (
                <>
                  <ShieldCheck className="h-4 w-4 text-[var(--accent-mint)]" aria-hidden="true" />
                  <span className="text-[var(--accent-mint)]">{scenario.verifierSummary}</span>
                </>
              ) : (
                <>
                  <AlertTriangle className="h-4 w-4 text-[var(--accent-gold)]" aria-hidden="true" />
                  <span className="text-[var(--accent-gold)]">{scenario.verifierSummary}</span>
                </>
              )}
            </div>
            <span
              className={`rounded px-2 py-0.5 font-tech-mono text-[10px] uppercase ${
                isVerified
                  ? "bg-[#102d25] text-[var(--accent-mint)]"
                  : "bg-[#29200d] text-[var(--accent-gold)]"
              }`}
            >
              {isVerified ? "VERIFIED" : scenario.refusalCode}
            </span>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-[var(--ink-light-soft)] sm:text-sm">
            {scenario.explanation}
          </p>

          {scenario.claims.length > 0 ? (
            <div className="mt-4 space-y-2.5">
              {scenario.claims.map((claim) => (
                <div
                  key={claim.claimId}
                  className="rounded-xl border border-[var(--hairline-dark)] bg-[#0b1b17] p-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-tech-mono text-[10px] text-[var(--accent-mint)]">
                      {claim.claimId} · {claim.claimType}
                    </span>
                    <span className="font-tech-mono text-[10px] text-[var(--ink-light-soft)]">
                      {claim.evidenceIds.join(", ")}
                    </span>
                  </div>
                  <div className="mt-1 text-xs text-[var(--ink-light)]">
                    <strong>{claim.subject}</strong> — {claim.predicate} ({claim.value})
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-4 rounded-xl border border-dashed border-[#5c4821] bg-[#120e07] p-3.5">
              <div className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                RefusalResponse Contract Returned
              </div>
              <pre className="mt-1.5 overflow-x-auto whitespace-pre-wrap break-words font-tech-mono text-[11px] text-[#ecd9ac]">
                {JSON.stringify(
                  {
                    refused: true,
                    reason_code: scenario.refusalCode,
                    target: scenario.target,
                    claims_emitted: 0,
                  },
                  null,
                  2
                )}
              </pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Section 7 Interactive Action Governance State Machine Explorer.
 */
export function ActionLifecycleExplorer() {
  const [activeState, setActiveState] = useState<ActionStateKey>("PROPOSED");

  const current =
    ACTION_LIFECYCLE_STATES.find((s) => s.key === activeState) ?? ACTION_LIFECYCLE_STATES[0];

  const badgeIcon = (key: ActionStateKey) => {
    if (key === "SUCCEEDED" || key === "APPROVED") {
      return <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    }
    if (key === "FAILED" || key === "REJECTED") {
      return <XCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
    }
    return <Play className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />;
  };

  return (
    <div className="rounded-[24px] border border-[var(--hairline-dark-strong)] bg-[#0a100f] p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--hairline-dark)] pb-4">
        <div>
          <span className="font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
            Human-in-the-Loop Action Governance State Machine
          </span>
          <p className="mt-0.5 text-xs text-[var(--ink-light-soft)]">
            Execution uses <code className="text-[var(--ink-light)]">SandboxActionExecutor</code> (deterministic simulated notification — no unapproved live GitHub PR writes).
          </p>
        </div>
        <span className="rounded-full border border-[#5d4f2c] bg-[#17140b] px-3 py-1 font-tech-mono text-[10px] uppercase tracking-[0.12em] text-[var(--accent-gold)]">
          Interactive architecture demonstration — not a live database query.
        </span>
      </div>

      {/* Transition Pills */}
      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Action lifecycle states">
        {ACTION_LIFECYCLE_STATES.map((state) => {
          const isSelected = state.key === activeState;
          const isRejectOrFail = state.key === "REJECTED" || state.key === "FAILED";
          return (
            <button
              key={state.key}
              type="button"
              onClick={() => setActiveState(state.key)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-tech-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                isSelected
                  ? isRejectOrFail
                    ? "border-[var(--accent-gold)] bg-[#20190b] text-[var(--accent-gold)]"
                    : "border-[var(--accent-mint)] bg-[#0f251f] text-[var(--accent-mint)]"
                  : "border-[var(--hairline-dark)] bg-[#0d1413] text-[var(--ink-light-soft)] hover:text-[var(--ink-light)]"
              }`}
            >
              {badgeIcon(state.key)}
              <span>{state.key}</span>
            </button>
          );
        })}
      </div>

      {/* State Detail Card */}
      <div className="mt-5 grid grid-cols-1 gap-4 rounded-2xl border border-[var(--hairline-dark)] bg-[#0d1514] p-5 md:grid-cols-12">
        <div className="min-w-0 md:col-span-7">
          <div className="font-tech-mono text-[10px] uppercase tracking-[0.15em] text-[var(--accent-mint)]">
            Actor: {current.actor}
          </div>
          <h4 className="font-display-grotesk mt-1.5 text-xl font-semibold text-[var(--ink-light)]">
            {current.title}
          </h4>
          <p className="mt-2 text-sm leading-relaxed text-[var(--ink-light-soft)]">
            {current.summary}
          </p>
        </div>

        <div className="min-w-0 space-y-3 border-t border-[var(--hairline-dark)] pt-4 md:col-span-5 md:border-t-0 md:border-l md:pl-5 md:pt-0">
          <div>
            <span className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
              Graph Side Effect
            </span>
            <p className="mt-1 text-xs leading-relaxed text-[var(--ink-light)]">{current.graphEffect}</p>
          </div>
          <div>
            <span className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted-dark)]">
              Execution Boundary
            </span>
            <p className="mt-1 text-xs leading-relaxed text-[var(--ink-light-soft)]">
              {current.executionMode}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
