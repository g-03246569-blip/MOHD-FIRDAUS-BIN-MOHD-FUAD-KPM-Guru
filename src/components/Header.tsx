import React from 'react';
import { Volume2, VolumeX, BookOpen, Flame, User, Award, Home } from 'lucide-react';
import { soundManager } from '../utils/soundEffects';

interface HeaderProps {
  studentName: string;
  score: number;
  currentIndex: number;
  totalQuestions: number;
  streak: number;
  isMuted: boolean;
  onToggleMute: () => void;
  onOpenFormulas: () => void;
  onQuitQuiz?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  studentName,
  score,
  currentIndex,
  totalQuestions,
  streak,
  isMuted,
  onToggleMute,
  onOpenFormulas,
  onQuitQuiz
}) => {
  return (
    <header className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md border-b border-sky-500/20 shadow-lg px-4 py-3">
      <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
        {/* Left: App title & Student Name */}
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 text-slate-950 font-black text-xs shadow-md shadow-sky-500/20">
            F4
          </div>
          <div>
            <div className="flex items-center gap-1.5 text-xs text-sky-400 font-semibold">
              <User className="w-3.5 h-3.5 text-sky-400" />
              <span className="truncate max-w-[140px] sm:max-w-[200px]" title={studentName}>
                {studentName || 'Peserta'}
              </span>
            </div>
            <h1 className="text-sm sm:text-base font-bold text-white tracking-wide">
              Bab 4: Haba
            </h1>
          </div>
        </div>

        {/* Center: Live Score & Question Counter */}
        <div className="flex items-center gap-3 bg-slate-800/80 px-3.5 py-1.5 rounded-xl border border-slate-700/80">
          {/* Question Counter */}
          <div className="text-center border-r border-slate-700 pr-3">
            <span className="text-[10px] text-slate-400 block uppercase font-bold tracking-wider">Soalan</span>
            <span className="text-sm font-black text-white">
              {currentIndex + 1}<span className="text-slate-500 font-medium text-xs">/{totalQuestions}</span>
            </span>
          </div>

          {/* Live Score */}
          <div className="text-center pl-1 pr-1">
            <span className="text-[10px] text-amber-400 block uppercase font-bold tracking-wider flex items-center justify-center gap-0.5">
              <Award className="w-3 h-3" /> Markah
            </span>
            <span className="text-sm sm:text-base font-black text-amber-400">
              {score} <span className="text-[10px] text-amber-300 font-normal">pts</span>
            </span>
          </div>

          {/* Streak indicator if >= 2 */}
          {streak >= 2 && (
            <div className="hidden sm:flex items-center gap-1 pl-2 border-l border-slate-700 text-orange-400 font-bold text-xs animate-bounce">
              <Flame className="w-4 h-4 fill-orange-500 text-orange-400" />
              <span>{streak}x</span>
            </div>
          )}
        </div>

        {/* Right: Actions (Formula Kad, Mute, Home) */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenFormulas}
            title="Buka Kad Rumus Fizik"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-500/15 hover:bg-sky-500/25 border border-sky-500/30 text-sky-300 text-xs font-semibold transition-all hover:scale-105"
          >
            <BookOpen className="w-4 h-4 text-sky-400" />
            <span className="hidden md:inline">Rumus</span>
          </button>

          <button
            onClick={() => {
              onToggleMute();
            }}
            title={isMuted ? "Buka Bunyi" : "Tutup Bunyi"}
            className={`p-2 rounded-lg border transition-all ${
              isMuted
                ? 'bg-rose-500/10 border-rose-500/30 text-rose-400 hover:bg-rose-500/20'
                : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
            }`}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          {onQuitQuiz && (
            <button
              onClick={onQuitQuiz}
              title="Keluar ke Menu Utama"
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 transition-all hover:text-white"
            >
              <Home className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
