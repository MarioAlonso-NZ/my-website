import React, { useState } from 'react';

type PartKey = 'inputs' | 'processing' | 'output' | 'layers';

interface MappingItem {
  key: PartKey;
  perceptronLabel: string;
  neuronLabel: string;
  description: string;
}

const MAPPINGS: MappingItem[] = [
  {
    key: 'inputs',
    perceptronLabel: 'Inputs (x₁, x₂, x₃)',
    neuronLabel: 'Dendrites',
    description:
      'Perceptrons receive numerical inputs, just as biological neurons receive incoming signals from other neurons through branching dendrites.',
  },
  {
    key: 'processing',
    perceptronLabel: 'Summation & Activation',
    neuronLabel: 'Cell Body (Nucleus)',
    description:
      'The perceptron combines weighted inputs and applies a threshold; similarly, the neuron integrates incoming signals to decide whether to fire.',
  },
  {
    key: 'output',
    perceptronLabel: 'Output (1 or 0)',
    neuronLabel: 'Axon',
    description:
      'If the threshold is met, the perceptron outputs a 1 (otherwise 0), mirroring how a neuron sends an electrical impulse down its axon.',
  },
  {
    key: 'layers',
    perceptronLabel: 'Concatenated Layers',
    neuronLabel: 'Neural Networks',
    description:
      'Real neurons connect to form layers; we layer multiple perceptrons so the output of one becomes the input for the next.',
  },
];

