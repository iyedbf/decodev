import type { Article, Category, Database, Product, Project, Service, SiteSettings } from "@/types";

/**
 * Contenus provisionnels de démarrage.
 *
 * Les activités détaillées de l'entreprise restent à confirmer : tous les textes
 * ci-dessous sont modifiables depuis l'administration. Les réalisations et
 * articles de la collection sont marqués comme visuels d'illustration.
 */

const img = (path: string) => `/images/${path}.jpg`;
const T0 = "2026-09-01T09:00:00.000Z";

export const seedSettings: SiteSettings = {
  companyName: "Décor et Développement",
  tagline: "Décoration, enseignes & façades",
  logoUrl: "",
  logoLightUrl: "",
  phone: "79 484 233",
  phoneSecondary: "",
  email: "benfarhat.imed@planet.tn",
  address: "19 rue du Glycine",
  addressConfirmed: false,
  city: "Ezzahra",
  region: "Ben Arous",
  country: "Tunisie",
  mapQuery: "Ezzahra, Ben Arous, Tunisie",
  openingHours: "",
  social: { facebook: "", instagram: "", linkedin: "", tiktok: "", youtube: "", whatsapp: "" },
  footerText:
    "Décoration intérieure, objets décoratifs, enseignes et façades : nous imaginons des espaces qui racontent votre identité.",
  legalName: "Décor et Développement",
  legalInfo: "",
  hero: {
    eyebrow: "Décoration · Enseignes · Façades",
    title: "Sublimer vos espaces,",
    titleAccent: "révéler votre identité",
    subtitle:
      "De la décoration intérieure aux enseignes et façades de boutiques, Décor et Développement accompagne particuliers et professionnels en Tunisie dans la mise en valeur de leurs lieux.",
    images: [img("hero/salon-design"), img("hero/facade-contemporaine"), img("hero/cafe-industriel"), img("hero/salon-beige")],
  },
  about: {
    intro:
      "Décor et Développement est une entreprise tunisienne installée à Ezzahra, dans le gouvernorat de Ben Arous. Elle réunit deux univers complémentaires : la décoration des espaces intérieurs et la mise en valeur extérieure des lieux — enseignes, façades et panneaux.",
    history:
      "Cette section est destinée à retracer l'histoire de l'entreprise : sa création, ses étapes clés et son évolution. Le contenu sera complété et validé par la direction depuis l'espace d'administration.",
    vision:
      "Faire de chaque espace — un salon, une boutique, une façade — le reflet fidèle de ceux qui l'habitent ou qui l'exploitent.",
    mission:
      "Accompagner nos clients de l'idée à la réalisation, avec des conseils clairs, des propositions adaptées à leur budget et une attention constante portée aux finitions.",
    expertise:
      "Conseil en aménagement, sélection d'objets et de mobilier, conception d'enseignes et de signalétique, habillage de façades et agencement d'espaces commerciaux : nos domaines d'intervention seront détaillés ici une fois validés.",
    image: img("interieur/salon-miroir-arche"),
    values: [
      { title: "Écoute", description: "Comprendre vos usages, vos goûts et vos contraintes avant toute proposition." },
      { title: "Sur-mesure", description: "Chaque projet est pensé pour son lieu, jamais copié d'un modèle." },
      { title: "Exigence", description: "Le soin du détail, du choix des matériaux jusqu'aux finitions." },
      { title: "Transparence", description: "Des échanges clairs sur les délais, les étapes et les devis." },
    ],
    gallery: [
      img("interieur/salon-naturel"),
      img("objets/vase-pampa"),
      img("commercial/lobby-lettres"),
      img("exterieur/bardage-aluminium"),
      img("interieur/chambre-douce"),
      img("objets/ceramique-tasses"),
    ],
  },
  whyUs: [
    {
      title: "Un interlocuteur unique",
      description:
        "Intérieur, enseigne, façade : un même partenaire pour garder une identité cohérente d'un espace à l'autre.",
    },
    {
      title: "Des propositions sur mesure",
      description: "Chaque recommandation part de votre lieu, de votre activité et de votre budget.",
    },
    {
      title: "Le soin des finitions",
      description: "Matériaux, éclairage, alignements : les détails font la différence d'un espace réussi.",
    },
    {
      title: "Proximité",
      description: "Basés à Ezzahra, dans le Grand Tunis, nous restons joignables et disponibles tout au long du projet.",
    },
  ],
  showDraftNotice: true,
};

const cat = (
  id: string,
  type: Category["type"],
  name: string,
  slug: string,
  sortOrder: number,
  description = "",
): Category => ({ id, type, name, slug, description, sortOrder, createdAt: T0 });

