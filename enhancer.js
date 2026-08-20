(() => {
  "use strict";

  const VERSION = "3.0-test";
  const STORAGE_KEY = "gcEnhancerV3State";

  /* =========================================================
     CLEAN UP AN EARLIER V3 INSTANCE
     ========================================================= */

  if (typeof window.gcEnhancerV3Cleanup === "function") {
    window.gcEnhancerV3Cleanup();
  }

  [
    "gcEnhancerStyle",
    "gcEnhancerOverlay",
    "gcSmartHomePanel",
    "gcEnhancerThemeNav",
    "gcEnhancerStudioNav",
    "gceToast"
  ].forEach(id => document.getElementById(id)?.remove());

  document
    .querySelectorAll(".gc-class-customize-btn")
    .forEach(element => element.remove());

  /* =========================================================
     THEMES
     ========================================================= */

  const THEMES = {
    Default: {
      primary: "#1a73e8",
      hover: "#e8f0fe",
      background: "#f8f9fa",
      surface: "#ffffff",
      text: "#202124",
      muted: "#5f6368",
      onPrimary: "#ffffff"
    },
    Lavender: {
      primary: "#a879cf",
      hover: "#eadcf5",
      background: "#f7f1fb",
      surface: "#fffaff",
      text: "#241629",
      muted: "#6f557a",
      onPrimary: "#ffffff"
    },
    Ocean: {
      primary: "#4f98dc",
      hover: "#dbeeff",
      background: "#eef7ff",
      surface: "#ffffff",
      text: "#10283d",
      muted: "#506b80",
      onPrimary: "#ffffff"
    },
    Mint: {
      primary: "#4faf89",
      hover: "#d8f3e8",
      background: "#effbf5",
      surface: "#ffffff",
      text: "#19352b",
      muted: "#527064",
      onPrimary: "#ffffff"
    },
    Rose: {
      primary: "#dd6d9b",
      hover: "#ffd9e8",
      background: "#fff2f8",
      surface: "#ffffff",
      text: "#472030",
      muted: "#7a5262",
      onPrimary: "#ffffff"
    },
    Sunset: {
      primary: "#e97961",
      hover: "#ffd7cc",
      background: "#fff3ee",
      surface: "#ffffff",
      text: "#4a241c",
      muted: "#7a5b54",
      onPrimary: "#ffffff"
    },
    Lemon: {
      primary: "#d0ad19",
      hover: "#fff4b8",
      background: "#fffbe8",
      surface: "#ffffff",
      text: "#3e3510",
      muted: "#756a2a",
      onPrimary: "#292300"
    },
    Forest: {
      primary: "#4c9853",
      hover: "#d8efd9",
      background: "#edf8ee",
      surface: "#ffffff",
      text: "#173a1b",
      muted: "#4e704f",
      onPrimary: "#ffffff"
    },
    Sky: {
      primary: "#3d9dca",
      hover: "#d9f1fc",
      background: "#eefaff",
      surface: "#ffffff",
      text: "#173342",
      muted: "#557381",
      onPrimary: "#ffffff"
    },
    Violet: {
      primary: "#7759b5",
      hover: "#e3daf4",
      background: "#f3effb",
      surface: "#ffffff",
      text: "#251d3a",
      muted: "#665b7b",
      onPrimary: "#ffffff"
    },
    Coral: {
      primary: "#df6359",
      hover: "#ffd4d0",
      background: "#fff2f1",
      surface: "#ffffff",
      text: "#4a1712",
      muted: "#7d514d",
      onPrimary: "#ffffff"
    },
    Bubblegum: {
      primary: "#d968b8",
      hover: "#ffd7f1",
      background: "#fff0fa",
      surface: "#ffffff",
      text: "#3d1a30",
      muted: "#7c5270",
      onPrimary: "#ffffff"
    },
    Matcha: {
      primary: "#789b54",
      hover: "#e2f1d2",
      background: "#f1f8e9",
      surface: "#ffffff",
      text: "#263719",
      muted: "#607450",
      onPrimary: "#ffffff"
    },
    Arctic: {
      primary: "#5d94c6",
      hover: "#dceeff",
      background: "#eef8ff",
      surface: "#ffffff",
      text: "#16304a",
      muted: "#587185",
      onPrimary: "#ffffff"
    },
    Peach: {
      primary: "#de9a50",
      hover: "#ffe6c9",
      background: "#fff6ec",
      surface: "#ffffff",
      text: "#4b3216",
      muted: "#796143",
      onPrimary: "#ffffff"
    },
    Midnight: {
      primary: "#8ab4f8",
      hover: "#26344f",
      background: "#111827",
      surface: "#1d2433",
      text: "#eef2ff",
      muted: "#b7c2d8",
      onPrimary: "#071428"
    },
    AMOLED: {
      primary: "#8ab4f8",
      hover: "#222222",
      background: "#000000",
      surface: "#111111",
      text: "#ffffff",
      muted: "#c9c9c9",
      onPrimary: "#071428"
    }
  };

  const DAYS = [
    { number: 0, short: "Sun", name: "Sunday" },
    { number: 1, short: "Mon", name: "Monday" },
    { number: 2, short: "Tue", name: "Tuesday" },
    { number: 3, short: "Wed", name: "Wednesday" },
    { number: 4, short: "Thu", name: "Thursday" },
    { number: 5, short: "Fri", name: "Friday" },
    { number: 6, short: "Sat", name: "Saturday" }
  ];

  const WIDGET_NAMES = {
    current: "Current Class",
    upcoming: "Upcoming Classes",
    notes: "Notes",
    calendar: "Google Calendar",
    links: "Quick Links",
    todo: "To-do",
    classes: "Class Shortcuts",
    timer: "Focus Timer"
  };

  const DEFAULT_LAYOUT = {
    current: { enabled: true, x: 1, y: 1, w: 8, h: 2 },
    upcoming: { enabled: true, x: 9, y: 1, w: 4, h: 2 },
    notes: { enabled: true, x: 1, y: 3, w: 4, h: 3 },
    calendar: { enabled: true, x: 5, y: 3, w: 4, h: 2 },
    links: { enabled: true, x: 9, y: 3, w: 4, h: 2 },
    todo: { enabled: false, x: 1, y: 6, w: 3, h: 2 },
    classes: { enabled: false, x: 4, y: 6, w: 6, h: 3 },
    timer: { enabled: false, x: 10, y: 6, w: 3, h: 2 }
  };

  function clone(value) {
    return JSON.parse(JSON.stringify(value));
  }

  function defaultState() {
    return {
      version: VERSION,
      themeName: "Ocean",
      classes: {},
      schedules: {
        0: [],
        1: [],
        2: [],
        3: [],
        4: [],
        5: [],
        6: []
      },
      notes: "",
      quickLinks: [
        {
          title: "Google Calendar",
          url: "https://calendar.google.com"
        },
        {
          title: "Google Drive",
          url: "https://drive.google.com"
        },
        {
          title: "Classroom To-do",
          url: "https://classroom.google.com/a/not-turned-in/all"
        }
      ],
      dashboardEnabled: true,
      layout: clone(DEFAULT_LAYOUT),
      timer: {
        durationMinutes: 25,
        remainingSeconds: 1500,
        running: false,
        targetTime: null
      }
    };
  }

  function loadState() {
    const defaults = defaultState();

    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

      if (!saved || typeof saved !== "object") {
        return defaults;
      }

      return {
        ...defaults,
        ...saved,
        classes: {
          ...defaults.classes,
          ...(saved.classes || {})
        },
        schedules: {
          ...defaults.schedules,
          ...(saved.schedules || {})
        },
        layout: {
          ...clone(DEFAULT_LAYOUT),
          ...(saved.layout || {})
        },
        timer: {
          ...defaults.timer,
          ...(saved.timer || {})
        }
      };
    } catch {
      return defaults;
    }
  }

  let state = loadState();

  const runtime = {
    applying: false,
    dragging: false,
    resizing: false,
    editing: false,
    modalOpen: false,
    observerTimer: null,
    routeTimer: null,
    timerInterval: null,
    observer: null,
    lastUrl: location.href
  };

  function saveState() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }

  /* =========================================================
     DOM HELPERS
     ========================================================= */

  function create(tag, text) {
    const node = document.createElement(tag);

    if (text !== undefined) {
      node.textContent = text;
    }

    return node;
  }

  function escapeSelector(value) {
    if (window.CSS?.escape) {
      return CSS.escape(String(value));
    }

    return String(value).replace(/[^a-zA-Z0-9_-]/g, "\\$&");
  }

  function selectedTheme() {
    return THEMES[state.themeName] || THEMES.Ocean;
  }

  function makeButton(text, type = "primary") {
    const button = create("button", text);

    button.type = "button";
    button.className = "gce-button";

    if (type === "secondary") {
      button.classList.add("gce-button-secondary");
    }

    if (type === "danger") {
      button.classList.add("gce-button-danger");
    }

    return button;
  }

  function makeInput(type, value = "") {
    const input = document.createElement("input");

    input.type = type;
    input.value = value;
    input.className = "gce-input";

    return input;
  }

  function makeField(labelText, input) {
    const field = create("label");
    field.className = "gce-field";

    const label = create("span", labelText);
    label.className = "gce-label";

    field.appendChild(label);
    field.appendChild(input);

    return field;
  }

  function showToast(message) {
    document.getElementById("gceToast")?.remove();

    const toast = create("div", message);
    toast.id = "gceToast";

    document.body.appendChild(toast);

    setTimeout(() => toast.remove(), 2200);
  }

  function closeOverlay() {
    document.getElementById("gcEnhancerOverlay")?.remove();
    runtime.modalOpen = false;
  }

  function createModal(titleText, descriptionText) {
    closeOverlay();

    runtime.modalOpen = true;

    const overlay = create("div");
    overlay.id = "gcEnhancerOverlay";

    const modal = create("section");
    modal.className = "gce-modal";

    const header = create("header");
    header.className = "gce-modal-header";

    const heading = create("div");

    const title = create("h1", titleText);
    title.className = "gce-modal-title";

    const description = create("p", descriptionText);
    description.className = "gce-modal-description";

    const close = makeButton("Close", "secondary");
    close.addEventListener("click", closeOverlay);

    heading.appendChild(title);
    heading.appendChild(description);

    header.appendChild(heading);
    header.appendChild(close);

    const content = create("div");
    content.className = "gce-modal-content";

    modal.appendChild(header);
    modal.appendChild(content);
    overlay.appendChild(modal);

    overlay.addEventListener("pointerdown", event => {
      if (event.target === overlay) {
        closeOverlay();
      }
    });

    document.body.appendChild(overlay);

    return { overlay, modal, content };
  }

  /* =========================================================
     STYLES
     ========================================================= */

  function installStyles() {
    let style = document.getElementById("gcEnhancerStyle");

    if (!style) {
      style = document.createElement("style");
      style.id = "gcEnhancerStyle";
      document.head.appendChild(style);
    }

    const theme = selectedTheme();

    style.textContent = `
      :root {
        --gce-primary: ${theme.primary};
        --gce-hover: ${theme.hover};
        --gce-background: ${theme.background};
        --gce-surface: ${theme.surface};
        --gce-text: ${theme.text};
        --gce-muted: ${theme.muted};
        --gce-on-primary: ${theme.onPrimary};
      }

      body,
      .WufxEd,
      main.T9UoTd,
      .T9UoTd.YHNy6b,
      .AX2up {
        background-color: var(--gce-background) !important;
        color: var(--gce-text) !important;
      }

      .joJglb,
      .STek2d {
        background-color: var(--gce-surface) !important;
        color: var(--gce-text) !important;
      }

      .PM0jOb,
      .ovsVve,
      .jlxRme {
        background-color: var(--gce-surface) !important;
        color: var(--gce-text) !important;
        border-radius: 20px !important;
      }

      .uTwgne:hover,
      #gcEnhancerThemeNav:hover,
      #gcEnhancerStudioNav:hover {
        background-color: var(--gce-hover) !important;
      }

      .uTwgne[aria-current="page"] {
        background-color: var(--gce-primary) !important;
        color: var(--gce-on-primary) !important;
      }

      .Tc9hUd {
        background-color: var(--gce-primary) !important;
      }

      /* Keep original and custom class images bright. */
      .OjOEXb {
        opacity: 1 !important;
        filter: none !important;
      }

      .ZizeYd {
        background:
          linear-gradient(
            135deg,
            color-mix(in srgb, var(--gce-primary) 14%, transparent),
            transparent 72%
          ) !important;
      }

      .Tc9hUd .ScpeUc,
      .Tc9hUd .FWGURc,
      .Tc9hUd .T30lh {
        color: #ffffff !important;
        text-shadow: 0 1px 4px rgba(0,0,0,.65) !important;
      }

      /* Preserve Google's ligature icon fonts. */
      .google-symbols,
      .quRWN-Bz112c,
      .VfPpkd-kBDsod,
      .pYTkkf-Bz112c-kBDsod-Rtc0Jf,
      .mUIrbf-kBDsod-Rtc0Jf {
        font-family:
          "Google Symbols",
          "Material Symbols Outlined",
          "Material Icons",
          sans-serif !important;
        font-style: normal !important;
        font-weight: normal !important;
        line-height: 1 !important;
        letter-spacing: normal !important;
        text-transform: none !important;
        white-space: nowrap !important;
        font-feature-settings: "liga" !important;
        -webkit-font-feature-settings: "liga" !important;
      }

      li[data-course-id] {
        position: relative !important;
      }

      .gc-class-customize-btn {
        position: absolute !important;
        right: 8px !important;
        bottom: 8px !important;
        z-index: 30 !important;
        padding: 7px 12px !important;
        cursor: pointer !important;
        color: var(--gce-text) !important;
        background: var(--gce-surface) !important;
        border: 1px solid rgba(60,64,67,.15) !important;
        border-radius: 999px !important;
        box-shadow: 0 2px 7px rgba(60,64,67,.18) !important;
        font: 600 12px/1.2 "Google Sans", Arial, sans-serif !important;
      }

      #gcEnhancerOverlay,
      #gcEnhancerOverlay * {
        box-sizing: border-box;
      }

      #gcEnhancerOverlay {
        position: fixed;
        inset: 0;
        z-index: 2147483647;
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 24px;
        background: rgba(32,33,36,.52);
        backdrop-filter: blur(8px);
        font-family: "Google Sans", Arial, sans-serif;
      }

      .gce-modal {
        width: 1080px;
        max-width: 96vw;
        max-height: 92vh;
        display: flex;
        flex-direction: column;
        overflow: hidden;
        color: #202124;
        background: #fff;
        border-radius: 28px;
        box-shadow: 0 24px 80px rgba(0,0,0,.34);
      }

      .gce-modal-header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 20px;
        padding: 26px 28px 20px;
        border-bottom: 1px solid #e8eaed;
      }

      .gce-modal-title {
        margin: 0;
        font-size: 30px;
      }

      .gce-modal-description {
        margin: 6px 0 0;
        color: #5f6368;
        font-size: 14px;
      }

      .gce-modal-content {
        padding: 24px 28px 30px;
        overflow: auto;
      }

      .gce-button {
        border: none;
        border-radius: 999px;
        padding: 10px 18px;
        cursor: pointer;
        color: var(--gce-on-primary);
        background: var(--gce-primary);
        font: 700 14px/1.2 "Google Sans", Arial, sans-serif;
      }

      .gce-button-secondary {
        color: var(--gce-text);
        background: var(--gce-hover);
      }

      .gce-modal .gce-button-secondary {
        color: #202124;
        background: #e8eaed;
      }

      .gce-button-danger {
        color: #b3261e;
        background: #fce8e6;
      }

      .gce-field {
        display: block;
      }

      .gce-label {
        display: block;
        margin-bottom: 6px;
        color: #5f6368;
        font-size: 12px;
        font-weight: 800;
      }

      .gce-input {
        width: 100%;
        padding: 10px 12px;
        color: #202124;
        background: white;
        border: 1px solid #dadce0;
        border-radius: 12px;
        outline: none;
        font: 400 14px/1.4 "Google Sans", Arial, sans-serif;
      }

      .gce-input:focus {
        border-color: #1a73e8;
        box-shadow: 0 0 0 2px rgba(26,115,232,.15);
      }

      .gce-actions {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 10px;
        margin-top: 20px;
      }

      .gce-theme-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(145px, 1fr));
        gap: 14px;
      }

      .gce-theme-card {
        height: 110px;
        padding: 0;
        overflow: hidden;
        cursor: pointer;
        background: white;
        border: 1px solid #dadce0;
        border-radius: 18px;
        box-shadow: 0 2px 8px rgba(60,64,67,.10);
      }

      .gce-theme-swatch {
        height: 70px;
      }

      .gce-theme-name {
        height: 40px;
        display: flex;
        align-items: center;
        justify-content: center;
        color: #202124;
        font-weight: 800;
      }

      .gce-class-preview {
        display: flex;
        align-items: center;
        gap: 16px;
        margin-bottom: 20px;
        padding: 16px;
        background: #f8f9fa;
        border: 1px solid #e0e3e7;
        border-radius: 18px;
      }

      .gce-profile-preview {
        width: 74px;
        height: 74px;
        flex: 0 0 74px;
        object-fit: cover;
        background: #e8eaed;
        border-radius: 50%;
        box-shadow: 0 3px 12px rgba(0,0,0,.18);
      }

      .gce-class-form {
        display: grid;
        gap: 14px;
      }

      .gce-day-tabs {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-bottom: 18px;
      }

      .gce-day-tab {
        padding: 9px 15px;
        cursor: pointer;
        color: #202124;
        background: #f1f3f4;
        border: none;
        border-radius: 999px;
        font-weight: 700;
      }

      .gce-day-tab-active {
        color: #ffffff;
        background: #1a73e8;
      }

      .gce-schedule-row {
        display: grid;
        grid-template-columns:
          minmax(180px, 1.5fr)
          minmax(120px, .7fr)
          minmax(120px, .7fr)
          auto;
        gap: 10px;
        align-items: end;
        margin-bottom: 10px;
        padding: 12px;
        background: #f8f9fa;
        border: 1px solid #e0e3e7;
        border-radius: 16px;
      }

      .gce-empty {
        padding: 24px;
        color: #5f6368;
        text-align: center;
        background: #f8f9fa;
        border: 1px dashed #bdc1c6;
        border-radius: 16px;
      }

      .gce-checkbox-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
        gap: 10px;
      }

      .gce-checkbox-row {
        display: flex;
        align-items: center;
        gap: 9px;
        padding: 12px;
        color: #202124;
        border: 1px solid #dadce0;
        border-radius: 14px;
        cursor: pointer;
      }

      #gcSmartHomePanel,
      #gcSmartHomePanel * {
        box-sizing: border-box;
      }

      #gcSmartHomePanel {
        margin: 0 0 24px;
        color: var(--gce-text);
        font-family: "Google Sans", Arial, sans-serif;
      }

      .gce-dashboard-toolbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 14px;
        margin-bottom: 14px;
      }

      .gce-dashboard-title {
        color: var(--gce-text);
        font-size: 22px;
        font-weight: 800;
      }

      .gce-dashboard-subtitle {
        margin-top: 3px;
        color: var(--gce-muted);
        font-size: 13px;
      }

      #gcSmartHomeGrid {
        display: grid;
        grid-template-columns: repeat(12, minmax(0, 1fr));
        grid-auto-rows: 86px;
        gap: 14px;
        position: relative;
      }

      .gce-widget {
        position: relative;
        min-width: 0;
        min-height: 0;
        overflow: hidden;
        display: flex;
        flex-direction: column;
        color: var(--gce-text);
        background: var(--gce-surface);
        border: 1px solid rgba(60,64,67,.13);
        border-radius: 22px;
        box-shadow: 0 2px 8px rgba(60,64,67,.12);
      }

      .gce-widget-active {
        z-index: 100;
        opacity: .9;
        outline: 3px solid var(--gce-primary);
        box-shadow: 0 14px 36px rgba(60,64,67,.28);
      }

      .gce-widget-header {
        height: 42px;
        min-height: 42px;
        padding: 0 14px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        cursor: grab;
        user-select: none;
        border-bottom: 1px solid rgba(60,64,67,.10);
        background:
          color-mix(
            in srgb,
            var(--gce-surface) 83%,
            var(--gce-hover) 17%
          );
      }

      .gce-widget-title {
        color: var(--gce-text);
        font-size: 14px;
        font-weight: 800;
      }

      .gce-widget-body {
        flex: 1;
        min-height: 0;
        padding: 14px;
        overflow: auto;
        color: var(--gce-text);
      }

      .gce-current-widget {
        color: var(--gce-on-primary);
        background:
          linear-gradient(
            135deg,
            var(--gce-primary),
            color-mix(
              in srgb,
              var(--gce-primary) 45%,
              var(--gce-hover)
            )
          );
      }

      .gce-current-widget .gce-widget-header {
        background: rgba(255,255,255,.18);
      }

      .gce-current-widget .gce-widget-title,
      .gce-current-widget .gce-widget-body,
      .gce-current-widget .gce-current-name {
        color: var(--gce-on-primary);
      }

      .gce-current-widget .gce-muted {
        color: color-mix(
          in srgb,
          var(--gce-on-primary) 78%,
          transparent
        );
      }

      .gce-resize-handle {
        position: absolute;
        right: 6px;
        bottom: 6px;
        width: 20px;
        height: 20px;
        cursor: nwse-resize;
        border-radius: 6px;
        background:
          linear-gradient(
            135deg,
            transparent 50%,
            var(--gce-primary) 51%,
            var(--gce-primary) 63%,
            transparent 64%
          );
      }

      .gce-current-name {
        margin-bottom: 8px;
        font-size: 30px;
        font-weight: 900;
      }

      .gce-muted {
        color: var(--gce-muted);
        font-size: 13px;
      }

      .gce-list-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 12px;
        margin-bottom: 8px;
        padding: 10px;
        color: var(--gce-text);
        background: color-mix(
          in srgb,
          var(--gce-surface) 82%,
          var(--gce-hover) 18%
        );
        border-radius: 14px;
      }

      .gce-widget-textarea {
        width: 100%;
        min-height: 120px;
        resize: vertical;
        padding: 11px;
        color: var(--gce-text);
        background: var(--gce-surface);
        border: 1px solid rgba(60,64,67,.22);
        border-radius: 13px;
        outline: none;
        font: 400 14px/1.45 "Google Sans", Arial, sans-serif;
      }

      .gce-widget-textarea:focus {
        border-color: var(--gce-primary);
        box-shadow: 0 0 0 2px color-mix(
          in srgb,
          var(--gce-primary) 22%,
          transparent
        );
      }

      .gce-link-wrap {
        display: flex;
        flex-wrap: wrap;
        gap: 9px;
      }

      .gce-timer-display {
        margin-bottom: 12px;
        color: var(--gce-text);
        font-size: 34px;
        font-weight: 900;
      }

      .gce-timer-settings {
        display: flex;
        align-items: end;
        gap: 10px;
        margin-bottom: 12px;
      }

      #gceToast {
        position: fixed;
        left: 50%;
        bottom: 28px;
        z-index: 2147483647;
        padding: 12px 18px;
        color: #ffffff;
        background: #303134;
        border-radius: 999px;
        box-shadow: 0 6px 22px rgba(0,0,0,.28);
        transform: translateX(-50%);
        font: 600 14px/1.2 "Google Sans", Arial, sans-serif;
      }

      @media (max-width: 900px) {
        .gce-schedule-row {
          grid-template-columns: 1fr 1fr;
        }
      }
    `;
  }

  /* =========================================================
     CLASS DISCOVERY AND CUSTOMIZATION
     ========================================================= */

  function getClasses() {
    const classes = new Map();

    document.querySelectorAll(".uTwgne[data-id]").forEach(row => {
      const id = row.getAttribute("data-id");

      if (!id) return;

      classes.set(id, {
        id,
        name:
          row.querySelector(".GRvzhf")?.textContent.trim() ||
          "Class",
        period:
          row.querySelector(".DWJNgb")?.textContent.trim() ||
          "",
        href: row.href || ""
      });
    });

    document.querySelectorAll("li[data-course-id]").forEach(card => {
      const id = card.getAttribute("data-course-id");

      if (!id) return;

      const existing = classes.get(id);

      classes.set(id, {
        id,
        name:
          existing?.name ||
          card.querySelector(".ScpeUc")?.textContent.trim() ||
          "Class",
        period:
          existing?.period ||
          card.querySelector(".FWGURc")?.textContent.trim() ||
          "",
        href:
          existing?.href ||
          card.querySelector('a[href*="/c/"]')?.href ||
          ""
      });
    });

    return Array.from(classes.values());
  }

  function rememberText(element) {
    if (element && !element.dataset.gceOriginalText) {
      element.dataset.gceOriginalText = element.textContent;
    }
  }

  function applyClassCustomization(id, customization) {
    const escaped = escapeSelector(id);

    const sidebar = document.querySelector(
      `.uTwgne[data-id="${escaped}"]`
    );

    const sidebarTitle = sidebar?.querySelector(".GRvzhf");
    const sidebarIcon = sidebar?.querySelector(".CNpREd, .JShLh");

    if (sidebarTitle) {
      rememberText(sidebarTitle);

      sidebarTitle.textContent =
        customization.nickname ||
        sidebarTitle.dataset.gceOriginalText;
    }

    if (sidebarIcon && customization.color) {
      sidebarIcon.style.backgroundColor = customization.color;
    }

    const card = document.querySelector(
      `li[data-course-id="${escaped}"]`
    );

    if (!card) return;

    const title = card.querySelector(".ScpeUc");
    const banner = card.querySelector(".Tc9hUd");
    const imageLayer = card.querySelector(".OjOEXb");
    const originalAvatar = card.querySelector(".PNzAWd");

    if (title) {
      rememberText(title);

      title.textContent =
        customization.nickname ||
        title.dataset.gceOriginalText;
    }

    if (banner && customization.color) {
      banner.style.backgroundColor = customization.color;
    }

    if (imageLayer) {
      if (customization.image) {
        const safeImage = customization.image.replace(/"/g, "%22");

        imageLayer.style.backgroundImage = `url("${safeImage}")`;
      }

      imageLayer.style.opacity = "1";
      imageLayer.style.filter = "none";
    }

    if (originalAvatar) {
      if (!originalAvatar.dataset.gceOriginalSrc) {
        originalAvatar.dataset.gceOriginalSrc =
          originalAvatar.getAttribute("src") || "";
      }

      if (customization.profileImage) {
        originalAvatar.src = customization.profileImage;
        originalAvatar.style.objectFit = "cover";
      }

      if (customization.color) {
        originalAvatar.style.boxShadow =
          `0 0 0 4px ${customization.color},
           0 8px 24px rgba(0,0,0,.25)`;
      }
    }
  }

  function applyClassCustomizations() {
    Object.entries(state.classes).forEach(([id, customization]) => {
      applyClassCustomization(id, customization);
    });
  }

  function restoreClassLocally(classId) {
    const escaped = escapeSelector(classId);

    const sidebarTitle = document.querySelector(
      `.uTwgne[data-id="${escaped}"] .GRvzhf`
    );

    if (sidebarTitle?.dataset.gceOriginalText) {
      sidebarTitle.textContent =
        sidebarTitle.dataset.gceOriginalText;
    }

    const card = document.querySelector(
      `li[data-course-id="${escaped}"]`
    );

    if (!card) return;

    const title = card.querySelector(".ScpeUc");
    const banner = card.querySelector(".Tc9hUd");
    const imageLayer = card.querySelector(".OjOEXb");
    const avatar = card.querySelector(".PNzAWd");

    if (title?.dataset.gceOriginalText) {
      title.textContent = title.dataset.gceOriginalText;
    }

    banner?.style.removeProperty("background-color");
    imageLayer?.style.removeProperty("background-image");

    if (avatar?.dataset.gceOriginalSrc) {
      avatar.src = avatar.dataset.gceOriginalSrc;
    }

    avatar?.style.removeProperty("box-shadow");
  }

  function openClassCustomizer(classId) {
    const info =
      getClasses().find(item => item.id === classId) ||
      { id: classId, name: "Class", period: "" };

    const saved = state.classes[classId] || {};

    const modal = createModal(
      "Customize class",
      "These changes are visual and local to this browser."
    );

    const preview = create("div");
    preview.className = "gce-class-preview";

    const previewImage = document.createElement("img");
    previewImage.className = "gce-profile-preview";
    previewImage.alt = "Class profile picture preview";

    const currentCard = document.querySelector(
      `li[data-course-id="${escapeSelector(classId)}"]`
    );

    const currentAvatar = currentCard?.querySelector(".PNzAWd");

    previewImage.src =
      saved.profileImage ||
      currentAvatar?.src ||
      "data:image/svg+xml;charset=UTF-8," +
        encodeURIComponent(
          '<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120">' +
          '<rect width="120" height="120" fill="#e8eaed"/>' +
          '<circle cx="60" cy="48" r="24" fill="#9aa0a6"/>' +
          '<path d="M20 112c5-29 21-43 40-43s35 14 40 43" fill="#9aa0a6"/>' +
          "</svg>"
        );

    const previewText = create("div");

    const previewTitle = create(
      "div",
      saved.nickname || info.name
    );

    previewTitle.style.fontWeight = "800";
    previewTitle.style.fontSize = "18px";

    const previewDescription = create(
      "div",
      info.period || "Class preview"
    );

    previewDescription.style.color = "#5f6368";
    previewDescription.style.marginTop = "4px";

    previewText.appendChild(previewTitle);
    previewText.appendChild(previewDescription);

    preview.appendChild(previewImage);
    preview.appendChild(previewText);

    const form = create("div");
    form.className = "gce-class-form";

    const nickname = makeInput("text", saved.nickname || "");
    nickname.placeholder = info.name;

    const bannerImage = makeInput("url", saved.image || "");
    bannerImage.placeholder = "https://example.com/banner.jpg";

    const profileImage = makeInput(
      "url",
      saved.profileImage || ""
    );

    profileImage.placeholder =
      "https://example.com/profile-picture.jpg";

    const color = makeInput(
      "color",
      saved.color || selectedTheme().primary
    );

    color.style.height = "48px";

    nickname.addEventListener("input", () => {
      previewTitle.textContent =
        nickname.value.trim() || info.name;
    });

    profileImage.addEventListener("input", () => {
      const url = profileImage.value.trim();

      if (url) {
        previewImage.src = url;
      } else if (currentAvatar?.src) {
        previewImage.src = currentAvatar.src;
      }
    });

    previewImage.addEventListener("error", () => {
      previewImage.style.background = "#fce8e6";
    });

    form.appendChild(makeField("Nickname", nickname));
    form.appendChild(makeField("Banner image URL", bannerImage));
    form.appendChild(
      makeField("Profile picture preview URL", profileImage)
    );
    form.appendChild(makeField("Class color", color));

    const actions = create("div");
    actions.className = "gce-actions";

    const save = makeButton("Save class");
    const clear = makeButton("Clear edits", "danger");
    const cancel = makeButton("Cancel", "secondary");

    save.addEventListener("click", () => {
      state.classes[classId] = {
        nickname: nickname.value.trim(),
        image: bannerImage.value.trim(),
        profileImage: profileImage.value.trim(),
        color: color.value
      };

      saveState();

      applyClassCustomization(
        classId,
        state.classes[classId]
      );

      closeOverlay();
      showToast("Class customization saved");
    });

    clear.addEventListener("click", () => {
      delete state.classes[classId];

      saveState();
      restoreClassLocally(classId);

      closeOverlay();
      showToast("Class customization cleared");
    });

    cancel.addEventListener("click", closeOverlay);

    actions.appendChild(save);
    actions.appendChild(clear);
    actions.appendChild(cancel);

    modal.content.appendChild(preview);
    modal.content.appendChild(form);
    modal.content.appendChild(actions);
  }

  function ensureClassButtons() {
    document
      .querySelectorAll("li[data-course-id]")
      .forEach(card => {
        const id = card.getAttribute("data-course-id");

        if (!id) return;
        if (card.querySelector(".gc-class-customize-btn")) return;

        const button = create("button", "Customize");
        button.type = "button";
        button.className = "gc-class-customize-btn";

        button.addEventListener(
          "pointerdown",
          event => {
            event.preventDefault();
            event.stopPropagation();
          },
          true
        );

        button.addEventListener(
          "click",
          event => {
            event.preventDefault();
            event.stopPropagation();

            openClassCustomizer(id);
          },
          true
        );

        card.appendChild(button);
      });
  }

  /* =========================================================
     THEME CENTER
     ========================================================= */

  function openThemeCenter() {
    const modal = createModal(
      "Theme Center",
      "Themes use separate high-contrast colors for text, surfaces, and buttons."
    );

    const grid = create("div");
    grid.className = "gce-theme-grid";

    Object.entries(THEMES).forEach(([name, theme]) => {
      const card = create("button");
      card.type = "button";
      card.className = "gce-theme-card";

      if (state.themeName === name) {
        card.style.outline = "3px solid #1a73e8";
      }

      const swatch = create("div");
      swatch.className = "gce-theme-swatch";
      swatch.style.background =
        `linear-gradient(135deg,${theme.primary},${theme.hover})`;

      const label = create("div", name);
      label.className = "gce-theme-name";

      card.appendChild(swatch);
      card.appendChild(label);

      card.addEventListener("click", () => {
        state.themeName = name;
        saveState();

        installStyles();
        updateCurrentWidget();
        updateUpcomingWidget();

        closeOverlay();
        showToast(`${name} theme applied`);
      });

      grid.appendChild(card);
    });

    modal.content.appendChild(grid);
  }

  /* =========================================================
     SCHEDULE
     ========================================================= */

  function timeToMinutes(value) {
    if (!value) return null;

    const parts = String(value).split(":");
    const hour = Number(parts[0]);
    const minute = Number(parts[1] || 0);

    if (Number.isNaN(hour) || Number.isNaN(minute)) {
      return null;
    }

    return hour * 60 + minute;
  }

  function formatTime(minutes) {
    let hour = Math.floor(minutes / 60);
    const minute = minutes % 60;
    const suffix = hour >= 12 ? "PM" : "AM";

    hour %= 12;
    if (hour === 0) hour = 12;

    return (
      `${hour}:` +
      `${String(minute).padStart(2, "0")} ` +
      suffix
    );
  }

  function getTodaySchedule() {
    const day = new Date().getDay();

    return (state.schedules[day] || [])
      .map(entry => ({
        ...entry,
        startMinutes: timeToMinutes(entry.start),
        endMinutes: timeToMinutes(entry.end)
      }))
      .filter(
        entry =>
          entry.startMinutes !== null &&
          entry.endMinutes !== null
      )
      .sort((a, b) => a.startMinutes - b.startMinutes);
  }

  function getScheduleStatus() {
    const now = new Date();
    const minute = now.getHours() * 60 + now.getMinutes();
    const schedule = getTodaySchedule();

    return {
      current: schedule.find(
        entry =>
          minute >= entry.startMinutes &&
          minute < entry.endMinutes
      ),
      upcoming: schedule.filter(
        entry => entry.startMinutes > minute
      )
    };
  }

  function findClassForSchedule(entry) {
    const classes = getClasses();

    if (entry.classId) {
      const byId = classes.find(
        item => item.id === entry.classId
      );

      if (byId) return byId;
    }

    const entryName = String(entry.name || "").toLowerCase();

    return classes.find(item => {
      const className = item.name.toLowerCase();

      return (
        className === entryName ||
        className.includes(entryName) ||
        entryName.includes(className)
      );
    });
  }

  function openScheduleClass(entry) {
    const matched = findClassForSchedule(entry);

    if (matched?.href) {
      location.href = matched.href;
    } else {
      showToast("Could not match this schedule entry to a class");
    }
  }

  /* =========================================================
     WIDGET CONTENT
     ========================================================= */

  function buildCurrentContent() {
    const wrapper = create("div");
    const status = getScheduleStatus();

    const name = create("div");
    name.className = "gce-current-name";

    const details = create("div");
    details.style.marginBottom = "14px";

    if (status.current) {
      name.textContent = status.current.name;

      details.textContent =
        `${formatTime(status.current.startMinutes)} - ` +
        formatTime(status.current.endMinutes);

      const open = makeButton("Open class");
      open.addEventListener("click", () => {
        openScheduleClass(status.current);
      });

      wrapper.appendChild(name);
      wrapper.appendChild(details);
      wrapper.appendChild(open);

      return wrapper;
    }

    if (status.upcoming.length) {
      const next = status.upcoming[0];

      name.textContent = "No class right now";
      details.textContent =
        `Next: ${next.name} at ` +
        formatTime(next.startMinutes);

      const open = makeButton("Open next class");
      open.addEventListener("click", () => {
        openScheduleClass(next);
      });

      wrapper.appendChild(name);
      wrapper.appendChild(details);
      wrapper.appendChild(open);

      return wrapper;
    }

    name.textContent = getTodaySchedule().length
      ? "No more classes today"
      : "No classes scheduled today";

    details.textContent = getTodaySchedule().length
      ? "Today's schedule is complete."
      : "Open Home Studio to add today's classes.";

    wrapper.appendChild(name);
    wrapper.appendChild(details);

    return wrapper;
  }

  function buildUpcomingContent() {
    const wrapper = create("div");
    const upcoming = getScheduleStatus().upcoming;

    if (!upcoming.length) {
      const empty = create(
        "div",
        "Nothing else is scheduled today."
      );

      empty.className = "gce-muted";
      wrapper.appendChild(empty);

      return wrapper;
    }

    upcoming.slice(0, 6).forEach(entry => {
      const row = create("div");
      row.className = "gce-list-row";

      const text = create("div");

      const name = create("div", entry.name);
      name.style.fontWeight = "800";

      const time = create(
        "div",
        `${formatTime(entry.startMinutes)} - ` +
          formatTime(entry.endMinutes)
      );

      time.className = "gce-muted";

      const open = makeButton("Open");
      open.addEventListener("click", () => {
        openScheduleClass(entry);
      });

      text.appendChild(name);
      text.appendChild(time);

      row.appendChild(text);
      row.appendChild(open);

      wrapper.appendChild(row);
    });

    return wrapper;
  }

  function buildNotesContent() {
    const textarea = create("textarea");

    textarea.className = "gce-widget-textarea";
    textarea.placeholder = "Write homework, reminders, or notes.";
    textarea.value = state.notes || "";

    let saveTimer = null;

    textarea.addEventListener("focus", () => {
      runtime.editing = true;
    });

    textarea.addEventListener("blur", () => {
      runtime.editing = false;
      state.notes = textarea.value;
      saveState();
    });

    textarea.addEventListener("input", () => {
      clearTimeout(saveTimer);

      saveTimer = setTimeout(() => {
        state.notes = textarea.value;
        saveState();
      }, 300);
    });

    return textarea;
  }

  function buildCalendarContent() {
    const wrapper = create("div");

    const description = create(
      "p",
      "Open Google Calendar to view events and due dates."
    );

    description.className = "gce-muted";

    const open = makeButton("Open Google Calendar");
    open.addEventListener("click", () => {
      window.open(
        "https://calendar.google.com",
        "_blank",
        "noopener"
      );
    });

    wrapper.appendChild(description);
    wrapper.appendChild(open);

    return wrapper;
  }

  function buildLinksContent() {
    const wrapper = create("div");
    wrapper.className = "gce-link-wrap";

    state.quickLinks.forEach(link => {
      const button = makeButton(link.title, "secondary");

      button.addEventListener("click", () => {
        window.open(link.url, "_blank", "noopener");
      });

      wrapper.appendChild(button);
    });

    return wrapper;
  }

  function buildTodoContent() {
    const wrapper = create("div");

    const description = create(
      "p",
      "Open assignments that have not been turned in."
    );

    description.className = "gce-muted";

    const open = makeButton("Open Classroom To-do");
    open.addEventListener("click", () => {
      location.href =
        "https://classroom.google.com/a/not-turned-in/all";
    });

    wrapper.appendChild(description);
    wrapper.appendChild(open);

    return wrapper;
  }

  function buildClassesContent() {
    const wrapper = create("div");
    wrapper.className = "gce-link-wrap";

    getClasses().forEach(info => {
      const button = makeButton(info.name, "secondary");

      button.addEventListener("click", () => {
        if (info.href) {
          location.href = info.href;
        }
      });

      wrapper.appendChild(button);
    });

    return wrapper;
  }

  function refreshTimerState() {
    if (!state.timer.running || !state.timer.targetTime) {
      return;
    }

    state.timer.remainingSeconds = Math.max(
      0,
      Math.ceil(
        (state.timer.targetTime - Date.now()) / 1000
      )
    );

    if (state.timer.remainingSeconds === 0) {
      state.timer.running = false;
      state.timer.targetTime = null;

      saveState();
      showToast("Focus timer finished");
    }
  }

  function getTimerText() {
    refreshTimerState();

    const minutes = Math.floor(
      state.timer.remainingSeconds / 60
    );

    const seconds =
      state.timer.remainingSeconds % 60;

    return (
      `${String(minutes).padStart(2, "0")}:` +
      String(seconds).padStart(2, "0")
    );
  }

  function updateTimerDisplay() {
    const display = document.getElementById("gceTimerDisplay");

    if (display) {
      display.textContent = getTimerText();
    }
  }

  function buildTimerContent() {
    const wrapper = create("div");

    const settings = create("div");
    settings.className = "gce-timer-settings";

    const duration = makeInput(
      "number",
      String(state.timer.durationMinutes)
    );

    duration.min = "1";
    duration.max = "180";

    const setDuration = makeButton("Set", "secondary");

    setDuration.addEventListener("click", () => {
      const minutes = Math.max(
        1,
        Math.min(180, Number(duration.value) || 25)
      );

      state.timer.durationMinutes = minutes;
      state.timer.remainingSeconds = minutes * 60;
      state.timer.running = false;
      state.timer.targetTime = null;

      saveState();
      updateTimerDisplay();
    });

    settings.appendChild(makeField("Minutes", duration));
    settings.appendChild(setDuration);

    const display = create("div", getTimerText());
    display.id = "gceTimerDisplay";
    display.className = "gce-timer-display";

    const actions = create("div");
    actions.className = "gce-actions";
    actions.style.marginTop = "0";

    const start = makeButton(
      state.timer.running ? "Running" : "Start"
    );

    const pause = makeButton("Pause", "secondary");
    const reset = makeButton("Reset", "secondary");

    start.addEventListener("click", () => {
      if (state.timer.running) return;

      if (state.timer.remainingSeconds <= 0) {
        state.timer.remainingSeconds =
          state.timer.durationMinutes * 60;
      }

      state.timer.running = true;
      state.timer.targetTime =
        Date.now() +
        state.timer.remainingSeconds * 1000;

      saveState();
      updateTimerDisplay();

      start.textContent = "Running";
    });

    pause.addEventListener("click", () => {
      refreshTimerState();

      state.timer.running = false;
      state.timer.targetTime = null;

      saveState();
      updateTimerDisplay();

      start.textContent = "Start";
    });

    reset.addEventListener("click", () => {
      state.timer.running = false;
      state.timer.targetTime = null;
      state.timer.remainingSeconds =
        state.timer.durationMinutes * 60;

      saveState();
      updateTimerDisplay();

      start.textContent = "Start";
    });

    actions.appendChild(start);
    actions.appendChild(pause);
    actions.appendChild(reset);

    wrapper.appendChild(settings);
    wrapper.appendChild(display);
    wrapper.appendChild(actions);

    return wrapper;
  }

  const WIDGET_BUILDERS = {
    current: buildCurrentContent,
    upcoming: buildUpcomingContent,
    notes: buildNotesContent,
    calendar: buildCalendarContent,
    links: buildLinksContent,
    todo: buildTodoContent,
    classes: buildClassesContent,
    timer: buildTimerContent
  };

  function updateWidget(id) {
    const body = document.querySelector(
      `[data-widget-id="${id}"] .gce-widget-body`
    );

    const builder = WIDGET_BUILDERS[id];

    if (!body || typeof builder !== "function") return;

    body.replaceChildren(builder());
  }

  function updateCurrentWidget() {
    updateWidget("current");
  }

  function updateUpcomingWidget() {
    updateWidget("upcoming");
  }

  /* =========================================================
     GRID
     ========================================================= */

  function clampLayout(id) {
    const layout = state.layout[id];

    layout.w = Math.max(
      2,
      Math.min(12, Number(layout.w) || 3)
    );

    layout.h = Math.max(
      1,
      Math.min(8, Number(layout.h) || 2)
    );

    layout.x = Math.max(
      1,
      Math.min(13 - layout.w, Number(layout.x) || 1)
    );

    layout.y = Math.max(
      1,
      Math.min(30, Number(layout.y) || 1)
    );
  }

  function applyWidgetPosition(widget, id) {
    clampLayout(id);

    const layout = state.layout[id];

    widget.style.gridColumn =
      `${layout.x} / span ${layout.w}`;

    widget.style.gridRow =
      `${layout.y} / span ${layout.h}`;
  }

  function enableDrag(widget, header, id) {
    header.addEventListener("pointerdown", event => {
      if (event.button !== 0) return;

      if (
        event.target.closest(
          "button,input,textarea,select,a"
        )
      ) {
        return;
      }

      const grid = document.getElementById("gcSmartHomeGrid");

      if (!grid) return;

      event.preventDefault();

      runtime.dragging = true;
      widget.classList.add("gce-widget-active");

      const rect = grid.getBoundingClientRect();
      const gap = 14;
      const columnWidth = (rect.width - gap * 11) / 12;

      const startX = event.clientX;
      const startY = event.clientY;
      const originalX = state.layout[id].x;
      const originalY = state.layout[id].y;

      function move(moveEvent) {
        state.layout[id].x =
          originalX +
          Math.round(
            (moveEvent.clientX - startX) /
              (columnWidth + gap)
          );

        state.layout[id].y =
          originalY +
          Math.round(
            (moveEvent.clientY - startY) / 100
          );

        applyWidgetPosition(widget, id);
      }

      function stop() {
        runtime.dragging = false;
        widget.classList.remove("gce-widget-active");

        saveState();

        window.removeEventListener("pointermove", move, true);
        window.removeEventListener("pointerup", stop, true);
        window.removeEventListener("pointercancel", stop, true);
      }

      window.addEventListener("pointermove", move, true);
      window.addEventListener("pointerup", stop, true);
      window.addEventListener("pointercancel", stop, true);
    });
  }

  function enableResize(widget, handle, id) {
    handle.addEventListener(
      "pointerdown",
      event => {
        if (event.button !== 0) return;

        event.preventDefault();
        event.stopPropagation();

        const grid =
          document.getElementById("gcSmartHomeGrid");

        if (!grid) return;

        runtime.resizing = true;
        widget.classList.add("gce-widget-active");

        const rect = grid.getBoundingClientRect();
        const gap = 14;
        const columnWidth =
          (rect.width - gap * 11) / 12;

        const startX = event.clientX;
        const startY = event.clientY;
        const originalW = state.layout[id].w;
        const originalH = state.layout[id].h;

        function move(moveEvent) {
          state.layout[id].w =
            originalW +
            Math.round(
              (moveEvent.clientX - startX) /
                (columnWidth + gap)
            );

          state.layout[id].h =
            originalH +
            Math.round(
              (moveEvent.clientY - startY) / 100
            );

          applyWidgetPosition(widget, id);
        }

        function stop() {
          runtime.resizing = false;
          widget.classList.remove("gce-widget-active");

          saveState();

          window.removeEventListener(
            "pointermove",
            move,
            true
          );

          window.removeEventListener(
            "pointerup",
            stop,
            true
          );

          window.removeEventListener(
            "pointercancel",
            stop,
            true
          );
        }

        window.addEventListener("pointermove", move, true);
        window.addEventListener("pointerup", stop, true);
        window.addEventListener("pointercancel", stop, true);
      },
      true
    );
  }

  function createWidget(id) {
    const layout = state.layout[id];
    const builder = WIDGET_BUILDERS[id];

    if (!layout?.enabled) return null;
    if (typeof builder !== "function") return null;

    const widget = create("article");
    widget.className = "gce-widget";
    widget.dataset.widgetId = id;

    if (id === "current") {
      widget.classList.add("gce-current-widget");
    }

    const header = create("header");
    header.className = "gce-widget-header";

    const title = create("div", WIDGET_NAMES[id]);
    title.className = "gce-widget-title";

    const dragIndicator = create("span", "⋮⋮");

    header.appendChild(title);
    header.appendChild(dragIndicator);

    const body = create("div");
    body.className = "gce-widget-body";

    /* Correctly call the widget builder. */
    body.appendChild(builder());

    const resize = create("div");
    resize.className = "gce-resize-handle";

    widget.appendChild(header);
    widget.appendChild(body);
    widget.appendChild(resize);

    applyWidgetPosition(widget, id);
    enableDrag(widget, header, id);
    enableResize(widget, resize, id);

    return widget;
  }

  function isClassroomHome() {
    return (
      location.pathname === "/h" ||
      location.pathname === "/h/" ||
      location.pathname.includes("/h/st") ||
      document.title.includes("Home - Classroom")
    );
  }

  function findHomeContainer() {
    return (
      document.querySelector("main.T9UoTd.YHNy6b") ||
      document.querySelector("main.T9UoTd") ||
      document.querySelector(".WufxEd main")
    );
  }

  function createSmartHome() {
    if (!state.dashboardEnabled || !isClassroomHome()) {
      document.getElementById("gcSmartHomePanel")?.remove();
      return;
    }

    if (document.getElementById("gcSmartHomePanel")) {
      return;
    }

    const main = findHomeContainer();

    if (!main) return;

    const panel = create("section");
    panel.id = "gcSmartHomePanel";

    const toolbar = create("div");
    toolbar.className = "gce-dashboard-toolbar";

    const heading = create("div");

    const title = create("div", "Smart Home");
    title.className = "gce-dashboard-title";

    const subtitle = create(
      "div",
      "Drag widgets by the header and resize from the bottom-right."
    );

    subtitle.className = "gce-dashboard-subtitle";

    heading.appendChild(title);
    heading.appendChild(subtitle);

    const settings = makeButton("Home Studio");
    settings.addEventListener("click", openHomeStudio);

    toolbar.appendChild(heading);
    toolbar.appendChild(settings);

    const grid = create("div");
    grid.id = "gcSmartHomeGrid";

    Object.keys(WIDGET_NAMES).forEach(id => {
      const widget = createWidget(id);

      if (widget) {
        grid.appendChild(widget);
      }
    });

    panel.appendChild(toolbar);
    panel.appendChild(grid);

    main.insertBefore(panel, main.firstChild);
  }

  function rebuildSmartHome() {
    document.getElementById("gcSmartHomePanel")?.remove();
    createSmartHome();
  }

  /* =========================================================
     VISUAL HOME STUDIO
     ========================================================= */

  function openHomeStudio() {
    const modal = createModal(
      "Home Studio",
      "Build a different schedule for every day and customize the dashboard."
    );

    let selectedDay = new Date().getDay();

    const tabs = create("div");
    tabs.className = "gce-day-tabs";

    const rows = create("div");

    function createClassSelect(entry) {
      const select = document.createElement("select");
      select.className = "gce-input";

      const placeholder = create("option", "Choose a class");
      placeholder.value = "";

      select.appendChild(placeholder);

      getClasses().forEach(info => {
        const option = create(
          "option",
          info.name +
            (info.period ? ` • ${info.period}` : "")
        );

        option.value = info.id;

        if (entry.classId === info.id) {
          option.selected = true;
        }

        select.appendChild(option);
      });

      return select;
    }

    function renderTabs() {
      tabs.replaceChildren();

      DAYS.forEach(day => {
        const button = create("button", day.short);
        button.type = "button";
        button.className = "gce-day-tab";

        if (day.number === selectedDay) {
          button.classList.add("gce-day-tab-active");
        }

        button.addEventListener("click", () => {
          selectedDay = day.number;
          renderTabs();
          renderRows();
        });

        tabs.appendChild(button);
      });
    }

    function refreshTodayWidgets() {
      if (selectedDay === new Date().getDay()) {
        updateCurrentWidget();
        updateUpcomingWidget();
      }
    }

    function renderRows() {
      rows.replaceChildren();

      const entries = state.schedules[selectedDay] || [];

      if (!entries.length) {
        const empty = create(
          "div",
          `No classes added for ${DAYS[selectedDay].name}.`
        );

        empty.className = "gce-empty";
        rows.appendChild(empty);
      }

      entries.forEach((entry, index) => {
        const row = create("div");
        row.className = "gce-schedule-row";

        const classSelect = createClassSelect(entry);

        const start = makeInput(
          "time",
          entry.start || "08:00"
        );

        const end = makeInput(
          "time",
          entry.end || "09:00"
        );

        const remove = makeButton("Remove", "danger");

        classSelect.addEventListener("change", () => {
          const info = getClasses().find(
            item => item.id === classSelect.value
          );

          entry.classId = classSelect.value;
          entry.name =
            info?.name ||
            classSelect.selectedOptions[0]?.textContent ||
            "Class";

          saveState();
          refreshTodayWidgets();
        });

        start.addEventListener("change", () => {
          entry.start = start.value;
          saveState();
          refreshTodayWidgets();
        });

        end.addEventListener("change", () => {
          entry.end = end.value;
          saveState();
          refreshTodayWidgets();
        });

        remove.addEventListener("click", () => {
          state.schedules[selectedDay].splice(index, 1);

          saveState();
          renderRows();
          refreshTodayWidgets();
        });

        row.appendChild(makeField("Class", classSelect));
        row.appendChild(makeField("Starts", start));
        row.appendChild(makeField("Ends", end));
        row.appendChild(remove);

        rows.appendChild(row);
      });
    }

    const scheduleTitle = create("h2", "Daily schedule");

    const scheduleDescription = create(
      "p",
      "Select a day, add each class, then set its start and end time."
    );

    scheduleDescription.className = "gce-modal-description";

    const addClass = makeButton("Add class");

    addClass.addEventListener("click", () => {
      const firstClass = getClasses()[0];

      state.schedules[selectedDay] ||= [];

      state.schedules[selectedDay].push({
        classId: firstClass?.id || "",
        name: firstClass?.name || "Class",
        start: "08:00",
        end: "09:00"
      });

      saveState();
      renderRows();
      refreshTodayWidgets();
    });

    const copyPrevious = makeButton(
      "Copy previous day",
      "secondary"
    );

    copyPrevious.addEventListener("click", () => {
      const previous = selectedDay === 0 ? 6 : selectedDay - 1;

      state.schedules[selectedDay] = clone(
        state.schedules[previous] || []
      );

      saveState();
      renderRows();
      refreshTodayWidgets();
    });

    const copyWeekdays = makeButton(
      "Copy this day to weekdays",
      "secondary"
    );

    copyWeekdays.addEventListener("click", () => {
      const source = clone(
        state.schedules[selectedDay] || []
      );

      [1, 2, 3, 4, 5].forEach(day => {
        state.schedules[day] = clone(source);
      });

      saveState();
      updateCurrentWidget();
      updateUpcomingWidget();

      showToast("Schedule copied to weekdays");
    });

    const scheduleActions = create("div");
    scheduleActions.className = "gce-actions";

    scheduleActions.appendChild(addClass);
    scheduleActions.appendChild(copyPrevious);
    scheduleActions.appendChild(copyWeekdays);

    const widgetTitle = create("h2", "Dashboard widgets");
    widgetTitle.style.marginTop = "30px";

    const dashboardRow = create("label");
    dashboardRow.className = "gce-checkbox-row";

    const dashboardToggle = document.createElement("input");
    dashboardToggle.type = "checkbox";
    dashboardToggle.checked = state.dashboardEnabled;

    dashboardToggle.addEventListener("change", () => {
      state.dashboardEnabled = dashboardToggle.checked;

      saveState();
      rebuildSmartHome();
    });

    dashboardRow.appendChild(dashboardToggle);
    dashboardRow.appendChild(
      create(
        "span",
        "Show Smart Home on the Classroom homepage"
      )
    );

    const widgetGrid = create("div");
    widgetGrid.className = "gce-checkbox-grid";
    widgetGrid.style.marginTop = "12px";

    Object.entries(WIDGET_NAMES).forEach(([id, name]) => {
      const label = create("label");
      label.className = "gce-checkbox-row";

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = Boolean(state.layout[id]?.enabled);

      checkbox.addEventListener("change", () => {
        state.layout[id].enabled = checkbox.checked;

        saveState();
        rebuildSmartHome();
      });

      label.appendChild(checkbox);
      label.appendChild(create("span", name));

      widgetGrid.appendChild(label);
    });

    const linksTitle = create("h2", "Quick links");
    linksTitle.style.marginTop = "30px";

    const linksArea = create("textarea");
    linksArea.className = "gce-input";
    linksArea.style.minHeight = "110px";
    linksArea.style.resize = "vertical";
    linksArea.style.fontFamily = "Consolas, monospace";

    linksArea.value = state.quickLinks
      .map(link => `${link.title},${link.url}`)
      .join("\n");

    const saveLinks = makeButton("Save quick links");

    saveLinks.addEventListener("click", () => {
      state.quickLinks = linksArea.value
        .split(/\r?\n/)
        .map(line => line.trim())
        .filter(Boolean)
        .map(line => {
          const parts = line.split(",");

          return {
            title: parts.shift()?.trim() || "Link",
            url: parts.join(",").trim()
          };
        })
        .filter(link => link.url);

      saveState();
      updateWidget("links");

      showToast("Quick links saved");
    });

    const resetGrid = makeButton(
      "Reset grid layout",
      "secondary"
    );

    resetGrid.addEventListener("click", () => {
      state.layout = clone(DEFAULT_LAYOUT);

      saveState();
      rebuildSmartHome();

      showToast("Grid layout reset");
    });

    const controls = create("div");
    controls.className = "gce-actions";

    controls.appendChild(saveLinks);
    controls.appendChild(resetGrid);

    renderTabs();
    renderRows();

    modal.content.appendChild(scheduleTitle);
    modal.content.appendChild(scheduleDescription);
    modal.content.appendChild(tabs);
    modal.content.appendChild(rows);
    modal.content.appendChild(scheduleActions);
    modal.content.appendChild(widgetTitle);
    modal.content.appendChild(dashboardRow);
    modal.content.appendChild(widgetGrid);
    modal.content.appendChild(linksTitle);
    modal.content.appendChild(linksArea);
    modal.content.appendChild(controls);
  }

  /* =========================================================
     SIDEBAR
     ========================================================= */

  function rainbowIcon() {
    const icon = create("div");

    icon.style.width = "24px";
    icon.style.height = "24px";
    icon.style.borderRadius = "50%";
    icon.style.background =
      "linear-gradient(135deg,#ffafcc,#ffd6a5,#fdffb6,#caffbf,#a0c4ff,#cdb4db)";

    return icon;
  }

  function gridIcon() {
    const icon = create("div");

    icon.style.width = "24px";
    icon.style.height = "24px";
    icon.style.display = "grid";
    icon.style.gridTemplateColumns = "repeat(2,1fr)";
    icon.style.gap = "3px";

    for (let index = 0; index < 4; index += 1) {
      const square = create("span");

      square.style.borderRadius = "3px";
      square.style.background =
        index % 2 === 0
          ? selectedTheme().primary
          : selectedTheme().hover;

      icon.appendChild(square);
    }

    return icon;
  }

  function createSidebarRow(id, label, icon, action) {
    const row = create("div");

    row.id = id;
    row.className = "uTwgne";
    row.tabIndex = 0;
    row.setAttribute("role", "menuitem");
    row.setAttribute("aria-label", label);
    row.style.cursor = "pointer";

    const spacer = create("div");
    spacer.className = "pzaVke";

    const iconWrap = create("div");
    iconWrap.className = "npdi5 ykp8pd";
    iconWrap.appendChild(icon);

    const textWrap = create("div");
    textWrap.className = "Ij01W";

    const text = create("div", label);
    text.className = "GRvzhf YVvGBb";

    textWrap.appendChild(text);

    row.appendChild(spacer);
    row.appendChild(iconWrap);
    row.appendChild(textWrap);

    row.addEventListener(
      "pointerdown",
      event => {
        event.preventDefault();
        event.stopPropagation();
      },
      true
    );

    row.addEventListener(
      "click",
      event => {
        event.preventDefault();
        event.stopPropagation();

        action();
      },
      true
    );

    row.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        action();
      }
    });

    return row;
  }

  function ensureSidebarItems() {
    const menu = document
      .getElementById("-uQIZnf")
      ?.querySelector(".rknsod");

    if (!menu) return;

    let themeRow =
      document.getElementById("gcEnhancerThemeNav");

    if (!themeRow) {
      themeRow = createSidebarRow(
        "gcEnhancerThemeNav",
        "Theme Center",
        rainbowIcon(),
        openThemeCenter
      );
    }

    let studioRow =
      document.getElementById("gcEnhancerStudioNav");

    if (!studioRow) {
      studioRow = createSidebarRow(
        "gcEnhancerStudioNav",
        "Home Studio",
        gridIcon(),
        openHomeStudio
      );
    }

    const home = menu.querySelector(".uTwgne");

    if (!home) return;

    if (!themeRow.isConnected) {
      home.insertAdjacentElement("afterend", themeRow);
    }

    if (!studioRow.isConnected) {
      themeRow.insertAdjacentElement("afterend", studioRow);
    }
  }

  /* =========================================================
     OBSERVER AND INTERNAL ROUTING
     ========================================================= */

  function stableApply() {
    if (
      runtime.applying ||
      runtime.dragging ||
      runtime.resizing ||
      runtime.editing ||
      runtime.modalOpen
    ) {
      return;
    }

    runtime.applying = true;

    try {
      installStyles();
      ensureSidebarItems();
      ensureClassButtons();
      applyClassCustomizations();

      if (isClassroomHome()) {
        createSmartHome();
      } else {
        document.getElementById("gcSmartHomePanel")?.remove();
      }
    } finally {
      runtime.applying = false;
    }
  }

  function requestApply(delay = 300) {
    clearTimeout(runtime.observerTimer);

    runtime.observerTimer = setTimeout(
      stableApply,
      delay
    );
  }

  runtime.observer = new MutationObserver(mutations => {
    if (
      runtime.applying ||
      runtime.dragging ||
      runtime.resizing ||
      runtime.editing ||
      runtime.modalOpen
    ) {
      return;
    }

    const externalChange = mutations.some(mutation => {
      const nodes = [
        ...mutation.addedNodes,
        ...mutation.removedNodes
      ];

      return nodes.some(node => {
        if (!(node instanceof Element)) return false;

        return !node.closest?.(
          "#gcSmartHomePanel," +
          "#gcEnhancerOverlay," +
          "#gcEnhancerThemeNav," +
          "#gcEnhancerStudioNav"
        );
      });
    });

    if (externalChange) {
      requestApply(350);
    }
  });

  runtime.observer.observe(document.body, {
    childList: true,
    subtree: true
  });

  const originalPushState = history.pushState;
  const originalReplaceState = history.replaceState;

  function routeChanged() {
    clearTimeout(runtime.routeTimer);

    runtime.routeTimer = setTimeout(() => {
      runtime.lastUrl = location.href;

      if (isClassroomHome()) {
        createSmartHome();
      } else {
        document.getElementById("gcSmartHomePanel")?.remove();
      }

      requestApply(250);
    }, 350);
  }

  history.pushState = function (...args) {
    const result = originalPushState.apply(this, args);
    routeChanged();
    return result;
  };

  history.replaceState = function (...args) {
    const result = originalReplaceState.apply(this, args);
    routeChanged();
    return result;
  };

  window.addEventListener("popstate", routeChanged);

  const routeWatcher = setInterval(() => {
    if (location.href !== runtime.lastUrl) {
      routeChanged();
    }
  }, 750);

  const scheduleWatcher = setInterval(() => {
    updateCurrentWidget();
    updateUpcomingWidget();
  }, 30000);

  runtime.timerInterval = setInterval(() => {
    if (state.timer.running) {
      refreshTimerState();
      updateTimerDisplay();
    }
  }, 1000);

  /* =========================================================
     CLEANUP
     ========================================================= */

  window.gcEnhancerV3Cleanup = () => {
    runtime.observer?.disconnect();

    clearTimeout(runtime.observerTimer);
    clearTimeout(runtime.routeTimer);

    clearInterval(runtime.timerInterval);
    clearInterval(routeWatcher);
    clearInterval(scheduleWatcher);

    history.pushState = originalPushState;
    history.replaceState = originalReplaceState;

    window.removeEventListener("popstate", routeChanged);

    closeOverlay();

    document.getElementById("gcEnhancerStyle")?.remove();
    document.getElementById("gcSmartHomePanel")?.remove();
    document.getElementById("gcEnhancerThemeNav")?.remove();
    document.getElementById("gcEnhancerStudioNav")?.remove();

    document
      .querySelectorAll(".gc-class-customize-btn")
      .forEach(element => element.remove());

    delete window.gcEnhancerV3Cleanup;
  };

  stableApply();

  console.log(
    `Google Classroom Enhancer ${VERSION} loaded successfully.`
  );
})();
