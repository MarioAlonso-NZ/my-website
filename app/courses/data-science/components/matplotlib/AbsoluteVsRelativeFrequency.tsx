'use client';

import React, { useState } from 'react';
import { Percent, Shuffle, AlignLeft, Maximize2, Info } from 'lucide-react';
import RunnablePythonCode from '@/app/components/RunnablePythonCode';

export default function AbsoluteVsRelativeFrequency() {
  const [activeTab, setActiveTab] = useState<'melt' | 'proportions' | 'horizontal-text' | 'vertical-text'>('melt');

  return (
    <div className="space-y-8 text-slate-300 text-sm leading-relaxed">
      
      {/* 1. Encabezado */}
      <div className="space-y-2 pb-2 border-b border-slate-800/60">
        <div className="flex items-center gap-2 text-white">
          <Percent className="text-emerald-400" size={18} />
          <h3 className="font-bold text-base">
            Absolute vs. Relative Frequency
          </h3>
        </div>
        <p className="text-xs text-slate-400">
          By default, <code className="text-emerald-300">sb.countplot()</code> plots <strong>absolute frequency</strong> (raw counts). To compare category levels as proportions of the whole (<strong>relative frequency</strong>), you can either relabel the count axis ticks into proportions or annotate percentages directly onto each bar.
        </p>
      </div>

      {/* Quick Recall Reference Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-emerald-400 font-mono text-xs font-bold block">df.melt()</span>
          <span className="text-[11px] text-slate-400">Unpivot Wide to Long</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-cyan-400 font-mono text-xs font-bold block">plt.xticks(locs, names)</span>
          <span className="text-[11px] text-slate-400">Relabel Axis Ticks</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-purple-400 font-mono text-xs font-bold block">plt.text(x, y, str)</span>
          <span className="text-[11px] text-slate-400">Annotate Bar Values</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-amber-400 font-mono text-xs font-bold block">rcParams[&apos;figure.figsize&apos;]</span>
          <span className="text-[11px] text-slate-400">Resize Plot Canvas</span>
        </div>
      </div>

      {/* 2. Interactive Feature Tabs */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-inner">
        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-900/50 overflow-x-auto">
          <button 
            onClick={() => setActiveTab('melt')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'melt' 
                ? 'border-b-2 border-emerald-500 text-emerald-400 bg-slate-900' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Shuffle size={14} /> 1. Data Wrangling (.melt)
          </button>
          <button 
            onClick={() => setActiveTab('proportions')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'proportions' 
                ? 'border-b-2 border-cyan-500 text-cyan-400 bg-slate-900' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Percent size={14} /> 2. Proportion Axis
          </button>
          <button 
            onClick={() => setActiveTab('horizontal-text')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'horizontal-text' 
                ? 'border-b-2 border-purple-500 text-purple-400 bg-slate-900' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <AlignLeft size={14} /> 3. Horizontal Labels
          </button>
          <button 
            onClick={() => setActiveTab('vertical-text')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'vertical-text' 
                ? 'border-b-2 border-amber-500 text-amber-400 bg-slate-900' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Maximize2 size={14} /> 4. Vertical Labels &amp; Size
          </button>
        </div>

        {/* Tab Content Areas */}
        <div className="p-5 min-h-[380px]">
          
          {/* TAB 1: Data Wrangling (.melt) */}
          {activeTab === 'melt' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                To count both <code className="text-emerald-300">type_1</code> and <code className="text-emerald-300">type_2</code> together, use <code className="text-emerald-300">DataFrame.melt()</code> to unpivot the table from wide to long format (doubling the 807 rows to 1,614 rows out-of-place).
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-slate-900/50 p-3 rounded border border-emerald-500/30">
                  <span className="text-emerald-400 font-mono text-xs font-bold block mb-1">id_vars &amp; value_vars</span>
                  <p className="text-xs text-slate-400"><code className="text-slate-200">id_vars</code> keeps identifier columns (<code className="text-slate-200">id</code>, <code className="text-slate-200">species</code>); <code className="text-slate-200">value_vars</code> specifies the columns to unpivot (<code className="text-slate-200">type_1</code>, <code className="text-slate-200">type_2</code>).</p>
                </div>
                <div className="bg-slate-900/50 p-3 rounded border border-slate-800">
                  <span className="text-emerald-400 font-mono text-xs font-bold block mb-1">var_name &amp; value_name</span>
                  <p className="text-xs text-slate-400">Names the two new columns: <code className="text-slate-200">type_level</code> (stores <code className="text-slate-200">&apos;type_1&apos;</code> or <code className="text-slate-200">&apos;type_2&apos;</code>) and <code className="text-slate-200">type</code> (stores the actual type value).</p>
                </div>
              </div>

              <RunnablePythonCode
                code={`import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sb

pokemon = pd.read_csv('pokemon.csv')

# Reshape pokemon from wide to long format (807 -> 1614 rows)
pkmn_types = pokemon.melt(
    id_vars=['id', 'species'],
    value_vars=['type_1', 'type_2'],
    var_name='type_level',
    value_name='type'
)

# Count frequencies in descending order and plot horizontal bar chart
type_counts = pkmn_types['type'].value_counts()
type_order = type_counts.index

base_color = sb.color_palette()[0]
sb.countplot(data=pkmn_types, y='type', color=base_color, order=type_order);
plt.show()`}
                output={`[Horizontal Bar Chart: Absolute counts of all Pokemon types (type_1 + type_2), ordered from 'water' down to 'ice']`}
              />
            </div>
          )}

          {/* TAB 2: Proportion Axis */}
          {activeTab === 'proportions' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Keep the exact same underlying count plot, but relabel the x-axis into <strong>relative proportions</strong> by computing evenly spaced tick locations (<code className="text-cyan-300">tick_props * n_pokemon</code>) and formatted string labels (<code className="text-cyan-300">tick_names</code>).
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-cyan-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Denominator Note:</strong> <code className="text-cyan-300">n_pokemon = pkmn_types[&apos;type&apos;].value_counts().sum()</code> divides by all <strong>1,212</strong> non-null type entries (not the 807 individual Pokémon), giving a maximum proportion of <code className="text-slate-200">~0.108</code>.
                </p>
              </div>

              <RunnablePythonCode
                code={`import numpy as np
import matplotlib.pyplot as plt
import seaborn as sb

# 1. Calculate total non-null types and maximum proportion
n_pokemon = pkmn_types['type'].value_counts().sum()
max_type_count = type_counts.iloc[0]
max_prop = max_type_count / n_pokemon
print(f"Max proportion: {max_prop:.6f}")

# 2. Create evenly spaced proportions and formatted string labels
tick_props = np.arange(0, max_prop, 0.02)
tick_names = ['{:0.2f}'.format(v) for v in tick_props]

# 3. Plot counts, then relabel x-axis ticks to proportions
base_color = sb.color_palette()[0]
sb.countplot(data=pkmn_types, y='type', color=base_color, order=type_order)
plt.xticks(tick_props * n_pokemon, tick_names)
plt.xlabel('proportion')
plt.show()`}
                output={`Max proportion: 0.108086\n[Horizontal Bar Chart: x-axis relabeled as 0.00, 0.02, 0.04, 0.06, 0.08, 0.10 with label 'proportion']`}
              />
            </div>
          )}

          {/* TAB 3: Horizontal Labels */}
          {activeTab === 'horizontal-text' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Instead of rescaling the axis, you can keep the raw counts on the axis and annotate the exact percentage directly next to each bar using <code className="text-purple-300">plt.text(x, y, text, va=&apos;center&apos;)</code>.
              </p>

              <RunnablePythonCode
                code={`import matplotlib.pyplot as plt
import seaborn as sb

base_color = sb.color_palette()[0]
sb.countplot(data=pkmn_types, y='type', color=base_color, order=type_order)

# Loop through each bar to print its percentage just to the right of the bar
for i in range(type_counts.shape[0]):
    count = type_counts.iloc[i]
    pct_string = '{:0.1f}'.format(100 * count / n_pokemon)
    plt.text(count + 1, i, pct_string, va='center')

plt.show()`}
                output={`[Horizontal Bar Chart: Raw count on x-axis with percentage values annotated to the right of each bar]`}
              />
            </div>
          )}

          {/* TAB 4: Vertical Labels & Size */}
          {activeTab === 'vertical-text' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                For a vertical bar chart, retrieve the bar positions and text objects using <code className="text-amber-300">locs, labels = plt.xticks(rotation=90)</code>, look up each category&apos;s count via <code className="text-amber-300">label.get_text()</code>, and place the percentage above each bar.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-amber-500/30 rounded">
                <Info className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>Prevent Text Clipping:</strong> If bar percentages overlap or get cut off, enlarge the figure dimensions in inches with <code className="text-amber-300">rcParams[&apos;figure.figsize&apos;] = 12, 8</code>.
                </p>
              </div>

              <RunnablePythonCode
                code={`import matplotlib.pyplot as plt
import seaborn as sb
from matplotlib import rcParams

# Increase figure size (width, height in inches) so labels stay readable
rcParams['figure.figsize'] = 12, 8

base_color = sb.color_palette()[0]
sb.countplot(data=pkmn_types, x='type', color=base_color, order=type_order)

# Get tick locations and label objects
locs, labels = plt.xticks(rotation=90)

# Annotate percentage above each vertical bar
for loc, label in zip(locs, labels):
    count = type_counts[label.get_text()]
    pct_string = '{:0.1f}%'.format(100 * count / n_pokemon)
    plt.text(loc, count + 2, pct_string, ha='center', color='black')

plt.show()`}
                output={`[Vertical Bar Chart (12x8 in): Rotated type labels with centered percentage text above each bar]`}
              />
            </div>
          )}

        </div>
      </div>
    </div>
  );
}