"use client";

import { Loader2, Save } from "lucide-react";
import { saveSettings } from "@/lib/actions/admin/settings";
import { socialLabels } from "@/components/brand/SocialIcons";
import type { SiteSettings, SocialLinks } from "@/types";
import { FormMessage, FormSection, TextArea, TextInput, Toggle } from "../form/fields";
import { GalleryField } from "../form/GalleryField";
import { ImageField } from "../form/ImageField";
import { ValuesField } from "../form/ValuesField";
import { useFormAction } from "../form/use-form-action";
import { toast } from "../toast-store";

const SECTIONS = [
  { id: "identite", label: "Identité" },
  { id: "coordonnees", label: "Coordonnées" },
  { id: "reseaux", label: "Réseaux sociaux" },
  { id: "accueil", label: "Page d'accueil" },
  { id: "a-propos", label: "À propos" },
  { id: "legal", label: "Pied de page & légal" },
  { id: "affichage", label: "Affichage" },
];

export function SettingsForm({ settings: s }: { settings: SiteSettings }) {
  const { state, pending, onSubmit, error } = useFormAction(saveSettings, { onSuccess: (st) => toast(st.message) });

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-[200px_minmax(0,1fr)]">
      <nav aria-label="Sections des paramètres" className="hidden lg:block">
        <ul className="sticky top-8 grid gap-0.5 text-sm">
          {SECTIONS.map((sec) => (
            <li key={sec.id}>
              <a href={`#${sec.id}`} className="block rounded-sm px-3 py-2 text-ink/70 hover:bg-white hover:text-espresso">
                {sec.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <form onSubmit={onSubmit} noValidate className="grid gap-6 pb-24">
        {state.message && !state.ok && <FormMessage state={state} />}

        <div id="identite" className="scroll-mt-6">
          <FormSection title="Identité">
            <div className="grid gap-5 sm:grid-cols-2">
              <TextInput name="companyName" label="Nom de l'entreprise" required defaultValue={s.companyName} error={error("companyName")} />
              <TextInput name="tagline" label="Accroche" defaultValue={s.tagline} error={error("tagline")} />
            </div>
            <div className="grid gap-5 sm:grid-cols-2">
              <ImageField
                name="logoUrl"
                label="Logo (fond clair)"
                aspect="aspect-[3/1]"
                defaultValue={s.logoUrl}
                error={error("logoUrl")}
                hint="Optionnel : remplace le logo vectoriel par défaut."
              />
              <ImageField
                name="logoLightUrl"
                label="Logo (fond sombre)"
                aspect="aspect-[3/1]"
                defaultValue={s.logoLightUrl}
                error={error("logoLightUrl")}
                hint="Version claire pour l'en-tête transparent."
              />
            </div>
          </FormSection>
        </div>

        <div id="coordonnees" className="scroll-mt-6">
          <FormSection title="Coordonnées" description="Affichées dans l'en-tête, le pied de page, la page Contact et les données structurées (SEO local).">
            <div className="grid gap-5 sm:grid-cols-2">
              <TextInput name="phone" label="Téléphone principal" required defaultValue={s.phone} error={error("phone")} />
              <TextInput name="phoneSecondary" label="Téléphone secondaire" defaultValue={s.phoneSecondary} error={error("phoneSecondary")} />
              <TextInput name="email" label="E-mail" type="email" required defaultValue={s.email} error={error("email")} wrapperClassName="sm:col-span-2" />
              <TextInput name="address" label="Adresse" defaultValue={s.address} error={error("address")} wrapperClassName="sm:col-span-2" />
              <TextInput name="city" label="Ville" defaultValue={s.city} error={error("city")} />
              <TextInput name="region" label="Gouvernorat" defaultValue={s.region} error={error("region")} />
              <TextInput name="country" label="Pays" defaultValue={s.country} error={error("country")} />
              <TextInput
                name="mapQuery"
                label="Recherche Google Maps"
                defaultValue={s.mapQuery}
                error={error("mapQuery")}
                hint="Adresse ou coordonnées utilisées pour la carte."
              />
            </div>
            <Toggle
              name="addressConfirmed"
              label="Adresse confirmée"
              description="Tant que cette option est désactivée, la mention « adresse en cours de confirmation » est affichée et la rue n'est pas transmise aux moteurs de recherche."
              defaultChecked={s.addressConfirmed}
            />
            <TextArea
              name="openingHours"
              label="Horaires d'ouverture"
              rows={3}
              defaultValue={s.openingHours}
              error={error("openingHours")}
              placeholder={"Lundi – vendredi : 8h – 17h\nSamedi : 8h – 13h"}
              hint="Laisser vide pour ne pas afficher d'horaires."
            />
          </FormSection>
        </div>

        <div id="reseaux" className="scroll-mt-6">
          <FormSection title="Réseaux sociaux" description="Seuls les réseaux renseignés sont affichés sur le site.">
            <div className="grid gap-5 sm:grid-cols-2">
              {(Object.keys(socialLabels) as (keyof SocialLinks)[]).map((k) => (
                <TextInput
                  key={k}
                  name={`social.${k}`}
                  label={socialLabels[k]}
                  type="url"
                  placeholder={k === "whatsapp" ? "https://wa.me/216…" : "https://…"}
                  defaultValue={s.social[k]}
                  error={error(`social.${k}`)}
                />
              ))}
            </div>
          </FormSection>
        </div>

        <div id="accueil" className="scroll-mt-6">
          <FormSection title="Bannière d'accueil">
            <TextInput name="hero.eyebrow" label="Sur-titre" defaultValue={s.hero.eyebrow} error={error("hero.eyebrow")} />
            <div className="grid gap-5 sm:grid-cols-2">
              <TextInput name="hero.title" label="Titre" required defaultValue={s.hero.title} error={error("hero.title")} />
              <TextInput name="hero.titleAccent" label="Mot(s) en italique" defaultValue={s.hero.titleAccent} error={error("hero.titleAccent")} />
            </div>
            <TextArea name="hero.subtitle" label="Texte d'introduction" rows={3} maxLength={400} counter defaultValue={s.hero.subtitle} error={error("hero.subtitle")} />
            <GalleryField name="hero.images" label="Images de fond (diaporama, défilement automatique)" max={6} defaultValue={s.hero.images} error={error("hero.images")} />
          </FormSection>
          <div className="mt-6">
            <FormSection title="« Pourquoi nous choisir »" description="Les engagements affichés sur l'accueil. Ne mentionnez que des éléments vérifiables.">
              <ValuesField name="whyUs" label="Arguments" defaultValue={s.whyUs} />
            </FormSection>
          </div>
        </div>

        <div id="a-propos" className="scroll-mt-6">
          <FormSection title="Page À propos" description="Les sections vides ne sont pas affichées (ou remplacées par une mention « à compléter »).">
            <TextArea name="about.intro" label="Présentation" rows={4} defaultValue={s.about.intro} error={error("about.intro")} />
            <TextArea
              name="about.history"
              label="Historique"
              rows={5}
              defaultValue={s.about.history}
              error={error("about.history")}
              hint="Date de création, parcours, étapes clés… À rédiger avec des informations réelles."
            />
            <div className="grid gap-5 sm:grid-cols-2">
              <TextArea name="about.vision" label="Vision" rows={4} defaultValue={s.about.vision} error={error("about.vision")} />
              <TextArea name="about.mission" label="Mission" rows={4} defaultValue={s.about.mission} error={error("about.mission")} />
            </div>
            <TextArea name="about.expertise" label="Expertise" rows={4} defaultValue={s.about.expertise} error={error("about.expertise")} />
            <ImageField name="about.image" label="Image de présentation" aspect="aspect-[4/3]" defaultValue={s.about.image} error={error("about.image")} />
            <ValuesField name="about.values" label="Valeurs" defaultValue={s.about.values} />
            <GalleryField name="about.gallery" label="Galerie" max={12} defaultValue={s.about.gallery} error={error("about.gallery")} />
          </FormSection>
        </div>

        <div id="legal" className="scroll-mt-6">
          <FormSection title="Pied de page & mentions légales">
            <TextArea name="footerText" label="Texte du pied de page" rows={3} maxLength={400} counter defaultValue={s.footerText} error={error("footerText")} />
            <TextInput name="legalName" label="Raison sociale" defaultValue={s.legalName} error={error("legalName")} />
            <TextArea
              name="legalInfo"
              label="Informations légales"
              rows={4}
              defaultValue={s.legalInfo}
              error={error("legalInfo")}
              placeholder={"Forme juridique : …\nMatricule fiscal : …\nRegistre du commerce : …"}
              hint="Affichées sur la page Mentions légales."
            />
          </FormSection>
        </div>

        <div id="affichage" className="scroll-mt-6">
          <FormSection title="Affichage">
            <Toggle
              name="showDraftNotice"
              label="Afficher la mention « contenu provisoire »"
              description="Signale aux visiteurs que les visuels d'exemple sont des illustrations. À désactiver une fois vos propres contenus en ligne."
              defaultChecked={s.showDraftNotice}
            />
          </FormSection>
        </div>

        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/95 backdrop-blur lg:left-64">
          <div className="mx-auto flex max-w-6xl items-center justify-end gap-3 px-4 py-3 sm:px-8 lg:px-10">
            <button type="submit" disabled={pending} className="btn-sm bg-espresso px-5 py-2.5 text-ivory hover:bg-ink">
              {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} Enregistrer les paramètres
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
