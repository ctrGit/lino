"use strict";
/* Mi armario · app instalable. Todo se guarda en este dispositivo (IndexedDB). */

const CATS = ["Camisas", "Camisetas y tops", "Sudaderas", "Jerseys y punto", "Pantalones y faldas", "Vestidos y monos", "Abrigos y chaquetas", "Calzado", "Bolsos", "Accesorios"];
/* Subcategorías de cada categoría (opcionales en cada prenda). */
const SUBS = {
  "Camisas": ["Camisa", "Blusa", "Sobrecamisa"],
  "Camisetas y tops": ["Camiseta", "Top", "Polo", "Body"],
  "Sudaderas": ["Con capucha", "Sin capucha", "Con cremallera"],
  "Jerseys y punto": ["Jersey", "Rebeca", "Chaleco"],
  "Pantalones y faldas": ["Pantalón", "Vaquero", "Falda", "Short", "Legging"],
  "Vestidos y monos": ["Vestido", "Mono"],
  "Abrigos y chaquetas": ["Abrigo", "Plumas", "Chaqueta", "Blazer", "Cazadora", "Gabardina"],
  "Calzado": ["Zapatillas", "Botas", "Sandalias", "Zapatos", "Tacones", "Bailarinas"],
  "Bolsos": ["Bolso de mano", "Bandolera", "Shopper", "Mochila"],
  "Accesorios": ["Collar", "Pendientes", "Gafas", "Pañuelo", "Bufanda", "Cinturón", "Gorro"],
};
const NOSUB = "Sin subcategoría";
/* Tiendas de serie. Desde Ajustes se ocultan o se añaden otras (meta.stores). */
const STORES = {
  "Inditex": ["Zara", "Massimo Dutti", "Pull&Bear", "Bershka", "Stradivarius", "Oysho", "Lefties"],
  "Grupo H&M": ["H&M", "COS", "& Other Stories", "ARKET", "Weekday"],
  "Otras tiendas": ["Mango", "Uniqlo", "Primark", "Sfera", "El Corte Inglés", "Cortefiel", "Springfield", "Women'secret", "Parfois", "Bimba y Lola", "Adolfo Domínguez", "Scalpers", "Desigual", "Levi's", "Nike", "Adidas", "Decathlon", "Zalando", "ASOS", "Shein", "Vinted"],
};
const SEAS = ["Verano", "Invierno", "Entretiempo"];
const OCC = ["Diario", "Trabajo", "Deporte", "Evento"];
const COLORS = { "Negro": "#1d1a18", "Blanco": "#fbfaf7", "Gris": "#9a9590", "Beige": "#d6c3a3", "Marrón": "#7a5230", "Azul marino": "#1f2a52", "Azul": "#3f6fb0", "Verde": "#4f6f52", "Rojo": "#b0322b", "Rosa": "#e3a2b3", "Amarillo": "#e8c14a", "Naranja": "#d9792b", "Morado": "#6f4a94", "Estampado": "linear-gradient(45deg,#c0392b,#e8c14a,#3f6fb0)" };
const MES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const DIA = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
const DIA3 = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
const MES3 = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
const ITEM_PX = 720, LOOK_PX = 720, ORIG_PX = 1600, PHOTO_BG = "#f4efe8";
const BACKUP_DAYS = 14;
/* Checklist de maleta: extras con los que empieza cada una y otros que se sugieren. */
const PACK_EXTRAS = ["Cargadores", "Cinturones", "Sujetadores", "Bragas", "Calcetines", "Botiquín"];
const PACK_TIPS = ["DNI o pasaporte", "Neceser", "Pijama", "Gafas de sol"];
const PACK_MAX = 30; // días de viaje
const HANGER = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 6a2 2 0 1 1 2 2v1.5L3.5 15.6a1 1 0 0 0 .6 1.9h15.8a1 1 0 0 0 .6-1.9L12 9.5"/></svg>';
const GEAR = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></svg>';
const BAG = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="8" width="16" height="12" rx="2"/><path d="M9 8V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V8M9 8v12M15 8v12"/></svg>';
const FILTER = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16M7 12h10M10 18h4"/></svg>';

/* ---------------- utilidades ---------------- */
const $ = (s) => document.querySelector(s);
function el(tag, cls, text) { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
function btn(cls, text, fn) { const b = el("button", cls, text); b.type = "button"; if (fn) b.onclick = fn; return b; }
const key = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
const parseKey = (k) => { const [y, m, d] = k.split("-").map(Number); return new Date(y, m - 1, d); };
const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const todayKey = () => key(new Date());
const monday = (d) => addDays(d, -((d.getDay() + 6) % 7));
const longDate = (k) => { const d = parseKey(k); return d.getDate() + " de " + MES[d.getMonth()]; };
const uid = (p) => p + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const asArr = (v) => Array.isArray(v) ? v.filter((x) => typeof x === "string" && x) : (typeof v === "string" && v ? [v] : []);
/* Las prendas y copias antiguas podían tener «Todo el año»: equivale a todas las temporadas. */
const toSeasons = (v) => { const a = asArr(v); return a.includes("Todo el año") ? SEAS.slice() : SEAS.filter((x) => a.includes(x)); };
/* «Evento / fiesta» pasó a llamarse «Evento»; las ocasiones que ya no existen se ignoran. */
const toOccs = (v) => { const a = asArr(v).map((x) => (x === "Evento / fiesta" ? "Evento" : x)); return OCC.filter((x) => a.includes(x)); };
function toast(msg) { const t = $("#toast"); t.textContent = msg; t.classList.add("show"); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove("show"), 2600); }

/* ---------------- almacenamiento (IndexedDB) ----------------
   Todo el acceso a datos pasa por "store", para poder conectar
   una nube propia más adelante sin rehacer la app. */
const store = {
  db: null,
  open() {
    return new Promise((res, rej) => {
      const r = indexedDB.open("armario", 1);
      r.onupgradeneeded = () => {
        const db = r.result;
        db.createObjectStore("items", { keyPath: "id" });
        db.createObjectStore("days", { keyPath: "date" });
        db.createObjectStore("looks", { keyPath: "id" });
        db.createObjectStore("photos", { keyPath: "id" });
        db.createObjectStore("meta", { keyPath: "k" });
      };
      r.onsuccess = () => { this.db = r.result; res(); };
      r.onerror = () => rej(r.error);
    });
  },
  tx(names, mode, fn) {
    return new Promise((res, rej) => {
      const t = this.db.transaction(names, mode); let out;
      t.oncomplete = () => res(out); t.onerror = () => rej(t.error); t.onabort = () => rej(t.error);
      out = fn(t);
    });
  },
  all(name) { return new Promise((res, rej) => { const r = this.db.transaction(name).objectStore(name).getAll(); r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); }); },
  put(name, v) { return this.tx([name, "meta"], "readwrite", (t) => { t.objectStore(name).put(v); t.objectStore("meta").put({ k: "lastChange", v: Date.now() }); }); },
  del(name, id) { return this.tx([name, "meta"], "readwrite", (t) => { t.objectStore(name).delete(id); t.objectStore("meta").put({ k: "lastChange", v: Date.now() }); }); },
  async meta(k) { const all = await this.all("meta"); const m = all.find((x) => x.k === k); return m ? m.v : null; },
  setMeta(k, v) { return this.tx(["meta"], "readwrite", (t) => { t.objectStore("meta").put({ k, v }); }); },
};

/* ---------------- estado ---------------- */
let items = [], days = {}, looks = [], photoURL = {}, meta = {};
const ui = { tab: "semana", cal: "semana", week: monday(new Date()), month: new Date(), day: null, cat: "Todas", sub: "", scroll: {}, fSeas: [], fOcc: [], fCol: [], arch: false, sheet: null };

async function loadAll() {
  const [its, ds, lks, phs, ms] = await Promise.all(["items", "days", "looks", "photos", "meta"].map((n) => store.all(n)));
  items = its.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  days = {}; ds.forEach((d) => { if (d.ids && d.ids.length) days[d.date] = d.ids; });
  looks = lks;
  Object.values(photoURL).forEach((u) => URL.revokeObjectURL(u)); photoURL = {};
  phs.forEach((p) => { if (p.blob) photoURL[p.id] = URL.createObjectURL(p.blob); });
  meta = {}; ms.forEach((m) => (meta[m.k] = m.v));
}
async function setPhoto(id, blob) {
  await store.put("photos", { id, blob });
  if (photoURL[id]) URL.revokeObjectURL(photoURL[id]);
  photoURL[id] = URL.createObjectURL(blob);
}
async function removePhoto(id) { if (!id) return; await store.del("photos", id); if (photoURL[id]) URL.revokeObjectURL(photoURL[id]); delete photoURL[id]; }
const touch = () => { meta.lastChange = Date.now(); };

async function saveItem(it) { it.updatedAt = Date.now(); const i = items.findIndex((o) => o.id === it.id); if (i >= 0) items[i] = it; else items.unshift(it); await store.put("items", it); touch(); }
async function deleteItem(id) {
  const it = items.find((o) => o.id === id); items = items.filter((o) => o.id !== id);
  await store.del("items", id);
  for (const k of Object.keys(days)) if (days[k].includes(id)) await saveDay(k, days[k].filter((x) => x !== id));
  if (it && it.photo) await removePhoto(it.photo);
  if (it && it.orig) await removePhoto(it.orig);
  touch();
}
async function saveDay(k, ids) { if (ids.length) days[k] = ids; else delete days[k]; await store.put("days", { date: k, ids, updatedAt: Date.now() }); touch(); }
async function saveLook(l) { l.updatedAt = Date.now(); const i = looks.findIndex((o) => o.id === l.id); if (i >= 0) looks[i] = l; else looks.push(l); await store.put("looks", l); touch(); }
async function deleteLook(id) {
  const l = looks.find((o) => o.id === id); looks = looks.filter((o) => o.id !== id); await store.del("looks", id);
  if (l && l.photo && !looks.some((o) => o.photo === l.photo)) await removePhoto(l.photo);
  touch();
}

/* Checklists de maleta, guardadas en meta.packs por el día de salida:
   { "2026-12-27": { title, days, items: [ids], ok: [ids], list: [{ id, t, ok }] } }.
   "days" son los días de viaje, "items" las prendas sueltas, "ok" las prendas ya metidas y "list" los extras.
   Las prendas de los outfits no se copian aquí: se leen del calendario, así que siempre coinciden. */
