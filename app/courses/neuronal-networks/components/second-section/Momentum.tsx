import React, { useState } from 'react';

interface StepState {
  step: number;
  x: number;
  velocity: number;
  error: number;
}

// Error landscape on x in [0, 8]:
// - High left slope at x = 0.9 (E ≈ 3.8)
// - Shallow local minimum near x ≈ 2.4 (E ≈ 1.55)
// - "Hump" near x ≈ 3.9 (E ≈ 1.78)
// - Deep global minimum near x ≈ 5.8 (E ≈ 0.30)
const errorLandscape = (x: number): number =>
  0.18 * Math.pow(x - 4.5, 2) +
  0.55 * Math.cos(1.8 * (x - 4.0)) -
  0.65 * Math.exp(-Math.pow((x - 5.9) / 1.0, 2)) +
  1.2;

const errorDeriv = (x: number): number => {
  const h = 1e-4;
  return (errorLandscape(x + h) - errorLandscape(x - h)) / (2 * h);
};

const START_X = 0.9;

export const Momentum: React.FC = () => {
  const [beta, setBeta] = useState<number>(0.85);
  const [lr, setLr] = useState<number>(0.12);
  const [history, setHistory] = useState<StepState[]>([
    { step: 0, x: START_X, velocity: 0, error: errorLandscape(START_X) },
  ]);

  const latest = history[history.length - 1];
  const currentSlope = errorDeriv(latest.x);

  const resetWithBeta = (nextBeta: number) => {
    setBeta(nextBeta);
    setHistory([
      { step: 0, x: START_X, velocity: 0, error: errorLandscape(START_X) },
    ]);
  };

  const handleReset = () => {
    setHistory([
      { step: 0, x: START_X, velocity: 0, error: errorLandscape(START_X) },
    ]);
  };

  const runSteps = (count: number) => {
    const nextHistory = [...history];
    let curr = nextHistory[nextHistory.length - 1];

    for (let i = 0; i < count; i++) {
      const grad = errorDeriv(curr.x);
      // Momentum update: v_n = -α * grad + β * v_{n-1}
      const nextVel = -lr * grad + beta * curr.velocity;
      const nextX = Math.min(Math.max(curr.x + nextVel, 0.2), 7.8);

      curr = {
        step: curr.step + 1,
        x: nextX,
        velocity: nextVel,
        error: errorLandscape(nextX),
      };
      nextHistory.push(curr);
    }

    setHistory(nextHistory.slice(-60));
  };

  // Determine where the ball settled
  const isSettled = Math.abs(latest.velocity) < 0.015 && Math.abs(currentSlope) < 0.15 && latest.step > 2;
  const inGlobalMin = latest.x > 4.6 && latest.x < 6.8 && isSettled;
  const trappedInLocalMin = latest.x < 3.4 && isSettled;

  // SVG plot geometry
  const svgW = 480;
  const svgH = 230;
  const padL = 42;
  const padR = 20;
  const padT = 20;
  const padB = 30;

  const toSvgX = (x: number) => padL + (x / 8) * (svgW - padL - padR);
  const toSvgY = (err: number) =>
    svgH - padB - (Math.min(Math.max(err, 0), 4.2) / 4.2) * (svgH - padT - padB);

  const curvePoints = Array.from({ length: 140 }, (_, i) => {
    const x = (i / 139) * 8;
    return `${toSvgX(x).toFixed(1)},${toSvgY(errorLandscape(x)).toFixed(1)}`;
  }).join(' ');

  // Decay weights for the last 5 steps: 1, β, β², β³, β⁴
  const decayTerms = [0, 1, 2, 3, 4].map((k) => ({
    k,
    label: k === 0 ? 'step(n)' : `step(n−${k})`,
    powerLabel: k === 0 ? '1' : k === 1 ? 'β' : `β^${k}`,
    weight: Math.pow(beta, k),
  }));

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header & Presets */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Momentum</h2>
          <p className="text-sm text-slate-500 mt-1">
            Use a weighted average of previous steps (<span className="font-mono font-semibold text-slate-700">β ∈ [0, 1]</span>) to roll over local-minimum humps and reach the global minimum.
          </p>
        </div>

        <div className="flex gap-1.5 bg-slate-100 p-1 rounded-lg self-start sm:self-auto">
          <button
            onClick={() => resetWithBeta(0)}
            className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer ${
              beta === 0
                ? 'bg-rose-600 text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            No Momentum (β = 0)
          </button>
          <button
            onClick={() => resetWithBeta(0.85)}
            className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer ${
              beta > 0
                ? 'bg-emerald-600 text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            With Momentum (β = 0.85)
          </button>
        </div>
      </div>

      {/* Main Grid: Error Landscape + Weighted History & Controls */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Left: Landscape SVG */}
        <div className="md:col-span-7 bg-slate-50 rounded-xl border border-slate-200 p-4 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold uppercase tracking-wider text-slate-500">
              Rolling Over the Hump
            </span>
            <span
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                inGlobalMin
                  ? 'bg-emerald-100 text-emerald-800'
                  : trappedInLocalMin
                  ? 'bg-rose-100 text-rose-800'
                  : 'bg-sky-100 text-sky-800'
              }`}
            >
              {inGlobalMin
                ? 'Global Minimum Reached!'
                : trappedInLocalMin
                ? 'Trapped in Local Minimum'
                : `Step ${latest.step} • Rolling`}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            className="w-full h-auto bg-slate-900 rounded-lg border border-slate-700"
            aria-label="Momentum rolling over a local minimum hump to reach the global minimum"
          >
            {/* Axes */}
            <line
              x1={padL}
              y1={svgH - padB}
              x2={svgW - padR}
              y2={svgH - padB}
              stroke="#475569"
              strokeWidth="1.5"
            />
            <line
              x1={padL}
              y1={svgH - padB}
              x2={padL}
              y2={padT}
              stroke="#475569"
              strokeWidth="1.5"
            />

            {/* Reference markers matching the lesson's red/green dots */}
            <circle
              cx={toSvgX(2.42)}
              cy={toSvgY(errorLandscape(2.42))}
              r={4}
              fill="#fb7185"
              fillOpacity="0.8"
            />
            <text
              x={toSvgX(2.42)}
              y={toSvgY(errorLandscape(2.42)) + 16}
              textAnchor="middle"
              className="text-[9px] font-bold fill-rose-400"
            >
              Local Min
            </text>

            <circle
              cx={toSvgX(5.82)}
              cy={toSvgY(errorLandscape(5.82))}
              r={4}
              fill="#34d399"
              fillOpacity="0.9"
            />
            <text
              x={toSvgX(5.82)}
              y={toSvgY(errorLandscape(5.82)) + 16}
              textAnchor="middle"
              className="text-[9px] font-bold fill-emerald-400"
            >
              Global Min
            </text>

            {/* Error Curve */}
            <polyline
              fill="none"
              stroke="#e2e8f0"
              strokeWidth="2.5"
              points={curvePoints}
            />

            {/* Motion Trail */}
            {history.length > 1 && (
              <polyline
                fill="none"
                stroke={beta > 0 ? '#34d399' : '#fb7185'}
                strokeWidth="2.2"
                strokeOpacity="0.8"
                strokeDasharray="3 2"
                points={history
                  .map((h) => `${toSvgX(h.x).toFixed(1)},${toSvgY(h.error).toFixed(1)}`)
                  .join(' ')}
              />
            )}

            {/* Current Ball Position */}
            <circle
              cx={toSvgX(latest.x)}
              cy={toSvgY(latest.error)}
              r={6.5}
              fill={beta > 0 ? '#34d399' : '#fb7185'}
              stroke="#ffffff"
              strokeWidth="2"
            />

            {/* Axis Labels */}
            <text
              x={padL - 8}
              y={padT + 8}
              textAnchor="end"
              className="text-[9px] font-bold fill-slate-400"
            >
              Error
            </text>
            <text
              x={svgW / 2}
              y={svgH - 7}
              textAnchor="middle"
              className="text-[10px] font-bold fill-slate-400"
            >
              Weight (w)
            </text>
          </svg>

          {/* Step Controls */}
          <div className="grid grid-cols-3 gap-2 pt-1">
            <button
              onClick={() => runSteps(1)}
              className="py-2 px-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-800 text-xs font-bold rounded-lg border border-indigo-200 transition-colors cursor-pointer"
            >
              +1 Step
            </button>
            <button
              onClick={() => runSteps(25)}
              className="py-2 px-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
            >
              Run +25 Steps
            </button>
            <button
              onClick={handleReset}
              className="py-2 px-2 bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold rounded-lg border border-slate-300 transition-colors cursor-pointer"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Right: Sliders + Weighted Average Breakdown */}
        <div className="md:col-span-5 space-y-4">
          {/* Sliders */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-semibold text-slate-600">
                  Momentum Constant (β)
                </span>
                <span className="font-mono font-bold text-indigo-700">
                  {beta.toFixed(2)}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={0.95}
                step={0.05}
                value={beta}
                onChange={(e) => resetWithBeta(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-semibold text-slate-600">
                  Learning Rate (α)
                </span>
                <span className="font-mono font-bold text-slate-800">
                  {lr.toFixed(2)}
                </span>
              </div>
              <input
                type="range"
                min={0.04}
                max={0.22}
                step={0.01}
                value={lr}
                onChange={(e) => {
                  setLr(Number(e.target.value));
                  handleReset();
                }}
                className="w-full accent-indigo-600"
              />
            </div>
          </div>

          {/* Weighted Average of Previous Steps */}
          <div className="p-4 rounded-xl bg-slate-900 text-slate-100 space-y-3">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Weighted Average of Previous Steps
            </div>
            <div className="font-mono text-[11px] text-sky-300">
              step(n) + β·step(n−1) + β²·step(n−2) + …
            </div>

            <div className="space-y-1.5 pt-1">
              {decayTerms.map((term) => (
                <div key={term.k} className="space-y-0.5">
                  <div className="flex justify-between font-mono text-[11px]">
                    <span className="text-slate-300">
                      {term.powerLabel} · {term.label}
                    </span>
                    <span className="font-bold text-emerald-400">
                      ×{term.weight.toFixed(3)}
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-indigo-400 rounded-full transition-all"
                      style={{ width: `${term.weight * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Status Takeaway Banner */}
      <div
        className={`p-4 rounded-xl border text-xs sm:text-sm leading-relaxed ${
          inGlobalMin
            ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
            : trappedInLocalMin
            ? 'bg-rose-50 border-rose-200 text-rose-950'
            : 'bg-indigo-50 border-indigo-200 text-indigo-950'
        }`}
      >
        {inGlobalMin ? (
          <span>
            <strong>Over the hump!</strong> With <span className="font-mono font-bold">β = {beta.toFixed(2)}</span>, accumulated momentum carried the weights past the local minimum and settled into the deeper <strong>global minimum</strong> (<span className="font-mono font-bold">E = {latest.error.toFixed(2)}</span>).
          </span>
        ) : trappedInLocalMin ? (
          <span>
            <strong>Stuck in the local minimum</strong> (<span className="font-mono font-bold">E = {latest.error.toFixed(2)}</span>). Without enough momentum, the slope flattens out before the ball can climb over the hump. Try increasing <strong>β</strong> to <span className="font-mono font-bold">0.85</span> and running again.
          </span>
        ) : (
          <span>
            <strong>How Momentum Works:</strong> Because <span className="font-mono font-bold">0 &lt; β &lt; 1</span>, raising <span className="font-mono font-bold">β</span> to larger powers shrinks older steps—so recent gradients carry the most weight while still giving enough push to clear small humps.
          </span>
        )}
      </div>
    </div>
  );
};

export default Momentum;