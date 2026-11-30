import React, { useState } from 'react';

interface DataPoint {
  id: number;
  x1: number; // p
  x2: number; // q
  label: 0 | 1; // y (0 = Red / Negative, 1 = Blue / Positive)
}

interface LineParams {
  w1: number;
  w2: number;
  b: number;
}

// Linearly separable 2D dataset in [0, 1] x [0, 1] (similar to data.csv)
const DATASET: DataPoint[] = [
  // Negative class (Red, y = 0) - upper-right region
  { id: 1, x1: 0.78, x2: 0.85, label: 0 },
  { id: 2, x1: 0.65, x2: 0.78, label: 0 },
  { id: 3, x1: 0.88, x2: 0.62, label: 0 },
  { id: 4, x1: 0.55, x2: 0.90, label: 0 },
  { id: 5, x1: 0.72, x2: 0.58, label: 0 },
  { id: 6, x1: 0.92, x2: 0.75, label: 0 },
  { id: 7, x1: 0.60, x2: 0.68, label: 0 },
  { id: 8, x1: 0.82, x2: 0.45, label: 0 },
  { id: 9, x1: 0.48, x2: 0.82, label: 0 },
  { id: 10, x1: 0.70, x2: 0.92, label: 0 },
  // Positive class (Blue, y = 1) - lower-left region
  { id: 11, x1: 0.15, x2: 0.22, label: 1 },
  { id: 12, x1: 0.28, x2: 0.18, label: 1 },
  { id: 13, x1: 0.12, x2: 0.45, label: 1 },
  { id: 14, x1: 0.35, x2: 0.32, label: 1 },
  { id: 15, x1: 0.22, x2: 0.55, label: 1 },
  { id: 16, x1: 0.42, x2: 0.15, label: 1 },
  { id: 17, x1: 0.18, x2: 0.35, label: 1 },
  { id: 18, x1: 0.52, x2: 0.20, label: 1 },
  { id: 19, x1: 0.30, x2: 0.48, label: 1 },
  { id: 20, x1: 0.08, x2: 0.12, label: 1 },
];

const INITIAL_PARAMS: LineParams = {
  w1: 0.5,
  w2: 0.6,
  b: -0.2,
};

const stepFunction = (z: number): 0 | 1 => (z >= 0 ? 1 : 0);

const countMisclassified = (params: LineParams): number =>
  DATASET.reduce((count, pt) => {
    const yHat = stepFunction(params.w1 * pt.x1 + params.w2 * pt.x2 + params.b);
    return yHat !== pt.label ? count + 1 : count;
  }, 0);

// Runs one full epoch of the Perceptron Algorithm
const runPerceptronEpoch = (
  params: LineParams,
  learnRate: number
): LineParams => {
  let { w1, w2, b } = params;
  for (const pt of DATASET) {
    const yHat = stepFunction(w1 * pt.x1 + w2 * pt.x2 + b);
    if (pt.label - yHat === 1) {
      // Classified negative (0), actually positive (1) -> ADD
      w1 += learnRate * pt.x1;
      w2 += learnRate * pt.x2;
      b += learnRate;
    } else if (pt.label - yHat === -1) {
      // Classified positive (1), actually negative (0) -> SUBTRACT
      w1 -= learnRate * pt.x1;
      w2 -= learnRate * pt.x2;
      b -= learnRate;
    }
  }
  return { w1, w2, b };
};

