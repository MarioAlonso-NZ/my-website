import React, { useState } from 'react';

interface DataPoint {
  id: number;
  x: number; // 0 to 10
  y: number; // 0 to 10
  label: 0 | 1; // 1 = Blue (upper), 0 = Red (lower)
  split: 'train' | 'test';
}

// Linear boundary: y = 0.72x + 1.4
const linearBoundary = (x: number): number => 0.72 * x + 1.4;

// Complex wiggly boundary that snakes around training noise
const wigglyBoundary = (x: number): number =>
  0.72 * x + 1.4 + 1.85 * Math.sin(1.45 * x - 0.6) * Math.cos(0.45 * x);

// Dataset crafted so:
// - Training set: Wiggly model gets 100% (10/10), Linear model gets 90% (9/10)
// - Testing set: Linear model generalizes well (83% or 5/6), Wiggly model drops sharply (50% or 3/6)
const DATASET: DataPoint[] = [
  // Training points (10)
  { id: 1, x: 1.0, y: 3.8, label: 1, split: 'train' },
  { id: 2, x: 2.2, y: 5.2, label: 1, split: 'train' },
  { id: 3, x: 3.4, y: 4.8, label: 1, split: 'train' },
  { id: 4, x: 5.5, y: 7.4, label: 1, split: 'train' },
  { id: 5, x: 8.2, y: 8.8, label: 1, split: 'train' },
  { id: 6, x: 1.8, y: 1.6, label: 0, split: 'train' },
  { id: 7, x: 4.1, y: 3.1, label: 0, split: 'train' },
  { id: 8, x: 6.2, y: 4.2, label: 0, split: 'train' },
  { id: 9, x: 8.4, y: 5.0, label: 0, split: 'train' },
  // Noisy training point: sits slightly below the straight line, but above the wiggly dip
  { id: 10, x: 3.1, y: 3.1, label: 1, split: 'train' },

  // Testing points (6) — hidden during training, reintroduced for evaluation
  { id: 11, x: 1.5, y: 3.5, label: 1, split: 'test' },
  { id: 12, x: 4.9, y: 6.1, label: 1, split: 'test' },
  { id: 13, x: 6.8, y: 7.1, label: 1, split: 'test' },
  { id: 14, x: 2.7, y: 2.5, label: 0, split: 'test' },
  { id: 15, x: 5.2, y: 3.9, label: 0, split: 'test' },
  { id: 16, x: 7.4, y: 5.8, label: 0, split: 'test' },
];

const classify = (pt: DataPoint, boundaryFn: (x: number) => number): 0 | 1 =>
  pt.y >= boundaryFn(pt.x) ? 1 : 0;

