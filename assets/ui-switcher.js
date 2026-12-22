(function () {
  "use strict";

  const UI_STYLE_KEY = "ontap_ui_style_v1";
  const PORTAL_THEME_KEY = "ontap_portal_theme_v1";
  const THEMES = [
    { id: "studio", icon: "🎨", name: "Studio Sáng", desc: "Hiện đại, sắc nét (Mặc định)", colors: ["#4f46e5", "#f4f6fb"], autoDark: false },
    { id: "moonlight", icon: "🌙", name: "Đêm Trăng", desc: "Dịu mắt học khuya, ít chói", colors: ["#818cf8", "#0d1326"], autoDark: true },
    { id: "calm", icon: "🍃", name: "Êm Dịu", desc: "Giấy ấm chống mỏi mắt khi đọc dài", colors: ["#2d6a4f", "#f5f1e6"], autoDark: false },
    { id: "sakura", icon: "🌸", name: "Anh Đào", desc: "Hồng phấn nhẹ nhàng, tạo cảm hứng", colors: ["#db2777", "#fff1f5"], autoDark: false },
    { id: "glass", icon: "🫧", name: "Liquid Glass", desc: "Kính lỏng trong suốt hiện đại", colors: ["#2563eb", "#dbeafe"], autoDark: false },
    { id: "pixel", icon: "👾", name: "Pixel Quest", desc: "Phong cách game 16-bit cổ điển", colors: ["#2f9e44", "#ede6d6"], autoDark: false }
  ];
  const VALID_IDS = new Set(THEMES.map((t) => t.id));

  function getUiStyle() {
    try {
      const v = localStorage.getItem(UI_STYLE_KEY);
      return VALID_IDS.has(v) ? v : "studio";
    } catch (_) {
      return "studio";
    }
  }

  function getThemeMeta(id) {
    return THEMES.find((t) => t.id === id) || THEMES[0];
  }

  function injectPickerCss() {
    if (document.getElementById("ontap-ui-picker-style")) return;
    const style = document.createElement("style");
    style.id = "ontap-ui-picker-style";
    style.textContent =
      ".ontap-theme-pop{position:fixed;z-index:99999;width:278px;max-width:calc(100vw - 20px);background:#ffffff;color:#0f172a;border:1.5px solid #cbd5e1;border-radius:16px;box-shadow:0 18px 48px rgba(15,23,42,0.22);padding:8px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;}" +
      "body.theme-dark .ontap-theme-pop,body.dark-card .ontap-theme-pop,body.ui-moonlight .ontap-theme-pop{background:#151e32;color:#f1f5f9;border-color:#334155;box-shadow:0 20px 52px rgba(0,0,0,0.55);}" +
      "body.ui-pixel .ontap-theme-pop{border-radius:0!important;border:3px solid #1b1f2a!important;box-shadow:5px 5px 0 #1b1f2a!important;}" +
      ".ontap-theme-pop-hd{font-size:11.5px;font-weight:800;text-transform:uppercase;letter-spacing:0.4px;opacity:0.7;padding:4px 8px 6px;border-bottom:1px solid rgba(148,163,184,0.25);margin-bottom:6px;}" +
      ".ontap-theme-item{width:100%;display:flex;align-items:center;gap:10px;text-align:left;background:transparent;color:inherit;border:1.5px solid transparent;border-radius:11px;padding:7px 9px;cursor:pointer;font-family:inherit;margin-bottom:3px;}" +
      ".ontap-theme-item:hover{background:rgba(99,102,241,0.1);border-color:rgba(99,102,241,0.35);}" +
      ".ontap-theme-item.is-active{background:rgba(99,102,241,0.15);border-color:#6366f1;font-weight:700;}" +
      ".ontap-swatch{width:24px;height:24px;border-radius:8px;border:1.5px solid rgba(15,23,42,0.25);flex-shrink:0;display:inline-flex;overflow:hidden;}" +
      ".ontap-swatch span{flex:1;height:100%;}" +
      ".ontap-t-title{font-size:13px;font-weight:800;line-height:1.2;}" +
      ".ontap-t-desc{font-size:11px;opacity:0.75;line-height:1.3;margin-top:1px;}" +
      ".ontap-t-chk{margin-left:auto;font-size:13px;font-weight:900;color:#10b981;}";
    document.head.appendChild(style);
  }

  function updateToggleButtons(style) {
    const meta = getThemeMeta(style);
    const label = `${meta.icon} ${meta.name} ▾`;
    document.querySelectorAll("[data-ui-style-toggle]").forEach((btn) => {
      btn.textContent = label;
      btn.title = `Giao diện hiện tại: ${meta.name} — Bấm để chọn giao diện khác`;
      btn.setAttribute("aria-expanded", popEl && !popEl.classList.contains("hidden") ? "true" : "false");
    });
  }

  function syncPolarityOnSwitch(prevStyle, nextStyle) {
    const prevMeta = getThemeMeta(prevStyle);
    const nextMeta = getThemeMeta(nextStyle);
    const isPortalDark = document.body.classList.contains("theme-dark");
    const isQuizDark = document.body.classList.contains("dark-card");

    if (nextMeta.autoDark) {
      try { localStorage.setItem(PORTAL_THEME_KEY, "dark"); } catch (_) {}
      if (!isPortalDark && document.getElementById("btn-portal-theme")) {
        document.getElementById("btn-portal-theme").click();
      } else if (!isPortalDark && document.getElementById("btn-theme")) {
        document.getElementById("btn-theme").click();
      } else if (!isQuizDark && document.getElementById("btn-theme-start")) {
        document.getElementById("btn-theme-start").click();
      }
      document.body.classList.add("theme-dark");
      if (document.getElementById("btn-theme-start")) document.body.classList.add("dark-card");
    } else if (prevMeta.autoDark && !nextMeta.autoDark) {
      try { localStorage.setItem(PORTAL_THEME_KEY, "light"); } catch (_) {}
      if (isPortalDark && document.getElementById("btn-portal-theme")) {
        document.getElementById("btn-portal-theme").click();
      } else if (isPortalDark && document.getElementById("btn-theme")) {
        document.getElementById("btn-theme").click();
      } else if (isQuizDark && document.getElementById("btn-theme-start")) {
        document.getElementById("btn-theme-start").click();
      }
      document.body.classList.remove("theme-dark", "dark-card");
    }
  }

  function applyUiStyle(style, persist) {
    const prev = getUiStyle();
    const norm = VALID_IDS.has(style) ? style : "studio";
    if (document.body) {
      THEMES.forEach((t) => document.body.classList.remove("ui-" + t.id));
      document.body.classList.add("ui-" + norm);
    }
    if (persist) {
      try { localStorage.setItem(UI_STYLE_KEY, norm); } catch (_) {}
      if (prev !== norm) syncPolarityOnSwitch(prev, norm);
    }
    updateToggleButtons(norm);
    renderPopoverItems();
    return norm;
  }

  let popEl = null;
  function renderPopoverItems() {
    if (!popEl) return;
    const cur = getUiStyle();
    const list = popEl.querySelector(".ontap-theme-list");
    if (!list) return;
    list.innerHTML = THEMES.map((t) => {
      const active = t.id === cur;
      return (
        `<button type="button" class="ontap-theme-item ${active ? "is-active" : ""}" data-pick-ui="${t.id}">` +
        `<span class="ontap-swatch"><span style="background:${t.colors[0]}"></span><span style="background:${t.colors[1]}"></span></span>` +
        `<span><div class="ontap-t-title">${t.icon} ${t.name}</div><div class="ontap-t-desc">${t.desc}</div></span>` +
        (active ? `<span class="ontap-t-chk">✓</span>` : "") +
        `</button>`
      );
    }).join("");
    list.querySelectorAll("[data-pick-ui]").forEach((b) => {
      b.addEventListener("click", (e) => {
        e.stopPropagation();
        applyUiStyle(b.getAttribute("data-pick-ui"), true);
        closePopover();
      });
    });
  }

  function closePopover() {
    if (!popEl) return;
    popEl.classList.add("hidden");
    updateToggleButtons(getUiStyle());
  }

  function togglePopover(anchorBtn) {
    injectPickerCss();
    if (!popEl) {
      popEl = document.createElement("div");
      popEl.className = "ontap-theme-pop hidden";
      popEl.setAttribute("role", "menu");
      popEl.innerHTML = `<div class="ontap-theme-pop-hd">🎨 Chọn giao diện học tập</div><div class="ontap-theme-list"></div>`;
      document.body.appendChild(popEl);
    }
    const willOpen = popEl.classList.contains("hidden");
    if (!willOpen) {
      closePopover();
      return;
    }
    renderPopoverItems();
    popEl.classList.remove("hidden");
    const rect = anchorBtn.getBoundingClientRect();
    const popW = Math.min(278, window.innerWidth - 20);
    const left = Math.max(10, Math.min(rect.right - popW, window.innerWidth - popW - 10));
    const top = Math.min(rect.bottom + 8, window.innerHeight - popEl.offsetHeight - 10);
    popEl.style.left = left + "px";
    popEl.style.top = Math.max(10, top) + "px";
    updateToggleButtons(getUiStyle());
  }

  function injectQuizPageSwitchers() {
    ["btn-theme-start", "btn-theme-quiz"].forEach((id) => {
      const anchor = document.getElementById(id);
      if (!anchor || !anchor.parentNode) return;
      if (anchor.parentNode.querySelector("[data-ui-style-toggle]")) return;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = anchor.className || "icon-btn";
      btn.setAttribute("data-ui-style-toggle", "1");
      btn.setAttribute("aria-label", "Chọn giao diện học tập");
      anchor.parentNode.insertBefore(btn, anchor);
    });
  }

  function bindAllButtons() {
    document.querySelectorAll("[data-ui-style-toggle]").forEach((btn) => {
      if (btn._uiStyleBound) return;
      btn._uiStyleBound = true;
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        togglePopover(btn);
      });
    });
    updateToggleButtons(getUiStyle());
  }

  document.addEventListener("click", (e) => {
    if (popEl && !popEl.classList.contains("hidden")) {
      if (!popEl.contains(e.target) && !e.target.closest("[data-ui-style-toggle]")) {
        closePopover();
      }
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && popEl && !popEl.classList.contains("hidden")) {
      closePopover();
    }
  });

  function init() {
    injectPickerCss();
    injectQuizPageSwitchers();
    applyUiStyle(getUiStyle(), false);
    bindAllButtons();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

  window.addEventListener("pageshow", () => {
    applyUiStyle(getUiStyle(), false);
  });
  window.addEventListener("storage", (e) => {
    if (!e || e.key === UI_STYLE_KEY || e.key === null) {
      applyUiStyle(getUiStyle(), false);
    }
  });

  window.ontapUiStyle = {
    KEY: UI_STYLE_KEY,
    STYLES: THEMES.map((t) => t.id),
    get: getUiStyle,
    set: function (s) { return applyUiStyle(s, true); },
    openMenu: togglePopover
  };
})();
