import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import {
  Trophy,
  Award,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Clock,
  BookOpen,
  Share2,
  Printer,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Zap,
  Flame,
  Medal,
  Home
} from 'lucide-react';
import { QuizState, Question, Subtopic } from '../types';
import { QUESTIONS_DATA } from '../data/questionsData';
import { soundManager } from '../utils/soundEffects';

interface ResultScreenProps {
  quizState: QuizState;
  onRestartQuiz: () => void;
  onOpenLeaderboard: () => void;
  onOpenFormulas: () => void;
}

export const ResultScreen: React.FC<ResultScreenProps> = ({
  quizState,
  onRestartQuiz,
  onOpenLeaderboard,
  onOpenFormulas
}) => {
  const [showReview, setShowReview] = useState(false);
  const [filterSubtopic, setFilterSubtopic] = useState<string>('Semua');
  const [showCertificate, setShowCertificate] = useState(false);

  const totalQuestions = QUESTIONS_DATA.length;
  const correctCount = quizState.answers.filter((a) => a.isCorrect).length;
  const percentage = Math.round((correctCount / totalQuestions) * 100);

  // Total time spent calculation
  const totalTimeSeconds = quizState.answers.reduce((acc, a) => acc + a.timeTakenSeconds, 0);
  const minutes = Math.floor(totalTimeSeconds / 60);
  const seconds = totalTimeSeconds % 60;

  // Grade calculation
  let grade = 'G';
  let gradeTitle = 'Perlu Lebih Ulang Kaji';
  let gradeColor = 'text-rose-400 bg-rose-500/10 border-rose-500/30';

  if (percentage >= 90) {
    grade = 'A+';
    gradeTitle = 'Pakar Fizik Haba KSSM';
    gradeColor = 'text-amber-300 bg-amber-500/20 border-amber-500/40';
  } else if (percentage >= 80) {
    grade = 'A';
    gradeTitle = 'Cemerlang Fizik';
    gradeColor = 'text-emerald-300 bg-emerald-500/20 border-emerald-500/40';
  } else if (percentage >= 70) {
    grade = 'B';
    gradeTitle = 'Keputusan Baik';
    gradeColor = 'text-sky-300 bg-sky-500/20 border-sky-500/40';
  } else if (percentage >= 60) {
    grade = 'C';
    gradeTitle = 'Memuaskan';
    gradeColor = 'text-blue-300 bg-blue-500/20 border-blue-500/40';
  } else if (percentage >= 50) {
    grade = 'D';
    gradeTitle = 'Lulus';
    gradeColor = 'text-yellow-300 bg-yellow-500/20 border-yellow-500/40';
  }

  // Trigger sound & confetti on load
  useEffect(() => {
    soundManager.playVictorySound();

    if (percentage >= 60) {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });
    }

    // Save score to local leaderboard
    const newEntry = {
      id: Date.now().toString(),
      name: quizState.studentName || 'Peserta Anonymous',
      score: quizState.score,
      percentage: percentage,
      totalTimeSeconds: totalTimeSeconds,
      date: new Date().toLocaleDateString('ms-MY', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      })
    };

    const existingStr = localStorage.getItem('fizik_quiz_leaderboard');
    let list = [];
    if (existingStr) {
      try {
        list = JSON.parse(existingStr);
      } catch {
        list = [];
      }
    }
    list.push(newEntry);
    localStorage.setItem('fizik_quiz_leaderboard', JSON.stringify(list));
  }, []);

  // Calculate Subtopic Performance Breakdown
  const subtopicsList: Subtopic[] = [
    '4.1 Keseimbangan Haba',
    '4.2 Muatan Haba Tentu',
    '4.3 Haba Pendam Tentu',
    '4.4 Hukum-hukum Gas'
  ];

  const subtopicStats = subtopicsList.map((st) => {
    const qInSubtopic = QUESTIONS_DATA.filter((q) => q.subtopic === st);
    const correctInSubtopic = quizState.answers.filter((ans) => {
      const q = QUESTIONS_DATA.find((qItem) => qItem.id === ans.questionId);
      return q?.subtopic === st && ans.isCorrect;
    }).length;

    const subPercent = qInSubtopic.length > 0 ? Math.round((correctInSubtopic / qInSubtopic.length) * 100) : 0;
    return {
      subtopic: st,
      total: qInSubtopic.length,
      correct: correctInSubtopic,
      percentage: subPercent
    };
  });

  const printCertificate = () => {
    window.print();
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-6 pb-12">
      {/* Printable Certificate View Modal */}
      {showCertificate ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-slate-900 border-4 border-amber-500/60 rounded-3xl p-8 shadow-2xl text-slate-100 relative print:border-4 print:p-6"
        >
          {/* Certificate Print Header */}
          <div className="text-center space-y-3 pb-6 border-b-2 border-amber-500/30">
            <div className="inline-block p-3 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/40 mb-2">
              <Award className="w-12 h-12 mx-auto" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-amber-300 uppercase tracking-widest">
              Sijil Pencapaian Kuiz
            </h1>
            <p className="text-xs text-sky-400 font-semibold uppercase tracking-wider">
              Fizik KSSM Tingkatan 4 • Bab 4: Haba
            </p>
          </div>

          <div className="py-8 text-center space-y-4">
            <p className="text-sm text-slate-300">Dengan ini diperakui bahawa</p>
            <h2 className="text-2xl sm:text-4xl font-black text-white underline decoration-amber-500 decoration-wavy underline-offset-8">
              {quizState.studentName || 'Peserta'}
            </h2>
            <p className="text-sm text-slate-300 max-w-lg mx-auto leading-relaxed pt-2">
              Telah berjaya menyelesaikan <strong>25 Soalan Objektif Kuiz Interaktif Fizik Haba</strong> dengan pencapaian cemerlang:
            </p>

            {/* Score Grid in Certificate */}
            <div className="grid grid-cols-3 gap-3 max-w-md mx-auto my-6 p-4 bg-slate-800/80 rounded-2xl border border-slate-700">
              <div>
                <div className="text-[10px] text-slate-400 uppercase font-bold">Markah Akhir</div>
                <div className="text-xl font-black text-amber-400">{quizState.score} pts</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400 uppercase font-bold">Ketepatan</div>
                <div className="text-xl font-black text-emerald-400">{percentage}%</div>
              </div>
              <div>
                <div className="text-[10px] text-slate-400 uppercase font-bold">Gred</div>
                <div className="text-xl font-black text-sky-400">{grade}</div>
              </div>
            </div>

            <p className="text-xs text-slate-400 italic">
              Tarikh Dikeluarkan: {new Date().toLocaleDateString('ms-MY', { day: 'numeric', month: 'long', year: 'numeric' })}
            </p>
          </div>

          {/* Certificate Actions */}
          <div className="flex flex-wrap justify-center gap-3 pt-4 border-t border-slate-800 print:hidden">
            <button
              onClick={printCertificate}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-bold text-sm shadow-lg hover:bg-amber-400 transition-colors"
            >
              <Printer className="w-4 h-4" /> Cetak Sijil
            </button>
            <button
              onClick={() => setShowCertificate(false)}
              className="px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-bold transition-colors"
            >
              Kembali ke Rumus Keputusan
            </button>
          </div>
        </motion.div>
      ) : (
        /* Main Result Screen */
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className="space-y-6"
        >
          {/* Top Hero Banner */}
          <div className="bg-gradient-to-b from-slate-900 to-slate-900/90 border border-sky-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-md text-center relative overflow-hidden">
            <div className="inline-block p-4 rounded-3xl bg-amber-500/20 text-amber-400 border border-amber-500/30 mb-3 animate-bounce">
              <Trophy className="w-12 h-12" />
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-white mb-1">
              Tahniah, {quizState.studentName || 'Peserta'}!
            </h1>
            <p className="text-xs sm:text-sm text-sky-300 max-w-md mx-auto">
              Anda telah melengkapkan kesemua 25 soalan bagi Bab 4: Haba Fizik KSSM Tingkatan 4.
            </p>

            {/* Score & Grade Display Card */}
            <div className="my-6 grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto">
              <div className="bg-slate-800/90 p-4 rounded-2xl border border-slate-700">
                <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Markah Akhir</span>
                <span className="text-2xl sm:text-3xl font-black text-amber-400">{quizState.score}</span>
                <span className="text-xs text-amber-300/80 block font-medium">pts</span>
              </div>

              <div className="bg-slate-800/90 p-4 rounded-2xl border border-slate-700">
                <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Ketepatan</span>
                <span className="text-2xl sm:text-3xl font-black text-emerald-400">{percentage}%</span>
                <span className="text-xs text-emerald-300/80 block font-medium">{correctCount} / 25 Betul</span>
              </div>

              <div className="bg-slate-800/90 p-4 rounded-2xl border border-slate-700">
                <span className="text-[10px] text-slate-400 uppercase font-bold block mb-1">Masa Menjawab</span>
                <span className="text-2xl sm:text-3xl font-black text-sky-400">{minutes}m {seconds}s</span>
                <span className="text-xs text-sky-300/80 block font-medium">Purata {(totalTimeSeconds / 25).toFixed(1)}s/soalan</span>
              </div>

              <div className={`p-4 rounded-2xl border ${gradeColor}`}>
                <span className="text-[10px] opacity-80 uppercase font-bold block mb-1">Gred Pencapaian</span>
                <span className="text-2xl sm:text-3xl font-black">{grade}</span>
                <span className="text-[11px] block truncate font-bold">{gradeTitle}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap justify-center items-center gap-3">
              <button
                onClick={() => {
                  soundManager.playButtonClick();
                  onRestartQuiz();
                }}
                className="flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-slate-950 font-black text-sm shadow-lg shadow-sky-500/25 transition-all hover:scale-105 active:scale-95"
              >
                <RotateCcw className="w-4 h-4" /> Ulang Kuiz Semula
              </button>

              <button
                onClick={() => {
                  soundManager.playButtonClick();
                  setShowCertificate(true);
                }}
                className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-sm font-bold transition-all hover:scale-105"
              >
                <Award className="w-4 h-4" /> Sijil Pencapaian
              </button>

              <button
                onClick={() => {
                  soundManager.playButtonClick();
                  onOpenLeaderboard();
                }}
                className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-sm font-bold transition-all"
              >
                <Trophy className="w-4 h-4 text-amber-400" /> Papan Markah
              </button>
            </div>
          </div>

          {/* Subtopic Mastery Breakdown Card */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl backdrop-blur-md">
            <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-400" /> Penguasaan Mengikut Subtopik Bab 4
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {subtopicStats.map((stat, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-slate-800/80 border border-slate-700/80 space-y-2">
                  <div className="flex items-center justify-between text-xs font-bold">
                    <span className="text-sky-300">{stat.subtopic}</span>
                    <span className="text-amber-400">{stat.correct} / {stat.total} Betul ({stat.percentage}%)</span>
                  </div>

                  <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden p-0.5 border border-slate-700">
                    <div
                      className={`h-full rounded-full ${
                        stat.percentage >= 80
                          ? 'bg-emerald-400'
                          : stat.percentage >= 50
                          ? 'bg-amber-400'
                          : 'bg-rose-500'
                      }`}
                      style={{ width: `${stat.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Detailed Question-by-Question Review Section */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl backdrop-blur-md">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4 pb-3 border-b border-slate-800">
              <button
                onClick={() => {
                  soundManager.playButtonClick();
                  setShowReview(!showReview);
                }}
                className="flex items-center gap-2 text-base font-bold text-white hover:text-sky-400 transition-colors"
              >
                <BookOpen className="w-5 h-5 text-sky-400" />
                <span>Semakan & Jawapan Terperinci (25 Soalan)</span>
                {showReview ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>

              {showReview && (
                <div className="flex items-center gap-1.5 text-xs">
                  <span className="text-slate-400">Tapis:</span>
                  <select
                    value={filterSubtopic}
                    onChange={(e) => setFilterSubtopic(e.target.value)}
                    className="bg-slate-800 border border-slate-700 text-slate-200 rounded-lg px-2.5 py-1 text-xs focus:outline-none focus:border-sky-500"
                  >
                    <option value="Semua">Semua Subtopik</option>
                    {subtopicsList.map((st) => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                </div>
              )}
            </div>

            {showReview && (
              <div className="space-y-4 max-h-[600px] overflow-y-auto pr-1">
                {QUESTIONS_DATA.filter((q) => filterSubtopic === 'Semua' || q.subtopic === filterSubtopic).map(
                  (qItem, idx) => {
                    const ans = quizState.answers.find((a) => a.questionId === qItem.id);
                    const isUserCorrect = ans?.isCorrect ?? false;
                    const optionLabels = ['A', 'B', 'C', 'D'];

                    return (
                      <div
                        key={qItem.id}
                        className={`p-4.5 rounded-2xl border text-sm space-y-2 ${
                          isUserCorrect
                            ? 'bg-slate-800/60 border-emerald-500/30'
                            : 'bg-slate-800/60 border-rose-500/30'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="font-bold text-white">
                            <span className="text-sky-400">S{qItem.id}.</span> {qItem.question}
                          </div>
                          <span
                            className={`px-2 py-0.5 rounded text-[10px] font-bold shrink-0 ${
                              isUserCorrect
                                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                                : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                            }`}
                          >
                            {isUserCorrect ? 'BETUL' : 'SALAH'}
                          </span>
                        </div>

                        <div className="text-xs text-slate-300 space-y-1 bg-slate-900/60 p-3 rounded-xl border border-slate-700/60">
                          <div>
                            • Jawapan Anda:{' '}
                            <strong className={isUserCorrect ? 'text-emerald-400' : 'text-rose-400'}>
                              {ans?.selectedOption !== undefined && ans.selectedOption >= 0
                                ? `${optionLabels[ans.selectedOption]}: ${qItem.options[ans.selectedOption]}`
                                : 'Masa Tamat (Tidak Menjawab)'}
                            </strong>
                          </div>
                          {!isUserCorrect && (
                            <div>
                              • Jawapan Betul:{' '}
                              <strong className="text-emerald-400">
                                {optionLabels[qItem.correctAnswer]}: {qItem.options[qItem.correctAnswer]}
                              </strong>
                            </div>
                          )}
                        </div>

                        <div className="text-xs text-slate-400 pt-1 border-t border-slate-700/50">
                          <strong className="text-amber-400">Penjelasan:</strong> {qItem.explanation}
                        </div>
                      </div>
                    );
                  }
                )}
              </div>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
};
