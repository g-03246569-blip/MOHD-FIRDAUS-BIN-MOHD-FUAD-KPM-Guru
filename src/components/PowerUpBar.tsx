import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Zap, RefreshCw, CheckCircle2 } from 'lucide-react';
import { PowerUpState } from '../types';
import { soundManager } from '../utils/soundEffects';

interface PowerUpBarProps {
  powerUps: PowerUpState;
  isHighDifficulty: boolean;
  onUseFiftyFifty: () => void;
  onUseTriplePoints: () => void;
  onUseRetry: () => void;
  isQuestionAnswered: boolean;
}

export const PowerUpBar: React.FC<PowerUpBarProps> = ({
  powerUps,
  isHighDifficulty,
  onUseFiftyFifty,
  onUseTriplePoints,
  onUseRetry,
  isQuestionAnswered
}) => {
  return (
    <div className="w-full bg-slate-900/90 border border-indigo-500/30 rounded-2xl p-3.5 shadow-xl backdrop-blur-md">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5 text-xs font-bold text-indigo-300">
          <Sparkles className="w-4 h-4 text-amber-400 animate-spin-slow" />
          <span>Kuasa Tambahan (Power-Ups)</span>
        </div>
        <span className="text-[10px] text-slate-400 bg-slate-800 px-2 py-0.5 rounded-full border border-slate-700">
          Guna Bantuan Strategik
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {/* Powerup 1: 50:50 (Singkir 2 Pilihan) */}
        <button
          disabled={
            isQuestionAnswered ||
            powerUps.fiftyFiftyCount <= 0 ||
            powerUps.disabledOptionIndicesForCurrentQuestion.length > 0
          }
          onClick={() => {
            soundManager.playPowerUpSound();
            onUseFiftyFifty();
          }}
          className={`relative group flex items-center justify-between p-2.5 rounded-xl border text-left transition-all ${
            powerUps.disabledOptionIndicesForCurrentQuestion.length > 0
              ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-300'
              : powerUps.fiftyFiftyCount > 0 && !isQuestionAnswered
              ? 'bg-slate-800/90 border-slate-700 hover:border-amber-500/50 hover:bg-slate-800 text-slate-200 active:scale-95'
              : 'bg-slate-900/50 border-slate-800 opacity-50 cursor-not-allowed text-slate-500'
          }`}
        >
          <div className="flex items-center gap-2">
            <div className={`p-1.5 rounded-lg ${
              powerUps.disabledOptionIndicesForCurrentQuestion.length > 0
                ? 'bg-emerald-500/20 text-emerald-400'
                : 'bg-amber-500/20 text-amber-400'
            }`}>
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-white flex items-center gap-1">
                Singkir 2 Salah
                {powerUps.disabledOptionIndicesForCurrentQuestion.length > 0 && (
                  <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                )}
              </div>
              <div className="text-[10px] text-slate-400">Peluang 50:50</div>
            </div>
          </div>
          <span className="px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 font-extrabold text-xs border border-amber-500/30">
            {powerUps.fiftyFiftyCount}x
          </span>
        </button>

        {/* Powerup 2: 3x Markah Ganda */}
        <button
          disabled={
            isQuestionAnswered ||
            powerUps.triplePointsCount <= 0 ||
            powerUps.activeTripleForCurrentQuestion
          }
          onClick={() => {
            soundManager.playPowerUpSound();
            onUseTriplePoints();
          }}
          className={`relative group flex items-center justify-between p-2.5 rounded-xl border text-left transition-all ${
            powerUps.activeTripleForCurrentQuestion
              ? 'bg-amber-950/40 border-amber-500/60 text-amber-300 shadow-lg shadow-amber-500/10'
              : powerUps.triplePointsCount > 0 && !isQuestionAnswered
              ? `${
                  isHighDifficulty
                    ? 'border-amber-500/60 bg-amber-500/10 hover:bg-amber-500/20 animate-pulse'
                    : 'bg-slate-800/90 border-slate-700 hover:border-amber-500/50'
                } text-slate-200 active:scale-95`
              : 'bg-slate-900/50 border-slate-800 opacity-50 cursor-not-allowed text-slate-500'
          }`}
        >
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-amber-500/20 text-amber-400">
              <Zap className="w-4 h-4 fill-amber-400 text-amber-400" />
            </div>
            <div>
              <div className="text-xs font-bold text-white flex items-center gap-1">
                Ganda 3x Markah
                {isHighDifficulty && (
                  <span className="text-[9px] bg-amber-500 text-slate-950 px-1 rounded font-extrabold">KBAT</span>
                )}
              </div>
              <div className="text-[10px] text-slate-400">
                {powerUps.activeTripleForCurrentQuestion ? '3x Aktif!' : 'Ganda markah soalan'}
              </div>
            </div>
          </div>
          <span className="px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 font-extrabold text-xs border border-amber-500/30">
            {powerUps.triplePointsCount}x
          </span>
        </button>

        {/* Powerup 3: Ulang Semula (Peluang Kedua) */}
        <button
          disabled={
            isQuestionAnswered ||
            powerUps.retryAnswerCount <= 0 ||
            powerUps.retryUsedForCurrentQuestion
          }
          onClick={() => {
            soundManager.playPowerUpSound();
            onUseRetry();
          }}
          className={`relative group flex items-center justify-between p-2.5 rounded-xl border text-left transition-all ${
            powerUps.retryUsedForCurrentQuestion
              ? 'bg-sky-950/40 border-sky-500/60 text-sky-300'
              : powerUps.retryAnswerCount > 0 && !isQuestionAnswered
              ? 'bg-slate-800/90 border-slate-700 hover:border-sky-500/50 hover:bg-slate-800 text-slate-200 active:scale-95'
              : 'bg-slate-900/50 border-slate-800 opacity-50 cursor-not-allowed text-slate-500'
          }`}
        >
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-sky-500/20 text-sky-400">
              <RefreshCw className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-white">
                Ulang Semula
              </div>
              <div className="text-[10px] text-slate-400">
                {powerUps.retryUsedForCurrentQuestion ? 'Peluang Kedua Aktif!' : 'Peluang kedua jika salah'}
              </div>
            </div>
          </div>
          <span className="px-2 py-0.5 rounded-md bg-sky-500/20 text-sky-300 font-extrabold text-xs border border-sky-500/30">
            {powerUps.retryAnswerCount}x
          </span>
        </button>
      </div>
    </div>
  );
};
