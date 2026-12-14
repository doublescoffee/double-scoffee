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
  
let allOrdersCache = [];
window.changeOrderStatus = async (orderId, newStatus) => {
  await set(ref(db, `orders/${orderId}/status`), newStatus);
  showToast(newStatus === "LUNAS" ? "Pembayaran diterima • Masuk antrean" : "Pesanan ditandai selesai");
};
window.openKasirReceipt = (orderId) => {
  const o = allOrdersCache.find(x => x.orderId === orderId);
  if (o) renderBuyerReceipt(o);
};
window.downloadKasirCSV = () => {
  const paid = allOrdersCache.filter(o => o.status === "LUNAS" || o.status === "SELESAI");
  let csv = "OrderID,Waktu,Meja,Metode,Total,Item\n";
  paid.forEach(o => {
    const it = (o.items || []).map(i => `${i.qty}x ${i.name}`).join(" | ");
    csv += `${o.orderId},${o.createdAt},${o.table},${o.method},${o.total},"${it}"\n`;
  });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  a.download = "pembukuan-doubles-coffee.csv"; a.click();
  showToast("File pembukuan .CSV diunduh");
};

onValue(ref(db, "orders"), (snap) => {
  const val = snap.val() || {};
  allOrdersCache = Object.values(val).sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
  const masuk = allOrdersCache.filter(o => o.status === "PENDING");
  const proses = allOrdersCache.filter(o => o.status === "LUNAS");
  const selesai = allOrdersCache.filter(o => o.status === "SELESAI");
  const allPaid = [...proses, ...selesai];

  let omzet = 0, qrisSum = 0, tunaiSum = 0;
  allPaid.forEach(o => {
    const t = Number(o.total || 0); omzet += t;
    if (o.method === "QRIS") qrisSum += t; else tunaiSum += t;
  });
  if (document.getElementById("topOmzetText")) document.getElementById("topOmzetText").textContent = rp(omzet);
  updateTopCounter();

  const pMasuk = document.getElementById("admPanel-masuk");
  if (pMasuk && masuk.length) {
    pMasuk.innerHTML = masuk.map(o => `<div class="ord-card">
      <div class="ord-top"><span class="ord-id">${o.table} • ${o.orderId}</span><span class="ord-badge b-pending">MENUNGGU</span></div>
      <div class="ord-items">${(o.items || []).map(i => `${i.qty}x ${i.name}`).join(", ")}</div>
      <div class="ord-meta">Catatan: ${o.note || "-"} • <strong>${o.method} (${rp(o.total)})</strong></div>
      <div class="ord-actions"><button class="obtn obtn-green" onclick="changeOrderStatus('${o.orderId}', 'LUNAS')">✓ Terima ${o.method === 'TUNAI' ? 'Tunai' : 'QRIS'}</button></div>
    </div>`).join("");
  }

  const pProses = document.getElementById("admPanel-proses");
  if (pProses && proses.length) {
    pProses.innerHTML = proses.map(o => `<div class="ord-card">
      <div class="ord-top"><span class="ord-id">${o.table} • ${o.orderId}</span><span class="ord-badge b-lunas">LUNAS • ${o.method}</span></div>
      <div class="ord-items">${(o.items || []).map(i => `${i.qty}x ${i.name}`).join(", ")}</div>
      <div class="ord-meta">Catatan: ${o.note || "-"} • <strong>${rp(o.total)}</strong></div>
      <div class="ord-actions">
        <button class="obtn obtn-dark" onclick="changeOrderStatus('${o.orderId}', 'SELESAI')">✓ Pesanan Selesai</button>
        <button class="obtn obtn-out" onclick="openKasirReceipt('${o.orderId}')">Struk</button>
      </div>
    </div>`).join("");
  }

  const pSelesai = document.getElementById("admPanel-selesai");
  if (pSelesai && selesai.length) {
    pSelesai.innerHTML = selesai.map(o => `<div class="ord-card">
      <div class="ord-top"><span class="ord-id">${o.table} • ${o.orderId}</span><span class="ord-badge b-selesai">SELESAI</span></div>
      <div class="ord-items">${(o.items || []).map(i => `${i.qty}x ${i.name}`).join(", ")}</div>
      <div class="ord-meta">${o.method} • <strong>${rp(o.total)}</strong></div>
      <div class="ord-actions"><button class="obtn obtn-out" style="width:100%;" onclick="openKasirReceipt('${o.orderId}')">Lihat & Cetak Struk</button></div>
    </div>`).join("");
  }

  const gBook = document.getElementById("gearSub-book");
  if (gBook) {
    const rows = allPaid.map(o => `<div class="order-row"><span><strong>${o.orderId}</strong> (${o.table} • ${o.method})</span><strong style="color:#2E7D32;">${rp(o.total)}</strong></div>`).join("");
    gBook.innerHTML = `<div class="adm-box"><h4>Rekap Pembukuan Otomatis</h4>
      <div class="order-row"><span>Total Omzet Lunas</span><strong>${rp(omzet)}</strong></div>
      <div class="order-row"><span>Pemasukan QRIS</span><strong>${rp(qrisSum)}</strong></div>
      <div class="order-row" style="border:none;"><span>Pemasukan Tunai</span><strong>${rp(tunaiSum)}</strong></div>
      <button class="btn-primary" style="margin-top:10px;" onclick="downloadKasirCSV()">Download Laporan Excel (.CSV)</button></div>
      <div class="adm-box"><h4>Riwayat Uang Masuk (${allPaid.length})</h4>${rows || "<p>Belum ada transaksi lunas.</p>"}</div>`;
  }
});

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
  
