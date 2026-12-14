import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getDatabase, ref, set, onValue } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-database.js";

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

const MENU_ITEMS = [
  { id: "m1", name: "Double's Aren Latte", price: 22000, cat: "Coffee", img: svgThumb("#E6D8C8", "Aren Latte") },
  { id: "m2", name: "Classic Americano", price: 18000, cat: "Coffee", img: svgThumb("#DFD0BE", "Americano") },
  { id: "m3", name: "Caramel Macchiato", price: 25000, cat: "Coffee", img: svgThumb("#EADBC9", "Macchiato") },
  { id: "m4", name: "Kyoto Matcha Latte", price: 24000, cat: "Non-Coffee", img: svgThumb("#DCE3D3", "Matcha") },
  { id: "m5", name: "Belgian Choco", price: 23000, cat: "Non-Coffee", img: svgThumb("#DECFC6", "Choco") },
  { id: "m6", name: "Butter Croissant", price: 19000, cat: "Pastry", img: svgThumb("#EFE2CE", "Croissant") }
];

let cart = {}, activeCat = "All";
const rp = (n) => "Rp" + n.toLocaleString("id-ID");
const tableSelect = document.getElementById("tableSelect");

function renderMenu() {
  const grid = document.getElementById("menuGrid");
  const list = activeCat === "All" ? MENU_ITEMS : MENU_ITEMS.filter(i => i.cat === activeCat);
  grid.innerHTML = list.map(item => {
    const qty = cart[item.id] || 0;
    const btn = qty === 0
      ? `<button class="btn-add" onclick="updateQty('${item.id}',1)">+</button>`
      : `<div class="qty-box"><button onclick="updateQty('${item.id}',-1)">−</button><span>${qty}</span><button onclick="updateQty('${item.id}',1)">+</button></div>`;
    return `<div class="card"><img class="card-img" src="${item.img}" /><div class="card-body"><div class="card-title">${item.name}</div><div class="card-foot"><span class="price">${rp(item.price)}</span>${btn}</div></div></div>`;
  }).join("");
}

window.updateQty = (id, d) => {
  cart[id] = (cart[id] || 0) + d;
  if (cart[id] <= 0) delete cart[id];
  renderMenu();
  updateCartBar();
};

function updateCartBar() {
  let q = 0, p = 0;
  for (const [id, qty] of Object.entries(cart)) {
    const m = MENU_ITEMS.find(x => x.id === id);
    if (m) { q += qty; p += m.price * qty; }
  }
  const bar = document.getElementById("cartBar");
  bar.classList.toggle("show", q > 0);
  if (q > 0) {
    document.getElementById("cartCount").textContent = `${q} Item`;
    document.getElementById("cartTableLabel").textContent = tableSelect.value;
    document.getElementById("cartTotal").textContent = rp(p);
  }
}

document.querySelectorAll(".cat-btn").forEach(b => b.addEventListener("click", () => {
  document.querySelectorAll(".cat-btn").forEach(x => x.classList.remove("active"));
  b.classList.add("active");
  activeCat = b.dataset.cat;
  renderMenu();
}));

window.closeModal = () => document.getElementById("checkoutModal").classList.remove("open");
window.openCheckout = () => {
  let rows = "", sub = 0;
  for (const [id, qty] of Object.entries(cart)) {
    const m = MENU_ITEMS.find(x => x.id === id);
    sub += m.price * qty;
    rows += `<div class="order-row"><span>${qty}x ${m.name}</span><strong>${rp(m.price * qty)}</strong></div>`;
  }
  document.getElementById("sheetContent").innerHTML = `
    <div class="sheet-head"><h2>Pesanan • ${tableSelect.value}</h2><button class="close-btn" onclick="closeModal()">✕</button></div>
    ${rows}<div class="order-row" style="border:none;font-size:15px;"><span>Total</span><strong>${rp(sub)}</strong></div>
    <button class="btn-primary" onclick="closeModal();showToast('Checkout siap dihubungkan di Tahap 4')">Lanjut Bayar</button>`;
  document.getElementById("checkoutModal").classList.add("open");
};

let CURRENT_PIN = "1234";
onValue(ref(db, "settings/adminPin"), (snap) => { if (snap.val()) CURRENT_PIN = String(snap.val()); });
window.showToast = (msg) => {
  const t = document.getElementById("ssToast");
  document.getElementById("ssToastMsg").textContent = msg;
  t.classList.add("show");
  clearTimeout(window._tTimer);
  window._tTimer = setTimeout(() => t.classList.remove("show"), 2600);
};

window.isAdmUrl = () => location.hash === "#admin" || location.search.includes("admin");

window.closeFloat = (id) => {
  document.getElementById(id).classList.remove("open");
  if (isAdmUrl()) document.getElementById("reopenAdminBtn").style.display = "block";
};

let enteredPin = "";
function updateDots() {
  document.querySelectorAll("#iosDots .ios-dot").forEach((d, idx) => {
    d.classList.toggle("filled", idx < enteredPin.length);
  });
}

let gearState = "closed"; // closed | home | sub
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
  document.getElementById("gearToggleBtn").innerHTML = open ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>' : '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>';
};

