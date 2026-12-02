"use client";

import React, { useState } from "react";
import {
  Activity,
  Check,
  Compass,
  Network,
  ShieldCheck,
  X,
  Zap,
} from "lucide-react";
import {
  PROVIDER_CAPABILITIES,
  ROUTING_SCENARIOS,
  type ProviderCapabilitySpec,
  type RoutingScenarioSpec,
} from "@/data/arth";

type BreakerState = "CLOSED" | "OPEN" | "HALF_OPEN";

/**
 * Chapter 03 Market Infrastructure Simulator.
 * Combines conceptual Scenario A/B/C routing flows with the 5-adapter Capability Matrix
 * and 3-state circuit breaker visualization.
 */
export function ProviderRoutingSimulator() {
  const [scenarioId, setScenarioId] = useState<RoutingScenarioSpec["id"]>("us_market");
  const [selectedProviderId, setSelectedProviderId] =
    useState<ProviderCapabilitySpec["id"]>("upstox");
  const [breakerState, setBreakerState] = useState<BreakerState>("CLOSED");

  const scenario =
    ROUTING_SCENARIOS.find((s) => s.id === scenarioId) ?? ROUTING_SCENARIOS[0];
  const provider =
    PROVIDER_CAPABILITIES.find((p) => p.id === selectedProviderId) ??
    PROVIDER_CAPABILITIES[0];

  const handleScenarioClick = (id: RoutingScenarioSpec["id"]) => {
    setScenarioId(id);
    if (id === "us_market") {
      setSelectedProviderId("twelvedata");
    } else if (id === "india_upstox") {
      setSelectedProviderId("upstox");
    } else {
      setSelectedProviderId("nse");
    }
  };

  return (
    <div className="space-y-8">
      {/* ── Part 1: Conceptual Request & Quota Lifecycle Simulator ── */}
      <div className="rounded-[26px] border border-[var(--hairline-dark-strong)] bg-[#0b1010] p-4 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[var(--hairline-dark)] pb-5">
          <div className="min-w-0 max-w-full">
            <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
              <Network className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Interactive Architecture Simulation · Request &amp; Quota Lifecycle</span>
            </div>
            <h3 className="font-display-grotesk mt-2 break-words text-xl font-semibold tracking-tight text-[var(--ink-light)] sm:text-3xl">
              Multi-Provider Routing &amp; Graceful Degraded Availability
            </h3>
            <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--ink-light-soft)]">
              Compare how requests move across US providers, Indian feeds with Upstox enabled, and quota-protected fallback paths when upstream availability changes.
            </p>
          </div>

          <div className="max-w-full rounded-xl border border-[rgba(212,188,148,0.35)] bg-[#19160f] px-3.5 py-2 font-tech-mono text-[10px] uppercase tracking-[0.11em] text-[var(--accent-gold)]">
            Interactive Architecture Simulation — Not a Live Provider Connection
          </div>
        </div>

        {/* Scenario Buttons */}
        <div
          role="tablist"
          aria-label="Provider routing scenarios"
          className="mt-5 grid grid-cols-1 gap-2.5 md:grid-cols-3"
        >
          {ROUTING_SCENARIOS.map((item) => {
            const active = item.id === scenario.id;
            return (
              <button
                key={item.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => handleScenarioClick(item.id)}
                className={`rounded-2xl border p-4 text-left transition-all ${
                  active
                    ? "border-[var(--accent-mint)] bg-[#11221e] text-[var(--ink-light)]"
                    : "border-[var(--hairline-dark)] bg-[#0d1312] text-[var(--ink-light-soft)] hover:border-[var(--hairline-dark-strong)]"
                }`}
              >
                <div className="font-tech-mono text-[10px] uppercase tracking-[0.13em] text-[var(--accent-gold)]">
                  {item.outcomeStatus}
                </div>
                <div className="font-display-grotesk mt-1 text-base font-semibold text-[var(--ink-light)]">
                  {item.shortTitle}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Scenario Details */}
        <div
          role="tabpanel"
          aria-live="polite"
          className="mt-5 rounded-2xl border border-[var(--hairline-dark)] bg-[#0f1615] p-5 sm:p-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--hairline-dark)] pb-4">
            <div className="min-w-0 max-w-full">
              <div className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted-dark)]">
                Simulated Pattern
              </div>
              <div className="mt-1 break-words font-tech-mono text-xs text-[var(--accent-mint)] sm:text-sm">
                {scenario.requestPattern}
              </div>
            </div>

            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-tech-mono text-[10px] uppercase tracking-[0.11em] ${
                scenario.outcomeStatus === "GRACEFUL ABSTENTION"
                  ? "border-[rgba(229,169,109,0.45)] bg-[#22160e] text-[var(--accent-amber)]"
                  : scenario.outcomeStatus === "CAPABILITY ROUTED"
                  ? "border-[rgba(212,188,148,0.4)] bg-[#1d1810] text-[var(--accent-gold)]"
                  : "border-[rgba(139,224,197,0.4)] bg-[#0f251f] text-[var(--accent-mint)]"
              }`}
            >
              {scenario.outcomeStatus === "GRACEFUL ABSTENTION" ? (
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>{scenario.outcomeStatus}</span>
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {scenario.steps.map((st) => (
              <div
                key={st}
                className="rounded-xl border border-[var(--hairline-dark)] bg-[#0b1010] p-3.5 text-xs leading-relaxed text-[var(--ink-light-soft)]"
              >
                {st}
              </div>
            ))}
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-[var(--hairline-dark)] bg-[#0b1010] p-4">
              <div className="font-tech-mono text-[10px] uppercase tracking-[0.13em] text-[var(--accent-mint)]">
                Route Selected
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-light-soft)]">
                {scenario.selectedRoute}
              </p>
            </div>
            <div className="rounded-xl border border-[var(--hairline-dark)] bg-[#0b1010] p-4">
              <div className="font-tech-mono text-[10px] uppercase tracking-[0.13em] text-[var(--accent-gold)]">
                Cache &amp; Quota Protection
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-light-soft)]">
                {scenario.quotaPath}
              </p>
            </div>
            <div className="rounded-xl border border-[var(--hairline-dark)] bg-[#0b1010] p-4">
              <div className="font-tech-mono text-[10px] uppercase tracking-[0.13em] text-[var(--accent-amber)]">
                Architectural Behavior
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-light-soft)]">
                {scenario.outcomeSummary}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Part 2: Capability Matrix & 3-State Circuit Breaker ── */}
      <div className="rounded-[24px] border border-[var(--hairline-dark-strong)] bg-[#0b1010] p-4 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--hairline-dark)] pb-5">
          <div>
            <span className="font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-gold)]">
              Adapter Capability Matrix &amp; Circuit Breaker
            </span>
            <h3 className="font-display-grotesk mt-1 text-xl font-semibold text-[var(--ink-light)] sm:text-2xl">
              Five Market Adapters &amp; Fault Isolation States
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Simulate circuit breaker state">
            {(["CLOSED", "OPEN", "HALF_OPEN"] as BreakerState[]).map((state) => (
              <button
                key={state}
                type="button"
                aria-pressed={breakerState === state}
                onClick={() => setBreakerState(state)}
                className={`rounded-full border px-3 py-1 font-tech-mono text-[10px] uppercase tracking-[0.12em] transition-colors ${
                  breakerState === state
                    ? state === "OPEN"
                      ? "border-transparent bg-[var(--accent-amber)] font-semibold text-[#111414]"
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
          <div className="flex flex-col gap-2 lg:col-span-5">
            {PROVIDER_CAPABILITIES.map((item) => {
              const active = item.id === provider.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedProviderId(item.id)}
                  className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition-all ${
                    active
                      ? "border-[var(--accent-mint)] bg-[#11221e] text-[var(--ink-light)]"
                      : "border-[var(--hairline-dark)] bg-[#0e1413] text-[var(--ink-light-soft)] hover:border-[var(--hairline-dark-strong)]"
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-sm font-medium text-[var(--ink-light)]">{item.name}</div>
                    <div className="font-tech-mono text-[10px] text-[var(--ink-muted-dark)]">
                      {item.cadenceNote}
                    </div>
                  </div>
                  <Zap
                    className={`h-3.5 w-3.5 shrink-0 ${active ? "text-[var(--accent-mint)]" : "opacity-30"}`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          <div
            aria-live="polite"
            className="flex flex-col justify-between rounded-2xl border border-[var(--hairline-dark)] bg-[#0f1615] p-5 sm:p-6 lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-tech-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                  {provider.marketScope}
                </span>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline-dark)] px-2.5 py-1 font-tech-mono text-[10px] uppercase tracking-[0.11em]">
                  {breakerState === "CLOSED" && (
                    <>
                      <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent-mint)]" aria-hidden="true" />
                      <span className="text-[var(--accent-mint)]">Normal Routing</span>
                    </>
                  )}
                  {breakerState === "OPEN" && (
                    <>
                      <Compass className="h-3.5 w-3.5 text-[var(--accent-amber)]" aria-hidden="true" />
                      <span className="text-[var(--accent-amber)]">Cooldown Isolation</span>
                    </>
                  )}
                  {breakerState === "HALF_OPEN" && (
                    <>
                      <Activity className="h-3.5 w-3.5 text-[var(--accent-gold)]" aria-hidden="true" />
                      <span className="text-[var(--accent-gold)]">Recovery Probe</span>
                    </>
                  )}
                </span>
              </div>

              <h4 className="font-display-grotesk mt-3 text-2xl font-semibold text-[var(--ink-light)]">
                {provider.name}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-light-soft)]">
                {provider.architectureRole}
              </p>

              <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
                {[
                  { label: "Quote", val: provider.capabilities.quote },
                  { label: "OHLCV History", val: provider.capabilities.history },
                  { label: "Company Info", val: provider.capabilities.companyInfo },
                  { label: "Fundamentals", val: provider.capabilities.fundamentals },
                  { label: "News", val: provider.capabilities.news },
                  { label: "Financials", val: provider.capabilities.financials },
                ].map((cap) => {
                  const ok = cap.val === true || typeof cap.val === "string";
                  return (
                    <div
                      key={cap.label}
                      className="flex items-center justify-between rounded-lg border border-[var(--hairline-dark)] bg-[#0b1010] px-2.5 py-1.5 font-tech-mono text-[10px]"
                    >
                      <span className="text-[var(--ink-light-soft)]">{cap.label}</span>
                      {typeof cap.val === "string" ? (
                        <span className="text-[var(--accent-gold)]">{cap.val}</span>
                      ) : ok ? (
                        <Check className="h-3.5 w-3.5 text-[var(--accent-mint)]" aria-label="Supported" />
                      ) : (
                        <X className="h-3.5 w-3.5 text-[var(--ink-muted-dark)]" aria-label="Not covered" />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-6 border-t border-[var(--hairline-dark)] pt-4 font-tech-mono text-xs text-[var(--ink-muted-dark)]">
              {breakerState === "CLOSED" &&
                "CLOSED: Quota coordinator validates available budget before dispatching and writing normalized snapshots to Redis cache."}
              {breakerState === "OPEN" &&
                "OPEN: Repeated upstream blocks isolate the failing feed temporarily and shift eligible lookups toward healthy alternates or cached state."}
              {breakerState === "HALF_OPEN" &&
                "HALF_OPEN: After cooldown, a single controlled probe tests upstream recovery before restoring full routing."}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
