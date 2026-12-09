"use client";

import Image from "next/image";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { siteConfig, siteLogo } from "@/data/site";
import { toTelHref } from "@/lib/utils";
import { legalDisclaimerPath } from "@/i18n/config";

export function Footer() {
  const year = new Date().getFullYear();
  const { ui, dictionary, language } = useLanguage();

  return (
    <footer className="footer border-t border-line bg-white">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-5 px-7 pt-2">
        <Image
          {...siteLogo}
          alt={siteConfig.name}
          sizes="131px"
          className="h-12 w-36 object-contain px-[6.5px]"
        />
        <div className="flex flex-wrap items-center gap-6 text-sm text-muted-fg">
          <a
            href={toTelHref(siteConfig.phone)}
            className="font-medium text-ink"
          >
            {siteConfig.phone}
          </a>
          <span>{siteConfig.location}</span>
          <a href={legalDisclaimerPath(language)} className="underline decoration-line-strong underline-offset-4 hover:text-brand focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand">
            {dictionary.legal.heading}
          </a>
          <span>
            © {year} {siteConfig.legalName}
            <span className="sr-only"> {ui.footer.copyrightLabel}</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
