'use client';

import React, { useState } from 'react';
import { LayoutGrid, BarChart3, CheckCircle2, Info, AlertTriangle } from 'lucide-react';
import RunnablePythonCode from '@/app/components/RunnablePythonCode';

export default function AdditionalPlotPractice() {
  const [activeTab, setActiveTab] = useState<'task1' | 'task2' | 'solutions'>('task1');

  return (
    <div className="space-y-8 text-slate-300 text-sm leading-relaxed">

      {/* 1. Header */}
      <div className="space-y-2 pb-2 border-b border-slate-800/60">
        <div className="flex items-center gap-2 text-white">
          <LayoutGrid className="text-emerald-400" size={18} />
          <h3 className="font-bold text-base">
            Additional Plot Practice (Faceting &amp; Adapted Bar Charts)
          </h3>
        </div>
        <p className="text-xs text-slate-400">
          Hands-on bivariate practice from <code className="text-emerald-300">Additional_Plot_Practice.ipynb</code>: filtering manufacturers with &ge; 80 cars, ordering by mean <code className="text-emerald-300">comb</code>, and comparing distributions via <code className="text-emerald-300">sb.FacetGrid()</code> and a horizontal <code className="text-emerald-300">sb.barplot()</code>.
        </p>
      </div>

      {/* 2. Quick Recall Reference Strip (Shorthand -> Full Name) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-emerald-400 font-mono text-xs font-bold block">make_counts &gt;= 80</span>
          <span className="text-[11px] text-slate-400">Filter High-Frequency Manufacturers</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-cyan-400 font-mono text-xs font-bold block">col_order=comb_order</span>
          <span className="text-[11px] text-slate-400">Sort Facets by Mean Fuel Efficiency</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-purple-400 font-mono text-xs font-bold block">g.set_titles(&apos;&#123;col_name&#125;&apos;)</span>
          <span className="text-[11px] text-slate-400">Clean Facet Titles (Drop &quot;make =&quot;)</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-amber-400 font-mono text-xs font-bold block">errorbar=&apos;sd&apos;</span>
          <span className="text-[11px] text-slate-400">Standard Deviation Error Bars</span>
        </div>
      </div>

      {/* 3. Interactive Feature Tabs */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-inner">
        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-900/50 overflow-x-auto">
          <button
            onClick={() => setActiveTab('task1')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'task1'
                ? 'border-b-2 border-emerald-500 text-emerald-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <LayoutGrid size={14} /> 1. Task 1: Faceted Histograms
          </button>
          <button
            onClick={() => setActiveTab('task2')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'task2'
                ? 'border-b-2 border-cyan-500 text-cyan-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <BarChart3 size={14} /> 2. Task 2: Mean Bar Chart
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

          {/* TAB 1: TASK 1 */}
          {activeTab === 'task1' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>Task 1:</strong> Plot the distribution of <code className="text-emerald-300">comb</code> (mpg) by <code className="text-emerald-300">make</code> for all 18 manufacturers with at least 80 cars. Sort panels from highest to lowest mean fuel efficiency and wrap into a 6-column by 3-row <code className="text-emerald-300">FacetGrid</code>.
              </p>

              <div className="flex items-start gap-3 p-3 bg-amber-950/20 border border-amber-500/30 rounded">
                <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>Watch Out (Dominant Sample Size):</strong> BMW has nearly twice as many cars as the second-largest maker (Mercedes-Benz), stretching the shared y-axis. Normalizing to relative frequency or density (or using <code className="text-amber-300">sharey=False</code>) makes smaller-count manufacturers easier to inspect.
                </p>
              </div>

              <RunnablePythonCode
                code={`import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sb

fuel_econ = pd.read_csv('../data/fuel_econ.csv')

# 1. Filter to manufacturers with at least 80 cars
make_counts = fuel_econ['make'].value_counts()
most_makes = make_counts[make_counts >= 80].index
fuel_econ_sub = fuel_econ.loc[fuel_econ['make'].isin(most_makes)]

# 2. Compute mean 'comb' per manufacturer and sort descending
make_means = fuel_econ_sub.groupby('make')['comb'].mean()
comb_order = make_means.sort_values(ascending=False).index

# 3. Plot faceted histograms with shared bin edges
bins = np.arange(12, 58 + 2, 2)
g = sb.FacetGrid(
    data=fuel_econ_sub,
    col='make',
    col_wrap=6,
    height=2,
    col_order=comb_order
)
g.map(plt.hist, 'comb', bins=bins)
g.set_titles('{col_name}')
plt.show()`}
                output={`[3-Row x 6-Col FacetGrid of 18 Manufacturers (Shared Bin Width = 2 mpg)]
- Ordered from highest average mpg (top-left) to lowest average mpg (bottom-right).
- Clean facet titles display only the manufacturer name via g.set_titles('{col_name}').`}
              />
            </div>
          )}

          {/* TAB 2: TASK 2 */}
          {activeTab === 'task2' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>Task 2:</strong> Reusing <code className="text-cyan-300">fuel_econ_sub</code> and <code className="text-cyan-300">comb_order</code>, plot the mean fuel efficiency for each manufacturer using a horizontal <code className="text-cyan-300">sb.barplot()</code> with standard deviation error bars (<code className="text-cyan-300">errorbar=&apos;sd&apos;</code>).
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-cyan-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Why Horizontal?</strong> With 18 manufacturer names, placing <code className="text-cyan-300">y=&apos;make&apos;</code> and <code className="text-cyan-300">x=&apos;comb&apos;</code> keeps every label crisp and readable without cramming or rotating text along the x-axis.
                </p>
              </div>

              <RunnablePythonCode
                code={`base_color = sb.color_palette()[0]

# Horizontal barplot ordered from highest to lowest mean fuel efficiency
sb.barplot(
    data=fuel_econ_sub,
    x='comb',
    y='make',
    color=base_color,
    order=comb_order,
    errorbar='sd'
)
plt.xlabel('Average Combined Fuel Eff. (mpg)')
plt.ylabel('Manufacturer')
plt.show()`}
                output={`[Horizontal Adapted Bar Chart: 18 Manufacturers Ranked by Mean 'comb' (mpg)]
- Uniform blue bars ordered top-to-bottom from highest to lowest average fuel efficiency.
- Horizontal whiskers represent the standard deviation of car mileages within each make.`}
              />
            </div>
          )}

          {/* TAB 3: SOLUTIONS_BIV.PY */}
          {activeTab === 'solutions' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Verification calls from Udacity&apos;s <code className="text-purple-300">solutions_biv.py</code> comparing both the 6&times;3 faceted histogram grid and the horizontal mean bar chart against the reference solutions.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-purple-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Pairing Both Views:</strong> Task 2&apos;s horizontal bar chart gives an instant ranking of manufacturer averages and spread, while Task 1&apos;s faceted histograms reveal the underlying distribution shapes (skewness, multi-modality, and sample size differences like BMW).
                </p>
              </div>

              <RunnablePythonCode
                code={`from solutions_biv import additionalplot_solution_1, additionalplot_solution_2

# Verify Task 1 (6x3 FacetGrid sorted by mean mpg)
additionalplot_solution_1()

# Verify Task 2 (Horizontal barplot with SD error bars)
additionalplot_solution_2()`}
                output={`Due to the large number of manufacturers to plot, I've gone with a faceted plot of histograms rather than a single figure like a box plot. As part of setting up the FacetGrid object, I have sorted the manufacturers by average mileage, and wrapped the faceting into a six column by three row grid.

Seaborn's barplot function makes short work of this exercise. Since there are a lot of 'make' levels, I've made it a horizontal bar chart. In addition, I've set the error bars to represent the standard deviation of the car mileages.`}
              />
            </div>
          )}

        </div>
      </div>
    </div>
  );
}