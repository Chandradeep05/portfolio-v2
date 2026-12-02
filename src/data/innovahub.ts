export type InnovaHubMediaSlotKey =
  | "IH-EXIST-01"
  | "IH-EXIST-02"
  | "IH-EXIST-03"
  | "IH-IMG-02"
  | "IH-IMG-03"
  | "IH-IMG-04"
  | "IH-IMG-05"
  | "IH-IMG-06"
  | "IH-IMG-07";

export interface InnovaHubMediaSlot {
  id: InnovaHubMediaSlotKey;
  title: string;
  routeTarget: string;
  caption: string;
  src?: string;
  alt: string;
  aspectClass: string;
  verifiedAsset: boolean;
  intendedFilename: string;
}

export const INNOVAHUB_MEDIA_SLOTS: Record<InnovaHubMediaSlotKey, InnovaHubMediaSlot> = {
  "IH-EXIST-01": {
    id: "IH-EXIST-01",
    title: "Innovahub(IH) Landing Portal",
    routeTarget: "/ (Public SPA Home)",
    src: "/images/projects/innovahub/home.png",
    caption:
      "IH-EXIST-01 · Verified InnovaHub capture — Three.js interactive WebGL backdrop, Ctrl+K GlobalSearch trigger, and glassmorphic public home view.",
    alt: "InnovaHub landing page featuring dark glassmorphic cards, Three.js WebGL background, and navigation header",
    aspectClass: "aspect-[1024/497]",
    verifiedAsset: true,
    intendedFilename: "home.png",
  },
  "IH-EXIST-02": {
    id: "IH-EXIST-02",
    title: "Mission, Vision & Values View",
    routeTarget: "/about (Community Info)",
    src: "/images/projects/innovahub/about.png",
    caption:
      "IH-EXIST-02 · Verified InnovaHub capture — Community Mission, Vision & Values glassmorphic panels over the geometric Three.js canvas.",
    alt: "InnovaHub About page displaying Mission, Vision, and Values cards over geometric Three.js meshes",
    aspectClass: "aspect-[1024/482]",
    verifiedAsset: true,
    intendedFilename: "about.png",
  },
  "IH-EXIST-03": {
    id: "IH-EXIST-03",
    title: "Innovation Hub Pitch Portal",
    routeTarget: "/innovation-hub (Idea Submissions)",
    src: "/images/projects/innovahub/innovation_hub.png",
    caption:
      "IH-EXIST-03 · Verified InnovaHub capture — Startup/project idea submission UI backed by POST /api/ideas tracking ID generation (pitch_deck_url currently mocked in frontend).",
    alt: "InnovaHub Innovation Hub page displaying startup idea pitch form and navigation tabs",
    aspectClass: "aspect-[1024/490]",
    verifiedAsset: true,
    intendedFilename: "innovation_hub.png",
  },
  "IH-IMG-02": {
    id: "IH-IMG-02",
    title: "DocEngine 5-Step Campaign Builder — Canvas Template Editor",
    routeTarget: "/admin/doc/campaign (Step 2: Template)",
    caption:
      "Reserved capture slot for interactive HTML5 <canvas> merge-field placement (x, y, fontSize, fontFamily, color, alignment) under synthetic seed data.",
    alt: "Reserved screenshot slot for InnovaHub DocEngine canvas coordinate editor",
    aspectClass: "aspect-[16/10]",
    verifiedAsset: false,
    intendedFilename: "innovahub-docengine-canvas.png",
  },
  "IH-IMG-03": {
    id: "IH-IMG-03",
    title: "CSV Normalization & Base64 PDF Preview",
    routeTarget: "/admin/doc/campaign (Steps 3 & 5)",
    caption:
      "Reserved capture slot for snake_case CSV ingestion preview, pre-send validation gate, and pdf-lib base64 preview.",
    alt: "Reserved screenshot slot for InnovaHub CSV normalization and PDF preview modal",
    aspectClass: "aspect-[16/10]",
    verifiedAsset: false,
    intendedFilename: "innovahub-csv-preview.png",
  },
  "IH-IMG-04": {
    id: "IH-IMG-04",
    title: "Campaign Status, Retry Failed & Streaming ZIP View",
    routeTarget: "/admin/doc/status/:id",
    caption:
      "Reserved capture slot for recipient-level doc_email_logs inspection, /retry-failed trigger, and /download-zip streaming export.",
    alt: "Reserved screenshot slot for InnovaHub DocEngine campaign status view",
    aspectClass: "aspect-[16/10]",
    verifiedAsset: false,
    intendedFilename: "innovahub-campaign-status.png",
  },
  "IH-IMG-05": {
    id: "IH-IMG-05",
    title: "Admin Dashboard & 4-Table Live Stats",
    routeTarget: "/admin/dashboard",
    caption:
      "Reserved capture slot for parallel Supabase counts (events, innovation_ideas, event_registrations, queries) and chronological recent-events feed.",
    alt: "Reserved screenshot slot for InnovaHub Admin Dashboard live stats",
    aspectClass: "aspect-[16/10]",
    verifiedAsset: false,
    intendedFilename: "innovahub-admin-stats.png",
  },
  "IH-IMG-06": {
    id: "IH-IMG-06",
    title: "Members Directory & My Journey Lookup",
    routeTarget: "/members + /my-journey",
    caption:
      "Reserved capture slot for client-side role-category mapping (Core Council / Faculty / Student Member) and rate-limited email lookup.",
    alt: "Reserved screenshot slot for InnovaHub Members Directory and My Journey lookup",
    aspectClass: "aspect-[16/10]",
    verifiedAsset: false,
    intendedFilename: "innovahub-members-journey.png",
  },
  "IH-IMG-07": {
    id: "IH-IMG-07",
    title: "Responsive Mobile Navigation & Stacked Cards (390×844)",
    routeTarget: "/ & /events (Mobile Viewport)",
    caption:
      "Reserved capture slot for mobile viewport responsive navbar drawer and stacked community cards.",
    alt: "Reserved screenshot slot for InnovaHub 390x844 mobile viewport",
    aspectClass: "aspect-[16/10]",
    verifiedAsset: false,
    intendedFilename: "innovahub-mobile.png",
  },
};

