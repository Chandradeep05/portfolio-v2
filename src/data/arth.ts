export interface ArthScreenshotSlot {
  id:
    | "ARTH-IMG-01"
    | "ARTH-IMG-02"
    | "ARTH-IMG-03"
    | "ARTH-IMG-04"
    | "ARTH-IMG-05"
    | "ARTH-IMG-06"
    | "ARTH-IMG-07"
    | "ARTH-IMG-08"
    | "ARTH-IMG-09"
    | "ARTH-IMG-10"
    | "ARTH-IMG-11"
    | "ARTH-IMG-12"
    | "ARTH-IMG-13";
  priority: "P0" | "P1" | "P2";
  title: string;
  routeTarget: string;
  src?: string;
  alt: string;
  caption: string;
  aspectClass: string;
  placeholderSpec: string;
}

export interface QuantStageSpec {
  step: string;
  id: string;
  label: string;
  shortLabel: string;
  purpose: string;
  input: string;
  output: string;
  engineeringDecision: string;
  scopeNote: string;
}

export interface Stage2EvolutionItem {
  id: string;
  title: string;
  summary: string;
}

export interface ProviderCapabilitySpec {
  id: "twelvedata" | "nse" | "finnhub" | "fmp" | "upstox";
  name: string;
  marketScope: string;
  cadenceNote: string;
  capabilities: {
    quote: boolean;
    history: boolean;
    companyInfo: boolean;
    fundamentals: string;
    news: boolean;
    financials: boolean;
  };
  architectureRole: string;
}

export interface RoutingScenarioSpec {
  id: "us_market" | "india_upstox" | "degraded_availability";
  label: string;
  shortTitle: string;
  requestPattern: string;
  selectedRoute: string;
  cacheBehavior: string;
  quotaPath: string;
  outcomeStatus: "CACHED / NORMALIZED" | "CAPABILITY ROUTED" | "GRACEFUL ABSTENTION";
  outcomeSummary: string;
  steps: string[];
}

export interface ArchitectureLayerItem {
  number: string;
  title: string;
  boundary: string;
  technologies: string[];
  responsibility: string;
  constraintNote: string;
}

export interface TrustPrincipleItem {
  id: string;
  category: string;
  title: string;
  mechanism: string;
  designIntent: string;
}

export const ARTH_META = {
  slug: "arth",
  title: "ARTH",
  sanskritNote:
    "Named from the Sanskrit concept of artha—meaning, purpose, and material or financial understanding.",
  headline: "Financial intelligence, engineered to connect the dots.",
  supportingCopy:
    "An independently built cross-market financial workspace uniting multi-provider equity data, walk-forward XGBoost forecasting with SHAP attributions, grounded RAG research, and monitored user workflows.",
  centralQuestion:
    "How do you build a useful financial intelligence platform that combines market data, quantitative forecasting, grounded AI research, and user workflows while operating under constrained infrastructure and maintaining honest system boundaries?",
  statusBadge: "Live Deployment · Multi-Market Architecture",
  ownership: "Solo-built by Chandradeep Saxena",
  liveUrl: "https://arth-five.vercel.app/",
  repoUrl: "https://github.com/Chandradeep05/arth",
  confirmedSettings: [
    "Live frontend deployed at arth-five.vercel.app",
    "Invite-only workspace access enabled in deployment",
    "Indian (Upstox / NSE) & US (TwelveData / Finnhub / FMP) market routing",
    "Primary case study aligned with the verified main branch",
  ],
  stackTags: [
    "Next.js 16",
    "React 19",
    "FastAPI",
    "Supabase PostgreSQL",
    "Upstash Redis",
    "XGBoost + SHAP",
    "ChromaDB (128-dim)",
    "Groq Inference",
    "TradingView Charts",
  ],
} as const;

export const ARTH_SCREENSHOT_SLOTS: Record<ArthScreenshotSlot["id"], ArthScreenshotSlot> = {
  "ARTH-IMG-01": {
    id: "ARTH-IMG-01",
    priority: "P0",
    title: "Executive Market Terminal",
    routeTarget: "/ (Dashboard Terminal)",
    src: "/images/projects/arth/dashboard-live.jpg",
    alt: "ARTH Dashboard Terminal showing Active Feeds via Upstox and Twelve Data, live quote cards for NVDA, META, SBIN.NS, and ICICIBANK.NS, and sector breadth",
    caption:
      "ARTH-IMG-01 · Dashboard Terminal — Active Upstox & Twelve Data feeds, US and Indian benchmark cards, and live sector breadth.",
    aspectClass: "aspect-[1024/487]",
    placeholderSpec: "Dashboard capture active.",
  },
  "ARTH-IMG-02": {
    id: "ARTH-IMG-02",
    priority: "P0",
    title: "Market Workbench & Candlesticks",
    routeTarget: "/markets/[symbol] (META / NASDAQ)",
    src: "/images/projects/arth/markets.png",
    alt: "ARTH Markets workbench rendering META NASDAQ OHLC summary metrics paired with TradingView lightweight-charts candlestick and volume series",
    caption:
      "ARTH-IMG-02 · Markets Workbench — OHLC summary metrics paired with TradingView lightweight-charts candlestick and volume series.",
    aspectClass: "aspect-[1024/575]",
    placeholderSpec: "Markets workbench capture active.",
  },
  "ARTH-IMG-03": {
    id: "ARTH-IMG-03",
    priority: "P0",
    title: "Walk-Forward Forecast & SHAP Attributions",
    routeTarget: "/markets/[symbol] · Prediction Panel",
    src: "/images/projects/arth/forecast-shap.jpg",
    alt: "ARTH XGBoost and SHAP forecast panel displaying +3.16% 5-day outlook, Low Confidence badge, R squared warning, trending market regime, and top SHAP factor bars",
    caption:
      "ARTH-IMG-03 · Walk-Forward Forecast & SHAP — 5-day outlook flagged with LOW CONFIDENCE (R² = -0.7588 warning), market regime, and SHAP factor bars.",
    aspectClass: "aspect-[1024/492]",
    placeholderSpec: "Forecast & SHAP capture active.",
  },
  "ARTH-IMG-04": {
    id: "ARTH-IMG-04",
    priority: "P1",
    title: "Technical Indicators, Sentiment & Risk Analytics",
    routeTarget: "/markets/[symbol] · Analytical Suite",
    src: "/images/projects/arth/indicators.png",
    alt: "ARTH analytical panels showing RSI 14, MACD, Bollinger Band position, VWAP, SMA 20/50, 15-source Market Sentiment, and composite Risk Assessment",
    caption:
      "ARTH-IMG-04 · Analytical Panels — Technical indicators paired with weighted news sentiment and multi-factor volatility/liquidity/health risk evaluation.",
    aspectClass: "aspect-[1024/475]",
    placeholderSpec: "Technical & Risk capture active.",
  },
  "ARTH-IMG-05": {
    id: "ARTH-IMG-05",
    priority: "P0",
    title: "Institutional-Grade AI Research Report",
    routeTarget: "/markets/[symbol] · AI Research Report",
    src: "/images/projects/arth/research-report.jpg",
    alt: "ARTH Institutional-Grade Research Report for NVIDIA Corporation (NVDA) showing Company Overview and Key Financial Metrics table",
    caption:
      "ARTH-IMG-05 · AI Research Report — Institutional-grade NVIDIA (NVDA) teardown with provider freshness stamp and fundamental valuation interpretation.",
    aspectClass: "aspect-[1024/491]",
    placeholderSpec: "AI Research Report capture active.",
  },
  "ARTH-IMG-06": {
    id: "ARTH-IMG-06",
    priority: "P1",
    title: "Conversational Analyst Stream",
    routeTarget: "/assistant · Persistent Sessions",
    src: "/images/projects/arth/assistant-chat.jpg",
    alt: "ARTH Intelligence Assistant conversation answering a live NVDA query with delayed market snapshot, probabilistic interpretation, confidence breakdown, and non-advice disclaimer",
    caption:
      "ARTH-IMG-06 · AI Assistant — Persisted multi-turn equity analysis quoting live NVDA metrics, probabilistic interpretation, and explicit confidence bounds.",
    aspectClass: "aspect-[1024/492]",
    placeholderSpec: "Assistant stream capture active.",
  },
  "ARTH-IMG-07": {
    id: "ARTH-IMG-07",
    priority: "P2",
    title: "Financial Statements (META)",
    routeTarget: "/financials · Income Statement",
    src: "/images/projects/arth/financial-statements.jpg",
    alt: "ARTH Financial Statements view for META displaying multi-year Income Statement lines from 2022 to 2025 alongside YoY percentage deltas",
    caption:
      "ARTH-IMG-07 · Financial Statements — Normalized multi-year META Income Statement comparing revenue, margins, EBITDA, and R&D with YoY deltas.",
    aspectClass: "aspect-[1024/730]",
    placeholderSpec: "Financial statements capture active.",
  },
  "ARTH-IMG-08": {
    id: "ARTH-IMG-08",
    priority: "P1",
    title: "Watchlists & Holdings Tracker",
    routeTarget: "/watchlist · Asset Baskets",
    src: "/images/projects/arth/watchlist.jpg",
    alt: "ARTH Watchlists & Holdings table tracking NVDA, AAPL, NFLX, and TCS.NS with live prices, 24H changes, volumes, risk tiers, and sentiment",
    caption:
      "ARTH-IMG-08 · Watchlists & Holdings — Cross-market US/NSE watchlist tracking NVDA, AAPL, NFLX, and TCS.NS with risk and sentiment tags.",
    aspectClass: "aspect-[1024/427]",
    placeholderSpec: "Watchlist capture active.",
  },
  "ARTH-IMG-09": {
    id: "ARTH-IMG-09",
    priority: "P2",
    title: "System Health & Infrastructure Readiness",
    routeTarget: "/system · Runtime Diagnostics",
    src: "/images/projects/arth/system-health.png",
    alt: "ARTH System Health page displaying System Healthy banner, TimescaleDB latency, Redis Cache latency, Market Data circuit closed status, and Platform Info",
    caption:
      "ARTH-IMG-09 · System Health — Live readiness view reporting database/Redis health, closed market-data circuit status, and production runtime stack.",
    aspectClass: "aspect-[1024/640]",
    placeholderSpec: "System health capture active.",
  },
  "ARTH-IMG-10": {
    id: "ARTH-IMG-10",
    priority: "P1",
    title: "Mobile Terminal Layout (390×844)",
    routeTarget: "/ · Responsive Mobile Viewport",
    src: "/images/projects/arth/mobile-terminal.png",
    alt: "ARTH mobile terminal capture at 390x844 showing drawer navigation trigger, active Upstox and Twelve Data feeds, 2x2 equity grid, and stacked sector performance",
    caption:
      "ARTH-IMG-10 · Mobile Terminal — Live 390×844 capture showing drawer trigger, active feeds, 2×2 equity grid, and sector tiles.",
    aspectClass: "aspect-[390/844]",
    placeholderSpec: "Mobile terminal capture active.",
  },
  "ARTH-IMG-11": {
    id: "ARTH-IMG-11",
    priority: "P1",
    title: "Saved Institutional Research Archive",
    routeTarget: "/saved-research · Report Library",
    src: "/images/projects/arth/saved-research.jpg",
    alt: "ARTH Saved Institutional Research screen showing archived Deep Research — Apple Inc generated by ARTH Research v1",
    caption:
      "ARTH-IMG-11 · Saved Research — Persisted company research archive storing generated teardowns with engine version metadata.",
    aspectClass: "aspect-[1024/470]",
    placeholderSpec: "Saved research capture active.",
  },
  "ARTH-IMG-12": {
    id: "ARTH-IMG-12",
    priority: "P1",
    title: "Financial Health Score Breakdown",
    routeTarget: "/financials · Health Score",
    src: "/images/projects/arth/financial-health.jpg",
    alt: "ARTH Financial Health Score for META scoring 93 out of 100 across Profitability, Solvency, Efficiency, and Growth sub-bars",
    caption:
      "ARTH-IMG-12 · Financial Health Score — Composite 93/100 rating decomposed across Profitability, Solvency, Efficiency, and Growth.",
    aspectClass: "aspect-[1024/613]",
    placeholderSpec: "Financial health score capture active.",
  },
  "ARTH-IMG-13": {
    id: "ARTH-IMG-13",
    priority: "P1",
    title: "Armed Alerts & Notification Stream",
    routeTarget: "/alerts · Event Triggers",
    src: "/images/projects/arth/alerts-stream.jpg",
    alt: "ARTH Alerts page displaying armed and triggered RELIANCE.NS threshold alerts alongside timestamped TSLA and RELIANCE notifications from twelvedata and upstox",
    caption:
      "ARTH-IMG-13 · Alerts & Notification Stream — Armed/triggered RELIANCE.NS rules and cross-provider alert feed from Twelve Data and Upstox.",
    aspectClass: "aspect-[1024/486]",
    placeholderSpec: "Alerts notification capture active.",
  },
};

