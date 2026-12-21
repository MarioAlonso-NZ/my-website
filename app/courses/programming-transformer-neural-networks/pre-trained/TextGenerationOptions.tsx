import React, { useState, useMemo } from "react";

type TabId = "sampling" | "beam-search" | "max-length";

interface CandidateToken {
  token: string;
  logit: number;
}

const NEXT_TOKEN_CANDIDATES: CandidateToken[] = [
  { token: "park", logit: 3.4 },
  { token: "beach", logit: 2.8 },
  { token: "store", logit: 2.1 },
  { token: "library", logit: 1.5 },
  { token: "forest", logit: 0.9 },
  { token: "moon", logit: 0.2 },
  { token: "volcano", logit: -0.4 },
];

interface BeamCandidate {
  id: string;
  sequence: string;
  score: number;
  note: string;
}

const BEAM_PATHS: BeamCandidate[] = [
  {
    id: "b1",
    sequence: "The dog ran to the → park → to → play.",
    score: -1.12,
    note: "Highest joint sequence probability (best overall).",
  },
  {
    id: "b2",
    sequence: "The dog ran to the → beach → and → swam.",
    score: -1.34,
    note: "Strong alternative kept alive by Beam Search.",
  },
  {
    id: "b3",
    sequence: "The dog ran to the → store → with → John.",
    score: -1.68,
    note: "Kept when num_beams ≥ 3.",
  },
  {
    id: "b4",
    sequence: "The dog ran to the → forest → at → dusk.",
    score: -2.05,
    note: "Pruned unless num_beams ≥ 4.",
  },
];

const GENERATED_SENTENCE = [
  "Transformers",
  "generate",
  "text",
  "one",
  "token",
  "at",
  "a",
  "time",
  ".",
  "<EOS>",
  "Extra",
  "tokens",
  "never",
  "reached",
];

