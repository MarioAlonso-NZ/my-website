import React, { useState } from 'react';

type LRMode = 'high' | 'low' | 'decay';

interface StepRecord {
  step: number;
  x: number;
  error: number;
  lr: number;
}

// Smooth error valley on x in [-4, 4] with minimum at x = 0
const errorFn = (x: number): number => 0.45 * x * x + 0.35;
const errorDeriv = (x: number): number => 0.9 * x;

const START_X = -3.2;

const MODE_PRESETS: Record<
  LRMode,
  {
    label: string;
    initialLr: number;
    decayRate: number;
    color: string;
    summary: string;
  }
> = {
  high: {
    label: 'High LR (Constant)',
    initialLr: 2.15,
    decayRate: 0,
    color: '#fb7185', // rose
    summary:
      'Large steps move quickly at first, but keep overshooting the minimum and bouncing back and forth across the valley.',
  },
  low: {
    label: 'Low LR (Constant)',
    initialLr: 0.14,
    decayRate: 0,
    color: '#38bdf8', // sky
    summary:
      'Small steps make steady, reliable progress without overshooting—but require many more iterations to reach the bottom.',
  },
  decay: {
    label: 'Learning Rate Decay',
    initialLr: 1.55,
    decayRate: 0.22,
    color: '#34d399', // emerald
    summary:
      'Starts with a larger learning rate to cover ground fast, then shrinks α as the algorithm approaches the minimum so it settles smoothly.',
  },
};

