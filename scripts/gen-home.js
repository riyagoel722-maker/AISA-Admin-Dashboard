const fs = require("fs");
const src = fs.readFileSync("/home/claude/riyagoel722-maker/aisa-websites/index.html", "utf8");
const lines = src.split("\n");
let html = lines.slice(112, 429).join("\n");
html = html
  .replace(/href="blog\/index\.html\?category=([a-z-]+)"/g, 'href="/blog?category=$1"')
  .replace(/href="blog\/index\.html"/g, 'href="/blog"')
  .replace(/href="contact\/index\.html"/g, 'href="/contact"')
  .replace(/href="privacy-policy\.html"/g, 'href="/privacy-policy"')
  .replace(/href="terms-and-conditions\.html"/g, 'href="/terms-and-conditions"')
  .replace(/href="disclaimer\.html"/g, 'href="/disclaimer"')
  .replace(/href="cookie-policy\.html"/g, 'href="/cookie-policy"')
  .replace(/href="index\.html(#[a-z-]+)"/g, 'href="$1"');

const placeholder = '<ul class="grid grid--3 cards-grid" data-latest-articles="3"></ul>';
if (!html.includes(placeholder)) { console.error("PLACEHOLDER NOT FOUND"); process.exit(1); }
html = html.replace(placeholder, "__LATEST_CARDS__");

function esc(s){ return s.replace(/\\/g,"\\\\").replace(/`/g,"\\`").replace(/\$\{/g,"\\${"); }
fs.writeFileSync("lib/home-html.ts",
`// AUTO-GENERATED from the existing static index.html.
export const LATEST_CARDS_TOKEN = "__LATEST_CARDS__";
export const HOME_HTML = \`${esc(html)}\`;
`);
console.log("wrote lib/home-html.ts len", html.length);
