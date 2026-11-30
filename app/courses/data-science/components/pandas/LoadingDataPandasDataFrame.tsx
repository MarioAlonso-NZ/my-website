'use client';

import React, { useState } from 'react';
import { FileSpreadsheet, BarChart3, GitMerge, Layers, Info } from 'lucide-react';
import RunnablePythonCode from '@/app/components/RunnablePythonCode';

export default function LoadingDataPandasDataFrame() {
  const [activeTab, setActiveTab] = useState<'load' | 'stats' | 'corr' | 'groupby'>('load');

  return (
    <div className="space-y-8 text-slate-300 text-sm leading-relaxed">
      
      {/* 1. Encabezado */}
      <div className="space-y-2 pb-2 border-b border-slate-800/60">
        <div className="flex items-center gap-2 text-white">
          <FileSpreadsheet className="text-emerald-400" size={18} />
          <h3 className="font-bold text-base">
            Loading Data into a Pandas DataFrame
          </h3>
        </div>
        <p className="text-xs text-slate-400">
          In real-world machine learning workflows, you load external datasets—most commonly <strong>CSV</strong> (<em>Comma Separated Values</em>) files—directly into Pandas DataFrames using <code className="text-emerald-300">pd.read_csv()</code>, then inspect, summarize, correlate, and group them.
        </p>
      </div>

      {/* Quick Recall Reference Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-emerald-400 font-mono text-xs font-bold block">pd.read_csv()</span>
          <span className="text-[11px] text-slate-400">Read Comma Separated Values</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-cyan-400 font-mono text-xs font-bold block">.describe()</span>
          <span className="text-[11px] text-slate-400">Descriptive Statistics</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-purple-400 font-mono text-xs font-bold block">.corr()</span>
          <span className="text-[11px] text-slate-400">Pairwise Correlation</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-amber-400 font-mono text-xs font-bold block">.groupby()</span>
          <span className="text-[11px] text-slate-400">Group &amp; Aggregate Rows</span>
        </div>
      </div>

      {/* 2. Interactive Feature Tabs */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-inner">
        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-900/50 overflow-x-auto">
          <button 
            onClick={() => setActiveTab('load')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'load' 
                ? 'border-b-2 border-emerald-500 text-emerald-400 bg-slate-900' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <FileSpreadsheet size={14} /> 1. Load &amp; Inspect
          </button>
          <button 
            onClick={() => setActiveTab('stats')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'stats' 
                ? 'border-b-2 border-cyan-500 text-cyan-400 bg-slate-900' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <BarChart3 size={14} /> 2. Descriptive Stats
          </button>
          <button 
            onClick={() => setActiveTab('corr')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'corr' 
                ? 'border-b-2 border-purple-500 text-purple-400 bg-slate-900' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <GitMerge size={14} /> 3. Correlation (.corr)
          </button>
          <button 
            onClick={() => setActiveTab('groupby')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'groupby' 
                ? 'border-b-2 border-amber-500 text-amber-400 bg-slate-900' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Layers size={14} /> 4. Grouping (.groupby)
          </button>
        </div>

        {/* Tab Content Areas */}
        <div className="p-5 min-h-[380px]">
          
          {/* TAB 1: Load & Inspect */}
          {activeTab === 'load' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Load <code className="text-emerald-300">GOOG.csv</code> (3,313 rows × 7 columns of Yahoo Finance stock data) with <code className="text-emerald-300">pd.read_csv()</code>. For large datasets, inspect slices using <code className="text-emerald-300">.head(N)</code> and <code className="text-emerald-300">.tail(N)</code>, and verify data cleanliness with <code className="text-emerald-300">.isnull().any()</code>.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="bg-slate-900/50 p-3 rounded border border-emerald-500/30">
                  <span className="text-emerald-400 font-mono text-xs font-bold block mb-1">.head(N)</span>
                  <p className="text-xs text-slate-400">Displays the first <strong>N</strong> rows (defaults to <code className="text-slate-200">5</code>).</p>
                </div>
                <div className="bg-slate-900/50 p-3 rounded border border-slate-800">
                  <span className="text-emerald-400 font-mono text-xs font-bold block mb-1">.tail(N)</span>
                  <p className="text-xs text-slate-400">Displays the last <strong>N</strong> rows (defaults to <code className="text-slate-200">5</code>).</p>
                </div>
                <div className="bg-slate-900/50 p-3 rounded border border-slate-800">
                  <span className="text-emerald-400 font-mono text-xs font-bold block mb-1">.isnull().any()</span>
                  <p className="text-xs text-slate-400">Returns <code className="text-slate-200">True/False</code> per column indicating if any <code className="text-slate-200">NaN</code> exists.</p>
                </div>
              </div>

              <RunnablePythonCode
                code={`import pandas as pd

# Load Google stock data from CSV into a DataFrame
google_stock = pd.read_csv('./GOOG.csv')

print('Type:', type(google_stock))
print('Shape:', google_stock.shape)

# Inspect first 3 rows and last 2 rows
print('\\nFirst 3 rows (.head(3)):\\n', google_stock.head(3))
print('\\nLast 2 rows (.tail(2)):\\n', google_stock.tail(2))

# Check if any column contains a NaN value
print('\\nAny NaN values?\\n', google_stock.isnull().any())`}
                output={`Type: <class 'pandas.core.frame.DataFrame'>\nShape: (3313, 7)\n\nFirst 3 rows (.head(3)):\n          Date       Open       High        Low      Close  Adj Close    Volume\n0  2004-08-19  49.676899  51.693783  47.669952  49.845802  49.845802  44994500\n1  2004-08-20  50.178635  54.187561  49.925285  53.805050  53.805050  23005800\n2  2004-08-23  55.017166  56.373344  54.172661  54.346527  54.346527  18393200\n\nLast 2 rows (.tail(2)):\n             Date        Open        High    Low       Close   Adj Close   Volume\n3311  2017-10-12  987.450012  994.119995  985.0  987.830017  987.830017  1262400\n3312  2017-10-13  992.000000  997.210022  989.0  989.679993  989.679993  1157700\n\nAny NaN values?\n Date         False\nOpen         False\nHigh         False\nLow          False\nClose        False\nAdj Close    False\nVolume       False\ndtype: bool`}
              />
            </div>
          )}

          {/* TAB 2: Descriptive Stats */}
          {activeTab === 'stats' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Use <code className="text-cyan-300">.describe()</code> to generate a full statistical summary (<code className="text-slate-200">count</code>, <code className="text-slate-200">mean</code>, <code className="text-slate-200">std</code>, <code className="text-slate-200">min</code>, quartiles, <code className="text-slate-200">max</code>) across the whole DataFrame or on a single column, or call individual aggregators like <code className="text-cyan-300">.min()</code>, <code className="text-cyan-300">.max()</code>, and <code className="text-cyan-300">.mean(numeric_only=True)</code>.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-cyan-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  Pass <code className="text-cyan-300">numeric_only=True</code> to <code className="text-cyan-300">.mean()</code> so Pandas ignores the string <code className="text-slate-200">Date</code> column when computing column averages.
                </p>
              </div>

              <RunnablePythonCode
                code={`import pandas as pd

google_stock = pd.read_csv('./GOOG.csv')

# 1. Descriptive statistics on a single column
print("Adj Close summary:\\n", google_stock['Adj Close'].describe())

# 2. Individual statistical operations
print("\\nMinimum Close value:", google_stock['Close'].min())
print("\\nAverage value of each numeric column:\\n", google_stock.mean(numeric_only=True))`}
                output={`Adj Close summary:\n count    3313.000000\nmean      380.072458\nstd       223.853780\nmin        49.681866\n25%       226.407440\n50%       293.029114\n75%       536.690002\nmax       989.679993\nName: Adj Close, dtype: float64\n\nMinimum Close value: 49.681866\n\nAverage value of each numeric column:\n Open         3.801861e+02\nHigh         3.834937e+02\nLow          3.765193e+02\nClose        3.800725e+02\nAdj Close    3.800725e+02\nVolume       8.038476e+06\ndtype: float64`}
              />
            </div>
          )}

          {/* TAB 3: Correlation (.corr) */}
          {activeTab === 'corr' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Use <code className="text-purple-300">.corr(numeric_only=True)</code> to measure how strongly numeric columns move together.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="bg-slate-900/50 p-3 rounded border border-purple-500/30">
                  <span className="text-purple-400 font-mono text-xs font-bold block mb-1">Value ≈ 1.0</span>
                  <p className="text-xs text-slate-400">Strong positive correlation (e.g., <code className="text-slate-200">Open</code> vs. <code className="text-slate-200">Close</code>).</p>
                </div>
                <div className="bg-slate-900/50 p-3 rounded border border-slate-800">
                  <span className="text-purple-400 font-mono text-xs font-bold block mb-1">Value ≈ 0.0</span>
                  <p className="text-xs text-slate-400">No linear correlation between the two columns.</p>
                </div>
                <div className="bg-slate-900/50 p-3 rounded border border-slate-800">
                  <span className="text-purple-400 font-mono text-xs font-bold block mb-1">Value &lt; 0.0</span>
                  <p className="text-xs text-slate-400">Inverse relationship (e.g., <code className="text-slate-200">Volume</code> vs. <code className="text-slate-200">Open</code> at <code className="text-slate-200">-0.56</code>).</p>
                </div>
              </div>

              <RunnablePythonCode
                code={`import pandas as pd

google_stock = pd.read_csv('./GOOG.csv')

# Display pairwise correlation matrix between numeric columns
print(google_stock.corr(numeric_only=True))`}
                output={`               Open      High       Low     Close  Adj Close    Volume\nOpen       1.000000  0.999904  0.999845  0.999745   0.999745 -0.564258\nHigh       0.999904  1.000000  0.999834  0.999868   0.999868 -0.562749\nLow        0.999845  0.999834  1.000000  0.999899   0.999899 -0.567007\nClose      0.999745  0.999868  0.999899  1.000000   1.000000 -0.564967\nAdj Close  0.999745  0.999868  0.999899  1.000000   1.000000 -0.564967\nVolume    -0.564258 -0.562749 -0.567007 -0.564967  -0.564967  1.000000`}
              />
            </div>
          )}

          {/* TAB 4: Grouping (.groupby) */}
          {activeTab === 'groupby' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                The <code className="text-amber-300">.groupby()</code> method splits a DataFrame into groups based on one or more columns, then applies an aggregation function like <code className="text-amber-300">.sum()</code> or <code className="text-amber-300">.mean()</code> to each group.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-slate-900/50 p-3 rounded border border-amber-500/30">
                  <span className="text-amber-400 font-mono text-xs font-bold block mb-1">Single Column Group</span>
                  <p className="text-xs text-slate-400"><code className="text-slate-200">data.groupby([&apos;Year&apos;])[&apos;Salary&apos;].sum()</code> calculates total payroll per year.</p>
                </div>
                <div className="bg-slate-900/50 p-3 rounded border border-slate-800">
                  <span className="text-amber-400 font-mono text-xs font-bold block mb-1">Multi-Column Group</span>
                  <p className="text-xs text-slate-400"><code className="text-slate-200">data.groupby([&apos;Year&apos;, &apos;Department&apos;])[&apos;Salary&apos;].sum()</code> breaks down payroll by department within each year.</p>
                </div>
              </div>

              <RunnablePythonCode
                code={`import pandas as pd

# Load fake_company.csv
data = pd.read_csv('./fake_company.csv')

# 1. Total salary spent each year
print("Total salary per year:\\n", data.groupby(['Year'])['Salary'].sum())

# 2. Average salary per year
print("\\nAverage salary per year:\\n", data.groupby(['Year'])['Salary'].mean())

# 3. Salary distribution per department per year
print("\\nSalary by Year & Department:\\n", data.groupby(['Year', 'Department'])['Salary'].sum())`}
                output={`Total salary per year:\n Year\n1990    153000\n1991    162000\n1992    174000\nName: Salary, dtype: int64\n\nAverage salary per year:\n Year\n1990    51000.0\n1991    54000.0\n1992    58000.0\nName: Salary, dtype: float64\n\nSalary by Year & Department:\n Year  Department\n1990  Admin          55000\n      HR             50000\n      RD             48000\n1991  Admin          60000\n      HR             52000\n      RD             50000\n1992  Admin         122000\n      RD             52000\nName: Salary, dtype: int64`}
              />
            </div>
          )}

        </div>
      </div>
    </div>
  );
}