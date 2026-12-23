import { motion } from 'framer-motion';

export type MonsterMood = 'smug' | 'worried' | 'terrified' | 'defeated';

interface CrampMonsterProps {
  mood: MonsterMood;
  hitKey: number;
  className?: string;
  size?: number;
}

/**
 * Cute, dramatic, slightly ridiculous SVG villain: The Cramp Monster.
 * Looks like a grumpy squishy plum-lavender jelly bean wearing a tiny crooked crown!
 */
export function CrampMonster({ mood, hitKey, className = '', size = 210 }: CrampMonsterProps) {
  const isWorried = mood === 'worried';
  const isTerrified = mood === 'terrified';
  const isDefeated = mood === 'defeated';

  return (
    <motion.div
      key={hitKey}
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      style={{ width: size, height: size }}
      initial={hitKey > 0 ? { scale: 1, x: 0, rotate: 0 } : false}
      animate={
        isDefeated
          ? {
              scale: [1, 1.15, 0.25],
              rotate: [0, -18, 720],
              y: [0, -24, -180],
              opacity: [1, 1, 0],
            }
          : hitKey > 0
          ? {
              scale: [1, 0.86, 1.08, 0.97, 1],
              x: [0, -14, 14, -8, 6, 0],
              rotate: [0, -10, 10, -5, 0],
            }
          : isTerrified
          ? {
              x: [-2, 2, -2, 2, 0],
              y: [0, -3, 0],
            }
          : {
              y: [0, -8, 0],
              rotate: [0, -1.5, 1.5, 0],
            }
      }
      transition={
        isDefeated
          ? { duration: 1.2, ease: 'easeInOut' }
          : hitKey > 0
          ? { duration: 0.45, ease: 'easeOut' }
          : isTerrified
          ? { duration: 0.45, repeat: Infinity, ease: 'easeInOut' }
          : { duration: 3.1, repeat: Infinity, ease: 'easeInOut' }
      }
    >
      {/* Dramatic floating shadow underneath */}
      <motion.div
        className="absolute bottom-2 h-5 rounded-full bg-[#56364E]/15 blur-[3px]"
        style={{ width: size * 0.62 }}
        animate={isDefeated ? { scale: 0, opacity: 0 } : { scale: [1, 0.88, 1] }}
        transition={{ duration: 3.1, repeat: isDefeated ? 0 : Infinity, ease: 'easeInOut' }}
      />

      <svg
        viewBox="0 0 220 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible drop-shadow-[0_12px_18px_rgba(86,54,78,0.22)]"
        aria-label={`Cramp Monster looking ${mood}`}
      >
        <defs>
          <radialGradient id="monsterBody" cx="35%" cy="30%" r="72%">
            <stop offset="0%" stopColor={isTerrified ? '#C7A9DF' : isWorried ? '#B991D4' : '#9B6FB8'} />
            <stop offset="65%" stopColor={isTerrified ? '#9E78BC' : '#7C4F96'} />
            <stop offset="100%" stopColor="#56364E" />
          </radialGradient>
          <radialGradient id="cheekGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFA8C8" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#FFA8C8" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="crownGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFE98A" />
            <stop offset="100%" stopColor="#F5B952" />
          </linearGradient>
        </defs>

        {/* Little dramatic cape behind */}
        <path
          d="M52 128 C28 148, 22 178, 38 186 C64 176, 156 176, 182 186 C198 178, 192 148, 168 128 Z"
          fill="#F6A6C1"
          stroke="#56364E"
          strokeWidth="4"
          strokeLinejoin="round"
        />

        {/* Little stubby feet */}
        <ellipse cx="82" cy="186" rx="18" ry="12" fill="#56364E" />
        <ellipse cx="138" cy="186" rx="18" ry="12" fill="#56364E" />

        {/* Little squishy waving arms */}
        <g>
          <path
            d={
              isTerrified
                ? 'M52 118 C22 92, 16 72, 28 64 C40 58, 52 84, 62 104'
                : isWorried
                ? 'M52 122 C24 114, 18 100, 28 92 C38 86, 52 102, 60 112'
                : 'M54 128 C28 134, 18 118, 28 106 C38 96, 52 110, 62 118'
            }
            fill="#8D5EA8"
            stroke="#56364E"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <path
            d={
              isTerrified
                ? 'M168 118 C198 92, 204 72, 192 64 C180 58, 168 84, 158 104'
                : isWorried
                ? 'M168 122 C196 114, 202 100, 192 92 C182 86, 168 102, 160 112'
                : 'M166 128 C192 134, 202 118, 192 106 C182 96, 168 110, 158 118'
            }
            fill="#8D5EA8"
            stroke="#56364E"
            strokeWidth="4"
            strokeLinecap="round"
          />
        </g>

        {/* Little goofy horns */}
        <path
          d="M68 72 C56 44, 46 34, 58 28 C68 24, 78 44, 84 64"
          fill="#FFE0EB"
          stroke="#56364E"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path
          d="M152 72 C164 44, 174 34, 162 28 C152 24, 142 44, 136 64"
          fill="#FFE0EB"
          stroke="#56364E"
          strokeWidth="4"
          strokeLinejoin="round"
        />

        {/* Squishy blob body */}
        <path
          d="M110 48 C160 48, 184 82, 184 128 C184 170, 154 188, 110 188 C66 188, 36 170, 36 128 C36 82, 60 48, 110 48 Z"
          fill="url(#monsterBody)"
          stroke="#56364E"
          strokeWidth="5"
        />

        {/* Soft body gloss highlight */}
        <ellipse cx="78" cy="84" rx="18" ry="10" transform="rotate(-24 78 84)" fill="#FFFFFF" opacity="0.24" />
        <circle cx="62" cy="100" r="4" fill="#FFFFFF" opacity="0.22" />

        {/* Tiny crooked villain crown */}
        <g transform={isTerrified ? 'translate(88 18) rotate(-14)' : 'translate(86 24) rotate(-6)'}>
          <path
            d="M4 32 L8 8 L19 20 L28 4 L37 20 L48 8 L52 32 Z"
            fill="url(#crownGold)"
            stroke="#56364E"
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <circle cx="28" cy="21" r="3.5" fill="#F6A6C1" stroke="#56364E" strokeWidth="1.8" />
        </g>

        {/* Little zig-zag cramp bolt tummy emblem */}
        <path
          d="M113 148 L103 160 L111 160 L106 172 L120 156 L112 156 Z"
          fill="#FFE4D1"
          stroke="#56364E"
          strokeWidth="2"
          strokeLinejoin="round"
          opacity="0.9"
        />

        {/* Rosy cheeks */}
        <ellipse cx="70" cy="126" rx="14" ry="9" fill="url(#cheekGlow)" />
        <ellipse cx="150" cy="126" rx="14" ry="9" fill="url(#cheekGlow)" />

        {/* Eyes changing by mood */}
        {isDefeated ? (
          <g stroke="#56364E" strokeWidth="4.5" strokeLinecap="round">
            {/* Spiral / X eyes */}
            <path d="M74 102 L90 118 M90 102 L74 118" />
            <path d="M130 102 L146 118 M146 102 L130 118" />
          </g>
        ) : isTerrified ? (
          <g>
            {/* Huge panicked eyes */}
            <circle cx="82" cy="108" r="16" fill="#FFFFFF" stroke="#56364E" strokeWidth="4" />
            <circle cx="138" cy="108" r="16" fill="#FFFFFF" stroke="#56364E" strokeWidth="4" />
            <circle cx="82" cy="108" r="5" fill="#56364E" />
            <circle cx="138" cy="108" r="5" fill="#56364E" />
            <circle cx="84" cy="105" r="2" fill="#FFFFFF" />
            <circle cx="140" cy="105" r="2" fill="#FFFFFF" />
            {/* Dramatic worried eyebrows */}
            <path d="M64 88 L92 80" stroke="#56364E" strokeWidth="4" strokeLinecap="round" />
            <path d="M156 88 L128 80" stroke="#56364E" strokeWidth="4" strokeLinecap="round" />
          </g>
        ) : isWorried ? (
          <g>
            <circle cx="82" cy="110" r="13" fill="#FFFFFF" stroke="#56364E" strokeWidth="4" />
            <circle cx="138" cy="110" r="13" fill="#FFFFFF" stroke="#56364E" strokeWidth="4" />
            <circle cx="83" cy="112" r="6" fill="#56364E" />
            <circle cx="137" cy="112" r="6" fill="#56364E" />
            <circle cx="85" cy="108" r="2.5" fill="#FFFFFF" />
            <circle cx="139" cy="108" r="2.5" fill="#FFFFFF" />
            {/* Tilted eyebrows */}
            <path d="M66 94 L94 86" stroke="#56364E" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M154 94 L126 86" stroke="#56364E" strokeWidth="4.5" strokeLinecap="round" />
          </g>
        ) : (
          <g>
            {/* Mischievous smug eyes */}
            <circle cx="82" cy="110" r="12" fill="#FFFFFF" stroke="#56364E" strokeWidth="4" />
            <circle cx="138" cy="110" r="12" fill="#FFFFFF" stroke="#56364E" strokeWidth="4" />
            <circle cx="85" cy="110" r="5.5" fill="#56364E" />
            <circle cx="135" cy="110" r="5.5" fill="#56364E" />
            <circle cx="87" cy="107" r="2.2" fill="#FFFFFF" />
            <circle cx="137" cy="107" r="2.2" fill="#FFFFFF" />
            {/* Funny slanted mischievous brows */}
            <path d="M66 90 L98 99" stroke="#56364E" strokeWidth="5" strokeLinecap="round" />
            <path d="M154 90 L122 99" stroke="#56364E" strokeWidth="5" strokeLinecap="round" />
          </g>
        )}

        {/* Mouth changing by mood */}
        {isDefeated ? (
          <ellipse cx="110" cy="134" rx="14" ry="8" fill="#56364E" />
        ) : isTerrified ? (
          <g>
            <path
              d="M90 138 Q98 124 110 134 Q122 124 130 138 Q120 148 110 142 Q100 148 90 138 Z"
              fill="#56364E"
            />
            <path d="M100 137 Q110 143 120 137" stroke="#F6A6C1" strokeWidth="3.5" strokeLinecap="round" />
          </g>
        ) : isWorried ? (
          <path
            d="M92 136 Q101 128 110 135 Q119 142 128 134"
            fill="none"
            stroke="#56364E"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
        ) : (
          <g>
            {/* Smug grin with two tiny silly fangs */}
            <path
              d="M90 128 Q110 144 130 128"
              fill="none"
              stroke="#56364E"
              strokeWidth="4.5"
              strokeLinecap="round"
            />
            <path d="M98 131 L101 139 L105 133" fill="#FFFFFF" stroke="#56364E" strokeWidth="1.5" />
            <path d="M115 133 L119 139 L122 131" fill="#FFFFFF" stroke="#56364E" strokeWidth="1.5" />
          </g>
        )}

        {/* Comic sweat drop when worried or terrified */}
        {(isWorried || isTerrified) && !isDefeated && (
          <motion.path
            d="M166 72 C172 82, 174 88, 166 90 C158 88, 160 82, 166 72 Z"
            fill="#9BD8FF"
            stroke="#56364E"
            strokeWidth="2.5"
            animate={{ y: [0, 6, 0], opacity: [0.95, 1, 0.7] }}
            transition={{ duration: isTerrified ? 0.65 : 1.4, repeat: Infinity }}
          />
        )}

        {/* Bandage sticker when health is low */}
        {hitKey >= 2 && !isDefeated && (
          <g transform="translate(52 72) rotate(-25)">
            <rect width="26" height="11" rx="5" fill="#FFE8CC" stroke="#56364E" strokeWidth="2" />
            <line x1="10" y1="2" x2="10" y2="9" stroke="#D4A589" strokeWidth="1.5" />
            <line x1="16" y1="2" x2="16" y2="9" stroke="#D4A589" strokeWidth="1.5" />
          </g>
        )}
      </svg>
    </motion.div>
  );
}
