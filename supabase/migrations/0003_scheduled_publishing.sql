-- ==========================================================================
-- AISA CMS — scheduled publishing (migration 0003)
-- A real server-side mechanism (pg_cron), NOT a browser timer.
-- Free on the Supabase free tier.
-- ==========================================================================

create extension if not exists pg_cron;

-- Flip any scheduled post whose time has arrived to 'published'.
create or replace function publish_due_posts() returns void as $$
  update posts
     set status = 'published',
         published_at = coalesce(published_at, scheduled_at, now())
   where status = 'scheduled'
     and scheduled_at is not null
     and scheduled_at <= now();
$$ language sql security definer;

-- Run every minute. (Granularity is independent of any host's cron limits.)
select cron.schedule('publish-due-posts', '* * * * *', 'select publish_due_posts()');

-- OPTIONAL: to purge the static cache the moment a post goes live, add a
-- revalidation webhook. Enable pg_net, then replace the function body with a
-- net.http_post() to  {NEXT_PUBLIC_SITE_URL}/api/revalidate  carrying the
-- CRON_SECRET. Kept out of the default so no secret lives in the DB until you
-- set it. See README, "Scheduled publishing".
