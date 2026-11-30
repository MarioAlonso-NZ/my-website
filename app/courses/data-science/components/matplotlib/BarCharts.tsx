'use client';

import React, { useState } from 'react';
import { BarChart3, Palette, ArrowDownWideNarrow, RotateCw, Info, AlertTriangle } from 'lucide-react';
import RunnablePythonCode from '@/app/components/RunnablePythonCode';

export default function BarCharts() {
  const [activeTab, setActiveTab] = useState<'seaborn' | 'matplotlib' | 'ordering' | 'labels'>('seaborn');

  return (
    <div className="space-y-8 text-slate-300 text-sm leading-relaxed">
      
      {/* 1. Encabezado */}
      <div className="space-y-2 pb-2 border-b border-slate-800/60">
        <div className="flex items-center gap-2 text-white">
          <BarChart3 className="text-emerald-400" size={18} />
          <h3 className="font-bold text-base">
            Bar Charts (Seaborn &amp; Matplotlib)
          </h3>
        </div>
        <p className="text-xs text-slate-400">
          A <strong>bar chart</strong> depicts the distribution of a categorical variable. Each category level is represented by a bar whose height indicates the frequency (count) of data points in that category.
        </p>
      </div>

      {/* Quick Recall Reference Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-emerald-400 font-mono text-xs font-bold block">sb.countplot()</span>
          <span className="text-[11px] text-slate-400">Seaborn Frequency Bar Chart</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-cyan-400 font-mono text-xs font-bold block">plt.bar(x, y)</span>
          <span className="text-[11px] text-slate-400">Matplotlib Manual Bar Chart</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-purple-400 font-mono text-xs font-bold block">order=gen_order</span>
          <span className="text-[11px] text-slate-400">Sort Bars by Frequency</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-amber-400 font-mono text-xs font-bold block">plt.xticks(rotation=90)</span>
          <span className="text-[11px] text-slate-400">Rotate Category Labels</span>
        </div>
      </div>

      {/* 2. Interactive Feature Tabs */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-inner">
        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-900/50 overflow-x-auto">
          <button 
            onClick={() => setActiveTab('seaborn')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'seaborn' 
                ? 'border-b-2 border-emerald-500 text-emerald-400 bg-slate-900' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Palette size={14} /> 1. Seaborn countplot
          </button>
          <button 
            onClick={() => setActiveTab('matplotlib')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'matplotlib' 
                ? 'border-b-2 border-cyan-500 text-cyan-400 bg-slate-900' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <BarChart3 size={14} /> 2. Matplotlib plt.bar
          </button>
          <button 
            onClick={() => setActiveTab('ordering')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'ordering' 
                ? 'border-b-2 border-purple-500 text-purple-400 bg-slate-900' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <ArrowDownWideNarrow size={14} /> 3. Ordering Bars
          </button>
          <button 
            onClick={() => setActiveTab('labels')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'labels' 
                ? 'border-b-2 border-amber-500 text-amber-400 bg-slate-900' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <RotateCw size={14} /> 4. Labels &amp; Horizontal
          </button>
        </div>

        {/* Tab Content Areas */}
        <div className="p-5 min-h-[380px]">
          
          {/* TAB 1: Seaborn countplot */}
          {activeTab === 'seaborn' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Create a frequency bar chart directly from a DataFrame using <code className="text-emerald-300">sb.countplot()</code>. Using a single uniform color (<code className="text-emerald-300">base_color</code>) is usually preferred to avoid unnecessary visual distractions.
              </p>

              <div className="flex items-start gap-3 p-3 bg-amber-950/20 border border-amber-500/30 rounded">
                <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>Seaborn Version Note:</strong> Newer versions of Seaborn default to a single bar color. To display multiple colors per bar, pass <code className="text-amber-300">hue=&apos;generation_id&apos;</code>, <code className="text-amber-300">palette=&apos;deep&apos;</code>, and <code className="text-amber-300">legend=False</code>. Adding a trailing semicolon (<code className="text-slate-200">;</code>) suppresses extra matplotlib text output in Jupyter.
                </p>
              </div>

              <RunnablePythonCode
                code={`import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sb

pokemon = pd.read_csv('pokemon.csv')
print(pokemon.shape)

# Example 1: Vertical bar chart with different colors per bar
sb.countplot(data=pokemon, x='generation_id', hue='generation_id', palette='deep', legend=False);
plt.show()

# Example 2: Uniform single color (recommended to reduce distraction)
base_color = sb.color_palette()[0]
sb.countplot(data=pokemon, x='generation_id', color=base_color);
plt.show()`}
                output={`(807, 14)\n[Plot 1: Multi-color vertical bar chart of Pokemon by generation_id]\n[Plot 2: Uniform single-color vertical bar chart of Pokemon by generation_id]`}
              />
            </div>
          )}

          {/* TAB 2: Matplotlib plt.bar */}
          {activeTab === 'matplotlib' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                You can build the same bar chart manually in Matplotlib using <code className="text-cyan-300">plt.bar(x, y)</code>. Because Matplotlib does not count categories automatically, extract the unique labels with <code className="text-cyan-300">.unique()</code> and their counts with <code className="text-cyan-300">.value_counts(sort=False)</code>.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-slate-900/50 p-3 rounded border border-cyan-500/30">
                  <span className="text-cyan-400 font-mono text-xs font-bold block mb-1">.unique()</span>
                  <p className="text-xs text-slate-400">Returns the unique category values for the x-axis.</p>
                </div>
                <div className="bg-slate-900/50 p-3 rounded border border-slate-800">
                  <span className="text-cyan-400 font-mono text-xs font-bold block mb-1">.value_counts(sort=False)</span>
                  <p className="text-xs text-slate-400">Counts each category while keeping alignment with <code className="text-slate-200">.unique()</code>.</p>
                </div>
              </div>

              <RunnablePythonCode
                code={`import pandas as pd
import matplotlib.pyplot as plt

pokemon = pd.read_csv('pokemon.csv')

# Example 3: Vertical bar chart using Matplotlib
x = pokemon['generation_id'].unique()
y = pokemon['generation_id'].value_counts(sort=False)

plt.bar(x, y)
plt.xlabel('generation_id')
plt.ylabel('count')
plt.show()`}
                output={`[Matplotlib Bar Chart: generation_id counts with uniform single color]`}
              />
            </div>
          )}

          {/* TAB 3: Ordering Bars */}
          {activeTab === 'ordering' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                For <strong>nominal</strong> data, sorting bars by frequency makes patterns easier to read. Pass a custom list to <code className="text-purple-300">order=</code> (static) or compute the descending order dynamically from <code className="text-purple-300">.value_counts().index</code>.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-purple-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Ordinal Data Tip:</strong> For naturally ordered categories (e.g., low → medium → high), convert the column using Pandas&apos; <code className="text-purple-300">CategoricalDtype</code> so the order becomes innate to the column without repeating <code className="text-slate-200">order=</code> in every plot.
                </p>
              </div>

              <RunnablePythonCode
                code={`import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sb

pokemon = pd.read_csv('pokemon.csv')
base_color = sb.color_palette()[0]

# Example 4A: Static ordering
sb.countplot(data=pokemon, x='generation_id', color=base_color, order=[5, 1, 3, 4, 2, 7, 6]);
plt.show()

# Example 4B: Dynamic ordering by descending frequency
freq = pokemon['generation_id'].value_counts()
gen_order = freq.index

sb.countplot(data=pokemon, x='generation_id', color=base_color, order=gen_order);
plt.show()`}
                output={`[Plot 4A: Static ordered bars [5, 1, 3, 4, 2, 7, 6]]\n[Plot 4B: Dynamically ordered bars from highest to lowest frequency]`}
              />
            </div>
          )}

          {/* TAB 4: Labels & Horizontal */}
          {activeTab === 'labels' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                When category names are long or numerous (like <code className="text-amber-300">type_1</code>), labels overlap on the x-axis. Fix this by rotating the tick labels 90° counter-clockwise with <code className="text-amber-300">plt.xticks(rotation=90)</code>, or switch to a <strong>horizontal bar chart</strong> by assigning the column to <code className="text-amber-300">y=</code> instead of <code className="text-amber-300">x=</code>.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-slate-900/50 p-3 rounded border border-slate-800">
                  <span className="text-amber-400 font-mono text-xs font-bold block mb-1">plt.xticks(rotation=90)</span>
                  <p className="text-xs text-slate-400">Rotates the category text labels counter-clockwise while keeping bars vertical.</p>
                </div>
                <div className="bg-slate-900/50 p-3 rounded border border-amber-500/30">
                  <span className="text-amber-400 font-mono text-xs font-bold block mb-1">y=&apos;type_1&apos; (Horizontal)</span>
                  <p className="text-xs text-slate-400">Swaps axes so long category names remain horizontal and easy to read.</p>
                </div>
              </div>

              <RunnablePythonCode
                code={`import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sb

pokemon = pd.read_csv('pokemon.csv')
base_color = sb.color_palette()[0]

# Example 5: Rotate category labels 90 degrees counter-clockwise
sb.countplot(data=pokemon, x='type_1', color=base_color);
plt.xticks(rotation=90)
plt.show()

# Example 6: Horizontal bar chart ordered by frequency
type_order = pokemon['type_1'].value_counts().index
sb.countplot(data=pokemon, y='type_1', color=base_color, order=type_order);
plt.show()`}
                output={`[Plot 5: Vertical bar chart of type_1 with 90° rotated x-axis labels]\n[Plot 6: Horizontal bar chart of type_1 ordered from most to least frequent]`}
              />
            </div>
          )}

        </div>
      </div>
    </div>
  );
}