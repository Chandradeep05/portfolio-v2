"use client";

import React, { useState } from "react";
import { Braces, Database, Eye, ShieldAlert } from "lucide-react";
import {
  CONTEXT_PACKAGE_HUMAN_VIEW,
  CONTEXT_PACKAGE_JSON_EXAMPLE,
  PERSISTENT_MEMORY_STORY,
} from "@/data/anvaya";

/**
 * Section 8: Persistent Graph Memory two-session continuity storyboard.
 * Framed accurately as a verified backend/API workflow against encode/databases.
 */
export function PersistentMemoryStoryboard() {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[var(--hairline-dark)] bg-[#0c1412] px-4 py-2.5">
        <span className="font-tech-mono text-[10px] uppercase tracking-[0.15em] text-[var(--accent-mint)]">
          Verified Backend / API Two-Session Constraint Continuity Workflow (encode/databases)
        </span>
        <span className="font-tech-mono text-[10px] text-[var(--accent-gold)]">
          Action → RESULTED_IN → Constraint → APPLIES_TO → Person
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        {PERSISTENT_MEMORY_STORY.map((stage, idx) => (
          <article
            key={stage.sessionLabel}
            className="flex min-w-0 flex-col justify-between rounded-[22px] border border-[var(--hairline-dark-strong)] bg-[#0b1110] p-5"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-mint)]">
                  {stage.sessionLabel}
                </span>
                <span className="font-tech-mono text-[10px] text-[var(--ink-muted-dark)]">
                  0{idx + 1}
                </span>
              </div>
              <h4 className="font-display-grotesk mt-2 text-lg font-semibold leading-snug text-[var(--ink-light)]">
                {stage.headline}
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-[var(--ink-light-soft)]">
                {stage.narrative}
              </p>

              <div className="mt-4 space-y-2">
                {stage.rankedResult.map((row) => (
                  <div
                    key={row.name}
                    className={`rounded-xl border px-3 py-2 ${
                      row.status === "Constrained" || row.status === "Filtered Out"
                        ? "border-[#5d4a23] bg-[#18140b]"
                        : "border-[#25493f] bg-[#0b1815]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-display-grotesk text-xs font-semibold text-[var(--ink-light)]">
                        {row.rank} · {row.name}
                      </span>
                      <span
                        className={`font-tech-mono text-[9px] uppercase ${
                          row.status === "Constrained" || row.status === "Filtered Out"
                            ? "text-[var(--accent-gold)]"
                            : "text-[var(--accent-mint)]"
                        }`}
                      >
                        {row.status}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-[var(--ink-light-soft)]">{row.note}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-[var(--hairline-dark)] bg-[#070b0a] p-2.5">
              <code className="block break-words font-tech-mono text-[10px] leading-relaxed text-[#92b0a9]">
                {stage.cypherExcerpt}
              </code>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

/**
 * Section 9: Bounded Context Package viewer with Human Readout vs JSON toggle.
 */
export function ContextPackageTogglePanel() {
  const [mode, setMode] = useState<"human" | "json">("human");

  return (
    <div className="rounded-[24px] border border-[var(--hairline-dark-strong)] bg-[#0a100f] p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--hairline-dark)] pb-4">
        <div>
          <span className="font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
            ContextPackageService Contract (Depth 1–5 · Provenance + Truncation Guard)
          </span>
          <p className="mt-0.5 text-xs text-[var(--ink-light-soft)]">
            Schema verified against <code className="text-[var(--ink-light)]">ContextPackage</code> Pydantic model.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-[#5d4f2c] bg-[#17140b] px-3 py-1 font-tech-mono text-[10px] uppercase tracking-[0.12em] text-[var(--accent-gold)]">
            Illustrative example — not a captured live response.
          </span>

          <div
            className="inline-flex rounded-full border border-[var(--hairline-dark-strong)] bg-[#0d1413] p-0.5"
            role="group"
            aria-label="Context Package Format Toggle"
          >
            <button
              type="button"
              onClick={() => setMode("human")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-tech-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                mode === "human"
                  ? "bg-[var(--accent-mint)] text-[var(--ink-dark)] font-semibold"
                  : "text-[var(--ink-light-soft)] hover:text-[var(--ink-light)]"
              }`}
            >
              <Eye className="h-3 w-3" aria-hidden="true" />
              <span>Human Summary</span>
            </button>
            <button
              type="button"
              onClick={() => setMode("json")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-tech-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                mode === "json"
                  ? "bg-[var(--accent-mint)] text-[var(--ink-dark)] font-semibold"
                  : "text-[var(--ink-light-soft)] hover:text-[var(--ink-light)]"
              }`}
            >
              <Braces className="h-3 w-3" aria-hidden="true" />
              <span>JSON Schema</span>
            </button>
          </div>
        </div>
      </div>

      {mode === "human" ? (
        <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="min-w-0 space-y-4 lg:col-span-7">
            <div className="rounded-2xl border border-[var(--hairline-dark)] bg-[#0d1514] p-4">
              <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-mint)]">
                <Database className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>
                  Subject: {CONTEXT_PACKAGE_HUMAN_VIEW.repository} ·{" "}
                  {CONTEXT_PACKAGE_HUMAN_VIEW.subject}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-light-soft)]">
                {CONTEXT_PACKAGE_HUMAN_VIEW.summary}
              </p>
              <div className="mt-3 flex flex-wrap gap-2 font-tech-mono text-[10px]">
                <span className="rounded bg-[#11241f] px-2.5 py-1 text-[var(--accent-mint)]">
                  depth: {CONTEXT_PACKAGE_HUMAN_VIEW.depth} (range 1–5)
                </span>
                <span className="rounded bg-[#111918] px-2.5 py-1 text-[var(--ink-light)]">
                  truncated: {String(CONTEXT_PACKAGE_HUMAN_VIEW.truncated)}
                </span>
                <span className="rounded bg-[#111918] px-2.5 py-1 text-[var(--ink-light)]">
                  is_stale: {String(CONTEXT_PACKAGE_HUMAN_VIEW.freshness.isStale)}
                </span>
              </div>
            </div>

            <div className="rounded-2xl border border-[var(--hairline-dark)] bg-[#0d1514] p-4">
              <div className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted-dark)]">
                Graph-Derived Architecture Boundaries &amp; Limitations
              </div>
              <ul className="mt-2 space-y-1.5 text-xs text-[var(--ink-light-soft)]">
                {CONTEXT_PACKAGE_HUMAN_VIEW.limitations.map((lim) => (
                  <li key={lim} className="flex items-start gap-2">
                    <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-gold)]" aria-hidden="true" />
                    <span>{lim}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="min-w-0 space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-[var(--hairline-dark)] bg-[#0d1514] p-4">
              <div className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-mint)]">
                Freshness &amp; Important Files
              </div>
              <code className="mt-2 block break-all font-tech-mono text-[10px] text-[var(--ink-muted-dark)]">
                HEAD: {CONTEXT_PACKAGE_HUMAN_VIEW.freshness.headSha}
              </code>
              <ul className="mt-2.5 space-y-1.5 font-tech-mono text-xs text-[var(--ink-light)]">
                {CONTEXT_PACKAGE_HUMAN_VIEW.importantFiles.map((file) => (
                  <li key={file} className="break-all rounded bg-[#090f0e] px-2.5 py-1.5">
                    {file}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#5d4a23] bg-[#161209] p-4">
              <div className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                Bundled Persistent Constraints
              </div>
              <ul className="mt-2 space-y-1 text-xs text-[#ebd9ad]">
                {CONTEXT_PACKAGE_HUMAN_VIEW.constraints.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-5 overflow-hidden rounded-2xl border border-[var(--hairline-dark)] bg-[#060a09] p-4">
          <pre className="max-h-[420px] overflow-auto whitespace-pre-wrap break-words font-tech-mono text-[11px] leading-relaxed text-[#a8cec2]">
            {JSON.stringify(CONTEXT_PACKAGE_JSON_EXAMPLE, null, 2)}
          </pre>
        </div>
      )}
    </div>
  );
}
