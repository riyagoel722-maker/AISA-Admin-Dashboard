/*
  ==========================================================================
  AISA SITE SETTINGS
  ==========================================================================
*/
window.AISA_CONFIG = {
  /*
    Forms: contact form and newsletter sign-up are sent with Web3Forms
    (https://web3forms.com), which works on static websites.
    Paste your Access Key between the quotes. It is designed to be public,
    so it's safe to keep in this file. See README, "Connect the forms".
    While this is empty, visitors are told their message was NOT sent.
  */
  web3formsAccessKey: "",

  /*
    Google Analytics 4 (optional). Paste your Measurement ID, e.g. "G-ABC123XYZ".
    Leave "" to switch analytics off. Add a cookie consent banner first if you
    have visitors from the UK/EU (see README).
  */
  googleAnalyticsId: "",

  /* Your live address, used for structured data. No trailing slash. */
  siteUrl: "https://aisolutionsandautomation.com",

  /* Blog categories: the order here is the order on the blog page. */
  categories: [
    { slug: "ai-news-trends", name: "AI News & Trends", icon: "newspaper", description: "Evidence-based coverage of AI releases, company announcements and industry developments, with confirmed facts kept separate from speculation." },
    { slug: "ai-tools-reviews", name: "AI Tools & Reviews", icon: "wrench", description: "Reviews, comparisons and practical assessments of AI tools and software for businesses and professionals." },
    { slug: "business-automation", name: "Business Automation", icon: "workflow", description: "Ways to automate repetitive tasks, connect business applications and simplify everyday workflows." },
    { slug: "ai-for-marketing", name: "AI for Marketing", icon: "megaphone", description: "How marketers and content teams can use AI for research, content, campaigns and reporting, responsibly." },
    { slug: "productivity-workflows", name: "Productivity & Workflows", icon: "timer", description: "Practical workflows that help individuals and teams use AI to save time and work more effectively." },
    { slug: "ai-guides-tutorials", name: "AI Guides & Tutorials", icon: "book-open", description: "Step-by-step guides and plain-English explainers for people learning to use AI at work." },
  ],
};