export const seedCategories: Category[] = [
  cat("cat-svc-int", "service", "Décoration intérieure", "decoration-interieure", 1, "Aménagement et mise en valeur des espaces de vie."),
  cat("cat-svc-ext", "service", "Décoration extérieure", "decoration-exterieure", 2, "Enseignes, façades et panneaux."),
  cat("cat-svc-com", "service", "Espaces commerciaux", "espaces-commerciaux", 3, "Boutiques, cafés, bureaux et lieux recevant du public."),
  cat("cat-prj-int", "project", "Intérieurs", "interieurs", 1),
  cat("cat-prj-sig", "project", "Enseignes", "enseignes", 2),
  cat("cat-prj-fac", "project", "Façades", "facades", 3),
  cat("cat-prj-com", "project", "Commerces", "commerces", 4),
  cat("cat-art-conseils", "article", "Conseils déco", "conseils-deco", 1),
  cat("cat-art-tendances", "article", "Tendances", "tendances", 2),
  cat("cat-art-enseignes", "article", "Enseignes & façades", "enseignes-facades", 3),
  cat("cat-art-guides", "article", "Guides pratiques", "guides-pratiques", 4),
  cat("cat-prd-vases", "product", "Vases & céramiques", "vases-ceramiques", 1),
  cat("cat-prd-lum", "product", "Luminaires", "luminaires", 2),
  cat("cat-prd-bougies", "product", "Bougies & senteurs", "bougies-senteurs", 3),
  cat("cat-prd-mobilier", "product", "Mobilier d'appoint", "mobilier", 4),
  cat("cat-prd-murale", "product", "Décoration murale", "decoration-murale", 5),
  cat("cat-prd-textile", "product", "Tapis & textiles", "tapis-textiles", 6),
];

const service = (s: Partial<Service> & Pick<Service, "id" | "slug" | "title">): Service => ({
  categoryId: null,
  excerpt: "",
  description: "",
  coverImage: "",
  gallery: [],
  features: [],
  published: true,
  featured: true,
  sortOrder: 0,
  seoTitle: "",
  seoDescription: "",
  createdAt: T0,
  updatedAt: T0,
  ...s,
});

