import { motion } from 'framer-motion';
import { Gift } from 'lucide-react';
import { GAME_COPY } from '../../config/gameConfig';
import { CrampMonster } from '../illustrations/CrampMonster';
import { Flower } from '../illustrations/Flowers';
import { soundEngine } from '../../utils/soundEngine';

interface VictoryScreenProps {
  onClaimReward: () => void;
  reducedMotion: boolean;
}

const CONFETTI_ITEMS = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  emoji: ['🌸', '💗', '🎉', '✨', '🌷', '⭐', '💖', '🌼'][i % 8],
  left: `${(i * 4.3 + 2) % 96}%`,
  delay: (i % 6) * 0.14,
  duration: 2.8 + (i % 4) * 0.5,
  drift: (i % 2 === 0 ? 1 : -1) * (18 + (i % 3) * 14),
}));

export function VictoryScreen({ onClaimReward, reducedMotion }: VictoryScreenProps) {
  const { heading, subheading, body, cta } = GAME_COPY.victory;

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.5 }}
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden px-5 py-16 text-center"
    >
      {/* Blooming pastel garden glow behind */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(circle at 50% 45%, rgba(255,249,240,0.92) 0%, rgba(255,214,229,0.75) 45%, rgba(232,221,253,0.78) 78%, rgba(221,242,255,0.85) 100%)',
        }}
      />

      {/* Confetti, flowers & hearts shower */}
      {!reducedMotion && (
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
          {CONFETTI_ITEMS.map((c) => (
            <motion.span
              key={c.id}
              className="absolute -top-10 text-xl sm:text-2xl"
              style={{ left: c.left }}
              initial={{ y: -20, x: 0, rotate: 0, opacity: 0 }}
              animate={{
                y: '112vh',
                x: [0, c.drift, -c.drift * 0.5, 0],
                rotate: [0, 180, 360],
                opacity: [0, 1, 1, 0.7],
              }}
              transition={{
                duration: c.duration,
                delay: c.delay,
                repeat: Infinity,
                ease: 'easeIn',
              }}
            >
              {c.emoji}
            </motion.span>
          ))}
        </div>
      )}

      {/* Monster flying away into space once in a funny spin */}
      {!reducedMotion && (
        <motion.div
          className="pointer-events-none fixed top-1/3 left-1/2 z-20 -translate-x-1/2"
          initial={{ x: 0, y: 0, scale: 0.75, rotate: 0, opacity: 1 }}
          animate={{ x: 260, y: -320, scale: 0.1, rotate: 900, opacity: 0 }}
          transition={{ duration: 1.4, ease: 'easeIn' }}
          aria-hidden="true"
        >
          <CrampMonster mood="defeated" hitKey={99} size={130} />
        </motion.div>
      )}

      {/* Victory card */}
      <motion.div
        initial={{ scale: 0.85, y: 24, opacity: 0 }}
        animate={{ scale: 1, y: 0, opacity: 1 }}
        transition={{ delay: 0.18, type: 'spring', stiffness: 180, damping: 16 }}
        className="kawaii-card relative z-10 w-full max-w-md rounded-[2rem] px-6 py-8 sm:px-9 sm:py-10"
      >
        <div className="mb-3 flex items-end justify-center gap-1.5">
          <Flower variant="rose" size={44} stemHeight={20} color="#F8B4CD" delay={0.22} />
          <Flower variant="tulip" size={50} stemHeight={30} color="#F6A6C1" delay={0.3} />
          <Flower variant="daisy" size={56} stemHeight={38} delay={0.38} />
          <Flower variant="lavender" size={48} stemHeight={28} color="#C7AEF5" delay={0.44} />
          <Flower variant="blossom" size={44} stemHeight={22} color="#FFD6E5" delay={0.5} />
        </div>

        <motion.h1
          initial={{ scale: 0.8 }}
          animate={{ scale: [0.8, 1.06, 1] }}
          transition={{ delay: 0.25, duration: 0.55 }}
          className="font-[var(--font-display)] text-4xl sm:text-5xl font-bold text-[#56364E]"
        >
          {heading}
        </motion.h1>

        <p className="mt-2 inline-block rounded-full bg-[#FFE4EC] px-4 py-1 text-xs sm:text-sm font-extrabold tracking-wide text-[#B84C78] ring-2 ring-white">
          {subheading}
        </p>

        <p className="mt-5 text-base sm:text-lg font-bold leading-relaxed text-[#6D4863]">
          {body}
        </p>

        <motion.button
          type="button"
          onClick={() => {
            soundEngine.playSparkle();
            onClaimReward();
          }}
          whileTap={{ scale: 0.96 }}
          animate={{ scale: [1, 1.03, 1] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          className="kawaii-btn mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F6A6C1] via-[#FFD6E5] to-[#E8DDFD] px-6 py-4 text-base sm:text-lg font-bold tracking-wide text-[#56364E] ring-4 ring-white cursor-pointer"
        >
          <Gift className="h-5 w-5" />
          <span>{cta}</span>
        </motion.button>
      </motion.div>

      {/* Lush blooming flowers framing the bottom */}
      <div
        className="pointer-events-none fixed bottom-0 left-0 right-0 flex items-end justify-around px-1 z-0"
        aria-hidden="true"
      >
        <Flower variant="tulip" size={58} stemHeight={44} color="#F6A6C1" delay={0.1} />
        <Flower variant="blossom" size={54} stemHeight={30} color="#FFD6E5" delay={0.22} />
        <Flower variant="daisy" size={62} stemHeight={50} delay={0.16} />
        <Flower variant="lavender" size={56} stemHeight={48} color="#C7AEF5" delay={0.28} />
        <Flower variant="rose" size={52} stemHeight={34} color="#F8B4CD" delay={0.2} className="hidden sm:inline-flex" />
        <Flower variant="tulip" size={58} stemHeight={42} color="#FFBCD4" delay={0.34} />
        <Flower variant="daisy" size={54} stemHeight={32} delay={0.4} className="hidden sm:inline-flex" />
      </div>
    </motion.section>
  );
}
