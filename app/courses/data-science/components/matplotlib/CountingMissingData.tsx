'use client';

import React, { useState } from 'react';
import { Search, Filter, BarChart3, Info, AlertCircle } from 'lucide-react';
import RunnablePythonCode from '@/app/components/RunnablePythonCode';

export default function CountingMissingData() {
  const [activeTab, setActiveTab] = useState<'detect' | 'prepare' | 'barplot'>('detect');

  return (
    <div className="space-y-8 text-slate-300 text-sm leading-relaxed">
      
      {/* 1. Encabezado */}
      <div className="space-y-2 pb-2 border-b border-slate-800/60">
        <div className="flex items-center gap-2 text-white">
          <Search className="text-emerald-400" size={18} />
          <h3 className="font-bold text-base">
            Counting Missing Data
          </h3>
        </div>
        <p className="text-xs text-slate-400">
          In large DataFrames containing missing values (<code className="text-emerald-300">None</code> or <code className="text-emerald-300">np.NaN</code>), you can count missing entries per column with <code className="text-emerald-300">.isna()</code> / <code className="text-emerald-300">.isnull()</code> and visualize those summarized counts as a bar chart using <code className="text-emerald-300">sb.barplot()</code>.
        </p>
      </div>

      {/* Quick Recall Reference Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-emerald-400 font-mono text-xs font-bold block">.isna() / .isnull()</span>
          <span className="text-[11px] text-slate-400">Aliases → Boolean NaN Mask</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-cyan-400 font-mono text-xs font-bold block">.isna().sum()</span>
          <span className="text-[11px] text-slate-400">Missing Count per Column</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-purple-400 font-mono text-xs font-bold block">sb.barplot(x, y)</span>
          <span className="text-[11px] text-slate-400">Plot Already-Summarized Data</span>
        </div>
      </div>

      {/* 2. Interactive Feature Tabs */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-inner">
        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-900/50 overflow-x-auto">
          <button 
            onClick={() => setActiveTab('detect')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'detect' 
                ? 'border-b-2 border-emerald-500 text-emerald-400 bg-slate-900' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Search size={14} /> 1. Load &amp; Detect NaNs
          </button>
          <button 
            onClick={() => setActiveTab('prepare')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'prepare' 
                ? 'border-b-2 border-cyan-500 text-cyan-400 bg-slate-900' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Filter size={14} /> 2. Prepare NaN Table
          </button>
          <button 
            onClick={() => setActiveTab('barplot')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'barplot' 
                ? 'border-b-2 border-purple-500 text-purple-400 bg-slate-900' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <BarChart3 size={14} /> 3. Plot with sb.barplot()
          </button>
        </div>

        {/* Tab Content Areas */}
        <div className="p-5 min-h-[380px]">
          
          {/* TAB 1: Load & Detect NaNs */}
          {activeTab === 'detect' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <code className="text-emerald-300">DataFrame.isna()</code> and <code className="text-emerald-300">DataFrame.isnull()</code> are exact aliases of each other. Both return a same-sized DataFrame of <code className="text-slate-200">True</code>/<code className="text-slate-200">False</code> values, which you can sum down each column with <code className="text-emerald-300">.sum()</code>.
              </p>

              <RunnablePythonCode
                code={`import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sb

# Step 1: Load the retail sales dataset
sales_data = pd.read_csv('sales-data.csv')
print("Shape:", sales_data.shape)

# Detect missing values (isna() and isnull() are aliases)
# sales_data.isnull()

# Count missing values per column
print("\\nMissing values per column:\\n", sales_data.isna().sum())`}
                output={`Shape: (8190, 12)\n\nMissing values per column:\n Store              0\nDate               0\nTemperature        0\nFuel_Price         0\nMarkDown1       4158\nMarkDown2       5269\nMarkDown3       4577\nMarkDown4       4726\nMarkDown5       4140\nCPI              585\nUnemployment     585\nIsHoliday          0\ndtype: int64`}
              />
            </div>
          )}

          {/* TAB 2: Prepare NaN Table */}
          {activeTab === 'prepare' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Before plotting, drop columns that do not have any missing values (such as <code className="text-cyan-300">Date</code>, <code className="text-cyan-300">Temperature</code>, and <code className="text-cyan-300">Fuel_Price</code>) and store the remaining column-wise NaN totals in a Series called <code className="text-cyan-300">na_counts</code>.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-cyan-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Why a different plot function?</strong> Because <code className="text-cyan-300">na_counts</code> is already <strong>summarized</strong> (column names mapped to integer totals) rather than raw tidy rows, you cannot pass it to <code className="text-slate-200">sb.countplot()</code>. Instead, you use <code className="text-purple-300">sb.barplot()</code>.
                </p>
              </div>

              <RunnablePythonCode
                code={`import pandas as pd

sales_data = pd.read_csv('sales-data.csv')

# Step 2: Drop columns without NaN values and sum missing entries
na_counts = sales_data.drop(['Date', 'Temperature', 'Fuel_Price'], axis=1).isna().sum()
print(na_counts)`}
                output={`Store              0\nMarkDown1       4158\nMarkDown2       5269\nMarkDown3       4577\nMarkDown4       4726\nMarkDown5       4140\nCPI              585\nUnemployment     585\nIsHoliday          0\ndtype: int64`}
              />
            </div>
          )}

          {/* TAB 3: Plot with sb.barplot() */}
          {activeTab === 'barplot' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Pass the column names (<code className="text-purple-300">na_counts.index.values</code>) to <code className="text-purple-300">x</code> and the missing counts (<code className="text-purple-300">na_counts</code>) to <code className="text-purple-300">y</code> in <code className="text-purple-300">sb.barplot()</code>, rotate the x-axis labels, and annotate each bar with its exact count using <code className="text-purple-300">plt.text()</code>.
              </p>

              <div className="flex items-start gap-3 p-3 bg-amber-950/20 border border-amber-500/30 rounded">
                <AlertCircle className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>countplot vs. barplot:</strong> Use <code className="text-emerald-300">sb.countplot()</code> when your data is <em>unsummarized</em> (tidy rows) so Seaborn counts for you. Use <code className="text-purple-300">sb.barplot()</code> when your data is <em>already summarized</em> into category-to-value pairs (or for bivariate summaries in Part 2).
                </p>
              </div>

              <RunnablePythonCode
                code={`import matplotlib.pyplot as plt
import seaborn as sb

# Step 3: Plot summarized NaN counts with seaborn.barplot()
sb.barplot(x=na_counts.index.values, y=na_counts)

# Rotate x-axis labels for readability
plt.xticks(rotation=90)

# Print exact count on top of each bar
for i in range(na_counts.shape[0]):
    count = na_counts.iloc[i]
    plt.text(i, count + 300, count, ha='center', va='top')

plt.show()`}
                output={`[Bar Chart: Missing value counts per column with 90° rotated labels and exact counts annotated above each bar]`}
              />
            </div>
          )}

        </div>
      </div>
    </div>
  );
}