export const seedServices: Service[] = [
  service({
    id: "svc-interieur",
    slug: "decoration-interieure",
    title: "Décoration intérieure",
    categoryId: "cat-svc-int",
    sortOrder: 1,
    excerpt: "Composer des intérieurs chaleureux et cohérents : couleurs, matières, mobilier et lumière.",
    coverImage: img("interieur/salon-boheme"),
    gallery: [img("interieur/salon-naturel"), img("interieur/chambre-douce"), img("interieur/salle-a-manger"), img("interieur/console-miroir")],
    features: [
      "Conseil en aménagement et circulation",
      "Choix des couleurs, matières et revêtements",
      "Sélection de mobilier et d'objets",
      "Mise en lumière des espaces",
      "Planches d'ambiance et propositions visuelles",
    ],
    description:
      "<p>Un intérieur réussi tient à l'équilibre entre l'usage quotidien et l'émotion qu'il procure. Notre approche consiste à comprendre votre manière de vivre avant de proposer une ambiance : palettes de couleurs, matières, mobilier, textiles et éclairage sont pensés ensemble.</p><p>Que vous souhaitiez rafraîchir une pièce ou repenser l'ensemble d'un logement, nous construisons avec vous une proposition claire, adaptée à votre budget, puis vous accompagnons dans sa mise en œuvre.</p>",
    seoDescription: "Décoration intérieure à Ezzahra et dans le Grand Tunis : conseil, choix des matières, mobilier et mise en lumière.",
  }),
  service({
    id: "svc-objets",
    slug: "objets-decoratifs",
    title: "Objets & mobilier décoratif",
    categoryId: "cat-svc-int",
    sortOrder: 2,
    excerpt: "Une sélection de vases, luminaires, bougies, tableaux et pièces de mobilier pour finaliser vos espaces.",
    coverImage: img("objets/vases-terre"),
    gallery: [img("objets/suspensions-laiton"), img("objets/fauteuil-capitonne"), img("objets/tableau-floral"), img("objets/bougie-ambre")],
    features: [
      "Vases, céramiques et objets en terre",
      "Luminaires et suspensions",
      "Bougies et senteurs d'intérieur",
      "Décoration murale et cadres",
      "Mobilier d'appoint",
    ],
    description:
      "<p>Ce sont souvent les objets qui donnent son caractère à une pièce. Nous proposons une sélection d'articles décoratifs choisis pour leurs matières, leurs formes et leur capacité à s'intégrer dans des intérieurs variés.</p><p>Découvrez la collection en ligne et contactez-nous pour connaître la disponibilité d'un article ou obtenir un conseil d'association.</p>",
    seoDescription: "Objets décoratifs en Tunisie : vases, luminaires, bougies, tableaux et mobilier d'appoint.",
  }),
  service({
    id: "svc-enseignes",
    slug: "enseignes-signaletique",
    title: "Enseignes & signalétique",
    categoryId: "cat-svc-ext",
    sortOrder: 3,
    excerpt: "Enseignes lumineuses, lettres découpées et signalétique pour rendre votre commerce visible et identifiable.",
    coverImage: img("exterieur/enseigne-lettres-lumineuses"),
    gallery: [img("exterieur/enseigne-cafe"), img("exterieur/enseigne-lettres-lumineuses"), img("exterieur/neon-fleche"), img("commercial/accueil-logo")],
    features: [
      "Enseignes lumineuses et caissons",
      "Lettres découpées ou en relief",
      "Enseignes drapeau",
      "Logos muraux et signalétique intérieure",
      "Étude de lisibilité et d'implantation",
    ],
    description:
      "<p>L'enseigne est la première rencontre entre un commerce et ses clients. Elle doit être lisible de loin, fidèle à l'identité de la marque et adaptée à la façade qui l'accueille.</p><p>Nous vous accompagnons dans le choix du type d'enseigne, des matériaux, de l'éclairage et de l'implantation, en tenant compte des contraintes du lieu.</p>",
    seoDescription: "Enseignes lumineuses, lettres en relief et signalétique pour commerces en Tunisie.",
  }),
  service({
    id: "svc-facades",
    slug: "facades-habillage",
    title: "Façades & habillage",
    categoryId: "cat-svc-ext",
    sortOrder: 4,
    excerpt: "Habillage de façades et devantures : panneaux, bardage et finitions pour une image extérieure soignée.",
    coverImage: img("exterieur/facade-composite"),
    gallery: [img("exterieur/bardage-aluminium"), img("exterieur/panneaux-metal"), img("exterieur/facade-geometrique"), img("exterieur/devanture-bleue")],
    features: [
      "Habillage de devantures commerciales",
      "Panneaux composites et bardage",
      "Choix des teintes et finitions",
      "Intégration de l'enseigne à la façade",
      "Conseil sur l'entretien et la durabilité",
    ],
    description:
      "<p>Une façade soignée valorise un bâtiment et inspire confiance. L'habillage permet de moderniser une devanture, d'unifier une image de marque ou de protéger un support existant.</p><p>Nous étudions avec vous les matériaux les plus adaptés à votre usage et à votre environnement, puis l'intégration harmonieuse de l'enseigne et des éléments de signalétique.</p>",
    seoDescription: "Habillage de façades et devantures de boutiques en Tunisie : panneaux, bardage et finitions.",
  }),
  service({
    id: "svc-panneaux",
    slug: "panneaux-decoratifs",
    title: "Panneaux décoratifs & publicitaires",
    categoryId: "cat-svc-ext",
    sortOrder: 5,
    excerpt: "Panneaux muraux décoratifs, supports de communication et habillages intérieurs sur mesure.",
    coverImage: img("interieur/salon-moulures"),
    gallery: [img("commercial/lobby-lettres"), img("exterieur/enseigne-drapeau"), img("exterieur/facade-blanche")],
    features: [
      "Panneaux muraux et moulures décoratives",
      "Supports de communication intérieurs et extérieurs",
      "Habillage de murs d'accueil",
      "Adaptation aux dimensions du lieu",
    ],
    description:
      "<p>Les panneaux permettent de structurer un mur, de créer un point focal ou de transmettre un message. Décoratifs ou informatifs, ils s'adaptent aux espaces de vie comme aux lieux professionnels.</p><p>Nous définissons avec vous le format, les matériaux et le rendu souhaités pour une intégration soignée.</p>",
    seoDescription: "Panneaux décoratifs muraux et supports publicitaires sur mesure en Tunisie.",
  }),
  service({
    id: "svc-agencement",
    slug: "agencement-espaces-commerciaux",
    title: "Agencement de boutiques",
    categoryId: "cat-svc-com",
    sortOrder: 6,
    excerpt: "Concevoir des boutiques, cafés et espaces d'accueil qui mettent en valeur votre offre et votre marque.",
    coverImage: img("commercial/boutique-mode"),
    gallery: [img("commercial/restaurant"), img("commercial/cafe-comptoir"), img("commercial/boutique-portant"), img("hero/lounge-arches")],
    features: [
      "Réflexion sur le parcours client",
      "Mise en valeur des produits",
      "Ambiance lumineuse et matériaux",
      "Cohérence avec l'enseigne et la façade",
    ],
    description:
      "<p>Un espace commercial doit à la fois accueillir, orienter et donner envie. L'agencement relie l'identité de la marque, le parcours des clients et la mise en valeur de l'offre.</p><p>Nous vous aidons à penser l'espace dans sa globalité, de la façade jusqu'aux détails de l'intérieur, pour une expérience cohérente.</p>",
    seoDescription: "Agencement et décoration de boutiques, cafés et espaces commerciaux en Tunisie.",
  }),
];

const project = (p: Partial<Project> & Pick<Project, "id" | "slug" | "title">): Project => ({
  categoryId: null,
  location: "",
  year: "",
  excerpt: "",
  description: "",
  coverImage: "",
  gallery: [],
  beforeImage: "",
  afterImage: "",
  isIllustration: true,
  published: true,
  featured: false,
  sortOrder: 0,
  createdAt: T0,
  updatedAt: T0,
  ...p,
});

const illustrationNote =
  "<p><em>Visuel d'illustration : ce projet présente une ambiance type et sera remplacé par les réalisations de l'entreprise.</em></p>";

