import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { GAME_COPY } from '../../config/gameConfig';
import { Flower, type FlowerVariant } from '../illustrations/Flowers';
import { soundEngine } from '../../utils/soundEngine';

interface GiftScreenProps {
  onPlayAgain: () => void;
}

interface GardenBloom {
  id: number;
  variant: FlowerVariant;
  left: string;
  bottom: string;
  size: number;
  stemHeight: number;
  color: string;
  delay: number;
  zIndex: number;
}

const GARDEN_BLOOMS: GardenBloom[] = [
  { id: 1, variant: 'tulip', left: '2%', bottom: '-4px', size: 64, stemHeight: 62, color: '#F6A6C1', delay: 0.1, zIndex: 2 },
  { id: 2, variant: 'lavender', left: '10%', bottom: '-8px', size: 58, stemHeight: 82, color: '#C7AEF5', delay: 0.25, zIndex: 1 },
  { id: 3, variant: 'daisy', left: '19%', bottom: '-6px', size: 60, stemHeight: 46, color: '#FFFDF9', delay: 0.4, zIndex: 3 },
  { id: 4, variant: 'blossom', left: '28%', bottom: '-10px', size: 66, stemHeight: 68, color: '#FFD6E5', delay: 0.52, zIndex: 2 },
  { id: 5, variant: 'rose', left: '38%', bottom: '-4px', size: 56, stemHeight: 40, color: '#F8A8C6', delay: 0.65, zIndex: 3 },
  { id: 6, variant: 'tulip', left: '47%', bottom: '-8px', size: 68, stemHeight: 74, color: '#FF9EC2', delay: 0.78, zIndex: 1 },
  { id: 7, variant: 'daisy', left: '57%', bottom: '-6px', size: 62, stemHeight: 52, color: '#FFFDF9', delay: 0.9, zIndex: 3 },
  { id: 8, variant: 'lavender', left: '66%', bottom: '-10px', size: 60, stemHeight: 86, color: '#BFA3F2', delay: 1.02, zIndex: 1 },
  { id: 9, variant: 'blossom', left: '75%', bottom: '-6px', size: 64, stemHeight: 56, color: '#FFD6E5', delay: 1.15, zIndex: 2 },
  { id: 10, variant: 'tulip', left: '84%', bottom: '-8px', size: 62, stemHeight: 66, color: '#F6A6C1', delay: 1.28, zIndex: 2 },
  { id: 11, variant: 'rose', left: '91%', bottom: '-6px', size: 54, stemHeight: 44, color: '#F9B8D0', delay: 1.4, zIndex: 3 },
];

const FLOATING_PETALS = [
  { id: 1, left: '12%', top: '18%', variant: 'blossom' as FlowerVariant, color: '#FFD6E5', size: 42, delay: 0.6 },
  { id: 2, left: '82%', top: '16%', variant: 'rose' as FlowerVariant, color: '#F6A6C1', size: 38, delay: 0.9 },
  { id: 3, left: '8%', top: '52%', variant: 'daisy' as FlowerVariant, color: '#FFFDF9', size: 36, delay: 1.2 },
  { id: 4, left: '86%', top: '48%', variant: 'blossom' as FlowerVariant, color: '#E8DDFD', size: 40, delay: 1.45 },
];

