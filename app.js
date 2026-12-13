{
  const EMAIL = "alex.2020.kellen@gmail.com";
  const root = document.documentElement;
  const isEn = () => root.classList.contains("en");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(pointer: fine)").matches;

  const PROJECTS = [
    { name: "SnapLedger", shot: "snapledger", url: "https://jcdeng1.github.io/snapledger-pwa/",
      zh: "手機記帳 App。拍發票、寫照片日記，資料只存在手機，沒網路也能用。",
      en: "Phone expense tracker with receipt photos and a photo diary. Offline, data stays on the phone." },
    { name: "PaperTrade", shot: "papertrade", url: "https://jcdeng1.github.io/papertrade-learning/",
      zh: "零基礎學投資。先看懂 K 線，再用虛擬資金練習下單台股美股。",
      en: "Investing for beginners: read candlesticks, then practise trading with play money." },
    { name: "Trinx 3D", shot: "trinx", url: "https://jcdeng1.github.io/trinx-free2-3d/",
      zh: "把我的單車做成 3D 模型：模擬變速、算齒比、查故障、記保養。",
      en: "My bike as a 3D model: simulate gears, work out ratios, diagnose faults, log service." },
    { name: "緬名館", shot: "myanmar-name", url: "https://jcdeng1.github.io/myanmar-name-studio/",
      zh: "輸入生日，對應緬甸傳統出生星期字母，附寓意和發音。",
      en: "Enter a birthday to get traditional Burmese weekday letters, meanings and pronunciation." }
  ];

  /* ---------- language ---------- */
  function setLang(en) {
    root.classList.toggle("en", en);
    root.lang = en ? "en" : "zh-Hant";
    try { localStorage.setItem("portfolio-lang", en ? "en" : "zh"); } catch (e) {}
    if (front >= 0) showMeta(front, true);
  }

  /* ---------- toast + copy ---------- */
  function toast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast.t);
    toast.t = setTimeout(() => el.classList.remove("show"), 2000);
  }

  /* ---------- cursor ---------- */
  const cursor = document.getElementById("cursor");
  let mx = innerWidth / 2, my = innerHeight / 2, cx = mx, cy = my;

  /* ---------- stretchy giant type ---------- */
  const chars = [];
  function splitGiants() {
    document.querySelectorAll("[data-stretch]").forEach((el) => {
      [...el.children].forEach((word) => {
        const txt = word.textContent;
        word.textContent = "";
        word.className = "w";
        word.setAttribute("aria-hidden", "true");
        for (const c of txt) {
          const s = document.createElement("span");
          s.className = "ch";
          s.textContent = c;
          s.style.setProperty("--i", chars.length);
          word.appendChild(s);
          chars.push(s);
        }
      });
    });
  }

  function stretch() {
    const R = Math.max(220, innerWidth * 0.22);
    for (const s of chars) {
      const r = s.getBoundingClientRect();
      if (r.bottom < -50 || r.top > innerHeight + 50) continue;
      const d = Math.hypot(mx - (r.left + r.width / 2), my - (r.top + r.height / 2));
      const t = Math.max(0, 1 - d / R);
      const k = t * t * (3 - 2 * t);
      s.style.setProperty("--wd", (62 + 63 * k).toFixed(1));
      s.style.setProperty("--wg", (300 + 600 * k).toFixed(0));
      s.style.setProperty("--c", k > 0.55 ? "var(--hot)" : "var(--ink)");
    }
  }

  /* ---------- 3D ring: cards keep their own aspect, laid out by arc length ---------- */
  const photos = window.PHOTOS;
  const N = photos.length;
  const ring = document.getElementById("ring");
  const wrap = document.getElementById("ringWrap");
  const section = document.querySelector(".ring-section");
  const cards = [];
  let radius = 0, scrollAngle = 0, dragAngle = 0, angle = 0, front = -1;
  let centers = [], widths = [];
  const ambA = document.getElementById("ambA"), ambB = document.getElementById("ambB");
  let ambFlip = true;

  function buildRing() {
    photos.forEach((p, i) => {
      const b = document.createElement("button");
      b.className = "card";
      b.type = "button";
      b.setAttribute("aria-label", p.zh);
      const img = document.createElement("img");
      img.src = `assets/photos/ring/${p.src}.jpg`;
      img.alt = "";
      img.decoding = "async";
      b.appendChild(img);
      b.addEventListener("click", () => { if (!dragMoved) openViewer(p, b); });
      ring.appendChild(b);
      cards.push(b);
    });
    layoutRing();
  }

  function layoutRing() {
    const ch = Math.min(Math.max(innerHeight * 0.42, 220), 470) * (innerWidth < 700 ? 0.7 : 1);
    ring.style.setProperty("--ch", ch + "px");
    const gap = ch * 0.08;
    widths = photos.map((p) => ch * (p.w / p.h));
    const total = widths.reduce((s, w) => s + w + gap, 0);
    radius = total / (2 * Math.PI);
    let acc = 0;
    centers = widths.map((w) => { const c = acc + w / 2; acc += w + gap; return (c / total) * 360; });
    cards.forEach((c, i) => {
      c.style.width = widths[i] + "px";
      c.style.marginLeft = -widths[i] / 2 + "px";
      placeCard(c, i);
    });
  }

  function placeCard(c, i) {
    const on = i === front;
    c.style.transform = `rotateY(${centers[i]}deg) translateZ(${radius + (on ? radius * 0.06 : 0)}px) scale(${on ? 1.08 : 1})`;
  }

  function showMeta(i, force) {
    if (i === front && !force) return;
    const prev = front;
    front = i;
    const p = photos[i];
    if (prev >= 0 && !force) {
      SFX.note(i);
      const t = document.getElementById("rmTitle");
      t.classList.remove("swap");
      void t.offsetWidth;
      t.classList.add("swap");
    }
    document.getElementById("rmCount").textContent = `${String(i + 1).padStart(2, "0")} / ${N}`;
    document.getElementById("rmTitle").textContent = isEn() ? p.en : p.zh;
    root.style.setProperty("--hot", p.c);
    const nextAmb = ambFlip ? ambA : ambB, prevAmb = ambFlip ? ambB : ambA;
    nextAmb.src = `assets/photos/ring/${p.src}.jpg`;
    nextAmb.classList.add("on");
    prevAmb.classList.remove("on");
    ambFlip = !ambFlip;
    cards.forEach((c, k) => {
      c.style.setProperty("--b", k === i ? 1.03 : 0.62);
      c.style.setProperty("--s", k === i ? 1.04 : 0.85);
      placeCard(c, k);
    });
  }

  function frontIndex(a) {
    const look = ((-a % 360) + 360) % 360;
    let best = 0, bd = 1e9;
    centers.forEach((c, i) => { const d = Math.abs(((c - look + 540) % 360) - 180); if (d < bd) { bd = d; best = i; } });
    return best;
  }

  function updateScrollAngle() {
    const r = section.getBoundingClientRect();
    const total = r.height - innerHeight;
    const prog = Math.min(1, Math.max(0, -r.top / total));
    scrollAngle = -prog * 360;
  }

  let dragging = false, dragMoved = false, lastX = 0, vel = 0;
  wrap.addEventListener("pointerdown", (e) => {
    dragging = true; dragMoved = false; lastX = e.clientX; vel = 0;
    wrap.classList.add("dragging");
  });
  addEventListener("pointermove", (e) => {
    mx = e.clientX; my = e.clientY;
    if (!dragging) return;
    const dx = e.clientX - lastX;
    if (Math.abs(dx) > 3) dragMoved = true;
    lastX = e.clientX;
    vel = dx * 0.25;
    dragAngle += vel;
  });
  addEventListener("pointerup", () => {
    dragging = false;
    wrap.classList.remove("dragging");
    setTimeout(() => (dragMoved = false), 0);
  });

  /* ---------- viewer ---------- */
  const viewer = document.getElementById("viewer");
  const vImg = document.getElementById("viewerImg");
  let fromCard = null;

  async function openViewer(p, card) {
    fromCard = card || null;
    vImg.src = `assets/photos/ring/${p.src}.jpg`; // already cached: shows instantly
    vImg.alt = isEn() ? p.en : p.zh;
    document.getElementById("viewerCap").textContent = isEn() ? p.en : p.zh;
    try { await vImg.decode(); } catch (e) {}
    viewer.showModal();
    SFX.shutter();
    viewer.classList.remove("flash");
    void viewer.offsetWidth;
    viewer.classList.add("flash");
    if (!reduce) vImg.animate(zoomFrames(), { duration: 650, easing: "cubic-bezier(.2,.8,.2,1)" });
    const full = new Image();
    full.src = `assets/photos/full/${p.src}.jpg`;
    full.decode().then(() => { if (viewer.open) vImg.src = full.src; }, () => {});
  }

  function zoomFrames() {
    const to = vImg.getBoundingClientRect();
    if (!fromCard || !to.width) return [{ opacity: 0, transform: "scale(.92)" }, { opacity: 1, transform: "none" }];
    const f = fromCard.getBoundingClientRect();
    const dx = f.left + f.width / 2 - (to.left + to.width / 2);
    const dy = f.top + f.height / 2 - (to.top + to.height / 2);
    const k = f.width / to.width;
    return [{ transform: `translate(${dx}px, ${dy}px) scale(${k})`, opacity: 0.6 }, { transform: "none", opacity: 1 }];
  }

  function closeViewer() {
    if (!viewer.open || viewer.classList.contains("closing")) return;
    SFX.swoosh();
    if (reduce) return viewer.close();
    viewer.classList.add("closing");
    const a = vImg.animate([...zoomFrames()].reverse().map((f, i) => (i ? { ...f, opacity: 0 } : f)), {
      duration: 380, easing: "cubic-bezier(.5,0,.75,0)", fill: "forwards"
    });
    a.onfinish = () => { viewer.close(); viewer.classList.remove("closing"); a.cancel(); };
  }

  /* ---------- work list + cursor peek ---------- */
  const peek = document.getElementById("peek");
  const peekImg = peek.querySelector("img");
  let px = mx, py = my;

  function buildWork() {
    const list = document.getElementById("workList");
    PROJECTS.forEach((p) => {
      const li = document.createElement("li");
      li.className = "work-item";
      const a = document.createElement("a");
      a.href = p.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      const shot = document.createElement("span");
      shot.className = "inline-shot";
      const si = document.createElement("img");
      si.src = `assets/work/${p.shot}.jpg`;
      si.alt = "";
      si.loading = "lazy";
      shot.appendChild(si);
      const h = document.createElement("h3");
      h.textContent = p.name;
      const d = document.createElement("p");
      d.innerHTML = `<span class="zh"></span><span class="en"></span>`;
      d.children[0].textContent = p.zh;
      d.children[1].textContent = p.en;
      const go = document.createElement("span");
      go.className = "go";
      go.innerHTML = `<span class="zh">開啟 ↗</span><span class="en">Open ↗</span>`;
      a.append(shot, h, d, go);
      if (fine) {
        a.addEventListener("pointerenter", () => {
          peekImg.src = `assets/work/${p.shot}.jpg`;
          SFX.tick();
          peek.classList.add("on");
          cursor.classList.add("big");
        });
        a.addEventListener("pointerleave", () => {
          peek.classList.remove("on");
          cursor.classList.remove("big");
        });
      }
      li.appendChild(a);
      list.appendChild(li);
    });
  }

  /* ---------- main loop ---------- */
  let lastPx = 0;
  function frame() {
    cx += (mx - cx) * 0.35;
    cy += (my - cy) * 0.35;
    cursor.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;

    const tx = mx + 40, ty = my;
    const dxp = tx - px;
    px += dxp * 0.12;
    py += (ty - py) * 0.12;
    const rot = Math.max(-14, Math.min(14, dxp * 0.08));
    peek.style.transform = `translate3d(${px}px, ${py - 0}px, 0) translate(-10%, -50%) scale(${peek.classList.contains("on") ? 1 : 0.8}) rotate(${rot}deg)`;

    if (!dragging) { vel *= 0.93; dragAngle += vel; }
    updateScrollAngle();
    const target = scrollAngle + dragAngle;
    const step = (target - angle) * (reduce ? 1 : 0.12);
    angle += step;
    SFX.spin(Math.min(1, Math.abs(step) / 2.5));
    ring.style.transform = `translateZ(${-radius}px) rotateX(-6deg) rotateY(${angle}deg)`;
    showMeta(frontIndex(angle));

    if (fine && (Math.abs(mx - lastPx) > 0.5 || true)) stretch();
    lastPx = mx;
    requestAnimationFrame(frame);
  }

  document.addEventListener("DOMContentLoaded", () => {
    splitGiants();
    buildRing();
    buildWork();
    setLang(isEn());
    showMeta(0, true);

    if (fine) document.body.classList.add("has-cursor");
    else {
      // touch: let the name breathe on its own
      let t = 0;
      setInterval(() => {
        t += 0.06;
        const r = document.querySelector(".hero .giant").getBoundingClientRect();
        mx = r.left + (Math.sin(t) * 0.5 + 0.5) * r.width;
        my = r.top + r.height * (0.3 + 0.4 * (Math.cos(t * 0.7) * 0.5 + 0.5));
        stretch();
      }, reduce ? 1e9 : 60);
    }

    document.getElementById("langToggle").addEventListener("click", () => setLang(!isEn()));
    document.getElementById("copyEmail").addEventListener("click", () => {
      const done = () => { SFX.chime(); toast(isEn() ? "Email copied" : "信箱已複製"); };
      if (navigator.clipboard && isSecureContext) navigator.clipboard.writeText(EMAIL).then(done, () => toast(EMAIL));
      else toast(EMAIL);
    });
    viewer.addEventListener("click", (e) => e.target === viewer && closeViewer());
    viewer.querySelector(".viewer-close").addEventListener("click", (e) => { e.preventDefault(); closeViewer(); });
    viewer.addEventListener("cancel", (e) => { e.preventDefault(); closeViewer(); });

    /* sound toggle */
    const sb = document.getElementById("soundToggle");
    const setSound = (v) => {
      SFX.set(v);
      sb.setAttribute("aria-pressed", v);
      document.body.classList.toggle("sound-on", v);
      try { localStorage.setItem("sfx", v ? "1" : "0"); } catch (e) {}
    };
    sb.addEventListener("click", () => { setSound(!SFX.on); SFX.chime(); });
    // remembered "on": the browser still needs one click before it may play, so arm on first interaction
    let wants = false;
    try { wants = localStorage.getItem("sfx") === "1"; } catch (e) {}
    if (wants) {
      document.body.classList.add("sound-on");
      sb.setAttribute("aria-pressed", "true");
      const arm = (e) => { if (e.target.closest("#soundToggle")) return; setSound(true); };
      addEventListener("pointerdown", arm, { once: true });
    }
    document.querySelectorAll(".bar nav a, .contact-row a, #copyEmail").forEach((a) =>
      a.addEventListener("pointerenter", () => SFX.tick(true)));
    addEventListener("resize", layoutRing);
    requestAnimationFrame(frame);
  });
}
