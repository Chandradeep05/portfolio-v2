export type BoundaryType = "local" | "hybrid" | "external";

export interface ArchitectureLayerSpec {
  id: string;
  order: string;
  name: string;
  boundary: BoundaryType;
  boundaryLabel: string;
  summary: string;
  components: string[];
  technologies: string[];
  considerations: string[];
}

export interface IntentClassSpec {
  id:
    | "DIRECT_LLM"
    | "RAG_QUERY"
    | "TOOL_CALL"
    | "ACTION_REQUEST"
    | "MEMORY_OP"
    | "META";
  label: string;
  examplePrompt: string;
  routeTarget: "Bypass Handler" | "Conditional Bypass / OTPAR" | "HITL Bypass / Direct";
  bypassName: string;
  routeSummary: string;
}

export interface BypassRouteSpec {
  name: string;
  trigger: string;
  mechanism: string;
  benefit: string;
}

export interface OtparPhaseSpec {
  id: "OBSERVE" | "THINK" | "ACT" | "REFLECT";
  index: string;
  title: string;
  summary: string;
  implementationDetail: string;
  boundaryNote: string;
}

export interface MemoryTierSpec {
  id: string;
  tier: string;
  storage: string;
  role: string;
  designNote: string;
}

export interface RagStageSpec {
  step: string;
  title: string;
  detail: string;
  designRole: string;
}

export interface ExecutionLifecycleStep {
  step: number;
  id: string;
  title: string;
  conceptTag: string;
  detail: string;
}

export interface TrustScenarioSpec {
  id: "write_file_hitl" | "python_execution" | "repetition_guard";
  label: string;
  toolName: string;
  riskLevel: "RISKY" | "MODERATE" | "SAFE";
  promptExample: string;
  requiresApproval: boolean;
  tripsLoopGuard: boolean;
  stepOutcomes: Record<number, string>;
  approvedOutcome: string;
  rejectedOutcome: string;
}

export interface RegisteredToolSpec {
  name: string;
  risk: "SAFE" | "MODERATE" | "RISKY";
  role: string;
  boundaryNote: string;
}

export interface ArchitecturalDecisionSpec {
  number: string;
  title: string;
  approach: string;
  rationale: string;
  tradeoff: string;
}

export interface PendingCaptureSlotSpec {
  id: string;
  title: string;
  sourceView: string;
  scenario: string;
  purpose: string;
}

export const ASTRA_META = {
  slug: "astra-os",
  title: "ASTRA-OS",
  version: "v0.5.1",
  commit: "cc23e80",
  branch: "main",
  ownership: "Solo-built architecture & implementation",
  repoUrl: "https://github.com/Chandradeep05/astra-os",
  subtitle:
    "A local-first AI assistant runtime built around reasoning, memory, tools and controlled execution.",
  supportingLine:
    "An exploration of how autonomous AI systems can interact with a user's environment while respecting permissions, boundaries and resource constraints.",
  coreQuestion:
    "How do you give an AI assistant the ability to reason, remember, use tools, and act on a computer without treating every model decision as automatically trustworthy?",
  classificationLabel:
    "Single-User Local-First Runtime · Architecture Prototype (Ollama + Optional WebGPU)",
  stackPills: [
    "Python",
    "FastAPI",
    "Next.js 16",
    "React 19",
    "SQLite WAL",
    "ChromaDB",
    "Ollama Adapter",
    "RestrictedPython",
  ],
  heroScreenshot: {
    src: "/images/projects/astra-os/Dashboard.jpeg",
    alt: "ASTRA-OS Command Center interface showing v0.5.1 workspace telemetry, active model indicator, automation engine, and system topology",
    caption:
      "Original v0.5.1 Command Center capture — workspace overview, neural engine status indicator, automation workflows, and system topology.",
  },
  closingLesson:
    "Autonomy is not just about giving an AI more tools. It is about deciding what it can access, what it can change, when it must ask, and how its failures are contained.",
} as const;

