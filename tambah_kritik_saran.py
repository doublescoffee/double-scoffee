from pathlib import Path
from datetime import datetime

p = Path("app.js")
s = p.read_text(encoding="utf-8")

backup = Path("app.js.backup-" + datetime.now().strftime("%Y%m%d-%H%M%S"))
backup.write_text(s, encoding="utf-8")

# 1. Struk download PNG
old = "ctx.fillText(\"Simpan bukti transaksi ini sebagai referensi pesanan Anda.\", W / 2, H - 54);"
new = """ctx.fillText("Simpan bukti transaksi ini sebagai referensi pesanan Anda.", W / 2, H - 150);
  ctx.font = "22px sans-serif";
  ctx.fillText("Kritik & Saran", W / 2, H - 100);
  ctx.font = "bold 28px sans-serif";
  ctx.fillStyle = "#2B1B12";
  ctx.fillText("0813 9250 7860", W / 2, H - 62);"""

if s.count(old) != 1:
    raise SystemExit("Bagian PNG tidak cocok. Tidak ada perubahan.")

s = s.replace(old, new, 1)

# 2. Struk printer thermal pembayaran saja
start = s.index("function buildThermalReceipt(d)")
end = s.index("function buildThermalKitchenReceipt(d)", start)
part = s[start:end]

old = 'paragraph("Terima kasih telah memesan di Double\'s Coffee");'
new = """paragraph("Terima kasih telah memesan di Double's Coffee");
  y += 6;
  center("Kritik & Saran", 22);
  center("0813 9250 7860", 26, true);"""

if part.count(old) != 1:
    raise SystemExit("Bagian thermal tidak cocok. Tidak ada perubahan.")

part = part.replace(old, new, 1)
s = s[:start] + part + s[end:]

# 3. Template cetak HTML
old = """<div class="ft">Terima kasih telah memesan di Double's Coffee</div>"""
new = old + """
    <div style="text-align:center;margin-top:6px;font-size:10px;color:#000;">
      Kritik &amp; Saran
    </div>
    <div style="text-align:center;font-size:12px;font-weight:bold;color:#000;">
      0813 9250 7860
    </div>"""

if s.count(old) != 1:
    raise SystemExit("Bagian HTML cetak tidak cocok. Tidak ada perubahan.")

s = s.replace(old, new, 1)

# 4. Struk digital pelanggan
old = """<div style="font-size:10px;color:var(--muted);margin-top:10px;">Terima kasih telah memesan di Double's Coffee</div>"""
new = old + """
    <div style="text-align:center;margin-top:8px;font-size:11px;color:var(--muted);">Kritik &amp; Saran</div>
    <div style="text-align:center;font-size:14px;font-weight:700;color:var(--espresso);margin-top:2px;">0813 9250 7860</div>"""

if s.count(old) != 1:
    raise SystemExit("Bagian struk digital tidak cocok. Tidak ada perubahan.")

s = s.replace(old, new, 1)

p.write_text(s, encoding="utf-8")
print("BERHASIL: Kritik & Saran ditambahkan.")
print("Backup:", backup)
