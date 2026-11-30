'use client';

import React, { useState } from 'react';
import { Filter, BarChart3, CheckCircle2, Info, AlertTriangle } from 'lucide-react';
import RunnablePythonCode from '@/app/components/RunnablePythonCode';

export default function CategoricalPlotPractice() {
  const [activeTab, setActiveTab] = useState<'prep' | 'clustered' | 'solutions'>('prep');

  return (
    <div className="space-y-8 text-slate-300 text-sm leading-relaxed">

      {/* 1. Header */}
      <div className="space-y-2 pb-2 border-b border-slate-800/60">
        <div className="flex items-center gap-2 text-white">
          <BarChart3 className="text-emerald-400" size={18} />
          <h3 className="font-bold text-base">
            Categorical Plot Practice (Vehicle Class vs. Fuel Type)
          </h3>
        </div>
        <p className="text-xs text-slate-400">
          Hands-on bivariate categorical plotting from <code className="text-emerald-300">Categorical_Plot_Practice.ipynb</code>: ordering <code className="text-emerald-300">VClass</code> with <code className="text-emerald-300">CategoricalDtype</code>, filtering to the two main gasoline grades with <code className="text-emerald-300">.isin()</code>, and comparing counts via <code className="text-emerald-300">sb.countplot()</code>.
        </p>
      </div>

      {/* 2. Quick Recall Reference Strip (Shorthand -> Full Name) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-emerald-400 font-mono text-xs font-bold block">CategoricalDtype</span>
          <span className="text-[11px] text-slate-400">Ordered Vehicle Size Categories</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-cyan-400 font-mono text-xs font-bold block">Series.isin([...])</span>
          <span className="text-[11px] text-slate-400">Boolean Filter for Target Categories</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-purple-400 font-mono text-xs font-bold block">hue=&apos;fuelType&apos;</span>
          <span className="text-[11px] text-slate-400">Cluster Bars by Fuel Grade</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-amber-400 font-mono text-xs font-bold block">ax.legend(loc=4, framealpha=1)</span>
          <span className="text-[11px] text-slate-400">Lower-Right Opaque Legend Box</span>
        </div>
      </div>

      {/* 3. Interactive Feature Tabs */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-inner">
        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-900/50 overflow-x-auto">
          <button
            onClick={() => setActiveTab('prep')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'prep'
                ? 'border-b-2 border-emerald-500 text-emerald-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Filter size={14} /> 1. Order &amp; Filter Data
          </button>
          <button
            onClick={() => setActiveTab('clustered')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'clustered'
                ? 'border-b-2 border-cyan-500 text-cyan-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <BarChart3 size={14} /> 2. TO DO: Clustered Bar Chart
          </button>
          <button
            onClick={() => setActiveTab('solutions')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'solutions'
                ? 'border-b-2 border-purple-500 text-purple-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <CheckCircle2 size={14} /> 3. solutions_biv.py
          </button>
        </div>

        {/* Tab Content Areas */}
        <div className="p-5 min-h-[380px]">

          {/* TAB 1: ORDER & FILTER DATA */}
          {activeTab === 'prep' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Before plotting, re-apply the ordered <code className="text-emerald-300">CategoricalDtype</code> to <code className="text-emerald-300">VClass</code> (since CSV files do not preserve categorical ordering) and subset <code className="text-emerald-300">fuel_econ</code> to only <code className="text-emerald-300">&apos;Premium Gasoline&apos;</code> and <code className="text-emerald-300">&apos;Regular Gasoline&apos;</code>.
              </p>

              <div className="flex items-start gap-3 p-3 bg-amber-950/20 border border-amber-500/30 rounded">
                <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>Why Filter Rare Categories?</strong> Other fuel types in <code className="text-amber-300">fuelType</code> (e.g., Diesel, Midgrade, Natural Gas) occur at much lower frequencies and would add near-zero bars that clutter the clusters without adding insight.
                </p>
              </div>

              <RunnablePythonCode
                code={`import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sb

fuel_econ = pd.read_csv('../data/fuel_econ.csv')

# 1. Order 'VClass' from smallest to largest
sedan_classes = [
    'Minicompact Cars', 'Subcompact Cars', 'Compact Cars',
    'Midsize Cars', 'Large Cars'
]
vclasses = pd.api.types.CategoricalDtype(ordered=True, categories=sedan_classes)
fuel_econ['VClass'] = fuel_econ['VClass'].astype(vclasses)

# 2. Filter to only the two main fuel types
fuel_econ_sub = fuel_econ.loc[
    fuel_econ['fuelType'].isin(['Premium Gasoline', 'Regular Gasoline'])
]
print(fuel_econ_sub['fuelType'].value_counts())`}
                output={`fuelType
Premium Gasoline    2302
Regular Gasoline    1521
Name: count, dtype: int64`}
              />
            </div>
          )}

          {/* TAB 2: TO DO CLUSTERED BAR CHART */}
          {activeTab === 'clustered' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>TO DO:</strong> Plot a clustered bar chart comparing <code className="text-cyan-300">Premium Gasoline</code> vs. <code className="text-cyan-300">Regular Gasoline</code> across each <code className="text-cyan-300">VClass</code>. Position the legend cleanly in the lower-right corner (<code className="text-cyan-300">loc=4</code>) with an opaque background (<code className="text-cyan-300">framealpha=1</code>).
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-cyan-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Key Insight:</strong> Overall, more cars use Premium Gasoline than Regular Gasoline, and smaller classes (<code className="text-cyan-300">Minicompact</code> and <code className="text-cyan-300">Subcompact Cars</code>) are heavily biased toward Premium. <strong>Midsize Cars</strong> is the only class where Regular Gasoline outnumbers Premium Gasoline.
                </p>
              </div>

              <RunnablePythonCode
                code={`# 3. Plot the clustered bar chart
ax = sb.countplot(
    data=fuel_econ_sub,
    x='VClass',
    hue='fuelType'
)
ax.legend(loc=4, framealpha=1)  # lower-right legend, opaque background
plt.xticks(rotation=15)
plt.xlabel('Vehicle Class')
plt.ylabel('Count')
plt.show()`}
                output={`[Clustered Bar Chart: Ordered 'VClass' grouped by 'fuelType']
- Minicompact & Subcompact Cars: Strongly dominated by Premium Gasoline (blue).
- Compact & Large Cars: Premium Gasoline leads Regular Gasoline (orange).
- Midsize Cars: The only class where Regular Gasoline exceeds Premium Gasoline.`}
              />
            </div>
          )}

          {/* TAB 3: SOLUTIONS_BIV.PY */}
          {activeTab === 'solutions' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Verification call from Udacity&apos;s <code className="text-purple-300">solutions_biv.py</code> comparing your clustered bar chart and analytical takeaways against the reference solution.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-purple-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Clustered Bar Chart vs. Heat Map:</strong> Because there are only 5 &times; 2 = 10 combinations to plot, a clustered bar chart makes comparing bar heights faster and more intuitive than a heat map. If you use a heat map instead, always include both a colorbar and integer cell annotations (<code className="text-purple-300">annot=True, fmt=&apos;d&apos;</code>).
                </p>
              </div>

              <RunnablePythonCode
                code={`from solutions_biv import categorical_solution_1

# Verify your plot against Udacity's reference solution
categorical_solution_1()`}
                output={`I chose a clustered bar chart instead of a heat map in this case since there weren't a lot of numbers to plot. If you chose a heat map, did you remember to add a color bar and include annotations? From this plot, you can see that more cars use premium gas over regular gas, and that the smaller cars are biased towards the premium gas grade. It is only in midsize sedans where regular gasoline was used in more cars than premium gasoline.

[Reference Clustered Bar Chart: 'VClass' vs. 'fuelType' (Premium vs. Regular Gasoline)]`}
              />
            </div>
          )}

        </div>
      </div>
    </div>
  );
}