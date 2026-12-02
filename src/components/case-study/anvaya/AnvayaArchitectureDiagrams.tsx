import React from "react";
import { GitCommitHorizontal, Lock, ShieldAlert, Split } from "lucide-react";
import {
  ARCHITECTURE_LOOP_STEPS,
  GRAPH_SCHEMA_NODES,
  GRAPH_SCHEMA_RELATIONSHIPS,
} from "@/data/anvaya";

/**
 * Custom architectural centerpiece illustration for Hero (Section 1).
 * Explicitly represents Git co-change, authorship, evidence verification, and human governance.
 */
export function HeroGraphTopologySvg() {
  return (
    <div className="relative overflow-hidden rounded-[24px] border border-[var(--hairline-dark-strong)] bg-[#080f0e] p-5 sm:p-8">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--hairline-dark)] pb-3">
        <span className="font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
          Git Co-Change &amp; Authorship Topology + Verification Gate
        </span>
        <span className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted-dark)]">
          FalkorDB Property Graph Model
        </span>
      </div>

      {/* Desktop / Tablet SVG */}
      <div className="hidden sm:block">
        <svg
          viewBox="0 0 920 330"
          className="h-auto w-full"
          role="img"
          aria-label="Diagram of Anvaya Git co-change and authorship topology flowing through EvidenceVerifier and Human Gate into Persistent Constraint memory"
        >
          <defs>
            <marker id="anv-arrow-mint" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,1 L7,4 L0,7 Z" fill="#5ce1b8" />
            </marker>
            <marker id="anv-arrow-gold" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,1 L7,4 L0,7 Z" fill="#d8b66e" />
            </marker>
            <marker id="anv-arrow-muted" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,1 L7,4 L0,7 Z" fill="#708782" />
            </marker>
          </defs>

          {/* Subtle Grid */}
          <rect x="0" y="0" width="920" height="330" rx="16" fill="#070d0c" />
          <line x1="28" y1="80" x2="892" y2="80" stroke="#142320" strokeDasharray="4 6" />
          <line x1="28" y1="175" x2="892" y2="175" stroke="#142320" strokeDasharray="4 6" />
          <line x1="28" y1="260" x2="892" y2="260" stroke="#142320" strokeDasharray="4 6" />

          {/* Edges */}
          <path d="M168 164 L252 106" stroke="#5ce1b8" strokeWidth="1.8" markerEnd="url(#anv-arrow-mint)" />
          <path d="M168 186 L252 244" stroke="#708782" strokeWidth="1.6" markerEnd="url(#anv-arrow-muted)" />
          <path d="M398 106 L444 144" stroke="#5ce1b8" strokeWidth="1.8" markerEnd="url(#anv-arrow-mint)" />
          <path d="M398 244 L444 206" stroke="#708782" strokeWidth="1.6" markerEnd="url(#anv-arrow-muted)" />
          <path d="M498 145 L498 84" stroke="#d8b66e" strokeWidth="1.6" strokeDasharray="4 3" />

          {/* Graph cluster -> Verifier -> Governance */}
          <path d="M558 175 L600 175" stroke="#5ce1b8" strokeWidth="2" markerEnd="url(#anv-arrow-mint)" />
          <path d="M754 148 L792 102" stroke="#5ce1b8" strokeWidth="1.8" markerEnd="url(#anv-arrow-mint)" />
          <path d="M754 202 L792 248" stroke="#d8b66e" strokeWidth="1.8" markerEnd="url(#anv-arrow-gold)" />

          {/* Constraint feedback arc back to Person */}
          <path
            d="M848 282 C 848 318, 498 318, 498 212"
            fill="none"
            stroke="#d8b66e"
            strokeWidth="1.6"
            strokeDasharray="5 4"
            markerEnd="url(#anv-arrow-gold)"
          />

          {/* Edge Labels with Dark Backdrop */}
          <text x="172" y="124" fill="#5ce1b8" fontSize="10" fontFamily="monospace">TOUCHES</text>
          <text x="166" y="236" fill="#8ca39e" fontSize="10" fontFamily="monospace">CO_CHANGES</text>
          <text x="406" y="114" fill="#5ce1b8" fontSize="10" fontFamily="monospace">AUTHORED</text>
          <text x="406" y="242" fill="#8ca39e" fontSize="10" fontFamily="monospace">TOUCHES</text>
          <rect x="520" y="294" width="320" height="19" rx="6" fill="#070d0c" />
          <text x="680" y="307" textAnchor="middle" fill="#d8b66e" fontSize="10" fontFamily="monospace">
            APPLIES_TO (Persistent Graph Memory Across Sessions)
          </text>

          {/* Nodes */}
          <g transform="translate(36, 145)">
            <rect width="132" height="60" rx="12" fill="#0e1b18" stroke="#2c594f" />
            <text x="16" y="24" fill="#5ce1b8" fontSize="10" fontFamily="monospace">COMMIT</text>
            <text x="16" y="43" fill="#edf2ef" fontSize="12" fontWeight="600">ae3fb16f</text>
          </g>

          <g transform="translate(254, 72)">
            <rect width="144" height="60" rx="12" fill="#0e1b18" stroke="#5ce1b8" strokeWidth="1.5" />
            <text x="14" y="24" fill="#5ce1b8" fontSize="10" fontFamily="monospace">FILE {"{repo, path}"}</text>
            <text x="14" y="43" fill="#edf2ef" fontSize="12" fontWeight="600">databases/core.py</text>
          </g>

          <g transform="translate(254, 216)">
            <rect width="144" height="60" rx="12" fill="#0d1514" stroke="#2a3c39" />
            <text x="14" y="24" fill="#8ca39e" fontSize="10" fontFamily="monospace">FILE · BLAST</text>
            <text x="14" y="43" fill="#edf2ef" fontSize="12" fontWeight="600">postgres.py</text>
          </g>

          <g transform="translate(438, 145)">
            <rect width="120" height="60" rx="12" fill="#0e1b18" stroke="#d8b66e" />
            <text x="14" y="24" fill="#d8b66e" fontSize="10" fontFamily="monospace">PERSON</text>
            <text x="14" y="43" fill="#edf2ef" fontSize="12" fontWeight="600">Contributors</text>
          </g>

          <g transform="translate(428, 36)">
            <rect width="142" height="46" rx="10" fill="#121918" stroke="#2f433f" />
            <text x="12" y="20" fill="#8ca39e" fontSize="9.5" fontFamily="monospace">SYNC CHECKPOINT</text>
            <text x="12" y="36" fill="#edf2ef" fontSize="11">Freshness vs. HEAD</text>
          </g>

          <g transform="translate(602, 134)">
            <rect width="152" height="82" rx="14" fill="#10211d" stroke="#5ce1b8" strokeWidth="1.8" />
            <text x="14" y="26" fill="#5ce1b8" fontSize="10" fontFamily="monospace">GATE</text>
            <text x="14" y="46" fill="#edf2ef" fontSize="13" fontWeight="700">EvidenceVerifier</text>
            <text x="14" y="65" fill="#9eb4af" fontSize="10">No evidence_id, no claim</text>
          </g>

          <g transform="translate(792, 58)">
            <rect width="112" height="58" rx="12" fill="#141816" stroke="#5ce1b8" />
            <text x="12" y="23" fill="#5ce1b8" fontSize="9.5" fontFamily="monospace">FAIL CLOSED</text>
            <text x="12" y="42" fill="#edf2ef" fontSize="11.5" fontWeight="600">Refusal Codes</text>
          </g>

          <g transform="translate(792, 224)">
            <rect width="112" height="58" rx="12" fill="#181611" stroke="#d8b66e" />
            <text x="12" y="23" fill="#d8b66e" fontSize="9.5" fontFamily="monospace">HUMAN GATE</text>
            <text x="12" y="42" fill="#edf2ef" fontSize="11.5" fontWeight="600">Action + Rule</text>
          </g>
        </svg>
      </div>

      {/* Mobile Compact Stacked Topology */}
      <div className="grid grid-cols-1 gap-2.5 sm:hidden">
        {[
          { tag: "01 · Lineage", text: "Commit (ae3fb16f) → TOUCHES → File {repo, path} ↔ CO_CHANGES ↔ File" },
          { tag: "02 · Authorship", text: "Person ← AUTHORED — Commit + Sync Freshness Checkpoint" },
          { tag: "03 · Gate", text: "EvidenceVerifier requires non-empty evidence_ids or Refusal (NO_PATH / STALE_DATA)" },
          { tag: "04 · Memory", text: "Human Action → RESULTED_IN → Constraint → APPLIES_TO → Person" },
        ].map((item) => (
          <div
            key={item.tag}
            className="rounded-xl border border-[var(--hairline-dark)] bg-[#0c1513] px-3.5 py-2.5"
          >
            <div className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-mint)]">
              {item.tag}
            </div>
            <div className="mt-1 text-xs leading-relaxed text-[var(--ink-light-soft)]">{item.text}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Section 3: Custom responsive SVG architecture flowchart + vertical mobile step loop.
 */
export function SystemArchitectureTrustLoop() {
  const laneColors: Record<string, string> = {
    Ingest: "border-[#2a5c50] bg-[#0b1714] text-[var(--accent-mint)]",
    Query: "border-[#314a5c] bg-[#0c1419] text-[#88c7f0]",
    Verify: "border-[#5d4f2c] bg-[#16140c] text-[var(--accent-gold)]",
    Govern: "border-[#4b3c5e] bg-[#14101a] text-[#d0b6ff]",
  };

  return (
    <div className="space-y-6">
      {/* Desktop Responsive SVG Diagram */}
      <div className="hidden overflow-hidden rounded-[22px] border border-[var(--hairline-dark-strong)] bg-[#080e0d] p-5 md:block">
        <div className="mb-3 flex items-center justify-between border-b border-[var(--hairline-dark)] pb-3">
          <span className="font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
            Main Ask &amp; Governance Pipeline (12-Step Trust Loop)
          </span>
          <span className="font-tech-mono text-[10px] text-[var(--ink-muted-dark)]">
            Default Runtime: TemplateProvider + Parameterized Cypher + EvidenceVerifier
          </span>
        </div>

        <svg
          viewBox="0 0 960 365"
          className="h-auto w-full"
          role="img"
          aria-label="Anvaya 12-step system architecture spanning Git ingestion, deterministic Cypher retrieval, EvidenceVerifier gate, and persistent graph memory"
        >
          <defs>
            <marker id="loop-arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
              <path d="M0,1 L6,3.5 L0,6 Z" fill="#5ce1b8" />
            </marker>
            <marker id="loop-arrow-gold" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
              <path d="M0,1 L6,3.5 L0,6 Z" fill="#d8b66e" />
            </marker>
          </defs>

          {/* Row backgrounds */}
          <rect x="12" y="14" width="936" height="92" rx="14" fill="#0b1412" stroke="#182b27" />
          <rect x="12" y="128" width="936" height="102" rx="14" fill="#0b1316" stroke="#1d2c36" />
          <rect x="12" y="252" width="936" height="98" rx="14" fill="#12110b" stroke="#2f2a19" />

          {/* Lane headers */}
          <text x="26" y="36" fill="#5ce1b8" fontSize="10" fontFamily="monospace">LANE 01 · GIT INGESTION</text>
          <text x="26" y="150" fill="#88c7f0" fontSize="10" fontFamily="monospace">LANE 02 · QUERY &amp; VERIFICATION GATE</text>
          <text x="26" y="274" fill="#d8b66e" fontSize="10" fontFamily="monospace">LANE 03 · HUMAN APPROVAL &amp; PERSISTENT MEMORY</text>

          {/* Lane 1 nodes */}
          {[
            { x: 26, num: "01", title: "Git Log --numstat", sub: "--no-renames · bounded" },
            { x: 256, num: "02", title: "FalkorDB Schema", sub: "{repo, path} composite keys" },
            { x: 486, num: "03", title: "CO_CHANGES Projection", sub: "Commit-coupled pairs" },
            { x: 716, num: "04", title: "Sync Freshness", sub: "HEAD SHA + commit count" },
          ].map((box, idx) => (
            <g key={box.num} transform={`translate(${box.x}, 46)`}>
              <rect width="206" height="48" rx="10" fill="#0e1b18" stroke="#2c594f" />
              <text x="12" y="19" fill="#5ce1b8" fontSize="9.5" fontFamily="monospace">{box.num} · {box.title}</text>
              <text x="12" y="36" fill="#cdd9d5" fontSize="10.5">{box.sub}</text>
              {idx < 3 && (
                <line x1="208" y1="24" x2="226" y2="24" stroke="#5ce1b8" strokeWidth="1.6" markerEnd="url(#loop-arrow)" />
              )}
            </g>
          ))}

          {/* Connector Lane 1 -> Lane 2 */}
          <path d="M819 96 L819 112 L129 112 L129 156" fill="none" stroke="#5ce1b8" strokeWidth="1.5" markerEnd="url(#loop-arrow)" />

          {/* Lane 2 nodes */}
          {[
            { x: 26, num: "05", title: "POST /ask + Intent", sub: "TemplateProvider (or LLM)" },
            { x: 256, num: "06", title: "Parameterized Cypher", sub: "Fixed read-only queries" },
            { x: 486, num: "07", title: "Evidence + Constraints", sub: "Commits, touches, exclusions" },
            { x: 716, num: "08", title: "EvidenceVerifier Gate", sub: "Claim proof or Refusal" },
          ].map((box, idx) => (
            <g key={box.num} transform={`translate(${box.x}, 160)`}>
              <rect width="206" height="54" rx="10" fill="#0e1920" stroke="#315163" />
              <text x="12" y="20" fill="#88c7f0" fontSize="9.5" fontFamily="monospace">{box.num} · {box.title}</text>
              <text x="12" y="38" fill="#cdd9d5" fontSize="10.5">{box.sub}</text>
              {idx < 3 && (
                <line x1="208" y1="27" x2="226" y2="27" stroke="#5ce1b8" strokeWidth="1.6" markerEnd="url(#loop-arrow)" />
              )}
            </g>
          ))}

          {/* Connector Lane 2 -> Lane 3 */}
          <path d="M819 216 L819 236 L129 236 L129 282" fill="none" stroke="#d8b66e" strokeWidth="1.5" markerEnd="url(#loop-arrow-gold)" />

          {/* Lane 3 nodes */}
          {[
            { x: 26, num: "09", title: "Verified Answer / Refusal", sub: "Claims + Evidence IDs" },
            { x: 256, num: "10", title: "PROPOSED Action", sub: "Recommendations ≠ permissions" },
            { x: 486, num: "11", title: "Human Approve / Reject", sub: "Sandbox executor or reject" },
            { x: 716, num: "12", title: "Persistent Constraint", sub: "RESULTED_IN → APPLIES_TO" },
          ].map((box, idx) => (
            <g key={box.num} transform={`translate(${box.x}, 284)`}>
              <rect width="206" height="52" rx="10" fill="#18160d" stroke="#6d5a2b" />
              <text x="12" y="20" fill="#d8b66e" fontSize="9.5" fontFamily="monospace">{box.num} · {box.title}</text>
              <text x="12" y="38" fill="#e5dec8" fontSize="10.5">{box.sub}</text>
              {idx < 3 && (
                <line x1="208" y1="26" x2="226" y2="26" stroke="#d8b66e" strokeWidth="1.6" markerEnd="url(#loop-arrow-gold)" />
              )}
            </g>
          ))}
        </svg>

        <p className="mt-3 text-xs leading-relaxed text-[var(--ink-light-soft)]">
          Note: Direct endpoints (<code className="text-[var(--accent-mint)]">/ingest</code>,{" "}
          <code className="text-[var(--accent-mint)]">/sync</code>,{" "}
          <code className="text-[var(--accent-mint)]">/impact</code>,{" "}
          <code className="text-[var(--accent-mint)]">/reviewers</code>,{" "}
          <code className="text-[var(--accent-mint)]">/context</code>,{" "}
          <code className="text-[var(--accent-mint)]">/actions</code>, and{" "}
          <code className="text-[var(--accent-mint)]">/memory</code>) also execute directly against dedicated services alongside the{" "}
          <code className="text-[var(--accent-mint)]">/ask</code> verification loop.
        </p>
      </div>

      {/* Mobile Vertical Step Stack */}
      <div className="grid grid-cols-1 gap-3 md:hidden">
        {ARCHITECTURE_LOOP_STEPS.map((item) => (
          <div
            key={item.step}
            className="rounded-xl border border-[var(--hairline-dark-strong)] bg-[#0c1312] p-4"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-mint)]">
                Step {item.step}
              </span>
              <span
                className={`rounded-full border px-2 py-0.5 font-tech-mono text-[9px] uppercase tracking-[0.12em] ${
                  laneColors[item.lane] ?? ""
                }`}
              >
                {item.lane}
              </span>
            </div>
            <div className="font-display-grotesk mt-1.5 text-sm font-semibold text-[var(--ink-light)]">
              {item.title}
            </div>
            <p className="mt-1 text-xs leading-relaxed text-[var(--ink-light-soft)]">{item.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Section 4: Property Graph Schema & {repo, path} Multi-Repository Isolation visual.
 */
export function PropertyGraphSchemaDiagram() {
  const codeNodes = GRAPH_SCHEMA_NODES.filter((n) => n.group === "Code Lineage");
  const govNodes = GRAPH_SCHEMA_NODES.filter((n) => n.group === "Governance & Memory");

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Schema Nodes */}
        <div className="min-w-0 space-y-5 rounded-[22px] border border-[var(--hairline-dark-strong)] bg-[#0a1110] p-6 lg:col-span-7">
          <div>
            <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
              <GitCommitHorizontal className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Code Lineage Entities (5 Node Types)</span>
            </div>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {codeNodes.map((node) => (
                <div
                  key={node.label}
                  className="min-w-0 rounded-xl border border-[var(--hairline-dark)] bg-[#0f1917] p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display-grotesk text-sm font-semibold text-[var(--ink-light)]">
                      :{node.label}
                    </span>
                    <code className="shrink-0 rounded bg-[#152421] px-1.5 py-0.5 font-tech-mono text-[10px] text-[var(--accent-mint)]">
                      {node.keyProp}
                    </code>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-light-soft)]">{node.role}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-[var(--hairline-dark)] pt-5">
            <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-gold)]">
              <ShieldAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Verification &amp; Memory Governance Entities (6 Node Types)</span>
            </div>
            <div className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {govNodes.map((node) => (
                <div
                  key={node.label}
                  className="min-w-0 rounded-xl border border-[var(--hairline-dark)] bg-[#14130d] p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display-grotesk text-sm font-semibold text-[var(--ink-light)]">
                      :{node.label}
                    </span>
                    <code className="shrink-0 rounded bg-[#211e12] px-1.5 py-0.5 font-tech-mono text-[10px] text-[var(--accent-gold)]">
                      {node.keyProp}
                    </code>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-light-soft)]">{node.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Relationships + {repo, path} Isolation Contrast */}
        <div className="flex min-w-0 flex-col justify-between gap-5 lg:col-span-5">
          <div className="rounded-[22px] border border-[var(--hairline-dark-strong)] bg-[#0b1010] p-6">
            <div className="font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
              Connected Relationships (13 Typed Edges)
            </div>
            <ul className="mt-3.5 space-y-2">
              {GRAPH_SCHEMA_RELATIONSHIPS.map((edge) => (
                <li
                  key={edge.rel}
                  className="rounded-lg border border-[var(--hairline-dark)] bg-[#101716] px-3 py-2"
                >
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <code className="break-all font-tech-mono text-[11px] font-semibold text-[var(--accent-mint)]">
                      [:{edge.rel}]
                    </code>
                    <span className="font-tech-mono text-[10px] text-[var(--accent-gold)]">{edge.path}</span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-[var(--ink-light-soft)]">{edge.note}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Composite Identity Card */}
          <div className="rounded-[22px] border border-[#2c594f] bg-[#091512] p-6">
            <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
              <Split className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Multi-Repo Isolation via Composite Keys</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[var(--ink-light-soft)]">
              Common filenames like <code className="text-[var(--ink-light)]">README.md</code> never collide across ingested repositories:
            </p>
            <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
              <div className="min-w-0 rounded-xl border border-[var(--hairline-dark)] bg-[#0d1d19] p-3">
                <div className="flex items-center gap-1.5 font-tech-mono text-[10px] text-[var(--accent-mint)]">
                  <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>Node A</span>
                </div>
                <code className="mt-1 block break-all font-tech-mono text-[11px] text-[var(--ink-light)]">
                  {`{repo: "arth", path: "README.md"}`}
                </code>
              </div>
              <div className="min-w-0 rounded-xl border border-[var(--hairline-dark)] bg-[#0d1d19] p-3">
                <div className="flex items-center gap-1.5 font-tech-mono text-[10px] text-[var(--accent-gold)]">
                  <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>Node B</span>
                </div>
                <code className="mt-1 block break-all font-tech-mono text-[11px] text-[var(--ink-light)]">
                  {`{repo: "databases", path: "README.md"}`}
                </code>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
