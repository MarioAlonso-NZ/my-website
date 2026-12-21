import React, { useState } from 'react';

type PipelineStage = 'embed' | 'attention' | 'block' | 'softmax';
type DateContextId = 'fruit' | 'calendar' | 'romantic';

const PIPELINE_STAGES: Record<
  PipelineStage,
  {
    step: number;
    title: string;
    short: string;
    detail: string;
    highlight: string;
  }
> = {
  embed: {
    step: 1,
    title: 'Tokenization & Embeddings',
    short: 'Text → IDs → Vectors',
    detail:
      'The input prompt is split into tokens, each mapped to a token ID and then to a learned embedding vector. The same token ID always maps to the same base vector within the model’s vocabulary.',
    highlight: 'Same word starts with the same base embedding before context is applied.',
  },
  attention: {
    step: 2,
    title: 'Attention Mechanism',
    short: 'Context-Aware Refinement',
    detail:
      'Embedding vectors interact in the attention block using attention scores to model relationships between tokens, updating each token’s representation based on surrounding words.',
    highlight: 'Disambiguates words like "date" using the rest of the sentence.',
  },
  block: {
    step: 3,
    title: 'Transformer Block (× N Layers)',
    short: 'Attention + Feedforward',
    detail:
      'A Transformer block pairs an attention block with a feedforward network. Multiple blocks are stacked in sequence so each layer builds richer representations from the previous layer.',
    highlight: 'Output of Layer L becomes the input of Layer L+1.',
  },
  softmax: {
    step: 4,
    title: 'Output Logits & Softmax',
    short: 'Next-Token Probabilities',
    detail:
      'The final layer outputs raw scores (logits) for every token in the vocabulary, and the softmax function converts them into a probability distribution over the next token.',
    highlight: 'Probabilities sum to 1.0 to select the next generated token.',
  },
};

interface DateScenario {
  id: DateContextId;
  label: string;
  meaning: string;
  tokens: { word: string; attentionToDate: number }[];
  nextTokenProbs: { token: string; prob: number }[];
}

const DATE_SCENARIOS: Record<DateContextId, DateScenario> = {
  fruit: {
    id: 'fruit',
    label: 'Fruit Meaning',
    meaning: 'Edible fruit (sweet palm fruit)',
    tokens: [
      { word: 'She', attentionToDate: 0.08 },
      { word: 'ate', attentionToDate: 0.34 },
      { word: 'a', attentionToDate: 0.04 },
      { word: 'sweet', attentionToDate: 0.42 },
      { word: 'date', attentionToDate: 0.12 },
    ],
    nextTokenProbs: [
      { token: 'after', prob: 0.41 },
      { token: 'for', prob: 0.29 },
      { token: 'with', prob: 0.18 },
      { token: 'today', prob: 0.12 },
    ],
  },
  calendar: {
    id: 'calendar',
    label: 'Calendar Meaning',
    meaning: 'Day of the month / year',
    tokens: [
      { word: 'Check', attentionToDate: 0.15 },
      { word: 'the', attentionToDate: 0.05 },
      { word: 'calendar', attentionToDate: 0.54 },
      { word: 'for', attentionToDate: 0.12 },
      { word: 'date', attentionToDate: 0.14 },
    ],
    nextTokenProbs: [
      { token: 'changes', prob: 0.38 },
      { token: 'details', prob: 0.31 },
      { token: 'conflicts', prob: 0.21 },
      { token: 'now', prob: 0.1 },
    ],
  },
  romantic: {
    id: 'romantic',
    label: 'Social Meaning',
    meaning: 'Romantic outing / appointment',
    tokens: [
      { word: 'They', attentionToDate: 0.14 },
      { word: 'planned', attentionToDate: 0.22 },
      { word: 'a', attentionToDate: 0.04 },
      { word: 'dinner', attentionToDate: 0.48 },
      { word: 'date', attentionToDate: 0.12 },
    ],
    nextTokenProbs: [
      { token: 'tonight', prob: 0.46 },
      { token: 'downtown', prob: 0.27 },
      { token: 'together', prob: 0.19 },
      { token: 'at', prob: 0.08 },
    ],
  },
};

