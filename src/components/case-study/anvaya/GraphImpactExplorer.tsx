"use client";

import React, { useState } from "react";
import { GitBranch, GitCommit, ShieldBan, UserCheck } from "lucide-react";
import { EXPLORER_FILES } from "@/data/anvaya";

/**
 * Interactive Section 5 explorer illustrating historical Git co-change blast radius,
 * commit authorship evidence, and active persistent constraint filtering.
 */
export function GraphImpactExplorer() {
  const [selectedFileId, setSelectedFileId] = useState<string>(EXPLORER_FILES[0].id);
  const [applyConstraint, setApplyConstraint] = useState<boolean>(false);

  const activeFile = EXPLORER_FILES.find((f) => f.id === selectedFileId) ?? EXPLORER_FILES[0];

  const sortedContributors = activeFile.contributors.filter(
    (c) => !(applyConstraint && c.constrainedInSession2)
  );
  const excludedContributors = applyConstraint
    ? activeFile.contributors.filter((c) => c.constrainedInSession2)
    : [];

  return (
    <div className="rounded-[24px] border border-[var(--hairline-dark-strong)] bg-[#0a100f] p-5 sm:p-7">
      {/* Mandatory Demo Disclaimer Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--hairline-dark)] pb-4">
        <div>
          <span className="font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
            Interactive Impact &amp; Reviewer Discovery Explorer
          </span>
          <div className="mt-0.5 text-xs text-[var(--ink-light-soft)]">
            Git co-change and authorship topology — distinct from static AST or runtime call graphs.
          </div>
        </div>
        <span className="rounded-full border border-[#5d4f2c] bg-[#17140b] px-3 py-1 font-tech-mono text-[10px] uppercase tracking-[0.12em] text-[var(--accent-gold)]">
          Interactive architecture demonstration — not a live database query.
        </span>
      </div>

      {/* Controls: Target File + Constraint Session Toggle */}
      <div className="mt-5 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Select target file">
          {EXPLORER_FILES.map((file) => {
            const isActive = file.id === activeFile.id;
            return (
              <button
                key={file.id}
                type="button"
                onClick={() => setSelectedFileId(file.id)}
                className={`min-w-0 max-w-full rounded-xl border px-3.5 py-2 text-left transition-colors ${
                  isActive
                    ? "border-[var(--accent-mint)] bg-[#0e211c] text-[var(--ink-light)]"
                    : "border-[var(--hairline-dark)] bg-[#0d1413] text-[var(--ink-light-soft)] hover:border-[var(--hairline-dark-strong)]"
                }`}
              >
                <span className="block font-tech-mono text-[9px] uppercase tracking-[0.14em] text-[var(--accent-mint)]">
                  {file.repo}
                </span>
                <code className="block break-all font-tech-mono text-xs">{file.path}</code>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setApplyConstraint((prev) => !prev)}
          aria-pressed={applyConstraint}
          className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 font-tech-mono text-[10px] uppercase tracking-[0.13em] transition-colors ${
            applyConstraint
              ? "border-[var(--accent-gold)] bg-[#1f1a0d] text-[var(--accent-gold)]"
              : "border-[var(--hairline-dark-strong)] bg-[#0d1413] text-[var(--ink-light-soft)] hover:text-[var(--ink-light)]"
          }`}
        >
          <ShieldBan className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>
            {applyConstraint
              ? "Session 2 Active: Tom Christie Excluded"
              : "Toggle Session 2 Constraint Filter"}
          </span>
        </button>
      </div>

      {/* Output Grid: Blast Radius vs Contributor Lineage */}
      <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Co-Changing Files */}
        <div className="min-w-0 rounded-2xl border border-[var(--hairline-dark)] bg-[#0d1514] p-5 lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.15em] text-[var(--accent-mint)]">
              <GitBranch className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Co-Change Blast Radius</span>
            </div>
            <span className="font-tech-mono text-[10px] text-[var(--ink-muted-dark)]">
              {activeFile.commitCount} commits · {activeFile.lastTouched}
            </span>
          </div>

          <ul className="mt-4 space-y-2.5">
            {activeFile.coChanges.map((item) => (
              <li
                key={item.targetPath}
                className="min-w-0 rounded-xl border border-[var(--hairline-dark)] bg-[#090f0e] px-3.5 py-2.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <code className="min-w-0 break-all font-tech-mono text-xs text-[var(--ink-light)]">
                    {item.targetPath}
                  </code>
                  <span
                    className={`shrink-0 rounded px-2 py-0.5 font-tech-mono text-[10px] uppercase ${
                      item.strength === "High"
                        ? "bg-[#122a23] text-[var(--accent-mint)]"
                        : "bg-[#1a1911] text-[var(--accent-gold)]"
                    }`}
                  >
                    {item.coChangeCommits} co-changes
                  </span>
                </div>
                <div className="mt-1 flex items-center gap-1.5 font-tech-mono text-[10px] text-[var(--ink-muted-dark)]">
                  <GitCommit className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>Sample Evidence SHA: {item.sampleSha}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Right: Reviewer Discovery & Constraints */}
        <div className="min-w-0 rounded-2xl border border-[var(--hairline-dark)] bg-[#0d1514] p-5 lg:col-span-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.15em] text-[var(--accent-mint)]">
              <UserCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Evidence-Ranked Contributors</span>
            </div>
            <span className="font-tech-mono text-[10px] text-[var(--ink-muted-dark)]">
              Ordered by touches + recency
            </span>
          </div>

          <div className="mt-4 space-y-2.5">
            {sortedContributors.map((person, idx) => (
              <div
                key={person.email}
                className="min-w-0 rounded-xl border border-[#244a40] bg-[#091411] p-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="min-w-0">
                    <span className="font-tech-mono text-[10px] text-[var(--accent-mint)]">
                      #{idx + 1} · ELIGIBLE CANDIDATE
                    </span>
                    <div className="font-display-grotesk text-sm font-semibold text-[var(--ink-light)]">
                      {person.name}
                    </div>
                  </div>
                  <div className="text-right font-tech-mono text-[11px] text-[var(--ink-light)]">
                    {person.touches} touches
                    <span className="block text-[10px] text-[var(--ink-muted-dark)]">
                      +{person.linesAdded} / -{person.linesDeleted}
                    </span>
                  </div>
                </div>
                <div className="mt-1.5 font-tech-mono text-[10px] text-[var(--ink-light-soft)]">
                  Evidence Commit: <code className="text-[var(--accent-mint)]">{person.recentSha}</code> ·{" "}
                  <span className="break-all">{person.email}</span>
                </div>
              </div>
            ))}

            {excludedContributors.map((excluded) => (
              <div
                key={excluded.email}
                className="min-w-0 rounded-xl border border-[#614e24] bg-[#18140b] p-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <span className="font-tech-mono text-[10px] uppercase text-[var(--accent-gold)]">
                      FILTERED BY PERSISTENT CONSTRAINT
                    </span>
                    <div className="font-display-grotesk text-sm font-semibold text-[var(--ink-light)] line-through decoration-[var(--accent-gold)]">
                      {excluded.name}
                    </div>
                  </div>
                  <span className="rounded bg-[#262010] px-2 py-0.5 font-tech-mono text-[10px] text-[var(--accent-gold)]">
                    Excluded
                  </span>
                </div>
                <p className="mt-1 text-xs text-[#e3d2a6]">{excluded.constraintReason}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
