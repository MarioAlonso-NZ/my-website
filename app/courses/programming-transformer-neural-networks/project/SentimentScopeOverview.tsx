import React, { useState, useMemo } from "react";

type TabId = "blueprint" | "preview";

interface ProjectStage {
  id: number;
  title: string;
  short: string;
  objective: string;
  keyTasks: string[];
  codeFocus: string;
  accent: "sky" | "indigo" | "amber" | "emerald";
}

const PROJECT_STAGES: ProjectStage[] = [
  {
    id: 0,
    title: "1. Data Preparation",
    short: "Clean & Split IMDB",
    objective:
      "Ensure the model trains on high-quality, representative movie review data.",
    keyTasks: [
      "Clean raw IMDB review text (HTML tags, punctuation, casing)",
      "Tokenize reviews into fixed-length token ID sequences",
      "Split dataset into Training, Validation, and Test sets",
    ],
    codeFocus: `train_data, val_data, test_data = split_imdb(cleaned_reviews)`,
    accent: "sky",
  },
  {
    id: 1,
    title: "2. Transformer Model Architecture",
    short: "Classification Head",
    objective:
      "Customize a Transformer neural network specifically for binary sentiment classification.",
    keyTasks: [
      "Adapt Transformer backbone to process nuanced linguistic patterns",
      "Replace next-token language modeling head with a 2-class classification head",
      "Pool sequence representations into Positive vs. Negative logits",
    ],
    codeFocus: `self.classifier = nn.Linear(embedding_dim, 2)  # Positive / Negative`,
    accent: "indigo",
  },
  {
    id: 2,
    title: "3. Data Loading & Processing",
    short: "PyTorch DataLoader",
    objective:
      "Efficiently batch, pad, and feed tokenized IMDB reviews into the model.",
    keyTasks: [
      "Implement a custom PyTorch Dataset returning (input_ids, attention_mask, label)",
      "Wrap datasets in DataLoader with appropriate batch_size and shuffling",
      "Stream batches cleanly to GPU/CPU during training and evaluation",
    ],
    codeFocus: `train_loader = DataLoader(train_dataset, batch_size=32, shuffle=True)`,
    accent: "amber",
  },
  {
    id: 3,
    title: "4. Training & Validation Framework",
    short: "Optimize & Monitor",
    objective:
      "Train the model effectively while tracking generalization on unseen validation reviews.",
    keyTasks: [
      "Compute Cross-Entropy loss between predicted logits and sentiment labels",
      "Run backpropagation and AdamW optimizer parameter updates",
      "Evaluate validation loss & accuracy each epoch to guard against overfitting",
    ],
    codeFocus: `loss = F.cross_entropy(logits, labels)\nloss.backward()\noptimizer.step()`,
    accent: "indigo",
  },
  {
    id: 4,
    title: "5. Testing & Evaluation",
    short: "Unseen Test Accuracy",
    objective:
      "Measure final accuracy and reliability on held-out IMDB test reviews before CineScope deployment.",
    keyTasks: [
      "Switch to model.eval() inside torch.no_grad()",
      "Compute overall test accuracy and inspect misclassified edge cases",
      "Feed sentiment signals into CineScope's recommendation engine",
    ],
    codeFocus: `test_acc = evaluate(model, test_loader, device)`,
    accent: "emerald",
  },
];

interface SampleReview {
  id: string;
  movie: string;
  text: string;
}

const SAMPLE_REVIEWS: SampleReview[] = [
  {
    id: "pos",
    movie: "Interstellar Horizons",
    text: "An absolute masterpiece! Brilliant cinematography, gripping story, and unforgettable performances from start to finish.",
  },
  {
    id: "neg",
    movie: "Midnight Sequel 4",
    text: "Boring and predictable plot with terrible pacing. A complete waste of time and easily the worst film I saw this year.",
  },
  {
    id: "nuanced",
    movie: "Neon Shadows",
    text: "The opening act felt slow and confusing, but the stunning visuals and heartfelt ending completely won me over.",
  },
];

