export interface ImMediaSlot {
  id:
    | "IM-IMG-01"
    | "IM-IMG-02"
    | "IM-IMG-03"
    | "IM-IMG-04"
    | "IM-IMG-05"
    | "IM-IMG-06"
    | "IM-IMG-07"
    | "IM-VID-01";
  kind: "image" | "video-slot";
  title: string;
  target: string;
  src?: string;
  alt: string;
  caption: string;
  aspectClass: string;
  portrait?: boolean;
  missingNote?: string;
}

export interface ArchLayerTier {
  id: string;
  layerLabel: string;
  title: string;
  items: { name: string; role: string }[];
}

export interface RealtimeModeSpec {
  id: "ws_connected" | "ws_lost";
  label: string;
  badgeText: string;
  summary: string;
  timeline: {
    step: string;
    actor: string;
    detail: string;
  }[];
  caveat: string;
}

export type BookingStateId =
  | "PENDING"
  | "ASSIGNED"
  | "ON_THE_WAY"
  | "ARRIVED"
  | "IN_PROGRESS"
  | "COMPLETED"
  | "CANCELLED";

export interface FsmStateSpec {
  id: BookingStateId;
  order: string;
  label: string;
  category: "Entry" | "Active (Mechanic Required)" | "Terminal";
  timestampsSet: string;
  allowedGenericTargets: BookingStateId[];
  dedicatedActions: string[];
  notes: string;
}

export interface FsmGuardExample {
  id: "generic_assign" | "capacity_limit" | "happy_path";
  label: string;
  actionSummary: string;
  expectedOutcome: string;
  statusContext: string;
  explanation: string;
}

export const IM_META = {
  slug: "instant-mechanic",
  title: "Instant Mechanic LiveOps",
  subtitle: "State-Machine Dispatch Cockpit & Real-Time Operations Engine",
  description:
    "A full-stack roadside assistance dispatch cockpit that coordinates booking lifecycles, mechanic capacity, SLA attention, and real-time operational updates through a transactional backend and responsive operator interface.",
  evaluationContext: [
    "Full-Stack Engineering Assignment",
    "Backend-Focused Implementation",
    "Independently Implemented Technical Evaluation",
    "AI-Assisted Initial Scaffolding · Manual Architectural Review",
  ],
  attributionNote:
    "Completed as a company-assigned technical evaluation for a role application at Instant Mechanic—presented strictly as an engineering evaluation prototype rather than commercial production work or employment.",
  stack: [
    "Django",
    "Django REST Framework",
    "Django Channels",
    "Daphne ASGI",
    "PostgreSQL",
    "React",
    "TypeScript",
  ],
  repoUrl: "https://github.com/Chandradeep05/instant-mechanic-assignment",
  liveDemoUrl: "https://instant-mechanic-assignment-ten.vercel.app/",
} as const;

