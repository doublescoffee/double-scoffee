from pathlib import Path

p = Path("app.js")
s = p.read_text()

# Validasi semua bagian sebelum perubahan
markers = [
    "function buildThermalReceipt(d) {",
    "window.printReceiptClean = (orderId) => {",
    "window.executePrintBook58mm = () => {",
    "window.printBookClosing58mm = () => {"
]
for m in markers:
    if m not in s:
        raise SystemExit("GAGAL, penanda tidak ditemukan: " + m)

Path("app.js.before-logo-printer").write_text(s)

# Helper untuk memuat logo
helper = r'''
function loadDcReceiptLogo() {
  return new Promise(resolve => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = "logo1.jpg";
  });
}

'''
if "function loadDcReceiptLogo()" not in s:
    s = s.replace("function buildThermalReceipt(d) {",
                  helper + "async function buildThermalReceipt(d) {", 1)
else:
    s = s.replace("function buildThermalReceipt(d) {",
                  "async function buildThermalReceipt(d) {", 1)

# Tambahkan logo kecil pada struk transaksi
old = '''  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, W, 82);
  ctx.fillStyle = "#000";
  ctx.textAlign = "center";
  font(36, true);
  ctx.fillText("DOUBLE'S COFFEE", W / 2, 42);
  font(21);
  ctx.fillText("BUKTI TRANSAKSI PEMBAYARAN", W / 2, 74);
  y = 104;'''

new = '''  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, W, 145);

  const logo = await loadDcReceiptLogo();
  if (logo) {
    const size = 48;
    ctx.save();
    ctx.beginPath();
    ctx.arc(W / 2, 29, size / 2, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(logo, W / 2 - size / 2, 29 - size / 2, size, size);
    ctx.restore();
  }

  ctx.fillStyle = "#000";
  ctx.textAlign = "center";
  font(32, true);
  ctx.fillText("DOUBLE'S COFFEE", W / 2, 91);
  font(20);
  ctx.fillText("BUKTI TRANSAKSI PEMBAYARAN", W / 2, 120);
  y = 150;'''

if old not in s:
    raise SystemExit("GAGAL: header struk transaksi tidak cocok")
s = s.replace(old, new, 1)

# Jadikan pemanggil struk transaksi async
s = s.replace("window.printReceiptClean = (orderId) => {",
              "window.printReceiptClean = async (orderId) => {", 1)
s = s.replace("const receiptLines = buildThermalReceipt(d);",
              "const receiptLines = await buildThermalReceipt(d);", 1)

# Ganti fungsi cetak Pembukuan: tetap menggunakan perhitungan asli
start = s.index("window.executePrintBook58mm = () => {")
end = s.index("window.printBookClosing58mm = () => {", start)

book = r'''window.executePrintBook58mm = async () => {
  const cfg = window.getDcPrinterSettings();
  const list = getBookOrders();

  if (!window.DCPrinter) {
    return showToast("Sistem printer belum dimuat. Muat ulang halaman.");
  }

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
  c.height = Math.max(1200, 700 + Object.keys(vm).length * 45);
  const ctx = c.getContext("2d");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, W, c.height);

  let y = 10;
  const font = (size, bold = false) => {
    ctx.font = (bold ? "bold " : "") + size + "px Arial";
    ctx.fillStyle = "#000";
  };
  const center = (t, size = 21, bold = false) => {
    font(size, bold);
    ctx.textAlign = "center";
    ctx.fillText(String(t), W / 2, y + size);
    y += size + 8;
  };
  const line = () => {
    y += 5;
    ctx.fillRect(12, y, W - 24, 2);
    y += 13;
  };
  const pair = (left, right, bold = false) => {
    font(21, bold);
    ctx.textAlign = "left";
    ctx.fillText(String(left), 12, y + 21, 225);
    ctx.textAlign = "right";
    ctx.fillText(String(right), W - 12, y + 21, 140);
    y += 31;
  };

  const logo = await loadDcReceiptLogo();
  if (logo) {
    const size = 48;
    ctx.save();
    ctx.beginPath();
    ctx.arc(W / 2, y + size / 2, size / 2, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(logo, W / 2 - size / 2, y, size, size);
    ctx.restore();
    y += size + 8;
  }

  center("DOUBLE'S COFFEE", 30, true);
  center("REKAP TUTUP KASIR", 23, true);
  center(String(activeBookPeriod).toUpperCase(), 19);
  center(fmtWIB(new Date().toISOString(), true), 17);
  line();

  pair("Transaksi Lunas", list.length + " Struk");
  pair("Uang Tunai", rp(cash));
  pair("Uang QRIS", rp(qris));
  line();

  font(22, true);
  ctx.textAlign = "left";
  ctx.fillText("RINCIAN TERJUAL PER VARIAN", 12, y + 22);
  y += 34;

  const rows = Object.entries(vm).sort((a, b) => b[1].q - a[1].q);
  if (!rows.length) {
    pair("Belum ada penjualan", "");
  } else {
    rows.forEach(([name, v]) => pair(v.q + "x " + name, rp(v.a)));
  }

  line();
  pair("TOTAL (" + qtyAll + "x)", rp(tot), true);
  line();
  center("Terima kasih telah berkunjung", 19);
  center("-Created by G & Designed by M.A.Y-", 15);

  const h = Math.min(c.height, Math.ceil(y + 12));
  const pixels = ctx.getImageData(0, 0, W, h).data;
  const bytes = W / 8;
  const out = new Uint8Array(8 + bytes * h);

  out.set([
    0x1D, 0x76, 0x30, 0,
    bytes & 255, bytes >> 8,
    h & 255, h >> 8
  ]);

  for (let yy = 0; yy < h; yy++) {
    for (let x = 0; x < W; x++) {
      const k = (yy * W + x) * 4;
      if (pixels[k] < 150) {
        out[8 + yy * bytes + (x >> 3)] |= 0x80 >> (x & 7);
      }
    }
  }

  try {
    await window.DCPrinter.printText(out);
    closeModal();
    showToast("Struk Pembukuan berhasil dikirim ke printer Bluetooth");
  } catch (error) {
    console.error("DC Printer Pembukuan:", error);
    showToast("Cetak gagal: " + (error.message || error));
  }
};

'''
s = s[:start] + book + s[end:]

p.write_text(s)
print("PATCH BERHASIL")
