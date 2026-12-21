import type { Metadata } from "next";
import { DISCLAIMER_HTML } from "@/lib/static-pages";
export const metadata: Metadata = {
  title: "Disclaimer | AISA",
  robots: { index: false, follow: true },
};
export default function Page() {
  return <main id="main" dangerouslySetInnerHTML={{ __html: DISCLAIMER_HTML }} />;
}
