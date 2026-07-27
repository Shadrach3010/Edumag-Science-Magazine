import React, { forwardRef } from 'react';
import PageWrapper from '../common/PageWrapper';

import Lab from "../../assets/lab.jpg"

const FeatureSpread = forwardRef((props, ref) => {
    const { title, subtitle, image, children, number } = props;
    return (
        <PageWrapper ref={ref} number={number} title={title}>
            <article className="h-full flex flex-col">
                {/* Hero Section */}
                <div className="relative h-1/3 mb-6 rounded-lg overflow-hidden shadow-md group">
                    <img
                        src={Lab}
                        alt="Feature Hero"
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-6">
                        <span className="inline-block px-2 py-1 mb-2 text-xs font-bold tracking-widest text-white uppercase bg-brand-accent rounded-sm">
                            Breakthrough
                        </span>
                        <h2 className="text-3xl font-serif font-bold text-white leading-tight mb-1">
                            {title || "The CRISPR Revolution"}
                        </h2>
                        <p className="text-slate-200 text-sm font-medium">
                            {subtitle || "Editing the Code of Life: Promises and Perils"}
                        </p>
                    </div>
                </div>

                {/* Two Column Layout */}
                <div className="flex-grow columns-1 md:columns-2 gap-8 text-sm leading-relaxed text-slate-700 text-justify">
                    {children || (
                        <>
                            <p className="mb-4 first-letter:text-4xl first-letter:font-serif first-letter:font-bold first-letter:text-slate-900 first-letter:mr-1 first-letter:float-left">
                                Imagine a world where genetic diseases are a thing of the past, where crops are immune to pests, and where the very building blocks of life can be rewritten as easily as correcting a typo in a document. This is not science fiction; this is the reality of CRISPR-Cas9.
                            </p>
                            <p className="mb-4">
                                Clustered Regularly Interspaced Short Palindromic Repeats, or CRISPR, is a powerful tool adapted from a natural defense mechanism in bacteria. When paired with the Cas9 enzyme, it acts as a pair of molecular scissors, capable of cutting DNA strands at precise locations.
                            </p>

                            <div className="break-inside-avoid my-6 p-4 bg-brand-accent/10 border-l-4 border-brand-accent rounded-r-lg">
                                <p className="font-serif text-lg italic text-brand-dark font-medium">
                                    "We are now the masters of our own evolution."
                                </p>
                            </div>

                            <p className="mb-4">
                                The implications are staggering. Clinical trials are already underway to treat sickle cell anemia and certain types of blindness. In agriculture, scientists are developing drought-resistant crops to combat food insecurity in a changing climate.
                            </p>
                            <p className="mb-4">
                                However, with great power comes great responsibility. The ability to edit the germline—changes that are passed down to future generations—raises profound ethical questions. Where do we draw the line between therapy and enhancement?
                            </p>
                            <p>
                                As we stand on the precipice of this new biological frontier, one thing is certain: the code of life is no longer written in stone. It is a living document, and we now hold the pen.
                            </p>
                        </>
                    )}
                </div>
            </article>
        </PageWrapper>
    );
});

FeatureSpread.displayName = 'FeatureSpread';

export default FeatureSpread;
