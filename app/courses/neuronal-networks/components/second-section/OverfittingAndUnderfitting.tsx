import React, { useState } from 'react';

type FitMode = 'underfit' | 'good' | 'overfit';

interface DataPoint {
  id: number;
  x: number; // 0 to 10
  y: number; // 0 to 10
  split: 'train' | 'test';
}

interface AnimalSample {
  id: string;
  label: string;
  emoji: string;
  isDog: boolean;
  split: 'train' | 'test';
  note: string;
}

// Underlying true trend is a smooth arch: y ≈ 2.2 + 1.5x - 0.13x^2
const trueCurve = (x: number) => 2.2 + 1.5 * x - 0.13 * x * x;

// Three candidate models
const underfitModel = (x: number) => 4.8 + 0.12 * x; // Too simple (flat line)
const goodFitModel = (x: number) => trueCurve(x); // Captures the true pattern
const overfitModel = (x: number) =>
  trueCurve(x) + 1.45 * Math.sin(2.1 * x - 0.4) * Math.cos(0.7 * x); // Chases noise

const DATA_POINTS: DataPoint[] = [
  // Training points (with slight noise)
  { id: 1, x: 0.8, y: 3.1, split: 'train' },
  { id: 2, x: 1.9, y: 5.5, split: 'train' },
  { id: 3, x: 3.0, y: 4.9, split: 'train' },
  { id: 4, x: 4.2, y: 7.4, split: 'train' },
  { id: 5, x: 5.4, y: 5.8, split: 'train' },
  { id: 6, x: 6.7, y: 7.2, split: 'train' },
  { id: 7, x: 7.9, y: 4.7, split: 'train' },
  { id: 8, x: 9.1, y: 5.8, split: 'train' },
  // Testing points (close to the true underlying curve)
  { id: 9, x: 1.4, y: 4.1, split: 'test' },
  { id: 10, x: 3.6, y: 6.0, split: 'test' },
  { id: 11, x: 6.0, y: 6.5, split: 'test' },
  { id: 12, x: 8.5, y: 5.5, split: 'test' },
];

const ANIMAL_SAMPLES: AnimalSample[] = [
  { id: 'yellow-dog', label: 'Yellow Dog', emoji: '🐕', isDog: true, split: 'train', note: 'In training set' },
  { id: 'cat', label: 'Cat', emoji: '🐈', isDog: false, split: 'train', note: 'In training set' },
  { id: 'brown-dog', label: 'Brown Dog', emoji: '🐶', isDog: true, split: 'test', note: 'Unseen testing set' },
];

const MODEL_META: Record<
  FitMode,
  {
    title: string;
    subtitle: string;
    errorType: string;
    rule: string;
    nnNote: string;
    badgeClass: string;
    fn: (x: number) => number;
    predictDog: (animal: AnimalSample) => boolean;
  }
> = {
  underfit: {
    title: 'Underfitting',
    subtitle: 'Model is too simplistic',
    errorType: 'Error due to Bias',
    rule: '"If it is an animal, it is a dog."',
    nnNote: 'Architecture is too simple to capture the underlying pattern, causing high error on both training and testing data.',
    badgeClass: 'bg-amber-100 text-amber-800',
    fn: underfitModel,
    predictDog: () => true, // Classifies every animal (including the cat) as a dog
  },
  good: {
    title: 'Good Fit',
    subtitle: 'Balanced complexity',
    errorType: 'Low Bias & Low Variance',
    rule: '"Recognizes core canine features (snout, ears, body)."',
    nnNote: 'Captures the real signal without memorizing noise, generalizing cleanly to unseen testing data.',
    badgeClass: 'bg-emerald-100 text-emerald-800',
    fn: goodFitModel,
    predictDog: (animal) => animal.isDog,
  },
  overfit: {
    title: 'Overfitting',
    subtitle: 'Model is too specific',
    errorType: 'Error due to Variance',
    rule: '"Only dogs that are yellow, orange, or grey."',
    nnNote: 'Architecture is overly complex—it memorizes irrelevant training quirks and fails to generalize to new data.',
    badgeClass: 'bg-rose-100 text-rose-800',
    fn: overfitModel,
    predictDog: (animal) => animal.id === 'yellow-dog', // Rejects the unseen brown dog
  },
};

