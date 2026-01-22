import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import BookContainer from './components/layout/BookContainer';
import CoverPage from './components/magazine/CoverPage';
import FeatureSpread from './components/magazine/FeatureSpread';
import GalleryPage from './components/magazine/GalleryPage';
import ExperimentPage from './components/magazine/ExperimentPage';
import QuizPage from './components/magazine/QuizPage';
import PageWrapper from './components/common/PageWrapper';
import ArticlePage from './components/magazine/ArticlePage';
import TechPage from './components/magazine/TechPage';
import AbstractAppreciationPage from './components/magazine/AbstractAppreciationPage';
import ThanksPage from './components/magazine/ThanksPage';
import BackCover from './components/magazine/BackCover';
import SplashLoader from './components/layout/SplashLoader';
import CustomCursor from './components/common/CustomCursor';
import { articlesData } from './data/articlesData';
import Shadrach from "./assets/Shadrach.png"

function App() {
    const [isLoading, setIsLoading] = useState(true);

    return (
        <>
            <CustomCursor />
            <AnimatePresence mode="wait">
                {isLoading ? (
                    <SplashLoader key="loader" onComplete={() => setIsLoading(false)} />
                ) : (
                    <BookContainer key="content">
                        {/* Cover Page (Page 1) */}
                        <CoverPage number={1} title="Cover" />

                        {/* Intro Page (Page 2) */}
                        <PageWrapper
                            number={2}
                            title="Editor's Note"
                            editorImage={Shadrach}
                        >
                            <div className="h-full flex flex-col justify-center">
                                <h2 className="text-3xl font-serif font-bold text-slate-800 mb-6">Welcome to the Future</h2>
                                <p className="text-lg text-slate-600 leading-relaxed mb-4">
                                    Science is not just about facts; it's about the journey of discovery. In this issue, we explore the boundaries of the known universe, from the microscopic dance of cells to the vast expanse of the cosmos.
                                </p>
                                <p className="text-lg text-slate-600 leading-relaxed font-serif italic">
                                    "The important thing is not to stop questioning." - Albert Einstein
                                </p>
                                <div className="mt-8">
                                    <p className="font-bold text-slate-800">Shadrach E A Hingston</p>
                                    <p className="text-sm text-slate-500">Editor-in-Chief</p>
                                </div>
                            </div>
                        </PageWrapper>

                        {/* Abstract & Appreciation (Page 12) */}
                        <AbstractAppreciationPage number={3} />

                        {/* Feature Spread (Page 3) */}
                        <FeatureSpread number={4} />


                        {/* Dynamic Article Pages (Pages 5-9) */}
                        {articlesData.map((article, index) => {
                            const pageNum = 5 + index;
                            if (article.id === 'tech') {
                                return <TechPage key={article.id} number={pageNum} />;
                            }
                            return <ArticlePage key={article.id} number={pageNum} article={article} />;
                        })}

                        {/* Interactive Pages (Pages 10-12) */}
                        <GalleryPage number={5 + articlesData.length} />
                        <ExperimentPage number={5 + articlesData.length + 1} />

                        <QuizPage number={5 + articlesData.length + 2} />


                        {/* Thanks Page */}
                        <ThanksPage number={5 + articlesData.length + 3} />

                        {/* Back Cover (Page 13) */}
                        <BackCover number={5 + articlesData.length + 4} />

                    </BookContainer>
                )}
            </AnimatePresence>
        </>
    );
}

export default App;
