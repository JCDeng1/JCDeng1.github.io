const EMAIL = "alex.2020.kellen@gmail.com";
const root = document.documentElement;
const isEn = () => root.classList.contains("en");

function setLang(en) {
  root.classList.toggle("en", en);
  root.lang = en ? "en" : "zh-Hant";
  try {
    localStorage.setItem("portfolio-lang", en ? "en" : "zh");
  } catch (e) {}
  if (current) showClock(current);
}

function toast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toast.t);
  toast.t = setTimeout(() => el.classList.remove("show"), 2200);
}

function copyEmail() {
  const done = () => toast(isEn() ? "Email copied" : "信箱已複製");
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(EMAIL).then(done, () => toast(EMAIL));
  } else {
    toast(EMAIL);
  }
}

/* Journal: one figure per photo, portraits paired side by side. */
let current = null;
const clock = {};

function showClock(p) {
  current = p;
  clock.date.textContent = p.date;
  clock.place.textContent = isEn() ? p.en : p.zh;
  clock.exif.textContent = p.exif;
  if (clock.time.textContent !== p.time) {
    clock.time.textContent = p.time;
    clock.time.classList.remove("tick");
    void clock.time.offsetWidth;
    clock.time.classList.add("tick");
  }
}

function figure(p) {
  const fig = document.createElement("figure");
  fig.className = "frame " + (p.h > p.w ? "tall" : p.h === p.w ? "square" : "wide");
  fig.style.setProperty("--ar", `${p.w} / ${p.h}`);
  const btn = document.createElement("button");
  btn.type = "button";
  btn.setAttribute("aria-label", `${p.zh} ${p.time}`);
  const img = document.createElement("img");
  img.src = `assets/journal/thumb/${p.src}.jpg`;
  img.srcset = `assets/journal/thumb/${p.src}.jpg 1000w, assets/journal/full/${p.src}.jpg 2200w`;
  img.sizes = p.h > p.w ? "(max-width: 900px) 50vw, 34vw" : "(max-width: 900px) 100vw, 70vw";
  img.width = p.w;
  img.height = p.h;
  img.alt = "";
  img.loading = "lazy";
  img.decoding = "async";
  btn.appendChild(img);
  btn.addEventListener("click", () => openViewer(p));
  const cap = document.createElement("figcaption");
  cap.innerHTML = `<span class="t">${p.time}</span><span class="e">${p.exif}</span>`;
  fig.append(btn, cap);
  fig._photo = p;
  return fig;
}

function renderFrames(list, el) {
  for (let i = 0; i < list.length; i++) {
    const p = list[i];
    const next = list[i + 1];
    if (p.h > p.w && next && next.h > next.w) {
      const row = document.createElement("div");
      row.className = "pair";
      row.append(figure(p), figure(next));
      el.appendChild(row);
      i++;
    } else {
      el.appendChild(figure(p));
    }
  }
}

function openViewer(p) {
  const v = document.getElementById("viewer");
  const img = document.getElementById("viewerImg");
  img.src = `assets/journal/full/${p.src}.jpg`;
  img.alt = isEn() ? p.en : p.zh;
  document.getElementById("viewerCaption").textContent = `${isEn() ? p.en : p.zh}  ${p.date} ${p.time}  ${p.exif}`;
  v.showModal();
}

document.addEventListener("DOMContentLoaded", () => {
  clock.date = document.getElementById("clockDate");
  clock.time = document.getElementById("clockTime");
  clock.place = document.getElementById("clockPlace");
  clock.exif = document.getElementById("clockExif");

  renderFrames(window.JOURNAL.yushan, document.getElementById("framesYushan"));
  renderFrames(window.JOURNAL.singapore, document.getElementById("framesSingapore"));
  showClock(window.JOURNAL.yushan[0]);

  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => e.isIntersecting && showClock(e.target._photo)),
    { rootMargin: "-45% 0px -50% 0px" }
  );
  document.querySelectorAll(".frame").forEach((f) => io.observe(f));

  setLang(isEn());
  document.getElementById("langToggle").addEventListener("click", () => setLang(!isEn()));
  document.getElementById("copyEmail").addEventListener("click", copyEmail);

  const viewer = document.getElementById("viewer");
  viewer.addEventListener("click", (e) => e.target === viewer && viewer.close());
  viewer.addEventListener("close", () => document.getElementById("viewerImg").removeAttribute("src"));

  const header = document.querySelector(".site-header");
  const hero = document.querySelector(".hero");
  new IntersectionObserver(([e]) => header.classList.toggle("solid", !e.isIntersecting), { threshold: 0.05 }).observe(hero);
});
