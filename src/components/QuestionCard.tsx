import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, XCircle, HelpCircle, ArrowRight, Lightbulb, Sparkles, AlertCircle } from 'lucide-react';
import { Question } from '../types';
import { PhysicsDiagram } from './PhysicsDiagram';
import { soundManager } from '../utils/soundEffects';

interface QuestionCardProps {
  question: Question;
  questionIndex: number;
  totalQuestions: number;
  disabledOptionIndices: number[];
  activeTriple: boolean;
  retryUsed: boolean;
  onSelectOption: (optionIndex: number) => void;
  selectedOption: number | null;
  isAnswered: boolean;
  isCorrect: boolean | null;
  onNextQuestion: () => void;
  showSecondChanceMessage: boolean;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({
  question,
  questionIndex,
  totalQuestions,
  disabledOptionIndices,
  activeTriple,
  retryUsed,
  onSelectOption,
  selectedOption,
  isAnswered,
  isCorrect,
  onNextQuestion,
  showSecondChanceMessage
}) => {
  const [showFormulaHint, setShowFormulaHint] = useState(false);

  // Difficulty point values
  const basePoints = question.difficulty === 'Asas' ? 10 : question.difficulty === 'Sederhana' ? 20 : 30;
  const potentialPoints = activeTriple ? basePoints * 3 : basePoints;

  const optionLabels = ['A', 'B', 'C', 'D'];

  return (
    <motion.div
      key={question.id}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.3 }}
      className="w-full bg-slate-900/90 border border-slate-800 rounded-3xl p-5 sm:p-7 shadow-2xl backdrop-blur-md relative overflow-hidden"
    >
      {/* Active Triple Points Banner */}
      {activeTriple && (
        <div className="absolute top-0 right-0 bg-gradient-to-l from-amber-500 to-yellow-500 text-slate-950 font-black text-xs px-4 py-1 rounded-bl-xl shadow-lg flex items-center gap-1 animate-pulse">
          <Sparkles className="w-3.5 h-3.5" /> 3X MARKAH AKTIF ({potentialPoints} PTS)
        </div>
      )}

      {/* Question Subtopic & Difficulty Badges */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pr-16 sm:pr-0">
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-lg bg-sky-500/15 border border-sky-500/30 text-sky-300 font-semibold text-xs">
            {question.subtopic}
          </span>
          <span
            className={`px-2.5 py-1 rounded-lg border text-xs font-bold ${
              question.difficulty === 'Asas'
                ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-400'
                : question.difficulty === 'Sederhana'
                ? 'bg-amber-500/15 border-amber-500/30 text-amber-400'
                : 'bg-purple-500/15 border-purple-500/30 text-purple-300 animate-pulse'
            }`}
          >
            Aras: {question.difficulty} (+{potentialPoints} pts)
          </span>
        </div>

        {question.formulaHint && (
          <button
            onClick={() => {
              soundManager.playButtonClick();
              setShowFormulaHint(!showFormulaHint);
            }}
            className="flex items-center gap-1 text-xs text-amber-400 hover:text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 px-2.5 py-1 rounded-lg border border-amber-500/20 transition-colors"
          >
            <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
            <span>Petunjuk Rumus</span>
          </button>
        )}
      </div>

      {/* Formula Hint Box */}
      <AnimatePresence>
        {showFormulaHint && question.formulaHint && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mb-4 p-3 bg-amber-950/40 border border-amber-500/30 rounded-xl text-amber-200 text-xs flex items-start gap-2.5"
          >
            <Lightbulb className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <div>
              <strong>Petunjuk Fizik:</strong> {question.formulaHint}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Second Chance Notification */}
      {showSecondChanceMessage && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mb-4 p-3 bg-sky-950/60 border border-sky-500/50 rounded-xl text-sky-200 text-xs flex items-center gap-2.5"
        >
          <AlertCircle className="w-4 h-4 text-sky-400 shrink-0" />
          <span><strong>Peluang Kedua Digunakan!</strong> Jawapan pertama anda tidak tepat. Sila pilih pilihan jawapan lain.</span>
        </motion.div>
      )}

      {/* Question Text */}
      <div className="mb-6">
        <h2 className="text-base sm:text-lg font-bold text-slate-100 leading-relaxed">
          <span className="text-sky-400 font-extrabold mr-2">S{questionIndex + 1}.</span>
          {question.question}
        </h2>
      </div>

