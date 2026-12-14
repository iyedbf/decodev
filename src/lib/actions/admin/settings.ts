"use server";

import { requireAdmin } from "@/lib/auth/session";
import { getStore } from "@/lib/data/store";
import { bool, json, str } from "@/lib/form-data";
import { fieldErrors, settingsSchema } from "@/lib/validation";
import type { ActionState, Value } from "@/types";
import { fail, invalidate, success } from "../helpers";

export async function saveSettings(_prev: ActionState, fd: FormData): Promise<ActionState> {
  await requireAdmin();
  const values = (key: string) =>
    json<Value[]>(fd, key, []).filter((v) => v && (v.title?.trim() || v.description?.trim()));

  const parsed = settingsSchema.safeParse({
    companyName: str(fd, "companyName"),
    tagline: str(fd, "tagline"),
    logoUrl: str(fd, "logoUrl"),
    logoLightUrl: str(fd, "logoLightUrl"),
    phone: str(fd, "phone"),
    phoneSecondary: str(fd, "phoneSecondary"),
    email: str(fd, "email"),
    address: str(fd, "address"),
    addressConfirmed: bool(fd, "addressConfirmed"),
    city: str(fd, "city"),
    region: str(fd, "region"),
    country: str(fd, "country"),
    mapQuery: str(fd, "mapQuery"),
    openingHours: str(fd, "openingHours"),
    social: {
      facebook: str(fd, "social.facebook"),
      instagram: str(fd, "social.instagram"),
      linkedin: str(fd, "social.linkedin"),
      tiktok: str(fd, "social.tiktok"),
      youtube: str(fd, "social.youtube"),
      whatsapp: str(fd, "social.whatsapp"),
    },
    footerText: str(fd, "footerText"),
    legalName: str(fd, "legalName"),
    legalInfo: str(fd, "legalInfo"),
    hero: {
      eyebrow: str(fd, "hero.eyebrow"),
      title: str(fd, "hero.title"),
      titleAccent: str(fd, "hero.titleAccent"),
      subtitle: str(fd, "hero.subtitle"),
      images: json<string[]>(fd, "hero.images", []),
    },
    about: {
      intro: str(fd, "about.intro"),
      history: str(fd, "about.history"),
      vision: str(fd, "about.vision"),
      mission: str(fd, "about.mission"),
      expertise: str(fd, "about.expertise"),
      image: str(fd, "about.image"),
      values: values("about.values"),
      gallery: json<string[]>(fd, "about.gallery", []),
    },
    whyUs: values("whyUs"),
    showDraftNotice: bool(fd, "showDraftNotice"),
  });
  if (!parsed.success) return fail("Certains champs sont à corriger.", fieldErrors(parsed.error));

  await getStore().saveSettings(parsed.data);
  invalidate("settings");
  return success("Paramètres enregistrés.");
}