let allOrdersCache = [];
window.changeOrderStatus = async (orderId, newStatus) => {
  await set(ref(db, `orders/${orderId}/status`), newStatus);
  showToast(newStatus === "LUNAS" ? "Pembayaran diterima • Masuk antrean" : "Pesanan ditandai selesai");
};
window.openKasirReceipt = (orderId) => {
  const o = allOrdersCache.find(x => x.orderId === orderId);
  if (o) renderBuyerReceipt(o);
};
window.downloadKasirCSV = () => {
  const paid = allOrdersCache.filter(o => o.status === "LUNAS" || o.status === "SELESAI");
  let csv = "OrderID,Waktu,Meja,Metode,Total,Item\n";
  paid.forEach(o => {
    const it = (o.items || []).map(i => `${i.qty}x ${i.name}`).join(" | ");
    csv += `${o.orderId},${o.createdAt},${o.table},${o.method},${o.total},"${it}"\n`;
  });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  a.download = "pembukuan-doubles-coffee.csv"; a.click();
  showToast("File pembukuan .CSV diunduh");
};

onValue(ref(db, "orders"), (snap) => {
  const val = snap.val() || {};
  allOrdersCache = Object.values(val).sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
  const masuk = allOrdersCache.filter(o => o.status === "PENDING");
  const proses = allOrdersCache.filter(o => o.status === "LUNAS");
  const selesai = allOrdersCache.filter(o => o.status === "SELESAI");
  const allPaid = [...proses, ...selesai];

  let omzet = 0, qrisSum = 0, tunaiSum = 0;
  allPaid.forEach(o => {
    const t = Number(o.total || 0); omzet += t;
    if (o.method === "QRIS") qrisSum += t; else tunaiSum += t;
  });
  if (document.getElementById("topOmzetText")) document.getElementById("topOmzetText").textContent = rp(omzet);
  updateTopCounter();

  const pMasuk = document.getElementById("admPanel-masuk");
  if (pMasuk && masuk.length) {
    pMasuk.innerHTML = masuk.map(o => `<div class="ord-card">
      <div class="ord-top"><span class="ord-id">${o.table} • ${o.orderId}</span><span class="ord-badge b-pending">MENUNGGU</span></div>
      <div class="ord-items">${(o.items || []).map(i => `${i.qty}x ${i.name}`).join(", ")}</div>
      <div class="ord-meta">Catatan: ${o.note || "-"} • <strong>${o.method} (${rp(o.total)})</strong></div>
      <div class="ord-actions"><button class="obtn obtn-green" onclick="changeOrderStatus('${o.orderId}', 'LUNAS')">✓ Terima ${o.method === 'TUNAI' ? 'Tunai' : 'QRIS'}</button></div>
    </div>`).join("");
  }

  const pProses = document.getElementById("admPanel-proses");
  if (pProses && proses.length) {
    pProses.innerHTML = proses.map(o => `<div class="ord-card">
      <div class="ord-top"><span class="ord-id">${o.table} • ${o.orderId}</span><span class="ord-badge b-lunas">LUNAS • ${o.method}</span></div>
      <div class="ord-items">${(o.items || []).map(i => `${i.qty}x ${i.name}`).join(", ")}</div>
      <div class="ord-meta">Catatan: ${o.note || "-"} • <strong>${rp(o.total)}</strong></div>
      <div class="ord-actions">
        <button class="obtn obtn-dark" onclick="changeOrderStatus('${o.orderId}', 'SELESAI')">✓ Pesanan Selesai</button>
        <button class="obtn obtn-out" onclick="openKasirReceipt('${o.orderId}')">Struk</button>
      </div>
    </div>`).join("");
  }

  const pSelesai = document.getElementById("admPanel-selesai");
  if (pSelesai && selesai.length) {
    pSelesai.innerHTML = selesai.map(o => `<div class="ord-card">
      <div class="ord-top"><span class="ord-id">${o.table} • ${o.orderId}</span><span class="ord-badge b-selesai">SELESAI</span></div>
      <div class="ord-items">${(o.items || []).map(i => `${i.qty}x ${i.name}`).join(", ")}</div>
      <div class="ord-meta">${o.method} • <strong>${rp(o.total)}</strong></div>
      <div class="ord-actions"><button class="obtn obtn-out" style="width:100%;" onclick="openKasirReceipt('${o.orderId}')">Lihat & Cetak Struk</button></div>
    </div>`).join("");
  }

  const gBook = document.getElementById("gearSub-book");
  if (gBook) {
    const rows = allPaid.map(o => `<div class="order-row"><span><strong>${o.orderId}</strong> (${o.table} • ${o.method})</span><strong style="color:#2E7D32;">${rp(o.total)}</strong></div>`).join("");
    gBook.innerHTML = `<div class="adm-box"><h4>Rekap Pembukuan Otomatis</h4>
      <div class="order-row"><span>Total Omzet Lunas</span><strong>${rp(omzet)}</strong></div>
      <div class="order-row"><span>Pemasukan QRIS</span><strong>${rp(qrisSum)}</strong></div>
      <div class="order-row" style="border:none;"><span>Pemasukan Tunai</span><strong>${rp(tunaiSum)}</strong></div>
      <button class="btn-primary" style="margin-top:10px;" onclick="downloadKasirCSV()">Download Laporan Excel (.CSV)</button></div>
      <div class="adm-box"><h4>Riwayat Uang Masuk (${allPaid.length})</h4>${rows || "<p>Belum ada transaksi lunas.</p>"}</div>`;
  }
});

