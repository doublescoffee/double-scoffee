from pathlib import Path

p = Path("app.js")
js = p.read_text()

# 1. Pengaturan kenaikan harga terpisah dari diskon
anchor = 'function getEffectivePrice(item) {'
if anchor not in js:
    raise SystemExit("GAGAL: fungsi getEffectivePrice tidak ditemukan.")

new = r'''
let PRICE_ADJ_CFG = { mode: "global", globalAmount: 0, perVariant: {} };

onValue(ref(db, "settings/priceAdjustment"), (snap) => {
  const val = snap.val();
  if (val && typeof val === "object") {
    PRICE_ADJ_CFG = {
      mode: val.mode === "variant" ? "variant" : "global",
      globalAmount: Math.max(0, Number(val.globalAmount) || 0),
      perVariant: val.perVariant && typeof val.perVariant === "object" ? val.perVariant : {}
    };
  }
  if (typeof renderPriceAdjustment === "function") renderPriceAdjustment();
});

function cleanPriceVariant(v) {
  return String(v || "").replace(/\s*\([^)]*\)\s*$/, "").trim();
}

function getPriceAddition(item, variant) {
  if (!item) return 0;
  if (PRICE_ADJ_CFG.mode === "global") {
    return Math.max(0, Number(PRICE_ADJ_CFG.globalAmount) || 0);
  }
  if (!variant) return 0;
  const key = item.id + "|" + cleanPriceVariant(variant);
  return Math.max(0, Number(PRICE_ADJ_CFG.perVariant[key]) || 0);
}
'''

js = js.replace(anchor, new + '\n' + anchor, 1)

# 2. Perhitungan harga: promo lama tetap dipakai, kenaikan ditambahkan terpisah
old = '''function getEffectivePrice(item) {
  const pp = Number(item?.promoPrice || 0);
  return (pp > 0 && pp < Number(item.price || 0)) ? pp : Number(item.price || 0);
}'''
new = '''function getEffectivePrice(item, variant) {
  const pp = Number(item?.promoPrice || 0);
  const base = (pp > 0 && pp < Number(item.price || 0)) ? pp : Number(item.price || 0);
  return base + getPriceAddition(item, variant);
}'''
if old not in js:
    raise SystemExit("GAGAL: isi fungsi getEffectivePrice berbeda dari yang diharapkan.")
js = js.replace(old, new, 1)

# 3. Harga saat dimasukkan ke keranjang mengikuti varian yang dipilih
old1 = 'price: getEffectivePrice(item), variant: "Regular", qty: 1'
old2 = 'price: getEffectivePrice(item), variant, qty'
if old1 not in js or old2 not in js:
    raise SystemExit("GAGAL: bagian penambahan item ke keranjang tidak cocok.")
js = js.replace(old1, 'price: getEffectivePrice(item, "Regular"), variant: "Regular", qty: 1', 1)
js = js.replace(old2, 'price: getEffectivePrice(item, variant), variant, qty', 1)

# 4. Fungsi tampilan dan penyimpanan pengaturan
anchor2 = 'window.saveGlobalPromoSettings = async () => {'
if anchor2 not in js:
    raise SystemExit("GAGAL: posisi fungsi pengaturan diskon tidak ditemukan.")

