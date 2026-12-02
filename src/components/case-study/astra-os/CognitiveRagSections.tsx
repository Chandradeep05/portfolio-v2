import React from "react";
import Image from "next/image";
import { BrainCircuit, Cpu, Database } from "lucide-react";
import {
  MEMORY_TIERS,
  OTPAR_PHASES,
  RAG_PIPELINE_STEPS,
} from "@/data/astra-os";
import { ApertureMedia } from "@/components/motion/ApertureMedia";
import { ImageInspectButton } from "@/components/ui/ImageInspectTrigger";

/**
 * Sections E (OTPAR Autonomous Agent) & F (Four-Tier Memory & RAG).
 * Presents cognitive loop architecture, memory coordination, and retrieval pipeline cleanly.
 */
export function CognitiveRagSections() {
  return (
    <div className="space-y-16">
      {/* ── SECTION E: OTPAR Autonomous Agent ── */}
      <section aria-labelledby="otpar-heading" className="astra-reveal-item space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--hairline-dark)] pb-5">
          <div>
            <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
              <Cpu className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>04 / Autonomous Reasoning · Bounded OTPAR Loop</span>
            </div>
            <h2
              id="otpar-heading"
              className="font-display-grotesk mt-2 text-2xl font-semibold tracking-tight text-[var(--ink-light)] sm:text-3xl"
            >
              OBSERVE → THINK → ACT → REFLECT (Max 8 Iterations)
            </h2>
          </div>

          <span className="font-tech-mono text-[10px] uppercase tracking-[0.12em] text-[var(--accent-gold)]">
            Bounded Single-Tool Iterations
          </span>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <ApertureMedia mode="scroll-once" radius="24px">
              <div className="overflow-hidden rounded-[24px] border border-[var(--hairline-dark-strong)] bg-[#0d1312]">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/images/projects/astra-os/Neural_Agent.jpeg"
                    alt="ASTRA-OS Neural Agent screen displaying top-right OBSERVE THINK ACT REFLECT indicators and Agent State panel"
                    fill
                    quality={95}
                    sizes="(max-width: 1024px) 94vw, 620px"
                    className="bg-[#060908] object-contain"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--hairline-dark)] px-4 py-3 font-tech-mono text-[11px] leading-relaxed text-[var(--ink-light-soft)]">
                  <span className="min-w-0 flex-1">
                    Neural Agent cockpit showing coarse OBSERVE · THINK · ACT · REFLECT indicators, Agent State status, and Thought Stream panel.
                  </span>
                  <ImageInspectButton
                    src="/images/projects/astra-os/Neural_Agent.jpeg"
                    alt="ASTRA-OS Neural Agent screen displaying top-right OBSERVE THINK ACT REFLECT indicators and Agent State panel"
                    title="ASTRA-OS Neural Agent"
                  />
                </div>
              </div>
            </ApertureMedia>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-6">
            {OTPAR_PHASES.map((phase) => (
              <div
                key={phase.id}
                className="flex flex-col justify-between rounded-2xl border border-[var(--hairline-dark)] bg-[#0b1010] p-5"
              >
                <div>
                  <div className="flex items-center justify-between font-tech-mono text-[10px] uppercase tracking-[0.15em]">
                    <span className="text-[var(--accent-gold)]">Phase {phase.index}</span>
                    <span className="text-[var(--accent-mint)]">{phase.id}</span>
                  </div>
                  <h3 className="font-display-grotesk mt-2 text-lg font-semibold text-[var(--ink-light)]">
                    {phase.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--ink-light-soft)] sm:text-sm">
                    {phase.summary}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--ink-muted-dark)]">
                    {phase.implementationDetail}
                  </p>
                </div>
                <div className="mt-4 border-t border-[var(--hairline-dark)] pt-2.5 font-tech-mono text-[10px] leading-relaxed text-[var(--accent-gold)]">
                  {phase.boundaryNote}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION F: Four-Tier Memory & RAG ── */}
      <section aria-labelledby="memory-rag-heading" className="astra-reveal-item space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--hairline-dark)] pb-5">
          <div>
            <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
              <Database className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>05 / Four-Tier Memory &amp; Grounded Retrieval (RAG)</span>
            </div>
            <h2
              id="memory-rag-heading"
              className="font-display-grotesk mt-2 text-2xl font-semibold tracking-tight text-[var(--ink-light)] sm:text-3xl"
            >
              Persistent Workspace Context &amp; Scoped Document Retrieval
            </h2>
          </div>

          <span className="font-tech-mono text-[10px] uppercase tracking-[0.12em] text-[var(--accent-gold)]">
            Local Ollama Embeddings &amp; Optional CrossEncoder
          </span>
        </div>

        {/* 4 Memory Layers */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {MEMORY_TIERS.map((tier) => (
            <div
              key={tier.id}
              className="flex flex-col justify-between rounded-2xl border border-[var(--hairline-dark)] bg-[#0b1010] p-5"
            >
              <div>
                <div className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-mint)]">
                  {tier.tier}
                </div>
                <div className="mt-1.5 font-tech-mono text-xs text-[var(--accent-gold)]">
                  {tier.storage}
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[var(--ink-light-soft)] sm:text-sm">
                  {tier.role}
                </p>
              </div>
              <div className="mt-4 border-t border-[var(--hairline-dark)] pt-2.5 text-[11px] leading-relaxed text-[var(--ink-muted-dark)]">
                {tier.designNote}
              </div>
            </div>
          ))}
        </div>

        {/* RAG Document Ingestion & Retrieval Pipeline */}
        <div className="rounded-[24px] border border-[var(--hairline-dark-strong)] bg-[#0b1010] p-5 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--hairline-dark)] pb-4">
            <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-gold)]">
              <BrainCircuit className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Document Pipeline: Ingestion → Chunking → Reranking → Assembly</span>
            </div>
            <span className="font-tech-mono text-[10px] uppercase tracking-[0.11em] text-[var(--accent-mint)]">
              Local Vector Index + Budget Pruning
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
            {RAG_PIPELINE_STEPS.map((st) => (
              <div
                key={st.step}
                className="flex flex-col justify-between rounded-2xl border border-[var(--hairline-dark)] bg-[#0f1615] p-4"
              >
                <div>
                  <div className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-mint)]">
                    Stage {st.step}
                  </div>
                  <h3 className="font-display-grotesk mt-1 text-base font-semibold text-[var(--ink-light)]">
                    {st.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[var(--ink-light-soft)]">
                    {st.detail}
                  </p>
                </div>
                <div className="mt-3 border-t border-[var(--hairline-dark)] pt-2 font-tech-mono text-[10px] text-[var(--accent-gold)]">
                  {st.designRole}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Memory_Cortex.jpeg & Knowledge_base.jpeg */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="overflow-hidden rounded-[22px] border border-[var(--hairline-dark-strong)] bg-[#0d1312]">
            <div className="relative aspect-[16/9] w-full">
              <Image
                src="/images/projects/astra-os/Memory_Cortex.jpeg"
                alt="ASTRA-OS Memory Cortex UI showing persistent episodes, task success rate, SQLite engine, and episodic log items"
                fill
                quality={95}
                sizes="(max-width: 768px) 94vw, (max-width: 1280px) 48vw, 620px"
                className="bg-[#060908] object-contain"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--hairline-dark)] px-4 py-3 font-tech-mono text-[11px] leading-relaxed text-[var(--ink-light-soft)]">
              <span className="min-w-0 flex-1">
                Memory Cortex — SQLite-backed Episodic Memory browser and persistent execution history.
              </span>
              <ImageInspectButton
                src="/images/projects/astra-os/Memory_Cortex.jpeg"
                alt="ASTRA-OS Memory Cortex UI showing persistent episodes, task success rate, SQLite engine, and episodic log items"
                title="ASTRA-OS Memory Cortex"
              />
            </div>
          </div>

          <div className="overflow-hidden rounded-[22px] border border-[var(--hairline-dark-strong)] bg-[#0d1312]">
            <div className="relative aspect-[16/9] w-full">
              <Image
                src="/images/projects/astra-os/Knowledge_base.jpeg"
                alt="ASTRA-OS Knowledge Base Document Manager showing upload dropzone, vector chunks count, and per-document RAG retrieval toggles"
                fill
                quality={95}
                sizes="(max-width: 768px) 94vw, (max-width: 1280px) 48vw, 620px"
                className="bg-[#060908] object-contain"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--hairline-dark)] px-4 py-3 font-tech-mono text-[11px] leading-relaxed text-[var(--ink-light-soft)]">
              <span className="min-w-0 flex-1">
                Knowledge Base — Multi-format workspace documents, indexed vector chunk counts, and per-document RAG toggles.
              </span>
              <ImageInspectButton
                src="/images/projects/astra-os/Knowledge_base.jpeg"
                alt="ASTRA-OS Knowledge Base Document Manager showing upload dropzone, vector chunks count, and per-document RAG retrieval toggles"
                title="ASTRA-OS Knowledge Base"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