renderMenu();
}));

window.closeModal = () => document.getElementById("checkoutModal").classList.remove("open");
let payMethod = "QRIS";
window.selectPayMethod = (m, el) => {
  payMethod = m;
  document.querySelectorAll(".pay-opt").forEach(o => o.classList.remove("selected"));
  el.classList.add("selected");
};

window.openCheckout = () => {
  let rows = "", sub = 0;
  for (const [id, qty] of Object.entries(cart)) {
    const m = MENU_ITEMS.find(x => x.id === id);
    if (!m) continue;
    sub += m.price * qty;
    rows += `<div class="order-row"><span>${qty}x ${m.name}</span><strong>${rp(m.price * qty)}</strong></div>`;
  }
  document.getElementById("sheetContent").innerHTML = `
    <div class="sheet-head"><h2>Pesanan • ${tableSelect.value}</h2><button class="close-btn" onclick="closeModal()">✕</button></div>
    ${rows}
    <input type="text" id="orderNoteInput" class="note-input" placeholder="Catatan (less sugar, extra ice)..." />
    <div class="pay-methods">
      <div class="pay-opt ${payMethod === 'QRIS' ? 'selected' : ''}" onclick="selectPayMethod('QRIS', this)">QRIS Otomatis</div>
      <div class="pay-opt ${payMethod === 'TUNAI' ? 'selected' : ''}" onclick="selectPayMethod('TUNAI', this)">Tunai di Kasir</div>
    </div>
    <div class="order-row" style="border:none;font-size:15px;"><span>Total</span><strong>${rp(sub)}</strong></div>
    <button class="btn-primary" onclick="submitCustomerOrder(${sub})">Konfirmasi & Bayar</button>`;
  document.getElementById("checkoutModal").classList.add("open");
};

