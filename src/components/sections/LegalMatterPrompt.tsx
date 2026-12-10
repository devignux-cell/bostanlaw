"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowDown } from "@phosphor-icons/react/dist/ssr";
import { EmphasizedCopy } from "@/components/EmphasizedCopy";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { trackEvent } from "@/lib/analytics";
import { ScrollTrigger } from "@/lib/gsap";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { legalDisclaimerPath } from "@/i18n/config";

type Matter = "yes" | "no" | null;

function LegalMatterWatermark() {
  const watermarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = watermarkRef.current;
    const section = element?.closest<HTMLElement>(".legal-matter");
    if (!element || !section) return;
    const wrap = element;
    const spotlight = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");

    function handlePointerMove(event: PointerEvent) {
      if (!spotlight.matches) return;
      const rect = wrap.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const isInside = x >= 0 && x <= rect.width && y >= 0 && y <= rect.height;

      if (!isInside) {
        wrap.style.setProperty("--reveal-radius", "0px");
        return;
      }

      wrap.style.setProperty("--reveal-x", `${x}px`);
      wrap.style.setProperty("--reveal-y", `${y}px`);
      wrap.style.setProperty("--reveal-radius", "190px");
    }

    function handlePointerLeave() {
      wrap.style.removeProperty("--reveal-radius");
    }

    section.addEventListener("pointermove", handlePointerMove, { passive: true });
    section.addEventListener("pointerleave", handlePointerLeave);
    spotlight.addEventListener("change", handlePointerLeave);
    return () => {
      section.removeEventListener("pointermove", handlePointerMove);
      section.removeEventListener("pointerleave", handlePointerLeave);
      spotlight.removeEventListener("change", handlePointerLeave);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-1/2 z-0 flex -translate-y-1/2 justify-center"
    >
      <div
        ref={watermarkRef}
        className="legal-matter-watermark relative w-[105vw] max-w-[1600px] shrink-0"
      >
        <Image
          src="/optimized/phonenumbervector.webp"
          alt=""
          width={1600}
          height={293}
          sizes="(min-width: 1524px) 1600px, 105vw"
          className="h-auto w-full max-w-none opacity-90"
        />
        <Image
          src="/optimized/phonenumbervector-light.webp"
          alt=""
          width={1600}
          height={293}
          sizes="(min-width: 1524px) 1600px, 105vw"
          className="legal-matter-watermark-light pointer-events-none absolute inset-0 h-auto w-full max-w-none opacity-90"
        />
      </div>
    </div>
  );
}

