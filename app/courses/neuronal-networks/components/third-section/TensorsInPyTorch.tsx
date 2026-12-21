import React, { useState } from 'react';

type TabKey = 'single' | 'multilayer' | 'numpy';

const sigmoid = (x: number): number => 1 / (1 + Math.exp(-x));

// Representative seed-7-style values for Tab 1 (1x5)
const INIT_FEATURES_5 = [-0.1468, 0.7861, 0.9468, -1.1143, 1.6908];
const INIT_WEIGHTS_5 = [-0.8948, -0.3556, 1.2324, 0.1382, -1.6822];
const INIT_BIAS_1 = 0.3177;

// Representative values for Tab 2 (3 -> 2 -> 1) calibrated to match tensor([[0.3171]])
const INIT_FEATURES_3 = [-0.1468, 0.7861, 0.9468];
const W1_3X2 = [
  [-1.1143, 1.6908],
  [-0.8948, -0.3556],
  [1.2324, 0.1382],
];
const B1_1X2 = [-1.6822, 0.3177];
const W2_2X1 = [0.1328, -0.1373];
const B2_1X1 = -0.7131;

// Initial 2x3 matrix for Tab 3 (NumPy <-> Torch shared memory)
const INIT_SHARED_MATRIX = [
  [0.34, 0.6, 0.65],
  [0.87, 0.6, 0.28],
];

