'use client';

import React, { useState } from 'react';
import { Columns2, BarChart3, ArrowLeftRight, Activity, Info, AlertTriangle } from 'lucide-react';
import RunnablePythonCode from '@/app/components/RunnablePythonCode';

export default function BoxPlots() {
  const [activeTab, setActiveTab] = useState<'violin_vs_box' | 'anatomy' | 'horizontal' | 'quartile_violin'>('violin_vs_box');

  return (
    <div className="space-y-8 text-slate-300 text-sm leading-relaxed">

      {/* 1. Header */}
      <div className="space-y-2 pb-2 border-b border-slate-800/60">
        <div className="flex items-center gap-2 text-white">
          <BarChart3 className="text-emerald-400" size={18} />
          <h3 className="font-bold text-base">
            Box Plots (Quantitative vs. Qualitative)
          </h3>
        </div>
        <p className="text-xs text-slate-400">
          Summarizing numeric distributions across categorical levels using <strong>descriptive statistics</strong> (median, quartiles, IQR, whiskers, and outliers) with <code className="text-emerald-300">sb.boxplot()</code>, and syncing subplot scales via <code className="text-emerald-300">ax1.get_ylim()</code>.
        </p>
      </div>

      {/* 2. Quick Recall Reference Strip (Shorthand -> Full Name) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-emerald-400 font-mono text-xs font-bold block">sb.boxplot()</span>
          <span className="text-[11px] text-slate-400">Seaborn Five-Number Summary Plot</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-cyan-400 font-mono text-xs font-bold block">ax1.get_ylim()</span>
          <span className="text-[11px] text-slate-400">Read Y-Axis Limits from Axes Object</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-purple-400 font-mono text-xs font-bold block">IQR (Q3 - Q1)</span>
          <span className="text-[11px] text-slate-400">Interquartile Range (Box Height)</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-amber-400 font-mono text-xs font-bold block">inner=&apos;quartile&apos;</span>
          <span className="text-[11px] text-slate-400">Draw Q1, Median, Q3 Lines in Violin</span>
        </div>
      </div>

      {/* 3. Interactive Feature Tabs */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-inner">
        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-900/50 overflow-x-auto">
          <button
            onClick={() => setActiveTab('violin_vs_box')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'violin_vs_box'
                ? 'border-b-2 border-emerald-500 text-emerald-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Columns2 size={14} /> 1. Violin vs. Box Plot (Ex 1)
          </button>
          <button
            onClick={() => setActiveTab('anatomy')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'anatomy'
                ? 'border-b-2 border-cyan-500 text-cyan-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <BarChart3 size={14} /> 2. Anatomy &amp; Trade-offs
          </button>
          <button
            onClick={() => setActiveTab('horizontal')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'horizontal'
                ? 'border-b-2 border-purple-500 text-purple-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <ArrowLeftRight size={14} /> 3. Horizontal Box Plot (Ex 2)
          </button>
          <button
            onClick={() => setActiveTab('quartile_violin')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'quartile_violin'
                ? 'border-b-2 border-amber-500 text-amber-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Activity size={14} /> 4. Quartile Violin (Ex 3)
          </button>
        </div>

        {/* Tab Content Areas */}
        <div className="p-5 min-h-[380px]">

          {/* TAB 1: EXAMPLE 1 - VIOLIN VS BOX PLOT */}
          {activeTab === 'violin_vs_box' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>Example 1:</strong> Place a violin plot and a box plot side-by-side to compare how they summarize <code className="text-emerald-300">comb</code> across ordered <code className="text-emerald-300">VClass</code> categories. Capture the left subplot&apos;s Axes object (<code className="text-emerald-300">ax1</code>) and pass <code className="text-emerald-300">ax1.get_ylim()</code> into <code className="text-emerald-300">plt.ylim()</code> so both plots share the exact same vertical scale.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-emerald-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Why Match Y-Limits?</strong> Violin plots extend slightly past the data min/max due to KDE smoothing tails. Matching limits with <code className="text-emerald-300">plt.ylim(ax1.get_ylim())</code> ensures a fair, aligned visual comparison.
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

# TWO PLOTS IN ONE FIGURE
plt.figure(figsize=[16, 5])
base_color = sb.color_palette()[0]

# LEFT plot: violin plot (store Axes object in ax1)
plt.subplot(1, 2, 1)
ax1 = sb.violinplot(data=fuel_econ, x='VClass', y='comb', color=base_color, inner='quartile')
plt.xticks(rotation=15)

# RIGHT plot: box plot with synchronized y-axis limits
plt.subplot(1, 2, 2)
sb.boxplot(data=fuel_econ, x='VClass', y='comb', color=base_color)
plt.xticks(rotation=15)
plt.ylim(ax1.get_ylim())

plt.show()`}
                output={`[Side-by-Side Comparison (figsize=[16, 5])]
- Left: Uniform blue violin plot with interior dashed quartile lines.
- Right: Uniform blue box plot with matching y-axis limits, showing boxes, whiskers, and outlier dots.`}
              />
            </div>
          )}

          {/* TAB 2: ANATOMY & TRADE-OFFS */}
          {activeTab === 'anatomy' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                A box plot leans heavily on <strong>summarization</strong>, reporting five key descriptive statistics plus outliers for each category:
              </p>

              <ul className="space-y-2 text-xs text-slate-300 list-disc pl-5">
                <li>
                  <strong>Central Line:</strong> The <strong>median</strong> (Q2, 50th percentile) of the distribution.
                </li>
                <li>
                  <strong>Box Top &amp; Bottom:</strong> The <strong>third quartile (Q3, 75%)</strong> and <strong>first quartile (Q1, 25%)</strong>. The height of the box equals the <strong>Interquartile Range (IQR = Q3 &minus; Q1)</strong>.
                </li>
                <li>
                  <strong>Whiskers:</strong> Extend from Q1 and Q3 to the minimum/maximum non-outlier values, capped by default at <strong>1.5 &times; IQR</strong>.
                </li>
                <li>
                  <strong>Individual Points Beyond Whiskers:</strong> <strong>Outliers</strong> located more than 1.5 &times; IQR below Q1 or above Q3.
                </li>
              </ul>

              <div className="flex items-start gap-3 p-3 bg-amber-950/20 border border-amber-500/30 rounded">
                <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>Box Plot vs. Violin Plot:</strong> Box plots are cleaner and easier for comparing medians across <em>many groups</em> or in <em>explanatory</em> visuals. However, they hide nuanced distribution shapes like <strong>bimodality</strong>—making violin plots stronger for initial <em>exploration</em>.
                </p>
              </div>
            </div>
          )}

          {/* TAB 3: EXAMPLE 2 - HORIZONTAL BOX PLOT */}
          {activeTab === 'horizontal' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>Example 2:</strong> Just like <code className="text-purple-300">sb.violinplot()</code>, swapping <code className="text-purple-300">x</code> and <code className="text-purple-300">y</code> in <code className="text-purple-300">sb.boxplot()</code> renders a <strong>horizontal box plot</strong>, keeping long category names readable without rotation.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-purple-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Readability Tip:</strong> Horizontal box plots work especially well when comparing 6+ categories or when category names are multi-word strings like <code className="text-purple-300">&apos;Minicompact Cars&apos;</code>.
                </p>
              </div>

              <RunnablePythonCode
                code={`base_color = sb.color_palette()[0]

# Swap x and y for a horizontal box plot
sb.boxplot(data=fuel_econ, y='VClass', x='comb', color=base_color)
plt.xlabel('Combined Fuel Eff. (mpg)')
plt.ylabel('Vehicle Class')
plt.show()`}
                output={`[Horizontal Box Plot: 'VClass' on Y-axis vs. 'comb' (mpg) on X-axis]
- Five horizontal blue boxes ordered top-to-bottom from Minicompact Cars to Large Cars.
- Whiskers and individual outlier points extend horizontally along the mpg axis.`}
              />
            </div>
          )}

          {/* TAB 4: EXAMPLE 3 - QUARTILE VIOLIN */}
          {activeTab === 'quartile_violin' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>Example 3:</strong> Beyond the default miniature box plot, <code className="text-amber-300">sb.violinplot()</code> accepts <code className="text-amber-300">inner=&apos;quartile&apos;</code> to draw three dashed horizontal lines across the full width of each violin for Q1, the median, and Q3.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Reading the Dashes:</strong> The line with <strong>thick/longer dashes</strong> marks the <strong>median</strong>, while the two lines with <strong>shorter dashes</strong> above and below mark the <strong>third (Q3)</strong> and <strong>first (Q1)</strong> quartiles.
                </p>
              </div>

              <RunnablePythonCode
                code={`base_color = sb.color_palette()[0]

# Plot violin with Q1, Median, and Q3 dashed lines inside each curve
sb.violinplot(
    data=fuel_econ,
    x='VClass',
    y='comb',
    color=base_color,
    inner='quartile'
)
plt.xticks(rotation=30)
plt.show()`}
                output={`[Violin Plot with inner='quartile' and 30-degree rotated labels]
- Combines full KDE distribution shape (including bimodality) with clear dashed Q1, Median, and Q3 markers.`}
              />
            </div>
          )}

        </div>
      </div>
    </div>
  );
}