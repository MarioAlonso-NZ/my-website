import React, { useState } from 'react';

const sigmoid = (z: number): number => 1 / (1 + Math.exp(-z));

const binaryLogLoss = (y: 0 | 1, yHat: number): number => {
  const eps = 1e-7;
  const p = Math.min(Math.max(yHat, eps), 1 - eps);
  return -(y * Math.log(p) + (1 - y) * Math.log(1 - p));
};

export const Feedforward: React.FC = () => {
  // Input vector x = [x1, x2] and true label y
  const [x1, setX1] = useState<number>(0.8);
  const [x2, setX2] = useState<number>(0.4);
  const [y, setY] = useState<0 | 1>(1);

  // Layer 1 weights W^(1) (2x2) and bias b^(1)
  const [w11, setW11] = useState<number>(1.5);
  const [w12, setW12] = useState<number>(-0.8);
  const [w21, setW21] = useState<number>(-1.0);
  const [w22, setW22] = useState<number>(1.8);
  const [b1_1, setB1_1] = useState<number>(0.2);
  const [b1_2, setB1_2] = useState<number>(-0.3);

  // Layer 2 weights W^(2) (1x2) and bias b^(2)
  const [v1, setV1] = useState<number>(2.0);
  const [v2, setV2] = useState<number>(1.5);
  const [b2, setB2] = useState<number>(-1.2);

  // Step 1: Layer 1 linear combination + sigmoid -> h = σ(W^(1)x + b^(1))
  const z1_1 = w11 * x1 + w12 * x2 + b1_1;
  const z1_2 = w21 * x1 + w22 * x2 + b1_2;
  const h1 = sigmoid(z1_1);
  const h2 = sigmoid(z1_2);

  // Step 2: Layer 2 linear combination + sigmoid -> ŷ = σ(W^(2)h + b^(2))
  const z2 = v1 * h1 + v2 * h2 + b2;
  const yHat = sigmoid(z2);

  // Step 3: Error Function E(W)
  const error = binaryLogLoss(y, yHat);

  const handleRandomize = () => {
    const r = () => Number((Math.random() * 4 - 2).toFixed(1));
    setW11(r());
    setW12(r());
    setW21(r());
    setW22(r());
    setB1_1(r());
    setB1_2(r());
    setV1(r());
    setV2(r());
    setB2(r());
  };

  const handleReset = () => {
    setX1(0.8);
    setX2(0.4);
    setY(1);
    setW11(1.5);
    setW12(-0.8);
    setW21(-1.0);
    setW22(1.8);
    setB1_1(0.2);
    setB1_2(-0.3);
    setV1(2.0);
    setV2(1.5);
    setB2(-1.2);
  };

  // Helper to style edge stroke by weight sign & magnitude
  const edgeStyle = (weight: number) => ({
    stroke: weight >= 0 ? '#0ea5e9' : '#f43f5e',
    strokeWidth: Math.min(4, Math.max(1.2, Math.abs(weight) * 1.4)),
    strokeOpacity: 0.75,
  });

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Feedforward &amp; Error Function
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Watch an input vector pass through matrix multiplications and sigmoids to produce{' '}
            <span className="font-mono font-semibold text-slate-700">
              ŷ = σ(W⁽²⁾ · σ(W⁽¹⁾x + b⁽¹⁾) + b⁽²⁾)
            </span>
            .
          </p>
        </div>

        <div className="flex gap-2 self-start sm:self-auto">
          <button
            onClick={handleRandomize}
            className="px-3 py-1.5 text-xs font-bold rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white transition-colors cursor-pointer"
          >
            Randomize Weights
          </button>
          <button
            onClick={handleReset}
            className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 transition-colors cursor-pointer"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Interactive Network Diagram */}
      <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 flex flex-col items-center">
        <svg
          viewBox="0 0 560 220"
          className="w-full max-w-xl h-auto"
          aria-label="Two-Layer Feedforward Neural Network"
        >
          {/* Layer 1 Edges: Input -> Hidden */}
          <line x1={80} y1={65} x2={270} y2={65} {...edgeStyle(w11)} />
          <line x1={80} y1={155} x2={270} y2={65} {...edgeStyle(w12)} />
          <line x1={80} y1={65} x2={270} y2={155} {...edgeStyle(w21)} />
          <line x1={80} y1={155} x2={270} y2={155} {...edgeStyle(w22)} />

          {/* Layer 2 Edges: Hidden -> Output */}
          <line x1={270} y1={65} x2={460} y2={110} {...edgeStyle(v1)} />
          <line x1={270} y1={155} x2={460} y2={110} {...edgeStyle(v2)} />

          {/* Edge Weight Labels */}
          <text x={170} y={56} textAnchor="middle" className="text-[10px] font-mono fill-slate-600 font-bold">
            {w11.toFixed(1)}
          </text>
          <text x={145} y={98} textAnchor="middle" className="text-[10px] font-mono fill-slate-500">
            {w12.toFixed(1)}
          </text>
          <text x={145} y={130} textAnchor="middle" className="text-[10px] font-mono fill-slate-500">
            {w21.toFixed(1)}
          </text>
          <text x={170} y={172} textAnchor="middle" className="text-[10px] font-mono fill-slate-600 font-bold">
            {w22.toFixed(1)}
          </text>
          <text x={365} y={78} textAnchor="middle" className="text-[10px] font-mono fill-slate-600 font-bold">
            {v1.toFixed(1)}
          </text>
          <text x={365} y={148} textAnchor="middle" className="text-[10px] font-mono fill-slate-600 font-bold">
            {v2.toFixed(1)}
          </text>

          {/* Input Nodes */}
          <g>
            <circle cx={80} cy={65} r={24} className="fill-sky-500 stroke-white" strokeWidth={2.5} />
            <text x={80} y={62} textAnchor="middle" className="text-[10px] fill-sky-100 font-bold">x₁</text>
            <text x={80} y={76} textAnchor="middle" className="text-[11px] font-mono fill-white font-bold">
              {x1.toFixed(1)}
            </text>

            <circle cx={80} cy={155} r={24} className="fill-sky-500 stroke-white" strokeWidth={2.5} />
            <text x={80} y={152} textAnchor="middle" className="text-[10px] fill-sky-100 font-bold">x₂</text>
            <text x={80} y={166} textAnchor="middle" className="text-[11px] font-mono fill-white font-bold">
              {x2.toFixed(1)}
            </text>
          </g>

          {/* Hidden Nodes */}
          <g>
            <circle cx={270} cy={65} r={26} className="fill-indigo-600 stroke-white" strokeWidth={2.5} />
            <text x={270} y={61} textAnchor="middle" className="text-[10px] fill-indigo-200 font-bold">h₁</text>
            <text x={270} y={76} textAnchor="middle" className="text-[11px] font-mono fill-white font-bold">
              {h1.toFixed(2)}
            </text>

            <circle cx={270} cy={155} r={26} className="fill-indigo-600 stroke-white" strokeWidth={2.5} />
            <text x={270} y={151} textAnchor="middle" className="text-[10px] fill-indigo-200 font-bold">h₂</text>
            <text x={270} y={166} textAnchor="middle" className="text-[11px] font-mono fill-white font-bold">
              {h2.toFixed(2)}
            </text>
          </g>

          {/* Output Node */}
          <g>
            <circle cx={460} cy={110} r={28} className="fill-emerald-600 stroke-white" strokeWidth={2.5} />
            <text x={460} y={105} textAnchor="middle" className="text-[10px] fill-emerald-100 font-bold">ŷ</text>
            <text x={460} y={121} textAnchor="middle" className="text-[12px] font-mono fill-white font-extrabold">
              {yHat.toFixed(3)}
            </text>
          </g>

          {/* Layer Titles */}
          <text x={80} y={208} textAnchor="middle" className="text-[11px] font-bold fill-slate-500">
            Input Layer (x)
          </text>
          <text x={270} y={208} textAnchor="middle" className="text-[11px] font-bold fill-slate-500">
            Hidden Layer (σ)
          </text>
          <text x={460} y={208} textAnchor="middle" className="text-[11px] font-bold fill-slate-500">
            Output Layer (σ)
          </text>
        </svg>

        <div className="flex gap-5 text-[11px] text-slate-500 mt-1">
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-0.5 bg-sky-500 inline-block" /> Positive weight
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-0.5 bg-rose-500 inline-block" /> Negative weight
          </span>
        </div>
      </div>

      {/* Controls & Step-by-Step Math */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        {/* Left: Sliders */}
        <div className="space-y-4">
          {/* Inputs & True Label */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Input Vector x &amp; Label y
              </span>
              <button
                onClick={() => setY(y === 1 ? 0 : 1)}
                className={`px-2.5 py-1 rounded-md text-xs font-bold text-white cursor-pointer transition-colors ${
                  y === 1 ? 'bg-sky-600 hover:bg-sky-700' : 'bg-rose-600 hover:bg-rose-700'
                }`}
              >
                True Label y = {y}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-semibold text-slate-600">x₁</span>
                  <span className="font-mono font-bold">{x1.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min={-2}
                  max={2}
                  step={0.1}
                  value={x1}
                  onChange={(e) => setX1(Number(e.target.value))}
                  className="w-full accent-sky-600"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-semibold text-slate-600">x₂</span>
                  <span className="font-mono font-bold">{x2.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min={-2}
                  max={2}
                  step={0.1}
                  value={x2}
                  onChange={(e) => setX2(Number(e.target.value))}
                  className="w-full accent-sky-600"
                />
              </div>
            </div>
          </div>

          {/* Layer 2 Weights (Quickest way to see output shift) */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Layer 2 Parameters (W⁽²⁾, b⁽²⁾)
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-mono">W₁₁⁽²⁾</span>
                  <span className="font-mono font-bold">{v1.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min={-3}
                  max={3}
                  step={0.1}
                  value={v1}
                  onChange={(e) => setV1(Number(e.target.value))}
                  className="w-full accent-indigo-600"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-mono">W₂₁⁽²⁾</span>
                  <span className="font-mono font-bold">{v2.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min={-3}
                  max={3}
                  step={0.1}
                  value={v2}
                  onChange={(e) => setV2(Number(e.target.value))}
                  className="w-full accent-indigo-600"
                />
              </div>
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-mono">b⁽²⁾</span>
                  <span className="font-mono font-bold">{b2.toFixed(1)}</span>
                </div>
                <input
                  type="range"
                  min={-3}
                  max={3}
                  step={0.1}
                  value={b2}
                  onChange={(e) => setB2(Number(e.target.value))}
                  className="w-full accent-indigo-600"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right: Step-by-Step Feedforward + Error Function Readout */}
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs space-y-2.5">
            <div className="text-[10px] font-sans font-bold uppercase tracking-wider text-slate-400">
              Feedforward Trace
            </div>

            <div className="space-y-1">
              <div className="text-slate-400">1. Hidden Layer: h = σ(W⁽¹⁾x + b⁽¹⁾)</div>
              <div className="text-sky-400">
                h₁ = σ({z1_1.toFixed(2)}) = {h1.toFixed(3)}
              </div>
              <div className="text-sky-400">
                h₂ = σ({z1_2.toFixed(2)}) = {h2.toFixed(3)}
              </div>
            </div>

            <div className="pt-2 border-t border-slate-800 space-y-1">
              <div className="text-slate-400">2. Output Layer: ŷ = σ(W⁽²⁾ · h + b⁽²⁾)</div>
              <div className="text-emerald-400 font-bold">
                ŷ = σ({z2.toFixed(2)}) = {yHat.toFixed(4)}
              </div>
            </div>
          </div>

          {/* Error Function Card */}
          <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-200 space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-700">
                Error Function E(W)
              </span>
              <span
                className={`font-mono text-lg font-extrabold ${
                  error < 0.35 ? 'text-emerald-700' : 'text-rose-600'
                }`}
              >
                {error.toFixed(4)}
              </span>
            </div>
            <div className="font-mono text-[11px] text-indigo-900">
              E(W) = −[ y·ln(ŷ) + (1 − y)·ln(1 − ŷ) ]
            </div>
            <p className="text-xs text-indigo-950/80 pt-1">
              The error formula is identical to logistic regression—only <span className="font-mono font-semibold">ŷ</span> now comes from nested matrix multiplications and sigmoids.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Feedforward;