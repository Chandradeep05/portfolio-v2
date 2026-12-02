"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

interface AstraSectionRevealProps {
  children: React.ReactNode;
  className?: string;
  staggerSelector?: string;
}

/**
 * Lightweight GSAP ScrollTrigger wrapper honoring prefers-reduced-motion.
 * Keeps individual case-study sections clean and GPU-composited.
 */
export function AstraSectionReveal({
  children,
  className = "",
  staggerSelector = ".astra-reveal-item",
}: AstraSectionRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = containerRef.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const items = root.querySelectorAll<HTMLElement>(staggerSelector);
        if (!items.length) return;

        gsap.fromTo(
          items,
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: root,
              start: "top 84%",
              once: true,
            },
          }
        );
      });
    },
    { scope: containerRef, dependencies: [staggerSelector] }
  );

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
