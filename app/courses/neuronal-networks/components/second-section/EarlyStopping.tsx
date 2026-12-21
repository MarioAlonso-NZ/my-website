import React, { useState } from 'react';

interface Milestone {
  id: string;
  epochLabel: string;
  progress: number; // 0 to 100 on the complexity graph
  stage: 'underfit' | 'good' | 'overfit' | 'severe';
  trainLabel: string;
  testLabel: string;
}

const MILESTONES: Milestone[] = [
  {
    id: 'e1',
    epochLabel: 'Epoch 1',
    progress: 12,
    stage: 'underfit',
    trainLabel: 'BIG',
    testLabel: 'BIG',
  },
  {
    id: 'e20',
    epochLabel: 'Epoch 20',
    progress: 38,
    stage: 'good',
    trainLabel: 'SMALL',
    testLabel: 'SMALL',
  },
  {
    id: 'e100',
    epochLabel: 'Epoch 100',
    progress: 68,
    stage: 'overfit',
    trainLabel: 'TINY',
    testLabel: 'MEDIUM',
  },
  {
    id: 'e600',
    epochLabel: 'Epoch 600',
    progress: 94,
    stage: 'severe',
    trainLabel: 'TINY',
    testLabel: 'LARGE',
  },
];

// Smooth error curves over progress p in [0, 100]
// Goldilocks minimum for testing error sits at p = 38 (Epoch 20)
const getTrainError = (p: number): number =>
  0.12 + 2.95 * Math.exp(-0.045 * p);

const getTestError = (p: number): number => {
  if (p <= 38) {
    // Drops from ~3.2 down to ~1.05 at p = 38
    return 1.05 + 2.15 * Math.pow((38 - p) / 38, 1.7);
  }
  // Rises from ~1.05 at p = 38 up to ~3.25 at p = 100
  return 1.05 + 2.2 * Math.pow((p - 38) / 62, 1.55);
};

// Map slider progress [0, 100] to an approximate epoch number (1 -> 600)
const progressToEpoch = (p: number): number => {
  if (p <= 12) return Math.max(1, Math.round(1 + (p / 12) * 0));
  if (p <= 38) return Math.round(1 + ((p - 12) / 26) * 19);
  if (p <= 68) return Math.round(20 + ((p - 38) / 30) * 80);
  return Math.round(100 + ((p - 68) / 32) * 500);
};

interface Dot {
  x: number;
  y: number;
  isBlue: boolean;
}

const PREVIEW_DOTS: Dot[] = [
  // Blue cluster (upper right)
  { x: 64, y: 26, isBlue: true },
  { x: 76, y: 34, isBlue: true },
  { x: 58, y: 40, isBlue: true },
  { x: 72, y: 50, isBlue: true },
  { x: 84, y: 44, isBlue: true },
  { x: 66, y: 62, isBlue: true },
  // Noisy blue outlier inside red side
  { x: 38, y: 64, isBlue: true },
  // Red cluster (lower left)
  { x: 20, y: 28, isBlue: false },
  { x: 28, y: 46, isBlue: false },
  { x: 22, y: 72, isBlue: false },
  { x: 42, y: 78, isBlue: false },
  { x: 56, y: 82, isBlue: false },
  // Noisy red outlier inside blue side
  { x: 74, y: 20, isBlue: false },
];

