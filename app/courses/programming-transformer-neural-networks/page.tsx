'use client';

import React, { useState } from 'react';
import Link from 'next/link'; import { LineChart, Package, BookOpen, Link as LinkIcon } from 'lucide-react';

// #region section 1
import IntroToTransformers from './intro/IntroToTransformers';
import IntroToChatGPT from './intro/IntroToChatGPT';
import ExploreGPTs from './intro/ExploreGPTs';
import NLPTokenization from './intro/NLPTokenization';
import BagOfWords from './intro/BagOfWords';
import WordEmbeddings from './intro/WordEmbeddings';
import RNNsAndLimitations from './intro/RNNsAndLimitations';
import HowTransformersWork from './intro/HowTransformersWork';
import PyTorchRefresh from './building/PyTorchRefresh';
// #endregion

// #region section 2
import WhatAreWeBuilding from './building/WhatAreWeBuilding';
import PreparingTransformerData from './building/PreparingTransformerData';
import CharTokenizerPlayground from './building/CharTokenizerPlayground';
import DatasetsAndDataLoaders from './building/DatasetsAndDataLoaders';
import TokenIdsDatasetPlayground from './building/TokenIdsDatasetPlayground';
import EmbeddingsAndPositionalLayers from './building/EmbeddingsAndPositionalLayers';
import SoftmaxPlayground from './building/SoftmaxPlayground';
import CalculatingAttentionPlayground from './building/CalculatingAttentionPlayground';
import MaskingPlayground from './building/MaskingPlayground';
import DropoutLayerPlayground from './building/DropoutLayerPlayground';
import ImplementingAttentionBlock from './building/ImplementingAttentionBlock';
import TransformersBlock from './building/TransformersBlock';
import ImplementingTransformerBlock from './building/ImplementingTransformerBlock';
import PuttingEverythingTogether from './building/PuttingEverythingTogether';
import TransformersImplementation from './building/TransformersImplementation';
import TrainingTheModel from './building/TrainingTheModel';
import TrainingWithPyTorch from './building/TrainingWithPyTorch';
import CalculateValidationLoss from './building/CalculateValidationLoss';
// #endregion

// #region section 3
import LimitationsAndScaling from './pre-trained/LimitationsAndScaling';
import OtherModelArchitectures from './pre-trained/OtherModelArchitectures';
import UsingPreTrainedModels from './pre-trained/UsingPreTrainedModels';
import HuggingFaceLibrary from './pre-trained/HuggingFaceLibrary';
import TextGenerationOptions from './pre-trained/TextGenerationOptions';
import TextGenerationSolution from './pre-trained/TextGenerationSolution';
import SentimentScopeOverview from './project/SentimentScopeOverview';
import SentimentScopeInstructions from './project/SentimentScopeInstructions';
import TransformersForSentimentAnalysis from './project/TransformersForSentimentAnalysis';
import SentimentScopeNotebookLab from './project/SentimentScopeNotebookLab';
// #endregion

