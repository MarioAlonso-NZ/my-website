import React, { useState } from 'react';

type AnimalKey = 'duck' | 'beaver' | 'walrus';
type QuizChoice = 'lower' | 'higher' | 'none';

interface DoorState {
  id: number;
  label: string;
  actual: AnimalKey;
  // Raw weights per class, normalized to sum to 1.0
  scores: Record<AnimalKey, number>;
}

const CLASSES: { key: AnimalKey; label: string; emoji: string }[] = [
  { key: 'duck', label: 'Duck', emoji: '🦆' },
  { key: 'beaver', label: 'Beaver', emoji: '🦫' },
  { key: 'walrus', label: 'Walrus', emoji: '🦭' },
];

const INITIAL_DOORS: DoorState[] = [
  {
    id: 1,
    label: 'Door 1',
    actual: 'duck',
    scores: { duck: 0.7, beaver: 0.2, walrus: 0.1 },
  },
  {
    id: 2,
    label: 'Door 2',
    actual: 'beaver',
    scores: { duck: 0.1, beaver: 0.8, walrus: 0.1 },
  },
  {
    id: 3,
    label: 'Door 3',
    actual: 'walrus',
    scores: { duck: 0.2, beaver: 0.2, walrus: 0.6 },
  },
];

const normalizeProbs = (
  scores: Record<AnimalKey, number>
): Record<AnimalKey, number> => {
  const total = scores.duck + scores.beaver + scores.walrus;
  if (total <= 0) return { duck: 1 / 3, beaver: 1 / 3, walrus: 1 / 3 };
  return {
    duck: scores.duck / total,
    beaver: scores.beaver / total,
    walrus: scores.walrus / total,
  };
};

