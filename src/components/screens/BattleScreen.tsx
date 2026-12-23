import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FastForward } from 'lucide-react';
import { ATTACKS, GAME_COPY, type AttackDefinition } from '../../config/gameConfig';
import { CrampMonster, type MonsterMood } from '../illustrations/CrampMonster';
import { AttackEffects, type ActiveEffect } from '../AttackEffects';
import { soundEngine } from '../../utils/soundEngine';

interface BattleScreenProps {
  onVictory: () => void;
  reducedMotion: boolean;
}

export function BattleScreen({ onVictory, reducedMotion }: BattleScreenProps) {
  const maxHp: number = GAME_COPY.battle.maxHp;
  const [hp, setHp] = useState<number>(maxHp);
  const [hitKey, setHitKey] = useState(0);
  const [hitsLanded, setHitsLanded] = useState(0);
  const [dialogue, setDialogue] = useState<string>(GAME_COPY.battle.idleLines[0]);
  const [isLocked, setIsLocked] = useState(false);
  const [effects, setEffects] = useState<ActiveEffect[]>([]);
  const [lastAttack, setLastAttack] = useState<string | null>(null);
  const effectIdRef = useRef(1);
  const victoryTimerRef = useRef<number | null>(null);

  const isDefeated = hp <= 0;
  const hpPercent = Math.max(0, (hp / maxHp) * 100);
  const progressPercent = Math.min(100, Math.round(((maxHp - hp) / maxHp) * 100));

  const mood: MonsterMood = isDefeated
    ? 'defeated'
    : hp <= GAME_COPY.battle.terrifiedThreshold
    ? 'terrified'
    : hp <= GAME_COPY.battle.worriedThreshold
    ? 'worried'
    : 'smug';

  useEffect(() => {
    return () => {
      if (victoryTimerRef.current) window.clearTimeout(victoryTimerRef.current);
    };
  }, []);

  const pickRandom = (lines: readonly string[]) =>
    lines[Math.floor(Math.random() * lines.length)];

  const handleAttack = (attack: AttackDefinition) => {
    if (isDefeated || isLocked) return;

    const nextHp = Math.max(0, hp - attack.damage);
    const uid = effectIdRef.current++;

    setHp(nextHp);
    setHitKey((k) => k + 1);
    setHitsLanded((c) => c + 1);
    setLastAttack(`${attack.emoji} ${attack.label}`);

    soundEngine.playAttack(attack.id);

    setEffects((prev) => [...prev.slice(-4), { uid, attackId: attack.id, damage: attack.damage }]);
    window.setTimeout(() => {
      setEffects((prev) => prev.filter((item) => item.uid !== uid));
    }, 1050);

    if (nextHp <= 0) {
      setIsLocked(true);
      setDialogue(GAME_COPY.battle.defeatedLine);
      soundEngine.playMonsterDefeat();
      victoryTimerRef.current = window.setTimeout(
        () => {
          onVictory();
        },
        reducedMotion ? 500 : 1450
      );
      return;
    }

    // Mix attack-specific funny reactions with mood-based dialogue occasionally
    if (nextHp <= GAME_COPY.battle.terrifiedThreshold && Math.random() < 0.45) {
      setDialogue(pickRandom(GAME_COPY.battle.terrifiedLines));
    } else if (nextHp <= GAME_COPY.battle.worriedThreshold && Math.random() < 0.35) {
      setDialogue(pickRandom(GAME_COPY.battle.worriedLines));
    } else {
      setDialogue(pickRandom(attack.reactions));
    }
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.42, ease: 'easeOut' }}
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center px-4 py-14 sm:px-6"
    >
      <div className="kawaii-card relative z-10 w-full max-w-lg rounded-[2rem] px-4 py-5 sm:px-7 sm:py-7">
        {/* Progress indicator row */}
        <div className="mb-3 flex items-center justify-between gap-2 text-xs font-extrabold text-[#7E5A75]">
          <span className="rounded-full bg-[#FFD6E5]/70 px-3 py-1 text-[#56364E]">
            Mission Progress: {progressPercent}%
          </span>
          <span className="rounded-full bg-[#E8DDFD]/80 px-3 py-1 text-[#56364E]">
            Hits: {hitsLanded}
          </span>
        </div>

        {/* Monster Health Bar */}
        <div className="mb-2">
          <div className="mb-1 flex items-center justify-between text-xs sm:text-sm font-extrabold tracking-wide text-[#56364E]">
            <span className="flex items-center gap-1.5">
              <span>{GAME_COPY.battle.monsterLabel}</span>
              <span className="text-[11px] font-bold text-[#8A6681]">
                {mood === 'terrified'
                  ? '• Panicking!'
                  : mood === 'worried'
                  ? '• Getting nervous'
                  : mood === 'defeated'
                  ? '• Defeated!'
                  : '• Feeling smug'}
              </span>
            </span>
            <span>
              {hp} / {maxHp} HP
            </span>
          </div>
          <div className="h-5 w-full overflow-hidden rounded-full bg-[#56364E]/15 p-0.5 ring-2 ring-white">
            <motion.div
              className="h-full rounded-full transition-colors duration-300"
              style={{
                background:
                  hp <= 20
                    ? 'linear-gradient(90deg, #FF7AA2, #FF9EBB)'
                    : hp <= 50
                    ? 'linear-gradient(90deg, #F6A6C1, #FBC2A9)'
                    : 'linear-gradient(90deg, #E58BB5, #B587DC)',
              }}
              animate={{ width: `${hpPercent}%` }}
              transition={{ type: 'spring', stiffness: 160, damping: 18 }}
            />
          </div>
        </div>

        {/* Arena Stage */}
        <div className="polka-dots relative my-3 flex min-h-[250px] sm:min-h-[275px] flex-col items-center justify-center rounded-3xl bg-gradient-to-b from-[#DDF2FF]/55 via-[#FFF9F0]/80 to-[#FFD6E5]/55 px-3 py-4 ring-2 ring-white/90 overflow-hidden">
          {/* Funny Reaction Speech Bubble */}
          <AnimatePresence mode="wait">
            <motion.div
              key={dialogue}
              initial={{ opacity: 0, y: 6, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.94 }}
              transition={{ duration: 0.22 }}
              className="relative z-20 mb-1 max-w-[92%] rounded-2xl bg-white px-4 py-2 text-center text-xs sm:text-sm font-extrabold leading-snug text-[#56364E] shadow-sm ring-2 ring-[#FFD6E5]"
            >
              “{dialogue}”
              <span
                className="absolute -bottom-2 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rotate-45 border-r-2 border-b-2 border-[#FFD6E5] bg-white"
                aria-hidden="true"
              />
            </motion.div>
          </AnimatePresence>

          {/* Monster + Attack Effects overlay */}
          <div className="relative flex items-center justify-center mt-1">
            <AttackEffects effects={effects} />
            <CrampMonster mood={mood} hitKey={hitKey} size={185} />
          </div>

          {lastAttack && !isDefeated && (
            <span className="mt-1 rounded-full bg-white/80 px-2.5 py-0.5 text-[11px] font-bold text-[#7E5A75]">
              Last move: {lastAttack}
            </span>
          )}

          {isDefeated && (
            <button
              type="button"
              onClick={onVictory}
              className="absolute bottom-3 right-3 z-30 inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-[#56364E] shadow-sm ring-1 ring-[#F6A6C1] cursor-pointer"
            >
              <FastForward className="h-3.5 w-3.5" />
              Skip
            </button>
          )}
        </div>

        {/* Attack Buttons Grid */}
        <p className="mb-2 text-center text-xs font-bold uppercase tracking-wider text-[#8A6681]">
          {isDefeated ? 'Victory! Clearing the flower petals...' : 'Choose your attack!'}
        </p>

        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {ATTACKS.map((attack, idx) => (
            <motion.button
              key={attack.id}
              type="button"
              disabled={isDefeated || isLocked}
              whileTap={!isDefeated ? { scale: 0.96 } : undefined}
              onClick={() => handleAttack(attack)}
              className={`kawaii-btn group flex items-center justify-between rounded-2xl bg-gradient-to-r ${attack.buttonGradient} px-4 py-3 text-left text-[#56364E] ring-2 ring-white transition disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer ${
                idx === ATTACKS.length - 1 ? 'sm:col-span-2 sm:justify-center sm:gap-5' : ''
              }`}
              style={{ borderBottom: `3px solid ${attack.borderColor}` }}
            >
              <span className="flex items-center gap-2.5">
                <span className="text-2xl transition-transform duration-150 group-hover:scale-125 group-active:scale-95">
                  {attack.emoji}
                </span>
                <span className="font-[var(--font-display)] text-sm sm:text-base font-bold leading-tight">
                  {attack.label}
                </span>
              </span>
              <span
                className="rounded-full bg-white/85 px-2.5 py-0.5 text-xs font-extrabold shadow-xs"
                style={{ color: attack.accentColor }}
              >
                -{attack.damage}
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
