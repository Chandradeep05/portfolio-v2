import React from "react";
import { Database, Layers, Server } from "lucide-react";
import { SCHEMA_GROUPS } from "@/data/innovahub";

/**
 * IH-DIAG-01: High-level system topology connecting React 19 + Three.js SPA,
 * Express 5 REST + DocEngine workers, 19-table Supabase PostgreSQL, and Brevo HTTP v3.
 */
export function IhSystemArchitectureDiagram() {
  return (
    <div className="space-y-6">
      {/* Desktop SVG Flowchart */}
      <div className="hidden overflow-hidden rounded-[22px] border border-[var(--hairline-dark-strong)] bg-[#080e0d] p-5 md:block">
        <div className="mb-3 flex items-center justify-between border-b border-[var(--hairline-dark)] pb-3">
          <span className="font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
            IH-DIAG-01 · InnovaHub + DocEngine Architecture
          </span>
          <span className="font-tech-mono text-[10px] text-[var(--ink-muted-dark)]">
            React 19 SPA (Vercel) → Express 5 API (Render) → Supabase (19 Tables) + Brevo HTTP v3
          </span>
        </div>

        <svg
          viewBox="0 0 960 355"
          className="h-auto w-full"
          role="img"
          aria-label="InnovaHub and DocEngine architecture diagram showing React 19 SPA, Express 5 REST API with p-limit and recoverStaleLock, 19 Supabase tables, pdf-lib renderer, archiver ZIP streaming, and Brevo HTTPS API v3"
        >
          <defs>
            <marker id="ih-arrow-mint" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
              <path d="M0,1 L6,3.5 L0,6 Z" fill="#5ce1b8" />
            </marker>
            <marker id="ih-arrow-gold" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
              <path d="M0,1 L6,3.5 L0,6 Z" fill="#d8b66e" />
            </marker>
          </defs>

          {/* Column containers */}
          <rect x="14" y="14" width="276" height="325" rx="16" fill="#0b1412" stroke="#1b342e" />
          <rect x="316" y="14" width="356" height="325" rx="16" fill="#0b1215" stroke="#1e2f38" />
          <rect x="698" y="14" width="248" height="325" rx="16" fill="#12110b" stroke="#312b19" />

          <text x="30" y="38" fill="#5ce1b8" fontSize="10" fontFamily="monospace">
            CLIENT SPA (VERCEL · REACT 19 + VITE 8)
          </text>
          <text x="332" y="38" fill="#88c7f0" fontSize="10" fontFamily="monospace">
            BACKEND REST API (EXPRESS 5 · COMMONJS)
          </text>
          <text x="714" y="38" fill="#d8b66e" fontSize="10" fontFamily="monospace">
            DATA &amp; EXTERNAL SERVICES
          </text>

          {/* Client boxes */}
          {[
            { y: 54, title: "Glassmorphic UI + Three.js", sub: "ThreeBackground · 7 WebGL meshes" },
            { y: 124, title: "GlobalSearch + Public Portal", sub: "Ctrl+K useLocation · Events · Ideas" },
            { y: 194, title: "5-Step DocEngine Wizard", sub: "HTML5 <canvas> layout & CSV preview" },
            { y: 264, title: "keepAlive.js Poller", sub: "4-min GET /ping anti-idle check" },
          ].map((b) => (
            <g key={b.title} transform={`translate(28, ${b.y})`}>
              <rect width="248" height="54" rx="10" fill="#0e1b18" stroke="#2c594f" />
              <text x="12" y="22" fill="#edf2ef" fontSize="12" fontWeight="600">{b.title}</text>
              <text x="12" y="40" fill="#9eb4af" fontSize="10">{b.sub}</text>
            </g>
          ))}

          {/* Backend boxes */}
          {[
            { y: 54, title: "Express 5 Entrypoint", sub: "ipv4first DNS · CORS · 25MB JSON cap" },
            { y: 124, title: "Auth, Validation & Rate Limiter", sub: "30m JWT · schema check · 60 req/15m IP" },
            { y: 194, title: "9 Modular Routers + Stats", sub: "/events /ideas /members /admin/stats" },
            { y: 264, title: "docEngine.js + Engines", sub: "csvParser · pdf-lib · p-limit(5) · archiver" },
          ].map((b) => (
            <g key={b.title} transform={`translate(332, ${b.y})`}>
              <rect width="324" height="54" rx="10" fill="#0e1820" stroke="#315163" />
              <text x="12" y="22" fill="#edf2ef" fontSize="12" fontWeight="600">{b.title}</text>
              <text x="12" y="40" fill="#a8c3d1" fontSize="10">{b.sub}</text>
            </g>
          ))}

          {/* External / Cloud boxes */}
          <g transform="translate(714, 68)">
            <rect width="216" height="94" rx="12" fill="#18160d" stroke="#6d5a2b" />
            <text x="12" y="24" fill="#d8b66e" fontSize="10" fontFamily="monospace">PERSISTENCE</text>
            <text x="12" y="44" fill="#edf2ef" fontSize="12.5" fontWeight="700">Supabase PostgreSQL</text>
            <text x="12" y="64" fill="#dfd5b7" fontSize="10">12 Core Portal Tables</text>
            <text x="12" y="80" fill="#dfd5b7" fontSize="10">+ 7 DocEngine Campaign Tables</text>
          </g>

          <g transform="translate(714, 198)">
            <rect width="216" height="106" rx="12" fill="#18160d" stroke="#6d5a2b" />
            <text x="12" y="24" fill="#d8b66e" fontSize="10" fontFamily="monospace">OUTBOUND EMAIL &amp; ZIP</text>
            <text x="12" y="44" fill="#edf2ef" fontSize="12.5" fontWeight="700">Brevo REST API v3</text>
            <text x="12" y="64" fill="#dfd5b7" fontSize="10">HTTPS port 443 · base64 PDF</text>
            <text x="12" y="80" fill="#dfd5b7" fontSize="10">3x backoff (1s → 2s → 4s)</text>
            <text x="12" y="96" fill="#5ce1b8" fontSize="9.5" fontFamily="monospace">10-min recoverStaleLock()</text>
          </g>

          {/* Arrows */}
          <line x1="278" y1="81" x2="328" y2="81" stroke="#5ce1b8" strokeWidth="1.6" markerEnd="url(#ih-arrow-mint)" />
          <line x1="278" y1="151" x2="328" y2="216" stroke="#5ce1b8" strokeWidth="1.6" markerEnd="url(#ih-arrow-mint)" />
          <line x1="278" y1="221" x2="328" y2="286" stroke="#5ce1b8" strokeWidth="1.6" markerEnd="url(#ih-arrow-mint)" />
          <line x1="278" y1="291" x2="328" y2="81" stroke="#5ce1b8" strokeWidth="1.4" strokeDasharray="4 3" markerEnd="url(#ih-arrow-mint)" />

          <line x1="658" y1="221" x2="710" y2="115" stroke="#d8b66e" strokeWidth="1.7" markerEnd="url(#ih-arrow-gold)" />
          <line x1="658" y1="286" x2="710" y2="138" stroke="#d8b66e" strokeWidth="1.5" markerEnd="url(#ih-arrow-gold)" />
          <line x1="658" y1="296" x2="710" y2="252" stroke="#d8b66e" strokeWidth="1.7" markerEnd="url(#ih-arrow-gold)" />
        </svg>
      </div>

      {/* Mobile Stacked Architecture Summary */}
      <div className="grid grid-cols-1 gap-3 md:hidden">
        {[
          {
            tier: "01 · Client SPA (Vercel · React 19 + Vite 8)",
            detail:
              "Glassmorphic UI over ThreeBackground (Three.js), GlobalSearch (Ctrl+K), 5-step DocEngine CampaignBuilder with canvas editor, and 4-min keepAlive /ping poller.",
          },
          {
            tier: "02 · Express 5 API (Node.js CommonJS)",
            detail:
              "Enforces ipv4first DNS ordering, 30-min HS256 JWT auth, schema validation, conditional 60 req/15m IP lookup rate limiter, 9 resource routers, and DocEngine engines.",
          },
          {
            tier: "03 · Persistence & External Delivery",
            detail:
              "19-table Supabase PostgreSQL schema + pdf-lib in-memory rendering + archiver streaming ZIP + Brevo HTTPS v3 with 1s → 2s → 4s backoff & 10-min stale-lock recovery.",
          },
        ].map((item) => (
          <div
            key={item.tier}
            className="rounded-xl border border-[var(--hairline-dark-strong)] bg-[#0b1211] p-4"
          >
            <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-mint)]">
              <Layers className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{item.tier}</span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-[var(--ink-light-soft)]">{item.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * 19-table Supabase PostgreSQL schema breakdown across two SQL files.
 */
export function IhDatabaseSchemaPanel() {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      {SCHEMA_GROUPS.map((group) => (
        <div
          key={group.group}
          className="min-w-0 rounded-[22px] border border-[var(--hairline-dark-strong)] bg-[#0b1010] p-6"
        >
          <div
            className={`flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.15em] ${
              group.accent === "mint" ? "text-[var(--accent-mint)]" : "text-[var(--accent-gold)]"
            }`}
          >
            {group.accent === "mint" ? (
              <Database className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            ) : (
              <Server className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            )}
            <span>{group.group}</span>
          </div>

          <ul className="mt-4 space-y-2.5">
            {group.tables.map((t) => (
              <li
                key={t.name}
                className="min-w-0 rounded-xl border border-[var(--hairline-dark)] bg-[#0f1615] p-3.5"
              >
                <code className="block break-words font-tech-mono text-xs font-semibold text-[var(--ink-light)]">
                  {t.name}
                </code>
                <p className="mt-1 text-xs leading-relaxed text-[var(--ink-light-soft)]">{t.role}</p>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