export function GiftScreen({ onPlayAgain }: GiftScreenProps) {
  const [opened, setOpened] = useState(false);

  const handleOpenGift = () => {
    soundEngine.playGiftOpen();
    setOpened(true);
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-5 py-16 text-center"
    >
      <AnimatePresence mode="wait">
        {!opened ? (
          <motion.div
            key="closed-gift"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.25, opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="flex flex-col items-center"
          >
            <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl font-bold text-[#56364E]">
              {GAME_COPY.gift.prompt}
            </h2>
            <p className="mt-2 rounded-full bg-[#FFF9F0]/90 px-4 py-1 text-xs sm:text-sm font-bold text-[#7E5A75] shadow-sm ring-2 ring-white">
              {GAME_COPY.gift.tapHint}
            </p>

            {/* Cute Animated Gift Box */}
            <motion.button
              type="button"
              onClick={handleOpenGift}
              whileHover={{ scale: 1.07 }}
              whileTap={{ scale: 0.94 }}
              animate={{ rotate: [-3, 3, -3], y: [0, -6, 0] }}
              transition={{
                rotate: { duration: 1.8, repeat: Infinity, ease: 'easeInOut' },
                y: { duration: 2.2, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="mt-8 w-44 sm:w-52 cursor-pointer focus:outline-none"
              aria-label="Open the final gift box"
            >
              <svg
                viewBox="0 0 200 200"
                className="w-full h-auto drop-shadow-[0_18px_28px_rgba(86,54,78,0.22)]"
              >
                {/* Ground shadow */}
                <ellipse cx="100" cy="182" rx="68" ry="12" fill="#56364E" opacity="0.14" />
                {/* Box base */}
                <rect
                  x="30"
                  y="86"
                  width="140"
                  height="94"
                  rx="18"
                  fill="#FFD6E5"
                  stroke="#56364E"
                  strokeWidth="4.5"
                />
                {/* Vertical ribbon */}
                <rect x="86" y="86" width="28" height="94" fill="#F6A6C1" stroke="#56364E" strokeWidth="3.5" />
                {/* Box lid */}
                <rect
                  x="22"
                  y="58"
                  width="156"
                  height="36"
                  rx="12"
                  fill="#E8DDFD"
                  stroke="#56364E"
                  strokeWidth="4.5"
                />
                {/* Lid ribbon */}
                <rect x="86" y="58" width="28" height="36" fill="#F6A6C1" stroke="#56364E" strokeWidth="3.5" />
                {/* Big fluffy bow */}
                <path
                  d="M100 58 C78 24, 38 24, 50 52 C56 64, 86 62, 100 58 Z"
                  fill="#F6A6C1"
                  stroke="#56364E"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />
                <path
                  d="M100 58 C122 24, 162 24, 150 52 C144 64, 114 62, 100 58 Z"
                  fill="#F6A6C1"
                  stroke="#56364E"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />
                <circle cx="100" cy="58" r="12" fill="#FFF9F0" stroke="#56364E" strokeWidth="4" />
                {/* Sparkles around gift */}
                <text x="16" y="52" fontSize="22">✨</text>
                <text x="164" y="44" fontSize="20">💗</text>
              </svg>
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="opened-garden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 flex w-full flex-col items-center"
          >
            {/* Floating background blooms */}
            {FLOATING_PETALS.map((fp) => (
              <motion.div
                key={fp.id}
                className="pointer-events-none fixed z-0 hidden sm:block"
                style={{ left: fp.left, top: fp.top }}
                initial={{ scale: 0, opacity: 0, rotate: -20 }}
                animate={{ scale: 1, opacity: 0.85, rotate: 0 }}
                transition={{ delay: fp.delay, type: 'spring', stiffness: 120, damping: 12 }}
              >
                <Flower variant={fp.variant} size={fp.size} stemHeight={0} color={fp.color} delay={fp.delay} />
              </motion.div>
            ))}

            {/* Final message card */}
            <motion.div
              initial={{ scale: 0.82, y: 24, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              transition={{ delay: 0.2, type: 'spring', stiffness: 160, damping: 16 }}
              className="kawaii-card relative z-20 mb-20 w-full max-w-md rounded-[2rem] px-6 py-8 sm:px-9 sm:py-10"
            >
              <div className="mb-3 flex items-end justify-center gap-2">
                <Flower variant="tulip" size={46} stemHeight={24} color="#F6A6C1" delay={0.35} />
                <Flower variant="daisy" size={54} stemHeight={30} delay={0.45} />
                <Flower variant="blossom" size={60} stemHeight={36} color="#FFD6E5" delay={0.55} />
                <Flower variant="lavender" size={48} stemHeight={28} color="#C7AEF5" delay={0.65} />
                <Flower variant="rose" size={46} stemHeight={24} color="#F8B4CD" delay={0.75} />
              </div>

              <p className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold leading-snug text-[#56364E]">
                {GAME_COPY.gift.message}
              </p>

              <p className="mt-4 text-sm sm:text-base font-semibold text-[#7E5A75]">
                {GAME_COPY.gift.subMessage}
              </p>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playSparkle();
                  onPlayAgain();
                }}
                className="kawaii-btn mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FFD6E5] via-[#E8DDFD] to-[#DDF2FF] px-7 py-4 text-base sm:text-lg font-bold tracking-wide text-[#56364E] ring-4 ring-white cursor-pointer"
              >
                <RotateCcw className="h-5 w-5" />
                <span>{GAME_COPY.gift.cta}</span>
              </button>
            </motion.div>

            {/* Full-width gradually blooming flower meadow at bottom */}
            <div
              className="pointer-events-none fixed bottom-0 left-0 right-0 h-44 overflow-hidden z-10"
              aria-hidden="true"
            >
              {/* Soft pastel rolling hill behind flowers */}
              <div className="absolute -bottom-16 -left-10 -right-10 h-32 rounded-[50%] bg-gradient-to-t from-[#C7E8D1] to-[#E2F5E8] opacity-85" />
              {GARDEN_BLOOMS.map((b) => (
                <div
                  key={b.id}
                  className="absolute"
                  style={{ left: b.left, bottom: b.bottom, zIndex: b.zIndex }}
                >
                  <Flower
                    variant={b.variant}
                    size={b.size}
                    stemHeight={b.stemHeight}
                    color={b.color}
                    delay={b.delay}
                  />
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
