import React, { useMemo, useState } from "react";

type PosEncodingMode = "learned" | "sinusoidal";

interface PresetSentence {
  id: string;
  label: string;
  tokens: string[];
}

const PRESETS: PresetSentence[] = [
  {
    id: "repeated",
    label: "Repeated Word Demo",
    tokens: ["the", "cat", "sat", "on", "the", "mat"],
  },
  {
    id: "order",
    label: "Word Order Matters",
    tokens: ["dog", "bites", "man", "vs", "man", "bites", "dog"],
  },
  {
    id: "pytorch",
    label: "Transformer Input",
    tokens: ["pytorch", "builds", "transformer", "models"],
  },
];

// Deterministic pseudo-random vector in [-1, 1] for a given seed
function seededVector(seed: number, dim: number): number[] {
  const vec: number[] = [];
  let s = (seed + 1) * 9301 + 49297;
  for (let i = 0; i < dim; i++) {
    s = (s * 16807) % 2147483647;
    const val = ((s % 2000) / 1000) - 1; // [-1, 1]
    vec.push(Number(val.toFixed(2)));
  }
  return vec;
}

// Standard Transformer sinusoidal positional encoding
function sinusoidalVector(pos: number, dim: number): number[] {
  const vec: number[] = [];
  for (let i = 0; i < dim; i++) {
    const angle = pos / Math.pow(10000, (2 * Math.floor(i / 2)) / dim);
    const val = i % 2 === 0 ? Math.sin(angle) : Math.cos(angle);
    vec.push(Number(val.toFixed(2)));
  }
  return vec;
}

// Color cell background based on value in [-2, 2]
function valueToBg(val: number): string {
  if (val >= 0.75) return "bg-indigo-600 text-white";
  if (val >= 0.25) return "bg-indigo-400 text-white";
  if (val >= -0.25) return "bg-slate-200 text-slate-800";
  if (val >= -0.75) return "bg-sky-300 text-slate-900";
  return "bg-sky-600 text-white";
}

