'use client';

import React, { useState } from 'react';
import { ScatterChart, Columns3, Scale, Info, AlertTriangle } from 'lucide-react';
import RunnablePythonCode from '@/app/components/RunnablePythonCode';

export default function SwarmPlots() {
  const [activeTab, setActiveTab] = useState<'concept' | 'comparison' | 'tradeoffs'>('concept');

  return (
    <div className="space-y-8 text-slate-300 text-sm leading-relaxed">

      {/* 1. Header */}
      <div className="space-y-2 pb-2 border-b border-slate-800/60">
        <div className="flex items-center gap-2 text-white">
          <ScatterChart className="text-emerald-400" size={18} />
          <h3 className="font-bold text-base">
            Extra: Swarm Plots (Non-Overlapping Categorical Scatter)
          </h3>
        </div>
        <p className="text-xs text-slate-400">
          An alternative to violin and box plots for <strong>numeric vs. categorical</strong> data: <code className="text-emerald-300">sb.swarmplot()</code> plots every individual observation as close to its true value as possible <em>without allowing any overlap</em>.
        </p>
      </div>

      {/* 2. Quick Recall Reference Strip (Shorthand -> Full Name) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-emerald-400 font-mono text-xs font-bold block">sb.swarmplot()</span>
          <span className="text-[11px] text-slate-400">Seaborn Non-Overlapping Point Plot</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-cyan-400 font-mono text-xs font-bold block">ax1.get_ylim()</span>
          <span className="text-[11px] text-slate-400">Sync Y-Limits Across Subplots</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-purple-400 font-mono text-xs font-bold block">No Random Jitter</span>
          <span className="text-[11px] text-slate-400">Deterministic Non-Overlap Placement</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-amber-400 font-mono text-xs font-bold block">Small / Moderate N</span>
          <span className="text-[11px] text-slate-400">Ideal Dataset Size Constraint</span>
        </div>
      </div>

      {/* 3. Interactive Feature Tabs */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-inner">
        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-900/50 overflow-x-auto">
          <button
            onClick={() => setActiveTab('concept')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'concept'
                ? 'border-b-2 border-emerald-500 text-emerald-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <ScatterChart size={14} /> 1. How Swarm Plots Work
          </button>
          <button
            onClick={() => setActiveTab('comparison')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'comparison'
                ? 'border-b-2 border-cyan-500 text-cyan-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Columns3 size={14} /> 2. Violin vs. Box vs. Swarm
          </button>
          <button
            onClick={() => setActiveTab('tradeoffs')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'tradeoffs'
                ? 'border-b-2 border-purple-500 text-purple-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Scale size={14} /> 3. Pros, Cons &amp; When to Use
          </button>
        </div>

        {/* Tab Content Areas */}
        <div className="p-5 min-h-[380px]">

          {/* TAB 1: CONCEPT */}
          {activeTab === 'concept' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Like a scatterplot, a <strong>swarm plot</strong> draws every single data point according to its categorical (<code className="text-emerald-300">x</code>) and numeric (<code className="text-emerald-300">y</code>) values. Instead of randomly jittering overlapping points, <code className="text-emerald-300">sb.swarmplot()</code> pushes points outward horizontally just enough to prevent any overlap—naturally tracing out the shape of each group&apos;s distribution.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-emerald-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Drop-In Syntax:</strong> <code className="text-emerald-300">sb.swarmplot()</code> shares the exact same <code className="text-emerald-300">data</code>, <code className="text-emerald-300">x</code>, <code className="text-emerald-300">y</code>, and <code className="text-emerald-300">color</code> signature as <code className="text-emerald-300">sb.violinplot()</code> and <code className="text-emerald-300">sb.boxplot()</code>.
                </p>
              </div>

              <RunnablePythonCode
                code={`import matplotlib.pyplot as plt
import seaborn as sb

base_color = sb.color_palette()[0]

# Plot every individual observation without overlap
sb.swarmplot(data=df, x='cat_var', y='num_var', color=base_color)
plt.show()`}
                output={`[Swarm Plot: 'cat_var' (Alpha, Beta, Gamma, Delta) vs. 'num_var']
- Individual blue dots fan out horizontally in dense regions with zero overlap.
- Both distribution shape and relative group sample size are visible at a glance.`}
              />
            </div>
          )}

          {/* TAB 2: 3-WAY COMPARISON */}
          {activeTab === 'comparison' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Place a <strong>violin plot</strong>, <strong>box plot</strong>, and <strong>swarm plot</strong> side-by-side in a 1&times;3 grid, syncing the y-axis limits with <code className="text-cyan-300">plt.ylim(ax1.get_ylim())</code> so all three representations align directly.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-cyan-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>What Stands Out:</strong> Notice how the swarm plot eliminates the artificial smoothed tails extending past the true min/max in the violin plot, while also revealing that some categories contain far fewer observations than others.
                </p>
              </div>

              <RunnablePythonCode
                code={`plt.figure(figsize=[12, 5])
base_color = sb.color_palette()[0]

# Left plot: violin plot (density curves)
plt.subplot(1, 3, 1)
ax1 = sb.violinplot(data=df, x='cat_var', y='num_var', color=base_color)

# Center plot: box plot (quantiles + whiskers)
plt.subplot(1, 3, 2)
sb.boxplot(data=df, x='cat_var', y='num_var', color=base_color)
plt.ylim(ax1.get_ylim())  # match y-axis limits to left plot

# Right plot: swarm plot (every non-overlapping point)
plt.subplot(1, 3, 3)
sb.swarmplot(data=df, x='cat_var', y='num_var', color=base_color)
plt.ylim(ax1.get_ylim())  # match y-axis limits to left plot

plt.show()`}
                output={`[1x3 Side-by-Side Comparison (figsize=[12, 5])]
- Left (Violin): Smooth KDE curves with interior box plots and extended tails.
- Center (Box): Compact five-number summaries with synchronized y-axis limits.
- Right (Swarm): Concrete individual points revealing exact data bounds and group frequencies.`}
              />
            </div>
          )}

          {/* TAB 3: PROS, CONS & WHEN TO USE */}
          {activeTab === 'tradeoffs' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Use your univariate findings (especially dataset size) to decide whether a swarm plot is the right fit:
              </p>

              <ul className="space-y-2 text-xs text-slate-300 list-disc pl-5">
                <li>
                  <strong>Advantage — Group Frequency Visibility:</strong> Because every point is drawn, you can immediately compare sample sizes across categories (unlike normalized violin or box plots).
                </li>
                <li>
                  <strong>Advantage — Concrete Data Bounds:</strong> Shows exactly where real observations lie, avoiding the misleadingly long KDE tails that violin plots can create.
                </li>
                <li>
                  <strong>Limitation — Small to Moderate Data Only:</strong> With large datasets, preventing overlap causes heavy horizontal distortion, requires excessive plot width, and turns individual points into visual noise that obscures key signals.
                </li>
              </ul>

              <div className="flex items-start gap-3 p-3 bg-amber-950/20 border border-amber-500/30 rounded">
                <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>Rule of Thumb:</strong> Reach for <code className="text-amber-300">sb.swarmplot()</code> on small-to-moderate datasets where individual points add clarity; switch to <code className="text-amber-300">sb.violinplot()</code> or <code className="text-amber-300">sb.boxplot()</code> as soon as points start crowding or overflowing horizontally.
                </p>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}