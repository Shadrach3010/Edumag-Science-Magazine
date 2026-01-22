import React, { forwardRef } from 'react';
import PageWrapper from '../common/PageWrapper';
import { motion } from 'framer-motion';

import space from "../../assets/space.jpg"
const CoverPage = forwardRef((props, ref) => {
    return (
        <PageWrapper ref={ref} {...props} className="p-0 overflow-hidden bg-brand-dark text-white">
            {/* Parallax Background Layer */}
            <div className="absolute inset-0 z-0">
                <img
                    src={space}
                    alt="Space Background"
                    className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-brand-dark/50" />
            </div>

            {/* Content Layer */}
            <div className="relative z-10 h-full flex flex-col p-8">
                {/* Header */}
                <div className="flex justify-between items-start border-b border-white/20 pb-4 mb-auto">
                    <div className="text-left">
                        <span className="block text-brand-accent tracking-[0.3em] text-xs uppercase font-bold">Issue #01</span>
                        <span className="block text-slate-300 text-xs uppercase tracking-widest">December 2025</span>
                    </div>
                    {/* <div className="text-right">
                        <span className="block text-white font-bold text-lg">$5.99</span>
                    </div> */}
                </div>

                {/* Main Title */}
                <div className="text-center my-8">
                    <motion.h1
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 1 }}
                        className="text-7xl md:text-8xl font-serif font-bold leading-none tracking-tighter"
                    >
                        EduMag
                        <span className="block text-4xl md:text-6xl text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-purple-500 mt-2">
                            Science
                        </span>
                    </motion.h1>
                </div>

                {/* Center Action */}
                <div className="text-center mb-12">
                    <motion.button
                        className="group relative px-10 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white font-medium tracking-wide overflow-hidden transition-all hover:bg-white/20 hover:scale-105 hover:shadow-[0_0_20px_rgba(56,189,248,0.5)]"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.2, duration: 0.5 }}
                        onClick={() => props.onStartClick && props.onStartClick()}
                    >
                        <span className="relative z-10">START READING</span>
                        <div className="absolute inset-0 bg-brand-accent/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                    </motion.button>
                </div>

                {/* Teasers Footer */}
                <div className="grid grid-cols-3 gap-4 mt-auto border-t border-white/20 pt-6">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 1.5 }}
                        className="text-left"
                    >
                        <span className="block text-brand-accent text-xs font-bold uppercase mb-1">Featured</span>
                        <h3 className="font-serif text-lg leading-tight">The Quantum Leap</h3>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 1.6 }}
                        className="text-center border-l border-r border-white/10"
                    >
                        <span className="block text-purple-400 text-xs font-bold uppercase mb-1">Exclusive</span>
                        <h3 className="font-serif text-lg leading-tight">AI Revolution</h3>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 1.7 }}
                        className="text-right"
                    >
                        <span className="block text-emerald-400 text-xs font-bold uppercase mb-1">DIY</span>
                        <h3 className="font-serif text-lg leading-tight">Lava Lamp Exp.</h3>
                    </motion.div>
                </div>
            </div>
        </PageWrapper>
    );
});

CoverPage.displayName = 'CoverPage';

export default CoverPage;
