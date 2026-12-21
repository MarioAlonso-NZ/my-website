import React, { useState, useMemo } from "react";

interface WorkflowStage {
  id: number;
  title: string;
  short: string;
  role: string;
  code: string;
  accent: "sky" | "indigo" | "amber" | "rose" | "emerald";
}

const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    id: 0,
    title: "1. Data Loading",
    short: "DataLoader",
    role: "Loads a batch of input token IDs and target token IDs (shifted by 1 position).",
    code: `inputs, targets = next(iter(train_loader))`,
    accent: "sky",
  },
  {
    id: 1,
    title: "2. Model Prediction",
    short: "Forward Pass",
    role: "Passes inputs through DemoGPT to produce raw vocabulary scores (logits).",
    code: `logits = model(inputs)  # shape: [B, T, vocab_size]`,
    accent: "indigo",
  },
  {
    id: 2,
    title: "3. Loss Calculation",
    short: "Loss Function",
    role: "Compares predicted logits against actual targets to quantify prediction error.",
    code: `loss = F.cross_entropy(logits.view(-1, vocab_size), targets.view(-1))`,
    accent: "amber",
  },
  {
    id: 3,
    title: "4. Backpropagation",
    short: "Gradients",
    role: "Computes gradients of the loss with respect to every trainable parameter.",
    code: `optimizer.zero_grad()\nloss.backward()`,
    accent: "rose",
  },
  {
    id: 4,
    title: "5. Parameter Update",
    short: "Optimizer",
    role: "Updates model weights and biases in the direction that minimizes the loss.",
    code: `optimizer.step()`,
    accent: "emerald",
  },
  {
    id: 5,
    title: "6. Repeat (Epochs)",
    short: "Next Batch",
    role: "Repeats across many batches and epochs so predictions steadily improve.",
    code: `for epoch in range(epochs):\n    for inputs, targets in train_loader:\n        ...`,
    accent: "indigo",
  },
];

const SAMPLE_BATCHES = [
  { input: ["The", "cat", "sat", "on"], target: ["cat", "sat", "on", "the"] },
  { input: ["cat", "sat", "on", "the"], target: ["sat", "on", "the", "mat"] },
  { input: ["First", "Citizen", ":", "Before"], target: ["Citizen", ":", "Before", "we"] },
  { input: ["we", "proceed", "any", "further"], target: ["proceed", "any", "further", ","] },
];

