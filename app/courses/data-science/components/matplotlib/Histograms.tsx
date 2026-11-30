'use client';

import React, { useState } from 'react';
import { BarChart2, Sliders, Activity, Columns2, Info, AlertTriangle } from 'lucide-react';
import RunnablePythonCode from '@/app/components/RunnablePythonCode';

export default function Histograms() {
  const [activeTab, setActiveTab] = useState<'default_hist' | 'custom_bins' | 'seaborn_kde' | 'subplots'>('default_hist');

  return (
    <div className="space-y-8 text-slate-300 text-sm leading-relaxed">

      {/* 1. Header */}
      <div className="space-y-2 pb-2 border-b border-slate-800/60">
        <div className="flex items-center gap-2 text-white">
          <BarChart2 className="text-emerald-400" size={18} />
          <h3 className="font-bold text-base">
            Histograms (Matplotlib &amp; Seaborn)
          </h3>
        </div>
        <p className="text-xs text-slate-400">
          Quantitative version of a bar chart that groups continuous numeric data into adjacent <strong>bins</strong> using <code className="text-emerald-300">plt.hist()</code> or <code className="text-emerald-300">sb.histplot()</code>, with custom bin edges via <code className="text-emerald-300">np.arange()</code> and optional <strong>KDE</strong> curves.
        </p>
      </div>

      {/* 2. Quick Recall Reference Strip (Shorthand -> Full Name) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-emerald-400 font-mono text-xs font-bold block">plt.hist()</span>
          <span className="text-[11px] text-slate-400">Matplotlib Histogram (Default 10 Bins)</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-cyan-400 font-mono text-xs font-bold block">np.arange()</span>
          <span className="text-[11px] text-slate-400">Generate Evenly Spaced Bin Edges</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-purple-400 font-mono text-xs font-bold block">sb.histplot()</span>
          <span className="text-[11px] text-slate-400">Seaborn Histogram (+ Optional KDE)</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-amber-400 font-mono text-xs font-bold block">plt.subplot()</span>
          <span className="text-[11px] text-slate-400">Multi-Plot Grid Layout (Rows, Cols, Idx)</span>
        </div>
      </div>

      {/* 3. Interactive Feature Tabs */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-inner">
        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-900/50 overflow-x-auto">
          <button
            onClick={() => setActiveTab('default_hist')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'default_hist'
                ? 'border-b-2 border-emerald-500 text-emerald-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <BarChart2 size={14} /> 1. Default plt.hist()
          </button>
          <button
            onClick={() => setActiveTab('custom_bins')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'custom_bins'
                ? 'border-b-2 border-cyan-500 text-cyan-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Sliders size={14} /> 2. Custom Bins (np.arange)
          </button>
          <button
            onClick={() => setActiveTab('seaborn_kde')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'seaborn_kde'
                ? 'border-b-2 border-purple-500 text-purple-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Activity size={14} /> 3. Seaborn histplot() &amp; KDE
          </button>
          <button
            onClick={() => setActiveTab('subplots')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'subplots'
                ? 'border-b-2 border-amber-500 text-amber-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Columns2 size={14} /> 4. Side-by-Side Subplots
          </button>
        </div>

        {/* Tab Content Areas */}
        <div className="p-5 min-h-[380px]">

          {/* TAB 1: DEFAULT HISTOGRAM */}
          {activeTab === 'default_hist' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                By default, <code className="text-emerald-300">plt.hist()</code> divides a numeric column into <strong>10 equal-width bins</strong>. Adjacent bars touch to emphasize that the variable is continuous rather than discrete categories.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-emerald-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Bin-Edge Inclusion Rule:</strong> A value falling exactly on a bin edge is counted in the bin to its <strong>right</strong> (<code className="text-emerald-300">[left, right)</code>). The only exception is the rightmost bin edge, which includes the maximum value in the rightmost bin (<code className="text-emerald-300">[left, right]</code>).
                </p>
              </div>

              <RunnablePythonCode
                code={`import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sb

pokemon = pd.read_csv('pokemon.csv')

# Plot a default 10-bin histogram of the 'speed' column
counts, bin_edges, _ = plt.hist(data=pokemon, x='speed')
print("Counts:", counts)
print("Bin Edges:", bin_edges)
plt.show()`}
                output={`Counts: [ 31.  93. 163. 159. 128. 115.  81.  26.   6.   5.]
Bin Edges: [  5.   20.5  36.   51.5  67.   82.5  98.  113.5 129.  144.5 160. ]

[Histogram: Default 10-bin distribution of Pokemon 'speed']
- Non-uniform, roughly bimodal distribution with uneven decimal bin edges (e.g., 20.5, 51.5).`}
              />
            </div>
          )}

          {/* TAB 2: CUSTOM BINS */}
          {activeTab === 'custom_bins' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Ten bins are usually too few and produce awkward decimal boundaries. Pass an integer (<code className="text-cyan-300">bins=20</code>) or generate clean, round bin edges programmatically with <code className="text-cyan-300">np.arange(start, stop, step)</code>.
              </p>

              <div className="flex items-start gap-3 p-3 bg-amber-950/20 border border-amber-500/30 rounded">
                <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>Watch Out (<code className="text-amber-300">+ step</code> Safety Measure):</strong> Because <code className="text-amber-300">np.arange()</code> only returns values <em>strictly less than</em> the upper limit, always add the bin width (e.g., <code className="text-amber-300">pokemon[&apos;speed&apos;].max() + 5</code>) so the maximum data value isn&apos;t accidentally dropped!
                </p>
              </div>

              <RunnablePythonCode
                code={`# Example 2: Fixed number of bins
plt.hist(data=pokemon, x='speed', bins=20)
plt.show()

# Example 3: Dynamic bin edges with a clean step size of 5
bins = np.arange(0, pokemon['speed'].max() + 5, 5)
plt.hist(data=pokemon, x='speed', bins=bins)
plt.show()`}
                output={`[Histogram 1: 'speed' with 20 fixed bins — reveals finer peaks than default 10 bins]

[Histogram 2: 'speed' with dynamic bins of width 5 (0, 5, 10, ..., 160)]
- Clean, round bin boundaries make intervals immediately interpretable.`}
              />
            </div>
          )}

          {/* TAB 3: SEABORN HISTPLOT & KDE */}
          {activeTab === 'seaborn_kde' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Seaborn&apos;s <code className="text-purple-300">sb.histplot()</code> uses smarter automatic bin selection than <code className="text-purple-300">plt.hist()</code> and lets you overlay a smooth <strong>Kernel Density Estimate (KDE)</strong> curve via <code className="text-purple-300">kde=True</code>.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-purple-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Why <code className="text-purple-300">stat=&apos;density&apos;</code>?</strong> By default, the y-axis shows raw counts. Setting <code className="text-purple-300">stat=&apos;density&apos;</code> normalizes the histogram so the total area under the bars equals <code className="text-purple-300">1</code>, placing the bars and the KDE curve on the exact same scale.
                </p>
              </div>

              <RunnablePythonCode
                code={`# Plot histogram normalized to density with a KDE curve overlay
sb.histplot(data=pokemon, x='speed', kde=True, stat='density', bins=20)
plt.show()

# Plot histogram with custom round bin edges and full opacity
bin_edges = np.arange(0, pokemon['speed'].max() + 1, 5)
sb.histplot(data=pokemon, x='speed', bins=bin_edges, alpha=1)
plt.show()`}
                output={`[Seaborn Histogram + KDE Curve: 'speed' normalized with stat='density' and 20 bins]
- Smooth continuous density curve overlaid on top of bars.

[Seaborn Histogram: 'speed' with step-size 5 bin edges and solid bars (alpha=1)]`}
              />
            </div>
          )}

          {/* TAB 4: SIDE-BY-SIDE SUBPLOTS */}
          {activeTab === 'subplots' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Experimenting with bin widths is essential: <strong>too few bins</strong> hide the true signal, while <strong>too many bins</strong> introduce visual noise. Use <code className="text-amber-300">plt.figure(figsize=...)</code> and <code className="text-amber-300">plt.subplot(rows, cols, index)</code> to compare bin sizes side-by-side.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>When to Choose Which Tool:</strong> Use <code className="text-amber-300">plt.hist()</code> for fast, simple exploratory histograms. Reach for <code className="text-amber-300">sb.histplot()</code> when you want better default bin formulas or a quick KDE overlay.
                </p>
              </div>

              <RunnablePythonCode
                code={`# Resize the figure to accommodate two side-by-side plots
plt.figure(figsize=[20, 5])

# Left subplot (1 row, 2 cols, plot 1): larger bin width (4)
plt.subplot(1, 2, 1)
bins = np.arange(0, pokemon['speed'].max() + 4, 4)
plt.hist(data=pokemon, x='speed', bins=bins)

# Right subplot (1 row, 2 cols, plot 2): very small bin width (0.25)
plt.subplot(1, 2, 2)
bins = np.arange(0, pokemon['speed'].max() + 0.25, 0.25)
plt.hist(data=pokemon, x='speed', bins=bins)

plt.show()`}
                output={`[Side-by-Side Histograms (figsize=[20, 5])]
- Left (bin width = 4): Clear overall distribution shape with smooth transitions.
- Right (bin width = 0.25): Spiky, noisy bars with gaps between integer speed values.`}
              />
            </div>
          )}

        </div>
      </div>
    </div>
  );
}