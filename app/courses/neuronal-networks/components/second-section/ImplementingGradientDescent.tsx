import React, { useState } from 'react';

interface AdmissionRecord {
  id: number;
  gre: number; // standardized (mean 0, std 1)
  gpa: number; // standardized (mean 0, std 1)
  rank: 1 | 2 | 3 | 4;
  admit: 0 | 1;
}

// Representative standardized graduate school admissions records
const RECORDS: AdmissionRecord[] = [
  { id: 1, gre: 1.25, gpa: 1.1, rank: 1, admit: 1 },
  { id: 2, gre: 0.85, gpa: 0.9, rank: 1, admit: 1 },
  { id: 3, gre: 0.45, gpa: 0.65, rank: 2, admit: 1 },
  { id: 4, gre: 1.05, gpa: 0.25, rank: 2, admit: 1 },
  { id: 5, gre: -0.2, gpa: 0.8, rank: 1, admit: 1 },
  { id: 6, gre: -0.65, gpa: -0.5, rank: 3, admit: 0 },
  { id: 7, gre: -1.15, gpa: -0.95, rank: 4, admit: 0 },
  { id: 8, gre: -0.35, gpa: -0.75, rank: 3, admit: 0 },
  { id: 9, gre: 0.15, gpa: -0.4, rank: 4, admit: 0 },
  { id: 10, gre: -0.9, gpa: -0.2, rank: 2, admit: 0 },
  { id: 11, gre: 0.6, gpa: -0.1, rank: 3, admit: 0 },
  { id: 12, gre: -0.45, gpa: -1.1, rank: 4, admit: 0 },
];

const FEATURE_NAMES = ['gre', 'gpa', 'rank_1', 'rank_2', 'rank_3', 'rank_4'];

const PYTHON_SOLUTION = `for e in range(epochs):
    del_w = np.zeros(weights.shape)
    for x, y in zip(features.values, targets):
        output = sigmoid(np.dot(x, weights))
        error = y - output
        error_term = error * output * (1 - output)
        del_w += error_term * x

    weights += learnrate * del_w / n_records`;

const sigmoid = (z: number): number => 1 / (1 + Math.exp(-z));

// Convert a record into the 6-feature vector: [gre, gpa, rank_1, rank_2, rank_3, rank_4]
const toFeatures = (r: AdmissionRecord): number[] => [
  r.gre,
  r.gpa,
  r.rank === 1 ? 1 : 0,
  r.rank === 2 ? 1 : 0,
  r.rank === 3 ? 1 : 0,
  r.rank === 4 ? 1 : 0,
];

const dot = (a: number[], b: number[]): number =>
  a.reduce((sum, val, i) => sum + val * b[i], 0);

// Initialize weights ~ Normal(0, 1 / sqrt(n_features)) using Box-Muller
const initWeights = (nFeatures = 6): number[] => {
  const scale = 1 / Math.sqrt(nFeatures);
  return Array.from({ length: nFeatures }, () => {
    const u1 = Math.max(Math.random(), 1e-7);
    const u2 = Math.random();
    const z0 = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
    return Number((z0 * scale).toFixed(4));
  });
};

const computeMSE = (weights: number[]): number => {
  const totalSqErr = RECORDS.reduce((sum, r) => {
    const out = sigmoid(dot(toFeatures(r), weights));
    const diff = out - r.admit;
    return sum + diff * diff;
  }, 0);
  return totalSqErr / RECORDS.length;
};

const INITIAL_WEIGHTS = [0.2028, -0.0564, 0.2644, 0.6217, -0.0956, -0.0956];

