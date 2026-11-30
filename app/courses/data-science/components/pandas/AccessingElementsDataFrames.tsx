'use client';

import React, { useState } from 'react';
import { Pointer, PlusSquare, Trash2, Tag, Info, AlertTriangle } from 'lucide-react';
import RunnablePythonCode from '@/app/components/RunnablePythonCode';

export default function AccessingElementsDataFrames() {
  const [activeTab, setActiveTab] = useState<'access' | 'add' | 'delete' | 'rename'>('access');

  return (
    <div className="space-y-8 text-slate-300 text-sm leading-relaxed">
      
      {/* 1. Encabezado */}
      <div className="space-y-2 pb-2 border-b border-slate-800/60">
        <div className="flex items-center gap-2 text-white">
          <Pointer className="text-emerald-400" size={18} />
          <h3 className="font-bold text-base">
            Accessing &amp; Modifying Elements in Pandas DataFrames
          </h3>
        </div>
        <p className="text-xs text-slate-400">
          Retrieve rows, columns, or single cells using labels, expand your DataFrame with new columns and concatenated rows, remove unwanted axes with <code className="text-emerald-300">.pop()</code> and <code className="text-emerald-300">.drop()</code>, and relabel or re-index your table on the fly.
        </p>
      </div>

      {/* 2. Interactive Feature Tabs */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-inner">
        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-900/50 overflow-x-auto">
          <button 
            onClick={() => setActiveTab('access')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'access' 
                ? 'border-b-2 border-emerald-500 text-emerald-400 bg-slate-900' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Pointer size={14} /> 1. Access by Labels
          </button>
          <button 
            onClick={() => setActiveTab('add')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'add' 
                ? 'border-b-2 border-cyan-500 text-cyan-400 bg-slate-900' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <PlusSquare size={14} /> 2. Add Columns &amp; Rows
          </button>
          <button 
            onClick={() => setActiveTab('delete')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'delete' 
                ? 'border-b-2 border-purple-500 text-purple-400 bg-slate-900' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Trash2 size={14} /> 3. Delete (.pop &amp; .drop)
          </button>
          <button 
            onClick={() => setActiveTab('rename')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'rename' 
                ? 'border-b-2 border-amber-500 text-amber-400 bg-slate-900' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Tag size={14} /> 4. Rename &amp; Set Index
          </button>
        </div>

        {/* Tab Content Areas */}
        <div className="p-5 min-h-[380px]">
          
          {/* TAB 1: Access by Labels */}
          {activeTab === 'access' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Use double brackets <code className="text-emerald-300">df[[&apos;col&apos;]]</code> to select one or more columns as a DataFrame, <code className="text-emerald-300">df.loc[[&apos;row&apos;]]</code> to select rows by label, or chained brackets to grab a single cell.
              </p>

              <div className="flex items-start gap-3 p-3 bg-amber-950/20 border border-amber-500/30 rounded">
                <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>Column First, Row Second:</strong> When accessing an individual element with chained brackets, always provide the <strong>column label first</strong>: <code className="text-amber-300">dataframe[column][row]</code> (e.g., <code className="text-emerald-300">store_items[&apos;bikes&apos;][&apos;store 2&apos;]</code>). Reversing the order raises a <code className="text-amber-300">KeyError</code>.
                </p>
              </div>

              <RunnablePythonCode
                code={`import pandas as pd

items = [
    {'bikes': 20, 'pants': 30, 'watches': 35},
    {'watches': 10, 'glasses': 50, 'bikes': 15, 'pants': 5}
]
store_items = pd.DataFrame(items, index=['store 1', 'store 2'])

# Access columns, rows, and a single element
print("Bikes in each store:\\n", store_items[['bikes']])
print("\\nBikes and pants:\\n", store_items[['bikes', 'pants']])
print("\\nItems in Store 1:\\n", store_items.loc[['store 1']])
print("\\nBikes in Store 2:", store_items['bikes']['store 2'])`}
                output={`Bikes in each store:\n          bikes\nstore 1     20\nstore 2     15\n\nBikes and pants:\n          bikes  pants\nstore 1     20     30\nstore 2     15      5\n\nItems in Store 1:\n          bikes  pants  watches  glasses\nstore 1     20     30       35      NaN\n\nBikes in Store 2: 15`}
              />
            </div>
          )}

          {/* TAB 2: Add Columns & Rows */}
          {activeTab === 'add' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                DataFrames can grow dynamically: assign new columns directly (appended to the right), compute derived columns with arithmetic, insert a column at a specific index with <code className="text-cyan-300">.insert(loc, label, data)</code>, or append new rows using <code className="text-cyan-300">pd.concat()</code>.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-slate-900/50 p-3 rounded border border-slate-800">
                  <span className="text-cyan-400 font-mono text-xs font-bold block mb-1">pd.concat([df1, df2])</span>
                  <p className="text-xs text-slate-400">Appends a new row DataFrame (<code className="text-slate-200">new_store</code>) to the bottom of <code className="text-slate-200">store_items</code>, filling missing columns with <code className="text-slate-200">NaN</code>.</p>
                </div>
                <div className="bg-slate-900/50 p-3 rounded border border-slate-800">
                  <span className="text-cyan-400 font-mono text-xs font-bold block mb-1">.insert(loc, label, data)</span>
                  <p className="text-xs text-slate-400">Places a new column at an exact integer position <code className="text-slate-200">loc</code> instead of at the end.</p>
                </div>
              </div>

              <RunnablePythonCode
                code={`import pandas as pd

items = [
    {'bikes': 20, 'pants': 30, 'watches': 35},
    {'watches': 10, 'glasses': 50, 'bikes': 15, 'pants': 5}
]
store_items = pd.DataFrame(items, index=['store 1', 'store 2'])

# 1. Add a new column & a derived arithmetic column
store_items['shirts'] = [15, 2]
store_items['suits'] = store_items['pants'] + store_items['shirts']

# 2. Create a new row DataFrame and append with pd.concat()
new_items = [{'bikes': 20, 'pants': 30, 'watches': 35, 'glasses': 4}]
new_store = pd.DataFrame(new_items, index=['store 3'])
store_items = pd.concat([store_items, new_store])

# 3. Add a column from sliced existing rows & insert at index 5
store_items['new watches'] = store_items['watches'][1:]
store_items.insert(5, 'shoes', [8, 5, 0])

print(store_items)`}
                output={`         bikes  pants  watches  glasses  shirts  shoes  suits  new watches\nstore 1     20     30       35      NaN    15.0      8   45.0          NaN\nstore 2     15      5       10     50.0     2.0      5    7.0         10.0\nstore 3     20     30       35      4.0     NaN      0    NaN         35.0`}
              />
            </div>
          )}

          {/* TAB 3: Delete (.pop & .drop) */}
          {activeTab === 'delete' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Use <code className="text-purple-300">.pop()</code> to remove a single column in-place, or <code className="text-purple-300">.drop()</code> with the <code className="text-purple-300">axis</code> parameter to remove multiple columns or rows.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="bg-slate-900/50 p-3 rounded border border-slate-800">
                  <span className="text-purple-400 font-mono text-xs font-bold block mb-1">.pop(&apos;col&apos;)</span>
                  <p className="text-xs text-slate-400">Deletes a single <strong>column</strong> directly in-place.</p>
                </div>
                <div className="bg-slate-900/50 p-3 rounded border border-slate-800">
                  <span className="text-purple-400 font-mono text-xs font-bold block mb-1">.drop([...], axis=1)</span>
                  <p className="text-xs text-slate-400">Deletes one or more <strong>columns</strong>.</p>
                </div>
                <div className="bg-slate-900/50 p-3 rounded border border-purple-500/30">
                  <span className="text-purple-400 font-mono text-xs font-bold block mb-1">.drop([...], axis=0)</span>
                  <p className="text-xs text-slate-400">Deletes one or more <strong>rows</strong>.</p>
                </div>
              </div>

              <RunnablePythonCode
                code={`import pandas as pd

data = {
    'bikes': [20, 15, 20], 'pants': [30, 5, 30], 'watches': [35, 10, 35],
    'glasses': [None, 50.0, 4.0], 'shirts': [15.0, 2.0, None],
    'shoes': [8, 5, 0], 'suits': [45.0, 7.0, None], 'new watches': [None, 10.0, 35.0]
}
store_items = pd.DataFrame(data, index=['store 1', 'store 2', 'store 3'])

# 1. Delete one column with .pop()
store_items.pop('new watches')

# 2. Delete multiple columns with .drop(..., axis=1)
store_items = store_items.drop(['watches', 'shoes'], axis=1)

# 3. Delete rows with .drop(..., axis=0)
store_items = store_items.drop(['store 2', 'store 1'], axis=0)

print(store_items)`}
                output={`         bikes  pants  glasses  shirts  suits\nstore 3     20     30      4.0     NaN    NaN`}
              />
            </div>
          )}

          {/* TAB 4: Rename & Set Index */}
          {activeTab === 'rename' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Change column or row labels using <code className="text-amber-300">.rename()</code> with a dictionary mapping <code className="text-amber-300">{`{'old': 'new'}`}</code>, or promote an existing column into the row index with <code className="text-amber-300">.set_index()</code>.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  Both <code className="text-amber-300">.rename()</code> and <code className="text-amber-300">.set_index()</code> return a new DataFrame by default—reassign the result (e.g., <code className="text-slate-200">store_items = store_items.rename(...)</code>) to keep the changes.
                </p>
              </div>

              <RunnablePythonCode
                code={`import pandas as pd

store_items = pd.DataFrame(
    {'bikes': [20], 'pants': [30], 'glasses': [4.0], 'shirts': [None], 'suits': [None]},
    index=['store 3']
)

# 1. Rename a column label
store_items = store_items.rename(columns={'bikes': 'hats'})

# 2. Rename a row label
store_items = store_items.rename(index={'store 3': 'last store'})
print("After renaming:\\n", store_items)

# 3. Use an existing column as the row index
store_items = store_items.set_index('pants')
print("\\nAfter set_index('pants'):\\n", store_items)`}
                output={`After renaming:\n             hats  pants  glasses shirts suits\nlast store    20     30      4.0   None  None\n\nAfter set_index('pants'):\n        hats  glasses shirts suits\npants                             \n30       20      4.0   None  None`}
              />
            </div>
          )}

        </div>
      </div>
    </div>
  );
}