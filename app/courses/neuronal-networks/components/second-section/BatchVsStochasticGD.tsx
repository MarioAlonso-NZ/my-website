import React, { useState } from 'react';

type GDMode = 'batch' | 'minibatch' | 'sgd';

interface SamplePoint {
  id: number;
  // Each point has a slightly shifted local optimum so individual gradients are noisy,
  // while the average across all 16 points has its true minimum at (0, 0).
  ox: number;
  oy: number;
}

interface Vec2 {
  x: number;
  y: number;
}

// 16 training samples whose mean optimum is (0, 0)
const SAMPLES: SamplePoint[] = [
  { id: 1, ox: 0.9, oy: 0.6 },
  { id: 2, ox: -0.9, oy: -0.6 },
  { id: 3, ox: 0.7, oy: -0.8 },
  { id: 4, ox: -0.7, oy: 0.8 },
  { id: 5, ox: 1.1, oy: -0.2 },
  { id: 6, ox: -1.1, oy: 0.2 },
  { id: 7, ox: 0.2, oy: 1.0 },
  { id: 8, ox: -0.2, oy: -1.0 },
  { id: 9, ox: 0.6, oy: 0.9 },
  { id: 10, ox: -0.6, oy: -0.9 },
  { id: 11, ox: -0.8, oy: 0.5 },
  { id: 12, ox: 0.8, oy: -0.5 },
  { id: 13, ox: 0.4, oy: -1.1 },
  { id: 14, ox: -0.4, oy: 1.1 },
  { id: 15, ox: 1.0, oy: 0.3 },
  { id: 16, ox: -1.0, oy: -0.3 },
];

const START_POS: Vec2 = { x: -3.2, y: 2.6 };

const MODE_CONFIG: Record<
  GDMode,
  {
    label: string;
    batchSize: number;
    updatesPerEpoch: number;
    memory: string;
    color: string;
    summary: string;
  }
> = {
  batch: {
    label: 'Batch GD',
    batchSize: 16,
    updatesPerEpoch: 1,
    memory: 'High (all 16 points)',
    color: '#38bdf8', // sky
    summary:
      'Computes the exact gradient across the entire dataset before taking 1 smooth, accurate step per epoch. Memory-heavy on large datasets.',
  },
  minibatch: {
    label: 'Mini-Batch GD',
    batchSize: 4,
    updatesPerEpoch: 4,
    memory: 'Moderate (4 points)',
    color: '#a78bfa', // violet
    summary:
      'Splits the dataset into small batches, taking 4 faster updates per epoch. Slightly noisy, but balances speed, memory, and stability.',
  },
  sgd: {
    label: 'Stochastic GD',
    batchSize: 1,
    updatesPerEpoch: 16,
    memory: 'Low (1 point)',
    color: '#fb7185', // rose
    summary:
      'Updates weights after every single training example (16 steps per epoch). Each step is noisy, but many slightly inaccurate steps converge fast.',
  },
};

// Full-dataset loss: L(w) = 0.5 * (w_x^2 + 1.4 * w_y^2)
const computeFullLoss = (w: Vec2): number =>
  0.5 * (w.x * w.x + 1.4 * w.y * w.y);

// Gradient of a batch of samples at weight w
const computeBatchGradient = (w: Vec2, batch: SamplePoint[]): Vec2 => {
  let gx = 0;
  let gy = 0;
  for (const s of batch) {
    gx += w.x - s.ox;
    gy += 1.4 * (w.y - s.oy);
  }
  return { x: gx / batch.length, y: gy / batch.length };
};

