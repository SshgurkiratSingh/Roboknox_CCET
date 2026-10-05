import React from "react";
import Link from "next/link";

const BOM = [
  { qty: "1×", part: "ESP32-WROOM dev board", note: "Main controller" },
  { qty: "1×", part: "ESP32-CAM module", note: "MJPEG / RTSP video streaming" },
  { qty: "1×", part: "TB6612FNG motor driver module", note: "Dual-channel 1.2 A, 3 A peak" },
  { qty: "1×", part: "MPU6050 IMU module", note: "Gyro + accelerometer (or BMI160)" },
  { qty: "1×", part: "QMC5883L compass module", note: "Or HMC5883L / LIS3MDL" },
  { qty: "2×", part: "VL53L0X ToF sensor (GYVL53L0XV2)", note: "Dual distance sensors for radar" },
  { qty: "1×", part: "SG90 or MG90 servo", note: "ToF radar sweep (±90°)" },
  { qty: "2×", part: "DC gear motor + wheel", note: "Differential drive" },
  { qty: "1×", part: "FastLED-compatible LED strip", note: "Status / effects lighting" },
  { qty: "1×", part: "3S LiPo battery (11.1 V)", note: "Main power" },
  { qty: "1×", part: "Voltage divider (10 kΩ + 10 kΩ)", note: "Battery voltage monitoring" },
  { qty: "—", part: "Chassis, standoffs, wiring, JST connectors", note: "" },
];

const firmware_envs = [
  { env: "firmware_sensor_calibration", desc: "Run first — calibrates IMU gyro and magnetometer offsets and stores them in NVS." },
  { env: "rover_v2_mpu6050_qmc5883l_tb6612", desc: "Main firmware — MPU6050 + QMC5883L + TB6612FNG. Most common build." },
  { env: "rover_v2_bmi160_lis3mdl_tb6612", desc: "Alternate IMU/compass variant using BMI160 + LIS3MDL." },
  { env: "cam_streamer", desc: "Flash to ESP32-CAM — serves MJPEG stream on port 80 and RTSP on 8554." },
];

const cv_modes = [
  { name: "Color Tracking", desc: "HSV masking — select a color; rover autonomously steers to keep it centred." },
  { name: "Motion Tracking", desc: "Background subtraction + frame differencing to track moving objects." },
  { name: "Face Tracking", desc: "Haar Cascade classifier detects faces and commands rover to follow." },
  { name: "Auto-Drive Override", desc: "CV system takes full control of throttle and steering in real-time." },
  { name: "360° Panorama", desc: "Commands rover to rotate, captures frames, and stitches a panoramic image." },
];

const proto_packets = [
  { name: "Beacon", dir: "Rover → Broadcast", port: "4210", rate: "1 Hz", size: "~34 B" },
  { name: "Telemetry", dir: "Rover → App", port: "8889", rate: "50 Hz", size: "~60 B" },
  { name: "Command", dir: "App → Rover", port: "8888", rate: "50 Hz", size: "~20 B" },
  { name: "Ping / Pong", dir: "App ↔ Rover", port: "8888 / 8889", rate: "1 Hz", size: "10 / 16 B" },
];

const setup_steps = [
  {
    title: "Calibrate sensors",
    body: 'cd firmware/main_controller, then run: pio run -e firmware_sensor_calibration -t upload. Open serial monitor at 115200 baud and follow the prompts (rotate the rover on all axes). Offsets are stored to NVS automatically.',
  },
  {
    title: "Flash main firmware",
    body: "Run: pio run -e rover_v2_mpu6050_qmc5883l_tb6612 -t upload. After flashing, the rover boots and connects to your Wi-Fi. It prints its IP and starts mDNS advertising as _roverctrl._udp.local. UDP telemetry streams begin immediately.",
  },
  {
    title: "Flash the camera node",
    body: "In firmware/cam_streamer, run: pio run -t upload. The ESP32-CAM serves MJPEG on port 80 and RTSP on port 8554. The Qt app auto-discovers and displays the stream.",
  },
  {
    title: "Build the Qt 6 controller app",
    body: "Install Qt 6.6+ with qtmultimedia, qtconnectivity, qtshadertools. Then: cd software/controller_app && cmake -B build -S . -G Ninja -DCMAKE_BUILD_TYPE=Release && cmake --build build. Run build/RoverGroundStation. Pre-built AppImage (Linux), Windows ZIP, and Android APK are also on the GitHub Releases page.",
  },
  {
    title: "Connect and drive",
    body: "Launch the app on the same Wi-Fi subnet. DiscoveryWorker auto-discovers the rover via mDNS and the UDP beacon (port 4210). Once connected, drive with WASD or the on-screen virtual joystick. Speed modes 1–4 set power to 15 / 30 / 70 / 100 %.",
  },
];

