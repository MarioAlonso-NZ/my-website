'use client';

import React, { useState } from 'react';
import { Activity, Sliders, BookOpen, Info, AlertTriangle } from 'lucide-react';
import RunnablePythonCode from '@/app/components/RunnablePythonCode';

export default function KernelDensityEstimation() {
  const [activeTab, setActiveTab] = useState<'displot' | 'bandwidth' | 'interpreting'>('displot');

  return (
    <div className="space-y-8 text-slate-300 text-sm leading-relaxed">

      {/* 1. Header */}
      <div className="space-y-2 pb-2 border-b border-slate-800/60">
        <div className="flex items-center gap-2 text-white">
          <Activity className="text-emerald-400" size={18} />
          <h3 className="font-bold text-base">
            Extra: Kernel Density Estimation (KDE)
          </h3>
        </div>
        <p className="text-xs text-slate-400">
          Estimating a smooth, continuous <strong>Probability Density Function (PDF)</strong> using Gaussian kernels with <code className="text-emerald-300">sb.displot()</code>, <code className="text-emerald-300">sb.kdeplot()</code>, and <code className="text-emerald-300">sb.rugplot()</code>, while tuning smoothing via <code className="text-emerald-300">bw_adjust</code>.
        </p>
      </div>

      {/* 2. Quick Recall Reference Strip (Shorthand -> Full Name) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-emerald-400 font-mono text-xs font-bold block">sb.displot()</span>
          <span className="text-[11px] text-slate-400">Distribution Plot (hist, kde, ecdf)</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-cyan-400 font-mono text-xs font-bold block">sb.kdeplot()</span>
          <span className="text-[11px] text-slate-400">Kernel Density Estimation Curve</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-purple-400 font-mono text-xs font-bold block">sb.rugplot()</span>
          <span className="text-[11px] text-slate-400">Individual Data Dashes on Axis</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-amber-400 font-mono text-xs font-bold block">bw_adjust</span>
          <span className="text-[11px] text-slate-400">Bandwidth Smoothing Multiplier</span>
        </div>
      </div>

      {/* 3. Interactive Feature Tabs */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-inner">
        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-900/50 overflow-x-auto">
          <button
            onClick={() => setActiveTab('displot')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'displot'
                ? 'border-b-2 border-emerald-500 text-emerald-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Activity size={14} /> 1. KDE with displot()
          </button>
          <button
            onClick={() => setActiveTab('bandwidth')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'bandwidth'
                ? 'border-b-2 border-cyan-500 text-cyan-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Sliders size={14} /> 2. kdeplot(), rugplot() &amp; Bandwidth
          </button>
          <button
            onClick={() => setActiveTab('interpreting')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'interpreting'
                ? 'border-b-2 border-purple-500 text-purple-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <BookOpen size={14} /> 3. Interpreting PDF &amp; Trade-offs
          </button>
        </div>

        {/* Tab Content Areas */}
        <div className="p-5 min-h-[380px]">

          {/* TAB 1: EXAMPLE 1 */}
          {activeTab === 'displot' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>Example 1:</strong> Seaborn&apos;s <code className="text-emerald-300">sb.displot()</code> supports three distribution modes via <code className="text-emerald-300">kind</code>: <code className="text-emerald-300">&apos;hist&apos;</code>, <code className="text-emerald-300">&apos;kde&apos;</code>, and <code className="text-emerald-300">&apos;ecdf&apos;</code>. Under the hood, a KDE places a smooth <strong>Gaussian (normal) kernel</strong> over each observation and sums them into a single continuous density curve.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-emerald-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Note on <code className="text-emerald-300">displot()</code> vs. <code className="text-emerald-300">kdeplot()</code>:</strong> <code className="text-emerald-300">sb.displot()</code> is a figure-level wrapper that can include a KDE layer, whereas <code className="text-emerald-300">sb.kdeplot()</code> is an axes-level function that gives direct control over subplots and bandwidth.
                </p>
              </div>

              <RunnablePythonCode
                code={`import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sb

pokemon = pd.read_csv('pokemon.csv')

# The kind argument accepts: {'hist', 'kde', 'ecdf'}
sb.displot(pokemon['speed'], kind='hist')
plt.show()

# Switch kind='kde' for a smooth Kernel Density Estimation curve
sb.displot(pokemon['speed'], kind='kde')
plt.show()`}
                output={`[Histogram: Distribution of Pokemon 'speed' via sb.displot(..., kind='hist')]
- Uneven, multi-peaked bar distribution across speed intervals.

[KDE Curve: Smooth continuous density estimate of Pokemon 'speed' via kind='kde']`}
              />
            </div>
          )}

          {/* TAB 2: EXAMPLE 2 */}
          {activeTab === 'bandwidth' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>Example 2:</strong> Pairing <code className="text-cyan-300">sb.rugplot()</code> (red dashes marking exact data points) with <code className="text-cyan-300">sb.kdeplot()</code> demonstrates how shrinking <code className="text-cyan-300">bw_adjust</code> reveals individual Gaussian &ldquo;lumps&rdquo; centered over each observation.
              </p>

              <div className="flex items-start gap-3 p-3 bg-amber-950/20 border border-amber-500/30 rounded">
                <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>Seaborn Version Note:</strong> Older Seaborn versions accepted a <code className="text-amber-300">kernel</code> parameter (e.g., triangular kernels) in <code className="text-amber-300">kdeplot()</code>. Modern Seaborn removed <code className="text-amber-300">kernel</code> and standardizes on Gaussian kernels tuned via <code className="text-amber-300">bw_adjust</code>.
                </p>
              </div>

              <RunnablePythonCode
                code={`data = [0.0, 3.0, 4.5, 8.0]
plt.figure(figsize=[12, 5])

# Left: Default KDE settings
plt.subplot(1, 3, 1)
sb.rugplot(data, color='r')
sb.kdeplot(data)
plt.ylim(0, 0.11)
plt.title("Default KDE")

# Center: Narrow bandwidth (bw_adjust = 1/3)
plt.subplot(1, 3, 2)
sb.rugplot(data, color='r')
sb.kdeplot(data, bw_adjust=1/3)
plt.ylim(0, 0.17)
plt.title("Narrow Bandwidth")

# Right: Very narrow bandwidth (bw_adjust = 1/5)
plt.subplot(1, 3, 3)
sb.rugplot(data, color='r')
sb.kdeplot(data, bw_adjust=1/5)
plt.ylim(0, 0.21)
plt.title("Very Narrow Bandwidth")

plt.tight_layout()
plt.show()`}
                output={`[3 Side-by-Side KDE + Rug Plots (figsize=[12, 5])]
- Default KDE: Single broad, smooth density curve spanning the 4 data points.
- Narrow Bandwidth (1/3): Distinct peaks emerge around 0.0, 3.0/4.5, and 8.0.
- Very Narrow Bandwidth (1/5): Sharp, separated Gaussian lumps directly over each red rug tick.`}
              />
            </div>
          )}

          {/* TAB 3: INTERPRETING PDF & TRADE-OFFS */}
          {activeTab === 'interpreting' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Reading a KDE plot requires a different mental model than reading a histogram:
              </p>

              <ul className="space-y-2 text-xs text-slate-300 list-disc pl-5">
                <li>
                  <strong>Vertical Axis = Probability Density:</strong> The y-axis does <em>not</em> show raw counts or direct proportions. Instead, the <strong>total area under the curve integrates to 1</strong>, and the probability of falling within a range equals the area under the curve over that range.
                </li>
                <li>
                  <strong>Small Bandwidth (<code className="text-purple-300">bw_adjust &lt; 1</code>):</strong> Captures fine local details, but risks overfitting and introducing excessive noise (just like too-narrow histogram bins).
                </li>
                <li>
                  <strong>Large Bandwidth (<code className="text-purple-300">bw_adjust &gt; 1</code>):</strong> Produces a smoother overall curve, but can oversmooth and hide real peaks or modes (just like too-wide histogram bins).
                </li>
              </ul>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-purple-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>When to Use KDE vs. Histograms:</strong> KDE shines for visualizing the smooth overall shape of smaller datasets, while histograms remain easier for audiences to read exact counts and proportions without numerical integration.
                </p>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}