'use client';

import React, { useState } from 'react';
import { ScatterChart, Sparkles, Eye, Layers, Info, AlertTriangle } from 'lucide-react';
import RunnablePythonCode from '@/app/components/RunnablePythonCode';

export default function OverplottingTransparencyJitter() {
  const [activeTab, setActiveTab] = useState<'jitter' | 'transparency' | 'comparison'>('jitter');

  return (
    <div className="space-y-8 text-slate-300 text-sm leading-relaxed">

      {/* 1. Header */}
      <div className="space-y-2 pb-2 border-b border-slate-800/60">
        <div className="flex items-center gap-2 text-white">
          <ScatterChart className="text-emerald-400" size={18} />
          <h3 className="font-bold text-base">
            Overplotting, Transparency, and Jitter
          </h3>
        </div>
        <p className="text-xs text-slate-400">
          Resolving <strong>overplotting</strong> in dense or discrete-valued scatterplots by adding random positional offsets with <code className="text-emerald-300">x_jitter</code> and adjusting point opacity with <code className="text-emerald-300">alpha</code> via <code className="text-emerald-300">scatter_kws</code>.
        </p>
      </div>

      {/* 2. Quick Recall Reference Strip (Shorthand -> Full Name) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-emerald-400 font-mono text-xs font-bold block">x_jitter=0.3</span>
          <span className="text-[11px] text-slate-400">Random Uniform ±0.3 X-Offset</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-cyan-400 font-mono text-xs font-bold block">scatter_kws</span>
          <span className="text-[11px] text-slate-400">Dict of Matplotlib Scatter Styling Args</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-purple-400 font-mono text-xs font-bold block">alpha=1/20</span>
          <span className="text-[11px] text-slate-400">Point Opacity (0 = Invisible, 1 = Solid)</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-amber-400 font-mono text-xs font-bold block">truncate=False</span>
          <span className="text-[11px] text-slate-400">Extend Regression Line to Axis Limits</span>
        </div>
      </div>

      {/* 3. Interactive Feature Tabs */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-inner">
        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-900/50 overflow-x-auto">
          <button
            onClick={() => setActiveTab('jitter')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'jitter'
                ? 'border-b-2 border-emerald-500 text-emerald-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Sparkles size={14} /> 1. Jitter (Ex 1)
          </button>
          <button
            onClick={() => setActiveTab('transparency')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'transparency'
                ? 'border-b-2 border-cyan-500 text-cyan-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Eye size={14} /> 2. Jitter + Transparency (Ex 2)
          </button>
          <button
            onClick={() => setActiveTab('comparison')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'comparison'
                ? 'border-b-2 border-purple-500 text-purple-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Layers size={14} /> 3. regplot() vs. scatter()
          </button>
        </div>

        {/* Tab Content Areas */}
        <div className="p-5 min-h-[380px]">

          {/* TAB 1: EXAMPLE 1 - JITTER */}
          {activeTab === 'jitter' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>Example 1:</strong> When plotting a discrete variable like <code className="text-emerald-300">year</code> against <code className="text-emerald-300">comb</code>, points stack into vertical columns (<strong>overplotting</strong>). Adding <code className="text-emerald-300">x_jitter=0.3</code> in <code className="text-emerald-300">sb.regplot()</code> randomly shifts each point within <code className="text-emerald-300">&plusmn;0.3</code> of its true x-value.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-emerald-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Regression Fit Integrity:</strong> Adding <code className="text-emerald-300">x_jitter</code> or <code className="text-emerald-300">y_jitter</code> only moves the visual markers—it does <strong>not</strong> alter the underlying regression line calculation.
                </p>
              </div>

              <RunnablePythonCode
                code={`import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sb

fuel_econ = pd.read_csv('fuel-econ.csv')

plt.figure(figsize=[20, 5])

# PLOT ON LEFT - SIMPLE SCATTER (Overplotted vertical lines)
plt.subplot(1, 2, 1)
sb.regplot(data=fuel_econ, x='year', y='comb', truncate=False)

# PLOT ON RIGHT - SCATTER PLOT WITH JITTER
# truncate=False extends the regression line to the x-axis limits
# x_jitter=0.3 shifts each x value randomly by +/- 0.3
plt.subplot(1, 2, 2)
sb.regplot(data=fuel_econ, x='year', y='comb', truncate=False, x_jitter=0.3)

plt.show()`}
                output={`[Side-by-Side Scatterplots: 'year' vs. 'comb' (figsize=[20, 5])]
- Left (No Jitter): Points collapse into dense vertical strips at each integer year (2013–2018).
- Right (x_jitter=0.3): Points spread horizontally within +/- 0.3 around each year, revealing distribution width.`}
              />
            </div>
          )}

          {/* TAB 2: EXAMPLE 2 - JITTER + TRANSPARENCY */}
          {activeTab === 'transparency' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>Example 2:</strong> Even with jitter, dense regions still form solid blobs. Combine <code className="text-cyan-300">x_jitter=0.3</code> with <strong>transparency</strong> (<code className="text-cyan-300">alpha=1/20</code>) so overlapping points darken proportionally to data density.
              </p>

              <div className="flex items-start gap-3 p-3 bg-amber-950/20 border border-amber-500/30 rounded">
                <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>Watch Out (<code className="text-amber-300">scatter_kws</code> Dictionary):</strong> In <code className="text-amber-300">sb.regplot()</code>, you cannot pass <code className="text-amber-300">alpha</code> directly as a top-level argument—you must wrap it inside <code className="text-amber-300">scatter_kws=&#123;&apos;alpha&apos;: 1/20&#125;</code> so Seaborn forwards it to Matplotlib&apos;s underlying scatter call.
                </p>
              </div>

              <RunnablePythonCode
                code={`# Seaborn regplot: Jitter + Transparency via scatter_kws
sb.regplot(
    data=fuel_econ,
    x='year',
    y='comb',
    truncate=False,
    x_jitter=0.3,
    scatter_kws={'alpha': 1/20}
)
plt.show()

# Matplotlib scatter: Transparency only (no built-in jitter argument)
plt.scatter(data=fuel_econ, x='year', y='comb', alpha=1/20)
plt.show()`}
                output={`[Seaborn regplot with x_jitter=0.3 & alpha=1/20]
- Dense clusters around 18–30 mpg appear dark blue, while sparse high-mpg outliers appear faint.

[Matplotlib scatter with alpha=1/20]
- Vertical strips remain aligned on exact integer years, with darker shading where more cars overlap.`}
              />
            </div>
          )}

          {/* TAB 3: REGPLOT VS SCATTER */}
          {activeTab === 'comparison' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Choosing between <code className="text-purple-300">sb.regplot()</code> and <code className="text-purple-300">plt.scatter()</code> when handling overplotting:
              </p>

              <ul className="space-y-2 text-xs text-slate-300 list-disc pl-5">
                <li>
                  <strong>Built-in Jitter:</strong> Supported directly in <code className="text-purple-300">sb.regplot()</code> via <code className="text-purple-300">x_jitter</code> and <code className="text-purple-300">y_jitter</code>. Not built into <code className="text-purple-300">plt.scatter()</code>.
                </li>
                <li>
                  <strong>Transparency (<code className="text-purple-300">alpha</code>):</strong> Passed directly as <code className="text-purple-300">alpha=0.05</code> in <code className="text-purple-300">plt.scatter()</code>, but passed inside <code className="text-purple-300">scatter_kws=&#123;&apos;alpha&apos;: 0.05&#125;</code> in <code className="text-purple-300">sb.regplot()</code>.
                </li>
                <li>
                  <strong>Regression Line Control:</strong> <code className="text-purple-300">sb.regplot()</code> plots a trend line by default (<code className="text-purple-300">truncate=True</code> bounds it to data limits; <code className="text-purple-300">truncate=False</code> extends it to axis limits; <code className="text-purple-300">fit_reg=False</code> removes it).
                </li>
              </ul>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-purple-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Rule of Thumb:</strong> If you need <strong>both</strong> jitter and transparency, reach for <code className="text-purple-300">sb.regplot()</code> (with <code className="text-purple-300">fit_reg=False</code> if you don&apos;t want a regression line).
                </p>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}