// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.kayakthebay.net",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.kayakthebay.net/","title_tag":"Kayak adventure Put-in-Bay | Kayak the Bay, Ltd.","meta_description":"Kayak rental Put-in-Bay with sit on top kayaks and Lake Erie kayaking trips. Explore Put-in-Bay by kayak with routes for beginners, groups, and custom sunset tours."},{"page_url":"https://www.kayakthebay.net/kayak-renal-prices-hours","title_tag":"Kayak prices Put-in-Bay | Kayak the Bay, Ltd.","meta_description":"See Kayak prices Put-in-Bay for single and double sit on top kayaks. Up to 2 hours on Lake Erie kayaking, group rates, and cash discounts at Kayak the Bay, Ltd."},{"page_url":"https://www.kayakthebay.net/where-to-explore-on-the-bay","title_tag":"Kayaking spots Put-in-Bay | Kayak the Bay, Ltd.","meta_description":"Discover top kayaking spots Put-in-Bay including Gibraltar Island, Benson Ford ship, East Point Beach, and Middle Bass Island. Plan your next kayak adventure Put-in-Bay."},{"page_url":"https://www.kayakthebay.net/contact-us","title_tag":"Kayaking Put-in-Bay info | Kayak the Bay, Ltd.","meta_description":"Contact Kayak the Bay, Ltd. for Kayaking Put-in-Bay details, guided kayak tours, group trips, and Lake Erie kayaking routes. Call or message to plan your adventure."},{"page_url":"https://www.kayakthebay.net/reviews","title_tag":"Kayak trips Put-in-Bay reviews | Kayak the Bay, Ltd.","meta_description":"Read real reviews of kayak trips Put-in-Bay with Kayak the Bay, Ltd. See why visitors love Lake Erie kayaking, sit on top kayaks, and scenic routes around the island."}],"keywords":["Kayak rental Put-in-Bay","Kayaking Put-in-Bay","Kayak adventure Put-in-Bay","Explore Put-in-Bay","Sit on top kayaks Put-in-Bay","Guided kayak tours Put-in-Bay","Kayak prices Put-in-Bay","Kayaking spots Put-in-Bay","Lake Erie kayaking","Kayak trips Put-in-Bay"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "SportsActivityLocation",
  "@id": "https://www.kayakthebay.net/#sportsactivitylocation",
  "name": "KAYAK THE BAY, Ltd.",
  "url": "https://www.kayakthebay.net/",
  "image": [
    "https://static.wixstatic.com/media/c76642_972d9a364b974e8f9b5449ec609d06e2~mv2.jpg/v1/fill/w_147,h_88,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/c76642_972d9a364b974e8f9b5449ec609d06e2~mv2.jpg",
    "https://static.wixstatic.com/media/c76642_3a83b1991ba6459ab6370c31df973b3d~mv2.jpeg/v1/fill/w_147,h_147,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/c76642_3a83b1991ba6459ab6370c31df973b3d~mv2.jpeg",
    "https://static.wixstatic.com/media/c76642_acf4cd48b13c4670befbad5fe9423fdd~mv2.jpeg/v1/fill/w_147,h_198,al_c,q_80,usm_0.66_1.00_0.01,blur_2,enc_avif,quality_auto/c76642_acf4cd48b13c4670befbad5fe9423fdd~mv2.jpeg"
  ],
  "logo": "https://static.wixstatic.com/media/c76642_2a79768d92384b28ac5daec254e6b70a%7Emv2.png/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/c76642_2a79768d92384b28ac5daec254e6b70a%7Emv2.png",
  "description": "Kayak the Bay, Ltd. provides sit-inside and sit-on-top single and double kayak rentals in the downtown harbor of Put-in-Bay, Ohio on South Bass Island in Lake Erie. Great for beginners and experienced kayakers, with basic instructions, safety guidance, and suggested routes to explore Perry's Monument, Gibraltar Island, the Benson Ford ship, Middle Bass Island, and more.",
  "telephone": "+1-419-967-0796",
  "email": "Kayakthebay@earthlink.net",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Put-in-Bay",
    "addressRegion": "OH",
    "postalCode": "43456",
    "addressCountry": "US"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "addressCountry": "US",
    "addressRegion": "OH"
  },
  "areaServed": {
    "@type": "Place",
    "name": "Put-in-Bay, South Bass Island, Lake Erie"
  },
  "sameAs": [],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Kayak Rental Prices",
    "itemListElement": [
      {
        "@type": "Offer",
        "name": "Single Kayak Rental - up to 2 hours",
        "price": "25.00",
        "priceCurrency": "USD",
        "description": "Single sit-inside or sit-on-top kayak rental for up to 2 hours. $25.00 per person: 1 hour with the 2nd hour free, same rate for 15 minutes or 2 hours.",
        "category": "RecreationalRental",
        "eligibleDuration": {
          "@type": "QuantitativeValue",
          "maxValue": 2,
          "unitCode": "HUR"
        },
        "availability": "https://schema.org/InStock",
        "url": "https://www.kayakthebay.net/kayak-renal-prices-hours"
      },
      {
        "@type": "Offer",
        "name": "Double Kayak Rental - up to 2 hours",
        "price": "50.00",
        "priceCurrency": "USD",
        "description": "Double sit-inside or sit-on-top kayak rental for up to 2 hours.",
        "category": "RecreationalRental",
        "eligibleDuration": {
          "@type": "QuantitativeValue",
          "maxValue": 2,
          "unitCode": "HUR"
        },
        "availability": "https://schema.org/InStock",
        "url": "https://www.kayakthebay.net/kayak-renal-prices-hours"
      },
      {
        "@type": "Offer",
        "name": "Swim Tube Rental",
        "price": "25.00",
        "priceCurrency": "USD",
        "description": "Swim tube rental to float and relax in the bay.",
        "category": "RecreationalRental",
        "availability": "https://schema.org/InStock",
        "url": "https://www.kayakthebay.net/kayak-renal-prices-hours"
      }
    ]
  },
  "makesOffer": [
    {
      "@type": "Offer",
      "name": "Kayak Rental Over 2 Hours",
      "price": "10.00",
      "priceCurrency": "USD",
      "description": "$10.00 per hour per person for kayak rentals over 2 hours.",
      "category": "RecreationalRental",
      "availability": "https://schema.org/InStock",
      "url": "https://www.kayakthebay.net/kayak-renal-prices-hours"
    }
  ],
  "knowsAbout": [
    "Kayak rentals Put-in-Bay",
    "Kayaking Lake Erie",
    "Gibraltar Island kayak route",
    "Perry's Monument kayak route",
    "Benson Ford ship kayak route",
    "Middle Bass Island kayaking",
    "East Point Beach kayaking",
    "Massie Preserve kayaking",
    "Guided kayak tours Put-in-Bay",
    "Group kayaking South Bass Island"
  ],
  "serviceArea": {
    "@type": "Place",
    "name": "Put-in-Bay, Ohio"
  }
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
