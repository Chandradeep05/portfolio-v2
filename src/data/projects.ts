import type { Metadata } from "next";
import type { ProjectEntry, ShowcaseProjectId } from "./types";

/**
 * Canonical project registry separating public display identities from GitHub
 * repository names and driving showcase cards, case-study routes, metadata,
 * Next Case Study links, and sitemap entries from a single source of truth.
 */
export const PROJECTS: ProjectEntry[] = [
  {
    id: "arth",
    slug: "arth",
    displayName: "ARTH",
    title: "ARTH",
    shortLabel: "ARTH",
    visibility: "featured",
    subtitle: "Cross-Market Financial Intelligence Terminal",
    category: "Quantitative Finance & AI",
    year: "2026",
    journeyOrder: 4,
    showcaseOrder: 1,
    tier: "flagship",
    status: "LIVE PRODUCTION",
    statusLabel: "LIVE PRODUCTION",
    hasFullCaseStudy: true,
    route: "/arth",
    repositoryName: "arth",
    repositoryUrl: "https://github.com/Chandradeep05/arth",
    repoUrl: "https://github.com/Chandradeep05/arth",
    liveUrl: "https://arth-five.vercel.app/",
    liveUrlStatus: "verified",
    coverImage: "/images/projects/arth/dashboard-live.jpg",
    shortDescription:
      "Cross-market equity intelligence terminal spanning US (NYSE, NASDAQ) and Indian (NSE, BSE) exchanges—combining capability-routed market data, atomic Redis Lua quota defense, walk-forward XGBoost forecasting with SHAP attributions, and memory-bounded RAG research.",
    summary:
      "Cross-market equity intelligence terminal spanning US (NYSE, NASDAQ) and Indian (NSE, BSE) exchanges—combining capability-routed market data, atomic Redis Lua quota defense, walk-forward XGBoost forecasting with SHAP attributions, and memory-bounded RAG research.",
    engineeringThesis:
      "Financial AI fails when upstream APIs throttle or models overstate noisy 5-day signals. ARTH pairs fail-closed Redis Lua quota governance and a 3-state NSE circuit breaker with statistically honest XGBoost + SHAP modeling.",
    problemStatement:
      "Retail market portals either fragment US and Indian equities across incompatible data contracts or wrap ungrounded LLMs over stale quotes without rate-limit protection, leakage guards, or 512 MB cloud memory discipline.",
    architectureOverview:
      "A Next.js 16 + React 19 client (TradingView lightweight-charts & Recharts) communicates over REST and SSE with a FastAPI orchestration layer backed by Supabase PostgreSQL (asyncpg + SQLAlchemy), Redis Lua distributed quota scripts, and an in-memory ChromaDB store.",
    invariants: [
      "Atomic Redis Lua provider quota governor failing closed in production when Redis is unavailable",
      "3-state NSE circuit breaker (CLOSED → OPEN → HALF_OPEN) + BSE/NSE bonus-adjusted share audit table",
      "XGBoost 5-day return regression with 5-bar purge gap, SHAP TreeExplainer & strict R² <= 0 confidence cap",
    ],
    stack: [
      "FastAPI",
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Redis (Lua)",
      "Supabase PostgreSQL",
      "XGBoost + SHAP",
      "ChromaDB",
      "lightweight-charts",
      "Groq",
    ],
    features: [
      "Capability-routed multi-provider ingestion across Twelve Data, Finnhub, FMP, Upstox, and NSE India",
      "TradingView candlestick & volume charting paired with RSI, MACD, Bollinger Bands, ATR, and VWAP",
      "Walk-forward expanding-window backtester with purge gap preventing overlapping-target label leakage",
      "Sector-aware multi-factor risk engine adapting D/E leverage thresholds across banks, utilities, and tech",
      "Ephemeral per-symbol ChromaDB RAG with LRU collection eviction (MAX_COLLECTIONS = 50)",
    ],
    decisions: [
      {
        title: "128-Dim MD5 Feature Hashing vs. ONNX Embeddings",
        decision:
          "Replaced ChromaDB's ~80 MB ONNX all-MiniLM-L6-v2 runtime with a zero-download deterministic 128-dim MD5 hashing embedding function (LightweightEmbeddingFunction) plus LRU eviction.",
        tradeoff:
          "Trades dense transformer semantic nuance on short queries for zero cold-start downloads and predictable survival inside Render's 512 MB RAM ceiling.",
      },
      {
        title: "Purge-Gap Walk-Forward Split & R² Confidence Capping",
        decision:
          "Enforced a 5-bar purge gap between training and validation windows and forced confidence_label to 'low' whenever validation R² <= 0, alongside explicit 52–58% directional disclaimers.",
        tradeoff:
          "Rejects artificially flattering backtest metrics in favor of statistical integrity and transparent user communication.",
      },
      {
        title: "Central Atomic Redis Lua Quota Governor",
        decision:
          "Moved per-second, per-minute, and daily provider budgets into an atomic Redis Lua sorted-set script that fails closed in production if Redis errors.",
        tradeoff:
          "Requires Redis availability for outbound market refreshes in production rather than risking upstream API key exhaustion via process-local counters.",
      },
    ],
    challenges: [
      "Preventing Render 512 MB OOM kills during XGBoost training (mitigated via tree_method='hist', n_jobs=1, single-ticker asyncio locks, and explicit gc.collect()).",
      "Handling NSE India cloud-WAF 403 blocks cleanly without stalling request threads via a 1-hour circuit breaker cooldown.",
      "Coercing bracketed string outputs returned by certain SHAP/XGBoost/NumPy combinations into safe Python floats.",
    ],
    architectureNodes: [
      {
        id: "ui",
        label: "Next.js 16 + TradingView UI",
        layer: "Client · Vercel",
        detail: "App Router, React 19, lightweight-charts v5.2 candlesticks, Recharts risk gauges, and SSE streams.",
        metric: "65+ REST / SSE endpoints",
      },
      {
        id: "governor",
        label: "Rate Limiter & Redis Lua Governor",
        layer: "Edge Defense",
        detail: "Parses trusted X-Forwarded-For tail IP, enforces per-user feature quotas and atomic multi-window upstream provider budgets.",
        metric: "Fail-closed in prod",
      },
      {
        id: "providers",
        label: "Capability Matrix & NSE Circuit Breaker",
        layer: "Data Ingestion",
        detail: "Routes quotes, OHLCV, news, and financials across Twelve Data, Finnhub, FMP, Upstox, and cookie-managed NSE sessions.",
        metric: "3-state breaker · 1h cooldown",
      },
      {
        id: "ml",
        label: "XGBoost + SHAP & Sector Risk Engine",
        layer: "Quant Intelligence",
        detail: "2y daily feature engineering, 5-bar purged 80/20 split, TreeExplainer attributions, and sector-calibrated D/E risk scoring.",
        metric: "R² <= 0 -> Low cap",
      },
      {
        id: "rag",
        label: "In-Memory ChromaDB RAG",
        layer: "Research Synthesis",
        detail: "Ephemeral per-ticker vector collections using 128-dim MD5 feature hashing and 50-collection LRU eviction for 512 MB RAM.",
        metric: "MAX_COLLECTIONS = 50",
      },
    ],
    screenshots: [
      {
        src: "/images/projects/arth/dashboard-live.jpg",
        alt: "ARTH Market Intelligence Dashboard with active Upstox and Twelve Data feeds",
        caption: "01 / Live Market Breadth, Upstox & Twelve Data Feeds & Sector Heatmaps",
      },
      {
        src: "/images/projects/arth/markets.png",
        alt: "ARTH TradingView Candlestick Terminal",
        caption: "02 / TradingView Lightweight-Charts Candlestick & Volume Telemetry",
      },
      {
        src: "/images/projects/arth/indicators.png",
        alt: "ARTH Technical Gauges & Composite Risk",
        caption: "03 / Technical Indicators, Sentiment Polarity & Multi-Factor Risk",
      },
    ],
  },
  {
    id: "astra-os",
    slug: "astra-os",
    displayName: "ASTRA-OS",
    title: "ASTRA-OS",
    shortLabel: "ASTRA-OS",
    visibility: "featured",
    subtitle: "Local-First AI Assistant Runtime",
    category: "Local-First AI Runtime",
    year: "2026",
    journeyOrder: 3,
    showcaseOrder: 2,
    tier: "flagship",
    status: "LOCAL RUNTIME · 113/113 TESTS",
    statusLabel: "LOCAL RUNTIME · 113/113 TESTS",
    hasFullCaseStudy: true,
    route: "/astra-os",
    repositoryName: "astra-os",
    repositoryUrl: "https://github.com/Chandradeep05/astra-os",
    repoUrl: "https://github.com/Chandradeep05/astra-os",
    liveUrl: null,
    coverImage: "/images/projects/astra-os/Dashboard.jpeg",
    shortDescription:
      "A privacy-first local AI execution runtime built on Ollama and FastAPI—pairing a 6-class latency classifier, an Observe-Think-Plan-Act-Reflect (OTPAR) cognitive loop, RestrictedPython sandboxing, and async human-in-the-loop approval gates.",
    summary:
      "A privacy-first local AI execution runtime built on Ollama and FastAPI—pairing a 6-class latency classifier, an Observe-Think-Plan-Act-Reflect (OTPAR) cognitive loop, RestrictedPython sandboxing, and async human-in-the-loop approval gates.",
    engineeringThesis:
      "Local 3B models stall when forced into native tool schemas or blind RAG queries. ASTRA-OS embeds tool contracts in the prompt, gates ChromaDB behind a microsecond classifier, and pauses risky actions for explicit user approval.",
    problemStatement:
      "Cloud assistants leak private documents while naive local LLM wrappers suffer 40× native tool-calling slowdowns on CPU and uncontrolled infinite retry loops.",
    architectureOverview:
      "Next.js 16 + Zustand cockpit streams SSE phase events from a FastAPI runtime coordinating Ollama inference, SQLite WAL storage, ChromaDB persistent vector memory, watchdog filesystem indexing, and APScheduler tasks.",
    invariants: [
      "6-class regex + SLM query classifier skipping ChromaDB embeddings for non-document prompts",
      "OTPAR cognitive loop with >=3 identical-call circuit breaker and prompt-embedded JSON tool calls",
      "StreamingApprovalGate pausing RiskLevel.RISKY executions (RestrictedPython, filesystem) until approved",
    ],
    stack: ["FastAPI", "Ollama", "ChromaDB", "SQLite WAL", "RestrictedPython", "APScheduler", "Next.js 16", "Zustand"],
    features: [
      "OTPAR loop streaming phase_change, thought, tool_call, approval_required, and reflection events",
      "RestrictedPython sandbox + AST import guarding for deterministic calculations",
      "Background APScheduler with automatic Ollama cold-model warmup",
      "113/113 certification audit documented across security, UI, scheduler, and E2E suites",
    ],
    decisions: [],
    challenges: [],
    architectureNodes: [],
    screenshots: [
      {
        src: "/images/projects/astra-os/Dashboard.jpeg",
        alt: "ASTRA-OS Command Dashboard",
        caption: "01 / Neural Runtime Overview & Telemetry Dashboard",
      },
      {
        src: "/images/projects/astra-os/Neural_Agent.jpeg",
        alt: "ASTRA-OS Neural Agent OTPAR Stream",
        caption: "02 / Streaming OTPAR Agent Execution & Approval Cockpit",
      },
      {
        src: "/images/projects/astra-os/Memory_Cortex.jpeg",
        alt: "ASTRA-OS ChromaDB Memory Cortex",
        caption: "03 / Persistent Episodic & Vector Memory Browser",
      },
      {
        src: "/images/projects/astra-os/Knowledge_base.jpeg",
        alt: "ASTRA-OS Document Knowledge Base",
        caption: "04 / Local Multi-Format Document Ingestion Pipeline",
      },
    ],
  },
  {
    id: "anvaya",
    slug: "anvaya",
    displayName: "Anvaya",
    title: "Anvaya",
    shortLabel: "Anvaya",
    visibility: "hidden",
    subtitle: "Graph-Backed Engineering Intelligence",
    category: "Graph-Backed Engineering Intelligence",
    year: "2026",
    journeyOrder: 8,
    showcaseOrder: 3,
    tier: "flagship",
    status: "GRAPH ENGINE",
    statusLabel: "GRAPH ENGINE",
    hasFullCaseStudy: true,
    route: "/anvaya",
    repositoryName: "astra-graph",
    repositoryUrl: "https://github.com/Chandradeep05/astra-graph",
    repoUrl: "https://github.com/Chandradeep05/astra-graph",
    liveUrl: null,
    coverImage: "/images/projects/anvaya/graph-hacks-certificate.jpg",
    shortDescription:
      "Operational software knowledge graph ingesting Git commit and numstat lineage into FalkorDB to answer change-impact and reviewer routing questions—enforced by a deterministic EvidenceVerifier that rejects ungrounded assertions.",
    summary:
      "Operational software knowledge graph ingesting Git commit and numstat lineage into FalkorDB to answer change-impact and reviewer routing questions—enforced by a deterministic EvidenceVerifier that rejects ungrounded assertions.",
    engineeringThesis:
      "Code intelligence fails when LLMs invent 'expert' reviewers without commit proof. Anvaya resolves multi-hop Cypher lineage in FalkorDB and blocks any claim lacking verifiable graph evidence IDs.",
    problemStatement:
      "Unverified LLM code assistants hallucinate ownership, confidence percentages, and blast-radius files because vector search cannot traverse structural commit-to-file co-change graphs.",
    architectureOverview:
      "FastAPI ingests bounded Git history into typed FalkorDB nodes/edges, defaults to deterministic TemplateProvider/TemplateNarrator with optional LLM adapters, validates claims through EvidenceVerifier, and persists team constraints across sessions.",
    invariants: [
      "Deterministic EvidenceVerifier requiring explicit FalkorDB evidence_ids for every Claim before narration",
      "Multi-hop Cypher traversal across Person → AUTHORED → Commit → TOUCHES → File ↔ CO_CHANGES",
      "Persistent (:Constraint) graph memory altering future reviewer recommendations after human rejection",
    ],
    stack: ["FastAPI", "FalkorDB", "OpenCypher", "Pydantic v2", "Git --numstat", "Cytoscape.js", "Pytest"],
    features: [
      "Fail-closed refusal codes (NO_PATH, LOW_EVIDENCE, STALE_DATA, OUT_OF_SCOPE) before narration",
      "Compound {repo, path} graph keys preventing cross-repository node collisions",
      "Human-approved action lifecycle recording (:Action)-[:RESULTED_IN]->(:Outcome | :Constraint)",
    ],
    decisions: [],
    challenges: [],
    architectureNodes: [],
    screenshots: [
      {
        src: "/images/projects/anvaya/anvaya-graph-intelligence.svg",
        alt: "Anvaya FalkorDB property graph lineage, EvidenceVerifier guardrail, and persistent constraint memory diagram",
        caption: "01 / Illustrative Architecture — FalkorDB Graph Lineage & EvidenceVerifier Gate",
      },
      {
        src: "/images/projects/anvaya/graph-hacks-certificate.jpg",
        alt: "WeMakeDevs Graph Hacks 2026 Certificate of Participation powered by FalkorDB",
        caption: "02 / WeMakeDevs Graph Hacks 2026 Participation Recognition",
      },
    ],
  },
  {
    id: "flyrank",
    slug: "flyrank",
    displayName: "FlyRank Metering & Billing",
    title: "FlyRank Metering & Billing",
    shortLabel: "FlyRank",
    visibility: "hidden",
    subtitle: "Idempotent SaaS Usage Ledger & Stripe Quota Engine",
    category: "SaaS Metering & Billing Infrastructure",
    year: "Jul – Sep 2026",
    journeyOrder: 6,
    showcaseOrder: 4,
    tier: "flagship",
    status: "BACKEND ENGINE · 43/43 TESTS",
    statusLabel: "BACKEND ENGINE · 43/43 TESTS",
    hasFullCaseStudy: true,
    route: "/flyrank",
    repositoryName: "flyrank-capstone-metering-billing",
    repositoryUrl: "https://github.com/Chandradeep05/flyrank-capstone-metering-billing",
    repoUrl: "https://github.com/Chandradeep05/flyrank-capstone-metering-billing",
    liveUrl: null,
    coverImage: "/images/projects/flyrank/flyrank-metering-quota.svg",
    shortDescription:
      "Production-grade FastAPI metering and billing backend enforcing SHA-256 request idempotency, row-locked monthly quota boundaries, zero-float integer microdollar accounting, Stripe HMAC webhook deduplication, and ledger reconciliation.",
    summary:
      "Production-grade FastAPI metering and billing backend enforcing SHA-256 request idempotency, row-locked monthly quota boundaries, zero-float integer microdollar accounting, Stripe HMAC webhook deduplication, and ledger reconciliation.",
    engineeringThesis:
      "Concurrent bursts and floating-point rounding silently break SaaS billing. This engine serializes quota checks under SELECT FOR UPDATE, prices tokens in integer microdollars, and reconciles ledger drift.",
    problemStatement:
      "Naive usage counters allow race-condition quota bypasses under parallel traffic, double-charge on retried requests, and accumulate rounding errors across fractional token pricing.",
    architectureOverview:
      "Layered FastAPI + SQLAlchemy + Alembic + PostgreSQL service combining in-process tenant locks, PostgreSQL row locking, append-only usage_events, Stripe webhook dedup ledger, and a backoff reconciliation worker.",
    invariants: [
      "SHA-256 canonical request-hash idempotency returning 409 on payload collision & 0 writes on failure",
      "Integer-only microdollar arithmetic ($1 = 1,000,000 microdollars; ceiling division to cents)",
      "Verified 10-thread parallel burst at 999/1000 limit: exactly 1 accepted (200) and 9 rejected (429)",
    ],
    stack: ["FastAPI", "SQLAlchemy", "Alembic", "PostgreSQL", "Stripe Webhooks", "Docker", "Pytest"],
    features: [
      "Append-only usage_events ledger paired with periodic ReconciliationJob drift detection",
      "Signature-verified Stripe Checkout & subscription lifecycle synchronization",
      "43/43 adversarial automated tests documented in EVIDENCE.md",
    ],
    decisions: [],
    challenges: [],
    architectureNodes: [],
    screenshots: [
      {
        src: "/images/projects/flyrank/flyrank-metering-quota.svg",
        alt: "FlyRank synchronous API usage metering pipeline with SHA-256 idempotency, row-locked quota enforcement, and integer microdollar CostEngine",
        caption: "01 / Illustrative Visual — Synchronous Usage Metering & Quota Pipeline",
      },
      {
        src: "/images/projects/flyrank/flyrank-capstone-billing.svg",
        alt: "FlyRank Capstone dual-plane Stripe billing webhooks, 7-table SQLAlchemy ledger schema, and drift reconciliation worker diagram",
        caption: "02 / Illustrative Visual — Capstone Billing Webhooks & Reconciliation Ledger",
      },
    ],
  },
  {
    id: "instant-mechanic",
    slug: "instant-mechanic",
    displayName: "Instant Mechanic LiveOps",
    title: "Instant Mechanic LiveOps",
    shortLabel: "Mechanic",
    visibility: "featured",
    subtitle: "State-Machine Dispatch Cockpit & Real-Time Operations Engine",
    category: "Real-Time Operations & Dispatch",
    year: "Sep 2026",
    journeyOrder: 5,
    showcaseOrder: 5,
    tier: "secondary",
    status: "LIVE DEMO · 63 TESTS",
    statusLabel: "LIVE DEMO · 63 TESTS",
    hasFullCaseStudy: true,
    route: "/instant-mechanic",
    repositoryName: "instant-mechanic-assignment",
    repositoryUrl: "https://github.com/Chandradeep05/instant-mechanic-assignment",
    repoUrl: "https://github.com/Chandradeep05/instant-mechanic-assignment",
    liveUrl: "https://instant-mechanic-assignment-ten.vercel.app/",
    liveUrlStatus: "verified",
    coverImage: "/images/projects/instant-mechanic/overview.png",
    shortDescription:
      "Real-time mechanic dispatch dashboard powered by Django REST Framework, Channels ASGI WebSockets, PostgreSQL CheckConstraints, and React/TypeScript—enforcing strict atomic booking state transitions and deterministic SLA attention alerts.",
    summary:
      "Real-time mechanic dispatch dashboard powered by Django REST Framework, Channels ASGI WebSockets, PostgreSQL CheckConstraints, and React/TypeScript—enforcing strict atomic booking state transitions and deterministic SLA attention alerts.",
    engineeringThesis:
      "Operational dashboards break when status mutations bypass business invariants. Every booking transition executes inside transaction.atomic() with select_for_update() and fires WebSockets strictly post-commit.",
    problemStatement:
      "Dispatch teams need sub-second visibility into delayed or unassigned jobs without allowing race-condition double assignments or orphaned booking states.",
    architectureOverview:
      "React 18 + TypeScript + Recharts dashboard backed by Daphne ASGI, Django/DRF BookingService, PostgreSQL 15 constraints, and a 4-rule DashboardService SLA alert engine.",
    invariants: [
      "PostgreSQL CheckConstraints enforcing mechanic presence on active statuses & completion timestamps",
      "transaction.on_commit() WebSocket broadcasting preventing phantom live updates on rolled-back writes",
      "63 automated tests running in GitHub Actions CI against PostgreSQL 15",
    ],
    stack: ["Django / DRF", "Django Channels", "PostgreSQL 15", "React 18", "TypeScript", "Recharts", "Nginx"],
    features: [
      "MAX_CONCURRENT_JOBS = 4 mechanic workload enforcement under row locks",
      "Deterministic 4-tier 'Requires Attention' alert engine (CRITICAL/HIGH/WARNING)",
      "Interactive OpenAPI 3.0 documentation via drf-spectacular",
    ],
    decisions: [],
    challenges: [],
    architectureNodes: [],
    screenshots: [
      {
        src: "/images/projects/instant-mechanic/overview.png",
        alt: "Instant Mechanic LiveOps Overview Cockpit with LIVE WebSocket badge",
        caption: "01 / LiveOps Requires Attention Queue & WebSocket Dispatch Cockpit",
      },
      {
        src: "/images/projects/instant-mechanic/booking-detail.png",
        alt: "Instant Mechanic Booking Detail Modal & Dispatch Audit Trail",
        caption: "02 / Transactional Booking Audit Trail & Assignment History",
      },
      {
        src: "/images/projects/instant-mechanic/analytics.png",
        alt: "Instant Mechanic Operations Analytics & Status Breakdown",
        caption: "03 / Status Distribution & Asia/Kolkata SLA Trend Analytics",
      },
    ],
  },
  {
    id: "innovahub",
    slug: "innovahub",
    displayName: "InnovaHub",
    title: "InnovaHub",
    shortLabel: "InnovaHub",
    visibility: "hidden",
    subtitle: "Campus Innovation Platform & DocEngine PDF Pipeline",
    category: "Full-Stack Community Platform & Document Engine",
    year: "2026",
    journeyOrder: 7,
    showcaseOrder: 6,
    tier: "secondary",
    status: "LIVE DEMO · DOCENGINE",
    statusLabel: "LIVE DEMO · DOCENGINE",
    hasFullCaseStudy: true,
    route: "/innovahub",
    repositoryName: "InnovaHub",
    repositoryUrl: "https://github.com/Chandradeep05/InnovaHub",
    repoUrl: "https://github.com/Chandradeep05/InnovaHub",
    liveUrl: "https://iic-website-amber.vercel.app/",
    liveUrlStatus: "verified",
    coverImage: "/images/projects/innovahub/home.png",
    shortDescription:
      "Full-stack campus innovation platform featuring event registration workflows, startup idea pitching, and DocEngine—a versioned coordinate-mapped pdf-lib renderer, Brevo bulk delivery pipeline, and Archiver ZIP exporter.",
    summary:
      "Full-stack campus innovation platform featuring event registration workflows, startup idea pitching, and DocEngine—a versioned coordinate-mapped pdf-lib renderer, Brevo bulk delivery pipeline, and Archiver ZIP exporter.",
    engineeringThesis:
      "Manual campus certificate distribution fails at scale. DocEngine converts CSV rosters and versioned JSON coordinate layouts into pixel-accurate PDFs with exponential-backoff delivery and stale-lock recovery.",
    problemStatement:
      "Student innovation communities lack unified portals linking event registrations, idea moderation, and reliable automated certificate issuance.",
    architectureOverview:
      "React 19 + Vite + React Router 7 + Three.js frontend communicating with a Node.js / Express 5 REST backend and Supabase PostgreSQL, integrating pdf-lib, p-limit, archiver, and Brevo REST API.",
    invariants: [
      "Versioned layout JSON with automatic top-left CSS to bottom-left PDF coordinate mapping",
      "Brevo REST API exponential backoff (1s → 2s → 4s on 429/5xx) + recipient-level stale-lock recovery",
      "p-limit(5) batched campaign dispatch with doc_email_logs auditing and streaming Archiver ZIP export",
    ],
    stack: ["Node.js", "Express 5", "React 19", "Three.js", "Supabase", "PostgreSQL", "pdf-lib", "Brevo API"],
    features: [
      "Public event registration, gallery, reports, and startup idea pitching with tracking IDs",
      "Admin 5-step campaign builder with CSV ingestion, PDF preview, and delivery telemetry",
    ],
    decisions: [],
    challenges: [],
    architectureNodes: [],
    screenshots: [
      {
        src: "/images/projects/innovahub/home.png",
        alt: "InnovaHub Landing Portal",
        caption: "01 / InnovaHub 3D Glassmorphic Landing & Event Showcase",
      },
      {
        src: "/images/projects/innovahub/about.png",
        alt: "InnovaHub About Council View",
        caption: "02 / InnovaHub Council Mission, Vision & Values Grid",
      },
      {
        src: "/images/projects/innovahub/innovation_hub.png",
        alt: "InnovaHub Idea Pitching Portal",
        caption: "03 / Student Innovation & Startup Pitch Submission Flow",
      },
    ],
  },
];