export const IM_MEDIA_SLOTS: Record<ImMediaSlot["id"], ImMediaSlot> = {
  "IM-IMG-01": {
    id: "IM-IMG-01",
    kind: "image",
    title: "Overview & Requires Attention Cockpit",
    target: "Overview Tab · Synthetic Seed Data · LIVE (WS)",
    src: "/images/projects/instant-mechanic/overview.png",
    alt: "Instant Mechanic LiveOps overview dashboard displaying CRITICAL, HIGH, and WARNING Requires Attention cards alongside green LIVE (WS) WebSocket indicator",
    caption:
      "IM-IMG-01 · Captured live at instant-mechanic-assignment-ten.vercel.app (synthetic seed data) — Requires Attention queue with green LIVE (WS) indicator connected to Daphne ASGI.",
    aspectClass: "aspect-[16/10]",
  },
  "IM-IMG-02": {
    id: "IM-IMG-02",
    kind: "image",
    title: "Booking Detail & Dispatch Audit Trail",
    target: "BookingDetailModal · Synthetic Ticket BK-1731",
    src: "/images/projects/instant-mechanic/booking-detail.png",
    alt: "Instant Mechanic BookingDetailModal for synthetic booking BK-1731 displaying customer details, ₹1,365.00 service fee, and 6-step status history",
    caption:
      "IM-IMG-02 · BookingDetailModal showing synthetic ticket BK-1731, INR currency formatting (₹1,365.00), IST timestamps, and chronological Status History & Dispatch Audit Trail.",
    aspectClass: "aspect-[16/10]",
  },
  "IM-IMG-03": {
    id: "IM-IMG-03",
    kind: "image",
    title: "Operations Analytics & Trends",
    target: "Analytics Tab · Recharts + IST Aggregation",
    src: "/images/projects/instant-mechanic/analytics.png",
    alt: "Instant Mechanic Analytics view showing Status Breakdown donut percentages and Services & Category Breakdown horizontal bar chart alongside Bookings Over Time and Completed Revenue axes",
    caption:
      "IM-IMG-03 · Operations Analytics — Status Breakdown and Services Breakdown populated from seeded totals (7D rolling axes read ₹0 when seed dates fall outside the trailing 7-day window).",
    aspectClass: "aspect-[16/10]",
  },
  "IM-IMG-04": {
    id: "IM-IMG-04",
    kind: "image",
    title: "Paginated Bookings & Dispatch Table",
    target: "Bookings Tab · Search, Status Filters & CSV Export",
    src: "/images/projects/instant-mechanic/bookings.png",
    alt: "Instant Mechanic paginated Bookings table showing search, status filters, + New Booking CTA, Export CSV, mechanic assignments, and ₹ amounts",
    caption:
      "IM-IMG-04 · Server-paginated Bookings & Dispatch table with search, status/service filters, modal creation trigger, and CSV export.",
    aspectClass: "aspect-[16/10]",
  },
  "IM-IMG-05": {
    id: "IM-IMG-05",
    kind: "image",
    title: "Mechanics Workload Fleet",
    target: "Mechanics Tab · Derived Status & Active Job Load",
    src: "/images/projects/instant-mechanic/mechanics.png",
    alt: "Instant Mechanic fleet table listing operational status pills (Available, Assigned, On Job, On Break, Offline), IDLE/ACTIVE workload tiers, and active job counts",
    caption:
      "IM-IMG-05 · Derived mechanic operational states, workload tier badges, and direct clickable links to active primary bookings.",
    aspectClass: "aspect-[16/10]",
  },
  "IM-IMG-06": {
    id: "IM-IMG-06",
    kind: "image",
    title: "Responsive Mobile Dispatch Cockpit",
    target: "Mobile Overview · 390×844 Viewport",
    src: "/images/projects/instant-mechanic/mobile-overview.png",
    alt: "Instant Mechanic responsive mobile cockpit at 390x844 showing scrollable navigation tabs, LIVE (WS) pill, and stacked CRITICAL/HIGH attention cards",
    caption:
      "IM-IMG-06 · 390×844 mobile viewport showing scrollable navigation tabs, LIVE (WS) connection badge, and stacked Requires Attention cards.",
    aspectClass: "aspect-[390/844]",
    portrait: true,
  },
  "IM-IMG-07": {
    id: "IM-IMG-07",
    kind: "image",
    title: "Customer Directory & Multi-Vehicle LTV",
    target: "Customers Tab · Subquery Lifetime Value Isolation",
    src: "/images/projects/instant-mechanic/customers.png",
    alt: "Instant Mechanic Customer Directory showing synthetic customers with multiple registered vehicles paired with accurate LIFETIME SPEND in INR",
    caption:
      "IM-IMG-07 · Customer Directory illustrating multi-vehicle owners (e.g., two vehicle pills per customer) alongside Subquery-isolated lifetime spend in INR.",
    aspectClass: "aspect-[16/10]",
  },
  "IM-VID-01": {
    id: "IM-VID-01",
    kind: "video-slot",
    title: "Real-Time Update Sequence (10–15s Motion Loop)",
    target: "Overview + Notification Banner · Video Capture Slot",
    alt: "Reserved video capture slot for 10 to 15 second real-time WebSocket update sequence",
    caption:
      "IM-VID-01 · Reserved Motion Slot — 10–15s screen recording slot demonstrating live booking advancement and cross-tab alert updates without manual refresh.",
    aspectClass: "aspect-[16/10]",
    missingNote:
      "Static UI screenshots IM-IMG-01 through IM-IMG-07 were captured live; motion clip IM-VID-01 remains a replaceable recording slot.",
  },
};

