from pathlib import Path
from datetime import datetime
import re

app = Path("app.js")
html = Path("index.html")

js = app.read_text()
old_card = "const cardTop = 230, cardH = H - 340;"
old_foot = "const footY = cardTop + cardH - 150;"
old_footer = '''ctx.fillText("Simpan bukti transaksi ini sebagai referensi pesanan Anda.", W / 2, H - 150);
  ctx.font = "22px sans-serif";
  ctx.fillText("Kritik & Saran", W / 2, H - 100);
  ctx.font = "bold 28px sans-serif";
  ctx.fillStyle = "#2B1B12";
  ctx.fillText("0813 9250 7860", W / 2, H - 62);
  ctx.font = "16px sans-serif"; ctx.fillStyle = "#9E8E82";
  ctx.fillText("-Created by G & Designed by M.A.Y-", W / 2, H - 24);'''

assert js.count(old_card) == 1, "Posisi kartu tidak cocok; file tidak diubah."
assert js.count(old_foot) == 1, "Posisi total tidak cocok; file tidak diubah."
assert js.count(old_footer) == 1, "Footer tidak cocok; file tidak diubah."

new_js = js.replace(
    old_card,
    "const cardTop = 230, cardH = H - 300;"
).replace(
    old_foot,
    "const footY = cardTop + cardH - 230;"
).replace(
    old_footer,
    '''ctx.fillText("Simpan bukti transaksi ini sebagai referensi pesanan Anda.", W / 2, H - 210);
  ctx.font = "22px sans-serif";
  ctx.fillText("Kritik & Saran", W / 2, H - 175);
  ctx.font = "bold 28px sans-serif";
  ctx.fillStyle = "#2B1B12";
  ctx.fillText("0813 9250 7860", W / 2, H - 140);
  ctx.font = "16px sans-serif"; ctx.fillStyle = "#9E8E82";
  ctx.fillText("-Created by G & Designed by M.A.Y-", W / 2, H - 105);'''
)

stamp = datetime.now().strftime("%Y%m%d_%H%M%S")
Path(f"app.js.backup_{stamp}").write_text(js)
app.write_text(new_js)

if html.exists():
    h = html.read_text()
    h2, n = re.subn(r'app\.js\?v=232', 'app.js?v=233', h, count=1)
    if n:
        Path(f"index.html.backup_{stamp}").write_text(h)
        html.write_text(h2)

print("Berhasil: posisi footer PNG diperbaiki.")
print("Backup dibuat. Versi aplikasi dinaikkan jika sebelumnya v232.")
