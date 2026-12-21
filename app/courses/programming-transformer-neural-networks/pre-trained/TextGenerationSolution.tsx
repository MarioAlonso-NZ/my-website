import React, { useState, useMemo } from "react";

type ExperimentId = "greedy-vs-sample" | "beam" | "beam-sample" | "top-k" | "temperature";

interface ExperimentResult {
  paramLabel: string;
  code: string;
  output: string;
  coherence: number; // 0-100
  diversity: number; // 0-100
  computeCost: number; // 0-100
  verdict: string;
  status: "repetitive" | "coherent" | "creative" | "nonsense";
}

const PROMPT = "During the latest presentation, OpenAI";

const TOP_K_VALUES = [1, 10, 50, 200, 500];
const TEMP_VALUES = [0.1, 0.5, 1.0, 1.8, 3.0];

export function TextGenerationSolution() {
  const [experiment, setExperiment] = useState<ExperimentId>("greedy-vs-sample");

  // Controls per experiment
  const [doSample, setDoSample] = useState<boolean>(false);
  const [numBeams, setNumBeams] = useState<number>(4);
  const [topKIdx, setTopKIdx] = useState<number>(4); // default 500 to show ICO drift
  const [tempIdx, setTempIdx] = useState<number>(4); // default 3.0 to show nonsense

  const topK = TOP_K_VALUES[topKIdx];
  const temperature = TEMP_VALUES[tempIdx];

  const result: ExperimentResult = useMemo(() => {
    if (experiment === "greedy-vs-sample") {
      if (!doSample) {
        return {
          paramLabel: "do_sample=False (Greedy Search)",
          code: `generator = pipeline("text-generation", model="gpt2-large", device=0)
output = generator(
    "${PROMPT}...",
    do_sample=False
)`,
          output: `${PROMPT} announced a new research initiative. The company said it is a big deal, a big deal, a big deal, a big deal, a big deal, a big deal for the future of AI.`,
          coherence: 35,
          diversity: 10,
          computeCost: 20,
          verdict:
            "Always picking the single highest-probability token traps GPT-2 Large in unnatural repetition loops.",
          status: "repetitive",
        };
      }
      return {
        paramLabel: "do_sample=True (Multinomial Sampling)",
        code: `generator = pipeline("text-generation", model="gpt2-large", device=0)
output = generator(
    "${PROMPT}...",
    do_sample=True
)`,
        output: `${PROMPT} unveiled updates to its language modeling benchmarks, emphasizing safety evaluations and broader developer access across cloud platforms.`,
        coherence: 84,
        diversity: 72,
        computeCost: 25,
        verdict:
          "Sampling from the probability distribution breaks repetition loops and produces much more natural, coherent text.",
        status: "coherent",
      };
    }

    if (experiment === "beam") {
      const isGreedyEquiv = numBeams === 1;
      return {
        paramLabel: `do_sample=False, num_beams=${numBeams}`,
        code: `for num_beams in range(1, 9):
    output = generator(
        "${PROMPT}...",
        do_sample=False,
        num_beams=${numBeams}
    )`,
        output: isGreedyEquiv
          ? `${PROMPT} announced a new research initiative. It is a big deal, a big deal, a big deal, a big deal...`
          : `${PROMPT} introduced a new system for developers. The new system is designed to be a new system that helps developers build a new system more easily.`,
        coherence: isGreedyEquiv ? 35 : 48,
        diversity: 15,
        computeCost: Math.min(100, 15 + numBeams * 10),
        verdict: isGreedyEquiv
          ? "num_beams=1 is identical to Greedy Search—repetitive output."
          : `Evaluating ${numBeams} deterministic beams improves phrasing slightly, but without sampling the output still tends to repeat.`,
        status: "repetitive",
      };
    }

    if (experiment === "beam-sample") {
      return {
        paramLabel: `do_sample=True, num_beams=${numBeams}`,
        code: `for num_beams in range(1, 9):
    output = generator(
        "${PROMPT}...",
        do_sample=True,
        num_beams=${numBeams}
    )`,
        output:
          numBeams >= 4
            ? `${PROMPT} demonstrated a new generation of neural networks capable of summarizing technical papers, answering follow-up questions, and assisting engineers in real time.`
            : `${PROMPT} shared progress on its latest model release, noting faster inference speeds and improved accuracy on reasoning benchmarks.`,
        coherence: Math.min(96, 75 + numBeams * 3),
        diversity: 76,
        computeCost: Math.min(100, 20 + numBeams * 10),
        verdict: `Combining multinomial sampling with ${numBeams} beams yields stronger, more fluent articles—at the cost of evaluating ${numBeams} sequences in parallel.`,
        status: "coherent",
      };
    }

    if (experiment === "top-k") {
      if (topK === 1) {
        return {
          paramLabel: "top_k=1 (Same as Greedy Search)",
          code: `output = generator("${PROMPT}...", do_sample=True, top_k=1)`,
          output: `${PROMPT} announced a new research initiative. It is a big deal, a big deal, a big deal, a big deal...`,
          coherence: 35,
          diversity: 10,
          computeCost: 25,
          verdict:
            "top_k=1 restricts sampling to only the single most probable token—identical to Greedy Search.",
          status: "repetitive",
        };
      }
      if (topK <= 50) {
        return {
          paramLabel: `top_k=${topK} (Balanced)`,
          code: `output = generator("${PROMPT}...", do_sample=True, top_k=${topK})`,
          output: `${PROMPT} showcased new tools for researchers, highlighting how open benchmarks and transparent safety testing can guide future AI deployments.`,
          coherence: 86,
          diversity: 68,
          computeCost: 25,
          verdict:
            "Moderate top_k keeps candidates focused on plausible words while maintaining natural variety.",
          status: "coherent",
        };
      }
      return {
        paramLabel: `top_k=${topK} (High Creativity / Topic Drift)`,
        code: `output = generator("${PROMPT}...", do_sample=True, top_k=${topK})`,
        output: `${PROMPT} discussed neural scaling laws before pivoting to Initial Coin Offerings (ICOs) and decentralized cryptocurrency exchanges reshaping venture funding.`,
        coherence: 62,
        diversity: 92,
        computeCost: 25,
        verdict:
          "Very high top_k allows rare tokens into the pool—making the model creative enough to bridge unrelated domains (e.g., AI news → crypto ICOs).",
        status: "creative",
      };
    }

    // Temperature
    if (temperature <= 0.5) {
      return {
        paramLabel: `temperature=${temperature.toFixed(1)} (Low / Conservative)`,
        code: `output = generator("${PROMPT}...", do_sample=True, temperature=${temperature.toFixed(1)})`,
        output: `${PROMPT} announced a new AI model. The new AI model is a big deal, a big deal, a big deal for researchers.`,
        coherence: 45,
        diversity: 18,
        computeCost: 25,
        verdict:
          "Low temperature sharpens the distribution toward top tokens, causing repetition similar to greedy search.",
        status: "repetitive",
      };
    }
    if (temperature <= 1.2) {
      return {
        paramLabel: `temperature=${temperature.toFixed(1)} (Balanced)`,
        code: `output = generator("${PROMPT}...", do_sample=True, temperature=${temperature.toFixed(1)})`,
        output: `${PROMPT} outlined its roadmap for next-generation language models, focusing on reliability, lower latency, and developer-friendly APIs.`,
        coherence: 85,
        diversity: 74,
        computeCost: 25,
        verdict:
          "Temperature near 1.0 preserves the model's natural probability distribution for fluent, varied news-style text.",
        status: "coherent",
      };
    }
    return {
      paramLabel: `temperature=${temperature.toFixed(1)} (Very High / Incoherent)`,
      code: `output = generator("${PROMPT}...", do_sample=True, temperature=${temperature.toFixed(1)})`,
      output: `${PROMPT} purple waffle 1994—submarine? Gravity toaster!! Therefore; velvet polygon syntax #778 banana.`,
      coherence: 12,
      diversity: 99,
      computeCost: 25,
      verdict:
        "High temperature flattens probabilities so much that low-probability tokens get sampled constantly, breaking meaning completely.",
      status: "nonsense",
    };
  }, [experiment, doSample, numBeams, topK, temperature]);

  const statusBadge: Record<ExperimentResult["status"], string> = {
    repetitive: "bg-amber-950 text-amber-300 border-amber-800",
    coherent: "bg-emerald-950 text-emerald-300 border-emerald-800",
    creative: "bg-sky-950 text-sky-300 border-sky-800",
    nonsense: "bg-rose-950 text-rose-300 border-rose-800",
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header */}
      <div className="border-b border-slate-200 pb-4">
        <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
          Course 5 · Lesson 3 · Solution: Text Generation with Temperature &amp; Top-K
        </p>
        <h2 className="text-2xl font-bold text-slate-900 mt-1">
          GPT-2 Large Experiment Lab
        </h2>
        <p className="text-sm text-slate-600 mt-1">
          Compare all 5 experiments from the solution walkthrough using{" "}
          <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded font-mono">gpt2-large</code>{" "}
          on GPU (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded font-mono">device=0</code>) with
          the prompt <span className="italic">&quot;{PROMPT}...&quot;</span>
        </p>
      </div>

      {/* Experiment Selector */}
      <div className="flex flex-wrap gap-2">
        {(
          [
            { id: "greedy-vs-sample", label: "1. Greedy vs. Sample" },
            { id: "beam", label: "2. Beam Search" },
            { id: "beam-sample", label: "3. Beam + Sampling" },
            { id: "top-k", label: "4. Top-K (1–500)" },
            { id: "temperature", label: "5. Temperature (0.1–3.0)" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setExperiment(tab.id)}
            className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition ${
              experiment === tab.id
                ? "bg-indigo-600 text-white border-indigo-600 shadow-sm"
                : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Active Experiment Control Card */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
        {experiment === "greedy-vs-sample" && (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-slate-800">Decoding Strategy</h3>
              <p className="text-xs text-slate-600">
                Toggle <code className="font-mono">do_sample</code> to compare deterministic greedy
                search against multinomial sampling.
              </p>
            </div>
            <div className="inline-flex rounded-lg bg-white p-1 border border-slate-300">
              <button
                type="button"
                onClick={() => setDoSample(false)}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition ${
                  !doSample ? "bg-amber-500 text-white" : "text-slate-600"
                }`}
              >
                do_sample=False
              </button>
              <button
                type="button"
                onClick={() => setDoSample(true)}
                className={`px-3 py-1 text-xs font-semibold rounded-md transition ${
                  doSample ? "bg-emerald-600 text-white" : "text-slate-600"
                }`}
              >
                do_sample=True
              </button>
            </div>
          </div>
        )}

        {(experiment === "beam" || experiment === "beam-sample") && (
          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-slate-700 flex justify-between">
              <span>
                Number of Parallel Beams (<code className="font-mono">num_beams</code>)
              </span>
              <span className="font-mono text-indigo-600 font-bold">
                {numBeams} {numBeams === 1 ? "(Greedy equiv.)" : "beams"}
              </span>
            </span>
            <input
              type="range"
              min={1}
              max={8}
              step={1}
              value={numBeams}
              onChange={(e) => setNumBeams(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
          </label>
        )}

        {experiment === "top-k" && (
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold text-slate-700">
              <span>
                Select <code className="font-mono">top_k</code> Value (1 to 500)
              </span>
              <span className="font-mono text-indigo-600 font-bold">top_k = {topK}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {TOP_K_VALUES.map((val, idx) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setTopKIdx(idx)}
                  className={`px-3 py-1 rounded-lg text-xs font-mono font-semibold border transition ${
                    idx === topKIdx
                      ? "bg-indigo-600 text-white border-indigo-600"
                      : "bg-white text-slate-700 border-slate-300 hover:bg-slate-100"
                  }`}
                >
                  {val}
                </button>
              ))}
            </div>
          </div>
        )}

        {experiment === "temperature" && (
          <div className="space-y-2">
            <div className="flex justify-between text-xs font-semibold text-slate-700">
              <span>
                Select <code className="font-mono">temperature</code> Value (0.1 to 3.0)
              </span>
              <span className="font-mono text-indigo-600 font-bold">
                temperature = {temperature.toFixed(1)}
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {TEMP_VALUES.map((val, idx) => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setTempIdx(idx)}
                  className={`px-3 py-1 rounded-lg text-xs font-mono font-semibold border transition ${
                    idx === tempIdx
                      ? "bg-indigo-600 text-white border-indigo-600"
                      : "bg-white text-slate-700 border-slate-300 hover:bg-slate-100"
                  }`}
                >
                  {val.toFixed(1)}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Dark Console: Code + Generated Output + Metrics */}
      <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
          <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
            {result.paramLabel}
          </span>
          <span
            className={`text-[11px] font-mono uppercase px-2 py-0.5 rounded border ${statusBadge[result.status]}`}
          >
            {result.status}
          </span>
        </div>

        <pre className="bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs font-mono text-emerald-300 overflow-x-auto leading-relaxed">
          <code>{result.code}</code>
        </pre>

        <div className="bg-slate-950 border border-slate-800 rounded-lg p-3 space-y-1.5">
          <div className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
            Observed GPT-2 Large Output
          </div>
          <p className="text-xs font-mono text-slate-100 leading-relaxed">{result.output}</p>
        </div>

        {/* Trade-off Meters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
          {[
            { label: "Coherence", value: result.coherence, color: "bg-emerald-400" },
            { label: "Creativity / Diversity", value: result.diversity, color: "bg-sky-400" },
            { label: "Compute Cost", value: result.computeCost, color: "bg-amber-400" },
          ].map((metric) => (
            <div key={metric.label} className="space-y-1">
              <div className="flex justify-between text-[11px] font-mono text-slate-300">
                <span>{metric.label}</span>
                <span>{metric.value}%</span>
              </div>
              <div className="w-full bg-slate-800 rounded-full h-1.5 overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all ${metric.color}`}
                  style={{ width: `${metric.value}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <p className="text-xs text-slate-300 leading-relaxed border-t border-slate-800 pt-2.5">
          <strong className="text-sky-300">Takeaway:</strong> {result.verdict}
        </p>
      </div>
    </div>
  );
}

export default TextGenerationSolution;