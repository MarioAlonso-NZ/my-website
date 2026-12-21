import React, { useState } from 'react';

type GptLetter = 'G' | 'P' | 'T';
type ProviderFilter = 'All' | 'Closed LLM' | 'Open-Source LLM' | 'Image Gen';

const GPT_BREAKDOWN: Record<
  GptLetter,
  { word: string; tagline: string; description: string }
> = {
  G: {
    word: 'Generative',
    tagline: 'Creates new content',
    description:
      'Capable of generating brand-new text (and in multimodal models, code, audio, or images) rather than just classifying existing inputs.',
  },
  P: {
    word: 'Pre-trained',
    tagline: 'Trained on massive datasets',
    description:
      'Already trained on vast amounts of real-world text, allowing it to learn facts, grammar, and reasoning patterns before you ever prompt it.',
  },
  T: {
    word: 'Transformer',
    tagline: 'The neural network architecture',
    description:
      'A modern network architecture designed specifically for processing sequences of text—distinct from feedforward and convolutional networks.',
  },
};

interface PromptScenario {
  id: string;
  label: string;
  prompt: string;
  generatedTokens: string[];
  lessonNote: string;
}

const PROMPT_SCENARIOS: PromptScenario[] = [
  {
    id: 'shocking',
    label: 'Story Continuation',
    prompt: 'In a shocking turn of events,',
    generatedTokens: ['it', 'was', 'discovered', 'that', 'the', 'model', 'could', 'write', 'code.'],
    lessonNote:
      'Each predicted word is appended back onto the prompt so the model can predict the next word in a loop.',
  },
  {
    id: 'france',
    label: 'World Knowledge',
    prompt: 'The capital of France is',
    generatedTokens: ['Paris,', 'a', 'city', 'famous', 'for', 'its', 'art', 'and', 'history.'],
    lessonNote:
      'During pre-training on huge datasets, the model absorbs real-world facts like countries and capitals.',
  },
  {
    id: 'fibonacci',
    label: 'Code Generation',
    prompt: 'def fibonacci(n):',
    generatedTokens: ['if', 'n <= 1:', 'return', 'n', 'else:', 'return', 'fibonacci(n-1)', '+', 'fibonacci(n-2)'],
    lessonNote:
      'Because GPT models learn patterns across massive corpora, they can generate working code even for tasks beyond simple prose.',
  },
];

interface ProviderItem {
  id: string;
  name: string;
  org: string;
  category: Exclude<ProviderFilter, 'All'>;
  modalities: string;
  notes: string;
}

const PROVIDERS: ProviderItem[] = [
  {
    id: 'gpt',
    name: 'GPT Models (GPT-4 / 4 Turbo)',
    org: 'OpenAI',
    category: 'Closed LLM',
    modalities: 'Text, Images, Voice',
    notes:
      'Accessible via ChatGPT or API. Continuously refined across versions while older releases (GPT-2, GPT-3) are deprecated.',
  },
  {
    id: 'gemini',
    name: 'Gemini Models',
    org: 'Google',
    category: 'Closed LLM',
    modalities: 'Text, Images, Audio, Code',
    notes:
      'Multimodal large language models offering broad text generation, reasoning, and Q&A capabilities.',
  },
  {
    id: 'llama',
    name: 'Llama Series',
    org: 'Meta',
    category: 'Open-Source LLM',
    modalities: 'Text & Code',
    notes:
      'Widely adopted open-weights LLM family continuously updated and refined for self-hosting and fine-tuning.',
  },
  {
    id: 'mistral',
    name: 'Mistral Models',
    org: 'Mistral AI',
    category: 'Open-Source LLM',
    modalities: 'Text & Code',
    notes:
      'High-efficiency open-source language models designed for fast inference and developer customization.',
  },
  {
    id: 'sd',
    name: 'Stable Diffusion',
    org: 'Stability AI',
    category: 'Image Gen',
    modalities: 'Text → Image',
    notes:
      'Specialized generative AI model focused on synthesizing detailed images directly from text prompts.',
  },
];