const packs = () => meta.packs || {};
async function savePack(k, p) {
  const all = { ...packs() }; if (p) all[k] = p; else delete all[k];
  meta.packs = all; touch(); await store.setMeta("packs", all); await store.setMeta("lastChange", meta.lastChange);
}
const packDays = (k, p) => Array.from({ length: p.days }, (_, i) => key(addDays(parseKey(k), i)));
/* Prendas de la maleta, cada una una sola vez: las de los outfits (con sus días) y las sueltas. */
function packClothes(k, p) {
  const m = new Map(), get = (it) => m.get(it.id) || m.set(it.id, { it, days: [], ok: p.ok.includes(it.id) }).get(it.id);
  packDays(k, p).forEach((d) => itemsOf(d).forEach((it) => get(it).days.push(d)));
  p.items.forEach((id) => { const it = items.find((i) => i.id === id); if (it) get(it); });
  return [...m.values()];
}
function packTotals(k, p = packs()[k]) { const all = packClothes(k, p).concat(p.list); return { n: all.length, done: all.filter((x) => x.ok).length }; }
const packCount = (k, p) => { const t = packTotals(k, p); return t.done + "/" + t.n; };
const packStatus = (k, p) => { const t = packTotals(k, p), n = t.n - t.done; return !t.n ? "Lista vacía" : !n ? "Todo listo" : n === 1 ? "Falta 1 cosa" : "Faltan " + n + " cosas"; };
/* Día de salida del viaje que incluye el día k (o undefined). */
const packOf = (k) => packs()[k] ? k : Object.keys(packs()).sort().reverse().find((s) => s < k && packDays(s, packs()[s]).includes(k));
const packTitle = (k) => packs()[k].title.trim() || "Maleta";
const nearDate = (k) => k === todayKey() ? "Hoy" : k === key(addDays(new Date(), 1)) ? "Mañana" : longDate(k);

/* ---------------- fotos ----------------
   Se reducen y se guardan como JPEG. Antes de convertir se pinta un fondo
   claro: así las prendas recortadas (fondo transparente) no salen en negro. */
function loadImage(blob) {
  return new Promise((res, rej) => {
    const url = URL.createObjectURL(blob), im = new Image();
    im.onload = () => { URL.revokeObjectURL(url); res(im); };
    im.onerror = () => { URL.revokeObjectURL(url); rej(new Error("foto")); };
    im.src = url;
  });
}
/* Dibuja una imagen (o un trozo: sx, sy, sw, sh) reducida a "max" px sobre fondo claro y la guarda como JPEG. */
function toJpeg(src, max, sx = 0, sy = 0, sw = src.naturalWidth || src.width, sh = src.naturalHeight || src.height) {
  return new Promise((res, rej) => {
    const s = Math.min(1, max / Math.max(sw, sh));
    const cv = document.createElement("canvas"); cv.width = Math.max(1, Math.round(sw * s)); cv.height = Math.max(1, Math.round(sh * s));
    const cx = cv.getContext("2d"); cx.fillStyle = PHOTO_BG; cx.fillRect(0, 0, cv.width, cv.height); cx.drawImage(src, sx, sy, sw, sh, 0, 0, cv.width, cv.height);
    cv.toBlob((b) => { cv.width = cv.height = 0; b ? res(b) : rej(new Error("foto")); }, "image/jpeg", 0.85);
  });
}
async function processPhoto(file, max) { return toJpeg(await loadImage(file), max); }
function pickPhoto() {
  return new Promise((res) => {
    const f = $("#filePhoto"); f.value = "";
    f.onchange = () => res(f.files[0] || null);
    f.click();
  });
}
function pickPhotos() {
  return new Promise((res) => {
    const f = $("#filePhotos"); f.value = "";
    f.onchange = () => res([...f.files]);
    f.click();
  });
}
const itemLabel = (it) => it.name || it.sub || it.cat || "Por completar";
function photoBox(id, cls, colorName) {
  const d = el("div", "ph" + (cls ? " " + cls : ""));
  if (id && photoURL[id]) d.style.backgroundImage = "url(" + photoURL[id] + ")";
  else { d.innerHTML = HANGER; if (colorName && COLORS[colorName] && !COLORS[colorName].startsWith("linear")) { d.style.background = COLORS[colorName]; d.style.color = isDark(COLORS[colorName]) ? "#fff" : "var(--ink)"; } }
  return d;
}
/* foto entera, sin recortar a la forma de tarjeta */
function bigPhoto(id, colorName, alt) {
  if (!id || !photoURL[id]) return photoBox(null, "", colorName);
  const im = el("img", "bigph"); im.src = photoURL[id]; im.alt = alt || ""; return im;
}
function isDark(hex) { const n = parseInt(hex.slice(1), 16), r = n >> 16, g = (n >> 8) & 255, b = n & 255; return r * 0.299 + g * 0.587 + b * 0.114 < 140; }

/* ---------------- render general ---------------- */
function render() {
  document.querySelectorAll(".tab").forEach((t) => t.classList.toggle("on", t.dataset.tab === ui.tab));
  const m = $("#main"); m.replaceChildren();
  ({ armario: renderArmario, semana: renderSemana, looks: renderLooks, ajustes: renderAjustes })[ui.tab](m);
  restoreBars();
}
function go(tab) { ui.tab = tab; if (tab === "ajustes") aj.asked = false; closeSheet(); render(); window.scrollTo(0, 0); }

/* Barras de botones deslizables: recuerdan su posición cuando se vuelve a dibujar la pantalla. */
let bars = [];
function chipBar(list, isOn, onPick, id, cls) {
  const c = el("div", "chips scroll" + (cls ? " " + cls : ""));
  list.forEach((v) => c.append(btn("chip" + (isOn(v) ? " on" : ""), v, () => { ui.scroll[id] = c.scrollLeft; onPick(v); })));
  c.addEventListener("scroll", () => { ui.scroll[id] = c.scrollLeft; }, { passive: true });
  bars.push([c, id]); return c;
}
function restoreBars() {
  const y = window.scrollY;
  bars.forEach(([c, id]) => {
    c.scrollLeft = ui.scroll[id] || 0;
    // si el botón elegido queda cortado por un borde, lo enseña entero
    const on = c.querySelector(".on"); if (!on) return;
    const a = on.getBoundingClientRect(), b = c.getBoundingClientRect();
    if (a.right > b.right - 20) c.scrollLeft += a.right - b.right + 20; else if (a.left < b.left + 20) c.scrollLeft += a.left - b.left - 20;
  });
  bars = []; if (window.scrollY !== y) window.scrollTo(0, y);
}
/* Categorías y, al elegir una, sus subcategorías. "st" guarda { cat, sub }. */
function catBars(parent, st, id, redraw) {
  parent.append(chipBar(["Todas"].concat(CATS), (c) => st.cat === c, (c) => { if (st.cat !== c) { st.cat = c; st.sub = ""; ui.scroll[id + "-sub"] = 0; } redraw(); }, id));
  if (st.cat === "Todas") return;
  const subs = SUBS[st.cat].slice();
  if (st.sub === NOSUB || (items.some((i) => i.cat === st.cat && i.sub) && items.some((i) => i.cat === st.cat && !i.sub))) subs.push(NOSUB);
  parent.append(chipBar(subs, (v) => st.sub === v, (v) => { st.sub = st.sub === v ? "" : v; redraw(); }, id + "-sub", "sub"));
}
const inCat = (i, st) => st.cat === "Todas" || (i.cat === st.cat && (!st.sub || (st.sub === NOSUB ? !i.sub : i.sub === st.sub)));

/* ---------------- tiendas ---------------- */
const storePrefs = () => meta.stores || { custom: [], hidden: [] };
async function saveStores(p) { meta.stores = p; await store.setMeta("stores", p); touch(); await store.setMeta("lastChange", meta.lastChange); }
const allStores = () => Object.values(STORES).flat().concat(storePrefs().custom);
/* Añade una tienda (o vuelve a mostrar la que ya existía) y devuelve su nombre. */
async function addStore(name) {
  const n = name.trim().replace(/\s+/g, " ").slice(0, 40); if (!n) return "";
  const p = storePrefs(), had = allStores().find((x) => x.toLowerCase() === n.toLowerCase());
  await saveStores(had ? { ...p, hidden: p.hidden.filter((x) => x !== had) } : { ...p, custom: p.custom.concat(n) });
  return had || n;
}
/* Selector de tienda para las fichas. "st.adding" muestra el campo para escribir una nueva. */
function storeField(d, st) {
  const w = el("div", "col"); w.style.gap = "8px";
  const sel = el("select"), p = storePrefs(), opt = (box, v, t) => { const o = el("option", "", t || v); o.value = v; box.append(o); };
  opt(sel, "", "Sin indicar");
  if (d.store && (!allStores().includes(d.store) || p.hidden.includes(d.store))) opt(sel, d.store);
  Object.entries({ "Mis tiendas": p.custom, ...STORES }).forEach(([g, list]) => {
    const vis = list.filter((x) => !p.hidden.includes(x)); if (!vis.length) return;
    const og = el("optgroup"); og.label = g; vis.forEach((x) => opt(og, x)); sel.append(og);
  });
  opt(sel, "+", "+ Añadir otra tienda…");
  sel.value = st.adding ? "+" : d.store || "";
  sel.onchange = () => { st.adding = sel.value === "+"; if (!st.adding) d.store = sel.value; refreshSheet(); if (st.adding) { const i = $("#newStore"); if (i) i.focus(); } };
  const l = el("label", "f", "Tienda"); l.append(sel); w.append(l);
  if (st.adding) w.append(newStoreRow(async (n) => { d.store = n; st.adding = false; refreshSheet(); }));
  return w;
}
function newStoreRow(done) {
  const r = el("div", "row newstore"), i = el("input"); i.id = "newStore"; i.placeholder = "Nombre de la tienda"; i.maxLength = 40; i.setAttribute("aria-label", "Nombre de la tienda");
  const ok = async () => { if (!i.value.trim()) { toast("Escribe el nombre de la tienda."); return; } try { done(await addStore(i.value)); } catch (e) { toast("No se pudo guardar la tienda."); } };
  i.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); ok(); } };
  r.append(i, btn("btn pri", "Añadir", ok)); return r;
}
function openStores() {
  openSheet((s) => {
    sheetHead(s, "Tiendas", el("span"), btn("btn link", "Listo", () => { closeSheet(); render(); }));
    s.append(el("div", "small mute", "Desmarca las que no uses y dejarán de salir al añadir prendas. Las prendas que ya la tengan la conservan."));
    s.append(newStoreRow((n) => { refreshSheet(); toast(n + " está en tu lista"); }));
    const p = storePrefs();
    Object.entries({ "Mis tiendas": p.custom, ...STORES }).forEach(([g, list]) => {
      if (!list.length) return;
      const box = el("div", "storelist"); box.append(el("div", "eyebrow", g));
      list.forEach((x) => {
        const r = el("div", "storerow"), l = el("label"), c = el("input"); c.type = "checkbox"; c.checked = !p.hidden.includes(x);
        c.onchange = async () => { const q = storePrefs(); try { await saveStores({ ...q, hidden: c.checked ? q.hidden.filter((y) => y !== x) : q.hidden.concat(x) }); } catch (e) { toast("No se pudo guardar el cambio."); } refreshSheet(); };
        l.append(c, el("span", "", x)); r.append(l);
        if (p.custom.includes(x)) r.append(btn("btn del small", "Quitar", async () => { const q = storePrefs(); await saveStores({ custom: q.custom.filter((y) => y !== x), hidden: q.hidden.filter((y) => y !== x) }); refreshSheet(); }));
        box.append(r);
      });
      s.append(box);
    });
  });
}

