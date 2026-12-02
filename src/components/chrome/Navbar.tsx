"use client";

import React, { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { getProjectById } from "@/data/projects";
import { useSmoothScroll } from "@/components/motion/SmoothScrollProvider";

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

  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollDir, setScrollDir] = useState<"up" | "down">("up");
  const [drawerOpenPath, setDrawerOpenPath] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string>("hero");
  const lastYRef = useRef(0);
  const drawerOpen = drawerOpenPath === pathname;
  const currentSection = pathname === "/" ? activeSection : "";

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

  const handleAnchorClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, id: string) => {
    e.preventDefault();
    setDrawerOpenPath(null);
    setActiveSection(id);

    if (pathname !== "/") {
      router.push(`/${href}`);
      return;
    }

    scrollTo(href, -72);
  };

  const pillVisible = isScrolled && scrollDir === "up";
  const activeNavMeta = NAV_ITEMS.find((n) => n.id === currentSection);
  const featuredProject = getProjectById("arth");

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

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-2 rounded-full border border-[var(--hairline-dark)] bg-[#0b1010]/80 px-3 py-1.5 sm:flex">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-mint)]" aria-hidden="true" />
              <span className="font-tech-mono text-[10px] uppercase tracking-[0.14em] text-[var(--ink-light)]">
                Available
              </span>
            </div>

            <button
              type="button"
              onClick={() => setDrawerOpenPath(pathname)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--hairline-dark)] bg-[#0b1010]/85 text-[var(--ink-light)] transition-colors hover:border-[var(--accent-mint)] md:hidden"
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
        <div className="flex items-center gap-1.5 rounded-[18px] border border-[var(--hairline-dark-strong)] bg-[#0e1413] px-2.5 py-2 shadow-[0_20px_40px_rgba(0,0,0,0.45)] sm:gap-2">
          <button
            type="button"
            onClick={() => setDrawerOpenPath(pathname)}
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--hairline-dark)] bg-[#141c1a] text-[var(--ink-light)] transition-colors hover:border-[var(--accent-mint)] md:hidden"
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
            <span className="shrink-0 whitespace-nowrap rounded-lg border border-[var(--hairline-dark)] bg-[#141c1a] px-2 py-1 font-tech-mono text-[9.5px] uppercase tracking-[0.08em] text-[var(--accent-mint)] sm:px-2.5 sm:text-[10px] sm:tracking-[0.12em] md:hidden">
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
                      ? "bg-[#192623] text-[var(--accent-mint)]"
                      : "text-[var(--ink-light-soft)] hover:bg-[#182220] hover:text-[var(--ink-light)]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <Link
            href={featuredProject.route}
            className="hidden items-center gap-1 rounded-xl bg-[var(--accent-mint)] px-3 py-1.5 font-tech-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--ink-dark)] transition-transform hover:scale-[1.02] sm:inline-flex"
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
          className="relative mx-auto mt-3 flex h-[calc(100dvh-24px)] w-[calc(100%-24px)] max-w-md flex-col justify-between rounded-[28px] border border-[var(--hairline-dark-strong)] bg-[#0b1010] p-5 transition-all duration-500 ease-[var(--ease-master)] sm:p-6"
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

          <nav className="flex flex-col gap-2 py-4" aria-label="Drawer links">
            {NAV_ITEMS.map((item) => {
              const isActive = currentSection === item.id;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleAnchorClick(e, item.href, item.id)}
                  className={`flex items-baseline justify-between border-b border-[var(--hairline-dark)] py-3 text-xl font-medium tracking-tight transition-colors sm:text-2xl ${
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
              className="mt-3 flex items-center justify-between rounded-2xl border border-[var(--accent-mint)]/40 bg-[var(--accent-mint)]/10 px-4 py-3 text-xs font-medium text-[var(--accent-mint)]"
            >
              <span className="whitespace-nowrap font-tech-mono uppercase tracking-[0.1em]">
                Case Study · {featuredProject.displayName}
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          </nav>

          <div className="flex flex-col gap-2 border-t border-[var(--hairline-dark)] pt-4 font-tech-mono text-[11px] uppercase tracking-[0.12em] text-[var(--ink-muted-dark)]">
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
