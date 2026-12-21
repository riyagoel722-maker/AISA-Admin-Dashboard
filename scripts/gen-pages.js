const fs = require("fs");
const BASE = "/home/claude/riyagoel722-maker/aisa-websites/";
const pages = [
  { file: "contact/index.html", main: [98,188] },
  { file: "privacy-policy.html", main: [79,110] },
  { file: "terms-and-conditions.html", main: [79,110] },
  { file: "disclaimer.html", main: [79,110] },
  { file: "cookie-policy.html", main: [79,110] },
];
function rewrite(html){
  return html
    .replace(/href="\.\.\/blog\/index\.html\?category=([a-z-]+)"/g,'href="/blog?category=$1"')
    .replace(/href="\.\.\/blog\/index\.html"/g,'href="/blog"')
    .replace(/href="\.\.\/contact\/index\.html"/g,'href="/contact"')
    .replace(/href="\.\.\/([a-z-]+)\.html"/g,'href="/$1"')
    .replace(/href="\.\.\/index\.html(#[a-z-]+)?"/g, (m,h)=> 'href="/'+(h||'')+'"')
    .replace(/href="blog\/index\.html\?category=([a-z-]+)"/g,'href="/blog?category=$1"')
    .replace(/href="blog\/index\.html"/g,'href="/blog"')
    .replace(/href="contact\/index\.html"/g,'href="/contact"')
    .replace(/href="([a-z-]+)\.html"/g,'href="/$1"')
    .replace(/href="index\.html(#[a-z-]+)?"/g,(m,h)=> 'href="/'+(h||'')+'"');
}
function esc(s){ return s.replace(/\\/g,"\\\\").replace(/`/g,"\\`").replace(/\$\{/g,"\\${"); }
let out = "// AUTO-GENERATED static-page markup ported from the existing site.\n";
for (const p of pages){
  const lines = fs.readFileSync(BASE+p.file,"utf8").split("\n");
  // inner main: between <main> (main[0]) and </main> (main[1]); exclude both
  const inner = lines.slice(p.main[0], p.main[1]-1).join("\n");
  const key = p.file.replace(/\/index\.html$/,"").replace(/\.html$/,"").replace(/-/g,"_").toUpperCase() || "CONTACT";
  out += `export const ${key}_HTML = \`${esc(rewrite(inner))}\`;\n`;
}
fs.writeFileSync("lib/static-pages.ts", out);
console.log("wrote lib/static-pages.ts");
