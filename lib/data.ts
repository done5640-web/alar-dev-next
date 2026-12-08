export type Lang = "en" | "sq";

export const PROJECTS = [
  {
    id: 10,
    name: "3DDDI",
    cat: "Pizzeria & Restaurant",
    catKey: "Web App",
    seoTags: ["Restaurant Website", "Digital Menu", "Online Reservations", "Albania"],
    url: "https://www.3dddi.al",
    image: "/projects/desktop/3dddi-desktop.webp",
    imageMobile: "/projects/desktop/3dddi-desktop.webp",
    desc: {
      en: "Italian pizzeria & restaurant website in Tirana with a digital menu, online table reservations, Wolt ordering, and Google reviews.",
      sq: "Faqe për piceri & restorant italian në Tiranë me menu dixhitale, rezervim tavoline online, porosi në Wolt dhe vlerësime Google.",
    },
    tech: ["Next.js", "React", "Tailwind CSS", "Framer Motion"],
    grad: "linear-gradient(90deg,#16A34A,#22C55E)",
    long: {
      en: "3DDDI is an Italian pizzeria and restaurant in Tirana, Albania. We built them a bold, appetite-driven website that turns visitors into guests — with a full digital menu, featured dishes with prices, and one-tap table reservations.\n\nThe site is multilingual (Albanian, English and Italian), links directly to Wolt for delivery, showcases real Google reviews, and is optimized for local search so hungry customers in Tirana find them first.",
      sq: "3DDDI është një piceri dhe restorant italian në Tiranë. Ndërtuam për ta një faqe të guximshme dhe tërheqëse që i kthen vizitorët në klientë — me menu dixhitale të plotë, pjata të veçuara me çmime dhe rezervim tavoline me një klik.\n\nFaqja është shumëgjuhëshe (shqip, anglisht dhe italisht), lidhet direkt me Wolt për dërgesa, shfaq vlerësime reale nga Google dhe është e optimizuar për kërkimet lokale në Tiranë.",
    },
  },
  {
    id: 1,
    name: "KD Auto Car",
    cat: "Car Rental",
    catKey: "Web App",
    seoTags: ["Web Design", "Booking System", "Next.js", "Albania"],
    url: "https://www.kdautocar.al",
    image: "/projects/desktop/kd-desktop.png",
    imageMobile: "/projects/mobile/kd-mobile.jpeg",
    desc: {
      en: "Modern car rental platform with online booking, fleet catalog, and real-time availability management system.",
      sq: "Platformë moderne për qiramarrje makinash me rezervim online, katalog flotash dhe sistem menaxhimi të disponueshmërisë.",
    },
    tech: ["React", "Next.js", "Node.js", "PostgreSQL"],
    grad: "linear-gradient(90deg,#06B6D4,#2563EB)",
    long: {
      en: "KD Auto Car is a modern car rental platform built for the Albanian market. Customers can browse the full fleet, check real-time availability, and complete bookings online — all from any device.\n\nWe built a clean, fast frontend with React and Next.js, backed by a Node.js API and PostgreSQL database to handle reservations, fleet status, and customer management.",
      sq: "KD Auto Car është një platformë moderne për qiramarrje makinash e ndërtuar për tregun shqiptar. Klientët mund të shfletojnë flotën e plotë, të kontrollojnë disponueshmërinë në kohë reale dhe të kryejnë rezervimet online.\n\nNdërtuam një frontend të shpejtë me React dhe Next.js, të mbështetur nga një API Node.js dhe bazë të dhënash PostgreSQL.",
    },
  },
  {
    id: 2,
    name: "Luna Grup",
    cat: "Construction",
    catKey: "Web App",
    seoTags: ["Krijim Website", "Web Design", "Construction", "Albania"],
    url: "https://www.lunagrup.al",
    image: "/projects/desktop/luna-desktop.png",
    imageMobile: "/projects/mobile/luna-mobile.jpeg",
    desc: {
      en: "Professional construction company website with project portfolio, services showcase, and client inquiry system.",
      sq: "Faqe profesionale për kompani ndërtimi me portofol projektesh, shërbime dhe formë kontakti për klientë të rinj.",
    },
    tech: ["React", "Next.js", "EmailJS", "Tailwind CSS"],
    grad: "linear-gradient(90deg,#F59E0B,#EA580C)",
    long: {
      en: "Luna Grup is a construction company based in Albania. We built them a professional website to showcase their completed projects, list their services, and make it easy for potential clients to get in touch.\n\nThe site features a responsive project portfolio gallery, a services section, and an integrated contact form — all designed to convert visitors into leads.",
      sq: "Luna Grup është një kompani ndërtimi me bazë në Shqipëri. Ndërtuam për ta një faqe profesionale për të shfaqur projektet e kryera, shërbimet dhe për të lehtësuar kontaktin me klientë të rinj.\n\nFaqja ka një galeri projektuese responsive, seksion shërbimesh dhe formë kontakti të integruar.",
    },
  },
  {
    id: 3,
    name: "Sensea Massage",
    cat: "Wellness & Spa",
    catKey: "Web App",
    seoTags: ["Web Design", "Stripe Payments", "Booking System", "Albania"],
    url: "https://www.senseamassage.al",
    image: "/projects/desktop/sensea-desktop.png",
    imageMobile: "/projects/mobile/sensea-mobile.jpeg",
    desc: {
      en: "Elegant massage center website with online appointment booking, service showcase, and seamless payment integration.",
      sq: "Faqe elegante për qendër masazhi me sistem rezervimesh online, paraqitje shërbimesh dhe integrimi i pagesave.",
    },
    tech: ["React", "Next.js", "Stripe", "Tailwind CSS"],
    grad: "linear-gradient(90deg,#14B8A6,#10B981)",
    long: {
      en: "Sensea Massage is a premium wellness center in Albania. We designed and developed an elegant website that reflects their brand — with online appointment booking, a full service catalog, and integrated payment processing.\n\nThe booking flow was built to minimize friction: clients pick a service, choose a time slot, and pay — all in under two minutes.",
      sq: "Sensea Massage është një qendër mirëqenie premium në Shqipëri. Dizajnuam dhe zhvilluam një faqe elegante që pasqyron markën e tyre — me rezervime online, katalog të plotë shërbimesh dhe pagesa të integruara.\n\nFluksi i rezervimit u ndërtua për të minimizuar fërkimin: klientët zgjedhin shërbimin, orarin dhe paguajnë — brenda dy minutave.",
    },
  },
  {
    id: 4,
    name: "Stacioni i Librarise",
    cat: "Online Bookstore",
    catKey: "Platform",
    seoTags: ["E-commerce", "Online Store", "Stripe", "Albania"],
    url: "https://www.stacionilibrarise.al",
    image: "/projects/desktop/stacioni-desktop.png",
    imageMobile: "/projects/mobile/stacioni-mobile.jpeg",
    desc: {
      en: "Full-featured online bookstore with complete catalog, advanced search, shopping cart, and integrated payment system.",
      sq: "Dyqan librash online me katalog të plotë, kërkim të avancuar, shportë blerjesh dhe sistem pagesash të integruar.",
    },
    tech: ["Next.js", "PostgreSQL", "Stripe", "TypeScript"],
    grad: "linear-gradient(90deg,#8B5CF6,#6366F1)",
    long: {
      en: "Stacioni i Librasise is an online bookstore serving Albanian readers. We built a full e-commerce platform with a complete book catalog, advanced search and filtering, a shopping cart, and Stripe payment integration.\n\nThe platform handles inventory management, order tracking, and customer accounts — giving the business full control over their operations.",
      sq: "Stacioni i Librasise është një dyqan librash online që u shërben lexuesve shqiptarë. Ndërtuam një platformë të plotë e-commerce me katalog librash, kërkim të avancuar, shportë blerjesh dhe integrim pagesash me Stripe.\n\nPlatforma menaxhon inventarin, gjurmimin e porosive dhe llogaritë e klientëve.",
    },
  },
  {
    id: 5,
    name: "Hana Car Rental",
    cat: "Car Rental",
    catKey: "Web App",
    seoTags: ["Web Design", "Multilingual Site", "Next.js", "Albania"],
    url: "https://www.hana-car-rental.al",
    image: "/projects/desktop/hana-desktop.png",
    imageMobile: "/projects/mobile/hana-mobile.jpeg",
    desc: {
      en: "Elegant car rental platform with online booking, multilingual support, and a curated fleet showcase for Albanian travelers.",
      sq: "Platformë elegante për qiramarrje makinash me rezervim online, mbështetje shumëgjuhëshe dhe shfaqje të flotës për udhëtarët shqiptarë.",
    },
    tech: ["React", "Next.js", "Tailwind CSS", "EmailJS"],
    grad: "linear-gradient(90deg,#8B5CF6,#06B6D4)",
    long: {
      en: "Hana Car Rental is a premium car rental service in Albania. We built them a sleek, modern platform focused on converting visitors into bookings — with a curated fleet gallery, multilingual content, and an intuitive online inquiry system.\n\nThe site is fully responsive, fast-loading, and optimized for both local and international travelers searching for rental options in Albania.",
      sq: "Hana Car Rental është një shërbim premium qiramarrje makinash në Shqipëri. Ndërtuam për ta një platformë moderne dhe elegante të fokusuar në konvertimin e vizitorëve në rezervime — me galeri flotash, përmbajtje shumëgjuhëshe dhe sistem rezervimi online.\n\nFaqja është plotësisht responsive, me ngarkim të shpejtë dhe e optimizuar për udhëtarë vendas dhe ndërkombëtarë.",
    },
  },
  {
    id: 6,
    name: "Shehu Dekor",
    cat: "Interior Decor",
    catKey: "Web App",
    seoTags: ["Krijim Website", "Portfolio Site", "Framer Motion", "Albania"],
    url: "https://www.shehudekor.al",
    image: "/projects/desktop/shehu-desktop.png",
    imageMobile: "/projects/mobile/shehu-mobile.jpeg",
    desc: {
      en: "Modern website for an interior decoration and construction company, featuring a project portfolio, services showcase, and client inquiry system.",
      sq: "Faqe moderne për kompani dekorimi dhe ndërtimi të brendshëm, me portofol projektesh, shërbime dhe sistem kontakti për klientë të rinj.",
    },
    tech: ["React", "Next.js", "Framer Motion", "Tailwind CSS"],
    grad: "linear-gradient(90deg,#F43F5E,#EC4899)",
    long: {
      en: "Shehu Dekor is an interior decoration and construction company in Albania. We built them a modern, visually rich website to showcase their portfolio of completed projects and attract new clients.\n\nThe site features smooth animations, a full project gallery, a services breakdown, and an inquiry form — all optimized for lead generation.",
      sq: "Shehu Dekor është një kompani dekorimi dhe ndërtimi të brendshëm në Shqipëri. Ndërtuam për ta një faqe moderne dhe vizualisht të pasur për të shfaqur portofolin e projekteve të kryera dhe tërhequr klientë të rinj.\n\nFaqja ka animacione të buta, galeri të plotë projektesh, shpjegim shërbimesh dhe formë kontakti.",
    },
  },
  {
    id: 7,
    name: "AuraVita Dental",
    cat: "Dental Tourism",
    catKey: "Web App",
    seoTags: ["Web Design", "Dental Tourism", "Medical", "Albania"],
    url: "https://www.auravitaclinic.al/en",
    image: "/projects/desktop/auravita-desktop.webp",
    imageMobile: "/projects/desktop/auravita-desktop.webp",
    desc: {
      en: "Premium dental tourism website with free consultation booking, service showcase, and multilingual support for international patients.",
      sq: "Faqe premium për turizëm dentar me rezervim konsulte falas, shfaqje shërbimesh dhe mbështetje shumëgjuhëshe për pacientë ndërkombëtarë.",
    },
    tech: ["React", "Next.js", "Tailwind CSS", "EmailJS"],
    grad: "linear-gradient(90deg,#0D9488,#0891B2)",
    long: {
      en: "AuraVita Dental is a premium dental clinic in Tirana, Albania, offering world-class treatments at up to 70% lower cost than Western Europe. We built them a multilingual website designed to attract dental tourists from across Europe.\n\nThe site features a free consultation booking form, a full services showcase, and a clean, trustworthy design that converts international visitors into patients.",
      sq: "AuraVita Dental është një klinikë dentare premium në Tiranë, Shqipëri, që ofron trajtime me cilësi botërore me kosto deri 70% më të ulët se Europa Perëndimore. Ndërtuam për ta një faqe shumëgjuhëshe për të tërhequr turistë dentar nga e gjithë Europa.\n\nFaqja ka formë rezervimi konsulte falas, shfaqje të plotë shërbimesh dhe dizajn të qartë e të besueshëm.",
    },
  },
  {
    id: 9,
    name: "Areal Clinic",
    cat: "Aesthetic Clinic",
    catKey: "Web App",
    seoTags: ["Web Design", "Aesthetic Clinic", "Beauty", "Albania"],
    url: "https://www.arealclinic.al",
    image: "/projects/desktop/areal-desktop.webp",
    imageMobile: "/projects/desktop/areal-desktop.webp",
    desc: {
      en: "Elegant aesthetic clinic website with multilingual support, service showcase, and seamless consultation booking for premium beauty treatments.",
      sq: "Faqe elegante për klinikë estetike me mbështetje shumëgjuhëshe, shfaqje shërbimesh dhe rezervim konsultash për trajtime bukurie premium.",
    },
    tech: ["React", "Next.js", "Tailwind CSS", "EmailJS"],
    grad: "linear-gradient(90deg,#92400E,#D97706)",
    long: {
      en: "Areal Aesthetic Clinic is a premium beauty and wellness clinic in Tirana, Albania. We designed and developed an elegant, visually refined website that embodies their philosophy — beauty, care, and professionalism.\n\nThe site features a full services showcase, multilingual support in Albanian, English, and Italian, and a seamless consultation booking flow for their growing clientele.",
      sq: "Areal Aesthetic Clinic është një klinikë premium estetike dhe mirëqenie në Tiranë, Shqipëri. Dizajnuam dhe zhvilluam një faqe elegante që mishëron filozofinë e tyre — bukuri, kujdes dhe profesionalizëm.\n\nFaqja ka shfaqje të plotë shërbimesh, mbështetje shumëgjuhëshe dhe sistem rezervimi konsultash.",
    },
  },
  {
    id: 8,
    name: "Aiyana Clinic",
    cat: "Beauty & Wellness",
    catKey: "Web App",
    seoTags: ["Web Design", "Beauty Clinic", "Multilingual", "Albania"],
    url: "https://www.aiyanaclinic.al",
    image: "/projects/desktop/aiyana-desktop.webp",
    imageMobile: "/projects/desktop/aiyana-desktop.webp",
    desc: {
      en: "Elegant beauty clinic website with multilingual support, service showcase, and appointment booking for premium aesthetic treatments.",
      sq: "Faqe elegante për klinikë bukurie me mbështetje shumëgjuhëshe, shfaqje shërbimesh dhe rezervim takimesh për trajtime estetike premium.",
    },
    tech: ["React", "Next.js", "Tailwind CSS", "Framer Motion"],
    grad: "linear-gradient(90deg,#92400E,#B45309)",
    long: {
      en: "Aiyana Clinic is a premium beauty and wellness clinic in Albania. We designed and developed an elegant, visually stunning website that perfectly captures their brand identity — sophisticated, warm, and professional.\n\nThe site features a full services showcase, multilingual support in Albanian, English, and Italian, and a seamless appointment booking flow for their international clientele.",
      sq: "Aiyana Clinic është një klinikë premium bukurie dhe mirëqenie në Shqipëri. Dizajnuam dhe zhvilluam një faqe elegante dhe vizualisht mahnitëse që pasqyron identitetin e markës së tyre.\n\nFaqja ka shfaqje të plotë shërbimesh, mbështetje shumëgjuhëshe në shqip, anglisht dhe italisht, dhe sistem rezervimi takimesh.",
    },
  },
];

