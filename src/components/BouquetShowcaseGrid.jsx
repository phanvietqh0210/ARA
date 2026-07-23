import React, { useState } from 'react';
import { Sparkles, Wind } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function BouquetShowcaseGrid({ stagesData, onSelectStage }) {
  const [swayIntensity, setSwayIntensity] = useState('medium');

  const triggerLoveConfetti = () => {
    confetti({
      particleCount: 80,
      spread: 90,
      origin: { y: 0.6 },
      colors: ['#ff4d6d', '#ffb703', '#4361ee', '#a855f7'],
    });
  };

  const getSwayClass = () => {
    if (swayIntensity === 'light') return 'animate-sway-gentle';
    if (swayIntensity === 'strong') return 'animate-sway-wind scale-105';
    return 'animate-sway-wind';
  };

  // ONLY render the 4 main flower bouquets (exclude intro and forever)
  const bouquets = stagesData.filter((s) => s.isBouquetCard);

  return (
    <section className="relative z-10 w-full max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-white to-pink-100 font-heading drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]">
            Bộ 4 Bó Hoa Lung Lay Trong Gió 🌸
          </h2>
          <p className="text-sm font-bold text-white/90 drop-shadow mt-1">
            Chạm vào từng bó hoa để đưa chàng trai chạy ra tặng hoa
          </p>
        </div>

        {/* Sway Speed Toggle */}
        <div className="flex items-center gap-2 glass-panel p-1.5 rounded-full border border-white/40 shadow-lg">
          <span className="text-xs font-bold text-amber-200 px-3 flex items-center gap-1">
            <Wind className="w-3.5 h-3.5 text-amber-300" /> Gió:
          </span>
          {['light', 'medium', 'strong'].map((mode) => (
            <button
              key={mode}
              onClick={() => setSwayIntensity(mode)}
              className={`px-3 py-1 text-xs font-bold rounded-full transition-all capitalize ${
                swayIntensity === mode
                  ? 'bg-rose-500 text-white shadow-md'
                  : 'text-white/80 hover:bg-white/20'
              }`}
            >
              {mode === 'light' ? 'Nhẹ' : mode === 'medium' ? 'Vừa' : 'Mạnh'}
            </button>
          ))}
        </div>
      </div>

      {/* Exactly 4 Bouquet Cards in 1 Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {bouquets.map((bouquet, index) => (
          <div
            key={bouquet.id}
            onClick={() => {
              onSelectStage(index + 1); // Select the exact stage (1, 2, 3, 4)
              triggerLoveConfetti();
            }}
            className="glass-card group relative p-6 flex flex-col items-center text-center cursor-pointer border border-white/30 hover:border-white/70 rounded-3xl overflow-visible transition-all duration-500"
          >
            {/* Background Glow */}
            <div className="absolute -inset-2 rounded-3xl opacity-20 group-hover:opacity-60 blur-xl transition-all duration-500 bg-gradient-to-tr from-white/30 to-pink-500/30" />

            {/* Cutout Transparent Bouquet Image (NO SQUARE FRAME) */}
            <div className="relative w-44 h-44 mb-3 flex items-center justify-center overflow-visible">
              <img
                src={bouquet.cutoutImage}
                alt={bouquet.flowerName}
                className={`w-full h-full object-contain ${getSwayClass()} ${bouquet.glowShadow} group-hover:scale-110 transition-transform duration-500`}
                style={{ animationDelay: `${index * 0.4}s` }}
              />

              {/* Sparkle Icon */}
              <div className="absolute top-0 right-0 bg-white/30 p-2 rounded-full backdrop-blur-md border border-white/40 text-amber-300 opacity-0 group-hover:opacity-100 transition-opacity shadow-md">
                <Sparkles className="w-4 h-4 animate-spin" style={{ animationDuration: '4s' }} />
              </div>
            </div>

            {/* Information */}
            <div className="relative z-10 space-y-1.5">
              <h3 className="text-xl font-extrabold text-white group-hover:text-amber-200 transition-colors drop-shadow">
                {bouquet.flowerName}
              </h3>
              <p className="text-xs font-bold text-amber-100 italic drop-shadow">
                "{bouquet.quote}"
              </p>
              <div className="pt-2">
                <span className="inline-block text-[11px] font-extrabold text-white px-3.5 py-1 rounded-full bg-rose-500/80 border border-rose-300/50 shadow-md">
                  {bouquet.meaning}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
