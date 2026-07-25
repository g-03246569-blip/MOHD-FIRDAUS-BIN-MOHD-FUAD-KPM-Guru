import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Play, Sparkles, BookOpen, Trophy, Clock, Zap, User, Flame, CheckCircle2 } from 'lucide-react';
import { soundManager } from '../utils/soundEffects';

interface WelcomeScreenProps {
  initialName: string;
  onStartQuiz: (name: string) => void;
  onOpenFormulas: () => void;
  onOpenLeaderboard: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  initialName,
  onStartQuiz,
  onOpenFormulas,
  onOpenLeaderboard
}) => {
  const [nameInput, setNameInput] = useState(initialName || '');
  const [errorMsg, setErrorMsg] = useState('');

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim()) {
      setErrorMsg('Sila masukkan nama anda sebelum memulakan kuiz.');
      return;
    }
    setErrorMsg('');
    soundManager.playButtonClick();
    onStartQuiz(nameInput.trim());
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      className="w-full max-w-3xl mx-auto space-y-6 pb-12"
    >
      {/* Main Welcome Hero Card */}
      <div className="bg-gradient-to-b from-slate-900 to-slate-900/90 border border-sky-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-md relative overflow-hidden">
        {/* Glow accent decoration */}
        <div className="absolute -top-24 -right-24 w-60 h-60 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-60 h-60 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="text-center space-y-3 relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/15 border border-sky-500/30 text-sky-300 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" /> KSSM Tingkatan 4 SPM Physics
          </div>

          <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
            Kuiz Interaktif Bab 4: Haba
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto leading-relaxed">
            Uji kefahaman anda mengandungi <strong>25 soalan objektif</strong> bertaraf SPM KSSM dengan pemasa <strong>90 saat</strong>, bantuan kuasa (power-up), dan ganjaran markah terkumpul.
          </p>
        </div>

        {/* Participant Name Form (Ruang Menulis Nama) */}
        <form onSubmit={handleStart} className="mt-8 max-w-md mx-auto space-y-4 relative z-10">
          <div className="space-y-1.5 text-left">
            <label className="block text-xs font-bold text-sky-300 flex items-center gap-1.5">
              <User className="w-4 h-4 text-sky-400" />
              Ruang Nama Peserta:
            </label>
            <input
              type="text"
              value={nameInput}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder="Contoh: Ahmad Zarif / Nurul Ain"
              maxLength={30}
              className="w-full px-4 py-3 rounded-2xl bg-slate-800/90 border border-slate-700 text-white placeholder-slate-500 text-sm font-semibold focus:outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-400/20 transition-all shadow-inner"
            />
            {errorMsg && <p className="text-xs text-rose-400 font-medium pl-1">{errorMsg}</p>}
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-sky-500 via-blue-600 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-slate-950 font-black text-base shadow-xl shadow-sky-500/25 transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
          >
            <Play className="w-5 h-5 fill-slate-950" />
            <span>Mula Kuiz Interaktif Sekarang</span>
          </button>
        </form>

        {/* Action Row */}
        <div className="mt-6 pt-6 border-t border-slate-800/80 flex flex-wrap justify-center items-center gap-3 relative z-10">
          <button
            onClick={() => {
              soundManager.playButtonClick();
              onOpenFormulas();
            }}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-sky-300 text-xs font-bold transition-all"
          >
            <BookOpen className="w-4 h-4 text-sky-400" /> Kad Rumus Fizik
          </button>

          <button
            onClick={() => {
              soundManager.playButtonClick();
              onOpenLeaderboard();
            }}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-300 text-xs font-bold transition-all"
          >
            <Trophy className="w-4 h-4 text-amber-400" /> Papan Markah Utama
          </button>
        </div>
      </div>

      {/* Feature & Rules Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 space-y-2">
          <div className="p-2 rounded-xl bg-sky-500/20 text-sky-400 w-fit">
            <Clock className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-white text-sm">Pemasa 90 Saat</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Setiap soalan diberikan tempoh jawapan 90 saat. Bertindak cepat untuk mengumpul rentetan (streak) jawapan betul!
          </p>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 space-y-2">
          <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 w-fit">
            <Zap className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-white text-sm">Power-Ups Khas</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Gunakan kuasa bantuan seperti <strong>Singkir 2 Jawapan (50:50)</strong>, <strong>Ganda 3x Markah</strong>, dan <strong>Ulang Semula (Peluang Kedua)</strong>!
          </p>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-4 space-y-2">
          <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 w-fit">
            <CheckCircle2 className="w-5 h-5" />
          </div>
          <h3 className="font-bold text-white text-sm">25 Soalan Objektif SPM</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Menjangkumi kesemua 4 subtopik: Keseimbangan Haba, Muatan Haba Tentu, Haba Pendam Tentu, dan Hukum Gas.
          </p>
        </div>
      </div>

      {/* Subtopics Covered List */}
      <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-3">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider text-sky-400">
          Cakupan Subtopik Bab 4 (Fizik KSSM Tingkatan 4):
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          <div className="p-3 bg-slate-800/60 rounded-xl border border-slate-700/60 text-slate-200">
            <strong>4.1 Keseimbangan Haba:</strong> Sentuhan haba, pengkalibrasian termometer, dan termometer klinikal.
          </div>
          <div className="p-3 bg-slate-800/60 rounded-xl border border-slate-700/60 text-slate-200">
            <strong>4.2 Muatan Haba Tentu:</strong> Q = mcΔT, pemanas elektrik, dan campuran cecair.
          </div>
          <div className="p-3 bg-slate-800/60 rounded-xl border border-slate-700/60 text-slate-200">
            <strong>4.3 Haba Pendam Tentu:</strong> Q = mL, peleburan (L_f), pengewapan (L_v), dan penyejukan peluh.
          </div>
          <div className="p-3 bg-slate-800/60 rounded-xl border border-slate-700/60 text-slate-200">
            <strong>4.4 Hukum-hukum Gas:</strong> Hukum Boyle, Hukum Charles, dan Hukum Tekanan/Gay-Lussac.
          </div>
        </div>
      </div>
    </motion.div>
  );
};
