import React, { useState } from 'react';

type ArchType = 'one-to-one' | 'one-to-many' | 'many-to-many';
type CellType = 'rnn' | 'lstm-gru';

const SEQUENCE_TOKENS = [
  'The',
  'cat',
  'that',
  'lived',
  'in',
  'Paris',
  'was',
  'hungry',
];

const ARCHITECTURES: Record<
  ArchType,
  {
    title: string;
    subtitle: string;
    inputs: string[];
    outputs: string[];
    useCases: string[];
    description: string;
  }
> = {
  'one-to-one': {
    title: 'Standard RNN (Classification)',
    subtitle: 'Final output used for classification',
    inputs: ['Win', 'free', 'prize', 'now'],
    outputs: ['Spam'],
    useCases: ['Spam detection', 'Sentiment analysis'],
    description:
      'Processes each token sequentially while updating the hidden state, using only the final output to classify the sequence.',
  },
  'one-to-many': {
    title: 'One-to-Many RNN',
    subtitle: 'Single initial input → multiple output tokens',
    inputs: ['Seed / Prompt'],
    outputs: ['Note 1', 'Note 2', 'Note 3', 'Note 4'],
    useCases: ['Tag generation', 'Music generation'],
    description:
      'Takes an initial input and generates a sequence of multiple output tokens one step at a time.',
  },
  'many-to-many': {
    title: 'Many-to-Many RNN',
    subtitle: 'Input sequence → output sequence token by token',
    inputs: ['Hello', 'how', 'are', 'you'],
    outputs: ['Hola', 'cómo', 'estás', '?'],
    useCases: ['Language translation', 'Sequence-to-sequence tasks'],
    description:
      'Processes an entire input sequence and generates a corresponding output sequence token by token.',
  },
};

