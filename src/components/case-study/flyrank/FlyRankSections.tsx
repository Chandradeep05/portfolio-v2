import React from "react";
import {
  CheckCircle2,
  Compass,
  Layers,
  RefreshCw,
  Server,
  ShieldCheck,
  Terminal,
  XCircle,
} from "lucide-react";
import {
  FLYRANK_DECISIONS,
  FLYRANK_PROBLEMS,
  FLYRANK_SCOPE_BOUNDARIES,
  PLANS,
  VERIFICATION_EVIDENCE_CARDS,
} from "@/data/flyrank";
import {
  DatabaseSchemaErdSvg,
  HeroBillingArchitectureSvg,
  MeteringExecutionFlowDiagram,
} from "./FlyRankArchitectureDiagrams";
import { IdempotencyExplorer, QuotaBoundaryExplorer } from "./IdempotencyAndQuotaExplorers";
import { PricingCalculatorExplorer, WebhookLifecycleExplorer } from "./PricingAndWebhookExplorers";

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

const ARCHITECTURE_LAYERS = [
  {
    num: "01",
    layer: "HTTP & Auth",
    modules: "app/main.py · app/auth.py · app/routers/*",
    detail:
      "FastAPI exposes 5 HTTP routes (/health, /generate, /usage, /billing/checkout, /webhooks/stripe). Bearer API-key authentication resolves Tenant; X-Tenant-ID fallback is gated strictly to ENV == 'development'.",
  },
  {
    num: "02",
    layer: "Metering & Quota",
    modules: "metering_service.py · quota_service.py · period_service.py",
    detail:
      "Coordinates per-tenant thread locks, SHA-256 idempotency checks, SELECT ... FOR UPDATE subscription locks, UTC/Stripe period derivation, and pre-write quota boundaries (HTTP 429 on breach).",
  },
  {
    num: "03",
    layer: "Pricing & Stripe",
    modules: "cost_engine.py · stripe_service.py",
    detail:
      "Computes integer microdollar costs ($1 = 1,000,000 µ$) with reasoning-as-output and 75% cached-input discount; handles test-mode Checkout sessions and HMAC-SHA256 webhook state sync.",
  },
  {
    num: "04",
    layer: "Ledger & Worker",
    modules: "app/repositories/* · app/jobs/reconciliation.py",
    detail:
      "Persists append-only usage_events, idempotency_records, and stripe_events. Manual CLI ReconciliationJob aggregates YYYY-MM usage_rollups, flags drift deltas, and retries transient DB errors.",
  },
];

/**
 * Sections 02–12 for /flyrank engineering case study.
 */
