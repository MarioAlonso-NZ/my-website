'use client';

import React, { useState } from 'react';
import { Layers, BarChart3, Percent, Scale, Info, AlertTriangle } from 'lucide-react';
import RunnablePythonCode from '@/app/components/RunnablePythonCode';

export default function StackedPlots() {
  const [activeTab, setActiveTab] = useState<'single_bar' | 'absolute' | 'relative' | 'tradeoffs'>('single_bar');

  return (
    <div className="space-y-8 text-slate-300 text-sm leading-relaxed">

      {/* 1. Header */}
      <div className="space-y-2 pb-2 border-b border-slate-800/60">
        <div className="flex items-center gap-2 text-white">
          <Layers className="text-emerald-400" size={18} />
          <h3 className="font-bold text-base">
            Extra: Stacked Plots (Absolute &amp; Relative Frequency)
          </h3>
        </div>
        <p className="text-xs text-slate-400">
          Building single and multi-category <strong>stacked bar charts</strong> by accumulating <code className="text-emerald-300">left</code> / <code className="text-emerald-300">bottom</code> baselines in Matplotlib (<code className="text-emerald-300">plt.barh()</code>, <code className="text-emerald-300">plt.bar()</code>), reversing legend order with <code className="text-emerald-300">reversed(artists)</code>, and weighing stacking against clustered bar charts.
        </p>
      </div>

      {/* 2. Quick Recall Reference Strip (Shorthand -> Full Name) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-emerald-400 font-mono text-xs font-bold block">plt.barh(left=baseline)</span>
          <span className="text-[11px] text-slate-400">Horizontal Single Stacked Bar</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-cyan-400 font-mono text-xs font-bold block">plt.bar(bottom=baselines)</span>
          <span className="text-[11px] text-slate-400">Vertical Multi-Group Stacked Bars</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-purple-400 font-mono text-xs font-bold block">reversed(artists)</span>
          <span className="text-[11px] text-slate-400">Match Legend Order to Visual Stack</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-amber-400 font-mono text-xs font-bold block">bbox_to_anchor=(1, 0.5)</span>
          <span className="text-[11px] text-slate-400">Anchor Legend Outside Right Edge</span>
        </div>
      </div>

      {/* 3. Interactive Feature Tabs */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-inner">
        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-900/50 overflow-x-auto">
          <button
            onClick={() => setActiveTab('single_bar')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'single_bar'
                ? 'border-b-2 border-emerald-500 text-emerald-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Layers size={14} /> 1. Single Bar vs. Pie
          </button>
          <button
            onClick={() => setActiveTab('absolute')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'absolute'
                ? 'border-b-2 border-cyan-500 text-cyan-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <BarChart3 size={14} /> 2. Absolute Frequency
          </button>
          <button
            onClick={() => setActiveTab('relative')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'relative'
                ? 'border-b-2 border-purple-500 text-purple-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Percent size={14} /> 3. Relative Frequency (100%)
          </button>
          <button
            onClick={() => setActiveTab('tradeoffs')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'tradeoffs'
                ? 'border-b-2 border-amber-500 text-amber-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Scale size={14} /> 4. Cautions &amp; Trade-Offs
          </button>
        </div>

        {/* Tab Content Areas */}
        <div className="p-5 min-h-[380px]">

          {/* TAB 1: SINGLE STACKED BAR VS PIE */}
          {activeTab === 'single_bar' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                A single stacked bar divides one full-count bar into colored category segments—conceptually identical to a pie chart, just using a rectangle instead of a circle. Build it by looping over <code className="text-emerald-300">sorted_counts</code> and advancing <code className="text-emerald-300">left=baseline</code> in <code className="text-emerald-300">plt.barh()</code>.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-emerald-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Arbitrary <code className="text-emerald-300">y=1</code>:</strong> Passing <code className="text-emerald-300">y=1</code> simply centers the single horizontal bar vertically, while <code className="text-emerald-300">plt.ylim([0, 2])</code> adds clean breathing room above and below.
                </p>
              </div>

              <RunnablePythonCode
                code={`import matplotlib.pyplot as plt

# Pre-processing: count and sort by frequency
sorted_counts = df['cat_var'].value_counts()

plt.figure(figsize=[12, 5])

# Left plot: pie chart
plt.subplot(1, 2, 1)
plt.pie(sorted_counts, labels=sorted_counts.index, startangle=90, counterclock=False)
plt.axis('square')

# Right plot: horizontally stacked bar
plt.subplot(1, 2, 2)
baseline = 0
for i in range(sorted_counts.shape[0]):
    plt.barh(y=1, width=sorted_counts.iloc[i], left=baseline)
    baseline += sorted_counts.iloc[i]

plt.legend(sorted_counts.index)
plt.ylim([0, 2])
plt.show()`}
                output={`[Side-by-Side Comparison (figsize=[12, 5])]
- Left: Pie chart of 4 categories (Alpha, Beta, Gamma, Delta).
- Right: Single horizontal stacked bar segmented by exact cumulative counts with a matching legend.`}
              />
            </div>
          )}

          {/* TAB 2: ABSOLUTE FREQUENCY STACKED BAR */}
          {activeTab === 'absolute' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                For two categorical variables, maintain a NumPy array of <code className="text-cyan-300">baselines = np.zeros(len(cat1_order))</code> and call <code className="text-cyan-300">plt.bar(..., bottom=baselines)</code> once per secondary category so each call maps 1:1 to a legend entry.
              </p>

              <div className="flex items-start gap-3 p-3 bg-amber-950/20 border border-amber-500/30 rounded">
                <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>Comparison Limitation:</strong> Absolute stacked bars make total counts per x-axis group (<code className="text-cyan-300">East &gt; South &gt; West &gt; North</code>) effortless to read, but you can only accurately compare the <em>bottom</em> category (<code className="text-cyan-300">Type X</code>) across groups. Upper segments float on shifting baselines.
                </p>
              </div>

              <RunnablePythonCode
                code={`import numpy as np
import seaborn as sb

cat1_order = ['East', 'South', 'West', 'North']
cat2_order = ['Type X', 'Type Y', 'Type Z', 'Type O']

plt.figure(figsize=[12, 5])

# Left plot: clustered bar chart (absolute counts)
plt.subplot(1, 2, 1)
sb.countplot(data=df, x='cat_var1', hue='cat_var2', order=cat1_order, hue_order=cat2_order)
plt.legend()

# Right plot: stacked bar chart (absolute counts)
plt.subplot(1, 2, 2)
baselines = np.zeros(len(cat1_order))
for i in range(len(cat2_order)):
    cat2 = cat2_order[i]
    inner_counts = df[df['cat_var2'] == cat2]['cat_var1'].value_counts()
    plt.bar(x=np.arange(len(cat1_order)), height=inner_counts[cat1_order], bottom=baselines)
    baselines += inner_counts[cat1_order]

plt.xticks(np.arange(len(cat1_order)), cat1_order)
plt.legend(cat2_order)
plt.show()`}
                output={`[Side-by-Side: Clustered vs. Absolute Stacked Bar Chart]
- Left (Clustered): Easy to compare individual Type counts across East, South, West, North.
- Right (Absolute Stacked): Clear total height per region, but legend order is inverted relative to the stack.`}
              />
            </div>
          )}

          {/* TAB 3: RELATIVE FREQUENCY STACKED BAR */}
          {activeTab === 'relative' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Divide each inner count by <code className="text-purple-300">cat1_counts</code> so every bar normalizes to a total height of <code className="text-purple-300">1.0</code>. Store each <code className="text-purple-300">plt.bar()</code> return value in <code className="text-purple-300">artists</code> and pass <code className="text-purple-300">reversed(artists), reversed(cat2_order)</code> to <code className="text-purple-300">plt.legend()</code> so the top legend item matches the top stacked segment.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-purple-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Legend Placement:</strong> <code className="text-purple-300">bbox_to_anchor=(1, 0.5)</code> anchors the legend box to the middle of the plot&apos;s right edge, and <code className="text-purple-300">loc=6</code> (&ldquo;center left&rdquo;) aligns the legend&apos;s left edge to that anchor so it sits cleanly outside the bars.
                </p>
              </div>

              <RunnablePythonCode
                code={`cat1_order = ['East', 'South', 'West', 'North']
cat2_order = ['Type X', 'Type Y', 'Type Z', 'Type O']

artists = []  # store references to bar containers
baselines = np.zeros(len(cat1_order))
cat1_counts = df['cat_var1'].value_counts()

for i in range(len(cat2_order)):
    cat2 = cat2_order[i]
    inner_counts = df[df['cat_var2'] == cat2]['cat_var1'].value_counts()
    inner_props = inner_counts / cat1_counts
    bars = plt.bar(
        x=np.arange(len(cat1_order)),
        height=inner_props[cat1_order],
        bottom=baselines
    )
    artists.append(bars)
    baselines += inner_props[cat1_order]

plt.xticks(np.arange(len(cat1_order)), cat1_order)
plt.legend(
    reversed(artists),
    reversed(cat2_order),
    framealpha=1,
    bbox_to_anchor=(1, 0.5),
    loc=6
)
plt.show()`}
                output={`[Normalized 100% Relative Frequency Stacked Bar Chart]
- All 4 bars scale to height 1.0, allowing direct comparison of both bottom ('Type X') and top ('Type O') proportions.
- Reversed legend sits outside the right edge matching top-to-bottom visual stack order (Type O -> Type X).`}
              />
            </div>
          )}

          {/* TAB 4: CAUTIONS & TRADE-OFFS */}
          {activeTab === 'tradeoffs' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Why clustered bar charts and line charts are usually preferred over stacked bar charts:
              </p>

              <ul className="space-y-2 text-xs text-slate-300 list-disc pl-5">
                <li>
                  <strong>Single Stacked Bar Rules (Same as Pie Chart):</strong> Only use when relative frequencies are meaningful, keep categories to &le; 5, and sort logically (by frequency or ordinal level).
                </li>
                <li>
                  <strong>The Middle-Segment Problem:</strong> Even in a 100% relative frequency stacked bar chart, while you can compare the bottom (<code className="text-amber-300">Type X</code>) and top (<code className="text-amber-300">Type O</code>) segments, middle segments (<code className="text-amber-300">Type Y</code>, <code className="text-amber-300">Type Z</code>) have no shared baseline and remain hard to compare accurately.
                </li>
                <li>
                  <strong>Absolute vs. Relative Trade-Off:</strong> Absolute stacked bars preserve group totals; relative stacked bars discard group totals in exchange for comparing top-and-bottom proportions.
                </li>
              </ul>

              <div className="flex items-start gap-3 p-3 bg-amber-950/20 border border-amber-500/30 rounded">
                <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>Quick Rule:</strong> Default to a <strong>clustered bar chart</strong> (or line chart) whenever comparing sub-category values across groups matters most—reserve stacked bars for cases where the <em>part-to-whole total</em> is the primary story.
                </p>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}