import React, { useState } from 'react';

type CompareMode = 'ours' | 'gpt';

interface PromptExample {
  id: string;
  character: string;
  prompt: string;
  continuation: string;
}

const SHAKESPEARE_PROMPTS: PromptExample[] = [
  {
    id: 'romeo',
    character: 'ROMEO',
    prompt: 'ROMEO:\nO, she doth teach the torches',
    continuation: ' to burn bright!\nIt seems she hangs upon the cheek of night\nLike a rich jewel in an Ethiope’s ear.',
  },
  {
    id: 'juliet',
    character: 'JULIET',
    prompt: 'JULIET:\nWhat’s in a name? That which',
    continuation: ' we call a rose\nBy any other word would smell as sweet.',
  },
  {
    id: 'hamlet',
    character: 'HAMLET',
    prompt: 'HAMLET:\nTo be, or not to be:',
    continuation: ' that is the question:\nWhether ’tis nobler in the mind to suffer.',
  },
];

const ARCHITECTURE_COMPARISON = [
  {
    dimension: 'Core Architecture',
    ours: 'GPT-style Decoder Transformer (built from scratch in PyTorch)',
    gpt: 'GPT-style Decoder Transformer (OpenAI)',
    same: true,
  },
  {
    dimension: 'Model Size',
    ours: 'Small — significantly fewer parameters; fast & accessible to train',
    gpt: 'Massive — billions to trillions of parameters requiring large GPU clusters',
    same: false,
  },
  {
    dimension: 'Tokenizer Type',
    ours: 'Character-level tokenizer (simple, tiny vocabulary)',
    gpt: 'Subword tokenizer (e.g., BPE / TikToken)',
    same: false,
  },
  {
    dimension: 'Primary Focus',
    ours: 'Understandability, clarity, and educational value',
    gpt: 'State-of-the-art performance and broad world knowledge',
    same: false,
  },
];

const BUILD_ROADMAP = [
  { step: 1, title: 'Data & Tokenizer', desc: 'Load Shakespeare’s works and build a character-level tokenizer + DataLoader.' },
  { step: 2, title: 'Embeddings & Positions', desc: 'Map character IDs to vectors and add positional encodings.' },
  { step: 3, title: 'Attention & Masking', desc: 'Implement softmax, scaled dot-product attention, causal masking, and dropout.' },
  { step: 4, title: 'Transformer Block', desc: 'Combine attention and feedforward layers into reusable Transformer blocks.' },
  { step: 5, title: 'Train & Generate', desc: 'Train in PyTorch, track validation loss, and generate Shakespearean lines.' },
];

