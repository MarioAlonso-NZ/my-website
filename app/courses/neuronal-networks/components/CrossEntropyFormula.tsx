import React, { useState } from 'react';

interface DoorEvent {
  id: number;
  label: string;
  y: 0 | 1; // 1 = Event happened (e.g., Gift behind door), 0 = Did not happen
  p: number; // Predicted probability that y = 1
}

const INITIAL_DOORS: DoorEvent[] = [
  { id: 1, label: 'Door 1', y: 1, p: 0.8 },
  { id: 2, label: 'Door 2', y: 1, p: 0.7 },
  { id: 3, label: 'Door 3', y: 0, p: 0.1 },
];

const PYTHON_SOLUTION = `import numpy as np

def cross_entropy(Y, P):
    Y = np.float_(Y)
    P = np.float_(P)
    return -np.sum(Y * np.log(P) + (1 - Y) * np.log(1 - P))`;

export const CrossEntropyFormula: React.FC = () => {
  const [doors, setDoors] = useState<DoorEvent[]>(INITIAL_DOORS);
  const [showCode, setShowCode] = useState<boolean>(false);

  const toggleOutcome = (id: number) => {
    setDoors((prev) =>
      prev.map((d) => (d.id === id ? { ...d, y: d.y === 1 ? 0 : 1 } : d))
    );
  };

  const updateProb = (id: number, p: number) => {
    setDoors((prev) => prev.map((d) => (d.id === id ? { ...d, p } : d)));
  };

  const addDoor = () => {
    const nextId = doors.length ? Math.max(...doors.map((d) => d.id)) + 1 : 1;
    setDoors((prev) => [
      ...prev,
      { id: nextId, label: `Door ${nextId}`, y: 1, p: 0.5 },
    ]);
  };

  const removeDoor = (id: number) => {
    if (doors.length <= 1) return;
    setDoors((prev) => prev.filter((d) => d.id !== id));
  };

  // Evaluate each term of: -[y_i * ln(p_i) + (1 - y_i) * ln(1 - p_i)]
  const evaluated = doors.map((d) => {
    const term1 = d.y * Math.log(d.p);
    const term2 = (1 - d.y) * Math.log(1 - d.p);
    const loss = -(term1 + term2);
    const eventProb = d.y === 1 ? d.p : 1 - d.p;
    return { ...d, term1, term2, loss, eventProb };
  });

  const totalCrossEntropy = evaluated.reduce((sum, d) => sum + d.loss, 0);
  const avgCrossEntropy = totalCrossEntropy / doors.length;
  const isLikely = avgCrossEntropy < 0.7;

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Cross-Entropy Formula (Events & Probabilities)
          </h2>
          <p className="text-sm text-slate-500 mt-1">
            Toggle each door&apos;s outcome (<span className="font-mono font-semibold">yᵢ</span>) and probability (<span className="font-mono font-semibold">pᵢ</span>) to see how the binary cross-entropy formula evaluates it.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setShowCode((prev) => !prev)}
            className="px-3 py-1.5 text-xs font-semibold rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 transition-colors cursor-pointer"
          >
            {showCode ? 'Hide Python' : 'Python Solution'}
          </button>
          <button
            onClick={addDoor}
            className="px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold rounded-lg transition-colors cursor-pointer"
          >
            + Add Door
          </button>
        </div>
      </div>

      {/* Formula & Result Banner */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
        <div className="md:col-span-2 p-4 rounded-xl bg-slate-900 text-slate-100 flex flex-col justify-center space-y-1.5">
          <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
            Binary Cross-Entropy Formula (m = {doors.length})
          </div>
          <div className="font-mono text-xs sm:text-sm text-slate-200">
            CE = − Σ [ <span className="text-sky-400">yᵢ ln(pᵢ)</span> +{' '}
            <span className="text-amber-400">(1 − yᵢ) ln(1 − pᵢ)</span> ]
          </div>
          <div className="font-mono text-[11px] text-slate-400">
            Y = [{doors.map((d) => d.y).join(', ')}] &nbsp;|&nbsp; P = [
            {doors.map((d) => d.p.toFixed(2)).join(', ')}]
          </div>
        </div>

        <div
          className={`p-4 rounded-xl border flex flex-col justify-center ${
            isLikely
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-rose-50 border-rose-200 text-rose-900'
          }`}
        >
          <div className="text-[10px] uppercase font-bold tracking-wider opacity-75">
            Total Cross-Entropy
          </div>
          <div className="font-mono text-2xl font-extrabold mt-0.5">
            {totalCrossEntropy.toFixed(4)}
          </div>
          <div className="text-xs font-semibold mt-0.5">
            {isLikely
              ? 'Likely → Small Cross-Entropy'
              : 'Unlikely → Large Cross-Entropy'}
          </div>
        </div>
      </div>

      {/* Interactive Doors Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        {evaluated.map((door) => (
          <div
            key={door.id}
            className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-slate-800">
                {door.label}
              </span>
              <button
                onClick={() => removeDoor(door.id)}
                disabled={doors.length <= 1}
                className="text-xs text-rose-500 hover:text-rose-700 disabled:opacity-25 cursor-pointer"
                title="Remove door"
              >
                ✕
              </button>
            </div>

            {/* Outcome Toggle (y_i) */}
            <button
              onClick={() => toggleOutcome(door.id)}
              className={`w-full py-2 px-3 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                door.y === 1
                  ? 'bg-sky-600 text-white border-sky-600 hover:bg-sky-700'
                  : 'bg-amber-100 text-amber-900 border-amber-300 hover:bg-amber-200'
              }`}
            >
              y = {door.y} ({door.y === 1 ? 'Event Happened' : 'No Event'})
            </button>

            {/* Probability Slider (p_i) */}
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-500">P(y = 1)</span>
                <span className="font-mono font-bold text-slate-800">
                  {door.p.toFixed(2)}
                </span>
              </div>
              <input
                type="range"
                min={0.05}
                max={0.95}
                step={0.05}
                value={door.p}
                onChange={(e) => updateProb(door.id, Number(e.target.value))}
                className="w-full accent-indigo-600"
              />
            </div>

            {/* Active Term Breakdown */}
            <div className="pt-2 border-t border-slate-200 font-mono text-[11px] space-y-1">
              <div
                className={
                  door.y === 1
                    ? 'text-sky-700 font-bold'
                    : 'text-slate-400 line-through'
                }
              >
                y·ln(p) = {door.term1.toFixed(3)}
              </div>
              <div
                className={
                  door.y === 0
                    ? 'text-amber-700 font-bold'
                    : 'text-slate-400 line-through'
                }
              >
                (1−y)·ln(1−p) = {door.term2.toFixed(3)}
              </div>
              <div className="flex justify-between pt-1 text-slate-900 font-bold">
                <span>Door Error:</span>
                <span>{door.loss.toFixed(3)}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Intuition Note */}
      <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-100 text-xs text-indigo-950 leading-relaxed">
        <strong>How the switch works:</strong> When <span className="font-mono font-semibold">yᵢ = 1</span>, the second term becomes <span className="font-mono font-semibold">0</span> and only <span className="font-mono font-semibold">−ln(pᵢ)</span> contributes. When <span className="font-mono font-semibold">yᵢ = 0</span>, the first term becomes <span className="font-mono font-semibold">0</span> and only <span className="font-mono font-semibold">−ln(1 − pᵢ)</span> contributes.
      </div>

      {/* Optional Python Solution */}
      {showCode && (
        <pre className="mt-4 p-4 rounded-xl bg-slate-900 text-slate-100 font-mono text-xs sm:text-sm overflow-x-auto leading-relaxed">
          <code>{PYTHON_SOLUTION}</code>
        </pre>
      )}
    </div>
  );
};

export default CrossEntropyFormula;