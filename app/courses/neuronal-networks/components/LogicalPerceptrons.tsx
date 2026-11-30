import React, { useState } from 'react';

type GateType = 'AND' | 'OR' | 'NOT' | 'XOR';

interface GateConfig {
  label: string;
  description: string;
  defaultW1: number;
  defaultW2: number;
  defaultBias: number;
  expected: (x1: number, x2: number) => 0 | 1;
}

const GATES: Record<GateType, GateConfig> = {
  AND: {
    label: 'AND',
    description: 'Outputs 1 only when both inputs are 1.',
    defaultW1: 1,
    defaultW2: 1,
    defaultBias: -1.5,
    expected: (x1, x2) => (x1 === 1 && x2 === 1 ? 1 : 0),
  },
  OR: {
    label: 'OR',
    description: 'Outputs 1 if at least one input is 1 (same line as AND, shifted down).',
    defaultW1: 1,
    defaultW2: 1,
    defaultBias: -0.5,
    expected: (x1, x2) => (x1 === 1 || x2 === 1 ? 1 : 0),
  },
  NOT: {
    label: 'NOT',
    description: 'Ignores x₁ and inverts x₂ (outputs 1 if x₂ is 0, and 0 if x₂ is 1).',
    defaultW1: 0,
    defaultW2: -1,
    defaultBias: 0.5,
    expected: (_x1, x2) => (x2 === 0 ? 1 : 0),
  },
  XOR: {
    label: 'XOR (MLP)',
    description: 'Outputs 1 when inputs differ. Not linearly separable—requires a multi-layer perceptron.',
    defaultW1: 1,
    defaultW2: 1,
    defaultBias: -1,
    expected: (x1, x2) => (x1 !== x2 ? 1 : 0),
  },
};

const INPUT_PAIRS: [number, number][] = [
  [1, 1],
  [1, 0],
  [0, 1],
  [0, 0],
];

