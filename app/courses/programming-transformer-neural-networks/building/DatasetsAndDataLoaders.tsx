import React, { useMemo, useState } from "react";

interface SampleItem {
  id: number;
  label: string;
  rawText: string;
  length: number;
}

type TransformType = "none" | "lowercase" | "tokenize" | "pad_to_12";
type GdMode = "sgd" | "minibatch" | "batch";

const RAW_SAMPLES: SampleItem[] = [
  { id: 0, label: "Sample 0", rawText: "First Citizen", length: 13 },
  { id: 1, label: "Sample 1", rawText: "Speak, speak.", length: 13 },
  { id: 2, label: "Sample 2", rawText: "Hello world!", length: 12 },
  { id: 3, label: "Sample 3", rawText: "PyTorch Data", length: 12 },
  { id: 4, label: "Sample 4", rawText: "Mini-Batches", length: 12 },
  { id: 5, label: "Sample 5", rawText: "Transformers", length: 12 },
  { id: 6, label: "Sample 6", rawText: "Tensor Flow?", length: 12 },
  { id: 7, label: "Sample 7", rawText: "Epoch One...", length: 12 },
  { id: 8, label: "Sample 8", rawText: "Gradient Step", length: 13 },
  { id: 9, label: "Sample 9", rawText: "Shuffle True", length: 12 },
];

const TRANSFORM_LABELS: Record<TransformType, { name: string; code: string }> = {
  none: {
    name: "None (Identity)",
    code: "lambda x: x",
  },
  lowercase: {
    name: "Lowercase",
    code: "lambda x: x.lower()",
  },
  tokenize: {
    name: "Char IDs (ASCII % 64)",
    code: "lambda x: torch.tensor([ord(c) % 64 for c in x])",
  },
  pad_to_12: {
    name: "Truncate / Pad (len 10)",
    code: "lambda x: x[:10].ljust(10, '_')",
  },
};

function applyTransform(text: string, transform: TransformType): string {
  switch (transform) {
    case "lowercase":
      return text.toLowerCase();
    case "tokenize":
      return `[${Array.from(text.slice(0, 6))
        .map((c) => c.charCodeAt(0) % 64)
        .join(", ")}, ...]`;
    case "pad_to_12":
      return text.slice(0, 10).padEnd(10, "_");
    case "none":
    default:
      return text;
  }
}

