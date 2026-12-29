import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="bg-grid bg-grid--dark" aria-hidden="true"></div>
      <div className="container relative">
        <div className="footer-top">
          <div className="footer-brand">
            <Link href="/" aria-label="AISA – AI Solutions & Automation, home">
              <img src="/assets/brand/aisa-horizontal-reversed.svg" alt="AISA – AI Solutions & Automation" width={267} height={104} />
            </Link>
            <p className="footer-brand-name">AI Solutions &amp; Automation</p>
            <p className="footer-brand-tagline">Making AI Work Smarter for Your Business.</p>
          </div>
          <div className="footer-cols">
            <nav className="footer-col" aria-label="Main navigation">
              <h2>Main Navigation</h2>
              <ul>
                <li><Link href="/">Home</Link></li>
                <li><Link href="/blog">Blog</Link></li>
                <li><Link href="/about">About</Link></li>
                <li><Link href="/contact">Contact Us</Link></li>
              </ul>
            </nav>
            <nav className="footer-col" aria-label="Explore">
              <h2>Explore</h2>
              <ul>
                <li><Link href="/blog?category=ai-tools-reviews">AI Tools</Link></li>
                <li><Link href="/blog?category=business-automation">Business Automation</Link></li>
                <li><Link href="/blog?category=ai-news-trends">AI News &amp; Trends</Link></li>
                <li><Link href="/#industries">AI for Business</Link></li>
                <li><Link href="/blog?category=ai-guides-tutorials">Guides &amp; Tutorials</Link></li>
              </ul>
            </nav>
            <nav className="footer-col" aria-label="Legal">
              <h2>Legal</h2>
              <ul>
                <li><Link href="/privacy-policy">Privacy Policy</Link></li>
                <li><Link href="/terms-and-conditions">Terms &amp; Conditions</Link></li>
                <li><Link href="/disclaimer">Disclaimer</Link></li>
                <li><Link href="/cookie-policy">Cookie Policy</Link></li>
              </ul>
            </nav>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} AI Solutions &amp; Automation. All Rights Reserved.</p>
          <p>Discover AI. Automate Work. Build Smarter.</p>
        </div>
      </div>
    </footer>
  );
}
