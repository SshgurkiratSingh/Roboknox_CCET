"use client";

import { useEffect, useMemo, useRef, useState } from "react";

const SIZE = 5;

type FrameData = {
  cube: number[][][]; // [z][y][x]  z=0 is bottom layer
  delayMs: number;
};

type SceneExport = {
  name: string;
  description: string;
  cubeSize: number;
  frames: FrameData[];
  createdAt: string;
};

/* ── helpers ─────────────────────────────────────────────────────── */
const makeEmptyCube = (): number[][][] =>
  Array.from({ length: SIZE }, () =>
    Array.from({ length: SIZE }, () => Array.from({ length: SIZE }, () => 0)),
  );

const cloneCube = (cube: number[][][]): number[][][] =>
  cube.map((layer) => layer.map((row) => [...row]));

/* ── built-in patterns ───────────────────────────────────────────── */
const patternAll = (): number[][][] => {
  const c = makeEmptyCube();
  for (let z = 0; z < SIZE; z++)
    for (let y = 0; y < SIZE; y++)
      for (let x = 0; x < SIZE; x++) c[z][y][x] = 1;
  return c;
};

const patternShell = (): number[][][] => {
  const c = makeEmptyCube();
  for (let z = 0; z < SIZE; z++)
    for (let y = 0; y < SIZE; y++)
      for (let x = 0; x < SIZE; x++)
        if (z === 0 || z === SIZE - 1 || y === 0 || y === SIZE - 1 || x === 0 || x === SIZE - 1)
          c[z][y][x] = 1;
  return c;
};

const patternCorners = (): number[][][] => {
  const c = makeEmptyCube();
  const ends = [0, SIZE - 1];
  for (const z of ends) for (const y of ends) for (const x of ends) c[z][y][x] = 1;
  return c;
};

const patternEdges = (): number[][][] => {
  const c = makeEmptyCube();
  const ends = [0, SIZE - 1];
  for (let i = 0; i < SIZE; i++) {
    // vertical edges
    for (const y of ends) for (const x of ends) c[i][y][x] = 1;
    // horizontal top/bottom
    for (const z of ends) {
      for (const x of ends) c[z][i][x] = 1;
      for (const y of ends) c[z][y][i] = 1;
    }
  }
  return c;
};

const patternDiamond = (): number[][][] => {
  const c = makeEmptyCube();
  const mid = Math.floor(SIZE / 2);
  for (let z = 0; z < SIZE; z++)
    for (let y = 0; y < SIZE; y++)
      for (let x = 0; x < SIZE; x++) {
        const dist = Math.abs(z - mid) + Math.abs(y - mid) + Math.abs(x - mid);
        if (dist <= mid) c[z][y][x] = 1;
      }
  return c;
};

const patternPillar = (): number[][][] => {
  const c = makeEmptyCube();
  const mid = Math.floor(SIZE / 2);
  for (let z = 0; z < SIZE; z++) c[z][mid][mid] = 1;
  return c;
};

const patternCross = (): number[][][] => {
  const c = makeEmptyCube();
  const mid = Math.floor(SIZE / 2);
  for (let z = 0; z < SIZE; z++) {
    for (let i = 0; i < SIZE; i++) {
      c[z][mid][i] = 1;
      c[z][i][mid] = 1;
    }
  }
  return c;
};

/* ── animation generators ─────────────────────────────────────────── */
const generateScanFrames = (): FrameData[] => {
  const frames: FrameData[] = [];
  // Z sweep
  for (let z = 0; z < SIZE; z++) {
    const cube = makeEmptyCube();
    for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++) cube[z][y][x] = 1;
    frames.push({ cube, delayMs: 120 });
  }
  // Z sweep back
  for (let z = SIZE - 2; z >= 1; z--) {
    const cube = makeEmptyCube();
    for (let y = 0; y < SIZE; y++) for (let x = 0; x < SIZE; x++) cube[z][y][x] = 1;
    frames.push({ cube, delayMs: 120 });
  }
  return frames;
};