export default function DataScienceCoursePage() {
    // #region section 1
    const [isSec1Open, setIsSec1Open] = useState(false);
    const [isTranOpen, setIsTranOpen] = useState(false);
    const [isGPTOpen, setIsGPTOpen] = useState(false);
    const [isExpOpen, setIsExpOpen] = useState(false);
    const [isNLPOpen, setIsNLPOpen] = useState(false);
    const [isBagOpen, setIsBagOpen] = useState(false);
    const [isWordOpen, setIsWordOpen] = useState(false);
    const [isRNNOpen, setIsRNNOpen] = useState(false);
    const [isTranWOpen, setIsTranWOpen] = useState(false);

    // #endregion

    // #region section 2
    const [isSec2Open, setIsSec2Open] = useState(false)
    const [isWhatOpen, setIsWhatOpen] = useState(false)
    const [isPyTorchOpen, setIsPyTorchOpen] = useState(false)
    const [isPrepOpen, setIsPrepOpen] = useState(false)
    const [isCharOpen, setIsCharOpen] = useState(false)
    const [isLoadOpen, setIsLoadOpen] = useState(false)
    const [isTokenOpen, setIsTokenOpen] = useState(false)
    const [isEmbOpen, setIsEmbOpen] = useState(false)
    const [isPlayOpen, setIsPlayOpen] = useState(false)
    const [isAtteOpen, setIsAtteOpen] = useState(false)
    const [isMaskOpen, setIsMaskOpen] = useState(false)
    const [isDropOpen, setIsDropOpen] = useState(false)
    const [isBlockOpen, setIsBlockOpen] = useState(false)
    const [isTranBlockOpen, setIsTranBlockOpen] = useState(false)
    const [isTranBlockImpOpen, setIsTranBlockImpOpen] = useState(false)
    const [isTogetherOpen, setIsTogetherOpen] = useState(false)
    const [isTransImpOpen, setIsTransImpOpen] = useState(false)
    const [isTrainOpen, setIsTrainOpen] = useState(false)
    const [isTrainPyOpen, setIsTrainPyOpen] = useState(false)
    const [isValOpen, setIsValOpen] = useState(false)

    // #endregion

    // #region section 3
    const [isSec3Open, setIsSec3Open] = useState(false)
    const [isLimOpen, setIsLimOpen] = useState(false)
    const [isOtherOpen, setIsOtherOpen] = useState(false)
    const [isUsiOpen, setIsUsiOpen] = useState(false)
    const [isHugOpen, setIsHugOpen] = useState(false)
    const [isTextOpen, setIsTextOpen] = useState(false)
    const [isTextSolOpen, setIsTextSolOpen] = useState(false)
    const [isSentOpen, setIsSentOpen] = useState(false)
    // #endregion

    // #region section 4
    const [isSec4Open, setIsSec4Open] = useState(false)
    const [isSenOverOpen, setIsSenOverOpen] = useState(false)
    const [isSenInOpen, setIsSenInOpen] = useState(false)
    const [isSenTraOpen, setIsSenTranOpen] = useState(false)
    const [isSenScoOpen, setIsSenScoOpen] = useState(false)
    // #endregion

    return (
        <div className="min-h-screen bg-[#0B1120] text-slate-300 font-sans p-8 selection:bg-emerald-500/30">
            <div className="max-w-4xl mx-auto space-y-12">

                <header className="space-y-4">
                    <Link href="/" className="text-xs font-mono text-emerald-400 hover:underline">
                        &larr; Back to Jop's Knowledge Arcade
                    </Link>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-bold tracking-wide uppercase">
                        Transformer Neural Networks
                    </div>
                    <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
                        Transformers
                    </h1>
                    <p className="text-lg text-slate-400 max-w-2xl leading-relaxed">
                        Learn to manage environments with Anaconda and analyze, manipulate, and visualize statistical data using industry-standard libraries.
                    </p>
                </header>

                {/* Contenedor Principal de Módulos */}
                <main className="space-y-8">

                    <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden mb-12">
                        <button
                            onClick={() => setIsSec1Open(!isSec1Open)}
                            className="w-full px-6 py-5 flex items-center justify-between text-left bg-slate-900 hover:bg-slate-800/60 transition border-b border-slate-800/80"
                        >
                            <div className="flex items-center space-x-4">
                                <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-mono text-base font-bold">
                                    1
                                </div>
                                <span className="text-xl font-bold text-white tracking-tight">Intro</span>
                            </div>
                            <span
                                className="text-slate-400 text-sm transform transition-transform duration-200"
                                style={{ transform: isSec1Open ? 'rotate(180deg)' : 'rotate(0deg)' }}
                            >
                                ▼
                            </span>
                        </button>

                        {isSec1Open && (

                            <div className="p-6 space-y-6 bg-slate-950/40">

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsTranOpen(!isTranOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">1.1.</span>
                                            <span className="font-semibold text-white text-lg">Intro to Transfomers</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isTranOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isTranOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <IntroToTransformers />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsGPTOpen(!isGPTOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">1.2.</span>
                                            <span className="font-semibold text-white text-lg">Intro to GPT</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isGPTOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isGPTOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <IntroToChatGPT />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsExpOpen(!isExpOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">1.3.</span>
                                            <span className="font-semibold text-white text-lg">Explore GPT</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isExpOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isExpOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <ExploreGPTs />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsNLPOpen(!isNLPOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">1.4.</span>
                                            <span className="font-semibold text-white text-lg">NLP for Transformers</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isNLPOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isNLPOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <NLPTokenization />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsBagOpen(!isBagOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">1.5.</span>
                                            <span className="font-semibold text-white text-lg">Bag of words</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isBagOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isBagOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <BagOfWords />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsWordOpen(!isWordOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">1.6.</span>
                                            <span className="font-semibold text-white text-lg">Word embeddings</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isWordOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isWordOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <WordEmbeddings />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsRNNOpen(!isRNNOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">1.7.</span>
                                            <span className="font-semibold text-white text-lg">RNNs and their limitations</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isRNNOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isRNNOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <RNNsAndLimitations />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsTranWOpen(!isTranWOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">1.8.</span>
                                            <span className="font-semibold text-white text-lg">How Transformers Work</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isTranWOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isTranWOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <HowTransformersWork />
                                        </div>
                                    )}
                                </div>
                            </div>

                        )}
                    </div>

                    <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden mb-12">
                        <button
                            onClick={() => setIsSec2Open(!isSec2Open)}
                            className="w-full px-6 py-5 flex items-center justify-between text-left bg-slate-900 hover:bg-slate-800/60 transition border-b border-slate-800/80"
                        >
                            <div className="flex items-center space-x-4">
                                <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-mono text-base font-bold">
                                    2
                                </div>
                                <span className="text-xl font-bold text-white tracking-tight">Building Transformers</span>
                            </div>
                            <span
                                className="text-slate-400 text-sm transform transition-transform duration-200"
                                style={{ transform: isSec2Open ? 'rotate(180deg)' : 'rotate(0deg)' }}
                            >
                                ▼
                            </span>
                        </button>

                        {isSec2Open && (

                            <div className="p-6 space-y-6 bg-slate-950/40">

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsWhatOpen(!isWhatOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">2.1.</span>
                                            <span className="font-semibold text-white text-lg">What we are building</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isWhatOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isWhatOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <WhatAreWeBuilding />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsPyTorchOpen(!isPyTorchOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">2.2.</span>
                                            <span className="font-semibold text-white text-lg">Pytorch Refreshing</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isPyTorchOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isPyTorchOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <PyTorchRefresh />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsPrepOpen(!isPrepOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">2.3.</span>
                                            <span className="font-semibold text-white text-lg">Preparing data for Transformers-Based language model</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isPrepOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isPrepOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <PreparingTransformerData />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsCharOpen(!isCharOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">2.4.</span>
                                            <span className="font-semibold text-white text-lg">Implementing a Tokenizer</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isCharOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isCharOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <CharTokenizerPlayground />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsLoadOpen(!isLoadOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">2.5.</span>
                                            <span className="font-semibold text-white text-lg">Implementing a Data Loader</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isLoadOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isLoadOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <DatasetsAndDataLoaders />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsTokenOpen(!isTokenOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">2.6.</span>
                                            <span className="font-semibold text-white text-lg">Implmenting a Tokenized</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isTokenOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isTokenOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <TokenIdsDatasetPlayground />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsEmbOpen(!isEmbOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">2.7.</span>
                                            <span className="font-semibold text-white text-lg">Embeddings and Positional Layers</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isEmbOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isEmbOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <EmbeddingsAndPositionalLayers />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsPlayOpen(!isPlayOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">2.8.</span>
                                            <span className="font-semibold text-white text-lg">Softmax Function</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isPlayOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isPlayOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <SoftmaxPlayground />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsAtteOpen(!isAtteOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">2.9.</span>
                                            <span className="font-semibold text-white text-lg">Calculating Attention</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isAtteOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isAtteOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <CalculatingAttentionPlayground />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsMaskOpen(!isMaskOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">2.10.</span>
                                            <span className="font-semibold text-white text-lg">Masking</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isMaskOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isMaskOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <MaskingPlayground />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsDropOpen(!isDropOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">2.11.</span>
                                            <span className="font-semibold text-white text-lg">Dropout Layer</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isDropOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isDropOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <DropoutLayerPlayground />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsBlockOpen(!isBlockOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">2.12.</span>
                                            <span className="font-semibold text-white text-lg">Attention Block</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isBlockOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isBlockOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <ImplementingAttentionBlock />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsTranBlockOpen(!isTranBlockOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">2.13.</span>
                                            <span className="font-semibold text-white text-lg">Transformers Block</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isTranBlockOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isTranBlockOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <TransformersBlock />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsTranBlockImpOpen(!isTranBlockImpOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">2.14.</span>
                                            <span className="font-semibold text-white text-lg">Implementing Transformers Block</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isTranBlockImpOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isTranBlockImpOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <ImplementingTransformerBlock />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsTogetherOpen(!isTogetherOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">2.15.</span>
                                            <span className="font-semibold text-white text-lg">Putting altogether</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isTogetherOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isTogetherOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <PuttingEverythingTogether />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsTransImpOpen(!isTransImpOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">2.16.</span>
                                            <span className="font-semibold text-white text-lg">Transfromers Implementation</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isTransImpOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isTransImpOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <TransformersImplementation />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsTrainOpen(!isTrainOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">2.17.</span>
                                            <span className="font-semibold text-white text-lg">Training the Model</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isTrainOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isTrainOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <TrainingTheModel />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsTrainPyOpen(!isTrainPyOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">2.18.</span>
                                            <span className="font-semibold text-white text-lg">Training the Model with PyTorch</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isTrainPyOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isTrainPyOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <TrainingWithPyTorch />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsValOpen(!isValOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">2.19.</span>
                                            <span className="font-semibold text-white text-lg">Calculate Validation Loss</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isTrainPyOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isValOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <CalculateValidationLoss />
                                        </div>
                                    )}
                                </div>


                            </div>


                        )}
                    </div>

                    <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden mb-12">
                        <button
                            onClick={() => setIsSec3Open(!isSec3Open)}
                            className="w-full px-6 py-5 flex items-center justify-between text-left bg-slate-900 hover:bg-slate-800/60 transition border-b border-slate-800/80"
                        >
                            <div className="flex items-center space-x-4">
                                <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-mono text-base font-bold">
                                    3
                                </div>
                                <span className="text-xl font-bold text-white tracking-tight">Using Pretrained models</span>
                            </div>
                            <span
                                className="text-slate-400 text-sm transform transition-transform duration-200"
                                style={{ transform: isSec3Open ? 'rotate(180deg)' : 'rotate(0deg)' }}
                            >
                                ▼
                            </span>
                        </button>

                        {isSec3Open && (
                            <div className="p-6 space-y-6 bg-slate-950/40">

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsLimOpen(!isLimOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">3.1.</span>
                                            <span className="font-semibold text-white text-lg">Limitations and Scaling</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isLimOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isLimOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <LimitationsAndScaling />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsOtherOpen(!isOtherOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">3.2.</span>
                                            <span className="font-semibold text-white text-lg">Other Model Archs</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isOtherOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isOtherOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <OtherModelArchitectures />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">x
                                    <button
                                        onClick={() => setIsUsiOpen(!isUsiOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">3.3.</span>
                                            <span className="font-semibold text-white text-lg">Using Pre-trained Transformers Models</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isUsiOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isUsiOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <UsingPreTrainedModels />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">x
                                    <button
                                        onClick={() => setIsHugOpen(!isHugOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">3.4.</span>
                                            <span className="font-semibold text-white text-lg">Using Hugging Face</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isHugOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isHugOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <HuggingFaceLibrary />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">x
                                    <button
                                        onClick={() => setIsTextOpen(!isTextOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">3.5.</span>
                                            <span className="font-semibold text-white text-lg">Text Generations Options</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isTextOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isTextOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <TextGenerationOptions />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">x
                                    <button
                                        onClick={() => setIsTextSolOpen(!isTextSolOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">3.6.</span>
                                            <span className="font-semibold text-white text-lg">Text Generation Solution</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isTextSolOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isTextSolOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <TextGenerationSolution />
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden mb-12">
                        <button
                            onClick={() => setIsSec4Open(!isSec4Open)}
                            className="w-full px-6 py-5 flex items-center justify-between text-left bg-slate-900 hover:bg-slate-800/60 transition border-b border-slate-800/80"
                        >
                            <div className="flex items-center space-x-4">
                                <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-mono text-base font-bold">
                                    4
                                </div>
                                <span className="text-xl font-bold text-white tracking-tight">Project</span>
                            </div>
                            <span
                                className="text-slate-400 text-sm transform transition-transform duration-200"
                                style={{ transform: isSec4Open ? 'rotate(180deg)' : 'rotate(0deg)' }}
                            >
                                ▼
                            </span>
                        </button>

                        {isSec4Open && (
                            <div className="p-6 space-y-6 bg-slate-950/40">
                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsSenOverOpen(!isSenOverOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">4.1.</span>
                                            <span className="font-semibold text-white text-lg">Project Overview</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isSenOverOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isSenOverOpen && (
                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <SentimentScopeOverview />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsSenInOpen(!isSenInOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">4.2.</span>
                                            <span className="font-semibold text-white text-lg">Instructions</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isSenInOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isSenInOpen && (
                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <SentimentScopeInstructions />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsSenTranOpen(!isSenTraOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">4.3.</span>
                                            <span className="font-semibold text-white text-lg">Transformers for Sentiment Analysis</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isSenTraOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isSenTraOpen && (
                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <TransformersForSentimentAnalysis />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsSenScoOpen(!isSenScoOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">4.4.</span>
                                            <span className="font-semibold text-white text-lg">Sentiment scope</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isSenScoOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isSenScoOpen && (
                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            <SentimentScopeNotebookLab />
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