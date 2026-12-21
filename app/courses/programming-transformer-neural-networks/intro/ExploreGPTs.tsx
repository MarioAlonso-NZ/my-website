import React, { useState } from 'react';

type PromptCategory =
  | 'Understanding Basics'
  | 'Exploring Applications'
  | 'Technical Details'
  | 'Practical Usage'
  | 'Comparing Models';

interface ExamplePrompt {
  id: string;
  category: PromptCategory;
  prompt: string;
  vagueVersion: string;
  specificResponse: string;
  vagueResponse: string;
  focusConcept: string;
}

const EXAMPLE_PROMPTS: ExamplePrompt[] = [
  {
    id: 'transformer-basics',
    category: 'Understanding Basics',
    prompt: 'What is a Transformer model in AI?',
    vagueVersion: 'Tell me about transformers.',
    specificResponse:
      'A Transformer is a neural network architecture introduced in 2017 that uses self-attention to weigh the importance of every word in a sequence simultaneously, making it ideal for language tasks like translation, summarization, and chat.',
    vagueResponse:
      'Transformers can refer to electrical devices that transfer energy between circuits, the sci-fi movie franchise, or a type of AI model. Which one do you mean?',
    focusConcept: 'Prompt Engineering',
  },
  {
    id: 'next-word',
    category: 'Understanding Basics',
    prompt: 'How do GPT models generate text?',
    vagueVersion: 'How does text work?',
    specificResponse:
      'GPT models generate text autoregressively—taking your prompt and predicting the most likely next token, appending it to the sequence, and repeating until the response is complete.',
    vagueResponse:
      'Text is written language represented as characters or words in digital systems.',
    focusConcept: 'Generative Capabilities',
  },
  {
    id: 'applications',
    category: 'Exploring Applications',
    prompt: 'What are some examples of generative AI applications?',
    vagueVersion: 'What does AI do?',
    specificResponse:
      'Common generative AI applications include conversational assistants (ChatGPT), code completion (GitHub Copilot), text-to-image synthesis (Stable Diffusion), music/video creation, and automated customer support.',
    vagueResponse:
      'AI is used in many fields like healthcare, finance, robotics, and software.',
    focusConcept: 'Model Training & Knowledge',
  },
  {
    id: 'architecture',
    category: 'Technical Details',
    prompt: 'Explain the architecture of a Transformer model.',
    vagueVersion: 'Explain the architecture.',
    specificResponse:
      'A Transformer stacks token embeddings, positional encodings, multi-head self-attention layers, and feed-forward neural networks—connected with residual connections and layer normalization.',
    vagueResponse:
      'Architecture depends on the system—could you specify whether you mean software, building, or neural network architecture?',
    focusConcept: 'Model Training & Knowledge',
  },
  {
    id: 'python-code',
    category: 'Practical Usage',
    prompt: 'Can you provide an example of generating Python code using GPT?',
    vagueVersion: 'Give me code.',
    specificResponse:
      'def is_palindrome(text: str) -> bool:\n    cleaned = "".join(c.lower() for c in text if c.isalnum())\n    return cleaned == cleaned[::-1]',
    vagueResponse: 'print("Hello, world!")',
    focusConcept: 'Generative Capabilities',
  },
  {
    id: 'stable-diffusion',
    category: 'Comparing Models',
    prompt: 'How does Stable Diffusion differ from other generative models?',
    vagueVersion: 'Compare models.',
    specificResponse:
      'While LLMs like GPT predict text tokens sequentially using Transformers, Stable Diffusion generates images by iteratively denoising random latent noise guided by a text prompt.',
    vagueResponse:
      'Different models have different sizes, speeds, and accuracy trade-offs depending on the task.',
    focusConcept: 'Exploring Limitations',
  },
];

const WORKFLOW_STEPS = [
  {
    step: 1,
    title: 'Access the Interface',
    desc: 'Open Ask Marvin in the classroom to access the GPT-powered chat box.',
  },
  {
    step: 2,
    title: 'Ask Questions',
    desc: 'Enter a clear, specific prompt to get the most accurate response.',
  },
  {
    step: 3,
    title: 'Receive Responses',
    desc: 'Review the generated answer and ask follow-up questions to go deeper.',
  },
  {
    step: 4,
    title: 'Iterate and Explore',
    desc: 'Refine your prompts to explore new concepts or test edge cases.',
  },
];

const REFLECTION_PILLARS = [
  {
    id: 'generative',
    title: '1. Generative Capabilities',
    badge: 'Next-Word Prediction',
    desc: 'GPT models generate human-like text by predicting the next words in a sequence based on your input.',
  },
  {
    id: 'prompts',
    title: '2. Understanding Prompts',
    badge: 'Prompt Engineering',
    desc: 'The specificity and clarity of your prompt directly shape the quality and relevance of the model’s output.',
  },
  {
    id: 'knowledge',
    title: '3. Model Training & Knowledge',
    badge: 'Pre-Trained Data',
    desc: 'Pre-training on vast amounts of text enables knowledgeable answers across a wide range of topics.',
  },
  {
    id: 'limitations',
    title: '4. Exploring Limitations',
    badge: 'Biases & Gaps',
    desc: 'Responses can still contain inaccuracies, biases, or knowledge gaps—always verify critical outputs.',
  },
];

