'use client';

import React, { useState } from 'react';
import { TrendingUp, GitMerge, BarChart3, LineChart, Info, AlertTriangle } from 'lucide-react';
import RunnablePythonCode from '@/app/components/RunnablePythonCode';

export default function StockDataMiniProject() {
  const [activeTab, setActiveTab] = useState<'load' | 'join' | 'stats' | 'rolling'>('load');

  return (
    <div className="space-y-8 text-slate-300 text-sm leading-relaxed">
      
      {/* 1. Encabezado */}
      <div className="space-y-2 pb-2 border-b border-slate-800/60">
        <div className="flex items-center gap-2 text-white">
          <TrendingUp className="text-emerald-400" size={18} />
          <h3 className="font-bold text-base">
            Mini-Project: Statistics From Stock Data
          </h3>
        </div>
        <p className="text-xs text-slate-400">
          Bring together everything from the Pandas module by loading Yahoo Finance CSV datasets for <strong>Google</strong>, <strong>Apple</strong>, and <strong>Amazon</strong>, aligning them on a calendar date index, cleaning missing trading days, computing summary statistics, and calculating a <strong>150-day rolling mean</strong>.
        </p>
      </div>

      {/* Quick Recall Reference Strip */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-emerald-400 font-mono text-xs font-bold block">parse_dates=True</span>
          <span className="text-[11px] text-slate-400">Convert Strings to Dates</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-cyan-400 font-mono text-xs font-bold block">.join()</span>
          <span className="text-[11px] text-slate-400">Align Tables by Index</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-purple-400 font-mono text-xs font-bold block">.dropna(axis=0)</span>
          <span className="text-[11px] text-slate-400">Drop Non-Trading Days</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-amber-400 font-mono text-xs font-bold block">.rolling(&apos;150D&apos;)</span>
          <span className="text-[11px] text-slate-400">150 Calendar-Day Window</span>
        </div>
      </div>

      {/* 2. Interactive Feature Tabs */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-inner">
        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-900/50 overflow-x-auto">
          <button 
            onClick={() => setActiveTab('load')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'load' 
                ? 'border-b-2 border-emerald-500 text-emerald-400 bg-slate-900' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <TrendingUp size={14} /> 1. Load &amp; Parse Dates
          </button>
          <button 
            onClick={() => setActiveTab('join')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'join' 
                ? 'border-b-2 border-cyan-500 text-cyan-400 bg-slate-900' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <GitMerge size={14} /> 2. Rename &amp; Join
          </button>
          <button 
            onClick={() => setActiveTab('stats')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'stats' 
                ? 'border-b-2 border-purple-500 text-purple-400 bg-slate-900' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <BarChart3 size={14} /> 3. Clean NaN &amp; Stats
          </button>
          <button 
            onClick={() => setActiveTab('rolling')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'rolling' 
                ? 'border-b-2 border-amber-500 text-amber-400 bg-slate-900' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <LineChart size={14} /> 4. 150D Rolling Mean
          </button>
        </div>

        {/* Tab Content Areas */}
        <div className="p-5 min-h-[380px]">
          
          {/* TAB 1: Load & Parse Dates */}
          {activeTab === 'load' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Load only the <code className="text-emerald-300">Date</code> and <code className="text-emerald-300">Adj Close</code> columns from <code className="text-emerald-300">GOOG.csv</code>, <code className="text-emerald-300">AAPL.csv</code>, and <code className="text-emerald-300">AMZN.csv</code> in a single <code className="text-emerald-300">pd.read_csv()</code> call using three keyword arguments:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="bg-slate-900/50 p-3 rounded border border-emerald-500/30">
                  <span className="text-emerald-400 font-mono text-xs font-bold block mb-1">index_col=[&apos;Date&apos;]</span>
                  <p className="text-xs text-slate-400">Promotes the <code className="text-slate-200">Date</code> column to the DataFrame&apos;s row index.</p>
                </div>
                <div className="bg-slate-900/50 p-3 rounded border border-slate-800">
                  <span className="text-emerald-400 font-mono text-xs font-bold block mb-1">parse_dates=True</span>
                  <p className="text-xs text-slate-400">Parses dates as real datetime objects (<code className="text-slate-200">YYYY-MM-DD</code>) instead of plain strings.</p>
                </div>
                <div className="bg-slate-900/50 p-3 rounded border border-slate-800">
                  <span className="text-emerald-400 font-mono text-xs font-bold block mb-1">usecols=[...]</span>
                  <p className="text-xs text-slate-400">Loads only <code className="text-slate-200">Date</code> and <code className="text-slate-200">Adj Close</code>, skipping unused columns.</p>
                </div>
              </div>

              <RunnablePythonCode
                code={`import pandas as pd

# Load Google, Apple, and Amazon stock data with Date as a parsed DatetimeIndex
google_stock = pd.read_csv('./GOOG.csv', index_col=['Date'], parse_dates=True, usecols=['Date', 'Adj Close'])
apple_stock  = pd.read_csv('./AAPL.csv', index_col=['Date'], parse_dates=True, usecols=['Date', 'Adj Close'])
amazon_stock = pd.read_csv('./AMZN.csv', index_col=['Date'], parse_dates=True, usecols=['Date', 'Adj Close'])

print(google_stock.head())`}
                output={`            Adj Close\nDate                 \n2004-08-19  49.845802\n2004-08-20  53.805050\n2004-08-23  54.346527\n2004-08-24  52.096165\n2004-08-25  52.657513`}
              />
            </div>
          )}

          {/* TAB 2: Rename & Join */}
          {activeTab === 'join' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Create an empty <code className="text-cyan-300">all_stocks</code> DataFrame indexed by every calendar day from <code className="text-cyan-300">2000-01-01</code> to <code className="text-cyan-300">2016-12-31</code>. Rename each stock&apos;s <code className="text-cyan-300">Adj Close</code> column to a unique name before calling <code className="text-cyan-300">.join()</code>.
              </p>

              <div className="flex items-start gap-3 p-3 bg-amber-950/20 border border-amber-500/30 rounded">
                <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>Unique Column Labels Required:</strong> Joining two DataFrames that share the same column name (<code className="text-amber-300">Adj Close</code>) raises a <code className="text-amber-300">ValueError</code> or duplicates columns if you re-run cells out of order. Always rename first and initialize <code className="text-cyan-300">all_stocks</code> cleanly.
                </p>
              </div>

              <RunnablePythonCode
                code={`import pandas as pd

# 1. Create empty DataFrame with calendar dates as index
dates = pd.date_range('2000-01-01', '2016-12-31')
all_stocks = pd.DataFrame(index=dates)

# 2. Rename 'Adj Close' in each DataFrame to the company name
google_stock = google_stock.rename(columns={'Adj Close': 'Google'})
apple_stock  = apple_stock.rename(columns={'Adj Close': 'Apple'})
amazon_stock = amazon_stock.rename(columns={'Adj Close': 'Amazon'})

# 3. Join all three stocks onto the calendar date index
all_stocks = all_stocks.join(google_stock)
all_stocks = all_stocks.join(apple_stock)
all_stocks = all_stocks.join(amazon_stock)

print(all_stocks.head())`}
                output={`            Google     Apple   Amazon\n2000-01-01     NaN       NaN      NaN\n2000-01-02     NaN       NaN      NaN\n2000-01-03     NaN  3.596616  89.3750\n2000-01-04     NaN  3.293384  81.9375\n2000-01-05     NaN  3.341579  69.7500`}
              />
            </div>
          )}

          {/* TAB 3: Clean NaN & Stats */}
          {activeTab === 'stats' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Weekends, holidays, and dates before Google&apos;s 2004 IPO appear as <code className="text-purple-300">NaN</code>. Count missing values with <code className="text-purple-300">.isnull().sum()</code>, drop incomplete rows in-place with <code className="text-purple-300">.dropna(axis=0, inplace=True)</code>, and compute mean, median, standard deviation, and correlation.
              </p>

              <RunnablePythonCode
                code={`# 1. Count NaN values per column and drop incomplete rows in-place
print("NaN count before cleaning:\\n", all_stocks.isnull().sum())
all_stocks.dropna(axis=0, inplace=True)

# 2. Basic stock statistics
print("\\nAverage stock price:\\n", all_stocks.mean())
print("\\nMedian stock price:\\n", all_stocks.median())
print("\\nStandard deviation:\\n", all_stocks.std())
print("\\nCorrelation:\\n", all_stocks.corr())`}
                output={`NaN count before cleaning:\n Google    3095\nApple     1933\nAmazon    1933\ndtype: int64\n\nAverage stock price:\n Google    347.420229\nApple      47.736018\nAmazon    216.598177\ndtype: float64\n\nMedian stock price:\n Google    286.397247\nApple      39.461483\nAmazon    161.820007\ndtype: float64\n\nStandard deviation:\n Google    187.671596\nApple      37.421555\nAmazon    199.129792\ndtype: float64\n\nCorrelation:\n           Google     Apple    Amazon\nGoogle  1.000000  0.900242  0.952444\nApple   0.900242  1.000000  0.886321\nAmazon  0.952444  0.886321  1.000000`}
              />
            </div>
          )}

          {/* TAB 4: 150D Rolling Mean */}
          {activeTab === 'rolling' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Compute Google&apos;s moving average using <code className="text-amber-300">.rolling(&apos;150D&apos;).mean()</code> and overlay it on the daily stock price with <code className="text-amber-300">matplotlib.pyplot</code>.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-amber-500/30 rounded">
                <Info className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>Why <code className="text-amber-300">&apos;150D&apos;</code> instead of <code className="text-slate-200">150</code>?</strong> Because weekends and holidays were dropped, an integer window (<code className="text-slate-200">.rolling(150)</code>) averages the last 150 <em>trading rows</em> (~7 months). Passing <code className="text-amber-300">&apos;150D&apos;</code> uses the DatetimeIndex to compute a true <strong>150-calendar-day</strong> moving average.
                </p>
              </div>

              <RunnablePythonCode
                code={`import matplotlib.pyplot as plt

# Compute the 150-calendar-day rolling mean for Google stock
rollingMean = all_stocks['Google'].rolling('150D').mean()

# Plot Google stock price alongside its 150-day rolling mean
plt.plot(all_stocks['Google'])
plt.plot(rollingMean)
plt.legend(['Google Stock Price', 'Rolling Mean'])
plt.show()`}
                output={`[Matplotlib Line Plot: Google Stock Price (blue) vs. 150-Day Rolling Mean (orange), 2004–2016]`}
              />
            </div>
          )}

        </div>
      </div>
    </div>
  );
}