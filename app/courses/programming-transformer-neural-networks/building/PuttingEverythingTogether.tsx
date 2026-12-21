import React, { useState, useMemo } from "react";

type StageId = "tokenize" | "layers" | "predict";

interface VocabItem {
  id: number;
  token: string;
  baseVec: [number, number, number, number];
}

const MINI_VOCAB: VocabItem[] = [
  { id: 0, token: "The", baseVec: [0.42, -0.18, 0.71, 0.15] },
  { id: 1, token: "cat", baseVec: [0.85, 0.34, -0.22, 0.61] },
  { id: 2, token: "sat", baseVec: [-0.31, 0.77, 0.44, -0.19] },
  { id: 3, token: "on", baseVec: [0.12, -0.55, 0.63, 0.28] },
  { id: 4, token: "the", baseVec: [0.39, -0.21, 0.68, 0.12] },
  { id: 5, token: "mat", baseVec: [0.74, 0.51, -0.35, 0.48] },
  { id: 6, token: "rug", baseVec: [0.69, 0.46, -0.29, 0.42] },
  { id: 7, token: "moon", baseVec: [-0.62, 0.14, 0.88, -0.53] },
];

const PRESET_PROMPTS: { label: string; tokenIds: number[] }[] = [
  { label: '"The cat sat on"', tokenIds: [0, 1, 2, 3] },
  { label: '"The cat sat on the"', tokenIds: [0, 1, 2, 3, 4] },
  { label: '"cat on the"', tokenIds: [1, 3, 4] },
];

// Deterministic positional encoding for 4D preview
function getPositionalEncoding(pos: number): [number, number, number, number] {
  return [
    Number((Math.sin(pos / 1.0) * 0.25).toFixed(2)),
    Number((Math.cos(pos / 1.0) * 0.25).toFixed(2)),
    Number((Math.sin(pos / 2.5) * 0.25).toFixed(2)),
    Number((Math.cos(pos / 2.5) * 0.25).toFixed(2)),
  ];
}

// Deterministic layer evolution (shape stays identical, values refine each layer)
function evolveVector(
  vec: [number, number, number, number],
  layer: number
): [number, number, number, number] {
  if (layer === 0) return vec;
  return [
    Number((vec[0] + Math.sin(layer * 0.7 + vec[1]) * 0.18).toFixed(2)),
    Number((vec[1] + Math.cos(layer * 0.6 + vec[2]) * 0.18).toFixed(2)),
    Number((vec[2] + Math.sin(layer * 0.5 + vec[3]) * 0.18).toFixed(2)),
    Number((vec[3] + Math.cos(layer * 0.8 + vec[0]) * 0.18).toFixed(2)),
  ];
}

