import React, { useState, useMemo } from "react";

type TabId = "pipeline" | "behind-the-scenes" | "api-levels";
type TaskDomain = "NLP" | "Image & Video" | "Audio";

interface PipelineTask {
  id: string;
  taskName: string;
  label: string;
  domain: TaskDomain;
  sampleInput: string;
  inputLabel: string;
  codeTemplate: (maxLen: number, numSeqs: number) => string;
  outputs: {
    type: "text" | "scores";
    textResults?: string[];
    scoreResults?: { label: string; score: number }[];
  };
}

const PIPELINE_TASKS: PipelineTask[] = [
  {
    id: "text-gen",
    taskName: "text-generation",
    label: "Text Generation",
    domain: "NLP",
    inputLabel: "Prompt",
    sampleInput: "HuggingFace library is one of the",
    codeTemplate: (maxLen, numSeqs) =>
      `from transformers import pipeline

generator = pipeline("text-generation")
outputs = generator(
    "HuggingFace library is one of the",
    max_length=${maxLen},
    num_return_sequences=${numSeqs}
)`,
    outputs: {
      type: "text",
      textResults: [
        "HuggingFace library is one of the most popular open-source tools for working with pre-trained Transformer models in Python.",
        "HuggingFace library is one of the easiest ways to run text generation, summarization, and classification pipelines.",
        "HuggingFace library is one of the fastest-growing ecosystems for NLP, computer vision, and audio machine learning.",
      ],
    },
  },
  {
    id: "qa",
    taskName: "question-answering",
    label: "Question Answering",
    domain: "NLP",
    inputLabel: "Question + Context",
    sampleInput: 'Q: "What API is beginner-friendly?" | Context: "Hugging Face offers a high-level pipeline API..."',
    codeTemplate: () =>
      `from transformers import pipeline

qa = pipeline("question-answering")
result = qa(
    question="What API is beginner-friendly?",
    context="Hugging Face offers a high-level pipeline API and a low-level API."
)`,
    outputs: {
      type: "scores",
      scoreResults: [{ label: "high-level pipeline API", score: 0.962 }],
    },
  },
  {
    id: "summarization",
    taskName: "summarization",
    label: "Text Summarization",
    domain: "NLP",
    inputLabel: "Long Text",
    sampleInput: "Hugging Face provides pre-trained models across NLP, audio, and vision tasks...",
    codeTemplate: (maxLen) =>
      `from transformers import pipeline

summarizer = pipeline("summarization")
summary = summarizer(long_article, max_length=${maxLen})`,
    outputs: {
      type: "text",
      textResults: [
        "Hugging Face simplifies using pre-trained models across NLP, audio, and vision via its high-level pipeline API.",
      ],
    },
  },
  {
    id: "text-class",
    taskName: "text-classification",
    label: "Text Classification",
    domain: "NLP",
    inputLabel: "Input Sentence",
    sampleInput: "The pipeline API makes running Transformers remarkably simple!",
    codeTemplate: () =>
      `from transformers import pipeline

classifier = pipeline("text-classification")
result = classifier("The pipeline API makes running Transformers remarkably simple!")`,
    outputs: {
      type: "scores",
      scoreResults: [
        { label: "POSITIVE", score: 0.998 },
        { label: "NEGATIVE", score: 0.002 },
      ],
    },
  },
  {
    id: "image-class",
    taskName: "image-classification",
    label: "Image Classification",
    domain: "Image & Video",
    inputLabel: "Image File / URL",
    sampleInput: "https://example.com/images/tabby_cat.jpg",
    codeTemplate: () =>
      `from transformers import pipeline

classifier = pipeline("image-classification")
result = classifier("https://example.com/images/tabby_cat.jpg")`,
    outputs: {
      type: "scores",
      scoreResults: [
        { label: "Egyptian cat", score: 0.842 },
        { label: "tabby, tabby cat", score: 0.118 },
        { label: "tiger cat", score: 0.031 },
        { label: "lynx, catamount", score: 0.009 },
      ],
    },
  },
  {
    id: "audio-class",
    taskName: "audio-classification",
    label: "Audio Classification",
    domain: "Audio",
    inputLabel: "Audio Clip",
    sampleInput: "sample_speech_clip.wav",
    codeTemplate: () =>
      `from transformers import pipeline

audio_clf = pipeline("audio-classification")
result = audio_clf("sample_speech_clip.wav")`,
    outputs: {
      type: "scores",
      scoreResults: [
        { label: "speech", score: 0.914 },
        { label: "music", score: 0.056 },
        { label: "ambient_noise", score: 0.03 },
      ],
    },
  },
];