const keyboard_map = [
  ["W / S", "Forward / Reverse"],
  ["A / D", "Left / Right"],
  ["1 / 2 / 3 / 4", "Speed: Crawl / Precision / Normal / Sport"],
  ["Space", "Sport mode boost"],
  ["B", "Emergency braking (AEB)"],
  ["V", "APF obstacle avoidance"],
  ["R", "Toggle ToF radar view"],
  ["H / L", "Headlights on / off"],
  ["K", "3D wireframe model toggle"],
];

export default function LibreEspBotPage() {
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
              <span className="rounded-full bg-red-400/15 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-red-300">
                Advanced
              </span>
            </div>
            <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-3">LibreESPBot — ESP32 Rover Platform</h1>
            <p className="text-lg text-slate-600 dark:text-slate-400 max-w-2xl">
              A production-grade, full-stack robotics platform — ESP32 firmware with 9-DoF sensor fusion,
              dual ToF radar, automatic emergency braking, and a cross-platform Qt 6 / QML controller app
              with computer vision, polar radar HUD, and optional ROS 2 integration.
            </p>
            <div className="mt-5 flex flex-wrap gap-2 text-xs text-slate-600 dark:text-slate-400">
              {["ESP32", "9-DoF AHRS", "Dual ToF radar", "TB6612FNG", "Qt 6 / QML", "OpenCV", "ROS 2", "6–8 hours"].map((t) => (
                <span key={t} className="rounded-full bg-slate-100 dark:bg-slate-800/60 px-3 py-1">{t}</span>
              ))}
            </div>
          </div>
          <a
            href="https://github.com/SshgurkiratSingh/LibreESPBot"
            target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-2xl border border-slate-700 bg-white dark:bg-slate-900 px-5 py-3 text-sm text-slate-700 dark:text-slate-300 hover:border-blue-500/50 hover:text-slate-900 dark:text-white transition"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
            </svg>
            View on GitHub
          </a>
        </div>

        {/* ── Architecture ── */}
        <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-6 md:p-8">
          <h2 className="text-xl font-semibold mb-5">System architecture</h2>
          <div className="grid md:grid-cols-3 gap-5 text-sm">
            {[
              {
                label: "Firmware (ESP32)", color: "blue",
                items: ["Mahony AHRS — 9-DoF fusion", "Dual VL53L0X ToF on panning servo", "TB6612FNG motor control", "Automatic emergency braking", "UDP LBP2 at 50 Hz + CRC-16", "FreeRTOS multi-task architecture"],
              },
              {
                label: "Camera Node (ESP32-CAM)", color: "purple",
                items: ["MJPEG stream on port 80", "RTSP stream on port 8554", "Auto-discovered by controller app", "Used for CV autonomous modes"],
              },
              {
                label: "Controller App (Qt 6)", color: "green",
                items: ["Auto-discover via mDNS + UDP beacon", "Polar radar + artificial horizon HUD", "Virtual joystick with expo curve", "OpenCV autonomous CV modes", "ROS 2 bridge Python node"],
              },
            ].map(({ label, color, items }) => (
              <div key={label} className={`rounded-2xl border border-${color}-500/20 bg-${color}-500/5 p-4`}>
                <p className={`font-semibold text-${color}-300 mb-3`}>{label}</p>
                <ul className="flex flex-col gap-1.5">
                  {items.map((i) => (
                    <li key={i} className="flex items-start gap-2 text-slate-600 dark:text-slate-400">
                      <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-${color}-400`} />
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* ── LBP2 Protocol ── */}
        <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-6 md:p-8">
          <h2 className="text-xl font-semibold mb-2">LBP2 Communication protocol</h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-5">All packets use CRC-16-CCITT (poly 0x1021, init 0xFFFF). Failed CRC → silently discarded.</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-slate-500 uppercase tracking-wider border-b border-slate-200 dark:border-slate-800">
                  {["Packet", "Direction", "Port", "Rate", "Size"].map((h) => (
                    <th key={h} className="py-2 pr-6">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {proto_packets.map((p) => (
                  <tr key={p.name} className="border-b border-slate-200 dark:border-slate-800/50">
                    <td className="py-2.5 pr-6 font-semibold text-slate-800 dark:text-slate-200">{p.name}</td>
                    <td className="py-2.5 pr-6 text-slate-600 dark:text-slate-400">{p.dir}</td>
                    <td className="py-2.5 pr-6 font-mono text-blue-400">{p.port}</td>
                    <td className="py-2.5 pr-6 text-slate-600 dark:text-slate-400">{p.rate}</td>
                    <td className="py-2.5 text-slate-600 dark:text-slate-400">{p.size}</td>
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
            {setup_steps.map((s, i) => (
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

        {/* ── Firmware environments ── */}
        <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-6 md:p-8">
          <h2 className="text-xl font-semibold mb-4">PlatformIO build environments</h2>
          <div className="flex flex-col gap-3">
            {firmware_envs.map(({ env, desc }) => (
              <div key={env} className="rounded-2xl border border-slate-200 dark:border-slate-700/60 bg-slate-100 dark:bg-slate-800/40 p-4 flex flex-col sm:flex-row sm:items-start gap-2">
                <code className="shrink-0 text-xs font-mono text-blue-300 bg-white dark:bg-slate-900 px-2 py-1 rounded">{env}</code>
                <p className="text-sm text-slate-600 dark:text-slate-400">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Keyboard controls ── */}
        <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-6 md:p-8">
          <h2 className="text-xl font-semibold mb-4">Controller app — keyboard shortcuts</h2>
          <div className="grid sm:grid-cols-2 gap-2 text-sm">
            {keyboard_map.map(([key, action]) => (
              <div key={key} className="flex items-center gap-3 rounded-xl bg-slate-100 dark:bg-slate-800/50 px-4 py-2">
                <kbd className="font-mono text-xs bg-slate-700 text-slate-800 dark:text-slate-200 px-2 py-0.5 rounded border border-slate-600 whitespace-nowrap">{key}</kbd>
                <span className="text-slate-600 dark:text-slate-400">{action}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ── Computer vision modes ── */}
        <section className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-6 md:p-8">
          <h2 className="text-xl font-semibold mb-4">Computer vision autonomous modes</h2>
          <div className="grid md:grid-cols-2 gap-4">
            {cv_modes.map(({ name, desc }) => (
              <div key={name} className="rounded-2xl border border-purple-700/30 bg-purple-900/10 p-4">
                <p className="font-semibold text-purple-300 mb-1">{name}</p>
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

        {/* ── ROS 2 note ── */}
        <section className="rounded-3xl border border-emerald-800/40 bg-emerald-900/10 p-6 md:p-8">
          <h2 className="text-xl font-semibold text-emerald-300 mb-3">ROS 2 integration</h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
            The <code className="text-emerald-300 bg-white dark:bg-slate-900 px-1.5 py-0.5 rounded text-xs">software/ros2_bridge/</code> folder contains a Python ROS 2 package that
            bridges the LBP2 UDP telemetry to standard ROS topics. It publishes IMU data, ToF range readings,
            and diagnostics, while subscribing to <code className="text-emerald-300 bg-white dark:bg-slate-900 px-1.5 py-0.5 rounded text-xs">/cmd_vel</code> (geometry_msgs/Twist)
            and converting Twist commands to LBP2 command packets.
          </p>
          <div className="grid sm:grid-cols-2 gap-3 text-xs font-mono">
            {[
              ["/imu/data", "sensor_msgs/Imu — fused 9-DoF"],
              ["/sensors/range_left", "sensor_msgs/Range — VL53L0X left"],
              ["/sensors/range_right", "sensor_msgs/Range — VL53L0X right"],
              ["/diagnostics", "diagnostic_msgs/DiagnosticArray"],
              ["/cmd_vel (sub)", "geometry_msgs/Twist → LBP2 command"],
            ].map(([topic, desc]) => (
              <div key={topic} className="rounded-xl bg-white dark:bg-slate-900 border border-emerald-800/30 p-3">
                <p className="text-emerald-400">{topic}</p>
                <p className="text-slate-500 font-sans mt-0.5">{desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Links ── */}
        <div className="flex flex-wrap gap-3">
          {[
            ["GitHub Repository", "https://github.com/SshgurkiratSingh/LibreESPBot", "border-blue-600 bg-blue-200/60 dark:bg-blue-600/20 text-blue-300 hover:bg-blue-600/30"],
            ["Setup Guide", "https://github.com/SshgurkiratSingh/LibreESPBot/blob/main/docs/setup_guide.md", "border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-700"],
            ["Protocol Spec", "https://github.com/SshgurkiratSingh/LibreESPBot/blob/main/docs/protocol.md", "border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-700"],
            ["Architecture Doc", "https://github.com/SshgurkiratSingh/LibreESPBot/blob/main/docs/architecture.md", "border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-700"],
          ].map(([label, href, cls]) => (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer"
              className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-sm font-medium transition ${cls}`}>
              {label} →
            </a>
          ))}
        </div>

      </div>
    </div>
  );
}
