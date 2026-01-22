import React, { forwardRef } from 'react';
import PageWrapper from '../common/PageWrapper';
import { motion } from 'framer-motion';

const ArticlePage = forwardRef(({ article, number }, ref) => {
    const { title, subtitle, author, image, content, stats } = article;

    return (
        <PageWrapper ref={ref} number={number} title={title}>
            <div className="h-full flex flex-col">
                {/* Hero Section */}
                <div className="relative h-64 -mx-8 -mt-8 md:-mx-12 md:-mt-12 mb-8 overflow-hidden">
                    <motion.img
                        initial={{ scale: 1.1 }}
                        whileInView={{ scale: 1 }}
                        transition={{ duration: 1.5 }}
                        src={image}
                        alt={title}
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-paper via-transparent to-transparent" />
                    <div className="absolute bottom-0 left-0 p-8 md:p-12">
                        <motion.span
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="inline-block px-3 py-1 bg-brand-accent text-white text-xs font-bold uppercase tracking-widest mb-2"
                        >
                            Featured Article
                        </motion.span>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                            className="text-4xl font-serif font-bold text-slate-900 leading-tight"
                        >
                            {title}
                        </motion.h2>
                    </div>
                </div>

                {/* Content */}
                <div className="flex-grow overflow-y-auto pr-2">
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="flex items-center justify-between mb-6 border-b border-slate-200 pb-4"
                    >
                        <h3 className="text-xl text-slate-500 font-serif italic">{subtitle}</h3>
                        <span className="text-xs font-mono text-slate-400 uppercase">By {author}</span>
                    </motion.div>

                    <div className="prose prose-slate max-w-none">
                        {content.map((paragraph, idx) => (
                            <motion.p
                                key={idx}
                                initial={{ opacity: 0, y: 10 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 + (idx * 0.1) }}
                                className="mb-4 text-lg leading-relaxed text-slate-700 first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:float-left first-letter:mr-3 first-letter:mt-[-10px]"
                            >
                                {paragraph}
                            </motion.p>
                        ))}
                    </div>

                    {/* Stats Section if available */}
                    {stats && (
                        <div className="grid grid-cols-3 gap-4 mt-8 bg-slate-50 p-6 rounded-xl border border-slate-100">
                            {stats.map((stat, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ scale: 0.8, opacity: 0 }}
                                    whileInView={{ scale: 1, opacity: 1 }}
                                    transition={{ delay: 0.8 + (idx * 0.1), type: "spring" }}
                                    className="text-center"
                                >
                                    <div className="text-2xl font-bold text-brand-dark mb-1">{stat.value}</div>
                                    <div className="text-xs text-slate-500 uppercase tracking-wider">{stat.label}</div>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </PageWrapper>
    );
});

ArticlePage.displayName = 'ArticlePage';

export default ArticlePage;
