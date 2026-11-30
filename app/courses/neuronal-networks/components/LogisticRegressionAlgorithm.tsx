import React, { useState } from 'react';

interface DataPoint {
  id: number;
  x1: number;
  x2: number;
  y: 0 | 1; // 1 = Blue (top-left), 0 = Red (bottom-right)
}

interface LastUpdate {
  pointId: number;
  x1: number;
  x2: number;
  y: 0 | 1;
  yHat: number;
  deltaW1: number;
  deltaW2: number;
  deltaB: number;
}

const DATASET: DataPoint[] = [
  // Blue points (y = 1) - upper-left region
  { id: 1, x1: 2.0, x2: 7.8, y: 1 },
  { id: 2, x1: 3.2, x2: 6.5, y: 1 },
  { id: 3, x1: 1.5, x2: 5.5, y: 1 },
  { id: 4, x1: 4.5, x2: 8.2, y: 1 },
  { id: 5, x1: 6.0, x2: 7.4, y: 1 },
  // Red points (y = 0) - lower-right region
  { id: 6, x1: 3.8, x2: 2.4, y: 0 },
  { id: 7, x1: 6.2, x2: 3.2, y: 0 },
  { id: 8, x1: 7.8, x2: 5.2, y: 0 },
  { id: 9, x1: 8.4, x2: 2.0, y: 0 },
  { id: 10, x1: 5.2, x2: 4.1, y: 0 },
];

const INITIAL_W1 = 0.35;
const INITIAL_W2 = -0.35;
const INITIAL_B = 0.2;

const sigmoid = (z: number): number => 1 / (1 + Math.exp(-z));

const computeAvgError = (w1: number, w2: number, b: number): number => {
  const eps = 1e-7;
  const total = DATASET.reduce((sum, pt) => {
    const p = Math.min(Math.max(sigmoid(w1 * pt.x1 + w2 * pt.x2 + b), eps), 1 - eps);
    return sum - (pt.y * Math.log(p) + (1 - pt.y) * Math.log(1 - p));
  }, 0);
  return total / DATASET.length;
};

