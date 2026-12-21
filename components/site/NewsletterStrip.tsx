"use client";

import { useState } from "react";

export default function NewsletterStrip() {
  const [status, setStatus] = useState<null | "ok">(null);

  return (
    <section className="newsletter-strip" aria-labelledby="newsletter-heading">
      <div className="container newsletter-strip-inner">
        <div>
          <h2 id="newsletter-heading">Stay Updated. Stay Ahead.</h2>
          <p>Get the latest AI developments, useful tools, automation ideas, and business technology insights delivered to your inbox.</p>
        </div>
        <div>
          <form
            className="form-inline"
            noValidate
            onSubmit={(e) => { e.preventDefault(); setStatus("ok"); }}
          >
            <div className="form-inline-row">
              <div>
                <label className="sr-only" htmlFor="newsletter-email">Email address</label>
                <input id="newsletter-email" type="email" name="email" autoComplete="email" inputMode="email" placeholder="Enter your email address" required />
              </div>
              <button className="btn btn--primary" type="submit">Subscribe Now</button>
            </div>
            <div className="form-status" aria-live="polite">
              {status === "ok" && <p className="alert">Thanks for subscribing — we&apos;ll be in touch.</p>}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
