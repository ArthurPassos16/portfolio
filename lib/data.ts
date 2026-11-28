import master from "../content/perfil-mestre.json";

// Perfil, resumo, experiência, formação e habilidades vêm de content/perfil-mestre.json,
// a fonte única usada também pelo currículo e pelo LinkedIn. Edite lá, não aqui.
export const profile = {
  name: master.contato.nome,
  location: master.contato.cidade.pt,
  email: master.contato.email,
  whatsapp: `https://wa.me/${master.contato.telefone.replace(/\D/g, "")}`,
  linkedin: master.contato.linkedin,
  github: master.contato.github,
};

const fromMaster = (lang: "pt" | "en") => ({
  role: master.titulo[lang],
  summary: master.resumo[lang],
  experience: master.experiencia
    .filter((e) => e.canais.includes("site"))
    .map((e) => ({ company: e.empresa, role: e.cargo[lang], period: e.periodo[lang] as string | undefined, bullets: e.bullets[lang] })),
  education: master.formacao.map((f) => ({ title: f.titulo[lang], place: f.instituicao[lang], year: f.periodo })),
  skills: master.habilidades.completo[lang] as Record<string, string[]>,
});

// downloads: Google Play + App Store (primeiro download), até 20/10/2026
// status: when set, the store links are hidden and the label is shown instead
export type App = { name: string; series: string; date?: string; downloads: number; play: string; apple?: string; status?: "Em breve" };

export type Lang = "pt" | "en";

