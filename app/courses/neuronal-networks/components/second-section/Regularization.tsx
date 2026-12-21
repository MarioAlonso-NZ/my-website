import React, { useState } from 'react';

type RegType = 'none' | 'l1' | 'l2';

const sigmoid = (z: number): number => 1 / (1 + Math.exp(-z));

// Two-point dataset from the lesson: (1, 1) -> y=1 (Blue), (-1, -1) -> y=0 (Red)
const POINTS = [
  { x1: 1, x2: 1, y: 1 as const },
  { x1: -1, x2: -1, y: 0 as const },
];

const computeMetrics = (k: number, regType: RegType, lambda: number) => {
  const w1 = k;
  const w2 = k;
  const eps = 1e-12;

  // Average binary cross-entropy loss across the 2 points
  let ceSum = 0;
  for (const pt of POINTS) {
    const z = w1 * pt.x1 + w2 * pt.x2;
    const yHat = Math.min(Math.max(sigmoid(z), eps), 1 - eps);
    ceSum -= pt.y * Math.log(yHat) + (1 - pt.y) * Math.log(1 - yHat);
  }
  const crossEntropy = ceSum / POINTS.length;

  // Regularization penalty
  const penalty =
    regType === 'none'
      ? 0
      : regType === 'l1'
      ? lambda * (Math.abs(w1) + Math.abs(w2))
      : lambda * (w1 * w1 + w2 * w2);

  // Prediction & gradient at (1, 1)
  const zPos = w1 * 1 + w2 * 1;
  const yHatPos = sigmoid(zPos);
  const gradPos = yHatPos * (1 - yHatPos);

  return {
    w1,
    w2,
    crossEntropy,
    penalty,
    totalError: crossEntropy + penalty,
    yHatPos,
    gradPos,
  };
};

