import React, { useState, useMemo } from "react";

type ShiftTab = "data" | "tokenization" | "output" | "epochs";

const SAMPLE_REVIEWS = [
  { id: 1, text: "Transformers are unforgettable!", label: "Positive (1)" },
  { id: 2, text: "Predictable plot and boring.", label: "Negative (0)" },
  { id: 3, text: "Stunning cinematography!", label: "Positive (1)" },
  { id: 4, text: "A complete waste of time.", label: "Negative (0)" },
];

// Lightweight illustrative subword splitter mimicking BERT WordPiece (## prefixes)
function mockSubwordTokenize(text: string): string[] {
  const words = text.toLowerCase().match(/[a-z0-9]+|[^\s\w]/g) || [];
  const subwords: string[] = [];

  const knownSplits: Record<string, string[]> = {
    transformers: ["trans", "##formers"],
    unforgettable: ["un", "##forget", "##table"],
    cinematography: ["cinema", "##tog", "##raphy"],
    predictable: ["predict", "##able"],
    tokenization: ["token", "##ization"],
    classification: ["class", "##ification"],
    sentiment: ["sentiment"],
  };

  for (const w of words) {
    if (knownSplits[w]) {
      subwords.push(...knownSplits[w]);
    } else if (w.length > 8) {
      subwords.push(w.slice(0, 5), `##${w.slice(5)}`);
    } else {
      subwords.push(w);
    }
  }
  return ["[CLS]", ...subwords, "[SEP]"];
}

