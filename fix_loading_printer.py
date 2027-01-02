from pathlib import Path
from datetime import datetime

stamp = datetime.now().strftime("%Y%m%d-%H%M%S")
files = ["index.html", "dc-printer.js", "app.js"]
data = {f: Path(f).read_text() for f in files}

html = data["index.html"]
old = 'onclick="connectDcPrinter()"'
assert old in html, "Tombol koneksi tidak ditemukan"
html = html.replace(old, 'onclick="dcConnectUI(this)"', 1)

old = 'onclick="saveDcPrinterSettings()"'
assert old in html, "Tombol simpan tidak ditemukan"
html = html.replace(old, 'onclick="dcSaveUI(this)"', 1)

ui = """
<style>
@keyframes dcSpin {
  to { transform: rotate(360deg); }
}
.dc-loading {
  display:inline-flex;
  align-items:center;
  justify-content:center;
  gap:9px;
}
.dc-spinner {
  width:16px;
  height:16px;
  border:2px solid currentColor;
  border-right-color:transparent;
  border-radius:50%;
  animation:dcSpin .7s linear infinite;
}
.dc-notice {
  position:fixed;
  bottom:24px;
  left:50%;
  transform:translateX(-50%);
  z-index:99999;
  padding:12px 18px;
  border-radius:12px;
  color:white;
  font-size:14px;
  font-weight:600;
  text-align:center;
  box-shadow:0 4px 18px #0003;
  max-width:85vw;
  pointer-events:none;
}
</style>
<script>
let dcNoticeTimer;
function dcNotice(message, success) {
  let el = document.getElementById("dcNotice");
  if (!el) {
    el = document.createElement("div");
    el.id = "dcNotice";
    el.setAttribute("role", "status");
    document.body.appendChild(el);
  }
  clearTimeout(dcNoticeTimer);
  el.className = "dc-notice";
  el.style.background = success ? "#16834b" : "#c0392b";
  el.textContent = message;
  dcNoticeTimer = setTimeout(() => el.remove(), 3500);
}
function dcBusy(btn, label) {
  const original = btn.innerHTML;
  btn.disabled = true;
  btn.innerHTML = '<span class="dc-loading"><span class="dc-spinner"></span>' + label + '</span>';
  return () => {
    btn.innerHTML = original;
    btn.disabled = false;
  };
}
async function dcConnectUI(btn) {
  if (btn.disabled) return;
  const restore = dcBusy(btn, "Menghubungkan...");
  try {
    const result = await window.connectDcPrinter();
    dcNotice(
      result ? "Printer berhasil terhubung" : "Printer gagal terhubung atau dibatalkan",
      !!result
    );
  } catch (e) {
    dcNotice("Printer gagal terhubung", false);
  } finally {
    restore();
  }
}
async function dcSaveUI(btn) {
  if (btn.disabled) return;
  const restore = dcBusy(btn, "Menyimpan...");
  try {
    await new Promise(resolve => setTimeout(resolve, 400));
    const result = window.saveDcPrinterSettings();
    dcNotice(
      result ? "Pengaturan berhasil disimpan" : "Pengaturan gagal disimpan",
      !!result
    );
  } catch (e) {
    dcNotice("Pengaturan gagal disimpan", false);
  } finally {
    restore();
  }
}
</script>
"""
assert "</body>" in html
html = html.replace("</body>", ui + "\n</body>", 1)

js = data["dc-printer.js"]
start = js.index("window.connectDcPrinter = async")
before, tail = js[:start], js[start:]
needle = 'if (details) {'
assert needle in tail
tail = tail.replace(needle, 'if (details) {', 1)
needle = '      }\n    } catch (error) {'
assert needle in tail
tail = tail.replace(needle, '      }\n      return true;\n    } catch (error) {', 1)
needle = 'if (details) details.textContent = "Periksa Bluetooth dan koneksi printer.";'
assert needle in tail
tail = tail.replace(needle, needle + '\n      return false;', 1)
js = before + tail

app = data["app.js"]
start = app.index("window.saveDcPrinterSettings =")
end = app.index("\n};", start) + 3
part = app[start:end]
part = part.replace(
    'return showToast("Jarak akhir harus 0 sampai 10 baris");',
    '{ showToast("Jarak akhir harus 0 sampai 10 baris"); return false; }'
)
part = part.replace(
    'showToast("Pengaturan printer disimpan");',
    'showToast("Pengaturan printer disimpan");\n    return true;'
)
part = part.replace(
    'showToast("Pengaturan gagal disimpan");',
    'showToast("Pengaturan gagal disimpan");\n    return false;'
)
app = app[:start] + part + app[end:]

for f in files:
    Path(f + ".backup-loading-" + stamp).write_text(data[f])

for f, content in zip(files, [html, js, app]):
    Path(f).write_text(content)

print("BERHASIL: Loading dan notifikasi printer terpasang.")
print("Backup ketiga file sudah dibuat.")
