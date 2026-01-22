import React, { forwardRef } from 'react';
import PageWrapper from '../common/PageWrapper';

import Shadrach from "../../assets/Shadrach.png"

const BackCover = forwardRef(({ number }, ref) => {
    return (
        <PageWrapper ref={ref} number={number} title="Back Cover" className="bg-slate-900 text-white">
            <div className="h-full flex flex-col justify-between items-center text-center py-12 px-6 relative z-10">

                {/* Top Section */}
                <div>
                    <h2 className="text-5xl font-serif font-bold mb-2 tracking-tight text-cyan-400">EduMag</h2>
                    <span className="text-cyan-400 font-mono tracking-[0.5em] text-sm uppercase">Science Edition</span>
                </div>

                {/* Editor Message */}
                <div className="max-w-md bg-slate-800/50 p-8 rounded-2xl backdrop-blur-sm border border-slate-700">
                    <div className="w-24 h-24 mx-auto mb-6 rounded-full overflow-hidden border-4 border-cyan-500 shadow-lg shadow-cyan-500/20">
                        <img
                            src={Shadrach}
                            alt="Editor"
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <p className="text-slate-300 italic mb-6 leading-relaxed">
                        "Thank you for joining us on this journey through science. We hope this issue has sparked a flame of curiosity that will light your path to discovery."
                    </p>
                    <div className="border-t border-slate-700 pt-4">
                        <p className="font-bold text-white text-lg">Shadrach E A Hingston</p>
                        <p className="text-cyan-400 text-sm uppercase tracking-wider">Editor-in-Chief</p>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="w-full">
                    <p className="text-slate-500 text-sm mb-6">Next Issue: The Ocean Depths • Coming Soon</p>
                    <div className="flex justify-center gap-4 text-sm font-mono text-slate-400">
                        <span className="hover:text-white cursor-pointer transition-colors">INSTAGRAM</span>
                        <span>•</span>
                        <span className="hover:text-white cursor-pointer transition-colors">TWITTER</span>
                        <span>•</span>
                        <span className="hover:text-white cursor-pointer transition-colors">WEB</span>
                    </div>
                </div>
            </div>

            {/* Background Elements */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 pointer-events-none"></div>
        </PageWrapper>
    );
});

BackCover.displayName = 'BackCover';

export default BackCover;
