import React, { useState, useMemo } from "react";

type ViewMode = "single-head" | "multi-head";

interface PipelineStep {
  id: string;
  label: string;
  shape: string;
  code: string;
  detail: string;
  accent: "sky" | "indigo" | "amber" | "emerald";
}

export function ImplementingAttentionBlock() {
  const [mode, setMode] = useState<ViewMode>("multi-head");
  const [batchSize, setBatchSize] = useState<number>(8);
  const [contextSize, setContextSize] = useState<number>(256);
  const [embeddingDim, setEmbeddingDim] = useState<number>(768);
  const [headsNum, setHeadsNum] = useState<number>(12);
  const [dropoutRate, setDropoutRate] = useState<number>(0.1);
  const [useBias, setUseBias] = useState<boolean>(false);
  const [activeStepId, setActiveStepId] = useState<string>("qkv");

  const isDivisible = embeddingDim % headsNum === 0;
  const headSize = isDivisible ? embeddingDim / headsNum : Math.floor(embeddingDim / headsNum);
  const scaleFactor = Math.sqrt(headSize).toFixed(2);

  // Parameter counts
  const params = useMemo(() => {
    const qkvPerHead = 3 * (embeddingDim * headSize + (useBias ? headSize : 0));
    const allHeads = qkvPerHead * headsNum;
    const outLinear = headSize * headsNum * embeddingDim + (useBias ? embeddingDim : 0);
    const totalMHA = allHeads + outLinear;
    return { qkvPerHead, allHeads, outLinear, totalMHA };
  }, [embeddingDim, headSize, headsNum, useBias]);

  const singleHeadSteps: PipelineStep[] = useMemo(
    () => [
      {
        id: "input",
        label: "Input Tensor",
        shape: `[${batchSize}, ${contextSize}, ${embeddingDim}]`,
        code: `batch_size, tokens_num, embedding_dim = input.shape`,
        detail: "Batch of token embedding sequences entering the AttentionHead.",
        accent: "sky",
      },
      {
        id: "qkv",
        label: "Q, K, V Projections",
        shape: `3 × [${batchSize}, ${contextSize}, ${headSize}]`,
        code: `Q = self.Q_weights(input)\nK = self.K_weights(input)\nV = self.V_weights(input)`,
        detail: `Three nn.Linear(${embeddingDim}, ${headSize}, bias=${useBias ? "True" : "False"}) layers project embeddings into head_size.`,
        accent: "indigo",
      },
      {
        id: "matmul",
        label: "Raw Attention Scores",
        shape: `[${batchSize}, ${contextSize}, ${contextSize}]`,
        code: `attention_scores = Q @ K.transpose(1, 2)`,
        detail: "Dot product of every token's Query with every token's Key.",
        accent: "indigo",
      },
      {
        id: "mask",
        label: "Causal Masking",
        shape: `[${batchSize}, ${contextSize}, ${contextSize}]`,
        code: `attention_scores = attention_scores.masked_fill(\n    self.casual_attention_mask[:tokens_num, :tokens_num] == 0, -torch.inf\n)`,
        detail: "Upper triangle set to -∞ using the registered tril buffer so tokens cannot attend to future positions.",
        accent: "amber",
      },
      {
        id: "scale-softmax",
        label: "Scale, Softmax & Dropout",
        shape: `[${batchSize}, ${contextSize}, ${contextSize}]`,
        code: `attention_scores = attention_scores / (K.shape[-1] ** 0.5)\nattention_scores = torch.softmax(attention_scores, dim=-1)\nattention_scores = self.dropout(attention_scores)`,
        detail: `Divided by √${headSize} (${scaleFactor}), normalized to probabilities, then regularized with p=${dropoutRate}.`,
        accent: "amber",
      },
      {
        id: "output",
        label: "Weighted Value Output",
        shape: `[${batchSize}, ${contextSize}, ${headSize}]`,
        code: `return attention_scores @ V`,
        detail: "Combines attention weights with Value vectors to produce this head's contextualized output.",
        accent: "emerald",
      },
    ],
    [batchSize, contextSize, embeddingDim, headSize, useBias, scaleFactor, dropoutRate]
  );

  const multiHeadSteps: PipelineStep[] = useMemo(
    () => [
      {
        id: "input",
        label: "Input Tensor",
        shape: `[${batchSize}, ${contextSize}, ${embeddingDim}]`,
        code: `def forward(self, input):`,
        detail: "Same input tensor is fed in parallel to every AttentionHead in self.heads (nn.ModuleList).",
        accent: "sky",
      },
      {
        id: "qkv",
        label: `${headsNum}× Parallel Heads`,
        shape: `${headsNum} × [${batchSize}, ${contextSize}, ${headSize}]`,
        code: `heads_outputs = [head(input) for head in self.heads]`,
        detail: `Each of the ${headsNum} heads independently learns different attention patterns in ${headSize}-dim subspaces.`,
        accent: "indigo",
      },
      {
        id: "concat",
        label: "Concatenate Heads",
        shape: `[${batchSize}, ${contextSize}, ${headSize * headsNum}]`,
        code: `scores_change = torch.cat(heads_outputs, dim=-1)`,
        detail: `Concatenates all ${headsNum} head outputs along the last dimension (${headsNum} × ${headSize} = ${headSize * headsNum}).`,
        accent: "amber",
      },
      {
        id: "linear",
        label: "Output Linear Projection",
        shape: `[${batchSize}, ${contextSize}, ${embeddingDim}]`,
        code: `scores_change = self.linear(scores_change)`,
        detail: `nn.Linear(${headSize * headsNum}, ${embeddingDim}, bias=${useBias ? "True" : "False"}) mixes information across all heads.`,
        accent: "indigo",
      },
      {
        id: "output",
        label: "Final Dropout & Return",
        shape: `[${batchSize}, ${contextSize}, ${embeddingDim}]`,
        code: `return self.dropout(scores_change)`,
        detail: `Applies Dropout(p=${dropoutRate}) and returns a tensor matching the original input shape.`,
        accent: "emerald",
      },
    ],
    [batchSize, contextSize, embeddingDim, headsNum, headSize, useBias, dropoutRate]
  );

  const steps = mode === "single-head" ? singleHeadSteps : multiHeadSteps;
  const activeStep = steps.find((s) => s.id === activeStepId) || steps[0];

  const accentBadge: Record<PipelineStep["accent"], string> = {
    sky: "bg-sky-100 text-sky-800 border-sky-200",
    indigo: "bg-indigo-100 text-indigo-800 border-indigo-200",
    amber: "bg-amber-100 text-amber-800 border-amber-200",
    emerald: "bg-emerald-100 text-emerald-800 border-emerald-200",
  };

  const visibleHeads = Math.min(headsNum, 12);

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
            Course 5 · Lesson 2 · Implementing the Attention Block
          </p>
          <h2 className="text-2xl font-bold text-slate-900 mt-1">
            Multi-Head Attention Tensor &amp; Config Explorer
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Adjust model hyperparameters to inspect how tensor shapes, head splits, and parameter counts flow through{" "}
            <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded font-mono">AttentionHead</code> and{" "}
            <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded font-mono">MultiHeadAttention</code>.
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="inline-flex rounded-lg bg-slate-100 p-1 border border-slate-200 self-start">
          <button
            type="button"
            onClick={() => {
              setMode("single-head");
              setActiveStepId("qkv");
            }}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition ${
              mode === "single-head"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            AttentionHead
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("multi-head");
              setActiveStepId("qkv");
            }}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition ${
              mode === "multi-head"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            MultiHeadAttention
          </button>
        </div>
      </div>

      {/* Config Controls */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-800">Model Configuration (config)</h3>
          <span
            className={`text-xs font-mono px-2.5 py-0.5 rounded-full border ${
              isDivisible
                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                : "bg-rose-50 text-rose-700 border-rose-200"
            }`}
          >
            head_size = {embeddingDim} // {headsNum} = {headSize}
            {!isDivisible && " (not evenly divisible!)"}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
          {/* Batch Size */}
          <label className="space-y-1">
            <span className="text-xs font-semibold text-slate-600 flex justify-between">
              <span>batch_size</span>
              <span className="font-mono text-indigo-600">{batchSize}</span>
            </span>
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

          {/* Context Size */}
          <label className="space-y-1">
            <span className="text-xs font-semibold text-slate-600 flex justify-between">
              <span>context_size</span>
              <span className="font-mono text-indigo-600">{contextSize}</span>
            </span>
            <select
              value={contextSize}
              onChange={(e) => setContextSize(Number(e.target.value))}
              className="w-full text-xs font-mono bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {[32, 64, 128, 256, 512].map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </label>

          {/* Embedding Dim */}
          <label className="space-y-1">
            <span className="text-xs font-semibold text-slate-600 flex justify-between">
              <span>embedding_dim</span>
              <span className="font-mono text-indigo-600">{embeddingDim}</span>
            </span>
            <select
              value={embeddingDim}
              onChange={(e) => setEmbeddingDim(Number(e.target.value))}
              className="w-full text-xs font-mono bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {[128, 256, 512, 768, 1024].map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </label>

          {/* Heads Num */}
          <label className="space-y-1">
            <span className="text-xs font-semibold text-slate-600 flex justify-between">
              <span>heads_num</span>
              <span className="font-mono text-indigo-600">{headsNum}</span>
            </span>
            <select
              value={headsNum}
              onChange={(e) => setHeadsNum(Number(e.target.value))}
              className="w-full text-xs font-mono bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {[2, 4, 6, 8, 12, 16].map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </label>

          {/* Dropout Rate */}
          <label className="space-y-1">
            <span className="text-xs font-semibold text-slate-600 flex justify-between">
              <span>dropout_rate</span>
              <span className="font-mono text-indigo-600">{dropoutRate.toFixed(1)}</span>
            </span>
            <input
              type="range"
              min={0}
              max={0.5}
              step={0.1}
              value={dropoutRate}
              onChange={(e) => setDropoutRate(Number(e.target.value))}
              className="w-full accent-indigo-600 mt-1.5"
            />
          </label>

          {/* Use Bias */}
          <div className="space-y-1">
            <span className="text-xs font-semibold text-slate-600 block">use_bias</span>
            <button
              type="button"
              onClick={() => setUseBias((prev) => !prev)}
              className={`w-full text-xs font-mono py-1.5 px-3 rounded-lg border transition ${
                useBias
                  ? "bg-indigo-50 border-indigo-300 text-indigo-700 font-semibold"
                  : "bg-white border-slate-300 text-slate-600"
              }`}
            >
              {useBias ? "True (adds bias params)" : "False (GPT-style)"}
            </button>
          </div>
        </div>

        {!isDivisible && (
          <div className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
            <strong>Shape mismatch warning:</strong>{" "}
            <code className="font-mono">embedding_dim ({embeddingDim})</code> is not divisible by{" "}
            <code className="font-mono">heads_num ({headsNum})</code>. Concatenating heads produces{" "}
            <code className="font-mono">{headSize * headsNum}</code> instead of{" "}
            <code className="font-mono">{embeddingDim}</code>.
          </div>
        )}
      </div>

      {/* Interactive Forward Pass Pipeline */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-800">
            Forward Pass Pipeline (click any step to inspect)
          </h3>
          <span className="text-xs text-slate-500">
            Output:{" "}
            <code className="font-mono text-emerald-700 font-semibold">
              torch.Size([{batchSize}, {contextSize},{" "}
              {mode === "single-head" ? headSize : embeddingDim}])
            </code>
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {steps.map((step, idx) => {
            const isSelected = step.id === activeStep.id;
            return (
              <button
                key={step.id}
                type="button"
                onClick={() => setActiveStepId(step.id)}
                className={`text-left p-3 rounded-xl border transition ${
                  isSelected
                    ? "bg-indigo-50/70 border-indigo-400 ring-2 ring-indigo-200"
                    : "bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-xs font-bold text-slate-700">
                    {idx + 1}. {step.label}
                  </span>
                </div>
                <div
                  className={`inline-block text-[11px] font-mono px-2 py-0.5 rounded border ${accentBadge[step.accent]}`}
                >
                  {step.shape}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Dark Console Inspector */}
      <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
          <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
            PyTorch Operation · {activeStep.label}
          </span>
          <span className="text-xs font-mono text-emerald-400">{activeStep.shape}</span>
        </div>
        <pre className="text-xs font-mono text-slate-100 overflow-x-auto leading-relaxed">
          <code>{activeStep.code}</code>
        </pre>
        <p className="text-xs text-slate-300 leading-relaxed">{activeStep.detail}</p>
      </div>

      {/* Multi-Head Split / Concat Visual + Parameter Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Head Split Visual */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Head Parallelism ({headsNum} Heads × {headSize} dims)
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {Array.from({ length: visibleHeads }).map((_, i) => (
              <div
                key={i}
                className="px-2 py-1 rounded-md bg-indigo-100 border border-indigo-200 text-[11px] font-mono text-indigo-800"
              >
                H{i + 1} ({headSize})
              </div>
            ))}
            {headsNum > visibleHeads && (
              <div className="px-2 py-1 rounded-md bg-slate-200 text-[11px] font-mono text-slate-600">
                +{headsNum - visibleHeads} more
              </div>
            )}
          </div>
          <p className="text-xs text-slate-600">
            <code className="font-mono">nn.ModuleList</code> registers all {headsNum} heads so
            PyTorch tracks their parameters and gradients automatically.
          </p>
        </div>

        {/* Parameter Breakdown */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Trainable Parameters
          </h4>
          <div className="space-y-1.5 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-600">1 × AttentionHead (Q, K, V):</span>
              <span className="font-mono font-semibold text-slate-800">
                {params.qkvPerHead.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">All {headsNum} Heads combined:</span>
              <span className="font-mono font-semibold text-slate-800">
                {params.allHeads.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Output Linear layer:</span>
              <span className="font-mono font-semibold text-slate-800">
                {params.outLinear.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between border-t border-slate-200 pt-1.5">
              <span className="font-bold text-slate-800">Total MultiHeadAttention:</span>
              <span className="font-mono font-bold text-emerald-700">
                {params.totalMHA.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ImplementingAttentionBlock;