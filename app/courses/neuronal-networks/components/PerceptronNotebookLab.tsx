import React, { useState } from 'react';

type TabKey = 'test' | 'train' | 'code';

interface TraceRow {
  index: number;
  x: [number, number];
  y: number;
  yHat: number;
  diff: number;
  action: 'No change' | 'Add α·x' | 'Subtract α·x';
  wAfter: [number, number];
  bAfter: number;
}

interface DataPoint {
  x1: number;
  x2: number;
  y: 0 | 1;
}

interface BoundaryLine {
  slope: number;
  intercept: number;
}

const stepFunction = (t: number): 0 | 1 => (t >= 0 ? 1 : 0);

const prediction = (x: [number, number], w: [number, number], b: number): 0 | 1 =>
  stepFunction(x[0] * w[0] + x[1] * w[1] + b);

// Exact test data from Cell 2
const X_TEST: [number, number][] = [
  [1, 1],
  [1, -1],
  [-1, 1],
  [-1, -1],
];
const Y_TEST = [1, 1, 0, 0];

// Sample 2D dataset in [0, 1] x [0, 1] (mirrors data.csv in Cell 3)
const SAMPLE_DATA: DataPoint[] = [
  // Red (y = 0)
  { x1: 0.78, x2: 0.85, y: 0 },
  { x1: 0.65, x2: 0.78, y: 0 },
  { x1: 0.88, x2: 0.62, y: 0 },
  { x1: 0.55, x2: 0.9, y: 0 },
  { x1: 0.72, x2: 0.58, y: 0 },
  { x1: 0.92, x2: 0.75, y: 0 },
  { x1: 0.6, x2: 0.68, y: 0 },
  { x1: 0.82, x2: 0.45, y: 0 },
  { x1: 0.48, x2: 0.82, y: 0 },
  { x1: 0.7, x2: 0.92, y: 0 },
  // Blue (y = 1)
  { x1: 0.15, x2: 0.22, y: 1 },
  { x1: 0.28, x2: 0.18, y: 1 },
  { x1: 0.12, x2: 0.45, y: 1 },
  { x1: 0.35, x2: 0.32, y: 1 },
  { x1: 0.22, x2: 0.55, y: 1 },
  { x1: 0.42, x2: 0.15, y: 1 },
  { x1: 0.18, x2: 0.35, y: 1 },
  { x1: 0.52, x2: 0.2, y: 1 },
  { x1: 0.3, x2: 0.48, y: 1 },
  { x1: 0.08, x2: 0.12, y: 1 },
];

const PYTHON_SOURCE = `def step_function(t):
    if t >= 0:
        return 1
    return 0

def prediction(X, W, b):
    return step_function((np.matmul(X, W) + b)[0])

def perceptron_step(X, y, W, b, learn_rate=0.01):
    for i in range(len(X)):
        y_hat = prediction(X[i], W, b)
        if y[i] - y_hat == 1:
            W[0] += X[i][0] * learn_rate
            W[1] += X[i][1] * learn_rate
            b += learn_rate
        elif y[i] - y_hat == -1:
            W[0] -= X[i][0] * learn_rate
            W[1] -= X[i][1] * learn_rate
            b -= learn_rate
    return W, b`;

const runTrainAlgorithm = (
  learnRate: number,
  numEpochs: number,
  initialW: [number, number],
  initialB: number
): BoundaryLine[] => {
  const w: [number, number] = [...initialW];
  let b = initialB;
  const lines: BoundaryLine[] = [];

  for (let epoch = 0; epoch < numEpochs; epoch++) {
    for (const pt of SAMPLE_DATA) {
      const yHat = prediction([pt.x1, pt.x2], w, b);
      if (pt.y - yHat === 1) {
        w[0] += pt.x1 * learnRate;
        w[1] += pt.x2 * learnRate;
        b += learnRate;
      } else if (pt.y - yHat === -1) {
        w[0] -= pt.x1 * learnRate;
        w[1] -= pt.x2 * learnRate;
        b -= learnRate;
      }
    }
    if (Math.abs(w[1]) > 1e-6) {
      lines.push({ slope: -w[0] / w[1], intercept: -b / w[1] });
    }
  }
  return lines;
};

