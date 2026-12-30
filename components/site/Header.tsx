"use client";

import { useState } from "react";
import Link from "next/link";

const Arrow = () => (
  <svg aria-hidden="true" focusable="false" className="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
);

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <div className="container header-inner">
          <Link className="logo" href="/" aria-label="AISA – AI Solutions & Automation, home">
            <img src="/assets/brand/aisa-horizontal-compact-color.svg" alt="AISA – AI Solutions & Automation" width={131} height={46} />
          </Link>
          <nav className="nav" aria-label="Main">
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/about">About</Link></li>
            </ul>
          </nav>
          <div className="header-right">
            <Link className="btn btn--primary header-cta" href="/contact">Contact Us</Link>
            <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen((v) => !v)}>
              {open ? (
                <svg aria-hidden="true" focusable="false" className="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
              ) : (
                <svg aria-hidden="true" focusable="false" className="icon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 5h16" /><path d="M4 12h16" /><path d="M4 19h16" /></svg>
              )}
            </button>
          </div>
        </div>
      </header>
      <div className="mobile-menu" id="mobile-menu" hidden={!open}>
        <nav aria-label="Mobile">
          <ul>
            <li><Link href="/" onClick={() => setOpen(false)}>Home <Arrow /></Link></li>
            <li><Link href="/blog" onClick={() => setOpen(false)}>Blog <Arrow /></Link></li>
            <li><Link href="/about" onClick={() => setOpen(false)}>About <Arrow /></Link></li>
            <li><Link href="/contact" onClick={() => setOpen(false)}>Contact Us <Arrow /></Link></li>
          </ul>
          <div className="mobile-menu-brand">
            <img src="/assets/brand/aisa-horizontal-compact-color.svg" alt="" width={114} height={40} />
            <p>Discover AI. Automate Work. Build Smarter.</p>
          </div>
        </nav>
      </div>
    </>
  );
}