export const WhatAreWeBuilding: React.FC = () => {
  const [highlightMode, setHighlightMode] = useState<CompareMode>('ours');
  const [contextWindow, setContextWindow] = useState<number>(64);
  const [selectedPromptId, setSelectedPromptId] = useState<string>('romeo');
  const [generatedChars, setGeneratedChars] = useState<number>(0);

  const activePrompt =
    SHAKESPEARE_PROMPTS.find((p) => p.id === selectedPromptId) ??
    SHAKESPEARE_PROMPTS[0];

  const visibleContinuation = activePrompt.continuation.slice(0, generatedChars);
  const fullText = activePrompt.prompt + visibleContinuation;
  const charTokens = Array.from(activePrompt.prompt).slice(0, 22);
  const isComplete = generatedChars >= activePrompt.continuation.length;

  const handleSelectPrompt = (id: string) => {
    setSelectedPromptId(id);
    setGeneratedChars(0);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
            Lesson 2 • Building Transformer Neural Networks with PyTorch
          </span>
          <h2 className="text-2xl font-bold text-slate-900 mt-0.5">
            What Are We Building?
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Implement a GPT-style <strong>Transformer from scratch</strong> trained on the works of{' '}
            <strong>William Shakespeare</strong> to generate poetry.
          </p>
        </div>

        <div className="px-3.5 py-2 rounded-xl bg-amber-50 border border-amber-200 text-right self-start sm:self-auto">
          <div className="text-[10px] font-bold uppercase text-amber-700">
            Training Corpus
          </div>
          <div className="text-xs font-extrabold text-amber-950">
            Shakespeare (Project Gutenberg)
          </div>
        </div>
      </div>

      {/* Section 1: Our Mini-GPT vs Production GPT */}
      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Model Architecture: Similarities &amp; Differences
          </span>
          <div className="flex gap-1 bg-white p-1 rounded-lg border border-slate-200">
            <button
              onClick={() => setHighlightMode('ours')}
              className={`px-2.5 py-1 text-[11px] font-bold rounded-md cursor-pointer transition-colors ${
                highlightMode === 'ours'
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Our PyTorch Model
            </button>
            <button
              onClick={() => setHighlightMode('gpt')}
              className={`px-2.5 py-1 text-[11px] font-bold rounded-md cursor-pointer transition-colors ${
                highlightMode === 'gpt'
                  ? 'bg-slate-800 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              OpenAI GPT Models
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {ARCHITECTURE_COMPARISON.map((item) => (
            <div
              key={item.dimension}
              className={`p-3.5 rounded-xl border transition-all space-y-1.5 ${
                item.same
                  ? 'bg-emerald-50/70 border-emerald-200'
                  : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-900">
                  {item.dimension}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    item.same
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-indigo-100 text-indigo-700'
                  }`}
                >
                  {item.same ? 'Shared' : 'Different'}
                </span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                {highlightMode === 'ours' ? item.ours : item.gpt}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Section 2: Interactive Model Config & Shakespeare Generation Preview */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
        {/* Left: Configuration & Character Tokenizer Preview */}
        <div className="md:col-span-5 p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Model Configuration
          </div>

          <div>
            <div className="flex justify-between text-xs mb-1">
              <span className="font-semibold text-slate-600">
                Context Window Size
              </span>
              <span className="font-mono font-bold text-indigo-700">
                {contextWindow} chars
              </span>
            </div>
            <input
              type="range"
              min={32}
              max={256}
              step={16}
              value={contextWindow}
              onChange={(e) => setContextWindow(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
            <div className="flex justify-between text-[10px] font-mono text-slate-400 mt-0.5">
              <span>32</span>
              <span>128</span>
              <span>256</span>
            </div>
          </div>

          {/* Character-Level Token Preview */}
          <div className="space-y-1.5">
            <div className="text-[11px] font-bold text-slate-600">
              Character-Level Tokenizer Preview:
            </div>
            <div className="flex flex-wrap gap-1 font-mono text-[11px]">
              {charTokens.map((ch, idx) => (
                <span
                  key={idx}
                  className="px-1.5 py-0.5 rounded bg-white border border-slate-300 text-slate-800 font-semibold"
                >
                  {ch === '\n' ? '↵' : ch === ' ' ? '␣' : ch}
                </span>
              ))}
              <span className="px-1.5 py-0.5 text-slate-400">…</span>
            </div>
          </div>
        </div>

        {/* Right: Simulated Shakespeare Generation Console */}
        <div className="md:col-span-7 p-4 rounded-xl bg-slate-900 text-slate-100 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-slate-800">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Shakespeare Text Generation Preview
            </span>
            <div className="flex gap-1">
              {SHAKESPEARE_PROMPTS.map((p) => (
                <button
                  key={p.id}
                  onClick={() => handleSelectPrompt(p.id)}
                  className={`px-2 py-1 text-[10px] font-bold rounded cursor-pointer transition-colors ${
                    selectedPromptId === p.id
                      ? 'bg-indigo-600 text-white'
                      : 'bg-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {p.character}
                </button>
              ))}
            </div>
          </div>

          <pre className="p-3.5 rounded-lg bg-slate-950 border border-slate-800 font-mono text-xs sm:text-sm whitespace-pre-wrap leading-relaxed min-h-[112px]">
            <span className="text-sky-300">{activePrompt.prompt}</span>
            <span className="text-emerald-300">{visibleContinuation}</span>
            {!isComplete && (
              <span className="inline-block w-2 h-4 bg-emerald-400 ml-0.5 align-middle animate-pulse" />
            )}
          </pre>

          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
            <span className="font-mono text-slate-400">
              Window: {Math.min(fullText.length, contextWindow)}/{contextWindow} chars
            </span>
            <div className="flex gap-2">
              <button
                onClick={() =>
                  setGeneratedChars((c) =>
                    Math.min(c + 18, activePrompt.continuation.length)
                  )
                }
                disabled={isComplete}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                  isComplete
                    ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                    : 'bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer'
                }`}
              >
                + Generate Chars
              </button>
              <button
                onClick={() => setGeneratedChars(0)}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
              >
                Reset
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Section 3: Lesson 2 Build Roadmap */}
      <div className="p-4 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-3">
        <div className="text-xs font-bold uppercase tracking-wider text-indigo-700">
          Lesson 2 Build Roadmap
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-2.5">
          {BUILD_ROADMAP.map((item) => (
            <div
              key={item.step}
              className="p-3 rounded-lg bg-white border border-indigo-100 space-y-1"
            >
              <div className="font-mono text-[10px] font-bold text-indigo-600">
                STEP {item.step}
              </div>
              <div className="text-xs font-bold text-slate-900">
                {item.title}
              </div>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WhatAreWeBuilding;