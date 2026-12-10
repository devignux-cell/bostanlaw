export type HeroVariant = "statement" | "split" | "centered" | "photo";

// Each locale controls the emphasis position and the surrounding spaces.
export type EmphasizedText = readonly [before: string, emphasis: string, after?: string];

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
  headline: EmphasizedText;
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
  heading: EmphasizedText;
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
