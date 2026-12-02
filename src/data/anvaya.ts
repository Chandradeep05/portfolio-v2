export type AnvayaMediaSlotKey =
  | "ANV-CERT-01"
  | "ANV-IMG-01"
  | "ANV-IMG-02"
  | "ANV-IMG-03"
  | "ANV-IMG-04"
  | "ANV-IMG-05";

export interface AnvayaMediaSlot {
  id: AnvayaMediaSlotKey;
  title: string;
  caption: string;
  src?: string;
  intendedFilename: string;
  aspectRatio: string;
  verifiedAsset: boolean;
  alt: string;
}

export const ANVAYA_MEDIA_SLOTS: Record<AnvayaMediaSlotKey, AnvayaMediaSlot> = {
  "ANV-CERT-01": {
    id: "ANV-CERT-01",
    title: "WeMakeDevs Graph Hacks 2026 Participation Certificate",
    caption:
      "Official WeMakeDevs Certificate of Participation powered by FalkorDB — Certificate ID KM8P68F95G, issued 1 December 2026 to Chandradeep Saxena.",
    src: "/images/projects/anvaya/graph-hacks-certificate.jpg",
    intendedFilename: "graph-hacks-certificate.jpg",
    aspectRatio: "1024 / 723",
    verifiedAsset: true,
    alt: "WeMakeDevs Graph Hacks 2026 Certificate of Participation powered by FalkorDB awarded to Chandradeep Saxena",
  },
  "ANV-IMG-01": {
    id: "ANV-IMG-01",
    title: "Tab 1 — Ask & Investigate",
    caption: "Workspace ask workflow showing deterministic evidence panel and candidate recommendations.",
    intendedFilename: "anvaya-ask-investigate.png",
    aspectRatio: "16 / 10",
    verifiedAsset: false,
    alt: "Placeholder slot for Anvaya Ask & Investigate workspace view",
  },
  "ANV-IMG-02": {
    id: "ANV-IMG-02",
    title: "Tab 2 — Graph Explorer",
    caption: "Git co-change and authorship topology explorer powered by Cytoscape.js.",
    intendedFilename: "anvaya-graph-explorer.png",
    aspectRatio: "16 / 10",
    verifiedAsset: false,
    alt: "Placeholder slot for Anvaya Graph Explorer Cytoscape view",
  },
  "ANV-IMG-03": {
    id: "ANV-IMG-03",
    title: "Tab 3 — Context Package",
    caption: "Bounded Context Package viewer toggling human summary and structured JSON payload.",
    intendedFilename: "anvaya-context-package.png",
    aspectRatio: "16 / 10",
    verifiedAsset: false,
    alt: "Placeholder slot for Anvaya Context Package view",
  },
  "ANV-IMG-04": {
    id: "ANV-IMG-04",
    title: "Tab 4 — Persistent Memory",
    caption: "Active repository constraints persisted across agent sessions in FalkorDB.",
    intendedFilename: "anvaya-persistent-memory.png",
    aspectRatio: "16 / 10",
    verifiedAsset: false,
    alt: "Placeholder slot for Anvaya Persistent Memory view",
  },
  "ANV-IMG-05": {
    id: "ANV-IMG-05",
    title: "Refusal & Fail-Closed Guardrail State",
    caption: "Structured refusal card triggered when evidence cannot support a confident claim.",
    intendedFilename: "anvaya-refusal-state.png",
    aspectRatio: "16 / 10",
    verifiedAsset: false,
    alt: "Placeholder slot for Anvaya Fail-Closed Refusal UI state",
  },
};

export const ANVAYA_META = {
  eyebrow: "GRAPH HACKS 2026 / FALKORDB",
  title: "Anvaya",
  subtitle: "Graph-Backed Engineering Intelligence",
  oneLiner:
    "Turns raw Git history into a queryable property graph of files, commits, contributors, blast radius, verified evidence, and persistent memory constraints so AI coding agents can reason transparently with human governance.",
  heroThesis:
    "Anvaya (Sanskrit: connection / logical lineage) models software repositories inside FalkorDB so change-impact analysis, reviewer discovery, bounded context packaging, and persistent team constraints rely on parameterized Cypher traversal rather than ungrounded prompt guessing.",
  repoUrl: "https://github.com/Chandradeep05/astra-graph",
  hackathon: {
    event: "WeMakeDevs Graph Hacks: Context for AI Agents",
    partner: "Powered by FalkorDB",
    dates: "15–18 October 2026",
    format: "Online Hackathon · Open Worldwide",
    role: "Participant — Chandradeep Saxena",
    issuedAt: "1 December 2026",
    certificateId: "KM8P68F95G",
    tracks: [
      "01 · Agents that act on connected data",
      "02 · Agent memory and coordination",
      "03 · Company Brain",
    ],
  },
  stack: [
    "Python",
    "FastAPI",
    "FalkorDB",
    "OpenCypher",
    "Cytoscape.js",
    "Git --numstat",
    "Pydantic v2",
    "pytest",
  ],
  heroMetrics: [
    {
      label: "Graph Nodes / Edges",
      value: "11 / 13",
      note: "Typed FalkorDB schema covering code lineage, verification & memory",
    },
    {
      label: "Refusal Codes",
      value: "4 Codes",
      note: "NO_PATH · LOW_EVIDENCE · STALE_DATA · OUT_OF_SCOPE",
    },
    {
      label: "Audited Repos",
      value: "97 + 335",
      note: "Verified commits across ARTH (1 dev) & encode/databases (62 devs)",
    },
    {
      label: "Test Suite",
      value: "194 / 17",
      note: "194 test functions identified across 17 pytest files",
    },
  ],
};

