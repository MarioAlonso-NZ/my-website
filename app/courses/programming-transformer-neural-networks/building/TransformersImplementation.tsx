import React, { useState, useMemo } from "react";

type Mode = "forward" | "generate";

interface ForwardStep {
  id: string;
  label: string;
  shape: string;
  code: string;
  note: string;
  accent: "sky" | "indigo" | "amber" | "emerald";
}

const CHAR_VOCAB =
  "\n !$&',-.3:;?ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";

function mockEncode(text: string): number[] {
  return Array.from(text).map((ch) => {
    const idx = CHAR_VOCAB.indexOf(ch);
    return idx >= 0 ? idx : 1;
  });
}

function mockDecode(ids: number[]): string {
  return ids.map((id) => CHAR_VOCAB[id % CHAR_VOCAB.length] ?? "?").join("");
}

export function TransformersImplementation() {
  const [mode, setMode] = useState<Mode>("forward");

  // Shared DemoGPT config
  const [vocabSize, setVocabSize] = useState<number>(65);
  const [embeddingDim, setEmbeddingDim] = useState<number>(768);
  const [contextSize, setContextSize] = useState<number>(256);
  const [layersNum, setLayersNum] = useState<number>(6);

  // Forward pass state
  const [testPhrase, setTestPhrase] = useState<string>("Hi");
  const [activeStepId, setActiveStepId] = useState<string>("unembed");

  // Autoregressive generation state
  const [promptText, setPromptText] = useState<string>("First Citizen:\n");
  const [maxTokens, setMaxTokens] = useState<number>(24);
  const [generatedIds, setGeneratedIds] = useState<number[]>([]);
  const [stepCount, setStepCount] = useState<number>(0);
  const [isUntrained, setIsUntrained] = useState<boolean>(true);

  const encodedTest = useMemo(() => mockEncode(testPhrase || " "), [testPhrase]);
  const tokensNum = encodedTest.length;

  const promptIds = useMemo(() => mockEncode(promptText), [promptText]);
  const fullIds = useMemo(() => [...promptIds, ...generatedIds], [promptIds, generatedIds]);
  const hitContextLimit = fullIds.length >= contextSize;
  const hitMaxTokens = generatedIds.length >= maxTokens;

  // Parameter count breakdown for DemoGPT
  const paramCounts = useMemo(() => {
    const tokenEmb = vocabSize * embeddingDim;
    const posEmb = contextSize * embeddingDim;
    // Approximate per-block params: MHA (4 * d^2) + FFN (8 * d^2 + 5d) + 2*LN (4d)
    const perBlock = 12 * embeddingDim * embeddingDim + 9 * embeddingDim;
    const allBlocks = perBlock * layersNum;
    const finalLN = 2 * embeddingDim;
    const unembedding = embeddingDim * vocabSize; // bias=False
    const total = tokenEmb + posEmb + allBlocks + finalLN + unembedding;

    return { tokenEmb, posEmb, allBlocks, finalLN, unembedding, total };
  }, [vocabSize, embeddingDim, contextSize, layersNum]);

  const forwardSteps: ForwardStep[] = useMemo(
    () => [
      {
        id: "input",
        label: "1. Token IDs (Batched)",
        shape: `[1, ${tokensNum}]`,
        code: `token_ids = tokenizer.encode("${testPhrase}").unsqueeze(dim=0).to(device)`,
        note: `unsqueeze(dim=0) adds the batch dimension (batch_size=1) for ${tokensNum} token(s).`,
        accent: "sky",
      },
      {
        id: "tok-emb",
        label: "2. Token Embedding",
        shape: `[1, ${tokensNum}, ${embeddingDim}]`,
        code: `x = self.token_embedding_layer(token_ids)  # nn.Embedding(${vocabSize}, ${embeddingDim})`,
        note: "Maps each integer token ID to its learnable embedding vector.",
        accent: "indigo",
      },
      {
        id: "pos-emb",
        label: "3. + Positional Embedding",
        shape: `[1, ${tokensNum}, ${embeddingDim}]`,
        code: `sequence = torch.arange(${tokensNum}, device=token_ids.device)\nx = x + self.positional_embedding_layer(sequence)`,
        note: `Looks up positions 0..${Math.max(0, tokensNum - 1)} from nn.Embedding(${contextSize}, ${embeddingDim}) and adds them to x.`,
        accent: "indigo",
      },
      {
        id: "blocks",
        label: `4. ${layersNum}× Transformer Blocks`,
        shape: `[1, ${tokensNum}, ${embeddingDim}]`,
        code: `x = self.layers(x)  # nn.Sequential(*[Block(config) for _ in range(${layersNum})])`,
        note: "Passes representations sequentially through all stacked attention + feedforward blocks.",
        accent: "amber",
      },
      {
        id: "ln",
        label: "5. Final LayerNorm",
        shape: `[1, ${tokensNum}, ${embeddingDim}]`,
        code: `x = self.layer_norm(x)  # nn.LayerNorm(${embeddingDim})`,
        note: "Normalizes the final block output before projecting to vocabulary scores.",
        accent: "sky",
      },
      {
        id: "unembed",
        label: "6. Unembedding (Linear)",
        shape: `[1, ${tokensNum}, ${vocabSize}]`,
        code: `x = self.unembedding(x)  # nn.Linear(${embeddingDim}, ${vocabSize}, bias=False)`,
        note: `Produces ${vocabSize} raw logit scores per token position. Expected shape: torch.Size([1, ${tokensNum}, ${vocabSize}]).`,
        accent: "emerald",
      },
    ],
    [tokensNum, testPhrase, embeddingDim, vocabSize, contextSize, layersNum]
  );

  const activeStep = forwardSteps.find((s) => s.id === activeStepId) || forwardSteps[0];

  // Deterministic pseudo-sampling for one autoregressive step
  const sampleNextToken = (currentIds: number[], seedOffset: number): number => {
    if (isUntrained) {
      // Untrained model: near-uniform random logits -> gibberish characters
      const hash = Math.abs(
        Math.sin((currentIds.length + 1) * 19.31 + seedOffset * 41.73) * 10000
      );
      return Math.floor(hash) % Math.min(vocabSize, CHAR_VOCAB.length);
    }
    // Trained preview: plausible Shakespearean continuation
    const sampleContinuation = "Before we proceed any further, hear me speak.";
    const char = sampleContinuation[generatedIds.length % sampleContinuation.length];
    const idx = CHAR_VOCAB.indexOf(char);
    return idx >= 0 ? idx : 1;
  };

  const handleStepGenerate = () => {
    if (hitContextLimit || hitMaxTokens) return;
    const nextId = sampleNextToken(fullIds, stepCount + 1);
    setGeneratedIds((prev) => [...prev, nextId]);
    setStepCount((c) => c + 1);
  };

  const handleRunAll = () => {
    const remaining = Math.min(maxTokens - generatedIds.length, contextSize - fullIds.length);
    if (remaining <= 0) return;

    const added: number[] = [];
    const sampleContinuation = "Before we proceed any further, hear me speak.";

    for (let i = 0; i < remaining; i++) {
      if (isUntrained) {
        const hash = Math.abs(
          Math.sin((fullIds.length + i + 1) * 19.31 + (stepCount + i + 1) * 41.73) * 10000
        );
        added.push(Math.floor(hash) % Math.min(vocabSize, CHAR_VOCAB.length));
      } else {
        const char =
          sampleContinuation[(generatedIds.length + i) % sampleContinuation.length];
        const idx = CHAR_VOCAB.indexOf(char);
        added.push(idx >= 0 ? idx : 1);
      }
    }
    setGeneratedIds((prev) => [...prev, ...added]);
    setStepCount((c) => c + remaining);
  };

  const handleResetGen = () => {
    setGeneratedIds([]);
    setStepCount(0);
  };

  const accentBadge: Record<ForwardStep["accent"], string> = {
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
            Course 5 · Lesson 2 · Transformers Implementation
          </p>
          <h2 className="text-2xl font-bold text-slate-900 mt-1">
            DemoGPT Model &amp; Autoregressive Generator
          </h2>
          <p className="text-sm text-slate-600 mt-1">
            Inspect the full <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded font-mono">DemoGPT</code>{" "}
            forward pass and step through <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded font-mono">generate()</code>{" "}
            token by token.
          </p>
        </div>

        {/* Mode Switcher */}
        <div className="inline-flex rounded-lg bg-slate-100 p-1 border border-slate-200 self-start">
          <button
            type="button"
            onClick={() => setMode("forward")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition ${
              mode === "forward"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            DemoGPT Forward
          </button>
          <button
            type="button"
            onClick={() => setMode("generate")}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition ${
              mode === "generate"
                ? "bg-indigo-600 text-white shadow-sm"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            generate() Loop
          </button>
        </div>
      </div>

      {/* Shared Model Config */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 grid grid-cols-2 sm:grid-cols-4 gap-3">
        <label className="space-y-1">
          <span className="text-xs font-semibold text-slate-600 block">vocabulary_size</span>
          <select
            value={vocabSize}
            onChange={(e) => setVocabSize(Number(e.target.value))}
            className="w-full text-xs font-mono bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {[65, 128, 1000, 50257].map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-1">
          <span className="text-xs font-semibold text-slate-600 block">embedding_dim</span>
          <select
            value={embeddingDim}
            onChange={(e) => setEmbeddingDim(Number(e.target.value))}
            className="w-full text-xs font-mono bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {[128, 256, 512, 768].map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-1">
          <span className="text-xs font-semibold text-slate-600 block">context_size</span>
          <select
            value={contextSize}
            onChange={(e) => setContextSize(Number(e.target.value))}
            className="w-full text-xs font-mono bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {[32, 64, 128, 256, 512].map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-1">
          <span className="text-xs font-semibold text-slate-600 block">layers_num</span>
          <select
            value={layersNum}
            onChange={(e) => setLayersNum(Number(e.target.value))}
            className="w-full text-xs font-mono bg-white border border-slate-300 rounded-lg px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            {[2, 4, 6, 12].map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* MODE 1: DEMOGPT FORWARD PASS */}
      {mode === "forward" && (
        <div className="space-y-5">
          {/* Test Phrase Input */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <label className="flex-1 space-y-1">
              <span className="text-xs font-semibold text-slate-600 block">
                Test Input Phrase (character-level tokenized)
              </span>
              <input
                type="text"
                value={testPhrase}
                onChange={(e) => setTestPhrase(e.target.value)}
                maxLength={40}
                className="w-full text-xs font-mono bg-white border border-slate-300 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </label>
            <div className="text-xs font-mono bg-emerald-50 text-emerald-700 border border-emerald-200 px-3 py-2 rounded-lg self-end">
              output.shape → torch.Size([1, {tokensNum}, {vocabSize}])
            </div>
          </div>

          {/* Step Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {forwardSteps.map((step) => {
              const isSelected = step.id === activeStep.id;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveStepId(step.id)}
                  className={`text-left p-3 rounded-xl border transition ${
                    isSelected
                      ? "bg-indigo-50/70 border-indigo-400 ring-2 ring-indigo-200"
                      : "bg-white border-slate-200 hover:bg-slate-50"
                  }`}
                >
                  <div className="text-xs font-bold text-slate-800 mb-1.5">{step.label}</div>
                  <span
                    className={`inline-block text-[11px] font-mono px-2 py-0.5 rounded border ${accentBadge[step.accent]}`}
                  >
                    {step.shape}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Dark Console Inspector */}
          <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                DemoGPT.forward · {activeStep.label}
              </span>
              <span className="text-xs font-mono text-emerald-400">{activeStep.shape}</span>
            </div>
            <pre className="text-xs font-mono text-slate-100 overflow-x-auto leading-relaxed">
              <code>{activeStep.code}</code>
            </pre>
            <p className="text-xs text-slate-300">{activeStep.note}</p>
          </div>

          {/* Total Parameter Summary */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-1.5 text-xs">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              Estimated DemoGPT Parameter Count
            </h4>
            <div className="flex justify-between">
              <span className="text-slate-600">Token + Positional Embeddings:</span>
              <span className="font-mono font-semibold">
                {(paramCounts.tokenEmb + paramCounts.posEmb).toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">{layersNum}× Transformer Blocks:</span>
              <span className="font-mono font-semibold">
                {paramCounts.allBlocks.toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">Final LayerNorm + Unembedding:</span>
              <span className="font-mono font-semibold">
                {(paramCounts.finalLN + paramCounts.unembedding).toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between border-t border-slate-200 pt-1.5">
              <span className="font-bold text-slate-800">Total Model Parameters:</span>
              <span className="font-mono font-bold text-emerald-700">
                {paramCounts.total.toLocaleString()} ({(paramCounts.total / 1e6).toFixed(2)}M)
              </span>
            </div>
          </div>
        </div>
      )}

      {/* MODE 2: AUTOREGRESSIVE GENERATION LOOP */}
      {mode === "generate" && (
        <div className="space-y-5">
          {/* Controls */}
          <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <label className="space-y-1 sm:col-span-2">
                <span className="text-xs font-semibold text-slate-600 block">
                  Prompt (generate_with_prompt)
                </span>
                <input
                  type="text"
                  value={promptText}
                  onChange={(e) => {
                    setPromptText(e.target.value);
                    setGeneratedIds([]);
                    setStepCount(0);
                  }}
                  className="w-full text-xs font-mono bg-white border border-slate-300 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </label>

              <label className="space-y-1">
                <span className="text-xs font-semibold text-slate-600 flex justify-between">
                  <span>max_tokens</span>
                  <span className="font-mono text-indigo-600">{maxTokens}</span>
                </span>
                <input
                  type="range"
                  min={5}
                  max={60}
                  value={maxTokens}
                  onChange={(e) => setMaxTokens(Number(e.target.value))}
                  className="w-full accent-indigo-600 mt-1.5"
                />
              </label>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-200">
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleStepGenerate}
                  disabled={hitContextLimit || hitMaxTokens}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-40 transition"
                >
                  + Generate 1 Token
                </button>
                <button
                  type="button"
                  onClick={handleRunAll}
                  disabled={hitContextLimit || hitMaxTokens}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 disabled:opacity-40 transition"
                >
                  Run Loop ({Math.max(0, maxTokens - generatedIds.length)} left)
                </button>
                <button
                  type="button"
                  onClick={handleResetGen}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-white border border-slate-300 text-slate-700 hover:bg-slate-100 transition"
                >
                  Reset
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  setIsUntrained((prev) => !prev);
                  handleResetGen();
                }}
                className={`px-3 py-1.5 text-xs font-semibold rounded-lg border transition ${
                  isUntrained
                    ? "bg-amber-50 border-amber-300 text-amber-800"
                    : "bg-emerald-50 border-emerald-300 text-emerald-800"
                }`}
              >
                Weights: {isUntrained ? "Untrained (Random Gibberish)" : "Trained (Preview)"}
              </button>
            </div>
          </div>

          {/* Dark Console Output */}
          <div className="bg-slate-900 text-slate-100 rounded-xl p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
                Autoregressive Output (torch.cat along dim=-1)
              </span>
              <span className="text-xs font-mono text-slate-300">
                output_ids.shape: <span className="text-emerald-400">[1, {fullIds.length}]</span> /{" "}
                context_size ({contextSize})
              </span>
            </div>

            <div className="bg-slate-950 border border-slate-800 rounded-lg p-3 font-mono text-sm whitespace-pre-wrap break-all min-h-[72px]">
              <span className="text-sky-300">{promptText}</span>
              <span className={isUntrained ? "text-amber-300" : "text-emerald-400"}>
                {mockDecode(generatedIds)}
              </span>
              <span className="inline-block w-2 h-4 bg-indigo-400 ml-0.5 align-middle animate-pulse" />
            </div>

            {hitContextLimit && (
              <div className="text-xs text-rose-300 bg-rose-950/60 border border-rose-800 rounded-lg px-3 py-2 font-mono">
                Stopped early: output_ids.shape[1] ({fullIds.length}) &gt;= config[&quot;context_size&quot;] ({contextSize})
              </div>
            )}

            <div className="text-xs text-slate-400 leading-relaxed">
              Each iteration runs <code className="text-slate-200">model(output_ids)</code> inside{" "}
              <code className="text-slate-200">torch.no_grad()</code>, slices the last position{" "}
              <code className="text-slate-200">logits[:, -1, :]</code>, applies{" "}
              <code className="text-slate-200">F.softmax</code>, samples with{" "}
              <code className="text-slate-200">torch.multinomial</code>, and appends the new token.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default TransformersImplementation;