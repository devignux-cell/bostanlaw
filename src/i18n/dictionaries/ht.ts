import { createDictionary } from "@/i18n/create-dictionary";
import { teamByLocale } from "@/i18n/team";
import { legalByLocale } from "@/i18n/legal";

export default createDictionary({
  locale: "ht",
  team: teamByLocale.ht,
  legal: legalByLocale.ht,
  ui: {
    language: { currentAriaLabel: "Chwazi lang sit la", menuLabel: "Lang ki disponib" },
    header: { consultation: "Konsiltasyon gratis", callAria: "Rele nan" },
    footer: { copyrightLabel: "Tout dwa rezève" },
    hero: { callNowFree: "Rele kounye a, se gratis", callNow: "Rele kounye a", yes: "Wi", no: "Non", portraitAlt: "Avoka BOSTAN LAW" },
    practiceAreas: { heading: "Kalite dosye nou okipe", subheading: ["Chak blesi gen yon istwa. ", "Nou asire yo tande istwa pa w la."], ctaIntro: "Si youn nan sitiyasyon sa yo rive w,", ctaStrong: "ann pale.", ctaLabel: "Jwenn konsiltasyon gratis ou a" },
    practiceAreaDialog: { learnMore: "Aprann plis", eyebrow: "Kalite dosye", whatToKnow: "Sa ou ta dwe konnen", close: "Fèmen detay yo", disclaimer: "Enfòmasyon jeneral, se pa konsèy legal." },
    whyChoose: { headingLead: "Poukisa kliyan fè", subheading: "Repons klè. Atansyon pèsonèl. Angajman ki deja pwouve." },
    faq: { heading: "Kesyon moun poze souvan" },
    findUs: { headingLead: "Kote pou", headingStrong: "jwenn nou", mapTitle: "Kote BOSTAN LAW ye", viewMapsAria: "Gade sou Google Maps", directionsAria: "Jwenn direksyon" },
    contact: { headingLine1: "Rakonte nou", headingLine2: "sa k pase a.", subheading: "Konsiltasyon gratis. Nou reponn vit. Ou pa peye frè avoka si nou pa genyen dosye w la.", callNow: "Rele kounye a", name: "Non", phone: "Telefòn", email: "Imèl", message: "Kisa k te pase?", submit: "Voye demann konsiltasyon gratis mwen an", mailSubject: "Demann konsiltasyon gratis", mailMessageLabel: "Sa k te pase", submitNote: "Lè w voye fòm nan, aplikasyon imèl ou ap ouvri ak yon mesaj ki pare pou voye.", siteLanguage: "Lang sit la", requiredError: "Tanpri ranpli chan sa a.", emailError: "Tanpri antre yon adrès imèl ki valab." },
    recaptcha: { checkbox: "Mwen pa yon robo", privacy: "Konfidansyalite", terms: "Kondisyon", confirm: "Tanpri konfime ou pa yon robo pou kontinye." },
  },
  hero: { eyebrow: "Avoka pou blesi pèsonèl", headlineLead: "Ou blese?", headlineConnector: "Ann", headlineAccent: " pale.", subhead: "Konsiltasyon gratis. Ou pa peye frè avoka si nou pa genyen. Konsantre w sou geri; n ap okipe rès la." },
  heroPhoto: { brandDescriptor: "Avoka pou blesi pèsonèl", primaryLine1: "Ou blese?", primaryLine2: "RELE STAN", headline: ["Ou blese nan yon aksidan? ", "Rele Stan!"], subhead: "Konsiltasyon ou an konplètman gratis, epi ou pa janm peye frè avoka sof si nou jwenn konpansasyon pou ou.", subheadEmphasis: "Repons klè, san presyon.", trustLine: "San presyon. San obligasyon. Nou la pou ou.", ctaPrimaryLabel: "Konsiltasyon gratis", ctaSecondaryLabel: "Rele nou jodi a", floatingChipEyebrow: "Rele nou jodi a", floatingChipBody: "Nou la pou ede w chèche jistis ak konpansasyon ou merite a" },
  legalMatter: {
    heading: ["Èske ou gen yon ", "pwoblèm legal?"],
    subheading: "Nou la pou ou. Di nou ki sitiyasyon ou ye.",
    yesReveal: { heading: "Ann pale. Rakonte nou sa k te pase →", ctaLabel: "Rakonte nou", ctaHref: "#contact" },
    noReveal: { heading: "Pa gen pwoblèm. Gade kijan nou ka ede w.", ctaLabel: "Aprann plis", ctaHref: "#areas" },
    supportingHeading: "Moun toutbon. Aksyon rapid.",
    supportingEmphasis: "Nou konsantre sou jwenn plis konpansasyon posib pou ou.",
    supportingBody: "Lè ou kontakte BOSTAN LAW, ou pale dirèkteman ak ekip nou an, san resepsyonis ki sèvi ak entèlijans atifisyèl ni sistèm otomatik konplike. Depi premye jou a, nou aji vit pou mennen ankèt sou reklamasyon ou an, pale ak konpayi asirans yo, epi chèche tout konpansasyon ou merite a.",
    expectationsHeading: "Sa ou ka atann",
    expectations: [
      { title: "Yon moun toutbon reponn:", body: "Pale dirèkteman ak ekip nou an lè ou rele oswa kontakte nou. N ap ba ou nouvèl san pèdi tan pandan dosye ou ap avanse." },
      { title: "Nou aji san pèdi tan depi premye jou a:", body: "Nou aji vit pou konsève prèv, mande dosye, epi kenbe presyon sou konpayi asirans yo pou dosye ou pa rete san avanse." },
      { title: "Nou prepare dosye a pou jwenn plis konpansasyon posib:", body: "Nou prepare chak dosye ak anpil atansyon pou chèche tout konpansasyon finansye reyalite dosye a ak kouvèti asirans ki disponib la pèmèt." },
    ],
  },
  whyChoose: [
    { name: "Nou toujou disponib", body: "Lè ou gen kesyon, w ap pale ak yon moun ki pare pou ede w. Nou reponn vit paske kominikasyon klè enpòtan nan chak etap." },
    { name: "Atansyon pèsonèl", body: "W ap travay dirèkteman ak avoka w depi premye konsiltasyon an jouk dosye w la fini. Pa gen transfè ki pa nesesè. Se menm sipò pèsonèl la nan chak etap." },
    { name: "Kliyan an an premye", body: "Chak dosye merite bon preparasyon, konsèy onèt, ak yon defans serye. Depi premye konsiltasyon an jouk dosye a fini, nou pran angajman pou pwoteje dwa w epi ede w avanse ak konfyans." },
  ],
  practiceAreas: [
    { name: "Aksidan machin", description: "Kolizyon, frap dèyè, ak chofè ki kouri kite plas aksidan an. N ap chèche konpansasyon ou gen dwa resevwa." },
    { name: "Aksidan motosiklèt", description: "Blesi grav mande yon defans legal serye." },
    { name: "Aksidan kamyon", description: "Nou fè fas ak konpayi transpò ak konpayi asirans yo." },
    { name: "Glise epi tonbe", description: "Yon kote ki pa an sekirite? Pwopriyetè yo ka responsab." },
    { name: "Aksidan pyeton", description: "Èd pou pyeton ki blese nan aksidan ki enplike machin." },
    { name: "Aksidan skoutè", description: "Oryantasyon apre yon blesi nan yon aksidan ki enplike yon skoutè." },
  ],
  faqs: [
    { question: "Konbyen sa koute?", answer: "Konsiltasyon gratis. Pa gen okenn depans alavans. Ou pa peye frè avoka sof si nou genyen dosye ou an." },
    { question: "Konbyen tan mwen genyen pou depoze yon demann?", answer: ["Nan Massachusetts, delè nòmal la se ", "twa ane", ", men ka gen règ ki egzije avi nan yon delè pi kout. Delè yo varye si ou te blese nan yon lòt eta. Kontakte nou bonè pou nou ka konfime delè egzak pou reklamasyon ou an epi pwoteje dwa ou pou jwenn konpansasyon."] },
    { question: "Èske mwen ta dwe rele konpayi asirans mwen an?", answer: "Pale avèk nou anvan. Moun k ap evalye reklamasyon asirans yo resevwa fòmasyon pou diminye peman yo. N ap jere kominikasyon yo epi pwoteje reklamasyon ou an depi premye jou a." },
  ],
  seo: { title: "BOSTAN LAW | Avoka pou blesi pèsonèl nan Boston", description: "Avoka pou moun ki blese nan Boston, Massachusetts. Konsiltasyon gratis. Ou pa peye frè avoka si nou pa genyen dosye a.", openGraphTitle: "BOSTAN LAW | Avoka pou blesi pèsonèl nan Boston", openGraphDescription: "Èd legal apre yon blesi nan Boston. Konsiltasyon gratis.", priceRange: "Konsiltasyon gratis. Pa gen frè avoka si nou pa genyen.", imageAlt: "Èd legal BOSTAN LAW pou blesi pèsonèl" },
});