const pt = {
  locale: "pt-BR",
  ...fromMaster("pt"),
  caseStudies: [
    {
      app: "App financeiro do setor público",
      client: "Citiesoft · 2026 · cliente confidencial",
      problem: "App de benefícios e pagamentos para a população, com requisitos de segurança de nível bancário. Em homologação, com previsão de atender cerca de 20 mil beneficiários.",
      role: [
        "Segurança do dispositivo com Play Integrity (Android) e App Attest (iOS), validada pelo back-end, e autenticação OAuth com Keycloak.",
        "Verificação de identidade com prova de vida facial (AWS Rekognition) e leitura de cartões NFC para pagamentos, por platform channels em Kotlin e Swift; no iOS, escrevi a leitura NFC direto em Swift quando o pacote Flutter não atendia.",
        "CI que valida cada pull request em cerca de 10 minutos no Jenkins, publicação automatizada por ambiente (Azure Pipelines e Fastlane) que gera, assina e envia a versão certa para as lojas em 30 a 60 minutos, e 98% das sessões sem crash em homologação (Firebase Crashlytics).",
      ],
      stack: ["Flutter", "Kotlin", "Swift", "Clean Architecture", "BLoC", "Keycloak"],
      images: [] as string[],
      repo: undefined,
    },
    {
      app: "MTUR Games",
      client: "Ministério do Turismo + UFMA · 2025",
      problem: "Aplicativo de capacitação para profissionais do turismo, com dez jogos sobre acessibilidade no atendimento a turistas com deficiência ou mobilidade reduzida.",
      role: [
        "Assumi uma base de código existente, identifiquei problemas e conduzi as correções até a versão final.",
        "Desenvolvimento em React Native, em colaboração com outro desenvolvedor, com revisão de código em dupla.",
        "Finalização e publicação na App Store e no Google Play.",
      ],
      stack: ["React Native", "Expo", "TypeScript"],
      images: ["/apps/6448304900/1.jpg", "/apps/6448304900/2.jpg", "/apps/6448304900/3.jpg"], // landscape game
      repo: "https://github.com/gruposaite/mtur-games-expo" as string | undefined,
    },
    {
      app: "Urgências Odontológicas",
      client: "UNA-SUS/UFMA · 2022",
      problem: "Biblioteca digital que ajuda o dentista a planejar a triagem e o tratamento de casos de urgência.",
      role: [
        "Projeto feito de ponta a ponta por mim: levantamento de requisitos, proposta de arquitetura e investigação de soluções.",
        "Desenvolvimento e publicação na App Store e no Google Play.",
      ],
      stack: ["Flutter", "Dart", "MVVM", "Provider"],
      images: ["/apps/6444193889/1.jpg", "/apps/6444193889/2.jpg", "/apps/6444193889/3.jpg"],
      repo: undefined,
    },
    {
      app: "Saúde Digital Usuários do SUS",
      client: "UNA-SUS/UFMA · 2025",
      problem: "Versão 2.0 da biblioteca digital Urgências Odontológicas, com a plataforma evoluída para a série Saúde Digital.",
      role: [
        "Evolução do app Urgências Odontológicas para a versão 2.0.",
        "Publicação na App Store e no Google Play; atualmente suspenso durante o período eleitoral.",
      ],
      stack: ["Flutter", "Dart"],
      images: ["/apps/6743623152/1.jpg"],
      repo: undefined,
    },
  ],
  // app series and statuses are stored in Portuguese; these map them to display text
  series: {} as Record<string, string>,
  status: {} as Record<string, string>,
  ui: {
    title: "Arthur Passos | Desenvolvedor Mobile · Apps financeiros seguros",
    description: "Portfólio de Arthur Marinho dos Passos, desenvolvedor mobile que constrói apps financeiros seguros com Flutter, Kotlin e Swift. 23 apps publicados e mais de 5.500 downloads.",
    nav: { about: "Sobre", apps: "Projetos", experience: "Experiência", skills: "Tecnologias", education: "Formação", contact: "Contato" },
    seeApps: "Ver apps",
    resume: "Currículo PDF",
    resumeHref: "/projects/Curriculo_Arthur_Marinho_dos_Passos.pdf",
    appsTitle: "Projetos",
    catalogTitle: "Catálogo de apps",
    groups: { published: "Publicados", unpublished: "Não publicados" },
    appsIntro: "Bibliotecas digitais em Flutter para UNA-SUS/UFMA, Ministério da Saúde e Ministério do Turismo, publicadas na App Store e no Google Play. Mais baixados primeiro; downloads somados das duas lojas até 20/10/2026.",
    caseStudy: "Estudo de caso",
    repo: "Código no GitHub",
    experienceTitle: "Experiência",
    skillsTitle: "Tecnologias",
    educationTitle: "Formação",
    contactTitle: "Contato",
    switchLang: { label: "EN", href: "/en", aria: "Read in English" },
    theme: { light: "Tema claro", dark: "Tema escuro" },
    ogTagline: "Apps financeiros seguros · Flutter, Kotlin e Swift",
    ogStats: (n: number) => `+5.500 downloads em ${n} apps · App Store + Google Play`,
  },
};

const en: typeof pt = {
  locale: "en-US",
  ...fromMaster("en"),
  caseStudies: [
    {
      app: "Public-sector financial app",
      client: "Citiesoft · 2026 · confidential client",
      problem: "Benefits and payments app for citizens, with banking-grade security requirements. In user acceptance testing, expected to serve around 20,000 beneficiaries.",
      role: [
        "Device security with Play Integrity (Android) and App Attest (iOS), validated by the back end, and OAuth authentication with Keycloak.",
        "Identity verification with face liveness (AWS Rekognition) and NFC card reading for payments, through platform channels in Kotlin and Swift; on iOS, I wrote the NFC reading directly in Swift when the Flutter package fell short.",
        "CI pipeline that validates each pull request in about 10 minutes on Jenkins, automated per-environment releases (Azure Pipelines and Fastlane) that build, sign and ship the right version to both stores in 30 to 60 minutes, and 98% crash-free sessions in user acceptance testing (Firebase Crashlytics).",
      ],
      stack: ["Flutter", "Kotlin", "Swift", "Clean Architecture", "BLoC", "Keycloak"],
      images: [] as string[],
      repo: undefined,
    },
    {
      app: "MTUR Games",
      client: "Ministry of Tourism + UFMA · 2025",
      problem: "Training app for tourism professionals, with ten games on accessibility when serving tourists with disabilities or reduced mobility.",
      role: [
        "Took over an existing codebase, identified problems and drove the fixes through to the final release.",
        "Built in React Native, working with another developer, with pair code review.",
        "Finalization and publishing on the App Store and Google Play.",
      ],
      stack: ["React Native", "Expo", "TypeScript"],
      images: ["/apps/6448304900/1.jpg", "/apps/6448304900/2.jpg", "/apps/6448304900/3.jpg"], // landscape game
      repo: "https://github.com/gruposaite/mtur-games-expo",
    },
    {
      app: "Urgências Odontológicas (Dental Emergencies)",
      client: "UNA-SUS/UFMA · 2022",
      problem: "Digital library that helps dentists plan triage and treatment of urgent cases.",
      role: [
        "Built end to end by me: requirements gathering, architecture proposal and solution research.",
        "Development and publishing on the App Store and Google Play.",
      ],
      stack: ["Flutter", "Dart", "MVVM", "Provider"],
      images: ["/apps/6444193889/1.jpg", "/apps/6444193889/2.jpg", "/apps/6444193889/3.jpg"],
      repo: undefined,
    },
    {
      app: "Saúde Digital Usuários do SUS (Digital Health for SUS Users)",
      client: "UNA-SUS/UFMA · 2025",
      problem: "Version 2.0 of the Urgências Odontológicas digital library, with the platform evolved into the Digital Health series.",
      role: [
        "Evolution of the Urgências Odontológicas app into version 2.0.",
        "Published on the App Store and Google Play; currently paused during the election period.",
      ],
      stack: ["Flutter", "Dart"],
      images: ["/apps/6743623152/1.jpg"],
      repo: undefined,
    },
  ],
  series: {
    "Saúde Bucal": "Oral Health",
    "Atenção Primária": "Primary Care",
    "Pessoa com Deficiência": "People with Disabilities",
    "Saúde Digital": "Digital Health",
    "Gestão em Saúde Bucal": "Oral Health Management",
    Turismo: "Tourism",
  },
  status: {
    "Em breve": "Coming soon",
  },
  ui: {
    title: "Arthur Passos | Mobile Developer · Secure financial apps",
    description: "Portfolio of Arthur Marinho dos Passos, a mobile developer building secure financial apps with Flutter, Kotlin and Swift. 23 published apps and 5,500+ downloads.",
    nav: { about: "About", apps: "Projects", experience: "Experience", skills: "Technologies", education: "Education", contact: "Contact" },
    seeApps: "See apps",
    resume: "Résumé PDF",
    resumeHref: "/projects/Resume_Arthur_Marinho_dos_Passos.pdf",
    appsTitle: "Projects",
    catalogTitle: "App catalog",
    groups: { published: "Published", unpublished: "Not published" },
    appsIntro: "Flutter digital libraries for UNA-SUS/UFMA, Brazil's Ministry of Health and Ministry of Tourism, published on the App Store and Google Play. App names are in Portuguese, as in the stores. Most downloaded first; downloads summed across both stores up to Oct 20, 2026.",
    caseStudy: "Case study",
    repo: "Code on GitHub",
    experienceTitle: "Experience",
    skillsTitle: "Technologies",
    educationTitle: "Education",
    contactTitle: "Contact",
    switchLang: { label: "PT", href: "/", aria: "Ler em português" },
    theme: { light: "Light theme", dark: "Dark theme" },
    ogTagline: "Secure financial apps · Flutter, Kotlin & Swift",
    ogStats: (n: number) => `5,500+ downloads across ${n} apps · App Store + Google Play`,
  },
};

export const content = { pt, en };

// route params of app/[[...lang]]: "/" is pt, "/en" is en
export type Params = Promise<{ lang?: string[] }>;
export const getLang = async (params: Params): Promise<Lang> => ((await params).lang?.[0] === "en" ? "en" : "pt");

export const publishedApps = () => apps.filter((a) => a.status !== "Em breve");