export interface ProblemContrastCard {
  id: string;
  label: string;
  limitation: string;
  graphAdvantage: string;
  exampleQuestion: string;
}

export const PROBLEM_CONTRASTS: ProblemContrastCard[] = [
  {
    id: "multi-hop-lineage",
    label: "1. Multi-Hop Lineage Beyond Vector Search",
    limitation:
      "Flat text or embedding retrieval treats files and commits as isolated chunks. It loses the multi-hop path from a target file to historical co-changes, touching commits, and contributing engineers.",
    graphAdvantage:
      "Graph traversal walks File → CO_CHANGES → File ← TOUCHES — Commit ← AUTHORED — Person in deterministic parameterized queries with attached commit hashes.",
    exampleQuestion: "If databases/core.py changes, which files co-evolve and who understands both?",
  },
  {
    id: "confidence-vs-proof",
    label: "2. Evidence Requirement vs. Fluent Guessing",
    limitation:
      "Standard LLM coding assistants invent plausible file relationships or reviewer names even when the target path does not exist or repository context is stale.",
    graphAdvantage:
      "Anvaya separates claim assembly from verification: EvidenceVerifier requires every Claim to carry non-empty evidence_ids resolved against retrieved FalkorDB Evidence records.",
    exampleQuestion: "Can the agent abstain with STALE_DATA or NO_PATH instead of guessing?",
  },
  {
    id: "session-amnesia",
    label: "3. Ephemeral Prompts vs. Persistent Team Constraints",
    limitation:
      "Chat sessions forget human decisions as soon as the window closes—repeatedly recommending engineers who were already marked unavailable.",
    graphAdvantage:
      "Approvals and rejections persist as Constraint nodes linked to Person nodes inside FalkorDB, directly filtering downstream recommendations across future sessions.",
    exampleQuestion: "When Tom Christie is marked reviewer_unavailable, does Session 2 remember?",
  },
];

export interface ArchitectureStep {
  step: string;
  title: string;
  detail: string;
  lane: "Ingest" | "Query" | "Verify" | "Govern";
}

export const ARCHITECTURE_LOOP_STEPS: ArchitectureStep[] = [
  {
    step: "01",
    title: "Git History Ingestion",
    detail: "git log --numstat (--no-renames, bounded window) parses commits, authors & line deltas.",
    lane: "Ingest",
  },
  {
    step: "02",
    title: "FalkorDB Property Graph",
    detail: "Parameterized Cypher writes composite {repo, path} File, Commit, Module & Person nodes.",
    lane: "Ingest",
  },
  {
    step: "03",
    title: "Co-Change Projection",
    detail: "Historical commits touching pairs of files materialize weighted CO_CHANGES edges.",
    lane: "Ingest",
  },
  {
    step: "04",
    title: "Natural-Language Question",
    detail: "Developer or agent submits an engineering question to POST /ask.",
    lane: "Query",
  },
  {
    step: "05",
    title: "Intent Selection",
    detail: "TemplateProvider (default) or optional LLM adapter classifies intent into fixed templates.",
    lane: "Query",
  },
  {
    step: "06",
    title: "Parameterized Cypher",
    detail: "AgentCoordinator executes read-only, fixed parameterized queries scoped to repo & target.",
    lane: "Query",
  },
  {
    step: "07",
    title: "Retrieval + Evidence",
    detail: "Commit SHAs, touch counts, sync IDs & co-change weights become typed Evidence objects.",
    lane: "Verify",
  },
  {
    step: "08",
    title: "Constraint Lookup",
    detail: "MemoryService loads active Constraint nodes (e.g., reviewer_unavailable) linked to Person.",
    lane: "Verify",
  },
  {
    step: "09",
    title: "EvidenceVerifier & Refusal Gate",
    detail: "Zero-evidence claims drop; missing paths or empty proof fail closed (NO_PATH / LOW_EVIDENCE).",
    lane: "Verify",
  },
  {
    step: "10",
    title: "Verified Response & Claims",
    detail: "TemplateNarrator or optional narrator presents bounded findings beside raw Claim + Evidence.",
    lane: "Verify",
  },
  {
    step: "11",
    title: "Proposed Action & Human Gate",
    detail: "Recommendations create PROPOSED Action records requiring explicit human approve/reject.",
    lane: "Govern",
  },
  {
    step: "12",
    title: "Persistent Memory Update",
    detail: "Action → RESULTED_IN → Constraint → APPLIES_TO → Person alters future graph queries.",
    lane: "Govern",
  },
];

