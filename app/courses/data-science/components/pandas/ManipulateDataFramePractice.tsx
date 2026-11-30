'use client';

import React, { useState } from 'react';
import { BookOpen, Calculator, Trophy, ShieldCheck, Info, AlertTriangle } from 'lucide-react';
import RunnablePythonCode from '@/app/components/RunnablePythonCode';

export default function ManipulateDataFramePractice() {
  const [activeTab, setActiveTab] = useState<'create' | 'fillna' | 'levelup' | 'grader'>('create');

  return (
    <div className="space-y-8 text-slate-300 text-sm leading-relaxed">
      
      {/* 1. Encabezado */}
      <div className="space-y-2 pb-2 border-b border-slate-800/60">
        <div className="flex items-center gap-2 text-white">
          <BookOpen className="text-emerald-400" size={18} />
          <h3 className="font-bold text-base">
            Practice Exercise: Manipulate a DataFrame (Book Ratings)
          </h3>
        </div>
        <p className="text-xs text-slate-400">
          Build a book ratings DataFrame from Pandas Series, impute missing <code className="text-emerald-300">NaN</code> ratings in-place using column means, filter top-rated books with <code className="text-emerald-300">.any()</code>, and verify your work with the automated grader.
        </p>
      </div>

      {/* 2. Interactive Feature Tabs */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-inner">
        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-900/50 overflow-x-auto">
          <button 
            onClick={() => setActiveTab('create')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'create' 
                ? 'border-b-2 border-emerald-500 text-emerald-400 bg-slate-900' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <BookOpen size={14} /> 1. Dict &amp; DataFrame
          </button>
          <button 
            onClick={() => setActiveTab('fillna')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'fillna' 
                ? 'border-b-2 border-cyan-500 text-cyan-400 bg-slate-900' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Calculator size={14} /> 2. Fill NaN with Mean
          </button>
          <button 
            onClick={() => setActiveTab('levelup')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'levelup' 
                ? 'border-b-2 border-purple-500 text-purple-400 bg-slate-900' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Trophy size={14} /> 3. Level Up (.any)
          </button>
          <button 
            onClick={() => setActiveTab('grader')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'grader' 
                ? 'border-b-2 border-amber-500 text-amber-400 bg-slate-900' 
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <ShieldCheck size={14} /> 4. Automated Grader
          </button>
        </div>

        {/* Tab Content Areas */}
        <div className="p-5 min-h-[380px]">
          
          {/* TAB 1: Dict & DataFrame */}
          {activeTab === 'create' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>Tasks 1 &amp; 2:</strong> Assemble the six given Pandas Series into a dictionary named <code className="text-emerald-300">dat</code> with column labels <code className="text-emerald-300">&apos;Book Title&apos;</code>, <code className="text-emerald-300">&apos;Author&apos;</code>, and <code className="text-emerald-300">&apos;User 1&apos;</code>–<code className="text-emerald-300">&apos;User 4&apos;</code>, then convert it into <code className="text-emerald-300">book_ratings</code>.
              </p>

              <div className="flex items-start gap-3 p-3 bg-amber-950/20 border border-amber-500/30 rounded">
                <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>Pandas OptionError Fix:</strong> In recent Pandas releases, <code className="text-amber-300">pd.set_option(&apos;precision&apos;, 1)</code> raises <code className="text-amber-300">OptionError: Pattern matched multiple keys</code>. Always use <code className="text-emerald-300">pd.set_option(&apos;display.precision&apos;, 1)</code> instead.
                </p>
              </div>

              <RunnablePythonCode
                code={`import pandas as pd
import numpy as np

pd.set_option('display.precision', 1)

books = pd.Series(data=['Great Expectations', 'Of Mice and Men', 'Romeo and Juliet', 'The Time Machine', 'Alice in Wonderland'])
authors = pd.Series(data=['Charles Dickens', 'John Steinbeck', 'William Shakespeare', ' H. G. Wells', 'Lewis Carroll'])

user_1 = pd.Series(data=[3.2, np.nan, 2.5])
user_2 = pd.Series(data=[5., 1.3, 4.0, 3.8])
user_3 = pd.Series(data=[2.0, 2.3, np.nan, 4])
user_4 = pd.Series(data=[4, 3.5, 4, 5, 4.2])

# Step 1: Create dictionary of Series
dat = {
    'Book Title': books,
    'Author': authors,
    'User 1': user_1,
    'User 2': user_2,
    'User 3': user_3,
    'User 4': user_4,
}

# Step 2: Turn dictionary into a DataFrame
book_ratings = pd.DataFrame(dat)
print(book_ratings)`}
                output={`            Book Title               Author  User 1  User 2  User 3  User 4\n0   Great Expectations      Charles Dickens     3.2     5.0     2.0     4.0\n1      Of Mice and Men       John Steinbeck     NaN     1.3     2.3     3.5\n2     Romeo and Juliet  William Shakespeare     2.5     4.0     NaN     4.0\n3     The Time Machine          H. G. Wells     NaN     3.8     4.0     5.0\n4  Alice in Wonderland        Lewis Carroll     NaN     NaN     NaN     4.2`}
              />
            </div>
          )}

          {/* TAB 2: Fill NaN with Mean */}
          {activeTab === 'fillna' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>Task 3:</strong> Replace all <code className="text-cyan-300">NaN</code> values <strong>in-place</strong> with the average rating of each respective column using <code className="text-cyan-300">.fillna()</code> and <code className="text-cyan-300">.mean()</code>.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="bg-slate-900/50 p-3 rounded border border-cyan-500/30">
                  <span className="text-cyan-400 font-mono text-xs font-bold block mb-1">axis=0</span>
                  <p className="text-xs text-slate-400">Computes the average <strong>down each column</strong> (per user).</p>
                </div>
                <div className="bg-slate-900/50 p-3 rounded border border-cyan-500/30">
                  <span className="text-cyan-400 font-mono text-xs font-bold block mb-1">numeric_only=True</span>
                  <p className="text-xs text-slate-400">Skips string columns (<code className="text-slate-200">Book Title</code>, <code className="text-slate-200">Author</code>) to prevent a <code className="text-slate-200">TypeError</code>.</p>
                </div>
                <div className="bg-slate-900/50 p-3 rounded border border-slate-800">
                  <span className="text-cyan-400 font-mono text-xs font-bold block mb-1">inplace=True</span>
                  <p className="text-xs text-slate-400">Modifies <code className="text-slate-200">book_ratings</code> directly without creating a new copy.</p>
                </div>
              </div>

              <RunnablePythonCode
                code={`import pandas as pd
import numpy as np

pd.set_option('display.precision', 1)

books = pd.Series(data=['Great Expectations', 'Of Mice and Men', 'Romeo and Juliet', 'The Time Machine', 'Alice in Wonderland'])
authors = pd.Series(data=['Charles Dickens', 'John Steinbeck', 'William Shakespeare', ' H. G. Wells', 'Lewis Carroll'])
user_1 = pd.Series(data=[3.2, np.nan, 2.5])
user_2 = pd.Series(data=[5., 1.3, 4.0, 3.8])
user_3 = pd.Series(data=[2.0, 2.3, np.nan, 4])
user_4 = pd.Series(data=[4, 3.5, 4, 5, 4.2])

book_ratings = pd.DataFrame({
    'Book Title': books, 'Author': authors,
    'User 1': user_1, 'User 2': user_2, 'User 3': user_3, 'User 4': user_4
})

# Replace all NaN values in-place with each column's mean rating
book_ratings.fillna(book_ratings.mean(axis=0, numeric_only=True), inplace=True)

print(book_ratings)`}
                output={`            Book Title               Author  User 1  User 2  User 3  User 4\n0   Great Expectations      Charles Dickens     3.2     5.0     2.0     4.0\n1      Of Mice and Men       John Steinbeck     2.9     1.3     2.3     3.5\n2     Romeo and Juliet  William Shakespeare     2.5     4.0     2.8     4.0\n3     The Time Machine          H. G. Wells     2.9     3.8     4.0     5.0\n4  Alice in Wonderland        Lewis Carroll     2.9     3.5     2.8     4.2`}
              />
            </div>
          )}

          {/* TAB 3: Level Up (.any) */}
          {activeTab === 'levelup' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <strong>Level Up Challenge:</strong> Pick all the books that received a rating of <code className="text-purple-300">5</code> from any user in a single line of code using <code className="text-purple-300">DataFrame.any(axis=1)</code>.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-purple-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>How it works:</strong> <code className="text-purple-300">(book_ratings == 5)</code> builds a Boolean DataFrame, and <code className="text-purple-300">.any(axis=1)</code> collapses each <strong>row</strong> to <code className="text-slate-200">True</code> if at least one column in that row equals <code className="text-slate-200">5</code>.
                </p>
              </div>

              <RunnablePythonCode
                code={`import pandas as pd
import numpy as np

books = pd.Series(data=['Great Expectations', 'Of Mice and Men', 'Romeo and Juliet', 'The Time Machine', 'Alice in Wonderland'])
authors = pd.Series(data=['Charles Dickens', 'John Steinbeck', 'William Shakespeare', ' H. G. Wells', 'Lewis Carroll'])
user_1 = pd.Series(data=[3.2, np.nan, 2.5])
user_2 = pd.Series(data=[5., 1.3, 4.0, 3.8])
user_3 = pd.Series(data=[2.0, 2.3, np.nan, 4])
user_4 = pd.Series(data=[4, 3.5, 4, 5, 4.2])

book_ratings = pd.DataFrame({
    'Book Title': books, 'Author': authors,
    'User 1': user_1, 'User 2': user_2, 'User 3': user_3, 'User 4': user_4
})
book_ratings.fillna(book_ratings.mean(axis=0, numeric_only=True), inplace=True)

# One-liner to extract all books that had a rating of 5
best_rated = book_ratings[(book_ratings == 5).any(axis=1)]['Book Title'].values

print("Books with a rating of 5:", best_rated)`}
                output={`Books with a rating of 5: ['Great Expectations' 'The Time Machine']`}
              />
            </div>
          )}

          {/* TAB 4: Automated Grader (book_r_grader.py) */}
          {activeTab === 'grader' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <code className="text-amber-300">book_r_grader.py</code> validates each cell independently by comparing your dictionary and DataFrame against a hidden reference using <code className="text-amber-300">isinstance()</code> and <code className="text-amber-300">.equals()</code>.
              </p>

              <RunnablePythonCode
                code={`import pandas as pd
import numpy as np

_BOOKS = pd.Series(data=['Great Expectations', 'Of Mice and Men', 'Romeo and Juliet', 'The Time Machine', 'Alice in Wonderland'])
_AUTHORS = pd.Series(data=['Charles Dickens', 'John Steinbeck', 'William Shakespeare', ' H. G. Wells', 'Lewis Carroll'])
_USER_1 = pd.Series(data=[3.2, np.nan, 2.5])
_USER_2 = pd.Series(data=[5., 1.3, 4.0, 3.8])
_USER_3 = pd.Series(data=[2.0, 2.3, np.nan, 4])
_USER_4 = pd.Series(data=[4, 3.5, 4, 5, 4.2])

def _reference_dict():
    return {
        'Book Title': _BOOKS, 'Author': _AUTHORS,
        'User 1': _USER_1, 'User 2': _USER_2, 'User 3': _USER_3, 'User 4': _USER_4
    }

def grade_dat(dat):
    ref = _reference_dict()
    try:
        ok = isinstance(dat, dict) and pd.DataFrame(ref).equals(pd.DataFrame(dat))
    except Exception:
        ok = False
    print("dat is correct" if ok else "dat is not correct")

def grade_book_ratings(book_ratings):
    ref = pd.DataFrame(_reference_dict())
    try:
        ok = isinstance(book_ratings, pd.DataFrame) and ref.equals(book_ratings)
    except Exception:
        ok = False
    print("book_ratings is correct" if ok else "book_ratings is not correct")

def grade_book_ratings_filled(book_ratings):
    ref = pd.DataFrame(_reference_dict())
    ref.fillna(ref.mean(axis=0, numeric_only=True), inplace=True)
    try:
        ok = isinstance(book_ratings, pd.DataFrame) and ref.equals(book_ratings)
    except Exception:
        ok = False
    print("book_ratings was correctly updated" if ok else "book_ratings has not been correctly updated.")

# Run all 3 checks
dat = _reference_dict()
book_ratings = pd.DataFrame(dat)
grade_dat(dat)
grade_book_ratings(book_ratings)

book_ratings.fillna(book_ratings.mean(axis=0, numeric_only=True), inplace=True)
grade_book_ratings_filled(book_ratings)`}
                output={`dat is correct\nbook_ratings is correct\nbook_ratings was correctly updated`}
              />
            </div>
          )}

        </div>
      </div>
    </div>
  );
}