'use client';

import React, { useState } from 'react';
import { Search, Trash2, Replace, TrendingUp, Info, AlertTriangle } from 'lucide-react';
import RunnablePythonCode from '@/app/components/RunnablePythonCode';

export default function DealingWithNaN() {
  const [activeTab, setActiveTab] = useState<'detect' | 'drop' | 'fill' | 'interpolate'>('detect');

  return (
    <div className="space-y-8 text-slate-300 text-sm leading-relaxed">
      
      {/* 1. Encabezado */}
      <div className="space-y-2 pb-2 border-b border-slate-800/60">
        <div className="flex items-center gap-2 text-white">
          <Search className="text-emerald-400" size={18} />
          <h3 className="font-bold text-base">
            Dealing with NaN (Missing Values)
          </h3>
        </div>
        <p className="text-xs text-slate-400">
          Before training machine learning models, you must clean missing data—which Pandas represents as <code className="text-emerald-300">NaN</code> (<em>Not a Number</em>). In this lesson, you detect missing entries, eliminate them, or substitute them using constants, directional fills, or linear interpolation.
        </p>
      </div>

      {/* Quick Recall Reference Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-emerald-400 font-mono text-xs font-bold block">.isnull()</span>
          <span className="text-[11px] text-slate-400">Is Null (Check NaN)</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-cyan-400 font-mono text-xs font-bold block">.dropna()</span>
          <span className="text-[11px] text-slate-400">Drop NaN</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-purple-400 font-mono text-xs font-bold block">.fillna()</span>
          <span className="text-[11px] text-slate-400">Fill NaN (Constant)</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-purple-400 font-mono text-xs font-bold block">.ffill() / .bfill()</span>
          <span className="text-[11px] text-slate-400">Forward / Backward Fill</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800 col-span-2 sm:col-span-1">
          <span className="text-amber-400 font-mono text-xs font-bold block">.interpolate()</span>
          <span className="text-[11px] text-slate-400">Linear Estimate</span>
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
            <Search size={14} /> 1. Detect &amp; Count
          </button>
          <button 
            onClick={() => setActiveTab('drop')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'drop' 
                ? 'border-b-2 border-cyan-500 text-cyan-400 bg-slate-900' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Trash2 size={14} /> 2. Eliminate (.dropna)
          </button>
          <button 
            onClick={() => setActiveTab('fill')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'fill' 
                ? 'border-b-2 border-purple-500 text-purple-400 bg-slate-900' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Replace size={14} /> 3. Substitute (fillna / ffill / bfill)
          </button>
          <button 
            onClick={() => setActiveTab('interpolate')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'interpolate' 
                ? 'border-b-2 border-amber-500 text-amber-400 bg-slate-900' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <TrendingUp size={14} /> 4. Interpolate
          </button>
        </div>

        {/* Tab Content Areas */}
        <div className="p-5 min-h-[380px]">
          
          {/* TAB 1: Detect & Count */}
          {activeTab === 'detect' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                In large datasets with millions of rows, you cannot spot <code className="text-emerald-300">NaN</code> values visually. Because Pandas treats <code className="text-emerald-300">True = 1</code> and <code className="text-emerald-300">False = 0</code>, chaining <code className="text-emerald-300">.isnull().sum()</code> counts missing values per column, and adding a second <code className="text-emerald-300">.sum()</code> gives the grand total.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-slate-900/50 p-3 rounded border border-emerald-500/30">
                  <span className="text-emerald-400 font-mono text-xs font-bold block mb-1">.isnull().sum().sum()</span>
                  <p className="text-xs text-slate-400">First <code className="text-slate-200">.sum()</code> tallies <code className="text-slate-200">NaN</code>s down each column; second <code className="text-slate-200">.sum()</code> adds those column totals together.</p>
                </div>
                <div className="bg-slate-900/50 p-3 rounded border border-slate-800">
                  <span className="text-emerald-400 font-mono text-xs font-bold block mb-1">.count()</span>
                  <p className="text-xs text-slate-400">Does the opposite—counts the number of valid <strong>non-NaN</strong> values in every column.</p>
                </div>
              </div>

              <RunnablePythonCode
                code={`import pandas as pd

items2 = [
    {'bikes': 20, 'pants': 30, 'watches': 35, 'shirts': 15, 'shoes': 8, 'suits': 45},
    {'watches': 10, 'glasses': 50, 'bikes': 15, 'pants': 5, 'shirts': 2, 'shoes': 5, 'suits': 7},
    {'bikes': 20, 'pants': 30, 'watches': 35, 'glasses': 4, 'shoes': 10}
]
store_items = pd.DataFrame(items2, index=['store 1', 'store 2', 'store 3'])

# 1. Total NaN count across the entire DataFrame
print('Total NaN values:', store_items.isnull().sum().sum())

# 2. NaN count down each column
print('\\nNaN values per column:\\n', store_items.isnull().sum())

# 3. Non-NaN count per column
print('\\nNon-NaN values per column:\\n', store_items.count())`}
                output={`Total NaN values: 3\n\nNaN values per column:\n bikes      0\npants      0\nwatches    0\nshirts     1\nshoes      0\nsuits      1\nglasses    1\ndtype: int64\n\nNon-NaN values per column:\n bikes      3\npants      3\nwatches    3\nshirts     2\nshoes      3\nsuits      2\nglasses    2\ndtype: int64`}
              />
            </div>
          )}

          {/* TAB 2: Eliminate (.dropna) */}
          {activeTab === 'drop' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Use <code className="text-cyan-300">.dropna(axis)</code> (<em>Drop NaN</em>) to remove any row or column containing at least one missing value. Remember: <code className="text-cyan-300">axis=0</code> works <strong>down</strong> (rows), and <code className="text-cyan-300">axis=1</code> works <strong>across</strong> (columns).
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-slate-900/50 p-3 rounded border border-cyan-500/30">
                  <span className="text-cyan-400 font-mono text-xs font-bold block mb-1">.dropna(axis=0) → Drop Rows</span>
                  <p className="text-xs text-slate-400">Eliminates any <strong>row</strong> containing a <code className="text-slate-200">NaN</code> (only <code className="text-slate-200">store 2</code> survives).</p>
                </div>
                <div className="bg-slate-900/50 p-3 rounded border border-slate-800">
                  <span className="text-cyan-400 font-mono text-xs font-bold block mb-1">.dropna(axis=1) → Drop Columns</span>
                  <p className="text-xs text-slate-400">Eliminates any <strong>column</strong> containing a <code className="text-slate-200">NaN</code> (<code className="text-slate-200">shirts</code>, <code className="text-slate-200">suits</code>, <code className="text-slate-200">glasses</code> removed).</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-cyan-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Out-of-Place by Default:</strong> <code className="text-cyan-300">.dropna()</code> returns a new DataFrame without modifying the original. Pass <code className="text-cyan-300">inplace=True</code> if you want to mutate <code className="text-slate-200">store_items</code> directly.
                </p>
              </div>

              <RunnablePythonCode
                code={`import pandas as pd

items2 = [
    {'bikes': 20, 'pants': 30, 'watches': 35, 'shirts': 15, 'shoes': 8, 'suits': 45},
    {'watches': 10, 'glasses': 50, 'bikes': 15, 'pants': 5, 'shirts': 2, 'shoes': 5, 'suits': 7},
    {'bikes': 20, 'pants': 30, 'watches': 35, 'glasses': 4, 'shoes': 10}
]
store_items = pd.DataFrame(items2, index=['store 1', 'store 2', 'store 3'])

# Drop rows having NaN values (axis=0)
print("Drop rows (axis=0):\\n", store_items.dropna(axis=0))

# Drop columns having NaN values (axis=1)
print("\\nDrop columns (axis=1):\\n", store_items.dropna(axis=1))`}
                output={`Drop rows (axis=0):\n          bikes  pants  watches  shirts  shoes  suits  glasses\nstore 2     15      5       10     2.0      5    7.0     50.0\n\nDrop columns (axis=1):\n          bikes  pants  watches  shoes\nstore 1     20     30       35      8\nstore 2     15      5       10      5\nstore 3     20     30       35     10`}
              />
            </div>
          )}

          {/* TAB 3: Substitute (fillna / ffill / bfill) */}
          {activeTab === 'fill' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Instead of deleting data, you can substitute <code className="text-purple-300">NaN</code> values with a constant or copy neighboring values along a chosen axis:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="bg-slate-900/50 p-3 rounded border border-slate-800">
                  <span className="text-purple-400 font-mono text-xs font-bold block mb-1">.fillna(0) — Fill NaN</span>
                  <p className="text-xs text-slate-400">Replaces every <code className="text-slate-200">NaN</code> with a fixed value (e.g., <code className="text-slate-200">0</code>).</p>
                </div>
                <div className="bg-slate-900/50 p-3 rounded border border-purple-500/30">
                  <span className="text-purple-400 font-mono text-xs font-bold block mb-1">.ffill(axis) — Forward Fill</span>
                  <p className="text-xs text-slate-400">Copies the <strong>previous</strong> known value forward down a column (<code className="text-slate-200">axis=0</code>) or across a row (<code className="text-slate-200">axis=1</code>).</p>
                </div>
                <div className="bg-slate-900/50 p-3 rounded border border-purple-500/30">
                  <span className="text-purple-400 font-mono text-xs font-bold block mb-1">.bfill(axis) — Backward Fill</span>
                  <p className="text-xs text-slate-400">Copies the <strong>next</strong> known value backward up a column (<code className="text-slate-200">axis=0</code>) or across a row (<code className="text-slate-200">axis=1</code>).</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-amber-950/20 border border-amber-500/30 rounded">
                <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>Boundary Edge Case:</strong> <code className="text-purple-300">ffill(axis=0)</code> leaves <code className="text-slate-200">NaN</code> untouched if it sits in the <em>first</em> row (no previous value above it), while <code className="text-purple-300">bfill(axis=0)</code> leaves <code className="text-slate-200">NaN</code> untouched if it sits in the <em>last</em> row (no next value below it). All three methods are out-of-place unless you pass <code className="text-purple-300">inplace=True</code>.
                </p>
              </div>

              <RunnablePythonCode
                code={`import pandas as pd

items2 = [
    {'bikes': 20, 'pants': 30, 'watches': 35, 'shirts': 15, 'shoes': 8, 'suits': 45},
    {'watches': 10, 'glasses': 50, 'bikes': 15, 'pants': 5, 'shirts': 2, 'shoes': 5, 'suits': 7},
    {'bikes': 20, 'pants': 30, 'watches': 35, 'glasses': 4, 'shoes': 10}
]
store_items = pd.DataFrame(items2, index=['store 1', 'store 2', 'store 3'])

# 1. Fill NaN with 0
print("fillna(0):\\n", store_items.fillna(0))

# 2. Forward Fill across rows (axis=1) -> fills all NaNs using previous row value
print("\\nffill(axis=1) [Forward Fill across]:\\n", store_items.ffill(axis=1))

# 3. Backward Fill down columns (axis=0) -> fills store 1 glasses with 50.0
print("\\nbfill(axis=0) [Backward Fill down]:\\n", store_items.bfill(axis=0))`}
                output={`fillna(0):\n          bikes  pants  watches  shirts  shoes  suits  glasses\nstore 1     20     30       35    15.0      8   45.0      0.0\nstore 2     15      5       10     2.0      5    7.0     50.0\nstore 3     20     30       35     0.0     10    0.0      4.0\n\nffill(axis=1) [Forward Fill across]:\n          bikes  pants  watches  shirts  shoes  suits  glasses\nstore 1   20.0   30.0     35.0    15.0    8.0   45.0     45.0\nstore 2   15.0    5.0     10.0     2.0    5.0    7.0     50.0\nstore 3   20.0   30.0     35.0    35.0   10.0   10.0      4.0\n\nbfill(axis=0) [Backward Fill down]:\n          bikes  pants  watches  shirts  shoes  suits  glasses\nstore 1     20     30       35    15.0      8   45.0     50.0\nstore 2     15      5       10     2.0      5    7.0     50.0\nstore 3     20     30       35     NaN     10    NaN      4.0`}
              />
            </div>
          )}

          {/* TAB 4: Interpolate */}
          {activeTab === 'interpolate' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Use <code className="text-amber-300">.interpolate(method=&apos;linear&apos;, axis)</code> to estimate missing values mathematically between surrounding data points. For example, across <code className="text-amber-300">store 3</code> (<code className="text-amber-300">axis=1</code>), missing <code className="text-slate-200">shirts</code> sits between <code className="text-slate-200">35.0</code> and <code className="text-slate-200">10.0</code>, so linear interpolation estimates <code className="text-amber-300">22.5</code>.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  Just like <code className="text-amber-300">.ffill()</code>, <code className="text-amber-300">.interpolate(method=&apos;linear&apos;, axis=0)</code> cannot estimate a <code className="text-slate-200">NaN</code> in the very first row because there is no preceding data point, and it operates <strong>out-of-place</strong> by default.
                </p>
              </div>

              <RunnablePythonCode
                code={`import pandas as pd

items2 = [
    {'bikes': 20, 'pants': 30, 'watches': 35, 'shirts': 15, 'shoes': 8, 'suits': 45},
    {'watches': 10, 'glasses': 50, 'bikes': 15, 'pants': 5, 'shirts': 2, 'shoes': 5, 'suits': 7},
    {'bikes': 20, 'pants': 30, 'watches': 35, 'glasses': 4, 'shoes': 10}
]
store_items = pd.DataFrame(items2, index=['store 1', 'store 2', 'store 3'])

# 1. Linear interpolation down columns (axis=0)
print("Interpolate down (axis=0):\\n", store_items.interpolate(method='linear', axis=0))

# 2. Linear interpolation across rows (axis=1)
print("\\nInterpolate across (axis=1):\\n", store_items.interpolate(method='linear', axis=1))`}
                output={`Interpolate down (axis=0):\n          bikes  pants  watches  shirts  shoes  suits  glasses\nstore 1     20     30       35    15.0      8   45.0      NaN\nstore 2     15      5       10     2.0      5    7.0     50.0\nstore 3     20     30       35     2.0     10    7.0      4.0\n\nInterpolate across (axis=1):\n          bikes  pants  watches  shirts  shoes  suits  glasses\nstore 1   20.0   30.0     35.0    15.0    8.0   45.0     45.0\nstore 2   15.0    5.0     10.0     2.0    5.0    7.0     50.0\nstore 3   20.0   30.0     35.0    22.5   10.0    7.0      4.0`}
              />
            </div>
          )}

        </div>
      </div>
    </div>
  );
}