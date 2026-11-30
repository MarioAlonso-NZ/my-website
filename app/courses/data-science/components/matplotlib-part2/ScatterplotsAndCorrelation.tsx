'use client';

import React, { useState } from 'react';
import { ScatterChart, TrendingDown, GitCompare, FunctionSquare, Info, AlertTriangle } from 'lucide-react';
import RunnablePythonCode from '@/app/components/RunnablePythonCode';

export default function ScatterplotsAndCorrelation() {
  const [activeTab, setActiveTab] = useState<'scatter' | 'regplot' | 'correlation' | 'transformed'>('scatter');

  return (
    <div className="space-y-8 text-slate-300 text-sm leading-relaxed">

      {/* 1. Header */}
      <div className="space-y-2 pb-2 border-b border-slate-800/60">
        <div className="flex items-center gap-2 text-white">
          <ScatterChart className="text-emerald-400" size={18} />
          <h3 className="font-bold text-base">
            Scatterplots and Correlation (Bivariate Numeric Data)
          </h3>
        </div>
        <p className="text-xs text-slate-400">
          Inspecting the relationship between two numeric variables using <code className="text-emerald-300">plt.scatter()</code> and Seaborn&apos;s <code className="text-emerald-300">sb.regplot()</code>, quantifying linear strength with the <strong>Pearson correlation coefficient</strong>, and fitting regression lines on log-transformed data.
        </p>
      </div>

      {/* 2. Quick Recall Reference Strip (Shorthand -> Full Name) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-emerald-400 font-mono text-xs font-bold block">plt.scatter()</span>
          <span className="text-[11px] text-slate-400">Matplotlib Bivariate Scatterplot</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-cyan-400 font-mono text-xs font-bold block">sb.regplot()</span>
          <span className="text-[11px] text-slate-400">Scatterplot + Regression Fit Line</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-purple-400 font-mono text-xs font-bold block">fit_reg=False</span>
          <span className="text-[11px] text-slate-400">Disable Linear Regression Line</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-amber-400 font-mono text-xs font-bold block">log_trans()</span>
          <span className="text-[11px] text-slate-400">Invertible Log10 Axis Transform</span>
        </div>
      </div>

      {/* 3. Interactive Feature Tabs */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-inner">
        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-900/50 overflow-x-auto">
          <button
            onClick={() => setActiveTab('scatter')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'scatter'
                ? 'border-b-2 border-emerald-500 text-emerald-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <ScatterChart size={14} /> 1. plt.scatter() (Ex 1a)
          </button>
          <button
            onClick={() => setActiveTab('regplot')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'regplot'
                ? 'border-b-2 border-cyan-500 text-cyan-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <TrendingDown size={14} /> 2. sb.regplot() (Ex 1b)
          </button>
          <button
            onClick={() => setActiveTab('correlation')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'correlation'
                ? 'border-b-2 border-purple-500 text-purple-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <GitCompare size={14} /> 3. Correlation &amp; Non-Linearity (Ex 2)
          </button>
          <button
            onClick={() => setActiveTab('transformed')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'transformed'
                ? 'border-b-2 border-amber-500 text-amber-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <FunctionSquare size={14} /> 4. Transformed Regression (Ex 3)
          </button>
        </div>

        {/* Tab Content Areas */}
        <div className="p-5 min-h-[380px]">

          {/* TAB 1: EXAMPLE 1A */}
          {activeTab === 'scatter' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>Example 1a:</strong> In a scatterplot, every observation is plotted as a point with its x-position from one numeric variable (<code className="text-emerald-300">displ</code>, engine displacement) and y-position from a second (<code className="text-emerald-300">comb</code>, combined fuel efficiency).
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-emerald-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Reading the Relationship:</strong> As engine displacement (<code className="text-emerald-300">displ</code>) increases along the x-axis, combined fuel efficiency (<code className="text-emerald-300">comb</code>) decreases—a clear <strong>negative correlation</strong>.
                </p>
              </div>

              <RunnablePythonCode
                code={`import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sb

# Read the fuel economy dataset
fuel_econ = pd.read_csv('fuel-econ.csv')
print(fuel_econ[['displ', 'comb']].head(3))

# Basic Matplotlib scatterplot
plt.scatter(data=fuel_econ, x='displ', y='comb')
plt.xlabel('Displacement (l)')
plt.ylabel('Combined Fuel Eff. (mpg)')
plt.show()`}
                output={`   displ     comb
0    3.6  21.3896
1    2.0  25.2573
2    2.0  28.9326

[Scatterplot: 'displ' (1.0–7.0 l) vs. 'comb' (10–60 mpg)]
- Downward-sloping cloud of points showing a negative relationship between engine size and fuel efficiency.`}
              />
            </div>
          )}

          {/* TAB 2: EXAMPLE 1B */}
          {activeTab === 'regplot' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>Example 1b:</strong> Seaborn&apos;s <code className="text-cyan-300">sb.regplot()</code> takes the exact same <code className="text-cyan-300">data</code>, <code className="text-cyan-300">x</code>, and <code className="text-cyan-300">y</code> arguments as <code className="text-cyan-300">plt.scatter()</code>, while automatically fitting a <strong>linear regression line</strong> and a shaded confidence band.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-cyan-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Turning Off the Line:</strong> If you want Seaborn&apos;s styling or jitter features without a regression line, pass <code className="text-cyan-300">fit_reg=False</code> into <code className="text-cyan-300">sb.regplot()</code>.
                </p>
              </div>

              <RunnablePythonCode
                code={`import seaborn as sb

# Scatterplot + linear regression line with confidence region
sb.regplot(data=fuel_econ, x='displ', y='comb')
plt.xlabel('Displacement (l)')
plt.ylabel('Combined Fuel Eff. (mpg)')
plt.show()`}
                output={`[Seaborn regplot: 'displ' vs. 'comb' with Linear Regression Fit]
- Negatively sloped trend line running through the scatter cloud with a narrow shaded confidence interval.`}
              />
            </div>
          )}

          {/* TAB 3: EXAMPLE 2 */}
          {activeTab === 'correlation' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>Example 2:</strong> The <strong>Pearson correlation coefficient (<code className="text-purple-300">r</code>)</strong> quantifies the strength and direction of a <em>linear</em> relationship between two numeric variables (from <code className="text-purple-300">-1</code> to <code className="text-purple-300">+1</code>). However, when a trend is curved (such as <code className="text-purple-300">log(y) &prop; x</code>), fitting a straight line on raw units is misleading.
              </p>

              <div className="flex items-start gap-3 p-3 bg-amber-950/20 border border-amber-500/30 rounded">
                <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>Watch Out (Non-Linear Curves):</strong> Always inspect the scatterplot visually before trusting a linear regression line or Pearson <code className="text-amber-300">r</code>. If the relationship curves upward or downward, either set <code className="text-amber-300">fit_reg=False</code> or transform the axis before fitting.
                </p>
              </div>

              <RunnablePythonCode
                code={`# Compute Pearson correlation coefficient between displacement and fuel efficiency
corr_matrix = fuel_econ[['displ', 'comb']].corr()
print(corr_matrix)

# If a relationship is non-linear and you don't want a raw linear fit:
sb.regplot(data=fuel_econ, x='displ', y='comb', fit_reg=False)
plt.show()`}
                output={`          displ      comb
displ  1.000000 -0.766022
comb  -0.766022  1.000000

[Scatterplot without Regression Line (fit_reg=False)]
- Strong negative Pearson correlation (r ≈ -0.77).`}
              />
            </div>
          )}

          {/* TAB 4: EXAMPLE 3 */}
          {activeTab === 'transformed' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>Example 3:</strong> To fit a regression line on log-transformed data, write an invertible <code className="text-amber-300">log_trans()</code> helper, pass the transformed Series directly into <code className="text-amber-300">sb.regplot()</code>, and map readable natural-unit y-ticks back with <code className="text-amber-300">plt.yticks()</code>.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Passing Series Directly:</strong> Notice that <code className="text-amber-300">x=fuel_econ[&apos;displ&apos;]</code> and <code className="text-amber-300">y=fuel_econ[&apos;comb&apos;].apply(log_trans)</code> are passed directly as Pandas Series rather than column name strings.
                </p>
              </div>

              <RunnablePythonCode
                code={`import numpy as np

def log_trans(x, inverse=False):
    if not inverse:
        return np.log10(x)
    else:
        return np.power(10, x)

# Fit regression line on log10-transformed y values
sb.regplot(
    data=fuel_econ,
    x=fuel_econ['displ'],
    y=fuel_econ['comb'].apply(log_trans)
)

# Set y-axis ticks in transformed space, labeled in natural mpg units
tick_locs = [10, 20, 50, 100]
plt.yticks(log_trans(tick_locs), tick_locs)
plt.xlabel('Displacement (l)')
plt.ylabel('Combined Fuel Eff. (mpg)')
plt.show()`}
                output={`[Log-Transformed regplot: 'displ' vs. log10('comb')]
- Straighter negative linear trend across the cloud after log-transforming y.
- Y-axis ticks positioned at log10([10, 20, 50, 100]) and labeled cleanly as 10, 20, 50, 100.`}
              />
            </div>
          )}

        </div>
      </div>
    </div>
  );
}