export const PerceptronAlgorithm: React.FC = () => {
  const [params, setParams] = useState<LineParams>(INITIAL_PARAMS);
  const [history, setHistory] = useState<LineParams[]>([INITIAL_PARAMS]);
  const [learnRate, setLearnRate] = useState<number>(0.05);
  const [targetEpochs, setTargetEpochs] = useState<number>(25);

  const currentEpoch = history.length - 1;
  const misclassified = countMisclassified(params);
  const accuracy = (((DATASET.length - misclassified) / DATASET.length) * 100).toFixed(0);

  const handleStepEpoch = () => {
    const next = runPerceptronEpoch(params, learnRate);
    setParams(next);
    setHistory((prev) => [...prev, next]);
  };

  const handleRunAll = () => {
    let current = params;
    const newLines: LineParams[] = [];
    for (let i = 0; i < targetEpochs; i++) {
      current = runPerceptronEpoch(current, learnRate);
      newLines.push(current);
      if (countMisclassified(current) === 0) break;
    }
    setParams(current);
    setHistory((prev) => [...prev, ...newLines]);
  };

  const handleRandomize = () => {
    const randomParams: LineParams = {
      w1: Number((Math.random() * 2 - 1).toFixed(2)),
      w2: Number((Math.random() * 2 - 1).toFixed(2)),
      b: Number((Math.random() * 1 - 0.5).toFixed(2)),
    };
    setParams(randomParams);
    setHistory([randomParams]);
  };

  const handleReset = () => {
    setParams(INITIAL_PARAMS);
    setHistory([INITIAL_PARAMS]);
  };

  // SVG Coordinate Plane (0.0 to 1.0 on both axes)
  const size = 340;
  const padding = 32;

  const toSvgX = (val: number) => padding + val * (size - 2 * padding);
  const toSvgY = (val: number) => size - padding - val * (size - 2 * padding);

  const getLineCoords = ({ w1, w2, b }: LineParams) => {
    if (Math.abs(w2) < 0.0001) {
      const xVal = Math.abs(w1) > 0.0001 ? -b / w1 : 0.5;
      return {
        x1: toSvgX(xVal),
        y1: toSvgY(0),
        x2: toSvgX(xVal),
        y2: toSvgY(1),
      };
    }
    const yStart = (-w1 * 0 - b) / w2;
    const yEnd = (-w1 * 1 - b) / w2;
    return {
      x1: toSvgX(0),
      y1: toSvgY(yStart),
      x2: toSvgX(1),
      y2: toSvgY(yEnd),
    };
  };

  const currentLine = getLineCoords(params);

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Perceptron Algorithm
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Iteratively updates <span className="font-mono font-semibold text-slate-700">w₁, w₂, b</span> over epochs until the boundary separates the data.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleRandomize}
            className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 transition-colors cursor-pointer"
          >
            Randomize Weights
          </button>
          <button
            onClick={handleReset}
            className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 transition-colors cursor-pointer"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Left: SVG Plot with Dotted History + Solid Final Line */}
        <div className="flex flex-col items-center bg-slate-50 p-4 rounded-xl border border-slate-200">
          <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            className="bg-white rounded-lg border border-slate-200 overflow-hidden"
          >
            {/* Grid */}
            {[0, 0.25, 0.5, 0.75, 1].map((v) => (
              <g key={v}>
                <line
                  x1={toSvgX(v)}
                  y1={padding}
                  x2={toSvgX(v)}
                  y2={size - padding}
                  stroke="#f1f5f9"
                  strokeWidth="1"
                />
                <line
                  x1={padding}
                  y1={toSvgY(v)}
                  x2={size - padding}
                  y2={toSvgY(v)}
                  stroke="#f1f5f9"
                  strokeWidth="1"
                />
                <text
                  x={toSvgX(v)}
                  y={size - padding + 14}
                  textAnchor="middle"
                  className="text-[10px] fill-slate-400 font-mono"
                >
                  {v}
                </text>
                <text
                  x={padding - 8}
                  y={toSvgY(v) + 3}
                  textAnchor="end"
                  className="text-[10px] fill-slate-400 font-mono"
                >
                  {v}
                </text>
              </g>
            ))}

            {/* Axes */}
            <line
              x1={padding}
              y1={size - padding}
              x2={size - padding}
              y2={size - padding}
              stroke="#64748b"
              strokeWidth="1.5"
            />
            <line
              x1={padding}
              y1={padding}
              x2={padding}
              y2={size - padding}
              stroke="#64748b"
              strokeWidth="1.5"
            />

            {/* Dotted Historical Boundary Lines */}
            {history.slice(0, -1).map((lineParams, idx) => {
              const coords = getLineCoords(lineParams);
              return (
                <line
                  key={idx}
                  x1={coords.x1}
                  y1={coords.y1}
                  x2={coords.x2}
                  y2={coords.y2}
                  stroke="#10b981"
                  strokeOpacity={0.35}
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
              );
            })}

            {/* Current / Final Solid Black Line */}
            <line
              x1={currentLine.x1}
              y1={currentLine.y1}
              x2={currentLine.x2}
              y2={currentLine.y2}
              stroke="#0f172a"
              strokeWidth="2.5"
            />

            {/* Dataset Points */}
            {DATASET.map((pt) => {
              const yHat = stepFunction(
                params.w1 * pt.x1 + params.w2 * pt.x2 + params.b
              );
              const isWrong = yHat !== pt.label;
              return (
                <g key={pt.id}>
                  {isWrong && (
                    <circle
                      cx={toSvgX(pt.x1)}
                      cy={toSvgY(pt.x2)}
                      r={9}
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth="2"
                    />
                  )}
                  <circle
                    cx={toSvgX(pt.x1)}
                    cy={toSvgY(pt.x2)}
                    r={5}
                    className={
                      pt.label === 1
                        ? 'fill-sky-500 stroke-sky-900'
                        : 'fill-rose-500 stroke-rose-900'
                    }
                    strokeWidth="1.5"
                  />
                </g>
              );
            })}
          </svg>

          <div className="mt-3 flex flex-wrap justify-center gap-4 text-[11px] text-slate-600">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-500 inline-block" />
              Positive (y=1)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" />
              Negative (y=0)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full border-2 border-amber-500 inline-block" />
              Misclassified
            </span>
          </div>
        </div>

        {/* Right: Controls, Metrics & Pseudocode */}
        <div className="space-y-5">
          {/* Metrics */}
          <div className="grid grid-cols-3 gap-2.5">
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-center">
              <div className="text-[11px] font-bold uppercase text-slate-400">
                Epoch
              </div>
              <div className="font-mono text-xl font-extrabold text-slate-900">
                {currentEpoch}
              </div>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-center">
              <div className="text-[11px] font-bold uppercase text-slate-400">
                Errors
              </div>
              <div
                className={`font-mono text-xl font-extrabold ${
                  misclassified === 0 ? 'text-emerald-600' : 'text-amber-600'
                }`}
              >
                {misclassified}
              </div>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200 text-center">
              <div className="text-[11px] font-bold uppercase text-slate-400">
                Accuracy
              </div>
              <div className="font-mono text-xl font-extrabold text-indigo-600">
                {accuracy}%
              </div>
            </div>
          </div>

          {/* Hyperparameters & Run Controls */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <label htmlFor="pa-lr" className="font-semibold text-slate-600">
                    Learning Rate (α)
                  </label>
                  <span className="font-mono font-bold">{learnRate}</span>
                </div>
                <input
                  id="pa-lr"
                  type="range"
                  min={0.01}
                  max={0.2}
                  step={0.01}
                  value={learnRate}
                  onChange={(e) => setLearnRate(Number(e.target.value))}
                  className="w-full accent-indigo-600"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <label htmlFor="pa-epochs" className="font-semibold text-slate-600">
                    Max Epochs
                  </label>
                  <span className="font-mono font-bold">{targetEpochs}</span>
                </div>
                <input
                  id="pa-epochs"
                  type="range"
                  min={5}
                  max={50}
                  step={5}
                  value={targetEpochs}
                  onChange={(e) => setTargetEpochs(Number(e.target.value))}
                  className="w-full accent-indigo-600"
                />
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleStepEpoch}
                disabled={misclassified === 0}
                className="flex-1 py-2 px-3 bg-white hover:bg-slate-100 disabled:opacity-50 text-slate-800 text-xs font-bold rounded-lg border border-slate-300 transition-colors cursor-pointer disabled:cursor-default"
              >
                +1 Epoch
              </button>
              <button
                onClick={handleRunAll}
                disabled={misclassified === 0}
                className="flex-1 py-2 px-3 bg-indigo-600 hover:bg-indigo-700 disabled:bg-emerald-600 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer disabled:cursor-default"
              >
                {misclassified === 0 ? 'Converged!' : `Train (Up to ${targetEpochs} Epochs)`}
              </button>
            </div>
          </div>

          {/* Current Parameters */}
          <div className="p-3.5 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs space-y-1.5">
            <div className="text-[10px] uppercase font-sans font-bold text-slate-400">
              Current Boundary Parameters
            </div>
            <div>
              w₁ = <span className="text-sky-400">{params.w1.toFixed(3)}</span>,{' '}
              w₂ = <span className="text-sky-400">{params.w2.toFixed(3)}</span>,{' '}
              b = <span className="text-emerald-400">{params.b.toFixed(3)}</span>
            </div>
          </div>

          {/* Algorithm Update Rules */}
          <div className="p-3.5 rounded-xl bg-indigo-50 border border-indigo-100 text-xs text-indigo-950 space-y-1.5">
            <div className="font-bold uppercase text-[11px] text-indigo-700">
              Perceptron Step Rule
            </div>
            <p>
              • If <span className="font-mono font-semibold">y − ŷ = 1</span>: add{' '}
              <span className="font-mono">α·p, α·q, α</span> to{' '}
              <span className="font-mono">w₁, w₂, b</span>
            </p>
            <p>
              • If <span className="font-mono font-semibold">y − ŷ = −1</span>: subtract{' '}
              <span className="font-mono">α·p, α·q, α</span> from{' '}
              <span className="font-mono">w₁, w₂, b</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerceptronAlgorithm;