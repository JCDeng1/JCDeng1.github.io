const EMAIL = "alex.2020.kellen@gmail.com";

const I18N = {
  zh: {
    "nav.about": "關於我",
    "nav.projects": "專案作品",
    "nav.skills": "能力與修課",
    "nav.life": "生活探索",
    "nav.contact": "聯絡",
    "hero.badge": "國立臺灣大學 · 工程 × 軟體開發",
    "hero.greeting": "你好，我是",
    "hero.subtitle": "結合工程力學、自動控制與全端網頁開發的跨領域實踐者。喜歡把生活中的真實需求，做成流暢且能離線運作的互動式數位產品。",
    "hero.ctaProjects": "探索 GitHub 專案",
    "hero.ctaCopy": "複製 Email",
    "hero.m1": "國立臺灣大學",
    "hero.m2": "GitHub 公開專案",
    "hero.m3": "離線應用與互動視覺",
    "hero.zoomHint": "點擊放大檢視",
    "hero.float1": "工程力學 × 自動控制",
    "hero.float2": "SnapLedger & PaperTrade",
    "about.title": "跨足硬派工程與數位產品",
    "about.card1Title": "從力學控制到軟體思維",
    "about.card1Body": "就讀於國立臺灣大學，我的訓練橫跨工程力學、自動控制、離岸風力發電與資料結構。工程背景讓我習慣從系統架構與邊界條件思考問題；而軟體開發則讓我能快速把想法變成手機或瀏覽器上立即可用的工具。",
    "about.tagOia": "NTU OIA 國際引路人計畫",
    "about.photoCaption": "保持好奇心，持續迭代",
    "about.card2Title": "喜歡動手解決真實痛點",
    "about.card2Body": "無論是設計能離線記帳的 SnapLedger Pro PWA、零基礎臺美股模擬交易平台，或是 3D 網頁互動模型，我都偏好親手打磨細節與使用者體驗。",
    "projects.title": "精選 GitHub 專案",
    "projects.fAll": "全部",
    "projects.fPwa": "PWA / JS",
    "projects.fFintech": "金融應用",
    "projects.fWeb3d": "3D & Web",
    "skills.title": "領域能力與核心修課",
    "skills.tabSw": "軟體與網頁開發",
    "skills.tabEng": "工程與控制系統",
    "skills.tabInt": "跨域探索與 AI",
    "life.title": "課堂與程式碼之外",
    "life.l1Title": "登山與戶外挑戰",
    "life.l1Desc": "喜歡走進山林與岩壁步道，在體力與專注力的考驗中保持節奏感，就像除錯一樣一步一步找到著力點。",
    "life.l2Title": "國際交流與引路人社群",
    "life.l2Desc": "參與臺大國際引路人／引水人計畫（NTU OIA），拓展跨文化視野與產業連結。",
    "life.l3Title": "AI 工具與創意實驗",
    "life.l3Desc": "持續嘗試最新的 AI 開發與生成式工具，並對魔術等巧思互動設計抱有濃厚興趣。",
    "contact.title": "歡迎交流合作或實習機會",
    "contact.subtitle": "如果你對我的專案有興趣，或想聊聊工程、軟體開發與產品想法，隨時寄信給我！",
    "contact.copy": "複製信箱"
  },
  en: {
    "nav.about": "About",
    "nav.projects": "Projects",
    "nav.skills": "Skills",
    "nav.life": "Life",
    "nav.contact": "Contact",
    "hero.badge": "National Taiwan University · Engineering × Software",
    "hero.greeting": "Hi, I'm",
    "hero.subtitle": "An interdisciplinary builder at NTU bridging engineering mechanics, automatic control, and interactive web software—turning everyday needs into fast, offline-ready digital products.",
    "hero.ctaProjects": "Explore GitHub Projects",
    "hero.ctaCopy": "Copy Email",
    "hero.m1": "National Taiwan Univ.",
    "hero.m2": "Public GitHub Repos",
    "hero.m3": "Offline Apps & 3D Web",
    "hero.zoomHint": "Click to zoom",
    "hero.float1": "Mechanics × Control",
    "hero.float2": "SnapLedger & PaperTrade",
    "about.title": "Bridging Hard Engineering & Digital Products",
    "about.card1Title": "From Control Systems to Product Thinking",
    "about.card1Body": "At National Taiwan University, my coursework spans Engineering Mechanics, Automatic Control, Offshore Wind Power, and Data Structures. Engineering taught me systems thinking; software lets me ship usable tools fast.",
    "about.tagOia": "NTU OIA International Mentorship",
    "about.photoCaption": "Stay curious, keep iterating",
    "about.card2Title": "Building for Real-World Needs",
    "about.card2Body": "From offline-first expense tracking in SnapLedger Pro PWA to a beginner-friendly US/TW paper-trading simulator and interactive 3D web models, I enjoy sweating the UX details.",
    "projects.title": "Featured GitHub Projects",
    "projects.fAll": "All",
    "projects.fPwa": "PWA / JS",
    "projects.fFintech": "FinTech",
    "projects.fWeb3d": "3D & Web",
    "skills.title": "Capabilities & Core Coursework",
    "skills.tabSw": "Software & Web",
    "skills.tabEng": "Engineering & Control",
    "skills.tabInt": "AI & Interdisciplinary",
    "life.title": "Beyond Code & Classrooms",
    "life.l1Title": "Hiking & Rock Trail Challenges",
    "life.l1Desc": "I love hitting forest trails and steep rock chains—finding steady footing step by step feels a lot like debugging.",
    "life.l2Title": "Global Mentorship Community",
    "life.l2Desc": "Participant in the NTU OIA International Mentorship Program, building cross-cultural perspective and industry connections.",
    "life.l3Title": "AI Tools & Creative Experiments",
    "life.l3Desc": "Actively exploring modern AI coding workflows, generative media, and clever interactive illusions like magic.",
    "contact.title": "Let's Connect or Collaborate",
    "contact.subtitle": "Interested in my projects, engineering background, or internship collaborations? Feel free to reach out!",
    "contact.copy": "Copy Email"
  }
};

