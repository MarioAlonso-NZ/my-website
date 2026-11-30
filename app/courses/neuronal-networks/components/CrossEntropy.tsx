import React, { useState } from 'react';

type PresetKey = 'lesson' | 'good' | 'bad' | 'custom';

const PRESETS: Record<'lesson' | 'good' | 'bad', number[]> = {
  lesson: [0.6, 0.2, 0.1, 0.7], // Sum ≈ 4.78 (≈ 4.8 from the lesson)
  good: [0.9, 0.85, 0.95, 0.8], // Low cross-entropy
  bad: [0.1, 0.2, 0.15, 0.25],  // High cross-entropy
};

export const CrossEntropy: React.FC = () => {
  const [preset, setPreset] = useState<PresetKey>('lesson');
  const [probs, setProbs] = useState<number[]>(PRESETS.lesson);

  const loadPreset = (key: 'lesson' | 'good' | 'bad') => {
    setPreset(key);
    setProbs([...PRESETS[key]]);
  };

  const updateProb = (index: number, value: number) => {
    setPreset('custom');
    setProbs((prev) => prev.map((p, i) => (i === index ? value : p)));
  };

  const pointStats = probs.map((p, idx) => {
    const lnP = Math.log(p);
    const error = -lnP;
    return { id: idx + 1, p, lnP, error };
  });

  const totalCrossEntropy = pointStats.reduce((sum, pt) => sum + pt.error, 0);
  const combinedProb = probs.reduce((prod, p) => prod * p, 1);

  const getModelRating = (ce: number) => {
    if (ce < 1.5) {
      return {
        label: 'Good Model (Low Cross-Entropy)',
        badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
        valueClass: 'text-emerald-700',
      };
    }
    if (ce < 4.0) {
      return {
        label: 'Moderate Model',
        badgeClass: 'bg-amber-100 text-amber-800 border-amber-200',
        valueClass: 'text-amber-700',
      };
    }
    return {
      label: 'Bad Model (High Cross-Entropy)',
      badgeClass: 'bg-rose-100 text-rose-800 border-rose-200',
      valueClass: 'text-rose-700',
    };
  };

  const rating = getModelRating(totalCrossEntropy);

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800">
      {/* Header & Presets */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Cross-Entropy</h2>
          <p className="text-sm text-slate-500 mt-1">
            Sum of negative natural logarithms{' '}
            <span className="font-mono font-semibold text-slate-700">
              −Σ ln(pᵢ)
            </span>
            : higher probability means lower error.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 bg-slate-100 p-1 rounded-lg">
          {(
            [
              { key: 'lesson', label: 'Lesson Example' },
              { key: 'good', label: 'Good Model' },
              { key: 'bad', label: 'Bad Model' },
            ] as const
          ).map((item) => (
            <button
              key={item.key}
              onClick={() => loadPreset(item.key)}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer ${
                preset === item.key
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Live Formula & Score Banner */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
        <div className="md:col-span-2 p-4 rounded-xl bg-slate-900 text-slate-100 flex flex-col justify-center space-y-2">
          <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
            Cross-Entropy Calculation
          </div>
          <div className="font-mono text-xs sm:text-sm text-slate-200 break-words">
            {pointStats.map((pt, idx) => (
              <span key={pt.id}>
                {idx === 0 ? '−' : ' − '}ln({pt.p.toFixed(2)})
              </span>
            ))}{' '}
            ={' '}
            <span className="text-sky-400 font-extrabold text-base">
              {totalCrossEntropy.toFixed(2)}
            </span>
          </div>
          <div className="text-[11px] font-mono text-slate-400">
            Combined Probability P(all) = {combinedProb.toFixed(4)}
          </div>
        </div>

        <div
          className={`p-4 rounded-xl border flex flex-col justify-center ${rating.badgeClass}`}
        >
          <div className="text-[10px] uppercase font-bold tracking-wider opacity-75">
            Total Cross-Entropy
          </div>
          <div className={`font-mono text-2xl font-extrabold mt-0.5 ${rating.valueClass}`}>
            {totalCrossEntropy.toFixed(2)}
          </div>
          <div className="text-xs font-semibold mt-1">{rating.label}</div>
        </div>
      </div>

      {/* Point-by-Point Error Breakdown */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
        {pointStats.map((pt, idx) => {
          // Cap visual bar at error = 3.0 (p ≈ 0.05)
          const barWidth = Math.min(100, (pt.error / 3.0) * 100);
          return (
            <div
              key={pt.id}
              className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-slate-800">
                  Point {pt.id}
                </span>
                <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-indigo-100 text-indigo-800">
                  Error: {pt.error.toFixed(2)}
                </span>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-500">Probability (p{pt.id})</span>
                  <span className="font-mono font-bold text-slate-800">
                    {pt.p.toFixed(2)}
                  </span>
                </div>
                <input
                  type="range"
                  min={0.05}
                  max={0.99}
                  step={0.01}
                  value={pt.p}
                  onChange={(e) => updateProb(idx, Number(e.target.value))}
                  className="w-full accent-indigo-600"
                />
              </div>

              {/* Error Bar & Log Values */}
              <div className="space-y-1.5">
                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    style={{ width: `${barWidth}%` }}
                    className={`h-full rounded-full transition-all duration-150 ${
                      pt.error < 0.5
                        ? 'bg-emerald-500'
                        : pt.error < 1.2
                        ? 'bg-amber-500'
                        : 'bg-rose-500'
                    }`}
                  />
                </div>
                <div className="flex justify-between font-mono text-[11px] text-slate-500">
                  <span>ln({pt.p.toFixed(2)}) = {pt.lnP.toFixed(2)}</span>
                  <span className="font-semibold text-slate-700">
                    −ln({pt.p.toFixed(2)}) = {pt.error.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Key Takeaway */}
      <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-100 text-xs text-indigo-950 space-y-1">
        <div className="font-bold uppercase text-[11px] text-indigo-700">
          From Maximizing Probability to Minimizing Error
        </div>
        <p>
          • Because <span className="font-mono font-semibold">0 &lt; p &lt; 1</span>,{' '}
          <span className="font-mono font-semibold">ln(p)</span> is always negative—multiplying by{' '}
          <span className="font-mono font-semibold">−1</span> turns it into a positive error.
        </p>
        <p>
          • <strong>Low cross-entropy</strong> = good model (high probabilities);{' '}
          <strong>high cross-entropy</strong> = bad model (low probabilities).
        </p>
      </div>
    </div>
  );
};

export default CrossEntropy;