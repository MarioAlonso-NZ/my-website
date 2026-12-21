import React, { useState } from 'react';

const STOP_WORDS = new Set([
  'a',
  'an',
  'the',
  'is',
  'are',
  'in',
  'on',
  'to',
  'of',
  'and',
  'for',
]);

// Compact demonstration vocabulary (representing a slice of a 65,000-word vocab)
const VOCAB = [
  'cat',
  'chased',
  'dog',
  'free',
  'message',
  'model',
  'now',
  'prize',
  'spam',
  'text',
  'win',
  'word',
];

const PRESETS = [
  { label: 'Order A', text: 'The dog chased the cat.' },
  { label: 'Order B (Reversed)', text: 'The cat chased the dog.' },
  { label: 'Spam Example', text: 'Win a free prize now!' },
  { label: 'Unseen Word Test', text: 'The quantum transformer parses text.' },
];

const LIMITATIONS = [
  {
    title: 'Ignores Word Order',
    badge: 'Context Lost',
    desc: 'Does not consider the sequence in which words appear—"The dog chased the cat" and "The cat chased the dog" produce the exact same vector.',
  },
  {
    title: 'Ignores Grammatical Structure',
    badge: 'No Syntax',
    desc: 'Overlooks punctuation and sentence structure, missing out on important linguistic nuances.',
  },
  {
    title: 'Limited Semantic Meaning',
    badge: 'Presence Only',
    desc: 'Binary 1s and 0s only indicate whether a word is present, lacking deeper semantic relationships between words.',
  },
  {
    title: 'Handling Unseen Words',
    badge: 'Fixed Vocab',
    desc: 'Struggles with words not seen during training because they have no slot in the vocabulary vector.',
  },
];

