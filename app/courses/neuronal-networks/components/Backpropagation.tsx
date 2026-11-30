import React, { useState } from 'react';

type PassView = 'forward' | 'backward';

const sigmoid = (z: number): number => 1 / (1 + Math.exp(-z));
const sigmoidPrime = (sigVal: number): number => sigVal * (1 - sigVal);

const binaryLogLoss = (y: 0 | 1, yHat: number): number => {
  const eps = 1e-7;
  const p = Math.min(Math.max(yHat, eps), 1 - eps);
  return -(y * Math.log(p) + (1 - y) * Math.log(1 - p));
};

export const Backpropagation: React.FC = () => {
  // Inputs, true label & learning rate
  const [x1, setX1] = useState<number>(1.0);
  const [x2, setX2] = useState<number>(0.5);
  const [y, setY] = useState<0 | 1>(1);
  const [alpha, setAlpha] = useState<number>(0.5);

  // Layer 1 weights W^(1) and biases b^(1)
  const [w11, setW11] = useState<number>(0.4);
  const [w12, setW12] = useState<number>(-0.3);
  const [w21, setW21] = useState<number>(-0.5);
  const [w22, setW22] = useState<number>(0.6);
  const [b1_1, setB1_1] = useState<number>(0.1);
  const [b1_2, setB1_2] = useState<number>(-0.2);

  // Layer 2 weights W^(2) and bias b^(2)
  const [v1, setV1] = useState<number>(-0.8);
  const [v2, setV2] = useState<number>(-0.4);
  const [b2, setB2] = useState<number>(0.2);

  const [steps, setSteps] = useState<number>(0);
  const [passView, setPassView] = useState<PassView>('backward');

  // --- 1. FORWARD PASS ---
  const z1_1 = w11 * x1 + w12 * x2 + b1_1;
  const z1_2 = w21 * x1 + w22 * x2 + b1_2;
  const h1 = sigmoid(z1_1);
  const h2 = sigmoid(z1_2);

  const z2 = v1 * h1 + v2 * h2 + b2;
  const yHat = sigmoid(z2);
  const error = binaryLogLoss(y, yHat);

  // --- 2. BACKWARD PASS (CHAIN RULE) ---
  // For binary cross-entropy + sigmoid output:
  // dE/dz2 = (dE/dyHat) * (dyHat/dz2) = yHat - y
  const dEdYHat = -(y / Math.max(yHat, 1e-7) - (1 - y) / Math.max(1 - yHat, 1e-7));
  const dYHatdZ2 = sigmoidPrime(yHat);
  const delta2 = yHat - y; // simplifies cleanly to yHat - y

  // Layer 2 gradients
  const dEdV1 = delta2 * h1;
  const dEdV2 = delta2 * h2;
  const dEdB2 = delta2;

  // Spread error backward to hidden layer via chain rule
  const dH1dZ1_1 = sigmoidPrime(h1);
  const dH2dZ1_2 = sigmoidPrime(h2);
  const delta1_1 = delta2 * v1 * dH1dZ1_1;
  const delta1_2 = delta2 * v2 * dH2dZ1_2;

  // Layer 1 gradients
  const dEdW11 = delta1_1 * x1;
  const dEdW12 = delta1_1 * x2;
  const dEdB1_1 = delta1_1;
  const dEdW21 = delta1_2 * x1;
  const dEdW22 = delta1_2 * x2;
  const dEdB1_2 = delta1_2;

  // --- 3. WEIGHT UPDATE STEP ---
  const runBackpropSteps = (count: number) => {
    let cw11 = w11, cw12 = w12, cw21 = w21, cw22 = w22;
    let cb1_1 = b1_1, cb1_2 = b1_2;
    let cv1 = v1, cv2 = v2, cb2 = b2;

    for (let i = 0; i < count; i++) {
      const ch1 = sigmoid(cw11 * x1 + cw12 * x2 + cb1_1);
      const ch2 = sigmoid(cw21 * x1 + cw22 * x2 + cb1_2);
      const cyHat = sigmoid(cv1 * ch1 + cv2 * ch2 + cb2);

      const d2 = cyHat - y;
      const d1_1 = d2 * cv1 * sigmoidPrime(ch1);
      const d1_2 = d2 * cv2 * sigmoidPrime(ch2);

      cv1 -= alpha * (d2 * ch1);
      cv2 -= alpha * (d2 * ch2);
      cb2 -= alpha * d2;

      cw11 -= alpha * (d1_1 * x1);
      cw12 -= alpha * (d1_1 * x2);
      cb1_1 -= alpha * d1_1;

      cw21 -= alpha * (d1_2 * x1);
      cw22 -= alpha * (d1_2 * x2);
      cb1_2 -= alpha * d1_2;
    }

    setW11(cw11);
    setW12(cw12);
    setW21(cw21);
    setW22(cw22);
    setB1_1(cb1_1);
    setB1_2(cb1_2);
    setV1(cv1);
    setV2(cv2);
    setB2(cb2);
    setSteps((prev) => prev + count);
  };

  const handleReset = () => {
    setW11(0.4);
    setW12(-0.3);
    setW21(-0.5);
    setW22(0.6);
    setB1_1(0.1);
    setB1_2(-0.2);
    setV1(-0.8);
    setV2(-0.4);
    setB2(0.2);
    setSteps(0);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Backpropagation</h2>
          <p className="text-sm text-slate-500 mt-1">
            Spread the output error backward through the network using the{' '}
            <span className="font-semibold text-slate-700">Chain Rule</span> to update every weight.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => runBackpropSteps(1)}
            className="px-3 py-1.5 text-xs font-bold rounded-lg border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 transition-colors cursor-pointer"
          >
            +1 Backprop Step
          </button>
          <button
            onClick={() => runBackpropSteps(20)}
            className="px-3.5 py-1.5 text-xs font-bold rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white transition-colors cursor-pointer"
          >
            Train (+20 Steps)
          </button>
          <button
            onClick={handleReset}
            className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 transition-colors cursor-pointer"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Network Diagram with Forward / Backward View Toggle */}
      <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
            {passView === 'forward'
              ? 'Forward Pass: x → h → ŷ'
              : 'Backward Pass: E → W⁽²⁾ → W⁽¹⁾ (Gradients)'}
          </div>

          <div className="flex gap-1 bg-slate-200/70 p-1 rounded-lg self-start sm:self-auto">
            <button
              onClick={() => setPassView('forward')}
              className={`px-3 py-1 text-xs font-bold rounded-md transition-colors cursor-pointer ${
                passView === 'forward'
                  ? 'bg-sky-600 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Forward →
            </button>
            <button
              onClick={() => setPassView('backward')}
              className={`px-3 py-1 text-xs font-bold rounded-md transition-colors cursor-pointer ${
                passView === 'backward'
                  ? 'bg-rose-600 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              ← Backward (∇E)
            </button>
          </div>
        </div>

        <svg
          viewBox="0 0 580 210"
          className="w-full max-w-2xl mx-auto h-auto"
          aria-label="Backpropagation Network Diagram"
        >
          <defs>
            <marker
              id="bp-arrow-fwd"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#0ea5e9" />
            </marker>
            <marker
              id="bp-arrow-bwd"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#f43f5e" />
            </marker>
          </defs>

          {/* Highlighted Path for W11^(1): x1 <-> h1 <-> yHat */}
          <line
            x1={passView === 'forward' ? 105 : 235}
            y1={60}
            x2={passView === 'forward' ? 235 : 105}
            y2={60}
            stroke={passView === 'forward' ? '#0ea5e9' : '#f43f5e'}
            strokeWidth={3}
            markerEnd={passView === 'forward' ? 'url(#bp-arrow-fwd)' : 'url(#bp-arrow-bwd)'}
          />
          <line
            x1={passView === 'forward' ? 295 : 425}
            y1={passView === 'forward' ? 68 : 98}
            x2={passView === 'forward' ? 425 : 295}
            y2={passView === 'forward' ? 98 : 68}
            stroke={passView === 'forward' ? '#0ea5e9' : '#f43f5e'}
            strokeWidth={3}
            markerEnd={passView === 'forward' ? 'url(#bp-arrow-fwd)' : 'url(#bp-arrow-bwd)'}
          />

          {/* Secondary Edges */}
          <line x1={105} y1={150} x2={238} y2={68} stroke="#cbd5e1" strokeWidth={1.5} />
          <line x1={105} y1={68} x2={238} y2={150} stroke="#cbd5e1" strokeWidth={1.5} />
          <line x1={105} y1={150} x2={238} y2={150} stroke="#cbd5e1" strokeWidth={1.5} />
          <line x1={295} y1={142} x2={428} y2={112} stroke="#cbd5e1" strokeWidth={1.5} />

          {/* Edge Labels (Weights vs Gradients) */}
          <text x={170} y={48} textAnchor="middle" className="text-[10px] font-mono font-bold fill-slate-700">
            {passView === 'forward'
              ? `W₁₁⁽¹⁾ = ${w11.toFixed(2)}`
              : `∂E/∂W₁₁⁽¹⁾ = ${dEdW11.toFixed(3)}`}
          </text>
          <text x={365} y={70} textAnchor="middle" className="text-[10px] font-mono font-bold fill-slate-700">
            {passView === 'forward'
              ? `W₁₁⁽²⁾ = ${v1.toFixed(2)}`
              : `∂E/∂W₁₁⁽²⁾ = ${dEdV1.toFixed(3)}`}
          </text>

          {/* Input Nodes */}
          <circle cx={80} cy={60} r={24} className="fill-sky-500 stroke-white" strokeWidth={2.5} />
          <text x={80} y={57} textAnchor="middle" className="text-[10px] fill-sky-100 font-bold">x₁</text>
          <text x={80} y={71} textAnchor="middle" className="text-[11px] font-mono fill-white font-bold">
            {x1.toFixed(1)}
          </text>

          <circle cx={80} cy={150} r={24} className="fill-sky-500 stroke-white" strokeWidth={2.5} />
          <text x={80} y={147} textAnchor="middle" className="text-[10px] fill-sky-100 font-bold">x₂</text>
          <text x={80} y={161} textAnchor="middle" className="text-[11px] font-mono fill-white font-bold">
            {x2.toFixed(1)}
          </text>

          {/* Hidden Nodes */}
          <circle cx={265} cy={60} r={26} className="fill-indigo-600 stroke-white" strokeWidth={2.5} />
          <text x={265} y={56} textAnchor="middle" className="text-[10px] fill-indigo-200 font-bold">h₁</text>
          <text x={265} y={71} textAnchor="middle" className="text-[11px] font-mono fill-white font-bold">
            {h1.toFixed(2)}
          </text>

          <circle cx={265} cy={150} r={26} className="fill-indigo-600 stroke-white" strokeWidth={2.5} />
          <text x={265} y={146} textAnchor="middle" className="text-[10px] fill-indigo-200 font-bold">h₂</text>
          <text x={265} y={161} textAnchor="middle" className="text-[11px] font-mono fill-white font-bold">
            {h2.toFixed(2)}
          </text>

          {/* Output Node */}
          <circle cx={455} cy={105} r={28} className="fill-emerald-600 stroke-white" strokeWidth={2.5} />
          <text x={455} y={100} textAnchor="middle" className="text-[10px] fill-emerald-100 font-bold">ŷ</text>
          <text x={455} y={116} textAnchor="middle" className="text-[12px] font-mono fill-white font-extrabold">
            {yHat.toFixed(3)}
          </text>

          {/* Error Pill */}
          <rect x={505} y={84} width={66} height={42} rx={8} className="fill-rose-50 stroke-rose-300" strokeWidth={1.5} />
          <text x={538} y={100} textAnchor="middle" className="text-[9px] font-bold uppercase fill-rose-600">Error E</text>
          <text x={538} y={116} textAnchor="middle" className="text-[11px] font-mono font-extrabold fill-rose-800">
            {error.toFixed(3)}
          </text>
        </svg>
      </div>

      {/* Controls & Chain Rule Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        {/* Left: Controls & Metrics */}
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-2.5 text-center">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-[10px] font-bold uppercase text-slate-400">Steps</div>
              <div className="font-mono text-lg font-extrabold text-slate-900">{steps}</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-[10px] font-bold uppercase text-slate-400">Pred (ŷ)</div>
              <div className="font-mono text-lg font-extrabold text-indigo-700">{yHat.toFixed(3)}</div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-[10px] font-bold uppercase text-slate-400">Error (E)</div>
              <div className={`font-mono text-lg font-extrabold ${error < 0.15 ? 'text-emerald-600' : 'text-rose-600'}`}>
                {error.toFixed(3)}
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Training Sample &amp; Learning Rate
              </span>
              <button
                onClick={() => setY(y === 1 ? 0 : 1)}
                className={`px-2.5 py-1 rounded-md text-xs font-bold text-white cursor-pointer transition-colors ${
                  y === 1 ? 'bg-sky-600 hover:bg-sky-700' : 'bg-rose-600 hover:bg-rose-700'
                }`}
              >
                Target y = {y}
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3">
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
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="font-semibold text-slate-600">α</span>
                  <span className="font-mono font-bold">{alpha.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={0.05}
                  max={1.0}
                  step={0.05}
                  value={alpha}
                  onChange={(e) => setAlpha(Number(e.target.value))}
                  className="w-full accent-indigo-600"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right: Chain Rule & Sigmoid Derivative Box */}
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs space-y-2.5">
            <div className="text-[10px] font-sans font-bold uppercase tracking-wider text-slate-400">
              Chain Rule for W₁₁⁽¹⁾
            </div>
            <div className="text-slate-300 leading-relaxed">
              ∂E/∂W₁₁⁽¹⁾ = (∂E/∂ŷ)(∂ŷ/∂z₂)(∂z₂/∂h₁)(∂h₁/∂z₁)(∂z₁/∂W₁₁⁽¹⁾)
            </div>
            <div className="pt-2 border-t border-slate-800 space-y-1 text-[11px]">
              <div className="flex justify-between">
                <span className="text-slate-400">∂E/∂z₂ = (ŷ − y)</span>
                <span className="text-rose-400">{delta2.toFixed(4)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">∂z₂/∂h₁ = W₁₁⁽²⁾</span>
                <span className="text-sky-400">{v1.toFixed(4)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">σ&apos;(z₁) = h₁(1 − h₁)</span>
                <span className="text-emerald-400">{dH1dZ1_1.toFixed(4)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">∂z₁/∂W₁₁⁽¹⁾ = x₁</span>
                <span className="text-amber-400">{x1.toFixed(2)}</span>
              </div>
              <div className="flex justify-between pt-1.5 border-t border-slate-800 font-bold text-xs">
                <span className="text-white">∂E/∂W₁₁⁽¹⁾</span>
                <span className="text-rose-400">{dEdW11.toFixed(4)}</span>
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-indigo-50 border border-indigo-100 text-xs text-indigo-950 leading-relaxed">
            <strong>Sigmoid Derivative Shortcut:</strong> Because{' '}
            <span className="font-mono font-semibold">σ&apos;(x) = σ(x)(1 − σ(x))</span>, backpropagation reuses each node&apos;s forward activation (<span className="font-mono">h₁</span>, <span className="font-mono">ŷ</span>) instead of recomputing exponentials.
            <span className="block mt-1 text-[11px] font-mono text-indigo-800/80">
              Here: ∂E/∂ŷ = {dEdYHat.toFixed(2)}, σ&apos;(z₂) = {dYHatdZ2.toFixed(3)} → product = {delta2.toFixed(3)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Backpropagation;