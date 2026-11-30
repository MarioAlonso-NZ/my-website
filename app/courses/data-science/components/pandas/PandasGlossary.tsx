'use client';

import React, { useState } from 'react';
import { BookMarked, Wrench, Sliders, Search, AlertTriangle, Info } from 'lucide-react';

interface GlossaryItem {
  method: string;
  description: string;
  note?: string;
}

const INITIALIZATION_UTILITY: GlossaryItem[] = [
  {
    method: 'pandas.read_csv(relative_path_to_file)',
    description: 'Reads a comma-separated values (CSV) file present at relative_path_to_file and loads it as a DataFrame.',
  },
  {
    method: 'pandas.DataFrame(data)',
    description: 'Returns a 2-D heterogeneous tabular data structure. Supports additional optional arguments such as index and columns.',
  },
  {
    method: 'pandas.Series(data, index)',
    description: 'Returns a 1-D ndarray with custom axis labels.',
  },
  {
    method: 'pandas.Series.shape / pandas.DataFrame.shape',
    description: 'Returns a tuple representing the dimensions of the Series or DataFrame.',
  },
  {
    method: 'pandas.Series.ndim / pandas.DataFrame.ndim',
    description: 'Returns the number of dimensions (rank). Always returns 1 for a Series and 2 for a DataFrame.',
  },
  {
    method: 'pandas.Series.size / pandas.DataFrame.size',
    description: 'Returns the total number of elements.',
  },
  {
    method: 'pandas.Series.values',
    description: 'Returns the raw underlying data available in the Series.',
  },
  {
    method: 'pandas.Series.index',
    description: 'Returns the index labels available in the Series.',
  },
  {
    method: 'pandas.DataFrame.isnull()',
    description: 'Returns a same-sized object containing True for NaN elements and False otherwise.',
  },
  {
    method: 'pandas.DataFrame.count(axis)',
    description: 'Returns the count of non-NaN values along the given axis. With axis=0, counts down each column.',
  },
  {
    method: 'pandas.DataFrame.head([n])',
    description: 'Returns the first n rows from the DataFrame (defaults to n=5).',
  },
  {
    method: 'pandas.DataFrame.tail([n])',
    description: 'Returns the last n rows from the DataFrame (defaults to n=5). Supports negative indexing.',
  },
  {
    method: 'pandas.DataFrame.describe()',
    description: 'Generates descriptive statistics including count, mean, standard deviation, min, quartiles, and max.',
  },
  {
    method: 'pandas.DataFrame.min()',
    description: 'Returns the minimum value along the given axis.',
  },
  {
    method: 'pandas.DataFrame.max()',
    description: 'Returns the maximum value along the given axis.',
  },
  {
    method: 'pandas.DataFrame.mean()',
    description: 'Returns the mean (average) of the values along the given axis.',
  },
  {
    method: 'pandas.DataFrame.corr()',
    description: 'Computes pairwise correlation of columns, excluding NA/null values.',
  },
  {
    method: 'pandas.DataFrame.rolling(window)',
    description: 'Provides rolling window calculations, such as df.rolling(15).mean() for a 15-period rolling mean.',
  },
  {
    method: 'pandas.DataFrame.loc[label]',
    description: 'Accesses a group of rows and columns by explicit label(s).',
  },
  {
    method: 'pandas.DataFrame.groupby(by)',
    description: 'Groups the DataFrame using a given mapper function or by a Series/list of columns.',
  },
];

const MANIPULATION: GlossaryItem[] = [
  {
    method: 'pandas.Series.drop(index)',
    description: 'Drops the element(s) positioned at the given index label(s).',
  },
  {
    method: 'pandas.DataFrame.drop(labels)',
    description: 'Drops specified labels (entire columns or rows) from the DataFrame.',
  },
  {
    method: 'pandas.DataFrame.pop(item)',
    description: 'Returns the specified column item and drops it from the DataFrame in-place. Raises KeyError if not found.',
  },
  {
    method: 'pandas.DataFrame.insert(loc, column, value)',
    description: 'Inserts a new column with the given value into the DataFrame at the exact integer location loc.',
  },
  {
    method: 'pandas.DataFrame.rename(dictionary-like)',
    description: 'Renames column or row-index label(s) using a dictionary-like mapping.',
  },
  {
    method: 'pandas.DataFrame.set_index(keys)',
    description: "Sets the DataFrame's row-indexes using existing column values.",
  },
  {
    method: 'pandas.DataFrame.dropna(axis)',
    description: 'Removes rows (axis=0) or columns (axis=1) that contain missing (NaN) values.',
  },
  {
    method: 'pandas.DataFrame.fillna(value)',
    description: 'Replaces NaN values with the specified value.',
    note: "The 'method' and 'axis' parameters are deprecated; use ffill() (Forward Fill) or bfill() (Backward Fill) for directional filling.",
  },
  {
    method: 'pandas.DataFrame.interpolate(method)',
    description: 'Replaces NaN values with estimated values calculated using the given method (e.g., linear).',
    note: "The 'axis' parameter is deprecated.",
  },
];

