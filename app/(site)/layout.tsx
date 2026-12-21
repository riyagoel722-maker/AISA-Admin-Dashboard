import Header from "@/components/site/Header";
import Footer from "@/components/site/Footer";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {/* Public site uses its own stylesheet + fonts, independent of the admin */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link
        href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,600;9..40,700&family=Manrope:wght@600;700;800&display=swap"
        rel="stylesheet"
        precedence="high"
      />
      <link
        rel="stylesheet"
        href="/assets/css/style.css"
        precedence="high"
      />
      <Header />
      {children}
      <Footer />
    </>
  );
}
