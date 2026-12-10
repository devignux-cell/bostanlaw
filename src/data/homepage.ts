import type { HomepageContent } from "@/types/homepage";

export const homepageContentByLanguage: Record<"en" | "es", HomepageContent> = {
  en: {
    heroVariant: "photo",
    hero: {
      eyebrow: "Personal Injury Attorney",
      headlineLead: "Injured?",
      headlineConnector: "Let's ",
      headlineAccent: "talk.",
      subhead:
        "Free consultation. No fee unless we win. You focus on healing - we handle the rest.",
    },
    heroPhoto: {
      brandDescriptor: "Injury Attorney",
      primaryLine1: "Injured?",
      primaryLine2: "CALL STAN",
      headline: ["Hurt in an accident? ", "Call Stan!"],
      subhead: "Your consultation is completely free, and you never pay a fee unless we recover compensation for you.",
      subheadEmphasis: "Straight answers, zero pressure.",
      trustLine: "No pressure. No obligation. We're here for you.",
      ctaPrimaryLabel: "Free Consultation",
      ctaSecondaryLabel: "Call Us Today",
      floatingChipEyebrow: "Call Us Today",
      floatingChipBody:
        "Dedicated to getting you the justice and compensation you deserve",
    },
    legalMatter: {
      heading: ["Do you have a ", "legal matter?"],
      subheading: "We’re here for you. Just tell us where you're at.",
      yesReveal: {
        heading: "Let's talk. Tell us what happened ->",
        ctaLabel: "Tell us about it",
        ctaHref: "#contact",
      },
      noReveal: {
        heading: "No problem. Here's how we help - take a look.",
        ctaLabel: "Learn More",
        ctaHref: "#areas",
      },
      supportingHeading: "Real people. Fast action.",
      supportingEmphasis: "Focused on maximizing your recovery.",
      supportingBody: "When you contact BOSTAN LAW, you reach our team directly—never an AI receptionist or automated maze. We move quickly from day one to investigate your claim, handle the insurance companies, and push for the full compensation you deserve.",
      expectationsHeading: "What you can expect",
      expectations: [
        { title: "A real person answers:", body: "Speak directly with our team when you call or reach out, with prompt updates as your case moves forward." },
        { title: "Urgency from day one:", body: "We act fast to preserve evidence, request records, and keep pressure on insurers rather than letting your file sit." },
        { title: "Built for maximum value:", body: "Every case is prepared thoroughly to pursue the full financial recovery supported by the facts and available coverage." },
      ],
    },
    whyChoose: [
      {
        name: "Always Accessible",
        body:
          "When you have questions, you'll speak with a real person who is ready to help. We respond promptly because clear communication matters every step of the way.",
        image: "/optimized/why-accessible-telephone.webp",
      },
      {
        name: "Personal Attention",
        body:
          "You'll work directly with your attorney from your first consultation through the resolution of your case. No unnecessary handoffs. Just consistent, personal guidance every step of the way.",
        image: "/optimized/why-personal-attention.webp",
      },
      {
        name: "Client-First Representation",
        body:
          "Every case deserves thoughtful preparation, honest guidance, and dedicated advocacy. From your first consultation to the resolution of your case, we're committed to protecting your rights and helping you move forward with confidence.",
        image: "/optimized/why-client-first.webp",
      },
    ],
  },
  es: {
    heroVariant: "photo",
    hero: {
      eyebrow: "Abogado de lesiones personales",
      headlineLead: "¿Lesionado?",
      headlineConnector: "Hablemos",
      headlineAccent: ".",
      subhead:
        "Consulta gratis. No cobramos honorarios a menos que ganemos. Usted se concentra en sanar - nosotros nos encargamos del resto.",
    },
    heroPhoto: {
      brandDescriptor: "Abogado de lesiones personales",
      primaryLine1: "¿Se lesionó?",
      primaryLine2: "LLAME A STAN",
      headline: ["¿Se lesionó en un accidente? ", "¡Llame a Stan!"],
      subhead: "Su consulta es totalmente gratuita y usted nunca paga honorarios a menos que obtengamos una compensación para usted.",
      subheadEmphasis: "Respuestas claras, sin presión.",
      trustLine: "Sin presión. Sin obligación. Estamos aquí para ayudarle.",
      ctaPrimaryLabel: "Consulta gratis",
      ctaSecondaryLabel: "Llámenos hoy",
      floatingChipEyebrow: "Llámenos hoy",
      floatingChipBody:
        "Dedicados a conseguir la justicia y compensación que usted merece",
    },
    legalMatter: {
      heading: ["¿Tiene un ", "asunto legal?"],
      subheading: "Estamos aquí para ayudarle. Díganos en qué situación se encuentra.",
      yesReveal: {
        heading: "Hablemos. Cuéntenos qué pasó →",
        ctaLabel: "Cuéntenos su caso",
        ctaHref: "#contact",
      },
      noReveal: {
        heading: "No hay problema. Así podemos ayudarle - mire aquí.",
        ctaLabel: "Ver más",
        ctaHref: "#areas",
      },
      supportingHeading: "Personas reales. Acción rápida.",
      supportingEmphasis: "Nos enfocamos en maximizar su compensación.",
      supportingBody: "Al comunicarse con BOSTAN LAW, hablará directamente con nuestro equipo, sin recepcionistas de inteligencia artificial ni laberintos automatizados. Actuamos con rapidez desde el primer día para investigar su reclamación, tratar con las aseguradoras y buscar toda la compensación que usted merece.",
      expectationsHeading: "Qué puede esperar",
      expectations: [
        { title: "Le atiende una persona:", body: "Hable directamente con nuestro equipo cuando llame o se ponga en contacto con nosotros. Le mantendremos al tanto a medida que avance su caso." },
        { title: "Urgencia desde el primer día:", body: "Actuamos con rapidez para preservar pruebas, solicitar expedientes y mantener la presión sobre las aseguradoras sin dejar su caso estancado." },
        { title: "Buscamos el máximo valor:", body: "Preparamos cada caso a fondo para buscar toda la compensación económica que permitan los hechos y la cobertura disponible." },
      ],
    },
    whyChoose: [
      {
        name: "Siempre accesibles",
        body:
          "Cuando tenga preguntas, hablará con una persona real lista para ayudarle. Respondemos con prontitud porque la comunicación clara importa en cada paso.",
        image: "/optimized/why-accessible-telephone.webp",
      },
      {
        name: "Atención personal",
        body:
          "Trabajará directamente con su abogado desde la primera consulta hasta la resolución de su caso. Sin cambios innecesarios de representante. Solo orientación constante y personal en cada paso.",
        image: "/optimized/why-personal-attention.webp",
      },
      {
        name: "Representación centrada en el cliente",
        body:
          "Cada caso merece preparación cuidadosa, orientación honesta y defensa dedicada. Desde su primera consulta hasta la resolución de su caso, estamos comprometidos a proteger sus derechos y ayudarle a avanzar con confianza.",
        image: "/optimized/why-client-first.webp",
      },
    ],
  },
};

export const homepageContent = homepageContentByLanguage.en;
