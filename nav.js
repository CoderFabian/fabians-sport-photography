(() => {
  const header = document.querySelector("header");
  if (!header) {
    return;
  }

  const toggle = header.querySelector(".mobile-menu-toggle");
  const nav = header.querySelector("nav");
  const overlay = header.querySelector(".menu-overlay");
  const links = header.querySelectorAll("nav a");

  if (!toggle || !nav || !overlay) {
    return;
  }

  function setMenu(open) {
    document.body.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  }

  toggle.addEventListener("click", () => {
    const open = !document.body.classList.contains("nav-open");
    setMenu(open);
  });

  overlay.addEventListener("click", () => {
    setMenu(false);
  });

  links.forEach((link) => {
    link.addEventListener("click", () => {
      setMenu(false);
    });
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 900) {
      setMenu(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMenu(false);
    }
  });
})();
