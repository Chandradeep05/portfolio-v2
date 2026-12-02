export interface FlyRankProblemContrast {
  id: string;
  label: string;
  naiveFailure: string;
  engineSafeguard: string;
  sourceRef: string;
}

export interface MeteringStep {
  step: string;
  lane: "Auth" | "Idempotency" | "Lock & Quota" | "Cost & Ledger" | "Commit";
  title: string;
  symbol: string;
  detail: string;
}

export interface IdempotencyScenario {
  id: "missing_key" | "first_request" | "identical_retry" | "changed_payload" | "failed_then_retry";
  label: string;
  httpStatus: number;
  outcomeBadge: string;
  headers: string;
  requestBody: string;
  canonicalHashInput: string;
  idempotencyTableState: string;
  usageEventsDelta: string;
  responseJson: string;
  explanation: string;
}

export interface PlanConfig {
  id: "plan_free" | "plan_pro";
  name: string;
  priceLabel: string;
  priceCents: number;
  apiCallLimit: number;
  aiTokenLimit: number;
  periodRule: string;
}

export interface WebhookScenario {
  id:
    | "checkout_create"
    | "missing_or_forged_sig"
    | "checkout_completed"
    | "duplicate_replay"
    | "sub_updated"
    | "sub_deleted";
  label: string;
  endpoint: string;
  httpStatus: number;
  statusLabel: string;
  signatureCheck: string;
  dedupState: string;
  subscriptionBefore: string;
  subscriptionAfter: string;
  responseJson: string;
  notes: string;
}

export interface DatabaseTableSpec {
  table: string;
  model: string;
  purpose: string;
  keyConstraints: string[];
  indexes: string[];
}

export interface FlyRankDecision {
  number: string;
  title: string;
  problem: string;
  chosenApproach: string;
  alternativeConsidered: string;
  tradeoff: string;
  evidence: string;
}

export interface VerificationEvidenceCard {
  label: string;
  metric: string;
  scope: string;
  detail: string;
}

export const FLYRANK_META = {
  slug: "flyrank",
  title: "FlyRank",
  subtitle: "Usage Metering & Billing Engine",
  tagline: "Multi-Tenant API Accounting, Quota Enforcement & Payment Lifecycle",
  eyebrow: "Backend Engineering Capstone · Jul – Sep 2026 Internship",
  hook: "A backend metering and billing system designed to account for API and AI token consumption accurately, enforce tenant-level limits under concurrency, and synchronize payment lifecycle events reliably.",
  centralQuestion:
    "How do you build a billing backend where concurrent requests, retries, duplicate events, and payment lifecycle changes do not silently corrupt usage or tenant entitlements?",
  internshipNote:
    "Concluding capstone of the Jul–Sep 2026 FlyRank backend internship sequence (A1 → A2 → BE-04 → A9 → BE-09 → Capstone). This case study documents exclusively the verified implementation in flyrank-capstone-metering-billing.",
  repoUrl: "https://github.com/Chandradeep05/flyrank-capstone-metering-billing",
  commitRange: "main @ d0f0a39 · 6 commits (2026-09-09)",
  stack: [
    "Python 3.9 / 3.11",
    "FastAPI",
    "SQLAlchemy 2",
    "PostgreSQL 16",
    "Alembic",
    "Pydantic v2",
    "Stripe Test Mode",
    "Docker Compose",
    "Pytest (43/43)",
  ],
  heroMetrics: [
    {
      label: "Automated Pytest Suite",
      value: "43 / 43",
      note: "Freshly executed in 4.26s on in-memory SQLite StaticPool",
    },
    {
      label: "Stranger-Run Audit",
      value: "15 / 15",
      note: "End-to-end checks incl. 409 conflict, 429 boundary & drift healing",
    },
    {
      label: "Relational Schema",
      value: "7 Tables",
      note: "Alembic 0001_initial_schema with tenant FK cascades & unique guards",
    },
    {
      label: "Monetary Unit",
      value: "Integer µ$",
      note: "$1.00 = 1,000,000 microdollars · zero float columns or math",
    },
  ],
} as const;

