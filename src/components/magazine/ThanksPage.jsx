import React, { forwardRef } from 'react';
import PageWrapper from '../common/PageWrapper';
import { motion } from 'framer-motion';
import { Heart, Globe, Mail } from 'lucide-react';

import Bah from '../../assets/ozmanBah.mp4';
import def from '../../assets/hqdefault.jpg'

const ThanksPage = forwardRef(({ number }, ref) => {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
                delayChildren: 0.3
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: { type: "spring", stiffness: 50 }
        }
    };

    return (
        <PageWrapper ref={ref} number={number} title="Gratitude & Growth">
            <motion.div
                className="h-full flex flex-col p-4 content-center justify-center"
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
            >

                {/* Hero Section */}
                <motion.div variants={itemVariants} className="text-center mb-10 pt-10">
                    <div className="inline-block p-4 bg-brand-accent/10 rounded-full mb-4">
                        <Heart className="w-12 h-12 text-brand-accent fill-current animate-pulse" />
                    </div>
                    <h2 className="text-4xl font-serif font-bold text-slate-800 mb-2">Thank You</h2>
                    <p className="text-slate-600 font-light max-w-md mx-auto">
                        For joining us on this intellectual voyage.
                    </p>
                </motion.div>

                {/* Mentor Tribute */}
                <motion.div variants={itemVariants} className="bg-gradient-to-br from-slate-50 to-white border border-slate-100 p-6 rounded-2xl shadow-sm mb-8 relative overflow-hidden group max-w-2xl mx-auto w-full">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-brand-accent/5 rounded-full -mr-16 -mt-16 transition-transform group-hover:scale-150 duration-700"></div>

                    <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2 relative z-10">
                        <span className="bg-brand-dark text-white text-xs px-2 py-1 rounded uppercase tracking-wider">Mentor Spotlight</span>
                        Mr. Osman Bah
                    </h3>

                    <p className="text-slate-600 italic mb-6 relative z-10">
                        "For opening my eyes to the world of design and the limitless possibilities of multimedia. Thank you for teaching me that technology is the canvas, and creativity is the paint."
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {[
                            { title: "Design Principles", icon: "🎨", desc: "Mastering visual hierarchy" },
                            { title: "Art of Multimedia", icon: "🎬", desc: "Crafting immersive experiences" },
                            { title: "Creative Vision", icon: "👁️", desc: "Merging art with tech" }
                        ].map((item, idx) => (
                            <motion.div
                                key={idx}
                                whileHover={{ y: -5 }}
                                className="bg-white p-3 rounded-lg border border-slate-100 shadow-sm text-center"
                            >
                                <span className="text-2xl mb-2 block">{item.icon}</span>
                                <h4 className="font-bold text-slate-700 text-sm">{item.title}</h4>
                                <p className="text-xs text-slate-500 mt-1">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Video Section */}
                <motion.div variants={itemVariants} className="mb-10 w-full max-w-2xl mx-auto">
                    <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2 justify-center">
                        <span className="bg-pink-500 text-white text-xs px-2 py-1 rounded uppercase tracking-wider">Showcase</span>
                        Cinematic Experience
                    </h3>
                    <div className="rounded-2xl overflow-hidden shadow-lg border border-slate-200 relative group aspect-video">
                        <video
                            src={Bah}
                            className="w-full h-full object-cover"
                            controls
                            muted
                            loop
                            poster={def}
                        />
                        <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/20 to-transparent"></div>
                    </div>
                    <p className="text-xs text-slate-400 mt-2 text-center italic">
                        "Visualizing complex data through motion."
                    </p>
                </motion.div>

                {/* Contact / Links */}
                <motion.div variants={itemVariants} className="grid grid-cols-2 gap-4 mt-auto max-w-2xl mx-auto w-full mb-10">
                    <a href="#" className="flex items-center gap-3 p-4 rounded-xl bg-slate-800 text-white hover:bg-slate-700 transition-colors group">
                        <Globe className="flex-shrink-0 group-hover:rotate-12 transition-transform" />
                        <div className="overflow-hidden">
                            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Website</p>
                            <p className="text-sm font-medium truncate">edumagscience.com</p>
                        </div>
                    </a>
                    <a href="#" className="flex items-center gap-3 p-4 rounded-xl bg-brand-accent text-white hover:bg-cyan-400 transition-colors group">
                        <Mail className="flex-shrink-0 group-hover:scale-110 transition-transform" />
                        <div className="overflow-hidden">
                            <p className="text-xs text-white/80 font-bold uppercase tracking-wider">Contact</p>
                            <p className="text-sm font-medium truncate">hello@edumag.com</p>
                        </div>
                    </a>
                </motion.div>

                {/* Footer Quote */}
                <motion.div variants={itemVariants} className="mt-8 text-center border-t border-slate-100 pt-6 pb-6">
                    <p className="font-serif italic text-slate-400 text-sm">
                        "Knowledge increases by sharing but not by saving."
                    </p>
                </motion.div>
            </motion.div>
        </PageWrapper>
    );
});

ThanksPage.displayName = 'ThanksPage';

export default ThanksPage;
