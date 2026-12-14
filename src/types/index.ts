export type CategoryType = "service" | "project" | "article" | "product";

export interface Category {
  id: string;
  type: CategoryType;
  name: string;
  slug: string;
  description: string;
  sortOrder: number;
  createdAt: string;
}

export interface Service {
  id: string;
  slug: string;
  title: string;
  categoryId: string | null;
  excerpt: string;
  description: string;
  coverImage: string;
  gallery: string[];
  features: string[];
  published: boolean;
  featured: boolean;
  sortOrder: number;
  seoTitle: string;
  seoDescription: string;
  createdAt: string;
  updatedAt: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  categoryId: string | null;
  location: string;
  year: string;
  excerpt: string;
  description: string;
  coverImage: string;
  gallery: string[];
  beforeImage: string;
  afterImage: string;
  /** Visuel d'illustration non issu d'une réalisation de l'entreprise. */
  isIllustration: boolean;
  published: boolean;
  featured: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  categoryId: string | null;
  excerpt: string;
  content: string;
  coverImage: string;
  author: string;
  status: "draft" | "published";
  featured: boolean;
  publishedAt: string | null;
  seoTitle: string;
  seoDescription: string;
  createdAt: string;
  updatedAt: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  categoryId: string | null;
  excerpt: string;
  description: string;
  images: string[];
  materials: string;
  dimensions: string;
  /** Prix libre (ex. « Sur demande ») — aucun prix n'est inventé. */
  priceLabel: string;
  published: boolean;
  featured: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export type InquiryStatus = "new" | "in_progress" | "done";
export type InquiryKind = "contact" | "quote";

export interface Inquiry {
  id: string;
  kind: InquiryKind;
  fullName: string;
  phone: string;
  email: string;
  requestType: string;
  subject: string;
  message: string;
  status: InquiryStatus;
  internalNote: string;
  source: string;
  createdAt: string;
  updatedAt: string;
}

export interface SocialLinks {
  facebook: string;
  instagram: string;
  linkedin: string;
  tiktok: string;
  youtube: string;
  whatsapp: string;
}

export interface Value {
  title: string;
  description: string;
}

export interface SiteSettings {
  companyName: string;
  tagline: string;
  logoUrl: string;
  logoLightUrl: string;
  phone: string;
  phoneSecondary: string;
  email: string;
  address: string;
  addressConfirmed: boolean;
  city: string;
  region: string;
  country: string;
  mapQuery: string;
  openingHours: string;
  social: SocialLinks;
  footerText: string;
  legalName: string;
  legalInfo: string;
  hero: {
    eyebrow: string;
    title: string;
    titleAccent: string;
    subtitle: string;
    /** Diaporama de fond de la bannière d'accueil (défilement automatique). */
    images: string[];
  };
  about: {
    intro: string;
    history: string;
    vision: string;
    mission: string;
    expertise: string;
    image: string;
    values: Value[];
    gallery: string[];
  };
  whyUs: Value[];
  /** Mention affichée tant que le contenu n'est pas validé par l'entreprise. */
  showDraftNotice: boolean;
}

export interface Database {
  settings: SiteSettings;
  categories: Category[];
  services: Service[];
  projects: Project[];
  articles: Article[];
  products: Product[];
  inquiries: Inquiry[];
}

export type CollectionName = Exclude<keyof Database, "settings">;
export type EntityOf<C extends CollectionName> = Database[C][number];

export interface DashboardStats {
  articles: number;
  publishedArticles: number;
  services: number;
  projects: number;
  products: number;
  inquiries: number;
  newInquiries: number;
}

export type ActionState = {
  ok: boolean;
  message: string;
  errors?: Record<string, string[] | undefined>;
  redirectTo?: string;
};