export const DISCONNECTED_SOURCES = [
  "Market Quotes & Delayed OHLCV",
  "Company Profiles & Share Counts",
  "Technical Momentum Indicators",
  "Income, Balance & Cash Statements",
  "Market News & Recency Scoring",
  "Volatility & Solvency Risk Metrics",
  "User Watchlists, Alerts & Research Memos",
];

export const PROBLEM_CHALLENGES = [
  {
    label: "Vendor Fragmentation",
    detail:
      "US and Indian equities expose incompatible schemas, varying rate limits, and asymmetric data coverage across quotes, statements, and financial news.",
  },
  {
    label: "Strict 512 MB Memory Ceilings",
    detail:
      "Hosting FastAPI, quantitative ML, and vector indexing inside a 512 MB application container leaves little room for heavy neural embedding models or unthrottled training jobs.",
  },
  {
    label: "Statistical Discipline in ML",
    detail:
      "Financial return modeling must respect chronological order to avoid lookahead bias, while treating low or negative out-of-sample explanatory power as low confidence rather than certainty.",
  },
  {
    label: "Coordinating Async User State",
    detail:
      "Long-running streaming synthesis must coexist with authenticated persistence, watchlists, alert scheduling, and fair multi-layer rate governance.",
  },
];

export const QUANT_PIPELINE_MAIN: QuantStageSpec[] = [
  {
    step: "01",
    id: "ohlcv",
    label: "Market OHLCV Data",
    shortLabel: "OHLCV Data",
    purpose: "Acquire ~2 years of daily Open, High, Low, Close, and Volume history for the target ticker.",
    input: "Market ticker across US or Indian exchanges (e.g., AAPL, RELIANCE.NS)",
    output: "Structured daily OHLCV history returned via the multi-provider orchestration layer",
    engineeringDecision:
      "Routes lookups through cached market adapters before quantitative training to protect upstream API budgets and reduce latency.",
    scopeNote: "Operates on daily historical candles and delayed quotes rather than continuous tick streams.",
  },
  {
    step: "02",
    id: "normalization",
    label: "Data Normalization",
    shortLabel: "Normalize",
    purpose: "Align heterogeneous provider column names, share-count metadata, and time-series ordering prior to indicator computation.",
    input: "Provider-specific OHLCV and fundamental ratio snapshots",
    output: "Harmonized price history enriched with auditable Indian equity share records",
    engineeringDecision:
      "Maintains explicit filing-backed share records for major Indian equities (such as post-bonus allotments) instead of relying solely on inconsistent third-party float metadata.",
    scopeNote: "Focused on daily close continuity and equity share accuracy on the main product baseline.",
  },
  {
    step: "03",
    id: "indicators",
    label: "Technical Indicator Generation",
    shortLabel: "Indicators",
    purpose: "Compute deterministic trend, momentum, volatility, and volume-weighted series directly in Python.",
    input: "Normalized OHLCV time series",
    output: "RSI (14), MACD / Signal / Histogram, Bollinger %B/Width, VWAP, SMA 20/50, and ATR",
    engineeringDecision:
      "Implemented natively in pandas and NumPy to avoid heavy native binary dependencies and keep container builds fast and portable.",
    scopeNote: "Technical indicators summarize past price and volume action cleanly but remain backward-looking descriptors.",
  },
  {
    step: "04",
    id: "features",
    label: "Feature Engineering",
    shortLabel: "Features",
    purpose: "Transform price returns, technicals, volume ratios, fundamentals, sentiment, and index movement into supervised training vectors.",
    input: "Combined market, fundamental, and sentiment signals over the lookback window",
    output: "Aligned feature matrix paired with 5-day forward return targets",
    engineeringDecision:
      "Preserves missing valuation multiples (such as P/E and P/B) natively so XGBoost handles sparse fundamentals structurally without distorting valuation ratios.",
    scopeNote: "Combines multi-domain features deterministically without fabricating market consensus data.",
  },
  {
    step: "05",
    id: "forecast",
    label: "Walk-Forward XGBoost Forecasting",
    shortLabel: "XGBoost + Purge",
    purpose: "Generate a bounded 5-day forward return estimate using time-ordered training and validation splits.",
    input: "Chronological 80/20 split separated by a 5-bar purge gap between train and validation windows",
    output: "5-day directional estimate, out-of-sample R² and MAE, confidence band, and market regime classification",
    engineeringDecision:
      "Runs single-threaded histogram trees under per-symbol concurrency locks with explicit memory cleanup and forces confidence to 'low' whenever validation R² <= 0.",
    scopeNote: "Explicitly framed as statistical context rather than a trading guarantee or financial advice.",
  },
  {
    step: "06",
    id: "shap",
    label: "SHAP Feature Attribution",
    shortLabel: "SHAP Explain",
    purpose: "Decompose each model prediction into ranked per-feature positive and negative drivers.",
    input: "Fitted XGBoost regressor and aligned feature vector",
    output: "Human-readable TreeExplainer attributions surfaced alongside confidence metrics",
    engineeringDecision:
      "Decouples numerical attribution cleanly from generative LLM text so explanations reflect the fitted tree's actual inputs rather than post-hoc prose.",
    scopeNote: "Tree attributions explain model sensitivity across inputs and do not imply causal market guarantees.",
  },
  {
    step: "07",
    id: "outcome",
    label: "Prediction Outcome Tracking",
    shortLabel: "Outcomes",
    purpose: "Compare matured 5-day forecasts asynchronously against realized prices using neutral ±0.5% directional bands.",
    input: "Stored prediction snapshot with initial reference price and horizon date",
    output: "Evaluated directional hit-rate metrics aggregated via scheduled background jobs",
    engineeringDecision:
      "Separates asynchronous evaluation cleanly into scheduled background sweeps protected by distributed locks rather than slowing user GET requests.",
    scopeNote: "Currently backed by ephemeral/TTL Redis storage with long-horizon relational ledger persistence planned next.",
  },
];

