import type { Metadata } from "next";
import { TERMS_AND_CONDITIONS_HTML } from "@/lib/static-pages";
export const metadata: Metadata = {
  title: "Terms & Conditions | AISA",
  robots: { index: false, follow: true },
};
export default function Page() {
  return <main id="main" dangerouslySetInnerHTML={{ __html: TERMS_AND_CONDITIONS_HTML }} />;
}