interface PipelineStage {
  id: string;
  title: string;
  value: string;
  description: string;
  accent: "sky" | "indigo" | "amber" | "emerald";
}

const BEHIND_THE_SCENES_STAGES: PipelineStage[] = [
  {
    id: "input",
    title: "1. Input Text",
    value: `"HuggingFace library is one of the"`,
    description: "Raw user prompt passed into the high-level pipeline() function.",
    accent: "sky",
  },
  {
    id: "tokens",
    title: "2. Tokens",
    value: `["H", "ugging", "Face", "library", "is", "one", "of", "the"]`,
    description:
      "The pre-trained tokenizer splits the text into subword tokens automatically.",
    accent: "indigo",
  },
  {
    id: "ids",
    title: "3. Token IDs",
    value: `[39, 36368, 19109, 6875, 374, 832, 315, 279]`,
    description:
      "Each subword token is mapped to its integer vocabulary index tensor.",
    accent: "indigo",
  },
  {
    id: "model",
    title: "4. Pre-Trained Model",
    value: `Transformer Forward Pass (Embeddings → Attention Blocks → Linear)`,
    description:
      "The loaded Transformer processes the token IDs to compute contextual representations.",
    accent: "amber",
  },
  {
    id: "logits",
    title: "5. Logits",
    value: `[1.762, -0.35489, 4.3956, ...]`,
    description:
      "Raw unnormalized scores across the entire vocabulary for the next token.",
    accent: "amber",
  },
  {
    id: "output",
    title: "6. Decoded Output",
    value: `"HuggingFace library is one of the most popular NLP tools..."`,
    description:
      "Logits are converted to probabilities, sampled, and decoded back into human-readable text.",
    accent: "emerald",
  },
];

