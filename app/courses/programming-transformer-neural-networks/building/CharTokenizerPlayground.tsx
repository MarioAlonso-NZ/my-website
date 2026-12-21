import React, { useMemo, useState } from "react";

interface CorpusPreset {
  id: string;
  label: string;
  description: string;
  text: string;
}

const CORPUS_PRESETS: CorpusPreset[] = [
  {
    id: "shakespeare",
    label: "Tiny Shakespeare Excerpt",
    description: "Classic character-level LM corpus (First Citizen speech)",
    text: `First Citizen:\nBefore we proceed any further, hear me speak.\n\nAll:\nSpeak, speak.\n\nFirst Citizen:\nYou are all resolved rather to die than to famish?\n\nAll:\nResolved. resolved.\n\nHello world!`,
  },
  {
    id: "minimal",
    label: "Hello World Mini",
    description: "Small vocabulary to inspect every token ID easily",
    text: "Hello world! PyTorch Transformers.",
  },
  {
    id: "python",
    label: "PyTorch Snippet",
    description: "Code characters, brackets, and newlines",
    text: `device = torch.device("cuda" if torch.cuda.is_available() else "cpu")\nprint(f"Using device: {device}")`,
  },
];

function formatVisibleChar(ch: string): string {
  if (ch === "\n") return "\\n";
  if (ch === "\t") return "\\t";
  if (ch === " ") return "␣";
  return ch;
}

function formatPythonChar(ch: string): string {
  if (ch === "\n") return "'\\n'";
  if (ch === "\t") return "'\\t'";
  if (ch === "'") return "\"'\"";
  return `'${ch}'`;
}

