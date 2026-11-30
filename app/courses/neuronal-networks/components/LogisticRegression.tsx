import React, { useState } from 'react';

interface DataPoint {
  id: number;
  x1: number;
  x2: number;
  y: 0 | 1; // 1 = Blue, 0 = Red
}

const DATASET: DataPoint[] = [
  // Blue points (y = 1)
  { id: 1, x1: 2.0, x2: 7.5, y: 1 },
  { id: 2, x1: 3.5, x2: 8.2, y: 1 },
  { id: 3, x1: 5.0, x2: 6.8, y: 1 },
  { id: 4, x1: 7.2, x2: 7.9, y: 1 },
  // Red points (y = 0)
  { id: 5, x1: 2.5, x2: 3.0, y: 0 },
  { id: 6, x1: 4.5, x2: 2.2, y: 0 },
  { id: 7, x1: 6.5, x2: 3.8, y: 0 },
  { id: 8, x1: 8.0, x2: 2.5, y: 0 },
];

const sigmoid = (z: number): number => 1 / (1 + Math.exp(-z));

const binaryLogLoss = (y: 0 | 1, yHat: number): number => {
  const eps = 1e-7;
  const p = Math.min(Math.max(yHat, eps), 1 - eps);
  return -((1 - y) * Math.log(1 - p) + y * Math.log(p));
};

