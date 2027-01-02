import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getDatabase, ref, set, onValue, update, get } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

const app = initializeApp({
  apiKey: "AIzaSyB6NuhiIuN3xIYAkcPA3t9TkdipcPgbGLw",
  authDomain: "doubles-coffee-a5cb8.firebaseapp.com",
  databaseURL: "https://doubles-coffee-a5cb8-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "doubles-coffee-a5cb8"
});
const db = getDatabase(app);

const svgThumb = (bg, label) => "data:image/svg+xml;utf8," + encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300"><rect width="100%" height="100%" fill="${bg}"/><text x="50%" y="52%" font-family="Georgia,serif" font-size="18" fill="#2B1B12" text-anchor="middle" opacity="0.75">${label}</text></svg>`
);

const DEFAULT_MENUS = [
  // COFFEE (Hot & Ice)
  { id: "c01", name: "Tubruk", price: 6000, cat: "Coffee", defTemp: "Hot", img: svgThumb("#DECBB7", "Tubruk") },
  { id: "c02", name: "Vietnam Drip", price: 8000, cat: "Coffee", defTemp: "Hot", img: svgThumb("#D8C2AC", "Vietnam Drip") },
  { id: "c03", name: "Americano", price: 8000, cat: "Coffee", defTemp: "Ice", img: svgThumb("#E2D2C0", "Americano") },
  { id: "c04", name: "Coffee Latte", price: 10000, cat: "Coffee", defTemp: "Ice", img: svgThumb("#E8D8C8", "Coffee Latte") },
  { id: "c05", name: "Spanish Coffee Latte", price: 12000, cat: "Coffee", defTemp: "Ice", img: svgThumb("#E5D1BD", "Spanish Latte") },
  { id: "c06", name: "Palm Sugar Coffee", price: 12000, cat: "Coffee", defTemp: "Ice", img: svgThumb("#DFC7AF", "Palm Sugar") },
  { id: "c07", name: "Vanilla Coffee Latte", price: 15000, cat: "Coffee", defTemp: "Ice", img: svgThumb("#ECE0D1", "Vanilla Latte") },
  { id: "c08", name: "Hazelnut Coffee Latte", price: 15000, cat: "Coffee", defTemp: "Ice", img: svgThumb("#E3CEB8", "Hazelnut Latte") },
  { id: "c09", name: "Caramel Coffee Latte", price: 15000, cat: "Coffee", defTemp: "Ice", img: svgThumb("#E6CEB4", "Caramel Latte") },
  { id: "c10", name: "Butterscotch Coffee Latte", price: 15000, cat: "Coffee", defTemp: "Ice", img: svgThumb("#EAD3B8", "Butterscotch") },
  // NON-COFFEE
  { id: "n01", name: "Air Mineral", price: 5000, cat: "Non-Coffee", noOpt: true, img: svgThumb("#DCE7EC", "Air Mineral") },
  { id: "n02", name: "Choco Latte", price: 8000, cat: "Non-Coffee", defTemp: "Ice", img: svgThumb("#DECFC6", "Choco Latte") },
  { id: "n03", name: "Vanilla", price: 12000, cat: "Non-Coffee", defTemp: "Ice", img: svgThumb("#EFE7DA", "Vanilla") },
  { id: "n04", name: "Hazelnut", price: 12000, cat: "Non-Coffee", defTemp: "Ice", img: svgThumb("#E5D5C5", "Hazelnut") },
  { id: "n05", name: "Caramel", price: 12000, cat: "Non-Coffee", defTemp: "Ice", img: svgThumb("#E8D4BE", "Caramel") },
  { id: "n06", name: "Matcha Latte", price: 15000, cat: "Non-Coffee", defTemp: "Ice", img: svgThumb("#DCE3D3", "Matcha Latte") },
  // FOOD
  { id: "f01", name: "French Fries", price: 10000, cat: "Food", noOpt: true, img: svgThumb("#F2E3C6", "French Fries") },
  { id: "f02", name: "Nugget", price: 10000, cat: "Food", noOpt: true, img: svgThumb("#EFE0C2", "Nugget") },
  { id: "f03", name: "Sosis", price: 10000, cat: "Food", noOpt: true, img: svgThumb("#EDD8BE", "Sosis") },
  { id: "f04", name: "Mix Platter", price: 15000, cat: "Food", noOpt: true, img: svgThumb("#EBD6B7", "Mix Platter") },
  // ANGKRINGAN
  { id: "a01", name: "Es Teh Jumbo", price: 5000, cat: "Angkringan", noOpt: true, img: svgThumb("#E8D7BE", "Es Teh Jumbo") },
  { id: "a02", name: "Es Teler", price: 5000, cat: "Angkringan", noOpt: true, img: svgThumb("#E3E7D3", "Es Teler") },
  { id: "a03", name: "Usus", price: 2000, cat: "Angkringan", noOpt: true, img: svgThumb("#E6D3BE", "Sate Usus") },
  { id: "a04", name: "Ampela", price: 2000, cat: "Angkringan", noOpt: true, img: svgThumb("#E2CDB8", "Sate Ampela") },
  { id: "a05", name: "Hati", price: 2000, cat: "Angkringan", noOpt: true, img: svgThumb("#DFC8B4", "Sate Hati") },
  { id: "a06", name: "Telur Puyuh", price: 3000, cat: "Angkringan", noOpt: true, img: svgThumb("#ECE0CE", "Telur Puyuh") },
  { id: "a07", name: "Nasi Kucing", price: 3000, cat: "Angkringan", noOpt: true, img: svgThumb("#EAE2D3", "Nasi Kucing") },
  { id: "a08", name: "Steak Chicken Crispy", price: 20000, cat: "Angkringan", noOpt: true, img: svgThumb("#EBD5BA", "Steak Chicken") },
  { id: "a09", name: "Pisang Goreng Crispy", price: 5000, cat: "Angkringan", noOpt: true, img: svgThumb("#F0DFC0", "Pisang Goreng") }
];
let MENU_ITEMS = [...DEFAULT_MENUS];
onValue(ref(db, "menus"), (snap) => {
  const val = snap.val();
  if (!val || val.m1) {
    const initObj = {};
    DEFAULT_MENUS.forEach(m => initObj[m.id] = m);
    set(ref(db, "menus"), initObj);
    return;
  }
  const rawVals = Object.values(val);
  const metaPromo = rawVals.find(x => x && x.id === "_meta_promo");
  if (metaPromo && metaPromo.cfg) {
    PROMO_CFG = { ...PROMO_CFG, ...metaPromo.cfg };
    try { localStorage.setItem("dc_promo_cfg", JSON.stringify(PROMO_CFG)); } catch {}
    if (typeof renderPromoManager === "function") renderPromoManager();
  }
  const metaSold = rawVals.find(x => x && x.id === "_meta_sold");
  if (metaSold && metaSold.counts) {
    ARCHIVED_SOLD = { ...metaSold.counts };
    try { localStorage.setItem("dc_archived_sold", JSON.stringify(ARCHIVED_SOLD)); } catch {}
  }
  const metaCats = rawVals.find(x => x && x.id === "_meta_cats");
  if (metaCats && Array.isArray(metaCats.list)) {
    CUSTOM_CATS = metaCats.list.filter(Boolean);
    try { localStorage.setItem("dc_custom_cats", JSON.stringify(CUSTOM_CATS)); } catch {}
  }
  MENU_ITEMS = rawVals.filter(x => x && !x.isMeta && x.id !== "_meta_cats");
  if (typeof renderDynamicCategoryUI === "function") renderDynamicCategoryUI();
  renderMenu();
  if (typeof renderAdminMenuManager === "function") renderAdminMenuManager();
});

let cartItems = [], activeCat = "All";
const BASE_CATS = ["Coffee", "Non-Coffee", "Food", "Angkringan"];
let CUSTOM_CATS = (() => { try { return JSON.parse(localStorage.getItem("dc_custom_cats") || "[]"); } catch { return []; } })();
function getAllCategories() {
  const fromMenus = (MENU_ITEMS || []).map(m => String(m.cat || "").trim()).filter(Boolean);
  return [...new Set([...BASE_CATS, ...CUSTOM_CATS, ...fromMenus])];
}
window.renderDynamicCategoryUI = () => {
  const allCats = getAllCategories();
  // 1. Update tab kategori di atas Dashboard Produk (#catTabs)
  const nav = document.getElementById("catTabs");
  if (nav) {
    if (activeCat !== "All" && !allCats.includes(activeCat)) activeCat = "All";
    nav.innerHTML = ['All', ...allCats].map(c =>
      '<button type="button" class="cat-btn ' + (activeCat === c ? 'active' : '') + '" data-cat="' + c.replace(/"/g, '&quot;') + '" onclick="selectFrontCat(this.dataset.cat)">' + c + '</button>'
    ).join("");
  }
  // 2. Update isi dropdown KATEGORI di editor Menu & Foto (#menuCatDrop)
  const drop = document.getElementById("menuCatDrop");
  const curVal = document.getElementById("menuCatInp")?.value || "Coffee";
  if (drop) {
    drop.innerHTML = allCats.map((c, idx) => {
      const act = c === curVal;
      const bdr = idx < allCats.length - 1 ? "border-bottom:1px solid var(--line);" : "";
      const bg = act ? "background:var(--espresso);color:var(--bg);" : "background:var(--surface);color:var(--ink);";
      return '<div class="mcat-opt" data-val="' + c.replace(/"/g, '&quot;') + '" onclick="pickMenuCat(this.dataset.val)" style="padding:10px 12px;font-size:13px;font-weight:600;cursor:pointer;' + bdr + bg + '">' + c + '</div>';
    }).join("");
  }
  // 3. Update daftar chip kategori kustom yang bisa dihapus di Kelola Menu & Foto
  const chipBox = document.getElementById("customCatChips");
  if (chipBox) {
    chipBox.innerHTML = CUSTOM_CATS.map((c, i) =>
      '<span style="display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border-radius:999px;background:var(--roast);color:#FFF;font-size:11.5px;font-weight:700;">' +
      c + '<button type="button" onclick="removeCustomCategory(' + i + ')" style="background:none;border:none;color:#FFF;font-weight:800;cursor:pointer;font-size:12px;padding:0 2px;">✕</button></span>'
    ).join("");
  }
};
window.selectFrontCat = (c) => {
  activeCat = c || "All";
  renderDynamicCategoryUI();
  renderMenu();
};
window.addCustomCategory = async () => {
  const inp = document.getElementById("newCatInp");
  const raw = String(inp?.textContent || "").trim();
  if (!raw) return showToast("Ketik nama kategori baru dulu");
  const exists = getAllCategories().some(x => x.toLowerCase() === raw.toLowerCase());
  if (exists) return showToast("Kategori '" + raw + "' sudah ada");
  const next = [...CUSTOM_CATS, raw];
  CUSTOM_CATS = next;
  try { localStorage.setItem("dc_custom_cats", JSON.stringify(next)); } catch {}
  if (inp) inp.textContent = "";
  renderDynamicCategoryUI();
  pickMenuCat(raw);
  showToast("✅ Kategori '" + raw + "' ditambahkan!");
  try { await set(ref(db, "menus/_meta_cats"), { id: "_meta_cats", isMeta: true, list: next }); } catch {}
};
window.removeCustomCategory = async (idx) => {
  const removed = CUSTOM_CATS[idx];
  const next = CUSTOM_CATS.filter((_, i) => i !== idx);
  CUSTOM_CATS = next;
  try { localStorage.setItem("dc_custom_cats", JSON.stringify(next)); } catch {}
  renderDynamicCategoryUI();
  if (removed) showToast("Kategori '" + removed + "' dihapus");
  try { await set(ref(db, "menus/_meta_cats"), { id: "_meta_cats", isMeta: true, list: next }); } catch {}
};
setTimeout(() => { if (typeof renderDynamicCategoryUI === "function") renderDynamicCategoryUI(); }, 80);

const rp = (n) => "Rp" + Number(n || 0).toLocaleString("id-ID");
const plusSvg = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`;

let ARCHIVED_SOLD = (() => { try { return JSON.parse(localStorage.getItem("dc_archived_sold") || "{}"); } catch { return {}; } })();
function getSoldCount(menuName) {
  let total = Number(ARCHIVED_SOLD[menuName] || 0);
  if (typeof allOrdersCache === "undefined" || !allOrdersCache.length) return total;
  allOrdersCache.forEach(o => {
    if (o.status !== "SELESAI") return;
    (o.items || []).forEach(it => {
      const baseName = (it.name || "").split(" (")[0].trim();
      if (baseName === menuName) total += Number(it.qty || 0);
    });
  });
  return total;
}

let BEST_SELLER_MIN = 20;
onValue(ref(db, "settings/bestSellerMin"), (snap) => {
  const v = Number(snap.val());
  if (v >= 1) BEST_SELLER_MIN = v;
  if (typeof renderMenu === "function") renderMenu();
  if (typeof renderBestSellerPanel === "function") renderBestSellerPanel();
});
function getBestSellerMap() {
  const cats = ["Coffee", "Non-Coffee", "Food", "Angkringan"];
  const champs = {};
  cats.forEach(cat => {
    let topItem = null, topQty = 0;
    MENU_ITEMS.filter(m => m.cat === cat).forEach(m => {
      const q = getSoldCount(m.name);
      if (q >= BEST_SELLER_MIN && q > topQty) { topQty = q; topItem = m; }
    });
    if (topItem) champs[cat] = { id: topItem.id, name: topItem.name, qty: topQty };
  });
  return champs;
}

let PROMO_CFG = (() => {
  const def = { minActive: false, minSpend: 50000, minPct: 10, voucherCode: "", voucherPct: 0 };
  try { return { ...def, ...JSON.parse(localStorage.getItem("dc_promo_cfg") || "{}") }; } catch { return def; }
})();
let appliedVoucherCode = "";

let PRICE_ADJ_CFG = { mode: "global", globalAmount: 0, perCategory: {} };

onValue(ref(db, "settings/priceAdjustment"), (snap) => {
  const val = snap.val();
  if (val && typeof val === "object") {
    PRICE_ADJ_CFG = {
      mode: val.mode === "variant" ? "variant" : "global",
      globalAmount: Math.max(0, Number(val.globalAmount) || 0),
      perCategory: val.perCategory && typeof val.perCategory === "object" ? val.perCategory : {}
    };
  }
  const modeEl = document.getElementById("priceAdjMode");
  if (modeEl) modeEl.value = PRICE_ADJ_CFG.mode;
  if (typeof renderPriceAdjustment === "function") renderPriceAdjustment();
});

function getPriceAddition(item) {
  if (!item) return 0;

  if (PRICE_ADJ_CFG.mode === "global") {
    return Math.max(0, Number(PRICE_ADJ_CFG.globalAmount) || 0);
  }

  const category = String(item.cat || "").trim();
  return Math.max(0, Number(PRICE_ADJ_CFG.perCategory?.[category]) || 0);
}

function getEffectivePrice(item, variant) {
  const pp = Number(item?.promoPrice || 0);
  const base = (pp > 0 && pp < Number(item.price || 0)) ? pp : Number(item.price || 0);
  return base + getPriceAddition(item, variant);
}
function calcCartPromo(sub) {
  let disc = 0, label = "";
  if (PROMO_CFG.minActive && sub >= Number(PROMO_CFG.minSpend || 0) && Number(PROMO_CFG.minPct || 0) > 0) {
    disc = Math.round(sub * Number(PROMO_CFG.minPct) / 100);
    label = "Diskon Min. Belanja (" + PROMO_CFG.minPct + "%)";
  }
  const vCode = String(PROMO_CFG.voucherCode || "").trim().toUpperCase();
  const vPct = Number(PROMO_CFG.voucherPct || 0);
  if (appliedVoucherCode && vCode && appliedVoucherCode === vCode && vPct > 0) {
    const vDisc = Math.round(sub * vPct / 100);
    if (vDisc >= disc) { disc = vDisc; label = "Voucher " + vCode + " (" + vPct + "%)"; }
  }
  return { disc: Math.min(sub, disc), label };
}
onValue(ref(db, "settings/promo"), (snap) => {
  if (snap.val()) PROMO_CFG = { ...PROMO_CFG, ...snap.val() };
  if (typeof renderPromoManager === "function") renderPromoManager();
});

let menuSearchQuery = "";
window.filterMenuSearch = (val) => {
  menuSearchQuery = String(val || "").trim().toLowerCase();
  const clr = document.getElementById("menuClearBtn");
  if (clr) clr.style.display = menuSearchQuery ? "flex" : "none";
  renderMenu();
};
window.clearMenuSearch = () => {
  const box = document.getElementById("menuSearchBox");
  if (box) box.textContent = "";
  filterMenuSearch("");
};

function renderMenu() {
  const grid = document.getElementById("menuGrid");
  if (!grid) return;
  const catRank = { "Coffee": 1, "Non-Coffee": 2, "Food": 3, "Angkringan": 4 };
  const sorted = [...MENU_ITEMS].sort((a, b) => (catRank[a.cat] || 9) - (catRank[b.cat] || 9) || (a.id || "").localeCompare(b.id || ""));
  const bsMap = getBestSellerMap();
  const bsIds = new Set(Object.values(bsMap).map(x => x.id));
  let list = activeCat === "All" ? sorted : sorted.filter(i => i.cat === activeCat);
  if (menuSearchQuery) {
    list = list.filter(i => (i.name || "").toLowerCase().includes(menuSearchQuery) || (i.cat || "").toLowerCase().includes(menuSearchQuery));
  }
  if (!list.length) {
    grid.innerHTML = `<div class="empty-state" style="grid-column:1/-1;padding:28px 16px;"><h4>Menu Tidak Ditemukan</h4><p>Tidak ada menu yang cocok dengan kata "${menuSearchQuery}".</p><button class="btn-primary" style="margin-top:12px;padding:9px 16px;font-size:12px;" onclick="clearMenuSearch()">Tampilkan Semua Menu</button></div>`;
    return;
  }
  grid.innerHTML = list.map(item => `
    <div class="card" onclick="openItemSheet('${item.id}', this)" style="cursor:pointer;position:relative;">${(Number(item.promoPrice || 0) > 0 && Number(item.promoPrice) < Number(item.price || 0)) ? '<span style="position:absolute;top:8px;left:8px;background:#C62828;color:#FFF;font-size:9.5px;font-weight:800;padding:3px 7px;border-radius:7px;">PROMO</span>' : ''}
      ${bsIds.has(item.id) ? '<span style="position:absolute;top:8px;right:8px;background:linear-gradient(135deg,#B45309,#D97706);color:#FFF;font-size:9px;font-weight:800;padding:3px 7px;border-radius:7px;letter-spacing:0.3px;box-shadow:0 2px 6px rgba(0,0,0,0.22);">★ BEST SELLER</span>' : ''}
      <img class="card-img" src="${item.img}" />
      <div class="card-body">
        <div class="card-title" style="margin-bottom:2px;">${item.name}</div>
        <div style="font-size:10px;color:var(--muted);margin-bottom:4px;">Terjual ${getSoldCount(item.name)}</div>
        <div class="card-foot"><div>${(Number(item.promoPrice || 0) > 0 && Number(item.promoPrice) < Number(item.price || 0)) ? '<span style="font-size:10px;color:var(--muted);text-decoration:line-through;display:block;line-height:1.1;">' + rp(item.price) + '</span>' : ''}<span class="price">${rp(getEffectivePrice(item))}</span></div><button class="btn-add" aria-label="Tambah">${plusSvg}</button></div>
      </div>
    </div>`).join("");
}

let pickTemp = "Ice", pickSugar = "Normal Sugar", draftPicks = {};

function renderDraftPicks(item) {
  const box = document.getElementById("draftPicksBox");
  const btn = document.getElementById("commitCartBtn");
  const entries = Object.entries(draftPicks).filter(([, q]) => q > 0);
  const totalQ = entries.reduce((s, [, q]) => s + q, 0);
  if (box) {
    box.innerHTML = entries.length ? entries.map(([v, q], i) => `
      <div class="order-row" style="padding:7px 0;">
        <div style="flex:1;padding-right:6px;">
          <span style="font-size:10.5px;color:var(--roast);font-weight:700;">Pilihan #${i + 1}</span>
          <div style="font-size:12px;font-weight:600;color:var(--espresso);">${item.name} — ${v}</div>
        </div>
        <div class="qty-box" style="height:26px;padding:0 8px;gap:8px;">
          <button onclick="chgDraft('${v}',-1,'${item.id}')">−</button>
          <span>${q}</span>
          <button onclick="chgDraft('${v}',1,'${item.id}')">+</button>
        </div>
      </div>`).join("") : `<div style="font-size:11.5px;color:var(--muted);text-align:center;padding:8px 0;">Belum ada pilihan tercatat</div>`;
  }
  if (btn) {
    btn.textContent = totalQ > 0 ? `Masukkan ke Keranjang (${totalQ} Item)` : "Masukkan ke Keranjang";
    btn.style.opacity = totalQ > 0 ? "1" : "0.5";
  }
}

window.openItemSheet = (id, cardEl) => {
  if (cardEl) {
    cardEl.classList.add("tapped-pop");
    setTimeout(() => cardEl.classList.remove("tapped-pop"), 180);
  }
  const item = MENU_ITEMS.find(x => x.id === id);
  if (!item) return;
  const cVars = Array.isArray(item.customVars) ? item.customVars.filter(Boolean) : [];
  if (item.noOpt) {
    const idx = cartItems.findIndex(c => c.id === item.id && c.variant === "Regular");
    if (idx > -1) cartItems[idx].qty += 1;
    else cartItems.push({ id: item.id, name: item.name, price: getEffectivePrice(item, "Regular"), variant: "Regular", qty: 1 });
    updateCartUI();
    showToast("✓ " + item.name + " masuk keranjang");
    return;
  }
  pickTemp = item.defTemp || "Ice"; pickSugar = "Normal Sugar";
  window.pickCustomVar = cVars.length ? cVars[0] : "";
  const isFoodOrNoOpt = item.noOpt || item.cat === "Food" || item.cat === "Angkringan";
  const hasDrinkOpt = !isFoodOrNoOpt;
  draftPicks = {};
  const cChips = cVars.map((cv, ci) =>
    '<button type="button" class="chip-btn ' + (ci === 0 ? 'active' : '') + '" data-cval="' + cv.replace(/"/g, '&quot;') + '" onclick="setOpt(\'custom\',this.dataset.cval,this)">' + cv + '</button>'
  ).join("");
  const customBlock = cVars.length
    ? '<span class="opt-label">' + (hasDrinkOpt ? '3. Varian Tambahan' : 'Pilih Varian') + '</span><div class="chip-row" style="display:flex;flex-wrap:wrap;">' + cChips + '</div>'
    : '';
  const optHtml = (hasDrinkOpt ? `
    <span class="opt-label">1. Penyajian</span>
    <div class="chip-row">
      <button class="chip-btn ${pickTemp === 'Ice' ? 'active' : ''}" onclick="setOpt('temp','Ice',this)">Ice</button>
      <button class="chip-btn ${pickTemp === 'Hot' ? 'active' : ''}" onclick="setOpt('temp','Hot',this)">Hot</button>
    </div>
    <span class="opt-label">2. Takaran Gula</span>
    <div class="chip-row">
      <button class="chip-btn active" onclick="setOpt('sugar','Normal Sugar',this)">Normal Sugar</button>
      <button class="chip-btn" onclick="setOpt('sugar','Less Sugar',this)">Less Sugar</button>
    </div>` : '') + customBlock + `
    <button class="btn-primary" style="background:var(--surface);color:var(--espresso);border:1.5px solid var(--espresso);margin-top:12px;padding:10px;font-size:12.5px;" onclick="addDraftVariant('${item.id}')">+ Tambah Varian Ini</button>`;

  document.getElementById("variantSheetBody").innerHTML = `
    <div class="sheet-sticky-head">
      <div class="sheet-head" style="margin-bottom:2px;"><h2 style="font-size:16px;">${item.name}</h2><button class="close-btn" style="width:28px;height:28px;font-size:13px;" onclick="closeModal()">✕</button></div>
      <div style="font-size:13.5px;font-weight:700;color:var(--roast);">${rp(item.price)}</div>
    </div>
    <div class="sheet-scroll-body">
      ${optHtml}
      <span class="opt-label" style="margin-top:14px;">Catatan Pilihan Anda</span>
      <div id="draftPicksBox" class="verify-box" style="padding:8px 12px;margin-bottom:4px;"></div>
    </div>
    <div class="sheet-sticky-foot">
      <button id="commitCartBtn" class="btn-primary" style="margin-top:0;padding:12px;font-size:13px;" onclick="commitDraftToCart('${item.id}')">Masukkan ke Keranjang</button>
    </div>`;
  showSheetModal(false);
  renderDraftPicks(item);
};

window.setOpt = (type, val, el) => {
  if (type === "temp") pickTemp = val;
  else if (type === "sugar") pickSugar = val;
  else if (type === "custom") window.pickCustomVar = val;
  el.parentElement.querySelectorAll(".chip-btn").forEach(b => b.classList.remove("active"));
  el.classList.add("active");
};
window.addDraftVariant = (id) => {
  const item = MENU_ITEMS.find(x => x.id === id);
  const noteEl = document.getElementById("varNoteInp");
  const n = noteEl ? noteEl.value.trim() : "";
  const isFoodOrNoOpt = item.noOpt || item.cat === "Food" || item.cat === "Angkringan";
  const baseParts = [];
  if (!isFoodOrNoOpt) baseParts.push(pickTemp + ", " + pickSugar);
  if (window.pickCustomVar) baseParts.push(window.pickCustomVar);
  const baseStr = baseParts.length ? baseParts.join(" • ") : "Regular";
  const v = n ? baseStr + " (" + n + ")" : baseStr;
  draftPicks[v] = (draftPicks[v] || 0) + 1;
  if (noteEl) noteEl.value = "";
  renderDraftPicks(item);
};
window.chgDraft = (v, d, id) => {
  const item = MENU_ITEMS.find(x => x.id === id);
  draftPicks[v] = (draftPicks[v] || 0) + d;
  if (draftPicks[v] <= 0) delete draftPicks[v];
  renderDraftPicks(item);
};
window.commitDraftToCart = (id) => {
  const item = MENU_ITEMS.find(x => x.id === id);
  const entries = Object.entries(draftPicks).filter(([, q]) => q > 0);
  if (!entries.length) { showToast("Ketuk + Tambah Varian dulu"); return; }
  let totalAdded = 0;
  entries.forEach(([variant, qty]) => {
    totalAdded += qty;
    const key = `${id}|${variant}`;
    const ex = cartItems.find(c => c.key === key);
    if (ex) ex.qty += qty;
    else cartItems.push({ key, id, name: item.name, price: getEffectivePrice(item, variant), variant, qty });
  });
  closeModal();
  updateCartUI(true);
  showToast(`${totalAdded}x ${item.name} masuk keranjang`);
};

function updateCartUI(animate = false) {
  if (typeof openCheckout === "function" && !window._renderingLiveCart) {
    window._renderingLiveCart = true;
    try { openCheckout(); } finally { window._renderingLiveCart = false; }
  }
  return;

  const totalQty = cartItems.reduce((s, c) => s + c.qty, 0);
  const totalPrice = cartItems.reduce((s, c) => s + c.price * c.qty, 0);
  const badge = document.getElementById("topCartBadge");
  const btn = document.getElementById("topCartBtn");
  if (badge) { badge.textContent = String(totalQty); badge.classList.toggle("show", totalQty > 0); }
  if (animate && btn) { btn.classList.remove("bounce"); void btn.offsetWidth; btn.classList.add("bounce"); }
  const bar = document.getElementById("cartBar");
  if (bar) {
    bar.classList.toggle("show", totalQty > 0);
    if (totalQty > 0) {
      document.getElementById("cartCount").textContent = `${totalQty} Item di Keranjang`;
      document.getElementById("cartTableLabel").textContent = "Ketuk untuk lihat rincian & pesan";
      document.getElementById("cartTotal").textContent = rp(totalPrice);
    }
  }
}

document.querySelectorAll(".cat-btn").forEach(b => b.addEventListener("click", () => {
  document.querySelectorAll(".cat-btn").forEach(x => x.classList.remove("active"));
  b.classList.add("active"); activeCat = b.dataset.cat; renderMenu();
}));
function showSheetModal(isRight = false) {
  const _cm = document.getElementById("checkoutModal"); if (_cm) _cm.classList.add("open"); return;

  const m = document.getElementById("checkoutModal");
  m.classList.toggle("drawer-right", isRight);
  m.classList.add("open");
}
window.closeModal = () => document.getElementById("checkoutModal").classList.remove("open");
let payMethod = "QRIS", selectedTable = "Meja 01", custName = "", custNote = "";

function getMyOrderIds() {
  try { return JSON.parse(localStorage.getItem("dc_my_orders") || "[]"); } catch { return []; }
}
function saveMyOrderId(id) {
  const list = [id, ...getMyOrderIds().filter(x => x !== id)].slice(0, 10);
  localStorage.setItem("dc_my_orders", JSON.stringify(list));
}
function fmtOrdItems(items) {
  return (items || []).map(i => {
    const cleanName = String(i.name || "").replace(" (Regular)", "");
    return `<div style="padding:2px 0;border-bottom:1px dashed rgba(43,27,18,0.08);display:flex;gap:6px;"><strong style="color:var(--roast);min-width:22px;">${i.qty}x</strong><span>${cleanName}</span></div>`;
  }).join("");
}

function renderMyOrdersTrackerHtml() {
  const ids = getMyOrderIds();
  const myList = ids.map(id => allOrdersCache.find(o => o.orderId === id)).filter(Boolean);
  if (!myList.length) return "";
  return `<div style="margin-top:16px;padding-top:14px;border-top:1px dashed var(--line);">
    <span class="opt-label" style="margin-top:0;">Status & Riwayat Pesanan Saya</span>
    ${myList.map(o => {
      const st = o.status || "PENDING";
      const stepIdx = st === "PENDING" ? 0 : ((st === "LUNAS" || st === "DIPROSES") ? 1 : (st === "DIANTAR" ? 2 : 3));
      const desc = st === "PENDING" ? "Menunggu pembayaran..."
        : st === "LUNAS" ? "Pembayaran lunas • Barista sedang meracik (±5-10 mnt)"
        : st === "DIANTAR" ? "Pesanan sedang diantar ke meja Anda!"
        : "Pesanan telah diantar ke meja Anda • Selesai";
      const cls = (i) => i < stepIdx ? "done" : (i === stepIdx ? "active" : "");
      return `<div class="tracker-card">
        <div class="ord-top"><span class="ord-id">${o.orderId} • ${o.table}</span><strong style="font-size:12px;">${rp(o.total)}</strong></div>
        <div style="font-size:11.5px;color:var(--muted);">${fmtOrdItems(o.items)}</div>
        <div class="tracker-steps">
          <div class="t-step ${cls(0)}"><div class="t-dot">1</div>Terkirim</div>
          <div class="t-step ${cls(1)}"><div class="t-dot">2</div>Diproses</div>
          <div class="t-step ${cls(2)}"><div class="t-dot">3</div>Diantar</div>
          <div class="t-step ${cls(3)}"><div class="t-dot">4</div>Selesai</div>
        </div>
        <div style="font-size:11.5px;font-weight:600;color:var(--espresso);text-align:center;margin-bottom:8px;">${desc}</div>
        ${st === "PENDING"
          ? `<button class="obtn obtn-green" style="width:100%;" onclick="reopenPayModal('${o.orderId}')">Lanjutkan Pembayaran</button>`
          : `<button class="obtn obtn-out" style="width:100%;" onclick="openBuyerReceipt('${o.orderId}')">Lihat & Download Struk</button>`}
      </div>`;
    }).join("")}
  </div>`;
}
window.reopenPayModal = (id) => {
  const o = allOrdersCache.find(x => x.orderId === id);
  if (o) renderBuyerWaiting(o);
};

window.openCheckout = () => {
  if (!cartItems.length) {
    const tr = renderMyOrdersTrackerHtml();
    document.getElementById("sheetContent").innerHTML = `
      <div class="sheet-sticky-head"><div class="sheet-head" style="margin-bottom:0;"><h2 style="font-size:16px;">Keranjang Pesanan</h2><button class="close-btn" onclick="closeModal()">✕</button></div></div><div class="sheet-scroll-body">
      <div class="empty-state" style="padding:26px 16px;">
        <div class="empty-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg></div>
        <h4>Keranjang Anda Masih Kosong</h4>
        <p>Belum ada menu yang dipilih. Silakan pilih kopi atau pastry favorit Anda terlebih dahulu.</p>
        <button class="btn-primary" style="margin-top:14px;padding:10px 18px;font-size:12px;" onclick="closeModal()">Pilih Menu Sekarang</button>
        ${isAdmUrl() ? `<button class="btn-primary" style="background:var(--surface);color:var(--espresso);border:1.5px solid var(--espresso);margin-top:8px;" onclick="jumpToAdminFromCart()">Kembali ke Panel Kasir</button>` : ""}
      </div>
      ${tr}</div>`;
    showSheetModal(false);
    return;
  }
  const rawSub = cartItems.reduce((s, c) => s + c.price * c.qty, 0);
  const promoRes = calcCartPromo(rawSub);
  const sub = Math.max(0, rawSub - promoRes.disc);
  const rows = cartItems.map((c, idx) => {
    const isHot = c.variant.startsWith("Hot");
    return `<div class="order-row" style="align-items:center;">
      <div style="flex:1;padding-right:8px;">
        <strong style="font-size:13.5px;">${c.name}</strong><br/>
        <span class="var-pill ${isHot ? 'hot' : ''}">${c.variant}</span>
        <div style="font-size:11px;color:var(--muted);margin-top:3px;">${rp(c.price)} × ${c.qty} = <strong>${rp(c.price * c.qty)}</strong></div>
      </div>
      <div class="qty-box" style="height:28px;padding:0 8px;gap:8px;">
        <button onclick="modCartIdx(${idx},-1)">−</button><span>${c.qty}</span><button onclick="modCartIdx(${idx},1)">+</button>
      </div>
    </div>`;
  }).join("");

  window.cashReceivedAmt = window.cashReceivedAmt || 0;
  const tblVal = selectedTable && selectedTable !== "Meja 01" ? selectedTable : "";
  document.getElementById("sheetContent").innerHTML = `
    <div class="sheet-sticky-head"><div class="sheet-head" style="margin-bottom:0;"><h2 style="font-size:16px;">Keranjang & Detail</h2><button class="close-btn" onclick="closeModal()">✕</button></div></div><div class="sheet-scroll-body">
    ${rows}
    ${(() => {
      let banners = "";
      const mSpend = Number(PROMO_CFG.minSpend || 0);
      const mPct = Number(PROMO_CFG.minPct || 0);
      if (PROMO_CFG.minActive && mPct > 0) {
        if (rawSub >= mSpend) {
          banners += '<div style="margin-top:8px;padding:9px 11px;border-radius:11px;background:#E8F5E9;border:1px solid #A5D6A7;color:#1B5E20;font-size:11.5px;font-weight:700;">🎉 Promo Aktif! Anda mendapat Diskon ' + mPct + '% (Hemat ' + rp(Math.round(rawSub * mPct / 100)) + ')</div>';
        } else {
          banners += '<div style="margin-top:8px;padding:9px 11px;border-radius:11px;background:#FFF8E1;border:1px solid #FFE082;color:#795548;font-size:11.5px;font-weight:700;">🏷️ Promo Min. Belanja: Belanja min. ' + rp(mSpend) + ' dapat Diskon ' + mPct + '% (Tambah ' + rp(mSpend - rawSub) + ' lagi!)</div>';
        }
      }
      const vc = String(PROMO_CFG.voucherCode || "").trim().toUpperCase();
      const vp = Number(PROMO_CFG.voucherPct || 0);
      if (vc && vp > 0) {
        banners += '<div style="margin-top:6px;padding:8px 11px;border-radius:11px;background:var(--bg);border:1px dashed var(--roast);color:var(--espresso);font-size:11px;font-weight:700;">🎟️ Promo Voucher Tersedia: Gunakan kode <strong>' + vc + '</strong> untuk Diskon ' + vp + '%</div>';
      }
      return banners;
    })()}
    ${(String(PROMO_CFG.voucherCode || "").trim() && Number(PROMO_CFG.voucherPct || 0) > 0) ? '<div style="display:flex;gap:6px;margin-top:8px;"><div id="cartVoucherInp" contenteditable="true" role="textbox" class="note-input ce-input" style="margin-top:0;flex:1;text-transform:uppercase;" data-placeholder="Kode voucher..." onkeydown="if(event.key===\'Enter\'){event.preventDefault();applyCartVoucher();}">' + appliedVoucherCode + '</div><button type="button" onclick="applyCartVoucher()" style="height:43px;padding:0 14px;border-radius:12px;border:1.5px solid var(--espresso);background:var(--surface);color:var(--espresso);font-weight:700;font-size:12px;cursor:pointer;">Pakai</button></div>' : ''}${promoRes.disc > 0 ? '<div class="order-row" style="font-size:12.5px;color:#2E7D32;"><span>' + promoRes.label + '</span><strong>-' + rp(promoRes.disc) + '</strong></div>' : ''}<div class="order-row" style="border:none;font-size:15px;margin-top:4px;"><span>Total Bayar</span><strong>${rp(sub)}</strong></div>
    <span class="opt-label">Nama Pemesan</span>
    <div id="custNameInp" contenteditable="true" role="textbox" class="note-input ce-input" style="margin-top:0;" data-placeholder="Masukkan nama pemesan..." onkeydown="if(event.keyCode===13){event.preventDefault();this.blur();}">${custName}</div>
    <span class="opt-label">Nomor Meja (Manual)</span>
    <div id="custTableInp" contenteditable="true" inputmode="numeric" role="textbox" class="note-input ce-input" style="margin-top:0;" data-placeholder="Ketik nomor meja (misal: 01, 04, 12)..." onkeydown="if(event.keyCode===13){event.preventDefault();this.blur();}">${tblVal}</div>
    <span class="opt-label">Catatan (Opsional)</span>
    <div id="custNoteInp" contenteditable="true" role="textbox" class="note-input ce-input" style="margin-top:0;" data-placeholder="Catatan tambahan..." onkeydown="if(event.keyCode===13){event.preventDefault();this.blur();}">${custNote}</div>
    <span class="opt-label">Metode Pembayaran</span>
    <div class="pay-methods" style="margin-top:4px;">
      <div class="pay-opt ${payMethod === 'QRIS' ? 'selected' : ''}" onclick="selectPayMethod('QRIS', this)">QRIS</div>
      <div class="pay-opt ${payMethod === 'TUNAI' ? 'selected' : ''}" onclick="selectPayMethod('TUNAI', this)">Cash / Tunai</div>
    </div>
    <div id="cashCalcBox" class="verify-box" style="display:${payMethod === 'TUNAI' ? 'block' : 'none'};margin-top:10px;">
      <span class="opt-label" style="margin-top:0;">${isAdmUrl() ? 'Masukkan Nilai Uang Pembeli' : 'Masukkan Nilai Uang Anda'}</span>
      <div id="cashQuickRow" class="chip-row" style="margin-bottom:8px;">${buildSmartCashChips(sub, window.cashReceivedAmt)}</div>
      <div id="cashPaidInp" contenteditable="true" inputmode="numeric" role="textbox" class="note-input ce-input" style="margin-top:0;font-size:13.5px;font-weight:700;" data-placeholder="${isAdmUrl() ? 'Masukkan nilai uang pembeli (contoh: 50000)...' : 'Masukkan nilai uang Anda (contoh: 50000)...'}" oninput="updateCashChange(${sub})" onkeydown="if(event.keyCode===13){event.preventDefault();this.blur();}">${window.cashReceivedAmt || ""}</div>
      <div id="cashChangeInfo" style="margin-top:8px;font-size:13px;font-weight:700;color:var(--espresso);"></div>
    </div>
    <button class="btn-primary" onclick="triggerVerifyStep()">Pesan Sekarang</button>${isAdmUrl() ? `<button class="btn-primary" style="background:var(--surface);color:var(--espresso);border:1.5px solid var(--espresso);margin-top:8px;" onclick="jumpToAdminFromCart()">Kembali ke Panel Kasir</button>` : ""}${renderMyOrdersTrackerHtml()}</div>`;
  showSheetModal(false);
  if (payMethod === "TUNAI") updateCashChange(sub);
};

function buildSmartCashChips(sub, activeAmt) {
  const opts = new Set([sub]);
  const next5k = Math.ceil((sub + 1) / 5000) * 5000;
  const next10k = Math.ceil((sub + 1) / 10000) * 10000;
  if (next5k > sub) opts.add(next5k);
  if (next10k > sub) opts.add(next10k);
  [10000, 20000, 50000, 100000, 150000, 200000].forEach(n => { if (n > sub) opts.add(n); });
  return Array.from(opts).sort((a, b) => a - b).slice(0, 4).map(amt => {
    const lbl = amt === sub ? "Uang Pas" : (amt >= 1000 ? (amt / 1000) + "rb" : rp(amt));
    const isAct = Number(activeAmt) === amt ? "active" : "";
    return `<button type="button" class="chip-btn cash-chip ${isAct}" data-amt="${amt}" style="transition:transform .12s ease,background .15s ease;${isAct ? 'background:var(--espresso);color:var(--bg);border-color:var(--espresso);' : ''}" onclick="setQuickCash(${amt}, this)">${lbl}</button>`;
  }).join("");
}

window.setQuickCash = (amt, el) => {
  window.cashReceivedAmt = amt;
  const inp = document.getElementById("cashPaidInp");
  if (inp) inp.textContent = String(amt);
  if (el) {
    el.style.transform = "scale(0.94)";
    setTimeout(() => { el.style.transform = ""; }, 130);
  }
  const rS = cartItems.reduce((s, c) => s + c.price * c.qty, 0);
  updateCashChange(Math.max(0, rS - calcCartPromo(rS).disc));
};
window.updateCashChange = (sub) => {
  const inp = document.getElementById("cashPaidInp");
  const rawTxt = inp ? inp.textContent : "";
  const cleanDigits = String(rawTxt || "").replace(/\D/g, "");
  if (inp && rawTxt !== cleanDigits) {
    inp.textContent = cleanDigits;
    const sel = window.getSelection();
    if (sel && inp.firstChild) { sel.collapse(inp.firstChild, cleanDigits.length); }
  }
  const val = Number(cleanDigits || 0);
  window.cashReceivedAmt = val;
  document.querySelectorAll(".cash-chip").forEach(btn => {
    const on = Number(btn.dataset.amt) === val && val > 0;
    btn.classList.toggle("active", on);
    btn.style.background = on ? "var(--espresso)" : "";
    btn.style.color = on ? "var(--bg)" : "";
    btn.style.borderColor = on ? "var(--espresso)" : "";
  });
  const info = document.getElementById("cashChangeInfo");
  if (!info) return;
  if (!val) { info.innerHTML = '<span style="color:var(--muted);font-weight:500;">Pilih nominal cepat atau ketik uang diterima</span>'; return; }
  if (val < sub) { info.innerHTML = `<span style="color:#C62828;">Uang kurang ${rp(sub - val)}</span>`; return; }
  info.innerHTML = `<span style="color:#2E7D32;">Kembalian: ${rp(val - sub)}</span>`;
};

window.modCartIdx = (idx, d) => {
  custName = (document.getElementById("custNameInp")?.textContent || custName);
  selectedTable = (document.getElementById("custTableInp")?.textContent || selectedTable);
  custNote = (document.getElementById("custNoteInp")?.textContent || custNote);
  cartItems[idx].qty += d;
  if (cartItems[idx].qty <= 0) cartItems.splice(idx, 1);
  updateCartUI();
  openCheckout();
};
window.selectPayMethod = (m, el) => {
  payMethod = m;
  document.querySelectorAll(".pay-opt").forEach(o => o.classList.remove("selected"));
  el.classList.add("selected");
  const box = document.getElementById("cashCalcBox");
  if (box) box.style.display = m === "TUNAI" ? "block" : "none";
  if (m === "TUNAI") {
    const rS = cartItems.reduce((s, c) => s + c.price * c.qty, 0);
    updateCashChange(Math.max(0, rS - calcCartPromo(rS).disc));
  }
};

window.triggerVerifyStep = () => {
  custName = document.getElementById("custNameInp").textContent.trim();
  const rawTbl = document.getElementById("custTableInp").textContent.trim();
  custNote = document.getElementById("custNoteInp").textContent.trim();
  if (!custName) { showToast("Mohon isi nama pemesan dulu"); return; }
  if (!rawTbl) { showToast("Mohon isi nomor meja dulu"); return; }
  selectedTable = /^\d+$/.test(rawTbl) ? `Meja ${rawTbl.padStart(2, "0")}` : rawTbl;
  const rawS = cartItems.reduce((s, c) => s + c.price * c.qty, 0);
  const sub = Math.max(0, rawS - calcCartPromo(rawS).disc);
  const paid = payMethod === "TUNAI" ? Number(String(document.getElementById("cashPaidInp")?.textContent || window.cashReceivedAmt || sub).replace(/\D/g, "")) : 0;
  if (payMethod === "TUNAI" && paid < sub) { showToast("Nominal uang tunai kurang dari total bayar!"); return; }
  const chg = payMethod === "TUNAI" ? Math.max(0, paid - sub) : 0;
  window.cashReceivedAmt = paid;

  const itemsHtml = cartItems.map(c => `<div class="order-row"><span>${c.qty}x ${c.name} <span class="var-pill">${c.variant}</span></span><strong>${rp(c.price * c.qty)}</strong></div>`).join("");
  const cashVerifyRows = payMethod === "TUNAI" ? `<div class="order-row"><span>Tunai Diterima</span><strong>${rp(paid)}</strong></div><div class="order-row" style="border:none;"><span>Kembalian</span><strong style="color:#2E7D32;">${rp(chg)}</strong></div>` : "";
  document.getElementById("sheetContent").innerHTML = `
    <div class="sheet-sticky-head"><div class="sheet-head" style="margin-bottom:0;"><h2 style="font-size:16px;">Verifikasi Pesanan</h2><button class="close-btn" onclick="openCheckout()">←</button></div></div><div class="sheet-scroll-body">
    <p style="font-size:11.5px;color:var(--muted);margin-bottom:10px;">Cek ulang nama, meja, dan rincian pembayaran:</p>
    <div class="verify-box">
      <div class="order-row"><span>Nama Pemesan</span><strong>${custName}</strong></div>
      <div class="order-row"><span>Nomor Meja</span><strong>${selectedTable}</strong></div>
      <div class="order-row"><span>Pembayaran</span><strong>${payMethod === 'QRIS' ? 'QRIS' : 'Cash / Tunai'}</strong></div>
      <div class="order-row" style="border:none;"><span>Catatan</span><span>${custNote || "-"}</span></div>
    </div>
    <div class="verify-box">${itemsHtml}
      <div class="order-row" style="font-size:14.5px;margin-top:4px;${payMethod !== 'TUNAI' ? 'border:none;' : ''}"><strong>Total Bayar</strong><strong>${rp(sub)}</strong></div>
      ${cashVerifyRows}
    </div>
    <div style="display:flex;gap:8px;">
      <button class="btn-primary" style="background:var(--surface);color:var(--espresso);border:1px solid var(--line);" onclick="openCheckout()">Ubah</button>
      <button class="btn-primary" onclick="submitFinalOrder(${sub})">Ya, Kirim Pesanan</button>
    </div></div>`;
};

window.submitFinalOrder = async (subtotal) => {
  const uniqueCode = 0;
  const total = subtotal;
  const cashPaid = payMethod === "TUNAI" ? Number(window.cashReceivedAmt || total) : 0;
  const cashChange = payMethod === "TUNAI" ? Math.max(0, cashPaid - total) : 0;
  const orderId = "DC-" + Date.now().toString().slice(-6);
  const items = cartItems.map(c => ({ name: `${c.name} (${c.variant})`, qty: c.qty, price: c.price }));
  saveMyOrderId(orderId);
  await set(ref(db, "orders/" + orderId), {
    orderId, customerName: custName, table: selectedTable, items,
    note: custNote || "-", method: payMethod, subtotal, uniqueCode, total,
    cashPaid, cashChange,
    status: "PENDING", createdAt: new Date().toISOString()
  });
  window.cashReceivedAmt = 0; appliedVoucherCode = "";
  cartItems = []; updateCartUI();
  showToast("Pesanan terkirim ke kasir!");
  onValue(ref(db, "orders/" + orderId), (snap) => {
    const data = snap.val();
    if (!data || document.getElementById("adminFloat")?.classList.contains("open")) return;
    if (["LUNAS", "DIPROSES", "DIANTAR", "SELESAI"].includes(data.status)) renderBuyerReceipt(data);
    else renderBuyerWaiting(data);
  });
};

window.downloadQrisPNG = (orderId, totalAmt) => {
  const cv = document.querySelector("#qrcode canvas");
  const im = document.querySelector("#qrcode img");
  const src = cv ? cv.toDataURL("image/png") : (im ? im.src : "");
  if (!src) return showToast("Gambar QRIS belum siap");
  const out = document.createElement("canvas");
  out.width = 520; out.height = 640;
  const ctx = out.getContext("2d");
  ctx.fillStyle = "#F7F4EF"; ctx.fillRect(0, 0, 520, 640);
  ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.roundRect(28, 28, 464, 584, 24); ctx.fill();
  ctx.fillStyle = "#2B1B12"; ctx.textAlign = "center";
  ctx.font = "bold 24px Georgia, serif"; ctx.fillText("DOUBLE S COFFEE", 260, 80);
  ctx.font = "15px sans-serif"; ctx.fillStyle = "#7D6B61"; ctx.fillText(`QRIS Pembayaran • ${orderId}`, 260, 108);
  ctx.fillStyle = "#8C583A"; ctx.font = "bold 28px sans-serif"; ctx.fillText(rp(totalAmt), 260, 150);
  const qImg = new Image();
  qImg.onload = () => {
    ctx.drawImage(qImg, 95, 175, 330, 330);
    ctx.fillStyle = "#7D6B61"; ctx.font = "14px sans-serif";
    ctx.fillText("Scan dengan DANA / GoPay / Mobile Banking", 260, 545);
    ctx.fillText("Nominal otomatis terisi tanpa biaya tambahan", 260, 568);
    const a = document.createElement("a");
    a.href = out.toDataURL("image/png");
    a.download = `QRIS-${orderId}.png`;
    a.click();
    showToast("Gambar QRIS berhasil didownload!");
  };
  qImg.src = src;
};

function renderBuyerWaiting(data) {
  const sheet = document.getElementById("sheetContent");
  if (data.method === "QRIS") {
    const dynQris = buildDynamicQRIS(SAVED_QRIS_RAW, data.total);
    sheet.innerHTML = `<div class="sheet-sticky-head"><div class="sheet-head" style="margin-bottom:0;"><h2 style="font-size:16px;">Pembayaran QRIS</h2><button class="close-btn" onclick="closeModal()">✕</button></div></div><div class="sheet-scroll-body">
      <div class="qris-box"><div style="font-size:11.5px;font-weight:700;color:var(--espresso);">DOUBLE S COFFEE</div>
      <div style="font-size:11.5px;color:var(--muted);margin-top:2px;">A/N ${data.customerName} • ${data.table} (${data.orderId})</div>
      <div class="qris-amount">${rp(data.total)}</div>
      <div id="qrcode" style="display:flex;justify-content:center;margin:12px 0;"></div>
      <div style="font-size:11px;color:var(--muted);line-height:1.45;margin-bottom:10px;">${dynQris ? "Scan QRIS di atas — nominal <strong>" + rp(data.total) + "</strong> otomatis terisi. Tunjukkan bukti bayar ke kasir untuk konfirmasi." : "QRIS resmi belum diunggah oleh admin di pengaturan kasir."}</div>
      ${dynQris ? `<button class="btn-primary" style="background:var(--roast);padding:10px;font-size:12px;margin-top:0;" onclick="downloadQrisPNG('${data.orderId}', ${data.total})">⬇ Download Gambar QRIS</button>` : ""}
      </div>${isAdmUrl() ? `<button class="btn-primary" style="background:var(--surface);color:var(--espresso);border:1.5px solid var(--espresso);margin-top:8px;" onclick="jumpToAdminFromCart()">Kembali ke Panel Kasir</button>` : ""}</div>`;
    if (dynQris) new QRCode(document.getElementById("qrcode"), { text: dynQris, width: 205, height: 205, correctLevel: QRCode.CorrectLevel.L });
  } else {
    sheet.innerHTML = `<div class="sheet-sticky-head"><div class="sheet-head" style="margin-bottom:0;"><h2 style="font-size:16px;">Instruksi Bayar Tunai</h2><button class="close-btn" onclick="closeModal()">✕</button></div></div><div class="sheet-scroll-body">
      <div class="qris-box" style="margin-bottom:10px;">
        <div style="font-size:11.5px;color:var(--muted);">Kode Pesanan Anda (${data.table})</div>
        <div class="qris-amount" style="margin:4px 0;">${data.orderId}</div>
        <div style="font-size:14px;font-weight:700;color:var(--espresso);">Total Bayar: ${rp(data.total)}</div>
      </div>
      <div class="verify-box" style="font-size:12px;line-height:1.5;">
        <strong style="display:block;margin-bottom:6px;color:var(--roast);">Langkah Pembayaran di Kasir:</strong>
        <div>1. Silakan menuju ke <strong>Meja Kasir</strong>.</div>
        <div>2. Sebutkan nama <strong>${data.customerName}</strong> atau tunjukkan kode <strong>${data.orderId}</strong> di atas.</div>
        <div>3. Lakukan pembayaran tunai sejumlah <strong>${rp(data.total)}</strong>.</div>
        <div style="margin-top:8px;font-size:11px;color:var(--muted);">Layar ini akan otomatis berubah menjadi Struk Lunas & Pelacak Pesanan begitu kasir mengonfirmasi pembayaran.</div>
      </div>${isAdmUrl() ? `<button class="btn-primary" style="background:var(--surface);color:var(--espresso);border:1.5px solid var(--espresso);margin-top:8px;" onclick="jumpToAdminFromCart()">Kembali ke Panel Kasir</button>` : ""}</div>`;
  }
  showSheetModal(false);
}

window.downloadReceiptPNG = (orderId) => {
  const d = allOrdersCache.find(x => x.orderId === orderId);
  if (!d) return showToast("Data struk tidak ditemukan");
  const items = d.items || [];
  const W = 1080, H = Math.max(1920, 1280 + items.length * 115);
  const c = document.createElement("canvas");
  c.width = W; c.height = H;
  const ctx = c.getContext("2d");

  // Background krem hangat full layar HP
  ctx.fillStyle = "#F7F4EF"; ctx.fillRect(0, 0, W, H);

  // Header Banner Espresso ala Bukti Transaksi Bank
  ctx.fillStyle = "#2B1B12"; ctx.fillRect(0, 0, W, 330);
  ctx.fillStyle = "#F7F4EF"; ctx.textAlign = "center";
  ctx.font = "bold 46px Georgia, serif"; ctx.fillText("DOUBLE'S COFFEE", W / 2, 125);
  ctx.font = "24px sans-serif"; ctx.fillStyle = "rgba(247,244,239,0.75)";
  ctx.fillText("BUKTI TRANSAKSI PEMBAYARAN", W / 2, 172);

  // Kartu Putih Utama Melayang
  const cardTop = 230, cardH = H - 300;
  ctx.fillStyle = "#FFFFFF";
  ctx.beginPath(); ctx.roundRect(54, cardTop, W - 108, cardH, 36); ctx.fill();
  ctx.strokeStyle = "#E4DCD3"; ctx.lineWidth = 3; ctx.stroke();

  // Lingkaran Centang Sukses
  ctx.fillStyle = "#E8F5E9";
  ctx.beginPath(); ctx.arc(W / 2, cardTop + 95, 52, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#2E7D32"; ctx.font = "bold 52px sans-serif";
  ctx.fillText("✓", W / 2, cardTop + 114);

  ctx.fillStyle = "#2E7D32"; ctx.font = "bold 32px sans-serif";
  ctx.fillText("TRANSAKSI BERHASIL", W / 2, cardTop + 188);
  ctx.fillStyle = "#2B1B12"; ctx.font = "bold 62px sans-serif";
  ctx.fillText(rp(d.total), W / 2, cardTop + 266);
  ctx.fillStyle = "#7D6B61"; ctx.font = "24px sans-serif";
  ctx.fillText(fmtWIB(d.createdAt, true), W / 2, cardTop + 312);

  // Garis pemisah
  ctx.strokeStyle = "#EFEAE4"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(100, cardTop + 355); ctx.lineTo(W - 100, cardTop + 355); ctx.stroke();

  // Tabel Detail Transaksi ala Bank
  const qStr = d.queueNo ? `#${String(d.queueNo).padStart(2, "0")}` : "-";
  const metaRows = [
    ["Nama Kasir", d.cashierName || "-"],
    ["No. Referensi", d.orderId],
    ["Nomor Antrean", qStr],
    ["Nama Pemesan", d.customerName || "Pelanggan"],
    ["Nomor Meja", d.table || "-"],
    ["Metode Bayar", d.method === "QRIS" ? "QRIS Otomatis (Lunas)" : "Cash / Tunai (Lunas)"]
  ];
  let y = cardTop + 415;
  metaRows.forEach(([k, v]) => {
    ctx.textAlign = "left"; ctx.fillStyle = "#7D6B61"; ctx.font = "26px sans-serif";
    ctx.fillText(k, 100, y);
    ctx.textAlign = "right"; ctx.fillStyle = "#2B1B12"; ctx.font = "bold 26px sans-serif";
    ctx.fillText(String(v), W - 100, y);
    y += 58;
  });

  // Garis putus-putus
  y += 12;
  ctx.setLineDash([12, 10]); ctx.strokeStyle = "#D4C9BE";
  ctx.beginPath(); ctx.moveTo(100, y); ctx.lineTo(W - 100, y); ctx.stroke();
  ctx.setLineDash([]);
  y += 54;

  ctx.textAlign = "left"; ctx.fillStyle = "#8C583A"; ctx.font = "bold 24px sans-serif";
  ctx.fillText("RINCIAN PESANAN", 100, y);
  y += 52;

  items.forEach(it => {
    const label = `${it.qty}x ${it.name}`;
    ctx.textAlign = "right"; ctx.fillStyle = "#2B1B12"; ctx.font = "bold 27px sans-serif";
    ctx.fillText(rp(it.price * it.qty), W - 100, y);
    ctx.textAlign = "left";
    if (label.length > 30) {
      const cut = label.lastIndexOf(" ", 30) > 10 ? label.lastIndexOf(" ", 30) : 30;
      ctx.fillText(label.slice(0, cut), 100, y);
      y += 38;
      ctx.fillStyle = "#7D6B61"; ctx.font = "24px sans-serif";
      ctx.fillText(label.slice(cut).trim(), 100, y);
      y += 56;
    } else {
      ctx.fillText(label, 100, y);
      y += 62;
    }
  });

  // Kotak Total Akhir di bagian bawah kartu
  const footY = cardTop + cardH - 230;
  ctx.fillStyle = "#F7F4EF";
  ctx.beginPath(); ctx.roundRect(96, footY - 48, W - 192, 86, 20); ctx.fill();
  ctx.fillStyle = "#2B1B12"; ctx.font = "bold 30px sans-serif";
  ctx.textAlign = "left"; ctx.fillText("Total Pembayaran", 124, footY + 6);
  ctx.textAlign = "right"; ctx.fillText(rp(d.total), W - 124, footY + 6);
  if (d.method === "TUNAI" && Number(d.cashPaid || 0) > 0) {
    ctx.font = "22px sans-serif"; ctx.fillStyle = "#7D6B61";
    ctx.textAlign = "left"; ctx.fillText("Tunai: " + rp(d.cashPaid), 124, footY - 64);
    ctx.textAlign = "right"; ctx.fillStyle = "#2E7D32"; ctx.font = "bold 22px sans-serif";
    ctx.fillText("Kembalian: " + rp(d.cashChange || 0), W - 124, footY - 64);
  }

  ctx.textAlign = "center"; ctx.fillStyle = "#7D6B61"; ctx.font = "23px sans-serif";
  ctx.fillText("Simpan bukti transaksi ini sebagai referensi pesanan Anda.", W / 2, H - 210);
  ctx.font = "22px sans-serif";
  ctx.fillText("Kritik & Saran", W / 2, H - 175);
  ctx.font = "bold 28px sans-serif";
  ctx.fillStyle = "#2B1B12";
  ctx.fillText("0813 9250 7860", W / 2, H - 140);
  ctx.font = "16px sans-serif"; ctx.fillStyle = "#9E8E82";
  ctx.fillText("-Created by G & Designed by M.A.Y-", W / 2, H - 105);

  const a = document.createElement("a");
  a.href = c.toDataURL("image/png");
  a.download = `Bukti-Transaksi-${d.orderId}.png`;
  a.click();
  showToast("Bukti transaksi full layar HD didownload!");
};


function buildThermalReceipt(d) {
  const c = document.createElement("canvas");
  const W = 384;
  c.width = W;
  c.height = 3000;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, W, c.height);
  let y = 0;

  function font(size, bold = false) {
    ctx.font = (bold ? "bold " : "") + size + "px Arial";
  }

  function center(t, size, bold = false) {
    font(size, bold);
    ctx.fillStyle = "#000";
    ctx.textAlign = "center";
    ctx.fillText(String(t), W / 2, y + size);
    y += size + 7;
  }

  function line() {
    y += 7;
    ctx.fillStyle = "#000";
    ctx.fillRect(12, y, W - 24, 2);
    y += 12;
  }

  function wrap(t, max) {
    const out = [];
    let row = "";
    for (const word of String(t).split(/\s+/)) {
      const next = row ? row + " " + word : word;
      if (ctx.measureText(next).width <= max) {
        row = next;
      } else {
        if (row) out.push(row);
        row = "";
        for (const ch of word) {
          if (row && ctx.measureText(row + ch).width > max) {
            out.push(row);
            row = "";
          }
          row += ch;
        }
      }
    }
    if (row) out.push(row);
    return out.length ? out : [""];
  }

  function pair(left, right, bold = false) {
    font(24, bold);
    ctx.fillStyle = "#000";
    const r = String(right);
    const rw = Math.min(ctx.measureText(r).width, 170);
    const leftLines = wrap(left, W - 32 - rw - 10);
    const rightLines = wrap(r, 170);
    const count = Math.max(leftLines.length, rightLines.length);
    for (let i = 0; i < count; i++) {
      ctx.textAlign = "left";
      ctx.fillText(leftLines[i] || "", 12, y + 24);
      ctx.textAlign = "right";
      ctx.fillText(rightLines[i] || "", W - 12, y + 24);
      y += 32;
    }
  }

  function paragraph(t, size = 23, bold = false) {
    font(size, bold);
    for (const row of wrap(t, W - 24)) center(row, size, bold);
  }

  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, W, 82);
  ctx.fillStyle = "#000";
  ctx.textAlign = "center";
  font(36, true);
  ctx.fillText("DOUBLE'S COFFEE", W / 2, 42);
  font(21);
  ctx.fillText("BUKTI TRANSAKSI PEMBAYARAN", W / 2, 74);
  y = 104;

  center("TRANSAKSI BERHASIL", 26, true);
  center(rp(d.total), 42, true);
  center(fmtWIB(d.createdAt, true), 21);
  line();

  pair("Nama Kasir", d.cashierName || "-");
  pair("No. Referensi", d.orderId);
  pair("Nomor Antrean", d.queueNo
    ? "#" + String(d.queueNo).padStart(2, "0") : "-");
  pair("Nama Pemesan", d.customerName || "Pelanggan");
  pair("Nomor Meja", d.table || "-");
  pair("Metode Bayar", (d.method || "-") + " (LUNAS)");
  line();

  font(26, true);
  ctx.textAlign = "left";
  ctx.fillText("RINCIAN PESANAN", 12, y + 26);
  y += 38;

  for (const i of (d.items || [])) {
    pair(i.qty + "x " + i.name, rp(i.price * i.qty));
  }

  line();
  pair("Total Bayar", rp(d.total), true);

  if (d.method === "TUNAI" && Number(d.cashPaid || 0) > 0) {
    pair("Tunai Diterima", rp(d.cashPaid));
    pair("Kembalian", rp(d.cashChange || 0));
  }

  line();
  paragraph("Terima kasih telah memesan di Double's Coffee");
  y += 6;
  center("Kritik & Saran", 22);
  center("0813 9250 7860", 26, true);
  y += 4;
  paragraph("-Created by G & Designed by M.A.Y-", 18);

  const h = Math.min(c.height, y + 48);
  const pixels = ctx.getImageData(0, 0, W, h).data;
  const bytes = W / 8;
  const out = new Uint8Array(8 + bytes * h);
  out.set([0x1D, 0x76, 0x30, 0,
    bytes & 255, bytes >> 8, h & 255, h >> 8]);

  for (let yy = 0; yy < h; yy++) {
    for (let x = 0; x < W; x++) {
      const k = (yy * W + x) * 4;
      if (pixels[k] < 128) {
        out[8 + yy * bytes + (x >> 3)] |= 0x80 >> (x & 7);
      }
    }
  }
  return out;
}

