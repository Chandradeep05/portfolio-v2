import React from "react";
import { Database, GitCommitHorizontal, Lock, RefreshCw, ShieldCheck } from "lucide-react";
import { DATABASE_TABLES, SYNCHRONOUS_METERING_STEPS } from "@/data/flyrank";

/**
 * Hero centerpiece illustration: Dual-plane synchronous API metering vs.
 * asynchronous Stripe webhook lifecycle & offline reconciliation worker.
 */
export function HeroBillingArchitectureSvg() {
  return (
    <div className="relative overflow-hidden rounded-[24px] border border-[var(--hairline-dark-strong)] bg-[#080f0e] p-5 sm:p-8">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--hairline-dark)] pb-3">
        <span className="font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
          Dual-Plane Metering, Quota Lock &amp; Webhook Topology
        </span>
        <span className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted-dark)]">
          Headless FastAPI + PostgreSQL 16 + Stripe Test Mode
        </span>
      </div>

      {/* Desktop / Tablet SVG */}
      <div className="hidden sm:block">
        <svg
          viewBox="0 0 940 360"
          className="h-auto w-full"
          role="img"
          aria-label="FlyRank architecture showing synchronous API metering path through auth, idempotency, row lock, quota check, and cost engine into PostgreSQL alongside asynchronous HMAC-verified Stripe webhook processing and CLI reconciliation"
        >
          <defs>
            <marker id="fly-arrow-mint" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,1 L7,4 L0,7 Z" fill="#8be0c5" />
            </marker>
            <marker id="fly-arrow-gold" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,1 L7,4 L0,7 Z" fill="#d4bc94" />
            </marker>
            <marker id="fly-arrow-muted" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,1 L7,4 L0,7 Z" fill="#708782" />
            </marker>
          </defs>

          <rect x="0" y="0" width="940" height="360" rx="16" fill="#070d0c" />

          {/* Swimlane Dividers */}
          <line x1="24" y1="142" x2="916" y2="142" stroke="#152622" strokeDasharray="4 6" />
          <line x1="24" y1="258" x2="916" y2="258" stroke="#152622" strokeDasharray="4 6" />

          {/* Lane Labels */}
          <text x="32" y="26" fill="#8be0c5" fontSize="10" fontFamily="monospace">
            PLANE 01 · SYNCHRONOUS API PATH (POST /generate · GET /usage · POST /billing/checkout)
          </text>
          <text x="32" y="164" fill="#d4bc94" fontSize="10" fontFamily="monospace">
            PLANE 02 · ASYNCHRONOUS WEBHOOK PATH (POST /webhooks/stripe)
          </text>
          <text x="32" y="280" fill="#8b9591" fontSize="10" fontFamily="monospace">
            PLANE 03 · PERSISTENCE &amp; OFFLINE RECONCILIATION (PostgreSQL 16 Target · CLI Worker)
          </text>

          {/* Lane 1 Arrows */}
          <path d="M168 80 L214 80" stroke="#8be0c5" strokeWidth="1.8" markerEnd="url(#fly-arrow-mint)" />
          <path d="M358 80 L404 80" stroke="#8be0c5" strokeWidth="1.8" markerEnd="url(#fly-arrow-mint)" />
          <path d="M594 80 L640 80" stroke="#8be0c5" strokeWidth="1.8" markerEnd="url(#fly-arrow-mint)" />

          {/* Lane 2 Arrows */}
          <path d="M168 206 L214 206" stroke="#d4bc94" strokeWidth="1.8" markerEnd="url(#fly-arrow-gold)" />
          <path d="M358 206 L404 206" stroke="#d4bc94" strokeWidth="1.8" markerEnd="url(#fly-arrow-gold)" />
          <path d="M594 206 L640 206" stroke="#d4bc94" strokeWidth="1.8" markerEnd="url(#fly-arrow-gold)" />

          {/* Vertical Persistence Connections into Lane 3 */}
          <path d="M740 120 L740 292" stroke="#8be0c5" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#fly-arrow-mint)" />
          <path d="M740 242 L740 292" stroke="#d4bc94" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#fly-arrow-gold)" />
          <path d="M590 318 L636 318" stroke="#708782" strokeWidth="1.5" markerEnd="url(#fly-arrow-muted)" />

          {/* Lane 1 Nodes */}
          <g transform="translate(32, 46)">
            <rect width="136" height="68" rx="12" fill="#0d1715" stroke="#2c594f" />
            <text x="14" y="23" fill="#8be0c5" fontSize="9.5" fontFamily="monospace">CLIENT</text>
            <text x="14" y="42" fill="#efe8db" fontSize="12" fontWeight="600">API Caller</text>
            <text x="14" y="57" fill="#8b9591" fontSize="9.5">Bearer + Idemp-Key</text>
          </g>

          <g transform="translate(216, 46)">
            <rect width="142" height="68" rx="12" fill="#0d1715" stroke="#2c594f" />
            <text x="14" y="23" fill="#8be0c5" fontSize="9.5" fontFamily="monospace">AUTH &amp; HASH</text>
            <text x="14" y="42" fill="#efe8db" fontSize="12" fontWeight="600">get_current_tenant</text>
            <text x="14" y="57" fill="#8b9591" fontSize="9.5">SHA-256 body hash</text>
          </g>

          <g transform="translate(406, 42)">
            <rect width="188" height="76" rx="14" fill="#10211d" stroke="#8be0c5" strokeWidth="1.6" />
            <text x="14" y="23" fill="#8be0c5" fontSize="9.5" fontFamily="monospace">SERIALIZED TX GATE</text>
            <text x="14" y="43" fill="#efe8db" fontSize="12.5" fontWeight="700">MeteringService</text>
            <text x="14" y="61" fill="#efe8db" fontSize="9.5" opacity="0.78">FOR UPDATE · Quota · 409 / 429</text>
          </g>

          <g transform="translate(642, 46)">
            <rect width="266" height="68" rx="12" fill="#0d1715" stroke="#2c594f" />
            <text x="14" y="23" fill="#8be0c5" fontSize="9.5" fontFamily="monospace">PRICING &amp; LEDGER</text>
            <text x="14" y="42" fill="#efe8db" fontSize="12" fontWeight="600">CostEngine + UsageEvent</text>
            <text x="14" y="57" fill="#8b9591" fontSize="9.5">Integer µ$ → Ceil Cents · Commit</text>
          </g>

          {/* Lane 2 Nodes */}
          <g transform="translate(32, 174)">
            <rect width="136" height="64" rx="12" fill="#16140c" stroke="#5d4f2c" />
            <text x="14" y="22" fill="#d4bc94" fontSize="9.5" fontFamily="monospace">STRIPE TEST</text>
            <text x="14" y="40" fill="#efe8db" fontSize="12" fontWeight="600">Webhook Event</text>
            <text x="14" y="54" fill="#8b9591" fontSize="9.5">checkout / sub.*</text>
          </g>

          <g transform="translate(216, 174)">
            <rect width="142" height="64" rx="12" fill="#16140c" stroke="#5d4f2c" />
            <text x="14" y="22" fill="#d4bc94" fontSize="9.5" fontFamily="monospace">HMAC-SHA256</text>
            <text x="14" y="40" fill="#efe8db" fontSize="12" fontWeight="600">construct_event</text>
            <text x="14" y="54" fill="#8b9591" fontSize="9.5">400 if missing/forged</text>
          </g>

          <g transform="translate(406, 174)">
            <rect width="188" height="64" rx="12" fill="#16140c" stroke="#d4bc94" strokeWidth="1.4" />
            <text x="14" y="22" fill="#d4bc94" fontSize="9.5" fontFamily="monospace">REPLAY DEDUP</text>
            <text x="14" y="40" fill="#efe8db" fontSize="12" fontWeight="600">stripe_events Log</text>
            <text x="14" y="54" fill="#8b9591" fontSize="9.5">200 already_processed</text>
          </g>

          <g transform="translate(642, 174)">
            <rect width="266" height="64" rx="12" fill="#16140c" stroke="#5d4f2c" />
            <text x="14" y="22" fill="#d4bc94" fontSize="9.5" fontFamily="monospace">ENTITLEMENT SYNC</text>
            <text x="14" y="40" fill="#efe8db" fontSize="12" fontWeight="600">Subscription Transition</text>
            <text x="14" y="54" fill="#8b9591" fontSize="9.5">Free (1k) ↔ Pro (10k / $29)</text>
          </g>

          {/* Lane 3 Nodes */}
          <g transform="translate(32, 294)">
            <rect width="558" height="48" rx="10" fill="#0d1413" stroke="#263834" />
            <text x="16" y="21" fill="#8be0c5" fontSize="9.5" fontFamily="monospace">CLI WORKER · app/jobs/reconciliation.py</text>
            <text x="16" y="38" fill="#efe8db" fontSize="11">
              Sums usage_events (YYYY-MM) → Flags drift deltas → Upserts usage_rollups w/ exponential backoff
            </text>
          </g>

          <g transform="translate(638, 294)">
            <rect width="270" height="48" rx="10" fill="#0d1715" stroke="#2c594f" />
            <text x="14" y="21" fill="#8be0c5" fontSize="9.5" fontFamily="monospace">POSTGRESQL · 7 TABLES</text>
            <text x="14" y="38" fill="#efe8db" fontSize="11">
              Append-only ledger + Unique constraints
            </text>
          </g>
        </svg>
      </div>

      {/* Mobile Stacked Topology */}
      <div className="grid grid-cols-1 gap-2.5 sm:hidden">
        {[
          {
            tag: "Plane 01 · Synchronous API",
            text: "Bearer Auth → Idempotency-Key + SHA-256 Hash → Tenant Lock + SELECT FOR UPDATE → Quota Check → CostEngine (µ$) → Append UsageEvent.",
          },
          {
            tag: "Plane 02 · Stripe Webhooks",
            text: "Raw Payload → HMAC-SHA256 Signature Check (400 if invalid) → stripe_events Dedup → Free ↔ Pro Subscription Update.",
          },
          {
            tag: "Plane 03 · Persistence & CLI Audit",
            text: "7 PostgreSQL tables via Alembic 0001; manual ReconciliationJob sums usage_events and heals usage_rollups drift.",
          },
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
 * Section 04: Exact 7-step synchronous MeteringService pipeline + GET /usage read path.
 */
export function MeteringExecutionFlowDiagram() {
  const laneStyles: Record<string, string> = {
    Auth: "border-[#314a5c] bg-[#0c1419] text-[#88c7f0]",
    Idempotency: "border-[#5d4f2c] bg-[#16140c] text-[var(--accent-gold)]",
    "Lock & Quota": "border-[#2a5c50] bg-[#0b1714] text-[var(--accent-mint)]",
    "Cost & Ledger": "border-[#2a5c50] bg-[#0b1714] text-[var(--accent-mint)]",
    Commit: "border-[#4b3c5e] bg-[#14101a] text-[#d0b6ff]",
  };

  return (
    <div className="space-y-5">
      <div className="rounded-[22px] border border-[var(--hairline-dark-strong)] bg-[#0a100f] p-5 sm:p-7">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--hairline-dark)] pb-3">
          <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
            <GitCommitHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Exact Synchronous Sequence · MeteringService.execute_billable_generation</span>
          </div>
          <span className="font-tech-mono text-[10px] text-[var(--ink-muted-dark)]">
            Quota check executes before pending idempotency insert &amp; ledger append
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-4">
          {SYNCHRONOUS_METERING_STEPS.map((item, idx) => (
            <div
              key={item.step}
              className={`flex flex-col justify-between rounded-2xl border border-[var(--hairline-dark)] bg-[#0d1413] p-4 ${
                idx === SYNCHRONOUS_METERING_STEPS.length - 1 ? "md:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-tech-mono text-[11px] font-semibold text-[var(--accent-gold)]">
                    STEP {item.step}
                  </span>
                  <span
                    className={`rounded-full border px-2 py-0.5 font-tech-mono text-[9px] uppercase tracking-[0.1em] ${
                      laneStyles[item.lane] ?? ""
                    }`}
                  >
                    {item.lane}
                  </span>
                </div>
                <h3 className="font-display-grotesk mt-2.5 text-base font-semibold text-[var(--ink-light)]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-light-soft)]">
                  {item.detail}
                </p>
              </div>
              <div className="mt-3 border-t border-[var(--hairline-dark)] pt-2 font-tech-mono text-[10px] text-[var(--accent-mint)]">
                {item.symbol}
              </div>
            </div>
          ))}
        </div>

        {/* Read Path Callout */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#254b40] bg-[#081512] px-4 py-3.5 text-xs">
          <div className="flex items-center gap-2.5 text-[var(--ink-light)]">
            <RefreshCw className="h-4 w-4 shrink-0 text-[var(--accent-mint)]" aria-hidden="true" />
            <span>
              <strong>GET /usage Read Path:</strong> Aggregates directly from{" "}
              <code className="font-tech-mono text-[var(--accent-mint)]">usage_events</code> via{" "}
              <code className="font-tech-mono text-[var(--accent-gold)]">
                UsageRepository.get_period_aggregates()
              </code>{" "}
              — never reads stale <code className="font-tech-mono">usage_rollups</code>.
            </span>
          </div>
          <span className="font-tech-mono text-[10px] uppercase tracking-[0.12em] text-[var(--accent-mint)]">
            Authoritative Ledger Truth
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Section 09: 7-Table Entity Relationship Diagram (SVG on desktop + structured cards on mobile).
 */
export function DatabaseSchemaErdSvg() {
  return (
    <div className="space-y-6">
      <div className="hidden overflow-hidden rounded-[22px] border border-[var(--hairline-dark-strong)] bg-[#080f0e] p-6 lg:block">
        <div className="mb-4 flex items-center justify-between border-b border-[var(--hairline-dark)] pb-3">
          <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
            <Database className="h-3.5 w-3.5" aria-hidden="true" />
            <span>7-Table Entity Relationship Diagram · Alembic 0001_initial_schema</span>
          </div>
          <span className="font-tech-mono text-[10px] text-[var(--ink-muted-dark)]">
            All tenant-owned children enforce ON DELETE CASCADE
          </span>
        </div>

        <svg
          viewBox="0 0 920 410"
          className="h-auto w-full"
          role="img"
          aria-label="Entity relationship diagram showing tenants, plans, subscriptions, usage_events, idempotency_records, usage_rollups, and stripe_events with foreign keys and unique constraints"
        >
          <defs>
            <marker id="erd-mint" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,1 L7,4 L0,7 Z" fill="#8be0c5" />
            </marker>
            <marker id="erd-gold" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto">
              <path d="M0,1 L7,4 L0,7 Z" fill="#d4bc94" />
            </marker>
          </defs>

          <rect x="0" y="0" width="920" height="410" rx="14" fill="#070d0c" />

          {/* Relationship Lines */}
          {/* tenants -> subscriptions (1:1) */}
          <path d="M220 96 L328 96" stroke="#8be0c5" strokeWidth="1.8" markerEnd="url(#erd-mint)" />
          <text x="274" y="88" textAnchor="middle" fill="#8be0c5" fontSize="9.5" fontFamily="monospace">1 : 1</text>

          {/* plans -> subscriptions (1:N) */}
          <path d="M674 96 L584 96" stroke="#d4bc94" strokeWidth="1.8" markerEnd="url(#erd-gold)" />
          <text x="628" y="88" textAnchor="middle" fill="#d4bc94" fontSize="9.5" fontFamily="monospace">1 : N</text>

          {/* tenants -> usage_events (1:N) */}
          <path d="M122 146 L122 232" stroke="#8be0c5" strokeWidth="1.8" markerEnd="url(#erd-mint)" />
          <text x="132" y="194" fill="#8be0c5" fontSize="9.5" fontFamily="monospace">1 : N</text>

          {/* tenants -> idempotency_records (1:N) */}
          <path d="M180 146 L390 232" stroke="#8be0c5" strokeWidth="1.5" strokeDasharray="4 3" markerEnd="url(#erd-mint)" />

          {/* tenants -> usage_rollups (1:N) */}
          <path d="M206 146 L678 232" stroke="#708782" strokeWidth="1.4" strokeDasharray="4 3" markerEnd="url(#erd-mint)" />

          {/* Table 1: tenants */}
          <g transform="translate(28, 42)">
            <rect width="192" height="104" rx="12" fill="#0e1b18" stroke="#8be0c5" strokeWidth="1.6" />
            <text x="14" y="23" fill="#8be0c5" fontSize="11" fontWeight="700" fontFamily="monospace">tenants</text>
            <line x1="14" y1="32" x2="178" y2="32" stroke="#1d3831" />
            <text x="14" y="50" fill="#efe8db" fontSize="10" fontFamily="monospace">PK id (String 64)</text>
            <text x="14" y="67" fill="#d4bc94" fontSize="10" fontFamily="monospace">UQ api_key (indexed)</text>
            <text x="14" y="84" fill="#8b9591" fontSize="10" fontFamily="monospace">name, created_at</text>
          </g>

          {/* Table 2: subscriptions */}
          <g transform="translate(330, 34)">
            <rect width="252" height="122" rx="12" fill="#10211d" stroke="#8be0c5" strokeWidth="1.8" />
            <text x="14" y="23" fill="#8be0c5" fontSize="11" fontWeight="700" fontFamily="monospace">subscriptions [FOR UPDATE]</text>
            <line x1="14" y1="32" x2="238" y2="32" stroke="#1d3831" />
            <text x="14" y="50" fill="#efe8db" fontSize="10" fontFamily="monospace">PK id · UQ FK tenant_id</text>
            <text x="14" y="67" fill="#d4bc94" fontSize="10" fontFamily="monospace">FK plan_id → plans.id</text>
            <text x="14" y="84" fill="#8b9591" fontSize="10" fontFamily="monospace">stripe_customer_id / sub_id</text>
            <text x="14" y="101" fill="#8b9591" fontSize="10" fontFamily="monospace">status, current_period_start/end</text>
          </g>

          {/* Table 3: plans */}
          <g transform="translate(676, 42)">
            <rect width="216" height="104" rx="12" fill="#16140c" stroke="#d4bc94" strokeWidth="1.5" />
            <text x="14" y="23" fill="#d4bc94" fontSize="11" fontWeight="700" fontFamily="monospace">plans</text>
            <line x1="14" y1="32" x2="202" y2="32" stroke="#3c331d" />
            <text x="14" y="50" fill="#efe8db" fontSize="10" fontFamily="monospace">PK id (plan_free / plan_pro)</text>
            <text x="14" y="67" fill="#d4bc94" fontSize="10" fontFamily="monospace">UQ name · price_cents</text>
            <text x="14" y="84" fill="#8b9591" fontSize="10" fontFamily="monospace">api_call_limit, ai_token_limit</text>
          </g>

          {/* Table 4: usage_events */}
          <g transform="translate(28, 234)">
            <rect width="268" height="148" rx="12" fill="#0d1715" stroke="#2c594f" />
            <text x="14" y="23" fill="#8be0c5" fontSize="11" fontWeight="700" fontFamily="monospace">usage_events (APPEND-ONLY)</text>
            <line x1="14" y1="32" x2="254" y2="32" stroke="#1d3831" />
            <text x="14" y="50" fill="#efe8db" fontSize="10" fontFamily="monospace">PK id · FK tenant_id (CASCADE)</text>
            <text x="14" y="67" fill="#8be0c5" fontSize="10" fontFamily="monospace">api_calls, input, cached, out, reason</text>
            <text x="14" y="84" fill="#d4bc94" fontSize="10" fontFamily="monospace">cost_microdollars (BigInteger)</text>
            <text x="14" y="101" fill="#8b9591" fontSize="10" fontFamily="monospace">idempotency_key, request_id, JSONB</text>
            <text x="14" y="118" fill="#8b9591" fontSize="10" fontFamily="monospace">IX (tenant_id, occurred_at)</text>
            <text x="14" y="135" fill="#8b9591" fontSize="10" fontFamily="monospace">IX (tenant_id, period_start, end)</text>
          </g>

          {/* Table 5: idempotency_records */}
          <g transform="translate(324, 234)">
            <rect width="256" height="148" rx="12" fill="#0d1715" stroke="#2c594f" />
            <text x="14" y="23" fill="#8be0c5" fontSize="11" fontWeight="700" fontFamily="monospace">idempotency_records</text>
            <line x1="14" y1="32" x2="242" y2="32" stroke="#1d3831" />
            <text x="14" y="50" fill="#efe8db" fontSize="10" fontFamily="monospace">PK id · FK tenant_id (CASCADE)</text>
            <text x="14" y="67" fill="#d4bc94" fontSize="10" fontFamily="monospace">UQ (tenant_id, idempotency_key)</text>
            <text x="14" y="84" fill="#8be0c5" fontSize="10" fontFamily="monospace">request_hash (SHA-256 · 64 chars)</text>
            <text x="14" y="101" fill="#8b9591" fontSize="10" fontFamily="monospace">response_status (nullable=pending)</text>
            <text x="14" y="118" fill="#8b9591" fontSize="10" fontFamily="monospace">response_payload (JSON / JSONB)</text>
          </g>

          {/* Table 6: usage_rollups */}
          <g transform="translate(608, 234)">
            <rect width="284" height="72" rx="12" fill="#0d1413" stroke="#2c443f" />
            <text x="14" y="22" fill="#efe8db" fontSize="11" fontWeight="700" fontFamily="monospace">usage_rollups (DERIVED)</text>
            <text x="14" y="40" fill="#d4bc94" fontSize="10" fontFamily="monospace">UQ (tenant_id, period) · FK CASCADE</text>
            <text x="14" y="56" fill="#8b9591" fontSize="10" fontFamily="monospace">calls_total, tokens_total, cost_µ$_total</text>
          </g>

          {/* Table 7: stripe_events */}
          <g transform="translate(608, 318)">
            <rect width="284" height="64" rx="12" fill="#16140c" stroke="#5d4f2c" />
            <text x="14" y="22" fill="#d4bc94" fontSize="11" fontWeight="700" fontFamily="monospace">stripe_events (DEDUP LOG)</text>
            <text x="14" y="40" fill="#efe8db" fontSize="10" fontFamily="monospace">PK id · UQ stripe_event_id</text>
            <text x="14" y="55" fill="#8b9591" fontSize="10" fontFamily="monospace">event_type, payload_hash, processed_at</text>
          </g>
        </svg>
      </div>

      {/* Table Constraint Cards (shown on all sizes below SVG, and primary view on <lg) */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {DATABASE_TABLES.map((tbl) => (
          <div
            key={tbl.table}
            className="flex flex-col justify-between rounded-[20px] border border-[var(--hairline-dark)] bg-[#0c1312] p-5"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <code className="font-tech-mono text-sm font-semibold text-[var(--accent-mint)]">
                  {tbl.table}
                </code>
                <span className="font-tech-mono text-[10px] uppercase tracking-[0.12em] text-[var(--accent-gold)]">
                  {tbl.model}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--ink-light-soft)]">
                {tbl.purpose}
              </p>
            </div>

            <div className="mt-4 space-y-2 border-t border-[var(--hairline-dark)] pt-3">
              <div>
                <span className="flex items-center gap-1.5 font-tech-mono text-[9px] uppercase tracking-[0.14em] text-[var(--ink-muted-dark)]">
                  <Lock className="h-3 w-3 text-[var(--accent-gold)]" aria-hidden="true" />
                  Constraints
                </span>
                <div className="mt-1 flex flex-wrap gap-1">
                  {tbl.keyConstraints.map((c) => (
                    <span
                      key={c}
                      className="rounded border border-[var(--hairline-dark)] bg-[#090d0d] px-2 py-0.5 font-tech-mono text-[10px] text-[var(--ink-light)]"
                    >
                      {c}
                    </span>
                  ))}
                </div>
              </div>
              <div>
                <span className="flex items-center gap-1.5 font-tech-mono text-[9px] uppercase tracking-[0.14em] text-[var(--ink-muted-dark)]">
                  <ShieldCheck className="h-3 w-3 text-[var(--accent-mint)]" aria-hidden="true" />
                  Indexes
                </span>
                <div className="mt-1 flex flex-wrap gap-1">
                  {tbl.indexes.map((ix) => (
                    <span
                      key={ix}
                      className="rounded border border-[var(--hairline-dark)] bg-[#0f1715] px-2 py-0.5 font-tech-mono text-[10px] text-[var(--ink-light-soft)]"
                    >
                      {ix}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