window.submitCustomerOrder = async (subtotal) => {
  const uniqueCode = payMethod === "QRIS" ? Math.floor(Math.random() * 89) + 11 : 0;
  const total = subtotal + uniqueCode;
  const orderId = "DC-" + Date.now().toString().slice(-6);
  const items = Object.entries(cart).map(([id, qty]) => {
    const m = MENU_ITEMS.find(x => x.id === id);
    return { name: m.name, qty, price: m.price };
  });
  const note = document.getElementById("orderNoteInput").value.trim() || "-";
  const orderData = {
    orderId, table: tableSelect.value, items, note,
    method: payMethod, subtotal, uniqueCode, total,
    status: "PENDING", createdAt: new Date().toISOString()
  };
  await set(ref(db, "orders/" + orderId), orderData);
  cart = {}; 
let allOrdersCache = [];
window.changeOrderStatus = async (orderId, newStatus) => {
  await set(ref(db, `orders/${orderId}/status`), newStatus);
  showToast(newStatus === "LUNAS" ? "Pembayaran diterima • Masuk antrean" : "Pesanan ditandai selesai");
};
window.openKasirReceipt = (orderId) => {
  const o = allOrdersCache.find(x => x.orderId === orderId);
  if (o) renderBuyerReceipt(o);
};
window.downloadKasirCSV = () => {
  const paid = allOrdersCache.filter(o => o.status === "LUNAS" || o.status === "SELESAI");
  let csv = "OrderID,Waktu,Meja,Metode,Total,Item\n";
  paid.forEach(o => {
    const it = (o.items || []).map(i => `${i.qty}x ${i.name}`).join(" | ");
    csv += `${o.orderId},${o.createdAt},${o.table},${o.method},${o.total},"${it}"\n`;
  });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  a.download = "pembukuan-doubles-coffee.csv"; a.click();
  showToast("File pembukuan .CSV diunduh");
};

onValue(ref(db, "orders"), (snap) => {
  const val = snap.val() || {};
  allOrdersCache = Object.values(val).sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
  const masuk = allOrdersCache.filter(o => o.status === "PENDING");
  const proses = allOrdersCache.filter(o => o.status === "LUNAS");
  const selesai = allOrdersCache.filter(o => o.status === "SELESAI");
  const allPaid = [...proses, ...selesai];

  let omzet = 0, qrisSum = 0, tunaiSum = 0;
  allPaid.forEach(o => {
    const t = Number(o.total || 0); omzet += t;
    if (o.method === "QRIS") qrisSum += t; else tunaiSum += t;
  });
  if (document.getElementById("topOmzetText")) document.getElementById("topOmzetText").textContent = rp(omzet);
  updateTopCounter();

  const pMasuk = document.getElementById("admPanel-masuk");
  if (pMasuk && masuk.length) {
    pMasuk.innerHTML = masuk.map(o => `<div class="ord-card">
      <div class="ord-top"><span class="ord-id">${o.table} • ${o.orderId}</span><span class="ord-badge b-pending">MENUNGGU</span></div>
      <div class="ord-items">${(o.items || []).map(i => `${i.qty}x ${i.name}`).join(", ")}</div>
      <div class="ord-meta">Catatan: ${o.note || "-"} • <strong>${o.method} (${rp(o.total)})</strong></div>
      <div class="ord-actions"><button class="obtn obtn-green" onclick="changeOrderStatus('${o.orderId}', 'LUNAS')">✓ Terima ${o.method === 'TUNAI' ? 'Tunai' : 'QRIS'}</button></div>
    </div>`).join("");
  }

  const pProses = document.getElementById("admPanel-proses");
  if (pProses && proses.length) {
    pProses.innerHTML = proses.map(o => `<div class="ord-card">
      <div class="ord-top"><span class="ord-id">${o.table} • ${o.orderId}</span><span class="ord-badge b-lunas">LUNAS • ${o.method}</span></div>
      <div class="ord-items">${(o.items || []).map(i => `${i.qty}x ${i.name}`).join(", ")}</div>
      <div class="ord-meta">Catatan: ${o.note || "-"} • <strong>${rp(o.total)}</strong></div>
      <div class="ord-actions">
        <button class="obtn obtn-dark" onclick="changeOrderStatus('${o.orderId}', 'SELESAI')">✓ Pesanan Selesai</button>
        <button class="obtn obtn-out" onclick="openKasirReceipt('${o.orderId}')">Struk</button>
      </div>
    </div>`).join("");
  }

  const pSelesai = document.getElementById("admPanel-selesai");
  if (pSelesai && selesai.length) {
    pSelesai.innerHTML = selesai.map(o => `<div class="ord-card">
      <div class="ord-top"><span class="ord-id">${o.table} • ${o.orderId}</span><span class="ord-badge b-selesai">SELESAI</span></div>
      <div class="ord-items">${(o.items || []).map(i => `${i.qty}x ${i.name}`).join(", ")}</div>
      <div class="ord-meta">${o.method} • <strong>${rp(o.total)}</strong></div>
      <div class="ord-actions"><button class="obtn obtn-out" style="width:100%;" onclick="openKasirReceipt('${o.orderId}')">Lihat & Cetak Struk</button></div>
    </div>`).join("");
  }

  const gBook = document.getElementById("gearSub-book");
  if (gBook) {
    const rows = allPaid.map(o => `<div class="order-row"><span><strong>${o.orderId}</strong> (${o.table} • ${o.method})</span><strong style="color:#2E7D32;">${rp(o.total)}</strong></div>`).join("");
    gBook.innerHTML = `<div class="adm-box"><h4>Rekap Pembukuan Otomatis</h4>
      <div class="order-row"><span>Total Omzet Lunas</span><strong>${rp(omzet)}</strong></div>
      <div class="order-row"><span>Pemasukan QRIS</span><strong>${rp(qrisSum)}</strong></div>
      <div class="order-row" style="border:none;"><span>Pemasukan Tunai</span><strong>${rp(tunaiSum)}</strong></div>
      <button class="btn-primary" style="margin-top:10px;" onclick="downloadKasirCSV()">Download Laporan Excel (.CSV)</button></div>
      <div class="adm-box"><h4>Riwayat Uang Masuk (${allPaid.length})</h4>${rows || "<p>Belum ada transaksi lunas.</p>"}</div>`;
  }
});

renderMenu(); updateCartBar();
  showToast("Pesanan terkirim ke kasir");
  onValue(ref(db, "orders/" + orderId), (snap) => {
    const data = snap.val();
    if (!data) return;
    if (data.status === "LUNAS" || data.status === "SELESAI") renderBuyerReceipt(data);
    else renderBuyerWaiting(data);
  });
};