      {/* Physics Visual Diagram if exists */}
      {question.diagramSvgType && (
        <div className="mb-6">
          <PhysicsDiagram type={question.diagramSvgType} />
        </div>
      )}

      {/* Option Cards Grid */}
      <div className="space-y-3 mb-6">
        {question.options.map((optionText, idx) => {
          const isDisabledBy5050 = disabledOptionIndices.includes(idx);
          const isSelected = selectedOption === idx;
          const isCorrectAnswer = idx === question.correctAnswer;

          let btnStyle = "bg-slate-800/80 border-slate-700/80 text-slate-200 hover:bg-slate-800 hover:border-sky-500/50";
          let badgeStyle = "bg-slate-700 text-slate-300 group-hover:bg-sky-500 group-hover:text-slate-950";

          if (isDisabledBy5050) {
            btnStyle = "bg-slate-900/30 border-slate-800/50 text-slate-600 line-through opacity-30 cursor-not-allowed";
            badgeStyle = "bg-slate-800 text-slate-600";
          } else if (isAnswered) {
            if (isCorrectAnswer) {
              btnStyle = "bg-emerald-950/80 border-emerald-500 text-emerald-200 font-semibold shadow-lg shadow-emerald-500/10";
              badgeStyle = "bg-emerald-500 text-slate-950 font-bold";
            } else if (isSelected && !isCorrectAnswer) {
              btnStyle = "bg-rose-950/80 border-rose-500 text-rose-200 font-semibold";
              badgeStyle = "bg-rose-500 text-white font-bold";
            } else {
              btnStyle = "bg-slate-900/40 border-slate-800 text-slate-500 opacity-50";
              badgeStyle = "bg-slate-800 text-slate-600";
            }
          }

          return (
            <button
              key={idx}
              disabled={isAnswered || isDisabledBy5050}
              onClick={() => onSelectOption(idx)}
              className={`w-full p-4 rounded-2xl border text-left flex items-start gap-3.5 transition-all duration-200 group ${btnStyle}`}
            >
              <div className={`w-7 h-7 rounded-lg flex items-center justify-center font-bold text-xs shrink-0 transition-colors ${badgeStyle}`}>
                {optionLabels[idx]}
              </div>
              <div className="flex-1 text-sm leading-snug pt-0.5">
                {optionText}
              </div>

              {/* Status Icons on Answered */}
              {isAnswered && isCorrectAnswer && (
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
              )}
              {isAnswered && isSelected && !isCorrectAnswer && (
                <XCircle className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
              )}
            </button>
          );
        })}
      </div>

      {/* Step-by-Step Malay Solution & Explanation Box when Answered */}
      <AnimatePresence>
        {isAnswered && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`p-4 sm:p-5 rounded-2xl border text-sm mb-6 ${
              isCorrect
                ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-200'
                : 'bg-slate-800/90 border-amber-500/40 text-slate-200'
            }`}
          >
            <div className="flex items-center justify-between mb-2 pb-2 border-b border-slate-700/60">
              <span className="font-extrabold flex items-center gap-2">
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    <span className="text-emerald-400">Tahniah! Jawapan Tepat (+{potentialPoints} pts)</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-5 h-5 text-rose-400" />
                    <span className="text-rose-400">Jawapan Kurang Tepat</span>
                  </>
                )}
              </span>
              <span className="text-xs text-slate-400">
                Jawapan Betul: <strong className="text-sky-300">{optionLabels[question.correctAnswer]}</strong>
              </span>
            </div>

            <div className="space-y-1.5 text-xs sm:text-sm leading-relaxed text-slate-300">
              <strong className="text-amber-400 block mb-1">Penjelasan Fizik:</strong>
              <p className="whitespace-pre-line">{question.explanation}</p>
            </div>

            {/* Next Question Button */}
            <div className="mt-4 pt-3 border-t border-slate-700/60 flex justify-end">
              <button
                onClick={() => {
                  soundManager.playButtonClick();
                  onNextQuestion();
                }}
                className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-slate-950 font-black text-sm shadow-lg shadow-sky-500/25 transition-all hover:scale-105 active:scale-95"
              >
                <span>
                  {questionIndex + 1 === totalQuestions ? 'Lihat Keputusan Akhir' : 'Soalan Seterusnya'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};