export function TrainingTheModel() {
  const [activeStageIdx, setActiveStageIdx] = useState<number>(2);
  const [iteration, setIteration] = useState<number>(0);
  const [learningRate, setLearningRate] = useState<number>(0.01);
  const [batchesPerEpoch, setBatchesPerEpoch] = useState<number>(4);
  const [lossHistory, setLossHistory] = useState<number[]>([4.17]); // ~ln(65) untrained

  const currentEpoch = Math.floor(iteration / batchesPerEpoch) + 1;
  const currentBatch = SAMPLE_BATCHES[iteration % SAMPLE_BATCHES.length];
  const currentLoss = lossHistory[lossHistory.length - 1];
  const activeStage = WORKFLOW_STAGES[activeStageIdx];

  // Derived target probability from cross-entropy loss: p = e^(-loss)
  const targetProb = Math.min(0.99, Math.exp(-currentLoss));
  // Simulated gradient norm decreases as loss converges
  const gradNorm = Number((Math.max(0.08, currentLoss * 0.62)).toFixed(3));

  const runIterations = (count: number) => {
    setLossHistory((prev) => {
      const next = [...prev];
      let lastLoss = next[next.length - 1];
      for (let i = 0; i < count; i++) {
        const stepNum = prev.length + i;
        // Smooth exponential decay with slight mini-batch noise; high LR oscillates slightly
        const decayRate = Math.min(0.28, learningRate * 9.5);
        const noise = Math.sin(stepNum * 2.7) * (learningRate > 0.04 ? 0.14 : 0.04);
        lastLoss = Math.max(0.22, lastLoss * (1 - decayRate) + 0.03 + noise);
        next.push(Number(lastLoss.toFixed(3)));
      }
      return next.slice(-30);
    });
    setIteration((prev) => prev + count);
  };

  const handleStepStage = () => {
    const nextStage = (activeStageIdx + 1) % WORKFLOW_STAGES.length;
    setActiveStageIdx(nextStage);
    if (nextStage === 0) {
      runIterations(1);
    }
  };

  const handleReset = () => {
    setIteration(0);
    setActiveStageIdx(0);
    setLossHistory([4.17]);
  };

  // Inline SVG Loss Curve
  const chart = useMemo(() => {
    const width = 420;
    const height = 140;
    const padX = 24;
    const padY = 16;
    const maxLoss = 4.5;
    const minLoss = 0;

    const pts = lossHistory.map((val, idx) => {
      const x =
        lossHistory.length === 1
          ? padX
          : padX + (idx / (lossHistory.length - 1)) * (width - padX * 2);
      const y =
        height - padY - ((val - minLoss) / (maxLoss - minLoss)) * (height - padY * 2);
      return { x, y, val };
    });

    const path = pts
      .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)},${p.y.toFixed(1)}`)
      .join(" ");

    return { width, height, padX, padY, pts, path };
  }, [lossHistory]);

  const accentBadge: Record<WorkflowStage["accent"], string> = {
    sky: "bg-sky-100 text-sky-800 border-sky-200",
    indigo: "bg-indigo-100 text-indigo-800 border-indigo-200",
    amber: "bg-amber-100 text-amber-800 border-amber-200",
    rose: "bg-rose-100 text-rose-800 border-rose-200",
    emerald: "bg-emerald-100 text-emerald-800 border-emerald-200",
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
            Course 5 · Lesson 2 · Training the Model
          </p>
          <h2 className="text-2xl font-bold text-slate-900 mt-1">
            DemoGPT Training Loop Simulator
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Step through the 6-stage training workflow—from DataLoader batches to loss calculation,
            backpropagation, and optimizer updates.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start">
          <span className="text-xs font-mono px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200">
            Epoch {currentEpoch} · Iter {iteration}
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleStepStage}
              className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition"
            >
              Next Stage ({activeStageIdx + 1}/6)
            </button>
            <button
              type="button"
              onClick={() => runIterations(1)}
              className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition"
            >
              +1 Iteration
            </button>
            <button
              type="button"
              onClick={() => runIterations(5)}
              className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-sky-600 text-white hover:bg-sky-700 transition"
            >
              +5 Iterations
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 transition"
            >
              Reset
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-200">
          <label className="space-y-1">
            <span className="text-xs font-semibold text-slate-600 flex justify-between">
              <span>Optimizer Learning Rate (lr)</span>
              <span className="font-mono text-indigo-600">{learningRate.toFixed(3)}</span>
            </span>
            <input
              type="range"
              min={0.002}
              max={0.05}
              step={0.002}
              value={learningRate}
              onChange={(e) => setLearningRate(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
          </label>

          <label className="space-y-1">
            <span className="text-xs font-semibold text-slate-600 flex justify-between">
              <span>Batches per Epoch</span>
              <span className="font-mono text-indigo-600">{batchesPerEpoch}</span>
            </span>
            <input
              type="range"
              min={2}
              max={8}
              step={1}
              value={batchesPerEpoch}
              onChange={(e) => setBatchesPerEpoch(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
          </label>
        </div>
      </div>

      {/* 6-Stage Training Workflow Selector */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
        {WORKFLOW_STAGES.map((stage) => {
          const isSelected = stage.id === activeStageIdx;
          return (
            <button
              key={stage.id}
              type="button"
              onClick={() => setActiveStageIdx(stage.id)}
              className={`text-left p-3 rounded-xl border transition ${
                isSelected
                  ? "bg-indigo-50/70 border-indigo-400 ring-2 ring-indigo-200"
                  : "bg-white border-slate-200 hover:bg-slate-50"
              }`}
            >
              <div className="text-xs font-bold text-slate-800 mb-1.5">{stage.title}</div>
              <span
                className={`inline-block text-[10px] font-mono px-2 py-0.5 rounded border ${accentBadge[stage.accent]}`}
              >
                {stage.short}
              </span>
            </button>
          );
        })}
      </div>

      {/* Dark Console: Active Stage + Batch Snapshot */}
      <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
          <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
            Active Stage · {activeStage.title}
          </span>
          <span className="text-xs font-mono text-amber-300">
            Loss: {currentLoss.toFixed(3)} · Grad Norm: {gradNorm}
          </span>
        </div>

        <pre className="text-xs font-mono text-emerald-300 overflow-x-auto leading-relaxed">
          <code>{activeStage.code}</code>
        </pre>

        <p className="text-xs text-slate-300 leading-relaxed">{activeStage.role}</p>

        {/* Current Batch Inputs vs Targets */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-slate-800 text-xs font-mono">
          <div className="bg-slate-950 border border-slate-800 rounded-lg p-2.5">
            <span className="text-[10px] uppercase text-sky-400 block mb-1">
              Inputs (x)
            </span>
            <div className="flex flex-wrap gap-1.5">
              {currentBatch.input.map((tok, i) => (
                <span key={i} className="px-1.5 py-0.5 rounded bg-slate-800 text-sky-200">
                  &quot;{tok}&quot;
                </span>
              ))}
            </div>
          </div>

          <div className="bg-slate-950 border border-slate-800 rounded-lg p-2.5">
            <span className="text-[10px] uppercase text-emerald-400 block mb-1">
              Targets (y, shifted +1)
            </span>
            <div className="flex flex-wrap gap-1.5">
              {currentBatch.target.map((tok, i) => (
                <span key={i} className="px-1.5 py-0.5 rounded bg-slate-800 text-emerald-300">
                  &quot;{tok}&quot;
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Live Loss Curve & Confidence */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-slate-800">Training Loss Over Iterations</h3>
          <span className="text-xs font-mono text-emerald-700 font-semibold">
            Avg Target Token Confidence: {(targetProb * 100).toFixed(1)}%
          </span>
        </div>

        <div className="bg-slate-900 rounded-xl p-3">
          <svg
            viewBox={`0 0 ${chart.width} ${chart.height}`}
            className="w-full h-36"
            role="img"
            aria-label="Training loss curve"
          >
            {/* Horizontal grid lines */}
            {[1, 2, 3, 4].map((lvl) => {
              const y =
                chart.height -
                chart.padY -
                (lvl / 4.5) * (chart.height - chart.padY * 2);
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
                  <text
                    x={4}
                    y={y + 3}
                    fill="#64748b"
                    fontSize="9"
                    fontFamily="monospace"
                  >
                    {lvl}.0
                  </text>
                </g>
              );
            })}

            {/* Loss Path */}
            {chart.pts.length > 1 && (
              <path
                d={chart.path}
                fill="none"
                stroke="#34d399"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}

            {/* Latest Point */}
            {chart.pts.length > 0 && (
              <circle
                cx={chart.pts[chart.pts.length - 1].x}
                cy={chart.pts[chart.pts.length - 1].y}
                r="4"
                fill="#fbbf24"
              />
            )}
          </svg>
        </div>
      </div>
    </div>
  );
}

export default TrainingTheModel;