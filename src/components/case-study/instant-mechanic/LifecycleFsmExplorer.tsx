"use client";

import React, { useState } from "react";
import { ArrowRight, GitCommitHorizontal, RotateCcw, ShieldAlert, ShieldCheck } from "lucide-react";
import {
  FSM_GUARD_EXAMPLES,
  FSM_STATES,
  type BookingStateId,
  type FsmGuardExample,
} from "@/data/instant-mechanic";

/**
 * Interactive 7-State Booking Lifecycle & Invariant Playground (Section 8).
 * Lets visitors inspect valid generic transitions vs dedicated mechanic assignment
 * and examine illustrative 409 CONFLICT validation outcomes without calling a backend.
 */
export function LifecycleFsmExplorer() {
  const [currentState, setCurrentState] = useState<BookingStateId>("PENDING");
  const [selectedGuardId, setSelectedGuardId] = useState<FsmGuardExample["id"]>("generic_assign");

  const activeMeta = FSM_STATES.find((s) => s.id === currentState) ?? FSM_STATES[0];
  const guardExample =
    FSM_GUARD_EXAMPLES.find((g) => g.id === selectedGuardId) ?? FSM_GUARD_EXAMPLES[0];

  const handleAssignMechanic = () => {
    if (currentState === "PENDING") {
      setCurrentState("ASSIGNED");
    }
  };

  return (
    <div className="rounded-[26px] border border-[var(--hairline-dark-strong)] bg-[#0b1010] p-4 sm:p-8">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--hairline-dark)] pb-5">
        <div className="min-w-0 max-w-full">
          <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
            <GitCommitHorizontal className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Interactive State-Machine Explorer · 7-State FSM</span>
          </div>
          <h3 className="font-display-grotesk mt-2 break-words text-xl font-semibold tracking-tight text-[var(--ink-light)] sm:text-3xl">
            Valid Transitions vs. Dedicated Assignment &amp; Capacity Guards
          </h3>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--ink-light-soft)]">
            Click any state or advance a conceptual sample booking to verify how generic transitions exclude <code className="text-[var(--accent-gold)]">PENDING → ASSIGNED</code> and route technician selection through <code className="text-[var(--accent-mint)]">BookingService.assign_mechanic()</code>.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setCurrentState("PENDING")}
          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline-dark-strong)] bg-[#0f1615] px-3.5 py-2 font-tech-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-light)] transition-colors hover:border-[var(--accent-mint)] hover:text-[var(--accent-mint)]"
        >
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Reset to PENDING</span>
        </button>
      </div>

      {/* 7 States Strip */}
      <div
        role="tablist"
        aria-label="Booking lifecycle states"
        className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7"
      >
        {FSM_STATES.map((st) => {
          const active = st.id === currentState;
          return (
            <button
              key={st.id}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => setCurrentState(st.id)}
              className={`flex flex-col justify-between rounded-xl border p-3 text-left transition-all ${
                active
                  ? "border-[var(--accent-mint)] bg-[#11221e] text-[var(--ink-light)]"
                  : "border-[var(--hairline-dark)] bg-[#0e1413] text-[var(--ink-light-soft)] hover:border-[var(--hairline-dark-strong)]"
              }`}
            >
              <span
                className={`font-tech-mono text-[10px] ${
                  active ? "text-[var(--accent-mint)]" : "text-[var(--accent-gold)]"
                }`}
              >
                {st.order}
              </span>
              <span className="mt-1.5 break-words font-tech-mono text-[11px] font-semibold text-[var(--ink-light)]">
                {st.id}
              </span>
            </button>
          );
        })}
      </div>

      {/* Current State Inspector + Action Buttons */}
      <div
        role="tabpanel"
        aria-live="polite"
        className="mt-5 rounded-2xl border border-[var(--hairline-dark)] bg-[#0f1615] p-5 sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--hairline-dark)] pb-4">
          <div>
            <span className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
              Selected State · {activeMeta.category}
            </span>
            <h4 className="font-display-grotesk mt-1 text-2xl font-semibold text-[var(--ink-light)]">
              {activeMeta.id}
            </h4>
          </div>
          <div className="font-tech-mono text-[11px] text-[var(--accent-mint)]">
            Timestamps: {activeMeta.timestampsSet}
          </div>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[var(--ink-light-soft)]">
          {activeMeta.notes}
        </p>

        {/* Action Controls for Current State */}
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-[var(--hairline-dark)] bg-[#0b1010] p-4">
            <div className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-mint)]">
              Generic Transitions Permitted (ALLOWED_TRANSITIONS)
            </div>
            {activeMeta.allowedGenericTargets.length > 0 ? (
              <div className="mt-3 flex flex-wrap gap-2">
                {activeMeta.allowedGenericTargets.map((nextTarget) => (
                  <button
                    key={nextTarget}
                    type="button"
                    onClick={() => setCurrentState(nextTarget)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline-dark-strong)] bg-[#11221e] px-3 py-1.5 font-tech-mono text-[10px] uppercase tracking-[0.1em] text-[var(--accent-mint)] transition-colors hover:border-[var(--accent-mint)]"
                  >
                    <span>Transition → {nextTarget}</span>
                    <ArrowRight className="h-3 w-3" aria-hidden="true" />
                  </button>
                ))}
              </div>
            ) : (
              <p className="mt-2 text-xs text-[var(--ink-muted-dark)]">
                Terminal state reached — zero generic transitions permitted.
              </p>
            )}
          </div>

          <div className="rounded-xl border border-[var(--hairline-dark)] bg-[#0b1010] p-4">
            <div className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
              Dedicated Assignment Operation (/assign/)
            </div>
            {currentState === "PENDING" ? (
              <div className="mt-3">
                <button
                  type="button"
                  onClick={handleAssignMechanic}
                  className="inline-flex items-center gap-1.5 rounded-full border border-transparent bg-[var(--accent-mint)] px-3.5 py-1.5 font-tech-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#0b1010] transition-colors hover:bg-[#9ee9d1]"
                >
                  <span>Assign Available Mechanic (&lt; 4 Jobs) → ASSIGNED</span>
                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                </button>
              </div>
            ) : currentState === "ASSIGNED" ? (
              <p className="mt-2 text-xs leading-relaxed text-[var(--ink-light-soft)]">
                Reassignment via <code className="text-[var(--accent-gold)]">assign_mechanic()</code> remains permitted in <code className="text-[var(--accent-mint)]">ASSIGNED</code> until travel begins (<code className="text-[var(--accent-mint)]">ON_THE_WAY</code>).
              </p>
            ) : (
              <p className="mt-2 text-xs leading-relaxed text-[var(--ink-muted-dark)]">
                Assignment / reassignment is disabled once travel has started or a terminal state is reached.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Illustrative Invariant Validation Scenarios */}
      <div className="mt-6 rounded-2xl border border-[rgba(212,188,148,0.28)] bg-[#14120c] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(212,188,148,0.2)] pb-3">
          <span className="font-tech-mono text-[10px] uppercase tracking-[0.15em] text-[var(--accent-gold)]">
            Illustrative Validation Outcomes (Conceptual Examples · Not Live Backend Requests)
          </span>
        </div>

        <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Select validation example">
          {FSM_GUARD_EXAMPLES.map((ex) => {
            const active = ex.id === guardExample.id;
            return (
              <button
                key={ex.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedGuardId(ex.id)}
                className={`rounded-full border px-3.5 py-1.5 font-tech-mono text-[10px] uppercase tracking-[0.1em] transition-colors ${
                  active
                    ? "border-transparent bg-[var(--ink-light)] font-semibold text-[#0b1010]"
                    : "border-[var(--hairline-dark)] bg-[#0b1010] text-[var(--ink-light-soft)] hover:text-[var(--ink-light)]"
                }`}
              >
                {ex.label}
              </button>
            );
          })}
        </div>

        <div className="mt-4 rounded-xl border border-[var(--hairline-dark)] bg-[#0b1010] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <code className="break-words font-tech-mono text-xs text-[var(--accent-gold)]">
              {guardExample.actionSummary}
            </code>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-tech-mono text-[10px] uppercase tracking-[0.1em] ${
                guardExample.id === "happy_path"
                  ? "border-[rgba(139,224,197,0.4)] bg-[#0f251f] text-[var(--accent-mint)]"
                  : "border-[rgba(229,169,109,0.45)] bg-[#24160e] text-[var(--accent-amber)]"
              }`}
            >
              {guardExample.id === "happy_path" ? (
                <ShieldCheck className="h-3 w-3" aria-hidden="true" />
              ) : (
                <ShieldAlert className="h-3 w-3" aria-hidden="true" />
              )}
              <span>{guardExample.expectedOutcome}</span>
            </span>
          </div>
          <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink-light-soft)] sm:text-sm">
            {guardExample.explanation}
          </p>
          <div className="mt-2 font-tech-mono text-[10px] text-[var(--ink-muted-dark)]">
            {guardExample.statusContext}
          </div>
        </div>
      </div>
    </div>
  );
}