export const BatchVsStochasticGD: React.FC = () => {
  const [mode, setMode] = useState<GDMode>('minibatch');
  const [lr, setLr] = useState<number>(0.18);
  const [pos, setPos] = useState<Vec2>(START_POS);
  const [path, setPath] = useState<Vec2[]>([START_POS]);
  const [batchCursor, setBatchCursor] = useState<number>(0);
  const [updates, setUpdates] = useState<number>(0);
  const [epochs, setEpochs] = useState<number>(0);
  const [lastBatchIds, setLastBatchIds] = useState<number[]>([]);

  const cfg = MODE_CONFIG[mode];
  const currentLoss = computeFullLoss(pos);

  const switchMode = (nextMode: GDMode) => {
    setMode(nextMode);
    setPos(START_POS);
    setPath([START_POS]);
    setBatchCursor(0);
    setUpdates(0);
    setEpochs(0);
    setLastBatchIds([]);
  };

  const handleReset = () => {
    setPos(START_POS);
    setPath([START_POS]);
    setBatchCursor(0);
    setUpdates(0);
    setEpochs(0);
    setLastBatchIds([]);
  };

  const runSteps = (numSteps: number) => {
    let curr = { ...pos };
    let cursor = batchCursor;
    let totalUpdates = updates;
    let totalEpochs = epochs;
    const nextPath = [...path];
    let latestIds: number[] = lastBatchIds;

    for (let s = 0; s < numSteps; s++) {
      const batch = SAMPLES.slice(cursor, cursor + cfg.batchSize);
      latestIds = batch.map((b) => b.id);

      const grad = computeBatchGradient(curr, batch);
      curr = {
        x: Math.min(Math.max(curr.x - lr * grad.x, -4), 4),
        y: Math.min(Math.max(curr.y - lr * grad.y, -3.5), 3.5),
      };
      nextPath.push(curr);
      totalUpdates += 1;

      cursor += cfg.batchSize;
      if (cursor >= SAMPLES.length) {
        cursor = 0;
        totalEpochs += 1;
      }
    }

    setPos(curr);
    setPath(nextPath.slice(-90));
    setBatchCursor(cursor);
    setUpdates(totalUpdates);
    setEpochs(totalEpochs);
    setLastBatchIds(latestIds);
  };

  // SVG Contour Plot Geometry
  const svgW = 420;
  const svgH = 260;
  const toSvgX = (x: number) => ((x + 4) / 8) * svgW;
  const toSvgY = (y: number) => ((3.5 - y) / 7) * svgH;

  const contourRadii = [0.6, 1.3, 2.1, 3.0, 3.9];

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header & Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Batch vs. Stochastic Gradient Descent
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Compare taking <strong>one accurate step</strong> with all data vs. taking{' '}
            <strong>many faster, noisier steps</strong> with smaller batches.
          </p>
        </div>

        <div className="flex gap-1 bg-slate-100 p-1 rounded-lg self-start sm:self-auto">
          {(['batch', 'minibatch', 'sgd'] as GDMode[]).map((m) => (
            <button
              key={m}
              onClick={() => switchMode(m)}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer ${
                mode === m
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {MODE_CONFIG[m].label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: 2D Contour Path + Controls & Batch Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Left: 2D Loss Contour SVG */}
        <div className="md:col-span-7 bg-slate-50 rounded-xl border border-slate-200 p-4 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold uppercase tracking-wider text-slate-500">
              Weight Space Trajectory (w₁, w₂)
            </span>
            <span className="font-mono font-bold text-indigo-700">
              Loss = {currentLoss.toFixed(3)}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            className="w-full h-auto bg-slate-900 rounded-lg border border-slate-700"
            aria-label="2D loss contour showing gradient descent trajectory"
          >
            {/* Elliptical Loss Contours centered at (0, 0) */}
            {contourRadii.map((r, idx) => (
              <ellipse
                key={idx}
                cx={toSvgX(0)}
                cy={toSvgY(0)}
                rx={(r / 8) * svgW}
                ry={(r / Math.sqrt(1.4) / 7) * svgH}
                fill="none"
                stroke="#334155"
                strokeWidth="1.2"
              />
            ))}

            {/* Global Minimum Star/Target */}
            <circle
              cx={toSvgX(0)}
              cy={toSvgY(0)}
              r={5}
              fill="#34d399"
              stroke="#ffffff"
              strokeWidth="1.5"
            />
            <text
              x={toSvgX(0) + 9}
              y={toSvgY(0) + 3}
              className="text-[10px] font-bold fill-emerald-400"
            >
              Minimum
            </text>

            {/* Start Marker */}
            <circle
              cx={toSvgX(START_POS.x)}
              cy={toSvgY(START_POS.y)}
              r={4}
              fill="#94a3b8"
            />
            <text
              x={toSvgX(START_POS.x)}
              y={toSvgY(START_POS.y) - 9}
              textAnchor="middle"
              className="text-[9px] font-bold fill-slate-400"
            >
              Start
            </text>

            {/* Trajectory Polyline */}
            {path.length > 1 && (
              <polyline
                fill="none"
                stroke={cfg.color}
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={path
                  .map((p) => `${toSvgX(p.x).toFixed(1)},${toSvgY(p.y).toFixed(1)}`)
                  .join(' ')}
              />
            )}

            {/* Current Weight Position */}
            <circle
              cx={toSvgX(pos.x)}
              cy={toSvgY(pos.y)}
              r={6}
              fill={cfg.color}
              stroke="#ffffff"
              strokeWidth="2"
            />
          </svg>

          {/* Step Controls */}
          <div className="grid grid-cols-3 gap-2 pt-1">
            <button
              onClick={() => runSteps(1)}
              className="py-2 px-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-800 text-xs font-bold rounded-lg border border-indigo-200 transition-colors cursor-pointer"
            >
              +1 Weight Step
            </button>
            <button
              onClick={() => runSteps(cfg.updatesPerEpoch)}
              className="py-2 px-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
            >
              +1 Full Epoch ({cfg.updatesPerEpoch})
            </button>
            <button
              onClick={handleReset}
              className="py-2 px-2 bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold rounded-lg border border-slate-300 transition-colors cursor-pointer"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Right: Dataset Batch Visualizer & Stats */}
        <div className="md:col-span-5 space-y-4">
          {/* Metrics */}
          <div className="grid grid-cols-2 gap-3 text-center">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-[10px] font-bold uppercase text-slate-400">
                Epochs Completed
              </div>
              <div className="font-mono text-2xl font-extrabold text-slate-900 mt-0.5">
                {epochs}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-[10px] font-bold uppercase text-slate-400">
                Weight Updates
              </div>
              <div className="font-mono text-2xl font-extrabold text-indigo-700 mt-0.5">
                {updates}
              </div>
            </div>
          </div>

          {/* 16-Point Dataset Batch Grid */}
          <div className="p-4 rounded-xl bg-slate-900 text-slate-100 space-y-3">
            <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-400">
              <span>Dataset (16 Samples)</span>
              <span className="font-mono text-sky-400">
                Batch Size: {cfg.batchSize}
              </span>
            </div>

            <div className="grid grid-cols-8 gap-1.5">
              {SAMPLES.map((s) => {
                const isActive = lastBatchIds.includes(s.id);
                return (
                  <div
                    key={s.id}
                    className={`h-7 rounded-md flex items-center justify-center font-mono text-[10px] font-bold transition-colors ${
                      isActive
                        ? 'text-slate-950 shadow-xs'
                        : 'bg-slate-800 text-slate-500'
                    }`}
                    style={isActive ? { backgroundColor: cfg.color } : undefined}
                  >
                    {s.id}
                  </div>
                );
              })}
            </div>

            <div className="flex justify-between text-[11px] font-mono text-slate-400 pt-1 border-t border-slate-800">
              <span>Memory / step:</span>
              <span className="text-slate-200 font-semibold">{cfg.memory}</span>
            </div>
          </div>

          {/* Learning Rate Slider */}
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex justify-between text-xs mb-1">
              <span className="font-semibold text-slate-600">
                Learning Rate (α)
              </span>
              <span className="font-mono font-bold text-indigo-700">
                {lr.toFixed(2)}
              </span>
            </div>
            <input
              type="range"
              min={0.05}
              max={0.35}
              step={0.01}
              value={lr}
              onChange={(e) => setLr(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
          </div>
        </div>
      </div>

      {/* Mode Summary & Terminology Note */}
      <div className="space-y-3">
        <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-200 text-xs sm:text-sm text-indigo-950 leading-relaxed">
          <strong>{cfg.label}:</strong> {cfg.summary}
        </div>

        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 leading-relaxed">
          <strong>Terminology Note:</strong> Strictly speaking,{' '}
          <em>stochastic gradient descent</em> uses 1 point at a time while{' '}
          <em>mini-batch gradient descent</em> uses small batches. In practice—and in libraries like{' '}
          <span className="font-mono font-semibold text-slate-800">torch.optim.SGD</span>—the term &ldquo;SGD&rdquo; is used loosely to cover mini-batch training as well.
        </div>
      </div>
    </div>
  );
};

export default BatchVsStochasticGD;