export const SERVICES = [
  {
    title: { en: "Software Development", sq: "Zhvillim Software" },
    desc: {
      en: "Fast, responsive, conversion-optimized applications. React, Vue, Next.js — we choose the right tech for your problem.",
      sq: "Aplikacione të shpejta, responsive, dhe të optimizuara për konversion. React, Vue, Next.js — zgjedhim teknologjinë e duhur.",
    },
    tech: ["React", "Next.js", "Vue", "TypeScript"],
    incl: {
      en: ["Custom design systems", "SSR & edge deployment", "Accessibility (WCAG AA)", "Performance optimized", "CI/CD pipelines"],
      sq: ["Sisteme dizajni të personalizuara", "SSR dhe lansim në edge", "Aksesueshmëri (WCAG AA)", "Performance e optimizuar", "Pipeline CI/CD"],
    },
    cases: { en: ["SaaS product", "Internal tool", "E-commerce"], sq: ["Produkt SaaS", "Mjet i brendshëm", "E-commerce"] },
  },
  {
    title: { en: "Business Websites", sq: "Website për Biznes" },
    desc: {
      en: "Professional websites for local businesses — from restaurants and hotels, to shops and services. Modern design, easy to manage.",
      sq: "Website profesionale për bizneset lokale — nga restorante dhe hotele, deri te dyqane dhe shërbime. Dizajn modern dhe i lehtë për t'u menaxhuar.",
    },
    tech: ["Next.js", "React", "Tailwind CSS", "CMS"],
    incl: {
      en: ["Mobile-first responsive design", "SEO optimization", "Fast loading", "Contact & booking forms", "Easy content management"],
      sq: ["Dizajn responsive mobile-first", "Optimizim SEO", "Ngarkim i shpejtë", "Forma kontakti dhe rezervimi", "Menaxhim i lehtë i përmbajtjes"],
    },
    cases: { en: ["Restaurant", "Hotel", "Local service"], sq: ["Restorant", "Hotel", "Shërbim lokal"] },
  },
  {
    title: { en: "Mobile Applications", sq: "Aplikacione Mobile" },
    desc: {
      en: "Native-quality iOS and Android apps built with Flutter. One codebase, two platforms — no compromise on speed or experience.",
      sq: "Aplikacione mobile me cilësi native për iOS dhe Android me Flutter. Një bazë kodi, dy platforma — pa kompromis.",
    },
    tech: ["Flutter", "Dart", "Firebase", "React Native"],
    incl: {
      en: ["iOS & Android from one codebase", "Offline-first architecture", "Push notifications", "App Store & Play Store submission", "In-app payments"],
      sq: ["iOS & Android nga një bazë kodi", "Arkitekturë offline-first", "Njoftime push", "Dorëzim në App Store & Play Store", "Pagesa brenda aplikacionit"],
    },
    cases: { en: ["Consumer app", "Booking app", "Business tool"], sq: ["Aplikacion konsumi", "Aplikacion rezervimi", "Mjet biznesi"] },
  },
  {
    title: { en: "App Maintenance", sq: "Menaxhim Aplikacionesh" },
    desc: {
      en: "Maintenance and support for your existing applications. Updates, improvements, and quick problem solving.",
      sq: "Mirëmbajtje dhe mbështetje për aplikacionet tuaja ekzistuese. Update, përmirësime, dhe zgjidhje të shpejta të problemeve.",
    },
    tech: ["Node.js", "Docker", "PostgreSQL", "CI/CD"],
    incl: {
      en: ["Regular updates & patches", "Performance monitoring", "Bug fixes", "Feature additions", "24h support"],
      sq: ["Përditësime dhe patch-e të rregullta", "Monitorim performance", "Rregullim bug-esh", "Shtim funksionalitetesh", "Mbështetje 24 orë"],
    },
    cases: { en: ["Legacy system", "Growing startup", "Enterprise app"], sq: ["Sistem i vjetër", "Startup në rritje", "Aplikacion enterprise"] },
  },
];