function itemsOf(k) { return (days[k] || []).map((id) => items.find((i) => i.id === id)).filter(Boolean); }
function looksOf(k) { return looks.filter((l) => l.date === k); }

function header(title, sub, right) {
  const h = el("div", "head"); const l = el("div");
  if (sub && sub.eyebrow) l.append(el("div", "eyebrow", sub.eyebrow));
  l.append(el("h1", "", title));
  if (sub && sub.text) l.append(el("div", "small mute", sub.text));
  h.append(l); if (right) h.append(right); return h;
}

function standalone() { return window.navigator.standalone === true || matchMedia("(display-mode: standalone)").matches; }
function backupDue() {
  if (!items.length && !looks.length) return null;
  const last = meta.lastBackup || 0, change = meta.lastChange || 0;
  if (!last) return items.length >= 5 ? "Aún no has guardado ninguna copia de seguridad." : null;
  const daysAgo = Math.floor((Date.now() - last) / 864e5);
  if (change > last && daysAgo >= BACKUP_DAYS) return "Hace " + daysAgo + " días de tu última copia de seguridad.";
  return null;
}

/* ---------------- ARMARIO ---------------- */
function filtered() {
  return items.filter((i) => !!i.arch === ui.arch && inCat(i, ui)
    && (!ui.fSeas.length || i.seasons.some((s) => ui.fSeas.includes(s)))
    && (!ui.fOcc.length || i.occs.some((o) => ui.fOcc.includes(o)))
    && (!ui.fCol.length || ui.fCol.includes(i.color)));
}
function itemCard(it, onclick) {
  const b = btn("item" + (it.arch ? " arch" : "")); b.append(photoBox(it.photo, "", it.color));
  if (it.todo) b.append(el("span", "todo", "Por completar"));
  const t = el("div"); t.append(el("b", "", itemLabel(it)));
  const kind = it.sub || it.cat; if (it.name && kind) t.append(el("small", "", kind));
  b.append(t); b.onclick = onclick; return b;
}
function renderArmario(m) {
  const n = ui.fSeas.length + ui.fOcc.length + ui.fCol.length;
  const fb = btn("btn", null, openFiltros); fb.innerHTML = FILTER; fb.append(document.createTextNode(n ? "Filtros · " + n : "Filtros"));
  const active = items.filter((i) => !i.arch).length;
  m.append(header("Armario", { text: ui.arch ? "Prendas archivadas" : active + (active === 1 ? " prenda" : " prendas") }, fb));
  const todo = items.filter((i) => i.todo).length;
  if (todo && !ui.arch) { const b = el("div", "banner"); b.append(el("div", "", todo === 1 ? "Tienes 1 prenda por completar." : "Tienes " + todo + " prendas por completar."), btn("btn pri", "Completar", () => openTodo())); m.append(b); }
  catBars(m, ui, "arm", render);
  if (n) {
    const r = el("div", "chips"); ui.fSeas.concat(ui.fOcc, ui.fCol).forEach((t) => r.append(el("span", "tag", t)));
    r.append(btn("btn link small", "Quitar filtros", () => { ui.fSeas = []; ui.fOcc = []; ui.fCol = []; render(); })); m.append(r);
  }
  const list = filtered();
  if (!items.length) {
    const e = el("div", "empty"); e.append(el("div", "", "Tu armario está vacío."), el("br"), btn("btn pri", "Añadir tu primera prenda", () => openItem(null)), el("br"), el("br"), btn("btn", "Añadir varias fotos a la vez", importMany)); m.append(e);
  } else if (!list.length) m.append(el("div", "empty", ui.arch ? "No tienes prendas archivadas con estos filtros." : "No hay prendas con estos filtros."));
  else { const g = el("div", "grid3 closet"); list.forEach((it) => g.append(itemCard(it, () => openView(it)))); m.append(g); }
  if (items.some((i) => i.arch) || ui.arch) { const a = btn("btn text mute", ui.arch ? "Volver al armario activo" : "Ver prendas archivadas", () => { ui.arch = !ui.arch; render(); }); a.style.alignSelf = "center"; a.style.textDecoration = "underline"; m.append(a); }
}

/* ---------------- SEMANA / MES ---------------- */
function banners(m) {
  if (!standalone()) {
    const b = el("div", "banner"); const t = el("div");
    t.append(el("b", "", "Instálala antes de empezar. "), document.createTextNode("En Safari, toca Compartir y luego «Añadir a pantalla de inicio». Lo que guardes aquí en Safari no pasa a la app instalada."));
    b.append(t); m.append(b);
  }
  const due = backupDue();
  if (due) { const b = el("div", "banner"); b.append(el("div", "", due), btn("btn pri", "Hacer copia", () => go("ajustes"))); m.append(b); }
}
function todayCard() {
  const tk = todayKey(), c = el("div", "card hero"), mine = itemsOf(tk), lk = looksOf(tk), has = mine.length || lk.length;
  const top = el("div", "spread"); top.append(el("h2", "", has ? "Tu outfit de hoy" : "¿Qué te pones hoy?"), btn("btn link", has ? "Cambiar" : "Elegir", () => openDay(tk))); c.append(top);
  if (has) {
    const g = el("div", "thumbs");
    const add = (box, label, fn) => { const b = btn("", null, fn); b.setAttribute("aria-label", label); b.append(box); g.append(b); };
    lk.forEach((l) => add(photoBox(l.photo, "tiny"), "Tu look", () => openLook(l)));
    mine.forEach((it) => add(photoBox(it.photo, "tiny", it.color), itemLabel(it), () => openView(it)));
    c.append(g);
  }
  return c;
}
/* Acceso a la checklist que empieza el día k. "back" es el día al que vuelve «Atrás». */
function packRow(k, label, back) {
  const b = btn("packrow", null, () => openPack(k, back)); b.innerHTML = BAG;
  const t = el("span", "t"); t.append(el("b", "", label), el("small", "mute", packStatus(k))); b.append(t);
  if (packTotals(k).n) b.append(el("span", "act", packCount(k)));
  return b;
}
/* En la pantalla de inicio: las maletas de hoy y de los dos días siguientes, porque se preparan antes de salir. */
function packSoon(m) {
  for (let i = 0; i < 3; i++) { const k = key(addDays(new Date(), i)); if (packs()[k]) m.append(packRow(k, packTitle(k) + " · " + nearDate(k))); }
}
/* ---------------- DIARIO ----------------
   Un día en grande. Las flechas solo pasan por días con prendas o look. */
function doneDays() { return [...new Set(Object.keys(days).concat(looks.map((l) => l.date)))].filter((k) => itemsOf(k).length || looksOf(k).length).sort(); }
function diaryDay(list) { const want = ui.day || todayKey(); return list.filter((k) => k <= want).pop() || list[0]; }
function renderDiario(m) {
  const list = doneDays(), tk = todayKey(), foot = el("div", "row center");
  if (!list.length) {
    const e = el("div", "empty"); e.append(el("div", "", "Aún no hay días con outfit."), el("br"), btn("btn pri", "Elegir el outfit de hoy", () => openDay(tk))); m.append(e); return;
  }
  const k = diaryDay(list), i = list.indexOf(k), d = parseKey(k), lk = looksOf(k), mine = itemsOf(k);
  const nav = el("div", "weeknav");
  const arrow = (t, label, to) => { const b = btn("icon-btn", t, () => { ui.day = to; render(); }); b.setAttribute("aria-label", label); b.disabled = !to; return b; };
  const rel = { [tk]: "Hoy", [key(addDays(new Date(), -1))]: "Ayer", [key(addDays(new Date(), 1))]: "Mañana" }[k], wd = DIA[d.getDay()];
  const mid = el("div", "mid"); mid.append(el("h2", "", rel || wd[0].toUpperCase() + wd.slice(1)), el("span", "small mute", (rel ? wd + ", " : "") + longDate(k) + (d.getFullYear() !== new Date().getFullYear() ? " de " + d.getFullYear() : "")));
  nav.append(arrow("‹", "Día anterior con outfit", list[i - 1]), mid, arrow("›", "Día siguiente con outfit", list[i + 1])); m.append(nav);
  lk.forEach((l) => { const b = btn("lookbig", null, () => openLook(l)); b.append(bigPhoto(l.photo, "", "Look del " + longDate(k))); if (l.note) b.append(el("span", "small mute", l.note)); m.append(b); });
  if (mine.length) { const g = el("div", (lk.length || mine.length > 4 ? "grid3" : "grid") + " closet"); mine.forEach((it) => g.append(itemCard(it, () => openView(it)))); m.append(g); }
  const trip = packOf(k); if (trip) m.append(packRow(trip, packTitle(trip)));
  m.append(btn("btn wide", "Editar este día", () => { ui.day = k; openDay(k); }));
  const latest = list.filter((x) => x <= tk).pop();
  if (latest && k !== latest) foot.append(btn("btn", list.includes(tk) ? "Volver a hoy" : "Volver al último", () => { ui.day = null; render(); }));
  foot.append(dateJump()); m.append(foot);
}
function weekTitle(mon) {
  const diff = Math.round((mon - monday(new Date())) / (7 * 864e5));
  return diff === 0 ? "Esta semana" : diff === -1 ? "Semana pasada" : diff === 1 ? "Próxima semana" : diff < 0 ? "Hace " + -diff + " semanas" : "Dentro de " + diff + " semanas";
}
function weekRange(mon) {
  const sun = addDays(mon, 6), y = new Date().getFullYear();
  return mon.getDate() + (mon.getMonth() !== sun.getMonth() ? " " + MES3[mon.getMonth()] : "") + " – " + sun.getDate() + " " + MES3[sun.getMonth()] + (sun.getFullYear() !== y ? " " + sun.getFullYear() : "");
}
function goToDate(k) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(k)) return;
  const d = parseKey(k); ui.week = monday(d); ui.month = new Date(d.getFullYear(), d.getMonth(), 1); ui.day = k; render(); openDay(k);
}
function dateJump() {
  const wrap = el("label", "btn datejump"); wrap.append(document.createTextNode("Ir a una fecha"));
  const i = el("input"); i.type = "date"; i.value = todayKey(); i.setAttribute("aria-label", "Ir a una fecha");
  i.onchange = () => goToDate(i.value); wrap.append(i); return wrap;
}
function renderSemana(m) {
  const now = new Date(), tk = todayKey(), names = { diario: "Diario", semana: "Semana", mes: "Mes" };
  const seg = el("div", "seg full");
  Object.keys(names).forEach((c) => seg.append(btn(ui.cal === c ? "on" : "", names[c], () => { ui.cal = c; render(); })));
  m.append(header(names[ui.cal], { eyebrow: DIA[now.getDay()] + ", " + now.getDate() + " de " + MES[now.getMonth()] }), seg);
  banners(m);
  if (ui.cal === "diario") renderDiario(m);
  else if (ui.cal === "semana") {
    m.append(todayCard()); packSoon(m);
    const mon = ui.week, isThis = key(mon) === key(monday(now));
    const nav = el("div", "weeknav");
    const prev = btn("icon-btn", "‹", () => { ui.week = addDays(ui.week, -7); render(); }); prev.setAttribute("aria-label", "Semana anterior");
    const next = btn("icon-btn", "›", () => { ui.week = addDays(ui.week, 7); render(); }); next.setAttribute("aria-label", "Semana siguiente");
    const mid = el("div", "mid"); mid.append(el("h2", "", weekTitle(mon)), el("span", "small mute", weekRange(mon)));
    nav.append(prev, mid, next); m.append(nav);
    const c = el("div", "col");
    for (let i = 0; i < 7; i++) {
      const d = addDays(mon, i), k = key(d), its = itemsOf(k), lk = looksOf(k), has = its.length || lk.length;
      const r = btn("dayrow" + (k === tk ? " today" : "") + (k < tk ? " past" : ""));
      const w = el("div", "when"); w.append(el("span", "", k === tk ? "Hoy" : DIA3[d.getDay()]), el("b", "", d.getDate()));
      const what = el("div", "what");
      lk.slice(0, 1).forEach((l) => what.append(photoBox(l.photo, "tiny")));
      its.slice(0, 5).forEach((it) => what.append(photoBox(it.photo, "tiny", it.color)));
      if (!has) what.append(el("span", "small mute", k < tk ? "Sin registrar" : "Sin planificar"));
      const act = el("span", "act", has ? (k < tk ? "Ver" : "Editar") : (k < tk ? "Añadir" : "Planificar"));
      if (packs()[k]) { const g = el("span", "packtag"); g.innerHTML = BAG; g.append(el("span", "", packCount(k))); act.append(g); }
      r.append(w, what, act);
      r.onclick = () => openDay(k); c.append(r);
    }
    m.append(c);
    const r = el("div", "row center");
    if (!isThis) r.append(btn("btn", "Volver a hoy", () => { ui.week = monday(new Date()); render(); }));
    r.append(dateJump()); m.append(r);
  } else {
    const y = ui.month.getFullYear(), mo = ui.month.getMonth();
    const nav = el("div", "weeknav");
    const prev = btn("icon-btn", "‹", () => { ui.month = new Date(y, mo - 1, 1); render(); }); prev.setAttribute("aria-label", "Mes anterior");
    const next = btn("icon-btn", "›", () => { ui.month = new Date(y, mo + 1, 1); render(); }); next.setAttribute("aria-label", "Mes siguiente");
    const mid = el("div", "mid"); mid.append(el("h2", "", MES[mo][0].toUpperCase() + MES[mo].slice(1) + " " + y));
    nav.append(prev, mid, next); m.append(nav);
    const g = el("div", "week7"); ["L", "M", "X", "J", "V", "S", "D"].forEach((d) => { const h = el("div", "small mute", d); h.style.textAlign = "center"; g.append(h); });
    const first = (new Date(y, mo, 1).getDay() + 6) % 7, n = new Date(y, mo + 1, 0).getDate();
    for (let i = 0; i < first; i++) g.append(el("div", "wd off"));
    for (let d = 1; d <= n; d++) {
      const k = key(new Date(y, mo, d)), has = !!(itemsOf(k).length || looksOf(k).length);
      const b = btn("wd" + (k === tk ? " today" : "") + (has ? " has" : "") + (k < tk ? " past" : ""));
      b.style.minHeight = "52px"; b.append(el("b", "", d), el("i")); b.onclick = () => openDay(k); g.append(b);
      if (packs()[k]) { b.classList.add("bag"); b.insertAdjacentHTML("beforeend", BAG); b.setAttribute("aria-label", d + ", con maleta"); }
    }
    m.append(g, el("div", "small mute", "El punto indica que ese día tiene outfit o look, y la maleta, que tiene checklist. Toca un día para verlo."));
    const r = el("div", "row center");
    if (y !== now.getFullYear() || mo !== now.getMonth()) r.append(btn("btn", "Volver a hoy", () => { ui.month = new Date(); render(); }));
    r.append(dateJump()); m.append(r);
  }
}

/* ---------------- LOOKS ---------------- */
function renderLooks(m) {
  m.append(header("Looks", { text: "Tus fotos con el outfit puesto" }, btn("btn pri", "Subir look", () => openLook(null, todayKey()))));
  if (!looks.length) { m.append(el("div", "empty", "Aún no has subido looks. Hazte una foto con el outfit puesto y asígnala a un día.")); return; }
  const g = el("div", "grid");
  [...looks].sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0)).forEach((l) => {
    const b = btn("item"); b.append(photoBox(l.photo)); const t = el("div"); t.append(el("b", "", longDate(l.date))); if (l.note) t.append(el("small", "", l.note)); b.append(t);
    b.onclick = () => openLook(l); g.append(b);
  });
  m.append(g);
}

/* ---------------- hojas (sheets) ---------------- */
function openSheet(build) { ui.sheet = build; const s = $("#sheet"); s.replaceChildren(el("div", "grab")); build(s); $("#overlay").classList.add("open"); restoreBars(); s.scrollTop = 0; document.body.style.overflow = "hidden"; }
function refreshSheet() { if (!ui.sheet) return; const s = $("#sheet"), top = s.scrollTop; s.replaceChildren(el("div", "grab")); ui.sheet(s); restoreBars(); s.scrollTop = top; }
function closeSheet() { ui.sheet = null; $("#overlay").classList.remove("open"); document.body.style.overflow = ""; }
$("#overlay").addEventListener("click", (e) => { if (e.target.id === "overlay") closeSheet(); });
function sheetHead(s, title, left, right) { const h = el("div", "sheethead"); h.append(left || el("span"), el("h2", "", title), right || el("span")); s.append(h); }
function multiChips(list, sel, onToggle, dots) {
  const c = el("div", "chips" + (list === OCC ? " onerow" : ""));
  list.forEach((v) => { const b = btn("chip" + (sel.includes(v) ? " on" : ""), null, () => onToggle(v)); if (dots) { const d = el("span", "dot"); d.style.background = COLORS[v]; b.append(d); } b.append(document.createTextNode(v)); c.append(b); });
  return c;
}
const tog = (arr, v) => (arr.includes(v) ? arr.filter((x) => x !== v) : arr.concat(v));

/* --- foto en las fichas: elegir, cambiar y recortar ---
   "ph" guarda el estado: photo (id guardado), orig (id de la foto grande, si la hay),
   src (foto original elegida o recortada, para volver a recortar), blob/url (foto nueva lista para guardar). */
function newPhotoState(photo, orig) { return { photo, orig: orig || null, src: null, blob: null, url: null }; }
function setNewPhoto(ph, src, blob) { ph.src = src; ph.blob = blob; if (ph.url) URL.revokeObjectURL(ph.url); ph.url = URL.createObjectURL(blob); }
function photoBlob(id) { return id && photoURL[id] ? fetch(photoURL[id]).then((r) => r.blob()) : Promise.resolve(null); }
function photoEditor(ph, px, colorName, hint) {
  const pe = el("div", "photo-edit");
  const box = ph.url ? (() => { const x = el("div", "ph"); x.style.backgroundImage = "url(" + ph.url + ")"; return x; })() : photoBox(ph.photo, "", colorName);
  const side = el("div", "col"); side.style.flex = "1";
  const has = ph.photo || ph.blob;
  side.append(btn("btn", has ? "Cambiar foto" : "Elegir foto", async () => {
    const f = await pickPhoto(); if (!f) return;
    try { setNewPhoto(ph, f, await processPhoto(f, px)); refreshSheet(); } catch (e) { toast("No se pudo leer esa foto."); }
  }));
  if (has) side.append(btn("btn", "Recortar", async () => {
    try {
      const src = ph.src || (await photoBlob(ph.orig)) || (await photoBlob(ph.photo)); if (!src) return;
      const out = await cropPhoto(src); if (!out) return;
      setNewPhoto(ph, out, await processPhoto(out, px)); refreshSheet();
    } catch (e) { toast("No se pudo recortar esa foto."); }
  }));
  if (hint) side.append(el("div", "small mute", hint));
  pe.append(box, side); return pe;
}
/* guarda la foto nueva (si la hay) y devuelve el id de la foto que queda */
async function commitPhoto(ph, shared) {
  if (!ph.blob) return ph.photo;
  const id = uid("p"); await setPhoto(id, ph.blob);
  if (ph.photo && !(shared && shared(ph.photo))) await removePhoto(ph.photo);
  return id;
}

