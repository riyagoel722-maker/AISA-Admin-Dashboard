import type { Metadata } from "next";
import { COOKIE_POLICY_HTML } from "@/lib/static-pages";
export const metadata: Metadata = {
  title: "Cookie Policy | AISA",
  robots: { index: false, follow: true },
};
export default function Page() {
  return <main id="main" dangerouslySetInnerHTML={{ __html: COOKIE_POLICY_HTML }} />;
}
