"use client";

import React, { useState } from "react";
import { CheckCircle2, Compass, Cpu, Database } from "lucide-react";
import { MEMORY_ARCHITECTURE_COMPARISON, RAG_FLOW_STEPS } from "@/data/arth";

type ComparisonFocus = "both" | "transformer" | "lexical";

/**
 * Chapter 02 Interactive Memory Architecture Comparison.
 * Explains why ARTH chose compact 128-dim deterministic hashing + 50-collection LRU eviction
 * to run cleanly inside a 512 MB application container budget.
 */
export function MemoryArchitectureComparison() {
  const [focus, setFocus] = useState<ComparisonFocus>("both");

  const { transformer, lexical } = MEMORY_ARCHITECTURE_COMPARISON;

  return (
    <div className="space-y-6">
      {/* 7-Stage Grounded RAG Flow */}
      <div className="rounded-[24px] border border-[var(--hairline-dark)] bg-[#0b1010] p-4 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--hairline-dark)] pb-4">
          <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
            <Database className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>RAG Synthesis Pipeline · Verified on main</span>
          </div>
          <span className="font-tech-mono text-[10px] text-[var(--accent-gold)]">
            Groq Production Models · Source Citation Streaming
          </span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
          {RAG_FLOW_STEPS.map((step) => (
            <div
              key={step}
              className="rounded-xl border border-[var(--hairline-dark)] bg-[#0f1615] p-3.5 text-xs leading-relaxed text-[var(--ink-light-soft)]"
            >
              {step}
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Comparison Control */}
      <div className="rounded-[26px] border border-[var(--hairline-dark-strong)] bg-[#0b1010] p-4 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--hairline-dark)] pb-5">
          <div className="min-w-0 max-w-full">
            <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-gold)]">
              <Cpu className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Interactive Memory Trade-Off · 512 MB Backend Constraint</span>
            </div>
            <h3 className="font-display-grotesk mt-2 break-words text-xl font-semibold tracking-tight text-[var(--ink-light)] sm:text-3xl">
              Transformer Embeddings (~80 MB est.) vs. 128-Dim Lexical Hashing
            </h3>
            <p className="mt-2 max-w-3xl break-words text-sm leading-relaxed text-[var(--ink-light-soft)]">
              Running inside a constrained 512 MB container meant heavy neural embedding weights risked container memory spikes. On <code className="text-[var(--accent-mint)]">main</code>, ARTH adopts a zero-download 128-dimensional deterministic word-hashing representation bounded by a 50-collection LRU cache.
            </p>
          </div>

          <div
            role="group"
            aria-label="Compare embedding architectures"
            className="flex flex-wrap gap-1.5"
          >
            {(
              [
                { id: "both", label: "Side-by-Side" },
                { id: "transformer", label: "Transformer (~80 MB est.)" },
                { id: "lexical", label: "128-Dim Hashing (main)" },
              ] as { id: ComparisonFocus; label: string }[]
            ).map((btn) => {
              const selected = focus === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setFocus(btn.id)}
                  className={`rounded-full border px-3.5 py-1.5 font-tech-mono text-[10px] uppercase tracking-[0.11em] transition-colors ${
                    selected
                      ? "border-transparent bg-[var(--accent-mint)] font-semibold text-[#0b1010]"
                      : "border-[var(--hairline-dark)] bg-[#0f1615] text-[var(--ink-light-soft)] hover:text-[var(--ink-light)]"
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {(focus === "both" || focus === "transformer") && (
            <div
              className={`rounded-2xl border border-[rgba(212,188,148,0.3)] bg-[#14110c] p-5 sm:p-6 ${
                focus === "both" ? "lg:col-span-6" : "lg:col-span-12"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                  Dense Embedding Alternative
                </span>
                <span className="rounded-full border border-[rgba(212,188,148,0.35)] px-2.5 py-0.5 font-tech-mono text-[9px] uppercase text-[var(--accent-gold)]">
                  ~80 MB ONNX Estimate
                </span>
              </div>

              <h4 className="font-display-grotesk mt-3 text-xl font-semibold text-[var(--ink-light)]">
                {transformer.label}
              </h4>
              <p className="mt-1 font-tech-mono text-xs text-[var(--accent-gold)]">
                {transformer.spec}
              </p>

              <dl className="mt-4 space-y-2.5 text-xs leading-relaxed text-[var(--ink-light-soft)] sm:text-sm">
                <div>
                  <dt className="font-tech-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted-dark)]">
                    RAM &amp; Initialization Profile
                  </dt>
                  <dd className="mt-0.5">{transformer.ramProfile}</dd>
                </div>
                <div>
                  <dt className="font-tech-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted-dark)]">
                    Semantic Representation
                  </dt>
                  <dd className="mt-0.5">{transformer.semanticQuality}</dd>
                </div>
              </dl>

              <ul className="mt-4 space-y-1.5 border-t border-[rgba(212,188,148,0.2)] pt-3 text-xs text-[var(--ink-light-soft)]">
                {transformer.pros.map((p) => (
                  <li key={p} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-gold)]" aria-hidden="true" />
                    <span>{p}</span>
                  </li>
                ))}
                {transformer.cons.map((c) => (
                  <li key={c} className="flex items-start gap-2 text-[var(--accent-amber)]">
                    <Compass className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {(focus === "both" || focus === "lexical") && (
            <div
              className={`rounded-2xl border border-[rgba(139,224,197,0.4)] bg-[#0d1916] p-5 sm:p-6 ${
                focus === "both" ? "lg:col-span-6" : "lg:col-span-12"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-mint)]">
                  Verified Active Implementation (main)
                </span>
                <span className="rounded-full border border-[rgba(139,224,197,0.4)] px-2.5 py-0.5 font-tech-mono text-[9px] uppercase text-[var(--accent-mint)]">
                  128-Dim · 50 LRU
                </span>
              </div>

              <h4 className="font-display-grotesk mt-3 text-xl font-semibold text-[var(--ink-light)]">
                {lexical.label}
              </h4>
              <p className="mt-1 font-tech-mono text-xs text-[var(--accent-mint)]">
                {lexical.spec}
              </p>

              <dl className="mt-4 space-y-2.5 text-xs leading-relaxed text-[var(--ink-light-soft)] sm:text-sm">
                <div>
                  <dt className="font-tech-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted-dark)]">
                    RAM &amp; Retention Profile
                  </dt>
                  <dd className="mt-0.5">{lexical.ramProfile}</dd>
                </div>
                <div>
                  <dt className="font-tech-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-muted-dark)]">
                    Lexical Trade-Off
                  </dt>
                  <dd className="mt-0.5">{lexical.semanticQuality}</dd>
                </div>
              </dl>

              <ul className="mt-4 space-y-1.5 border-t border-[rgba(139,224,197,0.2)] pt-3 text-xs text-[var(--ink-light-soft)]">
                {lexical.pros.map((p) => (
                  <li key={p} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-mint)]" aria-hidden="true" />
                    <span>{p}</span>
                  </li>
                ))}
                {lexical.cons.map((c) => (
                  <li key={c} className="flex items-start gap-2 text-[var(--accent-gold)]">
                    <Compass className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