const PROJECTS = [
  {
    id: "snapledger-pwa",
    name: "SnapLedger Pro",
    repo: "snapledger-pwa",
    lang: "JavaScript · PWA",
    tags: ["pwa", "fintech"],
    titleZh: "瞬記 SnapLedger Pro",
    titleEn: "SnapLedger Pro PWA",
    descZh: "結合拍照日記、Android 自動記帳與 Apple Glass 風格介面的離線 PWA 應用。",
    descEn: "Offline-first PWA combining photo journaling, Android auto-expense tracking, and an Apple Glass UI.",
    highlightsZh: ["支援離線快取與 PWA 安裝體驗", "針對行動端單手操作與快速記帳優化", "整合拍照日記與帳務紀錄流程"],
    highlightsEn: ["Offline-capable Progressive Web App", "Mobile-first quick expense logging flow", "Combines photo diary with personal ledger"]
  },
  {
    id: "papertrade-learning",
    name: "PaperTrade Learning",
    repo: "papertrade-learning",
    lang: "JavaScript · FinTech",
    tags: ["pwa", "fintech"],
    titleZh: "零基礎臺美股教學與模擬交易 PWA",
    titleEn: "PaperTrade Learning Simulator",
    descZh: "專為初學者打造的臺股／美股投資教學與無風險模擬交易 Progressive Web App。",
    descEn: "Interactive Taiwan & US stock market learning and risk-free paper trading simulator PWA.",
    highlightsZh: ["零門檻投資觀念引導與模擬下單", "支援臺美股市場情境練習", "PWA 架構提供流暢跨裝置體驗"],
    highlightsEn: ["Beginner-friendly investing curriculum", "Simulated TW & US stock trading", "Responsive cross-device PWA"]
  },
  {
    id: "trinx-free2-3d",
    name: "Trinx Free 2 3D",
    repo: "trinx-free2-3d",
    lang: "HTML · 3D Web",
    tags: ["web3d"],
    titleZh: "Trinx Free 2 互動式 3D 網頁",
    titleEn: "Trinx Free 2 Interactive 3D",
    descZh: "以網頁前端技術呈現 3D 空間互動與視覺展示的實驗專案。",
    descEn: "Interactive 3D web visualization and spatial showcase built with modern browser technologies.",
    highlightsZh: ["瀏覽器端即時 3D 互動檢視", "結合產品視覺與輕量化網頁結構", "探索網頁圖學與空間呈現"],
    highlightsEn: ["Real-time browser 3D inspection", "Lightweight web-native presentation", "Interactive spatial showcase"]
  },
  {
    id: "FinalProjectSmartFinance",
    name: "Smart Finance",
    repo: "FinalProjectSmartFinance",
    lang: "HTML · Web App",
    tags: ["fintech", "web3d"],
    titleZh: "智慧理財專題系統",
    titleEn: "Smart Finance Web Project",
    descZh: "聚焦個人財務整理與視覺化分析的網頁期末專題實作。",
    descEn: "Web final project focused on personal finance organization and visual insights.",
    highlightsZh: ["清楚的財務數據整理介面", "互動式前端操作流程", "模組化網頁結構設計"],
    highlightsEn: ["Clean personal finance dashboard", "Interactive client-side workflow", "Modular web architecture"]
  },
  {
    id: "FinalProjectLibrary",
    name: "Library System",
    repo: "FinalProjectLibrary",
    lang: "HTML · Web App",
    tags: ["web3d"],
    titleZh: "圖書館資訊與借閱專題",
    titleEn: "Library Management Web Project",
    descZh: "結合書目檢索、借閱流程與前端介面設計的網頁專題作品。",
    descEn: "Web application project for catalog browsing, borrowing workflows, and clean UI.",
    highlightsZh: ["直覺的館藏搜尋與分類呈現", "完整的使用者查詢體驗", "響應式版面設計"],
    highlightsEn: ["Intuitive catalog search & filtering", "Structured borrowing workflow UI", "Responsive layout"]
  }
];

