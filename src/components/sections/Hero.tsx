"use client";

import { useRef } from "react";
import Image from "next/image";
import { ArrowRight, Phone, ShieldCheck } from "@phosphor-icons/react/dist/ssr";
import { EmphasizedCopy } from "@/components/EmphasizedCopy";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { siteConfig, siteLogo } from "@/data/site";
import { cn, toTelHref } from "@/lib/utils";
import { gsap, useGSAP } from "@/lib/gsap";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import type { HeroContent, HeroVariant } from "@/types/homepage";

function Eyebrow() {
  const { dictionary } = useLanguage();
  const { hero } = dictionary.homepage;

  return (
    <div className="mb-6 inline-flex items-center gap-2.5 text-[13px] font-bold tracking-[0.08em] text-subtle-fg uppercase">
      <span className="inline-block h-0.5 w-[22px] bg-brand" />
      {hero.eyebrow} · {siteConfig.location}
    </div>
  );
}

function Headline({ content, className }: { content: HeroContent; className?: string }) {
  return (
    <h1
      className={`m-0 text-[clamp(48px,8vw,96px)] leading-[1.02] ${className ?? ""}`}
    >
      {content.headlineLead}
      <br />
      {content.headlineConnector}
      <span className="text-brand">{content.headlineAccent}</span>
    </h1>
  );
}

function PhoneDisplay({ size = "large" }: { size?: "large" | "medium" }) {
  const { ui } = useLanguage();

  return (
    <a href={toTelHref(siteConfig.phone)} className="inline-block text-ink">
      <div className="mb-0.5 text-xs font-bold tracking-[0.1em] text-subtle-fg uppercase">
        {ui.hero.callNowFree}
      </div>
      <div
        className={`font-semibold leading-none ${
          size === "large"
            ? "text-[clamp(34px,5.5vw,60px)]"
            : "text-[clamp(32px,4.5vw,52px)]"
        }`}
      >
        {siteConfig.phone}
      </div>
    </a>
  );
}

function DualCta() {
  const { ui } = useLanguage();

  return (
    <div className="mt-9 flex flex-wrap gap-3.5">
      <Button
        size="lg"
        nativeButton={false}
        className="h-auto gap-2.5 rounded-md px-[30px] py-[17px] text-[17px]"
        render={
          <a href="#contact">
            {ui.header.consultation} <ArrowRight size={18} />
          </a>
        }
      />
      <Button
        size="lg"
        variant="outline"
        nativeButton={false}
        className="h-auto gap-2.5 rounded-md border-[1.5px] border-ink px-[30px] py-[17px] text-[17px] text-ink"
        render={
          <a href={toTelHref(siteConfig.phone)}>
            <Phone weight="fill" size={18} /> {ui.hero.callNow}
          </a>
        }
      />
    </div>
  );
}

function HeroStatement() {
  const { dictionary } = useLanguage();
  const { hero } = dictionary.homepage;

  return (
    <div className="mx-auto max-w-[1200px] px-7 pt-24 pb-[84px]">
      <div className="max-w-[760px]">
        <Eyebrow />
        <Headline content={hero} />
        <p className="mt-7 max-w-[520px] text-[clamp(18px,2.4vw,22px)] leading-[1.5] text-[#4A4A4A]">
          {hero.subhead}
        </p>
      </div>
      <div className="mt-11">
        <PhoneDisplay />
      </div>
      <DualCta />
    </div>
  );
}

function HeroSplit() {
  const { dictionary, ui } = useLanguage();
  const { hero, legalMatter } = dictionary.homepage;

  return (
    <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-center gap-14 px-7 pt-20 pb-[76px] md:grid-cols-[1.15fr_0.85fr]">
      <div>
        <Eyebrow />
        <Headline
          content={hero}
          className="text-[clamp(48px,7vw,96px)]"
        />
        <p className="mt-6 max-w-[440px] text-xl leading-[1.5] text-[#4A4A4A]">
          {hero.subhead}
        </p>
        <div className="mt-7">
          <PhoneDisplay size="medium" />
        </div>
      </div>
      <div className="rounded-xl bg-ink px-[34px] py-10 text-white">
        <div className="mb-2 font-heading text-2xl leading-[1.2] font-bold">
          <EmphasizedCopy className="heading-emphasis">{legalMatter.heading}</EmphasizedCopy>
        </div>
        <p className="mb-6 text-[15px] leading-[1.5] text-[#B9B9B9]">
          {legalMatter.subheading}
        </p>
        <div className="flex gap-3">
          <Button
            render={<a href="#matter">{ui.hero.yes}</a>}
            nativeButton={false}
            className="h-auto flex-1 rounded-lg py-[18px] text-lg font-semibold"
          />
          <Button
            variant="outline"
            render={<a href="#matter">{ui.hero.no}</a>}
            nativeButton={false}
            className="h-auto flex-1 rounded-lg border-[1.5px] border-[#444] bg-transparent py-[18px] text-lg font-semibold text-white hover:bg-white/10"
          />
        </div>
      </div>
    </div>
  );
}

