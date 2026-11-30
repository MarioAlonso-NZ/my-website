'use client';

import React, { useState } from 'react';
import { Grid3X3, Palette, Sliders, Type, Info, AlertTriangle } from 'lucide-react';
import RunnablePythonCode from '@/app/components/RunnablePythonCode';

export default function HeatMaps() {
  const [activeTab, setActiveTab] = useState<'default_h2d' | 'cmin_cmap' | 'custom_bins' | 'annotations'>('default_h2d');

  return (
    <div className="space-y-8 text-slate-300 text-sm leading-relaxed">

      {/* 1. Header */}
      <div className="space-y-2 pb-2 border-b border-slate-800/60">
        <div className="flex items-center gap-2 text-white">
          <Grid3X3 className="text-emerald-400" size={18} />
          <h3 className="font-bold text-base">
            Heat Maps (2D Histograms with plt.hist2d)
          </h3>
        </div>
        <p className="text-xs text-slate-400">
          A <strong>2D version of a histogram</strong> that bins two numeric variables into a grid and encodes counts via cell color using <code className="text-emerald-300">plt.hist2d()</code>—ideal for discrete-vs-discrete variables or massive datasets where scatterplot transparency still overplots.
        </p>
      </div>

      {/* 2. Quick Recall Reference Strip (Shorthand -> Full Name) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-emerald-400 font-mono text-xs font-bold block">plt.hist2d()</span>
          <span className="text-[11px] text-slate-400">2D Histogram / Numeric Heat Map</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-cyan-400 font-mono text-xs font-bold block">plt.colorbar()</span>
          <span className="text-[11px] text-slate-400">Count-to-Color Legend Bar</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-purple-400 font-mono text-xs font-bold block">cmin=0.5</span>
          <span className="text-[11px] text-slate-400">Hide Zero-Count Cells (Min Count)</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-amber-400 font-mono text-xs font-bold block">cmap=&apos;viridis_r&apos;</span>
          <span className="text-[11px] text-slate-400">Reversed Viridis Color Palette</span>
        </div>
      </div>

      {/* 3. Interactive Feature Tabs */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-inner">
        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-900/50 overflow-x-auto">
          <button
            onClick={() => setActiveTab('default_h2d')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'default_h2d'
                ? 'border-b-2 border-emerald-500 text-emerald-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Grid3X3 size={14} /> 1. Default hist2d() (Ex 1)
          </button>
          <button
            onClick={() => setActiveTab('cmin_cmap')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'cmin_cmap'
                ? 'border-b-2 border-cyan-500 text-cyan-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Palette size={14} /> 2. cmin &amp; Reverse cmap (Ex 2)
          </button>
          <button
            onClick={() => setActiveTab('custom_bins')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'custom_bins'
                ? 'border-b-2 border-purple-500 text-purple-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Sliders size={14} /> 3. 2D Bin Edges (Ex 3)
          </button>
          <button
            onClick={() => setActiveTab('annotations')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'annotations'
                ? 'border-b-2 border-amber-500 text-amber-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Type size={14} /> 4. Cell Annotations (Ex 4)
          </button>
        </div>

        {/* Tab Content Areas */}
        <div className="p-5 min-h-[380px]">

          {/* TAB 1: EXAMPLE 1 */}
          {activeTab === 'default_h2d' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>Example 1:</strong> Compare a jittered, semi-transparent scatterplot on the left with a default <code className="text-emerald-300">plt.hist2d()</code> heat map on the right. Always pair <code className="text-emerald-300">plt.hist2d()</code> with <code className="text-emerald-300">plt.colorbar()</code> so readers can map colors back to counts.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-emerald-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>When to Prefer a Heat Map:</strong> (1) Plotting a <em>discrete</em> variable against another <em>discrete</em> variable, or (2) as an alternative to transparency when your dataset is enormous.
                </p>
              </div>

              <RunnablePythonCode
                code={`import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sb

fuel_econ = pd.read_csv('fuel-econ.csv')

plt.figure(figsize=[18, 6])

# PLOT ON LEFT: Scatterplot with jitter + transparency
plt.subplot(1, 2, 1)
sb.regplot(
    data=fuel_econ, x='displ', y='comb',
    x_jitter=0.04, scatter_kws={'alpha': 1/10}, fit_reg=False
)
plt.xlabel('Displacement (l)')
plt.ylabel('Combined Fuel Eff. (mpg)')

# PLOT ON RIGHT: Default 2D Heat Map + Colorbar
plt.subplot(1, 2, 2)
plt.hist2d(data=fuel_econ, x='displ', y='comb')
plt.colorbar()
plt.xlabel('Displacement (l)')
plt.ylabel('Combined Fuel Eff. (mpg)')
plt.show()`}
                output={`[Side-by-Side Comparison (figsize=[18, 6])]
- Left: Jittered scatterplot of 'displ' vs 'comb' with alpha=0.1.
- Right: Default 10x10 viridis heat map with colorbar showing counts from 0 (dark purple) to high (yellow).`}
              />
            </div>
          )}

          {/* TAB 2: EXAMPLE 2 */}
          {activeTab === 'cmin_cmap' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>Example 2:</strong> By default, empty (0-count) cells are shaded dark purple, which makes the plot heavy and hides where data actually exists. Pass <code className="text-cyan-300">cmin=0.5</code> to leave zero-count cells blank (white) and <code className="text-cyan-300">cmap=&apos;viridis_r&apos;</code> so <strong>darker</strong> cells represent <strong>higher</strong> counts.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-cyan-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Why <code className="text-cyan-300">_r</code> (Reversed)?</strong> On a white background, reversing <code className="text-cyan-300">viridis</code> makes low counts bright yellow and high counts deep blue/purple—matching our natural intuition that &ldquo;more ink = more data.&rdquo;
                </p>
              </div>

              <RunnablePythonCode
                code={`# cmin=0.5 colors only cells with at least 1 data point
# cmap='viridis_r' reverses the default viridis palette
plt.hist2d(
    data=fuel_econ,
    x='displ',
    y='comb',
    cmin=0.5,
    cmap='viridis_r'
)
plt.colorbar()
plt.xlabel('Displacement (l)')
plt.ylabel('Combined Fuel Eff. (mpg)')
plt.show()`}
                output={`[Heat Map with cmin=0.5 and cmap='viridis_r']
- Empty cells are white/blank, clearly outlining the negative trend.
- Higher-count cells appear darker blue/purple; lower-count cells appear brighter yellow.`}
              />
            </div>
          )}

          {/* TAB 3: EXAMPLE 3 */}
          {activeTab === 'custom_bins' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>Example 3:</strong> Just like univariate histograms, default bins in <code className="text-purple-300">plt.hist2d()</code> are rarely optimal. Pass a two-element list <code className="text-purple-300">bins=[bins_x, bins_y]</code> to control bin resolution independently along both axes.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-purple-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Finding Hotspots:</strong> Tightening the grid (<code className="text-purple-300">0.3</code> along displacement, <code className="text-purple-300">3</code> along mpg) reveals concentrated high-frequency clusters right in the middle of the negative trend.
                </p>
              </div>

              <RunnablePythonCode
                code={`# Specify custom bin edges for x and y dimensions
bins_x = np.arange(0.6, 7 + 0.3, 0.3)
bins_y = np.arange(12, 58 + 3, 3)

plt.hist2d(
    data=fuel_econ,
    x='displ',
    y='comb',
    cmin=0.5,
    cmap='viridis_r',
    bins=[bins_x, bins_y]
)
plt.colorbar()
plt.xlabel('Displacement (l)')
plt.ylabel('Combined Fuel Eff. (mpg)')
plt.show()`}
                output={`[Custom-Binned Heat Map (bins=[bins_x, bins_y])]
- Finer 2D grid highlights dense hotspots around displ=2.0–3.5 l and comb=20–30 mpg.`}
              />
            </div>
          )}

          {/* TAB 4: EXAMPLE 4 */}
          {activeTab === 'annotations' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>Example 4:</strong> <code className="text-amber-300">plt.hist2d()</code> returns a tuple whose first element (<code className="text-amber-300">h2d[0]</code>) is the 2D array of cell counts. Loop through <code className="text-amber-300">counts</code> and call <code className="text-amber-300">plt.text()</code> at each cell&apos;s center to annotate exact counts, switching text color to <code className="text-amber-300">&apos;white&apos;</code> on darker cells for contrast.
              </p>

              <div className="flex items-start gap-3 p-3 bg-amber-950/20 border border-amber-500/30 rounded">
                <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>Watch Out (Visual Clutter):</strong> Only annotate cells when you have a relatively <em>coarse</em> grid (fewer, larger cells). If a heat map has too many tiny cells, text annotations become unreadable—let the colorbar speak for itself, or use <code className="text-amber-300">sb.heatmap(annot=True)</code> for categorical heat maps.
                </p>
              </div>

              <RunnablePythonCode
                code={`# Use coarser bins so text annotations remain readable
bins_x = np.arange(0.6, 7 + 0.7, 0.7)
bins_y = np.arange(12, 58 + 7, 7)

h2d = plt.hist2d(
    data=fuel_econ, x='displ', y='comb',
    cmin=0.5, cmap='viridis_r', bins=[bins_x, bins_y]
)
plt.colorbar()
plt.xlabel('Displacement (l)')
plt.ylabel('Combined Fuel Eff. (mpg)')

# h2d[0] is the 2D array of cell counts (x along dim 0, y along dim 1)
counts = h2d[0]

# Annotate each non-empty cell at its center
for i in range(counts.shape[0]):
    for j in range(counts.shape[1]):
        c = counts[i, j]
        if c >= 100:  # white text for readability on dark cells
            plt.text(bins_x[i] + 0.7/2, bins_y[j] + 7/2, int(c),
                     ha='center', va='center', color='white')
        elif c > 0:
            plt.text(bins_x[i] + 0.7/2, bins_y[j] + 7/2, int(c),
                     ha='center', va='center', color='black')

plt.show()`}
                output={`[Annotated 2D Heat Map (bin widths: 0.7 x 7)]
- Each non-empty cell displays its exact integer count centered inside the rectangle.
- Cells with count >= 100 use white text; cells with 0 < count < 100 use black text.`}
              />
            </div>
          )}

        </div>
      </div>
    </div>
  );
}