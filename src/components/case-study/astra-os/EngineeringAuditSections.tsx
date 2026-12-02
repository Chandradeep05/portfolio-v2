import React from "react";
import Image from "next/image";
import { Camera, Clock, Compass, FolderSync, Scale } from "lucide-react";
import {
  ARCHITECTURAL_DECISIONS,
  ASTRA_SCOPE_AND_DIRECTION,
  BACKGROUND_AUTOMATION,
  EXISTING_VISUAL_GALLERY,
  PENDING_CAPTURE_SLOTS,
} from "@/data/astra-os";
import { ImageInspectButton } from "@/components/ui/ImageInspectTrigger";

/**
 * Sections H (Background Intelligence), I (Architectural Decisions),
 * Current Scope & Future Direction, and Visual Capture Inventory.
 */
export function EngineeringAuditSections() {
  return (
    <div className="space-y-16">
      {/* ── SECTION H: Background Intelligence ── */}
      <section aria-labelledby="background-heading" className="astra-reveal-item space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--hairline-dark)] pb-5">
          <div>
            <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
              <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>07 / Background Intelligence &amp; Hardware Lifecycle</span>
            </div>
            <h2
              id="background-heading"
              className="font-display-grotesk mt-2 text-2xl font-semibold tracking-tight text-[var(--ink-light)] sm:text-3xl"
            >
              Folder Watching, Scheduled Tasks &amp; Sleep / Wake Controls
            </h2>
          </div>

          <span className="font-tech-mono text-[10px] uppercase tracking-[0.12em] text-[var(--accent-gold)]">
            Event-Driven &amp; Cron Automation
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="rounded-[22px] border border-[var(--hairline-dark)] bg-[#0b1010] p-6 lg:col-span-6">
            <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.15em] text-[var(--accent-gold)]">
              <FolderSync className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Automated Folder Watcher</span>
            </div>
            <dl className="mt-4 space-y-3">
              {BACKGROUND_AUTOMATION.watcherSpecs.map((item) => (
                <div
                  key={item.label}
                  className="border-b border-[var(--hairline-dark)] pb-3 last:border-b-0 last:pb-0"
                >
                  <dt className="font-tech-mono text-[10px] uppercase tracking-[0.12em] text-[var(--accent-mint)]">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-sm text-[var(--ink-light-soft)]">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="rounded-[22px] border border-[var(--hairline-dark)] bg-[#0b1010] p-6 lg:col-span-6">
            <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.15em] text-[var(--accent-gold)]">
              <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Recurring Scheduler &amp; VRAM Lifecycle</span>
            </div>
            <dl className="mt-4 space-y-3">
              {BACKGROUND_AUTOMATION.schedulerSpecs.map((item) => (
                <div
                  key={item.label}
                  className="border-b border-[var(--hairline-dark)] pb-3 last:border-b-0 last:pb-0"
                >
                  <dt className="font-tech-mono text-[10px] uppercase tracking-[0.12em] text-[var(--accent-mint)]">
                    {item.label}
                  </dt>
                  <dd className="mt-1 text-sm text-[var(--ink-light-soft)]">{item.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Scheduler.jpeg & Configuration.jpeg */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="overflow-hidden rounded-[22px] border border-[var(--hairline-dark-strong)] bg-[#0d1312]">
            <div className="relative aspect-[16/9] w-full">
              <Image
                src="/images/projects/astra-os/Scheduler.jpeg"
                alt="ASTRA-OS Scheduled Agents interface with 5-field cron expression input and active recurring jobs"
                fill
                quality={95}
                sizes="(max-width: 768px) 94vw, (max-width: 1280px) 48vw, 620px"
                className="bg-[#060908] object-contain"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--hairline-dark)] px-4 py-3 font-tech-mono text-[11px] leading-relaxed text-[var(--ink-light-soft)]">
              <span className="min-w-0 flex-1">
                Scheduled Agents — Recurring agent cron configuration and workflow triggers.
              </span>
              <ImageInspectButton
                src="/images/projects/astra-os/Scheduler.jpeg"
                alt="ASTRA-OS Scheduled Agents interface with 5-field cron expression input and active recurring jobs"
                title="ASTRA-OS Scheduled Agents"
              />
            </div>
          </div>

          <div className="overflow-hidden rounded-[22px] border border-[var(--hairline-dark-strong)] bg-[#0d1312]">
            <div className="relative aspect-[16/9] w-full">
              <Image
                src="/images/projects/astra-os/Configuration.jpeg"
                alt="ASTRA-OS System Settings showing Sleep Mode sleeping badge, idle timeout slider, behavioral rules, and Auto-Indexing Folder Watcher"
                fill
                quality={95}
                sizes="(max-width: 768px) 94vw, (max-width: 1280px) 48vw, 620px"
                className="bg-[#060908] object-contain"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--hairline-dark)] px-4 py-3 font-tech-mono text-[11px] leading-relaxed text-[var(--ink-light-soft)]">
              <span className="min-w-0 flex-1">
                System Settings — Sleep Mode idle memory unloading, behavioral constraints, and Folder Watcher configuration.
              </span>
              <ImageInspectButton
                src="/images/projects/astra-os/Configuration.jpeg"
                alt="ASTRA-OS System Settings showing Sleep Mode sleeping badge, idle timeout slider, behavioral rules, and Auto-Indexing Folder Watcher"
                title="ASTRA-OS System Settings"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION I: Architectural Decisions ── */}
      <section aria-labelledby="decisions-heading" className="astra-reveal-item space-y-6">
        <div className="border-b border-[var(--hairline-dark)] pb-5">
          <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-mint)]">
            <Scale className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>08 / Key Architectural Decisions &amp; Trade-Offs</span>
          </div>
          <h2
            id="decisions-heading"
            className="font-display-grotesk mt-2 text-2xl font-semibold tracking-tight text-[var(--ink-light)] sm:text-3xl"
          >
            Five Intentional Choices Shaping the Runtime
          </h2>
        </div>

        <div className="divide-y divide-[var(--hairline-dark)] overflow-hidden rounded-[24px] border border-[var(--hairline-dark-strong)] bg-[#0b1010]">
          {ARCHITECTURAL_DECISIONS.map((item) => (
            <div
              key={item.number}
              className="grid grid-cols-1 gap-5 p-6 sm:p-8 lg:grid-cols-12"
            >
              <div className="lg:col-span-4">
                <span className="font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-gold)]">
                  Decision {item.number}
                </span>
                <h3 className="font-display-grotesk mt-1.5 text-lg font-semibold leading-snug text-[var(--ink-light)]">
                  {item.title}
                </h3>
              </div>

              <div className="lg:col-span-4">
                <div className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-mint)]">
                  Approach &amp; Rationale
                </div>
                <p className="mt-1.5 text-sm font-medium text-[var(--ink-light)]">
                  {item.approach}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[var(--ink-light-soft)] sm:text-sm">
                  {item.rationale}
                </p>
              </div>

              <div className="lg:col-span-4">
                <div className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-amber)]">
                  Design Trade-Off
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-light-soft)] sm:text-sm">
                  {item.tradeoff}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── SECTION J: Current Scope & Future Direction ── */}
      <section aria-labelledby="scope-heading" className="astra-reveal-item space-y-6">
        <div className="rounded-[24px] border border-[var(--hairline-dark-strong)] bg-[#0b1211] p-6 sm:p-8">
          <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-gold)]">
            <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>09 / Current Scope &amp; Future Direction</span>
          </div>

          <h2
            id="scope-heading"
            className="font-display-grotesk mt-2 text-2xl font-semibold tracking-tight text-[var(--ink-light)] sm:text-3xl"
          >
            Single-User Local-First Prototype &amp; Next Iteration Focus
          </h2>

          <p className="mt-3 max-w-3xl text-sm leading-[1.7] text-[var(--ink-light-soft)] sm:text-base">
            {ASTRA_SCOPE_AND_DIRECTION.summary}
          </p>

          <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[var(--hairline-dark)] pt-6 md:grid-cols-2">
            <div>
              <div className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-mint)]">
                Implemented Architecture Scope
              </div>
              <ul className="mt-3 space-y-2.5">
                {ASTRA_SCOPE_AND_DIRECTION.currentScope.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--ink-light-soft)] sm:text-sm"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent-mint)]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                Planned Evolution
              </div>
              <ul className="mt-3 space-y-2.5">
                {ASTRA_SCOPE_AND_DIRECTION.futureDirection.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--ink-light-soft)] sm:text-sm"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent-gold)]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ── Visual Assets & Replaceable Capture Slots ── */}
      <section aria-labelledby="visual-slots-heading" className="astra-reveal-item space-y-6">
        <div className="border-b border-[var(--hairline-dark)] pb-5">
          <div className="flex items-center gap-2 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-gold)]">
            <Camera className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>10 / Cockpit Gallery &amp; Reserved Capture Slots</span>
          </div>
          <h2
            id="visual-slots-heading"
            className="font-display-grotesk mt-2 text-2xl font-semibold tracking-tight text-[var(--ink-light)] sm:text-3xl"
          >
            Command Palette &amp; Runtime Workflow Slots
          </h2>
          <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[var(--ink-light-soft)]">
            Authentic v0.5.1 captures are accompanied by clean replaceable placeholders for workflows recorded during active local model sessions.
          </p>
        </div>

        {EXISTING_VISUAL_GALLERY.map((shot) => (
          <div
            key={shot.id}
            className="overflow-hidden rounded-[22px] border border-[var(--hairline-dark-strong)] bg-[#0d1312]"
          >
            <div className={`relative w-full ${shot.aspectClass}`}>
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                quality={95}
                sizes="(max-width: 1280px) 94vw, 1240px"
                className="bg-[#060908] object-contain"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--hairline-dark)] px-4 py-3 font-tech-mono text-[11px] leading-relaxed text-[var(--ink-light-soft)]">
              <span className="min-w-0 flex-1">{shot.caption}</span>
              <ImageInspectButton src={shot.src} alt={shot.alt} title={shot.title} />
            </div>
          </div>
        ))}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {PENDING_CAPTURE_SLOTS.map((slot) => (
            <div
              key={slot.id}
              className="flex flex-col justify-between rounded-2xl border border-dashed border-[var(--hairline-dark-strong)] bg-[#090d0c] p-5"
            >
              <div>
                <div className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--accent-gold)]">
                  Reserved Slot · {slot.id}
                </div>
                <h3 className="font-display-grotesk mt-2 text-base font-semibold text-[var(--ink-light)]">
                  {slot.title}
                </h3>
                <div className="mt-1 font-tech-mono text-[10px] text-[var(--accent-mint)]">
                  {slot.sourceView}
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink-light-soft)]">
                  {slot.scenario}
                </p>
              </div>
              <div className="mt-4 border-t border-[var(--hairline-dark)] pt-2.5 font-tech-mono text-[10px] text-[var(--ink-muted-dark)]">
                {slot.purpose}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
