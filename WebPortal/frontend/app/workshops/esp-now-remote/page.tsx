import React from "react";
import Link from "next/link";

const BOM = [
  { qty: "2×", part: "ESP32-WROOM dev board", note: "Transmitter + Receiver" },
  { qty: "1×", part: "SSD1306 OLED (128×64, I²C)", note: "Transmitter display" },
  { qty: "1×", part: "2-axis joystick module", note: "Primary control input" },
  { qty: "1×", part: "Rotary encoder with push switch", note: "OLED menu navigation" },
  { qty: "1×", part: "10 kΩ potentiometer", note: "Throttle / aux control" },
  { qty: "2×", part: "Toggle switch (SPDT)", note: "Mode selection" },
  { qty: "2×", part: "Push button (momentary)", note: "Action buttons" },
  { qty: "1×", part: "BTS7960 (IBT-2) motor driver", note: "Receiver side, 43A peak" },
  { qty: "2×", part: "DC gear motor", note: "Drive wheels" },
  { qty: "1×", part: "LiPo 2S/3S battery + holder", note: "Power supply" },
  { qty: "1×", part: "3.3 V LDO regulator or USB power bank", note: "Transmitter power" },
  { qty: "—", part: "Jumper wires, PCB or breadboard, enclosure", note: "" },
];

const pins = [
  { fn: "Joystick Y", gpio: "33" },
  { fn: "Joystick X", gpio: "35" },
  { fn: "Potentiometer", gpio: "32" },
  { fn: "Encoder CLK / DT / SW", gpio: "27 / 14 / 13" },
  { fn: "Toggle 1 / Toggle 2", gpio: "26 / 25" },
  { fn: "Push 1 / Push 2", gpio: "19 / 15" },
  { fn: "OLED SDA / SCL", gpio: "21 / 22" },
  { fn: "Status LED (yellow / green)", gpio: "23 / 18" },
];

const steps = [
  {
    title: "Flash the Receiver",
    body: "Open the firmware folder in VS Code with PlatformIO installed. Flash firmware/receiver/direct-bts/v2.0 to the receiver ESP32. Open serial monitor at 115200 baud and note down the MAC address printed on boot.",
  },
  {
    title: "Flash the Transmitter",
    body: "Flash firmware/transmitter/esp-now-oled/v1.2 to the transmitter ESP32. The OLED will boot into the main menu.",
  },
  {
    title: "Pair the Devices (Captive Portal)",
    body: "On the OLED menu navigate to Settings → Add Tgt (AP). The ESP32 starts a Wi-Fi AP called ESP-NOW-REMOTE (password: 12345678). Connect any phone or laptop, open 192.168.4.1 in a browser, enter the receiver's name and MAC address, then save. The transmitter reboots and stores the target in NVS.",
  },
  {
    title: "Select Target & Drive",
    body: "From the main menu select the saved receiver name. Live ESP-NOW packets now stream at 50 Hz — move the joystick to control motor direction and speed via the BTS7960 driver on the receiver.",
  },
  {
    title: "Tune Settings",
    body: "Navigate Settings on the OLED to adjust deadzone (default 150), invert axes, change TX rate (10–100 Hz), enable/disable telemetry echo, or switch LED modes.",
  },
];

const variants = [
  { name: "direct-bts v3.0", desc: "Latest receiver — BTS7960 + EMA filtering + bidirectional telemetry." },
  { name: "direct-bts-mpu6050 v3.0", desc: "Adds MPU6050 IMU for drive-correction and attitude data in telemetry." },
  { name: "fsi6-bts", desc: "Bridges a FlySky FS-i6 SBUS/PPM receiver to ESP-NOW + BTS7960. Good for existing RC setups." },
  { name: "fsi6-bts v1.1-mpu-l2n", desc: "FlySky bridge + IMU + L298N motor driver variant." },
];