export const INNOVAHUB_META = {
  eyebrow: "SOLO FULL-STACK PLATFORM · DOCENGINE",
  title: "InnovaHub",
  subtitle: "Community Portal & Automated PDF Certificate Pipeline",
  oneLiner:
    "Solo-built Express 5, React 19, Three.js, and Supabase web platform pairing a glassmorphic community portal with DocEngine—a coordinate-mapped pdf-lib renderer, streaming archiver ZIP exporter, and Brevo REST bulk delivery engine.",
  heroThesis:
    "InnovaHub (Innovahub(IH)) replaces disconnected spreadsheets and brittle free-tier SMTP scripts with a 19-table Supabase schema, versioned JSON certificate layouts, p-limit(5) async dispatch with 10-minute stale-lock recovery, and NAT-safe rate limiting.",
  repoUrl: "https://github.com/Chandradeep05/InnovaHub",
  liveFrontendUrl: "https://iic-website-amber.vercel.app/",
  commitBaseline: "master @ 31190c0 · 18/18 solo commits (2026-03-27 → 2026-07-11)",
  stack: [
    "Node.js (CommonJS)",
    "Express 5.2.1",
    "React 19.2.4",
    "React Router 7",
    "Three.js 0.183.2",
    "Vite 8.0.1",
    "Supabase PostgreSQL",
    "pdf-lib + fontkit",
    "csv-parse",
    "archiver",
    "p-limit",
    "Brevo API v3",
  ],
  heroMetrics: [
    {
      label: "Solo Ownership",
      value: "18 / 18",
      note: "18 commits, 94 tracked files & 11,795 LOC by Chandradeep Saxena",
    },
    {
      label: "PostgreSQL Schema",
      value: "19 Tables",
      note: "12 core community tables + 7 indexed DocEngine campaign tables",
    },
    {
      label: "Bulk Concurrency",
      value: "p-limit(5)",
      note: "15-recipient batches, setImmediate yields & 10-min stale-lock recovery",
    },
    {
      label: "HTTP Mail Delivery",
      value: "1s → 2s → 4s",
      note: "Brevo REST v3 over IPv4 HTTPS avoiding blocked PaaS SMTP ports",
    },
  ],
};

