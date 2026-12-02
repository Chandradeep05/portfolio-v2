"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

interface ApertureMediaProps {
  children: React.ReactNode;
  className?: string;
  mode?: "mount" | "scroll-scrub" | "scroll-once";
  initialInset?: string;
  radius?: string;
}

/**
 * Zoox-inspired clip-path aperture reveal.
 * Uses GPU-composited clip-path: inset(...) without distorting child aspect ratios.
 */
export function ApertureMedia({
  children,
  className = "",
  mode = "scroll-scrub",
  initialInset = "8% 6%",
  radius = "28px",
}: ApertureMediaProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        if (mode === "mount") {
          gsap.fromTo(
            el,
            { clipPath: `inset(10% 0% 0% 0% round ${radius})`, opacity: 0.7 },
            {
              clipPath: `inset(0% 0% 0% 0% round ${radius})`,
              opacity: 1,
              duration: 0.85,
              ease: "power3.out",
              delay: 0.15,
              clearProps: "clipPath,willChange",
            }
          );
          return;
        }

        if (mode === "scroll-once") {
          gsap.fromTo(
            el,
            { clipPath: `inset(${initialInset} round ${radius})` },
            {
              clipPath: `inset(0% 0% round ${radius})`,
              duration: 0.75,
              ease: "power3.out",
              clearProps: "clipPath,willChange",
              scrollTrigger: {
                trigger: el,
                start: "top 82%",
                once: true,
              },
            }
          );
          return;
        }

        // scroll-scrub
        gsap.fromTo(
          el,
          { clipPath: `inset(${initialInset} round ${radius})` },
          {
            clipPath: `inset(0% 0% round ${radius})`,
            ease: "none",
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              end: "center 52%",
              scrub: 0.6,
            },
          }
        );
      });
    },
    { scope: ref, dependencies: [mode, initialInset, radius] }
  );

  return (
    <div ref={ref} className={className} style={{ borderRadius: radius }}>
      {children}
    </div>
  );
}
