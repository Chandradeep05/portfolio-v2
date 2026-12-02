"use client";

import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, ArrowUpRight, Palette, Check, ChevronDown } from "lucide-react";
import { getProjectById } from "@/data/projects";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";
import { usePalette } from "@/components/chrome/PaletteProvider";
import { VISITOR_PALETTES, type VisitorPaletteId } from "@/lib/palette";

const NAV_ITEMS = [
  { id: "about", label: "Journey", href: "#about", code: "02" },
  { id: "projects", label: "Projects", href: "#projects", code: "03" },
  { id: "experience", label: "Experience", href: "#experience", code: "04" },
  { id: "credentials", label: "Credentials", href: "#credentials", code: "05" },
  { id: "contact", label: "Contact", href: "#contact", code: "06" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { scrollTo } = useSmoothScroll();
  const { palette, setPalette } = usePalette();

  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollDir, setScrollDir] = useState<"up" | "down">("up");
  const [drawerOpenPath, setDrawerOpenPath] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [paletteMenuSource, setPaletteMenuSource] = useState<"top" | "pill" | null>(null);

  const lastYRef = useRef(0);
  const topMenuRef = useRef<HTMLDivElement>(null);
  const pillMenuRef = useRef<HTMLDivElement>(null);
  const topTriggerRef = useRef<HTMLButtonElement>(null);
  const pillTriggerRef = useRef<HTMLButtonElement>(null);

  const drawerOpen = drawerOpenPath === pathname;
  const currentSection = pathname === "/" ? activeSection : "";
  const activePaletteMeta = VISITOR_PALETTES.find((p) => p.id === palette) ?? VISITOR_PALETTES[0];

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 90);

      if (Math.abs(y - lastYRef.current) > 8) {
        setScrollDir(y > lastYRef.current && y > 160 ? "down" : "up");
        lastYRef.current = y;
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Track active homepage section for floating pill feedback
  useEffect(() => {
    if (pathname !== "/") {
      return;
    }

    const sectionIds = ["hero", "about", "projects", "experience", "credentials", "contact"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -45% 0px",
        threshold: [0.05, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpenPath(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [drawerOpen]);

  // Close palette popover on Escape or outside pointer press
  useEffect(() => {
    if (!paletteMenuSource) return;

    const onPointerDown = (e: PointerEvent) => {
      const container = paletteMenuSource === "top" ? topMenuRef.current : pillMenuRef.current;
      if (container && !container.contains(e.target as Node)) {
        setPaletteMenuSource(null);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        const prevSource = paletteMenuSource;
        setPaletteMenuSource(null);
        if (prevSource === "top") topTriggerRef.current?.focus();
        if (prevSource === "pill") pillTriggerRef.current?.focus();
      }
    };

    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [paletteMenuSource]);

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, id: string) => {
    e.preventDefault();
    setDrawerOpenPath(null);
    setPaletteMenuSource(null);
    setActiveSection(id);

    if (pathname !== "/") {
      router.push(`/${href}`);
      return;
    }

    scrollTo(href, -72);
  };

  const handleSelectPalette = (nextId: VisitorPaletteId) => {
    setPalette(nextId);
    setPaletteMenuSource(null);
  };

  const handleMenuKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const items = Array.from(
      e.currentTarget.querySelectorAll<HTMLButtonElement>('[role="menuitemradio"]')
    );
    if (!items.length) return;
    const currentIdx = items.indexOf(document.activeElement as HTMLButtonElement);

    if (e.key === "ArrowDown") {
      e.preventDefault();
      items[(currentIdx + 1) % items.length]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      items[(currentIdx - 1 + items.length) % items.length]?.focus();
    } else if (e.key === "Home") {
      e.preventDefault();
      items[0]?.focus();
    } else if (e.key === "End") {
      e.preventDefault();
      items[items.length - 1]?.focus();
    }
  };

  const pillVisible = isScrolled && scrollDir === "up";
  const activeNavMeta = NAV_ITEMS.find((n) => n.id === currentSection);
  const featuredProject = getProjectById("arth");

  const renderPaletteDropdown = (alignRight = true) => (
    <div
      role="menu"
      aria-label="Choose appearance palette"
      onKeyDown={handleMenuKeyDown}
      className={`absolute top-full z-[65] mt-2 w-60 rounded-2xl border border-[var(--hairline-dark-strong)] bg-[var(--bg-card)]/96 p-1.5 shadow-[0_18px_42px_rgba(0,0,0,0.52)] backdrop-blur-md ${
        alignRight ? "right-0" : "left-0"
      }`}
    >
      <div className="px-2.5 pt-1 pb-1.5 font-tech-mono text-[9.5px] uppercase tracking-[0.14em] text-[var(--ink-muted-dark)]">
        Appearance
      </div>
      <div className="space-y-0.5">
        {VISITOR_PALETTES.map((option) => {
          const isSelected = option.id === palette;
          return (
            <button
              key={option.id}
              type="button"
              role="menuitemradio"
              aria-checked={isSelected}
              onClick={() => handleSelectPalette(option.id)}
              className={`flex w-full items-center justify-between gap-2.5 rounded-xl px-2.5 py-2 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--accent-mint)] ${
                isSelected
                  ? "bg-[var(--bg-card-elevated)] text-[var(--ink-light)]"
                  : "text-[var(--ink-light-soft)] hover:bg-[var(--bg-card-elevated)]/65 hover:text-[var(--ink-light)]"
              }`}
            >
              <div className="flex min-w-0 items-center gap-2">
                <span className="flex shrink-0 items-center -space-x-1" aria-hidden="true">
                  {option.swatches.map((hex) => (
                    <span
                      key={hex}
                      className="h-3 w-3 rounded-full border border-white/25"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </span>
                <span className="truncate font-tech-mono text-[10.5px] font-medium tracking-[0.04em]">
                  {option.label}
                </span>
              </div>
              {isSelected && (
                <Check className="h-3.5 w-3.5 shrink-0 text-[var(--accent-mint)]" aria-hidden="true" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <>
      {/* ── Top Bar at y=0 ── */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-[var(--ease-master)] ${
          isScrolled ? "pointer-events-none -translate-y-full opacity-0" : "translate-y-0 opacity-100"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[var(--max-width)] items-center justify-between px-5 sm:px-8">
          <Link
            href="/"
            className="font-tech-mono text-xs uppercase tracking-[0.18em] text-[var(--ink-light)] transition-colors hover:text-[var(--accent-mint)]"
          >
            CS<span className="text-[var(--accent-mint)]">.</span>05
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-6 md:flex lg:gap-8">
            {NAV_ITEMS.map((item) => {
              const isActive = currentSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={(e) => handleAnchorClick(e, item.href, item.id)}
                  className={`font-tech-mono text-[11px] uppercase tracking-[0.15em] transition-colors duration-300 ${
                    isActive
                      ? "text-[var(--accent-mint)]"
                      : "text-[var(--ink-light-soft)] hover:text-[var(--ink-light)]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Discreet Visitor Appearance Selector (Desktop, Tablet & Mobile) */}
            <div ref={topMenuRef} className="relative">
              <button
                ref={topTriggerRef}
                type="button"
                onClick={() => setPaletteMenuSource((prev) => (prev === "top" ? null : "top"))}
                aria-haspopup="menu"
                aria-expanded={paletteMenuSource === "top"}
                aria-label={`Appearance theme: ${activePaletteMeta.label}`}
                title={`Theme: ${activePaletteMeta.label}`}
                className="flex h-10 items-center gap-1.5 rounded-full border border-[var(--hairline-dark)] bg-[var(--bg-card)]/85 px-2.5 text-[var(--ink-light)] transition-colors hover:border-[var(--accent-mint)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-mint)] sm:h-8 sm:px-3"
              >
                <Palette className="h-3.5 w-3.5 shrink-0 text-[var(--accent-mint)]" aria-hidden="true" />
                <span className="flex items-center -space-x-1" aria-hidden="true">
                  {activePaletteMeta.swatches.slice(1).map((hex) => (
                    <span
                      key={hex}
                      className="h-2.5 w-2.5 rounded-full border border-white/25"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </span>
                <ChevronDown
                  className={`hidden h-3 w-3 text-[var(--ink-muted-dark)] transition-transform duration-200 sm:inline ${
                    paletteMenuSource === "top" ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              {paletteMenuSource === "top" && renderPaletteDropdown(true)}
            </div>

            <div className="hidden h-8 items-center gap-2 rounded-full border border-[var(--hairline-dark)] bg-[var(--bg-card)]/80 px-3 sm:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-mint)]" aria-hidden="true" />
              <span className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-light)]">
                Available
              </span>
            </div>

            <button
              type="button"
              onClick={() => {
                setPaletteMenuSource(null);
                setDrawerOpenPath(pathname);
              }}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--hairline-dark)] bg-[var(--bg-card)]/85 text-[var(--ink-light)] transition-colors hover:border-[var(--accent-mint)] md:hidden"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* ── Zoox-Inspired Floating Scroll-Up Capsule Pill ── */}
      <div
        className={`fixed top-3 left-1/2 z-50 max-w-[calc(100vw-1.5rem)] -translate-x-1/2 transition-transform duration-500 ease-[var(--ease-master)] ${
          pillVisible ? "translate-y-0" : "-translate-y-[140%]"
        }`}
      >
        <div className="flex items-center gap-1.5 rounded-[18px] border border-[var(--hairline-dark-strong)] bg-[var(--bg-card-elevated)] px-2.5 py-2 shadow-[0_20px_40px_rgba(0,0,0,0.45)] sm:gap-2">
          <button
            type="button"
            onClick={() => {
              setPaletteMenuSource(null);
              setDrawerOpenPath(pathname);
            }}
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--hairline-dark)] bg-[var(--bg-card)] text-[var(--ink-light)] transition-colors hover:border-[var(--accent-mint)] md:hidden"
          >
            <Menu className="h-4 w-4" aria-hidden="true" />
          </button>

          <Link
            href="/"
            className="shrink-0 whitespace-nowrap px-1.5 font-tech-mono text-xs uppercase tracking-[0.14em] text-[var(--ink-light)] transition-colors hover:text-[var(--accent-mint)] sm:px-2 sm:tracking-[0.16em]"
          >
            CS<span className="text-[var(--accent-mint)]">.</span>05
          </Link>

          {/* Compact mobile/tablet active section badge */}
          {activeNavMeta && (
            <span className="shrink-0 whitespace-nowrap rounded-lg border border-[var(--hairline-dark)] bg-[var(--bg-card)] px-2 py-1 font-tech-mono text-[9.5px] uppercase tracking-[0.08em] text-[var(--accent-mint)] sm:px-2.5 sm:text-[10px] sm:tracking-[0.12em] md:hidden">
              {activeNavMeta.code} · {activeNavMeta.label}
            </span>
          )}

          <nav aria-label="Floating navigation" className="hidden items-center gap-1 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = currentSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  onClick={(e) => handleAnchorClick(e, item.href, item.id)}
                  className={`rounded-xl px-3 py-1.5 font-tech-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
                    isActive
                      ? "bg-[var(--bg-pill-active)] text-[var(--accent-mint)]"
                      : "text-[var(--ink-light-soft)] hover:bg-[var(--bg-card)] hover:text-[var(--ink-light)]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Compact Palette Selector inside Floating Pill */}
          <div ref={pillMenuRef} className="relative">
            <button
              ref={pillTriggerRef}
              type="button"
              onClick={() => setPaletteMenuSource((prev) => (prev === "pill" ? null : "pill"))}
              aria-haspopup="menu"
              aria-expanded={paletteMenuSource === "pill"}
              aria-label={`Appearance theme: ${activePaletteMeta.label}`}
              title={`Theme: ${activePaletteMeta.label}`}
              className="flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--hairline-dark)] bg-[var(--bg-card)] text-[var(--ink-light)] transition-colors hover:border-[var(--accent-mint)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-mint)]"
            >
              <Palette className="h-3.5 w-3.5 text-[var(--accent-mint)]" aria-hidden="true" />
            </button>

            {paletteMenuSource === "pill" && renderPaletteDropdown(true)}
          </div>

          <Link
            href={featuredProject.route}
            className="hidden items-center gap-1 rounded-xl bg-[var(--btn-primary-bg)] px-3 py-1.5 font-tech-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--btn-primary-ink)] transition-transform hover:scale-[1.02] sm:inline-flex"
          >
            {featuredProject.displayName}
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </Link>
        </div>
      </div>

      {/* ── Accessible Clip-Path Mobile Drawer ── */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation drawer"
        aria-hidden={!drawerOpen}
        className={`fixed inset-0 z-[60] transition-all duration-500 ease-[var(--ease-master)] ${
          drawerOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div
          className="absolute inset-0 bg-black/75"
          onClick={() => setDrawerOpenPath(null)}
          aria-hidden="true"
        />

        <div
          className="relative mx-auto mt-3 flex h-[calc(100dvh-24px)] w-[calc(100%-24px)] max-w-md flex-col justify-between overflow-y-auto rounded-[28px] border border-[var(--hairline-dark-strong)] bg-[var(--bg-card)] p-5 transition-all duration-500 ease-[var(--ease-master)] sm:p-6"
          style={{
            clipPath: drawerOpen
              ? "inset(0% 0% 0% 0% round 28px)"
              : "inset(0% 0% 100% 0% round 28px)",
          }}
        >
          <div className="flex items-center justify-between border-b border-[var(--hairline-dark)] pb-4">
            <span className="font-tech-mono text-xs uppercase tracking-[0.16em] text-[var(--ink-light)]">
              Chandradeep Saxena
            </span>
            <button
              type="button"
              onClick={() => setDrawerOpenPath(null)}
              aria-label="Close navigation menu"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-[var(--hairline-dark)] text-[var(--ink-light)] transition-colors hover:border-[var(--accent-mint)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <nav className="flex flex-col gap-1.5 py-3" aria-label="Drawer links">
            {NAV_ITEMS.map((item) => {
              const isActive = currentSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleAnchorClick(e, item.href, item.id)}
                  className={`flex items-baseline justify-between border-b border-[var(--hairline-dark)] py-2.5 text-lg font-medium tracking-tight transition-colors sm:text-xl ${
                    isActive
                      ? "text-[var(--accent-mint)]"
                      : "text-[var(--ink-light)] hover:text-[var(--accent-mint)]"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-tech-mono text-xs text-[var(--ink-muted-dark)]">
                    {item.code}
                  </span>
                </a>
              );
            })}
            <Link
              href={featuredProject.route}
              onClick={() => setDrawerOpenPath(null)}
              className="mt-2.5 flex items-center justify-between rounded-2xl border border-[var(--accent-mint)]/40 bg-[var(--bg-card-elevated)] px-4 py-2.5 text-xs font-medium text-[var(--accent-mint)]"
            >
              <span className="whitespace-nowrap font-tech-mono uppercase tracking-[0.1em]">
                Case Study · {featuredProject.displayName}
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </nav>

          {/* Drawer Appearance Selector */}
          <div className="border-t border-[var(--hairline-dark)] pt-3.5 pb-2">
            <div className="mb-2 flex items-center gap-1.5 font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-muted-dark)]">
              <Palette className="h-3 w-3 text-[var(--accent-mint)]" aria-hidden="true" />
              <span>Appearance</span>
            </div>
            <div className="grid grid-cols-1 gap-1.5" role="radiogroup" aria-label="Appearance palette">
              {VISITOR_PALETTES.map((option) => {
                const isSelected = option.id === palette;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="radio"
                    aria-checked={isSelected}
                    onClick={() => handleSelectPalette(option.id)}
                    className={`flex items-center justify-between rounded-xl border px-3 py-2 text-left transition-colors ${
                      isSelected
                        ? "border-[var(--accent-mint)] bg-[var(--bg-card-elevated)] text-[var(--ink-light)]"
                        : "border-[var(--hairline-dark)] text-[var(--ink-light-soft)] hover:text-[var(--ink-light)]"
                    }`}
                  >
                    <span className="flex items-center gap-2 font-tech-mono text-[10.5px]">
                      <span className="flex items-center -space-x-1" aria-hidden="true">
                        {option.swatches.map((hex) => (
                          <span
                            key={hex}
                            className="h-2.5 w-2.5 rounded-full border border-white/25"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </span>
                      <span>{option.label}</span>
                    </span>
                    {isSelected && (
                      <Check className="h-3.5 w-3.5 text-[var(--accent-mint)]" aria-hidden="true" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-col gap-2 border-t border-[var(--hairline-dark)] pt-3 font-tech-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted-dark)]">
            <a
              href="mailto:c4chandradeep2005@gmail.com"
              className="text-[var(--ink-light)] hover:text-[var(--accent-mint)]"
            >
              c4chandradeep2005@gmail.com
            </a>
            <div className="flex gap-4 pt-1">
              <a
                href="https://github.com/Chandradeep05"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--ink-light)]"
              >
                GitHub ↗
              </a>
              <a
                href="https://www.linkedin.com/in/chandradeep-saxena-8b939a310/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[var(--ink-light)]"
              >
                LinkedIn ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