function buildThermalKitchenReceipt(d) {
  const c = document.createElement("canvas");
  const W = 384;
  c.width = W;
  const items = Array.isArray(d.items) ? d.items : [];
  const textLength = items.reduce(
    (sum, i) => sum + String(i.qty + "x " + i.name).length,
    0
  ) + String(d.customerName || "").length
    + String(d.note || "").length
    + String(d.table || "").length;

  c.height = Math.max(
    3000,
    1000 + items.length * 80 + textLength * 40
  );
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, W, c.height);
  let y = 0;

  function font(size, bold = false) {
    ctx.font = (bold ? "bold " : "") + size + "px Arial";
  }

  function center(t, size, bold = false) {
    font(size, bold);
    ctx.fillStyle = "#000";
    ctx.textAlign = "center";
    ctx.fillText(String(t), W / 2, y + size);
    y += size + 7;
  }

  function line() {
    y += 7;
    ctx.fillStyle = "#000";
    ctx.fillRect(12, y, W - 24, 2);
    y += 12;
  }

  function wrap(t, max) {
    const out = [];
    let row = "";
    for (const word of String(t).split(/\s+/)) {
      const next = row ? row + " " + word : word;
      if (ctx.measureText(next).width <= max) {
        row = next;
      } else {
        if (row) out.push(row);
        row = "";
        for (const ch of word) {
          if (row && ctx.measureText(row + ch).width > max) {
            out.push(row);
            row = "";
          }
          row += ch;
        }
      }
    }
    if (row) out.push(row);
    return out.length ? out : [""];
  }

  function pair(left, right, bold = false) {
    font(24, bold);
    ctx.fillStyle = "#000";
    const r = String(right);
    const rw = Math.min(ctx.measureText(r).width, 170);
    const leftLines = wrap(left, W - 32 - rw - 10);
    const rightLines = wrap(r, 170);
    const count = Math.max(leftLines.length, rightLines.length);
    for (let i = 0; i < count; i++) {
      ctx.textAlign = "left";
      ctx.fillText(leftLines[i] || "", 12, y + 24);
      ctx.textAlign = "right";
      ctx.fillText(rightLines[i] || "", W - 12, y + 24);
      y += 32;
    }
  }

  function paragraph(t, size = 23, bold = false) {
    font(size, bold);
    for (const row of wrap(t, W - 24)) center(row, size, bold);
  }

  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, W, 82);
  ctx.fillStyle = "#000";
  ctx.textAlign = "center";
  font(36, true);
  ctx.fillText("DOUBLE'S COFFEE", W / 2, 42);
  font(21);
  ctx.fillText("TIKET DAPUR", W / 2, 74);
  y = 104;


  center("NOMOR ANTREAN", 26, true);
  center(d.queueNo ? "#" + String(d.queueNo).padStart(2, "0") : "-", 48, true);
  line();

  paragraph("Nama: " + (d.customerName || "Pelanggan"), 26, true);
  paragraph("Meja: " + (d.table || "-"), 24);
  line();

  paragraph("PESANAN DAPUR", 26, true);
  y += 6;

  for (const i of (d.items || [])) {
    paragraph(i.qty + "x " + i.name, 28, true);
    y += 6;
  }

  if (d.note && String(d.note).trim() !== "-") {
    line();
    paragraph("Catatan: " + d.note, 23);
  }

  line();
  paragraph("-Created by G & Designed by M.A.Y-", 18);

  const h = Math.min(c.height, y + 48);
  const bytes = W / 8;
  const bandHeight = 48;
  const blocks = [];
  let total = 0;

  for (let top = 0; top < h; top += bandHeight) {
    const rows = Math.min(bandHeight, h - top);
    const pixels = ctx.getImageData(0, top, W, rows).data;
    const block = new Uint8Array(8 + bytes * rows);

    block.set([
      0x1D, 0x76, 0x30, 0,
      bytes & 255, bytes >> 8,
      rows & 255, rows >> 8
    ]);

    for (let yy = 0; yy < rows; yy++) {
      for (let x = 0; x < W; x++) {
        const k = (yy * W + x) * 4;
        if (pixels[k] < 128) {
          block[8 + yy * bytes + (x >> 3)] |=
            0x80 >> (x & 7);
        }
      }
    }

    blocks.push(block);
    total += block.length;
  }

  const out = new Uint8Array(total);
  let offset = 0;
  for (const block of blocks) {
    out.set(block, offset);
    offset += block.length;
  }

  return out;
}

window.printKitchenReceipt = async (orderId) => {
  const d = allOrdersCache.find(x => x.orderId === orderId);
  if (!d) return showToast("Data pesanan dapur tidak ditemukan");
  if (!window.DCPrinter) return showToast("Printer belum siap");

  try {
    await window.DCPrinter.printText(buildThermalKitchenReceipt(d));
    showToast("Struk dapur berhasil dikirim ke printer");
  } catch (error) {
    console.error("Printer dapur:", error);
    showToast("Cetak dapur gagal: " + (error.message || error));
  }
};


window.printReceiptClean = (orderId) => {
  const d = allOrdersCache.find(x => x.orderId === orderId)
    || (typeof allPaidEver !== "undefined" && Array.isArray(allPaidEver)
      ? allPaidEver.find(x => x.orderId === orderId) : null);
  if (!d) return showToast("Data struk tidak ditemukan");

  const qStr = d.queueNo ? `#${String(d.queueNo).padStart(2, "0")}` : "-";
  const itemsHtml = (d.items || []).map(i =>
    `<div style="display:flex;justify-content:space-between;gap:6px;padding:3px 0;font-size:11px;font-weight:700;color:#000;"><span>${i.qty}x ${i.name}</span><span style="white-space:nowrap;">${rp(i.price * i.qty)}</span></div>`
  ).join("");

  const cashRows = d.method === "TUNAI" && Number(d.cashPaid || 0) > 0
    ? `<div class="row"><span>Tunai Diterima</span><strong>${rp(d.cashPaid)}</strong></div><div class="row"><span>Kembalian</span><strong>${rp(d.cashChange || 0)}</strong></div>`
    : "";

  let sheet = document.getElementById("dcReceiptPrintSheet");
  if (!sheet) {
    sheet = document.createElement("div");
    sheet.id = "dcReceiptPrintSheet";
    document.body.appendChild(sheet);
  }

  sheet.innerHTML = `
    <div class="hdr"><h1>DOUBLE'S COFFEE</h1><p>BUKTI TRANSAKSI</p></div>
    <div class="ok">[✓] TRANSAKSI BERHASIL</div>
    <div class="amt">${rp(d.total)}</div>
    <div class="dt">${fmtWIB(d.createdAt, true)}</div>
    <div class="row"><span>No. Ref</span><strong>${d.orderId}</strong></div>
    <div class="row"><span>Antrean</span><strong>${qStr}</strong></div>
    <div class="row"><span>Pemesan</span><strong>${d.customerName || "Pelanggan"}</strong></div>
    <div class="row"><span>Meja</span><strong>${d.table || "-"}</strong></div>
    <div class="row"><span>Metode</span><strong>${d.method} (LUNAS)</strong></div>
    <div class="dash"></div>
    <div class="sec">RINCIAN PESANAN</div>
    ${itemsHtml}
    <div class="tot"><span>Total Bayar</span><span>${rp(d.total)}</span></div>
    ${cashRows}
    <div class="ft">Terima kasih telah memesan di Double's Coffee</div>
    <div style="text-align:center;margin-top:6px;font-size:10px;color:#000;">
      Kritik &amp; Saran
    </div>
    <div style="text-align:center;font-size:12px;font-weight:bold;color:#000;">
      0813 9250 7860
    </div>
    <div class="ft" style="font-size:7px;margin-top:3px;">-Created by G &amp; Designed by M.A.Y-</div>
  `;

  sheet.style.display = "none";

  const receiptLines = buildThermalReceipt(d);
  if (!window.DCPrinter) {
    return showToast("Sistem printer belum dimuat. Muat ulang halaman.");
  }

  window.DCPrinter.printText(receiptLines)
    .then(() => showToast("Perintah cetak struk berhasil dikirim"))
    .catch(error => {
      console.error("DC Printer:", error);
      showToast("Cetak gagal: " + (error.message || error));
    });
};