export const QUANT_STAGE2_EVOLUTION: Stage2EvolutionItem[] = [
  {
    id: "s2-calendar",
    title: "Exchange-Aware Calendars & Canonical Indicators",
    summary:
      "Expands time-series preparation with exchange holiday awareness and gap-resilient Wilder indicator calculations on a subsequent development branch.",
  },
  {
    id: "s2-resolver",
    title: "Corporate-Action Quarantine & Benchmark Cohort",
    summary:
      "Introduces a SHA-256-pinned 50-stock cross-market benchmark universe alongside demerger-window isolation and stricter ticker disambiguation.",
  },
  {
    id: "s2-abstention",
    title: "Stricter Feature Completeness Thresholds",
    summary:
      "Extends warm-up checks and automatic model abstention when live technical series lack sufficient continuous history.",
  },
];

export const RAG_FLOW_STEPS = [
  "01 · Assemble current market snapshot, financial ratios, and recent news for the ticker",
  "02 · Structure and chunk multi-source reference material for focused retrieval",
  "03 · Embed text chunks using a lightweight 128-dimensional deterministic hashing representation",
  "04 · Store per-symbol vectors in in-memory ChromaDB capped at 50 LRU collections",
  "05 · Retrieve high-signal chunks matched to research synthesis sections",
  "06 · Route prompt context to Groq production models with automatic model fallback",
  "07 · Stream structured equity research memos with source citations to the workspace",
];