export const ExploreGPTs: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(EXAMPLE_PROMPTS[0].id);
  const [promptQuality, setPromptQuality] = useState<'specific' | 'vague'>('specific');

  const active =
    EXAMPLE_PROMPTS.find((p) => p.id === selectedId) ?? EXAMPLE_PROMPTS[0];

  const displayedPrompt =
    promptQuality === 'specific' ? active.prompt : active.vagueVersion;
  const displayedResponse =
    promptQuality === 'specific' ? active.specificResponse : active.vagueResponse;

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <span className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
            Lesson 1 • Explore GPTs
          </span>
          <h2 className="text-2xl font-bold text-slate-900 mt-0.5">
            Exploring GPT Models with Marvin AI
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Practice <strong>prompt engineering</strong>, test example prompts, and observe how GPT models respond—and where their limitations appear.
          </p>
        </div>

        <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 self-start sm:self-auto">
          Hands-On Exploration
        </span>
      </div>

      {/* 4-Step Workflow Strip */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {WORKFLOW_STEPS.map((item) => (
          <div
            key={item.step}
            className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1"
          >
            <div className="flex items-center gap-2">
              <span className="w-5 h-5 rounded-full bg-indigo-600 text-white font-mono text-[11px] font-bold flex items-center justify-center shrink-0">
                {item.step}
              </span>
              <span className="text-xs font-bold text-slate-900">
                {item.title}
              </span>
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed">
              {item.desc}
            </p>
          </div>
        ))}
      </div>

      {/* Interactive Marvin AI Prompt Sandbox */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
        {/* Left: Example Prompts Selector */}
        <div className="md:col-span-5 space-y-2">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Example Prompts to Try
          </div>
          <div className="space-y-1.5">
            {EXAMPLE_PROMPTS.map((item) => {
              const isSelected = item.id === active.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setSelectedId(item.id)}
                  className={`w-full p-3 rounded-xl border text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-indigo-300'
                  }`}
                >
                  <div
                    className={`text-[10px] font-bold uppercase tracking-wider ${
                      isSelected ? 'text-indigo-200' : 'text-indigo-600'
                    }`}
                  >
                    {item.category}
                  </div>
                  <div className="text-xs font-semibold mt-0.5 leading-snug">
                    &ldquo;{item.prompt}&rdquo;
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Simulated Marvin AI Chat Panel */}
        <div className="md:col-span-7 p-4 rounded-xl bg-slate-900 text-slate-100 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 inline-block" />
              <span className="text-xs font-bold text-white">
                Ask Marvin (Simulated)
              </span>
            </div>

            {/* Prompt Engineering Toggle */}
            <div className="flex gap-1 bg-slate-800 p-1 rounded-lg">
              <button
                onClick={() => setPromptQuality('specific')}
                className={`px-2.5 py-1 text-[11px] font-bold rounded-md cursor-pointer transition-colors ${
                  promptQuality === 'specific'
                    ? 'bg-emerald-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Specific Prompt
              </button>
              <button
                onClick={() => setPromptQuality('vague')}
                className={`px-2.5 py-1 text-[11px] font-bold rounded-md cursor-pointer transition-colors ${
                  promptQuality === 'vague'
                    ? 'bg-amber-600 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Vague Prompt
              </button>
            </div>
          </div>

          {/* User Prompt Bubble */}
          <div className="flex justify-end">
            <div className="max-w-[85%] p-3 rounded-xl bg-indigo-600 text-white text-xs sm:text-sm">
              <div className="text-[10px] font-bold uppercase text-indigo-200 mb-0.5">
                Your Prompt ({promptQuality === 'specific' ? 'Clear' : 'Vague'})
              </div>
              {displayedPrompt}
            </div>
          </div>

          {/* Marvin AI Response Bubble */}
          <div className="flex justify-start">
            <div className="max-w-[92%] p-3.5 rounded-xl bg-slate-800 border border-slate-700 text-slate-100 text-xs sm:text-sm space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-bold uppercase text-sky-400">
                  Marvin AI Response
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-700 text-slate-300">
                  Concept: {active.focusConcept}
                </span>
              </div>
              <pre className="whitespace-pre-wrap font-sans leading-relaxed text-slate-200">
                {displayedResponse}
              </pre>
            </div>
          </div>

          <div
            className={`p-3 rounded-lg text-xs border ${
              promptQuality === 'specific'
                ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-200'
                : 'bg-amber-500/10 border-amber-500/30 text-amber-200'
            }`}
          >
            {promptQuality === 'specific' ? (
              <span>
                <strong>Prompt Engineering Tip:</strong> Clear context and specific wording help the GPT model narrow down the most accurate next-word predictions.
              </span>
            ) : (
              <span>
                <strong>Why it&apos;s weaker:</strong> Vague prompts force the model to guess your intent, leading to generic or off-target responses.
              </span>
            )}
          </div>
        </div>
      </div>

      {/* 4 Key Concepts to Think About */}
      <div className="space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
          What to Think About While Exploring
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {REFLECTION_PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-slate-900">
                  {pillar.title}
                </span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-indigo-100 text-indigo-700">
                  {pillar.badge}
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {pillar.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ExploreGPTs;