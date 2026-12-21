import type { Metadata } from "next";
import { CONTACT_HTML } from "@/lib/static-pages";
export const metadata: Metadata = {
  title: "Contact | AISA – AI Solutions & Automation",
  description: "Get in touch with AISA about AI insights, automation and working together.",
  alternates: { canonical: "https://aisolutionsandautomation.com/contact" },
};
export default function ContactPage() {
  return <main id="main" dangerouslySetInnerHTML={{ __html: CONTACT_HTML }} />;
}