export const PerceptronNotebookLab: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabKey>('test');

  // Cell 3 hyperparameters
  const [learnRate, setLearnRate] = useState<number>(0.01);
  const [numEpochs, setNumEpochs] = useState<number>(25);
  const [initW, setInitW] = useState<[number, number]>([0.37, 0.95]);
  const [initB, setInitB] = useState<number>(1.65);

  // Run Cell 2 unit test trace
  const testTrace: TraceRow[] = [];
  let curW: [number, number] = [0.5, 0.5];
  let curB = 0.5;
  const testLr = 0.01;

  for (let i = 0; i < X_TEST.length; i++) {
    const x = X_TEST[i];
    const y = Y_TEST[i];
    const yHat = prediction(x, curW, curB);
    const diff = y - yHat;
    let action: TraceRow['action'] = 'No change';

    if (diff === 1) {
      curW = [
        Number((curW[0] + x[0] * testLr).toFixed(4)),
        Number((curW[1] + x[1] * testLr).toFixed(4)),
      ];
      curB = Number((curB + testLr).toFixed(4));
      action = 'Add α·x';
    } else if (diff === -1) {
      curW = [
        Number((curW[0] - x[0] * testLr).toFixed(4)),
        Number((curW[1] - x[1] * testLr).toFixed(4)),
      ];
      curB = Number((curB - testLr).toFixed(4));
      action = 'Subtract α·x';
    }

    testTrace.push({
      index: i,
      x,
      y,
      yHat,
      diff,
      action,
      wAfter: [...curW],
      bAfter: curB,
    });
  }

  const testPassed =
    curW[0] === 0.51 && curW[1] === 0.49 && curB === 0.49;

  // Run Cell 3 training
  const boundaryLines = runTrainAlgorithm(learnRate, numEpochs, initW, initB);
  const finalLine = boundaryLines[boundaryLines.length - 1];

  const randomizeInit = () => {
    setInitW([
      Number(Math.random().toFixed(2)),
      Number((Math.random() * 0.8 + 0.2).toFixed(2)),
    ]);
    setInitB(Number((Math.random() + 0.92).toFixed(2)));
  };

  // SVG Coordinate Plane for Cell 3 (-0.05 to 1.05, matching plt.xlim / plt.ylim)
  const size = 360;
  const minVal = -0.05;
  const maxVal = 1.05;

  const toSvgX = (val: number) => ((val - minVal) / (maxVal - minVal)) * size;
  const toSvgY = (val: number) =>
    size - ((val - minVal) / (maxVal - minVal)) * size;

  const lineToSvg = (line: BoundaryLine) => {
    const yStart = line.slope * minVal + line.intercept;
    const yEnd = line.slope * maxVal + line.intercept;
    return {
      x1: toSvgX(minVal),
      y1: toSvgY(yStart),
      x2: toSvgX(maxVal),
      y2: toSvgY(yEnd),
    };
  };

  const finalSvg = finalLine ? lineToSvg(finalLine) : null;

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800">
      {/* Header & Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Perceptron Algorithm Notebook
          </h2>
          <p className="text-sm text-slate-500 mt-1 font-mono">
            perceptron_algorithm.ipynb
          </p>
        </div>

        <div className="flex gap-1.5 bg-slate-100 p-1 rounded-lg">
          {(
            [
              { id: 'test', label: 'Cell 2: Unit Test' },
              { id: 'train', label: 'Cell 3: Training Plot' },
              { id: 'code', label: 'Python Code' },
            ] as { id: TabKey; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: Cell 2 Unit Test Trace */}
      {activeTab === 'test' && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
              <div className="text-slate-400 font-sans font-bold uppercase mb-1">
                Initial W_test
              </div>
              <div className="font-bold text-slate-800">[[0.50], [0.50]]</div>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
              <div className="text-slate-400 font-sans font-bold uppercase mb-1">
                Initial b_test
              </div>
              <div className="font-bold text-slate-800">0.50</div>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
              <div className="text-slate-400 font-sans font-bold uppercase mb-1">
                learn_rate (α)
              </div>
              <div className="font-bold text-slate-800">0.01</div>
            </div>
          </div>

          <div className="overflow-x-auto border border-slate-200 rounded-xl">
            <table className="w-full text-xs sm:text-sm text-left border-collapse font-mono">
              <thead>
                <tr className="bg-slate-100 text-slate-600 text-[11px] uppercase font-sans">
                  <th className="py-2.5 px-3">i</th>
                  <th className="py-2.5 px-3">X[i]</th>
                  <th className="py-2.5 px-3 text-center">y</th>
                  <th className="py-2.5 px-3 text-center">ŷ</th>
                  <th className="py-2.5 px-3">Update</th>
                  <th className="py-2.5 px-3">W After</th>
                  <th className="py-2.5 px-3">b After</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {testTrace.map((row) => (
                  <tr key={row.index}>
                    <td className="py-2.5 px-3 text-slate-400">{row.index}</td>
                    <td className="py-2.5 px-3 font-bold">
                      [{row.x[0]}, {row.x[1]}]
                    </td>
                    <td className="py-2.5 px-3 text-center">{row.y}</td>
                    <td className="py-2.5 px-3 text-center">{row.yHat}</td>
                    <td className="py-2.5 px-3 font-sans">
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-bold ${
                          row.diff === 0
                            ? 'bg-slate-100 text-slate-500'
                            : 'bg-amber-100 text-amber-800'
                        }`}
                      >
                        {row.action}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-indigo-700 font-semibold">
                      [{row.wAfter[0].toFixed(2)}, {row.wAfter[1].toFixed(2)}]
                    </td>
                    <td className="py-2.5 px-3 text-indigo-700 font-semibold">
                      {row.bAfter.toFixed(2)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div
            className={`p-4 rounded-xl font-mono text-xs sm:text-sm border ${
              testPassed
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                : 'bg-rose-50 border-rose-200 text-rose-900'
            }`}
          >
            {testPassed
              ? 'Nice work coding the perceptron algorithm!'
              : 'Output did not match solution_W and solution_b.'}
          </div>
        </div>
      )}

      {/* TAB 2: Cell 3 Training Plot */}
      {activeTab === 'train' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div className="flex flex-col items-center bg-slate-50 p-4 rounded-xl border border-slate-200">
            <svg
              width={size}
              height={size}
              viewBox={`0 0 ${size} ${size}`}
              className="bg-white rounded-lg border border-slate-300 overflow-hidden"
            >
              {/* Shaded Solution Regions (fill_between) */}
              {finalSvg && (
                <>
                  {/* Blue region below line */}
                  <polygon
                    points={`${finalSvg.x1},${finalSvg.y1} ${finalSvg.x2},${finalSvg.y2} ${size},${size} 0,${size}`}
                    fill="rgba(64, 128, 255, 0.22)"
                  />
                  {/* Red region above line */}
                  <polygon
                    points={`${finalSvg.x1},${finalSvg.y1} ${finalSvg.x2},${finalSvg.y2} ${size},0 0,0`}
                    fill="rgba(255, 76, 76, 0.22)"
                  />
                </>
              )}

              {/* Dashed Gray Boundary History */}
              {boundaryLines.slice(0, -1).map((line, idx) => {
                const coords = lineToSvg(line);
                return (
                  <line
                    key={idx}
                    x1={coords.x1}
                    y1={coords.y1}
                    x2={coords.x2}
                    y2={coords.y2}
                    stroke="#94a3b8"
                    strokeOpacity={0.55}
                    strokeWidth="1.25"
                    strokeDasharray="4 4"
                  />
                );
              })}

              {/* Solid Black Final Boundary */}
              {finalSvg && (
                <line
                  x1={finalSvg.x1}
                  y1={finalSvg.y1}
                  x2={finalSvg.x2}
                  y2={finalSvg.y2}
                  stroke="#0f172a"
                  strokeWidth="2.5"
                />
              )}

              {/* Scatter Points */}
              {SAMPLE_DATA.map((pt, idx) => (
                <circle
                  key={idx}
                  cx={toSvgX(pt.x1)}
                  cy={toSvgY(pt.x2)}
                  r={5.5}
                  fill={pt.y === 1 ? 'rgb(64, 128, 255)' : 'rgb(255, 76, 76)'}
                  stroke="#0f172a"
                  strokeWidth="1.2"
                />
              ))}
            </svg>
          </div>

          {/* Cell 3 Controls */}
          <div className="space-y-4">
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <label htmlFor="nb-lr" className="font-semibold text-slate-700">
                    learn_rate
                  </label>
                  <span className="font-mono font-bold">{learnRate}</span>
                </div>
                <input
                  id="nb-lr"
                  type="range"
                  min={0.005}
                  max={0.1}
                  step={0.005}
                  value={learnRate}
                  onChange={(e) => setLearnRate(Number(e.target.value))}
                  className="w-full accent-indigo-600"
                />
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1">
                  <label htmlFor="nb-epochs" className="font-semibold text-slate-700">
                    num_epochs
                  </label>
                  <span className="font-mono font-bold">{numEpochs}</span>
                </div>
                <input
                  id="nb-epochs"
                  type="range"
                  min={1}
                  max={50}
                  step={1}
                  value={numEpochs}
                  onChange={(e) => setNumEpochs(Number(e.target.value))}
                  className="w-full accent-indigo-600"
                />
              </div>

              <button
                onClick={randomizeInit}
                className="w-full py-2 px-4 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
              >
                Randomize Initial W & b
              </button>
            </div>

            {finalLine && (
              <div className="p-4 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs space-y-1">
                <div className="text-[10px] uppercase font-sans font-bold text-slate-400">
                  Final Boundary (Epoch {numEpochs})
                </div>
                <div>
                  slope (m) ={' '}
                  <span className="text-sky-400">
                    {finalLine.slope.toFixed(3)}
                  </span>
                </div>
                <div>
                  intercept (b) ={' '}
                  <span className="text-emerald-400">
                    {finalLine.intercept.toFixed(3)}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 3: Python Source */}
      {activeTab === 'code' && (
        <pre className="p-4 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs sm:text-sm overflow-x-auto leading-relaxed">
          <code>{PYTHON_SOURCE}</code>
        </pre>
      )}
    </div>
  );
};

export default PerceptronNotebookLab;