export interface GraphSchemaNodeType {
  label: string;
  keyProp: string;
  group: "Code Lineage" | "Governance & Memory";
  role: string;
}

export const GRAPH_SCHEMA_NODES: GraphSchemaNodeType[] = [
  { label: "Repository", keyProp: "name", group: "Code Lineage", role: "Root namespace & active snapshot anchor" },
  { label: "Module", keyProp: "{repo, path}", group: "Code Lineage", role: "Top-level directory grouping for files" },
  { label: "File", keyProp: "{repo, path}", group: "Code Lineage", role: "Composite-keyed source or doc asset" },
  { label: "Commit", keyProp: "{repo, sha}", group: "Code Lineage", role: "Atomic Git revision with timestamp & summary" },
  { label: "Person", keyProp: "email", group: "Code Lineage", role: "Contributor identity from commit authorship" },
  { label: "Sync", keyProp: "id", group: "Governance & Memory", role: "Ingestion snapshot checkpoint & HEAD SHA" },
  { label: "Action", keyProp: "id", group: "Governance & Memory", role: "Human-governed proposal (PROPOSED → SUCCEEDED)" },
  { label: "Outcome", keyProp: "id", group: "Governance & Memory", role: "Recorded decision or execution result" },
  { label: "Constraint", keyProp: "id", group: "Governance & Memory", role: "Persistent policy rule (e.g. reviewer_unavailable)" },
  { label: "Evidence", keyProp: "id", group: "Governance & Memory", role: "Auditable reference attached to claims" },
  { label: "Claim", keyProp: "id", group: "Governance & Memory", role: "Discrete assertion requiring evidence_ids" },
];

export const GRAPH_SCHEMA_RELATIONSHIPS: { rel: string; path: string; note: string }[] = [
  { rel: "CONTAINS", path: "Repository → File", note: "Scoped file membership" },
  { rel: "HAS_COMMIT", path: "Repository → Commit", note: "Chronological repo history" },
  { rel: "IN_MODULE", path: "File → Module", note: "Directory hierarchy grouping" },
  { rel: "TOUCHES", path: "Commit → File", note: "Carries lines_added & lines_deleted" },
  { rel: "AUTHORED", path: "Person → Commit", note: "Links contributor identity to commits" },
  { rel: "CO_CHANGES", path: "File ↔ File", note: "Co-modified commit weight & recency" },
  { rel: "SNAPSHOT / CURRENT_AT", path: "Sync ↔ Repository", note: "Freshness & sync HEAD tracking" },
  { rel: "RESULTED_IN", path: "Action → Constraint / Outcome", note: "Promotes human decisions to graph rules" },
  { rel: "APPLIES_TO", path: "Constraint → Person / File", note: "Persistent exclusion during graph queries" },
  { rel: "BASED_ON / SUPPORTED_BY / TARGETS", path: "Evidence ↔ Claim ↔ Entity", note: "Provenance links for auditability" },
];

export interface VerifiedRepoGroundTruth {
  name: string;
  slug: string;
  commits: number;
  contributors: number;
  headSha: string;
  profile: string;
  insight: string;
}

export const VERIFIED_REPO_BENCHMARKS: VerifiedRepoGroundTruth[] = [
  {
    name: "ARTH",
    slug: "arth",
    commits: 97,
    contributors: 1,
    headSha: "79595add24d7e561d28be4fe66af3fa2c17b933d",
    profile: "Solo-maintained multi-tier equity intelligence platform",
    insight:
      "Concentrated ownership tests single-author blast radius cleanly—surfacing historical co-change coupling while exposing single-contributor risk.",
  },
  {
    name: "encode/databases",
    slug: "databases",
    commits: 335,
    contributors: 62,
    headSha: "ae3fb16f40201d9ed0ed31bea31a289127169568",
    profile: "Multi-maintainer open-source Python async database library",
    insight:
      "62 contributors across shared core adapters provide realistic reviewer ranking, overlapping touch counts, and constraint exclusion tests.",
  },
];