export const SHOWCASE_PROJECTS = PROJECTS.filter((p) => p.showcaseOrder !== undefined).sort(
  (a, b) => (a.showcaseOrder ?? 99) - (b.showcaseOrder ?? 99)
);

export const FEATURED_PROJECTS = SHOWCASE_PROJECTS.filter((p) => p.visibility === "featured");
export const HIDDEN_PROJECTS = SHOWCASE_PROJECTS.filter((p) => p.visibility === "hidden");

export function getProjectById(id: ShowcaseProjectId): ProjectEntry {
  const found = PROJECTS.find((p) => p.id === id);
  if (!found) {
    throw new Error(`Unknown canonical project ID: ${id}`);
  }
  return found;
}

export function isProjectFeatured(id: ShowcaseProjectId): boolean {
  return getProjectById(id).visibility === "featured";
}

export function getProjectBySlug(slug: string): ProjectEntry | undefined {
  return PROJECTS.find((p) => p.slug === slug || p.id === slug);
}

export function getProjectRoute(id: ShowcaseProjectId): string {
  return getProjectById(id).route;
}

/**
 * Returns the next publicly featured case study in canonical order so hidden
 * case studies never appear in previous/next public discovery sequences.
 */
export function getNextShowcaseProject(currentId: ShowcaseProjectId): ProjectEntry {
  const currentIdx = FEATURED_PROJECTS.findIndex((p) => p.id === currentId);
  if (currentIdx < 0) return FEATURED_PROJECTS[0];
  return FEATURED_PROJECTS[(currentIdx + 1) % FEATURED_PROJECTS.length];
}

