"use client";

import type { ReactNode } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export function ScrollReveal({ children, className, stagger }: { children: ReactNode; className?: string; stagger?: string }) {
  const ref = useScrollReveal<HTMLDivElement>({ mode: stagger ? "stagger" : undefined, selector: stagger });
  return <div ref={ref} className={className}>{children}</div>;
}
