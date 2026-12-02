"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

interface DualArrowCtaProps {
  label: string;
  href?: string;
  onClick?: () => void;
  variant?: "mint" | "outline-light" | "outline-dark";
  external?: boolean;
  className?: string;
}

export function DualArrowCta({
  label,
  href,
  onClick,
  variant = "mint",
  external = false,
  className = "",
}: DualArrowCtaProps) {
  const variantStyles = {
    mint: "bg-[var(--btn-primary-bg)] text-[var(--btn-primary-ink)] border border-transparent hover:bg-[var(--btn-primary-hover)]",
    "outline-light":
      "bg-transparent text-[var(--ink-light)] border border-[var(--hairline-dark-strong)] hover:border-[var(--accent-mint)] hover:text-[var(--accent-mint)]",
    "outline-dark":
      "bg-transparent text-[var(--ink-dark)] border border-[var(--hairline-light-strong)] hover:border-[var(--ink-dark)] hover:bg-[var(--ink-dark)] hover:text-[var(--bg-paper)]",
  }[variant];

  const Icon = external ? ArrowUpRight : ArrowRight;

  const content = (
    <>
      <span className="dual-cta-track">
        <Icon className="dual-cta-arrow-left h-4 w-4" aria-hidden="true" />
        <span className="font-tech-mono text-xs uppercase tracking-[0.12em] font-medium">{label}</span>
      </span>
      <Icon className="dual-cta-arrow-right h-4 w-4 shrink-0" aria-hidden="true" />
    </>
  );

  const baseClass = `dual-cta rounded-full px-5 py-3 ${variantStyles} ${className}`;

  if (href) {
    if (external) {
      return (
        <a href={href} target="_blank" rel="noopener noreferrer" className={baseClass}>
          {content}
        </a>
      );
    }
    if (href.startsWith("#")) {
      return (
        <a href={href} onClick={onClick} className={baseClass}>
          {content}
        </a>
      );
    }
    return (
      <Link href={href} onClick={onClick} className={baseClass}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={baseClass}>
      {content}
    </button>
  );
}