export function LegalMatterPrompt() {
  const questionRef = useScrollReveal<HTMLDivElement>();
  const supportingRef = useScrollReveal<HTMLDivElement>({ mode: "sequence", selector: "[data-matter-intro]", start: "top bottom" });
  const expectationsHeadingRef = useScrollReveal<HTMLHeadingElement>();
  const expectationsRef = useScrollReveal<HTMLUListElement>({ mode: "stagger" });
  const [matter, setMatter] = useState<Matter>(null);
  const { dictionary, language, ui } = useLanguage();
  const { legalMatter } = dictionary.homepage;

  useEffect(() => {
    if (matter) ScrollTrigger.refresh(true);
  }, [matter]);

  function choose(value: "yes" | "no") {
    setMatter(value);
    trackEvent("legal_matter_prompt", { answer: value });
    const target = value === "yes" ? legalMatter.yesReveal.ctaHref : legalMatter.noReveal.ctaHref;
    setTimeout(() => {
      document.querySelector(target)?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      });
    }, 420);
  }

  const reveal = matter === "yes" ? legalMatter.yesReveal : matter === "no" ? legalMatter.noReveal : null;

  return (
    <section id="matter" className="legal-matter relative overflow-hidden bg-ink text-white">
      <div className="relative mx-auto max-w-[1000px] px-7 pt-18 pb-20 text-center md:pb-24">
        <div ref={questionRef} className="relative z-10 mb-10 md:mb-14">
          <h2 className="section-heading m-0">
            <EmphasizedCopy className="heading-emphasis">{legalMatter.heading}</EmphasizedCopy>
          </h2>
          <p className="mt-4 text-lg text-balance text-[#B9B9B9]">
            {legalMatter.subheading}
          </p>
        </div>
        <div className="relative isolate flex flex-wrap justify-center gap-4">
          <LegalMatterWatermark />
          <Button
            onClick={() => choose("yes")}
            className={`relative z-10 h-auto min-w-[150px] rounded-lg border-[1.5px] border-brand px-[34px] py-[18px] text-lg font-semibold ${
              matter === "yes" ? "bg-brand text-white" : "bg-[rgba(255,0,0,0.19)] text-white hover:brightness-110"
            }`}
          >
            {ui.hero.yes}
          </Button>
          <Button
            onClick={() => choose("no")}
            variant="outline"
            className={`relative z-10 h-auto min-w-[150px] rounded-lg border-[1.5px] border-[#4A4A4A] px-[34px] py-[18px] text-lg font-semibold text-white hover:border-[#888] ${
              matter === "no" ? "bg-[#2A2A2A]" : "bg-[rgba(255,255,255,0.10)]"
            }`}
          >
            {ui.hero.no}
          </Button>
        </div>
        {reveal && (
          <div className="animate-bostan-reveal relative z-10 mt-7.5">
            <p className="mb-4.5 text-xl font-semibold text-[#E4E4E4]">
              {reveal.heading}
            </p>
            <Button
              variant={matter === "no" ? "outline" : "default"}
              nativeButton={false}
              className={`h-auto gap-2.5 rounded-md px-7.5 py-4 ${
                matter === "no" ? "border-[1.5px] border-white bg-transparent text-white hover:bg-white/10" : ""
              }`}
              render={
                <a href={reveal.ctaHref}>
                  {reveal.ctaLabel} <ArrowDown size={18} />
                </a>
              }
            />
          </div>
        )}
        <div className="legal-matter-support relative isolate z-10 mt-14 md:mt-23 lg:mt-30">
          <div ref={supportingRef}>
            <span data-matter-intro aria-hidden="true" className="mx-auto mb-5 block h-0.5 w-8 bg-brand md:mb-6" />
            <h3 className="text-[clamp(36px,4.4vw,58px)] leading-[1.04] tracking-[-0.015em] text-balance">
              <span data-matter-intro className="block">{legalMatter.supportingHeading}</span>{" "}
              <em data-matter-intro className="mx-auto mt-2.5 block max-w-[34ch] font-sans text-[0.59em] leading-[1.2] font-semibold tracking-[-0.025em] text-balance md:mt-3">{legalMatter.supportingEmphasis}</em>
            </h3>
            <p data-matter-intro className="mx-auto mt-5 max-w-[61ch] text-base leading-[1.7] text-white/88 md:mt-6 md:text-lg">
              {legalMatter.supportingBody}
            </p>
          </div>
          <h4 ref={expectationsHeadingRef} className="mt-11 font-heading text-[clamp(26px,2.3vw,32px)] leading-tight font-semibold md:mt-14">{legalMatter.expectationsHeading}</h4>
          <ul ref={expectationsRef} className="mt-5 grid gap-7 md:mt-6 md:grid-cols-3 md:gap-8 md:text-left lg:gap-12">
            {legalMatter.expectations.map(({ title, body }) => (
              <li key={title} className="mx-auto w-full max-w-[35ch] border-t border-white/15 pt-4 text-base leading-relaxed text-white/85 md:mx-0 md:max-w-none md:pt-5">
                <strong className="mb-1.5 block font-heading text-[22px] leading-tight font-semibold text-white">{title}</strong>{" "}{body}
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-10 max-w-[56ch] text-sm leading-relaxed text-white/80 md:mt-13">
            {ui.practiceAreaDialog.disclaimer}{" "}
            <a
              href={legalDisclaimerPath(language)}
              className="inline-block text-white underline underline-offset-4 focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              {dictionary.legal.heading}
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
