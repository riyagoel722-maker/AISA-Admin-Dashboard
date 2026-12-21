export const dynamic = "force-dynamic";
import type { Metadata } from "next";
import { getPublishedPosts, cardHtmlString } from "@/lib/blog";
import { HOME_HTML, LATEST_CARDS_TOKEN } from "@/lib/home-html";

export const metadata: Metadata = {
  title: "AISA – AI Solutions & Automation | Practical AI for Business",
  description:
    "Practical AI insights, automation strategies and emerging technologies to help businesses simplify operations, improve productivity and work smarter.",
  alternates: { canonical: "https://aisolutionsandautomation.com/" },
};

export default async function HomePage() {
  const latest = (await getPublishedPosts()).slice(0, 3);
  const cards = latest.length
    ? `<ul class="grid grid--3 cards-grid">${latest.map(cardHtmlString).join("")}</ul>`
    : `<p class="empty-note" style="margin-top:8px">New articles are on the way.</p>`;
  const html = HOME_HTML.replace(LATEST_CARDS_TOKEN, cards);

  return <main id="main" dangerouslySetInnerHTML={{ __html: html }} />;
}
