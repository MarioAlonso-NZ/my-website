import React, { useState, useMemo } from "react";

type TabId = "architecture" | "training";

interface TraceStep {
  id: string;
  label: string;
  shape: string;
  code: string;
  note: string;
  accent: "sky" | "indigo" | "amber" | "emerald";
}

interface EpochLog {
  epoch: number;
  stepLosses: { step: number; loss: number }[];
  valAccuracy: number;
}

const TRAIN_SAMPLES = 22_500;
const VAL_SAMPLES = 2_500;
const TEST_SAMPLES = 25_000;
const VOCAB_SIZE = 30_522; // bert-base-uncased

export function SentimentScopeNotebookLab() {
  const [activeTab, setActiveTab] = useState<TabId>("architecture");

  // Notebook config dictionary state
  const [batchSize, setBatchSize] = useState<number>(32);
  const [maxLength, setMaxLength] = useState<number>(128);
  const [dEmbed, setDEmbed] = useState<number>(128);
  const [layersNum, setLayersNum] = useState<number>(4);
  const [headsNum, setHeadsNum] = useState<number>(4);
  const [activeStepId, setActiveStepId] = useState<string>("mean-pool");

  // Training simulator state
  const [epochs, setEpochs] = useState<number>(3);
  const [completedEpochs, setCompletedEpochs] = useState<number>(1);

  const isDivisible = dEmbed % headsNum === 0;
  const headSize = isDivisible ? dEmbed / headsNum : Math.floor(dEmbed / headsNum);
  const stepsPerEpoch = Math.ceil(TRAIN_SAMPLES / batchSize);

  // Parameter count for SentimentScope DemoGPT
  const paramStats = useMemo(() => {
    const tokEmb = VOCAB_SIZE * dEmbed;
    const posEmb = maxLength * dEmbed;
    // Per Block: MHA (Q,K,V + Out with bias) + FFN (4x expand + project with bias) + 2*LN
    const mhaPerBlock = 4 * (dEmbed * dEmbed + dEmbed);
    const ffnPerBlock = 2 * (dEmbed * 4 * dEmbed) + 5 * dEmbed;
    const lnPerBlock = 4 * dEmbed;
    const allBlocks = layersNum * (mhaPerBlock + ffnPerBlock + lnPerBlock);
    const finalLn = 2 * dEmbed;
    const clsHead = dEmbed * 2; // bias=False
    const total = tokEmb + posEmb + allBlocks + finalLn + clsHead;
    return { tokEmb, posEmb, allBlocks, clsHead, total };
  }, [dEmbed, maxLength, layersNum]);

  // Forward pass trace matching SentimentScope_starter.ipynb
  const traceSteps: TraceStep[] = useMemo(
    () => [
      {
        id: "dataloader",
        label: "1. IMDBDataset Batch",
        shape: `input_ids: [${batchSize}, ${maxLength}]`,
        code: `encoded = self.tokenizer(review, truncation=True, padding="max_length", max_length=${maxLength}, return_tensors="pt")\ninput_ids = encoded["input_ids"].squeeze(0)`,
        note: `DataLoader yields batches of ${batchSize} reviews tokenized with bert-base-uncased (vocab=${VOCAB_SIZE.toLocaleString()}).`,
        accent: "sky",
      },
      {
        id: "embeddings",
        label: "2. Token + Pos Embeddings",
        shape: `[${batchSize}, ${maxLength}, ${dEmbed}]`,
        code: `x = self.token_embedding_layer(token_ids)\npositions = torch.arange(tokens_num, device=token_ids.device)\nx = x + self.positional_embedding_layer(positions).unsqueeze(0)`,
        note: `Maps token IDs and positions 0..${maxLength - 1} into ${dEmbed}-dim vectors.`,
        accent: "indigo",
      },
      {
        id: "blocks",
        label: `3. ${layersNum}× Transformer Blocks`,
        shape: `[${batchSize}, ${maxLength}, ${dEmbed}]`,
        code: `x = self.layers(x)  # ${layersNum}× Block(${headsNum} heads × ${headSize} dim)\nx = self.layer_norm(x)`,
        note: "Each Block applies Pre-LayerNorm, Multi-Head Attention, FeedForward (4× + GELU), and Residual Connections.",
        accent: "indigo",
      },
      {
        id: "mean-pool",
        label: "4. Mean Pooling (dim=1)",
        shape: `[${batchSize}, ${dEmbed}]`,
        code: `x = torch.mean(x, dim=1)  # Aggregate ${maxLength} token vectors → 1 review vector`,
        note: "Collapses the sequence dimension so each movie review is represented by a single pooled embedding.",
        accent: "amber",
      },
      {
        id: "cls-head",
        label: "5. Classification Head",
        shape: `[${batchSize}, 2]`,
        code: `logits = self.classification_head(x)  # nn.Linear(${dEmbed}, 2, bias=False)`,
        note: "Outputs 2 raw logits per review (class 0 = Negative, class 1 = Positive) for CrossEntropyLoss.",
        accent: "emerald",
      },
      {
        id: "argmax",
        label: "6. Prediction & Accuracy",
        shape: `predictions: [${batchSize}]`,
        code: `predictions = torch.argmax(logits, dim=1)\ntotal_correct += (predictions == labels).sum().item()`,
        note: "Inside calculate_accuracy() with model.eval() and torch.no_grad(), compares argmax predictions to true labels.",
        accent: "emerald",
      },
    ],
    [batchSize, maxLength, dEmbed, layersNum, headsNum, headSize]
  );

  const activeStep = traceSteps.find((s) => s.id === activeStepId) || traceSteps[0];

  // Simulated training logs matching the notebook's actual Epoch 1 loss trajectory (0.6934 -> 0.6025...)
  const trainingSimulation = useMemo(() => {
    const capacityBonus = (dEmbed >= 256 ? 2.1 : 0) + (layersNum >= 6 ? 1.8 : 0);
    const logs: EpochLog[] = [];
    const allLossPoints: { globalStep: number; loss: number }[] = [];

    for (let ep = 1; ep <= epochs; ep++) {
      const stepLosses: { step: number; loss: number }[] = [];
      for (let s = 100; s <= stepsPerEpoch; s += 100) {
        const progress = ((ep - 1) * stepsPerEpoch + s) / (epochs * stepsPerEpoch);
        const loss = Number(
          Math.max(0.24, 0.7 - 0.38 * Math.pow(progress, 0.72) + Math.sin(s * 0.05 + ep) * 0.012).toFixed(4)
        );
        stepLosses.push({ step: s, loss });
        if (ep <= completedEpochs) {
          allLossPoints.push({ globalStep: (ep - 1) * stepsPerEpoch + s, loss });
        }
      }

      // Epoch 0 random baseline is ~51%; climbs across epochs toward ~76%–84%
      const baseAcc = 51 + 26.5 * (1 - Math.exp(-ep * 0.78)) + capacityBonus;
      const valAccuracy = Number(Math.min(86.5, baseAcc).toFixed(2));
      logs.push({ epoch: ep, stepLosses, valAccuracy });
    }

    const latestValAcc =
      completedEpochs === 0 ? 51.0 : logs[Math.min(completedEpochs, epochs) - 1].valAccuracy;
    const estimatedTestAcc = Number(Math.max(50, latestValAcc - 0.85).toFixed(2));

    return { logs, allLossPoints, latestValAcc, estimatedTestAcc };
  }, [epochs, completedEpochs, stepsPerEpoch, dEmbed, layersNum]);

  // SVG Loss Curve
  const chart = useMemo(() => {
    const width = 440;
    const height = 140;
    const padX = 28;
    const padY = 16;
    const maxStep = Math.max(stepsPerEpoch, epochs * stepsPerEpoch);
    const maxLoss = 0.75;
    const minLoss = 0.2;

    const pts = trainingSimulation.allLossPoints.map((p) => {
      const x = padX + (p.globalStep / maxStep) * (width - padX * 2);
      const y =
        height - padY - ((p.loss - minLoss) / (maxLoss - minLoss)) * (height - padY * 2);
      return { ...p, x, y };
    });

    const path = pts
      .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)},${p.y.toFixed(1)}`)
      .join(" ");

    return { width, height, padX, padY, pts, path };
  }, [trainingSimulation.allLossPoints, stepsPerEpoch, epochs]);

  const accentBadge: Record<TraceStep["accent"], string> = {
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
            Course 5 · Final Project · SentimentScope Notebook Lab
          </p>
          <h2 className="text-2xl font-bold text-slate-900 mt-1">
            DemoGPT Binary Classifier &amp; Training Explorer
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Trace tensor shapes through <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded font-mono">IMDBDataset</code>{" "}
            and <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded font-mono">DemoGPT</code>, then simulate
            multi-epoch training toward the &gt;75% IMDB test accuracy goal.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="inline-flex rounded-lg bg-slate-100 p-1 border border-slate-200 self-start">
          <button
            type="button"
            onClick={() => setActiveTab("architecture")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition ${
              activeTab === "architecture"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Model &amp; Shapes
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("training")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition ${
              activeTab === "training"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Train &amp; Test (&gt;75%)
          </button>
        </div>
      </div>

      {/* Shared Config Bar */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-slate-800">
            Notebook <code className="font-mono text-indigo-600">config</code> Dictionary
          </h3>
          <span
            className={`text-xs font-mono px-2.5 py-0.5 rounded-full border ${
              isDivisible
                ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                : "bg-rose-50 text-rose-700 border-rose-200"
            }`}
          >
            head_size = {dEmbed} / {headsNum} = {headSize} ·{" "}
            {(paramStats.total / 1e6).toFixed(2)}M params
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          <label className="space-y-1">
            <span className="text-xs font-semibold text-slate-600 block">BATCH_SIZE</span>
            <select
              value={batchSize}
              onChange={(e) => setBatchSize(Number(e.target.value))}
              className="w-full text-xs font-mono bg-white border border-slate-300 rounded-lg px-2 py-1.5"
            >
              {[16, 32, 64].map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1">
            <span className="text-xs font-semibold text-slate-600 block">MAX_LENGTH</span>
            <select
              value={maxLength}
              onChange={(e) => setMaxLength(Number(e.target.value))}
              className="w-full text-xs font-mono bg-white border border-slate-300 rounded-lg px-2 py-1.5"
            >
              {[64, 128, 256].map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1">
            <span className="text-xs font-semibold text-slate-600 block">d_embed</span>
            <select
              value={dEmbed}
              onChange={(e) => setDEmbed(Number(e.target.value))}
              className="w-full text-xs font-mono bg-white border border-slate-300 rounded-lg px-2 py-1.5"
            >
              {[64, 128, 256].map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1">
            <span className="text-xs font-semibold text-slate-600 block">layers_num</span>
            <select
              value={layersNum}
              onChange={(e) => setLayersNum(Number(e.target.value))}
              className="w-full text-xs font-mono bg-white border border-slate-300 rounded-lg px-2 py-1.5"
            >
              {[2, 4, 6].map((v) => (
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
              className="w-full text-xs font-mono bg-white border border-slate-300 rounded-lg px-2 py-1.5"
            >
              {[2, 4, 8].map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-200 text-[11px] font-mono text-slate-600">
          <span>Train: {TRAIN_SAMPLES.toLocaleString()} ({stepsPerEpoch} steps/epoch)</span>
          <span>·</span>
          <span>Val: {VAL_SAMPLES.toLocaleString()}</span>
          <span>·</span>
          <span>Test: {TEST_SAMPLES.toLocaleString()}</span>
        </div>
      </div>

      {/* TAB 1: MODEL & TENSOR SHAPES */}
      {activeTab === "architecture" && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {traceSteps.map((step) => {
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
                  <div className="text-xs font-bold text-slate-900 mb-1.5">{step.label}</div>
                  <span
                    className={`inline-block text-[11px] font-mono px-2 py-0.5 rounded border ${accentBadge[step.accent]}`}
                  >
                    {step.shape}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                {activeStep.label}
              </span>
              <span className="text-xs font-mono text-emerald-400">{activeStep.shape}</span>
            </div>
            <pre className="bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs font-mono text-emerald-300 overflow-x-auto leading-relaxed">
              <code>{activeStep.code}</code>
            </pre>
            <p className="text-xs text-slate-300 leading-relaxed">{activeStep.note}</p>
          </div>
        </div>
      )}

      {/* TAB 2: TRAINING & TEST ACCURACY SIMULATOR */}
      {activeTab === "training" && (
        <div className="space-y-5">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-4">
            <label className="space-y-1 min-w-[180px]">
              <span className="text-xs font-semibold text-slate-700 flex justify-between">
                <span>Total EPOCHS</span>
                <span className="font-mono text-indigo-600">{epochs}</span>
              </span>
              <input
                type="range"
                min={3}
                max={6}
                step={1}
                value={epochs}
                onChange={(e) => {
                  const next = Number(e.target.value);
                  setEpochs(next);
                  setCompletedEpochs((c) => Math.min(c, next));
                }}
                className="w-full accent-indigo-600"
              />
            </label>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setCompletedEpochs((c) => Math.min(epochs, c + 1))}
                disabled={completedEpochs >= epochs}
                className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-40 transition"
              >
                Train Next Epoch ({completedEpochs}/{epochs})
              </button>
              <button
                type="button"
                onClick={() => setCompletedEpochs(epochs)}
                disabled={completedEpochs >= epochs}
                className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 disabled:opacity-40 transition"
              >
                Finish All Epochs
              </button>
              <button
                type="button"
                onClick={() => setCompletedEpochs(0)}
                className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 transition"
              >
                Reset (Untrained)
              </button>
            </div>
          </div>

          {/* Dark Console: Loss Curve & Evaluation Metrics */}
          <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                AdamW (lr=3e-4) · CrossEntropyLoss Trajectory
              </span>
              <div className="flex items-center gap-3 text-xs font-mono">
                <span className="text-sky-300">
                  Val Acc: {trainingSimulation.latestValAcc.toFixed(2)}%
                </span>
                <span
                  className={`px-2 py-0.5 rounded border font-bold ${
                    trainingSimulation.estimatedTestAcc > 75
                      ? "bg-emerald-950 text-emerald-300 border-emerald-700"
                      : "bg-amber-950 text-amber-300 border-amber-700"
                  }`}
                >
                  Test Acc: {trainingSimulation.estimatedTestAcc.toFixed(2)}%{" "}
                  {trainingSimulation.estimatedTestAcc > 75 ? "✓ (>75%)" : "(target >75%)"}
                </span>
              </div>
            </div>

            <svg
              viewBox={`0 0 ${chart.width} ${chart.height}`}
              className="w-full h-36"
              role="img"
              aria-label="Training loss curve"
            >
              {[0.3, 0.5, 0.7].map((lvl) => {
                const y =
                  chart.height -
                  chart.padY -
                  ((lvl - 0.2) / 0.55) * (chart.height - chart.padY * 2);
                return (
                  <g key={lvl}>
                    <line
                      x1={chart.padX}
                      y1={y}
                      x2={chart.width - chart.padX}
                      y2={y}
                      stroke="#1e293b"
                      strokeWidth="1"
                    />
                    <text x={2} y={y + 3} fill="#64748b" fontSize="9" fontFamily="monospace">
                      {lvl.toFixed(1)}
                    </text>
                  </g>
                );
              })}

              {chart.pts.length > 1 && (
                <path
                  d={chart.path}
                  fill="none"
                  stroke="#34d399"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
              )}

              {chart.pts.length > 0 && (
                <circle
                  cx={chart.pts[chart.pts.length - 1].x}
                  cy={chart.pts[chart.pts.length - 1].y}
                  r="4"
                  fill="#fbbf24"
                />
              )}
            </svg>

            {/* Epoch Console Output */}
            <div className="bg-slate-950 border border-slate-800 rounded-lg p-3 font-mono text-[11px] space-y-1 max-h-36 overflow-y-auto">
              {completedEpochs === 0 ? (
                <div className="text-amber-300">
                  Untrained baseline — Validation Accuracy: 51.00% (random weights)
                </div>
              ) : (
                trainingSimulation.logs.slice(0, completedEpochs).map((log) => (
                  <div key={log.epoch} className="text-slate-300">
                    <span className="text-sky-400">
                      Epoch [{log.epoch}/{epochs}]
                    </span>{" "}
                    Final Step Loss:{" "}
                    <span className="text-amber-300">
                      {log.stepLosses[log.stepLosses.length - 1]?.loss.toFixed(4)}
                    </span>{" "}
                    →{" "}
                    <span className="text-emerald-400 font-bold">
                      Validation Accuracy: {log.valAccuracy.toFixed(2)}%
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default SentimentScopeNotebookLab;