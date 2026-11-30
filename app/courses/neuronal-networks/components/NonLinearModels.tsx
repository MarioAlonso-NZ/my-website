import React, { useState } from 'react';

type DatasetKey = 'curved' | 'circular';
type ModelType = 'linear' | 'nonlinear';

interface DataPoint {
  id: number;
  x1: number; // in [-1, 1]
  x2: number; // in [-1, 1]
  y: 0 | 1;   // 1 = Blue, 0 = Red
}

interface Weights {
  w1: number;
  w2: number;
  w3: number; // x1^2 (used only in non-linear mode)
  w4: number; // x2^2 (used only in non-linear mode)
  b: number;
}

const DATASETS: Record<DatasetKey, DataPoint[]> = {
  // Curved boundary (mirrors the lesson video)
  curved: [
    // Red (y = 0) - inner/lower curve
    { id: 1, x1: -0.7, x2: -0.45, y: 0 },
    { id: 2, x1: -0.4, x2: -0.15, y: 0 },
    { id: 3, x1: -0.1, x2: 0.05, y: 0 },
    { id: 4, x1: 0.25, x2: -0.1, y: 0 },
    { id: 5, x1: 0.55, x2: -0.4, y: 0 },
    { id: 6, x1: -0.25, x2: -0.55, y: 0 },
    { id: 7, x1: 0.15, x2: -0.6, y: 0 },
    // Blue (y = 1) - outer/upper arch
    { id: 8, x1: -0.8, x2: 0.25, y: 1 },
    { id: 9, x1: -0.55, x2: 0.55, y: 1 },
    { id: 10, x1: -0.15, x2: 0.72, y: 1 },
    { id: 11, x1: 0.25, x2: 0.65, y: 1 },
    { id: 12, x1: 0.65, x2: 0.45, y: 1 },
    { id: 13, x1: 0.82, x2: 0.05, y: 1 },
    { id: 14, x1: -0.85, x2: -0.1, y: 1 },
  ],
  // Circular boundary (inner blue cluster, outer red ring)
  circular: [
    // Blue (y = 1) - center cluster
    { id: 1, x1: 0.0, x2: 0.0, y: 1 },
    { id: 2, x1: -0.22, x2: 0.18, y: 1 },
    { id: 3, x1: 0.25, x2: 0.15, y: 1 },
    { id: 4, x1: -0.15, x2: -0.25, y: 1 },
    { id: 5, x1: 0.2, x2: -0.2, y: 1 },
    { id: 6, x1: 0.05, x2: 0.3, y: 1 },
    // Red (y = 0) - outer ring
    { id: 7, x1: -0.75, x2: 0.0, y: 0 },
    { id: 8, x1: 0.75, x2: 0.05, y: 0 },
    { id: 9, x1: 0.0, x2: 0.78, y: 0 },
    { id: 10, x1: -0.05, x2: -0.75, y: 0 },
    { id: 11, x1: -0.55, x2: 0.55, y: 0 },
    { id: 12, x1: 0.58, x2: 0.52, y: 0 },
    { id: 13, x1: -0.58, x2: -0.52, y: 0 },
    { id: 14, x1: 0.55, x2: -0.58, y: 0 },
  ],
};

const INITIAL_WEIGHTS: Weights = {
  w1: 0.4,
  w2: 0.4,
  w3: 0.0,
  w4: 0.0,
  b: 0.0,
};

const sigmoid = (z: number): number => 1 / (1 + Math.exp(-z));

const predictProb = (
  x1: number,
  x2: number,
  w: Weights,
  modelType: ModelType
): number => {
  const z =
    modelType === 'linear'
      ? w.w1 * x1 + w.w2 * x2 + w.b
      : w.w1 * x1 + w.w2 * x2 + w.w3 * x1 * x1 + w.w4 * x2 * x2 + w.b;
  return sigmoid(z);
};