/* --- ver prenda: foto grande, nombre y datos --- */
function openView(it) {
  if (it.todo) { openItem(it); return; } // sin datos todavía: directa a completarla
  openSheet((s) => {
    sheetHead(s, "", btn("btn text mute", "Cerrar", closeSheet), btn("btn link", "Editar", () => openItem(it, true)));
    s.append(bigPhoto(it.photo, it.color, itemLabel(it)));
    const t = el("div", "viewname"); t.append(el("h2", "", itemLabel(it)), el("span", "mute", it.cat + (it.sub ? " · " + it.sub : ""))); s.append(t);
    const rows = el("dl", "facts"), row = (k, v) => { if (v) { const r = el("div"); r.append(el("dt", "", k), el("dd", "", v)); rows.append(r); } };
    row("Tienda", it.store); row("Color", it.color); row("Temporada", it.seasons.join(", ")); row("Ocasión", it.occs.join(", ")); row("Descripción", it.desc);
    if (it.arch) row("Estado", "Archivada");
    if (rows.children.length) s.append(rows);
    if (/^https?:\/\//.test(it.link)) { const a = el("a", "small", "Ver en tienda"); a.href = it.link; a.target = "_blank"; a.rel = "noopener"; a.style.alignSelf = "center"; s.append(a); }
    s.append(btn("btn pri big wide", "Editar", () => openItem(it, true)));
  });
}

/* --- ficha de prenda (añadir y editar) --- */
function openItem(it, fromView) {
  const d = it ? { ...it, seasons: [...it.seasons], occs: [...it.occs] } : { id: null, name: "", cat: ui.cat !== "Todas" ? ui.cat : CATS[0], sub: ui.cat !== "Todas" && ui.sub !== NOSUB ? ui.sub : "", store: "", color: "", seasons: [], occs: [], desc: "", link: "", arch: false, photo: null };
  const ph = newPhotoState(d.photo, d.orig), st = { adding: false };
  let confirm = false, busy = false;
  const save = async () => {
    if (busy) return;
    if (!ph.blob && !d.photo && !d.name.trim()) { toast("Añade una foto o un nombre."); return; }
    if (!d.cat) { toast("Elige una categoría."); return; }
    busy = true;
    try {
      const out = { id: d.id || uid("i"), name: d.name.trim(), cat: d.cat, sub: d.sub || "", store: d.store || "", color: d.color, seasons: d.seasons, occs: d.occs, desc: d.desc.trim(), link: d.link.trim(), arch: !!d.arch, photo: d.photo, createdAt: d.createdAt || Date.now() };
      out.photo = await commitPhoto(ph);
      await saveItem(out); if (d.orig) await removePhoto(d.orig);
      closeSheet(); render(); toast(it ? (it.todo ? "Prenda completada" : "Prenda guardada") : "Prenda añadida");
    } catch (e) { toast("No se pudo guardar. Comprueba el espacio del iPhone."); }
    busy = false;
  };
  openSheet((s) => {
    sheetHead(s, it ? (it.todo ? "Completar prenda" : "Editar prenda") : "Nueva prenda", btn("btn text mute", "Cancelar", () => fromView ? openView(it) : closeSheet()), btn("btn link", "Guardar", save));
    s.append(photoEditor(ph, ITEM_PX, d.color, "Haz la foto o elígela de tu galería. Las prendas sin fondo se guardan sobre fondo claro."));
    const name = el("input"); name.value = d.name; name.placeholder = "Camisa de lino blanca"; name.oninput = () => (d.name = name.value);
    const ln = el("label", "f", "Nombre"); ln.append(name); s.append(ln);
    const two = el("div", "two");
    const cat = el("select"); if (!d.cat) { const o = el("option", "", "Elige…"); o.value = ""; o.disabled = true; cat.append(o); } CATS.forEach((c) => { const o = el("option", "", c); o.value = c; cat.append(o); }); cat.value = d.cat; cat.onchange = () => { d.cat = cat.value; d.sub = ""; refreshSheet(); };
    const col = el("select"); const o0 = el("option", "", "Sin indicar"); o0.value = ""; col.append(o0); Object.keys(COLORS).forEach((c) => { const o = el("option", "", c); o.value = c; col.append(o); }); col.value = d.color || ""; col.onchange = () => (d.color = col.value);
    const lc = el("label", "f", "Categoría"); lc.append(cat); const lco = el("label", "f", "Color"); lco.append(col); two.append(lc, lco); s.append(two);
    subField(s, d); s.append(storeField(d, st));
    const sc = el("div", "col"); sc.style.gap = "6px"; sc.append(el("span", "small mute", "Temporada (márcalas todas si es para todo el año)"), multiChips(SEAS, d.seasons, (v) => { d.seasons = tog(d.seasons, v); refreshSheet(); })); s.append(sc);
    const oc = el("div", "col"); oc.style.gap = "6px"; oc.append(el("span", "small mute", "Ocasión (puedes marcar varias)"), multiChips(OCC, d.occs, (v) => { d.occs = tog(d.occs, v); refreshSheet(); })); s.append(oc);
    const ds = el("textarea"); ds.value = d.desc; ds.placeholder = "Tejido, marca, talla, cómo te queda…"; ds.oninput = () => (d.desc = ds.value);
    const ld = el("label", "f", "Descripción"); ld.append(ds); s.append(ld);
    const lk = el("input"); lk.type = "url"; lk.value = d.link; lk.placeholder = "https://…"; lk.oninput = () => (d.link = lk.value);
    const ll = el("label", "f", "Enlace de la tienda (opcional)"); ll.append(lk); s.append(ll);
    if (/^https?:\/\//.test(d.link)) { const a = el("a", "small", "Ver en tienda"); a.href = d.link; a.target = "_blank"; a.rel = "noopener"; s.append(a); }
    s.append(btn("btn pri big wide", "Guardar", save));
    if (it) {
      const z = el("div", "col"); z.style.borderTop = "1px solid var(--line)"; z.style.paddingTop = "14px";
      z.append(btn("btn wide", it.arch ? "Desarchivar" : "Archivar prenda", async () => { it.arch = !it.arch; await saveItem({ ...it }); closeSheet(); render(); toast(it.arch ? "Prenda archivada" : "Prenda recuperada"); }));
      if (!it.arch) z.append(el("span", "small mute", "Las prendas archivadas salen en gris y no aparecen al elegir outfit."));
      if (!confirm) z.append(btn("btn del", "Eliminar prenda", () => { confirm = true; refreshSheet(); }));
      else {
        const c = el("div", "confirm"); c.append(el("span", "", "¿Eliminar esta prenda? También se quitará de los días del calendario."));
        const r = el("div", "row"); r.append(btn("btn wide", "No", () => { confirm = false; refreshSheet(); }), btn("btn danger wide", "Sí, eliminar", async () => { await deleteItem(it.id); closeSheet(); render(); toast("Prenda eliminada"); }));
        c.append(r); z.append(c);
      }
      s.append(z);
    }
  });
}

function subField(s, d) {
  if (!SUBS[d.cat]) return;
  const c = el("div", "col"); c.style.gap = "6px";
  c.append(el("span", "small mute", "Subcategoría"), multiChips(SUBS[d.cat], [d.sub], (v) => { d.sub = d.sub === v ? "" : v; refreshSheet(); })); s.append(c);
}

/* --- filtros --- */
function openFiltros() {
  openSheet((s) => {
    sheetHead(s, "Filtrar armario", el("span"), btn("btn link", "Listo", () => { closeSheet(); render(); }));
    const a = el("div", "col"); a.style.gap = "6px"; a.append(el("span", "small mute", "Temporada"), multiChips(SEAS, ui.fSeas, (v) => { ui.fSeas = tog(ui.fSeas, v); refreshSheet(); render(); }));
    const b = el("div", "col"); b.style.gap = "6px"; b.append(el("span", "small mute", "Ocasión"), multiChips(OCC, ui.fOcc, (v) => { ui.fOcc = tog(ui.fOcc, v); refreshSheet(); render(); }));
    const c = el("div", "col"); c.style.gap = "6px"; c.append(el("span", "small mute", "Color"), multiChips(Object.keys(COLORS), ui.fCol, (v) => { ui.fCol = tog(ui.fCol, v); refreshSheet(); render(); }, true));
    s.append(a, b, c, el("div", "small mute", "Si marcas varias temporadas, salen las prendas de cualquiera de ellas."));
    const n = filtered().length;
    s.append(btn("btn pri big wide", "Ver " + n + (n === 1 ? " prenda" : " prendas"), () => { closeSheet(); render(); }));
  });
}

/* --- añadir --- */
function openAdd() {
  openSheet((s) => {
    sheetHead(s, "Añadir", el("span"), btn("btn text mute", "Cerrar", closeSheet));
    const todo = items.filter((i) => i.todo).length;
    const ch = (t, sub, fn) => { const b = btn("choice", null, fn); b.append(el("b", "", t), el("span", "", sub)); return b; };
    s.append(ch("Prenda nueva", "Haz una foto o elígela de tu galería", () => openItem(null)),
      ch("Varias prendas a la vez", "Elige varias fotos de tu galería y complétalas después", importMany),
      ch("Look de hoy", "Una foto tuya con el outfit puesto", () => openLook(null, todayKey())),
      ch("Planificar un día", "Elige prendas para mañana o la semana", () => { ui.cal = "semana"; ui.week = monday(new Date()); go("semana"); }));
    if (todo) s.append(ch("Completar prendas", (todo === 1 ? "Tienes 1 prenda" : "Tienes " + todo + " prendas") + " por completar", () => openTodo()));
  });
}

/* Cuadrícula para marcar prendas; "sel" es el Set de ids elegidos y "st" la categoría { cat, sub }. */
function pickGrid(s, st, sel) {
  const list = items.filter((i) => (!i.arch || sel.has(i.id)) && inCat(i, st));
  if (!list.length) s.append(el("div", "empty", items.length ? "No hay prendas en esta categoría." : "Primero añade prendas a tu armario."));
  else {
    const g = el("div", "grid3");
    list.forEach((it) => { const b = btn("item" + (sel.has(it.id) ? " sel" : "")); b.append(photoBox(it.photo, "", it.color), el("small", "", itemLabel(it))); if (sel.has(it.id)) b.append(el("span", "check", "✓")); b.onclick = () => { sel.has(it.id) ? sel.delete(it.id) : sel.add(it.id); refreshSheet(); }; g.append(b); });
    s.append(g);
  }
}

/* --- día del calendario --- */
function openDay(k) {
  let mode = "view", dst = { cat: "Todas", sub: "" }, sel = new Set((days[k] || []).filter((id) => items.some((i) => i.id === id)));
  const d = parseKey(k), title = (k === todayKey() ? "Hoy, " : "") + DIA[d.getDay()] + " " + d.getDate() + " de " + MES[d.getMonth()];
  const persist = async () => { await saveDay(k, [...sel]); render(); };
  openSheet((s) => {
    if (mode === "view") {
      sheetHead(s, title, el("span"), btn("btn link", "Cerrar", closeSheet));
      const lk = looksOf(k);
      lk.forEach((l) => { const r = el("div", "row"); r.append(photoBox(l.photo, "mini"), btn("btn", "Ver look", () => openLook(l))); s.append(r); });
      const mine = items.filter((i) => sel.has(i.id));
      if (mine.length) {
        const g = el("div", "grid3");
        mine.forEach((it) => { const w = el("div", "item"); w.append(photoBox(it.photo, "", it.color), el("small", "", itemLabel(it)), btn("btn text small mute", "Quitar", async () => { sel.delete(it.id); await persist(); refreshSheet(); })); g.append(w); });
        s.append(g);
      } else if (!lk.length) s.append(el("div", "mute", "Este día está vacío. ¿Qué te pones?"));
      const r = el("div", "row"); r.append(btn("btn pri wide", "+ Prendas", () => { mode = "pick"; ui.scroll.day = 0; refreshSheet(); }), btn("btn wide", "+ Look guardado", () => { mode = "looks"; refreshSheet(); })); s.append(r);
      s.append(btn("btn wide", "Subir foto del look de este día", () => openLook(null, k)));
      const trip = packOf(k);
      if (trip) s.append(packRow(trip, packTitle(trip), k));
      else s.append(btn("btn wide", "+ Checklist de maleta", () => openPack(k, k)));
      if (mine.length) s.append(btn("btn del", "Quitar todas las prendas", async () => { sel.clear(); await persist(); refreshSheet(); }));
    } else if (mode === "pick") {
      sheetHead(s, "Elige prendas", el("span"), btn("btn link", "Hecho", async () => { await persist(); mode = "view"; refreshSheet(); }));
      s.append(el("div", "small mute", sel.size ? sel.size + (sel.size > 1 ? " prendas seleccionadas" : " prenda seleccionada") : "Toca las prendas que te pones este día."));
      catBars(s, dst, "day", refreshSheet);
      pickGrid(s, dst, sel);
      s.append(btn("btn pri big wide", "Hecho", async () => { await persist(); mode = "view"; refreshSheet(); }));
    } else {
      sheetHead(s, "Elige un look", btn("btn text mute", "Atrás", () => { mode = "view"; refreshSheet(); }), el("span"));
      const ls = [...looks].sort((a, b) => (a.date < b.date ? 1 : -1));
      if (!ls.length) s.append(el("div", "empty", "Aún no tienes looks guardados."));
      else {
        s.append(el("div", "small mute", "Toca un look para repetirlo este día. Se copian también sus prendas si el día está vacío."));
        const g = el("div", "grid3");
        ls.forEach((l) => { const b = btn("item"); b.append(photoBox(l.photo), el("small", "", longDate(l.date))); b.onclick = async () => {
          if (l.date !== k) { await saveLook({ id: uid("l"), date: k, note: l.note || "", photo: l.photo, createdAt: Date.now() }); if (!sel.size && days[l.date]) { days[l.date].forEach((id) => sel.add(id)); await persist(); } }
          mode = "view"; render(); refreshSheet(); toast("Look añadido a este día");
        }; g.append(b); });
        s.append(g);
      }
    }
  });
}

/* --- checklist de maleta: "k" es el día de salida --- */
function openPack(k, back) {
  const old = packs()[k], p = old ? { ...old, items: [...old.items], ok: [...old.ok], list: old.list.map((x) => ({ ...x })) }
    : { title: "", days: 1, items: [], ok: [], list: PACK_EXTRAS.map((t) => ({ id: uid("c"), t, ok: false })) };
  let pick = null, dst = null, draft = "", confirm = false; // pick: { day, sel }; sin day son prendas sueltas
  const persist = async () => { try { await savePack(k, { ...p, items: [...p.items], ok: [...p.ok], list: p.list.map((x) => ({ ...x })) }); } catch (e) { toast("No se pudo guardar. Comprueba el espacio del iPhone."); } };
  const update = () => { persist(); render(); refreshSheet(); };
  const short = (d) => { const x = parseKey(d); return DIA3[x.getDay()].toLowerCase() + " " + x.getDate(); };
  const has = (t) => p.list.some((x) => x.t.toLowerCase() === t.toLowerCase());
  const add = (text) => {
    const t = text.trim().replace(/\s+/g, " ").slice(0, 80); if (!t) return false;
    if (has(t)) { toast("Ya está en la lista."); return false; }
    p.list.push({ id: uid("c"), t, ok: false }); return true;
  };
  const startPick = (day) => { dst = { cat: "Todas", sub: "" }; ui.scroll.pack = 0; pick = { day, sel: new Set(day ? itemsOf(day).map((i) => i.id) : p.items) }; refreshSheet(); $("#sheet").scrollTop = 0; };
  const savePick = async () => {
    if (pick.day) { try { await saveDay(pick.day, [...pick.sel]); } catch (e) { toast("No se pudo guardar. Comprueba el espacio del iPhone."); } } else p.items = [...pick.sel];
  };
  /* Una línea con casilla. Sin "remove" enseña "note" (los días en que se usa la prenda). */
  const line = (name, ok, onCheck, photo, note, remove) => {
    const r = el("div", "storerow packline" + (ok ? " ok" : "")), l = el("label"), c = el("input"), t = el("span", "", name);
    c.type = "checkbox"; c.checked = ok; c.onchange = () => { onCheck(c.checked); update(); };
    l.append(c); if (photo) l.append(photo); l.append(t); r.append(l);
    if (note) r.append(el("span", "small mute note", note));
    if (remove) { const q = btn("btn text small mute", "Quitar", () => { remove(); update(); }); q.setAttribute("aria-label", "Quitar " + name); r.append(q); }
    return r;
  };
  const group = (s, name, rows) => { const g = el("div", "storelist"); g.append(el("div", "eyebrow", name), ...rows); s.append(g); };
  const pickSheet = (s) => {
    const list = packDays(k, p), next = pick.day && list[list.indexOf(pick.day) + 1], n = pick.sel.size;
    const done = async () => { await savePick(); pick = null; update(); $("#sheet").scrollTop = 0; };
    sheetHead(s, pick.day ? "Outfit del " + short(pick.day) : "Prendas sueltas", el("span"), btn("btn link", "Hecho", done));
    s.append(el("div", "small mute", n ? n + (n > 1 ? " prendas seleccionadas" : " prenda seleccionada") : pick.day ? "Toca las prendas que te pondrás ese día." : "Toca las prendas que te llevas además de los outfits."));
    catBars(s, dst, "pack", refreshSheet); pickGrid(s, dst, pick.sel);
    s.append(next ? btn("btn pri big wide", "Siguiente: " + short(next), async () => { await savePick(); await persist(); render(); startPick(next); }) : btn("btn pri big wide", "Hecho", done));
  };
  if (!old) { persist(); render(); }
  openSheet((s) => {
    if (pick) { pickSheet(s); return; }
    const list = packDays(k, p), clothes = packClothes(k, p), tot = packTotals(k, p);
    sheetHead(s, "Maleta", back ? btn("btn text mute", "Atrás", () => openDay(back)) : el("span"), btn("btn link", "Cerrar", closeSheet));
    const ti = el("input"); ti.value = p.title; ti.maxLength = 60; ti.placeholder = "Opcional: fin de semana en Lisboa"; ti.oninput = () => { p.title = ti.value; persist(); render(); };
    const lt = el("label", "f", "Viaje"); lt.append(ti); s.append(lt);
    const st = el("div", "row"), tx = el("div"), step = (t, label, to) => { const b = btn("icon-btn step", t, () => { p.days = to; update(); }); b.setAttribute("aria-label", label); b.disabled = to < 1 || to > PACK_MAX; return b; };
    tx.style.flex = "1"; tx.append(el("b", "", p.days === 1 ? "1 día" : p.days + " días"), el("div", "small mute", p.days === 1 ? longDate(k) : "Del " + short(k) + " al " + short(list[list.length - 1]) + " de " + MES[parseKey(list[list.length - 1]).getMonth()]));
    st.append(tx, step("−", "Un día menos", p.days - 1), step("+", "Un día más", p.days + 1)); s.append(st);
    group(s, "Outfits del viaje", list.map((d) => {
      const its = itemsOf(d), b = btn("packout", null, () => startPick(d)), w = el("div", "thumbs");
      looksOf(d).slice(0, 1).forEach((l) => w.append(photoBox(l.photo, "tiny"))); its.forEach((it) => w.append(photoBox(it.photo, "tiny", it.color)));
      b.append(el("span", "small when", short(d)), w, el("span", "act", its.length ? "Cambiar" : "Elegir")); return b;
    }));
    const h = el("div", "col"), bar = el("div", "bar"), fill = el("div"), sp = el("div", "spread"); h.style.gap = "6px"; fill.style.width = (tot.n ? (tot.done / tot.n) * 100 : 0) + "%"; bar.append(fill);
    sp.append(el("b", "", packStatus(k, p)), el("span", "small mute", packCount(k, p))); h.append(sp, bar); s.append(h);
    if (clothes.length) group(s, "Ropa", clothes.map(({ it, days: ds, ok }) => line(itemLabel(it), ok, (v) => { p.ok = p.ok.filter((x) => x !== it.id).concat(v ? it.id : []); }, photoBox(it.photo, "tiny", it.color),
      ds.length > 2 ? ds.length + " días" : ds.map(short).join(", "), ds.length ? null : () => { p.items = p.items.filter((x) => x !== it.id); p.ok = p.ok.filter((x) => x !== it.id); })));
    s.append(btn("btn wide", "+ Prendas sueltas", () => startPick(null)));
    group(s, "Extras", p.list.map((x) => line(x.t, x.ok, (v) => { x.ok = v; }, null, "", () => { p.list = p.list.filter((y) => y !== x); })));
    const r = el("div", "row newstore"), i = el("input"); i.id = "newPack"; i.value = draft; i.placeholder = "Añadir otro extra"; i.maxLength = 80; i.enterKeyHint = "done"; i.setAttribute("aria-label", "Añadir otro extra");
    // el foco vuelve enseguida al campo para escribir varias cosas seguidas sin que se cierre el teclado
    const ok = () => { if (add(i.value)) { draft = ""; update(); } $("#newPack").focus(); };
    i.oninput = () => { draft = i.value; }; i.onkeydown = (e) => { if (e.key === "Enter") { e.preventDefault(); ok(); } };
    r.append(i, btn("btn pri", "Añadir", ok)); s.append(r);
    const tips = PACK_EXTRAS.concat(PACK_TIPS).filter((t) => !has(t));
    if (tips.length) { const c = el("div", "col"); c.style.gap = "6px"; c.append(el("span", "small mute", "Sugerencias (toca para añadir)"), multiChips(tips, [], (t) => { add(t); update(); })); s.append(c); }
    if (!confirm) { s.append(btn("btn del", "Eliminar checklist", () => { confirm = true; refreshSheet(); })); return; }
    const c = el("div", "confirm"), rr = el("div", "row"); c.append(el("span", "", "¿Eliminar esta checklist? Tus prendas y los outfits del calendario se quedan como están."));
    rr.append(btn("btn wide", "No", () => { confirm = false; refreshSheet(); }), btn("btn danger wide", "Sí, eliminar", async () => { await savePack(k, null); render(); if (back) openDay(back); else closeSheet(); toast("Checklist eliminada"); }));
    c.append(rr); s.append(c);
  });
}

/* --- look --- */
function openLook(l, date) {
  const d = l ? { ...l } : { id: null, date: date || todayKey(), note: "", photo: null };
  const ph = newPhotoState(d.photo);
  let confirm = false, busy = false;
  const save = async () => {
    if (busy) return;
    if (!ph.blob && !d.photo) { toast("Sube primero una foto."); return; }
    if (!d.date) { toast("Elige un día."); return; }
    busy = true;
    try {
      const out = { id: d.id || uid("l"), date: d.date, note: (d.note || "").trim(), photo: d.photo, createdAt: d.createdAt || Date.now() };
      out.photo = await commitPhoto(ph, (old) => looks.some((o) => o.id !== out.id && o.photo === old));
      await saveLook(out); closeSheet(); render(); toast("Look guardado");
    } catch (e) { toast("No se pudo guardar. Comprueba el espacio del iPhone."); }
    busy = false;
  };
  openSheet((s) => {
    sheetHead(s, l ? "Look del " + parseKey(d.date).getDate() + " " + MES3[parseKey(d.date).getMonth()] : "Nuevo look", btn("btn text mute", "Cancelar", closeSheet), btn("btn link", "Guardar", save));
    s.append(photoEditor(ph, LOOK_PX));
    const dt = el("input"); dt.type = "date"; dt.value = d.date; dt.onchange = () => (d.date = dt.value);
    const ldt = el("label", "f", "Día"); ldt.append(dt); s.append(ldt);
    const nt = el("textarea"); nt.value = d.note || ""; nt.placeholder = "Ocasión, cómo te sentiste, qué cambiarías…"; nt.oninput = () => (d.note = nt.value);
    const lnt = el("label", "f", "Nota (opcional)"); lnt.append(nt); s.append(lnt);
    const its = itemsOf(d.date);
    if (its.length) { const r = el("div", "row"); r.style.flexWrap = "wrap"; its.forEach((it) => r.append(photoBox(it.photo, "tiny", it.color))); s.append(el("span", "small mute", "Prendas de ese día"), r); }
    s.append(btn("btn pri big wide", "Guardar", save));
    if (l) {
      if (!confirm) s.append(btn("btn del", "Eliminar look", () => { confirm = true; refreshSheet(); }));
      else { const c = el("div", "confirm"); c.append(el("span", "", "¿Eliminar este look?")); const r = el("div", "row"); r.append(btn("btn wide", "No", () => { confirm = false; refreshSheet(); }), btn("btn danger wide", "Sí, eliminar", async () => { await deleteLook(l.id); closeSheet(); render(); toast("Look eliminado"); })); c.append(r); s.append(c); }
    }
  });
}

/* ---------------- varias prendas a la vez ----------------
   Cada foto se guarda enseguida como prenda «por completar» (todo: true, sin categoría).
   También se guarda una copia más grande (orig) para poder recortar sin perder calidad;
   se borra al completar la prenda. */
async function importMany() {
  const files = await pickPhotos(); if (!files.length) return;
  const st = { done: 0, fail: 0, total: files.length, stop: false };
  openSheet((s) => {
    sheetHead(s, "Añadiendo fotos", el("span"), el("span"));
    s.append(el("div", "", "Preparando " + Math.min(st.done + st.fail + 1, st.total) + " de " + st.total + "…"));
    const bar = el("div", "bar"), fill = el("div"); fill.style.width = Math.round(((st.done + st.fail) / st.total) * 100) + "%"; bar.append(fill); s.append(bar);
    s.append(el("div", "small mute", "No cierres la app hasta que termine. Las fotos se guardan solo en este iPhone."));
  });
  const base = Date.now();
  for (let i = 0; i < files.length; i++) {
    let im = null;
    try { im = await loadImage(files[i]); } catch (e) { st.fail++; refreshSheet(); continue; }
    try {
      const small = await toJpeg(im, ITEM_PX), big = await toJpeg(im, ORIG_PX);
      const it = { id: uid("i"), name: "", cat: "", sub: "", store: "", color: "", seasons: [], occs: [], desc: "", link: "", arch: false, photo: uid("p"), orig: uid("p"), todo: true, createdAt: base + i };
      await setPhoto(it.photo, small); await setPhoto(it.orig, big); await saveItem(it); st.done++;
    } catch (e) { st.fail++; toast("No queda espacio para más fotos."); break; }
    refreshSheet();
  }
  render();
  if (st.fail) toast(st.done + " fotos añadidas. " + st.fail + (st.fail === 1 ? " no se pudo leer." : " no se pudieron leer."));
  else toast(st.done === 1 ? "1 foto añadida" : st.done + " fotos añadidas");
  if (st.done) openTodo(); else closeSheet();
}

function openTodo() {
  const queue = () => items.filter((i) => i.todo).sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0));
  const skipped = new Set();
  const st = { adding: false };
  let it = null, d = null, ph = null, confirm = false, busy = false, saved = 0;
  const load = () => {
    const q = queue().filter((i) => !skipped.has(i.id));
    if (!q.length) { closeSheet(); render(); if (saved) toast(saved === 1 ? "1 prenda completada" : saved + " prendas completadas"); return false; }
    it = q[0]; d = { ...it, seasons: [...it.seasons], occs: [...it.occs] }; ph = newPhotoState(it.photo, it.orig); confirm = false; st.adding = false; return true;
  };
  const next = () => { if (load()) { refreshSheet(); $("#sheet").scrollTop = 0; } };
  const save = async () => {
    if (busy) return;
    if (!d.cat) { toast("Elige una categoría."); return; }
    busy = true;
    try {
      const out = { id: it.id, name: d.name.trim(), cat: d.cat, sub: d.sub || "", store: d.store || "", color: d.color, seasons: d.seasons, occs: d.occs, desc: d.desc || "", link: d.link || "", arch: false, photo: it.photo, createdAt: it.createdAt };
      out.photo = await commitPhoto(ph);
      await saveItem(out); if (it.orig) await removePhoto(it.orig);
      saved++; render(); next();
    } catch (e) { toast("No se pudo guardar. Comprueba el espacio del iPhone."); }
    busy = false;
  };
  if (!load()) return;
  openSheet((s) => {
    const left = queue().length;
    sheetHead(s, "Completar prendas", btn("btn text mute", "Cerrar", () => { closeSheet(); render(); }), el("span", "small mute", "Quedan " + left));
    s.append(photoEditor(ph, ITEM_PX, d.color));
    const label = (t) => el("span", "small mute", t);
    const cc = el("div", "col"); cc.style.gap = "6px"; cc.append(label("Categoría"), multiChips(CATS, [d.cat], (v) => { if (d.cat !== v) { d.cat = v; d.sub = ""; } refreshSheet(); })); s.append(cc);
    subField(s, d); s.append(storeField(d, st));
    const co = el("div", "col"); co.style.gap = "6px"; co.append(label("Color"), multiChips(Object.keys(COLORS), [d.color], (v) => { d.color = d.color === v ? "" : v; refreshSheet(); }, true)); s.append(co);
    const sc = el("div", "col"); sc.style.gap = "6px"; sc.append(label("Temporada (márcalas todas si es para todo el año)"), multiChips(SEAS, d.seasons, (v) => { d.seasons = tog(d.seasons, v); refreshSheet(); })); s.append(sc);
    const oc = el("div", "col"); oc.style.gap = "6px"; oc.append(label("Ocasión"), multiChips(OCC, d.occs, (v) => { d.occs = tog(d.occs, v); refreshSheet(); })); s.append(oc);
    const name = el("input"); name.value = d.name; name.placeholder = "Opcional: sudadera gris de capucha"; name.oninput = () => (d.name = name.value);
    const ln = el("label", "f", "Nombre"); ln.append(name); s.append(ln);
    s.append(btn("btn pri big wide", left > 1 ? "Guardar y siguiente" : "Guardar", save));
    const r = el("div", "row");
    if (left > 1) r.append(btn("btn wide", "Saltar", () => { skipped.add(it.id); next(); }));
    if (!confirm) r.append(btn("btn wide del", "Eliminar foto", () => { confirm = true; refreshSheet(); }));
    s.append(r);
    if (confirm) {
      const c = el("div", "confirm"); c.append(el("span", "", "¿Eliminar esta foto? No se guardará como prenda."));
      const rr = el("div", "row"); rr.append(btn("btn wide", "No", () => { confirm = false; refreshSheet(); }), btn("btn danger wide", "Sí, eliminar", async () => { await deleteItem(it.id); render(); next(); }));
      c.append(rr); s.append(c);
    }
    s.append(el("div", "small mute", "La descripción y el enlace de la tienda puedes añadirlos después desde la ficha de la prenda."));
  });
}

