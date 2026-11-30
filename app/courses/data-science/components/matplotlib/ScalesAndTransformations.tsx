'use client';

import React, { useState } from 'react';
import { TrendingUp, Sliders, Tag, FunctionSquare, Info, AlertTriangle } from 'lucide-react';
import RunnablePythonCode from '@/app/components/RunnablePythonCode';

export default function ScalesAndTransformations() {
  const [activeTab, setActiveTab] = useState<'log_scale' | 'log_bins' | 'custom_ticks' | 'custom_trans'>('log_scale');

  return (
    <div className="space-y-8 text-slate-300 text-sm leading-relaxed">

      {/* 1. Header */}
      <div className="space-y-2 pb-2 border-b border-slate-800/60">
        <div className="flex items-center gap-2 text-white">
          <TrendingUp className="text-emerald-400" size={18} />
          <h3 className="font-bold text-base">
            Scales and Transformations
          </h3>
        </div>
        <p className="text-xs text-slate-400">
          Handling highly skewed (<strong>log-normal</strong>) distributions by applying logarithmic axis scaling with <code className="text-emerald-300">plt.xscale(&apos;log&apos;)</code>, power-of-10 bin edges, natural-unit <code className="text-emerald-300">plt.xticks()</code>, or custom invertible transforms via <code className="text-emerald-300">.apply()</code>.
        </p>
      </div>

      {/* 2. Quick Recall Reference Strip (Shorthand -> Full Name) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-emerald-400 font-mono text-xs font-bold block">plt.xscale(&apos;log&apos;)</span>
          <span className="text-[11px] text-slate-400">Logarithmic X-Axis Scale</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-cyan-400 font-mono text-xs font-bold block">10 ** np.arange()</span>
          <span className="text-[11px] text-slate-400">Evenly Spaced Power-of-10 Bins</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-purple-400 font-mono text-xs font-bold block">np.log10()</span>
          <span className="text-[11px] text-slate-400">Base-10 Logarithm (Check Bounds)</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-amber-400 font-mono text-xs font-bold block">Series.apply(fn)</span>
          <span className="text-[11px] text-slate-400">Custom Feature-Engineered Scale</span>
        </div>
      </div>

      {/* 3. Interactive Feature Tabs */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-inner">
        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-900/50 overflow-x-auto">
          <button
            onClick={() => setActiveTab('log_scale')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'log_scale'
                ? 'border-b-2 border-emerald-500 text-emerald-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <TrendingUp size={14} /> 1. Log Scale (Ex 1)
          </button>
          <button
            onClick={() => setActiveTab('log_bins')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'log_bins'
                ? 'border-b-2 border-cyan-500 text-cyan-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Sliders size={14} /> 2. Power-of-10 Bins (Ex 2)
          </button>
          <button
            onClick={() => setActiveTab('custom_ticks')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'custom_ticks'
                ? 'border-b-2 border-purple-500 text-purple-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Tag size={14} /> 3. Natural-Unit Ticks (Ex 3)
          </button>
          <button
            onClick={() => setActiveTab('custom_trans')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'custom_trans'
                ? 'border-b-2 border-amber-500 text-amber-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <FunctionSquare size={14} /> 4. Custom Sqrt Transform (Ex 4)
          </button>
        </div>

        {/* Tab Content Areas */}
        <div className="p-5 min-h-[380px]">

          {/* TAB 1: EXAMPLE 1 */}
          {activeTab === 'log_scale' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>Example 1:</strong> Pokémon <code className="text-emerald-300">weight</code> is heavily right-skewed (log-normal). Applying <code className="text-emerald-300">plt.xscale(&apos;log&apos;)</code> stretches the lower values and compresses the long upper tail, but leaves two problems if you keep linear bins.
              </p>

              <div className="flex items-start gap-3 p-3 bg-amber-950/20 border border-amber-500/30 rounded">
                <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>Watch Out (Two Issues with Linear Bins on a Log Axis):</strong> (1) Linearly spaced bins (<code className="text-amber-300">step=40</code>) look wide on the left and paper-thin on the right; (2) default power-of-10 tick labels (<code className="text-amber-300">10^1, 10^2</code>) are sparse and harder to interpret.
                </p>
              </div>

              <RunnablePythonCode
                code={`import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sb

pokemon = pd.read_csv('pokemon.csv')

plt.figure(figsize=[20, 5])

# Left: Original linear scale
plt.subplot(1, 2, 1)
plt.hist(data=pokemon, x='weight')
plt.xlabel('Initial plot with original data')

# Right: Log-scaled x-axis with linear bins (step = 40)
plt.subplot(1, 2, 2)
bins = np.arange(0, pokemon['weight'].max() + 40, 40)
plt.hist(data=pokemon, x='weight', bins=bins)
plt.xscale('log')
plt.xlabel('The x-axis limits are NOT changed. They are only scaled to log-type')
plt.show()`}
                output={`[Side-by-Side Histograms of Pokemon 'weight']
- Left (Linear): Heavily right-skewed; most Pokemon compressed into the first bin near 0.
- Right (Log Scale + Linear Bins): Bars shrink dramatically in width from left to right; ticks are sparse powers of 10.`}
              />
            </div>
          )}

          {/* TAB 2: EXAMPLE 2 */}
          {activeTab === 'log_bins' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>Example 2:</strong> First inspect <code className="text-cyan-300">np.log10(pokemon[&apos;weight&apos;].describe())</code> to find the log-scale min (<code className="text-cyan-300">-1.0</code>) and max (<code className="text-cyan-300">~3.0</code>). Then generate evenly spaced powers of 10 with <code className="text-cyan-300">10 ** np.arange(-1, 3 + 0.1, 0.1)</code> so every bar has equal visual width on the log axis.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-cyan-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Why Log-Spaced Bins Work:</strong> Additive steps in exponent space (<code className="text-cyan-300">-1.0, -0.9, -0.8, ...</code>) correspond to uniform visual bar widths once <code className="text-cyan-300">plt.xscale(&apos;log&apos;)</code> is applied, revealing a clean bell-shaped (normal) curve!
                </p>
              </div>

              <RunnablePythonCode
                code={`# Check min and max in log10 units
print(np.log10(pokemon['weight'].describe()))

# Create evenly spaced bin edges in log10 space: 10^-1 (0.1) to 10^3 (1000)
bins = 10 ** np.arange(-1, 3 + 0.1, 0.1)
plt.hist(data=pokemon, x='weight', bins=bins)
plt.xscale('log')
plt.xlabel('x-axis limits are changed, and scaled to log-type')
plt.show()`}
                output={`min    -1.000000
25%     0.954243
50%     1.431364
75%     1.799341
max     2.999957

[Log-Scaled Histogram of Pokemon 'weight' with Power-of-10 Bins]
- Uniform bar widths across the entire log axis; distribution now appears roughly normal (bell-shaped).`}
              />
            </div>
          )}

          {/* TAB 3: EXAMPLE 3 */}
          {activeTab === 'custom_ticks' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>Example 3:</strong> Replace scientific notation with readable natural-unit tick marks using a <strong>1-3-10</strong> cycle (<code className="text-purple-300">[0.1, 0.3, 1, 3, 10, 30, 100, 300, 1000]</code>). A 1-2-5-10 cycle is another great option for base-10 log scales.
              </p>

              <div className="flex items-start gap-3 p-3 bg-amber-950/20 border border-amber-500/30 rounded">
                <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>Watch Out (Call Order Matters!):</strong> Always call <code className="text-amber-300">plt.xticks()</code> <strong>after</strong> <code className="text-amber-300">plt.xscale(&apos;log&apos;)</code>. Calling <code className="text-amber-300">xscale()</code> afterward resets the axis to its own built-in tick settings and overwrites your custom labels.
                </p>
              </div>

              <RunnablePythonCode
                code={`bins = 10 ** np.arange(-1, 3 + 0.1, 0.1)

# Generate readable natural-unit ticks in a 1-3-10 cycle
ticks = [0.1, 0.3, 1, 3, 10, 30, 100, 300, 1000]
labels = ['{}'.format(v) for v in ticks]

plt.hist(data=pokemon, x='weight', bins=bins)
plt.xscale('log')

# Must be called AFTER plt.xscale('log')
plt.xticks(ticks, labels)
plt.xlabel('Weight (kg)')
plt.show()`}
                output={`[Log-Scaled Histogram of Pokemon 'weight' with Natural-Unit Ticks]
- Evenly spaced bars with clean, human-readable tick marks: 0.1, 0.3, 1, 3, 10, 30, 100, 300, 1000.`}
              />
            </div>
          )}

          {/* TAB 4: EXAMPLE 4 */}
          {activeTab === 'custom_trans' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>Example 4 (Alternative Approach):</strong> Logarithmic transforms require strictly <strong>positive</strong> values (no zeros or negatives). For other transforms not built into <code className="text-amber-300">xscale()</code>—such as a <strong>square-root transform</strong>—write a helper function with an <code className="text-amber-300">inverse=True</code> mode so you can convert tick labels back to natural units.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Series vs. NumPy Array:</strong> Because <code className="text-amber-300">pokemon[&apos;weight&apos;]</code> is a Pandas Series, we can call <code className="text-amber-300">.apply(sqrt_trans)</code>. For a raw NumPy array, pass the array directly into <code className="text-amber-300">sqrt_trans(arr)</code>.
                </p>
              </div>

              <RunnablePythonCode
                code={`def sqrt_trans(x, inverse=False):
    """Transformation helper function with inverse support."""
    if not inverse:
        return np.sqrt(x)
    else:
        return x ** 2

# Bin edges in square-root transformed space
bin_edges = np.arange(0, sqrt_trans(pokemon['weight'].max()) + 1, 1)

# Plot the transformed Series
plt.hist(pokemon['weight'].apply(sqrt_trans), bins=bin_edges)

# Place ticks in transformed space, label them in natural units via inverse=True
tick_locs = np.arange(0, sqrt_trans(pokemon['weight'].max()) + 10, 10)
plt.xticks(tick_locs, sqrt_trans(tick_locs, inverse=True).astype(int))
plt.xlabel('Weight (kg, sqrt scale)')
plt.show()`}
                output={`[Square-Root Transformed Histogram of Pokemon 'weight']
- Tick positions at [0, 10, 20, 30, 40] in sqrt space are labeled in natural units: 0, 100, 400, 900, 1600.`}
              />
            </div>
          )}

        </div>
      </div>
    </div>
  );
}