import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Settings,
    Volume2,
    VolumeX,
    Layers,
    ChevronLeft,
    ChevronRight,
    Maximize2,
    Minimize2,
    LayoutGrid,
    BookOpen
} from 'lucide-react';

const ControlPanel = ({
    currentPage,
    totalPages,
    isMuted,
    setIsMuted,
    onPrev,
    onNext,
    isWebView,
    toggleView,
    openVisualIndex
}) => {
    const [isOpen, setIsOpen] = useState(false);

    const progress = ((currentPage + 1) / totalPages) * 100;

    return (
        <div className="fixed bottom-8 right-8 z-[100] flex flex-col items-end gap-4">

            {/* Reading Progress Indicator */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="bg-white/80 backdrop-blur-md border border-slate-200 px-4 py-2 rounded-full shadow-lg flex items-center gap-3"
                    >
                        <div className="w-32 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                            <motion.div
                                className="h-full bg-brand-accent"
                                initial={{ width: 0 }}
                                animate={{ width: `${progress}%` }}
                            />
                        </div>
                        <span className="text-xs font-bold text-slate-500 min-w-[50px]">
                            {currentPage + 1} / {totalPages}
                        </span>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="flex items-center gap-3">
                {/* Main Control Cluster */}
                <AnimatePresence>
                    {isOpen && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, x: 20 }}
                            animate={{ opacity: 1, scale: 1, x: 0 }}
                            exit={{ opacity: 0, scale: 0.9, x: 20 }}
                            className="flex items-center gap-2 bg-white/90 backdrop-blur-xl border border-slate-200 p-2 rounded-2xl shadow-2xl"
                        >
                            <button
                                onClick={toggleView}
                                className="p-3 hover:bg-slate-100 rounded-xl transition-colors text-slate-600 flex items-center gap-2"
                                title={isWebView ? "Switch to Book View" : "Switch to Web View"}
                            >
                                {isWebView ? <BookOpen size={20} /> : <LayoutGrid size={20} />}
                            </button>

                            <div className="w-px h-6 bg-slate-200 mx-1" />

                            <button
                                onClick={() => setIsMuted(!isMuted)}
                                className="p-3 hover:bg-slate-100 rounded-xl transition-colors text-brand-accent"
                            >
                                {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                            </button>

                            <button
                                onClick={openVisualIndex}
                                className="p-3 hover:bg-slate-100 rounded-xl transition-colors text-slate-600"
                                title="Visual Index"
                            >
                                <Layers size={20} />
                            </button>

                            <div className="w-px h-6 bg-slate-200 mx-1" />

                            <div className="flex items-center gap-1 bg-slate-50 rounded-lg p-1">
                                <button
                                    onClick={onPrev}
                                    disabled={currentPage === 0}
                                    className="p-2 hover:bg-white enabled:shadow-sm disabled:opacity-30 rounded-md transition-all"
                                >
                                    <ChevronLeft size={18} />
                                </button>
                                <button
                                    onClick={onNext}
                                    disabled={currentPage >= totalPages - 1}
                                    className="p-2 hover:bg-white enabled:shadow-sm disabled:opacity-30 rounded-md transition-all"
                                >
                                    <ChevronRight size={18} />
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Toggle Button */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-xl transition-all duration-500 rotate-0 ${isOpen ? 'bg-brand-dark text-white rotate-90' : 'bg-brand-accent text-white hover:scale-110'
                        }`}
                >
                    {isOpen ? <Settings size={24} /> : <Settings size={28} />}
                </button>
            </div>
        </div>
    );
};

export default ControlPanel;
