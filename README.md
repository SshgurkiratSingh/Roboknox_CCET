# Roboknox CCET — Web Portal & Interactive Robotics Platform

[![Next.js](https://img.shields.io/badge/Next.js-16.1.6-black?style=flat&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.3-blue?style=flat&logo=react)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?style=flat&logo=tailwindcss)](https://tailwindcss.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178c6?style=flat&logo=typescript)](https://www.typescriptlang.org/)
[![Club](https://img.shields.io/badge/RoboKnox-CCET_Chandigarh-amber)](https://github.com/SshgurkiratSingh/Roboknox_CCET)

Official web portal and interactive hardware learning hub for **RoboKnox**, the official robotics club of **Chandigarh College of Engineering and Technology (CCET)**.

This portal showcases club achievements, inter-college national competitions (IIT Delhi, BITS Pilani, NMIMS), hardware projects, community workshops, and an extensive suite of **interactive, hands-on electronics & embedded systems visualizers and quizzes**.

---

## 🌟 Key Features

### 1. 🎓 Interactive Lessons (15-Minute College-Lab Deep Dives)
Hands-on, browser-based embedded systems sandboxes with real-time feedback, interactive waveforms, mathematical breakdowns, engineering constraints, and knowledge quizzes:

- **Ohm's Law & Resistors:** Interactive voltage/current sandbox, power dissipation ($W = V \times I$), non-linear LED forward voltage drop calculations, and 4-band resistor color decoder.
- **Floating Pins & Pull-Up/Pull-Down:** Live oscilloscope simulator demonstrating high-impedance antenna effect, 50/60Hz electromagnetic noise pickup, and internal `INPUT_PULLUP` resistor logic.
- **Voltage Dividers & Sensor Interfacing:** Step-down ratio simulations for ADC limits (0–5V), LDR/thermistor conditioning, and impedance loading pitfalls.
- **PWM (Pulse Width Modulation):** Dynamic duty cycle and frequency simulator, persistence of vision (POV) explanation, and MOSFET switching efficiency vs resistive heating.
- **ADC (Analog-to-Digital Converter):** Continuous voltage vs 10-bit/12-bit quantization steps, resolution math, and quantization error analysis.
- **H-Bridge Motor Driver:** Transistor H-bridge simulator with forward, reverse, active braking, coasting, and shoot-through short-circuit protection visualizer.
- **Addressable LEDs (WS2812B / Neopixels):** 24-bit GRB packet shift visualizer, NRZ 800 kHz timing breakdowns, power injection math (60mA/LED), and 3.3V-to-5V level shifting.
- **Charlieplexing Challenge:** Tri-state logic (HIGH, LOW, Hi-Z/INPUT) simulator demonstrating how to drive $N \times (N - 1)$ LEDs with only $N$ microcontroller pins.

### 2. 🛠️ Hardware Workshops & Capstone Projects
Comprehensive blueprints, schematics, bill of materials (BOM), and firmware guides for club builds:
- **Arduino 101:** Foundations of embedded systems, breadboarding, and basic sensors.
- **3×3×3 & 5×5×5 LED Cubes:** 3D persistence-of-vision LED matrix scanning and 74HC595 shift register multiplexing.
- **DIY ESP-NOW Remote Controller:** Low-latency ESP-NOW wireless controller with OLED menu UI and telemetry.
- **LibreESPBot:** Full-stack autonomous ESP32 differential rover with sensor fusion (IMU + ToF radar), OpenCV computer vision modes, and cross-platform Qt 6 controller app.

### 3. 🏆 Club Achievements & Competition Showcase
- Track records and event galleries from national competitions:
  - **BITS Pilani (APOGEE)** — Robowars & strategy events.
  - **IIT Delhi (Tryst)** — Autonomous & combat robotics.
  - **NMIMS** — National robotics challenges.
- Team directory and leadership showcase.
- Responsive modern dark/light UI built with Tailwind CSS v4 and Framer Motion.

---

## 🚀 Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (App Router & Turbopack)
- **Library:** [React 19](https://react.dev/)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations:** [Framer Motion](https://www.framer.com/motion/)
- **Icons:** [Lucide React](https://lucide.dev/)
- **Theming:** `next-themes` (Dark/Light mode support)

---

## 💻 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18.18.0 or newer recommended)
- `npm` or `yarn` or `pnpm`

### Installation & Local Development

1. **Clone the repository:**
   ```bash
   git clone https://github.com/SshgurkiratSingh/Roboknox_CCET.git
   cd Roboknox_CCET/WebPortal/frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the local development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   Navigate to [http://localhost:3000](http://localhost:3000) to view the application.

### Building for Production

```bash
npm run build
npm run start
```

---

## 📂 Project Structure

```text
Roboknox_CCET/
├── README.md                          # Project documentation
└── WebPortal/
    └── frontend/
        ├── app/
        │   ├── components/            # Reusable UI (Navbar, Footer, ThemeToggle, etc.)
        │   ├── workshops/             # Hardware workshops & interactive lesson hubs
        │   │   ├── lessons/           # Deep-dive interactive modules & quizzes
        │   │   │   ├── adc/
        │   │   │   ├── charlieplexing/
        │   │   │   ├── floating-pins/
        │   │   │   ├── hbridge/
        │   │   │   ├── ohms-law/
        │   │   │   ├── pwm/
        │   │   │   ├── voltage-divider/
        │   │   │   └── ws2812b/
        │   │   ├── arduino-101/
        │   │   ├── esp-now-remote/
        │   │   ├── led-cube-5x5x5/
        │   │   └── libreespbot/
        │   ├── events/                # Competition & techfest reports
        │   ├── members/               # Team directory
        │   └── page.tsx               # Homepage & club portfolio
        ├── data/                      # JSON data (events, workshops, lessons, members)
        ├── public/                    # Static assets & competition gallery imagery
        ├── package.json
        └── tailwind.config.ts
```

---

## 🤝 Contributing

Contributions from club members, students, and open-source robotics enthusiasts are warmly welcomed!

1. Fork the Project.
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`).
3. Commit your Changes (`git commit -m 'feat: Add new interactive visualizer'`).
4. Push to the Branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

---

## 📜 License

Distributed under the MIT License. See `LICENSE` for more information.

---

## 📬 Contact & Club Info

- **Club:** RoboKnox — Official Robotics Club of CCET
- **Institution:** Chandigarh College of Engineering and Technology (CCET), Sector 26, Chandigarh
- **GitHub:** [@SshgurkiratSingh](https://github.com/SshgurkiratSingh)
