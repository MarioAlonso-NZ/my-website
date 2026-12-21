'use client';

import React, { useState } from 'react';
import Link from 'next/link'; import { LineChart, Package, BookOpen, Link as LinkIcon } from 'lucide-react';

// #region Section 1
import NeuralNetworksCourseOutline from './components/NeuralNetworksCourseOutline';
import LinearBoundary from './components/LinearBoundary';
import HigherDimensions from './components/HigherDimensions';
import Perceptron from './components/Perceptron';
import NeuronVsPerceptron from './components/NeuronVsPerceptron';
import LogicalPerceptrons from './components/LogicalPerceptrons';
import AndNotPerceptronLab from './components/AndNotPerceptronLab'
import PerceptronTrick from './components/PerceptronTrick';
import PerceptronAlgorithm from './components/PerceptronAlgorithm';
import PerceptronNotebookLab from './components/PerceptronNotebookLab';
import LogLossError from './components/LogLossError';
import DiscreteVsContinuous from './components/DiscreteVsContinuous';
import Softmax from './components/Softmax';
import SoftmaxCodingLab from './components/SoftmaxCodingLab';
import OneHotEncoding from './components/OneHotEncoding';
import MaximumLikelihood from './components/MaximumLikelihood';
import MaximizingProbabilities from './components/MaximizingProbabilities';
import CrossEntropy from './components/CrossEntropy';
import CrossEntropyFormula from './components/CrossEntropyFormula';
import MultiClassCrossEntropy from './components/MultiClassCrossEntropy';
import LogisticRegression from './components/LogisticRegression';
import GradientDescent from './components/GradientDescent';
import LogisticRegressionAlgorithm from './components/LogisticRegressionAlgorithm';
import PerceptronVsGradientDescent from './components/PerceptronVsGradientDescent';
import NonLinearModels from './components/NonLinearModels';
import NeuralNetworkArchitecture from './components/NeuralNetworkArchitecture';
import Feedforward from './components/Feedforward';
import Backpropagation from './components/Backpropagation';
// #endregion

// #region second section
import GradientDescentSSE from './components/second-section/GradientDescentSSE';
import GradientDescentTheCode from './components/second-section/GradientDescentTheCode';
import ImplementingGradientDescent from './components/second-section/ImplementingGradientDescent';
import MultilayerPerceptrons from './components/second-section/MultilayerPerceptrons';
import ImplementingBackpropagation from './components/second-section/ImplementingBackpropagation';
import TestingModels from './components/second-section/TestingModels';
import OverfittingAndUnderfitting from './components/second-section/OverfittingAndUnderfitting';
import EarlyStopping from './components/second-section/EarlyStopping';
import Regularization from './components/second-section/Regularization';
import Dropout from './components/second-section/Dropout';
import LocalMinimaRandomRestart from './components/second-section/LocalMinimaRandomRestart';
import OtherActivationFunctions from './components/second-section/OtherActivationFunctions';
import BatchVsStochasticGD from './components/second-section/BatchVsStochasticGD';
import LearningRateDecay from './components/second-section/LearningRateDecay';
import Momentum from './components/second-section/Momentum';
// #endregion

// #region third section
import TensorsInPyTorch from './components/third-section/TensorsInPyTorch';
import TransferLearning from './components/third-section/TransferLearning';
// #endregion