export const FLYRANK_PROBLEMS: FlyRankProblemContrast[] = [
  {
    id: "retries",
    label: "Client Retries & Payload Reuse",
    naiveFailure:
      "Without a request fingerprint, network retries create duplicate usage charges, while reusing an idempotency key with altered inputs silently returns stale results.",
    engineSafeguard:
      "Dedicated idempotency_records table enforces UNIQUE(tenant_id, idempotency_key), replays cached 200 JSON on identical SHA-256 hashes, and rejects altered bodies with HTTP 409.",
    sourceRef: "app/services/metering_service.py · IdempotencyRepository",
  },
  {
    id: "concurrency",
    label: "Concurrent Quota Boundary Races",
    naiveFailure:
      "Read-then-increment counters let parallel requests at 999/1,000 all read 999 simultaneously and bypass the Free-tier limit.",
    engineSafeguard:
      "Quota evaluation runs inside a per-tenant lock and SELECT ... FOR UPDATE on subscriptions before any state mutation, locking the 10-thread parallel burst at exactly 1×200 and 9×429.",
    sourceRef: "app/services/quota_service.py · SubscriptionRepository",
  },
  {
    id: "precision",
    label: "Sub-Cent Token Pricing Drift",
    naiveFailure:
      "IEEE-754 floats accumulate binary representation drift across thousands of micro-events priced at $0.75/1M or $3.00/1M tokens.",
    engineSafeguard:
      "CostEngine calculates all token and API costs strictly in integer microdollars ($1 = 1,000,000 µ$) using integer division // 1000 per category and ceiling to cents at API presentation.",
    sourceRef: "app/services/cost_engine.py · app/config.py",
  },
  {
    id: "webhooks",
    label: "Unverified or Replayed Webhooks",
    naiveFailure:
      "Unsigned webhook endpoints allow forged Pro upgrades, while Stripe event retries re-apply subscription mutations.",
    engineSafeguard:
      "POST /webhooks/stripe validates raw bytes against Stripe-Signature HMAC-SHA256 before DB access and records stripe_event_id in stripe_events (UNIQUE) to return 200 already_processed on replays.",
    sourceRef: "app/services/stripe_service.py · app/models/stripe_event.py",
  },
];

export const SYNCHRONOUS_METERING_STEPS: MeteringStep[] = [
  {
    step: "01",
    lane: "Auth",
    title: "Authenticate & Scope Tenant",
    symbol: "app/auth.py :: get_current_tenant",
    detail:
      "Validates Authorization: Bearer <api_key> against tenants.api_key (X-Tenant-ID fallback strictly restricted to ENV == 'development').",
  },
  {
    step: "02",
    lane: "Idempotency",
    title: "Require Idempotency-Key & Hash Request",
    symbol: "POST /generate :: compute_request_hash",
    detail:
      "Rejects missing/blank Idempotency-Key with HTTP 400; computes SHA-256 of 'POST:/generate:' + sorted canonical JSON body.",
  },
  {
    step: "03",
    lane: "Idempotency",
    title: "Acquire Tenant Lock & Lookup Replay Cache",
    symbol: "MeteringService :: get_tenant_lock + get_record",
    detail:
      "Returns cached 200 response if key & hash match; raises 409 Conflict if hash differs or an in-flight row (response_status=None) exists.",
  },
  {
    step: "04",
    lane: "Lock & Quota",
    title: "Row-Lock Subscription & Derive Period",
    symbol: "SubscriptionRepository.get_by_tenant_id_for_update",
    detail:
      "Issues SELECT ... FROM subscriptions WHERE tenant_id = ? FOR UPDATE; PeriodService resolves UTC calendar month (Free) or active Stripe cycle (Pro).",
  },
  {
    step: "05",
    lane: "Lock & Quota",
    title: "Evaluate Quota Before Any Ledger Mutation",
    symbol: "QuotaService.check_and_assert_quota",
    detail:
      "Aggregates usage_events within [period_start, period_end) and checks used + requested <= limit for API calls and AI tokens; raises 429 JSON if exceeded.",
  },
  {
    step: "06",
    lane: "Cost & Ledger",
    title: "Reserve Key, Simulate Work & Price in µ$",
    symbol: "create_pending_record -> CostEngine",
    detail:
      "Inserts pending idempotency row; if fail_generation=True, rolls back with 0 usage writes. Otherwise computes integer microdollars and ceiling cents.",
  },
  {
    step: "07",
    lane: "Commit",
    title: "Append UsageEvent & Commit Atomically",
    symbol: "UsageRepository.record_usage_event -> db.commit()",
    detail:
      "Appends one immutable usage_events row, finalizes idempotency_records with HTTP 200 payload, and commits both atomically under the lock.",
  },
];

