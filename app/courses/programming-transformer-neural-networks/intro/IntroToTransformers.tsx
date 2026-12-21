import React, { useState } from 'react';

interface EraMilestone {
  id: string;
  decade: string;
  title: string;
  highlight: string;
  details: string;
  badge: string;
}

const AI_TIMELINE: EraMilestone[] = [
  {
    id: '1950s',
    decade: '1950s',
    title: 'AI Origins',
    highlight: 'First AI models created',
    details:
      'Foundational symbolic AI systems and early neural concepts established artificial intelligence as a formal field.',
    badge: 'Origins',
  },
  {
    id: '1990s',
    decade: '1990s',
    title: 'Machine Learning',
    highlight: 'Data-driven pattern recognition',
    details:
      'Shift from hand-coded rules to statistical algorithms capable of learning patterns directly from data.',
    badge: 'Leap 1',
  },
  {
    id: '2000s',
    decade: '2000s',
    title: 'Deep Learning',
    highlight: 'Multi-layer neural networks',
    details:
      'Deeper neural architectures and growing compute power unlocked breakthroughs in vision and speech.',
    badge: 'Leap 2',
  },
  {
    id: '2010s',
    decade: '2010s',
    title: 'Widespread Adoption',
    highlight: 'AI enters everyday products',
    details:
      'Deep learning scaled into mainstream search, recommendations, translation, and voice assistants—culminating in the Transformer architecture.',
    badge: 'Leap 3',
  },
  {
    id: '2020s',
    decade: '2020s',
    title: 'Generative AI Era',
    highlight: 'Nov 30, 2022 — ChatGPT launches',
    details:
      'Transformer-based generative models create human-like text, code, images, music, and video. ChatGPT acquired 100 million users in just two months.',
    badge: 'Pivotal Moment',
  },
];

interface AppItem {
  id: string;
  title: string;
  icon: string;
  category: 'Text & Code' | 'Media' | 'Workflow';
  description: string;
}

const GEN_AI_APPS: AppItem[] = [
  {
    id: 'qa',
    title: 'Answer Questions',
    icon: '💬',
    category: 'Text & Code',
    description:
      'Generate marketing copy, summaries, and context-aware conversational answers.',
  },
  {
    id: 'code',
    title: 'Writing Code',
    icon: '</>',
    category: 'Text & Code',
    description:
      'Power developer assistants like GitHub Copilot to write, explain, and debug code.',
  },
  {
    id: 'images',
    title: 'Creating Images',
    icon: '🖼️',
    category: 'Media',
    description:
      'Generate realistic-looking images and illustrations directly from text prompts.',
  },
  {
    id: 'music-video',
    title: 'Music & Videos',
    icon: '🎵',
    category: 'Media',
    description:
      'Compose original audio tracks and synthesize video clips from descriptions.',
  },
  {
    id: 'support',
    title: 'Customer Service',
    icon: '🎧',
    category: 'Workflow',
    description:
      'Handle customer queries automatically while tracking multi-turn conversation context.',
  },
  {
    id: 'search-assist',
    title: 'Search & Assistants',
    icon: '🔍',
    category: 'Workflow',
    description:
      'Summarize search results across multiple sources and execute voice or text commands.',
  },
];

const LEARNING_PATH = [
  {
    step: 1,
    title: 'NLP Fundamentals',
    desc: 'How computers comprehend and manipulate human language (tokenization, embeddings, RNN limits).',
  },
  {
    step: 2,
    title: 'Transformer Architecture',
    desc: 'Inner workings of attention, masking, and transformer blocks powering tools like ChatGPT.',
  },
  {
    step: 3,
    title: 'Build & Train in PyTorch',
    desc: 'Implement and train a Transformer-based language model from scratch using PyTorch.',
  },
  {
    step: 4,
    title: 'Pre-Trained Models',
    desc: 'Leverage existing Transformer models (e.g., Hugging Face) to solve real-world problems.',
  },
];

const QUOTES = [
  {
    quote: 'Generative AI has the potential to change the world.',
    author: 'Bill Gates',
  },
  {
    quote: 'Generative AI is the most powerful tool for creativity ever created.',
    author: 'Elon Musk',
  },
  {
    quote:
      'Generative models possess the potential to revolutionize industries from music to fashion and gaming.',
    author: 'Yann LeCun',
  },
];

