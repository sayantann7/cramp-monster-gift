import { motion, AnimatePresence } from 'framer-motion';
import type { AttackId } from '../config/gameConfig';

export interface ActiveEffect {
  uid: number;
  attackId: AttackId;
  damage: number;
}

interface AttackEffectsProps {
  effects: ActiveEffect[];
}

const FLOWER_BURST = ['🌸', '🌷', '🌺', '🌼', '💮', '🌹', '💐', '✿'];
const HEART_BURST = ['💗', '💖', '💕', '💘', '💞', '💓', '❤️', '🩷'];
const SPARKLE_BURST = ['✨', '⭐', '🌟', '💫', '🌈', '🦋', '✨', '⭐'];

export function AttackEffects({ effects }: AttackEffectsProps) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-visible z-30 flex items-center justify-center" aria-hidden="true">
      <AnimatePresence>
        {effects.map((fx) => (
          <div key={fx.uid} className="absolute inset-0 flex items-center justify-center">
            {/* Floating damage number */}
            <motion.div
              className="absolute z-40 font-[var(--font-display)] text-3xl sm:text-4xl font-bold drop-shadow-[0_4px_0_rgba(255,255,255,0.95)]"
              style={{
                color:
                  fx.attackId === 'chocolate-missile'
                    ? '#7B4B36'
                    : fx.attackId === 'happiness-spell'
                    ? '#7A5CC7'
                    : fx.attackId === 'mega-hug'
                    ? '#C47D3B'
                    : '#D94B84',
              }}
              initial={{ opacity: 0, scale: 0.4, y: 10, rotate: -10 }}
              animate={{ opacity: [0, 1, 1, 0], scale: [0.5, 1.35, 1.15, 0.9], y: -95, rotate: [0, 8, -4] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.95, ease: 'easeOut' }}
            >
              -{fx.damage} HP
            </motion.div>

            {/* Flower Bomb: radial petal shower */}
            {fx.attackId === 'flower-bomb' && (
              <>
                <motion.div
                  className="absolute h-36 w-36 rounded-full border-4 border-[#F6A6C1] bg-[#FFD6E5]/40"
                  initial={{ scale: 0.2, opacity: 0.9 }}
                  animate={{ scale: 1.9, opacity: 0 }}
                  transition={{ duration: 0.65, ease: 'easeOut' }}
                />
                {FLOWER_BURST.map((emoji, i) => {
                  const angle = (i / FLOWER_BURST.length) * Math.PI * 2;
                  return (
                    <motion.span
                      key={i}
                      className="absolute text-2xl sm:text-3xl"
                      initial={{ x: 0, y: 0, scale: 0.3, opacity: 1, rotate: 0 }}
                      animate={{
                        x: Math.cos(angle) * 115,
                        y: Math.sin(angle) * 95 - 15,
                        scale: 1.2,
                        opacity: 0,
                        rotate: i % 2 === 0 ? 180 : -180,
                      }}
                      transition={{ duration: 0.85, ease: 'easeOut' }}
                    >
                      {emoji}
                    </motion.span>
                  );
                })}
              </>
            )}

            {/* Chocolate Missile: swooping giant chocolate bar + crumbs */}
            {fx.attackId === 'chocolate-missile' && (
              <>
                <motion.span
                  className="absolute text-5xl sm:text-6xl"
                  initial={{ x: -190, y: 120, rotate: -45, scale: 0.8, opacity: 1 }}
                  animate={{ x: [ -190, 0, 12], y: [120, -6, 0], rotate: [-45, 18, 0], scale: [0.8, 1.3, 0.2], opacity: [1, 1, 0] }}
                  transition={{ duration: 0.58, ease: 'easeInOut' }}
                >
                  🍫
                </motion.span>
                {['🍪', '🤎', '✨', '🍫', '🤎', '⭐'].map((crumb, i) => {
                  const angle = (i / 6) * Math.PI * 2 + 0.3;
                  return (
                    <motion.span
                      key={i}
                      className="absolute text-xl sm:text-2xl"
                      initial={{ x: 0, y: 0, scale: 0, opacity: 0 }}
                      animate={{
                        x: Math.cos(angle) * 85,
                        y: Math.sin(angle) * 75,
                        scale: [0, 1.15, 0.6],
                        opacity: [0, 1, 0],
                        rotate: 120,
                      }}
                      transition={{ duration: 0.65, delay: 0.22, ease: 'easeOut' }}
                    >
                      {crumb}
                    </motion.span>
                  );
                })}
              </>
            )}

            {/* Love Explosion: pulsing shockwave + flying hearts */}
            {fx.attackId === 'love-explosion' && (
              <>
                <motion.span
                  className="absolute text-6xl"
                  initial={{ scale: 0.2, opacity: 0.95 }}
                  animate={{ scale: 2.3, opacity: 0 }}
                  transition={{ duration: 0.72, ease: 'easeOut' }}
                >
                  💗
                </motion.span>
                <motion.div
                  className="absolute h-32 w-32 rounded-full bg-gradient-to-tr from-[#FFD6E5] to-[#F6A6C1] opacity-50"
                  initial={{ scale: 0.1, opacity: 0.75 }}
                  animate={{ scale: 2.2, opacity: 0 }}
                  transition={{ duration: 0.7, ease: 'easeOut' }}
                />
                {HEART_BURST.map((heart, i) => {
                  const angle = (i / HEART_BURST.length) * Math.PI * 2;
                  return (
                    <motion.span
                      key={i}
                      className="absolute text-2xl sm:text-3xl"
                      initial={{ x: 0, y: 0, scale: 0.4, opacity: 1 }}
                      animate={{
                        x: Math.cos(angle) * 110,
                        y: Math.sin(angle) * 100 - 20,
                        scale: 1.3,
                        opacity: 0,
                      }}
                      transition={{ duration: 0.85, ease: 'easeOut' }}
                    >
                      {heart}
                    </motion.span>
                  );
                })}
              </>
            )}

            {/* Mega Hug: warm golden glow + two cozy bears squeezing in */}
            {fx.attackId === 'mega-hug' && (
              <>
                <motion.div
                  className="absolute h-44 w-44 rounded-full border-[6px] border-[#FFD39A] bg-[#FFF1DB]/40"
                  initial={{ scale: 1.4, opacity: 0.85 }}
                  animate={{ scale: [1.4, 0.72, 1.3], opacity: [0.85, 0.95, 0] }}
                  transition={{ duration: 0.8, ease: 'easeInOut' }}
                />
                <motion.span
                  className="absolute text-5xl"
                  initial={{ x: -120, opacity: 0, scale: 0.8 }}
                  animate={{ x: [-120, -24, -140], opacity: [0, 1, 0], scale: [0.9, 1.25, 0.8] }}
                  transition={{ duration: 0.78, ease: 'easeInOut' }}
                >
                  🧸
                </motion.span>
                <motion.span
                  className="absolute text-5xl"
                  initial={{ x: 120, opacity: 0, scale: 0.8 }}
                  animate={{ x: [120, 24, 140], opacity: [0, 1, 0], scale: [0.9, 1.25, 0.8] }}
                  transition={{ duration: 0.78, ease: 'easeInOut' }}
                >
                  🫂
                </motion.span>
              </>
            )}

            {/* Happiness Spell: rainbow halo + sparkling star ring */}
            {fx.attackId === 'happiness-spell' && (
              <>
                <motion.div
                  className="absolute h-48 w-48 rounded-full border-4 border-dashed border-[#C2AEEF]"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(255,249,240,0.85) 0%, rgba(232,221,253,0.5) 45%, rgba(221,242,255,0) 72%)',
                  }}
                  initial={{ scale: 0.2, rotate: 0, opacity: 1 }}
                  animate={{ scale: 1.9, rotate: 180, opacity: 0 }}
                  transition={{ duration: 0.9, ease: 'easeOut' }}
                />
                {SPARKLE_BURST.map((star, i) => {
                  const angle = (i / SPARKLE_BURST.length) * Math.PI * 2;
                  return (
                    <motion.span
                      key={i}
                      className="absolute text-2xl sm:text-3xl"
                      initial={{ x: 0, y: 0, scale: 0.2, opacity: 1, rotate: 0 }}
                      animate={{
                        x: Math.cos(angle) * 125,
                        y: Math.sin(angle) * 105,
                        scale: [0.4, 1.45, 0.7],
                        opacity: 0,
                        rotate: 220,
                      }}
                      transition={{ duration: 0.9, ease: 'easeOut' }}
                    >
                      {star}
                    </motion.span>
                  );
                })}
              </>
            )}
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
}