export const LogisticRegression: React.FC = () => {
  const [w1, setW1] = useState<number>(-0.35);
  const [w2, setW2] = useState<number>(0.4);
  const [bias, setBias] = useState<number>(-1.5);
  const [steps, setSteps] = useState<number>(0);

  // Evaluate predictions and average error E(W, b)
  const evaluated = DATASET.map((pt) => {
    const z = w1 * pt.x1 + w2 * pt.x2 + bias;
    const yHat = sigmoid(z);
    const pointError = binaryLogLoss(pt.y, yHat);
    return { ...pt, z, yHat, pointError };
  });

  const m = DATASET.length;
  const totalError = evaluated.reduce((sum, pt) => sum + pt.pointError, 0) / m;

  // Step 2: Pick a random model
  const pickRandomModel = () => {
    setW1(Number((Math.random() * 2 - 1).toFixed(2)));
    setW2(Number((Math.random() * 2 - 1).toFixed(2)));
    setBias(Number((Math.random() * 6 - 3).toFixed(2)));
    setSteps(0);
  };

  // Step 4: Minimize the error with Gradient Descent
  const runGradientDescent = (iterations: number) => {
    const lr = 0.08;
    let cw1 = w1;
    let cw2 = w2;
    let cb = bias;

    for (let iter = 0; iter < iterations; iter++) {
      let dw1 = 0;
      let dw2 = 0;
      let db = 0;

      for (const pt of DATASET) {
        const yHat = sigmoid(cw1 * pt.x1 + cw2 * pt.x2 + cb);
        const diff = yHat - pt.y;
        dw1 += diff * pt.x1;
        dw2 += diff * pt.x2;
        db += diff;
      }

      cw1 -= (lr * dw1) / m;
      cw2 -= (lr * dw2) / m;
      cb -= (lr * db) / m;
    }

    setW1(Number(cw1.toFixed(3)));
    setW2(Number(cw2.toFixed(3)));
    setBias(Number(cb.toFixed(3)));
    setSteps((prev) => prev + iterations);
  };

  // Determine active workflow step for the header stepper
  const activeWorkflowStep =
    totalError < 0.25 ? 4 : steps > 0 ? 3 : 2;

  // SVG Coordinate Plane (0 to 10)
  const size = 320;
  const padding = 28;
  const maxVal = 10;

  const toSvgX = (val: number) =>
    padding + (val / maxVal) * (size - 2 * padding);
  const toSvgY = (val: number) =>
    size - padding - (val / maxVal) * (size - 2 * padding);

  const getLineCoords = () => {
    if (Math.abs(w2) < 0.001) {
      const xVal = Math.abs(w1) > 0.001 ? -bias / w1 : 5;
      return {
        x1: toSvgX(xVal),
        y1: toSvgY(0),
        x2: toSvgX(xVal),
        y2: toSvgY(maxVal),
      };
    }
    const yStart = (-w1 * 0 - bias) / w2;
    const yEnd = (-w1 * maxVal - bias) / w2;
    return {
      x1: toSvgX(0),
      y1: toSvgY(yStart),
      x2: toSvgX(maxVal),
      y2: toSvgY(yEnd),
    };
  };

  const line = getLineCoords();

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-5">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Logistic Regression
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Calculate the average cross-entropy error{' '}
            <span className="font-mono font-semibold text-slate-700">E(W, b)</span>{' '}
            and minimize it via gradient descent.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={pickRandomModel}
            className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 transition-colors cursor-pointer"
          >
            Random Model
          </button>
          <button
            onClick={() => runGradientDescent(1)}
            className="px-3 py-1.5 text-xs font-bold rounded-lg border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 transition-colors cursor-pointer"
          >
            +1 GD Step
          </button>
          <button
            onClick={() => runGradientDescent(25)}
            className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
          >
            Minimize (+25 Steps)
          </button>
        </div>
      </div>

      {/* 5-Step Algorithm Loop Banner */}
      <div className="grid grid-cols-5 gap-1.5 mb-6 text-center text-[11px] font-semibold">
        {[
          '1. Take Data',
          '2. Random Model',
          '3. Calc Error',
          '4. Minimize Error',
          '5. Enjoy!',
        ].map((label, idx) => (
          <div
            key={label}
            className={`py-1.5 px-2 rounded-lg border transition-colors ${
              idx <= activeWorkflowStep
                ? 'bg-indigo-50 border-indigo-200 text-indigo-800'
                : 'bg-slate-50 border-slate-200 text-slate-400'
            }`}
          >
            {label}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Left: Plot + Error Formula */}
        <div className="space-y-4">
          <div className="flex flex-col items-center bg-slate-50 p-4 rounded-xl border border-slate-200">
            <svg
              width={size}
              height={size}
              viewBox={`0 0 ${size} ${size}`}
              className="bg-white rounded-lg border border-slate-300 overflow-hidden"
            >
              {/* Decision Boundary */}
              <line
                x1={line.x1}
                y1={line.y1}
                x2={line.x2}
                y2={line.y2}
                stroke="#0f172a"
                strokeWidth="2.5"
              />

              {/* Data Points */}
              {evaluated.map((pt) => (
                <g key={pt.id}>
                  <circle
                    cx={toSvgX(pt.x1)}
                    cy={toSvgY(pt.x2)}
                    r={6.5}
                    className={
                      pt.y === 1
                        ? 'fill-sky-500 stroke-slate-900'
                        : 'fill-rose-500 stroke-slate-900'
                    }
                    strokeWidth="1.5"
                  />
                  <text
                    x={toSvgX(pt.x1) + 9}
                    y={toSvgY(pt.x2) + 4}
                    className="font-mono text-[10px] fill-slate-500 font-semibold"
                  >
                    {pt.yHat.toFixed(2)}
                  </text>
                </g>
              ))}
            </svg>

            <div className="w-full mt-3 flex justify-between items-center text-xs font-mono text-slate-600 px-1">
              <span>w₁={w1.toFixed(2)}, w₂={w2.toFixed(2)}, b={bias.toFixed(2)}</span>
              <span className="text-indigo-700 font-bold">Steps: {steps}</span>
            </div>
          </div>

          {/* Error Function Formula Box */}
          <div className="p-4 rounded-xl bg-slate-900 text-slate-100 space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
                Error Function E(W, b)
              </span>
              <span
                className={`font-mono text-lg font-extrabold ${
                  totalError < 0.25
                    ? 'text-emerald-400'
                    : totalError < 0.7
                    ? 'text-amber-400'
                    : 'text-rose-400'
                }`}
              >
                {totalError.toFixed(4)}
              </span>
            </div>
            <div className="font-mono text-xs text-slate-300 leading-relaxed">
              E(W, b) = −(1/m) Σ [ (1 − yᵢ) ln(1 − ŷᵢ) + yᵢ ln(ŷᵢ) ]
            </div>
            <div className="text-[11px] text-slate-400">
              where <span className="font-mono text-sky-400">ŷᵢ = σ(Wx⁽ⁱ⁾ + b)</span> and <span className="font-mono">ln</span> is the natural log (<span className="font-mono">np.log</span>).
            </div>
          </div>
        </div>

        {/* Right: Per-Point Error Table */}
        <div className="space-y-4">
          <div className="overflow-hidden border border-slate-200 rounded-xl">
            <table className="w-full text-xs text-left border-collapse font-mono">
              <thead>
                <tr className="bg-slate-100 text-slate-600 text-[11px] uppercase font-sans">
                  <th className="py-2.5 px-3">Pt</th>
                  <th className="py-2.5 px-3 text-center">y</th>
                  <th className="py-2.5 px-3 text-right">ŷ = σ(z)</th>
                  <th className="py-2.5 px-3 text-right">Error</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {evaluated.map((pt) => (
                  <tr key={pt.id}>
                    <td className="py-2 px-3 font-bold text-slate-700">
                      <span
                        className={`inline-block w-2.5 h-2.5 rounded-full mr-1.5 ${
                          pt.y === 1 ? 'bg-sky-500' : 'bg-rose-500'
                        }`}
                      />
                      #{pt.id}
                    </td>
                    <td className="py-2 px-3 text-center">{pt.y}</td>
                    <td className="py-2 px-3 text-right text-indigo-700 font-semibold">
                      {pt.yHat.toFixed(3)}
                    </td>
                    <td className="py-2 px-3 text-right font-semibold text-slate-800">
                      {pt.pointError.toFixed(3)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Notation Reminder from the Lesson */}
          <div className="p-3.5 rounded-xl bg-indigo-50 border border-indigo-100 text-xs text-indigo-950 leading-relaxed">
            <strong>Notation Note:</strong> In machine learning,{' '}
            <span className="font-mono font-semibold">log</span> conventionally means the{' '}
            <strong>natural logarithm</strong> (<span className="font-mono font-semibold">ln</span>, base <em>e</em>). For example,{' '}
            <span className="font-mono">−ln(0.6) ≈ 0.51</span>—which is what{' '}
            <span className="font-mono font-semibold">numpy.log</span> computes by default.
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogisticRegression;