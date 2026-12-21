import React, { useState } from 'react';

interface WordVector {
  word: string;
  cluster: 'Tech' | 'Fruit' | 'Royalty' | 'Geography';
  // 4D illustrative embedding vector
  vec: [number, number, number, number];
  // 2D projection coordinates for the scatter plot (0..100)
  x: number;
  y: number;
}

const WORD_VECTORS: WordVector[] = [
  // Tech cluster
  { word: 'laptop', cluster: 'Tech', vec: [0.92, 0.85, -0.1, 0.15], x: 20, y: 24 },
  { word: 'computer', cluster: 'Tech', vec: [0.95, 0.8, -0.05, 0.2], x: 29, y: 29 },
  // Fruit cluster
  { word: 'orange', cluster: 'Fruit', vec: [-0.85, -0.75, 0.2, -0.1], x: 76, y: 74 },
  { word: 'banana', cluster: 'Fruit', vec: [-0.8, -0.82, 0.15, -0.15], x: 84, y: 66 },
  // Royalty / Gender cluster
  { word: 'king', cluster: 'Royalty', vec: [0.1, 0.1, 0.9, 0.8], x: 24, y: 74 },
  { word: 'queen', cluster: 'Royalty', vec: [0.1, 0.1, -0.9, 0.8], x: 36, y: 80 },
  { word: 'man', cluster: 'Royalty', vec: [0.1, 0.1, 0.9, -0.2], x: 20, y: 58 },
  { word: 'woman', cluster: 'Royalty', vec: [0.1, 0.1, -0.9, -0.2], x: 32, y: 64 },
  // Geography cluster
  { word: 'Paris', cluster: 'Geography', vec: [-0.2, 0.4, 0.6, 0.7], x: 66, y: 22 },
  { word: 'Rome', cluster: 'Geography', vec: [-0.2, 0.4, -0.4, 0.7], x: 82, y: 26 },
  { word: 'France', cluster: 'Geography', vec: [-0.2, 0.4, 0.6, -0.3], x: 64, y: 40 },
  { word: 'Italy', cluster: 'Geography', vec: [-0.2, 0.4, -0.4, -0.3], x: 80, y: 44 },
];

const CLUSTER_COLORS: Record<WordVector['cluster'], string> = {
  Tech: '#38bdf8', // sky
  Fruit: '#fbbf24', // amber
  Royalty: '#a78bfa', // violet
  Geography: '#34d399', // emerald
};

const dotProduct = (a: number[], b: number[]): number =>
  a.reduce((sum, val, i) => sum + val * b[i], 0);