export const Regularization: React.FC = () => {
  const [scaleK, setScaleK] = useState<number>(1);
  const [regType, setRegType] = useState<RegType>('l2');
  const [lambda, setLambda] = useState<number>(0.05);

  const active = computeMetrics(scaleK, regType, lambda);
  const sol1 = computeMetrics(1, regType, lambda);
  const sol2 = computeMetrics(10, regType, lambda);

  // SVG Sigmoid Steepness Curve
  const svgW = 420;
  const svgH = 190;
  const padL = 38;
  const padR = 18;
  const padT = 18;
  const padB = 28;

  const toSvgX = (z: number) => padL + ((z + 4) / 8) * (svgW - padL - padR);
  const toSvgY = (p: number) => svgH - padB - p * (svgH - padT - padB);

  const buildSigmoidPath = (k: number) =>
    Array.from({ length: 120 }, (_, i) => {
      const z = -4 + (i / 119) * 8;
      const p = sigmoid(k * z);
      return `${toSvgX(z).toFixed(1)},${toSvgY(p).toFixed(1)}`;
    }).join(' ');

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Regularization (L1 vs. L2)
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Large weights lower raw cross-entropy but make the sigmoid too steep for gradient descent. Penalize large weights to prevent overfitting.
          </p>
        </div>

        {/* Quick Solution Presets */}
        <div className="flex gap-1.5 bg-slate-100 p-1 rounded-lg self-start sm:self-auto">
          <button
            onClick={() => setScaleK(1)}
            className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer ${
              scaleK === 1
                ? 'bg-sky-600 text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Sol 1: x₁ + x₂
          </button>
          <button
            onClick={() => setScaleK(10)}
            className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer ${
              scaleK === 10
                ? 'bg-rose-600 text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Sol 2: 10x₁ + 10x₂
          </button>
        </div>
      </div>

      {/* Top Grid: Sigmoid Steepness Visualizer + Controls */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Left: Activation Steepness Plot */}
        <div className="md:col-span-7 bg-slate-50 rounded-xl border border-slate-200 p-4 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold uppercase tracking-wider text-slate-500">
              Activation Function: σ({scaleK}·z)
            </span>
            <span
              className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
                scaleK <= 2.5
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-rose-100 text-rose-800'
              }`}
            >
              {scaleK <= 2.5 ? 'Good Slope for GD' : 'Too Steep / Overconfident'}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            className="w-full h-auto bg-slate-900 rounded-lg border border-slate-700"
            aria-label="Sigmoid activation steepness comparison"
          >
            {/* Reference axes */}
            <line
              x1={toSvgX(0)}
              y1={padT}
              x2={toSvgX(0)}
              y2={svgH - padB}
              stroke="#334155"
              strokeWidth="1.5"
            />
            <line
              x1={padL}
              y1={toSvgY(0.5)}
              x2={svgW - padR}
              y2={toSvgY(0.5)}
              stroke="#334155"
              strokeWidth="1"
              strokeDasharray="4 3"
            />

            {/* Baseline k=1 ghost curve */}
            <polyline
              fill="none"
              stroke="#38bdf8"
              strokeWidth="1.5"
              strokeOpacity="0.35"
              strokeDasharray="4 4"
              points={buildSigmoidPath(1)}
            />

            {/* Active sigmoid curve */}
            <polyline
              fill="none"
              stroke={scaleK <= 2.5 ? '#38bdf8' : '#fb7185'}
              strokeWidth="2.8"
              points={buildSigmoidPath(scaleK)}
            />

            {/* Point (1,1) -> z_base = 2 */}
            <circle
              cx={toSvgX(2)}
              cy={toSvgY(active.yHatPos)}
              r={5.5}
              fill="#34d399"
              stroke="#ffffff"
              strokeWidth="2"
            />
            <text
              x={toSvgX(2) - 8}
              y={toSvgY(active.yHatPos) + 16}
              textAnchor="end"
              className="text-[10px] font-mono fill-emerald-300 font-bold"
            >
              (1,1) → ŷ={active.yHatPos.toFixed(4)}
            </text>

            {/* Y labels */}
            <text x={padL - 8} y={toSvgY(1) + 3} textAnchor="end" className="text-[9px] font-mono fill-slate-400">
              1.0
            </text>
            <text x={padL - 8} y={toSvgY(0.5) + 3} textAnchor="end" className="text-[9px] font-mono fill-slate-400">
              0.5
            </text>
            <text x={padL - 8} y={toSvgY(0) + 3} textAnchor="end" className="text-[9px] font-mono fill-slate-400">
              0.0
            </text>
            <text x={svgW / 2} y={svgH - 6} textAnchor="middle" className="text-[10px] font-bold fill-slate-400">
              Linear Score (x₁ + x₂)
            </text>
          </svg>

          {/* Weight Scale Slider */}
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="font-semibold text-slate-600">
                Weight Scale (w₁ = w₂ = k)
              </span>
              <span className="font-mono font-bold text-indigo-700">
                k = {scaleK.toFixed(1)}
              </span>
            </div>
            <input
              type="range"
              min={0.5}
              max={10}
              step={0.5}
              value={scaleK}
              onChange={(e) => setScaleK(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
          </div>
        </div>

        {/* Right: Regularization Controls & Live Error Breakdown */}
        <div className="md:col-span-5 space-y-4">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Penalty Type &amp; Strength (λ)
            </div>

            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  { id: 'none', label: 'None' },
                  { id: 'l1', label: 'L1 (|w|)' },
                  { id: 'l2', label: 'L2 (w²)' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => setRegType(opt.id)}
                  className={`py-1.5 px-2 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                    regType === opt.id
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-100'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {regType !== 'none' && (
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-semibold text-slate-600">
                    Regularization Constant (λ)
                  </span>
                  <span className="font-mono font-bold text-indigo-700">
                    {lambda.toFixed(2)}
                  </span>
                </div>
                <input
                  type="range"
                  min={0.01}
                  max={0.2}
                  step={0.01}
                  value={lambda}
                  onChange={(e) => setLambda(Number(e.target.value))}
                  className="w-full accent-indigo-600"
                />
              </div>
            )}
          </div>

          {/* Live Readout for Active k */}
          <div className="p-4 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs space-y-2">
            <div className="text-[10px] font-sans font-bold uppercase tracking-wider text-slate-400">
              Active Model ({scaleK}x₁ + {scaleK}x₂ = 0)
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Cross-Entropy Loss:</span>
              <span className="text-sky-400 font-bold">
                {active.crossEntropy.toFixed(4)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">
                {regType === 'none'
                  ? 'Penalty:'
                  : regType === 'l1'
                  ? 'L1 Penalty λ(|w₁|+|w₂|):'
                  : 'L2 Penalty λ(w₁²+w₂²):'}
              </span>
              <span className="text-amber-400 font-bold">
                +{active.penalty.toFixed(4)}
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t border-slate-800 text-sm">
              <span className="text-white font-bold">Total Error:</span>
              <span className="text-emerald-400 font-extrabold">
                {active.totalError.toFixed(4)}
              </span>
            </div>
            <div className="flex justify-between text-[11px] text-slate-400 pt-1">
              <span>Sigmoid Gradient σ&apos;(z) at (1,1):</span>
              <span
                className={
                  active.gradPos < 0.005 ? 'text-rose-400 font-bold' : 'text-slate-200'
                }
              >
                {active.gradPos.toExponential(2)}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Solution 1 vs Solution 2 Head-to-Head */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div
          className={`p-4 rounded-xl border ${
            sol1.totalError <= sol2.totalError
              ? 'bg-emerald-50 border-emerald-200'
              : 'bg-slate-50 border-slate-200'
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="font-mono text-xs font-bold text-slate-900">
              Solution 1: x₁ + x₂ = 0
            </span>
            {sol1.totalError <= sol2.totalError && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-200 text-emerald-900">
                Lower Total Error
              </span>
            )}
          </div>
          <div className="font-mono text-xs text-slate-600">
            CE: {sol1.crossEntropy.toFixed(4)} + Penalty: {sol1.penalty.toFixed(4)} ={' '}
            <strong className="text-slate-900">{sol1.totalError.toFixed(4)}</strong>
          </div>
        </div>

        <div
          className={`p-4 rounded-xl border ${
            sol2.totalError < sol1.totalError
              ? 'bg-emerald-50 border-emerald-200'
              : 'bg-rose-50/60 border-rose-200'
          }`}
        >
          <div className="flex items-center justify-between mb-1">
            <span className="font-mono text-xs font-bold text-slate-900">
              Solution 2: 10x₁ + 10x₂ = 0
            </span>
            {sol2.totalError < sol1.totalError && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-200 text-emerald-900">
                Lower Total Error
              </span>
            )}
          </div>
          <div className="font-mono text-xs text-slate-600">
            CE: {sol2.crossEntropy.toFixed(4)} + Penalty: {sol2.penalty.toFixed(4)} ={' '}
            <strong className="text-slate-900">{sol2.totalError.toFixed(4)}</strong>
          </div>
        </div>
      </div>

      {/* L1 vs L2 Guidelines */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
          <div className="font-bold text-slate-900">
            L1 Regularization: + λ(|w₁| + … + |wₙ|)
          </div>
          <p className="text-slate-600 leading-relaxed">
            Produces <strong>sparse vectors</strong> by driving small weights all the way to zero. Great for <strong>feature selection</strong> when you have hundreds of features.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-indigo-50/60 border border-indigo-200 space-y-1.5">
          <div className="font-bold text-indigo-950">
            L2 Regularization: + λ(w₁² + … + wₙ²)
          </div>
          <p className="text-indigo-950/80 leading-relaxed">
            Keeps all weights <strong>homogeneously small</strong> rather than zeroing them out. Generally gives better results for training neural networks.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Regularization;