/*
  ==========================================================================
  AISA ARTICLE LIST
  ==========================================================================
  The blog page, the home page "Latest Insights" and the "Keep reading"
  section all read from this list. When you publish a new article:

    1. Create its page in the blog/ folder (copy _templates/article-template.html).
    2. Add an entry below (copy an existing one, keep the commas).
    3. Add its address to sitemap.xml.

  Order doesn't matter: articles are always shown newest first, by "date".

  Fields
    slug         File name without ".html" (blog/my-article.html -> "my-article")
    title        Headline, the same as on the article page
    description  1–2 sentences shown on cards (the same as the meta description)
    category     One of: ai-news-trends, ai-tools-reviews, business-automation, ai-for-marketing, productivity-workflows, ai-guides-tutorials
    date         Publication date, "YYYY-MM-DD"
    readingTime  Minutes to read (about 220 words per minute)
    author       Author name
    image        Optional: "assets/images/articles/my-article.jpg" (1600×900).
                 Leave "" to show a branded cover for the category.
    imageAlt     Describe the image (needed if you add one)
    tags         Optional list of topic words, used by search
    sample       true = a placeholder article. Delete sample articles before launch.
  ==========================================================================
*/
window.AISA_ARTICLES = [
  {
    slug: "how-to-find-tasks-worth-automating",
    title: "How to Find the Tasks in Your Business That Are Worth Automating",
    description: "A simple way to list your repetitive work, score each task and pick a first automation that saves time without creating new risks.",
    category: "business-automation",
    date: "2026-12-16",
    readingTime: 2,
    author: "AISA Editorial Team",
    image: "",
    imageAlt: "",
    tags: ["automation","workflows","small business"],
    sample: true,
  },
  {
    slug: "how-to-evaluate-an-ai-tool-before-paying",
    title: "How to Evaluate an AI Tool Before You Pay for It",
    description: "A practical checklist for judging any AI tool on your own tasks: purpose, output quality, limits, data handling and real value for money.",
    category: "ai-tools-reviews",
    date: "2026-12-15",
    readingTime: 2,
    author: "AISA Editorial Team",
    image: "",
    imageAlt: "",
    tags: ["ai tools","buying guide","checklist"],
    sample: true,
  },
  {
    slug: "reading-ai-announcements-critically",
    title: "How to Read AI Announcements Without Getting Caught by the Hype",
    description: "Separate confirmed facts from marketing and rumours when a new AI model or feature is announced, with a short checklist you can reuse.",
    category: "ai-news-trends",
    date: "2026-12-14",
    readingTime: 1,
    author: "AISA Editorial Team",
    image: "",
    imageAlt: "",
    tags: ["ai news","media literacy","research"],
    sample: true,
  },
  {
    slug: "writing-better-prompts-for-marketing",
    title: "Writing Better AI Prompts for Marketing Work",
    description: "A simple prompt structure marketers can use to get more useful first drafts from AI assistants, plus the checks every draft still needs.",
    category: "ai-for-marketing",
    date: "2026-12-12",
    readingTime: 1,
    author: "AISA Editorial Team",
    image: "",
    imageAlt: "",
    tags: ["prompts","content marketing","copywriting"],
    sample: true,
  },
  {
    slug: "weekly-review-workflow-with-ai",
    title: "A Simple Weekly Review Workflow Using an AI Assistant",
    description: "Use an AI assistant to turn scattered notes into a clear weekly review and plan, in about thirty minutes, without handing over your judgement.",
    category: "productivity-workflows",
    date: "2026-12-11",
    readingTime: 1,
    author: "AISA Editorial Team",
    image: "",
    imageAlt: "",
    tags: ["productivity","planning","ai assistant"],
    sample: true,
  },
  {
    slug: "what-is-a-large-language-model",
    title: "What Is a Large Language Model? A Plain-English Guide",
    description: "What large language models are, how they generate text, what they're good at, and the limitations to keep in mind when you use them at work.",
    category: "ai-guides-tutorials",
    date: "2026-12-10",
    readingTime: 1,
    author: "AISA Editorial Team",
    image: "",
    imageAlt: "",
    tags: ["llm","ai basics","explainer"],
    sample: true,
  },
];