const computeMSE = (points: DataPoint[], fn: (x: number) => number): number => {
  const sum = points.reduce((acc, pt) => {
    const diff = pt.y - fn(pt.x);
    return acc + diff * diff;
  }, 0);
  return sum / points.length;
};

export const OverfittingAndUnderfitting: React.FC = () => {
  const [mode, setMode] = useState<FitMode>('underfit');

  const meta = MODEL_META[mode];
  const trainPts = DATA_POINTS.filter((p) => p.split === 'train');
  const testPts = DATA_POINTS.filter((p) => p.split === 'test');

  const trainMSE = computeMSE(trainPts, meta.fn);
  const testMSE = computeMSE(testPts, meta.fn);

  // SVG plot geometry
  const svgW = 420;
  const svgH = 230;
  const pad = 28;
  const toSvgX = (x: number) => pad + (x / 10) * (svgW - 2 * pad);
  const toSvgY = (y: number) => svgH - pad - (y / 10) * (svgH - 2 * pad);

  const curvePath = Array.from({ length: 120 }, (_, i) => {
    const x = 0.2 + (i / 119) * 9.6;
    const y = Math.min(Math.max(meta.fn(x), 0.3), 9.7);
    return `${toSvgX(x).toFixed(1)},${toSvgY(y).toFixed(1)}`;
  }).join(' ');

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header & Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Overfitting and Underfitting
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Compare <strong>error due to bias</strong> (underfitting) against{' '}
            <strong>error due to variance</strong> (overfitting).
          </p>
        </div>

        <div className="flex gap-1 bg-slate-100 p-1 rounded-lg self-start sm:self-auto">
          {(
            [
              { id: 'underfit', label: 'Underfitting' },
              { id: 'good', label: 'Good Fit' },
              { id: 'overfit', label: 'Overfitting' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setMode(tab.id)}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer ${
                mode === tab.id
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: Curve Plot + Bias/Variance Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Left: SVG Fit Visualization */}
        <div className="md:col-span-7 bg-slate-50 rounded-xl border border-slate-200 p-4 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-slate-800">{meta.title}</span>
            <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${meta.badgeClass}`}>
              {meta.errorType}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            className="w-full h-auto bg-slate-900 rounded-lg border border-slate-700"
            aria-label={`${meta.title} curve plot`}
          >
            {/* Axes */}
            <line x1={pad} y1={svgH - pad} x2={svgW - pad} y2={svgH - pad} stroke="#64748b" strokeWidth="1.5" />
            <line x1={pad} y1={svgH - pad} x2={pad} y2={pad} stroke="#64748b" strokeWidth="1.5" />

            {/* Error residual lines from each point to the model curve */}
            {DATA_POINTS.map((pt) => (
              <line
                key={`res-${pt.id}`}
                x1={toSvgX(pt.x)}
                y1={toSvgY(pt.y)}
                x2={toSvgX(pt.x)}
                y2={toSvgY(Math.min(Math.max(meta.fn(pt.x), 0.3), 9.7))}
                stroke={pt.split === 'train' ? 'rgba(56, 189, 248, 0.35)' : 'rgba(244, 63, 94, 0.55)'}
                strokeWidth="1.5"
                strokeDasharray="3 2"
              />
            ))}

            {/* Model Curve */}
            <polyline
              fill="none"
              stroke={mode === 'good' ? '#34d399' : mode === 'underfit' ? '#fbbf24' : '#fb7185'}
              strokeWidth="2.5"
              points={curvePath}
            />

            {/* Data Points */}
            {DATA_POINTS.map((pt) => {
              const cx = toSvgX(pt.x);
              const cy = toSvgY(pt.y);
              return pt.split === 'train' ? (
                <circle
                  key={pt.id}
                  cx={cx}
                  cy={cy}
                  r={5}
                  fill="#38bdf8"
                  stroke="#0f172a"
                  strokeWidth="1.2"
                />
              ) : (
                <polygon
                  key={pt.id}
                  points={`${cx},${cy - 6} ${cx + 6},${cy} ${cx},${cy + 6} ${cx - 6},${cy}`}
                  fill="#f43f5e"
                  stroke="#ffffff"
                  strokeWidth="1.5"
                />
              );
            })}
          </svg>

          <div className="flex justify-between text-[11px] text-slate-500 px-1">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-sky-400 inline-block" />
              Training Data
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rotate-45 bg-rose-500 inline-block" />
              Testing Data (Unseen)
            </span>
          </div>
        </div>

        {/* Right: Error Readout & Dog Classifier Analogy */}
        <div className="md:col-span-5 space-y-4">
          {/* Train vs Test MSE */}
          <div className="grid grid-cols-2 gap-3 text-center">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-[10px] font-bold uppercase text-slate-400">
                Training Error
              </div>
              <div
                className={`font-mono text-2xl font-extrabold mt-0.5 ${
                  trainMSE > 1.2 ? 'text-amber-600' : 'text-emerald-600'
                }`}
              >
                {trainMSE.toFixed(2)}
              </div>
              <div className="text-[11px] text-slate-500">
                {trainMSE > 1.2 ? 'High (misses pattern)' : 'Low (fits well)'}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-[10px] font-bold uppercase text-slate-400">
                Testing Error
              </div>
              <div
                className={`font-mono text-2xl font-extrabold mt-0.5 ${
                  testMSE > 0.8 ? 'text-rose-600' : 'text-emerald-600'
                }`}
              >
                {testMSE.toFixed(2)}
              </div>
              <div className="text-[11px] text-slate-500">
                {testMSE > 0.8 ? 'High (poor generalization)' : 'Low (generalizes)'}
              </div>
            </div>
          </div>

          {/* Dog Classifier Analogy (Mirrors Lesson Text) */}
          <div className="p-4 rounded-xl bg-slate-900 text-slate-100 space-y-3">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Lesson Example: Dog Classifier
            </div>
            <div className="text-xs font-mono text-sky-300">{meta.rule}</div>

            <div className="space-y-1.5 pt-1">
              {ANIMAL_SAMPLES.map((animal) => {
                const predDog = meta.predictDog(animal);
                const isCorrect = predDog === animal.isDog;
                return (
                  <div
                    key={animal.id}
                    className="flex items-center justify-between text-xs bg-slate-800/80 px-3 py-2 rounded-lg"
                  >
                    <span className="flex items-center gap-2">
                      <span>{animal.emoji}</span>
                      <span className="font-semibold text-slate-200">
                        {animal.label}
                      </span>
                      <span className="text-[10px] text-slate-400">
                        ({animal.split})
                      </span>
                    </span>
                    <span
                      className={`font-mono text-[11px] font-bold ${
                        isCorrect ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      {predDog ? 'Dog' : 'Not Dog'} {isCorrect ? '✓' : '✗'}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Neural Network Strategy Banner */}
      <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-200 text-xs sm:text-sm text-indigo-950 leading-relaxed">
        <strong>Applying This to Neural Networks:</strong> {meta.nnNote}{' '}
        In practice, it is hard to guess the exact right architecture upfront—so we usually{' '}
        <strong>err on the side of a slightly more complex model</strong> and then apply techniques like{' '}
        <strong>early stopping</strong>, <strong>regularization</strong>, and{' '}
        <strong>dropout</strong> to prevent overfitting.
      </div>
    </div>
  );
};

export default OverfittingAndUnderfitting;