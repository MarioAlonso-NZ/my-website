'use client';

import React, { useState } from 'react';
import { Palette, Layers, Sliders, LayoutGrid, Info, AlertTriangle } from 'lucide-react';
import RunnablePythonCode from '@/app/components/RunnablePythonCode';

export default function MultivariateVisualization() {
  const [activeTab, setActiveTab] = useState<'color_3rd' | 'palettes' | 'setting_alpha' | 'faceting_2d'>('color_3rd');

  return (
    <div className="space-y-8 text-slate-300 text-sm leading-relaxed">

      {/* 1. Header */}
      <div className="space-y-2 pb-2 border-b border-slate-800/60">
        <div className="flex items-center gap-2 text-white">
          <Palette className="text-emerald-400" size={18} />
          <h3 className="font-bold text-base">
            Postscript: Multivariate Visualization
          </h3>
        </div>
        <p className="text-xs text-slate-400">
          Extending bivariate plots to <strong>three or more variables</strong> by encoding a third dimension with <strong>color</strong> (<code className="text-emerald-300">c</code> / <code className="text-emerald-300">hue</code>), choosing the right <strong>color palette</strong> (qualitative, sequential, diverging), and faceting across both rows and columns with <code className="text-emerald-300">margin_titles=True</code>.
        </p>
      </div>

      {/* 2. Quick Recall Reference Strip (Shorthand -> Full Name) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-emerald-400 font-mono text-xs font-bold block">c=&apos;num_var3&apos;</span>
          <span className="text-[11px] text-slate-400">Numeric 3rd Variable Color Encoding</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-cyan-400 font-mono text-xs font-bold block">sb.palplot()</span>
          <span className="text-[11px] text-slate-400">Preview Color Palette Swatches</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-purple-400 font-mono text-xs font-bold block">palette / cmap</span>
          <span className="text-[11px] text-slate-400">Seaborn vs. Matplotlib Color Mapping</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-amber-400 font-mono text-xs font-bold block">margin_titles=True</span>
          <span className="text-[11px] text-slate-400">Place Row/Col Labels on Grid Margins</span>
        </div>
      </div>

      {/* 3. Interactive Feature Tabs */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-inner">
        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-900/50 overflow-x-auto">
          <button
            onClick={() => setActiveTab('color_3rd')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'color_3rd'
                ? 'border-b-2 border-emerald-500 text-emerald-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Layers size={14} /> 1. Color for 3rd Variable
          </button>
          <button
            onClick={() => setActiveTab('palettes')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'palettes'
                ? 'border-b-2 border-cyan-500 text-cyan-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Palette size={14} /> 2. Palette Types
          </button>
          <button
            onClick={() => setActiveTab('setting_alpha')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'setting_alpha'
                ? 'border-b-2 border-purple-500 text-purple-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Sliders size={14} /> 3. Setting Palettes &amp; Alpha Trap
          </button>
          <button
            onClick={() => setActiveTab('faceting_2d')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'faceting_2d'
                ? 'border-b-2 border-amber-500 text-amber-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <LayoutGrid size={14} /> 4. 2D Faceting (row &amp; col)
          </button>
        </div>

        {/* Tab Content Areas */}
        <div className="p-5 min-h-[380px]">

          {/* TAB 1: COLOR FOR THIRD VARIABLES */}
          {activeTab === 'color_3rd' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Color is the most common way to add a third variable: <code className="text-emerald-300">violinplot</code>, <code className="text-emerald-300">boxplot</code>, and <code className="text-emerald-300">barplot</code> all accept <code className="text-emerald-300">hue</code>, while <code className="text-emerald-300">hist2d</code> accepts <code className="text-emerald-300">weights</code>. For scatterplots, choose between <code className="text-emerald-300">c</code> (numeric) and <code className="text-emerald-300">FacetGrid(hue=...)</code> (categorical).
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-emerald-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Numeric vs. Qualitative 3rd Variable:</strong> Use <code className="text-emerald-300">plt.scatter(..., c=&apos;num_var3&apos;)</code> + <code className="text-emerald-300">plt.colorbar()</code> for continuous values, and <code className="text-emerald-300">sb.FacetGrid(hue=&apos;cat_var1&apos;)</code> + <code className="text-emerald-300">g.add_legend()</code> for discrete categories.
                </p>
              </div>

              <RunnablePythonCode
                code={`import matplotlib.pyplot as plt
import seaborn as sb

# 1. Numeric third variable encoded via 'c' + colorbar
plt.scatter(data=df, x='num_var1', y='num_var2', c='num_var3')
plt.colorbar()
plt.show()

# 2. Qualitative third variable encoded via FacetGrid 'hue' + legend
g = sb.FacetGrid(data=df, hue='cat_var1', height=5)
g.map(plt.scatter, 'num_var1', 'num_var2')
g.add_legend()
plt.show()`}
                output={`[Scatterplot 1: 'num_var1' vs 'num_var2', points shaded continuously by 'num_var3' with colorbar]
[Scatterplot 2: 'num_var1' vs 'num_var2', points grouped into distinct colors by 'cat_var1' with legend]`}
              />
            </div>
          )}

          {/* TAB 2: TYPES OF COLOR PALETTES */}
          {activeTab === 'palettes' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Match your color palette to the data type of your third variable so you don&apos;t accidentally imply false ordering or emphasis:
              </p>

              <ul className="space-y-2 text-xs text-slate-300 list-disc pl-5">
                <li>
                  <strong>Qualitative Palettes (Nominal Data):</strong> Distinct hues with similar brightness/saturation so no category looks &ldquo;more important.&rdquo; Built-ins: <code className="text-cyan-300">&apos;deep&apos;</code>, <code className="text-cyan-300">&apos;pastel&apos;</code>, <code className="text-cyan-300">&apos;dark&apos;</code>, <code className="text-cyan-300">&apos;muted&apos;</code>, <code className="text-cyan-300">&apos;bright&apos;</code>, <code className="text-cyan-300">&apos;colorblind&apos;</code>.
                </li>
                <li>
                  <strong>Sequential Palettes (Ordinal / Numeric Data):</strong> Systematic light-to-dark (or dark-to-light like <code className="text-cyan-300">&apos;viridis&apos;</code>) progression. Built-ins: <code className="text-cyan-300">&apos;viridis&apos;</code>, <code className="text-cyan-300">&apos;rocket&apos;</code>, <code className="text-cyan-300">&apos;mako&apos;</code>.
                </li>
                <li>
                  <strong>Diverging Palettes (Meaningful Zero / Center):</strong> Two sequential hues joined by a neutral center (white/gray) to contrast values above vs. below zero. Built-ins: <code className="text-cyan-300">&apos;vlag&apos;</code>, <code className="text-cyan-300">&apos;icefire&apos;</code>.
                </li>
              </ul>

              <RunnablePythonCode
                code={`# Inspect all three palette families with sb.palplot()
sb.palplot(sb.color_palette(n_colors=9))         # Qualitative (default)
sb.palplot(sb.color_palette('viridis', 9))       # Sequential
sb.palplot(sb.color_palette('vlag', 9))          # Diverging (blue - white - red)
plt.show()`}
                output={`[3 Horizontal 9-Swatch Palette Previews]
- Row 1 (Qualitative): 9 distinct categorical hues.
- Row 2 (Sequential 'viridis'): Dark purple -> blue -> teal -> green -> yellow.
- Row 3 (Diverging 'vlag'): Blue -> light blue -> white center -> light red -> red.`}
              />
            </div>
          )}

          {/* TAB 3: SETTING PALETTES & ALPHA TRAP */}
          {activeTab === 'setting_alpha' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Append <code className="text-purple-300">&apos;_r&apos;</code> to reverse any palette. Use <code className="text-purple-300">palette=</code> in <code className="text-purple-300">FacetGrid</code>, <code className="text-purple-300">cmap=</code> in <code className="text-purple-300">plt.scatter</code>, and <code className="text-purple-300">vmin</code>/<code className="text-purple-300">vmax</code> (or <code className="text-purple-300">center=0</code> in <code className="text-purple-300">sb.heatmap</code>) to align diverging scales on their neutral midpoint.
              </p>

              <div className="flex items-start gap-3 p-3 bg-amber-950/20 border border-amber-500/30 rounded">
                <AlertTriangle className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>Watch Out (Transparency + Color Blending Trap):</strong> Overlapping semi-transparent (<code className="text-amber-300">alpha</code>) colored points creates phantom colors—mixing two qualitative categories into a nonexistent third color, or darkening two low-value quantitative points into a false high-value shade. Minimize transparency or sample your points instead.
                </p>
              </div>

              <RunnablePythonCode
                code={`plt.figure(figsize=[5, 5])

# Left: Overlapping qualitative points create a misleading 3rd blended color
plt.scatter(0, 0.5, s=1e4, c=[sb.color_palette()[0]], alpha=0.5)
plt.scatter(0, -0.5, s=1e4, c=[sb.color_palette()[1]], alpha=0.5)

# Right: Overlapping quantitative points create a false darker value
plt.scatter(1, 0.5, s=1e4, c=[sb.color_palette('Blues')[2]], alpha=0.5)
plt.scatter(1, -0.5, s=1e4, c=[sb.color_palette('Blues')[4]], alpha=0.5)

plt.xlim(-0.5, 1.5)
plt.ylim(-3.5, 3.5)
plt.xticks([])
plt.yticks([])
plt.show()`}
                output={`[Visual Demonstration of Color Overlap with alpha=0.5]
- Left: Blue + Orange overlap into a muddy brown not present in the qualitative legend.
- Right: Two medium-blue circles overlap into a dark-blue region that misrepresents the numeric scale.`}
              />
            </div>
          )}

          {/* TAB 4: FACETING ACROSS TWO VARIABLES */}
          {activeTab === 'faceting_2d' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                <code className="text-amber-300">sb.FacetGrid()</code> can map <em>bivariate</em> plots (like <code className="text-amber-300">plt.scatter</code>) across both <code className="text-amber-300">row</code> and <code className="text-amber-300">col</code> categorical variables—visualizing <strong>four variables simultaneously</strong> without color-overlap clutter.
              </p>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-amber-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Why <code className="text-amber-300">margin_titles=True</code>?</strong> Instead of printing long combined titles (e.g., <code className="text-amber-300">cat_var1 = A | cat_var2 = Low</code>) above every single subplot, it places column labels cleanly across the top and row labels along the right margin.
                </p>
              </div>

              <RunnablePythonCode
                code={`# 2D FacetGrid: 2 categorical variables (row, col) + 2 numeric variables (scatter)
g = sb.FacetGrid(
    data=df,
    col='cat_var2',
    row='cat_var1',
    height=2.5,
    margin_titles=True
)
g.map(plt.scatter, 'num_var1', 'num_var2')
plt.show()`}
                output={`[2x3 FacetGrid of Scatterplots ('num_var1' vs 'num_var2')]
- Top margin labels: cat_var2 = Low | cat_var2 = Medium | cat_var2 = High
- Right margin labels: cat_var1 = A (top row) | cat_var1 = B (bottom row)`}
              />
            </div>
          )}

        </div>
      </div>
    </div>
  );
}