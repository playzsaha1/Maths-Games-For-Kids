import React, { useState, useEffect } from 'react';
import { GradeLevel, MathCategory, Question } from '../types';
import { generateQuestion } from '../utils/mathGenerator';
import { motion, AnimatePresence } from 'motion/react';
import { Award, CheckCircle, XCircle, ArrowRight, BookOpen, Flame, HelpCircle } from 'lucide-react';

interface MathPracticeProps {
  currentGrade: GradeLevel;
  onAnswerCorrect: (pointsEarned: number) => void;
  onAnswerIncorrect: () => void;
  streak: number;
}

const GRADE_LEVELS: { id: GradeLevel; label: string; desc: string }[] = [
  { id: 'k-1', label: '🎒 Grade K-1', desc: 'Counting, simple shape counting, basic +/-' },
  { id: '2-3', label: '✏️ Grade 2-3', desc: 'Multiplication tables, 2-digit column math, simple variables' },
  { id: '4-5', label: '📖 Grade 4-5', desc: 'Division with remainders, fraction operations, PEMDAS order' },
  { id: '6-8', label: '🔬 Middle (6-8)', desc: 'Negative numbers, circle dimensions, unit ratios, 1-variable equations' },
  { id: '9-12', label: '🎓 High (9-12)', desc: 'Systems of equations, logarithms, Pythagorean theorem, quadratics' }
];

