import type { Metadata } from "next";
// NOTE: globals.css (the WordPress-style admin design) is imported only in the
// admin and login layouts so it never affects the public site, which uses its
// own stylesheet (public/assets/css/style.css).

export const metadata: Metadata = {
  title: "AISA",
  description: "AI Solutions & Automation.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