export const PROBLEM_QUESTIONS: { index: string; question: string; whyItMatters: string }[] = [
  {
    index: "01",
    question: "How should requests be classified and routed?",
    whyItMatters:
      "Sending greetings, arithmetic, or simple lookups through an iterative small-model agent loop wastes CPU cycles. Fast routing separates single-pass paths from multi-step reasoning.",
  },
  {
    index: "02",
    question: "How should an agent maintain useful context?",
    whyItMatters:
      "Immediate chat history alone loses track of reference documents and completed tasks. Coordinated short-term, working, vector, and episodic memory preserves continuity within tight token limits.",
  },
  {
    index: "03",
    question: "How should tools be selected and executed?",
    whyItMatters:
      "Consumer-hardware models require structured JSON prompts, single-step invocation discipline, and iteration bounds so tool selection remains predictable.",
  },
  {
    index: "04",
    question: "Which actions require human approval?",
    whyItMatters:
      "Read-only queries differ from workspace modifications and persistent disk writes. Risk classification pauses sensitive operations until explicit confirmation.",
  },
  {
    index: "05",
    question: "What should happen when a model, service or tool fails?",
    whyItMatters:
      "Local runtimes encounter disconnected daemons, empty retrievals, and repeated tool calls. Clear bounds and degraded status feedback keep execution inspectable.",
  },
];

export const ARCHITECTURE_LAYERS: ArchitectureLayerSpec[] = [
  {
    id: "client",
    order: "01",
    name: "Client Cockpit & Browser WebGPU Path",
    boundary: "hybrid",
    boundaryLabel: "LOCAL BROWSER · OPTIONAL CDN WEIGHTS",
    summary:
      "Next.js 16.2.2 + React 19 interface powered by Zustand state, live SSE stream views, Cmd+K CommandDock navigation, and an optional browser-side WebGPU inference path via WebLLM.",
    components: [
      "Dashboard, ChatInterface, Neural Agent, Memory Cortex, Document Manager",
      "Scheduled Agents, Background Telemetry, Settings, Boot Overlay, Command Palette",
      "Zustand global workspace store paired with streaming SSE consumers",
      "Opt-in WebGPU browser fallback (@mlc-ai/web-llm) for standalone chat inference",
    ],
    technologies: ["Next.js 16.2.2", "React 19", "TypeScript", "Tailwind CSS v4", "Zustand", "WebLLM"],
    considerations: [
      "Browser WebGPU mode provides standalone conversational inference without backend RAG, memory persistence, or tool execution.",
      "Initial WebLLM weights require WebGPU support and an initial CDN fetch on first activation.",
    ],
  },
  {
    id: "gateway",
    order: "02",
    name: "Local API Gateway & Request Transport",
    boundary: "local",
    boundaryLabel: "LOCALHOST RUNTIME (127.0.0.1)",
    summary:
      "FastAPI and Uvicorn server coordinating local origin rules, local session gating across API domains, and real-time Server-Sent Events (SSE) for agent streaming and ingestion updates.",
    components: [
      "Origin-restricted CORS middleware scoped to the local cockpit UI",
      "Local session bearer gating across workspace, document, memory, and agent routers",
      "SSE streaming channels for agent reasoning steps, tool proposals, and approvals",
    ],
    technologies: ["FastAPI", "Uvicorn", "Pydantic", "SSE StreamingResponse"],
    considerations: [
      "Designed strictly for single-user local host execution rather than multi-tenant cloud hosting.",
    ],
  },
  {
    id: "orchestration",
    order: "03",
    name: "Intent Routing, Bypasses & OTPAR Loop",
    boundary: "local",
    boundaryLabel: "LOCAL ORCHESTRATION ENGINE",
    summary:
      "Coordinates conservative multi-intent splitting, deterministic query classification, single-pass fast-path bypasses, the bounded OTPAR cognitive loop, and asynchronous approval pauses.",
    components: [
      "Conservative 2-way intent splitter for multi-part requests",
      "Deterministic regex intent classifier paired with an optional LLM fallback",
      "Single-pass bypass handlers for chat, arithmetic, memory, search, and document cleanup",
      "Bounded OTPAR state machine (max 8 iterations) + repetition guard",
      "Asynchronous approval gate pausing sensitive actions for explicit confirmation",
    ],
    technologies: ["Python 3.11+", "asyncio", "Regex Router", "OTPAR State Machine"],
    considerations: [
      "Reserves multi-step agent loops strictly for complex multi-tool requests to keep CPU inference latency low.",
    ],
  },
  {
    id: "services",
    order: "04",
    name: "Cognitive Services, Tools & Daemons",
    boundary: "hybrid",
    boundaryLabel: "LOCAL SERVICES + ADAPTERS",
    summary:
      "Connects four-tier memory coordination, structural document parsing and optional CrossEncoder reranking, Ollama lifecycle controls, the 12-tool registry, directory watcher, and task scheduler.",
    components: [
      "Unified 4-tier AgentMemory coordinator (STM, Working, LTM, Episodic)",
      "Document ingestion pipeline with structural chunking and CrossEncoder reranking",
      "Ollama HTTP adapter featuring idle sleep unload and warmup controls",
      "Risk-tagged ToolRegistry (SAFE / MODERATE / RISKY)",
      "Watchdog directory observer and APScheduler recurring task coordinator",
    ],
    technologies: ["httpx", "watchdog", "APScheduler", "RestrictedPython", "CrossEncoder", "pypdf / python-docx"],
    considerations: [
      "Local model inference and embeddings operate when a local Ollama daemon and configured models are running.",
    ],
  },
  {
    id: "persistence",
    order: "05",
    name: "Local Persistence & Workspace Storage",
    boundary: "local",
    boundaryLabel: "LOCAL DISK STORAGE",
    summary:
      "Keeps workspace records, episodic task traces, vector collections, uploaded files, generated exports, and behavioral configuration locally on disk with no external database dependency.",
    components: [
      "SQLite in WAL mode supporting concurrent API and background task access",
      "Persistent ChromaDB vector store for workspace documents and semantic facts",
      "Scoped filesystem directories separating uploads, generated exports, and agent writes",
      "Editable workspace rules configuration updating agent system instructions",
    ],
    technologies: ["SQLite 3 (WAL)", "SQLModel / SQLAlchemy", "ChromaDB PersistentClient"],
    considerations: [
      "File write tools are explicitly constrained to a dedicated agent output directory.",
    ],
  },
  {
    id: "external",
    order: "06",
    name: "Explicit External Network Boundaries",
    boundary: "external",
    boundaryLabel: "OUTBOUND NETWORK BOUNDARY",
    summary:
      "ASTRA-OS is architected as local-first rather than 100% offline. External network calls occur only at four clearly defined capabilities.",
    components: [
      "DuckDuckGo web search when the user or agent invokes web lookups",
      "SpeechRecognition external Google Web Speech call for audio file transcription",
      "Initial CDN weight downloads for optional browser WebLLM & CrossEncoder caching",
      "Google Fonts loading in the Next.js frontend typography setup",
    ],
    technologies: ["DuckDuckGo Search (ddgs)", "SpeechRecognition", "CDN Weights", "Google Fonts"],
    considerations: [
      "Zero third-party user analytics or telemetry trackers exist in either frontend or backend.",
    ],
  },
];

