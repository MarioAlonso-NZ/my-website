import React, { useState } from 'react';

type TokenMode = 'word' | 'char' | 'subword';

interface TokenItem {
  text: string;
  id: number;
  isUnknown?: boolean;
  isSubword?: boolean;
}

// Vocabulary matching the lesson's exact examples ("welcome" = 11, "course" = 45, etc.)
const WORD_VOCAB: Record<string, number> = {
  welcome: 11,
  to: 38,
  this: 24,
  course: 45,
  the: 51,
  is: 16,
  about: 28,
  transformers: 31,
  large: 1,
  on: 5,
  bears: 62,
  involves: 74,
  ai: 88,
  models: 92,
};

// Subword chunks for handling rare/unseen words like "quantum" -> "quan" + "tum"
const SUBWORD_VOCAB: Record<string, number> = {
  ...WORD_VOCAB,
  quan: 204,
  tum: 205,
  comp: 210,
  uting: 211,
  trans: 215,
  form: 216,
  ers: 217,
  token: 220,
  ization: 221,
  qu: 225,
  bits: 226,
};

const PRESET_SENTENCES = [
  { label: 'Lesson Ex 1', text: 'Welcome to this course' },
  { label: 'Lesson Ex 2', text: 'This course is about transformers' },
  { label: 'Unknown Word Test', text: 'Quantum computing involves qubits' },
];

const MODE_META: Record<
  TokenMode,
  {
    title: string;
    pros: string;
    cons: string;
    note: string;
  }
> = {
  word: {
    title: 'Word-Level Tokenization',
    pros: 'Each token is a full, meaningful word.',
    cons: 'Requires a huge vocabulary (e.g., 100k+ words) and turns unseen words into <UNK>.',
    note: 'Notice how "course" always maps to ID 45 across different sentences, while unseen words become <UNK> (ID 0).',
  },
  char: {
    title: 'Character-Level Tokenization',
    pros: 'Tiny vocabulary and handles any new or misspelled word effortlessly.',
    cons: 'Individual characters carry much less meaning and produce much longer sequences.',
    note: 'Every character gets its own ID—no <UNK> tokens needed, even for brand-new words.',
  },
  subword: {
    title: 'Subword Tokenization (e.g., TikToken)',
    pros: 'Combines full words and word chunks—handles rare/unseen words without losing meaning.',
    cons: 'Slightly more complex vocabulary creation (e.g., BPE or WordPiece).',
    note: 'Used by real-world LLMs like GPT. Common words stay intact, while rare words like "quantum" split into known chunks ("quan" + "tum").',
  },
};

const tokenizeText = (text: string, mode: TokenMode): TokenItem[] => {
  const trimmed = text.trim();
  if (!trimmed) return [];

  if (mode === 'char') {
    return Array.from(trimmed).map((ch) => ({
      text: ch === ' ' ? '␣' : ch,
      id: ch.toLowerCase().charCodeAt(0),
    }));
  }

  const words = trimmed.split(/\s+/);

  if (mode === 'word') {
    return words.map((raw) => {
      const clean = raw.toLowerCase().replace(/[^a-z0-9]/g, '');
      const id = WORD_VOCAB[clean];
      if (id !== undefined) {
        return { text: raw, id };
      }
      return { text: `<UNK:${raw}>`, id: 0, isUnknown: true };
    });
  }

  // Subword tokenization: check full word first, then known subword splits, else fallback chunks
  const tokens: TokenItem[] = [];
  for (const raw of words) {
    const clean = raw.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (WORD_VOCAB[clean] !== undefined) {
      tokens.push({ text: raw, id: WORD_VOCAB[clean] });
      continue;
    }

    // Attempt greedy 2-part subword match from SUBWORD_VOCAB
    let matched = false;
    for (let i = 2; i < clean.length - 1; i++) {
      const left = clean.slice(0, i);
      const right = clean.slice(i);
      if (SUBWORD_VOCAB[left] !== undefined && SUBWORD_VOCAB[right] !== undefined) {
        tokens.push({ text: left, id: SUBWORD_VOCAB[left], isSubword: true });
        tokens.push({ text: `##${right}`, id: SUBWORD_VOCAB[right], isSubword: true });
        matched = true;
        break;
      }
    }

    if (!matched) {
      // Fallback: split unknown word into 3-char subword chunks with deterministic IDs
      const mid = Math.max(2, Math.ceil(clean.length / 2));
      const p1 = clean.slice(0, mid);
      const p2 = clean.slice(mid);
      const hash = (s: string) =>
        300 + s.split('').reduce((acc, c) => acc + c.charCodeAt(0), 0) % 500;
      tokens.push({ text: p1, id: hash(p1), isSubword: true });
      if (p2) {
        tokens.push({ text: `##${p2}`, id: hash(p2), isSubword: true });
      }
    }
  }
  return tokens;
};