export function HuggingFaceLibrary() {
  const [activeTab, setActiveTab] = useState<TabId>("pipeline");

  // Tab 1: Pipeline playground
  const [selectedTaskId, setSelectedTaskId] = useState<string>("text-gen");
  const [maxLength, setMaxLength] = useState<number>(30);
  const [numSequences, setNumSequences] = useState<number>(2);

  // Tab 2: Behind the scenes
  const [stageIdx, setStageIdx] = useState<number>(2);

  // Tab 3: High-level vs Low-level API
  const [apiLevel, setApiLevel] = useState<"high" | "low">("high");

  const selectedTask = useMemo(
    () => PIPELINE_TASKS.find((t) => t.id === selectedTaskId) || PIPELINE_TASKS[0],
    [selectedTaskId]
  );

  const activeStage = BEHIND_THE_SCENES_STAGES[stageIdx];

  const domainBadge: Record<TaskDomain, string> = {
    NLP: "bg-indigo-100 text-indigo-800 border-indigo-200",
    "Image & Video": "bg-emerald-100 text-emerald-800 border-emerald-200",
    Audio: "bg-amber-100 text-amber-800 border-amber-200",
  };

  const stageAccent: Record<PipelineStage["accent"], string> = {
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
            Course 5 · Lesson 3 · Hugging Face Library
          </p>
          <h2 className="text-2xl font-bold text-slate-900 mt-1">
            Hugging Face <code className="font-mono text-indigo-600">pipeline()</code> Explorer
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Test multi-modal tasks with the high-level pipeline API, inspect what happens behind
            the scenes, and compare High-Level vs. Low-Level APIs.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="inline-flex rounded-lg bg-slate-100 p-1 border border-slate-200 self-start">
          {(
            [
              { id: "pipeline", label: "Pipeline Tasks" },
              { id: "behind-the-scenes", label: "Behind the Scenes" },
              { id: "api-levels", label: "High vs. Low API" },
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

      {/* TAB 1: PIPELINE PLAYGROUND */}
      {activeTab === "pipeline" && (
        <div className="space-y-5">
          {/* Task Selector Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
            {PIPELINE_TASKS.map((task) => {
              const isSelected = task.id === selectedTask.id;
              return (
                <button
                  key={task.id}
                  type="button"
                  onClick={() => setSelectedTaskId(task.id)}
                  className={`text-left p-3 rounded-xl border transition space-y-1.5 ${
                    isSelected
                      ? "bg-indigo-50/70 border-indigo-400 ring-2 ring-indigo-200"
                      : "bg-white border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <span
                    className={`inline-block text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${domainBadge[task.domain]}`}
                  >
                    {task.domain}
                  </span>
                  <div className="text-xs font-bold text-slate-900">{task.label}</div>
                  <div className="text-[11px] font-mono text-slate-500">
                    &quot;{task.taskName}&quot;
                  </div>
                </button>
              );
            })}
          </div>

          {/* Generation Parameters (only for text-generation / summarization) */}
          {(selectedTask.id === "text-gen" || selectedTask.id === "summarization") && (
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="space-y-1">
                <span className="text-xs font-semibold text-slate-600 flex justify-between">
                  <span>max_length</span>
                  <span className="font-mono text-indigo-600">{maxLength} tokens</span>
                </span>
                <input
                  type="range"
                  min={15}
                  max={60}
                  step={5}
                  value={maxLength}
                  onChange={(e) => setMaxLength(Number(e.target.value))}
                  className="w-full accent-indigo-600"
                />
              </label>

              {selectedTask.id === "text-gen" && (
                <label className="space-y-1">
                  <span className="text-xs font-semibold text-slate-600 flex justify-between">
                    <span>num_return_sequences</span>
                    <span className="font-mono text-indigo-600">{numSequences}</span>
                  </span>
                  <input
                    type="range"
                    min={1}
                    max={3}
                    step={1}
                    value={numSequences}
                    onChange={(e) => setNumSequences(Number(e.target.value))}
                    className="w-full accent-indigo-600"
                  />
                </label>
              )}
            </div>
          )}

          {/* Dark Console: Code + Output */}
          <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                Python Code · pipeline(&quot;{selectedTask.taskName}&quot;)
              </span>
              <span className="text-xs font-mono text-slate-400">
                {selectedTask.inputLabel}: {selectedTask.sampleInput}
              </span>
            </div>

            <pre className="bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs font-mono text-emerald-300 overflow-x-auto leading-relaxed">
              <code>{selectedTask.codeTemplate(maxLength, numSequences)}</code>
            </pre>

            {/* Simulated Output */}
            <div className="space-y-2 pt-1">
              <div className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                Simulated Pipeline Output
              </div>

              {selectedTask.outputs.type === "text" && selectedTask.outputs.textResults && (
                <div className="space-y-2">
                  {selectedTask.outputs.textResults
                    .slice(0, selectedTask.id === "text-gen" ? numSequences : 1)
                    .map((text, idx) => (
                      <div
                        key={idx}
                        className="bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs font-mono text-slate-200 leading-relaxed"
                      >
                        <span className="text-sky-400 font-bold">[{idx}] </span>
                        {text.slice(0, Math.max(45, maxLength * 2.4))}
                        {text.length > maxLength * 2.4 ? "..." : ""}
                      </div>
                    ))}
                </div>
              )}

              {selectedTask.outputs.type === "scores" && selectedTask.outputs.scoreResults && (
                <div className="space-y-2 bg-slate-950 border border-slate-800 rounded-lg p-3">
                  {selectedTask.outputs.scoreResults.map((item) => (
                    <div key={item.label} className="space-y-1">
                      <div className="flex justify-between text-xs font-mono">
                        <span className="text-slate-200">&quot;{item.label}&quot;</span>
                        <span className="text-emerald-400 font-bold">
                          {(item.score * 100).toFixed(1)}%
                        </span>
                      </div>
                      <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                        <div
                          className="h-full bg-emerald-400 rounded-full"
                          style={{ width: `${Math.max(2, item.score * 100)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: BEHIND THE SCENES */}
      {activeTab === "behind-the-scenes" && (
        <div className="space-y-5">
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-slate-800">
                What <code className="font-mono">pipeline()</code> Automates Under the Hood
              </h3>
              <p className="text-xs text-slate-600">
                Click any stage or step through how raw text becomes decoded output.
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setStageIdx((s) => Math.max(0, s - 1))}
                disabled={stageIdx === 0}
                className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 disabled:opacity-40 transition"
              >
                ← Prev
              </button>
              <button
                type="button"
                onClick={() =>
                  setStageIdx((s) => Math.min(BEHIND_THE_SCENES_STAGES.length - 1, s + 1))
                }
                disabled={stageIdx === BEHIND_THE_SCENES_STAGES.length - 1}
                className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-40 transition"
              >
                Next →
              </button>
            </div>
          </div>

          {/* 6-Stage Vertical/Grid Pipeline */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {BEHIND_THE_SCENES_STAGES.map((stage, idx) => {
              const isSelected = idx === stageIdx;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setStageIdx(idx)}
                  className={`text-left p-3 rounded-xl border transition space-y-1.5 ${
                    isSelected
                      ? "bg-indigo-50/70 border-indigo-400 ring-2 ring-indigo-200"
                      : "bg-white border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <div className="text-xs font-bold text-slate-900">{stage.title}</div>
                  <div
                    className={`text-[11px] font-mono px-2 py-0.5 rounded border truncate ${stageAccent[stage.accent]}`}
                  >
                    {stage.value}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Dark Console Stage Inspector */}
          <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                {activeStage.title}
              </span>
              <span className="text-xs font-mono text-emerald-400">
                Step {stageIdx + 1} of {BEHIND_THE_SCENES_STAGES.length}
              </span>
            </div>
            <pre className="bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs font-mono text-amber-300 overflow-x-auto">
              <code>{activeStage.value}</code>
            </pre>
            <p className="text-xs text-slate-300 leading-relaxed">{activeStage.description}</p>
          </div>
        </div>
      )}

      {/* TAB 3: HIGH-LEVEL VS LOW-LEVEL API */}
      {activeTab === "api-levels" && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setApiLevel("high")}
              className={`text-left p-4 rounded-xl border transition space-y-1.5 ${
                apiLevel === "high"
                  ? "bg-emerald-50/70 border-emerald-400 ring-2 ring-emerald-200"
                  : "bg-white border-slate-200 hover:bg-slate-50"
              }`}
            >
              <span className="inline-block text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-emerald-100 text-emerald-800 border border-emerald-200">
                Beginner-Friendly
              </span>
              <div className="text-sm font-bold text-slate-900">1. High-Level API (pipeline)</div>
              <p className="text-xs text-slate-600">
                One function handles tokenization, model inference, and post-processing
                automatically.
              </p>
            </button>

            <button
              type="button"
              onClick={() => setApiLevel("low")}
              className={`text-left p-4 rounded-xl border transition space-y-1.5 ${
                apiLevel === "low"
                  ? "bg-indigo-50/70 border-indigo-400 ring-2 ring-indigo-200"
                  : "bg-white border-slate-200 hover:bg-slate-50"
              }`}
            >
              <span className="inline-block text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-indigo-100 text-indigo-800 border border-indigo-200">
                Full Control
              </span>
              <div className="text-sm font-bold text-slate-900">
                2. Low-Level API (AutoTokenizer + AutoModel)
              </div>
              <p className="text-xs text-slate-600">
                Explicitly manage tokenizers, tensors, logits, custom training loops, and
                fine-tuning.
              </p>
            </button>
          </div>

          <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                {apiLevel === "high"
                  ? "High-Level API · Minimal Boilerplate"
                  : "Low-Level API · Explicit Step-by-Step Control"}
              </span>
              <span className="text-xs font-mono text-emerald-400">
                {apiLevel === "high" ? "3 lines of code" : "Full PyTorch access"}
              </span>
            </div>

            <pre className="bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs font-mono text-emerald-300 overflow-x-auto leading-relaxed">
              <code>
                {apiLevel === "high"
                  ? `from transformers import pipeline

generator = pipeline("text-generation")
result = generator("HuggingFace library is one of the", max_length=30)`
                  : `from transformers import AutoTokenizer, AutoModelForCausalLM

tokenizer = AutoTokenizer.from_pretrained("gpt2")
model = AutoModelForCausalLM.from_pretrained("gpt2")

inputs = tokenizer("HuggingFace library is one of the", return_tensors="pt")
logits = model(**inputs).logits
# Full access to raw logits, custom sampling, or fine-tuning loops`}
              </code>
            </pre>
          </div>
        </div>
      )}
    </div>
  );
}

export default HuggingFaceLibrary;