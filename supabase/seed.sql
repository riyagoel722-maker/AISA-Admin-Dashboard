-- ==========================================================================
-- AISA CMS — seed data
-- Run after the migrations. Safe to re-run (uses upserts where it matters).
-- ==========================================================================

-- Categories (mirrors the live site) ---------------------------------------
insert into categories (slug, name, description) values
  ('ai-news-trends',       'AI News & Trends',        'Evidence-based coverage of AI releases and industry developments.'),
  ('ai-tools-reviews',     'AI Tools & Reviews',      'Reviews and practical assessments of AI tools for businesses.'),
  ('business-automation',  'Business Automation',     'Ways to automate repetitive tasks and simplify workflows.'),
  ('ai-for-marketing',     'AI for Marketing',        'How marketing teams can use AI responsibly.'),
  ('productivity-workflows','Productivity & Workflows','Practical workflows that save time with AI.'),
  ('ai-guides-tutorials',  'AI Guides & Tutorials',   'Step-by-step guides and plain-English explainers.')
on conflict (slug) do nothing;

-- Navigation menus ----------------------------------------------------------
insert into menus (name, location) values
  ('Header menu', 'header'),
  ('Footer menu', 'footer')
on conflict (location) do nothing;

insert into menu_items (menu_id, label, url, position)
select m.id, v.label, v.url, v.position
from menus m
join (values
  ('Home', '/', 0),
  ('Blog', '/blog', 1),
  ('Contact Us', '/contact', 2)
) as v(label, url, position) on true
where m.location = 'header'
on conflict do nothing;

-- Site settings -------------------------------------------------------------
insert into settings (key, value) values
  ('general', '{"title":"AISA – AI Solutions & Automation","tagline":"Practical AI Insights for Business","admin_email":"","timezone":"Asia/Kolkata","date_format":"YYYY-MM-DD"}'::jsonb),
  ('reading', '{"posts_per_page":9,"homepage":"home","blog_page":"blog"}'::jsonb),
  ('discussion', '{"comments_enabled":true,"require_moderation":true}'::jsonb),
  ('permalinks', '{"post":"/blog/:slug","page":"/:slug","category":"/category/:slug"}'::jsonb),
  ('brand', '{"royal":"#1B3B8F","royal_deep":"#14296A","ocean":"#1F86D1"}'::jsonb)
on conflict (key) do update set value = excluded.value;

-- Storage bucket for the media library --------------------------------------
-- Creates a public bucket named 'media'. Upload/delete are still gated by the
-- storage policies below (staff only).
insert into storage.buckets (id, name, public)
values ('media', 'media', true)
on conflict (id) do nothing;

create policy "public reads media bucket" on storage.objects for select
  using (bucket_id = 'media');
create policy "staff writes media bucket" on storage.objects for insert
  with check (bucket_id = 'media' and is_staff());
create policy "staff updates media bucket" on storage.objects for update
  using (bucket_id = 'media' and is_staff());
create policy "editor deletes media bucket" on storage.objects for delete
  using (bucket_id = 'media' and is_editor_plus());

-- NOTE: create your first administrator by signing up through /login once,
-- then run (replace the email):
--   update profiles set role = 'administrator'
--    where email = 'you@aisolutionsandautomation.com';