export const PROCESS = [
  {
    n: "01",
    t: { en: "Discover", sq: "Zbulim" },
    d: { en: "Requirements, scope, timeline, and technical planning.", sq: "Kërkesat, qëllimi, afatet dhe planifikimi teknik." },
  },
  {
    n: "02",
    t: { en: "Design", sq: "Dizajn" },
    d: { en: "Wireframes, prototypes, and design approval before a single line of code.", sq: "Prototipe dhe aprovim para se të shkruhet ndonjë kod." },
  },
  {
    n: "03",
    t: { en: "Build", sq: "Zhvillim" },
    d: { en: "Iterative sprints with weekly progress updates and open communication.", sq: "Sprinte iterative me njoftime javore dhe komunikim të hapur." },
  },
  {
    n: "04",
    t: { en: "Launch", sq: "Lansim" },
    d: { en: "QA, deployment, handoff, and ongoing support.", sq: "QA, lansim, dorëzim dhe mbështetje e vazhdueshme." },
  },
];

export const VALUES = [
  {
    t: { en: "Innovation", sq: "Inovacion" },
    d: { en: "Modern technology and creative solutions for every challenge.", sq: "Teknologji moderne dhe zgjidhje kreative për çdo sfidë." },
  },
  {
    t: { en: "Results Focused", sq: "Fokus në Rezultate" },
    d: { en: "Measurable solutions that bring real value to your business.", sq: "Zgjidhje të matshme që sjellin vlerë reale për biznesin tuaj." },
  },
  {
    t: { en: "Sustainable Growth", sq: "Rritje e Qëndrueshme" },
    d: { en: "Scalable code that grows together with your business.", sq: "Kod i shkallëzueshëm që rritet bashkë me biznesin tuaj." },
  },
  {
    t: { en: "Trusted Partner", sq: "Partner i Besueshëm" },
    d: { en: "Complete dedication and support throughout the journey.", sq: "Përkushtim i plotë dhe mbështetje gjatë gjithë rrugëtimit." },
  },
];

export const TEAM = [
  {
    init: "AD",
    name: "Alar Dev",
    role: { en: "Lead Engineer", sq: "Inxhinier Kryesor" },
    bio: { en: "Building digital products that stand out. Architecture, APIs, and everything that needs to scale.", sq: "Duke ndërtuar produkte digjitale që dallohen. Arkitekturë, API dhe çdo gjë që kërkon shkallëzim." },
  },
  {
    init: "UI",
    name: "Design Team",
    role: { en: "UI/UX & Frontend", sq: "UI/UX dhe Frontend" },
    bio: { en: "Modern design systems and interfaces that feel effortless to use.", sq: "Sisteme dizajni moderne dhe ndërfaqe që duken pa mund." },
  },
  {
    init: "BE",
    name: "Backend Team",
    role: { en: "Backend & DevOps", sq: "Backend dhe DevOps" },
    bio: { en: "Scalable infrastructure, zero-downtime deployments, and databases that never sleep.", sq: "Infrastrukturë e shkallëzueshme, lansime pa ndërprerje dhe baza të dhënash që nuk flenë." },
  },
];
