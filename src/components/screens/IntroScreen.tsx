import { motion } from 'framer-motion';
import { Swords, AlertCircle } from 'lucide-react';
import { GAME_COPY } from '../../config/gameConfig';
import { CrampMonster } from '../illustrations/CrampMonster';
import { soundEngine } from '../../utils/soundEngine';

interface IntroScreenProps {
  onBeginBattle: () => void;
}

export function IntroScreen({ onBeginBattle }: IntroScreenProps) {
  const { eyebrow, monsterName, dialogue, description, cta } = GAME_COPY.intro;

  return (
    <motion.section
      initial={{ opacity: 0, scale: 0.96, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: -16 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center px-5 py-16 text-center"
    >
      <div className="kawaii-card polka-dots relative z-10 w-full max-w-md rounded-[2rem] px-6 py-7 sm:px-8 sm:py-9">
        {/* Alert eyebrow */}
        <motion.div
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.1 }}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE4EC] px-3.5 py-1 text-[11px] sm:text-xs font-extrabold tracking-widest text-[#B84C78] ring-2 ring-white"
        >
          <AlertCircle className="h-3.5 w-3.5" />
          <span>{eyebrow}</span>
        </motion.div>

        <h2 className="mt-3 font-[var(--font-display)] text-2xl sm:text-3xl font-bold text-[#56364E]">
          {monsterName}
        </h2>

        {/* Boss HP Preview Bar */}
        <div className="mx-auto mt-3 w-full max-w-xs">
          <div className="mb-1 flex items-center justify-between text-xs font-extrabold tracking-wide text-[#7E5A75]">
            <span>CRAMP MONSTER</span>
            <span>{GAME_COPY.battle.maxHp} HP</span>
          </div>
          <div className="h-4 w-full overflow-hidden rounded-full bg-[#56364E]/15 p-0.5 ring-2 ring-white">
            <motion.div
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 0.85, delay: 0.25, ease: 'easeOut' }}
              className="h-full rounded-full bg-gradient-to-r from-[#F6A6C1] via-[#E57CA8] to-[#B07CD4]"
            />
          </div>
        </div>

        {/* Speech Bubble */}
        <motion.div
          initial={{ scale: 0.7, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4, type: 'spring', stiffness: 220, damping: 14 }}
          className="relative mx-auto mt-5 max-w-[290px] rounded-2xl bg-white px-4 py-3 text-sm sm:text-base font-extrabold leading-snug text-[#56364E] shadow-md ring-2 ring-[#FFD6E5]"
        >
          “{dialogue}”
          <span
            className="absolute -bottom-2.5 left-1/2 h-4 w-4 -translate-x-1/2 rotate-45 bg-white border-r-2 border-b-2 border-[#FFD6E5]"
            aria-hidden="true"
          />
        </motion.div>

        {/* Monster entrance */}
        <motion.div
          initial={{ scale: 0.4, y: -40, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          transition={{ delay: 0.2, type: 'spring', stiffness: 180, damping: 13 }}
          className="mt-2 flex justify-center"
        >
          <CrampMonster mood="smug" hitKey={0} size={190} />
        </motion.div>

        <p className="mt-2 text-sm sm:text-base font-semibold leading-relaxed text-[#6D4863]">
          {description}
        </p>

        <button
          type="button"
          onClick={() => {
            soundEngine.playPop();
            onBeginBattle();
          }}
          className="kawaii-btn mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#E8DDFD] via-[#FFD6E5] to-[#DDF2FF] px-6 py-4 text-base sm:text-lg font-bold tracking-wide text-[#56364E] ring-4 ring-white cursor-pointer"
        >
          <Swords className="h-5 w-5" />
          <span>{cta}</span>
        </button>
      </div>
    </motion.section>
  );
}