export const WordEmbeddings: React.FC = () => {
  const [wordA, setWordA] = useState<string>('laptop');
  const [wordB, setWordB] = useState<string>('computer');
  const [analogyTab, setAnalogyTab] = useState<'gender' | 'geo'>('gender');

  const itemA = WORD_VECTORS.find((w) => w.word === wordA) ?? WORD_VECTORS[0];
  const itemB = WORD_VECTORS.find((w) => w.word === wordB) ?? WORD_VECTORS[1];

  const dot = dotProduct(itemA.vec, itemB.vec);

  const similarityStatus =
    dot > 0.35
      ? { label: 'Positive (Similar)', badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' }
      : dot < -0.35
      ? { label: 'Negative (Opposite / Contrasting)', badge: 'bg-rose-500/20 text-rose-300 border-rose-500/40' }
      : { label: 'Near Zero (Unrelated)', badge: 'bg-slate-700 text-slate-300 border-slate-600' };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header */}
      <div>
        <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
          Lesson 1 • Advanced Token Representation
        </span>
        <h2 className="text-2xl font-bold text-slate-900 mt-0.5">
          Word Embeddings &amp; Semantic Similarity
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Replace sparse one-hot vectors with dense, learned <strong>embedding vectors</strong> where similar words cluster together and dot products measure similarity.
        </p>
      </div>

      {/* Top Grid: 2D Embedding Space + Dot Product Calculator */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* Left: 2D Semantic Space SVG */}
        <div className="md:col-span-6 p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold uppercase tracking-wider text-slate-500">
              2D Embedding Space (Projection)
            </span>
            <span className="text-[11px] text-slate-500">
              Real models use 100s–1000s of dims
            </span>
          </div>

          <svg
            viewBox="0 0 100 100"
            className="w-full aspect-square max-h-[260px] bg-slate-900 rounded-lg border border-slate-700"
            aria-label="2D projection of word embedding clusters"
          >
            {/* Subtle grid */}
            <line x1="50" y1="5" x2="50" y2="95" stroke="#1e293b" strokeWidth="0.8" />
            <line x1="5" y1="50" x2="95" y2="50" stroke="#1e293b" strokeWidth="0.8" />

            {/* Connection line between Word A and Word B */}
            <line
              x1={itemA.x}
              y1={itemA.y}
              x2={itemB.x}
              y2={itemB.y}
              stroke="#e2e8f0"
              strokeWidth="0.9"
              strokeDasharray="2 2"
            />

            {/* Word Nodes */}
            {WORD_VECTORS.map((w) => {
              const isSelected = w.word === wordA || w.word === wordB;
              const color = CLUSTER_COLORS[w.cluster];
              return (
                <g
                  key={w.word}
                  onClick={() => setWordB(w.word)}
                  className="cursor-pointer"
                >
                  {isSelected && (
                    <circle
                      cx={w.x}
                      cy={w.y}
                      r={4.8}
                      fill="none"
                      stroke="#ffffff"
                      strokeWidth="0.8"
                    />
                  )}
                  <circle cx={w.x} cy={w.y} r={2.6} fill={color} />
                  <text
                    x={w.x}
                    y={w.y - 4}
                    textAnchor="middle"
                    className={`text-[4px] font-mono ${
                      isSelected ? 'fill-white font-bold' : 'fill-slate-300'
                    }`}
                  >
                    {w.word}
                  </text>
                </g>
              );
            })}
          </svg>

          {/* Cluster Legend */}
          <div className="flex flex-wrap gap-3 text-[11px] text-slate-600">
            {(Object.keys(CLUSTER_COLORS) as WordVector['cluster'][]).map(
              (c) => (
                <span key={c} className="flex items-center gap-1.5">
                  <span
                    className="w-2.5 h-2.5 rounded-full inline-block"
                    style={{ backgroundColor: CLUSTER_COLORS[c] }}
                  />
                  {c}
                </span>
              )
            )}
          </div>
        </div>

        {/* Right: Interactive Dot Product Similarity */}
        <div className="md:col-span-6 space-y-4">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Compute Similarity: Dot Product
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">
                  Word A
                </label>
                <select
                  value={wordA}
                  onChange={(e) => setWordA(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-mono font-bold text-slate-800"
                >
                  {WORD_VECTORS.map((w) => (
                    <option key={w.word} value={w.word}>
                      {w.word} ({w.cluster})
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-500 mb-1">
                  Word B
                </label>
                <select
                  value={wordB}
                  onChange={(e) => setWordB(e.target.value)}
                  className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-slate-300 text-xs font-mono font-bold text-slate-800"
                >
                  {WORD_VECTORS.map((w) => (
                    <option key={w.word} value={w.word}>
                      {w.word} ({w.cluster})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Quick Pair Presets */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              <button
                onClick={() => {
                  setWordA('laptop');
                  setWordB('computer');
                }}
                className="px-2 py-1 text-[11px] font-semibold rounded bg-emerald-100 text-emerald-800 cursor-pointer"
              >
                Similar (laptop · computer)
              </button>
              <button
                onClick={() => {
                  setWordA('laptop');
                  setWordB('king');
                }}
                className="px-2 py-1 text-[11px] font-semibold rounded bg-slate-200 text-slate-700 cursor-pointer"
              >
                Unrelated (laptop · king)
              </button>
              <button
                onClick={() => {
                  setWordA('laptop');
                  setWordB('orange');
                }}
                className="px-2 py-1 text-[11px] font-semibold rounded bg-rose-100 text-rose-800 cursor-pointer"
              >
                Contrasting (laptop · orange)
              </button>
            </div>
          </div>

          {/* Vector Math Console */}
          <div className="p-4 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">
                {itemA.word}: [{itemA.vec.map((v) => v.toFixed(2)).join(', ')}]
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">
                {itemB.word}: [{itemB.vec.map((v) => v.toFixed(2)).join(', ')}]
              </span>
            </div>

            <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
              <span className="text-slate-300 font-bold">
                Dot Product ({itemA.word} · {itemB.word})
              </span>
              <span className="text-lg font-extrabold text-sky-400">
                {dot >= 0 ? '+' : ''}
                {dot.toFixed(2)}
              </span>
            </div>

            <div className="pt-1">
              <span
                className={`inline-block px-2.5 py-1 rounded-full text-[11px] font-sans font-bold border ${similarityStatus.badge}`}
              >
                {similarityStatus.label}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Semantic Relationships (Vector Analogies) */}
      <div className="p-4 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-700">
            Semantic Relationships (Vector Arithmetic)
          </span>
          <div className="flex gap-1 bg-white p-1 rounded-lg border border-indigo-200">
            <button
              onClick={() => setAnalogyTab('gender')}
              className={`px-2.5 py-1 text-[11px] font-bold rounded-md cursor-pointer ${
                analogyTab === 'gender'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Gender Analogy
            </button>
            <button
              onClick={() => setAnalogyTab('geo')}
              className={`px-2.5 py-1 text-[11px] font-bold rounded-md cursor-pointer ${
                analogyTab === 'geo'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Geographical Analogy
            </button>
          </div>
        </div>

        {analogyTab === 'gender' ? (
          <div className="p-3.5 rounded-lg bg-white border border-indigo-100 space-y-1.5">
            <div className="font-mono text-sm font-bold text-slate-900">
              vec(&quot;king&quot;) + [ vec(&quot;woman&quot;) − vec(&quot;man&quot;) ] ≈{' '}
              <span className="text-indigo-700">vec(&quot;queen&quot;)</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              Adding the direction vector from <strong>man → woman</strong> to{' '}
              <strong>king</strong> lands right next to <strong>queen</strong> in embedding space.
            </p>
          </div>
        ) : (
          <div className="p-3.5 rounded-lg bg-white border border-indigo-100 space-y-1.5">
            <div className="font-mono text-sm font-bold text-slate-900">
              vec(&quot;Rome&quot;) − vec(&quot;Paris&quot;) ≈{' '}
              <span className="text-indigo-700">
                vec(&quot;Italy&quot;) − vec(&quot;France&quot;)
              </span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              The offset between capitals mirrors the offset between their corresponding countries.
            </p>
          </div>
        )}
      </div>

      {/* Methods for Obtaining Word Embeddings */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
          <div className="font-bold text-slate-900">
            1. Pre-Trained Embedding Models
          </div>
          <p className="text-slate-600 leading-relaxed">
            Independent models (like Stanford&apos;s <strong>GloVe</strong>) trained specifically to compute reusable word embeddings for downstream NLP tasks.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
          <div className="font-bold text-slate-900">
            2. Learned Inside Transformers
          </div>
          <p className="text-slate-600 leading-relaxed">
            Modern <strong>Transformer</strong> models learn their own embedding vectors directly during training—no separate embedding library required.
          </p>
        </div>
      </div>
    </div>
  );
};

export default WordEmbeddings;