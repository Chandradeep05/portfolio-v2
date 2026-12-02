"use client";

import React, { useState } from "react";
import { Radio, Wifi, WifiOff } from "lucide-react";
import { REALTIME_MODES, type RealtimeModeSpec } from "@/data/instant-mechanic";

/**
 * Interactive 2-mode explorer illustrating post-commit Django Channels WebSocket delivery
 * vs generation-guarded client reconnection and 12s HTTP polling fallback.
 */
export function RealtimePipelineExplorer() {
  const [modeId, setModeId] = useState<RealtimeModeSpec["id"]>("ws_connected");
  const mode = REALTIME_MODES.find((m) => m.id === modeId) ?? REALTIME_MODES[0];

  return (
    <div className="rounded-[26px] border border-[var(--hairline-dark-strong)] bg-[#0b1010] p-4 sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--hairline-dark)] pb-5">
        <div className="min-w-0 max-w-full">
          <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
            <Radio className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Interactive Real-Time Pipeline Explorer</span>
          </div>
          <h3 className="font-display-grotesk mt-2 break-words text-xl font-semibold tracking-tight text-[var(--ink-light)] sm:text-3xl">
            Post-Commit Channels Synchronization &amp; Polling Recovery
          </h3>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--ink-light-soft)]">
            Toggle between connected WebSocket delivery and transport loss recovery to trace <code className="text-[var(--accent-gold)]">transaction.on_commit()</code> broadcasting, <code className="text-[var(--accent-mint)]">generationRef</code> race guards, exponential backoff (up to 3 retries), 12-second HTTP polling fallback, and 30-second recovery probes.
          </p>
        </div>

        <div className="max-w-full rounded-xl border border-[rgba(212,188,148,0.3)] bg-[#19160f] px-3.5 py-2 font-tech-mono text-[10px] uppercase tracking-[0.11em] text-[var(--accent-gold)]">
          Architecture Sequence Walkthrough · No Live Socket Connection
        </div>
      </div>

      {/* Mode Switcher */}
      <div
        role="tablist"
        aria-label="Real-time connection mode"
        className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2"
      >
        {REALTIME_MODES.map((item) => {
          const active = item.id === mode.id;
          const Icon = item.id === "ws_connected" ? Wifi : WifiOff;
          return (
            <button
              key={item.id}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => setModeId(item.id)}
              className={`flex items-center justify-between gap-3 rounded-2xl border p-4 text-left transition-all ${
                active
                  ? "border-[var(--accent-mint)] bg-[#11221e] text-[var(--ink-light)]"
                  : "border-[var(--hairline-dark)] bg-[#0d1312] text-[var(--ink-light-soft)] hover:border-[var(--hairline-dark-strong)]"
              }`}
            >
              <div>
                <div className="font-tech-mono text-[10px] uppercase tracking-[0.13em] text-[var(--accent-gold)]">
                  {item.badgeText}
                </div>
                <div className="font-display-grotesk mt-1 text-base font-semibold text-[var(--ink-light)]">
                  {item.label}
                </div>
              </div>
              <Icon
                className={`h-4 w-4 shrink-0 ${
                  active ? "text-[var(--accent-mint)]" : "text-[var(--ink-muted-dark)]"
                }`}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>

      {/* Mode Sequence Steps */}
      <div
        role="tabpanel"
        aria-live="polite"
        className="mt-5 rounded-2xl border border-[var(--hairline-dark)] bg-[#0f1615] p-5 sm:p-6"
      >
        <p className="text-sm leading-relaxed text-[var(--ink-light)]">{mode.summary}</p>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {mode.timeline.map((item) => (
            <div
              key={item.step}
              className="flex flex-col justify-between rounded-xl border border-[var(--hairline-dark)] bg-[#0b1010] p-4"
            >
              <div>
                <div className="font-tech-mono text-[10px] uppercase tracking-[0.13em] text-[var(--accent-mint)]">
                  {item.step}
                </div>
                <div className="mt-1 font-tech-mono text-[11px] text-[var(--accent-gold)]">
                  {item.actor}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--ink-light-soft)]">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 border-t border-[var(--hairline-dark)] pt-3 font-tech-mono text-[11px] text-[var(--ink-muted-dark)]">
          {mode.caveat}
        </div>
      </div>
    </div>
  );
}