export default function DataScienceCoursePage() {
    // #region First section
    const [isNNOpen, setIsNNOpen] = useState(false);
    const [isNNIntroOpen, setIsNNIntroOpen] = useState(false)
    const [isLinearOpen, setIsLinearOpen] = useState(false)
    const [isHighOpen, setIsHighOpen] = useState(false)
    const [isPerOpen, setIsPerOpen] = useState(false)
    const [isNeOpen, setIsNeOpen] = useState(false)
    const [isLogOpen, setIsLogOpen] = useState(false)
    const [isLab1Open, setIsLab1Open] = useState(false)
    const [isTrickOpen, setIsTrickOpen] = useState(false)
    const [isAlgoOpen, setIsAlgoOpen] = useState(false)
    const [isLab2Open, setIsLab2Open] = useState(false)
    const [isLogEOpen, setIsLogEOpen] = useState(false)
    const [isDisOpen, setIsDisOpen] = useState(false)
    const [isSoftOpen, setIsSoftOpen] = useState(false)
    const [isSoftLabOpen, setIsSoftLabOpen] = useState(false)
    const [isHotOpen, setIsHotOpen] = useState(false)
    const [isMaxOpen, setIsMaxOpen] = useState(false)
    const [isMaxProbOpen, setIsMaxProbOpen] = useState(false)
    const [isCrossOpen, setIsCrossOpen] = useState(false)
    const [isCrossFormOpen, setIsCrossFormOpen] = useState(false)
    const [isMultOpen, setIsMultOpen] = useState(false)
    const [isRegOpen, setIsRegOpen] = useState(false)
    const [isGradOpen, setIsGradOpen] = useState(false)
    const [isRegAlgOpen, setIsRegAlgOpen] = useState(false)
    const [isPerVsGradOpen, setIsPerVsGradOpen] = useState(false)
    const [isNonLinearOpen, setIsNonLinearOpen] = useState(false)
    const [isArchOpen, setIsArchOpen] = useState(false)
    const [isFeedOpen, setIsFeedOpen] = useState(false)
    const [isBackOpen, setIsBackOpen] = useState(false)

    // #endregion
    // #region Second section
    const [isSecOpen, setIsSecOpen] = useState(false)
    const [isGradSSEOpen, setIsGradSSEOpen] = useState(false)
    const [isGradCodeOpen, setIsGradCodeOpen] = useState(false)
    const [isGradImpOpen, setIsGradImpOpen] = useState(false)
    const [isMultLayOpen, setIsMultLayOpen] = useState(false)
    const [isBackImpOpen, setIsBackImpOpen] = useState(false)
    const [isTestOpen, setIsTestOpen] = useState(false)
    const [isOverOpen, setIsOverOpen] = useState(false)
    const [isEarlyOpen, setIsEarlyOpen] = useState(false)
    const [isReguOpen, setIsReguOpen] = useState(false)
    const [isDropOpen, setIsDropOpen] = useState(false)
    const [isLocOpen, setIsLocOpen] = useState(false)
    const [isOtherOpen, setIsOtherOpen] = useState(false)
    const [isBatchOpen, setIsBatchOpen] = useState(false)
    const [isDecayOpen, setIsDecayOpen] = useState(false)
    const [isMomOpen, setIsMomOpen] = useState(false)


    // #endregion
    // #region Third section
    const [isThirdOpen, setIsThirdOpen] = useState(false)
    const [isTensorOpen, setIsTensorOpen] = useState(false)
    const [isTransferOpen, setIsTransferOpen] = useState(false)

    // #endregion

    return (
        <div className="min-h-screen bg-[#0B1120] text-slate-300 font-sans p-8 selection:bg-emerald-500/30">
            <div className="max-w-4xl mx-auto space-y-12">

                <header className="space-y-4">
                    <Link href="/" className="text-xs font-mono text-emerald-400 hover:underline">
                        &larr; Back to Jop's Knowledge Arcade
                    </Link>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-bold tracking-wide uppercase">
                        Course 4 of 5
                    </div>
                    <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
                        Neuronal Networks
                    </h1>
                    <p className="text-lg text-slate-400 max-w-2xl leading-relaxed">
                        This will provide a strong foundation in fundamental AI topics and skills: deep learning, neural networks and PyTorch.
                    </p>
                </header>

                {/* Contenedor Principal de Módulos */}
                <main className="space-y-8">

                    <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden mb-12">
                        <button
                            onClick={() => setIsNNOpen(!isNNOpen)}
                            className="w-full px-6 py-5 flex items-center justify-between text-left bg-slate-900 hover:bg-slate-800/60 transition border-b border-slate-800/80"
                        >
                            <div className="flex items-center space-x-4">
                                <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-mono text-base font-bold">
                                    1
                                </div>
                                <span className="text-xl font-bold text-white tracking-tight">Nuronal Networks</span>
                            </div>
                            <span
                                className="text-slate-400 text-sm transform transition-transform duration-200"
                                style={{ transform: isNNOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                            >
                                ▼
                            </span>
                        </button>

                        {isNNOpen && (

                            <div className="p-6 space-y-6 bg-slate-950/40">
                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsNNIntroOpen(!isNNIntroOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">1.1.</span>
                                            <span className="font-semibold text-white text-lg">Neuronal Network Intro</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isNNIntroOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                        >
                                            ▼
                                        </span>
                                    </button>

                                    {isNNIntroOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <NeuralNetworksCourseOutline />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsLinearOpen(!isLinearOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">1.1.</span>
                                            <span className="font-semibold text-white text-lg">Linear Boundary</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isLinearOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                        >
                                            ▼
                                        </span>
                                    </button>

                                    {isLinearOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <LinearBoundary />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsHighOpen(!isHighOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">1.2.</span>
                                            <span className="font-semibold text-white text-lg">Higher Dimensions</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isHighOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                        >
                                            ▼
                                        </span>
                                    </button>

                                    {isHighOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <HigherDimensions />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsPerOpen(!isPerOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">1.3.</span>
                                            <span className="font-semibold text-white text-lg">Perceptron</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isPerOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                        >
                                            ▼
                                        </span>
                                    </button>

                                    {isPerOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <Perceptron />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsNeOpen(!isNeOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">1.4.</span>
                                            <span className="font-semibold text-white text-lg">Perceptron vs. Neuron</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isNeOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                        >
                                            ▼
                                        </span>
                                    </button>

                                    {isNeOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <NeuronVsPerceptron />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsLogOpen(!isLogOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">1.5.</span>
                                            <span className="font-semibold text-white text-lg">Logical Perceptrons</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isLogOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                        >
                                            ▼
                                        </span>
                                    </button>

                                    {isLogOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <LogicalPerceptrons />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsLab1Open(!isLab1Open)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">1.6.</span>
                                            <span className="font-semibold text-white text-lg">Lab 1</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isLab1Open ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                        >
                                            ▼
                                        </span>
                                    </button>

                                    {isLab1Open && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <AndNotPerceptronLab />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsTrickOpen(!isTrickOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">1.7.</span>
                                            <span className="font-semibold text-white text-lg">Perceptron Trick</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isTrickOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                        >
                                            ▼
                                        </span>
                                    </button>

                                    {isTrickOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <PerceptronTrick />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsAlgoOpen(!isAlgoOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">1.8.</span>
                                            <span className="font-semibold text-white text-lg">Perceptron Algorithm</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isAlgoOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                        >
                                            ▼
                                        </span>
                                    </button>

                                    {isAlgoOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <PerceptronAlgorithm />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsLab2Open(!isLab2Open)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">1.9.</span>
                                            <span className="font-semibold text-white text-lg">Perceptron Lab 2</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isLab2Open ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                        >
                                            ▼
                                        </span>
                                    </button>

                                    {isLab2Open && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <PerceptronNotebookLab />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsLogEOpen(!isLogEOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">1.10.</span>
                                            <span className="font-semibold text-white text-lg">Log Loss Error Function</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isLogEOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                        >
                                            ▼
                                        </span>
                                    </button>

                                    {isLogEOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <LogLossError />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsDisOpen(!isDisOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">1.11.</span>
                                            <span className="font-semibold text-white text-lg">Discrete vs. Continous</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isDisOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                        >
                                            ▼
                                        </span>
                                    </button>

                                    {isDisOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <DiscreteVsContinuous />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsSoftOpen(!isSoftOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">1.12.</span>
                                            <span className="font-semibold text-white text-lg">Softmax</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isSoftOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                        >
                                            ▼
                                        </span>
                                    </button>

                                    {isSoftOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <Softmax />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsSoftLabOpen(!isSoftLabOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">1.13.</span>
                                            <span className="font-semibold text-white text-lg">Softmax Lab</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isSoftLabOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                        >
                                            ▼
                                        </span>
                                    </button>

                                    {isSoftLabOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <SoftmaxCodingLab />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsHotOpen(!isHotOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">1.14.</span>
                                            <span className="font-semibold text-white text-lg">One-Hot Enconding</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isHotOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                        >
                                            ▼
                                        </span>
                                    </button>

                                    {isHotOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <OneHotEncoding />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsMaxOpen(!isMaxOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">1.15.</span>
                                            <span className="font-semibold text-white text-lg">Maximum Likelihood</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isMaxOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                        >
                                            ▼
                                        </span>
                                    </button>

                                    {isMaxOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <MaximumLikelihood />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsMaxProbOpen(!isMaxProbOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">1.16.</span>
                                            <span className="font-semibold text-white text-lg">Maximizing Probabilites</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isMaxProbOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                        >
                                            ▼
                                        </span>
                                    </button>

                                    {isMaxProbOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <MaximizingProbabilities />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsCrossOpen(!isCrossOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">1.17.</span>
                                            <span className="font-semibold text-white text-lg">Cross Entropy</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isCrossOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                        >
                                            ▼
                                        </span>
                                    </button>

                                    {isCrossOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <CrossEntropy />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsCrossFormOpen(!isCrossFormOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">1.18.</span>
                                            <span className="font-semibold text-white text-lg">Cross Entropy Formula</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isCrossFormOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                        >
                                            ▼
                                        </span>
                                    </button>

                                    {isCrossFormOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <CrossEntropyFormula />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsMultOpen(!isMultOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">1.19.</span>
                                            <span className="font-semibold text-white text-lg">Multi-class Cross-Entropy</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isMultOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                        >
                                            ▼
                                        </span>
                                    </button>

                                    {isMultOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <MultiClassCrossEntropy />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsRegOpen(!isRegOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">1.20.</span>
                                            <span className="font-semibold text-white text-lg">Logistic Regresion</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isRegOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                        >
                                            ▼
                                        </span>
                                    </button>

                                    {isRegOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <LogisticRegression />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsGradOpen(!isGradOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">1.21.</span>
                                            <span className="font-semibold text-white text-lg">Gradient Descent</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isGradOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                        >
                                            ▼
                                        </span>
                                    </button>

                                    {isGradOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <GradientDescent />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsRegAlgOpen(!isRegAlgOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">1.22.</span>
                                            <span className="font-semibold text-white text-lg">Logistic Regression Algorithm</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isRegAlgOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                        >
                                            ▼
                                        </span>
                                    </button>

                                    {isRegAlgOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <LogisticRegressionAlgorithm />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsPerVsGradOpen(!isPerVsGradOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">1.23.</span>
                                            <span className="font-semibold text-white text-lg">Perceptron vs Gradient Descent </span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isPerVsGradOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                        >
                                            ▼
                                        </span>
                                    </button>

                                    {isPerVsGradOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <PerceptronVsGradientDescent />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsNonLinearOpen(!isNonLinearOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">1.24.</span>
                                            <span className="font-semibold text-white text-lg">Non Linear Data and Models</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isNonLinearOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                        >
                                            ▼
                                        </span>
                                    </button>

                                    {isNonLinearOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <NonLinearModels />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsArchOpen(!isArchOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">1.25.</span>
                                            <span className="font-semibold text-white text-lg">Neural Network Architecture</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isArchOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                        >
                                            ▼
                                        </span>
                                    </button>

                                    {isArchOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <NeuralNetworkArchitecture />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsFeedOpen(!isFeedOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">1.26.</span>
                                            <span className="font-semibold text-white text-lg">FeedForward</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isFeedOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                        >
                                            ▼
                                        </span>
                                    </button>

                                    {isFeedOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <Feedforward />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsBackOpen(!isBackOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">1.27.</span>
                                            <span className="font-semibold text-white text-lg">Backpropagation</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isBackOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                        >
                                            ▼
                                        </span>
                                    </button>

                                    {isBackOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <Backpropagation />
                                        </div>
                                    )}
                                </div>

                            </div>
                        )}
                    </div>

                    <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden mb-12">
                        <button
                            onClick={() => setIsSecOpen(!isSecOpen)}
                            className="w-full px-6 py-5 flex items-center justify-between text-left bg-slate-900 hover:bg-slate-800/60 transition border-b border-slate-800/80"
                        >
                            <div className="flex items-center space-x-4">
                                <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-mono text-base font-bold">
                                    2
                                </div>
                                <span className="text-xl font-bold text-white tracking-tight">Implementing Gradient Descent</span>
                            </div>
                            <span
                                className="text-slate-400 text-sm transform transition-transform duration-200"
                                style={{ transform: isSecOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                            >
                                ▼
                            </span>
                        </button>

                        {isSecOpen && (
                            <div className="p-6 space-y-6 bg-slate-950/40">
                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsGradSSEOpen(!isGradSSEOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">2.1.</span>
                                            <span className="font-semibold text-white text-lg">Gradient Descent: The Math</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isGradSSEOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                        >
                                            ▼
                                        </span>
                                    </button>

                                    {isGradSSEOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <GradientDescentSSE />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsGradCodeOpen(!isGradCodeOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">2.2.</span>
                                            <span className="font-semibold text-white text-lg">Gradient Descent: The Code</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isGradCodeOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                        >
                                            ▼
                                        </span>
                                    </button>

                                    {isGradCodeOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <GradientDescentTheCode />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsGradImpOpen(!isGradImpOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">2.3.</span>
                                            <span className="font-semibold text-white text-lg">Gradient Descent: The Implmentation</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isGradImpOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                        >
                                            ▼
                                        </span>
                                    </button>

                                    {isGradImpOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <ImplementingGradientDescent />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsMultLayOpen(!isMultLayOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">2.4.</span>
                                            <span className="font-semibold text-white text-lg">Multilayer Perceptron</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isMultLayOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                        >
                                            ▼
                                        </span>
                                    </button>

                                    {isMultLayOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <MultilayerPerceptrons />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsBackImpOpen(!isBackImpOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">2.5.</span>
                                            <span className="font-semibold text-white text-lg">Backpropagation: Implementation</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isBackImpOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                        >
                                            ▼
                                        </span>
                                    </button>

                                    {isBackImpOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <ImplementingBackpropagation />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsTestOpen(!isTestOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">2.6.</span>
                                            <span className="font-semibold text-white text-lg">Testing</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isBackImpOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                        >
                                            ▼
                                        </span>
                                    </button>

                                    {isTestOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <TestingModels />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsOverOpen(!isOverOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">2.7.</span>
                                            <span className="font-semibold text-white text-lg">Overfitting and Underfitting</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isOverOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                        >
                                            ▼
                                        </span>
                                    </button>

                                    {isOverOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <OverfittingAndUnderfitting />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsEarlyOpen(!isEarlyOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">2.8.</span>
                                            <span className="font-semibold text-white text-lg">Early Stopping</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isEarlyOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                        >
                                            ▼
                                        </span>
                                    </button>

                                    {isEarlyOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <EarlyStopping />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsReguOpen(!isReguOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">2.9.</span>
                                            <span className="font-semibold text-white text-lg">Regularization</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isReguOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                        >
                                            ▼
                                        </span>
                                    </button>

                                    {isReguOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <Regularization />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsDropOpen(!isDropOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">2.10.</span>
                                            <span className="font-semibold text-white text-lg">Dropout</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isDropOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                        >
                                            ▼
                                        </span>
                                    </button>

                                    {isDropOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <Dropout />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsLocOpen(!isLocOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">2.11.</span>
                                            <span className="font-semibold text-white text-lg">Local Minima and Random Restart</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isLocOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                        >
                                            ▼
                                        </span>
                                    </button>

                                    {isLocOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <LocalMinimaRandomRestart />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsOtherOpen(!isOtherOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">2.12.</span>
                                            <span className="font-semibold text-white text-lg">Other Activation Functions</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isOtherOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                        >
                                            ▼
                                        </span>
                                    </button>

                                    {isOtherOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <OtherActivationFunctions />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsBatchOpen(!isBatchOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">2.13.</span>
                                            <span className="font-semibold text-white text-lg">Batch vs Stochastic Gradient Descent</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isBatchOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                        >
                                            ▼
                                        </span>
                                    </button>

                                    {isBatchOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <BatchVsStochasticGD />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsDecayOpen(!isDecayOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">2.14.</span>
                                            <span className="font-semibold text-white text-lg">Learning rate decay</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isDecayOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                        >
                                            ▼
                                        </span>
                                    </button>

                                    {isDecayOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <LearningRateDecay />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsMomOpen(!isMomOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">2.15.</span>
                                            <span className="font-semibold text-white text-lg">Momentum</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isMomOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                        >
                                            ▼
                                        </span>
                                    </button>

                                    {isMomOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <Momentum />
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden mb-12">
                        <button
                            onClick={() => setIsThirdOpen(!isThirdOpen)}
                            className="w-full px-6 py-5 flex items-center justify-between text-left bg-slate-900 hover:bg-slate-800/60 transition border-b border-slate-800/80"
                        >
                            <div className="flex items-center space-x-4">
                                <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-mono text-base font-bold">
                                    3
                                </div>
                                <span className="text-xl font-bold text-white tracking-tight">Deep Learning with PyTorch</span>
                            </div>
                            <span
                                className="text-slate-400 text-sm transform transition-transform duration-200"
                                style={{ transform: isThirdOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                            >
                                ▼
                            </span>
                        </button>

                        {isThirdOpen && (
                            <div className="p-6 space-y-6 bg-slate-950/40">
                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsTensorOpen(!isTensorOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">3.1.</span>
                                            <span className="font-semibold text-white text-lg">Tensors</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isTensorOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                        >
                                            ▼
                                        </span>
                                    </button>

                                    {isTensorOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <TensorsInPyTorch />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsTransferOpen(!isTransferOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">3.2.</span>
                                            <span className="font-semibold text-white text-lg">Transfer Learning</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isTransferOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                                        >
                                            ▼
                                        </span>
                                    </button>

                                    {isTransferOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <TransferLearning />
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                </main>
            </div>
        </div>
    );
}