export const LogisticRegressionAlgorithm: React.FC = () => {
  const [w1, setW1] = useState<number>(INITIAL_W1);
  const [w2, setW2] = useState<number>(INITIAL_W2);
  const [b, setB] = useState<number>(INITIAL_B);
  const [alpha, setAlpha] = useState<number>(0.05);

  const [epoch, setEpoch] = useState<number>(0);
  const [pointIdx, setPointIdx] = useState<number>(0);
  const [lastUpdate, setLastUpdate] = useState<LastUpdate | null>(null);

  const avgError = computeAvgError(w1, w2, b);
  const correctCount = DATASET.filter((pt) => {
    const pred = sigmoid(w1 * pt.x1 + w2 * pt.x2 + b) >= 0.5 ? 1 : 0;
    return pred === pt.y;
  }).length;
  const accuracy = Math.round((correctCount / DATASET.length) * 100);

  // Step 1: Start with random weights
  const handleRandomize = () => {
    setW1(Number((Math.random() * 1.4 - 0.7).toFixed(2)));
    setW2(Number((Math.random() * 1.4 - 0.7).toFixed(2)));
    setB(Number((Math.random() * 2 - 1).toFixed(2)));
    setEpoch(0);
    setPointIdx(0);
    setLastUpdate(null);
  };

  // Step 2: Update weights for a single point (x1, x2)
  const handleStepPoint = () => {
    const pt = DATASET[pointIdx];
    const yHat = sigmoid(w1 * pt.x1 + w2 * pt.x2 + b);
    const diff = yHat - pt.y; // (ŷ - y)

    const deltaW1 = -alpha * diff * pt.x1;
    const deltaW2 = -alpha * diff * pt.x2;
    const deltaB = -alpha * diff;

    setW1((prev) => Number((prev + deltaW1).toFixed(4)));
    setW2((prev) => Number((prev + deltaW2).toFixed(4)));
    setB((prev) => Number((prev + deltaB).toFixed(4)));
    setLastUpdate({
      pointId: pt.id,
      x1: pt.x1,
      x2: pt.x2,
      y: pt.y,
      yHat,
      deltaW1,
      deltaW2,
      deltaB,
    });

    if (pointIdx + 1 >= DATASET.length) {
      setPointIdx(0);
      setEpoch((prev) => prev + 1);
    } else {
      setPointIdx((prev) => prev + 1);
    }
  };

  // Step 3: Repeat for N full epochs
  const handleRunEpochs = (count: number) => {
    let cw1 = w1;
    let cw2 = w2;
    let cb = b;
    let latest: LastUpdate | null = null;

    for (let e = 0; e < count; e++) {
      for (const pt of DATASET) {
        const yHat = sigmoid(cw1 * pt.x1 + cw2 * pt.x2 + cb);
        const diff = yHat - pt.y;
        const deltaW1 = -alpha * diff * pt.x1;
        const deltaW2 = -alpha * diff * pt.x2;
        const deltaB = -alpha * diff;

        cw1 += deltaW1;
        cw2 += deltaW2;
        cb += deltaB;

        latest = {
          pointId: pt.id,
          x1: pt.x1,
          x2: pt.x2,
          y: pt.y,
          yHat,
          deltaW1,
          deltaW2,
          deltaB,
        };
      }
    }

    setW1(Number(cw1.toFixed(4)));
    setW2(Number(cw2.toFixed(4)));
    setB(Number(cb.toFixed(4)));
    setEpoch((prev) => prev + count);
    setPointIdx(0);
    setLastUpdate(latest);
  };

  // SVG Coordinate Plane (0 to 10)
  const size = 320;
  const maxVal = 10;
  const toSvgX = (val: number) => (val / maxVal) * size;
  const toSvgY = (val: number) => size - (val / maxVal) * size;

  const getBoundaryLine = () => {
    if (Math.abs(w2) < 0.001) {
      const xVal = Math.abs(w1) > 0.001 ? -b / w1 : 5;
      return {
        x1: toSvgX(xVal),
        y1: toSvgY(0),
        x2: toSvgX(xVal),
        y2: toSvgY(maxVal),
      };
    }
    const yStart = (-w1 * 0 - b) / w2;
    const yEnd = (-w1 * maxVal - b) / w2;
    return {
      x1: toSvgX(0),
      y1: toSvgY(yStart),
      x2: toSvgX(maxVal),
      y2: toSvgY(yEnd),
    };
  };

  const line = getBoundaryLine();
  // Determine which side of the line is positive (Blue)
  const topIsBlue = w2 >= 0;

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Logistic Regression Algorithm
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Iteratively update <span className="font-mono font-semibold text-slate-700">w₁, w₂, b</span> for every point until the error is small.
          </p>
        </div>

        <button
          onClick={handleRandomize}
          className="px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 transition-colors cursor-pointer self-start sm:self-auto"
        >
          1. Randomize Weights
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Left: Decision Boundary Plot & Controls */}
        <div className="space-y-4">
          <div className="flex flex-col items-center bg-slate-50 p-4 rounded-xl border border-slate-200">
            <svg
              width={size}
              height={size}
              viewBox={`0 0 ${size} ${size}`}
              className="bg-white rounded-lg border border-slate-300 overflow-hidden"
              aria-label="Logistic Regression Decision Boundary"
            >
              {/* Shaded Regions */}
              <polygon
                points={`${line.x1},${line.y1} ${line.x2},${line.y2} ${size},0 0,0`}
                fill={topIsBlue ? 'rgba(56, 189, 248, 0.3)' : 'rgba(244, 63, 94, 0.25)'}
              />
              <polygon
                points={`${line.x1},${line.y1} ${line.x2},${line.y2} ${size},${size} 0,${size}`}
                fill={topIsBlue ? 'rgba(244, 63, 94, 0.25)' : 'rgba(56, 189, 248, 0.3)'}
              />

              {/* Boundary Line: σ(Wx + b) = 0.5 */}
              <line
                x1={line.x1}
                y1={line.y1}
                x2={line.x2}
                y2={line.y2}
                stroke="#0f172a"
                strokeWidth="2.5"
              />

              {/* Data Points (larger radius when misclassified, matching the video) */}
              {DATASET.map((pt, idx) => {
                const yHat = sigmoid(w1 * pt.x1 + w2 * pt.x2 + b);
                const isMisclassified = (yHat >= 0.5 ? 1 : 0) !== pt.y;
                const isNextPoint = idx === pointIdx;

                return (
                  <g key={pt.id}>
                    {isNextPoint && (
                      <circle
                        cx={toSvgX(pt.x1)}
                        cy={toSvgY(pt.x2)}
                        r={13}
                        fill="none"
                        stroke="#4f46e5"
                        strokeWidth="2"
                        strokeDasharray="3 2"
                      />
                    )}
                    <circle
                      cx={toSvgX(pt.x1)}
                      cy={toSvgY(pt.x2)}
                      r={isMisclassified ? 8.5 : 4.5}
                      className={
                        pt.y === 1
                          ? 'fill-sky-500 stroke-slate-900'
                          : 'fill-rose-500 stroke-slate-900'
                      }
                      strokeWidth={isMisclassified ? 2.5 : 1.2}
                    />
                  </g>
                );
              })}
            </svg>

            <div className="w-full mt-3 flex justify-between text-[11px] text-slate-500 px-1">
              <span>Larger dots = misclassified</span>
              <span className="font-mono text-indigo-700 font-semibold">
                σ(Wx + b)
              </span>
            </div>
          </div>

          {/* Step Controls & Learning Rate */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <label htmlFor="lra-alpha" className="font-semibold text-slate-700">
                  Learning Rate (α)
                </label>
                <span className="font-mono font-bold text-indigo-700">
                  {alpha.toFixed(2)}
                </span>
              </div>
              <input
                id="lra-alpha"
                type="range"
                min={0.01}
                max={0.2}
                step={0.01}
                value={alpha}
                onChange={(e) => setAlpha(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </div>

            <div className="grid grid-cols-3 gap-2">
              <button
                onClick={handleStepPoint}
                className="py-2 px-2 bg-white hover:bg-slate-100 text-slate-800 text-xs font-bold rounded-lg border border-slate-300 transition-colors cursor-pointer"
              >
                +1 Point
              </button>
              <button
                onClick={() => handleRunEpochs(1)}
                className="py-2 px-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-800 text-xs font-bold rounded-lg border border-indigo-200 transition-colors cursor-pointer"
              >
                +1 Epoch
              </button>
              <button
                onClick={() => handleRunEpochs(25)}
                className="py-2 px-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
              >
                +25 Epochs
              </button>
            </div>
          </div>
        </div>

        {/* Right: Algorithm Steps, Metrics & Live Update */}
        <div className="space-y-4">
          {/* Metrics */}
          <div className="grid grid-cols-3 gap-2.5">
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center">
              <div className="text-[10px] font-bold uppercase text-slate-400">
                Epoch
              </div>
              <div className="font-mono text-lg font-extrabold text-slate-900">
                {epoch}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center">
              <div className="text-[10px] font-bold uppercase text-slate-400">
                Avg Error
              </div>
              <div
                className={`font-mono text-lg font-extrabold ${
                  avgError < 0.2 ? 'text-emerald-600' : 'text-rose-600'
                }`}
              >
                {avgError.toFixed(3)}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 text-center">
              <div className="text-[10px] font-bold uppercase text-slate-400">
                Accuracy
              </div>
              <div className="font-mono text-lg font-extrabold text-indigo-700">
                {accuracy}%
              </div>
            </div>
          </div>

          {/* Algorithm Pseudocode Card (Mirrors Slide) */}
          <div className="p-4 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs space-y-2.5">
            <div className="text-[10px] font-sans font-bold uppercase tracking-wider text-slate-400">
              Algorithm Steps
            </div>
            <div className={epoch === 0 && !lastUpdate ? 'text-sky-400 font-bold' : 'text-slate-300'}>
              1. Start with random weights: w₁, w₂, b
            </div>
            <div className={lastUpdate ? 'text-sky-400 font-bold' : 'text-slate-300'}>
              2. For every point (x₁, x₂):
              <div className="pl-4 mt-1 space-y-1 text-slate-200 font-normal">
                <div>wᵢ&apos; ← wᵢ − α(ŷ − y)xᵢ</div>
                <div>b&apos; &nbsp;← b &nbsp;− α(ŷ − y)</div>
              </div>
            </div>
            <div className={avgError < 0.2 ? 'text-emerald-400 font-bold' : 'text-slate-300'}>
              3. Repeat until the error is small
            </div>
          </div>

          {/* Current Weights & Last Point Update */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5 text-xs font-mono">
            <div className="flex justify-between items-center">
              <span className="font-sans font-bold uppercase text-[11px] text-slate-500">
                Current Parameters
              </span>
              <span className="text-indigo-700 font-bold">
                w₁={w1.toFixed(3)}, w₂={w2.toFixed(3)}, b={b.toFixed(3)}
              </span>
            </div>

            {lastUpdate ? (
              <div className="pt-2.5 border-t border-slate-200 space-y-1 text-slate-600">
                <div className="font-sans font-semibold text-slate-800">
                  Last processed: Point #{lastUpdate.pointId} ({lastUpdate.x1}, {lastUpdate.x2})
                  &nbsp;•&nbsp; y={lastUpdate.y}, ŷ={lastUpdate.yHat.toFixed(3)}
                </div>
                <div>
                  Δw₁ = {lastUpdate.deltaW1 >= 0 ? '+' : ''}
                  {lastUpdate.deltaW1.toFixed(4)} &nbsp;|&nbsp; Δw₂ ={' '}
                  {lastUpdate.deltaW2 >= 0 ? '+' : ''}
                  {lastUpdate.deltaW2.toFixed(4)} &nbsp;|&nbsp; Δb ={' '}
                  {lastUpdate.deltaB >= 0 ? '+' : ''}
                  {lastUpdate.deltaB.toFixed(4)}
                </div>
              </div>
            ) : (
              <div className="pt-2 border-t border-slate-200 font-sans text-slate-500">
                Click <strong>+1 Point</strong> or <strong>+1 Epoch</strong> to watch the weights update.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogisticRegressionAlgorithm;