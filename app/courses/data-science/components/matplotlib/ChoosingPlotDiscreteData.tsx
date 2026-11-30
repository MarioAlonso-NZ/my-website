'use client';

import React, { useState } from 'react';
import { Dices, MoveHorizontal, Columns3, AlertOctagon, Info, AlertTriangle } from 'lucide-react';
import RunnablePythonCode from '@/app/components/RunnablePythonCode';

export default function ChoosingPlotDiscreteData() {
  const [activeTab, setActiveTab] = useState<'ambiguity' | 'shift_edges' | 'rwidth' | 'cautions'>('ambiguity');

  return (
    <div className="space-y-8 text-slate-300 text-sm leading-relaxed">

      {/* 1. Header */}
      <div className="space-y-2 pb-2 border-b border-slate-800/60">
        <div className="flex items-center gap-2 text-white">
          <Dices className="text-emerald-400" size={18} />
          <h3 className="font-bold text-base">
            Choosing a Plot for Discrete Data
          </h3>
        </div>
        <p className="text-xs text-slate-400">
          Deciding between histograms and bar charts for <strong>discrete quantitative variables</strong>: removing bin-edge ambiguity by shifting edges by <code className="text-emerald-300">0.5</code>, adding bar gaps with <code className="text-emerald-300">rwidth</code>, and avoiding <code className="text-emerald-300">sb.countplot()</code> spacing traps.
        </p>
      </div>

      {/* 2. Quick Recall Reference Strip (Shorthand -> Full Name) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-emerald-400 font-mono text-xs font-bold block">np.arange(1.5, 13.5, 1)</span>
          <span className="text-[11px] text-slate-400">Half-Unit Shifted Bin Edges</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-cyan-400 font-mono text-xs font-bold block">+ 1.1</span>
          <span className="text-[11px] text-slate-400">Extra Rightmost Bin for Max Integer</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-purple-400 font-mono text-xs font-bold block">rwidth=0.7</span>
          <span className="text-[11px] text-slate-400">Relative Bar Width (70% Bar, 30% Gap)</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-amber-400 font-mono text-xs font-bold block">plt.xticks()</span>
          <span className="text-[11px] text-slate-400">Center Tick Marks on Integer Values</span>
        </div>
      </div>

      {/* 3. Interactive Feature Tabs */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-inner">
        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-900/50 overflow-x-auto">
          <button
            onClick={() => setActiveTab('ambiguity')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'ambiguity'
                ? 'border-b-2 border-emerald-500 text-emerald-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Dices size={14} /> 1. Discrete Data &amp; Ambiguity
          </button>
          <button
            onClick={() => setActiveTab('shift_edges')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'shift_edges'
                ? 'border-b-2 border-cyan-500 text-cyan-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <MoveHorizontal size={14} /> 2. Shifting Bin Edges
          </button>
          <button
            onClick={() => setActiveTab('rwidth')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'rwidth'
                ? 'border-b-2 border-purple-500 text-purple-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Columns3 size={14} /> 3. Bar Gaps (rwidth)
          </button>
          <button
            onClick={() => setActiveTab('cautions')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'cautions'
                ? 'border-b-2 border-amber-500 text-amber-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <AlertOctagon size={14} /> 4. Cautions &amp; Pitfalls
          </button>
        </div>

        {/* Tab Content Areas */}
        <div className="p-5 min-h-[380px]">

          {/* TAB 1: DISCRETE DATA & AMBIGUITY */}
          {activeTab === 'ambiguity' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                A <strong>discrete quantitative variable</strong> takes countable, non-continuous numeric values (e.g., family size, sum of two die rolls). Histograms are the immediate choice, but placing bin edges directly on integer values creates visual ambiguity because readers may not realize values on a bin edge fall into the <strong>right</strong> bin (<code className="text-emerald-300">[left, right)</code>).
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-emerald-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Dataset Setup (<code className="text-emerald-300">die-rolls.csv</code>):</strong> 100 fair six-sided dice rolled across two trials (<code className="text-emerald-300">Trial 1</code>, <code className="text-emerald-300">Trial 2</code>), with <code className="text-emerald-300">Sum</code> ranging strictly over integers from <strong>2</strong> to <strong>12</strong>.
                </p>
              </div>

              <RunnablePythonCode
                code={`import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sb

die_rolls = pd.read_csv('die-rolls.csv')
print(die_rolls.head(5))`}
                output={`   Dice  Trial 1  Trial 2  Sum
0     1        4        1    5
1     2        4        5    9
2     3        2        6    8
3     4        6        3    9
4     5        3        6    9`}
              />
            </div>
          )}

          {/* TAB 2: SHIFTING BIN EDGES */}
          {activeTab === 'shift_edges' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>Example 1:</strong> Place bin edges <em>between</em> the discrete integer values (<code className="text-cyan-300">1.5, 2.5, ..., 12.5</code>) so each bar is centered directly over its integer tick mark.
              </p>

              <div className="flex items-start gap-3 p-3 bg-amber-950/20 border border-amber-500/30 rounded">
                <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>Why <code className="text-amber-300">+ 1.1</code> on the Left Plot?</strong> Because the rightmost bin includes its upper edge (<code className="text-amber-300">[11, 12]</code>), stopping at <code className="text-amber-300">12</code> would lump both <code className="text-amber-300">11</code> and <code className="text-amber-300">12</code> into the same final bar. Adding <code className="text-amber-300">1.1</code> appends an extra edge at <code className="text-amber-300">13</code> so <code className="text-amber-300">12</code> gets its own bar.
                </p>
              </div>

              <RunnablePythonCode
                code={`plt.figure(figsize=[20, 5])

# Left subplot: bin edges ON integers (ambiguous alignment)
plt.subplot(1, 2, 1)
bin_edges = np.arange(2, 12 + 1.1, 1)
plt.hist(data=die_rolls, x='Sum', bins=bin_edges)
plt.xticks(np.arange(2, 12 + 1, 1))

# Right subplot: bin edges BETWEEN integers (clear, centered bars)
plt.subplot(1, 2, 2)
bin_edges = np.arange(1.5, 12.5 + 1, 1)
plt.hist(data=die_rolls, x='Sum', bins=bin_edges)
plt.xticks(np.arange(2, 12 + 1, 1))

plt.show()`}
                output={`[Side-by-Side Histograms of 100 Die Roll Sums (2 to 12)]
- Left (edges on integers): Bars sit between tick marks, making it ambiguous which integer each bar represents.
- Right (edges at 1.5, 2.5, ..., 12.5): Each bar is centered cleanly over its exact integer tick (2 through 12).`}
              />
            </div>
          )}

          {/* TAB 3: BAR GAPS (RWIDTH) */}
          {activeTab === 'rwidth' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>Example 2:</strong> Pass <code className="text-purple-300">rwidth=0.7</code> to <code className="text-purple-300">plt.hist()</code> to shrink each bar to 70% of its bin width, leaving 30% empty space between bars. This visually transforms the histogram into a discrete bar chart while keeping a true numeric x-axis.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-purple-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Perception Trade-Off:</strong> Gaps clearly signal that values are <em>discrete</em> (non-continuous). However, be aware that adding gaps can make a quantitative variable look like an <em>ordinal</em> categorical variable.
                </p>
              </div>

              <RunnablePythonCode
                code={`# Half-unit shifted bin edges + 70% bar width (30% gap)
bin_edges = np.arange(1.5, 12.5 + 1, 1)
plt.hist(data=die_rolls, x='Sum', bins=bin_edges, rwidth=0.7)
plt.xticks(np.arange(2, 12 + 1, 1))
plt.xlabel('Sum of Two Die Rolls')
plt.ylabel('Count')
plt.show()`}
                output={`[Discrete Histogram with Gaps (rwidth=0.7)]
- Bars centered over integers 2 through 12 with clear 30% spacing between bars.
- Preserves true numeric spacing along the x-axis.`}
              />
            </div>
          )}

          {/* TAB 4: CAUTIONS & PITFALLS */}
          {activeTab === 'cautions' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Four key rules to avoid misleading your reader when choosing between histograms, <code className="text-amber-300">rwidth</code>, and <code className="text-amber-300">sb.countplot()</code>:
              </p>

              <ul className="space-y-2 text-xs text-slate-300 list-disc pl-5">
                <li>
                  <strong>Never use <code className="text-amber-300">rwidth</code> on continuous data:</strong> Gaps falsely imply the variable only takes discrete values.
                </li>
                <li>
                  <strong>Watch out for <code className="text-amber-300">sb.countplot()</code> on discrete numbers:</strong> It plots one bar per <em>existing</em> unique value, ignoring numeric gaps. If your data is <code className="text-amber-300">&#123;1, 2, 4, 5&#125;</code> (missing <code className="text-amber-300">3</code>), <code className="text-amber-300">countplot</code> places bars <code className="text-amber-300">2</code> and <code className="text-amber-300">4</code> right next to each other.
                </li>
                <li>
                  <strong>Only shift/gap when unique values are few:</strong> If a discrete variable spans a large range of unique values, stick with a standard histogram.
                </li>
                <li>
                  <strong>Never plot ordinal data as a histogram:</strong> Removing spaces between bars falsely implies equal numeric intervals between ordered categories.
                </li>
              </ul>

              <div className="flex items-start gap-3 p-3 bg-amber-950/20 border border-amber-500/30 rounded">
                <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>Quick Rule:</strong> Discrete numeric with a small set of values → <code className="text-amber-300">plt.hist()</code> with half-unit shifted bins (and optional <code className="text-amber-300">rwidth</code>) so missing values still show as empty gaps on the number line!
                </p>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}