function renderBuyerWaiting(data) {
  const sheet = document.getElementById("sheetContent");
  if (data.method === "QRIS") {
    sheet.innerHTML = `<div class="sheet-head"><h2>Pembayaran QRIS</h2><button class="close-btn" onclick="closeModal()">✕</button></div>
      <div class="qris-box"><div style="font-size:12px;color:var(--muted);">Transfer sesuai nominal + kode unik</div>
      <div class="qris-amount">${rp(data.total)}</div><div id="qrcode" style="display:flex;justify-content:center;margin:14px 0;"></div>
      <div style="font-size:11px;color:var(--muted);">Struk muncul otomatis setelah pembayaran diterima.</div></div>`;
    new QRCode(document.getElementById("qrcode"), { text: `DOUBLES-COFFEE|${data.orderId}|${data.total}`, width: 175, height: 175 });
  } else {
    sheet.innerHTML = `<div class="sheet-head"><h2>Bayar di Kasir</h2><button class="close-btn" onclick="closeModal()">✕</button></div>
      <div class="qris-box"><div style="font-size:12px;color:var(--muted);">Tunjukkan Kode Pesanan ke Kasir</div>
      <div class="qris-amount">${data.orderId}</div><div style="font-size:14px;font-weight:700;margin-bottom:6px;">Total: ${rp(data.total)}</div>
      <div style="font-size:11px;color:var(--muted);">Menunggu kasir mengonfirmasi pembayaran tunai...</div></div>`;
  }
}

