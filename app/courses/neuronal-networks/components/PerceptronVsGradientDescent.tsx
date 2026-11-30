import React, { useState } from 'react';

interface ScenarioPreset {
  id: string;
  label: string;
  y: 0 | 1;
  z: number; // Linear score Wx + b
}

const PRESETS: ScenarioPreset[] = [
  { id: 'mis-pos', label: 'Misclassified Positive (y=1, z<0)', y: 1, z: -1.5 },
  { id: 'mis-neg', label: 'Misclassified Negative (y=0, z>0)', y: 0, z: 1.5 },
  { id: 'cor-pos', label: 'Correct Positive (y=1, z>0)', y: 1, z: 1.5 },
  { id: 'cor-neg', label: 'Correct Negative (y=0, z<0)', y: 0, z: -1.5 },
];

const sigmoid = (z: number): number => 1 / (1 + Math.exp(-z));
const stepFunction = (z: number): 0 | 1 => (z >= 0 ? 1 : 0);

export const PerceptronVsGradientDescent: React.FC = () => {
  const [y, setY] = useState<0 | 1>(1);
  const [z, setZ] = useState<number>(-1.5);
  const [x, setX] = useState<number>(2.0);
  const [w, setW] = useState<number>(0.5);
  const [alpha, setAlpha] = useState<number>(0.1);

  // Perceptron (Discrete)
  const pYHat = stepFunction(z);
  const pDiff = y - pYHat; // -1, 0, or +1
  const pDeltaW = alpha * pDiff * x;
  const pNextW = w + pDeltaW;
  const pIsCorrect = pDiff === 0;

  // Gradient Descent (Continuous)
  const gdYHat = sigmoid(z);
  const gdDiff = y - gdYHat; // continuous in (-1, 1)
  const gdDeltaW = alpha * gdDiff * x;
  const gdNextW = w + gdDeltaW;

  const applyPreset = (preset: ScenarioPreset) => {
    setY(preset.y);
    setZ(preset.z);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-900">
          Perceptron vs. Gradient Descent
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Both algorithms share the update rule{' '}
          <span className="font-mono font-semibold text-slate-700">
            wᵢ → wᵢ + α(y − ŷ)xᵢ
          </span>
          —the difference is whether <span className="font-mono font-semibold">ŷ</span> is discrete or continuous.
        </p>
      </div>

      {/* Scenario Presets */}
      <div className="mb-6">
        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
          Test a Classification Case
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {PRESETS.map((preset) => {
            const isActive = y === preset.y && z === preset.z;
            return (
              <button
                key={preset.id}
                onClick={() => applyPreset(preset)}
                className={`px-3 py-2 rounded-lg text-xs font-semibold border text-left transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Controls */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200 mb-6">
        <div className="flex flex-col justify-between">
          <span className="text-xs font-semibold text-slate-600 mb-1">
            True Label (y)
          </span>
          <div className="grid grid-cols-2 gap-1.5">
            {([1, 0] as const).map((val) => (
              <button
                key={val}
                onClick={() => setY(val)}
                className={`py-1.5 rounded-md font-mono text-xs font-bold border transition-colors cursor-pointer ${
                  y === val
                    ? val === 1
                      ? 'bg-sky-600 text-white border-sky-600'
                      : 'bg-rose-600 text-white border-rose-600'
                    : 'bg-white text-slate-600 border-slate-300'
                }`}
              >
                y = {val}
              </button>
            ))}
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1">
            <label htmlFor="pvg-z" className="font-semibold text-slate-600">
              Linear Score (z)
            </label>
            <span className="font-mono font-bold">{z.toFixed(1)}</span>
          </div>
          <input
            id="pvg-z"
            type="range"
            min={-5}
            max={5}
            step={0.5}
            value={z}
            onChange={(e) => setZ(Number(e.target.value))}
            className="w-full accent-indigo-600"
          />
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1">
            <label htmlFor="pvg-x" className="font-semibold text-slate-600">
              Feature (xᵢ)
            </label>
            <span className="font-mono font-bold">{x.toFixed(1)}</span>
          </div>
          <input
            id="pvg-x"
            type="range"
            min={-4}
            max={4}
            step={0.5}
            value={x}
            onChange={(e) => setX(Number(e.target.value))}
            className="w-full accent-indigo-600"
          />
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1">
            <label htmlFor="pvg-alpha" className="font-semibold text-slate-600">
              Learning Rate (α)
            </label>
            <span className="font-mono font-bold">{alpha.toFixed(2)}</span>
          </div>
          <input
            id="pvg-alpha"
            type="range"
            min={0.01}
            max={0.5}
            step={0.01}
            value={alpha}
            onChange={(e) => setAlpha(Number(e.target.value))}
            className="w-full accent-indigo-600"
          />
        </div>
      </div>

      {/* Side-by-Side Comparison Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Perceptron Algorithm Card */}
        <div className="p-5 rounded-xl border border-slate-200 bg-slate-50/70 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Perceptron Algorithm
              </h3>
              <p className="text-xs text-slate-500">Discrete Step Function</p>
            </div>
            <span
              className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
                pIsCorrect
                  ? 'bg-slate-200 text-slate-700'
                  : 'bg-amber-100 text-amber-800'
              }`}
            >
              {pIsCorrect ? 'No Weight Change' : 'Updates Weights'}
            </span>
          </div>

          <div className="space-y-2 font-mono text-xs bg-white p-3.5 rounded-lg border border-slate-200">
            <div className="flex justify-between">
              <span className="text-slate-500 font-sans">Prediction (ŷ):</span>
              <span className="font-bold text-slate-900">{pYHat}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 font-sans">Error (y − ŷ):</span>
              <span
                className={`font-bold ${
                  pDiff === 0
                    ? 'text-slate-400'
                    : pDiff === 1
                    ? 'text-emerald-600'
                    : 'text-rose-600'
                }`}
              >
                {pDiff > 0 ? `+${pDiff}` : pDiff}
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t border-slate-100">
              <span className="text-slate-500 font-sans">Δwᵢ = α(y − ŷ)xᵢ:</span>
              <span className="font-bold text-indigo-700">
                {pDeltaW >= 0 ? '+' : ''}
                {pDeltaW.toFixed(3)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 font-sans">New Weight (wᵢ&apos;):</span>
              <span className="font-bold text-slate-900">
                {w.toFixed(2)} → {pNextW.toFixed(3)}
              </span>
            </div>
          </div>

          <div className="text-xs text-slate-600 leading-relaxed">
            {pDiff === 0 && (
              <span>
                Because <span className="font-mono font-semibold">y − ŷ = 0</span>, the point is correctly classified and the perceptron leaves <span className="font-mono">wᵢ</span> untouched.
              </span>
            )}
            {pDiff === 1 && (
              <span>
                Misclassified negative (should be positive): adds{' '}
                <span className="font-mono font-semibold">+αxᵢ</span> to pull the boundary closer.
              </span>
            )}
            {pDiff === -1 && (
              <span>
                Misclassified positive (should be negative): subtracts{' '}
                <span className="font-mono font-semibold">−αxᵢ</span> to push the boundary away.
              </span>
            )}
          </div>
        </div>

        {/* Gradient Descent Card */}
        <div className="p-5 rounded-xl border border-indigo-200 bg-indigo-50/40 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-indigo-950">
                Gradient Descent
              </h3>
              <p className="text-xs text-indigo-700/80">Continuous Sigmoid σ(z)</p>
            </div>
            <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-indigo-100 text-indigo-800">
              Always Updates
            </span>
          </div>

          <div className="space-y-2 font-mono text-xs bg-white p-3.5 rounded-lg border border-indigo-100">
            <div className="flex justify-between">
              <span className="text-slate-500 font-sans">Prediction (ŷ = σ(z)):</span>
              <span className="font-bold text-indigo-900">{gdYHat.toFixed(4)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 font-sans">Error (y − ŷ):</span>
              <span
                className={`font-bold ${
                  gdDiff >= 0 ? 'text-emerald-600' : 'text-rose-600'
                }`}
              >
                {gdDiff >= 0 ? '+' : ''}
                {gdDiff.toFixed(4)}
              </span>
            </div>
            <div className="flex justify-between pt-2 border-t border-slate-100">
              <span className="text-slate-500 font-sans">Δwᵢ = α(y − ŷ)xᵢ:</span>
              <span className="font-bold text-indigo-700">
                {gdDeltaW >= 0 ? '+' : ''}
                {gdDeltaW.toFixed(4)}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500 font-sans">New Weight (wᵢ&apos;):</span>
              <span className="font-bold text-slate-900">
                {w.toFixed(2)} → {gdNextW.toFixed(4)}
              </span>
            </div>
          </div>

          <div className="text-xs text-indigo-950/80 leading-relaxed">
            Because <span className="font-mono font-semibold">σ(z)</span> is strictly between 0 and 1,{' '}
            <span className="font-mono font-semibold">y − ŷ</span> is never exactly zero—so even correctly classified points gently push the boundary farther away for higher confidence.
          </div>
        </div>
      </div>

      {/* Quick Reference Comparison Table */}
      <div className="overflow-x-auto border border-slate-200 rounded-xl">
        <table className="w-full text-xs text-left border-collapse">
          <thead>
            <tr className="bg-slate-100 text-slate-600 uppercase text-[11px]">
              <th className="py-2.5 px-4">Aspect</th>
              <th className="py-2.5 px-4">Perceptron Algorithm</th>
              <th className="py-2.5 px-4">Gradient Descent</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            <tr>
              <td className="py-2.5 px-4 font-semibold text-slate-700">Prediction (ŷ)</td>
              <td className="py-2.5 px-4 font-mono">Discrete: &#123;0, 1&#125;</td>
              <td className="py-2.5 px-4 font-mono">Continuous: (0, 1)</td>
            </tr>
            <tr>
              <td className="py-2.5 px-4 font-semibold text-slate-700">Error (y − ŷ)</td>
              <td className="py-2.5 px-4 font-mono">−1, 0, or +1</td>
              <td className="py-2.5 px-4 font-mono">Any value in (−1, 1)</td>
            </tr>
            <tr>
              <td className="py-2.5 px-4 font-semibold text-slate-700">Correctly Classified</td>
              <td className="py-2.5 px-4">Ignored (<span className="font-mono">Δw = 0</span>)</td>
              <td className="py-2.5 px-4">Small update to increase confidence</td>
            </tr>
            <tr>
              <td className="py-2.5 px-4 font-semibold text-slate-700">Misclassified</td>
              <td className="py-2.5 px-4">Full step (<span className="font-mono">±αxᵢ</span>)</td>
              <td className="py-2.5 px-4">Proportional step (<span className="font-mono">α(y − ŷ)xᵢ</span>)</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PerceptronVsGradientDescent;