export const INTENT_CLASSES: IntentClassSpec[] = [
  {
    id: "DIRECT_LLM",
    label: "Direct LLM",
    examplePrompt: "Explain what SQLite WAL mode does in two concise bullets.",
    routeTarget: "Bypass Handler",
    bypassName: "Single-Pass Chat Response",
    routeSummary:
      "Skips ChromaDB document lookup and agent tool prompts to stream conversational answers directly.",
  },
  {
    id: "RAG_QUERY",
    label: "RAG Query",
    examplePrompt: "Summarize section 3 from the second uploaded document.",
    routeTarget: "Bypass Handler",
    bypassName: "Single-Pass Document RAG",
    routeSummary:
      "Resolves filename, ordinal, or recent-context references, retrieves relevant chunks, checks confidence thresholds, and streams grounded synthesis.",
  },
  {
    id: "TOOL_CALL",
    label: "Tool Call / Compute",
    examplePrompt: "Calculate compound returns or inspect local project documents.",
    routeTarget: "Conditional Bypass / OTPAR",
    bypassName: "Fast-Path Bypass → or OTPAR Agent Loop",
    routeSummary:
      "Routes straightforward math or weather/news lookups cleanly via bypass handlers while delegating multi-step tool tasks to the OTPAR loop.",
  },
  {
    id: "ACTION_REQUEST",
    label: "Action Request",
    examplePrompt: "Clear all documents in this workspace or draft a structured memo.",
    routeTarget: "HITL Bypass / Direct",
    bypassName: "Approval-Gated Action / Template Response",
    routeSummary:
      "Requires explicit human approval for destructive workspace clears, streams structured drafts directly, and declines unsupported OS requests.",
  },
  {
    id: "MEMORY_OP",
    label: "Memory Operation",
    examplePrompt: "Remember that I prefer concise tabular architectural summaries.",
    routeTarget: "Bypass Handler",
    bypassName: "Long-Term Memory Coordinator",
    routeSummary:
      "Handles memorize, recall, and forget intents behind sensitive-credential checks without invoking an agent loop.",
  },
  {
    id: "META",
    label: "Meta / Inventory",
    examplePrompt: "List all documents uploaded to this project.",
    routeTarget: "Bypass Handler",
    bypassName: "Direct Workspace Inventory",
    routeSummary:
      "Resolves workspace document listings directly from SQLite metadata without burning an inference pass.",
  },
];

