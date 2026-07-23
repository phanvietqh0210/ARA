import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Volume2, VolumeX, Upload, Sparkles } from 'lucide-react';

export default function AudioPlayer({
  isPlaying,
  setIsPlaying,
  currentStage,
  onStageChange,
  lyrics = [],
}) {
  const [isMuted, setIsMuted] = useState(false);
  const [customAudioUrl, setCustomAudioUrl] = useState('/audio/conan.mp3');
  const [userInteracted, setUserInteracted] = useState(false);
  const audioRef = useRef(null);

  // Instant Autoplay on Mount + Global Window Touch/Click Listener for Browser Autoplay Policy
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const startAudio = () => {
      audio.play().then(() => {
        setIsPlaying(true);
        setUserInteracted(true);
      }).catch((e) => {
        console.log('Autoplay blocked until user interaction', e);
      });
    };

    // Attempt autoplay immediately
    startAudio();

    // Global listener so ANY click/tap/scroll anywhere on the page starts audio instantly
    const handleGlobalInteraction = () => {
      if (audio.paused) {
        startAudio();
      }
    };

    window.addEventListener('click', handleGlobalInteraction);
    window.addEventListener('touchstart', handleGlobalInteraction);
    window.addEventListener('pointerdown', handleGlobalInteraction);
    window.addEventListener('keydown', handleGlobalInteraction);

    return () => {
      window.removeEventListener('click', handleGlobalInteraction);
      window.removeEventListener('touchstart', handleGlobalInteraction);
      window.removeEventListener('pointerdown', handleGlobalInteraction);
      window.removeEventListener('keydown', handleGlobalInteraction);
    };
  }, []);

  // Sync stage with precise Audio timestamps
  const handleTimeUpdate = () => {
    const audio = audioRef.current;
    if (!audio) return;
    const time = audio.currentTime;

    let targetStage = 0;
    if (time >= 3 && time < 4) {
      targetStage = 1;
    } else if (time >= 4 && time < 5) {
      targetStage = 2;
    } else if (time >= 5 && time < 6) {
      targetStage = 3;
    } else if (time >= 6 && time < 8) {
      targetStage = 4;
    } else if (time >= 8) {
      targetStage = 5;
    }

    if (targetStage !== currentStage) {
      onStageChange?.(targetStage);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setCustomAudioUrl(url);
      setIsPlaying(true);
      if (audioRef.current) {
        audioRef.current.play();
      }
    }
  };

  const togglePlay = () => {
    const audio = audioRef.current;
    if (audio) {
      if (isPlaying) {
        audio.pause();
      } else {
        audio.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <div className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 w-11/12 max-w-xl">
      {/* Visual cue if audio hasn't started due to browser policy */}
      {!isPlaying && (
        <div className="mb-2 text-center">
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-amber-400 text-slate-950 font-extrabold text-xs shadow-xl animate-bounce">
            <Sparkles className="w-4 h-4 text-slate-950" />
            Chạm bất kỳ đâu trên màn hình để bật nhạc conan.mp3!
          </span>
        </div>
      )}

      <div className="glass-panel rounded-full px-5 py-3 flex items-center justify-between gap-4 shadow-2xl border border-white/40 backdrop-blur-lg">
        {/* Play/Pause Button */}
        <button
          onClick={togglePlay}
          className="relative group p-3.5 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400 text-white font-bold shadow-lg hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center glow-rose"
          title={isPlaying ? 'Tạm dừng' : 'Phát Nhạc Vịt 💕 Hậu'}
        >
          <div className="absolute -inset-1 rounded-full bg-pink-500/40 blur-sm group-hover:bg-amber-400/60 transition-all animate-pulse" />
          {isPlaying ? (
            <Pause className="w-6 h-6 relative z-10 fill-current" />
          ) : (
            <Play className="w-6 h-6 relative z-10 fill-current translate-x-0.5" />
          )}
        </button>

        {/* Info & Sound Visualizer */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <Sparkles className="w-4 h-4 text-amber-300 animate-spin" style={{ animationDuration: '8s' }} />
            <h4 className="text-xs font-bold tracking-wider text-amber-100 uppercase truncate">
              {isPlaying ? 'Đang phát: audio/conan.mp3 (Vịt 💕 Hậu)' : 'Chạm để phát nhạc'}
            </h4>
          </div>

          {/* Sound Wave Bars */}
          <div className="flex items-end gap-1 h-4">
            {[40, 75, 50, 90, 60, 100, 45, 80, 65, 30].map((height, idx) => (
              <div
                key={idx}
                className="w-1 bg-gradient-to-t from-pink-400 to-amber-300 rounded-full transition-all duration-300"
                style={{
                  height: isPlaying ? `${height}%` : '20%',
                  animation: isPlaying ? `bounce 0.8s ease-in-out infinite ${idx * 0.08}s` : 'none',
                }}
              />
            ))}
          </div>
        </div>

        {/* Upload & Mute Controls */}
        <div className="flex items-center gap-2">
          <label
            htmlFor="audio-upload"
            className="p-2 rounded-full hover:bg-white/20 text-amber-200 cursor-pointer transition-colors"
            title="Đổi bài hát conan.mp3 khác"
          >
            <Upload className="w-5 h-5" />
            <input
              id="audio-upload"
              type="file"
              accept="audio/*"
              className="hidden"
              onChange={handleFileUpload}
            />
          </label>

          <button
            onClick={() => {
              const audio = audioRef.current;
              if (audio) {
                audio.muted = !isMuted;
                setIsMuted(!isMuted);
              }
            }}
            className="p-2 rounded-full hover:bg-white/20 text-amber-200 transition-colors"
            title={isMuted ? 'Mở tiếng' : 'Tắt tiếng'}
          >
            {isMuted ? <VolumeX className="w-5 h-5 text-rose-400" /> : <Volume2 className="w-5 h-5" />}
          </button>
        </div>
      </div>

      <audio
        ref={audioRef}
        src={customAudioUrl}
        autoPlay
        loop
        muted={isMuted}
        onTimeUpdate={handleTimeUpdate}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
      />
    </div>
  );
}