manager = r'''
function getAvailablePriceVariants(item) {
  const custom = Array.isArray(item.customVars) ? item.customVars.filter(Boolean) : [];
  const isSimple = item.noOpt || item.cat === "Food" || item.cat === "Angkringan";
  if (isSimple) return custom.length ? custom : ["Regular"];

  const temps = ["Ice", "Hot"];
  const sugars = ["Normal Sugar", "Less Sugar"];
  const extras = custom.length ? custom : [""];
  const out = [];
  temps.forEach(t => sugars.forEach(s => extras.forEach(x => {
    out.push([t + ", " + s, x].filter(Boolean).join(" • "));
  })));
  return out;
}

window.renderPriceAdjustment = () => {
  const mode = document.getElementById("priceAdjMode");
  const globalBox = document.getElementById("priceAdjGlobalBox");
  const variantBox = document.getElementById("priceAdjVariantBox");
  const globalInp = document.getElementById("priceAdjGlobal");
  if (!mode || !globalBox || !variantBox) return;

  mode.value = PRICE_ADJ_CFG.mode;
  globalBox.style.display = PRICE_ADJ_CFG.mode === "global" ? "block" : "none";
  variantBox.style.display = PRICE_ADJ_CFG.mode === "variant" ? "block" : "none";
  if (globalInp && document.activeElement !== globalInp) {
    globalInp.textContent = PRICE_ADJ_CFG.globalAmount || "";
  }

  if (PRICE_ADJ_CFG.mode === "variant") {
    variantBox.innerHTML = (MENU_ITEMS || []).filter(m => !m.isMeta).map(item => {
      const rows = getAvailablePriceVariants(item).map(v => {
        const key = item.id + "|" + v;
        const amount = Number(PRICE_ADJ_CFG.perVariant[key]) || 0;
        const safeKey = key.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
        return '<div style="display:flex;align-items:center;gap:8px;padding:6px 0;border-bottom:1px solid var(--line);">' +
          '<div style="flex:1;min-width:0;font-size:11.5px;color:var(--ink);">' + v + '</div>' +
          '<input class="price-adj-variant-input" data-price-key="' + safeKey + '" inputmode="numeric" type="number" min="0" value="' + amount + '" placeholder="Rp 0" style="width:105px;padding:8px;border:1px solid var(--line);border-radius:8px;background:var(--surface);color:var(--ink);font-size:12px;" />' +
          '</div>';
      }).join("");
      return '<div style="padding:9px 10px;margin-bottom:8px;border:1px solid var(--line);border-radius:10px;background:var(--bg);">' +
        '<div style="font-size:12px;font-weight:700;color:var(--espresso);margin-bottom:5px;">' + item.name + '</div>' + rows + '</div>';
    }).join("");
  }
};

window.savePriceAdjustment = async () => {
  const mode = document.getElementById("priceAdjMode")?.value === "variant" ? "variant" : "global";
  const globalAmount = Math.max(0, Number(String(document.getElementById("priceAdjGlobal")?.textContent || "").replace(/\D/g, "")) || 0);
  const perVariant = {};
  document.querySelectorAll(".price-adj-variant-input").forEach(inp => {
    const key = inp.dataset.priceKey;
    if (key) perVariant[key] = Math.max(0, Number(inp.value) || 0);
  });

  const cfg = { mode, globalAmount, perVariant };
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

'''
js = js.replace(anchor2, manager + '\n' + anchor2, 1)
p.write_text(js)

# 5. Tambahkan panel baru di dalam menu DISKON, tanpa mengubah panel diskon lama
p = Path("index.html")
html = p.read_text()
anchor3 = '''            <button type="button" class="btn-primary" style="margin-top:12px;padding:11px;font-size:12.5px;" onclick="saveGlobalPromoSettings()">Simpan Pengaturan Promo</button>
            </div>
            </div>
            <div id="gearSub-book"'''
if anchor3 not in html:
    raise SystemExit("GAGAL: posisi panel DISKON di index.html tidak cocok.")

panel = '''            <button type="button" class="btn-primary" style="margin-top:12px;padding:11px;font-size:12.5px;" onclick="saveGlobalPromoSettings()">Simpan Pengaturan Promo</button>
            </div>

            <div class="adm-box" style="margin-top:10px;">
              <h4>3. Penambahan Harga Menu</h4>
              <p style="font-size:11.5px;color:var(--muted);margin-bottom:8px;">Atur kenaikan harga tanpa mengubah harga dasar menu.</p>
              <span class="opt-label" style="margin-top:0;">Pilih Metode Kenaikan</span>
              <select id="priceAdjMode" onchange="renderPriceAdjustment()" class="note-input" style="margin-top:0;width:100%;height:43px;">
                <option value="global">Penambahan Harga Global</option>
                <option value="variant">Penambahan Harga per Varian</option>
              </select>
              <div id="priceAdjGlobalBox" style="margin-top:10px;">
                <span class="opt-label" style="margin-top:0;">Nominal Penambahan (Rp)</span>
                <div id="priceAdjGlobal" contenteditable="true" inputmode="numeric" role="textbox" class="note-input ce-input" data-placeholder="Contoh: 1000" style="margin-top:0;"></div>
              </div>
              <div id="priceAdjVariantBox" style="display:none;margin-top:10px;"></div>
              <button type="button" class="btn-primary" style="margin-top:12px;padding:11px;font-size:12.5px;" onclick="savePriceAdjustment()">Simpan Kenaikan Harga</button>
            </div>
            </div>
            <div id="gearSub-book"'''
html = html.replace(anchor3, panel, 1)
p.write_text(html)

print("PATCH BERHASIL")
