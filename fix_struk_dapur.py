from pathlib import Path
from datetime import datetime

p = Path("app.js")
s = p.read_text()
original = s

start = s.index("function buildThermalReceipt(d) {")
end = s.index("\nwindow.printReceiptClean =", start)
receipt = s[start:end]

a = receipt.index('  center("TRANSAKSI BERHASIL"')
b = receipt.index('  const h = Math.min(c.height, y + 12);')

kitchen = receipt[:a].replace(
    'BUKTI TRANSAKSI PEMBAYARAN',
    'TIKET DAPUR'
) + '''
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

''' + receipt[b:]

kitchen = kitchen.replace(
    "function buildThermalReceipt(d)",
    "function buildThermalKitchenReceipt(d)",
    1
)

kitchen += '''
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

'''

s = s[:end] + "\n" + kitchen + s[end:]

start = s.index("window.changeOrderStatus = async")
end = s.index("\n};", start) + 3
part = s[start:end]

old = "window.printReceiptClean(orderId);"
assert part.count(old) == 1, "Pemicu cetak lama tidak sesuai"
part = part.replace(old, "window.printKitchenReceipt(orderId);")

old = '''  } else {
    showToast(newStatus === "LUNAS"'''
new = '''  } else if (newStatus === "SELESAI") {
    showToast("Pesanan selesai disajikan");
    window.printReceiptClean(orderId);
  } else {
    showToast(newStatus === "LUNAS"'''
assert old in part, "Alur status berbeda, tidak ada perubahan"
part = part.replace(old, new, 1)

s = s[:start] + part + s[end:]

backup = Path("app.js.backup-struk-" + datetime.now().strftime("%Y%m%d-%H%M%S"))
backup.write_text(original)
p.write_text(s)

print("BERHASIL: Struk dapur dan transaksi selesai dipasang.")
print("Backup:", backup)