const generateRainFrames = (): FrameData[] => {
  const frames: FrameData[] = [];
  for (let i = 0; i < 10; i++) {
    const rx = Math.floor(Math.random() * SIZE);
    const ry = Math.floor(Math.random() * SIZE);
    for (let z = SIZE - 1; z >= 0; z--) {
      const cube = makeEmptyCube();
      cube[z][ry][rx] = 1;
      frames.push({ cube, delayMs: 80 });
    }
  }
  return frames;
};

const generateSpiralFrames = (): FrameData[] => {
  const frames: FrameData[] = [];
  const mid = Math.floor(SIZE / 2);
  const spiral: [number, number][] = [];
  // Generate spiral coords in a 5x5 grid
  let x = 0, y = 0, dx = 0, dy = -1;
  for (let i = 0; i < SIZE * SIZE; i++) {
    if (-mid <= x && x <= mid && -mid <= y && y <= mid) spiral.push([x + mid, y + mid]);
    if (x === y || (x < 0 && x === -y) || (x > 0 && x === 1 - y)) { const t = dx; dx = -dy; dy = t; }
    x += dx; y += dy;
  }
  for (let z = 0; z < SIZE; z++) {
    for (const [sx, sy] of spiral) {
      const cube = makeEmptyCube();
      cube[z][sy][sx] = 1;
      frames.push({ cube, delayMs: 60 });
    }
  }
  return frames;
};

const generateWaveFrames = (): FrameData[] => {
  const frames: FrameData[] = [];
  for (let t = 0; t < 20; t++) {
    const cube = makeEmptyCube();
    for (let x = 0; x < SIZE; x++) {
      const z = Math.round(2 + 2 * Math.sin((x + t) * 0.8));
      const zClamped = Math.max(0, Math.min(SIZE - 1, z));
      for (let y = 0; y < SIZE; y++) cube[zClamped][y][x] = 1;
    }
    frames.push({ cube, delayMs: 100 });
  }
  return frames;
};

/* ── Arduino code generator ────────────────────────────────────────── */
const generateArduinoCode = (frames: FrameData[], name: string): string => {
  const frameLines = frames.map((f, fi) => {
    const bytes: number[] = [];
    // Pack 5x5 grid (25 bits) into 4 bytes per layer, 5 layers = 20 bytes per frame
    for (let z = 0; z < SIZE; z++) {
      let word = 0;
      for (let y = 0; y < SIZE; y++)
        for (let x = 0; x < SIZE; x++)
          if (f.cube[z]?.[y]?.[x]) word |= 1 << (y * SIZE + x);
      // 25 bits → 4 bytes (top 7 bits unused)
      bytes.push(
        (word >> 0) & 0xff,
        (word >> 8) & 0xff,
        (word >> 16) & 0xff,
        (word >> 24) & 0x01,
      );
    }
    return `  /* frame ${fi} */ {${bytes.map((b) => `0x${b.toString(16).padStart(2, "0")}`).join(",")}}, /* delay: ${f.delayMs}ms */`;
  });

  const delays = frames.map((f) => f.delayMs).join(", ");

  return `// ${name} — 5x5x5 LED Cube Animation
// Generated by Roboknox 5×5×5 Cube Studio
// Arduino Mega + 74HC595 shift registers (3 per layer = 15 total)
// Wiring: DATA→pin 11, CLOCK→pin 12, LATCH→pin 13, LAYER0–4→pins 2–6

#define DATA_PIN  11
#define CLOCK_PIN 12
#define LATCH_PIN 13
#define LAYERS    5
#define COLS      25  // 5x5 per layer

const uint8_t layerPins[LAYERS] = {2, 3, 4, 5, 6};

// Each frame: 20 bytes (4 bytes × 5 layers), encoding 25 LEDs per layer
// Bit layout per layer: bit(y*5+x) = LED at (x,y)
#define FRAME_BYTES 20
#define FRAME_COUNT ${frames.length}

const uint8_t frames[FRAME_COUNT][FRAME_BYTES] PROGMEM = {
${frameLines.join("\n")}
};

const uint16_t delays[FRAME_COUNT] = {${delays}};

void shiftOutLayer(uint8_t layer, const uint8_t* frameData) {
  // Disable all layers
  for (uint8_t i = 0; i < LAYERS; i++) digitalWrite(layerPins[i], LOW);

  // Shift out 4 bytes for this layer (3 shift registers = 24 bits, only 25 used)
  uint8_t offset = layer * 4;
  digitalWrite(LATCH_PIN, LOW);
  for (int8_t b = 3; b >= 0; b--) {
    shiftOut(DATA_PIN, CLOCK_PIN, MSBFIRST, pgm_read_byte(&frameData[offset + b]));
  }
  digitalWrite(LATCH_PIN, HIGH);

  // Enable this layer
  digitalWrite(layerPins[layer], HIGH);
  delayMicroseconds(1000); // 1ms per layer = 5ms full refresh @ 200Hz
  digitalWrite(layerPins[layer], LOW);
}

void displayFrame(uint8_t frameIndex, uint16_t durationMs) {
  const uint8_t* frameData = frames[frameIndex];
  uint32_t start = millis();
  while (millis() - start < durationMs) {
    for (uint8_t z = 0; z < LAYERS; z++) {
      shiftOutLayer(z, frameData);
    }
  }
}

void setup() {
  pinMode(DATA_PIN,  OUTPUT);
  pinMode(CLOCK_PIN, OUTPUT);
  pinMode(LATCH_PIN, OUTPUT);
  for (uint8_t i = 0; i < LAYERS; i++) {
    pinMode(layerPins[i], OUTPUT);
    digitalWrite(layerPins[i], LOW);
  }
}

void loop() {
  for (uint8_t i = 0; i < FRAME_COUNT; i++) {
    displayFrame(i, delays[i]);
  }
}
`;
};

