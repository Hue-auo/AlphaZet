(function () {
  "use strict";

  var COPY = {
    "zh-Hant": {
      pageTitle: "AlphaBook | 無限響應工作室",
      toolbarAria: "AlphaBook 工具列",
      studioName: "無限響應工作室",
      backHome: "返回工作檯",
      badge: "手寫筆記",
      lead: "以紙本閱讀與低干擾手寫為核心的數位筆記工具，保留平靜的頁面層次與清楚的結構管理。",
      featuresAria: "特色說明",
      f1Title: "自然書寫與版面",
      f1Desc: "提供點陣與格線紙面，減少介面干擾，讓手寫草圖與筆記整理維持一致的閱讀節奏。",
      f2Title: "本機優先存放",
      f2Desc: "筆記檔案由使用者自行掌握，支援離線閱讀與長期整理。",
      f3Title: "一致的設計語言",
      f3Desc: "採用與工作室其他作品相同的分頁列、單一工具列與浮動屬性條，降低切換學習成本。",
      f4Title: "深淺色介面",
      f4Desc: "配合不同環境光線調整紙面與冰川藍對比，長時間書寫仍保持清晰。",
      footerNote: "僅使用本機資源，不建立外部連線。",
      themeDark: "深色",
      themeLight: "淺色",
      langLabel: "English",
      langCode: "en"
    },
    en: {
      pageTitle: "AlphaBook | Infinite Response Studio",
      toolbarAria: "AlphaBook toolbar",
      studioName: "Infinite Response Studio",
      backHome: "Back to Workbench",
      badge: "Handwritten notes",
      lead: "A focused digital notebook built around paper-like clarity, quiet page hierarchy, and structured organization.",
      featuresAria: "Features",
      f1Title: "Calm writing surface",
      f1Desc: "Dot-grid and ruled paper surfaces keep visual noise low so sketches and notes read with steady rhythm.",
      f2Title: "Local-first storage",
      f2Desc: "Your notebooks remain under your control on your own device for offline reading and long-term archiving.",
      f3Title: "Unified studio interface",
      f3Desc: "Shares the same tab bar, single toolbar, and floating property bar across the studio line.",
      f4Title: "Light and dark clarity",
      f4Desc: "Balanced paper tones and glacier-blue accents adapt comfortably to changing studio lighting.",
      footerNote: "Local assets only. No external connections.",
      themeDark: "Dark",
      themeLight: "Light",
      langLabel: "繁體中文",
      langCode: "zh-Hant"
    }
  };

  var lang = "zh-Hant";
  var theme = "light";

  function readStorage(k) {
    try {
      return window.localStorage.getItem(k);
    } catch (e) {
      return null;
    }
  }

  function writeStorage(k, v) {
    try {
      window.localStorage.setItem(k, v);
    } catch (e) {
      // ignore
    }
  }

  function render() {
    var d = COPY[lang];
    document.documentElement.lang = lang;
    document.documentElement.setAttribute("data-theme", theme);
    document.title = d.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (d[k]) el.textContent = d[k];
    });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var k = el.getAttribute("data-i18n-aria");
      if (d[k]) el.setAttribute("aria-label", d[k]);
    });

    var themeBtn = document.getElementById("ab-theme");
    var themeLabel = document.getElementById("ab-theme-label");
    if (themeBtn) themeBtn.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    if (themeLabel) themeLabel.textContent = theme === "dark" ? d.themeLight : d.themeDark;

    var langBtn = document.getElementById("ab-lang");
    if (langBtn) {
      langBtn.textContent = d.langLabel;
      langBtn.setAttribute("lang", d.langCode);
    }

    var backHref = "index.html?lang=" + encodeURIComponent(lang);
    var backLink = document.getElementById("ab-back-link");
    var homeLink = document.getElementById("ab-home-link");
    if (backLink) backLink.setAttribute("href", backHref);
    if (homeLink) homeLink.setAttribute("href", backHref);
  }

  function init() {
    var params = new URLSearchParams(window.location.search);
    var pLang = params.get("lang");
    var sLang = readStorage("ir_studio_lang");
    if (pLang === "en" || pLang === "zh-Hant") {
      lang = pLang;
    } else if (sLang === "en" || sLang === "zh-Hant") {
      lang = sLang;
    }

    var sTheme = readStorage("ir_studio_theme");
    if (sTheme === "dark" || sTheme === "light") {
      theme = sTheme;
    } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      theme = "dark";
    }

    var themeBtn = document.getElementById("ab-theme");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        theme = theme === "dark" ? "light" : "dark";
        writeStorage("ir_studio_theme", theme);
        render();
      });
    }

    var langBtn = document.getElementById("ab-lang");
    if (langBtn) {
      langBtn.addEventListener("click", function () {
        lang = lang === "zh-Hant" ? "en" : "zh-Hant";
        writeStorage("ir_studio_lang", lang);
        render();
      });
    }

    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
