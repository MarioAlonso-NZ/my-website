'use client';

import React, { useState } from 'react';
import { AlignJustify, LayoutGrid, SlidersHorizontal, Info, AlertTriangle } from 'lucide-react';
import RunnablePythonCode from '@/app/components/RunnablePythonCode';

export default function RugAndStripPlots() {
  const [activeTab, setActiveTab] = useState<'rug_joint' | 'strip_violin' | 'when_to_use'>('rug_joint');

  return (
    <div className="space-y-8 text-slate-300 text-sm leading-relaxed">

      {/* 1. Header */}
      <div className="space-y-2 pb-2 border-b border-slate-800/60">
        <div className="flex items-center gap-2 text-white">
          <AlignJustify className="text-emerald-400" size={18} />
          <h3 className="font-bold text-base">
            Extra: Rug and Strip Plots
          </h3>
        </div>
        <p className="text-xs text-slate-400">
          Compact supporting plots for individual observations: adding marginal <strong>rug plots</strong> alongside scatterplots with <code className="text-emerald-300">sb.JointGrid()</code> and <code className="text-emerald-300">sb.rugplot()</code>, and plotting unjittered points on a categorical axis with <code className="text-emerald-300">sb.stripplot()</code> or <code className="text-emerald-300">violinplot(..., inner=&apos;stick&apos;)</code>.
        </p>
      </div>

      {/* 2. Quick Recall Reference Strip (Shorthand -> Full Name) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-emerald-400 font-mono text-xs font-bold block">sb.JointGrid()</span>
          <span className="text-[11px] text-slate-400">Bivariate Plot + Marginal Axes</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-cyan-400 font-mono text-xs font-bold block">sb.rugplot(height=0.25)</span>
          <span className="text-[11px] text-slate-400">Tick Marks Along Marginal Axis</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-purple-400 font-mono text-xs font-bold block">sb.stripplot(jitter=False)</span>
          <span className="text-[11px] text-slate-400">Unjittered Categorical Point Strip</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-amber-400 font-mono text-xs font-bold block">inner=&apos;stick&apos; / &apos;point&apos;</span>
          <span className="text-[11px] text-slate-400">Draw Individual Observations in Violin</span>
        </div>
      </div>

      {/* 3. Interactive Feature Tabs */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-inner">
        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-900/50 overflow-x-auto">
          <button
            onClick={() => setActiveTab('rug_joint')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'rug_joint'
                ? 'border-b-2 border-emerald-500 text-emerald-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <LayoutGrid size={14} /> 1. JointGrid &amp; Rug Plots
          </button>
          <button
            onClick={() => setActiveTab('strip_violin')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'strip_violin'
                ? 'border-b-2 border-cyan-500 text-cyan-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <SlidersHorizontal size={14} /> 2. Strip Plot &amp; Violin Stick
          </button>
          <button
            onClick={() => setActiveTab('when_to_use')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'when_to_use'
                ? 'border-b-2 border-purple-500 text-purple-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Info size={14} /> 3. When to Use &amp; Caveats
          </button>
        </div>

        {/* Tab Content Areas */}
        <div className="p-5 min-h-[380px]">

          {/* TAB 1: JOINTGRID & RUG PLOTS */}
          {activeTab === 'rug_joint' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                A <strong>marginal distribution</strong> is the univariate distribution of a single variable ignoring all other variables. A <strong>rug plot</strong> draws one tick mark per observation along an axis. Pair <code className="text-emerald-300">sb.JointGrid()</code> with <code className="text-emerald-300">plot_joint()</code> for the main scatterplot and <code className="text-emerald-300">plot_marginals()</code> for the two marginal rug plots.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-emerald-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Controlling Tick Height:</strong> Passing <code className="text-emerald-300">height=0.25</code> into <code className="text-emerald-300">g.plot_marginals(sb.rugplot, height=0.25)</code> sets each rug tick to 25% of the marginal axis height—keeping the margins compact and clean.
                </p>
              </div>

              <RunnablePythonCode
                code={`import matplotlib.pyplot as plt
import seaborn as sb

# Initialize JointGrid for two numeric variables
g = sb.JointGrid(data=df, x='num_var1', y='num_var2')

# Main central plot: bivariate scatterplot
g.plot_joint(plt.scatter)

# Top and right marginal plots: compact rug ticks (25% of marginal axis)
g.plot_marginals(sb.rugplot, height=0.25)
plt.show()`}
                output={`[JointGrid: Scatterplot ('num_var1' vs 'num_var2') with Marginal Rug Plots]
- Center: Bivariate scatterplot of num_var1 (10–35) vs num_var2 (0–400).
- Top & Right Margins: Compact blue tick marks marking every individual observation along each axis.`}
              />
            </div>
          )}

          {/* TAB 2: STRIP PLOT & VIOLIN STICK */}
          {activeTab === 'strip_violin' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                A <strong>strip plot</strong> is like a swarm plot without dodging or jittering—points sit directly on the categorical axis line. You can also embed a strip-like view inside a violin plot using <code className="text-cyan-300">inner=&apos;stick&apos;</code> (lines) or <code className="text-cyan-300">inner=&apos;point&apos;</code> (dots).
              </p>

              <div className="flex items-start gap-3 p-3 bg-amber-950/20 border border-amber-500/30 rounded">
                <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>Watch Out (Default Jitter in <code className="text-amber-300">stripplot</code>):</strong> <code className="text-amber-300">sb.stripplot()</code> applies random jitter by default. Explicitly pass <code className="text-amber-300">jitter=False</code> when you want points aligned cleanly along each category line.
                </p>
              </div>

              <RunnablePythonCode
                code={`plt.figure(figsize=[10, 5])
base_color = sb.color_palette()[0]

# Left plot: unjittered horizontal strip plot
plt.subplot(1, 2, 1)
ax1 = sb.stripplot(
    data=df,
    x='num_var',
    y='cat_var',
    color=base_color,
    jitter=False
)

# Right plot: violin plot with inner strip plot rendered as lines ('stick')
plt.subplot(1, 2, 2)
sb.violinplot(
    data=df,
    x='num_var',
    y='cat_var',
    color=base_color,
    inner='stick'
)
plt.show()`}
                output={`[Side-by-Side Comparison (figsize=[10, 5])]
- Left (Strip Plot): Individual blue dots aligned straight along each category (Alpha, Beta, Gamma, Delta).
- Right (Violin + inner='stick'): Smooth KDE curves with vertical interior lines marking every observation.`}
              />
            </div>
          )}

          {/* TAB 3: WHEN TO USE & CAVEATS */}
          {activeTab === 'when_to_use' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Rug and strip plots work best as <strong>supporting visuals</strong> rather than primary standalone charts:
              </p>

              <ul className="space-y-2 text-xs text-slate-300 list-disc pl-5">
                <li>
                  <strong>Rug Plot Trade-Off:</strong> Much more compact than a marginal histogram, but harder to read exact distribution shape—switch to marginal histograms or KDE curves whenever the dataset is large or dense.
                </li>
                <li>
                  <strong>Strip Plot Trade-Off:</strong> Shows exact individual values without horizontal distortion, but overlapping points stack on top of one another on dense datasets.
                </li>
                <li>
                  <strong>Violin + <code className="text-purple-300">inner=&apos;stick&apos;</code>:</strong> Great middle ground for small-to-moderate datasets—you get both the smooth overall density curve and the exact positions of every individual observation.
                </li>
              </ul>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-purple-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Quick Rule:</strong> Use rug plots and <code className="text-purple-300">inner=&apos;stick&apos;</code> to add concrete data-point context to scatterplots or violin plots when sample sizes are modest.
                </p>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}