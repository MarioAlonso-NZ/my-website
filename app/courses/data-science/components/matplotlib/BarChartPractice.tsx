'use client';

import React, { useState } from 'react';
import { BarChart3, Layers, SlidersHorizontal, CheckCircle2, Info, AlertTriangle } from 'lucide-react';
import RunnablePythonCode from '@/app/components/RunnablePythonCode';

export default function BarChartPractice() {
  const [activeTab, setActiveTab] = useState<'task1' | 'task2_melt' | 'task2_plot' | 'solutions'>('task1');

  return (
    <div className="space-y-8 text-slate-300 text-sm leading-relaxed">

      {/* 1. Header */}
      <div className="space-y-2 pb-2 border-b border-slate-800/60">
        <div className="flex items-center gap-2 text-white">
          <BarChart3 className="text-emerald-400" size={18} />
          <h3 className="font-bold text-base">
            Bar Chart Practice (Pokémon Dataset)
          </h3>
        </div>
        <p className="text-xs text-slate-400">
          Hands-on univariate categorical plotting from <code className="text-emerald-300">Bar_Chart_Practice.ipynb</code>: plotting generation counts with <code className="text-emerald-300">sb.countplot()</code>, reshaping dual types with <code className="text-emerald-300">df.melt()</code>, and converting raw counts into <strong>relative frequencies</strong>.
        </p>
      </div>

      {/* 2. Quick Recall Reference Strip (Shorthand -> Full Name) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-emerald-400 font-mono text-xs font-bold block">sb.countplot()</span>
          <span className="text-[11px] text-slate-400">Seaborn Frequency Bar Chart</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-cyan-400 font-mono text-xs font-bold block">df.melt()</span>
          <span className="text-[11px] text-slate-400">Unpivot Wide Columns to Long</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-purple-400 font-mono text-xs font-bold block">plt.xticks()</span>
          <span className="text-[11px] text-slate-400">Custom X-Axis Tick Positions &amp; Labels</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-amber-400 font-mono text-xs font-bold block">.nunique()</span>
          <span className="text-[11px] text-slate-400">Count of Unique Values</span>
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
            <BarChart3 size={14} /> 1. Task 1: Generations
          </button>
          <button
            onClick={() => setActiveTab('task2_melt')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'task2_melt'
                ? 'border-b-2 border-cyan-500 text-cyan-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Layers size={14} /> 2. Task 2: Melt &amp; Counts
          </button>
          <button
            onClick={() => setActiveTab('task2_plot')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'task2_plot'
                ? 'border-b-2 border-purple-500 text-purple-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <SlidersHorizontal size={14} /> 3. Task 2: Relative Bar Chart
          </button>
          <button
            onClick={() => setActiveTab('solutions')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'solutions'
                ? 'border-b-2 border-amber-500 text-amber-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <CheckCircle2 size={14} /> 4. solutions_univ.py
          </button>
        </div>

        {/* Tab Content Areas */}
        <div className="p-5 min-h-[380px]">

          {/* TAB 1: TASK 1 */}
          {activeTab === 'task1' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>TO DO Task 1:</strong> Display the count of Pokémon introduced in each generation using <code className="text-emerald-300">generation_id</code>. Use a single uniform <code className="text-emerald-300">base_color</code> from <code className="text-emerald-300">sb.color_palette()[0]</code> and keep the natural chronological order (Generations 1–7).
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-emerald-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Why No Sorting Here?</strong> Because <code className="text-emerald-300">generation_id</code> is an ordered sequence, preserving 1 → 7 lets you see how new Pokémon releases rose and fell across generations (peaking at Gen 5 with 156).
                </p>
              </div>

              <RunnablePythonCode
                code={`import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sb

pokemon = pd.read_csv('../data/pokemon.csv')

# Quick look at counts per generation
print(pokemon['generation_id'].value_counts().sort_index())

# Plot vertical bar chart with a single uniform color
base_color = sb.color_palette()[0]
sb.countplot(data=pokemon, x='generation_id', color=base_color)
plt.show()`}
                output={`generation_id
1    151
2    100
3    135
4    107
5    156
6     72
7     86
Name: count, dtype: int64

[Vertical Bar Chart: 'generation_id' (1 to 7) on X-axis vs. 'count' on Y-axis]
- Uniform default Seaborn blue RGB: (0.1215, 0.4666, 0.7058)`}
              />
            </div>
          )}

          {/* TAB 2: TASK 2 MELT & COUNTS */}
          {activeTab === 'task2_melt' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>TO DO Task 2 (Step 1):</strong> Combine <code className="text-cyan-300">type_1</code> and <code className="text-cyan-300">type_2</code> into a single <code className="text-cyan-300">type</code> column using <code className="text-cyan-300">pokemon.melt()</code>, drop missing secondary types with <code className="text-cyan-300">.dropna()</code>, and count each type&apos;s frequency.
              </p>

              <div className="flex items-start gap-3 p-3 bg-amber-950/20 border border-amber-500/30 rounded">
                <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>Watch Out (Denominator Trap):</strong> After melting, <code className="text-amber-300">pkmn_types</code> has <strong>1,212</strong> rows (807 <code className="text-amber-300">type_1</code> + 405 <code className="text-amber-300">type_2</code>). For the proportion of <em>Pokémon</em> with each type, divide by unique Pokémon (<code className="text-amber-300">pokemon.shape[0]</code> or <code className="text-amber-300">pokemon[&apos;id&apos;].nunique()</code> = 807), not 1,212. Proportions will sum to &gt; 100%.
                </p>
              </div>

              <RunnablePythonCode
                code={`# Unpivot type_1 and type_2 into a single 'type' column
pkmn_types = pokemon.melt(
    id_vars=['id', 'species'],
    value_vars=['type_1', 'type_2'],
    var_name='type_level',
    value_name='type'
).dropna()

# Display the frequency of each Pokemon type
type_counts = pkmn_types['type'].value_counts()
print(type_counts)`}
                output={`type
water       131
normal      109
flying       98
grass        97
psychic      82
bug          77
poison       66
ground       64
fire         64
rock         60
fighting     54
electric     48
fairy        47
steel        47
dark         46
dragon       45
ghost        43
ice          34
Name: count, dtype: int64`}
              />
            </div>
          )}

          {/* TAB 3: TASK 2 RELATIVE BAR CHART */}
          {activeTab === 'task2_plot' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>TO DO Task 2 (Step 2):</strong> Plot a sorted <strong>horizontal</strong> bar chart (<code className="text-purple-300">y=&apos;type&apos;</code>) and relabel the x-axis from raw counts to proportions using <code className="text-purple-300">np.arange()</code> and <code className="text-purple-300">plt.xticks()</code>.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-purple-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>How the Axis Conversion Works:</strong> <code className="text-purple-300">sb.countplot()</code> still plots raw counts underneath. Passing <code className="text-purple-300">tick_props * n_pokemon</code> as the first argument to <code className="text-purple-300">plt.xticks()</code> places each tick at its exact count position, while <code className="text-purple-300">tick_names</code> displays the formatted proportion (<code className="text-purple-300">0.00</code> to <code className="text-purple-300">0.16</code>).
                </p>
              </div>

              <RunnablePythonCode
                code={`# 1. Get the sorted order of types (most frequent to least)
type_order = type_counts.index

# 2. Compute the largest proportion using total unique Pokemon
n_pokemon = pokemon.shape[0]
max_type_count = type_counts.iloc[0]
max_prop = max_type_count / n_pokemon

# 3. Create tick positions (counts) and tick labels (proportions)
tick_props = np.arange(0, max_prop, 0.02)
tick_names = ['{:0.2f}'.format(v) for v in tick_props]

# 4. Plot the horizontal bar chart
base_color = sb.color_palette()[0]
sb.countplot(data=pkmn_types, y='type', color=base_color, order=type_order)
plt.xticks(tick_props * n_pokemon, tick_names)
plt.xlabel('proportion')
plt.show()`}
                output={`[Horizontal Bar Chart: 18 Pokemon types sorted top-to-bottom on Y-axis]
- Top 3: water (~0.16), normal (~0.135), flying (~0.12)
- Bottom 3: dragon (~0.056), ghost (~0.053), ice (~0.042)
- X-axis labeled 'proportion' with ticks: 0.00, 0.02, 0.04, 0.06, 0.08, 0.10, 0.12, 0.14, 0.16`}
              />
            </div>
          )}

          {/* TAB 4: SOLUTIONS_UNIV.PY */}
          {activeTab === 'solutions' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Reference implementation from Udacity&apos;s <code className="text-amber-300">solutions_univ.py</code>. Notice how <code className="text-amber-300">bar_chart_solution_2()</code> uses <code className="text-amber-300">pokemon[&apos;id&apos;].nunique()</code> and <code className="text-amber-300">type_counts.iloc[0]</code> for clean, future-proof indexing.
              </p>

              <div className="flex items-start gap-3 p-3 bg-amber-950/20 border border-amber-500/30 rounded">
                <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>Subtle Detail in <code className="text-amber-300">solutions_univ.py</code>:</strong> The solution script prints <code className="text-amber-300">pkmn_types[&apos;type_level&apos;].value_counts()</code> (showing 807 <code className="text-amber-300">type_1</code> vs 405 <code className="text-amber-300">type_2</code>), whereas counting <code className="text-amber-300">pkmn_types[&apos;type&apos;].value_counts()</code> shows the 18 individual element frequencies.
                </p>
              </div>

              <RunnablePythonCode
                code={`from solutions_univ import bar_chart_solution_1, bar_chart_solution_2

# Key lines inside bar_chart_solution_2():
# n_pokemon = pokemon['id'].nunique()
# max_type_count = type_counts.iloc[0]
# max_prop = max_type_count / n_pokemon

bar_chart_solution_2()`}
                output={`I created a horizontal bar chart since there are a lot of Pokemon types. The unique() method was used to get the number of different Pokemon species. I also added an xlabel call to make sure it was clear the bar length represents a relative frequency.

The frequency of each type is:
 type_level
type_1    807
type_2    405
Name: count, dtype: int64

[Reference Horizontal Bar Chart: 18 Pokemon types sorted by relative frequency (0.00 to 0.16)]`}
              />
            </div>
          )}

        </div>
      </div>
    </div>
  );
}