export function FlyRankSections() {
  return (
    <div className="space-y-24">
      {/* ── SECTION 02: THE ENGINEERING PROBLEM ── */}
      <section className="fly-reveal-item" id="problem">
        <SectionHeader
          num="02"
          eyebrow="The Engineering Problem"
          title="Usage-based billing breaks when retries, concurrency, and fractions meet mutable counters."
          lead="Multiplying requests by a price fails under real backend failure modes: parallel traffic racing past quota limits, network retries double-charging the ledger, floating-point rounding drift, and unverified webhook replays."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {FLYRANK_PROBLEMS.map((item) => (
            <article
              key={item.id}
              className="flex min-w-0 flex-col justify-between rounded-[22px] border border-[var(--hairline-dark-strong)] bg-[#0b1110] p-6"
            >
              <div>
                <h3 className="font-display-grotesk text-lg font-semibold text-[var(--ink-light)]">
                  {item.label}
                </h3>
                <div className="mt-4 space-y-3 text-xs leading-relaxed sm:text-sm">
                  <div className="rounded-xl border border-[var(--hairline-dark)] bg-[#14100d] p-3.5">
                    <span className="block font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                      Naive Failure Mode
                    </span>
                    <p className="mt-1 text-[var(--ink-light-soft)]">{item.naiveFailure}</p>
                  </div>
                  <div className="rounded-xl border border-[#254b40] bg-[#0a1814] p-3.5">
                    <span className="block font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-mint)]">
                      Verified Engine Safeguard
                    </span>
                    <p className="mt-1 text-[var(--ink-light)]">{item.engineSafeguard}</p>
                  </div>
                </div>
              </div>

              <div className="mt-4 border-t border-[var(--hairline-dark)] pt-3 font-tech-mono text-[10px] text-[var(--ink-muted-dark)]">
                {item.sourceRef}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── SECTION 03: SYSTEM ARCHITECTURE ── */}
      <section className="fly-reveal-item" id="architecture">
        <SectionHeader
          num="03"
          eyebrow="System Architecture"
          title="Synchronous API metering separated from asynchronous webhook sync and CLI reconciliation."
          lead="Built as a layered headless FastAPI service targeting PostgreSQL 16 (via Alembic and Docker Compose). Synchronous billable calls never wait on rollups, and asynchronous Stripe webhooks verify HMAC signatures before touching tenant state."
        />

        <HeroBillingArchitectureSvg />

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ARCHITECTURE_LAYERS.map((tier) => (
            <div
              key={tier.num}
              className="flex flex-col justify-between rounded-[20px] border border-[var(--hairline-dark)] bg-[#0c1312] p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 font-tech-mono text-[10px] uppercase tracking-[0.14em]">
                  <span className="text-[var(--accent-gold)]">Layer {tier.num}</span>
                  <Server className="h-3.5 w-3.5 text-[var(--accent-mint)]" aria-hidden="true" />
                </div>
                <h3 className="font-display-grotesk mt-2 text-lg font-semibold text-[var(--ink-light)]">
                  {tier.layer}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[var(--ink-light-soft)]">
                  {tier.detail}
                </p>
              </div>
              <div className="mt-4 border-t border-[var(--hairline-dark)] pt-2.5 font-tech-mono text-[10px] text-[var(--accent-mint)]">
                {tier.modules}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── SECTION 04: USAGE METERING & APPEND-ONLY LEDGER ── */}
      <section className="fly-reveal-item" id="metering">
        <SectionHeader
          num="04"
          eyebrow="Usage Metering & Ledger"
          title="Every billable request appends one immutable UsageEvent—verified in exact execution order."
          lead="POST /generate operates as a deterministic metering harness (accepting simulated_*_tokens or deriving heuristic counts from prompt length, plus fail_generation for fault injection) rather than calling an external LLM. UsageRepository exposes only INSERT and period SUM queries."
        />

        <MeteringExecutionFlowDiagram />
      </section>

      {/* ── SECTION 05: IDEMPOTENCY & RETRY SAFETY ── */}
      <section className="fly-reveal-item" id="idempotency">
        <SectionHeader
          num="05"
          eyebrow="Idempotency & Retry Safety"
          title="SHA-256 request fingerprinting turns ambiguous retries into deterministic replays or 409 conflicts."
          lead="Every POST /generate call requires an Idempotency-Key header. MeteringService hashes 'POST:/generate:' + sorted JSON body, checks idempotency_records (UNIQUE(tenant_id, idempotency_key)), and catches IntegrityError on concurrent key reservations."
        />

        <IdempotencyExplorer />
      </section>

      {/* ── SECTION 06: QUOTA ENFORCEMENT & CONCURRENCY ── */}
      <section className="fly-reveal-item" id="quota">
        <SectionHeader
          num="06"
          eyebrow="Quota Enforcement & Concurrency"
          title="Strict pre-write boundary evaluation under per-tenant serialization."
          lead="Free tier caps at 1,000 API calls and 100,000 AI tokens per UTC calendar month; Pro ($29.00/mo) expands to 10,000 API calls and 1,000,000 AI tokens across the active Stripe billing cycle."
        />

        {/* Verified Plan Limits Summary */}
        <div className="mb-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {PLANS.map((p) => (
            <div
              key={p.id}
              className="rounded-[20px] border border-[var(--hairline-dark-strong)] bg-[#0c1312] p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <span className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                    {p.id}
                  </span>
                  <h3 className="font-display-grotesk text-xl font-bold text-[var(--ink-light)]">
                    {p.name} Tier
                  </h3>
                </div>
                <span className="rounded-full border border-[#2a5c50] bg-[#0c211b] px-3 py-1 font-tech-mono text-xs text-[var(--accent-mint)]">
                  {p.priceLabel}
                </span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl border border-[var(--hairline-dark)] bg-[#080d0c] p-3">
                  <span className="font-tech-mono text-[9px] uppercase tracking-[0.12em] text-[var(--ink-muted-dark)]">
                    API Call Limit
                  </span>
                  <div className="font-display-grotesk mt-1 text-lg font-semibold text-[var(--ink-light)]">
                    {p.apiCallLimit.toLocaleString("en-US")}
                  </div>
                </div>
                <div className="rounded-xl border border-[var(--hairline-dark)] bg-[#080d0c] p-3">
                  <span className="font-tech-mono text-[9px] uppercase tracking-[0.12em] text-[var(--ink-muted-dark)]">
                    AI Token Limit
                  </span>
                  <div className="font-display-grotesk mt-1 text-lg font-semibold text-[var(--ink-light)]">
                    {p.aiTokenLimit.toLocaleString("en-US")}
                  </div>
                </div>
              </div>
              <p className="mt-3 font-tech-mono text-[10px] text-[var(--ink-muted-dark)]">
                Period: {p.periodRule}
              </p>
            </div>
          ))}
        </div>

        <QuotaBoundaryExplorer />
      </section>

      {/* ── SECTION 07: PRICING ENGINE & MONETARY PRECISION ── */}
      <section className="fly-reveal-item" id="pricing">
        <SectionHeader
          num="07"
          eyebrow="Pricing Engine & Monetary Correctness"
          title="Zero floats: integer microdollars internally, ceiling cents at the API boundary."
          lead="All usage charges persist as BigInteger microdollars ($1.00 = 1,000,000 µ$). CostEngine computes per-category integer division (// 1000) in microdollars, prices reasoning tokens at the output rate, applies a 75% cached-input discount, and rounds up to cents via (total + 9999) // 10000."
        />

        <div className="mb-6 rounded-[20px] border border-[var(--hairline-dark)] bg-[#0c1312] p-5">
          <div className="font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-gold)]">
            Verified CostEngine Arithmetic (app/services/cost_engine.py)
          </div>
          <pre className="mt-3 overflow-x-auto rounded-xl border border-[var(--hairline-dark)] bg-[#070b0a] p-4 font-tech-mono text-xs leading-relaxed text-[var(--ink-light)]">
{`api_cost_u$    = api_calls * 10_000                                 # $0.01 / call
input_u$       = (input_tokens * 3_000) // 1_000                    # $3.00 / 1M tokens
cached_u$      = (cached_input_tokens * 750) // 1_000               # $0.75 / 1M tokens (75% off)
output_u$      = ((output_tokens + reasoning_tokens) * 15_000) // 1_000  # $15.00 / 1M tokens
total_u$       = api_cost_u$ + input_u$ + cached_u$ + output_u$
amount_cents   = (total_u$ + 9_999) // 10_000                       # Ceiling to integer USD cents`}
          </pre>
        </div>

        <PricingCalculatorExplorer />
      </section>

      {/* ── SECTION 08: STRIPE TEST-MODE PAYMENT LIFECYCLE ── */}
      <section className="fly-reveal-item" id="stripe">
        <SectionHeader
          num="08"
          eyebrow="Stripe Test-Mode Lifecycle"
          title="Signature-verified webhooks and stripe_events deduplication govern Free ↔ Pro transitions."
          lead="POST /billing/checkout creates a Stripe Checkout session in test mode (mocked in pytest), while POST /webhooks/stripe validates raw payload bytes with stripe.Webhook.construct_event and deduplicates replayed event IDs."
        />

        <WebhookLifecycleExplorer />
      </section>

      {/* ── SECTION 09: DATABASE DESIGN ── */}
      <section className="fly-reveal-item" id="database">
        <SectionHeader
          num="09"
          eyebrow="Database Design"
          title="Seven relational tables anchored on tenant isolation, unique constraints, and row locks."
          lead="Defined in SQLAlchemy 2 and versioned via Alembic 0001_initial_schema. Tenant-owned tables cascade on delete, while subscriptions enforces one authoritative row per tenant as the SELECT ... FOR UPDATE serialization point."
        />

        <DatabaseSchemaErdSvg />
      </section>

      {/* ── SECTION 10: KEY ENGINEERING DECISIONS ── */}
      <section className="fly-reveal-item" id="decisions">
        <SectionHeader
          num="10"
          eyebrow="Key Engineering Decisions"
          title="Six architectural choices verified directly in code and tests."
        />

        <div className="space-y-4">
          {FLYRANK_DECISIONS.map((dec) => (
            <article
              key={dec.number}
              className="rounded-[22px] border border-[var(--hairline-dark-strong)] bg-[#0b1110] p-6 sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-md bg-[#112620] px-2.5 py-1 font-tech-mono text-xs text-[var(--accent-mint)]">
                    Decision {dec.number}
                  </span>
                  <h3 className="font-display-grotesk text-xl font-semibold text-[var(--ink-light)]">
                    {dec.title}
                  </h3>
                </div>
                <code className="font-tech-mono text-[10px] text-[var(--ink-muted-dark)]">
                  {dec.evidence}
                </code>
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
                    Chosen Approach
                  </span>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-light)] sm:text-sm">
                    {dec.chosenApproach}
                  </p>
                </div>
                <div>
                  <span className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted-dark)]">
                    Alternative Considered
                  </span>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-light-soft)] sm:text-sm">
                    {dec.alternativeConsidered}
                  </p>
                </div>
                <div>
                  <span className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                    Trade-off
                  </span>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-light-soft)] sm:text-sm">
                    {dec.tradeoff}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── SECTION 11: VERIFICATION, TESTING & RECONCILIATION ── */}
      <section className="fly-reveal-item" id="verification">
        <SectionHeader
          num="11"
          eyebrow="Verification, Testing & Reconciliation"
          title="43 automated tests and 15 stranger-audit checks freshly verified—with explicit backend scope."
          lead="All checks below were executed directly against the audited repository during this portfolio review. Test suites validate correctness on in-memory SQLite (StaticPool) with mocked Stripe Checkout and real HMAC-SHA256 webhook signature verification."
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
              <div className="mt-1 font-tech-mono text-[10px] text-[var(--accent-gold)]">
                {card.scope}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--ink-light-soft)] sm:text-sm">
                {card.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Reconciliation Worker Highlight */}
        <div className="mt-6 rounded-[22px] border border-[var(--hairline-dark)] bg-[#0b1010] p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--hairline-dark)] pb-3">
            <span className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
              <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
              Reconciliation Worker Audit (app/jobs/reconciliation.py)
            </span>
            <span className="font-tech-mono text-[10px] text-[var(--ink-muted-dark)]">
              Manual CLI: python -m app.jobs.reconciliation
            </span>
          </div>
          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-xl border border-[var(--hairline-dark)] bg-[#0f1615] p-4">
              <span className="font-tech-mono text-[10px] uppercase tracking-[0.12em] text-[var(--accent-gold)]">
                1. Ledger Aggregation
              </span>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-light-soft)]">
                Sums <code className="text-[var(--ink-light)]">api_calls</code>, all 4 token columns, and <code className="text-[var(--ink-light)]">cost_microdollars</code> from <code className="text-[var(--ink-light)]">usage_events</code> for calendar period <code className="text-[var(--ink-light)]">YYYY-MM</code>.
              </p>
            </div>
            <div className="rounded-xl border border-[var(--hairline-dark)] bg-[#0f1615] p-4">
              <span className="font-tech-mono text-[10px] uppercase tracking-[0.12em] text-[var(--accent-mint)]">
                2. Drift Detection &amp; Heal
              </span>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-light-soft)]">
                Compares sums against existing <code className="text-[var(--ink-light)]">usage_rollups</code>, logs delta warnings when mismatched, and upserts authoritative totals.
              </p>
            </div>
            <div className="rounded-xl border border-[var(--hairline-dark)] bg-[#0f1615] p-4">
              <span className="font-tech-mono text-[10px] uppercase tracking-[0.12em] text-[var(--accent-gold)]">
                3. Transient Retry Loop
              </span>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-light-soft)]">
                Retries <code className="text-[var(--ink-light)]">OperationalError</code> and <code className="text-[var(--ink-light)]">DBAPIError</code> per tenant up to <code className="text-[var(--ink-light)]">max_retries=3</code> using exponential backoff (<code className="text-[var(--ink-light)]">0.5s * 2**(r-1)</code>).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 12: SCOPE BOUNDARIES & LEARNING ── */}
      <section className="fly-reveal-item" id="scope">
        <SectionHeader
          num="12"
          eyebrow="Scope Boundaries & Next Engineering Steps"
          title="Honest engineering scope—distinguishing implemented invariants from simulated boundaries."
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          <div className="rounded-[22px] border border-[#244a40] bg-[#091512] p-6">
            <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
              <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Implemented &amp; Verified</span>
            </div>
            <ul className="mt-4 space-y-2.5">
              {FLYRANK_SCOPE_BOUNDARIES.implemented.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--ink-light-soft)]"
                >
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[var(--accent-mint)]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[22px] border border-[#5a4a24] bg-[#141109] p-6">
            <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-gold)]">
              <XCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Simulated / Test-Scoped</span>
            </div>
            <ul className="mt-4 space-y-2.5">
              {FLYRANK_SCOPE_BOUNDARIES.simulatedOrScoped.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-[#e6d6aa]"
                >
                  <Compass className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-gold)]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[22px] border border-[var(--hairline-dark-strong)] bg-[#0b1110] p-6">
            <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--ink-light)]">
              <Layers className="h-3.5 w-3.5 shrink-0 text-[var(--accent-mint)]" aria-hidden="true" />
              <span>Next Engineering Steps</span>
            </div>
            <ul className="mt-4 space-y-2.5">
              {FLYRANK_SCOPE_BOUNDARIES.nextSteps.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--ink-light-soft)]"
                >
                  <Terminal className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-mint)]" aria-hidden="true" />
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
