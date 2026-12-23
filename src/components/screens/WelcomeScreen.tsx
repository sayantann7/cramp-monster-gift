import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { GAME_COPY } from '../../config/gameConfig';
import { Flower } from '../illustrations/Flowers';
import { soundEngine } from '../../utils/soundEngine';

interface WelcomeScreenProps {
  onStart: () => void;
}

export function WelcomeScreen({ onStart }: WelcomeScreenProps) {
  const { badge, heading, subheading, body, cta } = GAME_COPY.welcome;

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -18, scale: 0.97 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center px-5 py-16 text-center"
    >
      {/* Top tiny mission badge */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.12 }}
        className="mb-5 inline-flex items-center gap-2 rounded-full bg-[#FFF9F0]/90 px-4 py-1.5 text-xs sm:text-sm font-bold tracking-wide text-[#7E5A75] shadow-sm ring-2 ring-white"
      >
        <Sparkles className="h-3.5 w-3.5 text-[#F6A6C1]" />
        <span>{badge}</span>
      </motion.div>

      {/* Main welcome card */}
      <div className="kawaii-card relative z-10 w-full max-w-md rounded-[2rem] px-6 py-9 sm:px-9 sm:py-11">
        {/* Little floating crown flowers above card */}
        <div className="mb-4 flex items-end justify-center gap-1.5">
          <Flower variant="tulip" size={44} stemHeight={22} color="#F6A6C1" delay={0.18} />
          <Flower variant="daisy" size={50} stemHeight={30} delay={0.28} />
          <Flower variant="blossom" size={56} stemHeight={36} color="#FFD6E5" delay={0.38} />
          <Flower variant="lavender" size={46} stemHeight={28} color="#C7AEF5" delay={0.46} />
          <Flower variant="tulip" size={42} stemHeight={20} color="#F9B8D0" delay={0.54} />
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="font-[var(--font-display)] text-4xl sm:text-5xl font-bold tracking-tight text-[#56364E]"
        >
          {heading}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.32 }}
          className="mt-4 text-lg sm:text-xl font-bold leading-snug text-[#6D4863]"
        >
          {subheading}
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.44 }}
          className="mt-3 text-base font-semibold text-[#8A6681]"
        >
          {body}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.56, type: 'spring', stiffness: 220, damping: 16 }}
          className="mt-8"
        >
          <motion.button
            type="button"
            onClick={() => {
              soundEngine.playSparkle();
              onStart();
            }}
            animate={{ scale: [1, 1.03, 1] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            className="kawaii-btn w-full rounded-full bg-gradient-to-r from-[#F6A6C1] via-[#FCAED0] to-[#F6A6C1] px-7 py-4 text-lg sm:text-xl font-bold tracking-wide text-[#56364E] ring-4 ring-white/90 cursor-pointer"
          >
            {cta}
          </motion.button>
        </motion.div>
      </div>

      {/* Decorative bottom garden row */}
      <div
        className="pointer-events-none fixed bottom-0 left-0 right-0 flex items-end justify-around px-2 opacity-90 z-0"
        aria-hidden="true"
      >
        <Flower variant="blossom" size={46} stemHeight={30} color="#FFD6E5" delay={0.3} />
        <Flower variant="lavender" size={50} stemHeight={44} color="#C9B3F4" delay={0.45} className="hidden sm:inline-flex" />
        <Flower variant="tulip" size={48} stemHeight={34} color="#F6A6C1" delay={0.35} />
        <Flower variant="daisy" size={46} stemHeight={26} delay={0.5} />
        <Flower variant="rose" size={44} stemHeight={32} color="#F8B4CD" delay={0.4} className="hidden sm:inline-flex" />
        <Flower variant="tulip" size={50} stemHeight={38} color="#FFB8D4" delay={0.55} />
      </div>
    </motion.section>
  );
}
