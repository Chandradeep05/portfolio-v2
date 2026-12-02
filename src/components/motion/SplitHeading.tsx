"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

interface SplitHeadingProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "div";
  className?: string;
  trigger?: "mount" | "scroll";
  delay?: number;
  stagger?: number;
  yOffset?: number;
}

/**
 * Accessible word-level reveal heading.
 * - Preserves full string via aria-label on the heading element so screen readers are never fragmented.
 * - Renders visible at opacity: 1 in SSR / reduced-motion environments; GSAP animates synchronously on mount.
 */
export function SplitHeading({
  text,
  as: Tag = "h2",
  className = "",
  trigger = "scroll",
  delay = 0,
  stagger = 0.045,
  yOffset = 28,
}: SplitHeadingProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const words = text.split(" ");

  useGSAP(
    () => {
      const el = containerRef.current;
      if (!el) return;

      const wordEls = el.querySelectorAll<HTMLElement>(".split-word-inner");
      if (!wordEls.length) return;

      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tweenVars: gsap.TweenVars = {
          y: 0,
          opacity: 1,
          duration: 0.72,
          ease: "power3.out",
          stagger,
          delay,
          clearProps: "transform,willChange",
        };

        if (trigger === "scroll") {
          tweenVars.scrollTrigger = {
            trigger: el,
            start: "top 86%",
            once: true,
          };
        }

        gsap.fromTo(
          wordEls,
          { y: yOffset, opacity: 0 },
          tweenVars
        );
      });
    },
    { scope: containerRef, dependencies: [text, trigger, delay] }
  );

  return (
    <div ref={containerRef} className="inline-block w-full">
      <Tag className={className} aria-label={text}>
        {words.map((word, index) => (
          <span
            key={`${word}-${index}`}
            aria-hidden="true"
            className="inline-block overflow-hidden align-top pb-[0.06em]"
          >
            <span className="split-word-inner inline-block">
              {word}
              {index < words.length - 1 ? "\u00A0" : ""}
            </span>
          </span>
        ))}
      </Tag>
    </div>
  );
}
