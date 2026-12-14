# Décor et Développement — site vitrine & administration

Site officiel de **Décor et Développement** (Ezzahra, Ben Arous — Tunisie) : décoration intérieure, objets décoratifs, enseignes, façades et panneaux.
Site public multi-pages + espace d'administration sécurisé pour gérer tous les contenus sans toucher au code.

| | |
|---|---|
| Framework | Next.js 16 (App Router, Cache Components) · React 19 · TypeScript |
| Interface | Tailwind CSS 4 · Framer Motion · Lucide · TipTap (éditeur riche) |
| Données | Supabase (PostgreSQL, Auth, Storage) **ou** stockage local JSON (sans configuration) |
| Validation / sécurité | Zod · sanitize-html · sessions signées HMAC · anti-spam (pot de miel, délai, limitation par IP) |

---

## 1. Démarrage rapide (aucune configuration)

```bash
npm install
npm run dev
```

- Site : <http://localhost:3000>
- Administration : <http://localhost:3000/admin>
  En développement, si aucun compte n'est configuré, des identifiants temporaires sont affichés sur la page de connexion :
  `admin@decor-dev.tn` / `admin1234` (désactivés automatiquement en production).

Sans Supabase, les données sont enregistrées dans `data/db.json` (créé automatiquement à partir de `src/data/seed.ts`) et les images envoyées dans `data/uploads/`. Supprimer `data/db.json` réinitialise le contenu de démonstration.

## 2. Pages

**Site public** — Accueil · À propos · Services (+ fiche par service) · Réalisations (filtres, avant/après, navigation entre projets) · Collection d'objets décoratifs (+ fiche produit) · Actualités (recherche, catégories, pagination, partage) · Contact & devis (formulaire, carte) · Mentions légales · Confidentialité · 404.

**Administration** (`/admin`) — Tableau de bord (statistiques, dernières demandes, contenus à finaliser) · Demandes (statuts *Nouveau / En cours / Traité*, note interne, réponse e-mail/téléphone/WhatsApp) · Services · Réalisations · Collection · Articles (brouillon/publication, éditeur riche, date de publication) · Catégories · Paramètres (logo, coordonnées, réseaux sociaux, textes d'accueil et « À propos », mentions légales, mention de contenu provisoire).

## 3. Contenus provisoires — à valider par l'entreprise

Conformément au cahier des charges, **aucune donnée n'a été inventée** (années d'expérience, chiffres, clients, certifications…). Les éléments suivants sont des contenus de départ, modifiables depuis l'administration :

