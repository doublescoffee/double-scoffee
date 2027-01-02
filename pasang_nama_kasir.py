from pathlib import Path
from datetime import datetime
import shutil
import sys

app_path = Path("app.js")
html_path = Path("index.html")

app = app_path.read_text(encoding="utf-8")
html = html_path.read_text(encoding="utf-8")

def replace_once(source, old, new, label):
    count = source.count(old)
    if count != 1:
        raise RuntimeError(f"GAGAL: bagian {label} ditemukan {count} kali, seharusnya 1.")
    return source.replace(old, new, 1)

# Semua perubahan dilakukan di memori dahulu. File asli belum disentuh.
html = replace_once(
    html,
    '<div class="head-icons">',
    '''<div class="head-icons">
            <span id="dcCashierHeaderName" style="display:none;font-size:10px;font-weight:700;color:var(--roast);max-width:105px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;"></span>''',
    "identitas header"
)

html = replace_once(
    html,
    '''          <div class="gear-card-icon" onclick="openGearSub('printer', 'Pengaturan Printer')">''',
    '''          <div class="gear-card-icon" onclick="openGearSub('cashier', 'Nama Kasir')">
            <div class="gear-icon-circle"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="8" r="4"/><path d="M4 21v-2a8 8 0 0 1 16 0v2"/></svg></div>
            <span>Nama Kasir</span>
          </div>
          <div class="gear-card-icon" onclick="openGearSub('printer', 'Pengaturan Printer')">''',
    "kartu pengaturan nama kasir"
)

html = replace_once(
    html,
    '''        <div id="gearSub-printer" class="gear-sub" style="display:none;">''',
    '''        <div id="gearSub-cashier" class="gear-sub" style="display:none;">
          <div class="adm-box">
            <h4>Identitas Kasir</h4>
            <p style="font-size:11.5px;margin:6px 0 12px;">Nama ini akan tampil di dashboard kasir dan struk pembayaran setiap pesanan yang Anda proses dari perangkat ini.</p>
            <input id="dcCashierNameInput" type="text" maxlength="40" autocomplete="name" class="note-input" placeholder="Masukkan nama kasir" style="margin-bottom:10px;" />
            <button type="button" class="btn-primary" onclick="saveDcCashierName()">Simpan Nama Kasir</button>
            <div id="dcCashierSaveInfo" style="font-size:10.5px;color:var(--muted);margin-top:9px;">Nama disimpan di perangkat ini.</div>
          </div>
        </div>

        <div id="gearSub-printer" class="gear-sub" style="display:none;">''',
    "halaman submenu nama kasir"
)

html = replace_once(
    html,
    'src="app.js?v=231"',
    'src="app.js?v=232"',
    "versi app.js"
)

# JavaScript nama kasir
app = replace_once(
    app,
    'window.openGearSub = (sub, title) => {',
    '''const DC_CASHIER_STORAGE_KEY = "dc_cashier_name";

function dcGetCashierName() {
  try {
    return String(localStorage.getItem(DC_CASHIER_STORAGE_KEY) || "").trim().slice(0, 40);
  } catch (e) {
    return "";
  }
}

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

window.saveDcCashierName = () => {
  const input = document.getElementById("dcCashierNameInput");
  const info = document.getElementById("dcCashierSaveInfo");
  const name = String(input?.value || "").trim().replace(/\\\\s+/g, " ").slice(0, 40);

  if (!name) {
    if (info) info.textContent = "Nama kasir tidak boleh kosong.";
    input?.focus();
    return;
  }

  try {
    localStorage.setItem(DC_CASHIER_STORAGE_KEY, name);
    window.dcUpdateCashierHeader();
    if (info) info.textContent = "Nama kasir berhasil disimpan di perangkat ini.";
    if (typeof showToast === "function") showToast("Nama kasir berhasil disimpan");
  } catch (e) {
    if (info) info.textContent = "Gagal menyimpan nama di perangkat.";
  }
};

window.dcUpdateCashierHeader();

window.openGearSub = (sub, title) => {''',
    "fungsi identitas kasir"
)

app = replace_once(
    app,
    '  if (sub === "printer") window.loadDcPrinterSettings();',
    '''  if (sub === "printer") window.loadDcPrinterSettings();
  if (sub === "cashier") {
    const input = document.getElementById("dcCashierNameInput");
    if (input) input.value = dcGetCashierName();
  }''',
    "isi otomatis nama kasir"
)

# Simpan nama kasir ke data pesanan ketika tombol ACC/DIPROSES digunakan.
app = replace_once(
    app,
    '  await set(ref(db, `orders/${orderId}/status`), newStatus);',
    '''  if (newStatus === "DIPROSES") {
    const cashierName = dcGetCashierName();
    if (cashierName) {
      await set(ref(db, `orders/${orderId}/cashierName`), cashierName);
    }
  }
  await set(ref(db, `orders/${orderId}/status`), newStatus);''',
    "penyimpanan nama kasir ke Firebase"
)

# Struk digital: tampil sebelum nomor referensi.
app = replace_once(
    app,
    '''    <strong style="font-family:'Playfair Display',serif;font-size:16px;">DOUBLE'S COFFEE</strong>
    <div style="font-size:11px;color:var(--muted);">${data.orderId}''',
    '''    <strong style="font-family:'Playfair Display',serif;font-size:16px;">DOUBLE'S COFFEE</strong>
    <div style="font-size:11px;font-weight:700;margin-top:5px;color:var(--roast);">Kasir: ${dcEscapeHtml(data.cashierName || "-")}</div>
    <div style="font-size:11px;color:var(--muted);">${data.orderId}''',
    "nama kasir struk digital"
)

# Struk PNG.
app = replace_once(
    app,
    '''  const metaRows = [
    ["No. Referensi", d.orderId],''',
    '''  const metaRows = [
    ["Nama Kasir", d.cashierName || "-"],
    ["No. Referensi", d.orderId],''',
    "nama kasir struk PNG"
)

# Struk thermal pembayaran saja, bukan struk dapur.
app = replace_once(
    app,
    '''  pair("No. Referensi", d.orderId);
  pair("Nomor Antrean", d.queueNo''',
    '''  pair("Nama Kasir", d.cashierName || "-");
  pair("No. Referensi", d.orderId);
  pair("Nomor Antrean", d.queueNo''',
    "nama kasir struk thermal pembayaran"
)

# Backup dibuat hanya setelah seluruh pemeriksaan dan penggantian berhasil.
stamp = datetime.now().strftime("%Y%m%d-%H%M%S")
app_backup = Path(f"app.js.backup-nama-kasir-{stamp}")
html_backup = Path(f"index.html.backup-nama-kasir-{stamp}")

shutil.copy2(app_path, app_backup)
shutil.copy2(html_path, html_backup)

try:
    app_path.write_text(app, encoding="utf-8")
    html_path.write_text(html, encoding="utf-8")
except Exception:
    shutil.copy2(app_backup, app_path)
    shutil.copy2(html_backup, html_path)
    raise

print("BERHASIL: fitur Nama Kasir telah dipasang.")
print("Backup app.js   :", app_backup)
print("Backup index.html:", html_backup)
print("Versi app.js    : 232")
