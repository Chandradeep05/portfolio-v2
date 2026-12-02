import type { JourneyMilestone } from "./types";

/**
 * Exact 8-project chronological progression required for Section 02 (Journey):
 * 1. KBC Quiz Game -> 2. Hospital Staff Management -> 3. ASTRA-OS -> 4. ARTH ->
 * 5. Instant Mechanic LiveOps -> 6. FlyRank Metering & Billing -> 7. InnovaHub -> 8. Anvaya (repo: astra-graph)
 */
export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    order: 1,
    id: "kbc",
    slug: "kbc",
    year: "2024",
    displayName: "KBC Quiz Game",
    title: "KBC Quiz Game",
    eraTag: "Origin · HTTP & Session State",
    engineeringLeap: "First end-to-end web app: external Trivia API ingestion, cookie sessions, and async lifeline calls.",
    summary:
      "A 120-line Flask web application fetching live trivia from Open Trivia DB with HTML entity decoding, 3 local fallback questions, server-session score tracking, and a 50:50 JSON endpoint invoked via fetch.",
    stackHighlights: ["Python", "Flask", "Jinja2", "OpenTDB API", "Fetch"],
    repositoryName: "KBC-Quiz-game",
    repositoryUrl: "https://github.com/Chandradeep05/KBC-Quiz-game",
    repoUrl: "https://github.com/Chandradeep05/KBC-Quiz-game",
  },
  {
    order: 2,
    id: "hospital",
    slug: "hospital",
    year: "2025",
    displayName: "Hospital Staff Management",
    title: "Hospital Staff Management",
    eraTag: "Relational ORM & RBAC",
    engineeringLeap: "Graduated to 5 normalized SQLAlchemy models, bcrypt auth, role guards, and 30-min slot conflict validation.",
    summary:
      "A 1,080-line Flask administration portal supporting PostgreSQL and SQLite, role-based access control, soft-delete audit flags, dynamic doctor slot availability checks, and UTF-8 BOM CSV exports.",
    stackHighlights: ["Flask", "SQLAlchemy", "PostgreSQL / SQLite", "Bcrypt", "Chart.js"],
    repositoryName: "HOSPITAL",
    repositoryUrl: "https://github.com/Chandradeep05/HOSPITAL",
    repoUrl: "https://github.com/Chandradeep05/HOSPITAL",
  },
  {
    order: 3,
    id: "astra-os",
    slug: "astra-os",
    year: "2026",
    displayName: "ASTRA-OS",
    title: "ASTRA-OS",
    eraTag: "Local-First Agentic Runtime",
    engineeringLeap: "Built an OTPAR cognitive loop, 6-class zero-latency query classifier, and RestrictedPython approval gates.",
    summary:
      "A local-first AI runtime combining a FastAPI cognitive backend (Ollama prompt-embedded JSON tool calling, ChromaDB vector memory, watchdog/APScheduler automation) with a Next.js 16 cockpit verified across 113 tests.",
    stackHighlights: ["FastAPI", "Ollama", "ChromaDB", "RestrictedPython", "Next.js 16"],
    repositoryName: "astra-os",
    repositoryUrl: "https://github.com/Chandradeep05/astra-os",
    repoUrl: "https://github.com/Chandradeep05/astra-os",
    caseStudyId: "astra-os",
  },
  {
    order: 4,
    id: "arth",
    slug: "arth",
    year: "2026",
    displayName: "ARTH",
    title: "ARTH",
    eraTag: "Quant ML & Distributed Defense",
    engineeringLeap: "Engineered atomic Redis Lua quotas, NSE 3-state circuit breakers, and walk-forward XGBoost + SHAP.",
    summary:
      "Cross-market US & Indian equity intelligence platform reconciling 5 market providers, 5-day XGBoost forecasting with a 5-bar purge gap, sector-aware risk scoring, and memory-bounded 128-dim RAG indexing.",
    stackHighlights: ["FastAPI", "Redis Lua", "XGBoost + SHAP", "Supabase", "Next.js 16"],
    repositoryName: "arth",
    repositoryUrl: "https://github.com/Chandradeep05/arth",
    repoUrl: "https://github.com/Chandradeep05/arth",
    caseStudyId: "arth",
  },
  {
    order: 5,
    id: "instant-mechanic",
    slug: "instant-mechanic",
    year: "Sep 2026",
    displayName: "Instant Mechanic LiveOps",
    title: "Instant Mechanic LiveOps",
    eraTag: "Transactional Concurrency",
    engineeringLeap: "Enforced DB-level PostgreSQL CheckConstraints, select_for_update row locking, and post-commit WebSockets.",
    summary:
      "Real-time dispatch cockpit in Django REST Framework + Channels preventing race-condition double assignments inside atomic transactions while surfacing 4-tier SLA alerts over live WebSockets.",
    stackHighlights: ["Django / DRF", "Channels", "PostgreSQL 15", "React 18", "TypeScript"],
    repositoryName: "instant-mechanic-assignment",
    repositoryUrl: "https://github.com/Chandradeep05/instant-mechanic-assignment",
    repoUrl: "https://github.com/Chandradeep05/instant-mechanic-assignment",
    caseStudyId: "instant-mechanic",
  },
  {
    order: 6,
    id: "flyrank",
    slug: "flyrank",
    year: "Jul – Sep 2026",
    displayName: "FlyRank Metering & Billing",
    title: "FlyRank Metering & Billing",
    eraTag: "Financial Metering & Idempotency",
    engineeringLeap: "Implemented SHA-256 request idempotency, integer-microdollar math, Stripe webhook dedup, and drift audits.",
    summary:
      "Mentor-accepted SaaS usage metering and billing engine built with FastAPI, SQLAlchemy, and Stripe—verified by 43 automated tests including parallel quota-boundary bursts.",
    stackHighlights: ["FastAPI", "PostgreSQL", "Alembic", "Stripe Webhooks", "Pytest (43/43)"],
    repositoryName: "flyrank-capstone-metering-billing",
    repositoryUrl: "https://github.com/Chandradeep05/flyrank-capstone-metering-billing",
    repoUrl: "https://github.com/Chandradeep05/flyrank-capstone-metering-billing",
    caseStudyId: "flyrank",
  },
  {
    order: 7,
    id: "innovahub",
    slug: "innovahub",
    year: "2026",
    displayName: "InnovaHub",
    title: "InnovaHub",
    eraTag: "Community Portal & DocEngine",
    engineeringLeap: "Shipped a coordinate-mapped pdf-lib certificate generator + Brevo exponential-backoff campaign engine.",
    summary:
      "Full-stack campus innovation portal featuring event registrations, idea pitching, lookup rate limiting, and a 1,200-line Document Engine combining coordinate-mapped pdf-lib rendering with Brevo campaign delivery.",
    stackHighlights: ["Node.js", "Express 5", "pdf-lib", "Brevo API", "React 19"],
    repositoryName: "InnovaHub",
    repositoryUrl: "https://github.com/Chandradeep05/InnovaHub",
    repoUrl: "https://github.com/Chandradeep05/InnovaHub",
    caseStudyId: "innovahub",
  },
  {
    order: 8,
    id: "anvaya",
    slug: "anvaya",
    year: "2026",
    displayName: "Anvaya",
    title: "Anvaya",
    eraTag: "Graph Lineage & Trust Contracts",
    engineeringLeap: "Paired FalkorDB multi-hop Cypher traversals with a deterministic verifier that rejects ungrounded LLM claims.",
    summary:
      "Engineering knowledge graph ingesting Git commit lineage into FalkorDB to answer blast-radius and reviewer queries with strict evidence ID verification and persistent constraint memory.",
    stackHighlights: ["FastAPI", "FalkorDB", "Cypher", "Cytoscape.js", "Pytest"],
    repositoryName: "astra-graph",
    repositoryUrl: "https://github.com/Chandradeep05/astra-graph",
    repoUrl: "https://github.com/Chandradeep05/astra-graph",
    caseStudyId: "anvaya",
  },
];

export interface StackLayer {
  category: string;
  items: string[];
}

export const TECHNICAL_STACK_LAYERS: StackLayer[] = [
  {
    category: "Backend & Systems",
    items: ["Python", "FastAPI", "Django / DRF", "Django Channels", "Node.js / Express", "SSE & WebSockets"],
  },
  {
    category: "Data, Graphs & AI",
    items: ["PostgreSQL", "Redis (Lua)", "FalkorDB (Cypher)", "ChromaDB", "XGBoost + SHAP", "Ollama"],
  },
  {
    category: "Frontend & Motion",
    items: ["Next.js (App Router)", "React 19", "TypeScript", "Tailwind CSS", "GSAP / Lenis", "TradingView Charts"],
  },
  {
    category: "Reliability & Ops",
    items: ["Alembic", "Docker Compose", "GitHub Actions CI", "Pytest", "Stripe Webhooks", "Vercel / Render"],
  },
];
