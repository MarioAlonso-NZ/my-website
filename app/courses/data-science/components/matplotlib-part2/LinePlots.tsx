'use client';

import React, { useState } from 'react';
import { TrendingUp, Sliders, Activity, Code2, Info, AlertTriangle } from 'lucide-react';
import RunnablePythonCode from '@/app/components/RunnablePythonCode';

export default function LinePlots() {
  const [activeTab, setActiveTab] = useState<'binned' | 'rolling' | 'step_hist' | 'freq_poly'>('binned');

  return (
    <div className="space-y-8 text-slate-300 text-sm leading-relaxed">

      {/* 1. Header */}
      <div className="space-y-2 pb-2 border-b border-slate-800/60">
        <div className="flex items-center gap-2 text-white">
          <TrendingUp className="text-emerald-400" size={18} />
          <h3 className="font-bold text-base">
            Line Plots &amp; Frequency Polygons
          </h3>
        </div>
        <p className="text-xs text-slate-400">
          Tracking the trend of one numeric variable across sequential x-values or bins using Matplotlib&apos;s <code className="text-emerald-300">plt.errorbar()</code>, summarizing continuous data with <code className="text-emerald-300">pd.cut()</code> or <code className="text-emerald-300">.rolling()</code>, and comparing distributions across categories via <code className="text-emerald-300">histtype=&apos;step&apos;</code> and custom <code className="text-emerald-300">freq_poly()</code> functions.
        </p>
      </div>

      {/* 2. Quick Recall Reference Strip (Shorthand -> Full Name) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-emerald-400 font-mono text-xs font-bold block">plt.errorbar()</span>
          <span className="text-[11px] text-slate-400">Line Plot with Optional Error Bars</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-cyan-400 font-mono text-xs font-bold block">pd.cut(s, bins)</span>
          <span className="text-[11px] text-slate-400">Group Continuous Values into Bins</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-purple-400 font-mono text-xs font-bold block">.rolling(15)</span>
          <span className="text-[11px] text-slate-400">Sliding Window Summary Statistics</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-amber-400 font-mono text-xs font-bold block">histtype=&apos;step&apos;</span>
          <span className="text-[11px] text-slate-400">Unfilled Line Outline Histogram</span>
        </div>
      </div>

      {/* 3. Interactive Feature Tabs */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-inner">
        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-900/50 overflow-x-auto">
          <button
            onClick={() => setActiveTab('binned')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'binned'
                ? 'border-b-2 border-emerald-500 text-emerald-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <TrendingUp size={14} /> 1. Pitfall &amp; Binning (Ex 1–2)
          </button>
          <button
            onClick={() => setActiveTab('rolling')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'rolling'
                ? 'border-b-2 border-cyan-500 text-cyan-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Sliders size={14} /> 2. Rolling Window (Ex 3)
          </button>
          <button
            onClick={() => setActiveTab('step_hist')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'step_hist'
                ? 'border-b-2 border-purple-500 text-purple-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Activity size={14} /> 3. Step Histograms (Ex 4)
          </button>
          <button
            onClick={() => setActiveTab('freq_poly')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'freq_poly'
                ? 'border-b-2 border-amber-500 text-amber-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Code2 size={14} /> 4. Custom freq_poly (Ex 5)
          </button>
        </div>

        {/* Tab Content Areas */}
        <div className="p-5 min-h-[380px]">

          {/* TAB 1: EXAMPLES 1 & 2 */}
          {activeTab === 'binned' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>Examples 1 &amp; 2:</strong> A line plot plots <em>one summary point</em> per unique x-value or x-bin (such as a <strong>time series</strong>). Because <code className="text-emerald-300">displ</code> is continuous with many cars per value, we first bin it with <code className="text-emerald-300">pd.cut()</code>, compute each bin&apos;s mean and standard deviation, and plot them at <code className="text-emerald-300">bin_centers</code>.
              </p>

              <div className="flex items-start gap-3 p-3 bg-amber-950/20 border border-amber-500/30 rounded">
                <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>Watch Out (Example 1 Raw Data Trap):</strong> Passing an unsummarized DataFrame directly into <code className="text-amber-300">plt.errorbar(data=fuel_econ, x=&apos;displ&apos;, y=&apos;comb&apos;)</code> connects every row sequentially from row 0 to the last row—producing a tangled scribble instead of a trend line.
                </p>
              </div>

              <RunnablePythonCode
                code={`import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

fuel_econ = pd.read_csv('fuel-econ.csv')

# 1. Set bin edges and compute center of each bin
bin_edges = np.arange(0.6, 7 + 0.2, 0.2)
bin_centers = bin_edges[:-1] + 0.1

# 2. Cut continuous 'displ' values into discrete intervals
displ_binned = pd.cut(fuel_econ['displ'], bin_edges, include_lowest=True)

# 3. Compute mean and standard deviation of 'comb' inside each bin
comb_mean = fuel_econ['comb'].groupby(displ_binned, observed=False).mean()
comb_std = fuel_econ['comb'].groupby(displ_binned, observed=False).std()

# 4. Plot summarized line with vertical error bars
plt.errorbar(x=bin_centers, y=comb_mean, yerr=comb_std)
plt.xticks(rotation=15)
plt.xlabel('Displacement (l)')
plt.ylabel('Avg. Combined Fuel Efficiency (mpg)')
plt.show()`}
                output={`[Binned Line Plot with Error Bars: 'displ' vs. Mean 'comb']
- Clean downward trend line connecting bin centers from 0.7 l to 6.9 l.
- Vertical error bars show the standard deviation of fuel efficiency within each 0.2 l bin.`}
              />
            </div>
          )}

          {/* TAB 2: EXAMPLE 3 - ROLLING WINDOW */}
          {activeTab === 'rolling' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>Example 3:</strong> Instead of fixed bins, compute statistics over a sliding window using Pandas&apos; <code className="text-cyan-300">.rolling(15)</code>. Always call <code className="text-cyan-300">.sort_values(&apos;num_var1&apos;)</code> first so the window moves in ascending x-order, then layer the median and quartiles (Q1, Q3) right on top of a scatterplot.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-cyan-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Layering Multiple Lines:</strong> Calling <code className="text-cyan-300">plt.scatter()</code> followed by multiple <code className="text-cyan-300">plt.errorbar()</code> calls draws all elements on the same axes—great for showing both raw points and moving central quartiles.
                </p>
              </div>

              <RunnablePythonCode
                code={`import seaborn as sb

# Sort by x-variable first, then compute 15-row rolling window stats
df_window = df.sort_values('num_var1')[['num_var1', 'num_var2']].rolling(15)
x_winmean = df_window.mean()['num_var1']
y_median = df_window.median()['num_var2']
y_q1 = df_window.quantile(.25)['num_var2']
y_q3 = df_window.quantile(.75)['num_var2']

# Overlay rolling median (solid) and Q1/Q3 (dashed) on top of the scatterplot
line_color = sb.color_palette('dark')[0]
plt.scatter(data=df, x='num_var1', y='num_var2')
plt.errorbar(x=x_winmean, y=y_median, c=line_color)
plt.errorbar(x=x_winmean, y=y_q1, c=line_color, linestyle='--')
plt.errorbar(x=x_winmean, y=y_q3, c=line_color, linestyle='--')
plt.xlabel('num_var1')
plt.ylabel('num_var2')
plt.show()`}
                output={`[Scatterplot with Rolling Quartile Lines Overlay]
- Dark solid line tracks the rolling median across num_var1.
- Upper and lower dashed lines track the rolling 75th (Q3) and 25th (Q1) percentiles.`}
              />
            </div>
          )}

          {/* TAB 3: EXAMPLE 4 - STEP HISTOGRAMS */}
          {activeTab === 'step_hist' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>Example 4:</strong> Line plots can also compare a numeric distribution across categorical levels—acting like overlapping histograms. Pass <code className="text-purple-300">hue=&apos;cat_var&apos;</code> into <code className="text-purple-300">sb.FacetGrid()</code>, map <code className="text-purple-300">plt.hist</code> with <code className="text-purple-300">histtype=&apos;step&apos;</code>, and call <code className="text-purple-300">g.add_legend()</code>.
              </p>

              <div className="flex items-start gap-3 p-3 bg-amber-950/20 border border-amber-500/30 rounded">
                <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>Limitation of Step Histograms:</strong> When multiple categories have overlapping vertical and horizontal bar edges, lower-count curves (like <code className="text-amber-300">&quot;Alpha&quot;</code>) can get visually buried behind the others.
                </p>
              </div>

              <RunnablePythonCode
                code={`bin_edges = np.arange(-3, df['num_var'].max() + 1/3, 1/3)

# Use hue instead of col in FacetGrid to overlay categories on one axes
g = sb.FacetGrid(data=df, hue='cat_var', height=5)
g.map(plt.hist, "num_var", bins=bin_edges, histtype='step')
g.add_legend()
plt.show()`}
                output={`[Overlaid Step Histograms via FacetGrid(hue='cat_var')]
- Unfilled stepped outlines compare each category's distribution on a single axes with a color legend.`}
              />
            </div>
          )}

          {/* TAB 4: EXAMPLE 5 - CUSTOM FREQ_POLY */}
          {activeTab === 'freq_poly' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>Example 5:</strong> <code className="text-amber-300">FacetGrid.map()</code> isn&apos;t limited to built-in functions—you can pass your own custom <code className="text-amber-300">freq_poly()</code> function to compute bin counts and connect bin centers with <code className="text-amber-300">plt.errorbar()</code>, producing cleaner, non-overlapping frequency polygons.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Why <code className="text-amber-300">**kwargs</code> Matters:</strong> Including <code className="text-amber-300">**kwargs</code> in <code className="text-amber-300">freq_poly()</code> lets <code className="text-amber-300">FacetGrid</code> automatically forward per-category styling arguments (like <code className="text-amber-300">color</code> and <code className="text-amber-300">label</code>) directly into <code className="text-amber-300">plt.errorbar()</code>.
                </p>
              </div>

              <RunnablePythonCode
                code={`def freq_poly(x, bins=10, **kwargs):
    """Custom frequency polygon / line plot code."""
    # Set bin edges if an int is specified
    if type(bins) == int:
        bins = np.linspace(x.min(), x.max(), bins + 1)
    bin_centers = (bins[1:] + bins[:-1]) / 2

    # Compute counts per bin
    data_bins = pd.cut(x, bins, right=False, include_lowest=True)
    counts = x.groupby(data_bins, observed=False).count()

    # Plot frequency polygon line
    plt.errorbar(x=bin_centers, y=counts, **kwargs)

bin_edges = np.arange(-3, df['num_var'].max() + 1/3, 1/3)
g = sb.FacetGrid(data=df, hue='cat_var', height=5)
g.map(freq_poly, "num_var", bins=bin_edges)
g.add_legend()
plt.show()`}
                output={`[Overlaid Frequency Polygons via Custom freq_poly() + FacetGrid]
- Smoothly connected bin centers make all category curves—including lower-count groups—much easier to distinguish.`}
              />
            </div>
          )}

        </div>
      </div>
    </div>
  );
}