export const IDEMPOTENCY_SCENARIOS: IdempotencyScenario[] = [
  {
    id: "missing_key",
    label: "01 · Missing Key",
    httpStatus: 400,
    outcomeBadge: "400 Bad Request",
    headers: "Authorization: Bearer key_demo_free\n(No Idempotency-Key header)",
    requestBody: '{"prompt": "Analyze SEO keywords"}',
    canonicalHashInput: "Not reached — rejected at FastAPI header validation",
    idempotencyTableState: "No lookup or insert performed",
    usageEventsDelta: "+0 rows (ledger untouched)",
    responseJson: '{\n  "detail": "Missing required header: \'Idempotency-Key\'"\n}',
    explanation:
      "app/routers/generate.py rejects missing or whitespace-only Idempotency-Key headers before entering MeteringService, ensuring unkeyed billable calls cannot occur.",
  },
  {
    id: "first_request",
    label: "02 · First Valid Request",
    httpStatus: 200,
    outcomeBadge: "200 OK · New Execution",
    headers: "Authorization: Bearer key_demo_free\nIdempotency-Key: idem_seo_001",
    requestBody:
      '{\n  "prompt": "Analyze SEO keywords",\n  "simulated_input_tokens": 1000,\n  "simulated_cached_input_tokens": 500,\n  "simulated_output_tokens": 800,\n  "simulated_reasoning_tokens": 200\n}',
    canonicalHashInput:
      'POST:/generate:{"prompt": "Analyze SEO keywords", "simulated_cached_input_tokens": 500, ...}',
    idempotencyTableState:
      "Inserted (tenant_id, 'idem_seo_001', sha256_a1b2..., response_status=200, response_payload={...})",
    usageEventsDelta: "+1 immutable UsageEvent (cost_microdollars=28375)",
    responseJson:
      '{\n  "request_id": "req_7f3c91a4b2e0",\n  "status": "completed",\n  "usage": { "api_calls": 1, "ai_tokens": 2500 },\n  "cost": { "amount_cents": 3, "currency": "USD" }\n}',
    explanation:
      "Reserves the pending idempotency row, evaluates quota under lock, computes 28,375 microdollars (3 cents ceil), appends one usage_events row, and finalizes the cached response in one transaction.",
  },
  {
    id: "identical_retry",
    label: "03 · Identical Retry",
    httpStatus: 200,
    outcomeBadge: "200 OK · Cached Replay",
    headers: "Authorization: Bearer key_demo_free\nIdempotency-Key: idem_seo_001",
    requestBody:
      '{\n  "prompt": "Analyze SEO keywords",\n  "simulated_input_tokens": 1000,\n  "simulated_cached_input_tokens": 500,\n  "simulated_output_tokens": 800,\n  "simulated_reasoning_tokens": 200\n}',
    canonicalHashInput: "Matches stored SHA-256 request_hash (sha256_a1b2...)",
    idempotencyTableState: "Existing row found with response_status=200; returned immediately",
    usageEventsDelta: "+0 rows (no double metering)",
    responseJson:
      '{\n  "request_id": "req_7f3c91a4b2e0",\n  "status": "completed",\n  "usage": { "api_calls": 1, "ai_tokens": 2500 },\n  "cost": { "amount_cents": 3, "currency": "USD" }\n}',
    explanation:
      "MeteringService finds the completed IdempotencyRecord with matching SHA-256 hash and returns the exact stored request_id, usage, and cost without touching usage_events.",
  },
  {
    id: "changed_payload",
    label: "04 · Altered Payload Reuse",
    httpStatus: 409,
    outcomeBadge: "409 Conflict",
    headers: "Authorization: Bearer key_demo_free\nIdempotency-Key: idem_seo_001",
    requestBody: '{\n  "prompt": "Altered prompt reusing old key"\n}',
    canonicalHashInput: 'POST:/generate:{"fail_generation": false, "prompt": "Altered prompt reusing old key", ...}',
    idempotencyTableState: "Existing row sha256_a1b2... != incoming sha256_e9f0...",
    usageEventsDelta: "+0 rows (rejected)",
    responseJson: '{\n  "detail": "Idempotency key reused with different request payload"\n}',
    explanation:
      "When a client reuses an existing Idempotency-Key with a different canonical request hash, MeteringService raises IdempotencyConflictException (HTTP 409), preventing silent replay of mismatched data.",
  },
  {
    id: "failed_then_retry",
    label: "05 · Crash Rollback & Retry",
    httpStatus: 500,
    outcomeBadge: "500 Rollback → Retryable",
    headers: "Authorization: Bearer key_demo_free\nIdempotency-Key: idem_retry_002",
    requestBody: '{\n  "prompt": "Generate report",\n  "fail_generation": true\n}',
    canonicalHashInput: 'POST:/generate:{"fail_generation": true, "prompt": "Generate report", ...}',
    idempotencyTableState:
      "Pending insert rolled back on RuntimeError; key remains free for subsequent retry (fail_generation: false -> 200 OK)",
    usageEventsDelta: "+0 rows on failure; +1 row on clean retry",
    responseJson: '{\n  "detail": "Simulated generation failure"\n}',
    explanation:
      "Verified by test_generation_failure_and_retry_lifecycle: raising RuntimeError before commit rolls back the pending idempotency reservation and writes zero ledger rows, allowing the next retry with the same key to succeed.",
  },
];

