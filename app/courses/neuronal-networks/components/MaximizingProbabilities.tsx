import React, { useState } from 'react';

type QuizOption = 'sin' | 'cos' | 'log' | 'exp';

const INITIAL_PROBS = [0.6, 0.2, 0.1, 0.7];

export const MaximizingProbabilities: React.FC = () => {
  const [probs, setProbs] = useState<number[]>(INITIAL_PROBS);
  const [scaleCount, setScaleCount] = useState<number>(100);
  const [selectedQuiz, setSelectedQuiz] = useState<QuizOption | null>(null);

  const updateProb = (index: number, value: number) => {
    setProbs((prev) => prev.map((p, i) => (i === index ? value : p)));
  };

  // Exact product vs. sum of natural logs
  const product = probs.reduce((acc, p) => acc * p, 1);
  const logOfProduct = Math.log(product);
  const sumOfLogs = probs.reduce((acc, p) => acc + Math.log(p), 0);

  // Underflow demonstration: multiplying N points each with P = 0.5
  const scaledProduct = Math.pow(0.5, scaleCount);
  const scaledLogSum = scaleCount * Math.log(0.5);

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-900">
          Maximizing Probabilities
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Turn hard-to-compute <span className="font-semibold text-slate-700">products</span> into manageable{' '}
          <span className="font-semibold text-indigo-700">sums</span> using the logarithm:{' '}
          <span className="font-mono font-semibold text-slate-700">
            ln(a · b) = ln(a) + ln(b)
          </span>
        </p>
      </div>

      {/* Interactive Probability Sliders */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
        {probs.map((p, idx) => (
          <div
            key={idx}
            className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2"
          >
            <div className="flex justify-between items-center text-xs">
              <span className="font-bold text-slate-700">P(point {idx + 1})</span>
              <span className="font-mono font-bold text-indigo-700">
                {p.toFixed(2)}
              </span>
            </div>
            <input
              type="range"
              min={0.05}
              max={0.95}
              step={0.05}
              value={p}
              onChange={(e) => updateProb(idx, Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
            <div className="text-[11px] font-mono text-slate-500 text-right">
              ln({p.toFixed(2)}) = {Math.log(p).toFixed(3)}
            </div>
          </div>
        ))}
      </div>

      {/* Product vs Sum of Logs Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="p-4 rounded-xl bg-slate-900 text-slate-100 space-y-2">
          <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
            1. Product of Probabilities
          </div>
          <div className="font-mono text-xs text-slate-300 break-words">
            {probs.map((p) => p.toFixed(2)).join(' × ')} ={' '}
            <span className="text-amber-400 font-bold text-sm">
              {product.toFixed(5)}
            </span>
          </div>
          <div className="pt-2 border-t border-slate-800 font-mono text-xs">
            ln(Product) ={' '}
            <span className="text-emerald-400 font-bold">
              {logOfProduct.toFixed(4)}
            </span>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-slate-900 text-slate-100 space-y-2">
          <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
            2. Sum of Log Probabilities
          </div>
          <div className="font-mono text-xs text-slate-300 break-words">
            {probs.map((p) => `(${Math.log(p).toFixed(2)})`).join(' + ')}
          </div>
          <div className="pt-2 border-t border-slate-800 font-mono text-xs">
            Σ ln(Pᵢ) ={' '}
            <span className="text-emerald-400 font-bold">
              {sumOfLogs.toFixed(4)}
            </span>{' '}
            <span className="text-[11px] text-slate-400 ml-1">(Exact match!)</span>
          </div>
        </div>
      </div>

      {/* Why Products Fail at Scale (Underflow Demo) */}
      <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-200 mb-6 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-indigo-800">
              Why Products Break at Scale (Underflow Demo)
            </div>
            <p className="text-xs text-indigo-900/80 mt-0.5">
              Imagine <span className="font-mono font-bold">{scaleCount}</span> data points, each with probability <span className="font-mono font-bold">0.5</span>:
            </p>
          </div>
          <div className="flex items-center gap-2">
            {[10, 100, 1000, 1500].map((n) => (
              <button
                key={n}
                onClick={() => setScaleCount(n)}
                className={`px-2.5 py-1 text-xs font-mono font-bold rounded-md border transition-colors cursor-pointer ${
                  scaleCount === n
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-white text-indigo-700 border-indigo-200 hover:bg-indigo-100'
                }`}
              >
                N={n}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
          <div className="p-3 rounded-lg bg-white border border-indigo-100">
            <div className="text-[10px] font-sans font-bold uppercase text-slate-400">
              Product: 0.5^{scaleCount}
            </div>
            <div
              className={`font-bold text-sm mt-0.5 ${
                scaledProduct === 0 ? 'text-rose-600' : 'text-slate-800'
              }`}
            >
              {scaledProduct === 0
                ? '0 (Floating-Point Underflow!)'
                : scaledProduct.toExponential(3)}
            </div>
          </div>

          <div className="p-3 rounded-lg bg-white border border-indigo-100">
            <div className="text-[10px] font-sans font-bold uppercase text-slate-400">
              Sum of Logs: {scaleCount} × ln(0.5)
            </div>
            <div className="font-bold text-sm text-emerald-700 mt-0.5">
              {scaledLogSum.toFixed(2)} (Clean & Stable)
            </div>
          </div>
        </div>
      </div>

      {/* Lesson Quiz Check */}
      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
        <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Quick Quiz: What function turns products into sums?
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {(['sin', 'cos', 'log', 'exp'] as QuizOption[]).map((opt) => {
            const isSelected = selectedQuiz === opt;
            const isCorrect = opt === 'log';
            return (
              <button
                key={opt}
                onClick={() => setSelectedQuiz(opt)}
                className={`py-2 px-3 rounded-lg font-mono text-sm font-bold border transition-colors cursor-pointer ${
                  isSelected
                    ? isCorrect
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-rose-600 text-white border-rose-600'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {opt}
              </button>
            );
          })}
        </div>

        {selectedQuiz && (
          <div
            className={`text-xs p-3 rounded-lg font-medium ${
              selectedQuiz === 'log'
                ? 'bg-emerald-100 text-emerald-900'
                : 'bg-rose-100 text-rose-900'
            }`}
          >
            {selectedQuiz === 'log'
              ? 'Correct! By the logarithm product rule, log(a · b) = log(a) + log(b), turning a product of probabilities into a sum.'
              : `Not quite—${selectedQuiz} does not convert multiplication into addition. Try the function that satisfies f(a · b) = f(a) + f(b).`}
          </div>
        )}
      </div>
    </div>
  );
};

export default MaximizingProbabilities;