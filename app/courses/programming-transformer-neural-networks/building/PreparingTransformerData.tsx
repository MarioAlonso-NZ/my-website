import React, { useState } from 'react';

interface TokenPair {
  word: string;
  id: number;
}

// Lesson's exact example phrase with deterministic token IDs
const PHRASE_TOKENS: TokenPair[] = [
  { word: 'The', id: 12 },
  { word: 'core', id: 47 },
  { word: 'innovation', id: 83 },
  { word: 'of', id: 19 },
  { word: 'Transformers', id: 95 },
  { word: 'is', id: 24 },
  { word: 'the', id: 13 },
  { word: 'attention', id: 61 },
];

// Additional sample sequences for the Training Batch simulator
const BATCH_POOL: string[][] = [
  ['The', 'core', 'innovation', 'of', 'Transformers'],
  ['Transformers', 'is', 'the', 'attention', 'mechanism'],
  ['PyTorch', 'loads', 'random', 'training', 'batches'],
  ['Batches', 'maximize', 'parallel', 'GPU', 'speed'],
];

const WORD_TO_ID: Record<string, number> = {
  The: 12,
  core: 47,
  innovation: 83,
  of: 19,
  Transformers: 95,
  is: 24,
  the: 13,
  attention: 61,
  mechanism: 72,
  PyTorch: 34,
  loads: 58,
  random: 66,
  training: 41,
  batches: 79,
  Batches: 78,
  maximize: 91,
  parallel: 53,
  GPU: 88,
  speed: 29,
};

