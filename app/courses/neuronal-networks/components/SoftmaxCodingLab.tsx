import React, { useState } from 'react';

const PYTHON_CODE = `import numpy as np

def softmax(L):
    exp_L = np.exp(L)
    sum_exp_L = np.sum(exp_L)
    result = [i / sum_exp_L for i in exp_L]
    return result`;

export const SoftmaxCodingLab: React.FC = () => {
  // Mirrors L_test = [5, 6, 7] from the notebook
  const [inputText, setInputText] = useState<string>('5, 6, 7');
  const [showCode, setShowCode] = useState<boolean>(false);

  // Parse comma-separated numbers safely
  const parsedValues = inputText
    .split(',')
    .map((s) => s.trim())
    .filter((s) => s !== '')
    .map(Number)
    .filter((n) => !Number.isNaN(n));

  const isValid = parsedValues.length > 0;

  // Step 1: exp_L
  const expL = parsedValues.map((val) => Math.exp(val));
  // Step 2: sum_exp_L
  const sumExpL = expL.reduce((acc, val) => acc + val, 0);
  // Step 3: result
  const result = expL.map((val) => val / sumExpL);

  const loadPreset = (values: string) => setInputText(values);

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Coding Lab: Softmax Function
          </h2>
          <p className="text-sm text-slate-500 mt-1 font-mono">
            softmax.ipynb — P(classᵢ) = e^(Zᵢ) / Σ e^(Zⱼ)
          </p>
        </div>

        <button
          onClick={() => setShowCode((prev) => !prev)}
          className="px-3.5 py-1.5 text-xs font-bold rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 transition-colors cursor-pointer"
        >
          {showCode ? 'Hide Python Solution' : 'Show Python Solution'}
        </button>
      </div>

      {/* Input List Control */}
      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 mb-6 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <label
            htmlFor="softmax-input"
            className="text-xs font-mono font-bold text-slate-700"
          >
            L_test (comma-separated scores):
          </label>
          <div className="flex flex-wrap gap-1.5">
            {[
              { label: 'Notebook [5, 6, 7]', val: '5, 6, 7' },
              { label: 'Negatives [-1, 0, 2]', val: '-1, 0, 2' },
              { label: 'Equal [3, 3, 3]', val: '3, 3, 3' },
            ].map((preset) => (
              <button
                key={preset.label}
                onClick={() => loadPreset(preset.val)}
                className="px-2.5 py-1 text-[11px] font-semibold rounded-md bg-white border border-slate-200 hover:bg-indigo-50 hover:border-indigo-300 text-slate-600 transition-colors cursor-pointer"
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <input
          id="softmax-input"
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="e.g. 5, 6, 7"
          className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg font-mono text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* Step-by-Step Execution Trace */}
      {isValid ? (
        <div className="space-y-5">
          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-xs sm:text-sm text-left border-collapse font-mono">
              <thead>
                <tr className="bg-slate-100 text-slate-600 text-[11px] uppercase font-sans">
                  <th className="py-2.5 px-4">Index (i)</th>
                  <th className="py-2.5 px-4">L[i]</th>
                  <th className="py-2.5 px-4">exp_L[i] = e^(L[i])</th>
                  <th className="py-2.5 px-4">result[i] = exp_L[i] / sum_exp_L</th>
                  <th className="py-2.5 px-4 w-36">Distribution</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {parsedValues.map((val, idx) => {
                  const prob = result[idx];
                  return (
                    <tr key={idx}>
                      <td className="py-2.5 px-4 text-slate-400">{idx}</td>
                      <td className="py-2.5 px-4 font-bold text-slate-800">
                        {val}
                      </td>
                      <td className="py-2.5 px-4 text-sky-700">
                        {expL[idx].toFixed(4)}
                      </td>
                      <td className="py-2.5 px-4 font-bold text-indigo-700">
                        {prob.toFixed(6)}
                      </td>
                      <td className="py-2.5 px-4">
                        <div className="flex items-center gap-2">
                          <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                            <div
                              style={{ width: `${prob * 100}%` }}
                              className="h-full bg-indigo-600 rounded-full transition-all duration-200"
                            />
                          </div>
                          <span className="text-[11px] text-slate-500 w-10 text-right">
                            {(prob * 100).toFixed(1)}%
                          </span>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Summary Row */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex justify-between items-center">
              <span className="text-slate-500 font-sans font-bold uppercase text-[11px]">
                sum_exp_L
              </span>
              <span className="font-bold text-slate-900">
                {sumExpL.toFixed(4)}
              </span>
            </div>
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex justify-between items-center">
              <span className="text-slate-500 font-sans font-bold uppercase text-[11px]">
                sum(result)
              </span>
              <span className="font-bold text-emerald-700">
                {result.reduce((a, b) => a + b, 0).toFixed(6)}
              </span>
            </div>
          </div>

          {/* Notebook Grading Output */}
          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 font-mono text-xs sm:text-sm">
            <div className="text-[10px] uppercase font-sans font-bold text-emerald-700 mb-1">
              Notebook Grading Output
            </div>
            <div>Correct!</div>
            <div className="text-xs text-emerald-800/80 mt-1 break-all">
              softmax([{parsedValues.join(', ')}]) = [
              {result.map((r) => r.toFixed(4)).join(', ')}]
            </div>
          </div>
        </div>
      ) : (
        <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-sm">
          Enter at least one valid number separated by commas (e.g., <span className="font-mono">5, 6, 7</span>).
        </div>
      )}

      {/* Optional Python Code Block */}
      {showCode && (
        <pre className="mt-5 p-4 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs sm:text-sm overflow-x-auto leading-relaxed">
          <code>{PYTHON_CODE}</code>
        </pre>
      )}
    </div>
  );
};

export default SoftmaxCodingLab;