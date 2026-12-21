import type { Metadata } from "next";
import { PRIVACY_POLICY_HTML } from "@/lib/static-pages";
export const metadata: Metadata = {
  title: "Privacy Policy | AISA",
  robots: { index: false, follow: true },
};
export default function Page() {
  return <main id="main" dangerouslySetInnerHTML={{ __html: PRIVACY_POLICY_HTML }} />;
}
