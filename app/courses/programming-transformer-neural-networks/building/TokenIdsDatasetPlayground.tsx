import React, { useMemo, useState } from "react";

const SAMPLE_TEXT = `First Citizen:
Before we proceed any further, hear me speak.

All:
Speak, speak.

First Citizen:
You are all resolved rather to die than to famish?`;

function formatChar(ch: string): string {
  if (ch === "\n") return "↵";
  if (ch === " ") return "␣";
  return ch;
}

export const TokenIdsDatasetPlayground: React.FC = () => {
  const [blockSize, setBlockSize] = useState<number>(16);
  const [pos, setPos] = useState<number>(0);
  const [batchSize, setBatchSize] = useState<number>(2);
  const [sampleSeed, setSampleSeed] = useState<number>(1);

  // Build CharTokenizer from SAMPLE_TEXT
  const { tokenIds, charForId } = useMemo(() => {
    const vocab = Array.from(new Set(SAMPLE_TEXT)).sort(
      (a, b) => a.codePointAt(0)! - b.codePointAt(0)!
    );
    const toId = new Map<string, number>();
    const toChar = new Map<number, string>();
    vocab.forEach((ch, idx) => {
      toId.set(ch, idx);
      toChar.set(idx, ch);
    });
    const ids = Array.from(SAMPLE_TEXT).map((ch) => toId.get(ch) as number);
    return { tokenIds: ids, charForId: toChar };
  }, []);

  const datasetLen = Math.max(0, tokenIds.length - blockSize);
  const safePos = Math.min(pos, Math.max(0, datasetLen - 1));

  const xSlice = useMemo(
    () => tokenIds.slice(safePos, safePos + blockSize),
    [tokenIds, safePos, blockSize]
  );
  const ySlice = useMemo(
    () => tokenIds.slice(safePos + 1, safePos + 1 + blockSize),
    [tokenIds, safePos, blockSize]
  );

  const decodeIds = (ids: number[]) =>
    ids.map((id) => charForId.get(id) ?? "").join("");

  // Simulate RandomSampler(dataset, replacement=True) + DataLoader
  const randomBatch = useMemo(() => {
    if (datasetLen === 0) return [];
    let s = sampleSeed * 7919 + 104729;
    const positions: number[] = [];
    for (let i = 0; i < batchSize; i++) {
      s = (s * 16807) % 2147483647;
      positions.push(s % datasetLen);
    }
    return positions.map((p) => ({
      pos: p,
      xIds: tokenIds.slice(p, p + blockSize),
      yIds: tokenIds.slice(p + 1, p + 1 + blockSize),
    }));
  }, [sampleSeed, batchSize, datasetLen, tokenIds, blockSize]);

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800 space-y-6">
      {/* Header */}
      <div className="space-y-1">
        <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-600">
          Course 5 · Lesson 2 · Exercise: Implementing a Data Loader
        </p>
        <h2 className="text-2xl font-bold text-slate-900">
          TokenIdsDataset &amp; Next-Token Shift Playground
        </h2>
        <p className="text-sm text-slate-600">
          Inspect how <code className="px-1.5 py-0.5 bg-slate-100 rounded text-indigo-700 font-mono text-xs">TokenIdsDataset</code> slices input{" "}
          <code className="px-1.5 py-0.5 bg-slate-100 rounded text-sky-700 font-mono text-xs">x</code> and target{" "}
          <code className="px-1.5 py-0.5 bg-slate-100 rounded text-emerald-700 font-mono text-xs">y</code> (shifted by +1), and sample random mini-batches with{" "}
          <code className="px-1.5 py-0.5 bg-slate-100 rounded text-indigo-700 font-mono text-xs">RandomSampler</code>.
        </p>
      </div>

      {/* Controls */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-white border border-slate-200 rounded-lg p-3 space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700 font-mono">block_size</span>
              <span className="font-mono font-bold text-indigo-700">{blockSize}</span>
            </div>
            <input
              type="range"
              min={4}
              max={32}
              value={blockSize}
              onChange={(e) => setBlockSize(Number(e.target.value))}
              className="w-full accent-indigo-600"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-mono">
              <span>4 tokens</span>
              <span>32 tokens</span>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-lg p-3 space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700 font-mono">pos (dataset[pos])</span>
              <span className="font-mono font-bold text-sky-700">
                {safePos} / {Math.max(0, datasetLen - 1)}
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={Math.max(0, datasetLen - 1)}
              value={safePos}
              onChange={(e) => setPos(Number(e.target.value))}
              className="w-full accent-sky-600"
            />
            <div className="flex justify-between text-[10px] text-slate-400 font-mono">
              <span>0</span>
              <span>len(dataset) - 1 = {Math.max(0, datasetLen - 1)}</span>
            </div>
          </div>
        </div>

        {/* Formula Bar */}
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="bg-white border border-slate-200 rounded-lg p-2.5">
            <div className="text-[10px] uppercase tracking-wider text-slate-500 font-semibold">
              len(data)
            </div>
            <div className="text-base font-bold font-mono text-slate-900">
              {tokenIds.length}
            </div>
          </div>
          <div className="bg-white border border-slate-200 rounded-lg p-2.5">
            <div className="text-[10px] uppercase tracking-wider text-indigo-600 font-semibold">
              len(dataset)
            </div>
            <div className="text-base font-bold font-mono text-indigo-700">
              {tokenIds.length} - {blockSize} = {datasetLen}
            </div>
          </div>
          <div className="bg-white border border-slate-200 rounded-lg p-2.5">
            <div className="text-[10px] uppercase tracking-wider text-emerald-600 font-semibold">
              Target Shift
            </div>
            <div className="text-base font-bold font-mono text-emerald-700">
              pos + 1
            </div>
          </div>
        </div>
      </div>

      {/* Sliding Window Alignment (x vs y) */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-bold text-slate-800">
            1. <code className="font-mono text-indigo-600">__getitem__({safePos})</code> Alignment
          </h3>
          <span className="text-xs font-mono text-slate-500">
            x = data[{safePos}:{safePos + blockSize}] · y = data[{safePos + 1}:{safePos + 1 + blockSize}]
          </span>
        </div>

        <div className="overflow-x-auto pb-1">
          <div className="inline-flex flex-col gap-2 min-w-full">
            {/* Input x row */}
            <div className="flex items-center gap-1">
              <span className="w-10 shrink-0 text-xs font-mono font-bold text-sky-700">
                x:
              </span>
              {xSlice.map((id, i) => (
                <div
                  key={`x-${i}`}
                  className="w-9 shrink-0 flex flex-col items-center py-1 rounded-md bg-sky-50 border border-sky-200 font-mono text-xs"
                >
                  <span className="font-bold text-sky-900">
                    {formatChar(charForId.get(id) ?? "")}
                  </span>
                  <span className="text-[10px] text-sky-600">{id}</span>
                </div>
              ))}
            </div>

            {/* Arrow row */}
            <div className="flex items-center gap-1">
              <span className="w-10 shrink-0 text-[10px] font-mono text-slate-400">
                predict
              </span>
              {xSlice.map((_, i) => (
                <div
                  key={`arrow-${i}`}
                  className="w-9 shrink-0 text-center text-[11px] text-slate-400 font-mono"
                >
                  ↓
                </div>
              ))}
            </div>

            {/* Target y row */}
            <div className="flex items-center gap-1">
              <span className="w-10 shrink-0 text-xs font-mono font-bold text-emerald-700">
                y:
              </span>
              {ySlice.map((id, i) => (
                <div
                  key={`y-${i}`}
                  className="w-9 shrink-0 flex flex-col items-center py-1 rounded-md bg-emerald-50 border border-emerald-200 font-mono text-xs"
                >
                  <span className="font-bold text-emerald-900">
                    {formatChar(charForId.get(id) ?? "")}
                  </span>
                  <span className="text-[10px] text-emerald-600">{id}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* RandomSampler + DataLoader Simulator */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-slate-800">
              2. <code className="font-mono text-indigo-600">next(iter(dataloader))</code> Simulator
            </h3>
            <p className="text-xs text-slate-500">
              Uses <code className="font-mono">RandomSampler(dataset, replacement=True)</code> with{" "}
              <code className="font-mono">batch_size={batchSize}</code>.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <select
              value={batchSize}
              onChange={(e) => setBatchSize(Number(e.target.value))}
              className="px-2 py-1.5 text-xs font-mono bg-white border border-slate-300 rounded-lg"
            >
              <option value={2}>batch_size=2</option>
              <option value={3}>batch_size=3</option>
              <option value={4}>batch_size=4</option>
            </select>
            <button
              type="button"
              onClick={() => setSampleSeed((s) => s + 1)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-indigo-600 text-white hover:bg-indigo-700 transition"
            >
              Sample Next Batch →
            </button>
          </div>
        </div>

        <div className="space-y-2">
          {randomBatch.map((item, idx) => (
            <div
              key={`${item.pos}-${idx}`}
              className="bg-white border border-slate-200 rounded-lg p-3 space-y-1.5 font-mono text-xs"
            >
              <div className="flex items-center justify-between text-[11px] text-slate-500">
                <span className="font-bold text-indigo-700">Batch item [{idx}]</span>
                <span>sampled pos = {item.pos}</span>
              </div>
              <div className="text-sky-900 bg-sky-50 px-2 py-1 rounded border border-sky-100 truncate">
                <span className="font-bold text-sky-700">x[{idx}]: </span>
                {JSON.stringify(decodeIds(item.xIds))}
              </div>
              <div className="text-emerald-900 bg-emerald-50 px-2 py-1 rounded border border-emerald-100 truncate">
                <span className="font-bold text-emerald-700">y[{idx}]: </span>
                {JSON.stringify(decodeIds(item.yIds))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dark Console Preview */}
      <div className="bg-slate-900 text-slate-100 rounded-xl p-4 font-mono text-xs space-y-1.5 overflow-x-auto">
        <div className="flex items-center justify-between border-b border-slate-700 pb-2 mb-1">
          <span className="text-slate-400 uppercase tracking-wider text-[10px] font-bold">
            PyTorch Tensor Shapes
          </span>
          <span className="text-emerald-400 text-[11px]">
            x.shape == y.shape == torch.Size([{batchSize}, {blockSize}])
          </span>
        </div>
        <div>
          <span className="text-slate-500">&gt;&gt;&gt; </span>
          <span className="text-sky-300">x, y</span> = next(iter(dataloader))
        </div>
        <div className="text-amber-300">
          # x[0] decoded: {JSON.stringify(decodeIds(randomBatch[0]?.xIds ?? []))}
        </div>
        <div className="text-emerald-300">
          # y[0] decoded: {JSON.stringify(decodeIds(randomBatch[0]?.yIds ?? []))}
        </div>
      </div>
    </div>
  );
};

export default TokenIdsDatasetPlayground;