window.openGearSub = (sub, title) => {
  gearState = "sub";
  document.getElementById("gearHomeGrid").style.display = "none";
  document.querySelectorAll(".gear-sub").forEach(s => s.style.display = "none");
  document.getElementById("gearSub-" + sub).style.display = "block";
  document.getElementById("admHeaderTitle").textContent = title;
  document.getElementById("gearToggleBtn").innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>';
};

window.openBookkeepingShortcut = () => {
  gearState = "closed";
  toggleGearPage();
  openGearSub("book", "Pembukuan Lengkap");
};

window.switchAdmTab = (tab, el) => {
  document.querySelectorAll(".adm-panel").forEach(p => p.classList.remove("active"));
  document.querySelectorAll(".adm-tab-btn").forEach(b => b.classList.remove("active"));
  document.getElementById("admPanel-" + tab).classList.add("active");
  el.classList.add("active");
};

let lockTimer = null;
function getLockUntil() { return parseInt(localStorage.getItem("dc_pin_lock_until") || "0", 10); }
function getFailCount() { return parseInt(localStorage.getItem("dc_pin_fails") || "0", 10); }

function checkLockState() {
  const sub = document.getElementById("pinSubText");
  const pad = document.querySelector(".ios-pad");
  const rem = Math.ceil((getLockUntil() - Date.now()) / 1000);
  if (rem > 0) {
    if (pad) { pad.style.opacity = "0.35"; pad.style.pointerEvents = "none"; }
    const m = String(Math.floor(rem / 60)).padStart(2, "0");
    const s = String(rem % 60).padStart(2, "0");
    if (sub) { sub.style.color = "#C62828"; sub.textContent = `Terkunci • Coba lagi dalam ${m}:${s}`; }
    return true;
  } else {
    if (pad) { pad.style.opacity = "1"; pad.style.pointerEvents = "auto"; }
    if (sub) { sub.style.color = "var(--muted)"; sub.textContent = "Akses Kasir Double's Coffee"; }
    if (lockTimer) { clearInterval(lockTimer); lockTimer = null; }
    return false;
  }
}

function startLockCountdown() {
  checkLockState();
  if (!lockTimer) {
    lockTimer = setInterval(() => {
      if (!checkLockState()) clearInterval(lockTimer);
    }, 1000);
  }
}

window.openAdminFloat = () => {
  document.getElementById("reopenAdminBtn").style.display = "none";
  if (sessionStorage.getItem("dc_unlocked") === "1") {
    document.getElementById("adminFloat").classList.add("open");
  } else {
    enteredPin = "";
    updateDots();
    document.getElementById("pinFloat").classList.add("open");
    startLockCountdown();
  }
};

window.pressPin = (digit) => {
  if (checkLockState() || enteredPin.length >= 4) return;
  enteredPin += digit;
  updateDots();
  if (enteredPin.length === 4) {
    setTimeout(() => {
      if (enteredPin === CURRENT_PIN) {
        localStorage.removeItem("dc_pin_fails");
        localStorage.removeItem("dc_pin_lock_until");
        sessionStorage.setItem("dc_unlocked", "1");
        document.documentElement.classList.remove("is-admin-boot");
        document.getElementById("pinFloat").classList.remove("open");
        document.getElementById("adminFloat").classList.add("open");
        showToast("Selamat datang, Kasir Double's Coffee");
      } else {
        const fails = getFailCount() + 1;
        localStorage.setItem("dc_pin_fails", String(fails));
        const dots = document.getElementById("iosDots");
        dots.classList.add("shake");

        if (fails === 3) {
          localStorage.setItem("dc_pin_lock_until", String(Date.now() + 60 * 1000));
          showToast("Salah 3x! Terkunci selama 1 menit");
          startLockCountdown();
        } else if (fails >= 4) {
          localStorage.setItem("dc_pin_lock_until", String(Date.now() + 10 * 60 * 1000));
          showToast("Passcode salah! Terkunci 10 menit");
          startLockCountdown();
        } else {
          showToast(`Passcode salah (Percobaan ${fails}/3)`);
        }

        setTimeout(() => {
          dots.classList.remove("shake");
          enteredPin = "";
          updateDots();
        }, 380);
      }
    }, 140);
  }
};

window.saveNewPin = async () => {
  const op = document.getElementById("oldAdminPin").value.trim();
  const np = document.getElementById("newAdminPin").value.trim();
  const cp = document.getElementById("confirmAdminPin").value.trim();

  if (op !== CURRENT_PIN) {
    showToast("Passcode lama tidak sesuai");
    return;
  }
  if (!/^\d{4}$/.test(np)) {
    showToast("Passcode baru harus tepat 4 digit angka");
    return;
  }
  if (np === op) {
    showToast("Passcode baru tidak boleh sama dengan yang lama");
    return;
  }
  if (np !== cp) {
    showToast("Konfirmasi passcode baru tidak cocok");
    return;
  }

  await set(ref(db, "settings/adminPin"), np);
  document.getElementById("oldAdminPin").value = "";
  document.getElementById("newAdminPin").value = "";
  document.getElementById("confirmAdminPin").value = "";
  showToast("Passcode baru berhasil diperbarui!");
};

window.delPin = () => {
  enteredPin = enteredPin.slice(0, -1);
  updateDots();
};

window.addEventListener("hashchange", () => { if (isAdmUrl()) openAdminFloat(); });
if (isAdmUrl()) openAdminFloat();
renderMenu();
