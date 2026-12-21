import React, { useState, useMemo } from "react";

type TabId = "architecture" | "ffn-gelu" | "norm-dropout";

interface BlockStage {
  id: string;
  label: string;
  category: "attention" | "norm" | "residual" | "ffn" | "dropout";
  summary: string;
  formula: string;
  purpose: string;
}

const BLOCK_STAGES: BlockStage[] = [
  {
    id: "ln1",
    label: "1. Layer Normalization",
    category: "norm",
    summary: "Scales each token vector to mean = 0 and variance = 1.",
    formula: "x_norm = (x - μ) / √(σ² + ε)",
    purpose: "Stabilizes activations and speeds up convergence during training.",
  },
  {
    id: "mha",
    label: "2. Multi-Head Attention",
    category: "attention",
    summary: "Tokens attend to one another across parallel attention heads.",
    formula: "attn_out = MultiHeadAttention(x_norm)",
    purpose: "Captures contextual relationships between tokens across the sequence.",
  },
  {
    id: "drop1",
    label: "3. Dropout",
    category: "dropout",
    summary: "Randomly zeros a fraction of activations during training.",
    formula: "attn_drop = Dropout(attn_out, p)",
    purpose: "Prevents overfitting by reducing co-adaptation of features.",
  },
  {
    id: "res1",
    label: "4. Residual Connection (+)",
    category: "residual",
    summary: "Adds the original block input directly to the attention output.",
    formula: "x = x + attn_drop",
    purpose: "Provides a direct gradient highway to prevent vanishing gradients in deep stacks.",
  },
  {
    id: "ln2",
    label: "5. Layer Normalization",
    category: "norm",
    summary: "Re-normalizes each token vector before the Feedforward Network.",
    formula: "x_norm2 = LayerNorm(x)",
    purpose: "Keeps feature distributions well-scaled entering the MLP.",
  },
  {
    id: "ffn",
    label: "6. Feedforward Network (4× + GELU)",
    category: "ffn",
    summary: "Expands each token embedding 4×, applies GELU, then projects back.",
    formula: "ffn_out = Linear(4d → d)(GELU(Linear(d → 4d)(x_norm2)))",
    purpose: "Processes each token independently with nonlinear capacity.",
  },
  {
    id: "drop2",
    label: "7. Dropout",
    category: "dropout",
    summary: "Applies dropout to the Feedforward Network output.",
    formula: "ffn_drop = Dropout(ffn_out, p)",
    purpose: "Regularizes the high-capacity 4× feedforward layer.",
  },
  {
    id: "res2",
    label: "8. Residual Connection (+)",
    category: "residual",
    summary: "Adds the pre-FFN tensor to the FFN output.",
    formula: "output = x + ffn_drop",
    purpose: "Preserves information and keeps gradients flowing cleanly across chained blocks.",
  },
];

// GELU approximation (Gaussian Error Linear Unit)
function gelu(x: number): number {
  return 0.5 * x * (1 + Math.tanh(Math.sqrt(2 / Math.PI) * (x + 0.044715 * x * x * x)));
}

function relu(x: number): number {
  return Math.max(0, x);
}

