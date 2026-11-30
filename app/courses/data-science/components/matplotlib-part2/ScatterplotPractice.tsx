'use client';

import React, { useState } from 'react';
import { ScatterChart, Grid3X3, CheckCircle2, Info, AlertTriangle } from 'lucide-react';
import RunnablePythonCode from '@/app/components/RunnablePythonCode';

export default function ScatterplotPractice() {
  const [activeTab, setActiveTab] = useState<'todo1' | 'todo2' | 'solutions'>('todo1');

  return (
    <div className="space-y-8 text-slate-300 text-sm leading-relaxed">

      {/* 1. Header */}
      <div className="space-y-2 pb-2 border-b border-slate-800/60">
        <div className="flex items-center gap-2 text-white">
          <ScatterChart className="text-emerald-400" size={18} />
          <h3 className="font-bold text-base">
            Scatterplot &amp; Heat Map Practice (EPA Fuel Economy)
          </h3>
        </div>
        <p className="text-xs text-slate-400">
          Hands-on bivariate numeric plotting from <code className="text-emerald-300">Scatterplot_Practice.ipynb</code>: revealing density in 3,929 sedans with <code className="text-emerald-300">plt.scatter(..., alpha=1/8)</code> and mapping engine displacement vs. CO2 emissions using <code className="text-emerald-300">plt.hist2d()</code>.
        </p>
      </div>

      {/* 2. Quick Recall Reference Strip (Shorthand -> Full Name) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-emerald-400 font-mono text-xs font-bold block">alpha=1/8</span>
          <span className="text-[11px] text-slate-400">Point Transparency (Density Reveal)</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-cyan-400 font-mono text-xs font-bold block">plt.plot([10,60], [10,60])</span>
          <span className="text-[11px] text-slate-400">Diagonal y = x Reference Line</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-purple-400 font-mono text-xs font-bold block">plt.hist2d()</span>
          <span className="text-[11px] text-slate-400">2D Binned Numeric Heat Map</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-amber-400 font-mono text-xs font-bold block">cmin=0.5, cmap=&apos;viridis_r&apos;</span>
          <span className="text-[11px] text-slate-400">Hide Empty Cells + Reversed Palette</span>
        </div>
      </div>

      {/* 3. Interactive Feature Tabs */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-inner">
        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-900/50 overflow-x-auto">
          <button
            onClick={() => setActiveTab('todo1')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'todo1'
                ? 'border-b-2 border-emerald-500 text-emerald-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <ScatterChart size={14} /> 1. TO DO 1: City vs. Highway
          </button>
          <button
            onClick={() => setActiveTab('todo2')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'todo2'
                ? 'border-b-2 border-cyan-500 text-cyan-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Grid3X3 size={14} /> 2. TO DO 2: Displ vs. CO2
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

          {/* TAB 1: TO DO 1 */}
          {activeTab === 'todo1' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>TO DO 1:</strong> Plot the relationship between <code className="text-emerald-300">city</code> and <code className="text-emerald-300">highway</code> fuel mileage (mpg) using a scatterplot with transparency (<code className="text-emerald-300">alpha=1/8</code>) and a diagonal <code className="text-emerald-300">y = x</code> reference line.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-emerald-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Key Insight (The Trend Flip):</strong> Most cars cluster between 10–30 mpg city and 20–40 mpg highway with <em>higher highway mpg</em> (above the diagonal). Above ~45 mpg city, however, cars flip <em>below</em> the diagonal—achieving better city mileage than highway mileage (typical of hybrids/EVs).
                </p>
              </div>

              <RunnablePythonCode
                code={`import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sb

fuel_econ = pd.read_csv('../data/fuel_econ.csv')

# Scatterplot with transparency to reveal data density
plt.scatter(data=fuel_econ, x='city', y='highway', alpha=1/8)

# Diagonal reference line where city == highway
plt.plot([10, 60], [10, 60], color='red', linestyle='--')

plt.xlabel('City Fuel Eff. (mpg)')
plt.ylabel('Highway Fuel Eff. (mpg)')
plt.show()`}
                output={`[Scatterplot: 'city' vs. 'highway' mpg (alpha=1/8) + Red Dashed y=x Line]
- Dense positive linear cluster between 10–30 mpg city and 20–40 mpg highway.
- Above 45 mpg city, points cross below the y=x diagonal (city mpg > highway mpg).`}
              />
            </div>
          )}

          {/* TAB 2: TO DO 2 */}
          {activeTab === 'todo2' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>TO DO 2:</strong> Plot engine size (<code className="text-cyan-300">displ</code>, liters) against CO2 footprint (<code className="text-cyan-300">co2</code>, g/mi) using a 2D heat map (<code className="text-cyan-300">plt.hist2d()</code>). First inspect <code className="text-cyan-300">.describe()</code> to pick clean bin edges for both axes.
              </p>

              <div className="flex items-start gap-3 p-3 bg-amber-950/20 border border-amber-500/30 rounded">
                <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>Watch Out (Outliers Breaking the Trend):</strong> While larger engines strongly correlate with higher CO2 emissions along a tight diagonal band, a group of very low-emission vehicles (29–150 g/mi) still have typical 1–3 L engines—breaking the main linear trend.
                </p>
              </div>

              <RunnablePythonCode
                code={`# Check min and max for clean bin edges
print(fuel_econ[['displ', 'co2']].describe())

# Custom bin edges for displacement (step 0.3) and CO2 (step 50)
bins_x = np.arange(0.6, 7 + 0.3, 0.3)
bins_y = np.arange(0, 700 + 50, 50)

# Plot 2D heat map
plt.hist2d(
    data=fuel_econ,
    x='displ',
    y='co2',
    cmin=0.5,
    cmap='viridis_r',
    bins=[bins_x, bins_y]
)
plt.colorbar()
plt.xlabel('Displacement (l)')
plt.ylabel('CO2 (g/mi)')
plt.show()`}
                output={`             displ          co2
count  3929.000000  3929.000000
mean      2.950573   376.564266
std       1.305901    92.338892
min       0.600000    29.000000
25%       2.000000   315.000000
50%       2.500000   369.000000
75%       3.600000   429.000000
max       7.000000   692.000000

[2D Heat Map: 'displ' (0.6–7.0 l) vs. 'co2' (0–700 g/mi) with viridis_r & colorbar]
- Strong positive diagonal band peaking around 2.0–3.5 l and 300–450 g/mi.
- Empty cells hidden (cmin=0.5); low-emission outliers visible at 1–3 l near bottom.`}
              />
            </div>
          )}

          {/* TAB 3: SOLUTIONS_BIV.PY */}
          {activeTab === 'solutions' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Reference implementations from Udacity&apos;s <code className="text-purple-300">solutions_biv.py</code> for verifying both plots and key analytical conclusions.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-purple-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Tip from <code className="text-purple-300">solutions_biv.py</code>:</strong> In <code className="text-purple-300">scatterplot_solution_1()</code>, the diagonal line <code className="text-purple-300">plt.plot([10, 60], [10, 60])</code> is included as a commented-out bonus to highlight where city mpg exceeds highway mpg.
                </p>
              </div>

              <RunnablePythonCode
                code={`from solutions_biv import scatterplot_solution_1, scatterplot_solution_2

# Inside solutions_biv.py -> scatterplot_solution_1():
# plt.scatter(data=fuel_econ, x='city', y='highway', alpha=1/8)
# # plt.plot([10,60], [10,60]) # diagonal line from (10,10) to (60,60)
# plt.xlabel('City Fuel Eff. (mpg)')
# plt.ylabel('Highway Fuel Eff. (mpg)')

scatterplot_solution_1()
scatterplot_solution_2()`}
                output={`Most of the data falls in a large blob between 10 and 30 mpg city and 20 to 40 mpg highway. Some transparency is added via 'alpha' to show the concentration of data. In fact, most cars above 45 mpg city have better city mileage than highway mileage, contrary to the main trend.
[Reference Scatterplot: 'city' vs 'highway' mpg]

In the heat map, I've set up a color map that goes from light to dark, and made it so that any cells without count don't get colored in. The visualization shows that most cars fall in a line where larger engine sizes correlate with higher emissions.
[Reference Heat Map: 'displ' vs 'co2']`}
              />
            </div>
          )}

        </div>
      </div>
    </div>
  );
}