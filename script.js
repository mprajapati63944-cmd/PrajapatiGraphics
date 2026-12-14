// Services list: [Font Awesome free icon, name]. Browse icons at fontawesome.com/search?o=r&m=free
const services = [
  ["fa-ring","Marriage Card"],["fa-envelope-open-text","Invitation Card"],["fa-file-lines","Letter Head"],["fa-id-card","Business Card"],
  ["fa-envelope","Envelopes"],["fa-pen-ruler","Stationery"],["fa-book-open","Booklet"],["fa-tags","Stickers & Labels"],
  ["fa-shirt","T-Shirt Printing"],["fa-utensils","Restaurant Menu"],["fa-id-badge","ID Cards & Lanyards"],["fa-map","Brochures"],
  ["fa-book","Magazine"],["fa-layer-group","Catalogue"],["fa-bullhorn","Flyers"],["fa-file-contract","Leaflet Pamphlet Print"],
  ["fa-image","Posters"],["fa-clone","Tent Cards"],["fa-award","Certificates"],["fa-tag","Danglers"],
  ["fa-newspaper","Newsletter"],["fa-chart-pie","Annual Report Prints"],["fa-folder-open","Pocket Folder"],["fa-calendar-days","Calendar Printing"],
  ["fa-book-bookmark","Diaries Printing Press"],["fa-envelope-open","Invitation Cards"],["fa-chalkboard","Sunboard Stands"],["fa-tent","Canopy"],
  ["fa-flag","Flex Banners & Flex Boards"],["fa-eye","One Vision"],["fa-scissors","Sunboards Cutouts"],["fa-box","Sunpack"]
];

const grid = document.getElementById("serviceGrid");
const select = document.getElementById("serviceSelect");

services.forEach(([icon, name]) => {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "svc";
  b.innerHTML = `<i class="fa-solid ${icon}" aria-hidden="true"></i><span>${name}</span>`;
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