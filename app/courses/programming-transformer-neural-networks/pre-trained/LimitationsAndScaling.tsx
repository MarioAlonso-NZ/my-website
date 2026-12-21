import React, { useState, useMemo } from "react";

type TabId = "scaling" | "limitations" | "rlhf";

interface ModelSpec {
  id: string;
  name: string;
  paramsLabel: string;
  paramsMillions: number;
  layersLabel: string;
  dataLabel: string;
  dataGB: number;
  note: string;
  accent: "sky" | "indigo" | "amber" | "emerald";
}

const MODEL_SPECS: ModelSpec[] = [
  {
    id: "demogpt",
    name: "Our DemoGPT",
    paramsLabel: "~42M",
    paramsMillions: 42,
    layersLabel: "6 layers",
    dataLabel: "~1 MB (Tiny Shakespeare)",
    dataGB: 0.001,
    note: "Built from scratch in Lesson 2—great for learning the architecture, but limited to Shakespeare-style text continuation.",
    accent: "sky",
  },
  {
    id: "gpt1",
    name: "GPT-1",
    paramsLabel: "120M",
    paramsMillions: 120,
    layersLabel: "12 layers",
    dataLabel: "4.5 GB",
    dataGB: 4.5,
    note: "OpenAI's first GPT release—proved that unsupervised pre-training on a large text corpus works.",
    accent: "indigo",
  },
  {
    id: "gpt2",
    name: "GPT-2",
    paramsLabel: "~1.5B (~10× GPT-1)",
    paramsMillions: 1500,
    layersLabel: "48 layers (4× GPT-1)",
    dataLabel: "~45 GB (10× GPT-1)",
    dataGB: 45,
    note: "Same core architecture as GPT-1, scaled up ~10× in parameters and data and 4× in layers.",
    accent: "indigo",
  },
  {
    id: "gpt3",
    name: "GPT-3",
    paramsLabel: "175B (significantly larger)",
    paramsMillions: 175000,
    layersLabel: "96 layers",
    dataLabel: "570+ GB (substantially larger)",
    dataGB: 570,
    note: "Foundation for early ChatGPT products—massive scale enabled strong few-shot capabilities, yet still needed alignment.",
    accent: "amber",
  },
  {
    id: "recent",
    name: "Recent Frontier Models",
    paramsLabel: "Up to 1T+ (rumored MoE)",
    paramsMillions: 1000000,
    layersLabel: "Mixture of Experts",
    dataLabel: "Trillions of tokens",
    dataGB: 5000,
    note: "Rumored to combine a mixture of specialized models with even more parameters—still paired with SFT & RLHF.",
    accent: "emerald",
  },
];

interface PromptComparison {
  id: string;
  prompt: string;
  baseOutput: string;
  chatOutput: string;
  whyBaseFailed: string;
}

const PROMPT_COMPARISONS: PromptComparison[] = [
  {
    id: "france",
    prompt: "What is the capital of France?",
    baseOutput:
      "What is the capital of Germany?\nWhat is the capital of Spain?\nWhat is the capital of Italy?\nQuiz yourself on European geography below...",
    chatOutput:
      "The capital of France is Paris. It is the country's largest city and its political, economic, and cultural center.",
    whyBaseFailed:
      "Trained purely on next-token prediction, the base model mimics a list of quiz questions that commonly surround this prompt on the web.",
  },
  {
    id: "gravity",
    prompt: "Explain gravity in one simple sentence.",
    baseOutput:
      "Explain magnetism in one simple sentence.\nExplain electricity in one simple sentence.\nAnswer key available on page 42.",
    chatOutput:
      "Gravity is the invisible force that pulls objects with mass toward one another, keeping us on Earth and planets in orbit.",
    whyBaseFailed:
      "Without instruction tuning, the model predicts likely worksheet continuations instead of following the instruction.",
  },
  {
    id: "python",
    prompt: "Write a Python function to reverse a string.",
    baseOutput:
      "Write a Python function to check if a string is a palindrome.\nWrite a Python function to count vowels in a string.",
    chatOutput:
      'def reverse_string(s: str) -> str:\n    return s[::-1]',
    whyBaseFailed:
      "The base model recognizes the pattern of coding interview prompts and continues generating more prompts rather than solving the request.",
  },
];

interface CandidateResponse {
  id: string;
  label: string;
  text: string;
  qualityScore: number;
}

const REWARD_CANDIDATES: CandidateResponse[] = [
  {
    id: "a",
    label: "Response A",
    text: "Paris. France is a country in Europe.",
    qualityScore: 0.72,
  },
  {
    id: "b",
    label: "Response B",
    text: "The capital of France is Paris, known for the Eiffel Tower and the Louvre.",
    qualityScore: 0.94,
  },
  {
    id: "c",
    label: "Response C",
    text: "What is the capital of Spain? What is the capital of Italy?",
    qualityScore: 0.11,
  },
];

interface PipelineStage {
  id: number;
  title: string;
  short: string;
  description: string;
  dataset: string;
  outcome: string;
}

const RLHF_STAGES: PipelineStage[] = [
  {
    id: 0,
    title: "1. Base Pre-Training",
    short: "Next-Token Prediction",
    description:
      "Train a large GPT model (like GPT-3) on massive web text to predict the next token.",
    dataset: "Hundreds of GBs of raw internet text",
    outcome: "Broad world knowledge, but generates continuations rather than reliable answers.",
  },
  {
    id: 1,
    title: "2. Supervised Fine-Tuning (SFT)",
    short: "Human Demonstrations",
    description:
      "Collect prompts and human-written Q&A / instruction-following answers, then adjust the base model's weights on this dataset.",
    dataset: "Curated prompt → human-written response pairs",
    outcome: "Model learns the format of answering questions and following instructions.",
  },
  {
    id: 2,
    title: "3. Reward Model Training",
    short: "Human Rankings",
    description:
      "Sample multiple answers for the same prompt, have humans rank them best-to-worst, and train a separate Reward Model to score answer quality.",
    dataset: "Ranked comparisons (e.g., Response B > Response A > Response C)",
    outcome: "A learned scorer that predicts how well a response matches human preferences.",
  },
  {
    id: 3,
    title: "4. RLHF Optimization",
    short: "Reinforcement Learning",
    description:
      "Optimize the language model using reinforcement learning with the Reward Model providing feedback on generated outputs.",
    dataset: "Model-generated rollouts scored by the Reward Model",
    outcome: "Aligned, helpful, and reliable assistant behavior (e.g., ChatGPT).",
  },
];

