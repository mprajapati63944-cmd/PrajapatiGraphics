// Service page: samples from Supabase, cart (saved on this phone), and order sending.
const $ = id => document.getElementById(id);
const rupee = n => "\u20B9" + Number(n).toLocaleString("en-IN");
const configured = typeof SUPABASE_URL === "string" && SUPABASE_URL.startsWith("https://") && !SUPABASE_URL.includes("PASTE");
const hdr = () => ({
  "Content-Type": "application/json", apikey: SUPABASE_ANON_KEY,
  ...(SUPABASE_ANON_KEY.startsWith("eyJ") ? { Authorization: `Bearer ${SUPABASE_ANON_KEY}` } : {})
});

const svcName = new URLSearchParams(location.search).get("s") || "";
const svc = services.find(s => s.name === svcName);
if (!svc) location.replace("index.html#services");
$("svcTitle").textContent = svcName;
document.title = svcName + " | Prajapati Graphics";

// ---- Cart ----
let cart = [];
try { cart = JSON.parse(localStorage.getItem("pg_cart") || "[]"); } catch { cart = []; }
const inCart = id => cart.some(i => i.id === id);

function saveCart() {
  try { localStorage.setItem("pg_cart", JSON.stringify(cart)); } catch {}
  renderCart();
  document.querySelectorAll(".add").forEach(b => {
    const on = inCart(b.dataset.id);
    b.textContent = on ? "Added \u2713" : "Add to cart";
    b.classList.toggle("added", on);
  });
}

function renderCart() {
  $("cartCount").textContent = cart.reduce((n, i) => n + i.qty, 0);
  const box = $("cartLines");
  box.innerHTML = "";
  if (!cart.length) box.innerHTML = '<p class="empty-cart">Your cart is empty.</p>';
  cart.forEach(item => {
    const row = document.createElement("div");
    row.className = "line";
    const img = document.createElement("img");
    img.src = item.image || "logo-mark.png"; img.alt = "";
    const info = document.createElement("div");
    info.className = "line-info";
    const t = document.createElement("b"); t.textContent = item.title;
    const p = document.createElement("small");
    p.textContent = item.price != null ? `${rupee(item.price)} ${item.unit || ""}` : "Price on request";
    const q = document.createElement("label");
    q.className = "qty"; q.append("Qty ");
    const inp = document.createElement("input");
    inp.type = "number"; inp.min = 1; inp.max = 100000; inp.value = item.qty;
    inp.addEventListener("change", () => { item.qty = Math.max(1, Math.min(100000, parseInt(inp.value) || 1)); saveCart(); });
    q.append(inp);
    info.append(t, p, q);
    const rm = document.createElement("button");
    rm.type = "button"; rm.className = "x"; rm.setAttribute("aria-label", "Remove"); rm.textContent = "\u00D7";
    rm.addEventListener("click", () => { cart = cart.filter(i => i.id !== item.id); saveCart(); });
    row.append(img, info, rm);
    box.append(row);
  });
  const priced = cart.length && cart.every(i => i.price != null);
  const sum = cart.reduce((n, i) => n + (i.price || 0) * i.qty, 0);
  $("cartTotal").textContent = !cart.length ? "" : priced ? `Estimated total: ${rupee(sum)}` : "Final price will be confirmed on call.";
  $("cartForm").hidden = !cart.length;
}

function openCart(open) {
  $("drawer").classList.toggle("open", open);
  $("drawer").setAttribute("aria-hidden", !open);
  $("shade").hidden = !open;
}
$("cartBtn").addEventListener("click", () => openCart(true));
$("closeCart").addEventListener("click", () => openCart(false));
$("shade").addEventListener("click", () => openCart(false));
document.addEventListener("keydown", e => { if (e.key === "Escape") openCart(false); });

// ---- Samples ----
async function loadSamples() {
  if (!configured) return [];
  try {
    const r = await fetch(`${SUPABASE_URL}/rest/v1/samples?select=*&active=eq.true&service=eq.${encodeURIComponent(svcName)}&order=created_at.desc`, { headers: hdr() });
    return r.ok ? await r.json() : [];
  } catch { return []; }
}

function sampleCard(s) {
  const el = document.createElement("article");
  el.className = "sample";
  const pic = document.createElement("div");
  pic.className = "sample-pic";
  if (s.image_url) {
    const im = new Image(); im.src = s.image_url; im.alt = s.title; im.loading = "lazy";
    im.addEventListener("error", () => im.remove());
    pic.append(im);
  }
  const body = document.createElement("div");
  body.className = "sample-body";
  const h = document.createElement("h3"); h.textContent = s.title;
  const pr = document.createElement("p"); pr.className = "price";
  pr.textContent = s.price != null ? `${rupee(s.price)} ${s.unit || ""}` : "Price on request";
  const b = document.createElement("button");
  b.type = "button"; b.className = "btn btn-red btn-sm add"; b.dataset.id = s.id;
  b.addEventListener("click", () => {
    if (inCart(s.id)) { openCart(true); return; }
    cart.push({ id: s.id, title: s.title, service: svcName, price: s.price, unit: s.unit, image: s.image_url, qty: 1 });
    saveCart();
  });
  body.append(h, pr, b);
  el.append(pic, body);
  return el;
}

loadSamples().then(list => {
  $("status").hidden = true;
  if (!list.length) { $("svcSub").hidden = true; $("direct").hidden = false; }
  else list.forEach(s => $("samples").append(sampleCard(s)));
  saveCart();
});

// ---- Sending orders ----
async function sendOrder(order, msgEl, btn, onDone) {
  const set = (t, good) => { msgEl.textContent = t; msgEl.classList.toggle("ok", !!good); };
  if (order.phone.replace(/\D/g, "").length < 10) { set("Please enter a valid phone number."); return; }
  if (!order.name) { set("Please enter your name."); return; }
  if (!configured) {
    const lines = (order.items || []).map(i => `- ${i.title} x ${i.qty}`).join("\n");
    const text = `Hello Prajapati Graphics, I am ${order.name} (${order.phone}).\nService: ${order.service}\n${lines}\n${order.details || ""}`;
    window.open(`https://wa.me/918178045976?text=${encodeURIComponent(text)}`, "_blank", "noopener");
    return;
  }
  btn.disabled = true; set("Sending...");
  try {
    const r = await fetch(`${SUPABASE_URL}/rest/v1/orders`, {
      method: "POST", headers: { ...hdr(), Prefer: "return=minimal" },
      body: JSON.stringify({ name: order.name, phone: order.phone, service: order.service.slice(0, 100), details: order.details || null, items: order.items || null })
    });
    if (!r.ok) throw new Error(r.status);
    set("Thank you! We have received your order and will call you soon.", true);
    onDone();
  } catch (e) { console.error(e); set("Could not send. Please call us on +91 81780 45976."); }
  finally { btn.disabled = false; }
}

const fields = f => ({ name: f.name.value.trim(), phone: f.phone.value.trim(), details: f.details.value.trim() });

$("directForm").addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target;
  sendOrder({ ...fields(f), service: svcName }, $("directMsg"), f.querySelector("button"), () => f.reset());
});

$("cartForm").addEventListener("submit", e => {
  e.preventDefault();
  const f = e.target;
  const items = cart.map(({ title, service, price, unit, qty }) => ({ title, service, price, unit, qty }));
  const service = [...new Set(cart.map(i => i.service))].join(", ");
  sendOrder({ ...fields(f), service, items }, $("cartMsg"), f.querySelector("button"), () => { cart = []; saveCart(); f.reset(); });
});