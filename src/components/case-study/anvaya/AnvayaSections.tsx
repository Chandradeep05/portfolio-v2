import React from "react";
import { Award, CheckCircle2, Compass, GitCommit, Layers, ShieldCheck, XCircle } from "lucide-react";
import {
  ANVAYA_MEDIA_SLOTS,
  ANVAYA_META,
  ENGINEERING_DECISIONS,
  PROBLEM_CONTRASTS,
  SCOPE_BOUNDARIES,
  VERIFICATION_EVIDENCE_CARDS,
  VERIFIED_REPO_BENCHMARKS,
} from "@/data/anvaya";
import { ApertureMedia } from "@/components/motion/ApertureMedia";
import {
  PropertyGraphSchemaDiagram,
  SystemArchitectureTrustLoop,
} from "./AnvayaArchitectureDiagrams";
import { AnvayaScreenshotFrame } from "./AnvayaScreenshotFrame";
import {
  ActionLifecycleExplorer,
  EvidenceVerificationPlayground,
} from "./EvidenceAndActionExplorers";
import { GraphImpactExplorer } from "./GraphImpactExplorer";
import {
  ContextPackageTogglePanel,
  PersistentMemoryStoryboard,
} from "./MemoryAndContextSection";

function SectionHeader({
  num,
  eyebrow,
  title,
  lead,
}: {
  num: string;
  eyebrow: string;
  title: string;
  lead?: string;
}) {
  return (
    <div className="mb-8 max-w-4xl">
      <div className="font-tech-mono text-[11px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
        {num} / {eyebrow}
      </div>
      <h2 className="font-display-grotesk mt-2 text-[clamp(1.75rem,3.6vw,3rem)] leading-[1.06] font-bold tracking-[-0.03em] text-[var(--ink-light)]">
        {title}
      </h2>
      {lead && (
        <p className="mt-3 text-sm leading-relaxed text-[var(--ink-light-soft)] sm:text-base">
          {lead}
        </p>
      )}
    </div>
  );
}

/**
 * Sections 02–12 + Certificate Verification for /anvaya.
 */
