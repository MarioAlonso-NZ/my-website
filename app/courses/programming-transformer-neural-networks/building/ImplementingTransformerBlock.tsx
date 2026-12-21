import React, { useState, useMemo } from "react";

type ModuleView = "feedforward" | "block";

interface ForwardStep {
  id: string;
  label: string;
  shape: string;
  code: string;
  note: string;
  accent: "sky" | "indigo" | "amber" | "emerald";
  savesResidual?: boolean;
  addsResidual?: boolean;
}

export function ImplementingTransformerBlock() {
  const [moduleView, setModuleView] = useState<ModuleView>("block");
  const [batchSize, setBatchSize] = useState<number>(8);
  const [contextSize, setContextSize] = useState<number>(256);
  const [embeddingDim, setEmbeddingDim] = useState<number>(768);
  const [headsNum, setHeadsNum] = useState<number>(12);
  const [dropoutRate, setDropoutRate] = useState<number>(0.1);
  const [activeStepId, setActiveStepId] = useState<string>("ln1-mha");

  const hiddenDim = embeddingDim * 4;
  const isDivisible = embeddingDim % headsNum === 0;

  // Parameter counts matching the lesson's PyTorch implementation
  const params = useMemo(() => {
    // FeedForward: Linear(d, 4d) + bias, Linear(4d, d) + bias
    const ffLinear1 = embeddingDim * hiddenDim + hiddenDim;
    const ffLinear2 = hiddenDim * embeddingDim + embeddingDim;
    const feedForwardTotal = ffLinear1 + ffLinear2;

    // LayerNorm: gamma (weight) + beta (bias) = 2 * d
    const layerNormSingle = 2 * embeddingDim;
    const layerNormBoth = 2 * layerNormSingle;

    // MultiHeadAttention (Q, K, V + output projection, assuming bias=False from config)
    const headSize = Math.floor(embeddingDim / headsNum);
    const mhaTotal = 4 * (embeddingDim * headSize * headsNum);

    const blockTotal = mhaTotal + feedForwardTotal + layerNormBoth;

    return {
      ffLinear1,
      ffLinear2,
      feedForwardTotal,
      layerNormBoth,
      mhaTotal,
      blockTotal,
    };
  }, [embeddingDim, hiddenDim, headsNum]);

  const feedForwardSteps: ForwardStep[] = useMemo(
    () => [
      {
        id: "ff-in",
        label: "Input Tensor",
        shape: `[${batchSize}, ${contextSize}, ${embeddingDim}]`,
        code: `input = torch.rand(${batchSize}, ${contextSize}, ${embeddingDim})`,
        note: "Batch of token embeddings entering FeedForward.forward(input).",
        accent: "sky",
      },
      {
        id: "ff-expand",
        label: "Linear 1 (4× Expand)",
        shape: `[${batchSize}, ${contextSize}, ${hiddenDim}]`,
        code: `nn.Linear(${embeddingDim}, ${hiddenDim})`,
        note: `Projects each token from ${embeddingDim} to 4× (${hiddenDim}) dimensions.`,
        accent: "indigo",
      },
      {
        id: "ff-gelu",
        label: "GELU Activation",
        shape: `[${batchSize}, ${contextSize}, ${hiddenDim}]`,
        code: `nn.GELU()`,
        note: "Applies smooth Gaussian Error Linear Unit nonlinearity element-wise (shape unchanged).",
        accent: "amber",
      },
      {
        id: "ff-project",
        label: "Linear 2 (Project Back)",
        shape: `[${batchSize}, ${contextSize}, ${embeddingDim}]`,
        code: `nn.Linear(${hiddenDim}, ${embeddingDim})`,
        note: `Compresses each token back to embedding_dim (${embeddingDim}).`,
        accent: "indigo",
      },
      {
        id: "ff-drop",
        label: "Dropout & Return",
        shape: `[${batchSize}, ${contextSize}, ${embeddingDim}]`,
        code: `nn.Dropout(${dropoutRate})`,
        note: `Regularizes outputs with p=${dropoutRate} and returns the exact input shape.`,
        accent: "emerald",
      },
    ],
    [batchSize, contextSize, embeddingDim, hiddenDim, dropoutRate]
  );

  const blockSteps: ForwardStep[] = useMemo(
    () => [
      {
        id: "res1-save",
        label: "Save Residual 1",
        shape: `[${batchSize}, ${contextSize}, ${embeddingDim}]`,
        code: `residual = input`,
        note: "Stores the unmodified block input so gradients have a direct skip path around attention.",
        accent: "sky",
        savesResidual: true,
      },
      {
        id: "ln1-mha",
        label: "LayerNorm 1 → Multi-Head Attention",
        shape: `[${batchSize}, ${contextSize}, ${embeddingDim}]`,
        code: `x = self.multi_head(self.layer_norm_1(input))`,
        note: `Pre-norm stabilizes input before ${headsNum}-head causal self-attention mixes token context.`,
        accent: "indigo",
      },
      {
        id: "res1-add",
        label: "Add Residual 1",
        shape: `[${batchSize}, ${contextSize}, ${embeddingDim}]`,
        code: `x = x + residual`,
        note: "Element-wise addition combines attention output with the original input.",
        accent: "emerald",
        addsResidual: true,
      },
      {
        id: "res2-save",
        label: "Save Residual 2",
        shape: `[${batchSize}, ${contextSize}, ${embeddingDim}]`,
        code: `residual = x`,
        note: "Snapshots the post-attention representation before entering the FeedForward sublayer.",
        accent: "sky",
        savesResidual: true,
      },
      {
        id: "ln2-ff",
        label: "LayerNorm 2 → FeedForward (4×)",
        shape: `[${batchSize}, ${contextSize}, ${embeddingDim}]`,
        code: `x = self.feed_forward(self.layer_norm_2(x))`,
        note: `Normalizes x, expands internally to ${hiddenDim} with GELU, projects back to ${embeddingDim}, and applies Dropout(${dropoutRate}).`,
        accent: "amber",
      },
      {
        id: "res2-add",
        label: "Add Residual 2 & Return",
        shape: `[${batchSize}, ${contextSize}, ${embeddingDim}]`,
        code: `return x + residual`,
        note: "Adds the second skip connection and outputs a tensor ready for the next stacked Block.",
        accent: "emerald",
        addsResidual: true,
      },
    ],
    [batchSize, contextSize, embeddingDim, hiddenDim, headsNum, dropoutRate]
  );

  const steps = moduleView === "feedforward" ? feedForwardSteps : blockSteps;
  const activeStep = steps.find((s) => s.id === activeStepId) || steps[0];

  const accentBadge: Record<ForwardStep["accent"], string> = {
    sky: "bg-sky-100 text-sky-800 border-sky-200",
    indigo: "bg-indigo-100 text-indigo-800 border-indigo-200",
    amber: "bg-amber-100 text-amber-800 border-amber-200",
    emerald: "bg-emerald-100 text-emerald-800 border-emerald-200",
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
            Course 5 · Lesson 2 · Implementing a Transformer Block
          </p>
          <h2 className="text-2xl font-bold text-slate-900 mt-1">
            FeedForward &amp; Block PyTorch Tracer
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Step through <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded font-mono">FeedForward</code> and{" "}
            <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded font-mono">Block</code> to trace tensor shapes,
            residual skip connections, and parameter counts.
          </p>
        </div>

        {/* Module Switcher */}
        <div className="inline-flex rounded-lg bg-slate-100 p-1 border border-slate-200 self-start">
          <button
            type="button"
            onClick={() => {
              setModuleView("feedforward");
              setActiveStepId("ff-expand");
            }}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition ${
              moduleView === "feedforward"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            FeedForward
          </button>
          <button
            type="button"
            onClick={() => {
              setModuleView("block");
              setActiveStepId("ln1-mha");
            }}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition ${
              moduleView === "block"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Block (Full)
          </button>
        </div>
      </div>

      {/* Config Controls */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-slate-800">Test Tensor &amp; Config Parameters</h3>
          <span className="text-xs font-mono bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-0.5 rounded-full">
            output.shape → torch.Size([{batchSize}, {contextSize}, {embeddingDim}])
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          <label className="space-y-1">
            <span className="text-xs font-semibold text-slate-600 block">batch_size</span>
            <select
              value={batchSize}
              onChange={(e) => setBatchSize(Number(e.target.value))}
              className="w-full text-xs font-mono bg-white border border-slate-300 rounded-lg px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {[1, 4, 8, 16, 32].map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1">
            <span className="text-xs font-semibold text-slate-600 block">context_size</span>
            <select
              value={contextSize}
              onChange={(e) => setContextSize(Number(e.target.value))}
              className="w-full text-xs font-mono bg-white border border-slate-300 rounded-lg px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {[64, 128, 256, 512].map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1">
            <span className="text-xs font-semibold text-slate-600 block">embedding_dim</span>
            <select
              value={embeddingDim}
              onChange={(e) => setEmbeddingDim(Number(e.target.value))}
              className="w-full text-xs font-mono bg-white border border-slate-300 rounded-lg px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {[128, 256, 512, 768, 1024].map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1">
            <span className="text-xs font-semibold text-slate-600 block">heads_num</span>
            <select
              value={headsNum}
              onChange={(e) => setHeadsNum(Number(e.target.value))}
              className="w-full text-xs font-mono bg-white border border-slate-300 rounded-lg px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {[4, 8, 12, 16].map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1">
            <span className="text-xs font-semibold text-slate-600 flex justify-between">
              <span>dropout</span>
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
        </div>

        {!isDivisible && moduleView === "block" && (
          <div className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
            <strong>Config warning:</strong>{" "}
            <code className="font-mono">embedding_dim ({embeddingDim})</code> must be divisible by{" "}
            <code className="font-mono">heads_num ({headsNum})</code> for MultiHeadAttention.
          </div>
        )}
      </div>

      {/* Step-by-Step Forward Pass */}
      <div className="space-y-2.5">
        <h3 className="text-sm font-bold text-slate-800">
          forward(self, input) Execution Trace (click any step)
        </h3>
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
                    : "bg-white border-slate-200 hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-xs font-bold text-slate-800">
                    {idx + 1}. {step.label}
                  </span>
                  {step.savesResidual && (
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-sky-100 text-sky-700">
                      save
                    </span>
                  )}
                  {step.addsResidual && (
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-100 text-emerald-700">
                      + skip
                    </span>
                  )}
                </div>
                <span
                  className={`inline-block text-[11px] font-mono px-2 py-0.5 rounded border ${accentBadge[step.accent]}`}
                >
                  {step.shape}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Dark Console Code & Shape Inspector */}
      <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
          <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
            {moduleView === "feedforward" ? "FeedForward.forward" : "Block.forward"} ·{" "}
            {activeStep.label}
          </span>
          <span className="text-xs font-mono text-emerald-400">{activeStep.shape}</span>
        </div>
        <pre className="text-xs font-mono text-slate-100 overflow-x-auto">
          <code>{activeStep.code}</code>
        </pre>
        <p className="text-xs text-slate-300 leading-relaxed">{activeStep.note}</p>
      </div>

      {/* Parameter Breakdown */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2.5">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Trainable Parameter Breakdown ({moduleView === "feedforward" ? "FeedForward" : "Full Block"})
        </h4>

        {moduleView === "feedforward" ? (
          <div className="space-y-1.5 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-600">
                Linear 1 ({embeddingDim} → {hiddenDim} + bias):
              </span>
              <span className="font-mono font-semibold text-slate-800">
                {params.ffLinear1.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">
                Linear 2 ({hiddenDim} → {embeddingDim} + bias):
              </span>
              <span className="font-mono font-semibold text-slate-800">
                {params.ffLinear2.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between border-t border-slate-200 pt-1.5">
              <span className="font-bold text-slate-800">Total FeedForward Parameters:</span>
              <span className="font-mono font-bold text-emerald-700">
                {params.feedForwardTotal.toLocaleString()}
              </span>
            </div>
          </div>
        ) : (
          <div className="space-y-1.5 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-600">MultiHeadAttention ({headsNum} heads):</span>
              <span className="font-mono font-semibold text-slate-800">
                {params.mhaTotal.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">FeedForward (4× expansion):</span>
              <span className="font-mono font-semibold text-slate-800">
                {params.feedForwardTotal.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">2 × LayerNorm (weight + bias):</span>
              <span className="font-mono font-semibold text-slate-800">
                {params.layerNormBoth.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between border-t border-slate-200 pt-1.5">
              <span className="font-bold text-slate-800">Total Single Block Parameters:</span>
              <span className="font-mono font-bold text-emerald-700">
                {params.blockTotal.toLocaleString()}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ImplementingTransformerBlock;