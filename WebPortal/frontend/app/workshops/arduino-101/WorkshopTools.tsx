"use client";

import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Check, Copy } from "lucide-react";

/* ───────────────────────── Code block with copy ───────────────────────── */

export function CodeBlock({ code, filename }: { code: string; filename?: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard blocked – ignore */
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-[#0a0f1c]">
      <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 px-4 py-2">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-500/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/70" />
          <span className="ml-3 font-mono text-xs text-slate-500">{filename ?? "sketch.ino"}</span>
        </div>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 px-2.5 py-1 text-xs text-slate-700 dark:text-slate-300 transition hover:border-cyan-400/60 hover:text-slate-900 dark:text-white"
        >
          {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre className="overflow-x-auto p-4 text-[13px] leading-relaxed text-cyan-100">
        <code>{code}</code>
      </pre>
    </div>
  );
}

/* ───────────────────────── Ohm's law playground ───────────────────────── */

export function OhmsLawPlayground() {
  const [voltage, setVoltage] = useState(5);
  const [resistance, setResistance] = useState(220);

  const currentmA = (voltage / resistance) * 1000;
  const power = (voltage * voltage) / resistance; // W
  // visual brightness – a typical LED is comfortable around 10–20 mA
  const glow = Math.min(currentmA / 20, 1);
  const danger = currentmA > 40;

  return (
    <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-center">
      <div className="flex flex-col gap-5">
        <label className="flex flex-col gap-2">
          <span className="flex justify-between text-sm text-slate-700 dark:text-slate-300">
            Voltage (V)
            <span className="font-mono text-cyan-300">{voltage.toFixed(1)} V</span>
          </span>
          <input
            id="ohm-voltage"
            type="range"
            min={0}
            max={12}
            step={0.1}
            value={voltage}
            onChange={(e) => setVoltage(Number(e.target.value))}
            className="accent-cyan-400"
          />
        </label>
        <label className="flex flex-col gap-2">
          <span className="flex justify-between text-sm text-slate-700 dark:text-slate-300">
            Resistance (Ω)
            <span className="font-mono text-violet-300">{resistance} Ω</span>
          </span>
          <input
            id="ohm-resistance"
            type="range"
            min={47}
            max={10000}
            step={1}
            value={resistance}
            onChange={(e) => setResistance(Number(e.target.value))}
            className="accent-violet-400"
          />
        </label>

        <div className="grid grid-cols-2 gap-3 text-center">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-4">
            <p className="text-xs uppercase tracking-widest text-slate-500">Current I = V / R</p>
            <p className={`mt-1 font-mono text-2xl font-bold ${danger ? "text-rose-400" : "text-emerald-300"}`}>
              {currentmA.toFixed(1)} mA
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-4">
            <p className="text-xs uppercase tracking-widest text-slate-500">Power P = V² / R</p>
            <p className="mt-1 font-mono text-2xl font-bold text-amber-300">{(power * 1000).toFixed(0)} mW</p>
          </div>
        </div>
        {danger && (
          <p className="text-sm text-rose-300">
            ⚠ Over 40 mA — this would damage an LED or an Arduino pin. Increase the resistance!
          </p>
        )}
      </div>

      {/* LED visual */}
      <div className="flex flex-col items-center gap-3">
        <div className="relative flex h-40 w-40 items-center justify-center">
          <motion.div
            className="absolute inset-0 rounded-full bg-rose-500 blur-3xl"
            animate={{ opacity: glow * 0.7, scale: danger ? [1, 1.15, 1] : 1 }}
            transition={danger ? { repeat: Infinity, duration: 0.4 } : { duration: 0.3 }}
          />
          <svg viewBox="0 0 60 100" className="relative h-36">
            <path
              d="M10 45 a20 20 0 0 1 40 0 v20 h-40 z"
              fill={`rgba(244, 63, 94, ${0.25 + glow * 0.75})`}
              stroke="#fda4af"
              strokeWidth="1.5"
            />
            <rect x="6" y="65" width="48" height="6" rx="2" fill="#fb7185" opacity="0.8" />
            <line x1="22" y1="71" x2="22" y2="98" stroke="#94a3b8" strokeWidth="3" />
            <line x1="38" y1="71" x2="38" y2="90" stroke="#94a3b8" strokeWidth="3" />
          </svg>
        </div>
        <p className="text-xs text-slate-500">Long leg (+) · short leg (−)</p>
      </div>
    </div>
  );
}

/* ───────────────────────── LED resistor calculator ───────────────────────── */

const LED_TYPES = [
  { name: "Red", vf: 2.0, color: "#f43f5e" },
  { name: "Yellow", vf: 2.1, color: "#facc15" },
  { name: "Green", vf: 2.2, color: "#22c55e" },
  { name: "Blue", vf: 3.0, color: "#3b82f6" },
  { name: "White", vf: 3.2, color: "#f8fafc" },
];

const E12 = [10, 12, 15, 18, 22, 27, 33, 39, 47, 56, 68, 82];

function nextStandard(r: number) {
  if (r <= 0) return 0;
  const decade = Math.pow(10, Math.floor(Math.log10(r)));
  for (const base of E12) {
    const v = (base / 10) * decade;
    if (v >= r - 1e-9) return Math.round(v);
  }
  return Math.round(10 * decade);
}

export function LedResistorCalculator() {
  const [supply, setSupply] = useState(5);
  const [ledIndex, setLedIndex] = useState(0);
  const [currentmA, setCurrentmA] = useState(15);

  const led = LED_TYPES[ledIndex];
  const exact = (supply - led.vf) / (currentmA / 1000);
  const standard = nextStandard(exact);
  const invalid = supply <= led.vf;

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-wrap gap-2">
        {LED_TYPES.map((t, i) => (
          <button
            key={t.name}
            type="button"
            id={`led-type-${t.name.toLowerCase()}`}
            onClick={() => setLedIndex(i)}
            className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-sm transition ${
              i === ledIndex
                ? "border-cyan-400/70 bg-cyan-400/10 text-slate-900 dark:text-white"
                : "border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-500"
            }`}
          >
            <span className="h-3 w-3 rounded-full" style={{ background: t.color, boxShadow: `0 0 10px ${t.color}` }} />
            {t.name}
            <span className="font-mono text-xs text-slate-500">{t.vf}V</span>
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-2 text-sm text-slate-700 dark:text-slate-300">
          Supply voltage
          <select
            id="led-supply"
            value={supply}
            onChange={(e) => setSupply(Number(e.target.value))}
            className="rounded-xl border border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-slate-900 dark:text-white"
          >
            <option value={3.3}>3.3 V (ESP32 pin)</option>
            <option value={5}>5 V (Arduino pin)</option>
            <option value={9}>9 V (battery)</option>
            <option value={12}>12 V (adapter)</option>
          </select>
        </label>
        <label className="flex flex-col gap-2 text-sm text-slate-700 dark:text-slate-300">
          <span className="flex justify-between">
            LED current <span className="font-mono text-cyan-300">{currentmA} mA</span>
          </span>
          <input
            id="led-current"
            type="range"
            min={5}
            max={20}
            value={currentmA}
            onChange={(e) => setCurrentmA(Number(e.target.value))}
            className="mt-2 accent-cyan-400"
          />
        </label>
      </div>

      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/60 p-5">
        {invalid ? (
          <p className="text-rose-300">Supply voltage must be higher than the LED&apos;s forward voltage.</p>
        ) : (
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-sm text-slate-500">
                R = (V<sub>s</sub> − V<sub>f</sub>) / I = ({supply} − {led.vf}) / {currentmA / 1000}
              </p>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                Exact: <span className="font-mono text-slate-800 dark:text-slate-200">{exact.toFixed(0)} Ω</span>
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs uppercase tracking-widest text-slate-500">Use this resistor</p>
              <p className="bg-gradient-to-r from-cyan-300 to-violet-300 bg-clip-text font-mono text-3xl font-bold text-transparent">
                {standard >= 1000 ? `${(standard / 1000).toFixed(standard % 1000 ? 1 : 0)} kΩ` : `${standard} Ω`}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ───────────────────────── Resistor colour decoder ───────────────────────── */

const BAND_COLORS = [
  { name: "Black", hex: "#111827", digit: 0, mult: 1 },
  { name: "Brown", hex: "#7c3f1d", digit: 1, mult: 10, tol: 1 },
  { name: "Red", hex: "#dc2626", digit: 2, mult: 100, tol: 2 },
  { name: "Orange", hex: "#f97316", digit: 3, mult: 1_000 },
  { name: "Yellow", hex: "#facc15", digit: 4, mult: 10_000 },
  { name: "Green", hex: "#16a34a", digit: 5, mult: 100_000, tol: 0.5 },
  { name: "Blue", hex: "#2563eb", digit: 6, mult: 1_000_000, tol: 0.25 },
  { name: "Violet", hex: "#7c3aed", digit: 7, mult: 10_000_000, tol: 0.1 },
  { name: "Grey", hex: "#6b7280", digit: 8, mult: 100_000_000 },
  { name: "White", hex: "#f3f4f6", digit: 9, mult: 1_000_000_000 },
  { name: "Gold", hex: "#d4a017", mult: 0.1, tol: 5 },
  { name: "Silver", hex: "#c0c0c0", mult: 0.01, tol: 10 },
] as const;

type Band = (typeof BAND_COLORS)[number];

function formatOhms(v: number) {
  if (v >= 1_000_000) return `${+(v / 1_000_000).toFixed(2)} MΩ`;
  if (v >= 1_000) return `${+(v / 1_000).toFixed(2)} kΩ`;
  return `${+v.toFixed(2)} Ω`;
}

export function ResistorDecoder() {
  // default = 220 Ω (red red brown gold) – the classic LED resistor
  const [bands, setBands] = useState<[number, number, number, number]>([2, 2, 1, 10]);
  const [active, setActive] = useState(0);

  const options: Band[][] = useMemo(() => {
    const digits = BAND_COLORS.filter((c) => "digit" in c);
    const tolerances = BAND_COLORS.filter((c) => "tol" in c);
    return [digits, digits, [...BAND_COLORS], tolerances];
  }, []);

  const b = bands.map((i) => BAND_COLORS[i]);
  const d1 = "digit" in b[0] ? b[0].digit : 0;
  const d2 = "digit" in b[1] ? b[1].digit : 0;
  const value = (d1 * 10 + d2) * b[2].mult;
  const tol = "tol" in b[3] ? b[3].tol : 20;

  const labels = ["1st digit", "2nd digit", "Multiplier", "Tolerance"];

  return (
    <div className="flex flex-col gap-6">
      {/* resistor drawing */}
      <div className="flex justify-center">
        <svg viewBox="0 0 400 90" className="w-full max-w-lg">
          <line x1="0" y1="45" x2="400" y2="45" stroke="#94a3b8" strokeWidth="4" />
          <rect x="90" y="18" width="220" height="54" rx="24" fill="#e7cfa0" />
          {[130, 165, 200, 265].map((x, i) => (
            <rect
              key={x}
              x={x}
              y="18"
              width="16"
              height="54"
              fill={b[i].hex}
              stroke={active === i ? "#22d3ee" : "transparent"}
              strokeWidth="3"
              className="cursor-pointer"
              onClick={() => setActive(i)}
            />
          ))}
        </svg>
      </div>

      <div className="text-center">
        <p className="bg-gradient-to-r from-cyan-300 via-sky-300 to-violet-300 bg-clip-text font-mono text-4xl font-bold text-transparent">
          {formatOhms(value)}
        </p>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">± {tol}% tolerance</p>
      </div>

      <div className="grid gap-2 sm:grid-cols-4">
        {labels.map((l, i) => (
          <button
            key={l}
            type="button"
            id={`band-tab-${i + 1}`}
            onClick={() => setActive(i)}
            className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2 text-xs transition ${
              active === i ? "border-cyan-400/70 bg-cyan-400/10 text-slate-900 dark:text-white" : "border-slate-700 text-slate-600 dark:text-slate-400"
            }`}
          >
            <span className="h-3 w-3 rounded-sm border border-white/20" style={{ background: b[i].hex }} />
            {l}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap justify-center gap-2">
        {options[active].map((c) => {
          const idx = BAND_COLORS.indexOf(c);
          const selected = bands[active] === idx;
          return (
            <button
              key={c.name}
              type="button"
              title={c.name}
              onClick={() => {
                const next = [...bands] as [number, number, number, number];
                next[active] = idx;
                setBands(next);
              }}
              className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs transition ${
                selected ? "border-white/60 text-slate-900 dark:text-white" : "border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-500"
              }`}
            >
              <span className="h-3.5 w-3.5 rounded-full border border-white/20" style={{ background: c.hex }} />
              {c.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}
