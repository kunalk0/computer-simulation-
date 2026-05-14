import React, { useState } from 'react';
import { getQuizQuestions } from '../data/quizData';
import { CheckCircle, XCircle, Trophy, RotateCcw, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/languageContext';
import { getTranslation } from '../data/translations';

const Quiz = () => {
    const { language } = useLanguage();
    const t = getTranslation(language);
    const quizQuestions = getQuizQuestions(language);

    const [currentQuestion, setCurrentQuestion] = useState(0);
    const [score, setScore] = useState(0);
    const [showScore, setShowScore] = useState(false);
    const [selectedOption, setSelectedOption] = useState(null);
    const [isCorrect, setIsCorrect] = useState(null);

    const handleOptionClick = (option) => {
        if (selectedOption) return; // Prevent changing answer

        setSelectedOption(option);
        const correct = option === quizQuestions[currentQuestion].answer;
        setIsCorrect(correct);
        if (correct) {
            setScore(score + 1);
        }
    };

    const handleNextQuestion = () => {
        const nextQuestion = currentQuestion + 1;
        if (nextQuestion < quizQuestions.length) {
            setCurrentQuestion(nextQuestion);
            setSelectedOption(null);
            setIsCorrect(null);
        } else {
            setShowScore(true);
        }
    };

    const resetQuiz = () => {
        setCurrentQuestion(0);
        setScore(0);
        setShowScore(false);
        setSelectedOption(null);
        setIsCorrect(null);
    };

    return (
        <div className="container" style={{ paddingTop: '100px', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <h1 className="neon-text" style={{ marginBottom: '40px' }}>{t.quiz.title}</h1>

            {showScore ? (
                <div className="glass-panel" style={{ padding: '40px', textAlign: 'center', maxWidth: '500px', width: '100%', animation: 'fadeIn 0.5s ease' }}>
                    <Trophy size={64} color="var(--primary)" style={{ marginBottom: '20px' }} />
                    <h2 style={{ fontSize: '2rem', marginBottom: '10px' }}>{language === 'en' ? 'Quiz Completed!' : 'प्रश्नमंजुषा पूर्ण झाली!'}</h2>
                    <p style={{ fontSize: '1.2rem', marginBottom: '30px', color: 'var(--text-muted)' }}>
                        {language === 'en' ? 'You scored' : 'तुम्ही मिळवले'} <span style={{ color: 'var(--primary)', fontWeight: 'bold' }}>{score}</span> {language === 'en' ? 'out of' : 'पैकी'} {quizQuestions.length}
                    </p>

                    <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
                        <button onClick={resetQuiz} className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <RotateCcw size={18} /> {t.quiz.tryAgain}
                        </button>
                        <Link to="/build" className="btn-primary" style={{ textDecoration: 'none' }}>
                            {t.home.hero.buildPC}
                        </Link>
                    </div>
                </div>
            ) : (
                <div className="glass-panel" style={{ padding: '30px', maxWidth: '600px', width: '100%', position: 'relative' }}>
                    {/* Progress Bar */}
                    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '4px', background: 'rgba(255,255,255,0.1)' }}>
                        <div style={{
                            width: `${((currentQuestion + 1) / quizQuestions.length) * 100}%`,
                            height: '100%',
                            background: 'var(--primary)',
                            transition: 'width 0.3s ease'
                        }}></div>
                    </div>

                    <div style={{ marginBottom: '20px', color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '10px' }}>
                        {t.quiz.question} {currentQuestion + 1} {language === 'en' ? '/' : t.quiz.of} {quizQuestions.length}
                    </div>

                    <h2 style={{ fontSize: '1.5rem', marginBottom: '30px' }}>
                        {quizQuestions[currentQuestion].question}
                    </h2>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                        {quizQuestions[currentQuestion].options.map((option, index) => (
                            <button
                                key={index}
                                onClick={() => handleOptionClick(option)}
                                disabled={selectedOption !== null}
                                style={{
                                    padding: '15px 20px',
                                    borderRadius: '8px',
                                    border: '1px solid rgba(255,255,255,0.1)',
                                    background:
                                        selectedOption === option
                                            ? (isCorrect ? 'rgba(0, 255, 157, 0.2)' : 'rgba(255, 0, 85, 0.2)')
                                            : selectedOption !== null && option === quizQuestions[currentQuestion].answer
                                                ? 'rgba(0, 255, 157, 0.2)' // Show correct answer if wrong one selected
                                                : 'rgba(255,255,255,0.05)',
                                    color: '#fff',
                                    textAlign: 'left',
                                    cursor: selectedOption ? 'default' : 'pointer',
                                    transition: 'all 0.2s',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    borderColor:
                                        selectedOption === option
                                            ? (isCorrect ? 'var(--success)' : 'var(--error)')
                                            : selectedOption !== null && option === quizQuestions[currentQuestion].answer
                                                ? 'var(--success)'
                                                : 'transparent'
                                }}
                            >
                                {option}
                                {selectedOption === option && (
                                    isCorrect ? <CheckCircle size={20} color="var(--success)" /> : <XCircle size={20} color="var(--error)" />
                                )}
                            </button>
                        ))}
                    </div>

                    {selectedOption && (
                        <div style={{ marginTop: '30px', animation: 'fadeIn 0.3s ease' }}>
                            <div style={{
                                padding: '15px',
                                borderRadius: '8px',
                                background: isCorrect ? 'rgba(0, 255, 157, 0.1)' : 'rgba(255, 0, 85, 0.1)',
                                borderLeft: `4px solid ${isCorrect ? 'var(--success)' : 'var(--error)'}`,
                                marginBottom: '20px'
                            }}>
                                <p style={{ margin: 0, color: '#ddd' }}>
                                    <span style={{ fontWeight: 'bold', color: isCorrect ? 'var(--success)' : 'var(--error)' }}>
                                        {isCorrect ? t.quiz.correct : t.quiz.incorrect}
                                    </span> {quizQuestions[currentQuestion].explanation}
                                </p>
                            </div>
                            <button
                                onClick={handleNextQuestion}
                                className="btn-primary"
                                style={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px' }}
                            >
                                {currentQuestion === quizQuestions.length - 1 ? (language === 'en' ? 'Finish Quiz' : 'प्रश्नमंजुषा समाप्त करा') : t.quiz.nextQuestion} <ArrowRight size={18} />
                            </button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default Quiz;
