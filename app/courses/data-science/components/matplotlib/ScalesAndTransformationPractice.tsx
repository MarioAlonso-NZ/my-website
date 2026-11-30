'use client';

import React, { useState } from 'react';
import { ZoomIn, TrendingUp, CheckCircle2, Info, AlertTriangle } from 'lucide-react';
import RunnablePythonCode from '@/app/components/RunnablePythonCode';

export default function ScalesAndTransformationPractice() {
  const [activeTab, setActiveTab] = useState<'task1' | 'task2' | 'solutions'>('task1');

  return (
    <div className="space-y-8 text-slate-300 text-sm leading-relaxed">

      {/* 1. Header */}
      <div className="space-y-2 pb-2 border-b border-slate-800/60">
        <div className="flex items-center gap-2 text-white">
          <TrendingUp className="text-emerald-400" size={18} />
          <h3 className="font-bold text-base">
            Scales and Transformations Practice (Pokémon Heights &amp; Weights)
          </h3>
        </div>
        <p className="text-xs text-slate-400">
          Hands-on practice from <code className="text-emerald-300">Scales_and_Transformations_Practice.ipynb</code>: focusing on the bulk of skewed heights with <code className="text-emerald-300">plt.xlim()</code> and transforming multi-order-of-magnitude weights using <code className="text-emerald-300">plt.xscale(&apos;log&apos;)</code> and natural-unit <code className="text-emerald-300">plt.xticks()</code>.
        </p>
      </div>

      {/* 2. Quick Recall Reference Strip (Shorthand -> Full Name) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-emerald-400 font-mono text-xs font-bold block">plt.xlim((0, 6))</span>
          <span className="text-[11px] text-slate-400">Zoom X-Axis to [0, 6] Meters</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-cyan-400 font-mono text-xs font-bold block">np.log10()</span>
          <span className="text-[11px] text-slate-400">Base-10 Log Bounds Check</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-purple-400 font-mono text-xs font-bold block">10 ** np.arange()</span>
          <span className="text-[11px] text-slate-400">Log-Spaced Power-of-10 Bins</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-amber-400 font-mono text-xs font-bold block">plt.xticks(ticks, labels)</span>
          <span className="text-[11px] text-slate-400">Natural-Unit Labels (After xscale)</span>
        </div>
      </div>

      {/* 3. Interactive Feature Tabs */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-inner">
        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-900/50 overflow-x-auto">
          <button
            onClick={() => setActiveTab('task1')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'task1'
                ? 'border-b-2 border-emerald-500 text-emerald-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <ZoomIn size={14} /> 1. Task 1: Heights (xlim)
          </button>
          <button
            onClick={() => setActiveTab('task2')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'task2'
                ? 'border-b-2 border-cyan-500 text-cyan-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <TrendingUp size={14} /> 2. Task 2: Weights (Log Scale)
          </button>
          <button
            onClick={() => setActiveTab('solutions')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'solutions'
                ? 'border-b-2 border-purple-500 text-purple-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <CheckCircle2 size={14} /> 3. solutions_univ.py
          </button>
        </div>

        {/* Tab Content Areas */}
        <div className="p-5 min-h-[380px]">

          {/* TAB 1: TASK 1 */}
          {activeTab === 'task1' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>TO DO Task 1:</strong> Plot the distribution of Pokémon <code className="text-emerald-300">height</code> (meters). Because a long upper tail reaches <code className="text-emerald-300">14.5m</code> while 75% of Pokémon are <code className="text-emerald-300">&le; 1.5m</code>, pair a fine bin width (<code className="text-emerald-300">0.2</code>) with <code className="text-emerald-300">plt.xlim((0, 6))</code> to inspect the main distribution clearly.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-emerald-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Why <code className="text-emerald-300">xlim</code> Instead of Filtering?</strong> <code className="text-emerald-300">plt.xlim((0, 6))</code> zooms the view without mutating or slicing the <code className="text-emerald-300">pokemon</code> DataFrame, keeping your data intact for downstream analysis.
                </p>
              </div>

              <RunnablePythonCode
                code={`import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sb

pokemon = pd.read_csv('../data/pokemon.csv')

# Quick check of the range
print(pokemon['height'].describe())

# Use a fine bin width (0.2) and zoom into [0, 6] meters
bins = np.arange(0, pokemon['height'].max() + 0.2, 0.2)
plt.hist(data=pokemon, x='height', bins=bins)
plt.xlim((0, 6))
plt.xlabel('Height (m)')
plt.ylabel('Count')
plt.show()`}
                output={`count    807.000000
mean       1.162454
std        1.081030
min        0.100000
25%        0.600000
50%        1.000000
75%        1.500000
max       14.500000
Name: height, dtype: float64

[Zoomed Histogram: Pokemon 'height' from 0 to 6m (bin width = 0.2)]
- Right-skewed peak between 0.4m and 1.2m; extreme outliers (> 6m) clipped from view.`}
              />
            </div>
          )}

          {/* TAB 2: TASK 2 */}
          {activeTab === 'task2' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>TO DO Task 2:</strong> Plot the distribution of Pokémon <code className="text-cyan-300">weight</code> (kg). Since weights span four orders of magnitude (<code className="text-cyan-300">0.1</code> to <code className="text-cyan-300">999.9</code> kg), use <code className="text-cyan-300">np.log10()</code> to find exponent bounds (<code className="text-cyan-300">-1</code> to <code className="text-cyan-300">3</code>), build power-of-10 bins, apply <code className="text-cyan-300">plt.xscale(&apos;log&apos;)</code>, and set custom natural-unit ticks.
              </p>

              <div className="flex items-start gap-3 p-3 bg-amber-950/20 border border-amber-500/30 rounded">
                <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>Watch Out (Order of Calls):</strong> Always call <code className="text-amber-300">plt.xticks(ticks, labels)</code> <strong>after</strong> <code className="text-amber-300">plt.xscale(&apos;log&apos;)</code>. Calling <code className="text-amber-300">xscale()</code> afterward resets the tick formatter back to scientific notation.
                </p>
              </div>

              <RunnablePythonCode
                code={`# Check log10 bounds (min = -1.0, max ≈ 3.0)
print(np.log10(pokemon['weight'].describe()))

# 1. Create log-spaced bin edges (increments of 0.1 powers of 10)
bins = 10 ** np.arange(-1, 3 + 0.1, 0.1)

# 2. Define readable natural-unit ticks (1-3-10 cycle)
ticks = [0.1, 0.3, 1, 3, 10, 30, 100, 300, 1000]
labels = ['{}'.format(v) for v in ticks]

# 3. Plot histogram, apply log scale, then set custom xticks
plt.hist(data=pokemon, x='weight', bins=bins)
plt.xscale('log')
plt.xticks(ticks, labels)
plt.xlabel('Weight (kg)')
plt.ylabel('Count')
plt.show()`}
                output={`count    2.906874
mean     1.790786
std      2.047350
min     -1.000000
25%      0.954243
50%      1.431364
75%      1.799341
max      2.999957
Name: weight, dtype: float64

[Log-Scaled Histogram: Pokemon 'weight' (kg) with 0.1 power-of-10 bins]
- Bell-shaped (roughly normal) distribution centered around ~25–30 kg.
- X-axis ticks cleanly labeled in natural units: 0.1, 0.3, 1, 3, 10, 30, 100, 300, 1000.`}
              />
            </div>
          )}

          {/* TAB 3: SOLUTIONS_UNIV.PY */}
          {activeTab === 'solutions' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Verification calls from Udacity&apos;s <code className="text-purple-300">solutions_univ.py</code> comparing your axis limits and log-transformed weight histogram against the reference solutions.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-purple-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Key Takeaway:</strong> Use <code className="text-purple-300">plt.xlim()</code> when a few outliers stretch an otherwise linear distribution (heights), and use <code className="text-purple-300">plt.xscale(&apos;log&apos;)</code> + power-of-10 bins when values span multiple orders of magnitude (weights).
                </p>
              </div>

              <RunnablePythonCode
                code={`from solutions_univ import scales_solution_1, scales_solution_2

# Verify Task 1 (Pokemon Heights with xlim)
scales_solution_1()

# Verify Task 2 (Pokemon Weights with log scale)
scales_solution_2()`}
                output={`There's a very long tail of Pokemon heights. Here, I've focused in on Pokemon of height 6 meters or less, so that I can use a smaller bin size to get a more detailed look at the main data distribution.
[Reference Histogram: Pokemon 'height' zoomed to 0–6m]

Since Pokemon weights are so skewed, I used a log transformation on the x-axis. Bin edges are in increments of 0.1 powers of ten, with custom tick marks to demonstrate the log scaling.
[Reference Log-Scaled Histogram: Pokemon 'weight' (0.1 to 1000 kg)]`}
              />
            </div>
          )}

        </div>
      </div>
    </div>
  );
}