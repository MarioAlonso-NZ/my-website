import React, { useState } from 'react';

type FnKey = 'rand' | 'ones' | 'arange' | 'tril' | 'cat' | 'view';

const TENSOR_A = [
  [1, 2],
  [3, 4],
];

const TENSOR_B = [
  [5, 6],
  [7, 8],
];

const generateRandMatrix = (rows: number, cols: number): number[][] =>
  Array.from({ length: rows }, () =>
    Array.from({ length: cols }, () => Number(Math.random().toFixed(2)))
  );

const FN_TABS: { id: FnKey; label: string; short: string }[] = [
  { id: 'rand', label: 'torch.rand', short: 'Random' },
  { id: 'ones', label: 'torch.ones', short: 'Ones' },
  { id: 'arange', label: 'torch.arange', short: 'Sequence' },
  { id: 'tril', label: 'torch.tril', short: 'Triangular' },
  { id: 'cat', label: 'torch.cat', short: 'Concat' },
  { id: 'view', label: 'tensor.view', short: 'Reshape' },
];

export const PyTorchRefresh: React.FC = () => {
  const [activeFn, setActiveFn] = useState<FnKey>('tril');

  // torch.rand & torch.ones state
  const [is2D, setIs2D] = useState<boolean>(true);
  const [randData, setRandData] = useState<number[][]>(() =>
    generateRandMatrix(5, 5)
  );

  // torch.arange state
  const [arangeN, setArangeN] = useState<number>(10);

  // torch.tril state
  const [trilBase, setTrilBase] = useState<'ones' | 'rand'>('rand');

  // torch.cat state
  const [catDim, setCatDim] = useState<0 | 1>(0);

  // tensor.view state
  const [viewShape, setViewShape] = useState<'12' | '3x4' | '4x3' | '2x6'>('3x4');

  // Derived data for torch.cat
  const catResult =
    catDim === 0
      ? [...TENSOR_A, ...TENSOR_B] // 4x2
      : TENSOR_A.map((row, rIdx) => [...row, ...TENSOR_B[rIdx]]); // 2x4

  // Derived data for tensor.view(12)
  const flat12 = Array.from({ length: 12 }, (_, i) => i);
  const viewCols =
    viewShape === '12' ? 12 : viewShape === '3x4' ? 4 : viewShape === '4x3' ? 3 : 6;

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header */}
      <div>
        <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
          Lesson 2 • Building Transformer Neural Networks with PyTorch
        </span>
        <h2 className="text-2xl font-bold text-slate-900 mt-0.5">
          PyTorch Refresh: Essential Tensor Functions
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Interactive playground for the six core PyTorch tensor operations used to build a Transformer from scratch.
        </p>
      </div>

      {/* Function Selector Tabs */}
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
        {FN_TABS.map((tab) => {
          const isSelected = activeFn === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveFn(tab.id)}
              className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                isSelected
                  ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-indigo-300'
              }`}
            >
              <div className="font-mono text-xs font-bold">{tab.label}</div>
              <div
                className={`text-[10px] mt-0.5 ${
                  isSelected ? 'text-indigo-100' : 'text-slate-500'
                }`}
              >
                {tab.short}
              </div>
            </button>
          );
        })}
      </div>

      {/* Interactive Playground Panel */}
      <div className="p-5 rounded-xl bg-slate-900 text-slate-100 space-y-4">
        {/* 1. torch.rand & 2. torch.ones */}
        {(activeFn === 'rand' || activeFn === 'ones') && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800">
              <div className="font-mono text-xs text-sky-300">
                {activeFn === 'rand'
                  ? is2D
                    ? 'torch.rand(5, 5)'
                    : 'torch.rand(5)'
                  : is2D
                  ? 'torch.ones(5, 5)'
                  : 'torch.ones(5)'}
              </div>

              <div className="flex items-center gap-2">
                <div className="flex gap-1 bg-slate-800 p-1 rounded-lg">
                  <button
                    onClick={() => setIs2D(false)}
                    className={`px-2.5 py-1 text-[11px] font-bold rounded-md cursor-pointer ${
                      !is2D ? 'bg-indigo-600 text-white' : 'text-slate-400'
                    }`}
                  >
                    1D (5,)
                  </button>
                  <button
                    onClick={() => setIs2D(true)}
                    className={`px-2.5 py-1 text-[11px] font-bold rounded-md cursor-pointer ${
                      is2D ? 'bg-indigo-600 text-white' : 'text-slate-400'
                    }`}
                  >
                    2D (5, 5)
                  </button>
                </div>

                {activeFn === 'rand' && (
                  <button
                    onClick={() => setRandData(generateRandMatrix(5, 5))}
                    className="px-3 py-1.5 text-xs font-bold rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer"
                  >
                    Regenerate
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-1.5 font-mono text-xs">
              {(is2D ? randData : [randData[0]]).map((row, rIdx) => (
                <div key={rIdx} className="grid grid-cols-5 gap-1.5">
                  {row.map((val, cIdx) => (
                    <div
                      key={cIdx}
                      className="py-2 rounded-lg bg-slate-800 border border-slate-700 text-center font-bold text-sky-200"
                    >
                      {activeFn === 'ones' ? '1.00' : val.toFixed(2)}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </>
        )}

        {/* 3. torch.arange */}
        {activeFn === 'arange' && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800">
              <div className="font-mono text-xs text-sky-300">
                torch.arange(0, {arangeN})
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-slate-400 font-mono">
                  end = {arangeN}
                </span>
                <input
                  type="range"
                  min={4}
                  max={12}
                  step={1}
                  value={arangeN}
                  onChange={(e) => setArangeN(Number(e.target.value))}
                  className="w-32 accent-indigo-500"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2 font-mono text-xs">
              {Array.from({ length: arangeN }, (_, i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded-lg bg-indigo-500/20 border border-indigo-400/50 flex items-center justify-center font-bold text-indigo-200"
                >
                  {i}
                </div>
              ))}
            </div>
            <div className="text-[11px] font-mono text-slate-400">
              Shape: torch.Size([{arangeN}]) — generates integers from 0 up to {arangeN - 1}.
            </div>
          </>
        )}

        {/* 4. torch.tril */}
        {activeFn === 'tril' && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800">
              <div className="font-mono text-xs text-sky-300">
                torch.tril(torch.{trilBase}(5, 5))
              </div>
              <div className="flex gap-1 bg-slate-800 p-1 rounded-lg">
                <button
                  onClick={() => setTrilBase('rand')}
                  className={`px-2.5 py-1 text-[11px] font-bold rounded-md cursor-pointer ${
                    trilBase === 'rand' ? 'bg-indigo-600 text-white' : 'text-slate-400'
                  }`}
                >
                  torch.rand(5, 5)
                </button>
                <button
                  onClick={() => setTrilBase('ones')}
                  className={`px-2.5 py-1 text-[11px] font-bold rounded-md cursor-pointer ${
                    trilBase === 'ones' ? 'bg-indigo-600 text-white' : 'text-slate-400'
                  }`}
                >
                  torch.ones(5, 5)
                </button>
              </div>
            </div>

            <div className="space-y-1.5 font-mono text-xs">
              {randData.map((row, rIdx) => (
                <div key={rIdx} className="grid grid-cols-5 gap-1.5">
                  {row.map((val, cIdx) => {
                    const isMasked = cIdx > rIdx;
                    return (
                      <div
                        key={cIdx}
                        className={`py-2 rounded-lg border text-center font-bold transition-colors ${
                          isMasked
                            ? 'bg-slate-950 border-slate-800 text-slate-600'
                            : 'bg-emerald-500/20 border-emerald-400/50 text-emerald-200'
                        }`}
                      >
                        {isMasked
                          ? '0.00'
                          : trilBase === 'ones'
                          ? '1.00'
                          : val.toFixed(2)}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
            <div className="text-[11px] text-slate-400">
              Sets all elements <strong>above the main diagonal</strong> to <span className="font-mono text-slate-200">0</span>—essential for <strong>causal masking</strong> in Transformer attention.
            </div>
          </>
        )}

        {/* 5. torch.cat */}
        {activeFn === 'cat' && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800">
              <div className="font-mono text-xs text-sky-300">
                torch.cat((tensor_a, tensor_b), dim={catDim})
              </div>
              <div className="flex gap-1 bg-slate-800 p-1 rounded-lg">
                <button
                  onClick={() => setCatDim(0)}
                  className={`px-2.5 py-1 text-[11px] font-bold rounded-md cursor-pointer ${
                    catDim === 0 ? 'bg-indigo-600 text-white' : 'text-slate-400'
                  }`}
                >
                  dim=0 (Rows)
                </button>
                <button
                  onClick={() => setCatDim(1)}
                  className={`px-2.5 py-1 text-[11px] font-bold rounded-md cursor-pointer ${
                    catDim === 1 ? 'bg-indigo-600 text-white' : 'text-slate-400'
                  }`}
                >
                  dim=1 (Columns)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center font-mono text-xs">
              {/* Inputs A & B */}
              <div className="md:col-span-5 grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <div className="text-[10px] text-sky-400 font-bold">
                    tensor_a (2×2)
                  </div>
                  {TENSOR_A.map((row, r) => (
                    <div key={r} className="grid grid-cols-2 gap-1">
                      {row.map((v, c) => (
                        <div
                          key={c}
                          className="py-1.5 rounded bg-sky-500/20 border border-sky-400/40 text-center font-bold text-sky-200"
                        >
                          {v}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>

                <div className="space-y-1.5">
                  <div className="text-[10px] text-amber-400 font-bold">
                    tensor_b (2×2)
                  </div>
                  {TENSOR_B.map((row, r) => (
                    <div key={r} className="grid grid-cols-2 gap-1">
                      {row.map((v, c) => (
                        <div
                          key={c}
                          className="py-1.5 rounded bg-amber-500/20 border border-amber-400/40 text-center font-bold text-amber-200"
                        >
                          {v}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>

              <div className="md:col-span-1 text-center text-slate-500 font-bold">
                →
              </div>

              {/* Concatenated Output */}
              <div className="md:col-span-6 space-y-1.5">
                <div className="text-[10px] text-emerald-400 font-bold">
                  Output Shape: ({catResult.length}×{catResult[0].length})
                </div>
                {catResult.map((row, rIdx) => (
                  <div
                    key={rIdx}
                    className={`grid gap-1 ${
                      catDim === 0 ? 'grid-cols-2 max-w-[160px]' : 'grid-cols-4'
                    }`}
                  >
                    {row.map((val, cIdx) => {
                      const fromA = val <= 4;
                      return (
                        <div
                          key={cIdx}
                          className={`py-1.5 rounded border text-center font-bold ${
                            fromA
                              ? 'bg-sky-500/20 border-sky-400/40 text-sky-200'
                              : 'bg-amber-500/20 border-amber-400/40 text-amber-200'
                          }`}
                        >
                          {val}
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* 6. tensor.view */}
        {activeFn === 'view' && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800">
              <div className="font-mono text-xs text-sky-300">
                x = torch.arange(12) → x.view(
                {viewShape === '12' ? '12' : viewShape.replace('x', ', ')})
              </div>
              <div className="flex gap-1 bg-slate-800 p-1 rounded-lg">
                {(['12', '3x4', '4x3', '2x6'] as const).map((shape) => (
                  <button
                    key={shape}
                    onClick={() => setViewShape(shape)}
                    className={`px-2.5 py-1 text-[11px] font-bold rounded-md cursor-pointer ${
                      viewShape === shape
                        ? 'bg-indigo-600 text-white'
                        : 'text-slate-400'
                    }`}
                  >
                    ({shape.replace('x', ', ')})
                  </button>
                ))}
              </div>
            </div>

            <div
              className="grid gap-1.5 font-mono text-xs"
              style={{
                gridTemplateColumns: `repeat(${viewCols}, minmax(0, 1fr))`,
              }}
            >
              {flat12.map((num) => (
                <div
                  key={num}
                  className="py-2 rounded-lg bg-violet-500/20 border border-violet-400/50 text-center font-bold text-violet-200"
                >
                  {num}
                </div>
              ))}
            </div>

            <div className="text-[11px] text-slate-400">
              All <strong>12 elements</strong> stay in the exact same order—<span className="font-mono text-slate-200">.view()</span> simply changes the tensor&apos;s dimensions (and can revert back to <span className="font-mono text-slate-200">.view(12)</span>).
            </div>
          </>
        )}
      </div>

      {/* Quick Cheat Sheet Footer */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
          <div className="font-mono font-bold text-indigo-700">
            rand / ones / arange
          </div>
          <p className="text-slate-600 mt-1 leading-relaxed">
            Initialize random weights, unit tensors, and index sequences for positional encodings.
          </p>
        </div>
        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
          <div className="font-mono font-bold text-indigo-700">torch.tril</div>
          <p className="text-slate-600 mt-1 leading-relaxed">
            Zeros out the upper triangle so a Transformer decoder cannot peek at future tokens.
          </p>
        </div>
        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
          <div className="font-mono font-bold text-indigo-700">
            torch.cat / .view
          </div>
          <p className="text-slate-600 mt-1 leading-relaxed">
            Combine multi-head attention outputs along dimensions and reshape tensors between layers.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PyTorchRefresh;