function HeroCentered() {
  const { dictionary } = useLanguage();
  const { hero } = dictionary.homepage;

  return (
    <div className="px-7 pt-21 pb-[76px] text-center">
      <Image
        {...siteLogo}
        alt={siteConfig.name}
        className="mx-auto mb-10 h-[clamp(34px,5vw,58px)] w-[clamp(51px,7.5vw,87px)] object-contain"
      />
      <div className="mb-[22px] inline-flex items-center gap-2.5 text-[13px] font-bold tracking-[0.08em] text-subtle-fg uppercase">
        {hero.eyebrow} · {siteConfig.location}
      </div>
      <Headline content={hero} className="text-center" />
      <p className="mx-auto mt-6 max-w-[520px] text-[clamp(18px,2.2vw,22px)] leading-[1.5] text-[#4A4A4A]">
        {hero.subhead}
      </p>
      <div className="mt-8 flex justify-center">
        <PhoneDisplay />
      </div>
      <div className="flex justify-center [&>div]:justify-center">
        <DualCta />
      </div>
    </div>
  );
}

function HeroPhoto() {
  const { dictionary, language } = useLanguage();
  const { heroPhoto } = dictionary.homepage;
  const hasStanWordmark = heroPhoto.primaryLine2.endsWith(" STAN");
  const backgroundRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const background = backgroundRef.current;
    const content = contentRef.current;
    const portrait = portraitRef.current;
    const trigger = background?.parentElement;
    if (!background || !content || !portrait || !trigger) return;

    const media = gsap.matchMedia();
    let hasEntered = false;

    media.add("(width >= 48rem) and (prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo(
        background,
        { yPercent: -3 },
        {
          yPercent: 3,
          ease: "none",
          scrollTrigger: {
            trigger,
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        },
      );
    });

    media.add("(prefers-reduced-motion: no-preference)", () => {
      if (hasEntered || trigger.getBoundingClientRect().bottom <= 0) return;
      hasEntered = true;

      const entrance = gsap.timeline();
      if (window.matchMedia("(width < 48rem)").matches) {
        entrance
          .from(content, { opacity: 0.55, y: 12, duration: 0.65, ease: "power3.out", clearProps: "opacity,transform" })
          .from(portrait, { opacity: 0.35, y: 16, duration: 0.74, ease: "power3.out", clearProps: "opacity,transform" }, 0.1);
      } else {
        entrance
          .fromTo(content, { autoAlpha: 0, y: 36 }, { autoAlpha: 1, y: 0, duration: 1.35, ease: "expo.out" })
          .fromTo(portrait, { autoAlpha: 0, y: 36 }, { autoAlpha: 1, y: 0, duration: 1.65, ease: "expo.out" }, "-=0.38");
      }

      const settleOnFocus = () => { entrance.progress(1); };
      trigger.addEventListener("focusin", settleOnFocus);
      return () => trigger.removeEventListener("focusin", settleOnFocus);
    });

    media.add("(prefers-reduced-motion: reduce)", () => {
      gsap.set([content, portrait], { autoAlpha: 1, y: 0 });
    });

    return () => media.revert();
  }, []);

  return (
    <>
      <div ref={backgroundRef} className="absolute inset-x-0 -top-[6%] -bottom-[6%] motion-safe:md:will-change-transform">
        <Image
          src="/optimized/hero-background.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="hero-photo-veil absolute inset-0" />
      <div className="relative mx-auto flex max-w-[1200px] flex-col items-center gap-5 px-7 pt-[104px] sm:pt-[150px] md:gap-10 lg:flex-row lg:items-start lg:justify-between lg:pt-[164px]">
        <div className="hero-photo-content min-w-0 w-full max-w-[600px] pb-4 md:pb-12 lg:pb-20">
          <div className="hero-brand-lockup w-full max-w-[31rem] max-md:mx-auto max-md:max-w-[22rem]">
            <div data-hero-brand-slot className="aspect-[3/1] w-full" aria-hidden="true" />
            <p data-hero-brand-descriptor className="font-heading text-[clamp(18px,2vw,25px)] leading-none font-bold tracking-[0.01em] text-ink uppercase">
              {language === "en" ? (
                <Image
                  src="/optimized/injury-attorney-wordmark.webp"
                  alt={heroPhoto.brandDescriptor}
                  width={640}
                  height={87}
                  className="h-[0.85em] w-auto max-md:mx-auto"
                  unoptimized
                />
              ) : heroPhoto.brandDescriptor}
            </p>
          </div>
          <div ref={contentRef}>
            <h1 className={cn("hero-title mt-6 text-ink max-md:text-balance", language === "es" && "hero-title--spanish", language === "ru" && "hero-title--cyrillic")}>
              <span className="hero-title-lead">{heroPhoto.primaryLine1}</span>{" "}
              <span className="tracking-[-0.01em] text-brand">
                {hasStanWordmark ? (
                  <>
                    <span className="sr-only">{heroPhoto.primaryLine2}</span>
                    <span aria-hidden="true" className="inline-block whitespace-nowrap">
                      {heroPhoto.primaryLine2.slice(0, -"STAN".length)}
                      <Image
                        src="/optimized/stan-wordmark.webp"
                        alt=""
                        width={720}
                        height={277}
                        unoptimized
                        className="inline-block h-[0.75em] w-auto align-[-0.02em]"
                      />
                    </span>
                  </>
                ) : heroPhoto.primaryLine2}
              </span>
            </h1>
            <p className="hero-supporting mt-4 max-w-[560px] text-pretty text-ink max-md:mx-auto md:mt-5">
              <EmphasizedCopy className="font-bold whitespace-nowrap text-brand">{heroPhoto.headline}</EmphasizedCopy>
            </p>
            <p className="mt-2 max-w-[560px] text-[15px] leading-[1.5] text-pretty text-[#333] max-md:mx-auto max-md:max-w-[36ch] sm:text-[17px]">
              {heroPhoto.subhead}{" "}
              <em className="font-semibold">{heroPhoto.subheadEmphasis}</em>
            </p>
            <div className="mt-6 flex min-w-0 flex-wrap justify-center gap-3 max-sm:mx-auto max-sm:max-w-[19rem] md:mt-7 md:justify-start md:gap-4">
              <Button
                size="lg"
                nativeButton={false}
                className="h-auto min-w-0 w-full gap-2.5 rounded-md px-4 py-[17px] text-center text-[15px] whitespace-normal sm:w-auto sm:px-[30px] sm:text-[17px]"
                render={
                  <a href="#contact">
                    {heroPhoto.ctaPrimaryLabel} <ArrowRight size={18} />
                  </a>
                }
              />
              <Button
                size="lg"
                variant="outline"
                nativeButton={false}
                className="h-auto min-h-12 min-w-0 w-full gap-2.5 rounded-md border-[1.5px] border-ink bg-transparent px-4 py-2.5 text-center whitespace-normal text-ink hover:bg-black/5 sm:w-auto sm:px-6"
                render={
                  <a href={toTelHref(siteConfig.phone)}>
                    <Phone weight="fill" aria-hidden="true" className="size-[18px] text-brand" />
                    <span className="flex flex-col items-center">
                      <span className="text-xs">{heroPhoto.ctaSecondaryLabel}{" "}</span>
                      <span className="whitespace-nowrap text-lg leading-tight font-bold tabular-nums">{siteConfig.phone}</span>
                    </span>
                  </a>
                }
              />
            </div>
            <div className="mt-5 flex items-center justify-center gap-2 text-center max-md:mx-auto max-md:max-w-[20rem] md:mt-7 md:justify-start md:gap-3 md:text-left">
              <ShieldCheck size={20} className="shrink-0 text-[rgba(51,51,51,0.7)]" />
              <p className="text-xs leading-[1.5] text-[rgba(51,51,51,0.7)]">
                {heroPhoto.trustLine}
              </p>
            </div>
          </div>
        </div>
        <div ref={portraitRef} className="hero-photo-portrait relative w-full max-w-[480px] shrink-0 max-md:max-w-[19rem] lg:w-[min(40vw,480px)] lg:self-end">
          <Image
            src="/optimized/stan-hero-cutout.webp"
            alt={dictionary.team.stan.imageAlt}
            width={1100}
            height={1258}
            priority
            sizes="(min-width: 1200px) 480px, (min-width: 1024px) 40vw, (min-width: 768px) 480px, min(304px, calc(100vw - 56px))"
            className="h-auto w-full object-contain"
          />
          <a
            href={toTelHref(siteConfig.phone)}
            className="absolute -right-4 bottom-10 hidden w-[260px] flex-col gap-2.5 rounded-sm bg-[rgba(255,0,0,0.4)] px-4 py-3 text-white shadow-[4px_4px_4px_rgba(0,0,0,0.15)] backdrop-blur-[8px] lg:flex"
          >
            <p className="text-[11px] leading-[1.3] text-white/85 italic">
              {heroPhoto.floatingChipEyebrow}
            </p>
            <p className="text-sm leading-[1.4]">{heroPhoto.floatingChipBody}</p>
            <p className="text-2xl font-bold tracking-tight">{siteConfig.phone}</p>
          </a>
        </div>
      </div>
    </>
  );
}

const variants: Record<HeroVariant, () => React.JSX.Element> = {
  statement: HeroStatement,
  split: HeroSplit,
  centered: HeroCentered,
  photo: HeroPhoto,
};

export function Hero() {
  const { dictionary } = useLanguage();
  const revealRef = useScrollReveal<HTMLElement>();
  const { heroVariant } = dictionary.homepage;
  const Variant = variants[heroVariant];

  return (
    <section
      ref={heroVariant === "photo" ? undefined : revealRef}
      id="top"
      className={cn("hero", heroVariant === "photo" && "relative overflow-hidden bg-ink")}
    >
      <Variant />
    </section>
  );
}