const SKILLS = {
  software: [
    { name: "JavaScript / PWA", pct: 88, noteZh: "離線快取、Service Worker、互動式前端產品", noteEn: "Offline-first PWAs, Service Workers, interactive UI" },
    { name: "HTML5 / CSS3 / UI Design", pct: 90, noteZh: "響應式排版、Glassmorphism、微互動動效", noteEn: "Responsive layouts, Glassmorphism, micro-interactions" },
    { name: "Data Structures & Algorithms", pct: 82, noteZh: "NTU 資料結構課程訓練與問題拆解", noteEn: "NTU Data Structures & algorithmic problem solving" },
    { name: "Git & GitHub Workflow", pct: 84, noteZh: "版本控制、專案維護與開源託管", noteEn: "Version control, repo management & collaboration" }
  ],
  engineering: [
    { name: "Automatic Control (自動控制)", pct: 86, noteZh: "系統建模、回授控制與動態響應分析", noteEn: "System modeling, feedback loops & dynamic response" },
    { name: "Engineering Mechanics (工程力學)", pct: 88, noteZh: "靜力學、動力學與材料受力分析", noteEn: "Statics, dynamics & structural mechanics" },
    { name: "Offshore Wind Power (離岸風電)", pct: 78, noteZh: "再生能源系統、風機工程與產業應用", noteEn: "Renewable energy systems & offshore engineering" }
  ],
  interests: [
    { name: "AI-Assisted Engineering", pct: 90, noteZh: "善用 AI Agent、LLM 工具加速開發與研究", noteEn: "Leveraging AI agents & LLMs to accelerate building" },
    { name: "FinTech & Market Simulation", pct: 82, noteZh: "臺美股機制理解與模擬交易工具設計", noteEn: "TW/US market mechanics & simulation tools" },
    { name: "Cross-Cultural Leadership", pct: 80, noteZh: "NTU OIA 國際引路人／引水人計畫參與", noteEn: "NTU OIA International Mentorship Program" }
  ]
};