export const apps: App[] = [
  { name: "Urgências Odontológicas", series: "Saúde Bucal", downloads: 631, date: "16/12/2022", play: "https://play.google.com/store/apps/details?id=br.ufma.bd_urg_odontologicas", apple: "https://apps.apple.com/br/app/bd-urg%C3%AAncias-odontol%C3%B3gicas/id6444193889" },
  { name: "Saúde Bucal da PcD", series: "Saúde Bucal", downloads: 337, date: "25/01/2023", play: "https://play.google.com/store/apps/details?id=br.ufma.bd_saude_bucal_pcd", apple: "https://apps.apple.com/br/app/bd-sa%C3%BAde-bucal-pcd/id1663923499" },
  { name: "Saúde Bucal: Doenças Infecciosas", series: "Saúde Bucal", downloads: 541, date: "28/02/2023", play: "https://play.google.com/store/apps/details?id=br.ufma.bd_doencas_infecciosas", apple: "https://apps.apple.com/br/app/doen%C3%A7as-infecciosas/id1663395093" },
  { name: "Saúde Bucal da Gestante", series: "Saúde Bucal", downloads: 68, date: "31/05/2023", play: "https://play.google.com/store/apps/details?id=br.ufma.biblioteca_saude_bucal_gestante", apple: "https://apps.apple.com/br/app/bd-sa%C3%BAde-bucal-da-gestante/id6446296935" },
  { name: "Doenças Cardiovasculares", series: "Atenção Primária", downloads: 297, date: "28/02/2023", play: "https://play.google.com/store/apps/details?id=br.ufma.bd_cardiovasculares", apple: "https://apps.apple.com/br/app/doen%C3%A7as-cardiovasculares/id1666670746" },
  { name: "Doenças Respiratórias Crônicas", series: "Atenção Primária", downloads: 243, date: "09/02/2023", play: "https://play.google.com/store/apps/details?id=br.ufma.bd_resp_cronicas", apple: "https://apps.apple.com/br/app/doen%C3%A7as-respirat%C3%B3rias-cr%C3%B4nicas/id1666672922" },
  { name: "Saúde Bucal", series: "Saúde Bucal", downloads: 489, date: "12/04/2023", play: "https://play.google.com/store/apps/details?id=br.ufma.bd_saude_bucal_geral", apple: "https://apps.apple.com/br/app/sa%C3%BAde-bucal/id6446409536" },
  { name: "DRC, Hipertensão e Diabetes", series: "Atenção Primária", downloads: 149, date: "12/04/2023", play: "https://play.google.com/store/apps/details?id=br.ufma.bd_drc_diabetes", apple: "https://apps.apple.com/br/app/drc-hipertens%C3%A3o-e-diabetes/id1672362853" },
  { name: "DCNT e Odontologia: Câncer", series: "Saúde Bucal", downloads: 27, date: "12/04/2023", play: "https://play.google.com/store/apps/details?id=br.ufma.bd_dcnt_odontologia_cancer", apple: "https://apps.apple.com/br/app/dcnt-e-odontologia-c%C3%A2ncer/id6468838230" },
  { name: "Queixas Comuns na APS", series: "Atenção Primária", downloads: 328, date: "17/05/2023", play: "https://play.google.com/store/apps/details?id=br.ufma.bd_queixas" },
  { name: "Comunicação Efetiva", series: "Atenção Primária", downloads: 194, date: "26/05/2023", play: "https://play.google.com/store/apps/details?id=br.ufma.bd_comunicacao_efetiva" },
  { name: "Odontologia e Doenças Crônicas", series: "Saúde Bucal", downloads: 30, date: "18/09/2023", play: "https://play.google.com/store/apps/details?id=br.ufma.bd_doencas_cronicas", apple: "https://apps.apple.com/br/app/doen%C3%A7as-cr%C3%B4nicas/id6464072117" },
  { name: "Pessoa com Deficiência 1", series: "Pessoa com Deficiência", downloads: 415, date: "11/10/2023", play: "https://play.google.com/store/apps/details?id=br.ufma.bd_pcd_i", apple: "https://apps.apple.com/br/app/pessoa-com-defici%C3%AAncia-1/id6453638690" },
  { name: "Pessoa com Deficiência 2", series: "Pessoa com Deficiência", downloads: 43, date: "09/11/2023", play: "https://play.google.com/store/apps/details?id=br.ufma.bd_pcd_ii", apple: "https://apps.apple.com/br/app/pessoa-com-defici%C3%AAncia-ii/id6470542989" },
  { name: "Pessoa com Deficiência 3", series: "Pessoa com Deficiência", downloads: 23, date: "13/11/2023", play: "https://play.google.com/store/apps/details?id=br.ufma.bd_pcd_iii", apple: "https://apps.apple.com/br/app/pessoa-com-defici%C3%AAncia-iii/id6471030370" },
  { name: "Pessoa com Deficiência 4", series: "Pessoa com Deficiência", downloads: 45, date: "28/11/2023", play: "https://play.google.com/store/apps/details?id=br.ufma.bd_pcd_iv", apple: "https://apps.apple.com/br/app/pessoa-com-defici%C3%AAncia-4/id6472811711" },
  { name: "Pessoa com Deficiência 5", series: "Pessoa com Deficiência", downloads: 47, date: "19/12/2023", play: "https://play.google.com/store/apps/details?id=br.ufma.bd_pcd_v", apple: "https://apps.apple.com/br/app/pessoa-com-defici%C3%AAncia-5/id6473919367" },
  {
    name: "Saúde Digital Usuários do SUS", series: "Saúde Digital", downloads: 1097,
    date: "27/08/2025",
    play: "https://play.google.com/store/apps/details?id=br.ufma.bd_saude_digital",
    apple: "https://apps.apple.com/br/app/saúde-digital-usuários-do-sus/id6743623152",
  },
  {
    name: "Saúde Digital Profissionais I", series: "Saúde Digital", downloads: 152,
    date: "25/11/2025",
    play: "https://play.google.com/store/apps/details?id=br.ufma.bd_saude_digital_profissionais1",
    apple: "https://apps.apple.com/br/app/saúde-digital-profissionais-i/id6755150612",
  },
  {
    name: "Políticas em Saúde Bucal", series: "Gestão em Saúde Bucal", downloads: 9,
    date: "29/04/2026",
    play: "https://play.google.com/store/apps/details?id=br.ufma.bd_ceo",
    apple: "https://apps.apple.com/br/app/políticas-em-saúde-bucal/id6749771361",
  },
  {
    name: "Gestão em Saúde Bucal I", series: "Gestão em Saúde Bucal", downloads: 13,
    date: "23/03/2026",
    play: "https://play.google.com/store/apps/details?id=br.ufma.bd_ceo2",
    apple: "https://apps.apple.com/br/app/gestão-em-saúde-bucal-i/id6752677407",
  },
  {
    name: "Gestão em Saúde Bucal II", series: "Gestão em Saúde Bucal", downloads: 3,
    play: "https://play.google.com/store/apps/details?id=br.ufma.bd_ceo3",
    apple: "https://apps.apple.com/br/app/gestão-em-saúde-bucal-ii/id6759197234",
  },
  {
    name: "Gerência de CEO SESB", series: "Gestão em Saúde Bucal", downloads: 1,
    play: "https://play.google.com/store/apps/details?id=br.ufma.bd_ceo4",
    apple: "https://apps.apple.com/br/app/ger%C3%AAncia-de-ceo-sesb/id6759197281",
  },
  {
    name: "BD MTUR", series: "Turismo", downloads: 223,
    date: "16/05/2025",
    play: "https://play.google.com/store/apps/details?id=br.unasus.ufma.bibliotecaDigitalMTUR",
    apple: "https://apps.apple.com/br/app/bd-mtur/id6447318776",
  },
  {
    name: "MTUR Games", series: "Turismo", downloads: 150,
    date: "24/03/2025",
    play: "https://play.google.com/store/apps/details?id=br.gov.turismo.gamesmtur",
    apple: "https://apps.apple.com/br/app/mtur-games/id6448304900",
  },
];