export const PreparingTransformerData: React.FC = () => {
  const [showIds, setShowIds] = useState<boolean>(false);
  const [stepIdx, setStepIdx] = useState<number>(1); // 1..(PHRASE_TOKENS.length - 1)
  const [batchSize, setBatchSize] = useState<1 | 2 | 4>(4);

  const maxStep = PHRASE_TOKENS.length - 1;
  const inputSlice = PHRASE_TOKENS.slice(0, stepIdx);
  const targetToken = PHRASE_TOKENS[stepIdx];

  // Full shifted sequences (length = N - 1)
  const fullInputs = PHRASE_TOKENS.slice(0, -1);
  const fullTargets = PHRASE_TOKENS.slice(1);

  const activeBatch = BATCH_POOL.slice(0, batchSize);
  const gpuEfficiency =
    batchSize === 1 ? 25 : batchSize === 2 ? 55 : 92;

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header & Word/ID Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
            Lesson 2 • Building Transformer Neural Networks with PyTorch
          </span>
          <h2 className="text-2xl font-bold text-slate-900 mt-0.5">
            Preparing Data for a Transformer Language Model
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Tokenize text into numeric IDs, shift sequences by one position for{' '}
            <strong>next-token prediction</strong>, and group examples into{' '}
            <strong>training batches</strong>.
          </p>
        </div>

        <div className="flex gap-1 bg-slate-100 p-1 rounded-lg self-start sm:self-auto">
          <button
            onClick={() => setShowIds(false)}
            className={`px-3 py-1.5 text-xs font-bold rounded-md cursor-pointer transition-colors ${
              !showIds
                ? 'bg-indigo-600 text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Words (Clarity)
          </button>
          <button
            onClick={() => setShowIds(true)}
            className={`px-3 py-1.5 text-xs font-bold rounded-md cursor-pointer transition-colors ${
              showIds
                ? 'bg-indigo-600 text-white'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Token IDs (Model View)
          </button>
        </div>
      </div>

      {/* Section 1: Step-by-Step Next-Token Prediction */}
      <div className="p-5 rounded-xl bg-slate-900 text-slate-100 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Step 1 &amp; 2: Next-Token Prediction Example
            </div>
            <div className="text-xs text-slate-300 mt-0.5">
              Phrase: <span className="italic text-sky-300">&ldquo;The core innovation of Transformers is the attention.&rdquo;</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setStepIdx((s) => Math.max(1, s - 1))}
              disabled={stepIdx <= 1}
              className={`px-2.5 py-1 rounded-md text-xs font-bold ${
                stepIdx <= 1
                  ? 'bg-slate-800 text-slate-600 cursor-not-allowed'
                  : 'bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer'
              }`}
            >
              ← Prev
            </button>
            <span className="font-mono text-xs text-slate-400">
              Example {stepIdx} / {maxStep}
            </span>
            <button
              onClick={() => setStepIdx((s) => Math.min(maxStep, s + 1))}
              disabled={stepIdx >= maxStep}
              className={`px-2.5 py-1 rounded-md text-xs font-bold ${
                stepIdx >= maxStep
                  ? 'bg-slate-800 text-slate-600 cursor-not-allowed'
                  : 'bg-indigo-600 hover:bg-indigo-700 text-white cursor-pointer'
              }`}
            >
              Next →
            </button>
          </div>
        </div>

        {/* Input -> Predicted Target Display */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          <div className="md:col-span-8 p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <div className="text-[10px] font-bold uppercase text-sky-400">
              Model Input (Context)
            </div>
            <div className="flex flex-wrap gap-1.5 font-mono text-xs">
              {inputSlice.map((tok, i) => (
                <span
                  key={i}
                  className="px-2.5 py-1 rounded-md bg-sky-500/20 border border-sky-400/40 text-sky-200 font-bold"
                >
                  {showIds ? tok.id : tok.word}
                </span>
              ))}
            </div>
          </div>

          <div className="md:col-span-1 text-center font-mono text-lg font-bold text-slate-500">
            →
          </div>

          <div className="md:col-span-3 p-3.5 rounded-xl bg-emerald-950/50 border border-emerald-500/40 space-y-2 text-center">
            <div className="text-[10px] font-bold uppercase text-emerald-400">
              Target (Next Token)
            </div>
            <div className="font-mono text-sm font-extrabold text-emerald-200 py-0.5">
              {showIds ? targetToken.id : targetToken.word}
            </div>
          </div>
        </div>
      </div>

      {/* Section 2: Shifted-by-One Dataset Representation */}
      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Dataset Representation (Shifted by 1 Position)
          </span>
          <span className="text-[11px] font-mono text-indigo-700 font-semibold">
            target[i] = input[i + 1]
          </span>
        </div>

        <div className="overflow-x-auto">
          <div className="min-w-[540px] space-y-2 font-mono text-xs">
            {/* Input Row */}
            <div className="grid grid-cols-8 gap-1.5 items-center">
              <div className="text-[11px] font-sans font-bold text-sky-700">
                Input (X)
              </div>
              {fullInputs.map((tok, i) => (
                <div
                  key={i}
                  className={`py-2 px-1 rounded-lg border text-center font-bold truncate ${
                    i < stepIdx
                      ? 'bg-sky-100 border-sky-300 text-sky-900'
                      : 'bg-white border-slate-200 text-slate-400'
                  }`}
                >
                  {showIds ? tok.id : tok.word}
                </div>
              ))}
            </div>

            {/* Target Row */}
            <div className="grid grid-cols-8 gap-1.5 items-center">
              <div className="text-[11px] font-sans font-bold text-emerald-700">
                Target (Y)
              </div>
              {fullTargets.map((tok, i) => (
                <div
                  key={i}
                  className={`py-2 px-1 rounded-lg border text-center font-bold truncate ${
                    i === stepIdx - 1
                      ? 'bg-emerald-600 border-emerald-600 text-white'
                      : i < stepIdx
                      ? 'bg-emerald-100 border-emerald-300 text-emerald-900'
                      : 'bg-white border-slate-200 text-slate-400'
                  }`}
                >
                  {showIds ? tok.id : tok.word}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Section 3: Training Batches & GPU Efficiency */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
        <div className="md:col-span-7 p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Training Batch (Random Examples)
            </span>
            <div className="flex gap-1 bg-white p-1 rounded-lg border border-slate-200">
              {([1, 2, 4] as const).map((sz) => (
                <button
                  key={sz}
                  onClick={() => setBatchSize(sz)}
                  className={`px-2.5 py-1 text-[11px] font-bold rounded-md cursor-pointer transition-colors ${
                    batchSize === sz
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Batch = {sz}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-1.5 font-mono text-[11px]">
            {activeBatch.map((seq, rIdx) => (
              <div
                key={rIdx}
                className="flex items-center gap-2 p-2 rounded-lg bg-white border border-slate-200"
              >
                <span className="text-[10px] font-bold text-slate-400 w-10 shrink-0">
                  Ex {rIdx + 1}
                </span>
                <div className="flex flex-wrap gap-1 flex-1">
                  {seq.slice(0, 4).map((w, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded bg-sky-50 text-sky-900 border border-sky-200"
                    >
                      {showIds ? WORD_TO_ID[w] : w}
                    </span>
                  ))}
                </div>
                <span className="text-slate-400">→</span>
                <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-900 border border-emerald-200 font-bold">
                  {showIds ? WORD_TO_ID[seq[4]] : seq[4]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* GPU Utilization Card */}
        <div className="md:col-span-5 p-4 rounded-xl bg-indigo-50 border border-indigo-200 space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-indigo-700">
            Why Use Training Batches?
          </div>
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-semibold text-slate-700">
              <span>GPU Resource Utilization</span>
              <span className="font-mono font-bold text-indigo-700">
                {gpuEfficiency}%
              </span>
            </div>
            <div className="w-full h-2.5 bg-white rounded-full overflow-hidden border border-indigo-200">
              <div
                className="h-full bg-indigo-600 rounded-full transition-all"
                style={{ width: `${gpuEfficiency}%` }}
              />
            </div>
          </div>
          <p className="text-xs text-indigo-950/90 leading-relaxed">
            Instead of processing a single example per iteration, grouping multiple random examples into a <strong>training batch</strong> keeps GPU cores busy in parallel and significantly speeds up training.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PreparingTransformerData;