export default function PandasGlossary() {
  const [activeTab, setActiveTab] = useState<'init' | 'manipulation'>('init');
  const [searchQuery, setSearchQuery] = useState('');

  const currentItems = activeTab === 'init' ? INITIALIZATION_UTILITY : MANIPULATION;

  const filteredItems = currentItems.filter(
    (item) =>
      item.method.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-8 text-slate-300 text-sm leading-relaxed">
      
      {/* 1. Encabezado */}
      <div className="space-y-2 pb-2 border-b border-slate-800/60">
        <div className="flex items-center gap-2 text-white">
          <BookMarked className="text-emerald-400" size={18} />
          <h3 className="font-bold text-base">
            Pandas Glossary
          </h3>
        </div>
        <p className="text-xs text-slate-400">
          A complete quick-reference summary of all Pandas functions, attributes, and methods covered in this module—organized into <strong>Initialization &amp; Utility</strong> and <strong>Manipulation</strong>.
        </p>
      </div>

      {/* 2. Interactive Tabs + Search */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-inner">
        {/* Tab Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 bg-slate-900/50 pr-3">
          <div className="flex overflow-x-auto">
            <button
              onClick={() => setActiveTab('init')}
              className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'init'
                  ? 'border-b-2 border-emerald-500 text-emerald-400 bg-slate-900'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              <Wrench size={14} /> 1. Initialization &amp; Utility ({INITIALIZATION_UTILITY.length})
            </button>
            <button
              onClick={() => setActiveTab('manipulation')}
              className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
                activeTab === 'manipulation'
                  ? 'border-b-2 border-cyan-500 text-cyan-400 bg-slate-900'
                  : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              <Sliders size={14} /> 2. Manipulation ({MANIPULATION.length})
            </button>
          </div>

          {/* Filter Input */}
          <div className="relative my-2 ml-3 sm:ml-0">
            <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter methods..."
              className="bg-slate-950 border border-slate-800 rounded-md pl-8 pr-3 py-1.5 text-xs text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-emerald-500/60 w-44 sm:w-52"
            />
          </div>
        </div>

        {/* Glossary List */}
        <div className="p-5 space-y-3 max-h-[520px] overflow-y-auto">
          {filteredItems.length === 0 ? (
            <div className="text-center py-8 text-xs text-slate-500">
              No methods matched <code className="text-slate-300">&quot;{searchQuery}&quot;</code> in this category.
            </div>
          ) : (
            filteredItems.map((item) => (
              <div
                key={item.method}
                className="bg-slate-900/50 border border-slate-800 rounded-lg p-3.5 space-y-1.5 hover:border-slate-700 transition-colors"
              >
                <code
                  className={`text-xs font-mono font-semibold block break-all ${
                    activeTab === 'init' ? 'text-emerald-400' : 'text-cyan-400'
                  }`}
                >
                  {item.method}
                </code>
                <p className="text-xs text-slate-300 leading-relaxed">
                  {item.description}
                </p>
                {item.note && (
                  <div className="flex items-start gap-2 pt-1.5 mt-1.5 border-t border-slate-800/80">
                    <AlertTriangle size={13} className="text-amber-400 shrink-0 mt-0.5" />
                    <p className="text-[11px] text-amber-300/90 leading-relaxed">
                      <strong>Deprecation Note:</strong> {item.note}
                    </p>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      {/* Footer Tip */}
      <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded-lg">
        <Info className="text-emerald-400 shrink-0 mt-0.5" size={16} />
        <p className="text-xs text-slate-400 leading-relaxed">
          <strong>Tip for the Mini-Project:</strong> Keep <code className="text-emerald-300">.rolling(window)</code>, <code className="text-emerald-300">.read_csv()</code>, <code className="text-emerald-300">.isnull()</code>, and <code className="text-cyan-300">.ffill() / .bfill()</code> handy—they are the core building blocks for analyzing stock time-series data.
        </p>
      </div>
    </div>
  );
}