export interface ExplorerFileNode {
  id: string;
  repo: "encode/databases" | "arth";
  path: string;
  module: string;
  commitCount: number;
  lastTouched: string;
  coChanges: {
    targetPath: string;
    coChangeCommits: number;
    strength: "High" | "Medium" | "Low";
    sampleSha: string;
  }[];
  contributors: {
    name: string;
    email: string;
    touches: number;
    linesAdded: number;
    linesDeleted: number;
    recentSha: string;
    constrainedInSession2?: boolean;
    constraintReason?: string;
  }[];
}

export const EXPLORER_FILES: ExplorerFileNode[] = [
  {
    id: "db-core",
    repo: "encode/databases",
    path: "databases/core.py",
    module: "databases",
    commitCount: 48,
    lastTouched: "Synced at HEAD ae3fb16f",
    coChanges: [
      { targetPath: "databases/backends/postgres.py", coChangeCommits: 19, strength: "High", sampleSha: "ae3fb16f" },
      { targetPath: "databases/backends/sqlite.py", coChangeCommits: 14, strength: "High", sampleSha: "94c1d20b" },
      { targetPath: "tests/test_databases.py", coChangeCommits: 22, strength: "High", sampleSha: "81f04e1a" },
      { targetPath: "databases/interfaces.py", coChangeCommits: 11, strength: "Medium", sampleSha: "6b2c99d4" },
    ],
    contributors: [
      {
        name: "Tom Christie",
        email: "tom@encode.io",
        touches: 27,
        linesAdded: 842,
        linesDeleted: 410,
        recentSha: "94c1d20b",
        constrainedInSession2: true,
        constraintReason: "Constraint: reviewer_unavailable (marked during Session 1 human gate)",
      },
      {
        name: "George Bogodukhov",
        email: "george@contributor.org",
        touches: 9,
        linesAdded: 214,
        linesDeleted: 78,
        recentSha: "ae3fb16f",
      },
      {
        name: "Florimond Manca",
        email: "florimond@encode.io",
        touches: 7,
        linesAdded: 165,
        linesDeleted: 52,
        recentSha: "81f04e1a",
      },
    ],
  },
  {
    id: "db-postgres",
    repo: "encode/databases",
    path: "databases/backends/postgres.py",
    module: "databases/backends",
    commitCount: 31,
    lastTouched: "Synced at HEAD ae3fb16f",
    coChanges: [
      { targetPath: "databases/core.py", coChangeCommits: 19, strength: "High", sampleSha: "ae3fb16f" },
      { targetPath: "databases/interfaces.py", coChangeCommits: 9, strength: "Medium", sampleSha: "6b2c99d4" },
      { targetPath: "tests/test_connection_options.py", coChangeCommits: 7, strength: "Medium", sampleSha: "52a18c0e" },
    ],
    contributors: [
      {
        name: "Tom Christie",
        email: "tom@encode.io",
        touches: 15,
        linesAdded: 412,
        linesDeleted: 189,
        recentSha: "94c1d20b",
        constrainedInSession2: true,
        constraintReason: "Constraint: reviewer_unavailable (excludes from Session 2 primary pick)",
      },
      {
        name: "George Bogodukhov",
        email: "george@contributor.org",
        touches: 8,
        linesAdded: 198,
        linesDeleted: 64,
        recentSha: "ae3fb16f",
      },
    ],
  },
  {
    id: "arth-quota",
    repo: "arth",
    path: "backend/app/services/quota_governor.py",
    module: "backend/app/services",
    commitCount: 14,
    lastTouched: "Synced at HEAD 79595add",
    coChanges: [
      { targetPath: "backend/app/services/market_router.py", coChangeCommits: 8, strength: "High", sampleSha: "79595add" },
      { targetPath: "backend/app/core/config.py", coChangeCommits: 5, strength: "Medium", sampleSha: "4c92a11e" },
      { targetPath: "backend/tests/test_quota_lua.py", coChangeCommits: 6, strength: "Medium", sampleSha: "3e8b701c" },
    ],
    contributors: [
      {
        name: "Chandradeep Saxena",
        email: "chandradeep@arth.dev",
        touches: 14,
        linesAdded: 486,
        linesDeleted: 142,
        recentSha: "79595add",
      },
    ],
  },
];

export interface EvidenceScenario {
  id: string;
  label: string;
  status: "VERIFIED" | "REFUSED";
  refusalCode: "NONE" | "NO_PATH" | "LOW_EVIDENCE" | "OUT_OF_SCOPE" | "STALE_DATA";
  question: string;
  repository: string;
  target: string;
  pipelineStageStopped: string;
  claims: {
    claimId: string;
    claimType: string;
    subject: string;
    predicate: string;
    value: string;
    evidenceIds: string[];
  }[];
  evidenceRecords: {
    id: string;
    kind: string;
    ref: string;
  }[];
  rejectedClaimsCount: number;
  verifierSummary: string;
  explanation: string;
}

