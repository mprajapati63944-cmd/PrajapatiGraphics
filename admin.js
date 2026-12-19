// Admin panel: log in with the Supabase user, then add, edit and delete samples.
const $ = id => document.getElementById(id);
let token = sessionStorage.getItem("pg_admin") || "";
let all = [], editing = null;

const headers = (extra = {}) => ({ apikey: SUPABASE_ANON_KEY, Authorization: `Bearer ${token}`, ...extra });
const rupee = n => "\u20B9" + Number(n).toLocaleString("en-IN");

async function api(path, opts = {}) {
  const r = await fetch(`${SUPABASE_URL}${path}`, { ...opts, headers: headers(opts.headers) });
  if (r.status === 401 || r.status === 403) { logout("Session ended. Please log in again."); throw new Error("auth"); }
  return r;
}

function show(loggedIn) {
  $("loginBox").hidden = loggedIn; $("panel").hidden = !loggedIn; $("logout").hidden = !loggedIn;
}
function logout(msg) {
  token = ""; sessionStorage.removeItem("pg_admin"); show(false);
  $("loginMsg").textContent = msg || "";
}
$("logout").addEventListener("click", () => logout());

$("loginForm").addEventListener("submit", async e => {
  e.preventDefault();
  const f = e.target, m = $("loginMsg");
  m.textContent = "Logging in...";
  try {
    const r = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
      method: "POST", headers: { "Content-Type": "application/json", apikey: SUPABASE_ANON_KEY },
      body: JSON.stringify({ email: f.email.value.trim(), password: f.password.value })
    });
    const d = await r.json();
    if (!r.ok || !d.access_token) { m.textContent = "Wrong email or password."; return; }
    token = d.access_token; sessionStorage.setItem("pg_admin", token);
    f.reset(); m.textContent = ""; start();
  } catch { m.textContent = "Could not connect. Check config.js."; }
});

// ---- Samples list ----
function fillSelects() {
  const sel = document.querySelector('#sampleForm [name="service"]');
  sel.innerHTML = services.map(s => `<option>${s.name.replace(/&/g, "&amp;")}</option>`).join("");
  $("filter").innerHTML = "<option value=''>All services</option>" + services.map(s => `<option>${s.name.replace(/&/g, "&amp;")}</option>`).join("");
}
$("filter").addEventListener("change", renderList);

async function load() {
  const r = await api("/rest/v1/samples?select=*&order=created_at.desc");
  all = r.ok ? await r.json() : [];
  renderList();
}

function renderList() {
  const f = $("filter").value;
  const list = $("list");
  list.innerHTML = "";
  const rows = all.filter(s => !f || s.service === f);
  if (!rows.length) list.innerHTML = "<p>No samples yet.</p>";
  rows.forEach(s => {
    const row = document.createElement("div"); row.className = "item";
    let pic;
    if (s.image_url) { pic = new Image(); pic.src = s.image_url; pic.alt = ""; } else { pic = document.createElement("div"); pic.className = "ph"; }
    const info = document.createElement("div");
    const b = document.createElement("b"); b.textContent = s.title;
    if (!s.active) { const t = document.createElement("span"); t.className = "tag"; t.textContent = "Hidden"; b.append(t); }
    const sm = document.createElement("small");
    sm.textContent = `${s.service} \u00B7 ${s.price != null ? rupee(s.price) + " " + (s.unit || "") : "Price on request"}`;
    info.append(b, sm);
    const acts = document.createElement("div"); acts.className = "acts";
    const ed = document.createElement("button"); ed.className = "btn btn-line btn-sm"; ed.type = "button"; ed.textContent = "Edit";
    ed.addEventListener("click", () => edit(s));
    const del = document.createElement("button"); del.className = "btn btn-line btn-sm"; del.type = "button"; del.textContent = "Delete";
    del.addEventListener("click", () => remove(s));
    acts.append(ed, del);
    row.append(pic, info, acts);
    list.append(row);
  });
}

// ---- Add / edit ----
const form = $("sampleForm");
function resetForm() {
  editing = null; form.reset(); form.unit.value = "per piece"; form.active.checked = true;
  $("formTitle").textContent = "Add a sample"; $("cancelEdit").hidden = true; $("preview").hidden = true; $("saveMsg").textContent = "";
}
$("cancelEdit").addEventListener("click", resetForm);

function edit(s) {
  editing = s;
  form.service.value = s.service; form.title.value = s.title;
  form.price.value = s.price ?? ""; form.unit.value = s.unit || ""; form.active.checked = s.active;
  $("preview").hidden = !s.image_url; if (s.image_url) $("preview").src = s.image_url;
  $("formTitle").textContent = "Edit sample"; $("cancelEdit").hidden = false;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

form.photo.addEventListener("change", () => {
  const f = form.photo.files[0];
  if (f) { $("preview").src = URL.createObjectURL(f); $("preview").hidden = false; }
});

// Shrinks big phone photos to 1000px so the website stays fast
function shrink(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, 1000 / Math.max(img.width, img.height));
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      c.toBlob(b => b ? resolve(b) : reject(new Error("shrink")), "image/jpeg", 0.82);
    };
    img.onerror = () => reject(new Error("image"));
    img.src = URL.createObjectURL(file);
  });
}

async function upload(file) {
  const blob = await shrink(file);
  const name = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.jpg`;
  const r = await api(`/storage/v1/object/samples/${name}`, { method: "POST", headers: { "Content-Type": "image/jpeg" }, body: blob });
  if (!r.ok) throw new Error("upload " + r.status);
  return `${SUPABASE_URL}/storage/v1/object/public/samples/${name}`;
}

form.addEventListener("submit", async e => {
  e.preventDefault();
  const m = $("saveMsg"), btn = $("saveBtn");
  const title = form.title.value.trim();
  if (!title) { m.textContent = "Please enter a sample name."; return; }
  btn.disabled = true; m.classList.remove("ok"); m.textContent = "Saving...";
  try {
    let image_url = editing ? editing.image_url : null;
    if (form.photo.files[0]) image_url = await upload(form.photo.files[0]);
    const body = {
      service: form.service.value, title,
      price: form.price.value === "" ? null : Number(form.price.value),
      unit: form.unit.value.trim() || null, image_url, active: form.active.checked
    };
    const path = editing ? `/rest/v1/samples?id=eq.${editing.id}` : "/rest/v1/samples";
    const r = await api(path, { method: editing ? "PATCH" : "POST", headers: { "Content-Type": "application/json", Prefer: "return=minimal" }, body: JSON.stringify(body) });
    if (!r.ok) throw new Error("save " + r.status);
    resetForm(); m.classList.add("ok"); m.textContent = "Saved!";
    await load();
  } catch (err) { if (err.message !== "auth") { console.error(err); m.textContent = "Could not save. " + err.message; } }
  finally { btn.disabled = false; }
});

async function remove(s) {
  if (!confirm(`Delete "${s.title}"?`)) return;
  try { await api(`/rest/v1/samples?id=eq.${s.id}`, { method: "DELETE" }); await load(); } catch {}
}

function start() { show(true); fillSelects(); load(); }
if (typeof SUPABASE_URL !== "string" || SUPABASE_URL.includes("PASTE")) {
  $("loginMsg").textContent = "config.js is not filled in yet.";
} else if (token) { start(); }