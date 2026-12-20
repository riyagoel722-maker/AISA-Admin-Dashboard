-- ==========================================================================
-- AISA CMS — schema (migration 0001)
-- Run in the Supabase SQL editor, or `supabase db push` with the CLI.
-- ==========================================================================

create extension if not exists "pgcrypto";

-- ---- Enums ----------------------------------------------------------------
create type user_role    as enum ('administrator', 'editor', 'author', 'contributor');
create type user_status  as enum ('active', 'invited', 'suspended');
create type content_status as enum ('draft', 'published', 'scheduled', 'pending', 'trash');
create type comment_status as enum ('pending', 'approved', 'spam', 'trash');
create type redirect_type as enum ('301', '302');

-- ---- Users (extends auth.users) -------------------------------------------
create table profiles (
  id          uuid primary key references auth.users on delete cascade,
  full_name   text,
  email       text,
  role        user_role   not null default 'contributor',
  status      user_status not null default 'active',
  avatar_url  text,
  created_at  timestamptz not null default now()
);

-- ---- Taxonomy -------------------------------------------------------------
create table categories (
  id          uuid primary key default gen_random_uuid(),
  slug        text unique not null,
  name        text not null,
  description text,
  parent_id   uuid references categories on delete set null,
  created_at  timestamptz not null default now()
);

create table tags (
  id          uuid primary key default gen_random_uuid(),
  slug        text unique not null,
  name        text not null,
  description text,
  created_at  timestamptz not null default now()
);

-- ---- Media ----------------------------------------------------------------
create table media (
  id           uuid primary key default gen_random_uuid(),
  storage_path text not null,
  mime_type    text,
  file_size    bigint,
  width        int,
  height       int,
  title        text,
  alt_text     text,
  caption      text,
  uploaded_by  uuid references profiles on delete set null,
  created_at   timestamptz not null default now()
);

-- ---- Posts ----------------------------------------------------------------
create table posts (
  id                uuid primary key default gen_random_uuid(),
  slug              text unique not null,
  title             text not null,
  excerpt           text,
  body              text,                      -- HTML from the rich-text editor
  status            content_status not null default 'draft',
  author_id         uuid references profiles on delete set null,
  featured_image_id uuid references media on delete set null,
  reading_time      int,
  published_at      timestamptz,
  scheduled_at      timestamptz,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

create table post_categories (
  post_id     uuid references posts on delete cascade,
  category_id uuid references categories on delete cascade,
  primary key (post_id, category_id)
);

create table post_tags (
  post_id uuid references posts on delete cascade,
  tag_id  uuid references tags on delete cascade,
  primary key (post_id, tag_id)
);

-- ---- Pages ----------------------------------------------------------------
create table pages (
  id                uuid primary key default gen_random_uuid(),
  slug              text unique not null,
  title             text not null,
  body              text,
  template          text default 'default',
  status            content_status not null default 'draft',
  featured_image_id uuid references media on delete set null,
  published_at      timestamptz,
  created_at        timestamptz not null default now(),
  updated_at        timestamptz not null default now()
);

-- ---- SEO metadata (one row per post/page) ---------------------------------
create table seo_meta (
  id              uuid primary key default gen_random_uuid(),
  target_type     text not null check (target_type in ('post', 'page')),
  target_id       uuid not null,
  seo_title       text,
  meta_description text,
  focus_keyword   text,
  secondary_keywords text,
  canonical_url   text,
  robots_index    boolean not null default true,
  robots_follow   boolean not null default true,
  og_title        text,
  og_description  text,
  og_image_id     uuid references media on delete set null,
  twitter_title   text,
  twitter_description text,
  schema_json     jsonb,                       -- manual JSON-LD override
  unique (target_type, target_id)
);

-- ---- Redirects ------------------------------------------------------------
create table redirects (
  id              uuid primary key default gen_random_uuid(),
  source_path     text unique not null,        -- e.g. /old-url
  destination_url text not null,
  type            redirect_type not null default '301',
  is_active       boolean not null default true,
  created_at      timestamptz not null default now()
);

-- ---- Comments -------------------------------------------------------------
create table comments (
  id           uuid primary key default gen_random_uuid(),
  post_id      uuid references posts on delete cascade,
  parent_id    uuid references comments on delete cascade,
  author_name  text not null,
  author_email text not null,
  body         text not null,
  status       comment_status not null default 'pending',
  ip_hash      text,
  created_at   timestamptz not null default now()
);

-- ---- Navigation menus -----------------------------------------------------
create table menus (
  id       uuid primary key default gen_random_uuid(),
  name     text not null,
  location text unique not null                 -- 'header' | 'footer'
);

create table menu_items (
  id        uuid primary key default gen_random_uuid(),
  menu_id   uuid references menus on delete cascade,
  parent_id uuid references menu_items on delete cascade,
  label     text not null,
  url       text not null,
  position  int not null default 0
);

-- ---- Settings (key/value) -------------------------------------------------
create table settings (
  key   text primary key,
  value jsonb
);

-- ---- Revisions ------------------------------------------------------------
create table revisions (
  id           uuid primary key default gen_random_uuid(),
  target_type  text not null check (target_type in ('post', 'page')),
  target_id    uuid not null,
  title        text,
  body         text,
  created_by   uuid references profiles on delete set null,
  created_at   timestamptz not null default now()
);

-- ---- Activity log ---------------------------------------------------------
create table activity_logs (
  id          uuid primary key default gen_random_uuid(),
  actor_id    uuid references profiles on delete set null,
  action      text not null,
  target_type text,
  target_id   uuid,
  meta        jsonb,
  created_at  timestamptz not null default now()
);

-- ---- Indexes --------------------------------------------------------------
create index on posts (status, published_at desc);
create index on posts (author_id);
create index on pages (status);
create index on comments (post_id, status);
create index on comments (status);
create index on revisions (target_type, target_id);
create index on activity_logs (created_at desc);
create index on redirects (is_active);

-- ---- updated_at trigger ---------------------------------------------------
create or replace function set_updated_at() returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger posts_updated_at before update on posts
  for each row execute function set_updated_at();
create trigger pages_updated_at before update on pages
  for each row execute function set_updated_at();

-- ---- Auto-create a profile when a user signs up ---------------------------
create or replace function handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, email, full_name, role, status)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data->>'full_name', ''),
    coalesce((new.raw_user_meta_data->>'role')::user_role, 'contributor'),
    'active'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();
