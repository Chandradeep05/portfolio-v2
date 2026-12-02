"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

interface ArthSectionRevealProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * ScrollTrigger entrance wrapper honoring prefers-reduced-motion.
 */
export function ArthSectionReveal({ children, className = "" }: ArthSectionRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const items = root.querySelectorAll<HTMLElement>(".arth-reveal-item");
        if (!items.length) return;

        items.forEach((item) => {
          gsap.fromTo(
            item,
            { y: 18, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.58,
              ease: "power3.out",
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: item,
                start: "top 88%",
                once: true,
              },
            }
          );
        });
      });
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
