(function () {
  const SERVICE_UUIDS = [
    "0000ff00-0000-1000-8000-00805f9b34fb",
    "000018f0-0000-1000-8000-00805f9b34fb"
  ];

  const WRITE_UUIDS = [
    "0000ff02-0000-1000-8000-00805f9b34fb",
    "00002af1-0000-1000-8000-00805f9b34fb"
  ];

  const status = (message) => {
    const el = document.getElementById("dcPrinterStatus");
    if (el) el.textContent = message;
  };

  window.DCPrinter = {
    device: null,
    server: null,
    characteristic: null,

    async connect() {
      if (!navigator.bluetooth) {
        throw new Error("Web Bluetooth tidak tersedia. Gunakan Chrome Android melalui HTTPS.");
      }

      const device = await navigator.bluetooth.requestDevice({
        acceptAllDevices: true,
        optionalServices: SERVICE_UUIDS
      });

      if (!device.gatt) throw new Error("Printer tidak mendukung BLE GATT.");

      const server = await device.gatt.connect();
      const services = await server.getPrimaryServices();
      let writable = null;
      const found = [];

      for (const service of services) {
        const chars = await service.getCharacteristics();

        found.push({
          uuid: service.uuid,
          characteristics: chars.map(c => ({
            uuid: c.uuid,
            write: c.properties.write,
            writeWithoutResponse: c.properties.writeWithoutResponse,
            notify: c.properties.notify
          }))
        });

        for (const uuid of WRITE_UUIDS) {
          const match = chars.find(c =>
            c.uuid.toLowerCase() === uuid &&
            (c.properties.write || c.properties.writeWithoutResponse)
          );
          if (match && !writable) writable = match;
        }
      }

      if (!writable) {
        throw new Error("Karakteristik Bluetooth untuk mengirim data tidak ditemukan.");
      }

      this.device = device;
      this.server = server;
      this.characteristic = writable;

      device.addEventListener("gattserverdisconnected", () => {
        this.characteristic = null;
        status("Koneksi printer terputus. Hubungkan kembali.");
      });

      return {
        name: device.name || "Printer Bluetooth",
        writeUUID: writable.uuid,
        services: found
      };
    },

    async printText(text) {
      if (!this.device || !this.device.gatt) {
        throw new Error("Hubungkan printer terlebih dahulu.");
      }

      if (!this.device.gatt.connected || !this.characteristic) {
        status("Menyambungkan kembali printer...");

        const server = await this.device.gatt.connect();
        const services = await server.getPrimaryServices();
        let writable = null;

        for (const service of services) {
          const chars = await service.getCharacteristics();
          for (const uuid of WRITE_UUIDS) {
            const match = chars.find(c =>
              c.uuid.toLowerCase() === uuid &&
              (c.properties.write || c.properties.writeWithoutResponse)
            );
            if (match && !writable) writable = match;
          }
        }

        if (!writable) {
          throw new Error("Kanal cetak printer tidak ditemukan.");
        }

        this.server = server;
        this.characteristic = writable;
        status("Terhubung kembali ke " + (this.device.name || "Printer"));
      }

      const encoder = new TextEncoder();
      const init = new Uint8Array([0x1B, 0x40]);
      const body = text instanceof Uint8Array
        ? text
        : encoder.encode(text);
      const cfg = window.getDcPrinterSettings();
      const feedLevel = Math.max(0, Math.min(10, Number(cfg.feed) || 0));
      const feed = new Uint8Array(Math.round(feedLevel)).fill(0x0A);

      const data = new Uint8Array(init.length + body.length + feed.length);
      data.set(init, 0);
      data.set(body, init.length);
      data.set(feed, init.length + body.length);

      const chunkSize = 180;

      for (let i = 0; i < data.length; i += chunkSize) {
        const chunk = data.slice(i, i + chunkSize);

        if (this.characteristic.properties.writeWithoutResponse) {
          await this.characteristic.writeValueWithoutResponse(chunk);
        } else {
          await this.characteristic.writeValueWithResponse(chunk);
        }

        await new Promise(resolve => setTimeout(resolve, 30));
      }

      return true;
    }
  };

  window.connectDcPrinter = async () => {
    const details = document.getElementById("dcPrinterDetails");
    status("Menghubungkan printer...");
    if (details) details.textContent = "";

    try {
      const result = await window.DCPrinter.connect();
      status("Terhubung ke " + result.name);
      if (details) {
        details.textContent =
          "Kanal cetak: " + result.writeUUID +
          "\nPrinter siap menerima data struk.";
      }
      return true;
    } catch (error) {
      status("Koneksi gagal: " + (error.message || error));
      if (details) details.textContent = "Periksa Bluetooth dan koneksi printer.";
      return false;
    }
  };
})();

/* === DUKUNGAN CETAK BLUETOOTH OTOMATIS DI APK MEDIAN VIA RAWBT === */
(function () {
  const origConnect = window.DCPrinter.connect.bind(window.DCPrinter);
  const origPrintText = window.DCPrinter.printText.bind(window.DCPrinter);

  window.DCPrinter.useRawBt = !navigator.bluetooth || localStorage.getItem("dc_use_rawbt") === "1";

  window.DCPrinter.connect = async function () {
    if (!navigator.bluetooth) {
      this.useRawBt = true;
      localStorage.setItem("dc_use_rawbt", "1");
      return { name: "RawBT Bluetooth Bridge (APK Mode)", writeUUID: "rawbt:base64", services: [] };
    }
    return await origConnect();
  };

  window.DCPrinter.printText = async function (text) {
    if (!navigator.bluetooth || this.useRawBt) {
      const encoder = new TextEncoder();
      const init = new Uint8Array([0x1B, 0x40]);
      const body = text instanceof Uint8Array ? text : encoder.encode(text);
      const cfg = typeof window.getDcPrinterSettings === "function" ? window.getDcPrinterSettings() : { feed: 2 };
      const feed = new Uint8Array(Math.max(0, Math.min(10, Math.round(Number(cfg.feed) || 0)))).fill(0x0A);
      const data = new Uint8Array(init.length + body.length + feed.length);
      data.set(init, 0);
      data.set(body, init.length);
      data.set(feed, init.length + body.length);

      let bin = "";
      for (let i = 0; i < data.length; i++) bin += String.fromCharCode(data[i]);
      const b64 = btoa(bin);
      window.location.href = "rawbt:base64," + b64;
      return true;
    }
    return await origPrintText(text);
  };
})();