export function TransformersForSentimentAnalysis() {
  const [activeTab, setActiveTab] = useState<ShiftTab>("data");

  // Tab 1: Data (Generation sliding window vs. Classification table)
  const [dataMode, setDataMode] = useState<"generation" | "classification">("classification");
  const [windowStart, setWindowStart] = useState<number>(0);

  // Tab 2: Tokenization (Char vs. Subword)
  const [sampleText, setSampleText] = useState<string>(
    "Transformers make unforgettable sentiment classification!"
  );

  // Tab 3: Output Layer (Next-Token vs. Mean Pooling -> 2 Logits)
  const [outputMode, setOutputMode] = useState<"generation" | "classification">("classification");
  const [batchSize, setBatchSize] = useState<number>(16);
  const [seqLen, setSeqLen] = useState<number>(128);
  const [embedDim, setEmbedDim] = useState<number>(256);

  // Tab 4: Epochs vs. RandomSampler
  const [epochNum, setEpochNum] = useState<number>(1);
  const [shuffleOrder, setShuffleOrder] = useState<number[]>([0, 1, 2, 3]);

  const streamTokens = ["The", "movie", "was", "brilliant", "and", "fun", "."];
  const windowSize = 3;

  const charTokens = useMemo(() => Array.from(sampleText), [sampleText]);
  const subwordTokens = useMemo(() => mockSubwordTokenize(sampleText), [sampleText]);

  // Illustrative 3-token embeddings for mean pooling demo
  const tokenVectors = [
    { token: "great", vec: [0.8, 0.4, -0.2, 0.6] },
    { token: "movie", vec: [0.2, 0.6, 0.4, 0.2] },
    { token: "!", vec: [0.5, 0.2, 0.1, 0.4] },
  ];

  const pooledVector = useMemo(() => {
    return [0, 1, 2, 3].map((dim) =>
      Number(
        (
          tokenVectors.reduce((sum, item) => sum + item.vec[dim], 0) / tokenVectors.length
        ).toFixed(2)
      )
    );
  }, []);

  const handleNextEpoch = () => {
    setEpochNum((e) => e + 1);
    setShuffleOrder((prev) => {
      // Deterministic rotation/swap to illustrate DataLoader(shuffle=True) each epoch
      const next = [...prev];
      const first = next.shift()!;
      next.push(first);
      return next.reverse();
    });
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
            Course 5 · Final Project · Transformers for Sentiment Analysis
          </p>
          <h2 className="text-2xl font-bold text-slate-900 mt-1">
            Generation vs. Classification: 4 Conceptual Shifts
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Compare how Data, Tokenization, Output Pooling, and Epoch Training change when adapting
            a Transformer from text generation to binary sentiment analysis.
          </p>
        </div>

        {/* 4-Shift Tab Switcher */}
        <div className="inline-flex flex-wrap rounded-lg bg-slate-100 p-1 border border-slate-200 self-start">
          {(
            [
              { id: "data", label: "1. Data" },
              { id: "tokenization", label: "2. Tokens" },
              { id: "output", label: "3. Output" },
              { id: "epochs", label: "4. Epochs" },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition ${
                activeTab === tab.id
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* TAB 1: DATA */}
      {activeTab === "data" && (
        <div className="space-y-5">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-slate-800">
                1. Data Structure: Sliding Window vs. Labeled Reviews
              </h3>
              <p className="text-xs text-slate-600">
                Toggle between continuous next-token generation and paired review-sentiment rows.
              </p>
            </div>
            <div className="inline-flex rounded-lg bg-white p-1 border border-slate-300">
              <button
                type="button"
                onClick={() => setDataMode("generation")}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition ${
                  dataMode === "generation" ? "bg-amber-500 text-white" : "text-slate-600"
                }`}
              >
                Generation (Sliding Window)
              </button>
              <button
                type="button"
                onClick={() => setDataMode("classification")}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition ${
                  dataMode === "classification" ? "bg-emerald-600 text-white" : "text-slate-600"
                }`}
              >
                Classification (Review → Label)
              </button>
            </div>
          </div>

          <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-4">
            {dataMode === "generation" ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                    Generation: Overlapping Sliding Window
                  </span>
                  <div className="flex gap-1.5">
                    {[0, 1, 2, 3].map((pos) => (
                      <button
                        key={pos}
                        type="button"
                        onClick={() => setWindowStart(pos)}
                        className={`px-2 py-0.5 text-[11px] font-mono rounded border ${
                          windowStart === pos
                            ? "bg-amber-500 text-slate-950 border-amber-400 font-bold"
                            : "bg-slate-800 text-slate-300 border-slate-700"
                        }`}
                      >
                        Win {pos + 1}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 font-mono text-xs">
                  {streamTokens.map((tok, idx) => {
                    const isInput = idx >= windowStart && idx < windowStart + windowSize;
                    const isTarget = idx === windowStart + windowSize;
                    return (
                      <span
                        key={idx}
                        className={`px-2.5 py-1 rounded border ${
                          isInput
                            ? "bg-sky-950 border-sky-500 text-sky-300 font-bold"
                            : isTarget
                            ? "bg-emerald-950 border-emerald-500 text-emerald-300 font-bold"
                            : "bg-slate-800 border-slate-700 text-slate-400"
                        }`}
                      >
                        {tok}
                        {isTarget && " ← target"}
                      </span>
                    );
                  })}
                </div>
                <p className="text-xs text-slate-400">
                  Input: <code className="text-sky-300">[{streamTokens.slice(windowStart, windowStart + windowSize).join(", ")}]</code>{" "}
                  → Predict next token:{" "}
                  <code className="text-emerald-300">&quot;{streamTokens[windowStart + windowSize]}&quot;</code>
                </p>
              </>
            ) : (
              <>
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                    Classification: Whole Review → Single Sentiment Label
                  </span>
                  <span className="text-xs font-mono text-slate-400">No sliding window</span>
                </div>

                <div className="space-y-2">
                  {SAMPLE_REVIEWS.map((rev) => {
                    const isPos = rev.label.startsWith("Positive");
                    return (
                      <div
                        key={rev.id}
                        className="flex flex-wrap items-center justify-between gap-2 bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs font-mono"
                      >
                        <span className="text-slate-200">&quot;{rev.text}&quot;</span>
                        <span
                          className={`px-2 py-0.5 rounded border text-[11px] font-bold ${
                            isPos
                              ? "bg-emerald-950 text-emerald-300 border-emerald-700"
                              : "bg-rose-950 text-rose-300 border-rose-700"
                          }`}
                        >
                          {rev.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: TOKENIZATION */}
      {activeTab === "tokenization" && (
        <div className="space-y-5">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
            <label className="block space-y-1">
              <span className="text-xs font-semibold text-slate-700 block">
                Type a review to compare Character-Level vs. Subword (bert-base-uncased)
              </span>
              <input
                type="text"
                value={sampleText}
                onChange={(e) => setSampleText(e.target.value)}
                className="w-full text-xs font-mono bg-white border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Character-Level */}
            <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
                  Character-Level (Previous)
                </span>
                <span className="text-xs font-mono text-rose-400 font-bold">
                  {charTokens.length} tokens
                </span>
              </div>
              <div className="flex flex-wrap gap-1 font-mono text-[11px] max-h-36 overflow-y-auto">
                {charTokens.map((ch, i) => (
                  <span
                    key={i}
                    className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-300"
                  >
                    {ch === " " ? "␣" : ch}
                  </span>
                ))}
              </div>
              <p className="text-[11px] text-slate-400">
                Produces very long sequences that scale poorly for full movie reviews.
              </p>
            </div>

            {/* Subword (BERT) */}
            <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                  Subword · bert-base-uncased
                </span>
                <span className="text-xs font-mono text-emerald-400 font-bold">
                  {subwordTokens.length} tokens (
                  {charTokens.length > 0
                    ? `${Math.round((1 - subwordTokens.length / charTokens.length) * 100)}% shorter`
                    : "0%"}
                  )
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                {subwordTokens.map((tok, i) => {
                  const isSubword = tok.startsWith("##");
                  const isSpecial = tok === "[CLS]" || tok === "[SEP]";
                  return (
                    <span
                      key={i}
                      className={`px-2 py-0.5 rounded border ${
                        isSpecial
                          ? "bg-sky-950 border-sky-700 text-sky-300"
                          : isSubword
                          ? "bg-amber-950 border-amber-700 text-amber-300 font-bold"
                          : "bg-indigo-950 border-indigo-700 text-indigo-200"
                      }`}
                    >
                      {tok}
                    </span>
                  );
                })}
              </div>
              <p className="text-[11px] text-slate-400">
                Splits rare/long words into reusable subwords (e.g., <code className="text-amber-300">trans</code> +{" "}
                <code className="text-amber-300">##formers</code>) for efficiency and coverage.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: OUTPUT LAYER & POOLING */}
      {activeTab === "output" && (
        <div className="space-y-5">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex rounded-lg bg-white p-1 border border-slate-300">
                <button
                  type="button"
                  onClick={() => setOutputMode("generation")}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition ${
                    outputMode === "generation" ? "bg-amber-500 text-white" : "text-slate-600"
                  }`}
                >
                  Generation Head
                </button>
                <button
                  type="button"
                  onClick={() => setOutputMode("classification")}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition ${
                    outputMode === "classification" ? "bg-emerald-600 text-white" : "text-slate-600"
                  }`}
                >
                  Classification Head (Pooling)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-2 border-t border-slate-200">
              <label className="space-y-1">
                <span className="text-xs font-semibold text-slate-600 block">batch_size (B)</span>
                <select
                  value={batchSize}
                  onChange={(e) => setBatchSize(Number(e.target.value))}
                  className="w-full text-xs font-mono bg-white border border-slate-300 rounded-lg px-2 py-1"
                >
                  {[8, 16, 32, 64].map((v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                </select>
              </label>
              <label className="space-y-1">
                <span className="text-xs font-semibold text-slate-600 block">seq_len (T)</span>
                <select
                  value={seqLen}
                  onChange={(e) => setSeqLen(Number(e.target.value))}
                  className="w-full text-xs font-mono bg-white border border-slate-300 rounded-lg px-2 py-1"
                >
                  {[64, 128, 256, 512].map((v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                </select>
              </label>
              <label className="space-y-1">
                <span className="text-xs font-semibold text-slate-600 block">embed_dim (D)</span>
                <select
                  value={embedDim}
                  onChange={(e) => setEmbedDim(Number(e.target.value))}
                  className="w-full text-xs font-mono bg-white border border-slate-300 rounded-lg px-2 py-1"
                >
                  {[128, 256, 512, 768].map((v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-4">
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs border-b border-slate-800 pb-3">
              <span className="px-2 py-1 rounded bg-sky-950 border border-sky-700 text-sky-300">
                Transformer Out: [{batchSize}, {seqLen}, {embedDim}]
              </span>
              <span className="text-slate-500">→</span>
              {outputMode === "generation" ? (
                <>
                  <span className="px-2 py-1 rounded bg-amber-950 border border-amber-700 text-amber-300">
                    Last Token: [{batchSize}, {embedDim}]
                  </span>
                  <span className="text-slate-500">→</span>
                  <span className="px-2 py-1 rounded bg-indigo-950 border border-indigo-700 text-indigo-300">
                    Vocab Logits: [{batchSize}, 30522]
                  </span>
                </>
              ) : (
                <>
                  <span className="px-2 py-1 rounded bg-indigo-950 border border-indigo-700 text-indigo-300">
                    Mean Pool (dim=1): [{batchSize}, {embedDim}]
                  </span>
                  <span className="text-slate-500">→</span>
                  <span className="px-2 py-1 rounded bg-emerald-950 border border-emerald-700 text-emerald-300 font-bold">
                    2 Logits (Pos/Neg): [{batchSize}, 2]
                  </span>
                </>
              )}
            </div>

            {outputMode === "classification" ? (
              <div className="space-y-2.5 text-xs font-mono">
                <div className="text-[11px] text-slate-400">
                  Example Mean Pooling across 3 token embeddings (4D slice):
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {tokenVectors.map((tv) => (
                    <div
                      key={tv.token}
                      className="bg-slate-950 border border-slate-800 rounded-lg p-2"
                    >
                      <span className="text-sky-300">&quot;{tv.token}&quot;:</span>{" "}
                      <span className="text-slate-300">[{tv.vec.join(", ")}]</span>
                    </div>
                  ))}
                </div>
                <div className="bg-emerald-950/40 border border-emerald-700 rounded-lg p-2.5 flex flex-wrap justify-between gap-2">
                  <span className="text-emerald-300 font-bold">
                    Pooled Vector (mean): [{pooledVector.join(", ")}]
                  </span>
                  <span className="text-amber-300">
                    → Linear(D, 2) → [Neg: -1.42, Pos: +2.18]
                  </span>
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-300 leading-relaxed">
                In generation, the model keeps token-level outputs and uses the most recent token to
                predict the next token across the entire vocabulary.
              </p>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: TRAINING WITH EPOCHS */}
      {activeTab === "epochs" && (
        <div className="space-y-5">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-slate-800">
                4. Training with Epochs (DataLoader shuffle=True)
              </h3>
              <p className="text-xs text-slate-600">
                Each epoch completes 1 full pass over every review in a freshly shuffled order.
              </p>
            </div>
            <button
              type="button"
              onClick={handleNextEpoch}
              className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition"
            >
              Run Next Epoch (Epoch {epochNum + 1})
            </button>
          </div>

          <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                Epoch {epochNum} · Shuffled Pass Over All {SAMPLE_REVIEWS.length} Reviews
              </span>
              <span className="text-xs font-mono text-emerald-400">
                Every review seen {epochNum}× total
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-mono text-xs">
              {shuffleOrder.map((revIdx, orderPos) => {
                const rev = SAMPLE_REVIEWS[revIdx];
                return (
                  <div
                    key={rev.id}
                    className="bg-slate-950 border border-slate-800 rounded-lg p-2.5 flex items-center justify-between gap-2"
                  >
                    <span className="text-slate-400">#{orderPos + 1}</span>
                    <span className="text-slate-200 truncate flex-1">&quot;{rev.text}&quot;</span>
                    <span className="text-sky-300 text-[10px]">ID {rev.id}</span>
                  </div>
                );
              })}
            </div>

            <pre className="bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs font-mono text-emerald-300 overflow-x-auto">
              <code>{`train_loader = DataLoader(train_dataset, batch_size=32, shuffle=True)
for epoch in range(num_epochs):
    for input_ids, attention_mask, labels in train_loader:
        ...`}</code>
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}

export default TransformersForSentimentAnalysis;