// Deterministic pseudo-shuffle so users can re-shuffle on click
function deterministicShuffle<T>(arr: T[], seed: number): T[] {
  const copy = [...arr];
  let s = seed + 1;
  for (let i = copy.length - 1; i > 0; i--) {
    s = (s * 16807) % 2147483647;
    const j = s % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const GD_MODES: Record<
  GdMode,
  {
    title: string;
    batchDesc: string;
    color: string;
    stroke: string;
    badgeBg: string;
    summary: string;
    points: number[];
  }
> = {
  sgd: {
    title: "Stochastic GD",
    batchDesc: "batch_size = 1",
    color: "text-rose-600",
    stroke: "#f43f5e",
    badgeBg: "bg-rose-50 border-rose-200 text-rose-700",
    summary:
      "Updates weights after every single sample. Poor GPU utilization and heavily fluctuating loss.",
    points: [92, 68, 84, 55, 76, 44, 62, 38, 52, 30, 46, 26, 35, 24],
  },
  minibatch: {
    title: "Mini-Batch GD",
    batchDesc: "1 < batch_size < N",
    color: "text-emerald-600",
    stroke: "#10b981",
    badgeBg: "bg-emerald-50 border-emerald-200 text-emerald-700",
    summary:
      "Balanced sweet spot: parallelizes well on GPUs while keeping loss updates smooth and memory manageable.",
    points: [92, 78, 66, 56, 48, 40, 35, 30, 26, 23, 20, 18, 17, 16],
  },
  batch: {
    title: "Batch GD",
    batchDesc: "batch_size = N (Full Dataset)",
    color: "text-amber-600",
    stroke: "#f59e0b",
    badgeBg: "bg-amber-50 border-amber-200 text-amber-700",
    summary:
      "Smooth gradient direction, but impractical for large datasets due to massive memory and compute cost per step.",
    points: [92, 86, 80, 74, 68, 63, 58, 53, 49, 45, 41, 38, 35, 32],
  },
};

export const DatasetsAndDataLoaders: React.FC = () => {
  // Dataset state
  const [transform, setTransform] = useState<TransformType>("lowercase");
  const [selectedIndex, setSelectedIndex] = useState<number>(0);

  // DataLoader state
  const [batchSize, setBatchSize] = useState<number>(3);
  const [shuffle, setShuffle] = useState<boolean>(true);
  const [dropLast, setDropLast] = useState<boolean>(false);
  const [shuffleSeed, setShuffleSeed] = useState<number>(1);
  const [activeBatchIdx, setActiveBatchIdx] = useState<number>(0);

  // GD Comparison state
  const [selectedGdMode, setSelectedGdMode] = useState<GdMode>("minibatch");

  // Ordered samples for current epoch
  const orderedSamples = useMemo(() => {
    if (!shuffle) return RAW_SAMPLES;
    return deterministicShuffle(RAW_SAMPLES, shuffleSeed);
  }, [shuffle, shuffleSeed]);

  // Mini-batches produced by DataLoader
  const batches = useMemo(() => {
    const result: SampleItem[][] = [];
    for (let i = 0; i < orderedSamples.length; i += batchSize) {
      const slice = orderedSamples.slice(i, i + batchSize);
      if (dropLast && slice.length < batchSize) break;
      result.push(slice);
    }
    return result;
  }, [orderedSamples, batchSize, dropLast]);

  const safeBatchIdx = Math.min(activeBatchIdx, Math.max(0, batches.length - 1));
  const currentBatch = batches[safeBatchIdx] ?? [];

  const inspectedSample = RAW_SAMPLES[selectedIndex];
  const transformedValue = applyTransform(inspectedSample.rawText, transform);

  // Helper to build SVG polyline points
  const buildPolyline = (values: number[]) => {
    const width = 320;
    const height = 100;
    const padX = 12;
    const padY = 10;
    return values
      .map((val, idx) => {
        const x = padX + (idx / (values.length - 1)) * (width - padX * 2);
        const y = padY + ((100 - val) / 100) * (height - padY * 2);
        return `${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(" ");
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
          Course 5 · Lesson 2 · Datasets and Data Loaders
        </p>
        <h2 className="text-2xl font-bold text-slate-900">
          PyTorch Dataset &amp; DataLoader Playground
        </h2>
        <p className="text-sm text-slate-600">
          Explore how <code className="px-1.5 py-0.5 bg-slate-100 rounded text-indigo-700 font-mono text-xs">Dataset</code> loads and transforms individual samples on demand, and how{" "}
          <code className="px-1.5 py-0.5 bg-slate-100 rounded text-indigo-700 font-mono text-xs">DataLoader</code> groups them into mini-batches for stable, efficient training.
        </p>
      </div>

      {/* Section 1: Custom Dataset Inspector */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-slate-800">
              1. Custom <span className="font-mono text-indigo-600">Dataset</span> Class
            </h3>
            <p className="text-xs text-slate-500">
              Implements <code className="font-mono">__init__</code>,{" "}
              <code className="font-mono">__len__</code>, and{" "}
              <code className="font-mono">__getitem__(idx)</code> with lazy transforms.
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-full text-xs font-mono font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200">
            len(dataset) == {RAW_SAMPLES.length}
          </span>
        </div>

        {/* Transform selector */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold text-slate-700">
            Select <code className="font-mono text-indigo-600">transform</code> function:
          </label>
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(TRANSFORM_LABELS) as TransformType[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setTransform(key)}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-medium transition ${
                  transform === key
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "bg-white text-slate-700 border border-slate-200 hover:border-indigo-300"
                }`}
              >
                {TRANSFORM_LABELS[key].name}
              </button>
            ))}
          </div>
        </div>

        {/* Index selector + __getitem__ output */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="bg-white border border-slate-200 rounded-lg p-3 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-700">
                Call <code className="font-mono text-sky-700">dataset[{selectedIndex}]</code>
              </span>
              <span className="text-[11px] text-slate-400 font-mono">
                0 ≤ idx &lt; {RAW_SAMPLES.length}
              </span>
            </div>
            <div className="flex flex-wrap gap-1">
              {RAW_SAMPLES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedIndex(item.id)}
                  className={`w-8 h-8 rounded-md text-xs font-mono font-bold transition ${
                    selectedIndex === item.id
                      ? "bg-sky-600 text-white shadow-sm"
                      : "bg-slate-100 text-slate-700 hover:bg-sky-100"
                  }`}
                >
                  {item.id}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-3 space-y-2 text-xs font-mono">
            <div className="text-slate-500">
              Raw sample:{" "}
              <span className="text-slate-900 font-semibold">
                &quot;{inspectedSample.rawText}&quot;
              </span>
            </div>
            <div className="text-slate-400">↓ apply self.transform(sample)</div>
            <div className="p-2 rounded bg-emerald-50 border border-emerald-200 text-emerald-900 font-semibold break-all">
              {transform === "tokenize"
                ? `tensor(${transformedValue})`
                : `"${transformedValue}"`}
            </div>
          </div>
        </div>
      </div>

      {/* Section 2: DataLoader Mini-Batch Visualizer */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-slate-800">
              2. <span className="font-mono text-indigo-600">DataLoader</span> Mini-Batch Iterator
            </h3>
            <p className="text-xs text-slate-500">
              Groups dataset indices into batches and optionally shuffles each epoch.
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-full text-xs font-mono font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
            {batches.length} {batches.length === 1 ? "batch" : "batches"} / epoch
          </span>
        </div>

        {/* Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="bg-white border border-slate-200 rounded-lg p-3 space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700 font-mono">batch_size</span>
              <span className="font-mono font-bold text-indigo-700">{batchSize}</span>
            </div>
            <input
              type="range"
              min={1}
              max={RAW_SAMPLES.length}
              value={batchSize}
              onChange={(e) => {
                setBatchSize(Number(e.target.value));
                setActiveBatchIdx(0);
              }}
              className="w-full accent-indigo-600"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-mono">
              <span>1 (SGD)</span>
              <span>Mini-Batch</span>
              <span>{RAW_SAMPLES.length} (Full)</span>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-3 flex flex-col justify-between gap-2">
            <label className="flex items-center justify-between text-xs cursor-pointer">
              <span className="font-semibold text-slate-700 font-mono">shuffle</span>
              <input
                type="checkbox"
                checked={shuffle}
                onChange={(e) => {
                  setShuffle(e.target.checked);
                  setActiveBatchIdx(0);
                }}
                className="w-4 h-4 accent-indigo-600"
              />
            </label>
            <button
              type="button"
              disabled={!shuffle}
              onClick={() => {
                setShuffleSeed((s) => s + 1);
                setActiveBatchIdx(0);
              }}
              className="w-full py-1 px-2 rounded-md text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200 hover:bg-indigo-100 disabled:opacity-40 transition"
            >
              Re-shuffle Epoch
            </button>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-3 flex flex-col justify-between gap-2">
            <label className="flex items-center justify-between text-xs cursor-pointer">
              <span className="font-semibold text-slate-700 font-mono">drop_last</span>
              <input
                type="checkbox"
                checked={dropLast}
                onChange={(e) => {
                  setDropLast(e.target.checked);
                  setActiveBatchIdx(0);
                }}
                className="w-4 h-4 accent-indigo-600"
              />
            </label>
            <p className="text-[11px] text-slate-500">
              {RAW_SAMPLES.length % batchSize === 0
                ? "Dataset divides evenly."
                : dropLast
                ? `Dropping last ${RAW_SAMPLES.length % batchSize} sample(s).`
                : `Last batch has ${RAW_SAMPLES.length % batchSize} sample(s).`}
            </p>
          </div>
        </div>

        {/* Visual Batch Cards */}
        <div className="flex flex-wrap gap-2">
          {batches.map((batch, idx) => {
            const isActive = idx === safeBatchIdx;
            const isPartial = batch.length < batchSize;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveBatchIdx(idx)}
                className={`p-2.5 rounded-lg border text-left transition ${
                  isActive
                    ? "bg-indigo-50 border-indigo-400 ring-2 ring-indigo-200"
                    : "bg-white border-slate-200 hover:border-indigo-300"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-[11px] font-bold text-slate-700 font-mono">
                    Batch {idx}
                  </span>
                  {isPartial && (
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 font-semibold">
                      partial
                    </span>
                  )}
                </div>
                <div className="flex flex-wrap gap-1">
                  {batch.map((item) => (
                    <span
                      key={item.id}
                      className="px-1.5 py-0.5 rounded text-[11px] font-mono bg-sky-100 text-sky-900 font-semibold"
                    >
                      #{item.id}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        {/* Step Controls */}
        <div className="flex items-center justify-between pt-1">
          <button
            type="button"
            onClick={() => setActiveBatchIdx((i) => Math.max(0, i - 1))}
            disabled={safeBatchIdx === 0}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 disabled:opacity-40"
          >
            ← Prev Batch
          </button>
          <span className="text-xs font-mono text-slate-600">
            Step {safeBatchIdx + 1} of {batches.length}
          </span>
          <button
            type="button"
            onClick={() =>
              setActiveBatchIdx((i) => Math.min(batches.length - 1, i + 1))
            }
            disabled={safeBatchIdx >= batches.length - 1}
            className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-40"
          >
            Next Batch →
          </button>
        </div>
      </div>

      {/* Section 3: Dark PyTorch Console */}
      <div className="bg-slate-900 text-slate-100 rounded-xl p-4 font-mono text-xs space-y-2 overflow-x-auto">
        <div className="flex items-center justify-between border-b border-slate-700 pb-2">
          <span className="text-slate-400 uppercase tracking-wider text-[10px] font-bold">
            Live PyTorch Pipeline
          </span>
          <span className="text-emerald-400 text-[11px]">
            batch[{safeBatchIdx}] · size={currentBatch.length}
          </span>
        </div>

        <div className="space-y-1 leading-relaxed">
          <div className="text-slate-300">
            <span className="text-indigo-400">dataset</span> = CustomDataset(samples, transform=
            <span className="text-amber-300">{TRANSFORM_LABELS[transform].code}</span>)
          </div>
          <div className="text-slate-300">
            <span className="text-indigo-400">loader</span> = DataLoader(dataset, batch_size=
            <span className="text-sky-300">{batchSize}</span>, shuffle=
            <span className="text-sky-300">{shuffle ? "True" : "False"}</span>, drop_last=
            <span className="text-sky-300">{dropLast ? "True" : "False"}</span>)
          </div>
          <div className="pt-1 text-slate-400">
            # Yielded Batch {safeBatchIdx}:
          </div>
          <div className="text-emerald-300">
            [
            {currentBatch
              .map((s) => JSON.stringify(applyTransform(s.rawText, transform)))
              .join(", ")}
            ]
          </div>
        </div>
      </div>

      {/* Section 4: SGD vs Mini-Batch vs Batch GD */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-slate-800">
              3. Why Mini-Batches? (Training Loss Behavior)
            </h3>
            <p className="text-xs text-slate-500">
              Compare loss stability and compute trade-offs across batching strategies.
            </p>
          </div>
          <div className="flex gap-1.5">
            {(Object.keys(GD_MODES) as GdMode[]).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setSelectedGdMode(mode)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition ${
                  selectedGdMode === mode
                    ? "bg-slate-900 text-white"
                    : "bg-white text-slate-700 border border-slate-200 hover:border-slate-400"
                }`}
              >
                {GD_MODES[mode].title}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          {/* Inline SVG Loss Chart */}
          <div className="bg-slate-900 rounded-xl p-3">
            <svg viewBox="0 0 320 115" className="w-full h-36">
              {/* Grid lines */}
              {[20, 50, 80].map((y) => (
                <line
                  key={y}
                  x1="12"
                  y1={y}
                  x2="308"
                  y2={y}
                  stroke="#334155"
                  strokeDasharray="3 3"
                  strokeWidth="1"
                />
              ))}
              {/* All three curves (highlight selected) */}
              {(Object.keys(GD_MODES) as GdMode[]).map((mode) => {
                const isSelected = mode === selectedGdMode;
                return (
                  <polyline
                    key={mode}
                    fill="none"
                    stroke={GD_MODES[mode].stroke}
                    strokeWidth={isSelected ? 3 : 1.5}
                    strokeOpacity={isSelected ? 1 : 0.25}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={buildPolyline(GD_MODES[mode].points)}
                  />
                );
              })}
              <text x="12" y="110" fill="#94a3b8" fontSize="9" fontFamily="monospace">
                Training Steps →
              </text>
              <text x="260" y="110" fill="#94a3b8" fontSize="9" fontFamily="monospace">
                Loss ↓
              </text>
            </svg>
          </div>

          {/* Active Mode Explanation */}
          <div className="space-y-2">
            <div
              className={`inline-flex items-center gap-2 px-2.5 py-1 rounded-lg border text-xs font-mono font-bold ${GD_MODES[selectedGdMode].badgeBg}`}
            >
              <span>{GD_MODES[selectedGdMode].title}</span>
              <span>·</span>
              <span>{GD_MODES[selectedGdMode].batchDesc}</span>
            </div>
            <p className="text-sm text-slate-700 leading-relaxed">
              {GD_MODES[selectedGdMode].summary}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DatasetsAndDataLoaders;