export const REPRESENTATIVE_BYPASSES: BypassRouteSpec[] = [
  {
    name: "Direct LLM",
    trigger: "General conceptual questions & greetings",
    mechanism: "Streams directly from the language model with minimal system framing.",
    benefit: "Avoids unnecessary vector queries and agent loop latency.",
  },
  {
    name: "Math Evaluation",
    trigger: "Arithmetic expressions & whitelisted math calls",
    mechanism: "Detects pure calculation intents and computes deterministic numerical results immediately.",
    benefit: "Eliminates multi-step reasoning turns for basic math.",
  },
  {
    name: "Memory Store / Recall",
    trigger: "Explicit remember, recall, or forget requests",
    mechanism: "Routes directly into long-term ChromaDB memory behind credential-pattern filtering.",
    benefit: "Keeps personal preference updates fast and predictable.",
  },
  {
    name: "Document Deletion",
    trigger: "Workspace document purge commands",
    mechanism: "Pauses behind human-in-the-loop approval before deleting indexed workspace records.",
    benefit: "Prevents irreversible cleanup without explicit consent.",
  },
  {
    name: "Single-Pass RAG",
    trigger: "Document-grounded synthesis queries",
    mechanism: "Combines semantic chunk lookup, optional CrossEncoder reranking, and grounded streaming.",
    benefit: "Delivers source-backed document answers without iterative overhead.",
  },
  {
    name: "Web Search",
    trigger: "Fresh news or weather lookups",
    mechanism: "Executes DuckDuckGo snippet retrieval and summarizes results concisely.",
    benefit: "Supplies external context cleanly when explicitly queried.",
  },
];

export const OTPAR_PHASES: OtparPhaseSpec[] = [
  {
    id: "OBSERVE",
    index: "01",
    title: "Observe",
    summary: "Constructs workspace context once prior to Iteration 0 and manages token budgets.",
    implementationDetail:
      "Aggregates short-term history, long-term facts, episodic summaries, and active document chunks within an 8,192-token window ceiling before reasoning begins.",
    boundaryNote: "Context assembly runs once up front to avoid redundant embedding calls during iteration.",
  },
  {
    id: "THINK",
    index: "02",
    title: "Think",
    summary: "Prompts the model with structured JSON schemas embedded directly into instructions.",
    implementationDetail:
      "Requests structured JSON choosing either a final grounded answer or a single tool call—paired with model-level planning context rather than native schema overhead.",
    boundaryNote: "Structured JSON prompting keeps consumer CPU execution fast across small local models.",
  },
  {
    id: "ACT",
    index: "03",
    title: "Act",
    summary: "Validates tool risk levels, repetition limits, and approval status before dispatch.",
    implementationDetail:
      "Executes at most one tool per step under strict risk gating and repetition bounds, updating internal agent state cleanly even though the UI bar tracks coarse stages.",
    boundaryNote: "Repetition bounds interrupt identical retry loops automatically to preserve responsiveness.",
  },
  {
    id: "REFLECT",
    index: "04",
    title: "Reflect",
    summary: "Evaluates task completion or proceeds safely up to the 8-iteration hard limit.",
    implementationDetail:
      "Records completed task outcomes, tools used, and summaries back into SQLite episodic memory once synthesis concludes.",
    boundaryNote: "Hard iteration bounds prevent open-ended autonomous runaway execution.",
  },
];

