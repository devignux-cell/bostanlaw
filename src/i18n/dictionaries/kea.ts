import { createDictionary } from "@/i18n/create-dictionary";
import { teamByLocale } from "@/i18n/team";
import { legalByLocale } from "@/i18n/legal";

// Draft Santiago-based Kriolu using ALUPEC-style spelling. Legal terminology needs native review.
export default createDictionary({
  locale: "kea",
  team: teamByLocale.kea,
  legal: legalByLocale.kea,
  ui: {
    language: { currentAriaLabel: "Skodji lingua di site", menuLabel: "Linguas dispunível" },
    header: { consultation: "Konsulta di grasa", callAria: "Txoma pa númeru" },
    footer: { copyrightLabel: "Tudu direitu rezervadu" },
    hero: { callNowFree: "Txoma gosi, é di grasa", callNow: "Txoma gosi", yes: "Sin", no: "Nau", portraitAlt: "Advogadu di BOSTAN LAW" },
    practiceAreas: { heading: "Kazu ki nu ta trata", subheading: ["Kada ferimentu ten un stória. ", "Nu ta garanti ki di bo ta ser skutadu."], ctaIntro: "Si algun di es situason li é di bo,", ctaStrong: "nu ta konversa.", ctaLabel: "Pidi bu konsulta di grasa" },
    practiceAreaDialog: { learnMore: "Sabe más", eyebrow: "Ária di kazu", whatToKnow: "Kuzê ki bu meste sabe", close: "Fetxa ditadjus", disclaimer: "Informason jeral, ka é konsedju legal." },
    whyChoose: { headingLead: "Pamodi klientis ta konfia na", subheading: "Respostas klaru. Atenson pesual. Konpromisu provadu." },
    faq: { heading: "Purguntas más frequenti" },
    findUs: { headingLead: "Undi bu ta", headingStrong: "atxa-nu", mapTitle: "Lokalizason di BOSTAN LAW", viewMapsAria: "Odja na Google Maps", directionsAria: "Atxa kaminhu" },
    contact: { headingLine1: "Konta-nu", headingLine2: "bu stória.", subheading: "Konsulta di grasa. Nu ta responde rápidu. Bu ka ta paga honoráriu si nu ka ganha bu kazu.", callNow: "Txoma gosi", name: "Nomi", phone: "Telefoni", email: "Email", message: "Kuzé ki kontise?", submit: "Manda pididu di konsulta di grasa", mailSubject: "Pididu di konsulta di grasa", mailMessageLabel: "Kuzé ki kontise", submitNote: "Kantu bu manda, bu aplikason di email ta abri ku mensajen prontu pa manda.", siteLanguage: "Lingua di site", requiredError: "Prenxi es kampu li.", emailError: "Skrebe un email válidu." },
    recaptcha: { checkbox: "N ka é un robô", privacy: "Privasidadi", terms: "Kondisons", confirm: "Konfirma ma bu ka é un robô pa kontinua." },
  },
  hero: { eyebrow: "Advogadu pa ferimentu pesual", headlineLead: "Bu fika feridu?", headlineConnector: "Nu ta", headlineAccent: " konversa.", subhead: "Konsulta di grasa. Bu ka ta paga honoráriu si nu ka ganha. Bu ta konsentra na bu midjora; nu ta kuida di restu." },
  heroPhoto: { brandDescriptor: "Advogadu pa ferimentu pesual", primaryLine1: "Bu fika feridu?", primaryLine2: "TXOMA STAN", headline: ["Bu fika feridu na un asidenti? ", "Txoma Stan!"], subhead: "Bu konsulta é totalmenti di grasa, y bu ka ta paga honoráriu si nu ka konsigi kompensason pa bo.", subheadEmphasis: "Resposta klaru, sen preson.", trustLine: "Sen preson. Sen obrigason. Nu sta li pa bo.", ctaPrimaryLabel: "Konsulta di grasa", ctaSecondaryLabel: "Txoma-nu oji", floatingChipEyebrow: "Txoma-nu oji", floatingChipBody: "Nu ta djuda-bu buska justisa y kompensason ki bu ten direitu" },
  legalMatter: {
    heading: ["Bu ten un ", "problema di lei?"],
    subheading: "Nu sta li pa bo. Konta-nu kuzé ki kontise.",
    yesReveal: { heading: "Nu ta konversa. Konta-nu kuzé ki kontise →", ctaLabel: "Konta-nu", ctaHref: "#contact" },
    noReveal: { heading: "Ka ten problema. Odja modi ki nu pode djuda-bu.", ctaLabel: "Sabe más", ctaHref: "#areas" },
    supportingHeading: "Pesoas di verdadi. Ason rápidu.",
    supportingEmphasis: "Foku na konsigi másimu di kompensason pa bo.",
    supportingBody: "Kantu bu kontata BOSTAN LAW, bu ta papia dretu ku nos ekipa, sen risepsonista di intelijénsia artifisial y sen sistema automátiku konplikadu. Desdi primeru dia, nu ta atua rápidu pa investiga bu riklamason, trata ku seguradoras y buska tudu kompensason ki bu merese.",
    expectationsHeading: "Kuzê ki bu pode spera",
    expectations: [
      { title: "Un pesoa di verdadi ta responde:", body: "Papia dretu ku nos ekipa kantu bu txoma ô entra en kontatu. Nu ta da-bu notísia rápidu sima bu kazu ta avansa." },
      { title: "Urjénsia desdi primeru dia:", body: "Nu ta atua rápidu pa guarda provas, pidi rejistus y kontinua ta faze preson na seguradoras, sen dexa bu kazu paradu." },
      { title: "Preparadu pa konsigi másimu di valor:", body: "Nu ta prepara kada kazu ku kuidadu pa buska tudu kompensason finansêru ki faktus y kobertura dispunível ta permiti." },
    ],
  },
  whyChoose: [
    { name: "Nu sta senpri dispunível", body: "Kantu bu ten purguntas, bu ta papia ku un pesoa ki sta prontu pa djuda-bu. Nu ta responde rápidu pamodi komunikason klaru é importanti na kada pasu." },
    { name: "Atenson pesual", body: "Bu ta trabadja dretu ku bu advogadu desdi priméru konsulta ti fin di bu kazu. Sen muda di pesoa sen nesesidadi. Ku orientason pesual na kada pasu." },
    { name: "Klienti na priméru lugar", body: "Kada kazu merese preparason ku kuidado, konsedju onestu y difeza ku dedikason. Desdi priméru konsulta ti fin di kazu, nu ta trabadja pa protêje bu direitus y djuda-bu siga ku konfiansa." },
  ],
  practiceAreas: [
    { name: "Asidenti di karu", description: "Kolizon, batida di tras y motorista ki fuji. Nu ta buska kompensason ki bu ten direitu." },
    { name: "Asidenti di mota", description: "Ferimentus gravi meste un difeza legal sériu." },
    { name: "Asidenti di kamion", description: "Nu ta trata ku inprazas di transporti y sis seguradoras." },
    { name: "Skorrega y kai", description: "Un lugar sen seguransa? Donus pode ser responsavel." },
    { name: "Asidenti ku pedon", description: "Djuda pa pedons ki fika feridu na asidentis ku veíkulus motorizadu." },
    { name: "Asidenti ku scooter", description: "Orientason dipôs di un ferimentu na un asidenti ku scooter." },
  ],
  faqs: [
    { question: "Kantu ki ta kusta?", answer: "Konsulta di grasa. Sen kustu adiantadu. Bu ka ta paga honoráriu di advogadu si nu ka ganha bu kazu." },
    { question: "Kantu tenpu N ten pa manda un pididu legal?", answer: ["Na Massachusetts, prazu normal é di ", "três anu", ", ma pode ten regras ki ta iziji avizu na un prazu más kurtu. Prazus ta varia si bu ferimentu kontise na otu stadu. Kontata-nu sedu pa nu pode konfirma prazu izatu di bu riklamason y protêje bu direitu di resebe kompensason."] },
    { question: "N debe txoma nha seguradora?", answer: "Papia ku nos priméru. Ajustadoris di seguru é treinadu pa diminui pagamentus. Nu ta trata di komunikason y protêje bu riklamason desdi primeru dia." },
  ],
  seo: { title: "BOSTAN LAW | Advogadu pa ferimentu na Boston", description: "Djuda legal pa pesoas feridu na Boston, Massachusetts. Konsulta di grasa. Sen honoráriu si nu ka ganha bu kazu.", openGraphTitle: "BOSTAN LAW | Advogadu pa ferimentu na Boston", openGraphDescription: "Djuda legal dipos di un ferimentu na Boston. Konsulta di grasa.", priceRange: "Konsulta di grasa. Sen honoráriu si nu ka ganha.", imageAlt: "Djuda legal di BOSTAN LAW pa ferimentu pesual" },
});