export function AnvayaSections() {
  return (
    <div className="space-y-24">
      {/* ── SECTION 02: THE PROBLEM ── */}
      <section className="anv-reveal-item" id="problem">
        <SectionHeader
          num="02"
          eyebrow="The Engineering Problem"
          title="Repository history contains knowledge that code search alone cannot answer."
          lead="When engineering assistants rely solely on static file snapshots or flat vector chunks, they lose historical coupling, commit evidence, and human constraints."
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {PROBLEM_CONTRASTS.map((card) => (
            <article
              key={card.id}
              className="flex min-w-0 flex-col justify-between rounded-[22px] border border-[var(--hairline-dark-strong)] bg-[#0b1110] p-6"
            >
              <div>
                <h3 className="font-display-grotesk text-lg font-semibold text-[var(--ink-light)]">
                  {card.label}
                </h3>
                <div className="mt-4 space-y-3 text-xs leading-relaxed sm:text-sm">
                  <div className="rounded-xl border border-[var(--hairline-dark)] bg-[#14100d] p-3.5">
                    <span className="block font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                      Where Flat Search Breaks
                    </span>
                    <p className="mt-1 text-[var(--ink-light-soft)]">{card.limitation}</p>
                  </div>
                  <div className="rounded-xl border border-[#254b40] bg-[#0a1814] p-3.5">
                    <span className="block font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-mint)]">
                      Anvaya Property Graph Solution
                    </span>
                    <p className="mt-1 text-[var(--ink-light)]">{card.graphAdvantage}</p>
                  </div>
                </div>
              </div>

              <div className="mt-4 border-t border-[var(--hairline-dark)] pt-3">
                <span className="block font-tech-mono text-[9px] uppercase tracking-[0.14em] text-[var(--ink-muted-dark)]">
                  Example Query
                </span>
                <p className="font-editorial-serif mt-0.5 text-sm italic text-[var(--accent-mint)]">
                  “{card.exampleQuestion}”
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── SECTION 03: SYSTEM ARCHITECTURE & TRUST LOOP ── */}
      <section className="anv-reveal-item" id="architecture">
        <SectionHeader
          num="03"
          eyebrow="System Architecture & Trust Loop"
          title="Deterministic Cypher and evidence verification sit between AI intent and user output."
          lead="Anvaya runs out of the box using TemplateProvider and TemplateNarrator without requiring an external LLM. Optional LLM adapters only classify intent into fixed parameterized Cypher templates—never authoring raw database queries."
        />

        <ApertureMedia mode="scroll-once" radius="24px">
          <SystemArchitectureTrustLoop />
        </ApertureMedia>
      </section>

      {/* ── SECTION 04: GIT HISTORY TO PROPERTY GRAPH ── */}
      <section className="anv-reveal-item" id="property-graph">
        <SectionHeader
          num="04"
          eyebrow="Git History to Property Graph"
          title="Modeling repository history as connected evidence."
          lead="Git commit logs parsed via git log --numstat (--no-renames, bounded commit window) project into 11 typed FalkorDB node labels and 13 relationships with strict {repo, path} composite isolation."
        />

        <PropertyGraphSchemaDiagram />
      </section>

      {/* ── SECTION 05: GRAPH INTELLIGENCE ── */}
      <section className="anv-reveal-item" id="graph-intelligence">
        <SectionHeader
          num="05"
          eyebrow="Graph Intelligence"
          title="From historical coupling to reviewer discovery."
          lead="Multi-hop queries walk File → CO_CHANGES → File ← TOUCHES — Commit ← AUTHORED — Person to surface blast radius and commit-backed reviewers. Historical CO_CHANGES capture files edited together over time—explicitly distinct from static AST or runtime call-graph analysis."
        />

        {/* Real Verified Benchmark Ground Truth */}
        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {VERIFIED_REPO_BENCHMARKS.map((repo) => (
            <div
              key={repo.slug}
              className="min-w-0 rounded-[20px] border border-[var(--hairline-dark-strong)] bg-[#0c1312] p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-display-grotesk text-xl font-bold text-[var(--ink-light)]">
                  {repo.name}
                </span>
                <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.12em]">
                  <span className="rounded bg-[#112822] px-2.5 py-1 text-[var(--accent-mint)]">
                    {repo.commits} Commits
                  </span>
                  <span className="rounded bg-[#1a1811] px-2.5 py-1 text-[var(--accent-gold)]">
                    {repo.contributors} {repo.contributors === 1 ? "Contributor" : "Contributors"}
                  </span>
                </div>
              </div>
              <div className="mt-2 flex items-center gap-1.5 font-tech-mono text-[10px] text-[var(--ink-muted-dark)]">
                <GitCommit className="h-3.5 w-3.5 shrink-0 text-[var(--accent-mint)]" aria-hidden="true" />
                <code className="break-all">Verified HEAD: {repo.headSha}</code>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink-light-soft)]">
                <strong className="text-[var(--ink-light)]">{repo.profile}:</strong> {repo.insight}
              </p>
            </div>
          ))}
        </div>

        <GraphImpactExplorer />

        <div className="mt-5">
          <AnvayaScreenshotFrame slot={ANVAYA_MEDIA_SLOTS["ANV-IMG-02"]} />
        </div>
      </section>

      {/* ── SECTION 06: EVIDENCE VERIFICATION & FAIL-CLOSED REFUSALS ── */}
      <section className="anv-reveal-item" id="evidence-verification">
        <SectionHeader
          num="06"
          eyebrow="Evidence Verification & Fail-Closed Guardrails"
          title="A recommendation needs evidence, not confidence theater."
          lead="Every factual assertion becomes a structured Claim checked by EvidenceVerifier against retrieved FalkorDB Evidence rows. When paths are missing, freshness lags, or evidence is thin, Anvaya fails closed before narration."
        />

        <EvidenceVerificationPlayground />

        <div className="mt-5">
          <AnvayaScreenshotFrame slot={ANVAYA_MEDIA_SLOTS["ANV-IMG-05"]} />
        </div>
      </section>

      {/* ── SECTION 07: HUMAN APPROVAL & ACTION GOVERNANCE ── */}
      <section className="anv-reveal-item" id="action-governance">
        <SectionHeader
          num="07"
          eyebrow="Human Approval & Action Governance"
          title="Recommendations are not permissions."
          lead="ActionService separates proposing a reviewer assignment from executing it—enforcing an explicit human approval boundary before SandboxActionExecutor emits deterministic simulated notifications."
        />

        <ActionLifecycleExplorer />

        <div className="mt-5">
          <AnvayaScreenshotFrame slot={ANVAYA_MEDIA_SLOTS["ANV-IMG-01"]} />
        </div>
      </section>

      {/* ── SECTION 08: PERSISTENT GRAPH MEMORY ── */}
      <section className="anv-reveal-item" id="persistent-memory">
        <SectionHeader
          num="08"
          eyebrow="Persistent Graph Memory"
          title="Human decisions should outlive a single agent session."
          lead="Rejected assignments do not vanish when chat context resets. MemoryService records Constraint vertices inside FalkorDB so subsequent sessions automatically filter constrained contributors and surface the exact policy reason."
        />

        <PersistentMemoryStoryboard />

        <div className="mt-5">
          <AnvayaScreenshotFrame slot={ANVAYA_MEDIA_SLOTS["ANV-IMG-04"]} />
        </div>
      </section>

      {/* ── SECTION 09: BOUNDED REPOSITORY CONTEXT ── */}
      <section className="anv-reveal-item" id="context-package">
        <SectionHeader
          num="09"
          eyebrow="Bounded Repository Context"
          title="Give agents context with boundaries."
          lead="Instead of dumping entire directories into an unbounded prompt window, ContextPackageService produces a typed JSON contract parameterized by traversal depth (1–5), freshness metadata, truncation flags, and explicit graph limitations."
        />

        <ContextPackageTogglePanel />

        <div className="mt-5">
          <AnvayaScreenshotFrame slot={ANVAYA_MEDIA_SLOTS["ANV-IMG-03"]} />
        </div>
      </section>

      {/* ── SECTION 10: ENGINEERING DECISIONS ── */}
      <section className="anv-reveal-item" id="decisions">
        <SectionHeader
          num="10"
          eyebrow="Key Engineering Decisions"
          title="Built around bounded traversal, proof contracts, and explicit trade-offs."
        />

        <div className="space-y-4">
          {ENGINEERING_DECISIONS.map((dec) => (
            <article
              key={dec.number}
              className="rounded-[22px] border border-[var(--hairline-dark-strong)] bg-[#0b1110] p-6 sm:p-7"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-md bg-[#112620] px-2.5 py-1 font-tech-mono text-xs text-[var(--accent-mint)]">
                  Decision {dec.number}
                </span>
                <h3 className="font-display-grotesk text-xl font-semibold text-[var(--ink-light)]">
                  {dec.title}
                </h3>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <span className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted-dark)]">
                    Problem
                  </span>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-light-soft)] sm:text-sm">
                    {dec.problem}
                  </p>
                </div>
                <div>
                  <span className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-mint)]">
                    Approach
                  </span>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-light)] sm:text-sm">
                    {dec.approach}
                  </p>
                </div>
                <div>
                  <span className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                    Trade-Off
                  </span>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-light-soft)] sm:text-sm">
                    {dec.tradeoff}
                  </p>
                </div>
                <div>
                  <span className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted-dark)]">
                    Why It Matters
                  </span>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-light-soft)] sm:text-sm">
                    {dec.whyItMatters}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── SECTION 11: VERIFICATION, EVIDENCE & HACKATHON CERTIFICATE ── */}
      <section className="anv-reveal-item" id="verification">
        <SectionHeader
          num="11"
          eyebrow="Verification, Audit Evidence & Credential"
          title="Built against real repository history. Audited against implementation evidence."
          lead="Claims on this page reflect the audited repository state, verified repository commits, and official Graph Hacks 2026 participation credentials."
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {VERIFICATION_EVIDENCE_CARDS.map((card) => (
            <div
              key={card.label}
              className="rounded-[20px] border border-[var(--hairline-dark-strong)] bg-[#0c1312] p-5 sm:p-6"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-mint)]">
                  {card.label}
                </span>
                <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--accent-mint)]" aria-hidden="true" />
              </div>
              <div className="font-display-grotesk mt-2 text-2xl font-bold text-[var(--ink-light)]">
                {card.metric}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--ink-light-soft)] sm:text-sm">
                {card.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Certificate Showcase */}
        <div className="mt-8 grid grid-cols-1 items-center gap-6 rounded-[24px] border border-[var(--hairline-dark-strong)] bg-[#0b1110] p-5 sm:p-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-5">
            <div className="inline-flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
              <Award className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Hackathon Participation Credential</span>
            </div>
            <h3 className="font-display-grotesk mt-2 text-2xl font-bold text-[var(--ink-light)]">
              {ANVAYA_META.hackathon.event}
            </h3>
            <p className="mt-1 font-editorial-serif text-lg italic text-[var(--accent-gold)]">
              {ANVAYA_META.hackathon.partner} · {ANVAYA_META.hackathon.dates}
            </p>
            <dl className="mt-4 space-y-2 border-t border-[var(--hairline-dark)] pt-4 text-xs">
              <div className="flex justify-between gap-2">
                <dt className="text-[var(--ink-muted-dark)]">Role</dt>
                <dd className="font-medium text-[var(--ink-light)]">{ANVAYA_META.hackathon.role}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[var(--ink-muted-dark)]">Certificate ID</dt>
                <dd className="font-tech-mono text-[var(--accent-mint)]">{ANVAYA_META.hackathon.certificateId}</dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[var(--ink-muted-dark)]">Issued Date</dt>
                <dd className="text-[var(--ink-light-soft)]">{ANVAYA_META.hackathon.issuedAt}</dd>
              </div>
            </dl>
            <div className="mt-4 space-y-1">
              <span className="block font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted-dark)]">
                Event Tracks
              </span>
              {ANVAYA_META.hackathon.tracks.map((track) => (
                <div key={track} className="font-tech-mono text-[11px] text-[var(--ink-light-soft)]">
                  {track}
                </div>
              ))}
            </div>
          </div>

          <div className="min-w-0 lg:col-span-7">
            <AnvayaScreenshotFrame slot={ANVAYA_MEDIA_SLOTS["ANV-CERT-01"]} />
          </div>
        </div>
      </section>

      {/* ── SECTION 12: SCOPE BOUNDARIES & FUTURE DIRECTION ── */}
      <section className="anv-reveal-item" id="scope">
        <SectionHeader
          num="12"
          eyebrow="Scope Boundaries & Next Steps"
          title="A deliberate foundation, not a claim of complete code understanding."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className="rounded-[22px] border border-[#5a4a24] bg-[#141109] p-6">
            <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-gold)]">
              <XCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Explicitly Out of Scope in Audited Build</span>
            </div>
            <ul className="mt-4 space-y-3">
              {SCOPE_BOUNDARIES.deliberatelyOutOfScope.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-[#e6d6aa] sm:text-sm"
                >
                  <Compass className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-gold)]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[22px] border border-[#244a40] bg-[#091512] p-6">
            <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
              <Layers className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Planned Engineering Next Steps</span>
            </div>
            <ul className="mt-4 space-y-3">
              {SCOPE_BOUNDARIES.nextIterations.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--ink-light-soft)] sm:text-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-mint)]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