const POSITIVE_WORDS = [
  "masterpiece",
  "brilliant",
  "gripping",
  "unforgettable",
  "stunning",
  "heartfelt",
  "won",
  "love",
  "loved",
  "great",
  "amazing",
  "excellent",
  "fantastic",
  "best",
  "wonderful",
];

const NEGATIVE_WORDS = [
  "boring",
  "predictable",
  "terrible",
  "waste",
  "worst",
  "slow",
  "confusing",
  "awful",
  "bad",
  "horrible",
  "disappointing",
  "dull",
  "weak",
  "poor",
];

export function SentimentScopeOverview() {
  const [activeTab, setActiveTab] = useState<TabId>("blueprint");
  const [selectedStageIdx, setSelectedStageIdx] = useState<number>(0);

  // Interactive SentimentScope preview state
  const [reviewText, setReviewText] = useState<string>(SAMPLE_REVIEWS[0].text);
  const [selectedMovie, setSelectedMovie] = useState<string>(SAMPLE_REVIEWS[0].movie);

  const activeStage = PROJECT_STAGES[selectedStageIdx];

  // Lightweight lexical sentiment simulator for previewing the end-to-end CineScope flow
  const analysis = useMemo(() => {
    const cleaned = reviewText
      .toLowerCase()
      .replace(/[^a-z0-9\s']/g, " ")
      .replace(/\s+/g, " ")
      .trim();

    const tokens = cleaned ? cleaned.split(" ") : [];
    let posHits = 0;
    let negHits = 0;

    const taggedTokens = tokens.map((tok) => {
      if (POSITIVE_WORDS.includes(tok)) {
        posHits += 1;
        return { tok, polarity: "pos" as const };
      }
      if (NEGATIVE_WORDS.includes(tok)) {
        negHits += 1;
        return { tok, polarity: "neg" as const };
      }
      return { tok, polarity: "neutral" as const };
    });

    // Convert score difference into a softmax-like probability
    const rawScore = (posHits - negHits) * 1.15 + 0.1;
    const posProb = 1 / (1 + Math.exp(-rawScore));
    const isPositive = posProb >= 0.5;
    const confidence = isPositive ? posProb : 1 - posProb;

    return {
      cleaned,
      taggedTokens,
      posHits,
      negHits,
      posProb,
      isPositive,
      confidence,
    };
  }, [reviewText]);

  const accentBadge: Record<ProjectStage["accent"], string> = {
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
            Course 5 · Final Project · SentimentScope (CineScope)
          </p>
          <h2 className="text-2xl font-bold text-slate-900 mt-1">
            Transformers for Movie Review Sentiment Analysis
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Explore the 5-component SentimentScope architecture for IMDB review classification and
            preview how sentiment drives CineScope recommendations.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="inline-flex rounded-lg bg-slate-100 p-1 border border-slate-200 self-start">
          <button
            type="button"
            onClick={() => setActiveTab("blueprint")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition ${
              activeTab === "blueprint"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            5 Core Components
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("preview")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition ${
              activeTab === "preview"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            CineScope Demo
          </button>
        </div>
      </div>

      {/* TAB 1: 5 CORE COMPONENTS BLUEPRINT */}
      {activeTab === "blueprint" && (
        <div className="space-y-5">
          {/* Clickable 5-Stage Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            {PROJECT_STAGES.map((stage) => {
              const isSelected = stage.id === selectedStageIdx;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setSelectedStageIdx(stage.id)}
                  className={`text-left p-3 rounded-xl border transition space-y-1.5 ${
                    isSelected
                      ? "bg-indigo-50/70 border-indigo-400 ring-2 ring-indigo-200"
                      : "bg-white border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <div className="text-xs font-bold text-slate-900">{stage.title}</div>
                  <span
                    className={`inline-block text-[10px] font-mono px-2 py-0.5 rounded border ${accentBadge[stage.accent]}`}
                  >
                    {stage.short}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Dark Console Stage Inspector */}
          <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                {activeStage.title}
              </span>
              <span className="text-xs font-mono text-emerald-400">
                Component {activeStage.id + 1} of 5
              </span>
            </div>

            <p className="text-xs text-slate-200 leading-relaxed">{activeStage.objective}</p>

            <ul className="space-y-1.5 text-xs text-slate-300">
              {activeStage.keyTasks.map((task, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold">▸</span>
                  <span>{task}</span>
                </li>
              ))}
            </ul>

            <pre className="bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs font-mono text-emerald-300 overflow-x-auto leading-relaxed">
              <code>{activeStage.codeFocus}</code>
            </pre>
          </div>
        </div>
      )}

      {/* TAB 2: CINESCOPE SENTIMENT PREVIEW */}
      {activeTab === "preview" && (
        <div className="space-y-5">
          {/* Preset Picker & Review Input */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="text-sm font-bold text-slate-800">
                Test an IMDB-Style Movie Review
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {SAMPLE_REVIEWS.map((sample) => (
                  <button
                    key={sample.id}
                    type="button"
                    onClick={() => {
                      setReviewText(sample.text);
                      setSelectedMovie(sample.movie);
                    }}
                    className={`px-2.5 py-1 text-[11px] font-semibold rounded-md border transition ${
                      reviewText === sample.text
                        ? "bg-indigo-600 text-white border-indigo-600"
                        : "bg-white text-slate-700 border-slate-300 hover:bg-slate-100"
                    }`}
                  >
                    {sample.movie}
                  </button>
                ))}
              </div>
            </div>

            <textarea
              rows={3}
              value={reviewText}
              onChange={(e) => setReviewText(e.target.value)}
              placeholder="Type a movie review to see how SentimentScope processes it..."
              className="w-full text-xs font-mono bg-white border border-slate-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* Dark Console: Token Signals + Classification + Recommendation Impact */}
          <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                SentimentScope Inference · {selectedMovie}
              </span>
              <span
                className={`text-xs font-mono font-bold px-2.5 py-0.5 rounded border ${
                  analysis.isPositive
                    ? "bg-emerald-950 text-emerald-300 border-emerald-700"
                    : "bg-rose-950 text-rose-300 border-rose-700"
                }`}
              >
                {analysis.isPositive ? "POSITIVE" : "NEGATIVE"} (
                {(analysis.confidence * 100).toFixed(1)}%)
              </span>
            </div>

            {/* Cleaned & Highlighted Tokens */}
            <div className="space-y-1.5">
              <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                Tokenized Review ({analysis.taggedTokens.length} tokens · +{analysis.posHits} pos /{" "}
                -{analysis.negHits} neg cues)
              </div>
              <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                {analysis.taggedTokens.map((t, idx) => (
                  <span
                    key={idx}
                    className={`px-1.5 py-0.5 rounded border ${
                      t.polarity === "pos"
                        ? "bg-emerald-950/80 text-emerald-300 border-emerald-700"
                        : t.polarity === "neg"
                        ? "bg-rose-950/80 text-rose-300 border-rose-700"
                        : "bg-slate-800 text-slate-300 border-slate-700"
                    }`}
                  >
                    {t.tok}
                  </span>
                ))}
              </div>
            </div>

            {/* Probability Bar */}
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] font-mono">
                <span className="text-emerald-400">
                  Positive: {(analysis.posProb * 100).toFixed(1)}%
                </span>
                <span className="text-rose-400">
                  Negative: {((1 - analysis.posProb) * 100).toFixed(1)}%
                </span>
              </div>
              <div className="w-full h-2.5 bg-rose-500/80 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-400 transition-all"
                  style={{ width: `${analysis.posProb * 100}%` }}
                />
              </div>
            </div>

            {/* CineScope Recommendation Impact */}
            <div className="bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs text-slate-300 leading-relaxed">
              <strong className="text-sky-300">CineScope Personalization Signal: </strong>
              {analysis.isPositive
                ? `Boost similar genres, directors, and cast from "${selectedMovie}" in this user's recommendation feed.`
                : `Downrank similar titles to "${selectedMovie}" and diversify upcoming suggestions for this user.`}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default SentimentScopeOverview;