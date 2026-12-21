import React, { useState } from 'react';

interface Runner {
  id: number;
  startX: number;
  x: number;
  trail: number[];
  color: string;
}

const RUNNER_COLORS = [
  '#38bdf8', // sky
  '#fb7185', // rose
  '#fbbf24', // amber
  '#a78bfa', // violet
  '#34d399', // emerald
  '#f472b6', // pink
];

// Multi-valley error landscape on x in [0, 10]:
// - Left local minimum near x ≈ 1.45 (E ≈ 1.15)
// - Center-right GLOBAL minimum near x ≈ 5.85 (E ≈ 0.25)
// - Far-right local minimum near x ≈ 8.85 (E ≈ 1.25)
const errorLandscape = (x: number): number =>
  1.8 +
  0.75 * Math.sin(1.4 * x - 0.5) +
  0.55 * Math.cos(0.75 * x + 0.3) -
  0.85 * Math.exp(-Math.pow((x - 5.85) / 1.15, 2));

// Numerical derivative dE/dx for clean, exact gradient descent
const errorDerivative = (x: number): number => {
  const h = 1e-4;
  return (errorLandscape(x + h) - errorLandscape(x - h)) / (2 * h);
};

const classifyMinimum = (x: number, slope: number): 'global' | 'local' | 'descending' => {
  if (Math.abs(slope) > 0.12) return 'descending';
  return x > 4.6 && x < 7.0 ? 'global' : 'local';
};

const createSingleRunner = (startX: number): Runner => ({
  id: 1,
  startX,
  x: startX,
  trail: [startX],
  color: RUNNER_COLORS[0],
});

export const LocalMinimaRandomRestart: React.FC = () => {
  const [runners, setRunners] = useState<Runner[]>([createSingleRunner(2.6)]);
  const [numRestarts, setNumRestarts] = useState<number>(5);
  const [lr, setLr] = useState<number>(0.18);
  const [steps, setSteps] = useState<number>(0);

  // Best runner (lowest current error)
  const bestRunner = runners.reduce((best, r) =>
    errorLandscape(r.x) < errorLandscape(best.x) ? r : best
  );
  const bestError = errorLandscape(bestRunner.x);
  const bestStatus = classifyMinimum(bestRunner.x, errorDerivative(bestRunner.x));

  const runGradientDescent = (count: number) => {
    setRunners((prev) =>
      prev.map((runner) => {
        let curr = runner.x;
        const nextTrail = [...runner.trail];
        for (let i = 0; i < count; i++) {
          const grad = errorDerivative(curr);
          curr = Math.min(Math.max(curr - lr * grad, 0.2), 9.8);
          nextTrail.push(curr);
        }
        return {
          ...runner,
          x: curr,
          trail: nextTrail.slice(-30),
        };
      })
    );
    setSteps((prev) => prev + count);
  };

  const handleSingleStart = (startX: number) => {
    setRunners([createSingleRunner(startX)]);
    setSteps(0);
  };

  const handleRandomRestart = () => {
    const fresh: Runner[] = Array.from({ length: numRestarts }, (_, idx) => {
      const rx = Number((0.5 + Math.random() * 9.0).toFixed(2));
      return {
        id: idx + 1,
        startX: rx,
        x: rx,
        trail: [rx],
        color: RUNNER_COLORS[idx % RUNNER_COLORS.length],
      };
    });
    setRunners(fresh);
    setSteps(0);
  };

  // SVG plot geometry
  const svgW = 540;
  const svgH = 240;
  const padL = 42;
  const padR = 20;
  const padT = 22;
  const padB = 30;

  const toSvgX = (x: number) => padL + (x / 10) * (svgW - padL - padR);
  const toSvgY = (err: number) =>
    svgH - padB - (Math.min(Math.max(err, 0), 3.3) / 3.3) * (svgH - padT - padB);

  const curvePoints = Array.from({ length: 160 }, (_, i) => {
    const x = (i / 159) * 10;
    return `${toSvgX(x).toFixed(1)},${toSvgY(errorLandscape(x)).toFixed(1)}`;
  }).join(' ');

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Local Minima &amp; Random Restart
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Gradient descent can get trapped in a nearby valley. Restarting from multiple random points boosts the odds of reaching the <strong>global minimum</strong>.
          </p>
        </div>

        <button
          onClick={handleRandomRestart}
          className="px-4 py-2 text-xs font-bold rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white transition-colors cursor-pointer self-start sm:self-auto"
        >
          Random Restart ({numRestarts} Starts)
        </button>
      </div>

      {/* Landscape SVG */}
      <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold uppercase tracking-wider text-slate-500">
            Error Landscape (The Himal-AI-as)
          </span>
          <span className="font-mono font-semibold text-indigo-700">
            Active Starts: {runners.length} • Steps: {steps}
          </span>
        </div>

        <svg
          viewBox={`0 0 ${svgW} ${svgH}`}
          className="w-full h-auto bg-slate-900 rounded-lg border border-slate-700"
          aria-label="Error landscape showing local minima and global minimum"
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

          {/* Subtle Valley Labels */}
          <text
            x={toSvgX(1.45)}
            y={toSvgY(errorLandscape(1.45)) + 16}
            textAnchor="middle"
            className="text-[9px] font-bold fill-amber-400/80"
          >
            Local Min
          </text>
          <text
            x={toSvgX(5.85)}
            y={toSvgY(errorLandscape(5.85)) + 16}
            textAnchor="middle"
            className="text-[9px] font-bold fill-emerald-400"
          >
            Global Min
          </text>
          <text
            x={toSvgX(8.85)}
            y={toSvgY(errorLandscape(8.85)) + 16}
            textAnchor="middle"
            className="text-[9px] font-bold fill-amber-400/80"
          >
            Local Min
          </text>

          {/* Error Curve */}
          <polyline
            fill="none"
            stroke="#e2e8f0"
            strokeWidth="2.5"
            points={curvePoints}
          />

          {/* Runner Trails & Current Markers */}
          {runners.map((r) => {
            const isBest = r.id === bestRunner.id && runners.length > 1;
            const cx = toSvgX(r.x);
            const cy = toSvgY(errorLandscape(r.x));
            return (
              <g key={r.id}>
                {/* Trail */}
                {r.trail.length > 1 && (
                  <polyline
                    fill="none"
                    stroke={r.color}
                    strokeWidth="2"
                    strokeOpacity="0.65"
                    strokeDasharray="3 2"
                    points={r.trail
                      .map((tx) => `${toSvgX(tx).toFixed(1)},${toSvgY(errorLandscape(tx)).toFixed(1)}`)
                      .join(' ')}
                  />
                )}
                {/* Start marker */}
                <circle
                  cx={toSvgX(r.startX)}
                  cy={toSvgY(errorLandscape(r.startX))}
                  r={3.5}
                  fill={r.color}
                  fillOpacity="0.45"
                />
                {/* Best-runner halo */}
                {isBest && (
                  <circle
                    cx={cx}
                    cy={cy}
                    r={10}
                    fill="none"
                    stroke="#34d399"
                    strokeWidth="2"
                  />
                )}
                {/* Current position */}
                <circle
                  cx={cx}
                  cy={cy}
                  r={6}
                  fill={r.color}
                  stroke="#ffffff"
                  strokeWidth="2"
                />
              </g>
            );
          })}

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
            Parameter Space (Weights)
          </text>
        </svg>

        {/* Quick Single-Start Presets vs Step Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex flex-wrap gap-1.5">
            <button
              onClick={() => handleSingleStart(2.6)}
              className="px-2.5 py-1.5 text-xs font-semibold rounded-md bg-amber-100 hover:bg-amber-200 text-amber-900 cursor-pointer"
            >
              Trap Start (x = 2.6)
            </button>
            <button
              onClick={() => handleSingleStart(4.8)}
              className="px-2.5 py-1.5 text-xs font-semibold rounded-md bg-emerald-100 hover:bg-emerald-200 text-emerald-900 cursor-pointer"
            >
              Lucky Start (x = 4.8)
            </button>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => runGradientDescent(1)}
              className="px-3 py-1.5 text-xs font-bold rounded-lg bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-800 transition-colors cursor-pointer"
            >
              +1 GD Step
            </button>
            <button
              onClick={() => runGradientDescent(25)}
              className="px-3.5 py-1.5 text-xs font-bold rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white transition-colors cursor-pointer"
            >
              Run to Convergence
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Grid: Sliders + Per-Start Results Table */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Left: Controls */}
        <div className="md:col-span-5 p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Restart &amp; Step Settings
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="font-semibold text-slate-600">
                Number of Random Restarts
              </span>
              <span className="font-mono font-bold text-indigo-700">
                {numRestarts}
              </span>
            </div>
            <input
              type="range"
              min={2}
              max={6}
              step={1}
              value={numRestarts}
              onChange={(e) => setNumRestarts(Number(e.target.value))}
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
              min={0.05}
              max={0.35}
              step={0.01}
              value={lr}
              onChange={(e) => setLr(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
          </div>

          <div
            className={`p-3 rounded-lg border text-xs leading-relaxed ${
              bestStatus === 'global'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : bestStatus === 'local'
                ? 'bg-amber-50 border-amber-200 text-amber-900'
                : 'bg-indigo-50 border-indigo-200 text-indigo-900'
            }`}
          >
            {bestStatus === 'global' && (
              <span>
                <strong>Global minimum found!</strong> Best run reached{' '}
                <span className="font-mono font-bold">E = {bestError.toFixed(3)}</span>.
              </span>
            )}
            {bestStatus === 'local' && (
              <span>
                <strong>Stuck in a local minimum</strong> (
                <span className="font-mono font-bold">E = {bestError.toFixed(3)}</span>
                ). Try <strong>Random Restart</strong> to sample other regions of the landscape.
              </span>
            )}
            {bestStatus === 'descending' && (
              <span>
                Click <strong>Run to Convergence</strong> to let every starting point roll down into its nearest valley.
              </span>
            )}
          </div>
        </div>

        {/* Right: Results Comparison */}
        <div className="md:col-span-7 p-4 rounded-xl bg-slate-900 text-slate-100 space-y-2.5">
          <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-slate-400">
            <span>Run Comparison</span>
            <span className="font-mono text-emerald-400">
              Best Error: {bestError.toFixed(3)}
            </span>
          </div>

          <div className="space-y-1.5 font-mono text-xs">
            {runners.map((r) => {
              const err = errorLandscape(r.x);
              const status = classifyMinimum(r.x, errorDerivative(r.x));
              const isBest = r.id === bestRunner.id;
              return (
                <div
                  key={r.id}
                  className={`flex items-center justify-between px-3 py-2 rounded-lg ${
                    isBest
                      ? 'bg-emerald-500/15 border border-emerald-500/40'
                      : 'bg-slate-800/80'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full inline-block"
                      style={{ backgroundColor: r.color }}
                    />
                    <span className="text-slate-300">
                      #{r.id} ({r.startX.toFixed(1)} → {r.x.toFixed(2)})
                    </span>
                  </span>
                  <span className="flex items-center gap-2.5">
                    <span className="font-bold text-white">
                      E = {err.toFixed(3)}
                    </span>
                    <span
                      className={`text-[10px] font-sans font-bold px-1.5 py-0.5 rounded ${
                        status === 'global'
                          ? 'bg-emerald-500/25 text-emerald-300'
                          : status === 'local'
                          ? 'bg-amber-500/25 text-amber-300'
                          : 'bg-slate-700 text-slate-300'
                      }`}
                    >
                      {status === 'global'
                        ? 'Global Min'
                        : status === 'local'
                        ? 'Local Min'
                        : 'Moving'}
                    </span>
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocalMinimaRandomRestart;