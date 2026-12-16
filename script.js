// SERVICES LIST
// To show a photo on a service card, put its link or file path between the quotes after img:
//   img: "https://example.com/photo.jpg"       (a link to a photo on the internet)
//   img: "images/services/marriage-card.jpg"   (a photo you uploaded to your own website folder)
// Leave img: "" to show a neutral placeholder. Photos are cropped to fit automatically.
const services = [
  { name: "Marriage Card", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYkN0t6BuCEbfa-8ukZt0aC6gXGP-XqNh5lzAZk3xv0Q&s=10" },
  { name: "Invitation Card", img: "https://images.pexels.com/photos/14961288/pexels-photo-14961288.jpeg" },
  { name: "Letter Head", img: "https://plus.unsplash.com/premium_photo-1726754742476-915c95b6ed4d?q=80&w=821&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" },
  { name: "Business Card", img: "https://cms.cloudinary.vpsvc.com/images/if_ar_gt_1.1/c_scale,t_pdpHeroGallery_Gallery/if_else/c_scale,w_816/if_end/f_auto,q_auto:best,dpr_1.0/legacy_dam/en-ie/S001917118/NPIB-46493-Standard-BC-Hero-001" },
  { name: "Envelopes", img: "https://images.pexels.com/photos/17262454/pexels-photo-17262454.jpeg" },
  { name: "Stationery", img: "https://5.imimg.com/data5/SELLER/Default/2024/6/428062293/GI/NR/ZW/4354612/stationery-graphic-design-services.jpg" },
  { name: "Booklet", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJUZMyUTRwldTLiAvujdJqF9zVapQp4-UWX-998VS5dIqvba-ZbLmRigg&s=10" },
  { name: "Stickers & Labels", img: "https://images.pexels.com/photos/14602294/pexels-photo-14602294.jpeg" },
  { name: "T-Shirt Printing", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjB_G4HrDIowwiOBNi9S1-eRBXLCwUZoeACxNr004uEg&s" },
  { name: "Restaurant Menu", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT9fs2FcJbhMcUWz60N82-mBW6RWvPqANCMXDW6i5fB9g&s=10" },
  { name: "ID Cards & Lanyards", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTErmEZifx_xzgRNNMAm-hxoHmHslLj9XaufNWj22I4ZAserCHw9cdJoGM&s=10" },
  { name: "Brochures", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQGxcGYbh0gCBmX8qzsPzLwvPUhEPiFCMhAZtsU4ioN5WzseNQow4E7FhkX&s=10" },
  { name: "Magazine", img: "https://images.pexels.com/photos/8084481/pexels-photo-8084481.jpeg" },
  { name: "Catalogue", img: "https://tint.creativemarket.com/Jvrwjv0FnfomFBAXZMv2SQrUEPKRZtrOWInppaBOKtA/width:1200/height:800/gravity:nowe/rt:fill-down/el:1/czM6Ly9maWxlcy5jcmVhdGl2ZW1hcmtldC5jb20vaW1hZ2VzL3NjcmVlbnNob3RzL3Byb2R1Y3RzLzQ5MTYvNDkxNjcvNDkxNjcyMTEvY2F0YWxvZ19icm9jaHVyXzAxLW8uanBn?1697598253" },
  { name: "Flyers", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSyl6H3UO7f49KVO5x2vKOF3WPWws5rJnQSxE12iHSQ2A&s=10" },
  { name: "Leaflet Pamphlet Print", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT1kVsUSXu2qb_zCxEunKdmW_cHagk3YyQ5lzi80mZEag&s=10" },
  { name: "Posters", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCfIBrvYzMgtPCfxJgSW_00C5y6PW9KVI6obfTQxUf0g&s" },
  { name: "Tent Cards", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQdl-KZcvMAmiuHyrq3fRI1DaFPV6W9PrUJCVq0w5BFzilwZnx5MxRYY4CS&s=10" },
  { name: "Certificates", img: "https://d1e8vjamx1ssze.cloudfront.net/product-images/certificateachievement-2-1.webp" },
  { name: "Danglers", img: "https://img.magnific.com/free-vector/flat-design-christmas-sale-tag-collection_52683-52472.jpg?semt=ais_hybrid&w=740&q=80" },
  { name: "Newsletter", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXRCXvcFQ0fvAzUxcyEu2HBt0NMOnBvKJF6NazUxQCAaUkEhF4RaM8h7s&s=10" },
  { name: "Annual Report Prints", img: "https://www.boominternational.co.in/images/Annual-Report.jpg" },
  { name: "Pocket Folder", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2sJoHMT_23RmeGMNCX_ISpPeK1CDs2LgUVSlTWcEg70Pg1f58Fo1QysRr&s=10" },
  { name: "Calendar Printing", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQilm9EZgWASb5-kQSK8SN1nCsKJ3_kjtLDZt1tPoI6Vw&s=10" },
  { name: "Diaries Printing Press", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQV58SRvdMzxXg7ugMzzIzsgS9x4mpaIHTuf3DH0kl0m8x5GGER_CMrv9Q&s=10" },
  { name: "Sunboard Stands", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTVAmZBoAe6D3RNjI6fup_aPIs0Jj6OLjMNDnEqhvGV0Q6BN9R1b4lCmc4&s=10" },
  { name: "Canopy", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8ezf-upvIfgzWQfGJtdsz1slaIlecJYYKBX7DgowvqP_ije9ZH1g5ikZ7&s=10" },
  { name: "Flex Banners & Flex Boards", img: "https://5.imimg.com/data5/SELLER/Default/2024/10/457526382/CD/VZ/TQ/81197852/flex.png" },
  { name: "One Vision", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvh06M61j_WYskEZE-456SkAS5JAwT5Bl17DGi2DTKbasWXjfZQEU8ggY&s=10" },
  { name: "Sunboards Cutouts", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWiVtX9gBrIXrclkh6Nl6VteZ2oXwJL8qCNQHg6NyC_TgjTB9rS4tPOS-l&s=10" },
  { name: "Sunpack", img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJIJeCiKXKzmIstn4IL3Yx0JjaxmyipoyO09nxTXfICg&s=10" }
];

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

  b.addEventListener("click", () => {
    select.value = name;
    document.getElementById("quote").scrollIntoView({ behavior: "smooth" });
  });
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