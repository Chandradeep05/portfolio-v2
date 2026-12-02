import React from "react";
import { AlertTriangle, CheckCircle2, Compass, Layers, ShieldAlert, ShieldCheck } from "lucide-react";
import {
  INNOVAHUB_DECISIONS,
  INNOVAHUB_MEDIA_SLOTS,
  INNOVAHUB_PROBLEMS,
  VERIFICATION_AND_GAPS,
} from "@/data/innovahub";
import { ApertureMedia } from "@/components/motion/ApertureMedia";
import { IhDatabaseSchemaPanel, IhSystemArchitectureDiagram } from "./IhArchitectureDiagrams";
import { IhScreenshotFrame } from "./IhScreenshotFrame";
import { BulkDispatchExplorer, CoordinateMapperExplorer } from "./DocEngineExplorers";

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

/**
 * Sections 02–10 of /innovahub strictly grounded in Chandradeep05/InnovaHub (master @ 31190c0).
 */
export function InnovaHubSections() {
  const pendingSlots = [
    INNOVAHUB_MEDIA_SLOTS["IH-IMG-02"],
    INNOVAHUB_MEDIA_SLOTS["IH-IMG-03"],
    INNOVAHUB_MEDIA_SLOTS["IH-IMG-04"],
    INNOVAHUB_MEDIA_SLOTS["IH-IMG-05"],
    INNOVAHUB_MEDIA_SLOTS["IH-IMG-06"],
    INNOVAHUB_MEDIA_SLOTS["IH-IMG-07"],
  ];

  return (
    <div className="space-y-24">
      {/* ── SECTION 02: PROBLEM & MOTIVATION ── */}
      <section className="ih-reveal-item" id="problem">
        <SectionHeader
          num="02"
          eyebrow="Problem & Engineering Motivation"
          title="Student portals and bulk certificate workflows fail at the seams."
          lead="Beyond building a 3D glassmorphic showcase UI, reliable community operations require normalizing inconsistent CSV spreadsheets, surviving free-tier PaaS SMTP restrictions, and preventing background bulk-send lockups."
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          {INNOVAHUB_PROBLEMS.map((card) => (
            <article
              key={card.id}
              className="flex min-w-0 flex-col justify-between rounded-[22px] border border-[var(--hairline-dark-strong)] bg-[#0b1110] p-6"
            >
              <div>
                <h3 className="font-display-grotesk text-lg font-semibold text-[var(--ink-light)]">
                  {card.title}
                </h3>
                <div className="mt-4 space-y-3 text-xs leading-relaxed sm:text-sm">
                  <div className="rounded-xl border border-[var(--hairline-dark)] bg-[#14100d] p-3.5">
                    <span className="block font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                      Failure Mode
                    </span>
                    <p className="mt-1 text-[var(--ink-light-soft)]">{card.naiveFailure}</p>
                  </div>
                  <div className="rounded-xl border border-[#254b40] bg-[#0a1814] p-3.5">
                    <span className="block font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-mint)]">
                      InnovaHub Engine Design
                    </span>
                    <p className="mt-1 text-[var(--ink-light)]">{card.solution}</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── SECTION 03: SYSTEM ARCHITECTURE ── */}
      <section className="ih-reveal-item" id="architecture">
        <SectionHeader
          num="03"
          eyebrow="System Architecture (IH-DIAG-01)"
          title="Modular Express 5 CommonJS API paired with a React 19 + Three.js SPA."
          lead="Separated into 9 modular routers, middleware guards (auth, schema validate, lookupRateLimiter), a 1,200-line DocEngine coordinator, and 19 Supabase PostgreSQL tables."
        />

        <ApertureMedia mode="scroll-once" radius="24px">
          <IhSystemArchitectureDiagram />
        </ApertureMedia>
      </section>

      {/* ── SECTION 04: 19-TABLE DATABASE DESIGN ── */}
      <section className="ih-reveal-item" id="database">
        <SectionHeader
          num="04"
          eyebrow="19-Table PostgreSQL Data Model"
          title="Clean schema separation between public portal workflows and versioned DocEngine state."
          lead="Defined across backend/supabase_schema.sql (12 core tables) and backend/migrations/doc_engine.sql (7 campaign/versioning tables with 7 lookup indexes)."
        />

        <IhDatabaseSchemaPanel />
      </section>

      {/* ── SECTION 05: INTERACTIVE DOCENGINE COORDINATE & CSV EXPLORER ── */}
      <section className="ih-reveal-item" id="docengine-render">
        <SectionHeader
          num="05"
          eyebrow="DocEngine · Coordinate Mapping & CSV Ingestion"
          title="Zero-browser pdf-lib rendering paired with multi-pass header resolution."
          lead="Admins place merge fields on an HTML5 <canvas> in top-left pixels and upload heterogeneous attendee CSV exports; the engine transforms coordinates into bottom-left PDF space and resolves email columns deterministically."
        />

        <CoordinateMapperExplorer />
      </section>

      {/* ── SECTION 06: ASYNC DISPATCH, BREVO BACKOFF & STALE-LOCK RECOVERY ── */}
      <section className="ih-reveal-item" id="docengine-dispatch">
        <SectionHeader
          num="06"
          eyebrow="DocEngine · Concurrency, Backoff & Recovery"
          title="Resilient bulk dispatch engineered for single-instance free-tier containers."
          lead="After SMTP port 465 blocks and IPv6 timeouts on Render, mail delivery moved to HTTPS Brevo API v3 with IPv4 DNS ordering, 15-recipient batching capped at p-limit(5), and recipient-level 10-minute stale-lock recovery."
        />

        <BulkDispatchExplorer />
      </section>

      {/* ── SECTION 07: PUBLIC PORTAL CAPTURES & NAT-SAFE RATE LIMITING ── */}
      <section className="ih-reveal-item" id="portal-surfaces">
        <SectionHeader
          num="07"
          eyebrow="Public Portal, Global Search & Rate Limiting"
          title="Glassmorphic WebGL frontend paired with verified lookup protection."
          lead="Public routes serve interactive Three.js visuals, Ctrl+K GlobalSearch (auto-closing via useLocation()), role-mapped Members rosters, and /my-journey email lookups protected at 60 req / 15 min / IP without throttling directory views."
        />

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <IhScreenshotFrame
            slot={INNOVAHUB_MEDIA_SLOTS["IH-EXIST-02"]}
            sizes="(max-width: 1024px) 94vw, (max-width: 1280px) 48vw, 620px"
          />
          <IhScreenshotFrame
            slot={INNOVAHUB_MEDIA_SLOTS["IH-EXIST-03"]}
            sizes="(max-width: 1024px) 94vw, (max-width: 1280px) 48vw, 620px"
          />
        </div>
      </section>

      {/* ── SECTION 08: KEY ENGINEERING DECISIONS ── */}
      <section className="ih-reveal-item" id="decisions">
        <SectionHeader
          num="08"
          eyebrow="Key Engineering Decisions & Trade-Offs"
          title="Pragmatic trade-offs built for free-tier cloud constraints."
        />

        <div className="space-y-4">
          {INNOVAHUB_DECISIONS.map((dec) => (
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

              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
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
                    {dec.approach}
                  </p>
                </div>
                <div>
                  <span className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                    Trade-Off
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

      {/* ── SECTION 09: VERIFICATION EVIDENCE, HONEST GAPS & CAPTURE SLOTS ── */}
      <section className="ih-reveal-item" id="verification">
        <SectionHeader
          num="09"
          eyebrow="Verification Scope & Honest Boundaries"
          title="Verified source architecture, live SPA check, and documented prototype gaps."
        />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          <div className="rounded-[22px] border border-[#244a40] bg-[#091512] p-6">
            <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
              <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Verified in Source &amp; Deployment Probe</span>
            </div>
            <ul className="mt-4 space-y-3">
              {VERIFICATION_AND_GAPS.verified.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--ink-light-soft)] sm:text-sm"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-mint)]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[22px] border border-[#5a4a24] bg-[#141109] p-6">
            <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-gold)]">
              <ShieldAlert className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Blocked Checks &amp; Honest Prototype Boundaries</span>
            </div>
            <ul className="mt-4 space-y-3">
              {VERIFICATION_AND_GAPS.honestLimitations.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-[#e6d6aa] sm:text-sm"
                >
                  <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-gold)]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Pending Runtime Captures Grid */}
        <div className="mt-8 space-y-4">
          <div className="font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted-dark)]">
            Reserved Runtime &amp; Admin Capture Slots (IH-IMG-02 to IH-IMG-07)
          </div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {pendingSlots.map((slot) => (
              <IhScreenshotFrame key={slot.id} slot={slot} />
            ))}
          </div>
        </div>
      </section>

      {/* ── SECTION 10: FUTURE DIRECTION ── */}
      <section className="ih-reveal-item" id="future">
        <div className="rounded-[24px] border border-[var(--hairline-dark-strong)] bg-[#0b1211] p-6 sm:p-8">
          <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
            <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>10 / Future Engineering Direction</span>
          </div>
          <h2 className="font-display-grotesk mt-2 text-2xl font-semibold text-[var(--ink-light)] sm:text-3xl">
            Closing Remaining Prototype Boundaries
          </h2>
          <ul className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3">
            {VERIFICATION_AND_GAPS.futureDirection.map((step, i) => (
              <li
                key={step}
                className="rounded-2xl border border-[var(--hairline-dark)] bg-[#0f1615] p-4 text-xs leading-relaxed text-[var(--ink-light-soft)] sm:text-sm"
              >
                <div className="mb-1.5 flex items-center gap-1.5 font-tech-mono text-[10px] text-[var(--accent-gold)]">
                  <Layers className="h-3 w-3 shrink-0" aria-hidden="true" />
                  <span>Next 0{i + 1}</span>
                </div>
                {step}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