export const EmbeddingsAndPositionalLayers: React.FC = () => {
  const [selectedPreset, setSelectedPreset] = useState<string>("repeated");
  const [inputText, setInputText] = useState<string>(
    PRESETS[0].tokens.join(" ")
  );
  const [embDim, setEmbDim] = useState<number>(6);
  const [posMode, setPosMode] = useState<PosEncodingMode>("learned");
  const [selectedPos, setSelectedPos] = useState<number>(0);

  // Tokenize by whitespace (max 8 tokens for clean visualization)
  const tokens = useMemo(() => {
    const cleaned = inputText
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 8);
    return cleaned.length > 0 ? cleaned : ["the"];
  }, [inputText]);

  // Build vocabulary & token IDs
  const { vocab, tokenToId, tokenIds } = useMemo(() => {
    const unique = Array.from(new Set(tokens));
    const map = new Map<string, number>();
    unique.forEach((word, idx) => map.set(word, idx));
    const ids = tokens.map((w) => map.get(w) as number);
    return { vocab: unique, tokenToId: map, tokenIds: ids };
  }, [tokens]);

  // Compute word embeddings, positional encodings, and combined vectors
  const rows = useMemo(() => {
    return tokens.map((word, pos) => {
      const tokenId = tokenToId.get(word) as number;
      // Same tokenId ALWAYS produces the exact same word embedding
      const wordEmb = seededVector(tokenId * 37 + 11, embDim);
      const posEnc =
        posMode === "learned"
          ? seededVector(pos * 101 + 503, embDim)
          : sinusoidalVector(pos, embDim);
      const combined = wordEmb.map((v, i) =>
        Number((v + posEnc[i]).toFixed(2))
      );
      return { pos, word, tokenId, wordEmb, posEnc, combined };
    });
  }, [tokens, tokenToId, embDim, posMode]);

  const safeSelectedPos = Math.min(selectedPos, rows.length - 1);
  const activeRow = rows[safeSelectedPos];

  // Find duplicate occurrences of the currently selected word
  const matchingPositions = useMemo(() => {
    if (!activeRow) return [];
    return rows
      .filter((r) => r.tokenId === activeRow.tokenId)
      .map((r) => r.pos);
  }, [rows, activeRow]);

  const handlePresetClick = (preset: PresetSentence) => {
    setSelectedPreset(preset.id);
    setInputText(preset.tokens.join(" "));
    setSelectedPos(0);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
          Course 5 · Lesson 2 · Embeddings &amp; Positional Layers
        </p>
        <h2 className="text-2xl font-bold text-slate-900">
          Word Embeddings + Positional Encoding Playground
        </h2>
        <p className="text-sm text-slate-600">
          See how <code className="px-1.5 py-0.5 bg-slate-100 rounded text-indigo-700 font-mono text-xs">nn.Embedding</code> maps token IDs to vectors, and why adding{" "}
          <span className="font-semibold text-slate-800">positional encoding</span> is essential for Transformers to understand word order.
        </p>
      </div>

      {/* Controls */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold text-slate-700">
            1. Input Sequence (up to 8 tokens)
          </span>
          <div className="flex flex-wrap gap-1.5">
            {PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => handlePresetClick(preset)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition ${
                  selectedPreset === preset.id
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "bg-white text-slate-700 border border-slate-200 hover:border-indigo-300"
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <input
          type="text"
          value={inputText}
          onChange={(e) => {
            setSelectedPreset("custom");
            setInputText(e.target.value);
          }}
          className="w-full px-3 py-2 text-sm font-mono bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          placeholder="Type words separated by spaces..."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Embedding Dimension Slider */}
          <div className="bg-white border border-slate-200 rounded-lg p-3 space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700 font-mono">
                embedding_dim
              </span>
              <span className="font-mono font-bold text-indigo-700">
                {embDim}
              </span>
            </div>
            <input
              type="range"
              min={4}
              max={8}
              step={2}
              value={embDim}
              onChange={(e) => setEmbDim(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-mono">
              <span>4 (compact)</span>
              <span>6</span>
              <span>8 (e.g. 75 in lesson)</span>
            </div>
          </div>

          {/* Positional Encoding Mode */}
          <div className="bg-white border border-slate-200 rounded-lg p-3 space-y-2">
            <span className="text-xs font-semibold text-slate-700 block">
              Positional Encoding Type
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => setPosMode("learned")}
                className={`px-2.5 py-1.5 rounded-md text-xs font-semibold transition ${
                  posMode === "learned"
                    ? "bg-indigo-600 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                Learned (Ours)
              </button>
              <button
                type="button"
                onClick={() => setPosMode("sinusoidal")}
                className={`px-2.5 py-1.5 rounded-md text-xs font-semibold transition ${
                  posMode === "sinusoidal"
                    ? "bg-indigo-600 text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                Fixed (Sin/Cos)
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Token Selector */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-800">
            2. Click a Token to Inspect Its Vectors
          </h3>
          <span className="text-xs font-mono text-slate-500">
            vocab_size = {vocab.length} · seq_len = {tokens.length}
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          {rows.map((row) => {
            const isSelected = row.pos === safeSelectedPos;
            const isSameWord =
              activeRow && row.tokenId === activeRow.tokenId && !isSelected;
            return (
              <button
                key={row.pos}
                type="button"
                onClick={() => setSelectedPos(row.pos)}
                className={`flex flex-col items-center px-3 py-2 rounded-lg border font-mono text-xs transition ${
                  isSelected
                    ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                    : isSameWord
                    ? "bg-amber-50 text-amber-900 border-amber-300 ring-1 ring-amber-300"
                    : "bg-slate-50 text-slate-800 border-slate-200 hover:border-indigo-300"
                }`}
              >
                <span className="text-[10px] opacity-75">pos {row.pos}</span>
                <span className="font-bold text-sm">{row.word}</span>
                <span
                  className={`text-[10px] mt-0.5 px-1.5 rounded ${
                    isSelected
                      ? "bg-indigo-500 text-white"
                      : "bg-white text-slate-500 border border-slate-200"
                  }`}
                >
                  id: {row.tokenId}
                </span>
              </button>
            );
          })}
        </div>

        {matchingPositions.length > 1 && activeRow && (
          <div className="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900">
            <span className="font-bold">Key Insight:</span> The token{" "}
            <code className="font-mono font-bold">&quot;{activeRow.word}&quot;</code>{" "}
            (ID <code className="font-mono">{activeRow.tokenId}</code>) appears at
            positions{" "}
            <code className="font-mono font-bold">
              {matchingPositions.join(" and ")}
            </code>
            . Both positions get the{" "}
            <span className="font-semibold">exact same Word Embedding</span>,
            but adding{" "}
            <span className="font-semibold">Positional Encoding</span> gives
            each position a unique final vector.
          </div>
        )}
      </div>

      {/* Vector Addition Breakdown for Selected Token */}
      {activeRow && (
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
          <h3 className="text-sm font-bold text-slate-800">
            3. Vector Addition for{" "}
            <span className="font-mono text-indigo-700">
              &quot;{activeRow.word}&quot;
            </span>{" "}
            (pos={activeRow.pos}, id={activeRow.tokenId})
          </h3>

          <div className="space-y-2.5 font-mono text-xs">
            {/* Word Embedding Row */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <span className="sm:w-40 shrink-0 font-semibold text-sky-800">
                Word Embedding
              </span>
              <div className="flex flex-wrap gap-1.5">
                {activeRow.wordEmb.map((val, i) => (
                  <span
                    key={i}
                    className={`w-12 text-center py-1 rounded font-semibold ${valueToBg(
                      val
                    )}`}
                  >
                    {val.toFixed(2)}
                  </span>
                ))}
              </div>
            </div>

            <div className="sm:pl-40 text-slate-400 font-bold">+ (element-wise)</div>

            {/* Positional Encoding Row */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <span className="sm:w-40 shrink-0 font-semibold text-amber-800">
                Positional Enc [{activeRow.pos}]
              </span>
              <div className="flex flex-wrap gap-1.5">
                {activeRow.posEnc.map((val, i) => (
                  <span
                    key={i}
                    className={`w-12 text-center py-1 rounded font-semibold ${valueToBg(
                      val
                    )}`}
                  >
                    {val.toFixed(2)}
                  </span>
                ))}
              </div>
            </div>

            <div className="sm:pl-40 text-slate-400 font-bold">=</div>

            {/* Combined Output Row */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <span className="sm:w-40 shrink-0 font-semibold text-emerald-800">
                Transformer Input
              </span>
              <div className="flex flex-wrap gap-1.5">
                {activeRow.combined.map((val, i) => (
                  <span
                    key={i}
                    className="w-12 text-center py-1 rounded font-bold bg-emerald-600 text-white"
                  >
                    {val.toFixed(2)}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Dark Console Preview */}
      <div className="bg-slate-900 text-slate-100 rounded-xl p-4 font-mono text-xs space-y-1.5 overflow-x-auto">
        <div className="flex items-center justify-between border-b border-slate-700 pb-2 mb-1">
          <span className="text-slate-400 uppercase tracking-wider text-[10px] font-bold">
            PyTorch Implementation Preview
          </span>
          <span className="text-emerald-400 text-[11px]">
            output.shape == torch.Size([1, {tokens.length}, {embDim}])
          </span>
        </div>
        <div className="text-slate-300">
          <span className="text-indigo-400">token_emb</span> = nn.Embedding(
          <span className="text-sky-300">num_embeddings={vocab.length}</span>,{" "}
          <span className="text-sky-300">embedding_dim={embDim}</span>)
        </div>
        <div className="text-slate-300">
          <span className="text-indigo-400">token_ids</span> = torch.tensor([[
          <span className="text-amber-300">{tokenIds.join(", ")}</span>]])
        </div>
        <div className="text-slate-300">
          <span className="text-indigo-400">x</span> = token_emb(token_ids) +{" "}
          <span className="text-emerald-300">
            {posMode === "learned"
              ? "pos_emb(torch.arange(seq_len))"
              : "sinusoidal_pos_encoding[:seq_len]"}
          </span>
        </div>
      </div>
    </div>
  );
};

export default EmbeddingsAndPositionalLayers;