export const NLPTokenization: React.FC = () => {
  const [mode, setMode] = useState<TokenMode>('word');
  const [inputText, setInputText] = useState<string>('Welcome to this course');

  const tokens = tokenizeText(inputText, mode);
  const meta = MODE_META[mode];
  const unknownCount = tokens.filter((t) => t.isUnknown).length;

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header & Mode Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
            Lesson 1 • NLP for Transformers
          </span>
          <h2 className="text-2xl font-bold text-slate-900 mt-0.5">
            Tokenization &amp; Token IDs
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Convert human language into consistent numeric <strong>token IDs</strong> using word, character, or subword vocabularies.
          </p>
        </div>

        <div className="flex gap-1 bg-slate-100 p-1 rounded-lg self-start sm:self-auto">
          {(
            [
              { id: 'word', label: 'Word-Level' },
              { id: 'char', label: 'Character-Level' },
              { id: 'subword', label: 'Subword' },
            ] as const
          ).map((m) => (
            <button
              key={m.id}
              onClick={() => setMode(m.id)}
              className={`px-3 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer ${
                mode === m.id
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Input & Presets */}
      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor="tokenizer-input"
            className="text-xs font-bold uppercase tracking-wider text-slate-500"
          >
            Input Text
          </label>
          <div className="flex flex-wrap gap-1.5">
            {PRESET_SENTENCES.map((p) => (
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
          id="tokenizer-input"
          type="text"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Type a sentence to tokenize..."
          className="w-full px-3.5 py-2.5 rounded-lg bg-white border border-slate-300 text-sm font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
      </div>

      {/* Token -> ID Pipeline Visualizer */}
      <div className="p-5 rounded-xl bg-slate-900 text-slate-100 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            Tokens → Token IDs ({tokens.length} tokens)
          </span>
          {unknownCount > 0 && (
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/25 text-rose-300 border border-rose-500/40">
              {unknownCount} Unknown Word{unknownCount > 1 ? 's' : ''} (&lt;UNK&gt;)
            </span>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {tokens.map((tok, idx) => (
            <div
              key={`${tok.text}-${idx}`}
              className={`rounded-lg border overflow-hidden font-mono text-xs flex flex-col items-center min-w-[44px] ${
                tok.isUnknown
                  ? 'border-rose-500/60 bg-rose-950/50'
                  : tok.isSubword
                  ? 'border-amber-400/60 bg-amber-950/40'
                  : 'border-sky-500/40 bg-slate-800'
              }`}
            >
              <div className="px-2.5 py-1.5 font-semibold text-slate-100">
                {tok.text}
              </div>
              <div
                className={`w-full text-center py-1 px-2 text-[11px] font-extrabold border-t ${
                  tok.isUnknown
                    ? 'bg-rose-500/25 text-rose-300 border-rose-500/40'
                    : tok.isSubword
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                    : 'bg-indigo-500/25 text-sky-300 border-slate-700'
                }`}
              >
                {tok.id}
              </div>
            </div>
          ))}
        </div>

        {/* Raw ID Array Output */}
        <div className="pt-3 border-t border-slate-800 font-mono text-xs text-slate-400">
          Model Input Tensor:{' '}
          <span className="text-emerald-400 font-bold">
            [{tokens.map((t) => t.id).join(', ')}]
          </span>
        </div>
      </div>

      {/* Mode Pros/Cons & Sample Vocabulary */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
        <div className="md:col-span-7 p-4 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-2.5 text-xs">
          <div className="font-bold text-sm text-indigo-950">{meta.title}</div>
          <p className="text-indigo-950/90 leading-relaxed">{meta.note}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
            <div className="p-2.5 rounded-lg bg-white border border-emerald-200">
              <div className="text-[10px] font-bold uppercase text-emerald-700">
                Pros
              </div>
              <p className="text-slate-700 mt-0.5 leading-relaxed">{meta.pros}</p>
            </div>
            <div className="p-2.5 rounded-lg bg-white border border-rose-200">
              <div className="text-[10px] font-bold uppercase text-rose-700">
                Cons
              </div>
              <p className="text-slate-700 mt-0.5 leading-relaxed">{meta.cons}</p>
            </div>
          </div>
        </div>

        <div className="md:col-span-5 p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Sample Vocabulary Table
          </div>
          <div className="grid grid-cols-2 gap-1.5 font-mono text-[11px]">
            {[
              ['welcome', 11],
              ['to', 38],
              ['this', 24],
              ['course', 45],
              ['transformers', 31],
              ['quan / tum', '204 / 205'],
              ['<UNK>', 0],
            ].map(([word, id]) => (
              <div
                key={String(word)}
                className="flex items-center justify-between px-2.5 py-1.5 rounded bg-white border border-slate-200"
              >
                <span className="text-slate-700 font-semibold">{word}</span>
                <span className="text-indigo-700 font-bold">{id}</span>
              </div>
            ))}
          </div>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            In practice, GPT models use the{' '}
            <strong className="text-slate-700">TikToken</strong> library for subword tokenization.
          </p>
        </div>
      </div>
    </div>
  );
};

export default NLPTokenization;