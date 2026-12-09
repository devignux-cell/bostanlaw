import Image from "next/image";
import { BrandCopy } from "@/components/BrandCopy";
import { BioDisclosure } from "@/components/sections/BioDisclosure";
import { ScrollReveal } from "@/components/ScrollReveal";
import { siteConfig } from "@/data/site";
import type { TeamCopy } from "@/i18n/types";

const paragraphClass = "max-w-[72ch] text-[16px] leading-[1.75] text-[#444] sm:text-[17px]";
const portraitSizes = "(min-width: 1200px) 440px, (min-width: 1024px) 40vw, (min-width: 640px) 480px, calc(100vw - 56px)";
const portraitClass = "aspect-[5/4] w-full rounded-[20px] object-cover object-top";

export function TeamSection({ copy }: { copy: TeamCopy }) {
  return (
    <section id="team" aria-labelledby="team-heading" className="border-b border-line bg-white">
      <div className="mx-auto max-w-[1200px] px-7 py-22">
        <ScrollReveal className="mb-12 text-center sm:mb-16 sm:text-left">
          <h2 id="team-heading" className="m-0 text-[clamp(34px,4.5vw,52px)] leading-[1.1] text-ink">
            {copy.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-[34rem] text-lg leading-[1.5] text-subtle-fg sm:mx-0 sm:max-w-none sm:text-xl">{copy.subtitle}</p>
        </ScrollReveal>

        <article aria-labelledby="stan-heading" className="text-left">
          <div className="grid items-start gap-9 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14">
            <ScrollReveal className="mx-auto w-full max-w-[480px] lg:max-w-none">
              <Image
                src="/optimized/stan-bio-crop.webp"
                alt={copy.stan.imageAlt}
                width={885}
                height={744}
                sizes={portraitSizes}
                className={portraitClass}
              />
            </ScrollReveal>
            <ScrollReveal className="min-w-0 lg:pt-2">
              <h3 id="stan-heading" className="m-0 text-[clamp(30px,3.3vw,42px)] leading-[1.15] text-ink">
                {copy.stan.name}
              </h3>
              <p className="mt-3 mb-7 text-[15px] font-bold leading-[1.5] tracking-[0.01em] text-brand sm:text-base">
                {copy.stan.role}, <BrandCopy>{siteConfig.name}</BrandCopy>
              </p>
              <p className={paragraphClass}><BrandCopy>{copy.stan.paragraphs[0]}</BrandCopy></p>
              <BioDisclosure readFullBio={copy.readFullBio} showLess={copy.showLess}>
                {copy.stan.paragraphs.slice(1).map((paragraph) => (
                  <p key={paragraph} className={paragraphClass}><BrandCopy>{paragraph}</BrandCopy></p>
                ))}
              </BioDisclosure>
            </ScrollReveal>
          </div>
        </article>

        <article aria-labelledby="paulina-heading" className="mt-20 border-t border-line pt-14 text-left sm:mt-24 sm:pt-16">
          <div className="grid items-start gap-9 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] lg:gap-14">
            <ScrollReveal className="mx-auto w-full max-w-[480px] lg:max-w-none">
              <Image
                src="/optimized/paulina-bio.webp"
                alt={copy.paulina.name}
                width={1280}
                height={859}
                sizes={portraitSizes}
                className={portraitClass}
              />
            </ScrollReveal>
            <ScrollReveal className="min-w-0 lg:pt-2">
              <h3 id="paulina-heading" className="m-0 text-[clamp(30px,3.3vw,42px)] leading-[1.15] text-ink">
                {copy.paulina.name}
              </h3>
              <p className="mt-3 mb-7 text-[15px] font-bold leading-[1.5] tracking-[0.01em] text-brand sm:text-base">
                {copy.paulina.role}, <BrandCopy>{siteConfig.name}</BrandCopy>
              </p>
              <div className="space-y-5">
                {copy.paulina.paragraphs.map((paragraph) => (
                  <p key={paragraph} className={paragraphClass}><BrandCopy>{paragraph}</BrandCopy></p>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </article>
      </div>
    </section>
  );
}
