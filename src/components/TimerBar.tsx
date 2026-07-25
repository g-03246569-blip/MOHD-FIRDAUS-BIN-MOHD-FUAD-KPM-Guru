import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { Clock } from 'lucide-react';
import { soundManager } from '../utils/soundEffects';

interface TimerBarProps {
  timeRemaining: number;
  totalTime?: number; // 90 seconds default
  isPaused: boolean;
  onTimeUp: () => void;
}

export const TimerBar: React.FC<TimerBarProps> = ({
  timeRemaining,
  totalTime = 90,
  isPaused,
  onTimeUp
}) => {
  const percentage = Math.max(0, Math.min(100, (timeRemaining / totalTime) * 100));

  // Determine status color
  let barColor = "from-emerald-500 to-teal-400";
  let textColor = "text-emerald-400";
  let borderColor = "border-emerald-500/30";

  if (timeRemaining <= 30 && timeRemaining > 15) {
    barColor = "from-amber-500 to-yellow-400";
    textColor = "text-amber-400";
    borderColor = "border-amber-500/30";
  } else if (timeRemaining <= 15) {
    barColor = "from-rose-600 to-red-500";
    textColor = "text-rose-400";
    borderColor = "border-rose-500/40";
  }

  // Play tick sound on low timer (< 10s)
  useEffect(() => {
    if (!isPaused && timeRemaining > 0 && timeRemaining <= 10) {
      soundManager.playTimerTick();
    }
    if (timeRemaining === 0) {
      soundManager.playTimeoutSound();
      onTimeUp();
    }
  }, [timeRemaining, isPaused]);

  return (
    <div className="w-full bg-slate-800/80 p-3 rounded-2xl border border-slate-700/80 backdrop-blur-sm shadow-md">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className={`p-1.5 rounded-lg bg-slate-900 border ${borderColor} ${textColor} ${timeRemaining <= 10 ? 'animate-pulse' : ''}`}>
            <Clock className="w-4 h-4" />
          </div>
          <span className="text-xs font-bold text-slate-300">
            Masa Menjawab:
          </span>
        </div>

        <div className={`text-base font-black font-mono tracking-wider ${textColor} ${timeRemaining <= 10 ? 'animate-bounce' : ''}`}>
          {timeRemaining} <span className="text-xs font-normal text-slate-400">saat</span>
        </div>
      </div>

      {/* Animated Progress Bar */}
      <div className="relative w-full h-2.5 bg-slate-900 rounded-full overflow-hidden p-0.5 border border-slate-700">
        <motion.div
          className={`h-full rounded-full bg-gradient-to-r ${barColor} shadow-sm`}
          initial={{ width: `${percentage}%` }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
        />
      </div>
    </div>
  );
};
