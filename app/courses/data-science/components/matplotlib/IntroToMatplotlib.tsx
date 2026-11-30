'use client';

import React, { useState } from 'react';
import { BarChart3, PieChart, Layers, Table2, Info, Sparkles } from 'lucide-react';
import RunnablePythonCode from '@/app/components/RunnablePythonCode';

export default function IntroToMatplotlib() {
  const [activeTab, setActiveTab] = useState<'overview' | 'libraries' | 'tidy'>('overview');

  return (
    <div className="space-y-8 text-slate-300 text-sm leading-relaxed">
      
      {/* 1. Encabezado */}
      <div className="space-y-2 pb-2 border-b border-slate-800/60">
        <div className="flex items-center gap-2 text-white">
          <BarChart3 className="text-emerald-400" size={18} />
          <h3 className="font-bold text-base">
            Intro to Matplotlib &amp; Seaborn (Univariate Visualizations)
          </h3>
        </div>
        <p className="text-xs text-slate-400">
          Now that you can read and manipulate data with NumPy and Pandas, the next step is <strong>data visualization</strong>—turning numbers into graphs and charts using <code className="text-emerald-300">Matplotlib</code> and <code className="text-emerald-300">Seaborn</code> to uncover insights that summary statistics alone can miss.
        </p>
      </div>

      {/* Quick Recall Reference Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-emerald-400 font-mono text-xs font-bold block">Bar Charts</span>
          <span className="text-[11px] text-slate-400">Qualitative (Categories → Counts)</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-cyan-400 font-mono text-xs font-bold block">Pie Charts</span>
          <span className="text-[11px] text-slate-400">Relative Proportions (Few Categories)</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-purple-400 font-mono text-xs font-bold block">Histograms</span>
          <span className="text-[11px] text-slate-400">Quantitative (Numeric Ranges / Bins)</span>
        </div>
      </div>

      {/* 2. Interactive Feature Tabs */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-inner">
        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-900/50 overflow-x-auto">
          <button 
            onClick={() => setActiveTab('overview')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'overview' 
                ? 'border-b-2 border-emerald-500 text-emerald-400 bg-slate-900' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <PieChart size={14} /> 1. Univariate Plots
          </button>
          <button 
            onClick={() => setActiveTab('libraries')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'libraries' 
                ? 'border-b-2 border-cyan-500 text-cyan-400 bg-slate-900' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Layers size={14} /> 2. Matplotlib &amp; Seaborn
          </button>
          <button 
            onClick={() => setActiveTab('tidy')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'tidy' 
                ? 'border-b-2 border-purple-500 text-purple-400 bg-slate-900' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Table2 size={14} /> 3. Tidy Data
          </button>
        </div>

        {/* Tab Content Areas */}
        <div className="p-5 min-h-[380px]">
          
          {/* TAB 1: Univariate Plots */}
          {activeTab === 'overview' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Part 1 focuses on <strong>univariate visualizations</strong>—charts that inspect a single variable at a time:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="bg-slate-900/50 p-3 rounded border border-emerald-500/30">
                  <span className="text-emerald-400 font-mono text-xs font-bold block mb-1">1. Bar Charts</span>
                  <p className="text-xs text-slate-400">For <strong>qualitative</strong> variables. Maps categories to numbers (e.g., eggs eaten across <code className="text-slate-200">breakfast</code>, <code className="text-slate-200">lunch</code>, <code className="text-slate-200">dinner</code>).</p>
                </div>
                <div className="bg-slate-900/50 p-3 rounded border border-slate-800">
                  <span className="text-cyan-400 font-mono text-xs font-bold block mb-1">2. Pie Charts</span>
                  <p className="text-xs text-slate-400">Shows <strong>relative frequencies</strong> (proportions) for categorical variables. Best when the number of categories is small.</p>
                </div>
                <div className="bg-slate-900/50 p-3 rounded border border-slate-800">
                  <span className="text-purple-400 font-mono text-xs font-bold block mb-1">3. Histograms</span>
                  <p className="text-xs text-slate-400">For <strong>quantitative</strong> variables. Splits numeric data into evenly sized intervals (bins) and plots row counts per range.</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Sparkles className="text-emerald-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Coming in Part 2:</strong> Once you master univariate plots, you will move on to bivariate and multivariate charts—including <strong>heat maps</strong>, <strong>scatter plots</strong>, <strong>violin plots</strong>, <strong>box plots</strong>, and <strong>clustered bar charts</strong>.
                </p>
              </div>
            </div>
          )}

          {/* TAB 2: Matplotlib & Seaborn */}
          {activeTab === 'libraries' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <code className="text-cyan-300">Matplotlib</code> is the foundational Python plotting library, while <code className="text-cyan-300">Seaborn</code> is built on top of it to provide clean statistical defaults and seamless integration with Pandas DataFrames.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-slate-900/50 p-3 rounded border border-cyan-500/30">
                  <span className="text-cyan-400 font-mono text-xs font-bold block mb-1">matplotlib.pyplot (plt)</span>
                  <p className="text-xs text-slate-400">Gives fine-grained control over figures, axes, labels, titles, and axis limits.</p>
                </div>
                <div className="bg-slate-900/50 p-3 rounded border border-slate-800">
                  <span className="text-cyan-400 font-mono text-xs font-bold block mb-1">seaborn (sns)</span>
                  <p className="text-xs text-slate-400">High-level statistical plotting interface (<code className="text-slate-200">sns.countplot</code>, <code className="text-slate-200">sns.histplot</code>) that works directly on tidy DataFrames.</p>
                </div>
              </div>

              <RunnablePythonCode
                code={`import pandas as pd
import matplotlib.pyplot as plt
import seaborn as sns

# Standard qualitative example: eggs consumed per meal
meals = pd.DataFrame({
    'Meal': ['Breakfast', 'Lunch', 'Dinner'],
    'Eggs': [3, 1, 2]
})

# Create a basic bar chart with Seaborn and label it with Matplotlib
sns.barplot(data=meals, x='Meal', y='Eggs')
plt.title('Eggs Consumed by Meal')
plt.ylabel('Number of Eggs')
plt.show()`}
                output={`[Bar Chart: Breakfast (3), Lunch (1), Dinner (2)]`}
              />
            </div>
          )}

          {/* TAB 3: Tidy Data */}
          {activeTab === 'tidy' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Plotting libraries like Seaborn expect your data to follow the <strong>Tidy Data</strong> format. A tabular dataset is <em>tidy</em> when it satisfies three rules:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="bg-slate-900/50 p-3 rounded border border-purple-500/30">
                  <span className="text-purple-400 font-mono text-xs font-bold block mb-1">1. Variable = Column</span>
                  <p className="text-xs text-slate-400">Each variable (e.g., <code className="text-slate-200">Name</code>, <code className="text-slate-200">Age</code>, <code className="text-slate-200">Dose</code>) forms its own column.</p>
                </div>
                <div className="bg-slate-900/50 p-3 rounded border border-slate-800">
                  <span className="text-purple-400 font-mono text-xs font-bold block mb-1">2. Observation = Row</span>
                  <p className="text-xs text-slate-400">Each individual record or measurement forms a single row.</p>
                </div>
                <div className="bg-slate-900/50 p-3 rounded border border-slate-800">
                  <span className="text-purple-400 font-mono text-xs font-bold block mb-1">3. Unit = Table</span>
                  <p className="text-xs text-slate-400">Each type of observational unit lives in its own separate table (e.g., <code className="text-slate-200">Patients</code> vs. <code className="text-slate-200">Treatments</code>).</p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-purple-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Healthcare Example:</strong> Separating <code className="text-purple-300">patients</code> and <code className="text-purple-300">treatments</code> linked by <code className="text-slate-200">Patient ID</code> avoids duplicating patient demographics for every drug dose.
                </p>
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

print("PATIENTS:\\n", patients)
print("\\nTREATMENTS:\\n", treatments)`}
                output={`PATIENTS:\n    Patient ID          Name  Age\n0         101    Juan Pérez   26\n1         102  Jane Citizen   43\n2         103   Kwasi Mensa   75\n\nTREATMENTS:\n    Patient ID Drug  Dose\n0         101    A    60\n1         102    B    40\n2         103    C    20`}
              />
            </div>
          )}

        </div>
      </div>
    </div>
  );
}