export const EarlyStopping: React.FC = () => {
  const [progress, setProgress] = useState<number>(38); // Start at Goldilocks point (Epoch 20)

  const epoch = progressToEpoch(progress);
  const trainErr = getTrainError(progress);
  const testErr = getTestError(progress);
  const gap = testErr - trainErr;

  const status: 'underfit' | 'good' | 'overfit' =
    progress < 28 ? 'underfit' : progress <= 48 ? 'good' : 'overfit';

  // SVG Model Complexity Graph geometry
  const svgW = 460;
  const svgH = 230;
  const padL = 40;
  const padR = 20;
  const padT = 22;
  const padB = 34;

  const toSvgX = (p: number) => padL + (p / 100) * (svgW - padL - padR);
  const toSvgY = (err: number) =>
    svgH - padB - (Math.min(err, 3.5) / 3.5) * (svgH - padT - padB);

  const trainCurve = Array.from({ length: 101 }, (_, p) =>
    `${toSvgX(p).toFixed(1)},${toSvgY(getTrainError(p)).toFixed(1)}`
  ).join(' ');

  const testCurve = Array.from({ length: 101 }, (_, p) =>
    `${toSvgX(p).toFixed(1)},${toSvgY(getTestError(p)).toFixed(1)}`
  ).join(' ');

  // Boundary path for the mini decision-region preview
  const boundaryPath =
    status === 'underfit'
      ? 'M 48 0 L 44 100'
      : status === 'good'
      ? 'M 44 0 Q 42 62 100 68'
      : progress < 80
      ? 'M 44 0 C 48 28, 30 56, 36 68 C 46 74, 52 54, 62 66 C 72 78, 86 64, 100 68'
      : 'M 46 0 C 52 18, 66 12, 76 24 C 84 32, 56 34, 48 52 C 36 74, 28 56, 40 68 C 52 78, 70 58, 100 68';

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Early Stopping</h2>
          <p className="text-sm text-slate-500 mt-1">
            Monitor both <strong>training error</strong> and{' '}
            <strong>testing error</strong>—stop training right before testing error begins to rise.
          </p>
        </div>

        <button
          onClick={() => setProgress(38)}
          className="px-3.5 py-2 text-xs font-bold rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white transition-colors cursor-pointer self-start sm:self-auto"
        >
          Jump to Goldilocks Point (Epoch 20)
        </button>
      </div>

      {/* Milestone Quick-Select Buttons */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {MILESTONES.map((m) => {
          const isActive = Math.abs(progress - m.progress) <= 4;
          return (
            <button
              key={m.id}
              onClick={() => setProgress(m.progress)}
              className={`p-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                isActive
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <div className="text-xs font-bold">{m.epochLabel}</div>
              <div
                className={`text-[10px] font-mono mt-0.5 ${
                  isActive ? 'text-indigo-100' : 'text-slate-500'
                }`}
              >
                Train: {m.trainLabel} • Test: {m.testLabel}
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Grid: Model Complexity Graph + Decision Region & Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Left: Model Complexity Graph */}
        <div className="md:col-span-8 bg-slate-50 rounded-xl border border-slate-200 p-4 space-y-4">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold uppercase tracking-wider text-slate-500">
              Model Complexity Graph
            </span>
            <span
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                status === 'good'
                  ? 'bg-emerald-100 text-emerald-800'
                  : status === 'underfit'
                  ? 'bg-amber-100 text-amber-800'
                  : 'bg-rose-100 text-rose-800'
              }`}
            >
              {status === 'underfit'
                ? 'Underfitting'
                : status === 'good'
                ? 'Just Right (Stop Here)'
                : 'Overfitting'}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            className="w-full h-auto bg-slate-900 rounded-lg border border-slate-700"
            aria-label="Model Complexity Graph showing Training vs Testing Error"
          >
            {/* Shaded Goldilocks Zone */}
            <rect
              x={toSvgX(31)}
              y={padT}
              width={toSvgX(45) - toSvgX(31)}
              height={svgH - padT - padB}
              fill="rgba(16, 185, 129, 0.14)"
            />
            <text
              x={toSvgX(38)}
              y={padT + 12}
              textAnchor="middle"
              className="text-[9px] font-bold fill-emerald-400"
            >
              EARLY STOP
            </text>

            {/* Horizontal Grid Lines */}
            {[0, 1, 2, 3].map((val) => {
              const y = toSvgY(val);
              return (
                <g key={val}>
                  <line
                    x1={padL}
                    y1={y}
                    x2={svgW - padR}
                    y2={y}
                    stroke="#334155"
                    strokeWidth="1"
                  />
                  <text
                    x={padL - 8}
                    y={y + 3}
                    textAnchor="end"
                    className="text-[10px] font-mono fill-slate-400"
                  >
                    {val}
                  </text>
                </g>
              );
            })}

            {/* Testing Error Curve (Dashed) */}
            <polyline
              fill="none"
              stroke="#fb7185"
              strokeWidth="2.5"
              strokeDasharray="6 4"
              points={testCurve}
            />

            {/* Training Error Curve (Solid) */}
            <polyline
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2.5"
              points={trainCurve}
            />

            {/* Current Epoch Vertical Cursor */}
            <line
              x1={toSvgX(progress)}
              y1={padT}
              x2={toSvgX(progress)}
              y2={svgH - padB}
              stroke="#e2e8f0"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />

            {/* Active Points on Curves */}
            <circle
              cx={toSvgX(progress)}
              cy={toSvgY(trainErr)}
              r={5.5}
              fill="#38bdf8"
              stroke="#ffffff"
              strokeWidth="2"
            />
            <circle
              cx={toSvgX(progress)}
              cy={toSvgY(testErr)}
              r={5.5}
              fill="#fb7185"
              stroke="#ffffff"
              strokeWidth="2"
            />

            {/* Axis Labels */}
            <text
              x={svgW / 2}
              y={svgH - 8}
              textAnchor="middle"
              className="text-[10px] font-bold fill-slate-400"
            >
              Training Progress (Number of Epochs) →
            </text>
          </svg>

          {/* Scrub Slider */}
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="font-semibold text-slate-600">
                Scrub Training Epochs
              </span>
              <span className="font-mono font-bold text-indigo-700">
                Epoch {epoch}
              </span>
            </div>
            <input
              type="range"
              min={4}
              max={98}
              step={1}
              value={progress}
              onChange={(e) => setProgress(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-mono mt-0.5">
              <span>Underfitting (Left)</span>
              <span className="text-emerald-600 font-bold">Goldilocks Point</span>
              <span>Overfitting (Right)</span>
            </div>
          </div>

          {/* Legend */}
          <div className="flex flex-wrap gap-5 text-[11px] text-slate-600 pt-1">
            <span className="flex items-center gap-1.5">
              <span className="w-4 h-0.5 bg-sky-400 inline-block" />
              Training Error (solid)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-4 border-t-2 border-dashed border-rose-400 inline-block" />
              Testing Error (dashed)
            </span>
          </div>
        </div>

        {/* Right: Mini Decision Boundary + Live Error Cards */}
        <div className="md:col-span-4 space-y-4">
          {/* Mini Boundary Preview */}
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Model Boundary at Epoch {epoch}
            </div>
            <svg
              viewBox="0 0 100 100"
              className="w-full aspect-square max-w-[180px] mx-auto rounded-lg border border-slate-300 bg-rose-100/70 overflow-hidden"
              aria-label="Decision boundary preview"
            >
              {/* Blue shaded half (simplified right side) */}
              <path
                d={`${boundaryPath} L 100 100 L 100 0 Z`}
                fill="rgba(56, 189, 248, 0.35)"
              />
              {/* Boundary stroke */}
              <path
                d={boundaryPath}
                fill="none"
                stroke="#0f172a"
                strokeWidth="2.2"
              />
              {/* Dots */}
              {PREVIEW_DOTS.map((d, idx) => (
                <circle
                  key={idx}
                  cx={d.x}
                  cy={d.y}
                  r={3.2}
                  fill={d.isBlue ? '#0284c7' : '#e11d48'}
                  stroke="#ffffff"
                  strokeWidth="1"
                />
              ))}
            </svg>
          </div>

          {/* Live Error Readout */}
          <div className="p-4 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-400">Training Error:</span>
              <span className="font-bold text-sky-400">
                {trainErr.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Testing Error:</span>
              <span className="font-bold text-rose-400">
                {testErr.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t border-slate-800">
              <span className="text-slate-400">Overfit Gap:</span>
              <span
                className={`font-bold ${
                  gap > 0.9 ? 'text-rose-400' : 'text-emerald-400'
                }`}
              >
                {gap >= 0 ? '+' : ''}
                {gap.toFixed(2)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Takeaway Banner */}
      <div
        className={`p-4 rounded-xl border text-xs sm:text-sm leading-relaxed ${
          status === 'good'
            ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
            : status === 'underfit'
            ? 'bg-amber-50 border-amber-200 text-amber-950'
            : 'bg-rose-50 border-rose-200 text-rose-950'
        }`}
      >
        {status === 'underfit' && (
          <span>
            <strong>Underfitting (Epoch {epoch}):</strong> Both training and testing errors are still high. Keep training for more epochs so the weights can learn the underlying pattern.
          </span>
        )}
        {status === 'good' && (
          <span>
            <strong>Goldilocks Point (Epoch {epoch}):</strong> Testing error has reached its lowest point before curving upward. <strong>Early stopping</strong> halts training here to maximize generalization.
          </span>
        )}
        {status === 'overfit' && (
          <span>
            <strong>Overfitting (Epoch {epoch}):</strong> Training error keeps shrinking, but testing error is climbing—the network is memorizing noise instead of generalizing.
          </span>
        )}
      </div>
    </div>
  );
};

export default EarlyStopping;