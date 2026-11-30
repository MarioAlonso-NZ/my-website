'use client';

import React, { useState } from 'react';
import { LayoutGrid, Sliders, ArrowDownWideNarrow, Info, AlertTriangle } from 'lucide-react';
import RunnablePythonCode from '@/app/components/RunnablePythonCode';

export default function Faceting() {
  const [activeTab, setActiveTab] = useState<'basic' | 'wrap_bins' | 'ordering'>('basic');

  return (
    <div className="space-y-8 text-slate-300 text-sm leading-relaxed">

      {/* 1. Header */}
      <div className="space-y-2 pb-2 border-b border-slate-800/60">
        <div className="flex items-center gap-2 text-white">
          <LayoutGrid className="text-emerald-400" size={18} />
          <h3 className="font-bold text-base">
            Faceting with Seaborn FacetGrid
          </h3>
        </div>
        <p className="text-xs text-slate-400">
          Dividing a dataset into disjoint subsets by categorical levels and rendering the same plot across every panel using <code className="text-emerald-300">sb.FacetGrid()</code> and <code className="text-emerald-300">g.map()</code>, with layout control via <code className="text-emerald-300">col_wrap</code> and <code className="text-emerald-300">col_order</code>.
        </p>
      </div>

      {/* 2. Quick Recall Reference Strip (Shorthand -> Full Name) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-emerald-400 font-mono text-xs font-bold block">sb.FacetGrid()</span>
          <span className="text-[11px] text-slate-400">Initialize Multi-Panel Facet Grid</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-cyan-400 font-mono text-xs font-bold block">g.map(fn, &apos;col&apos;)</span>
          <span className="text-[11px] text-slate-400">Render Plot Across Every Subset</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-purple-400 font-mono text-xs font-bold block">col_wrap=3</span>
          <span className="text-[11px] text-slate-400">Max Facets per Row Before Wrapping</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-amber-400 font-mono text-xs font-bold block">col_order=...</span>
          <span className="text-[11px] text-slate-400">Custom Facet Display Sequence</span>
        </div>
      </div>

      {/* 3. Interactive Feature Tabs */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-inner">
        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-900/50 overflow-x-auto">
          <button
            onClick={() => setActiveTab('basic')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'basic'
                ? 'border-b-2 border-emerald-500 text-emerald-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <LayoutGrid size={14} /> 1. Basic FacetGrid (Ex 1)
          </button>
          <button
            onClick={() => setActiveTab('wrap_bins')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'wrap_bins'
                ? 'border-b-2 border-cyan-500 text-cyan-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Sliders size={14} /> 2. Shared Bins &amp; col_wrap (Ex 2)
          </button>
          <button
            onClick={() => setActiveTab('ordering')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'ordering'
                ? 'border-b-2 border-purple-500 text-purple-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <ArrowDownWideNarrow size={14} /> 3. Many Levels &amp; col_order (Ex 3)
          </button>
        </div>

        {/* Tab Content Areas */}
        <div className="p-5 min-h-[380px]">

          {/* TAB 1: EXAMPLE 1 */}
          {activeTab === 'basic' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>Example 1:</strong> Creating a faceted plot takes two steps: (1) instantiate <code className="text-emerald-300">sb.FacetGrid(data=..., col=&apos;VClass&apos;)</code> to split the data by category, then (2) call <code className="text-emerald-300">g.map(plt.hist, &apos;comb&apos;)</code> to plot a histogram in every panel.
              </p>

              <div className="flex items-start gap-3 p-3 bg-amber-950/20 border border-amber-500/30 rounded">
                <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>Watch Out (Positional Arguments Only in <code className="text-amber-300">g.map()</code>):</strong> Pass the plotting function and column name as <strong>positional arguments</strong> (<code className="text-amber-300">g.map(plt.hist, &quot;comb&quot;)</code>). Passing keyword arguments like <code className="text-amber-300">x=&quot;comb&quot;</code> will break the mapping!
                </p>
              </div>

              <RunnablePythonCode
                code={`import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sb

fuel_econ = pd.read_csv('fuel-econ.csv')

# Convert 'VClass' into an ordered categorical type
sedan_classes = [
    'Minicompact Cars', 'Subcompact Cars', 'Compact Cars',
    'Midsize Cars', 'Large Cars'
]
vclasses = pd.api.types.CategoricalDtype(ordered=True, categories=sedan_classes)
fuel_econ['VClass'] = fuel_econ['VClass'].astype(vclasses)

# Step 1: Create FacetGrid split by VClass
g = sb.FacetGrid(data=fuel_econ, col='VClass')

# Step 2: Map plt.hist onto 'comb' (positional arguments!)
g.map(plt.hist, "comb")
plt.show()`}
                output={`[Horizontal Row of 5 Histogram Facets: 'comb' across VClass]
- Each facet shares the same x and y axis limits for direct comparison.
- However, each subset independently uses 10 default bins, resulting in mismatched bin widths.`}
              />
            </div>
          )}

          {/* TAB 2: EXAMPLE 2 */}
          {activeTab === 'wrap_bins' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>Example 2:</strong> Pass shared <code className="text-cyan-300">bins=bin_edges</code> as an extra keyword argument to <code className="text-cyan-300">g.map()</code> so every facet uses identical bin widths. Use <code className="text-cyan-300">col_wrap=3</code> to wrap facets into a cleaner multi-row grid, and <code className="text-cyan-300">sharey=False</code> when subset sample sizes differ widely.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-cyan-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Trade-Off with <code className="text-cyan-300">sharey=False</code>:</strong> Unsharing the y-axis lets smaller groups (like Minicompact Cars) fill their subplot vertically so you can see their shape clearly, but be careful—equal bar heights no longer mean equal raw counts across facets.
                </p>
              </div>

              <RunnablePythonCode
                code={`import numpy as np

# Shared bin edges across all facets (width = 2 mpg)
bin_edges = np.arange(12, 58 + 2, 2)

# Wrap after 3 columns (3 on top row, 2 on bottom row) with independent y-axes
g = sb.FacetGrid(data=fuel_econ, col='VClass', col_wrap=3, sharey=False)
g.map(plt.hist, 'comb', bins=bin_edges)
plt.show()`}
                output={`[2-Row Facet Grid (3 plots top, 2 plots bottom) with Shared Bin Width = 2]
- Much larger, readable subplots with identical x-axis bin boundaries.
- Independent y-axes (sharey=False) make distribution shapes clear even for smaller classes.`}
              />
            </div>
          )}

          {/* TAB 3: EXAMPLE 3 */}
          {activeTab === 'ordering' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>Example 3 (Many Categories):</strong> When faceting on a high-cardinality column like <code className="text-purple-300">trans</code> (27 transmission types), combine <code className="text-purple-300">col_wrap=7</code> with <code className="text-purple-300">col_order</code> sorted by group mean so trends stand out across the grid.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-purple-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Why Sort Facets by Mean?</strong> Ordering 27 facets from highest to lowest mean <code className="text-purple-300">comb</code> turns a noisy wall of histograms into a clear visual progression from most fuel-efficient to least fuel-efficient transmissions.
                </p>
              </div>

              <RunnablePythonCode
                code={`# 1. Compute mean combined fuel efficiency for each transmission type
group_means = fuel_econ[['trans', 'comb']].groupby(['trans']).mean()

# 2. Extract transmission names sorted in decreasing order of mean 'comb'
group_order = group_means.sort_values(['comb'], ascending=False).index

# 3. Render 27 facets wrapped into rows of 7, ordered by group_order
g = sb.FacetGrid(
    data=fuel_econ,
    col='trans',
    col_wrap=7,
    col_order=group_order
)
g.map(plt.hist, 'comb')
plt.show()`}
                output={`[4-Row x 7-Col Facet Grid (27 Transmission Types)]
- Facets ordered left-to-right, top-to-bottom from highest mean mpg to lowest mean mpg.
- Wrapping at col_wrap=7 prevents an unreadable 27-column horizontal strip.`}
              />
            </div>
          )}

        </div>
      </div>
    </div>
  );
}