export const PLANS: PlanConfig[] = [
  {
    id: "plan_free",
    name: "Free",
    priceLabel: "$0.00 / mo",
    priceCents: 0,
    apiCallLimit: 1_000,
    aiTokenLimit: 100_000,
    periodRule: "Calendar month UTC (1st 00:00:00Z to next 1st 00:00:00Z)",
  },
  {
    id: "plan_pro",
    name: "Pro",
    priceLabel: "$29.00 / mo",
    priceCents: 2_900,
    apiCallLimit: 10_000,
    aiTokenLimit: 1_000_000,
    periodRule: "Active Stripe subscription period (current_period_start → current_period_end)",
  },
];

export const PRICING_RATES = {
  apiCallMicrodollars: 10_000, // $0.01 per call
  inputPer1kMicrodollars: 3_000, // $3.00 / 1M
  cachedInputPer1kMicrodollars: 750, // $0.75 / 1M (75% discount)
  outputPer1kMicrodollars: 15_000, // $15.00 / 1M (reasoning tokens share output rate)
} as const;

export const WEBHOOK_SCENARIOS: WebhookScenario[] = [
  {
    id: "checkout_create",
    label: "1. Create Checkout",
    endpoint: "POST /billing/checkout",
    httpStatus: 200,
    statusLabel: "Test-Mode Session Created",
    signatureCheck: "Bearer API key required (rejects tenants already on active plan_pro with 400)",
    dedupState: "Not a webhook — invokes stripe.checkout.Session.create(mode='subscription')",
    subscriptionBefore: "plan_free · status=active",
    subscriptionAfter: "plan_free · status=active (unchanged until webhook completes)",
    responseJson:
      '{\n  "checkout_url": "https://checkout.stripe.com/c/pay/cs_test_example",\n  "session_id": "cs_test_example"\n}',
    notes:
      "Attaches client_reference_id=tenant.id and metadata.tenant_id so the async webhook can resolve the local tenant deterministically. Verified via mock in test_stripe_upgrade.py.",
  },
  {
    id: "missing_or_forged_sig",
    label: "2. Forged Signature",
    endpoint: "POST /webhooks/stripe",
    httpStatus: 400,
    statusLabel: "400 Verification Failed",
    signatureCheck: "FAIL — stripe.Webhook.construct_event rejects invalid HMAC-SHA256 / missing header",
    dedupState: "0 rows written to stripe_events",
    subscriptionBefore: "plan_free · status=active",
    subscriptionAfter: "plan_free · status=active (zero DB mutations)",
    responseJson: '{\n  "detail": "Webhook signature verification failed: ..."\n}',
    notes:
      "Raw request body bytes are verified against STRIPE_WEBHOOK_SECRET before any database lookup or state change occurs.",
  },
  {
    id: "checkout_completed",
    label: "3. checkout.session.completed",
    endpoint: "POST /webhooks/stripe",
    httpStatus: 200,
    statusLabel: "200 · Processed (Upgraded)",
    signatureCheck: "PASS — Valid t=...,v1=<hmac_sha256> signature verified",
    dedupState: "Inserted stripe_event_id into stripe_events with SHA-256 payload_hash",
    subscriptionBefore: "plan_free (1,000 calls / 100k tokens)",
    subscriptionAfter: "plan_pro (10,000 calls / 1M tokens) · status=active · 30d period",
    responseJson:
      '{\n  "status": "processed",\n  "event_id": "evt_checkout_completed_001",\n  "event_type": "checkout.session.completed"\n}',
    notes:
      "Updates the tenant's single subscription row in-place under tenant lock. Subsequent POST /generate calls above 1,000 immediately pass quota checks.",
  },
  {
    id: "duplicate_replay",
    label: "4. Duplicate Replay",
    endpoint: "POST /webhooks/stripe",
    httpStatus: 200,
    statusLabel: "200 · already_processed",
    signatureCheck: "PASS — Valid signature",
    dedupState: "Hit UNIQUE(stripe_event_id) in stripe_events (or caught IntegrityError under concurrency)",
    subscriptionBefore: "plan_pro · status=active",
    subscriptionAfter: "plan_pro · status=active (no duplicate mutation)",
    responseJson:
      '{\n  "status": "already_processed",\n  "event_id": "evt_checkout_completed_001",\n  "event_type": "checkout.session.completed"\n}',
    notes:
      "Returns HTTP 200 so Stripe stops retrying, while skipping state handlers. Concurrent identical deliveries are verified to leave exactly 1 row in stripe_events.",
  },
  {
    id: "sub_updated",
    label: "5. subscription.updated",
    endpoint: "POST /webhooks/stripe",
    httpStatus: 200,
    statusLabel: "200 · Cycle Synchronized",
    signatureCheck: "PASS — Valid signature",
    dedupState: "Recorded event_id in stripe_events",
    subscriptionBefore: "plan_pro · previous cycle dates",
    subscriptionAfter: "plan_pro · synced status & Stripe current_period_start/end",
    responseJson:
      '{\n  "status": "processed",\n  "event_id": "evt_sub_updated_001",\n  "event_type": "customer.subscription.updated"\n}',
    notes:
      "Synchronizes subscription status and billing period timestamps from Stripe webhook payloads matched via stripe_subscription_id or stripe_customer_id.",
  },
  {
    id: "sub_deleted",
    label: "6. subscription.deleted",
    endpoint: "POST /webhooks/stripe",
    httpStatus: 200,
    statusLabel: "200 · Downgraded to Free",
    signatureCheck: "PASS — Valid signature",
    dedupState: "Recorded event_id in stripe_events",
    subscriptionBefore: "plan_pro · stripe_subscription_id=sub_...",
    subscriptionAfter: "plan_free · stripe_subscription_id=None · UTC calendar month",
    responseJson:
      '{\n  "status": "processed",\n  "event_id": "evt_sub_deleted_001",\n  "event_type": "customer.subscription.deleted"\n}',
    notes:
      "Gracefully downgrades the tenant back to plan_free, clears stripe_subscription_id, and restores UTC calendar-month bounds.",
  },
];