export const IntroToChatGPT: React.FC = () => {
  const [activeLetter, setActiveLetter] = useState<GptLetter>('G');
  const [scenarioId, setScenarioId] = useState<string>('shocking');
  const [stepCount, setStepCount] = useState<number>(1);
  const [providerFilter, setProviderFilter] = useState<ProviderFilter>('All');

  const scenario =
    PROMPT_SCENARIOS.find((s) => s.id === scenarioId) ?? PROMPT_SCENARIOS[0];
  const visibleTokens = scenario.generatedTokens.slice(0, stepCount);
  const isComplete = stepCount >= scenario.generatedTokens.length;

  const visibleProviders =
    providerFilter === 'All'
      ? PROVIDERS
      : PROVIDERS.filter((p) => p.category === providerFilter);

  const handleSelectScenario = (id: string) => {
    setScenarioId(id);
    setStepCount(1);
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header */}
      <div>
        <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
          Lesson 1 • Introduction to Transformer Neural Networks
        </span>
        <h2 className="text-2xl font-bold text-slate-900 mt-0.5">
          Introduction to ChatGPT &amp; GPT Models
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Understand what <strong>GPT</strong> stands for, how autoregressive{' '}
          <strong>next-word generation</strong> works, and the broader{' '}
          <strong>LLM</strong> landscape.
        </p>
      </div>

      {/* Section 1: Interactive G-P-T Acronym Explorer */}
      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
        <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
          What Does GPT Stand For?
        </div>

        <div className="grid grid-cols-3 gap-3">
          {(['G', 'P', 'T'] as GptLetter[]).map((letter) => {
            const isSelected = activeLetter === letter;
            const info = GPT_BREAKDOWN[letter];
            return (
              <button
                key={letter}
                onClick={() => setActiveLetter(letter)}
                className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300'
                }`}
              >
                <div className="font-mono text-xl font-extrabold">{letter}</div>
                <div className="text-xs font-bold mt-0.5">{info.word}</div>
                <div
                  className={`text-[11px] mt-0.5 ${
                    isSelected ? 'text-indigo-100' : 'text-slate-500'
                  }`}
                >
                  {info.tagline}
                </div>
              </button>
            );
          })}
        </div>

        <div className="p-3.5 rounded-lg bg-slate-900 text-slate-100 text-xs sm:text-sm leading-relaxed">
          <strong className="text-sky-400">
            {GPT_BREAKDOWN[activeLetter].word}:
          </strong>{' '}
          {GPT_BREAKDOWN[activeLetter].description}
        </div>
      </div>

      {/* Section 2: Core Mechanism — Next-Word Generation Simulator */}
      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Core Mechanism: Next-Word Generation
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              The input is called a <strong>prompt</strong>. Each predicted word is fed back in to generate the next one.
            </p>
          </div>

          <div className="flex gap-1 bg-white p-1 rounded-lg border border-slate-200">
            {PROMPT_SCENARIOS.map((s) => (
              <button
                key={s.id}
                onClick={() => handleSelectScenario(s.id)}
                className={`px-2.5 py-1 text-[11px] font-bold rounded-md cursor-pointer transition-colors ${
                  scenarioId === s.id
                    ? 'bg-indigo-600 text-white'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {/* Live Prompt + Generated Tokens Box */}
        <div className="p-4 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs sm:text-sm space-y-3">
          <div className="flex flex-wrap items-center gap-1.5 leading-relaxed">
            <span className="px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-500/40">
              {scenario.prompt}
            </span>
            {visibleTokens.map((tok, idx) => (
              <span
                key={idx}
                className={`px-2 py-0.5 rounded border ${
                  idx === visibleTokens.length - 1
                    ? 'bg-emerald-500/25 text-emerald-300 border-emerald-400 font-bold'
                    : 'bg-slate-800 text-slate-200 border-slate-700'
                }`}
              >
                {tok}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800 text-[11px] font-sans">
            <span className="text-slate-400">
              Step {stepCount} of {scenario.generatedTokens.length} •{' '}
              <span className="text-sky-400">Blue = Prompt</span> •{' '}
              <span className="text-emerald-400">Green = Latest Prediction</span>
            </span>

            <div className="flex gap-2">
              <button
                onClick={() =>
                  setStepCount((c) =>
                    Math.min(c + 1, scenario.generatedTokens.length)
                  )
                }
                disabled={isComplete}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                  isComplete
                    ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                    : 'bg-emerald-600 hover:bg-emerald-700 text-white cursor-pointer'
                }`}
              >
                + Generate Next Word
              </button>
              <button
                onClick={() => setStepCount(0)}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 cursor-pointer"
              >
                Reset
              </button>
            </div>
          </div>
        </div>

        <div className="p-3 rounded-lg bg-indigo-50 border border-indigo-200 text-xs text-indigo-950">
          <strong>Key Insight:</strong> {scenario.lessonNote}
        </div>
      </div>

      {/* Section 3: Available Models & Providers */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-600">
            Generative AI Models &amp; Providers
          </h3>
          <div className="flex gap-1 bg-slate-100 p-1 rounded-lg">
            {(['All', 'Closed LLM', 'Open-Source LLM', 'Image Gen'] as const).map(
              (f) => (
                <button
                  key={f}
                  onClick={() => setProviderFilter(f)}
                  className={`px-2.5 py-1 text-[11px] font-bold rounded-md cursor-pointer transition-colors ${
                    providerFilter === f
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {f}
                </button>
              )
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {visibleProviders.map((p) => (
            <div
              key={p.id}
              className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="text-sm font-bold text-slate-900">
                    {p.name}
                  </div>
                  <div className="text-[11px] font-semibold text-indigo-600">
                    {p.org} • {p.modalities}
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-200 text-slate-700 shrink-0">
                  {p.category}
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{p.notes}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default IntroToChatGPT;