export const MEMORY_ARCHITECTURE_COMPARISON = {
  transformer: {
    id: "transformer",
    label: "Transformer Embedding Approach (Heavy Runtime Profile)",
    spec: "Dense Neural Model (~80 MB ONNX estimate + runtime spikes)",
    ramProfile: "Requires downloading and retaining model weights inside the application memory space",
    semanticQuality: "Captures nuanced latent synonyms and conversational paraphrasing",
    pros: [
      "Strong semantic generalization across varied phrasing and synonyms",
      "Standard dense vector similarity for broad natural-language search",
    ],
    cons: [
      "~80 MB ONNX footprint and runtime spikes add heavy pressure inside a 512 MB application budget",
      "Increases cold-start download and initialization latency on ephemeral cloud containers",
    ],
  },
  lexical: {
    id: "lexical",
    label: "Compact Lexical Hashing (Active on main)",
    spec: "128-Dim Deterministic Word Hashing + 50-Collection LRU Eviction",
    ramProfile: "Zero external model download; tiny NumPy vector footprint with bounded collection retention",
    semanticQuality: "Fast exact-term and financial-entity matching suited to ticker and ratio retrieval",
    pros: [
      "Runs reliably inside a 512 MB container ceiling with zero cold-start weight downloads",
      "Bounded 50-collection LRU cache prevents unbounded memory growth across sessions",
      "Pairs naturally with ticker symbols, accounting metrics, and named financial entities",
    ],
    cons: [
      "Trades dense semantic synonym matching for lightweight deterministic token overlap",
      "Best paired with well-structured financial documents rather than ambiguous conversational prose",
    ],
  },
};

