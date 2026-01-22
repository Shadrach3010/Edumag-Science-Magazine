import React, { forwardRef, useState, useEffect } from 'react';
import PageWrapper from '../common/PageWrapper';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Network, Zap, Terminal, X } from 'lucide-react';

const TechPage = forwardRef(({ number }, ref) => {
    const [text, setText] = useState('');
    const [sequenceActive, setSequenceActive] = useState(false);
    const [logs, setLogs] = useState([]);

    const fullText = "Artificial Intelligence is not just code; it is the mirror of our own evolution.";

    useEffect(() => {
        let i = 0;
        const interval = setInterval(() => {
            setText(fullText.slice(0, i));
            i++;
            if (i > fullText.length) clearInterval(interval);
        }, 50);
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        if (sequenceActive) {
            const sequence = [
                "Initializing Neural Link...",
                "Bypassing Security Protocols...",
                "Optimizing Synaptic Pathways...",
                "Downloading Knowledge Base...",
                "ACCESS GRANTED"
            ];
            setLogs([]);
            let i = 0;
            const interval = setInterval(() => {
                if (i < sequence.length) {
                    setLogs(prev => [...prev, sequence[i]]);
                    i++;
                } else {
                    clearInterval(interval);
                }
            }, 800);
            return () => clearInterval(interval);
        }
    }, [sequenceActive]);

    return (
        <PageWrapper ref={ref} number={number} title="Future Tech" className="bg-slate-900 text-white">
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
                {/* Animated Grid Lines */}
                <motion.div
                    animate={{ backgroundPosition: ['0% 0%', '100% 100%'] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 bg-[linear-gradient(rgba(0,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]"
                />
            </div>

            <div className="relative z-10 h-full flex flex-col">
                <div className="flex items-center gap-4 mb-8 border-b border-cyan-500/30 pb-4">
                    <div className="p-3 bg-cyan-500/10 rounded-lg border border-cyan-500/50 text-cyan-400">
                        <Cpu size={32} />
                    </div>
                    <div>
                        <h2 className="text-3xl font-mono font-bold text-cyan-400 tracking-tighter">NEURAL_NET</h2>
                        <span className="text-xs text-cyan-600 font-mono uppercase">System Status: Online</span>
                    </div>
                </div>

                <div className="flex-grow grid grid-cols-1 gap-6">
                    <div className="bg-slate-800/50 border border-cyan-500/20 p-6 rounded-xl backdrop-blur-sm">
                        <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                            <Network className="text-cyan-400" size={20} />
                            The Rise of AI
                        </h3>
                        <p className="font-mono text-cyan-100/80 leading-relaxed min-h-[60px]">
                            {text}<span className="animate-pulse">_</span>
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="bg-gradient-to-br from-purple-900/50 to-slate-900 border border-purple-500/30 p-4 rounded-xl"
                        >
                            <Zap className="text-purple-400 mb-2" />
                            <div className="text-2xl font-bold text-white">100T</div>
                            <div className="text-xs text-purple-300">Parameters</div>
                        </motion.div>
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="bg-gradient-to-br from-emerald-900/50 to-slate-900 border border-emerald-500/30 p-4 rounded-xl"
                        >
                            <Cpu className="text-emerald-400 mb-2" />
                            <div className="text-2xl font-bold text-white">5ms</div>
                            <div className="text-xs text-emerald-300">Latency</div>
                        </motion.div>
                    </div>

                    <div className="relative h-48 rounded-xl overflow-hidden border border-cyan-500/30 group">
                        <img
                            src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=2065"
                            alt="AI Visualization"
                            className="w-full h-full object-cover opacity-60 group-hover:opacity-80 transition-opacity duration-500"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={() => setSequenceActive(true)}
                                className="px-6 py-2 bg-cyan-500/20 border border-cyan-400 text-cyan-400 font-mono rounded hover:bg-cyan-500 hover:text-slate-900 transition-all"
                            >
                                INITIATE_SEQUENCE
                            </motion.button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Overlay Sequence */}
            <AnimatePresence>
                {sequenceActive && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-8 font-mono"
                    >
                        <button
                            onClick={() => setSequenceActive(false)}
                            className="absolute top-4 right-4 text-cyan-500 hover:text-white"
                        >
                            <X />
                        </button>
                        <div className="w-full max-w-md border border-cyan-500/30 bg-slate-900/50 p-6 rounded-lg shadow-[0_0_30px_rgba(0,255,255,0.1)]">
                            <div className="flex items-center gap-2 mb-4 border-b border-cyan-500/30 pb-2">
                                <Terminal size={18} className="text-cyan-400" />
                                <span className="text-cyan-400 text-sm">TERMINAL_OUTPUT</span>
                            </div>
                            <div className="space-y-2">
                                {logs.map((log, idx) => (
                                    <motion.div
                                        key={idx}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        className="text-green-400 text-sm"
                                    >
                                        {`> ${log}`}
                                    </motion.div>
                                ))}
                                <motion.div
                                    animate={{ opacity: [0, 1] }}
                                    transition={{ repeat: Infinity, duration: 0.8 }}
                                    className="w-2 h-4 bg-green-400 inline-block align-middle ml-1"
                                />
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </PageWrapper>
    );
});

TechPage.displayName = 'TechPage';

export default TechPage;
