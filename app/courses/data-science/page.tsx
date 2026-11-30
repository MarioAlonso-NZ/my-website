'use client';

import React, { useState } from 'react';
import Link from 'next/link'; import { LineChart, Package, BookOpen, Link as LinkIcon } from 'lucide-react';

// #region Section 1
import AnacondaDemonstration from '@/app/courses/data-science/components/AnacondaDemonstration';
import WhatIsAnaconda from '@/app/courses/data-science/components/WhatIsAnaconda'; // Importa el nuevo componente
import InstallingAnaconda from '@/app/courses/data-science/components/InstallingAnaconda';
import ManagingPackages from '@/app/courses/data-science/components/ManagingPackages';
import ManagingEnvironments from '@/app/courses/data-science/components/ManagingEnvironments';
import MoreEnvironmentActions from '@/app/courses/data-science/components/MoreEnvironmentActions';
// #endregion

// #region Section 2
import WhatIsJupyterNotebook from './components/WhatIsJupyterNotebook';
import InstallingJupyter from './components/InstallingJupyter';
import LaunchingNotebookServer from './components/LaunchingNotebookServer';
import NotebookInterface from './components/NotebookInterface';
import MarkdownCells from './components/MarkdownCells';
import MagicKeywords from './components/MagicKeywords';
import ConvertingNotebooks from './components/ConvertingNotebooks';
import JupyterWorkspaceOverview from './components/JupyterWorkspaceOverview';
// #endregion

// #region Section 3
import NumpyInstructorsOverview from './components/NumpyInstructorsOverview';
import WhyUseNumpy from './components/WhyUseNumpy';
import CreatingSavingNdarrays from './components/CreatingSavingNdarrays';
import BuiltinFunctionsNdarrays from './components/BuiltinFunctionsNdarrays';
import AccessDeleteInsertNdarrays from './components/AccessDeleteInsertNdarrays';
import SlicingNdarrays from './components/SlicingNdarrays';
import BooleanSetSortNdarrays from './components/BooleanSetSortNdarrays';
import ArithmeticBroadcastingNdarrays from './components/ArithmeticBroadcastingNdarrays';
import NumpyGlossary from './components/NumpyGlossary';
import NumpyMiniProject from './components/NumpyMiniProject';
import MeanNormalizationDataSeparation from './components/MeanNormalizationDataSeparation';
// #endregion

// #region section 4
import IntroductionToPandas from './components/pandas/IntroductionToPandas';
import CreatingPandasSeries from './components/pandas/CreatingPandasSeries';
import AccessingDeletingPandasSeries from './components/pandas/AccessingDeletingPandasSeries';
import ArithmeticOperationsPandasSeries from './components/pandas/ArithmeticOperationsPandasSeries';
import SunPlanetsPractice from './components/pandas/SunPlanetsPractice';
import CreatingPandasDataFrames from './components/pandas/CreatingPandasDataFrames';
import AccessingElementsDataFrames from './components/pandas/AccessingElementsDataFrames';
import DealingWithNaN from './components/pandas/DealingWithNaN';
import ManipulateDataFramePractice from './components/pandas/ManipulateDataFramePractice';
import LoadingDataPandasDataFrame from './components/pandas/LoadingDataPandasDataFrame';
import PandasGlossary from './components/pandas/PandasGlossary';
import StockDataMiniProject from './components/pandas/StockDataMiniProject';
// #endregion

// #region section 5
import IntroToMatplotlib from './components/matplotlib/IntroToMatplotlib';
import TidyData from './components/matplotlib/TidyData';
import BarCharts from './components/matplotlib/BarCharts';
import AbsoluteVsRelativeFrequency from './components/matplotlib/AbsoluteVsRelativeFrequency';
import CountingMissingData from './components/matplotlib/CountingMissingData';
import BarChartPractice from './components/matplotlib/BarChartPractice';
import PieCharts from './components/matplotlib/PieCharts';
import Histograms from './components/matplotlib/Histograms';
import HistogramPractice from './components/matplotlib/HistogramPractice';
import FiguresAxesSubplots from './components/matplotlib/FiguresAxesSubplots';
import ChoosingPlotDiscreteData from './components/matplotlib/ChoosingPlotDiscreteData';
import OutliersAndAxisLimits from './components/matplotlib/OutliersAndAxisLimits';
import ScalesAndTransformations from './components/matplotlib/ScalesAndTransformations';
import ScalesAndTransformationPractice from './components/matplotlib/ScalesAndTransformationPractice';
import KernelDensityEstimation from './components/matplotlib/KernelDensityEstimation';
// #endregion

