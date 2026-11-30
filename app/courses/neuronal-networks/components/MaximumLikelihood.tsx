import React, { useState } from 'react';

interface DataPoint {
  id: number;
  label: 'blue' | 'red';
  probBlue: number; // Model's predicted P(Blue)
}

type PresetKey = 'good' | 'poor' | 'custom';

const PRESETS: Record<'good' | 'poor', DataPoint[]> = {
  good: [
    { id: 1, label: 'blue', probBlue: 0.9 },
    { id: 2, label: 'blue', probBlue: 0.8 },
    { id: 3, label: 'red', probBlue: 0.2 },
    { id: 4, label: 'red', probBlue: 0.1 },
  ],
  poor: [
    { id: 1, label: 'blue', probBlue: 0.2 },
    { id: 2, label: 'blue', probBlue: 0.3 },
    { id: 3, label: 'red', probBlue: 0.7 },
    { id: 4, label: 'red', probBlue: 0.8 },
  ],
};

export const MaximumLikelihood: React.FC = () => {
  const [preset, setPreset] = useState<PresetKey>('good');
  const [points, setPoints] = useState<DataPoint[]>(PRESETS.good);

  const loadPreset = (key: 'good' | 'poor') => {
    setPreset(key);
    setPoints(PRESETS[key].map((p) => ({ ...p })));
  };

  const updateProb = (id: number, probBlue: number) => {
    setPreset('custom');
    setPoints((prev) =>
      prev.map((p) => (p.id === id ? { ...p, probBlue } : p))
    );
  };

  const toggleLabel = (id: number) => {
    setPreset('custom');
    setPoints((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, label: p.label === 'blue' ? 'red' : 'blue' } : p
      )
    );
  };

  // For each point, take the probability of its TRUE label
  const evaluated = points.map((pt) => {
    const probCorrect = pt.label === 'blue' ? pt.probBlue : 1 - pt.probBlue;
    const isClassifiedCorrectly = probCorrect >= 0.5;
    return { ...pt, probCorrect, isClassifiedCorrectly };
  });

  // P(all) = product of independent probabilities of each point's actual label
  const pAll = evaluated.reduce((prod, pt) => prod * pt.probCorrect, 1);
  const correctCount = evaluated.filter((pt) => pt.isClassifiedCorrectly).length;

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800">
      {/* Header & Model Presets */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Maximum Likelihood
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Pick the model that gives the existing labels the highest combined probability{' '}
            <span className="font-mono font-semibold text-slate-700">P(all)</span>.
          </p>
        </div>

        <div className="flex gap-1.5 bg-slate-100 p-1 rounded-lg">
          <button
            onClick={() => loadPreset('good')}
            className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer ${
              preset === 'good'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
            }`}
          >
            Good Model
          </button>
          <button
            onClick={() => loadPreset('poor')}
            className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer ${
              preset === 'poor'
                ? 'bg-rose-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
            }`}
          >
            Poor Model
          </button>
        </div>
      </div>

      {/* Top Summary Banner */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
        <div className="sm:col-span-2 p-4 rounded-xl bg-slate-900 text-slate-100 flex flex-col justify-center">
          <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">
            Combined Probability P(all)
          </div>
          <div className="font-mono text-xs sm:text-sm flex flex-wrap items-center gap-1.5">
            {evaluated.map((pt, idx) => (
              <React.Fragment key={pt.id}>
                <span
                  className={
                    pt.label === 'blue' ? 'text-sky-400' : 'text-rose-400'
                  }
                >
                  {pt.probCorrect.toFixed(2)}
                </span>
                {idx < evaluated.length - 1 && (
                  <span className="text-slate-500">×</span>
                )}
              </React.Fragment>
            ))}
            <span className="text-slate-400 mx-1">=</span>
            <span className="text-emerald-400 font-extrabold text-base">
              {pAll.toFixed(4)}
            </span>
          </div>
        </div>

        <div
          className={`p-4 rounded-xl border flex flex-col justify-center ${
            pAll >= 0.3
              ? 'bg-emerald-50 border-emerald-200'
              : 'bg-rose-50 border-rose-200'
          }`}
        >
          <div className="text-[10px] uppercase font-bold tracking-wider text-slate-500">
            Likelihood Score
          </div>
          <div
            className={`font-mono text-2xl font-extrabold mt-0.5 ${
              pAll >= 0.3 ? 'text-emerald-700' : 'text-rose-700'
            }`}
          >
            {(pAll * 100).toFixed(2)}%
          </div>
          <div className="text-[11px] text-slate-600 mt-0.5">
            {correctCount} / {points.length} points classified correctly
          </div>
        </div>
      </div>

      {/* Interactive Point Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        {evaluated.map((pt) => (
          <div
            key={pt.id}
            className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span
                  className={`w-3.5 h-3.5 rounded-full inline-block ${
                    pt.label === 'blue' ? 'bg-sky-500' : 'bg-rose-500'
                  }`}
                />
                <span className="text-sm font-bold text-slate-800">
                  Point {pt.id}
                </span>
                <button
                  onClick={() => toggleLabel(pt.id)}
                  className={`px-2 py-0.5 text-[11px] font-bold uppercase rounded-full cursor-pointer transition-colors ${
                    pt.label === 'blue'
                      ? 'bg-sky-100 text-sky-800 hover:bg-sky-200'
                      : 'bg-rose-100 text-rose-800 hover:bg-rose-200'
                  }`}
                  title="Click to flip actual label"
                >
                  Actual: {pt.label}
                </button>
              </div>

              <span
                className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${
                  pt.isClassifiedCorrectly
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-amber-100 text-amber-800'
                }`}
              >
                P(true) = {(pt.probCorrect * 100).toFixed(0)}%
              </span>
            </div>

            {/* Slider for P(Blue) */}
            <div>
              <div className="flex justify-between text-xs text-slate-500 mb-1 font-mono">
                <span>P(Red): {((1 - pt.probBlue) * 100).toFixed(0)}%</span>
                <span>P(Blue): {(pt.probBlue * 100).toFixed(0)}%</span>
              </div>
              <input
                type="range"
                min={0.05}
                max={0.95}
                step={0.05}
                value={pt.probBlue}
                onChange={(e) => updateProb(pt.id, Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </div>
          </div>
        ))}
      </div>

      {/* Intuition Note */}
      <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-100 text-xs text-indigo-950 leading-relaxed">
        <strong>Key Intuition:</strong> Because <span className="font-mono font-semibold">P(all)</span> multiplies every point&apos;s probability together, a high value means the model assigns strong probabilities to the true labels across the dataset. Try dragging just one point&apos;s probability down to <strong>5%</strong> to see how sharply it pulls down the total likelihood.
      </div>
    </div>
  );
};

export default MaximumLikelihood;