/* ---------------- recortar foto ----------------
   Pantalla completa con un marco que se mueve y se agranda con el dedo.
   Devuelve un JPEG (máx. ORIG_PX) o null si se cancela. */
function cropPhoto(blob) {
  return new Promise(async (resolve) => {
    let im; try { im = await loadImage(blob); } catch (e) { toast("No se pudo leer esa foto."); resolve(null); return; }
    const root = $("#crop");
    let rot = 0, ratio = 3 / 4, work = null, W = 0, H = 0, r = null, sc = 1, ox = 0, oy = 0, drag = null;
    const stage = el("div", "stage"), frame = el("div", "frame");
    ["nw", "ne", "sw", "se"].forEach((h) => frame.append(el("i", "h " + h)));
    const makeWork = () => {
      const nw = im.naturalWidth, nh = im.naturalHeight, k = Math.min(1, 2000 / Math.max(nw, nh)), w = Math.round(nw * k), h = Math.round(nh * k);
      const side = rot % 180 !== 0;
      if (work) work.width = 0;
      work = document.createElement("canvas"); work.width = W = side ? h : w; work.height = H = side ? w : h;
      const cx = work.getContext("2d"); cx.translate(W / 2, H / 2); cx.rotate((rot * Math.PI) / 180); cx.drawImage(im, -w / 2, -h / 2, w, h);
      stage.replaceChildren(work, frame);
    };
    const resetRect = () => {
      if (!ratio) { r = { x: 0, y: 0, w: W, h: H }; return; }
      let w = Math.min(W, H * ratio), h = w / ratio; r = { x: (W - w) / 2, y: (H - h) / 2, w, h };
    };
    const layout = () => {
      const sw = stage.clientWidth, sh = stage.clientHeight; if (!sw || !sh) return;
      sc = Math.min(sw / W, sh / H); ox = (sw - W * sc) / 2; oy = (sh - H * sc) / 2;
      Object.assign(work.style, { width: W * sc + "px", height: H * sc + "px", left: ox + "px", top: oy + "px" });
      Object.assign(frame.style, { left: ox + r.x * sc + "px", top: oy + r.y * sc + "px", width: r.w * sc + "px", height: r.h * sc + "px" });
    };
    const pt = (e) => { const b = stage.getBoundingClientRect(); return { x: (e.clientX - b.left - ox) / sc, y: (e.clientY - b.top - oy) / sc }; };
    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
    stage.addEventListener("pointerdown", (e) => {
      const p = pt(e), tol = 34 / sc;
      const corners = { nw: [r.x, r.y], ne: [r.x + r.w, r.y], sw: [r.x, r.y + r.h], se: [r.x + r.w, r.y + r.h] };
      let best = null, bd = tol;
      for (const [k, [cx, cy]] of Object.entries(corners)) { const dd = Math.hypot(p.x - cx, p.y - cy); if (dd < bd) { bd = dd; best = k; } }
      if (best) {
        const ax = best.includes("w") ? r.x + r.w : r.x, ay = best.includes("n") ? r.y + r.h : r.y;
        drag = { mode: "size", ax, ay, dx: best.includes("w") ? -1 : 1, dy: best.includes("n") ? -1 : 1 };
      } else if (p.x > r.x && p.x < r.x + r.w && p.y > r.y && p.y < r.y + r.h) drag = { mode: "move", p, r0: { ...r } };
      else return;
      stage.setPointerCapture(e.pointerId); e.preventDefault();
    });
    stage.addEventListener("pointermove", (e) => {
      if (!drag) return; e.preventDefault();
      const p = pt(e), min = 60 / sc;
      if (drag.mode === "move") {
        r.x = clamp(drag.r0.x + p.x - drag.p.x, 0, W - r.w); r.y = clamp(drag.r0.y + p.y - drag.p.y, 0, H - r.h);
      } else {
        const limW = drag.dx > 0 ? W - drag.ax : drag.ax, limH = drag.dy > 0 ? H - drag.ay : drag.ay;
        let w = clamp((p.x - drag.ax) * drag.dx, min, limW), h = clamp((p.y - drag.ay) * drag.dy, min, limH);
        if (ratio) { w = Math.max(w, h * ratio); w = Math.min(w, limW, limH * ratio); h = w / ratio; }
        r = { x: drag.dx > 0 ? drag.ax : drag.ax - w, y: drag.dy > 0 ? drag.ay : drag.ay - h, w, h };
      }
      layout();
    });
    const end = () => { drag = null; };
    stage.addEventListener("pointerup", end); stage.addEventListener("pointercancel", end);
    const close = (val) => { window.removeEventListener("resize", layout); root.classList.remove("open"); root.replaceChildren(); if (work) work.width = 0; resolve(val); };
    const draw = () => {
      const top = el("div", "cbar");
      top.append(btn("btn text", "Cancelar", () => close(null)), el("b", "", "Recortar"), btn("btn pri", "Hecho", async () => {
        try { close(await toJpeg(work, ORIG_PX, Math.round(r.x), Math.round(r.y), Math.round(r.w), Math.round(r.h))); } catch (e) { toast("No se pudo recortar."); close(null); }
      }));
      const bot = el("div", "cbar");
      const seg = el("div", "seg");
      seg.append(btn(ratio ? "on" : "", "Como tarjeta", () => { ratio = 3 / 4; resetRect(); draw(); }), btn(ratio ? "" : "on", "Libre", () => { ratio = 0; resetRect(); draw(); }));
      bot.append(btn("btn", "Girar ↻", () => { rot = (rot + 90) % 360; makeWork(); resetRect(); layout(); }), seg);
      root.replaceChildren(top, stage, bot); layout();
    };
    makeWork(); resetRect(); root.classList.add("open"); draw();
    requestAnimationFrame(layout); window.addEventListener("resize", layout);
  });
}

