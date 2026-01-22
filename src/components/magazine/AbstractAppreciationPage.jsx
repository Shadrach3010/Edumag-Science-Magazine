import React, { forwardRef } from 'react';
import PageWrapper from '../common/PageWrapper';
import { motion } from 'framer-motion';
import { Heart, Star } from 'lucide-react';

import Ozman from "../../assets/new_bah.jpg"

const AbstractAppreciationPage = forwardRef(({ number }, ref) => {
    return (
        <PageWrapper ref={ref} number={number} title="Abstract & Appreciation">
            <div className="h-full flex flex-col">
                {/* Abstract Section */}
                <div className="mb-8">
                    <h2 className="text-3xl font-serif font-bold text-slate-800 mb-4">Abstract</h2>
                    <div className="relative p-6 bg-slate-50 rounded-xl border border-slate-100 italic text-slate-600 leading-relaxed text-lg">
                        <span className="absolute top-4 left-4 text-6xl text-slate-200 font-serif -z-10">"</span>
                        EduMag Science aims to bridge the gap between complex scientific theories and accessible, interactive learning. By leveraging modern web technologies, we transform static reading into an immersive journey of discovery.
                    </div>
                </div>

                {/* Image */}
                <div className="relative h-48 mb-8 rounded-xl overflow-hidden shadow-md">
                    <img
                        src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070"
                        alt="Team Collaboration"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent flex items-end p-4">
                        <span className="text-white font-bold tracking-wide">Built with Passion</span>
                    </div>
                </div>

                {/* Appreciation Section */}
                <div className="flex-grow">
                    <h2 className="text-2xl font-serif font-bold text-slate-800 mb-4 flex items-center gap-2">
                        <Heart className="text-red-500 fill-current" size={24} />
                        Appreciation
                    </h2>
                    <p className="text-slate-600 mb-6">
                        We extend our deepest gratitude to the open-source community, the educators who inspire us, and you, our reader. Your curiosity fuels our innovation.
                    </p>

                    <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-100">
                            <div className="flex items-center gap-2 mb-2 text-yellow-700 font-bold">
                                <Star size={16} className="fill-current" />
                                Contributors
                            </div>
                            <p className="text-sm text-slate-600">Designers, Developers, & Writers</p>
                        </div>
                        <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
                            <div className="flex items-center gap-2 mb-2 text-blue-700 font-bold">
                                <Star size={16} className="fill-current" />
                                Readers
                            </div>
                            <p className="text-sm text-slate-600">For exploring the unknown with us.</p>
                        </div>
                    </div>

                    {/* Special Appreciation */}
                    <div className="mt-6 bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center gap-6">
                        <div className="w-24 h-24 flex-shrink-0 rounded-full overflow-hidden border-4 border-brand-accent/20">
                            <img
                                src= {Ozman}
                                alt="Person"
                                className="w-full h-full object-cover"
                            />
                        </div>
                        <div>
                            <h3 className="text-xl font-serif font-bold text-slate-800">Mr. Osman Bah</h3>
                            <p className="text-brand-accent text-xs font-bold uppercase tracking-wider mb-2">Mentor & Guide</p>
                            <p className="text-slate-600 italic leading-relaxed text-sm">
                                "With deepest gratitude for his unwavering support, technical wisdom, and for pushing the boundaries of what we thought possible."
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </PageWrapper>
    );
});

AbstractAppreciationPage.displayName = 'AbstractAppreciationPage';

export default AbstractAppreciationPage;