export const INNOVAHUB_PROBLEMS = [
  {
    id: "manual-certificates",
    title: "1. Fragile Manual Certificate Editing",
    naiveFailure:
      "Student organizations gather attendee lists with inconsistent CSV headers (Roll No., Email Address, E-Mail) and manually edit Canva/Figma certificates or maintain one-off positioning scripts per event.",
    solution:
      "DocEngine stores reusable versioned layout_json schemas (doc_templates → doc_template_versions), normalizes CSV headers to snake_case with priority email resolution, maps HTML5 canvas top-left coordinates to pdf-lib bottom-left origin, and exports ZIP archives in memory.",
  },
  {
    id: "paas-smtp-locks",
    title: "2. Free-Tier SMTP Blocks & Stuck Campaign Locks",
    naiveFailure:
      "Standard Nodemailer SMTP stalls on free-tier PaaS hosts blocking port 465 or failing IPv6 resolution, while a container restart mid-campaign leaves the DB status permanently stranded in 'sending'.",
    solution:
      "InnovaHub enforces IPv4-first DNS resolution (dns.setDefaultResultOrder('ipv4first')), dispatches base64 PDFs via Brevo HTTPS API v3 with 3-step backoff (1s → 2s → 4s), logs per-recipient status in doc_email_logs, and unlocks stranded jobs via 10-minute recoverStaleLock().",
  },
  {
    id: "public-lookup-abuse",
    title: "3. Roster Scraping vs. Shared Campus NATs",
    naiveFailure:
      "Exposing participant journey lookups risks email enumeration, while blanket strict IP throttling locks out dozens of students browsing the directory behind a single hostel or campus Wi-Fi NAT.",
    solution:
      "lookupRateLimiter (60 req / 15 min / IP) applies conditionally only when ?email= is queried on /api/registrations and /api/members, keeping general directory browsing unthrottled.",
  },
];

export const SCHEMA_GROUPS = [
  {
    group: "Core Community Schema (backend/supabase_schema.sql · 12 Tables)",
    accent: "mint" as const,
    tables: [
      { name: "admins", role: "bcrypt credential hashes for HS256 30-min JWT admin auth" },
      { name: "events & event_registrations", role: "Public events & cascading student registrations" },
      { name: "innovation_ideas", role: "UNIQUE(tracking_id) ID-XXXXX project pitch records" },
      { name: "members & join_applications", role: "UNIQUE(email), is_faculty & is_active roster filtering" },
      { name: "queries, notices, photos, reports", role: "UNIQUE(query_id) Q-XXXX contact tickets & media/PDF links" },
      { name: "resources & site_settings", role: "Learning links and single-row CHECK (id = 1) configuration" },
    ],
  },
  {
    group: "DocEngine Campaign & Versioning Schema (backend/migrations/doc_engine.sql · 7 Tables + 7 Indexes)",
    accent: "gold" as const,
    tables: [
      { name: "doc_workspaces → doc_projects", role: "Multi-event document organization hierarchy" },
      { name: "doc_templates → doc_template_versions", role: "Immutable versions (UNIQUE(template_id, version)) with layout_json JSONB + base_image_url" },
      { name: "doc_campaigns", role: "Tracks draft/sending/completed state, subject & counters" },
      { name: "doc_recipients", role: "Parsed CSV row payload, {PREFIX}{YEAR}-{SEQ} doc ID, sent_at & status" },
      { name: "doc_email_logs", role: "Auditable per-recipient dispatch / retry / HTTP error trace" },
    ],
  },
];