window.renderBuyerReceipt = (data, isKasir = false) => {
  const st = data.status || "LUNAS";
  const stepIdx = st === "PENDING" ? 0 : ((st === "LUNAS" || st === "DIPROSES") ? 1 : (st === "DIANTAR" ? 2 : 3));
  const desc = st === "LUNAS" ? "Barista sedang meracik pesanan Anda (±5-10 mnt)"
    : st === "DIANTAR" ? "Pesanan sedang diantar ke meja Anda!"
    : "Pesanan telah diantar ke meja Anda • Selesai";
  const cls = (i) => i < stepIdx ? "done" : (i === stepIdx ? "active" : "");

  const myQ = data.queueNo ? String(data.queueNo).padStart(2, "0") : "-";
  const curQ = getCurrentServingQueue();
  const diffQ = (myQ !== "-" && curQ) ? Math.max(0, Number(myQ) - Number(curQ)) : 0;
  const qBanner = (st === "LUNAS" || st === "DIPROSES") ? `
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;background:var(--bg);padding:8px 10px;border-radius:12px;margin:8px 0 4px;border:1px solid var(--line);">
      <div style="text-align:center;">
        <div style="font-size:9.5px;color:var(--muted);text-transform:uppercase;">Antrean Anda</div>
        <strong style="font-size:17px;color:var(--espresso);font-variant-numeric:tabular-nums;">#${myQ}</strong>
      </div>
      <div style="text-align:center;border-left:1px solid var(--line);">
        <div style="font-size:9.5px;color:var(--muted);text-transform:uppercase;">Sedang Diproses</div>
        <strong style="font-size:17px;color:#2E7D32;font-variant-numeric:tabular-nums;">${curQ ? "#" + curQ : "-"}</strong>
      </div>
    </div>
    ${st === "LUNAS" && diffQ > 0 ? `<div style="font-size:10.5px;color:var(--roast);text-align:center;font-weight:600;margin-bottom:4px;">Ada ${diffQ} antrean lagi sebelum giliran Anda</div>` : ""}` : "";

  const trackerTop = `<div class="tracker-card" style="margin-bottom:10px;">
    <div style="display:flex;justify-content:space-between;align-items:center;">
      <span style="font-size:11px;font-weight:700;color:var(--roast);text-transform:uppercase;letter-spacing:0.6px;">Status Pesanan</span>
      ${myQ !== "-" ? `<span style="font-size:11px;font-weight:700;background:var(--espresso);color:var(--bg);padding:2px 8px;border-radius:6px;">Antrean #${myQ}</span>` : ""}
    </div>
    ${qBanner}
    <div class="tracker-steps">
      <div class="t-step ${cls(0)}"><div class="t-dot">1</div>Terkirim</div>
      <div class="t-step ${cls(1)}"><div class="t-dot">2</div>Diproses</div>
      <div class="t-step ${cls(2)}"><div class="t-dot">3</div>Diantar</div>
      <div class="t-step ${cls(3)}"><div class="t-dot">4</div>Selesai</div>
    </div>
    <div style="font-size:11.5px;font-weight:700;color:var(--espresso);text-align:center;">${desc}</div>
  </div>`;

  const lines = (data.items || []).map(i => `<div class="order-row"><span>${i.qty}x ${i.name}</span><span>${rp(i.price * i.qty)}</span></div>`).join("");
  document.getElementById("sheetContent").innerHTML = `<div class="sheet-sticky-head"><div class="sheet-head" style="margin-bottom:0;"><h2 style="font-size:16px;">Lacak & Struk Digital</h2><button class="close-btn" onclick="closeModal()">✕</button></div></div><div class="sheet-scroll-body">
    ${trackerTop}
    <div class="receipt-box" id="printArea"><img src="logo1.jpg" style="width:44px;height:44px;border-radius:50%;object-fit:cover;margin:0 auto 6px;display:block;" />
    <strong style="font-family:'Playfair Display',serif;font-size:16px;">DOUBLE'S COFFEE</strong>
    <div style="font-size:11px;font-weight:700;margin-top:5px;color:var(--roast);">Kasir: ${dcEscapeHtml(data.cashierName || "-")}</div>
    <div style="font-size:11px;color:var(--muted);">${data.orderId} • Antrean #${myQ} • ${data.customerName || "Pelanggan"} (${data.table})<div style="font-size:10px;margin-top:2px;">${fmtWIB(data.createdAt, true)}</div></div>
    <div class="badge-lunas">LUNAS (${data.method})</div><div style="text-align:left;margin-top:10px;">${lines}</div>
    <div class="order-row" style="font-size:14px;margin-top:6px;${data.method !== 'TUNAI' ? 'border:none;' : ''}"><strong>Total Bayar</strong><strong>${rp(data.total)}</strong></div>${data.method === "TUNAI" && Number(data.cashPaid || 0) > 0 ? `<div class="order-row" style="font-size:12px;"><span>Tunai Diterima</span><strong>${rp(data.cashPaid)}</strong></div><div class="order-row" style="border:none;font-size:12px;"><span>Kembalian</span><strong style="color:#2E7D32;">${rp(data.cashChange || 0)}</strong></div>` : ""}
    <div style="font-size:10px;color:var(--muted);margin-top:10px;">Terima kasih telah memesan di Double's Coffee</div>
    <div style="text-align:center;margin-top:8px;font-size:11px;color:var(--muted);">Kritik &amp; Saran</div>
    <div style="text-align:center;font-size:14px;font-weight:700;color:var(--espresso);margin-top:2px;">0813 9250 7860</div><div style="font-size:8.5px;color:var(--muted);margin-top:2px;opacity:0.85;">-Created by G &amp; Designed by M.A.Y-</div></div>
    <div style="display:flex;gap:8px;margin-top:10px;">
      ${isKasir
        ? `<button class="btn-primary" style="background:var(--surface);color:var(--espresso);border:1.5px solid var(--espresso);margin-top:0;font-size:12px;" onclick="printReceiptClean('${data.orderId}')">Cetak Struk</button>`
        : `<button class="btn-primary" style="background:var(--surface);color:var(--espresso);border:1.5px solid var(--espresso);margin-top:0;font-size:12px;" onclick="downloadReceiptPNG('${data.orderId}')">Download Struk</button>`}
      ${isAdmUrl() ? `<button class="btn-primary" style="background:var(--espresso);color:var(--bg);margin-top:0;font-size:12px;" onclick="jumpToAdminFromCart()">Dashboard Kasir</button>` : ""}
      <button class="btn-primary" style="background:var(--roast);margin-top:0;font-size:12px;" onclick="closeModal()">Kembali</button>
    </div></div>`;
  showSheetModal(false);
};


let SAVED_QRIS_RAW = "";
function crc16Qris(str) {
  let crc = 0xFFFF;
  for (let i = 0; i < str.length; i++) {
    crc ^= str.charCodeAt(i) << 8;
    for (let j = 0; j < 8; j++) {
      crc = (crc & 0x8000) ? ((crc << 1) ^ 0x1021) : (crc << 1);
      crc &= 0xFFFF;
    }
  }
  return crc.toString(16).toUpperCase().padStart(4, "0");
}
function buildDynamicQRIS(raw, amount) {
  if (!raw || !raw.startsWith("000201")) return "";
  let s = raw.trim();
  if (s.includes("6304")) s = s.slice(0, s.indexOf("6304"));
  s = s.replace("010211", "010212");
  const amtStr = String(Math.round(Number(amount || 0)));
  const tag54 = "54" + String(amtStr.length).padStart(2, "0") + amtStr;
  if (s.includes("5802ID")) {
    s = s.replace("5802ID", tag54 + "5802ID");
  } else {
    s += tag54;
  }
  s += "6304";
  return s + crc16Qris(s);
}
window.renderQrisSettingsBox = () => {
  const st = document.getElementById("qrisStatusBadge");
  const pv = document.getElementById("qrisPreviewBox");
  if (!st || !pv) return;
  if (SAVED_QRIS_RAW) {
    st.innerHTML = "✅ QRIS Resmi Double's Coffee Aktif (Nominal Otomatis)";
    st.style.color = "#2E7D32";
    pv.innerHTML = "";
    new QRCode(pv, { text: SAVED_QRIS_RAW, width: 160, height: 160, correctLevel: QRCode.CorrectLevel.L });
  } else {
    st.innerHTML = "⚠️ Belum ada foto QRIS diunggah. Silakan pilih foto QRIS owner di atas.";
    st.style.color = "#C62828";
    pv.innerHTML = "<span style='font-size:11px;color:var(--muted);'>Pratinjau QRIS akan tampil di sini</span>";
  }
};
window.handleUploadQrisImage = (inp) => {
  const file = inp.files && inp.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    const img = new Image();
    img.onload = async () => {
      const scanCanvas = async (sx, sy, sw, sh) => {
        const c = document.createElement("canvas");
        const sc = Math.min(1, 900 / Math.max(sw, sh));
        c.width = Math.round(sw * sc); c.height = Math.round(sh * sc);
        const ctx = c.getContext("2d");
        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, c.width, c.height);
        if ("BarcodeDetector" in window) {
          try {
            const res = await new BarcodeDetector({ formats: ["qr_code"] }).detect(c);
            if (res && res.length && res[0].rawValue) return res[0].rawValue;
          } catch (err) {}
        }
        if (window.jsQR) {
          const d = ctx.getImageData(0, 0, c.width, c.height);
          const q = jsQR(d.data, d.width, d.height);
          if (q && q.data) return q.data;
        }
        return "";
      };
      let qrText = await scanCanvas(0, 0, img.width, img.height);
      if (!qrText) qrText = await scanCanvas(img.width * 0.12, img.height * 0.2, img.width * 0.76, img.height * 0.6);
      if (!qrText || !qrText.startsWith("000201")) {
        showToast("QR tidak terbaca! Coba potong bagian kotak QR-nya lalu unggah ulang.");
        return;
      }
      await set(ref(db, "settings/qrisPayload"), qrText);
      SAVED_QRIS_RAW = qrText;
      renderQrisSettingsBox();
      showToast("QRIS Resmi Double's Coffee berhasil disimpan!");
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
};
onValue(ref(db, "settings/qrisPayload"), (snap) => {
  if (snap.val()) SAVED_QRIS_RAW = String(snap.val());
  renderQrisSettingsBox();
});

let CURRENT_PIN = "1234";
onValue(ref(db, "settings/adminPin"), (snap) => { if (snap.val()) CURRENT_PIN = String(snap.val()); });

window.showToast = (msg) => {
  const t = document.getElementById("ssToast");
  document.getElementById("ssToastMsg").textContent = msg;
  t.classList.add("show");
  clearTimeout(window._tTimer);
  window._tTimer = setTimeout(() => t.classList.remove("show"), 2600);
};


window.openFullscreenSettings = () => {
  const adm = document.getElementById("adminFloat");
  if (!adm) return;
  adm.classList.add("open");
  gearState = "home";
  const mainV = document.getElementById("kasirMainView");
  const gearV = document.getElementById("kasirGearView");
  if (mainV) mainV.style.display = "none";
  if (gearV) {
    gearV.style.display = "block";
    }
  const homeG = document.getElementById("gearHomeGrid");
  if (homeG) homeG.style.display = "grid";
  document.querySelectorAll(".gear-sub").forEach(s => s.style.display = "none");
  const titleEl = document.getElementById("admHeaderTitle");
  if (titleEl) titleEl.textContent = "Pengaturan";
  const gBtn = document.getElementById("gearToggleBtn");
  if (gBtn) gBtn.style.display = "none";
};

window.isAdmUrl = () => true;
window.returnToCartModal = false;
window.jumpToAdminFromCart = () => {
  window.returnToCartModal = true;
  closeModal();
  openAdminFloat();
};
window.closeFloat = (id) => {
  if (id === "adminFloat" && typeof gearState !== "undefined" && gearState !== "closed") {
    gearState = "closed";
    document.querySelectorAll(".gear-sub").forEach(s => s.style.display = "none");
    document.getElementById("gearHomeGrid").style.display = "grid";
    document.getElementById("kasirGearView").style.display = "none";
    document.getElementById("kasirMainView").style.display = "flex";
    document.getElementById("admHeaderTitle").textContent = "Dashboard Kasir";
    document.getElementById("gearToggleBtn").innerHTML = svgGear;
    const firstTab = document.querySelector(".adm-tab-btn");
    if (firstTab && typeof switchAdmTab === "function") switchAdmTab("masuk", firstTab);
    return;
  }
  document.getElementById(id).classList.remove("open");
  if (isAdmUrl()) document.getElementById("reopenAdminBtn").style.display = "block";
  if (id === "adminFloat" && window.returnToCartModal) {
    window.returnToCartModal = false;
    const ids = getMyOrderIds();
    const latest = ids.length ? allOrdersCache.find(o => o.orderId === ids[0]) : null;
    if (latest && latest.status !== "PENDING") renderBuyerReceipt(latest);
    else if (latest && latest.status === "PENDING") renderBuyerWaiting(latest);
    else openCheckout();
  }
};

const svgGear = `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l-.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`;
const svgBack = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`;

let gearState = "closed", activeAdmTab = "masuk";
window.toggleGearPage = () => {
  if (gearState === "sub") {
    gearState = "home";
    document.querySelectorAll(".gear-sub").forEach(s => s.style.display = "none");
    document.getElementById("gearHomeGrid").style.display = "grid";
    document.getElementById("admHeaderTitle").textContent = "Pengaturan";
    return;
  }
  gearState = (gearState === "closed") ? "home" : "closed";
  const open = gearState !== "closed";
  document.getElementById("kasirMainView").style.display = open ? "none" : "flex";
  document.getElementById("kasirGearView").style.display = open ? "block" : "none";
  document.getElementById("gearHomeGrid").style.display = "grid";
  document.querySelectorAll(".gear-sub").forEach(s => s.style.display = "none");
  document.getElementById("admHeaderTitle").textContent = open ? "Pengaturan" : "Dashboard Kasir";
  document.getElementById("gearToggleBtn").innerHTML = open ? svgBack : svgGear;
};

const MAY_KB = [
  {
    keys: ["cara pesan", "pesan", "order", "beli", "caranya", "mulai pesan", "checkout"],
    q: "Bagaimana cara memesan menu di Double's Coffee?",
    a: "1. Pilih kategori di bagian atas (All, Coffee, Non-Coffee, Food, Angkringan, dll.) atau ketik nama menu di kolom pencarian.\n2. Ketuk tombol (+) pada menu: jika menu memiliki pilihan varian (Ice/Hot & Gula), pilih variannya lalu ketuk + Tambah Varian Ini → Masukkan ke Keranjang. Jika tanpa varian, menu langsung masuk keranjang.\n3. Buka ikon Keranjang di kanan atas, isi Nama Pemesan dan Nomor Meja, lalu pilih QRIS atau Cash / Tunai dan ketuk Kirim Pesanan.\n4. Nomor antrean otomatis muncul dan pesanan segera diantar ke meja Anda!"
  },
  {
    keys: ["pembuat", "buat", "bangun", "developer", "pencipta", "g studio", "siapa", "kreator"],
    q: "Siapa pembuat dan pembangun website Double's Coffee?",
    a: "Sistem aplikasi web pemesanan dan kasir terpadu Double's Coffee ini dirancang dan dibangun oleh G (G Studio) bersama desainer M.A.Y untuk menghadirkan pengalaman pemesanan modern yang cepat, ringan, dan akurat."
  },
  {
    keys: ["desainer", "design", "desain", "tampilan", "ui", "ux", "may", "m.a.y"],
    q: "Siapa desainer tampilan (UI/UX) website ini?",
    a: "Seluruh antarmuka visual, tata letak kartu menu, sistem kasir, serta pengalaman pengguna (UI/UX) dirancang oleh M.A.Y berkolaborasi dengan developer G (G Studio)."
  },
  {
    keys: ["dibuat dengan", "teknologi", "bahasa", "pakai apa", "pake apa", "framework", "database", "firebase", "html", "javascript"],
    q: "Website Double's Coffee ini dibuat menggunakan teknologi apa?",
    a: "Website ini dibangun menggunakan HTML5, CSS3 Modern, JavaScript (ES6+), dan Firebase Realtime Database—sehingga seluruh pesanan, stok menu, promo, pembukuan, dan antrean kasir tersinkronisasi secara real-time di semua perangkat."
  },
  {
    keys: ["kategori", "salad", "tab atas", "tambah kategori", "hapus kategori", "jenis menu"],
    q: "Bagaimana cara menambah atau menghapus kategori menu baru (misal: Salad)?",
    a: "1. Buka Pengaturan (⚙️) → Kelola Menu & Foto.\n2. Pada kotak Tambah Kategori Menu Baru, ketik nama kategori (misal: Salad) lalu ketuk + Kategori.\n3. Kategori baru otomatis muncul di bar tab atas Dashboard Produk serta di pilihan dropdown KATEGORI.\n4. Untuk menghapus kategori tambahan, cukup ketuk ikon (✕) pada chip kategori tersebut."
  },
  {
    keys: ["foto", "gambar", "upload", "galeri", "hapus foto", "edit menu", "tambah menu", "harga"],
    q: "Bagaimana cara menambah menu baru, mengganti foto, atau menghapus foto?",
    a: "Buka Pengaturan (⚙️) → Kelola Menu & Foto. Isi Nama Menu, Harga, dan Kategori, lalu pilih foto dari galeri HP (atau ketuk Hapus Foto untuk kembali ke ikon bawaan). Produk baru otomatis tampil di urutan paling atas daftar edit."
  },
  {
    keys: ["varian", "ice", "hot", "gula", "langsung masuk", "centang"],
    q: "Bagaimana cara mengatur menu agar langsung masuk keranjang saat klik (+)?",
    a: "Di Pengaturan (⚙️) → Kelola Menu & Foto, hilangkan centang pada 'Aktifkan pilihan varian (Ice/Hot & Gula)' lalu Simpan Menu. Saat pembeli mengetuk (+), menu langsung masuk ke keranjang (+1) tanpa pop-up pilihan."
  },
  {
    keys: ["qris", "scan", "barcode", "bayar qris", "nominal otomatis"],
    q: "Bagaimana cara kerja pembayaran QRIS di sistem ini?",
    a: "1. Pembeli memilih metode QRIS di keranjang, lalu sistem otomatis membuatkan kode QRIS sesuai total nominal belanja.\n2. Setelah pembeli memindai & membayar, kasir mengecek mutasi masuk lalu membuka Dashboard Kasir tab Masuk dan mengetuk Terima / Lunas."
  },
  {
    keys: ["tunai", "cash", "kembalian", "uang pas"],
    q: "Bagaimana cara menerima pembayaran Cash / Tunai?",
    a: "Di keranjang, pilih Cash / Tunai lalu masukkan nominal uang yang dibayarkan (atau pilih tombol cepat 20rb/50rb/100rb) agar kembalian terhitung otomatis. Setelah pesanan masuk di tab Masuk kasir, ketuk Terima Tunai untuk meneruskan ke Antrean."
  },
  {
    keys: ["antrean", "urutan", "proses", "barista", "selesai", "kasir", "status"],
    q: "Bagaimana urutan status pesanan di Dashboard Kasir?",
    a: "Pesanan berjalan melalui 4 tahap berurutan: Masuk (verifikasi pembayaran) → Antrean (menunggu giliran) → Diproses (sedang diracik barista & cetak struk) → Selesai (pesanan telah diantar ke meja)."
  },
  {
    keys: ["promo", "diskon", "coret", "voucher", "minimal belanja", "banner"],
    q: "Bagaimana cara memasang harga coret, diskon minimal belanja, & kode voucher?",
    a: "Buka Pengaturan (⚙️) → Diskon & Promo. Anda bisa mengatur harga coret per produk, diskon otomatis minimum belanja (%), maupun kode voucher. Saat promo minimum belanja atau voucher aktif, keterangannya otomatis muncul di dalam Keranjang pembeli!"
  },
  {
    keys: ["pembukuan", "tanggal", "jam", "riwayat", "cek struk", "omzet", "laporan"],
    q: "Bagaimana cara mengecek pembukuan, filter tanggal/jam, & cek struk lama?",
    a: "Buka Pengaturan (⚙️) → Pembukuan Lengkap. Anda bisa memfilter laporan berdasarkan Hari Ini, 7 Hari, Bulan Ini, Semua, atau ketuk 📅 Tanggal untuk memilih tanggal & rentang jam tertentu. Di bagian bawah tersedia Riwayat Transaksi dengan tombol 🧾 Cek Struk untuk membuka atau mencetak ulang struk kapan saja."
  },
  {
    keys: ["excel", "csv", "download", "unduh", "struk", "cetak", "58mm", "tutup kasir"],
    q: "Bagaimana cara mengunduh laporan Excel (.CSV) dan mencetak struk 58mm?",
    a: "Di menu Pembukuan Lengkap, ketuk 📥 Excel (.CSV) lalu konfirmasi Download untuk mengunduh file Excel 4 bagian rapi lengkap dengan format Rp dan Grand Total. Untuk printer thermal kasir, ketuk 🖨️ Struk 58mm lalu Cetak 58mm."
  },
  {
    keys: ["best", "seller", "terlaris", "juara", "peringkat"],
    q: "Bagaimana cara kerja badge ★ BEST SELLER & urutan menu terlaris?",
    a: "Produk di Dashboard Produk otomatis diurutkan dari jumlah terjual terbanyak. Sistem juga menyematkan badge ★ BEST SELLER pada 1 produk terlaris di tiap kategori setelah mencapai batas minimal penjualan (default 20x, bisa diubah di Pengaturan → Best Seller)."
  },
  {
    keys: ["test", "reset", "simulasi", "hapus data", "uji coba"],
    q: "Bagaimana cara mereset data uji coba sebelum operasional?",
    a: "Buka Pengaturan (⚙️) → Alat Test & Simulasi. Anda bisa menjalankan simulasi maupun menekan Reset Semua Data Penjualan ke 0 (memerlukan passcode kasir) untuk membersihkan seluruh transaksi, riwayat struk, dan angka terjual. Jangan lupa matikan saklar Alat Test ke NONAKTIF setelah selesai."
  },
  {
    keys: ["sandi", "passcode", "pin", "password", "admin", "link admin"],
    q: "Bagaimana cara membuka halaman kasir & mengganti Passcode (PIN)?",
    a: "Halaman kasir diakses melalui link admin (#admin atau /admin.html) dengan memasukkan 4 digit passcode. Untuk mengganti passcode, buka Pengaturan (⚙️) → Ganti Passcode, masukkan sandi lama dan sandi baru (4 angka), lalu ketuk Simpan."
  }
];
let mayChatHistory = [];
window.openHelpPage = () => {
  if (typeof closeModal === "function") closeModal();
  const src = document.getElementById("gearSub-help");
  const dst = document.getElementById("helpPageBody");
  if (src && dst && src.firstChild) {
    while (src.firstChild) dst.appendChild(src.firstChild);
  }
  const pg = document.getElementById("helpPageView");
  if (pg) pg.style.display = "flex";
  if (typeof initMayBot === "function") initMayBot();
};
window.closeHelpPage = () => {
  const src = document.getElementById("gearSub-help");
  const dst = document.getElementById("helpPageBody");
  if (src && dst && dst.firstChild) {
    while (dst.firstChild) src.appendChild(dst.firstChild);
  }
  const pg = document.getElementById("helpPageView");
  if (pg) pg.style.display = "none";
};
function renderMayFaqChips() {
  const faqBox = document.getElementById("mayFaqList");
  if (!faqBox) return;
  faqBox.style.display = "flex";
  faqBox.style.flexDirection = "column";
  faqBox.style.gap = "7px";
  const quickTopics = [
    "Cara pesan menu?",
    "Siapa pembuat & desainer web ini?",
    "Dibuat dengan teknologi apa?",
    "Cara tambah kategori baru?",
    "Cara cek pembukuan & struk lama?",
    "Cara atur promo & voucher?"
  ];
  faqBox.innerHTML = quickTopics.map(t =>
    '<button type="button" data-q="' + t.replace(/"/g, '&quot;') + '" onclick="askMayBot(this.dataset.q)" style="display:flex;justify-content:space-between;align-items:center;width:100%;text-align:left;padding:10px 12px;border-radius:12px;border:1px solid var(--line);background:var(--bg);color:var(--espresso);font-size:12px;font-weight:700;cursor:pointer;gap:8px;">' +
    '<span>💬 ' + t + '</span><span style="color:var(--roast);font-size:15px;font-weight:800;line-height:1;">›</span></button>'
  ).join("");
}
function renderMayChat() {
  const log = document.getElementById("mayChatLog");
  if (!log) return;
  log.innerHTML = mayChatHistory.map(m => {
    const isBot = m.from === "bot";
    const fmt = String(m.text || "")
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\n/g, "<br/>");
    return '<div style="align-self:' + (isBot ? 'flex-start' : 'flex-end') + ';max-width:88%;padding:9px 12px;border-radius:14px;font-size:12px;line-height:1.48;' +
      (isBot ? 'background:var(--bg);border:1px solid var(--line);color:var(--espresso);' : 'background:var(--espresso);color:var(--bg);') + '">' + fmt + '</div>';
  }).join("");
  log.scrollTop = log.scrollHeight;
}
window.initMayBot = () => {
  if (!mayChatHistory.length) {
    mayChatHistory.push({
      from: "bot",
      text: "Halo! Saya **M.A.Y**, asisten pintar **Double's Coffee**. Saya memahami seluruh alur pemesanan pembeli, sistem kasir, pembukuan, promo, hingga informasi pembuat web ini. Silakan ketik pertanyaan Anda atau pilih topik cepat di bawah!"
    });
  }
  renderMayFaqChips();
  renderMayChat();
};
window.askMayBot = (presetQ) => {
  const inp = document.getElementById("mayBotInp");
  const raw = typeof presetQ === "string" ? presetQ : (inp ? inp.textContent : "");
  const q = raw.trim();
  if (!q) return;
  if (inp && typeof presetQ !== "string") inp.textContent = "";
  mayChatHistory.push({ from: "user", text: q });
  const low = q.toLowerCase()
    .replace(/pesen/g, "pesan")
    .replace(/bikin/g, "buat")
    .replace(/pake/g, "pakai")
    .replace(/dolowd|donlod/g, "download")
    .replace(/stur?k/g, "struk");

  let reply = "";
  if (/^(halo|hai|hello|hi|assalamualaikum|pagi|siang|sore|malam)\b/.test(low)) {
    reply = "Halo! Selamat datang di **Double's Coffee** ☕. Ada yang bisa **M.A.Y** bantu? Anda bisa tanya tentang **cara pesan**, **pembayaran QRIS/Tunai**, **kategori & menu**, **promo**, **pembukuan**, atau **pembuat website ini**.";
  } else if (/(makasih|terima kasih|thanks|oke|mantap|siap)/.test(low) && low.length < 28) {
    reply = "Sama-sama! Senang bisa membantu. Jika ada pertanyaan lain seputar **Double's Coffee**, langsung ketik saja di sini ya!";
  } else {
    let best = null, bestScore = 0;
    const words = low.split(/[^a-z0-9.]+/).filter(w => w.length >= 2);
    MAY_KB.forEach(item => {
      let sc = 0;
      item.keys.forEach(k => {
        if (low.includes(k)) sc += k.length * 2;
        words.forEach(w => { if (k.includes(w) && w.length >= 3) sc += w.length; });
      });
      if (sc > bestScore) { bestScore = sc; best = item; }
    });
    reply = (best && bestScore >= 4)
      ? "**" + best.q + "**\n" + best.a
      : "Saya siap membantu! Coba tanyakan dengan kata kunci seperti: **cara pesan**, **siapa pembuat & desainer**, **dibuat dengan teknologi apa**, **tambah kategori**, **QRIS**, **tunai**, **promo & voucher**, **pembukuan & cek struk**, **download Excel**, atau **reset data**.";
  }
  mayChatHistory.push({ from: "bot", text: reply });
  renderMayChat();
};
function fmtBytes(b) {
  if (b < 1024) return b + " B";
  if (b < 1048576) return (b / 1024).toFixed(1).replace(".", ",") + " KB";
  return (b / 1048576).toFixed(2).replace(".", ",") + " MB";
}
async function archiveOrdersSold(list) {
  if (!list.length) return;
  const next = { ...ARCHIVED_SOLD };
  list.forEach(o => {
    if (!["LUNAS", "DIPROSES", "DIANTAR", "SELESAI"].includes(o.status)) return;
    (o.items || []).forEach(it => {
      const base = String(it.name || "").split(" (")[0].trim();
      if (base) next[base] = Number(next[base] || 0) + Number(it.qty || 0);
    });
  });
  ARCHIVED_SOLD = next;
  try { localStorage.setItem("dc_archived_sold", JSON.stringify(next)); } catch {}
  try { await set(ref(db, "menus/_meta_sold"), { id: "_meta_sold", isMeta: true, counts: next }); } catch {}
}
let LAST_STORAGE_SNAP = null;
window.filterInspectorRows = (q) => {
  const low = String(q || "").trim().toLowerCase();
  document.querySelectorAll("#sheetContent .insp-row").forEach(el => {
    el.style.display = (!low || (el.dataset.txt || "").includes(low)) ? "flex" : "none";
  });
};
window.filterInspectorRows = (q) => {
  const low = String(q || "").trim().toLowerCase();
  document.querySelectorAll("#sheetContent .insp-row").forEach(el => {
    el.style.display = (!low || (el.dataset.txt || "").includes(low)) ? "flex" : "none";
  });
};
window.inspectStorageCategory = (key) => {
  const data = LAST_STORAGE_SNAP;
  if (!data) return showToast("Sedang memuat data asli...");
  const titles = { foto: "Foto & Katalog Menu", trans: "Transaksi Lunas", exp: "Data Sudah Diunduh", akt: "Pesanan Aktif", sys: "Sistem & Promo", cache: "Cache Lokal" };
  let rowsHtml = "";
  if (key === "foto") {
    const items = [...data.menus].map(m => ({ ...m, sz: new TextEncoder().encode(JSON.stringify(m)).length })).sort((a, b) => b.sz - a.sz);
    rowsHtml = items.map(m => {
      const isCustom = String(m.img || "").startsWith("data:image");
      const sTxt = (m.name + " " + m.cat).toLowerCase().replace(/"/g, "");
      return '<div class="insp-row" data-txt="' + sTxt + '" style="display:flex;align-items:center;gap:9px;padding:8px 0;border-bottom:1px solid var(--line);"><img src="' + m.img + '" style="width:42px;height:42px;border-radius:10px;object-fit:cover;flex-shrink:0;border:1px solid var(--line);" /><div style="flex:1;min-width:0;"><strong style="font-size:12.5px;color:var(--espresso);display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + m.name + '</strong><span style="font-size:10.5px;color:var(--muted);">' + m.cat + ' • ' + (isCustom ? '📷 Galeri' : '🎨 Ikon') + ' • <strong>' + fmtBytes(m.sz) + '</strong></span></div><button type="button" data-mid="' + m.id + '" onclick="closeModal();openGearSub(\'menu\',\'Kelola Menu & Foto\');setTimeout(()=>editMenuItem(this.dataset.mid),60)" style="padding:5px 9px;border-radius:8px;border:1px solid var(--espresso);background:var(--surface);color:var(--espresso);font-size:11px;font-weight:700;cursor:pointer;">Edit</button></div>';
    }).join("");
  } else if (key === "trans" || key === "exp" || key === "akt") {
    const list = key === "trans" ? data.unexpDone : (key === "exp" ? data.expOrd : data.activeOrd);
    rowsHtml = list.length ? [...list].sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || "")).map(o => {
      const sTxt = (o.orderId + " " + (o.customerName || "") + " " + (o.table || "")).toLowerCase().replace(/"/g, "");
      return '<div class="insp-row" data-txt="' + sTxt + '" style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px solid var(--line);gap:8px;font-size:12px;"><div style="min-width:0;flex:1;"><strong style="color:var(--espresso);">#' + o.orderId + ' • ' + (o.customerName || 'Pelanggan') + '</strong><div style="font-size:10.5px;color:var(--muted);">' + fmtWIB(o.createdAt, true) + ' • ' + rp(o.total) + ' • <strong>' + fmtBytes(new TextEncoder().encode(JSON.stringify(o)).length) + '</strong></div></div><button type="button" data-oid="' + o.orderId + '" onclick="openBuyerReceipt(this.dataset.oid)" style="padding:5px 9px;border-radius:8px;border:1px solid var(--espresso);background:var(--surface);color:var(--espresso);font-size:11px;font-weight:700;cursor:pointer;white-space:nowrap;">🧾 Struk</button></div>';
    }).join("") : '<div style="font-size:12px;color:var(--muted);padding:12px 0;">Tidak ada data pada kategori ini.</div>';
  } else if (key === "sys") {
    rowsHtml = '<div style="display:flex;justify-content:space-between;padding:10px 0;border-bottom:1px solid var(--line);font-size:12.5px;"><span>Kategori Tambahan (' + CUSTOM_CATS.length + ')</span><strong>' + fmtBytes(new TextEncoder().encode(JSON.stringify(CUSTOM_CATS)).length) + '</strong></div><div style="display:flex;justify-content:space-between;padding:10px 0;font-size:12.5px;"><span>Arsip Terjual Best Seller</span><strong>' + fmtBytes(new TextEncoder().encode(JSON.stringify(ARCHIVED_SOLD)).length) + '</strong></div>';
  } else {
    const keys = [];
    for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith("dc_")) keys.push({ k, b: (localStorage.getItem(k) || "").length }); }
    rowsHtml = keys.length ? keys.map(x => '<div style="display:flex;justify-content:space-between;padding:9px 0;border-bottom:1px solid var(--line);font-size:12px;"><span>' + x.k + '</span><strong>' + fmtBytes(x.b) + '</strong></div>').join("") : '<div style="font-size:12px;color:var(--muted);padding:12px 0;">Cache lokal bersih.</div>';
  }
  const searchBar = (key === "foto" || key === "trans" || key === "exp" || key === "akt") ? '<div contenteditable="true" role="textbox" class="note-input ce-input" style="margin-top:0;margin-bottom:8px;" data-placeholder="Cari di daftar ini..." oninput="filterInspectorRows(this.textContent)"></div>' : '';
  document.getElementById("sheetContent").innerHTML = '<div class="sheet-sticky-head"><div class="sheet-head" style="margin-bottom:0;"><h2 style="font-size:15.5px;">' + (titles[key] || "Rincian") + '</h2><button class="close-btn" onclick="closeModal()">✕</button></div></div><div class="sheet-scroll-body">' + searchBar + rowsHtml + '</div>';
  showSheetModal(false);
};
window.renderStorageManager = async () => {
  const wrap = document.getElementById("iosStorageWrap");
  if (!wrap) return;
  wrap.innerHTML = '<div style="background:var(--surface);border:1px solid var(--line);border-radius:18px;padding:15px;"><div style="display:flex;justify-content:space-between;align-items:baseline;"><strong style="font-size:14.5px;color:var(--espresso);">Firebase Database</strong><span style="font-size:11px;font-weight:700;color:var(--roast);">Menghitung data asli...</span></div><div class="ios-bar-track" style="margin-top:10px;"><div class="ios-bar-shimmer"></div></div><div style="text-align:right;font-size:11px;color:var(--muted);margin-top:5px;">Memindai server...</div></div>';
  let rootVal = {};
  try { rootVal = (await get(ref(db, "/"))).val() || {}; } catch { rootVal = { menus: MENU_ITEMS, orders: allOrdersCache, settings: {} }; }
  const enc = (o) => new TextEncoder().encode(JSON.stringify(o || {})).length;
  const expIds = (() => { try { return new Set(JSON.parse(localStorage.getItem("dc_exported_ids") || "[]")); } catch { return new Set(); } })();
  const allMenus = Object.values(rootVal.menus || {}).filter(x => x && !x.isMeta && !String(x.id || "").startsWith("_meta"));
  const allOrd = Object.values(rootVal.orders || {});
  const activeOrd = allOrd.filter(o => ["PENDING", "LUNAS", "DIPROSES"].includes(o.status));
  const doneOrd = allOrd.filter(o => !["PENDING", "LUNAS", "DIPROSES"].includes(o.status));
  const expOrd = doneOrd.filter(o => expIds.has(o.orderId));
  const unexpDone = doneOrd.filter(o => !expIds.has(o.orderId));
  const old30 = doneOrd.filter(o => o.createdAt && (Date.now() - new Date(o.createdAt).getTime()) > 30 * 86400000);
  const stale = allOrd.filter(o => o.status === "PENDING" && o.createdAt && (Date.now() - new Date(o.createdAt).getTime()) > 12 * 3600000);
  const bigPhotos = allMenus.filter(m => String(m.img || "").length > 48000);
  let bCache = 0;
  for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k && k.startsWith("dc_")) bCache += (localStorage.getItem(k) || "").length; }
  const segs = [
    { key: "foto", lbl: "Foto (" + allMenus.length + ")", bytes: enc(allMenus), col: "#FF3B30" },
    { key: "trans", lbl: "Transaksi (" + unexpDone.length + ")", bytes: enc(unexpDone), col: "#FF9500" },
    { key: "exp", lbl: "Terunduh (" + expOrd.length + ")", bytes: enc(expOrd), col: "#FFCC00" },
    { key: "akt", lbl: "Aktif (" + activeOrd.length + ")", bytes: enc(activeOrd), col: "#34C759" },
    { key: "sys", lbl: "Sistem", bytes: enc(rootVal.settings || {}), col: "#AF52DE" },
    { key: "cache", lbl: "Sampah Lokal", bytes: bCache, col: "#8E8E93" }
  ];
  const cloudUsed = segs.slice(0, 5).reduce((s, x) => s + x.bytes, 0), cap = 1073741824, pct = (cloudUsed / cap) * 100;
  LAST_STORAGE_SNAP = { menus: allMenus, unexpDone, expOrd, activeOrd, old30, stale, sysObj: rootVal.settings || {} };
  const warnHtml = (pct >= 90 || cloudUsed > 14 * 1048576)
    ? '<div style="margin-top:10px;padding:10px 12px;border-radius:12px;background:#FFEBEE;border:1.5px solid #EF9A9A;color:#B71C1C;font-size:11.5px;font-weight:700;">🚨 PERINGATAN RISIKO PENUH/CRASH: Data server sudah besar (' + fmtBytes(cloudUsed) + '). Segera unduh Excel &amp; hapus riwayat lama!</div>'
    : (pct >= 70 || allOrd.length > 1500)
      ? '<div style="margin-top:10px;padding:10px 12px;border-radius:12px;background:#FFF8E1;border:1px solid #FFE082;color:#795548;font-size:11.5px;font-weight:700;">⚠️ Kapasitas Mulai Padat (' + allOrd.length + ' total transaksi). Disarankan cadangkan Excel &amp; bersihkan data lama.</div>'
      : '<div style="margin-top:10px;padding:8px 11px;border-radius:11px;background:#E8F5E9;border:1px solid #C8E6C9;color:#1B5E20;font-size:11px;font-weight:700;">✅ Server Firebase Sehat &amp; Optimal (' + allOrd.length + ' total transaksi di server)</div>';
  const bar = segs.filter(s => s.bytes > 0).map(s => '<div class="ios-bar-seg" data-w="' + Math.max(4, Math.min(82, (s.bytes / Math.max(cloudUsed + bCache, 180000)) * 100)).toFixed(1) + '%" style="width:0%;background:' + s.col + ';"></div>').join("");
  const dots = segs.map(s => '<span onclick="inspectStorageCategory(\'' + s.key + '\')" style="display:inline-flex;align-items:center;gap:4px;font-size:10.5px;font-weight:600;color:var(--muted);cursor:pointer;"><i style="width:7px;height:7px;border-radius:50%;background:' + s.col + ';display:inline-block;"></i>' + s.lbl.split(" ")[0] + '</span>').join("");
  const rowCard = (bg, ic, title, btnTxt, btnCol, act, desc, bdr) => '<div style="padding:13px 14px;' + (bdr ? 'border-bottom:1px solid var(--line);' : '') + 'display:flex;align-items:flex-start;gap:11px;"><div style="width:36px;height:36px;border-radius:10px;background:' + bg + ';color:#FFF;display:flex;align-items:center;justify-content:center;font-size:16px;flex-shrink:0;">' + ic + '</div><div style="flex:1;min-width:0;"><div style="display:flex;justify-content:space-between;align-items:center;gap:6px;"><strong style="font-size:13px;color:var(--espresso);">' + title + '</strong><button type="button" onclick="cleanStorageAction(\'' + act + '\')" style="background:none;border:none;color:' + btnCol + ';font-size:12.5px;font-weight:700;cursor:pointer;padding:2px 4px;">' + btnTxt + '</button></div><p style="font-size:11px;color:var(--muted);margin-top:3px;line-height:1.4;">' + desc + '</p></div></div>';
  wrap.innerHTML =
    '<div onclick="inspectStorageCategory(\'foto\')" style="background:var(--surface);border:1px solid var(--line);border-radius:18px;padding:15px;cursor:pointer;"><div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px;"><strong style="font-size:14.5px;color:var(--espresso);">Firebase Database</strong><span id="iosUsedCounter" style="font-size:11px;font-weight:600;color:var(--muted);">0 B dari 1,00 GB digunakan</span></div><div class="ios-bar-track" style="margin-top:10px;">' + bar + '</div><div style="display:flex;justify-content:space-between;align-items:center;margin-top:5px;"><span style="font-size:10.5px;font-weight:700;color:#007AFF;">Ketuk untuk cek foto &amp; isi ›</span><span style="font-size:11px;font-weight:700;color:var(--muted);">' + fmtBytes(Math.max(0, cap - cloudUsed)) + ' Tersedia</span></div><div style="display:flex;flex-wrap:wrap;gap:8px 11px;margin-top:10px;padding-top:10px;border-top:1px solid var(--line);">' + dots + '</div>' + warnHtml + '</div>' +
    '<div style="font-size:11.5px;font-weight:800;color:var(--muted);letter-spacing:0.4px;margin:14px 4px 7px;">REKOMENDASI</div>' +
    '<div style="background:var(--surface);border:1px solid var(--line);border-radius:18px;overflow:hidden;">' +
      rowCard("#007AFF", "🧹", "Keluarkan Tak Terpakai", "Bersihkan", "#007AFF", "unused", "Bersihkan " + stale.length + " pesanan pending kedaluwarsa, chat lama & cache (" + fmtBytes(bCache) + ").", true) +
      rowCard("#FF9500", "📥", "Data Sudah Diunduh", "Hapus (" + expOrd.length + ")", "#FF9500", "exported", "Hapus " + expOrd.length + " transaksi yang sudah diunduh ke Excel. Angka Terjual & Best Seller aman.", true) +
      rowCard("#FF3B30", "🗓️", "Riwayat Lama (> 30 Hari)", "Hapus (" + old30.length + ")", "#FF3B30", "old30", "Bersihkan " + old30.length + " transaksi lewat 30 hari agar server tetap ringan tanpa menghapus Best Seller.", true) +
      rowCard("#AF52DE", "🖼️", "Optimasi Foto Menu Besar", "Optimalkan (" + bigPhotos.length + ")", "#AF52DE", "photos", "Kompres otomatis " + bigPhotos.length + " foto produk berukuran besar (> 48 KB).", false) +
    '</div>' +
    '<div style="font-size:11.5px;font-weight:800;color:var(--muted);letter-spacing:0.4px;margin:14px 4px 7px;">RINCIAN DATA (KETUK UNTUK CEK ISI)</div>' +
    '<div style="background:var(--surface);border:1px solid var(--line);border-radius:18px;overflow:hidden;">' +
      segs.map((s, idx) => '<div onclick="inspectStorageCategory(\'' + s.key + '\')" style="display:flex;justify-content:space-between;align-items:center;padding:11px 14px;cursor:pointer;' + (idx < segs.length - 1 ? 'border-bottom:1px solid var(--line);' : '') + 'font-size:12.5px;"><span style="display:inline-flex;align-items:center;gap:8px;font-weight:700;color:var(--espresso);"><i style="width:9px;height:9px;border-radius:3px;background:' + s.col + ';display:inline-block;"></i>' + s.lbl + '</span><span style="display:inline-flex;align-items:center;gap:6px;"><strong style="color:var(--muted);">' + fmtBytes(s.bytes) + '</strong><span style="color:var(--roast);font-weight:800;">›</span></span></div>').join("") +
    '</div>' +
    '<div style="margin-top:14px;padding:13px 14px;border-radius:16px;background:var(--bg);border:1px solid var(--line);font-size:11.5px;line-height:1.5;color:var(--ink);">' +
      '<div style="font-weight:800;color:var(--espresso);margin-bottom:5px;">💡 Catatan &amp; Panduan Owner</div>' +
      '<div style="margin-bottom:4px;">• <strong>Kapasitas Asli 1,00 GB:</strong> Menampung seluruh foto menu, riwayat transaksi, dan pengaturan kafe secara <em>real-time</em>.</div>' +
      '<div style="margin-bottom:4px;">• <strong>Waktu Pembersihan:</strong> Jika grafik sudah di atas <strong>70%</strong> atau transaksi ribuan, unduh dulu <strong>Excel (.CSV)</strong> di menu Pembukuan lalu hapus data lama di atas.</div>' +
      '<div>• <strong>Best Seller Tetap Aman:</strong> Menghapus data lama tidak akan menghilangkan angka <strong>Terjual</strong> maupun gelar <strong>★ BEST SELLER</strong>.</div>' +
    '</div>';
  requestAnimationFrame(() => wrap.querySelectorAll(".ios-bar-seg").forEach(el => { el.style.width = el.dataset.w; }));
  const cntEl = document.getElementById("iosUsedCounter"), t0 = performance.now(), dur = 750;
  function tick(now) { const p = Math.min(1, (now - t0) / dur); if (cntEl) cntEl.textContent = fmtBytes(Math.round(cloudUsed * (1 - Math.pow(1 - p, 3)))) + " dari 1,00 GB digunakan"; if (p < 1) requestAnimationFrame(tick); }
  requestAnimationFrame(tick);
};
window.cleanStorageAction = async (mode) => {
  const snap = LAST_STORAGE_SNAP || { stale: [], expOrd: [], old30: [], menus: MENU_ITEMS };
  if (mode === "unused") {
    for (const o of snap.stale) { try { await set(ref(db, "orders/" + o.orderId), null); } catch {} }
    if (Array.isArray(mayChatHistory) && mayChatHistory.length > 2) mayChatHistory = mayChatHistory.slice(0, 1);
    localStorage.removeItem("dc_my_orders"); renderStorageManager();
    return showToast("✅ " + snap.stale.length + " data tak terpakai & cache dibersihkan!");
  }
  if (mode === "exported") {
    if (!snap.expOrd.length) return showToast("Belum ada transaksi berstatus sudah diunduh Excel");
    await archiveOrdersSold(snap.expOrd);
    for (const o of snap.expOrd) { try { await set(ref(db, "orders/" + o.orderId), null); } catch {} }
    localStorage.removeItem("dc_exported_ids"); renderMenu(); renderBookkeeping(); renderStorageManager();
    return showToast("✅ " + snap.expOrd.length + " data terunduh dihapus (Terjual aman)!");
  }
  if (mode === "old30") {
    if (!snap.old30.length) return showToast("Tidak ada riwayat transaksi yang lewat 30 hari");
    await archiveOrdersSold(snap.old30);
    for (const o of snap.old30) { try { await set(ref(db, "orders/" + o.orderId), null); } catch {} }
    renderMenu(); renderBookkeeping(); renderStorageManager();
    return showToast("✅ " + snap.old30.length + " riwayat > 30 hari dibersihkan!");
  }
  if (mode === "photos") {
    const big = snap.menus.filter(m => String(m.img || "").startsWith("data:image") && String(m.img || "").length > 48000);
    if (!big.length) return showToast("✅ Semua foto menu sudah optimal & ringan!");
    let opt = 0;
    for (const m of big) {
      await new Promise(res => {
        const im = new Image();
        im.onload = async () => { const cv = document.createElement("canvas"); cv.width = 320; cv.height = 320; const cx = cv.getContext("2d"); const s = Math.min(im.width, im.height); cx.drawImage(im, (im.width - s) / 2, (im.height - s) / 2, s, s, 0, 0, 320, 320); try { await update(ref(db, "menus/" + m.id), { img: cv.toDataURL("image/jpeg", 0.72) }); opt++; } catch {} res(); };
        im.onerror = () => res(); im.src = m.img;
      });
    }
    renderStorageManager(); return showToast("✅ " + opt + " foto menu berhasil dikompres ringan!");
  }
};
const CAFE_OWNER_TIPS = [
  { t: "Tips Tutup Kasir Sore/Malam", b: "Unduh laporan Excel (.CSV) di menu Pembukuan sebelum tutup toko agar arsip penjualan harian tersimpan rapi." },
  { t: "Tips Keamanan QRIS DANA", b: "Selalu pastikan notifikasi saldo masuk muncul di HP DANA owner sebelum menekan Terima / Lunas pada pesanan QRIS." },
  { t: "Tips Stok Best Seller", b: "Cek produk berlabel ★ BEST SELLER setiap sore agar stok biji kopi, susu, dan gula aren aman menghadapi jam ramai malam." },
  { t: "Tips Performa Penyimpanan", b: "Buka menu Penyimpanan seminggu sekali—hapus riwayat > 30 hari agar server tetap ringan (angka Terjual tetap utuh!)." },
  { t: "Tips Tiket Dapur 58mm", b: "Ketuk tombol Proses pada antrean lunas agar tiket dapur 58mm langsung tercetak otomatis untuk barista." },
  { t: "Tips Foto Katalog Ringan", b: "Gunakan foto menu yang terang dan ringkas (< 48 KB) supaya etalase terbuka sekejap di semua HP pelanggan." },
  { t: "Tips Kebersihan Bar & Meja", b: "Jam 15:00 & 19:00 adalah waktu pergantian shift ramai—pastikan area mesin kopi, meja saji, dan stok cup siap pakai." },
  { t: "Tips Promo Jam Sepi", b: "Manfaatkan menu Promo & Banner di Pengaturan untuk menawarkan paket kopi + camilan saat jam senggang." },
  { t: "Tips Keamanan Passcode", b: "Ganti Passcode kasir secara berkala lewat Pengaturan → Ganti Passcode dan jaga kerahasiaannya dari pihak luar." },
  { t: "Tips Cek Struk Pelanggan", b: "Gunakan tombol Struk pada riwayat transaksi jika pelanggan meminta salinan nota pembelian kapan saja." },
  { t: "Tips Menu Habis Sementara", b: "Jika bahan baku menu habis di tengah jam operasional, aktifkan status Habis di Kelola Menu agar kasir tidak salah input." },
  { t: "Tips Update Sistem Instan", b: "Baru ada pembaruan fitur dari developer? Ketuk Update Sistem di Pengaturan untuk langsung menyegarkan versi terbaru." },
  { t: "Tips Keramahan Pelayanan", b: "Sapa pelanggan dengan senyum dan sebut ulang ringkasan pesanan sebelum pembayaran untuk menghindari salah racik." },
  { t: "Tips Audit Laci Tunai", b: "Cocokkan total pembayaran Tunai di kartu Pembukuan dengan uang fisik di laci kasir setiap pergantian shift." },
  { t: "Tips Kategori Menu Rapi", b: "Kelompokkan menu baru ke kategori yang tepat (Coffee, Non-Coffee, Food, Angkringan, Salad) agar kasir cepat mencarinya." },
  { t: "Tips Catatan Pesanan Khusus", b: "Tulis permintaan khusus pelanggan (less sugar / extra ice) pada kolom catatan item agar barista langsung membacanya." },
  { t: "Tips Arsip Data Terunduh", b: "Setelah mengunduh laporan Excel (.CSV), Anda bisa memakai tombol Data Sudah Diunduh di Penyimpanan untuk menghemat ruang." },
  { t: "Tips Kesiapan Printer Thermal", b: "Pastikan baterai & gulungan kertas thermal 58mm terisi cukup sebelum memasuki jam sibuk malam." }
];
window.playCafeTipChime = () => { try { const Ctx = window.AudioContext || window.webkitAudioContext; if (!Ctx) return; const ctx = new Ctx(); [659.25, 830.61, 987.77, 1318.51].forEach((f, i) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.type = i % 2 === 0 ? "sine" : "triangle"; o.frequency.setValueAtTime(f, ctx.currentTime + i * 0.11); g.gain.setValueAtTime(0.001, ctx.currentTime + i * 0.11); g.gain.exponentialRampToValueAtTime(0.16, ctx.currentTime + i * 0.11 + 0.03); g.gain.exponentialRampToValueAtTime(0.0008, ctx.currentTime + i * 0.11 + 0.65); o.connect(g); g.connect(ctx.destination); o.start(ctx.currentTime + i * 0.11); o.stop(ctx.currentTime + i * 0.11 + 0.68); }); } catch {} };
window.showFloatingTipBanner = (tip, badgeTxt) => {
  let el = document.getElementById("dcTipBanner");
  if (!el) { el = document.createElement("div"); el.id = "dcTipBanner"; el.onclick = () => el.classList.remove("show"); document.body.appendChild(el); }
  el.classList.remove("show");
  void el.offsetWidth;
  el.innerHTML = '<img src="./icon-192.png?v=3" style="width:44px;height:44px;border-radius:14px;object-fit:cover;flex-shrink:0;border:1px solid rgba(216,195,165,0.35);" /><div style="flex:1;min-width:0;"><div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:3px;"><span style="font-size:9.5px;font-weight:800;letter-spacing:.6px;color:#F3D5B5;background:rgba(212,163,115,0.18);padding:2px 8px;border-radius:99px;">' + (badgeTxt || "TIPS DOUBLE'S COFFEE") + '</span><span style="font-size:10px;color:rgba(250,246,240,0.55);">Ketuk tutup</span></div><div style="font-size:13px;font-weight:800;color:#FFFFFF;margin-bottom:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + tip.t + '</div><div style="font-size:11.5px;line-height:1.42;color:rgba(250,246,240,0.82);">' + tip.b + '</div></div>';
  requestAnimationFrame(() => el.classList.add("show"));
  clearTimeout(window._dcTipTimer);
  window._dcTipTimer = setTimeout(() => el.classList.remove("show"), 8200);
};
window.testCafeTipNow = () => triggerCafeTipNotification("TIPS KASIR • DOUBLES COFFEE", false);
window.triggerCafeTipNotification = async (slotLabel, forceSysOnly) => {
  const last = Number(localStorage.getItem("dc_last_tip_idx") || "-1");
  let idx = Math.floor(Math.random() * CAFE_OWNER_TIPS.length);
  if (idx === last) idx = (idx + 1) % CAFE_OWNER_TIPS.length;
  localStorage.setItem("dc_last_tip_idx", String(idx));
  const tip = CAFE_OWNER_TIPS[idx];
  playCafeTipChime();
  if (!forceSysOnly) showFloatingTipBanner(tip, slotLabel || "TIPS DOUBLE'S COFFEE");
  try {
    if ("Notification" in window) {
      if (Notification.permission === "default") await Notification.requestPermission();
      if (Notification.permission === "granted") {
        const opts = { body: tip.b, icon: "./icon-192.png?v=2", badge: "./icon-192.png?v=2", tag: "dc-tip-" + Date.now(), renotify: true, requireInteraction: true, vibrate: [180, 80, 180] };
        if ("serviceWorker" in navigator) {
          const reg = await navigator.serviceWorker.ready;
          if (reg && reg.showNotification) { await reg.showNotification("☕ " + tip.t, opts); return; }
        }
        new Notification("☕ " + tip.t, opts);
      } else {
        showToast("⚠️ Aktifkan izin Notifikasi di Info Aplikasi Double's Coffee / Chrome");
      }
    }
  } catch {}
};
window.testExternalPhoneNotif = async () => {
  if ("Notification" in window && Notification.permission === "default") await Notification.requestPermission();
  if ("Notification" in window && Notification.permission !== "granted") {
    return showToast("⚠️ Buka Info Aplikasi Double's Coffee → Notifikasi → Izinkan dulu");
  }
  showToast("⏳ Tekan tombol HOME sekarang! Notif luar HP muncul dalam 4 detik...");
  setTimeout(() => { triggerCafeTipNotification("TIPS DOUBLE'S COFFEE", true); }, 4000);
};
window.refreshNotifToolStatus = () => {
  const el = document.getElementById("notifToolStatus");
  if (!el) return;
  const p = ("Notification" in window) ? Notification.permission : "unsupported";
  el.innerHTML = p === "granted" ? "Status: <strong>🟢 Aktif (Siap Muncul di Luar APK)</strong>" : (p === "denied" ? "Status: <strong>🔴 Diblokir Pengaturan HP</strong> (buka Info Aplikasi → Notifikasi)" : "Status: <strong>🟡 Belum Diaktifkan</strong> (ketuk tombol 1 di bawah)");
};
window.requestMobileNotifPermission = async () => {
  if (!("Notification" in window)) return showToast("Browser tidak mendukung notifikasi sistem");
  const res = await Notification.requestPermission();
  if (res === "granted") {
    showToast("✅ Izin aktif! Sekarang coba tombol Tes Notif Luar HP");
    triggerCafeTipNotification("IZIN NOTIFIKASI AKTIF", false);
  } else {
    showToast("⚠️ Buka Info Aplikasi → ⋮ Izinkan pengaturan terbatas → Notifikasi");
  }
  refreshNotifToolStatus();
};
window.openNotifTestTool = () => {
  const perm = ("Notification" in window) ? Notification.permission : "unsupported";
  const stTxt = perm === "granted" ? "🟢 Aktif (Siap Muncul di Luar APK)" : (perm === "denied" ? "🔴 Diblokir Pengaturan HP" : "🟡 Belum Diaktifkan");
  document.getElementById("sheetContent").innerHTML =
    '<div class="sheet-sticky-head"><div class="sheet-head" style="margin-bottom:0;"><h2 style="font-size:15.5px;">Notifikasi &amp; Tips Harian</h2><button class="close-btn" onclick="closeModal()">✕</button></div></div>' +
    '<div class="sheet-scroll-body">' +
      '<div id="notifToolStatus" style="padding:12px 14px;border-radius:16px;background:var(--bg);border:1px solid var(--line);margin-bottom:12px;font-size:12px;">' +
        '<div style="font-weight:800;color:var(--espresso);margin-bottom:4px;">Status Notifikasi HP: ' + stTxt + '</div>' +
        '<div style="color:var(--muted);line-height:1.45;">Kirim 1 dari <strong>18 Tips Kasir &amp; Owner</strong> tiap <strong>15:00 WIB</strong> &amp; <strong>19:00 WIB</strong> ke bilah atas HP. Pastikan di <strong>Info Aplikasi Double\'s Coffee → Notifikasi</strong> sakelar sudah menyala.</div>' +
      '</div>' +
      '<button type="button" class="btn-save" style="margin-bottom:8px;" onclick="requestMobileNotifPermission()">🔔 1. Aktifkan Izin Notifikasi HP</button>' +
      '<button type="button" class="btn-outline" style="width:100%;margin-bottom:8px;border-color:var(--espresso);color:var(--espresso);" onclick="testExternalPhoneNotif()">📲 2. Tes Notif Luar HP (Jeda 4 Detik → Tekan Home)</button>' +
      '<button type="button" class="btn-outline" style="width:100%;" onclick="triggerCafeTipNotification(\'TES NOTIF DALAM LAYAR\', false)">🧪 3. Tes Banner &amp; Suara Sekarang</button>' +
    '</div>';
  showSheetModal(false);
};
window.checkScheduledCafeTips = () => { try { const nowWIB = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Jakarta" })); const hr = nowWIB.getHours(); if (hr !== 15 && hr !== 19) return; const dStr = nowWIB.getFullYear() + "-" + String(nowWIB.getMonth() + 1).padStart(2, "0") + "-" + String(nowWIB.getDate()).padStart(2, "0"); const key = "dc_tip_sent_" + dStr + "_" + hr; if (localStorage.getItem(key)) return; localStorage.setItem(key, "1"); triggerCafeTipNotification(hr === 15 ? "TIPS SORE • 15:00 WIB" : "TIPS MALAM • 19:00 WIB"); } catch {} };
setInterval(checkScheduledCafeTips, 25000); document.addEventListener("visibilitychange", () => { if (!document.hidden) checkScheduledCafeTips(); }); setTimeout(checkScheduledCafeTips, 4000);

window.forceManualAppUpdate = async () => {
  showToast("Memeriksa & menyegarkan versi terbaru...");
  try {
    if ("caches" in window) { const ks = await caches.keys(); for (const k of ks) await caches.delete(k); }
    if ("serviceWorker" in navigator) { const rs = await navigator.serviceWorker.getRegistrations(); for (const r of rs) await r.update(); }
  } catch {}
  setTimeout(() => { location.replace(location.pathname + "?v=" + Date.now() + (location.hash || "#admin")); }, 450);
};
window.animateStorageMeter = () => {
  const root = document.getElementById("gearSub-storage") || Array.from(document.querySelectorAll(".gear-sub")).find(el => el.textContent.includes("Firebase Database"));
  if (!root) return;
  const dur = 820;
  const start = performance.now();

  // 1. Animasi batang segmen storage dari 0% ke lebar target
  const bars = Array.from(root.querySelectorAll("div, span")).filter(el => {
    const w = el.style && el.style.width;
    return w && w.endsWith("%") && parseFloat(w) > 0 && parseFloat(w) < 100 && el.parentElement && el.parentElement.children.length >= 2;
  });
  const barTargets = bars.map(el => ({ el, target: el.style.width }));
  barTargets.forEach(({ el }) => {
    el.style.transition = "none";
    el.style.width = "0%";
  });
  requestAnimationFrame(() => {
    barTargets.forEach(({ el, target }) => {
      el.style.transition = "width 0.85s cubic-bezier(0.22, 1, 0.36, 1)";
      el.style.width = target;
    });
  });

  // 2. Animasi hitung naik (count-up) semua angka ukuran (KB, MB, B) & jumlah item
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
  const targets = [];
  let node;
  while ((node = walker.nextNode())) {
    const raw = node.nodeValue;
    if (!raw || !/\d/.test(raw) || raw.includes("1,00 GB") || raw.includes("30 Hari") || raw.includes("48 KB")) continue;
    const m = raw.match(/(\d+(?:,\d+)?)(\s*(?:KB|MB|GB|B)\b)/);
    if (m) {
      const val = parseFloat(m[1].replace(",", "."));
      const dec = (m[1].split(",")[1] || "").length;
      if (val > 0) targets.push({ node, raw, full: m[0], val, dec, unit: m[2] });
      continue;
    }
    const mc = raw.match(/\((\d+)\)/);
    if (mc && parseInt(mc[1], 10) > 0) {
      targets.push({ node, raw, full: mc[0], val: parseInt(mc[1], 10), dec: 0, isParen: true });
    }
  }

  const tick = (now) => {
    const p = Math.min(1, (now - start) / dur);
    const ease = 1 - Math.pow(1 - p, 3);
    targets.forEach(item => {
      const cur = item.val * ease;
      if (item.isParen) {
        item.node.nodeValue = item.raw.replace(item.full, "(" + Math.round(cur) + ")");
      } else {
        const fmt = item.dec > 0 ? cur.toFixed(item.dec).replace(".", ",") : String(Math.round(cur));
        item.node.nodeValue = item.raw.replace(item.full, fmt + item.unit);
      }
    });
    if (p < 1) requestAnimationFrame(tick);
  };
  if (targets.length) requestAnimationFrame(tick);
};

const DC_CASHIER_STORAGE_KEY = "dc_cashier_name";
let DC_CASHIER_NAME = "";

function dcGetCashierName() {
  if (DC_CASHIER_NAME) return DC_CASHIER_NAME;
  try {
    return String(localStorage.getItem(DC_CASHIER_STORAGE_KEY) || "").trim().slice(0, 40);
  } catch (e) {
    return "";
  }
}

// Sinkronisasi nama kasir antar perangkat melalui Firebase.
onValue(ref(db, "settings/cashierName"), async (snap) => {
  const remoteName = String(snap.val() || "").trim().slice(0, 40);

  if (remoteName) {
    DC_CASHIER_NAME = remoteName;
    try { localStorage.setItem(DC_CASHIER_STORAGE_KEY, remoteName); } catch {}
  } else {
    const oldName = dcGetCashierName();
    DC_CASHIER_NAME = oldName;
    if (oldName) {
      try {
        await set(ref(db, "settings/cashierName"), oldName);
      } catch (e) {
        console.error("Gagal migrasi nama kasir:", e);
      }
    }
  }

  if (typeof window.dcUpdateCashierHeader === "function") {
    window.dcUpdateCashierHeader();
  }

  const input = document.getElementById("dcCashierNameInput");
  if (input && document.activeElement !== input) {
    input.value = DC_CASHIER_NAME;
  }
});

function dcEscapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, ch => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[ch]);
}