export const DATABASE_TABLES: DatabaseTableSpec[] = [
  {
    table: "tenants",
    model: "Tenant",
    purpose: "Customer account root entity.",
    keyConstraints: ["PK(id)", "UNIQUE(api_key)"],
    indexes: ["ix_tenants_api_key"],
  },
  {
    table: "plans",
    model: "Plan",
    purpose: "Tier quotas (api_call_limit, ai_token_limit) & price_cents.",
    keyConstraints: ["PK(id)", "UNIQUE(name)"],
    indexes: ["Primary Key"],
  },
  {
    table: "subscriptions",
    model: "Subscription",
    purpose: "Single authoritative plan & cycle state per tenant; SELECT FOR UPDATE target.",
    keyConstraints: [
      "PK(id)",
      "UNIQUE(tenant_id)",
      "FK(tenant_id) → tenants.id ON DELETE CASCADE",
      "FK(plan_id) → plans.id",
    ],
    indexes: ["ix_subscriptions_tenant_id", "ix_subscriptions_stripe_sub_id"],
  },
  {
    table: "usage_events",
    model: "UsageEvent",
    purpose: "Append-only billable ledger with 4 token columns + BigInteger cost_microdollars.",
    keyConstraints: ["PK(id)", "FK(tenant_id) → tenants.id ON DELETE CASCADE"],
    indexes: [
      "ix_usage_events_tenant_occurred",
      "ix_usage_events_tenant_period",
      "ix_usage_events_tenant_type_occurred",
    ],
  },
  {
    table: "idempotency_records",
    model: "IdempotencyRecord",
    purpose: "SHA-256 request fingerprint & cached response payload store.",
    keyConstraints: [
      "PK(id)",
      "UNIQUE(tenant_id, idempotency_key)",
      "FK(tenant_id) → tenants.id ON DELETE CASCADE",
    ],
    indexes: ["ix_idempotency_tenant_key"],
  },
  {
    table: "stripe_events",
    model: "StripeEvent",
    purpose: "Webhook replay deduplication ledger with SHA-256 payload_hash.",
    keyConstraints: ["PK(id)", "UNIQUE(stripe_event_id)"],
    indexes: ["ix_stripe_events_event_id"],
  },
  {
    table: "usage_rollups",
    model: "UsageRollup",
    purpose: "Derived monthly (YYYY-MM) aggregates maintained by ReconciliationJob.",
    keyConstraints: [
      "PK(id)",
      "UNIQUE(tenant_id, period)",
      "FK(tenant_id) → tenants.id ON DELETE CASCADE",
    ],
    indexes: ["ix_usage_rollups_tenant_period"],
  },
];