export const MEMORY_TIERS: MemoryTierSpec[] = [
  {
    id: "stm",
    tier: "01 · Short-Term Memory",
    storage: "Recent Session Window (Last 5 turns)",
    role: "Preserves conversational flow and immediate follow-up continuity within the active thread.",
    designNote: "Trimmed dynamically alongside workspace context to stay inside model token limits.",
  },
  {
    id: "working",
    tier: "02 · Working Memory",
    storage: "Per-Task AgentState Buffer",
    role: "Accumulates intermediate observations and tool outputs across iterations without re-querying disk stores.",
    designNote: "Bounded progress summaries prevent prompt bloat across multi-step reasoning.",
  },
  {
    id: "ltm",
    tier: "03 · Long-Term Memory",
    storage: "Persistent ChromaDB Vector Store",
    role: "Stores durable semantic user facts and preferences behind credential-filtering guards.",
    designNote: "Embedding generation runs when connected to the configured Ollama embedding model.",
  },
  {
    id: "episodic",
    tier: "04 · Episodic Memory",
    storage: "Local SQLite Relational Store",
    role: "Logs historical tasks, utilized tools, and task outcomes surfaced in the Memory Cortex view.",
    designNote: "Supports keyword recall and inspection inside Memory Cortex.",
  },
];

export const RAG_PIPELINE_STEPS: RagStageSpec[] = [
  {
    step: "01",
    title: "Upload or Watched Folder",
    detail: "Ingests PDF, DOCX, PPTX, spreadsheets, text, OCR, or audio assets through manual upload or watched folders.",
    designRole: "Unified Multi-Format Entry",
  },
  {
    step: "02",
    title: "Structural Chunking",
    detail: "Segments Markdown structure while preserving headings, code blocks, lists, and section labels.",
    designRole: "Context-Preserving Splits",
  },
  {
    step: "03",
    title: "Local Vector Indexing",
    detail: "Generates local document embeddings and writes chunk vectors into project-scoped ChromaDB collections.",
    designRole: "Workspace Retrieval Store",
  },
  {
    step: "04",
    title: "Reference & MRU Resolution",
    detail: "Resolves explicit filenames, ordinal mentions ('second document'), fuzzy name matches, and recent pronoun references.",
    designRole: "Natural Follow-Up Routing",
  },
  {
    step: "05",
    title: "Reranking & Retrieval Guard",
    detail: "Scores vector distance and applies optional CrossEncoder reranking alongside retrieval guards on scoped file misses.",
    designRole: "Precision & Hallucination Restraint",
  },
  {
    step: "06",
    title: "Token-Budget Assembly",
    detail: "Merges prioritized document chunks with four-tier memory under budget constraints before model generation.",
    designRole: "Bounded Prompt Composition",
  },
];

export const EXECUTION_LIFECYCLE_STEPS: ExecutionLifecycleStep[] = [
  {
    step: 1,
    id: "intent",
    title: "User Intent",
    conceptTag: "Intent Routing & Scoping",
    detail: "Requests requiring multi-step filesystem, search, or compute actions route into the bounded OTPAR loop.",
  },
  {
    step: 2,
    id: "selection",
    title: "Tool Selection",
    conceptTag: "Single-Tool Proposal",
    detail: "The model proposes one named tool and JSON argument payload per reasoning iteration rather than batching unreviewed chains.",
  },
  {
    step: 3,
    id: "risk",
    title: "Risk Classification",
    conceptTag: "SAFE · MODERATE · RISKY",
    detail: "The tool registry evaluates the declared risk tier, distinguishing low-risk reads from persistent state-changing operations.",
  },
  {
    step: 4,
    id: "approval",
    title: "Approval When Appropriate",
    conceptTag: "Human-in-the-Loop Gate",
    detail: "Sensitive actions classified as RISKY pause asynchronous execution via SSE until explicit user approval is received within a bounded window.",
  },
  {
    step: 5,
    id: "execution",
    title: "Controlled Execution",
    conceptTag: "Explicit Boundaries",
    detail: "Approved file writes target the confined agent_output/ directory, while computational scripts execute under constrained in-process boundaries.",
  },
  {
    step: 6,
    id: "delivery",
    title: "Result Delivery",
    conceptTag: "Sanitized Observation",
    detail: "Execution outputs are truncated, sanitized against credential patterns, and returned cleanly to the model as a structured observation.",
  },
  {
    step: 7,
    id: "traceability",
    title: "Activity Traceability",
    conceptTag: "Episodic & Loop Bounds",
    detail: "Completed tool history feeds episodic memory, while repetition guards stop stalled identical tool loops automatically.",
  },
];

export const TRUST_SCENARIOS: TrustScenarioSpec[] = [
  {
    id: "write_file_hitl",
    label: "Sensitive Action: File Write",
    toolName: "write_file",
    riskLevel: "RISKY",
    promptExample: "Save the synthesized architecture memo as astra_notes.md.",
    requiresApproval: true,
    tripsLoopGuard: false,
    stepOutcomes: {
      1: "Multi-step request enters controlled agent execution.",
      2: "Agent proposes write_file({ filename: 'astra_notes.md', content: '# Architecture...' }).",
      3: "Tool registry tags write_file as RiskLevel.RISKY because it mutates workspace disk.",
      4: "Execution pauses for explicit user approval via SSE before modifying disk.",
      5: "Waiting on user decision to unlock controlled write execution.",
      6: "Select Simulate Approve or Simulate Reject below to observe result handling.",
      7: "Approval state determines whether agent_output/ receives the file and what observation is recorded.",
    },
    approvedOutcome:
      "User approved -> File output normalizes the target filename and writes inside the scoped agent_output/ directory, returning confirmation and updating episodic trace.",
    rejectedOutcome:
      "User rejected (or confirmation window expired) -> Disk remains unchanged; a structured denial observation returns to the agent so it adapts respectfully.",
  },
  {
    id: "python_execution",
    label: "Computed Script: Python Execution",
    toolName: "python_executor",
    riskLevel: "MODERATE",
    promptExample: "Compute compound growth metrics using a small Python snippet.",
    requiresApproval: false,
    tripsLoopGuard: false,
    stepOutcomes: {
      1: "Computational prompt routes to analytical tool execution.",
      2: "Agent proposes python_executor with a targeted numerical snippet.",
      3: "Registry tags python_executor as RiskLevel.MODERATE (logged computational step).",
      4: "No interactive HITL disk-mutation pause required for moderate compute tier.",
      5: "Static AST checks screen out imports and restricted constructs before compilation under stripped builtins inside an in-process thread boundary.",
      6: "Sanitized computational output returns cleanly to the agent context.",
      7: "Tool usage and task summary record into episodic memory.",
    },
    approvedOutcome: "MODERATE tier proceeds through static AST and restricted evaluation checks automatically.",
    rejectedOutcome: "No HITL pause triggered on MODERATE tier.",
  },
  {
    id: "repetition_guard",
    label: "Repetition Guard: Loop Bound",
    toolName: "document_search",
    riskLevel: "SAFE",
    promptExample: "Agent repeats identical search arguments across multiple iterations.",
    requiresApproval: false,
    tripsLoopGuard: true,
    stepOutcomes: {
      1: "Ongoing multi-step task evaluates prior observations.",
      2: "Model proposes an identical document lookup for the third consecutive time.",
      3: "Low-risk tool tier classified SAFE, shifting focus to iteration stability.",
      4: "Loop guard intervenes before wasting another compute cycle on identical arguments.",
      5: "Downstream dispatch skipped cleanly to keep CPU inference bounded.",
      6: "Accumulated working-memory findings assemble into a transparent final response.",
      7: "Trace marks loop termination so execution stays predictable on consumer hardware.",
    },
    approvedOutcome: "Iteration stopped cleanly by repetition guard prior to redundant tool execution.",
    rejectedOutcome: "Iteration stopped cleanly by repetition guard prior to redundant tool execution.",
  },
];

export const REGISTERED_TOOLS: RegisteredToolSpec[] = [
  { name: "web_search", risk: "SAFE", role: "DuckDuckGo live snippet lookup", boundaryNote: "External network lookup" },
  { name: "system_info", risk: "SAFE", role: "OS, clock, disk & cwd telemetry", boundaryNote: "Read-only environment status" },
  { name: "read_file", risk: "SAFE", role: "Reads size-bounded local text files", boundaryNote: "Read-only inspection" },
  { name: "list_directory", risk: "SAFE", role: "Lists directory contents up to cap", boundaryNote: "Read-only directory view" },
  { name: "document_search", risk: "SAFE", role: "Project ChromaDB + CrossEncoder RAG", boundaryNote: "Scoped workspace retrieval" },
  { name: "memorize", risk: "SAFE", role: "Stores durable semantic facts", boundaryNote: "Filtered against credential terms" },
  { name: "recall_memory", risk: "SAFE", role: "Retrieves stored workspace facts", boundaryNote: "Semantic vector recall" },
  { name: "vision_ocr", risk: "SAFE", role: "Image text extraction via local Tesseract", boundaryNote: "Requires local Tesseract binary" },
  { name: "audio_transcription", risk: "SAFE", role: "Transcribes WAV/MP3 speech clips", boundaryNote: "Uses SpeechRecognition external API" },
  { name: "python_executor", risk: "MODERATE", role: "Constrained in-process Python evaluation", boundaryNote: "AST & RestrictedPython boundary" },
  { name: "doc_intelligence", risk: "MODERATE", role: "Generates .docx / .pptx / .xlsx artifacts", boundaryNote: "Outputs to workspace exports/" },
  { name: "write_file", risk: "RISKY", role: "Writes text artifacts to disk", boundaryNote: "HITL gated + agent_output/ scoped" },
];