export const EVIDENCE_SCENARIOS: EvidenceScenario[] = [
  {
    id: "verified-case",
    label: "Supported Recommendation",
    status: "VERIFIED",
    refusalCode: "NONE",
    question: "Who should review changes to databases/core.py?",
    repository: "encode/databases",
    target: "databases/core.py",
    pipelineStageStopped: "Passed EvidenceVerifier → Rendered Verified Answer",
    claims: [
      {
        claimId: "claim_1",
        claimType: "commit_count",
        subject: "Tom Christie",
        predicate: "touched databases/core.py across commits",
        value: "27 touches (weighted recency)",
        evidenceIds: ["ev_touch_core_tom", "ev_commit_94c1d20b"],
      },
      {
        claimId: "claim_2",
        claimType: "recommendation",
        subject: "George Bogodukhov",
        predicate: "eligible co-change & core contributor",
        value: "9 touches · unconstrained",
        evidenceIds: ["ev_touch_core_george", "ev_commit_ae3fb16f"],
      },
    ],
    evidenceRecords: [
      { id: "ev_touch_core_tom", kind: "touch", ref: "databases/core.py ← 27 commits" },
      { id: "ev_commit_94c1d20b", kind: "commit", ref: "94c1d20b (encode/databases)" },
      { id: "ev_touch_core_george", kind: "touch", ref: "databases/core.py ← 9 commits" },
      { id: "ev_commit_ae3fb16f", kind: "commit", ref: "ae3fb16f (HEAD)" },
    ],
    rejectedClaimsCount: 0,
    verifierSummary: "2 / 2 claims backed by 4 verified FalkorDB Evidence objects.",
    explanation:
      "Every factual claim maps to non-empty evidence_ids retrieved in the same query pass. Zero unlinked assertions leave the pipeline.",
  },
  {
    id: "no-path",
    label: "NO_PATH",
    status: "REFUSED",
    refusalCode: "NO_PATH",
    question: "Who owns payments/stripe_billing_v9.py in encode/databases?",
    repository: "encode/databases",
    target: "payments/stripe_billing_v9.py",
    pipelineStageStopped: "Blocked BEFORE narration by Refusal Gate",
    claims: [],
    evidenceRecords: [],
    rejectedClaimsCount: 0,
    verifierSummary: "refused: true · reason_code: NO_PATH",
    explanation:
      "The composite {repo: 'encode/databases', path: 'payments/stripe_billing_v9.py'} node does not exist in the graph. Refusal fires before any narrator runs.",
  },
  {
    id: "low-evidence",
    label: "LOW_EVIDENCE",
    status: "REFUSED",
    refusalCode: "LOW_EVIDENCE",
    question: "Who should review changes to docs/img/favicon.ico?",
    repository: "encode/databases",
    target: "docs/img/favicon.ico",
    pipelineStageStopped: "Blocked after EvidenceVerifier rejected unsupported claims",
    claims: [],
    evidenceRecords: [{ id: "ev_commit_01_single", kind: "touch", ref: "1 trivial asset addition, 0 co-changes" }],
    rejectedClaimsCount: 1,
    verifierSummary: "refused: true · reason_code: LOW_EVIDENCE",
    explanation:
      "A single trivial touch provides insufficient contributor differentiation and fails the co-change/touch evidence threshold required for reviewer advice.",
  },
  {
    id: "out-of-scope",
    label: "OUT_OF_SCOPE",
    status: "REFUSED",
    refusalCode: "OUT_OF_SCOPE",
    question: "Forecast next quarter SaaS revenue from runtime telemetry logs.",
    repository: "encode/databases",
    target: "revenue_forecast",
    pipelineStageStopped: "Blocked at Intent Router & Scope Guardrail",
    claims: [],
    evidenceRecords: [],
    rejectedClaimsCount: 0,
    verifierSummary: "refused: true · reason_code: OUT_OF_SCOPE",
    explanation:
      "Git commit history and co-change graphs cannot support runtime telemetry or business forecasting. Anvaya refuses explicitly rather than improvising.",
  },
  {
    id: "stale-data",
    label: "STALE_DATA",
    status: "REFUSED",
    refusalCode: "STALE_DATA",
    question: "What changed after commit f81a2c9 when sync lags behind HEAD?",
    repository: "arth",
    target: "backend/app/services/quota_governor.py",
    pipelineStageStopped: "Blocked at Sync Freshness Check (Sync vs. Git HEAD)",
    claims: [],
    evidenceRecords: [{ id: "ev_sync_lag", kind: "sync", ref: "Sync HEAD mismatches local repo HEAD" }],
    rejectedClaimsCount: 0,
    verifierSummary: "refused: true · reason_code: STALE_DATA",
    explanation:
      "When the repository's latest Sync checkpoint disagrees with current Git HEAD or fails freshness validation, stale recommendations are blocked until re-synced.",
  },
];

