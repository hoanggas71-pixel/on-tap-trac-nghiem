(function () {
  "use strict";

  const UI_STYLE_KEY = "ontap_ui_style_v1";
  const PORTAL_THEME_KEY = "ontap_portal_theme_v1";
  const THEMES = [
    { id: "studio", icon: "🎨", name: "Studio Sáng", desc: "Tối giản, sắc nét (Không hiệu ứng)", colors: ["#4f46e5", "#eef2ff"], autoDark: false, live: false },
    { id: "calm", icon: "🍃", name: "Êm Dịu", desc: "Giấy ấm cổ điển dịu mắt đọc lâu", colors: ["#2d6a4f", "#f3ede0"], autoDark: false, live: false },
    { id: "moonlight", icon: "🌙", name: "Đêm Trăng", desc: "Trăng rằm, ngân hà & mây đêm", colors: ["#c4cfff", "#0c1338"], autoDark: true, live: true },
    { id: "aurora", icon: "🌌", name: "Cực Quang", desc: "Màn cực quang rực rỡ & vịnh băng", colors: ["#2dd4bf", "#051d2e"], autoDark: true, live: true },
    { id: "rain", icon: "🌧️", name: "Đêm Mưa Lofi", desc: "Mưa rơi, kính đọng giọt & đèn phố", colors: ["#f59e0b", "#141d33"], autoDark: true, live: true },
    { id: "sakura", icon: "🌸", name: "Mưa Anh Đào", desc: "Nhành anh đào nở rộ & cánh hoa bay", colors: ["#db2777", "#ffd9e8"], autoDark: false, live: true },
    { id: "glass", icon: "🫧", name: "Liquid Glass", desc: "Kính mờ khúc xạ dải màu sống động", colors: ["#0a84ff", "#c084fc"], autoDark: false, live: true },
    { id: "ocean", icon: "🌊", name: "Đại Dương", desc: "Sứa biển, tia nắng & sóng bọt trắng", colors: ["#0284c7", "#7dd3fc"], autoDark: false, live: true },
    { id: "forest", icon: "🌲", name: "Rừng Đom Đóm", desc: "Rừng thông sương mù & đom đóm sáng", colors: ["#4ade80", "#07271a"], autoDark: true, live: true },
    { id: "sunset", icon: "🌅", name: "Hoàng Hôn", desc: "Nắng chiều rực rỡ, mây hồng & chim bay", colors: ["#ea580c", "#f9a8d4"], autoDark: false, live: true },
    { id: "cyber", icon: "⚡", name: "Cyberpunk", desc: "Mặt trời synthwave, phố & lưới neon", colors: ["#22d3ee", "#db2777"], autoDark: true, live: true },
    { id: "pixel", icon: "👾", name: "Pixel Quest", desc: "Thế giới game RPG 16-bit cổ điển", colors: ["#2f9e44", "#ede6d6"], autoDark: false, live: false }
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

  function isDark() {
    if (!document.body) return false;
    return document.body.classList.contains("theme-dark") || document.body.classList.contains("dark-card");
  }

  function injectPickerAndSceneCss() {
    if (!document.getElementById("ontap-ui-picker-style")) {
      const style = document.createElement("style");
      style.id = "ontap-ui-picker-style";
      style.textContent =
        ".ontap-theme-pop{position:fixed;z-index:99999;width:520px;max-width:calc(100vw - 20px);max-height:78vh;overflow-y:auto;background:#ffffff;color:#0f172a;border:1.5px solid #cbd5e1;border-radius:16px;box-shadow:0 18px 48px rgba(15,23,42,0.22);padding:10px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;}" +
        "body.theme-dark .ontap-theme-pop,body.dark-card .ontap-theme-pop,body.ui-moonlight .ontap-theme-pop,body.ui-aurora .ontap-theme-pop,body.ui-rain .ontap-theme-pop,body.ui-cyber .ontap-theme-pop{background:#111932;color:#f1f5f9;border-color:#3a4c7a;box-shadow:0 20px 52px rgba(0,0,0,0.62);}" +
        "body.ui-sakura .ontap-theme-pop{background:#fff5f9;border-color:#f472b6;color:#4a1530;}" +
        "body.ui-sakura.theme-dark .ontap-theme-pop,body.ui-sakura.dark-card .ontap-theme-pop{background:#2d1226;border-color:#f472b6;color:#fce7f3;}" +
        "body.ui-ocean .ontap-theme-pop{background:#f0f9ff;border-color:#38bdf8;color:#0c2b48;}" +
        "body.ui-ocean.theme-dark .ontap-theme-pop,body.ui-ocean.dark-card .ontap-theme-pop{background:#082340;border-color:#38bdf8;color:#e0f2fe;}" +
        "body.ui-sunset .ontap-theme-pop{background:#fff7ed;border-color:#fb923c;color:#431407;}" +
        "body.ui-sunset.theme-dark .ontap-theme-pop,body.ui-sunset.dark-card .ontap-theme-pop{background:#2d1226;border-color:#fb923c;color:#fff1f2;}" +
        "body.ui-forest.theme-dark .ontap-theme-pop,body.ui-forest.dark-card .ontap-theme-pop{background:#09261a;border-color:#4ade80;color:#ecfdf5;}" +
        "body.ui-pixel .ontap-theme-pop{border-radius:0!important;border:3px solid #1b1f2a!important;box-shadow:5px 5px 0 #1b1f2a!important;}" +
        ".ontap-theme-pop-hd{font-size:11.5px;font-weight:800;text-transform:uppercase;letter-spacing:0.4px;opacity:0.8;padding:4px 8px 6px;border-bottom:1px solid rgba(148,163,184,0.28);margin-bottom:8px;}" +
        ".ontap-theme-list{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;}" +
        "@media (max-width:540px){.ontap-theme-list{grid-template-columns:1fr;}}" +
        ".ontap-theme-item{width:100%;display:flex;align-items:center;gap:9px;text-align:left;background:transparent;color:inherit;border:1.5px solid transparent;border-radius:11px;padding:7px 9px;cursor:pointer;font-family:inherit;}" +
        ".ontap-theme-item:hover{background:rgba(99,102,241,0.12);border-color:rgba(99,102,241,0.38);}" +
        ".ontap-theme-item.is-active{background:rgba(99,102,241,0.18);border-color:#6366f1;font-weight:700;}" +
        ".ontap-swatch{width:26px;height:26px;border-radius:8px;border:1.5px solid rgba(15,23,42,0.25);flex-shrink:0;display:inline-flex;overflow:hidden;box-shadow:0 2px 6px rgba(0,0,0,0.12);}" +
        ".ontap-swatch span{flex:1;height:100%;}" +
        ".ontap-t-title{font-size:13px;font-weight:800;line-height:1.2;display:flex;align-items:center;gap:5px;flex-wrap:wrap;}" +
        ".ontap-live-tag{font-size:9.5px;font-weight:800;letter-spacing:0.4px;padding:1px 5px;border-radius:999px;background:rgba(16,185,129,0.18);color:#059669;border:1px solid rgba(16,185,129,0.42);}" +
        "body.theme-dark .ontap-live-tag,body.dark-card .ontap-live-tag,body.ui-moonlight .ontap-live-tag,body.ui-aurora .ontap-live-tag,body.ui-rain .ontap-live-tag,body.ui-cyber .ontap-live-tag{color:#6ee7b7;border-color:rgba(52,211,153,0.45);}" +
        ".ontap-t-desc{font-size:11px;opacity:0.8;line-height:1.3;margin-top:2px;}" +
        ".ontap-t-chk{margin-left:auto;font-size:13px;font-weight:900;color:#10b981;}" +
        ".ontap-modal-overlay{position:fixed;inset:0;z-index:99990;background:rgba(9,14,26,0.58);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;padding:16px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;}" +
        ".ontap-modal-card{width:min(490px,100%);max-height:86vh;overflow-y:auto;background:#ffffff;color:#0f172a;border:1.5px solid #cbd5e1;border-radius:20px;box-shadow:0 24px 64px rgba(15,23,42,0.34);padding:20px 22px;}" +
        "body.theme-dark .ontap-modal-card,body.dark-card .ontap-modal-card,body.ui-moonlight .ontap-modal-card,body.ui-aurora .ontap-modal-card,body.ui-rain .ontap-modal-card,body.ui-cyber .ontap-modal-card{background:#141d36;color:#f1f5f9;border-color:#3a4c7a;box-shadow:0 24px 64px rgba(0,0,0,0.68);}" +
        "body.ui-sakura .ontap-modal-card{background:#fff5f9;color:#4a1530;border-color:#f472b6;}" +
        "body.ui-sakura.theme-dark .ontap-modal-card,body.ui-sakura.dark-card .ontap-modal-card{background:#2d1226;color:#fce7f3;border-color:#f472b6;}" +
        "body.ui-ocean .ontap-modal-card{background:#f0f9ff;color:#082f49;border-color:#38bdf8;}" +
        "body.ui-ocean.theme-dark .ontap-modal-card,body.ui-ocean.dark-card .ontap-modal-card{background:#082340;color:#e0f2fe;border-color:#38bdf8;}" +
        "body.ui-sunset .ontap-modal-card{background:#fff7ed;color:#431407;border-color:#fb923c;}" +
        "body.ui-sunset.theme-dark .ontap-modal-card,body.ui-sunset.dark-card .ontap-modal-card{background:#2d1226;color:#fff1f2;border-color:#fb923c;}" +
        "body.ui-forest.theme-dark .ontap-modal-card,body.ui-forest.dark-card .ontap-modal-card{background:#09261a;color:#ecfdf5;border-color:#4ade80;}" +
        "body.ui-pixel .ontap-modal-card{background:#fffdf5;color:#1b1f2a;border:3px solid #1b1f2a!important;border-radius:0!important;box-shadow:6px 6px 0 #1b1f2a!important;font-family:'Chakra Petch','Segoe UI',sans-serif;}" +
        "body.ui-pixel.theme-dark .ontap-modal-card,body.ui-pixel.dark-card .ontap-modal-card{background:#202536;color:#f4f1de;border-color:#fcc419!important;box-shadow:6px 6px 0 #090b10!important;}" +
        ".ontap-modal-head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px;margin-bottom:10px;}" +
        ".ontap-modal-eyebrow{display:inline-block;font-size:11px;font-weight:800;text-transform:uppercase;letter-spacing:0.45px;padding:3px 9px;border-radius:999px;background:rgba(79,70,229,0.14);color:#4338ca;margin-bottom:6px;}" +
        "body.theme-dark .ontap-modal-eyebrow,body.dark-card .ontap-modal-eyebrow,body.ui-moonlight .ontap-modal-eyebrow,body.ui-aurora .ontap-modal-eyebrow,body.ui-rain .ontap-modal-eyebrow,body.ui-cyber .ontap-modal-eyebrow{background:rgba(129,140,248,0.22);color:#e0e7ff;}" +
        "body.ui-pixel .ontap-modal-eyebrow{background:#fff3bf;color:#5c3c00;border:2px solid #1b1f2a;border-radius:0!important;}" +
        "body.ui-pixel.theme-dark .ontap-modal-eyebrow,body.ui-pixel.dark-card .ontap-modal-eyebrow{background:#3b2d0b;color:#ffe066;border-color:#fcc419;}" +
        ".ontap-modal-title{margin:0;font-size:18.5px;font-weight:800;line-height:1.3;}" +
        ".ontap-modal-close{background:transparent;color:inherit;border:1.5px solid rgba(148,163,184,0.45);border-radius:9px;width:30px;height:30px;font-size:14px;font-weight:800;cursor:pointer;flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;}" +
        ".ontap-modal-close:hover{background:rgba(148,163,184,0.18);}" +
        ".ontap-modal-list{list-style:none;margin:10px 0 16px;padding:0;display:flex;flex-direction:column;gap:9px;}" +
        ".ontap-modal-list li{display:flex;gap:10px;align-items:flex-start;font-size:13.5px;line-height:1.48;background:rgba(148,163,184,0.11);border:1px solid rgba(148,163,184,0.22);border-radius:12px;padding:9px 11px;}" +
        "body.ui-pixel .ontap-modal-list li{border-radius:0!important;border:2px solid rgba(27,31,42,0.28);}" +
        ".ontap-modal-ico{font-size:17px;line-height:1.3;flex-shrink:0;}" +
        ".ontap-modal-foot{display:flex;justify-content:flex-end;gap:8px;align-items:center;flex-wrap:wrap;}" +
        ".ontap-modal-note{font-size:11.5px;opacity:0.72;margin-right:auto;}" +
        ".ontap-modal-btn{background:#4f46e5;color:#ffffff;border:none;border-radius:11px;padding:10px 18px;font-family:inherit;font-size:13.5px;font-weight:800;cursor:pointer;}" +
        ".ontap-modal-btn:hover{filter:brightness(1.08);}" +
        "body.ui-sakura .ontap-modal-btn{background:#db2777;}" +
        "body.ui-ocean .ontap-modal-btn{background:#0284c7;}" +
        "body.ui-forest .ontap-modal-btn{background:#15803d;}" +
        "body.ui-sunset .ontap-modal-btn{background:#ea580c;}" +
        "body.ui-aurora .ontap-modal-btn{background:#0d9488;}" +
        "body.ui-rain .ontap-modal-btn{background:#d97706;}" +
        "body.ui-cyber .ontap-modal-btn{background:#06b6d4;color:#060212;}" +
        "body.ui-pixel .ontap-modal-btn{background:#237a33;color:#fff;border:2.5px solid #1b1f2a!important;border-radius:0!important;box-shadow:3px 3px 0 #1b1f2a!important;}";
      document.head.appendChild(style);
    }

    if (!document.getElementById("ontap-theme-scene-style")) {
      const s2 = document.createElement("style");
      s2.id = "ontap-theme-scene-style";
      s2.textContent =
        "#ontap-theme-scene{position:fixed;inset:0;pointer-events:none;z-index:0;overflow:hidden;}" +
        "#ontap-live-canvas{width:100%;height:100%;display:block;pointer-events:none;}" +
        ".portal-shell,.shell,.app-shell,.screen,main{position:relative;z-index:1;}" +
        ".portal-nav{z-index:100;}" +
        ".sc-scanlines{position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(0,0,0,0.03) 0px,rgba(0,0,0,0.03) 1px,transparent 1px,transparent 3px);opacity:0.36;pointer-events:none;}" +
        "body.ui-switching,body.ui-switching *{transition:none!important;}" +
        "@media print{#ontap-theme-scene,#ontap-live-canvas,.ontap-theme-pop,.ontap-modal-overlay{display:none!important;}}";
      document.head.appendChild(s2);
    }
  }

  // ==================== HIDPI CANVAS LIVE WALLPAPER ENGINE ====================
  let canvasEl = null;
  let ctx = null;
  let W = 0;
  let H = 0;
  let dpr = 1;
  let rafId = 0;
  let activeStyle = "studio";
  let animStartMs = 0;
  const reducedMotionMq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;

  function seeded(i, salt) {
    const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453123;
    return x - Math.floor(x);
  }

  function ensureCanvas() {
    if (!document.body) return null;
    let scene = document.getElementById("ontap-theme-scene");
    if (!scene) {
      scene = document.createElement("div");
      scene.id = "ontap-theme-scene";
      scene.setAttribute("aria-hidden", "true");
      document.body.insertBefore(scene, document.body.firstChild);
    }
    if (!canvasEl || !scene.contains(canvasEl)) {
      scene.innerHTML = "";
      canvasEl = document.createElement("canvas");
      canvasEl.id = "ontap-live-canvas";
      canvasEl.style.cssText = "width:100%;height:100%;display:block;pointer-events:none;";
      scene.appendChild(canvasEl);
      ctx = canvasEl.getContext("2d");
      resizeCanvas();
    }
    return scene;
  }

  function resizeCanvas() {
    if (!canvasEl || !ctx) return;
    dpr = Math.min(window.devicePixelRatio || 1, 1.75);
    W = Math.max(1, window.innerWidth);
    H = Math.max(1, window.innerHeight);
    canvasEl.width = Math.round(W * dpr);
    canvasEl.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  // -------------------- 1. STUDIO (STATIC ARCHITECTURAL GLOW) --------------------
  function drawStudioStatic(c) {
    const dark = isDark();
    const g1 = c.createRadialGradient(W * 0.08, H * 0.05, 10, W * 0.08, H * 0.05, Math.max(W, H) * 0.48);
    g1.addColorStop(0, dark ? "rgba(99, 102, 241, 0.24)" : "rgba(79, 70, 229, 0.13)");
    g1.addColorStop(1, "rgba(79, 70, 229, 0)");
    c.fillStyle = g1;
    c.fillRect(0, 0, W, H);

    const g2 = c.createRadialGradient(W * 0.94, H * 0.88, 10, W * 0.94, H * 0.88, Math.max(W, H) * 0.44);
    g2.addColorStop(0, dark ? "rgba(14, 165, 233, 0.20)" : "rgba(6, 182, 212, 0.12)");
    g2.addColorStop(1, "rgba(6, 182, 212, 0)");
    c.fillStyle = g2;
    c.fillRect(0, 0, W, H);

    // Subtle crisp dot matrix along viewport
    c.fillStyle = dark ? "rgba(148, 163, 184, 0.12)" : "rgba(79, 70, 229, 0.09)";
    const step = 34;
    for (let x = step / 2; x < W; x += step) {
      for (let y = step / 2; y < H; y += step) {
        c.beginPath();
        c.arc(x, y, 1.15, 0, Math.PI * 2);
        c.fill();
      }
    }
  }

  // -------------------- 2. CALM (STATIC WARM PAPER VIGNETTE & BOTANICAL CORNER) --------------------
  function drawCalmStatic(c) {
    const dark = isDark();
    const glow = c.createRadialGradient(W * 0.5, H * 0.42, Math.min(W, H) * 0.15, W * 0.5, H * 0.42, Math.max(W, H) * 0.72);
    glow.addColorStop(0, dark ? "rgba(82, 183, 136, 0.08)" : "rgba(255, 250, 235, 0.45)");
    glow.addColorStop(1, dark ? "rgba(0, 0, 0, 0.26)" : "rgba(180, 160, 120, 0.22)");
    c.fillStyle = glow;
    c.fillRect(0, 0, W, H);

    // Subtle warm botanical leaf sprig in bottom-right & top-left margins
    const drawSprig = (ox, oy, scale, rot) => {
      c.save();
      c.translate(ox, oy);
      c.rotate(rot);
      c.scale(scale, scale);
      c.strokeStyle = dark ? "rgba(116, 198, 157, 0.22)" : "rgba(45, 106, 79, 0.16)";
      c.lineWidth = 2.2;
      c.lineCap = "round";
      c.beginPath();
      c.moveTo(0, 0);
      c.bezierCurveTo(25, -45, 45, -105, 38, -175);
      c.stroke();

      const leafColor = dark ? "rgba(116, 198, 157, 0.18)" : "rgba(45, 106, 79, 0.13)";
      c.fillStyle = leafColor;
      const nodes = [[14, -36, -0.8], [26, -68, 0.7], [34, -104, -0.75], [39, -138, 0.65], [38, -172, 0.05]];
      nodes.forEach(([lx, ly, la]) => {
        c.save();
        c.translate(lx, ly);
        c.rotate(la);
        c.beginPath();
        c.moveTo(0, 0);
        c.bezierCurveTo(-14, -14, -12, -36, 0, -48);
        c.bezierCurveTo(12, -36, 14, -14, 0, 0);
        c.fill();
        c.restore();
      });
      c.restore();
    };
    drawSprig(16, H + 12, 1.05, 0.28);
    drawSprig(W - 14, H + 10, 1.15, -0.34);
  }

  // -------------------- 3. PIXEL (STATIC 16-BIT RPG SKY & HORIZON) --------------------
  function drawPixelStatic(c) {
    const dark = isDark();
    const px = 8;

    // Pixel fluffy clouds in top margins
    const drawCloud = (cx, cy, s) => {
      c.fillStyle = dark ? "rgba(148, 163, 184, 0.16)" : "rgba(255, 253, 245, 0.85)";
      const rows = [
        [2, 0, 4, 1],
        [1, 1, 6, 1],
        [0, 2, 8, 1],
        [1, 3, 6, 1]
      ];
      rows.forEach(([rx, ry, rw, rh]) => {
        c.fillRect(cx + rx * s, cy + ry * s, rw * s, rh * s);
      });
    };
    drawCloud(28, 86, px);
    drawCloud(W - 120, 110, px);

    // Blocky 8-bit green hills at bottom edge
    const hillCols = dark ? ["#1f3a2e", "#162d24"] : ["#74c69d", "#40916c"];
    const step = 32;
    for (let x = 0; x < W; x += step) {
      const h1 = Math.round((Math.sin(x * 0.012) * 16 + 44) / px) * px;
      c.fillStyle = hillCols[0];
      c.fillRect(x, H - h1, step + 1, h1);
      const h2 = Math.round((Math.cos(x * 0.017 + 1) * 12 + 24) / px) * px;
      c.fillStyle = hillCols[1];
      c.fillRect(x, H - h2, step + 1, h2);
    }
    // Pixel grass trim highlight
    c.fillStyle = dark ? "#2f9e44" : "#2b8a3e";
    for (let x = 0; x < W; x += step) {
      const h2 = Math.round((Math.cos(x * 0.017 + 1) * 12 + 24) / px) * px;
      c.fillRect(x, H - h2, step + 1, 4);
    }
  }

  // -------------------- 4. MOONLIGHT (LUMINOUS FULL MOON, NEBULA, CLOUDS & STARS) --------------------
  function drawMoonlight(c, t) {
    // Rich Milky Way nebula sweep
    c.save();
    const mwGrad = c.createLinearGradient(0, H * 0.04, W, H * 0.65);
    mwGrad.addColorStop(0, "rgba(129, 140, 248, 0)");
    mwGrad.addColorStop(0.35, "rgba(129, 140, 248, 0.11)");
    mwGrad.addColorStop(0.55, "rgba(196, 181, 253, 0.13)");
    mwGrad.addColorStop(0.75, "rgba(96, 165, 250, 0.09)");
    mwGrad.addColorStop(1, "rgba(129, 140, 248, 0)");
    c.fillStyle = mwGrad;
    c.beginPath();
    c.moveTo(0, H * 0.22);
    c.bezierCurveTo(W * 0.3, H * 0.02, W * 0.65, H * 0.42, W, H * 0.14);
    c.lineTo(W, H * 0.56);
    c.bezierCurveTo(W * 0.65, H * 0.74, W * 0.32, H * 0.34, 0, H * 0.58);
    c.closePath();
    c.fill();
    c.restore();

    // Soft distant stars & 6 crisp 4-point hero sparkles
    for (let i = 0; i < 95; i += 1) {
      const sx = seeded(i, 1) * W;
      const sy = seeded(i, 2) * H * 0.80;
      const sr = 0.75 + seeded(i, 3) * 1.7;
      const speed = 0.8 + seeded(i, 4) * 2.0;
      const phase = seeded(i, 5) * Math.PI * 2;
      const alpha = 0.28 + 0.72 * (0.5 + 0.5 * Math.sin(t * speed + phase));
      const tint = i % 8 === 0 ? "253,230,138" : (i % 4 === 0 ? "199,210,254" : "255,255,255");
      c.fillStyle = `rgba(${tint},${alpha.toFixed(3)})`;
      c.beginPath();
      c.arc(sx, sy, sr, 0, Math.PI * 2);
      c.fill();

      if (i < 6) {
        const fl = 9 + Math.sin(t * 2.0 + i) * 3.5;
        c.strokeStyle = `rgba(224,231,255,${(alpha * 0.78).toFixed(3)})`;
        c.lineWidth = 1;
        c.beginPath();
        c.moveTo(sx - fl, sy);
        c.lineTo(sx + fl, sy);
        c.moveTo(sx, sy - fl);
        c.lineTo(sx, sy + fl);
        c.stroke();
      }
    }

    // Luminous Giant Full Moon in top-right sky
    const mx = W > 900 ? W * 0.88 : W * 0.82;
    const my = Math.max(108, H * 0.17);
    const mr = Math.min(58, Math.max(34, W * 0.048));
    const halo = c.createRadialGradient(mx, my, mr * 0.5, mx, my, mr * 4.8);
    halo.addColorStop(0, "rgba(255, 253, 240, 0.52)");
    halo.addColorStop(0.25, "rgba(199, 210, 254, 0.26)");
    halo.addColorStop(0.58, "rgba(129, 140, 248, 0.10)");
    halo.addColorStop(1, "rgba(129, 140, 248, 0)");
    c.fillStyle = halo;
    c.beginPath();
    c.arc(mx, my, mr * 4.8, 0, Math.PI * 2);
    c.fill();

    const disc = c.createRadialGradient(mx - mr * 0.24, my - mr * 0.24, mr * 0.08, mx, my, mr);
    disc.addColorStop(0, "#ffffff");
    disc.addColorStop(0.58, "#fef9e7");
    disc.addColorStop(1, "#dbeafe");
    c.fillStyle = disc;
    c.beginPath();
    c.arc(mx, my, mr, 0, Math.PI * 2);
    c.fill();

    // Soft organic moon shading washes
    const craters = [
      [-0.26, 0.14, 0.36, 0.13],
      [0.24, -0.18, 0.28, 0.10],
      [0.12, 0.28, 0.22, 0.09]
    ];
    craters.forEach(([ox, oy, rr, al]) => {
      const wg = c.createRadialGradient(mx + mr * ox, my + mr * oy, 1, mx + mr * ox, my + mr * oy, mr * rr);
      wg.addColorStop(0, `rgba(148,163,184,${al})`);
      wg.addColorStop(1, "rgba(148,163,184,0)");
      c.fillStyle = wg;
      c.beginPath();
      c.arc(mx, my, mr, 0, Math.PI * 2);
      c.fill();
    });

    // Soft drifting silver night clouds around top margins
    const drawNightCloud = (cx, cy, cw, ch, alpha) => {
      const cg = c.createRadialGradient(cx, cy, 4, cx, cy, cw * 0.55);
      cg.addColorStop(0, `rgba(199,210,254,${alpha})`);
      cg.addColorStop(1, "rgba(199,210,254,0)");
      c.fillStyle = cg;
      c.beginPath();
      c.ellipse(cx, cy, cw, ch, 0, 0, Math.PI * 2);
      c.fill();
    };
    const c1x = ((t * 14 + W * 0.12) % (W + 340)) - 170;
    const c2x = ((t * 9 + W * 0.72) % (W + 360)) - 180;
    drawNightCloud(c1x, my + mr * 0.8, 120, 22, 0.14);
    drawNightCloud(c2x, H * 0.28, 150, 26, 0.10);

    // 2 staggered shooting stars
    [0, 3.6].forEach((delay, idx) => {
      const cycle = (t + delay) % 7.2;
      if (cycle < 1.15) {
        const p = cycle / 1.15;
        const hx = W * (idx === 0 ? 0.76 : 0.42) - p * W * 0.42;
        const hy = H * (idx === 0 ? 0.08 : 0.14) + p * H * 0.28;
        const tx = hx + 115;
        const ty = hy - 72;
        const fade = Math.sin(p * Math.PI);
        const sg = c.createLinearGradient(hx, hy, tx, ty);
        sg.addColorStop(0, `rgba(255,255,255,${(0.95 * fade).toFixed(3)})`);
        sg.addColorStop(1, "rgba(199,210,254,0)");
        c.strokeStyle = sg;
        c.lineWidth = 2.2;
        c.lineCap = "round";
        c.beginPath();
        c.moveTo(hx, hy);
        c.lineTo(tx, ty);
        c.stroke();
      }
    });

    // Horizon moonlight haze + rolling mountain silhouettes
    const haze = c.createLinearGradient(0, H * 0.72, 0, H * 0.92);
    haze.addColorStop(0, "rgba(129, 140, 248, 0)");
    haze.addColorStop(1, "rgba(129, 140, 248, 0.16)");
    c.fillStyle = haze;
    c.fillRect(0, H * 0.72, W, H * 0.22);

    c.fillStyle = "rgba(12, 16, 44, 0.80)";
    c.beginPath();
    c.moveTo(0, H * 0.86);
    c.bezierCurveTo(W * 0.22, H * 0.78, W * 0.48, H * 0.91, W * 0.74, H * 0.81);
    c.bezierCurveTo(W * 0.88, H * 0.76, W * 0.95, H * 0.85, W, H * 0.82);
    c.lineTo(W, H);
    c.lineTo(0, H);
    c.closePath();
    c.fill();

    c.fillStyle = "rgba(4, 6, 20, 0.92)";
    c.beginPath();
    c.moveTo(0, H * 0.92);
    c.bezierCurveTo(W * 0.30, H * 0.85, W * 0.68, H * 0.95, W, H * 0.88);
    c.lineTo(W, H);
    c.lineTo(0, H);
    c.closePath();
    c.fill();
  }

  // -------------------- 5. AURORA (MULTI-RIBBON CURTAINS WITH RAYS & FJORD REFLECTION) --------------------
  function drawAurora(c, t) {
    const dark = isDark();
    // 80 crisp twinkling polar stars
    for (let i = 0; i < 80; i += 1) {
      const sx = seeded(i, 11) * W;
      const sy = seeded(i, 12) * H * 0.74;
      const sr = 0.7 + seeded(i, 13) * 1.5;
      const alpha = (dark ? 0.9 : 0.32) * (0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t * (0.9 + seeded(i, 14) * 1.8) + i)));
      c.fillStyle = dark ? `rgba(224,254,254,${alpha.toFixed(3)})` : `rgba(14,116,144,${alpha.toFixed(3)})`;
      c.beginPath();
      c.arc(sx, sy, sr, 0, Math.PI * 2);
      c.fill();
    }

    // 4 vivid flowing Aurora curtains + vertical ray striations
    const bands = [
      { base: 0.14, col: dark ? [16, 185, 129] : [13, 148, 136], amp: 40, spd: 0.48, h: 210, pk: dark ? 0.42 : 0.25 },
      { base: 0.24, col: dark ? [45, 212, 191] : [6, 182, 212], amp: 48, spd: 0.36, h: 230, pk: dark ? 0.36 : 0.22 },
      { base: 0.34, col: dark ? [56, 189, 248] : [2, 132, 199], amp: 38, spd: 0.42, h: 195, pk: dark ? 0.30 : 0.18 },
      { base: 0.42, col: dark ? [168, 85, 247] : [124, 58, 237], amp: 32, spd: 0.54, h: 175, pk: dark ? 0.26 : 0.16 }
    ];
    bands.forEach((b, idx) => {
      const yBase = H * b.base;
      const pts = [];
      let yMin = H;
      let yMax = 0;
      for (let x = -40; x <= W + 40; x += 22) {
        const y = yBase + Math.sin(x * 0.0036 + t * b.spd + idx * 1.5) * b.amp + Math.cos(x * 0.0072 - t * 0.32 + idx) * 24;
        pts.push([x, y]);
        if (y < yMin) yMin = y;
        if (y > yMax) yMax = y;
      }
      const [r, g, bl] = b.col;
      const grad = c.createLinearGradient(0, yMin - 35, 0, yMax + b.h);
      grad.addColorStop(0, `rgba(${r},${g},${bl},0)`);
      grad.addColorStop(0.24, `rgba(${r},${g},${bl},${b.pk})`);
      grad.addColorStop(0.62, `rgba(${r},${g},${bl},${(b.pk * 0.42).toFixed(3)})`);
      grad.addColorStop(1, `rgba(${r},${g},${bl},0)`);

      c.fillStyle = grad;
      c.beginPath();
      c.moveTo(pts[0][0], pts[0][1] - 28);
      for (let k = 1; k < pts.length; k += 1) c.lineTo(pts[k][0], pts[k][1] - 28);
      for (let k = pts.length - 1; k >= 0; k -= 1) c.lineTo(pts[k][0], pts[k][1] + b.h);
      c.closePath();
      c.fill();

      // Delicate vertical shimmer rays
      for (let k = 1; k < pts.length; k += 3) {
        const [rx, ry] = pts[k];
        const rayA = b.pk * (0.35 + 0.35 * Math.sin(t * 1.6 + k * 0.7 + idx));
        const rg = c.createLinearGradient(rx, ry - 20, rx, ry + b.h * 0.7);
        rg.addColorStop(0, `rgba(${r},${g},${bl},0)`);
        rg.addColorStop(0.3, `rgba(${r},${g},${bl},${rayA.toFixed(3)})`);
        rg.addColorStop(1, `rgba(${r},${g},${bl},0)`);
        c.strokeStyle = rg;
        c.lineWidth = 4;
        c.beginPath();
        c.moveTo(rx, ry - 20);
        c.lineTo(rx, ry + b.h * 0.7);
        c.stroke();
      }
    });

    // Arctic fjord silhouette + faint teal water reflection along bottom
    const refl = c.createLinearGradient(0, H * 0.86, 0, H);
    refl.addColorStop(0, dark ? "rgba(45, 212, 191, 0.22)" : "rgba(14, 165, 233, 0.20)");
    refl.addColorStop(1, dark ? "rgba(139, 92, 246, 0.14)" : "rgba(56, 189, 248, 0.08)");
    c.fillStyle = refl;
    c.fillRect(0, H * 0.88, W, H * 0.12);

    c.fillStyle = dark ? "rgba(2, 8, 22, 0.90)" : "rgba(186, 230, 253, 0.62)";
    c.beginPath();
    c.moveTo(0, H * 0.89);
    c.bezierCurveTo(W * 0.20, H * 0.81, W * 0.44, H * 0.92, W * 0.72, H * 0.84);
    c.bezierCurveTo(W * 0.86, H * 0.80, W * 0.95, H * 0.88, W, H * 0.85);
    c.lineTo(W, H * 0.94);
    c.lineTo(0, H * 0.94);
    c.closePath();
    c.fill();
  }

  // -------------------- 6. RAIN (COZY LOFI WINDOW DROPS, STREETLAMP BOKEH & RAIN STREAKS) --------------------
  function drawRain(c, t) {
    const dark = isDark();
    // 16 dreamy streetlamp bokeh orbs (concentrated in margins & lower horizon)
    const bokehPalette = [
      [251, 191, 36, 0.24],
      [244, 114, 182, 0.17],
      [96, 165, 250, 0.19],
      [251, 146, 60, 0.20]
    ];
    for (let i = 0; i < 16; i += 1) {
      const side = i < 8 ? (0.02 + seeded(i, 20) * 0.16) : (i < 12 ? (0.82 + seeded(i, 20) * 0.16) : (0.18 + seeded(i, 20) * 0.64));
      const bx = side * W;
      const by = (i < 12 ? (0.18 + seeded(i, 22) * 0.72) : (0.76 + seeded(i, 22) * 0.18)) * H;
      const br = (38 + seeded(i, 23) * 68) * (0.94 + 0.06 * Math.sin(t * 0.8 + i));
      const [r, g, b, baseA] = bokehPalette[i % bokehPalette.length];
      const a = (dark ? baseA : baseA * 0.62) * (0.85 + 0.15 * Math.sin(t * 1.1 + i * 1.4));
      const bg = c.createRadialGradient(bx, by, 2, bx, by, br);
      bg.addColorStop(0, `rgba(${r},${g},${b},${a.toFixed(3)})`);
      bg.addColorStop(0.55, `rgba(${r},${g},${b},${(a * 0.45).toFixed(3)})`);
      bg.addColorStop(1, `rgba(${r},${g},${b},0)`);
      c.fillStyle = bg;
      c.beginPath();
      c.arc(bx, by, br, 0, Math.PI * 2);
      c.fill();
    }

    // 85 multi-depth diagonal rain streaks
    const angle = 0.23;
    const dxFactor = Math.sin(angle);
    const dyFactor = Math.cos(angle);
    for (let i = 0; i < 85; i += 1) {
      const z = 0.4 + seeded(i, 24) * 0.6;
      const speed = 520 + z * 500;
      const len = 30 + z * 42;
      const lw = 1.0 + z * 0.8;
      const alpha = (0.16 + z * 0.28) * (dark ? 1 : 0.72);
      const x0 = seeded(i, 25) * (W + 220) - 110;
      const y0 = seeded(i, 26) * H;
      const travel = t * speed;
      const hx = ((x0 - travel * dxFactor * 0.35) % (W + 180) + (W + 180)) % (W + 180) - 90;
      const hy = (y0 + travel * dyFactor) % (H + 140) - 70;
      const tx = hx + len * dxFactor * 0.35;
      const ty = hy - len * dyFactor;

      const rg = c.createLinearGradient(tx, ty, hx, hy);
      const rgb = dark ? "191,219,254" : "51,65,85";
      rg.addColorStop(0, `rgba(${rgb},0)`);
      rg.addColorStop(1, `rgba(${rgb},${alpha.toFixed(3)})`);
      c.strokeStyle = rg;
      c.lineWidth = lw;
      c.lineCap = "round";
      c.beginPath();
      c.moveTo(tx, ty);
      c.lineTo(hx, hy);
      c.stroke();
    }

    // Glass-pane raindrops slowly sliding down left & right edges (cozy window feel)
    for (let i = 0; i < 16; i += 1) {
      const isLeft = i % 2 === 0;
      const wx = isLeft ? (14 + seeded(i, 27) * 56) : (W - 14 - seeded(i, 27) * 56);
      const wy = (seeded(i, 28) * H + t * (16 + seeded(i, 29) * 20)) % (H + 60) - 30;
      const wr = 2.6 + seeded(i, 29) * 2.4;
      // faint trail
      const tr = c.createLinearGradient(wx, wy - 38, wx, wy);
      tr.addColorStop(0, "rgba(191,219,254,0)");
      tr.addColorStop(1, dark ? "rgba(191,219,254,0.22)" : "rgba(71,85,105,0.18)");
      c.strokeStyle = tr;
      c.lineWidth = wr * 0.65;
      c.beginPath();
      c.moveTo(wx, wy - 38);
      c.lineTo(wx, wy);
      c.stroke();

      // drop bead with bright highlight
      c.fillStyle = dark ? "rgba(219,234,254,0.34)" : "rgba(100,116,139,0.25)";
      c.beginPath();
      c.arc(wx, wy, wr, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = "rgba(255,255,255,0.72)";
      c.beginPath();
      c.arc(wx - wr * 0.3, wy - wr * 0.3, wr * 0.32, 0, Math.PI * 2);
      c.fill();
    }

    // Soft glowing pavement ripple reflection along bottom
    for (let j = 0; j < 6; j += 1) {
      const rpx = (0.08 + j * 0.165) * W;
      const rpy = H - 18 - (j % 2) * 14;
      const rp = ((t * 0.55 + j * 0.37) % 1);
      c.strokeStyle = `rgba(251,191,36,${((1 - rp) * (dark ? 0.30 : 0.18)).toFixed(3)})`;
      c.lineWidth = 1.4;
      c.beginPath();
      c.ellipse(rpx, rpy, 12 + rp * 34, 3.5 + rp * 8, 0, 0, Math.PI * 2);
      c.stroke();
    }
  }

  // -------------------- 7. SAKURA (FULL BLOSSOMING CORNER BRANCHES & 42 FLUTTERING PETALS) --------------------
  function drawSakuraPetal(c, size) {
    c.beginPath();
    c.moveTo(0, size * 0.45);
    c.bezierCurveTo(-size * 0.54, size * 0.10, -size * 0.48, -size * 0.36, -size * 0.18, -size * 0.48);
    c.lineTo(0, -size * 0.30);
    c.lineTo(size * 0.18, -size * 0.48);
    c.bezierCurveTo(size * 0.48, -size * 0.36, size * 0.54, size * 0.10, 0, size * 0.45);
    c.closePath();
  }

  function drawSakuraFlower(c, x, y, r, rot, dark) {
    c.save();
    c.translate(x, y);
    c.rotate(rot);
    for (let k = 0; k < 5; k += 1) {
      c.save();
      c.rotate((k * Math.PI * 2) / 5);
      const pg = c.createRadialGradient(0, -r * 0.3, 1, 0, -r * 0.55, r * 0.85);
      if (dark) {
        pg.addColorStop(0, "#fdf2f8");
        pg.addColorStop(0.55, "#f472b6");
        pg.addColorStop(1, "#be185d");
      } else {
        pg.addColorStop(0, "#ffffff");
        pg.addColorStop(0.5, "#fbcfe8");
        pg.addColorStop(1, "#f472b6");
      }
      c.fillStyle = pg;
      c.beginPath();
      c.moveTo(0, 0);
      c.bezierCurveTo(-r * 0.42, -r * 0.32, -r * 0.38, -r * 0.92, -r * 0.08, -r * 0.96);
      c.lineTo(0, -r * 0.78);
      c.lineTo(r * 0.08, -r * 0.96);
      c.bezierCurveTo(r * 0.38, -r * 0.92, r * 0.42, -r * 0.32, 0, 0);
      c.fill();
      c.restore();
    }
    // Warm stamen center
    c.fillStyle = dark ? "#fde047" : "#db2777";
    c.beginPath();
    c.arc(0, 0, r * 0.22, 0, Math.PI * 2);
    c.fill();
    for (let s = 0; s < 5; s += 1) {
      const sa = (s * Math.PI * 2) / 5 + 0.3;
      c.fillStyle = "#fbbf24";
      c.beginPath();
      c.arc(Math.cos(sa) * r * 0.28, Math.sin(sa) * r * 0.28, r * 0.075, 0, Math.PI * 2);
      c.fill();
    }
    c.restore();
  }

  function drawSakuraBranch(c, mirror, t, dark) {
    const bw = Math.min(340, W * 0.34);
    const scale = bw / 320;
    const sway = Math.sin(t * 0.75 + (mirror ? 1.5 : 0)) * 0.025;

    c.save();
    if (mirror) {
      c.translate(W, 0);
      c.scale(-scale, scale);
    } else {
      c.scale(scale, scale);
    }
    c.translate(0, 48);
    c.rotate(sway);

    // Main curved branch + twigs
    c.strokeStyle = dark ? "#6e3d56" : "#5e3345";
    c.lineCap = "round";
    c.lineWidth = 7.5;
    c.beginPath();
    c.moveTo(-14, 18);
    c.bezierCurveTo(55, 36, 118, 62, 182, 80);
    c.bezierCurveTo(222, 92, 260, 96, 300, 118);
    c.stroke();

    c.lineWidth = 4.5;
    c.beginPath();
    c.moveTo(86, 48);
    c.bezierCurveTo(126, 28, 166, 18, 212, 14);
    c.stroke();

    c.lineWidth = 3.5;
    c.beginPath();
    c.moveTo(156, 73);
    c.bezierCurveTo(176, 110, 200, 138, 232, 164);
    c.stroke();

    c.lineWidth = 3.0;
    c.beginPath();
    c.moveTo(52, 34);
    c.bezierCurveTo(72, 78, 86, 114, 108, 140);
    c.stroke();

    // Soft pale-sage spring leaves
    c.fillStyle = dark ? "rgba(134, 239, 172, 0.55)" : "rgba(134, 197, 152, 0.85)";
    [[218, 14, -0.3], [238, 168, 0.6], [114, 144, 0.7]].forEach(([lx, ly, la]) => {
      c.save();
      c.translate(lx, ly);
      c.rotate(la);
      c.beginPath();
      c.ellipse(0, 0, 12, 5.2, 0, 0, Math.PI * 2);
      c.fill();
      c.restore();
    });

    // Lush cherry blossom clusters
    const flowers = [
      [34, 24, 18, 0.2], [74, 42, 21, 0.7], [118, 34, 16, 1.1],
      [154, 20, 19, 0.4], [198, 16, 15, 0.9], [148, 70, 22, 0.3],
      [182, 82, 18, 1.4], [228, 92, 20, 0.6], [276, 108, 17, 1.0],
      [196, 126, 18, 0.8], [224, 156, 15, 0.2], [90, 98, 17, 1.2],
      [104, 132, 14, 0.5]
    ];
    flowers.forEach(([fx, fy, fr, rot]) => drawSakuraFlower(c, fx, fy, fr, rot, dark));
    c.restore();
  }

  function drawSakura(c, t) {
    const dark = isDark();
    // Soft luminous spring rose aura in corners
    const washes = [
      [W * 0.08, H * 0.14, Math.max(W, H) * 0.36, dark ? 0.22 : 0.26],
      [W * 0.92, H * 0.16, Math.max(W, H) * 0.34, dark ? 0.20 : 0.24],
      [W * 0.85, H * 0.90, Math.max(W, H) * 0.30, dark ? 0.18 : 0.22],
      [W * 0.14, H * 0.88, Math.max(W, H) * 0.28, dark ? 0.16 : 0.20]
    ];
    washes.forEach(([wx, wy, wr, al]) => {
      const wg = c.createRadialGradient(wx, wy, 4, wx, wy, wr);
      wg.addColorStop(0, `rgba(244, 114, 182, ${al})`);
      wg.addColorStop(1, "rgba(244, 114, 182, 0)");
      c.fillStyle = wg;
      c.beginPath();
      c.arc(wx, wy, wr, 0, Math.PI * 2);
      c.fill();
    });

    // Iconic blossoming sakura branches sweeping down from top corners
    drawSakuraBranch(c, false, t, dark);
    drawSakuraBranch(c, true, t, dark);

    // 42 fluttering cleft sakura petals (edge-rich so always visible beside cards!)
    for (let i = 0; i < 42; i += 1) {
      const size = i < 12 ? (13 + seeded(i, 31) * 7) : (9 + seeded(i, 31) * 6);
      const spdY = 34 + seeded(i, 32) * 38;
      const spdX = 18 + seeded(i, 33) * 24;
      const bandX = i < 14 ? (seeded(i, 34) * W * 0.18) : (i < 28 ? (W * 0.82 + seeded(i, 34) * W * 0.18) : (seeded(i, 34) * W));
      const startY = seeded(i, 35) * (H + 90);
      const py = (startY + t * spdY) % (H + 90) - 45;
      const px = ((bandX + Math.sin(t * 0.9 + i) * 36 + (i >= 28 ? t * spdX : 0)) % (W + 100) + (W + 100)) % (W + 100) - 50;
      const swayAngle = Math.sin(t * 1.5 + i * 0.9) * 0.85 + i * 0.4;
      const spin = 1.6 + seeded(i, 36) * 1.5;
      const flutter = 0.42 + 0.58 * Math.abs(Math.cos(t * spin + i));

      c.save();
      c.translate(px, py);
      c.rotate(swayAngle);
      c.scale(1, flutter);
      const pg = c.createLinearGradient(0, -size * 0.5, 0, size * 0.5);
      pg.addColorStop(0, dark ? "rgba(253, 242, 248, 0.90)" : "rgba(255, 245, 249, 0.96)");
      pg.addColorStop(0.5, dark ? "rgba(244, 114, 182, 0.85)" : "rgba(249, 168, 212, 0.92)");
      pg.addColorStop(1, dark ? "rgba(219, 39, 119, 0.78)" : "rgba(236, 72, 153, 0.84)");
      c.fillStyle = pg;
      drawSakuraPetal(c, size);
      c.fill();
      c.restore();
    }
  }

  // -------------------- 8. GLASS (VIVID LIQUID MESH SPHERES & PRISM RINGS) --------------------
  function drawGlass(c, t) {
    const dark = isDark();
    const a = dark ? 0.36 : 0.44;
    const r = Math.max(W, H) * 0.38;
    const pools = [
      { col: "14,165,233", cx: 0.16, cy: 0.22, fx: 0.21, fy: 0.17, ax: 0.12, ay: 0.10 },
      { col: "99,102,241", cx: 0.84, cy: 0.20, fx: 0.17, fy: 0.23, ax: 0.11, ay: 0.12 },
      { col: "168,85,247", cx: 0.50, cy: 0.54, fx: 0.19, fy: 0.15, ax: 0.15, ay: 0.11 },
      { col: "236,72,153", cx: 0.14, cy: 0.82, fx: 0.24, fy: 0.18, ax: 0.12, ay: 0.09 },
      { col: "20,184,166", cx: 0.86, cy: 0.78, fx: 0.16, fy: 0.21, ax: 0.11, ay: 0.11 },
      { col: "251,191,36", cx: 0.52, cy: 0.12, fx: 0.13, fy: 0.19, ax: 0.14, ay: 0.08 }
    ];
    pools.forEach((p, idx) => {
      const px = (p.cx + Math.sin(t * p.fx + idx) * p.ax) * W;
      const py = (p.cy + Math.cos(t * p.fy + idx * 1.4) * p.ay) * H;
      const g = c.createRadialGradient(px, py, 8, px, py, r);
      g.addColorStop(0, `rgba(${p.col},${a})`);
      g.addColorStop(0.55, `rgba(${p.col},${(a * 0.48).toFixed(3)})`);
      g.addColorStop(1, `rgba(${p.col},0)`);
      c.fillStyle = g;
      c.beginPath();
      c.arc(px, py, r, 0, Math.PI * 2);
      c.fill();
    });

    // 2 delicate floating liquid-glass prism spheres in side margins
    [[W * 0.07, H * 0.48, 52, 0], [W * 0.93, H * 0.36, 44, 1.8]].forEach(([gx, gy, gr, ph]) => {
      const oy = gy + Math.sin(t * 0.7 + ph) * 18;
      const sg = c.createRadialGradient(gx - gr * 0.35, oy - gr * 0.35, 3, gx, oy, gr);
      sg.addColorStop(0, "rgba(255,255,255,0.72)");
      sg.addColorStop(0.45, "rgba(196,181,253,0.18)");
      sg.addColorStop(0.85, "rgba(56,189,248,0.28)");
      sg.addColorStop(1, "rgba(255,255,255,0)");
      c.fillStyle = sg;
      c.beginPath();
      c.arc(gx, oy, gr, 0, Math.PI * 2);
      c.fill();
      c.strokeStyle = "rgba(255,255,255,0.58)";
      c.lineWidth = 1.5;
      c.beginPath();
      c.arc(gx, oy, gr * 0.96, 0, Math.PI * 2);
      c.stroke();
    });
  }

  // -------------------- 9. OCEAN (GOD-RAYS, JELLYFISH, KELP, BUBBLES & FOAM WAVES) --------------------
  function drawJellyfish(c, x, y, r, t, ph, dark) {
    c.save();
    c.translate(x, y);
    const pulse = 1 + Math.sin(t * 2.1 + ph) * 0.08;
    // Tentacles
    c.strokeStyle = dark ? "rgba(125, 211, 252, 0.38)" : "rgba(255, 255, 255, 0.52)";
    c.lineWidth = 1.6;
    c.lineCap = "round";
    for (let k = -2; k <= 2; k += 1) {
      const tx = k * (r * 0.28);
      c.beginPath();
      c.moveTo(tx, 0);
      c.bezierCurveTo(
        tx + Math.sin(t * 2.2 + k + ph) * 10, r * 0.9,
        tx - Math.cos(t * 1.9 + k + ph) * 12, r * 1.7,
        tx + Math.sin(t * 2.5 + k + ph) * 8, r * 2.4
      );
      c.stroke();
    }
    // Glowing translucent bell
    const bg = c.createRadialGradient(0, -r * 0.35, 2, 0, 0, r * 1.15);
    bg.addColorStop(0, dark ? "rgba(224, 242, 254, 0.65)" : "rgba(255, 255, 255, 0.78)");
    bg.addColorStop(0.55, dark ? "rgba(56, 189, 248, 0.34)" : "rgba(14, 165, 233, 0.30)");
    bg.addColorStop(1, "rgba(56, 189, 248, 0.06)");
    c.fillStyle = bg;
    c.beginPath();
    c.ellipse(0, 0, r * pulse, r * 0.72 / pulse, 0, Math.PI, 0, false);
    c.bezierCurveTo(r * pulse * 0.6, r * 0.16, -r * pulse * 0.6, r * 0.16, -r * pulse, 0);
    c.fill();
    c.restore();
  }

  function drawKelp(c, bx, h, t, ph, dark) {
    c.save();
    c.strokeStyle = dark ? "rgba(20, 184, 166, 0.36)" : "rgba(2, 132, 199, 0.28)";
    c.fillStyle = dark ? "rgba(20, 184, 166, 0.22)" : "rgba(2, 132, 199, 0.18)";
    c.lineWidth = 3;
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(bx, H);
    const sway1 = Math.sin(t * 0.9 + ph) * 18;
    const sway2 = Math.cos(t * 0.8 + ph) * 22;
    c.bezierCurveTo(bx + sway1, H - h * 0.35, bx - sway2, H - h * 0.7, bx + sway1 * 1.2, H - h);
    c.stroke();

    for (let k = 1; k <= 4; k += 1) {
      const f = k / 5;
      const lx = bx + (k % 2 === 0 ? 1 : -1) * 4 + sway1 * f;
      const ly = H - h * f;
      c.save();
      c.translate(lx, ly);
      c.rotate((k % 2 === 0 ? 0.5 : -0.5) + Math.sin(t + k) * 0.15);
      c.beginPath();
      c.ellipse(0, -14, 7, 18, 0, 0, Math.PI * 2);
      c.fill();
      c.restore();
    }
    c.restore();
  }

  function drawOcean(c, t) {
    const dark = isDark();
    // 6 wide volumetric sunbeams fanning from ocean surface
    const originX = W * 0.5;
    const originY = -60;
    for (let i = 0; i < 6; i += 1) {
      const ang = -0.52 + i * 0.21 + Math.sin(t * 0.38 + i) * 0.04;
      const len = H * 0.92;
      const spread = 0.10;
      const x1 = originX + Math.sin(ang - spread) * len;
      const x2 = originX + Math.sin(ang + spread) * len;
      const yEnd = originY + Math.cos(ang) * len;
      const rg = c.createLinearGradient(originX, 0, (x1 + x2) * 0.5, yEnd);
      const beamCol = dark ? "56,189,248" : "255,255,255";
      const beamA = (dark ? 0.15 : 0.34) * (0.72 + 0.28 * Math.sin(t * 0.65 + i));
      rg.addColorStop(0, `rgba(${beamCol},${beamA.toFixed(3)})`);
      rg.addColorStop(0.65, `rgba(${beamCol},${(beamA * 0.28).toFixed(3)})`);
      rg.addColorStop(1, `rgba(${beamCol},0)`);
      c.fillStyle = rg;
      c.beginPath();
      c.moveTo(originX, originY);
      c.lineTo(x1, yEnd);
      c.lineTo(x2, yEnd);
      c.closePath();
      c.fill();
    }

    // Subtle swaying kelp framing bottom corners
    drawKelp(c, 28, H * 0.34, t, 0, dark);
    drawKelp(c, 64, H * 0.24, t, 1.4, dark);
    drawKelp(c, W - 32, H * 0.36, t, 2.5, dark);
    drawKelp(c, W - 68, H * 0.25, t, 0.8, dark);

    // 2 gentle glowing jellyfish in side margins
    drawJellyfish(c, W > 980 ? W * 0.065 : W * 0.08, H * 0.36 + Math.sin(t * 0.55) * 20, 22, t, 0, dark);
    drawJellyfish(c, W > 980 ? W * 0.935 : W * 0.91, H * 0.26 + Math.cos(t * 0.48) * 18, 18, t, 2.1, dark);

    // 32 shimmering rising bubbles
    for (let i = 0; i < 32; i += 1) {
      const br = 3.5 + seeded(i, 41) * 9;
      const spd = 22 + seeded(i, 42) * 30;
      const baseX = i < 12 ? (seeded(i, 43) * W * 0.16) : (i < 24 ? (W * 0.84 + seeded(i, 43) * W * 0.16) : (seeded(i, 43) * W));
      const baseY = seeded(i, 44) * (H + 70);
      const by = H + 35 - ((baseY + t * spd) % (H + 70));
      const bx = baseX + Math.sin(t * 1.1 + i) * 16;
      const bg = c.createRadialGradient(bx - br * 0.32, by - br * 0.32, 0.5, bx, by, br);
      bg.addColorStop(0, "rgba(255,255,255,0.82)");
      bg.addColorStop(0.55, "rgba(186,230,253,0.22)");
      bg.addColorStop(0.88, "rgba(186,230,253,0.62)");
      bg.addColorStop(1, "rgba(186,230,253,0)");
      c.fillStyle = bg;
      c.beginPath();
      c.arc(bx, by, br, 0, Math.PI * 2);
      c.fill();
    }

    // 3 lush layered ocean wave crests with translucent foam line
    const waves = [
      { yFrac: 0.80, amp: 15, freq: 0.0044, spd: 0.8, alpha: dark ? 0.22 : 0.26, foam: dark ? 0.22 : 0.45 },
      { yFrac: 0.86, amp: 13, freq: 0.0058, spd: -1.1, alpha: dark ? 0.28 : 0.34, foam: dark ? 0.28 : 0.58 },
      { yFrac: 0.92, amp: 11, freq: 0.0074, spd: 1.4, alpha: dark ? 0.34 : 0.42, foam: dark ? 0.34 : 0.70 }
    ];
    waves.forEach((w, idx) => {
      const baseY = H * w.yFrac;
      const wg = c.createLinearGradient(0, baseY - w.amp, 0, H);
      const rgb = dark ? "14,165,233" : "2,132,199";
      wg.addColorStop(0, `rgba(${rgb},${w.alpha})`);
      wg.addColorStop(1, `rgba(${dark ? "3,105,161" : "3,105,161"},${(w.alpha * 1.45).toFixed(3)})`);
      c.fillStyle = wg;
      c.beginPath();
      c.moveTo(0, H);
      for (let x = 0; x <= W + 12; x += 12) {
        const wy = baseY + Math.sin(x * w.freq + t * w.spd + idx * 1.7) * w.amp + Math.cos(x * w.freq * 0.6 - t * 0.5) * 4;
        c.lineTo(x, wy);
      }
      c.lineTo(W, H);
      c.closePath();
      c.fill();

      // Delicate bright wave foam crest
      c.strokeStyle = `rgba(240, 249, 255, ${w.foam})`;
      c.lineWidth = 2;
      c.beginPath();
      for (let x = 0; x <= W + 12; x += 12) {
        const wy = baseY + Math.sin(x * w.freq + t * w.spd + idx * 1.7) * w.amp + Math.cos(x * w.freq * 0.6 - t * 0.5) * 4;
        if (x === 0) c.moveTo(x, wy);
        else c.lineTo(x, wy);
      }
      c.stroke();
    });
  }

  // -------------------- 10. FOREST (PINE SILHOUETTES, CANOPY BEAMS & 42 FIREFLIES) --------------------
  function drawPineTree(c, cx, baseY, h, col) {
    const w = h * 0.34;
    c.fillStyle = col;
    // Trunk
    c.fillRect(cx - w * 0.08, baseY - h * 0.16, w * 0.16, h * 0.16);
    // 3 soft layered tiers
    for (let tier = 0; tier < 3; tier += 1) {
      const tyTop = baseY - h + tier * (h * 0.24);
      const tyBot = tyTop + h * 0.38;
      const tw = w * (0.58 + tier * 0.24);
      c.beginPath();
      c.moveTo(cx, tyTop);
      c.quadraticCurveTo(cx + tw * 0.22, tyBot - h * 0.08, cx + tw, tyBot);
      c.quadraticCurveTo(cx, tyBot + 6, cx - tw, tyBot);
      c.quadraticCurveTo(cx - tw * 0.22, tyBot - h * 0.08, cx, tyTop);
      c.fill();
    }
  }

  function drawForest(c, t) {
    const dark = isDark();
    // Volumetric emerald forest floor mist
    const mist = c.createRadialGradient(W * 0.5, H * 0.90, 20, W * 0.5, H * 0.90, Math.max(W, H) * 0.62);
    mist.addColorStop(0, dark ? "rgba(74, 222, 128, 0.22)" : "rgba(22, 163, 74, 0.18)");
    mist.addColorStop(1, "rgba(34, 197, 94, 0)");
    c.fillStyle = mist;
    c.fillRect(0, 0, W, H);

    // Dappled canopy light shafts from top-left / top-right
    for (let i = 0; i < 3; i += 1) {
      const bx = W * (0.1 + i * 0.38);
      const rg = c.createLinearGradient(bx, 0, bx + 120, H * 0.78);
      rg.addColorStop(0, dark ? "rgba(187, 247, 208, 0.10)" : "rgba(255, 255, 240, 0.28)");
      rg.addColorStop(1, "rgba(187, 247, 208, 0)");
      c.fillStyle = rg;
      c.beginPath();
      c.moveTo(bx - 40, 0);
      c.lineTo(bx + 70, 0);
      c.lineTo(bx + 210, H * 0.85);
      c.lineTo(bx + 50, H * 0.85);
      c.closePath();
      c.fill();
    }

    // Layered rolling misty hills
    c.fillStyle = dark ? "rgba(5, 46, 30, 0.74)" : "rgba(21, 128, 61, 0.18)";
    c.beginPath();
    c.moveTo(0, H * 0.86);
    c.bezierCurveTo(W * 0.26, H * 0.78, W * 0.62, H * 0.91, W, H * 0.82);
    c.lineTo(W, H);
    c.lineTo(0, H);
    c.closePath();
    c.fill();

    // Pine trees framing left & right edges
    const treeColFar = dark ? "rgba(4, 34, 22, 0.82)" : "rgba(20, 83, 45, 0.24)";
    const treeColNear = dark ? "rgba(2, 20, 13, 0.92)" : "rgba(20, 83, 45, 0.34)";
    drawPineTree(c, 32, H * 0.96, 175, treeColNear);
    drawPineTree(c, 92, H * 0.95, 135, treeColFar);
    drawPineTree(c, W - 36, H * 0.96, 185, treeColNear);
    drawPineTree(c, W - 102, H * 0.95, 140, treeColFar);

    c.fillStyle = dark ? "rgba(2, 20, 13, 0.92)" : "rgba(20, 83, 45, 0.26)";
    c.beginPath();
    c.moveTo(0, H * 0.93);
    c.bezierCurveTo(W * 0.35, H * 0.87, W * 0.72, H * 0.96, W, H * 0.90);
    c.lineTo(W, H);
    c.lineTo(0, H);
    c.closePath();
    c.fill();

    // 42 vibrant pulsing golden-lime fireflies
    for (let i = 0; i < 42; i += 1) {
      const fxBase = i < 16 ? (seeded(i, 51) * 0.22) : (i < 32 ? (0.78 + seeded(i, 51) * 0.22) : (0.1 + seeded(i, 51) * 0.8));
      const fx = fxBase * W + Math.sin(t * (0.4 + seeded(i, 52) * 0.5) + i) * 30;
      const fy = (0.14 + seeded(i, 53) * 0.74) * H + Math.cos(t * (0.35 + seeded(i, 54) * 0.4) + i * 1.3) * 24;
      const pulse = 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * (1.3 + seeded(i, 55) * 1.6) + i * 2.1));
      const hr = 14 + seeded(i, 56) * 14;
      const fg = c.createRadialGradient(fx, fy, 1, fx, fy, hr);
      fg.addColorStop(0, dark ? `rgba(254, 249, 195, ${(0.95 * pulse).toFixed(3)})` : `rgba(250, 204, 21, ${(0.85 * pulse).toFixed(3)})`);
      fg.addColorStop(0.32, dark ? `rgba(163, 230, 53, ${(0.52 * pulse).toFixed(3)})` : `rgba(132, 204, 22, ${(0.42 * pulse).toFixed(3)})`);
      fg.addColorStop(1, "rgba(163, 230, 53, 0)");
      c.fillStyle = fg;
      c.beginPath();
      c.arc(fx, fy, hr, 0, Math.PI * 2);
      c.fill();
    }
  }

  // -------------------- 11. SUNSET (GLOWING SUN, CORAL CLOUDS, BIRDS & TWILIGHT RIDGES) --------------------
  function drawSunset(c, t) {
    const dark = isDark();
    // Prominent glowing golden-coral sun visible in top-right sky margin
    const sx = W > 900 ? W * 0.87 : W * 0.80;
    const sy = Math.max(132, H * 0.22);
    const sr = Math.min(72, Math.max(40, W * 0.056));

    const bloom = c.createRadialGradient(sx, sy, sr * 0.35, sx, sy, sr * 4.8);
    bloom.addColorStop(0, "rgba(254, 240, 138, 0.62)");
    bloom.addColorStop(0.28, "rgba(251, 146, 60, 0.42)");
    bloom.addColorStop(0.60, "rgba(244, 63, 94, 0.18)");
    bloom.addColorStop(1, "rgba(244, 63, 94, 0)");
    c.fillStyle = bloom;
    c.beginPath();
    c.arc(sx, sy, sr * 4.8, 0, Math.PI * 2);
    c.fill();

    const sunDisc = c.createLinearGradient(sx, sy - sr, sx, sy + sr);
    sunDisc.addColorStop(0, "#fef9c3");
    sunDisc.addColorStop(0.58, "#fb923c");
    sunDisc.addColorStop(1, "#e11d48");
    c.fillStyle = sunDisc;
    c.beginPath();
    c.arc(sx, sy, sr, 0, Math.PI * 2);
    c.fill();

    // Soft glowing dusk cloud ribbons drifting slowly
    const drawDuskCloud = (cx, cy, cw, ch, col) => {
      const cg = c.createRadialGradient(cx, cy, 4, cx, cy, cw * 0.6);
      cg.addColorStop(0, col);
      cg.addColorStop(1, "rgba(251,146,60,0)");
      c.fillStyle = cg;
      c.beginPath();
      c.ellipse(cx, cy, cw, ch, 0, 0, Math.PI * 2);
      c.fill();
    };
    const dc1 = ((t * 10 + W * 0.18) % (W + 420)) - 210;
    const dc2 = ((t * 7 + W * 0.72) % (W + 420)) - 210;
    drawDuskCloud(dc1, H * 0.19, 175, 26, dark ? "rgba(251,113,133,0.22)" : "rgba(255,237,213,0.58)");
    drawDuskCloud(dc2, H * 0.34, 195, 30, dark ? "rgba(251,146,60,0.20)" : "rgba(254,205,211,0.48)");

    // 5 graceful V-shaped silhouette birds gliding across sky
    c.strokeStyle = dark ? "rgba(254, 215, 170, 0.55)" : "rgba(131, 24, 67, 0.45)";
    c.lineWidth = 1.6;
    c.lineCap = "round";
    for (let i = 0; i < 5; i += 1) {
      const bx = ((t * (18 + i * 3) + i * 95 + W * 0.1) % (W + 80)) - 40;
      const by = H * (0.14 + (i % 3) * 0.06) + Math.sin(t * 2.1 + i) * 6;
      const flap = Math.sin(t * 5.2 + i * 1.4) * 3.5;
      c.beginPath();
      c.moveTo(bx - 8, by + flap);
      c.quadraticCurveTo(bx - 3, by - 4, bx, by);
      c.quadraticCurveTo(bx + 3, by - 4, bx + 8, by + flap);
      c.stroke();
    }

    // 3 rich layered twilight plum/violet mountain ridges
    const ridges = dark
      ? [
          { y0: 0.78, c1: 0.72, c2: 0.84, y1: 0.76, col: "rgba(131, 24, 67, 0.52)" },
          { y0: 0.85, c1: 0.80, c2: 0.90, y1: 0.84, col: "rgba(76, 29, 79, 0.74)" },
          { y0: 0.91, c1: 0.88, c2: 0.95, y1: 0.90, col: "rgba(35, 11, 44, 0.92)" }
        ]
      : [
          { y0: 0.78, c1: 0.72, c2: 0.84, y1: 0.76, col: "rgba(190, 24, 93, 0.20)" },
          { y0: 0.85, c1: 0.80, c2: 0.90, y1: 0.84, col: "rgba(134, 25, 143, 0.26)" },
          { y0: 0.91, c1: 0.88, c2: 0.95, y1: 0.90, col: "rgba(88, 28, 135, 0.36)" }
        ];
    ridges.forEach((rg) => {
      c.fillStyle = rg.col;
      c.beginPath();
      c.moveTo(0, H * rg.y0);
      c.bezierCurveTo(W * 0.32, H * rg.c1, W * 0.66, H * rg.c2, W, H * rg.y1);
      c.lineTo(W, H);
      c.lineTo(0, H);
      c.closePath();
      c.fill();
    });

    // 26 warm golden dust motes rising in dusk glow
    for (let i = 0; i < 26; i += 1) {
      const mx = seeded(i, 61) * W + Math.sin(t * 0.7 + i) * 20;
      const my = H - ((seeded(i, 62) * H + t * (14 + seeded(i, 63) * 16)) % (H * 0.88));
      const mr = 2.2 + seeded(i, 64) * 3.2;
      const a = 0.28 + 0.52 * (0.5 + 0.5 * Math.sin(t * 1.4 + i));
      c.fillStyle = dark ? `rgba(253, 224, 71, ${a.toFixed(3)})` : `rgba(234, 88, 12, ${(a * 0.55).toFixed(3)})`;
      c.beginPath();
      c.arc(mx, my, mr, 0, Math.PI * 2);
      c.fill();
    }
  }

  // -------------------- 12. CYBERPUNK (SYNTHWAVE SUN, CITY SKYLINE & 3D NEON GRID) --------------------
  function drawCyber(c, t) {
    const hy = H * 0.67;
    const vx = W * 0.5;

    // Vivid horizon atmospheric bloom
    const hg = c.createLinearGradient(0, hy - 180, 0, hy + 100);
    hg.addColorStop(0, "rgba(217, 70, 239, 0)");
    hg.addColorStop(0.50, "rgba(217, 70, 239, 0.34)");
    hg.addColorStop(0.68, "rgba(34, 211, 238, 0.28)");
    hg.addColorStop(1, "rgba(34, 211, 238, 0)");
    c.fillStyle = hg;
    c.fillRect(0, hy - 180, W, 280);

    // Iconic retro Synthwave Sun with clean horizontal slices behind horizon
    const sr = Math.min(115, Math.max(70, W * 0.10));
    const sy = hy - sr * 0.28;
    const sunHalo = c.createRadialGradient(vx, sy, sr * 0.3, vx, sy, sr * 2.2);
    sunHalo.addColorStop(0, "rgba(244, 114, 182, 0.38)");
    sunHalo.addColorStop(1, "rgba(217, 70, 239, 0)");
    c.fillStyle = sunHalo;
    c.beginPath();
    c.arc(vx, sy, sr * 2.2, 0, Math.PI * 2);
    c.fill();

    c.save();
    c.beginPath();
    c.arc(vx, sy, sr, 0, Math.PI * 2);
    c.clip();
    const sg = c.createLinearGradient(vx, sy - sr, vx, sy + sr);
    sg.addColorStop(0, "#fef08a");
    sg.addColorStop(0.42, "#fb7185");
    sg.addColorStop(0.85, "#c026d3");
    c.fillStyle = sg;
    c.fillRect(vx - sr, sy - sr, sr * 2, sr * 2);
    // Retro horizontal cut stripes
    c.fillStyle = "#12092e";
    for (let k = 0; k < 6; k += 1) {
      const cutY = sy + 6 + k * 14;
      const cutH = 2.5 + k * 1.4;
      c.fillRect(vx - sr, cutY, sr * 2, cutH);
    }
    c.restore();

    // Futuristic neon city skyline silhouette along left & right horizon edges
    c.fillStyle = "rgba(10, 4, 28, 0.92)";
    const blds = [
      [0, 56, 78], [52, 42, 116], [90, 62, 68], [148, 48, 92], [192, 54, 54],
      [W - 246, 54, 62], [W - 196, 48, 108], [W - 152, 62, 74], [W - 94, 46, 128], [W - 52, 56, 86]
    ];
    blds.forEach(([bx, bw, bh]) => {
      c.fillRect(bx, hy - bh, bw, bh + 4);
      // Tiny lit cyan/magenta windows
      for (let wy = hy - bh + 12; wy < hy - 12; wy += 16) {
        for (let wx = bx + 10; wx < bx + bw - 12; wx += 14) {
          if (seeded(wx + wy, 81) > 0.45) {
            c.fillStyle = seeded(wx, wy) > 0.5 ? "rgba(34,211,238,0.55)" : "rgba(232,121,249,0.55)";
            c.fillRect(wx, wy, 5, 6);
          }
        }
      }
      c.fillStyle = "rgba(10, 4, 28, 0.92)";
    });

    // Twin neon glowing horizon line
    c.strokeStyle = "rgba(34, 211, 238, 0.72)";
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(0, hy);
    c.lineTo(W, hy);
    c.stroke();

    // 19 perspective rays radiating from (vx, hy)
    const rayGrad = c.createLinearGradient(0, hy, 0, H);
    rayGrad.addColorStop(0, "rgba(34, 211, 238, 0.08)");
    rayGrad.addColorStop(0.25, "rgba(34, 211, 238, 0.34)");
    rayGrad.addColorStop(1, "rgba(34, 211, 238, 0.55)");
    c.strokeStyle = rayGrad;
    c.lineWidth = 1.25;
    for (let i = -9; i <= 9; i += 1) {
      const bx = vx + i * (W * 0.12);
      c.beginPath();
      c.moveTo(vx + i * 6, hy);
      c.lineTo(bx, H);
      c.stroke();
    }

    // 12 scrolling horizontal grid lines
    const lines = 12;
    const offset = (t * 0.38) % 1;
    for (let i = 0; i < lines; i += 1) {
      const p = (i + offset) / lines;
      const y = hy + Math.pow(p, 2.05) * (H - hy);
      const a = Math.min(0.62, 0.08 + p * 0.54);
      c.strokeStyle = `rgba(232, 121, 249, ${a.toFixed(3)})`;
      c.lineWidth = 1.1 + p * 0.85;
      c.beginPath();
      c.moveTo(0, y);
      c.lineTo(W, y);
      c.stroke();
    }

    // 24 neon floating sparks in upper sky
    for (let i = 0; i < 24; i += 1) {
      const px = seeded(i, 71) * W;
      const py = seeded(i, 72) * (hy - 26) + Math.sin(t * 0.8 + i) * 12;
      const col = i % 2 === 0 ? "34,211,238" : "232,121,249";
      const a = 0.35 + 0.55 * (0.5 + 0.5 * Math.sin(t * 1.8 + i));
      c.fillStyle = `rgba(${col},${a.toFixed(3)})`;
      c.beginPath();
      c.arc(px, py, 1.8 + (i % 2) * 0.8, 0, Math.PI * 2);
      c.fill();
    }
  }

  const DRAWERS = {
    moonlight: drawMoonlight,
    aurora: drawAurora,
    rain: drawRain,
    sakura: drawSakura,
    glass: drawGlass,
    ocean: drawOcean,
    forest: drawForest,
    sunset: drawSunset,
    cyber: drawCyber
  };

  const STATIC_DRAWERS = {
    studio: drawStudioStatic,
    calm: drawCalmStatic
  };

  function stopAnimLoop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
  }

  function renderStaticOnce(style) {
    if (!ctx) return;
    resizeCanvas();
    ctx.clearRect(0, 0, W, H);
    if (STATIC_DRAWERS[style]) {
      STATIC_DRAWERS[style](ctx);
    } else if (DRAWERS[style]) {
      DRAWERS[style](ctx, 2.4);
    }
  }

  function renderFrame(ts) {
    if (!ctx || !DRAWERS[activeStyle]) {
      rafId = 0;
      return;
    }
    const t = (ts - animStartMs) / 1000;
    ctx.clearRect(0, 0, W, H);
    DRAWERS[activeStyle](ctx, t);
    if (!reducedMotionMq?.matches && !document.hidden) {
      rafId = requestAnimationFrame(renderFrame);
    } else {
      rafId = 0;
    }
  }

  function renderThemeScene(style) {
    if (!document.body) return;
    stopAnimLoop();
    activeStyle = style;

    const scene = ensureCanvas();
    if (!scene) return;

    const oldSl = scene.querySelector(".sc-scanlines");
    if (oldSl) oldSl.remove();

    if (style === "pixel") {
      resizeCanvas();
      if (ctx) ctx.clearRect(0, 0, W, H);
      return;
    }

    if (STATIC_DRAWERS[style]) {
      renderStaticOnce(style);
      return;
    }

    if (!DRAWERS[style]) {
      ctx.clearRect(0, 0, W, H);
      return;
    }

    resizeCanvas();
    if (reducedMotionMq && reducedMotionMq.matches) {
      ctx.clearRect(0, 0, W, H);
      DRAWERS[style](ctx, 2.4);
      return;
    }

    animStartMs = performance.now();
    rafId = requestAnimationFrame(renderFrame);
  }

  let popEl = null;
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
    const nextMeta = getThemeMeta(nextStyle);
    const isQuizApp = !!document.getElementById("btn-theme-start");
    const isPortalDark = document.body.classList.contains("theme-dark");
    const isQuizDark = document.body.classList.contains("dark-card");

    if (nextMeta.autoDark) {
      try { localStorage.setItem(PORTAL_THEME_KEY, "dark"); } catch (_) {}
      if (isQuizApp) {
        if (!isQuizDark) document.getElementById("btn-theme-start").click();
        document.body.classList.add("dark-card");
        document.body.classList.remove("theme-dark");
      } else {
        if (!isPortalDark && document.getElementById("btn-portal-theme")) {
          document.getElementById("btn-portal-theme").click();
        } else if (!isPortalDark && document.getElementById("btn-theme")) {
          document.getElementById("btn-theme").click();
        }
        document.body.classList.add("theme-dark");
      }
    } else if (!nextMeta.autoDark) {
      try { localStorage.setItem(PORTAL_THEME_KEY, "light"); } catch (_) {}
      if (isQuizApp) {
        if (isQuizDark) document.getElementById("btn-theme-start").click();
        document.body.classList.remove("dark-card", "theme-dark");
      } else {
        if (isPortalDark && document.getElementById("btn-portal-theme")) {
          document.getElementById("btn-portal-theme").click();
        } else if (isPortalDark && document.getElementById("btn-theme")) {
          document.getElementById("btn-theme").click();
        }
        document.body.classList.remove("theme-dark", "dark-card");
      }
    }
  }

  function applyUiStyle(style, persist) {
    const prev = getUiStyle();
    const norm = VALID_IDS.has(style) ? style : "studio";
    if (document.body) {
      if (persist) document.body.classList.add("ui-switching");
      THEMES.forEach((t) => document.body.classList.remove("ui-" + t.id));
      document.body.classList.add("ui-" + norm);
    }
    if (persist) {
      try { localStorage.setItem(UI_STYLE_KEY, norm); } catch (_) {}
      if (prev !== norm) syncPolarityOnSwitch(prev, norm);
      if (document.body) {
        void document.body.offsetWidth;
        requestAnimationFrame(() => document.body.classList.remove("ui-switching"));
      }
    }
    renderThemeScene(norm);
    updateToggleButtons(norm);
    renderPopoverItems();
    return norm;
  }

  function renderPopoverItems() {
    if (!popEl) return;
    const cur = getUiStyle();
    const list = popEl.querySelector(".ontap-theme-list");
    if (!list) return;
    list.innerHTML = THEMES.map((t) => {
      const active = t.id === cur;
      const livePill = t.live ? `<span class="ontap-live-tag">LIVE</span>` : "";
      return (
        `<button type="button" class="ontap-theme-item ${active ? "is-active" : ""}" data-pick-ui="${t.id}">` +
        `<span class="ontap-swatch"><span style="background:${t.colors[0]}"></span><span style="background:${t.colors[1]}"></span></span>` +
        `<span><div class="ontap-t-title">${t.icon} ${t.name}${livePill}</div><div class="ontap-t-desc">${t.desc}</div></span>` +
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
    injectPickerAndSceneCss();
    if (!popEl) {
      popEl = document.createElement("div");
      popEl.className = "ontap-theme-pop hidden";
      popEl.setAttribute("role", "menu");
      popEl.innerHTML = `<div class="ontap-theme-pop-hd">🎨 Chọn giao diện & nền động (12 chủ đề)</div><div class="ontap-theme-list"></div>`;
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
    const popW = Math.min(520, window.innerWidth - 20);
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
  // ==================== ONCE-PER-DEVICE CHANGELOG & PER-SECTION GUIDE MODALS ====================
  const CHANGELOG_KEY = "ontap_changelog_seen_v2026_12_22_r2";
  const SECTION_GUIDES = {
    "on-trr-2026": {
      eyebrow: "Hướng dẫn nhanh • Toán",
      title: "📘 Môn Toán — Ôn Toán Rời Rạc 2026 (350 câu)",
      items: [
        ["🧩", "<strong>3 phần tách riêng:</strong> Toán Rời Rạc (100), Đồ Thị (100) và Đại Số – Giải Tích – Xác Suất Thống Kê (150). Chọn nhanh từng phần hoặc tổng ôn."],
        ["💾", "<strong>Tự lưu bài làm dở:</strong> Thoát giữa chừng sẽ tự nhớ vị trí; mở lại chọn <em>Học tiếp</em> hoặc <em>Làm mới</em>."],
        ["⌨️", "<strong>Phím tắt nhanh:</strong> Nhấn <code>A/B/C/D</code> để chọn đáp án và <code>←/→</code> để chuyển câu."]
      ]
    },
    "photoshop-cuoi-ky": {
      eyebrow: "Hướng dẫn nhanh • Photoshop",
      title: "🎨 Photoshop — Đồ Họa Máy Tính (227 câu)",
      items: [
        ["🖼️", "<strong>Phóng to hình minh họa:</strong> Nhấp trực tiếp vào ảnh/sơ đồ giao diện Photoshop CS để xem rõ nút được đánh số."],
        ["📚", "<strong>3 nhóm kiến thức:</strong> Nhóm A (44), Nhóm B (112) và Nhóm C (71) — có thể lọc chỉ làm câu chưa thuộc."],
        ["💾", "<strong>Tự lưu tiến độ:</strong> Câu đã thuộc, câu làm sai và bài làm dở đều lưu sẵn trên thiết bị của bạn."]
      ]
    },
    "phap-luat-dai-cuong": {
      eyebrow: "Hướng dẫn nhanh • Pháp Luật Đại Cương",
      title: "⚖️ Pháp Luật Đại Cương (150 câu)",
      items: [
        ["🎯", "<strong>Ôn nhanh theo trạng thái:</strong> Lọc riêng câu chưa thuộc hoặc câu làm sai để tập trung trước giờ thi."],
        ["🔁", "<strong>Chấm ngay từng câu:</strong> Tự học chọn đáp án sẽ hiện đúng/sai &amp; giải thích tức thì (kể cả đề rút gọn ngẫu nhiên). Muốn <em>Thi thử ẩn đáp án tới khi nộp</em>, hãy vào <strong>Phòng Thi Nhóm</strong>."],
        ["💾", "<strong>Tự lưu bài làm dở:</strong> Có thể quay lại học tiếp bất cứ lúc nào trên cùng trình duyệt."]
      ]
    },
    "tin-hoc-1": {
      eyebrow: "Hướng dẫn nhanh • Tin Học 1",
      title: "💻 Tin Học 1 — Windows & Word (108 câu)",
      items: [
        ["📝", "<strong>Ôn tập chấm ngay &amp; Phòng Thi:</strong> Tự học sẽ hiện đúng/sai ngay để ghi nhớ nhanh; muốn <em>Thi thử ẩn đáp án tới khi nộp</em>, hãy tạo bài trong <strong>Phòng Thi Nhóm</strong>."],
        ["🔀", "<strong>Xáo câu & đáp án:</strong> Bật trộn thứ tự để ghi nhớ bản chất thay vì nhớ máy móc vị trí đáp án."],
        ["💾", "<strong>Tự lưu cục bộ:</strong> Tiến độ và bài làm dở được tự động giữ lại trên thiết bị."]
      ]
    },
    "lich-su-dang": {
      eyebrow: "Hướng dẫn nhanh • Lịch Sử Đảng",
      title: "🏛️ Lịch Sử Đảng — Cuối Kỳ 1 (120 câu)",
      items: [
        ["📚", "<strong>2 nhóm câu hỏi:</strong> Nhóm Trung Bình (70 câu) &amp; Nhóm Khó (50 câu) — có thể lọc chỉ làm câu chưa thuộc."],
        ["🔍", "<strong>Tra cứu bỏ dấu:</strong> Mục Duyệt đề hỗ trợ tìm kiếm không dấu tiếng Việt và tô sáng từ khóa."],
        ["💾", "<strong>Tự lưu &amp; xác nhận nộp:</strong> Bài làm dở tự nhớ qua F5; mọi nút nộp bài đều có hộp xác nhận trước khi chốt."]
      ]
    },
    "phong-thi": {
      eyebrow: "Hướng dẫn nhanh • Phòng Thi Nhóm",
      title: "🏆 Phòng Thi Nhóm (Không giới hạn)",
      items: [
        ["🔑", "<strong>Tạo &amp; vào phòng:</strong> Tạo phòng lấy mã 6 ký tự hoặc gửi link mời. Chủ phòng nộp xong có thể về phòng chờ chỉnh ván sau mà không cưỡng chế người đang làm."],
        ["👁️", "<strong>Xem bài trực tiếp:</strong> Nộp xong xem ngay điểm &amp; số câu đúng; bấm xem góc nhìn trực tiếp người đang làm (chỉ xem, không can thiệp) hoặc đổi người xem."],
        ["💬", "<strong>Bong bóng chat Messenger / Zalo:</strong> Bong bóng tròn tách riêng từng người &amp; Cả phòng, có badge đỏ + xem trước tin, thu phóng &amp; kéo thả tự do."]
      ]
    }
  };

  function detectSectionId() {
    const p = (window.location.pathname || "").toLowerCase();
    for (const key of Object.keys(SECTION_GUIDES)) {
      if (p.includes("/" + key)) return key;
    }
    return null;
  }

  let activeModalOverlay = null;
  let activeModalCleanup = null;
  function closeOnboardingModal() {
    if (typeof activeModalCleanup === "function") {
      const fn = activeModalCleanup;
      activeModalCleanup = null;
      fn();
      return;
    }
    if (activeModalOverlay) {
      activeModalOverlay.remove();
      activeModalOverlay = null;
    }
  }

  function showOnboardingModal(cfg) {
    closeOnboardingModal();
    const ov = document.createElement("div");
    ov.className = "ontap-modal-overlay";
    ov.setAttribute("role", "dialog");
    ov.setAttribute("aria-modal", "true");
    const itemsHtml = cfg.items.map(([ico, html]) =>
      `<li><span class="ontap-modal-ico">${ico}</span><span>${html}</span></li>`
    ).join("");
    ov.innerHTML =
      `<div class="ontap-modal-card">` +
      `<div class="ontap-modal-head">` +
      `<div><span class="ontap-modal-eyebrow">${cfg.eyebrow}</span><h2 class="ontap-modal-title">${cfg.title}</h2></div>` +
      `<button type="button" class="ontap-modal-close" aria-label="Đóng">✕</button>` +
      `</div>` +
      `<ul class="ontap-modal-list">${itemsHtml}</ul>` +
      `<div class="ontap-modal-foot">` +
      `<span class="ontap-modal-note">${cfg.note || "Chỉ hiện tự động lần đầu."}</span>` +
      `<button type="button" class="ontap-modal-btn">${cfg.btnLabel || "Đã hiểu"}</button>` +
      `</div>` +
      `</div>`;
    ov.addEventListener("click", (e) => {
      if (e.target === ov) closeOnboardingModal();
    });
    ov.querySelector(".ontap-modal-close").addEventListener("click", closeOnboardingModal);
    ov.querySelector(".ontap-modal-btn").addEventListener("click", closeOnboardingModal);
    document.body.appendChild(ov);
    activeModalOverlay = ov;
  }

  function maybeShowOnboarding() {
    if (!document.body) return;
    // 1. Homepage: once-per-device What's New modal
    if (document.getElementById("subjects")) {
      let seen = false;
      try { seen = localStorage.getItem(CHANGELOG_KEY) === "1"; } catch (_) { seen = true; }
      if (!seen) {
        try { localStorage.setItem(CHANGELOG_KEY, "1"); } catch (_) {}
        setTimeout(() => {
          showOnboardingModal({
            eyebrow: "✨ Có gì mới • Cập nhật web",
            title: "Chào mừng đến với bản nâng cấp Ôn Thi Cuối Kỳ 1",
            items: [
              ["🎨", "<strong>12 giao diện &amp; nền động mượt:</strong> Đêm Trăng, Anh Đào, Đại Dương, Cực Quang, Đêm Mưa Lofi, Cyberpunk, Liquid Glass, <strong>Pixel Quest vàng ấm</strong>… kèm Sáng/Tối và vẫn thi chung phòng bình thường dù khác giao diện."],
              ["👁️", "<strong>Phòng Thi Nhóm — Xem bài trực tiếp:</strong> Ai nộp xong xem ngay điểm &amp; số câu đúng; chọn xem góc nhìn trực tiếp người đang làm (chỉ xem, không can thiệp), đổi người xem hoặc mở chat ngay."],
              ["💬", "<strong>Bong bóng chat kiểu Messenger / Zalo:</strong> Tách riêng bong bóng tròn từng người &amp; Cả phòng, có badge đỏ + xem trước tin, tách sạch tin riêng khỏi mục Tất cả, thu phóng &amp; kéo thả tự do."],
              ["⚙️", "<strong>Chủ phòng chỉnh ván sau không cưỡng chế:</strong> Nộp xong có thể về phòng chờ chỉnh môn/số câu/chế độ cho ván sau mà không đá người đang làm ra khỏi bài; chỉ mở bắt đầu ván mới khi cả phòng đã nộp xong."],
              ["💾", "<strong>Tự lưu bài làm dở &amp; hướng dẫn nhanh:</strong> Thoát giữa chừng sẽ hỏi <em>Học tiếp / Làm mới</em>, cộng thêm hướng dẫn ngắn lần đầu khi vào từng mục."]
            ],
            note: "Thông báo này chỉ hiện 1 lần trên thiết bị này.",
            btnLabel: "Bắt đầu ôn tập"
          });
        }, 280);
      }
      return;
    }

    // 2. Sub-section: concise first-visit floating guide per section
    const secId = detectSectionId();
    if (!secId) return;
    const guideKey = "ontap_guide_seen_" + secId + "_v1";
    let seenGuide = false;
    try { seenGuide = localStorage.getItem(guideKey) === "1"; } catch (_) { seenGuide = true; }
    if (!seenGuide) {
      setTimeout(() => {
        // Avoid stacking on top of an active unfinished-quiz resume modal
        const resumeOpen = document.querySelector("#resume-modal:not(.hidden), .resume-modal-overlay:not(.hidden)");
        if (resumeOpen) return;
        try { localStorage.setItem(guideKey, "1"); } catch (_) {}
        const g = SECTION_GUIDES[secId];
        showOnboardingModal({
          eyebrow: g.eyebrow,
          title: g.title,
          items: g.items,
          note: "Hướng dẫn chỉ tự hiện lần đầu khi vào mục này.",
          btnLabel: "Đã hiểu"
        });
      }, 320);
    }
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (activeModalOverlay) {
        closeOnboardingModal();
        return;
      }
      if (popEl && !popEl.classList.contains("hidden")) {
        closePopover();
      }
    }
  });
  window.addEventListener("resize", () => {
    if (STATIC_DRAWERS[activeStyle] || (reducedMotionMq && reducedMotionMq.matches)) {
      renderStaticOnce(activeStyle);
    } else {
      resizeCanvas();
    }
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopAnimLoop();
    } else if (DRAWERS[activeStyle]) {
      renderThemeScene(activeStyle);
    }
  });

  function init() {
    try { localStorage.removeItem("ontap_bg_anim_v1"); } catch (_) {}
    injectPickerAndSceneCss();
    injectQuizPageSwitchers();
    applyUiStyle(getUiStyle(), false);
  // ==================== SITE STATS & 5-MIN DWELL TRACKER ====================
  const SITE_STATS_API = "https://ontap-ck1-backend.ontap-ck1-backend.workers.dev";
  const DWELL_TARGET_MS = 300000;
  function renderSiteStats(data) {
    if (!data || typeof data !== "object") return;
    const devEl = document.getElementById("stat-devices");
    const visEl = document.getElementById("stat-visits");
    if (devEl && typeof data.devices === "number") devEl.textContent = data.devices.toLocaleString("vi-VN");
    if (visEl && typeof data.visits === "number") visEl.textContent = data.visits.toLocaleString("vi-VN");
  }
  function initSiteStatsTracker() {
    if (typeof fetch !== "function") return;
    let pinged = false;
    try { pinged = sessionStorage.getItem("ontap_pinged_v1") === "1"; } catch (_) {}
    if (!pinged) {
      try { sessionStorage.setItem("ontap_pinged_v1", "1"); } catch (_) {}
      fetch(SITE_STATS_API + "/api/stats/ping", { method: "POST" })
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => renderSiteStats(d))
        .catch(() => {});
    } else if (document.getElementById("stat-devices") || document.getElementById("stat-visits")) {
      fetch(SITE_STATS_API + "/api/stats")
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => renderSiteStats(d))
        .catch(() => {});
    }

    let counted = false;
    try { counted = sessionStorage.getItem("ontap_visit_counted_v1") === "1"; } catch (_) {}
    if (counted) return;

    let accMs = 0;
    try { accMs = Math.max(0, Number(sessionStorage.getItem("ontap_dwell_ms_v1")) || 0); } catch (_) {}
    let lastTick = Date.now();
    let timerId = null;

    function flushVisitIfReady() {
      if (counted || accMs < DWELL_TARGET_MS) return;
      counted = true;
      try { sessionStorage.setItem("ontap_visit_counted_v1", "1"); } catch (_) {}
      if (timerId) { clearInterval(timerId); timerId = null; }
      fetch(SITE_STATS_API + "/api/stats/visit", { method: "POST", keepalive: true })
        .then((r) => (r.ok ? r.json() : null))
        .then((d) => renderSiteStats(d))
        .catch(() => {});
    }

    function tickDwell() {
      if (counted) return;
      const now = Date.now();
      if (document.visibilityState === "visible") {
        const delta = Math.min(30000, Math.max(0, now - lastTick));
        accMs += delta;
        try { sessionStorage.setItem("ontap_dwell_ms_v1", String(accMs)); } catch (_) {}
        flushVisitIfReady();
      }
      lastTick = now;
    }

    if (accMs >= DWELL_TARGET_MS) {
      flushVisitIfReady();
      return;
    }
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") lastTick = Date.now();
      else tickDwell();
    });
    window.addEventListener("pagehide", tickDwell);
    timerId = setInterval(tickDwell, 10000);
  }

    bindAllButtons();
    maybeShowOnboarding();
    initSiteStatsTracker();

    if (document.body && window.MutationObserver) {
      let lastDark = isDark();
      const obs = new MutationObserver(() => {
        const nowDark = isDark();
        if (nowDark !== lastDark) {
          lastDark = nowDark;
          if (STATIC_DRAWERS[activeStyle] || (reducedMotionMq && reducedMotionMq.matches)) {
            renderStaticOnce(activeStyle);
          }
        }
      });
      obs.observe(document.body, { attributes: true, attributeFilter: ["class"] });
    }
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

  function showConfirmSubmitModal(opts) {
    closeOnboardingModal();
    const prevFocus = document.activeElement;
    const total = Number(opts && opts.total) || 0;
    const answered = Math.max(0, Math.min(total, Number(opts && opts.answered) || 0));
    const unanswered = Math.max(0, total - answered);
    const onConfirm = opts && typeof opts.onConfirm === "function" ? opts.onConfirm : null;
    const onCancel = opts && typeof opts.onCancel === "function" ? opts.onCancel : null;

    const ov = document.createElement("div");
    ov.className = "ontap-modal-overlay";
    ov.setAttribute("role", "dialog");
    ov.setAttribute("aria-modal", "true");
    ov.setAttribute("aria-label", "Xác nhận nộp bài");

    const statusLine = unanswered > 0
      ? `<li><span class="ontap-modal-ico">⚠️</span><span>Chưa trả lời: <strong>${unanswered} câu</strong></span></li>`
      : `<li><span class="ontap-modal-ico">🎉</span><span>Bạn đã trả lời đủ tất cả <strong>${total} câu</strong>!</span></li>`;

    ov.innerHTML =
      `<div class="ontap-modal-card" style="max-width:420px;">` +
      `<div class="ontap-modal-head">` +
      `<div><span class="ontap-modal-eyebrow">Xác nhận trước khi nộp</span><h2 class="ontap-modal-title">🏁 Bạn muốn nộp bài ngay?</h2></div>` +
      `<button type="button" class="ontap-modal-close" aria-label="Đóng">✕</button>` +
      `</div>` +
      `<ul class="ontap-modal-list">` +
      `<li><span class="ontap-modal-ico">✓</span><span>Đã trả lời: <strong>${answered}/${total} câu</strong></span></li>` +
      statusLine +
      `</ul>` +
      `<div class="ontap-modal-foot" style="gap:8px; flex-wrap:wrap;">` +
      `<button type="button" class="ontap-modal-btn-sec" style="padding:9px 14px; border-radius:10px; border:1px solid currentColor; background:transparent; color:inherit; font-family:inherit; font-size:13.5px; font-weight:700; opacity:0.85; cursor:pointer;">← Làm tiếp</button>` +
      `<button type="button" class="ontap-modal-btn">🏁 Xác nhận nộp bài</button>` +
      `</div>` +
      `</div>`;

    const focusables = () => Array.from(ov.querySelectorAll("button:not([disabled])"));
    let closed = false;
    const cleanup = (wasConfirmed) => {
      if (closed) return;
      closed = true;
      document.removeEventListener("keydown", onKey, true);
      if (ov.parentNode) ov.remove();
      if (activeModalOverlay === ov) activeModalOverlay = null;
      if (activeModalCleanup === cancelClose) activeModalCleanup = null;
      if (!wasConfirmed) {
        if (prevFocus && typeof prevFocus.focus === "function") {
          try { prevFocus.focus(); } catch (_) {}
        }
        if (onCancel) onCancel();
      }
    };
    const cancelClose = () => cleanup(false);
    const onKey = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        cleanup(false);
        return;
      }
      if (e.key === "Enter" && e.repeat) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      if (e.key === "Tab") {
        const list = focusables();
        if (!list.length) return;
        const first = list[0], last = list[list.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    ov.addEventListener("click", (e) => {
      if (e.target === ov) cleanup(false);
    });
    ov.querySelector(".ontap-modal-close").addEventListener("click", cancelClose);
    ov.querySelector(".ontap-modal-btn-sec").addEventListener("click", cancelClose);
    ov.querySelector(".ontap-modal-btn").addEventListener("click", () => {
      cleanup(true);
      if (onConfirm) onConfirm();
    });
    document.addEventListener("keydown", onKey, true);
    document.body.appendChild(ov);
    activeModalOverlay = ov;
    activeModalCleanup = cancelClose;
    const cancelBtn = ov.querySelector(".ontap-modal-btn-sec");
    if (cancelBtn) cancelBtn.focus();
  }

  window.ontapUiStyle = {
    KEY: UI_STYLE_KEY,
    STYLES: THEMES.map((t) => t.id),
    get: getUiStyle,
    set: function (s) { return applyUiStyle(s, true); },
    openMenu: togglePopover,
    confirmSubmit: showConfirmSubmitModal,
    showGuide: function (id) {
      const sec = id || detectSectionId();
      if (sec && SECTION_GUIDES[sec]) {
        const g = SECTION_GUIDES[sec];
        showOnboardingModal({ eyebrow: g.eyebrow, title: g.title, items: g.items, note: "Nhấn ✕ hoặc Esc để đóng.", btnLabel: "Đã hiểu" });
      }
    }
  };
  window.ontapConfirmSubmit = showConfirmSubmitModal;
})();