export const FLYRANK_DECISIONS: FlyRankDecision[] = [
  {
    number: "01",
    title: "Append-Only Usage Ledger vs. Mutable Usage Counters",
    problem:
      "Mutable per-tenant counters lose per-request token provenance and cannot detect or recover from drift if an update fails mid-flight.",
    chosenApproach:
      "Store every billable call as an immutable UsageEvent row; UsageRepository exposes only INSERT and period SUM aggregations, while usage_rollups acts solely as a derived layer.",
    alternativeConsidered:
      "Incrementing a mutable monthly_calls / monthly_tokens column directly on subscriptions.",
    tradeoff:
      "Period reads incur SUM scans over indexed (tenant_id, occurred_at) ranges rather than O(1) counter reads, trading slight read work for full auditability and drift self-healing.",
    evidence: "app/models/usage_event.py, app/repositories/usage_repo.py, app/routers/usage.py",
  },
  {
    number: "02",
    title: "Dedicated idempotency_records with SHA-256 Body Hash",
    problem:
      "Searching usage_events.metadata_json for keys misses failed/in-flight requests and cannot detect when a caller reuses a key with different parameters.",
    chosenApproach:
      "Dedicated idempotency_records table with UNIQUE(tenant_id, idempotency_key) and SHA-256 of canonical 'METHOD:PATH:JSON'—replaying 200 on match and returning 409 on hash mismatch.",
    alternativeConsidered:
      "Checking usage_events.idempotency_key before insert without storing request hashes or cached response JSON.",
    tradeoff:
      "Adds one extra table write inside the transaction and stores response payloads as JSON/JSONB, requiring cleanup/retention policies in longer-lived deployments.",
    evidence: "app/models/idempotency_record.py, app/services/metering_service.py, tests/test_idempotency.py",
  },
  {
    number: "03",
    title: "Row-Locked Subscription Serialization for Quota Enforcement",
    problem:
      "At 999/1,000 quota, concurrent requests reading usage before writing both pass the limit check and over-consume.",
    chosenApproach:
      "Lock the tenant's single subscription row (SELECT ... FOR UPDATE) paired with an in-process per-tenant threading.Lock before aggregating usage and checking used + requested <= limit.",
    alternativeConsidered:
      "Optimistic concurrency retries or Redis-only rate counters decoupled from the PostgreSQL ledger transaction.",
    tradeoff:
      "Serializes concurrent billable writes per tenant while guaranteeing exact boundary enforcement in PostgreSQL; note that SQLite unit tests rely on the threading.Lock because SQLite ignores FOR UPDATE.",
    evidence: "app/repositories/subscription_repo.py:18-28, app/services/metering_service.py:31-88, tests/test_concurrency.py",
  },
  {
    number: "04",
    title: "Integer Microdollars Throughout Storage & Calculation",
    problem:
      "Token rates like $0.75 / 1M (0.000075 cents/token) cannot be represented cleanly in integer cents or IEEE-754 floats without rounding drift.",
    chosenApproach:
      "Compute and persist all monetary quantities in integer microdollars ($1 = 1,000,000 µ$; BigInteger) using integer // 1000 per category, converting to cents via ceiling (+9999)//10000 only at API output.",
    alternativeConsidered:
      "Python Decimal or floating-point USD columns.",
    tradeoff:
      "Requires explicit unit discipline and ceiling rounding at the cent boundary; per-category // 1000 truncates sub-microdollar remainders on small token counts before cent rounding.",
    evidence: "app/config.py:34-45, app/services/cost_engine.py, tests/test_phase1_models.py, tests/test_pricing.py",
  },
  {
    number: "05",
    title: "HMAC Verification + stripe_events Deduplication Ledger",
    problem:
      "Stripe webhooks can be forged if unsigned and are delivered at-least-once (including concurrent retries).",
    chosenApproach:
      "Verify raw request bytes with stripe.Webhook.construct_event before DB access, then persist stripe_event_id + SHA-256 payload_hash under UNIQUE(stripe_event_id) with IntegrityError fallback.",
    alternativeConsidered:
      "Trusting event JSON without signature checks or checking subscription status heuristically instead of tracking event IDs.",
    tradeoff:
      "Adds one deduplication lookup and insert per webhook, while preventing replay mutations and forged tier upgrades.",
    evidence: "app/routers/webhooks.py, app/services/stripe_service.py, tests/test_webhook_security.py",
  },
  {
    number: "06",
    title: "Authoritative Ledger Reads + Offline Reconciliation Worker",
    problem:
      "Serving /usage from pre-aggregated rollups risks stale billing numbers if an async rollup job lags or drifts.",
    chosenApproach:
      "GET /usage and QuotaService aggregate directly from usage_events, while ReconciliationJob periodically builds usage_rollups, flags exact deltas on drift, and retries DB faults with exponential backoff.",
    alternativeConsidered:
      "Serving live quota and /usage responses directly from usage_rollups.",
    tradeoff:
      "Reconciliation runs as a manual CLI job (python -m app.jobs.reconciliation) using calendar-month YYYY-MM windows rather than an automatic daemon aligned to Pro cycle dates.",
    evidence: "app/jobs/reconciliation.py, app/repositories/rollup_repo.py, tests/test_reconciliation.py",
  },
];