export function LimitationsAndScaling() {
  const [activeTab, setActiveTab] = useState<TabId>("scaling");

  // Tab 1: Scaling
  const [selectedModelId, setSelectedModelId] = useState<string>("gpt2");

  // Tab 2: Limitations
  const [promptIdx, setPromptIdx] = useState<number>(0);
  const [modelType, setModelType] = useState<"base" | "chat">("base");

  // Tab 3: RLHF
  const [rlhfStageIdx, setRlhfStageIdx] = useState<number>(2);
  const [bestCandidateId, setBestCandidateId] = useState<string>("b");

  const selectedModel =
    MODEL_SPECS.find((m) => m.id === selectedModelId) || MODEL_SPECS[1];
  const activePrompt = PROMPT_COMPARISONS[promptIdx];
  const activeRlhfStage = RLHF_STAGES[rlhfStageIdx];

  // Log-scale bar percentages so 42M through 1T are all clearly visible
  const scaledBars = useMemo(() => {
    const maxLogParams = Math.log10(1_000_000);
    return MODEL_SPECS.map((m) => ({
      ...m,
      barPct: Math.max(8, (Math.log10(Math.max(1, m.paramsMillions)) / maxLogParams) * 100),
    }));
  }, []);

  const accentBadge: Record<ModelSpec["accent"], string> = {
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
            Course 5 · Lesson 3 · Limitations and Scaling
          </p>
          <h2 className="text-2xl font-bold text-slate-900 mt-1">
            GPT Scaling, Limitations &amp; RLHF Alignment
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Compare DemoGPT to OpenAI&apos;s GPT series, see why next-token prediction alone
            isn&apos;t enough, and trace how SFT + RLHF creates ChatGPT.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="inline-flex rounded-lg bg-slate-100 p-1 border border-slate-200 self-start">
          {(
            [
              { id: "scaling", label: "GPT Scaling" },
              { id: "limitations", label: "Base vs. ChatGPT" },
              { id: "rlhf", label: "Fine-Tuning & RLHF" },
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

      {/* TAB 1: GPT SCALING */}
      {activeTab === "scaling" && (
        <div className="space-y-5">
          <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                Parameter Scale (Log10 Scale · Click a Model)
              </span>
              <span className="text-xs font-mono text-emerald-400">
                Selected: {selectedModel.name}
              </span>
            </div>

            <div className="space-y-2.5">
              {scaledBars.map((m) => {
                const isSelected = m.id === selectedModel.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSelectedModelId(m.id)}
                    className={`w-full text-left p-2 rounded-lg border transition ${
                      isSelected
                        ? "bg-slate-800 border-indigo-400"
                        : "bg-slate-950/60 border-slate-800 hover:border-slate-700"
                    }`}
                  >
                    <div className="flex justify-between text-xs font-mono mb-1">
                      <span className={isSelected ? "text-indigo-300 font-bold" : "text-slate-200"}>
                        {m.name}
                      </span>
                      <span className="text-amber-300">{m.paramsLabel}</span>
                    </div>
                    <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${
                          isSelected ? "bg-emerald-400" : "bg-indigo-500"
                        }`}
                        style={{ width: `${m.barPct}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Model Detail Card */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-slate-900">{selectedModel.name}</h3>
              <span
                className={`text-[11px] font-mono px-2.5 py-0.5 rounded-full border ${accentBadge[selectedModel.accent]}`}
              >
                {selectedModel.paramsLabel}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="bg-white border border-slate-200 rounded-lg p-3">
                <div className="text-[10px] font-bold uppercase text-slate-400">Parameters</div>
                <div className="font-mono font-bold text-slate-800 mt-1">
                  {selectedModel.paramsLabel}
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-3">
                <div className="text-[10px] font-bold uppercase text-slate-400">Depth / Layers</div>
                <div className="font-mono font-bold text-slate-800 mt-1">
                  {selectedModel.layersLabel}
                </div>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-3">
                <div className="text-[10px] font-bold uppercase text-slate-400">Training Data</div>
                <div className="font-mono font-bold text-slate-800 mt-1">
                  {selectedModel.dataLabel}
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">{selectedModel.note}</p>
          </div>
        </div>
      )}

      {/* TAB 2: BASE MODEL VS CHATGPT */}
      {activeTab === "limitations" && (
        <div className="space-y-5">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <label className="flex-1 space-y-1">
              <span className="text-xs font-semibold text-slate-600 block">
                Select User Prompt
              </span>
              <select
                value={promptIdx}
                onChange={(e) => setPromptIdx(Number(e.target.value))}
                className="w-full text-xs font-mono bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                {PROMPT_COMPARISONS.map((p, idx) => (
                  <option key={p.id} value={idx}>
                    {p.prompt}
                  </option>
                ))}
              </select>
            </label>

            <div className="inline-flex rounded-lg bg-white p-1 border border-slate-300 self-end">
              <button
                type="button"
                onClick={() => setModelType("base")}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition ${
                  modelType === "base"
                    ? "bg-amber-500 text-white"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                Base GPT-3 (Next-Token)
              </button>
              <button
                type="button"
                onClick={() => setModelType("chat")}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition ${
                  modelType === "chat"
                    ? "bg-emerald-600 text-white"
                    : "text-slate-600 hover:text-slate-900"
                }`}
              >
                ChatGPT (SFT + RLHF)
              </button>
            </div>
          </div>

          {/* Dark Console Simulation */}
          <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                {modelType === "base"
                  ? "Base Model Output (Text Continuation)"
                  : "Aligned Assistant Output (Instruction Following)"}
              </span>
              <span
                className={`text-[11px] font-mono px-2 py-0.5 rounded ${
                  modelType === "base"
                    ? "bg-amber-950 text-amber-300 border border-amber-800"
                    : "bg-emerald-950 text-emerald-300 border border-emerald-800"
                }`}
              >
                {modelType === "base" ? "Next-Token Only" : "Fine-Tuned + RLHF"}
              </span>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-lg p-3 space-y-2 font-mono text-xs">
              <div>
                <span className="text-sky-400 font-bold">Prompt: </span>
                <span className="text-slate-200">{activePrompt.prompt}</span>
              </div>
              <div className="border-t border-slate-800 pt-2">
                <span
                  className={
                    modelType === "base" ? "text-amber-400 font-bold" : "text-emerald-400 font-bold"
                  }
                >
                  Output:{" "}
                </span>
                <pre className="mt-1 whitespace-pre-wrap text-slate-100 leading-relaxed">
                  {modelType === "base" ? activePrompt.baseOutput : activePrompt.chatOutput}
                </pre>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              {modelType === "base" ? (
                <>
                  <strong className="text-amber-300">Why this happens:</strong>{" "}
                  {activePrompt.whyBaseFailed}
                </>
              ) : (
                <>
                  <strong className="text-emerald-300">Why this works:</strong> Supervised
                  fine-tuning on human demonstrations plus RLHF teaches the model to answer
                  directly rather than continue surrounding web text.
                </>
              )}
            </p>
          </div>
        </div>
      )}

      {/* TAB 3: FINE-TUNING & RLHF */}
      {activeTab === "rlhf" && (
        <div className="space-y-5">
          {/* 4-Stage Pipeline Selector */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {RLHF_STAGES.map((stage) => {
              const isSelected = stage.id === rlhfStageIdx;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setRlhfStageIdx(stage.id)}
                  className={`text-left p-3 rounded-xl border transition ${
                    isSelected
                      ? "bg-indigo-50/70 border-indigo-400 ring-2 ring-indigo-200"
                      : "bg-white border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <div className="text-xs font-bold text-slate-800 mb-1">{stage.title}</div>
                  <span className="inline-block text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-100 text-indigo-800 border border-indigo-200">
                    {stage.short}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Dark Stage Inspector */}
          <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                {activeRlhfStage.title}
              </span>
              <span className="text-xs font-mono text-emerald-400">{activeRlhfStage.short}</span>
            </div>
            <p className="text-xs text-slate-200 leading-relaxed">{activeRlhfStage.description}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2 border-t border-slate-800 text-xs">
              <div className="bg-slate-950 border border-slate-800 rounded-lg p-2.5">
                <span className="text-[10px] font-bold uppercase text-amber-400 block">
                  Training Data
                </span>
                <span className="text-slate-300 mt-0.5 block">{activeRlhfStage.dataset}</span>
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-lg p-2.5">
                <span className="text-[10px] font-bold uppercase text-emerald-400 block">
                  Resulting Capability
                </span>
                <span className="text-slate-300 mt-0.5 block">{activeRlhfStage.outcome}</span>
              </div>
            </div>
          </div>

          {/* Mini Interactive Reward Model Ranking */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-sm font-bold text-slate-800">
                Try Human Ranking (Reward Model Dataset)
              </h4>
              <span className="text-xs text-slate-500">
                Prompt: <code className="font-mono text-slate-700">&quot;What is the capital of France?&quot;</code>
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {REWARD_CANDIDATES.map((cand) => {
                const isPicked = cand.id === bestCandidateId;
                return (
                  <button
                    key={cand.id}
                    type="button"
                    onClick={() => setBestCandidateId(cand.id)}
                    className={`text-left p-3 rounded-xl border transition space-y-1.5 ${
                      isPicked
                        ? "bg-emerald-50 border-emerald-400 ring-2 ring-emerald-200"
                        : "bg-white border-slate-200 hover:bg-slate-100"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-800">{cand.label}</span>
                      <span className="text-[11px] font-mono text-indigo-700">
                        Reward: {cand.qualityScore.toFixed(2)}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600">{cand.text}</p>
                    {isPicked && (
                      <span className="inline-block text-[10px] font-bold uppercase text-emerald-700">
                        ★ Ranked #1
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default LimitationsAndScaling;