const CATEGORIES: { id: MathCategory; label: string; color: string; icon: string }[] = [
  { id: 'Arithmetic', label: 'Arithmetic', color: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300', icon: '➕' },
  { id: 'Fractions', label: 'Fractions', color: 'bg-indigo-500/10 border-indigo-500/30 text-indigo-300', icon: '🍕' },
  { id: 'Algebra', label: 'Algebra (x)', color: 'bg-amber-500/10 border-amber-500/30 text-amber-300', icon: '✖️' },
  { id: 'Geometry', label: 'Geometry', color: 'bg-rose-500/10 border-rose-500/30 text-rose-300', icon: '📐' },
  { id: 'WordProblems', label: 'Word Problems', color: 'bg-sky-500/10 border-sky-500/30 text-sky-300', icon: '📝' }
];

export const MathPractice: React.FC<MathPracticeProps> = ({
  currentGrade,
  onAnswerCorrect,
  onAnswerIncorrect,
  streak
}) => {
  const [selectedGrade, setSelectedGrade] = useState<GradeLevel>(currentGrade || '2-3');
  const [selectedCategory, setSelectedCategory] = useState<MathCategory>('Arithmetic');
  
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [pointsAwarded, setPointsAwarded] = useState(0);

  // Sync prop grade level
  useEffect(() => {
    if (currentGrade) {
      setSelectedGrade(currentGrade);
    }
  }, [currentGrade]);

  // Keep a question generated
  useEffect(() => {
    if (!currentQuestion) {
      loadNewQuestion();
    }
  }, [selectedGrade, selectedCategory, currentQuestion]);

  const loadNewQuestion = () => {
    const q = generateQuestion(selectedGrade, selectedCategory);
    setCurrentQuestion(q);
    setSelectedAnswer(null);
    setIsSubmitted(false);
    setIsCorrect(false);
    setPointsAwarded(0);
  };

  const handleSelectAnswer = (option: string) => {
    if (isSubmitted) return;
    setSelectedAnswer(option);
  };

  const handleSubmit = () => {
    if (!selectedAnswer || isSubmitted || !currentQuestion) return;

    const correct = selectedAnswer === currentQuestion.correctAnswer;
    setIsCorrect(correct);
    setIsSubmitted(true);

    if (correct) {
      // Calculate streak multiplier bonus points
      const streakBonus = Math.floor(streak / 5) * 5; // +5 points every 5 streak
      const totalPoints = currentQuestion.points + streakBonus;
      setPointsAwarded(totalPoints);
      onAnswerCorrect(totalPoints);
    } else {
      onAnswerIncorrect();
    }
  };

  const handleGradeChange = (grade: GradeLevel) => {
    setSelectedGrade(grade);
    setCurrentQuestion(null);
  };

  const handleCategoryChange = (category: MathCategory) => {
    setSelectedCategory(category);
    setCurrentQuestion(null);
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 text-white p-2">
      {/* LEFT COLUMN: MODULE PICKERS */}
      <div className="xl:col-span-4 flex flex-col gap-6">
        {/* Grade Selection */}
        <div className="bg-slate-900/60 p-5 rounded-2xl border border-slate-800">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
            <span>📚</span> Select Grade Level
          </h3>
          <div className="flex flex-col gap-2">
            {GRADE_LEVELS.map(g => (
              <button
                key={g.id}
                onClick={() => handleGradeChange(g.id)}
                className={`text-left p-3 rounded-xl border transition-all ${
                  selectedGrade === g.id
                    ? 'bg-sky-500/20 border-sky-400 text-sky-200 shadow-md'
                    : 'bg-slate-800/30 border-slate-800 hover:bg-slate-800/60 hover:border-slate-700 text-slate-300'
                }`}
              >
                <p className="font-semibold text-sm">{g.label}</p>
                <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">{g.desc}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Category Selector */}
        <div className="bg-slate-900/60 p-5 rounded-2xl border border-slate-800">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
            <span>🚀</span> Select Subject Category
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-1 gap-2">
            {CATEGORIES.map(cat => (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`flex items-center gap-3 p-3 rounded-xl border text-left transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-indigo-500/20 border-indigo-400 text-indigo-200'
                    : 'bg-slate-800/30 border-slate-800 hover:bg-slate-800/60 hover:border-slate-700 text-slate-300'
                }`}
              >
                <span className="text-lg">{cat.icon}</span>
                <span className="font-semibold text-sm">{cat.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* RIGHT COLUMN: LESSON SHEET & WORKOUT AREA */}
      <div className="xl:col-span-8 flex flex-col gap-6">
        {currentQuestion ? (
          <div className="bg-slate-900/40 p-6 sm:p-8 rounded-3xl border border-slate-800 relative overflow-hidden backdrop-blur-sm shadow-xl">
            {/* Header / Meta bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800/60 pb-4 mb-6">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 text-xs font-mono font-semibold uppercase tracking-wider rounded bg-indigo-500/10 border border-indigo-500/20 text-indigo-300">
                  {GRADE_LEVELS.find(g => g.id === selectedGrade)?.label.split(' ')[1] || 'Level'}
                </span>
                <span className="text-slate-500">/</span>
                <span className="px-2.5 py-1 text-xs font-semibold uppercase tracking-wider rounded bg-sky-500/10 border border-sky-500/20 text-sky-300">
                  {selectedCategory}
                </span>
              </div>

              {/* Reward Potential Badge */}
              <div className="flex items-center gap-1.5 px-3 py-1 bg-amber-500/10 border border-amber-500/20 rounded-full text-amber-400 text-xs font-semibold">
                <Award className="w-4 h-4 text-amber-400" />
                Value: +{currentQuestion.points} pts
                {streak >= 5 && (
                  <span className="text-emerald-400 font-bold ml-1">
                    (+{Math.floor(streak / 5) * 5} bonus)
                  </span>
                )}
              </div>
            </div>

            {/* Math Question Text */}
            <div className="mb-8">
              <h4 className="text-xs font-bold uppercase tracking-widest text-[#94a3b8] mb-2 flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4 text-sky-400" />
                Math Question:
              </h4>

              {/* Equation display */}
              <div className="bg-slate-950/80 p-5 rounded-xl border border-slate-800/80 mb-4 flex items-center justify-center min-h-16">
                <span className="text-2xl sm:text-3xl font-mono text-white text-center font-bold tracking-wide leading-relaxed whitespace-pre-line">
                  {currentQuestion.equation}
                </span>
              </div>

              {/* Formatted prompt detail */}
              <p className="text-base sm:text-lg text-slate-200 font-medium leading-relaxed whitespace-pre-line">
                {currentQuestion.expression}
              </p>
            </div>

            {/* Answer Options Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {currentQuestion.options.map((option, idx) => {
                const isSelected = selectedAnswer === option;
                const isCorrectAnswer = option === currentQuestion.correctAnswer;
                
                let buttonStyle = 'bg-slate-800/30 border-slate-700/60 text-slate-200 hover:bg-slate-800/70 hover:border-slate-600';
                if (isSubmitted) {
                  if (isCorrectAnswer) {
                    buttonStyle = 'bg-emerald-500/20 border-emerald-400 text-emerald-200 shadow-lg shadow-emerald-500/5';
                  } else if (isSelected) {
                    buttonStyle = 'bg-rose-500/20 border-rose-400 text-rose-200';
                  } else {
                    buttonStyle = 'bg-slate-900/60 border-slate-800/80 text-slate-500 opacity-60';
                  }
                } else if (isSelected) {
                  buttonStyle = 'bg-sky-500/20 border-sky-400 text-sky-200 scale-[1.02] shadow-lg shadow-sky-500/5';
                }

                return (
                  <button
                    key={idx}
                    disabled={isSubmitted}
                    onClick={() => handleSelectAnswer(option)}
                    className={`p-4 rounded-xl border text-left text-sm font-semibold transition-all duration-200 flex items-center gap-3 ${buttonStyle}`}
                  >
                    <span className="w-6 h-6 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-[10px] font-mono text-slate-400 flex-shrink-0">
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="flex-1 leading-relaxed text-sm">{option}</span>
                  </button>
                );
              })}
            </div>

            {/* Question submit controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-slate-800/60 pt-6">
              <div>
                {!isSubmitted ? (
                  <p className="text-xs text-slate-400 font-medium">
                    {selectedAnswer ? 'Ready to submit! Make sure your math adds up.' : 'Solve the math problem and pick an answer above.'}
                  </p>
                ) : (
                  <div className="flex items-center gap-2">
                    {isCorrect ? (
                      <span className="flex items-center gap-1 text-emerald-400 font-bold text-sm bg-emerald-500/10 border border-emerald-500/20 py-1 px-3 rounded-full">
                        <CheckCircle className="w-4 h-4" /> Correct Answer! Earned +{pointsAwarded} pts!
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-rose-400 font-bold text-sm bg-rose-500/10 border border-rose-500/20 py-1 px-3 rounded-full">
                        <XCircle className="w-4 h-4" /> Incorrect Answer!
                      </span>
                    )}
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2">
                {!isSubmitted ? (
                  <button
                    disabled={!selectedAnswer}
                    onClick={handleSubmit}
                    className={`w-full sm:w-auto px-6 py-2.5 rounded-xl font-bold text-sm select-none transition-all ${
                      selectedAnswer
                        ? 'bg-sky-500 hover:bg-sky-400 text-slate-950 shadow-md cursor-pointer active:scale-95'
                        : 'bg-slate-800 text-slate-500 border border-slate-800 cursor-not-allowed'
                    }`}
                  >
                    Submit Answer
                  </button>
                ) : (
                  <button
                    onClick={loadNewQuestion}
                    className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-500 active:scale-95 text-white font-bold text-sm px-6 py-2.5 rounded-xl transition-all shadow-md flex items-center justify-center gap-2"
                  >
                    Continue Lesson <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Answer feedback & Explanation */}
            <AnimatePresence>
              {isSubmitted && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="mt-6 p-4 sm:p-5 bg-slate-950/80 border border-slate-800/80 rounded-2xl overflow-hidden"
                >
                  <h5 className="text-xs font-bold uppercase tracking-wider text-indigo-400 mb-2 flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-indigo-400" />
                    Step-by-Step Lesson & Explanation:
                  </h5>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed whitespace-pre-line bg-slate-900/40 p-3 rounded border border-slate-800/40 font-medium">
                    {currentQuestion.explanation}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ) : (
          <div className="bg-slate-900/40 p-12 rounded-3xl border border-slate-800 flex flex-col items-center justify-center text-center">
            <span className="text-4xl mb-4 animate-spin">⚙️</span>
            <p className="text-slate-300 font-semibold">Generating random mathematical curriculum...</p>
          </div>
        )}
      </div>
    </div>
  );
};