/* ---------------- copia de seguridad ---------------- */
const blobToDataURL = (b) => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = () => rej(r.error); r.readAsDataURL(b); });
async function buildBackup() {
  const used = new Set(items.map((i) => i.photo).concat(looks.map((l) => l.photo)));
  const photos = (await store.all("photos")).filter((p) => used.has(p.id)), map = {};
  for (const p of photos) map[p.id] = await blobToDataURL(p.blob);
  const data = {
    v: 3, app: "mi-armario", exportedAt: new Date().toISOString(),
    items: items.map(({ orig, ...i }) => ({ ...i, img: i.photo ? map[i.photo] || "" : "" })),
    stores: storePrefs(), packs: packs(), days, looks: looks.map((l) => ({ ...l, img: l.photo ? map[l.photo] || "" : "" })),
  };
  const name = "mi-armario-" + todayKey() + ".json";
  return new File([JSON.stringify(data)], name, { type: "application/json" });
}
let preparedBackup = null;
async function shareBackup() {
  const f = preparedBackup; if (!f) return;
  try {
    if (navigator.canShare && navigator.canShare({ files: [f] })) await navigator.share({ files: [f], title: f.name });
    else { const a = document.createElement("a"); a.href = URL.createObjectURL(f); a.download = f.name; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); }
    meta.lastBackup = Date.now(); await store.setMeta("lastBackup", meta.lastBackup);
    preparedBackup = null; toast("Copia guardada"); render();
  } catch (e) { if (e && e.name === "AbortError") toast("No se guardó la copia"); else toast("No se pudo compartir la copia"); }
}
async function restoreBackup(file) {
  let d; try { d = JSON.parse(await file.text()); } catch (e) { toast("Ese archivo no es una copia válida."); return; }
  if (!d || !Array.isArray(d.items)) { toast("Ese archivo no es una copia válida."); return; }
  const toBlob = async (u) => (typeof u === "string" && /^data:image\//.test(u) ? await (await fetch(u)).blob() : null);
  let ni = 0, nl = 0;
  for (const it of d.items) {
    if (!it || typeof it.id !== "string" || items.some((o) => o.id === it.id)) continue;
    const todo = !!it.todo && !CATS.includes(it.cat);
    const out = { id: it.id, name: String(it.name || ""), cat: CATS.includes(it.cat) ? it.cat : todo ? "" : CATS[0], color: COLORS[it.color] ? it.color : "",
      seasons: toSeasons(it.seasons || it.season), occs: toOccs(it.occs || it.occ),
      desc: String(it.desc || ""), link: String(it.link || ""), arch: !!it.arch, photo: null, createdAt: it.createdAt || Date.now() - ni };
    out.sub = (SUBS[out.cat] || []).includes(it.sub) ? it.sub : ""; out.store = typeof it.store === "string" ? it.store.slice(0, 40) : "";
    if (todo) out.todo = true;
    const b = await toBlob(it.img); if (b) { out.photo = uid("p"); await setPhoto(out.photo, b); }
    await saveItem(out); ni++;
  }
  if (d.stores) {
    const mine = storePrefs(), known = allStores().map((x) => x.toLowerCase()), extra = [];
    asArr(d.stores.custom).forEach((x) => { const n = x.slice(0, 40); if (!known.includes(n.toLowerCase())) { known.push(n.toLowerCase()); extra.push(n); } });
    await saveStores({ custom: mine.custom.concat(extra), hidden: meta.stores ? mine.hidden : asArr(d.stores.hidden) });
  }
  for (const k of Object.keys(d.days || {})) if (/^\d{4}-\d{2}-\d{2}$/.test(k) && Array.isArray(d.days[k]) && !days[k]) await saveDay(k, d.days[k].filter((x) => typeof x === "string"));
  for (const l of d.looks || []) {
    if (!l || typeof l.id !== "string" || looks.some((o) => o.id === l.id) || !/^\d{4}-\d{2}-\d{2}$/.test(l.date || "")) continue;
    const b = await toBlob(l.img); if (!b) continue;
    const out = { id: l.id, date: l.date, note: String(l.note || ""), photo: uid("p"), createdAt: l.createdAt || Date.now() };
    await setPhoto(out.photo, b); await saveLook(out); nl++;
  }
  for (const [k, p] of Object.entries(d.packs || {})) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(k) || packs()[k] || !p || !Array.isArray(p.list)) continue;
    const list = p.list.filter((x) => x && typeof x.t === "string" && x.t.trim()).map((x) => ({ id: uid("c"), t: x.t.slice(0, 80), ok: !!x.ok }));
    await savePack(k, { title: typeof p.title === "string" ? p.title.slice(0, 60) : "", days: Math.min(PACK_MAX, Math.max(1, Math.floor(p.days) || 1)), items: asArr(p.items), ok: asArr(p.ok), list });
  }
  items.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  render(); refreshSheet();
  toast("Copia restaurada: " + ni + " prendas y " + nl + " looks añadidos.");
}

