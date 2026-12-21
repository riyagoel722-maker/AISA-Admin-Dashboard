// AUTO-GENERATED static-page markup ported from the existing site.
export const CONTACT_HTML = `    <section class="page-hero">
      <div class="bg-grid" aria-hidden="true"></div>
      <div class="glow" aria-hidden="true"></div>
      <div class="container page-hero-inner">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <ol>
            <li><a href="/index">Home</a><svg aria-hidden="true" focusable="false" class="icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m9 18 6-6-6-6"/> </svg></li>
            <li><span aria-current="page">Contact Us</span></li>
          </ol>
        </nav>
        <div class="page-hero-text">
          <p class="eyebrow">Contact Us</p>
          <h1>Let's Talk About Smarter Solutions.</h1>
          <p class="lead">Have a question about AI or automation, an idea for an article, or a business enquiry? Send us a message and we'll get back to you.</p>
        </div>
      </div>
    </section>

    <div class="container contact-main">
      <div class="contact-grid">
        <aside class="contact-aside" aria-labelledby="help-heading">
          <h2 id="help-heading">How we can help</h2>
          <ul class="help-list">
            <li>
              <span class="icon-tile"><svg aria-hidden="true" focusable="false" class="icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M16 10a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 14.286V4a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/> <path d="M20 9a2 2 0 0 1 2 2v10.286a.71.71 0 0 1-1.212.502l-2.202-2.202A2 2 0 0 0 17.172 19H10a2 2 0 0 1-2-2v-1"/> </svg></span>
              <div><h3>Questions &amp; ideas</h3><p>Ask about AI or automation, or suggest a topic you'd like us to cover.</p></div>
            </li>
            <li>
              <span class="icon-tile"><svg aria-hidden="true" focusable="false" class="icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M15 18h-5"/> <path d="M18 14h-8"/> <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2"/> <rect width="8" height="4" x="10" y="6" rx="1"/> </svg></span>
              <div><h3>Corrections &amp; feedback</h3><p>Spotted something out of date or inaccurate? Tell us and we'll review it.</p></div>
            </li>
            <li>
              <span class="icon-tile"><svg aria-hidden="true" focusable="false" class="icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <rect width="8" height="8" x="3" y="3" rx="2"/> <path d="M7 11v4a2 2 0 0 0 2 2h4"/> <rect width="8" height="8" x="13" y="13" rx="2"/> </svg></span>
              <div><h3>Partnerships</h3><p>Get in touch about collaborations, sponsorships or business enquiries.</p></div>
            </li>
          </ul>
          <div class="aside-box">
            <p><strong>Looking for answers right away?</strong></p>
            <p>Our <a href="/blog?category=ai-guides-tutorials">guides and tutorials</a> cover many common questions about getting started with AI.</p>
          </div>
        </aside>

        <div id="contact-area">
          <form class="form-card" id="contact-form" novalidate>
            <h2>Send us a message</h2>
            <p class="hint">Fields marked <span class="req">*</span> are required.</p>
            <div class="form-fields">
            <div class="field">
              <label for="contact-name"><span>Full Name <span class="req" aria-hidden="true">*</span><span class="sr-only"> (required)</span></span></label>
              <input class="input" id="contact-name" name="name" type="text" autocomplete="name" maxlength="100" required>
            </div>
            <div class="field">
              <label for="contact-email"><span>Email Address <span class="req" aria-hidden="true">*</span><span class="sr-only"> (required)</span></span></label>
              <input class="input" id="contact-email" name="email" type="email" autocomplete="email" inputmode="email" maxlength="254" required>
            </div>
            <div class="field">
              <label for="contact-company"><span>Company Name</span><span class="optional">Optional</span></label>
              <input class="input" id="contact-company" name="company" type="text" autocomplete="organization" maxlength="120">
            </div>
            <div class="field">
              <label for="contact-subject"><span>Subject <span class="req" aria-hidden="true">*</span><span class="sr-only"> (required)</span></span></label>
              <input class="input" id="contact-subject" name="subject" type="text" maxlength="150" required>
            </div>
            <div class="field field--full">
              <label for="contact-message"><span>Message <span class="req" aria-hidden="true">*</span><span class="sr-only"> (required)</span></span></label>
              <textarea class="input" id="contact-message" name="message" rows="6" maxlength="5000" required></textarea>
              <p class="char-count"><span data-count>0</span> / 5000</p>
            </div>
            </div>
            <div class="honeypot" aria-hidden="true">
              <label for="contact-website">Website</label>
              <input id="contact-website" type="text" name="website" tabindex="-1" autocomplete="off">
            </div>
            <div aria-live="polite" data-form-alert></div>
            <div class="form-foot">
              <p class="privacy">We only use your details to reply to your enquiry. See our <a href="/privacy-policy">Privacy Policy</a>.</p>
              <button class="btn btn--primary" type="submit"><svg aria-hidden="true" focusable="false" class="icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M10.03 15.76a3 3 0 0 0-1.8-1.8l-5.71-2.08a1 1 0 0 1 .1-1.8l17-7a1 1 0 0 1 1.3 1.3l-7 17a1 1 0 0 1-1.86-.04z"/> <path d="M20.7 3.3 9.34 14.66"/> </svg> <span>Send Message</span></button>
            </div>
          </form>

          <div class="success-card" id="contact-success" role="status" hidden tabindex="-1">
            <span class="big-icon"><svg aria-hidden="true" focusable="false" class="icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <circle cx="12" cy="12" r="10"/> <path d="m16 9-5.5 5.5L8 12"/> </svg></span>
            <h2>Thank you. Your message has been sent.</h2>
            <p>We read every enquiry and will reply to the email address you gave us.</p>
            <button type="button" id="contact-again">Send another message</button>
          </div>
        </div>
      </div>
    </div>`;