export const PYTHON_BOUNDARY_SPECS = {
  staticLayerTitle: "Static Pre-Execution Screening (AST)",
  staticLayerChecks: [
    "Parses code with Python's AST before compilation to screen out module imports",
    "Rejects global/nonlocal rebinding, async constructs, and dunder attribute chains",
    "Bounds large literal repetition expressions to restrain runaway memory allocation",
  ],
  runtimeLayerTitle: "Restricted Evaluation & Output Hygiene",
  runtimeLayerChecks: [
    "Compiles via RestrictedPython with a minimal whitelist of built-in helpers",
    "Executes inside a timed in-process thread to keep UI streaming responsive",
    "Redacts credential-like patterns and truncates oversized strings in returned results",
  ],
  accurateScopeNote:
    "Designed as a constrained in-process execution boundary for lightweight agent utilities—not an isolated OS container or hardware-level sandbox.",
};

export const BACKGROUND_AUTOMATION = {
  watcherSpecs: [
    { label: "Observer Engine", value: "Watchdog file observer per configured workspace directory" },
    { label: "Change Debounce", value: "2-second coalescing window avoids premature partial file reads" },
    { label: "Content Deduplication", value: "SHA-256 checksum comparison skips unchanged files cleanly" },
    { label: "Deletion Grace Window", value: "30-second soft-delete period before pruning vectors from ChromaDB" },
  ],
  schedulerSpecs: [
    { label: "Cron Orchestration", value: "APScheduler recurring prompts configured via standard 5-field cron schedules" },
    { label: "Session Isolation", value: "Executes background tasks inside dedicated isolated session contexts" },
    { label: "Workflow Integration", value: "Bridges repeatable multi-step user workflows onto automated schedules" },
    { label: "Sleep / Wake Memory", value: "Unloads Ollama weights during idle timeouts and pre-warms models on wake" },
  ],
};

export const ARCHITECTURAL_DECISIONS: ArchitecturalDecisionSpec[] = [
  {
    number: "01",
    title: "Local-First Inference & Optional Browser WebGPU Fallback",
    approach: "Primary FastAPI + Ollama local orchestration paired with opt-in WebLLM WebGPU inference",
    rationale:
      "Keeps workspace files, RAG vectors, and persistence local while offering a standalone in-browser model option when no local daemon is running.",
    tradeoff:
      "Browser WebGPU prioritizes portability for standalone chat and intentionally omits backend RAG, multi-tier memory, and filesystem tools.",
  },
  {
    number: "02",
    title: "Query-Aware Routing Before Iterative Agent Loops",
    approach: "Regex classification + fast-path bypasses + prompt-embedded JSON schemas in OTPAR",
    rationale:
      "Reserves iterative multi-turn reasoning strictly for complex tasks while prompt-embedded JSON avoids native schema slowdowns on CPU-bound 3B models.",
    tradeoff:
      "Requires clear loop bounds and repetition guards alongside carefully tuned routing patterns.",
  },
  {
    number: "03",
    title: "Retrieval-Backed Four-Tier Memory & Pre-Loop Context",
    approach: "Assemble STM, Working, LTM, Episodic, and document context once prior to Iteration 0",
    rationale:
      "Maintains continuity across documents and past runs while preventing redundant embedding calls across intermediate loop steps.",
    tradeoff:
      "Prioritizes token-budget predictability and speed by injecting summarized context up front.",
  },
  {
    number: "04",
    title: "Explicit Human Approval for Sensitive Operations",
    approach: "Tiered SAFE / MODERATE / RISKY classification with SSE pause for disk writes",
    rationale:
      "Prevents autonomous language-model outputs from silently modifying local workspace files or purging document indices without confirmation.",
    tradeoff:
      "Adds an intentional confirmation pause before sensitive actions complete.",
  },
  {
    number: "05",
    title: "Background Automation with Resource-Aware Sleep/Wake",
    approach: "SQLite WAL concurrency, Watchdog soft-delete, APScheduler cron jobs & idle VRAM release",
    rationale:
      "Allows automated document indexing and scheduled tasks on single-user hardware without keeping heavy model weights permanently resident in memory.",
    tradeoff:
      "Waking from sleep introduces initial model reload latency in exchange for lower idle resource usage.",
  },
];

