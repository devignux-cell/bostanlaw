import type { Locale } from "@/i18n/config";

interface ContentBlock {
  title: string;
  body: string;
}

export interface MedicalProvidersCopy {
  eyebrow: string;
  heading: string;
  introduction: string;
  recoveryHeading: string;
  recoveryIntro: string;
  recoverable: readonly [ContentBlock, ContentBlock];
  processHeading: string;
  processIntro: string;
  steps: readonly [ContentBlock, ContentBlock, ContentBlock, ContentBlock, ContentBlock];
  feeStatement: string;
  closing: ContentBlock;
  cta: string;
  contactNote: string;
}

// Keep the attorney-supplied English text verbatim. Translations require attorney review.
export const medicalProvidersByLocale: Record<Locale, MedicalProvidersCopy> = {
  en: {
    eyebrow: "FOR MEDICAL PROVIDERS",
    heading: "PIP Claim Recovery for Massachusetts Medical Providers",
    introduction: "BOSTAN LAW helps Massachusetts medical providers recover unpaid or underpaid Personal Injury Protection (PIP) claims. Founded by a former outpatient physical therapy and chiropractic practice owner who spent 15 years managing medical billing software and insurance workflows firsthand, our firm understands the administrative realities your practice faces every day.",
    recoveryHeading: "What Is Recoverable Under Massachusetts PIP Law",
    recoveryIntro: "Under Massachusetts law, auto insurers are required to pay reasonable and necessary medical expenses arising from motor vehicle accidents up to the policy limit. When insurers deny, delay, or underpay these claims, BOSTAN LAW pursues recovery of:",
    recoverable: [
      {
        title: "Unpaid Medical Bills & Treatment Costs",
        body: "The full billed amount for services rendered, provided the treatment was reasonable, necessary, and causally related to the accident.",
      },
      {
        title: "Attorney's Fees & Legal Costs",
        body: "In many successful PIP dispute actions under Massachusetts law, courts can award reasonable attorney's fees and litigation costs, meaning your recovery is not eroded by legal expenses.",
      },
    ],
    processHeading: "The BOSTAN LAW PIP Recovery Process",
    processIntro: "We handle the entire collections pipeline so your billing staff doesn't have to waste time chasing insurance adjusters.",
    steps: [
      {
        title: "Claim Submission",
        body: "Send us your unpaid, denied, or underpaid patient bills and associated medical documentation.",
      },
      {
        title: "Free Legal & Financial Evaluation",
        body: "We audit the claim file, review insurer correspondence (such as IME reports, coordination of benefit issues, or usual and customary reduction notices), and assess legal viability and recovery potential.",
      },
      {
        title: "Formal Legal Demand",
        body: "We issue a formal statutory demand letter to the auto insurer, demanding immediate payment for the medical provider.",
      },
      {
        title: "Litigation (When Necessary)",
        body: "If the insurer refuses to pay or fails to respond appropriately within the statutory window, we file suit in Massachusetts courts or pursue formal dispute resolution to compel payment.",
      },
      {
        title: "Fund Recovery",
        body: "Once the claim is resolved through settlement or judgment, recovered funds are paid directly to your practice.",
      },
    ],
    feeStatement: "There are zero upfront fees—we only get paid when we successfully recover what you are owed.",
    closing: {
      title: "Have aging PIP claims sitting in your receivables?",
      body: "Contact BOSTAN LAW today for a complimentary audit of your unpaid auto claims.",
    },
    cta: "Request a Free Evaluation",
    contactNote: "Please do not include patient records in the website contact form.",
  },
  es: {
    eyebrow: "PARA PROVEEDORES MÉDICOS",
    heading: "Recuperación de reclamaciones de PIP para proveedores médicos de Massachusetts",
    introduction: "BOSTAN LAW ayuda a los proveedores médicos de Massachusetts a recuperar importes adeudados en reclamaciones de Protección contra Lesiones Personales (PIP) impagadas o pagadas de forma insuficiente. Nuestro despacho fue fundado por un antiguo propietario de una clínica ambulatoria de fisioterapia y quiropráctica que pasó 15 años gestionando directamente programas de facturación médica y trámites de seguros. Conocemos las realidades administrativas a las que se enfrenta su clínica cada día.",
    recoveryHeading: "Qué se puede recuperar conforme a la ley de PIP de Massachusetts",
    recoveryIntro: "Conforme a la ley de Massachusetts, las aseguradoras de automóviles deben pagar los gastos médicos razonables y necesarios derivados de accidentes de vehículos motorizados, hasta el límite de la póliza. Cuando las aseguradoras deniegan, retrasan o pagan de forma insuficiente estas reclamaciones, BOSTAN LAW procura recuperar lo siguiente:",
    recoverable: [
      {
        title: "Facturas médicas impagadas y costos de tratamiento",
        body: "El importe total facturado por los servicios prestados, siempre que el tratamiento haya sido razonable, necesario y guarde una relación causal con el accidente.",
      },
      {
        title: "Honorarios de abogados y costos legales",
        body: "En muchos litigios de PIP con resultado favorable conforme a la ley de Massachusetts, los tribunales pueden conceder honorarios razonables de abogados y costos del litigio, de modo que los gastos legales no reduzcan el importe recuperado.",
      },
    ],
    processHeading: "El proceso de recuperación de PIP de BOSTAN LAW",
    processIntro: "Nos encargamos de todo el proceso de cobro para que su personal de facturación no tenga que perder tiempo haciendo seguimiento con los ajustadores de seguros.",
    steps: [
      {
        title: "Presentación de la reclamación",
        body: "Envíenos las facturas de pacientes que estén impagadas, hayan sido denegadas o se hayan pagado de forma insuficiente, junto con la documentación médica correspondiente.",
      },
      {
        title: "Evaluación legal y financiera gratuita",
        body: "Auditamos el expediente de la reclamación, revisamos la correspondencia de la aseguradora (como informes de exámenes médicos independientes, cuestiones de coordinación de beneficios o avisos de reducción por importes usuales y habituales) y evaluamos la viabilidad legal y las posibilidades de recuperación.",
      },
      {
        title: "Requerimiento legal formal",
        body: "Enviamos a la aseguradora de automóviles una carta de requerimiento formal conforme a la ley en la que exigimos el pago inmediato al proveedor médico.",
      },
      {
        title: "Litigio (cuando sea necesario)",
        body: "Si la aseguradora se niega a pagar o no responde adecuadamente dentro del plazo legal, presentamos una demanda ante los tribunales de Massachusetts o recurrimos a un procedimiento formal de resolución de disputas para exigir el pago.",
      },
      {
        title: "Recuperación de fondos",
        body: "Una vez resuelta la reclamación mediante un acuerdo o una sentencia, los fondos recuperados se pagan directamente a su clínica.",
      },
    ],
    feeStatement: "No hay honorarios por adelantado: solo cobramos cuando logramos recuperar lo que se le adeuda.",
    closing: {
      title: "¿Tiene reclamaciones de PIP atrasadas entre sus cuentas por cobrar?",
      body: "Comuníquese hoy con BOSTAN LAW para solicitar una auditoría gratuita de sus reclamaciones de seguro de auto impagadas.",
    },
    cta: "Solicite una evaluación gratuita",
    contactNote: "No incluya expedientes de pacientes en el formulario de contacto del sitio web.",
  },
  kea: {
    eyebrow: "PA PRESTADORIS DI SAÚDI",
    heading: "Rekuperason di riklamasons PIP pa prestadoris di saúdi na Massachusetts",
    introduction: "BOSTAN LAW ta djuda prestadoris di saúdi na Massachusetts a rekupera pagamentus ki ka foi fetu ô ki foi fetu di forma insufisienti na riklamasons di Proteson kontra Ferimentus Pesoal (PIP). Nos skritóriu foi fundadu pa un antigu donu di un konsultóriu ambulatorial di fisioterapia y kiroprátika ki pasa 15 anu ta jere diretamenti programas di faturason médiku y prosesus di seguru. Nu intende realidades administrativas ki bu konsultóriu ta enfrenta tudu dia.",
    recoveryHeading: "Kuzé ki pode ser rekuperadu sigundu lei PIP di Massachusetts",
    recoveryIntro: "Sigundu lei di Massachusetts, seguradoras di karu ten ki paga gastus médikus razoável y nesesáriu ki ben di asidentis ku veíkulus motorizadu, ti limiti di apólice. Kantu seguradoras ta nega, atraza ô paga menus di ki é devidu na es riklamasons, BOSTAN LAW ta buska rekupera:",
    recoverable: [
      {
        title: "Faturas médiku sen paga y kustus di tratamentu",
        body: "Valor total faturadu pa servisus prestadu, si tratamentu foi razoável, nesesáriu y kauzalmenti ligadu ku asidenti.",
      },
      {
        title: "Honorárius di advogadu y kustus legal",
        body: "Na txeu disputa di PIP ku rezultadu favorável sigundu lei di Massachusetts, tribunais pode atribui honorárius razoável di advogadu y kustus di litíjiu, di manera ki dispézas legais ka ta diminui montanti ki bu rekupera.",
      },
    ],
    processHeading: "Prosésu di rekuperason di PIP di BOSTAN LAW",
    processIntro: "Nu ta kuida di prosésu di kobransa interu, pa bu ekipa di faturason ka perde tenpu ta kori tras di ajustadoris di seguru.",
    steps: [
      {
        title: "Apresentason di riklamason",
        body: "Manda-nu faturas di pasientis ki ka foi pagu, ki foi negadu ô ki foi pagu di forma insufisienti, djuntu ku dokumentason médiku rilasionadu.",
      },
      {
        title: "Avaliason legal y finanséru di grasa",
        body: "Nu ta audita prosesu di riklamason, revê korrespondénsia di seguradora (sima relatórius di izami médiku indipendenti, kestons di koordenason di benefísius ô avizus di riduson di valor uzual y kustumáriu) y avalia viabilidadi legal y posibilidadi di rekuperason.",
      },
      {
        title: "Izijénsia legal formal",
        body: "Nu ta manda un karta formal di izijénsia sigundu lei pa seguradora di karu, ta iziji pagamentu imediatu pa prestador di saúdi.",
      },
      {
        title: "Litíjiu (kantu é nesesáriu)",
        body: "Si seguradora reseza paga ô ka responde di forma adikuadu dentu di prazu legal, nu ta entra ku un ason na tribunais di Massachusetts ô ta bai pa un prosésu formal di rizoluson di disputa pa iziji pagamentu.",
      },
      {
        title: "Rekuperason di fundus",
        body: "Dipos ki riklamason é rezolvidu ku un akordu ô un sentensa, montanti rekuperadu ta ser pagu dretu a bu konsultóriu.",
      },
    ],
    feeStatement: "Ka ten honorárius adiantadu. Nu só ta resebe pagamentu kantu nu konsigi rekupera kel ki bu ten pa resebe.",
    closing: {
      title: "Bu ten riklamasons di PIP atrasadu na bu kontas pa resebe?",
      body: "Kontata BOSTAN LAW oji pa un auditoria di grasa di bu riklamasons di seguru di karu ki ka foi pagu.",
    },
    cta: "Pidi un avaliason di grasa",
    contactNote: "Ka inklui rejistus di pasientis na formuláriu di kontatu di site.",
  },
  ht: {
    eyebrow: "POU FOUNISÈ SWEN MEDIKAL",
    heading: "Rekiperasyon reklamasyon PIP pou founisè swen medikal nan Massachusetts",
    introduction: "BOSTAN LAW ede founisè swen medikal nan Massachusetts rekipere peman yo poko resevwa oswa yo resevwa sèlman an pati pou reklamasyon Pwoteksyon pou Blesi Pèsonèl (PIP). Se yon ansyen pwopriyetè yon klinik fizyoterapi ak kiwopratik pou pasyan ekstèn ki te fonde kabinè nou an. Li te pase 15 ane ap jere dirèkteman lojisyèl faktirasyon medikal ak pwosedi asirans yo. Kabinè nou an konprann reyalite administratif klinik ou ap jere chak jou.",
    recoveryHeading: "Sa nou ka rekipere dapre lwa PIP nan Massachusetts",
    recoveryIntro: "Dapre lwa Massachusetts, konpayi asirans otomobil yo dwe peye depans medikal rezonab ak nesesè ki soti nan aksidan ki enplike machin ak motè, jiska limit kontra asirans lan. Lè konpayi asirans yo refize reklamasyon sa yo, retade yo oswa peye mwens pase sa yo dwe, BOSTAN LAW chèche rekipere:",
    recoverable: [
      {
        title: "Fakti medikal ki poko peye ak depans tretman",
        body: "Tout montan ki sou fakti pou sèvis ki te bay yo, depi tretman an te rezonab, nesesè epi li te gen yon relasyon koz ak aksidan an.",
      },
      {
        title: "Onorè avoka ak depans legal",
        body: "Nan anpil litij PIP ki gen yon rezilta favorab dapre lwa Massachusetts, tribinal yo ka akòde frè avoka ki rezonab ak depans litij, konsa depans legal yo pa diminye lajan ou rekipere a.",
      },
    ],
    processHeading: "Pwosesis BOSTAN LAW pou rekipere reklamasyon PIP",
    processIntro: "Nou okipe tout pwosesis rekouvreman an pou ekip faktirasyon ou a pa pèdi tan ap kouri dèyè moun k ap evalye reklamasyon asirans yo.",
    steps: [
      {
        title: "Soumèt reklamasyon an",
        body: "Voye ban nou fakti pasyan ki poko peye, yo refize oswa yo peye sèlman an pati, ansanm ak dokiman medikal ki gen rapò ak yo.",
      },
      {
        title: "Evalyasyon legal ak finansye gratis",
        body: "Nou kontwole dosye reklamasyon an, egzamine korespondans konpayi asirans lan (tankou rapò egzamen medikal endepandan, kesyon sou kowòdinasyon benefis oswa avi sou rediksyon dapre tarif abityèl ak koutim) epi evalye si reklamasyon an posib legalman ak chans pou rekipere lajan an.",
      },
      {
        title: "Demann legal fòmèl",
        body: "Nou voye yon lèt demann fòmèl dapre lalwa bay konpayi asirans otomobil la pou egzije li peye founisè swen medikal la tousuit.",
      },
      {
        title: "Litij (lè sa nesesè)",
        body: "Si konpayi asirans lan refize peye oswa li pa reponn jan sa dwe fèt nan delè legal la, nou depoze yon pwosè nan tribinal Massachusetts oswa itilize yon pwosesis fòmèl pou rezoud konfli a pou fòse li peye.",
      },
      {
        title: "Rekiperasyon lajan",
        body: "Lè reklamasyon an rezoud grasa yon antant oswa yon jijman, lajan ki rekipere a peye dirèkteman bay klinik ou an.",
      },
    ],
    feeStatement: "Pa gen onorè alavans. Nou touche sèlman lè nou reyisi rekipere sa yo dwe ou a.",
    closing: {
      title: "Èske ou gen reklamasyon PIP ki anreta nan kont ou gen pou resevwa yo?",
      body: "Kontakte BOSTAN LAW jodi a pou yon odit gratis sou reklamasyon asirans machin ou ki poko peye yo.",
    },
    cta: "Mande yon evalyasyon gratis",
    contactNote: "Tanpri, pa mete dosye pasyan nan fòm kontak sit la.",
  },
  ru: {
    eyebrow: "ДЛЯ ПОСТАВЩИКОВ МЕДИЦИНСКИХ УСЛУГ",
    heading: "Взыскание выплат PIP для поставщиков медицинских услуг в Массачусетсе",
    introduction: "BOSTAN LAW помогает поставщикам медицинских услуг в Массачусетсе взыскивать невыплаченные или недоплаченные суммы по требованиям в рамках страхования Personal Injury Protection (PIP). Нашу фирму основал бывший владелец амбулаторной практики физиотерапии и хиропрактики, который 15 лет лично работал с программами выставления медицинских счетов и страховыми процедурами. Мы понимаем, с какими административными задачами ваша практика сталкивается каждый день.",
    recoveryHeading: "Что можно взыскать по закону штата Массачусетс о PIP",
    recoveryIntro: "По закону штата Массачусетс автостраховщики обязаны оплачивать разумные и необходимые медицинские расходы, возникшие в результате ДТП с участием автотранспортных средств, в пределах лимита полиса. Если страховщики отклоняют такие требования, задерживают выплаты или выплачивают меньше положенного, BOSTAN LAW добивается взыскания следующих сумм:",
    recoverable: [
      {
        title: "Неоплаченные медицинские счета и расходы на лечение",
        body: "Полная сумма, выставленная за оказанные услуги, при условии что лечение было разумным, необходимым и причинно связано с аварией.",
      },
      {
        title: "Гонорары адвокатов и юридические расходы",
        body: "Во многих успешно разрешённых спорах по PIP в соответствии с законодательством Массачусетса суды могут присудить возмещение разумных гонораров адвокатов и судебных издержек, поэтому юридические расходы не уменьшают взысканную сумму.",
      },
    ],
    processHeading: "Как BOSTAN LAW взыскивает выплаты PIP",
    processIntro: "Мы ведём весь процесс взыскания, чтобы вашим сотрудникам по выставлению счетов не приходилось тратить время на обращения к специалистам по урегулированию страховых требований.",
    steps: [
      {
        title: "Подача требования",
        body: "Передайте нам счета пациентов, которые не оплачены, отклонены или оплачены не полностью, и медицинскую документацию по ним.",
      },
      {
        title: "Бесплатная юридическая и финансовая оценка",
        body: "Мы проверяем материалы по требованию, изучаем переписку со страховщиком (например, отчёты о независимых медицинских обследованиях, вопросы координации страховых выплат или уведомления о снижении суммы по критерию обычных и принятых тарифов) и оцениваем юридическую обоснованность и перспективы взыскания.",
      },
      {
        title: "Официальное требование об оплате",
        body: "Мы направляем автостраховщику официальное письмо-требование в соответствии с законом и требуем немедленной оплаты поставщику медицинских услуг.",
      },
      {
        title: "Судебное разбирательство (при необходимости)",
        body: "Если страховщик отказывается платить или не отвечает надлежащим образом в установленный законом срок, мы подаём иск в суд штата Массачусетс или прибегаем к формальной процедуре урегулирования спора, чтобы добиться оплаты.",
      },
      {
        title: "Взыскание средств",
        body: "После урегулирования требования по соглашению сторон или решению суда взысканные средства выплачиваются напрямую вашей практике.",
      },
    ],
    feeStatement: "Авансовых гонораров нет. Мы получаем оплату, только когда нам удаётся взыскать причитающиеся вам средства.",
    closing: {
      title: "В вашей дебиторской задолженности есть давние неоплаченные требования по PIP?",
      body: "Свяжитесь с BOSTAN LAW сегодня, чтобы мы бесплатно проверили ваши неоплаченные требования по автострахованию.",
    },
    cta: "Запросить бесплатную оценку",
    contactNote: "Пожалуйста, не отправляйте документы пациентов через контактную форму сайта.",
  },
  fr: {
    eyebrow: "POUR LES PRESTATAIRES DE SOINS",
    heading: "Recouvrement des demandes PIP pour les prestataires de soins du Massachusetts",
    introduction: "BOSTAN LAW aide les prestataires de soins du Massachusetts à recouvrer les sommes impayées ou insuffisamment versées au titre des demandes relevant de la garantie Personal Injury Protection (PIP). Notre cabinet a été fondé par un ancien propriétaire d’une clinique ambulatoire de physiothérapie et de chiropratique qui a passé 15 ans à gérer directement les logiciels de facturation médicale et les démarches auprès des assureurs. Nous comprenons les réalités administratives auxquelles votre clinique est confrontée au quotidien.",
    recoveryHeading: "Ce qui peut être recouvré en vertu de la loi PIP du Massachusetts",
    recoveryIntro: "En vertu de la loi du Massachusetts, les assureurs automobiles sont tenus de payer les frais médicaux raisonnables et nécessaires découlant d’accidents impliquant des véhicules motorisés, dans la limite du montant prévu par la police. Lorsque les assureurs refusent ou retardent le paiement de ces demandes, ou versent un montant insuffisant, BOSTAN LAW cherche à recouvrer les sommes suivantes :",
    recoverable: [
      {
        title: "Factures médicales impayées et frais de traitement",
        body: "La totalité du montant facturé pour les services rendus, à condition que le traitement ait été raisonnable, nécessaire et lié de façon causale à l’accident.",
      },
      {
        title: "Honoraires d’avocat et frais juridiques",
        body: "Dans de nombreux litiges PIP tranchés favorablement en vertu de la loi du Massachusetts, les tribunaux peuvent accorder des honoraires d’avocat raisonnables et des frais de procédure, de sorte que les frais juridiques ne réduisent pas le montant que vous recouvrez.",
      },
    ],
    processHeading: "Le processus de recouvrement PIP de BOSTAN LAW",
    processIntro: "Nous prenons en charge tout le processus de recouvrement pour que votre équipe de facturation n’ait pas à perdre du temps à relancer les gestionnaires de sinistres.",
    steps: [
      {
        title: "Soumission de la demande",
        body: "Envoyez-nous vos factures de patients impayées, refusées ou insuffisamment réglées, ainsi que les documents médicaux correspondants.",
      },
      {
        title: "Évaluation juridique et financière gratuite",
        body: "Nous vérifions le dossier de la demande, examinons la correspondance de l’assureur (par exemple, les rapports d’examen médical indépendant, les questions de coordination des prestations ou les avis de réduction fondés sur des tarifs usuels et habituels), puis évaluons la viabilité juridique et les possibilités de recouvrement.",
      },
      {
        title: "Mise en demeure formelle",
        body: "Nous adressons à l’assureur automobile une lettre de mise en demeure conforme à la loi, exigeant le paiement immédiat du prestataire de soins.",
      },
      {
        title: "Contentieux (si nécessaire)",
        body: "Si l’assureur refuse de payer ou ne répond pas de manière appropriée dans le délai prévu par la loi, nous saisissons les tribunaux du Massachusetts ou engageons une procédure formelle de règlement du litige afin d’obtenir le paiement.",
      },
      {
        title: "Recouvrement des fonds",
        body: "Une fois la demande réglée par un accord ou un jugement, les fonds recouvrés sont versés directement à votre établissement.",
      },
    ],
    feeStatement: "Aucun honoraire n’est demandé à l’avance. Nous ne sommes rémunérés que lorsque nous parvenons à recouvrer ce qui vous est dû.",
    closing: {
      title: "Avez-vous des demandes PIP en souffrance parmi vos créances ?",
      body: "Contactez BOSTAN LAW aujourd’hui pour un audit gratuit de vos demandes d’indemnisation automobile impayées.",
    },
    cta: "Demander une évaluation gratuite",
    contactNote: "Veuillez ne pas inclure de dossiers de patients dans le formulaire de contact du site.",
  },
};