export const IntroToTransformers: React.FC = () => {
  const [activeEraId, setActiveEraId] = useState<string>('2020s');
  const [filter, setFilter] = useState<'All' | AppItem['category']>('All');

  const activeEra =
    AI_TIMELINE.find((e) => e.id === activeEraId) ?? AI_TIMELINE[4];

  const visibleApps =
    filter === 'All'
      ? GEN_AI_APPS
      : GEN_AI_APPS.filter((a) => a.category === filter);

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
            Course 5 • Programming Transformers with PyTorch
          </span>
          <h2 className="text-2xl font-bold text-slate-900 mt-0.5">
            Introduction to Transformer Neural Networks
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            The cornerstone architecture behind ChatGPT, GitHub Copilot, and modern Generative AI.
          </p>
        </div>

        <div className="px-3.5 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-right self-start sm:self-auto">
          <div className="text-[10px] font-bold uppercase text-emerald-700">
            ChatGPT Growth
          </div>
          <div className="font-mono text-sm font-extrabold text-emerald-900">
            100M users / 2 mos
          </div>
        </div>
      </div>

      {/* Interactive AI Era Timeline */}
      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold uppercase tracking-wider text-slate-500">
            The AI Era Timeline
          </span>
          <span className="font-mono text-[11px] text-indigo-700 font-semibold">
            Click a decade to inspect
          </span>
        </div>

        <div className="grid grid-cols-5 gap-2">
          {AI_TIMELINE.map((era) => {
            const isSelected = era.id === activeEraId;
            return (
              <button
                key={era.id}
                onClick={() => setActiveEraId(era.id)}
                className={`py-2 px-2 rounded-lg border text-center transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                    : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300'
                }`}
              >
                <div className="font-mono text-xs font-extrabold">
                  {era.decade}
                </div>
                <div
                  className={`text-[10px] truncate mt-0.5 ${
                    isSelected ? 'text-indigo-100' : 'text-slate-500'
                  }`}
                >
                  {era.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Era Detail Card */}
        <div className="p-4 rounded-xl bg-slate-900 text-slate-100 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="font-mono text-sm font-bold text-sky-400">
                {activeEra.decade} — {activeEra.title}
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-500/25 text-indigo-200 border border-indigo-400/40">
                {activeEra.badge}
              </span>
            </div>
            <div className="text-xs font-semibold text-emerald-300">
              {activeEra.highlight}
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              {activeEra.details}
            </p>
          </div>
        </div>
      </div>

      {/* Generative AI Applications */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-600">
            Generative AI Capabilities
          </h3>
          <div className="flex gap-1 bg-slate-100 p-1 rounded-lg">
            {(['All', 'Text & Code', 'Media', 'Workflow'] as const).map(
              (cat) => (
                <button
                  key={cat}
                  onClick={() => setFilter(cat)}
                  className={`px-2.5 py-1 text-[11px] font-bold rounded-md cursor-pointer transition-colors ${
                    filter === cat
                      ? 'bg-indigo-600 text-white'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {cat}
                </button>
              )
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {visibleApps.map((app) => (
            <div
              key={app.id}
              className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5"
            >
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-indigo-100 text-indigo-700 font-mono text-xs font-bold flex items-center justify-center">
                  {app.icon}
                </span>
                <span className="text-xs font-bold text-slate-900">
                  {app.title}
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {app.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Grid: Learning Path + Expert Opinions */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* 4-Step Roadmap */}
        <div className="md:col-span-7 p-4 rounded-xl bg-indigo-50/70 border border-indigo-200 space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-indigo-700">
            Course Learning Path
          </div>
          <div className="space-y-2.5">
            {LEARNING_PATH.map((item) => (
              <div key={item.step} className="flex items-start gap-3">
                <span className="w-5 h-5 rounded-full bg-indigo-600 text-white font-mono text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {item.step}
                </span>
                <div>
                  <div className="text-xs font-bold text-slate-900">
                    {item.title}
                  </div>
                  <div className="text-xs text-slate-600 leading-relaxed">
                    {item.desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Expert Quotes */}
        <div className="md:col-span-5 p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Expert Opinions
          </div>
          <div className="space-y-2.5">
            {QUOTES.map((q) => (
              <blockquote
                key={q.author}
                className="p-3 rounded-lg bg-white border border-slate-200 text-xs space-y-1"
              >
                <p className="italic text-slate-700">&ldquo;{q.quote}&rdquo;</p>
                <footer className="font-bold text-slate-900 text-[11px]">
                  — {q.author}
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default IntroToTransformers;