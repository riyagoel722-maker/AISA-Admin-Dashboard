# AISA CMS — admin dashboard

A WordPress-style admin dashboard for **aisolutionsandautomation.com**, built with **Next.js (App Router) + Supabase**. Real backend, real auth, real Row Level Security — not a mockup.

This delivery is **Phase 1 + the admin shell + the first fully-wired module (Posts)**. The other 13 sidebar sections are routed and scaffolded; they're built in later phases (see the Architecture & Implementation Plan doc).

---

## What works right now

- **Secure auth** — email/password login, password reset, sign-out, invite-only (no public registration).
- **Role-based access** — Administrator / Editor / Author / Contributor, enforced by **database RLS**, not just hidden buttons.
- **Dashboard** — live counts (published, drafts, scheduled, pages, media, categories, pending comments) pulled straight from the database. No invented numbers.
- **Posts** — list with status tabs, search, trash/restore; a rich-text editor (headings, bold/italic, lists, quote, code, links); SEO panel with live counters and a search-result preview; draft / publish / **schedule**.
- **Scheduled publishing** — a real server mechanism via Supabase `pg_cron`, not a browser timer.
- **CMS redirects** — true 301/302 served by middleware from the database.

## Scaffolded (routes + data model ready, UI in later phases)

Pages, Media Library, Categories, Tags, Comments, SEO Manager, Appearance, Navigation Menus, Users, Analytics, Integrations, Tools, Settings.

---

## Tech

| Layer | Choice |
| --- | --- |
| Framework | Next.js 15 (App Router, Server Actions) |
| Backend | Supabase (Postgres, Auth, Storage, RLS, pg_cron) |
| Styling | Tailwind CSS v4 + a small design-token system |
| Fonts | Manrope (display) + DM Sans (body) — matches the live site |
| Hosting | Host-agnostic — runs on Cloudflare Pages (free, commercial-OK) or Vercel |

---

## Setup

### 1. Install

```bash
npm install
```

### 2. Create the Supabase project

1. Create a free project at [supabase.com](https://supabase.com).
2. In the SQL editor, run (in order):
   - `supabase/migrations/0001_schema.sql`
   - `supabase/migrations/0002_rls.sql`
   - `supabase/migrations/0003_scheduled_publishing.sql`
   - `supabase/seed.sql`
   - `supabase/migrations/0004_banner_author_scheduling.sql`
   (Or use the Supabase CLI: `supabase db push`.)

### 3. Environment variables

```bash
cp .env.example .env.local
```

Fill in from **Supabase → Project Settings → API**:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY` (server-only — never exposed to the browser)
- `CRON_SECRET` (any long random string)

### 4. Run

```bash
npm run dev
```

Open `http://localhost:3000` → you're sent to `/admin` → sign in.

### 5. Create your first admin

Sign up once through Supabase Auth (or the login screen once invites are built), then in the SQL editor:

```sql
update profiles set role = 'administrator'
 where email = 'you@aisolutionsandautomation.com';
```

---

## Scheduled publishing

`0003_scheduled_publishing.sql` installs a `pg_cron` job that flips `scheduled` posts to `published` at their set time — every minute, server-side, independent of any host's cron limits.

To purge the static cache the instant a post goes live, enable `pg_net` in Supabase and have the job `POST` to `/api/revalidate` with `Authorization: Bearer <CRON_SECRET>`. Left off by default so no secret lives in the database until you set it.

---

## Deploying

The app is host-agnostic. Set the same environment variables in your host's dashboard.

- **Cloudflare Pages** (free, allows commercial use): connect the repo, build with the Next.js adapter (`@cloudflare/next-on-pages`).
- **Vercel**: connect the repo; a business site should be on the Pro plan (Hobby is non-commercial only).

Point `aisolutionsandautomation.com` at the host only at the final cutover — the current static site stays live until then.

---

## Security notes

- The **anon key + RLS** is the public-frontend pattern; the **service-role key** is server-only (`lib/supabase/server.ts` → `createAdminClient`), never shipped to the browser.
- Every table has RLS policies keyed to role and ownership (`supabase/migrations/0002_rls.sql`).
- No secrets are committed — `.env.local` is gitignored; `.env.example` documents the keys with no values.

---

## Project structure

```
app/
  login/            Auth (page + server actions)
  admin/            Protected dashboard
    page.tsx        Dashboard overview
    posts/          Posts: list, new, [id]/edit, actions
    pages|media|categories|tags|comments|seo|
    appearance|menus|users|analytics|integrations|tools|settings/
  api/revalidate/   Cache purge endpoint (used by scheduled publishing)
components/admin/   Sidebar, Topbar, StatCard, PostEditor, SectionStub, nav
lib/
  supabase/         Server + browser clients
  auth/             Session + role guards
  types.ts slug.ts stats.ts
middleware.ts       Auth guard + redirect engine
supabase/           Migrations + seed
```
