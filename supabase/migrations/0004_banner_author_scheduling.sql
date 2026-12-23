-- ==========================================================================
-- AISA CMS — featured banner, author name, scheduled publishing (0004)
--
-- Paste the whole file into Supabase > SQL Editor and press Run.
-- Safe to run more than once. Works with both the old and new dashboard code,
-- so run it BEFORE deploying the code that uses it.
--
-- Any scheduled post whose time has already passed goes live within a minute.
-- ==========================================================================

-- ---- Author name shown on the article ------------------------------------
-- Separate from author_id (the login that owns the post, used by RLS). Empty
-- means "AISA Editorial Team".
alter table public.posts add column if not exists author_name text;

-- ---- Image storage for the banners ---------------------------------------
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do update set public = true;

drop policy if exists "public reads media bucket" on storage.objects;
create policy "public reads media bucket" on storage.objects for select
  using (bucket_id = 'media');
drop policy if exists "staff writes media bucket" on storage.objects;
create policy "staff writes media bucket" on storage.objects for insert
  with check (bucket_id = 'media' and public.is_staff());

-- ---- Publish scheduled posts on time -------------------------------------
create extension if not exists pg_cron;

create or replace function public.publish_due_posts() returns void
language sql security definer set search_path = public
as $$
  update posts
     set status = 'published',
         published_at = scheduled_at
   where status = 'scheduled'
     and scheduled_at <= now();
$$;
-- Only the timer needs it.
revoke execute on function public.publish_due_posts() from public, anon, authenticated;

-- Every minute. Scheduling under the same name replaces the earlier job.
select cron.schedule('publish-due-posts', '* * * * *', 'select public.publish_due_posts()');

-- Let the API see the new column straight away.
notify pgrst, 'reload schema';

-- ---- Result: every line should say OK -------------------------------------
select 'Author name' as feature,
       case when exists (select 1 from information_schema.columns
                          where table_schema = 'public' and table_name = 'posts' and column_name = 'author_name')
            then 'OK' else 'MISSING' end as result
union all
select 'Banner storage',
       case when exists (select 1 from storage.buckets where id = 'media' and public) then 'OK' else 'MISSING' end
union all
select 'Automatic publishing',
       case when exists (select 1 from cron.job where jobname = 'publish-due-posts' and active) then 'OK' else 'MISSING' end;
