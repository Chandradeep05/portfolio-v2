"use client";

import React, { useState } from "react";
import { ArrowRight, Compass, Cpu, GitBranch, Layers, Route, Server } from "lucide-react";
import {
  ARCHITECTURE_LAYERS,
  INTENT_CLASSES,
  REPRESENTATIVE_BYPASSES,
  type BoundaryType,
} from "@/data/astra-os";
import { Globe, HardDrive } from "lucide-react";

function LayerBoundaryBadge({
  boundary,
  label,
}: {
  boundary: BoundaryType;
  label: string;
}) {
  const config = {
    local: {
      style: "border-[rgba(139,224,197,0.35)] bg-[#0e231d] text-[var(--accent-mint)]",
      Icon: HardDrive,
    },
    hybrid: {
      style: "border-[rgba(212,188,148,0.35)] bg-[#1b1711] text-[var(--accent-gold)]",
      Icon: Layers,
    },
    external: {
      style: "border-[rgba(229,169,109,0.4)] bg-[#22160f] text-[var(--accent-amber)]",
      Icon: Globe,
    },
  }[boundary];

  const { style, Icon } = config;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-tech-mono text-[10px] uppercase tracking-[0.11em] ${style}`}
    >
      <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
}

/**
 * Interactive responsive topology and intent-routing explorer for Sections C & D.
 */
export function ArchitectureExplorer() {
  const [selectedLayerId, setSelectedLayerId] = useState<string>(ARCHITECTURE_LAYERS[0].id);
  const [selectedIntentId, setSelectedIntentId] = useState<string>(INTENT_CLASSES[0].id);

  const activeLayer =
    ARCHITECTURE_LAYERS.find((layer) => layer.id === selectedLayerId) ?? ARCHITECTURE_LAYERS[0];
  const activeIntent =
    INTENT_CLASSES.find((item) => item.id === selectedIntentId) ?? INTENT_CLASSES[0];

  return (
    <div className="space-y-14">
      {/* ── Interactive System Architecture ── */}
      <div className="rounded-[24px] border border-[var(--hairline-dark-strong)] bg-[#0b1010] p-4 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--hairline-dark)] pb-5">
          <div className="min-w-0 max-w-full">
            <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
              <Layers className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>02 / System Architecture · Six-Layer Interactive Topology</span>
            </div>
            <h2 className="font-display-grotesk mt-2 break-words text-2xl font-semibold tracking-tight text-[var(--ink-light)] sm:text-3xl">
              Local Execution Core &amp; Explicit External Boundaries
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-light-soft)]">
              Inspect any runtime layer to trace how requests flow from the Next.js cockpit to local SQLite and ChromaDB stores—and where external network boundaries begin.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <LayerBoundaryBadge boundary="local" label="Local Host" />
            <LayerBoundaryBadge boundary="external" label="Outbound Network" />
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Layer Stack Buttons */}
          <div
            role="region"
            aria-label="System architecture layers"
            className="flex flex-col gap-2.5 lg:col-span-5"
          >
            {ARCHITECTURE_LAYERS.map((layer) => {
              const selected = layer.id === activeLayer.id;
              return (
                <button
                  key={layer.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setSelectedLayerId(layer.id)}
                  className={`group flex w-full items-start justify-between gap-3 rounded-2xl border p-4 text-left transition-all duration-300 ease-[var(--ease-master)] ${
                    selected
                      ? "border-[var(--accent-mint)] bg-[#11201d] text-[var(--ink-light)]"
                      : "border-[var(--hairline-dark)] bg-[#0d1312] text-[var(--ink-light-soft)] hover:border-[var(--hairline-dark-strong)]"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.14em]">
                      <span className={selected ? "text-[var(--accent-mint)]" : "text-[var(--accent-gold)]"}>
                        Layer {layer.order}
                      </span>
                      <span className="text-[var(--ink-muted-dark)]">·</span>
                      <span className="truncate text-[var(--ink-muted-dark)]">{layer.boundaryLabel}</span>
                    </div>
                    <div className="font-display-grotesk mt-1 text-base font-semibold text-[var(--ink-light)]">
                      {layer.name}
                    </div>
                  </div>

                  <ArrowRight
                    className={`mt-1 h-4 w-4 shrink-0 transition-transform ${
                      selected
                        ? "translate-x-0.5 text-[var(--accent-mint)]"
                        : "text-[var(--ink-muted-dark)] opacity-50 group-hover:opacity-100"
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Focused Layer Inspector */}
          <div
            aria-live="polite"
            className="flex flex-col justify-between rounded-2xl border border-[var(--hairline-dark)] bg-[#0f1615] p-5 sm:p-7 lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--hairline-dark)] pb-4">
                <span className="font-tech-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent-gold)]">
                  Layer {activeLayer.order} Specification
                </span>
                <LayerBoundaryBadge boundary={activeLayer.boundary} label={activeLayer.boundaryLabel} />
              </div>

              <h3 className="font-display-grotesk mt-4 text-2xl font-semibold text-[var(--ink-light)]">
                {activeLayer.name}
              </h3>
              <p className="mt-2.5 text-sm leading-[1.7] text-[var(--ink-light-soft)] sm:text-[15px]">
                {activeLayer.summary}
              </p>

              <div className="mt-5">
                <div className="font-tech-mono text-[10px] uppercase tracking-[0.15em] text-[var(--accent-mint)]">
                  Core Components &amp; Responsibilities
                </div>
                <ul className="mt-2.5 space-y-2">
                  {activeLayer.components.map((comp) => (
                    <li
                      key={comp}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--ink-light-soft)] sm:text-sm"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent-mint)]" aria-hidden="true" />
                      <span>{comp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5">
                <div className="font-tech-mono text-[10px] uppercase tracking-[0.15em] text-[var(--ink-muted-dark)]">
                  Key Technologies
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {activeLayer.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-[var(--hairline-dark)] bg-[#0b1010] px-2.5 py-1 font-tech-mono text-[10px] uppercase tracking-[0.08em] text-[var(--ink-light)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-xl border border-[rgba(212,188,148,0.28)] bg-[#14120c] p-4">
              <div className="flex items-center gap-1.5 font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Scope &amp; Architectural Considerations</span>
              </div>
              <ul className="mt-2 space-y-1.5">
                {activeLayer.considerations.map((note) => (
                  <li key={note} className="text-xs leading-relaxed text-[var(--ink-light-soft)]">
                    · {note}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* ── Intent Routing & Execution Bypasses ── */}
      <div className="rounded-[24px] border border-[var(--hairline-dark-strong)] bg-[#0b1010] p-4 sm:p-8">
        <div className="border-b border-[var(--hairline-dark)] pb-5">
          <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
            <Route className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>03 / Intent Routing &amp; Fast-Path Bypasses</span>
          </div>
          <h2 className="font-display-grotesk mt-2 break-words text-2xl font-semibold tracking-tight text-[var(--ink-light)] sm:text-3xl">
            Request Flow: Intent Split → Classifier → Bypass or OTPAR
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--ink-light-soft)]">
            A conservative 2-way query splitter feeds a deterministic regex classifier with an optional LLM fallback. Only genuinely multi-step requests enter the iterative OTPAR loop; single-purpose intents route through fast bypass handlers.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { step: "1. Intent Split", sub: "Conservative 2-way compound split", tag: "Deterministic" },
              { step: "2. Regex Classifier", sub: "6 structured QueryClass categories", tag: "Sub-millisecond" },
              { step: "3. LLM Fallback", sub: "Optional plain-text model classification", tag: "Ollama Adapter" },
              { step: "4. Route Dispatch", sub: "Fast-Path Bypass or OTPAR Loop", tag: "Bounded Flow" },
            ].map((node) => (
              <div
                key={node.step}
                className="rounded-xl border border-[var(--hairline-dark)] bg-[#0f1615] px-3.5 py-3"
              >
                <div className="font-tech-mono text-[10px] uppercase tracking-[0.12em] text-[var(--accent-gold)]">
                  {node.tag}
                </div>
                <div className="font-display-grotesk mt-1 text-sm font-semibold text-[var(--ink-light)]">
                  {node.step}
                </div>
                <div className="mt-0.5 text-xs text-[var(--ink-light-soft)]">{node.sub}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive 6-Class Inspector */}
        <div className="mt-6">
          <div className="font-tech-mono text-[10px] uppercase tracking-[0.15em] text-[var(--ink-muted-dark)]">
            Select Implemented Intent Category
          </div>
          <div
            role="tablist"
            aria-label="Intent categories"
            className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6"
          >
            {INTENT_CLASSES.map((item) => {
              const selected = item.id === activeIntent.id;
              return (
                <button
                  key={item.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setSelectedIntentId(item.id)}
                  className={`rounded-xl border px-3 py-2.5 text-left transition-colors ${
                    selected
                      ? "border-[var(--accent-mint)] bg-[#11221e] text-[var(--ink-light)]"
                      : "border-[var(--hairline-dark)] bg-[#0d1312] text-[var(--ink-muted-dark)] hover:text-[var(--ink-light)]"
                  }`}
                >
                  <div className="font-tech-mono text-[10px] uppercase tracking-[0.08em] text-[var(--accent-mint)]">
                    {item.id}
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-[var(--ink-light)]">
                    {item.label}
                  </div>
                </button>
              );
            })}
          </div>

          <div
            role="tabpanel"
            aria-live="polite"
            className="mt-4 rounded-2xl border border-[var(--hairline-dark)] bg-[#0f1615] p-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                  {activeIntent.routeTarget}
                </span>
                <h3 className="font-display-grotesk mt-1 text-xl font-semibold text-[var(--ink-light)]">
                  {activeIntent.id} — {activeIntent.bypassName}
                </h3>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-[var(--hairline-dark)] bg-[#090d0c] p-3.5 font-tech-mono text-xs text-[var(--accent-mint)]">
              Example prompt: &ldquo;{activeIntent.examplePrompt}&rdquo;
            </div>

            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-light-soft)]">
              {activeIntent.routeSummary}
            </p>
          </div>
        </div>

        {/* Representative Bypasses */}
        <div className="mt-8 border-t border-[var(--hairline-dark)] pt-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-gold)]">
              <GitBranch className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Representative Fast-Path Bypasses</span>
            </div>
            <span className="inline-flex items-center gap-1.5 font-tech-mono text-[10px] text-[var(--ink-muted-dark)]">
              <Cpu className="h-3 w-3" aria-hidden="true" />
              Avoids full OTPAR loop latency
            </span>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {REPRESENTATIVE_BYPASSES.map((bp) => (
              <div
                key={bp.name}
                className="flex flex-col justify-between rounded-2xl border border-[var(--hairline-dark)] bg-[#0e1413] p-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-display-grotesk text-base font-semibold text-[var(--ink-light)]">
                      {bp.name}
                    </h4>
                    <Server className="h-3.5 w-3.5 shrink-0 text-[var(--accent-mint)]" aria-hidden="true" />
                  </div>
                  <div className="mt-1 font-tech-mono text-[10px] uppercase tracking-[0.08em] text-[var(--accent-gold)]">
                    {bp.trigger}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--ink-light-soft)]">
                    {bp.mechanism}
                  </p>
                </div>
                <div className="mt-3 border-t border-[var(--hairline-dark)] pt-2.5 text-[11px] leading-relaxed text-[var(--accent-mint)]">
                  {bp.benefit}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
