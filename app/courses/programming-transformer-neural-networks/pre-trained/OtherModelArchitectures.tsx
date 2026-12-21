import React, { useState, useMemo } from "react";

type TabId = "architectures" | "translation";
type ArchId = "decoder-only" | "encoder-decoder" | "encoder-only";

interface ArchitectureSpec {
  id: ArchId;
  name: string;
  examples: string;
  bestFor: string;
  hasEncoder: boolean;
  hasDecoder: boolean;
  attentionType: string;
  summary: string;
  blocks: string[];
  accent: "indigo" | "emerald" | "sky";
}

const ARCHITECTURES: ArchitectureSpec[] = [
  {
    id: "decoder-only",
    name: "Decoder-Only",
    examples: "GPT, LLaMA",
    bestFor: "Text generation & autoregressive completion",
    hasEncoder: false,
    hasDecoder: true,
    attentionType: "Masked Multi-Head Attention (Causal / Triangular)",
    summary:
      "Only includes the decoder stack. Each token can only attend to itself and earlier tokens, making it ideal for predicting the next token.",
    blocks: [
      "Token + Positional Embedding",
      "Masked Multi-Head Self-Attention (triangular mask)",
      "Feedforward + Residual Connections (Nx)",
      "Linear + Softmax (Next Token)",
    ],
    accent: "indigo",
  },
  {
    id: "encoder-decoder",
    name: "Encoder-Decoder",
    examples: "T5, BART, Original Transformer",
    bestFor: "Translation, summarization & sequence-to-sequence tasks",
    hasEncoder: true,
    hasDecoder: true,
    attentionType: "Bidirectional Encoder + Masked Decoder + Cross-Attention",
    summary:
      "Introduced in 'Attention Is All You Need'. The encoder builds a full representation of the source text, and the decoder generates the target sequence using both the encoder output and its own prior tokens.",
    blocks: [
      "Encoder: Unmasked Multi-Head Attention (processes full input)",
      "Encoder Output → Passed to every Decoder layer",
      "Decoder: Masked Self-Attention + Cross-Attention",
      "Feedforward + Residual Connections (Nx) → Target Tokens",
    ],
    accent: "emerald",
  },
  {
    id: "encoder-only",
    name: "Encoder-Only",
    examples: "BERT",
    bestFor: "Text classification, sentiment analysis & spam detection",
    hasEncoder: true,
    hasDecoder: false,
    attentionType: "Unmasked Multi-Head Attention (Bidirectional)",
    summary:
      "Lacks a decoder entirely. Every token attends to all other tokens in the sequence simultaneously to build rich contextual representations for classification.",
    blocks: [
      "Token + Positional Embedding",
      "Unmasked Multi-Head Self-Attention (full sequence)",
      "Feedforward + Residual Connections (Nx)",
      "Classification Head (e.g., Positive / Negative, Spam / Ham)",
    ],
    accent: "sky",
  },
];

const SAMPLE_TOKENS = ["The", "cat", "sat", "down"];

interface TranslationStep {
  step: number;
  phase: "tokenize" | "encode" | "decode" | "done";
  decoderInput: string[];
  generatedToken: string | null;
  explanation: string;
}

const SOURCE_TOKENS = ["Hello", ",", "how", "are", "you", "?"];
const TRANSLATION_STEPS: TranslationStep[] = [
  {
    step: 0,
    phase: "tokenize",
    decoderInput: [],
    generatedToken: null,
    explanation:
      "Tokenization: The English source phrase is split into tokens and mapped to integer token IDs.",
  },
  {
    step: 1,
    phase: "encode",
    decoderInput: [],
    generatedToken: null,
    explanation:
      "Encoding: The Encoder processes all English tokens together (no causal mask) to produce contextualized representations.",
  },
  {
    step: 2,
    phase: "decode",
    decoderInput: ["<SOS>"],
    generatedToken: "Bonjour",
    explanation:
      "Decoding Step 1: The Decoder receives <SOS> plus the Encoder's final representation and predicts 'Bonjour'.",
  },
  {
    step: 3,
    phase: "decode",
    decoderInput: ["<SOS>", "Bonjour"],
    generatedToken: ",",
    explanation:
      "Decoding Step 2: Using <SOS>, 'Bonjour', and the Encoder output, the Decoder predicts ','.",
  },
  {
    step: 4,
    phase: "decode",
    decoderInput: ["<SOS>", "Bonjour", ","],
    generatedToken: "comment",
    explanation:
      "Decoding Step 3: Masked self-attention reads prior French tokens while cross-attention focuses on 'how'.",
  },
  {
    step: 5,
    phase: "decode",
    decoderInput: ["<SOS>", "Bonjour", ",", "comment"],
    generatedToken: "allez-vous",
    explanation:
      "Decoding Step 4: The Decoder aligns with 'are you' in the Encoder output and generates 'allez-vous'.",
  },
  {
    step: 6,
    phase: "decode",
    decoderInput: ["<SOS>", "Bonjour", ",", "comment", "allez-vous"],
    generatedToken: "?",
    explanation:
      "Decoding Step 5: The Decoder generates the closing punctuation '?'.",
  },
  {
    step: 7,
    phase: "done",
    decoderInput: ["<SOS>", "Bonjour", ",", "comment", "allez-vous", "?"],
    generatedToken: "<EOS>",
    explanation:
      "Complete: The Decoder emits <EOS> (End of Sequence), stopping generation. Token IDs are decoded into: \"Bonjour, comment allez-vous ?\"",
  },
];

