import React, { useState } from 'react';

export const Perceptron: React.FC = () => {
  // Inputs (default: student with test = 7, grades = 6)
  const [x1, setX1] = useState<number>(7);
  const [x2, setX2] = useState<number>(6);

  // Weights & Bias (default: original model 2*test + 1*grades - 18)
  const [w1, setW1] = useState<number>(2);
  const [w2, setW2] = useState<number>(1);
  const [bias, setBias] = useState<number>(-18);

  // Linear combination: Wx + b
  const linearOutput = w1 * x1 + w2 * x2 + bias;

  // Step Function: y = 1 if x >= 0, else 0
  const output: 0 | 1 = linearOutput >= 0 ? 1 : 0;

  const applyPreset = (preset: 'original' | 'quiz') => {
    setX1(7);
    setX2(6);
    setW2(1);
    setBias(-18);
    setW1(preset === 'original' ? 2 : 1.5);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800">
      {/* Header & Presets */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Perceptron (Artificial Neuron)
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Computes <span className="font-mono font-semibold text-slate-700">Wx + b</span> and applies the{' '}
            <span className="font-semibold text-slate-700">Step Function</span>.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => applyPreset('original')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
              w1 === 2 && x1 === 7 && x2 === 6 && bias === -18
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            Original (w₁ = 2)
          </button>
          <button
            onClick={() => applyPreset('quiz')}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors cursor-pointer ${
              w1 === 1.5 && x1 === 7 && x2 === 6 && bias === -18
                ? 'bg-indigo-600 text-white border-indigo-600'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            Quiz Model (w₁ = 1.5)
          </button>
        </div>
      </div>

      {/* Interactive SVG Perceptron Diagram */}
      <div className="bg-slate-900 rounded-xl p-4 mb-6 overflow-x-auto">
        <svg
          viewBox="0 0 680 280"
          className="w-full h-auto min-w-[540px]"
          aria-label="Perceptron Diagram"
        >
          <defs>
            <marker
              id="arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#f43f5e" />
            </marker>
          </defs>

          {/* Edges: Inputs -> Central Node */}
          <line x1="105" y1="55" x2="275" y2="115" stroke="#f43f5e" strokeWidth="3" markerEnd="url(#arrow)" />
          <line x1="105" y1="140" x2="265" y2="140" stroke="#f43f5e" strokeWidth="3" markerEnd="url(#arrow)" />
          <line x1="105" y1="225" x2="275" y2="165" stroke="#f43f5e" strokeWidth="3" markerEnd="url(#arrow)" />

          {/* Edge: Central Node -> Output */}
          <line x1="435" y1="140" x2="535" y2="140" stroke="#f43f5e" strokeWidth="3" markerEnd="url(#arrow)" />

          {/* Weight Labels */}
          <text x="185" y="72" fill="#e2e8f0" className="font-mono text-xs font-bold" textAnchor="middle">
            w₁ = {w1}
          </text>
          <text x="185" y="130" fill="#e2e8f0" className="font-mono text-xs font-bold" textAnchor="middle">
            w₂ = {w2}
          </text>
          <text x="185" y="212" fill="#e2e8f0" className="font-mono text-xs font-bold" textAnchor="middle">
            b = {bias}
          </text>

          {/* Input Node x1 */}
          <circle cx="70" cy="55" r="30" fill="#ffffff" stroke="#f43f5e" strokeWidth="4" />
          <text x="70" y="51" textAnchor="middle" fill="#475569" className="text-[11px] font-semibold">
            x₁
          </text>
          <text x="70" y="68" textAnchor="middle" fill="#0f172a" className="font-mono text-sm font-bold">
            {x1}
          </text>

          {/* Input Node x2 */}
          <circle cx="70" cy="140" r="30" fill="#ffffff" stroke="#f43f5e" strokeWidth="4" />
          <text x="70" y="136" textAnchor="middle" fill="#475569" className="text-[11px] font-semibold">
            x₂
          </text>
          <text x="70" y="153" textAnchor="middle" fill="#0f172a" className="font-mono text-sm font-bold">
            {x2}
          </text>

          {/* Bias Input Node (constant 1) */}
          <circle cx="70" cy="225" r="30" fill="#ffffff" stroke="#f43f5e" strokeWidth="4" />
          <text x="70" y="221" textAnchor="middle" fill="#475569" className="text-[10px] font-semibold">
            bias
          </text>
          <text x="70" y="238" textAnchor="middle" fill="#0f172a" className="font-mono text-sm font-bold">
            1
          </text>

          {/* Central Summation & Activation Node */}
          <circle cx="355" cy="140" r="78" fill="#ffffff" stroke="#f43f5e" strokeWidth="5" />
          <text x="355" y="116" textAnchor="middle" fill="#64748b" className="font-mono text-xs font-semibold">
            Wx + b = Σ wᵢxᵢ + b
          </text>
          <text x="355" y="145" textAnchor="middle" fill="#0f172a" className="font-mono text-xl font-extrabold">
            {linearOutput.toFixed(1)}
          </text>
          <text x="355" y="172" textAnchor="middle" fill="#4f46e5" className="font-mono text-xs font-bold">
            {linearOutput >= 0 ? '≥ 0 (True)' : '< 0 (False)'}
          </text>

          {/* Output Node */}
          <circle
            cx="595"
            cy="140"
            r="48"
            fill={output === 1 ? '#ecfdf5' : '#fff1f2'}
            stroke={output === 1 ? '#10b981' : '#f43f5e'}
            strokeWidth="5"
          />
          <text
            x="595"
            y="134"
            textAnchor="middle"
            fill={output === 1 ? '#047857' : '#be123c'}
            className="font-mono text-base font-extrabold"
          >
            {output === 1 ? 'YES: 1' : 'NO: 0'}
          </text>
          <text
            x="595"
            y="156"
            textAnchor="middle"
            fill={output === 1 ? '#065f46' : '#9f1239'}
            className="text-xs font-semibold"
          >
            {output === 1 ? 'Accepted' : 'Rejected'}
          </text>
        </svg>
      </div>

      {/* Controls & Step Function Reference */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Inputs & Weights Sliders */}
        <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Adjust Inputs & Weights
          </h3>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <label htmlFor="p-x1">Test Score (x₁)</label>
                <span className="font-mono font-bold">{x1}</span>
              </div>
              <input
                id="p-x1"
                type="range"
                min={0}
                max={10}
                step={0.5}
                value={x1}
                onChange={(e) => setX1(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <label htmlFor="p-w1">Weight 1 (w₁)</label>
                <span className="font-mono font-bold">{w1}</span>
              </div>
              <input
                id="p-w1"
                type="range"
                min={-5}
                max={5}
                step={0.5}
                value={w1}
                onChange={(e) => setW1(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <label htmlFor="p-x2">Grades (x₂)</label>
                <span className="font-mono font-bold">{x2}</span>
              </div>
              <input
                id="p-x2"
                type="range"
                min={0}
                max={10}
                step={0.5}
                value={x2}
                onChange={(e) => setX2(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <label htmlFor="p-w2">Weight 2 (w₂)</label>
                <span className="font-mono font-bold">{w2}</span>
              </div>
              <input
                id="p-w2"
                type="range"
                min={-5}
                max={5}
                step={0.5}
                value={w2}
                onChange={(e) => setW2(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <label htmlFor="p-bias">Bias (b)</label>
              <span className="font-mono font-bold">{bias}</span>
            </div>
            <input
              id="p-bias"
              type="range"
              min={-30}
              max={10}
              step={1}
              value={bias}
              onChange={(e) => setBias(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
          </div>
        </div>

        {/* Equation & Step Function Card */}
        <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-4">
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Calculation Breakdown
            </h3>
            <div className="p-3 bg-white rounded border border-slate-200 font-mono text-xs sm:text-sm text-slate-700">
              ({w1})({x1}) + ({w2})({x2}) + ({bias}) ={' '}
              <span className="font-bold text-indigo-700">
                {linearOutput.toFixed(1)}
              </span>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Step Function Activation
            </h3>
            <div className="grid grid-cols-2 gap-2 font-mono text-xs">
              <div
                className={`p-2.5 rounded border ${
                  output === 1
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-900 font-bold'
                    : 'bg-white border-slate-200 text-slate-400'
                }`}
              >
                y = 1 if z ≥ 0
              </div>
              <div
                className={`p-2.5 rounded border ${
                  output === 0
                    ? 'bg-rose-50 border-rose-300 text-rose-900 font-bold'
                    : 'bg-white border-slate-200 text-slate-400'
                }`}
              >
                y = 0 if z &lt; 0
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Perceptron;