export const LogicalPerceptrons: React.FC = () => {
  const [gate, setGate] = useState<GateType>('AND');
  const [w1, setW1] = useState<number>(GATES.AND.defaultW1);
  const [w2, setW2] = useState<number>(GATES.AND.defaultW2);
  const [bias, setBias] = useState<number>(GATES.AND.defaultBias);

  // Interactive inputs for the XOR Multi-Layer Perceptron
  const [xorX1, setXorX1] = useState<0 | 1>(1);
  const [xorX2, setXorX2] = useState<0 | 1>(0);

  const handleGateChange = (nextGate: GateType) => {
    setGate(nextGate);
    setW1(GATES[nextGate].defaultW1);
    setW2(GATES[nextGate].defaultW2);
    setBias(GATES[nextGate].defaultBias);
  };

  const currentGate = GATES[gate];

  // Evaluate single-perceptron output
  const evaluate = (x1: number, x2: number) => {
    const score = w1 * x1 + w2 * x2 + bias;
    const output: 0 | 1 = score >= 0 ? 1 : 0;
    return { score, output };
  };

  // Check if current weights solve the selected gate
  const allMatch =
    gate !== 'XOR' &&
    INPUT_PAIRS.every(
      ([x1, x2]) => evaluate(x1, x2).output === currentGate.expected(x1, x2)
    );

  // XOR Multi-Layer Perceptron intermediate values:
  // A = OR(x1, x2), B = AND(x1, x2), C = NOT(B), Final = AND(A, C)
  const nodeA_OR: 0 | 1 = xorX1 === 1 || xorX2 === 1 ? 1 : 0;
  const nodeB_AND: 0 | 1 = xorX1 === 1 && xorX2 === 1 ? 1 : 0;
  const nodeC_NOT: 0 | 1 = nodeB_AND === 0 ? 1 : 0;
  const finalXOR: 0 | 1 = nodeA_OR === 1 && nodeC_NOT === 1 ? 1 : 0;

  // SVG Coordinate Plane for 2D binary points (-0.5 to 1.5)
  const size = 260;
  const padding = 32;
  const minVal = -0.5;
  const maxVal = 1.5;

  const toSvgX = (val: number) =>
    padding + ((val - minVal) / (maxVal - minVal)) * (size - 2 * padding);
  const toSvgY = (val: number) =>
    size - padding - ((val - minVal) / (maxVal - minVal)) * (size - 2 * padding);

  const getBoundaryLine = () => {
    if (w2 === 0) {
      const xVal = w1 !== 0 ? -bias / w1 : 0;
      return {
        x1: toSvgX(xVal),
        y1: toSvgY(minVal),
        x2: toSvgX(xVal),
        y2: toSvgY(maxVal),
      };
    }
    const yStart = (-w1 * minVal - bias) / w2;
    const yEnd = (-w1 * maxVal - bias) / w2;
    return {
      x1: toSvgX(minVal),
      y1: toSvgY(yStart),
      x2: toSvgX(maxVal),
      y2: toSvgY(yEnd),
    };
  };

  const line = getBoundaryLine();

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800">
      {/* Header & Gate Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Perceptrons as Logical Operators
          </h2>
          <p className="text-sm text-slate-500 mt-1">{currentGate.description}</p>
        </div>

        <div className="flex gap-1.5 bg-slate-100 p-1 rounded-lg">
          {(Object.keys(GATES) as GateType[]).map((key) => (
            <button
              key={key}
              onClick={() => handleGateChange(key)}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer ${
                gate === key
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              {GATES[key].label}
            </button>
          ))}
        </div>
      </div>

      {gate !== 'XOR' ? (
        /* Single Perceptron View (AND, OR, NOT) */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          {/* Left: 2D Plot & Sliders */}
          <div className="space-y-4">
            <div className="flex flex-col items-center bg-slate-50 p-4 rounded-xl border border-slate-200">
              <svg
                width={size}
                height={size}
                viewBox={`0 0 ${size} ${size}`}
                className="bg-white rounded-lg border border-slate-200 overflow-hidden"
              >
                {/* Axes at 0 */}
                <line
                  x1={padding}
                  y1={toSvgY(0)}
                  x2={size - padding}
                  y2={toSvgY(0)}
                  stroke="#cbd5e1"
                  strokeWidth="1.5"
                />
                <line
                  x1={toSvgX(0)}
                  y1={padding}
                  x2={toSvgX(0)}
                  y2={size - padding}
                  stroke="#cbd5e1"
                  strokeWidth="1.5"
                />

                {/* Decision Boundary */}
                <line
                  x1={line.x1}
                  y1={line.y1}
                  x2={line.x2}
                  y2={line.y2}
                  stroke="#4f46e5"
                  strokeWidth="2.5"
                  strokeDasharray="6 4"
                />

                {/* 4 Binary Points */}
                {INPUT_PAIRS.map(([px1, px2]) => {
                  const expected = currentGate.expected(px1, px2);
                  return (
                    <g key={`${px1}-${px2}`}>
                      <circle
                        cx={toSvgX(px1)}
                        cy={toSvgY(px2)}
                        r={8}
                        className={
                          expected === 1
                            ? 'fill-sky-500 stroke-sky-800'
                            : 'fill-rose-500 stroke-rose-800'
                        }
                        strokeWidth="2"
                      />
                      <text
                        x={toSvgX(px1)}
                        y={toSvgY(px2) + 20}
                        textAnchor="middle"
                        className="font-mono text-[11px] fill-slate-600 font-semibold"
                      >
                        ({px1},{px2})
                      </text>
                    </g>
                  );
                })}
              </svg>

              <div className="mt-3 flex items-center gap-4 text-xs text-slate-600">
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-sky-500 inline-block" />
                  Expected: 1
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-rose-500 inline-block" />
                  Expected: 0
                </span>
              </div>
            </div>

            {/* Sliders */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <label htmlFor="lg-w1" className="font-semibold">
                    Weight 1 (w₁)
                  </label>
                  <span className="font-mono font-bold">{w1.toFixed(1)}</span>
                </div>
                <input
                  id="lg-w1"
                  type="range"
                  min={-3}
                  max={3}
                  step={0.5}
                  value={w1}
                  onChange={(e) => setW1(Number(e.target.value))}
                  className="w-full accent-indigo-600"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <label htmlFor="lg-w2" className="font-semibold">
                    Weight 2 (w₂)
                  </label>
                  <span className="font-mono font-bold">{w2.toFixed(1)}</span>
                </div>
                <input
                  id="lg-w2"
                  type="range"
                  min={-3}
                  max={3}
                  step={0.5}
                  value={w2}
                  onChange={(e) => setW2(Number(e.target.value))}
                  className="w-full accent-indigo-600"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <label htmlFor="lg-b" className="font-semibold">
                    Bias (b)
                  </label>
                  <span className="font-mono font-bold">{bias.toFixed(1)}</span>
                </div>
                <input
                  id="lg-b"
                  type="range"
                  min={-3}
                  max={3}
                  step={0.5}
                  value={bias}
                  onChange={(e) => setBias(Number(e.target.value))}
                  className="w-full accent-indigo-600"
                />
              </div>
            </div>
          </div>

          {/* Right: Live Truth Table */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-600">
                Truth Table ({gate})
              </h3>
              <span
                className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                  allMatch
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-amber-100 text-amber-800'
                }`}
              >
                {allMatch ? 'Valid Solution' : 'Adjust Weights/Bias'}
              </span>
            </div>

            <div className="overflow-hidden border border-slate-200 rounded-xl">
              <table className="w-full text-sm text-center border-collapse">
                <thead>
                  <tr className="bg-slate-100 text-slate-600 text-xs uppercase">
                    <th className="py-2.5 px-3">IN (x₁)</th>
                    <th className="py-2.5 px-3">IN (x₂)</th>
                    <th className="py-2.5 px-3">Score</th>
                    <th className="py-2.5 px-3">OUT</th>
                    <th className="py-2.5 px-3">Target</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono">
                  {INPUT_PAIRS.map(([x1, x2]) => {
                    const { score, output } = evaluate(x1, x2);
                    const target = currentGate.expected(x1, x2);
                    const isCorrect = output === target;
                    return (
                      <tr key={`${x1}-${x2}`} className="bg-white">
                        <td className="py-2.5 px-3">{x1}</td>
                        <td className="py-2.5 px-3">{x2}</td>
                        <td className="py-2.5 px-3 text-slate-500">
                          {score.toFixed(1)}
                        </td>
                        <td
                          className={`py-2.5 px-3 font-bold ${
                            output === 1
                              ? 'bg-sky-50 text-sky-700'
                              : 'bg-rose-50 text-rose-700'
                          }`}
                        >
                          {output}
                        </td>
                        <td className="py-2.5 px-3">
                          <span
                            className={`inline-block w-6 h-6 leading-6 rounded-full text-xs font-bold ${
                              isCorrect
                                ? 'bg-emerald-100 text-emerald-700'
                                : 'bg-rose-100 text-rose-700'
                            }`}
                          >
                            {target}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="p-3.5 rounded-lg bg-indigo-50 border border-indigo-100 text-xs text-indigo-900 leading-relaxed">
              <strong>Equation:</strong>{' '}
              <span className="font-mono">
                ({w1.toFixed(1)})x₁ + ({w2.toFixed(1)})x₂ + ({bias.toFixed(1)}) ≥ 0
              </span>
              <p className="mt-1.5 text-indigo-800/80">
                Tip: From <strong>AND</strong>, try increasing both weights or decreasing the magnitude of the bias to turn it into an <strong>OR</strong> perceptron.
              </p>
            </div>
          </div>
        </div>
      ) : (
        /* Multi-Layer Perceptron View for XOR */
        <div className="space-y-6">
          {/* Interactive Inputs */}
          <div className="flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setXorX1(xorX1 === 1 ? 0 : 1)}
                className={`px-4 py-2 rounded-lg font-mono text-sm font-bold border transition-colors cursor-pointer ${
                  xorX1 === 1
                    ? 'bg-sky-600 text-white border-sky-600'
                    : 'bg-white text-slate-700 border-slate-300'
                }`}
              >
                Input x₁ = {xorX1}
              </button>
              <button
                onClick={() => setXorX2(xorX2 === 1 ? 0 : 1)}
                className={`px-4 py-2 rounded-lg font-mono text-sm font-bold border transition-colors cursor-pointer ${
                  xorX2 === 1
                    ? 'bg-sky-600 text-white border-sky-600'
                    : 'bg-white text-slate-700 border-slate-300'
                }`}
              >
                Input x₂ = {xorX2}
              </button>
            </div>

            <div className="font-mono text-sm font-bold">
              XOR({xorX1}, {xorX2}) ={' '}
              <span
                className={`px-2.5 py-1 rounded-full ${
                  finalXOR === 1
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-rose-100 text-rose-800'
                }`}
              >
                {finalXOR}
              </span>
            </div>
          </div>

          {/* Multi-Layer Perceptron SVG */}
          <div className="bg-slate-900 rounded-xl p-4 overflow-x-auto">
            <svg viewBox="0 0 660 220" className="w-full h-auto min-w-[520px]">
              {/* Edges: Inputs -> A (OR) & B (AND) */}
              <line x1="85" y1="65" x2="210" y2="65" stroke="#94a3b8" strokeWidth="2.5" />
              <line x1="85" y1="65" x2="210" y2="155" stroke="#94a3b8" strokeWidth="2.5" />
              <line x1="85" y1="155" x2="210" y2="65" stroke="#94a3b8" strokeWidth="2.5" />
              <line x1="85" y1="155" x2="210" y2="155" stroke="#94a3b8" strokeWidth="2.5" />

              {/* Edges: B (AND) -> C (NOT) */}
              <line x1="270" y1="155" x2="365" y2="155" stroke="#94a3b8" strokeWidth="2.5" />

              {/* Edges: A (OR) & C (NOT) -> Final AND */}
              <line x1="270" y1="65" x2="515" y2="110" stroke="#94a3b8" strokeWidth="2.5" />
              <line x1="425" y1="155" x2="515" y2="110" stroke="#94a3b8" strokeWidth="2.5" />

              {/* Input Nodes */}
              <circle cx="60" cy="65" r="24" fill="#fff" stroke="#38bdf8" strokeWidth="3" />
              <text x="60" y="70" textAnchor="middle" className="font-mono text-sm font-bold fill-slate-900">
                x₁:{xorX1}
              </text>

              <circle cx="60" cy="155" r="24" fill="#fff" stroke="#38bdf8" strokeWidth="3" />
              <text x="60" y="160" textAnchor="middle" className="font-mono text-sm font-bold fill-slate-900">
                x₂:{xorX2}
              </text>

              {/* Node A: OR */}
              <circle
                cx="240"
                cy="65"
                r="30"
                fill={nodeA_OR ? '#0284c7' : '#334155'}
                stroke="#e2e8f0"
                strokeWidth="3"
              />
              <text x="240" y="61" textAnchor="middle" className="text-[11px] font-bold fill-white">
                A: OR
              </text>
              <text x="240" y="77" textAnchor="middle" className="font-mono text-xs font-extrabold fill-sky-200">
                out = {nodeA_OR}
              </text>

              {/* Node B: AND */}
              <circle
                cx="240"
                cy="155"
                r="30"
                fill={nodeB_AND ? '#0284c7' : '#334155'}
                stroke="#e2e8f0"
                strokeWidth="3"
              />
              <text x="240" y="151" textAnchor="middle" className="text-[11px] font-bold fill-white">
                B: AND
              </text>
              <text x="240" y="167" textAnchor="middle" className="font-mono text-xs font-extrabold fill-sky-200">
                out = {nodeB_AND}
              </text>

              {/* Node C: NOT */}
              <circle
                cx="395"
                cy="155"
                r="30"
                fill={nodeC_NOT ? '#0284c7' : '#334155'}
                stroke="#e2e8f0"
                strokeWidth="3"
              />
              <text x="395" y="151" textAnchor="middle" className="text-[11px] font-bold fill-white">
                C: NOT
              </text>
              <text x="395" y="167" textAnchor="middle" className="font-mono text-xs font-extrabold fill-sky-200">
                out = {nodeC_NOT}
              </text>

              {/* Output Node: Final AND */}
              <circle
                cx="555"
                cy="110"
                r="38"
                fill={finalXOR ? '#10b981' : '#f43f5e'}
                stroke="#ffffff"
                strokeWidth="4"
              />
              <text x="555" y="105" textAnchor="middle" className="text-xs font-bold fill-white">
                AND (XOR)
              </text>
              <text x="555" y="124" textAnchor="middle" className="font-mono text-base font-extrabold fill-white">
                {finalXOR}
              </text>
            </svg>
          </div>
        </div>
      )}
    </div>
  );
};

export default LogicalPerceptrons;