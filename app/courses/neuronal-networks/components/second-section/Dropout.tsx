import React, { useState } from 'react';

type NetworkMode = 'train' | 'inference';

const N_INPUTS = 3;
const N_HIDDEN_1 = 4;
const N_HIDDEN_2 = 4;
const N_OUTPUT = 1;
const TOTAL_HIDDEN = N_HIDDEN_1 + N_HIDDEN_2;

export const Dropout: React.FC = () => {
  const [dropProb, setDropProb] = useState<number>(0.2); // Lesson default: 0.2 (20%)
  const [mode, setMode] = useState<NetworkMode>('train');
  const [epoch, setEpoch] = useState<number>(1);

  // Boolean mask for the 8 hidden nodes (true = dropped / turned off)
  const [droppedMask, setDroppedMask] = useState<boolean[]>([
    false,
    true,
    false,
    false,
    false,
    false,
    true,
    false,
  ]);

  // Cumulative drop counts per hidden node across epochs
  const [dropCounts, setDropCounts] = useState<number[]>([
    0, 1, 0, 0, 0, 0, 1, 0,
  ]);

  const sampleMask = (p: number): boolean[] =>
    Array.from({ length: TOTAL_HIDDEN }, () => Math.random() < p);

  const runEpochs = (count: number) => {
    let latestMask = droppedMask;
    const nextCounts = [...dropCounts];

    for (let e = 0; e < count; e++) {
      latestMask = sampleMask(dropProb);
      for (let i = 0; i < TOTAL_HIDDEN; i++) {
        if (latestMask[i]) nextCounts[i] += 1;
      }
    }

    setDroppedMask(latestMask);
    setDropCounts(nextCounts);
    setEpoch((prev) => prev + count);
    if (mode === 'inference') setMode('train');
  };

  const handleReset = () => {
    const freshMask = sampleMask(dropProb);
    setDroppedMask(freshMask);
    setDropCounts(freshMask.map((d) => (d ? 1 : 0)));
    setEpoch(1);
    setMode('train');
  };

  // In inference mode, all nodes are active
  const effectiveMask =
    mode === 'inference' ? new Array(TOTAL_HIDDEN).fill(false) : droppedMask;

  const activeHiddenCount = effectiveMask.filter((d) => !d).length;
  const droppedHiddenCount = TOTAL_HIDDEN - activeHiddenCount;

  // SVG Layout
  const svgW = 560;
  const svgH = 240;
  const xCols = [75, 215, 355, 485];

  const getLayerY = (count: number) =>
    Array.from({ length: count }, (_, i) =>
      count === 1 ? svgH / 2 : 36 + (i / (count - 1)) * (svgH - 72)
    );

  const inY = getLayerY(N_INPUTS);
  const h1Y = getLayerY(N_HIDDEN_1);
  const h2Y = getLayerY(N_HIDDEN_2);
  const outY = getLayerY(N_OUTPUT);

  const isH1Dropped = (idx: number) => effectiveMask[idx];
  const isH2Dropped = (idx: number) => effectiveMask[N_HIDDEN_1 + idx];

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Dropout</h2>
          <p className="text-sm text-slate-500 mt-1">
            Randomly turn off hidden nodes each epoch so no single part of the network dominates training.
          </p>
        </div>

        {/* Mode Toggle */}
        <div className="flex gap-1 bg-slate-100 p-1 rounded-lg self-start sm:self-auto">
          <button
            onClick={() => setMode('train')}
            className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer ${
              mode === 'train'
                ? 'bg-indigo-600 text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Training (Dropout On)
          </button>
          <button
            onClick={() => setMode('inference')}
            className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer ${
              mode === 'inference'
                ? 'bg-emerald-600 text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Testing (All Active)
          </button>
        </div>
      </div>

      {/* Interactive Network SVG */}
      <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="font-bold uppercase tracking-wider text-slate-500">
            {mode === 'train'
              ? `Epoch ${epoch} — ${droppedHiddenCount} of ${TOTAL_HIDDEN} hidden nodes dropped`
              : 'Inference Mode — Full network active'}
          </span>
          <span className="font-mono font-semibold text-indigo-700">
            p = {dropProb.toFixed(2)} ({Math.round(dropProb * 100)}% drop chance)
          </span>
        </div>

        <svg
          viewBox={`0 0 ${svgW} ${svgH}`}
          className="w-full max-w-2xl mx-auto h-auto"
          aria-label="Neural Network with Dropout"
        >
          {/* Input -> Hidden 1 Edges */}
          {inY.map((y1, i) =>
            h1Y.map((y2, j) => {
              const dropped = isH1Dropped(j);
              return (
                <line
                  key={`i-h1-${i}-${j}`}
                  x1={xCols[0]}
                  y1={y1}
                  x2={xCols[1]}
                  y2={y2}
                  stroke={dropped ? '#e2e8f0' : '#94a3b8'}
                  strokeWidth={dropped ? 1 : 1.5}
                  strokeDasharray={dropped ? '3 3' : undefined}
                  strokeOpacity={dropped ? 0.5 : 0.75}
                />
              );
            })
          )}

          {/* Hidden 1 -> Hidden 2 Edges */}
          {h1Y.map((y1, i) =>
            h2Y.map((y2, j) => {
              const dropped = isH1Dropped(i) || isH2Dropped(j);
              return (
                <line
                  key={`h1-h2-${i}-${j}`}
                  x1={xCols[1]}
                  y1={y1}
                  x2={xCols[2]}
                  y2={y2}
                  stroke={dropped ? '#e2e8f0' : '#6366f1'}
                  strokeWidth={dropped ? 1 : 1.5}
                  strokeDasharray={dropped ? '3 3' : undefined}
                  strokeOpacity={dropped ? 0.45 : 0.65}
                />
              );
            })
          )}

          {/* Hidden 2 -> Output Edges */}
          {h2Y.map((y1, i) =>
            outY.map((y2, k) => {
              const dropped = isH2Dropped(i);
              return (
                <line
                  key={`h2-o-${i}-${k}`}
                  x1={xCols[2]}
                  y1={y1}
                  x2={xCols[3]}
                  y2={y2}
                  stroke={dropped ? '#e2e8f0' : '#10b981'}
                  strokeWidth={dropped ? 1 : 1.8}
                  strokeDasharray={dropped ? '3 3' : undefined}
                  strokeOpacity={dropped ? 0.45 : 0.8}
                />
              );
            })
          )}

          {/* Input Nodes */}
          {inY.map((y, i) => (
            <g key={`in-${i}`}>
              <circle cx={xCols[0]} cy={y} r={16} className="fill-sky-500 stroke-white" strokeWidth={2} />
              <text x={xCols[0]} y={y + 4} textAnchor="middle" className="text-[10px] font-mono fill-white font-bold">
                x{i + 1}
              </text>
            </g>
          ))}

          {/* Hidden Layer 1 Nodes */}
          {h1Y.map((y, j) => {
            const dropped = isH1Dropped(j);
            return (
              <g key={`h1-${j}`}>
                <circle
                  cx={xCols[1]}
                  cy={y}
                  r={17}
                  className={
                    dropped
                      ? 'fill-slate-200 stroke-rose-400'
                      : 'fill-indigo-600 stroke-white'
                  }
                  strokeWidth={2}
                  strokeDasharray={dropped ? '3 2' : undefined}
                />
                <text
                  x={xCols[1]}
                  y={y + 4}
                  textAnchor="middle"
                  className={`text-[11px] font-mono font-bold ${
                    dropped ? 'fill-rose-500' : 'fill-white'
                  }`}
                >
                  {dropped ? '×' : `h${j + 1}`}
                </text>
              </g>
            );
          })}

          {/* Hidden Layer 2 Nodes */}
          {h2Y.map((y, j) => {
            const dropped = isH2Dropped(j);
            return (
              <g key={`h2-${j}`}>
                <circle
                  cx={xCols[2]}
                  cy={y}
                  r={17}
                  className={
                    dropped
                      ? 'fill-slate-200 stroke-rose-400'
                      : 'fill-indigo-600 stroke-white'
                  }
                  strokeWidth={2}
                  strokeDasharray={dropped ? '3 2' : undefined}
                />
                <text
                  x={xCols[2]}
                  y={y + 4}
                  textAnchor="middle"
                  className={`text-[11px] font-mono font-bold ${
                    dropped ? 'fill-rose-500' : 'fill-white'
                  }`}
                >
                  {dropped ? '×' : `h${N_HIDDEN_1 + j + 1}`}
                </text>
              </g>
            );
          })}

          {/* Output Node */}
          {outY.map((y, k) => (
            <g key={`out-${k}`}>
              <circle cx={xCols[3]} cy={y} r={18} className="fill-emerald-600 stroke-white" strokeWidth={2} />
              <text x={xCols[3]} y={y + 4} textAnchor="middle" className="text-[11px] font-mono fill-white font-bold">
                ŷ
              </text>
            </g>
          ))}

          {/* Layer Labels */}
          <text x={xCols[0]} y={svgH - 6} textAnchor="middle" className="text-[10px] font-bold fill-slate-500">
            Input
          </text>
          <text x={xCols[1]} y={svgH - 6} textAnchor="middle" className="text-[10px] font-bold fill-slate-500">
            Hidden 1
          </text>
          <text x={xCols[2]} y={svgH - 6} textAnchor="middle" className="text-[10px] font-bold fill-slate-500">
            Hidden 2
          </text>
          <text x={xCols[3]} y={svgH - 6} textAnchor="middle" className="text-[10px] font-bold fill-slate-500">
            Output
          </text>
        </svg>
      </div>

      {/* Controls & Per-Node Fairness Tracker */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        {/* Left: Dropout Probability & Epoch Stepping */}
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Dropout Controls
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="font-semibold text-slate-600">
                Dropout Probability (p)
              </span>
              <span className="font-mono font-bold text-indigo-700">
                {dropProb.toFixed(2)} ({Math.round(dropProb * 100)}%)
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={0.6}
              step={0.05}
              value={dropProb}
              onChange={(e) => setDropProb(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-400 mt-0.5">
              <span>0.0 (Off)</span>
              <span>0.2 (Lesson Example)</span>
              <span>0.6 (Heavy)</span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => runEpochs(1)}
              className="py-2 px-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-800 text-xs font-bold rounded-lg border border-indigo-200 transition-colors cursor-pointer"
            >
              +1 Epoch
            </button>
            <button
              onClick={() => runEpochs(20)}
              className="py-2 px-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
            >
              +20 Epochs
            </button>
            <button
              onClick={handleReset}
              className="py-2 px-2 bg-white hover:bg-slate-100 text-slate-700 text-xs font-semibold rounded-lg border border-slate-300 transition-colors cursor-pointer"
            >
              Reset
            </button>
          </div>

          <div className="p-3 rounded-lg bg-indigo-50 border border-indigo-100 text-xs text-indigo-950 leading-relaxed">
            <strong>Why it works:</strong> Turning off strong nodes forces weaker nodes to pick up the slack—just like training a weaker arm at the gym so both sides develop evenly.
          </div>
        </div>

        {/* Right: Cumulative Drop Rate per Node */}
        <div className="p-4 rounded-xl bg-slate-900 text-slate-100 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Drop Frequency Across {epoch} Epoch{epoch === 1 ? '' : 's'}
            </span>
            <span className="font-mono text-[11px] text-sky-400">
              Target ≈ {Math.round(dropProb * 100)}%
            </span>
          </div>

          <div className="space-y-2">
            {dropCounts.map((count, idx) => {
              const rate = Math.round((count / epoch) * 100);
              const isCurrentlyDropped = effectiveMask[idx];
              return (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between font-mono text-[11px]">
                    <span className="flex items-center gap-2">
                      <span className="font-bold text-slate-200">h{idx + 1}</span>
                      <span
                        className={`text-[10px] px-1.5 py-0.2 rounded ${
                          isCurrentlyDropped
                            ? 'bg-rose-500/20 text-rose-300'
                            : 'bg-emerald-500/20 text-emerald-300'
                        }`}
                      >
                        {isCurrentlyDropped ? 'OFF' : 'ON'}
                      </span>
                    </span>
                    <span className="text-slate-400">
                      dropped {count}/{epoch} ({rate}%)
                    </span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-rose-400 rounded-full transition-all"
                      style={{ width: `${rate}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dropout;