"use client";

import React, { useState } from "react";
import { AlignCenter, AlignLeft, AlignRight, FileSpreadsheet, MailCheck, Send } from "lucide-react";
import { CSV_EXAMPLES, DISPATCH_PIPELINE_STEPS } from "@/data/innovahub";

const PDF_WIDTH = 842;
const PDF_HEIGHT = 595;

/**
 * Interactive Section 5 explorer demonstrating renderEngine.js top-left CSS to
 * bottom-left PDF coordinate transformation (y = height - field.y) and csvParser normalization.
 */
export function CoordinateMapperExplorer() {
  const [fieldX, setFieldX] = useState(421);
  const [fieldY, setFieldY] = useState(265);
  const [align, setAlign] = useState<"left" | "center" | "right">("center");
  const [csvId, setCsvId] = useState<string>(CSV_EXAMPLES[0].id);

  const pdfY = PDF_HEIGHT - fieldY;
  const activeCsv = CSV_EXAMPLES.find((c) => c.id === csvId) ?? CSV_EXAMPLES[0];

  return (
    <div className="rounded-[24px] border border-[var(--hairline-dark-strong)] bg-[#0a100f] p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--hairline-dark)] pb-4">
        <div>
          <span className="font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
            Interactive DocEngine Coordinate &amp; CSV Explorer
          </span>
          <p className="mt-0.5 text-xs text-[var(--ink-light-soft)]">
            Demonstrates <code className="text-[var(--ink-light)]">renderEngine.js:158</code> (
            <code className="text-[var(--accent-mint)]">y = height - field.y</code>) and{" "}
            <code className="text-[var(--ink-light)]">csvParser.js</code> header resolution.
          </p>
        </div>
        <span className="rounded-full border border-[#5d4f2c] bg-[#17140b] px-3 py-1 font-tech-mono text-[10px] uppercase tracking-[0.12em] text-[var(--accent-gold)]">
          Interactive architecture demonstration — not a live backend run.
        </span>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Coordinate Canvas Mapper */}
        <div className="min-w-0 space-y-4 rounded-2xl border border-[var(--hairline-dark)] bg-[#0d1514] p-5 lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-mint)]">
              HTML5 Canvas (842×595) → pdf-lib Page
            </span>
            <div className="flex items-center gap-1" role="group" aria-label="Text alignment">
              {(
                [
                  { id: "left", icon: AlignLeft },
                  { id: "center", icon: AlignCenter },
                  { id: "right", icon: AlignRight },
                ] as const
              ).map((item) => {
                const Icon = item.icon;
                const active = align === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setAlign(item.id)}
                    aria-label={`Align ${item.id}`}
                    className={`rounded-lg border p-1.5 transition-colors ${
                      active
                        ? "border-[var(--accent-mint)] bg-[#112822] text-[var(--accent-mint)]"
                        : "border-[var(--hairline-dark)] bg-[#0a100f] text-[var(--ink-light-soft)]"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Scaled A4 Preview Plate */}
          <div className="relative aspect-[842/595] w-full overflow-hidden rounded-xl border border-[#295348] bg-[#070d0c]">
            <div className="absolute top-2 left-2.5 font-tech-mono text-[9px] text-[var(--ink-muted-dark)]">
              Canvas Origin (0, 0) ↓
            </div>
            <div className="absolute bottom-2 left-2.5 font-tech-mono text-[9px] text-[var(--accent-gold)]">
              ↑ pdf-lib Origin (0, 0)
            </div>
            <div
              className="absolute whitespace-nowrap font-display-grotesk text-xs font-semibold text-[var(--accent-mint)] sm:text-sm"
              style={{
                left: `${(fieldX / PDF_WIDTH) * 100}%`,
                top: `${(fieldY / PDF_HEIGHT) * 100}%`,
                transform:
                  align === "center"
                    ? "translate(-50%, -50%)"
                    : align === "right"
                    ? "translate(-100%, -50%)"
                    : "translate(0%, -50%)",
              }}
            >
              Aarav Mehta
            </div>
          </div>

          {/* Sliders */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="block text-xs">
              <span className="flex justify-between font-tech-mono text-[10px] text-[var(--ink-light-soft)]">
                <span>CSS X</span>
                <span>{fieldX}px</span>
              </span>
              <input
                type="range"
                min={140}
                max={700}
                value={fieldX}
                onChange={(e) => setFieldX(Number(e.target.value))}
                className="mt-1 w-full accent-[#5ce1b8]"
              />
            </label>
            <label className="block text-xs">
              <span className="flex justify-between font-tech-mono text-[10px] text-[var(--ink-light-soft)]">
                <span>CSS Y (top-left)</span>
                <span>{fieldY}px</span>
              </span>
              <input
                type="range"
                min={90}
                max={500}
                value={fieldY}
                onChange={(e) => setFieldY(Number(e.target.value))}
                className="mt-1 w-full accent-[#5ce1b8]"
              />
            </label>
          </div>

          <div className="rounded-xl border border-[var(--hairline-dark)] bg-[#080e0d] px-3.5 py-2.5 font-tech-mono text-[11px] text-[var(--ink-light-soft)]">
            Output <code className="text-[var(--accent-gold)]">pdf-lib</code> drawText:{" "}
            <code className="text-[var(--accent-mint)]">
              align=&quot;{align}&quot;, y = {PDF_HEIGHT} - {fieldY} = {pdfY}
            </code>
          </div>
        </div>

        {/* Right: CSV Header Normalization */}
        <div className="min-w-0 space-y-4 rounded-2xl border border-[var(--hairline-dark)] bg-[#0d1514] p-5 lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-mint)]">
              <FileSpreadsheet className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>CSV Header Normalization &amp; ID Seeding</span>
            </div>
            <div className="flex gap-1.5" role="group" aria-label="CSV header scenario">
              {CSV_EXAMPLES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setCsvId(item.id)}
                  className={`rounded-full border px-2.5 py-1 font-tech-mono text-[9.5px] uppercase transition-colors ${
                    item.id === activeCsv.id
                      ? "border-[var(--accent-mint)] bg-[#102620] text-[var(--accent-mint)]"
                      : "border-[var(--hairline-dark)] bg-[#090f0e] text-[var(--ink-light-soft)]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3 text-xs">
            <div className="rounded-xl border border-[var(--hairline-dark)] bg-[#090f0e] p-3">
              <span className="font-tech-mono text-[9.5px] uppercase tracking-[0.12em] text-[var(--ink-muted-dark)]">
                Raw Uploaded CSV Headers
              </span>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {activeCsv.rawColumns.map((col) => (
                  <span
                    key={col}
                    className="rounded border border-[var(--hairline-dark)] bg-[#121918] px-2 py-0.5 font-tech-mono text-[10px] text-[var(--ink-light-soft)]"
                  >
                    {col}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-[#285449] bg-[#0a1814] p-3">
              <span className="font-tech-mono text-[9.5px] uppercase tracking-[0.12em] text-[var(--accent-mint)]">
                Normalized snake_case Keys &amp; Resolved Recipient Key
              </span>
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {activeCsv.normalizedKeys.map((k) => {
                  const chosen = k === activeCsv.selectedEmailColumn;
                  return (
                    <span
                      key={k}
                      className={`rounded border px-2 py-0.5 font-tech-mono text-[10px] ${
                        chosen
                          ? "border-[var(--accent-mint)] bg-[#123027] font-semibold text-[var(--accent-mint)]"
                          : "border-[var(--hairline-dark)] bg-[#0e1514] text-[var(--ink-light)]"
                      }`}
                    >
                      {k}
                      {chosen ? " ★" : ""}
                    </span>
                  );
                })}
              </div>
              <p className="mt-2 text-[11px] leading-relaxed text-[var(--ink-light-soft)]">
                {activeCsv.ruleApplied}
              </p>
            </div>

            <div className="rounded-xl border border-[var(--hairline-dark)] bg-[#090f0e] p-3">
              <span className="font-tech-mono text-[9.5px] uppercase tracking-[0.12em] text-[var(--accent-gold)]">
                Adaptive Zero-Padded Document IDs (documentIdGenerator.js)
              </span>
              <div className="mt-1.5 flex flex-wrap gap-2">
                {activeCsv.generatedIds.map((id) => (
                  <code
                    key={id}
                    className="rounded bg-[#1a1810] px-2.5 py-1 font-tech-mono text-[11px] text-[var(--accent-gold)]"
                  >
                    {id}
                  </code>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Interactive 5-phase DocEngine bulk dispatch, Brevo retry & stale-lock recovery stepper.
 */
export function BulkDispatchExplorer() {
  const [stepIdx, setStepIdx] = useState(0);
  const current = DISPATCH_PIPELINE_STEPS[stepIdx] ?? DISPATCH_PIPELINE_STEPS[0];

  return (
    <div className="rounded-[24px] border border-[var(--hairline-dark-strong)] bg-[#0a100f] p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--hairline-dark)] pb-4">
        <div>
          <span className="font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
            Async Bulk Dispatch, Brevo Retry &amp; Stale-Lock Recovery Pipeline
          </span>
          <p className="mt-0.5 text-xs text-[var(--ink-light-soft)]">
            Engineered to overcome Render SMTP port 465 blocks, IPv6 timeouts, and crashed background locks.
          </p>
        </div>
        <span className="rounded-full border border-[#5d4f2c] bg-[#17140b] px-3 py-1 font-tech-mono text-[10px] uppercase tracking-[0.12em] text-[var(--accent-gold)]">
          Source-verified execution model
        </span>
      </div>

      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Dispatch pipeline steps">
        {DISPATCH_PIPELINE_STEPS.map((item, idx) => {
          const active = idx === stepIdx;
          return (
            <button
              key={item.step}
              type="button"
              onClick={() => setStepIdx(idx)}
              className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 font-tech-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                active
                  ? "border-[var(--accent-mint)] bg-[#0f251f] text-[var(--accent-mint)]"
                  : "border-[var(--hairline-dark)] bg-[#0d1413] text-[var(--ink-light-soft)] hover:text-[var(--ink-light)]"
              }`}
            >
              {idx === 3 ? (
                <MailCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <Send className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              )}
              <span>
                {item.step} · {item.phase}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-5 rounded-2xl border border-[var(--hairline-dark)] bg-[#0d1514] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="font-display-grotesk text-xl font-semibold text-[var(--ink-light)]">
            Phase {current.step}: {current.phase}
          </h4>
          <code className="break-all rounded bg-[#11241f] px-2.5 py-1 font-tech-mono text-[11px] text-[var(--accent-mint)]">
            {current.endpoint}
          </code>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-[var(--ink-light-soft)]">
          {current.detail}
        </p>
      </div>
    </div>
  );
}