// #region section 6
import ScatterplotsAndCorrelation from './components/matplotlib-part2/ScatterplotsAndCorrelation';
import OverplottingTransparencyJitter from './components/matplotlib-part2/OverplottingTransparencyJitter';
import HeatMaps from './components/matplotlib-part2/HeatMaps';
import ScatterplotPractice from './components/matplotlib-part2/ScatterplotPractice';
import ViolinPlots from './components/matplotlib-part2/ViolinPlots';
import BoxPlots from './components/matplotlib-part2/BoxPlots';
import ClusteredBarCharts from './components/matplotlib-part2/ClusteredBarCharts';
import CategoricalPlotPractice from './components/matplotlib-part2/CategoricalPlotPractice';
import Faceting from './components/matplotlib-part2/Faceting';
import AdaptationOfUnivariatePlots from './components/matplotlib-part2/AdaptationOfUnivariatePlots';
import LinePlots from './components/matplotlib-part2/LinePlots';
import AdditionalPlotPractice from './components/matplotlib-part2/AdditionalPlotPractice';
import MatplotlibSeabornGlossary from './components/matplotlib-part2/MatplotlibSeabornGlossary';
import MultivariateVisualization from './components/matplotlib-part2/MultivariateVisualization';
import SwarmPlots from './components/matplotlib-part2/SwarmPlots';
import RugAndStripPlots from './components/matplotlib-part2/RugAndStripPlots';
import StackedPlots from './components/matplotlib-part2/StackedPlots';
// #endregion

// #region section 7
// #endregion