export const ImplementingGradientDescent: React.FC = () => {
  const [weights, setWeights] = useState<number[]>(INITIAL_WEIGHTS);
  const [learnrate, setLearnrate] = useState<number>(0.5);
  const [epoch, setEpoch] = useState<number>(0);
  const [lossHistory, setLossHistory] = useState<number[]>([
    computeMSE(INITIAL_WEIGHTS),
  ]);
  const [showCode, setShowCode] = useState<boolean>(false);

  const currentMSE = computeMSE(weights);
  const correctCount = RECORDS.filter((r) => {
    const pred = sigmoid(dot(toFeatures(r), weights)) >= 0.5 ? 1 : 0;
    return pred === r.admit;
  }).length;
  const accuracy = Math.round((correctCount / RECORDS.length) * 100);

  // Run N epochs of batch MSE gradient descent
  const runEpochs = (count: number) => {
    const w = [...weights];
    const newLosses = [...lossHistory];
    const m = RECORDS.length;

    for (let e = 0; e < count; e++) {
      const delW = new Array(w.length).fill(0);

      for (const r of RECORDS) {
        const x = toFeatures(r);
        const output = sigmoid(dot(x, w));
        const error = r.admit - output;
        const errorTerm = error * output * (1 - output);

        for (let i = 0; i < w.length; i++) {
          delW[i] += errorTerm * x[i];
        }
      }

      for (let i = 0; i < w.length; i++) {
        w[i] += (learnrate * delW[i]) / m;
      }

      // Record loss every step for small runs, or every 5th step for large runs
      if (count <= 20 || (e + 1) % 5 === 0 || e === count - 1) {
        newLosses.push(computeMSE(w));
      }
    }

    setWeights(w);
    setEpoch((prev) => prev + count);
    setLossHistory(newLosses.slice(-80));
  };

  const handleReinit = () => {
    const fresh = initWeights(6);
    setWeights(fresh);
    setEpoch(0);
    setLossHistory([computeMSE(fresh)]);
  };

  // SVG Loss Curve dimensions
  const svgW = 420;
  const svgH = 160;
  const padL = 38;
  const padR = 14;
  const padT = 14;
  const padB = 24;

  const maxLoss = Math.max(0.3, ...lossHistory);
  const lossPoints = lossHistory
    .map((val, idx) => {
      const x =
        lossHistory.length === 1
          ? padL
          : padL +
            (idx / (lossHistory.length - 1)) * (svgW - padL - padR);
      const y =
        svgH - padB - (val / maxLoss) * (svgH - padT - padB);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Implementing Gradient Descent (MSE)
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Train a 6-feature sigmoid network on standardized admissions data using averaged weight updates{' '}
            <span className="font-mono font-semibold text-slate-700">
              w += η · Δw / m
            </span>
            .
          </p>
        </div>

        <div className="flex gap-2 self-start sm:self-auto">
          <button
            onClick={() => setShowCode((prev) => !prev)}
            className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 transition-colors cursor-pointer"
          >
            {showCode ? 'Hide Python' : 'Python Solution'}
          </button>
          <button
            onClick={handleReinit}
            className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 transition-colors cursor-pointer"
          >
            Re-init Weights (1/√n)
          </button>
        </div>
      </div>

      {/* Top Metrics & Training Controls */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Left: MSE Loss Curve */}
        <div className="md:col-span-7 bg-slate-50 rounded-xl border border-slate-200 p-4 space-y-3">
          <div className="flex justify-between items-center text-xs">
            <span className="font-bold uppercase tracking-wider text-slate-500">
              Training Loss (MSE)
            </span>
            <span className="font-mono font-bold text-indigo-700">
              Epoch {epoch} • MSE = {currentMSE.toFixed(4)}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            className="w-full h-auto bg-white rounded-lg border border-slate-200"
            aria-label="MSE Training Loss Curve"
          >
            {/* Horizontal grid lines */}
            {[0, 0.5, 1].map((frac) => {
              const y = svgH - padB - frac * (svgH - padT - padB);
              return (
                <g key={frac}>
                  <line
                    x1={padL}
                    y1={y}
                    x2={svgW - padR}
                    y2={y}
                    stroke="#e2e8f0"
                    strokeWidth="1"
                  />
                  <text
                    x={padL - 6}
                    y={y + 3}
                    textAnchor="end"
                    className="text-[9px] font-mono fill-slate-400"
                  >
                    {(frac * maxLoss).toFixed(2)}
                  </text>
                </g>
              );
            })}

            {/* Loss polyline */}
            <polyline
              fill="none"
              stroke="#4f46e5"
              strokeWidth="2.5"
              points={lossPoints}
            />

            <text
              x={svgW / 2}
              y={svgH - 6}
              textAnchor="middle"
              className="text-[10px] font-bold fill-slate-400"
            >
              Training Progress
            </text>
          </svg>

          {/* Learning Rate & Epoch Buttons */}
          <div className="pt-1 space-y-3">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-semibold text-slate-600">
                  Learning Rate (η)
                </span>
                <span className="font-mono font-bold text-indigo-700">
                  {learnrate.toFixed(2)}
                </span>
              </div>
              <input
                type="range"
                min={0.05}
                max={2.0}
                step={0.05}
                value={learnrate}
                onChange={(e) => setLearnrate(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </div>

            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={() => runEpochs(1)}
                className="py-2 px-2 bg-white hover:bg-slate-100 text-slate-800 text-xs font-bold rounded-lg border border-slate-300 transition-colors cursor-pointer"
              >
                +1 Epoch
              </button>
              <button
                onClick={() => runEpochs(50)}
                className="py-2 px-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-800 text-xs font-bold rounded-lg border border-indigo-200 transition-colors cursor-pointer"
              >
                +50 Epochs
              </button>
              <button
                onClick={() => runEpochs(200)}
                className="py-2 px-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
              >
                +200 Epochs
              </button>
            </div>
          </div>
        </div>

        {/* Right: Metrics & 6 Learned Weights */}
        <div className="md:col-span-5 space-y-4">
          <div className="grid grid-cols-2 gap-3 text-center">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-[10px] font-bold uppercase text-slate-400">
                Accuracy
              </div>
              <div
                className={`font-mono text-2xl font-extrabold mt-0.5 ${
                  accuracy >= 85 ? 'text-emerald-600' : 'text-indigo-700'
                }`}
              >
                {accuracy}%
              </div>
              <div className="text-[11px] text-slate-500">
                {correctCount} / {RECORDS.length} records
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
              <div className="text-[10px] font-bold uppercase text-slate-400">
                Current MSE
              </div>
              <div
                className={`font-mono text-2xl font-extrabold mt-0.5 ${
                  currentMSE < 0.1 ? 'text-emerald-600' : 'text-rose-600'
                }`}
              >
                {currentMSE.toFixed(3)}
              </div>
              <div className="text-[11px] text-slate-500">
                m = {RECORDS.length} records
              </div>
            </div>
          </div>

          {/* 6 Weights Breakdown */}
          <div className="p-4 rounded-xl bg-slate-900 text-slate-100 space-y-2">
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Learned Weights (6 Features)
            </div>
            <div className="space-y-1.5 font-mono text-xs">
              {FEATURE_NAMES.map((name, idx) => (
                <div key={name} className="flex items-center justify-between">
                  <span className="text-slate-400">{name}</span>
                  <span
                    className={`font-bold ${
                      weights[idx] >= 0 ? 'text-sky-400' : 'text-rose-400'
                    }`}
                  >
                    {weights[idx] >= 0 ? '+' : ''}
                    {weights[idx].toFixed(4)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Optional Python Solution */}
      {showCode && (
        <pre className="p-4 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs sm:text-sm overflow-x-auto leading-relaxed">
          <code>{PYTHON_SOLUTION}</code>
        </pre>
      )}
    </div>
  );
};

export default ImplementingGradientDescent;