export const ASTRA_SCOPE_AND_DIRECTION = {
  summary:
    "ASTRA-OS (v0.5.1) is a single-user, local-first AI assistant prototype designed around inspectable orchestration, persistent workspace memory, background automation, and explicit approval boundaries on consumer hardware.",
  currentScope: [
    "FastAPI backend + Next.js / Zustand cockpit unifying multi-project chat, Neural Agent views, Memory Cortex, Knowledge Base, Scheduler, and Command Palette navigation.",
    "Local persistence through SQLite (WAL) and ChromaDB, paired with local Ollama inference adapters and an opt-in browser WebGPU path.",
    "Clear distinction between local workspace operations and external opt-in capabilities (DuckDuckGo search, speech-to-text API, and initial WebGPU model weights).",
  ],
  futureDirection: [
    "Stronger OS- or container-level isolation for programmatic code and command execution tools.",
    "Fully local speech-to-text and broader offline multimodal pipelines so no audio call leaves the host.",
    "Finer-grained per-tool permission policies, expanded workflow automation triggers, and streamlined background telemetry.",
  ],
};

export const EXISTING_VISUAL_GALLERY = [
  {
    id: "command_palette",
    title: "Cmd+K Global Command Palette",
    src: "/images/projects/astra-os/command_pallete.jpeg",
    alt: "ASTRA-OS Cmd+K command palette overlay for rapid view navigation across Command Center, Neural Agent, Memory Cortex, Knowledge Base, and Telemetry Feed",
    caption:
      "Global Cmd+K keyboard navigation overlay spanning Command Center, Neural Agent, Memory Cortex, Knowledge Base, and Telemetry.",
    aspectClass: "aspect-[1366/617]",
  },
];

export const PENDING_CAPTURE_SLOTS: PendingCaptureSlotSpec[] = [
  {
    id: "VIS-01",
    title: "Cold Boot Diagnostic Overlay",
    sourceView: "Boot Sequence Overlay",
    scenario: "Fresh session initialization prior to entering the Command Center.",
    purpose: "Reserved slot for runtime startup capture.",
  },
  {
    id: "VIS-02",
    title: "Multi-Intent / RAG Answer + Thought Drawer",
    sourceView: "Conversational Workspace",
    scenario: "Source-grounded RAG reply with expanded reasoning drawer alongside WebGPU option.",
    purpose: "Reserved slot for live local inference session.",
  },
  {
    id: "VIS-03",
    title: "Human Approval Prompt (Live Pause)",
    sourceView: "Neural Agent + Approval Gate",
    scenario: "Interactive approval prompt pausing a file-write action prior to execution.",
    purpose: "Reserved slot illustrating live consent flow.",
  },
  {
    id: "VIS-04",
    title: "Live Document Ingestion Progress",
    sourceView: "Document Manager",
    scenario: "Streaming chunking and vector indexing feedback on document upload.",
    purpose: "Reserved slot for live ingestion capture.",
  },
  {
    id: "VIS-05",
    title: "Background Telemetry Feed",
    sourceView: "Execution & Background Feed",
    scenario: "Activity feed displaying scheduled tasks, approvals, and ingestion events.",
    purpose: "Reserved slot for background workflow observability.",
  },
  {
    id: "VIS-06",
    title: "Sleep Mode + Active Folder Watcher",
    sourceView: "System Settings",
    scenario: "Idle sleep state displayed alongside active watched workspace folders.",
    purpose: "Reserved slot for hardware lifecycle & auto-indexing capture.",
  },
];
