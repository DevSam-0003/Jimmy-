/* ══════════════════════════════════════════════════════════════
   جيمي فايلز — script.js
   ══════════════════════════════════════════════════════════════ */

/* ───────── إعدادات اللينكات (عدّل من هنا بس) ─────────
   لو لينك فاضي "" هيظهر على الكارت علامة "لسه"
   ومفيش حاجة هتتفتح بالغلط. */
const LINKS = {
  youtube:         "https://youtube.com/@jimmyfiles-17?si=QY7fjySh4EYfny7F",
  whatsappChannel: "https://whatsapp.com/channel/0029Vb9yYXU5Ejy7ddDh9k3M",
  whatsappGroup:   "https://chat.whatsapp.com/EzNtCPUkhRzInJpbSsh5TZ?s=cl&p=a&iam=2",
  telegramChannel: "https://t.me/jimmyfiles_tl",
  telegramGroup:   "https://t.me/jimmyfiles17"
};

/* أسماء صور الموقع (لازم تكون في نفس الفولدر) */
const IMAGES = {
  portrait: "jimmy-portrait.jpg",
  banner:   "jimmy-banner.jpg"
};

/* ───────── يوزرات التواصل ─────────
   اكتب اليوزر من غير @ وهيتحول للينك صح ويظهر قسم "تواصل معانا".
   واتساب: https://wa.me/اليوزر   —   تلجرام: https://t.me/اليوزر
   لو سيبتهم فاضيين القسم مش بيظهر. */
const USERNAMES = { whatsapp: "jimmyfiles", telegram: "Jimmycodeing" };

const clean = (u) => u.trim().replace(/^@/, "");
const CONTACT_URL = {
  whatsapp: (u) => "https://wa.me/" + clean(u),
  telegram: (u) => "https://t.me/" + clean(u)
};
const contactSection = document.getElementById("contact");
let hasContact = false;
document.querySelectorAll("[data-contact]").forEach((el) => {
  const key = el.dataset.contact;
  const user = (USERNAMES[key] || "").trim();
  if (user) {
    el.href = CONTACT_URL[key](user);
    el.target = "_blank";
    el.rel = "noopener noreferrer";
    hasContact = true;
  } else {
    el.hidden = true;
  }
});
if (contactSection && hasContact) contactSection.hidden = false;

/* ───────── تركيب اللينكات ───────── */
const toast = document.getElementById("toast");
let toastTimer;

function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("is-on");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-on"), 2600);
}

document.querySelectorAll("[data-link]").forEach((el) => {
  const url = (LINKS[el.dataset.link] || "").trim();
  if (url) {
    el.href = url;
    el.target = "_blank";
    el.rel = "noopener noreferrer";
  } else {
    el.classList.add("is-pending");
    el.addEventListener("click", (e) => {
      e.preventDefault();
      showToast("اللينك ده هيتضاف قريب");
    });
  }
});

/* ───────── الصور (ولو مش موجودة يظهر بديل شيك) ───────── */
document.querySelectorAll("img[data-img]").forEach((img) => {
  const box = img.closest("[data-img-box]");
  img.addEventListener("error", () => box && box.classList.add("img-failed"));
  img.src = IMAGES[img.dataset.img];
});

/* ───────── الهيدر عند السكرول ───────── */
const header = document.getElementById("siteHeader");
let headerStuck = false;
const onScroll = () => {
  const nextStuck = window.scrollY > 24;
  if (nextStuck !== headerStuck) {
    headerStuck = nextStuck;
    header.classList.toggle("is-stuck", nextStuck);
  }
};
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

/* ───────── قايمة الموبايل ───────── */
const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("mainNav");

function closeMenu() {
  nav.classList.remove("is-open");
  menuBtn.setAttribute("aria-expanded", "false");
}

menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  menuBtn.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));

/* ───────── تمييز القسم الحالي في القايمة ───────── */
const navLinks = [...nav.querySelectorAll("a")];
const sections = navLinks
  .map((a) => document.querySelector(a.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window) {
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          navLinks.forEach((a) =>
            a.classList.toggle("is-active", a.getAttribute("href") === "#" + en.target.id)
          );
        }
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => spy.observe(s));
}

/* ───────── ظهور العناصر تدريجيًا ───────── */
const revealEls = document.querySelectorAll("[data-reveal]");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("is-in");
          io.unobserve(en.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealEls.forEach((el) => io.observe(el));
  /* العناصر اللي ظاهرة أول ما الصفحة تفتح */
  setTimeout(() => {
    revealEls.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add("is-in");
    });
  }, 150);
} else {
  revealEls.forEach((el) => el.classList.add("is-in"));
}

/* ───────── توهج الكروت يتبع الماوس ───────── */
if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  document.querySelectorAll(".link-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--x", (e.clientX - r.left) + "px");
      card.style.setProperty("--y", (e.clientY - r.top) + "px");
    }, { passive: true });
  });
}

/* ───────── توهج الماوس العام (للشاشات الكبيرة) ───────── */
const glow = document.querySelector(".cursor-glow");
if (glow && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  window.addEventListener("pointermove", (e) => {
    glow.style.opacity = "1";
    glow.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
  }, { passive: true });
}

/* ───────── السنة في الفوتر ───────── */
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();
