'use client';

import React, { useState } from 'react';
import { PieChart, Compass, Tag, CircleDot, Info, AlertTriangle } from 'lucide-react';
import RunnablePythonCode from '@/app/components/RunnablePythonCode';

export default function PieCharts() {
  const [activeTab, setActiveTab] = useState<'guidelines' | 'simple_pie' | 'custom_labels' | 'donut'>('guidelines');

  return (
    <div className="space-y-8 text-slate-300 text-sm leading-relaxed">

      {/* 1. Header */}
      <div className="space-y-2 pb-2 border-b border-slate-800/60">
        <div className="flex items-center gap-2 text-white">
          <PieChart className="text-emerald-400" size={18} />
          <h3 className="font-bold text-base">
            Pie Charts &amp; Donut Plots
          </h3>
        </div>
        <p className="text-xs text-slate-400">
          Univariate categorical plots that show <strong>relative frequencies</strong> as proportional wedges of a circle using <code className="text-emerald-300">plt.pie()</code>, enforced to a true circle with <code className="text-emerald-300">plt.axis(&apos;square&apos;)</code>, or styled as a donut via <code className="text-emerald-300">wedgeprops</code>.
        </p>
      </div>

      {/* 2. Quick Recall Reference Strip (Shorthand -> Full Name) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-emerald-400 font-mono text-xs font-bold block">plt.pie()</span>
          <span className="text-[11px] text-slate-400">Matplotlib Pie Chart</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-cyan-400 font-mono text-xs font-bold block">plt.axis(&apos;square&apos;)</span>
          <span className="text-[11px] text-slate-400">Equal X/Y Scaling (True Circle)</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-purple-400 font-mono text-xs font-bold block">startangle=90</span>
          <span className="text-[11px] text-slate-400">Start First Wedge at 12 O&apos;Clock</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-amber-400 font-mono text-xs font-bold block">wedgeprops</span>
          <span className="text-[11px] text-slate-400">Wedge Styling Dict (Donut Width)</span>
        </div>
      </div>

      {/* 3. Interactive Feature Tabs */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-inner">
        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-900/50 overflow-x-auto">
          <button
            onClick={() => setActiveTab('guidelines')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'guidelines'
                ? 'border-b-2 border-emerald-500 text-emerald-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Compass size={14} /> 1. Design Guidelines
          </button>
          <button
            onClick={() => setActiveTab('simple_pie')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'simple_pie'
                ? 'border-b-2 border-cyan-500 text-cyan-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <PieChart size={14} /> 2. Simple Pie Chart
          </button>
          <button
            onClick={() => setActiveTab('custom_labels')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'custom_labels'
                ? 'border-b-2 border-purple-500 text-purple-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Tag size={14} /> 3. TO DO: Custom Labels
          </button>
          <button
            onClick={() => setActiveTab('donut')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'donut'
                ? 'border-b-2 border-amber-500 text-amber-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <CircleDot size={14} /> 4. Donut Plot
          </button>
        </div>

        {/* Tab Content Areas */}
        <div className="p-5 min-h-[380px]">

          {/* TAB 1: DESIGN GUIDELINES */}
          {activeTab === 'guidelines' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Pie charts are visually familiar, but they have strict readability limits. Follow these three rules—if your data breaks them, default to a <strong>bar chart</strong> instead.
              </p>

              <ul className="space-y-2 text-xs text-slate-300 list-disc pl-5">
                <li>
                  <strong>Parts of a Whole Only:</strong> Focus strictly on <em>relative</em> frequencies where slices logically sum to 100%.
                </li>
                <li>
                  <strong>Limit Slice Count:</strong> Works best with <strong>2–3 slices</strong> (up to 4–5 if sizes are clearly distinct). Group small categories into an <code className="text-emerald-300">&apos;Other&apos;</code> slice if needed.
                </li>
                <li>
                  <strong>Plot Systematically:</strong> Start at 12 o&apos;clock (<code className="text-emerald-300">startangle=90</code>) and move <strong>clockwise</strong> (<code className="text-emerald-300">counterclock=False</code>) from most frequent to least frequent.
                </li>
              </ul>

              <div className="flex items-start gap-3 p-3 bg-amber-950/20 border border-amber-500/30 rounded">
                <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>Bar Chart vs. Pie Chart:</strong> Humans judge bar lengths far more accurately than wedge angles or areas. Bar charts are also more compact and handle many categories (like 18 Pokémon types) cleanly.
                </p>
              </div>
            </div>
          )}

          {/* TAB 2: SIMPLE PIE CHART */}
          {activeTab === 'simple_pie' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Unlike <code className="text-cyan-300">sb.countplot()</code>, <code className="text-cyan-300">plt.pie()</code> requires <strong>pre-summarized</strong> data (such as the output of <code className="text-cyan-300">.value_counts()</code>).
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-cyan-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Why <code className="text-cyan-300">plt.axis(&apos;square&apos;)</code>?</strong> It forces equal scaling on both the x- and y-axes. Without it, Matplotlib may stretch the plot into an oval rather than a true circle.
                </p>
              </div>

              <RunnablePythonCode
                code={`import pandas as pd
import matplotlib.pyplot as plt

pokemon = pd.read_csv('pokemon.csv')

# Pre-summarize counts in descending order
sorted_counts = pokemon['generation_id'].value_counts()

# Start at 12 o'clock (90 deg) and plot clockwise
plt.pie(
    sorted_counts,
    labels=sorted_counts.index,
    startangle=90,
    counterclock=False
)
plt.axis('square')
plt.show()`}
                output={`[Pie Chart: Circular distribution of Pokemon 'generation_id']
- Starts at 12 o'clock, ordered clockwise from largest to smallest:
  5 (156) -> 1 (151) -> 3 (135) -> 4 (107) -> 2 (100) -> 7 (86) -> 6 (72)
- Equal x/y axis scaling keeps the pie perfectly circular.`}
              />
            </div>
          )}

          {/* TAB 3: TO DO CUSTOM LABELS */}
          {activeTab === 'custom_labels' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>TO DO:</strong> Replace the raw numeric index (<code className="text-purple-300">sorted_counts.index</code>) with a custom list of descriptive string labels (<code className="text-purple-300">[&apos;gen5&apos;, &apos;gen1&apos;, ...]</code>) arranged in decreasing frequency order.
              </p>

              <div className="flex items-start gap-3 p-3 bg-amber-950/20 border border-amber-500/30 rounded">
                <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>Watch Out (Order Alignment):</strong> Custom <code className="text-amber-300">labels</code> are matched positionally to <code className="text-amber-300">sorted_counts</code>. Always verify <code className="text-amber-300">sorted_counts.index</code> first—or generate labels dynamically with a list comprehension—so you never mislabel a wedge.
                </p>
              </div>

              <RunnablePythonCode
                code={`sorted_counts = pokemon['generation_id'].value_counts()

# Manual label list matching decreasing frequency order:
# custom_labels = ['gen5', 'gen1', 'gen3', 'gen4', 'gen2', 'gen7', 'gen6']

# Safer dynamic approach using sorted_counts.index:
custom_labels = [f'gen{i}' for i in sorted_counts.index]
print(custom_labels)

plt.pie(
    sorted_counts,
    labels=custom_labels,
    startangle=90,
    counterclock=False
)
plt.axis('square')
plt.show()`}
                output={`['gen5', 'gen1', 'gen3', 'gen4', 'gen2', 'gen7', 'gen6']

[Pie Chart: Circular distribution of Pokemon generations with custom labels]
- Wedges labeled clockwise from 12 o'clock: 'gen5', 'gen1', 'gen3', 'gen4', 'gen2', 'gen7', 'gen6'.`}
              />
            </div>
          )}

          {/* TAB 4: DONUT PLOT */}
          {activeTab === 'donut' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                A <strong>donut plot</strong> is a pie chart with a hollow center—useful for cleaner aesthetics or displaying a summary metric inside the hole. Pass <code className="text-amber-300">wedgeprops=&#123;&apos;width&apos;: 0.4&#125;</code> to <code className="text-amber-300">plt.pie()</code>.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>How <code className="text-amber-300">width</code> Works:</strong> The default pie radius is <code className="text-amber-300">1.0</code>. Setting <code className="text-amber-300">width</code> to a value less than <code className="text-amber-300">1</code> (e.g., <code className="text-amber-300">0.4</code>) removes coloring from the center, leaving a ring of thickness <code className="text-amber-300">0.4</code>.
                </p>
              </div>

              <RunnablePythonCode
                code={`sorted_counts = pokemon['generation_id'].value_counts()

plt.pie(
    sorted_counts,
    labels=sorted_counts.index,
    startangle=90,
    counterclock=False,
    wedgeprops={'width': 0.4}
)
plt.axis('square')
plt.show()`}
                output={`[Donut Plot: Hollow ring representing 'generation_id' in the pokemon dataset]
- Outer radius = 1.0, ring thickness = 0.4, white center hole radius = 0.6
- Wedges ordered clockwise from 12 o'clock: 5, 1, 3, 4, 2, 7, 6.`}
              />
            </div>
          )}

        </div>
      </div>
    </div>
  );
}