export const LearningRateDecay: React.FC = () => {
  const [mode, setMode] = useState<LRMode>('decay');
  const [initialLr, setInitialLr] = useState<number>(MODE_PRESETS.decay.initialLr);
  const [decayRate, setDecayRate] = useState<number>(MODE_PRESETS.decay.decayRate);
  const [history, setHistory] = useState<StepRecord[]>([
    { step: 0, x: START_X, error: errorFn(START_X), lr: MODE_PRESETS.decay.initialLr },
  ]);

  const cfg = MODE_PRESETS[mode];
  const latest = history[history.length - 1];

  // Effective learning rate at step t: α_t = α_0 / (1 + decay * t)
  const getLrAtStep = (step: number, baseLr: number, decay: number): number =>
    baseLr / (1 + decay * step);

  const switchMode = (nextMode: LRMode) => {
    const preset = MODE_PRESETS[nextMode];
    setMode(nextMode);
    setInitialLr(preset.initialLr);
    setDecayRate(preset.decayRate);
    setHistory([
      { step: 0, x: START_X, error: errorFn(START_X), lr: preset.initialLr },
    ]);
  };

  const handleReset = () => {
    setHistory([
      { step: 0, x: START_X, error: errorFn(START_X), lr: initialLr },
    ]);
  };

  const runSteps = (count: number) => {
    const nextHistory = [...history];
    let curr = nextHistory[nextHistory.length - 1];

    for (let i = 0; i < count; i++) {
      const currentLr = getLrAtStep(curr.step, initialLr, mode === 'decay' ? decayRate : 0);
      const grad = errorDeriv(curr.x);
      const nextX = Math.min(Math.max(curr.x - currentLr * grad, -3.9), 3.9);
      const nextStep = curr.step + 1;
      const nextLr = getLrAtStep(nextStep, initialLr, mode === 'decay' ? decayRate : 0);

      curr = {
        step: nextStep,
        x: nextX,
        error: errorFn(nextX),
        lr: nextLr,
      };
      nextHistory.push(curr);
    }

    setHistory(nextHistory.slice(-45));
  };

  // Determine convergence / overshoot status
  const isConverged = Math.abs(latest.x) < 0.12;
  const isOvershooting =
    history.length >= 3 &&
    Math.sign(history[history.length - 1].x) !== Math.sign(history[history.length - 2].x) &&
    Math.abs(latest.x) > 0.35;

  // SVG Error Valley Geometry
  const svgW = 460;
  const svgH = 230;
  const padL = 42;
  const padR = 20;
  const padT = 20;
  const padB = 30;

  const toSvgX = (x: number) => padL + ((x + 4) / 8) * (svgW - padL - padR);
  const toSvgY = (err: number) =>
    svgH - padB - (Math.min(err, 7.6) / 7.6) * (svgH - padT - padB);

  const curvePoints = Array.from({ length: 121 }, (_, i) => {
    const x = -4 + (i / 120) * 8;
    return `${toSvgX(x).toFixed(1)},${toSvgY(errorFn(x)).toFixed(1)}`;
  }).join(' ');

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header & Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Learning Rate Decay
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Start with larger steps for speed, then shrink the learning rate as you approach the minimum to avoid overshooting.
          </p>
        </div>

        <div className="flex gap-1 bg-slate-100 p-1 rounded-lg self-start sm:self-auto">
          {(['high', 'low', 'decay'] as LRMode[]).map((m) => (
            <button
              key={m}
              onClick={() => switchMode(m)}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer ${
                mode === m
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {MODE_PRESETS[m].label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: Error Curve + Controls & Live Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Left: Error Valley SVG */}
        <div className="md:col-span-7 bg-slate-50 rounded-xl border border-slate-200 p-4 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold uppercase tracking-wider text-slate-500">
              Error (Height) vs. Weight
            </span>
            <span
              className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                isConverged
                  ? 'bg-emerald-100 text-emerald-800'
                  : isOvershooting
                  ? 'bg-rose-100 text-rose-800'
                  : 'bg-sky-100 text-sky-800'
              }`}
            >
              {isConverged
                ? 'Converged at Minimum'
                : isOvershooting
                ? 'Overshooting / Bouncing'
                : 'Descending'}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            className="w-full h-auto bg-slate-900 rounded-lg border border-slate-700"
            aria-label="Error curve showing gradient descent steps with different learning rates"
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

            {/* Minimum target marker */}
            <line
              x1={toSvgX(0)}
              y1={padT}
              x2={toSvgX(0)}
              y2={svgH - padB}
              stroke="#334155"
              strokeWidth="1"
              strokeDasharray="4 3"
            />
            <circle cx={toSvgX(0)} cy={toSvgY(errorFn(0))} r={4} fill="#34d399" />

            {/* Error Curve */}
            <polyline
              fill="none"
              stroke="#cbd5e1"
              strokeWidth="2.5"
              points={curvePoints}
            />

            {/* Step Trajectory */}
            {history.length > 1 && (
              <polyline
                fill="none"
                stroke={cfg.color}
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={history
                  .map((h) => `${toSvgX(h.x).toFixed(1)},${toSvgY(h.error).toFixed(1)}`)
                  .join(' ')}
              />
            )}

            {/* Step Nodes */}
            {history.map((h, idx) => (
              <circle
                key={h.step}
                cx={toSvgX(h.x)}
                cy={toSvgY(h.error)}
                r={idx === history.length - 1 ? 6 : 3}
                fill={cfg.color}
                stroke={idx === history.length - 1 ? '#ffffff' : 'none'}
                strokeWidth={2}
              />
            ))}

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

          {/* Step Buttons */}
          <div className="grid grid-cols-3 gap-2 pt-1">
            <button
              onClick={() => runSteps(1)}
              className="py-2 px-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-800 text-xs font-bold rounded-lg border border-indigo-200 transition-colors cursor-pointer"
            >
              +1 Step
            </button>
            <button
              onClick={() => runSteps(10)}
              className="py-2 px-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
            >
              +10 Steps
            </button>
            <button
              onClick={handleReset}
              className="py-2 px-2 bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold rounded-lg border border-slate-300 transition-colors cursor-pointer"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Right: Sliders & Live Readout */}
        <div className="md:col-span-5 space-y-4">
          {/* Metrics */}
          <div className="grid grid-cols-2 gap-3 text-center">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-[10px] font-bold uppercase text-slate-400">
                Current LR (αₜ)
              </div>
              <div className="font-mono text-xl font-extrabold text-indigo-700 mt-0.5">
                {latest.lr.toFixed(3)}
              </div>
              <div className="text-[11px] text-slate-500">Step {latest.step}</div>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-[10px] font-bold uppercase text-slate-400">
                Current Error
              </div>
              <div
                className={`font-mono text-xl font-extrabold mt-0.5 ${
                  isConverged ? 'text-emerald-600' : 'text-rose-600'
                }`}
              >
                {latest.error.toFixed(3)}
              </div>
              <div className="text-[11px] text-slate-500">
                w = {latest.x.toFixed(2)}
              </div>
            </div>
          </div>

          {/* Sliders */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-semibold text-slate-600">
                  Initial Learning Rate (α₀)
                </span>
                <span className="font-mono font-bold text-indigo-700">
                  {initialLr.toFixed(2)}
                </span>
              </div>
              <input
                type="range"
                min={0.05}
                max={2.25}
                step={0.05}
                value={initialLr}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setInitialLr(val);
                  setHistory([
                    { step: 0, x: START_X, error: errorFn(START_X), lr: val },
                  ]);
                }}
                className="w-full accent-indigo-600"
              />
            </div>

            {mode === 'decay' && (
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-semibold text-slate-600">
                    Decay Rate (k)
                  </span>
                  <span className="font-mono font-bold text-emerald-700">
                    {decayRate.toFixed(2)}
                  </span>
                </div>
                <input
                  type="range"
                  min={0.05}
                  max={0.6}
                  step={0.01}
                  value={decayRate}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setDecayRate(val);
                    setHistory([
                      { step: 0, x: START_X, error: errorFn(START_X), lr: initialLr },
                    ]);
                  }}
                  className="w-full accent-emerald-600"
                />
              </div>
            )}
          </div>

          {/* Decay Formula & Recent LR Bar */}
          <div className="p-4 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs space-y-2">
            <div className="text-[10px] font-sans font-bold uppercase tracking-wider text-slate-400">
              Schedule Formula
            </div>
            <div className="text-sky-300">
              {mode === 'decay'
                ? 'αₜ = α₀ / (1 + k · t)'
                : 'αₜ = α₀ (constant)'}
            </div>
            <div className="pt-1">
              <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                <span>Step size remaining</span>
                <span>{Math.round((latest.lr / initialLr) * 100)}% of α₀</span>
              </div>
              <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${Math.min(100, (latest.lr / initialLr) * 100)}%`,
                    backgroundColor: cfg.color,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mode Summary & Rule of Thumb */}
      <div className="space-y-3">
        <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-200 text-xs sm:text-sm text-indigo-950 leading-relaxed">
          <strong>{cfg.label}:</strong> {cfg.summary}
        </div>
        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 leading-relaxed">
          <strong>Rule of Thumb:</strong> If your model is not working, try decreasing the learning rate. The best schedules decrease <span className="font-mono font-semibold text-slate-800">α</span> as the algorithm gets closer to a solution.
        </div>
      </div>
    </div>
  );
};

export default LearningRateDecay;