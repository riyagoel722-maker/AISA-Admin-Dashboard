const fs=require("fs"),vm=require("vm");
const B="/home/claude/riyagoel722-maker/aisa-websites/";
const ctx={window:{}};vm.createContext(ctx);vm.runInContext(fs.readFileSync(B+"assets/js/articles.js","utf8"),ctx);
const list=Object.values(ctx.window).find(Array.isArray);
const q=s=>"'"+String(s??"").replace(/'/g,"''")+"'";
let sql="-- Migrate existing AISA articles into the CMS (safe to re-run)\n";
for(const a of list){
  const h=fs.readFileSync(B+"blog/"+a.slug+".html","utf8");
  const s=h.indexOf('<div class="article-body">');const e=h.indexOf('<ul class="tags"',s);
  let body=h.slice(s+26,e).trim().replace(/<\/div>\s*$/,"").trim();
  body=body.replace(/href="\.\.\/blog\/([a-z0-9-]+)\.html"/g,'href="/blog/$1"').replace(/href="([a-z0-9-]+)\.html"/g,'href="/blog/$1"').replace(/href="\.\.\/index\.html"/g,'href="/"');
  sql+=`insert into posts (slug,title,excerpt,body,status,reading_time,published_at)
values (${q(a.slug)},${q(a.title)},${q(a.description)},${q(body)},'published',${a.readingTime||5},${q(a.date)})
on conflict (slug) do update set title=excluded.title,excerpt=excluded.excerpt,body=excluded.body,status='published',reading_time=excluded.reading_time,published_at=excluded.published_at;
insert into post_categories (post_id,category_id)
select p.id,c.id from posts p, categories c where p.slug=${q(a.slug)} and c.slug=${q(a.category)} on conflict do nothing;\n\n`;
}
fs.writeFileSync("supabase/migrations/0003_import_articles.sql",sql);
console.log(list.length,"articles", sql.length,"chars");
