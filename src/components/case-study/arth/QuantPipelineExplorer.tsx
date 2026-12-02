"use client";

import React, { useState } from "react";
import { Compass, ChevronRight, GitBranch, LineChart } from "lucide-react";
import { QUANT_PIPELINE_MAIN, QUANT_STAGE2_EVOLUTION } from "@/data/arth";

/**
 * Interactive 7-stage quantitative pipeline explorer grounded in ARTH `main` branch.
 * Keeps subsequent development-branch evolution separated from the main baseline.
 */
export function QuantPipelineExplorer() {
  const [selectedStageIdx, setSelectedStageIdx] = useState<number>(4);
  const [showEvolution, setShowEvolution] = useState<boolean>(false);

  const stage = QUANT_PIPELINE_MAIN[selectedStageIdx] ?? QUANT_PIPELINE_MAIN[0];

  return (
    <div className="rounded-[26px] border border-[var(--hairline-dark-strong)] bg-[#0b1010] p-4 sm:p-8">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--hairline-dark)] pb-5">
        <div className="min-w-0 max-w-full">
          <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
            <LineChart className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Interactive Pipeline Stepper · main Branch Baseline</span>
          </div>
          <h3 className="font-display-grotesk mt-2 break-words text-xl font-semibold tracking-tight text-[var(--ink-light)] sm:text-3xl">
            Market Data → Normalization → Indicators → Features → Forecast → SHAP
          </h3>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--ink-light-soft)]">
            Select any stage to inspect its inputs, outputs, design rationale, and analytical scope. Quantitative modeling runs independently of generative language synthesis.
          </p>
        </div>

        <button
          type="button"
          aria-expanded={showEvolution}
          onClick={() => setShowEvolution((v) => !v)}
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 font-tech-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
            showEvolution
              ? "border-[var(--accent-gold)] bg-[#1f1a10] text-[var(--accent-gold)]"
              : "border-[var(--hairline-dark-strong)] bg-[#0f1615] text-[var(--accent-gold)] hover:border-[var(--accent-gold)]"
          }`}
        >
          <GitBranch className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{showEvolution ? "Hide Subsequent Evolution" : "View Subsequent Stage 2 Evolution"}</span>
        </button>
      </div>

      {/* Stage Selector */}
      <div
        role="tablist"
        aria-label="Quantitative forecasting stages"
        className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7"
      >
        {QUANT_PIPELINE_MAIN.map((item, idx) => {
          const active = idx === selectedStageIdx;
          return (
            <button
              key={item.id}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => setSelectedStageIdx(idx)}
              className={`group flex flex-col justify-between rounded-xl border p-3 text-left transition-all ${
                active
                  ? "border-[var(--accent-mint)] bg-[#11221e] text-[var(--ink-light)]"
                  : "border-[var(--hairline-dark)] bg-[#0e1413] text-[var(--ink-light-soft)] hover:border-[var(--hairline-dark-strong)]"
              }`}
            >
              <div className="flex items-center justify-between gap-1 font-tech-mono text-[10px]">
                <span className={active ? "text-[var(--accent-mint)]" : "text-[var(--accent-gold)]"}>
                  {item.step}
                </span>
                <ChevronRight
                  className={`h-3 w-3 transition-transform ${
                    active ? "translate-x-0.5 text-[var(--accent-mint)]" : "opacity-30 group-hover:opacity-80"
                  }`}
                  aria-hidden="true"
                />
              </div>
              <div className="mt-1.5 text-xs font-semibold text-[var(--ink-light)]">
                {item.shortLabel}
              </div>
            </button>
          );
        })}
      </div>

      {/* Focused Stage Panel */}
      <div
        role="tabpanel"
        aria-live="polite"
        className="mt-5 rounded-2xl border border-[var(--hairline-dark)] bg-[#0f1615] p-5 sm:p-7"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--hairline-dark)] pb-4">
          <div className="min-w-0 max-w-full">
            <span className="font-tech-mono text-[10px] uppercase tracking-[0.15em] text-[var(--accent-gold)]">
              Stage {stage.step} · Verified on main Branch
            </span>
            <h4 className="font-display-grotesk mt-1 text-xl font-semibold text-[var(--ink-light)] sm:text-2xl">
              {stage.label}
            </h4>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-[var(--ink-light)] sm:text-[15px]">
          {stage.purpose}
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-[var(--hairline-dark)] bg-[#0b1010] p-4">
            <div className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted-dark)]">
              Input
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-light-soft)] sm:text-sm">
              {stage.input}
            </p>
          </div>

          <div className="rounded-xl border border-[var(--hairline-dark)] bg-[#0b1010] p-4">
            <div className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-mint)]">
              Output
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-light-soft)] sm:text-sm">
              {stage.output}
            </p>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-[var(--hairline-dark)] bg-[#0b1010] p-4">
            <div className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
              Engineering Decision
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-light-soft)] sm:text-sm">
              {stage.engineeringDecision}
            </p>
          </div>

          <div className="rounded-xl border border-[rgba(212,188,148,0.3)] bg-[#14120c] p-4">
            <div className="flex items-center gap-1.5 font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-amber)]">
              <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Scope &amp; Boundary</span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-light-soft)] sm:text-sm">
              {stage.scopeNote}
            </p>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[var(--hairline-dark)] pt-4">
          <button
            type="button"
            disabled={selectedStageIdx <= 0}
            onClick={() => setSelectedStageIdx((i) => Math.max(0, i - 1))}
            className="rounded-full border border-[var(--hairline-dark-strong)] px-3.5 py-1.5 font-tech-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-light)] disabled:opacity-40"
          >
            Prev Stage
          </button>
          <button
            type="button"
            disabled={selectedStageIdx >= QUANT_PIPELINE_MAIN.length - 1}
            onClick={() => setSelectedStageIdx((i) => Math.min(QUANT_PIPELINE_MAIN.length - 1, i + 1))}
            className="rounded-full border border-[var(--hairline-dark-strong)] px-3.5 py-1.5 font-tech-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-light)] disabled:opacity-40"
          >
            Next Stage
          </button>
        </div>
      </div>

      {/* Explicitly Separated Subsequent Stage 2 Evolution */}
      {showEvolution && (
        <div className="mt-5 rounded-2xl border border-[rgba(212,188,148,0.38)] bg-[#14110b] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(212,188,148,0.2)] pb-3">
            <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.15em] text-[var(--accent-gold)]">
              <GitBranch className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Subsequent Engineering Evolution · Separate Development Branch</span>
            </div>
          </div>

          <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink-light-soft)] sm:text-sm">
            The milestones below represent subsequent quantitative data-foundation work developed separately from the <code className="text-[var(--accent-mint)]">main</code> baseline:
          </p>

          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
            {QUANT_STAGE2_EVOLUTION.map((evo) => (
              <div
                key={evo.id}
                className="rounded-xl border border-[rgba(212,188,148,0.22)] bg-[#0f0d09] p-4"
              >
                <h5 className="font-display-grotesk text-sm font-semibold text-[var(--ink-light)]">
                  {evo.title}
                </h5>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-light-soft)]">
                  {evo.summary}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
