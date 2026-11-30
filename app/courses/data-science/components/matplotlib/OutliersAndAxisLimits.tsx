'use client';

import React, { useState } from 'react';
import { ZoomIn, BarChart2, Columns2, Info, AlertTriangle } from 'lucide-react';
import RunnablePythonCode from '@/app/components/RunnablePythonCode';

export default function OutliersAndAxisLimits() {
  const [activeTab, setActiveTab] = useState<'skewed' | 'xlim' | 'todo'>('skewed');

  return (
    <div className="space-y-8 text-slate-300 text-sm leading-relaxed">

      {/* 1. Header */}
      <div className="space-y-2 pb-2 border-b border-slate-800/60">
        <div className="flex items-center gap-2 text-white">
          <ZoomIn className="text-emerald-400" size={18} />
          <h3 className="font-bold text-base">
            Descriptive Statistics, Outliers, and Axis Limits
          </h3>
        </div>
        <p className="text-xs text-slate-400">
          Inspecting distribution <strong>modes</strong>, <strong>skew</strong>, and <strong>outliers</strong> beyond summary stats, and zooming into the bulk of a skewed dataset with <code className="text-emerald-300">plt.xlim()</code> without filtering the underlying DataFrame.
        </p>
      </div>

      {/* 2. Quick Recall Reference Strip (Shorthand -> Full Name) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-emerald-400 font-mono text-xs font-bold block">plt.xlim(low, high)</span>
          <span className="text-[11px] text-slate-400">Set X-Axis Lower &amp; Upper Bounds</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-cyan-400 font-mono text-xs font-bold block">np.arange()</span>
          <span className="text-[11px] text-slate-400">Custom Bin Widths (e.g., 0.5 vs 0.2)</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-purple-400 font-mono text-xs font-bold block">plt.figure(figsize=...)</span>
          <span className="text-[11px] text-slate-400">Set Canvas Width &amp; Height (Inches)</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-amber-400 font-mono text-xs font-bold block">plt.subplot(r, c, i)</span>
          <span className="text-[11px] text-slate-400">Side-by-Side Comparison Grid</span>
        </div>
      </div>

      {/* 3. Interactive Feature Tabs */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-inner">
        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-900/50 overflow-x-auto">
          <button
            onClick={() => setActiveTab('skewed')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'skewed'
                ? 'border-b-2 border-emerald-500 text-emerald-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <BarChart2 size={14} /> 1. Skewed Data &amp; Outliers
          </button>
          <button
            onClick={() => setActiveTab('xlim')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'xlim'
                ? 'border-b-2 border-cyan-500 text-cyan-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <ZoomIn size={14} /> 2. Zooming with plt.xlim()
          </button>
          <button
            onClick={() => setActiveTab('todo')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'todo'
                ? 'border-b-2 border-purple-500 text-purple-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Columns2 size={14} /> 3. TO DO: Side-by-Side
          </button>
        </div>

        {/* Tab Content Areas */}
        <div className="p-5 min-h-[380px]">

          {/* TAB 1: EXAMPLE 1 */}
          {activeTab === 'skewed' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>Example 1:</strong> Plotting <code className="text-emerald-300">pokemon[&apos;height&apos;]</code> with a bin width of <code className="text-emerald-300">0.5</code> reveals a heavily <strong>right-skewed</strong> distribution. A few extreme outliers (up to ~14.5m) stretch the x-axis so far right that most Pokémon are compressed into the first few bars.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-emerald-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Beyond Basic Stats:</strong> Always note the <em>number of modes</em>, <em>direction of skew</em>, and <em>outliers</em> for further investigation—mean and standard deviation alone can hide these patterns.
                </p>
              </div>

              <RunnablePythonCode
                code={`import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sb

pokemon = pd.read_csv('pokemon.csv')

# Get bin edges between [0, max + 0.5] at an interval of 0.5
bins = np.arange(0, pokemon['height'].max() + 0.5, 0.5)

# Plot the full skewed distribution of Pokemon height
plt.hist(data=pokemon, x='height', bins=bins)
plt.xlabel('Height (m)')
plt.ylabel('Count')
plt.show()`}
                output={`[Histogram: Full Distribution of Pokemon 'height' (0 to 15m, bin width = 0.5)]
- Strongly right-skewed: the vast majority of Pokemon sit between 0m and 2.5m.
- A long, sparse tail stretches out past 6m to ~14.5m (extreme outliers).`}
              />
            </div>
          )}

          {/* TAB 2: EXAMPLE 2 */}
          {activeTab === 'xlim' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>Example 2:</strong> Use <code className="text-cyan-300">plt.xlim((0, 6))</code>—or equivalently <code className="text-cyan-300">plt.xlim(0, 6)</code>—together with a finer bin width (<code className="text-cyan-300">0.2</code>) to zoom into the bulk of the data without creating a new filtered DataFrame.
              </p>

              <div className="flex items-start gap-3 p-3 bg-amber-950/20 border border-amber-500/30 rounded">
                <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>Watch Out (Hidden Outliers):</strong> Setting <code className="text-amber-300">plt.xlim(0, 6)</code> hides data points greater than 6 from view. Always mention excluded outliers in your title, caption, or a companion full-range plot so your audience isn&apos;t misled.
                </p>
              </div>

              <RunnablePythonCode
                code={`# Use a finer bin interval (0.2) to reveal detail in the main cluster
bins = np.arange(0, pokemon['height'].max() + 0.2, 0.2)
plt.hist(data=pokemon, x='height', bins=bins)

# Restrict the visible x-axis range to [0, 6] meters
# Equivalent syntax: plt.xlim(0, 6)
plt.xlim((0, 6))
plt.xlabel('Height (m)')
plt.ylabel('Count')
plt.show()`}
                output={`[Zoomed Histogram: Pokemon 'height' limited to 0–6m (bin width = 0.2)]
- Clear peak around 0.4m–1.2m with a smooth right-hand decay toward 6m.
- Outliers > 6m are clipped from view without mutating the DataFrame.`}
              />
            </div>
          )}

          {/* TAB 3: TO DO SIDE-BY-SIDE */}
          {activeTab === 'todo' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>TO DO:</strong> Combine both views into a single <code className="text-purple-300">20 x 5</code> inch figure side-by-side—full distribution on the left, zoomed <code className="text-purple-300">0–6m</code> view on the right.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-purple-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Best Practice:</strong> Pairing a full-range overview with a zoomed-in subplot gives readers both the complete context (outliers included) and the fine-grained detail of the main cluster.
                </p>
              </div>

              <RunnablePythonCode
                code={`# 1. Define a 20 x 5 inch figure
plt.figure(figsize=[20, 5])

# 2. Left subplot: full skewed distribution (bin width = 0.5)
plt.subplot(1, 2, 1)
bins = np.arange(0, pokemon['height'].max() + 0.5, 0.5)
plt.hist(data=pokemon, x='height', bins=bins)
plt.xlabel('Height (m)')
plt.ylabel('Count')

# 3. Right subplot: zoomed view with x-axis limited to [0, 6] (bin width = 0.2)
plt.subplot(1, 2, 2)
bins = np.arange(0, pokemon['height'].max() + 0.2, 0.2)
plt.hist(data=pokemon, x='height', bins=bins)
plt.xlim((0, 6))
plt.xlabel('Height (m)')
plt.ylabel('Count')

plt.show()`}
                output={`[Side-by-Side Histograms (figsize=[20, 5])]
- Left (Slot 1): Full distribution of Pokemon height (0–15m, bin width = 0.5) showing extreme outliers.
- Right (Slot 2): Zoomed-in distribution (0–6m, bin width = 0.2) revealing the detailed shape of the bulk.`}
              />
            </div>
          )}

        </div>
      </div>
    </div>
  );
}