export function OtherModelArchitectures() {
  const [activeTab, setActiveTab] = useState<TabId>("architectures");
  const [selectedArchId, setSelectedArchId] = useState<ArchId>("encoder-decoder");
  const [translationStepIdx, setTranslationStepIdx] = useState<number>(2);

  const selectedArch = useMemo(
    () => ARCHITECTURES.find((a) => a.id === selectedArchId) || ARCHITECTURES[0],
    [selectedArchId]
  );

  const currentTransStep = TRANSLATION_STEPS[translationStepIdx];
  const isMasked = selectedArch.id === "decoder-only";

  const accentBadge: Record<ArchitectureSpec["accent"], string> = {
    indigo: "bg-indigo-100 text-indigo-800 border-indigo-200",
    emerald: "bg-emerald-100 text-emerald-800 border-emerald-200",
    sky: "bg-sky-100 text-sky-800 border-sky-200",
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200 pb-4">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
            Course 5 · Lesson 3 · Other Model Architectures
          </p>
          <h2 className="text-2xl font-bold text-slate-900 mt-1">
            Encoder, Decoder &amp; Encoder-Decoder Explorer
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Compare how GPT, T5/BART, and BERT wire encoders, decoders, and attention masks—then
            step through an English-to-French translation pass.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="inline-flex rounded-lg bg-slate-100 p-1 border border-slate-200 self-start">
          <button
            type="button"
            onClick={() => setActiveTab("architectures")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition ${
              activeTab === "architectures"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            3 Architectures
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("translation")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition ${
              activeTab === "translation"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            EN → FR Translation
          </button>
        </div>
      </div>

      {/* TAB 1: THREE ARCHITECTURES */}
      {activeTab === "architectures" && (
        <div className="space-y-5">
          {/* Architecture Selector Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {ARCHITECTURES.map((arch) => {
              const isSelected = arch.id === selectedArch.id;
              return (
                <button
                  key={arch.id}
                  type="button"
                  onClick={() => setSelectedArchId(arch.id)}
                  className={`text-left p-3.5 rounded-xl border transition space-y-1.5 ${
                    isSelected
                      ? "bg-indigo-50/70 border-indigo-400 ring-2 ring-indigo-200"
                      : "bg-white border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-slate-900">{arch.name}</span>
                    <span
                      className={`text-[10px] font-mono px-2 py-0.5 rounded border ${accentBadge[arch.accent]}`}
                    >
                      {arch.examples.split(",")[0]}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600">{arch.bestFor}</p>
                </button>
              );
            })}
          </div>

          {/* Dark Console: Structural & Attention Comparison */}
          <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                {selectedArch.name} · {selectedArch.examples}
              </span>
              <span className="text-xs font-mono text-emerald-400">
                {selectedArch.hasEncoder ? "Encoder ✓" : "Encoder ✗"} ·{" "}
                {selectedArch.hasDecoder ? "Decoder ✓" : "Decoder ✗"}
              </span>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">{selectedArch.summary}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Block Stack */}
              <div className="bg-slate-950 border border-slate-800 rounded-lg p-3 space-y-2">
                <div className="text-[10px] font-bold uppercase tracking-wider text-amber-400">
                  Key Components
                </div>
                <ol className="space-y-1.5 text-xs font-mono text-slate-200">
                  {selectedArch.blocks.map((blk, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-indigo-400 font-bold">{i + 1}.</span>
                      <span>{blk}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Attention Visibility Matrix */}
              <div className="bg-slate-950 border border-slate-800 rounded-lg p-3 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-sky-400">
                    {isMasked
                      ? "Masked Self-Attention (Causal)"
                      : selectedArch.id === "encoder-only"
                      ? "Unmasked Self-Attention (Full)"
                      : "Encoder (Full) + Decoder (Masked)"}
                  </span>
                </div>

                <div className="grid grid-cols-5 gap-1 text-[10px] font-mono text-center pt-1">
                  <div />
                  {SAMPLE_TOKENS.map((t) => (
                    <div key={t} className="text-slate-400 truncate">
                      {t}
                    </div>
                  ))}
                  {SAMPLE_TOKENS.map((rowTok, r) => (
                    <React.Fragment key={rowTok}>
                      <div className="text-slate-400 text-right pr-1 truncate">{rowTok}</div>
                      {SAMPLE_TOKENS.map((_, c) => {
                        const blocked = isMasked && c > r;
                        return (
                          <div
                            key={`${r}-${c}`}
                            className={`py-1 rounded text-[10px] font-bold ${
                              blocked
                                ? "bg-rose-950/60 text-rose-400 border border-rose-900"
                                : "bg-emerald-950/70 text-emerald-300 border border-emerald-800"
                            }`}
                          >
                            {blocked ? "-∞" : "✓"}
                          </div>
                        );
                      })}
                    </React.Fragment>
                  ))}
                </div>
                <p className="text-[11px] text-slate-400 pt-1">
                  {isMasked
                    ? "Triangular mask blocks future tokens (-∞) so the model cannot peek ahead."
                    : "Unmasked encoder attention lets every token attend to the entire input sequence."}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: EN -> FR TRANSLATION WALKTHROUGH */}
      {activeTab === "translation" && (
        <div className="space-y-5">
          {/* Controls */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-slate-800">
                Encoder-Decoder Translation Walkthrough (EN → FR)
              </h3>
              <p className="text-xs text-slate-600">
                Step through tokenization, full-sequence encoding, and autoregressive decoding from{" "}
                <code className="font-mono">&lt;SOS&gt;</code> to{" "}
                <code className="font-mono">&lt;EOS&gt;</code>.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setTranslationStepIdx((s) => Math.max(0, s - 1))}
                disabled={translationStepIdx === 0}
                className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 disabled:opacity-40 transition"
              >
                ← Prev
              </button>
              <button
                type="button"
                onClick={() =>
                  setTranslationStepIdx((s) =>
                    Math.min(TRANSLATION_STEPS.length - 1, s + 1)
                  )
                }
                disabled={translationStepIdx === TRANSLATION_STEPS.length - 1}
                className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-40 transition"
              >
                Next Step →
              </button>
              <button
                type="button"
                onClick={() => setTranslationStepIdx(0)}
                className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 transition"
              >
                Reset
              </button>
            </div>
          </div>

          {/* Dark Console: Encoder & Decoder Side-by-Side */}
          <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                Step {translationStepIdx + 1} / {TRANSLATION_STEPS.length} ·{" "}
                {currentTransStep.phase.toUpperCase()}
              </span>
              <span className="text-xs font-mono text-emerald-400">
                {currentTransStep.generatedToken
                  ? `Next Token → "${currentTransStep.generatedToken}"`
                  : "Preparing Encoder Context"}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Encoder Box */}
              <div
                className={`rounded-lg p-3 border space-y-2 ${
                  currentTransStep.phase === "encode" || currentTransStep.phase === "tokenize"
                    ? "bg-sky-950/40 border-sky-500"
                    : "bg-slate-950 border-slate-800"
                }`}
              >
                <div className="text-[11px] font-bold uppercase text-sky-400">
                  Encoder (English Input — Unmasked)
                </div>
                <div className="flex flex-wrap gap-1.5 font-mono text-xs">
                  {SOURCE_TOKENS.map((tok, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 rounded bg-slate-800 border border-slate-700 text-sky-200"
                    >
                      {tok}
                    </span>
                  ))}
                </div>
                <p className="text-[11px] text-slate-400">
                  {translationStepIdx >= 1
                    ? "Encoded context vector ready and passed to all Decoder layers."
                    : "Waiting to enter the Encoder..."}
                </p>
              </div>

              {/* Decoder Box */}
              <div
                className={`rounded-lg p-3 border space-y-2 ${
                  currentTransStep.phase === "decode" || currentTransStep.phase === "done"
                    ? "bg-emerald-950/30 border-emerald-500"
                    : "bg-slate-950 border-slate-800"
                }`}
              >
                <div className="text-[11px] font-bold uppercase text-emerald-400">
                  Decoder (French Output — Masked + Cross-Attn)
                </div>
                <div className="flex flex-wrap gap-1.5 font-mono text-xs min-h-[30px]">
                  {currentTransStep.decoderInput.length === 0 ? (
                    <span className="text-slate-500 italic">Waiting for &lt;SOS&gt; token...</span>
                  ) : (
                    currentTransStep.decoderInput.map((tok, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 rounded bg-slate-800 border border-slate-700 text-slate-200"
                      >
                        {tok}
                      </span>
                    ))
                  )}
                  {currentTransStep.generatedToken && (
                    <span className="px-2 py-1 rounded bg-emerald-600/30 border border-emerald-400 text-emerald-300 font-bold">
                      + {currentTransStep.generatedToken}
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-slate-400">
                  {currentTransStep.phase === "done"
                    ? "Generation stopped upon emitting <EOS>."
                    : "Predicts one token at a time using prior French tokens + Encoder output."}
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed border-t border-slate-800 pt-2.5">
              {currentTransStep.explanation}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export default OtherModelArchitectures;