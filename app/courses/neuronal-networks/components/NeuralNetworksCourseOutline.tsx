'use client';

import React, { useState } from 'react';
import { Brain, Cpu, TrendingDown, Sliders, Flame, Info } from 'lucide-react';

export default function NeuralNetworksCourseOutline() {
  const [activeTab, setActiveTab] = useState<'intro' | 'gradient' | 'training' | 'pytorch'>('intro');

  return (
    <div className="space-y-8 text-slate-300 text-sm leading-relaxed">

      {/* 1. Header */}
      <div className="space-y-2 pb-2 border-b border-slate-800/60">
        <div className="flex items-center gap-2 text-white">
          <Brain className="text-emerald-400" size={18} />
          <h3 className="font-bold text-base">
            Course 4: Neural Networks — Course Outline
          </h3>
        </div>
        <p className="text-xs text-slate-400">
          Roadmap for <strong>Course 4 of 5 (AI Programming with Python)</strong>: building a strong foundation in <strong>deep learning</strong>, <strong>neural networks</strong>, <strong>gradient descent</strong>, and <strong>PyTorch</strong> across four core topic areas.
        </p>
      </div>

      {/* 2. Quick Recall Reference Strip (Course 4 Roadmap) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-emerald-400 font-mono text-xs font-bold block">1. Intro to Neural Networks</span>
          <span className="text-[11px] text-slate-400">Perceptrons, MLPs &amp; Backprop</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-cyan-400 font-mono text-xs font-bold block">2. Gradient Descent</span>
          <span className="text-[11px] text-slate-400">MSE Math &amp; NumPy Matrix Ops</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-purple-400 font-mono text-xs font-bold block">3. Training Neural Networks</span>
          <span className="text-[11px] text-slate-400">Optimization &amp; Regularization</span>
        </div>
        <div className="bg-slate-900/70 px-3 py-2 rounded-lg border border-slate-800">
          <span className="text-amber-400 font-mono text-xs font-bold block">4. Deep Learning w/ PyTorch</span>
          <span className="text-[11px] text-slate-400">Tensors, Autograd &amp; Transfer Learning</span>
        </div>
      </div>

      {/* 3. Interactive Feature Tabs */}
      <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-inner">
        {/* Tab Navigation */}
        <div className="flex border-b border-slate-800 bg-slate-900/50 overflow-x-auto">
          <button
            onClick={() => setActiveTab('intro')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'intro'
                ? 'border-b-2 border-emerald-500 text-emerald-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Cpu size={14} /> 1. Intro to Neural Networks
          </button>
          <button
            onClick={() => setActiveTab('gradient')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'gradient'
                ? 'border-b-2 border-cyan-500 text-cyan-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <TrendingDown size={14} /> 2. Implementing Gradient Descent
          </button>
          <button
            onClick={() => setActiveTab('training')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'training'
                ? 'border-b-2 border-purple-500 text-purple-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Sliders size={14} /> 3. Training Neural Networks
          </button>
          <button
            onClick={() => setActiveTab('pytorch')}
            className={`flex items-center gap-2 px-4 py-3 text-xs font-mono font-semibold transition-colors whitespace-nowrap ${
              activeTab === 'pytorch'
                ? 'border-b-2 border-amber-500 text-amber-400 bg-slate-900'
                : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            <Flame size={14} /> 4. Deep Learning with PyTorch
          </button>
        </div>

        {/* Tab Content Areas */}
        <div className="p-5 min-h-[300px]">

          {/* TAB 1: INTRODUCTION TO NEURAL NETWORKS */}
          {activeTab === 'intro' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Foundational building blocks of neural network architectures: <strong>Inputs &rarr; Hidden Layers &rarr; Output</strong>.
              </p>

              <ul className="space-y-2 text-xs text-slate-300 list-disc pl-5">
                <li>Identify the key components of a <strong>perceptron</strong> and describe how perceptrons form the building blocks of neural networks.</li>
                <li>Implement a simple <strong>perceptron algorithm</strong> in code to determine a linear boundary between two classes.</li>
                <li>Perform the key calculations required to apply <strong>Mean-Squared Error (MSE)</strong> to gradient descent.</li>
                <li>Implement <strong>MSE-based gradient descent</strong> in Python.</li>
                <li>Perform the <strong>matrix multiplications</strong> needed for multilayer perceptrons (MLPs).</li>
                <li>Implement <strong>backpropagation</strong> using matrix multiplication in NumPy.</li>
              </ul>
            </div>
          )}

          {/* TAB 2: IMPLEMENTING GRADIENT DESCENT */}
          {activeTab === 'gradient' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Hands-on mathematical and NumPy implementation of optimization and error propagation from scratch.
              </p>

              <ul className="space-y-2 text-xs text-slate-300 list-disc pl-5">
                <li>Perform the key calculations required to apply <strong>Mean-Squared Error (MSE)</strong> to gradient descent.</li>
                <li>Implement <strong>MSE-based gradient descent</strong> in Python.</li>
                <li>Perform the <strong>matrix multiplications</strong> needed for multilayer perceptrons.</li>
                <li>Implement <strong>backpropagation</strong> using matrix multiplication in NumPy.</li>
              </ul>

              <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800 rounded">
                <Info className="text-cyan-400 shrink-0 mt-0.5" size={16} />
                <p className="text-xs text-slate-400 leading-relaxed">
                  <strong>Why Build in NumPy First?</strong> Writing forward passes, MSE gradients, and backpropagation directly with NumPy matrix operations makes PyTorch&apos;s <code className="text-cyan-300">autograd</code> transparent later in the course.
                </p>
              </div>
            </div>
          )}

          {/* TAB 3: TRAINING NEURAL NETWORKS */}
          {activeTab === 'training' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Moving beyond basic gradient descent to stabilize and accelerate real-world model training.
              </p>

              <ul className="space-y-2 text-xs text-slate-300 list-disc pl-5">
                <li>Implement <strong>advanced techniques to optimize training</strong> of a neural network (such as regularization, dropout, activation choices, and adaptive optimizers).</li>
              </ul>
            </div>
          )}

          {/* TAB 4: DEEP LEARNING WITH PYTORCH */}
          {activeTab === 'pytorch' && (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-300">
              <p className="text-xs text-slate-400">
                Transitioning from raw NumPy implementations to production-ready deep learning workflows with <strong>PyTorch</strong>.
              </p>

              <ul className="space-y-2 text-xs text-slate-300 list-disc pl-5">
                <li>Use <strong>PyTorch</strong> to create and manipulate <strong>tensors</strong>.</li>
                <li>Implement <strong>autograd</strong> to automatically calculate gradients.</li>
                <li>Build a neural network using PyTorch, then <strong>test and validate</strong> its performance.</li>
                <li>Use <strong>pre-trained networks</strong> to improve model performance via <strong>transfer learning</strong>.</li>
              </ul>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}