export function PuttingEverythingTogether() {
  const [activeStage, setActiveStage] = useState<StageId>("tokenize");
  const [promptIdx, setPromptIdx] = useState<number>(1);
  const [batchSize, setBatchSize] = useState<number>(8);
  const [embeddingDim, setEmbeddingDim] = useState<number>(768);
  const [layersNum, setLayersNum] = useState<number>(6);
  const [inspectedLayer, setInspectedLayer] = useState<number>(3);
  const [temperature, setTemperature] = useState<number>(1.0);

  const selectedPrompt = PRESET_PROMPTS[promptIdx];
  const seqLen = selectedPrompt.tokenIds.length;
  const vocabSize = MINI_VOCAB.length;

  // Keep inspectedLayer within bounds if layersNum shrinks
  const currentLayer = Math.min(inspectedLayer, layersNum);

  // Stage 1: Token embeddings + positional encodings
  const embeddedTokens = useMemo(() => {
    return selectedPrompt.tokenIds.map((id, pos) => {
      const item = MINI_VOCAB[id];
      const pe = getPositionalEncoding(pos);
      const combined: [number, number, number, number] = [
        Number((item.baseVec[0] + pe[0]).toFixed(2)),
        Number((item.baseVec[1] + pe[1]).toFixed(2)),
        Number((item.baseVec[2] + pe[2]).toFixed(2)),
        Number((item.baseVec[3] + pe[3]).toFixed(2)),
      ];
      return { pos, id, token: item.token, baseVec: item.baseVec, pe, combined };
    });
  }, [selectedPrompt]);

  // Stage 2: Evolved vectors at currentLayer
  const layerVectors = useMemo(() => {
    return embeddedTokens.map((t) => ({
      ...t,
      evolved: evolveVector(t.combined, currentLayer),
    }));
  }, [embeddedTokens, currentLayer]);

  // Stage 3: Final layer last token -> Linear projection (logits) -> Softmax
  const predictions = useMemo(() => {
    const lastToken = embeddedTokens[embeddedTokens.length - 1];
    const finalVec = evolveVector(lastToken.combined, layersNum);

    // Dot-product style projection against vocab vectors to produce realistic logits
    const rawLogits = MINI_VOCAB.map((item) => {
      let score =
        finalVec[0] * item.baseVec[0] +
        finalVec[1] * item.baseVec[1] +
        finalVec[2] * item.baseVec[2] +
        finalVec[3] * item.baseVec[3];

      // Bias contextual next-token completions ("on the" -> "mat"/"rug", "sat on" -> "the")
      if (lastToken.token === "the" && (item.token === "mat" || item.token === "rug")) {
        score += item.token === "mat" ? 1.85 : 1.35;
      } else if (lastToken.token === "on" && item.token === "the") {
        score += 1.9;
      }

      return { id: item.id, token: item.token, logit: Number(score.toFixed(2)) };
    });

    // Softmax with temperature
    const scaled = rawLogits.map((r) => r.logit / temperature);
    const maxVal = Math.max(...scaled);
    const exps = scaled.map((v) => Math.exp(v - maxVal));
    const sumExp = exps.reduce((a, b) => a + b, 0);

    const probs = rawLogits
      .map((r, idx) => ({
        ...r,
        prob: exps[idx] / sumExp,
      }))
      .sort((a, b) => b.prob - a.prob);

    return { lastToken, finalVec, probs };
  }, [embeddedTokens, layersNum, temperature]);

  const topPrediction = predictions.probs[0];

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
            Course 5 · Lesson 2 · Putting Everything Together
          </p>
          <h2 className="text-2xl font-bold text-slate-900 mt-1">
            End-to-End Transformer Pipeline Explorer
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Trace how raw text flows through Tokenization &amp; Embeddings, stacked Transformer
            Blocks, and the Linear + Softmax prediction head.
          </p>
        </div>

        {/* Stage Switcher */}
        <div className="inline-flex rounded-lg bg-slate-100 p-1 border border-slate-200 self-start">
          {(
            [
              { id: "tokenize", label: "1. Embed" },
              { id: "layers", label: "2. Layers" },
              { id: "predict", label: "3. Predict" },
            ] as const
          ).map((stage) => (
            <button
              key={stage.id}
              type="button"
              onClick={() => setActiveStage(stage.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition ${
                activeStage === stage.id
                  ? "bg-indigo-600 text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {stage.label}
            </button>
          ))}
        </div>
      </div>

      {/* Global Model Shape & Prompt Bar */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <label className="space-y-1 sm:col-span-2">
            <span className="text-xs font-semibold text-slate-600 block">Input Sequence</span>
            <select
              value={promptIdx}
              onChange={(e) => setPromptIdx(Number(e.target.value))}
              className="w-full text-xs font-mono bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {PRESET_PROMPTS.map((p, idx) => (
                <option key={p.label} value={idx}>
                  {p.label} ({p.tokenIds.length} tokens)
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1">
            <span className="text-xs font-semibold text-slate-600 block">batch_size (B)</span>
            <select
              value={batchSize}
              onChange={(e) => setBatchSize(Number(e.target.value))}
              className="w-full text-xs font-mono bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {[1, 4, 8, 16, 32].map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1">
            <span className="text-xs font-semibold text-slate-600 block">embedding_dim (D)</span>
            <select
              value={embeddingDim}
              onChange={(e) => setEmbeddingDim(Number(e.target.value))}
              className="w-full text-xs font-mono bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {[128, 256, 512, 768].map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </label>
        </div>

        {/* Pipeline Shape Ribbon */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200 text-[11px] font-mono">
          <span className="px-2 py-0.5 rounded bg-sky-100 text-sky-800 border border-sky-200">
            Token IDs: [{batchSize}, {seqLen}]
          </span>
          <span className="text-slate-400">→</span>
          <span className="px-2 py-0.5 rounded bg-indigo-100 text-indigo-800 border border-indigo-200">
            Embed + Pos: [{batchSize}, {seqLen}, {embeddingDim}]
          </span>
          <span className="text-slate-400">→</span>
          <span className="px-2 py-0.5 rounded bg-indigo-100 text-indigo-800 border border-indigo-200">
            {layersNum}× Blocks: [{batchSize}, {seqLen}, {embeddingDim}]
          </span>
          <span className="text-slate-400">→</span>
          <span className="px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-200">
            Logits / Softmax: [{batchSize}, {seqLen}, {vocabSize}]
          </span>
        </div>
      </div>

      {/* STAGE 1: TOKENIZATION & EMBEDDING */}
      {activeStage === "tokenize" && (
        <div className="space-y-4">
          <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                Stage 1 · Tokenization + Embedding + Positional Encoding
              </span>
              <span className="text-xs font-mono text-emerald-400">
                Output Shape: [{batchSize}, {seqLen}, {embeddingDim}]
              </span>
            </div>

            <div className="space-y-2">
              {embeddedTokens.map((t) => (
                <div
                  key={t.pos}
                  className="grid grid-cols-1 md:grid-cols-12 gap-2 items-center bg-slate-800/70 border border-slate-700/80 rounded-lg p-2.5 text-xs font-mono"
                >
                  <div className="md:col-span-3 flex items-center gap-2">
                    <span className="px-1.5 py-0.5 rounded bg-slate-700 text-slate-300 text-[10px]">
                      pos {t.pos}
                    </span>
                    <span className="font-bold text-sky-300">&quot;{t.token}&quot;</span>
                    <span className="text-slate-400">→ ID {t.id}</span>
                  </div>
                  <div className="md:col-span-3 text-[11px] text-slate-300">
                    emb: [{t.baseVec.join(", ")}]
                  </div>
                  <div className="md:col-span-3 text-[11px] text-amber-300">
                    + pos: [{t.pe.join(", ")}]
                  </div>
                  <div className="md:col-span-3 text-[11px] text-emerald-400 font-semibold">
                    = [{t.combined.join(", ")}]
                  </div>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-400">
              Showing a 4-dim slice of each {embeddingDim}-dim vector. Positional encodings inject
              token order before entering the first Transformer Block.
            </p>
          </div>
        </div>
      )}

      {/* STAGE 2: LAYER PROCESSING */}
      {activeStage === "layers" && (
        <div className="space-y-4">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="space-y-1">
              <span className="text-xs font-semibold text-slate-600 flex justify-between">
                <span>Total Stacked Layers (layers_num)</span>
                <span className="font-mono text-indigo-600">{layersNum}</span>
              </span>
              <input
                type="range"
                min={1}
                max={12}
                value={layersNum}
                onChange={(e) => setLayersNum(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </label>

            <label className="space-y-1">
              <span className="text-xs font-semibold text-slate-600 flex justify-between">
                <span>Inspect Output After Layer</span>
                <span className="font-mono text-emerald-700">
                  {currentLayer === 0 ? "0 (Input)" : `Layer ${currentLayer} / ${layersNum}`}
                </span>
              </span>
              <input
                type="range"
                min={0}
                max={layersNum}
                value={currentLayer}
                onChange={(e) => setInspectedLayer(Number(e.target.value))}
                className="w-full accent-emerald-600"
              />
            </label>
          </div>

          <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                Stage 2 · Sequential Layer Processing (Shape Consistency)
              </span>
              <span className="text-xs font-mono text-emerald-400">
                Shape Unchanged: [{batchSize}, {seqLen}, {embeddingDim}]
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {layerVectors.map((t) => (
                <div
                  key={t.pos}
                  className="bg-slate-800/80 border border-slate-700 rounded-lg p-3 space-y-1.5 font-mono text-xs"
                >
                  <div className="flex justify-between">
                    <span className="text-sky-300 font-bold">
                      pos {t.pos}: &quot;{t.token}&quot;
                    </span>
                    <span className="text-[11px] text-slate-400">
                      Layer {currentLayer}
                    </span>
                  </div>
                  <div className="text-[11px] text-slate-400">
                    In: [{t.combined.join(", ")}]
                  </div>
                  <div className="text-[11px] text-emerald-400 font-semibold">
                    Out: [{t.evolved.join(", ")}]
                  </div>
                </div>
              ))}
            </div>

            <p className="text-xs text-slate-300">
              Notice that every block preserves the exact tensor shape{" "}
              <code className="font-mono text-emerald-300">
                [{batchSize}, {seqLen}, {embeddingDim}]
              </code>
              , while attention and feedforward sublayers progressively enrich each token&apos;s
              contextual values.
            </p>
          </div>
        </div>
      )}

      {/* STAGE 3: PREDICTION & OUTPUT */}
      {activeStage === "predict" && (
        <div className="space-y-4">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold text-slate-800">
                Next-Token Prediction for Final Position (&quot;{predictions.lastToken.token}&quot;)
              </h3>
              <p className="text-xs text-slate-600">
                Linear layer maps <code className="font-mono">{embeddingDim}</code> →{" "}
                <code className="font-mono">vocab_size ({vocabSize})</code> logits, then Softmax
                converts scores to probabilities summing to 1.00.
              </p>
            </div>

            <label className="min-w-[180px] space-y-1">
              <span className="text-xs font-semibold text-slate-600 flex justify-between">
                <span>Softmax Temp</span>
                <span className="font-mono text-indigo-600">{temperature.toFixed(1)}</span>
              </span>
              <input
                type="range"
                min={0.3}
                max={2.0}
                step={0.1}
                value={temperature}
                onChange={(e) => setTemperature(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </label>
          </div>

          <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                Stage 3 · Linear Logits → Softmax Probabilities
              </span>
              <span className="text-xs font-mono text-emerald-400">
                Top Prediction: &quot;{topPrediction.token}&quot; (
                {(topPrediction.prob * 100).toFixed(1)}%)
              </span>
            </div>

            <div className="space-y-2">
              {predictions.probs.map((item, idx) => {
                const pct = item.prob * 100;
                const isTop = idx === 0;
                return (
                  <div key={item.id} className="space-y-1">
                    <div className="flex justify-between text-xs font-mono">
                      <span className={isTop ? "text-emerald-400 font-bold" : "text-slate-200"}>
                        ID {item.id} · &quot;{item.token}&quot; {isTop ? "★" : ""}
                      </span>
                      <span className="text-slate-400">
                        logit:{" "}
                        <span className="text-amber-300">{item.logit.toFixed(2)}</span> · prob:{" "}
                        <span className={isTop ? "text-emerald-400 font-bold" : "text-sky-300"}>
                          {pct.toFixed(1)}%
                        </span>
                      </span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${
                          isTop ? "bg-emerald-400" : "bg-indigo-500"
                        }`}
                        style={{ width: `${Math.max(1.5, pct)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-2 border-t border-slate-800 flex justify-between text-[11px] font-mono text-slate-400">
              <span>Sum of Softmax Probabilities:</span>
              <span className="text-emerald-400 font-semibold">
                {predictions.probs.reduce((acc, p) => acc + p.prob, 0).toFixed(2)} (100.0%)
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default PuttingEverythingTogether;