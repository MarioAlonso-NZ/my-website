import React, { useState } from 'react';

interface SampleStudent {
  id: number;
  x1: number; // Test score
  x2: number; // Grades
  label: 0 | 1; // Actual y (0 = Rejected, 1 = Accepted)
}

// Sample historical data points for visual context
const SAMPLE_DATA: SampleStudent[] = [
  { id: 1, x1: 2, x2: 3, label: 0 },
  { id: 2, x1: 4, x2: 2, label: 0 },
  { id: 3, x1: 5, x2: 4, label: 0 },
  { id: 4, x1: 3, x2: 8, label: 0 },
  { id: 5, x1: 6, x2: 8, label: 1 },
  { id: 6, x1: 8, x2: 5, label: 1 },
  { id: 7, x1: 9, x2: 7, label: 1 },
  { id: 8, x1: 7, x2: 9, label: 1 },
];

export const LinearBoundary: React.FC = () => {
  // Model parameters: w1*x1 + w2*x2 + b = 0
  const [w1, setW1] = useState<number>(2);
  const [w2, setW2] = useState<number>(1);
  const [bias, setBias] = useState<number>(-18);

  // Test student inputs (defaults to the quiz example: test=7, grades=6)
  const [x1, setX1] = useState<number>(7);
  const [x2, setX2] = useState<number>(6);

  // Calculate score and prediction (y-hat)
  const score = w1 * x1 + w2 * x2 + bias;
  const prediction: 0 | 1 = score >= 0 ? 1 : 0;

  // SVG Coordinate Plane Configuration (0 to 10 on both axes)
  const size = 320;
  const padding = 32;
  const maxVal = 10;

  const toSvgX = (val: number) =>
    padding + (val / maxVal) * (size - 2 * padding);
  const toSvgY = (val: number) =>
    size - padding - (val / maxVal) * (size - 2 * padding);

  // Calculate boundary line endpoints for x1 = 0 and x1 = 10
  // Rearranged: x2 = (-w1 * x1 - bias) / w2
  const getLineCoords = () => {
    if (w2 === 0) {
      // Vertical line: x1 = -bias / w1
      const xVal = w1 !== 0 ? -bias / w1 : 0;
      return {
        x1: toSvgX(xVal),
        y1: toSvgY(0),
        x2: toSvgX(xVal),
        y2: toSvgY(maxVal),
      };
    }
    const yAtStart = (-w1 * 0 - bias) / w2;
    const yAtEnd = (-w1 * maxVal - bias) / w2;
    return {
      x1: toSvgX(0),
      y1: toSvgY(yAtStart),
      x2: toSvgX(maxVal),
      y2: toSvgY(yAtEnd),
    };
  };

  const line = getLineCoords();

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-900">
          Linear Boundary Classifier
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Interactive visualization of{' '}
          <span className="font-mono font-semibold text-slate-700">
            w₁x₁ + w₂x₂ + b = 0
          </span>
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Left: SVG Plot */}
        <div className="flex flex-col items-center bg-slate-50 p-4 rounded-lg border border-slate-200">
          <svg
            width={size}
            height={size}
            viewBox={`0 0 ${size} ${size}`}
            className="overflow-hidden bg-white rounded border border-slate-200"
          >
            {/* Grid lines */}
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

            {/* Axis Labels */}
            <text
              x={size / 2}
              y={size - 8}
              textAnchor="middle"
              className="text-[11px] fill-slate-500 font-medium"
            >
              Test Score (x₁)
            </text>
            <text
              x={12}
              y={size / 2}
              textAnchor="middle"
              transform={`rotate(-90 12 ${size / 2})`}
              className="text-[11px] fill-slate-500 font-medium"
            >
              Grades (x₂)
            </text>

            {/* Decision Boundary Line */}
            <line
              x1={line.x1}
              y1={line.y1}
              x2={line.x2}
              y2={line.y2}
              stroke="#4f46e5"
              strokeWidth="2.5"
              strokeDasharray="6 4"
            />

            {/* Historical Sample Points */}
            {SAMPLE_DATA.map((pt) => (
              <circle
                key={pt.id}
                cx={toSvgX(pt.x1)}
                cy={toSvgY(pt.x2)}
                r={5}
                className={
                  pt.label === 1
                    ? 'fill-blue-500/70 stroke-blue-700'
                    : 'fill-rose-500/70 stroke-rose-700'
                }
                strokeWidth="1.5"
              />
            ))}

            {/* Active Test Student Point */}
            <circle
              cx={toSvgX(x1)}
              cy={toSvgY(x2)}
              r={7}
              className={
                prediction === 1
                  ? 'fill-emerald-500 stroke-emerald-900'
                  : 'fill-amber-500 stroke-amber-900'
              }
              strokeWidth="2"
            />
          </svg>

          {/* Score & Prediction Output */}
          <div className="w-full mt-4 p-3 rounded-lg bg-white border border-slate-200 text-sm">
            <div className="font-mono text-xs text-slate-500 mb-1">
              Score = ({w1})({x1}) + ({w2})({x2}) + ({bias})
            </div>
            <div className="flex items-center justify-between">
              <span className="font-semibold text-slate-700">
                Score: <span className="font-mono text-base">{score.toFixed(1)}</span>
              </span>
              <span
                className={`px-2.5 py-1 rounded-full text-xs font-bold ${
                  prediction === 1
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-rose-100 text-rose-800'
                }`}
              >
                ŷ = {prediction} ({prediction === 1 ? 'Accepted' : 'Rejected'})
              </span>
            </div>
          </div>
        </div>

        {/* Right: Controls */}
        <div className="space-y-6">
          {/* Student Inputs */}
          <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-600">
              Student Input (x)
            </h3>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <label htmlFor="x1">Test Score (x₁)</label>
                <span className="font-mono font-semibold">{x1}</span>
              </div>
              <input
                id="x1"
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
              <div className="flex justify-between text-sm mb-1">
                <label htmlFor="x2">Grades (x₂)</label>
                <span className="font-mono font-semibold">{x2}</span>
              </div>
              <input
                id="x2"
                type="range"
                min={0}
                max={10}
                step={0.5}
                value={x2}
                onChange={(e) => setX2(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </div>
          </div>

          {/* Model Weights & Bias */}
          <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-600">
              Boundary Parameters (W, b)
            </h3>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <label htmlFor="w1">Weight 1 (w₁)</label>
                <span className="font-mono font-semibold">{w1}</span>
              </div>
              <input
                id="w1"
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
              <div className="flex justify-between text-sm mb-1">
                <label htmlFor="w2">Weight 2 (w₂)</label>
                <span className="font-mono font-semibold">{w2}</span>
              </div>
              <input
                id="w2"
                type="range"
                min={-5}
                max={5}
                step={0.5}
                value={w2}
                onChange={(e) => setW2(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </div>

            <div>
              <div className="flex justify-between text-sm mb-1">
                <label htmlFor="bias">Bias (b)</label>
                <span className="font-mono font-semibold">{bias}</span>
              </div>
              <input
                id="bias"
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
        </div>
      </div>
    </div>
  );
};

export default LinearBoundary;