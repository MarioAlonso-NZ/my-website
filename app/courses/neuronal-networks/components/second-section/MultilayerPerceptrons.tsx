import React, { useState } from 'react';

type ArchKey = 'lesson321' | 'quiz432';

interface ArchConfig {
  label: string;
  inputs: number[];
  wInToHidden: number[][]; // shape: (n_inputs, n_hidden)
  wHiddenToOut: number[][]; // shape: (n_hidden, n_output)
}

const ARCH_PRESETS: Record<ArchKey, ArchConfig> = {
  lesson321: {
    label: 'Lesson Diagram (3×2×1)',
    inputs: [0.5, -0.14, 0.65],
    wInToHidden: [
      [0.4, -0.2],
      [-0.3, 0.7],
      [0.8, 0.5],
    ],
    wHiddenToOut: [[0.9], [-0.6]],
  },
  quiz432: {
    label: 'Quiz Network (4×3×2)',
    inputs: [0.49, -0.14, 0.65, 1.52],
    wInToHidden: [
      [0.2, -0.4, 0.5],
      [-0.3, 0.6, -0.1],
      [0.5, 0.2, 0.4],
      [-0.2, 0.3, 0.7],
    ],
    wHiddenToOut: [
      [0.6, -0.3],
      [-0.5, 0.8],
      [0.4, 0.2],
    ],
  },
};

const PYTHON_SOLUTION = `# Forward pass through a 4x3x2 network
hidden_layer_in = np.dot(X, weights_input_to_hidden)
hidden_layer_out = sigmoid(hidden_layer_in)

output_layer_in = np.dot(hidden_layer_out, weights_hidden_to_output)
output_layer_out = sigmoid(output_layer_in)`;

const sigmoid = (z: number): number => 1 / (1 + Math.exp(-z));

// Vector-matrix dot product: (n,) · (n, m) -> (m,)
const matVecMul = (vec: number[], mat: number[][]): number[] => {
  const nCols = mat[0].length;
  return Array.from({ length: nCols }, (_, col) =>
    vec.reduce((sum, val, row) => sum + val * mat[row][col], 0)
  );
};