- **Réalisations** : les 10 projets sont des *visuels d'illustration* (badge « Illustration » + mention sur la fiche). Remplacez-les par vos projets réels, puis décochez « Visuel d'illustration ».
- **Collection** : les objets et photos sont des exemples ; aucun prix n'est affiché (« Prix sur demande »).
- **Services** : liste à confirmer (notamment enseignes, façades, panneaux) — dépubliez ceux qui ne sont pas proposés.
- **Adresse** : « 19 rue du Glycine, Ezzahra » est marquée *en cours de confirmation* (une ancienne mention indique « 11 rue de Beyrouth, zone industrielle d'Ezzahra »). Cochez « Adresse confirmée » dans *Paramètres* une fois vérifiée : la rue sera alors transmise aux moteurs de recherche.
- **À propos** : historique, vision, mission et valeurs à relire/compléter.
- **Réseaux sociaux, horaires, mentions légales** (matricule fiscal, RC, hébergeur) : à renseigner.
- Une fois les contenus validés, désactivez *Paramètres → Affichage → mention « contenu provisoire »*.

Le tableau de bord liste automatiquement ce qui reste à finaliser.

**Crédits images** : photos d'illustration issues d'[Unsplash](https://unsplash.com/license) et de [Pexels](https://www.pexels.com/license/) (licences gratuites, usage commercial autorisé). Logo fourni par l'entreprise (`assets/brand/logo-source.jpg`), décliné automatiquement par `npm run brand`.

## 4. Configuration Supabase (production)

1. Créer un projet sur <https://supabase.com>.
2. *SQL Editor* → exécuter `supabase/schema.sql` (tables, index, RLS, bucket `media`).
3. *Authentication → Users* → créer le(s) compte(s) administrateur (e-mail + mot de passe).
4. Copier `.env.example` en `.env.local` et renseigner :
   - `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` (*Project Settings → API*) ;
   - `ADMIN_ALLOWED_EMAILS` (recommandé : liste des e-mails autorisés) ;
   - `SESSION_SECRET` (32 caractères minimum) et `NEXT_PUBLIC_SITE_URL`.
5. Importer le contenu de départ :
   ```bash
   npm run seed:supabase              # tout le contenu de démonstration
   npm run seed:supabase -- --minimal # paramètres, catégories et services uniquement
   ```
   Les lignes existantes ne sont jamais écrasées.

**Modèle de sécurité** : la RLS est activée sur toutes les tables, sans politique publique. Le navigateur ne parle jamais directement à la base : toutes les lectures/écritures passent par le serveur Next.js avec la clé `service_role`, qui n'est jamais exposée (pas de préfixe `NEXT_PUBLIC_`). La clé `anon` sert uniquement à vérifier les identifiants de connexion.

Sans Supabase Auth, un compte unique peut être défini avec `ADMIN_EMAIL` / `ADMIN_PASSWORD`.

## 5. Déploiement

Recommandé : **Vercel** (ou tout hébergeur Node.js 20+).

1. Importer le dépôt, renseigner les variables d'environnement de `.env.example`. L'intégration **Supabase** du Marketplace Vercel crée la base et injecte automatiquement les clés.
2. Le build Vercel (`vercel.json`) applique d'abord `supabase/schema.sql` via `POSTGRES_URL_NON_POOLING` (`scripts/migrate.mjs`, idempotent), puis lance `next build`.
3. Ajouter le domaine, puis mettre à jour `NEXT_PUBLIC_SITE_URL`.

Déploiement actuel : <https://decodev.vercel.app> (projet Vercel `decodev`, déployé à chaque push sur `main`).
4. Déclarer `https://votre-domaine.tn/sitemap.xml` dans Google Search Console et créer/compléter la fiche **Google Business Profile** (SEO local).

> **Important :** sur un hébergement *serverless* (Vercel, Netlify…), le disque n'est pas persistant : **Supabase est obligatoire en production**. Le stockage local JSON ne convient qu'au développement ou à un serveur Node classique avec disque persistant (`npm run build && npm start`, dossier `data/` sauvegardé).

## 6. Sécurité

- `/admin/*` et `/api/admin/*` protégés par le proxy (`src/proxy.ts`) **et** revérifiés dans chaque Server Action (`requireAdmin`).
- Session : cookie `httpOnly`, `sameSite=lax`, `secure` en production, signé HMAC-SHA256, durée 8 h. Pour révoquer toutes les sessions, changer `SESSION_SECRET`.
- Connexion limitée à 8 tentatives / 15 min par IP ; formulaire de contact : pot de miel, délai minimal de saisie, 5 envois / heure par IP.
- Envoi d'images : vérification de la signature binaire (JPG, PNG, WebP, AVIF, GIF), 8 Mo max.
- Contenu riche nettoyé côté serveur (sanitize-html) ; en-têtes de sécurité (`X-Frame-Options`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`).
- Les limitations de débit sont en mémoire : sur plusieurs instances, prévoir un stockage partagé (ex. Upstash Redis) si nécessaire.

## 7. SEO

Métadonnées et Open Graph par page, URLs propres en français, `sitemap.xml` et `robots.txt` dynamiques, manifeste, données structurées Schema.org (`HomeAndConstructionBusiness`, `Service`, `Product`, `BlogPosting`, `CreativeWork`, `BreadcrumbList`), images optimisées (AVIF/WebP), contenus orientés recherche locale (Ezzahra, Ben Arous, Grand Tunis).

## 8. Structure

```
src/
  app/
    (site)/            pages publiques (accueil, services, réalisations, collection, actualités, contact…)
    admin/             connexion + espace d'administration ((panel)/…)
    api/admin/upload/  envoi d'images (authentifié)
    media/[...path]/   diffusion des images en stockage local
    sitemap.ts, robots.ts, manifest.ts
  components/          brand, layout, ui, cards, sections, home, portfolio, collection, blog, contact, admin
  config/site.ts       navigation, types de demandes, libellés
  data/seed.ts         contenu de départ
  lib/
    actions/           Server Actions (contact, auth, admin/*)
    auth/              sessions signées, vérification des identifiants
    data/              requêtes publiques mises en cache, lectures admin, magasins (local / Supabase)
    validation.ts      schémas Zod
  proxy.ts             protection des routes d'administration
supabase/schema.sql    schéma de base de données
scripts/               génération du logo, import Supabase
```

## 9. Scripts

| Commande | Rôle |
|---|---|
| `npm run dev` | Serveur de développement |
| `npm run build` / `npm start` | Build et serveur de production |
| `npm run lint` | ESLint |
| `npm run typecheck` | Génération des types de routes + TypeScript |
| `npm run seed:supabase` | Import du contenu de départ dans Supabase |
| `npm run db:migrate` | Applique `supabase/schema.sql` sur la base Supabase |
| `npm run brand` | Régénère le logo, les icônes et l'image Open Graph |
