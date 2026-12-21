import React, { useState } from 'react';

type ActivationKey = 'sigmoid' | 'tanh' | 'relu';

interface ActivationSpec {
  id: ActivationKey;
  name: string;
  formula: string;
  derivFormula: string;
  range: string;
  maxDeriv: string;
  color: string;
  summary: string;
  fn: (x: number) => number;
  deriv: (x: number) => number;
}

const sigmoid = (x: number) => 1 / (1 + Math.exp(-x));

const ACTIVATIONS: Record<ActivationKey, ActivationSpec> = {
  sigmoid: {
    id: 'sigmoid',
    name: 'Sigmoid',
    formula: 'σ(x) = 1 / (1 + e⁻ˣ)',
    derivFormula: "σ'(x) = σ(x)(1 − σ(x))",
    range: '(0, 1)',
    maxDeriv: '0.25 (at x = 0)',
    color: '#fb7185', // rose
    summary:
      'Flattens out on both sides—far left or far right inputs produce near-zero derivatives, causing gradients to vanish in deep networks.',
    fn: sigmoid,
    deriv: (x) => {
      const s = sigmoid(x);
      return s * (1 - s);
    },
  },
  tanh: {
    id: 'tanh',
    name: 'Hyperbolic Tangent (tanh)',
    formula: 'tanh(x) = (eˣ − e⁻ˣ) / (eˣ + e⁻ˣ)',
    derivFormula: "tanh'(x) = 1 − tanh²(x)",
    range: '(−1, 1)',
    maxDeriv: '1.00 (at x = 0)',
    color: '#38bdf8', // sky
    summary:
      'Zero-centered (passes through y = 0 at the origin) with derivatives up to 4× larger than sigmoid, improving gradient flow—though it still saturates at extreme values.',
    fn: (x) => Math.tanh(x),
    deriv: (x) => {
      const t = Math.tanh(x);
      return 1 - t * t;
    },
  },
  relu: {
    id: 'relu',
    name: 'ReLU (Rectified Linear Unit)',
    formula: 'relu(x) = max(0, x)',
    derivFormula: "relu'(x) = 1 if x > 0 else 0",
    range: '[0, ∞)',
    maxDeriv: '1.00 (for all x > 0)',
    color: '#34d399', // emerald
    summary:
      'Returns x for positive inputs and 0 for negative inputs. Because its derivative stays 1 for all x > 0, it avoids vanishing gradients and speeds up training significantly.',
    fn: (x) => Math.max(0, x),
    deriv: (x) => (x > 0 ? 1 : 0),
  },
};