export type ActionStateKey = "PROPOSED" | "APPROVED" | "EXECUTING" | "SUCCEEDED" | "FAILED" | "REJECTED";

export interface ActionLifecycleState {
  key: ActionStateKey;
  title: string;
  actor: string;
  summary: string;
  graphEffect: string;
  executionMode: string;
}

export const ACTION_LIFECYCLE_STATES: ActionLifecycleState[] = [
  {
    key: "PROPOSED",
    title: "1. Proposed Action Created",
    actor: "Agent / Ask Workflow",
    summary:
      "A graph recommendation produces a PROPOSED Action (e.g., propose assigning George Bogodukhov as reviewer on databases/core.py) with explicit evidence refs.",
    graphEffect: "Action node written as PROPOSED. No downstream notification or constraint is triggered yet.",
    executionMode: "Read-only staging — recommendations are never permissions.",
  },
  {
    key: "APPROVED",
    title: "2. Explicit Human Approval",
    actor: "Engineer / Reviewer",
    summary:
      "Human operator reviews cited commit SHAs and touch evidence, then approves execution (`POST /actions/{id}/approve`).",
    graphEffect: "Action status transitions PROPOSED → APPROVED with operator decision audit timestamp.",
    executionMode: "Human gate cleared; queued for SandboxActionExecutor.",
  },
  {
    key: "EXECUTING",
    title: "3. Controlled Sandbox Execution",
    actor: "SandboxActionExecutor",
    summary:
      "Validated transition enters EXECUTING to run a deterministic simulated review-assignment notification payload — NOT a live GitHub PR mutation.",
    graphEffect: "Action transitions APPROVED → EXECUTING; prevents duplicate re-execution.",
    executionMode: "Simulated notification adapter (no unapproved external VCS writes).",
  },
  {
    key: "SUCCEEDED",
    title: "4A. Succeeded + Outcome Node",
    actor: "ActionService + MemoryService",
    summary:
      "Simulated notification completes cleanly and records an Outcome node linked back to the approved Action.",
    graphEffect: "Action → RESULTED_IN → Outcome archived in FalkorDB.",
    executionMode: "Audit trail closed cleanly.",
  },
  {
    key: "FAILED",
    title: "4B. Failed Execution Guard",
    actor: "SandboxActionExecutor",
    summary:
      "If executor validation fails during execution, state settles at FAILED with explicit error provenance instead of silently succeeding.",
    graphEffect: "Action transitions EXECUTING → FAILED; Outcome captures failure reason.",
    executionMode: "Fail-closed state preservation.",
  },
  {
    key: "REJECTED",
    title: "Alternate Path: Human Rejection → Persistent Constraint",
    actor: "Engineer → MemoryService",
    summary:
      "Operator rejects the recommendation (`POST /actions/{id}/reject`) with reason 'Tom Christie on leave / unavailable'.",
    graphEffect:
      "Creates Constraint (type: reviewer_unavailable) linked via RESULTED_IN and APPLIES_TO → Person(tom@encode.io).",
    executionMode: "Persists across future sessions in FalkorDB.",
  },
];

export const PERSISTENT_MEMORY_STORY = [
  {
    sessionLabel: "Session 1 · Baseline Query",
    headline: "Graph ranks Tom Christie first by historical touches",
    cypherExcerpt: "MATCH (p:Person)-[:AUTHORED]->(c:Commit)-[:TOUCHES]->(f:File {path: $path}) ... WHERE NOT exists_active_constraint(p)",
    rankedResult: [
      { rank: "01", name: "Tom Christie", status: "Recommended", note: "27 historical touches on databases/core.py" },
      { rank: "02", name: "George Bogodukhov", status: "Secondary", note: "9 historical touches" },
    ],
    narrative:
      "In the baseline backend workflow against encode/databases, Anvaya retrieves commit authorship and ranks Tom Christie highest on historical evidence.",
  },
  {
    sessionLabel: "Human Governance Gate",
    headline: "Rejection records a persistent reviewer_unavailable Constraint",
    cypherExcerpt: "CREATE (con:Constraint {type: 'reviewer_unavailable', active: true})<-[:RESULTED_IN]-(act:Action) ... (con)-[:APPLIES_TO]->(p:Person)",
    rankedResult: [
      { rank: "GATE", name: "Tom Christie", status: "Constrained", note: "Linked to active Constraint node via APPLIES_TO" },
    ],
    narrative:
      "When an engineer rejects Tom Christie's assignment, MemoryService writes an active Constraint node directly onto his Person vertex in FalkorDB rather than into ephemeral chat prompt history.",
  },
  {
    sessionLabel: "Session 2 · Subsequent Agent Query",
    headline: "Fresh session respects Constraint and promotes George Bogodukhov",
    cypherExcerpt: "OPTIONAL MATCH (p)<-[:APPLIES_TO]-(con:Constraint {active: true}) ... EXCLUDE constrained candidates, SURFACE constraint reason",
    rankedResult: [
      { rank: "01", name: "George Bogodukhov", status: "Promoted Pick", note: "Next highest unconstrained contributor (9 touches)" },
      { rank: "EXCL", name: "Tom Christie", status: "Filtered Out", note: "Excluded due to active reviewer_unavailable constraint" },
    ],
    narrative:
      "Across a separate session with zero shared chat history, verified backend queries exclude Tom Christie cleanly, surface why he was filtered, and promote George Bogodukhov.",
  },
];