export const VERIFICATION_EVIDENCE_CARDS: VerificationEvidenceCard[] = [
  {
    label: "Pytest Suite Execution",
    metric: "43 / 43 Passed",
    scope: "Freshly executed · 4.26s · Python 3.9.7",
    detail:
      "All 10 test modules passed covering schema constraints, integer microdollars, idempotency collisions, quota boundaries, 10-thread concurrency bursts, Stripe lifecycle, webhook security, and reconciliation.",
  },
  {
    label: "Stranger-Run Audit Script",
    metric: "15 / 15 Checks Passed",
    scope: "Freshly executed · scripts/stranger_verification.py",
    detail:
      "End-to-end validation from fresh schema creation through 401 auth, 400 missing key, 200 generation, 409 conflict, 1000→1001 429 boundary, Stripe upgrade, replay dedup, and +101 call drift healing.",
  },
  {
    label: "Test Backend & Stripe Scope",
    metric: "SQLite :memory: + Test Mode",
    scope: "tests/conftest.py · StaticPool",
    detail:
      "Automated tests run on in-memory SQLite (where threading.Lock serializes threads and SELECT ... FOR UPDATE is a SQLite no-op). Stripe Checkout is mocked; webhook HMAC-SHA256 verification runs against test secrets.",
  },
  {
    label: "Reconciliation & Drift Audit",
    metric: "Exponential Backoff + Self-Heal",
    scope: "app/jobs/reconciliation.py · 4 unit tests",
    detail:
      "Compares usage_rollups against usage_events sums, logs delta discrepancies (api_calls, ai_tokens, cost_microdollars), upserts authoritative totals, and retries OperationalError/DBAPIError.",
  },
];

