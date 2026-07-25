import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trophy, Medal, Trash2, UserCheck, Flame } from 'lucide-react';
import { LeaderboardEntry } from '../types';
import { soundManager } from '../utils/soundEffects';

interface LeaderboardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LeaderboardModal: React.FC<LeaderboardModalProps> = ({ isOpen, onClose }) => {
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>([]);

  useEffect(() => {
    if (isOpen) {
      const stored = localStorage.getItem('fizik_quiz_leaderboard');
      if (stored) {
        try {
          const parsed = JSON.parse(stored) as LeaderboardEntry[];
          // Sort by score desc, then total time asc
          parsed.sort((a, b) => b.score - a.score || a.totalTimeSeconds - b.totalTimeSeconds);
          setLeaderboard(parsed);
        } catch {
          setLeaderboard([]);
        }
      } else {
        setLeaderboard([]);
      }
    }
  }, [isOpen]);

  const clearLeaderboard = () => {
    if (window.confirm('Adakah anda pasti mahu memadamkan semua rekod papan markah?')) {
      localStorage.removeItem('fizik_quiz_leaderboard');
      setLeaderboard([]);
      soundManager.playButtonClick();
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="relative w-full max-w-xl max-h-[80vh] flex flex-col bg-slate-900 border border-amber-500/30 rounded-2xl p-6 shadow-2xl text-slate-100"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
                <Trophy className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Papan Markah Utama</h3>
                <p className="text-xs text-amber-400">Rekod Pencapaian Tertinggi Pelajar</p>
              </div>
            </div>
            <button
              onClick={() => {
                soundManager.playButtonClick();
                onClose();
              }}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto my-4 space-y-2.5 pr-1">
            {leaderboard.length === 0 ? (
              <div className="text-center py-12 text-slate-400">
                <Medal className="w-12 h-12 mx-auto mb-2 opacity-40 text-amber-400" />
                <p className="text-base font-semibold">Belum ada rekod markah.</p>
                <p className="text-xs text-slate-500 mt-1">Jadilah peserta pertama yang melengkapkan 25 soalan ini!</p>
              </div>
            ) : (
              leaderboard.map((entry, idx) => {
                const isTop3 = idx < 3;
                let badgeColor = "bg-slate-800 text-slate-300";
                if (idx === 0) badgeColor = "bg-amber-500/20 text-amber-300 border-amber-500/40";
                if (idx === 1) badgeColor = "bg-slate-300/20 text-slate-200 border-slate-400/40";
                if (idx === 2) badgeColor = "bg-amber-700/20 text-amber-400 border-amber-700/40";

                return (
                  <div
                    key={entry.id || idx}
                    className={`flex items-center justify-between p-3.5 rounded-xl border ${
                      isTop3 ? 'border-amber-500/30 bg-slate-800/80' : 'border-slate-800 bg-slate-900/60'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-sm border ${badgeColor}`}>
                        {idx === 0 ? '🥇' : idx === 1 ? '🥈' : idx === 2 ? '🥉' : `#${idx + 1}`}
                      </div>
                      <div>
                        <div className="font-bold text-white flex items-center gap-2">
                          {entry.name}
                          {idx === 0 && <span className="text-[10px] px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-semibold border border-amber-500/30">Juara</span>}
                        </div>
                        <div className="text-[11px] text-slate-400">
                          {entry.date} • {Math.floor(entry.totalTimeSeconds / 60)}m {entry.totalTimeSeconds % 60}s
                        </div>
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-lg font-black text-amber-400">{entry.score} pts</div>
                      <div className="text-xs text-sky-400 font-medium">{entry.percentage}% tepat</div>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Footer */}
          <div className="pt-3 border-t border-slate-800 flex justify-between items-center">
            {leaderboard.length > 0 && (
              <button
                onClick={clearLeaderboard}
                className="flex items-center gap-1.5 text-xs text-rose-400 hover:text-rose-300 px-3 py-1.5 rounded-lg hover:bg-rose-500/10 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" /> Padam Rekod
              </button>
            )}
            <button
              onClick={() => {
                soundManager.playButtonClick();
                onClose();
              }}
              className="ml-auto px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition-colors"
            >
              Tutup
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