const BENEFITS = [
  {
    title: 'Parallel Processing',
    badge: 'Main Benefit',
    desc: 'Processes the entire input prompt simultaneously instead of token-by-token like RNNs.',
  },
  {
    title: 'Efficiency with Long Texts',
    badge: 'Long Context',
    desc: 'Maintains direct connections across distant words without fading hidden-state memory.',
  },
  {
    title: 'Ease of Training',
    badge: 'Scalable',
    desc: 'More straightforward to train and parallelize on GPUs compared to recurrent models.',
  },
  {
    title: 'Superior Performance',
    badge: 'Real-World',
    desc: 'Delivers stronger accuracy and fluency across translation, coding, and chat tasks.',
  },
];

export const HowTransformersWork: React.FC = () => {
  const [stage, setStage] = useState<PipelineStage>('attention');
  const [dateCtx, setDateCtx] = useState<DateContextId>('fruit');
  const [wordCount, setWordCount] = useState<number>(1500);

  const activeStage = PIPELINE_STAGES[stage];
  const scenario = DATE_SCENARIOS[dateCtx];

  // Lesson heuristic: 1 token ≈ 3/4 of a word (so 3 words ≈ 4 tokens)
  const estimatedTokens = Math.round((wordCount * 4) / 3);
  const smallWindowPct = Math.min(100, Math.round((estimatedTokens / 2000) * 100));
  const largeWindowPct = Math.max(
    0.2,
    Number(((estimatedTokens / 1500000) * 100).toFixed(2))
  );

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header */}
      <div>
        <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
          Lesson 1 • Transformer Architecture
        </span>
        <h2 className="text-2xl font-bold text-slate-900 mt-0.5">
          How Transformer-Based Language Models Work
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Follow how a GPT/LLaMA-style Transformer turns a prompt into next-token probabilities—and why parallel attention outperforms RNNs.
        </p>
      </div>

      {/* Section 1: 4-Stage Transformer Pipeline */}
      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
        <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Interactive Transformer Pipeline
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
          {(['embed', 'attention', 'block', 'softmax'] as PipelineStage[]).map(
            (key) => {
              const item = PIPELINE_STAGES[key];
              const isSelected = stage === key;
              return (
                <button
                  key={key}
                  onClick={() => setStage(key)}
                  className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                      : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300'
                  }`}
                >
                  <div
                    className={`font-mono text-[10px] font-bold uppercase ${
                      isSelected ? 'text-indigo-200' : 'text-indigo-600'
                    }`}
                  >
                    Step {item.step}
                  </div>
                  <div className="text-xs font-bold mt-0.5">{item.title}</div>
                  <div
                    className={`text-[11px] mt-0.5 ${
                      isSelected ? 'text-indigo-100' : 'text-slate-500'
                    }`}
                  >
                    {item.short}
                  </div>
                </button>
              );
            }
          )}
        </div>

        <div className="p-4 rounded-xl bg-slate-900 text-slate-100 space-y-1.5">
          <div className="text-xs font-bold text-sky-400">
            Step {activeStage.step}: {activeStage.title}
          </div>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
            {activeStage.detail}
          </p>
          <div className="text-[11px] font-mono text-emerald-400 pt-1">
            → {activeStage.highlight}
          </div>
        </div>
      </div>

      {/* Section 2: Attention Context Demo ("date") + Softmax Output */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
        <div className="md:col-span-7 p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Attention in Action: &ldquo;date&rdquo;
            </span>
            <div className="flex gap-1 bg-white p-1 rounded-lg border border-slate-200">
              {(['fruit', 'calendar', 'romantic'] as DateContextId[]).map((id) => (
                <button
                  key={id}
                  onClick={() => setDateCtx(id)}
                  className={`px-2 py-1 text-[11px] font-bold rounded-md cursor-pointer ${
                    dateCtx === id
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {DATE_SCENARIOS[id].label}
                </button>
              ))}
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900 text-slate-100 space-y-3">
            <div className="flex flex-wrap gap-2">
              {scenario.tokens.map((t, i) => {
                const isTarget = t.word === 'date';
                const pct = Math.round(t.attentionToDate * 100);
                return (
                  <div
                    key={i}
                    className={`px-2.5 py-2 rounded-lg border text-center font-mono text-xs ${
                      isTarget
                        ? 'bg-indigo-600/35 border-indigo-400 text-white'
                        : pct >= 30
                        ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-200'
                        : 'bg-slate-800 border-slate-700 text-slate-300'
                    }`}
                  >
                    <div className="font-bold">{t.word}</div>
                    <div className="text-[10px] opacity-80 mt-0.5">
                      {isTarget ? 'Target' : `Attn: ${pct}%`}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="text-xs text-slate-300 pt-2 border-t border-slate-800">
              Updated representation of <span className="font-mono font-bold text-indigo-300">&quot;date&quot;</span>:{' '}
              <strong className="text-emerald-300">{scenario.meaning}</strong>
            </div>
          </div>
        </div>

        {/* Softmax Next-Token Distribution */}
        <div className="md:col-span-5 p-4 rounded-xl bg-slate-900 text-slate-100 space-y-3">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Softmax Next-Token Probabilities
          </div>
          <div className="space-y-2">
            {scenario.nextTokenProbs.map((item) => (
              <div key={item.token} className="space-y-1">
                <div className="flex justify-between font-mono text-xs">
                  <span className="text-slate-200 font-semibold">
                    &quot;{item.token}&quot;
                  </span>
                  <span className="text-sky-400 font-bold">
                    {Math.round(item.prob * 100)}%
                  </span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-sky-400 rounded-full transition-all"
                    style={{ width: `${item.prob * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Section 3: Context Window & Token Estimator */}
      <div className="p-4 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-700">
            Context Window Estimator (Input + Generated Output)
          </span>
          <span className="font-mono text-xs font-bold text-indigo-900">
            {wordCount.toLocaleString()} words ≈ {estimatedTokens.toLocaleString()} tokens
          </span>
        </div>

        <input
          type="range"
          min={150}
          max={6000}
          step={150}
          value={wordCount}
          onChange={(e) => setWordCount(Number(e.target.value))}
          className="w-full accent-indigo-600"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          <div className="p-3 rounded-lg bg-white border border-indigo-100 space-y-1.5">
            <div className="flex justify-between font-semibold">
              <span className="text-slate-700">Smaller Model (~2,000 tokens)</span>
              <span
                className={`font-mono font-bold ${
                  estimatedTokens > 2000 ? 'text-rose-600' : 'text-emerald-600'
                }`}
              >
                {estimatedTokens > 2000 ? 'Exceeds Window!' : `${smallWindowPct}% used`}
              </span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full ${
                  estimatedTokens > 2000 ? 'bg-rose-500' : 'bg-emerald-500'
                }`}
                style={{ width: `${smallWindowPct}%` }}
              />
            </div>
          </div>

          <div className="p-3 rounded-lg bg-white border border-indigo-100 space-y-1.5">
            <div className="flex justify-between font-semibold">
              <span className="text-slate-700">Large Model (e.g., Gemini 1.5M+)</span>
              <span className="font-mono font-bold text-indigo-700">
                {largeWindowPct}% used
              </span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-indigo-500 rounded-full"
                style={{ width: `${Math.max(2, largeWindowPct)}%` }}
              />
            </div>
          </div>
        </div>

        <p className="text-[11px] text-indigo-950/80">
          <strong>Rule of Thumb:</strong> In many GPT-style tokenizers for English text, <strong>1 token ≈ 4 characters</strong> (about 3/4 of a word, so <strong>3 words ≈ 4 tokens</strong>).
        </p>
      </div>

      {/* Section 4: Benefits of Transformers over RNNs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
        {BENEFITS.map((b) => (
          <div
            key={b.title}
            className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1"
          >
            <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
              {b.badge}
            </span>
            <div className="text-xs font-bold text-slate-900 pt-0.5">
              {b.title}
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              {b.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HowTransformersWork;