export const NonLinearModels: React.FC = () => {
  const [datasetKey, setDatasetKey] = useState<DatasetKey>('curved');
  const [modelType, setModelType] = useState<ModelType>('linear');
  const [weights, setWeights] = useState<Weights>(INITIAL_WEIGHTS);
  const [epochs, setEpochs] = useState<number>(0);

  const data = DATASETS[datasetKey];

  // Metrics
  const eps = 1e-7;
  let totalLoss = 0;
  let correctCount = 0;

  for (const pt of data) {
    const p = Math.min(
      Math.max(predictProb(pt.x1, pt.x2, weights, modelType), eps),
      1 - eps
    );
    totalLoss -= pt.y * Math.log(p) + (1 - pt.y) * Math.log(1 - p);
    if ((p >= 0.5 ? 1 : 0) === pt.y) correctCount += 1;
  }

  const avgLoss = totalLoss / data.length;
  const accuracy = Math.round((correctCount / data.length) * 100);

  // Train using the exact same Gradient Descent algorithm
  const runGradientDescent = (steps: number) => {
    const lr = 0.6;
    const w = { ...weights };

    for (let s = 0; s < steps; s++) {
      let dw1 = 0;
      let dw2 = 0;
      let dw3 = 0;
      let dw4 = 0;
      let db = 0;

      for (const pt of data) {
        const yHat = predictProb(pt.x1, pt.x2, w, modelType);
        const diff = yHat - pt.y;
        dw1 += diff * pt.x1;
        dw2 += diff * pt.x2;
        if (modelType === 'nonlinear') {
          dw3 += diff * pt.x1 * pt.x1;
          dw4 += diff * pt.x2 * pt.x2;
        }
        db += diff;
      }

      const m = data.length;
      w.w1 -= (lr * dw1) / m;
      w.w2 -= (lr * dw2) / m;
      if (modelType === 'nonlinear') {
        w.w3 -= (lr * dw3) / m;
        w.w4 -= (lr * dw4) / m;
      }
      w.b -= (lr * db) / m;
    }

    setWeights(w);
    setEpochs((prev) => prev + steps);
  };

  const handleSwitchDataset = (next: DatasetKey) => {
    setDatasetKey(next);
    setWeights(INITIAL_WEIGHTS);
    setEpochs(0);
  };

  const handleSwitchModel = (next: ModelType) => {
    setModelType(next);
    setWeights(INITIAL_WEIGHTS);
    setEpochs(0);
  };

  const handleReset = () => {
    setWeights(INITIAL_WEIGHTS);
    setEpochs(0);
  };

  // SVG Heatmap Grid (24x24 cells over [-1, 1] x [-1, 1])
  const size = 320;
  const gridSteps = 24;
  const cellSize = size / gridSteps;

  const toSvgX = (val: number) => ((val + 1) / 2) * size;
  const toSvgY = (val: number) => ((1 - val) / 2) * size;

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Non-Linear Data and Models
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Same gradient descent algorithm—different model equation to handle curved boundaries.
          </p>
        </div>

        {/* Dataset Switcher */}
        <div className="flex gap-1.5 bg-slate-100 p-1 rounded-lg self-start">
          {(
            [
              { id: 'curved', label: 'Curved Data' },
              { id: 'circular', label: 'Circular Data' },
            ] as const
          ).map((ds) => (
            <button
              key={ds.id}
              onClick={() => handleSwitchDataset(ds.id)}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer ${
                datasetKey === ds.id
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              {ds.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Left: Decision Region Heatmap + Scatter Plot */}
        <div className="flex flex-col items-center bg-slate-50 p-4 rounded-xl border border-slate-200">
          <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            className="bg-white rounded-lg border border-slate-300 overflow-hidden"
            aria-label="Linear vs Non-Linear Decision Boundary"
          >
            {/* Shaded Probability Field */}
            {Array.from({ length: gridSteps }).map((_, row) =>
              Array.from({ length: gridSteps }).map((__, col) => {
                const x1 = -1 + ((col + 0.5) / gridSteps) * 2;
                const x2 = 1 - ((row + 0.5) / gridSteps) * 2;
                const p = predictProb(x1, x2, weights, modelType);
                const isBoundary = Math.abs(p - 0.5) < 0.04;
                const fill = isBoundary
                  ? 'rgba(15, 23, 42, 0.35)'
                  : p >= 0.5
                  ? `rgba(56, 189, 248, ${(0.12 + (p - 0.5) * 0.55).toFixed(2)})`
                  : `rgba(244, 63, 94, ${(0.12 + (0.5 - p) * 0.55).toFixed(2)})`;

                return (
                  <rect
                    key={`${row}-${col}`}
                    x={col * cellSize}
                    y={row * cellSize}
                    width={cellSize + 0.5}
                    height={cellSize + 0.5}
                    fill={fill}
                  />
                );
              })
            )}

            {/* Data Points */}
            {data.map((pt) => {
              const p = predictProb(pt.x1, pt.x2, weights, modelType);
              const isWrong = (p >= 0.5 ? 1 : 0) !== pt.y;
              return (
                <g key={pt.id}>
                  {isWrong && (
                    <circle
                      cx={toSvgX(pt.x1)}
                      cy={toSvgY(pt.x2)}
                      r={10}
                      fill="none"
                      stroke="#f59e0b"
                      strokeWidth="2"
                    />
                  )}
                  <circle
                    cx={toSvgX(pt.x1)}
                    cy={toSvgY(pt.x2)}
                    r={6}
                    className={
                      pt.y === 1
                        ? 'fill-sky-500 stroke-slate-900'
                        : 'fill-rose-500 stroke-slate-900'
                    }
                    strokeWidth="1.5"
                  />
                </g>
              );
            })}
          </svg>

          <div className="w-full mt-3 flex justify-between text-[11px] text-slate-500 px-1">
            <span>Amber ring = misclassified</span>
            <span className="font-mono font-semibold text-indigo-700">
              Epochs: {epochs}
            </span>
          </div>
        </div>

        {/* Right: Model Toggle, Training & Equation */}
        <div className="space-y-5">
          {/* Model Type Toggle */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Choose Model Equation
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => handleSwitchModel('linear')}
                className={`py-2.5 px-3 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                  modelType === 'linear'
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                }`}
              >
                Linear (Straight Line)
              </button>
              <button
                onClick={() => handleSwitchModel('nonlinear')}
                className={`py-2.5 px-3 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                  modelType === 'nonlinear'
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                }`}
              >
                Non-Linear (Curved)
              </button>
            </div>
          </div>

          {/* Metrics */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
              <div className="text-[10px] font-bold uppercase text-slate-400">
                Accuracy
              </div>
              <div
                className={`font-mono text-2xl font-extrabold mt-0.5 ${
                  accuracy === 100 ? 'text-emerald-600' : 'text-indigo-700'
                }`}
              >
                {accuracy}%
              </div>
              <div className="text-[11px] text-slate-500">
                {correctCount} / {data.length} points
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-center">
              <div className="text-[10px] font-bold uppercase text-slate-400">
                Log-Loss Error
              </div>
              <div
                className={`font-mono text-2xl font-extrabold mt-0.5 ${
                  avgLoss < 0.25 ? 'text-emerald-600' : 'text-rose-600'
                }`}
              >
                {avgLoss.toFixed(3)}
              </div>
              <div className="text-[11px] text-slate-500">
                {avgLoss < 0.25 ? 'Clean separation' : 'Needs more training'}
              </div>
            </div>
          </div>

          {/* Gradient Descent Buttons */}
          <div className="flex gap-2">
            <button
              onClick={() => runGradientDescent(25)}
              className="flex-1 py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
            >
              Train with Gradient Descent (+25 Epochs)
            </button>
            <button
              onClick={handleReset}
              className="px-4 py-2.5 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-lg border border-slate-300 transition-colors cursor-pointer"
            >
              Reset
            </button>
          </div>

          {/* Current Equation Display */}
          <div className="p-4 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs space-y-1.5">
            <div className="text-[10px] font-sans font-bold uppercase tracking-wider text-slate-400">
              Active Model Equation
            </div>
            {modelType === 'linear' ? (
              <div className="text-sky-400">
                ŷ = σ({weights.w1.toFixed(2)}x₁ + {weights.w2.toFixed(2)}x₂ +{' '}
                {weights.b.toFixed(2)})
              </div>
            ) : (
              <div className="text-emerald-400 leading-relaxed">
                ŷ = σ({weights.w1.toFixed(2)}x₁ + {weights.w2.toFixed(2)}x₂ +{' '}
                {weights.w3.toFixed(2)}x₁² + {weights.w4.toFixed(2)}x₂² +{' '}
                {weights.b.toFixed(2)})
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NonLinearModels;