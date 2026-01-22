import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SplashLoader = ({ onComplete }) => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(timer);
                    setTimeout(onComplete, 500);
                    return 100;
                }
                return prev + 2;
            });
        }, 30);
        return () => clearInterval(timer);
    }, [onComplete]);

    return (
        <motion.div
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[1000] bg-brand-dark flex flex-col items-center justify-center"
        >
            <div className="relative">
                {/* Science Animation Container */}
                <motion.div
                    animate={{
                        rotate: 360,
                        scale: [1, 1.1, 1]
                    }}
                    transition={{
                        rotate: { duration: 10, repeat: Infinity, ease: "linear" },
                        scale: { duration: 2, repeat: Infinity }
                    }}
                    className="w-32 h-32 border-4 border-brand-accent/20 rounded-full flex items-center justify-center relative"
                >
                    <div className="w-24 h-24 border-b-4 border-brand-accent rounded-full absolute"></div>
                    <div className="w-16 h-16 border-t-4 border-cyan-300 rounded-full absolute"></div>
                </motion.div>

                {/* Central Atom/Science Icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                        animate={{ opacity: [0.5, 1, 0.5] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="w-4 h-4 bg-brand-accent rounded-full shadow-[0_0_15px_#38bdf8]"
                    />
                </div>
            </div>

            <div className="mt-12 text-center w-64">
                <h1 className="text-white font-serif text-2xl font-bold tracking-widest mb-4">EDUMAG SCIENCE</h1>
                <div className="w-full h-1 bg-white/10 rounded-full overflow-hidden mb-2">
                    <motion.div
                        className="h-full bg-gradient-to-r from-brand-accent to-cyan-300"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                    />
                </div>
                <div className="flex justify-between text-[10px] text-brand-accent font-mono uppercase tracking-widest">
                    <span>Initializing Engine</span>
                    <span>{progress}%</span>
                </div>
            </div>
        </motion.div>
    );
};

export default SplashLoader;