export function TransformersBlock() {
  const [activeTab, setActiveTab] = useState<TabId>("architecture");

  // Tab 1: Architecture & Residual Gradient Simulator
  const [selectedStageId, setSelectedStageId] = useState<string>("res1");
  const [numBlocks, setNumBlocks] = useState<number>(12);
  const [useResiduals, setUseResiduals] = useState<boolean>(true);

  // Tab 2: FFN & GELU vs ReLU
  const [embeddingDim, setEmbeddingDim] = useState<number>(768);
  const [probeX, setProbeX] = useState<number>(-0.5);

  // Tab 3: LayerNorm & Dropout
  const [rawValues, setRawValues] = useState<number[]>([2.4, -1.2, 4.8, 0.6, -3.0, 1.8]);
  const [dropoutRate, setDropoutRate] = useState<number>(0.2);
  const [dropSeed, setDropSeed] = useState<number>(1);

  const selectedStage =
    BLOCK_STAGES.find((s) => s.id === selectedStageId) || BLOCK_STAGES[0];

  // Simulated gradient magnitude across N stacked Transformer blocks
  const gradientTrace = useMemo(() => {
    const points: { layer: number; magnitude: number }[] = [];
    let grad = 1.0;
    for (let i = 1; i <= numBlocks; i++) {
      // Without residuals, gradients decay multiplicatively; with residuals, skip path preserves signal
      grad = useResiduals ? Math.max(0.65, grad * 0.985) : grad * 0.72;
      points.push({ layer: i, magnitude: grad });
    }
    return points;
  }, [numBlocks, useResiduals]);

  // SVG paths for GELU vs ReLU
  const activationChart = useMemo(() => {
    const width = 360;
    const height = 180;
    const xMin = -3;
    const xMax = 3;
    const yMin = -0.6;
    const yMax = 3.2;

    const toSvgX = (x: number) => ((x - xMin) / (xMax - xMin)) * width;
    const toSvgY = (y: number) => height - ((y - yMin) / (yMax - yMin)) * height;

    const geluPts: string[] = [];
    const reluPts: string[] = [];
    for (let i = 0; i <= 120; i++) {
      const x = xMin + (i / 120) * (xMax - xMin);
      geluPts.push(`${toSvgX(x).toFixed(1)},${toSvgY(gelu(x)).toFixed(1)}`);
      reluPts.push(`${toSvgX(x).toFixed(1)},${toSvgY(relu(x)).toFixed(1)}`);
    }

    return {
      width,
      height,
      zeroX: toSvgX(0),
      zeroY: toSvgY(0),
      geluPath: `M ${geluPts.join(" L ")}`,
      reluPath: `M ${reluPts.join(" L ")}`,
      probeSvgX: toSvgX(probeX),
      probeGeluY: toSvgY(gelu(probeX)),
      probeReluY: toSvgY(relu(probeX)),
    };
  }, [probeX]);

  // LayerNorm + Dropout calculations
  const normStats = useMemo(() => {
    const mean = rawValues.reduce((a, b) => a + b, 0) / rawValues.length;
    const variance =
      rawValues.reduce((acc, v) => acc + (v - mean) ** 2, 0) / rawValues.length;
    const std = Math.sqrt(variance + 1e-5);
    const normalized = rawValues.map((v) => (v - mean) / std);

    // Deterministic pseudo-random mask based on dropSeed
    const mask = normalized.map((_, idx) => {
      const hash = Math.sin((idx + 1) * 12.9898 + dropSeed * 78.233) * 43758.5453;
      const frac = hash - Math.floor(hash);
      return frac >= dropoutRate;
    });

    const scale = dropoutRate < 1 ? 1 / (1 - dropoutRate) : 0;
    const dropped = normalized.map((v, idx) => (mask[idx] ? v * scale : 0));

    return { mean, variance, normalized, mask, dropped };
  }, [rawValues, dropoutRate, dropSeed]);

  const categoryStyle: Record<BlockStage["category"], string> = {
    attention: "bg-indigo-100 text-indigo-800 border-indigo-200",
    norm: "bg-sky-100 text-sky-800 border-sky-200",
    residual: "bg-emerald-100 text-emerald-800 border-emerald-200",
    ffn: "bg-indigo-100 text-indigo-800 border-indigo-200",
    dropout: "bg-amber-100 text-amber-800 border-amber-200",
  };

  const updateRawValue = (idx: number, val: number) => {
    setRawValues((prev) => prev.map((v, i) => (i === idx ? val : v)));
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
            Course 5 · Lesson 2 · Transformers Block
          </p>
          <h2 className="text-2xl font-bold text-slate-900 mt-1">
            Inside a Transformer Block
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Explore how Multi-Head Attention, Feedforward (4× + GELU), LayerNorm, Dropout, and
            Residual Connections combine into a stackable block.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="inline-flex rounded-lg bg-slate-100 p-1 border border-slate-200 self-start">
          {(
            [
              { id: "architecture", label: "Block & Residuals" },
              { id: "ffn-gelu", label: "FFN & GELU" },
              { id: "norm-dropout", label: "Norm & Dropout" },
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

      {/* TAB 1: ARCHITECTURE & RESIDUALS */}
      {activeTab === "architecture" && (
        <div className="space-y-5">
          {/* Interactive Block Flow */}
          <div className="space-y-2.5">
            <h3 className="text-sm font-bold text-slate-800">
              Transformer Block Pipeline (click any component)
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              {BLOCK_STAGES.map((stage) => {
                const isSelected = stage.id === selectedStage.id;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => setSelectedStageId(stage.id)}
                    className={`text-left p-3 rounded-xl border transition ${
                      isSelected
                        ? "bg-indigo-50/70 border-indigo-400 ring-2 ring-indigo-200"
                        : "bg-white border-slate-200 hover:bg-slate-50"
                    }`}
                  >
                    <span
                      className={`inline-block text-[10px] font-bold uppercase px-2 py-0.5 rounded border mb-1.5 ${categoryStyle[stage.category]}`}
                    >
                      {stage.category}
                    </span>
                    <div className="text-xs font-bold text-slate-800">{stage.label}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dark Inspector */}
          <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                {selectedStage.label}
              </span>
              <code className="text-xs font-mono text-emerald-400">{selectedStage.formula}</code>
            </div>
            <p className="text-xs text-slate-200">{selectedStage.summary}</p>
            <p className="text-xs text-slate-400">
              <strong className="text-slate-200">Why it matters:</strong> {selectedStage.purpose}
            </p>
          </div>

          {/* Residual Connection Gradient Simulator */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h4 className="text-sm font-bold text-slate-800">
                  Chaining Blocks: Residual Connection Simulator
                </h4>
                <p className="text-xs text-slate-600">
                  Toggle residual connections to see how gradient strength survives across{" "}
                  <span className="font-mono font-semibold">{numBlocks}</span> stacked blocks.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setUseResiduals((prev) => !prev)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition self-start ${
                  useResiduals
                    ? "bg-emerald-50 border-emerald-300 text-emerald-800"
                    : "bg-rose-50 border-rose-300 text-rose-800"
                }`}
              >
                Residual Connections: {useResiduals ? "ON (x + sublayer(x))" : "OFF (vanishing!)"}
              </button>
            </div>

            <label className="block space-y-1">
              <span className="text-xs font-semibold text-slate-600 flex justify-between">
                <span>Stacked Transformer Blocks (layers_num)</span>
                <span className="font-mono text-indigo-600">{numBlocks} blocks</span>
              </span>
              <input
                type="range"
                min={2}
                max={24}
                value={numBlocks}
                onChange={(e) => setNumBlocks(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </label>

            {/* Bar visualization of gradient survival */}
            <div className="bg-slate-900 rounded-xl p-4 space-y-2">
              <div className="flex justify-between text-[11px] font-mono text-slate-400">
                <span>Gradient Signal Across Layers (1 → {numBlocks})</span>
                <span className={useResiduals ? "text-emerald-400" : "text-rose-400"}>
                  Final Layer: {(gradientTrace[gradientTrace.length - 1].magnitude * 100).toFixed(1)}%
                </span>
              </div>
              <div className="flex items-end gap-1 h-24 pt-2">
                {gradientTrace.map((pt) => (
                  <div
                    key={pt.layer}
                    className="flex-1 flex flex-col items-center justify-end h-full"
                    title={`Block ${pt.layer}: ${(pt.magnitude * 100).toFixed(1)}%`}
                  >
                    <div
                      className={`w-full rounded-t transition-all ${
                        useResiduals ? "bg-emerald-400" : "bg-rose-400"
                      }`}
                      style={{ height: `${Math.max(4, pt.magnitude * 100)}%` }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: FEEDFORWARD NETWORK & GELU */}
      {activeTab === "ffn-gelu" && (
        <div className="space-y-5">
          {/* 4x Expansion Visualizer */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-slate-800">
                Feedforward Bottleneck: d → 4d → d
              </h3>
              <select
                value={embeddingDim}
                onChange={(e) => setEmbeddingDim(Number(e.target.value))}
                className="text-xs font-mono bg-white border border-slate-300 rounded-lg px-2.5 py-1 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {[128, 256, 512, 768, 1024].map((d) => (
                  <option key={d} value={d}>
                    embedding_dim = {d}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-center text-center">
              <div className="p-3 rounded-xl bg-sky-50 border border-sky-200">
                <div className="text-[11px] font-bold uppercase text-sky-700">Input Token</div>
                <div className="text-lg font-mono font-bold text-slate-900 mt-0.5">
                  {embeddingDim}
                </div>
                <div className="text-[11px] text-slate-500">Original embedding</div>
              </div>

              <div className="p-3 rounded-xl bg-indigo-50 border border-indigo-300">
                <div className="text-[11px] font-bold uppercase text-indigo-700">
                  Hidden Layer + GELU (4×)
                </div>
                <div className="text-lg font-mono font-bold text-indigo-900 mt-0.5">
                  {embeddingDim * 4}
                </div>
                <div className="text-[11px] text-indigo-600">Expanded nonlinear space</div>
              </div>

              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                <div className="text-[11px] font-bold uppercase text-emerald-700">Output Token</div>
                <div className="text-lg font-mono font-bold text-slate-900 mt-0.5">
                  {embeddingDim}
                </div>
                <div className="text-[11px] text-slate-500">Projected back to d</div>
              </div>
            </div>
          </div>

          {/* GELU vs ReLU Interactive Plot */}
          <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                GELU vs. ReLU Activation
              </span>
              <div className="flex items-center gap-3 text-xs font-mono">
                <span className="text-indigo-400">● GELU({probeX.toFixed(2)}) = {gelu(probeX).toFixed(3)}</span>
                <span className="text-amber-400">● ReLU({probeX.toFixed(2)}) = {relu(probeX).toFixed(3)}</span>
              </div>
            </div>

            <div className="flex justify-center">
              <svg
                viewBox={`0 0 ${activationChart.width} ${activationChart.height}`}
                className="w-full max-w-md bg-slate-950 rounded-lg border border-slate-800"
              >
                {/* Axes */}
                <line
                  x1={0}
                  y1={activationChart.zeroY}
                  x2={activationChart.width}
                  y2={activationChart.zeroY}
                  stroke="#334155"
                  strokeWidth="1"
                />
                <line
                  x1={activationChart.zeroX}
                  y1={0}
                  x2={activationChart.zeroX}
                  y2={activationChart.height}
                  stroke="#334155"
                  strokeWidth="1"
                />

                {/* ReLU curve */}
                <path
                  d={activationChart.reluPath}
                  fill="none"
                  stroke="#fbbf24"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                />

                {/* GELU curve */}
                <path
                  d={activationChart.geluPath}
                  fill="none"
                  stroke="#818cf8"
                  strokeWidth="2.5"
                />

                {/* Probe line & dots */}
                <line
                  x1={activationChart.probeSvgX}
                  y1={0}
                  x2={activationChart.probeSvgX}
                  y2={activationChart.height}
                  stroke="#64748b"
                  strokeWidth="1"
                  strokeDasharray="2 2"
                />
                <circle
                  cx={activationChart.probeSvgX}
                  cy={activationChart.probeReluY}
                  r="4"
                  fill="#fbbf24"
                />
                <circle
                  cx={activationChart.probeSvgX}
                  cy={activationChart.probeGeluY}
                  r="4.5"
                  fill="#818cf8"
                />
              </svg>
            </div>

            <label className="block space-y-1">
              <span className="text-xs text-slate-300 flex justify-between">
                <span>Probe input x (notice GELU&apos;s smooth dip for small negative values)</span>
                <span className="font-mono text-sky-400">x = {probeX.toFixed(2)}</span>
              </span>
              <input
                type="range"
                min={-3}
                max={3}
                step={0.05}
                value={probeX}
                onChange={(e) => setProbeX(Number(e.target.value))}
                className="w-full accent-indigo-500"
              />
            </label>
          </div>
        </div>
      )}

      {/* TAB 3: LAYERNORM & DROPOUT */}
      {activeTab === "norm-dropout" && (
        <div className="space-y-5">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-slate-800">
                1. Adjust Raw Token Embedding Values
              </h3>
              <span className="text-xs font-mono text-slate-600">
                Raw μ = {normStats.mean.toFixed(2)} · σ² = {normStats.variance.toFixed(2)}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {rawValues.map((val, idx) => (
                <label key={idx} className="bg-white p-2.5 rounded-lg border border-slate-200 space-y-1">
                  <span className="text-[11px] font-mono text-slate-500 flex justify-between">
                    <span>dim[{idx}]</span>
                    <span className="font-bold text-sky-700">{val.toFixed(1)}</span>
                  </span>
                  <input
                    type="range"
                    min={-5}
                    max={5}
                    step={0.2}
                    value={val}
                    onChange={(e) => updateRawValue(idx, Number(e.target.value))}
                    className="w-full accent-sky-600"
                  />
                </label>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
              <label className="flex-1 min-w-[200px] space-y-1">
                <span className="text-xs font-semibold text-slate-600 flex justify-between">
                  <span>Dropout Rate (p)</span>
                  <span className="font-mono text-amber-700">{dropoutRate.toFixed(1)}</span>
                </span>
                <input
                  type="range"
                  min={0}
                  max={0.6}
                  step={0.1}
                  value={dropoutRate}
                  onChange={(e) => setDropoutRate(Number(e.target.value))}
                  className="w-full accent-amber-500"
                />
              </label>

              <button
                type="button"
                onClick={() => setDropSeed((s) => s + 1)}
                className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition"
              >
                Re-roll Dropout Mask
              </button>
            </div>
          </div>

          {/* Dark Console Comparison */}
          <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                LayerNorm → Dropout Output
              </span>
              <span className="text-xs font-mono text-emerald-400">
                After LayerNorm: μ ≈ 0.00, σ² ≈ 1.00
              </span>
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {normStats.normalized.map((normVal, idx) => {
                const kept = normStats.mask[idx];
                const finalVal = normStats.dropped[idx];
                return (
                  <div
                    key={idx}
                    className={`p-2.5 rounded-lg border text-center font-mono ${
                      kept
                        ? "bg-slate-800 border-slate-700"
                        : "bg-rose-950/50 border-rose-800/70"
                    }`}
                  >
                    <div className="text-[10px] text-slate-400">dim[{idx}]</div>
                    <div className="text-xs text-sky-300 mt-1">
                      LN: {normVal.toFixed(2)}
                    </div>
                    <div
                      className={`text-xs font-bold mt-1 ${
                        kept ? "text-emerald-400" : "text-rose-400"
                      }`}
                    >
                      {kept ? finalVal.toFixed(2) : "0.00 (drop)"}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default TransformersBlock;