/* ══════════════════════════════════════════════════════════════════
   MAIN COMPONENT
   ══════════════════════════════════════════════════════════════════ */
export default function LedCube5x5Studio() {
  const [frames, setFrames] = useState<FrameData[]>([
    { cube: makeEmptyCube(), delayMs: 200 },
  ]);
  const [activeFrameIdx, setActiveFrameIdx] = useState(0);
  const [activeLayer, setActiveLayer] = useState(0); // which z layer is being edited
  const [isPlaying, setIsPlaying] = useState(false);
  const [playIdx, setPlayIdx] = useState(0);
  const [sceneName, setSceneName] = useState("My 5×5×5 Scene");
  const [sceneDesc, setSceneDesc] = useState("");
  const [tab, setTab] = useState<"edit" | "code" | "preview">("edit");
  const [paintMode, setPaintMode] = useState(false);
  const [generatedCode, setGeneratedCode] = useState("");
  const [showImport, setShowImport] = useState(false);
  const [history, setHistory] = useState<FrameData[][]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const activeFrame = frames[activeFrameIdx] ?? { cube: makeEmptyCube(), delayMs: 200 };
  const displayCube = isPlaying ? (frames[playIdx]?.cube ?? activeFrame.cube) : activeFrame.cube;

  /* playback */
  useEffect(() => {
    if (!isPlaying) { timerRef.current && clearTimeout(timerRef.current); return; }
    const delay = frames[playIdx]?.delayMs ?? 200;
    timerRef.current = setTimeout(() => setPlayIdx((p) => (p + 1) % frames.length), delay);
    return () => { timerRef.current && clearTimeout(timerRef.current); };
  }, [isPlaying, playIdx, frames]);

  /* history helpers */
  const pushHistory = (newFrames: FrameData[]) => {
    const trimmed = history.slice(0, histIdx + 1);
    const next = [...trimmed, newFrames].slice(-50);
    setHistory(next);
    setHistIdx(next.length - 1);
  };
  const undo = () => { if (histIdx > 0) { setHistIdx(histIdx - 1); setFrames(history[histIdx - 1]); } };
  const redo = () => { if (histIdx < history.length - 1) { setHistIdx(histIdx + 1); setFrames(history[histIdx + 1]); } };

  /* toggle a single LED */
  const toggleLed = (x: number, y: number, z: number, force?: 0 | 1) => {
    setFrames((prev) => {
      const next = prev.map((f, i) => {
        if (i !== activeFrameIdx) return f;
        const cube = cloneCube(f.cube);
        cube[z][y][x] = force !== undefined ? force : cube[z][y][x] ? 0 : 1;
        return { ...f, cube };
      });
      pushHistory(next);
      return next;
    });
  };

  /* apply quick patterns to current frame */
  const applyPattern = (pat: () => number[][][]) => {
    setFrames((prev) => {
      const next = prev.map((f, i) =>
        i !== activeFrameIdx ? f : { ...f, cube: pat() },
      );
      pushHistory(next);
      return next;
    });
  };

  const clearFrame = () => applyPattern(makeEmptyCube);

  /* frame management */
  const addFrame = () => {
    const next = [...frames, { cube: cloneCube(activeFrame.cube), delayMs: 200 }];
    pushHistory(next);
    setFrames(next);
    setActiveFrameIdx(next.length - 1);
  };

  const duplicateFrame = () => {
    const dupe = { cube: cloneCube(activeFrame.cube), delayMs: activeFrame.delayMs };
    const next = [...frames.slice(0, activeFrameIdx + 1), dupe, ...frames.slice(activeFrameIdx + 1)];
    pushHistory(next);
    setFrames(next);
    setActiveFrameIdx(activeFrameIdx + 1);
  };

  const deleteFrame = () => {
    if (frames.length === 1) { clearFrame(); return; }
    const next = frames.filter((_, i) => i !== activeFrameIdx);
    pushHistory(next);
    setFrames(next);
    setActiveFrameIdx(Math.min(activeFrameIdx, next.length - 1));
  };

  const updateDelay = (ms: number) => {
    setFrames((prev) =>
      prev.map((f, i) => (i === activeFrameIdx ? { ...f, delayMs: ms } : f)),
    );
  };

  /* load built-in animation */
  const loadAnimation = (gen: () => FrameData[], name: string) => {
    const newFrames = gen();
    pushHistory(newFrames);
    setFrames(newFrames);
    setActiveFrameIdx(0);
    setSceneName(name);
  };

  /* export JSON */
  const exportJSON = () => {
    const scene: SceneExport = { name: sceneName, description: sceneDesc, cubeSize: SIZE, frames, createdAt: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(scene, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = `${sceneName.replace(/\s+/g, "_")}_5x5.json`;
    document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
  };

  /* import JSON */
  const importJSON = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const scene = JSON.parse(e.target?.result as string) as SceneExport;
        if (scene.frames?.length) {
          setFrames(scene.frames);
          setActiveFrameIdx(0);
          setSceneName(scene.name ?? "Imported");
          setSceneDesc(scene.description ?? "");
          setShowImport(false);
        }
      } catch { alert("Invalid JSON file."); }
    };
    reader.readAsText(file);
  };

  /* generate Arduino code */
  const buildCode = () => {
    const code = generateArduinoCode(frames, sceneName);
    setGeneratedCode(code);
    setTab("code");
  };

  const downloadCode = () => {
    const blob = new Blob([generatedCode], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = `${sceneName.replace(/\s+/g, "_")}_5x5.ino`;
    document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
  };

  /* LED count stats */
  const ledCount = useMemo(() => {
    let on = 0;
    for (let z = 0; z < SIZE; z++)
      for (let y = 0; y < SIZE; y++)
        for (let x = 0; x < SIZE; x++)
          if (displayCube[z]?.[y]?.[x]) on++;
    return on;
  }, [displayCube]);

  /* ── render ─────────────────────────────────────────────────────── */
  return (
    <div className="flex flex-col gap-6">
      {/* ── toolbar ── */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 px-5 py-3">
        <div className="flex items-center gap-2">
          <input
            className="rounded-lg border border-slate-700 bg-slate-100 dark:bg-slate-800 px-3 py-1.5 text-sm text-slate-900 dark:text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            value={sceneName}
            onChange={(e) => setSceneName(e.target.value)}
            placeholder="Scene name"
          />
          <span className="text-xs text-slate-500">{ledCount}/125 LEDs on</span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Undo / Redo */}
          <button onClick={undo} disabled={histIdx <= 0} title="Undo"
            className="rounded-lg border border-slate-700 bg-slate-100 dark:bg-slate-800 px-2.5 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-700 disabled:opacity-30">↩</button>
          <button onClick={redo} disabled={histIdx >= history.length - 1} title="Redo"
            className="rounded-lg border border-slate-700 bg-slate-100 dark:bg-slate-800 px-2.5 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-700 disabled:opacity-30">↪</button>

          {/* Paint mode */}
          <button onClick={() => setPaintMode((p) => !p)}
            className={`rounded-lg border px-2.5 py-1.5 text-xs transition ${paintMode ? "border-blue-500 bg-blue-200/60 dark:bg-blue-500/20 text-blue-300" : "border-slate-700 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-700"}`}>
            🖌 Paint
          </button>

          {/* Play/Stop */}
          <button onClick={() => { setIsPlaying((p) => !p); setPlayIdx(0); }}
            className={`rounded-lg border px-3 py-1.5 text-xs transition ${isPlaying ? "border-red-500 bg-red-500/20 text-red-300" : "border-green-500 bg-green-500/20 text-green-300"}`}>
            {isPlaying ? "⏹ Stop" : "▶ Play"}
          </button>

          {/* Export */}
          <button onClick={exportJSON}
            className="rounded-lg border border-slate-700 bg-slate-100 dark:bg-slate-800 px-2.5 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-700">
            ⬇ JSON
          </button>
          <button onClick={buildCode}
            className="rounded-lg border border-blue-600 bg-blue-200/60 dark:bg-blue-600/20 px-2.5 py-1.5 text-xs text-blue-300 hover:bg-blue-600/30">
            {"</>"} Arduino
          </button>
          <button onClick={() => setShowImport(true)}
            className="rounded-lg border border-slate-700 bg-slate-100 dark:bg-slate-800 px-2.5 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-700">
            ⬆ Import
          </button>
        </div>
      </div>

      {/* ── tabs ── */}
      <div className="flex gap-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/50 p-1">
        {(["edit", "preview", "code"] as const).map((t) => (
          <button key={t} onClick={() => setTab(t)}
            className={`flex-1 rounded-lg py-2 text-sm font-medium transition ${tab === t ? "bg-blue-600 text-slate-900 dark:text-white" : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:text-white"}`}>
            {t === "edit" ? "Edit Frames" : t === "preview" ? "Layer Preview" : "Arduino Code"}
          </button>
        ))}
      </div>

      {/* ══════ EDIT TAB ══════ */}
      {tab === "edit" && (
        <div className="grid gap-5 lg:grid-cols-[320px_1fr]">
          {/* Left: layer selector + grid */}
          <div className="flex flex-col gap-4">
            {/* Layer tabs */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-4">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">Layer (Z-axis)</p>
              <div className="flex gap-2">
                {Array.from({ length: SIZE }, (_, i) => (
                  <button key={i} onClick={() => setActiveLayer(i)}
                    className={`flex-1 rounded-lg py-2 text-sm font-bold transition ${activeLayer === i ? "bg-blue-600 text-slate-900 dark:text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-700"}`}>
                    {i + 1}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-center text-xs text-slate-500">
                Layer {activeLayer + 1} — {activeLayer === 0 ? "Bottom" : activeLayer === SIZE - 1 ? "Top" : `Level ${activeLayer + 1}`}
              </p>
            </div>

            {/* 5×5 editing grid */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-4">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                  Layer {activeLayer + 1} Grid
                </p>
                <span className="text-xs text-slate-500">
                  {(activeFrame.cube[activeLayer] ?? []).flat().filter(Boolean).length} / 25
                </span>
              </div>
              <div
                className="grid gap-1.5"
                style={{ gridTemplateColumns: `repeat(${SIZE}, minmax(0, 1fr))` }}
              >
                {Array.from({ length: SIZE }, (_, y) =>
                  Array.from({ length: SIZE }, (_, x) => {
                    const on = Boolean(activeFrame.cube[activeLayer]?.[y]?.[x]);
                    return (
                      <button
                        key={`${y}-${x}`}
                        onMouseDown={() => toggleLed(x, y, activeLayer)}
                        onMouseEnter={() => paintMode && toggleLed(x, y, activeLayer, on ? 0 : 1)}
                        className={`aspect-square w-full rounded-lg border transition-all duration-75 ${
                          on
                            ? "border-blue-400 bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.8)]"
                            : "border-slate-700 bg-slate-100 dark:bg-slate-800 hover:border-slate-500 hover:bg-slate-700"
                        }`}
                      />
                    );
                  }),
                )}
              </div>
            </div>

            {/* Quick patterns */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-4">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">Quick Patterns (this frame)</p>
              <div className="grid grid-cols-3 gap-2">
                {([
                  ["All On", patternAll],
                  ["Shell", patternShell],
                  ["Edges", patternEdges],
                  ["Corners", patternCorners],
                  ["Diamond", patternDiamond],
                  ["Pillar", patternPillar],
                  ["Cross", patternCross],
                  ["Clear", makeEmptyCube],
                ] as [string, () => number[][][]][]).map(([label, fn]) => (
                  <button key={label} onClick={() => applyPattern(fn)}
                    className="rounded-lg border border-slate-700 bg-slate-100 dark:bg-slate-800 px-2 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-700 hover:text-slate-900 dark:text-white transition">
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Built-in animations */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-4">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">Load Animation</p>
              <div className="grid grid-cols-2 gap-2">
                {([
                  ["Layer Scan", generateScanFrames, "Layer Scan"],
                  ["Rain", generateRainFrames, "Digital Rain"],
                  ["Spiral", generateSpiralFrames, "Spiral Sweep"],
                  ["Wave", generateWaveFrames, "Sine Wave"],
                ] as [string, () => FrameData[], string][]).map(([label, gen, name]) => (
                  <button key={label} onClick={() => loadAnimation(gen, name)}
                    className="rounded-lg border border-purple-700/50 bg-purple-900/20 px-3 py-1.5 text-xs text-purple-300 hover:bg-purple-900/40 transition">
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Frame delay */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-4">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">Frame Delay</p>
              <div className="flex items-center gap-3">
                <input type="range" min={40} max={2000} step={20} value={activeFrame.delayMs}
                  onChange={(e) => updateDelay(Number(e.target.value))}
                  className="flex-1 accent-blue-500" />
                <span className="text-sm text-slate-900 dark:text-white w-14 text-right">{activeFrame.delayMs}ms</span>
              </div>
            </div>
          </div>

          {/* Right: frame strip + all-layers view */}
          <div className="flex flex-col gap-4">
            {/* Frame strip */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-4">
              <div className="mb-3 flex items-center justify-between">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                  Frames — {frames.length} total
                </p>
                <div className="flex gap-2">
                  <button onClick={addFrame}
                    className="rounded-lg border border-green-600/50 bg-green-900/20 px-3 py-1 text-xs text-green-300 hover:bg-green-900/40">
                    + Add
                  </button>
                  <button onClick={duplicateFrame}
                    className="rounded-lg border border-slate-700 bg-slate-100 dark:bg-slate-800 px-3 py-1 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-700">
                    ⎘ Dupe
                  </button>
                  <button onClick={deleteFrame}
                    className="rounded-lg border border-red-700/50 bg-red-900/20 px-3 py-1 text-xs text-red-300 hover:bg-red-900/40">
                    ✕ Del
                  </button>
                </div>
              </div>
              <div className="flex gap-2 overflow-x-auto pb-2">
                {frames.map((f, fi) => {
                  const onCount = f.cube.flat(2).filter(Boolean).length;
                  return (
                    <button key={fi} onClick={() => { setActiveFrameIdx(fi); setIsPlaying(false); }}
                      className={`flex shrink-0 flex-col items-center gap-1 rounded-xl border p-2 transition ${
                        fi === activeFrameIdx
                          ? "border-blue-500 bg-blue-500/15"
                          : "border-slate-700 bg-slate-100 dark:bg-slate-800 hover:border-slate-600"
                      }`}>
                      {/* Mini 5×5 thumbnail — show active layer */}
                      <div className="grid gap-0.5" style={{ gridTemplateColumns: `repeat(5, 6px)` }}>
                        {Array.from({ length: SIZE }, (_, y) =>
                          Array.from({ length: SIZE }, (_, x) => (
                            <div key={`${y}-${x}`}
                              className={`h-1.5 w-1.5 rounded-sm ${f.cube[activeLayer]?.[y]?.[x] ? "bg-blue-400" : "bg-slate-700"}`}
                            />
                          )),
                        )}
                      </div>
                      <span className="text-[10px] text-slate-600 dark:text-slate-400">F{fi + 1}</span>
                      <span className="text-[9px] text-slate-600">{onCount}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* All-layers view */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-5">
              <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                All Layers — Frame {activeFrameIdx + 1} {isPlaying ? `(Playing: F${playIdx + 1})` : ""}
              </p>
              <div className="grid grid-cols-5 gap-3">
                {Array.from({ length: SIZE }, (_, z) => {
                  const layer = displayCube[z] ?? [];
                  const count = layer.flat().filter(Boolean).length;
                  return (
                    <div key={z}
                      onClick={() => setActiveLayer(z)}
                      className={`cursor-pointer rounded-xl border p-2 transition ${activeLayer === z && !isPlaying ? "border-blue-500 bg-blue-200/30 dark:bg-blue-500/10" : "border-slate-700 bg-slate-100 dark:bg-slate-800/60 hover:border-slate-600"}`}>
                      <p className="mb-1.5 text-center text-[10px] text-slate-600 dark:text-slate-400">L{z + 1}</p>
                      <div className="grid gap-0.5 justify-center" style={{ gridTemplateColumns: `repeat(5, 8px)` }}>
                        {Array.from({ length: SIZE }, (_, y) =>
                          Array.from({ length: SIZE }, (_, x) => (
                            <div key={`${y}-${x}`}
                              className={`h-2 w-2 rounded-sm ${displayCube[z]?.[y]?.[x] ? "bg-blue-400 shadow-[0_0_4px_rgba(96,165,250,0.8)]" : "bg-slate-700"}`}
                            />
                          )),
                        )}
                      </div>
                      <p className="mt-1.5 text-center text-[9px] text-slate-500">{count}/25</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Wiring reference */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-5">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">Wiring Reference</p>
              <div className="grid grid-cols-2 gap-3 text-xs text-slate-600 dark:text-slate-400">
                <div>
                  <p className="font-semibold text-slate-700 dark:text-slate-300 mb-1">Shift Registers (74HC595)</p>
                  <p>DATA → Arduino pin 11</p>
                  <p>CLOCK → Arduino pin 12</p>
                  <p>LATCH → Arduino pin 13</p>
                  <p>3 ICs per layer × 5 layers = 15 ICs</p>
                </div>
                <div>
                  <p className="font-semibold text-slate-700 dark:text-slate-300 mb-1">Layer Enable Pins</p>
                  <p>Layer 1 (bottom) → pin 2</p>
                  <p>Layer 2 → pin 3</p>
                  <p>Layer 3 → pin 4</p>
                  <p>Layer 4 → pin 5</p>
                  <p>Layer 5 (top) → pin 6</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ══════ PREVIEW TAB ══════ */}
      {tab === "preview" && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/60 p-6">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm font-semibold text-slate-900 dark:text-white">Layer-by-layer Preview</p>
            <button onClick={() => { setIsPlaying((p) => !p); setPlayIdx(0); }}
              className={`rounded-lg border px-3 py-1.5 text-xs ${isPlaying ? "border-red-500 bg-red-500/20 text-red-300" : "border-green-500 bg-green-500/20 text-green-300"}`}>
              {isPlaying ? "⏹ Stop" : "▶ Animate"}
            </button>
          </div>
          <div className="grid grid-cols-5 gap-4">
            {Array.from({ length: SIZE }, (_, z) => (
              <div key={z} className="flex flex-col items-center gap-2">
                <span className="text-xs text-slate-600 dark:text-slate-400 font-semibold">Layer {z + 1}</span>
                <div className="rounded-xl border border-slate-700 bg-slate-100 dark:bg-slate-800 p-3">
                  <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(5, 14px)` }}>
                    {Array.from({ length: SIZE }, (_, y) =>
                      Array.from({ length: SIZE }, (_, x) => (
                        <div key={`${y}-${x}`}
                          className={`h-3.5 w-3.5 rounded ${displayCube[z]?.[y]?.[x]
                            ? "bg-blue-400 shadow-[0_0_6px_rgba(96,165,250,0.9)]"
                            : "bg-slate-700"}`}
                        />
                      )),
                    )}
                  </div>
                </div>
                <span className="text-[10px] text-slate-500">
                  {(displayCube[z] ?? []).flat().filter(Boolean).length}/25
                </span>
              </div>
            ))}
          </div>
          {isPlaying && (
            <p className="mt-4 text-center text-xs text-blue-400">
              Frame {playIdx + 1} / {frames.length} — {frames[playIdx]?.delayMs}ms
            </p>
          )}
        </div>
      )}

      {/* ══════ CODE TAB ══════ */}
      {tab === "code" && (
        <div className="flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Arduino Mega sketch — {frames.length} frames, {frames.length * 20} bytes of pattern data
            </p>
            <div className="flex gap-2">
              <button onClick={buildCode}
                className="rounded-lg border border-blue-600 bg-blue-200/60 dark:bg-blue-600/20 px-3 py-1.5 text-xs text-blue-300 hover:bg-blue-600/30">
                Regenerate
              </button>
              {generatedCode && (
                <button onClick={downloadCode}
                  className="rounded-lg border border-green-600 bg-green-600/20 px-3 py-1.5 text-xs text-green-300 hover:bg-green-600/30">
                  ⬇ Download .ino
                </button>
              )}
            </div>
          </div>
          {generatedCode ? (
            <pre className="overflow-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-5 text-xs text-slate-700 dark:text-slate-300 leading-relaxed" style={{ maxHeight: "65vh" }}>
              {generatedCode}
            </pre>
          ) : (
            <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-slate-700 p-16 text-slate-500">
              <p>Click &ldquo;{"</>"}  Arduino&rdquo; in the toolbar or</p>
              <button onClick={buildCode}
                className="rounded-lg border border-blue-600 bg-blue-200/60 dark:bg-blue-600/20 px-4 py-2 text-sm text-blue-300 hover:bg-blue-600/30">
                Generate Arduino Code
              </button>
            </div>
          )}
        </div>
      )}

      {/* ══════ IMPORT MODAL ══════ */}
      {showImport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-2xl border border-slate-700 bg-white dark:bg-slate-900 p-6">
            <h3 className="mb-2 text-lg font-semibold text-slate-900 dark:text-white">Import Scene</h3>
            <p className="mb-4 text-sm text-slate-600 dark:text-slate-400">Load a previously exported 5×5×5 JSON scene file.</p>
            <input type="file" accept=".json" ref={fileInputRef}
              onChange={(e) => e.target.files?.[0] && importJSON(e.target.files[0])}
              className="block w-full rounded-lg border border-slate-700 bg-slate-100 dark:bg-slate-800 px-3 py-2 text-sm text-slate-700 dark:text-slate-300 file:mr-3 file:rounded file:border-0 file:bg-blue-600 file:px-3 file:py-1 file:text-xs file:text-slate-900 dark:text-white" />
            <div className="mt-4 flex justify-end gap-2">
              <button onClick={() => setShowImport(false)}
                className="rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:bg-slate-800">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
