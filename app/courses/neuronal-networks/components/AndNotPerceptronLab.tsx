import React, { useState } from 'react';

type ExerciseType = 'AND' | 'NOT';

interface ExerciseConfig {
  title: string;
  description: string;
  defaultW1: number;
  defaultW2: number;
  defaultBias: number;
  correctOutputs: boolean[];
}

const TEST_INPUTS: [number, number][] = [
  [0, 0],
  [0, 1],
  [1, 0],
  [1, 1],
];

const EXERCISES: Record<ExerciseType, ExerciseConfig> = {
  AND: {
    title: 'AND Perceptron',
    description: 'Only (1, 1) should result in True.',
    defaultW1: 1.0,
    defaultW2: 1.0,
    defaultBias: -2.0,
    correctOutputs: [false, false, false, true],
  },
  NOT: {
    title: 'NOT Perceptron',
    description: 'True only if the second value (x₂) is 0; ignores the first input (x₁).',
    defaultW1: 0.0,
    defaultW2: -2.0,
    defaultBias: 1.0,
    correctOutputs: [true, false, true, false],
  },
};

export const AndNotPerceptronLab: React.FC = () => {
  const [exercise, setExercise] = useState<ExerciseType>('AND');
  const [w1, setW1] = useState<number>(EXERCISES.AND.defaultW1);
  const [w2, setW2] = useState<number>(EXERCISES.AND.defaultW2);
  const [bias, setBias] = useState<number>(EXERCISES.AND.defaultBias);

  const current = EXERCISES[exercise];

  const switchExercise = (next: ExerciseType) => {
    setExercise(next);
    setW1(EXERCISES[next].defaultW1);
    setW2(EXERCISES[next].defaultW2);
    setBias(EXERCISES[next].defaultBias);
  };

  // Run the exact notebook grading loop
  const results = TEST_INPUTS.map(([x1, x2], index) => {
    const linearCombination = w1 * x1 + w2 * x2 + bias;
    const output = linearCombination >= 0;
    const expected = current.correctOutputs[index];
    return {
      input: [x1, x2] as [number, number],
      linearCombination,
      output,
      expected,
      isCorrect: output === expected,
    };
  });

  const firstFailure = results.find((r) => !r.isCorrect);
  const allCorrect = !firstFailure;

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white rounded-xl shadow-md border border-slate-200 text-slate-800">
      {/* Header & Exercise Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">
            Coding Lab: AND & NOT Perceptrons
          </h2>
          <p className="text-sm text-slate-500 mt-1">{current.description}</p>
        </div>

        <div className="flex gap-1.5 bg-slate-100 p-1 rounded-lg">
          {(['AND', 'NOT'] as ExerciseType[]).map((key) => (
            <button
              key={key}
              onClick={() => switchExercise(key)}
              className={`px-4 py-1.5 text-xs font-bold rounded-md transition-colors cursor-pointer ${
                exercise === key
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              {key} Exercise
            </button>
          ))}
        </div>
      </div>

      {/* Parameter Inputs (Mirrors Notebook TODO Cell) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6 p-4 rounded-xl bg-slate-50 border border-slate-200">
        <div>
          <label
            htmlFor="lab-w1"
            className="block text-xs font-mono font-semibold text-slate-600 mb-1"
          >
            {exercise.toLowerCase()}_weight1
          </label>
          <input
            id="lab-w1"
            type="number"
            step="0.5"
            value={w1}
            onChange={(e) => setW1(Number(e.target.value))}
            className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg font-mono text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label
            htmlFor="lab-w2"
            className="block text-xs font-mono font-semibold text-slate-600 mb-1"
          >
            {exercise.toLowerCase()}_weight2
          </label>
          <input
            id="lab-w2"
            type="number"
            step="0.5"
            value={w2}
            onChange={(e) => setW2(Number(e.target.value))}
            className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg font-mono text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label
            htmlFor="lab-bias"
            className="block text-xs font-mono font-semibold text-slate-600 mb-1"
          >
            {exercise.toLowerCase()}_bias
          </label>
          <input
            id="lab-bias"
            type="number"
            step="0.5"
            value={bias}
            onChange={(e) => setBias(Number(e.target.value))}
            className="w-full px-3 py-2 bg-white border border-slate-300 rounded-lg font-mono text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
      </div>

      {/* Step-by-Step Trace Table */}
      <div className="overflow-x-auto border border-slate-200 rounded-xl mb-6">
        <table className="w-full text-sm text-left border-collapse">
          <thead>
            <tr className="bg-slate-100 text-slate-600 text-xs uppercase">
              <th className="py-3 px-4">Input (x₁, x₂)</th>
              <th className="py-3 px-4">Linear Combination Trace</th>
              <th className="py-3 px-4 text-center">Output (≥ 0)</th>
              <th className="py-3 px-4 text-center">Expected</th>
              <th className="py-3 px-4 text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 font-mono text-xs sm:text-sm">
            {results.map(({ input, linearCombination, output, expected, isCorrect }) => (
              <tr key={`${input[0]}-${input[1]}`} className="bg-white">
                <td className="py-3 px-4 font-bold text-slate-800">
                  ({input[0]}, {input[1]})
                </td>
                <td className="py-3 px-4 text-slate-600">
                  ({w1})({input[0]}) + ({w2})({input[1]}) + ({bias}) ={' '}
                  <span className="font-bold text-indigo-700">
                    {linearCombination.toFixed(1)}
                  </span>
                </td>
                <td className="py-3 px-4 text-center">
                  <span
                    className={`px-2 py-0.5 rounded font-bold ${
                      output
                        ? 'bg-sky-50 text-sky-700'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {output ? 'True' : 'False'}
                  </span>
                </td>
                <td className="py-3 px-4 text-center text-slate-600">
                  {expected ? 'True' : 'False'}
                </td>
                <td className="py-3 px-4 text-center">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                      isCorrect
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-rose-100 text-rose-800'
                    }`}
                  >
                    {isCorrect ? 'Pass' : 'Fail'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Notebook Console Output */}
      <div
        className={`p-4 rounded-xl font-mono text-xs sm:text-sm border ${
          allCorrect
            ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
            : 'bg-rose-50 border-rose-200 text-rose-900'
        }`}
      >
        <div className="text-[11px] uppercase font-sans font-bold opacity-70 mb-1">
          Notebook Grading Output
        </div>
        {allCorrect ? (
          <span>Nice! You got it all correct.</span>
        ) : (
          <span>
            For the input ({firstFailure.input[0]}, {firstFailure.input[1]}) your
            weights and bias produced an output of{' '}
            {firstFailure.output ? 'True' : 'False'}. The correct output is{' '}
            {firstFailure.expected ? 'True' : 'False'}.
          </span>
        )}
      </div>
    </div>
  );
};

export default AndNotPerceptronLab;