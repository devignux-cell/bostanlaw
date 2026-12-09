"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { CaretDown, Check, Globe, Phone } from "@phosphor-icons/react/dist/ssr";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { legalDisclaimerPath, localeOptions, localePath, type Locale } from "@/i18n/config";
import { siteConfig, siteLogo } from "@/data/site";
import { toTelHref } from "@/lib/utils";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

const SCROLL_THRESHOLD = 120;
// Match the existing brand animation's canvas with the cropped wordmark.
const HERO_LOGO_LEFT_INSET = 97 / 2172;
const COMPACT_PHONE_SCALE = 8 / 9;

function saveLanguagePreference(locale: Locale) {
  document.cookie = `NEXT_LOCALE=${locale}; Max-Age=31536000; Path=/; SameSite=Lax`;
}

function LanguageSwitcher({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const onLegalPage = pathname.endsWith("/legal-disclaimer");
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const { ui } = useLanguage();

  useEffect(() => {
    function closeOnOutside(event: PointerEvent) {
      if (!containerRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape" && open) {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }
    document.addEventListener("pointerdown", closeOnOutside);
    document.addEventListener("keydown", closeOnEscape);
    return () => {
      document.removeEventListener("pointerdown", closeOnOutside);
      document.removeEventListener("keydown", closeOnEscape);
    };
  }, [open]);

  function handleChoose(event: React.MouseEvent<HTMLAnchorElement>, nextLocale: Locale) {
    saveLanguagePreference(nextLocale);
    setOpen(false);
    if (nextLocale === locale) return;
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const destination = onLegalPage ? legalDisclaimerPath(nextLocale) : localePath(nextLocale);
    window.location.assign(`${destination}${window.location.search}${window.location.hash}`);
  }

  return (
    <div ref={containerRef} className="relative shrink-0 text-ink">
      <button
        ref={triggerRef}
        type="button"
        aria-label={ui.language.currentAriaLabel}
        aria-expanded={open}
        aria-controls="site-language-options"
        onClick={() => setOpen((value) => !value)}
        className="flex min-h-11 items-center gap-0.5 rounded-full px-1 text-xs font-semibold transition-[background-color] hover:bg-white/70 focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none sm:gap-1.5 sm:px-2 sm:text-sm"
      >
        <Globe size={18} weight="regular" aria-hidden="true" />
        <span>{locale.toUpperCase()}</span>
        <CaretDown size={11} weight="bold" aria-hidden="true" />
      </button>
      {open && (
        <nav
          id="site-language-options"
          aria-label={ui.language.menuLabel}
          className="absolute top-full right-0 z-60 mt-2 min-w-[205px] rounded-[10px] border border-line bg-white p-1.5 shadow-[0_18px_50px_rgba(0,0,0,0.16)] max-sm:right-[-82px]"
        >
          {localeOptions.map((option) => (
            <a
              key={option.code}
              href={onLegalPage ? legalDisclaimerPath(option.code) : localePath(option.code)}
              hrefLang={option.code}
              lang={option.code}
              aria-current={option.code === locale ? "page" : undefined}
              onClick={(event) => handleChoose(event, option.code)}
              className="flex min-h-11 items-center gap-3 rounded-[8px] px-3 text-sm font-semibold text-ink transition-[background-color,color] hover:bg-cream hover:text-brand focus-visible:bg-cream focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none"
            >
              <Image src={option.flag} alt="" width={24} height={16} className="h-4 w-6 rounded-[2px] object-cover" />
              <span className="flex-1">{option.label}</span>
              {option.code === locale && <Check size={16} weight="bold" className="text-brand" aria-hidden="true" />}
            </a>
          ))}
        </nav>
      )}
    </div>
  );
}

export function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const brandBaseRef = useRef<HTMLDivElement>(null);
  const brandLinkRef = useRef<HTMLAnchorElement>(null);
  const phoneNumberRef = useRef<HTMLSpanElement>(null);
  const { dictionary, language, ui } = useLanguage();
  const pathname = usePathname();
  const onLegalPage = pathname.endsWith("/legal-disclaimer");
  const homeHref = localePath(language);
  const hasHeroBrand = pathname === homeHref && dictionary.homepage.heroVariant === "photo";

  useGSAP(() => {
    const base = brandBaseRef.current;
    const link = brandLinkRef.current;
    const phoneNumber = phoneNumberRef.current;
    const slot = document.querySelector<HTMLElement>("[data-hero-brand-slot]");
    const descriptor = document.querySelector<HTMLElement>("[data-hero-brand-descriptor]");
    if (!hasHeroBrand || !base || !link || !phoneNumber || !slot) return;

    const measure = () => {
      const compact = base.getBoundingClientRect();
      const expanded = slot.getBoundingClientRect();
      const inset = window.matchMedia("(min-width: 48rem)").matches ? HERO_LOGO_LEFT_INSET : 0;
      return {
        x: expanded.left - compact.left - expanded.width * inset,
        y: expanded.top + window.scrollY - compact.top,
        width: expanded.width,
      };
    };

    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      gsap
        .timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            start: 0,
            end: SCROLL_THRESHOLD,
            scrub: true,
            invalidateOnRefresh: true,
          },
        })
        .fromTo(
          link,
          {
            x: () => measure().x,
            y: () => measure().y,
            // Size the image directly so the browser draws it from the full-resolution source.
            width: () => measure().width,
          },
          { x: 0, y: 0, width: () => base.getBoundingClientRect().width, autoRound: false },
          0,
        )
        .fromTo(phoneNumber, { scale: 1 }, { scale: COMPACT_PHONE_SCALE }, 0);
      if (descriptor) {
        gsap.fromTo(
          descriptor,
          { autoAlpha: 1, y: 0 },
          {
            autoAlpha: 0,
            y: -8,
            ease: "none",
            scrollTrigger: { start: 0, end: SCROLL_THRESHOLD * 0.75, scrub: true },
          },
        );
      }
    });
    media.add("(prefers-reduced-motion: reduce)", () => {
      const update = () => {
        const expanded = window.scrollY < SCROLL_THRESHOLD / 2;
        const geometry = expanded ? measure() : { x: 0, y: 0, width: "100%" };
        gsap.set(link, { ...geometry, autoRound: false });
        gsap.set(phoneNumber, { scale: expanded ? 1 : COMPACT_PHONE_SCALE });
        if (descriptor) gsap.set(descriptor, { autoAlpha: expanded ? 1 : 0, y: 0 });
      };
      ScrollTrigger.create({ start: 0, end: SCROLL_THRESHOLD, onUpdate: update, onRefresh: update });
      update();
    });

    return () => media.revert();
  }, { dependencies: [hasHeroBrand], revertOnUpdate: true });

  useEffect(() => {
    let frame = 0;
    const updateHeader = () => {
      frame = 0;
      const header = headerRef.current;
      if (!header) return;
      const progress = Math.min(Math.max(window.scrollY / SCROLL_THRESHOLD, 0), 1);
      header.style.backgroundColor = `rgb(255 255 255 / ${progress * 0.95})`;
      header.style.borderColor = `rgb(236 236 232 / ${progress})`;
      header.style.backdropFilter = `blur(${progress * 12}px)`;
      header.style.setProperty("-webkit-backdrop-filter", `blur(${progress * 12}px)`);
    };
    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(updateHeader);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header
      ref={headerRef}
      data-hero-brand={hasHeroBrand ? "true" : undefined}
      className="header fixed inset-x-0 top-0 z-50 border-b"
      style={{ backgroundColor: "rgb(255 255 255 / 0)", borderColor: "rgb(236 236 232 / 0)", backdropFilter: "blur(0px)", WebkitBackdropFilter: "blur(0px)" }}
    >
      <div className="mx-auto flex h-20 max-w-[1200px] items-center justify-between gap-1 px-3 sm:h-28 sm:gap-4 sm:px-7 lg:h-32">
        <div ref={brandBaseRef} className="header-brand-base w-[clamp(5rem,22vw,8rem)] shrink-0 sm:w-[150px] lg:w-[190px]">
          <a ref={brandLinkRef} href={onLegalPage ? homeHref : "#top"} className="header-brand-link flex items-center">
            <Image {...siteLogo} alt={siteConfig.name} className={hasHeroBrand ? "h-auto" : "h-auto w-full"} loading="eager" fetchPriority="high" unoptimized />
          </a>
        </div>
        <div className="flex min-w-0 items-center gap-0.5 sm:gap-3 lg:gap-6">
          <LanguageSwitcher locale={language} />
          <a
            href={toTelHref(siteConfig.phone)}
            aria-label={`${ui.header.callAria} ${siteConfig.phone}`}
            className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-lg px-1.5 py-2.5 text-ink transition-colors duration-200 hover:bg-white/70 focus-visible:bg-white focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:outline-none motion-reduce:transition-none sm:px-3.5"
          >
            <Phone weight="fill" aria-hidden="true" className="hidden size-[18px] text-brand sm:block" />
            <span ref={phoneNumberRef} className="origin-right whitespace-nowrap text-[0.84375rem] leading-none font-extrabold tracking-tight italic tabular-nums sm:origin-left sm:text-lg sm:tracking-normal">
              {siteConfig.phone}
            </span>
          </a>
          <Button
            render={<a href={onLegalPage ? `${homeHref}#contact` : "#contact"}>{ui.header.consultation}</a>}
            nativeButton={false}
            size="lg"
            className="h-auto min-h-11 min-w-0 max-w-[108px] shrink rounded-[10px] px-2 py-1 text-center text-xs leading-tight font-semibold whitespace-normal sm:max-w-none sm:px-5 sm:text-base"
          />
        </div>
      </div>
    </header>
  );
}