export default function EspNowRemotePage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white">
      <div className="mx-auto max-w-5xl px-6 py-14 flex flex-col gap-12">

        {/* ── Header ── */}
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <Link href="/workshops" className="text-sm text-slate-600 dark:text-slate-400 hover:text-blue-300 transition">
                ← Back to workshops
              </Link>
              <span className="rounded-full bg-blue-400/15 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-blue-300">
                Intermediate
              </span>
            </div>
            <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-3">DIY ESP-NOW Remote Control</h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl">
              Build a fully wireless handheld ESP32 remote with an OLED menu system, joystick,
              potentiometer, encoder, and toggle switches — transmitting live control data over
              ESP-NOW (no router required) to an ESP32 receiver driving a BTS7960 motor driver.
            </p>
            <div className="mt-5 flex flex-wrap gap-2 text-xs text-slate-600 dark:text-slate-400">
              {["ESP-NOW", "OLED UI", "PlatformIO", "BTS7960", "Captive portal pairing", "3–4 hours"].map((t) => (
                <span key={t} className="rounded-full bg-slate-100 dark:bg-slate-800/60 px-3 py-1">{t}</span>
              ))}
            </div>
          </div>
          <a
            href="https://github.com/SshgurkiratSingh/DIY_REMOTE_COLLECTIONS"
            target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-2xl border border-slate-700 bg-white dark:bg-slate-900 px-5 py-3 text-sm text-slate-700 dark:text-slate-300 hover:border-blue-500/50 hover:text-slate-900 dark:text-white transition"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
            </svg>
            View on GitHub
          </a>
        </div>

        {/* ── How it works ── */}
        <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-6 md:p-8">
          <h2 className="text-xl font-semibold mb-4">How it works</h2>
          <div className="grid md:grid-cols-3 gap-6 text-sm text-slate-600 dark:text-slate-400">
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-center h-10 w-10 rounded-xl bg-blue-200/30 dark:bg-blue-500/10 text-blue-400 text-lg font-bold mb-1">TX</div>
              <p className="font-semibold text-slate-800 dark:text-slate-200">Transmitter</p>
              <p>Reads joystick X/Y, potentiometer, encoder, and buttons. Packs data into a 7-field struct and broadcasts via ESP-NOW at up to 100 Hz. An SSD1306 OLED shows menus, diagnostics, and live telemetry.</p>
            </div>
            <div className="flex flex-col items-center justify-center text-blue-500 text-2xl font-bold select-none">
              ⟶ ESP-NOW ⟶
              <span className="text-xs text-slate-500 font-normal mt-1">peer-to-peer 2.4 GHz<br/>no router needed</span>
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-center h-10 w-10 rounded-xl bg-green-500/10 text-green-400 text-lg font-bold mb-1">RX</div>
              <p className="font-semibold text-slate-800 dark:text-slate-200">Receiver</p>
              <p>Decodes the packet, maps joystick values to PWM signals via EMA-filtered ADC, and drives the BTS7960 motor driver. Optionally sends a 3-byte telemetry reply back to the transmitter.</p>
            </div>
          </div>
        </section>

        {/* ── Packet format ── */}
        <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-6 md:p-8">
          <h2 className="text-xl font-semibold mb-4">Data packet</h2>
          <pre className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 text-xs text-blue-300 overflow-x-auto">{`// TX → RX (7 fields)
struct struct_message {
    uint16_t joyX;      // 0–4095 (12-bit ADC)
    uint16_t joyY;      // 0–4095
    uint16_t potValue;  // 0–4095
    bool     toggle1;
    bool     toggle2;
    bool     push1;
    bool     push2;
};

