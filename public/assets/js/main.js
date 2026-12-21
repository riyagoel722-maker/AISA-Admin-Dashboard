/*
  ==========================================================================
  AISA – site JavaScript (no libraries needed)
  ==========================================================================
  1. Header: shadow on scroll and the mobile menu
  2. Article cards (home page, blog, "Keep reading")
  3. Blog page: newest first, category sections, search and filters
  4. Article page: cover image, "On this page" list, related articles, schema
  5. Forms: newsletter and contact (sent with Web3Forms)
  6. Google Analytics 4 (only if an ID is set in config.js)

  You normally don't need to edit this file. Settings live in
  assets/js/config.js and the article list in assets/js/articles.js.
  ==========================================================================
*/
(function () {
  "use strict";

  var CONFIG = window.AISA_CONFIG || {};
  var CATEGORIES = CONFIG.categories || [];
  var ARTICLES = (window.AISA_ARTICLES || []).slice().sort(function (a, b) {
    return a.date < b.date ? 1 : a.date > b.date ? -1 : a.title.localeCompare(b.title);
  });

  var ICONS = {
    "arrow-right": "<svg aria-hidden=\"true\" focusable=\"false\" class=\"icon\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M5 12h14\"/> <path d=\"m12 5 7 7-7 7\"/> </svg>",
    "arrow-left": "<svg aria-hidden=\"true\" focusable=\"false\" class=\"icon\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"m12 19-7-7 7-7\"/> <path d=\"M19 12H5\"/> </svg>",
    "calendar": "<svg aria-hidden=\"true\" focusable=\"false\" class=\"icon\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M8 2v3\"/> <path d=\"M16 2v3\"/> <rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/> <path d=\"M3 9h18\"/> </svg>",
    "clock": "<svg aria-hidden=\"true\" focusable=\"false\" class=\"icon\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <circle cx=\"12\" cy=\"12\" r=\"10\"/> <path d=\"M12 6v6l4 2\"/> </svg>",
    "search-x": "<svg aria-hidden=\"true\" focusable=\"false\" class=\"icon\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"m13.5 8.5-5 5\"/> <path d=\"m8.5 8.5 5 5\"/> <circle cx=\"11\" cy=\"11\" r=\"8\"/> <path d=\"m21 21-4.3-4.3\"/> </svg>",
    "circle-alert": "<svg aria-hidden=\"true\" focusable=\"false\" class=\"icon\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <circle cx=\"12\" cy=\"12\" r=\"10\"/> <line x1=\"12\" x2=\"12\" y1=\"8\" y2=\"12\"/> <line x1=\"12\" x2=\"12.01\" y1=\"16\" y2=\"16\"/> </svg>",
    "circle-check": "<svg aria-hidden=\"true\" focusable=\"false\" class=\"icon\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <circle cx=\"12\" cy=\"12\" r=\"10\"/> <path d=\"m16 9-5.5 5.5L8 12\"/> </svg>",
    "loader-circle": "<svg aria-hidden=\"true\" focusable=\"false\" class=\"icon\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M21 12a9 9 0 1 1-6.219-8.56\"/> </svg>",
    "newspaper": "<svg aria-hidden=\"true\" focusable=\"false\" class=\"icon\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M15 18h-5\"/> <path d=\"M18 14h-8\"/> <path d=\"M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2\"/> <rect width=\"8\" height=\"4\" x=\"10\" y=\"6\" rx=\"1\"/> </svg>",
    "wrench": "<svg aria-hidden=\"true\" focusable=\"false\" class=\"icon\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.106-3.105c.32-.322.863-.22.983.218a6 6 0 0 1-8.259 7.057l-7.91 7.91a1 1 0 0 1-2.999-3l7.91-7.91a6 6 0 0 1 7.057-8.259c.438.12.54.662.219.984z\"/> </svg>",
    "workflow": "<svg aria-hidden=\"true\" focusable=\"false\" class=\"icon\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <rect width=\"8\" height=\"8\" x=\"3\" y=\"3\" rx=\"2\"/> <path d=\"M7 11v4a2 2 0 0 0 2 2h4\"/> <rect width=\"8\" height=\"8\" x=\"13\" y=\"13\" rx=\"2\"/> </svg>",
    "megaphone": "<svg aria-hidden=\"true\" focusable=\"false\" class=\"icon\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M11 6a13 13 0 0 0 8.4-2.8A1 1 0 0 1 21 4v12a1 1 0 0 1-1.6.8A13 13 0 0 0 11 14H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z\"/> <path d=\"M6 14a12 12 0 0 0 2.4 7.2 2 2 0 0 0 3.2-2.4A8 8 0 0 1 10 14\"/> <path d=\"M8 6v8\"/> </svg>",
    "timer": "<svg aria-hidden=\"true\" focusable=\"false\" class=\"icon\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <line x1=\"10\" x2=\"14\" y1=\"2\" y2=\"2\"/> <line x1=\"12\" x2=\"15\" y1=\"14\" y2=\"11\"/> <circle cx=\"12\" cy=\"14\" r=\"8\"/> </svg>",
    "book-open": "<svg aria-hidden=\"true\" focusable=\"false\" class=\"icon\" xmlns=\"http://www.w3.org/2000/svg\" width=\"24\" height=\"24\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\" > <path d=\"M12 5v16\"/> <path d=\"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z\"/> </svg>"
  };

  /* ---------- site base ----------
     All links are relative, so the site works on the custom domain, on
     username.github.io/repo-name/ and when opened straight from a folder.
     BASE is the site's home folder, worked out from where main.js loaded. */
  var BASE = (function () {
    var el = document.querySelector('script[src$="assets/js/main.js"]');
    return el ? el.src.replace(/assets\/js\/main\.js(\?.*)?$/, "") : "";
  })();
  // Turns a site path such as "assets/images/x.jpg" or "/assets/images/x.jpg" into a working link
  function siteUrl(p) {
    if (/^(https?:)?\/\//.test(p)) return p;
    return BASE + String(p).replace(/^\/+/, "");
  }

  /* ---------- small helpers ---------- */
  function $(sel, root) {
    return (root || document).querySelector(sel);
  }
  function $all(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }
  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
  function icon(name) {
    return ICONS[name] || "";
  }
  function category(slug) {
    for (var i = 0; i < CATEGORIES.length; i++) if (CATEGORIES[i].slug === slug) return CATEGORIES[i];
    return { slug: slug, name: slug, icon: "book-open", description: "" };
  }
  function categoryHref(slug) {
    return BASE + "blog/index.html?category=" + encodeURIComponent(slug);
  }
  function formatDate(date) {
    var p = String(date).split("-");
    var d = new Date(Date.UTC(+p[0], +p[1] - 1, +p[2]));
    return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  }
  function articlePath(a) {
    return "blog/" + a.slug + ".html";
  }
  function articleUrl(a) {
    return BASE + articlePath(a);
  }

  /* ======================================================================
     1. Header
     ====================================================================== */
  var header = $(".site-header");
  if (header) {
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  var toggle = $(".menu-toggle");
  var menu = $("#mobile-menu");
  if (toggle && menu) {
    var setMenu = function (open) {
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      menu.hidden = !open;
      document.body.classList.toggle("menu-open", open);
    };
    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !menu.hidden) {
        setMenu(false);
        toggle.focus();
      }
    });
    $all("a", menu).forEach(function (a) {
      a.addEventListener("click", function () {
        setMenu(false);
      });
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth >= 640) setMenu(false);
    });
  }

  /* ======================================================================
     2. Article cards
     ====================================================================== */
  function coverHtml(a, extraClass) {
    var cls = "cover cover--" + esc(a.category) + (extraClass ? " " + extraClass : "");
    if (a.image) {
      return (
        '<div class="' + cls + '"><img src="' + esc(siteUrl(a.image)) + '" alt="' + esc(a.imageAlt || a.title) +
        '" loading="lazy" width="1600" height="900"></div>'
      );
    }
    var cat = category(a.category);
    return (
      '<div class="' + cls + '" role="img" aria-label="' + esc(cat.name) + ' illustration">' +
      '<div class="bg-grid bg-grid--dark" aria-hidden="true"></div>' +
      '<svg class="cover-art" aria-hidden="true" viewBox="0 0 400 225" preserveAspectRatio="xMidYMid slice">' +
      '<g fill="none" stroke="rgba(255,255,255,0.14)" stroke-width="1.2">' +
      '<circle cx="330" cy="40" r="90"/><circle cx="330" cy="40" r="140"/>' +
      '<path d="M0 180 H120 L160 140 H260"/><path d="M40 225 V200 H200"/></g>' +
      '<g fill="#5cb6f0"><circle cx="160" cy="140" r="3.5"/><circle cx="260" cy="140" r="3.5"/><circle cx="200" cy="200" r="3.5"/></g>' +
      "</svg>" +
      '<div class="cover-icon"><span>' + icon(cat.icon) + "</span></div></div>"
    );
  }

  function metaHtml(a) {
    return (
      '<div class="meta"><span>' + icon("calendar") + '<time datetime="' + esc(a.date) + '">' + formatDate(a.date) +
      "</time></span><span>" + icon("clock") + esc(a.readingTime || 1) + " min read</span></div>"
    );
  }

  function badgeHtml(a) {
    return '<a class="badge" href="' + categoryHref(a.category) + '" data-category-link="' + esc(a.category) + '">' +
      esc(category(a.category).name) + "</a>";
  }

  function cardHtml(a, headingTag) {
    var h = headingTag || "h3";
    return (
      '<li><article class="article-card">' + coverHtml(a) +
      '<div class="article-card-body"><div>' + badgeHtml(a) + "</div>" +
      "<" + h + '><a class="stretched" href="' + articleUrl(a) + '">' + esc(a.title) + "</a></" + h + ">" +
      '<p class="excerpt">' + esc(a.description) + "</p>" +
      '<div class="card-foot">' + metaHtml(a) +
      '<span class="read-more" aria-hidden="true">Read More ' + icon("arrow-right") + "</span></div>" +
      "</div></article></li>"
    );
  }

  function featuredHtml(a) {
    return (
      '<article class="featured-card">' + coverHtml(a) +
      '<div class="featured-body"><div class="featured-top"><span class="featured-label">Latest</span>' + badgeHtml(a) + "</div>" +
      '<h3><a class="stretched" href="' + articleUrl(a) + '">' + esc(a.title) + "</a></h3>" +
      '<p class="excerpt">' + esc(a.description) + "</p>" +
      '<div class="card-foot">' + metaHtml(a) +
      '<span class="read-more" aria-hidden="true">Read More ' + icon("arrow-right") + "</span></div>" +
      "</div></article>"
    );
  }

  // Home page: newest articles
  $all("[data-latest-articles]").forEach(function (list) {
    var count = parseInt(list.getAttribute("data-latest-articles"), 10) || 3;
    var items = ARTICLES.slice(0, count);
    list.innerHTML = items.length
      ? items.map(function (a) { return cardHtml(a); }).join("")
      : '<li class="empty-note" style="grid-column:1/-1">New articles are on the way.</li>';
  });

  /* ======================================================================
     3. Blog page
     ====================================================================== */
  var LATEST_COUNT = 6; // cards under the newest article
  var PER_CATEGORY = 3; // cards in each category section
  var PAGE_SIZE = 9; // cards per "Load more" step

  var explorer = $("#blog-explorer");
  if (explorer) {
    var results = $("#blog-results");
    var input = $("#blog-search");
    var clearBtn = $(".search-clear", explorer);
    var chips = $all(".filter-chip", explorer);
    var state = { q: "", category: "all", visible: PAGE_SIZE };

    var counts = {};
    ARTICLES.forEach(function (a) {
      counts[a.category] = (counts[a.category] || 0) + 1;
    });
    chips.forEach(function (chip) {
      var c = chip.getAttribute("data-category");
      $(".count", chip).textContent = "(" + (c === "all" ? ARTICLES.length : counts[c] || 0) + ")";
    });

    var readUrl = function () {
      var params = new URLSearchParams(window.location.search);
      var c = params.get("category") || "all";
      var known = c === "all" || CATEGORIES.some(function (x) { return x.slug === c; });
      state.category = known ? c : "all";
      state.q = params.get("q") || "";
      state.visible = PAGE_SIZE;
      input.value = state.q;
    };

    var writeUrl = function (push) {
      var params = new URLSearchParams();
      if (state.q.trim()) params.set("q", state.q.trim());
      if (state.category !== "all") params.set("category", state.category);
      var qs = params.toString();
      var url = window.location.pathname + (qs ? "?" + qs : "");
      if (push) history.pushState(null, "", url);
      else history.replaceState(null, "", url);
    };

    var matches = function () {
      var terms = state.q.toLowerCase().trim().split(/\s+/).filter(Boolean);
      return ARTICLES.filter(function (a) {
        if (state.category !== "all" && a.category !== state.category) return false;
        if (!terms.length) return true;
        var hay = (a.title + " " + a.description + " " + category(a.category).name + " " + (a.tags || []).join(" ")).toLowerCase();
        return terms.every(function (t) { return hay.indexOf(t) !== -1; });
      });
    };

    var render = function () {
      clearBtn.hidden = !state.q;
      chips.forEach(function (chip) {
        chip.setAttribute("aria-pressed", chip.getAttribute("data-category") === state.category ? "true" : "false");
      });

      var filtering = state.q.trim() !== "" || state.category !== "all";
      var html = "";

      if (!ARTICLES.length) {
        results.innerHTML = '<p class="empty-note blog-block">New articles are on the way.</p>';
        return;
      }

      if (!filtering) {
        // Latest articles, newest first
        html += '<section class="blog-block" aria-labelledby="latest-heading">' +
          '<div class="block-head"><h2 id="latest-heading">Latest articles</h2><p class="note">Newest first</p></div>' +
          featuredHtml(ARTICLES[0]);
        var more = ARTICLES.slice(1, 1 + LATEST_COUNT);
        if (more.length) html += '<ul class="grid grid--3 latest-grid">' + more.map(function (a) { return cardHtml(a); }).join("") + "</ul>";
        html += "</section>";

        // One section per category
        html += '<section class="categories-block" aria-labelledby="categories-heading">' +
          '<div class="block-head"><h2 id="categories-heading">Browse by category</h2></div><div class="cat-list">';
        CATEGORIES.forEach(function (c) {
          var list = ARTICLES.filter(function (a) { return a.category === c.slug; });
          html += '<section class="cat-section" aria-labelledby="cat-' + c.slug + '"><div class="cat-head">' +
            '<div class="cat-title"><span class="icon-tile">' + icon(c.icon) + "</span><div>" +
            '<h3 id="cat-' + c.slug + '">' + esc(c.name) + "</h3><p>" + esc(c.description) + "</p></div></div>";
          if (list.length) {
            html += '<button class="view-all" type="button" data-pick="' + c.slug + '">View all ' + list.length + " " +
              (list.length === 1 ? "article" : "articles") + '<span class="sr-only"> in ' + esc(c.name) + "</span>" + icon("arrow-right") + "</button>";
          }
          html += "</div>";
          html += list.length
            ? '<ul class="grid grid--3">' + list.slice(0, PER_CATEGORY).map(function (a) { return cardHtml(a, "h4"); }).join("") + "</ul>"
            : '<p class="empty-note">New articles in ' + esc(c.name) + " are coming soon.</p>";
          html += "</section>";
        });
        html += "</div></section>";
      } else {
        var found = matches();
        var cat = state.category !== "all" ? category(state.category) : null;
        var shown = found.slice(0, state.visible);
        html += '<section class="blog-block" aria-labelledby="results-heading"><div class="block-head"><div>' +
          '<button class="back-link" type="button" data-pick="all">' + icon("arrow-left") + " All articles</button>" +
          '<h2 id="results-heading">' + (cat ? esc(cat.name) : "Search results") +
          (cat && state.q.trim() ? ' <span style="color:var(--muted)">· “' + esc(state.q.trim()) + "”</span>" : "") + "</h2>" +
          (cat ? '<p class="results-desc">' + esc(cat.description) + "</p>" : "") +
          '</div><p class="note">' + found.length + " " + (found.length === 1 ? "article" : "articles") + " · newest first</p></div>";
        if (shown.length) {
          html += '<ul class="grid grid--3">' + shown.map(function (a) { return cardHtml(a); }).join("") + "</ul>";
        } else {
          html += '<div class="no-results">' + icon("search-x") +
            '<p class="title">' + (state.q.trim() ? "No articles match your search" : "No articles in this category yet") + "</p>" +
            "<p>" + (state.q.trim() ? "Try a different word or another category." : "New articles are coming soon.") + "</p>" +
            '<button class="btn btn--primary" type="button" data-pick="all">Show all articles</button></div>';
        }
        if (found.length > state.visible) {
          html += '<div class="center-action"><button class="btn btn--secondary" type="button" data-load-more>Load more articles</button></div>';
        }
        html += "</section>";
      }
      results.innerHTML = html;
    };

    var pick = function (slug) {
      state.category = slug;
      if (slug === "all") {
        state.q = "";
        input.value = "";
      }
      state.visible = PAGE_SIZE;
      writeUrl(true);
      render();
      explorer.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        pick(chip.getAttribute("data-category"));
      });
    });

    results.addEventListener("click", function (e) {
      var t = e.target.closest("[data-pick], [data-load-more], [data-category-link]");
      if (!t) return;
      if (t.hasAttribute("data-load-more")) {
        state.visible += PAGE_SIZE;
        render();
        return;
      }
      e.preventDefault();
      pick(t.getAttribute("data-pick") || t.getAttribute("data-category-link"));
    });

    input.addEventListener("input", function () {
      state.q = input.value;
      state.visible = PAGE_SIZE;
      writeUrl(false);
      render();
    });
    $("#blog-search-form").addEventListener("submit", function (e) {
      e.preventDefault();
    });
    clearBtn.addEventListener("click", function () {
      input.value = "";
      state.q = "";
      writeUrl(false);
      render();
      input.focus();
    });
    window.addEventListener("popstate", function () {
      readUrl();
      render();
    });

    readUrl();
    render();
  }

  /* ======================================================================
     4. Article page
     ====================================================================== */
  var articleEl = $("[data-article]");
  if (articleEl) {
    var slug = articleEl.getAttribute("data-slug");
    var current = null;
    ARTICLES.forEach(function (a) {
      if (a.slug === slug) current = a;
    });

    // Cover image
    var coverSlot = $("[data-article-cover]");
    if (coverSlot && current) coverSlot.innerHTML = coverHtml(current);

    // "On this page" list from the article's main headings
    var tocSlot = $("[data-toc]");
    var headings = $all(".article-body h2");
    headings.forEach(function (h, i) {
      if (!h.id) {
        h.id = (h.textContent || "").toLowerCase().replace(/[^a-z0-9\s-]/g, "").trim().replace(/\s+/g, "-") || "section-" + (i + 1);
      }
    });
    if (tocSlot && headings.length > 2) {
      tocSlot.innerHTML = '<div class="toc-inner"><p>On this page</p><ul>' +
        headings.map(function (h) {
          return '<li><a href="#' + esc(h.id) + '">' + esc(h.textContent) + "</a></li>";
        }).join("") + "</ul></div>";
    }

    // Related articles: same category first, then newest
    var related = $("[data-related]");
    if (related) {
      var others = ARTICLES.filter(function (a) { return a.slug !== slug; });
      var cat = current ? current.category : "";
      var picks = others.filter(function (a) { return a.category === cat; })
        .concat(others.filter(function (a) { return a.category !== cat; }))
        .slice(0, 3);
      if (picks.length) {
        $("ul", related).innerHTML = picks.map(function (a) { return cardHtml(a); }).join("");
        related.hidden = false;
      }
    }

    // Structured data (BlogPosting + breadcrumbs) for Google
    if (current) {
      var site = (CONFIG.siteUrl || window.location.origin).replace(/\/$/, "");
      var url = site + "/" + articlePath(current);
      var catInfo = category(current.category);
      var schema = [
        {
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "@id": url + "#article",
          mainEntityOfPage: { "@type": "WebPage", "@id": url },
          headline: current.title,
          description: current.description,
          image: [/^https?:/.test(current.image || "") ? current.image : site + "/" + String(current.image || "assets/images/og-default.png").replace(/^\/+/, "")],
          datePublished: current.date,
          dateModified: current.updated || current.date,
          author: current.author === "AISA Editorial Team" || !current.author
            ? { "@type": "Organization", name: "AISA Editorial Team", url: site + "/" }
            : { "@type": "Person", name: current.author },
          publisher: {
            "@type": "Organization",
            name: "AI Solutions & Automation",
            logo: { "@type": "ImageObject", url: site + "/assets/brand/aisa-app-icon-192.png" },
          },
          articleSection: catInfo.name,
          inLanguage: "en",
        },
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: site + "/" },
            { "@type": "ListItem", position: 2, name: "Blog", item: site + "/blog/" },
            { "@type": "ListItem", position: 3, name: catInfo.name, item: site + categoryHref(current.category) },
            { "@type": "ListItem", position: 4, name: current.title, item: url },
          ],
        },
      ];
      var s = document.createElement("script");
      s.type = "application/ld+json";
      s.textContent = JSON.stringify(schema);
      document.head.appendChild(s);
    }
  }

  /* ======================================================================
     5. Forms
     A success message is shown ONLY when Web3Forms confirms it received
     the submission. If no access key is set, visitors are told plainly
     that nothing was sent.
     ====================================================================== */
  var EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function validateEmail(value) {
    var v = (value || "").trim();
    if (!v) return "Please enter your email address.";
    if (v.length > 254 || !EMAIL_PATTERN.test(v)) return "Please enter a valid email address, like name@example.com.";
    return "";
  }

  function formsConfigured() {
    var key = (CONFIG.web3formsAccessKey || "").trim();
    return key && key.indexOf("YOUR_") !== 0;
  }

  // Returns a promise of "ok" | "not-configured" | "failed" | "network"
  function sendToWeb3Forms(fields) {
    if (!formsConfigured()) return Promise.resolve("not-configured");
    fields.access_key = CONFIG.web3formsAccessKey.trim();
    return fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(fields),
    })
      .then(function (res) {
        return res.json().then(
          function (data) { return res.ok && data && data.success === true ? "ok" : "failed"; },
          function () { return "failed"; }
        );
      })
      .catch(function () {
        return "network";
      });
  }

  function msgHtml(kind, text) {
    return '<p class="form-msg form-msg--' + kind + '"' + (kind === "error" ? ' role="alert"' : "") + ">" +
      icon(kind === "error" ? "circle-alert" : "circle-check") + "<span>" + esc(text) + "</span></p>";
  }

  // Newsletter sign-up (home page, blog, articles)
  $all(".js-newsletter").forEach(function (form) {
    var email = $('input[type="email"]', form);
    var button = $('button[type="submit"]', form);
    var status = $(".form-status", form);
    var label = button.innerHTML;
    var errorId = email.id + "-error";

    email.addEventListener("input", function () {
      email.removeAttribute("aria-invalid");
      email.removeAttribute("aria-describedby");
      status.innerHTML = "";
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var err = validateEmail(email.value);
      if (err) {
        email.setAttribute("aria-invalid", "true");
        email.setAttribute("aria-describedby", errorId);
        status.innerHTML = msgHtml("error", err).replace("<p ", '<p id="' + errorId + '" ');
        email.focus();
        return;
      }
      if ($('input[name="website"]', form).value) return; // spam bot

      button.disabled = true;
      button.innerHTML = icon("loader-circle").replace('class="icon"', 'class="icon spin"') + " Subscribing…";
      sendToWeb3Forms({
        subject: "New newsletter subscriber – AISA website",
        from_name: "AISA website",
        email: email.value.trim(),
        form: "Newsletter sign-up",
        page: window.location.pathname,
      }).then(function (result) {
        button.disabled = false;
        button.innerHTML = label;
        if (result === "ok") {
          status.innerHTML = msgHtml("success", "Thanks for subscribing. We've received your email address.");
          email.value = "";
        } else if (result === "not-configured") {
          status.innerHTML = msgHtml("error", "Newsletter sign-up isn't available yet, so your email was not saved. Please check back soon.");
        } else if (result === "network") {
          status.innerHTML = msgHtml("error", "We couldn't reach the server, so your email was not saved. Check your connection and try again.");
        } else {
          status.innerHTML = msgHtml("error", "We couldn't add you to the list right now. Please try again later.");
        }
      });
    });
  });

  // Contact form
  var contactForm = $("#contact-form");
  if (contactForm) {
    var success = $("#contact-success");
    var alertBox = $("[data-form-alert]", contactForm);
    var submitBtn = $('button[type="submit"]', contactForm);
    var submitLabel = submitBtn.innerHTML;
    var touched = {};
    var fields = {
      name: $("#contact-name"),
      email: $("#contact-email"),
      company: $("#contact-company"),
      subject: $("#contact-subject"),
      message: $("#contact-message"),
    };
    var counter = $("[data-count]", contactForm);

    var validate = function () {
      var v = {};
      Object.keys(fields).forEach(function (k) { v[k] = fields[k].value.trim(); });
      var errors = {};
      if (!v.name) errors.name = "Please enter your full name.";
      else if (v.name.length < 2) errors.name = "Your name looks too short.";
      var em = validateEmail(v.email);
      if (em) errors.email = em;
      if (v.company.length > 120) errors.company = "Please keep the company name under 120 characters.";
      if (!v.subject) errors.subject = "Please add a subject.";
      if (!v.message) errors.message = "Please write a message.";
      else if (v.message.length < 20) errors.message = "Please add a little more detail (at least 20 characters).";
      return errors;
    };

    var showErrors = function (errors) {
      Object.keys(fields).forEach(function (k) {
        var input = fields[k];
        var wrap = input.closest(".field");
        var old = $(".field-error", wrap);
        if (old) old.remove();
        if (touched[k] && errors[k]) {
          input.setAttribute("aria-invalid", "true");
          input.setAttribute("aria-describedby", "contact-" + k + "-error");
          var p = document.createElement("p");
          p.className = "field-error";
          p.id = "contact-" + k + "-error";
          p.innerHTML = icon("circle-alert") + "<span>" + esc(errors[k]) + "</span>";
          var after = $(".char-count", wrap) || input;
          after.insertAdjacentElement("afterend", p);
        } else {
          input.removeAttribute("aria-invalid");
          input.removeAttribute("aria-describedby");
        }
      });
    };

    Object.keys(fields).forEach(function (k) {
      fields[k].addEventListener("blur", function () {
        touched[k] = true;
        showErrors(validate());
      });
      fields[k].addEventListener("input", function () {
        if (touched[k]) showErrors(validate());
        alertBox.innerHTML = "";
        if (k === "message" && counter) counter.textContent = fields.message.value.length;
      });
    });

    var showAlert = function (text) {
      alertBox.innerHTML = '<p class="alert" role="alert">' + icon("circle-alert") + "<span>" + esc(text) + "</span></p>";
    };

    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      Object.keys(fields).forEach(function (k) { touched[k] = true; });
      var errors = validate();
      showErrors(errors);
      var first = Object.keys(fields).filter(function (k) { return errors[k]; })[0];
      if (first) {
        fields[first].focus();
        return;
      }
      if ($("#contact-website").value) return; // spam bot

      submitBtn.disabled = true;
      submitBtn.innerHTML = icon("loader-circle").replace('class="icon"', 'class="icon spin"') + " <span>Sending…</span>";
      sendToWeb3Forms({
        subject: "[AISA contact] " + fields.subject.value.trim(),
        from_name: "AISA website",
        name: fields.name.value.trim(),
        email: fields.email.value.trim(),
        company: fields.company.value.trim() || "—",
        message: fields.message.value.trim(),
      }).then(function (result) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = submitLabel;
        if (result === "ok") {
          contactForm.reset();
          touched = {};
          if (counter) counter.textContent = "0";
          contactForm.hidden = true;
          success.hidden = false;
          success.focus();
        } else if (result === "not-configured") {
          showAlert("Our contact form isn't connected yet, so your message was not sent. Please try again later.");
        } else if (result === "network") {
          showAlert("We couldn't reach the server, so your message was not sent. Check your connection and try again.");
        } else {
          showAlert("Your message could not be sent because of a problem on our side. Please try again later.");
        }
      });
    });

    $("#contact-again").addEventListener("click", function () {
      success.hidden = true;
      contactForm.hidden = false;
      fields.name.focus();
    });
  }

  /* ======================================================================
     6. Google Analytics 4 (optional)
     ====================================================================== */
  var gaId = (CONFIG.googleAnalyticsId || "").trim();
  if (/^G-[A-Z0-9]+$/.test(gaId)) {
    var ga = document.createElement("script");
    ga.async = true;
    ga.src = "https://www.googletagmanager.com/gtag/js?id=" + gaId;
    document.head.appendChild(ga);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () {
      window.dataLayer.push(arguments);
    };
    window.gtag("js", new Date());
    window.gtag("config", gaId);
  }
})();
