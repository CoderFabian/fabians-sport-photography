(() => {
  const STORAGE_KEY = "siteLang";
  const DEFAULT_LANG = "nl";
  const SUPPORTED_LANGS = ["nl", "en"];

  const translations = {
    nl: {
      nav_home: "Home",
      nav_portfolio: "Portfolio",
      nav_about: "Over mij",
      nav_contact: "Contact",
      menu_open: "Open menu",
      menu_close: "Sluit menu",
      lang_toggle: "EN",

      home_hero_title: "Sport<br><span class=\"thin\">Fotografie</span>",
      home_hero_subtitle: "Actie, emotie en beslissende momenten in beeld.",
      home_hero_cta: "Bekijk portfolio",
      home_featured_title: "Uitgelicht werk",
      home_see_more: "Bekijk meer",

      work_hero_title: "Sport<br><span class=\"thin\">Portfolio</span>",
      work_hero_subtitle: "Een selectie van sportmomenten uit mijn portfolio.",
      work_section_title: "Wedstrijden, Teammomenten & Actie",

      about_story_title: "Mijn verhaal",
      about_p1:
        "Ik ben Fabian, 16 jaar, en ik fotografeer het liefst sport. Voor mij gaat fotografie niet alleen om een mooi beeld, maar om het gevoel van het moment: focus, snelheid, spanning en emotie.",
      about_p2:
        "Met mijn Canon EOS R7 en EF 70-200 f/2.8 leg ik atleten en teams vast tijdens wedstrijden, trainingen en evenementen. Mijn stijl is strak, krachtig en minimalistisch, met veel aandacht voor timing, compositie en licht.",
      about_p3:
        "Op deze website laat ik in mijn digitale portfolio zien hoe ik me als fotograaf ontwikkel. Mijn doel is om van deze hobby professioneel werk in de sportwereld te maken, zonder mijn passie voor fotografie te verliezen.",

      contact_hero_title: "Plan je<br><span class=\"thin\">Sportshoot</span>",
      contact_hero_subtitle:
        "Voor wedstrijden, teams en sportfotografie kun je me rechtstreeks bereiken.",
      contact_intro_title: "Contact",
      contact_intro_text:
        "Ik sta open voor creatieve samenwerkingen op het gebied van sportfotografie voor clubs, atleten en evenementen. Stuur gerust een bericht; ik reageer zo snel mogelijk.",
      contact_email: "E-mail",
      contact_instagram: "Instagram",
      contact_location: "Locatie",
      contact_location_value: "Nederland / internationaal op aanvraag",
      recognition_kicker: "Mijn erkenningen",
      recognition_title: "In de schijnwerpers",
      recognition_event_label: "Evenementfotografie",
      recognition_event_name: "NK Turnen",
      recognition_event_detail: "Officiële evenementfotograaf · Rotterdam Ahoy",
      recognition_platform_label: "Platform",
      recognition_platform_detail: "Uitgelicht op de officiële PicFee-pagina",

      instagram_follow: "Volg mij op Instagram",
      footer_text: "\u00a9 2026 Fabian Mes. Alle foto's zijn van mij. Alle rechten voorbehouden.",
      ig_avatar_alt: "Instagram profielfoto van Fabian",
      portrait_alt: "Portretfoto van Fabian Mes",

      notfound_heading: "404",
      notfound_text:
        "Deze pagina bestaat niet (meer). Ga terug naar de startpagina om verder te kijken.",
      notfound_cta: "Terug naar de startpagina",
    },
    en: {
      nav_home: "Home",
      nav_portfolio: "Portfolio",
      nav_about: "About",
      nav_contact: "Contact",
      menu_open: "Open menu",
      menu_close: "Close menu",
      lang_toggle: "NL",

      home_hero_title: "Sports<br><span class=\"thin\">Photography</span>",
      home_hero_subtitle: "Action, emotion, and decisive moments captured.",
      home_hero_cta: "View portfolio",
      home_featured_title: "Featured work",
      home_see_more: "See more",

      work_hero_title: "Sports<br><span class=\"thin\">Portfolio</span>",
      work_hero_subtitle: "A selection of sports moments from my portfolio.",
      work_section_title: "Matches, Team Moments & Action",

      about_story_title: "My story",
      about_p1:
        "I am Fabian, 16 years old, and I mainly photograph sports. For me, photography is not just about a good image, but about the feeling of the moment: focus, speed, intensity, and emotion.",
      about_p2:
        "With my Canon EOS R7 and EF 70-200 f/2.8, I capture athletes and teams during matches, training sessions, and events. My style is clean, powerful, and minimal, with strong attention to timing, composition, and light.",
      about_p3:
        "This website is my digital portfolio, where I share my development as a photographer. My goal is to turn this hobby into professional work in sports while keeping my passion for photography.",

      contact_hero_title: "Book your<br><span class=\"thin\">Sports Shoot</span>",
      contact_hero_subtitle:
        "For matches, teams, and sports photography, feel free to contact me directly.",
      contact_intro_title: "Contact",
      contact_intro_text:
        "I am open to creative sports photography collaborations with clubs, athletes, and event organisers. Feel free to send me a message; I will reply as soon as possible.",
      contact_email: "Email",
      contact_instagram: "Instagram",
      contact_location: "Location",
      contact_location_value: "Netherlands / international on request",
      recognition_kicker: "Selected work",
      recognition_title: "Featured at",
      recognition_event_label: "Event photography",
      recognition_event_name: "Dutch Gymnastics Championships",
      recognition_event_detail: "Official event photographer · Rotterdam Ahoy",
      recognition_platform_label: "Platform",
      recognition_platform_detail: "Featured on PicFee's official page",

      instagram_follow: "Follow me on Instagram",
      footer_text: "\u00a9 2026 Fabian Mes. All photos are mine. All rights reserved.",
      ig_avatar_alt: "Fabian Instagram profile photo",
      portrait_alt: "Portrait of Fabian Mes",

      notfound_heading: "404",
      notfound_text:
        "This page could not be found. Return to the homepage to continue browsing.",
      notfound_cta: "Back to the homepage",
    },
  };

  function getInitialLang() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (SUPPORTED_LANGS.includes(stored)) {
      return stored;
    }
    const pageLang = document.documentElement.lang;
    return SUPPORTED_LANGS.includes(pageLang) ? pageLang : DEFAULT_LANG;
  }

  function setTextContent(lang) {
    const dict = translations[lang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.dataset.i18nHtml;
      if (dict[key]) {
        el.innerHTML = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      const mappings = el.dataset.i18nAttr.split(";");
      mappings.forEach((mapping) => {
        const [attr, key] = mapping.split(":");
        if (attr && key && dict[key]) {
          el.setAttribute(attr.trim(), dict[key]);
        }
      });
    });

    const titleKey = `title${lang.charAt(0).toUpperCase()}${lang.slice(1)}`;
    const title = document.documentElement.dataset[titleKey];
    if (title) {
      document.title = title;
    }
  }

  function applyLanguage(lang) {
    document.documentElement.lang = lang;
    localStorage.setItem(STORAGE_KEY, lang);
    setTextContent(lang);
    document.dispatchEvent(new CustomEvent("site:languagechange", { detail: { lang } }));
  }

  function initToggle() {
    const button = document.querySelector("[data-lang-toggle]");
    if (!button) return;

    button.addEventListener("click", () => {
      const next = document.documentElement.lang === "nl" ? "en" : "nl";
      applyLanguage(next);
    });
  }

  applyLanguage(getInitialLang());
  initToggle();
})();
