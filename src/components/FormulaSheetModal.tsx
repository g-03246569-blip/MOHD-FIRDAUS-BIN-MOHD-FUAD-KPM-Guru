import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, BookOpen, Zap } from 'lucide-react';
import { soundManager } from '../utils/soundEffects';

interface FormulaSheetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FormulaSheetModal: React.FC<FormulaSheetModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto bg-slate-900 border border-sky-500/30 rounded-2xl p-6 shadow-2xl text-slate-100"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-sky-500/20 text-sky-400 border border-sky-500/30">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Kad Rumus & Konsep Fizik Bab 4: Haba</h3>
                <p className="text-xs text-sky-400">Fizik KSSM Tingkatan 4 SPM</p>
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

          {/* Formulas Content */}
          <div className="space-y-4 text-sm">
            {/* 4.1 Keseimbangan Haba */}
            <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/60">
              <h4 className="flex items-center gap-2 font-semibold text-amber-400 mb-2">
                <Zap className="w-4 h-4" /> 4.1 Keseimbangan Haba & Pengkalibrasian
              </h4>
              <ul className="space-y-1.5 text-slate-300">
                <li>• <strong>Keseimbangan Haba:</strong> Kadar pemindahan haba bersih = 0, Suhu adalah sama.</li>
                <li>
                  • <strong>Persamaan Pengkalibrasian Termometer:</strong>
                  <div className="my-1 p-2 bg-slate-900 rounded font-mono text-sky-300 text-center">
                    θ = [(L_θ - L_0) / (L_100 - L_0)] × 100°C
                  </div>
                </li>
              </ul>
            </div>

            {/* 4.2 Muatan Haba Tentu */}
            <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/60">
              <h4 className="flex items-center gap-2 font-semibold text-emerald-400 mb-2">
                <Zap className="w-4 h-4" /> 4.2 Muatan Haba Tentu
              </h4>
              <ul className="space-y-1.5 text-slate-300">
                <li>
                  • <strong>Rumus Kuantiti Haba:</strong>
                  <div className="my-1 p-2 bg-slate-900 rounded font-mono text-emerald-300 text-center">
                    Q = m c Δθ
                  </div>
                </li>
                <li>• <strong>Pemanas Elektrik:</strong> Q = E = P × t = m c Δθ</li>
                <li>• <strong>Pencampuran Cecair:</strong> Haba dilepas (m₁cΔθ₁) = Haba diserap (m₂cΔθ₂)</li>
              </ul>
            </div>

            {/* 4.3 Haba Pendam Tentu */}
            <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/60">
              <h4 className="flex items-center gap-2 font-semibold text-purple-400 mb-2">
                <Zap className="w-4 h-4" /> 4.3 Haba Pendam Tentu (Perubahan Fasa)
              </h4>
              <ul className="space-y-1.5 text-slate-300">
                <li>
                  • <strong>Rumus Haba Pendam:</strong>
                  <div className="my-1 p-2 bg-slate-900 rounded font-mono text-purple-300 text-center">
                    Q = m L
                  </div>
                </li>
                <li>• <strong>Peleburan (L_f):</strong> Pepejal ⇌ Cecair pada Takat Lebur (Suhu malar).</li>
                <li>• <strong>Pengewapan (L_v):</strong> Cecair ⇌ Gas pada Takat Didih (Suhu malar).</li>
              </ul>
            </div>

            {/* 4.4 Hukum-hukum Gas */}
            <div className="p-4 rounded-xl bg-slate-800/60 border border-slate-700/60">
              <h4 className="flex items-center gap-2 font-semibold text-sky-400 mb-2">
                <Zap className="w-4 h-4" /> 4.4 Hukum-hukum Gas
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-2 my-2 text-xs font-mono">
                <div className="p-2.5 bg-slate-900 rounded border border-slate-700 text-center">
                  <div className="font-bold text-sky-300 mb-1">Hukum Boyle</div>
                  <div className="text-white font-bold">P₁ V₁ = P₂ V₂</div>
                  <div className="text-slate-400 text-[10px] mt-1">(Suhu T malar)</div>
                </div>
                <div className="p-2.5 bg-slate-900 rounded border border-slate-700 text-center">
                  <div className="font-bold text-sky-300 mb-1">Hukum Charles</div>
                  <div className="text-white font-bold">V₁ / T₁ = V₂ / T₂</div>
                  <div className="text-slate-400 text-[10px] mt-1">(Tekanan P malar)</div>
                </div>
                <div className="p-2.5 bg-slate-900 rounded border border-slate-700 text-center">
                  <div className="font-bold text-sky-300 mb-1">Hukum Tekanan</div>
                  <div className="text-white font-bold">P₁ / T₁ = P₂ / T₂</div>
                  <div className="text-slate-400 text-[10px] mt-1">(Isipadu V malar)</div>
                </div>
              </div>
              <p className="text-amber-300 text-xs mt-2">
                ⚠️ <strong>PENTING:</strong> Sentiasa tukar suhu °C kepada Kelvin (K): <code className="bg-slate-900 px-1 py-0.5 rounded">T(K) = θ(°C) + 273</code>
              </p>
            </div>
          </div>

          {/* Footer close button */}
          <div className="mt-6 pt-4 border-t border-slate-800 flex justify-end">
            <button
              onClick={() => {
                soundManager.playButtonClick();
                onClose();
              }}
              className="px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-sm transition-colors shadow-lg shadow-sky-500/20"
            >
              Faham, Tutup Kad Rumus
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
