'use client';

import React, { useState } from 'react';
import { Table2, AlertTriangle, Wrench, CheckCircle2, Info } from 'lucide-react';
import RunnablePythonCode from '@/app/components/RunnablePythonCode';

export default function TidyData() {
  const [activeTab, setActiveTab] = useState<'rules' | 'non-tidy' | 'wrangling'>('rules');

  return (
    <div className="space-y-8 text-slate-300 text-sm leading-relaxed">
      
      {/* 1. Encabezado */}
      <div className="space-y-2 pb-2 border-b border-slate-800/60">
        <div className="flex items-center gap-2 text-white">
          <Table2 className="text-emerald-400" size={18} />
          <h3 className="font-bold text-base">
            Tidy Data &amp; Data-Wrangling
          </h3>
        </div>
        <p className="text-xs text-slate-400">
          Before plotting with Matplotlib or Seaborn, your tabular data should follow the <strong>Tidy Data</strong> structure—where variables, observations, and observational units are cleanly separated.
        </p>
      </div>

      {/* Quick Recall Reference Strip: The 3 Rules */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-emerald-400 font-mono text-xs font-bold block">Rule 1: Columns</span>
          <span className="text-[11px] text-slate-400">Each variable is a column</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-cyan-400 font-mono text-xs font-bold block">Rule 2: Rows</span>
          <span className="text-[11px] text-slate-400">Each observation is a row</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-purple-400 font-mono text-xs font-bold block">Rule 3: Tables</span>
          <span className="text-[11px] text-slate-400">Each observational unit is a table</span>
        </div>
      </div>

      {/* 2. Interactive Feature Tabs */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-inner">
        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-900/50 overflow-x-auto">
          <button 
            onClick={() => setActiveTab('rules')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'rules' 
                ? 'border-b-2 border-emerald-500 text-emerald-400 bg-slate-900' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <CheckCircle2 size={14} /> 1. Tidy Format (Healthcare)
          </button>
          <button 
            onClick={() => setActiveTab('non-tidy')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'non-tidy' 
                ? 'border-b-2 border-amber-500 text-amber-400 bg-slate-900' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <AlertTriangle size={14} /> 2. Non-Tidy Example
          </button>
          <button 
            onClick={() => setActiveTab('wrangling')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'wrangling' 
                ? 'border-b-2 border-purple-500 text-purple-400 bg-slate-900' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Wrench size={14} /> 3. Data-Wrangling &amp; Exceptions
          </button>
        </div>

        {/* Tab Content Areas */}
        <div className="p-5 min-h-[380px]">
          
          {/* TAB 1: Tidy Format */}
          {activeTab === 'rules' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                In a tidy healthcare dataset, patient demographics and drug treatments are two different observational units—so they belong in <strong>two separate tables</strong> linked by <code className="text-emerald-300">Patient ID</code>.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-slate-900/50 p-3 rounded border border-emerald-500/30">
                  <span className="text-emerald-400 font-mono text-xs font-bold block mb-1">Table 1: patients</span>
                  <p className="text-xs text-slate-400">Stores one row per patient with columns <code className="text-slate-200">Patient ID</code>, <code className="text-slate-200">Name</code>, and <code className="text-slate-200">Age</code>.</p>
                </div>
                <div className="bg-slate-900/50 p-3 rounded border border-slate-800">
                  <span className="text-emerald-400 font-mono text-xs font-bold block mb-1">Table 2: treatments</span>
                  <p className="text-xs text-slate-400">Stores one row per treatment with columns <code className="text-slate-200">Patient ID</code>, <code className="text-slate-200">Drug</code>, and <code className="text-slate-200">Dose</code>.</p>
                </div>
              </div>

              <RunnablePythonCode
                code={`import pandas as pd

# Observational Unit 1: Patients
patients = pd.DataFrame({
    'Patient ID': [101, 102, 103],
    'Name': ['Juan Pérez', 'Jane Citizen', 'Kwasi Mensa'],
    'Age': [26, 43, 75]
})

# Observational Unit 2: Treatments
treatments = pd.DataFrame({
    'Patient ID': [101, 102, 103],
    'Drug': ['A', 'B', 'C'],
    'Dose': [60, 40, 20]
})

print("PATIENTS TABLE:\\n", patients)
print("\\nTREATMENTS TABLE:\\n", treatments)`}
                output={`PATIENTS TABLE:\n    Patient ID          Name  Age\n0         101    Juan Pérez   26\n1         102  Jane Citizen   43\n2         103   Kwasi Mensa   75\n\nTREATMENTS TABLE:\n    Patient ID Drug  Dose\n0         101    A    60\n1         102    B    40\n2         103    C    20`}
              />
            </div>
          )}

          {/* TAB 2: Non-Tidy Example */}
          {activeTab === 'non-tidy' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Combining everything into a single wide table with separate <code className="text-amber-300">Drug A</code>, <code className="text-amber-300">Drug B</code>, and <code className="text-amber-300">Drug C</code> columns breaks two of the three tidy data rules:
              </p>

              <div className="flex items-start gap-3 p-3 bg-amber-950/20 border border-amber-500/30 rounded">
                <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <div className="text-xs text-slate-300 space-y-1 leading-relaxed">
                  <p><strong>Only Rule 2 is satisfied</strong> (each observation forms a row):</p>
                  <ul className="list-disc list-inside text-slate-400 space-y-0.5">
                    <li><strong>Rule 1 violated:</strong> <code className="text-amber-300">Drug A</code>, <code className="text-amber-300">Drug B</code>, and <code className="text-amber-300">Drug C</code> are values of one variable and should be collapsed into a single <code className="text-slate-200">Drug</code> column.</li>
                    <li><strong>Rule 3 violated:</strong> Two observational units (patients and treatments) are mixed into one table.</li>
                  </ul>
                </div>
              </div>

              <RunnablePythonCode
                code={`import pandas as pd
import numpy as np

# Non-tidy representation: wide columns + mixed observational units
non_tidy = pd.DataFrame({
    'Patient ID': [101, 102, 103],
    'Name': ['Juan Pérez', 'Jane Citizen', 'Kwasi Mensa'],
    'Age': [26, 43, 75],
    'Drug A': [60, np.nan, np.nan],
    'Drug B': [np.nan, 40, np.nan],
    'Drug C': [np.nan, np.nan, 20]
})

print("NON-TIDY TABLE:\\n", non_tidy)

# Data-wrangling: reshape wide Drug columns into tidy format with pd.melt()
tidy_treatments = non_tidy.melt(
    id_vars=['Patient ID'],
    value_vars=['Drug A', 'Drug B', 'Drug C'],
    var_name='Drug',
    value_name='Dose'
).dropna()

print("\\nWRANGLED TREATMENTS TABLE:\\n", tidy_treatments)`}
                output={`NON-TIDY TABLE:\n    Patient ID          Name  Age  Drug A  Drug B  Drug C\n0         101    Juan Pérez   26    60.0     NaN     NaN\n1         102  Jane Citizen   43     NaN    40.0     NaN\n2         103   Kwasi Mensa   75     NaN     NaN    20.0\n\nWRANGLED TREATMENTS TABLE:\n    Patient ID    Drug  Dose\n0         101  Drug A  60.0\n4         102  Drug B  40.0\n8         103  Drug C  20.0`}
              />
            </div>
          )}

          {/* TAB 3: Data-Wrangling & Exceptions */}
          {activeTab === 'wrangling' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                In real projects, raw datasets rarely arrive tidy. Reshaping tables and splitting or combining features into new columns is known as <strong>data-wrangling</strong>.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-slate-900/50 p-3 rounded border border-purple-500/30">
                  <span className="text-purple-400 font-mono text-xs font-bold block mb-1">Data-Wrangling</span>
                  <p className="text-xs text-slate-400">Reshaping, splitting, or combining columns (e.g., <code className="text-slate-200">melt</code>, <code className="text-slate-200">pivot</code>, <code className="text-slate-200">concat</code>, <code className="text-slate-200">merge</code>) before visual exploration.</p>
                </div>
                <div className="bg-slate-900/50 p-3 rounded border border-slate-800">
                  <span className="text-purple-400 font-mono text-xs font-bold block mb-1">When Non-Tidy Is Useful</span>
                  <p className="text-xs text-slate-400">Some plots require summarized non-tidy forms—for example, a <strong>2D matrix</strong> of categorical counts is needed to build a <strong>heat map</strong> in bivariate plotting.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-purple-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Recommended Read:</strong> Keep the <em>Data Wrangling with pandas Cheat Sheet</em> handy for quick reminders on <code className="text-purple-300">melt()</code>, <code className="text-purple-300">pivot()</code>, <code className="text-purple-300">groupby()</code>, and <code className="text-purple-300">merge()</code>.
                </p>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}