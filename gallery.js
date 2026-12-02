(() => {
  // Kies hier zelf exact 4 uitgelichte foto's voor de homepage.
  // Deze werken nu direct, ook als ze nog niet in ALL_IMAGES staan.
  const FEATURED_WORK = [
    "images/D0AFD5E3-2478-4E8B-B41F-663A9F9DBA0B_1_105_c.jpeg",
    "images/175D82C6-5BC2-4438-B835-9B7BF8B95291_1_105_c.jpeg",
    "images/D3DEA31B-4008-4D6E-9123-DEA1D1F38A3E_1_105_c.jpeg",
    "images/EFC6A192-D986-49EF-B8D6-39394AC83DBB_1_105_c.jpeg",
  ];

  // GitHub Pages-proof: geen directory scan, vaste lijst van bestanden in /images.
  // Voeg hier je nieuwe foto's toe met exact dezelfde bestandsnaam/hoofdletters.
  const ALL_IMAGES = [
    "images/06F6B488-FA88-4F41-BB80-1FDB29A750E8_1_105_c.jpeg",
    "images/0F513D3A-3F74-40FD-8B12-D14D91B63970_1_105_c.jpeg",
    "images/11AAE8DE-A470-4075-9C42-CB71115F4EC1_1_102_o.jpeg",
    "images/12163431-70B8-4F50-8FD2-8F36FEC22D35_1_105_c.jpeg",
    "images/15DEFD9B-B6F2-44C4-B7BB-AAA7D2DF8213_1_105_c.jpeg",
    "images/175D82C6-5BC2-4438-B835-9B7BF8B95291_1_105_c.jpeg",
    "images/23B96D7B-1A71-413E-81C5-69C7EEE1AD13_1_105_c.jpeg",
    "images/413E9A27-FC47-4399-9CB9-8FA7B1ACE79F_1_105_c.jpeg",
    "images/4184F03B-FB10-4DFE-A9E6-F4453DF54048_1_105_c.jpeg",
    "images/5400A20C-B006-49E5-B35E-AD7C3E5FA48A_1_105_c.jpeg",
    "images/55442DF3-6683-437E-A370-1DCEA0CBCAFC_1_105_c.jpeg",
    "images/5772EA40-553C-40AF-A62C-F9354CB511E7_1_105_c.jpeg",
    "images/6024D149-6221-4523-A8AE-4F2B6CC70E44_1_105_c.jpeg",
    "images/64C47EC3-B6D7-4424-9FB3-EB7541E8038B_1_105_c.jpeg",
    "images/74EA0304-D110-4570-9A38-4317D0B49F01_1_105_c.jpeg",
    "images/94097346-ECAD-4745-9BBF-D5F1E3AE1E1D_1_105_c.jpeg",
    "images/961E5B35-4AAD-4961-B3FB-B0331C7F0CDA_1_105_c.jpeg",
    "images/97650B09-3E28-4557-9C06-2C7B024911D9_1_102_a.jpeg",
    "images/99CEF7FD-6807-489C-9B0C-E5391D8616C0_1_105_c.jpeg",
    "images/B1F63721-8F50-43C0-A59C-D70CD092DED8_1_105_c.jpeg",
    "images/B7671773-52B1-47D8-827B-CE729AA97999_1_105_c.jpeg",
    "images/BAB96D8A-7F61-413A-A620-8C7596F712DE_1_105_c.jpeg",
    "images/BD275AE7-DDE2-4D91-9289-3C0F45EEE6DF_1_105_c.jpeg",
    "images/CA9B6393-F654-44EE-82CF-24CCECA5D2D4_1_105_c.jpeg",
    "images/D0AFD5E3-2478-4E8B-B41F-663A9F9DBA0B_1_105_c.jpeg",
    "images/D3DEA31B-4008-4D6E-9123-DEA1D1F38A3E_1_105_c.jpeg",
    "images/D53EF49B-6010-44B6-BBF3-66F372A94AAD_1_105_c.jpeg",
    "images/DC0DCADA-94D7-40FC-8A56-3F8427AD85F3_1_105_c.jpeg",
    "images/DE9825F3-C173-4401-9E0E-BEA8D5CAC4CE_1_105_c.jpeg",
    "images/E259554B-78C2-4096-B980-C483B7293CEA_1_105_c.jpeg",
    "images/E4CCFB53-2A52-4CB4-8C91-45D56A14D3F1_1_105_c.jpeg",
    "images/EFC6A192-D986-49EF-B8D6-39394AC83DBB_1_105_c.jpeg",
    "images/F186BE68-7203-4258-9EA6-0332202DABCD_1_105_c.jpeg",
    "images/F4BEF834-8FDD-4AF5-B2AB-5FC65C4669B8_1_105_c.jpeg",
    "images/F536F058-BD32-463A-9153-B7246ABD3C35_1_105_c.jpeg",
    "images/F92FF1C3-1F4F-4214-AB30-1E7E963101CF_1_105_c.jpeg",
    "images/cahaha.jpeg",
    "images/header.jpeg",
    "images/hero.jpeg",
    "images/jermain.jpeg",
    "images/1C8E41B7-96C5-44C7-80E8-E2D8A42123B1_1_105_c.jpeg",
  ];

  function basename(path) {
    const clean = path.split("?")[0].split("#")[0];
    return clean.substring(clean.lastIndexOf("/") + 1);
  }

  function unique(list) {
    return [...new Set(list)];
  }

  function photoLabels(src) {
    return photoLabelsForLanguage(src, document.documentElement.lang);
  }

  function photoLabelsForLanguage(src, lang) {
    const english = lang === "en";
    const filename = basename(src);
    return {
      action: english ? "View photo full size" : "Bekijk sportfoto op groot formaat",
      alt: `${english ? "Sports photo" : "Sportfoto"}: ${filename}`,
    };
  }

  function getWorkHeroFilename() {
    const hero = document.querySelector(".page-hero-work");
    if (!hero) return "";
    const bg = getComputedStyle(hero).backgroundImage || "";
    const match = bg.match(/url\((['"]?)(.*?)\1\)/i);
    if (!match || !match[2]) return "";
    return basename(match[2]);
  }

  function fillHomeWork(images) {
    const grid = document.querySelector(".home-work-grid[data-auto-home]");
    if (!grid || images.length === 0) return;

    const picks = FEATURED_WORK.slice(0, 4);

    grid.innerHTML = picks
      .map((src) => {
        const labels = photoLabels(src);
        return `
      <button class="home-work-item photo-open" type="button" data-photo-src="${src}" aria-label="${labels.action}">
        <img src="${src}" alt="${labels.alt}" draggable="false" loading="lazy" decoding="async" onerror="this.closest('button').remove()">
      </button>`;
      })
      .join("");
  }

  function fillWorkGrid(images) {
    const workGrid = document.querySelector(".work-photo-grid[data-auto-work]");
    if (!workGrid) return;

    const heroFilename = getWorkHeroFilename();
    const filtered = unique(images).filter((src) => basename(src) !== heroFilename);

    workGrid.innerHTML = filtered
      .map((src) => {
        const labels = photoLabels(src);
        return `
      <figure class="work-photo-item">
        <button class="photo-open" type="button" data-photo-src="${src}" aria-label="${labels.action}">
          <img src="${src}" alt="${labels.alt}" draggable="false" loading="lazy" decoding="async" onerror="this.closest('figure').remove()">
        </button>
      </figure>`;
      })
      .join("");
  }

  function initPhotoViewer() {
    const dialog = document.createElement("dialog");
    dialog.className = "photo-viewer";
    dialog.innerHTML = `
      <button class="photo-viewer-close" type="button">×</button>
      <button class="photo-viewer-nav photo-viewer-prev" type="button">‹</button>
      <figure class="photo-viewer-figure">
        <img class="photo-viewer-image" alt="" draggable="false">
        <figcaption class="photo-viewer-count" aria-live="polite"></figcaption>
      </figure>
      <button class="photo-viewer-nav photo-viewer-next" type="button">›</button>`;
    document.body.append(dialog);

    document.addEventListener("contextmenu", (event) => {
      if (event.target instanceof Element && event.target.closest(".photo-open, .photo-viewer")) {
        event.preventDefault();
      }
    });
    document.addEventListener("dragstart", (event) => {
      if (event.target instanceof HTMLImageElement && event.target.closest(".photo-open, .photo-viewer")) {
        event.preventDefault();
      }
    });

    const image = dialog.querySelector(".photo-viewer-image");
    const count = dialog.querySelector(".photo-viewer-count");
    const closeButton = dialog.querySelector(".photo-viewer-close");
    const previousButton = dialog.querySelector(".photo-viewer-prev");
    const nextButton = dialog.querySelector(".photo-viewer-next");
    let photos = [];
    let activeIndex = 0;
    let lastTrigger = null;

    function showPhoto(index) {
      activeIndex = (index + photos.length) % photos.length;
      const photo = photos[activeIndex];
      image.src = photo.dataset.photoSrc;
      image.alt = photo.querySelector("img")?.alt || (document.documentElement.lang === "en" ? "Sports photo" : "Sportfoto");
      count.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(photos.length).padStart(2, "0")}`;
    }

    function updateLanguage(lang) {
      const english = lang === "en";
      dialog.setAttribute("aria-label", english ? "Photo viewer" : "Fotoviewer");
      closeButton.setAttribute("aria-label", english ? "Close photo" : "Sluit foto");
      previousButton.setAttribute("aria-label", english ? "Previous photo" : "Vorige foto");
      nextButton.setAttribute("aria-label", english ? "Next photo" : "Volgende foto");
      document.querySelectorAll(".photo-open").forEach((button) => {
        const labels = photoLabelsForLanguage(button.dataset.photoSrc, lang);
        button.setAttribute("aria-label", labels.action);
        const thumbnail = button.querySelector("img");
        if (thumbnail) thumbnail.alt = labels.alt;
      });
    }

    updateLanguage(document.documentElement.lang);
    document.addEventListener("site:languagechange", (event) => updateLanguage(event.detail.lang));

    function openPhoto(button) {
      photos = [...document.querySelectorAll(".photo-open")];
      activeIndex = photos.indexOf(button);
      lastTrigger = button;
      showPhoto(activeIndex);
      dialog.showModal();
    }

    document.addEventListener("click", (event) => {
      const button = event.target.closest(".photo-open");
      if (button) openPhoto(button);
    });

    closeButton.addEventListener("click", () => dialog.close());
    previousButton.addEventListener("click", () => showPhoto(activeIndex - 1));
    nextButton.addEventListener("click", () => showPhoto(activeIndex + 1));
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", () => lastTrigger?.focus());
    document.addEventListener("keydown", (event) => {
      if (!dialog.open) return;
      if (event.key === "ArrowLeft") showPhoto(activeIndex - 1);
      if (event.key === "ArrowRight") showPhoto(activeIndex + 1);
    });
  }

  async function initGalleries() {
    let uploadedImages = [];
    try {
      const response = await fetch("/.netlify/functions/gallery", { headers: { Accept: "application/json" } });
      if (response.ok) {
        const data = await response.json();
        uploadedImages = Array.isArray(data.images) ? data.images.map((image) => image.url) : [];
      }
    } catch (error) {
      // The static portfolio still works on GitHub Pages and during local preview.
    }
    const images = unique([...FEATURED_WORK, ...ALL_IMAGES, ...uploadedImages]);
    if (images.length === 0) {
      return;
    }

    fillWorkGrid(images);
    fillHomeWork(images);
    initPhotoViewer();
  }

  initGalleries();
})();
