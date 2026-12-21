import React, { useMemo, useState } from "react";

type ModelMode = "train" | "eval";

const INPUT_ACTIVATIONS = [0.8, 1.2, 0.5, 1.5, 0.9, 1.1];
const OUTPUT_NEURONS = 4;

// Deterministic pseudo-random generator per training step
function generateMask(length: number, p: number, step: number): boolean[] {
  let s = (step + 1) * 7919 + 104729;
  return Array.from({ length }, () => {
    s = (s * 16807) % 2147483647;
    const rand = (s % 10000) / 10000;
    return rand >= p; // true = kept, false = dropped
  });
}

export const DropoutLayerPlayground: React.FC = () => {
  const [mode, setMode] = useState<ModelMode>("train");
  const [dropoutRate, setDropoutRate] = useState<number>(0.3);
  const [step, setStep] = useState<number>(1);

  const { keptMask, scale, outputs, droppedCount } = useMemo(() => {
    if (mode === "eval" || dropoutRate === 0) {
      return {
        keptMask: INPUT_ACTIVATIONS.map(() => true),
        scale: 1,
        outputs: [...INPUT_ACTIVATIONS],
        droppedCount: 0,
      };
    }

    const mask = generateMask(INPUT_ACTIVATIONS.length, dropoutRate, step);
    const invScale = 1 / (1 - dropoutRate);
    const out = INPUT_ACTIVATIONS.map((val, idx) =>
      mask[idx] ? Number((val * invScale).toFixed(2)) : 0
    );
    const dropped = mask.filter((keep) => !keep).length;

    return {
      keptMask: mask,
      scale: invScale,
      outputs: out,
      droppedCount: dropped,
    };
  }, [mode, dropoutRate, step]);

  // SVG coordinates for 6 input neurons -> 4 next-layer neurons
  const inputY = INPUT_ACTIVATIONS.map((_, i) => 28 + i * 38);
  const outputY = Array.from({ length: OUTPUT_NEURONS }, (_, i) => 56 + i * 44);

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
          Course 5 · Lesson 2 · Dropout Layer
        </p>
        <h2 className="text-2xl font-bold text-slate-900">
          PyTorch Dropout Layer Playground
        </h2>
        <p className="text-sm text-slate-600">
          Explore how{" "}
          <code className="px-1.5 py-0.5 bg-slate-100 rounded text-indigo-700 font-mono text-xs">
            nn.Dropout(p)
          </code>{" "}
          randomly zeroes out neurons during{" "}
          <span className="font-semibold text-slate-800">training</span> to
          prevent overfitting, while keeping all neurons active during{" "}
          <span className="font-semibold text-slate-800">inference</span>.
        </p>
      </div>

      {/* Section 1: Controls */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {/* Train vs Eval Mode */}
          <div className="bg-white border border-slate-200 rounded-lg p-3 space-y-2">
            <span className="text-xs font-bold text-slate-700 block">
              1. Model Mode
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => setMode("train")}
                className={`px-2.5 py-1.5 rounded-md text-xs font-mono font-bold transition ${
                  mode === "train"
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                model.train()
              </button>
              <button
                type="button"
                onClick={() => setMode("eval")}
                className={`px-2.5 py-1.5 rounded-md text-xs font-mono font-bold transition ${
                  mode === "eval"
                    ? "bg-emerald-600 text-white shadow-sm"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                model.eval()
              </button>
            </div>
            <p className="text-[11px] text-slate-500">
              {mode === "train"
                ? "Dropout ACTIVE — randomly disables neurons."
                : "Dropout DISABLED — uses 100% of features."}
            </p>
          </div>

          {/* Dropout Probability Slider */}
          <div className="bg-white border border-slate-200 rounded-lg p-3 space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-700 font-mono">
                p (dropout rate)
              </span>
              <span className="font-mono font-bold text-indigo-700">
                {Math.round(dropoutRate * 100)}% ({dropoutRate.toFixed(1)})
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={0.8}
              step={0.1}
              value={dropoutRate}
              onChange={(e) => setDropoutRate(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-mono">
              <span>0.0 (none)</span>
              <span>0.3</span>
              <span>0.8 (heavy)</span>
            </div>
          </div>

          {/* Re-sample Training Iteration */}
          <div className="bg-white border border-slate-200 rounded-lg p-3 flex flex-col justify-between gap-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-slate-700">
                3. Training Iteration
              </span>
              <span className="font-mono text-slate-500">Step #{step}</span>
            </div>
            <button
              type="button"
              disabled={mode === "eval"}
              onClick={() => setStep((s) => s + 1)}
              className="w-full py-2 px-3 rounded-lg text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-40 transition"
            >
              Next Training Step →
            </button>
          </div>
        </div>
      </div>

      {/* Section 2: Feedforward Network Visual (Inline SVG) */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-slate-800">
              Feedforward Connections with Dropout
            </h3>
            <p className="text-xs text-slate-500">
              Disabled neurons send <code className="font-mono">0.00</code>{" "}
              forward, forcing the next layer to rely on multiple features.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono">
            <span className="px-2 py-0.5 rounded-full bg-sky-50 text-sky-800 border border-sky-200 font-semibold">
              Active: {INPUT_ACTIVATIONS.length - droppedCount}/
              {INPUT_ACTIVATIONS.length}
            </span>
            <span
              className={`px-2 py-0.5 rounded-full border font-semibold ${
                droppedCount > 0
                  ? "bg-rose-50 text-rose-700 border-rose-200"
                  : "bg-emerald-50 text-emerald-700 border-emerald-200"
              }`}
            >
              Dropped: {droppedCount}
            </span>
          </div>
        </div>

        <div className="bg-white border border-slate-200 rounded-xl p-3 overflow-x-auto">
          <svg viewBox="0 0 560 250" className="w-full h-56 min-w-[420px]">
            {/* Layer Labels */}
            <text
              x="120"
              y="14"
              textAnchor="middle"
              fill="#475569"
              fontSize="11"
              fontWeight="bold"
              fontFamily="monospace"
            >
              Previous Layer (with Dropout)
            </text>
            <text
              x="440"
              y="14"
              textAnchor="middle"
              fill="#475569"
              fontSize="11"
              fontWeight="bold"
              fontFamily="monospace"
            >
              Next Layer Neurons
            </text>

            {/* Connections */}
            {inputY.map((y1, i) =>
              outputY.map((y2, j) => {
                const isActive = keptMask[i];
                return (
                  <line
                    key={`${i}-${j}`}
                    x1="142"
                    y1={y1}
                    x2="418"
                    y2={y2}
                    stroke={isActive ? "#6366f1" : "#cbd5e1"}
                    strokeWidth={isActive ? 1.8 : 1}
                    strokeOpacity={isActive ? 0.65 : 0.45}
                    strokeDasharray={isActive ? undefined : "4 4"}
                  />
                );
              })
            )}

            {/* Input Neurons */}
            {inputY.map((y, i) => {
              const isActive = keptMask[i];
              return (
                <g key={`in-${i}`}>
                  <text
                    x="55"
                    y={y + 4}
                    textAnchor="end"
                    fill="#64748b"
                    fontSize="10"
                    fontFamily="monospace"
                  >
                    x[{i}]={INPUT_ACTIVATIONS[i].toFixed(1)}
                  </text>
                  <circle
                    cx="120"
                    cy={y}
                    r="16"
                    fill={isActive ? "#e0f2fe" : "#fff1f2"}
                    stroke={isActive ? "#0284c7" : "#f43f5e"}
                    strokeWidth="2"
                  />
                  <text
                    x="120"
                    y={y + 4}
                    textAnchor="middle"
                    fill={isActive ? "#0c4a6e" : "#be123c"}
                    fontSize="10"
                    fontWeight="bold"
                    fontFamily="monospace"
                  >
                    {outputs[i].toFixed(2)}
                  </text>
                </g>
              );
            })}

            {/* Output Neurons */}
            {outputY.map((y, j) => (
              <g key={`out-${j}`}>
                <circle
                  cx="440"
                  cy={y}
                  r="17"
                  fill="#eef2ff"
                  stroke="#4f46e5"
                  strokeWidth="2"
                />
                <text
                  x="440"
                  y={y + 4}
                  textAnchor="middle"
                  fill="#312e81"
                  fontSize="10"
                  fontWeight="bold"
                  fontFamily="monospace"
                >
                  h[{j}]
                </text>
              </g>
            ))}
          </svg>
        </div>
      </div>

      {/* Section 3: Activation Values & Inverted Dropout Scaling */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-slate-800">
            Activation Tensor Breakdown
          </h3>
          <span className="text-xs font-mono text-slate-600">
            {mode === "train" && dropoutRate > 0
              ? `PyTorch scales kept values by 1 / (1 - ${dropoutRate.toFixed(
                  1
                )}) = ${scale.toFixed(2)}×`
              : "No scaling applied (1.00×)"}
          </span>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 font-mono text-xs">
          {INPUT_ACTIVATIONS.map((val, idx) => {
            const isActive = keptMask[idx];
            return (
              <div
                key={idx}
                className={`p-2.5 rounded-lg border text-center space-y-1 transition ${
                  isActive
                    ? "bg-white border-sky-200"
                    : "bg-rose-50 border-rose-200"
                }`}
              >
                <div className="text-[10px] text-slate-400">idx {idx}</div>
                <div className="text-slate-600">in: {val.toFixed(2)}</div>
                <div className="text-[10px] text-slate-400">↓</div>
                <div
                  className={`font-bold ${
                    isActive ? "text-emerald-700" : "text-rose-600"
                  }`}
                >
                  {outputs[idx].toFixed(2)}
                </div>
                <div
                  className={`text-[10px] font-semibold ${
                    isActive ? "text-sky-600" : "text-rose-500"
                  }`}
                >
                  {isActive ? "KEPT" : "ZEROED"}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Section 4: Dark PyTorch Console */}
      <div className="bg-slate-900 text-slate-100 rounded-xl p-4 font-mono text-xs space-y-1.5 overflow-x-auto">
        <div className="flex items-center justify-between border-b border-slate-700 pb-2 mb-1">
          <span className="text-slate-400 uppercase tracking-wider text-[10px] font-bold">
            PyTorch Console Preview
          </span>
          <span
            className={`text-[11px] font-semibold ${
              mode === "train" ? "text-amber-300" : "text-emerald-400"
            }`}
          >
            mode = {mode}()
          </span>
        </div>
        <div className="text-slate-300">
          <span className="text-indigo-400">dropout</span> = nn.Dropout(p=
          <span className="text-sky-300">{dropoutRate.toFixed(1)}</span>)
        </div>
        <div className="text-slate-300">
          dropout.<span className="text-amber-300">{mode}()</span>
        </div>
        <div className="text-slate-300">
          <span className="text-indigo-400">x</span> = torch.tensor([
          <span className="text-sky-300">
            {INPUT_ACTIVATIONS.map((v) => v.toFixed(2)).join(", ")}
          </span>
          ])
        </div>
        <div className="pt-1 text-slate-400">
          &gt;&gt;&gt; dropout(x) # step {step}
        </div>
        <div className="text-emerald-300">
          tensor([{outputs.map((v) => v.toFixed(2)).join(", ")}])
        </div>
      </div>
    </div>
  );
};

export default DropoutLayerPlayground;