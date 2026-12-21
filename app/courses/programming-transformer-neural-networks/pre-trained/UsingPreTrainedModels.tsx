import React, { useState, useMemo } from "react";

type TabId = "scratch-vs-pretrained" | "hf-ecosystem" | "hf-vs-openai";
type ApproachId = "scratch" | "pretrained" | "finetune";
type ModalityId = "text" | "images" | "audio";

interface ApproachSpec {
  id: ApproachId;
  label: string;
  cost: string;
  dataNeeded: string;
  compute: string;
  expertise: string;
  summary: string;
  accent: "rose" | "sky" | "emerald";
}

const APPROACHES: ApproachSpec[] = [
  {
    id: "scratch",
    label: "Train from Scratch",
    cost: "Up to $100M+ (e.g., GPT-4)",
    dataNeeded: "Massive web-scale corpora",
    compute: "Thousands of GPUs for months",
    expertise: "Specialized frontier research team",
    summary:
      "Requires huge datasets, massive compute, and specialized expertise—rarely practical for typical application development.",
    accent: "rose",
  },
  {
    id: "pretrained",
    label: "Use Pre-Trained Model",
    cost: "Free (open-source) or API usage",
    dataNeeded: "None (ready out of the box)",
    compute: "Laptop CPU/GPU or single server",
    expertise: "Standard Python / API integration",
    summary:
      "Immediately leverage models trained by researchers and companies worldwide for tasks like generation or summarization.",
    accent: "sky",
  },
  {
    id: "finetune",
    label: "Fine-Tune Pre-Trained",
    cost: "Low (hours of GPU compute)",
    dataNeeded: "Small task-specific dataset",
    compute: "Single GPU or modest cloud instance",
    expertise: "Applied ML / Hugging Face workflow",
    summary:
      "Update an existing model's weights on your domain data so it excels at a specialized task it wasn't originally trained for.",
    accent: "emerald",
  },
];

interface HFComponent {
  id: string;
  name: string;
  tag: string;
  description: string;
  capabilities: string[];
  modalities: ModalityId[];
  snippet: string;
}

const HF_COMPONENTS: HFComponent[] = [
  {
    id: "models",
    name: "Pre-Trained Models Hub",
    tag: "Models",
    description:
      "Access a massive community-contributed collection of open-source models ready for inference or fine-tuning.",
    capabilities: [
      "Text generation & summarization",
      "Image classification & vision tasks",
      "Audio transcription & speech models",
    ],
    modalities: ["text", "images", "audio"],
    snippet: `from transformers import pipeline\ngenerator = pipeline("text-generation", model="gpt2")`,
  },
  {
    id: "api",
    name: "Transformers & Tokenizer API",
    tag: "Core API",
    description:
      "Flexible Python APIs to tokenize text, train new models, fine-tune existing weights, and deploy LLMs.",
    capabilities: [
      "Load existing tokenizers or build custom ones",
      "Fine-tune weights for domain-specific tasks",
      "Deploy models locally or on your own servers",
    ],
    modalities: ["text", "images", "audio"],
    snippet: `from transformers import AutoTokenizer, AutoModel\ntokenizer = AutoTokenizer.from_pretrained("bert-base-uncased")`,
  },
  {
    id: "datasets",
    name: "Hugging Face Datasets",
    tag: "Data",
    description:
      "Standardized access to datasets across NLP, vision, and audio for training, fine-tuning, and evaluation.",
    capabilities: [
      "One-line dataset loading & preprocessing",
      "Train and evaluate custom or fine-tuned models",
      "Supports text, image, and audio benchmarks",
    ],
    modalities: ["text", "images", "audio"],
    snippet: `from datasets import load_dataset\ndataset = load_dataset("imdb")`,
  },
  {
    id: "spaces",
    name: "Hugging Face Spaces",
    tag: "Demos",
    description:
      "Quickly build, host, and share interactive machine learning demos and applications.",
    capabilities: [
      "Rapid prototyping for ML apps",
      "Share interactive demos with stakeholders",
      "Connects directly to Hub models & datasets",
    ],
    modalities: ["text", "images", "audio"],
    snippet: `# Deploy a Gradio or Streamlit demo directly to Spaces\n# huggingface.co/spaces`,
  },
];

interface ComparisonRow {
  dimension: string;
  huggingFace: string;
  openAI: string;
}

