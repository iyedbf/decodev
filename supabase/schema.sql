-- =====================================================================
--  Décor et Développement — schéma Supabase (PostgreSQL)
--  À exécuter une fois dans Supabase > SQL Editor.
--
--  Sécurité : la RLS est activée sans aucune politique publique.
--  Toutes les lectures/écritures passent par le serveur Next.js avec la
--  clé « service_role » (jamais exposée au navigateur). La clé « anon »
--  ne donne donc accès à aucune donnée.
-- =====================================================================

create table if not exists public.categories (
  id          text primary key default gen_random_uuid()::text,
  type        text not null check (type in ('service', 'project', 'article', 'product')),
  name        text not null,
  slug        text not null,
  description text not null default '',
  sort_order  integer not null default 0,
  created_at  timestamptz not null default now(),
  unique (type, slug)
);

create table if not exists public.services (
  id              text primary key default gen_random_uuid()::text,
  slug            text not null unique,
  title           text not null,
  category_id     text references public.categories (id) on delete set null,
  excerpt         text not null default '',
  description     text not null default '',
  cover_image     text not null default '',
  gallery         text[] not null default '{}',
  features        text[] not null default '{}',
  published       boolean not null default false,
  featured        boolean not null default false,
  sort_order      integer not null default 0,
  seo_title       text not null default '',
  seo_description text not null default '',
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create table if not exists public.projects (
  id              text primary key default gen_random_uuid()::text,
  slug            text not null unique,
  title           text not null,
  category_id     text references public.categories (id) on delete set null,
  location        text not null default '',
  year            text not null default '',
  excerpt         text not null default '',
  description     text not null default '',
  cover_image     text not null default '',
  gallery         text[] not null default '{}',
  before_image    text not null default '',
  after_image     text not null default '',
  is_illustration boolean not null default false,
  published       boolean not null default false,
  featured        boolean not null default false,
  sort_order      integer not null default 0,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create table if not exists public.articles (
  id              text primary key default gen_random_uuid()::text,
  slug            text not null unique,
  title           text not null,
  category_id     text references public.categories (id) on delete set null,
  excerpt         text not null default '',
  content         text not null default '',
  cover_image     text not null default '',
  author          text not null default '',
  status          text not null default 'draft' check (status in ('draft', 'published')),
  featured        boolean not null default false,
  published_at    timestamptz,
  seo_title       text not null default '',
  seo_description text not null default '',
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

create table if not exists public.products (
  id          text primary key default gen_random_uuid()::text,
  slug        text not null unique,
  name        text not null,
  category_id text references public.categories (id) on delete set null,
  excerpt     text not null default '',
  description text not null default '',
  images      text[] not null default '{}',
  materials   text not null default '',
  dimensions  text not null default '',
  price_label text not null default '',
  published   boolean not null default false,
  featured    boolean not null default false,
  sort_order  integer not null default 0,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

create table if not exists public.inquiries (
  id            text primary key default gen_random_uuid()::text,
  kind          text not null default 'contact' check (kind in ('contact', 'quote')),
  full_name     text not null,
  phone         text not null,
  email         text not null,
  request_type  text not null default '',
  subject       text not null default '',
  message       text not null default '',
  status        text not null default 'new' check (status in ('new', 'in_progress', 'done')),
  internal_note text not null default '',
  source        text not null default 'site',
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create table if not exists public.site_settings (
  id         integer primary key default 1 check (id = 1),
  data       jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- Index utiles aux listes publiques
create index if not exists services_published_idx on public.services (published, sort_order);
create index if not exists projects_published_idx on public.projects (published, sort_order);
create index if not exists products_published_idx on public.products (published, sort_order);
create index if not exists articles_status_idx    on public.articles (status, published_at desc);
create index if not exists inquiries_status_idx   on public.inquiries (status, created_at desc);

-- Row Level Security : activée partout, aucune politique pour anon/authenticated.
alter table public.categories    enable row level security;
alter table public.services      enable row level security;
alter table public.projects      enable row level security;
alter table public.articles      enable row level security;
alter table public.products      enable row level security;
alter table public.inquiries     enable row level security;
alter table public.site_settings enable row level security;

-- Stockage des images : bucket public en lecture, écriture réservée au serveur (service_role).
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media', 'media', true, 8388608, array['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif'])
on conflict (id) do update
  set public = excluded.public,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;