export const OtherActivationFunctions: React.FC = () => {
  const [selected, setSelected] = useState<ActivationKey>('sigmoid');
  const [xVal, setXVal] = useState<number>(3.0);
  const [layers, setLayers] = useState<number>(5);

  const spec = ACTIVATIONS[selected];
  const yVal = spec.fn(xVal);
  const dVal = spec.deriv(xVal);

  // Simulated gradient remaining after backpropagating through L layers: (f'(x))^L
  const propagatedGrad = Math.pow(dVal, layers);

  // SVG plot geometry
  const svgW = 300;
  const svgH = 200;
  const padL = 34;
  const padR = 14;
  const padT = 16;
  const padB = 26;

  const xMin = -6;
  const xMax = 6;
  const toSvgX = (x: number) =>
    padL + ((x - xMin) / (xMax - xMin)) * (svgW - padL - padR);

  // Activation plot Y-range: [-1.5, 4.5] so Sigmoid, Tanh, and ReLU all fit cleanly
  const fMin = -1.5;
  const fMax = 4.5;
  const toFnY = (y: number) =>
    svgH -
    padB -
    ((Math.min(Math.max(y, fMin), fMax) - fMin) / (fMax - fMin)) *
      (svgH - padT - padB);

  // Derivative plot Y-range: [-0.1, 1.2]
  const dMin = -0.1;
  const dMax = 1.2;
  const toDerivY = (d: number) =>
    svgH -
    padB -
    ((Math.min(Math.max(d, dMin), dMax) - dMin) / (dMax - dMin)) *
      (svgH - padT - padB);

  const buildCurve = (
    fn: (x: number) => number,
    mapY: (y: number) => number
  ) =>
    Array.from({ length: 121 }, (_, i) => {
      const x = xMin + (i / 120) * (xMax - xMin);
      return `${toSvgX(x).toFixed(1)},${mapY(fn(x)).toFixed(1)}`;
    }).join(' ');

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header & Function Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Other Activation Functions
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Compare <strong>Sigmoid</strong>, <strong>tanh</strong>, and{' '}
            <strong>ReLU</strong> to see how their derivatives solve the{' '}
            <strong>vanishing gradient problem</strong>.
          </p>
        </div>

        <div className="flex gap-1 bg-slate-100 p-1 rounded-lg self-start sm:self-auto">
          {(['sigmoid', 'tanh', 'relu'] as ActivationKey[]).map((key) => (
            <button
              key={key}
              onClick={() => setSelected(key)}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer ${
                selected === key
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {key === 'sigmoid' ? 'Sigmoid' : key === 'tanh' ? 'tanh' : 'ReLU'}
            </button>
          ))}
        </div>
      </div>

      {/* Dual Plots: Activation f(x) vs Derivative f'(x) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Left Plot: Activation f(x) */}
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold uppercase tracking-wider text-slate-500">
              Activation: f(x)
            </span>
            <span className="font-mono font-bold text-slate-800">
              f({xVal.toFixed(1)}) = {yVal.toFixed(3)}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            className="w-full h-auto bg-slate-900 rounded-lg border border-slate-700"
            aria-label={`${spec.name} activation function plot`}
          >
            {/* Axes (x=0, y=0) */}
            <line
              x1={padL}
              y1={toFnY(0)}
              x2={svgW - padR}
              y2={toFnY(0)}
              stroke="#475569"
              strokeWidth="1.2"
            />
            <line
              x1={toSvgX(0)}
              y1={padT}
              x2={toSvgX(0)}
              y2={svgH - padB}
              stroke="#475569"
              strokeWidth="1.2"
            />

            {/* Ghost curves for comparison */}
            {(['sigmoid', 'tanh', 'relu'] as ActivationKey[])
              .filter((k) => k !== selected)
              .map((k) => (
                <polyline
                  key={k}
                  fill="none"
                  stroke={ACTIVATIONS[k].color}
                  strokeWidth="1.2"
                  strokeOpacity="0.25"
                  strokeDasharray="3 3"
                  points={buildCurve(ACTIVATIONS[k].fn, toFnY)}
                />
              ))}

            {/* Selected Activation Curve */}
            <polyline
              fill="none"
              stroke={spec.color}
              strokeWidth="2.8"
              points={buildCurve(spec.fn, toFnY)}
            />

            {/* Active Point */}
            <circle
              cx={toSvgX(xVal)}
              cy={toFnY(yVal)}
              r={5.5}
              fill={spec.color}
              stroke="#ffffff"
              strokeWidth="2"
            />

            {/* Labels */}
            <text x={padL - 6} y={toFnY(0) + 3} textAnchor="end" className="text-[9px] font-mono fill-slate-400">
              0
            </text>
            <text x={padL - 6} y={toFnY(1) + 3} textAnchor="end" className="text-[9px] font-mono fill-slate-400">
              1
            </text>
            <text x={padL - 6} y={toFnY(-1) + 3} textAnchor="end" className="text-[9px] font-mono fill-slate-400">
              −1
            </text>
            <text x={svgW / 2} y={svgH - 6} textAnchor="middle" className="text-[10px] font-bold fill-slate-400">
              Input (x)
            </text>
          </svg>
        </div>

        {/* Right Plot: Derivative f'(x) */}
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold uppercase tracking-wider text-slate-500">
              Derivative: f&apos;(x)
            </span>
            <span
              className={`font-mono font-bold ${
                dVal < 0.08 ? 'text-rose-600' : 'text-emerald-700'
              }`}
            >
              f&apos;({xVal.toFixed(1)}) = {dVal.toFixed(4)}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            className="w-full h-auto bg-slate-900 rounded-lg border border-slate-700"
            aria-label={`${spec.name} derivative plot`}
          >
            {/* Axes */}
            <line
              x1={padL}
              y1={toDerivY(0)}
              x2={svgW - padR}
              y2={toDerivY(0)}
              stroke="#475569"
              strokeWidth="1.2"
            />
            <line
              x1={toSvgX(0)}
              y1={padT}
              x2={toSvgX(0)}
              y2={svgH - padB}
              stroke="#475569"
              strokeWidth="1.2"
            />
            <line
              x1={padL}
              y1={toDerivY(1)}
              x2={svgW - padR}
              y2={toDerivY(1)}
              stroke="#334155"
              strokeWidth="1"
              strokeDasharray="3 3"
            />

            {/* Ghost derivatives */}
            {(['sigmoid', 'tanh', 'relu'] as ActivationKey[])
              .filter((k) => k !== selected)
              .map((k) => (
                <polyline
                  key={k}
                  fill="none"
                  stroke={ACTIVATIONS[k].color}
                  strokeWidth="1.2"
                  strokeOpacity="0.25"
                  strokeDasharray="3 3"
                  points={buildCurve(ACTIVATIONS[k].deriv, toDerivY)}
                />
              ))}

            {/* Selected Derivative Curve */}
            <polyline
              fill="none"
              stroke={spec.color}
              strokeWidth="2.8"
              points={buildCurve(spec.deriv, toDerivY)}
            />

            {/* Active Derivative Point */}
            <circle
              cx={toSvgX(xVal)}
              cy={toDerivY(dVal)}
              r={5.5}
              fill={spec.color}
              stroke="#ffffff"
              strokeWidth="2"
            />

            {/* Y labels */}
            <text x={padL - 6} y={toDerivY(1) + 3} textAnchor="end" className="text-[9px] font-mono fill-slate-400">
              1.0
            </text>
            <text x={padL - 6} y={toDerivY(0.25) + 3} textAnchor="end" className="text-[9px] font-mono fill-slate-400">
              0.25
            </text>
            <text x={padL - 6} y={toDerivY(0) + 3} textAnchor="end" className="text-[9px] font-mono fill-slate-400">
              0
            </text>
            <text x={svgW / 2} y={svgH - 6} textAnchor="middle" className="text-[10px] font-bold fill-slate-400">
              Input (x)
            </text>
          </svg>
        </div>
      </div>

      {/* Interactive Controls & Vanishing Gradient Depth Simulator */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Left: Sliders */}
        <div className="md:col-span-6 p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="font-semibold text-slate-600">
                Input Value (x)
              </span>
              <span className="font-mono font-bold text-indigo-700">
                x = {xVal.toFixed(1)}
              </span>
            </div>
            <input
              type="range"
              min={-5.5}
              max={5.5}
              step={0.1}
              value={xVal}
              onChange={(e) => setXVal(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-400 mt-0.5">
              <span>−5.5 (Left Tail)</span>
              <span>0 (Origin)</span>
              <span>+5.5 (Right Tail)</span>
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="font-semibold text-slate-600">
                Network Depth (L Layers)
              </span>
              <span className="font-mono font-bold text-slate-800">
                {layers} {layers === 1 ? 'layer' : 'layers'}
              </span>
            </div>
            <input
              type="range"
              min={1}
              max={10}
              step={1}
              value={layers}
              onChange={(e) => setLayers(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
          </div>

          {/* Formula Reference */}
          <div className="p-3 rounded-lg bg-white border border-slate-200 font-mono text-xs space-y-1">
            <div className="font-bold text-slate-900">{spec.formula}</div>
            <div className="text-slate-600">{spec.derivFormula}</div>
            <div className="text-[11px] text-slate-500 pt-1">
              Range: <strong>{spec.range}</strong> • Max f&apos;(x):{' '}
              <strong>{spec.maxDeriv}</strong>
            </div>
          </div>
        </div>

        {/* Right: Vanishing Gradient Readout */}
        <div className="md:col-span-6 space-y-4">
          <div className="p-4 rounded-xl bg-slate-900 text-slate-100 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Vanishing Gradient Check ({layers} Layers)
              </span>
              <span
                className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                  propagatedGrad < 0.01
                    ? 'bg-rose-500/25 text-rose-300'
                    : 'bg-emerald-500/25 text-emerald-300'
                }`}
              >
                {propagatedGrad < 0.01 ? 'Gradient Vanished' : 'Healthy Gradient'}
              </span>
            </div>

            <div className="font-mono text-xs space-y-1.5">
              <div className="flex justify-between">
                <span className="text-slate-400">Single-layer derivative f&apos;(x):</span>
                <span className="font-bold text-sky-400">{dVal.toFixed(4)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">
                  After {layers} layers [f&apos;(x)]^{layers}:
                </span>
                <span
                  className={`font-bold ${
                    propagatedGrad < 0.01 ? 'text-rose-400' : 'text-emerald-400'
                  }`}
                >
                  {propagatedGrad < 0.0001 && propagatedGrad > 0
                    ? propagatedGrad.toExponential(2)
                    : propagatedGrad.toFixed(4)}
                </span>
              </div>
            </div>

            {/* Visual Gradient Survival Bar */}
            <div className="space-y-1">
              <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${Math.min(100, propagatedGrad * 100)}%`,
                    backgroundColor: spec.color,
                  }}
                />
              </div>
              <div className="text-[10px] text-slate-400 font-mono">
                Signal reaching earliest layer: {(propagatedGrad * 100).toFixed(2)}%
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-indigo-50 border border-indigo-200 text-xs text-indigo-950 leading-relaxed">
            <strong>{spec.name}:</strong> {spec.summary}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OtherActivationFunctions;