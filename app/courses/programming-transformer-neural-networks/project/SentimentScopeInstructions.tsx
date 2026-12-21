import React, { useState, useMemo } from "react";

type TabId = "steps" | "submission";
type SubmissionMethod = "workspace" | "zip-github";

interface InstructionStep {
  id: string;
  number: number;
  title: string;
  short: string;
  checklist: string[];
  codeSnippet: string;
  keyRequirement: string;
  accent: "sky" | "indigo" | "amber" | "emerald";
}

const INSTRUCTION_STEPS: InstructionStep[] = [
  {
    id: "step-1",
    number: 1,
    title: "Load and Explore the Dataset",
    short: "IMDB + Train/Val Split",
    checklist: [
      "Import the IMDB dataset (positive & negative labeled reviews; test subset is pre-provided).",
      "Analyze sentiment label distribution and review lengths with visualizations.",
      "Split the 'train' portion into representative training and validation subsets.",
    ],
    codeSnippet: `# Explore label balance & review lengths, then split 'train'
train_size = int(0.8 * len(full_train_data))
val_size = len(full_train_data) - train_size
train_subset, val_subset = random_split(full_train_data, [train_size, val_size])`,
    keyRequirement: "Ensure both train and validation splits reflect the overall dataset distribution.",
    accent: "sky",
  },
  {
    id: "step-2",
    number: 2,
    title: "Implement a Data Loader",
    short: "bert-base-uncased + DataLoader",
    checklist: [
      "Subclass PyTorch Dataset to process the IMDB reviews.",
      'Tokenize text with "bert-base-uncased" using padding and truncation.',
      "Build PyTorch DataLoader objects for batching and shuffling train & validation sets.",
    ],
    codeSnippet: `from transformers import AutoTokenizer
tokenizer = AutoTokenizer.from_pretrained("bert-base-uncased")

encoded = tokenizer(
    review_text,
    padding="max_length",
    truncation=True,
    max_length=256,
    return_tensors="pt"
)`,
    keyRequirement: 'Standardize sequence lengths with padding=True and truncation=True via "bert-base-uncased".',
    accent: "indigo",
  },
  {
    id: "step-3",
    number: 3,
    title: "Customize the Transformer Model",
    short: "Binary Classification Head",
    checklist: [
      "Use the pre-written Transformer class definitions in the notebook.",
      "Fill in missing components to adapt the model for binary sentiment classification.",
      "Output probabilities for Positive vs. Negative sentiments and set hyperparameters (lr, batch size, epochs).",
    ],
    codeSnippet: `# Adapt output head for binary classification (2 classes)
self.classifier = nn.Linear(embedding_dim, 2)
# Softmax / CrossEntropyLoss maps logits -> Positive / Negative probabilities`,
    keyRequirement: "Tune learning rate, batch size, and epochs to optimize convergence.",
    accent: "amber",
  },
  {
    id: "step-4",
    number: 4,
    title: "Train the Model",
    short: "Train + Epoch Validation",
    checklist: [
      "Iterate over the training DataLoader to compute loss and update model weights.",
      "Evaluate on the validation set at the end of each epoch.",
      "Track validation loss and accuracy to detect overfitting or underfitting.",
    ],
    codeSnippet: `for epoch in range(num_epochs):
    train_loss = train_one_epoch(model, train_loader, optimizer, criterion)
    val_loss, val_acc = evaluate(model, val_loader, criterion)
    print(f"Epoch {epoch+1}: Train Loss={train_loss:.3f} | Val Acc={val_acc:.2%}")`,
    keyRequirement: "Monitor validation loss & accuracy every epoch before saving your checkpoint.",
    accent: "indigo",
  },
  {
    id: "step-5",
    number: 5,
    title: "Test and Evaluate the Model",
    short: "Target: > 75% Accuracy",
    checklist: [
      "Evaluate the trained model on the pre-defined IMDB test subset.",
      "Compute final test accuracy under model.eval() and torch.no_grad().",
      "Verify test accuracy is strictly greater than 75% and save the model checkpoint.",
    ],
    codeSnippet: `test_acc = evaluate_test_set(model, test_loader, device)
assert test_acc > 0.75, "Model must exceed 75% test accuracy!"
torch.save(model.state_dict(), "sentimentscope_checkpoint.pt")`,
    keyRequirement: "Final test accuracy must be greater than 75% to pass.",
    accent: "emerald",
  },
];

export function SentimentScopeInstructions() {
  const [activeTab, setActiveTab] = useState<TabId>("steps");
  const [selectedStepId, setSelectedStepId] = useState<string>("step-1");
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({});

  // Submission readiness state
  const [method, setMethod] = useState<SubmissionMethod>("workspace");
  const [testAccuracy, setTestAccuracy] = useState<number>(78);
  const [hasNotebook, setHasNotebook] = useState<boolean>(true);
  const [hasCheckpoint, setHasCheckpoint] = useState<boolean>(true);
  const [removedAclImdb, setRemovedAclImdb] = useState<boolean>(false);

  const selectedStep = useMemo(
    () => INSTRUCTION_STEPS.find((s) => s.id === selectedStepId) || INSTRUCTION_STEPS[0],
    [selectedStepId]
  );

  const completedCount = useMemo(
    () => INSTRUCTION_STEPS.filter((s) => completedSteps[s.id]).length,
    [completedSteps]
  );

  const progressPct = (completedCount / INSTRUCTION_STEPS.length) * 100;

  const toggleStepDone = (id: string) => {
    setCompletedSteps((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const accuracyPasses = testAccuracy > 75;
  const readyToSubmit =
    hasNotebook &&
    hasCheckpoint &&
    accuracyPasses &&
    (method === "zip-github" || removedAclImdb);

  const accentBadge: Record<InstructionStep["accent"], string> = {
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
            Course 5 · Final Project · Instructions &amp; Submission
          </p>
          <h2 className="text-2xl font-bold text-slate-900 mt-1">
            SentimentScope Implementation Roadmap
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Track your progress across all 5 build steps and verify your workspace before
            submitting your notebook and model checkpoint.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="inline-flex rounded-lg bg-slate-100 p-1 border border-slate-200 self-start">
          <button
            type="button"
            onClick={() => setActiveTab("steps")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition ${
              activeTab === "steps"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            5-Step Guide ({completedCount}/5)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("submission")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition ${
              activeTab === "submission"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Submission Check
          </button>
        </div>
      </div>

      {/* TAB 1: 5-STEP INTERACTIVE ROADMAP */}
      {activeTab === "steps" && (
        <div className="space-y-5">
          {/* Progress Bar */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold">
              <span className="text-slate-700">Project Completion Progress</span>
              <span className="font-mono text-indigo-600">
                {completedCount} / {INSTRUCTION_STEPS.length} steps ({progressPct.toFixed(0)}%)
              </span>
            </div>
            <div className="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-500 transition-all"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {/* 5 Step Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            {INSTRUCTION_STEPS.map((step) => {
              const isSelected = step.id === selectedStep.id;
              const isDone = !!completedSteps[step.id];
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setSelectedStepId(step.id)}
                  className={`text-left p-3 rounded-xl border transition space-y-1.5 ${
                    isSelected
                      ? "bg-indigo-50/70 border-indigo-400 ring-2 ring-indigo-200"
                      : isDone
                      ? "bg-emerald-50/50 border-emerald-300"
                      : "bg-white border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-mono font-bold text-slate-500">
                      Step {step.number}
                    </span>
                    {isDone && (
                      <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded">
                        ✓ Done
                      </span>
                    )}
                  </div>
                  <div className="text-xs font-bold text-slate-900 leading-snug">
                    {step.title}
                  </div>
                  <span
                    className={`inline-block text-[10px] font-mono px-2 py-0.5 rounded border ${accentBadge[step.accent]}`}
                  >
                    {step.short}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Dark Console Step Inspector */}
          <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                Step {selectedStep.number} · {selectedStep.title}
              </span>
              <button
                type="button"
                onClick={() => toggleStepDone(selectedStep.id)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold border transition ${
                  completedSteps[selectedStep.id]
                    ? "bg-emerald-950 border-emerald-500 text-emerald-300"
                    : "bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700"
                }`}
              >
                {completedSteps[selectedStep.id] ? "✓ Marked Complete" : "Mark Step Complete"}
              </button>
            </div>

            <ul className="space-y-1.5 text-xs text-slate-200">
              {selectedStep.checklist.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-emerald-400 font-bold">▸</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <pre className="bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs font-mono text-emerald-300 overflow-x-auto leading-relaxed">
              <code>{selectedStep.codeSnippet}</code>
            </pre>

            <p className="text-xs text-amber-300 bg-amber-950/40 border border-amber-800/70 rounded-lg px-3 py-2">
              <strong>Key Requirement:</strong> {selectedStep.keyRequirement}
            </p>
          </div>
        </div>
      )}

      {/* TAB 2: SUBMISSION READINESS CHECKER */}
      {activeTab === "submission" && (
        <div className="space-y-5">
          {/* Submission Method Toggle */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-slate-800">Submission Method</h3>
                <p className="text-xs text-slate-600">
                  Choose how you plan to submit to verify the exact file requirements.
                </p>
              </div>
              <div className="inline-flex rounded-lg bg-white p-1 border border-slate-300">
                <button
                  type="button"
                  onClick={() => setMethod("workspace")}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition ${
                    method === "workspace"
                      ? "bg-indigo-600 text-white"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Project Workspace
                </button>
                <button
                  type="button"
                  onClick={() => setMethod("zip-github")}
                  className={`px-3 py-1 text-xs font-semibold rounded-md transition ${
                    method === "zip-github"
                      ? "bg-indigo-600 text-white"
                      : "text-slate-600 hover:text-slate-900"
                  }`}
                >
                  Zip / Public GitHub
                </button>
              </div>
            </div>

            {/* Test Accuracy Slider */}
            <label className="block space-y-1 pt-2 border-t border-slate-200">
              <span className="text-xs font-semibold text-slate-700 flex justify-between">
                <span>Your Final Test Accuracy (must be &gt; 75%)</span>
                <span
                  className={`font-mono font-bold ${
                    accuracyPasses ? "text-emerald-600" : "text-rose-600"
                  }`}
                >
                  {testAccuracy}% {accuracyPasses ? "✓ PASS" : "✗ BELOW 75%"}
                </span>
              </span>
              <input
                type="range"
                min={60}
                max={95}
                step={1}
                value={testAccuracy}
                onChange={(e) => setTestAccuracy(Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </label>

            {/* Deliverables Toggles */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 border-t border-slate-200">
              <button
                type="button"
                onClick={() => setHasNotebook((v) => !v)}
                className={`p-3 rounded-lg border text-left text-xs font-semibold transition ${
                  hasNotebook
                    ? "bg-emerald-50 border-emerald-300 text-emerald-800"
                    : "bg-white border-slate-300 text-slate-600"
                }`}
              >
                {hasNotebook ? "✓" : "○"} Jupyter Notebook (.ipynb)
              </button>

              <button
                type="button"
                onClick={() => setHasCheckpoint((v) => !v)}
                className={`p-3 rounded-lg border text-left text-xs font-semibold transition ${
                  hasCheckpoint
                    ? "bg-emerald-50 border-emerald-300 text-emerald-800"
                    : "bg-white border-slate-300 text-slate-600"
                }`}
              >
                {hasCheckpoint ? "✓" : "○"} Model Checkpoint (&gt;75% acc)
              </button>

              <button
                type="button"
                onClick={() => setRemovedAclImdb((v) => !v)}
                className={`p-3 rounded-lg border text-left text-xs font-semibold transition ${
                  removedAclImdb
                    ? "bg-emerald-50 border-emerald-300 text-emerald-800"
                    : "bg-amber-50 border-amber-300 text-amber-800"
                }`}
              >
                {removedAclImdb ? "✓" : "!"} Removed aclImdb folder
              </button>
            </div>
          </div>

          {/* Dark Console: Cleanup Command & Final Status */}
          <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                Leave the IMDB Dataset Out (~100,000 Unpacked Files)
              </span>
              <span
                className={`text-xs font-mono font-bold px-2.5 py-0.5 rounded border ${
                  readyToSubmit
                    ? "bg-emerald-950 text-emerald-300 border-emerald-700"
                    : "bg-rose-950 text-rose-300 border-rose-700"
                }`}
              >
                {readyToSubmit ? "READY TO SUBMIT ✓" : "ACTION REQUIRED"}
              </span>
            </div>

            {method === "workspace" ? (
              <div className="space-y-2">
                <p className="text-xs text-slate-300">
                  Run this cell after your final run to delete the unpacked{" "}
                  <code className="font-mono text-amber-300">aclImdb</code> folder before clicking
                  Submit in the workspace:
                </p>
                <pre className="bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs font-mono text-emerald-300 overflow-x-auto">
                  <code>{`import shutil
shutil.rmtree("aclImdb", ignore_errors=True)`}</code>
                </pre>
              </div>
            ) : (
              <div className="bg-slate-950 border border-slate-800 rounded-lg p-3 text-xs font-mono text-slate-200">
                Include ONLY:
                <br />
                1. Your Jupyter notebook (all code &amp; outputs)
                <br />
                2. Your saved model checkpoint (&gt; 75% test accuracy)
                <br />
                <span className="text-rose-400">Exclude: aclImdb/ directory</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default SentimentScopeInstructions;