export const TensorsInPyTorch: React.FC = () => {
  const [tab, setTab] = useState<TabKey>('single');

  // Tab 1 state
  const [useMatMul, setUseMatMul] = useState<boolean>(true);
  const [reshaped, setReshaped] = useState<boolean>(true);

  // Tab 2 state
  const [f3, setF3] = useState<number[]>(INIT_FEATURES_3);

  // Tab 3 state
  const [sharedMem, setSharedMem] = useState<number[][]>(INIT_SHARED_MATRIX);
  const [lastOp, setLastOp] = useState<string>('b = torch.from_numpy(a)');

  // --- Tab 1 Calculations ---
  const dot5 = INIT_FEATURES_5.reduce(
    (sum, val, i) => sum + val * INIT_WEIGHTS_5[i],
    0
  );
  const singleY = sigmoid(dot5 + INIT_BIAS_1);
  const hasShapeError = useMatMul && !reshaped;

  // --- Tab 2 Calculations (3 -> 2 -> 1) ---
  const hIn = [0, 1].map(
    (col) =>
      f3.reduce((sum, val, row) => sum + val * W1_3X2[row][col], 0) +
      B1_1X2[col]
  );
  const hOut = hIn.map(sigmoid);
  const outIn =
    hOut.reduce((sum, val, i) => sum + val * W2_2X1[i], 0) + B2_1X1;
  const multiY = sigmoid(outIn);

  // --- Tab 3 In-place Operations ---
  const applyInPlaceMul = () => {
    setSharedMem((prev) =>
      prev.map((row) => row.map((v) => Number((v * 2).toFixed(2))))
    );
    setLastOp('b.mul_(2)  # in-place multiply');
  };

  const applyInPlaceAdd = () => {
    setSharedMem((prev) =>
      prev.map((row) => row.map((v) => Number((v + 1).toFixed(2))))
    );
    setLastOp('b.add_(1)  # in-place add');
  };

  const resetShared = () => {
    setSharedMem(INIT_SHARED_MATRIX);
    setLastOp('b = torch.from_numpy(a)');
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header & Section Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Part 1: Tensors in PyTorch
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Explore tensor shapes, <span className="font-mono font-semibold text-slate-700">torch.mm()</span> with{' '}
            <span className="font-mono font-semibold text-slate-700">.view()</span>, multi-layer stacking, and NumPy shared memory.
          </p>
        </div>

        <div className="flex gap-1 bg-slate-100 p-1 rounded-lg self-start sm:self-auto">
          {(
            [
              { id: 'single', label: '1. Shapes & .view()' },
              { id: 'multilayer', label: '2. Stack Them Up' },
              { id: 'numpy', label: '3. NumPy ↔ Torch' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer ${
                tab === t.id
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: SINGLE LAYER & .view() */}
      {tab === 'single' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="flex gap-2">
              <button
                onClick={() => setUseMatMul(false)}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg border cursor-pointer ${
                  !useMatMul
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-white text-slate-700 border-slate-300'
                }`}
              >
                Element-wise (torch.sum)
              </button>
              <button
                onClick={() => setUseMatMul(true)}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg border cursor-pointer ${
                  useMatMul
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-white text-slate-700 border-slate-300'
                }`}
              >
                Matrix Mul (torch.mm)
              </button>
            </div>

            {useMatMul && (
              <button
                onClick={() => setReshaped((prev) => !prev)}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg border cursor-pointer ${
                  reshaped
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-rose-600 text-white border-rose-600'
                }`}
              >
                {reshaped
                  ? 'weights.view(5, 1) Applied ✓'
                  : 'Remove .view(5, 1) (Trigger Error)'}
              </button>
            )}
          </div>

          {/* Shape Alignment Visual */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
            <div className="md:col-span-5 p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="flex justify-between text-xs font-mono">
                <span className="font-bold text-sky-700">features</span>
                <span className="text-slate-500">shape: (1, 5)</span>
              </div>
              <div className="grid grid-cols-5 gap-1 font-mono text-[11px] text-center">
                {INIT_FEATURES_5.map((v, i) => (
                  <div
                    key={i}
                    className="py-1.5 rounded bg-sky-100 text-sky-900 font-bold"
                  >
                    {v.toFixed(2)}
                  </div>
                ))}
              </div>
            </div>

            <div className="md:col-span-2 text-center font-mono text-sm font-bold text-slate-500">
              {useMatMul ? 'torch.mm' : '* & sum'}
            </div>

            <div className="md:col-span-5 p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="flex justify-between text-xs font-mono">
                <span className="font-bold text-indigo-700">
                  {useMatMul && reshaped ? 'weights.view(5, 1)' : 'weights'}
                </span>
                <span className="text-slate-500">
                  shape: {useMatMul && reshaped ? '(5, 1)' : '(1, 5)'}
                </span>
              </div>
              <div
                className={
                  useMatMul && reshaped
                    ? 'flex flex-col gap-1 max-w-[90px] mx-auto font-mono text-[11px] text-center'
                    : 'grid grid-cols-5 gap-1 font-mono text-[11px] text-center'
                }
              >
                {INIT_WEIGHTS_5.map((v, i) => (
                  <div
                    key={i}
                    className="py-1 px-2 rounded bg-indigo-100 text-indigo-900 font-bold"
                  >
                    {v.toFixed(2)}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Code & Output Console */}
          <div className="p-4 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs space-y-2">
            <div className="text-slate-400">
              {!useMatMul
                ? 'y = activation(torch.sum(features * weights) + bias)'
                : reshaped
                ? 'y = activation(torch.mm(features, weights.view(5, 1)) + bias)'
                : 'y = activation(torch.mm(features, weights) + bias)'}
            </div>
            {hasShapeError ? (
              <div className="p-3 rounded-lg bg-rose-500/20 border border-rose-500/40 text-rose-300">
                RuntimeError: size mismatch, m1: [1 x 5], m2: [1 x 5] — columns of m1 (5) must match rows of m2 (1). Use <span className="font-bold text-white">weights.view(5, 1)</span>!
              </div>
            ) : (
              <div className="p-3 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 font-bold">
                Output: tensor([[{singleY.toFixed(4)}]])
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: STACK THEM UP (3 -> 2 -> 1) */}
      {tab === 'multilayer' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
          {/* Left: Editable Input Features */}
          <div className="md:col-span-5 p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Input Tensor (1, 3)
              </span>
              <button
                onClick={() => setF3(INIT_FEATURES_3)}
                className="text-[11px] font-bold text-indigo-600 hover:underline cursor-pointer"
              >
                Reset Seed 7
              </button>
            </div>

            {f3.map((val, idx) => (
              <div key={idx}>
                <div className="flex justify-between text-xs mb-1 font-mono">
                  <span className="font-bold text-sky-700">x{idx + 1}</span>
                  <span className="font-bold">{val.toFixed(2)}</span>
                </div>
                <input
                  type="range"
                  min={-2}
                  max={2}
                  step={0.05}
                  value={val}
                  onChange={(e) =>
                    setF3((prev) =>
                      prev.map((v, i) => (i === idx ? Number(e.target.value) : v))
                    )
                  }
                  className="w-full accent-sky-600"
                />
              </div>
            ))}
          </div>

          {/* Right: Forward Pass Shape Pipeline */}
          <div className="md:col-span-7 space-y-4">
            <div className="p-4 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs space-y-3">
              <div className="text-[10px] font-sans font-bold uppercase tracking-wider text-slate-400">
                Multi-Layer Forward Pass
              </div>

              <div className="space-y-1">
                <div className="text-slate-400">
                  # Hidden Layer: (1, 3) · (3, 2) + (1, 2) → (1, 2)
                </div>
                <div className="text-sky-300">
                  h = activation(torch.mm(features, W1) + B1)
                </div>
                <div className="text-slate-200">
                  → tensor([[{hOut[0].toFixed(4)}, {hOut[1].toFixed(4)}]])
                </div>
              </div>

              <div className="space-y-1 pt-2 border-t border-slate-800">
                <div className="text-slate-400">
                  # Output Layer: (1, 2) · (2, 1) + (1, 1) → (1, 1)
                </div>
                <div className="text-indigo-300">
                  output = activation(torch.mm(h, W2) + B2)
                </div>
                <div className="text-emerald-400 text-sm font-extrabold">
                  → tensor([[{multiY.toFixed(4)}]])
                </div>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-indigo-50 border border-indigo-200 text-xs text-indigo-950 leading-relaxed">
              <strong>Hyperparameter Note:</strong> The number of hidden units (<span className="font-mono font-bold">n_hidden = 2</span>) is a <strong>hyperparameter</strong>—separate from the learned weights (<span className="font-mono">W1, W2</span>) and biases (<span className="font-mono">B1, B2</span>).
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: NUMPY <-> TORCH SHARED MEMORY */}
      {tab === 'numpy' && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="font-mono text-xs text-slate-700 font-semibold">
              Last op: <span className="text-indigo-700">{lastOp}</span>
            </div>
            <div className="flex gap-2">
              <button
                onClick={applyInPlaceMul}
                className="px-3 py-1.5 text-xs font-bold rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer"
              >
                b.mul_(2)
              </button>
              <button
                onClick={applyInPlaceAdd}
                className="px-3 py-1.5 text-xs font-bold rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200 cursor-pointer"
              >
                b.add_(1)
              </button>
              <button
                onClick={resetShared}
                className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 cursor-pointer"
              >
                Reset
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* NumPy Array a */}
            <div className="p-4 rounded-xl bg-slate-900 text-slate-100 space-y-2.5">
              <div className="flex justify-between text-xs font-mono">
                <span className="font-bold text-amber-400">NumPy array: a</span>
                <span className="text-slate-400">np.ndarray (2, 3)</span>
              </div>
              <div className="grid grid-cols-3 gap-1.5 font-mono text-xs text-center">
                {sharedMem.flat().map((v, i) => (
                  <div
                    key={i}
                    className="py-2 rounded bg-slate-800 border border-amber-500/30 text-amber-200 font-bold"
                  >
                    {v.toFixed(2)}
                  </div>
                ))}
              </div>
            </div>

            {/* PyTorch Tensor b */}
            <div className="p-4 rounded-xl bg-slate-900 text-slate-100 space-y-2.5">
              <div className="flex justify-between text-xs font-mono">
                <span className="font-bold text-sky-400">Torch tensor: b</span>
                <span className="text-slate-400">torch.DoubleTensor (2×3)</span>
              </div>
              <div className="grid grid-cols-3 gap-1.5 font-mono text-xs text-center">
                {sharedMem.flat().map((v, i) => (
                  <div
                    key={i}
                    className="py-2 rounded bg-slate-800 border border-sky-500/30 text-sky-200 font-bold"
                  >
                    {v.toFixed(2)}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs sm:text-sm text-amber-950 leading-relaxed">
            <strong>Shared Memory Warning:</strong> Because <span className="font-mono font-bold">b = torch.from_numpy(a)</span> shares the same underlying memory buffer, any <strong>in-place</strong> method (ending with an underscore like <span className="font-mono font-bold">mul_()</span> or <span className="font-mono font-bold">add_()</span>) mutates <strong>both</strong> the Torch tensor and the NumPy array.
          </div>
        </div>
      )}
    </div>
  );
};

export default TensorsInPyTorch;