const COMPARISON_ROWS: ComparisonRow[] = [
  {
    dimension: "Source Model",
    huggingFace: "Open-source ecosystem & community-driven",
    openAI: "Closed-source proprietary models",
  },
  {
    dimension: "Where Models Run",
    huggingFace: "Locally on your laptop or servers you control",
    openAI: "Hosted on servers operated by OpenAI",
  },
  {
    dimension: "How You Access",
    huggingFace: "Download weights via Python API or hosted services",
    openAI: "Accessed strictly via OpenAI's API",
  },
  {
    dimension: "Cost & Licensing",
    huggingFace: "Many models free (subject to license); optional paid hosting",
    openAI: "Pay-per-use API required for advanced models",
  },
];

export function UsingPreTrainedModels() {
  const [activeTab, setActiveTab] = useState<TabId>("scratch-vs-pretrained");

  // Tab 1 state
  const [approachId, setApproachId] = useState<ApproachId>("finetune");

  // Tab 2 state
  const [selectedHfId, setSelectedHfId] = useState<string>("models");
  const [modality, setModality] = useState<ModalityId>("text");

  // Tab 3 state: Interactive preference selector
  const [needLocalControl, setNeedLocalControl] = useState<boolean>(true);
  const [preferZeroInfra, setPreferZeroInfra] = useState<boolean>(false);

  const selectedApproach = useMemo(
    () => APPROACHES.find((a) => a.id === approachId) || APPROACHES[0],
    [approachId]
  );

  const selectedHf = useMemo(
    () => HF_COMPONENTS.find((c) => c.id === selectedHfId) || HF_COMPONENTS[0],
    [selectedHfId]
  );

  const recommendation = useMemo(() => {
    if (needLocalControl && !preferZeroInfra) {
      return {
        pick: "Hugging Face (Open-Source)",
        reason:
          "Best fit when you want full control to run models locally on your laptop or private servers, inspect weights, and fine-tune.",
        accent: "emerald" as const,
      };
    }
    if (!needLocalControl && preferZeroInfra) {
      return {
        pick: "OpenAI API (Closed-Source)",
        reason:
          "Best fit when you prefer managed infrastructure via API and are comfortable paying for hosted access to advanced proprietary models.",
        accent: "indigo" as const,
      };
    }
    return {
      pick: "Hybrid / Evaluate Both",
      reason:
        "Use OpenAI's API for quick managed prototypes, or Hugging Face's open-source models (and optional hosted services) for customization and control.",
      accent: "amber" as const,
    };
  }, [needLocalControl, preferZeroInfra]);

  const accentBadge: Record<ApproachSpec["accent"], string> = {
    rose: "bg-rose-100 text-rose-800 border-rose-200",
    sky: "bg-sky-100 text-sky-800 border-sky-200",
    emerald: "bg-emerald-100 text-emerald-800 border-emerald-200",
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
            Course 5 · Lesson 3 · Using Pre-Trained Transformer Models
          </p>
          <h2 className="text-2xl font-bold text-slate-900 mt-1">
            Pre-Trained LLMs &amp; Hugging Face Explorer
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Compare training from scratch vs. fine-tuning, explore the Hugging Face ecosystem, and
            contrast open-source Hugging Face with OpenAI.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="inline-flex rounded-lg bg-slate-100 p-1 border border-slate-200 self-start">
          {(
            [
              { id: "scratch-vs-pretrained", label: "Scratch vs. Pre-Trained" },
              { id: "hf-ecosystem", label: "Hugging Face" },
              { id: "hf-vs-openai", label: "HF vs. OpenAI" },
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

      {/* TAB 1: SCRATCH VS PRE-TRAINED */}
      {activeTab === "scratch-vs-pretrained" && (
        <div className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {APPROACHES.map((item) => {
              const isSelected = item.id === selectedApproach.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setApproachId(item.id)}
                  className={`text-left p-3.5 rounded-xl border transition space-y-1.5 ${
                    isSelected
                      ? "bg-indigo-50/70 border-indigo-400 ring-2 ring-indigo-200"
                      : "bg-white border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <div className="text-sm font-bold text-slate-900">{item.label}</div>
                  <span
                    className={`inline-block text-[10px] font-mono px-2 py-0.5 rounded border ${accentBadge[item.accent]}`}
                  >
                    {item.cost}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Dark Console Breakdown */}
          <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                Strategy Breakdown · {selectedApproach.label}
              </span>
              <span className="text-xs font-mono text-amber-300">{selectedApproach.cost}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="bg-slate-950 border border-slate-800 rounded-lg p-3">
                <div className="text-[10px] font-bold uppercase text-sky-400">
                  Data &amp; Resources
                </div>
                <div className="text-slate-200 mt-1">{selectedApproach.dataNeeded}</div>
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-lg p-3">
                <div className="text-[10px] font-bold uppercase text-amber-400">Compute</div>
                <div className="text-slate-200 mt-1">{selectedApproach.compute}</div>
              </div>
              <div className="bg-slate-950 border border-slate-800 rounded-lg p-3">
                <div className="text-[10px] font-bold uppercase text-emerald-400">Expertise</div>
                <div className="text-slate-200 mt-1">{selectedApproach.expertise}</div>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">{selectedApproach.summary}</p>
          </div>
        </div>
      )}

      {/* TAB 2: HUGGING FACE ECOSYSTEM */}
      {activeTab === "hf-ecosystem" && (
        <div className="space-y-5">
          {/* Modality Bar */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-slate-800">Beyond Text: Multi-Modal Support</h3>
              <p className="text-xs text-slate-600">
                Hugging Face supports Text, Images, and Audio across its unified ecosystem.
              </p>
            </div>
            <div className="inline-flex rounded-lg bg-white p-1 border border-slate-300">
              {(["text", "images", "audio"] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setModality(m)}
                  className={`px-3 py-1 text-xs font-semibold rounded-md capitalize transition ${
                    modality === m
                      ? "bg-indigo-600 text-white"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>

          {/* 4 Component Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {HF_COMPONENTS.map((comp) => {
              const isSelected = comp.id === selectedHf.id;
              return (
                <button
                  key={comp.id}
                  type="button"
                  onClick={() => setSelectedHfId(comp.id)}
                  className={`text-left p-3 rounded-xl border transition space-y-1.5 ${
                    isSelected
                      ? "bg-indigo-50/70 border-indigo-400 ring-2 ring-indigo-200"
                      : "bg-white border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <span className="inline-block text-[10px] font-mono px-2 py-0.5 rounded bg-sky-100 text-sky-800 border border-sky-200">
                    {comp.tag}
                  </span>
                  <div className="text-xs font-bold text-slate-900">{comp.name}</div>
                </button>
              );
            })}
          </div>

          {/* Dark Console Inspector */}
          <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                {selectedHf.name}
              </span>
              <span className="text-xs font-mono text-emerald-400 capitalize">
                Modality: {modality} ✓
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">{selectedHf.description}</p>

            <ul className="space-y-1 text-xs text-slate-200">
              {selectedHf.capabilities.map((cap, idx) => (
                <li key={idx} className="flex items-center gap-2">
                  <span className="text-emerald-400">▸</span>
                  <span>{cap}</span>
                </li>
              ))}
            </ul>

            <pre className="bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs font-mono text-emerald-300 overflow-x-auto">
              <code>{selectedHf.snippet}</code>
            </pre>
          </div>
        </div>
      )}

      {/* TAB 3: HUGGING FACE VS OPENAI */}
      {activeTab === "hf-vs-openai" && (
        <div className="space-y-5">
          {/* Comparison Cards */}
          <div className="space-y-2.5">
            {COMPARISON_ROWS.map((row) => (
              <div
                key={row.dimension}
                className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 grid grid-cols-1 sm:grid-cols-3 gap-3 items-center text-xs"
              >
                <div className="font-bold text-slate-800">{row.dimension}</div>
                <div className="bg-white border border-emerald-200 rounded-lg p-2.5">
                  <span className="text-[10px] font-bold uppercase text-emerald-700 block mb-0.5">
                    Hugging Face
                  </span>
                  <span className="text-slate-700">{row.huggingFace}</span>
                </div>
                <div className="bg-white border border-indigo-200 rounded-lg p-2.5">
                  <span className="text-[10px] font-bold uppercase text-indigo-700 block mb-0.5">
                    OpenAI
                  </span>
                  <span className="text-slate-700">{row.openAI}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Interactive Decision Helper */}
          <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-sky-400 border-b border-slate-800 pb-2">
              Quick Architecture Fit Check
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setNeedLocalControl((v) => !v)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                  needLocalControl
                    ? "bg-emerald-950 border-emerald-500 text-emerald-300"
                    : "bg-slate-800 border-slate-700 text-slate-400"
                }`}
              >
                {needLocalControl ? "✓" : "○"} Need Local / Self-Hosted Control
              </button>

              <button
                type="button"
                onClick={() => setPreferZeroInfra((v) => !v)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                  preferZeroInfra
                    ? "bg-indigo-950 border-indigo-500 text-indigo-300"
                    : "bg-slate-800 border-slate-700 text-slate-400"
                }`}
              >
                {preferZeroInfra ? "✓" : "○"} Prefer Managed API (No Self-Hosting)
              </button>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-lg p-3 space-y-1">
              <div className="text-xs font-bold text-emerald-400">
                Suggested Fit: {recommendation.pick}
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">{recommendation.reason}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default UsingPreTrainedModels;