export const CSV_EXAMPLES = [
  {
    id: "standard",
    label: "Multiple Email Headers",
    rawColumns: ["Full Name", "Roll No.", "Email Address", "E-Mail", "Backup Email"],
    normalizedKeys: ["full_name", "roll_no", "email_address", "e_mail", "backup_email"],
    selectedEmailColumn: "email_address",
    ruleApplied: "Priority pass #2 matches exact 'email_address' ahead of 'e_mail' and generic substring 'email'.",
    generatedIds: ["IH2026-001", "IH2026-002", "IH2026-003"],
  },
  {
    id: "exact-email",
    label: "Exact Email Column Present",
    rawColumns: ["Participant Name", "Contact Mail", "Email", "Department"],
    normalizedKeys: ["participant_name", "contact_mail", "email", "department"],
    selectedEmailColumn: "email",
    ruleApplied: "Priority pass #1 locks exact 'email' before inspecting substring matches.",
    generatedIds: ["XENO2026-001", "XENO2026-002", "XENO2026-003"],
  },
];

export const DISPATCH_PIPELINE_STEPS = [
  {
    step: "01",
    phase: "Validate & Stage",
    endpoint: "POST /api/doc/campaigns/:id/validate",
    detail:
      "Confirms template version assignment, email subject, Brevo API key readiness, non-empty recipient list, email format validity, duplicate check, and required merge fields before starting.",
  },
  {
    step: "02",
    phase: "Stale-Lock Inspection",
    endpoint: "recoverStaleLock(campaignId)",
    detail:
      "Rejects active duplicate sends with HTTP 409—except if status === 'sending' and latest doc_recipients.sent_at (or created_at) exceeds 10 minutes with zero progress, recovering it safely to 'failed'.",
  },
  {
    step: "03",
    phase: "Fetch Image Once + Batched Worker",
    endpoint: "p-limit(5) · batches of 15 · setImmediate()",
    detail:
      "Fetches template background image once in memory, processes pending recipients in batches of 15 under p-limit(5) concurrency, updates DB counts per batch, and yields via setImmediate().",
  },
  {
    step: "04",
    phase: "Brevo HTTPS v3 + Exponential Backoff",
    endpoint: "POST api.brevo.com/v3/smtp/email",
    detail:
      "Calls Brevo HTTP v3 with base64 PDF attachment over IPv4 DNS priority, retrying up to 3x (1s → 2s → 4s) on HTTP 429, 5xx, or transient network errors, logging to doc_email_logs.",
  },
  {
    step: "05",
    phase: "Selective Retry or Streaming ZIP",
    endpoint: "POST /retry-failed · GET /download-zip",
    detail:
      "Re-queues strictly 'failed' recipients back to 'pending' without re-sending succeeded emails, or streams rendered PDFs directly through archiver('zip', { level: 5 }) with zero server temp files.",
  },
];

