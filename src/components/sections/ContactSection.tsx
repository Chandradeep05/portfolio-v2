"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUp, ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { FEATURED_PROJECTS } from "@/data/projects";
import { DualArrowCta } from "@/components/ui/DualArrowCta";
import { SplitHeading } from "@/components/motion/SplitHeading";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const VERIFIED_EMAIL = "c4chandradeep2005@gmail.com";
const VERIFIED_GITHUB = "https://github.com/Chandradeep05";
const VERIFIED_LINKEDIN = "https://www.linkedin.com/in/chandradeep-saxena-8b939a310/";

const DIRECT_CHANNELS = [
  {
    label: "Direct Email",
    value: VERIFIED_EMAIL,
    href: `mailto:${VERIFIED_EMAIL}`,
    external: false,
  },
  {
    label: "GitHub",
    value: "github.com/Chandradeep05",
    href: VERIFIED_GITHUB,
    external: true,
  },
  {
    label: "LinkedIn",
    value: "in/chandradeep-saxena-8b939a310",
    href: VERIFIED_LINKEDIN,
    external: true,
  },
] as const;

const SECTION_LINKS = [
  { label: "Journey", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Credentials", href: "#credentials" },
] as const;

/**
 * ContactSection — Closing Architectural Finale (#contact)
 * Uses strictly verified contact destinations (mailto, GitHub, LinkedIn)
 * plus direct featured case-study navigation with zero fake forms or unbacked APIs.
 */
export function ContactSection() {
  const footerRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const { scrollTo } = useSmoothScroll();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const blocks = footerRef.current?.querySelectorAll<HTMLElement>(".contact-reveal");
        if (!blocks?.length) return;

        gsap.fromTo(
          blocks,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.6,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: footerRef.current,
              start: "top 85%",
              once: true,
            },
          }
        );
      });
    },
    { scope: footerRef }
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(VERIFIED_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback safely if clipboard permissions are blocked
      setCopied(false);
    }
  };

  return (
    <footer
      ref={footerRef}
      id="contact"
      aria-label="Contact and closing chapter"
      className="relative z-10 border-t border-[var(--hairline-dark)] bg-[var(--bg-finale)] px-5 pt-20 pb-12 text-[var(--ink-light)] sm:px-8 lg:pt-28 lg:pb-14"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 65% 50% at 50% 100%, rgba(13, 46, 39, 0.28) 0%, rgba(5, 7, 7, 0.98) 72%)",
      }}
    >
      <div className="mx-auto max-w-[var(--max-width)]">
        {/* ── Eyebrow ── */}
        <div className="contact-reveal flex flex-wrap items-center justify-between gap-3 border-b border-[var(--hairline-dark)] pb-4">
          <span className="font-tech-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent-mint)]">
            06 / Contact &amp; Closing Chapter
          </span>
          <span className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted-dark)]">
            Verified Direct Channels · New Delhi, India
          </span>
        </div>

        {/* ── Main Two-Column Finale Composition ── */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:mt-14 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Left: Closing Statement & Genuine Email Controls */}
          <div className="contact-reveal flex flex-col justify-between lg:col-span-7">
            <div>
              <SplitHeading
                text="Let’s build systems engineered to hold under real constraints."
                as="h2"
                trigger="scroll"
                className="font-display-grotesk text-[clamp(2rem,4vw,3.5rem)] leading-[1.03] font-semibold tracking-[-0.035em] text-[var(--ink-light)]"
              />

              <p className="mt-5 max-w-xl text-sm leading-[1.7] text-[var(--ink-light-soft)] sm:text-base">
                Open to backend, full-stack, and AI systems engineering conversations, meaningful
                collaborations, and teams that care about architectural rigor. Reach out directly
                via email or inspect the source repositories below.
              </p>
            </div>

            {/* Primary Verified Email Row */}
            <div className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10">
              <DualArrowCta
                label="Email Chandradeep"
                href={`mailto:${VERIFIED_EMAIL}`}
                variant="mint"
              />

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label={`Copy email address ${VERIFIED_EMAIL}`}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--hairline-dark-strong)] bg-[#0b100f] px-4 py-3 font-tech-mono text-[11px] tracking-[0.06em] text-[var(--ink-light-soft)] transition-colors duration-300 ease-[var(--ease-master)] hover:border-[var(--accent-mint)] hover:text-[var(--accent-mint)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-mint)]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--accent-mint)]" aria-hidden="true" />
                    <span className="text-[var(--accent-mint)]">Copied Address</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{VERIFIED_EMAIL}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right: Structured Channel Ledger & Featured Case Studies Directory */}
          <div className="contact-reveal lg:col-span-5">
            <div className="rounded-[24px] border border-[var(--hairline-dark-strong)] bg-[#0a0f0e] p-5 sm:p-7">
              <div className="flex items-center justify-between border-b border-[var(--hairline-dark)] pb-3 font-tech-mono text-[10px] uppercase tracking-[0.16em] text-[var(--accent-gold)]">
                <span>Direct Channels</span>
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              </div>

              <ul className="divide-y divide-[var(--hairline-dark)]">
                {DIRECT_CHANNELS.map((ch) => (
                  <li key={ch.label}>
                    <a
                      href={ch.href}
                      {...(ch.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="group flex items-center justify-between gap-3 py-3.5 transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent-mint)]"
                    >
                      <div className="min-w-0">
                        <div className="font-tech-mono text-[9.5px] uppercase tracking-[0.14em] text-[var(--ink-muted-dark)]">
                          {ch.label}
                        </div>
                        <div className="mt-0.5 truncate text-xs font-medium text-[var(--ink-light)] transition-colors group-hover:text-[var(--accent-mint)] sm:text-sm">
                          {ch.value}
                        </div>
                      </div>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-[var(--ink-muted-dark)] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent-mint)]"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>

              {/* Featured MVP Case Studies Quick Index */}
              <div className="mt-5 border-t border-[var(--hairline-dark)] pt-4">
                <div className="font-tech-mono text-[10px] uppercase tracking-[0.15em] text-[var(--ink-muted-dark)]">
                  Featured MVP Case Studies
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {FEATURED_PROJECTS.map((proj) => (
                    <Link
                      key={proj.id}
                      href={proj.route}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline-dark)] bg-[#101816] px-3 py-1.5 font-tech-mono text-[10px] uppercase tracking-[0.11em] text-[var(--ink-light-soft)] transition-colors hover:border-[var(--accent-mint)] hover:text-[var(--accent-mint)]"
                    >
                      <span>{proj.shortLabel}</span>
                      <ArrowUpRight className="h-3 w-3 shrink-0" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Bottom Colophon & Navigation Reset ── */}
        <div className="contact-reveal mt-14 flex flex-col justify-between gap-5 border-t border-[var(--hairline-dark)] pt-6 sm:flex-row sm:items-center">
          <div className="font-tech-mono text-[10.5px] uppercase tracking-[0.14em] text-[var(--ink-muted-dark)]">
            CS<span className="text-[var(--accent-mint)]">.</span>05 · Chandradeep Saxena · Portfolio
          </div>

          <div className="flex flex-wrap items-center gap-4 font-tech-mono text-[10.5px] uppercase tracking-[0.13em] text-[var(--ink-light-soft)]">
            {SECTION_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(item.href, -48);
                }}
                className="transition-colors hover:text-[var(--accent-mint)]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => scrollTo(0)}
              aria-label="Back to top of page"
              className="inline-flex items-center gap-1.5 rounded-full border border-[var(--hairline-dark)] px-3 py-1 text-[var(--accent-gold)] transition-colors hover:border-[var(--accent-mint)] hover:text-[var(--accent-mint)]"
            >
              <span>Top</span>
              <ArrowUp className="h-3 w-3" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
