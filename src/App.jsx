import React, { useState } from 'react';
import PetalCanvas from './components/PetalCanvas';
import FireworksCanvas from './components/FireworksCanvas';
import AudioPlayer from './components/AudioPlayer';
import ChibiBoyGirlScene from './components/ChibiBoyGirlScene';
import BouquetShowcaseGrid from './components/BouquetShowcaseGrid';
import ConfessionModal from './components/ConfessionModal';
import { Heart, RotateCcw, MessageCircleHeart } from 'lucide-react';

const STAGES_DATA = [
  {
    id: 'intro',
    title: 'Mỗi Ngày Tôi Sẽ Tặng Cho Em 1 Đóa Hoa',
    quote: 'Mỗi ngày tôi sẽ tặng cho em 1 đóa hoa',
    flowerName: '1 Đóa Hoa',
    meaning: 'Mỗi ngày 1 đóa hoa',
    cutoutImage: '/assets/rose_cutout.png',
    glowShadow: 'drop-shadow-glow-rose',
    isBouquetCard: false,
  },
  {
    id: 'rose',
    title: '1 Đóa Hồng Đỏ',
    quote: '1 đóa hồng đỏ',
    flowerName: 'Bó Hoa Hồng Đỏ',
    meaning: 'Đóa hoa thứ nhất',
    cutoutImage: '/assets/rose_cutout.png',
    glowShadow: 'drop-shadow-glow-rose',
    isBouquetCard: true,
  },
  {
    id: 'marigold',
    title: '1 Đóa Cúc Vạn Thọ',
    quote: '1 đóa cúc vạn thọ',
    flowerName: 'Bó Hoa Cúc Vạn Thọ',
    meaning: 'Đóa hoa thứ hai',
    cutoutImage: '/assets/marigold_cutout.png',
    glowShadow: 'drop-shadow-glow-marigold',
    isBouquetCard: true,
  },
  {
    id: 'iris',
    title: '1 Đóa Diên Vĩ',
    quote: '1 đóa diên vĩ',
    flowerName: 'Bó Hoa Diên Vĩ',
    meaning: 'Đóa hoa thứ ba',
    cutoutImage: '/assets/iris_cutout.png',
    glowShadow: 'drop-shadow-glow-iris',
    isBouquetCard: true,
  },
  {
    id: 'dahlia',
    title: '1 Đóa Thược Dược',
    quote: '1 đóa thược dược',
    flowerName: 'Bó Hoa Thược Dược',
    meaning: 'Đóa hoa thứ tư',
    cutoutImage: '/assets/dahlia_cutout.png',
    glowShadow: 'drop-shadow-glow-dahlia',
    isBouquetCard: true,
  },
  {
    id: 'forever',
    title: 'Và Bài Hát Tình Yêu Này 🎵',
    quote: 'Bài hát tình yêu lãng mạn',
    flowerName: 'Bài Hát Tình Yêu',
    meaning: 'Ngắm pháo hoa lung linh rực rỡ',
    cutoutImage: null,
    glowShadow: 'drop-shadow-glow-rose',
    isBouquetCard: false,
  },
];

export default function App() {
  const [currentStage, setCurrentStage] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const isFinalNightStage = currentStage === STAGES_DATA.length - 1;

  const handleNextStage = () => {
    if (currentStage < STAGES_DATA.length - 1) {
      setCurrentStage(currentStage + 1);
    } else {
      setIsModalOpen(true);
    }
  };

  const handlePrevStage = () => {
    if (currentStage > 0) {
      setCurrentStage(currentStage - 1);
    }
  };

  const handleReset = () => {
    setCurrentStage(0);
  };

  return (
    <div
      className="relative min-h-screen bg-cover bg-center bg-no-repeat text-slate-100 flex flex-col justify-between select-none transition-all duration-1000"
      style={{
        backgroundImage: isFinalNightStage
          ? "url('/assets/night_bg.jpg')"
          : "url('/assets/bg.jpg')",
      }}
    >
      {/* Dynamic Overlay */}
      <div
        className={`absolute inset-0 transition-opacity duration-1000 pointer-events-none ${
          isFinalNightStage
            ? 'bg-gradient-to-b from-slate-950/40 via-purple-950/20 to-slate-950/60'
            : 'bg-gradient-to-b from-sky-950/25 via-transparent to-emerald-950/40'
        }`}
      />

      {/* Dynamic Animated Canvas Petals */}
      <PetalCanvas currentStage={currentStage} />

      {/* Dazzling Bursting Giant Fireworks Canvas on Final Night Stage (8s+) */}
      <FireworksCanvas active={isFinalNightStage} />

      {/* Top Navbar */}
      <header className="relative z-20 w-full px-6 py-4 flex items-center justify-between glass-panel border-b border-white/40 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-rose-500 to-amber-300 flex items-center justify-center shadow-lg animate-heart-glow">
            <Heart className="w-5 h-5 text-white fill-current" />
          </div>
          <div>
            <h1 className="text-lg font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-amber-100 via-white to-pink-100 drop-shadow">
              chúng mình như trước nhé
            </h1>
            <p className="text-xs text-amber-200 font-bold drop-shadow">Mỗi Ngày 1 Đóa Hoa</p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-4 py-2 rounded-full glass-button text-white text-xs font-bold flex items-center gap-1.5 hover:scale-105 transition-transform shadow-lg"
          >
            <MessageCircleHeart className="w-4 h-4 text-amber-300" />
            Lời Nhắn
          </button>

          <button
            onClick={handleReset}
            className="p-2 rounded-full glass-panel text-white hover:bg-white/30 transition-colors shadow-md"
            title="Xem lại từ đầu"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Interactive Scene */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center">
        <ChibiBoyGirlScene
          currentStage={currentStage}
          stagesData={STAGES_DATA}
          onNextStage={handleNextStage}
          onPrevStage={handlePrevStage}
          onStageChange={(idx) => setCurrentStage(idx)}
        />

        {/* 4 Bouquet Showcase Grid */}
        <BouquetShowcaseGrid
          stagesData={STAGES_DATA}
          onSelectStage={(idx) => setCurrentStage(idx)}
        />
      </main>

      {/* Audio Player & Time Sync Controller */}
      <AudioPlayer
        isPlaying={isPlaying}
        setIsPlaying={setIsPlaying}
        currentStage={currentStage}
        onStageChange={setCurrentStage}
        lyrics={STAGES_DATA}
      />

      {/* Confession Modal */}
      <ConfessionModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

      {/* Footer */}
      <footer className="relative z-10 w-full py-4 text-center text-xs text-white/90 font-extrabold drop-shadow">
        <p>Mỗi Ngày 1 Đóa Hoa | mình huề nha</p>
      </footer>
    </div>
  );
}
