import React, { useState } from 'react';

interface ClassItem {
  id: number;
  name: string;
  score: number; // Z_i
}

const INITIAL_CLASSES: ClassItem[] = [
  { id: 1, name: 'Duck', score: 2.0 },
  { id: 2, name: 'Beaver', score: 1.0 },
  { id: 3, name: 'Walrus', score: -1.0 },
];

const PYTHON_SOLUTION = `import numpy as np

def softmax(L):
    expL = np.exp(L)
    sumExpL = sum(expL)
    result = []
    for i in expL:
        result.append(i * 1.0 / sumExpL)
    return result

# Vectorized NumPy one-liner:
# np.exp(L) / np.sum(np.exp(L))`;

export const Softmax: React.FC = () => {
  const [classes, setClasses] = useState<ClassItem[]>(INITIAL_CLASSES);
  const [showCode, setShowCode] = useState<boolean>(false);

  // Step 1: Exponentiate each score (e^Z_i) -> always positive
  const expValues = classes.map((c) => Math.exp(c.score));
  const sumExp = expValues.reduce((acc, val) => acc + val, 0);

  // Step 2: Normalize into probabilities summing to 1
  const computed = classes.map((c, idx) => {
    const expVal = expValues[idx];
    const prob = expVal / sumExp;
    return { ...c, expVal, prob };
  });

  const topClass = computed.reduce((best, curr) =>
    curr.prob > best.prob ? curr : best
  );

  const updateClass = (
    id: number,
    field: 'name' | 'score',
    value: string | number
  ) => {
    setClasses((prev) =>
      prev.map((c) => (c.id === id ? { ...c, [field]: value } : c))
    );
  };

  const addClass = () => {
    const nextId = classes.length
      ? Math.max(...classes.map((c) => c.id)) + 1
      : 1;
    setClasses((prev) => [
      ...prev,
      { id: nextId, name: `Class ${nextId}`, score: 0.0 },
    ]);
  };

  const removeClass = (id: number) => {
    if (classes.length <= 2) return;
    setClasses((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Softmax Function
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Converts multi-class linear scores{' '}
            <span className="font-mono font-semibold text-slate-700">
              (Z₁, …, Zₙ)
            </span>{' '}
            into positive probabilities that sum to 1.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setShowCode((prev) => !prev)}
            className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 transition-colors cursor-pointer"
          >
            {showCode ? 'Hide Python' : 'Python Code'}
          </button>
          <button
            onClick={addClass}
            className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
          >
            + Add Class
          </button>
        </div>
      </div>

      {/* Formula & Top Prediction Banner */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
        <div className="md:col-span-2 p-4 rounded-xl bg-slate-900 text-slate-100 flex flex-col justify-center">
          <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400 mb-1">
            Softmax Formula
          </div>
          <div className="font-mono text-sm sm:text-base">
            P(class i) = <span className="text-sky-400">e^(Zᵢ)</span> /{' '}
            <span className="text-emerald-400">Σ e^(Zⱼ)</span>
            <span className="text-slate-400 text-xs ml-3">
              (Σ e^Z = {sumExp.toFixed(2)})
            </span>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-200 flex flex-col justify-center">
          <div className="text-[10px] uppercase font-bold tracking-wider text-indigo-600">
            Predicted Class
          </div>
          <div className="text-lg font-extrabold text-indigo-950 mt-0.5">
            {topClass.name}{' '}
            <span className="font-mono text-sm text-indigo-700">
              ({(topClass.prob * 100).toFixed(1)}%)
            </span>
          </div>
        </div>
      </div>

      {/* Interactive Class Rows */}
      <div className="space-y-3 mb-6">
        {computed.map((item, idx) => {
          const isWinner = item.id === topClass.id;
          return (
            <div
              key={item.id}
              className={`p-4 rounded-xl border transition-colors ${
                isWinner
                  ? 'bg-indigo-50/40 border-indigo-200'
                  : 'bg-slate-50 border-slate-200'
              }`}
            >
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                {/* Class Name */}
                <div className="sm:col-span-3 flex items-center gap-2">
                  <span className="font-mono text-xs text-slate-400 w-5">
                    Z{idx + 1}
                  </span>
                  <input
                    type="text"
                    value={item.name}
                    onChange={(e) =>
                      updateClass(item.id, 'name', e.target.value)
                    }
                    className="w-full px-2.5 py-1 bg-white border border-slate-300 rounded-md text-sm font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                {/* Score Slider */}
                <div className="sm:col-span-4">
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-slate-500">Raw Score (Z)</span>
                    <span className="font-mono font-bold text-slate-800">
                      {item.score.toFixed(1)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={-5}
                    max={5}
                    step={0.5}
                    value={item.score}
                    onChange={(e) =>
                      updateClass(item.id, 'score', Number(e.target.value))
                    }
                    className="w-full accent-indigo-600"
                  />
                </div>

                {/* Exponentiated Value */}
                <div className="sm:col-span-2 text-left sm:text-right font-mono text-xs">
                  <div className="text-slate-400 font-sans text-[10px] uppercase font-bold">
                    e^(Z) &gt; 0
                  </div>
                  <div className="font-bold text-sky-700 mt-0.5">
                    {item.expVal.toFixed(2)}
                  </div>
                </div>

                {/* Probability Bar & Value */}
                <div className="sm:col-span-2">
                  <div className="flex justify-between items-center text-xs mb-1">
                    <span className="text-slate-400 text-[10px] uppercase font-bold">
                      Prob
                    </span>
                    <span
                      className={`font-mono font-bold ${
                        isWinner ? 'text-indigo-700' : 'text-slate-700'
                      }`}
                    >
                      {(item.prob * 100).toFixed(1)}%
                    </span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
                    <div
                      style={{ width: `${item.prob * 100}%` }}
                      className={`h-full rounded-full transition-all duration-200 ${
                        isWinner ? 'bg-indigo-600' : 'bg-slate-400'
                      }`}
                    />
                  </div>
                </div>

                {/* Remove Button */}
                <div className="sm:col-span-1 text-right">
                  <button
                    onClick={() => removeClass(item.id)}
                    disabled={classes.length <= 2}
                    className="text-xs px-2 py-1 rounded text-rose-600 hover:bg-rose-50 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                    title="Remove class"
                  >
                    ✕
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Sum Verification Footer */}
      <div className="flex items-center justify-between p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-900">
        <span>
          Even with negative scores, <span className="font-mono font-bold">exp(Z)</span> keeps every term positive.
        </span>
        <span className="font-mono font-bold">
          Σ P = {(computed.reduce((s, c) => s + c.prob, 0) * 100).toFixed(1)}%
        </span>
      </div>

      {/* Optional Python Code Drawer */}
      {showCode && (
        <pre className="mt-4 p-4 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs sm:text-sm overflow-x-auto leading-relaxed">
          <code>{PYTHON_SOLUTION}</code>
        </pre>
      )}
    </div>
  );
};

export default Softmax;