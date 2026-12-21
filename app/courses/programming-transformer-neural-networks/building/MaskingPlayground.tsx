import React, { useMemo, useState } from "react";

type PipelineStage = "scores" | "masked" | "softmax";

interface SequencePreset {
  id: string;
  label: string;
  tokens: string[];
  rawScores: number[][];
}

const PRESETS: SequencePreset[] = [
  {
    id: "cat",
    label: "The cat sat on mat",
    tokens: ["The", "cat", "sat", "on", "mat"],
    rawScores: [
      [1.4, 0.8, 0.3, 0.2, 0.5],
      [0.9, 1.8, 1.1, 0.3, 1.2],
      [0.4, 1.5, 1.6, 0.9, 1.3],
      [0.3, 0.6, 1.2, 1.5, 1.7],
      [0.5, 1.3, 1.1, 1.4, 1.9],
    ],
  },
  {
    id: "gpt",
    label: "AI predicts next word",
    tokens: ["AI", "predicts", "next", "word"],
    rawScores: [
      [1.6, 1.2, 0.7, 0.9],
      [1.1, 1.7, 1.4, 1.3],
      [0.6, 1.3, 1.8, 1.6],
      [0.8, 1.1, 1.5, 1.9],
    ],
  },
];

function softmaxRow(row: number[]): number[] {
  const finiteVals = row.filter((v) => Number.isFinite(v));
  const maxVal = finiteVals.length > 0 ? Math.max(...finiteVals) : 0;
  const exps = row.map((v) => (Number.isFinite(v) ? Math.exp(v - maxVal) : 0));
  const sum = exps.reduce((a, b) => a + b, 0);
  return exps.map((e) => (sum > 0 ? e / sum : 0));
}

