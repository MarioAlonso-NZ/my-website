import React, { useState } from 'react';

const QUIZ_OPTIONS = [
  {
    id: 'closer-larger',
    text: 'The closer the label is to the prediction, the larger the gradient.',
    isCorrect: false,
  },
  {
    id: 'closer-smaller',
    text: 'The closer the label is to the prediction, the smaller the gradient.',
    isCorrect: true,
  },
  {
    id: 'farther-larger',
    text: 'The farther the label is from the prediction, the larger the gradient.',
    isCorrect: true,
  },
  {
    id: 'farther-smaller',
    text: 'The farther the label is from the prediction, the smaller the gradient.',
    isCorrect: false,
  },
];

const sigmoid = (z: number): number => 1 / (1 + Math.exp(-z));

const pointError = (y: 0 | 1, yHat: number): number => {
  const eps = 1e-7;
  const p = Math.min(Math.max(yHat, eps), 1 - eps);
  return -(y * Math.log(p) + (1 - y) * Math.log(1 - p));
};

export const GradientDescent: React.FC = () => {
  // Point coordinates & true label
  const [x1, setX1] = useState<number>(2);
  const [x2, setX2] = useState<number>(3);
  const [y, setY] = useState<0 | 1>(1);

  // Model parameters & learning rate
  const [w1, setW1] = useState<number>(-0.5);
  const [w2, setW2] = useState<number>(-0.2);
  const [b, setB] = useState<number>(0.1);
  const [alpha, setAlpha] = useState<number>(0.1);
  const [stepCount, setStepCount] = useState<number>(0);

  // Quiz state
  const [selectedQuiz, setSelectedQuiz] = useState<string[]>([]);
  const [quizChecked, setQuizChecked] = useState<boolean>(false);

  // Forward pass
  const z = w1 * x1 + w2 * x2 + b;
  const yHat = sigmoid(z);
  const error = pointError(y, yHat);

  // Gradient: ∇E = -(y - ŷ) * (x1, x2, 1)
  const diff = y - yHat; // (y - ŷ)
  const dEdW1 = -diff * x1;
  const dEdW2 = -diff * x2;
  const dEdB = -diff;

  // Next parameters: w' = w + α(y - ŷ)x
  const nextW1 = w1 + alpha * diff * x1;
  const nextW2 = w2 + alpha * diff * x2;
  const nextB = b + alpha * diff;

  const applyStep = () => {
    setW1(Number(nextW1.toFixed(4)));
    setW2(Number(nextW2.toFixed(4)));
    setB(Number(nextB.toFixed(4)));
    setStepCount((prev) => prev + 1);
  };

  const handleReset = () => {
    setX1(2);
    setX2(3);
    setY(1);
    setW1(-0.5);
    setW2(-0.2);
    setB(0.1);
    setAlpha(0.1);
    setStepCount(0);
  };

  const toggleQuizOption = (id: string) => {
    setQuizChecked(false);
    setSelectedQuiz((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const isQuizAllCorrect =
    QUIZ_OPTIONS.every((opt) =>
      opt.isCorrect
        ? selectedQuiz.includes(opt.id)
        : !selectedQuiz.includes(opt.id)
    );

  // Scale gradient vector for the 2D compass SVG
  const cx = 110;
  const cy = 110;
  const gradNorm = Math.hypot(dEdW1, dEdW2) || 1;
  const maxArrow = 72;
  const arrowLen = Math.min(maxArrow, Math.max(14, gradNorm * 22));
  const ux = (dEdW1 / gradNorm) * arrowLen;
  const uy = (dEdW2 / gradNorm) * arrowLen;

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Gradient Descent
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Compute <span className="font-mono font-semibold text-slate-700">∇E = −(y − ŷ)(x₁, x₂, 1)</span> and step in the negative gradient direction (<span className="font-mono font-semibold text-indigo-700">−∇E</span>) to minimize error.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={applyStep}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
          >
            Apply GD Step ({stepCount})
          </button>
          <button
            onClick={handleReset}
            className="px-3 py-2 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold rounded-lg border border-slate-300 transition-colors cursor-pointer"
          >
            Reset
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Left: Vector Compass & Controls */}
        <div className="space-y-4">
          <div className="bg-slate-900 rounded-xl p-4 flex flex-col items-center">
            <div className="w-full flex justify-between items-center text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-2">
              <span>Gradient Direction (w₁, w₂)</span>
              <span className="font-mono text-sky-400">
                |y − ŷ| = {Math.abs(diff).toFixed(3)}
              </span>
            </div>

            <svg
              viewBox="0 0 220 220"
              className="w-52 h-52"
              aria-label="Gradient Vector Diagram"
            >
              <defs>
                <marker
                  id="arrow-up"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#f43f5e" />
                </marker>
                <marker
                  id="arrow-down"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#10b981" />
                </marker>
              </defs>

              {/* Axes */}
              <line x1="20" y1={cy} x2="200" y2={cy} stroke="#334155" strokeWidth="1.5" />
              <line x1={cx} y1="20" x2={cx} y2="200" stroke="#334155" strokeWidth="1.5" />
              <text x="196" y={cy - 6} textAnchor="end" className="fill-slate-400 text-[10px] font-mono">
                ∂E/∂w₁
              </text>
              <text x={cx + 6} y="28" className="fill-slate-400 text-[10px] font-mono">
                ∂E/∂w₂
              </text>

              {/* Uphill: +∇E */}
              <line
                x1={cx}
                y1={cy}
                x2={cx + ux}
                y2={cy - uy}
                stroke="#f43f5e"
                strokeWidth="3"
                markerEnd="url(#arrow-up)"
              />
              <text
                x={cx + ux * 1.15}
                y={cy - uy * 1.15}
                textAnchor="middle"
                className="fill-rose-400 text-[11px] font-mono font-bold"
              >
                +∇E
              </text>

              {/* Downhill: -∇E */}
              <line
                x1={cx}
                y1={cy}
                x2={cx - ux}
                y2={cy + uy}
                stroke="#10b981"
                strokeWidth="3"
                markerEnd="url(#arrow-down)"
              />
              <text
                x={cx - ux * 1.15}
                y={cy + uy * 1.15}
                textAnchor="middle"
                className="fill-emerald-400 text-[11px] font-mono font-bold"
              >
                −∇E
              </text>

              <circle cx={cx} cy={cy} r="4" fill="#ffffff" />
            </svg>

            <div className="flex gap-4 text-[11px] text-slate-300 mt-1">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" />
                +∇E (Higher Error)
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" />
                −∇E (Descent Step)
              </span>
            </div>
          </div>

          {/* Input & Label Controls */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Point &amp; Learning Rate
              </span>
              <button
                onClick={() => setY(y === 1 ? 0 : 1)}
                className={`px-3 py-1 rounded-md text-xs font-bold cursor-pointer transition-colors ${
                  y === 1
                    ? 'bg-sky-600 text-white'
                    : 'bg-rose-600 text-white'
                }`}
              >
                True Label y = {y}
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label htmlFor="gd-x1" className="block text-[11px] font-semibold text-slate-600 mb-1">
                  x₁ = {x1}
                </label>
                <input
                  id="gd-x1"
                  type="range"
                  min={-4}
                  max={4}
                  step={0.5}
                  value={x1}
                  onChange={(e) => setX1(Number(e.target.value))}
                  className="w-full accent-indigo-600"
                />
              </div>
              <div>
                <label htmlFor="gd-x2" className="block text-[11px] font-semibold text-slate-600 mb-1">
                  x₂ = {x2}
                </label>
                <input
                  id="gd-x2"
                  type="range"
                  min={-4}
                  max={4}
                  step={0.5}
                  value={x2}
                  onChange={(e) => setX2(Number(e.target.value))}
                  className="w-full accent-indigo-600"
                />
              </div>
              <div>
                <label htmlFor="gd-alpha" className="block text-[11px] font-semibold text-slate-600 mb-1">
                  α = {alpha}
                </label>
                <input
                  id="gd-alpha"
                  type="range"
                  min={0.01}
                  max={0.5}
                  step={0.01}
                  value={alpha}
                  onChange={(e) => setAlpha(Number(e.target.value))}
                  className="w-full accent-indigo-600"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right: Math Breakdown & Update Table */}
        <div className="space-y-4">
          {/* Prediction & Error Cards */}
          <div className="grid grid-cols-3 gap-2.5">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center">
              <div className="text-[10px] font-bold uppercase text-slate-400">
                Label (y)
              </div>
              <div className="font-mono text-lg font-extrabold text-slate-900">
                {y}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center">
              <div className="text-[10px] font-bold uppercase text-slate-400">
                Pred (ŷ)
              </div>
              <div className="font-mono text-lg font-extrabold text-indigo-700">
                {yHat.toFixed(3)}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center">
              <div className="text-[10px] font-bold uppercase text-slate-400">
                Error (E)
              </div>
              <div className="font-mono text-lg font-extrabold text-rose-600">
                {error.toFixed(3)}
              </div>
            </div>
          </div>

          {/* Gradient & Step Update Table */}
          <div className="overflow-hidden border border-slate-200 rounded-xl">
            <table className="w-full text-xs text-right border-collapse font-mono">
              <thead>
                <tr className="bg-slate-100 text-slate-600 text-[11px] uppercase font-sans">
                  <th className="py-2.5 px-3 text-left">Param</th>
                  <th className="py-2.5 px-3">Current</th>
                  <th className="py-2.5 px-3">Gradient (∇E)</th>
                  <th className="py-2.5 px-3">Next (w&apos;)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                <tr>
                  <td className="py-2.5 px-3 text-left font-bold text-slate-700">w₁</td>
                  <td className="py-2.5 px-3">{w1.toFixed(3)}</td>
                  <td className="py-2.5 px-3 text-rose-600">{dEdW1.toFixed(3)}</td>
                  <td className="py-2.5 px-3 font-bold text-emerald-700">{nextW1.toFixed(3)}</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 text-left font-bold text-slate-700">w₂</td>
                  <td className="py-2.5 px-3">{w2.toFixed(3)}</td>
                  <td className="py-2.5 px-3 text-rose-600">{dEdW2.toFixed(3)}</td>
                  <td className="py-2.5 px-3 font-bold text-emerald-700">{nextW2.toFixed(3)}</td>
                </tr>
                <tr>
                  <td className="py-2.5 px-3 text-left font-bold text-slate-700">b</td>
                  <td className="py-2.5 px-3">{b.toFixed(3)}</td>
                  <td className="py-2.5 px-3 text-rose-600">{dEdB.toFixed(3)}</td>
                  <td className="py-2.5 px-3 font-bold text-emerald-700">{nextB.toFixed(3)}</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Key Formulas Box */}
          <div className="p-3.5 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs space-y-1.5">
            <div className="text-[10px] font-sans font-bold uppercase text-slate-400">
              Update Rules
            </div>
            <div>
              wᵢ&apos; ← wᵢ + α(y − ŷ)xᵢ
            </div>
            <div>
              b&apos; &nbsp;← b &nbsp;+ α(y − ŷ)
            </div>
            <div className="text-[11px] text-slate-400 pt-1 border-t border-slate-800">
              Sigmoid derivative: σ&apos;(z) = σ(z)(1 − σ(z))
            </div>
          </div>
        </div>
      </div>

      {/* Lesson Quiz Section */}
      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
        <div className="flex items-center justify-between">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Quiz: What does the scalar −(y − ŷ) signify? (Check all that are true)
          </div>
          <button
            onClick={() => setQuizChecked(true)}
            className="px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-md transition-colors cursor-pointer"
          >
            Check Answer
          </button>
        </div>

        <div className="space-y-2">
          {QUIZ_OPTIONS.map((opt) => {
            const checked = selectedQuiz.includes(opt.id);
            return (
              <label
                key={opt.id}
                className={`flex items-center gap-2.5 p-2.5 rounded-lg border text-xs sm:text-sm cursor-pointer transition-colors ${
                  checked
                    ? 'bg-indigo-50 border-indigo-300 text-indigo-950 font-medium'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleQuizOption(opt.id)}
                  className="accent-indigo-600"
                />
                <span>{opt.text}</span>
              </label>
            );
          })}
        </div>

        {quizChecked && (
          <div
            className={`p-3 rounded-lg text-xs font-medium ${
              isQuizAllCorrect
                ? 'bg-emerald-100 text-emerald-900'
                : 'bg-amber-100 text-amber-900'
            }`}
          >
            {isQuizAllCorrect
              ? 'Correct! Because the gradient is scaled by (y − ŷ), predictions close to the label produce a small gradient (small update), while predictions far from the label produce a large gradient (large update).'
              : 'Not quite—check how the magnitude of (y − ŷ) behaves when ŷ is very close to y versus very far from y.'}
          </div>
        )}
      </div>
    </div>
  );
};

export default GradientDescent;