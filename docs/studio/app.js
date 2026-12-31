(function () {
  "use strict";

  var STORAGE_KEYS = {
    lang: "ir_studio_lang",
    theme: "ir_studio_theme",
    light: "ir_studio_light",
    view: "ir_studio_view"
  };

  var I18N = {
    "zh-Hant": {
      pageTitle: "無限響應工作室 | 工作檯",
      skipToMain: "跳至主要內容",
      viewModeAria: "檢視模式",
      tabWorkbench: "工作檯",
      tabList: "清單",
      toolbarAria: "工作室工具列",
      studioName: "無限響應工作室",
      studioSub: "工作檯與作品目錄",
      themeDark: "深色",
      themeLight: "淺色",
      langToggle: "English",
      langToggleCode: "en",
      svgTitle: "無限響應工作室工作檯",
      svgDesc: "一張安靜的建築感工作檯，擺放 AlphaZet 與其附屬手機 App AlphaConnect、手寫筆記 AlphaBook，以及四件標示為開發中的工具：AlphaEdit、AlphaFlow、AlphaWave 與 AlphaDesign。",
      trayLabel: "開發中",
      propBarAria: "工作檯屬性與光線控制",
      propInspect: "目前項目",
      propDefault: "滑過或聚焦檯上物品以檢視",
      propLight: "光線",
      lightGroupAria: "日夜光線切換",
      lightAuto: "自動",
      lightMorning: "晨光",
      lightDay: "日間",
      lightDusk: "黃昏",
      lightNight: "夜間",
      searchLabel: "搜尋作品",
      searchPlaceholder: "搜尋名稱、類型或說明",
      filterAria: "狀態篩選",
      filterAll: "全部",
      filterLive: "已發表",
      filterDev: "開發中",
      listEmpty: "找不到符合條件的作品。",
      footerBrand: "無限響應工作室",
      footerNote: "僅使用本機資源，不建立外部連線。",
      statusLive: "已發表",
      statusCompanion: "AlphaZet 附屬 App",
      statusDev: "開發中",
      actionOpen: "前往頁面",
      actionOpenAlphaZet: "前往 AlphaZet 頁面",
      actionDevDisabled: "尚未開放頁面",
      announceDev: "目前為開發中，尚未建立頁面。",
      layoutNames: {
        desktop: "桌面構圖",
        tablet: "平板構圖",
        mobile: "手機構圖"
      }
    },
    en: {
      pageTitle: "Infinite Response Studio | Workbench",
      skipToMain: "Skip to main content",
      viewModeAria: "View mode",
      tabWorkbench: "Workbench",
      tabList: "Directory",
      toolbarAria: "Studio toolbar",
      studioName: "Infinite Response Studio",
      studioSub: "Workbench and catalog",
      themeDark: "Dark",
      themeLight: "Light",
      langToggle: "繁體中文",
      langToggleCode: "zh-Hant",
      svgTitle: "Infinite Response Studio Workbench",
      svgDesc: "A quiet architectural workbench featuring AlphaZet with its companion phone app AlphaConnect, handwritten notebook AlphaBook, and four tools in development: AlphaEdit, AlphaFlow, AlphaWave, and AlphaDesign.",
      trayLabel: "IN DEVELOPMENT",
      propBarAria: "Workbench properties and lighting controls",
      propInspect: "Selected",
      propDefault: "Hover or focus an item on the workbench",
      propLight: "Light",
      lightGroupAria: "Day and night lighting",
      lightAuto: "Auto",
      lightMorning: "Morning",
      lightDay: "Day",
      lightDusk: "Dusk",
      lightNight: "Night",
      searchLabel: "Search works",
      searchPlaceholder: "Search by name, category, or summary",
      filterAria: "Status filter",
      filterAll: "All",
      filterLive: "Available",
      filterDev: "In development",
      listEmpty: "No matching works found.",
      footerBrand: "Infinite Response Studio",
      footerNote: "Local assets only. No external connections.",
      statusLive: "Available",
      statusCompanion: "AlphaZet companion",
      statusDev: "In development",
      actionOpen: "Open page",
      actionOpenAlphaZet: "Open AlphaZet page",
      actionDevDisabled: "Page not yet available",
      announceDev: "is currently in development and does not have a page yet.",
      layoutNames: {
        desktop: "DESKTOP",
        tablet: "TABLET",
        mobile: "MOBILE"
      }
    }
  };

  var ITEMS = {
    alphazet: {
      id: "alphazet",
      name: "AlphaZet",
      status: "live",
      standalone: true,
      href: {
        "zh-Hant": "../網站/index.zh.html",
        en: "../網站/index.html"
      },
      category: {
        "zh-Hant": "電腦上的 AI 工作台",
        en: "Desktop AI workbench"
      },
      summary: {
        "zh-Hant": "在電腦上整合多家 AI、程式碼編輯與本機專業軟體串接的工作台。",
        en: "A desktop workbench uniting multiple AIs, code editing, and local software automation."
      },
      companionId: "alphaconnect"
    },
    alphaconnect: {
      id: "alphaconnect",
      name: "AlphaConnect",
      status: "companion",
      standalone: false,
      href: {
        "zh-Hant": "../網站/index.zh.html",
        en: "../網站/index.html"
      },
      category: {
        "zh-Hant": "AlphaZet 附屬手機 App",
        en: "Companion mobile app for AlphaZet"
      },
      summary: {
        "zh-Hant": "AlphaZet 的附屬 App，透過手機操作自己的電腦，需搭配 AlphaZet 使用，無法單獨運作。",
        en: "A companion app for AlphaZet that controls your computer from your phone. Requires AlphaZet and cannot be used standalone."
      }
    },
    alphabook: {
      id: "alphabook",
      name: "AlphaBook",
      status: "live",
      standalone: true,
      href: {
        "zh-Hant": "alphabook.html?lang=zh-Hant",
        en: "alphabook.html?lang=en"
      },
      category: {
        "zh-Hant": "手寫筆記",
        en: "Handwritten notes"
      },
      summary: {
        "zh-Hant": "以紙本閱讀與低干擾手寫為核心的數位筆記工具。",
        en: "A focused digital notebook built around paper-like clarity and handwriting."
      }
    },
    alphaedit: {
      id: "alphaedit",
      name: "AlphaEdit",
      status: "dev",
      standalone: true,
      href: null,
      category: {
        "zh-Hant": "修圖",
        en: "Image editing"
      },
      summary: {
        "zh-Hant": "針對靜態影像編修與色彩調整設計的桌面修圖工具。",
        en: "A desktop image editor focused on precise retouching and tone control."
      }
    },
    alphaflow: {
      id: "alphaflow",
      name: "AlphaFlow",
      status: "dev",
      standalone: true,
      href: null,
      category: {
        "zh-Hant": "影片",
        en: "Video editing"
      },
      summary: {
        "zh-Hant": "面向時間軸剪輯與影音工作流的影片製作工具。",
        en: "A timeline-based video editing tool built for clean post-production workflows."
      }
    },
    alphawave: {
      id: "alphawave",
      name: "AlphaWave",
      status: "dev",
      standalone: true,
      href: null,
      category: {
        "zh-Hant": "音樂",
        en: "Music and audio"
      },
      summary: {
        "zh-Hant": "專注於編曲、錄音與音訊處理的音樂工作工具。",
        en: "An audio and music creation tool for arrangement, recording, and sound shaping."
      }
    },
    alphadesign: {
      id: "alphadesign",
      name: "AlphaDesign",
      status: "dev",
      standalone: true,
      href: null,
      category: {
        "zh-Hant": "設計",
        en: "Design"
      },
      summary: {
        "zh-Hant": "用於版面配置、向量繪製與設計系統整理的設計工具。",
        en: "A vector and layout tool for interface composition and design systems."
      }
    }
  };

  var LIST_ORDER = [
    "alphazet",
    "alphabook",
    "alphaedit",
    "alphaflow",
    "alphawave",
    "alphadesign"
  ];

  /* Three distinct compositions: Desktop wide bench, Tablet two-tier bench, Mobile vertical station */
  var LAYOUTS = {
    desktop: {
      viewBox: "0 0 1200 680",
      wall: { x: 0, y: 0, width: 1200, height: 112 },
      seam: { x1: 0, y1: 112, x2: 1200, y2: 112 },
      desk: { x: 0, y: 112, width: 1200, height: 568 },
      front: { x: 0, y: 658, width: 1200, height: 22 },
      mat: { x: 72, y: 156, width: 546, height: 432 },
      linkPath: "M 476 340 L 502 340",
      tray: { x: 654, y: 148, width: 484, height: 162 },
      trayLabel: { x: 672, y: 170 },
      lamp: { cx: 340, cy: 270, rx: 380, ry: 260 },
      ambient: { width: 1200, height: 680 },
      beams: {
        morning: "0,0 440,0 820,680 0,680",
        day: "0,0 520,0 740,680 0,680",
        dusk: "0,0 410,0 860,680 0,680",
        night: "0,0 320,0 560,680 0,680"
      },
      slots: {
        alphazet: "translate(96, 178) scale(1)",
        alphaconnect: "translate(504, 248) scale(1)",
        alphabook: "translate(668, 348) scale(1)",
        alphaedit: "translate(676, 182) scale(0.92)",
        alphaflow: "translate(792, 182) scale(0.92)",
        alphawave: "translate(908, 182) scale(0.92)",
        alphadesign: "translate(1024, 182) scale(0.92)"
      }
    },
    tablet: {
      viewBox: "0 0 760 830",
      wall: { x: 0, y: 0, width: 760, height: 78 },
      seam: { x1: 0, y1: 78, x2: 760, y2: 78 },
      desk: { x: 0, y: 78, width: 760, height: 752 },
      front: { x: 0, y: 808, width: 760, height: 22 },
      mat: { x: 48, y: 102, width: 664, height: 356 },
      linkPath: "M 454 274 L 512 274",
      tray: { x: 410, y: 482, width: 302, height: 308 },
      trayLabel: { x: 428, y: 504 },
      lamp: { cx: 280, cy: 250, rx: 320, ry: 240 },
      ambient: { width: 760, height: 830 },
      beams: {
        morning: "0,0 340,0 600,830 0,830",
        day: "0,0 380,0 540,830 0,830",
        dusk: "0,0 310,0 620,830 0,830",
        night: "0,0 240,0 410,830 0,830"
      },
      slots: {
        alphazet: "translate(82, 118) scale(0.82)",
        alphaconnect: "translate(528, 184) scale(0.98)",
        alphabook: "translate(46, 514) scale(0.92)",
        alphaedit: "translate(432, 518) scale(1.00)",
        alphaflow: "translate(572, 518) scale(1.00)",
        alphawave: "translate(432, 656) scale(1.00)",
        alphadesign: "translate(572, 656) scale(1.00)"
      }
    },
    mobile: {
      viewBox: "0 0 420 974",
      wall: { x: 0, y: 0, width: 420, height: 44 },
      seam: { x1: 0, y1: 44, x2: 420, y2: 44 },
      desk: { x: 0, y: 44, width: 420, height: 930 },
      front: { x: 0, y: 954, width: 420, height: 20 },
      mat: { x: 16, y: 62, width: 388, height: 302 },
      linkPath: "M 296 206 L 318 206",
      tray: { x: 16, y: 632, width: 388, height: 306 },
      trayLabel: { x: 32, y: 654 },
      lamp: { cx: 170, cy: 190, rx: 220, ry: 210 },
      ambient: { width: 420, height: 974 },
      beams: {
        morning: "0,0 220,0 360,974 0,974",
        day: "0,0 250,0 330,974 0,974",
        dusk: "0,0 200,0 370,974 0,974",
        night: "0,0 160,0 260,974 0,974"
      },
      slots: {
        alphazet: "translate(24, 76) scale(0.70)",
        alphaconnect: "translate(316, 138) scale(0.82)",
        alphabook: "translate(34, 386) scale(0.94)",
        alphaedit: "translate(48, 666) scale(1.00)",
        alphaflow: "translate(232, 666) scale(1.00)",
        alphawave: "translate(48, 804) scale(1.00)",
        alphadesign: "translate(232, 804) scale(1.00)"
      }
    }
  };

  var state = {
    lang: "zh-Hant",
    theme: "light",
    lightMode: "auto",
    resolvedLight: "day",
    view: "workbench",
    layout: "desktop",
    filter: "all",
    query: "",
    activeItemId: null,
    touchPinnedId: null
  };

  function safeReadStorage(key) {
    try {
      return window.localStorage.getItem(key);
    } catch (err) {
      return null;
    }
  }

  function safeWriteStorage(key, value) {
    try {
      window.localStorage.setItem(key, value);
    } catch (err) {
      // Ignore storage errors in restricted local contexts
    }
  }

  function getClockLightPhase(date) {
    var hour = date.getHours();
    if (hour >= 6 && hour < 11) return "morning";
    if (hour >= 11 && hour < 17) return "day";
    if (hour >= 17 && hour < 20) return "dusk";
    return "night";
  }

  function formatClock(date) {
    var hh = String(date.getHours()).padStart(2, "0");
    var mm = String(date.getMinutes()).padStart(2, "0");
    return hh + ":" + mm;
  }

  function detectLayout() {
    var w = window.innerWidth;
    if (w < 640) return "mobile";
    if (w < 1024) return "tablet";
    return "desktop";
  }

  function setAttrs(el, attrs) {
    if (!el) return;
    Object.keys(attrs).forEach(function (k) {
      el.setAttribute(k, String(attrs[k]));
    });
  }

  function applyLayout(force) {
    var nextLayout = detectLayout();
    if (!force && nextLayout === state.layout) return;
    state.layout = nextLayout;

    var cfg = LAYOUTS[nextLayout];
    var svg = document.getElementById("workbench-svg");
    svg.setAttribute("viewBox", cfg.viewBox);

    setAttrs(document.getElementById("arch-wall"), cfg.wall);
    setAttrs(document.getElementById("arch-wall-seam"), cfg.seam);
    setAttrs(document.getElementById("arch-desk"), cfg.desk);
    setAttrs(document.getElementById("arch-desk-front"), cfg.front);
    setAttrs(document.getElementById("arch-mat"), cfg.mat);
    setAttrs(document.getElementById("arch-link-line"), { d: cfg.linkPath });
    setAttrs(document.getElementById("arch-tray"), cfg.tray);
    setAttrs(document.getElementById("arch-tray-label"), cfg.trayLabel);
    setAttrs(document.getElementById("light-lamp"), cfg.lamp);
    setAttrs(document.getElementById("light-ambient"), cfg.ambient);

    Object.keys(cfg.slots).forEach(function (slotKey) {
      var slotEl = svg.querySelector('.wb-slot[data-slot="' + slotKey + '"]');
      if (slotEl) {
        slotEl.setAttribute("transform", cfg.slots[slotKey]);
      }
    });

    updateLightBeam();
    updateLayoutReadout();
    hidePopover();
  }

  function updateLayoutReadout() {
    var el = document.getElementById("layout-readout");
    if (!el) return;
    el.textContent = I18N[state.lang].layoutNames[state.layout];
  }

  function updateLightBeam() {
    var cfg = LAYOUTS[state.layout];
    var beamEl = document.getElementById("light-beam");
    if (beamEl && cfg && cfg.beams[state.resolvedLight]) {
      beamEl.setAttribute("points", cfg.beams[state.resolvedLight]);
    }
  }

  function applyLighting() {
    var now = new Date();
    var resolved = state.lightMode === "auto" ? getClockLightPhase(now) : state.lightMode;
    state.resolvedLight = resolved;
    document.documentElement.setAttribute("data-light", resolved);

    var clockEl = document.getElementById("clock-readout");
    if (clockEl) {
      clockEl.textContent = formatClock(now);
    }

    var pills = document.querySelectorAll(".light-pill");
    pills.forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-light-mode") === state.lightMode ? "true" : "false");
    });

    updateLightBeam();
  }

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    var btn = document.getElementById("btn-theme");
    var label = document.getElementById("theme-label");
    var dict = I18N[state.lang];
    if (btn) {
      btn.setAttribute("aria-pressed", state.theme === "dark" ? "true" : "false");
    }
    if (label) {
      label.textContent = state.theme === "dark" ? dict.themeLight : dict.themeDark;
    }
  }

  function applyLanguage() {
    var dict = I18N[state.lang];
    document.documentElement.lang = state.lang;
    document.title = dict.pageTitle;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-aria");
      if (dict[key]) {
        el.setAttribute("aria-label", dict[key]);
      }
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-placeholder");
      if (dict[key]) {
        el.setAttribute("placeholder", dict[key]);
      }
    });

    var svgTitle = document.getElementById("svg-title");
    var svgDesc = document.getElementById("svg-desc");
    var trayLabel = document.getElementById("arch-tray-label");
    if (svgTitle) svgTitle.textContent = dict.svgTitle;
    if (svgDesc) svgDesc.textContent = dict.svgDesc;
    if (trayLabel) trayLabel.textContent = dict.trayLabel;

    var langBtn = document.getElementById("btn-lang");
    var langLabel = document.getElementById("lang-label");
    if (langBtn) langBtn.setAttribute("lang", dict.langToggleCode);
    if (langLabel) langLabel.textContent = dict.langToggle;

    // Update SVG item hrefs and aria-labels
    document.querySelectorAll(".wb-item").forEach(function (el) {
      var id = el.getAttribute("data-item");
      var item = ITEMS[id];
      if (!item) return;
      var statusText = item.status === "dev"
        ? dict.statusDev
        : item.status === "companion"
          ? dict.statusCompanion
          : dict.statusLive;
      el.setAttribute("aria-label", item.name + " — " + item.category[state.lang] + " (" + statusText + "). " + item.summary[state.lang]);
      if (item.href && el.tagName.toLowerCase() === "a") {
        el.setAttribute("href", item.href[state.lang]);
      }
    });

    applyTheme();
    updateLayoutReadout();
    renderList();

    if (state.activeItemId) {
      var activeEl = document.querySelector('.wb-item[data-item="' + state.activeItemId + '"]');
      if (activeEl) {
        showPopover(state.activeItemId, activeEl, state.touchPinnedId === state.activeItemId);
      }
    } else {
      var propSelected = document.getElementById("prop-selected");
      if (propSelected) propSelected.textContent = dict.propDefault;
    }
  }

  function switchView(nextView) {
    state.view = nextView;
    safeWriteStorage(STORAGE_KEYS.view, nextView);

    var tabs = document.querySelectorAll(".tab-btn");
    tabs.forEach(function (tab) {
      var isSelected = tab.getAttribute("data-view") === nextView;
      tab.setAttribute("aria-selected", isSelected ? "true" : "false");
      tab.setAttribute("tabindex", isSelected ? "0" : "-1");
    });

    var wbPanel = document.getElementById("panel-workbench");
    var listPanel = document.getElementById("panel-list");
    if (wbPanel) wbPanel.hidden = nextView !== "workbench";
    if (listPanel) listPanel.hidden = nextView !== "list";

    if (nextView !== "workbench") {
      hidePopover();
    } else {
      applyLayout(true);
    }
  }

  function announce(text) {
    var sr = document.getElementById("sr-status");
    if (!sr) return;
    sr.textContent = "";
    window.setTimeout(function () {
      sr.textContent = text;
    }, 20);
  }

  function setLinkedGlow(itemId) {
    var svg = document.getElementById("workbench-svg");
    if (!svg) return;
    var linked = itemId === "alphazet" || itemId === "alphaconnect";
    svg.classList.toggle("is-linked-active", linked);
  }

  function showPopover(itemId, targetEl, interactiveMode) {
    var item = ITEMS[itemId];
    var popover = document.getElementById("item-popover");
    var frame = document.getElementById("scene-frame");
    if (!item || !popover || !frame || !targetEl) return;

    state.activeItemId = itemId;
    var dict = I18N[state.lang];

    document.querySelectorAll(".wb-item.is-active").forEach(function (node) {
      node.classList.remove("is-active");
    });
    targetEl.classList.add("is-active");
    setLinkedGlow(itemId);

    var titleEl = document.getElementById("popover-title");
    var badgeEl = document.getElementById("popover-badge");
    var descEl = document.getElementById("popover-desc");
    var actionEl = document.getElementById("popover-action");
    var propSelected = document.getElementById("prop-selected");

    titleEl.textContent = item.name;
    descEl.textContent = item.summary[state.lang];

    badgeEl.className = "status-badge " + (item.status === "dev" ? "is-dev" : "is-live");
    badgeEl.textContent = item.status === "dev"
      ? dict.statusDev
      : item.status === "companion"
        ? dict.statusCompanion
        : dict.statusLive;

    // Clear and rebuild action row safely
    actionEl.textContent = "";
    if (item.href) {
      actionEl.className = "popover-action";
      if (interactiveMode) {
        var link = document.createElement("a");
        link.className = "popover-open-link";
        link.href = item.href[state.lang];
        link.textContent = item.status === "companion" ? dict.actionOpenAlphaZet : dict.actionOpen;
        actionEl.appendChild(link);
      } else {
        var span = document.createElement("span");
        span.textContent = item.status === "companion" ? dict.actionOpenAlphaZet : dict.actionOpen;
        actionEl.appendChild(span);
      }
    } else {
      actionEl.className = "popover-action is-disabled";
      actionEl.textContent = dict.actionDevDisabled;
    }

    if (propSelected) {
      propSelected.textContent = item.name + " · " + item.category[state.lang];
    }

    popover.classList.toggle("is-interactive", Boolean(interactiveMode));
    popover.setAttribute("role", interactiveMode ? "region" : "tooltip");
    popover.setAttribute("aria-hidden", "false");
    popover.classList.add("is-visible");

    // Position arrowed popover relative to scene-frame
    var frameRect = frame.getBoundingClientRect();
    var targetRect = targetEl.getBoundingClientRect();
    var popRect = popover.getBoundingClientRect();

    var centerX = targetRect.left - frameRect.left + targetRect.width / 2;
    var left = Math.round(centerX - popRect.width / 2);
    var minLeft = 10;
    var maxLeft = Math.max(10, Math.round(frameRect.width - popRect.width - 10));
    left = Math.max(minLeft, Math.min(maxLeft, left));

    var spaceAbove = targetRect.top - frameRect.top;
    var placement = spaceAbove >= popRect.height + 16 ? "top" : "bottom";
    var top;
    if (placement === "top") {
      top = Math.round(targetRect.top - frameRect.top - popRect.height - 12);
    } else {
      top = Math.round(targetRect.bottom - frameRect.top + 12);
      var maxTop = Math.round(frameRect.height - popRect.height - 10);
      top = Math.min(maxTop, top);
    }

    popover.setAttribute("data-placement", placement);
    popover.style.left = left + "px";
    popover.style.top = Math.max(8, top) + "px";

    var arrowEl = document.getElementById("popover-arrow");
    if (arrowEl) {
      var arrowLeft = Math.round(centerX - left - 5);
      arrowLeft = Math.max(14, Math.min(Math.round(popRect.width - 24), arrowLeft));
      arrowEl.style.left = arrowLeft + "px";
    }
  }

  function hidePopover() {
    var popover = document.getElementById("item-popover");
    if (popover) {
      popover.classList.remove("is-visible", "is-interactive");
      popover.setAttribute("aria-hidden", "true");
    }
    document.querySelectorAll(".wb-item.is-active").forEach(function (node) {
      node.classList.remove("is-active");
    });
    setLinkedGlow(null);
    state.activeItemId = null;
    state.touchPinnedId = null;

    var propSelected = document.getElementById("prop-selected");
    if (propSelected) {
      propSelected.textContent = I18N[state.lang].propDefault;
    }
  }

  function createSvgIcon(id) {
    var ns = "http://www.w3.org/2000/svg";
    var svg = document.createElementNS(ns, "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("class", "card-icon");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.6");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");

    function add(tag, attrs) {
      var el = document.createElementNS(ns, tag);
      setAttrs(el, attrs);
      svg.appendChild(el);
    }

    if (id === "alphazet") {
      add("rect", { x: 2.5, y: 4, width: 15, height: 11, rx: 1.5 });
      add("line", { x1: 7.5, y1: 19, x2: 12.5, y2: 19 });
      add("line", { x1: 10, y1: 15, x2: 10, y2: 19 });
      add("rect", { x: 18.5, y: 9, width: 3.5, height: 7.5, rx: 0.8 });
    } else if (id === "alphabook") {
      add("path", { d: "M4 5.5 h6.5 a2 2 0 0 1 2 2 v11 a2 2 0 0 0 -2 -2 H4 z" });
      add("path", { d: "M20 5.5 h-6.5 a2 2 0 0 0 -2 2 v11 a2 2 0 0 1 2 -2 H20 z" });
    } else if (id === "alphaedit") {
      add("circle", { cx: 12, cy: 12, r: 7.5 });
      add("circle", { cx: 12, cy: 12, r: 3 });
      add("line", { x1: 12, y1: 4.5, x2: 12, y2: 7 });
    } else if (id === "alphaflow") {
      add("rect", { x: 3.5, y: 4.5, width: 17, height: 4, rx: 1 });
      add("circle", { cx: 12, cy: 15, r: 5 });
      add("circle", { cx: 14, cy: 13.5, r: 1 });
    } else if (id === "alphawave") {
      add("line", { x1: 5, y1: 16, x2: 5, y2: 9 });
      add("line", { x1: 8.5, y1: 16, x2: 8.5, y2: 6.5 });
      add("circle", { cx: 15.5, cy: 12, r: 4.5 });
      add("line", { x1: 15.5, y1: 9.5, x2: 15.5, y2: 12 });
    } else {
      add("rect", { x: 4, y: 4, width: 16, height: 10, rx: 1.5 });
      add("line", { x1: 4, y1: 18.5, x2: 20, y2: 18.5 });
      add("rect", { x: 8, y: 16.5, width: 4, height: 4, rx: 0.5 });
    }

    return svg;
  }

  function matchesSearch(item, q) {
    if (!q) return true;
    var hay = [
      item.name,
      item.category["zh-Hant"],
      item.category.en,
      item.summary["zh-Hant"],
      item.summary.en
    ];
    if (item.companionId && ITEMS[item.companionId]) {
      var comp = ITEMS[item.companionId];
      hay.push(comp.name, comp.category["zh-Hant"], comp.category.en, comp.summary["zh-Hant"], comp.summary.en);
    }
    return hay.join(" ").toLowerCase().indexOf(q) !== -1;
  }

  function renderList() {
    var grid = document.getElementById("card-grid");
    var emptyEl = document.getElementById("list-empty");
    if (!grid || !emptyEl) return;

    var dict = I18N[state.lang];
    var q = state.query.trim().toLowerCase();
    grid.textContent = "";

    var visibleCount = 0;

    LIST_ORDER.forEach(function (id) {
      var item = ITEMS[id];
      if (!item) return;

      if (state.filter === "live" && item.status !== "live") return;
      if (state.filter === "dev" && item.status !== "dev") return;
      if (!matchesSearch(item, q)) return;

      visibleCount += 1;

      var card = document.createElement("article");
      card.className = "work-card " + (item.status === "dev" ? "is-dev" : "is-clickable");

      var body = document.createElement("div");

      var top = document.createElement("div");
      top.className = "card-top";
      top.appendChild(createSvgIcon(item.id));

      var badge = document.createElement("span");
      badge.className = "status-badge " + (item.status === "dev" ? "is-dev" : "is-live");
      badge.textContent = item.status === "dev" ? dict.statusDev : dict.statusLive;
      top.appendChild(badge);
      body.appendChild(top);

      var title = document.createElement("h2");
      title.className = "card-title";
      title.textContent = item.name;
      body.appendChild(title);

      var cat = document.createElement("p");
      cat.className = "card-category";
      cat.textContent = item.category[state.lang];
      body.appendChild(cat);

      var desc = document.createElement("p");
      desc.className = "card-desc";
      desc.textContent = item.summary[state.lang];
      body.appendChild(desc);

      if (item.companionId && ITEMS[item.companionId]) {
        var comp = ITEMS[item.companionId];
        var compBox = document.createElement("div");
        compBox.className = "companion-box";

        var compHead = document.createElement("div");
        compHead.className = "companion-head";

        var compName = document.createElement("span");
        compName.className = "companion-name";
        compName.textContent = comp.name;
        compHead.appendChild(compName);

        var compTag = document.createElement("span");
        compTag.className = "companion-tag";
        compTag.textContent = dict.statusCompanion;
        compHead.appendChild(compTag);

        var compDesc = document.createElement("p");
        compDesc.className = "companion-desc";
        compDesc.textContent = comp.summary[state.lang];

        compBox.appendChild(compHead);
        compBox.appendChild(compDesc);
        body.appendChild(compBox);
      }

      card.appendChild(body);

      var footer = document.createElement("div");
      footer.className = "card-footer";

      if (item.href) {
        var link = document.createElement("a");
        link.className = "card-link";
        link.href = item.href[state.lang];
        link.textContent = dict.actionOpen;
        footer.appendChild(link);
      } else {
        var note = document.createElement("span");
        note.className = "card-disabled-note";
        note.textContent = dict.actionDevDisabled;
        footer.appendChild(note);
      }

      card.appendChild(footer);
      grid.appendChild(card);
    });

    emptyEl.hidden = visibleCount > 0;
  }

  function bindEvents() {
    // Tabs
    var tabButtons = Array.prototype.slice.call(document.querySelectorAll(".tab-btn"));
    tabButtons.forEach(function (btn, idx) {
      btn.addEventListener("click", function () {
        switchView(btn.getAttribute("data-view"));
      });
      btn.addEventListener("keydown", function (e) {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          var nextIdx = e.key === "ArrowRight"
            ? (idx + 1) % tabButtons.length
            : (idx - 1 + tabButtons.length) % tabButtons.length;
          tabButtons[nextIdx].focus();
          switchView(tabButtons[nextIdx].getAttribute("data-view"));
        }
      });
    });

    // Theme toggle
    var themeBtn = document.getElementById("btn-theme");
    if (themeBtn) {
      themeBtn.addEventListener("click", function () {
        state.theme = state.theme === "dark" ? "light" : "dark";
        safeWriteStorage(STORAGE_KEYS.theme, state.theme);
        applyTheme();
      });
    }

    // Language toggle
    var langBtn = document.getElementById("btn-lang");
    if (langBtn) {
      langBtn.addEventListener("click", function () {
        state.lang = state.lang === "zh-Hant" ? "en" : "zh-Hant";
        safeWriteStorage(STORAGE_KEYS.lang, state.lang);
        applyLanguage();
      });
    }

    // Lighting pills in Floating Property Bar
    document.querySelectorAll(".light-pill").forEach(function (pill) {
      pill.addEventListener("click", function () {
        state.lightMode = pill.getAttribute("data-light-mode");
        safeWriteStorage(STORAGE_KEYS.light, state.lightMode);
        applyLighting();
      });
    });

    // Workbench item interactions
    var items = document.querySelectorAll(".wb-item");
    items.forEach(function (el) {
      var id = el.getAttribute("data-item");
      var item = ITEMS[id];
      if (!item) return;

      el.addEventListener("pointerenter", function (e) {
        if (e.pointerType === "touch") return;
        showPopover(id, el, false);
      });

      el.addEventListener("pointerleave", function (e) {
        if (e.pointerType === "touch") return;
        if (document.activeElement !== el) {
          hidePopover();
        }
      });

      el.addEventListener("focus", function () {
        showPopover(id, el, false);
      });

      el.addEventListener("blur", function () {
        if (state.touchPinnedId !== id) {
          hidePopover();
        }
      });

      el.addEventListener("click", function (e) {
        if (!item.href) {
          e.preventDefault();
          state.touchPinnedId = id;
          showPopover(id, el, false);
          announce(item.name + " " + I18N[state.lang].announceDev);
          return;
        }
        // On touch devices, first tap reveals interactive arrowed popover; second tap follows link
        if (window.matchMedia("(hover: none)").matches && state.touchPinnedId !== id) {
          e.preventDefault();
          state.touchPinnedId = id;
          showPopover(id, el, true);
        }
      });

      el.addEventListener("keydown", function (e) {
        if (!item.href && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          showPopover(id, el, false);
          announce(item.name + " " + I18N[state.lang].announceDev);
        }
      });
    });

    // Dismiss popover on Escape or outside tap
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && state.activeItemId) {
        hidePopover();
      }
    });

    document.addEventListener("pointerdown", function (e) {
      if (!state.activeItemId) return;
      var popover = document.getElementById("item-popover");
      if (e.target.closest && (e.target.closest(".wb-item") || (popover && popover.contains(e.target)))) {
        return;
      }
      hidePopover();
    });

    // Search & filter in List mode
    var searchInput = document.getElementById("list-search");
    if (searchInput) {
      searchInput.addEventListener("input", function () {
        state.query = searchInput.value;
        renderList();
      });
    }

    document.querySelectorAll(".filter-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.filter = btn.getAttribute("data-filter");
        document.querySelectorAll(".filter-btn").forEach(function (b) {
          b.setAttribute("aria-pressed", b === btn ? "true" : "false");
        });
        renderList();
      });
    });

    // Responsive layout switching
    var resizePending = false;
    window.addEventListener("resize", function () {
      if (resizePending) return;
      resizePending = true;
      window.requestAnimationFrame(function () {
        resizePending = false;
        applyLayout(false);
      });
    });
  }

  function init() {
    var params = new URLSearchParams(window.location.search);
    var paramLang = params.get("lang");
    var savedLang = safeReadStorage(STORAGE_KEYS.lang);
    if (paramLang === "en" || paramLang === "zh-Hant") {
      state.lang = paramLang;
    } else if (savedLang === "en" || savedLang === "zh-Hant") {
      state.lang = savedLang;
    }

    var savedTheme = safeReadStorage(STORAGE_KEYS.theme);
    if (savedTheme === "dark" || savedTheme === "light") {
      state.theme = savedTheme;
    } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      state.theme = "dark";
    }

    var savedLight = safeReadStorage(STORAGE_KEYS.light);
    if (["auto", "morning", "day", "dusk", "night"].indexOf(savedLight) !== -1) {
      state.lightMode = savedLight;
    }

    var savedView = safeReadStorage(STORAGE_KEYS.view);
    if (savedView === "list" || savedView === "workbench") {
      state.view = savedView;
    }

    bindEvents();
    applyLayout(true);
    applyLighting();
    applyLanguage();
    switchView(state.view);

    // Refresh automatic time-of-day lighting every minute
    window.setInterval(function () {
      if (state.lightMode === "auto") {
        applyLighting();
      }
    }, 60000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