export default function DataScienceCoursePage() {
    // #region First section
    const [isAnacondaOpen, setIsAnacondaOpen] = useState(false); // Puedes dejarlo en false para que se abra por defecto al testear
    const [isAnacondaDemoOpen, setIsAnacondaDemoOpen] = useState(false); // Puedes dejarlo en false para que se abra por defecto al testear
    const [isWhatIsAnaconda, setIsWhatIsAnaconda] = useState(false)
    const [isAnacondaInstall, setIsAnacondaInstall] = useState(false)
    const [isPackageManagerOpen, setIsPackageManagerOpen] = useState(false)
    const [isEnvManagerOpen, setIsEnvManagerOpen] = useState(false)
    const [isMoreEnvManager, setIsMoreEnvManager] = useState(false)
    // #endregion

    // #region Second section
    const [isSection2Open, setIsSection2Open] = useState(false)
    const [isWhatIsJNOpen, setIsWhatIsJNOpen] = useState(false)
    const [isInstallJupyter, setIsInstallJupyter] = useState(false)
    const [isLaunchNotebookServerOpen, setIsLaunchNotebookServerOpen] = useState(false)
    const [isNotebookInterfaceOpen, setIsNotebookInterfaceOpen] = useState(false)
    const [isMarkdownCellsOpen, setIsMarkdownCellsOpen] = useState(false)
    const [isMargicKeywordsOpen, setIsMagicKeywordsOpen] = useState(false)
    const [isNotebookConvertOpen, setIsNotebookConvertOpen] = useState(false)
    const [isJupyterWorkspaceOverviewOpen, setIsJupyterWorkspaceOverviewOpen] = useState(false)
    // #endregion

    // #region Third section
    const [isNumpyOpen, setIsNumpyOpen] = useState(false)
    const [isNumpyInstructorOpen, setIsNumpyInstructorOpen] = useState(false)
    const [isWhyUseNumpyOpen, setIsWhyUseNumpyOpen] = useState(false)
    const [isCreatingSavingNdarraysOpen, setIsCreatingSavingNdarraysOpen] = useState(false)
    const [isBuiltinOpen, setIsBuiltinOpen] = useState(false)
    const [isAccessDeleteInsertNdarraysOpen, setIsAccessDeleteInsertNdarraysOpen] = useState(false)
    const [isSlicingOpen, setIsSlicingOpen] = useState(false)
    const [isBoolOpen, setIsBoolOpen] = useState(false)
    const [isArithmeticBroadcastingNdarraysOpen, setIsArithmeticBroadcastingNdarraysOpen] = useState(false)
    const [isGlossaryOpen, setIsGlossaryOpen] = useState(false)
    const [isProjectOpen, setIsProjectOpen] = useState(false)
    const [isMeanNormOpen, setIsMeanNormOpen] = useState(false)
    // #endregion

    // #region Fourth section
    const [isPandasOpen, setIsPandasOpen] = useState(false)
    const [isPandasIntroOpen, setIsPandasIntroOpen] = useState(false)
    const [isPandasSeriesOpen, setIsPandasSeriesOpen] = useState(false)
    const [isAccessDelOpen, setIsAccessDelOpen] = useState(false)
    const [isArithmeticOpsOpen, setIsArithmeticOpsOpen] = useState(false)
    const [isSunPlanetsOpen, setIsSunPlanetsOpen] = useState(false)
    const [isPandasFrameOpen, setIsPandasFrameOpen] = useState(false)
    const [isPandasAccessOpen, setIsPandasAccessOpen] = useState(false)
    const [isDealingNanOpen, setIsDealingNanOpen] = useState(false)
    const [isManipulatePracticeOpen, setIsManipulatePracticeOpen] = useState(false)
    const [isLoadingOpen, setIsLoadingOpen] = useState(false)
    const [isPanGlossaryOpen, setIsPanGlossaryOpen] = useState(false)
    const [isStockProject, setIsStockProject] = useState(false)
    // #endregion

    // #region Fifth section
    const [isIntroMatOpen, setIsIntroMatOpen] = useState(false)
    const [isMatOpen, setIsMatOpen] = useState(false)
    const [isTidyOpen, setIsTidyOpen] = useState(false)
    const [isBarOpen, setIsBarOpen] = useState(false)
    const [isRelativeOpen, setIsRelativeOpen] = useState(false)
    const [isMissingOpen, setIsMissingOpen] = useState(false)
    const [isPracticeOpen, setIsPracticeOpen] = useState(false)
    const [isPieOpen, setIsPieOpen] = useState(false)
    const [isHistOpen, setIsHistOpen] = useState(false)
    const [isHistPracOpen, setIsHistPracOpen] = useState(false)
    const [isFigOpen, setIsFigOpen] = useState(false)
    const [isDiscreteOpen, setIsDiscreteOpen] = useState(false)
    const [isLimOpen, setIsLimOpen] = useState(false)
    const [isScaleOpen, setIsScaleOpen] = useState(false)
    const [isScalePracOpen, setIsScalePracOpen] = useState(false)
    const [isKernelOpen, setIsKernelOpen] = useState(false)
    // #endregion

    // #region Sixth section
    const [isMat2Open, setIsMat2Open] = useState(false)
    const [isScatterOpen, setIsScatterOpen] = useState(false)
    const [isOverOpen, setIsOverOpen] = useState(false)
    const [isHeatOpen, setIsHeatOpen] = useState(false)
    const [isScatterPracOpen, setIsScatterPracOpen] = useState(false)
    const [isViolinOpen, setIsViolinOpen] = useState(false)
    const [isBoxOpen, setIsBoxOpen] = useState(false)
    const [isClusterOpen, setIsClusterOpen] = useState(false)
    const [isClusterPracOpen, setIsClusterPracOpen] = useState(false)
    const [isFacOpen, setIsFacOpen] = useState(false)
    const [isAdapOpen, setIsAdapOpen] = useState(false)
    const [isLineOpen, setIsLineOpen] = useState(false)
    const [isAddOpen, setIsAddOpen] = useState(false)
    const [isMatGlossOpen, setIsMatGlossOpen] = useState(false)
    const [isMultOpen, setIsMultOpen] = useState(false)
    const [isSwarmOpen, setIsSwarmOpen] = useState(false)
    const [isRugOpen, setIsRugOpen] = useState(false)
    const [isStackedOpen, setIsStackedOpen] = useState(false)
    // #endregion

    // #region Seventh section
    const [isNNOpen, setIsNNOpen] = useState(false)

    // #endregion

    return (
        <div className="min-h-screen bg-[#0B1120] text-slate-300 font-sans p-8 selection:bg-emerald-500/30">
            <div className="max-w-4xl mx-auto space-y-12">

                {/* Header del Curso 3 ... (Mantenlo igual) ... */}
                <header className="space-y-4">
                    <Link href="/" className="text-xs font-mono text-emerald-400 hover:underline">
                        &larr; Back to Jop's Knowledge Arcade
                    </Link>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-bold tracking-wide uppercase">
                        Course 3 of 5
                    </div>
                    <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight">
                        Numpy, Pandas, Matplotlib
                    </h1>
                    <p className="text-lg text-slate-400 max-w-2xl leading-relaxed">
                        Learn to manage environments with Anaconda and analyze, manipulate, and visualize statistical data using industry-standard libraries.
                    </p>
                </header>

                {/* Contenedor Principal de Módulos */}
                <main className="space-y-8">

                    {/* Módulo 1: Anaconda */}
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden mb-12">
                        <button
                            onClick={() => setIsAnacondaOpen(!isAnacondaOpen)}
                            className="w-full px-6 py-5 flex items-center justify-between text-left bg-slate-900 hover:bg-slate-800/60 transition border-b border-slate-800/80"
                        >
                            <div className="flex items-center space-x-4">
                                <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-mono text-base font-bold">
                                    1
                                </div>
                                <span className="text-xl font-bold text-white tracking-tight">Anaconda</span>
                            </div>
                            <span
                                className="text-slate-400 text-sm transform transition-transform duration-200"
                                style={{ transform: isAnacondaOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                            >
                                ▼
                            </span>
                        </button>

                        {isAnacondaOpen && (

                            <div className="p-6 space-y-6 bg-slate-950/40">

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsAnacondaDemoOpen(!isAnacondaDemoOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">1.1.</span>
                                            <span className="font-semibold text-white text-lg">Anaconda Demonstration</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200" style={{ transform: isAnacondaDemoOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isAnacondaDemoOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <AnacondaDemonstration />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsWhatIsAnaconda(!isWhatIsAnaconda)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">1.2.</span>
                                            <span className="font-semibold text-white text-lg">What is Anaconda</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200" style={{ transform: isWhatIsAnaconda ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isWhatIsAnaconda && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <WhatIsAnaconda />
                                        </div>
                                    )}
                                </div>

                                {/* 1.3 Installing Anaconda */}
                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsAnacondaInstall(!isAnacondaInstall)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">1.3.</span>
                                            <span className="font-semibold text-white text-lg">Anaconda Installation</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200" style={{ transform: isAnacondaInstall ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isAnacondaInstall && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <InstallingAnaconda />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsPackageManagerOpen(!isPackageManagerOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">1.4.</span>
                                            <span className="font-semibold text-white text-lg">Managing Packages</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200" style={{ transform: isPackageManagerOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isPackageManagerOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <ManagingPackages />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsAnacondaInstall(!isAnacondaInstall)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">1.3.</span>
                                            <span className="font-semibold text-white text-lg">Anaconda Installation</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200" style={{ transform: isAnacondaInstall ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isAnacondaInstall && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <InstallingAnaconda />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsEnvManagerOpen(!isEnvManagerOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">1.4.</span>
                                            <span className="font-semibold text-white text-lg">Managing Environments</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200" style={{ transform: isEnvManagerOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isEnvManagerOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <ManagingEnvironments />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsMoreEnvManager(!isMoreEnvManager)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">1.5.</span>
                                            <span className="font-semibold text-white text-lg">More about managing Environments</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200" style={{ transform: isMoreEnvManager ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isMoreEnvManager && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <MoreEnvironmentActions />
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Módulo 2: Jupyter */}
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden mb-12">
                        <button
                            onClick={() => setIsSection2Open(!isSection2Open)}
                            className="w-full px-6 py-5 flex items-center justify-between text-left bg-slate-900 hover:bg-slate-800/60 transition border-b border-slate-800/80"
                        >
                            <div className="flex items-center space-x-4">
                                <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-mono text-base font-bold">
                                    2
                                </div>
                                <span className="text-xl font-bold text-white tracking-tight">Jupyter Lab</span>
                            </div>
                            <span
                                className="text-slate-400 text-sm transform transition-transform duration-200"
                                style={{ transform: isSection2Open ? 'rotate(180deg)' : 'rotate(0deg)' }}
                            >
                                ▼
                            </span>
                        </button>

                        {isSection2Open && (

                            <div className="p-6 space-y-6 bg-slate-950/40">

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsWhatIsJNOpen(!isWhatIsJNOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">2.1.</span>
                                            <span className="font-semibold text-white text-lg">What is Jupyter Notebook</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200" style={{ transform: isWhatIsJNOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isWhatIsJNOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <WhatIsJupyterNotebook />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsInstallJupyter(!isInstallJupyter)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">2.2.</span>
                                            <span className="font-semibold text-white text-lg">Install Jupyter Notebook</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200" style={{ transform: isInstallJupyter ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isInstallJupyter && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <InstallingJupyter />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsLaunchNotebookServerOpen(!isLaunchNotebookServerOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">2.3.</span>
                                            <span className="font-semibold text-white text-lg">Launching a Notebook Server</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200" style={{ transform: isLaunchNotebookServerOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isLaunchNotebookServerOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <LaunchingNotebookServer />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsLaunchNotebookServerOpen(!isLaunchNotebookServerOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">2.3.</span>
                                            <span className="font-semibold text-white text-lg">Launching a Notebook Server</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200" style={{ transform: isLaunchNotebookServerOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isLaunchNotebookServerOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <LaunchingNotebookServer />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsNotebookInterfaceOpen(!isNotebookInterfaceOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">2.5.</span>
                                            <span className="font-semibold text-white text-lg">Notebook Interface</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200" style={{ transform: isNotebookInterfaceOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isNotebookInterfaceOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <NotebookInterface />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsMarkdownCellsOpen(!isMarkdownCellsOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">2.6.</span>
                                            <span className="font-semibold text-white text-lg">Markdown cells</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200" style={{ transform: isMarkdownCellsOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isMarkdownCellsOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <MarkdownCells />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsMagicKeywordsOpen(!isMargicKeywordsOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">2.6.</span>
                                            <span className="font-semibold text-white text-lg">Magic Keywords</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200" style={{ transform: isMargicKeywordsOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isMargicKeywordsOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <MagicKeywords />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsNotebookConvertOpen(!isNotebookConvertOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">2.8.</span>
                                            <span className="font-semibold text-white text-lg">Converting a Slideshow</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200" style={{ transform: isNotebookConvertOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isNotebookConvertOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <ConvertingNotebooks />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsJupyterWorkspaceOverviewOpen(!isJupyterWorkspaceOverviewOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">2.9.</span>
                                            <span className="font-semibold text-white text-lg">Jupyter Workspace Overview</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200" style={{ transform: isJupyterWorkspaceOverviewOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isJupyterWorkspaceOverviewOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <JupyterWorkspaceOverview />
                                        </div>
                                    )}
                                </div>

                            </div>
                        )}
                    </div>

                    {/* Módulo 3: Numpy */}
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden mb-12">
                        <button
                            onClick={() => setIsNumpyOpen(!isNumpyOpen)}
                            className="w-full px-6 py-5 flex items-center justify-between text-left bg-slate-900 hover:bg-slate-800/60 transition border-b border-slate-800/80"
                        >
                            <div className="flex items-center space-x-4">
                                <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-mono text-base font-bold">
                                    3
                                </div>
                                <span className="text-xl font-bold text-white tracking-tight">Numpy</span>
                            </div>
                            <span
                                className="text-slate-400 text-sm transform transition-transform duration-200"
                                style={{ transform: isNumpyOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                            >
                                ▼
                            </span>
                        </button>

                        {isNumpyOpen && (

                            <div className="p-6 space-y-6 bg-slate-950/40">
                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsNumpyInstructorOpen(!isNumpyInstructorOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">1.1.</span>
                                            <span className="font-semibold text-white text-lg">Numpy Instructors</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200" style={{ transform: isNumpyInstructorOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isNumpyInstructorOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <NumpyInstructorsOverview />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsWhyUseNumpyOpen(!isWhyUseNumpyOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">3.2.</span>
                                            <span className="font-semibold text-white text-lg">Why to use numpy</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200" style={{ transform: isWhyUseNumpyOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isWhyUseNumpyOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <WhyUseNumpy />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsCreatingSavingNdarraysOpen(!isCreatingSavingNdarraysOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">3.3.</span>
                                            <span className="font-semibold text-white text-lg">Creating and Saving Ndarrays</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200" style={{ transform: isCreatingSavingNdarraysOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isCreatingSavingNdarraysOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <CreatingSavingNdarrays />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsAccessDeleteInsertNdarraysOpen(!isAccessDeleteInsertNdarraysOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">3.6.</span>
                                            <span className="font-semibold text-white text-lg">Delete, Insert and append ndarrays</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200" style={{ transform: isAccessDeleteInsertNdarraysOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isAccessDeleteInsertNdarraysOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <AccessDeleteInsertNdarrays />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsBuiltinOpen(!isBuiltinOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">3.6.</span>
                                            <span className="font-semibold text-white text-lg">Ndarrays Built-in functions</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200" style={{ transform: isBuiltinOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isBuiltinOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <BuiltinFunctionsNdarrays />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsAccessDeleteInsertNdarraysOpen(!isAccessDeleteInsertNdarraysOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">3.6.</span>
                                            <span className="font-semibold text-white text-lg">Delete, Insert and append ndarrays</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200" style={{ transform: isAccessDeleteInsertNdarraysOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isAccessDeleteInsertNdarraysOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <AccessDeleteInsertNdarrays />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsSlicingOpen(!isSlicingOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">3.10.</span>
                                            <span className="font-semibold text-white text-lg">Slicing ndarrays</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200" style={{ transform: isSlicingOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isSlicingOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <SlicingNdarrays />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsBoolOpen(!isBoolOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">3.12.</span>
                                            <span className="font-semibold text-white text-lg">Sort</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200" style={{ transform: isBoolOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isBoolOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <BooleanSetSortNdarrays />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsArithmeticBroadcastingNdarraysOpen(!isArithmeticBroadcastingNdarraysOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">3.13.</span>
                                            <span className="font-semibold text-white text-lg">Broadcasting</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200" style={{ transform: isArithmeticBroadcastingNdarraysOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isArithmeticBroadcastingNdarraysOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <ArithmeticBroadcastingNdarrays />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsGlossaryOpen(!isGlossaryOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">3.14.</span>
                                            <span className="font-semibold text-white text-lg">Glossary</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200" style={{ transform: isGlossaryOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isGlossaryOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <NumpyGlossary />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsProjectOpen(!isProjectOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">3.15.</span>
                                            <span className="font-semibold text-white text-lg">Project</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200" style={{ transform: isProjectOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isProjectOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <NumpyMiniProject />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsMeanNormOpen(!isMeanNormOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">3.17.</span>
                                            <span className="font-semibold text-white text-lg">Project</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200" style={{ transform: isMeanNormOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isMeanNormOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <MeanNormalizationDataSeparation />
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Module 4: Pandas */}
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden mb-12">
                        <button
                            onClick={() => setIsPandasOpen(!isPandasOpen)}
                            className="w-full px-6 py-5 flex items-center justify-between text-left bg-slate-900 hover:bg-slate-800/60 transition border-b border-slate-800/80"
                        >
                            <div className="flex items-center space-x-4">
                                <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-mono text-base font-bold">
                                    4
                                </div>
                                <span className="text-xl font-bold text-white tracking-tight">Pandas</span>
                            </div>
                            <span
                                className="text-slate-400 text-sm transform transition-transform duration-200"
                                style={{ transform: isPandasOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                            >
                                ▼
                            </span>
                        </button>

                        {isPandasOpen && (
                            <div className="p-6 space-y-6 bg-slate-950/40">

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsPandasIntroOpen(!isPandasIntroOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">4.1.</span>
                                            <span className="font-semibold text-white text-lg">Pandas Intro</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200" style={{ transform: isPandasIntroOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isPandasIntroOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <IntroductionToPandas />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsPandasSeriesOpen(!isPandasSeriesOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">4.2.</span>
                                            <span className="font-semibold text-white text-lg">Pandas Series</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200" style={{ transform: isPandasSeriesOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isPandasSeriesOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <CreatingPandasSeries />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsAccessDelOpen(!isAccessDelOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">4.3.</span>
                                            <span className="font-semibold text-white text-lg">Access and Deleting Pandas Series</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200" style={{ transform: isAccessDelOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isAccessDelOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <AccessingDeletingPandasSeries />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsArithmeticOpsOpen(!isArithmeticOpsOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">4.4.</span>
                                            <span className="font-semibold text-white text-lg">Arihtmetic operations</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200" style={{ transform: isArithmeticOpsOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isArithmeticOpsOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <ArithmeticOperationsPandasSeries />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsSunPlanetsOpen(!isSunPlanetsOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">4.5.</span>
                                            <span className="font-semibold text-white text-lg">Sun planets practice</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200" style={{ transform: isSunPlanetsOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isSunPlanetsOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <SunPlanetsPractice />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsPandasFrameOpen(!isPandasFrameOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">4.6.</span>
                                            <span className="font-semibold text-white text-lg">DataFrame</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200" style={{ transform: isPandasFrameOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isPandasFrameOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <CreatingPandasDataFrames />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsPandasAccessOpen(!isPandasAccessOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">4.7.</span>
                                            <span className="font-semibold text-white text-lg">DataFrame Access</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200" style={{ transform: isPandasAccessOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isPandasAccessOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <AccessingElementsDataFrames />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsDealingNanOpen(!isDealingNanOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">4.8.</span>
                                            <span className="font-semibold text-white text-lg">Dealing with NaN values</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200" style={{ transform: isDealingNanOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isDealingNanOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <DealingWithNaN />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsManipulatePracticeOpen(!isManipulatePracticeOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">4.9.</span>
                                            <span className="font-semibold text-white text-lg">Manipulation Practice</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200" style={{ transform: isManipulatePracticeOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isManipulatePracticeOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <ManipulateDataFramePractice />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsLoadingOpen(!isLoadingOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">4.10.</span>
                                            <span className="font-semibold text-white text-lg">Loading Panda DataFrame</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200" style={{ transform: isLoadingOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isLoadingOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <LoadingDataPandasDataFrame />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsPanGlossaryOpen(!isPanGlossaryOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">4.11.</span>
                                            <span className="font-semibold text-white text-lg">Glossary</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200" style={{ transform: isPanGlossaryOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isPanGlossaryOpen && (
                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <PandasGlossary />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsStockProject(!isStockProject)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">4.12.</span>
                                            <span className="font-semibold text-white text-lg">Project</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200" style={{ transform: isStockProject ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isStockProject && (
                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <StockDataMiniProject />
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}

                    </div>

                    {/* Module 5: Matplotlib */}
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden mb-12">
                        <button
                            onClick={() => setIsMatOpen(!isMatOpen)}
                            className="w-full px-6 py-5 flex items-center justify-between text-left bg-slate-900 hover:bg-slate-800/60 transition border-b border-slate-800/80"
                        >
                            <div className="flex items-center space-x-4">
                                <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-mono text-base font-bold">
                                    5
                                </div>
                                <span className="text-xl font-bold text-white tracking-tight">Matplotlib</span>
                            </div>
                            <span
                                className="text-slate-400 text-sm transform transition-transform duration-200"
                                style={{ transform: isMatOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}
                            >
                                ▼
                            </span>
                        </button>

                        {isMatOpen && (
                            <div className="p-6 space-y-6 bg-slate-950/40">

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsIntroMatOpen(!isIntroMatOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">5.1.</span>
                                            <span className="font-semibold text-white text-lg">Matplotlib Intro</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isIntroMatOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isIntroMatOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <IntroToMatplotlib />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsTidyOpen(!isTidyOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">5.2.</span>
                                            <span className="font-semibold text-white text-lg">Tidy Data</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isTidyOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isTidyOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <TidyData />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsBarOpen(!isBarOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">5.3.</span>
                                            <span className="font-semibold text-white text-lg">Bar Charts</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isBarOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isBarOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <BarCharts />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsRelativeOpen(!isRelativeOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">5.4.</span>
                                            <span className="font-semibold text-white text-lg">Absolute vs. Relative</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isRelativeOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isRelativeOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <AbsoluteVsRelativeFrequency />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsMissingOpen(!isMissingOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">5.5.</span>
                                            <span className="font-semibold text-white text-lg">Counting Missing Data</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isMissingOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isMissingOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <CountingMissingData />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsPracticeOpen(!isPracticeOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">5.6.</span>
                                            <span className="font-semibold text-white text-lg">Bar Chart Practice</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isPracticeOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isPracticeOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <BarChartPractice />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsPieOpen(!isPieOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">5.7.</span>
                                            <span className="font-semibold text-white text-lg">Pie Chart</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isPieOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isPieOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <PieCharts />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsHistOpen(!isHistOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">5.8.</span>
                                            <span className="font-semibold text-white text-lg">Histogram</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isHistOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isHistOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <Histograms />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsHistPracOpen(!isHistPracOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">5.9.</span>
                                            <span className="font-semibold text-white text-lg">Histogram Practice</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isHistPracOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isHistPracOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <HistogramPractice />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsFigOpen(!isFigOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">5.10.</span>
                                            <span className="font-semibold text-white text-lg">Figures, Axes and Subplots</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isHistPracOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isFigOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <FiguresAxesSubplots />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsDiscreteOpen(!isDiscreteOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">5.13.</span>
                                            <span className="font-semibold text-white text-lg">Choosing Plot Discrete Data</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isDiscreteOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isDiscreteOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <ChoosingPlotDiscreteData />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsLimOpen(!isLimOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">5.12.</span>
                                            <span className="font-semibold text-white text-lg">Outlier and Axis Limits</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isLimOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isLimOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <OutliersAndAxisLimits />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsScaleOpen(!isScaleOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">5.14.</span>
                                            <span className="font-semibold text-white text-lg">Scale and Transformation</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isScaleOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isScaleOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <ScalesAndTransformations />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsScalePracOpen(!isScalePracOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">5.15.</span>
                                            <span className="font-semibold text-white text-lg">Scale and Transformation Practice</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isScalePracOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isScalePracOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <ScalesAndTransformationPractice />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsKernelOpen(!isKernelOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">5.16.</span>
                                            <span className="font-semibold text-white text-lg">Kernel Estimation Density</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isKernelOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isKernelOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <KernelDensityEstimation />
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Module 5.1: Matplotlib and Seaborn */}
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden mb-12">
                        <button
                            onClick={() => setIsMat2Open(!isMat2Open)}
                            className="w-full px-6 py-5 flex items-center justify-between text-left bg-slate-900 hover:bg-slate-800/60 transition border-b border-slate-800/80"
                        >
                            <div className="flex items-center space-x-4">
                                <div className="w-10 h-10 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-mono text-base font-bold">
                                    6
                                </div>
                                <span className="text-xl font-bold text-white tracking-tight">Matplotlib and Seaborn part 2</span>
                            </div>
                            <span
                                className="text-slate-400 text-sm transform transition-transform duration-200"
                                style={{ transform: isMat2Open ? 'rotate(180deg)' : 'rotate(0deg)' }}
                            >
                                ▼
                            </span>
                        </button>

                        {isMat2Open && (
                            <div className="p-6 space-y-6 bg-slate-950/40">

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsScatterOpen(!isScatterOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">6.1.</span>
                                            <span className="font-semibold text-white text-lg">Scatterplots and Correlation</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isScatterOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isScatterOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <ScatterplotsAndCorrelation />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsOverOpen(!isOverOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">6.2.</span>
                                            <span className="font-semibold text-white text-lg">Overplotting, Transparency, and Jitter</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isOverOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isOverOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <OverplottingTransparencyJitter />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsHeatOpen(!isHeatOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">6.3.</span>
                                            <span className="font-semibold text-white text-lg">Heat Maps</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isHeatOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isHeatOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <HeatMaps />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsScatterPracOpen(!isScatterPracOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">6.4.</span>
                                            <span className="font-semibold text-white text-lg">Scatterplot Practice</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isScatterPracOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isScatterPracOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <ScatterplotPractice />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsViolinOpen(!isViolinOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">6.5.</span>
                                            <span className="font-semibold text-white text-lg">Violin plots</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isViolinOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isViolinOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <ViolinPlots />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsBoxOpen(!isBoxOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">6.6.</span>
                                            <span className="font-semibold text-white text-lg">Box plots</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isBoxOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isBoxOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <BoxPlots />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsClusterOpen(!isClusterOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">6.7.</span>
                                            <span className="font-semibold text-white text-lg">Clustered Bar Charts</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isClusterOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isClusterOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <ClusteredBarCharts />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsClusterPracOpen(!isClusterPracOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">6.8.</span>
                                            <span className="font-semibold text-white text-lg">Categorical Plot Practice</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isClusterPracOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isClusterPracOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <CategoricalPlotPractice />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsFacOpen(!isFacOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">6.9.</span>
                                            <span className="font-semibold text-white text-lg">Faceting</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isFacOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isFacOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <Faceting />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsAdapOpen(!isAdapOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">6.10.</span>
                                            <span className="font-semibold text-white text-lg">Adaptation of Univariate Plots</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isAdapOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isAdapOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <AdaptationOfUnivariatePlots />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsLineOpen(!isLineOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">6.11.</span>
                                            <span className="font-semibold text-white text-lg">Line Plots</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isLineOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isLineOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <LinePlots />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsAddOpen(!isAddOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">6.12.</span>
                                            <span className="font-semibold text-white text-lg">Additional Plots Practice</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isAddOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isAddOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <AdditionalPlotPractice />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsMatGlossOpen(!isMatGlossOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">6.13.</span>
                                            <span className="font-semibold text-white text-lg">Glossary</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isMatGlossOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isMatGlossOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <MatplotlibSeabornGlossary />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsMultOpen(!isMultOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">6.14.</span>
                                            <span className="font-semibold text-white text-lg">Multivariate Visualizations</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isMultOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isMultOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <MultivariateVisualization />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsSwarmOpen(!isSwarmOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">6.15.</span>
                                            <span className="font-semibold text-white text-lg">Swarm plots</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isSwarmOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isSwarmOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <SwarmPlots />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsRugOpen(!isRugOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">6.16.</span>
                                            <span className="font-semibold text-white text-lg">Rug and Strip plots</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isRugOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isRugOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <RugAndStripPlots />
                                        </div>
                                    )}
                                </div>

                                <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden mt-4">
                                    <button
                                        onClick={() => setIsStackedOpen(!isStackedOpen)}
                                        className="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-slate-800/40 transition"
                                    >
                                        <div className="flex items-center space-x-3">
                                            <span className="text-emerald-400 font-mono font-bold text-lg">6.17.</span>
                                            <span className="font-semibold text-white text-lg">Stacked plots</span>
                                        </div>
                                        <span className="text-slate-400 text-sm transform transition-transform duration-200"
                                            style={{ transform: isStackedOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                                            ▼
                                        </span>
                                    </button>

                                    {isStackedOpen && (

                                        <div className="px-5 pb-6 pt-2 border-t border-slate-800/60 text-slate-300 text-sm leading-relaxed space-y-4 bg-slate-950/50">
                                            {/* Instanciamos nuestro nuevo componente aquí */}
                                            <StackedPlots />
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