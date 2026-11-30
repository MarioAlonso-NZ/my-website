'use client';

import React, { useState } from 'react';
import { BarChart2, Search, Sliders, CheckCircle2, Info, AlertTriangle } from 'lucide-react';
import RunnablePythonCode from '@/app/components/RunnablePythonCode';

export default function HistogramPractice() {
  const [activeTab, setActiveTab] = useState<'inspect' | 'task1' | 'bin_widths' | 'solutions'>('inspect');

  return (
    <div className="space-y-8 text-slate-300 text-sm leading-relaxed">

      {/* 1. Header */}
      <div className="space-y-2 pb-2 border-b border-slate-800/60">
        <div className="flex items-center gap-2 text-white">
          <BarChart2 className="text-emerald-400" size={18} />
          <h3 className="font-bold text-base">
            Histogram Practice (Pokémon Special Defense)
          </h3>
        </div>
        <p className="text-xs text-slate-400">
          Hands-on quantitative univariate plotting from <code className="text-emerald-300">Histogram_Practice.ipynb</code>: inspecting summary statistics with <code className="text-emerald-300">.describe()</code>, tuning custom bin widths with <code className="text-emerald-300">np.arange()</code>, and plotting <code className="text-emerald-300">special-defense</code> with <code className="text-emerald-300">plt.hist()</code>.
        </p>
      </div>

      {/* 2. Quick Recall Reference Strip (Shorthand -> Full Name) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-emerald-400 font-mono text-xs font-bold block">.describe()</span>
          <span className="text-[11px] text-slate-400">Summary Statistics (Min, Max, Quartiles)</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-cyan-400 font-mono text-xs font-bold block">np.arange()</span>
          <span className="text-[11px] text-slate-400">Evenly Spaced Bin Edge Array</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-purple-400 font-mono text-xs font-bold block">plt.hist()</span>
          <span className="text-[11px] text-slate-400">Matplotlib Frequency Histogram</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-amber-400 font-mono text-xs font-bold block">max() + step</span>
          <span className="text-[11px] text-slate-400">Upper Bound Safety Margin</span>
        </div>
      </div>

      {/* 3. Interactive Feature Tabs */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-inner">
        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-900/50 overflow-x-auto">
          <button
            onClick={() => setActiveTab('inspect')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'inspect'
                ? 'border-b-2 border-emerald-500 text-emerald-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Search size={14} /> 1. Inspect Data
          </button>
          <button
            onClick={() => setActiveTab('task1')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'task1'
                ? 'border-b-2 border-cyan-500 text-cyan-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <BarChart2 size={14} /> 2. TO DO: Special Defense
          </button>
          <button
            onClick={() => setActiveTab('bin_widths')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'bin_widths'
                ? 'border-b-2 border-purple-500 text-purple-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Sliders size={14} /> 3. Bin Width Trade-offs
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

          {/* TAB 1: INSPECT DATA */}
          {activeTab === 'inspect' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Before choosing bin boundaries, run <code className="text-emerald-300">.describe()</code> on <code className="text-emerald-300">pokemon[&apos;special-defense&apos;]</code> to check the range, spread, and potential outliers.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-emerald-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Reading the Stats:</strong> Values start at <strong>20</strong>, 75% of Pokémon are at or below <strong>85</strong>, and the maximum reaches <strong>230</strong>—an immediate clue that the distribution is <strong>right-skewed</strong> with a long upper tail.
                </p>
              </div>

              <RunnablePythonCode
                code={`import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sb

pokemon = pd.read_csv('../data/pokemon.csv')
print(pokemon['special-defense'].describe())`}
                output={`count    807.000000
mean      70.013631
std       27.292344
min       20.000000
25%       50.000000
50%       65.000000
75%       85.000000
max      230.000000
Name: special-defense, dtype: float64`}
              />
            </div>
          )}

          {/* TAB 2: TO DO TASK */}
          {activeTab === 'task1' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>TO DO Task:</strong> Create a histogram depicting the distribution of <code className="text-cyan-300">special-defense</code> values. A bin width of <code className="text-cyan-300">5</code> aligns cleanly with how Pokémon base stats are designed (mostly multiples of 5 or 10).
              </p>

              <div className="flex items-start gap-3 p-3 bg-amber-950/20 border border-amber-500/30 rounded">
                <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>Watch Out (<code className="text-amber-300">+ 5</code> Upper Limit):</strong> <code className="text-amber-300">np.arange(20, 230, 5)</code> stops at <code className="text-amber-300">225</code> and would exclude the outlier at <code className="text-amber-300">230</code> (Shuckle). Always add the step size (<code className="text-amber-300">max() + 5</code>) so the rightmost bin includes the maximum value.
                </p>
              </div>

              <RunnablePythonCode
                code={`# Create bins with a width of 5 (adding +5 so max=230 is included)
bins = np.arange(20, pokemon['special-defense'].max() + 5, 5)

# Plot the histogram
plt.hist(data=pokemon, x='special-defense', bins=bins)
plt.xlabel('Special Defense')
plt.ylabel('Count')
plt.show()`}
                output={`[Histogram: Pokemon 'special-defense' with bin width = 5 (20 to 230)]
- Right-skewed distribution peaking around 50–80.
- Noticeable spikes at round multiples of 5 and 10 (50, 60, 70, 80, 100).
- Clear isolated outlier at the far right (230).`}
              />
            </div>
          )}

          {/* TAB 3: BIN WIDTH TRADE-OFFS */}
          {activeTab === 'bin_widths' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                The notebook hint encourages experimenting with different bin widths. Compare a <strong>too-narrow</strong> width (<code className="text-purple-300">1</code>) against a <strong>too-wide</strong> width (<code className="text-purple-300">25</code>) side-by-side to see why <code className="text-purple-300">5</code> hits the sweet spot.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-purple-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Rule of Thumb:</strong> If you see lots of empty gaps between tall spikes, your bins are <em>too narrow</em>. If distinct peaks merge into a single blocky hump, your bins are <em>too wide</em>.
                </p>
              </div>

              <RunnablePythonCode
                code={`plt.figure(figsize=[16, 4])

# Left: Too narrow (step = 1) -> noisy spikes and gaps
plt.subplot(1, 2, 1)
bins_narrow = np.arange(20, pokemon['special-defense'].max() + 1, 1)
plt.hist(data=pokemon, x='special-defense', bins=bins_narrow)
plt.title('Bin Width = 1 (Too Narrow)')

# Right: Too wide (step = 25) -> hides finer peaks
plt.subplot(1, 2, 2)
bins_wide = np.arange(20, pokemon['special-defense'].max() + 25, 25)
plt.hist(data=pokemon, x='special-defense', bins=bins_wide)
plt.title('Bin Width = 25 (Too Wide)')

plt.show()`}
                output={`[Side-by-Side Histograms (figsize=[16, 4])]
- Left (Bin Width = 1): Comb-like spikes at multiples of 5 with empty gaps in between.
- Right (Bin Width = 25): Over-smoothed into ~9 wide blocks; finer peaks are lost.`}
              />
            </div>
          )}

          {/* TAB 4: SOLUTIONS_UNIV.PY */}
          {activeTab === 'solutions' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Exact reference implementation of <code className="text-amber-300">histogram_solution_1()</code> from Udacity&apos;s <code className="text-amber-300">solutions_univ.py</code>. Notice how it passes the Series directly (<code className="text-amber-300">plt.hist(pokemon[&apos;special-defense&apos;], bins=bins)</code>) instead of using <code className="text-amber-300">data=pokemon, x=&apos;special-defense&apos;</code>—both produce the exact same chart.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Note on <code className="text-amber-300">solutions_univ.py</code>:</strong> This shared file also contains <code className="text-amber-300">scales_solution_1()</code> and <code className="text-amber-300">scales_solution_2()</code>, which you will use later in the <em>Scales and Transformations Practice</em> lesson.
                </p>
              </div>

              <RunnablePythonCode
                code={`# From solutions_univ.py
def histogram_solution_1():
    sol_string = [
        "I've used matplotlib's hist function to plot the data.",
        "I have also used numpy's arange function to set the bin edges.",
        "A bin size of 5 hits the main cut points, revealing a smooth,",
        "but skewed curves. Are there similar characteristics among",
        "Pokemon with the highest special defenses?"
    ]
    print((" ").join(sol_string))

    # data setup
    pokemon = pd.read_csv('../data/pokemon.csv')

    bins = np.arange(20, pokemon['special-defense'].max() + 5, 5)
    plt.hist(pokemon['special-defense'], bins=bins)

histogram_solution_1()`}
                output={`I've used matplotlib's hist function to plot the data. I have also used numpy's arange function to set the bin edges. A bin size of 5 hits the main cut points, revealing a smooth, but skewed curves. Are there similar characteristics among Pokemon with the highest special defenses?

[Reference Histogram: 'special-defense' with bin width = 5 from 20 to 230]`}
              />
            </div>
          )}

        </div>
      </div>
    </div>
  );
}