export function buildProjectMetadata(
  id: ShowcaseProjectId,
  overrides?: {
    title?: string;
    description?: string;
    openGraphTitle?: string;
    openGraphDescription?: string;
  }
): Metadata {
  const project = getProjectById(id);
  const title = overrides?.title ?? `${project.displayName} — Portfolio | Chandradeep Saxena`;
  const description = overrides?.description ?? project.shortDescription;
  const hasConfiguredOrigin = Boolean(
    process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
      process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() ||
      process.env.VERCEL_URL?.trim()
  );

  return {
    title,
    description,
    ...(project.visibility === "hidden" ? { robots: { index: false, follow: false } } : {}),
    ...(hasConfiguredOrigin ? { alternates: { canonical: project.route } } : {}),
    openGraph: {
      title: overrides?.openGraphTitle ?? `${project.displayName} — ${project.subtitle}`,
      description: overrides?.openGraphDescription ?? description,
      type: "article",
      url: project.route,
      siteName: "Portfolio — Chandradeep Saxena",
      ...(project.coverImage ? { images: [{ url: project.coverImage, alt: `${project.displayName} preview` }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: overrides?.openGraphTitle ?? `${project.displayName} — ${project.subtitle}`,
      description: overrides?.openGraphDescription ?? description,
      ...(project.coverImage ? { images: [project.coverImage] } : {}),
    },
  };
}