export const NeuronVsPerceptron: React.FC = () => {
  const [activePart, setActivePart] = useState<PartKey>('inputs');
  const [signalFiring, setSignalFiring] = useState<boolean>(true);

  const currentMapping =
    MAPPINGS.find((m) => m.key === activePart) || MAPPINGS[0];

  const isHighlighted = (part: PartKey) => activePart === part;

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Why &ldquo;Neural Networks&rdquo;?
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Comparing artificial perceptrons with biological neurons.
          </p>
        </div>

        <button
          onClick={() => setSignalFiring((prev) => !prev)}
          className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-lg border transition-colors cursor-pointer ${
            signalFiring
              ? 'bg-emerald-600 text-white border-emerald-600 hover:bg-emerald-700'
              : 'bg-slate-100 text-slate-700 border-slate-300 hover:bg-slate-200'
          }`}
        >
          {signalFiring ? 'Signal: Firing (1)' : 'Signal: Inactive (0)'}
        </button>
      </div>

      {/* Side-by-Side Interactive Diagrams */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {/* Left: Artificial Perceptron */}
        <div className="bg-slate-900 rounded-xl p-4 flex flex-col">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
            Artificial Perceptron
          </div>
          <svg
            viewBox="0 0 320 220"
            className="w-full h-auto"
            aria-label="Artificial Perceptron"
          >
            {/* Connections */}
            {[45, 95, 145, 195].map((y, idx) => (
              <line
                key={idx}
                x1="60"
                y1={y}
                x2="155"
                y2="115"
                stroke={isHighlighted('inputs') ? '#38bdf8' : '#f43f5e'}
                strokeWidth={isHighlighted('inputs') ? 3.5 : 2.5}
                className="transition-all"
              />
            ))}

            {/* Output Arrow */}
            <line
              x1="210"
              y1="115"
              x2="275"
              y2="115"
              stroke={
                isHighlighted('output')
                  ? '#38bdf8'
                  : signalFiring
                  ? '#10b981'
                  : '#64748b'
              }
              strokeWidth={isHighlighted('output') ? 4 : 3}
              className="transition-all"
            />

            {/* Input Nodes */}
            {[45, 95, 145, 195].map((y, idx) => (
              <g
                key={idx}
                onClick={() => setActivePart('inputs')}
                className="cursor-pointer"
              >
                <circle
                  cx="45"
                  cy={y}
                  r="16"
                  fill="#ffffff"
                  stroke={isHighlighted('inputs') ? '#38bdf8' : '#f43f5e'}
                  strokeWidth={isHighlighted('inputs') ? 4 : 3}
                />
                <text
                  x="45"
                  y={y + 4}
                  textAnchor="middle"
                  fill="#0f172a"
                  className="font-mono text-[11px] font-bold"
                >
                  x{idx + 1}
                </text>
              </g>
            ))}

            {/* Central Node */}
            <g
              onClick={() => setActivePart('processing')}
              className="cursor-pointer"
            >
              <circle
                cx="175"
                cy="115"
                r="34"
                fill="#ffffff"
                stroke={isHighlighted('processing') ? '#38bdf8' : '#f43f5e'}
                strokeWidth={isHighlighted('processing') ? 5 : 4}
              />
              <text
                x="175"
                y="112"
                textAnchor="middle"
                fill="#0f172a"
                className="font-mono text-xs font-extrabold"
              >
                Σ Wx+b
              </text>
              <text
                x="175"
                y="128"
                textAnchor="middle"
                fill="#64748b"
                className="text-[10px] font-semibold"
              >
                Step Fn
              </text>
            </g>

            {/* Output Value */}
            <g
              onClick={() => setActivePart('output')}
              className="cursor-pointer"
            >
              <circle
                cx="290"
                cy="115"
                r="18"
                fill={signalFiring ? '#10b981' : '#334155'}
                stroke={isHighlighted('output') ? '#38bdf8' : 'transparent'}
                strokeWidth="3"
              />
              <text
                x="290"
                y="120"
                textAnchor="middle"
                fill="#ffffff"
                className="font-mono text-sm font-extrabold"
              >
                {signalFiring ? '1' : '0'}
              </text>
            </g>
          </svg>
        </div>

        {/* Right: Biological Neuron */}
        <div className="bg-slate-900 rounded-xl p-4 flex flex-col">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
            Biological Neuron
          </div>
          <svg
            viewBox="0 0 320 220"
            className="w-full h-auto"
            aria-label="Biological Neuron"
          >
            {/* Dendrites (Inputs) */}
            <g
              onClick={() => setActivePart('inputs')}
              className="cursor-pointer"
              stroke={isHighlighted('inputs') ? '#38bdf8' : '#eab308'}
              strokeWidth={isHighlighted('inputs') ? 4.5 : 3.5}
              strokeLinecap="round"
            >
              <line x1="95" y1="95" x2="45" y2="55" />
              <line x1="65" y1="70" x2="55" y2="40" />
              <line x1="90" y1="115" x2="35" y2="115" />
              <line x1="55" y1="115" x2="40" y2="95" />
              <line x1="95" y1="135" x2="45" y2="175" />
              <line x1="65" y1="160" x2="60" y2="188" />
            </g>
            <text
              x="52"
              y="26"
              fill={isHighlighted('inputs') ? '#38bdf8' : '#cbd5e1'}
              className="text-[11px] font-bold tracking-wide"
            >
              DENDRITES
            </text>

            {/* Axon (Output) */}
            <g
              onClick={() => setActivePart('output')}
              className="cursor-pointer"
            >
              <line
                x1="150"
                y1="115"
                x2="275"
                y2="115"
                stroke={
                  isHighlighted('output')
                    ? '#38bdf8'
                    : signalFiring
                    ? '#10b981'
                    : '#eab308'
                }
                strokeWidth={isHighlighted('output') ? 6 : 5}
                strokeLinecap="round"
              />
              {/* Axon Terminals */}
              <g
                stroke={
                  isHighlighted('output')
                    ? '#38bdf8'
                    : signalFiring
                    ? '#10b981'
                    : '#eab308'
                }
                strokeWidth="3"
                strokeLinecap="round"
              >
                <line x1="275" y1="115" x2="298" y2="95" />
                <line x1="275" y1="115" x2="302" y2="115" />
                <line x1="275" y1="115" x2="298" y2="135" />
              </g>
              <text
                x="220"
                y="95"
                textAnchor="middle"
                fill={isHighlighted('output') ? '#38bdf8' : '#cbd5e1'}
                className="text-[11px] font-bold tracking-wide"
              >
                AXON
              </text>
            </g>

            {/* Cell Body & Nucleus (Processing) */}
            <g
              onClick={() => setActivePart('processing')}
              className="cursor-pointer"
            >
              <circle
                cx="120"
                cy="115"
                r="34"
                fill="#eab308"
                stroke={isHighlighted('processing') ? '#38bdf8' : '#fde047'}
                strokeWidth={isHighlighted('processing') ? 4 : 2}
              />
              <circle cx="120" cy="115" r="14" fill="#a16207" />
              <text
                x="120"
                y="174"
                textAnchor="middle"
                fill={isHighlighted('processing') ? '#38bdf8' : '#cbd5e1'}
                className="text-[11px] font-bold tracking-wide"
              >
                NUCLEUS
              </text>
            </g>
          </svg>
        </div>
      </div>

      {/* Interactive Comparison Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
        {MAPPINGS.map((item) => (
          <button
            key={item.key}
            onClick={() => setActivePart(item.key)}
            className={`p-3 rounded-lg border text-left transition-all cursor-pointer ${
              activePart === item.key
                ? 'border-indigo-600 bg-indigo-50 ring-2 ring-indigo-200'
                : 'border-slate-200 bg-slate-50 hover:bg-slate-100'
            }`}
          >
            <div className="text-[11px] font-bold uppercase text-indigo-600">
              {item.neuronLabel}
            </div>
            <div className="text-xs font-semibold text-slate-800 mt-0.5">
              ↔ {item.perceptronLabel}
            </div>
          </button>
        ))}
      </div>

      {/* Explanation Panel */}
      <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
        <div className="flex flex-wrap items-center gap-2 text-sm font-bold text-slate-900 mb-1">
          <span>{currentMapping.perceptronLabel}</span>
          <span className="text-indigo-600">↔</span>
          <span>{currentMapping.neuronLabel}</span>
        </div>
        <p className="text-sm text-slate-600 leading-relaxed">
          {currentMapping.description}
        </p>
      </div>
    </div>
  );
};

export default NeuronVsPerceptron;