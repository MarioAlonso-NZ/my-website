'use client';

import React, { useState } from 'react';
import { BookOpen, BarChart2, ScatterChart, Wrench, Info } from 'lucide-react';

export default function MatplotlibSeabornGlossary() {
  const [activeTab, setActiveTab] = useState<'univariate' | 'bivariate' | 'utilities'>('univariate');

  return (
    <div className="space-y-8 text-slate-300 text-sm leading-relaxed">

      {/* 1. Header */}
      <div className="space-y-2 pb-2 border-b border-slate-800/60">
        <div className="flex items-center gap-2 text-white">
          <BookOpen className="text-emerald-400" size={18} />
          <h3 className="font-bold text-base">
            Matplotlib &amp; Seaborn Part 2 — Function Glossary
          </h3>
        </div>
        <p className="text-xs text-slate-400">
          Side-by-side reference comparing <strong>Univariate</strong>, <strong>Bivariate</strong>, and <strong>Figure/Axes Utility</strong> functions across <code className="text-emerald-300">matplotlib.pyplot</code> and <code className="text-emerald-300">seaborn</code>.
        </p>
      </div>

      {/* 2. Quick Recall Reference Strip (Shorthand -> Full Name) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-emerald-400 font-mono text-xs font-bold block">plt (Matplotlib)</span>
          <span className="text-[11px] text-slate-400">Low-Level Canvas, Hist, Scatter, Pie</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-cyan-400 font-mono text-xs font-bold block">sb (Seaborn)</span>
          <span className="text-[11px] text-slate-400">High-Level Statistical &amp; Faceted Plots</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-purple-400 font-mono text-xs font-bold block">plt.gca() / plt.sca()</span>
          <span className="text-[11px] text-slate-400">Get / Set Current Active Axes</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-amber-400 font-mono text-xs font-bold block">sb.FacetGrid()</span>
          <span className="text-[11px] text-slate-400">Multi-Panel Categorical Subsets</span>
        </div>
      </div>

      {/* 3. Interactive Feature Tabs */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-inner">
        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-900/50 overflow-x-auto">
          <button
            onClick={() => setActiveTab('univariate')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'univariate'
                ? 'border-b-2 border-emerald-500 text-emerald-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <BarChart2 size={14} /> 1. Univariate Functions
          </button>
          <button
            onClick={() => setActiveTab('bivariate')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'bivariate'
                ? 'border-b-2 border-cyan-500 text-cyan-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <ScatterChart size={14} /> 2. Bivariate Functions
          </button>
          <button
            onClick={() => setActiveTab('utilities')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'utilities'
                ? 'border-b-2 border-purple-500 text-purple-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Wrench size={14} /> 3. Figure &amp; Axes Utilities
          </button>
        </div>

        {/* Tab Content Areas */}
        <div className="p-5 min-h-[360px]">

          {/* TAB 1: UNIVARIATE FUNCTIONS */}
          {activeTab === 'univariate' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Core functions for inspecting the distribution of a <strong>single variable</strong> (categorical or quantitative).
              </p>

              <div className="overflow-x-auto rounded-lg border border-slate-800">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-900/80 border-b border-slate-800 text-slate-300 font-mono">
                      <th className="py-2.5 px-4">Plot Type</th>
                      <th className="py-2.5 px-4">matplotlib.pyplot</th>
                      <th className="py-2.5 px-4">seaborn</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    <tr className="hover:bg-slate-900/40">
                      <td className="py-2.5 px-4 font-semibold text-white">Bar Chart</td>
                      <td className="py-2.5 px-4 text-slate-500 font-mono">---</td>
                      <td className="py-2.5 px-4 font-mono text-emerald-300">countplot(), barplot()</td>
                    </tr>
                    <tr className="hover:bg-slate-900/40">
                      <td className="py-2.5 px-4 font-semibold text-white">Pie Chart</td>
                      <td className="py-2.5 px-4 font-mono text-cyan-300">pie()</td>
                      <td className="py-2.5 px-4 text-slate-500 font-mono">---</td>
                    </tr>
                    <tr className="hover:bg-slate-900/40">
                      <td className="py-2.5 px-4 font-semibold text-white">Histogram</td>
                      <td className="py-2.5 px-4 font-mono text-cyan-300">hist()</td>
                      <td className="py-2.5 px-4 font-mono text-emerald-300">distplot(), displot(), histplot()</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-emerald-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Modern Seaborn Note:</strong> <code className="text-emerald-300">distplot()</code> is deprecated in newer Seaborn releases—prefer <code className="text-emerald-300">histplot()</code> (axes-level) or <code className="text-emerald-300">displot()</code> (figure-level) for histograms and KDE curves.
                </p>
              </div>
            </div>
          )}

          {/* TAB 2: BIVARIATE FUNCTIONS */}
          {activeTab === 'bivariate' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Functions for exploring relationships between <strong>two variables</strong> (numeric-vs-numeric, numeric-vs-categorical, or categorical-vs-categorical).
              </p>

              <div className="overflow-x-auto rounded-lg border border-slate-800">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-900/80 border-b border-slate-800 text-slate-300 font-mono">
                      <th className="py-2.5 px-4">Plot Type</th>
                      <th className="py-2.5 px-4">matplotlib.pyplot</th>
                      <th className="py-2.5 px-4">seaborn</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    <tr className="hover:bg-slate-900/40">
                      <td className="py-2.5 px-4 font-semibold text-white">Scatterplot</td>
                      <td className="py-2.5 px-4 font-mono text-cyan-300">scatter()</td>
                      <td className="py-2.5 px-4 font-mono text-emerald-300">regplot()</td>
                    </tr>
                    <tr className="hover:bg-slate-900/40">
                      <td className="py-2.5 px-4 font-semibold text-white">Heat Map</td>
                      <td className="py-2.5 px-4 font-mono text-cyan-300">hist2d()</td>
                      <td className="py-2.5 px-4 font-mono text-emerald-300">heatmap()</td>
                    </tr>
                    <tr className="hover:bg-slate-900/40">
                      <td className="py-2.5 px-4 font-semibold text-white">Violin Plot</td>
                      <td className="py-2.5 px-4 text-slate-500 font-mono">---</td>
                      <td className="py-2.5 px-4 font-mono text-emerald-300">violinplot()</td>
                    </tr>
                    <tr className="hover:bg-slate-900/40">
                      <td className="py-2.5 px-4 font-semibold text-white">Box Plot</td>
                      <td className="py-2.5 px-4 text-slate-500 font-mono">---</td>
                      <td className="py-2.5 px-4 font-mono text-emerald-300">boxplot()</td>
                    </tr>
                    <tr className="hover:bg-slate-900/40">
                      <td className="py-2.5 px-4 font-semibold text-white">Clustered Bar Chart</td>
                      <td className="py-2.5 px-4 text-slate-500 font-mono">---</td>
                      <td className="py-2.5 px-4 font-mono text-emerald-300">countplot(), heatmap()</td>
                    </tr>
                    <tr className="hover:bg-slate-900/40">
                      <td className="py-2.5 px-4 font-semibold text-white">Faceting</td>
                      <td className="py-2.5 px-4 text-slate-500 font-mono">---</td>
                      <td className="py-2.5 px-4 font-mono text-emerald-300">FacetGrid()</td>
                    </tr>
                    <tr className="hover:bg-slate-900/40">
                      <td className="py-2.5 px-4 font-semibold text-white">Bar Plot</td>
                      <td className="py-2.5 px-4 text-slate-500 font-mono">---</td>
                      <td className="py-2.5 px-4 font-mono text-emerald-300">barplot()</td>
                    </tr>
                    <tr className="hover:bg-slate-900/40">
                      <td className="py-2.5 px-4 font-semibold text-white">Point Plot</td>
                      <td className="py-2.5 px-4 text-slate-500 font-mono">---</td>
                      <td className="py-2.5 px-4 font-mono text-emerald-300">pointplot()</td>
                    </tr>
                    <tr className="hover:bg-slate-900/40">
                      <td className="py-2.5 px-4 font-semibold text-white">Line Plot</td>
                      <td className="py-2.5 px-4 font-mono text-cyan-300">errorbar()</td>
                      <td className="py-2.5 px-4 text-slate-500 font-mono">---</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 3: OTHER USEFUL FUNCTIONS */}
          {activeTab === 'utilities' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Essential <code className="text-purple-300">matplotlib.pyplot</code> layout and state-management helpers used alongside both Matplotlib and Seaborn plots.
              </p>

              <div className="overflow-x-auto rounded-lg border border-slate-800">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-900/80 border-b border-slate-800 text-slate-300 font-mono">
                      <th className="py-2.5 px-4">Utility</th>
                      <th className="py-2.5 px-4">matplotlib.pyplot Function</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    <tr className="hover:bg-slate-900/40">
                      <td className="py-2.5 px-4 font-semibold text-white">Subplots</td>
                      <td className="py-2.5 px-4 font-mono text-purple-300">subplot()</td>
                    </tr>
                    <tr className="hover:bg-slate-900/40">
                      <td className="py-2.5 px-4 font-semibold text-white">Figure</td>
                      <td className="py-2.5 px-4 font-mono text-purple-300">figure()</td>
                    </tr>
                    <tr className="hover:bg-slate-900/40">
                      <td className="py-2.5 px-4 font-semibold text-white">Axes</td>
                      <td className="py-2.5 px-4 font-mono text-purple-300">Axes()</td>
                    </tr>
                    <tr className="hover:bg-slate-900/40">
                      <td className="py-2.5 px-4 font-semibold text-white">Get current axes</td>
                      <td className="py-2.5 px-4 font-mono text-purple-300">gca()</td>
                    </tr>
                    <tr className="hover:bg-slate-900/40">
                      <td className="py-2.5 px-4 font-semibold text-white">Set current axes</td>
                      <td className="py-2.5 px-4 font-mono text-purple-300">sca()</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-purple-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>How They Fit Together:</strong> A <code className="text-purple-300">figure()</code> is the outer canvas, <code className="text-purple-300">subplot()</code> / <code className="text-purple-300">Axes()</code> carve out individual plotting regions inside it, and <code className="text-purple-300">gca()</code> / <code className="text-purple-300">sca()</code> let you inspect or switch which axes receives the next plotting command.
                </p>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}