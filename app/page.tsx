import React from 'react';
import Link from 'next/link';
import { LineChart } from 'lucide-react';

export default function ArcadeHomeCards() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 px-6 py-16 max-w-5xl mx-auto font-sans flex flex-col justify-center">
      {/* Header */}
      <div className="text-center mb-12">
        <span className="px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs uppercase tracking-widest font-semibold border border-cyan-500/20">
          Jop's Knowledge Arcade
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mt-4">
          Explore my technical tracks
        </h1>
        <p className="text-slate-400 text-sm mt-2 max-w-lg mx-auto">
          This space is focused on keeping a record of everything I learn, as well as the projects I develop using that knowledge.
        </p>
      </div>

      {/* Two-card container (React and Python) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto w-full">

        {/* CARD 2: PYTHON */}
        <Link href="/courses/AWS-AI-Programmer" className="group">
          <div className="bg-slate-900 border border-slate-800 hover:border-purple-500 rounded-3xl p-8 shadow-2xl transition-all duration-300 transform group-hover:-translate-y-2 group-hover:shadow-purple-500/10 flex flex-col items-center text-center h-full">
            <div className="w-16 h-16 rounded-2xl bg-purple-500/10 text-purple-400 flex items-center justify-center text-3xl font-bold mb-6 border border-purple-500/20 group-hover:scale-110 transition">
              🐍
            </div>
            <h2 className="text-2xl font-bold text-white mb-2 group-hover:text-purple-400 transition">
              Python
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Programming fundamentals, data structures, scripting, and AI/ML foundations — notes and exercises from Udacity.
            </p>
            <span className="mt-auto text-xs font-mono text-purple-400 font-semibold flex items-center">
              Explore modules &rarr;
            </span>
          </div>
        </Link>

        {/* Card 3: Data Science (Numpy, Pandas, Matplotlib) */}
        <Link href="/courses/data-science" className="group">
          <div className="w-full h-full bg-slate-900/50 border border-slate-800 rounded-2xl p-6 sm:p-8 hover:bg-slate-800/50 transition-colors flex flex-col items-center text-center group">

            <div className="w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-4 sm:mb-6 border border-emerald-500/20 group-hover:scale-110 transition-transform">
              <LineChart className="text-emerald-400" size={32} />
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-white mb-2 sm:mb-3">Data Science</h2>

            <p className="text-slate-400 text-sm leading-relaxed mb-6 sm:mb-8 flex-grow">
              Data wrangling, statistical analysis, and visualization with NumPy, Pandas, Matplotlib, and Seaborn.
            </p>

            <span className="text-emerald-400 font-mono text-sm font-semibold group-hover:text-emerald-300 flex items-center gap-2">
              Explore modules <span className="text-lg">→</span>
            </span>
          </div>
        </Link>

        {/* 4th card */}
        <Link href="/courses/algorithm-quest" className="group">
          <div className="bg-slate-900 border border-slate-800 hover:border-blue-500 rounded-3xl p-8 shadow-2xl transition-all duration-300 transform group-hover:-translate-y-2 group-hover:shadow-purple-500/10 flex flex-col items-center text-center h-full">
            <div className="w-16 h-16 rounded-2xl bg-purple-500/10 text-blue-400 flex items-center justify-center text-3xl font-bold mb-6 border border-purple-500/20 group-hover:scale-110 transition">
              🔢
            </div>
            <h2 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-400 transition">
              Algorithm Quest
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Data structures, complexity analysis, and problem-solving patterns — drilled through weekly challenges and contest prep.
            </p>
            <span className="mt-auto text-xs font-mono text-blue-400 font-semibold flex items-center">
              Explore modules &rarr;
            </span>
          </div>
        </Link>

        {/* 5th card */}
        <Link href="/courses/neuronal-networks" className="group">
          <div className="bg-slate-900 border border-slate-800 hover:border-blue-500 rounded-3xl p-8 shadow-2xl transition-all duration-300 transform group-hover:-translate-y-2 group-hover:shadow-purple-500/10 flex flex-col items-center text-center h-full">
            <div className="w-16 h-16 rounded-2xl bg-purple-500/10 text-blue-400 flex items-center justify-center text-3xl font-bold mb-6 border border-purple-500/20 group-hover:scale-110 transition">
              🧠
            </div>
            <h2 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-400 transition">
              Neural Networks
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Forward and backpropagation, gradient descent, and training dynamics — building networks from scratch.
            </p>
            <span className="mt-auto text-xs font-mono text-blue-400 font-semibold flex items-center">
              Explore modules &rarr;
            </span>
          </div>
        </Link>

        {/* 6th card */}
        <Link href="/courses/programming-transformer-neural-networks" className="group">
          <div className="bg-slate-900 border border-slate-800 hover:border-blue-500 rounded-3xl p-8 shadow-2xl transition-all duration-300 transform group-hover:-translate-y-2 group-hover:shadow-purple-500/10 flex flex-col items-center text-center h-full">
            <div className="w-16 h-16 rounded-2xl bg-purple-500/10 text-blue-400 flex items-center justify-center text-3xl font-bold mb-6 border border-purple-500/20 group-hover:scale-110 transition">
              🧠
            </div>
            <h2 className="text-2xl font-bold text-white mb-2 group-hover:text-blue-400 transition">
              Intro to Transformers
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Attention mechanisms, tokenization, embeddings, and the architecture behind modern LLMs.
            </p>
            <span className="mt-auto text-xs font-mono text-blue-400 font-semibold flex items-center">
              Explore modules &rarr;
            </span>
          </div>
        </Link>

        {/* CARD 1: REACT */}
        <Link href="/courses/react" className="group">
          <div className="bg-slate-900 border border-slate-800 hover:border-cyan-500 rounded-3xl p-8 shadow-2xl transition-all duration-300 transform group-hover:-translate-y-2 group-hover:shadow-cyan-500/10 flex flex-col items-center text-center h-full">
            <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center text-3xl font-bold mb-6 border border-cyan-500/20 group-hover:scale-110 transition">
              ⚛️
            </div>
            <h2 className="text-2xl font-bold text-white mb-2 group-hover:text-cyan-400 transition">
              React
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              Component architecture, hooks, state management, and interactive rendering patterns — with notes and demos from real builds.
            </p>
            <span className="mt-auto text-xs font-mono text-cyan-400 font-semibold flex items-center">
              Explore modules &rarr;
            </span>
          </div>
        </Link>

        <Link href="/courses/web-development" className="group">
          <div className="bg-slate-900 border border-slate-800 hover:border-cyan-500 rounded-3xl p-8 shadow-2xl transition-all duration-300 transform group-hover:-translate-y-2 group-hover:shadow-cyan-500/10 flex flex-col items-center text-center h-full">
            <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center text-3xl font-bold mb-6 border border-cyan-500/20 group-hover:scale-110 transition">
              🌐
            </div>
            <h2 className="text-2xl font-bold text-white mb-2 group-hover:text-cyan-400 transition">
              Web Development
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              HTML, CSS, responsive layout, UI/UX principles, and full-stack architecture — from static pages to production apps.
            </p>
            <span className="mt-auto text-xs font-mono text-cyan-400 font-semibold flex items-center">
              Explore modules &rarr;
            </span>
          </div>
        </Link>

      </div>
    </main>
  );
}