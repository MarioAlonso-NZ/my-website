import React, { useMemo, useState } from "react";

interface LogitPreset {
  id: string;
  label: string;
  description: string;
  values: number[];
}

const TOKEN_LABELS = ['"the"', '"cat"', '"sat"', '"mat"'];

const PRESETS: LogitPreset[] = [
  {
    id: "dominant",
    label: "Dominant Value Effect",
    description: "One large logit captures nearly all probability mass",
    values: [4.5, 1.0, 0.5, -0.5],
  },
  {
    id: "similar",
    label: "Similarity Handling",
    description: "Close logits produce an evenly spread distribution",
    values: [1.2, 1.1, 1.0, 1.15],
  },
  {
    id: "negative",
    label: "Negative & Mixed Logits",
    description: "Exponentiation maps negative logits into positive values",
    values: [-2.5, -0.5, 1.5, 0.0],
  },
];

export const SoftmaxPlayground: React.FC = () => {
  const [selectedPreset, setSelectedPreset] = useState<string>("dominant");
  const [logits, setLogits] = useState<number[]>(PRESETS[0].values);

  // Step 1 & Step 2 of Softmax: exp(z_i) and exp(z_i) / sum(exp(z))
  const computed = useMemo(() => {
    const exps = logits.map((z) => Math.exp(z));
    const sumExp = exps.reduce((acc, val) => acc + val, 0);
    const probs = exps.map((e) => e / sumExp);
    const maxProb = Math.max(...probs);
    const argmaxIdx = probs.indexOf(maxProb);
    const probSum = probs.reduce((acc, val) => acc + val, 0);

    return {
      rows: logits.map((logit, i) => ({
        index: i,
        label: TOKEN_LABELS[i],
        logit,
        expVal: exps[i],
        prob: probs[i],
        isMax: i === argmaxIdx,
      })),
      sumExp,
      probSum,
      argmaxIdx,
      maxProb,
    };
  }, [logits]);

  const handlePresetClick = (preset: LogitPreset) => {
    setSelectedPreset(preset.id);
    setLogits([...preset.values]);
  };

  const handleSliderChange = (index: number, value: number) => {
    setSelectedPreset("custom");
    setLogits((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
          Course 5 · Lesson 2 · Softmax Function
        </p>
        <h2 className="text-2xl font-bold text-slate-900">
          Softmax Probability Distribution Playground
        </h2>
        <p className="text-sm text-slate-600">
          Adjust raw neural network <span className="font-semibold text-slate-800">logits</span> to see how{" "}
          <code className="px-1.5 py-0.5 bg-slate-100 rounded text-indigo-700 font-mono text-xs">
            softmax(z_i) = e^z_i / Σ e^z_j
          </code>{" "}
          converts any real numbers into a valid probability distribution summing to 1.
        </p>
      </div>

      {/* Section 1: Presets & Logit Sliders */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-slate-800">
              1. Input Logits (Raw Model Outputs)
            </h3>
            <p className="text-xs text-slate-500">
              Drag sliders between <code className="font-mono">-5.0</code> and{" "}
              <code className="font-mono">+5.0</code> or load a property preset.
            </p>
          </div>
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

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {computed.rows.map((row) => (
            <div
              key={row.index}
              className={`bg-white border rounded-lg p-3 space-y-1.5 transition ${
                row.isMax
                  ? "border-indigo-300 ring-1 ring-indigo-100"
                  : "border-slate-200"
              }`}
            >
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono font-bold text-slate-800">
                  z[{row.index}] · {row.label}
                </span>
                <span
                  className={`font-mono font-bold px-1.5 py-0.5 rounded ${
                    row.logit < 0
                      ? "bg-amber-50 text-amber-700"
                      : "bg-sky-50 text-sky-700"
                  }`}
                >
                  {row.logit >= 0 ? `+${row.logit.toFixed(1)}` : row.logit.toFixed(1)}
                </span>
              </div>
              <input
                type="range"
                min={-5}
                max={5}
                step={0.1}
                value={row.logit}
                onChange={(e) =>
                  handleSliderChange(row.index, Number(e.target.value))
                }
                className="w-full accent-indigo-600"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                <span>-5.0</span>
                <span>0.0</span>
                <span>+5.0</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section 2: Probability Histogram */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-slate-800">
            2. Output Probability Distribution
          </h3>
          <div className="flex items-center gap-2 text-xs font-mono">
            <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">
              Range: (0, 1) ✓
            </span>
            <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">
              Sum = {computed.probSum.toFixed(3)} ✓
            </span>
          </div>
        </div>

        <div className="space-y-2.5">
          {computed.rows.map((row) => {
            const pct = row.prob * 100;
            return (
              <div key={row.index} className="space-y-1">
                <div className="flex items-center justify-between text-xs font-mono">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-800">
                      {row.label}
                    </span>
                    {row.isMax && (
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-indigo-100 text-indigo-700 font-semibold">
                        top prediction
                      </span>
                    )}
                  </div>
                  <span
                    className={`font-bold ${
                      row.isMax ? "text-indigo-700" : "text-slate-600"
                    }`}
                  >
                    {pct.toFixed(1)}% ({row.prob.toFixed(4)})
                  </span>
                </div>
                <div className="w-full h-3.5 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-200 ${
                      row.isMax ? "bg-indigo-600" : "bg-sky-400"
                    }`}
                    style={{ width: `${Math.max(pct, 0.5)}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Section 3: Step-by-Step Math Breakdown */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-slate-800">
            3. Step-by-Step Calculation
          </h3>
          <span className="text-xs font-mono text-slate-500">
            Σ e^z = {computed.sumExp.toFixed(3)}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-mono text-xs">
          {computed.rows.map((row) => (
            <div
              key={row.index}
              className="bg-white border border-slate-200 rounded-lg p-3 space-y-1"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-1">
                <span className="font-bold text-slate-800">{row.label}</span>
                <span className="text-sky-700">z = {row.logit.toFixed(1)}</span>
              </div>
              <div className="text-slate-600">
                1. Exp:{" "}
                <span className="text-amber-700 font-semibold">
                  e^({row.logit.toFixed(1)}) = {row.expVal.toFixed(3)}
                </span>
              </div>
              <div className="text-slate-600">
                2. Norm:{" "}
                <span className="text-emerald-700 font-semibold">
                  {row.expVal.toFixed(3)} / {computed.sumExp.toFixed(3)} ={" "}
                  {row.prob.toFixed(4)}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section 4: Dark PyTorch Console */}
      <div className="bg-slate-900 text-slate-100 rounded-xl p-4 font-mono text-xs space-y-1.5 overflow-x-auto">
        <div className="flex items-center justify-between border-b border-slate-700 pb-2 mb-1">
          <span className="text-slate-400 uppercase tracking-wider text-[10px] font-bold">
            PyTorch Console Preview
          </span>
          <span className="text-emerald-400 text-[11px]">
            argmax = {computed.argmaxIdx} ({TOKEN_LABELS[computed.argmaxIdx]})
          </span>
        </div>
        <div>
          <span className="text-slate-500">&gt;&gt;&gt; </span>
          <span className="text-indigo-400">logits</span> = torch.tensor([
          <span className="text-sky-300">
            {logits.map((v) => v.toFixed(1)).join(", ")}
          </span>
          ])
        </div>
        <div>
          <span className="text-slate-500">&gt;&gt;&gt; </span>
          <span className="text-indigo-400">probs</span> = torch.softmax(logits,
          dim=<span className="text-amber-300">0</span>)
        </div>
        <div className="text-emerald-300">
          tensor([
          {computed.rows.map((r) => r.prob.toFixed(4)).join(", ")}])
        </div>
        <div>
          <span className="text-slate-500">&gt;&gt;&gt; </span>
          probs.sum().item()
        </div>
        <div className="text-emerald-300">{computed.probSum.toFixed(4)}</div>
      </div>
    </div>
  );
};

export default SoftmaxPlayground;