export const OPERATIONAL_PROBLEMS = [
  {
    index: "01",
    title: "Surfacing SLA Exceptions Immediately",
    detail:
      "Dispatchers reviewing long booking tables need unassigned or stalled requests (such as waiting past 15 minutes or overdue ETAs) highlighted immediately rather than buried in pagination.",
  },
  {
    index: "02",
    title: "Respecting Availability & Four-Job Capacity",
    detail:
      "Concurrent operator dispatches must verify that a technician is both AVAILABLE and holding fewer than 4 active jobs under transaction locks before committing an assignment.",
  },
  {
    index: "03",
    title: "Preserving Valid Domain State Transitions",
    detail:
      "Loosely guarded status updates risk orphaned active bookings missing an assigned mechanic or completed tickets missing completion timestamps.",
  },
  {
    index: "04",
    title: "Updating Multiple Operators Post-Commit",
    detail:
      "Broadcasting events before a database commit leaks phantom updates on rollbacks; connected browsers need timely WebSocket refreshes only after state is durable, with automatic polling recovery.",
  },
  {
    index: "05",
    title: "Accurate Customer LTV Across Multiple Vehicles",
    detail:
      "Naive ORM joins combining a customer's multiple registered vehicles and completed bookings multiply lifetime spend figures across join rows.",
  },
];

export const ARCHITECTURE_TIERS: ArchLayerTier[] = [
  {
    id: "browser",
    layerLabel: "Layer 01 · Client Tier",
    title: "Browser SPA & Connection Manager",
    items: [
      { name: "React & TypeScript SPA", role: "Five-tab dispatch interface (Overview, Bookings, Analytics, Mechanics, Customers) and detail modals" },
      { name: "Axios REST Client", role: "Dispatches validated booking creation, mechanic assignment, and lifecycle transitions" },
      { name: "WebSocket Client", role: "Subscribes to live operational events with monotonic generation tracking" },
      { name: "Polling Fallback", role: "Switches cleanly to 12-second REST refresh cadence if WebSocket transport disconnects" },
    ],
  },
  {
    id: "backend",
    layerLabel: "Layer 02 · Application Tier",
    title: "Django, DRF, ASGI & Domain Services",
    items: [
      { name: "Django & DRF Views", role: "Validates serializer input contracts and delegates state mutations to service methods" },
      { name: "Daphne ASGI Runtime", role: "Serves both HTTP REST endpoints and WebSocket upgrade routes cleanly" },
      { name: "BookingService & DashboardService", role: "Enforces state-machine locks, capacity limits, 4-rule SLA attention, and IST analytics" },
      { name: "Django Channels + OperationsConsumer", role: "Broadcasts committed lifecycle updates to connected browser listeners" },
    ],
  },
  {
    id: "data",
    layerLabel: "Layer 03 · Persistence & Messaging Tier",
    title: "Relational Schema & Channel Transport",
    items: [
      { name: "PostgreSQL", role: "Primary relational store for customers, vehicles, mechanics, service categories, bookings, and status logs" },
      { name: "Constraints & Ownership Trigger", role: "Enforces positive amounts, active-status mechanic presence, timestamps, and customer-vehicle matching" },
      { name: "Redis Channels / In-Memory Layer", role: "Uses RedisChannelLayer when REDIS_URL is configured; otherwise falls back to documented InMemoryChannelLayer" },
    ],
  },
];

export const DATA_PATHS = [
  {
    name: "Transactional Command Path",
    flow: "React → REST → Serializer Validation → BookingService → transaction.atomic() → PostgreSQL",
    summary:
      "All mutations validate input shape upfront, lock affected booking/mechanic rows separately inside a transaction, persist domain timestamps and status history, and commit before returning JSON.",
  },
  {
    name: "Post-Commit Event Path & Polling Recovery",
    flow: "Database Commit → transaction.on_commit() → Channels → OperationsConsumer → Connected Browser",
    summary:
      "Real-time broadcasts fire only after PostgreSQL commits—never inside an uncommitted block. While Channels publication is best-effort (not a guaranteed delivery broker), clients detect drops and recover through 12s HTTP polling and 30s WebSocket recovery attempts.",
  },
];

