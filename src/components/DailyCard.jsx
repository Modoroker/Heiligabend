import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Sparkles, CheckCircle2, Copy, Check } from 'lucide-react';
import { fireDayAnimation } from '../utils/confettiUtils';

export default function DailyCard({
  day,
  isOpened,
  isFavorite,
  onMarkOpened,
  onToggleFavorite,
}) {
  const [isOpen, setIsOpen] = useState(isOpened);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setIsOpen(isOpened);
  }, [isOpened]);

  const handleCopy = () => {
    if (!day?.text) return;
    try {
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(day.text).catch(() => {});
      }
    } catch {}
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleOpenEnvelope = () => {
    if (!isOpen) {
      setIsOpen(true);
      onMarkOpened(day.id);
      fireDayAnimation(day.id);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleOpenEnvelope();
    }
  };

  return (
    <div className="w-full relative perspective-1000">
      <AnimatePresence mode="wait">
        {!isOpen ? (
          /* CLOSED ENVELOPE RITUAL */
          <motion.div
            key="envelope-closed"
            role="button"
            tabIndex={0}
            aria-label={`Tagesbotschaft ${day.id} öffnen`}
            onKeyDown={handleKeyDown}
            initial={{ opacity: 0, scale: 0.9, rotateX: -10 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0, scale: 1.05, rotateY: 90 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            onClick={handleOpenEnvelope}
            className="w-full glass-panel rounded-3xl p-8 cursor-pointer border border-rosegold-500/40 shadow-envelope flex flex-col items-center justify-center text-center relative overflow-hidden min-h-[380px] group select-none hover:border-rosegold-400 focus:outline-none focus:ring-2 focus:ring-rosegold-400 transition-all"
          >
            {/* Ambient shimmer */}
            <div className="absolute inset-0 bg-gradient-to-br from-rosegold-500/10 via-transparent to-champagne-500/10 opacity-70 group-hover:opacity-100 transition-opacity" />
            
            {/* Envelope Flap visual decoration */}
            <div className="absolute top-0 inset-x-0 h-28 bg-gradient-to-b from-midnight-700/60 to-transparent clip-path-flap pointer-events-none" />

            <div className="relative z-10 flex flex-col items-center">
              <span className="text-xs uppercase tracking-widest text-rosegold-300 font-semibold mb-6">
                Tagesbotschaft #{day.id}
              </span>

              {/* Romantic 3D Wax Seal */}
              <motion.div
                whileHover={{ scale: 1.12, rotate: 3 }}
                whileTap={{ scale: 0.92 }}
                className="w-28 h-28 relative flex items-center justify-center mb-5 drop-shadow-[0_10px_25px_rgba(255,100,130,0.45)] wax-seal-pulse cursor-pointer"
              >
                <img
                  src="/sprites/wax-seal.png"
                  alt="Königliches Liebes-Siegel"
                  className="w-full h-full object-contain pointer-events-none"
                />
                <span className="absolute bottom-2 px-2.5 py-0.5 rounded-full bg-midnight-950/80 border border-champagne-300/40 text-[9px] text-champagne-200 tracking-widest font-sans font-bold uppercase shadow-sm">
                  Öffnen
                </span>
              </motion.div>

              <p className="text-xs text-slate-300 max-w-xs flex items-center justify-center gap-1.5 font-medium">
                <Sparkles className="w-3.5 h-3.5 text-champagne-400 animate-spin" />
                Tippe auf das Siegel, um deinen Grund zu enthüllen
              </p>
            </div>
          </motion.div>
        ) : (
          /* REVEALED CARD STATE */
          <motion.div
            key="envelope-opened"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, type: 'spring', damping: 20 }}
            className="w-full glass-card rounded-3xl p-8 border border-rosegold-400/40 shadow-rose-glow relative overflow-hidden flex flex-col justify-between min-h-[380px]"
          >
            {/* Top header bar */}
            <div className="flex items-center justify-between border-b border-rosegold-500/20 pb-4 mb-4">
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-rosegold-500/20 text-rosegold-200 border border-rosegold-500/30">
                  Tag {day.id} von 365
                </span>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={handleCopy}
                  aria-label="Liebesbotschaft kopieren"
                  className="p-2 rounded-full text-slate-400 hover:text-rosegold-300 hover:bg-slate-800/50 transition-colors"
                  title={copied ? "Kopiert! ❤️" : "Liebesbotschaft kopieren"}
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
                <button
                  onClick={() => onToggleFavorite(day.id)}
                  aria-label={isFavorite ? "Aus Favoriten entfernen" : "Zu Favoriten hinzufügen"}
                  className={`p-2 rounded-full transition-colors ${
                    isFavorite
                      ? 'text-red-400 bg-red-500/10'
                      : 'text-slate-400 hover:text-rosegold-300 hover:bg-slate-800/50'
                  }`}
                  title={isFavorite ? "Aus Favoriten entfernen" : "Zu Favoriten hinzufügen"}
                >
                  <Heart className={`w-5 h-5 ${isFavorite ? 'fill-red-400' : ''}`} />
                </button>
              </div>
            </div>

            {/* Main Romantic Text Display */}
            <div className="my-auto py-6 px-2 text-center">
              <span className="text-4xl font-serif text-rosegold-400/40 select-none block mb-1">“</span>
              <p className="text-xl sm:text-2xl font-serif leading-relaxed text-slate-100 font-medium gold-gradient-text">
                {day.text}
              </p>
              <span className="text-4xl font-serif text-rosegold-400/40 select-none block mt-1">”</span>
            </div>

            {/* Bottom Footer status */}
            <div className="border-t border-rosegold-500/20 pt-4 flex items-center justify-end text-xs text-slate-400">
              <span className="flex items-center gap-1 text-[11px] text-slate-400">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> Gelesen
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