export const CONTEXT_PACKAGE_HUMAN_VIEW = {
  repository: "encode/databases",
  subject: "databases/core.py",
  subjectType: "file",
  depth: 2,
  truncated: false,
  freshness: {
    syncId: "sync_databases_ae3fb16f",
    headSha: "ae3fb16f40201d9ed0ed31bea31a289127169568",
    commitCount: 335,
    isStale: false,
  },
  summary:
    "Core async database connection, transaction, and query execution orchestrator for encode/databases; tightly coupled historically with postgres/sqlite backend drivers and core integration tests.",
  modules: ["databases", "databases/backends", "tests"],
  importantFiles: [
    "databases/core.py (48 commits)",
    "databases/backends/postgres.py (19 co-changes)",
    "tests/test_databases.py (22 co-changes)",
  ],
  constraints: ["reviewer_unavailable → Tom Christie (active: true)"],
  limitations: [
    "Derived strictly from Git directory structure and historical co-changes; runtime microservice topologies and dynamic execution paths are not modeled.",
    "History window bounded to ingested Git log commits up to sync_databases_ae3fb16f.",
  ],
};

export const CONTEXT_PACKAGE_JSON_EXAMPLE = {
  repository: "encode/databases",
  subject: "databases/core.py",
  subject_type: "file",
  generated_at: "2026-10-18T14:22:00+00:00",
  freshness: {
    sync_id: "sync_databases_ae3fb16f",
    head_sha: "ae3fb16f40201d9ed0ed31bea31a289127169568",
    synced_at: "2026-10-18T14:21:44+00:00",
    commit_count: 335,
    history_window: "bounded",
    is_stale: false,
  },
  architecture: {
    type: "graph_derived_structure",
    modules: [
      {
        name: "databases",
        path: "databases",
        file_count: 8,
        top_contributors: ["George Bogodukhov", "Florimond Manca"],
        sample_files: ["databases/core.py", "databases/interfaces.py"],
      },
    ],
    limitations:
      "Derived strictly from Git directory structure and historical co-changes; runtime microservice topologies and dynamic execution paths are not modeled.",
  },
  reviewer_context: {
    target: "databases/core.py",
    recommended_reviewers: [{ name: "George Bogodukhov", touches: 9, evidence_ref: "ev_touch_core_george" }],
    excluded_reviewers: [{ name: "Tom Christie", constraint_type: "reviewer_unavailable" }],
  },
  constraints: [
    {
      id: "con_reviewer_unavail_01",
      type: "reviewer_unavailable",
      subject: "tom@encode.io",
      scope: "repository",
      active: true,
    },
  ],
  evidence: [
    { id: "ev_commit_ae3fb16f", kind: "commit", ref: "ae3fb16f40201d9ed0ed31bea31a289127169568" },
    { id: "ev_touch_core_george", kind: "touch", ref: "databases/core.py:9" },
  ],
  claims: [
    {
      claim_id: "claim_reviewer_1",
      claim_type: "recommendation",
      subject: "George Bogodukhov",
      predicate: "recommended_unconstrained_reviewer",
      value: 9,
      evidence_ids: ["ev_touch_core_george", "ev_commit_ae3fb16f"],
    },
  ],
  limitations: [
    "Static AST and runtime call graphs are not modeled; dependencies reflect Git CO_CHANGES edges.",
  ],
  refusal: false,
  truncated: false,
  depth: 2,
};

export interface EngineeringDecision {
  number: string;
  title: string;
  problem: string;
  approach: string;
  tradeoff: string;
  whyItMatters: string;
}

