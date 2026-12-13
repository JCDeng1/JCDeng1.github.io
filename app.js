const EMAIL = "alex.2020.kellen@gmail.com";
const root = document.documentElement;

function isEn() {
  return root.classList.contains("en");
}

function setLang(en) {
  root.classList.toggle("en", en);
  root.lang = en ? "en" : "zh-Hant";
  try {
    localStorage.setItem("portfolio-lang", en ? "en" : "zh");
  } catch (e) {}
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
  const fallback = () => {
    const ta = document.createElement("textarea");
    ta.value = EMAIL;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      done();
    } catch (e) {
      toast(EMAIL);
    }
    ta.remove();
  };
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(EMAIL).then(done, fallback);
  } else {
    fallback();
  }
}

document.addEventListener("DOMContentLoaded", () => {
  setLang(isEn());

  document.getElementById("langToggle").addEventListener("click", () => setLang(!isEn()));
  document.getElementById("copyEmail").addEventListener("click", copyEmail);

  const viewer = document.getElementById("viewer");
  const viewerImg = document.getElementById("viewerImg");
  const viewerCaption = document.getElementById("viewerCaption");

  document.querySelectorAll("[data-full]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const caption = isEn() ? btn.dataset.en : btn.dataset.zh;
      viewerImg.src = btn.dataset.full;
      viewerImg.alt = caption;
      viewerCaption.textContent = caption;
      viewer.showModal();
    });
  });

  viewer.addEventListener("click", (e) => {
    if (e.target === viewer) viewer.close();
  });
  viewer.addEventListener("close", () => viewerImg.removeAttribute("src"));

  const links = document.querySelectorAll(".nav a");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => a.getAttribute("href") === `#${entry.target.id}` ? a.setAttribute("aria-current", "location") : a.removeAttribute("aria-current"));
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  document.querySelectorAll("main section[id]").forEach((s) => observer.observe(s));
});
