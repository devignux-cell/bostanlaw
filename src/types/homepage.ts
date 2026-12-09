export type HeroVariant = "statement" | "split" | "centered" | "photo";

export interface HeroContent {
  eyebrow: string;
  headlineLead: string;
  headlineConnector: string;
  headlineAccent: string;
  subhead: string;
}

export interface HeroPhotoContent {
  brandDescriptor: string;
  primaryLine1: string;
  primaryLine2: string;
  headline: string;
  subhead: string;
  subheadEmphasis: string;
  trustLine: string;
  ctaPrimaryLabel: string;
  ctaSecondaryLabel: string;
  floatingChipEyebrow: string;
  floatingChipBody: string;
}

export interface LegalMatterReveal {
  heading: string;
  ctaLabel: string;
  ctaHref: string;
}

export interface LegalMatterContent {
  heading: string;
  subheading: string;
  yesReveal: LegalMatterReveal;
  noReveal: LegalMatterReveal;
  supportingHeading: string;
  supportingEmphasis: string;
  supportingBody: string;
  expectationsHeading: string;
  expectations: { title: string; body: string }[];
}

export interface WhyChooseItem {
  name: string;
  body: string;
  /** Public path to the card's background photo. */
  image: string;
}

export interface HomepageContent {
  heroVariant: HeroVariant;
  hero: HeroContent;
  heroPhoto: HeroPhotoContent;
  legalMatter: LegalMatterContent;
  whyChoose: WhyChooseItem[];
}
