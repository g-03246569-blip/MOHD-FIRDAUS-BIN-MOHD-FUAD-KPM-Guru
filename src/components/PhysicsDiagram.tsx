import React from 'react';

interface DiagramProps {
  type?: 'thermometer' | 'phase_change' | 'piston_gas' | 'beaker_heating' | 'thermal_contact';
  className?: string;
}

export const PhysicsDiagram: React.FC<DiagramProps> = ({ type, className = "h-32 w-full max-w-xs mx-auto" }) => {
  if (!type) return null;

  switch (type) {
    case 'thermometer':
      return (
        <div className={`flex items-center justify-center p-3 bg-slate-900/40 rounded-xl border border-sky-500/20 backdrop-blur-sm ${className}`}>
          <svg viewBox="0 0 200 80" className="w-full h-full">
            {/* Thermometer Stem */}
            <rect x="20" y="32" width="150" height="16" rx="8" fill="#1e293b" stroke="#38bdf8" strokeWidth="2" />
            {/* Capillary Tube */}
            <line x1="35" y1="40" x2="160" y2="40" stroke="#0284c7" strokeWidth="3" strokeDasharray="2 2" />
            {/* Mercury Bulb */}
            <circle cx="35" cy="40" r="12" fill="#ef4444" stroke="#fca5a5" strokeWidth="2" />
            {/* Mercury Thread */}
            <rect x="35" y="38" width="85" height="4" rx="2" fill="#ef4444" />
            {/* Ticks */}
            <line x1="60" y1="26" x2="60" y2="32" stroke="#94a3b8" strokeWidth="2" />
            <text x="60" y="22" fill="#94a3b8" fontSize="10" textAnchor="middle">0°C</text>
            <line x1="110" y1="26" x2="110" y2="32" stroke="#f59e0b" strokeWidth="2" />
            <text x="110" y="22" fill="#f59e0b" fontSize="10" textAnchor="middle">θ°C</text>
            <line x1="160" y1="26" x2="160" y2="32" stroke="#ef4444" strokeWidth="2" />
            <text x="160" y="22" fill="#ef4444" fontSize="10" textAnchor="middle">100°C</text>
          </svg>
        </div>
      );

    case 'phase_change':
      return (
        <div className={`flex items-center justify-center p-3 bg-slate-900/40 rounded-xl border border-sky-500/20 backdrop-blur-sm ${className}`}>
          <svg viewBox="0 0 200 90" className="w-full h-full">
            {/* Axes */}
            <line x1="25" y1="75" x2="185" y2="75" stroke="#94a3b8" strokeWidth="2" />
            <line x1="25" y1="75" x2="25" y2="10" stroke="#94a3b8" strokeWidth="2" />
            <text x="185" y="86" fill="#94a3b8" fontSize="9" textAnchor="end">Masa (s)</text>
            <text x="10" y="15" fill="#94a3b8" fontSize="9" textAnchor="start">Suhu (°C)</text>
            
            {/* Graph line */}
            <polyline
              points="25,70 50,55 85,55 120,30 155,30 180,15"
              fill="none"
              stroke="#38bdf8"
              strokeWidth="3"
            />
            {/* Plateau 1 (Melting) */}
            <line x1="50" y1="55" x2="85" y2="55" stroke="#f59e0b" strokeWidth="4" />
            <text x="67" y="50" fill="#f59e0b" fontSize="8" fontWeight="bold" textAnchor="middle">Peleburan (L_f)</text>

            {/* Plateau 2 (Boiling) */}
            <line x1="120" y1="30" x2="155" y2="30" stroke="#ef4444" strokeWidth="4" />
            <text x="137" y="25" fill="#ef4444" fontSize="8" fontWeight="bold" textAnchor="middle">Pengewapan (L_v)</text>
          </svg>
        </div>
      );

    case 'piston_gas':
      return (
        <div className={`flex items-center justify-center p-3 bg-slate-900/40 rounded-xl border border-sky-500/20 backdrop-blur-sm ${className}`}>
          <svg viewBox="0 0 200 80" className="w-full h-full">
            {/* Cylinder Body */}
            <rect x="30" y="15" width="140" height="50" rx="4" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
            {/* Piston */}
            <rect x="110" y="17" width="12" height="46" rx="2" fill="#38bdf8" />
            <rect x="122" y="36" width="45" height="8" rx="2" fill="#0284c7" />
            {/* Gas molecules */}
            <circle cx="50" cy="30" r="3" fill="#ef4444" />
            <circle cx="70" cy="50" r="3" fill="#f59e0b" />
            <circle cx="85" cy="25" r="3" fill="#10b981" />
            <circle cx="95" cy="55" r="3" fill="#38bdf8" />
            <circle cx="60" cy="40" r="3" fill="#ec4899" />
            {/* Pressure arrow */}
            <path d="M 122 40 L 100 40" stroke="#ef4444" strokeWidth="2" markerEnd="url(#arrow)" />
            <text x="70" y="73" fill="#38bdf8" fontSize="10" fontWeight="bold" textAnchor="middle">
              Gas (P, V, T)
            </text>
          </svg>
        </div>
      );

    case 'beaker_heating':
      return (
        <div className={`flex items-center justify-center p-3 bg-slate-900/40 rounded-xl border border-sky-500/20 backdrop-blur-sm ${className}`}>
          <svg viewBox="0 0 200 85" className="w-full h-full">
            {/* Beaker */}
            <path d="M 60 10 L 60 60 Q 60 65 65 65 L 135 65 Q 140 65 140 60 L 140 10" fill="none" stroke="#38bdf8" strokeWidth="2" />
            {/* Liquid */}
            <path d="M 62 25 L 138 25 L 138 60 Q 138 63 135 63 L 65 63 Q 62 63 62 60 Z" fill="#0284c7" opacity="0.4" />
            {/* Thermometer in beaker */}
            <rect x="98" y="5" width="4" height="50" rx="2" fill="#cbd5e1" />
            <circle cx="100" cy="53" r="5" fill="#ef4444" />
            {/* Heater Base */}
            <rect x="50" y="70" width="100" height="8" rx="2" fill="#f59e0b" />
            {/* Heat Waves */}
            <path d="M 75 70 Q 78 66 81 70" stroke="#ef4444" strokeWidth="2" fill="none" />
            <path d="M 100 70 Q 103 66 106 70" stroke="#ef4444" strokeWidth="2" fill="none" />
            <path d="M 125 70 Q 128 66 131 70" stroke="#ef4444" strokeWidth="2" fill="none" />
          </svg>
        </div>
      );

    case 'thermal_contact':
      return (
        <div className={`flex items-center justify-center p-3 bg-slate-900/40 rounded-xl border border-sky-500/20 backdrop-blur-sm ${className}`}>
          <svg viewBox="0 0 200 80" className="w-full h-full">
            {/* Object P */}
            <rect x="25" y="15" width="65" height="50" rx="8" fill="#ef4444" opacity="0.8" stroke="#fca5a5" strokeWidth="2" />
            <text x="57" y="38" fill="#ffffff" fontSize="12" fontWeight="bold" textAnchor="middle">Objek P</text>
            <text x="57" y="52" fill="#fef08a" fontSize="10" textAnchor="middle">Suhu Tinggi</text>

            {/* Heat Flow Arrows */}
            <path d="M 92 32 L 108 32" stroke="#f59e0b" strokeWidth="3" markerEnd="url(#arrow)" />
            <path d="M 108 48 L 92 48" stroke="#f59e0b" strokeWidth="3" markerEnd="url(#arrow)" />

            {/* Object Q */}
            <rect x="110" y="15" width="65" height="50" rx="8" fill="#0284c7" opacity="0.8" stroke="#38bdf8" strokeWidth="2" />
            <text x="142" y="38" fill="#ffffff" fontSize="12" fontWeight="bold" textAnchor="middle">Objek Q</text>
            <text x="142" y="52" fill="#e0f2fe" fontSize="10" textAnchor="middle">Suhu Rendah</text>
          </svg>
        </div>
      );

    default:
      return null;
  }
};