export const RNNsAndLimitations: React.FC = () => {
  const [step, setStep] = useState<number>(1);
  const [cellType, setCellType] = useState<CellType>('rnn');
  const [arch, setArch] = useState<ArchType>('many-to-many');

  const isDone = step >= SEQUENCE_TOKENS.length;
  const activeArch = ARCHITECTURES[arch];

  // Illustrative retention strength of each processed token in the current hidden state
  // Standard RNN decays rapidly (vanishing gradient); LSTM/GRU gates preserve earlier tokens better
  const getRetention = (tokenIdx: number): number => {
    const distance = step - 1 - tokenIdx;
    if (distance < 0) return 0;
    const decayFactor = cellType === 'rnn' ? 0.52 : 0.86;
    return Math.round(Math.pow(decayFactor, distance) * 100);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
            Lesson 1 • Sequence Modeling
          </span>
          <h2 className="text-2xl font-bold text-slate-900 mt-0.5">
            RNNs and Their Limitations
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Explore how <strong>Recurrent Neural Networks</strong> process sequential data token by token—and why long-range memory fades.
          </p>
        </div>

        <div className="flex gap-1.5 text-[11px] font-semibold text-slate-600 self-start sm:self-auto">
          <span className="px-2.5 py-1 rounded-full bg-slate-100 border border-slate-200">
            Text
          </span>
          <span className="px-2.5 py-1 rounded-full bg-slate-100 border border-slate-200">
            Audio
          </span>
          <span className="px-2.5 py-1 rounded-full bg-slate-100 border border-slate-200">
            Time Series
          </span>
        </div>
      </div>

      {/* Section 1: Sequential Token-by-Token Hidden State Simulator */}
      <div className="p-5 rounded-xl bg-slate-900 text-slate-100 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Sequential Processing &amp; Hidden State Memory
            </div>
            <div className="text-xs text-slate-300 mt-0.5">
              Starts with an <strong>initial empty state (h₀)</strong>, then updates{' '}
              <span className="font-mono text-sky-400">hₜ</span> one token at a time.
            </div>
          </div>

          <div className="flex gap-1 bg-slate-800 p-1 rounded-lg">
            <button
              onClick={() => setCellType('rnn')}
              className={`px-2.5 py-1 text-[11px] font-bold rounded-md cursor-pointer transition-colors ${
                cellType === 'rnn'
                  ? 'bg-rose-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Standard RNN
            </button>
            <button
              onClick={() => setCellType('lstm-gru')}
              className={`px-2.5 py-1 text-[11px] font-bold rounded-md cursor-pointer transition-colors ${
                cellType === 'lstm-gru'
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              LSTM / GRU (Gated)
            </button>
          </div>
        </div>

        {/* Token Chain */}
        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
          {SEQUENCE_TOKENS.map((tok, idx) => {
            const isProcessed = idx < step;
            const isCurrent = idx === step - 1;
            const retention = getRetention(idx);

            return (
              <div
                key={`${tok}-${idx}`}
                className={`p-2 rounded-lg border text-center transition-all ${
                  isCurrent
                    ? 'bg-indigo-600/30 border-indigo-400 text-white'
                    : isProcessed
                    ? 'bg-slate-800 border-slate-700 text-slate-200'
                    : 'bg-slate-900/50 border-slate-800 text-slate-600'
                }`}
              >
                <div className="font-mono text-[10px] opacity-70">t={idx + 1}</div>
                <div className="text-xs font-bold truncate mt-0.5">{tok}</div>
                <div className="mt-2 h-1.5 w-full bg-slate-950 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all ${
                      retention < 20
                        ? 'bg-rose-500'
                        : retention < 55
                        ? 'bg-amber-400'
                        : 'bg-emerald-400'
                    }`}
                    style={{ width: `${retention}%` }}
                  />
                </div>
                <div className="font-mono text-[10px] mt-1 text-slate-400">
                  {isProcessed ? `${retention}%` : '—'}
                </div>
              </div>
            );
          })}
        </div>

        {/* Step Controls & Memory Readout */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
          <div className="text-xs text-slate-300">
            Memory of <span className="font-mono font-bold text-sky-400">&quot;cat&quot;</span> at step{' '}
            <span className="font-mono font-bold">{step}</span>:{' '}
            <span
              className={`font-mono font-extrabold ${
                getRetention(1) < 20 && step > 2
                  ? 'text-rose-400'
                  : 'text-emerald-400'
              }`}
            >
              {step >= 2 ? `${getRetention(1)}%` : 'Not seen yet'}
            </span>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setStep((s) => Math.min(s + 1, SEQUENCE_TOKENS.length))}
              disabled={isDone}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                isDone
                  ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                  : 'bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer'
              }`}
            >
              + Next Token
            </button>
            <button
              onClick={() => setStep(SEQUENCE_TOKENS.length)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
            >
              Run All
            </button>
            <button
              onClick={() => setStep(1)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
            >
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* Section 2: RNN Architectures */}
      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
            RNN Architectures &amp; Variations
          </span>
          <div className="flex gap-1 bg-white p-1 rounded-lg border border-slate-200">
            {(
              [
                { id: 'one-to-one', label: 'Standard (Classification)' },
                { id: 'one-to-many', label: 'One-to-Many' },
                { id: 'many-to-many', label: 'Many-to-Many' },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                onClick={() => setArch(item.id)}
                className={`px-2.5 py-1 text-[11px] font-bold rounded-md cursor-pointer transition-colors ${
                  arch === item.id
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-7 p-4 rounded-xl bg-white border border-slate-200 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-slate-900">
                {activeArch.title}
              </span>
              <span className="text-[11px] font-mono text-indigo-600 font-semibold">
                {activeArch.subtitle}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <div className="flex flex-wrap gap-1.5">
                {activeArch.inputs.map((inp, i) => (
                  <span
                    key={i}
                    className="px-2 py-1 rounded bg-sky-100 text-sky-900 font-semibold"
                  >
                    {inp}
                  </span>
                ))}
              </div>
              <span className="text-slate-400 font-bold">→ [RNN] →</span>
              <div className="flex flex-wrap gap-1.5">
                {activeArch.outputs.map((out, i) => (
                  <span
                    key={i}
                    className="px-2 py-1 rounded bg-emerald-100 text-emerald-900 font-semibold"
                  >
                    {out}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="md:col-span-5 space-y-2 text-xs">
            <p className="text-slate-600 leading-relaxed">
              {activeArch.description}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {activeArch.useCases.map((u) => (
                <span
                  key={u}
                  className="px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800 font-semibold text-[11px]"
                >
                  {u}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Section 3: Challenges, Improvements & Next Evolution */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
        <div className="p-4 rounded-xl bg-rose-50/70 border border-rose-200 space-y-1.5">
          <div className="font-bold text-rose-900">
            1. RNN Challenges
          </div>
          <ul className="list-disc list-inside space-y-1 text-rose-950/80 leading-relaxed">
            <li>
              <strong>Fading Memory:</strong> Struggles to retain tokens seen long ago.
            </li>
            <li>
              <strong>Diminishing Gradients:</strong> Tiny gradients slow training across long sequences.
            </li>
          </ul>
        </div>

        <div className="p-4 rounded-xl bg-amber-50/70 border border-amber-200 space-y-1.5">
          <div className="font-bold text-amber-900">
            2. Gated Improvements
          </div>
          <ul className="list-disc list-inside space-y-1 text-amber-950/80 leading-relaxed">
            <li>
              <strong>LSTM:</strong> Uses gates to control information flow over longer sequences.
            </li>
            <li>
              <strong>GRU:</strong> Simplifies LSTM while keeping gated memory benefits.
            </li>
          </ul>
        </div>

        <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-200 space-y-1.5">
          <div className="font-bold text-indigo-900">
            3. Next Evolution: Transformers
          </div>
          <p className="text-indigo-950/85 leading-relaxed">
            Replaces sequential bottlenecks with the <strong>attention mechanism</strong>—directly handling long-range dependencies and gradient issues.
          </p>
        </div>
      </div>
    </div>
  );
};

export default RNNsAndLimitations;