export const PROVIDER_CAPABILITIES: ProviderCapabilitySpec[] = [
  {
    id: "twelvedata",
    name: "TwelveData",
    marketScope: "US & Global Equities",
    cadenceNote: "Rate-governed US quote & OHLCV tier",
    capabilities: {
      quote: true,
      history: true,
      companyInfo: true,
      fundamentals: "Partial",
      news: false,
      financials: false,
    },
    architectureRole:
      "Primary US market quote and historical OHLCV route protected by sliding-window rate governance.",
  },
  {
    id: "upstox",
    name: "Upstox (India Market Adapter)",
    marketScope: "India NSE / BSE (ISIN Instrument Master)",
    cadenceNote: "Enabled in production deployment for Indian feeds",
    capabilities: {
      quote: true,
      history: true,
      companyInfo: true,
      fundamentals: "Full (ISIN)",
      news: true,
      financials: true,
    },
    architectureRole:
      "Serves Indian market quotes, historical candles, ISIN-mapped fundamentals, financial statements, and regional stock news.",
  },
  {
    id: "nse",
    name: "NSE Direct Adapter",
    marketScope: "Indian Indices & Equities Fallback",
    cadenceNote: "Protected by 3-state circuit breaker",
    capabilities: {
      quote: true,
      history: true,
      companyInfo: true,
      fundamentals: "Core",
      news: false,
      financials: false,
    },
    architectureRole:
      "Provides secondary Indian quote and company metadata access governed by an automatic circuit breaker and filing-backed share records.",
  },
  {
    id: "finnhub",
    name: "Finnhub",
    marketScope: "US News, Profiles & Fundamentals",
    cadenceNote: "Rate-governed US profile & news feed",
    capabilities: {
      quote: true,
      history: false,
      companyInfo: true,
      fundamentals: "Core",
      news: true,
      financials: false,
    },
    architectureRole:
      "Supplies US company profiles and financial headlines consumed by sentiment scoring and research indexing.",
  },
  {
    id: "fmp",
    name: "Financial Modeling Prep (FMP)",
    marketScope: "US Financial Statements & Ratios",
    cadenceNote: "Strict daily-budgeted statement tier",
    capabilities: {
      quote: false,
      history: false,
      companyInfo: false,
      fundamentals: "Core",
      news: false,
      financials: true,
    },
    architectureRole:
      "Provides normalized US income statements, balance sheets, and cash flows preserved aggressively via Redis caching.",
  },
];

export const ROUTING_SCENARIOS: RoutingScenarioSpec[] = [
  {
    id: "us_market",
    label: "Scenario A — US Market",
    shortTitle: "Scenario A · US Market Route",
    requestPattern: "Market Quote, OHLCV History & Statements (e.g., AAPL)",
    selectedRoute: "TwelveData (OHLCV / Quote) + Finnhub (News) + FMP (Statements)",
    cacheBehavior: "Checks tiered Redis TTL cache before initiating any upstream provider request.",
    quotaPath: "Verifies provider availability against per-minute and daily sliding budgets before dispatch.",
    outcomeStatus: "CACHED / NORMALIZED",
    outcomeSummary:
      "Capability-matched US market, news, and statement payloads normalize into a unified analytical response.",
    steps: [
      "1. Request enters the orchestration layer targeting a US equity symbol.",
      "2. Cache layer serves warm historical or statement snapshots immediately when valid.",
      "3. On cache miss, capability routing assigns TwelveData for OHLCV, FMP for statements, and Finnhub for news.",
      "4. Quota governance reserves capacity safely and normalizes provider schemas into one contract.",
    ],
  },
  {
    id: "india_upstox",
    label: "Scenario B — Indian Market with Upstox",
    shortTitle: "Scenario B · India + Upstox",
    requestPattern: "Indian Market Candles, Fundamentals & News (e.g., RELIANCE.NS)",
    selectedRoute: "Upstox (Market Quotes/Candles + ISIN Fundamentals & News) with NSE Fallback",
    cacheBehavior: "Maps NSE/BSE equity symbols cleanly to canonical instrument identifiers.",
    quotaPath: "Accounts usage against Indian provider limits prior to adapter execution.",
    outcomeStatus: "CAPABILITY ROUTED",
    outcomeSummary:
      "Upstox bridges Indian prices, financial statements, and news while secondary feeds preserve quote resilience.",
    steps: [
      "1. Request resolves Indian exchange suffix and canonical equity instrument identifier.",
      "2. Active Upstox integration handles quotes, historical candles, ISIN fundamentals, and local news.",
      "3. If a capability is throttled or unavailable, secondary market routing degrades gracefully.",
      "4. Standardized availability statuses accompany returned metrics so coverage gaps remain transparent.",
    ],
  },
  {
    id: "degraded_availability",
    label: "Scenario C — Quota & Availability Protection",
    shortTitle: "Scenario C · Fail-Closed Protection",
    requestPattern: "Upstream Quota Exhaustion or Coordination Layer Interruption",
    selectedRoute: "Graceful Abstention · Preserve Cached Reads & Protect Upstream Accounts",
    cacheBehavior: "Continues serving valid cached analytics while gating new uncounted outbound refreshes.",
    quotaPath: "Production quota governance avoids blind bursts when distributed coordination is interrupted.",
    outcomeStatus: "GRACEFUL ABSTENTION",
    outcomeSummary:
      "Out-of-budget or uncoordinated refreshes fail cleanly with explicit status feedback rather than burning upstream provider quotas.",
    steps: [
      "1. Analytical module requests fresh data after a local cache miss.",
      "2. Quota coordinator detects an exhausted vendor window or unavailable coordination store.",
      "3. Orchestrator declines to launch unthrottled upstream bursts to protect provider keys.",
      "4. UI receives a clear availability status instead of hanging or displaying fabricated numbers.",
    ],
  },
];

