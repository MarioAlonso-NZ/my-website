import React, { useState } from 'react';

interface QuizPreset {
  id: string;
  label: string;
  w1: number;
  w2: number;
  b: number;
}

const QUIZ_PRESETS: QuizPreset[] = [
  { id: 'opt1', label: 'w₁: 2, w₂: 6, b: -2', w1: 2, w2: 6, b: -2 },
  { id: 'opt2', label: 'w₁: 3, w₂: 5, b: -2.2', w1: 3, w2: 5, b: -2.2 },
  { id: 'opt3', label: 'w₁: 5, w₂: 4, b: -3', w1: 5, w2: 4, b: -3 },
];

const sigmoid = (z: number): number => 1 / (1 + Math.exp(-z));

export const NeuralNetworkArchitecture: React.FC = () => {
  // Part 1: Combining Two Perceptrons
  const [p1, setP1] = useState<number>(0.4);
  const [p2, setP2] = useState<number>(0.6);
  const [w1, setW1] = useState<number>(3);
  const [w2, setW2] = useState<number>(5);
  const [b, setB] = useState<number>(-2.2);

  // Part 2: Architecture Explorer
  const [inputNodes, setInputNodes] = useState<number>(3);
  const [hiddenLayers, setHiddenLayers] = useState<number>(1);
  const [hiddenNodes, setHiddenNodes] = useState<number>(4);
  const [outputNodes, setOutputNodes] = useState<number>(3);

  // Part 3: Multi-Class Alphabet Quiz
  const [alphabetGuess, setAlphabetGuess] = useState<string>('');
  const [alphabetChecked, setAlphabetChecked] = useState<boolean>(false);

  const z = w1 * p1 + w2 * p2 + b;
  const finalProb = sigmoid(z);
  const isCloseTo88 = Math.abs(finalProb - 0.88) < 0.01;

  const loadVideoExample = () => {
    setP1(0.7);
    setP2(0.8);
    setW1(1);
    setW2(1);
    setB(0);
  };

  const applyQuizOption = (opt: QuizPreset) => {
    setP1(0.4);
    setP2(0.6);
    setW1(opt.w1);
    setW2(opt.w2);
    setB(opt.b);
  };

  // Build layer node counts for the SVG diagram
  const layers: { label: string; count: number; color: string }[] = [
    { label: 'Input', count: inputNodes, color: '#0ea5e9' },
    ...Array.from({ length: hiddenLayers }, (_, idx) => ({
      label: hiddenLayers === 1 ? 'Hidden' : `Hidden ${idx + 1}`,
      count: hiddenNodes,
      color: '#6366f1',
    })),
    { label: 'Output', count: outputNodes, color: '#10b981' },
  ];

  // SVG Layout helpers
  const svgW = 460;
  const svgH = 220;
  const padX = 48;
  const padY = 28;
  const layerStepX =
    layers.length > 1 ? (svgW - 2 * padX) / (layers.length - 1) : 0;

  const getNodePositions = (layerIdx: number, count: number) => {
    const x = padX + layerIdx * layerStepX;
    const usableH = svgH - 2 * padY - 16;
    return Array.from({ length: count }, (_, i) => {
      const y =
        count === 1
          ? padY + usableH / 2
          : padY + (i / (count - 1)) * usableH;
      return { x, y };
    });
  };

  const allLayerPositions = layers.map((layer, idx) =>
    getNodePositions(idx, layer.count)
  );

  const isAlphabetCorrect = Number(alphabetGuess.trim()) === 26;

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Neural Network Architecture
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Combine linear perceptrons into non-linear models, then stack layers and output nodes for deep &amp; multi-class networks.
          </p>
        </div>
        <button
          onClick={loadVideoExample}
          className="px-3.5 py-2 text-xs font-semibold rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 transition-colors cursor-pointer self-start sm:self-auto"
        >
          Load Video Example (0.7 + 0.8)
        </button>
      </div>

      {/* SECTION 1: Combining Two Perceptrons */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        {/* Left: Controls & Quiz Presets */}
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
            1. Combine Two Linear Models
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-semibold text-slate-600">Model 1 (p₁)</span>
                <span className="font-mono font-bold text-sky-700">{p1.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={p1}
                onChange={(e) => setP1(Number(e.target.value))}
                className="w-full accent-sky-600"
              />
            </div>

            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="font-semibold text-slate-600">Model 2 (p₂)</span>
                <span className="font-mono font-bold text-sky-700">{p2.toFixed(2)}</span>
              </div>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={p2}
                onChange={(e) => setP2(Number(e.target.value))}
                className="w-full accent-sky-600"
              />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3 pt-2 border-t border-slate-200">
            <div>
              <label htmlFor="nn-w1" className="block text-[11px] font-semibold text-slate-600 mb-1">
                w₁ = {w1}
              </label>
              <input
                id="nn-w1"
                type="range"
                min={-5}
                max={8}
                step={0.5}
                value={w1}
                onChange={(e) => setW1(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </div>
            <div>
              <label htmlFor="nn-w2" className="block text-[11px] font-semibold text-slate-600 mb-1">
                w₂ = {w2}
              </label>
              <input
                id="nn-w2"
                type="range"
                min={-5}
                max={8}
                step={0.5}
                value={w2}
                onChange={(e) => setW2(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </div>
            <div>
              <label htmlFor="nn-b" className="block text-[11px] font-semibold text-slate-600 mb-1">
                b = {b}
              </label>
              <input
                id="nn-b"
                type="range"
                min={-5}
                max={5}
                step={0.2}
                value={b}
                onChange={(e) => setB(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </div>
          </div>

          {/* Quiz Presets (p1 = 0.4, p2 = 0.6 -> target ≈ 0.88) */}
          <div className="pt-2 border-t border-slate-200 space-y-2">
            <div className="text-[11px] font-bold uppercase text-slate-500">
              Test Quiz Options (p₁=0.4, p₂=0.6 → target 0.88)
            </div>
            <div className="flex flex-wrap gap-1.5">
              {QUIZ_PRESETS.map((opt) => {
                const isSelected =
                  p1 === 0.4 &&
                  p2 === 0.6 &&
                  w1 === opt.w1 &&
                  w2 === opt.w2 &&
                  b === opt.b;
                return (
                  <button
                    key={opt.id}
                    onClick={() => applyQuizOption(opt)}
                    className={`px-2.5 py-1.5 rounded-md font-mono text-xs font-bold border transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-indigo-600 text-white border-indigo-600'
                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Calculation Result */}
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs space-y-2.5">
            <div className="text-[10px] font-sans font-bold uppercase tracking-wider text-slate-400">
              Final Perceptron Calculation
            </div>
            <div>
              z = w₁(p₁) + w₂(p₂) + b
            </div>
            <div className="text-sky-400">
              z = {w1}({p1.toFixed(2)}) + {w2}({p2.toFixed(2)}) {b >= 0 ? '+' : '−'}{' '}
              {Math.abs(b).toFixed(1)} = <span className="font-bold text-sm">{z.toFixed(3)}</span>
            </div>
            <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
              <span className="text-slate-400">σ(z) = 1 / (1 + e⁻ᶻ)</span>
              <span
                className={`text-lg font-extrabold ${
                  isCloseTo88 ? 'text-emerald-400' : 'text-indigo-400'
                }`}
              >
                {finalProb.toFixed(4)}
              </span>
            </div>
          </div>

          <div
            className={`p-3.5 rounded-xl border text-xs leading-relaxed ${
              isCloseTo88
                ? 'bg-emerald-50 border-emerald-200 text-emerald-900 font-medium'
                : 'bg-indigo-50 border-indigo-100 text-indigo-950'
            }`}
          >
            {isCloseTo88 ? (
              <span>
                <strong>Match!</strong> With <span className="font-mono font-bold">w₁=3, w₂=5, b=-2.2</span>,{' '}
                <span className="font-mono">z = 2.0</span> and{' '}
                <span className="font-mono font-bold">σ(2.0) ≈ 0.8808</span>, which is closest to 0.88.
              </span>
            ) : (
              <span>
                <strong>How it works:</strong> Each hidden perceptron acts as a linear boundary. Weighting their probabilities and applying <span className="font-mono">σ(z)</span> produces a non-linear decision boundary.
              </span>
            )}
          </div>
        </div>
      </div>

      {/* SECTION 2: Interactive Multi-Layer Architecture Builder */}
      <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              2. Multi-Layer &amp; Deep Network Explorer
            </h3>
            <p className="text-xs text-slate-500">
              {inputNodes}D input space •{' '}
              {hiddenLayers > 1 ? 'Deep Neural Network' : 'Single Hidden Layer'} •{' '}
              {outputNodes === 1 ? 'Binary Classification' : `${outputNodes}-Class Classification`}
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-indigo-100 text-indigo-800 self-start sm:self-auto">
            {hiddenLayers + 2} Total Layers
          </span>
        </div>

        {/* SVG Network Diagram */}
        <div className="flex justify-center bg-white rounded-xl border border-slate-200 p-3 overflow-x-auto">
          <svg
            width={svgW}
            height={svgH}
            viewBox={`0 0 ${svgW} ${svgH}`}
            className="max-w-full h-auto"
            aria-label="Neural Network Layer Diagram"
          >
            {/* Connections */}
            {allLayerPositions.slice(0, -1).map((fromLayer, lIdx) => {
              const toLayer = allLayerPositions[lIdx + 1];
              return fromLayer.map((fromPt, i) =>
                toLayer.map((toPt, j) => (
                  <line
                    key={`${lIdx}-${i}-${j}`}
                    x1={fromPt.x}
                    y1={fromPt.y}
                    x2={toPt.x}
                    y2={toPt.y}
                    stroke="#cbd5e1"
                    strokeWidth="1.2"
                  />
                ))
              );
            })}

            {/* Nodes & Layer Labels */}
            {allLayerPositions.map((positions, lIdx) => (
              <g key={lIdx}>
                {positions.map((pt, nIdx) => (
                  <circle
                    key={nIdx}
                    cx={pt.x}
                    cy={pt.y}
                    r={10}
                    fill={layers[lIdx].color}
                    stroke="#ffffff"
                    strokeWidth="2"
                  />
                ))}
                <text
                  x={positions[0]?.x || 0}
                  y={svgH - 6}
                  textAnchor="middle"
                  className="text-[11px] font-bold fill-slate-500"
                >
                  {layers[lIdx].label} ({layers[lIdx].count})
                </text>
              </g>
            ))}
          </svg>
        </div>

        {/* Architecture Sliders */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="font-semibold text-slate-600">Input Nodes</span>
              <span className="font-mono font-bold text-sky-700">{inputNodes}</span>
            </div>
            <input
              type="range"
              min={2}
              max={6}
              value={inputNodes}
              onChange={(e) => setInputNodes(Number(e.target.value))}
              className="w-full accent-sky-600"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="font-semibold text-slate-600">Hidden Layers</span>
              <span className="font-mono font-bold text-indigo-700">{hiddenLayers}</span>
            </div>
            <input
              type="range"
              min={1}
              max={3}
              value={hiddenLayers}
              onChange={(e) => setHiddenLayers(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="font-semibold text-slate-600">Nodes / Hidden</span>
              <span className="font-mono font-bold text-indigo-700">{hiddenNodes}</span>
            </div>
            <input
              type="range"
              min={2}
              max={6}
              value={hiddenNodes}
              onChange={(e) => setHiddenNodes(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="font-semibold text-slate-600">Output Nodes</span>
              <span className="font-mono font-bold text-emerald-700">{outputNodes}</span>
            </div>
            <input
              type="range"
              min={1}
              max={5}
              value={outputNodes}
              onChange={(e) => setOutputNodes(Number(e.target.value))}
              className="w-full accent-emerald-600"
            />
          </div>
        </div>
      </div>

      {/* SECTION 3: Multi-Class Classification Quick Check */}
      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="text-xs sm:text-sm text-slate-700">
          <strong>Multi-Class Check:</strong> How many output nodes are needed to classify all letters in the English alphabet?
        </div>
        <div className="flex items-center gap-2">
          <input
            type="number"
            value={alphabetGuess}
            onChange={(e) => {
              setAlphabetGuess(e.target.value);
              setAlphabetChecked(false);
            }}
            placeholder="e.g. 26"
            className="w-24 px-3 py-1.5 bg-white border border-slate-300 rounded-lg font-mono text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
          <button
            onClick={() => setAlphabetChecked(true)}
            className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
          >
            Check
          </button>
          {alphabetChecked && (
            <span
              className={`text-xs font-bold px-2.5 py-1 rounded-md ${
                isAlphabetCorrect
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-rose-100 text-rose-800'
              }`}
            >
              {isAlphabetCorrect ? 'Correct! (26)' : 'Try 26'}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default NeuralNetworkArchitecture;