export const ENGINEERING_DECISIONS: EngineeringDecision[] = [
  {
    number: "01",
    title: "Deterministic Parameterized Cypher Over LLM-Generated Queries",
    problem:
      "Letting a language model author free-form OpenCypher risks syntax failures, cross-tenant leakage, and unpredictable query cost.",
    approach:
      "Scoped LLMs strictly as optional intent classifiers behind TemplateProvider, mapping supported questions to fixed parameterized Cypher templates in AgentCoordinator.",
    tradeoff:
      "Limits ad-hoc query flexibility outside supported engineering templates.",
    whyItMatters:
      "Guarantees repeatable query plans, repository scoping via $repo parameters, and zero external model dependency in default deterministic mode.",
  },
  {
    number: "02",
    title: "Fail-Closed EvidenceVerifier Gate Before User Narration",
    problem:
      "LLMs fluently hallucinate file paths and contributor roles when graph lookups return partial or empty matches.",
    approach:
      "Construct structured Claim objects carrying evidence_ids from retrieved Evidence rows, drop unlinked assertions, and return typed RefusalResponse codes (NO_PATH, LOW_EVIDENCE, STALE_DATA, OUT_OF_SCOPE) prior to narration.",
    tradeoff:
      "Produces explicit abstentions instead of conversational best-effort guesses on sparse files.",
    whyItMatters:
      "Turns trust into an inspectable contract: no evidence ID, no factual claim.",
  },
  {
    number: "03",
    title: "Composite {repo, path} and {repo, sha} Identity Keys",
    problem:
      "Multi-repository graphs collapse identical relative file names such as README.md, main.py, or config.py if keyed only by path.",
    approach:
      "Keyed File, Module, and Commit entities in FalkorDB using composite {repo, path} and {repo, sha} constraints alongside Repository CONTAINS/HAS_COMMIT edges.",
    tradeoff:
      "Slightly more verbose Cypher MERGE clauses and cross-repo comparison requires explicit aggregation.",
    whyItMatters:
      "Eliminates cross-repository state contamination when indexing multiple projects (e.g., ARTH + encode/databases) side-by-side.",
  },
  {
    number: "04",
    title: "Explicit Human Approval Gate & Simulated Sandbox Action Executor",
    problem:
      "Letting an autonomous agent write directly to GitHub PRs or external trackers from an unreviewed inference is unsafe.",
    approach:
      "Split recommendation generation from execution via an explicit Action lifecycle (PROPOSED → APPROVED → EXECUTING → SUCCEEDED / FAILED) handled by SandboxActionExecutor.",
    tradeoff:
      "Requires an explicit human step instead of one-click autonomous dispatch.",
    whyItMatters:
      "Demonstrates governance-first agent architecture while avoiding unsafe external side effects.",
  },
  {
    number: "05",
    title: "Persistent Constraint Nodes Stored Inside the Same Knowledge Graph",
    problem:
      "Session-local chat memory forgets operational exclusions like unavailable reviewers as soon as context resets.",
    approach:
      "MemoryService persists rejected actions as Constraint nodes linked via RESULTED_IN and APPLIES_TO directly to Person nodes inside FalkorDB.",
    tradeoff:
      "Requires explicit lifecycle management for stale or expired constraints.",
    whyItMatters:
      "Human governance feeds straight back into graph retrieval so future agent sessions honor team realities automatically.",
  },
];

export const VERIFICATION_EVIDENCE_CARDS = [
  {
    label: "Test Suite Scope",
    metric: "194 / 17",
    detail:
      "194 test functions were identified across 17 files. A historical test execution recorded 194 passing tests at an earlier commit (5f6b12b); the suite was not freshly re-executed against the audited HEAD (e6c0704).",
  },
  {
    label: "ARTH Ground Truth",
    metric: "97 Commits",
    detail:
      "Ingested real repository history (1 contributor, HEAD 79595add24d7e561d28be4fe66af3fa2c17b933d) validating single-author blast radius & quota/service coupling.",
  },
  {
    label: "encode/databases Ground Truth",
    metric: "335 Commits",
    detail:
      "Ingested multi-contributor open-source history (62 contributors, HEAD ae3fb16f40201d9ed0ed31bea31a289127169568) validating reviewer ranking & two-session persistent memory constraints.",
  },
  {
    label: "Default Zero-LLM Runtime",
    metric: "TemplateProvider",
    detail:
      "Verified core architecture operates deterministically via TemplateProvider + TemplateNarrator with pluggable external LLM adapters left strictly optional.",
  },
];

export const SCOPE_BOUNDARIES = {
  deliberatelyOutOfScope: [
    "Static AST parsing, symbol-level call graphs, and dynamic runtime execution profiling.",
    "Live GitHub webhook listeners or autonomous production pull-request mutation.",
    "Multi-tenant RBAC authentication and remote distributed deployment claims.",
    "Latency SLA benchmarking (intentionally omitted where not freshly measured under controlled load).",
  ],
  nextIterations: [
    "Layer Tree-sitter AST symbol edges alongside Git CO_CHANGES for hybrid structural + historical impact.",
    "Unify in-memory vs. FalkorDB action persistence and add time-bounded TTL expiry on Constraint nodes.",
    "Build automated incremental webhook sync + PR diff annotation atop the verified ContextPackage contract.",
  ],
};