// RX → TX telemetry reply (optional, 3 bytes)
struct struct_reply {
    uint8_t sensorValue;
    uint8_t counter;
    uint8_t flags;
};`}</pre>
        </section>

        {/* ── Pin mapping ── */}
        <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-6 md:p-8">
          <h2 className="text-xl font-semibold mb-4">Transmitter pin mapping (v1.2)</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-slate-500 uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">
                  <th className="py-2 pr-6">Function</th>
                  <th className="py-2">GPIO</th>
                </tr>
              </thead>
              <tbody>
                {pins.map(({ fn, gpio }) => (
                  <tr key={fn} className="border-b border-slate-200 dark:border-slate-800/50">
                    <td className="py-2.5 pr-6 text-slate-700 dark:text-slate-300">{fn}</td>
                    <td className="py-2.5 font-mono text-blue-400">{gpio}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ── Setup steps ── */}
        <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-6 md:p-8">
          <h2 className="text-xl font-semibold mb-6">Setup guide</h2>
          <ol className="flex flex-col gap-5">
            {steps.map((s, i) => (
              <li key={i} className="flex gap-4">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-blue-200/60 dark:bg-blue-500/20 text-xs font-bold text-blue-400 border border-blue-500/30 mt-0.5">
                  {i + 1}
                </span>
                <div>
                  <p className="font-semibold text-slate-800 dark:text-slate-200 mb-1">{s.title}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* ── Firmware variants ── */}
        <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-6 md:p-8">
          <h2 className="text-xl font-semibold mb-4">Receiver firmware variants</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {variants.map(({ name, desc }) => (
              <div key={name} className="rounded-2xl border border-slate-200 dark:border-slate-700/60 bg-slate-100 dark:bg-slate-800/40 p-4">
                <p className="font-mono text-sm text-blue-300 mb-1">{name}</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── BOM ── */}
        <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-6 md:p-8">
          <h2 className="text-xl font-semibold mb-4">Bill of materials</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-slate-500 uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">
                  <th className="py-2 pr-4">Qty</th>
                  <th className="py-2 pr-6">Part</th>
                  <th className="py-2 hidden sm:table-cell">Note</th>
                </tr>
              </thead>
              <tbody>
                {BOM.map(({ qty, part, note }) => (
                  <tr key={part} className="border-b border-slate-200 dark:border-slate-800/50">
                    <td className="py-2.5 pr-4 font-mono text-blue-400 text-xs">{qty}</td>
                    <td className="py-2.5 pr-6 text-slate-800 dark:text-slate-200">{part}</td>
                    <td className="py-2.5 text-slate-500 text-xs hidden sm:table-cell">{note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ── Default settings ── */}
        <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-6 md:p-8">
          <h2 className="text-xl font-semibold mb-4">Default settings (stored in NVS)</h2>
          <pre className="rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 text-xs text-green-300 overflow-x-auto">{`deadzone   = 150
centerX    = 2048
centerY    = 2048
invertX    = false
invertY    = false
txRateHz   = 50       // 10–100 Hz configurable
rxEnabled  = false    // telemetry reply disabled by default
ledMode    = LED_TX_RX`}</pre>
          <p className="mt-3 text-xs text-slate-500">All settings persist across reboots via ESP32 NVS (Non-Volatile Storage). Adjust from the OLED menu or via the captive portal.</p>
        </section>

        {/* ── Links ── */}
        <div className="flex flex-wrap gap-3">
          <a href="https://github.com/SshgurkiratSingh/DIY_REMOTE_COLLECTIONS" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-blue-600 bg-blue-200/60 dark:bg-blue-600/20 px-5 py-2.5 text-sm font-medium text-blue-300 hover:bg-blue-600/30 transition">
            GitHub Repository →
          </a>
          <a href="https://github.com/SshgurkiratSingh/DIY_REMOTE_COLLECTIONS/tree/main/firmware/transmitter/esp-now-oled/v1.2" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-100 dark:bg-slate-800 px-5 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-700 transition">
            Transmitter v1.2 Firmware →
          </a>
          <a href="https://github.com/SshgurkiratSingh/DIY_REMOTE_COLLECTIONS/tree/main/firmware/receiver/direct-bts/v3.0" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-100 dark:bg-slate-800 px-5 py-2.5 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-700 transition">
            Receiver v3.0 Firmware →
          </a>
        </div>

      </div>
    </div>
  );
}
