import React, { useState, useMemo } from "react";

interface LossPoint {
  step: number;
  loss: number;
}

const TOTAL_TOKENS = 100_000;

export function CalculateValidationLoss() {
  // 1. Dataset split & validation settings (matching the lesson solution)
  const [trainSplit, setTrainSplit] = useState<number>(0.9);
  const [valEvery, setValEvery] = useState<number>(10);
  const [batchesNum, setBatchesNum] = useState<number>(10);
  const [simulateOverfit, setSimulateOverfit] = useState<boolean>(false);

  // 2. Simulated training & validation history
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [trainHistory, setTrainHistory] = useState<LossPoint[]>([{ step: 0, loss: 4.17 }]);
  const [valHistory, setValHistory] = useState<LossPoint[]>([{ step: 0, loss: 4.19 }]);

  const trainCount = Math.floor(trainSplit * TOTAL_TOKENS);
  const valCount = TOTAL_TOKENS - trainCount;

  const latestTrain = trainHistory[trainHistory.length - 1];
  const latestVal = valHistory[valHistory.length - 1];
  const gap = latestVal.loss - latestTrain.loss;

  // Step the training loop forward by `stepsToAdd` iterations
  const runSteps = (stepsToAdd: number) => {
    const nextTrain = [...trainHistory];
    const nextVal = [...valHistory];
    let step = currentStep;

    // Fewer validation batches -> slightly noisier validation estimate
    const valNoiseAmp = 0.22 / Math.sqrt(batchesNum);

    for (let i = 0; i < stepsToAdd; i++) {
      step += 1;

      // Training loss decays smoothly with mini-batch jitter
      const baseTrain = 0.55 + 3.62 * Math.exp(-step / 48);
      const trainJitter = Math.sin(step * 1.9) * 0.06;
      const tLoss = Number(Math.max(0.28, baseTrain + trainJitter).toFixed(3));
      nextTrain.push({ step, loss: tLoss });

      // Validation loss is only computed every `valEvery` steps
      if (step % valEvery === 0) {
        let baseVal = 0.72 + 3.47 * Math.exp(-step / 52);
        if (simulateOverfit && step > 60) {
          // Classic overfitting: validation loss rises while training loss keeps dropping
          baseVal += ((step - 60) / 140) * 1.15;
        }
        const valJitter = Math.cos(step * 1.3) * valNoiseAmp;
        const vLoss = Number(Math.max(0.45, baseVal + valJitter).toFixed(3));
        nextVal.push({ step, loss: vLoss });
      }
    }

    setCurrentStep(step);
    setTrainHistory(nextTrain);
    setValHistory(nextVal);
  };

  const handleReset = () => {
    setCurrentStep(0);
    setTrainHistory([{ step: 0, loss: 4.17 }]);
    setValHistory([{ step: 0, loss: 4.19 }]);
  };

  // Inline SVG Dual-Line Chart (aligned by step number)
  const chart = useMemo(() => {
    const width = 460;
    const height = 175;
    const padX = 32;
    const padY = 18;
    const maxStep = Math.max(50, currentStep);
    const maxLoss = 4.5;

    const toX = (s: number) => padX + (s / maxStep) * (width - padX * 2);
    const toY = (l: number) =>
      height - padY - (Math.min(maxLoss, l) / maxLoss) * (height - padY * 2);

    const trainPath = trainHistory
      .map((p, i) => `${i === 0 ? "M" : "L"} ${toX(p.step).toFixed(1)},${toY(p.loss).toFixed(1)}`)
      .join(" ");

    const valPath = valHistory
      .map((p, i) => `${i === 0 ? "M" : "L"} ${toX(p.step).toFixed(1)},${toY(p.loss).toFixed(1)}`)
      .join(" ");

    const valDots = valHistory.map((p) => ({
      ...p,
      cx: toX(p.step),
      cy: toY(p.loss),
    }));

    return { width, height, padX, padY, maxStep, trainPath, valPath, valDots };
  }, [trainHistory, valHistory, currentStep]);

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
            Course 5 · Lesson 2 · Solution: Calculate Validation Loss
          </p>
          <h2 className="text-2xl font-bold text-slate-900 mt-1">
            Validation Loss &amp; Split Explorer
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Split tokenized text into train/validation loaders, average{" "}
            <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded font-mono">
              batches_num
            </code>{" "}
            under <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded font-mono">model.eval()</code>, and
            align step-indexed loss curves.
          </p>
        </div>

        <span className="text-xs font-mono px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200 self-start">
          Step {currentStep} · Val Evals: {valHistory.length}
        </span>
      </div>

      {/* Section 1: Splitting the Dataset */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-slate-800">1. Dataset Split (tokenized_text)</h3>
          <span className="text-xs font-mono text-slate-600">
            train_split = <strong className="text-indigo-600">{trainSplit.toFixed(2)}</strong>
          </span>
        </div>

        <input
          type="range"
          min={0.7}
          max={0.95}
          step={0.05}
          value={trainSplit}
          onChange={(e) => setTrainSplit(Number(e.target.value))}
          className="w-full accent-indigo-600"
        />

        {/* Visual Split Bar */}
        <div className="w-full h-6 rounded-lg overflow-hidden flex text-[11px] font-mono font-bold">
          <div
            className="bg-sky-500 text-white flex items-center justify-center transition-all"
            style={{ width: `${trainSplit * 100}%` }}
          >
            train_data ({trainCount.toLocaleString()} tokens)
          </div>
          <div
            className="bg-emerald-500 text-white flex items-center justify-center transition-all"
            style={{ width: `${(1 - trainSplit) * 100}%` }}
          >
            val ({valCount.toLocaleString()})
          </div>
        </div>
      </div>

      {/* Section 2: Validation Controls */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <label className="space-y-1">
            <span className="text-xs font-semibold text-slate-600 flex justify-between">
              <span>Validate Every N Steps</span>
              <span className="font-mono text-indigo-600">{valEvery}</span>
            </span>
            <select
              value={valEvery}
              onChange={(e) => {
                setValEvery(Number(e.target.value));
                handleReset();
              }}
              className="w-full text-xs font-mono bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {[5, 10, 20, 25].map((v) => (
                <option key={v} value={v}>
                  Every {v} steps
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-1">
            <span className="text-xs font-semibold text-slate-600 flex justify-between">
              <span>batches_num (Averaged)</span>
              <span className="font-mono text-indigo-600">{batchesNum}</span>
            </span>
            <select
              value={batchesNum}
              onChange={(e) => setBatchesNum(Number(e.target.value))}
              className="w-full text-xs font-mono bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              {[1, 5, 10, 25].map((v) => (
                <option key={v} value={v}>
                  {v} {v === 1 ? "batch (noisy)" : "batches"}
                </option>
              ))}
            </select>
          </label>

          <div className="space-y-1">
            <span className="text-xs font-semibold text-slate-600 block">Generalization Regime</span>
            <button
              type="button"
              onClick={() => {
                setSimulateOverfit((prev) => !prev);
                handleReset();
              }}
              className={`w-full text-xs font-semibold py-1.5 px-3 rounded-lg border transition ${
                simulateOverfit
                  ? "bg-rose-50 border-rose-300 text-rose-700"
                  : "bg-emerald-50 border-emerald-300 text-emerald-700"
              }`}
            >
              {simulateOverfit ? "Overfitting (Val Rises)" : "Healthy Fit (Balanced)"}
            </button>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-200">
          <button
            type="button"
            onClick={() => runSteps(10)}
            className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition"
          >
            +10 Steps
          </button>
          <button
            type="button"
            onClick={() => runSteps(50)}
            className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 transition"
          >
            +50 Steps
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

      {/* Section 3: Dual-Line Chart (Training vs Validation Loss) */}
      <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
          <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
            Training vs. Validation Loss (Aligned by Step)
          </span>
          <div className="flex items-center gap-3 text-xs font-mono">
            <span className="text-sky-400">● Train: {latestTrain.loss.toFixed(3)}</span>
            <span className="text-amber-400">● Val: {latestVal.loss.toFixed(3)}</span>
            <span className={gap > 0.45 ? "text-rose-400 font-bold" : "text-emerald-400"}>
              Gap: {gap >= 0 ? "+" : ""}
              {gap.toFixed(3)}
            </span>
          </div>
        </div>

        <svg
          viewBox={`0 0 ${chart.width} ${chart.height}`}
          className="w-full h-44"
          role="img"
          aria-label="Training and validation loss chart"
        >
          {/* Grid lines */}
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
                <text x={4} y={y + 3} fill="#64748b" fontSize="9" fontFamily="monospace">
                  {lvl}.0
                </text>
              </g>
            );
          })}

          {/* Training Loss Line (recorded every step) */}
          {trainHistory.length > 1 && (
            <path
              d={chart.trainPath}
              fill="none"
              stroke="#38bdf8"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          )}

          {/* Validation Loss Line (recorded every valEvery steps) */}
          {valHistory.length > 1 && (
            <path
              d={chart.valPath}
              fill="none"
              stroke="#fbbf24"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          )}

          {/* Validation Sample Dots */}
          {chart.valDots.map((dot) => (
            <circle
              key={dot.step}
              cx={dot.cx}
              cy={dot.cy}
              r="3.2"
              fill="#fbbf24"
              stroke="#0f172a"
              strokeWidth="1"
            />
          ))}
        </svg>

        <p className="text-xs text-slate-400">
          Training loss is logged every step ({trainHistory.length} points), while validation loss
          is logged every {valEvery} steps ({valHistory.length} points). Storing{" "}
          <code className="text-slate-200 font-mono">train_steps</code> and{" "}
          <code className="text-slate-200 font-mono">validation_steps</code> keeps both curves
          aligned on the X-axis.
        </p>
      </div>

      {/* Section 4: Key Implementation Details */}
      <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-2.5">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-400">
            Solution Pattern · calculate_validation_loss
          </span>
          <span className="text-[11px] font-mono text-amber-300">
            @torch.no_grad() · model.eval() (Dropout OFF)
          </span>
        </div>
        <pre className="text-xs font-mono text-slate-200 overflow-x-auto leading-relaxed">
          <code>{`@torch.no_grad()
def calculate_validation_loss(model, batches_num=${batchesNum}):
    model.eval()
    total_loss = 0
    validation_iter = iter(validation_dataloader)
    for _ in range(batches_num):
        input, targets = next(validation_iter)
        logits = model(input)
        loss = F.cross_entropy(logits.view(-1, vocab_size), targets.view(-1))
        total_loss += loss.item()
    return total_loss / batches_num`}</code>
        </pre>
      </div>
    </div>
  );
}

export default CalculateValidationLoss;