export const PRIVACY_POLICY_HTML = `    <!-- PLACEHOLDER: replace the box below with your real privacy policy before launch,
         then delete the <meta name="robots" content="noindex, follow"> line above and add this page to sitemap.xml. -->
    <section class="page-hero">
      <div class="bg-grid" aria-hidden="true"></div>
      <div class="glow" aria-hidden="true"></div>
      <div class="container page-hero-inner">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <ol>
            <li><a href="/index">Home</a><svg aria-hidden="true" focusable="false" class="icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m9 18 6-6-6-6"/> </svg></li>
            <li><span aria-current="page">Privacy Policy</span></li>
          </ol>
        </nav>
        <div class="page-hero-text">
          <p class="eyebrow">Legal</p>
          <h1>Privacy Policy</h1>
          <p class="lead">How AISA collects, uses and protects your personal information.</p>
        </div>
      </div>
    </section>
    <div class="container" style="padding-top:64px;padding-bottom:80px">
      <div class="legal-box">
        <span class="big-icon"><svg aria-hidden="true" focusable="false" class="icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/> <path d="M14 2v5a1 1 0 0 0 1 1h5"/> <path d="M10 9H8"/> <path d="M16 13H8"/> <path d="M16 17H8"/> </svg></span>
        <h2>This page is being finalised</h2>
        <p>Our privacy policy will be published here before the website launches. If you have a question in the meantime, please get in touch.</p>
        <div class="actions">
          <a class="btn btn--primary" href="/contact">Contact Us <svg aria-hidden="true" focusable="false" class="icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M5 12h14"/> <path d="m12 5 7 7-7 7"/> </svg></a>
          <a class="btn btn--secondary" href="/index">Back to Home</a>
        </div>
      </div>
    </div>`;
export const TERMS_AND_CONDITIONS_HTML = `    <!-- PLACEHOLDER: replace the box below with your real terms & conditions before launch,
         then delete the <meta name="robots" content="noindex, follow"> line above and add this page to sitemap.xml. -->
    <section class="page-hero">
      <div class="bg-grid" aria-hidden="true"></div>
      <div class="glow" aria-hidden="true"></div>
      <div class="container page-hero-inner">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <ol>
            <li><a href="/index">Home</a><svg aria-hidden="true" focusable="false" class="icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m9 18 6-6-6-6"/> </svg></li>
            <li><span aria-current="page">Terms &amp; Conditions</span></li>
          </ol>
        </nav>
        <div class="page-hero-text">
          <p class="eyebrow">Legal</p>
          <h1>Terms &amp; Conditions</h1>
          <p class="lead">The terms that apply when you use the AISA website.</p>
        </div>
      </div>
    </section>
    <div class="container" style="padding-top:64px;padding-bottom:80px">
      <div class="legal-box">
        <span class="big-icon"><svg aria-hidden="true" focusable="false" class="icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/> <path d="M14 2v5a1 1 0 0 0 1 1h5"/> <path d="M10 9H8"/> <path d="M16 13H8"/> <path d="M16 17H8"/> </svg></span>
        <h2>This page is being finalised</h2>
        <p>Our terms &amp; conditions will be published here before the website launches. If you have a question in the meantime, please get in touch.</p>
        <div class="actions">
          <a class="btn btn--primary" href="/contact">Contact Us <svg aria-hidden="true" focusable="false" class="icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M5 12h14"/> <path d="m12 5 7 7-7 7"/> </svg></a>
          <a class="btn btn--secondary" href="/index">Back to Home</a>
        </div>
      </div>
    </div>`;