window.dcUpdateCashierHeader = () => {
  const el = document.getElementById("dcCashierHeaderName");
  if (!el) return;
  const name = dcGetCashierName();
  el.textContent = name ? "Kasir: " + name : "";
  el.style.display = name ? "inline-block" : "none";
};

window.saveDcCashierName = async () => {
  const input = document.getElementById("dcCashierNameInput");
  const info = document.getElementById("dcCashierSaveInfo");
  const name = String(input?.value || "").trim().replace(/\s+/g, " ").slice(0, 40);

  if (!name) {
    if (info) info.textContent = "Nama kasir tidak boleh kosong.";
    input?.focus();
    return;
  }

  try {
    await set(ref(db, "settings/cashierName"), name);
    DC_CASHIER_NAME = name;
    try { localStorage.setItem(DC_CASHIER_STORAGE_KEY, name); } catch {}
    window.dcUpdateCashierHeader();
    if (info) info.textContent = "Nama kasir tersimpan dan tersedia di semua perangkat.";
    if (typeof showToast === "function") showToast("Nama kasir berhasil disimpan");
  } catch (e) {
    console.error("Gagal menyimpan nama kasir:", e);
    if (info) info.textContent = "Gagal menyimpan nama kasir ke server.";
  }
};

window.dcUpdateCashierHeader();

