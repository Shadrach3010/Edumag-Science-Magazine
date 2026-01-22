import React, { useRef, useState, useEffect } from 'react';
import HTMLFlipBook from 'react-pageflip';
import ControlPanel from './ControlPanel';
import AmbientSound from './AmbientSound';
import VisualIndex from './VisualIndex';
import BackgroundParticles from './BackgroundParticles';

import FlipSound from '../../assets/book_page.mp3'

const BookContainer = ({ children }) => {
    const book = useRef(null);
    const [page, setPage] = useState(0);
    const [isWebView, setIsWebView] = useState(false);
    const [isMuted, setIsMuted] = useState(true);
    const [isIndexOpen, setIsIndexOpen] = useState(false);

    // Audio ref for page flip sound
    const audioRef = useRef(new Audio(FlipSound));

    // Extract page titles for the index
    const pageData = React.Children.map(children, (child) => ({
        title: child.props.title || child.type.displayName || child.type.name || "Untitled Page"
    }));

    const onFlip = (e) => {
        setPage(e.data);
        if (audioRef.current) {
            audioRef.current.currentTime = 0;
            audioRef.current.volume = 0.5;
            audioRef.current.play().catch(() => { });
        }
    };

    const nextFlip = () => {
        if (book.current) book.current.pageFlip().flipNext();
    };

    const prevFlip = () => {
        if (book.current) book.current.pageFlip().flipPrev();
    };

    const goToPage = (num) => {
        if (book.current) book.current.pageFlip().turnToPage(num);
        if (isWebView) {
            const el = document.getElementById(`web-page-${num}`);
            if (el) el.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <div className="h-screen w-full flex flex-col items-center justify-center bg-slate-900 overflow-hidden relative">
            <AmbientSound currentPage={page} isMuted={isMuted} />
            <BackgroundParticles />

            <VisualIndex
                isOpen={isIndexOpen}
                onClose={() => setIsIndexOpen(false)}
                pages={pageData}
                goToPage={goToPage}
                currentPage={page}
            />

            {/* Background Elements */}
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none"></div>

            {/* Content Container */}
            <div className={`relative z-10 transition-all duration-500 w-full h-full ${isWebView ? 'overflow-y-auto p-8' : 'flex items-center justify-center'}`}>

                {isWebView ? (
                    <div className="max-w-5xl mx-auto flex flex-col gap-16 pb-32 pt-10">
                        {React.Children.map(children, (child, index) => (
                            <div id={`web-page-${index}`} className="w-full shadow-2xl rounded-sm bg-white overflow-hidden">
                                {React.cloneElement(child, {
                                    number: index + 1,
                                    className: "w-full min-h-[1000px] h-auto overflow-visible"
                                })}
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="shadow-2xl">
                        <HTMLFlipBook
                            width={800}
                            height={1000}
                            size="stretch"
                            minWidth={500}
                            maxWidth={2000}
                            minHeight={600}
                            maxHeight={2500}
                            maxShadowOpacity={0.5}
                            showCover={true}
                            mobileScrollSupport={true}
                            onFlip={onFlip}
                            ref={book}
                            className="bg-white"
                            usePortrait={true}
                            startZIndex={0}
                            autoSize={true}
                            clickEventForward={true}
                            useMouseEvents={true}
                            swipeDistance={30}
                            showPageCorners={true}
                            disableFlipByClick={true}
                            drawShadow={true}
                        >
                            {children}
                        </HTMLFlipBook>
                    </div>
                )}
            </div>

            <ControlPanel
                currentPage={page}
                totalPages={React.Children.count(children)}
                isMuted={isMuted}
                setIsMuted={setIsMuted}
                onPrev={prevFlip}
                onNext={nextFlip}
                isWebView={isWebView}
                toggleView={() => setIsWebView(!isWebView)}
                openVisualIndex={() => setIsIndexOpen(true)}
            />
        </div>
    );
};

export default BookContainer;