export const TestingModels: React.FC = () => {
  const [showTestSet, setShowTestSet] = useState<boolean>(false);

  const trainPoints = DATASET.filter((p) => p.split === 'train');
  const testPoints = DATASET.filter((p) => p.split === 'test');
  const visiblePoints = showTestSet ? DATASET : trainPoints;

  const scoreModel = (points: DataPoint[], fn: (x: number) => number) => {
    const correct = points.filter((p) => classify(p, fn) === p.label).length;
    return {
      correct,
      total: points.length,
      pct: Math.round((correct / points.length) * 100),
    };
  };

  const linearTrain = scoreModel(trainPoints, linearBoundary);
  const linearTest = scoreModel(testPoints, linearBoundary);
  const wigglyTrain = scoreModel(trainPoints, wigglyBoundary);
  const wigglyTest = scoreModel(testPoints, wigglyBoundary);

  // SVG plot helper
  const svgW = 300;
  const svgH = 220;
  const pad = 26;
  const toSvgX = (x: number) => pad + (x / 10) * (svgW - 2 * pad);
  const toSvgY = (y: number) => svgH - pad - (y / 10) * (svgH - 2 * pad);

  const buildCurvePath = (fn: (x: number) => number) =>
    Array.from({ length: 100 }, (_, i) => {
      const x = 0.2 + (i / 99) * 9.6;
      const y = Math.min(Math.max(fn(x), 0.2), 9.8);
      return `${toSvgX(x).toFixed(1)},${toSvgY(y).toFixed(1)}`;
    }).join(' ');

  const renderModelPlot = (
    title: string,
    subtitle: string,
    boundaryFn: (x: number) => number,
    trainStats: { correct: number; total: number; pct: number },
    testStats: { correct: number; total: number; pct: number },
    accent: 'sky' | 'indigo'
  ) => (
    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-sm font-bold text-slate-900">{title}</h3>
          <p className="text-xs text-slate-500">{subtitle}</p>
        </div>
        <span
          className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${
            accent === 'sky'
              ? 'bg-sky-100 text-sky-800'
              : 'bg-indigo-100 text-indigo-800'
          }`}
        >
          {showTestSet ? `Test: ${testStats.pct}%` : `Train: ${trainStats.pct}%`}
        </span>
      </div>

      <svg
        viewBox={`0 0 ${svgW} ${svgH}`}
        className="w-full h-auto bg-slate-900 rounded-lg border border-slate-700"
        aria-label={title}
      >
        {/* Axes */}
        <line
          x1={pad}
          y1={svgH - pad}
          x2={svgW - pad + 6}
          y2={svgH - pad}
          stroke="#64748b"
          strokeWidth="1.5"
        />
        <line
          x1={pad}
          y1={svgH - pad}
          x2={pad}
          y2={pad - 6}
          stroke="#64748b"
          strokeWidth="1.5"
        />

        {/* Decision Boundary */}
        <polyline
          fill="none"
          stroke="#e2e8f0"
          strokeWidth="2.5"
          points={buildCurvePath(boundaryFn)}
        />

        {/* Data Points */}
        {visiblePoints.map((pt) => {
          const isCorrect = classify(pt, boundaryFn) === pt.label;
          const cx = toSvgX(pt.x);
          const cy = toSvgY(pt.y);
          const fill = pt.label === 1 ? '#38bdf8' : '#fb7185';

          return (
            <g key={pt.id}>
              {/* Highlight misclassified test points with an amber ring */}
              {!isCorrect && (
                <circle
                  cx={cx}
                  cy={cy}
                  r={9}
                  fill="none"
                  stroke="#f59e0b"
                  strokeWidth="2"
                />
              )}
              {pt.split === 'train' ? (
                <circle
                  cx={cx}
                  cy={cy}
                  r={5}
                  fill={fill}
                  stroke="#0f172a"
                  strokeWidth="1.2"
                />
              ) : (
                // Diamond shape for Testing Set points
                <polygon
                  points={`${cx},${cy - 6} ${cx + 6},${cy} ${cx},${cy + 6} ${cx - 6},${cy}`}
                  fill={fill}
                  stroke="#ffffff"
                  strokeWidth="1.5"
                />
              )}
            </g>
          );
        })}
      </svg>

      {/* Train vs Test Scoreboard */}
      <div className="grid grid-cols-2 gap-2 text-center font-mono text-xs">
        <div className="p-2 rounded-lg bg-white border border-slate-200">
          <div className="font-sans text-[10px] font-bold uppercase text-slate-400">
            Training Set
          </div>
          <div className="text-sm font-extrabold text-slate-800 mt-0.5">
            {trainStats.pct}%{' '}
            <span className="text-[11px] font-normal text-slate-400">
              ({trainStats.correct}/{trainStats.total})
            </span>
          </div>
        </div>

        <div
          className={`p-2 rounded-lg border ${
            showTestSet
              ? testStats.pct >= 80
                ? 'bg-emerald-50 border-emerald-200'
                : 'bg-rose-50 border-rose-200'
              : 'bg-slate-100 border-slate-200'
          }`}
        >
          <div className="font-sans text-[10px] font-bold uppercase text-slate-400">
            Testing Set
          </div>
          <div
            className={`text-sm font-extrabold mt-0.5 ${
              !showTestSet
                ? 'text-slate-400'
                : testStats.pct >= 80
                ? 'text-emerald-700'
                : 'text-rose-700'
            }`}
          >
            {showTestSet ? (
              <>
                {testStats.pct}%{' '}
                <span className="text-[11px] font-normal opacity-75">
                  ({testStats.correct}/{testStats.total})
                </span>
              </>
            ) : (
              'Hidden'
            )}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Testing Neural Networks
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Split data into a <strong>training set</strong> and a held-out{' '}
            <strong>testing set</strong> to objectively compare models.
          </p>
        </div>

        <button
          onClick={() => setShowTestSet((prev) => !prev)}
          className={`px-4 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer self-start sm:self-auto ${
            showTestSet
              ? 'bg-slate-800 hover:bg-slate-900 text-white'
              : 'bg-indigo-600 hover:bg-indigo-700 text-white'
          }`}
        >
          {showTestSet ? 'Hide Testing Set' : 'Reintroduce Testing Set'}
        </button>
      </div>

      {/* Side-by-Side Model Comparison */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {renderModelPlot(
          'Model A: Simple Linear',
          'Captures the overall trend cleanly',
          linearBoundary,
          linearTrain,
          linearTest,
          'sky'
        )}
        {renderModelPlot(
          'Model B: Complex Curve',
          'Bends tightly to fit every training point',
          wigglyBoundary,
          wigglyTrain,
          wigglyTest,
          'indigo'
        )}
      </div>

      {/* Legend & Takeaway */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-600">
        <div className="flex flex-wrap items-center gap-4">
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-sky-400 inline-block" />
            Training point (circle)
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rotate-45 bg-sky-400 border border-slate-700 inline-block" />
            Testing point (diamond)
          </span>
          <span className="flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-full border-2 border-amber-500 inline-block" />
            Misclassified
          </span>
        </div>
        <span className="font-mono text-[11px] font-semibold text-slate-500">
          Split: {trainPoints.length} Train / {testPoints.length} Test
        </span>
      </div>

      {/* Dynamic Insight Banner */}
      <div
        className={`p-4 rounded-xl border text-xs sm:text-sm leading-relaxed ${
          showTestSet
            ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
            : 'bg-indigo-50 border-indigo-200 text-indigo-950'
        }`}
      >
        {!showTestSet ? (
          <span>
            <strong>During Training:</strong> Looking only at the training set,{' '}
            <strong>Model B</strong> appears superior ({wigglyTrain.pct}% vs.{' '}
            {linearTrain.pct}%). Click <strong>Reintroduce Testing Set</strong>{' '}
            to evaluate both models on unseen data.
          </span>
        ) : (
          <span>
            <strong>After Testing:</strong> Even though Model B scored{' '}
            {wigglyTrain.pct}% on training data, it drops to{' '}
            <strong>{wigglyTest.pct}%</strong> on the unseen testing set—while
            Model A generalizes much better at{' '}
            <strong>{linearTest.pct}%</strong>. This gap is{' '}
            <strong>overfitting</strong>.
          </span>
        )}
      </div>
    </div>
  );
};

export default TestingModels;