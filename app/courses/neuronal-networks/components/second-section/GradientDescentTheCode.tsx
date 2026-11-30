import React, { useState } from 'react';

type PresetKey = 'lesson' | 'quiz';

interface PresetConfig {
  label: string;
  x: number[];
  w: number[];
  y: number;
  learnrate: number;
}

const PRESETS: Record<PresetKey, PresetConfig> = {
  lesson: {
    label: 'Lesson Example (2 inputs)',
    x: [0.1, 0.3],
    w: [-0.8, 0.5],
    y: 0.2,
    learnrate: 0.5,
  },
  quiz: {
    label: 'sigmoid.ipynb Quiz (4 inputs)',
    x: [1, 2, 3, 4],
    w: [0.5, -0.5, 0.3, 0.1],
    y: 0.5,
    learnrate: 0.5,
  },
};

const PYTHON_SOLUTION = `h = np.dot(x, w)
nn_output = sigmoid(h)
error = y - nn_output
error_term = error * sigmoid_prime(h)
del_w = learnrate * error_term * x`;

const sigmoid = (z: number): number => 1 / (1 + Math.exp(-z));
const sigmoidPrime = (z: number): number => {
  const s = sigmoid(z);
  return s * (1 - s);
};

export const GradientDescentTheCode: React.FC = () => {
  const [preset, setPreset] = useState<PresetKey>('quiz');
  const [x, setX] = useState<number[]>(PRESETS.quiz.x);
  const [w, setW] = useState<number[]>(PRESETS.quiz.w);
  const [y, setY] = useState<number>(PRESETS.quiz.y);
  const [learnrate, setLearnrate] = useState<number>(PRESETS.quiz.learnrate);
  const [steps, setSteps] = useState<number>(0);
  const [showCode, setShowCode] = useState<boolean>(false);

  const loadPreset = (key: PresetKey) => {
    const cfg = PRESETS[key];
    setPreset(key);
    setX([...cfg.x]);
    setW([...cfg.w]);
    setY(cfg.y);
    setLearnrate(cfg.learnrate);
    setSteps(0);
  };

  // Step-by-step calculations mirroring the Python code
  const h = x.reduce((sum, xi, idx) => sum + xi * w[idx], 0);
  const nnOutput = sigmoid(h);
  const error = y - nnOutput;
  const outputGrad = sigmoidPrime(h);
  const errorTerm = error * outputGrad;
  const delW = x.map((xi) => learnrate * errorTerm * xi);

  const applyUpdateStep = () => {
    setW((prev) => prev.map((wi, idx) => wi + delW[idx]));
    setSteps((prev) => prev + 1);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Gradient Descent: The Code
          </h2>
          <p className="text-sm text-slate-500 mt-1 font-mono">
            Δwᵢ = η · δ · xᵢ &nbsp;|&nbsp; δ = (y − ŷ) · f&apos;(h)
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setShowCode((prev) => !prev)}
            className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 transition-colors cursor-pointer"
          >
            {showCode ? 'Hide Python' : 'Show Python'}
          </button>
          <button
            onClick={applyUpdateStep}
            className="px-3.5 py-1.5 text-xs font-bold rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white transition-colors cursor-pointer"
          >
            Apply Weight Step ({steps})
          </button>
        </div>
      </div>

      {/* Preset Switcher & Controls */}
      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex gap-1.5 bg-slate-200/70 p-1 rounded-lg">
            {(Object.keys(PRESETS) as PresetKey[]).map((key) => (
              <button
                key={key}
                onClick={() => loadPreset(key)}
                className={`px-3 py-1 text-xs font-bold rounded-md transition-colors cursor-pointer ${
                  preset === key
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {PRESETS[key].label}
              </button>
            ))}
          </div>

          <button
            onClick={() => loadPreset(preset)}
            className="text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
          >
            Reset Weights
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="font-semibold text-slate-600">Target (y)</span>
              <span className="font-mono font-bold text-sky-700">{y.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={0.05}
              max={0.95}
              step={0.05}
              value={y}
              onChange={(e) => setY(Number(e.target.value))}
              className="w-full accent-sky-600"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="font-semibold text-slate-600">Learning Rate (η)</span>
              <span className="font-mono font-bold text-indigo-700">
                {learnrate.toFixed(2)}
              </span>
            </div>
            <input
              type="range"
              min={0.05}
              max={1.0}
              step={0.05}
              value={learnrate}
              onChange={(e) => setLearnrate(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
          </div>
        </div>
      </div>

      {/* Step-by-Step Scalar Pipeline */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-center">
        <div className="p-3 rounded-xl bg-slate-900 text-slate-100">
          <div className="text-[10px] font-bold uppercase text-slate-400">
            1. h = x · w
          </div>
          <div className="font-mono text-base font-extrabold text-sky-400 mt-1">
            {h.toFixed(4)}
          </div>
        </div>
        <div className="p-3 rounded-xl bg-slate-900 text-slate-100">
          <div className="text-[10px] font-bold uppercase text-slate-400">
            2. ŷ = σ(h)
          </div>
          <div className="font-mono text-base font-extrabold text-indigo-400 mt-1">
            {nnOutput.toFixed(4)}
          </div>
        </div>
        <div className="p-3 rounded-xl bg-slate-900 text-slate-100">
          <div className="text-[10px] font-bold uppercase text-slate-400">
            3. error (y−ŷ)
          </div>
          <div className="font-mono text-base font-extrabold text-rose-400 mt-1">
            {error.toFixed(4)}
          </div>
        </div>
        <div className="p-3 rounded-xl bg-slate-900 text-slate-100">
          <div className="text-[10px] font-bold uppercase text-slate-400">
            4. f&apos;(h)
          </div>
          <div className="font-mono text-base font-extrabold text-amber-400 mt-1">
            {outputGrad.toFixed(4)}
          </div>
        </div>
        <div className="p-3 rounded-xl bg-slate-900 text-slate-100 col-span-2 sm:col-span-1">
          <div className="text-[10px] font-bold uppercase text-slate-400">
            5. δ (error_term)
          </div>
          <div className="font-mono text-base font-extrabold text-emerald-400 mt-1">
            {errorTerm.toFixed(4)}
          </div>
        </div>
      </div>

      {/* Per-Weight Update Table */}
      <div className="overflow-x-auto border border-slate-200 rounded-xl">
        <table className="w-full text-xs sm:text-sm text-right border-collapse font-mono">
          <thead>
            <tr className="bg-slate-100 text-slate-600 text-[11px] uppercase font-sans">
              <th className="py-2.5 px-4 text-left">Index (i)</th>
              <th className="py-2.5 px-4">Input x[i]</th>
              <th className="py-2.5 px-4">Current w[i]</th>
              <th className="py-2.5 px-4">del_w[i] = η·δ·x[i]</th>
              <th className="py-2.5 px-4">Next w[i]</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {x.map((xi, idx) => (
              <tr key={idx}>
                <td className="py-2.5 px-4 text-left font-bold text-slate-700">
                  w[{idx}]
                </td>
                <td className="py-2.5 px-4 text-slate-600">{xi.toFixed(2)}</td>
                <td className="py-2.5 px-4 text-slate-800">
                  {w[idx].toFixed(4)}
                </td>
                <td
                  className={`py-2.5 px-4 font-bold ${
                    delW[idx] >= 0 ? 'text-emerald-600' : 'text-rose-600'
                  }`}
                >
                  {delW[idx] >= 0 ? '+' : ''}
                  {delW[idx].toFixed(5)}
                </td>
                <td className="py-2.5 px-4 font-bold text-indigo-700">
                  {(w[idx] + delW[idx]).toFixed(4)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Optional Python Snippet */}
      {showCode && (
        <pre className="p-4 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs sm:text-sm overflow-x-auto leading-relaxed">
          <code>{PYTHON_SOLUTION}</code>
        </pre>
      )}
    </div>
  );
};

export default GradientDescentTheCode;