export function TextGenerationOptions() {
  const [activeTab, setActiveTab] = useState<TabId>("sampling");

  // Tab 1: Sampling, Temperature, Top-K, Top-P
  const [doSample, setDoSample] = useState<boolean>(true);
  const [temperature, setTemperature] = useState<number>(1.0);
  const [topK, setTopK] = useState<number>(4);
  const [topP, setTopP] = useState<number>(0.85);
  const [sampleSeed, setSampleSeed] = useState<number>(1);

  // Tab 2: Beam Search
  const [numBeams, setNumBeams] = useState<number>(3);

  // Tab 3: Max Length & EOS
  const [maxLength, setMaxLength] = useState<number>(12);
  const [emitEos, setEmitEos] = useState<boolean>(true);

  // Compute Temperature-scaled Softmax + Top-K + Top-P filtering
  const distribution = useMemo(() => {
    const temp = Math.max(0.1, temperature);
    const scaled = NEXT_TOKEN_CANDIDATES.map((c) => ({
      ...c,
      scaledLogit: c.logit / temp,
    }));

    const maxLogit = Math.max(...scaled.map((s) => s.scaledLogit));
    const exps = scaled.map((s) => Math.exp(s.scaledLogit - maxLogit));
    const sumExp = exps.reduce((a, b) => a + b, 0);

    const withBaseProb = scaled
      .map((s, idx) => ({
        ...s,
        baseProb: exps[idx] / sumExp,
      }))
      .sort((a, b) => b.baseProb - a.baseProb);

    // Determine eligible tokens under Greedy vs. Top-K & Top-P
    let cumulative = 0;
    const marked = withBaseProb.map((item, idx) => {
      if (!doSample) {
        return {
          ...item,
          passTopK: idx === 0,
          passTopP: idx === 0,
          kept: idx === 0,
          cumBefore: cumulative,
        };
      }
      const passTopK = idx < topK;
      // Nucleus (Top-P): keep tokens until cumulative probability reaches topP (always keep rank 0)
      const passTopP = idx === 0 || cumulative < topP;
      const cumBefore = cumulative;
      cumulative += item.baseProb;
      return {
        ...item,
        passTopK,
        passTopP,
        kept: passTopK && passTopP,
        cumBefore,
      };
    });

    // Renormalize kept probabilities
    const keptSum = marked.reduce((acc, m) => acc + (m.kept ? m.baseProb : 0), 0);
    const finalItems = marked.map((m) => ({
      ...m,
      finalProb: m.kept && keptSum > 0 ? m.baseProb / keptSum : 0,
    }));

    // Deterministic sample based on sampleSeed
    const hash = Math.abs(Math.sin(sampleSeed * 91.37) * 10000);
    const r = hash - Math.floor(hash);
    let acc = 0;
    let picked = finalItems[0];
    for (const item of finalItems) {
      if (!item.kept) continue;
      acc += item.finalProb;
      if (r <= acc) {
        picked = item;
        break;
      }
    }

    return { items: finalItems, picked };
  }, [doSample, temperature, topK, topP, sampleSeed]);

  // Tab 3: Compute returned tokens with max_length and <EOS>
  const lengthSimulation = useMemo(() => {
    const eosIndex = GENERATED_SENTENCE.indexOf("<EOS>");
    const effectiveLimit =
      emitEos && eosIndex < maxLength ? eosIndex + 1 : Math.min(maxLength, GENERATED_SENTENCE.length);
    const stoppedEarly = emitEos && eosIndex < maxLength;
    return {
      returned: GENERATED_SENTENCE.slice(0, effectiveLimit),
      stoppedEarly,
      eosIndex,
    };
  }, [maxLength, emitEos]);

  const hfSnippet = useMemo(() => {
    if (!doSample) {
      return `generator("The dog ran to the", max_length=${maxLength}, do_sample=False)  # Greedy Decoding`;
    }
    return `generator(
    "The dog ran to the",
    max_length=${maxLength},
    do_sample=True,
    temperature=${temperature.toFixed(1)},
    top_k=${topK},
    top_p=${topP.toFixed(2)}
)`;
  }, [doSample, maxLength, temperature, topK, topP]);

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
            Course 5 · Lesson 3 · Text Generation Options
          </p>
          <h2 className="text-2xl font-bold text-slate-900 mt-1">
            Decoding &amp; Sampling Parameters Playground
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Tune inference-time generation parameters—Temperature, Top-K, Top-P, Beam Search, and{" "}
            <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded font-mono">max_length</code>
            —to see how they reshape next-token selection.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="inline-flex rounded-lg bg-slate-100 p-1 border border-slate-200 self-start">
          {(
            [
              { id: "sampling", label: "Sampling & Filters" },
              { id: "beam-search", label: "Beam Search" },
              { id: "max-length", label: "Max Length & EOS" },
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

      {/* TAB 1: SAMPLING, TEMPERATURE, TOP-K, TOP-P */}
      {activeTab === "sampling" && (
        <div className="space-y-5">
          {/* Controls */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex rounded-lg bg-white p-1 border border-slate-300">
                <button
                  type="button"
                  onClick={() => setDoSample(false)}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition ${
                    !doSample
                      ? "bg-amber-500 text-white"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Greedy (do_sample=False)
                </button>
                <button
                  type="button"
                  onClick={() => setDoSample(true)}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition ${
                    doSample
                      ? "bg-indigo-600 text-white"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Multinomial (do_sample=True)
                </button>
              </div>

              <button
                type="button"
                onClick={() => setSampleSeed((s) => s + 1)}
                disabled={!doSample}
                className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 disabled:opacity-40 transition"
              >
                Sample Next Token
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t border-slate-200">
              <label className="space-y-1">
                <span className="text-xs font-semibold text-slate-600 flex justify-between">
                  <span>temperature</span>
                  <span className="font-mono text-indigo-600">{temperature.toFixed(1)}</span>
                </span>
                <input
                  type="range"
                  min={0.2}
                  max={2.0}
                  step={0.1}
                  disabled={!doSample}
                  value={temperature}
                  onChange={(e) => setTemperature(Number(e.target.value))}
                  className="w-full accent-indigo-600 disabled:opacity-40"
                />
                <span className="text-[11px] text-slate-500 block">
                  {temperature < 0.7
                    ? "Sharp / deterministic"
                    : temperature > 1.3
                    ? "Flat / diverse"
                    : "Balanced"}
                </span>
              </label>

              <label className="space-y-1">
                <span className="text-xs font-semibold text-slate-600 flex justify-between">
                  <span>top_k</span>
                  <span className="font-mono text-indigo-600">{topK}</span>
                </span>
                <input
                  type="range"
                  min={1}
                  max={NEXT_TOKEN_CANDIDATES.length}
                  step={1}
                  disabled={!doSample}
                  value={topK}
                  onChange={(e) => setTopK(Number(e.target.value))}
                  className="w-full accent-indigo-600 disabled:opacity-40"
                />
                <span className="text-[11px] text-slate-500 block">
                  Keep top {topK} token(s)
                </span>
              </label>

              <label className="space-y-1">
                <span className="text-xs font-semibold text-slate-600 flex justify-between">
                  <span>top_p (Nucleus)</span>
                  <span className="font-mono text-indigo-600">{topP.toFixed(2)}</span>
                </span>
                <input
                  type="range"
                  min={0.3}
                  max={1.0}
                  step={0.05}
                  disabled={!doSample}
                  value={topP}
                  onChange={(e) => setTopP(Number(e.target.value))}
                  className="w-full accent-indigo-600 disabled:opacity-40"
                />
                <span className="text-[11px] text-slate-500 block">
                  Cumulative prob ≤ {(topP * 100).toFixed(0)}%
                </span>
              </label>
            </div>
          </div>

          {/* Dark Console: Probability Distribution */}
          <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                Prompt: &quot;The dog ran to the ___&quot;
              </span>
              <span className="text-xs font-mono text-emerald-400 font-bold">
                Selected Token: &quot;{distribution.picked.token}&quot;
              </span>
            </div>

            <div className="space-y-2">
              {distribution.items.map((item) => {
                const isPicked = item.token === distribution.picked.token;
                const pct = item.kept ? item.finalProb * 100 : item.baseProb * 100;
                return (
                  <div key={item.token} className={`space-y-1 ${item.kept ? "" : "opacity-45"}`}>
                    <div className="flex justify-between text-xs font-mono">
                      <span className={isPicked ? "text-emerald-400 font-bold" : "text-slate-200"}>
                        &quot;{item.token}&quot;{" "}
                        {isPicked && <span className="text-emerald-300">★ picked</span>}
                        {!item.kept && <span className="text-rose-400 ml-1">[filtered out]</span>}
                      </span>
                      <span className="text-slate-400">
                        logit: {item.logit.toFixed(1)} ·{" "}
                        {item.kept ? (
                          <span className="text-sky-300 font-semibold">{pct.toFixed(1)}%</span>
                        ) : (
                          <span className="line-through">{(item.baseProb * 100).toFixed(1)}%</span>
                        )}
                      </span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${
                          isPicked
                            ? "bg-emerald-400"
                            : item.kept
                            ? "bg-indigo-500"
                            : "bg-rose-500/60"
                        }`}
                        style={{ width: `${Math.max(1.5, pct)}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Live Hugging Face Code */}
            <pre className="bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs font-mono text-emerald-300 overflow-x-auto leading-relaxed">
              <code>{hfSnippet}</code>
            </pre>
          </div>
        </div>
      )}

      {/* TAB 2: BEAM SEARCH */}
      {activeTab === "beam-search" && (
        <div className="space-y-5">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-slate-800">
                Parallel Sequence Tracking (num_beams)
              </h3>
              <span className="text-xs font-mono text-indigo-700 font-semibold">
                num_beams = {numBeams} {numBeams === 1 ? "(Greedy)" : "active beams"}
              </span>
            </div>

            <input
              type="range"
              min={1}
              max={4}
              step={1}
              value={numBeams}
              onChange={(e) => setNumBeams(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
          </div>

          <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                Candidate Sequences Ranked by Joint Log-Probability
              </span>
              <span className="text-xs font-mono text-emerald-400">
                Keeping Top {numBeams}
              </span>
            </div>

            <div className="space-y-2.5">
              {BEAM_PATHS.map((beam, idx) => {
                const isKept = idx < numBeams;
                const isBest = idx === 0;
                return (
                  <div
                    key={beam.id}
                    className={`p-3 rounded-lg border font-mono text-xs transition ${
                      isBest
                        ? "bg-emerald-950/40 border-emerald-500"
                        : isKept
                        ? "bg-slate-800 border-indigo-400/70"
                        : "bg-slate-950 border-slate-800 opacity-45"
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className={isBest ? "text-emerald-300 font-bold" : "text-slate-200"}>
                        Beam #{idx + 1}: {beam.sequence}
                      </span>
                      <span className="text-amber-300">score: {beam.score.toFixed(2)}</span>
                    </div>
                    <div className="text-[11px] font-sans text-slate-400 mt-1">
                      {isKept ? beam.note : "Pruned — outside num_beams window."}
                    </div>
                  </div>
                );
              })}
            </div>

            <pre className="bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs font-mono text-emerald-300 overflow-x-auto">
              <code>{`generator("The dog ran to the", num_beams=${numBeams}, early_stopping=True)`}</code>
            </pre>
          </div>
        </div>
      )}

      {/* TAB 3: MAX LENGTH & EOS */}
      {activeTab === "max-length" && (
        <div className="space-y-5">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <label className="flex-1 min-w-[200px] space-y-1">
                <span className="text-xs font-semibold text-slate-600 flex justify-between">
                  <span>max_length (Maximum Token Limit)</span>
                  <span className="font-mono text-indigo-600">{maxLength} tokens</span>
                </span>
                <input
                  type="range"
                  min={4}
                  max={14}
                  step={1}
                  value={maxLength}
                  onChange={(e) => setMaxLength(Number(e.target.value))}
                  className="w-full accent-indigo-600"
                />
              </label>

              <button
                type="button"
                onClick={() => setEmitEos((prev) => !prev)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition self-end ${
                  emitEos
                    ? "bg-amber-50 border-amber-300 text-amber-800"
                    : "bg-white border-slate-300 text-slate-600"
                }`}
              >
                Model Emits &lt;EOS&gt; at Token #10: {emitEos ? "ON" : "OFF"}
              </button>
            </div>
          </div>

          <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                Returned Output Tokens ({lengthSimulation.returned.length} / {maxLength} max)
              </span>
              <span
                className={`text-xs font-mono ${
                  lengthSimulation.stoppedEarly ? "text-amber-300" : "text-emerald-400"
                }`}
              >
                {lengthSimulation.stoppedEarly
                  ? "Stopped early at <EOS>!"
                  : "Reached max_length limit"}
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5 font-mono text-xs">
              {lengthSimulation.returned.map((tok, i) => {
                const isEos = tok === "<EOS>";
                return (
                  <span
                    key={i}
                    className={`px-2 py-1 rounded border ${
                      isEos
                        ? "bg-amber-950/70 border-amber-500 text-amber-300 font-bold"
                        : "bg-slate-800 border-slate-700 text-sky-200"
                    }`}
                  >
                    {tok}
                  </span>
                );
              })}
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              <strong className="text-slate-200">Key gotcha:</strong>{" "}
              <code className="font-mono text-sky-300">max_length</code> sets an upper bound, not a
              guaranteed length. If the model emits an{" "}
              <code className="font-mono text-amber-300">&lt;EOS&gt;</code> token earlier,
              generation stops immediately.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default TextGenerationOptions;