export const DISCLAIMER_HTML = `    <!-- PLACEHOLDER: replace the box below with your real disclaimer before launch,
         then delete the <meta name="robots" content="noindex, follow"> line above and add this page to sitemap.xml. -->
    <section class="page-hero">
      <div class="bg-grid" aria-hidden="true"></div>
      <div class="glow" aria-hidden="true"></div>
      <div class="container page-hero-inner">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <ol>
            <li><a href="/index">Home</a><svg aria-hidden="true" focusable="false" class="icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m9 18 6-6-6-6"/> </svg></li>
            <li><span aria-current="page">Disclaimer</span></li>
          </ol>
        </nav>
        <div class="page-hero-text">
          <p class="eyebrow">Legal</p>
          <h1>Disclaimer</h1>
          <p class="lead">Important information about the content published on AISA.</p>
        </div>
      </div>
    </section>
    <div class="container" style="padding-top:64px;padding-bottom:80px">
      <div class="legal-box">
        <span class="big-icon"><svg aria-hidden="true" focusable="false" class="icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/> <path d="M14 2v5a1 1 0 0 0 1 1h5"/> <path d="M10 9H8"/> <path d="M16 13H8"/> <path d="M16 17H8"/> </svg></span>
        <h2>This page is being finalised</h2>
        <p>Our disclaimer will be published here before the website launches. If you have a question in the meantime, please get in touch.</p>
        <div class="actions">
          <a class="btn btn--primary" href="/contact">Contact Us <svg aria-hidden="true" focusable="false" class="icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M5 12h14"/> <path d="m12 5 7 7-7 7"/> </svg></a>
          <a class="btn btn--secondary" href="/index">Back to Home</a>
        </div>
      </div>
    </div>`;
export const COOKIE_POLICY_HTML = `    <!-- PLACEHOLDER: replace the box below with your real cookie policy before launch,
         then delete the <meta name="robots" content="noindex, follow"> line above and add this page to sitemap.xml. -->
    <section class="page-hero">
      <div class="bg-grid" aria-hidden="true"></div>
      <div class="glow" aria-hidden="true"></div>
      <div class="container page-hero-inner">
        <nav class="breadcrumbs" aria-label="Breadcrumb">
          <ol>
            <li><a href="/index">Home</a><svg aria-hidden="true" focusable="false" class="icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="m9 18 6-6-6-6"/> </svg></li>
            <li><span aria-current="page">Cookie Policy</span></li>
          </ol>
        </nav>
        <div class="page-hero-text">
          <p class="eyebrow">Legal</p>
          <h1>Cookie Policy</h1>
          <p class="lead">How AISA uses cookies and similar technologies.</p>
        </div>
      </div>
    </section>
    <div class="container" style="padding-top:64px;padding-bottom:80px">
      <div class="legal-box">
        <span class="big-icon"><svg aria-hidden="true" focusable="false" class="icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/> <path d="M14 2v5a1 1 0 0 0 1 1h5"/> <path d="M10 9H8"/> <path d="M16 13H8"/> <path d="M16 17H8"/> </svg></span>
        <h2>This page is being finalised</h2>
        <p>Our cookie policy will be published here before the website launches. If you have a question in the meantime, please get in touch.</p>
        <div class="actions">
          <a class="btn btn--primary" href="/contact">Contact Us <svg aria-hidden="true" focusable="false" class="icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" > <path d="M5 12h14"/> <path d="m12 5 7 7-7 7"/> </svg></a>
          <a class="btn btn--secondary" href="/index">Back to Home</a>
        </div>
      </div>
    </div>`;
