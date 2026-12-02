"use client";

import React, { useState } from "react";
import { Activity, ShieldAlert, ShieldCheck, Zap } from "lucide-react";

type ProviderId = "twelvedata" | "nse" | "finnhub" | "fmp" | "upstox";
type BreakerState = "CLOSED" | "OPEN" | "HALF_OPEN";

const PROVIDERS: Record<
  ProviderId,
  {
    name: string;
    market: string;
    limits: string;
    capabilities: string[];
    note: string;
  }
> = {
  twelvedata: {
    name: "Twelve Data",
    market: "US Equities (NYSE / NASDAQ)",
    limits: "8 req/min · 800 req/day",
    capabilities: ["Quote", "OHLCV History", "Company Info", "Partial Fundamentals"],
    note: "Primary US price feed governed by central Redis Lua ZSET sliding-window script.",
  },
  nse: {
    name: "NSE India Adapter",
    market: "Indian Equities (NSE)",
    limits: "5 req/sec · 30 req/min · 3,000 req/day",
    capabilities: ["Quote", "OHLCV History", "Company Info", "Fundamentals"],
    note: "Custom cookie-managed httpx session with 1.5s spacing + 3-state circuit breaker & auditable BSE/NSE share overrides.",
  },
  finnhub: {
    name: "Finnhub",
    market: "Global News & Profiles",
    limits: "30 req/sec · 60 req/min · 10,000 req/day",
    capabilities: ["Quote", "Company Info", "Fundamentals", "News Feed"],
    note: "Feeds real-time market news into ARTH's 15-source sentiment polarity & RAG research synthesizer.",
  },
  fmp: {
    name: "Financial Modeling Prep",
    market: "Statements & Ratios",
    limits: "250 req/day",
    capabilities: ["Fundamentals", "Income / Balance / Cashflow Statements"],
    note: "Strictly gated by 24h Redis caching and daily Lua budget counter to preserve scarce 250/day quota.",
  },
  upstox: {
    name: "Upstox",
    market: "Indian Equities Backup",
    limits: "10 req/sec · 300 req/min · 10,000 req/day",
    capabilities: ["Quote", "OHLCV", "Fundamentals", "News", "Financials"],
    note: "Secondary Indian market provider route when NSE circuit breaker opens.",
  },
};

/**
 * Interactive architecture demonstration for /arth grounded directly in
 * backend/app/core/provider_quota.py and backend/app/data/adapters/nse.py.
 */
export function CircuitBreakerExplorer() {
  const [selectedProvider, setSelectedProvider] = useState<ProviderId>("nse");
  const [breakerState, setBreakerState] = useState<BreakerState>("CLOSED");

  const provider = PROVIDERS[selectedProvider];

  return (
    <div className="rounded-[24px] border border-[var(--hairline-dark-strong)] bg-[#0b1010] p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--hairline-dark)] pb-5">
        <div>
          <span className="font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
            Interactive Architecture Explorer · ARTH Backend
          </span>
          <h3 className="font-display-grotesk mt-1 text-xl font-semibold text-[var(--ink-light)] sm:text-2xl">
            Provider Capability Matrix &amp; NSE Circuit Breaker
          </h3>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(["CLOSED", "OPEN", "HALF_OPEN"] as BreakerState[]).map((state) => (
            <button
              key={state}
              type="button"
              onClick={() => setBreakerState(state)}
              className={`rounded-full border px-3 py-1 font-tech-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                breakerState === state
                  ? state === "OPEN"
                    ? "border-transparent bg-[#e5a96d] font-semibold text-[#111414]"
                    : "border-transparent bg-[var(--accent-mint)] font-semibold text-[#111414]"
                  : "border-[var(--hairline-dark)] text-[var(--ink-muted-dark)] hover:text-[var(--ink-light)]"
              }`}
            >
              {state}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Provider Selector */}
        <div className="flex flex-col gap-2 lg:col-span-4">
          {(Object.keys(PROVIDERS) as ProviderId[]).map((id) => {
            const item = PROVIDERS[id];
            const active = id === selectedProvider;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setSelectedProvider(id)}
                className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition-all ${
                  active
                    ? "border-[var(--accent-mint)] bg-[#11221e] text-[var(--ink-light)]"
                    : "border-[var(--hairline-dark)] bg-[#0e1413] text-[var(--ink-light-soft)] hover:border-[var(--hairline-dark-strong)]"
                }`}
              >
                <div>
                  <div className="text-sm font-medium">{item.name}</div>
                  <div className="font-tech-mono text-[10px] text-[var(--ink-muted-dark)]">
                    {item.limits}
                  </div>
                </div>
                <Zap
                  className={`h-3.5 w-3.5 ${active ? "text-[var(--accent-mint)]" : "opacity-30"}`}
                  aria-hidden="true"
                />
              </button>
            );
          })}
        </div>

        {/* Selected Provider Telemetry + Circuit Simulation */}
        <div className="flex flex-col justify-between rounded-2xl border border-[var(--hairline-dark)] bg-[#0f1615] p-5 lg:col-span-8">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-tech-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                {provider.market}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline-dark)] px-2.5 py-1 font-tech-mono text-[10px] uppercase tracking-[0.12em]">
                {breakerState === "CLOSED" && (
                  <>
                    <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent-mint)]" aria-hidden="true" />
                    <span className="text-[var(--accent-mint)]">Quota Governor Active</span>
                  </>
                )}
                {breakerState === "OPEN" && (
                  <>
                    <ShieldAlert className="h-3.5 w-3.5 text-[var(--accent-amber)]" aria-hidden="true" />
                    <span className="text-[var(--accent-amber)]">NSE Blocked (1h Cooldown)</span>
                  </>
                )}
                {breakerState === "HALF_OPEN" && (
                  <>
                    <Activity className="h-3.5 w-3.5 text-[var(--accent-gold)]" aria-hidden="true" />
                    <span className="text-[var(--accent-gold)]">Probing Recovery</span>
                  </>
                )}
              </span>
            </div>

            <h4 className="font-display-grotesk mt-3 text-2xl font-semibold text-[var(--ink-light)]">
              {provider.name}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-[var(--ink-light-soft)]">
              {provider.note}
            </p>

            <div className="mt-4 flex flex-wrap gap-1.5">
              {provider.capabilities.map((cap) => (
                <span
                  key={cap}
                  className="rounded-md border border-[var(--hairline-dark)] bg-[#0b1010] px-2.5 py-1 font-tech-mono text-[10px] uppercase tracking-[0.08em] text-[var(--ink-light)]"
                >
                  {cap}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 border-t border-[var(--hairline-dark)] pt-4 font-tech-mono text-xs text-[var(--ink-muted-dark)]">
            {breakerState === "CLOSED" &&
              "Flow: Request -> Redis Lua ZSET acquire() -> Upstream fetch -> Cache TTL 300s."}
            {breakerState === "OPEN" &&
              "Flow: 3 consecutive 403 WAF hits -> NSE circuit OPEN (returns None immediately; routes fallback to Upstox/yfinance)."}
            {breakerState === "HALF_OPEN" &&
              "Flow: 3600s cooldown elapsed -> single probe request permitted to test NSE session recovery."}
          </div>
        </div>
      </div>
    </div>
  );
}