/* --- ajustes --- */
function fmtMB(b) { return b < 1048576 ? Math.max(1, Math.round(b / 1024)) + " KB" : (b / 1048576).toFixed(b < 10485760 ? 1 : 0).replace(".", ",") + " MB"; }
const aj = { usage: null, asked: false, preparing: false };
function renderAjustes(s) {
  const refreshSheet = () => { if (ui.tab === "ajustes") render(); };
  const usage = aj.usage;
  if (!aj.asked) { aj.asked = true; (async () => { try { if (navigator.storage && navigator.storage.estimate) { aj.usage = await navigator.storage.estimate(); refreshSheet(); } } catch (e) {} })(); }
  {
    s.append(header("Ajustes", { text: "Copia de seguridad, tiendas y espacio" }));
    const c = el("div", "card"); c.append(el("h2", "", "Copia de seguridad"));
    const last = meta.lastBackup ? new Date(meta.lastBackup) : null;
    c.append(el("span", "small mute", last ? "Última copia: " + last.getDate() + " de " + MES[last.getMonth()] + " de " + last.getFullYear() + "." : "Aún no has guardado ninguna copia."));
    if (preparedBackup) {
      c.append(el("span", "small mute", "Copia lista (" + fmtMB(preparedBackup.size) + "). Elige «Guardar en Archivos» y una carpeta de iCloud Drive."));
      c.append(btn("btn pri big wide", "Guardar copia", shareBackup));
    } else {
      c.append(btn("btn pri big wide", aj.preparing ? "Preparando…" : "Preparar copia de seguridad", async () => {
        if (aj.preparing) return; aj.preparing = true; refreshSheet();
        try { preparedBackup = await buildBackup(); } catch (e) { toast("No se pudo preparar la copia."); }
        aj.preparing = false; refreshSheet();
      }));
    }
    c.append(btn("btn wide", "Restaurar desde una copia", () => { const f = $("#fileBackup"); f.value = ""; f.onchange = async () => { if (f.files[0]) { toast("Restaurando…"); await restoreBackup(f.files[0]); } }; f.click(); }));
    c.append(el("span", "small mute", "Al restaurar se añaden las prendas, días, looks y maletas que falten. No se borra nada."));
    s.append(c);
    const tn = allStores().length, hid = storePrefs().hidden.length, tc = el("div", "card");
    tc.append(el("h2", "", "Tiendas"), el("span", "small mute", (tn - hid) + " tiendas en tu lista" + (hid ? " · " + hid + (hid === 1 ? " oculta" : " ocultas") : "")), btn("btn wide", "Añadir u ocultar tiendas", openStores)); s.append(tc);
    const e = el("div", "card"); e.append(el("h2", "", "Espacio en este iPhone"));
    if (usage && usage.usage != null) {
      const pct = usage.quota ? Math.max(1, Math.min(100, (usage.usage / usage.quota) * 100)) : 1;
      const bar = el("div", "bar"), fill = el("div"); fill.style.width = pct + "%"; bar.append(fill); e.append(bar);
    }
    e.append(el("span", "small mute", (usage && usage.usage != null ? fmtMB(usage.usage) + " · " : "") + items.length + (items.length === 1 ? " prenda, " : " prendas, ") + looks.length + (looks.length === 1 ? " look" : " looks")));
    e.append(el("span", "small mute", meta.persisted ? "Datos marcados como persistentes: el iPhone no los borrará por falta de espacio." : "El iPhone aún no ha marcado los datos como persistentes. Haz copias con frecuencia."));
    s.append(e);
    s.append(el("div", "small mute", "Tus fotos se guardan solo en este iPhone. Si borras el icono de la pantalla de inicio, se borran también tus datos: haz una copia antes."));
    if (!standalone()) s.append(el("div", "small mute", "Para instalarla: en Safari toca Compartir y luego «Añadir a pantalla de inicio»."));
  }
}

/* ---------------- arranque ---------------- */
document.querySelectorAll(".tab").forEach((t) => (t.onclick = () => go(t.dataset.tab)));
$("#plus").onclick = openAdd;

async function init() {
  try { await store.open(); await loadAll(); }
  catch (e) { $("#main").replaceChildren(el("div", "empty", "No se pudo abrir el almacenamiento de este navegador. Si estás en modo privado, ábrela en una pestaña normal.")); return; }
  // normaliza prendas antiguas
  items.forEach((i) => { i.seasons = toSeasons(i.seasons); i.occs = toOccs(i.occs); i.sub = i.sub || ""; i.store = i.store || ""; });
  if (!meta.firstRun) { meta.firstRun = Date.now(); store.setMeta("firstRun", meta.firstRun); }
  try {
    if (navigator.storage && navigator.storage.persist) {
      const p = (navigator.storage.persisted && (await navigator.storage.persisted())) || (await navigator.storage.persist());
      meta.persisted = !!p;
    }
  } catch (e) {}
  render();
  // si cambia el día con la app abierta, refresca
  let last = todayKey();
  document.addEventListener("visibilitychange", () => { if (!document.hidden && todayKey() !== last) { const was = key(ui.week) === key(monday(parseKey(last))); last = todayKey(); if (was) ui.week = monday(new Date()); render(); } });
}
if ("serviceWorker" in navigator) {
  // si llega una versión nueva al abrir la app, recarga una vez para usarla (solo si no hay nada a medio editar)
  const hadSW = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.addEventListener("controllerchange", () => { if (hadSW && !ui.sheet && !$("#crop").classList.contains("open")) location.reload(); });
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}
init();