export const LIFECYCLE_DETAILS = {
  flowString: "PENDING → ASSIGNED → ON_THE_WAY → ARRIVED → IN_PROGRESS → COMPLETED",
  cancellationNote: "Cancellation (CANCELLED) is permitted from applicable active states: PENDING, ASSIGNED, ON_THE_WAY, ARRIVED, and IN_PROGRESS.",
  highlights: [
    {
      title: "Why PENDING → ASSIGNED Excludes Generic Transitions",
      detail:
        "ALLOWED_TRANSITIONS omits ASSIGNED from PENDING so a generic status change can never produce an ASSIGNED booking with mechanic=NULL. Assignment requires a dedicated BookingService.assign_mechanic() call.",
    },
    {
      title: "Dedicated Capacity & Availability Validation",
      detail:
        "assign_mechanic() rejects COMPLETED/CANCELLED bookings, restricts reassignment to PENDING/ASSIGNED, verifies availability_status == 'AVAILABLE', and checks active_jobs < MAX_CONCURRENT_JOBS (4).",
    },
    {
      title: "Atomic Locking & PostgreSQL Nullable Outer-Join Nuance",
      detail:
        "Inside transaction.atomic(), BookingService locks Booking first without select_related('mechanic') because PostgreSQL forbids FOR UPDATE on the nullable side of an outer join. It then hydrates related records and acquires a separate select_for_update() lock on Mechanic.",
    },
    {
      title: "Status History & Database Constraints",
      detail:
        "Every assignment and transition records a BookingStatusHistory entry (previous/new status, timestamp, actor, notes), backed by database CheckConstraints (positive amounts, mechanic presence for active states, terminal timestamps) and a PostgreSQL vehicle-ownership trigger.",
    },
  ],
};

export const REALTIME_MODES: RealtimeModeSpec[] = [
  {
    id: "ws_connected",
    label: "1. WebSocket Connected",
    badgeText: "LIVE (WS)",
    summary:
      "Normal post-commit push synchronization when Daphne ASGI and Django Channels accept /ws/operations/ connections.",
    timeline: [
      {
        step: "01 · DB Commit",
        actor: "BookingService + PostgreSQL",
        detail: "Transaction commits updated booking state and BookingStatusHistory record.",
      },
      {
        step: "02 · on_commit Hook",
        actor: "transaction.on_commit()",
        detail: "Fires publish_booking_event() strictly after durable commit, avoiding phantom rollback pushes.",
      },
      {
        step: "03 · Group Fan-Out",
        actor: "Channels -> OperationsConsumer",
        detail: "Pushes event payload ('booking.created' / 'booking.assigned' / 'booking.updated') to liveops_channel.",
      },
      {
        step: "04 · Stale Guarded UI",
        actor: "useLiveOpsSocket (generationRef)",
        detail: "Verifies socket generation matches current ref, shows live alert banner, and triggers KPI/attention refresh.",
      },
    ],
    caveat:
      "Architecture walkthrough only — Channels delivery is best-effort and assumes single-worker InMemoryChannelLayer unless Redis is configured.",
  },
  {
    id: "ws_lost",
    label: "2. WebSocket Connection Lost",
    badgeText: "POLLING_FALLBACK",
    summary:
      "Bounded backoff and automatic polling continuity when network proxies or backend idle restarts drop the socket.",
    timeline: [
      {
        step: "01 · Close Detected",
        actor: "useLiveOpsSocket (generationRef)",
        detail: "Checks generationRef to ignore stale cleanup events from previously unmounted sockets.",
      },
      {
        step: "02 · Bounded Backoff",
        actor: "Retry Loop (Max 3 Attempts)",
        detail: "Attempts up to 3 WebSocket reconnects using capped exponential backoff before stepping down cleanly.",
      },
      {
        step: "03 · 12s Polling Fallback",
        actor: "Axios REST Refresh",
        detail: "Activates 12-second interval polling so dashboards continue receiving committed updates without socket storms.",
      },
      {
        step: "04 · 30s Recovery Probe",
        actor: "Recovery Timer",
        detail: "Schedules a WebSocket recovery attempt every 30 seconds to restore LIVE (WS) sync when transport recovers.",
      },
    ],
    caveat:
      "Demonstrates client-side recovery sequence from useLiveOpsSocket.ts without opening live external socket connections.",
  },
];

export const RELATIONAL_HIGHLIGHTS = {
  ltvTitle: "Isolating Customer LTV via Correlated Subquery & OuterRef",
  ltvProblem:
    "When a customer owns multiple vehicles and also places multiple bookings, aggregating vehicle counts and booking spend in the same ORM queryset causes SQL join row multiplication.",
  ltvSolution:
    "CustomerListView isolates completed-booking spend inside a correlated Subquery referencing OuterRef('pk'), returning exact INR totals regardless of how many vehicles the customer registers.",
  mechanicTitle: "Derived Mechanic Workload & Operational Status",
  mechanicSummary:
    "Rather than storing duplicate active_jobs counters that can drift during updates, MechanicSerializer derives operational_status (AVAILABLE, ASSIGNED, ON_JOB, BREAK, OFFLINE), workload_badge (IDLE to OVERLOADED), and primary active booking directly from prefetched booking querysets.",
};

