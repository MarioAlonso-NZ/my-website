import React, { useState, useMemo } from "react";

type TabId = "loop" | "progress";

interface LoopStep {
  id: string;
  label: string;
  shape: string;
  code: string;
  detail: string;
  accent: "sky" | "indigo" | "amber" | "rose" | "emerald";
}

interface ProgressCheckpoint {
  step: number;
  loss: number;
  stageLabel: string;
  sampleOutput: string;
}

const PROGRESS_CHECKPOINTS: ProgressCheckpoint[] = [
  {
    step: 0,
    loss: 4.182,
    stageLabel: "Untrained (Random Weights)",
    sampleOutput: `qZ!x,M;p'K\n$v3b?W:r.eT-aN&yJ\nL!oP?u,cX;zQ'mB`,
  },
  {
    step: 100,
    loss: 3.104,
    stageLabel: "Early Character Frequencies",
    sampleOutput: `the an to s e,\nhe nd at in th\nI, ou er a he s`,
  },
  {
    step: 500,
    loss: 2.318,
    stageLabel: "Basic Words & Line Structure",
    sampleOutput: `And the king of the\nWhat is my lord, and\nTo be the man that`,
  },
  {
    step: 1500,
    loss: 1.792,
    stageLabel: "Character Names & Dialogue",
    sampleOutput: `MENENIUS:\nWhat news, my lord? We have\nheard the people speak.\n\nFIRST CITIZEN:\nThey are all resolved.`,
  },
  {
    step: 3000,
    loss: 1.465,
    stageLabel: "Coherent Phrases & Rhythm",
    sampleOutput: `CORIOLANUS:\nYou common cry of curs! whose breath I hate\nAs reek o' the rotten fens, whose loves I prize\nAs the dead carcasses of unburied men.`,
  },
  {
    step: 5000,
    loss: 1.241,
    stageLabel: "Shakespearean Style",
    sampleOutput: `FIRST CITIZEN:\nBefore we proceed any further, hear me speak.\n\nALL:\nSpeak, speak.\n\nFIRST CITIZEN:\nYou are all resolved rather to die than to famish?`,
  },
];

export function TrainingWithPyTorch() {
  const [activeTab, setActiveTab] = useState<TabId>("loop");

  // Hyperparameters matching the lesson
  const [batchSize, setBatchSize] = useState<number>(64);
  const [contextSize, setContextSize] = useState<number>(256);
  const [vocabSize, setVocabSize] = useState<number>(65);
  const [trainIterations, setTrainIterations] = useState<number>(5000);
  const [evalInterval, setEvalInterval] = useState<number>(100);
  const [learningRate, setLearningRate] = useState<number>(0.0003);

  // Tab 1: Active loop step
  const [activeStepId, setActiveStepId] = useState<string>("reshape");

  // Tab 2: Progress checkpoint index
  const [checkpointIdx, setCheckpointIdx] = useState<number>(3);

  const totalSamples = trainIterations * batchSize;
  const totalTokensPerStep = batchSize * contextSize;
  const evalCount = Math.floor(trainIterations / evalInterval) + 1;

  const loopSteps: LoopStep[] = useMemo(
    () => [
      {
        id: "batch",
        label: "1. Fetch Mini-Batch",
        shape: `input, targets: [${batchSize}, ${contextSize}]`,
        code: `model.train()\ninput, targets = sample\ninput, targets = input.to(device), targets.to(device)`,
        detail: `RandomSampler(replacement=True, num_samples=${totalSamples.toLocaleString()}) draws ${batchSize} sequences of length ${contextSize} and moves them to GPU/CPU.`,
        accent: "sky",
      },
      {
        id: "forward",
        label: "2. Forward Pass",
        shape: `logits: [${batchSize}, ${contextSize}, ${vocabSize}]`,
        code: `logits = model(input)`,
        detail: `Computes raw vocabulary scores (${vocabSize} logits) for every token position in all ${batchSize} sequences.`,
        accent: "indigo",
      },
      {
        id: "reshape",
        label: "3. Reshape for Cross-Entropy",
        shape: `[${totalTokensPerStep.toLocaleString()}, ${vocabSize}] vs [${totalTokensPerStep.toLocaleString()}]`,
        code: `logits_view = logits.view(${batchSize} * ${contextSize}, ${vocabSize})\ntargets_view = targets.view(${batchSize} * ${contextSize})`,
        detail: `F.cross_entropy expects 2D logits [N, C] and 1D targets [N]. Flattening batch × context merges them into N = ${totalTokensPerStep.toLocaleString()} token predictions.`,
        accent: "amber",
      },
      {
        id: "loss",
        label: "4. Cross-Entropy Loss",
        shape: `loss: scalar ()`,
        code: `loss = F.cross_entropy(logits_view, targets_view)`,
        detail: "Combines log-softmax and negative log-likelihood to measure how far predictions are from the actual next tokens.",
        accent: "amber",
      },
      {
        id: "backward",
        label: "5. Backpropagation",
        shape: `param.grad populated`,
        code: `loss.backward()`,
        detail: "Computes gradients of the scalar loss with respect to every trainable parameter in DemoGPT.",
        accent: "rose",
      },
      {
        id: "step",
        label: "6. AdamW Step & Zero Grad",
        shape: `weights updated`,
        code: `optimizer.step()\noptimizer.zero_grad(set_to_none=True)`,
        detail: `AdamW (lr=${learningRate}) updates weights with decoupled weight decay, then clears gradients (set_to_none=True saves memory) before the next step.`,
        accent: "emerald",
      },
    ],
    [batchSize, contextSize, vocabSize, totalSamples, totalTokensPerStep, learningRate]
  );

  const activeStep = loopSteps.find((s) => s.id === activeStepId) || loopSteps[0];
  const currentCheckpoint = PROGRESS_CHECKPOINTS[checkpointIdx];

  // SVG Loss Curve for Tab 2
  const chart = useMemo(() => {
    const width = 420;
    const height = 140;
    const padX = 28;
    const padY = 16;
    const maxStep = 5000;
    const maxLoss = 4.5;

    const pts = PROGRESS_CHECKPOINTS.map((cp, idx) => {
      const x = padX + (cp.step / maxStep) * (width - padX * 2);
      const y = height - padY - (cp.loss / maxLoss) * (height - padY * 2);
      return { ...cp, idx, x, y };
    });

    const path = pts
      .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)},${p.y.toFixed(1)}`)
      .join(" ");

    return { width, height, padX, padY, pts, path };
  }, []);

  const accentBadge: Record<LoopStep["accent"], string> = {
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
            Course 5 · Lesson 2 · Training the Model with PyTorch
          </p>
          <h2 className="text-2xl font-bold text-slate-900 mt-1">
            PyTorch Training Loop &amp; Progress Explorer
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Inspect <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded font-mono">RandomSampler</code>,{" "}
            <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded font-mono">AdamW</code>, tensor{" "}
            <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded font-mono">.view()</code> reshaping, and how
            generated text evolves across 5,000 iterations.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="inline-flex rounded-lg bg-slate-100 p-1 border border-slate-200 self-start">
          <button
            type="button"
            onClick={() => setActiveTab("loop")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition ${
              activeTab === "loop"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Training Loop &amp; Shapes
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("progress")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition ${
              activeTab === "progress"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Eval &amp; Progress
          </button>
        </div>
      </div>

      {/* TAB 1: TRAINING LOOP & RESHAPING */}
      {activeTab === "loop" && (
        <div className="space-y-5">
          {/* Hyperparameters Panel */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-slate-800">Training Setup &amp; Hyperparameters</h3>
              <span className="text-xs font-mono bg-indigo-50 text-indigo-700 border border-indigo-200 px-2.5 py-0.5 rounded-full">
                num_samples = {totalSamples.toLocaleString()} · {evalCount} evals
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              <label className="space-y-1">
                <span className="text-xs font-semibold text-slate-600 block">batch_size</span>
                <select
                  value={batchSize}
                  onChange={(e) => setBatchSize(Number(e.target.value))}
                  className="w-full text-xs font-mono bg-white border border-slate-300 rounded-lg px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  {[16, 32, 64, 128].map((v) => (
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
                <span className="text-xs font-semibold text-slate-600 block">vocab_size</span>
                <select
                  value={vocabSize}
                  onChange={(e) => setVocabSize(Number(e.target.value))}
                  className="w-full text-xs font-mono bg-white border border-slate-300 rounded-lg px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  {[65, 128, 1000].map((v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1">
                <span className="text-xs font-semibold text-slate-600 block">iterations</span>
                <select
                  value={trainIterations}
                  onChange={(e) => setTrainIterations(Number(e.target.value))}
                  className="w-full text-xs font-mono bg-white border border-slate-300 rounded-lg px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  {[1000, 2500, 5000, 10000].map((v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1">
                <span className="text-xs font-semibold text-slate-600 block">eval_every</span>
                <select
                  value={evalInterval}
                  onChange={(e) => setEvalInterval(Number(e.target.value))}
                  className="w-full text-xs font-mono bg-white border border-slate-300 rounded-lg px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  {[50, 100, 250, 500].map((v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                </select>
              </label>

              <label className="space-y-1">
                <span className="text-xs font-semibold text-slate-600 block">AdamW lr</span>
                <select
                  value={learningRate}
                  onChange={(e) => setLearningRate(Number(e.target.value))}
                  className="w-full text-xs font-mono bg-white border border-slate-300 rounded-lg px-2 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  {[0.0001, 0.0003, 0.001, 0.003].map((v) => (
                    <option key={v} value={v}>
                      {v}
                    </option>
                  ))}
                </select>
              </label>
            </div>
          </div>

          {/* Step Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {loopSteps.map((step) => {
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
                  <div className="text-xs font-bold text-slate-800 mb-1.5">{step.label}</div>
                  <span
                    className={`inline-block text-[11px] font-mono px-2 py-0.5 rounded border ${accentBadge[step.accent]}`}
                  >
                    {step.shape}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Dark Console Inspector */}
          <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                PyTorch Training Step · {activeStep.label}
              </span>
              <span className="text-xs font-mono text-emerald-400">{activeStep.shape}</span>
            </div>
            <pre className="text-xs font-mono text-slate-100 overflow-x-auto leading-relaxed">
              <code>{activeStep.code}</code>
            </pre>
            <p className="text-xs text-slate-300 leading-relaxed">{activeStep.detail}</p>
          </div>
        </div>
      )}

      {/* TAB 2: EVALUATION & TRAINING PROGRESS */}
      {activeTab === "progress" && (
        <div className="space-y-5">
          {/* Checkpoint Scrubber */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-slate-800">
                Scrub Training Progress (Evaluated Every 100 Steps)
              </h3>
              <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                Step {currentCheckpoint.step} · Loss {currentCheckpoint.loss.toFixed(3)}
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {PROGRESS_CHECKPOINTS.map((cp, idx) => (
                <button
                  key={cp.step}
                  type="button"
                  onClick={() => setCheckpointIdx(idx)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold border transition ${
                    idx === checkpointIdx
                      ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                      : "bg-white text-slate-700 border-slate-300 hover:bg-slate-100"
                  }`}
                >
                  Step {cp.step}
                </button>
              ))}
            </div>
          </div>

          {/* Loss Curve SVG */}
          <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-sky-400 font-bold uppercase tracking-wider">
                Loss Trajectory (0 → 5,000 Iterations)
              </span>
              <span className="text-amber-300">{currentCheckpoint.stageLabel}</span>
            </div>

            <svg
              viewBox={`0 0 ${chart.width} ${chart.height}`}
              className="w-full h-36"
              role="img"
              aria-label="Training loss trajectory"
            >
              {[1, 2, 3, 4].map((lvl) => {
                const y =
                  chart.height - chart.padY - (lvl / 4.5) * (chart.height - chart.padY * 2);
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

              <path
                d={chart.path}
                fill="none"
                stroke="#34d399"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {chart.pts.map((pt) => {
                const isActive = pt.idx === checkpointIdx;
                return (
                  <g
                    key={pt.step}
                    onClick={() => setCheckpointIdx(pt.idx)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r={isActive ? 6 : 3.5}
                      fill={isActive ? "#fbbf24" : "#818cf8"}
                      stroke="#0f172a"
                      strokeWidth="1.5"
                    />
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Simulated Console Log Output */}
          <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-2.5 font-mono text-xs">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-emerald-400 font-bold">
                Step {currentCheckpoint.step}. Loss {currentCheckpoint.loss.toFixed(3)}
              </span>
              <span className="text-slate-400">generate_with_prompt(model, tokenizer, &quot;\n&quot;)</span>
            </div>
            <div className="text-sky-300 font-semibold">Demo GPT:</div>
            <pre className="bg-slate-950 border border-slate-800 rounded-lg p-3 text-slate-100 whitespace-pre-wrap leading-relaxed">
              {currentCheckpoint.sampleOutput}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}

export default TrainingWithPyTorch;