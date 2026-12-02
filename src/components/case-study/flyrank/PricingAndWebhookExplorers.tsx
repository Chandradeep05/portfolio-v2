"use client";

import React, { useState } from "react";
import { Calculator, CheckCircle2, CreditCard, ShieldAlert } from "lucide-react";
import { PRICING_RATES, WEBHOOK_SCENARIOS } from "@/data/flyrank";

function clampInt(raw: string, max: number): number {
  const parsed = Number.parseInt(raw, 10);
  if (Number.isNaN(parsed) || parsed < 0) return 0;
  return Math.min(max, parsed);
}

/**
 * Section 07: Interactive Integer Microdollar Pricing Explorer.
 * Mirrors app/services/cost_engine.py line-for-line:
 * - Per-category integer floor division (// 1000)
 * - Reasoning tokens priced at output rate
 * - Final ceiling division to integer cents: (microdollars + 9999) // 10000
 */
export function PricingCalculatorExplorer() {
  const [apiCalls, setApiCalls] = useState<number>(1);
  const [inputTokens, setInputTokens] = useState<number>(1_000);
  const [cachedInputTokens, setCachedInputTokens] = useState<number>(500);
  const [outputTokens, setOutputTokens] = useState<number>(800);
  const [reasoningTokens, setReasoningTokens] = useState<number>(200);

  const apiCost = apiCalls * PRICING_RATES.apiCallMicrodollars;
  const inputCost = Math.floor((inputTokens * PRICING_RATES.inputPer1kMicrodollars) / 1000);
  const cachedCost = Math.floor(
    (cachedInputTokens * PRICING_RATES.cachedInputPer1kMicrodollars) / 1000
  );
  const billableOutputTokens = outputTokens + reasoningTokens;
  const outputCost = Math.floor(
    (billableOutputTokens * PRICING_RATES.outputPer1kMicrodollars) / 1000
  );

  const tokenCost = inputCost + cachedCost + outputCost;
  const totalMicrodollars = apiCost + tokenCost;
  const amountCents =
    totalMicrodollars <= 0 ? 0 : Math.floor((totalMicrodollars + 9999) / 10000);
  const totalTokens = inputTokens + cachedInputTokens + outputTokens + reasoningTokens;

  return (
    <div className="rounded-[24px] border border-[var(--hairline-dark-strong)] bg-[#0a100f] p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--hairline-dark)] pb-4">
        <div>
          <span className="font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
            Interactive Integer Microdollar Calculator
          </span>
          <p className="mt-0.5 text-xs text-[var(--ink-light-soft)]">
            Mirrors <code className="text-[var(--ink-light)]">CostEngine</code> integer arithmetic ($1.00 = 1,000,000 µ$; 1¢ = 10,000 µ$). Zero floating-point math.
          </p>
        </div>
        <span className="rounded-full border border-[#5d4f2c] bg-[#17140b] px-3 py-1 font-tech-mono text-[10px] uppercase tracking-[0.12em] text-[var(--accent-gold)]">
          Verified CostEngine rules · conceptual calculator
        </span>
      </div>

      {/* Presets */}
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => {
            setApiCalls(1);
            setInputTokens(1_000);
            setCachedInputTokens(500);
            setOutputTokens(800);
            setReasoningTokens(200);
          }}
          className="rounded-full border border-[var(--hairline-dark)] bg-[#0e1514] px-3 py-1 font-tech-mono text-[10px] uppercase tracking-[0.1em] text-[var(--ink-light-soft)] hover:border-[var(--accent-mint)] hover:text-[var(--accent-mint)]"
        >
          Test Vector (test_pricing.py: 28,375 µ$ → 3¢)
        </button>
        <button
          type="button"
          onClick={() => {
            setApiCalls(1);
            setInputTokens(0);
            setCachedInputTokens(2_000);
            setOutputTokens(0);
            setReasoningTokens(0);
          }}
          className="rounded-full border border-[var(--hairline-dark)] bg-[#0e1514] px-3 py-1 font-tech-mono text-[10px] uppercase tracking-[0.1em] text-[var(--ink-light-soft)] hover:border-[var(--accent-mint)] hover:text-[var(--accent-mint)]"
        >
          Cached Input Discount (75% off)
        </button>
        <button
          type="button"
          onClick={() => {
            setApiCalls(1);
            setInputTokens(1);
            setCachedInputTokens(0);
            setOutputTokens(0);
            setReasoningTokens(0);
          }}
          className="rounded-full border border-[var(--hairline-dark)] bg-[#0e1514] px-3 py-1 font-tech-mono text-[10px] uppercase tracking-[0.1em] text-[var(--ink-light-soft)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)]"
        >
          Ceiling Boundary (10,003 µ$ → 2¢)
        </button>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Inputs */}
        <div className="grid grid-cols-1 gap-3 rounded-2xl border border-[var(--hairline-dark)] bg-[#0d1413] p-5 sm:grid-cols-2 lg:col-span-6">
          <div>
            <label
              htmlFor="calc-api-calls"
              className="block font-tech-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-light-soft)]"
            >
              API Calls (10,000 µ$ / call)
            </label>
            <input
              id="calc-api-calls"
              type="number"
              min={0}
              max={10000}
              value={apiCalls}
              onChange={(e) => setApiCalls(clampInt(e.target.value, 10000))}
              className="mt-1.5 w-full rounded-xl border border-[var(--hairline-dark-strong)] bg-[#070b0a] px-3 py-2 font-tech-mono text-sm text-[var(--ink-light)]"
            />
          </div>

          <div>
            <label
              htmlFor="calc-input-tok"
              className="block font-tech-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-light-soft)]"
            >
              Input Tokens (3,000 µ$ / 1k)
            </label>
            <input
              id="calc-input-tok"
              type="number"
              min={0}
              max={1000000}
              step={100}
              value={inputTokens}
              onChange={(e) => setInputTokens(clampInt(e.target.value, 1000000))}
              className="mt-1.5 w-full rounded-xl border border-[var(--hairline-dark-strong)] bg-[#070b0a] px-3 py-2 font-tech-mono text-sm text-[var(--ink-light)]"
            />
          </div>

          <div>
            <label
              htmlFor="calc-cached-tok"
              className="block font-tech-mono text-[10px] uppercase tracking-[0.12em] text-[var(--accent-mint)]"
            >
              Cached Input (750 µ$ / 1k · 75% off)
            </label>
            <input
              id="calc-cached-tok"
              type="number"
              min={0}
              max={1000000}
              step={100}
              value={cachedInputTokens}
              onChange={(e) => setCachedInputTokens(clampInt(e.target.value, 1000000))}
              className="mt-1.5 w-full rounded-xl border border-[var(--hairline-dark-strong)] bg-[#070b0a] px-3 py-2 font-tech-mono text-sm text-[var(--ink-light)]"
            />
          </div>

          <div>
            <label
              htmlFor="calc-output-tok"
              className="block font-tech-mono text-[10px] uppercase tracking-[0.12em] text-[var(--ink-light-soft)]"
            >
              Output Tokens (15,000 µ$ / 1k)
            </label>
            <input
              id="calc-output-tok"
              type="number"
              min={0}
              max={1000000}
              step={100}
              value={outputTokens}
              onChange={(e) => setOutputTokens(clampInt(e.target.value, 1000000))}
              className="mt-1.5 w-full rounded-xl border border-[var(--hairline-dark-strong)] bg-[#070b0a] px-3 py-2 font-tech-mono text-sm text-[var(--ink-light)]"
            />
          </div>

          <div className="sm:col-span-2">
            <label
              htmlFor="calc-reason-tok"
              className="block font-tech-mono text-[10px] uppercase tracking-[0.12em] text-[var(--accent-gold)]"
            >
              Reasoning Tokens (counted as output @ 15,000 µ$ / 1k)
            </label>
            <input
              id="calc-reason-tok"
              type="number"
              min={0}
              max={1000000}
              step={100}
              value={reasoningTokens}
              onChange={(e) => setReasoningTokens(clampInt(e.target.value, 1000000))}
              className="mt-1.5 w-full rounded-xl border border-[var(--hairline-dark-strong)] bg-[#070b0a] px-3 py-2 font-tech-mono text-sm text-[var(--ink-light)]"
            />
          </div>
        </div>

        {/* Exact Integer Breakdown */}
        <div className="flex min-w-0 flex-col justify-between rounded-2xl border border-[#27574b] bg-[#081512] p-5 lg:col-span-6">
          <div>
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
                <Calculator className="h-3.5 w-3.5" aria-hidden="true" />
                Exact Integer Breakdown
              </span>
              <span className="font-tech-mono text-[10px] text-[var(--ink-muted-dark)]">
                {totalTokens.toLocaleString("en-US")} total quota tokens
              </span>
            </div>

            <dl className="mt-4 space-y-2.5 text-xs">
              <div className="flex justify-between gap-2 border-b border-[var(--hairline-dark)] pb-2">
                <dt className="text-[var(--ink-light-soft)]">
                  API Calls ({apiCalls.toLocaleString("en-US")} × 10,000)
                </dt>
                <dd className="font-tech-mono text-[var(--ink-light)]">
                  {apiCost.toLocaleString("en-US")} µ$
                </dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-[var(--hairline-dark)] pb-2">
                <dt className="text-[var(--ink-light-soft)]">
                  Standard Input ({inputTokens.toLocaleString("en-US")} × 3,000 // 1,000)
                </dt>
                <dd className="font-tech-mono text-[var(--ink-light)]">
                  {inputCost.toLocaleString("en-US")} µ$
                </dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-[var(--hairline-dark)] pb-2">
                <dt className="text-[var(--ink-light-soft)]">
                  Cached Input ({cachedInputTokens.toLocaleString("en-US")} × 750 // 1,000)
                </dt>
                <dd className="font-tech-mono text-[var(--accent-mint)]">
                  {cachedCost.toLocaleString("en-US")} µ$
                </dd>
              </div>
              <div className="flex justify-between gap-2 border-b border-[var(--hairline-dark)] pb-2">
                <dt className="text-[var(--ink-light-soft)]">
                  Output + Reasoning ({billableOutputTokens.toLocaleString("en-US")} × 15,000 // 1,000)
                </dt>
                <dd className="font-tech-mono text-[var(--accent-gold)]">
                  {outputCost.toLocaleString("en-US")} µ$
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 border-t border-[var(--hairline-dark)] pt-4 sm:grid-cols-2">
            <div className="rounded-xl border border-[var(--hairline-dark)] bg-[#070b0a] p-3.5">
              <span className="font-tech-mono text-[9px] uppercase tracking-[0.14em] text-[var(--ink-muted-dark)]">
                Persisted Ledger (BigInteger)
              </span>
              <div className="font-display-grotesk mt-1 text-xl font-bold text-[var(--ink-light)]">
                {totalMicrodollars.toLocaleString("en-US")} µ$
              </div>
            </div>
            <div className="rounded-xl border border-[#2a5c50] bg-[#0c211b] p-3.5">
              <span className="font-tech-mono text-[9px] uppercase tracking-[0.14em] text-[var(--accent-mint)]">
                API Boundary (Ceil Cents)
              </span>
              <div className="font-display-grotesk mt-1 text-xl font-bold text-[var(--accent-mint)]">
                {amountCents.toLocaleString("en-US")} ¢ (${(amountCents / 100).toFixed(2)})
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Section 08: Interactive Stripe Test-Mode Checkout & Webhook Lifecycle Explorer.
 */
export function WebhookLifecycleExplorer() {
  const [selectedId, setSelectedId] = useState<string>(WEBHOOK_SCENARIOS[2].id);
  const scenario =
    WEBHOOK_SCENARIOS.find((s) => s.id === selectedId) ?? WEBHOOK_SCENARIOS[2];

  const isError = scenario.httpStatus >= 400;

  return (
    <div className="rounded-[24px] border border-[var(--hairline-dark-strong)] bg-[#0a100f] p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--hairline-dark)] pb-4">
        <div>
          <span className="font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
            Interactive Stripe Test-Mode Lifecycle Explorer
          </span>
          <p className="mt-0.5 text-xs text-[var(--ink-light-soft)]">
            Traces HMAC-SHA256 verification, <code className="text-[var(--ink-light)]">stripe_events</code> deduplication, and in-place <code className="text-[var(--ink-light)]">subscriptions</code> transitions.
          </p>
        </div>
        <span className="rounded-full border border-[#5d4f2c] bg-[#17140b] px-3 py-1 font-tech-mono text-[10px] uppercase tracking-[0.12em] text-[var(--accent-gold)]">
          Test-mode handler trace · no live Stripe calls
        </span>
      </div>

      {/* Step Buttons */}
      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Stripe webhook lifecycle states">
        {WEBHOOK_SCENARIOS.map((item) => {
          const active = item.id === scenario.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedId(item.id)}
              aria-pressed={active}
              className={`rounded-full border px-3.5 py-1.5 font-tech-mono text-[10px] uppercase tracking-[0.1em] transition-colors ${
                active
                  ? item.httpStatus >= 400
                    ? "border-[var(--accent-gold)] bg-[#1f180b] text-[var(--accent-gold)]"
                    : "border-[var(--accent-mint)] bg-[#0f2620] text-[var(--accent-mint)]"
                  : "border-[var(--hairline-dark)] bg-[#0d1413] text-[var(--ink-light-soft)] hover:text-[var(--ink-light)]"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {/* Detail Panel */}
      <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="min-w-0 space-y-3 rounded-2xl border border-[var(--hairline-dark)] bg-[#0d1413] p-5 lg:col-span-6">
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-2 font-tech-mono text-xs text-[var(--accent-mint)]">
              <CreditCard className="h-3.5 w-3.5" aria-hidden="true" />
              {scenario.endpoint}
            </span>
            <span className="rounded border border-[var(--hairline-dark)] bg-[#070b0a] px-2 py-0.5 font-tech-mono text-[10px] text-[var(--ink-light)]">
              HTTP {scenario.httpStatus}
            </span>
          </div>

          <div className="space-y-2.5 border-t border-[var(--hairline-dark)] pt-3 text-xs">
            <div>
              <span className="block font-tech-mono text-[9px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                Signature / Auth Gate
              </span>
              <span className="mt-0.5 block text-[var(--ink-light)]">{scenario.signatureCheck}</span>
            </div>
            <div>
              <span className="block font-tech-mono text-[9px] uppercase tracking-[0.14em] text-[var(--accent-mint)]">
                Deduplication Ledger (stripe_events)
              </span>
              <span className="mt-0.5 block text-[var(--ink-light-soft)]">{scenario.dedupState}</span>
            </div>
            <div className="grid grid-cols-1 gap-2 pt-1 sm:grid-cols-2">
              <div className="rounded-xl border border-[var(--hairline-dark)] bg-[#070b0a] p-3">
                <span className="block font-tech-mono text-[9px] uppercase tracking-[0.12em] text-[var(--ink-muted-dark)]">
                  Before
                </span>
                <span className="mt-1 block text-[11px] text-[var(--ink-light-soft)]">
                  {scenario.subscriptionBefore}
                </span>
              </div>
              <div className="rounded-xl border border-[var(--hairline-dark)] bg-[#070b0a] p-3">
                <span className="block font-tech-mono text-[9px] uppercase tracking-[0.12em] text-[var(--accent-mint)]">
                  After
                </span>
                <span className="mt-1 block text-[11px] text-[var(--ink-light)]">
                  {scenario.subscriptionAfter}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div
          className={`flex min-w-0 flex-col justify-between rounded-2xl border p-5 lg:col-span-6 ${
            isError ? "border-[#634c22] bg-[#16120a]" : "border-[#27574b] bg-[#081512]"
          }`}
        >
          <div>
            <div className="flex items-center gap-2 font-tech-mono text-[11px] uppercase tracking-[0.14em]">
              {isError ? (
                <>
                  <ShieldAlert className="h-4 w-4 text-[var(--accent-gold)]" aria-hidden="true" />
                  <span className="text-[var(--accent-gold)]">{scenario.statusLabel}</span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-4 w-4 text-[var(--accent-mint)]" aria-hidden="true" />
                  <span className="text-[var(--accent-mint)]">{scenario.statusLabel}</span>
                </>
              )}
            </div>
            <pre className="mt-4 overflow-x-auto rounded-xl border border-[var(--hairline-dark)] bg-[#070b0a] p-3.5 font-tech-mono text-[11px] leading-relaxed text-[var(--ink-light)]">
              {scenario.responseJson}
            </pre>
          </div>
          <p className="mt-4 border-t border-[var(--hairline-dark)] pt-3 text-xs leading-relaxed text-[var(--ink-light-soft)] sm:text-[13px]">
            {scenario.notes}
          </p>
        </div>
      </div>
    </div>
  );
}