export const CharTokenizerPlayground: React.FC = () => {
  const [selectedPreset, setSelectedPreset] = useState<string>("shakespeare");
  const [corpus, setCorpus] = useState<string>(CORPUS_PRESETS[0].text);
  const [encodeInput, setEncodeInput] = useState<string>("Hello world");
  const [decodeInput, setDecodeInput] = useState<string>("");
  const [activeTab, setActiveTab] = useState<"encode" | "decode">("encode");
  const [hoveredChar, setHoveredChar] = useState<string | null>(null);

  // Mirrors CharTokenizer.train_from_text(text)
  const { vocabulary, tokenIdForChar, charForTokenId } = useMemo(() => {
    const uniqueSorted = Array.from(new Set(corpus)).sort((a, b) =>
      a.codePointAt(0)! - b.codePointAt(0)!
    );
    const toId = new Map<string, number>();
    const toChar = new Map<number, string>();
    uniqueSorted.forEach((char, idx) => {
      toId.set(char, idx);
      toChar.set(idx, char);
    });
    return {
      vocabulary: uniqueSorted,
      tokenIdForChar: toId,
      charForTokenId: toChar,
    };
  }, [corpus]);

  // Mirrors tokenizer.encode(text)
  const encodeResult = useMemo(() => {
    const chars = Array.from(encodeInput);
    const items = chars.map((char, index) => {
      const id = tokenIdForChar.get(char);
      return {
        index,
        char,
        id: id !== undefined ? id : null,
        isOov: id === undefined,
      };
    });
    const oovChars = Array.from(
      new Set(items.filter((i) => i.isOov).map((i) => i.char))
    );
    const validIds = items
      .filter((i) => i.id !== null)
      .map((i) => i.id as number);
    return { items, oovChars, validIds, hasError: oovChars.length > 0 };
  }, [encodeInput, tokenIdForChar]);

  // Mirrors tokenizer.decode(token_ids)
  const decodeResult = useMemo(() => {
    const raw = decodeInput.trim();
    if (!raw) {
      return { items: [], output: "", invalidTokens: [] as string[] };
    }
    const parts = raw.split(/[\s,]+/).filter(Boolean);
    const invalidTokens: string[] = [];
    const items = parts.map((part, index) => {
      const parsed = Number(part);
      const isValidInt =
        Number.isInteger(parsed) && charForTokenId.has(parsed);
      if (!isValidInt) invalidTokens.push(part);
      return {
        index,
        raw: part,
        id: isValidInt ? parsed : null,
        char: isValidInt ? (charForTokenId.get(parsed) as string) : null,
        isError: !isValidInt,
      };
    });
    const output = items.map((i) => (i.char !== null ? i.char : "")).join("");
    return { items, output, invalidTokens };
  }, [decodeInput, charForTokenId]);

  const usedCharsInEncode = useMemo(() => {
    return new Set(encodeResult.items.map((i) => i.char));
  }, [encodeResult.items]);

  const handlePresetChange = (preset: CorpusPreset) => {
    setSelectedPreset(preset.id);
    setCorpus(preset.text);
  };

  const handleSyncToDecode = () => {
    setDecodeInput(encodeResult.validIds.join(", "));
    setActiveTab("decode");
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
          Course 5 · Lesson 2 · Implementing a Tokenizer
        </p>
        <h2 className="text-2xl font-bold text-slate-900">
          Character-Based Tokenizer Playground
        </h2>
        <p className="text-sm text-slate-600">
          Train a <code className="px-1.5 py-0.5 bg-slate-100 rounded text-indigo-700 font-mono text-xs">CharTokenizer</code> from raw text, inspect its sorted vocabulary maps, and test PyTorch{" "}
          <code className="px-1.5 py-0.5 bg-slate-100 rounded text-indigo-700 font-mono text-xs">encode()</code> /{" "}
          <code className="px-1.5 py-0.5 bg-slate-100 rounded text-indigo-700 font-mono text-xs">decode()</code> tensor round-trips.
        </p>
      </div>

      {/* Step 1: Training Corpus */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-slate-800">
              1. Training Corpus →{" "}
              <span className="font-mono text-indigo-600">
                CharTokenizer.train_from_text(text)
              </span>
            </h3>
            <p className="text-xs text-slate-500">
              Extracts <code className="font-mono">sorted(list(set(text)))</code> to assign deterministic token IDs.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {CORPUS_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => handlePresetChange(preset)}
                className={`px-2.5 py-1 rounded-lg text-xs font-medium transition ${
                  selectedPreset === preset.id
                    ? "bg-indigo-600 text-white shadow-sm"
                    : "bg-white text-slate-700 border border-slate-200 hover:border-indigo-300"
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>

        <textarea
          value={corpus}
          onChange={(e) => {
            setSelectedPreset("custom");
            setCorpus(e.target.value);
          }}
          rows={3}
          className="w-full p-3 text-xs font-mono bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
          placeholder="Paste or type training text here..."
        />

        {/* Quick Stats */}
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="bg-white border border-slate-200 rounded-lg p-2.5">
            <div className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
              Corpus Length
            </div>
            <div className="text-lg font-bold text-slate-900 font-mono">
              {corpus.length.toLocaleString()}
            </div>
          </div>
          <div className="bg-white border border-slate-200 rounded-lg p-2.5">
            <div className="text-[11px] uppercase tracking-wider text-indigo-600 font-semibold">
              vocabulary_size()
            </div>
            <div className="text-lg font-bold text-indigo-700 font-mono">
              {vocabulary.length}
            </div>
          </div>
          <div className="bg-white border border-slate-200 rounded-lg p-2.5">
            <div className="text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
              Tensor Dtype
            </div>
            <div className="text-lg font-bold text-emerald-700 font-mono">
              torch.long
            </div>
          </div>
        </div>
      </div>

      {/* Step 2: Interactive Encode / Decode Tabs */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex rounded-lg bg-slate-200/80 p-1">
            <button
              type="button"
              onClick={() => setActiveTab("encode")}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition ${
                activeTab === "encode"
                  ? "bg-white text-indigo-700 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              encode(text) → Tensor
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("decode")}
              className={`px-3 py-1.5 rounded-md text-xs font-semibold transition ${
                activeTab === "decode"
                  ? "bg-white text-emerald-700 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              decode(token_ids) → Text
            </button>
          </div>

          {activeTab === "encode" && (
            <button
              type="button"
              onClick={handleSyncToDecode}
              disabled={encodeResult.validIds.length === 0}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 text-white hover:bg-emerald-700 disabled:opacity-40 transition"
            >
              Send IDs to decode() →
            </button>
          )}
        </div>

        {activeTab === "encode" ? (
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Input String (try typing a character not in the corpus, like{" "}
                <code className="font-mono text-rose-600">@</code> or{" "}
                <code className="font-mono text-rose-600">Z</code>):
              </label>
              <input
                type="text"
                value={encodeInput}
                onChange={(e) => setEncodeInput(e.target.value)}
                className="w-full px-3 py-2 text-sm font-mono bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                placeholder="Hello world"
              />
            </div>

            {/* Character-to-ID Visual Strip */}
            <div className="flex flex-wrap gap-1.5">
              {encodeResult.items.map((item) => (
                <div
                  key={item.index}
                  onMouseEnter={() => setHoveredChar(item.char)}
                  onMouseLeave={() => setHoveredChar(null)}
                  className={`flex flex-col items-center min-w-[42px] px-2 py-1.5 rounded-lg border font-mono text-xs transition ${
                    item.isOov
                      ? "bg-rose-50 border-rose-300 text-rose-700"
                      : "bg-sky-50 border-sky-200 text-sky-900 hover:border-indigo-400"
                  }`}
                >
                  <span className="font-bold">
                    {formatVisibleChar(item.char)}
                  </span>
                  <span className="text-[10px] text-slate-400">↓</span>
                  <span
                    className={`font-semibold ${
                      item.isOov ? "text-rose-600" : "text-indigo-700"
                    }`}
                  >
                    {item.isOov ? "OOV" : item.id}
                  </span>
                </div>
              ))}
              {encodeResult.items.length === 0 && (
                <span className="text-xs text-slate-400 italic">
                  Type characters above to see token IDs...
                </span>
              )}
            </div>

            {/* OOV Warning */}
            {encodeResult.hasError && (
              <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-800">
                <span className="font-bold">KeyError in Python:</span>{" "}
                Character(s){" "}
                {encodeResult.oovChars.map((c, i) => (
                  <code
                    key={i}
                    className="mx-0.5 px-1.5 py-0.5 bg-rose-100 rounded font-mono font-bold"
                  >
                    {formatPythonChar(c)}
                  </code>
                ))}{" "}
                are not in <code className="font-mono">token_id_for_char</code>.
                Character tokenizers can only encode characters seen during{" "}
                <code className="font-mono">train_from_text()</code>.
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Token IDs (comma or space separated):
              </label>
              <input
                type="text"
                value={decodeInput}
                onChange={(e) => setDecodeInput(e.target.value)}
                className="w-full px-3 py-2 text-sm font-mono bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500"
                placeholder="e.g. 5, 18, 24, 24, 27"
              />
            </div>

            {/* ID-to-Character Visual Strip */}
            <div className="flex flex-wrap gap-1.5">
              {decodeResult.items.map((item) => (
                <div
                  key={item.index}
                  className={`flex flex-col items-center min-w-[42px] px-2 py-1.5 rounded-lg border font-mono text-xs ${
                    item.isError
                      ? "bg-rose-50 border-rose-300 text-rose-700"
                      : "bg-emerald-50 border-emerald-200 text-emerald-900"
                  }`}
                >
                  <span className="text-indigo-700 font-semibold">
                    {item.raw}
                  </span>
                  <span className="text-[10px] text-slate-400">↓</span>
                  <span className="font-bold">
                    {item.char !== null ? formatVisibleChar(item.char) : "ERR"}
                  </span>
                </div>
              ))}
              {decodeResult.items.length === 0 && (
                <span className="text-xs text-slate-400 italic">
                  Enter valid token IDs (0 to {Math.max(0, vocabulary.length - 1)}) or click &quot;Send IDs to decode()&quot; from the encode tab.
                </span>
              )}
            </div>

            {decodeResult.output && (
              <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs">
                <span className="font-semibold text-emerald-800">
                  Decoded String:
                </span>{" "}
                <code className="font-mono text-emerald-950 bg-white px-2 py-0.5 rounded border border-emerald-200">
                  &quot;{decodeResult.output}&quot;
                </code>
              </div>
            )}

            {decodeResult.invalidTokens.length > 0 && (
              <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-800">
                <span className="font-bold">KeyError:</span> Invalid token ID(s):{" "}
                <code className="font-mono">
                  {decodeResult.invalidTokens.join(", ")}
                </code>
                . Valid range is <code className="font-mono">0</code> to{" "}
                <code className="font-mono">{Math.max(0, vocabulary.length - 1)}</code>.
              </div>
            )}
          </div>
        )}
      </div>

      {/* Step 3: Dark Console — Live PyTorch Output */}
      <div className="bg-slate-900 text-slate-100 rounded-xl p-4 font-mono text-xs space-y-2 overflow-x-auto">
        <div className="flex items-center justify-between border-b border-slate-700 pb-2">
          <span className="text-slate-400 uppercase tracking-wider text-[10px] font-bold">
            PyTorch Console Preview
          </span>
          <span className="text-emerald-400 text-[11px]">
            vocab_size = {vocabulary.length}
          </span>
        </div>

        <div className="space-y-1.5 leading-relaxed">
          <div>
            <span className="text-slate-500">&gt;&gt;&gt; </span>
            <span className="text-sky-300">tokenizer</span>
            <span className="text-slate-300">.encode(</span>
            <span className="text-amber-300">
              {JSON.stringify(encodeInput)}
            </span>
            <span className="text-slate-300">)</span>
          </div>
          {encodeResult.hasError ? (
            <div className="text-rose-400">
              KeyError: {formatPythonChar(encodeResult.oovChars[0])}
            </div>
          ) : (
            <div className="text-emerald-300">
              tensor([{encodeResult.validIds.join(", ")}], dtype=torch.int64)
            </div>
          )}

          {!encodeResult.hasError && (
            <>
              <div className="pt-1">
                <span className="text-slate-500">&gt;&gt;&gt; </span>
                <span className="text-sky-300">tokenizer</span>
                <span className="text-slate-300">.decode(</span>
                <span className="text-sky-300">tokenizer</span>
                <span className="text-slate-300">.encode(</span>
                <span className="text-amber-300">
                  {JSON.stringify(encodeInput)}
                </span>
                <span className="text-slate-300">))</span>
              </div>
              <div className="text-emerald-300">
                {JSON.stringify(encodeInput)}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Step 4: Bidirectional Vocabulary Map */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-800">
            Vocabulary Map (
            <code className="font-mono text-indigo-600 text-xs">
              token_id_for_char
            </code>{" "}
            ↔{" "}
            <code className="font-mono text-emerald-600 text-xs">
              char_for_token_id
            </code>
            )
          </h3>
          <span className="text-[11px] text-slate-500">
            Highlighted = used in current input
          </span>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 gap-1.5 max-h-52 overflow-y-auto p-2 bg-slate-50 border border-slate-200 rounded-xl">
          {vocabulary.map((char, idx) => {
            const isUsed = usedCharsInEncode.has(char);
            const isHovered = hoveredChar === char;
            return (
              <button
                key={`${char}-${idx}`}
                type="button"
                onClick={() => setEncodeInput((prev) => prev + char)}
                title={`Click to append ${formatPythonChar(char)} (ID: ${idx})`}
                className={`flex items-center justify-between px-2 py-1 rounded-md border font-mono text-xs transition ${
                  isHovered
                    ? "bg-indigo-600 text-white border-indigo-600 scale-105"
                    : isUsed
                    ? "bg-indigo-50 border-indigo-300 text-indigo-900 font-semibold"
                    : "bg-white border-slate-200 text-slate-700 hover:border-indigo-300"
                }`}
              >
                <span className="truncate">{formatVisibleChar(char)}</span>
                <span
                  className={`text-[10px] ${
                    isHovered ? "text-indigo-100" : "text-slate-400"
                  }`}
                >
                  {idx}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CharTokenizerPlayground;