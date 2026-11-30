import React, { useState } from 'react';

interface AdmissionRecord {
  id: number;
  gre: number; // standardized
  gpa: number; // standardized
  rank: 1 | 2 | 3 | 4;
  admit: 0 | 1;
}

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
    del_w_input_hidden = np.zeros(weights_input_hidden.shape)
    del_w_hidden_output = np.zeros(weights_hidden_output.shape)

    for x, y in zip(features.values, targets):
        # Forward pass
        hidden_input = np.dot(x, weights_input_hidden)
        hidden_output = sigmoid(hidden_input)
        output = sigmoid(np.dot(hidden_output, weights_hidden_output))

        # Backward pass
        error = y - output
        output_error_term = error * output * (1 - output)
        hidden_error = np.dot(output_error_term, weights_hidden_output)
        hidden_error_term = hidden_error * hidden_output * (1 - hidden_output)

        # Accumulate weight steps
        del_w_hidden_output += output_error_term * hidden_output
        del_w_input_hidden += hidden_error_term * x[:, None]

    # Update weights
    weights_input_hidden += learnrate * del_w_input_hidden / n_records
    weights_hidden_output += learnrate * del_w_hidden_output / n_records`;

const sigmoid = (z: number): number => 1 / (1 + Math.exp(-z));

const toFeatures = (r: AdmissionRecord): number[] => [
  r.gre,
  r.gpa,
  r.rank === 1 ? 1 : 0,
  r.rank === 2 ? 1 : 0,
  r.rank === 3 ? 1 : 0,
  r.rank === 4 ? 1 : 0,
];

const randNormal = (scale: number): number => {
  const u1 = Math.max(Math.random(), 1e-7);
  const u2 = Math.random();
  return Number(
    (Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2) * scale).toFixed(4)
  );
};

// Network dimensions: 6 inputs -> 2 hidden -> 1 output
const N_INPUTS = 6;
const N_HIDDEN = 2;

const INITIAL_W_IH: number[][] = [
  [0.25, -0.18],
  [0.32, 0.14],
  [0.19, -0.22],
  [-0.12, 0.28],
  [-0.24, -0.15],
  [-0.31, 0.11],
];

const INITIAL_W_HO: number[] = [0.42, -0.35];

const forwardRecord = (x: number[], wIH: number[][], wHO: number[]) => {
  const hiddenOut = Array.from({ length: N_HIDDEN }, (_, j) => {
    const z = x.reduce((sum, xi, i) => sum + xi * wIH[i][j], 0);
    return sigmoid(z);
  });
  const outZ = hiddenOut.reduce((sum, hj, j) => sum + hj * wHO[j], 0);
  const output = sigmoid(outZ);
  return { hiddenOut, output };
};

const computeMSE = (wIH: number[][], wHO: number[]): number => {
  const totalSq = RECORDS.reduce((sum, r) => {
    const { output } = forwardRecord(toFeatures(r), wIH, wHO);
    const diff = output - r.admit;
    return sum + diff * diff;
  }, 0);
  return totalSq / RECORDS.length;
};

export const ImplementingBackpropagation: React.FC = () => {
  const [wIH, setWIH] = useState<number[][]>(INITIAL_W_IH);
  const [wHO, setWHO] = useState<number[]>(INITIAL_W_HO);
  const [learnrate, setLearnrate] = useState<number>(0.5);
  const [epoch, setEpoch] = useState<number>(0);
  const [lossHistory, setLossHistory] = useState<number[]>([
    computeMSE(INITIAL_W_IH, INITIAL_W_HO),
  ]);
  const [showCode, setShowCode] = useState<boolean>(false);

  const currentMSE = computeMSE(wIH, wHO);
  const correctCount = RECORDS.filter((r) => {
    const { output } = forwardRecord(toFeatures(r), wIH, wHO);
    return (output >= 0.5 ? 1 : 0) === r.admit;
  }).length;
  const accuracy = Math.round((correctCount / RECORDS.length) * 100);

  // Run N epochs of full-batch backpropagation
  const runEpochs = (count: number) => {
    const nextWIH = wIH.map((row) => [...row]);
    const nextWHO = [...wHO];
    const newLosses = [...lossHistory];
    const m = RECORDS.length;

    for (let e = 0; e < count; e++) {
      // 1. Set weight steps to zero
      const delWIH = Array.from({ length: N_INPUTS }, () =>
        new Array(N_HIDDEN).fill(0)
      );
      const delWHO = new Array(N_HIDDEN).fill(0);

      // 2. For each record in training data
      for (const r of RECORDS) {
        const x = toFeatures(r);
        const { hiddenOut, output } = forwardRecord(x, nextWIH, nextWHO);

        // Output error term: δ_o = (y - ŷ) * f'(z)
        const error = r.admit - output;
        const deltaO = error * output * (1 - output);

        // Hidden error terms: δ_j^h = δ_o * W_j * f'(z_j)
        const deltaH = hiddenOut.map(
          (hj, j) => deltaO * nextWHO[j] * hj * (1 - hj)
        );

        // Accumulate weight steps
        for (let j = 0; j < N_HIDDEN; j++) {
          delWHO[j] += deltaO * hiddenOut[j];
          for (let i = 0; i < N_INPUTS; i++) {
            delWIH[i][j] += deltaH[j] * x[i];
          }
        }
      }

      // 3. Update weights: W += η * ΔW / m
      for (let j = 0; j < N_HIDDEN; j++) {
        nextWHO[j] += (learnrate * delWHO[j]) / m;
        for (let i = 0; i < N_INPUTS; i++) {
          nextWIH[i][j] += (learnrate * delWIH[i][j]) / m;
        }
      }

      if (count <= 20 || (e + 1) % 5 === 0 || e === count - 1) {
        newLosses.push(computeMSE(nextWIH, nextWHO));
      }
    }

    setWIH(nextWIH);
    setWHO(nextWHO);
    setEpoch((prev) => prev + count);
    setLossHistory(newLosses.slice(-80));
  };

  const handleReinit = () => {
    const scale = 1 / Math.sqrt(N_INPUTS);
    const freshIH = Array.from({ length: N_INPUTS }, () =>
      Array.from({ length: N_HIDDEN }, () => randNormal(scale))
    );
    const freshHO = Array.from({ length: N_HIDDEN }, () => randNormal(scale));
    setWIH(freshIH);
    setWHO(freshHO);
    setEpoch(0);
    setLossHistory([computeMSE(freshIH, freshHO)]);
  };

  // SVG Loss Curve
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
          : padL + (idx / (lossHistory.length - 1)) * (svgW - padL - padR);
      const y = svgH - padB - (val / maxLoss) * (svgH - padT - padB);
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Implementing Backpropagation
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Train a <span className="font-mono font-semibold text-slate-700">6 → 2 → 1</span> network on admissions data by accumulating{' '}
            <span className="font-mono font-semibold text-slate-700">Δwᵢⱼ</span> and{' '}
            <span className="font-mono font-semibold text-slate-700">ΔWⱼ</span> over each epoch.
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
            Re-init Weights
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Left: Loss Curve + Controls */}
        <div className="md:col-span-7 bg-slate-50 rounded-xl border border-slate-200 p-4 space-y-4">
          <div className="flex justify-between items-center text-xs">
            <span className="font-bold uppercase tracking-wider text-slate-500">
              Training MSE Loss
            </span>
            <span className="font-mono font-bold text-indigo-700">
              Epoch {epoch} • MSE = {currentMSE.toFixed(4)}
            </span>
          </div>

          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            className="w-full h-auto bg-white rounded-lg border border-slate-200"
            aria-label="Backpropagation MSE Loss Curve"
          >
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

          <div className="space-y-3">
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

        {/* Right: Metrics, Algorithm Checklist & Weights */}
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
                Hidden → Out (Wⱼ)
              </div>
              <div className="font-mono text-xs font-bold text-slate-800 mt-1.5 space-y-0.5">
                <div>W₁: {wHO[0].toFixed(3)}</div>
                <div>W₂: {wHO[1].toFixed(3)}</div>
              </div>
            </div>
          </div>

          {/* Input -> Hidden Weight Matrix */}
          <div className="p-4 rounded-xl bg-slate-900 text-slate-100 space-y-2">
            <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider text-slate-400">
              <span>Input → Hidden Weights (wᵢⱼ)</span>
              <span className="font-mono">h₁ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; h₂</span>
            </div>
            <div className="space-y-1 font-mono text-xs">
              {FEATURE_NAMES.map((name, i) => (
                <div key={name} className="flex items-center justify-between">
                  <span className="text-slate-400">{name}</span>
                  <div className="flex gap-4">
                    <span className={wIH[i][0] >= 0 ? 'text-sky-400' : 'text-rose-400'}>
                      {wIH[i][0] >= 0 ? '+' : ''}
                      {wIH[i][0].toFixed(3)}
                    </span>
                    <span className={wIH[i][1] >= 0 ? 'text-sky-400' : 'text-rose-400'}>
                      {wIH[i][1] >= 0 ? '+' : ''}
                      {wIH[i][1].toFixed(3)}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Compact Algorithm Formula Summary */}
          <div className="p-3.5 rounded-xl bg-indigo-50 border border-indigo-100 font-mono text-[11px] text-indigo-950 space-y-1">
            <div className="font-sans text-[10px] font-bold uppercase tracking-wider text-indigo-700 mb-1">
              Backprop Update Loop
            </div>
            <div>1. δₒ = (y − ŷ) · f&apos;(z)</div>
            <div>2. δⱼʰ = δₒ · Wⱼ · f&apos;(zⱼ)</div>
            <div>3. ΔWⱼ += δₒ · aⱼ &nbsp;|&nbsp; Δwᵢⱼ += δⱼʰ · aᵢ</div>
            <div>4. W += η · ΔW / m</div>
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

export default ImplementingBackpropagation;