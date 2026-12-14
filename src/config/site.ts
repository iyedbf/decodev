export const siteConfig = {
  name: "Décor et Développement",
  shortName: "Décor & Dév.",
  locale: "fr_TN",
  defaultDescription:
    "Décor et Développement, entreprise tunisienne basée à Ezzahra (Ben Arous) : décoration intérieure, objets décoratifs, enseignes, façades et aménagement d'espaces.",
  keywords: [
    "décoration Tunisie",
    "décoration intérieure Ben Arous",
    "décoration Ezzahra",
    "enseigne lumineuse Tunisie",
    "façade boutique Tunisie",
    "habillage façade",
    "objets décoratifs Tunisie",
    "agencement boutique",
    "panneaux décoratifs",
  ],
  ogImage: "/brand/og-default.jpg",
} as const;

export const mainNav = [
  { label: "Accueil", href: "/" },
  { label: "À propos", href: "/a-propos" },
  { label: "Services", href: "/services" },
  { label: "Réalisations", href: "/realisations" },
  { label: "Collection", href: "/collection" },
  { label: "Actualités", href: "/actualites" },
  { label: "Contact", href: "/contact" },
] as const;

export const legalNav = [
  { label: "Mentions légales", href: "/mentions-legales" },
  { label: "Politique de confidentialité", href: "/politique-confidentialite" },
] as const;

export const requestTypes = [
  "Décoration intérieure",
  "Objets décoratifs",
  "Enseigne & signalétique",
  "Façade & habillage",
  "Panneaux décoratifs ou publicitaires",
  "Agencement d'espace commercial",
  "Autre demande",
] as const;

export const inquiryStatusLabels = {
  new: "Nouveau",
  in_progress: "En cours",
  done: "Traité",
} as const;
