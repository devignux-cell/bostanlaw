"use client";

import { useRef, type RefObject } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

interface ScrollRevealOptions {
  /** Stagger neighbors as they enter, or sequence a short group from one trigger. */
  mode?: "stagger" | "sequence";
  selector?: string;
  start?: string;
}

export function useScrollReveal<T extends HTMLElement>(
  options?: ScrollRevealOptions,
): RefObject<T | null> {
  const ref = useRef<T>(null);
  const { mode, selector, start = "top bottom+=24px" } = options ?? {};

  useGSAP(
    () => {
      const root = ref.current;
      if (!root) return;
      const targets = selector
        ? Array.from(root.querySelectorAll(selector))
        : mode === "stagger" ? Array.from(root.children) : [root];
      const triggers = mode === "sequence" ? [root] : targets;
      const media = gsap.matchMedia();
      const entered = new WeakSet<Element>();

      media.add("(prefers-reduced-motion: no-preference)", (context) => {
        const active = new Set<gsap.core.Tween>();
        const reveal = context.add("reveal", (incoming: Element[]) => {
          const available = incoming.filter((element) => {
            if (entered.has(element)) return false;
            entered.add(element);

            // Leave already-visible content readable after jump links, rapid scrolls or refreshes.
            const top = element.getBoundingClientRect().top;
            return top >= window.innerHeight * 0.86 && top <= window.innerHeight + 48
              && !element.contains(document.activeElement);
          });
          if (!available.length) return;

          const tween = gsap.from(mode === "sequence" ? targets : available, {
            opacity: 0,
            y: 16,
            duration: 0.74,
            ease: "power3.out",
            stagger: 0.09,
            clearProps: "opacity,transform",
            onComplete: () => { active.delete(tween); },
          });
          active.add(tween);
        });

        ScrollTrigger.batch(triggers, {
          start,
          end: "top 80%",
          once: true,
          interval: 0.035,
          batchMax: 4,
          onEnter: (incoming) => reveal(incoming),
        });

        function settleOnFocus(event: FocusEvent) {
          if (!(event.target instanceof Element)) return;
          const focused = event.target;
          for (const tween of active) {
            if (tween.targets().some((target) => target instanceof Element && target.contains(focused))) tween.progress(1);
          }
        }

        root.addEventListener("focusin", settleOnFocus);
        return () => root.removeEventListener("focusin", settleOnFocus);
      });

      return () => media.revert();
    },
    { scope: ref, dependencies: [mode, selector, start], revertOnUpdate: true },
  );

  return ref;
}
