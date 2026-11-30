'use client';

import React, { useState } from 'react';
import { BarChart3, Wrench, Grid3X3, Type, Info, AlertTriangle } from 'lucide-react';
import RunnablePythonCode from '@/app/components/RunnablePythonCode';

export default function ClusteredBarCharts() {
  const [activeTab, setActiveTab] = useState<'prep' | 'clustered' | 'heatmap' | 'annotated'>('prep');

  return (
    <div className="space-y-8 text-slate-300 text-sm leading-relaxed">

      {/* 1. Header */}
      <div className="space-y-2 pb-2 border-b border-slate-800/60">
        <div className="flex items-center gap-2 text-white">
          <BarChart3 className="text-emerald-400" size={18} />
          <h3 className="font-bold text-base">
            Clustered Bar Charts &amp; Categorical Heat Maps
          </h3>
        </div>
        <p className="text-xs text-slate-400">
          Depicting the relationship between <strong>two categorical (qualitative) variables</strong> by adding a <code className="text-emerald-300">hue</code> grouping to <code className="text-emerald-300">sb.countplot()</code>, or by pivoting summarized counts into a 2D matrix for <code className="text-emerald-300">sb.heatmap()</code>.
        </p>
      </div>

      {/* 2. Quick Recall Reference Strip (Shorthand -> Full Name) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-emerald-400 font-mono text-xs font-bold block">hue=&apos;col&apos;</span>
          <span className="text-[11px] text-slate-400">Second Categorical Grouping Variable</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-cyan-400 font-mono text-xs font-bold block">.groupby().size()</span>
          <span className="text-[11px] text-slate-400">Count Rows per Category Combination</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-purple-400 font-mono text-xs font-bold block">df.pivot()</span>
          <span className="text-[11px] text-slate-400">Reshape Long Counts into 2D Matrix</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-amber-400 font-mono text-xs font-bold block">annot=True, fmt=&apos;d&apos;</span>
          <span className="text-[11px] text-slate-400">Display Exact Integer Cell Counts</span>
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
            <Wrench size={14} /> 1. Prep: VClass &amp; trans_type
          </button>
          <button
            onClick={() => setActiveTab('clustered')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'clustered'
                ? 'border-b-2 border-cyan-500 text-cyan-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <BarChart3 size={14} /> 2. Clustered Bar Chart (Ex 1)
          </button>
          <button
            onClick={() => setActiveTab('heatmap')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'heatmap'
                ? 'border-b-2 border-purple-500 text-purple-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Grid3X3 size={14} /> 3. Categorical Heat Map (Ex 2)
          </button>
          <button
            onClick={() => setActiveTab('annotated')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'annotated'
                ? 'border-b-2 border-amber-500 text-amber-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Type size={14} /> 4. Annotated Heat Map (Ex 3)
          </button>
        </div>

        {/* Tab Content Areas */}
        <div className="p-5 min-h-[380px]">

          {/* TAB 1: PREP STEPS */}
          {activeTab === 'prep' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Before plotting, prepare both categorical columns: (1) cast <code className="text-emerald-300">VClass</code> into an ordered categorical dtype, and (2) simplify the detailed <code className="text-emerald-300">trans</code> strings (e.g., <code className="text-emerald-300">&apos;Automatic (AM6)&apos;</code>) into a clean <code className="text-emerald-300">trans_type</code> column (<code className="text-emerald-300">&apos;Automatic&apos;</code> or <code className="text-emerald-300">&apos;Manual&apos;</code>) using <code className="text-emerald-300">.apply(lambda x: x.split()[0])</code>.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-emerald-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Why Feature-Engineer <code className="text-emerald-300">trans_type</code>?</strong> The raw <code className="text-emerald-300">trans</code> column contains dozens of transmission sub-types. Extracting the first word collapses it into two clean levels so the clustered bars stay readable.
                </p>
              </div>

              <RunnablePythonCode
                code={`import pandas as pd

fuel_econ = pd.read_csv('fuel-econ.csv')

# Prep Step 1: Convert 'VClass' into an ordered categorical type
sedan_classes = [
    'Minicompact Cars', 'Subcompact Cars', 'Compact Cars',
    'Midsize Cars', 'Large Cars'
]
vclasses = pd.api.types.CategoricalDtype(ordered=True, categories=sedan_classes)
fuel_econ['VClass'] = fuel_econ['VClass'].astype(vclasses)

# Prep Step 2: Extract 'Automatic' or 'Manual' from 'trans'
fuel_econ['trans_type'] = fuel_econ['trans'].apply(lambda x: x.split()[0])
print(fuel_econ[['VClass', 'trans', 'trans_type']].head(4))`}
                output={`            VClass              trans trans_type
0  Subcompact Cars    Automatic (AM6)  Automatic
1     Compact Cars  Automatic (AM-S6)  Automatic
2     Compact Cars     Automatic (S6)  Automatic
3     Compact Cars     Automatic (S6)  Automatic`}
              />
            </div>
          )}

          {/* TAB 2: EXAMPLE 1 - CLUSTERED BAR CHART */}
          {activeTab === 'clustered' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>Example 1:</strong> Extend a univariate <code className="text-cyan-300">sb.countplot()</code> into a bivariate <strong>clustered bar chart</strong> simply by adding <code className="text-cyan-300">hue=&apos;trans_type&apos;</code>. Bars are grouped into clusters by <code className="text-cyan-300">x</code> and ordered consistently by <code className="text-cyan-300">hue</code> within each cluster.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-cyan-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Reading the Clusters:</strong> Automatic transmissions outnumber Manual transmissions in every vehicle class, with the gap growing dramatically in larger sedans (<code className="text-cyan-300">Midsize Cars</code> and <code className="text-cyan-300">Large Cars</code>).
                </p>
              </div>

              <RunnablePythonCode
                code={`import matplotlib.pyplot as plt
import seaborn as sb

# Plot clustered bar chart with hue for the second categorical variable
sb.countplot(data=fuel_econ, x='VClass', hue='trans_type')
plt.xticks(rotation=15)
plt.show()`}
                output={`[Clustered Bar Chart: 'VClass' on X-axis, grouped by 'trans_type' (Automatic vs. Manual)]
- Five clusters ordered from Minicompact Cars to Large Cars.
- Automatic (blue) bars dominate every class; Manual (orange) bars shrink sharply for Midsize and Large Cars.`}
              />
            </div>
          )}

          {/* TAB 3: EXAMPLE 2 - CATEGORICAL HEAT MAP */}
          {activeTab === 'heatmap' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>Example 2 (Alternative Approach):</strong> Use <code className="text-purple-300">sb.heatmap()</code> as a 2D version of a bar chart. Unlike <code className="text-purple-300">countplot()</code>, you cannot pass the raw DataFrame—you must first summarize counts into a 2D matrix using <code className="text-purple-300">.groupby().size()</code>, <code className="text-purple-300">.reset_index(name=&apos;count&apos;)</code>, and <code className="text-purple-300">.pivot()</code>.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-purple-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>3-Step Matrix Pipeline:</strong> <code className="text-purple-300">groupby().size()</code> produces a MultiIndex Series → <code className="text-purple-300">reset_index(name=&apos;count&apos;)</code> converts it to a 3-column DataFrame → <code className="text-purple-300">pivot()</code> turns it into a 5&times;2 grid ready for <code className="text-purple-300">sb.heatmap()</code>.
                </p>
              </div>

              <RunnablePythonCode
                code={`# 1. Count combinations of VClass and trans_type (returns a Series)
ct_counts = fuel_econ.groupby(['VClass', 'trans_type']).size()

# 2. Convert Series into a 3-column DataFrame
ct_counts = ct_counts.reset_index(name='count')

# 3. Pivot into a 2D matrix (VClass on rows, trans_type on columns)
ct_counts = ct_counts.pivot(index='VClass', columns='trans_type', values='count')
print(ct_counts)

# 4. Plot the categorical heat map
sb.heatmap(ct_counts)
plt.show()`}
                output={`trans_type        Automatic  Manual
VClass                             
Minicompact Cars        188     133
Subcompact Cars         502     171
Compact Cars            784     338
Midsize Cars            989     199
Large Cars              605      20

[Categorical Heat Map: 5 rows (VClass) x 2 columns (Automatic, Manual)]
- Brighter cells indicate higher counts (peaking at Midsize Automatic = 989); darkest cell is Large Manual = 20.`}
              />
            </div>
          )}

          {/* TAB 4: EXAMPLE 3 - ANNOTATED HEAT MAP */}
          {activeTab === 'annotated' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>Example 3:</strong> Add <code className="text-amber-300">annot=True</code> to print exact counts inside every cell, and pass <code className="text-amber-300">fmt=&apos;d&apos;</code> so numbers display as clean integers instead of Seaborn&apos;s default two-digit precision.
              </p>

              <div className="flex items-start gap-3 p-3 bg-amber-950/20 border border-amber-500/30 rounded">
                <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>Watch Out (<code className="text-amber-300">NaN</code> Formatting Trap):</strong> Using <code className="text-amber-300">fmt=&apos;d&apos;</code> will raise a <code className="text-amber-300">ValueError</code> if any cell in your pivoted table has a missing count (<code className="text-amber-300">NaN</code>, which makes the column float). In that case, use <code className="text-amber-300">fmt=&apos;.0f&apos;</code> instead!
                </p>
              </div>

              <RunnablePythonCode
                code={`# Display exact integer counts inside each heatmap cell
# Use fmt='.0f' instead of fmt='d' if any cells contain NaN (zero counts)
sb.heatmap(ct_counts, annot=True, fmt='d')
plt.show()`}
                output={`[Annotated Categorical Heat Map (annot=True, fmt='d')]
- Exact integer counts overlaid in each cell (e.g., 989, 784, 605, ..., 20) with automatic light/dark text contrast.`}
              />
            </div>
          )}

        </div>
      </div>
    </div>
  );
}