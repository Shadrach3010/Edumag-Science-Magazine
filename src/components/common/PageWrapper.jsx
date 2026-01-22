import React, { forwardRef } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const PageWrapper = forwardRef(({ children, number, className, title, editorImage, ...props }, ref) => {
    return (
        <div
            className={twMerge("page-content flex flex-col relative", className)}
            style={{ backgroundColor: className?.includes('bg-') ? undefined : '#fdfbf7', ...props.style }}
            ref={ref}
            data-density="hard"
            {...props}
        >
            {/* Rich Header */}
            <div className="h-16 border-b-2 border-brand-dark/10 flex items-center justify-between px-8 bg-white/50 backdrop-blur-sm">
                <div className="flex items-center gap-3">
                    {editorImage && (
                        <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-brand-accent shadow-sm">
                            <img src={editorImage} alt="Editor" className="w-full h-full object-cover" />
                        </div>
                    )}
                    <span className="font-serif font-bold text-slate-800 tracking-tight">{title || 'EduMag Science'}</span>
                </div>
                <span className="font-mono text-xs text-slate-400 tracking-widest uppercase">Issue #01</span>
            </div>

            {/* Main Content with Pattern Overlay */}
            <div className="flex-grow relative z-10 p-8 md:p-12 overflow-y-auto custom-scrollbar">
                {/* Subtle texture overlay */}
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 pointer-events-none mix-blend-multiply"></div>
                <div className="relative z-10">
                    {children}
                </div>
            </div>

            {/* Rich Footer */}
            <div className="h-12 border-t border-brand-dark/5 flex justify-between items-center px-8 bg-white/30 text-slate-500 text-xs font-serif">
                <span>www.edumagscience.com</span>
                <div className="flex items-center gap-2">
                    <span className="uppercase tracking-widest">Page</span>
                    <span className="font-bold text-brand-dark text-lg">{number}</span>
                </div>
            </div>

            {/* Binding Shadow Gradient */}
            <div
                className={clsx(
                    "absolute top-0 bottom-0 w-12 pointer-events-none z-20 opacity-15 mix-blend-multiply",
                    number % 2 === 0
                        ? "right-0 bg-gradient-to-l from-slate-900 via-slate-600/20 to-transparent"
                        : "left-0 bg-gradient-to-r from-slate-900 via-slate-600/20 to-transparent"
                )}
            />
        </div>
    );
});

PageWrapper.displayName = 'PageWrapper';

export default PageWrapper;
