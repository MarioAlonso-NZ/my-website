import React, { useState } from 'react';

interface DataPoint {
  id: number;
  x1: number;
  x2: number;
  y: 0 | 1; // 1 = Blue (top-right), 0 = Red (bottom-left)
}

const POINTS: DataPoint[] = [
  // Blue points (y = 1)
  { id: 1, x1: 2.2, x2: 6.2, y: 1 },
  { id: 2, x1: 4.1, x2: 7.8, y: 1 },
  { id: 3, x1: 7.4, x2: 6.5, y: 1 },
  // Red points (y = 0)
  { id: 4, x1: 1.8, x2: 4.1, y: 0 },
  { id: 5, x1: 3.9, x2: 2.6, y: 0 },
  { id: 6, x1: 6.4, x2: 3.3, y: 0 },
];

const sigmoid = (z: number): number => 1 / (1 + Math.exp(-z));

// Binary cross-entropy (log-loss) for a single point
const pointLogLoss = (y: 0 | 1, yHat: number): number => {
  const eps = 1e-7;
  const p = Math.min(Math.max(yHat, eps), 1 - eps);
  return -(y * Math.log(p) + (1 - y) * Math.log(1 - p));
};

export const LogLossError: React.FC = () => {
  // Initial boundary that misclassifies 2 points so you can see large penalties
  const [w1, setW1] = useState<number>(0.45);
  const [w2, setW2] = useState<number>(0.85);
  const [bias, setBias] = useState<number>(-6.2);

  // Evaluate every point
  const evaluated = POINTS.map((pt) => {
    const z = w1 * pt.x1 + w2 * pt.x2 + bias;
    const prob = sigmoid(z);
    const predicted: 0 | 1 = z >= 0 ? 1 : 0;
    const isCorrect = predicted === pt.y;
    const loss = pointLogLoss(pt.y, prob);
    return { ...pt, z, prob, predicted, isCorrect, loss };
  });

  const discreteError = evaluated.filter((p) => !p.isCorrect).length;
  const totalLogLoss = evaluated.reduce((sum, p) => sum + p.loss, 0);

  // One small gradient descent step to minimize total log-loss
  const handleGradientDescentStep = () => {
    const lr = 0.05;
    let dw1 = 0;
    let dw2 = 0;
    let db = 0;

    for (const p of evaluated) {
      const error = p.prob - p.y; // derivative of log-loss w.r.t. z
      dw1 += error * p.x1;
      dw2 += error * p.x2;
      db += error;
    }

    setW1((prev) => Number((prev - lr * (dw1 / POINTS.length)).toFixed(3)));
    setW2((prev) => Number((prev - lr * (dw2 / POINTS.length)).toFixed(3)));
    setBias((prev) => Number((prev - lr * (db / POINTS.length)).toFixed(3)));
  };

  const handleReset = () => {
    setW1(0.45);
    setW2(0.85);
    setBias(-6.2);
  };

  // SVG Coordinate Plane (0 to 10 on both axes)
  const size = 320;
  const padding = 28;
  const maxVal = 10;

  const toSvgX = (val: number) =>
    padding + (val / maxVal) * (size - 2 * padding);
  const toSvgY = (val: number) =>
    size - padding - (val / maxVal) * (size - 2 * padding);

  const getLineCoords = () => {
    if (Math.abs(w2) < 0.001) {
      const xVal = Math.abs(w1) > 0.001 ? -bias / w1 : 5;
      return {
        x1: toSvgX(xVal),
        y1: toSvgY(0),
        x2: toSvgX(xVal),
        y2: toSvgY(maxVal),
      };
    }
    const yStart = (-w1 * 0 - bias) / w2;
    const yEnd = (-w1 * maxVal - bias) / w2;
    return {
      x1: toSvgX(0),
      y1: toSvgY(yStart),
      x2: toSvgX(maxVal),
      y2: toSvgY(yEnd),
    };
  };

  const line = getLineCoords();

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Log-Loss Error Function
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Compare discrete error counts against a continuous, differentiable penalty for gradient descent.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleGradientDescentStep}
            className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
          >
            Step Gradient Descent
          </button>
          <button
            onClick={handleReset}
            className="px-3 py-2 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-lg border border-slate-300 transition-colors cursor-pointer"
          >
            Reset
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Left: SVG Plot */}
        <div className="flex flex-col items-center bg-slate-50 p-4 rounded-xl border border-slate-200">
          <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            className="bg-white rounded-lg border border-slate-300 overflow-hidden"
          >
            {/* Shaded Regions */}
            <polygon
              points={`${line.x1},${line.y1} ${line.x2},${line.y2} ${size},0 0,0`}
              fill="rgba(56, 189, 248, 0.22)"
            />
            <polygon
              points={`${line.x1},${line.y1} ${line.x2},${line.y2} ${size},${size} 0,${size}`}
              fill="rgba(244, 63, 94, 0.2)"
            />

            {/* Boundary Line */}
            <line
              x1={line.x1}
              y1={line.y1}
              x2={line.x2}
              y2={line.y2}
              stroke="#0f172a"
              strokeWidth="2.5"
            />

            {/* Points (halo indicates log-loss penalty size) */}
            {evaluated.map((pt) => (
              <g key={pt.id}>
                {!pt.isCorrect && (
                  <circle
                    cx={toSvgX(pt.x1)}
                    cy={toSvgY(pt.x2)}
                    r={Math.min(22, 8 + pt.loss * 4)}
                    fill={pt.y === 1 ? 'rgba(14, 165, 233, 0.25)' : 'rgba(244, 63, 94, 0.25)'}
                    stroke={pt.y === 1 ? '#0284c7' : '#e11d48'}
                    strokeWidth="1.5"
                    strokeDasharray="3 3"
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
            ))}
          </svg>

          {/* Sliders to nudge the line */}
          <div className="w-full mt-4 space-y-3 bg-white p-3.5 rounded-lg border border-slate-200">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <label htmlFor="ll-w1" className="font-semibold text-slate-600">
                  Weight 1 (w₁)
                </label>
                <span className="font-mono font-bold">{w1.toFixed(2)}</span>
              </div>
              <input
                id="ll-w1"
                type="range"
                min={-2}
                max={2}
                step={0.05}
                value={w1}
                onChange={(e) => setW1(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <label htmlFor="ll-w2" className="font-semibold text-slate-600">
                  Weight 2 (w₂)
                </label>
                <span className="font-mono font-bold">{w2.toFixed(2)}</span>
              </div>
              <input
                id="ll-w2"
                type="range"
                min={-2}
                max={2}
                step={0.05}
                value={w2}
                onChange={(e) => setW2(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <label htmlFor="ll-b" className="font-semibold text-slate-600">
                  Bias (b)
                </label>
                <span className="font-mono font-bold">{bias.toFixed(2)}</span>
              </div>
              <input
                id="ll-b"
                type="range"
                min={-12}
                max={4}
                step={0.2}
                value={bias}
                onChange={(e) => setBias(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </div>
          </div>
        </div>

        {/* Right: Discrete vs Continuous Error Comparison */}
        <div className="space-y-5">
          {/* Metric Cards */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-[11px] font-bold uppercase text-slate-500">
                Discrete Error
              </div>
              <div className="font-mono text-2xl font-extrabold text-slate-800 mt-1">
                {discreteError} / {POINTS.length}
              </div>
              <div className="text-[11px] text-slate-500 mt-1">
                Counts misclassified points only
              </div>
            </div>

            <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-200">
              <div className="text-[11px] font-bold uppercase text-indigo-700">
                Continuous Log-Loss
              </div>
              <div className="font-mono text-2xl font-extrabold text-indigo-900 mt-1">
                {totalLogLoss.toFixed(3)}
              </div>
              <div className="text-[11px] text-indigo-700/80 mt-1">
                Updates smoothly on every move
              </div>
            </div>
          </div>

          {/* Visual Penalty Sum (Mirrors Video's ERROR = • + • + ⬤ ...) */}
          <div className="p-4 rounded-xl bg-slate-900 text-slate-100 space-y-3">
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              Point-by-Point Penalty Visualization
            </div>

            <div className="flex flex-wrap items-center gap-2 py-2">
              <span className="font-mono text-xs font-bold text-slate-300 mr-1">
                ERROR =
              </span>
              {evaluated.map((pt, idx) => {
                // Scale dot diameter smoothly with log-loss
                const diameter = Math.min(28, Math.max(8, 8 + pt.loss * 7));
                return (
                  <React.Fragment key={pt.id}>
                    <div
                      title={`Point ${pt.id}: loss = ${pt.loss.toFixed(3)}`}
                      style={{ width: diameter, height: diameter }}
                      className={`rounded-full transition-all duration-200 ${
                        pt.y === 1 ? 'bg-sky-400' : 'bg-rose-400'
                      }`}
                    />
                    {idx < evaluated.length - 1 && (
                      <span className="text-slate-500 font-mono text-xs">+</span>
                    )}
                  </React.Fragment>
                );
              })}
            </div>

            <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-800 font-mono text-[11px]">
              {evaluated.map((pt) => (
                <div
                  key={pt.id}
                  className="flex items-center justify-between px-2 py-1 rounded bg-slate-800/70"
                >
                  <span className={pt.y === 1 ? 'text-sky-400' : 'text-rose-400'}>
                    P{pt.id}
                  </span>
                  <span className="text-slate-200">{pt.loss.toFixed(2)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Gradient Descent Conditions */}
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 space-y-1.5">
            <div className="font-bold uppercase text-[11px] text-emerald-800">
              Why Log-Loss Enables Gradient Descent
            </div>
            <p>
              • <strong>Continuous:</strong> Small nudges to the boundary always change the total error, even if the discrete error count stays flat.
            </p>
            <p>
              • <strong>Differentiable:</strong> We can compute the slope (gradient) to know which direction reduces the error.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogLossError;