import React, { useMemo, useState } from "react";

type MatrixView = "weights" | "scaled" | "raw";
type HeadId = "head1" | "head2";

interface SentencePreset {
  id: string;
  label: string;
  tokens: string[];
  // 4-dim base embeddings per token
  embeddings: number[][];
}

const PRESETS: SentencePreset[] = [
  {
    id: "pronoun",
    label: "Pronoun Resolution",
    tokens: ["The", "cat", "chased", "it"],
    embeddings: [
      [0.2, 0.1, 0.8, 0.1],
      [0.9, 0.8, 0.1, 0.2],
      [0.3, 0.7, 0.2, 0.9],
      [0.85, 0.75, 0.15, 0.3],
    ],
  },
  {
    id: "context",
    label: "Word Disambiguation",
    tokens: ["river", "bank", "was", "wet"],
    embeddings: [
      [0.9, 0.2, 0.85, 0.1],
      [0.6, 0.5, 0.7, 0.4],
      [0.1, 0.3, 0.2, 0.8],
      [0.85, 0.15, 0.9, 0.2],
    ],
  },
];

// Two different attention heads (different W_Q, W_K, W_V projection matrices)
const HEAD_PARAMS: Record<
  HeadId,
  {
    name: string;
    focus: string;
    Wq: number[][];
    Wk: number[][];
    Wv: number[][];
  }
> = {
  head1: {
    name: "Head 1 (Semantic Similarity)",
    focus: "Emphasizes entity & topic overlap across dimensions 0 and 2.",
    Wq: [
      [1.4, 0.2, 0.1, 0.0],
      [0.1, 1.1, 0.2, 0.0],
      [0.2, 0.0, 1.3, 0.1],
      [0.0, 0.1, 0.1, 0.6],
    ],
    Wk: [
      [1.3, 0.1, 0.2, 0.0],
      [0.2, 1.0, 0.1, 0.0],
      [0.1, 0.0, 1.4, 0.1],
      [0.0, 0.1, 0.0, 0.5],
    ],
    Wv: [
      [1.0, 0.1, 0.0, 0.2],
      [0.0, 1.0, 0.2, 0.0],
      [0.2, 0.0, 1.0, 0.1],
      [0.1, 0.2, 0.0, 1.0],
    ],
  },
  head2: {
    name: "Head 2 (Action & Syntax)",
    focus: "Focuses more strongly on verb/action features in dimensions 1 and 3.",
    Wq: [
      [0.4, 0.1, 0.0, 0.2],
      [0.1, 1.5, 0.0, 0.3],
      [0.0, 0.2, 0.5, 0.1],
      [0.2, 0.3, 0.1, 1.6],
    ],
    Wk: [
      [0.5, 0.0, 0.1, 0.1],
      [0.1, 1.4, 0.1, 0.3],
      [0.1, 0.1, 0.4, 0.2],
      [0.1, 0.4, 0.0, 1.5],
    ],
    Wv: [
      [0.8, 0.3, 0.1, 0.0],
      [0.2, 0.9, 0.0, 0.3],
      [0.0, 0.1, 0.8, 0.2],
      [0.1, 0.3, 0.2, 0.9],
    ],
  },
};

function matMul(A: number[][], B: number[][]): number[][] {
  const rows = A.length;
  const cols = B[0].length;
  const inner = B.length;
  return Array.from({ length: rows }, (_, i) =>
    Array.from({ length: cols }, (_, j) => {
      let sum = 0;
      for (let k = 0; k < inner; k++) {
        sum += A[i][k] * B[k][j];
      }
      return sum;
    })
  );
}

function transpose(M: number[][]): number[][] {
  return M[0].map((_, colIdx) => M.map((row) => row[colIdx]));
}

function softmaxRow(row: number[]): number[] {
  const maxVal = Math.max(...row);
  const exps = row.map((v) => Math.exp(v - maxVal));
  const sum = exps.reduce((a, b) => a + b, 0);
  return exps.map((e) => e / sum);
}

export const CalculatingAttentionPlayground: React.FC = () => {
  const [presetId, setPresetId] = useState<string>("pronoun");
  const [headId, setHeadId] = useState<HeadId>("head1");
  const [useScaling, setUseScaling] = useState<boolean>(true);
  const [matrixView, setMatrixView] = useState<MatrixView>("weights");
  const [selectedQueryIdx, setSelectedQueryIdx] = useState<number>(3);

  const preset = useMemo(
    () => PRESETS.find((p) => p.id === presetId) ?? PRESETS[0],
    [presetId]
  );
  const head = HEAD_PARAMS[headId];
  const dK = preset.embeddings[0].length; // 4
  const scaleFactor = Math.sqrt(dK); // 2.0

  // Full Attention Pipeline: Q, K, V -> QK^T -> (/ sqrt(d_k)) -> Softmax -> Weights @ V
  const attention = useMemo(() => {
    const X = preset.embeddings;
    const Q = matMul(X, head.Wq);
    const K = matMul(X, head.Wk);
    const V = matMul(X, head.Wv);

    const rawScores = matMul(Q, transpose(K));
    const scaledScores = rawScores.map((row) =>
      row.map((val) => (useScaling ? val / scaleFactor : val))
    );
    const weights = scaledScores.map((row) => softmaxRow(row));
    const output = matMul(weights, V);

    return { Q, K, V, rawScores, scaledScores, weights, output };
  }, [preset, head, useScaling, scaleFactor]);

  const safeQueryIdx = Math.min(selectedQueryIdx, preset.tokens.length - 1);
  const activeWeights = attention.weights[safeQueryIdx];
  const activeRaw = attention.rawScores[safeQueryIdx];
  const activeScaled = attention.scaledScores[safeQueryIdx];
  const activeOutput = attention.output[safeQueryIdx];

  const activeMatrix =
    matrixView === "weights"
      ? attention.weights
      : matrixView === "scaled"
      ? attention.scaledScores
      : attention.rawScores;

  const cellStyle = (val: number) => {
    if (matrixView === "weights") {
      if (val >= 0.4) return "bg-indigo-600 text-white font-bold";
      if (val >= 0.25) return "bg-indigo-400 text-white font-semibold";
      if (val >= 0.15) return "bg-indigo-100 text-indigo-900";
      return "bg-slate-100 text-slate-600";
    }
    if (val >= 2.5) return "bg-amber-500 text-white font-bold";
    if (val >= 1.2) return "bg-amber-200 text-amber-950 font-semibold";
    return "bg-slate-100 text-slate-700";
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
          Course 5 · Lesson 2 · Calculating Attention
        </p>
        <h2 className="text-2xl font-bold text-slate-900">
          Scaled Dot-Product &amp; Multi-Head Attention Playground
        </h2>
        <p className="text-sm text-slate-600">
          Trace how embeddings project into{" "}
          <code className="px-1.5 py-0.5 bg-slate-100 rounded text-indigo-700 font-mono text-xs">
            Q, K, V
          </code>
          , compute similarity via{" "}
          <code className="px-1.5 py-0.5 bg-slate-100 rounded text-indigo-700 font-mono text-xs">
            softmax(QKᵀ / √d_k)
          </code>
          , and blend Value vectors into context-aware embeddings.
        </p>
      </div>

      {/* Section 1: Controls */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {/* Sentence Preset */}
          <div className="bg-white border border-slate-200 rounded-lg p-3 space-y-2">
            <span className="text-xs font-bold text-slate-700 block">
              1. Input Sequence
            </span>
            <div className="flex flex-col gap-1.5">
              {PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setPresetId(p.id);
                    setSelectedQueryIdx(p.tokens.length - 1);
                  }}
                  className={`px-2.5 py-1.5 rounded-md text-xs font-semibold text-left transition ${
                    presetId === p.id
                      ? "bg-indigo-600 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>

          {/* Multi-Head Selector */}
          <div className="bg-white border border-slate-200 rounded-lg p-3 space-y-2">
            <span className="text-xs font-bold text-slate-700 block">
              2. Attention Head (W_Q, W_K, W_V)
            </span>
            <div className="flex flex-col gap-1.5">
              {(Object.keys(HEAD_PARAMS) as HeadId[]).map((id) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setHeadId(id)}
                  className={`px-2.5 py-1.5 rounded-md text-xs font-semibold text-left transition ${
                    headId === id
                      ? "bg-indigo-600 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {HEAD_PARAMS[id].name}
                </button>
              ))}
            </div>
          </div>

          {/* Scaling Toggle */}
          <div className="bg-white border border-slate-200 rounded-lg p-3 flex flex-col justify-between gap-2">
            <label className="flex items-center justify-between text-xs cursor-pointer">
              <span className="font-bold text-slate-700">
                Divide by √d_k ({scaleFactor.toFixed(1)})
              </span>
              <input
                type="checkbox"
                checked={useScaling}
                onChange={(e) => setUseScaling(e.target.checked)}
                className="w-4 h-4 accent-indigo-600"
              />
            </label>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              {useScaling
                ? "Scaling keeps dot products moderate so Softmax doesn't saturate."
                : "Unscaled! Larger dot products push Softmax toward sharper extremes."}
            </p>
          </div>
        </div>

        <p className="text-xs text-slate-600">
          <span className="font-bold text-indigo-700">{head.name}:</span>{" "}
          {head.focus}
        </p>
      </div>

      {/* Section 2: Attention Matrix Heatmap */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-slate-800">
              Attention Matrix (Click a Query Row to Inspect)
            </h3>
            <p className="text-xs text-slate-500">
              Rows = Queries (<code className="font-mono">Q</code>) asking for context · Columns = Keys (<code className="font-mono">K</code>) providing matches.
            </p>
          </div>

          <div className="inline-flex rounded-lg bg-slate-200/80 p-1">
            {(
              [
                ["weights", "Softmax Weights"],
                ["scaled", "Scaled Scores"],
                ["raw", "Raw QKᵀ"],
              ] as [MatrixView, string][]
            ).map(([view, label]) => (
              <button
                key={view}
                type="button"
                onClick={() => setMatrixView(view)}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold transition ${
                  matrixView === view
                    ? "bg-white text-indigo-700 shadow-sm"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs font-mono border-separate border-spacing-1.5">
            <thead>
              <tr>
                <th className="text-left text-slate-400 font-semibold p-1">
                  Q \ K
                </th>
                {preset.tokens.map((tok, colIdx) => (
                  <th
                    key={colIdx}
                    className="text-center text-sky-800 font-bold bg-sky-50 border border-sky-200 rounded-md py-1.5 px-2"
                  >
                    {tok}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {preset.tokens.map((tok, rowIdx) => {
                const isSelected = rowIdx === safeQueryIdx;
                return (
                  <tr
                    key={rowIdx}
                    onClick={() => setSelectedQueryIdx(rowIdx)}
                    className="cursor-pointer"
                  >
                    <td
                      className={`py-1.5 px-2 rounded-md font-bold border transition ${
                        isSelected
                          ? "bg-indigo-600 text-white border-indigo-600"
                          : "bg-white text-slate-800 border-slate-200 hover:border-indigo-300"
                      }`}
                    >
                      {tok}
                    </td>
                    {activeMatrix[rowIdx].map((val, colIdx) => (
                      <td
                        key={colIdx}
                        className={`text-center py-2 px-2 rounded-md transition ${cellStyle(
                          val
                        )} ${
                          isSelected ? "ring-2 ring-indigo-300" : "opacity-85"
                        }`}
                      >
                        {matrixView === "weights"
                          ? `${(val * 100).toFixed(1)}%`
                          : val.toFixed(2)}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Section 3: Selected Query Breakdown (Weighted Sum of V) */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-slate-800">
            Updating Embedding for Query{" "}
            <span className="font-mono text-indigo-700">
              &quot;{preset.tokens[safeQueryIdx]}&quot;
            </span>
          </h3>
          <span className="text-xs font-mono text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full font-semibold">
            Σ weights ={" "}
            {activeWeights.reduce((a, b) => a + b, 0).toFixed(2)}
          </span>
        </div>

        <div className="space-y-2">
          {preset.tokens.map((tok, idx) => {
            const w = activeWeights[idx];
            return (
              <div
                key={idx}
                className="bg-white border border-slate-200 rounded-lg p-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs font-mono"
              >
                <div className="flex items-center gap-2 min-w-[160px]">
                  <span className="font-bold text-sky-800 w-16">
                    &quot;{tok}&quot;
                  </span>
                  <span className="text-slate-400">
                    raw {activeRaw[idx].toFixed(2)}
                    {useScaling ? ` → ${activeScaled[idx].toFixed(2)}` : ""}
                  </span>
                </div>
                <div className="flex-1 h-2.5 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-indigo-600 rounded-full transition-all duration-200"
                    style={{ width: `${Math.max(w * 100, 1)}%` }}
                  />
                </div>
                <span className="font-bold text-indigo-700 w-24 text-right">
                  {(w * 100).toFixed(1)}% × V[{idx}]
                </span>
              </div>
            );
          })}
        </div>

        <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 font-mono text-xs flex flex-wrap items-center justify-between gap-2">
          <span className="font-bold text-emerald-900">
            Updated Embedding (Weights @ V)[{safeQueryIdx}]:
          </span>
          <span className="text-emerald-800 bg-white px-2.5 py-1 rounded border border-emerald-200">
            [{activeOutput.map((v) => v.toFixed(2)).join(", ")}]
          </span>
        </div>
      </div>

      {/* Section 4: Dark PyTorch Console */}
      <div className="bg-slate-900 text-slate-100 rounded-xl p-4 font-mono text-xs space-y-1.5 overflow-x-auto">
        <div className="flex items-center justify-between border-b border-slate-700 pb-2 mb-1">
          <span className="text-slate-400 uppercase tracking-wider text-[10px] font-bold">
            PyTorch Scaled Dot-Product Attention
          </span>
          <span className="text-emerald-400 text-[11px]">
            seq_len={preset.tokens.length}, d_k={dK}
          </span>
        </div>
        <div className="text-slate-300">
          <span className="text-indigo-400">scores</span> = Q @ K.transpose(-2,
          -1)
          {useScaling && (
            <span className="text-amber-300"> / math.sqrt({dK})</span>
          )}
        </div>
        <div className="text-slate-300">
          <span className="text-indigo-400">weights</span> =
          torch.softmax(scores, dim=<span className="text-sky-300">-1</span>)
        </div>
        <div className="text-slate-300">
          <span className="text-indigo-400">out</span> = weights @ V{" "}
          <span className="text-slate-500">
            # shape: ({preset.tokens.length}, {dK})
          </span>
        </div>
        <div className="pt-1 text-emerald-300">
          # weights[{safeQueryIdx}] ({preset.tokens[safeQueryIdx]}): [
          {activeWeights.map((w) => w.toFixed(3)).join(", ")}]
        </div>
      </div>
    </div>
  );
};

export default CalculatingAttentionPlayground;