window.openGearSub = (sub, title) => {
  if (sub === "printer") window.loadDcPrinterSettings();
  if (sub === "cashier") {
    const input = document.getElementById("dcCashierNameInput");
    if (input) input.value = dcGetCashierName();
  }
  if (sub === 'storage') setTimeout(() => window.animateStorageMeter && window.animateStorageMeter(), 90);
  gearState = "sub";
  document.getElementById("gearHomeGrid").style.display = "none";
  document.querySelectorAll(".gear-sub").forEach(s => s.style.display = "none");
  document.getElementById("gearSub-" + sub).style.display = "block";
  if (sub === "promo" && typeof window.renderPriceAdjustment === "function") {
    window.renderPriceAdjustment();
  }
  document.getElementById("admHeaderTitle").textContent = title;
  document.getElementById("gearToggleBtn").innerHTML = svgBack;
window.applyCartVoucher = () => {
  const code = String(document.getElementById("cartVoucherInp")?.textContent || "").trim().toUpperCase();
  appliedVoucherCode = code;
  const vCode = String(PROMO_CFG.voucherCode || "").trim().toUpperCase();
  if (code && !(vCode && code === vCode && Number(PROMO_CFG.voucherPct || 0) > 0)) {
    appliedVoucherCode = ""; showToast("Kode voucher tidak valid");
  } else if (code) showToast("Voucher " + code + " aktif!");
  openCheckout();
};
window.togglePromoMenuDrop = () => {
  const d = document.getElementById("promoMenuDrop");
  if (d) d.style.display = d.style.display === "block" ? "none" : "block";
};
window.pickPromoMenu = (id, name, price) => {
  document.getElementById("promoMenuIdInp").value = id;
  document.getElementById("promoMenuLabel").textContent = name + " (" + rp(price) + ")";
  document.getElementById("promoMenuDrop").style.display = "none";
};
window.saveProductPromo = async () => {
  const id = document.getElementById("promoMenuIdInp")?.value;
  const pPrice = Number(String(document.getElementById("promoPriceInp")?.textContent || "").replace(/\D/g, ""));
  const item = MENU_ITEMS.find(x => x.id === id);
  if (!item) return showToast("Pilih menu dulu");
  if (!pPrice || pPrice >= item.price) return showToast("Harga promo harus di bawah " + rp(item.price));
  await set(ref(db, "menus/" + id + "/promoPrice"), pPrice);
  document.getElementById("promoPriceInp").textContent = "";
  showToast("Harga promo dipasang!");
};
window.removeProductPromo = async (id) => {
  await set(ref(db, "menus/" + id + "/promoPrice"), null);
  showToast("Harga promo dihapus");
};

window.renderPriceAdjustment = () => {
  const mode = document.getElementById("priceAdjMode");
  const globalBox = document.getElementById("priceAdjGlobalBox");
  const variantBox = document.getElementById("priceAdjVariantBox");
  const globalInp = document.getElementById("priceAdjGlobalAmount");
  if (!mode || !globalBox || !variantBox) return;

  const activeMode = mode.value || PRICE_ADJ_CFG.mode || "global";
  globalBox.style.display = activeMode === "global" ? "block" : "none";
  variantBox.style.display = activeMode === "variant" ? "block" : "none";

  if (globalInp && document.activeElement !== globalInp) {
    globalInp.value = PRICE_ADJ_CFG.globalAmount || "";
  }

  if (activeMode === "variant") {
    const categories = [...new Set(
      (MENU_ITEMS || []).filter(m => !m.isMeta).map(m => String(m.cat || "").trim()).filter(Boolean)
    )];

    variantBox.innerHTML = categories.map(category => {
      const amount = Number(PRICE_ADJ_CFG.perCategory?.[category]) || 0;
      const safeCategory = category.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

      return '<div style="display:flex;align-items:center;gap:8px;padding:9px 10px;margin-bottom:8px;border:1px solid var(--line);border-radius:10px;background:var(--bg);">' +
        '<div style="flex:1;min-width:0;font-size:12px;font-weight:700;color:var(--espresso);">' + safeCategory + '</div>' +
        '<input class="price-adj-category-input" data-price-category="' + safeCategory + '" inputmode="numeric" type="number" min="0" step="1" autocomplete="off" autocorrect="off" spellcheck="false" name="price-category-adjustment" value="' + amount + '" placeholder="Rp 0" style="width:105px;padding:8px;border:1px solid var(--line);border-radius:8px;background:var(--surface);color:var(--ink);font-size:12px;" />' +
        '</div>';
    }).join("");
  }
};

window.savePriceAdjustment = async () => {
  const mode = document.getElementById("priceAdjMode")?.value === "variant" ? "variant" : "global";
  const globalAmount = Math.max(0, Number(String(document.getElementById("priceAdjGlobalAmount")?.value || "").replace(/\D/g, "")) || 0);
  const perCategory = { ...(PRICE_ADJ_CFG.perCategory || {}) };
  if (mode === "variant") {
    document.querySelectorAll(".price-adj-category-input").forEach(inp => {
      const category = inp.dataset.priceCategory;
      if (category) perCategory[category] = Math.max(0, Number(inp.value) || 0);
    });
  }

  const cfg = { mode, globalAmount, perCategory };
  try {
    await set(ref(db, "settings/priceAdjustment"), cfg);
    PRICE_ADJ_CFG = cfg;
    if (typeof renderMenu === "function") renderMenu();
    if (typeof renderPriceAdjustment === "function") renderPriceAdjustment();
    showToast("Pengaturan kenaikan harga berhasil disimpan!");
  } catch (err) {
    console.error(err);
    showToast("Gagal menyimpan kenaikan harga.");
  }
};


window.saveGlobalPromoSettings = async () => {
  const cfg = {
    minActive: Boolean(document.getElementById("promoMinActive")?.checked),
    minSpend: Number(String(document.getElementById("promoMinSpend")?.textContent || "").replace(/\D/g, "")) || 50000,
    minPct: Number(String(document.getElementById("promoMinPct")?.textContent || "").replace(/\D/g, "")) || 0,
    voucherCode: String(document.getElementById("promoVoucherCode")?.textContent || "").trim().toUpperCase(),
    voucherPct: Number(String(document.getElementById("promoVoucherPct")?.textContent || "").replace(/\D/g, "")) || 0
  };
  PROMO_CFG = cfg;
  try { localStorage.setItem("dc_promo_cfg", JSON.stringify(cfg)); } catch {}
  showToast("✅ Pengaturan promo disimpan & aktif!");
  try { await set(ref(db, "menus/_meta_promo"), { id: "_meta_promo", isMeta: true, cfg }); } catch {}
  try { await set(ref(db, "settings/promo"), cfg); } catch {}
};
window.renderPromoManager = () => {
  const drop = document.getElementById("promoMenuDrop");
  if (drop) drop.innerHTML = MENU_ITEMS.map(m => '<div onclick="pickPromoMenu(\'' + m.id + '\',\'' + String(m.name).replace(/'/g, "") + '\',' + m.price + ')" style="padding:9px 12px;font-size:12.5px;border-bottom:1px solid var(--line);cursor:pointer;"><strong>' + m.name + '</strong> (' + rp(m.price) + ')</div>').join("");
  const al = document.getElementById("activeProductPromosList");
  if (al) {
    const ps = MENU_ITEMS.filter(m => Number(m.promoPrice || 0) > 0 && Number(m.promoPrice) < Number(m.price || 0));
    al.innerHTML = ps.length ? ps.map(m => '<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 0;border-bottom:1px dashed var(--line);font-size:12px;"><div><strong>' + m.name + '</strong><div><s>' + rp(m.price) + '</s> <strong style="color:#C62828;">' + rp(m.promoPrice) + '</strong></div></div><button type="button" onclick="removeProductPromo(\'' + m.id + '\')" style="padding:5px 9px;border-radius:8px;border:none;background:#FFEBEE;color:#C62828;font-size:11px;font-weight:700;">Hapus</button></div>').join("") : '<div style="font-size:11px;color:var(--muted);">Belum ada produk harga coret.</div>';
  }
  if (document.getElementById("promoMinActive")) document.getElementById("promoMinActive").checked = Boolean(PROMO_CFG.minActive);
  if (document.getElementById("promoMinSpend")) document.getElementById("promoMinSpend").textContent = String(PROMO_CFG.minSpend || "");
  if (document.getElementById("promoMinPct")) document.getElementById("promoMinPct").textContent = String(PROMO_CFG.minPct || "");
  if (document.getElementById("promoVoucherCode")) document.getElementById("promoVoucherCode").textContent = String(PROMO_CFG.voucherCode || "");
  if (document.getElementById("promoVoucherPct")) document.getElementById("promoVoucherPct").textContent = String(PROMO_CFG.voucherPct || "");
};

window.saveBestSellerMin = async () => {
  const val = Number(String(document.getElementById("bsMinInp")?.textContent || "").replace(/\D/g, ""));
  if (!val || val < 1) return showToast("Minimal pembelian harus angka >= 1");
  await set(ref(db, "settings/bestSellerMin"), val);
  BEST_SELLER_MIN = val;
  renderMenu();
  renderBestSellerPanel();
  showToast("Syarat Best Seller disimpan (min. " + val + " terjual)!");
};
window.renderBestSellerPanel = () => {
  const inp = document.getElementById("bsMinInp");
  if (inp) inp.textContent = String(BEST_SELLER_MIN);
  const pv = document.getElementById("bsChampionPreview");
  if (!pv) return;
  const champs = getBestSellerMap();
  const cats = ["Coffee", "Non-Coffee", "Food", "Angkringan"];
  pv.innerHTML = '<div style="font-weight:700;margin-bottom:5px;color:var(--roast);">Juara Saat Ini (Min. ' + BEST_SELLER_MIN + ' Terjual):</div>' +
    cats.map(c => {
      const ch = champs[c];
      return '<div style="display:flex;justify-content:space-between;padding:4px 0;border-bottom:1px dashed var(--line);"><span>' + c + '</span><strong>' + (ch ? ('★ ' + ch.name + ' (' + ch.qty + 'x)') : 'Belum ada') + '</strong></div>';
    }).join("");
};
window.resetAllSalesData = async () => {
  const pin = String(document.getElementById("resetPinInp")?.textContent || "").trim();
  if (!pin || pin !== String(ADMIN_PIN)) return showToast("Passcode kasir salah!");
  await set(ref(db, "orders"), null); ARCHIVED_SOLD = {}; localStorage.removeItem("dc_archived_sold"); localStorage.removeItem("dc_exported_ids"); try { await set(ref(db, "menus/_meta_sold"), null); } catch {}
  localStorage.removeItem("dc_my_orders");
  allOrdersCache = [];
  document.getElementById("resetPinInp").textContent = "";
  renderMenu();
  renderBestSellerPanel();
  if (typeof renderKasirOrders === "function") renderKasirOrders();
  showToast("✅ Semua data transaksi & terjual berhasil di-reset ke 0!");
};

let backupBannerMode = "", forceBackupTestMode = false;
function getWibParts() {
  const d = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Jakarta" }));
  const ym = d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0");
  const ymd = ym + "-" + String(d.getDate()).padStart(2, "0");
  return { day: d.getDate(), ym, ymd };
}
window.testTriggerBackupBanner = () => {
  forceBackupTestMode = true;
  backupBannerMode = "prompt";
  renderBackupReminders();
  showToast("🧪 Simulasi pengingat bulanan diaktifkan!");
};
window.dismissBackupBannerToday = () => {
  forceBackupTestMode = false;
  backupBannerMode = "";
  localStorage.setItem("dc_dismiss_backup_day", getWibParts().ymd);
  renderBackupReminders();
};
window.finishBackupBanner = () => {
  forceBackupTestMode = false;
  backupBannerMode = "";
  renderBackupReminders();
};
window.triggerUniversalBackupCSV = () => {
  const prev = typeof activeBookPeriod !== "undefined" ? activeBookPeriod : "all";
  if (typeof activeBookPeriod !== "undefined") activeBookPeriod = "all";
  if (typeof downloadBookCSV === "function") downloadBookCSV();
  if (typeof activeBookPeriod !== "undefined") activeBookPeriod = prev;
  localStorage.setItem("dc_last_csv_ym", getWibParts().ym);
  backupBannerMode = "downloaded";
  renderBackupReminders();
};
window.openQuickResetSheet = () => {
  document.getElementById("sheetContent").innerHTML =
    '<div class="sheet-sticky-head"><div class="sheet-head" style="margin-bottom:0;"><h2 style="font-size:16px;">Konfirmasi Reset Data</h2><button class="close-btn" onclick="closeModal()">✕</button></div></div>' +
    '<div class="sheet-scroll-body"><p style="font-size:12px;color:var(--muted);margin-bottom:10px;">Masukkan <strong>Passcode Kasir</strong> untuk menghapus seluruh riwayat transaksi lama &amp; memulai hitungan dari <strong>0</strong>:</p>' +
    '<div id="quickResetPinBox" contenteditable="true" inputmode="numeric" role="textbox" class="note-input ce-input" style="margin-top:0;text-align:center;font-size:16px;font-weight:800;letter-spacing:4px;" data-placeholder="Passcode..." onkeydown="if(event.keyCode===13){event.preventDefault();confirmQuickReset();}"></div>' +
    '<button type="button" class="btn-primary" style="margin-top:12px;background:#C62828;color:#FFF;" onclick="confirmQuickReset()">🗑️ Ya, Reset Semua Data ke 0</button></div>';
  showSheetModal(false);
};
window.confirmQuickReset = async () => {
  const pin = String(document.getElementById("quickResetPinBox")?.textContent || "").trim();
  if (!pin || pin !== String(ADMIN_PIN)) return showToast("Passcode kasir salah!");
  await set(ref(db, "orders"), null);
  localStorage.removeItem("dc_my_orders");
  allOrdersCache = [];
  forceBackupTestMode = false;
  backupBannerMode = "";
  closeModal();
  renderMenu();
  renderBackupReminders();
  if (typeof renderBookkeeping === "function") renderBookkeeping();
  if (typeof renderBestSellerPanel === "function") renderBestSellerPanel();
  if (typeof renderKasirOrders === "function") renderKasirOrders();
  showToast("✅ Semua data transaksi & terjual berhasil di-reset ke 0!");
};
window.renderBackupReminders = () => {
  const b1 = document.getElementById("globalBackupBanner");
  const b2 = document.getElementById("adminBackupBanner");
  if (!b1 && !b2) return;
  const { day, ym, ymd } = getWibParts();
  const alreadyBackedUp = localStorage.getItem("dc_last_csv_ym") === ym;
  const dismissedToday = localStorage.getItem("dc_dismiss_backup_day") === ymd;
  const isEndOrStartMonth = (day >= 28 || day <= 3) && !alreadyBackedUp;
  const isTooManyOrders = (allOrdersCache || []).length >= 2500;
  if (!backupBannerMode && !dismissedToday && (forceBackupTestMode || isEndOrStartMonth || isTooManyOrders)) {
    backupBannerMode = "prompt";
  }
  let html = "";
  if (backupBannerMode === "prompt") {
    html = '<div style="background:#FFF8E1;border:1.5px solid #F59E0B;border-radius:14px;padding:11px 12px;margin-bottom:10px;box-shadow:0 4px 12px rgba(245,158,11,0.12);">' +
      '<div style="font-size:12px;font-weight:800;color:#92400E;">📅 Pengingat Rekap Laporan Bulanan</div>' +
      '<div style="font-size:11px;color:#78350F;margin-top:2px;line-height:1.4;">Unduh laporan Excel (.CSV) sekarang agar data penjualan tersimpan aman &amp; database tetap ringan.</div>' +
      '<div style="display:flex;gap:7px;margin-top:8px;">' +
      '<button type="button" onclick="triggerUniversalBackupCSV()" style="flex:1;padding:8px 10px;border-radius:10px;border:none;background:#B45309;color:#FFF;font-size:11.5px;font-weight:700;cursor:pointer;">📥 Unduh Excel</button>' +
      '<button type="button" onclick="dismissBackupBannerToday()" style="padding:8px 12px;border-radius:10px;border:1px solid #FCD34D;background:#FFF;color:#92400E;font-size:11.5px;font-weight:700;cursor:pointer;">Nanti</button></div></div>';
  } else if (backupBannerMode === "downloaded") {
    html = '<div style="background:#ECFDF5;border:1.5px solid #10B981;border-radius:14px;padding:11px 12px;margin-bottom:10px;">' +
      '<div style="font-size:12px;font-weight:800;color:#065F46;">✅ Laporan Excel (.CSV) Sudah Diunduh!</div>' +
      '<div style="font-size:11px;color:#047857;margin-top:2px;">Ingin mereset data transaksi lama agar hitungan kembali bersih dari 0?</div>' +
      '<div style="display:flex;gap:7px;margin-top:8px;">' +
      '<button type="button" onclick="openQuickResetSheet()" style="flex:1;padding:8px 10px;border-radius:10px;border:none;background:#C62828;color:#FFF;font-size:11.5px;font-weight:700;cursor:pointer;">🗑️ Reset Data Sekarang</button>' +
      '<button type="button" onclick="finishBackupBanner()" style="padding:8px 12px;border-radius:10px;border:1px solid #A7F3D0;background:#FFF;color:#065F46;font-size:11.5px;font-weight:700;cursor:pointer;">Selesai</button></div></div>';
  }
  if (b1) b1.innerHTML = html;
  if (b2) b2.innerHTML = html;
};

let activeBookPeriod = "today", showAllBookHist = false;
window.setBookPeriod = (per, el) => {
  activeBookPeriod = per;
  showAllBookHist = false;
  document.querySelectorAll(".book-per-btn").forEach(b => b.classList.remove("active"));
  if (el) el.classList.add("active");
  const row = document.getElementById("bookCustomDateRow");
  if (row) {
    row.style.display = per === "custom" ? "block" : "none";
    const dInp = document.getElementById("bookDateInp");
    if (per === "custom" && dInp && !dInp.value) {
      const nowWib = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Jakarta" }));
      dInp.value = nowWib.getFullYear() + "-" + String(nowWib.getMonth() + 1).padStart(2, "0") + "-" + String(nowWib.getDate()).padStart(2, "0");
    }
  }
  renderBookkeeping();
};
window.clearBookTimeFilter = () => {
  const ts = document.getElementById("bookTimeStart");
  const te = document.getElementById("bookTimeEnd");
  if (ts) ts.value = "";
  if (te) te.value = "";
  renderBookkeeping();
};
window.toggleAllBookHistory = () => {
  showAllBookHist = !showAllBookHist;
  renderBookkeeping();
};
function getBookOrders() {
  const paid = (allOrdersCache || []).filter(o => ["LUNAS", "DIPROSES", "DIANTAR", "SELESAI"].includes(o.status));
  if (activeBookPeriod === "all") return paid;
  const nowWib = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Jakarta" }));
  const y = nowWib.getFullYear(), m = nowWib.getMonth(), d = nowWib.getDate();
  const startToday = new Date(y, m, d).getTime();
  const pickDate = document.getElementById("bookDateInp")?.value || "";
  const tStart = document.getElementById("bookTimeStart")?.value || "";
  const tEnd = document.getElementById("bookTimeEnd")?.value || "";
  return paid.filter(o => {
    if (!o.createdAt) return false;
    const oDate = new Date(new Date(o.createdAt).toLocaleString("en-US", { timeZone: "Asia/Jakarta" }));
    const oWib = oDate.getTime();
    if (activeBookPeriod === "today") return oWib >= startToday;
    if (activeBookPeriod === "7d") return oWib >= (startToday - 6 * 86400000);
    if (activeBookPeriod === "month") return oWib >= new Date(y, m, 1).getTime();
    if (activeBookPeriod === "custom") {
      const oYmd = oDate.getFullYear() + "-" + String(oDate.getMonth() + 1).padStart(2, "0") + "-" + String(oDate.getDate()).padStart(2, "0");
      if (pickDate && oYmd !== pickDate) return false;
      const oHm = String(oDate.getHours()).padStart(2, "0") + ":" + String(oDate.getMinutes()).padStart(2, "0");
      if (tStart && oHm < tStart) return false;
      if (tEnd && oHm > tEnd) return false;
      return true;
    }
    return true;
  });
}
window.toggleBookCat = (idx) => {
  const el = document.getElementById("bookCatBody-" + idx);
  const ar = document.getElementById("bookCatArr-" + idx);
  if (!el) return;
  const isOpen = el.style.display === "block";
  el.style.display = isOpen ? "none" : "block";
  if (ar) ar.textContent = isOpen ? "▾" : "▴";
};
window.renderBookkeeping = () => {
  const sumEl = document.getElementById("bookSummaryCards");
  const catEl = document.getElementById("bookCatBreakdown");
  if (!sumEl || !catEl) return;
  const list = getBookOrders();
  let totUang = 0, totCash = 0, totQris = 0, totQtyAll = 0;
  const catsOrder = typeof getAllCategories === "function" ? getAllCategories() : ["Coffee", "Non-Coffee", "Food", "Angkringan"];
  const catMap = {};
  catsOrder.forEach(c => { catMap[c] = { qty: 0, amt: 0, vars: {} }; });
  list.forEach(o => {
    const t = Number(o.total || 0);
    totUang += t;
    if (o.method === "QRIS") totQris += t; else totCash += t;
    (o.items || []).forEach(it => {
      const q = Number(it.qty || 0);
      const lineAmt = Number(it.price || 0) * q;
      totQtyAll += q;
      const cleanLabel = String(it.name || "").replace(" (Regular)", "");
      const baseName = cleanLabel.split(" (")[0].trim();
      const found = MENU_ITEMS.find(m => m.name === baseName);
      const cName = (found && catMap[found.cat]) ? found.cat : "Coffee";
      catMap[cName].qty += q;
      catMap[cName].amt += lineAmt;
      if (!catMap[cName].vars[cleanLabel]) catMap[cName].vars[cleanLabel] = { qty: 0, amt: 0 };
      catMap[cName].vars[cleanLabel].qty += q;
      catMap[cName].vars[cleanLabel].amt += lineAmt;
    });
  });
  const avg = list.length ? Math.round(totUang / list.length) : 0;
  sumEl.innerHTML =
    '<div style="background:var(--espresso);color:var(--bg);padding:14px;border-radius:14px;margin-bottom:8px;">' +
    '<div style="font-size:10.5px;opacity:0.8;letter-spacing:0.6px;">TOTAL UANG MASUK</div>' +
    '<div style="font-size:22px;font-weight:800;margin-top:2px;">' + rp(totUang) + '</div>' +
    '<div style="font-size:11px;opacity:0.85;margin-top:4px;">' + list.length + ' Transaksi Lunas • Rata-rata ' + rp(avg) + '/order</div></div>' +
    '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">' +
    '<div style="background:var(--bg);padding:10px 12px;border-radius:12px;border:1px solid var(--line);"><div style="font-size:10px;color:var(--muted);font-weight:700;">💵 CASH / TUNAI</div><div style="font-size:14.5px;font-weight:800;color:#2E7D32;margin-top:2px;">' + rp(totCash) + '</div></div>' +
    '<div style="background:var(--bg);padding:10px 12px;border-radius:12px;border:1px solid var(--line);"><div style="font-size:10px;color:var(--muted);font-weight:700;">📱 QRIS MASUK</div><div style="font-size:14.5px;font-weight:800;color:#0284C7;margin-top:2px;">' + rp(totQris) + '</div></div></div>';
  catEl.innerHTML = catsOrder.map((c, idx) => {
    const data = catMap[c];
    const vList = Object.entries(data.vars).sort((a, b) => b[1].qty - a[1].qty);
    const innerRows = vList.length
      ? vList.map(([nm, v]) =>
          '<div style="display:flex;justify-content:space-between;align-items:center;padding:6px 0;border-bottom:1px dashed var(--line);font-size:11.5px;gap:8px;">' +
          '<span style="flex:1;"><strong>' + v.qty + 'x</strong> ' + nm + '</span>' +
          '<strong style="white-space:nowrap;color:var(--roast);">' + rp(v.amt) + '</strong></div>'
        ).join("")
      : '<div style="font-size:11px;color:var(--muted);padding:4px 0;">Belum ada penjualan di kategori ini.</div>';
    return '<div style="background:var(--bg);border:1px solid var(--line);border-radius:13px;padding:10px 12px;margin-bottom:8px;">' +
      '<div onclick="toggleBookCat(' + idx + ')" style="display:flex;justify-content:space-between;align-items:center;cursor:pointer;gap:8px;">' +
      '<div><strong style="font-size:13px;color:var(--espresso);">' + c + '</strong><div style="font-size:11px;color:var(--muted);margin-top:1px;">' + data.qty + ' item terjual</div></div>' +
      '<div style="display:flex;align-items:center;gap:8px;"><strong style="font-size:13px;color:var(--espresso);">' + rp(data.amt) + '</strong><span id="bookCatArr-' + idx + '" style="font-size:14px;color:var(--roast);font-weight:800;">▾</span></div></div>' +
      '<div id="bookCatBody-' + idx + '" style="display:none;margin-top:8px;padding-top:6px;border-top:1px solid var(--line);">' + innerRows + '</div></div>';
  }).join("") +
  '<div style="display:flex;justify-content:space-between;padding:8px 2px 2px;font-size:13.5px;font-weight:800;color:var(--espresso);"><span>TOTAL (' + totQtyAll + ' Item)</span><span>' + rp(totUang) + '</span></div>';
  const histEl = document.getElementById("bookHistoryList");
  if (histEl) {
    const q = String(document.getElementById("bookHistSearch")?.textContent || "").trim().toLowerCase();
    const sortedHist = [...list].sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)).filter(o => {
      if (!q) return true;
      return String(o.orderId || "").toLowerCase().includes(q) ||
             String(o.customerName || "").toLowerCase().includes(q) ||
             String(o.table || "").toLowerCase().includes(q);
    });
    const shown = showAllBookHist ? sortedHist : sortedHist.slice(0, 10);
    histEl.innerHTML = shown.length
      ? shown.map(o =>
          '<div style="display:flex;justify-content:space-between;align-items:center;padding:8px 10px;background:var(--bg);border:1px solid var(--line);border-radius:12px;margin-bottom:6px;gap:8px;">' +
          '<div style="flex:1;min-width:0;">' +
          '<div style="font-size:12px;font-weight:800;color:var(--espresso);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">#' + o.orderId + ' • ' + (o.customerName || 'Pelanggan') + '</div>' +
          '<div style="font-size:10.5px;color:var(--muted);margin-top:2px;">' + o.table + ' • ' + fmtWIB(o.createdAt, true) + ' • <strong>' + (o.method === 'QRIS' ? 'QRIS' : 'Tunai') + '</strong></div>' +
          '<div style="font-size:12px;font-weight:800;color:var(--roast);margin-top:2px;">' + rp(o.total) + '</div></div>' +
          '<button type="button" data-oid="' + o.orderId + '" onclick="openBuyerReceipt(this.dataset.oid)" style="padding:7px 11px;border-radius:10px;border:1.5px solid var(--espresso);background:var(--surface);color:var(--espresso);font-size:11px;font-weight:700;cursor:pointer;white-space:nowrap;flex-shrink:0;">🧾 Cek Struk</button></div>'
        ).join("") +
        (sortedHist.length > 10
          ? '<button type="button" onclick="toggleAllBookHistory()" style="width:100%;margin-top:4px;padding:8px;border-radius:10px;border:1px dashed var(--roast);background:var(--bg);color:var(--roast);font-size:11.5px;font-weight:700;cursor:pointer;">' + (showAllBookHist ? 'Tampilkan Lebih Sedikit' : 'Lihat Semua Transaksi (' + sortedHist.length + ')') + '</button>'
          : '')
      : '<div style="font-size:11.5px;color:var(--muted);padding:8px 0;">Tidak ada riwayat transaksi yang cocok pada filter ini.</div>';
  }
};
window.executeBookCSVDownload = async () => {
  const list = getBookOrders();
  if (!list.length) return showToast("Belum ada data untuk diunduh");

  try {
    if (!window.XLSX) {
      await new Promise((resolve, reject) => {
        const script = document.createElement("script");
        script.src = "./vendor/xlsx.bundle.js";
        script.onload = resolve;
        script.onerror = () => reject(new Error("Library Excel gagal dimuat"));
        document.head.appendChild(script);
      });
    }

    const X = window.XLSX;
    if (!X) throw new Error("Library Excel belum tersedia");

    let total = 0, cash = 0, qris = 0, qty = 0;
    const cats = typeof getAllCategories === "function"
      ? getAllCategories()
      : ["Coffee", "Non-Coffee", "Food", "Angkringan"];

    const catMap = Object.create(null);
    cats.forEach(c => {
      catMap[c] = { q: 0, a: 0, vars: Object.create(null) };
    });

    list.forEach(o => {
      const t = Number(o.total || 0);
      total += t;
      if (o.method === "QRIS") qris += t;
      else cash += t;

      (o.items || []).forEach(it => {
        const q = Number(it.qty || 0);
        const amount = Number(it.price || 0) * q;
        qty += q;

        const name = String(it.name || "").replace(" (Regular)", "");
        const base = name.split(" (")[0].trim();
        const found = MENU_ITEMS.find(m => m.name === base);
        const cat = found && catMap[found.cat]
          ? found.cat : (catMap.Coffee ? "Coffee" : cats[0]);

        if (!cat) return;

        const entry = catMap[cat];
        entry.q += q;
        entry.a += amount;

        if (!entry.vars[name]) entry.vars[name] = { q: 0, a: 0 };
        entry.vars[name].q += q;
        entry.vars[name].a += amount;
      });
    });

    const wb = X.utils.book_new();
    const rupiah = '"Rp" #,##0';

    const titleStyle = {
      font: { bold: true, sz: 15, color: { rgb: "FFFFFF" } },
      fill: { fgColor: { rgb: "493024" } },
      alignment: { vertical: "center" }
    };

    const headerStyle = {
      font: { bold: true, color: { rgb: "FFFFFF" } },
      fill: { fgColor: { rgb: "80563D" } },
      alignment: { vertical: "center", wrapText: true }
    };

    const totalStyle = {
      font: { bold: true, color: { rgb: "234E32" } },
      fill: { fgColor: { rgb: "DCEEDC" } },
      border: { top: { style: "thin", color: { rgb: "78977C" } } }
    };

    function addSheet(name, title, headers, rows, widths, moneyCols) {
      const data = [[title], headers, ...rows];
      const ws = X.utils.aoa_to_sheet(data);
      const last = headers.length - 1;

      ws["!merges"] = [
        { s: { r: 0, c: 0 }, e: { r: 0, c: last } }
      ];
      ws["!cols"] = widths.map(w => ({ wch: w }));
      ws["!rows"] = [{ hpt: 28 }, { hpt: 24 }];

      for (let r = 0; r < data.length; r++) {
        for (let c = 0; c <= last; c++) {
          const addr = X.utils.encode_cell({ r, c });
          if (!ws[addr]) continue;

          const cell = ws[addr];
          const isTotal = r >= 2 && r === data.length - 1;
          cell.s = r === 0 ? titleStyle
            : r === 1 ? headerStyle
            : isTotal ? totalStyle
            : {
                fill: { fgColor: { rgb: r % 2 ? "F7F2EC" : "FFFFFF" } },
                alignment: { vertical: "center" }
              };

          if (r >= 2 && moneyCols.includes(c) && typeof cell.v === "number") {
            cell.z = rupiah;
          }
        }
      }

      if (rows.length > 1) {
        ws["!autofilter"] = {
          ref: X.utils.encode_range({
            s: { r: 1, c: 0 },
            e: { r: data.length - 2, c: last }
          })
        };
      }
      X.utils.book_append_sheet(wb, ws, name);
    }

    addSheet("Ringkasan", "DOUBLE'S COFFEE - PEMBUKUAN",
      ["Keterangan", "Nilai"], [
        ["Periode", String(activeBookPeriod).toUpperCase()],
        ["Waktu unduh (WIB)", fmtWIB(new Date().toISOString(), true)],
        ["Transaksi lunas", list.length],
        ["Jumlah terjual", qty],
        ["Uang masuk Tunai", cash],
        ["Uang masuk QRIS", qris],
        ["GRAND TOTAL UANG MASUK", total]
      ], [32, 30], [1]);

    const catRows = cats.map(c => [c, catMap[c].q, catMap[c].a]);
    catRows.push(["TOTAL KATEGORI", qty, total]);

    addSheet("Rekap Kategori", "REKAP UANG MASUK PER KATEGORI",
      ["Kategori", "Jumlah Terjual", "Total Uang Masuk"],
      catRows, [25, 20, 26], [2]);

    const productRows = [];
    cats.forEach(c => {
      Object.entries(catMap[c].vars)
        .sort((a, b) => b[1].q - a[1].q)
        .forEach(([name, v]) => productRows.push([c, name, v.q, v.a]));
    });
    productRows.push(["TOTAL SELURUH VARIAN", "", qty, total]);

    addSheet("Produk dan Varian", "RINCIAN TERJUAL PER PRODUK & VARIAN",
      ["Kategori", "Produk & Varian", "Jumlah Terjual", "Total Uang"],
      productRows, [27, 40, 20, 25], [3]);

    const sorted = [...list].sort((a, b) =>
      new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
    );

    const transRows = sorted.map((o, i) => [
      i + 1,
      "#" + (o.orderId || ""),
      fmtWIB(o.createdAt, true),
      o.customerName || "Pelanggan",
      String(o.table ?? ""),
      o.method === "QRIS" ? "QRIS" : "Cash / Tunai",
      Number(o.total || 0)
    ]);

    transRows.push(["GRAND TOTAL TRANSAKSI", "", "", "", "", "", total]);

    addSheet("Riwayat Transaksi", "RIWAYAT TRANSAKSI MASUK",
      ["No", "Kode Order", "Waktu (WIB)", "Pemesan", "Meja", "Metode Bayar", "Total Bayar"],
      transRows, [12, 24, 26, 28, 15, 20, 26], [6]);

    const period = String(activeBookPeriod).replace(/[\\/:*?"<>|]/g, "-");
    X.writeFile(wb, "Pembukuan-DoublesCoffee-" + period + ".xlsx");

    try {
      const prev = JSON.parse(localStorage.getItem("dc_exported_ids") || "[]");
      const merged = [...new Set([...prev, ...list.map(o => o.orderId)])];
      localStorage.setItem("dc_exported_ids", JSON.stringify(merged));
    } catch {}

    closeModal();
    showToast("Laporan Excel (.xlsx) berhasil diunduh!");
  } catch (err) {
    showToast("Gagal mengunduh Excel: " + err.message);
  }
};
window.downloadBookCSV = () => {
  const list = getBookOrders();
  if (!list.length) return showToast("Belum ada data transaksi pada periode ini");
  const tot = list.reduce((sum, o) => sum + Number(o.total || 0), 0);
  const fName = "Pembukuan-DoublesCoffee-" + activeBookPeriod + ".xlsx";
  document.getElementById("sheetContent").innerHTML =
    '<div class="sheet-sticky-head"><div class="sheet-head" style="margin-bottom:0;"><h2 style="font-size:16px;">Download Laporan Excel</h2><button class="close-btn" onclick="closeModal()">✕</button></div></div>' +
    '<div class="sheet-scroll-body">' +
    '<div style="background:var(--bg);border:1px solid var(--line);border-radius:14px;padding:12px;margin-bottom:12px;">' +
    '<div style="font-size:11px;color:var(--muted);font-weight:700;">NAMA FILE</div>' +
    '<div style="font-size:12.5px;font-weight:800;color:var(--espresso);margin-top:2px;word-break:break-all;">📄 ' + fName + '</div>' +
    '<div style="display:flex;justify-content:space-between;margin-top:10px;padding-top:8px;border-top:1px dashed var(--line);font-size:12px;"><span>Jumlah Transaksi</span><strong>' + list.length + ' Struk</strong></div>' +
    '<div style="display:flex;justify-content:space-between;margin-top:4px;font-size:12.5px;"><span>Total Uang Masuk</span><strong style="color:#2E7D32;">' + rp(tot) + '</strong></div></div>' +
    '<div style="display:flex;gap:8px;">' +
    '<button type="button" onclick="closeModal()" style="flex:1;padding:12px;border-radius:12px;border:1.5px solid var(--line);background:var(--surface);color:var(--muted);font-weight:700;font-size:13px;cursor:pointer;">Batal</button>' +
    '<button type="button" onclick="executeBookCSVDownload()" style="flex:1.4;padding:12px;border-radius:12px;border:none;background:var(--espresso);color:var(--bg);font-weight:700;font-size:13px;cursor:pointer;">⬇️ Download</button></div></div>';
  showSheetModal(false);
};
window.executePrintBook58mm = async () => {
  const list = getBookOrders();
  let tot = 0, cash = 0, qris = 0, qtyAll = 0;
  const vm = {};

  list.forEach(o => {
    tot += Number(o.total || 0);
    if (o.method === "QRIS") qris += Number(o.total || 0);
    else cash += Number(o.total || 0);

    (o.items || []).forEach(it => {
      const k = String(it.name || "").replace(" (Regular)", "");
      const q = Number(it.qty || 0);
      qtyAll += q;
      if (!vm[k]) vm[k] = { q: 0, a: 0 };
      vm[k].q += q;
      vm[k].a += Number(it.price || 0) * q;
    });
  });

  const W = 384;
  const c = document.createElement("canvas");
  c.width = W;
  c.height = 24000;
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, W, c.height);
  ctx.fillStyle = "#000";
  ctx.textBaseline = "top";

  let y = 12;

  function center(str, size, bold = false) {
    ctx.font = `${bold ? "bold " : ""}${size}px sans-serif`;
    ctx.textAlign = "center";
    ctx.fillText(String(str), W / 2, y, W - 20);
    y += size + 8;
    ctx.textAlign = "left";
  }

  function line(dashed = false) {
    y += 5;
    ctx.beginPath();
    ctx.setLineDash(dashed ? [5, 4] : []);
    ctx.lineWidth = 2;
    ctx.moveTo(12, y);
    ctx.lineTo(W - 12, y);
    ctx.stroke();
    ctx.setLineDash([]);
    y += 10;
  }

  function pair(left, right, bold = false) {
    const size = 21;
    ctx.font = `${bold ? "bold " : ""}${size}px sans-serif`;
    const r = String(right);
    const max = W - 36 - ctx.measureText(r).width;
    const words = String(left).split(/\s+/);
    const lines = [];
    let current = "";

    for (const word of words) {
      const next = current ? current + " " + word : word;
      if (current && ctx.measureText(next).width > max) {
        lines.push(current);
        current = word;
      } else current = next;
    }
    if (current) lines.push(current);

    ctx.textAlign = "left";
    lines.forEach((l, i) => {
      ctx.fillText(l, 12, y + i * 27, max);
    });
    ctx.textAlign = "right";
    ctx.fillText(r, W - 12, y);
    ctx.textAlign = "left";
    y += Math.max(1, lines.length) * 27 + 4;
  }

  center("DOUBLE'S COFFEE", 30, true);
  center("REKAP TUTUP KASIR", 22, true);
  center(String(activeBookPeriod).toUpperCase(), 20);
  line();

  pair("Waktu Cetak", fmtWIB(new Date().toISOString(), true));
  pair("Transaksi Lunas", list.length + " Struk");
  pair("Uang Tunai", rp(cash));
  pair("Uang QRIS", rp(qris));

  line(true);
  ctx.font = "bold 21px sans-serif";
  ctx.fillText("RINCIAN TERJUAL PER VARIAN", 12, y);
  y += 34;

  const entries = Object.entries(vm).sort((a,b) => b[1].q - a[1].q);
  if (!entries.length) {
    ctx.font = "21px sans-serif";
    ctx.fillText("Belum ada penjualan", 12, y);
    y += 30;
  }

  entries.forEach(([k,v]) => {
    pair(v.q + "x " + k, rp(v.a));
  });

  line();
  pair("TOTAL (" + qtyAll + "x)", rp(tot), true);
  line();
  y += 4;
  center("-Created by G & Designed by M.A.Y-", 18);

  const h = Math.min(c.height, y + 64);
  const pixels = ctx.getImageData(0, 0, W, h).data;
  const bytes = W / 8;
  const out = new Uint8Array(8 + bytes * h);

  out.set([0x1D, 0x76, 0x30, 0,
    bytes & 255, bytes >> 8, h & 255, h >> 8]);

  for (let yy = 0; yy < h; yy++) {
    for (let x = 0; x < W; x++) {
      const k = (yy * W + x) * 4;
      if (pixels[k] < 128) {
        out[8 + yy * bytes + (x >> 3)] |= 0x80 >> (x & 7);
      }
    }
  }

  closeModal();
  try {
    await DCPrinter.printText(out);
  } catch (err) {
    alert("Gagal mencetak: " + err.message);
  }
};

window.printBookClosing58mm = () => {
  const list = getBookOrders();
  let tot = 0, cash = 0, qris = 0, qty = 0;
  const cats = new Map();
  const products = new Map();

  const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;",
    '"': "&quot;", "'": "&#39;"
  }[c]));

  list.forEach(o => {
    const total = Number(o.total || 0);
    tot += total;
    if (o.method === "QRIS") qris += total;
    else if (o.method === "TUNAI") cash += total;

    (o.items || []).forEach(i => {
      const n = Number(i.qty || 0);
      const amount = Number(i.price || 0) * n;
      const name = String(i.name || "Produk");
      const cat = String(i.category || i.cat || "Lainnya");
      qty += n;

      const c = cats.get(cat) || {qty: 0, amount: 0};
      c.qty += n;
      c.amount += amount;
      cats.set(cat, c);

      const item = products.get(name) || {qty: 0, amount: 0};
      item.qty += n;
      item.amount += amount;
      products.set(name, item);
    });
  });

  const labels = {
    today: "Hari ini", "7d": "7 hari terakhir",
    month: "Bulan ini", all: "Semua transaksi",
    custom: "Tanggal custom"
  };

  const period = labels[activeBookPeriod] || activeBookPeriod;
  const customDate = activeBookPeriod === "custom"
    ? document.getElementById("bookDateInp")?.value || ""
    : "";

  const row = (label, value) =>
    `<div style="display:flex;justify-content:space-between;gap:12px;padding:7px 0;border-bottom:1px dashed #ded4c9;font-size:13px;">
      <span>${esc(label)}</span><strong>${esc(value)}</strong>
    </div>`;

  const section = label =>
    `<div style="font-size:11px;letter-spacing:1px;font-weight:800;color:#805638;margin:18px 0 4px;">${label}</div>`;

  const catRows = [...cats.entries()].map(([name, v]) =>
    row(name + " (" + v.qty + " item)", rp(v.amount))
  ).join("");

  const productRows = [...products.entries()]
    .sort((a,b) => b[1].qty - a[1].qty)
    .map(([name, v]) => row(v.qty + "x " + name, rp(v.amount)))
    .join("");

  document.getElementById("sheetContent").innerHTML = `
    <div class="sheet-sticky-head">
      <div class="sheet-head" style="margin-bottom:0;">
        <h2 style="font-size:16px;">Struk Pembukuan</h2>
        <button class="close-btn" onclick="closeModal()">✕</button>
      </div>
    </div>
    <div class="sheet-scroll-body">
      <div style="background:#fffaf4;color:#302017;border:1px solid #dfd2c4;border-radius:18px;padding:18px;">
        <div style="text-align:center;border-bottom:2px solid #805638;padding-bottom:14px;">
          <img src="logo1.jpg" style="width:58px;height:58px;object-fit:cover;border-radius:50%;margin-bottom:6px;">
          <div style="font-family:Georgia,serif;font-size:21px;font-weight:800;">DOUBLE'S COFFEE</div>
          <div style="font-size:11px;letter-spacing:1.5px;color:#805638;font-weight:700;margin-top:4px;">REKAP PEMBUKUAN</div>
          <div style="font-size:11px;color:#806b5c;margin-top:7px;">${esc(fmtWIB(new Date().toISOString(), true))}</div>
        </div>

        <div style="background:#efe4d6;border-radius:12px;padding:12px;margin:12px 0;text-align:center;">
          <div style="font-size:11px;color:#805638;font-weight:700;">TOTAL OMZET</div>
          <div style="font-size:26px;font-weight:800;color:#392417;">${rp(tot)}</div>
        </div>

        ${section("INFORMASI REKAP")}
        ${row("Periode", period)}
        ${customDate ? row("Tanggal", customDate) : ""}
        ${row("Jumlah transaksi", list.length)}
        ${row("Item terjual", qty)}

        ${section("METODE PEMBAYARAN")}
        ${row("Tunai", rp(cash))}
        ${row("QRIS", rp(qris))}

        ${section("PENJUALAN PER KATEGORI")}
        ${catRows || '<p>Belum ada penjualan.</p>'}

        ${section("RINCIAN PRODUK")}
        ${productRows || '<p>Belum ada produk terjual.</p>'}

        <div style="text-align:center;font-size:10px;color:#805638;margin-top:18px;border-top:1px dashed #b8a08c;padding-top:10px;">
          Double's Coffee<br>
          Created by G &amp; Designed by M.A.Y
        </div>
      </div>
      <div style="display:flex;gap:8px;margin-top:12px;">
        <button class="btn-primary" style="flex:1;margin:0;" onclick="closeModal()">Tutup</button>
        <button class="btn-primary" style="flex:1.6;margin:0;" onclick="executePrintBook58mm()">Cetak Struk</button>
      </div>
    </div>`;
  showSheetModal(false);
};

window.resetBookSalesData = async () => {
  const pin = String(document.getElementById("bookResetPinInp")?.textContent || "").trim();
  if (!pin || pin !== String(ADMIN_PIN)) return showToast("Passcode kasir salah!");
  await set(ref(db, "orders"), null);
  localStorage.removeItem("dc_my_orders");
  allOrdersCache = [];
  document.getElementById("bookResetPinInp").textContent = "";
  renderMenu(); renderBookkeeping();
  if (typeof renderBestSellerPanel === "function") renderBestSellerPanel();
  if (typeof renderKasirOrders === "function") renderKasirOrders();
  showToast("✅ Semua data penjualan berhasil di-reset ke 0!");
};

let DEV_TEST_MODE = true;
onValue(ref(db, "settings/devTestMode"), (snap) => {
  if (snap.val() !== null) DEV_TEST_MODE = Boolean(snap.val());
  if (typeof renderDevTestPanel === "function") renderDevTestPanel();
});
window.renderDevTestPanel = () => {
  if (typeof refreshNotifToolStatus === 'function') refreshNotifToolStatus();
  const btn = document.getElementById("devTestToggleBtn");
  const desc = document.getElementById("devTestStatusDesc");
  const wrap = document.getElementById("devTestToolsWrap");
  if (btn) {
    btn.textContent = DEV_TEST_MODE ? "AKTIF" : "NONAKTIF";
    btn.style.background = DEV_TEST_MODE ? "#16A34A" : "#9E8E82";
    btn.style.color = "#FFF";
  }
  if (desc) {
    desc.textContent = DEV_TEST_MODE
      ? "Alat simulasi & reset aktif untuk pengujian."
      : "Alat uji coba disembunyikan (Mode Operasional Kafe).";
  }
  if (wrap) wrap.style.display = DEV_TEST_MODE ? "block" : "none";
};
window.toggleDevTestMode = async () => {
  const next = !DEV_TEST_MODE;
  await set(ref(db, "settings/devTestMode"), next);
  DEV_TEST_MODE = next;
  renderDevTestPanel();
  showToast(next ? "Mode Alat Test DIAKTIFKAN" : "Mode Alat Test DINONAKTIFKAN");
};
window.simApproveLatestQris = async () => {
  if (!DEV_TEST_MODE) return showToast("Aktifkan Mode Alat Test dulu");
  const pend = (allOrdersCache || []).find(o => o.status === "PENDING");
  if (!pend) return showToast("Tidak ada pesanan PENDING untuk disimulasikan");
  await changeOrderStatus(pend.orderId, "LUNAS");
};
window.simGenerateSampleOrders = async () => {
  if (!DEV_TEST_MODE) return showToast("Aktifkan Mode Alat Test dulu");
  const cats = ["Coffee", "Non-Coffee", "Food", "Angkringan"];
  const now = Date.now();
  let created = 0;
  for (let cIdx = 0; cIdx < cats.length; cIdx++) {
    const sampleItem = MENU_ITEMS.find(m => m.cat === cats[cIdx]);
    if (!sampleItem) continue;
    const oid = "DC-T" + String(now + cIdx).slice(-5);
    const qty = 6;
    const tot = getEffectivePrice(sampleItem) * qty;
    await set(ref(db, "orders/" + oid), {
      orderId: oid,
      customerName: "Tester " + cats[cIdx],
      table: "Meja 0" + (cIdx + 1),
      items: [{ name: sampleItem.name + (sampleItem.noOpt ? " (Regular)" : " (Ice, Normal Sugar)"), qty, price: getEffectivePrice(sampleItem) }],
      note: "Data uji coba",
      method: cIdx % 2 === 0 ? "TUNAI" : "QRIS",
      subtotal: tot,
      uniqueCode: 0,
      total: tot,
      cashPaid: tot,
      cashChange: 0,
      status: "SELESAI",
      createdAt: new Date(now - cIdx * 60000).toISOString()
    });
    created++;
  }
  showToast("✅ " + created + " transaksi contoh (24 item) berhasil dibuat!");
};
window.runResetBookkeepingData = async () => {
  if (!DEV_TEST_MODE) return showToast("Aktifkan Mode Alat Test dulu");
  const inp = document.getElementById("bookkeepingResetPinInp");
  const pin = String(inp ? inp.value : "").trim();
  if (!pin || pin !== String(ADMIN_PIN)) return showToast("Passcode kasir salah!");
  try {
    await set(ref(db, "orders"), null);
    if (Array.isArray(MENU_ITEMS)) {
      for (const m of MENU_ITEMS) {
        m.sold = 0;
        if (m.id) await set(ref(db, "menus/" + m.id + "/sold"), 0);
      }
    }
    localStorage.removeItem("dc_my_orders");
    allOrdersCache = [];
    if (inp) { if (inp.value !== undefined) inp.value = ""; else inp.textContent = ""; }
    if (typeof renderOrders === "function") renderOrders();
    if (typeof renderMenus === "function") renderMenus();
    if (typeof renderAdminMenus === "function") renderAdminMenus();
    if (typeof renderPembukuan === "function") renderPembukuan();
    showToast("✅ Data pembukuan, transaksi & angka terjual berhasil direset ke 0!");
  } catch (err) {
    showToast("Gagal mereset pembukuan: " + (err && err.message ? err.message : "Coba lagi"));
  }
};

window.runTestResetAllData = async () => {
  if (!DEV_TEST_MODE) return showToast("Aktifkan Mode Alat Test dulu");
  const pin = String(document.getElementById("testResetPinInp")?.textContent || "").trim();
  if (!pin || pin !== String(ADMIN_PIN)) return showToast("Passcode kasir salah!");
  await set(ref(db, "orders"), null);
  localStorage.removeItem("dc_my_orders");
  allOrdersCache = [];
  forceBackupTestMode = false;
  backupBannerMode = "";
  document.getElementById("testResetPinInp").textContent = ""; showAllBookHist = false; const hs = document.getElementById("bookHistSearch"); if (hs) hs.textContent = "";
  renderMenu();
  if (typeof renderBackupReminders === "function") renderBackupReminders();
  if (typeof renderBookkeeping === "function") renderBookkeeping();
  if (typeof renderBestSellerPanel === "function") renderBestSellerPanel();
  if (typeof renderKasirOrders === "function") renderKasirOrders();
  showToast("✅ Semua data penjualan & terjual berhasil di-reset ke 0!");
};

  if (sub === "help" && typeof initMayBot === "function") initMayBot();
  if (sub === "storage" && typeof renderStorageManager === "function") renderStorageManager();
  if (sub === "test" && typeof renderDevTestPanel === "function") renderDevTestPanel();
  if (sub === "book" && typeof renderBookkeeping === "function") renderBookkeeping();
  if (sub === "bestseller" && typeof renderBestSellerPanel === "function") renderBestSellerPanel();
  if (sub === "promo" && typeof renderPromoManager === "function") renderPromoManager();
  if (sub === "menu" && typeof renderAdminMenuManager === "function") {
    if (typeof renderDynamicCategoryUI === "function") renderDynamicCategoryUI();
    resetMenuForm();
    renderAdminMenuManager();
  }
};