let currentLang = "zh";
let currentFilter = "all";
let currentSkillTab = "software";

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove("show"), 2200);
}

function copyEmail() {
  navigator.clipboard.writeText(EMAIL).then(() => {
    showToast(currentLang === "zh" ? `已複製 ${EMAIL}` : `Copied ${EMAIL}`);
  });
}

function applyLang(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
  document.getElementById("langToggle").textContent = lang === "zh" ? "EN" : "繁中";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.dataset.i18n;
    if (I18N[lang][key]) el.textContent = I18N[lang][key];
  });

  renderProjects();
  renderSkills();
}

function renderProjects() {
  const grid = document.getElementById("projectsGrid");
  const filtered = PROJECTS.filter((p) => currentFilter === "all" || p.tags.includes(currentFilter));

  grid.innerHTML = filtered
    .map(
      (p) => `
      <article class="project-card" data-id="${p.id}" tabindex="0" role="button">
        <div>
          <div class="project-top">
            <span class="project-lang">${p.lang}</span>
            <span class="mono-tag">JCDeng1/${p.repo}</span>
          </div>
          <h3 class="project-title">${currentLang === "zh" ? p.titleZh : p.titleEn}</h3>
          <p class="project-desc">${currentLang === "zh" ? p.descZh : p.descEn}</p>
        </div>
        <div class="project-footer">
          <span>${currentLang === "zh" ? "查看詳情" : "View Details"}</span>
          <span>→</span>
        </div>
      </article>
    `
    )
    .join("");

  grid.querySelectorAll(".project-card").forEach((card) => {
    const open = () => openProjectModal(card.dataset.id);
    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });
}

function renderSkills() {
  const container = document.getElementById("skillsContent");
  const list = SKILLS[currentSkillTab];
  container.innerHTML = `<div class="skills-list">${list
    .map(
      (s) => `
      <div class="skill-item">
        <div class="skill-head">
          <span>${s.name}</span>
          <span class="mono-tag">${s.pct}%</span>
        </div>
        <div class="skill-bar"><div class="skill-fill" style="width:${s.pct}%"></div></div>
        <p class="skill-note">${currentLang === "zh" ? s.noteZh : s.noteEn}</p>
      </div>
    `
    )
    .join("")}</div>`;
}

function openProjectModal(id) {
  const p = PROJECTS.find((item) => item.id === id);
  if (!p) return;
  const highlights = currentLang === "zh" ? p.highlightsZh : p.highlightsEn;
  document.getElementById("modalBody").innerHTML = `
    <span class="project-lang">${p.lang}</span>
    <h2 id="modalTitle" style="margin:12px 0 8px;">${currentLang === "zh" ? p.titleZh : p.titleEn}</h2>
    <p style="color:var(--text-muted); margin-bottom:18px;">${currentLang === "zh" ? p.descZh : p.descEn}</p>
    <ul style="padding-left:20px; margin-bottom:22px; color:var(--text-muted); display:grid; gap:6px;">
      ${highlights.map((h) => `<li>${h}</li>`).join("")}
    </ul>
    <a href="https://github.com/JCDeng1/${p.repo}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
      ${currentLang === "zh" ? "前往 GitHub Repository ↗" : "Open GitHub Repository ↗"}
    </a>
  `;
  document.getElementById("projectModal").classList.add("open");
}

function openLightbox(src, caption) {
  document.getElementById("lightboxImg").src = src;
  document.getElementById("lightboxCaption").textContent = caption;
  document.getElementById("lightboxModal").classList.add("open");
}

function toggleTheme() {
  const html = document.documentElement;
  const next = html.dataset.theme === "dark" ? "light" : "dark";
  html.dataset.theme = next;
  localStorage.setItem("portfolio-theme", next);
  document.getElementById("themeIcon").textContent = next === "dark" ? "☀️" : "🌙";
}

