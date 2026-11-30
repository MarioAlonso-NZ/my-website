'use client';

import React, { useState } from 'react';
import { BarChart3, GitCommitHorizontal, Columns3, Info, AlertTriangle } from 'lucide-react';
import RunnablePythonCode from '@/app/components/RunnablePythonCode';

export default function AdaptationOfUnivariatePlots() {
  const [activeTab, setActiveTab] = useState<'barplot' | 'pointplot' | 'comparison'>('barplot');

  return (
    <div className="space-y-8 text-slate-300 text-sm leading-relaxed">

      {/* 1. Header */}
      <div className="space-y-2 pb-2 border-b border-slate-800/60">
        <div className="flex items-center gap-2 text-white">
          <BarChart3 className="text-emerald-400" size={18} />
          <h3 className="font-bold text-base">
            Adaptation of Univariate Plots (Bar &amp; Point Plots)
          </h3>
        </div>
        <p className="text-xs text-slate-400">
          Adapting univariate bar charts into bivariate plots where bar heights or markers encode the <strong>mean</strong> of a numeric variable across categories using <code className="text-emerald-300">sb.barplot()</code> and <code className="text-emerald-300">sb.pointplot()</code>, with modern Seaborn error-bar controls.
        </p>
      </div>

      {/* 2. Quick Recall Reference Strip (Shorthand -> Full Name) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-emerald-400 font-mono text-xs font-bold block">sb.barplot()</span>
          <span className="text-[11px] text-slate-400">Mean Bar Chart + Error Bars</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-cyan-400 font-mono text-xs font-bold block">sb.pointplot()</span>
          <span className="text-[11px] text-slate-400">Mean Point Markers (No 0 Baseline)</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-purple-400 font-mono text-xs font-bold block">errorbar=&apos;sd&apos;</span>
          <span className="text-[11px] text-slate-400">Standard Deviation Error Bars</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-amber-400 font-mono text-xs font-bold block">linestyles=&quot;&quot;</span>
          <span className="text-[11px] text-slate-400">Hide Connecting Line (Nominal Data)</span>
        </div>
      </div>

      {/* 3. Interactive Feature Tabs */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-inner">
        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-900/50 overflow-x-auto">
          <button
            onClick={() => setActiveTab('barplot')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'barplot'
                ? 'border-b-2 border-emerald-500 text-emerald-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <BarChart3 size={14} /> 1. Adapted Bar Charts (Ex 1)
          </button>
          <button
            onClick={() => setActiveTab('pointplot')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'pointplot'
                ? 'border-b-2 border-cyan-500 text-cyan-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <GitCommitHorizontal size={14} /> 2. Point Plots (Ex 2)
          </button>
          <button
            onClick={() => setActiveTab('comparison')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'comparison'
                ? 'border-b-2 border-purple-500 text-purple-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Columns3 size={14} /> 3. Comparing 3 Plots (Ex 3)
          </button>
        </div>

        {/* Tab Content Areas */}
        <div className="p-5 min-h-[380px]">

          {/* TAB 1: EXAMPLE 1 - ADAPTED BAR CHARTS */}
          {activeTab === 'barplot' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>Example 1:</strong> Instead of showing counts, <code className="text-emerald-300">sb.barplot()</code> sets each bar&apos;s height to the <strong>mean</strong> of the numeric variable (<code className="text-emerald-300">comb</code>) for each category (<code className="text-emerald-300">VClass</code>), with whiskers indicating uncertainty in the mean based on variance and sample size.
              </p>

              <div className="flex items-start gap-3 p-3 bg-amber-950/20 border border-amber-500/30 rounded">
                <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>Seaborn Deprecation Note:</strong> <code className="text-amber-300">errwidth=0</code> is deprecated—use <code className="text-amber-300">err_kws=&#123;&apos;linewidth&apos;: 0&#125;</code> to hide error bars. Likewise, <code className="text-amber-300">ci=&apos;sd&apos;</code> is deprecated—use <code className="text-amber-300">errorbar=&apos;sd&apos;</code> to show standard deviation.
                </p>
              </div>

              <RunnablePythonCode
                code={`import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sb

fuel_econ = pd.read_csv('fuel-econ.csv')
base_color = sb.color_palette()[0]

# Default barplot: bar height = mean, whiskers = 95% confidence interval
sb.barplot(data=fuel_econ, x='VClass', y='comb', color=base_color)
plt.xticks(rotation=15)
plt.ylabel('Avg. Combined Fuel Efficiency (mpg)')
plt.show()

# Hide error bars (modern Seaborn syntax)
sb.barplot(data=fuel_econ, x='VClass', y='comb', color=base_color, err_kws={'linewidth': 0})

# Show standard deviation instead of confidence interval
sb.barplot(data=fuel_econ, x='VClass', y='comb', color=base_color, errorbar='sd')
plt.show()`}
                output={`[Adapted Bar Chart: Mean 'comb' (mpg) across 'VClass' with Uniform Blue Bars]
- Bar heights represent the average combined fuel efficiency for each vehicle class.
- Whiskers at the top of each bar indicate uncertainty (95% CI by default, or SD with errorbar='sd').`}
              />
            </div>
          )}

          {/* TAB 2: EXAMPLE 2 - POINT PLOTS */}
          {activeTab === 'pointplot' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>Example 2:</strong> Use <code className="text-cyan-300">sb.pointplot()</code> to plot category averages as points rather than full bars—ideal when anchoring bars to a <strong>0 baseline</strong> isn&apos;t meaningful or would be visually misleading.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-cyan-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Nominal vs. Ordinal &amp; Binary Data:</strong> By default, <code className="text-cyan-300">pointplot()</code> connects points with a line (great for <em>ordinal</em> categories, but pass <code className="text-cyan-300">linestyles=&quot;&quot;</code> for <em>nominal</em> data). Adapted bar/point plots are also the best choice when the numeric variable is <strong>binary (0 or 1)</strong>, where box and violin plots aren&apos;t informative.
                </p>
              </div>

              <RunnablePythonCode
                code={`base_color = sb.color_palette()[0]

# Plot category means as points with standard deviation whiskers and no connecting line
sb.pointplot(
    data=fuel_econ,
    x='VClass',
    y='comb',
    color=base_color,
    errorbar='sd',
    linestyles=""
)
plt.xticks(rotation=15)
plt.ylabel('Avg. Combined Fuel Efficiency (mpg)')
plt.show()`}
                output={`[Point Plot: Mean 'comb' (mpg) across 'VClass' with SD Error Bars]
- Blue circular markers show the mean for each class with vertical SD bars.
- Connecting lines removed via linestyles=""; y-axis zooms cleanly around the data range (no forced 0 baseline).`}
              />
            </div>
          )}

          {/* TAB 3: EXAMPLE 3 - COMPARING 3 PLOT TYPES */}
          {activeTab === 'comparison' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>Example 3:</strong> Place a <strong>violin plot</strong>, <strong>box plot</strong>, and <strong>adapted bar chart</strong> side-by-side in a 1&times;3 grid to see how each trades off distribution detail against summary simplicity.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-purple-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Did You Know?</strong> Matplotlib&apos;s <code className="text-purple-300">plt.hist()</code> can also be adapted so bar heights represent a value other than raw counts by passing the <code className="text-purple-300">weights</code> argument.
                </p>
              </div>

              <RunnablePythonCode
                code={`plt.figure(figsize=[20, 5])
base_color = sb.color_palette()[0]

# Left plot: violin plot (full distribution shape)
plt.subplot(1, 3, 1)
sb.violinplot(data=fuel_econ, x='VClass', y='comb', inner=None, color=base_color)
plt.xticks(rotation=45)

# Center plot: box plot (median, quartiles, IQR, outliers)
plt.subplot(1, 3, 2)
sb.boxplot(data=fuel_econ, x='VClass', y='comb', color=base_color)
plt.xticks(rotation=45)

# Right plot: adapted bar chart (mean + confidence interval)
plt.subplot(1, 3, 3)
sb.barplot(data=fuel_econ, x='VClass', y='comb', color=base_color)
plt.xticks(rotation=45)

plt.show()`}
                output={`[1x3 Side-by-Side Comparison (figsize=[20, 5])]
- Left (Violin): Shows full KDE shape and multi-modality for each VClass.
- Center (Box): Summarizes medians, quartiles, whiskers, and outliers.
- Right (Adapted Bar): Focuses strictly on the mean fuel efficiency and its uncertainty.`}
              />
            </div>
          )}

        </div>
      </div>
    </div>
  );
}