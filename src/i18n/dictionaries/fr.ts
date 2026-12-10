import { createDictionary } from "@/i18n/create-dictionary";
import { teamByLocale } from "@/i18n/team";
import { legalByLocale } from "@/i18n/legal";

export default createDictionary({
  locale: "fr",
  team: teamByLocale.fr,
  legal: legalByLocale.fr,
  ui: {
    language: { currentAriaLabel: "Choisir la langue du site", menuLabel: "Langues disponibles" },
    header: { consultation: "Consultation gratuite", callAria: "Appeler le" },
    footer: { copyrightLabel: "Tous droits réservés" },
    hero: { callNowFree: "Appelez, c’est gratuit", callNow: "Appeler", yes: "Oui", no: "Non", portraitAlt: "Avocat de BOSTAN LAW" },
    practiceAreas: { heading: "Domaines de pratique", subheading: ["Chaque blessure a une histoire. ", "Nous veillons à ce que la vôtre soit entendue."], ctaIntro: "Si l’une de ces situations vous concerne,", ctaStrong: "parlons-en.", ctaLabel: "Obtenez une consultation gratuite" },
    practiceAreaDialog: { learnMore: "En savoir plus", eyebrow: "Domaine de pratique", whatToKnow: "Ce qu’il faut savoir", close: "Fermer les détails", disclaimer: "Informations générales, pas un conseil juridique." },
    whyChoose: { headingLead: "Pourquoi nos clients font confiance à", subheading: "Des réponses franches. Une attention personnelle. Un engagement éprouvé." },
    faq: { heading: "Questions fréquentes" },
    findUs: { headingLead: "Où nous", headingStrong: "trouver", mapTitle: "Emplacement de BOSTAN LAW", viewMapsAria: "Voir sur Google Maps", directionsAria: "Obtenir l’itinéraire" },
    contact: { headingLine1: "Racontez-nous", headingLine2: "votre histoire.", subheading: "Consultation gratuite. Réponse rapide. Aucun honoraire si nous ne gagnons pas votre dossier.", callNow: "Appelez maintenant", name: "Nom", phone: "Téléphone", email: "Adresse e-mail", message: "Que s’est-il passé ?", submit: "Envoyer — demander ma consultation gratuite", mailSubject: "Demande de consultation gratuite", mailMessageLabel: "Ce qui s’est passé", submitNote: "L’envoi ouvrira votre application de messagerie avec un message prêt à être envoyé.", siteLanguage: "Langue du site", requiredError: "Veuillez remplir ce champ.", emailError: "Veuillez saisir une adresse e-mail valide." },
    recaptcha: { checkbox: "Je ne suis pas un robot", privacy: "Confidentialité", terms: "Conditions", confirm: "Veuillez confirmer que vous n’êtes pas un robot pour continuer." },
  },
  hero: { eyebrow: "Avocat en dommages corporels", headlineLead: "Blessé ?", headlineConnector: "Parlons", headlineAccent: "-en.", subhead: "Consultation gratuite. Aucun honoraire si nous ne gagnons pas. Concentrez-vous sur votre guérison, nous nous occupons du reste." },
  heroPhoto: { brandDescriptor: "Avocat en dommages corporels", primaryLine1: "Blessé ?", primaryLine2: "APPELEZ STAN", headline: ["Vous avez été blessé dans un accident ? ", "Appelez Stan !"], subhead: "Votre consultation est entièrement gratuite et vous ne payez aucun honoraire si nous n’obtenons pas d’indemnisation pour vous.", subheadEmphasis: "Des réponses franches, sans pression.", trustLine: "Sans pression. Sans engagement. Nous sommes là pour vous.", ctaPrimaryLabel: "Consultation gratuite", ctaSecondaryLabel: "Appelez-nous aujourd’hui", floatingChipEyebrow: "Appelez-nous aujourd’hui", floatingChipBody: "À vos côtés pour obtenir la justice et l’indemnisation que vous méritez" },
  legalMatter: {
    heading: ["Avez-vous un ", "problème juridique ?"],
    subheading: "Nous sommes là pour vous. Dites-nous où vous en êtes.",
    yesReveal: { heading: "Parlons-en. Racontez-nous ce qui s’est passé →", ctaLabel: "Racontez-nous", ctaHref: "#contact" },
    noReveal: { heading: "Pas de problème. Découvrez comment nous pouvons vous aider.", ctaLabel: "En savoir plus", ctaHref: "#areas" },
    supportingHeading: "De vraies personnes. Une action rapide.",
    supportingEmphasis: "Notre objectif est de maximiser votre indemnisation.",
    supportingBody: "Lorsque vous contactez BOSTAN LAW, vous joignez directement notre équipe, sans assistant d’accueil à intelligence artificielle ni dédale de menus automatisés. Dès le premier jour, nous agissons rapidement pour enquêter sur votre demande, traiter avec les assureurs et obtenir toute l’indemnisation que vous méritez.",
    expectationsHeading: "À quoi vous attendre",
    expectations: [
      { title: "Une personne vous répond :", body: "Parlez directement à notre équipe lorsque vous appelez ou prenez contact avec nous. Nous vous tenons rapidement au courant de l’avancement de votre dossier." },
      { title: "Nous agissons dès le premier jour :", body: "Nous agissons vite pour préserver les preuves, demander les dossiers et maintenir la pression sur les assureurs pour que votre dossier ne reste pas en attente." },
      { title: "Une préparation qui vise l’indemnisation maximale :", body: "Chaque dossier est préparé avec soin pour obtenir toute l’indemnisation financière que justifient les faits et les garanties d’assurance disponibles." },
    ],
  },
  whyChoose: [
    { name: "Toujours disponibles", body: "Si vous avez des questions, une personne sera là pour vous aider. Nous répondons rapidement, car une communication claire compte à chaque étape." },
    { name: "Un accompagnement personnel", body: "Vous travaillerez directement avec votre avocat, de la première consultation à la résolution de votre dossier. Sans relais inutiles, avec un accompagnement constant et personnel." },
    { name: "Vos intérêts d’abord", body: "Chaque dossier mérite une préparation attentive, des conseils honnêtes et une défense engagée. De votre première consultation à la résolution du dossier, nous veillons à protéger vos droits et à vous aider à avancer avec confiance." },
  ],
  practiceAreas: [
    { name: "Accidents de voiture", description: "Collisions, chocs arrière et délits de fuite. Nous cherchons à obtenir l’indemnisation qui vous revient." },
    { name: "Accidents de moto", description: "Les blessures graves exigent une représentation juridique sérieuse." },
    { name: "Accidents de camion", description: "Nous faisons face aux sociétés de transport et à leurs assureurs." },
    { name: "Glissades et chutes", description: "Lieu dangereux ? Les propriétaires peuvent être tenus responsables." },
    { name: "Accident de piéton", description: "Aide aux piétons blessés dans un accident impliquant un véhicule motorisé." },
    { name: "Accident de scooter", description: "Conseils après une blessure dans un accident impliquant un scooter." },
  ],
  faqs: [
    { question: "Combien cela coûte-t-il ?", answer: "Consultation gratuite. Aucun frais à avancer. Vous ne payez aucun honoraire d’avocat si nous ne gagnons pas votre dossier." },
    { question: "De combien de temps dispose-t-on pour déposer une demande ?", answer: ["Au Massachusetts, le délai habituel est de ", "trois ans", ", bien que certaines règles puissent imposer un délai de notification plus court. Les délais varient si vous avez été blessé dans un autre État. Contactez-nous rapidement pour que nous puissions confirmer le délai exact applicable à votre demande et protéger votre droit à une indemnisation."] },
    { question: "Dois-je appeler mon assureur ?", answer: "Parlez-nous d’abord. Les gestionnaires de sinistres sont formés pour réduire les versements au minimum. Nous prendrons en charge les échanges et protégerons votre demande dès le premier jour." },
  ],
  seo: { title: "BOSTAN LAW | Avocat en dommages corporels à Boston", description: "Avocat en dommages corporels à Boston, Massachusetts. Consultation gratuite. Aucun honoraire si nous ne gagnons pas votre dossier.", openGraphTitle: "BOSTAN LAW | Avocat en dommages corporels à Boston", openGraphDescription: "Aide juridique après une blessure à Boston. Consultation gratuite.", priceRange: "Consultation gratuite. Aucun honoraire si nous ne gagnons pas.", imageAlt: "Représentation juridique de BOSTAN LAW en dommages corporels" },
});