function initCommandPalette() {
  const modal = document.getElementById("cmdModal");
  const input = document.getElementById("cmdInput");
  const list = document.getElementById("cmdList");

  const commands = [
    { label: "Jump to About / 關於我", hint: "#about", action: () => (location.hash = "#about") },
    { label: "Jump to Projects / 專案作品", hint: "#projects", action: () => (location.hash = "#projects") },
    { label: "Jump to Skills / 能力修課", hint: "#skills", action: () => (location.hash = "#skills") },
    { label: "Jump to Life / 生活探索", hint: "#life", action: () => (location.hash = "#life") },
    { label: "Toggle Dark/Light Theme / 切換深淺色", hint: "Theme", action: toggleTheme },
    { label: "Switch Language (繁中 / EN)", hint: "Lang", action: () => applyLang(currentLang === "zh" ? "en" : "zh") },
    { label: "Copy Email Address", hint: EMAIL, action: copyEmail },
    { label: "Open GitHub (@JCDeng1)", hint: "External", action: () => window.open("https://github.com/JCDeng1", "_blank") }
  ];

  function renderCmds(query = "") {
    const q = query.trim().toLowerCase();
    const matched = commands.filter((c) => c.label.toLowerCase().includes(q) || c.hint.toLowerCase().includes(q));
    list.innerHTML = matched
      .map((c, idx) => `<li class="cmd-item" data-idx="${idx}"><span>${c.label}</span><span class="kbd">${c.hint}</span></li>`)
      .join("");
    list.querySelectorAll(".cmd-item").forEach((el, idx) => {
      el.addEventListener("click", () => {
        matched[idx].action();
        modal.classList.remove("open");
      });
    });
  }

  const openCmd = () => {
    modal.classList.add("open");
    input.value = "";
    renderCmds();
    setTimeout(() => input.focus(), 20);
  };

  document.getElementById("cmdTrigger").addEventListener("click", openCmd);
  input.addEventListener("input", () => renderCmds(input.value));
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      modal.classList.contains("open") ? modal.classList.remove("open") : openCmd();
    }
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-backdrop.open").forEach((m) => m.classList.remove("open"));
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem("portfolio-theme") || "dark";
  document.documentElement.dataset.theme = savedTheme;
  document.getElementById("themeIcon").textContent = savedTheme === "dark" ? "☀️" : "🌙";

  applyLang("zh");
  initCommandPalette();

  document.getElementById("themeToggle").addEventListener("click", toggleTheme);
  document.getElementById("langToggle").addEventListener("click", () => applyLang(currentLang === "zh" ? "en" : "zh"));
  document.getElementById("copyEmailHero").addEventListener("click", copyEmail);
  document.getElementById("copyEmailContact").addEventListener("click", copyEmail);

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.dataset.filter;
      renderProjects();
    });
  });

  document.querySelectorAll(".skill-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".skill-tab").forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      currentSkillTab = tab.dataset.tab;
      renderSkills();
    });
  });

  document.querySelectorAll("[data-lightbox]").forEach((el) => {
    el.addEventListener("click", () => {
      const cap = currentLang === "zh" ? el.dataset.captionZh : el.dataset.captionEn;
      openLightbox(el.dataset.lightbox, cap);
    });
  });

  document.getElementById("modalClose").addEventListener("click", () => document.getElementById("projectModal").classList.remove("open"));
  document.getElementById("lightboxClose").addEventListener("click", () => document.getElementById("lightboxModal").classList.remove("open"));
  document.querySelectorAll(".modal-backdrop").forEach((m) => {
    m.addEventListener("click", (e) => {
      if (e.target === m) m.classList.remove("open");
    });
  });

  // Cursor ambient glow
  const glow = document.getElementById("cursorGlow");
  window.addEventListener("pointermove", (e) => {
    glow.style.setProperty("--mx", `${e.clientX}px`);
    glow.style.setProperty("--my", `${e.clientY}px`);
  });

  // Scroll reveal
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
});