window.renderBuyerReceipt = (data) => {
  const lines = (data.items || []).map(i => `<div class="order-row"><span>${i.qty}x ${i.name}</span><span>${rp(i.price * i.qty)}</span></div>`).join("");
  document.getElementById("sheetContent").innerHTML = `<div class="sheet-head"><h2>Struk Digital</h2><button class="close-btn" onclick="closeModal()">✕</button></div>
    <div class="receipt-box" id="printArea"><img src="logo1.jpg" style="width:44px;height:44px;border-radius:50%;object-fit:cover;margin:0 auto 6px;display:block;" />
    <strong style="font-family:'Playfair Display',serif;font-size:16px;">DOUBLE'S COFFEE</strong>
    <div style="font-size:11px;color:var(--muted);">${data.orderId} • ${data.table}</div>
    <div class="badge-lunas">LUNAS (${data.method})</div><div style="text-align:left;margin-top:10px;">${lines}</div>
    <div class="order-row" style="border:none;font-size:14px;margin-top:6px;"><strong>Total Bayar</strong><strong>${rp(data.total)}</strong></div>
    <div style="font-size:10px;color:var(--muted);margin-top:10px;">Terima kasih telah memesan di Double's Coffee</div></div>
    <div style="display:flex;gap:8px;margin-top:10px;">
      <button class="btn-primary" style="background:var(--roast);margin-top:0;" onclick="window.print()">Cetak Struk</button>
      <button class="btn-primary" style="margin-top:0;" onclick="closeModal()">Selesai</button>
    </div>`;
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

let activeAdmTab = "masuk";
window.updateTopCounter = () => {
  const lbl = document.getElementById("topRightLabel");
  const cnt = document.getElementById("topCountText");
  if (!lbl || !cnt) return;
  const masukN = allOrdersCache.filter(o => o.status === "PENDING").length;
  const prosesN = allOrdersCache.filter(o => o.status === "LUNAS").length;
  const selesaiN = allOrdersCache.filter(o => o.status === "SELESAI").length;
  if (activeAdmTab === "masuk") { lbl.textContent = "Pesanan Masuk"; cnt.textContent = String(masukN); }
  else if (activeAdmTab === "proses") { lbl.textContent = "Pesanan Diproses"; cnt.textContent = String(prosesN); }
  else { lbl.textContent = "Pesanan Selesai"; cnt.textContent = String(selesaiN); }
};

window.switchAdmTab = (tab, el) => {
  activeAdmTab = tab;
  document.querySelectorAll(".adm-panel").forEach(p => p.classList.remove("active"));
  document.querySelectorAll(".adm-tab-btn").forEach(b => b.classList.remove("active"));
  document.getElementById("admPanel-" + tab).classList.add("active");
  el.classList.add("active");
  updateTopCounter();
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

let allOrdersCache = [];
window.changeOrderStatus = async (orderId, newStatus) => {
  await set(ref(db, `orders/${orderId}/status`), newStatus);
  showToast(newStatus === "LUNAS" ? "Pembayaran diterima • Masuk antrean" : "Pesanan ditandai selesai");
};
window.openKasirReceipt = (orderId) => {
  const o = allOrdersCache.find(x => x.orderId === orderId);
  if (o) renderBuyerReceipt(o);
};
window.downloadKasirCSV = () => {
  const paid = allOrdersCache.filter(o => o.status === "LUNAS" || o.status === "SELESAI");
  let csv = "OrderID,Waktu,Meja,Metode,Total,Item\n";
  paid.forEach(o => {
    const it = (o.items || []).map(i => `${i.qty}x ${i.name}`).join(" | ");
    csv += `${o.orderId},${o.createdAt},${o.table},${o.method},${o.total},"${it}"\n`;
  });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  a.download = "pembukuan-doubles-coffee.csv"; a.click();
  showToast("File pembukuan .CSV diunduh");
};

onValue(ref(db, "orders"), (snap) => {
  const val = snap.val() || {};
  allOrdersCache = Object.values(val).sort((a, b) => (b.createdAt || "").localeCompare(a.createdAt || ""));
  const masuk = allOrdersCache.filter(o => o.status === "PENDING");
  const proses = allOrdersCache.filter(o => o.status === "LUNAS");
  const selesai = allOrdersCache.filter(o => o.status === "SELESAI");
  const allPaid = [...proses, ...selesai];

  let omzet = 0, qrisSum = 0, tunaiSum = 0;
  allPaid.forEach(o => {
    const t = Number(o.total || 0); omzet += t;
    if (o.method === "QRIS") qrisSum += t; else tunaiSum += t;
  });
  if (document.getElementById("topOmzetText")) document.getElementById("topOmzetText").textContent = rp(omzet);
  updateTopCounter();

  const pMasuk = document.getElementById("admPanel-masuk");
  if (pMasuk && masuk.length) {
    pMasuk.innerHTML = masuk.map(o => `<div class="ord-card">
      <div class="ord-top"><span class="ord-id">${o.table} • ${o.orderId}</span><span class="ord-badge b-pending">MENUNGGU</span></div>
      <div class="ord-items">${(o.items || []).map(i => `${i.qty}x ${i.name}`).join(", ")}</div>
      <div class="ord-meta">Catatan: ${o.note || "-"} • <strong>${o.method} (${rp(o.total)})</strong></div>
      <div class="ord-actions"><button class="obtn obtn-green" onclick="changeOrderStatus('${o.orderId}', 'LUNAS')">✓ Terima ${o.method === 'TUNAI' ? 'Tunai' : 'QRIS'}</button></div>
    </div>`).join("");
  }

  const pProses = document.getElementById("admPanel-proses");
  if (pProses && proses.length) {
    pProses.innerHTML = proses.map(o => `<div class="ord-card">
      <div class="ord-top"><span class="ord-id">${o.table} • ${o.orderId}</span><span class="ord-badge b-lunas">LUNAS • ${o.method}</span></div>
      <div class="ord-items">${(o.items || []).map(i => `${i.qty}x ${i.name}`).join(", ")}</div>
      <div class="ord-meta">Catatan: ${o.note || "-"} • <strong>${rp(o.total)}</strong></div>
      <div class="ord-actions">
        <button class="obtn obtn-dark" onclick="changeOrderStatus('${o.orderId}', 'SELESAI')">✓ Pesanan Selesai</button>
        <button class="obtn obtn-out" onclick="openKasirReceipt('${o.orderId}')">Struk</button>
      </div>
    </div>`).join("");
  }

  const pSelesai = document.getElementById("admPanel-selesai");
  if (pSelesai && selesai.length) {
    pSelesai.innerHTML = selesai.map(o => `<div class="ord-card">
      <div class="ord-top"><span class="ord-id">${o.table} • ${o.orderId}</span><span class="ord-badge b-selesai">SELESAI</span></div>
      <div class="ord-items">${(o.items || []).map(i => `${i.qty}x ${i.name}`).join(", ")}</div>
      <div class="ord-meta">${o.method} • <strong>${rp(o.total)}</strong></div>
      <div class="ord-actions"><button class="obtn obtn-out" style="width:100%;" onclick="openKasirReceipt('${o.orderId}')">Lihat & Cetak Struk</button></div>
    </div>`).join("");
  }

  const gBook = document.getElementById("gearSub-book");
  if (gBook) {
    const rows = allPaid.map(o => `<div class="order-row"><span><strong>${o.orderId}</strong> (${o.table} • ${o.method})</span><strong style="color:#2E7D32;">${rp(o.total)}</strong></div>`).join("");
    gBook.innerHTML = `<div class="adm-box"><h4>Rekap Pembukuan Otomatis</h4>
      <div class="order-row"><span>Total Omzet Lunas</span><strong>${rp(omzet)}</strong></div>
      <div class="order-row"><span>Pemasukan QRIS</span><strong>${rp(qrisSum)}</strong></div>
      <div class="order-row" style="border:none;"><span>Pemasukan Tunai</span><strong>${rp(tunaiSum)}</strong></div>
      <button class="btn-primary" style="margin-top:10px;" onclick="downloadKasirCSV()">Download Laporan Excel (.CSV)</button></div>
      <div class="adm-box"><h4>Riwayat Uang Masuk (${allPaid.length})</h4>${rows || "<p>Belum ada transaksi lunas.</p>"}</div>`;
  }
});

renderMenu();
