import React, { useState, useEffect } from 'react';
import { Sparkles, Heart } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ChibiBoyGirlScene({ currentStage, stagesData, onNextStage, onPrevStage }) {
  const [animKey, setAnimKey] = useState(0);

  const stageInfo = stagesData[currentStage] || stagesData[0];
  const isFinalStage = currentStage === stagesData.length - 1;

  useEffect(() => {
    setAnimKey((prev) => prev + 1);
    if (isFinalStage) {
      confetti({
        particleCount: 160,
        spread: 120,
        origin: { y: 0.5 },
        colors: ['#ff4d6d', '#ffb703', '#4361ee', '#a855f7', '#38bdf8', '#ffffff'],
      });
    }
  }, [currentStage, isFinalStage]);

  return (
    <div className="relative z-20 w-full max-w-5xl mx-auto px-4 pt-4 pb-20 flex flex-col items-center min-h-[75vh] justify-between">
      {/* Header Banner - Hidden at Final Fireworks Stage per request */}
      <div className="text-center space-y-3 mt-2 max-w-3xl min-h-[110px] flex flex-col items-center justify-center">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/25 border border-white/50 backdrop-blur-md text-amber-200 text-xs font-bold uppercase tracking-widest animate-bounce shadow-xl">
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
          <span>mình huề nha</span>
          <Sparkles className="w-3.5 h-3.5 text-amber-300" />
        </div>

        {!isFinalStage && (
          <>
            <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-white to-pink-100 drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)] leading-tight font-heading">
              {stageInfo.title}
            </h1>

            <p className="text-2xl sm:text-4xl font-handwriting text-amber-100 tracking-wide drop-shadow-[0_4px_12px_rgba(0,0,0,0.9)] flex items-center justify-center font-bold">
              "{stageInfo.quote}"
            </p>
          </>
        )}
      </div>

      {/* Main Scene Container */}
      <div className="relative w-full max-w-3xl my-6 flex items-center justify-center min-h-[320px]">
        {isFinalStage ? (
          /* Final Stage: Vịt & Hậu Sitting Leaning Shoulders Facing Away Watching Fireworks */
          <div className="relative flex flex-col items-center justify-center animate-fade-in z-20">
            {/* Glowing Hearts */}
            <div className="absolute -top-14 flex items-center gap-6 animate-pulse">
              <Sparkles className="w-6 h-6 text-amber-300 animate-spin" style={{ animationDuration: '5s' }} />
              <Heart className="w-8 h-8 text-pink-400 fill-current animate-bounce" />
              <Sparkles className="w-8 h-8 text-sky-300 animate-spin" style={{ animationDuration: '7s' }} />
            </div>

            {/* Backview Vector of Vịt & Hậu Leaning Shoulders */}
            <div className="relative w-72 h-72 sm:w-96 sm:h-96 drop-shadow-[0_20px_40px_rgba(0,0,0,0.8)]">
              <svg viewBox="0 0 300 240" className="w-full h-full">
                <ellipse cx="150" cy="220" rx="145" ry="30" fill="#15803d" />
                <ellipse cx="150" cy="225" rx="135" ry="20" fill="#166534" />

                <circle cx="45" cy="205" r="4" fill="#fef08a" />
                <circle cx="255" cy="200" r="5" fill="#fef08a" />
                <circle cx="105" cy="218" r="3" fill="#fef08a" />
                <circle cx="195" cy="212" r="4" fill="#fef08a" />

                <path d="M 85 140 Q 120 120 145 135 L 155 210 L 75 210 Z" fill="#1d4ed8" />
                <path d="M 80 85 Q 115 50 145 85 Q 150 135 80 135 Z" fill="#0f172a" />
                <circle cx="110" cy="95" r="36" fill="#1e1b4b" />

                <path d="M 140 135 Q 170 120 205 140 L 220 210 L 135 210 Z" fill="#ff4d6d" />
                <path d="M 135 80 Q 175 45 205 80 Q 220 145 190 170 Q 165 145 135 80 Z" fill="#582f0e" />
                <circle cx="145" cy="75" r="8" fill="#ffb703" />
                <circle cx="195" cy="75" r="8" fill="#ffb703" />

                <path
                  d="M 150 70 Q 150 60 140 60 Q 130 60 130 72.5 Q 130 85 150 97.5 Q 170 85 170 72.5 Q 170 60 160 60 Q 150 60 150 70 Z"
                  fill="#ff4d6d"
                  opacity="0.9"
                  transform="scale(0.5) translate(140, 30)"
                />
              </svg>
            </div>

            <span className="mt-2 text-xs sm:text-sm font-extrabold text-white tracking-wider bg-slate-950/80 backdrop-blur-md px-6 py-2 rounded-full border border-pink-400/60 shadow-2xl">
              Vịt 💞 Hậu Dựa Vai Nhau Ngắm Pháo Hoa 🎆
            </span>
          </div>
        ) : (
          /* Stages 0-4: Vịt Approaching Right Next To Hậu Presenting Bouquet */
          <div className="relative flex items-center justify-center w-full">
            {/* Left Side: Chibi Boy Vịt */}
            <div
              key={animKey}
              className="relative flex flex-col items-center animate-approach-hau z-20"
            >
              <div className="relative flex items-center justify-center animate-bounce-gentle">
                <div className="absolute -inset-3 rounded-full bg-amber-300/40 blur-2xl animate-pulse" />

                <div className="relative w-44 h-44 sm:w-56 sm:h-56">
                  <svg
                    viewBox="0 0 200 200"
                    className="w-full h-full drop-shadow-[0_12px_24px_rgba(0,0,0,0.4)]"
                  >
                    <path
                      d="M 60 75 Q 100 30 140 75 Q 155 100 145 120 Q 140 90 100 90 Q 60 90 55 120 Z"
                      fill="#1e1b4b"
                    />
                    <circle cx="100" cy="100" r="42" fill="#ffe0bd" />
                    <ellipse cx="85" cy="98" rx="5" ry="7" fill="#0f172a" />
                    <ellipse cx="115" cy="98" rx="5" ry="7" fill="#0f172a" />
                    <circle cx="86" cy="96" r="2" fill="#ffffff" />
                    <circle cx="116" cy="96" r="2" fill="#ffffff" />
                    <ellipse cx="78" cy="108" rx="7" ry="4" fill="#ff758f" opacity="0.75" />
                    <ellipse cx="122" cy="108" rx="7" ry="4" fill="#ff758f" opacity="0.75" />
                    <path d="M 92 112 Q 100 119 108 112" stroke="#e11d48" strokeWidth="2.5" strokeLinecap="round" fill="none" />
                    <path d="M 65 140 Q 100 125 135 140 L 145 190 L 55 190 Z" fill="#2563eb" />
                    <path d="M 85 140 L 100 160 L 115 140 Z" fill="#ffffff" />
                    <path d="M 65 148 Q 110 155 145 160" stroke="#ffe0bd" strokeWidth="12" strokeLinecap="round" fill="none" />
                  </svg>
                </div>

                {stageInfo.cutoutImage && (
                  <div className="absolute right-[-25px] sm:right-[-35px] top-6 w-36 h-36 sm:w-48 sm:h-48 pointer-events-none z-30">
                    <img
                      src={stageInfo.cutoutImage}
                      alt={stageInfo.flowerName}
                      className={`w-full h-full object-contain animate-sway-wind ${stageInfo.glowShadow}`}
                    />
                  </div>
                )}
              </div>

              <span className="mt-2 text-xs sm:text-sm font-extrabold text-white tracking-wider bg-blue-950/80 px-4 py-1 rounded-full border border-blue-300/50 shadow-lg">
                Vịt 👦
              </span>
            </div>

            {/* Right Side: Chibi Girl Hậu */}
            <div className="relative flex flex-col items-center z-10 -ml-4 sm:-ml-8">
              <div className="relative w-44 h-44 sm:w-56 sm:h-56 flex items-center justify-center">
                <div className="absolute -inset-3 rounded-full bg-pink-400/40 blur-2xl animate-pulse" />

                <div className="absolute -top-6 flex items-center gap-1.5 animate-bounce">
                  <Heart className="w-5 h-5 text-rose-500 fill-current animate-ping" />
                  <Heart className="w-6 h-6 text-amber-300 fill-current" />
                  <Heart className="w-7 h-7 text-pink-400 fill-current" />
                </div>

                <svg
                  viewBox="0 0 200 200"
                  className="w-full h-full drop-shadow-[0_12px_24px_rgba(0,0,0,0.4)]"
                >
                  <path
                    d="M 50 85 Q 100 20 150 85 Q 165 140 150 170 Q 135 150 100 150 Q 65 150 50 170 Z"
                    fill="#78350f"
                  />
                  <circle cx="58" cy="70" r="10" fill="#ff4d6d" />
                  <circle cx="142" cy="70" r="10" fill="#ff4d6d" />
                  <circle cx="100" cy="100" r="42" fill="#ffe0bd" />
                  <ellipse cx="85" cy="98" rx="6" ry="8" fill="#9f1239" />
                  <ellipse cx="115" cy="98" rx="6" ry="8" fill="#9f1239" />
                  <circle cx="86" cy="95" r="2.5" fill="#ffffff" />
                  <circle cx="116" cy="95" r="2.5" fill="#ffffff" />
                  <ellipse cx="76" cy="108" rx="8" ry="5" fill="#ff4d6d" opacity="0.85" />
                  <ellipse cx="124" cy="108" rx="8" ry="5" fill="#ff4d6d" opacity="0.85" />
                  <circle cx="100" cy="114" r="5" fill="#e11d48" />
                  <path d="M 65 140 Q 100 130 135 140 L 150 190 L 50 190 Z" fill="#ff758f" />
                  <path d="M 85 140 Q 100 150 115 140 Z" fill="#ffffff" />
                </svg>
              </div>

              <span className="mt-2 text-xs sm:text-sm font-extrabold text-white tracking-wider bg-pink-950/80 px-4 py-1 rounded-full border border-pink-300/50 shadow-lg">
                Hậu 👧
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Meaning Pill - Hidden at final stage for ultra clean view */}
      {!isFinalStage && (
        <div className="my-1 px-6 py-2 rounded-full glass-panel border border-white/40 shadow-xl backdrop-blur-md flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-amber-300 animate-spin" style={{ animationDuration: '6s' }} />
          <span className="text-xs sm:text-sm font-extrabold text-white">
            {stageInfo.meaning}
          </span>
        </div>
      )}

      {/* Navigation Controls */}
      <div className="w-full flex items-center justify-between gap-4 mt-2 max-w-xl">
        <button
          onClick={onPrevStage}
          disabled={currentStage === 0}
          className="px-5 py-2.5 rounded-full glass-panel text-white text-sm font-bold hover:bg-white/20 disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-md"
        >
          ← Đóa Trước
        </button>

        <div className="flex items-center gap-2.5">
          {stagesData.map((stage, idx) => (
            <button
              key={idx}
              onClick={() => onStageChange?.(idx)}
              className={`w-4 h-4 rounded-full transition-all duration-300 ${
                currentStage === idx
                  ? 'bg-amber-300 scale-125 shadow-[0_0_12px_#ffb703]'
                  : 'bg-white/40 hover:bg-white/70'
              }`}
              title={stage.flowerName}
            />
          ))}
        </div>

        <button
          onClick={onNextStage}
          disabled={currentStage === stagesData.length - 1}
          className="px-5 py-2.5 rounded-full glass-button text-white text-sm font-bold hover:scale-105 disabled:opacity-30 disabled:cursor-not-allowed transition-all shadow-lg"
        >
          {currentStage === stagesData.length - 2 ? 'Xem Pháo Hoa 🎆' : 'Đóa Tiếp Theo →'}
        </button>
      </div>
    </div>
  );
}