export const MultiClassCrossEntropy: React.FC = () => {
  const [doors, setDoors] = useState<DoorState[]>(INITIAL_DOORS);
  const [quizChoice, setQuizChoice] = useState<QuizChoice | null>(null);

  const setActualAnimal = (doorId: number, animal: AnimalKey) => {
    setDoors((prev) =>
      prev.map((d) => (d.id === doorId ? { ...d, actual: animal } : d))
    );
  };

  const updateScore = (doorId: number, animal: AnimalKey, val: number) => {
    setDoors((prev) =>
      prev.map((d) =>
        d.id === doorId
          ? { ...d, scores: { ...d.scores, [animal]: val } }
          : d
      )
    );
  };

  // Compute normalized probabilities and cross-entropy per door
  const evaluated = doors.map((door) => {
    const probs = normalizeProbs(door.scores);
    const activeProb = Math.max(probs[door.actual], 1e-6);
    const doorLoss = -Math.log(activeProb);
    return { ...door, probs, activeProb, doorLoss };
  });

  const totalCrossEntropy = evaluated.reduce((sum, d) => sum + d.doorLoss, 0);
  const combinedProb = evaluated.reduce((prod, d) => prod * d.activeProb, 1);

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-900">
          Multi-Class Cross-Entropy
        </h2>
        <p className="text-sm text-slate-500 mt-1">
          Extends cross-entropy to <span className="font-mono font-semibold text-slate-700">n = 3</span> classes (animals) across{' '}
          <span className="font-mono font-semibold text-slate-700">m = 3</span> prediction targets (doors).
        </p>
      </div>

      {/* Formula & Live Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-6">
        <div className="md:col-span-2 p-4 rounded-xl bg-slate-900 text-slate-100 flex flex-col justify-center space-y-2">
          <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
            Multi-Class Cross-Entropy Formula
          </div>
          <div className="font-mono text-sm sm:text-base text-slate-200">
            CE = − Σ<sub>i=1..n</sub> Σ<sub>j=1..m</sub>{' '}
            <span className="text-sky-400">yᵢⱼ</span> ln(
            <span className="text-emerald-400">pᵢⱼ</span>)
          </div>
          <div className="font-mono text-xs text-slate-400 break-words">
            Active terms:{' '}
            {evaluated.map((d, idx) => (
              <span key={d.id}>
                {idx === 0 ? '−' : ' − '}ln({d.activeProb.toFixed(2)})
              </span>
            ))}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-200 flex flex-col justify-center">
          <div className="text-[10px] uppercase font-bold tracking-wider text-indigo-600">
            Total Cross-Entropy
          </div>
          <div className="font-mono text-2xl font-extrabold text-indigo-950 mt-0.5">
            {totalCrossEntropy.toFixed(4)}
          </div>
          <div className="text-xs font-mono text-indigo-700 mt-0.5">
            P(all) = {(combinedProb * 100).toFixed(2)}%
          </div>
        </div>
      </div>

      {/* Doors x Classes Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {evaluated.map((door) => (
          <div
            key={door.id}
            className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-slate-900">
                {door.label}
              </span>
              <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-indigo-100 text-indigo-800">
                −ln(p) = {door.doorLoss.toFixed(2)}
              </span>
            </div>

            {/* Select True Class (y_ij = 1) */}
            <div>
              <div className="text-[11px] font-bold uppercase text-slate-400 mb-1.5">
                Actual Animal (yᵢⱼ = 1)
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {CLASSES.map((c) => {
                  const isActual = door.actual === c.key;
                  return (
                    <button
                      key={c.key}
                      onClick={() => setActualAnimal(door.id, c.key)}
                      className={`py-1.5 px-1 rounded-lg text-xs font-bold border transition-colors cursor-pointer ${
                        isActual
                          ? 'bg-indigo-600 text-white border-indigo-600'
                          : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
                      }`}
                    >
                      {c.emoji} {c.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Predicted Probabilities (p_ij) */}
            <div className="space-y-2.5 pt-2 border-t border-slate-200">
              <div className="text-[11px] font-bold uppercase text-slate-400">
                Predicted Probabilities (pᵢⱼ)
              </div>
              {CLASSES.map((c) => {
                const prob = door.probs[c.key];
                const isActual = door.actual === c.key;
                return (
                  <div key={c.key}>
                    <div className="flex justify-between text-xs mb-1">
                      <span
                        className={
                          isActual
                            ? 'font-bold text-indigo-700'
                            : 'text-slate-500'
                        }
                      >
                        {c.emoji} {c.label} {isActual && '(y=1)'}
                      </span>
                      <span
                        className={`font-mono ${
                          isActual
                            ? 'font-bold text-indigo-700'
                            : 'text-slate-500'
                        }`}
                      >
                        {(prob * 100).toFixed(0)}%
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0.05}
                      max={1}
                      step={0.05}
                      value={door.scores[c.key]}
                      onChange={(e) =>
                        updateScore(door.id, c.key, Number(e.target.value))
                      }
                      className="w-full accent-indigo-600"
                    />
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Lesson Quiz Check */}
      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
        <div className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Quiz Check: Which statement is true?
        </div>
        <div className="space-y-2">
          {(
            [
              {
                key: 'lower',
                text: 'A higher cross-entropy implies a lower probability for an event.',
              },
              {
                key: 'higher',
                text: 'A higher cross-entropy implies a higher probability for an event.',
              },
              {
                key: 'none',
                text: 'There is no relation between the cross-entropy and the probability of an event.',
              },
            ] as { key: QuizChoice; text: string }[]
          ).map((opt) => {
            const isSelected = quizChoice === opt.key;
            const isCorrect = opt.key === 'lower';
            return (
              <button
                key={opt.key}
                onClick={() => setQuizChoice(opt.key)}
                className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                  isSelected
                    ? isCorrect
                      ? 'bg-emerald-50 border-emerald-400 text-emerald-900 font-bold'
                      : 'bg-rose-50 border-rose-400 text-rose-900 font-bold'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {opt.text}
              </button>
            );
          })}
        </div>

        {quizChoice && (
          <div
            className={`text-xs p-3 rounded-lg font-medium ${
              quizChoice === 'lower'
                ? 'bg-emerald-100 text-emerald-900'
                : 'bg-rose-100 text-rose-900'
            }`}
          >
            {quizChoice === 'lower'
              ? 'Correct! Cross-entropy is the negative log of the probability—so as probability decreases toward 0, cross-entropy grows larger.'
              : 'Not quite—remember that Cross-Entropy = −ln(p). Try lowering a door’s probability above and watch what happens to the total cross-entropy.'}
          </div>
        )}
      </div>
    </div>
  );
};

export default MultiClassCrossEntropy;