export const MultilayerPerceptrons: React.FC = () => {
  const [arch, setArch] = useState<ArchKey>('lesson321');
  const [inputs, setInputs] = useState<number[]>(ARCH_PRESETS.lesson321.inputs);
  const [wInH, setWInH] = useState<number[][]>(ARCH_PRESETS.lesson321.wInToHidden);
  const [wHOut, setWHOut] = useState<number[][]>(ARCH_PRESETS.lesson321.wHiddenToOut);
  const [selectedHiddenIdx, setSelectedHiddenIdx] = useState<number>(0);
  const [swapOrder, setSwapOrder] = useState<boolean>(false);
  const [showCode, setShowCode] = useState<boolean>(false);

  const loadPreset = (key: ArchKey) => {
    const cfg = ARCH_PRESETS[key];
    setArch(key);
    setInputs([...cfg.inputs]);
    setWInH(cfg.wInToHidden.map((row) => [...row]));
    setWHOut(cfg.wHiddenToOut.map((row) => [...row]));
    setSelectedHiddenIdx(0);
    setSwapOrder(false);
  };

  const updateInput = (idx: number, val: number) => {
    setInputs((prev) => prev.map((v, i) => (i === idx ? val : v)));
  };

  // Forward pass calculations
  const nInputs = inputs.length;
  const nHidden = wInH[0].length;
  const nOutput = wHOut[0].length;

  const hiddenIn = matVecMul(inputs, wInH);
  const hiddenOut = hiddenIn.map(sigmoid);
  const outputIn = matVecMul(hiddenOut, wHOut);
  const outputOut = outputIn.map(sigmoid);

  // SVG Layout
  const svgW = 540;
  const svgH = 220;
  const xCols = [85, 270, 455];

  const getLayerY = (count: number) =>
    Array.from({ length: count }, (_, i) =>
      count === 1 ? svgH / 2 : 42 + (i / (count - 1)) * (svgH - 84)
    );

  const inY = getLayerY(nInputs);
  const hidY = getLayerY(nHidden);
  const outY = getLayerY(nOutput);

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Multilayer Perceptrons &amp; Weight Matrices
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Index weights as <span className="font-mono font-semibold text-slate-700">wᵢⱼ</span> (row = input, col = hidden) and compute forward passes with{' '}
            <span className="font-mono font-semibold text-slate-700">np.dot</span>.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <div className="flex gap-1 bg-slate-100 p-1 rounded-lg">
            {(Object.keys(ARCH_PRESETS) as ArchKey[]).map((key) => (
              <button
                key={key}
                onClick={() => loadPreset(key)}
                className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer ${
                  arch === key
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {ARCH_PRESETS[key].label}
              </button>
            ))}
          </div>

          <button
            onClick={() => setShowCode((prev) => !prev)}
            className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 transition-colors cursor-pointer"
          >
            {showCode ? 'Hide Python' : 'Quiz Solution'}
          </button>
        </div>
      </div>

      {/* Network SVG + Column Highlighter */}
      <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
          <span className="font-bold uppercase tracking-wider text-slate-500">
            Click a hidden node to highlight its weight column (wᵢⱼ)
          </span>
          <span className="font-mono font-semibold text-indigo-700">
            Shape: ({nInputs},) · ({nInputs}, {nHidden}) · ({nHidden}, {nOutput}) → ({nOutput},)
          </span>
        </div>

        <svg
          viewBox={`0 0 ${svgW} ${svgH}`}
          className="w-full max-w-2xl mx-auto h-auto"
          aria-label="Multilayer Perceptron Architecture"
        >
          {/* Input -> Hidden Edges */}
          {inY.map((y1, i) =>
            hidY.map((y2, j) => {
              const isSelected = j === selectedHiddenIdx;
              return (
                <line
                  key={`ih-${i}-${j}`}
                  x1={xCols[0]}
                  y1={y1}
                  x2={xCols[1]}
                  y2={y2}
                  stroke={isSelected ? '#4f46e5' : '#cbd5e1'}
                  strokeWidth={isSelected ? 2.5 : 1.2}
                  strokeOpacity={isSelected ? 0.9 : 0.65}
                />
              );
            })
          )}

          {/* Hidden -> Output Edges */}
          {hidY.map((y1, j) =>
            outY.map((y2, k) => (
              <line
                key={`ho-${j}-${k}`}
                x1={xCols[1]}
                y1={y1}
                x2={xCols[2]}
                y2={y2}
                stroke="#94a3b8"
                strokeWidth={1.5}
                strokeOpacity={0.7}
              />
            ))
          )}

          {/* Input Nodes */}
          {inY.map((y, i) => (
            <g key={`in-${i}`}>
              <circle cx={xCols[0]} cy={y} r={20} className="fill-sky-500 stroke-white" strokeWidth={2} />
              <text x={xCols[0]} y={y - 3} textAnchor="middle" className="text-[9px] fill-sky-100 font-bold">
                x{i + 1}
              </text>
              <text x={xCols[0]} y={y + 9} textAnchor="middle" className="text-[10px] font-mono fill-white font-bold">
                {inputs[i].toFixed(2)}
              </text>
            </g>
          ))}

          {/* Hidden Nodes (clickable) */}
          {hidY.map((y, j) => {
            const isSelected = j === selectedHiddenIdx;
            return (
              <g
                key={`hid-${j}`}
                onClick={() => setSelectedHiddenIdx(j)}
                className="cursor-pointer"
              >
                <circle
                  cx={xCols[1]}
                  cy={y}
                  r={22}
                  className={isSelected ? 'fill-indigo-600 stroke-amber-400' : 'fill-indigo-400 stroke-white'}
                  strokeWidth={isSelected ? 3 : 2}
                />
                <text x={xCols[1]} y={y - 3} textAnchor="middle" className="text-[9px] fill-indigo-100 font-bold">
                  h{j + 1}
                </text>
                <text x={xCols[1]} y={y + 9} textAnchor="middle" className="text-[10px] font-mono fill-white font-bold">
                  {hiddenOut[j].toFixed(2)}
                </text>
              </g>
            );
          })}

          {/* Output Nodes */}
          {outY.map((y, k) => (
            <g key={`out-${k}`}>
              <circle cx={xCols[2]} cy={y} r={22} className="fill-emerald-600 stroke-white" strokeWidth={2} />
              <text x={xCols[2]} y={y - 3} textAnchor="middle" className="text-[9px] fill-emerald-100 font-bold">
                ŷ{k + 1}
              </text>
              <text x={xCols[2]} y={y + 9} textAnchor="middle" className="text-[10px] font-mono fill-white font-bold">
                {outputOut[k].toFixed(3)}
              </text>
            </g>
          ))}

          {/* Layer Titles */}
          <text x={xCols[0]} y={svgH - 6} textAnchor="middle" className="text-[10px] font-bold fill-slate-500">
            Inputs ({nInputs})
          </text>
          <text x={xCols[1]} y={svgH - 6} textAnchor="middle" className="text-[10px] font-bold fill-slate-500">
            Hidden ({nHidden})
          </text>
          <text x={xCols[2]} y={svgH - 6} textAnchor="middle" className="text-[10px] font-bold fill-slate-500">
            Output ({nOutput})
          </text>
        </svg>
      </div>

      {/* Main Grid: Weight Matrix + Dimension Alignment & Inputs */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        {/* Left: Interactive Weight Matrix W^(1) & Dot Product */}
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Weights Matrix ({nInputs}×{nHidden})
              </span>
              <span className="font-mono text-[11px] font-bold text-indigo-700">
                Col {selectedHiddenIdx + 1} → h{selectedHiddenIdx + 1}
              </span>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs font-mono border-collapse text-center">
                <thead>
                  <tr className="text-[10px] text-slate-400 uppercase font-sans">
                    <th className="py-1.5 px-2 text-left">From \ To</th>
                    {Array.from({ length: nHidden }, (_, j) => (
                      <th
                        key={j}
                        onClick={() => setSelectedHiddenIdx(j)}
                        className={`py-1.5 px-2 cursor-pointer rounded-t ${
                          j === selectedHiddenIdx
                            ? 'bg-indigo-100 text-indigo-800 font-bold'
                            : 'hover:bg-slate-200/60'
                        }`}
                      >
                        h{j + 1}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {wInH.map((row, i) => (
                    <tr key={i}>
                      <td className="py-2 px-2 text-left font-bold text-sky-700">
                        x{i + 1} ({inputs[i].toFixed(2)})
                      </td>
                      {row.map((val, j) => (
                        <td
                          key={j}
                          className={`py-2 px-2 ${
                            j === selectedHiddenIdx
                              ? 'bg-indigo-50 font-bold text-indigo-900'
                              : 'text-slate-600'
                          }`}
                        >
                          <span className="text-[10px] text-slate-400 mr-1">
                            w{i + 1}{j + 1}:
                          </span>
                          {val.toFixed(1)}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Explicit Dot Product for selected hidden unit */}
            <div className="p-3 rounded-lg bg-slate-900 text-slate-100 font-mono text-[11px] space-y-1">
              <div className="text-slate-400">
                Dot product for h{selectedHiddenIdx + 1}:
              </div>
              <div className="text-sky-300 break-words">
                h{selectedHiddenIdx + 1}_in ={' '}
                {inputs
                  .map((v, i) => `(${v.toFixed(2)})(${wInH[i][selectedHiddenIdx].toFixed(1)})`)
                  .join(' + ')}{' '}
                = <span className="font-bold text-white">{hiddenIn[selectedHiddenIdx].toFixed(3)}</span>
              </div>
              <div className="text-emerald-400 font-bold">
                h{selectedHiddenIdx + 1}_out = σ({hiddenIn[selectedHiddenIdx].toFixed(3)}) ={' '}
                {hiddenOut[selectedHiddenIdx].toFixed(4)}
              </div>
            </div>
          </div>
        </div>

        {/* Right: Input Sliders + Dimension Alignment & Column Vector Box */}
        <div className="space-y-4">
          {/* Input Sliders */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Adjust Input Vector (X)
            </div>
            <div className="grid grid-cols-2 gap-3">
              {inputs.map((val, idx) => (
                <div key={idx}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-mono font-bold text-sky-700">x{idx + 1}</span>
                    <span className="font-mono font-bold">{val.toFixed(2)}</span>
                  </div>
                  <input
                    type="range"
                    min={-2}
                    max={2}
                    step={0.05}
                    value={val}
                    onChange={(e) => updateInput(idx, Number(e.target.value))}
                    className="w-full accent-sky-600"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Dimension Alignment Checker */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Matrix Dimension Check
              </span>
              <button
                onClick={() => setSwapOrder((prev) => !prev)}
                className="px-2.5 py-1 text-[11px] font-bold rounded-md bg-white border border-slate-300 hover:bg-slate-100 text-slate-700 cursor-pointer"
              >
                {swapOrder ? 'Restore Valid Order' : 'Swap Order (Trigger Error)'}
              </button>
            </div>

            {!swapOrder ? (
              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 font-mono text-xs text-emerald-900 space-y-1">
                <div className="font-bold">np.dot(X, weights_input_to_hidden)</div>
                <div>
                  ({nInputs},) · ({nInputs}, {nHidden}) →{' '}
                  <span className="font-bold">Valid! Output shape ({nHidden},)</span>
                </div>
              </div>
            ) : (
              <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 font-mono text-xs text-rose-900 space-y-1">
                <div className="font-bold">np.dot(weights_input_to_hidden, X)</div>
                <div>
                  ValueError: shapes ({nInputs}, {nHidden}) and ({nInputs},) not aligned: {nHidden} (dim 1) != {nInputs} (dim 0)
                </div>
              </div>
            )}

            <div className="text-[11px] text-slate-600 leading-relaxed">
              <strong>Column vector tip:</strong> For a 1D NumPy array <span className="font-mono">arr</span>,{' '}
              <span className="font-mono">arr.T</span> stays 1D—use{' '}
              <span className="font-mono font-semibold text-indigo-700">arr[:, None]</span> or{' '}
              <span className="font-mono font-semibold text-indigo-700">np.array(arr, ndmin=2).T</span> to get a true column vector.
            </div>
          </div>
        </div>
      </div>

      {/* Optional Python Quiz Solution */}
      {showCode && (
        <pre className="p-4 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs sm:text-sm overflow-x-auto leading-relaxed">
          <code>{PYTHON_SOLUTION}</code>
        </pre>
      )}
    </div>
  );
};

export default MultilayerPerceptrons;