let pendingCustomVars = [];
window.renderCustomVarChips = () => {
  const box = document.getElementById("customVarList");
  if (!box) return;
  box.innerHTML = pendingCustomVars.map((v, i) =>
    '<span style="display:inline-flex;align-items:center;gap:6px;padding:5px 10px;border-radius:999px;background:var(--espresso);color:var(--bg);font-size:11.5px;font-weight:700;">' +
    v + '<button type="button" onclick="removeCustomVarChip(' + i + ')" style="background:none;border:none;color:var(--bg);font-weight:800;cursor:pointer;font-size:12px;padding:0 2px;">✕</button></span>'
  ).join("");
};
function flushCustomVarInput() {
  const inp = document.getElementById("customVarInp");
  const raw = String(inp?.textContent || "").trim();
  if (!raw) return 0;
  let added = 0;
  raw.split(",").map(s => s.trim()).filter(Boolean).forEach(v => {
    if (!pendingCustomVars.includes(v)) { pendingCustomVars.push(v); added++; }
  });
  if (inp) inp.textContent = "";
  renderCustomVarChips();
  return added;
}
window.addCustomVarChip = () => {
  const n = flushCustomVarInput();
  if (!n) return showToast("Ketik nama varian dulu");
  showToast("✓ " + n + " varian ditambahkan");
};
window.removeCustomVarChip = (idx) => {
  pendingCustomVars.splice(idx, 1);
  renderCustomVarChips();
};
document.addEventListener("touchstart", (e) => {
  const el = e.target.closest("#gearSub-menu button, #gearSub-menu label, #gearSub-menu [onclick]");
  if (!el) return;
  el.classList.add("tap-lit");
  setTimeout(() => el.classList.remove("tap-lit"), 120);
}, { passive: true });
let pendingMenuPhotoData = "", admMenuQuery = "", forceResetPhotoToSvg = false;
window.clearMenuPhoto = () => {
  const clrBtn = document.querySelector('[onclick*="clearMenuPhoto"]');
  if (clrBtn) { clrBtn.style.transform = "scale(0.9)"; setTimeout(() => { clrBtn.style.transform = ""; }, 130); }
  pendingMenuPhotoData = "";
  forceResetPhotoToSvg = true;
  const fEl = document.getElementById("menuPhotoInp");
  if (fEl) fEl.value = "";
  const nm = document.getElementById("menuNameInp")?.textContent.trim() || "Foto";
  const pv = document.getElementById("menuPhotoPreview");
  if (pv) {
    pv.src = svgThumb("#E6D8C8", nm.slice(0, 14));
    pv.style.transform = "scale(0.9)";
    setTimeout(() => { pv.style.transform = "scale(1)"; }, 140);
  }
  showToast("Foto dihapus • Klik Simpan Menu untuk menerapkan");
};
window.previewMenuPhoto = (inp) => {
  const file = inp.files && inp.files[0];
  if (!file) return;
  const r = new FileReader();
  r.onload = (e) => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement("canvas");
      c.width = 360; c.height = 360;
      const ctx = c.getContext("2d");
      const ms = Math.min(img.width, img.height);
      ctx.drawImage(img, (img.width - ms) / 2, (img.height - ms) / 2, ms, ms, 0, 0, 360, 360);
      pendingMenuPhotoData = c.toDataURL("image/jpeg", 0.8); forceResetPhotoToSvg = false;
      const pv = document.getElementById("menuPhotoPreview");
      if (pv) pv.src = pendingMenuPhotoData;
      showToast("Foto siap disimpan!");
    };
    img.src = e.target.result;
  };
  r.readAsDataURL(file);
};

window.toggleMenuCatDrop = () => {
  const d = document.getElementById("menuCatDrop");
  if (d) d.style.display = d.style.display === "block" ? "none" : "block";
};
window.pickMenuCat = (val) => {
  const inp = document.getElementById("menuCatInp");
  const lbl = document.getElementById("menuCatLabel");
  const d = document.getElementById("menuCatDrop");
  if (inp) inp.value = val;
  if (lbl) lbl.textContent = val;
  if (d) d.style.display = "none";
  document.querySelectorAll(".mcat-opt").forEach(el => {
    const act = el.dataset.val === val;
    el.style.background = act ? "var(--espresso)" : "var(--surface)";
    el.style.color = act ? "var(--bg)" : "var(--ink)";
  });
};
window.resetMenuForm = () => {
  pendingMenuPhotoData = ""; forceResetPhotoToSvg = false; pendingCustomVars = []; if (document.getElementById("customVarInp")) document.getElementById("customVarInp").textContent = ""; renderCustomVarChips();
  if (document.getElementById("editMenuId")) document.getElementById("editMenuId").value = "";
  if (document.getElementById("menuFormTitle")) document.getElementById("menuFormTitle").textContent = "Tambah Menu Baru";
  if (document.getElementById("menuNameInp")) document.getElementById("menuNameInp").textContent = "";
  if (document.getElementById("menuPriceInp")) document.getElementById("menuPriceInp").textContent = "";
  pickMenuCat("Coffee");
  if (document.getElementById("menuOptToggle")) document.getElementById("menuOptToggle").checked = true;
  if (document.getElementById("menuPhotoInp")) document.getElementById("menuPhotoInp").value = "";
  if (document.getElementById("menuPhotoPreview")) document.getElementById("menuPhotoPreview").src = svgThumb("#E6D8C8", "Foto");
  if (document.getElementById("cancelEditMenuBtn")) document.getElementById("cancelEditMenuBtn").style.display = "none";
};

window.editMenuItem = (id) => {
  const m = MENU_ITEMS.find(x => x.id === id);
  if (!m) return;
  pendingMenuPhotoData = ""; forceResetPhotoToSvg = false;
  document.getElementById("editMenuId").value = m.id;
  document.getElementById("menuFormTitle").textContent = "Edit Menu: " + m.name;
  document.getElementById("menuNameInp").textContent = m.name;
  document.getElementById("menuPriceInp").textContent = String(m.price);
  pickMenuCat(m.cat || "Coffee");
  document.getElementById("menuOptToggle").checked = !m.noOpt;
  pendingCustomVars = Array.isArray(m.customVars) ? [...m.customVars] : [];
  renderCustomVarChips();
  document.getElementById("menuPhotoPreview").src = m.img || svgThumb("#E6D8C8", m.name);
  document.getElementById("cancelEditMenuBtn").style.display = "block";
  document.getElementById("menuEditorCard")?.scrollIntoView({ behavior: "smooth", block: "start" });
};

window.saveMenuItem = async () => {
  const editId = document.getElementById("editMenuId")?.value.trim();
  const name = document.getElementById("menuNameInp")?.textContent.trim();
  const price = Number(String(document.getElementById("menuPriceInp")?.textContent || "").replace(/\D/g, ""));
  const cat = document.getElementById("menuCatInp")?.value || "Coffee";
  const useOpt = Boolean(document.getElementById("menuOptToggle")?.checked);
  flushCustomVarInput();
  if (!name) return showToast("Mohon isi nama menu dulu");
  if (!price || price < 500) return showToast("Mohon isi harga menu yang valid");
  const existing = editId ? MENU_ITEMS.find(x => x.id === editId) : null;
  const id = editId || ("m_" + Date.now().toString().slice(-6));
  const img = pendingMenuPhotoData || (forceResetPhotoToSvg || !existing ? svgThumb("#E6D8C8", name.slice(0, 14)) : existing.img);
  const createdAt = existing?.createdAt || (editId ? 0 : Date.now());
  const payload = { id, name, price, cat, noOpt: !useOpt, img, customVars: [...pendingCustomVars], createdAt };
  if (existing && existing.defTemp) payload.defTemp = existing.defTemp;
  await set(ref(db, "menus/" + id), payload);
  showToast(editId ? "Perubahan menu disimpan!" : "Menu baru ditambahkan!");
  resetMenuForm();
};

window.execDeleteMenuItem = async (id) => {
  closeModal();
  await set(ref(db, "menus/" + id), null);
  showToast("🗑️ Menu berhasil dihapus");
};
window.deleteMenuItem = (id, name) => {
  document.getElementById("sheetContent").innerHTML =
    '<div class="sheet-sticky-head"><div class="sheet-head" style="margin-bottom:0;"><h2 style="font-size:16px;">Konfirmasi Hapus Menu</h2><button class="close-btn" onclick="closeModal()">✕</button></div></div>' +
    '<div class="sheet-scroll-body">' +
    '<p style="font-size:12.5px;color:var(--muted);margin-bottom:14px;">Yakin ingin menghapus menu <strong style="color:var(--espresso);">' + name + '</strong> dari daftar kafe?</p>' +
    '<div style="display:flex;gap:8px;">' +
    '<button type="button" onclick="closeModal()" style="flex:1;padding:12px;border-radius:12px;border:1.5px solid var(--line);background:var(--surface);color:var(--muted);font-weight:700;font-size:13px;cursor:pointer;">Batal</button>' +
    '<button type="button" data-mid="' + id + '" onclick="execDeleteMenuItem(this.dataset.mid)" style="flex:1.4;padding:12px;border-radius:12px;border:none;background:#C62828;color:#FFF;font-weight:700;font-size:13px;cursor:pointer;">🗑️ Ya, Hapus</button></div></div>';
  showSheetModal(false);
};

