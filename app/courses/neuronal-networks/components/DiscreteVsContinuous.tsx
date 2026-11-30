import React, { useState } from 'react';

interface QuizPoint {
  label: string;
  x1: number;
  x2: number;
}

const QUIZ_POINTS: QuizPoint[] = [
  { label: '(1, 1)', x1: 1, x2: 1 },
  { label: '(2, 4)', x1: 2, x2: 4 },
  { label: '(5, -5)', x1: 5, x2: -5 },
  { label: '(-4, 5)', x1: -4, x2: 5 },
];

const sigmoid = (z: number): number => 1 / (1 + Math.exp(-z));
const stepFunction = (z: number): 0 | 1 => (z >= 0 ? 1 : 0);

export const DiscreteVsContinuous: React.FC = () => {
  // Default to (1, 1) from the quiz: 4(1) + 5(1) - 9 = 0
  const [x1, setX1] = useState<number>(1);
  const [x2, setX2] = useState<number>(1);

  // Score formula from the lesson quiz: 4x1 + 5x2 - 9
  const score = 4 * x1 + 5 * x2 - 9;
  const discretePred = stepFunction(score);
  const continuousProb = sigmoid(score);
  const isFiftyPercent = Math.abs(score) < 1e-9;

  // SVG Plot dimensions (z from -10 to +10, y from 0 to 1)
  const width = 360;
  const height = 220;
  const padX = 36;
  const padY = 24;
  const minZ = -10;
  const maxZ = 10;

  const toSvgX = (z: number) => {
    const clamped = Math.max(minZ, Math.min(maxZ, z));
    return padX + ((clamped - minZ) / (maxZ - minZ)) * (width - 2 * padX);
  };

  const toSvgY = (y: number) =>
    height - padY - y * (height - 2 * padY);

  // Generate smooth SVG path for the Sigmoid curve
  const sigmoidPath = Array.from({ length: 81 }, (_, i) => {
    const z = minZ + (i / 80) * (maxZ - minZ);
    const xPos = toSvgX(z);
    const yPos = toSvgY(sigmoid(z));
    return `${i === 0 ? 'M' : 'L'} ${xPos.toFixed(1)} ${yPos.toFixed(1)}`;
  }).join(' ');

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-900">
          Discrete vs. Continuous Predictions
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Switch from a <span className="font-semibold text-slate-700">Step Function</span> (0 or 1) to a{' '}
          <span className="font-semibold text-indigo-700">Sigmoid Function</span>{' '}
          <span className="font-mono">σ(z) = 1 / (1 + e⁻ᶻ)</span> to output probabilities between 0 and 1.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Left: Activation Curve Plot */}
        <div className="flex flex-col items-center bg-slate-50 p-4 rounded-xl border border-slate-200">
          <svg
            width={width}
            height={height}
            viewBox={`0 0 ${width} ${height}`}
            className="w-full h-auto bg-white rounded-lg border border-slate-200"
            aria-label="Step vs Sigmoid Activation Plot"
          >
            {/* Horizontal reference lines (y = 0, 0.5, 1) */}
            {[0, 0.5, 1].map((yVal) => (
              <g key={yVal}>
                <line
                  x1={padX}
                  y1={toSvgY(yVal)}
                  x2={width - padX}
                  y2={toSvgY(yVal)}
                  stroke={yVal === 0.5 ? '#cbd5e1' : '#f1f5f9'}
                  strokeWidth="1"
                  strokeDasharray={yVal === 0.5 ? '4 4' : undefined}
                />
                <text
                  x={padX - 8}
                  y={toSvgY(yVal) + 3}
                  textAnchor="end"
                  className="text-[10px] fill-slate-400 font-mono"
                >
                  {yVal.toFixed(1)}
                </text>
              </g>
            ))}

            {/* Vertical axis at z = 0 */}
            <line
              x1={toSvgX(0)}
              y1={padY}
              x2={toSvgX(0)}
              y2={height - padY}
              stroke="#94a3b8"
              strokeWidth="1.5"
            />
            <text
              x={toSvgX(0)}
              y={height - 6}
              textAnchor="middle"
              className="text-[10px] fill-slate-500 font-mono"
            >
              z = 0
            </text>

            {/* Step Function (Dashed Slate) */}
            <polyline
              fill="none"
              stroke="#94a3b8"
              strokeWidth="2"
              strokeDasharray="5 4"
              points={`${toSvgX(minZ)},${toSvgY(0)} ${toSvgX(0)},${toSvgY(0)} ${toSvgX(0)},${toSvgY(1)} ${toSvgX(maxZ)},${toSvgY(1)}`}
            />

            {/* Sigmoid Curve (Solid Indigo) */}
            <path
              d={sigmoidPath}
              fill="none"
              stroke="#4f46e5"
              strokeWidth="3"
            />

            {/* Current Score Marker on Sigmoid */}
            <line
              x1={toSvgX(score)}
              y1={toSvgY(0)}
              x2={toSvgX(score)}
              y2={toSvgY(continuousProb)}
              stroke="#4f46e5"
              strokeWidth="1.5"
              strokeDasharray="3 3"
            />
            <circle
              cx={toSvgX(score)}
              cy={toSvgY(continuousProb)}
              r={6.5}
              className={
                isFiftyPercent
                  ? 'fill-emerald-500 stroke-emerald-900'
                  : 'fill-indigo-600 stroke-white'
              }
              strokeWidth="2"
            />
          </svg>

          {/* Legend */}
          <div className="mt-3 flex items-center gap-5 text-xs text-slate-600">
            <span className="flex items-center gap-1.5">
              <span className="w-4 h-0.5 bg-indigo-600 inline-block" />
              Sigmoid σ(z)
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-4 h-0.5 border-t-2 border-dashed border-slate-400 inline-block" />
              Step Function
            </span>
          </div>

          {/* Live Score Formula */}
          <div className="w-full mt-4 p-3 rounded-lg bg-slate-900 text-slate-100 font-mono text-xs text-center">
            z = 4({x1}) + 5({x2}) − 9 ={' '}
            <span className="text-sky-400 font-bold text-sm">{score}</span>
          </div>
        </div>

        {/* Right: Predictions & Controls */}
        <div className="space-y-5">
          {/* Discrete vs Continuous Cards */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-[11px] font-bold uppercase text-slate-500">
                Discrete (Step)
              </div>
              <div className="font-mono text-2xl font-extrabold text-slate-900 mt-1">
                {discretePred}
              </div>
              <div className="text-xs text-slate-500 mt-0.5">
                {discretePred === 1 ? 'Yes / Blue' : 'No / Red'}
              </div>
            </div>

            <div
              className={`p-4 rounded-xl border ${
                isFiftyPercent
                  ? 'bg-emerald-50 border-emerald-300'
                  : 'bg-indigo-50 border-indigo-200'
              }`}
            >
              <div
                className={`text-[11px] font-bold uppercase ${
                  isFiftyPercent ? 'text-emerald-700' : 'text-indigo-700'
                }`}
              >
                Continuous (Sigmoid)
              </div>
              <div
                className={`font-mono text-2xl font-extrabold mt-1 ${
                  isFiftyPercent ? 'text-emerald-900' : 'text-indigo-900'
                }`}
              >
                {(continuousProb * 100).toFixed(1)}%
              </div>
              <div
                className={`text-xs font-mono mt-0.5 ${
                  isFiftyPercent ? 'text-emerald-700' : 'text-indigo-700/80'
                }`}
              >
                σ({score}) = {continuousProb.toFixed(4)}
              </div>
            </div>
          </div>

          {/* Quiz Point Presets */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Test Quiz Points (4x₁ + 5x₂ − 9)
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {QUIZ_POINTS.map((pt) => {
                const isSelected = x1 === pt.x1 && x2 === pt.x2;
                return (
                  <button
                    key={pt.label}
                    onClick={() => {
                      setX1(pt.x1);
                      setX2(pt.x2);
                    }}
                    className={`py-2 px-2 rounded-lg font-mono text-xs font-bold border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {pt.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Manual Sliders */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <label htmlFor="dc-x1" className="font-semibold text-slate-700">
                  Input x₁
                </label>
                <span className="font-mono font-bold">{x1}</span>
              </div>
              <input
                id="dc-x1"
                type="range"
                min={-6}
                max={6}
                step={1}
                value={x1}
                onChange={(e) => setX1(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <label htmlFor="dc-x2" className="font-semibold text-slate-700">
                  Input x₂
                </label>
                <span className="font-mono font-bold">{x2}</span>
              </div>
              <input
                id="dc-x2"
                type="range"
                min={-6}
                max={6}
                step={1}
                value={x2}
                onChange={(e) => setX2(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiscreteVsContinuous;