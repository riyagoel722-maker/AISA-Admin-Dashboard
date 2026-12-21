-- ==========================================================================
-- AISA CMS — Row Level Security (migration 0002)
-- Permissions are enforced HERE, in the database, not just in the UI.
-- ==========================================================================

-- Helper: the role of the current user (null for anonymous visitors).
-- security definer + set search_path so they run reliably and bypass RLS
-- when reading profiles (prevents recursion / profile-read failures).
create or replace function auth_role() returns user_role
  language sql stable security definer set search_path = public
as $$ select role from public.profiles where id = auth.uid(); $$;

create or replace function is_staff() returns boolean
  language sql stable security definer set search_path = public
as $$ select auth.uid() is not null
       and exists (select 1 from public.profiles
                   where id = auth.uid() and status = 'active'); $$;

create or replace function is_editor_plus() returns boolean
  language sql stable security definer set search_path = public
as $$ select auth_role() in ('administrator', 'editor'); $$;

create or replace function is_admin() returns boolean
  language sql stable security definer set search_path = public
as $$ select auth_role() = 'administrator'; $$;

-- Enable RLS on every table -------------------------------------------------
alter table profiles        enable row level security;
alter table categories      enable row level security;
alter table tags            enable row level security;
alter table media           enable row level security;
alter table posts           enable row level security;
alter table post_categories enable row level security;
alter table post_tags       enable row level security;
alter table pages           enable row level security;
alter table seo_meta        enable row level security;
alter table redirects       enable row level security;
alter table comments        enable row level security;
alter table menus           enable row level security;
alter table menu_items      enable row level security;
alter table settings        enable row level security;
alter table revisions       enable row level security;
alter table activity_logs   enable row level security;

-- ---- Profiles -------------------------------------------------------------
-- Self-read must NOT call a function (avoids any recursion); staff-read is separate.
create policy "profiles self read" on profiles for select
  using (id = auth.uid());
create policy "profiles staff read" on profiles for select
  using (is_editor_plus());
create policy "admin manages users" on profiles for all
  using (is_admin()) with check (is_admin());
create policy "update own profile" on profiles for update
  using (id = auth.uid()) with check (id = auth.uid());

-- ---- Posts ----------------------------------------------------------------
-- Public can read published posts; staff can read all.
create policy "public reads published posts" on posts for select
  using (status = 'published' or is_staff());
-- Contributor+ can create their own posts.
create policy "staff create posts" on posts for insert
  with check (is_staff() and author_id = auth.uid());
-- Editors/admins edit any; authors/contributors edit only their own.
create policy "edit own or editor edits all" on posts for update
  using (is_editor_plus() or author_id = auth.uid())
  with check (is_editor_plus() or author_id = auth.uid());
-- Only editors/admins delete (move to trash is an update).
create policy "editor deletes posts" on posts for delete
  using (is_editor_plus());

-- ---- Pages ----------------------------------------------------------------
create policy "public reads published pages" on pages for select
  using (status = 'published' or is_staff());
create policy "editor manages pages" on pages for all
  using (is_editor_plus()) with check (is_editor_plus());

-- ---- Taxonomy (public read, editor write) ---------------------------------
create policy "public reads categories" on categories for select using (true);
create policy "editor writes categories" on categories for all
  using (is_editor_plus()) with check (is_editor_plus());
create policy "public reads tags" on tags for select using (true);
create policy "editor writes tags" on tags for all
  using (is_editor_plus()) with check (is_editor_plus());

-- ---- Join tables (follow post permissions) --------------------------------
create policy "read post_categories" on post_categories for select using (true);
create policy "staff writes post_categories" on post_categories for all
  using (is_staff()) with check (is_staff());
create policy "read post_tags" on post_tags for select using (true);
create policy "staff writes post_tags" on post_tags for all
  using (is_staff()) with check (is_staff());

-- ---- Media ----------------------------------------------------------------
create policy "public reads media" on media for select using (true);
create policy "staff writes media" on media for insert with check (is_staff());
create policy "owner or editor updates media" on media for update
  using (is_editor_plus() or uploaded_by = auth.uid());
create policy "editor deletes media" on media for delete using (is_editor_plus());

-- ---- SEO (read public, staff write) ---------------------------------------
create policy "public reads seo" on seo_meta for select using (true);
create policy "staff writes seo" on seo_meta for all
  using (is_staff()) with check (is_staff());

-- ---- Redirects ------------------------------------------------------------
create policy "public reads active redirects" on redirects for select
  using (is_active or is_staff());
create policy "editor writes redirects" on redirects for all
  using (is_editor_plus()) with check (is_editor_plus());

-- ---- Comments -------------------------------------------------------------
-- Public can read approved comments and submit new ones (pending).
create policy "public reads approved comments" on comments for select
  using (status = 'approved' or is_staff());
create policy "anyone submits a comment" on comments for insert
  with check (status = 'pending');
create policy "staff moderates comments" on comments for update
  using (is_staff()) with check (is_staff());
create policy "editor deletes comments" on comments for delete
  using (is_editor_plus());

-- ---- Menus / settings (public read, admin/editor write) -------------------
create policy "public reads menus" on menus for select using (true);
create policy "editor writes menus" on menus for all
  using (is_editor_plus()) with check (is_editor_plus());
create policy "public reads menu_items" on menu_items for select using (true);
create policy "editor writes menu_items" on menu_items for all
  using (is_editor_plus()) with check (is_editor_plus());
create policy "public reads settings" on settings for select using (true);
create policy "admin writes settings" on settings for all
  using (is_admin()) with check (is_admin());

-- ---- Revisions / activity (staff read, system write) ----------------------
create policy "staff reads revisions" on revisions for select using (is_staff());
create policy "staff writes revisions" on revisions for insert with check (is_staff());
create policy "staff reads activity" on activity_logs for select using (is_staff());
create policy "staff writes activity" on activity_logs for insert with check (is_staff());

-- ==========================================================================
-- Grant table access to the Supabase API roles. RLS still governs ROW access;
-- these grants let the roles reach the tables at all. Without them, every query
-- from the app fails with "permission denied for table ...".
-- ==========================================================================
grant usage on schema public to anon, authenticated, service_role;
grant all on all tables in schema public to anon, authenticated, service_role;
grant all on all sequences in schema public to anon, authenticated, service_role;
grant all on all functions in schema public to anon, authenticated, service_role;
alter default privileges in schema public grant all on tables to anon, authenticated, service_role;
alter default privileges in schema public grant all on sequences to anon, authenticated, service_role;
alter default privileges in schema public grant all on functions to anon, authenticated, service_role;
