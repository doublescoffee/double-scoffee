import re

h = open("index.html", encoding="utf-8").read()
s_box = h.find('<h4 style="margin-bottom:10px;">Ukuran Kertas &amp; Cetak Otomatis</h4>')
e_box = h.find('<div class="adm-box" style="background:var(--bg);">', s_box)
assert s_box != -1 and e_box != -1, "Target kotak pengaturan printer di index.html tidak cocok!"

clean_locked_card = """<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
              <h4 style="margin:0;">Cetak Struk Otomatis</h4>
              <span style="font-size:10.5px;font-weight:800;padding:3px 9px;border-radius:99px;background:var(--bg);border:1px solid var(--line);color:var(--espresso);">58 mm • Paten</span>
            </div>

            <input type="hidden" id="prtPaperWidth" value="58mm" />
            <input type="hidden" id="prtFontSize" value="12.5px" />
            <input type="hidden" id="prtFooterText" value="Terima kasih telah berkunjung ke Double's Coffee!" />

            <label style="display:block;font-size:11.5px;font-weight:700;color:var(--muted);margin-bottom:6px;">Pilih Waktu Cetak Otomatis</label>
            <input type="hidden" id="prtAutoTrigger" value="DIPROSES" />
            <div class="dc-prt-list" data-prt-group="autoTrigger">
              <button type="button" class="dc-prt-opt active" data-val="DIPROSES" onclick="selectPrinterOpt('autoTrigger','DIPROSES')">
                <span class="opt-title">Otomatis saat ketuk Proses</span>
                <span class="opt-sub">Langsung mencetak tiket dapur untuk barista</span>
              </button>
              <button type="button" class="dc-prt-opt" data-val="LUNAS" onclick="selectPrinterOpt('autoTrigger','LUNAS')">
                <span class="opt-title">Otomatis saat ketuk Terima / Lunas</span>
                <span class="opt-sub">Langsung mencetak struk pembayaran pelanggan</span>
              </button>
              <button type="button" class="dc-prt-opt" data-val="MANUAL" onclick="selectPrinterOpt('autoTrigger','MANUAL')">
                <span class="opt-title">Manual Saja</span>
                <span class="opt-sub">Hanya mencetak ketika tombol Struk ditekan</span>
              </button>
            </div>

            <div style="padding:9px 11px;border-radius:12px;background:var(--bg);border:1px solid var(--line);font-size:11.5px;color:var(--muted);margin-bottom:11px;line-height:1.45;">
              <strong>Format Paten:</strong> Kertas thermal <strong>58 mm</strong> • Footer: <em>"Terima kasih telah berkunjung ke Double's Coffee!"</em>
            </div>

            <button type="button" onclick="savePrinterSettings()" style="width:100%;padding:12px;border-radius:14px;border:none;background:var(--espresso);color:#fff;font-size:13px;font-weight:800;cursor:pointer;box-shadow:0 6px 18px rgba(43,27,18,0.18);">💾 Simpan Pengaturan</button>
          </div>

          """

h = h[:s_box] + clean_locked_card + h[e_box:]
h = h.replace("ukuran <strong>58 mm</strong> atau <strong>80 mm</strong>", "ukuran <strong>58 mm</strong>")
h = h.replace("ukuran asli 58mm/80mm", "tampilan struk 58 mm")
h = re.sub(r'app\.js\?v=[0-9]+', 'app.js?v=222', h)
open("index.html", "w", encoding="utf-8").write(h)

j = open("app.js", encoding="utf-8").read()
j = re.sub(
    r'window\.savePrinterSettings = async \(\) => \{.*?\};',
    """window.savePrinterSettings = async () => {
  window.PRINT_SETTINGS = {
    width: "58mm",
    fontSize: "12.5px",
    autoTrigger: document.getElementById("prtAutoTrigger")?.value || "DIPROSES",
    footer: "Terima kasih telah berkunjung ke Double\\u0027s Coffee!"
  };
  localStorage.setItem("dc_print_settings", JSON.stringify(window.PRINT_SETTINGS));
  try { await set(ref(db, "settings/printer"), window.PRINT_SETTINGS); } catch {}
  showToast("✅ Pengaturan Cetak Struk (58 mm Paten) tersimpan!");
};""",
    j,
    count=1,
    flags=re.S
)
j = re.sub(r'APP_VER = "\d+"', 'APP_VER = "222"', j)
open("app.js", "w", encoding="utf-8").write(j)
print("✅ Kertas 58mm & Footer Struk Berhasil Dipatenkan 100%!")