export const ARCHITECTURE_LAYERS: ArchitectureLayerItem[] = [
  {
    number: "01",
    title: "Client & Presentation Layer",
    boundary: "Next.js 16 + React 19 + Tailwind CSS v4",
    technologies: ["TradingView Charts", "Recharts", "HTTP Polling", "SSE Streaming Views"],
    responsibility:
      "Delivers the Dashboard, Markets Workbench, Research Memo workspace, Watchlists, Alerts, Assistant, and onboarding flows cleanly across desktop and mobile.",
    constraintNote: "Designed for reliable HTTP/SSE responsiveness without persistent WebSocket overhead.",
  },
  {
    number: "02",
    title: "API & Access Governance Layer",
    boundary: "FastAPI Service Surface (74 HTTP Routes)",
    technologies: ["CORS Policy", "Rate Limiting", "JWT Verification", "Streaming Fast-Paths"],
    responsibility:
      "Validates workspace sessions, enforces invite-gated role access and per-user usage budgets, and decouples long SSE streams from database pool bottlenecks.",
    constraintNote: "Keeps streaming inference responsive without starving relational connection pools.",
  },
  {
    number: "03",
    title: "Market-Data Orchestration",
    boundary: "Capability Router + Adapters",
    technologies: ["TwelveData", "Upstox", "NSE Adapter", "Finnhub", "FMP", "Circuit Breaker"],
    responsibility:
      "Normalizes multi-vendor quote, OHLCV, statement, and news requests behind tiered caching, rolling quotas, and explicit availability states.",
    constraintNote: "Respects differing market coverage across US and Indian adapters cleanly.",
  },
  {
    number: "04",
    title: "Quantitative & AI Intelligence",
    boundary: "Decoupled ML & RAG Engines",
    technologies: ["XGBoost (hist)", "SHAP TreeExplainer", "ChromaDB (128-dim LRU)", "Groq LLM Tiers"],
    responsibility:
      "Separates quantitative return modeling and weighted keyword sentiment from retrieval-grounded Groq research synthesis.",
    constraintNote: "Built explicitly to operate predictably inside a 512 MB application memory envelope.",
  },
  {
    number: "05",
    title: "Persistence & Quota Cache",
    boundary: "Supabase PostgreSQL + Upstash Redis",
    technologies: ["asyncpg Connection Pool", "Row-Level Security", "Distributed Cache & Quotas"],
    responsibility:
      "Persists user workspaces, watchlists, saved research, alerts, and chat history in PostgreSQL while coordinating caches and budgets in Redis.",
    constraintNote: "Tuned for transaction connection pooling across stateless backend instances.",
  },
  {
    number: "06",
    title: "External Feeds & Scheduled Jobs",
    boundary: "Out-of-Band Workers via GitHub Actions",
    technologies: ["Scheduled Alert Evaluation", "Prediction Grading", "Pre-Warmup Workflows"],
    responsibility:
      "Offloads periodic cold-start keepalives, price-threshold alert checks, and 6-hourly weekday forecast evaluations outside user request paths.",
    constraintNote: "Avoids maintaining always-on background worker dynos on free-tier budgets.",
  },
];