export const ATTENTION_RULES = [
  {
    severity: "CRITICAL",
    rule: "Unassigned Booking > 15 Minutes",
    condition: "status == PENDING and elapsed time since created_at exceeds 15 minutes",
    action: "Prioritized first for immediate mechanic dispatch.",
  },
  {
    severity: "HIGH",
    rule: "Dispatch Delay > 10 Minutes",
    condition: "status == ASSIGNED and elapsed time since assigned_at exceeds 10 minutes without ON_THE_WAY",
    action: "Flags stalled handoffs between acceptance and technician departure.",
  },
  {
    severity: "WARNING",
    rule: "Overdue Estimated Arrival",
    condition: "status == ON_THE_WAY and current time passes estimated_arrival_at",
    action: "Highlights active field jobs trailing their +25 minute transit estimate.",
  },
  {
    severity: "WARNING",
    rule: "Mechanic Workload >= 4 Active Jobs",
    condition: "mechanic holds 4 or more concurrent active jobs",
    action: "Surfaces capacity saturation across the active technician roster.",
  },
];

export const ANALYTICS_IST_NOTE =
  "All day boundaries and analytical time buckets align explicitly to Asia/Kolkata (IST) via timezone.localtime() across 24h, 7d, and 30d views—avoiding midnight UTC attribution drift.";

export const FSM_STATES: FsmStateSpec[] = [
  {
    id: "PENDING",
    order: "01",
    label: "Pending",
    category: "Entry",
    timestampsSet: "created_at",
    allowedGenericTargets: ["CANCELLED"],
    dedicatedActions: ["assign_mechanic() -> ASSIGNED"],
    notes:
      "Initial booking creation state. Generic transitions permit only CANCELLED; moving to ASSIGNED requires assign_mechanic() with an available, under-capacity mechanic.",
  },
  {
    id: "ASSIGNED",
    order: "02",
    label: "Assigned",
    category: "Active (Mechanic Required)",
    timestampsSet: "assigned_at",
    allowedGenericTargets: ["ON_THE_WAY", "CANCELLED"],
    dedicatedActions: ["assign_mechanic() (reassignment permitted prior to travel)"],
    notes:
      "Requires non-null mechanic_id (backed by DB CheckConstraint). Dispatch must advance to ON_THE_WAY or reassign before travel begins.",
  },
  {
    id: "ON_THE_WAY",
    order: "03",
    label: "On The Way",
    category: "Active (Mechanic Required)",
    timestampsSet: "started_at, estimated_arrival_at (+25m)",
    allowedGenericTargets: ["ARRIVED", "CANCELLED"],
    dedicatedActions: [],
    notes: "Records dispatch departure timestamp and sets a default +25-minute ETA baseline.",
  },
  {
    id: "ARRIVED",
    order: "04",
    label: "Arrived",
    category: "Active (Mechanic Required)",
    timestampsSet: "arrived_at",
    allowedGenericTargets: ["IN_PROGRESS", "CANCELLED"],
    dedicatedActions: [],
    notes: "Marks field arrival at the customer's vehicle location.",
  },
  {
    id: "IN_PROGRESS",
    order: "05",
    label: "In Progress",
    category: "Active (Mechanic Required)",
    timestampsSet: "Retains active timestamps",
    allowedGenericTargets: ["COMPLETED", "CANCELLED"],
    dedicatedActions: [],
    notes: "Active repair execution; advances to terminal COMPLETED or CANCELLED.",
  },
  {
    id: "COMPLETED",
    order: "06",
    label: "Completed",
    category: "Terminal",
    timestampsSet: "completed_at (CheckConstraint required)",
    allowedGenericTargets: [],
    dedicatedActions: [],
    notes: "Terminal billing state. Further transitions or reassignments are rejected.",
  },
  {
    id: "CANCELLED",
    order: "07",
    label: "Cancelled",
    category: "Terminal",
    timestampsSet: "cancelled_at (CheckConstraint required)",
    allowedGenericTargets: [],
    dedicatedActions: [],
    notes: "Terminal state permitted from PENDING, ASSIGNED, ON_THE_WAY, ARRIVED, or IN_PROGRESS.",
  },
];

