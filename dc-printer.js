(function () {
  const UUIDS = [
    "0000ff00-0000-1000-8000-00805f9b34fb",
    "0000ffe0-0000-1000-8000-00805f9b34fb",
    "000018f0-0000-1000-8000-00805f9b34fb"
  ];

  const status = (message) => {
    const el = document.getElementById("dcPrinterStatus");
    if (el) el.textContent = message;
  };

  window.DCPrinter = {
    device: null,
    server: null,
    services: [],

    async connect() {
      if (!navigator.bluetooth) {
        throw new Error("Web Bluetooth tidak tersedia. Buka web melalui Chrome Android dan HTTPS.");
      }

      const device = await navigator.bluetooth.requestDevice({
        acceptAllDevices: true,
        optionalServices: UUIDS
      });

      if (!device.gatt) {
        throw new Error("Perangkat tidak menyediakan koneksi BLE GATT. Bisa jadi printer menggunakan Bluetooth Classic.");
      }

      const server = await device.gatt.connect();
      const services = await server.getPrimaryServices();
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
      }

      this.device = device;
      this.server = server;
      this.services = found;

      device.addEventListener("gattserverdisconnected", () => {
        status("Koneksi printer terputus.");
      });

      return { name: device.name || "Printer Bluetooth", services: found };
    }
  };

  window.connectDcPrinter = async () => {
    const details = document.getElementById("dcPrinterDetails");
    status("Mencari perangkat Bluetooth...");
    if (details) details.textContent = "";

    try {
      const result = await window.DCPrinter.connect();
      status("Terhubung ke " + result.name);
      if (details) {
        details.textContent = result.services.length
          ? JSON.stringify(result.services, null, 2)
          : "Tidak ditemukan layanan Bluetooth yang dapat diakses.";
      }
    } catch (error) {
      status("Koneksi gagal: " + (error.message || error));
      if (details) details.textContent = "Periksa Bluetooth, izin perangkat, dan kompatibilitas BLE.";
    }
  };
})();