export const seedProjects: Project[] = [
  project({
    id: "prj-salon-sable",
    slug: "salon-contemporain-tons-sable",
    title: "Salon contemporain aux tons sable",
    categoryId: "cat-prj-int",
    featured: true,
    sortOrder: 1,
    excerpt: "Une palette de beiges, de bois clair et de textures naturelles pour un séjour apaisant.",
    coverImage: img("interieur/salon-pampas"),
    gallery: [img("interieur/salon-beige-clair"), img("interieur/etageres-plantes"), img("objets/vase-coquillage")],
    description:
      "<p>Ambiance type d'un séjour lumineux : canapé enveloppant, tons sable, fibres naturelles et touches végétales séchées. Les objets en céramique apportent du relief sans surcharger l'espace.</p>" +
      illustrationNote,
  }),
  project({
    id: "prj-enseigne-neon",
    slug: "boutique-enseigne-neon",
    title: "Boutique & enseigne néon",
    categoryId: "cat-prj-sig",
    featured: true,
    sortOrder: 2,
    excerpt: "Une signature lumineuse en vitrine pour attirer le regard en soirée.",
    coverImage: img("exterieur/neon-boutique"),
    gallery: [img("exterieur/neon-fleche"), img("exterieur/enseigne-drapeau")],
    description:
      "<p>Exemple d'enseigne néon intégrée en vitrine : lettrage manuscrit, lumière chaude et mise en scène des produits pour créer une identité reconnaissable dès la rue.</p>" +
      illustrationNote,
  }),
  project({
    id: "prj-facade-composite",
    slug: "habillage-facade-geometrique",
    title: "Habillage de façade géométrique",
    categoryId: "cat-prj-fac",
    featured: true,
    sortOrder: 3,
    excerpt: "Jeu de volumes, panneaux et aplats de couleur pour une façade contemporaine.",
    coverImage: img("exterieur/facade-geometrique"),
    gallery: [img("exterieur/facade-blanche"), img("exterieur/bardage-aluminium")],
    description:
      "<p>Illustration d'une façade retravaillée par l'association de panneaux, de lames verticales et d'aplats colorés qui structurent la composition.</p>" +
      illustrationNote,
  }),
  project({
    id: "prj-chambre",
    slug: "chambre-parentale-apaisante",
    title: "Chambre parentale apaisante",
    categoryId: "cat-prj-int",
    featured: true,
    sortOrder: 4,
    excerpt: "Linge de lit naturel, suspensions en fibres et objets chinés pour une chambre douce.",
    coverImage: img("interieur/chambre-boheme"),
    gallery: [img("interieur/chambre-sombre"), img("interieur/couloir-miroir")],
    description:
      "<p>Ambiance de chambre aux matières naturelles : lin, rotin, céramique et lumière tamisée composent un espace propice au repos.</p>" +
      illustrationNote,
  }),
  project({
    id: "prj-devanture",
    slug: "devanture-boutique-accessoires",
    title: "Devanture de boutique d'accessoires",
    categoryId: "cat-prj-fac",
    featured: true,
    sortOrder: 5,
    excerpt: "Une devanture lumineuse et fleurie qui invite à pousser la porte.",
    coverImage: img("exterieur/devanture-boutique"),
    gallery: [img("exterieur/devanture-bleue")],
    description:
      "<p>Exemple de devanture où l'enseigne, l'éclairage et la végétation travaillent ensemble pour donner une identité forte à un petit commerce.</p>" +
      illustrationNote,
  }),
  project({
    id: "prj-cafe",
    slug: "cafe-comptoir-ambiance",
    title: "Café : comptoir & ambiance",
    categoryId: "cat-prj-com",
    featured: true,
    sortOrder: 6,
    excerpt: "Bois, suspensions et mobilier léger pour un café convivial.",
    coverImage: img("commercial/cafe-terrasse"),
    gallery: [img("commercial/cafe-comptoir"), img("commercial/restaurant")],
    description:
      "<p>Illustration d'un café où le comptoir devient le cœur du lieu : éclairage suspendu, matériaux chaleureux et mobilier facile à déplacer.</p>" +
      illustrationNote,
  }),
  project({
    id: "prj-accueil",
    slug: "hall-accueil-logo-mural",
    title: "Hall d'accueil & logo mural",
    categoryId: "cat-prj-com",
    sortOrder: 7,
    excerpt: "Un logo en relief et une signalétique claire pour accueillir les visiteurs.",
    coverImage: img("commercial/accueil-logo"),
    gallery: [img("commercial/lobby-lettres")],
    description:
      "<p>Exemple d'espace d'accueil professionnel valorisé par un logo mural en relief et des lettres décoratives de grand format.</p>" +
      illustrationNote,
  }),
  project({
    id: "prj-salle-manger",
    slug: "salle-a-manger-chaleureuse",
    title: "Salle à manger chaleureuse",
    categoryId: "cat-prj-int",
    sortOrder: 8,
    excerpt: "Assises veloutées, plantes et lumière naturelle autour d'une grande table.",
    coverImage: img("interieur/salle-a-manger"),
    gallery: [img("interieur/salon-fenetre")],
    description:
      "<p>Ambiance type d'une salle à manger conviviale où la couleur des assises répond aux plantes et à la lumière du jour.</p>" +
      illustrationNote,
  }),
  project({
    id: "prj-villa",
    slug: "villa-facade-exterieurs",
    title: "Villa : façade & extérieurs",
    categoryId: "cat-prj-fac",
    sortOrder: 9,
    excerpt: "Volumes blancs, bois et éclairage extérieur pour une villa contemporaine.",
    coverImage: img("exterieur/villa-moderne"),
    gallery: [img("exterieur/maison-bois"), img("exterieur/maison-nuit")],
    description:
      "<p>Illustration d'une façade résidentielle contemporaine mettant en valeur les volumes, les matériaux naturels et la mise en lumière nocturne.</p>" +
      illustrationNote,
  }),
  project({
    id: "prj-enseigne-cafe",
    slug: "enseigne-lettres-cafe",
    title: "Enseigne en lettres pour un café",
    categoryId: "cat-prj-sig",
    sortOrder: 10,
    excerpt: "Lettres lumineuses et ambiance industrielle pour une enseigne intérieure.",
    coverImage: img("exterieur/enseigne-cafe"),
    gallery: [img("exterieur/neon-fleche"), img("commercial/cafe-comptoir")],
    description:
      "<p>Exemple d'enseigne en lettres lumineuses installée en intérieur, en harmonie avec les suspensions et les matériaux bruts du lieu.</p>" +
      illustrationNote,
  }),
];

const product = (p: Partial<Product> & Pick<Product, "id" | "slug" | "name">): Product => ({
  categoryId: null,
  excerpt: "",
  description: "",
  images: [],
  materials: "",
  dimensions: "",
  priceLabel: "Prix sur demande",
  published: true,
  featured: false,
  sortOrder: 0,
  createdAt: T0,
  updatedAt: T0,
  ...p,
});

export const seedProducts: Product[] = [
  product({ id: "prd-vase-anneau", slug: "vase-anneau-ceramique", name: "Vase anneau en céramique", categoryId: "cat-prd-vases", featured: true, sortOrder: 1, excerpt: "Une forme circulaire épurée pour une tige séchée ou une branche graphique.", images: [img("objets/vase-anneau")], materials: "Céramique mate" }),
  product({ id: "prd-vase-coquillage", slug: "vase-coquillage-ivoire", name: "Vase coquillage ivoire", categoryId: "cat-prd-vases", featured: true, sortOrder: 2, excerpt: "Des ondulations douces inspirées des coquillages, en teinte ivoire.", images: [img("objets/vase-coquillage")], materials: "Céramique" }),
  product({ id: "prd-trio-vases", slug: "trio-vases-terre", name: "Trio de vases en terre", categoryId: "cat-prd-vases", featured: true, sortOrder: 3, excerpt: "Trois silhouettes complémentaires à composer sur une console ou une étagère.", images: [img("objets/vases-terre"), img("objets/vases-blancs")], materials: "Terre cuite et céramique" }),
  product({ id: "prd-suspension-laiton", slug: "suspension-dome-laiton", name: "Suspension dôme laiton", categoryId: "cat-prd-lum", featured: true, sortOrder: 4, excerpt: "Un dôme aux reflets dorés pour éclairer une table ou un îlot.", images: [img("objets/suspensions-laiton")], materials: "Métal finition laiton" }),
  product({ id: "prd-bougie-ambre", slug: "bougie-ambree-verre", name: "Bougie ambrée en verre", categoryId: "cat-prd-bougies", featured: true, sortOrder: 5, excerpt: "Une lumière chaude et une présence apaisante pour vos soirées.", images: [img("objets/bougie-ambre")], materials: "Verre, cire" }),
  product({ id: "prd-fauteuil-ivoire", slug: "fauteuil-capitonne-ivoire", name: "Fauteuil capitonné ivoire", categoryId: "cat-prd-mobilier", featured: true, sortOrder: 6, excerpt: "Un dossier capitonné et une assise généreuse pour un coin lecture.", images: [img("objets/fauteuil-capitonne")], materials: "Tissu bouclé, pieds bois" }),
  product({ id: "prd-tableau-floral", slug: "tableau-nature-morte-florale", name: "Tableau nature morte florale", categoryId: "cat-prd-murale", sortOrder: 7, excerpt: "Une composition florale aux couleurs profondes pour habiller un mur.", images: [img("objets/tableau-floral")], materials: "Impression sur toile" }),
  product({ id: "prd-tapis", slug: "tapis-motif-ornemental", name: "Tapis tissé à motif ornemental", categoryId: "cat-prd-textile", sortOrder: 8, excerpt: "Des motifs fins et des tons doux pour réchauffer un sol.", images: [img("objets/tapis")], materials: "Fibres tissées" }),
  product({ id: "prd-bougies-duo", slug: "duo-bougies-parfumees", name: "Duo de bougies parfumées", categoryId: "cat-prd-bougies", sortOrder: 9, excerpt: "Deux senteurs à associer pour parfumer délicatement une pièce.", images: [img("objets/bougies-parfumees")], materials: "Verre, cire végétale" }),
  product({ id: "prd-diffuseur", slug: "diffuseur-parfum-interieur", name: "Diffuseur de parfum d'intérieur", categoryId: "cat-prd-bougies", sortOrder: 10, excerpt: "Un flacon ambré au design minimal pour une diffusion douce et continue.", images: [img("objets/diffuseur")], materials: "Verre ambré" }),
  product({ id: "prd-fauteuil-moutarde", slug: "fauteuil-velours-moutarde", name: "Fauteuil velours moutarde", categoryId: "cat-prd-mobilier", sortOrder: 11, excerpt: "Une touche de couleur chaude et une silhouette rétro.", images: [img("objets/fauteuil-moutarde")], materials: "Velours, pieds bois" }),
  product({ id: "prd-canape-cognac", slug: "canape-cuir-cognac", name: "Canapé cuir cognac", categoryId: "cat-prd-mobilier", sortOrder: 12, excerpt: "Des lignes intemporelles et une patine chaleureuse.", images: [img("objets/canape-cuir")], materials: "Cuir, structure bois" }),
  product({ id: "prd-lampe-atelier", slug: "lampe-atelier-anthracite", name: "Lampe d'atelier anthracite", categoryId: "cat-prd-lum", sortOrder: 13, excerpt: "Une lampe orientable au style industriel, pour un bureau ou une liseuse.", images: [img("objets/lampe-atelier")], materials: "Métal laqué" }),
  product({ id: "prd-cadres", slug: "composition-cadres-muraux", name: "Composition de cadres muraux", categoryId: "cat-prd-murale", sortOrder: 14, excerpt: "Une série de cadres à composer pour créer un mur galerie.", images: [img("objets/mur-cadres")], materials: "Cadres bois, impressions" }),
  product({ id: "prd-ceramique-table", slug: "service-ceramique-artisanale", name: "Service en céramique artisanale", categoryId: "cat-prd-vases", sortOrder: 15, excerpt: "Assiettes et tasses aux émaux nuancés pour une table authentique.", images: [img("objets/ceramique-assiettes"), img("objets/ceramique-tasses")], materials: "Grès émaillé" }),
  product({ id: "prd-vases-graphiques", slug: "duo-vases-graphiques", name: "Duo de vases graphiques", categoryId: "cat-prd-vases", sortOrder: 16, excerpt: "Deux vases aux lignes pures, parfaits avec quelques tiges séchées.", images: [img("objets/vases-sombres"), img("objets/vase-blanc")], materials: "Céramique" }),
];

const article = (a: Partial<Article> & Pick<Article, "id" | "slug" | "title">): Article => ({
  categoryId: null,
  excerpt: "",
  content: "",
  coverImage: "",
  author: "Équipe Décor et Développement",
  status: "published",
  featured: false,
  publishedAt: T0,
  seoTitle: "",
  seoDescription: "",
  createdAt: T0,
  updatedAt: T0,
  ...a,
});

export const seedArticles: Article[] = [
  article({
    id: "art-enseigne",
    slug: "bien-choisir-enseigne-boutique",
    title: "Bien choisir l'enseigne de sa boutique : le guide",
    categoryId: "cat-art-enseignes",
    featured: true,
    publishedAt: "2026-11-28T09:00:00.000Z",
    coverImage: img("exterieur/enseigne-lettres-lumineuses"),
    excerpt: "Lisibilité, éclairage, matériaux, implantation : les critères essentiels pour une enseigne qui travaille pour votre commerce.",
    content: `<p>L'enseigne est souvent le premier contact entre un commerce et ses futurs clients. Avant même de franchir la porte, un passant se fait une idée de l'établissement à partir de ce qu'il voit en façade. Voici les points à étudier pour faire le bon choix.</p>
<h2>1. Penser d'abord à la lisibilité</h2>
<p>Une enseigne doit être lue en quelques secondes, parfois depuis une voiture. Privilégiez un nom court, une typographie simple et un contraste marqué entre les lettres et le fond.</p>
<ul><li>Évitez les polices trop fines ou trop décoratives pour le nom principal.</li><li>Adaptez la hauteur des lettres à la distance de lecture.</li><li>Limitez le nombre d'informations : le nom, et éventuellement l'activité.</li></ul>
<h2>2. Choisir le bon type d'enseigne</h2>
<p>Caisson lumineux, lettres découpées, lettres en relief rétroéclairées, enseigne drapeau perpendiculaire à la façade : chaque solution a ses atouts. Le drapeau capte le regard des piétons qui longent la rue, tandis que les lettres en relief apportent une image plus haut de gamme.</p>
<blockquote><p>Une bonne enseigne ne se contente pas d'être visible : elle raconte en un coup d'œil le style de votre commerce.</p></blockquote>
<h2>3. Soigner l'éclairage</h2>
<p>Un éclairage adapté prolonge la visibilité de votre commerce en soirée. La lumière peut être directe (face lumineuse), indirecte (halo sur le mur) ou combinée. Une lumière chaude s'accorde avec les commerces de bouche et de décoration, une lumière plus froide avec les univers techniques.</p>
<h2>4. Respecter la façade et la réglementation</h2>
<p>L'enseigne doit dialoguer avec l'architecture du bâtiment. Renseignez-vous également auprès de votre municipalité sur les règles locales applicables (dimensions, saillie, autorisations) avant toute installation.</p>
<h2>En résumé</h2>
<p>Lisibilité, cohérence avec votre identité, éclairage maîtrisé et intégration à la façade : ce sont les quatre piliers d'une enseigne efficace. N'hésitez pas à nous contacter pour en discuter.</p>`,
  }),
  article({
    id: "art-neutres",
    slug: "couleurs-neutres-interieur-chaleureux",
    title: "Couleurs neutres : créer un intérieur chaleureux et intemporel",
    categoryId: "cat-art-conseils",
    publishedAt: "2026-11-14T09:00:00.000Z",
    coverImage: img("interieur/salon-beige-clair"),
    excerpt: "Beige, sable, lin, taupe : comment utiliser les teintes neutres sans tomber dans la monotonie.",
    content: `<p>Les teintes neutres ont la réputation d'être sages. Bien utilisées, elles créent pourtant les intérieurs les plus chaleureux et les plus durables. Le secret tient en trois mots : nuances, matières et lumière.</p>
<h2>Jouer sur les nuances</h2>
<p>Plutôt qu'un beige unique, associez plusieurs tons proches : un mur sable, un canapé lin, des coussins taupe et un tapis crème. Cette superposition crée de la profondeur.</p>
<h2>Multiplier les textures</h2>
<ul><li>Bois clair et rotin pour la chaleur.</li><li>Lin et coton lavé pour la douceur.</li><li>Céramique mate et pierre pour le relief.</li><li>Laine bouclée pour le confort visuel.</li></ul>
<h2>Ajouter quelques contrastes</h2>
<p>Une touche d'anthracite, un luminaire en laiton ou une plante au vert profond suffisent à structurer l'ensemble et à éviter l'effet « fade ».</p>
<h2>Laisser entrer la lumière</h2>
<p>Les couleurs neutres réagissent fortement à la lumière naturelle. Des voilages légers et des miroirs bien placés amplifient la luminosité et révèlent toutes les nuances de votre palette.</p>`,
  }),
  article({
    id: "art-facade",
    slug: "habillage-facade-materiaux-commerce",
    title: "Habillage de façade : quels matériaux pour un commerce ?",
    categoryId: "cat-art-enseignes",
    publishedAt: "2026-10-30T09:00:00.000Z",
    coverImage: img("exterieur/bardage-aluminium"),
    excerpt: "Panneaux composites, lames aluminium, bois : panorama des solutions pour moderniser une devanture.",
    content: `<p>Rénover une façade commerciale est l'un des moyens les plus efficaces pour changer l'image d'un établissement. Le choix du matériau dépend de l'esthétique recherchée, de l'exposition et du budget.</p>
<h2>Les panneaux composites</h2>
<p>Légers et disponibles dans de nombreuses teintes, ils offrent une surface lisse et contemporaine, idéale pour intégrer une enseigne en lettres découpées.</p>
<h2>Les lames et profilés aluminium</h2>
<p>Ils créent un rythme vertical ou horizontal très graphique et permettent de jouer avec la lumière et les ombres au fil de la journée.</p>
<h2>Le bois et ses alternatives</h2>
<p>Le bois apporte chaleur et authenticité. Il demande un entretien régulier ; des alternatives imitant son aspect existent pour limiter cette contrainte.</p>
<h2>Les points à vérifier</h2>
<ul><li>La résistance au soleil, à l'humidité et à l'air marin selon votre emplacement.</li><li>La facilité d'entretien au quotidien.</li><li>La cohérence avec l'enseigne et les vitrines.</li><li>Les éventuelles règles d'urbanisme locales.</li></ul>`,
  }),
  article({
    id: "art-objets",
    slug: "objets-decoratifs-transformer-piece",
    title: "Ces objets décoratifs qui transforment une pièce",
    categoryId: "cat-art-conseils",
    publishedAt: "2026-10-16T09:00:00.000Z",
    coverImage: img("objets/vases-blancs"),
    excerpt: "Vases, luminaires, miroirs, bougies : les accessoires qui changent l'atmosphère d'un intérieur en un instant.",
    content: `<p>Pas besoin de tout refaire pour donner un nouveau souffle à une pièce. Quelques objets bien choisis suffisent souvent à changer complètement son atmosphère.</p>
<h2>Les vases et céramiques</h2>
<p>Regroupés par trois, de hauteurs différentes, ils animent une console ou une étagère. Les finitions mates et les teintes terre s'accordent avec la plupart des intérieurs.</p>
<h2>Le miroir</h2>
<p>Un miroir rond ou en arche agrandit visuellement l'espace et reflète la lumière naturelle. Placé face à une fenêtre, il illumine toute la pièce.</p>
<h2>La lumière d'ambiance</h2>
<p>Multipliez les sources : une suspension pour la lumière générale, une lampe pour la lecture, des bougies pour l'ambiance du soir.</p>
<h2>Le textile</h2>
<p>Plaids, coussins et tapis apportent de la douceur et permettent de faire évoluer la décoration au fil des saisons.</p>`,
  }),
  article({
    id: "art-arrondis",
    slug: "tendance-formes-arrondies-decoration",
    title: "Tendance : le retour des formes arrondies",
    categoryId: "cat-art-tendances",
    publishedAt: "2026-10-02T09:00:00.000Z",
    coverImage: img("interieur/salon-miroir-arche"),
    excerpt: "Arches, canapés galbés, miroirs ronds : pourquoi les courbes adoucissent nos intérieurs.",
    content: `<p>Depuis quelques saisons, les lignes droites cèdent du terrain aux courbes. Arches, canapés galbés, tables ovales et miroirs ronds s'invitent dans les intérieurs comme dans les espaces commerciaux.</p>
<h2>Pourquoi les courbes séduisent</h2>
<p>Les formes arrondies évoquent la douceur et le confort. Elles fluidifient la circulation et apportent une dimension plus organique à l'espace.</p>
<h2>Comment les adopter</h2>
<ul><li>Un miroir en arche au-dessus d'une console.</li><li>Un canapé ou un fauteuil aux lignes enveloppantes.</li><li>Des vases et luminaires sphériques.</li><li>Une niche ou une ouverture cintrée pour les projets de rénovation.</li></ul>
<h2>Trouver l'équilibre</h2>
<p>Associez les courbes à quelques lignes franches — une étagère, un cadre, un luminaire géométrique — pour conserver une composition structurée.</p>`,
  }),
  article({
    id: "art-preparer",
    slug: "preparer-projet-amenagement",
    title: "Préparer son projet d'aménagement : les bonnes questions",
    categoryId: "cat-art-guides",
    publishedAt: "2026-09-18T09:00:00.000Z",
    coverImage: img("atelier/plans-architecte"),
    excerpt: "Usages, budget, délais, style : la check-list à préparer avant de demander un devis.",
    content: `<p>Un projet bien préparé est un projet qui se déroule sereinement. Avant de demander un devis, prenez le temps de clarifier quelques points : vous gagnerez en précision et en temps.</p>
<h2>1. Quels sont vos usages ?</h2>
<p>Qui utilise l'espace, à quels moments, pour quelles activités ? Pour un commerce : quel parcours client, quels produits mettre en avant ?</p>
<h2>2. Quel budget envisagez-vous ?</h2>
<p>Une fourchette, même approximative, permet de proposer des solutions réalistes et de hiérarchiser les priorités.</p>
<h2>3. Quel délai ?</h2>
<p>Une ouverture de boutique, un événement, un emménagement : indiquez vos échéances dès le départ.</p>
<h2>4. Quelles inspirations ?</h2>
<p>Rassemblez quelques images d'ambiances qui vous plaisent — et celles qui ne vous plaisent pas. C'est souvent le moyen le plus rapide de se comprendre.</p>
<h2>5. Quelles contraintes ?</h2>
<ul><li>Dimensions et photos de l'espace.</li><li>Éléments à conserver.</li><li>Contraintes techniques ou réglementaires connues.</li></ul>
<p>Avec ces éléments, votre demande de devis sera plus précise et la réponse plus pertinente.</p>`,
  }),
  article({
    id: "art-lumiere",
    slug: "lumiere-decoration-eclairer-chaque-espace",
    title: "Lumière et décoration : bien éclairer chaque espace",
    categoryId: "cat-art-conseils",
    publishedAt: "2026-09-04T09:00:00.000Z",
    coverImage: img("objets/suspensions-laiton"),
    excerpt: "Éclairage général, fonctionnel et d'ambiance : composer la lumière comme un élément de décoration.",
    content: `<p>La lumière est l'élément de décoration le plus sous-estimé. Elle modifie la perception des couleurs, des volumes et de l'atmosphère d'une pièce.</p>
<h2>Les trois niveaux d'éclairage</h2>
<ul><li><strong>Général</strong> : plafonniers ou suspensions qui éclairent l'ensemble.</li><li><strong>Fonctionnel</strong> : lampes de lecture, éclairage de plan de travail.</li><li><strong>D'ambiance</strong> : lampes basses, appliques, bougies.</li></ul>
<h2>Choisir la bonne température</h2>
<p>Une lumière chaude (2700 à 3000 K) convient aux espaces de vie. Une lumière plus neutre est adaptée aux zones de travail.</p>
<h2>Dans un commerce</h2>
<p>L'éclairage guide le regard vers les produits et prolonge l'identité de l'enseigne à l'intérieur du lieu.</p>`,
  }),
  article({
    id: "art-brouillon",
    slug: "entretenir-objets-ceramique",
    title: "Entretenir ses objets en céramique",
    categoryId: "cat-art-guides",
    status: "draft",
    publishedAt: null,
    coverImage: img("objets/poterie"),
    excerpt: "Brouillon d'article : conseils d'entretien des vases et pièces en céramique.",
    content: "<p>Article en cours de rédaction.</p>",
  }),
];

export function createSeedDatabase(): Database {
  return structuredClone({
    settings: seedSettings,
    categories: seedCategories,
    services: seedServices,
    projects: seedProjects,
    articles: seedArticles,
    products: seedProducts,
    inquiries: [],
  });
}