export const FSM_GUARD_EXAMPLES: FsmGuardExample[] = [
  {
    id: "happy_path",
    label: "Valid Assignment & Dispatch Progression",
    actionSummary: "POST /assign/ (AVAILABLE mechanic, active_jobs < 4) → PENDING advances cleanly to ASSIGNED",
    expectedOutcome: "200 OK · State Committed + on_commit Broadcast",
    statusContext: "Demonstrates normal path through BookingService.assign_mechanic() and ALLOWED_TRANSITIONS.",
    explanation:
      "Acquires separate row locks on Booking and Mechanic, verifies capacity (< 4) and availability, writes BookingStatusHistory, and schedules post-commit WebSocket notification.",
  },
  {
    id: "generic_assign",
    label: "Invalid Generic Transition: PENDING → ASSIGNED",
    actionSummary: "POST /transition/ { status: 'ASSIGNED' } directly on a PENDING booking",
    expectedOutcome: "409 CONFLICT (INVALID_STATUS_TRANSITION)",
    statusContext: "Documented 409 response verified in exceptions.py & BookingService.transition_booking().",
    explanation:
      "Blocked because 'ASSIGNED' is intentionally absent from ALLOWED_TRANSITIONS['PENDING']. Allowing it directly would risk creating an ASSIGNED booking without selecting a valid mechanic.",
  },
  {
    id: "capacity_limit",
    label: "Capacity Guard: Mechanic at 4 / 4 Active Jobs",
    actionSummary: "POST /assign/ targeting a mechanic holding MAX_CONCURRENT_JOBS (4)",
    expectedOutcome: "409 CONFLICT (MECHANIC_UNAVAILABLE)",
    statusContext: "Verified directly from BookingService.assign_mechanic() & MechanicUnavailableError (status 409).",
    explanation:
      "Inside the locked Mechanic transaction, active jobs count >= 4 raises MechanicUnavailableError (HTTP 409) and aborts without partial writes.",
  },
];

export const VERIFICATION_MATRIX = [
  {
    check: "Backend Automated Test Suite",
    result: "63 passed, 0 failed",
    scope: "Executed locally against Django's in-memory SQLite test database (not live PostgreSQL).",
  },
  {
    check: "Frontend TypeScript Check",
    result: "0 diagnostics (Exit 0)",
    scope: "Verified across React 18 and TypeScript 5.7 UI codebase.",
  },
  {
    check: "PostgreSQL 15 CI Configuration",
    result: "Configured in GitHub Actions",
    scope: "ci.yml defines live PostgreSQL 15 service + migrations + pytest; remote run logs were not queried.",
  },
  {
    check: "Frontend Production Build",
    result: "Not freshly rerun in audit",
    scope: "Defined in CI workflow; local audit verified TypeScript types without emitting dist/ artifacts.",
  },
];

export const KEY_DECISIONS = [
  {
    title: "Separate Row-Level Locking Around Nullable Relations",
    detail:
      "Locking Booking alone before hydrating nullable mechanic foreign keys satisfies PostgreSQL FOR UPDATE semantics while keeping concurrent assignments serialized.",
  },
  {
    title: "Multi-Layer Database CheckConstraints & PL/pgSQL Trigger",
    detail:
      "Reinforces service-layer transitions with database invariants for active-status mechanic presence, non-negative amounts, terminal timestamps, and vehicle-to-customer ownership.",
  },
  {
    title: "Commit-Aware WebSocket Event Publication",
    detail:
      "Binding group broadcasts inside transaction.on_commit() ensures connected operators never observe transient updates from rolled-back database transactions.",
  },
  {
    title: "Correlated Subquery Customer LTV Aggregation",
    detail:
      "Isolates booking spend summation via Subquery + OuterRef so customers with multiple registered vehicles never inflate lifetime revenue figures.",
  },
  {
    title: "CONN_MAX_AGE=0 for Connection Pooler Compatibility",
    detail:
      "Closes connections immediately after request handling when paired with transaction/session database poolers to avoid exhausting connection slots.",
  },
];

export const SCOPE_AND_FUTURE = {
  currentScope: [
    "Single-tenant roadside operational dispatch evaluation with intentionally omitted authentication and RBAC.",
    "Built-in interactive activity simulator (POST /api/v1/demo/simulate/) standing in for live technician mobile apps.",
    "Redis optional for Channels: defaults cleanly to single-process InMemoryChannelLayer when Redis is not provisioned.",
    "Zero claimed commercial dispatch volume, customer adoption metrics, or SLA uptime statistics.",
  ],
  nextSteps: [
    "Add session/token operator authentication and role-based dispatch authorization.",
    "Provision Redis Channels for multi-worker horizontal Daphne ASGI scaling.",
    "Incorporate geospatial coordinates and route-distance scoring into mechanic matching.",
    "Replace client-side demo simulation ticks with telemetry streamed from real technician mobile apps.",
  ],
};
