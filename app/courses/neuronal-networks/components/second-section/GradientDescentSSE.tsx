import React, { useState } from 'react';

type LandscapeMode = 'convex' | 'localMin';

interface SamplePoint {
  id: number;
  y: number;
  yHat: number;
}

const INITIAL_SAMPLES: SamplePoint[] = [
  { id: 1, y: 1.0, yHat: 0.8 },
  { id: 2, y: 0.0, yHat: 0.3 },
  { id: 3, y: 1.0, yHat: 0.4 },
];

// Convex curve: f(x) = x^2 on [-3, 3]
const convexF = (x: number) => x * x;
const convexDeriv = (x: number) => 2 * x;

// Non-convex curve matching the lesson's local minimum plot on [0, 2]
// Global min near x ≈ 0.52, Local min near x ≈ 1.56
const localMinF = (x: number) => Math.exp(-0.8 * x) * Math.cos(6 * x);
const localMinDeriv = (x: number) =>
  Math.exp(-0.8 * x) * (-0.8 * Math.cos(6 * x) - 6 * Math.sin(6 * x));

export const GradientDescentSSE: React.FC = () => {
  // Section 1: SSE state
  const [samples, setSamples] = useState<SamplePoint[]>(INITIAL_SAMPLES);

  // Section 2: Landscape & Gradient Descent state
  const [mode, setMode] = useState<LandscapeMode>('localMin');
  const [xPos, setXPos] = useState<number>(1.2);
  const [lr, setLr] = useState<number>(0.03);
  const [trail, setTrail] = useState<number[]>([1.2]);

  // SSE calculation: E = 1/2 * sum((y - yHat)^2)
  const sseTerms = samples.map((s) => {
    const diff = s.y - s.yHat;
    const sq = diff * diff;
    return { ...s, diff, sq };
  });
  const totalSSE = 0.5 * sseTerms.reduce((acc, t) => acc + t.sq, 0);

  const updateYHat = (id: number, val: number) => {
    setSamples((prev) =>
      prev.map((s) => (s.id === id ? { ...s, yHat: val } : s))
    );
  };

  // Active curve helpers
  const domain = mode === 'convex' ? { min: -3, max: 3 } : { min: 0, max: 2 };
  const range = mode === 'convex' ? { min: -1, max: 10 } : { min: -0.8, max: 1.1 };

  const evalF = (x: number) => (mode === 'convex' ? convexF(x) : localMinF(x));
  const evalD = (x: number) =>
    mode === 'convex' ? convexDeriv(x) : localMinDeriv(x);

  const currentY = evalF(xPos);
  const currentSlope = evalD(xPos);

  const switchMode = (next: LandscapeMode) => {
    setMode(next);
    if (next === 'convex') {
      setXPos(2.0);
      setLr(0.15);
      setTrail([2.0]);
    } else {
      setXPos(1.2);
      setLr(0.03);
      setTrail([1.2]);
    }
  };

  const setStart = (x: number) => {
    setXPos(x);
    setTrail([x]);
  };

  const runSteps = (count: number) => {
    let curr = xPos;
    const newTrail = [...trail];
    for (let i = 0; i < count; i++) {
      const grad = evalD(curr);
      curr = curr - lr * grad;
      curr = Math.min(Math.max(curr, domain.min), domain.max);
      newTrail.push(curr);
    }
    setXPos(Number(curr.toFixed(4)));
    setTrail(newTrail.slice(-40));
  };

  // SVG plot geometry
  const svgW = 460;
  const svgH = 240;
  const padL = 42;
  const padR = 20;
  const padT = 18;
  const padB = 30;

  const toSvgX = (x: number) =>
    padL + ((x - domain.min) / (domain.max - domain.min)) * (svgW - padL - padR);
  const toSvgY = (y: number) =>
    svgH - padB - ((y - range.min) / (range.max - range.min)) * (svgH - padT - padB);

  // Curve polyline points
  const curvePoints = Array.from({ length: 120 }, (_, i) => {
    const x = domain.min + (i / 119) * (domain.max - domain.min);
    const y = evalF(x);
    return `${toSvgX(x).toFixed(1)},${toSvgY(y).toFixed(1)}`;
  }).join(' ');

  // Tangent line segment around xPos
  const tangentSpan = mode === 'convex' ? 0.85 : 0.22;
  const tx1 = xPos - tangentSpan;
  const ty1 = currentY - currentSlope * tangentSpan;
  const tx2 = xPos + tangentSpan;
  const ty2 = currentY + currentSlope * tangentSpan;

  const isStuckInLocalMin =
    mode === 'localMin' && xPos > 1.35 && Math.abs(currentSlope) < 0.25;
  const isAtGlobalMin =
    mode === 'localMin'
      ? xPos > 0.35 && xPos < 0.7 && Math.abs(currentSlope) < 0.25
      : Math.abs(xPos) < 0.1;

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900">
          Gradient Descent with Squared Errors
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Measure prediction error with Sum of Squared Errors (SSE), follow the negative gradient downhill, and watch out for local minima.
        </p>
      </div>

      {/* SECTION 1: Sum of Squared Errors (SSE) */}
      <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              1. Sum of Squared Errors (SSE)
            </h3>
            <p className="text-xs text-slate-500">
              Squaring keeps errors positive and penalizes large mistakes much more than small ones.
            </p>
          </div>
          <div className="px-3.5 py-1.5 rounded-lg bg-slate-900 text-slate-100 font-mono text-xs font-bold self-start sm:self-auto">
            E = ½ Σ (y − ŷ)² ={' '}
            <span className="text-emerald-400">{totalSSE.toFixed(4)}</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {sseTerms.map((pt) => (
            <div
              key={pt.id}
              className="p-3.5 rounded-xl bg-white border border-slate-200 space-y-2"
            >
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-slate-700">
                  Point #{pt.id} (y = {pt.y.toFixed(1)})
                </span>
                <span className="font-mono font-bold text-indigo-700">
                  ŷ = {pt.yHat.toFixed(2)}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={pt.yHat}
                onChange={(e) => updateYHat(pt.id, Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
              <div className="flex justify-between font-mono text-[11px] text-slate-500">
                <span>y − ŷ = {pt.diff.toFixed(2)}</span>
                <span className="font-bold text-rose-600">
                  (y − ŷ)² = {pt.sq.toFixed(3)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* SECTION 2: Interactive Error Landscape & Local Minima */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              2. Stepping Down the Gradient &amp; Local Minima
            </h3>
            <p className="text-xs text-slate-500">
              Compare a simple convex bowl (<span className="font-mono">x²</span>) with a non-convex curve that has a local minimum trap.
            </p>
          </div>

          <div className="flex gap-1 bg-slate-100 p-1 rounded-lg self-start sm:self-auto">
            <button
              onClick={() => switchMode('convex')}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer ${
                mode === 'convex'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Slope of x²
            </button>
            <button
              onClick={() => switchMode('localMin')}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer ${
                mode === 'localMin'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Local Minimum Caveat
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          {/* SVG Graph */}
          <div className="md:col-span-7 bg-slate-50 rounded-xl border border-slate-200 p-4 flex flex-col items-center">
            <svg
              viewBox={`0 0 ${svgW} ${svgH}`}
              className="w-full h-auto bg-white rounded-lg border border-slate-200"
              aria-label="Gradient Descent Error Landscape"
            >
              {/* Zero horizontal axis */}
              <line
                x1={padL}
                y1={toSvgY(0)}
                x2={svgW - padR}
                y2={toSvgY(0)}
                stroke="#e2e8f0"
                strokeWidth="1.5"
              />

              {/* Error Curve */}
              <polyline
                fill="none"
                stroke="#06b6d4"
                strokeWidth="2.5"
                points={curvePoints}
              />

              {/* Tangent Line at xPos */}
              <line
                x1={toSvgX(tx1)}
                y1={toSvgY(ty1)}
                x2={toSvgX(tx2)}
                y2={toSvgY(ty2)}
                stroke="#f59e0b"
                strokeWidth="2"
                strokeDasharray="4 3"
              />

              {/* Step Trail */}
              {trail.map((tx, idx) => (
                <circle
                  key={idx}
                  cx={toSvgX(tx)}
                  cy={toSvgY(evalF(tx))}
                  r={idx === trail.length - 1 ? 6 : 3}
                  className={
                    idx === trail.length - 1
                      ? 'fill-indigo-600 stroke-white'
                      : 'fill-indigo-300'
                  }
                  strokeWidth={idx === trail.length - 1 ? 2 : 0}
                />
              ))}

              {/* Axis labels */}
              <text x={padL} y={svgH - 8} className="text-[10px] font-mono fill-slate-400">
                {domain.min.toFixed(1)}
              </text>
              <text
                x={svgW - padR}
                y={svgH - 8}
                textAnchor="end"
                className="text-[10px] font-mono fill-slate-400"
              >
                {domain.max.toFixed(1)}
              </text>
              <text x={svgW / 2} y={svgH - 8} textAnchor="middle" className="text-[10px] font-bold fill-slate-500">
                Weight (x)
              </text>
            </svg>

            <div className="w-full mt-2.5 flex justify-between text-[11px] text-slate-500 px-1">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-0.5 bg-amber-500 inline-block" /> Tangent (slope f&apos;(x))
              </span>
              <span className="font-mono text-indigo-700 font-semibold">
                Steps taken: {trail.length - 1}
              </span>
            </div>
          </div>

          {/* Controls & Live Readout */}
          <div className="md:col-span-5 space-y-4">
            {/* Presets */}
            <div className="flex flex-wrap gap-1.5">
              {mode === 'convex' ? (
                <>
                  <button
                    onClick={() => setStart(2.0)}
                    className="px-2.5 py-1.5 text-xs font-semibold rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
                  >
                    Lesson Point (x = 2)
                  </button>
                  <button
                    onClick={() => setStart(-2.5)}
                    className="px-2.5 py-1.5 text-xs font-semibold rounded-md bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
                  >
                    Start Left (x = −2.5)
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => setStart(1.2)}
                    className="px-2.5 py-1.5 text-xs font-semibold rounded-md bg-amber-100 hover:bg-amber-200 text-amber-900 cursor-pointer"
                  >
                    Start Right (x = 1.2 → Local Min)
                  </button>
                  <button
                    onClick={() => setStart(0.15)}
                    className="px-2.5 py-1.5 text-xs font-semibold rounded-md bg-emerald-100 hover:bg-emerald-200 text-emerald-900 cursor-pointer"
                  >
                    Start Left (x = 0.15 → Global Min)
                  </button>
                </>
              )}
            </div>

            {/* Sliders */}
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-semibold text-slate-600">Current Position (x)</span>
                  <span className="font-mono font-bold text-indigo-700">{xPos.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={domain.min}
                  max={domain.max}
                  step={0.05}
                  value={xPos}
                  onChange={(e) => setStart(Number(e.target.value))}
                  className="w-full accent-indigo-600"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-semibold text-slate-600">Learning Rate (α)</span>
                  <span className="font-mono font-bold text-slate-800">{lr.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={0.01}
                  max={mode === 'convex' ? 0.4 : 0.08}
                  step={0.01}
                  value={lr}
                  onChange={(e) => setLr(Number(e.target.value))}
                  className="w-full accent-indigo-600"
                />
              </div>
            </div>

            {/* Step Buttons */}
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => runSteps(1)}
                className="py-2 px-3 rounded-lg bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-800 text-xs font-bold transition-colors cursor-pointer"
              >
                +1 GD Step
              </button>
              <button
                onClick={() => runSteps(15)}
                className="py-2 px-3 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-colors cursor-pointer"
              >
                Run +15 Steps
              </button>
            </div>

            {/* Live Math Readout */}
            <div className="p-3.5 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs space-y-1">
              <div className="flex justify-between">
                <span className="text-slate-400">Error f(x):</span>
                <span className="font-bold text-sky-400">{currentY.toFixed(3)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Slope f&apos;(x):</span>
                <span className="font-bold text-amber-400">{currentSlope.toFixed(3)}</span>
              </div>
              <div className="flex justify-between pt-1 border-t border-slate-800">
                <span className="text-slate-400">Next x = x − α·f&apos;(x):</span>
                <span className="font-bold text-emerald-400">
                  {(xPos - lr * currentSlope).toFixed(3)}
                </span>
              </div>
            </div>

            {/* Status Banner */}
            {isStuckInLocalMin && (
              <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900">
                <strong>Trapped in a local minimum!</strong> The slope is near 0, so standard gradient descent stops here—even though a lower global minimum exists around <span className="font-mono font-bold">x ≈ 0.5</span>. Techniques like <strong>momentum</strong> help escape this.
              </div>
            )}
            {isAtGlobalMin && (
              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-900">
                <strong>Global minimum reached!</strong> The gradient is near 0 at the lowest possible error on this curve.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GradientDescentSSE;