window.renderAdminMenuManager = (filterTxt) => {
  if (typeof filterTxt === "string") admMenuQuery = filterTxt.trim().toLowerCase();
  const box = document.getElementById("adminMenuList");
  if (!box) return;
  const catRank = { "Coffee": 1, "Non-Coffee": 2, "Food": 3, "Angkringan": 4 };
  const isNewRank = (x) => Number(x.createdAt || 0) || (String(x.id || "").startsWith("m_") ? 1 : 0);
  let list = [...MENU_ITEMS].sort((a, b) => (isNewRank(b) - isNewRank(a)) || (catRank[a.cat] || 9) - (catRank[b.cat] || 9) || (a.id || "").localeCompare(b.id || ""));
  if (admMenuQuery) list = list.filter(m => (m.name || "").toLowerCase().includes(admMenuQuery) || (m.cat || "").toLowerCase().includes(admMenuQuery));
  box.innerHTML = list.map(m => {
    const safeName = String(m.name || "").replace(/'/g, "");
    const cvList = (!m.noOpt && Array.isArray(m.customVars) && m.customVars.length) ? " • + " + m.customVars.join(", ") : "";
    const optLbl = (m.noOpt ? "⚡ Langsung masuk keranjang" : "🧊 Pakai pilihan varian") + cvList;
    return '<div class="ord-card" style="display:flex;gap:10px;align-items:center;padding:10px;">' +
      '<img src="' + m.img + '" style="width:48px;height:48px;border-radius:10px;object-fit:cover;flex-shrink:0;" />' +
      '<div style="flex:1;min-width:0;">' +
      '<div style="font-size:13px;font-weight:700;color:var(--espresso);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + m.name + '</div>' +
      '<div style="font-size:11.5px;font-weight:700;color:var(--roast);">' + rp(m.price) + ' • ' + m.cat + '</div>' +
      '<div style="font-size:10px;color:var(--muted);">' + optLbl + '</div>' +
      '</div>' +
      '<div style="display:flex;gap:5px;flex-shrink:0;">' +
      '<button type="button" class="obtn obtn-out" style="padding:6px 10px;font-size:11px;" onclick="editMenuItem(\'' + m.id + '\')">Edit</button>' +
      '<button type="button" class="obtn" style="padding:6px 9px;font-size:11px;background:#FFEBEE;color:#C62828;" onclick="deleteMenuItem(\'' + m.id + '\',\'' + safeName + '\')">✕</button>' +
      '</div></div>';
  }).join("");
};

window.switchAdmTab = (tab, el) => {
  activeAdmTab = tab;
  document.querySelectorAll(".adm-panel").forEach(p => p.classList.remove("active"));
  document.querySelectorAll(".adm-tab-btn").forEach(b => b.classList.remove("active"));
  document.getElementById("admPanel-" + tab).classList.add("active");
  el.classList.add("active");
  const lbl = document.getElementById("topRightLabel"), cnt = document.getElementById("topCountText");
  if (lbl) lbl.textContent = tab === "masuk" ? "Pesanan Masuk" : (tab === "antrean" ? "Antrean ACC" : (tab === "proses" ? "Pesanan Diproses" : "Pesanan Selesai"));
  if (cnt && window.tabCounts) cnt.textContent = String(window.tabCounts[tab] ?? 0);
};

let enteredPin = "", lockTimer = null;
function updateDots() { document.querySelectorAll("#iosDots .ios-dot").forEach((d, i) => d.classList.toggle("filled", i < enteredPin.length)); }
function checkLockState() {
  const sub = document.getElementById("pinSubText"), pad = document.querySelector(".ios-pad");
  const rem = Math.ceil((parseInt(localStorage.getItem("dc_pin_lock_until") || "0", 10) - Date.now()) / 1000);
  if (rem > 0) {
    if (pad) { pad.style.opacity = "0.35"; pad.style.pointerEvents = "none"; }
    if (sub) { sub.style.color = "#C62828"; sub.textContent = `Terkunci • Coba lagi ${String(Math.floor(rem/60)).padStart(2,"0")}:${String(rem%60).padStart(2,"0")}`; }
    return true;
  }
  if (pad) { pad.style.opacity = "1"; pad.style.pointerEvents = "auto"; }
  if (sub) { sub.style.color = "var(--muted)"; sub.textContent = "Akses Kasir Double's Coffee"; }
  return false;
}
window.openAdminFloat = () => {
  document.getElementById("reopenAdminBtn").style.display = "none";
  if (sessionStorage.getItem("dc_unlocked") === "1") { document.getElementById("adminFloat").classList.add("open"); return; }
  enteredPin = ""; updateDots(); document.getElementById("pinFloat").classList.add("open");
  checkLockState();
  if (!lockTimer) lockTimer = setInterval(() => { if (!checkLockState()) { clearInterval(lockTimer); lockTimer = null; } }, 1000);
};
window.tapPin = (el, d) => {
  pressPin(d);
};
window.tapDelPin = (el) => {
  delPin();
};
const welcomeAudio = new Audio("musik3.mp3?v=197");
welcomeAudio.preload = "auto";
welcomeAudio.volume = 1.0;
function playWelcomeSound() {
  try {
    welcomeAudio.muted = false;
    welcomeAudio.volume = 1.0;
    welcomeAudio.currentTime = 0;
    welcomeAudio.play().catch(() => {});
  } catch (e) {}
}
window.pressPin = (d) => {
  if (checkLockState() || enteredPin.length >= 4) return;
  enteredPin += d; updateDots();
  if (enteredPin.length === 4) {
    try { welcomeAudio.muted = true; welcomeAudio.play().then(() => { welcomeAudio.pause(); welcomeAudio.currentTime = 0; welcomeAudio.muted = false; }).catch(() => {}); } catch (e) {}
    setTimeout(() => {
    if (enteredPin === CURRENT_PIN) {
      localStorage.removeItem("dc_pin_fails"); localStorage.removeItem("dc_pin_lock_until");
      sessionStorage.setItem("dc_unlocked", "1");
      try { if (screen.orientation && screen.orientation.lock) screen.orientation.lock("landscape").catch(()=>{}); } catch(e) {}
      if (typeof window.runDualIntroLoader === "function") {
        window.runDualIntroLoader(() => {
          document.documentElement.classList.remove("is-admin-boot");
          document.documentElement.classList.add("pos-landscape-active");
          document.getElementById("pinFloat").classList.remove("open");
          document.getElementById("adminFloat").classList.remove("open");
          playWelcomeSound(); showToast("Selamat datang, Kasir Double's Coffee");
        });
      } else {
        document.documentElement.classList.remove("is-admin-boot");
        document.getElementById("pinFloat").classList.remove("open");
        document.getElementById("adminFloat").classList.remove("open");
        playWelcomeSound(); showToast("Selamat datang, Kasir Double's Coffee");
      }
    } else {
      const fails = parseInt(localStorage.getItem("dc_pin_fails") || "0", 10) + 1;
      localStorage.setItem("dc_pin_fails", String(fails));
      const dots = document.getElementById("iosDots"); dots.classList.add("shake");
      if (fails === 3) { localStorage.setItem("dc_pin_lock_until", String(Date.now() + 60000)); showToast("Salah 3x! Terkunci 1 menit"); checkLockState(); }
      else if (fails >= 4) { localStorage.setItem("dc_pin_lock_until", String(Date.now() + 600000)); showToast("Passcode salah! Terkunci 10 menit"); checkLockState(); }
      else showToast(`Passcode salah (Percobaan ${fails}/3)`);
      setTimeout(() => { dots.classList.remove("shake"); enteredPin = ""; updateDots(); }, 380);
    }
  }, 140);
  }
};
window.delPin = () => { enteredPin = enteredPin.slice(0, -1); updateDots(); };
window.saveNewPin = async () => {
  const op = document.getElementById("oldAdminPin").value.trim(), np = document.getElementById("newAdminPin").value.trim(), cp = document.getElementById("confirmAdminPin").value.trim();
  if (op !== CURRENT_PIN) return showToast("Passcode lama tidak sesuai");
  if (!/^\d{4}$/.test(np)) return showToast("Passcode baru harus 4 digit angka");
  if (np === op) return showToast("Passcode baru tidak boleh sama");
  if (np !== cp) return showToast("Konfirmasi passcode tidak cocok");
  await set(ref(db, "settings/adminPin"), np);
  document.getElementById("oldAdminPin").value = ""; document.getElementById("newAdminPin").value = ""; document.getElementById("confirmAdminPin").value = "";
  showToast("Passcode baru berhasil disimpan!");
};


let allOrdersCache = [], masukSearchQuery = "";
window.filterMasukList = (val, blurBox = false) => {
  masukSearchQuery = String(val || "").trim().toLowerCase();
  const clr = document.getElementById("masukClearBtn");
  if (clr) clr.style.display = masukSearchQuery ? "flex" : "none";
  if (blurBox) document.getElementById("masukSearchBox")?.blur();
  if (typeof renderKasirOrders === "function") renderKasirOrders();
};
window.clearMasukSearch = () => {
  const box = document.getElementById("masukSearchBox");
  if (box) box.textContent = "";
  filterMasukList("", false);
};

function fmtWIB(iso, full = false) {
  if (!iso) return "";
  const d = new Date(iso);
  const opt = full
    ? { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Jakarta" }
    : { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Asia/Jakarta" };
  return d.toLocaleString("id-ID", opt) + " WIB";
}
function getTodayDateWIB() {
  return new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Jakarta" });
}
function getNextQueueNumber() {
  const today = getTodayDateWIB();
  const todayOrders = allOrdersCache.filter(o => {
    if (!o.createdAt) return false;
    const d = new Date(o.createdAt).toLocaleDateString("en-CA", { timeZone: "Asia/Jakarta" });
    return d === today;
  });
  const used = todayOrders.map(o => Number(o.queueNo || 0));
  const maxQ = used.length ? Math.max(...used) : 0;
  return String(maxQ + 1).padStart(2, "0");
}
function getCurrentServingQueue() {
  const today = getTodayDateWIB();
  const active = allOrdersCache
    .filter(o => (o.status === "DIPROSES" || o.status === "LUNAS") && o.queueNo)
    .filter(o => o.createdAt && new Date(o.createdAt).toLocaleDateString("en-CA", { timeZone: "Asia/Jakarta" }) === today)
    .sort((a, b) => Number(a.queueNo) - Number(b.queueNo));
  const brewing = active.find(o => o.status === "DIPROSES") || active[0];
  return brewing ? String(brewing.queueNo).padStart(2, "0") : null;
}

window.simulateQrPaid = async (orderId) => {
  const qNo = getNextQueueNumber();
  await set(ref(db, `orders/${orderId}/queueNo`), qNo);
  await set(ref(db, `orders/${orderId}/status`), "LUNAS");
  showToast(`QRIS Lunas! Nomor Antrean #${qNo}`);
};

window.changeOrderStatus = async (orderId, newStatus) => {
  const existing = allOrdersCache.find(x => x.orderId === orderId);
  if (newStatus === "LUNAS" || (newStatus === "DIPROSES" && (!existing || !existing.queueNo))) {
    const qNo = getNextQueueNumber();
    await set(ref(db, `orders/${orderId}/queueNo`), qNo);
    masukSearchQuery = "";
  }
  if (newStatus === "DIPROSES") {
    const cashierName = dcGetCashierName();
    if (cashierName) {
      await set(ref(db, `orders/${orderId}/cashierName`), cashierName);
    }
  }
  await set(ref(db, `orders/${orderId}/status`), newStatus);
  if (newStatus === "DIPROSES") {
    const qLabel = existing && existing.queueNo ? `Antrean #${String(existing.queueNo).padStart(2, "0")}` : orderId;
    window.printKitchenReceipt(orderId);
  } else if (newStatus === "SELESAI") {
    showToast("Pesanan selesai disajikan");
    window.printReceiptClean(orderId);
  } else {
    showToast(newStatus === "LUNAS" ? "Lunas • Masuk daftar Antrean ACC" : "Pesanan selesai disajikan");
  }
};

window.openBuyerReceipt = (orderId) => {
  const o = allOrdersCache.find(x => x.orderId === orderId);
  if (o) renderBuyerReceipt(o, false);
};
window.openKasirReceipt = (orderId) => {
  const o = allOrdersCache.find(x => x.orderId === orderId);
  if (o) renderBuyerReceipt(o, true);
};

window.downloadKasirCSV = () => {
  const paid = allOrdersCache.filter(o => o.status === "LUNAS" || o.status === "SELESAI");
  let csv = "OrderID,Waktu,Pemesan,Meja,Metode,Total,Item\n";
  paid.forEach(o => {
    const it = (o.items || []).map(i => `${i.qty}x ${i.name}`).join(" | ");
    csv += `${o.orderId},${o.createdAt},"${o.customerName || 'Pelanggan'}",${o.table},${o.method},${o.total},"${it}"\n`;
  });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  a.download = "pembukuan-doubles-coffee.csv"; a.click();
  showToast("Laporan .CSV berhasil diunduh");
};

onValue(ref(db, "orders"), (snap) => {
  const val = snap.val() || {};
  allOrdersCache = Object.values(val).sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || "")).slice(0, 350);
  const masuk = allOrdersCache.filter(o => o.status === "PENDING");
  const antrean = allOrdersCache.filter(o => o.status === "LUNAS");
  const proses = allOrdersCache.filter(o => o.status === "DIPROSES" || o.status === "DIANTAR");
  const todayStr = getTodayDateWIB();
  const isToday = (iso) => iso && new Date(iso).toLocaleDateString("en-CA", { timeZone: "Asia/Jakarta" }) === todayStr;
  const selesai = allOrdersCache.filter(o => o.status === "SELESAI" && isToday(o.createdAt));
  const allPaidToday = allOrdersCache.filter(o => ["LUNAS", "DIPROSES", "DIANTAR", "SELESAI"].includes(o.status) && isToday(o.createdAt));
  const allPaidEver = allOrdersCache.filter(o => ["LUNAS", "DIPROSES", "DIANTAR", "SELESAI"].includes(o.status));

  let omzet = 0, qrisSum = 0, tunaiSum = 0;
  allPaidToday.forEach(o => {
    const t = Number(o.total || 0); omzet += t;
    if (o.method === "QRIS") qrisSum += t; else tunaiSum += t;
  });
  [["badge-masuk", masuk.length], ["badge-antrean", antrean.length], ["badge-proses", proses.length]].forEach(([id, n]) => {
    const el = document.getElementById(id);
    if (el) { el.textContent = String(n); el.style.display = n > 0 ? "inline-block" : "none"; }
  });
  if (document.getElementById("topOmzetText")) document.getElementById("topOmzetText").textContent = rp(omzet);
  const lbl = document.getElementById("topRightLabel"), cnt = document.getElementById("topCountText");
  window.tabCounts = { masuk: masuk.length, antrean: antrean.length, proses: proses.length, selesai: selesai.length };
  if (lbl && cnt) {
    if (activeAdmTab === "masuk") { lbl.textContent = "Pesanan Masuk"; cnt.textContent = String(masuk.length); }
    else if (activeAdmTab === "antrean") { lbl.textContent = "Antrean ACC"; cnt.textContent = String(antrean.length); }
    else if (activeAdmTab === "proses") { lbl.textContent = "Pesanan Diproses"; cnt.textContent = String(proses.length); }
    else { lbl.textContent = "Pesanan Selesai"; cnt.textContent = String(selesai.length); }
  }

    window.renderKasirOrders = () => {
    const masukAll = allOrdersCache.filter(o => o.status === "PENDING");
    const masukFiltered = masukSearchQuery
      ? masukAll.filter(o => (o.orderId || "").toLowerCase().includes(masukSearchQuery) || (o.customerName || "").toLowerCase().includes(masukSearchQuery))
      : masukAll;

    const pMasuk = document.getElementById("admPanel-masuk");
    if (pMasuk) {
      if (!document.getElementById("masukSearchWrap")) {
        pMasuk.innerHTML = `<div id="masukSearchWrap" style="display:flex;gap:6px;align-items:center;margin-bottom:10px;">
          <div style="position:relative;flex:1;min-width:0;">
            <div id="masukSearchBox" contenteditable="true" role="textbox" class="note-input ce-input" style="margin-top:0;padding-right:32px;" data-placeholder="Ketik kode order / nama..." oninput="filterMasukList(this.textContent)" onkeydown="if(event.keyCode===13){event.preventDefault();filterMasukList(this.textContent,true);}">${masukSearchQuery}</div>
            <button type="button" id="masukClearBtn" onclick="clearMasukSearch()" style="display:${masukSearchQuery ? 'flex' : 'none'};position:absolute;right:8px;top:50%;transform:translateY(-50%);width:22px;height:22px;border-radius:50%;border:none;background:rgba(43,27,18,0.12);color:var(--espresso);font-size:11px;font-weight:700;align-items:center;justify-content:center;cursor:pointer;">✕</button>
          </div>
          <button type="button" onclick="filterMasukList(document.getElementById('masukSearchBox')?.textContent || '', true)" style="height:43px;padding:0 15px;border-radius:12px;border:none;background:var(--espresso);color:var(--bg);font-weight:700;font-size:12.5px;cursor:pointer;flex-shrink:0;">Cari</button>
        </div><div id="masukListWrap"></div>`;
      }
      const listHtml = masukFiltered.length ? masukFiltered.map(o => `<div class="ord-card">
        <div class="ord-top"><span class="ord-id">${o.customerName || "Pelanggan"} (${o.table})</span><span class="ord-badge b-pending">${o.orderId}</span></div>
        <div class="ord-items">${fmtOrdItems(o.items)}</div>
        <div class="ord-meta">${fmtWIB(o.createdAt)} • Catatan: ${o.note || "-"} • <strong>${o.method === 'QRIS' ? 'QRIS: ' : 'Tunai: '}${rp(o.total)}</strong></div>
        <div class="ord-actions"><button class="obtn ${o.method === 'QRIS' ? 'obtn-amber' : 'obtn-green'}" onclick="changeOrderStatus('${o.orderId}', 'LUNAS')">${o.method === 'QRIS' ? `✓ QRIS Masuk / Lunas (${rp(o.total)})` : `✓ Terima Tunai (${rp(o.total)})`}</button></div>
      </div>`).join("") : `<div class="empty-state"><div class="empty-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg></div><h4>${masukSearchQuery ? "Pesanan Tidak Ditemukan" : "Belum Ada Pesanan Masuk"}</h4><p>${masukSearchQuery ? "Periksa kembali kode pesanan atau nama pembeli, lalu tekan Cari." : "Pesanan baru dari pelanggan akan muncul otomatis di sini."}</p></div>`;
      const listWrap = document.getElementById("masukListWrap");
      if (listWrap) listWrap.innerHTML = listHtml;
    }

    const antreanSorted = allOrdersCache
      .filter(o => o.status === "LUNAS")
      .sort((a, b) => Number(a.queueNo || 999) - Number(b.queueNo || 999));

    const pAntrean = document.getElementById("admPanel-antrean");
    if (pAntrean) {
      pAntrean.innerHTML = antreanSorted.length ? antreanSorted.map(o => `<div class="ord-card">
        <div class="ord-top">
          <span class="ord-id"><span style="background:var(--roast);color:#FFF;padding:2px 7px;border-radius:6px;margin-right:6px;font-size:11px;">Antrean #${o.queueNo || "-"}</span>${o.customerName || "Pelanggan"} (${o.table})</span>
          <span class="ord-badge b-pending">MENUNGGU ACC</span>
        </div>
        <div class="ord-items">${fmtOrdItems(o.items)}</div>
        <div class="ord-meta">${fmtWIB(o.createdAt)} • ${o.orderId} • Catatan: ${o.note || "-"} • <strong>LUNAS (${o.method})</strong></div>
        <div class="ord-actions">
          <button class="obtn obtn-green" onclick="changeOrderStatus('${o.orderId}', 'DIPROSES')">▶ ACC & Cetak Tiket Dapur</button>
        </div>
      </div>`).join("") : `<div class="empty-state"><div class="empty-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg></div><h4>Antrean ACC Kosong</h4><p>Pesanan yang sudah dibayar lunas akan berbaris di sini sebelum di-ACC barista.</p></div>`;
    }

    const prosesSorted = allOrdersCache
      .filter(o => o.status === "DIPROSES" || o.status === "DIANTAR")
      .sort((a, b) => Number(a.queueNo || 999) - Number(b.queueNo || 999));

    const pProses = document.getElementById("admPanel-proses");
    if (pProses) {
      pProses.innerHTML = prosesSorted.length ? prosesSorted.map(o => `<div class="ord-card">
        <div class="ord-top">
          <span class="ord-id"><span style="background:var(--espresso);color:var(--bg);padding:2px 7px;border-radius:6px;margin-right:6px;font-size:11px;">Antrean #${o.queueNo || "-"}</span>${o.customerName || "Pelanggan"} (${o.table})</span>
          <span class="ord-badge b-lunas">${o.status === 'DIANTAR' ? 'DIANTAR' : 'DIRACIK'}</span>
        </div>
        <div class="ord-items">${fmtOrdItems(o.items)}</div>
        <div class="ord-meta">${fmtWIB(o.createdAt)} • ${o.orderId} • Catatan: ${o.note || "-"} • <strong>${o.method} (${rp(o.total)})</strong></div>
        <div class="ord-actions">
          <button class="obtn obtn-out" style="flex:0.85;" onclick="openKasirReceipt('${o.orderId}')">🖨️ Cetak</button>
          <button class="obtn obtn-out" style="flex:0.85;" onclick="openKasirReceipt('${o.orderId}')">👁️ Struk</button>
          <button class="obtn obtn-dark" style="flex:1.3;" onclick="changeOrderStatus('${o.orderId}', 'SELESAI')">✓ Selesai</button>
        </div>
      </div>`).join("") : `<div class="empty-state"><div class="empty-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18 8h1a4 4 0 0 1 0 8h-1"/><path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/></svg></div><h4>Antrean Barista Kosong</h4><p>Pesanan yang sudah lunas dan sedang diracik akan tampil berurutan di sini.</p></div>`;
    }
  };
  renderKasirOrders();
  renderMenu();
  if (typeof renderBackupReminders === "function") renderBackupReminders();

  const pSelesai = document.getElementById("admPanel-selesai");
  if (pSelesai) {
    pSelesai.innerHTML = selesai.length ? selesai.map(o => `<div class="ord-card">
      <div class="ord-top"><span class="ord-id">${o.customerName || "Pelanggan"} (${o.table})</span><span class="ord-badge b-selesai">SELESAI</span></div>
      <div class="ord-items">${fmtOrdItems(o.items)}</div>
      <div class="ord-meta">${fmtWIB(o.createdAt)} • ${o.orderId} • ${o.method} • <strong>${rp(o.total)}</strong></div>
      <div class="ord-actions"><button class="obtn obtn-out" style="width:100%;" onclick="openKasirReceipt('${o.orderId}')">Lihat & Cetak Struk</button></div>
    </div>`).join("") : `<div class="empty-state"><div class="empty-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg></div><h4>Belum Ada Transaksi Selesai</h4><p>Riwayat pesanan tuntas dan cetak struk tersimpan di sini.</p></div>`;
  }

  window.bookFilterDate = window.bookFilterDate || "";
  window.setBookDate = (val) => { window.bookFilterDate = val; renderBookkeeping(); };
  window.renderBookkeeping = () => {
    window.bookFilterDate = window.bookFilterDate || "";
  window.setBookDate = (val) => { window.bookFilterDate = val; renderBookkeeping(); };
  window.renderBookkeeping = () => {
    const gBook = document.getElementById("gearSub-book");
    if (!gBook) return;
    const dates = allPaidEver.map(o => o.createdAt).filter(Boolean).sort();
    const firstDate = dates.length ? fmtWIB(dates[0], true).split(",")[0] : "-";
    const lastDate = dates.length ? fmtWIB(dates[dates.length - 1], true).split(",")[0] : "-";

    const filtered = window.bookFilterDate
      ? allPaidEver.filter(o => o.createdAt && new Date(o.createdAt).toLocaleDateString("en-CA", { timeZone: "Asia/Jakarta" }) === window.bookFilterDate)
      : allPaidEver;

    let fOmzet = 0, fQris = 0, fTunai = 0;
    filtered.forEach(o => {
      const t = Number(o.total || 0); fOmzet += t;
      if (o.method === "QRIS") fQris += t; else fTunai += t;
    });

    const rows = filtered.map(o => {
      const ringkas = (o.items || []).map(i => `${i.qty}x ${i.name}`).join(", ");
      return `<div class="order-row" style="align-items:center;padding:10px 0;gap:8px;">
        <div style="flex:1;min-width:0;">
          <strong style="font-size:12.5px;display:block;">${o.customerName || "Pelanggan"} • ${o.table}</strong>
          <div style="font-size:10.5px;color:var(--muted);">${fmtWIB(o.createdAt)} • ${o.orderId} • ${o.method}</div>
          <div style="font-size:11px;color:var(--espresso);margin-top:2px;">${ringkas}</div>
          <strong style="color:#2E7D32;font-size:12px;display:inline-block;margin-top:3px;">${rp(o.total)}</strong>
        </div>
        <button class="obtn obtn-out" style="padding:7px 12px;font-size:11px;border-color:var(--espresso);" onclick="openKasirReceipt('${o.orderId}')">Struk</button>
      </div>`;
    }).join("");

    gBook.innerHTML = `
      <div class="adm-box" style="background:var(--bg);">
        <div style="font-size:11px;color:var(--muted);">Periode Data Tercatat:</div>
        <strong style="font-size:12px;color:var(--espresso);">📅 ${firstDate} — ${lastDate}</strong>
        <div style="display:flex;gap:6px;margin-top:10px;align-items:center;">
          <input type="date" class="note-input" style="margin:0;padding:8px 10px;font-size:12px;flex:1;" value="${window.bookFilterDate}" onchange="setBookDate(this.value)" />
          <button class="obtn obtn-out" style="padding:9px 10px;font-size:11px;" onclick="setBookDate('${todayStr}')">Hari Ini</button>
          <button class="obtn obtn-dark" style="padding:9px 10px;font-size:11px;" onclick="setBookDate('')">Semua</button>
        </div>
      </div>
      <div class="adm-box">
        <h4>Rekap ${window.bookFilterDate ? "Tanggal " + window.bookFilterDate : "Semua Tanggal"}</h4>
        <div class="order-row"><span>Total Omzet</span><strong>${rp(fOmzet)}</strong></div>
        <div class="order-row"><span>Pemasukan QRIS</span><strong>${rp(fQris)}</strong></div>
        <div class="order-row" style="border:none;"><span>Pemasukan Tunai</span><strong>${rp(fTunai)}</strong></div>
        <button class="btn-primary" style="margin-top:10px;" onclick="downloadKasirCSV()">Download Laporan Excel (.CSV)</button>
      </div>
      <div class="adm-box"><h4>Riwayat Transaksi (${filtered.length})</h4>${rows || "<p>Tidak ada transaksi pada tanggal ini.</p>"}</div>`;
  };
  renderBookkeeping();
}});

// kasir-only: tidak auto-buka panel admin saat hashchange
// kasir-only: mulai di layout 2 element POS
renderMenu();

const APP_VER = "231";
async function checkAppUpdate() {
  try {
    const res = await fetch("version.json?t=" + Date.now(), { cache: "no-store" });
    if (!res.ok) return;
    const data = await res.json();
    if (data.v && data.v !== APP_VER && !location.search.includes("v=" + data.v)) {
      const url = new URL(location.href);
      url.searchParams.set("v", data.v);
      location.replace(url.toString());
    }
  } catch (e) {}
}
checkAppUpdate();
document.addEventListener("visibilitychange", () => { if (!document.hidden) checkAppUpdate(); });

window.replayAboutCredits = () => {
  const tr = document.getElementById("aboutTrack");
  if (!tr) return;
  tr.style.animation = "none";
  void tr.offsetHeight;
  tr.style.animation = "";
};
let aboutOpenedFromSettings = false;
window.openAboutPage = (fromSettings = false) => {
  aboutOpenedFromSettings = Boolean(fromSettings);
  if (typeof closeModal === "function") closeModal();
  const pg = document.getElementById("aboutPageView");
  const bar = pg ? pg.querySelector(".about-topbar") : null;
  if (bar) {
    bar.style.flexDirection = aboutOpenedFromSettings ? "row-reverse" : "row";
  }
  if (!aboutOpenedFromSettings) {
    const af = document.getElementById("adminFloat");
    if (af) af.classList.remove("open");
  }
  if (pg) pg.classList.add("open");
  replayAboutCredits();
};
window.closeAboutPage = () => {
  const pg = document.getElementById("aboutPageView");
  if (pg) pg.classList.remove("open");
  if (aboutOpenedFromSettings) {
    const af = document.getElementById("adminFloat");
    if (af) af.classList.add("open");
  }
};

window.showCardResetMsg = (cardEl, type, msg) => {
  if (!cardEl) return showToast(msg);
  let box = cardEl.querySelector(".dc-card-reset-msg");
  if (!box) {
    box = document.createElement("div");
    box.className = "dc-card-reset-msg";
    box.style.cssText = "padding:10px 12px;border-radius:12px;font-size:12px;font-weight:700;margin-top:9px;line-height:1.4;";
    cardEl.appendChild(box);
  }
  box.style.display = "block";
  if (type === "loading") {
    box.style.background = "#FFF6E0"; box.style.color = "#7A4F01"; box.style.border = "1px solid #F2D28B";
    box.innerHTML = '<div><span class="dc-spinner" style="border-color:rgba(122,79,1,.25);border-top-color:#7A4F01;"></span>' + msg + '</div><div class="dc-reset-progress"><i></i></div>';
  } else if (type === "err") {
    box.style.background = "#FDECEA"; box.style.color = "#9E2A22"; box.style.border = "1px solid #F5C2BE";
    box.textContent = "⚠️ " + msg;
  } else {
    box.style.background = "#E8F7EE"; box.style.color = "#1B6B3A"; box.style.border = "1px solid #B7E4C7";
    box.textContent = "✅ " + msg;
  }
  showToast(msg);
};

window.handleResetCardClick = async (btnEl, mode) => {
  const card = btnEl ? btnEl.closest(".adm-box") : null;
  const inp = btnEl && btnEl.id === "btnResetBookkeeping"
    ? document.getElementById("bookkeepingResetPinInp")
    : (card ? card.querySelector("input") : null);
  const pinVal = String(inp ? (inp.value !== undefined ? inp.value : inp.textContent) : "").trim();
  const targetMode = mode || (btnEl && btnEl.id === "btnResetAllTest" ? "sold" : "bookkeeping");

  if (false) {
    showCardResetMsg(card, "err", "Aktifkan sakelar Status Mode Alat Test di paling atas menjadi AKTIF dulu!");
    return;
  }
  let validPin = String(typeof ADMIN_PIN !== "undefined" ? ADMIN_PIN : (localStorage.getItem("dc_admin_pin") || "")).trim();
  if (!validPin || pinVal !== validPin) {
    try {
      const snap = await get(ref(db, "settings/adminPin"));
      if (snap && snap.exists()) validPin = String(snap.val()).trim();
    } catch {}
  }
  if (!pinVal || pinVal !== validPin) {
    showCardResetMsg(card, "err", "Passcode kasir salah! Masukkan 4 digit Passcode Anda.");
    return;
  }

  const origHtml = btnEl ? btnEl.innerHTML : "";
  if (btnEl) {
    btnEl.disabled = true;
    btnEl.style.opacity = "0.88";
    btnEl.innerHTML = '<span class="dc-spinner"></span>Sedang menghapus data...';
  }
  showCardResetMsg(card, "loading", targetMode === "sold" ? "Sedang mereset angka Terjual produk ke 0..." : "Sedang menghapus data Pembukuan & transaksi ke Rp 0...");
  try {
    if (targetMode === "sold") {
      if (typeof MENU_ITEMS !== "undefined" && Array.isArray(MENU_ITEMS)) {
        for (const m of MENU_ITEMS) {
          m.sold = 0;
          if (m.id) await set(ref(db, "menus/" + m.id + "/sold"), 0);
        }
      }
      if (typeof renderMenus === "function") renderMenus();
      if (typeof renderAdminMenus === "function") renderAdminMenus();
      showCardResetMsg(card, "ok", "Selesai! Angka Terjual semua produk direset ke 0 (Pembukuan tetap aman).");
    } else {
      await Promise.all([
        set(ref(db, "orders"), null),
        new Promise(r => setTimeout(r, 1100))
      ]);
      localStorage.removeItem("dc_my_orders");
      localStorage.removeItem("dc_downloaded_orders");
      if (typeof allOrdersCache !== "undefined") allOrdersCache = [];
      if (typeof renderOrders === "function") renderOrders();
      if (typeof renderPembukuan === "function") renderPembukuan();
      showCardResetMsg(card, "ok", "Selesai! Seluruh data Pembukuan & riwayat transaksi direset ke Rp 0 (Terjual produk tetap aman).");
    }
    if (inp) { if (inp.value !== undefined) inp.value = ""; else inp.textContent = ""; }
  } catch (err) {
    showCardResetMsg(card, "err", "Gagal mereset: " + (err && err.message ? err.message : "Periksa koneksi internet"));
  } finally {
    if (btnEl) {
      btnEl.disabled = false;
      btnEl.style.opacity = "1";
      btnEl.innerHTML = origHtml;
    }
  }
};
window.runResetBookkeepingData = (btnEl) => window.handleResetCardClick(btnEl, "bookkeeping");
window.runTestResetAllData = (btnEl) => window.handleResetCardClick(btnEl, "sold");

window.openConfirm2Step = ({ badge, title, desc, confirmText, danger, onConfirm }) => {
  let wrap = document.getElementById("dcConfirm2Step");
  if (!wrap) {
    wrap = document.createElement("div");
    wrap.id = "dcConfirm2Step";
    document.body.appendChild(wrap);
  }
  const btnBg = danger ? "#B43228" : "var(--espresso, #2B1B12)";
  wrap.innerHTML =
    '<div class="dc-c2-card">' +
      '<div style="display:inline-block;font-size:10px;font-weight:800;letter-spacing:.5px;padding:3px 9px;border-radius:99px;background:' + (danger ? '#FDECEA;color:#9E2A22;' : '#F3E6D5;color:#7A4B22;') + 'margin-bottom:8px;">' + (badge || "VERIFIKASI 2 LANGKAH") + '</div>' +
      '<h3 style="margin:0 0 6px;font-size:16px;color:#2B1B12;">' + title + '</h3>' +
      '<p style="margin:0 0 14px;font-size:12.5px;line-height:1.45;color:#5A4A40;">' + desc + '</p>' +
      '<div id="dcC2Loading" style="display:none;padding:9px 11px;border-radius:11px;background:#FFF6E0;color:#7A4F01;border:1px solid #F2D28B;font-size:12px;font-weight:700;margin-bottom:10px;"><span class="dc-spinner" style="border-color:rgba(122,79,1,.25);border-top-color:#7A4F01;"></span>Sedang memproses pembersihan...</div>' +
      '<div style="display:grid;grid-template-columns:1fr 1.25fr;gap:8px;">' +
        '<button type="button" id="dcC2Cancel" style="padding:10px;border-radius:12px;border:1.5px solid #DFD3C3;background:#FAF6F0;color:#2B1B12;font-size:12.5px;font-weight:800;cursor:pointer;">Batal</button>' +
        '<button type="button" id="dcC2Ok" style="padding:10px;border-radius:12px;border:none;background:' + btnBg + ';color:#fff;font-size:12.5px;font-weight:800;cursor:pointer;">' + (confirmText || "Ya, Lanjutkan") + '</button>' +
      '</div>' +
    '</div>';
  wrap.classList.add("open");
  const closeC2 = () => wrap.classList.remove("open");
  document.getElementById("dcC2Cancel").onclick = closeC2;
  document.getElementById("dcC2Ok").onclick = async () => {
    const okBtn = document.getElementById("dcC2Ok");
    const cancelBtn = document.getElementById("dcC2Cancel");
    const ld = document.getElementById("dcC2Loading");
    okBtn.disabled = true; cancelBtn.disabled = true;
    okBtn.innerHTML = '<span class="dc-spinner"></span>Memproses...';
    if (ld) ld.style.display = "block";
    try {
      await onConfirm();
    } finally {
      closeC2();
    }
  };
};

// Bungkus fungsi reset Alat Test (#3 & #4) dengan Verifikasi 2 Langkah
const _origHandleResetCardClick = window.handleResetCardClick;
window.handleResetCardClick = async (btnEl, mode) => {
  const card = btnEl ? btnEl.closest(".adm-box") : null;
  const inp = btnEl && btnEl.id === "btnResetBookkeeping"
    ? document.getElementById("bookkeepingResetPinInp")
    : (card ? card.querySelector("input") : null);
  const pinVal = String(inp ? (inp.value !== undefined ? inp.value : inp.textContent) : "").trim();
  const targetMode = mode || (btnEl && btnEl.id === "btnResetAllTest" ? "sold" : "bookkeeping");

  if (false) {
    showCardResetMsg(card, "err", "Aktifkan sakelar Status Mode Alat Test di paling atas menjadi AKTIF dulu!");
    return;
  }
  let validPin = String(typeof ADMIN_PIN !== "undefined" ? ADMIN_PIN : (localStorage.getItem("dc_admin_pin") || "")).trim();
  if (!validPin || pinVal !== validPin) {
    try {
      const snap = await get(ref(db, "settings/adminPin"));
      if (snap && snap.exists()) validPin = String(snap.val()).trim();
    } catch {}
  }
  if (!pinVal || pinVal !== validPin) {
    showCardResetMsg(card, "err", "Passcode kasir salah! Masukkan 4 digit Passcode Anda.");
    return;
  }

  const isSold = targetMode === "sold";
  openConfirm2Step({
    badge: "VERIFIKASI 2 LANGKAH • TAHAP FINAL",
    title: isSold ? "Yakin Reset Jumlah Terjual ke 0?" : "Yakin Reset Data Pembukuan ke 0?",
    desc: isSold
      ? "Seluruh angka <strong>Terjual</strong> pada semua produk akan dikembalikan ke <strong>0</strong>. Rekap omzet di Pembukuan tetap aman."
      : "Seluruh catatan omzet &amp; riwayat transaksi di <strong>Pembukuan</strong> akan dihapus permanen menjadi <strong>Rp 0</strong>. Angka Terjual &amp; menu tetap aman.",
    confirmText: isSold ? "Ya, Reset Terjual" : "Ya, Hapus Pembukuan",
    danger: true,
    onConfirm: async () => {
      await _origHandleResetCardClick(btnEl, targetMode);
    }
  });
};

// Pasang Verifikasi 2 Langkah & Animasi Loading pada 4 tombol Rekomendasi di Penyimpanan Data
document.addEventListener("click", (ev) => {
  const btn = ev.target && ev.target.closest("#gearSub-storage button");
  if (!btn || btn.dataset.c2Bypass === "1") return;
  const label = (btn.textContent || "").trim();
  if (!/(Bersihkan|Hapus|Optimalkan)/i.test(label)) return;
  ev.preventDefault();
  ev.stopPropagation();
  const row = btn.closest("div[style]") || btn.parentElement;
  const titleEl = row ? row.querySelector("h4, strong, div") : null;
  const featName = titleEl ? titleEl.textContent.trim().split("\n")[0] : "Pembersihan Penyimpanan";
  openConfirm2Step({
    badge: "KONFIRMASI PENYIMPANAN",
    title: "Jalankan " + featName + "?",
    desc: "Sistem akan memproses pembersihan pada kategori <strong>" + featName + "</strong> dan menyegarkan indikator kapasitas server.",
    confirmText: "Ya, Jalankan",
    danger: /Hapus/i.test(label),
    onConfirm: async () => {
      btn.dataset.c2Bypass = "1";
      try { btn.click(); } finally { delete btn.dataset.c2Bypass; }
      await new Promise(r => setTimeout(r, 650));
      if (typeof window.animateStorageMeter === "function") window.animateStorageMeter();
      showToast("✅ " + featName + " selesai diproses!");
    }
  });
}, true);



// Pengaturan printer lokal
window.getDcPrinterSettings = () => {
  let cfg = {};
  try {
    cfg = JSON.parse(localStorage.getItem("dc_printer_settings") || "{}") || {};
  } catch {}
  return {
    width: Number(cfg.width) === 80 ? 80 : 58,
    feed: Number.isInteger(cfg.feed) ? Math.max(0, Math.min(10, cfg.feed)) : 2,
    auto: cfg.auto === true
  };
};

window.loadDcPrinterSettings = () => {
  const cfg = window.getDcPrinterSettings();
  const width = document.getElementById("dcPaperWidth");
  const feed = document.getElementById("dcFeedLines");
  const auto = document.getElementById("dcAutoPrint");
  if (width) width.value = String(cfg.width);
  if (feed) feed.value = cfg.feed;
  if (auto) auto.checked = cfg.auto;
};

window.saveDcPrinterSettings = () => {
  const width = Number(document.getElementById("dcPaperWidth").value);
  const raw = document.getElementById("dcFeedLines").value;
  const feed = Number(raw);
  if (![58, 80].includes(width) || raw === "" ||
      !Number.isInteger(feed) || feed < 0 || feed > 10) {
    { showToast("Jarak akhir harus 0 sampai 10 baris"); return false; }
  }
  const auto = document.getElementById("dcAutoPrint").checked;
  try {
    localStorage.setItem("dc_printer_settings", JSON.stringify({width, feed, auto}));
    showToast("Pengaturan printer disimpan");
    return true;
  } catch {
    showToast("Pengaturan gagal disimpan");
    return false;
  }
};

window.applyDcPrinterSettings = () => {
  const cfg = window.getDcPrinterSettings();
  let style = document.getElementById("dcPrinterDynamicStyle");
  if (!style) {
    style = document.createElement("style");
    style.id = "dcPrinterDynamicStyle";
    document.head.appendChild(style);
  }
  style.textContent = `
    @media print {
      @page { size: ${cfg.width}mm auto; margin: 0; }
      #dcReceiptPrintSheet {
        width: ${cfg.width}mm !important;
        padding-bottom: ${6 + cfg.feed * 3}mm !important;
      }
    }
  `;
};

window.applyDcPrinterSettings();

// === KASIR-ONLY LANDSCAPE INIT ===
(function () {
  function initLandscapePos() {
    const isLand = window.matchMedia && window.matchMedia("(orientation: landscape) and (min-width: 600px)").matches;
    if (isLand && typeof window.openCheckout === "function") {
      try { window.openCheckout(); } catch (e) {}
    }
    const reopen = document.getElementById("reopenAdminBtn");
    if (reopen) reopen.style.display = "inline-flex";
  }
  window.addEventListener("load", () => setTimeout(initLandscapePos, 300));
  window.addEventListener("resize", () => setTimeout(initLandscapePos, 150));
})();


window.addEventListener("DOMContentLoaded", () => {
  setTimeout(() => {
    if (typeof openCheckout === "function") openCheckout();
    const h = document.getElementById("dcCashierHeaderName");
    const b = document.getElementById("topCashierBadge");
    if (h && b && h.textContent.trim()) b.textContent = h.textContent.trim();
  }, 350);
});

/* === ALUR TRANSAKSI CEPAT KERANJANG (TAHAP 3) === */
window.activePosOrder = null;

window.renderInlineQris = (sub) => {
  const box = document.getElementById("inlineQrisBox");
  if (!box) return;
  if (payMethod !== "QRIS") { box.style.display = "none"; return; }
  box.style.display = "block";
  const dyn = typeof buildDynamicQRIS === "function" ? buildDynamicQRIS(SAVED_QRIS_RAW, sub) : "";
  const qrEl = document.getElementById("inlineQrCanvas");
  if (!qrEl) return;
  qrEl.innerHTML = "";
  if (dyn && typeof QRCode !== "undefined") {
    new QRCode(qrEl, { text: dyn, width: 165, height: 165, correctLevel: QRCode.CorrectLevel.L });
  } else {
    qrEl.innerHTML = "<span style='font-size:11px;color:var(--muted);'>QRIS belum diatur di Pengaturan</span>";
  }
};

window.toggleCartHistoryDrawer = () => {
  const box = document.getElementById("cartHistoryView");
  if (!box) return;
  const show = box.style.display === "none";
  box.style.display = show ? "block" : "none";
  if (!show) return;
  const list = (typeof allOrdersCache !== "undefined" ? allOrdersCache : []).filter(o => o && o.status === "SELESAI").slice(0, 20);
  box.innerHTML = `<div style="font-size:12px;font-weight:700;margin-bottom:6px;color:var(--espresso);">Riwayat Selesai (${list.length})</div>` +
    (list.length ? list.map(o => `<div style="padding:7px 9px;background:var(--bg);border:1px solid var(--line);border-radius:10px;margin-bottom:6px;font-size:11px;">
      <div style="display:flex;justify-content:space-between;font-weight:700;"><span>${o.customerName} (${o.table})</span><span>${rp(o.total)}</span></div>
      <div style="color:var(--muted);font-size:10px;margin:2px 0 5px;">${o.orderId} • ${o.method}</div>
      <div style="display:flex;gap:5px;">
        <button type="button" onclick="printKitchenReceipt('${o.orderId}')" style="flex:1;padding:5px;border-radius:7px;border:1px solid var(--line);background:var(--surface);font-size:10px;font-weight:700;cursor:pointer;">Cetak Dapur</button>
        <button type="button" onclick="printReceiptClean('${o.orderId}')" style="flex:1;padding:5px;border-radius:7px;border:none;background:var(--espresso);color:var(--bg);font-size:10px;font-weight:700;cursor:pointer;">Cetak Struk</button>
      </div></div>`).join("") : `<div style="font-size:11px;color:var(--muted);padding:8px 0;">Belum ada transaksi selesai.</div>`);
};

window.lockOrderForPrint = () => {
  custName = (document.getElementById("custNameInp")?.textContent || "").trim();
  const rawTbl = (document.getElementById("custTableInp")?.textContent || "").trim();
  custNote = (document.getElementById("custNoteInp")?.textContent || "").trim();
  if (!custName) return showToast("Isi nama pemesan dulu");
  if (!rawTbl) return showToast("Isi nomor meja dulu");
  selectedTable = /^\d+$/.test(rawTbl) ? `Meja ${rawTbl.padStart(2, "0")}` : rawTbl;
  const rawS = cartItems.reduce((s, c) => s + c.price * c.qty, 0);
  const sub = Math.max(0, rawS - calcCartPromo(rawS).disc);
  const paid = payMethod === "TUNAI" ? Number(String(document.getElementById("cashPaidInp")?.textContent || window.cashReceivedAmt || sub).replace(/\D/g, "")) : sub;
  if (payMethod === "TUNAI" && paid < sub) return showToast("Uang tunai kurang dari total!");
  const orderId = "DC-" + Date.now().toString().slice(-6);
  const items = cartItems.map(c => ({ name: `${c.name} (${c.variant})`, qty: c.qty, price: c.price }));
  window.activePosOrder = {
    orderId, customerName: custName, table: selectedTable, items,
    note: custNote || "-", method: payMethod, subtotal: sub, uniqueCode: 0, total: sub,
    cashPaid: payMethod === "TUNAI" ? paid : 0,
    cashChange: payMethod === "TUNAI" ? Math.max(0, paid - sub) : 0,
    status: "SELESAI", createdAt: new Date().toISOString()
  };
  if (typeof allOrdersCache !== "undefined") allOrdersCache.unshift(window.activePosOrder);
  openCheckout();
  showToast("Pesanan siap cetak dapur & struk!");
};

window.finishAndPrintReceipt = async () => {
  const ord = window.activePosOrder;
  if (!ord) return;
  await set(ref(db, "orders/" + ord.orderId), ord);
  if (typeof printReceiptClean === "function") printReceiptClean(ord.orderId);
  window.activePosOrder = null; window.cashReceivedAmt = 0; appliedVoucherCode = "";
  cartItems = []; custName = ""; custNote = ""; selectedTable = "Meja 01";
  openCheckout();
  showToast("Struk dicetak & masuk pembukuan!");
};

var _origOpenCheckout = window.openCheckout;
window.openCheckout = () => {
  _origOpenCheckout();
  const head = document.querySelector("#sheetContent .sheet-head");
  if (head && !document.getElementById("cartHistBtn")) {
    head.insertAdjacentHTML("beforeend", `<button type="button" id="cartHistBtn" onclick="toggleCartHistoryDrawer()" style="padding:5px 10px;border-radius:999px;border:1px solid var(--espresso);background:var(--bg);color:var(--espresso);font-size:11px;font-weight:700;cursor:pointer;">Riwayat</button>`);
    head.insertAdjacentHTML("afterend", `<div id="cartHistoryView" style="display:none;margin:8px 0;padding:8px;border:1px solid var(--line);border-radius:12px;background:var(--surface);"></div>`);
  }
  const body = document.querySelector("#sheetContent .sheet-scroll-body");
  if (!body) return;
  if (window.activePosOrder) {
    const o = window.activePosOrder;
    body.innerHTML = `<div class="verify-box" style="margin-top:4px;">
      <div style="font-weight:700;font-size:13.5px;color:var(--espresso);">${o.customerName} • ${o.table}</div>
      <div style="font-size:11px;color:var(--muted);margin-bottom:6px;">${o.orderId} • ${o.method} • Total <strong>${rp(o.total)}</strong></div>
      ${o.items.map(i => `<div style="font-size:11.5px;">${i.qty}x ${i.name}</div>`).join("")}
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px;">
      <button type="button" class="btn-primary" style="background:var(--surface);color:var(--espresso);border:1.5px solid var(--espresso);margin-top:0;" onclick="printKitchenReceipt('${o.orderId}')">Cetak Dapur</button>
      <button type="button" class="btn-primary" style="margin-top:0;" onclick="finishAndPrintReceipt()">Cetak Struk &amp; Selesai</button>
    </div>
    <button type="button" onclick="window.activePosOrder=null;openCheckout();" style="width:100%;margin-top:8px;padding:7px;background:none;border:none;color:var(--muted);font-size:11px;cursor:pointer;">← Edit Pesanan</button>`;
    return;
  }
  const payGrid = body.querySelector(".pay-methods");
  if (payGrid && !document.getElementById("inlineQrisBox")) {
    payGrid.insertAdjacentHTML("afterend", `<div id="inlineQrisBox" class="verify-box" style="display:${payMethod === 'QRIS' ? 'block' : 'none'};text-align:center;margin-top:8px;"><div style="font-size:11px;font-weight:700;margin-bottom:6px;">Scan QRIS Pembayaran</div><div id="inlineQrCanvas" style="display:flex;justify-content:center;"></div></div>`);
    const rS = cartItems.reduce((s, c) => s + c.price * c.qty, 0);
    renderInlineQris(Math.max(0, rS - calcCartPromo(rS).disc));
  }
  const btn = body.querySelector("button[onclick='triggerVerifyStep()']");
  if (btn) btn.setAttribute("onclick", "lockOrderForPrint()");
};

var _origSelectPay = window.selectPayMethod;
window.selectPayMethod = (m, el) => {
  _origSelectPay(m, el);
  const rS = cartItems.reduce((s, c) => s + c.price * c.qty, 0);
  renderInlineQris(Math.max(0, rS - calcCartPromo(rS).disc));
};

window.lockOrderForPrint = () => {
  custName = (document.getElementById("custNameInp")?.textContent || "").trim();
  const rawTbl = (document.getElementById("custTableInp")?.textContent || "").trim();
  custNote = (document.getElementById("custNoteInp")?.textContent || "").trim();
  if (!custName) return showToast("Isi nama pemesan dulu");
  if (!rawTbl) return showToast("Isi nomor meja dulu");
  selectedTable = /^\d+$/.test(rawTbl) ? `Meja ${rawTbl.padStart(2, "0")}` : rawTbl;
  const rawS = cartItems.reduce((s, c) => s + c.price * c.qty, 0);
  const sub = Math.max(0, rawS - calcCartPromo(rawS).disc);
  const paid = payMethod === "TUNAI" ? Number(String(document.getElementById("cashPaidInp")?.textContent || window.cashReceivedAmt || sub).replace(/\D/g, "")) : sub;
  if (payMethod === "TUNAI" && paid < sub) return showToast("Uang tunai kurang dari total!");
  const orderId = "DC-" + Date.now().toString().slice(-6);
  const items = cartItems.map(c => ({ name: `${c.name} (${c.variant})`, qty: c.qty, price: c.price }));
  window.activePosOrder = {
    orderId, customerName: custName, table: selectedTable, items,
    note: custNote || "-", method: payMethod, subtotal: sub, uniqueCode: 0, total: sub,
    cashPaid: payMethod === "TUNAI" ? paid : 0,
    cashChange: payMethod === "TUNAI" ? Math.max(0, paid - sub) : 0,
    status: "SELESAI", createdAt: new Date().toISOString()
  };
  if (typeof allOrdersCache !== "undefined") allOrdersCache.unshift(window.activePosOrder);
  openCheckout();
  showToast("Pesanan siap cetak dapur & struk!");
};

window.finishAndPrintReceipt = async () => {
  const ord = window.activePosOrder;
  if (!ord) return;
  await set(ref(db, "orders/" + ord.orderId), ord);
  if (typeof printReceiptClean === "function") printReceiptClean(ord.orderId);
  window.activePosOrder = null; window.cashReceivedAmt = 0; appliedVoucherCode = "";
  cartItems = []; custName = ""; custNote = ""; selectedTable = "Meja 01";
  openCheckout();
  showToast("Struk dicetak & masuk pembukuan!");
};

var _origOpenCheckout = window.openCheckout;
window.openCheckout = () => {
  _origOpenCheckout();
  const head = document.querySelector("#sheetContent .sheet-head");
  if (head && !document.getElementById("cartHistBtn")) {
    head.insertAdjacentHTML("beforeend", `<button type="button" id="cartHistBtn" onclick="toggleCartHistoryDrawer()" style="padding:5px 10px;border-radius:999px;border:1px solid var(--espresso);background:var(--bg);color:var(--espresso);font-size:11px;font-weight:700;cursor:pointer;">Riwayat</button>`);
    head.insertAdjacentHTML("afterend", `<div id="cartHistoryView" style="display:none;margin:8px 0;padding:8px;border:1px solid var(--line);border-radius:12px;background:var(--surface);"></div>`);
  }
  const body = document.querySelector("#sheetContent .sheet-scroll-body");
  if (!body) return;
  if (window.activePosOrder) {
    const o = window.activePosOrder;
    body.innerHTML = `<div class="verify-box" style="margin-top:4px;">
      <div style="font-weight:700;font-size:13.5px;color:var(--espresso);">${o.customerName} • ${o.table}</div>
      <div style="font-size:11px;color:var(--muted);margin-bottom:6px;">${o.orderId} • ${o.method} • Total <strong>${rp(o.total)}</strong></div>
      ${o.items.map(i => `<div style="font-size:11.5px;">${i.qty}x ${i.name}</div>`).join("")}
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px;">
      <button type="button" class="btn-primary" style="background:var(--surface);color:var(--espresso);border:1.5px solid var(--espresso);margin-top:0;" onclick="printKitchenReceipt('${o.orderId}')">Cetak Dapur</button>
      <button type="button" class="btn-primary" style="margin-top:0;" onclick="finishAndPrintReceipt()">Cetak Struk &amp; Selesai</button>
    </div>
    <button type="button" onclick="window.activePosOrder=null;openCheckout();" style="width:100%;margin-top:8px;padding:7px;background:none;border:none;color:var(--muted);font-size:11px;cursor:pointer;">← Edit Pesanan</button>`;
    return;
  }
  const payGrid = body.querySelector(".pay-methods");
  if (payGrid && !document.getElementById("inlineQrisBox")) {
    payGrid.insertAdjacentHTML("afterend", `<div id="inlineQrisBox" class="verify-box" style="display:${payMethod === 'QRIS' ? 'block' : 'none'};text-align:center;margin-top:8px;"><div style="font-size:11px;font-weight:700;margin-bottom:6px;">Scan QRIS Pembayaran</div><div id="inlineQrCanvas" style="display:flex;justify-content:center;"></div></div>`);
    const rS = cartItems.reduce((s, c) => s + c.price * c.qty, 0);
    renderInlineQris(Math.max(0, rS - calcCartPromo(rS).disc));
  }
  const btn = body.querySelector("button[onclick='triggerVerifyStep()']");
  if (btn) btn.setAttribute("onclick", "lockOrderForPrint()");
};

var _origSelectPay = window.selectPayMethod;
window.selectPayMethod = (m, el) => {
  _origSelectPay(m, el);
  const rS = cartItems.reduce((s, c) => s + c.price * c.qty, 0);
  renderInlineQris(Math.max(0, rS - calcCartPromo(rS).disc));
};


/* === LANGSUNG RENDER LIVE KERANJANG SAAT MODULE SIAP === */
setTimeout(() => {
  if (typeof openCheckout === "function") openCheckout();
  const h = document.getElementById("dcCashierHeaderName");
  const b = document.getElementById("topCashierBadge");
  if (h && b && h.textContent.trim()) b.textContent = h.textContent.trim();
}, 150);


/* === TOMBOL X PENGATURAN LANGSUNG KEMBALI KE HALAMAN UTAMA KASIR === */
window.closeFloat = (id) => {
  if (id === "adminFloat") {
    if (typeof gearState !== "undefined" && gearState === "sub") {
      gearState = "home";
      document.querySelectorAll(".gear-sub").forEach(s => s.style.display = "none");
      const hg = document.getElementById("gearHomeGrid");
      if (hg) hg.style.display = "grid";
      const tt = document.getElementById("admHeaderTitle");
      if (tt) tt.textContent = "Pengaturan";
      return;
    }
    gearState = "closed";
    const adm = document.getElementById("adminFloat");
    if (adm) {
      adm.classList.remove("open");
      adm.style.display = "none";
    }
    const h = document.getElementById("dcCashierHeaderName");
    const b = document.getElementById("topCashierBadge");
    if (h && b && h.textContent.trim()) b.textContent = h.textContent.trim();
    return;
  }
  const el = document.getElementById(id);
  if (el) { el.classList.remove("open"); el.style.display = "none"; }
};

const _origOpenFS = window.openFullscreenSettings;
window.openFullscreenSettings = () => {
  const adm = document.getElementById("adminFloat");
  if (adm) adm.style.display = "flex";
  if (typeof _origOpenFS === "function") _origOpenFS();
};

window.openCheckout = () => {
  const box = document.getElementById("sheetContent");
  if (!box) return;
  if (window.activePosOrder) {
    const o = window.activePosOrder;
    box.innerHTML = `<div class="sheet-sticky-head"><div class="sheet-head" style="margin-bottom:0;display:flex;justify-content:space-between;align-items:center;"><h2>Keranjang & Detail</h2><button type="button" onclick="toggleCartHistoryDrawer()" style="padding:4px 10px;border-radius:999px;border:1px solid var(--espresso);background:var(--bg);color:var(--espresso);font-size:11px;font-weight:700;cursor:pointer;">Riwayat</button></div></div><div id="cartHistoryView" style="display:none;margin:6px 0;padding:8px;border:1px solid var(--line);border-radius:10px;background:var(--bg);"></div><div class="verify-box" style="margin-top:6px;"><div style="font-weight:700;font-size:13px;">${o.customerName} • ${o.table}</div><div style="font-size:11px;color:var(--muted);margin-bottom:6px;">${o.orderId} • ${o.method} • <strong>${rp(o.total)}</strong></div>${o.items.map(i=>`<div style="font-size:11.5px;">${i.qty}x ${i.name}</div>`).join("")}</div><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px;"><button type="button" class="btn-primary" style="background:var(--surface);color:var(--espresso);border:1.5px solid var(--espresso);margin-top:0;" onclick="printKitchenReceipt('${o.orderId}')">Cetak Dapur</button><button type="button" class="btn-primary" style="margin-top:0;" onclick="finishAndPrintReceipt()">Cetak Struk &amp; Selesai</button></div><button type="button" onclick="window.activePosOrder=null;openCheckout();" style="width:100%;margin-top:6px;padding:6px;background:none;border:none;color:var(--muted);font-size:11px;cursor:pointer;">← Edit Pesanan</button>`;
    return;
  }
  if (!cartItems.length) {
    box.innerHTML = `<div class="sheet-sticky-head"><div class="sheet-head" style="margin-bottom:0;display:flex;justify-content:space-between;align-items:center;"><h2>Keranjang Pesanan</h2><button type="button" onclick="toggleCartHistoryDrawer()" style="padding:4px 10px;border-radius:999px;border:1px solid var(--espresso);background:var(--bg);color:var(--espresso);font-size:11px;font-weight:700;cursor:pointer;">Riwayat</button></div></div><div id="cartHistoryView" style="display:none;margin:6px 0;padding:8px;border:1px solid var(--line);border-radius:10px;background:var(--bg);"></div><div style="text-align:center;padding:24px 10px;color:var(--muted);font-size:12px;">Keranjang masih kosong.<br/>Klik produk di sebelah kiri untuk menambahkan pesanan.</div>`;
    return;
  }
  const rawSub = cartItems.reduce((s, c) => s + c.price * c.qty, 0);
  const sub = Math.max(0, rawSub - calcCartPromo(rawSub).disc);
  const rows = cartItems.map((c, idx) => `<div class="order-row" style="align-items:center;"><div style="flex:1;padding-right:6px;"><strong>${c.name}</strong> <span class="var-pill">${c.variant}</span><div style="font-size:10.5px;color:var(--muted);">${rp(c.price)} × ${c.qty} = <strong>${rp(c.price * c.qty)}</strong></div></div><div class="qty-box"><button type="button" onclick="modCartIdx(${idx},-1)">−</button><span>${c.qty}</span><button type="button" onclick="modCartIdx(${idx},1)">+</button></div></div>`).join("");
  const tblVal = selectedTable && selectedTable !== "Meja 01" ? selectedTable : "";
  box.innerHTML = `<div class="sheet-sticky-head"><div class="sheet-head" style="margin-bottom:0;display:flex;justify-content:space-between;align-items:center;"><h2>Keranjang & Detail</h2><button type="button" onclick="toggleCartHistoryDrawer()" style="padding:4px 10px;border-radius:999px;border:1px solid var(--espresso);background:var(--bg);color:var(--espresso);font-size:11px;font-weight:700;cursor:pointer;">Riwayat</button></div></div><div id="cartHistoryView" style="display:none;margin:6px 0;padding:8px;border:1px solid var(--line);border-radius:10px;background:var(--bg);"></div>${rows}<div class="order-row" style="border:none;font-size:13.5px;margin-top:4px;"><span>Total Bayar</span><strong>${rp(sub)}</strong></div><span class="opt-label">Nama Pemesan</span><div id="custNameInp" contenteditable="true" role="textbox" class="note-input ce-input" data-placeholder="Nama pemesan...">${custName}</div><span class="opt-label">Nomor Meja</span><div id="custTableInp" contenteditable="true" inputmode="numeric" role="textbox" class="note-input ce-input" data-placeholder="Nomor meja (misal: 01)...">${tblVal}</div><span class="opt-label">Catatan (Opsional)</span><div id="custNoteInp" contenteditable="true" role="textbox" class="note-input ce-input" data-placeholder="Catatan tambahan...">${custNote}</div><span class="opt-label">Metode Pembayaran</span><div class="pay-methods" style="margin-top:4px;"><div class="pay-opt ${payMethod==='QRIS'?'selected':''}" onclick="selectPayMethod('QRIS',this)">QRIS</div><div class="pay-opt ${payMethod==='TUNAI'?'selected':''}" onclick="selectPayMethod('TUNAI',this)">Cash / Tunai</div></div><div id="inlineQrisBox" class="verify-box" style="display:${payMethod==='QRIS'?'block':'none'};text-align:center;"><div style="font-size:11px;font-weight:700;margin-bottom:5px;">Scan QRIS Pembayaran</div><div id="inlineQrCanvas" style="display:flex;justify-content:center;"></div></div><div id="cashCalcBox" class="verify-box" style="display:${payMethod==='TUNAI'?'block':'none'};"><div id="cashQuickRow" class="chip-row" style="margin-bottom:6px;">${buildSmartCashChips(sub,window.cashReceivedAmt)}</div><div id="cashPaidInp" contenteditable="true" inputmode="numeric" role="textbox" class="note-input ce-input" data-placeholder="Nominal uang diterima..." oninput="updateCashChange(${sub})">${window.cashReceivedAmt||""}</div><div id="cashChangeInfo" style="margin-top:5px;font-size:11.5px;font-weight:700;"></div></div><button type="button" class="btn-primary" onclick="lockOrderForPrint()">Pesan Sekarang</button>`;
  if (payMethod === "QRIS") renderInlineQris(sub);
  if (payMethod === "TUNAI") updateCashChange(sub);
};
window.openCheckout();

/* === FIX KLIK CASH / TUNAI DI KERANJANG === */
window.selectPayMethod = (m, el) => {
  payMethod = m;
  document.querySelectorAll(".pay-opt").forEach(o => o.classList.remove("selected"));
  if (el) el.classList.add("selected");
  const cBox = document.getElementById("cashCalcBox");
  const qBox = document.getElementById("inlineQrisBox");
  const rS = cartItems.reduce((s, c) => s + c.price * c.qty, 0);
  const sub = Math.max(0, rS - calcCartPromo(rS).disc);
  if (cBox) cBox.style.display = m === "TUNAI" ? "block" : "none";
  if (qBox) qBox.style.display = m === "QRIS" ? "block" : "none";
  if (m === "TUNAI" && typeof updateCashChange === "function") updateCashChange(sub);
  if (m === "QRIS" && typeof renderInlineQris === "function") renderInlineQris(sub);
};


/* === IMMERSIVE FULLSCREEN SEMBUNYIKAN BILAH BATERAI === */
window.enterImmersivePOS = () => {
  const el = document.documentElement;
  if (!document.fullscreenElement && el.requestFullscreen) {
    el.requestFullscreen({ navigationUI: "hide" }).catch(() => {});
  }
};
document.addEventListener("pointerdown", () => {
  if (sessionStorage.getItem("dc_unlocked") === "1" && !document.fullscreenElement) {
    window.enterImmersivePOS();
  }
}, { passive: true });

/* === TOMBOL LIHAT STRUK DIGITAL & STYLE CETAK SESUAI TEMA === */
const _origOpenBuyerRec = window.openBuyerReceipt;
window.openBuyerReceipt = (orderId) => {
  const o = (allOrdersCache || []).find(x => x.orderId === orderId) || (window.activePosOrder?.orderId === orderId ? window.activePosOrder : null);
  if (!o) return showToast("Data pesanan belum siap");
  const sc = document.getElementById("sheetContent");
  const vb = document.getElementById("variantSheetBody");
  const savedCartHtml = sc ? sc.innerHTML : "";
  if (typeof renderBuyerReceipt === "function") renderBuyerReceipt(o, false);
  if (sc && vb) {
    vb.innerHTML = sc.innerHTML;
    sc.innerHTML = savedCartHtml;
    const cm = document.getElementById("checkoutModal");
    if (cm) cm.classList.add("open");
  }
};

window.toggleCartHistoryDrawer = () => {
  const box = document.getElementById("cartHistoryView");
  if (!box) return;
  const show = box.style.display === "none";
  box.style.display = show ? "block" : "none";
  if (!show) return;
  const list = (allOrdersCache || []).filter(o => o && o.status === "SELESAI").slice(0, 20);
  box.innerHTML = `<div style="font-size:11.5px;font-weight:700;margin-bottom:6px;color:var(--espresso);">Riwayat Selesai (${list.length})</div>` +
    (list.length ? list.map(o => `<div style="padding:7px 8px;background:var(--surface);border:1px solid var(--line);border-radius:10px;margin-bottom:6px;font-size:11px;">
      <div style="display:flex;justify-content:space-between;font-weight:700;"><span>${o.customerName} (${o.table})</span><span>${rp(o.total)}</span></div>
      <div style="color:var(--muted);font-size:10px;margin:2px 0 6px;">${o.orderId} • ${o.method}</div>
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:4px;">
        <button type="button" class="obtn obtn-out" style="padding:5px 4px;font-size:10px;" onclick="openBuyerReceipt('${o.orderId}')">Struk Digital</button>
        <button type="button" class="obtn obtn-out" style="padding:5px 4px;font-size:10px;" onclick="printKitchenReceipt('${o.orderId}')">Dapur</button>
        <button type="button" class="obtn obtn-green" style="padding:5px 4px;font-size:10px;" onclick="printReceiptClean('${o.orderId}')">Cetak Struk</button>
      </div></div>`).join("") : `<div style="font-size:11px;color:var(--muted);padding:6px 0;">Belum ada transaksi selesai.</div>`);
};

const _prevOpenCheckout = window.openCheckout;
window.openCheckout = () => {
  _prevOpenCheckout();
  if (window.activePosOrder) {
    const o = window.activePosOrder;
    const box = document.getElementById("sheetContent");
    if (!box) return;
    box.innerHTML = `<div class="sheet-sticky-head"><div class="sheet-head" style="margin-bottom:0;display:flex;justify-content:space-between;align-items:center;"><h2>Pesanan Siap Cetak</h2><button type="button" class="obtn obtn-out" style="padding:4px 10px;font-size:10.5px;" onclick="toggleCartHistoryDrawer()">Riwayat</button></div></div>
    <div id="cartHistoryView" style="display:none;margin:6px 0;padding:8px;border:1px solid var(--line);border-radius:10px;background:var(--bg);"></div>
    <div class="verify-box" style="margin-top:6px;">
      <div style="font-weight:700;font-size:13px;color:var(--espresso);">${o.customerName} • ${o.table}</div>
      <div style="font-size:11px;color:var(--muted);margin-bottom:6px;">${o.orderId} • ${o.method} • Total <strong>${rp(o.total)}</strong></div>
      ${o.items.map(i => `<div style="font-size:11.5px;padding:2px 0;">${i.qty}x ${i.name}</div>`).join("")}
    </div>
    <button type="button" class="obtn obtn-out" style="width:100%;margin-top:8px;padding:8px;font-size:11.5px;font-weight:700;" onclick="openBuyerReceipt('${o.orderId}')">🧾 Lihat &amp; Download Struk Digital</button>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:7px;margin-top:7px;">
      <button type="button" class="obtn obtn-out" style="padding:9px 6px;font-size:11.5px;font-weight:700;" onclick="printKitchenReceipt('${o.orderId}')">Cetak Dapur</button>
      <button type="button" class="btn-primary" style="margin-top:0;padding:9px 6px;font-size:11.5px;" onclick="finishAndPrintReceipt()">Cetak Struk &amp; Selesai</button>
    </div>
    <button type="button" onclick="window.activePosOrder=null;openCheckout();" style="width:100%;margin-top:6px;padding:5px;background:none;border:none;color:var(--muted);font-size:11px;cursor:pointer;">← Edit Pesanan</button>`;
  }
};

/* === RIWAYAT DI BAWAH KERANJANG (10 ORDER HARI INI & AUTO RESET HARIAN) === */
window.getTodayWibKey = () => new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Jakarta" });

window.buildBottomCartHistoryHtml = () => {
  const todayKey = window.getTodayWibKey();
  const list = (typeof allOrdersCache !== "undefined" ? allOrdersCache : [])
    .filter(o => o && o.status === "SELESAI" && String(o.createdAt || "").startsWith(todayKey))
    .slice(0, 10);
  return `<div style="margin-top:12px;padding-top:10px;border-top:1px dashed var(--line);">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
      <strong style="font-size:11.5px;color:var(--espresso);">Riwayat Selesai Hari Ini (${list.length}/10)</strong>
      <span style="font-size:9.5px;color:var(--muted);">Reset otomatis tiap hari</span>
    </div>` +
    (list.length ? list.map(o => `<div style="padding:7px 8px;background:var(--bg);border:1px solid var(--line);border-radius:10px;margin-bottom:6px;font-size:11px;">
      <div style="display:flex;justify-content:space-between;font-weight:700;"><span>${o.customerName} (${o.table})</span><span>${rp(o.total)}</span></div>
      <div style="color:var(--muted);font-size:10px;margin:2px 0 6px;">${o.orderId} • ${o.method}</div>
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:4px;">
        <button type="button" class="obtn obtn-out" style="padding:5px 4px;font-size:10px;" onclick="openBuyerReceipt('${o.orderId}')">Struk Digital</button>
        <button type="button" class="obtn obtn-out" style="padding:5px 4px;font-size:10px;" onclick="printKitchenReceipt('${o.orderId}')">Dapur</button>
        <button type="button" class="obtn obtn-green" style="padding:5px 4px;font-size:10px;" onclick="printReceiptClean('${o.orderId}')">Cetak Struk</button>
      </div></div>`).join("") : `<div style="font-size:11px;color:var(--muted);padding:4px 0;">Belum ada pesanan selesai hari ini.</div>`) + `</div>`;
};

const _baseOpenCheckout = window.openCheckout;
window.openCheckout = () => {
  _baseOpenCheckout();
  const box = document.getElementById("sheetContent");
  if (!box) return;
  const topHistBtn = box.querySelector("button[onclick*='toggleCartHistoryDrawer']");
  if (topHistBtn) topHistBtn.remove();
  const oldDrawer = document.getElementById("cartHistoryView");
  if (oldDrawer) oldDrawer.remove();
  box.insertAdjacentHTML("beforeend", window.buildBottomCartHistoryHtml());
};
window.openCheckout();

/* === 1. SIMPAN PESANAN AKTIF AGAR TIDAK HILANG SAAT KELUAR/MASUK === */
try {
  const savedActive = localStorage.getItem("dc_active_pos_order");
  if (savedActive) window.activePosOrder = JSON.parse(savedActive);
} catch(e) {}

const _origLockOrder = window.lockOrderForPrint;
window.lockOrderForPrint = async () => {
  _origLockOrder();
  if (window.activePosOrder) {
    const ord = { ...window.activePosOrder, status: "DIPROSES" };
    window.activePosOrder = ord;
    try { localStorage.setItem("dc_active_pos_order", JSON.stringify(ord)); } catch(e) {}
    try { await set(ref(db, "orders/" + ord.orderId), ord); } catch(e) {}
  }
};

const _origFinishPrint = window.finishAndPrintReceipt;
window.finishAndPrintReceipt = async () => {
  try { localStorage.removeItem("dc_active_pos_order"); } catch(e) {}
  await _origFinishPrint();
};

/* === 2. STRUK DIGITAL TAMPIL DI DALAM KERANJANG (TANPA TUTUPI LAYAR) === */
window.openBuyerReceipt = (orderId) => {
  const o = (allOrdersCache || []).find(x => x.orderId === orderId) || (window.activePosOrder?.orderId === orderId ? window.activePosOrder : null);
  const box = document.getElementById("sheetContent");
  if (!o || !box) return showToast("Data struk tidak ditemukan");
  const itemsHtml = (o.items || []).map(i => `<div style="display:flex;justify-content:space-between;font-size:11px;padding:3px 0;border-bottom:1px dashed var(--line);"><span>${i.qty}x ${i.name}</span><strong>${rp(i.price * i.qty)}</strong></div>`).join("");
  box.innerHTML = `<div class="sheet-sticky-head"><div class="sheet-head" style="margin-bottom:0;display:flex;justify-content:space-between;align-items:center;"><h2>Struk Digital</h2><button type="button" class="obtn obtn-out" style="padding:4px 10px;font-size:11px;" onclick="window.openCheckout()">← Kembali</button></div></div>
  <div class="verify-box" style="margin-top:8px;background:#FFFDF9;">
    <div style="text-align:center;border-bottom:1px dashed var(--line);padding-bottom:8px;margin-bottom:8px;">
      <strong style="font-size:14px;color:var(--espresso);">DOUBLE'S COFFEE</strong>
      <div style="font-size:10px;color:var(--muted);">${o.orderId} • ${o.table}</div>
      <div style="font-size:10.5px;font-weight:700;margin-top:2px;">Pemesan: ${o.customerName} (${o.method})</div>
    </div>
    ${itemsHtml}
    <div style="display:flex;justify-content:space-between;font-size:13px;font-weight:700;margin-top:8px;color:var(--espresso);"><span>Total Bayar</span><span>${rp(o.total)}</span></div>
    ${o.method === 'TUNAI' ? `<div style="display:flex;justify-content:space-between;font-size:10.5px;color:var(--muted);margin-top:3px;"><span>Tunai: ${rp(o.cashPaid)}</span><span>Kembali: ${rp(o.cashChange)}</span></div>` : ''}
  </div>
  <button type="button" class="btn-primary" style="margin-top:8px;" onclick="downloadReceiptPNG('${o.orderId}')">⬇ Download Struk Digital</button>
  <button type="button" class="obtn obtn-out" style="width:100%;margin-top:6px;padding:8px;" onclick="window.openCheckout()">Tutup Struk</button>`;
};

/* === 3. SELESAI HARI INI (>10, RESET HARIAN) DI ATAS + RIWAYAT 10 TERBARU DI BAWAH === */
window.buildBottomCartHistoryHtml = () => {
  const todayKey = window.getTodayWibKey();
  const allDone = (typeof allOrdersCache !== "undefined" ? allOrdersCache : []).filter(o => o && o.status === "SELESAI");
  const latest10 = allDone.slice(0, 10);
  const latest10Ids = new Set(latest10.map(o => o.orderId));
  const todayOverflow = allDone.filter(o => String(o.createdAt || "").startsWith(todayKey) && !latest10Ids.has(o.orderId));

  const renderCard = (o) => `<div style="padding:7px 8px;background:var(--bg);border:1px solid var(--line);border-radius:10px;margin-bottom:6px;font-size:11px;">
    <div style="display:flex;justify-content:space-between;font-weight:700;"><span>${o.customerName} (${o.table})</span><span>${rp(o.total)}</span></div>
    <div style="color:var(--muted);font-size:10px;margin:2px 0 6px;">${o.orderId} • ${o.method}</div>
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:4px;">
      <button type="button" class="obtn obtn-out" style="padding:5px 4px;font-size:10px;" onclick="openBuyerReceipt('${o.orderId}')">Struk Digital</button>
      <button type="button" class="obtn obtn-out" style="padding:5px 4px;font-size:10px;" onclick="printKitchenReceipt('${o.orderId}')">Dapur</button>
      <button type="button" class="obtn obtn-green" style="padding:5px 4px;font-size:10px;" onclick="printReceiptClean('${o.orderId}')">Cetak Struk</button>
    </div></div>`;

  return `
    ${todayOverflow.length ? `<div style="margin-top:12px;padding-top:10px;border-top:1px dashed var(--line);">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
        <strong style="font-size:11.5px;color:var(--roast);">Selesai Hari Ini (${todayOverflow.length})</strong>
        <span style="font-size:9.5px;color:var(--muted);">Reset otomatis tiap hari</span>
      </div>${todayOverflow.map(renderCard).join("")}</div>` : ""}
    <div style="margin-top:12px;padding-top:10px;border-top:1px dashed var(--line);">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
        <strong style="font-size:11.5px;color:var(--espresso);">Riwayat Pesanan (${latest10.length}/10)</strong>
      </div>
      ${latest10.length ? latest10.map(renderCard).join("") : `<div style="font-size:11px;color:var(--muted);padding:4px 0;">Belum ada riwayat pesanan.</div>`}
    </div>`;
};
window.openCheckout();

/* === KEMBALIKAN STYLE STRUK DIGITAL ASLI (RENDERBUYERRECEIPT) DI DALAM KERANJANG === */
window.openBuyerReceipt = (orderId) => {
  const o = (allOrdersCache || []).find(x => x.orderId === orderId) || (window.activePosOrder?.orderId === orderId ? window.activePosOrder : null);
  if (!o) return showToast("Data struk tidak ditemukan");
  if (typeof renderBuyerReceipt === "function") {
    renderBuyerReceipt(o, false);
  }
  const cm = document.getElementById("checkoutModal");
  if (cm) cm.classList.remove("open");
  const box = document.getElementById("sheetContent");
  if (box) {
    box.querySelectorAll("[onclick*='closeModal']").forEach(btn => {
      btn.setAttribute("onclick", "window.openCheckout()");
    });
  }
};

/* === 1. FIX STRUK DIGITAL: HAPUS DASHBOARD KASIR & TOMBOL KEMBALI KE KERANJANG === */
window.openBuyerReceipt = (orderId) => {
  const o = (allOrdersCache || []).find(x => x.orderId === orderId) || (window.activePosOrder?.orderId === orderId ? window.activePosOrder : null);
  if (!o) return showToast("Data struk tidak ditemukan");
  if (typeof renderBuyerReceipt === "function") renderBuyerReceipt(o, false);
  const cm = document.getElementById("checkoutModal");
  if (cm) cm.classList.remove("open");
  const box = document.getElementById("sheetContent");
  if (box) {
    box.querySelectorAll("button").forEach(btn => {
      const oc = btn.getAttribute("onclick") || "";
      const tx = (btn.textContent || "").trim();
      if (oc.includes("jumpToAdminFromCart") || tx.includes("Dashboard Kasir")) btn.remove();
      else if (oc.includes("closeModal") || tx === "Kembali" || tx === "✕") btn.setAttribute("onclick", "window.openCheckout()");
    });
  }
};

/* === 2. PESANAN BARU OTOMATIS BUKA KERANJANG BARU (TIDAK TERTUTUP ORDER LAMA) === */
const _origUpdateCartForNewOrder = window.updateCartUI;
window.updateCartUI = (animate = false) => {
  if (window.activePosOrder && cartItems.length > 0) {
    window.activePosOrder = null;
    try { localStorage.removeItem("dc_active_pos_order"); } catch(e) {}
  }
  if (typeof window.openCheckout === "function" && !window._renderingLiveCart) {
    window._renderingLiveCart = true;
    try { window.openCheckout(); } finally { window._renderingLiveCart = false; }
  }
};

/* === 3. FIX KETIK 1 HURUF RESET DI APK MEDIAN (ANTI RE-RENDER SAAT MENGETIK) === */
document.addEventListener("focusin", (e) => {
  if (e.target && e.target.isContentEditable) window._isTypingPos = true;
});
document.addEventListener("focusout", (e) => {
  if (e.target && e.target.isContentEditable) setTimeout(() => { window._isTypingPos = false; }, 250);
});
const _safeOpenCheckout = window.openCheckout;
window.openCheckout = () => {
  if (window._isTypingPos) return;
  _safeOpenCheckout();
};

/* === PISAHKAN PESANAN SIAP CETAK DARI KERANJANG AGAR BISA LANGSUNG PESAN LAGI === */
window.pendingPrintOrders = (() => {
  try { return JSON.parse(localStorage.getItem("dc_pending_print_orders") || "[]"); } catch(e) { return []; }
})();
if (window.activePosOrder) {
  if (!window.pendingPrintOrders.some(x => x.orderId === window.activePosOrder.orderId)) {
    window.pendingPrintOrders.unshift(window.activePosOrder);
  }
  window.activePosOrder = null;
  try { localStorage.removeItem("dc_active_pos_order"); } catch(e) {}
}
window.savePendingPrints = () => {
  try { localStorage.setItem("dc_pending_print_orders", JSON.stringify(window.pendingPrintOrders)); } catch(e) {}
};

window.lockOrderForPrint = async () => {
  custName = (document.getElementById("custNameInp")?.textContent || "").trim();
  const rawTbl = (document.getElementById("custTableInp")?.textContent || "").trim();
  custNote = (document.getElementById("custNoteInp")?.textContent || "").trim();
  if (!custName) return showToast("Isi nama pemesan dulu");
  if (!rawTbl) return showToast("Isi nomor meja dulu");
  selectedTable = /^\d+$/.test(rawTbl) ? `Meja ${rawTbl.padStart(2, "0")}` : rawTbl;
  const rawS = cartItems.reduce((s, c) => s + c.price * c.qty, 0);
  const sub = Math.max(0, rawS - calcCartPromo(rawS).disc);
  const paid = payMethod === "TUNAI" ? Number(String(document.getElementById("cashPaidInp")?.textContent || window.cashReceivedAmt || sub).replace(/\D/g, "")) : sub;
  if (payMethod === "TUNAI" && paid < sub) return showToast("Uang tunai kurang dari total!");
  const orderId = "DC-" + Date.now().toString().slice(-6);
  const items = cartItems.map(c => ({ name: `${c.name} (${c.variant})`, qty: c.qty, price: c.price }));
  const ord = {
    orderId, customerName: custName, table: selectedTable, items,
    note: custNote || "-", method: payMethod, subtotal: sub, uniqueCode: 0, total: sub,
    cashPaid: payMethod === "TUNAI" ? paid : 0,
    cashChange: payMethod === "TUNAI" ? Math.max(0, paid - sub) : 0,
    status: "DIPROSES", createdAt: new Date().toISOString()
  };
  window.pendingPrintOrders.unshift(ord);
  window.savePendingPrints();
  if (typeof allOrdersCache !== "undefined") allOrdersCache.unshift(ord);
  cartItems = []; custName = ""; custNote = ""; selectedTable = "Meja 01";
  window.cashReceivedAmt = 0; appliedVoucherCode = "";
  window.openCheckout();
  showToast("Pesanan masuk daftar siap cetak! Silakan input pesanan baru.");
  try { await set(ref(db, "orders/" + ord.orderId), ord); } catch(e) {}
};

window.finishAndPrintReceipt = async (orderId) => {
  const idx = window.pendingPrintOrders.findIndex(x => x.orderId === orderId);
  const ord = idx > -1 ? window.pendingPrintOrders[idx] : (allOrdersCache || []).find(x => x.orderId === orderId);
  if (!ord) return;
  ord.status = "SELESAI";
  if (idx > -1) { window.pendingPrintOrders.splice(idx, 1); window.savePendingPrints(); }
  await set(ref(db, "orders/" + ord.orderId), ord);
  if (typeof printReceiptClean === "function") printReceiptClean(ord.orderId);
  window.openCheckout();
  showToast("Struk dicetak & pesanan selesai!");
};

window.buildPendingPrintHtml = () => {
  if (!window.pendingPrintOrders.length) return "";
  return `<div style="margin-top:12px;padding-top:10px;border-top:1.5px solid var(--espresso);">
    <strong style="display:block;font-size:11.5px;color:var(--espresso);margin-bottom:6px;">Pesanan Siap Cetak (${window.pendingPrintOrders.length})</strong>` +
    window.pendingPrintOrders.map(o => `<div class="verify-box" style="margin-bottom:8px;border:1.5px solid var(--roast);background:#FFFDF9;">
      <div style="display:flex;justify-content:space-between;font-weight:700;font-size:12px;color:var(--espresso);"><span>${o.customerName} • ${o.table}</span><span>${rp(o.total)}</span></div>
      <div style="font-size:10px;color:var(--muted);margin-bottom:4px;">${o.orderId} • ${o.method}</div>
      ${(o.items || []).map(i => `<div style="font-size:11px;">${i.qty}x ${i.name}</div>`).join("")}
      <button type="button" class="obtn obtn-out" style="width:100%;margin-top:6px;padding:6px;font-size:10.5px;font-weight:700;" onclick="openBuyerReceipt('${o.orderId}')">🧾 Lihat &amp; Download Struk Digital</button>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:6px;">
        <button type="button" class="obtn obtn-out" style="padding:7px 4px;font-size:11px;font-weight:700;" onclick="printKitchenReceipt('${o.orderId}')">Cetak Dapur</button>
        <button type="button" class="btn-primary" style="margin-top:0;padding:7px 4px;font-size:11px;" onclick="finishAndPrintReceipt('${o.orderId}')">Cetak Struk &amp; Selesai</button>
      </div>
    </div>`).join("") + `</div>`;
};

const _chainOpenCheckout = window.openCheckout;
window.openCheckout = () => {
  window.activePosOrder = null;
  _chainOpenCheckout();
  const box = document.getElementById("sheetContent");
  if (!box) return;
  const pHtml = window.buildPendingPrintHtml();
  if (pHtml) {
    const firstSep = box.querySelector("div[style*='border-top:1px dashed']");
    if (firstSep) firstSep.insertAdjacentHTML("beforebegin", pHtml);
    else box.insertAdjacentHTML("beforeend", pHtml);
  }
};
window.openCheckout();

/* === SIMPAN REAL-TIME NAMA, MEJA & CATATAN AGAR TIDAK RESET SAAT GANTI QRIS/CASH === */
document.addEventListener("input", (e) => {
  const id = e.target?.id;
  if (id === "custNameInp") custName = e.target.textContent;
  else if (id === "custTableInp") selectedTable = e.target.textContent;
  else if (id === "custNoteInp") custNote = e.target.textContent;
});

const _keepFormSelectPay = window.selectPayMethod;
window.selectPayMethod = (m, el) => {
  const nEl = document.getElementById("custNameInp");
  const tEl = document.getElementById("custTableInp");
  const cEl = document.getElementById("custNoteInp");
  if (nEl) custName = nEl.textContent;
  if (tEl) selectedTable = tEl.textContent;
  if (cEl) custNote = cEl.textContent;
  _keepFormSelectPay(m, el);
};

/* === TAMPILKAN KODE QRIS DI KARTU PESANAN SIAP CETAK === */
window.buildPendingPrintHtml = () => {
  if (!window.pendingPrintOrders.length) return "";
  setTimeout(() => {
    window.pendingPrintOrders.forEach(o => {
      if (o.method === "QRIS") {
        const el = document.getElementById("pendQr-" + o.orderId);
        if (el && !el.dataset.rendered && typeof buildDynamicQRIS === "function" && typeof QRCode !== "undefined") {
          const dyn = buildDynamicQRIS(SAVED_QRIS_RAW, o.total);
          if (dyn) {
            el.innerHTML = "";
            new QRCode(el, { text: dyn, width: 155, height: 155, correctLevel: QRCode.CorrectLevel.L });
            el.dataset.rendered = "1";
          } else {
            el.innerHTML = "<span style='font-size:10.5px;color:var(--muted);'>QRIS belum diatur di Pengaturan</span>";
          }
        }
      }
    });
  }, 50);

  return `<div style="margin-top:12px;padding-top:10px;border-top:1.5px solid var(--espresso);">
    <strong style="display:block;font-size:11.5px;color:var(--espresso);margin-bottom:6px;">Pesanan Siap Cetak (${window.pendingPrintOrders.length})</strong>` +
    window.pendingPrintOrders.map(o => `<div class="verify-box" style="margin-bottom:8px;border:1.5px solid var(--roast);background:#FFFDF9;">
      <div style="display:flex;justify-content:space-between;font-weight:700;font-size:12px;color:var(--espresso);"><span>${o.customerName} • ${o.table}</span><span>${rp(o.total)}</span></div>
      <div style="font-size:10px;color:var(--muted);margin-bottom:4px;">${o.orderId} • ${o.method}</div>
      ${(o.items || []).map(i => `<div style="font-size:11px;">${i.qty}x ${i.name}</div>`).join("")}
      ${o.method === "QRIS" ? `<div style="margin-top:7px;padding:8px;background:var(--surface);border:1px dashed var(--roast);border-radius:10px;text-align:center;">
        <div style="font-size:10.5px;font-weight:700;color:var(--espresso);margin-bottom:5px;">Scan QRIS • ${rp(o.total)}</div>
        <div id="pendQr-${o.orderId}" style="display:flex;justify-content:center;"></div>
      </div>` : ""}
      <button type="button" class="obtn obtn-out" style="width:100%;margin-top:6px;padding:6px;font-size:10.5px;font-weight:700;" onclick="openBuyerReceipt('${o.orderId}')">🧾 Lihat &amp; Download Struk Digital</button>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-top:6px;">
        <button type="button" class="obtn obtn-out" style="padding:7px 4px;font-size:11px;font-weight:700;" onclick="printKitchenReceipt('${o.orderId}')">Cetak Dapur</button>
        <button type="button" class="btn-primary" style="margin-top:0;padding:7px 4px;font-size:11px;" onclick="finishAndPrintReceipt('${o.orderId}')">Cetak Struk &amp; Selesai</button>
      </div>
    </div>`).join("") + `</div>`;
};
window.openCheckout();

/* === AUTO-LOCK PIN SAAT KELUAR APLIKASI (TANPA RE-LOADING SAAT KEMBALI) === */
window._hasBootedOnce = false;
const _markBootPin = window.pressPin;
window.pressPin = (d) => {
  if (typeof checkLockState === "function" && checkLockState()) return;
  if (enteredPin.length >= 4) return;
  if (window._hasBootedOnce && enteredPin.length === 3) {
    const nextPin = enteredPin + d;
    if (nextPin === CURRENT_PIN) {
      enteredPin = "";
      if (typeof updateDots === "function") updateDots();
      localStorage.removeItem("dc_pin_fails");
      localStorage.removeItem("dc_pin_lock_until");
      sessionStorage.setItem("dc_unlocked", "1");
      document.documentElement.classList.remove("is-admin-boot");
      const pf = document.getElementById("pinFloat");
      if (pf) { pf.classList.remove("open"); pf.style.display = "none"; }
      if (typeof enterImmersivePOS === "function") enterImmersivePOS();
      showToast("Layar dibuka kembali");
      return;
    }
  }
  _markBootPin(d);
  if (sessionStorage.getItem("dc_unlocked") === "1") window._hasBootedOnce = true;
};

setInterval(() => {
  if (sessionStorage.getItem("dc_unlocked") === "1") window._hasBootedOnce = true;
}, 800);

document.addEventListener("visibilitychange", () => {
  if (document.hidden && sessionStorage.getItem("dc_unlocked") === "1") {
    sessionStorage.removeItem("dc_unlocked");
    enteredPin = "";
    if (typeof updateDots === "function") updateDots();
    const pf = document.getElementById("pinFloat");
    if (pf) { pf.style.display = "flex"; pf.classList.add("open"); }
  }
});

/* === SINKRONISASI FINAL: RESET PEMBUKUAN & PIN BARU === */
const _origSaveNewPin = window.saveNewPin;
window.saveNewPin = async () => {
  const np = (document.getElementById("newAdminPin")?.value || "").trim();
  await _origSaveNewPin();
  if (/^\d{4}$/.test(np)) {
    window.CURRENT_PIN = np;
    window.ADMIN_PIN = np;
    try { localStorage.setItem("dc_admin_pin", np); } catch(e) {}
  }
};

const _syncResetClick = window.handleResetCardClick;
window.handleResetCardClick = async (btnEl, mode) => {
  const targetMode = mode || (btnEl && btnEl.id === "btnResetAllTest" ? "sold" : "bookkeeping");
  if (targetMode !== "sold") {
    window.pendingPrintOrders = [];
    window.activePosOrder = null;
    try {
      localStorage.removeItem("dc_pending_print_orders");
      localStorage.removeItem("dc_active_pos_order");
    } catch(e) {}
  }
  await _syncResetClick(btnEl, mode);
  if (typeof window.openCheckout === "function") window.openCheckout();
};

/* === ANTI-KEDIP & AUTO-SCROLL INPUT KE ATAS KEYBOARD HP === */
window.scrollPosInputVisible = (el) => {
  if (!el) return;
  setTimeout(() => {
    try { el.scrollIntoView({ behavior: "smooth", block: "center" }); } catch(e) {}
  }, 260);
};

document.addEventListener("focusin", (e) => {
  const el = e.target;
  if (el && (el.isContentEditable || el.tagName === "INPUT" || el.tagName === "TEXTAREA")) {
    window._isTypingPos = true;
    window.scrollPosInputVisible(el);
  }
});

if (window.visualViewport) {
  window.visualViewport.addEventListener("resize", () => {
    const active = document.activeElement;
    if (active && (active.isContentEditable || active.tagName === "INPUT")) {
      window.scrollPosInputVisible(active);
    }
  });
}

/* === AUTO-SAVE KERANJANG & PULIHKAN PESANAN SAAT TAB DIBUANG/DIBUKA ULANG === */
window.saveDraftCartState = () => {
  try {
    localStorage.setItem("dc_draft_cart_v1", JSON.stringify({
      cartItems: cartItems || [],
      custName: custName || "",
      selectedTable: selectedTable || "Meja 01",
      custNote: custNote || "",
      payMethod: payMethod || "QRIS",
      cashReceivedAmt: window.cashReceivedAmt || 0
    }));
  } catch(e) {}
};

try {
  const rawDraft = localStorage.getItem("dc_draft_cart_v1");
  if (rawDraft) {
    const d = JSON.parse(rawDraft);
    if (Array.isArray(d.cartItems) && d.cartItems.length) {
      cartItems = d.cartItems;
      custName = d.custName || "";
      selectedTable = d.selectedTable || "Meja 01";
      custNote = d.custNote || "";
      payMethod = d.payMethod || "QRIS";
      window.cashReceivedAmt = Number(d.cashReceivedAmt || 0);
    }
  }
} catch(e) {}

const _saveWrapCheckout = window.openCheckout;
window.openCheckout = () => {
  window.saveDraftCartState();
  _saveWrapCheckout();
};

const _saveWrapLock = window.lockOrderForPrint;
window.lockOrderForPrint = async () => {
  await _saveWrapLock();
  try { localStorage.removeItem("dc_draft_cart_v1"); } catch(e) {}
};

document.addEventListener("input", () => { window.saveDraftCartState(); });
window.openCheckout();

/* === STRIP OMZET & TOTAL SELESAI HARI INI DI PALING ATAS KERANJANG (RESET 24 JAM) === */
window.getTodayWibKey = () => new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Jakarta" });

window.buildTopOmzetBarHtml = () => {
  const todayKey = window.getTodayWibKey();
  const todayDone = (typeof allOrdersCache !== "undefined" ? allOrdersCache : [])
    .filter(o => o && o.status === "SELESAI" && String(o.createdAt || "").startsWith(todayKey));
  const omzet = todayDone.reduce((s, o) => s + Number(o.total || 0), 0);
  return `<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:8px;padding:7px 9px;background:var(--bg);border:1px solid var(--line);border-radius:11px;">
    <div>
      <div style="font-size:9.5px;color:var(--muted);font-weight:600;">Omzet Hari Ini</div>
      <strong style="font-size:12.5px;color:var(--espresso);">${rp(omzet)}</strong>
    </div>
    <div style="border-left:1px solid var(--line);padding-left:8px;">
      <div style="font-size:9.5px;color:var(--muted);font-weight:600;">Selesai Hari Ini</div>
      <strong style="font-size:12.5px;color:#2E7D32;">${todayDone.length} Pesanan</strong>
    </div>
  </div>`;
};

const _omzetWrapCheckout = window.openCheckout;
window.openCheckout = () => {
  _omzetWrapCheckout();
  const box = document.getElementById("sheetContent");
  if (!box) return;
  const existingBar = document.getElementById("topCartOmzetBar");
  if (existingBar) existingBar.remove();
  box.insertAdjacentHTML("afterbegin", `<div id="topCartOmzetBar">${window.buildTopOmzetBarHtml()}</div>`);
};
window.openCheckout();

/* === HILANGKAN KEDIP SAAT MENUTUP KEYBOARD HP === */
window._initialStableH = window.innerHeight;
if (window._initialStableH > 260) {
  document.documentElement.style.setProperty("--stable-vh", window._initialStableH + "px");
}

document.addEventListener("focusout", (e) => {
  const el = e.target;
  if (el && (el.isContentEditable || el.tagName === "INPUT" || el.tagName === "TEXTAREA")) {
    window._justClosedKb = true;
    setTimeout(() => { window._justClosedKb = false; window._isTypingPos = false; }, 600);
  }
});

const _noBlinkCheckout = window.openCheckout;
window.openCheckout = () => {
  if (window._isTypingPos || window._justClosedKb) return;
  _noBlinkCheckout();
};

/* === TAB SELESAI DI BAWAH OMZET -> BUKA HALAMAN PENUH SELESAI HARI INI (>10 ORDER) === */
window.viewingSelesaiFull = false;

window.getTodayOverflowOrders = () => {
  const todayKey = window.getTodayWibKey ? window.getTodayWibKey() : new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Jakarta" });
  const allDone = (typeof allOrdersCache !== "undefined" ? allOrdersCache : []).filter(o => o && o.status === "SELESAI");
  const latest10Ids = new Set(allDone.slice(0, 10).map(o => o.orderId));
  return allDone.filter(o => String(o.createdAt || "").startsWith(todayKey) && !latest10Ids.has(o.orderId));
};

window.buildBottomCartHistoryHtml = () => {
  const allDone = (typeof allOrdersCache !== "undefined" ? allOrdersCache : []).filter(o => o && o.status === "SELESAI");
  const latest10 = allDone.slice(0, 10);
  const renderCard = (o) => `<div style="padding:7px 8px;background:var(--bg);border:1px solid var(--line);border-radius:10px;margin-bottom:6px;font-size:11px;">
    <div style="display:flex;justify-content:space-between;font-weight:700;"><span>${o.customerName} (${o.table})</span><span>${rp(o.total)}</span></div>
    <div style="color:var(--muted);font-size:10px;margin:2px 0 6px;">${o.orderId} • ${o.method}</div>
    <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:4px;">
      <button type="button" class="obtn obtn-out" style="padding:5px 4px;font-size:10px;" onclick="openBuyerReceipt('${o.orderId}')">Struk Digital</button>
      <button type="button" class="obtn obtn-out" style="padding:5px 4px;font-size:10px;" onclick="printKitchenReceipt('${o.orderId}')">Dapur</button>
      <button type="button" class="obtn obtn-green" style="padding:5px 4px;font-size:10px;" onclick="printReceiptClean('${o.orderId}')">Cetak Struk</button>
    </div></div>`;
  return `<div style="margin-top:12px;padding-top:10px;border-top:1px dashed var(--line);">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
      <strong style="font-size:11.5px;color:var(--espresso);">Riwayat Pesanan (${latest10.length}/10)</strong>
    </div>
    ${latest10.length ? latest10.map(renderCard).join("") : `<div style="font-size:11px;color:var(--muted);padding:4px 0;">Belum ada riwayat pesanan.</div>`}
  </div>`;
};

const _tabSelesaiCheckout = window.openCheckout;
window.openCheckout = () => {
  const box = document.getElementById("sheetContent");
  if (window.viewingSelesaiFull && box) {
    const overflow = window.getTodayOverflowOrders();
    const renderCard = (o) => `<div style="padding:8px 10px;background:var(--bg);border:1px solid var(--line);border-radius:11px;margin-bottom:7px;font-size:11.5px;">
      <div style="display:flex;justify-content:space-between;font-weight:700;color:var(--espresso);"><span>${o.customerName} (${o.table})</span><span>${rp(o.total)}</span></div>
      <div style="color:var(--muted);font-size:10px;margin:2px 0 6px;">${o.orderId} • ${o.method}</div>
      <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:5px;">
        <button type="button" class="obtn obtn-out" style="padding:6px 4px;font-size:10.5px;" onclick="openBuyerReceipt('${o.orderId}')">Struk Digital</button>
        <button type="button" class="obtn obtn-out" style="padding:6px 4px;font-size:10.5px;" onclick="printKitchenReceipt('${o.orderId}')">Dapur</button>
        <button type="button" class="obtn obtn-green" style="padding:6px 4px;font-size:10.5px;" onclick="printReceiptClean('${o.orderId}')">Cetak Struk</button>
      </div></div>`;
    box.innerHTML = `<div id="topCartOmzetBar">${window.buildTopOmzetBarHtml()}</div>
      <div class="sheet-sticky-head"><div class="sheet-head" style="margin-bottom:0;display:flex;justify-content:space-between;align-items:center;">
        <h2>Selesai Hari Ini (${overflow.length})</h2>
        <button type="button" class="obtn obtn-out" style="padding:5px 11px;font-size:11px;font-weight:700;" onclick="window.viewingSelesaiFull=false;window.openCheckout();">← Keranjang</button>
      </div></div>
      <div style="font-size:10px;color:var(--muted);margin:6px 0 8px;">Pesanan selesai hari ini yang melewati 10 riwayat terbaru (reset otomatis tiap 24 jam).</div>
      ${overflow.length ? overflow.map(renderCard).join("") : `<div style="text-align:center;padding:28px 12px;color:var(--muted);font-size:12px;">Belum ada pesanan selesai yang melewati 10 riwayat hari ini.</div>`}`;
    return;
  }
  _tabSelesaiCheckout();
  if (!box) return;
  const omzetBar = document.getElementById("topCartOmzetBar");
  const overflowCount = window.getTodayOverflowOrders().length;
  const tabBtn = `<button type="button" onclick="window.viewingSelesaiFull=true;window.openCheckout();" style="width:100%;display:flex;justify-content:space-between;align-items:center;padding:7px 11px;margin-bottom:8px;border-radius:10px;border:1.5px solid var(--espresso);background:var(--surface);color:var(--espresso);font-size:11.5px;font-weight:700;cursor:pointer;">
    <span>📋 Selesai Hari Ini (Lewat 10 Riwayat)</span>
    <span style="background:var(--espresso);color:var(--bg);padding:2px 8px;border-radius:99px;font-size:10.5px;">${overflowCount} →</span>
  </button>`;
  if (omzetBar) omzetBar.insertAdjacentHTML("afterend", tabBtn);
};
window.openCheckout();

/* === DUKUNGAN GESER KATEGORI PAKAI MOUSE DRAG & RODA SCROLL === */
(() => {
  const nav = document.getElementById("catTabs");
  if (!nav) return;
  nav.addEventListener("wheel", (e) => {
    if (e.deltaY !== 0) {
      e.preventDefault();
      nav.scrollLeft += e.deltaY;
    }
  }, { passive: false });

  let isDown = false, startX = 0, scrollLeft = 0, moved = false;
  nav.addEventListener("mousedown", (e) => {
    isDown = true; moved = false;
    startX = e.pageX - nav.offsetLeft;
    scrollLeft = nav.scrollLeft;
  });
  window.addEventListener("mouseup", () => { isDown = false; });
  nav.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    const x = e.pageX - nav.offsetLeft;
    if (Math.abs(x - startX) > 4) moved = true;
    nav.scrollLeft = scrollLeft - (x - startX) * 1.4;
  });
  nav.addEventListener("click", (e) => {
    if (moved) { e.stopImmediatePropagation(); e.preventDefault(); moved = false; }
  }, true);
})();
