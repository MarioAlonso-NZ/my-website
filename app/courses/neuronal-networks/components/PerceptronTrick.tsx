import React, { useState } from 'react';

type PointClass = 'blue' | 'red';

interface Preset {
  id: 'red-example' | 'blue-quiz';
  label: string;
  point: { x1: number; x2: number; color: PointClass };
  w1: number;
  w2: number;
  bias: number;
  lr: number;
}

const PRESETS: Preset[] = [
  {
    id: 'red-example',
    label: 'Lesson Example: Red (4, 5)',
    point: { x1: 4, x2: 5, color: 'red' },
    w1: 3,
    w2: 4,
    bias: -10,
    lr: 0.1,
  },
  {
    id: 'blue-quiz',
    label: 'Quiz: Blue (1, 1)',
    point: { x1: 1, x2: 1, color: 'blue' },
    w1: 3,
    w2: 4,
    bias: -10,
    lr: 0.1,
  },
];

export const PerceptronTrick: React.FC = () => {
  const [activePreset, setActivePreset] = useState<'red-example' | 'blue-quiz'>('red-example');
  const [w1, setW1] = useState<number>(3);
  const [w2, setW2] = useState<number>(4);
  const [bias, setBias] = useState<number>(-10);
  const [lr, setLr] = useState<number>(0.1);
  const [point, setPoint] = useState<{ x1: number; x2: number; color: PointClass }>({
    x1: 4,
    x2: 5,
    color: 'red',
  });
  const [steps, setSteps] = useState<number>(0);

  // Evaluate current score at the point
  const score = w1 * point.x1 + w2 * point.x2 + bias;
  // Positive (> 0) = Blue region, Negative (< 0) = Red region
  const predictedColor: PointClass = score >= 0 ? 'blue' : 'red';
  const isMisclassified = predictedColor !== point.color;

  // Direction: if blue point is in red area -> ADD; if red point is in blue area -> SUBTRACT
  const operation: 'add' | 'subtract' = point.color === 'blue' ? 'add' : 'subtract';
  const sign = operation === 'add' ? 1 : -1;

  const applyTrickStep = () => {
    if (!isMisclassified) return;
    setW1((prev) => Number((prev + sign * lr * point.x1).toFixed(4)));
    setW2((prev) => Number((prev + sign * lr * point.x2).toFixed(4)));
    setBias((prev) => Number((prev + sign * lr * 1).toFixed(4)));
    setSteps((prev) => prev + 1);
  };

  const loadPreset = (preset: Preset) => {
    setActivePreset(preset.id);
    setW1(preset.w1);
    setW2(preset.w2);
    setBias(preset.bias);
    setLr(preset.lr);
    setPoint(preset.point);
    setSteps(0);
  };

  // SVG Coordinate Plane (0 to 6 on both axes)
  const size = 320;
  const padding = 34;
  const maxVal = 6;

  const toSvgX = (val: number) =>
    padding + (val / maxVal) * (size - 2 * padding);
  const toSvgY = (val: number) =>
    size - padding - (val / maxVal) * (size - 2 * padding);

  const getLineCoords = (a: number, b: number, c: number) => {
    if (Math.abs(b) < 0.0001) {
      const xVal = Math.abs(a) > 0.0001 ? -c / a : 0;
      return {
        x1: toSvgX(xVal),
        y1: toSvgY(0),
        x2: toSvgX(xVal),
        y2: toSvgY(maxVal),
      };
    }
    const yAtStart = (-a * 0 - c) / b;
    const yAtEnd = (-a * maxVal - c) / b;
    return {
      x1: toSvgX(0),
      y1: toSvgY(yAtStart),
      x2: toSvgX(maxVal),
      y2: toSvgY(yAtEnd),
    };
  };

  const initialLine = getLineCoords(3, 4, -10);
  const currentLine = getLineCoords(w1, w2, bias);

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800">
      {/* Header & Presets */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Perceptron Trick</h2>
          <p className="text-sm text-slate-500 mt-1">
            Nudge the decision boundary closer to a misclassified point using the learning rate (α).
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {PRESETS.map((p) => (
            <button
              key={p.id}
              onClick={() => loadPreset(p)}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg border transition-colors cursor-pointer ${
                activePreset === p.id
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Left: Interactive SVG Plot */}
        <div className="flex flex-col items-center bg-slate-50 p-4 rounded-xl border border-slate-200">
          <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            className="bg-white rounded-lg border border-slate-200 overflow-hidden"
          >
            {/* Grid */}
            {Array.from({ length: maxVal + 1 }).map((_, i) => (
              <g key={i}>
                <line
                  x1={toSvgX(i)}
                  y1={padding}
                  x2={toSvgX(i)}
                  y2={size - padding}
                  stroke="#f1f5f9"
                  strokeWidth="1"
                />
                <line
                  x1={padding}
                  y1={toSvgY(i)}
                  x2={size - padding}
                  y2={toSvgY(i)}
                  stroke="#f1f5f9"
                  strokeWidth="1"
                />
                <text
                  x={toSvgX(i)}
                  y={size - padding + 14}
                  textAnchor="middle"
                  className="text-[10px] fill-slate-400 font-mono"
                >
                  {i}
                </text>
                <text
                  x={padding - 10}
                  y={toSvgY(i) + 3}
                  textAnchor="end"
                  className="text-[10px] fill-slate-400 font-mono"
                >
                  {i}
                </text>
              </g>
            ))}

            {/* Axes */}
            <line
              x1={padding}
              y1={size - padding}
              x2={size - padding}
              y2={size - padding}
              stroke="#64748b"
              strokeWidth="2"
            />
            <line
              x1={padding}
              y1={padding}
              x2={padding}
              y2={size - padding}
              stroke="#64748b"
              strokeWidth="2"
            />

            {/* Original Line (ghost reference) */}
            {steps > 0 && (
              <line
                x1={initialLine.x1}
                y1={initialLine.y1}
                x2={initialLine.x2}
                y2={initialLine.y2}
                stroke="#cbd5e1"
                strokeWidth="2"
                strokeDasharray="5 5"
              />
            )}

            {/* Current Decision Boundary */}
            <line
              x1={currentLine.x1}
              y1={currentLine.y1}
              x2={currentLine.x2}
              y2={currentLine.y2}
              stroke="#4f46e5"
              strokeWidth="3"
            />

            {/* Target Point */}
            <circle
              cx={toSvgX(point.x1)}
              cy={toSvgY(point.x2)}
              r={8}
              className={
                point.color === 'blue'
                  ? 'fill-sky-500 stroke-sky-900'
                  : 'fill-rose-500 stroke-rose-900'
              }
              strokeWidth="2.5"
            />
            <text
              x={toSvgX(point.x1) + 12}
              y={toSvgY(point.x2) + 4}
              className="font-mono text-xs font-bold fill-slate-700"
            >
              ({point.x1}, {point.x2})
            </text>
          </svg>

          {/* Status Bar */}
          <div className="w-full mt-4 flex items-center justify-between text-xs bg-white p-3 rounded-lg border border-slate-200">
            <div>
              <span className="text-slate-500">Score: </span>
              <span className="font-mono font-bold text-slate-900">
                {score.toFixed(2)}
              </span>
            </div>
            <span
              className={`px-2.5 py-1 rounded-full font-bold ${
                isMisclassified
                  ? 'bg-amber-100 text-amber-800'
                  : 'bg-emerald-100 text-emerald-800'
              }`}
            >
              {isMisclassified ? 'Misclassified' : 'Correctly Classified!'}
            </span>
          </div>
        </div>

        {/* Right: Step Controls & Math Table */}
        <div className="space-y-5">
          {/* Action Buttons */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Steps Applied: <span className="text-indigo-600 text-sm">{steps}</span>
              </span>
              <div className="flex items-center gap-2 text-xs">
                <label htmlFor="lr-input" className="font-semibold text-slate-600">
                  Learning Rate (α):
                </label>
                <input
                  id="lr-input"
                  type="number"
                  step="0.05"
                  min="0.01"
                  max="1"
                  value={lr}
                  onChange={(e) => setLr(Number(e.target.value))}
                  className="w-16 px-2 py-1 bg-white border border-slate-300 rounded font-mono text-right"
                />
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={applyTrickStep}
                disabled={!isMisclassified}
                className="flex-1 py-2.5 px-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-emerald-600 text-white text-sm font-bold rounded-lg transition-colors cursor-pointer disabled:cursor-default"
              >
                {isMisclassified
                  ? `Apply Trick (${operation === 'add' ? '+' : '−'} α·point)`
                  : 'Point Classified!'}
              </button>
              <button
                onClick={() =>
                  loadPreset(PRESETS.find((p) => p.id === activePreset) || PRESETS[0])
                }
                className="px-4 py-2.5 bg-white hover:bg-slate-100 text-slate-700 text-sm font-semibold rounded-lg border border-slate-300 transition-colors cursor-pointer"
              >
                Reset
              </button>
            </div>
          </div>

          {/* Update Rule Table */}
          <div className="overflow-hidden border border-slate-200 rounded-xl">
            <table className="w-full text-xs sm:text-sm text-center border-collapse font-mono">
              <thead>
                <tr className="bg-slate-100 text-slate-600 text-[11px] uppercase font-sans">
                  <th className="py-2 px-3 text-left">Term</th>
                  <th className="py-2 px-3">w₁</th>
                  <th className="py-2 px-3">w₂</th>
                  <th className="py-2 px-3">b</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                <tr>
                  <td className="py-2.5 px-3 text-left font-sans font-semibold text-slate-600">
                    Current Line
                  </td>
                  <td className="py-2.5 px-3">{w1.toFixed(2)}</td>
                  <td className="py-2.5 px-3">{w2.toFixed(2)}</td>
                  <td className="py-2.5 px-3">{bias.toFixed(2)}</td>
                </tr>
                <tr className="text-indigo-700 bg-indigo-50/40">
                  <td className="py-2.5 px-3 text-left font-sans font-semibold">
                    {operation === 'add' ? '+ α · (x₁, x₂, 1)' : '− α · (x₁, x₂, 1)'}
                  </td>
                  <td className="py-2.5 px-3">
                    {operation === 'add' ? '+' : '−'}
                    {(lr * point.x1).toFixed(2)}
                  </td>
                  <td className="py-2.5 px-3">
                    {operation === 'add' ? '+' : '−'}
                    {(lr * point.x2).toFixed(2)}
                  </td>
                  <td className="py-2.5 px-3">
                    {operation === 'add' ? '+' : '−'}
                    {lr.toFixed(2)}
                  </td>
                </tr>
                <tr className="font-bold bg-slate-50">
                  <td className="py-2.5 px-3 text-left font-sans text-slate-700">
                    Next Line
                  </td>
                  <td className="py-2.5 px-3">
                    {(w1 + sign * lr * point.x1).toFixed(2)}
                  </td>
                  <td className="py-2.5 px-3">
                    {(w2 + sign * lr * point.x2).toFixed(2)}
                  </td>
                  <td className="py-2.5 px-3">
                    {(bias + sign * lr * 1).toFixed(2)}
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Current Equation Display */}
          <div className="p-3.5 rounded-lg bg-slate-900 text-slate-100 font-mono text-xs sm:text-sm text-center">
            {w1.toFixed(2)}x₁ + {w2.toFixed(2)}x₂ {bias >= 0 ? '+' : '−'}{' '}
            {Math.abs(bias).toFixed(2)} = 0
          </div>
        </div>
      </div>
    </div>
  );
};

export default PerceptronTrick;