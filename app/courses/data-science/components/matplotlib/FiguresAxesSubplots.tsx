'use client';

import React, { useState } from 'react';
import { LayoutGrid, Layers, HelpCircle, Grid3X3, Info, AlertTriangle } from 'lucide-react';
import RunnablePythonCode from '@/app/components/RunnablePythonCode';

export default function FiguresAxesSubplots() {
  const [activeTab, setActiveTab] = useState<'hierarchy' | 'subplots' | 'quiz' | 'advanced'>('hierarchy');

  return (
    <div className="space-y-8 text-slate-300 text-sm leading-relaxed">

      {/* 1. Header */}
      <div className="space-y-2 pb-2 border-b border-slate-800/60">
        <div className="flex items-center gap-2 text-white">
          <LayoutGrid className="text-emerald-400" size={18} />
          <h3 className="font-bold text-base">
            Figures, Axes, and Subplots
          </h3>
        </div>
        <p className="text-xs text-slate-400">
          Understanding Matplotlib&apos;s object hierarchy—where a <strong>Figure</strong> holds one or more <strong>Axes</strong>—and how to build multi-plot layouts using <code className="text-emerald-300">fig.add_axes()</code>, <code className="text-emerald-300">plt.subplot()</code>, and <code className="text-emerald-300">plt.subplots()</code>.
        </p>
      </div>

      {/* 2. Quick Recall Reference Strip (Shorthand -> Full Name) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-emerald-400 font-mono text-xs font-bold block">fig.add_axes()</span>
          <span className="text-[11px] text-slate-400">Explicitly Add Axes to Figure</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-cyan-400 font-mono text-xs font-bold block">plt.subplot()</span>
          <span className="text-[11px] text-slate-400">Create Single Grid Slot (1-Indexed)</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-purple-400 font-mono text-xs font-bold block">plt.gca() / plt.sca()</span>
          <span className="text-[11px] text-slate-400">Get / Set Current Active Axes</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-amber-400 font-mono text-xs font-bold block">plt.subplots()</span>
          <span className="text-[11px] text-slate-400">Generate Full Grid of Axes at Once</span>
        </div>
      </div>

      {/* 3. Interactive Feature Tabs */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-inner">
        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-900/50 overflow-x-auto">
          <button
            onClick={() => setActiveTab('hierarchy')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'hierarchy'
                ? 'border-b-2 border-emerald-500 text-emerald-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Layers size={14} /> 1. Figure &amp; Axes
          </button>
          <button
            onClick={() => setActiveTab('subplots')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'subplots'
                ? 'border-b-2 border-cyan-500 text-cyan-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <LayoutGrid size={14} /> 2. Subplots (1-Indexed)
          </button>
          <button
            onClick={() => setActiveTab('quiz')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'quiz'
                ? 'border-b-2 border-purple-500 text-purple-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <HelpCircle size={14} /> 3. Quiz Breakdown
          </button>
          <button
            onClick={() => setActiveTab('advanced')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'advanced'
                ? 'border-b-2 border-amber-500 text-amber-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Grid3X3 size={14} /> 4. Grid &amp; Helpers
          </button>
        </div>

        {/* Tab Content Areas */}
        <div className="p-5 min-h-[380px]">

          {/* TAB 1: FIGURE & AXES HIERARCHY */}
          {activeTab === 'hierarchy' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Every Matplotlib visualization starts with a <strong>Figure</strong> (the outer canvas) containing one or more <strong>Axes</strong> (individual plot areas). Calling <code className="text-emerald-300">plt.hist()</code> creates both implicitly, or you can construct them explicitly with <code className="text-emerald-300">fig.add_axes([left, bottom, width, height])</code>.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-emerald-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Seaborn Integration:</strong> Most Seaborn plotting functions accept an <code className="text-emerald-300">ax=ax</code> parameter so you can direct a Seaborn chart onto a specific Matplotlib <code className="text-emerald-300">Axes</code> object.
                </p>
              </div>

              <RunnablePythonCode
                code={`import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sb

pokemon = pd.read_csv('pokemon.csv')

# 1. Explicit Matplotlib Figure + Axes
fig = plt.figure()
# Dimensions: [left, bottom, width, height] as fractions of figure size
ax = fig.add_axes([.125, .125, .775, .755])
ax.hist(data=pokemon, x='speed')
plt.show()

# 2. Explicit Axes passed into Seaborn via ax=ax
fig = plt.figure()
ax = fig.add_axes([.125, .125, .775, .755])
base_color = sb.color_palette()[0]
sb.countplot(data=pokemon, x='generation_id', color=base_color, ax=ax)
plt.show()`}
                output={`[Histogram: Pokemon 'speed' drawn inside explicitly created Axes]

[Bar Chart: Pokemon 'generation_id' drawn with Seaborn onto explicit Axes]`}
              />
            </div>
          )}

          {/* TAB 2: SUBPLOTS */}
          {activeTab === 'subplots' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Use <code className="text-cyan-300">plt.figure(figsize=[width, height])</code> to size the canvas in inches, then call <code className="text-cyan-300">plt.subplot(rows, cols, index)</code> to activate each slot. Every subsequent plotting call targets the most recently activated <code className="text-cyan-300">Axes</code>.
              </p>

              <div className="flex items-start gap-3 p-3 bg-amber-950/20 border border-amber-500/30 rounded">
                <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>Watch Out (1-Based Indexing):</strong> Unlike standard Python lists (which start at <code className="text-amber-300">0</code>), <code className="text-amber-300">plt.subplot()</code> slot indices start at <strong>1</strong> and count left-to-right, top-to-bottom.
                </p>
              </div>

              <RunnablePythonCode
                code={`import numpy as np

# Set a wide canvas (20 x 5 inches) for side-by-side plots
plt.figure(figsize=[20, 5])

# Left subplot: 1 row, 2 cols, slot 1 (bin width = 4)
plt.subplot(1, 2, 1)
bins = np.arange(0, pokemon['speed'].max() + 4, 4)
plt.hist(data=pokemon, x='speed', bins=bins)

# Right subplot: 1 row, 2 cols, slot 2 (bin width = 0.25)
plt.subplot(1, 2, 2)
bins = np.arange(0, pokemon['speed'].max() + 1/4, 1/4)
plt.hist(data=pokemon, x='speed', bins=bins)

plt.show()`}
                output={`[Side-by-Side Histograms (figsize=[20, 5])]
- Slot 1 (Left): 'speed' histogram with bin width = 4.
- Slot 2 (Right): 'speed' histogram with bin width = 0.25.`}
              />
            </div>
          )}

          {/* TAB 3: QUIZ BREAKDOWN */}
          {activeTab === 'quiz' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>Quiz Question:</strong> What happens if you remove <code className="text-purple-300">plt.subplot(1, 2, 2)</code> from the side-by-side histogram code and run the rest as-is?
              </p>

              <div className="space-y-2 p-3 bg-slate-900/50 border border-slate-800 rounded text-xs text-slate-300">
                <p className="font-semibold text-purple-300">Correct Answers (Select All That Apply):</p>
                <ul className="list-disc pl-5 space-y-1 text-slate-400">
                  <li>
                    <strong className="text-slate-200">We would see two sets of bars, plotted one on top of the other.</strong> Because no new Axes is activated, the second <code className="text-purple-300">plt.hist()</code> draws directly onto the same active Axes.
                  </li>
                  <li>
                    <strong className="text-slate-200">We would see one set of axes, occupying the left side of the figure.</strong> <code className="text-purple-300">plt.subplot(1, 2, 1)</code> still reserves a 1×2 grid and places the Axes in slot 1 (left half), leaving the right half blank.
                  </li>
                </ul>
              </div>

              <RunnablePythonCode
                code={`plt.figure(figsize=[20, 5])

# Only slot 1 is created (left half of a 1x2 grid)
plt.subplot(1, 2, 1)
bins = np.arange(0, pokemon['speed'].max() + 4, 4)
plt.hist(data=pokemon, x='speed', bins=bins)

# plt.subplot(1, 2, 2) REMOVED -> draws on top of slot 1!
bins = np.arange(0, pokemon['speed'].max() + 1/4, 1/4)
plt.hist(data=pokemon, x='speed', bins=bins)

plt.show()`}
                output={`[Single Left-Side Axes (Right Half Empty)]
- Both histograms (blue wide bars + orange narrow spikes) are overlaid on the same left-hand Axes.`}
              />
            </div>
          )}

          {/* TAB 4: ADDITIONAL TECHNIQUES */}
          {activeTab === 'advanced' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                When building larger grids, <code className="text-amber-300">plt.subplots(rows, cols)</code> creates the Figure and a 2D NumPy array of Axes in one call. Flatten it with <code className="text-amber-300">axes.flatten()</code> and switch active slots using <code className="text-amber-300">plt.sca()</code>.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Handy Reference Helpers:</strong> Use <code className="text-amber-300">ax = plt.gca()</code> to grab the current active Axes, <code className="text-amber-300">fig.get_axes()</code> to list all Axes in a Figure, and <code className="text-amber-300">fig.add_subplot()</code> as the object-oriented equivalent of <code className="text-amber-300">plt.subplot()</code>.
                </p>
              </div>

              <RunnablePythonCode
                code={`# Generate a 3x4 grid of subplots in a single call
fig, axes = plt.subplots(3, 4)

# Reshape from 3x4 2D array into a 12-element 1D vector
axes = axes.flatten()

for i in range(12):
    plt.sca(axes[i])           # Set the current Axes
    plt.text(0.5, 0.5, i + 1)  # Print 1-based subplot index at center [0.5, 0.5]

plt.show()`}
                output={`[3x4 Grid of 12 Subplots]
- Row 1: 1, 2, 3, 4
- Row 2: 5, 6, 7, 8
- Row 3: 9, 10, 11, 12
- Each Axes defaults to [0, 1] limits on both x and y, placing the number at the center.`}
              />
            </div>
          )}

        </div>
      </div>
    </div>
  );
}