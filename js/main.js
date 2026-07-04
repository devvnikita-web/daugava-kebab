(function () {
  const STORAGE_KEY = "kd-lang";
  const supportedLangs = ["lv", "en", "ru"];
  let currentLang = localStorage.getItem(STORAGE_KEY) || "lv";
  if (!supportedLangs.includes(currentLang)) currentLang = "lv";
  let activeCategory = CATEGORIES[0].id;

  function applyConfig() {
    document.querySelectorAll("[data-bolt-link]").forEach((el) => {
      el.href = SITE_CONFIG.boltUrl;
    });
    document.querySelectorAll("[data-config-phone]").forEach((el) => {
      el.textContent = SITE_CONFIG.phone;
      if (el.tagName === "A") el.href = SITE_CONFIG.phoneHref;
    });
    document.querySelectorAll("[data-config-email]").forEach((el) => {
      el.textContent = SITE_CONFIG.email;
      if (el.tagName === "A") el.href = "mailto:" + SITE_CONFIG.email;
    });
    document.querySelectorAll("[data-config-address]").forEach((el) => {
      el.textContent = SITE_CONFIG.addressText;
    });
    document.querySelectorAll("[data-config-instagram]").forEach((el) => {
      el.href = SITE_CONFIG.instagram;
    });
    document.querySelectorAll("[data-config-facebook]").forEach((el) => {
      el.href = SITE_CONFIG.facebook;
    });
    const mapFrame = document.querySelector("[data-map-embed]");
    if (mapFrame) mapFrame.src = SITE_CONFIG.mapEmbedSrc;
    const mapLink = document.querySelector("[data-map-link]");
    if (mapLink) mapLink.href = SITE_CONFIG.mapLinkSrc;
  }

  function applyLanguage(lang) {
    currentLang = supportedLangs.includes(lang) ? lang : "lv";
    localStorage.setItem(STORAGE_KEY, currentLang);
    document.documentElement.lang = currentLang;

    const dict = UI_TEXT[currentLang];
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll(".lang-switch__btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.lang === currentLang);
      btn.setAttribute("aria-pressed", btn.dataset.lang === currentLang ? "true" : "false");
    });

    renderCategoryTabs();
    renderMenuItems();
  }

  function renderCategoryTabs() {
    const tabsEl = document.querySelector("[data-menu-tabs]");
    if (!tabsEl) return;
    tabsEl.innerHTML = "";
    CATEGORIES.forEach((cat) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "menu-tab" + (cat.id === activeCategory ? " is-active" : "");
      btn.textContent = cat.name[currentLang];
      btn.dataset.category = cat.id;
      btn.addEventListener("click", () => {
        activeCategory = cat.id;
        renderCategoryTabs();
        renderMenuItems();
      });
      tabsEl.appendChild(btn);
    });
  }

  function formatPrice(price) {
    return price.toFixed(2).replace(".", ",") + " €";
  }

  function renderMenuItems() {
    const gridEl = document.querySelector("[data-menu-grid]");
    if (!gridEl) return;
    gridEl.innerHTML = "";
    const items = MENU_ITEMS.filter((item) => item.category === activeCategory);
    items.forEach((item) => {
      const card = document.createElement("article");
      card.className = "menu-card";
      const popularBadge = item.popular
        ? `<span class="menu-card__badge">${UI_TEXT[currentLang].menu_popular}</span>`
        : "";
      card.innerHTML = `
        ${popularBadge}
        <h3 class="menu-card__name">${item.name[currentLang]}</h3>
        <span class="menu-card__price">${formatPrice(item.price)}</span>
      `;
      gridEl.appendChild(card);
    });
  }

  function setupLangSwitch() {
    document.querySelectorAll(".lang-switch__btn").forEach((btn) => {
      btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
    });
  }

  function setupMobileNav() {
    const toggle = document.querySelector("[data-nav-toggle]");
    const menu = document.querySelector("[data-nav-menu]");
    if (!toggle || !menu) return;
    toggle.addEventListener("click", () => {
      const isOpen = menu.classList.toggle("is-open");
      toggle.classList.toggle("is-open", isOpen);
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menu.classList.remove("is-open");
        toggle.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  function setupHeaderScrollState() {
    const header = document.querySelector("[data-site-header]");
    if (!header) return;
    const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 12);
    document.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function setupYear() {
    const yearEl = document.querySelector("[data-year]");
    if (yearEl) yearEl.textContent = new Date().getFullYear();
  }

  document.addEventListener("DOMContentLoaded", () => {
    applyConfig();
    setupLangSwitch();
    setupMobileNav();
    setupHeaderScrollState();
    setupYear();
    applyLanguage(currentLang);
  });
})();