export const MaskingPlayground: React.FC = () => {
  const [presetId, setPresetId] = useState<string>("cat");
  const [maskEnabled, setMaskEnabled] = useState<boolean>(true);
  const [stage, setStage] = useState<PipelineStage>("softmax");
  const [selectedRow, setSelectedRow] = useState<number>(1);

  const preset = useMemo(
    () => PRESETS.find((p) => p.id === presetId) ?? PRESETS[0],
    [presetId]
  );

  const T = preset.tokens.length;
  const safeRow = Math.min(selectedRow, T - 1);

  // Compute masked scores and softmax weights
  const { maskedScores, weights } = useMemo(() => {
    const masked = preset.rawScores.map((row, i) =>
      row.map((val, j) => (maskEnabled && j > i ? -Infinity : val))
    );
    const probs = masked.map((row) => softmaxRow(row));
    return { maskedScores: masked, weights: probs };
  }, [preset, maskEnabled]);

  const activeMatrix =
    stage === "scores"
      ? preset.rawScores
      : stage === "masked"
      ? maskedScores
      : weights;

  const futureLeakMass = useMemo(() => {
    const rowWeights = weights[safeRow];
    return rowWeights
      .filter((_, j) => j > safeRow)
      .reduce((acc, w) => acc + w, 0);
  }, [weights, safeRow]);

  const nextTargetToken =
    safeRow < T - 1 ? `"${preset.tokens[safeRow + 1]}"` : "<EOS>";

  const formatCell = (val: number, isFuture: boolean) => {
    if (stage === "scores") return val.toFixed(2);
    if (stage === "masked") {
      return !Number.isFinite(val) ? "-∞" : val.toFixed(2);
    }
    if (maskEnabled && isFuture) return "0.0%";
    return `${(val * 100).toFixed(1)}%`;
  };

  const getCellClass = (val: number, isFuture: boolean) => {
    if (isFuture) {
      if (maskEnabled) {
        return stage === "scores"
          ? "bg-amber-50 text-amber-800 border border-amber-200"
          : "bg-slate-200/80 text-slate-400 border border-slate-200 line-through";
      }
      // Unmasked future token = cheating / data leakage
      return "bg-rose-100 text-rose-800 border border-rose-300 font-bold";
    }

    if (stage === "softmax") {
      if (val >= 0.4) return "bg-indigo-600 text-white font-bold";
      if (val >= 0.25) return "bg-indigo-400 text-white font-semibold";
      return "bg-indigo-100 text-indigo-900";
    }

    return "bg-sky-50 text-sky-900 border border-sky-200 font-semibold";
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
          Course 5 · Lesson 2 · Masking
        </p>
        <h2 className="text-2xl font-bold text-slate-900">
          Causal Masking &amp; Masked Multi-Head Attention
        </h2>
        <p className="text-sm text-slate-600">
          Prevent the model from &quot;cheating&quot; during next-token prediction by setting future attention scores (above the main diagonal) to{" "}
          <code className="px-1.5 py-0.5 bg-slate-100 rounded text-indigo-700 font-mono text-xs">
            -inf
          </code>{" "}
          right before{" "}
          <code className="px-1.5 py-0.5 bg-slate-100 rounded text-indigo-700 font-mono text-xs">
            softmax
          </code>
          .
        </p>
      </div>

      {/* Controls */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {/* Preset */}
          <div className="bg-white border border-slate-200 rounded-lg p-3 space-y-2">
            <span className="text-xs font-bold text-slate-700 block">
              1. Training Example
            </span>
            <div className="flex flex-col gap-1.5">
              {PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setPresetId(p.id);
                    setSelectedRow(1);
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

          {/* Causal Mask Toggle */}
          <div className="bg-white border border-slate-200 rounded-lg p-3 flex flex-col justify-between gap-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700">
                2. Causal Mask
              </span>
              <span
                className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                  maskEnabled
                    ? "bg-emerald-100 text-emerald-800"
                    : "bg-rose-100 text-rose-800"
                }`}
              >
                {maskEnabled ? "Protected" : "Cheating!"}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setMaskEnabled((prev) => !prev)}
              className={`w-full py-2 px-3 rounded-lg text-xs font-bold transition ${
                maskEnabled
                  ? "bg-emerald-600 text-white hover:bg-emerald-700"
                  : "bg-rose-600 text-white hover:bg-rose-700"
              }`}
            >
              {maskEnabled ? "Mask ON (j > i → -∞)" : "Mask OFF (Future Visible)"}
            </button>
          </div>

          {/* Pipeline Stage */}
          <div className="bg-white border border-slate-200 rounded-lg p-3 space-y-2">
            <span className="text-xs font-bold text-slate-700 block">
              3. Pipeline Step
            </span>
            <div className="flex flex-col gap-1">
              {(
                [
                  ["scores", "1. QKᵀ / √d_k (Scores)"],
                  ["masked", "2. Apply -∞ Mask"],
                  ["softmax", "3. Softmax (e^-∞ = 0)"],
                ] as [PipelineStage, string][]
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setStage(key)}
                  className={`px-2.5 py-1 rounded-md text-xs font-semibold text-left transition ${
                    stage === key
                      ? "bg-slate-900 text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Attention Matrix */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-slate-800">
              Triangular Attention Matrix (Click a Row to Inspect)
            </h3>
            <p className="text-xs text-slate-500">
              Cells above the main diagonal (<code className="font-mono">col &gt; row</code>) represent future tokens.
            </p>
          </div>
          <div className="flex items-center gap-2 text-[11px] font-medium">
            <span className="inline-flex items-center gap-1">
              <span className="w-2.5 h-2.5 rounded bg-indigo-500 inline-block" />
              Allowed (j ≤ i)
            </span>
            <span className="inline-flex items-center gap-1">
              <span
                className={`w-2.5 h-2.5 rounded inline-block ${
                  maskEnabled ? "bg-slate-300" : "bg-rose-400"
                }`}
              />
              {maskEnabled ? "Masked (j > i)" : "Future Leak (j > i)"}
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs font-mono border-separate border-spacing-1.5">
            <thead>
              <tr>
                <th className="text-left text-slate-400 font-semibold p-1">
                  Pos i \ Key j
                </th>
                {preset.tokens.map((tok, j) => (
                  <th
                    key={j}
                    className="text-center text-sky-800 font-bold bg-sky-50 border border-sky-200 rounded-md py-1.5 px-2"
                  >
                    [{j}] {tok}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {preset.tokens.map((tok, i) => {
                const isSelected = i === safeRow;
                return (
                  <tr
                    key={i}
                    onClick={() => setSelectedRow(i)}
                    className="cursor-pointer"
                  >
                    <td
                      className={`py-1.5 px-2 rounded-md font-bold border transition ${
                        isSelected
                          ? "bg-indigo-600 text-white border-indigo-600"
                          : "bg-white text-slate-800 border-slate-200 hover:border-indigo-300"
                      }`}
                    >
                      [{i}] {tok}
                    </td>
                    {activeMatrix[i].map((val, j) => {
                      const isFuture = j > i;
                      return (
                        <td
                          key={j}
                          className={`text-center py-2 px-2 rounded-md transition ${getCellClass(
                            val,
                            isFuture
                          )} ${isSelected ? "ring-2 ring-indigo-300" : "opacity-85"}`}
                        >
                          {formatCell(val, isFuture)}
                        </td>
                      );
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Selected Token Prediction Diagnostic */}
      <div
        className={`rounded-xl p-4 border space-y-2 text-xs ${
          maskEnabled
            ? "bg-emerald-50 border-emerald-200 text-emerald-950"
            : "bg-rose-50 border-rose-200 text-rose-950"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-bold text-sm">
            Predicting Next Token after{" "}
            <code className="font-mono">
              [{safeRow}] &quot;{preset.tokens[safeRow]}&quot;
            </code>{" "}
            → Target: <code className="font-mono">{nextTargetToken}</code>
          </span>
          <span className="font-mono font-bold px-2 py-0.5 rounded bg-white/80 border border-current/20">
            Future Attention: {(futureLeakMass * 100).toFixed(1)}%
          </span>
        </div>

        {maskEnabled ? (
          <p className="leading-relaxed">
            <span className="font-bold">Valid Causal Training:</span> Position{" "}
            <code className="font-mono">{safeRow}</code> can only attend to{" "}
            <code className="font-mono font-bold">
              {preset.tokens.slice(0, safeRow + 1).join(" → ")}
            </code>
            . All future tokens have <code className="font-mono">0.0%</code>{" "}
            weight after Softmax, forcing the model to genuinely predict{" "}
            <code className="font-mono font-bold">{nextTargetToken}</code>.
          </p>
        ) : (
          <p className="leading-relaxed">
            <span className="font-bold">Data Leakage Detected:</span> Without a
            mask, position <code className="font-mono">{safeRow}</code> puts{" "}
            <span className="font-bold">
              {(futureLeakMass * 100).toFixed(1)}%
            </span>{" "}
            of its attention on future tokens (
            <code className="font-mono font-bold">
              {preset.tokens.slice(safeRow + 1).join(", ") || "none"}
            </code>
            )—directly peeking at the answer {nextTargetToken}!
          </p>
        )}
      </div>

      {/* Dark PyTorch Console */}
      <div className="bg-slate-900 text-slate-100 rounded-xl p-4 font-mono text-xs space-y-1.5 overflow-x-auto">
        <div className="flex items-center justify-between border-b border-slate-700 pb-2 mb-1">
          <span className="text-slate-400 uppercase tracking-wider text-[10px] font-bold">
            PyTorch Causal Masking
          </span>
          <span className="text-emerald-400 text-[11px]">
            T = {T} · mask.shape == ({T}, {T})
          </span>
        </div>
        <div className="text-slate-300">
          <span className="text-indigo-400">tril</span> =
          torch.tril(torch.ones(<span className="text-sky-300">{T}</span>,{" "}
          <span className="text-sky-300">{T}</span>))
        </div>
        <div className="text-slate-300">
          <span className="text-indigo-400">scores</span> = Q @ K.transpose(-2,
          -1) / math.sqrt(d_k)
        </div>
        {maskEnabled ? (
          <div className="text-amber-300">
            scores = scores.masked_fill(tril == 0, float(&apos;-inf&apos;))
          </div>
        ) : (
          <div className="text-rose-400">
            # Masking disabled — future tokens leak into softmax!
          </div>
        )}
        <div className="text-slate-300">
          <span className="text-indigo-400">weights</span> =
          torch.softmax(scores, dim=<span className="text-sky-300">-1</span>)
        </div>
        <div className="pt-1 text-emerald-300">
          # weights[{safeRow}] ({preset.tokens[safeRow]}): [
          {weights[safeRow].map((w) => w.toFixed(3)).join(", ")}]
        </div>
      </div>
    </div>
  );
};

export default MaskingPlayground;