'use client';

import React, { useState } from 'react';
import { Activity, Layers, SlidersHorizontal, ArrowLeftRight, Info, AlertTriangle } from 'lucide-react';
import RunnablePythonCode from '@/app/components/RunnablePythonCode';

export default function ViolinPlots() {
  const [activeTab, setActiveTab] = useState<'default_violin' | 'clean_violin' | 'horizontal'>('default_violin');

  return (
    <div className="space-y-8 text-slate-300 text-sm leading-relaxed">

      {/* 1. Header */}
      <div className="space-y-2 pb-2 border-b border-slate-800/60">
        <div className="flex items-center gap-2 text-white">
          <Activity className="text-emerald-400" size={18} />
          <h3 className="font-bold text-base">
            Violin Plots (Quantitative vs. Qualitative)
          </h3>
        </div>
        <p className="text-xs text-slate-400">
          Visualizing the distribution of a numeric variable across categories by plotting a <strong>Kernel Density Estimate (KDE)</strong> for each group with <code className="text-emerald-300">sb.violinplot()</code>, ordered via <code className="text-emerald-300">CategoricalDtype</code> and simplified with <code className="text-emerald-300">inner=None</code>.
        </p>
      </div>

      {/* 2. Quick Recall Reference Strip (Shorthand -> Full Name) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-emerald-400 font-mono text-xs font-bold block">sb.violinplot()</span>
          <span className="text-[11px] text-slate-400">Seaborn KDE Distribution per Category</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-cyan-400 font-mono text-xs font-bold block">CategoricalDtype</span>
          <span className="text-[11px] text-slate-400">Ordered Categorical Column Type</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-purple-400 font-mono text-xs font-bold block">inner=None</span>
          <span className="text-[11px] text-slate-400">Remove Miniature Interior Box Plot</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-amber-400 font-mono text-xs font-bold block">plt.xticks(rotation=15)</span>
          <span className="text-[11px] text-slate-400">Tilt Category Labels for Readability</span>
        </div>
      </div>

      {/* 3. Interactive Feature Tabs */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-inner">
        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-900/50 overflow-x-auto">
          <button
            onClick={() => setActiveTab('default_violin')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'default_violin'
                ? 'border-b-2 border-emerald-500 text-emerald-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Layers size={14} /> 1. Ordered Categories &amp; Default (Ex 1)
          </button>
          <button
            onClick={() => setActiveTab('clean_violin')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'clean_violin'
                ? 'border-b-2 border-cyan-500 text-cyan-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <SlidersHorizontal size={14} /> 2. Uniform Color &amp; inner=None (Ex 2)
          </button>
          <button
            onClick={() => setActiveTab('horizontal')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'horizontal'
                ? 'border-b-2 border-purple-500 text-purple-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <ArrowLeftRight size={14} /> 3. Horizontal Orientation
          </button>
        </div>

        {/* Tab Content Areas */}
        <div className="p-5 min-h-[380px]">

          {/* TAB 1: EXAMPLE 1 */}
          {activeTab === 'default_violin' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>Example 1:</strong> Convert <code className="text-emerald-300">VClass</code> from a plain object column into an <strong>ordered categorical</strong> type using <code className="text-emerald-300">pd.api.types.CategoricalDtype()</code> so vehicle sizes appear logically from smallest to largest, then plot <code className="text-emerald-300">comb</code> (fuel efficiency) with <code className="text-emerald-300">sb.violinplot()</code>.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-emerald-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Reading the Interior:</strong> By default, each violin contains a miniature black <strong>box plot</strong> with a white dot marking the median, surrounded by mirrored KDE curves showing where values are most concentrated.
                </p>
              </div>

              <RunnablePythonCode
                code={`import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sb

fuel_econ = pd.read_csv('fuel-econ.csv')

# Define logical size order for vehicle classes
sedan_classes = [
    'Minicompact Cars', 'Subcompact Cars', 'Compact Cars',
    'Midsize Cars', 'Large Cars'
]

# Convert 'VClass' into an ordered categorical dtype
vclasses = pd.api.types.CategoricalDtype(ordered=True, categories=sedan_classes)
fuel_econ['VClass'] = fuel_econ['VClass'].astype(vclasses)

# Plot default violin plot and rotate x-axis labels
sb.violinplot(data=fuel_econ, x='VClass', y='comb', palette='Set2')
plt.xticks(rotation=15)
plt.show()`}
                output={`[Vertical Violin Plot: 'VClass' (Minicompact -> Large Cars) vs. 'comb' (mpg)]
- Each vehicle class rendered in a distinct Set2 palette color with an interior miniature box plot.
- X-axis labels rotated 15 degrees to prevent overlap.`}
              />
            </div>
          )}

          {/* TAB 2: EXAMPLE 2 */}
          {activeTab === 'clean_violin' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>Example 2:</strong> When color doesn&apos;t encode an extra variable, apply a single uniform <code className="text-cyan-300">base_color</code>. Use the <code className="text-cyan-300">inner</code> parameter (<code className="text-cyan-300">&apos;box&apos;</code>, <code className="text-cyan-300">&apos;quartile&apos;</code>, <code className="text-cyan-300">&apos;point&apos;</code>, <code className="text-cyan-300">&apos;stick&apos;</code>, or <code className="text-cyan-300">None</code>) to control or remove the interior markers.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-cyan-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Simplifying the Visual:</strong> Setting <code className="text-cyan-300">inner=None</code> strips out the miniature box plots so the viewer focuses purely on comparing the distribution shapes across vehicle classes.
                </p>
              </div>

              <RunnablePythonCode
                code={`base_color = sb.color_palette()[0]

# inner options: {"box", "quartile", "point", "stick", None}
sb.violinplot(
    data=fuel_econ,
    x='VClass',
    y='comb',
    color=base_color,
    inner=None
)
plt.xticks(rotation=15)
plt.show()`}
                output={`[Clean Vertical Violin Plot: Uniform Blue, inner=None]
- Five solid blue mirrored KDE curves ordered from Minicompact Cars to Large Cars.
- No interior box plots or datapoints drawn inside the curves.`}
              />
            </div>
          )}

          {/* TAB 3: HORIZONTAL VARIATION */}
          {activeTab === 'horizontal' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>Additional Variation:</strong> Swap <code className="text-purple-300">x</code> and <code className="text-purple-300">y</code> (<code className="text-purple-300">y=&apos;VClass&apos;, x=&apos;comb&apos;</code>) to render horizontal violins—keeping long category names completely horizontal without needing <code className="text-purple-300">plt.xticks(rotation=15)</code>.
              </p>

              <div className="flex items-start gap-3 p-3 bg-amber-950/20 border border-amber-500/30 rounded">
                <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>Watch Out (Numeric-vs-Numeric Orientation):</strong> Seaborn infers orientation automatically when one column is categorical. If <em>both</em> variables are numeric (e.g., a discrete integer category on one axis), explicitly pass <code className="text-amber-300">orient=&apos;h&apos;</code> or <code className="text-amber-300">orient=&apos;v&apos;</code>.
                </p>
              </div>

              <RunnablePythonCode
                code={`base_color = sb.color_palette()[0]

# Swap x and y for a horizontal violin plot
sb.violinplot(
    data=fuel_econ,
    y='VClass',
    x='comb',
    color=base_color,
    inner=None
)
plt.show()`}
                output={`[Horizontal Violin Plot: 'VClass' on Y-axis vs. 'comb' (mpg) on X-axis]
- Category labels sit cleanly on the left y-axis without rotation.
- Horizontal KDE curves make comparing fuel efficiency shifts across classes effortless.`}
              />
            </div>
          )}

        </div>
      </div>
    </div>
  );
}