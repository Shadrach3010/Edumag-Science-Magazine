import React, { forwardRef, useState } from 'react';
import PageWrapper from '../common/PageWrapper';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Play, ChevronRight, RotateCcw, Beaker } from 'lucide-react';
import { experimentSteps } from '../../data/experimentData';
import { useLocalStorage } from '../../hooks/useLocalStorage';

const ExperimentPage = forwardRef((props, ref) => {
    const [currentStep, setCurrentStep] = useLocalStorage('lava-lamp-step', 0);
    const [isCompleted, setIsCompleted] = useLocalStorage('lava-lamp-completed', false);

    const handleNext = () => {
        if (currentStep < experimentSteps.length - 1) {
            setCurrentStep(prev => prev + 1);
        } else {
            setIsCompleted(true);
        }
    };

    const handleReset = () => {
        setCurrentStep(0);
        setIsCompleted(false);
    };

    return (
        <PageWrapper ref={ref} {...props} title="DIY Science: Lava Lamp">
            <div className="h-full flex flex-col">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-brand-accent/10 rounded-lg text-brand-accent">
                            <Beaker size={24} />
                        </div>
                        <div>
                            <h2 className="text-2xl font-serif font-bold text-slate-800 leading-none">Lava Lamp</h2>
                            <span className="text-xs text-slate-500 uppercase tracking-wider font-bold">Experiment #01</span>
                        </div>
                    </div>
                    <div className="text-sm font-mono text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                        Step {currentStep + 1} / {experimentSteps.length}
                    </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full h-2 bg-slate-200 rounded-full mb-6 overflow-hidden">
                    <motion.div
                        className="h-full bg-brand-accent"
                        initial={{ width: 0 }}
                        animate={{ width: `${((currentStep + 1) / experimentSteps.length) * 100}%` }}
                        transition={{ duration: 0.5 }}
                    />
                </div>

                {/* Content Area - Fixed height container to prevent collapse */}
                <div className="flex-grow relative overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm min-h-[400px]">
                    <AnimatePresence mode="wait">
                        {!isCompleted ? (
                            <motion.div
                                key={currentStep}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.4, ease: "easeInOut" }}
                                className="absolute inset-0 flex flex-col"
                            >
                                <div className="h-1/2 relative overflow-hidden group">
                                    <img
                                        src={experimentSteps[currentStep].image}
                                        alt={experimentSteps[currentStep].title}
                                        className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent flex items-end p-6">
                                        <h3 className="text-3xl font-bold text-white font-serif tracking-wide">{experimentSteps[currentStep].title}</h3>
                                    </div>
                                </div>
                                <div className="p-8 flex-grow flex flex-col justify-between bg-white">
                                    <p className="text-lg text-slate-600 leading-relaxed font-medium">
                                        {experimentSteps[currentStep].description}
                                    </p>

                                    <div className="flex justify-end mt-4">
                                        <button
                                            onClick={handleNext}
                                            className="group flex items-center gap-3 px-8 py-4 bg-slate-900 text-white rounded-xl hover:bg-brand-accent transition-all shadow-lg hover:shadow-brand-accent/30"
                                        >
                                            <span className="font-bold tracking-wide">{currentStep === experimentSteps.length - 1 ? "Finish Experiment" : "Next Step"}</span>
                                            <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="completed"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-green-50 to-emerald-100/50"
                            >
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                                    className="w-24 h-24 bg-green-500 text-white rounded-full flex items-center justify-center mb-6 shadow-xl shadow-green-500/30"
                                >
                                    <CheckCircle size={48} />
                                </motion.div>
                                <h3 className="text-4xl font-serif font-bold text-slate-800 mb-4">Success!</h3>
                                <p className="text-slate-600 mb-8 max-w-sm text-lg">
                                    You've successfully mastered the Lava Lamp experiment. You're one step closer to becoming a master scientist.
                                </p>
                                <button
                                    onClick={handleReset}
                                    className="flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 rounded-lg hover:border-brand-accent hover:text-brand-accent transition-colors text-slate-600 font-medium shadow-sm"
                                >
                                    <RotateCcw size={18} />
                                    Restart Experiment
                                </button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </PageWrapper>
    );
});

ExperimentPage.displayName = 'ExperimentPage';

export default ExperimentPage;
