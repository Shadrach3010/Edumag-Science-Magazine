import React, { forwardRef, useState } from 'react';
import PageWrapper from '../common/PageWrapper';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn, Info } from 'lucide-react';
import { galleryImages } from '../../data/galleryData';

const GalleryPage = forwardRef((props, ref) => {
    const [selectedImage, setSelectedImage] = useState(null);

    return (
        <PageWrapper ref={ref} {...props} title="Cosmic Gallery">
            <div className="h-full flex flex-col">
                <h2 className="text-3xl font-serif font-bold text-slate-800 mb-2">
                    Visualizing the Cosmos
                </h2>
                <p className="text-slate-500 mb-6 max-w-lg">
                    A curated collection of the most breathtaking phenomena in our universe, captured by the latest deep-space telescopes.
                </p>

                <div className="grid grid-cols-2 gap-4 auto-rows-fr flex-grow">
                    {galleryImages.map((img) => (
                        <motion.div
                            key={img.id}
                            className="relative group cursor-pointer rounded-lg overflow-hidden shadow-md aspect-square border-4 border-white"
                            whileHover={{ scale: 1.02, rotate: Math.random() * 2 - 1 }}
                            onClick={(e) => {
                                e.stopPropagation(); // Prevent page flip
                                setSelectedImage(img);
                            }}
                        >
                            <img
                                src={img.src}
                                alt={img.caption}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                                <span className="text-white font-bold font-serif">{img.caption}</span>
                                <div className="flex items-center gap-1 text-brand-accent text-xs mt-1">
                                    <ZoomIn size={14} />
                                    <span>View Details</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Detail Modal */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 z-50 bg-slate-900/95 backdrop-blur-sm flex flex-col items-center justify-center p-8"
                        onClick={(e) => {
                            e.stopPropagation();
                            setSelectedImage(null);
                        }}
                    >
                        <button
                            className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors p-2"
                            onClick={(e) => {
                                e.stopPropagation();
                                setSelectedImage(null);
                            }}
                        >
                            <X size={32} />
                        </button>

                        <motion.div
                            className="w-full max-w-lg bg-white rounded-lg overflow-hidden shadow-2xl"
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="relative aspect-video">
                                <img
                                    src={selectedImage.src}
                                    alt={selectedImage.caption}
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="p-6">
                                <h3 className="text-2xl font-serif font-bold text-slate-800 mb-2">{selectedImage.caption}</h3>
                                <div className="flex items-start gap-3 text-slate-600 leading-relaxed">
                                    <Info className="flex-shrink-0 mt-1 text-brand-accent" size={20} />
                                    <p>{selectedImage.details}</p>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </PageWrapper>
    );
});

GalleryPage.displayName = 'GalleryPage';

export default GalleryPage;