export const INNOVAHUB_DECISIONS = [
  {
    number: "01",
    title: "Coordinate-Mapped pdf-lib Rendering vs. Headless Chromium",
    problem:
      "HTML5 <canvas> previewing uses a top-left (x, y) origin while PDF specifications use bottom-left; running Chromium/Puppeteer consumes heavy RAM on free-tier containers.",
    approach:
      "Engineered renderEngine.js in pdf-lib with magic-byte PNG/JPEG embedding, 8 StandardFonts caching, font.widthOfTextAtSize() alignment (left/center/right), and y = height - field.y mapping (commit 7a609ce).",
    tradeoff:
      "Restricts built-in fonts to PDF StandardFonts unless TTF buffers are loaded through @pdf-lib/fontkit.",
    evidence: "backend/engine/renderEngine.js:84-172 · commit 7a609ce",
  },
  {
    number: "02",
    title: "Brevo HTTPS API v3 + IPv4 DNS Priority vs. SMTP Relay",
    problem:
      "SMTP connections stalled or failed on Render due to blocked port 465 (0aeb810) and IPv6 routing failures (c554bde).",
    approach:
      "Called dns.setDefaultResultOrder('ipv4first') in backend/index.js:2 and migrated from Nodemailer/Resend to Brevo HTTP API v3 (bd119ba) with base64 PDFs and 1s → 2s → 4s backoff.",
    tradeoff:
      "Couples mail dispatch to Brevo's HTTP payload contract and daily free-tier limits rather than generic SMTP.",
    evidence: "backend/index.js:1-2 · backend/engine/emailProvider.js:42-160 · commit bd119ba",
  },
  {
    number: "03",
    title: "Recipient-Level 10-Min Stale-Lock Recovery vs. Queue Worker",
    problem:
      "A process crash during background bulk dispatch leaves a campaign locked in 'sending', while a naive campaign-wide wall timeout aborts large legitimate runs.",
    approach:
      "recoverStaleLock() inspects the latest doc_recipients.sent_at progress timestamp and unlocks only after 10 minutes of zero forward progress (b483b44).",
    tradeoff:
      "Avoids operating separate Redis/BullMQ infrastructure at the cost of single-instance Supabase polling.",
    evidence: "backend/routes/docEngine.js:16-59, 740-1117 · commit b483b44",
  },
  {
    number: "04",
    title: "NAT-Safe Conditional Lookup Rate Limiting",
    problem:
      "Public My Journey email lookups need anti-enumeration throttling without blocking campus NAT users browsing the public member directory.",
    approach:
      "Applied lookupRateLimiter (60 req / 15 min / IP) strictly when ?email= is passed to /api/registrations or /api/members, keeping directory reads open.",
    tradeoff:
      "In-memory Map counters reset across container restarts rather than sharing distributed Redis state.",
    evidence: "backend/middleware/rateLimiter.js:1-38 · backend/routes/members.js:10-27",
  },
];

export const VERIFICATION_AND_GAPS = {
  verified: [
    "All 18/18 commits on Chandradeep05/InnovaHub (master @ 31190c0, 94 tracked files) authored solely by Chandradeep Saxena.",
    "Frontend live deployment at https://iic-website-amber.vercel.app/ returned HTTP 200 serving Innovahub(IH) bundle configured for innovahub.onrender.com.",
    "Express 5.2.1 CommonJS API, 19-table Supabase schema, pdf-lib renderEngine.js, csvParser.js, Brevo HTTP backoff, p-limit(5) + recoverStaleLock, and lookupRateLimiter verified directly in source.",
  ],
  honestLimitations: [
    "Test Execution Scope: docEngine.test.js (187 lines) and dashboard.test.js (157 lines) exist in repo; fresh re-run during read-only audit was blocked because node_modules/ was absent on disk (historical session logged 52/52 and 13/13).",
    "Backend Cold State: Render health probe (https://innovahub.onrender.com/api/health) timed out after 15s during audit inspection.",
    "Known Prototype Gaps: event_registrations insert does not enforce events.capacity; InnovationHubPage.jsx:119 submits hardcoded pitch_deck_url: 'dummy_upload_url.pdf'; MemberDashboardPage.jsx:62 hardcodes contributionsCount for council roles; sample fallback arrays render if DB is empty/unreachable; CORS allows all origins and env.js keeps a dev JWT fallback.",
  ],
  futureDirection: [
    "Replace mocked pitch_deck_url with real signed object-storage PDF uploads.",
    "Enforce transactional PostgreSQL capacity guards during event registration.",
    "Remove client fallback sample arrays / hardcoded contribution counts and wire automated CI test runs.",
  ],
};
