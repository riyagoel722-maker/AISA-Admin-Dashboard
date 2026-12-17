import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AISA CMS",
  description: "Admin dashboard for AI Solutions & Automation.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