export const BagOfWords: React.FC = () => {
  const [inputText, setInputText] = useState<string>('The dog chased the cat.');
  const [removeStopWords, setRemoveStopWords] = useState<boolean>(true);

  // Step 1: Lowercase, strip punctuation, split into tokens
  const rawTokens = inputText
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  const keptTokens = removeStopWords
    ? rawTokens.filter((t) => !STOP_WORDS.has(t))
    : rawTokens;

  const removedStopWords = removeStopWords
    ? rawTokens.filter((t) => STOP_WORDS.has(t))
    : [];

  const unseenTokens = keptTokens.filter((t) => !VOCAB.includes(t));

  // Step 2: Build binary vector (1 if present in vocab, else 0)
  const binaryVector = VOCAB.map((word) => (keptTokens.includes(word) ? 1 : 0));
  const activeCount = binaryVector.filter((v) => v === 1).length;

  // Simple toy spam heuristic for illustration
  const isLikelySpam =
    binaryVector[VOCAB.indexOf('win')] === 1 ||
    binaryVector[VOCAB.indexOf('free')] === 1 ||
    binaryVector[VOCAB.indexOf('prize')] === 1;

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
            Lesson 1 • Simple NLP Models
          </span>
          <h2 className="text-2xl font-bold text-slate-900 mt-0.5">
            The Bag of Words Model
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Convert tokenized text into a <strong>binary vector</strong> of 1s and 0s—and see why order, grammar, and unseen words break down.
          </p>
        </div>

        <label className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 cursor-pointer self-start sm:self-auto">
          <input
            type="checkbox"
            checked={removeStopWords}
            onChange={(e) => setRemoveStopWords(e.target.checked)}
            className="accent-indigo-600"
          />
          Remove Stop Words (&ldquo;the&rdquo;, &ldquo;a&rdquo;, &ldquo;is&rdquo;)
        </label>
      </div>

      {/* Input & Presets */}
      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor="bow-input"
            className="text-xs font-bold uppercase tracking-wider text-slate-500"
          >
            Input Sentence
          </label>
          <div className="flex flex-wrap gap-1.5">
            {PRESETS.map((p) => (
              <button
                key={p.label}
                onClick={() => setInputText(p.text)}
                className={`px-2.5 py-1 text-[11px] font-semibold rounded-md border transition-colors cursor-pointer ${
                  inputText === p.text
                    ? 'bg-indigo-100 text-indigo-800 border-indigo-300'
                    : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <input
          id="bow-input"
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Type a sentence to encode..."
          className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-sm font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />

        {/* Step 1 Readout: Preprocessing */}
        <div className="flex flex-wrap items-center gap-2 text-xs pt-1">
          <span className="font-bold text-slate-500 uppercase text-[10px]">
            Filtered Tokens:
          </span>
          {keptTokens.length > 0 ? (
            keptTokens.map((tok, i) => {
              const inVocab = VOCAB.includes(tok);
              return (
                <span
                  key={`${tok}-${i}`}
                  className={`px-2 py-0.5 rounded font-mono font-semibold ${
                    inVocab
                      ? 'bg-sky-100 text-sky-900 border border-sky-200'
                      : 'bg-rose-100 text-rose-800 border border-rose-200'
                  }`}
                >
                  {tok} {!inVocab && '(unseen)'}
                </span>
              );
            })
          ) : (
            <span className="text-slate-400 italic">No tokens</span>
          )}

          {removedStopWords.length > 0 && (
            <span className="text-[11px] text-slate-400 ml-auto">
              Removed stop words:{' '}
              <span className="font-mono line-through">
                {removedStopWords.join(', ')}
              </span>
            </span>
          )}
        </div>
      </div>

      {/* Step 2: Binary Vector Visualizer */}
      <div className="p-5 rounded-xl bg-slate-900 text-slate-100 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Binary Input Vector ({VOCAB.length} Vocab Slots • {activeCount} Active)
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5">
              In real-world NLP, a 65,000-word vocabulary creates a 65,000-element vector of mostly 0s.
            </p>
          </div>

          <span
            className={`px-2.5 py-1 rounded-full text-[11px] font-bold ${
              isLikelySpam
                ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
            }`}
          >
            Demo Classifier: {isLikelySpam ? 'Spam' : 'Not Spam'}
          </span>
        </div>

        {/* Vocabulary Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2 font-mono text-xs">
          {VOCAB.map((word, idx) => {
            const val = binaryVector[idx];
            return (
              <div
                key={word}
                className={`rounded-lg border p-2 text-center transition-colors ${
                  val === 1
                    ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                    : 'bg-slate-800/70 border-slate-700 text-slate-500'
                }`}
              >
                <div className="text-[10px] opacity-70">id:{idx}</div>
                <div className="font-semibold truncate">{word}</div>
                <div
                  className={`mt-1 text-sm font-extrabold ${
                    val === 1 ? 'text-emerald-300' : 'text-slate-600'
                  }`}
                >
                  {val}
                </div>
              </div>
            );
          })}
        </div>

        {/* Raw Vector Output */}
        <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
          <span className="text-slate-400">
            Vector:{' '}
            <span className="text-sky-300 font-bold">
              [{binaryVector.join(', ')}]
            </span>
          </span>
          {unseenTokens.length > 0 && (
            <span className="text-rose-400 text-[11px]">
              Dropped unseen words: {unseenTokens.join(', ')}
            </span>
          )}
        </div>
      </div>

      {/* Limitations & Next Improvements */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
        {/* 4 Limitations */}
        <div className="md:col-span-8 space-y-2.5">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Limitations of Bag of Words
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {LIMITATIONS.map((lim) => (
              <div
                key={lim.title}
                className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-slate-900">
                    {lim.title}
                  </span>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-100 text-rose-700 shrink-0">
                    {lim.badge}
                  </span>
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {lim.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Moving Beyond Simple Models */}
        <div className="md:col-span-4 p-4 rounded-xl bg-indigo-50 border border-indigo-200 space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-indigo-700">
            Moving Beyond Simple Models
          </div>
          <div className="space-y-2.5 text-xs text-indigo-950">
            <div className="p-2.5 rounded-lg bg-white border border-indigo-100">
              <div className="font-bold text-slate-900">
                1. Better Word Representation
              </div>
              <p className="text-slate-600 mt-0.5 leading-relaxed">
                Replace binary vectors with semantically rich{' '}
                <strong>Word Embeddings</strong>.
              </p>
            </div>
            <div className="p-2.5 rounded-lg bg-white border border-indigo-100">
              <div className="font-bold text-slate-900">
                2. Advanced Architectures
              </div>
              <p className="text-slate-600 mt-0.5 leading-relaxed">
                Use sequence-aware models like <strong>RNNs</strong> and{' '}
                <strong>Transformers</strong> to capture order and context.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BagOfWords;