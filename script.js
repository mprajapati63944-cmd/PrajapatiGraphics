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

// Quote form: opens WhatsApp with the message filled in (no server needed yet)
const WHATSAPP = "918178045976";
document.getElementById("quoteForm").addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target, msg = document.getElementById("formMsg");
  const name = f.name.value.trim();
  if (!name) { msg.textContent = "Please enter your name."; f.name.focus(); return; }
  msg.textContent = "";
  const text = `Hello Prajapati Graphics, I am ${name}.\nI need: ${f.service.value}\nDetails: ${f.details.value.trim() || "-"}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
});