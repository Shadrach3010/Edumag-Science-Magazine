import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Map as MapIcon, BookOpen, Microscope, Zap, HelpCircle, Heart } from 'lucide-react';

const VisualIndex = ({ isOpen, onClose, pages, goToPage, currentPage }) => {
    const getIcon = (title) => {
        if (title?.toLowerCase().includes('cover')) return <BookOpen />;
        if (title?.toLowerCase().includes('experiment')) return <Microscope />;
        if (title?.toLowerCase().includes('quiz')) return <HelpCircle />;
        if (title?.toLowerCase().includes('tech')) return <Zap />;
        if (title?.toLowerCase().includes('thank')) return <Heart />;
        return <MapIcon />;
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[110]"
                    />

                    {/* Sidebar */}
                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="fixed top-0 right-0 h-full w-80 bg-white shadow-2xl z-[120] flex flex-col"
                    >
                        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                            <div>
                                <h2 className="text-xl font-bold text-slate-800">Visual Index</h2>
                                <p className="text-xs text-slate-500 uppercase tracking-widest mt-1">Navigate your journey</p>
                            </div>
                            <button
                                onClick={onClose}
                                className="p-2 hover:bg-slate-100 rounded-full transition-colors"
                            >
                                <X size={20} />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-4 space-y-3">
                            {pages.map((p, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => {
                                        goToPage(idx);
                                        onClose();
                                    }}
                                    className={`w-full group flex items-center gap-4 p-4 rounded-2xl transition-all border ${currentPage === idx
                                            ? 'bg-brand-accent/10 border-brand-accent/50 shadow-sm'
                                            : 'bg-white border-transparent hover:border-slate-200 hover:bg-slate-50'
                                        }`}
                                >
                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${currentPage === idx ? 'bg-brand-accent text-white' : 'bg-slate-100 text-slate-500 group-hover:bg-white group-hover:text-brand-accent'
                                        }`}>
                                        {getIcon(p.title)}
                                    </div>
                                    <div className="text-left flex-1 min-w-0">
                                        <h4 className={`font-bold text-sm truncate ${currentPage === idx ? 'text-brand-dark' : 'text-slate-700'}`}>
                                            {p.title || `Page ${idx + 1}`}
                                        </h4>
                                        <p className="text-xs text-slate-400">Section {Math.floor(idx / 3) + 1}</p>
                                    </div>
                                    <span className="text-xs font-mono text-slate-300">0{idx + 1}</span>
                                </button>
                            ))}
                        </div>

                        <div className="p-6 bg-slate-50 border-t border-slate-100">
                            <p className="text-[10px] text-slate-400 text-center uppercase tracking-widest">
                                EduMag Science v1.0 • Professional Edition
                            </p>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default VisualIndex;
