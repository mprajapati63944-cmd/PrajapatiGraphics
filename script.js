const grid = document.getElementById("serviceGrid");
const select = document.getElementById("serviceSelect");

services.forEach(({ name, img }) => {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "svc";

  const pic = document.createElement("div");
  pic.className = "svc-pic";
  pic.dataset.letter = name.charAt(0);
  if (img) {
    const im = new Image();
    im.src = img;
    im.alt = name;
    im.loading = "lazy";
    im.addEventListener("error", () => { im.remove(); pic.classList.add("empty"); });
    pic.appendChild(im);
  } else {
    pic.classList.add("empty");
  }

  const label = document.createElement("span");
  label.textContent = name;
  b.append(pic, label);

  b.addEventListener("click", () => { location.href = "service.html?s=" + encodeURIComponent(name); });
  grid.appendChild(b);

  const o = document.createElement("option");
  o.value = o.textContent = name;
  select.appendChild(o);
});
const other = document.createElement("option");
other.value = other.textContent = "Something else";
select.appendChild(other);

// Mobile menu
const btn = document.querySelector(".menu-btn");
const links = document.getElementById("links");
btn.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  btn.setAttribute("aria-expanded", open);
});
links.addEventListener("click", e => {
  if (e.target.tagName === "A") { links.classList.remove("open"); btn.setAttribute("aria-expanded", false); }
});

// Quote form: saves the order in Supabase. The Database Webhook then emails the shop owner.
// If config.js is not filled in yet, it falls back to opening WhatsApp.
const WHATSAPP = "918178045976";
const form = document.getElementById("quoteForm");
const msg = document.getElementById("formMsg");
const submitBtn = document.getElementById("submitBtn");

function setMsg(text, ok) {
  msg.textContent = text;
  msg.classList.toggle("ok", !!ok);
}

form.addEventListener("submit", async e => {
  e.preventDefault();
  if (form.website && form.website.value) return; // hidden spam-trap field
  const name = form.name.value.trim();
  const phone = form.phone.value.trim();
  const service = form.service.value;
  const details = form.details.value.trim();

  if (!name) { setMsg("Please enter your name."); form.name.focus(); return; }
  if (phone.replace(/\D/g, "").length < 10) { setMsg("Please enter a valid phone number."); form.phone.focus(); return; }

  const configured = typeof SUPABASE_URL === "string" && SUPABASE_URL.startsWith("https://") && !SUPABASE_URL.includes("PASTE");
  if (!configured) {
    const text = `Hello Prajapati Graphics, I am ${name} (${phone}).\nI need: ${service}\nDetails: ${details || "-"}`;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    return;
  }

  submitBtn.disabled = true;
  setMsg("Sending...");
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: SUPABASE_ANON_KEY,
        // Old-style keys (start with "eyJ") also go in Authorization; new "sb_publishable_" keys do not.
        ...(SUPABASE_ANON_KEY.startsWith("eyJ") ? { Authorization: `Bearer ${SUPABASE_ANON_KEY}` } : {}),
        Prefer: "return=minimal"
      },
      body: JSON.stringify({ name, phone, service, details: details || null })
    });
    if (!res.ok) throw new Error("Request failed: " + res.status);
    form.reset();
    setMsg("Thank you! We have received your request and will call you soon.", true);
  } catch (err) {
    console.error(err);
    setMsg("Could not send. Please call us on +91 81780 45976.");
  } finally {
    submitBtn.disabled = false;
  }
});

// ===== Motion =====
document.documentElement.classList.add("js");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Navbar gets a soft shadow once the page is scrolled
const navBar = document.querySelector(".nav");
const onScroll = () => navBar.classList.toggle("scrolled", window.scrollY > 8);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Elements that fade and rise into view as the visitor scrolls (step = delay between neighbours)
function reveal(selector, step = 0.08, cap = 4) {
  document.querySelectorAll(selector).forEach((el, i) => {
    el.classList.add("reveal");
    el.style.setProperty("--d", (i % cap) * step + "s");
  });
}
reveal(".services .eyebrow, .services h2, .services .sub", 0.08, 3);
reveal(".svc", 0.07, 4);
reveal(".why", 0, 1);
reveal(".about-wrap > *", 0.12, 3);
reveal(".tiles img", 0.1, 3);
reveal(".reviews h2, .rating, .reviews .btn", 0.08, 3);
reveal("blockquote", 0.1, 3);
reveal(".cta-bar", 0, 1);
reveal(".contact > *", 0.12, 2);

const revealEls = document.querySelectorAll(".reveal");
if (reduceMotion || !("IntersectionObserver" in window)) {
  revealEls.forEach(el => el.classList.add("in"));
} else {
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("in"); io.unobserve(entry.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  revealEls.forEach(el => io.observe(el));
}

// Google rating counts up from 0 to 4.9 when it appears
const scoreEl = document.querySelector(".score");
if (scoreEl && !reduceMotion && "IntersectionObserver" in window) {
  const target = parseFloat(scoreEl.textContent) || 0;
  scoreEl.textContent = "0.0";
  const so = new IntersectionObserver(entries => {
    if (!entries[0].isIntersecting) return;
    so.disconnect();
    const start = performance.now(), dur = 1200;
    const tick = now => {
      const t = Math.min((now - start) / dur, 1);
      scoreEl.textContent = (target * (1 - Math.pow(1 - t, 3))).toFixed(1);
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, { threshold: 0.6 });
  so.observe(scoreEl);
}

// Highlight the menu link of the section currently on screen
if ("IntersectionObserver" in window) {
  const menuLinks = [...document.querySelectorAll("#links a:not(.btn)")];
  const sectionMap = { home: "#home", services: "#services", why: "#why", about: "#about", contact: "#contact" };
  const setActive = hash => menuLinks.forEach(a => a.classList.toggle("active", a.getAttribute("href") === hash));
  const so2 = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) setActive(sectionMap[e.target.id]); });
  }, { rootMargin: "-45% 0px -50% 0px" });
  Object.keys(sectionMap).forEach(id => { const s = document.getElementById(id); if (s) so2.observe(s); });
}

// ===== PWA: register the service worker and offer an "Install App" button =====
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch(err => console.error("Service worker failed:", err));
  });
}
const installBtn = document.getElementById("installBtn");
let installPrompt = null;
window.addEventListener("beforeinstallprompt", e => {
  e.preventDefault();
  installPrompt = e;
  if (installBtn) installBtn.hidden = false;
});
if (installBtn) {
  installBtn.addEventListener("click", async () => {
    if (!installPrompt) return;
    installPrompt.prompt();
    await installPrompt.userChoice;
    installPrompt = null;
    installBtn.hidden = true;
  });
}
window.addEventListener("appinstalled", () => { if (installBtn) installBtn.hidden = true; });