export const INFRASTRUCTURE_TRADEOFFS = [
  {
    decision: "128-Dim Lexical Hashing + 50-Collection LRU",
    constraint: "Surviving a 512 MB RAM budget vs. ~80 MB (est.) transformer model footprints",
    tradeoff: "Favors zero model-download startup and bounded memory over dense semantic paraphrase matching.",
  },
  {
    decision: "Pool Isolation Between SSE Streams & Relational CRUD",
    constraint: "Preventing long research streams from tying up database connections",
    tradeoff: "Keeps stateless market and AI streams fast while isolating transactional workspace writes.",
  },
  {
    decision: "Single-Threaded Histogram XGBoost + Explicit GC",
    constraint: "Preventing parallel CPU/memory spikes when fitting models on demand",
    tradeoff: "Serializes concurrent fits per ticker and trades maximum training throughput for container stability.",
  },
  {
    decision: "Stateless GitHub Actions Scheduling + HTTP Polling",
    constraint: "Operating background alerts and forecast evaluations without dedicated worker dynos",
    tradeoff: "Provides reliable periodic evaluation rather than continuous sub-second WebSocket push updates.",
  },
];

export const TRUST_PRINCIPLES: TrustPrincipleItem[] = [
  {
    id: "auth",
    category: "Identity",
    title: "Authentication & Session Verification",
    mechanism:
      "Uses Supabase authentication and verified session tokens to separate public market browsing from persistent personal workspaces and compute-intensive AI routes.",
    designIntent: "Ensures identity is established before attributing saved research, watchlists, or alerts.",
  },
  {
    id: "authz",
    category: "Access Governance",
    title: "Invite-Controlled Onboarding & Role Separation",
    mechanism:
      "Deployment uses invite-gated onboarding alongside distinct user and administrative roles paired with database row-level isolation across personal tables.",
    designIntent: "Keeps beta capacity bounded and isolates user-owned resources cleanly.",
  },
  {
    id: "quotas",
    category: "Usage Governance",
    title: "Multi-Layer API & AI Quota Protection",
    mechanism:
      "Separates edge rate moderation, per-user AI research/forecasting budgets, and upstream financial data provider quotas.",
    designIntent: "Prevents both burst exhaustion of third-party feeds and runaway compute costs.",
  },
  {
    id: "workflows",
    category: "Persistent Workflows",
    title: "Watchlists, Saved Memos, Alerts & Scheduled Sweeps",
    mechanism:
      "Supports multi-asset watchlists, JSONB research archives, price-threshold alert rules, and scheduled asynchronous notification checks.",
    designIntent: "Connects point-in-time analysis directly to ongoing portfolio monitoring.",
  },
  {
    id: "uncertainty",
    category: "Analytical Honesty",
    title: "Data Availability States & Uncertainty Framing",
    mechanism:
      "Surfaces explicit provider availability statuses and caps forecast confidence when out-of-sample explanatory power (R²) is non-positive.",
    designIntent: "Refuses to hide missing data feeds or low statistical edge behind artificial certainty.",
  },
];

export const ARTH_SCOPE_AND_DIRECTION = {
  summary:
    "ARTH is an evolving financial intelligence platform bringing together market data, quantitative analysis, forecasting, and AI-assisted research across US and Indian markets inside a disciplined free-tier architecture.",
  currentScope: [
    "Publicly browsable market dashboards and candlestick/indicator workbenches backed by HTTP polling and Redis caching.",
    "Invite-gated workspace capabilities covering walk-forward XGBoost forecasts with SHAP attributions, citation-grounded Groq/Chroma research memos, watchlists, saved reports, and scheduled alerts.",
    "Decoupled market-data adapters across TwelveData, Finnhub, FMP, NSE, and production-enabled Upstox feeds.",
  ],
  futureDirection: [
    "Broader analytical & fundamental coverage across institutional shareholding and Indian financial filings.",
    "Long-horizon relational forecast accuracy ledgers and richer cross-session outcome analytics.",
    "Deeper provenance links connecting quantitative signals, saved research memos, and event-driven alerting workflows.",
  ],
};
