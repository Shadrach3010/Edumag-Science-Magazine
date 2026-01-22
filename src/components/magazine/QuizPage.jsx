import React, { forwardRef, useState } from 'react';
import PageWrapper from '../common/PageWrapper';
import { motion } from 'framer-motion';
import { Check, X, Award } from 'lucide-react';
import { quizQuestions } from '../../data/quizData';
import { clsx } from 'clsx';

const QuizPage = forwardRef((props, ref) => {
    const [answers, setAnswers] = useState({});
    const [showResults, setShowResults] = useState(false);

    const questions = quizQuestions;

    const handleSelect = (qId, option) => {
        if (showResults) return;
        setAnswers(prev => ({ ...prev, [qId]: option }));
    };

    const calculateScore = () => {
        let score = 0;
        questions.forEach(q => {
            if (answers[q.id] === q.correct) score++;
        });
        return score;
    };

    const handleSubmit = () => {
        setShowResults(true);
    };

    return (
        <PageWrapper ref={ref} {...props} title="Knowledge Check">
            <div className="h-full flex flex-col overflow-y-auto">
                <h2 className="text-2xl font-serif font-bold text-slate-800 mb-2">Cosmic Quiz</h2>
                <p className="text-slate-500 mb-6 text-sm">Test your understanding of this issue's topics.</p>

                {!showResults ? (
                    <div className="space-y-6">
                        {questions.map((q, idx) => (
                            <div key={q.id} className="bg-white p-4 rounded-lg shadow-sm border border-slate-100">
                                <h3 className="font-medium text-slate-800 mb-3">{idx + 1}. {q.question}</h3>
                                <div className="space-y-2">
                                    {q.options.map((opt) => (
                                        <button
                                            key={opt}
                                            onClick={() => handleSelect(q.id, opt)}
                                            className={clsx(
                                                "w-full text-left px-4 py-2 rounded-md text-sm transition-all",
                                                answers[q.id] === opt
                                                    ? "bg-brand-accent text-white shadow-md"
                                                    : "bg-slate-50 hover:bg-slate-100 text-slate-600"
                                            )}
                                        >
                                            {opt}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        ))}

                        <button
                            onClick={handleSubmit}
                            disabled={Object.keys(answers).length < questions.length}
                            className="w-full py-3 mt-4 bg-brand-dark text-white rounded-lg font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-slate-800 transition-colors"
                        >
                            Submit Answers
                        </button>
                    </div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex flex-col items-center justify-center h-full text-center"
                    >
                        <Award size={64} className="text-yellow-500 mb-4" />
                        <h3 className="text-3xl font-bold text-slate-800 mb-2">
                            You scored {calculateScore()} / {questions.length}
                        </h3>
                        <p className="text-slate-600 mb-8">
                            {calculateScore() === questions.length ? "Perfect score! You're a true scientist." : "Good effort! Keep exploring."}
                        </p>

                        <div className="w-full space-y-4 text-left">
                            {questions.map((q) => (
                                <div key={q.id} className="p-3 bg-slate-50 rounded border border-slate-200 text-sm">
                                    <p className="font-medium mb-1">{q.question}</p>
                                    <div className="flex items-center gap-2">
                                        {answers[q.id] === q.correct ? (
                                            <span className="text-green-600 flex items-center gap-1"><Check size={14} /> Correct</span>
                                        ) : (
                                            <span className="text-red-500 flex items-center gap-1"><X size={14} /> Your answer: {answers[q.id]}</span>
                                        )}
                                        {answers[q.id] !== q.correct && (
                                            <span className="text-slate-400">• Correct: {q.correct}</span>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button
                            onClick={() => {
                                setShowResults(false);
                                setAnswers({});
                            }}
                            className="mt-8 text-brand-accent hover:underline"
                        >
                            Retake Quiz
                        </button>
                    </motion.div>
                )}
            </div>
        </PageWrapper>
    );
});

QuizPage.displayName = 'QuizPage';

export default QuizPage;
