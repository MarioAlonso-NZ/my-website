import React, { useState } from 'react';

interface MatrixOption {
  id: string;
  label: string;
  wRows: string;
  wCols: string;
  xRows: string;
  xCols: string;
  bRows: string;
  bCols: string;
}

const QUIZ_OPTIONS: MatrixOption[] = [
  { id: 'opt1', label: 'W: (n×1), x: (1×n), b: (1×1)', wRows: 'n', wCols: '1', xRows: '1', xCols: 'n', bRows: '1', bCols: '1' },
  { id: 'opt2', label: 'W: (1×n), x: (1×n), b: (n×1)', wRows: '1', wCols: 'n', xRows: '1', xCols: 'n', bRows: 'n', bCols: '1' },
  { id: 'opt3', label: 'W: (1×n), x: (n×1), b: (1×1)', wRows: '1', wCols: 'n', xRows: 'n', xCols: '1', bRows: '1', bCols: '1' },
  { id: 'opt4', label: 'W: (1×n), x: (n×1), b: (1×n)', wRows: '1', wCols: 'n', xRows: 'n', xCols: '1', bRows: '1', bCols: 'n' },
];

export const MatrixDimensions: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('opt3');
  const [n, setN] = useState<number>(3);

  const selected = QUIZ_OPTIONS.find((o) => o.id === selectedId) || QUIZ_OPTIONS[2];

  // Rule 1: Inner dimensions of W and x must match
  const canMultiply = selected.wCols === selected.xRows;
  const wxRows = selected.wRows;
  const wxCols = selected.xCols;

  // Rule 2: Resulting Wx shape must match b shape to add them
  const canAddBias = canMultiply && wxRows === selected.bRows && wxCols === selected.bCols;
  const isScalarOutput = canAddBias && wxRows === '1' && wxCols === '1';

  const formatDim = (val: string) => (val === 'n' ? `${n}` : val);

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Higher Dimensions: Matrix Shapes (Wx + b)
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Verify matrix multiplication and bias addition rules for <span className="font-mono font-semibold">n</span> features.
          </p>
        </div>

        <div className="flex items-center gap-3 bg-slate-50 px-3 py-2 rounded-lg border border-slate-200">
          <label htmlFor="n-slider" className="text-xs font-semibold uppercase text-slate-600">
            Features (n = {n})
          </label>
          <input
            id="n-slider"
            type="range"
            min={2}
            max={6}
            value={n}
            onChange={(e) => setN(Number(e.target.value))}
            className="w-24 accent-indigo-600"
          />
        </div>
      </div>

      {/* Option Selector */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
        {QUIZ_OPTIONS.map((opt) => (
          <button
            key={opt.id}
            onClick={() => setSelectedId(opt.id)}
            className={`p-3 rounded-lg border text-left font-mono text-sm transition-all cursor-pointer ${
              selectedId === opt.id
                ? 'border-indigo-600 bg-indigo-50 text-indigo-900 font-semibold ring-2 ring-indigo-200'
                : 'border-slate-200 hover:bg-slate-50 text-slate-700'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Visual Breakdown */}
      <div className="bg-slate-50 p-5 rounded-xl border border-slate-200 space-y-4">
        <div className="flex flex-wrap items-center justify-center gap-3 font-mono text-sm">
          <div className="px-4 py-2 bg-white rounded-lg border border-slate-300 shadow-xs text-center">
            <div className="text-xs text-slate-400">W</div>
            <div className="font-bold text-indigo-700">
              ({formatDim(selected.wRows)} × {formatDim(selected.wCols)})
            </div>
          </div>

          <span className="font-bold text-slate-400">×</span>

          <div className="px-4 py-2 bg-white rounded-lg border border-slate-300 shadow-xs text-center">
            <div className="text-xs text-slate-400">x</div>
            <div className="font-bold text-indigo-700">
              ({formatDim(selected.xRows)} × {formatDim(selected.xCols)})
            </div>
          </div>

          <span className="font-bold text-slate-400">+</span>

          <div className="px-4 py-2 bg-white rounded-lg border border-slate-300 shadow-xs text-center">
            <div className="text-xs text-slate-400">b</div>
            <div className="font-bold text-indigo-700">
              ({formatDim(selected.bRows)} × {formatDim(selected.bCols)})
            </div>
          </div>
        </div>

        {/* Validation Checklist */}
        <div className="space-y-2 pt-2 border-t border-slate-200 text-sm">
          <div className="flex items-center justify-between">
            <span>1. Multiplication (W · x) inner dimensions match:</span>
            <span className={canMultiply ? 'text-emerald-700 font-semibold' : 'text-rose-600 font-semibold'}>
              {canMultiply
                ? `Valid → Output (${formatDim(wxRows)} × ${formatDim(wxCols)})`
                : `Invalid (${formatDim(selected.wCols)} ≠ ${formatDim(selected.xRows)})`}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span>2. Addition (+ b) shapes match:</span>
            <span className={canAddBias ? 'text-emerald-700 font-semibold' : 'text-rose-600 font-semibold'}>
              {canAddBias
                ? `Valid → Output (${formatDim(wxRows)} × ${formatDim(wxCols)})`
                : 'Invalid (Shapes do not match)'}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span>3. Produces a single scalar score (1 × 1):</span>
            <span className={isScalarOutput ? 'text-emerald-700 font-semibold' : 'text-amber-600 font-semibold'}>
              {isScalarOutput ? 'Yes (Correct!)' : 'No'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MatrixDimensions;