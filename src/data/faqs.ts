import type { Faq } from "@/types/faq";

export const faqsByLanguage: Record<"en" | "es", Faq[]> = {
  en: [
    {
      question: "How much does it cost?",
      answer: "Free consultation. Zero upfront costs. You pay no legal fee unless we win your case.",
    },
    {
      question: "How long do I have to file?",
      answer: ["In Massachusetts, the standard deadline is ", "three years", ", though shorter notice rules can apply—and deadlines vary if your injury happened in another state. Reach out early so we can confirm the exact timeline for your claim and protect your right to recover."],
    },
    {
      question: "Should I call my insurance company?",
      answer: "Talk to us first. Insurance adjusters are trained to minimize payouts—we'll handle the communications and protect your claim from day one.",
    },
  ],
  es: [
    {
      question: "¿Cuánto cuesta?",
      answer: "Consulta gratuita. Sin costos por adelantado. Usted no paga honorarios legales a menos que ganemos su caso.",
    },
    {
      question: "¿Cuánto tiempo tengo para presentar un reclamo?",
      answer: ["En Massachusetts, el plazo habitual es de ", "tres años", ", aunque pueden aplicarse plazos de notificación más cortos. Los plazos varían si la lesión ocurrió en otro estado. Comuníquese pronto con nosotros para que podamos confirmar el plazo exacto de su reclamación y proteger su derecho a obtener compensación."],
    },
    {
      question: "¿Debo llamar a mi compañía de seguros?",
      answer: "Hable primero con nosotros. Los ajustadores de seguros están capacitados para minimizar los pagos. Nosotros nos encargaremos de las comunicaciones y protegeremos su reclamación desde el primer día.",
    },
  ],
};

export const faqs = faqsByLanguage.en;