export const FLYRANK_SCOPE_BOUNDARIES = {
  implemented: [
    "FastAPI REST backend with 5 endpoints (/health, /generate, /usage, /billing/checkout, /webhooks/stripe).",
    "7 SQLAlchemy 2 models + Alembic migration 0001_initial_schema targeting PostgreSQL 16 + Docker Compose.",
    "SHA-256 request idempotency with 400/200/409 semantics and fault-injection rollback.",
    "Row-locked quota checks (SELECT ... FOR UPDATE + per-tenant mutex) with 429 JSON error payloads.",
    "Integer microdollar CostEngine with cached-input discount and reasoning-as-output pricing.",
    "HMAC-SHA256 Stripe webhook verification, stripe_events deduplication, and Free ↔ Pro transitions.",
    "CLI ReconciliationJob with drift detection, rollup upserts, and exponential backoff retries.",
  ],
  simulatedOrScoped: [
    "POST /generate is a deterministic metering harness (simulated_*_tokens or prompt-length heuristic + fail_generation flag), not a live LLM API.",
    "Stripe integration operates in test mode; POST /billing/checkout is mocked in automated tests.",
    "The 43 pytest checks run against in-memory SQLite StaticPool rather than a live PostgreSQL instance.",
    "ReconciliationJob runs manually via CLI using YYYY-MM calendar months rather than a scheduled daemon.",
    "Headless backend service with zero UI frontend; visual diagrams on this page replace fabricated screenshots.",
  ],
  nextSteps: [
    "Run the pytest and concurrency suites against live PostgreSQL 16 in CI to verify SELECT ... FOR UPDATE behavior across multiple worker processes.",
    "Hash API keys at rest (e.g., SHA-256 / Argon2 prefix lookup) instead of storing plaintext keys in tenants.api_key.",
    "Align usage_rollups keys with Stripe subscription billing periods for mid-month Pro cycles and schedule ReconciliationJob automatically.",
    "Replace the simulated token generator behind MeteringService with a real provider client while preserving pre-debit reservation and post-call settlement.",
  ],
} as const;
