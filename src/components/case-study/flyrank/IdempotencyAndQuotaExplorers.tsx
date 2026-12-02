"use client";

import React, { useState } from "react";
import { AlertTriangle, CheckCircle2, Lock, RefreshCw, ShieldAlert, XCircle } from "lucide-react";
import { IDEMPOTENCY_SCENARIOS, PLANS, type PlanConfig } from "@/data/flyrank";

/**
 * Section 05: Interactive Idempotency & Retry Safety Explorer.
 * Conceptual demonstration of MeteringService + IdempotencyRepository rules.
 */
export function IdempotencyExplorer() {
  const [selectedId, setSelectedId] = useState<string>(IDEMPOTENCY_SCENARIOS[1].id);
  const scenario =
    IDEMPOTENCY_SCENARIOS.find((s) => s.id === selectedId) ?? IDEMPOTENCY_SCENARIOS[1];

  const isSuccess = scenario.httpStatus === 200;
  const isConflict = scenario.httpStatus === 409;

  return (
    <div className="rounded-[24px] border border-[var(--hairline-dark-strong)] bg-[#0a100f] p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--hairline-dark)] pb-4">
        <div>
          <span className="font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
            Interactive Idempotency &amp; Retry Explorer
          </span>
          <p className="mt-0.5 text-xs text-[var(--ink-light-soft)]">
            Inspects canonical SHA-256 request hashing, replay caching, 409 payload collisions, and failure rollback.
          </p>
        </div>
        <span className="rounded-full border border-[#5d4f2c] bg-[#17140b] px-3 py-1 font-tech-mono text-[10px] uppercase tracking-[0.12em] text-[var(--accent-gold)]">
          Conceptual demonstration · not a live API call
        </span>
      </div>

      {/* Scenario Selector */}
      <div
        className="mt-5 flex flex-wrap gap-2"
        role="group"
        aria-label="Idempotency scenarios"
      >
        {IDEMPOTENCY_SCENARIOS.map((item) => {
          const active = item.id === scenario.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              aria-pressed={active}
              className={`rounded-full border px-3.5 py-1.5 font-tech-mono text-[10px] uppercase tracking-[0.1em] transition-colors ${
                active
                  ? item.httpStatus === 200
                    ? "border-[var(--accent-mint)] bg-[#0f2620] text-[var(--accent-mint)]"
                    : "border-[var(--accent-gold)] bg-[#1f180b] text-[var(--accent-gold)]"
                  : "border-[var(--hairline-dark)] bg-[#0d1413] text-[var(--ink-light-soft)] hover:text-[var(--ink-light)]"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Inspector Grid */}
      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Request & Hashing State */}
        <div className="min-w-0 space-y-4 rounded-2xl border border-[var(--hairline-dark)] bg-[#0d1413] p-5 lg:col-span-6">
          <div>
            <span className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted-dark)]">
              Incoming Request Headers
            </span>
            <pre className="mt-1.5 overflow-x-auto rounded-xl border border-[var(--hairline-dark)] bg-[#070b0a] p-3 font-tech-mono text-[11px] leading-relaxed text-[var(--ink-light)]">
              {scenario.headers}
            </pre>
          </div>

          <div>
            <span className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted-dark)]">
              JSON Body
            </span>
            <pre className="mt-1.5 overflow-x-auto rounded-xl border border-[var(--hairline-dark)] bg-[#070b0a] p-3 font-tech-mono text-[11px] leading-relaxed text-[var(--ink-light-soft)]">
              {scenario.requestBody}
            </pre>
          </div>

          <div className="space-y-2 border-t border-[var(--hairline-dark)] pt-3 text-xs">
            <div>
              <span className="block font-tech-mono text-[9px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                Canonical Hash Check (SHA-256)
              </span>
              <code className="mt-0.5 block break-all font-tech-mono text-[11px] text-[var(--ink-light)]">
                {scenario.canonicalHashInput}
              </code>
            </div>
            <div>
              <span className="block font-tech-mono text-[9px] uppercase tracking-[0.14em] text-[var(--accent-mint)]">
                idempotency_records State
              </span>
              <span className="mt-0.5 block text-[var(--ink-light-soft)]">
                {scenario.idempotencyTableState}
              </span>
            </div>
          </div>
        </div>

        {/* Outcome & Ledger Delta */}
        <div
          className={`min-w-0 flex flex-col justify-between rounded-2xl border p-5 lg:col-span-6 ${
            isSuccess
              ? "border-[#27574b] bg-[#081512]"
              : isConflict
                ? "border-[#634c22] bg-[#16120a]"
                : "border-[#5d332c] bg-[#170d0c]"
          }`}
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-tech-mono text-[11px] uppercase tracking-[0.14em]">
                {isSuccess ? (
                  <CheckCircle2 className="h-4 w-4 text-[var(--accent-mint)]" aria-hidden="true" />
                ) : isConflict ? (
                  <ShieldAlert className="h-4 w-4 text-[var(--accent-gold)]" aria-hidden="true" />
                ) : (
                  <XCircle className="h-4 w-4 text-[var(--accent-amber)]" aria-hidden="true" />
                )}
                <span
                  className={
                    isSuccess
                      ? "text-[var(--accent-mint)]"
                      : isConflict
                        ? "text-[var(--accent-gold)]"
                        : "text-[var(--accent-amber)]"
                  }
                >
                  {scenario.outcomeBadge}
                </span>
              </div>

              <span className="rounded-md border border-[var(--hairline-dark)] bg-[#070b0a] px-2.5 py-1 font-tech-mono text-[10px] text-[var(--ink-light)]">
                usage_events: {scenario.usageEventsDelta}
              </span>
            </div>

            <pre className="mt-4 overflow-x-auto rounded-xl border border-[var(--hairline-dark)] bg-[#070b0a] p-3.5 font-tech-mono text-[11px] leading-relaxed text-[var(--ink-light)]">
              {scenario.responseJson}
            </pre>
          </div>

          <p className="mt-4 border-t border-[var(--hairline-dark)] pt-3 text-xs leading-relaxed text-[var(--ink-light-soft)] sm:text-[13px]">
            {scenario.explanation}
          </p>
        </div>
      </div>
    </div>
  );
}

/**
 * Section 06: Interactive Quota Boundary & Concurrency Explorer.
 * Conceptual demonstration using verified Free / Pro limits from app/config.py.
 */
export function QuotaBoundaryExplorer() {
  const [planId, setPlanId] = useState<PlanConfig["id"]>("plan_free");
  const [usedCalls, setUsedCalls] = useState<number>(999);
  const [usedTokens, setUsedTokens] = useState<number>(98_500);
  const [requestedTokens, setRequestedTokens] = useState<number>(1_500);

  const plan = PLANS.find((p) => p.id === planId) ?? PLANS[0];
  const requestedCalls = 1;

  const callsAfter = usedCalls + requestedCalls;
  const tokensAfter = usedTokens + requestedTokens;

  const callsExceeded = callsAfter > plan.apiCallLimit;
  const tokensExceeded = tokensAfter > plan.aiTokenLimit;
  const allowed = !callsExceeded && !tokensExceeded;

  const remainingCallsBefore = Math.max(0, plan.apiCallLimit - usedCalls);
  const remainingTokensBefore = Math.max(0, plan.aiTokenLimit - usedTokens);

  const applyPreset = (
    pId: PlanConfig["id"],
    calls: number,
    tokens: number,
    reqTok: number
  ) => {
    setPlanId(pId);
    setUsedCalls(calls);
    setUsedTokens(tokens);
    setRequestedTokens(reqTok);
  };

  const decisionPayload = allowed
    ? JSON.stringify(
        {
          decision: "ALLOWED",
          http_status: 200,
          lock_acquired: "subscriptions row (SELECT FOR UPDATE) + per-tenant mutex",
          post_commit_usage: {
            api_calls: `${callsAfter.toLocaleString("en-US")} / ${plan.apiCallLimit.toLocaleString("en-US")}`,
            ai_tokens: `${tokensAfter.toLocaleString("en-US")} / ${plan.aiTokenLimit.toLocaleString("en-US")}`,
          },
        },
        null,
        2
      )
    : JSON.stringify(
        {
          error: "quota_exceeded",
          message: callsExceeded
            ? "Monthly API call quota exceeded."
            : "Monthly AI token quota exceeded.",
          used: callsExceeded ? usedCalls : usedTokens,
          limit: callsExceeded ? plan.apiCallLimit : plan.aiTokenLimit,
          requested: callsExceeded ? requestedCalls : requestedTokens,
        },
        null,
        2
      );

  return (
    <div className="rounded-[24px] border border-[var(--hairline-dark-strong)] bg-[#0a100f] p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--hairline-dark)] pb-4">
        <div>
          <span className="font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
            Interactive Quota Boundary Explorer
          </span>
          <p className="mt-0.5 text-xs text-[var(--ink-light-soft)]">
            Models <code className="text-[var(--ink-light)]">QuotaService.check_and_assert_quota</code> boundary rules (<code className="text-[var(--ink-light)]">used + requested &lt;= limit</code>).
          </p>
        </div>
        <span className="rounded-full border border-[#5d4f2c] bg-[#17140b] px-3 py-1 font-tech-mono text-[10px] uppercase tracking-[0.12em] text-[var(--accent-gold)]">
          Conceptual demonstration · not a live backend call
        </span>
      </div>

      {/* Presets */}
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => applyPreset("plan_free", 999, 50_000, 1_500)}
          className="rounded-full border border-[var(--hairline-dark)] bg-[#0e1514] px-3 py-1 font-tech-mono text-[10px] uppercase tracking-[0.1em] text-[var(--ink-light-soft)] hover:border-[var(--accent-mint)] hover:text-[var(--accent-mint)]"
        >
          999 / 1,000 Boundary (Allowed)
        </button>
        <button
          type="button"
          onClick={() => applyPreset("plan_free", 1_000, 50_000, 1_500)}
          className="rounded-full border border-[var(--hairline-dark)] bg-[#0e1514] px-3 py-1 font-tech-mono text-[10px] uppercase tracking-[0.1em] text-[var(--ink-light-soft)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
        >
          1,000 / 1,000 Calls Exhausted (429)
        </button>
        <button
          type="button"
          onClick={() => applyPreset("plan_free", 120, 99_200, 1_200)}
          className="rounded-full border border-[var(--hairline-dark)] bg-[#0e1514] px-3 py-1 font-tech-mono text-[10px] uppercase tracking-[0.1em] text-[var(--ink-light-soft)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
        >
          Token Cap Breach (429)
        </button>
        <button
          type="button"
          onClick={() => applyPreset("plan_pro", 1_000, 100_000, 2_500)}
          className="rounded-full border border-[var(--hairline-dark)] bg-[#0e1514] px-3 py-1 font-tech-mono text-[10px] uppercase tracking-[0.1em] text-[var(--ink-light-soft)] hover:border-[var(--accent-mint)] hover:text-[var(--accent-mint)]"
        >
          Upgraded to Pro (10k / 1M)
        </button>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Controls */}
        <div className="space-y-4 rounded-2xl border border-[var(--hairline-dark)] bg-[#0d1413] p-5 lg:col-span-6">
          {/* Plan Switch */}
          <div>
            <span className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted-dark)]">
              Active Subscription Plan
            </span>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {PLANS.map((p) => {
                const selected = p.id === planId;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setPlanId(p.id);
                      if (usedCalls > p.apiCallLimit) setUsedCalls(p.apiCallLimit);
                      if (usedTokens > p.aiTokenLimit) setUsedTokens(p.aiTokenLimit);
                    }}
                    aria-pressed={selected}
                    className={`rounded-xl border p-3 text-left transition-colors ${
                      selected
                        ? "border-[var(--accent-mint)] bg-[#0f241e]"
                        : "border-[var(--hairline-dark)] bg-[#090e0d] hover:border-[var(--hairline-dark-strong)]"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-display-grotesk text-sm font-semibold text-[var(--ink-light)]">
                        {p.name}
                      </span>
                      <span className="font-tech-mono text-[10px] text-[var(--accent-gold)]">
                        {p.priceLabel}
                      </span>
                    </div>
                    <div className="mt-1 font-tech-mono text-[10px] text-[var(--ink-muted-dark)]">
                      {p.apiCallLimit.toLocaleString("en-US")} calls · {p.aiTokenLimit.toLocaleString("en-US")} tokens
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sliders */}
          <div>
            <div className="flex justify-between text-xs">
              <label htmlFor="quota-used-calls" className="font-tech-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-light-soft)]">
                Current Period API Calls Used
              </label>
              <span className="font-tech-mono text-[11px] text-[var(--accent-mint)]">
                {usedCalls.toLocaleString("en-US")} / {plan.apiCallLimit.toLocaleString("en-US")}
              </span>
            </div>
            <input
              id="quota-used-calls"
              type="range"
              min={0}
              max={plan.apiCallLimit}
              step={plan.id === "plan_free" ? 1 : 50}
              value={usedCalls}
              onChange={(e) => setUsedCalls(Number(e.target.value))}
              className="mt-1.5 w-full accent-[#8be0c5]"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs">
              <label htmlFor="quota-used-tokens" className="font-tech-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-light-soft)]">
                Current Period AI Tokens Used
              </label>
              <span className="font-tech-mono text-[11px] text-[var(--accent-mint)]">
                {usedTokens.toLocaleString("en-US")} / {plan.aiTokenLimit.toLocaleString("en-US")}
              </span>
            </div>
            <input
              id="quota-used-tokens"
              type="range"
              min={0}
              max={plan.aiTokenLimit}
              step={plan.id === "plan_free" ? 500 : 5_000}
              value={usedTokens}
              onChange={(e) => setUsedTokens(Number(e.target.value))}
              className="mt-1.5 w-full accent-[#8be0c5]"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs">
              <label htmlFor="quota-req-tokens" className="font-tech-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-light-soft)]">
                Incoming Request Tokens (+1 API call)
              </label>
              <span className="font-tech-mono text-[11px] text-[var(--accent-gold)]">
                +{requestedTokens.toLocaleString("en-US")} tokens
              </span>
            </div>
            <input
              id="quota-req-tokens"
              type="range"
              min={100}
              max={20_000}
              step={100}
              value={requestedTokens}
              onChange={(e) => setRequestedTokens(Number(e.target.value))}
              className="mt-1.5 w-full accent-[#d4bc94]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 border-t border-[var(--hairline-dark)] pt-3 text-xs">
            <div className="rounded-xl border border-[var(--hairline-dark)] bg-[#090e0d] p-3">
              <span className="block font-tech-mono text-[9px] uppercase tracking-[0.12em] text-[var(--ink-muted-dark)]">
                Remaining Calls
              </span>
              <span className="font-display-grotesk mt-1 block text-lg font-bold text-[var(--ink-light)]">
                {remainingCallsBefore.toLocaleString("en-US")}
              </span>
            </div>
            <div className="rounded-xl border border-[var(--hairline-dark)] bg-[#090e0d] p-3">
              <span className="block font-tech-mono text-[9px] uppercase tracking-[0.12em] text-[var(--ink-muted-dark)]">
                Remaining Tokens
              </span>
              <span className="font-display-grotesk mt-1 block text-lg font-bold text-[var(--ink-light)]">
                {remainingTokensBefore.toLocaleString("en-US")}
              </span>
            </div>
          </div>
        </div>

        {/* Decision Output */}
        <div
          className={`flex min-w-0 flex-col justify-between rounded-2xl border p-5 lg:col-span-6 ${
            allowed ? "border-[#27574b] bg-[#081512]" : "border-[#634c22] bg-[#16120a]"
          }`}
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-tech-mono text-[11px] uppercase tracking-[0.14em]">
                {allowed ? (
                  <>
                    <CheckCircle2 className="h-4 w-4 text-[var(--accent-mint)]" aria-hidden="true" />
                    <span className="text-[var(--accent-mint)]">200 OK · Within Quota Boundary</span>
                  </>
                ) : (
                  <>
                    <AlertTriangle className="h-4 w-4 text-[var(--accent-gold)]" aria-hidden="true" />
                    <span className="text-[var(--accent-gold)]">429 Too Many Requests</span>
                  </>
                )}
              </div>
              <span className="inline-flex items-center gap-1 font-tech-mono text-[10px] text-[var(--ink-muted-dark)]">
                <Lock className="h-3 w-3 text-[var(--accent-mint)]" aria-hidden="true" />
                Zero writes on 429
              </span>
            </div>

            <pre className="mt-4 overflow-x-auto rounded-xl border border-[var(--hairline-dark)] bg-[#070b0a] p-3.5 font-tech-mono text-[11px] leading-relaxed text-[var(--ink-light)]">
              {decisionPayload}
            </pre>
          </div>

          <div className="mt-4 space-y-2 border-t border-[var(--hairline-dark)] pt-3 text-xs leading-relaxed text-[var(--ink-light-soft)]">
            <p>
              <strong className="text-[var(--ink-light)]">Active Period Rule:</strong> {plan.periodRule}
            </p>
            <p className="flex items-start gap-2">
              <RefreshCw className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-mint)]" aria-hidden="true" />
              <span>
                In <code className="text-[var(--ink-light)]">test_concurrency.py</code>, 10 parallel requests arriving at 999/1,000 serialized cleanly into exactly 1×200 OK and 9×429 responses (note: tests run on SQLite using <code className="text-[var(--ink-light)]">threading.Lock</code>; multi-worker PostgreSQL relies on <code className="text-[var(--ink-light)]">SELECT ... FOR UPDATE</code>).
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
