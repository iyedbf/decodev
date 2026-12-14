import { z } from "zod";

const text = (min: number, max: number, label: string) =>
  z
    .string()
    .trim()
    .min(min, min <= 1 ? `${label} est obligatoire.` : `${label} : ${min} caractères minimum.`)
    .max(max, `${label} : ${max} caractères maximum.`);

export const optionalText = (max: number) => z.string().trim().max(max, `${max} caractères maximum.`).default("");

/** Hôtes distants autorisés (doivent correspondre à images.remotePatterns de next.config.ts). */
const REMOTE_IMAGE_HOSTS = [/^images\.unsplash\.com$/, /^images\.pexels\.com$/, /\.supabase\.co$/];

function isAllowedRemote(v: string) {
  try {
    const url = new URL(v);
    return url.protocol === "https:" && REMOTE_IMAGE_HOSTS.some((re) => re.test(url.hostname));
  } catch {
    return false;
  }
}

/** URL d'image acceptée : fichiers du site, médias envoyés ou hôtes https autorisés. */
export const imageUrl = z
  .string()
  .trim()
  .refine((v) => v === "" || /^\/(images|media|brand)\/[\w\-./]+$/.test(v) || isAllowedRemote(v), {
    message: "Image invalide : envoyez un fichier, ou utilisez une URL Unsplash, Pexels ou Supabase.",
  });

export const slugSchema = z
  .string()
  .trim()
  .max(90)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$|^$/, "Le slug ne peut contenir que des minuscules, chiffres et tirets.");

export const inquirySchema = z.object({
  kind: z.enum(["contact", "quote"]),
  fullName: text(2, 120, "Le nom"),
  phone: z
    .string()
    .trim()
    .regex(/^\+?[\d\s.-]{8,20}$/, "Numéro de téléphone invalide (8 chiffres minimum)."),
  email: z.email("Adresse e-mail invalide.").max(160),
  requestType: text(1, 80, "Le type de demande"),
  subject: text(3, 160, "Le sujet"),
  message: text(10, 5000, "La description"),
  consent: z.literal("on", { error: "Merci d'accepter le traitement de vos données." }),
});

export const loginSchema = z.object({
  email: z.email("Adresse e-mail invalide."),
  password: z.string().min(1, "Mot de passe obligatoire."),
});

export const serviceSchema = z.object({
  title: text(2, 140, "Le titre"),
  slug: slugSchema,
  categoryId: z.string().trim().default(""),
  excerpt: text(10, 300, "Le résumé"),
  description: z.string().max(50000).default(""),
  coverImage: imageUrl.refine((v) => v !== "", "Une image principale est requise."),
  gallery: z.array(imageUrl).max(24).default([]),
  features: z.array(z.string().trim().min(1).max(200)).max(30).default([]),
  published: z.boolean(),
  featured: z.boolean(),
  sortOrder: z.coerce.number().int().min(0).max(9999).default(0),
  seoTitle: optionalText(70),
  seoDescription: optionalText(170),
});

export const projectSchema = z.object({
  title: text(2, 140, "Le titre"),
  slug: slugSchema,
  categoryId: z.string().trim().default(""),
  location: optionalText(120),
  year: optionalText(10),
  excerpt: text(10, 300, "Le résumé"),
  description: z.string().max(50000).default(""),
  coverImage: imageUrl.refine((v) => v !== "", "Une image principale est requise."),
  gallery: z.array(imageUrl).max(40).default([]),
  beforeImage: imageUrl.default(""),
  afterImage: imageUrl.default(""),
  isIllustration: z.boolean(),
  published: z.boolean(),
  featured: z.boolean(),
  sortOrder: z.coerce.number().int().min(0).max(9999).default(0),
});

export const articleSchema = z.object({
  title: text(3, 160, "Le titre"),
  slug: slugSchema,
  categoryId: z.string().trim().default(""),
  excerpt: text(10, 320, "L'extrait"),
  content: z.string().max(200000).default(""),
  coverImage: imageUrl.refine((v) => v !== "", "Une image de couverture est requise."),
  author: text(2, 80, "L'auteur"),
  status: z.enum(["draft", "published"]),
  featured: z.boolean(),
  publishedAt: z.string().trim().default(""),
  seoTitle: optionalText(70),
  seoDescription: optionalText(170),
});

export const productSchema = z.object({
  name: text(2, 140, "Le nom"),
  slug: slugSchema,
  categoryId: z.string().trim().default(""),
  excerpt: text(10, 300, "Le résumé"),
  description: z.string().max(50000).default(""),
  images: z.array(imageUrl).min(1, "Ajoutez au moins une image.").max(20),
  materials: optionalText(200),
  dimensions: optionalText(200),
  priceLabel: optionalText(60),
  published: z.boolean(),
  featured: z.boolean(),
  sortOrder: z.coerce.number().int().min(0).max(9999).default(0),
});

export const categorySchema = z.object({
  type: z.enum(["service", "project", "article", "product"]),
  name: text(2, 80, "Le nom"),
  slug: slugSchema,
  description: optionalText(300),
  sortOrder: z.coerce.number().int().min(0).max(9999).default(0),
});

const httpUrl = z
  .string()
  .trim()
  .refine((v) => v === "" || /^https?:\/\/[^\s"'<>]+$/.test(v), "URL invalide (https://…).");

export const settingsSchema = z.object({
  companyName: text(2, 120, "Le nom de l'entreprise"),
  tagline: optionalText(160),
  logoUrl: imageUrl.default(""),
  logoLightUrl: imageUrl.default(""),
  phone: text(8, 30, "Le téléphone"),
  phoneSecondary: optionalText(30),
  email: z.email("Adresse e-mail invalide."),
  address: optionalText(200),
  addressConfirmed: z.boolean(),
  city: optionalText(80),
  region: optionalText(80),
  country: optionalText(80),
  mapQuery: optionalText(200),
  openingHours: optionalText(300),
  social: z.object({
    facebook: httpUrl,
    instagram: httpUrl,
    linkedin: httpUrl,
    tiktok: httpUrl,
    youtube: httpUrl,
    whatsapp: httpUrl,
  }),
  footerText: optionalText(400),
  legalName: optionalText(160),
  legalInfo: optionalText(1000),
  hero: z.object({
    eyebrow: optionalText(80),
    title: text(2, 80, "Le titre principal"),
    titleAccent: optionalText(80),
    subtitle: optionalText(400),
    images: z.array(imageUrl.refine((v) => v !== "", "Image invalide.")).min(1, "Ajoutez au moins une image de fond.").max(6),
  }),
  about: z.object({
    intro: optionalText(1500),
    history: optionalText(4000),
    vision: optionalText(1500),
    mission: optionalText(1500),
    expertise: optionalText(2000),
    image: imageUrl.default(""),
    values: z.array(z.object({ title: z.string().trim().max(80), description: z.string().trim().max(300) })).max(8),
    gallery: z.array(imageUrl).max(12),
  }),
  whyUs: z.array(z.object({ title: z.string().trim().max(80), description: z.string().trim().max(300) })).max(8),
  showDraftNotice: z.boolean(),
});

export function fieldErrors(error: z.ZodError): Record<string, string[]> {
  const flat = z.flattenError(error);
  const out: Record<string, string[]> = {};
  for (const [key, value] of Object.entries(flat.fieldErrors)) {
    if (Array.isArray(value) && value.length) out[key] = value as string[];
  }
  for (const issue of error.issues) {
    const key = issue.path.join(".");
    if (key && !out[key]) out[key] = [issue.message];
  }
  if (flat.formErrors.length) out._form = flat.formErrors;
  return out;
}
