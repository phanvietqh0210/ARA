import React, { useState } from 'react';
import { Heart, Sparkles, X, Send, Copy, Check } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ConfessionModal({ isOpen, onClose }) {
  const [recipientName, setRecipientName] = useState('Hậu (Công chúa của Vịt)');
  const [senderName, setSenderName] = useState('Vịt');
  const [customMsg, setCustomMsg] = useState(
    'Mỗi ngày Vịt sẽ tặng cho Hậu 1 đóa hoa:\n1 đóa hồng đỏ,\n1 đóa cúc vạn thọ,\n1 đóa diên vĩ,\n1 đóa thược dược,\nvà bài hát tình yêu này...\nHậu sẽ là của Vịt mãi mãi! 💞'
  );
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleConfettiFire = () => {
    confetti({
      particleCount: 120,
      spread: 100,
      origin: { y: 0.5 },
      colors: ['#ff4d6d', '#ffb703', '#4361ee', '#a855f7', '#ff85a2'],
    });
  };

  const handleCopy = () => {
    const textToCopy = `Gửi ${recipientName},\n\n${customMsg}\n\nThân tặng từ ${senderName} ❤️`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    handleConfettiFire();
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-lg animate-fade-in">
      <div className="relative w-full max-w-lg glass-card p-6 sm:p-8 border-2 border-pink-400/50 rounded-3xl shadow-2xl space-y-6">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full hover:bg-white/10 text-pink-200 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-pink-500/20 text-pink-300 text-xs font-semibold">
            <Heart className="w-3.5 h-3.5 fill-current text-rose-500 animate-bounce" />
            <span>Thư Tỏ Tình Romantic Anime</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-pink-300 via-rose-200 to-amber-200">
            Gửi Ngàn Lời Yêu Thương
          </h3>
        </div>

        {/* Custom Input Fields */}
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-pink-200 uppercase tracking-wider mb-1">
              Gửi tới (Tên người ấy):
            </label>
            <input
              type="text"
              value={recipientName}
              onChange={(e) => setRecipientName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white placeholder-pink-300/50 focus:outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-400/40 text-sm font-semibold"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-pink-200 uppercase tracking-wider mb-1">
              Lời nhắn tỏ tình:
            </label>
            <textarea
              rows={5}
              value={customMsg}
              onChange={(e) => setCustomMsg(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-pink-100 placeholder-pink-300/50 focus:outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-400/40 text-sm font-handwriting text-lg leading-relaxed"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-pink-200 uppercase tracking-wider mb-1">
              Người gửi:
            </label>
            <input
              type="text"
              value={senderName}
              onChange={(e) => setSenderName(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-white/10 border border-white/20 text-white focus:outline-none focus:border-rose-400 focus:ring-2 focus:ring-rose-400/40 text-sm font-semibold"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 pt-2">
          <button
            onClick={handleCopy}
            className="flex-1 py-3 rounded-full glass-button text-white font-bold text-sm flex items-center justify-center gap-2 hover:scale-105 transition-transform"
          >
            {copied ? (
              <>
                <Check className="w-4 h-4 text-amber-300" />
                Đã Sao Chép Lời Tỏ Tình!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Sao Chép Lời Nhắn
              </>
            )}
          </button>

          <button
            onClick={() => {
              handleConfettiFire();
            }}
            className="p-3 rounded-full glass-panel hover:bg-white/20 text-amber-300 transition-colors"
            title="Bắn pháo hoa tình yêu"
          >
            <Sparkles className="w-5 h-5 animate-spin" style={{ animationDuration: '6s' }} />
          </button>
        </div>
      </div>
    </div>
  );
}
