import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, FastForward } from 'lucide-react';
import { LETTER_CONTENT } from '../../config/gameConfig';
import { soundEngine } from '../../utils/soundEngine';

interface LetterScreenProps {
  onNext: () => void;
  reducedMotion: boolean;
}

export function LetterScreen({ onNext, reducedMotion }: LetterScreenProps) {
  const [isOpen, setIsOpen] = useState(false);
  const fullText = useMemo(() => LETTER_CONTENT.paragraphs.join('\n\n'), []);
  const [typedCount, setTypedCount] = useState(0);

  const effectiveTypedCount = reducedMotion ? fullText.length : typedCount;
  const isTypingDone = effectiveTypedCount >= fullText.length;

  useEffect(() => {
    if (!isOpen || reducedMotion || isTypingDone) return;

    const currentChar = fullText[typedCount];
    const delay =
      currentChar === '\n' ? 180 : currentChar === '.' || currentChar === '?' ? 140 : 24;

    const timer = window.setTimeout(() => {
      setTypedCount((prev) => prev + 1);
      if (typedCount % 4 === 0 && currentChar && currentChar.trim() !== '') {
        soundEngine.playTypeTick();
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [isOpen, typedCount, fullText, isTypingDone, reducedMotion]);

  const handleOpenEnvelope = () => {
    soundEngine.playEnvelopeOpen();
    setIsOpen(true);
  };

  const handleSkipTyping = () => {
    setTypedCount(fullText.length);
  };

  const visibleParagraphs = fullText.slice(0, effectiveTypedCount).split('\n\n');

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16, scale: 0.97 }}
      transition={{ duration: 0.45 }}
      className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center px-5 py-16"
    >
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.div
            key="envelope"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 1.08, y: -24, opacity: 0 }}
            transition={{ duration: 0.42 }}
            className="flex flex-col items-center text-center"
          >
            <p className="mb-3 rounded-full bg-[#FFF9F0]/90 px-4 py-1 text-xs sm:text-sm font-bold text-[#7E5A75] shadow-sm ring-2 ring-white">
              {LETTER_CONTENT.envelopeHint}
            </p>

            {/* Interactive SVG Envelope */}
            <motion.button
              type="button"
              onClick={handleOpenEnvelope}
              whileHover={{ scale: 1.05, y: -4 }}
              whileTap={{ scale: 0.96 }}
              animate={{ y: [0, -6, 0], rotate: [-1, 1, -1] }}
              transition={{
                y: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
                rotate: { duration: 3.6, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="group relative mt-2 w-[290px] sm:w-[340px] cursor-pointer focus:outline-none"
              aria-label="Open your letter"
            >
              <svg
                viewBox="0 0 340 230"
                className="w-full h-auto drop-shadow-[0_18px_28px_rgba(86,54,78,0.2)]"
              >
                {/* Envelope body */}
                <rect
                  x="10"
                  y="32"
                  width="320"
                  height="186"
                  rx="22"
                  fill="#FFF9F0"
                  stroke="#F6A6C1"
                  strokeWidth="5"
                />
                {/* Peeking cute letter edge */}
                <rect
                  x="38"
                  y="14"
                  width="264"
                  height="80"
                  rx="12"
                  fill="#FFFFFF"
                  stroke="#E8DDFD"
                  strokeWidth="3"
                />
                {/* Bottom & side envelope folds */}
                <path
                  d="M14 210 L170 112 L326 210"
                  fill="#FFE6F0"
                  stroke="#F6A6C1"
                  strokeWidth="3"
                  strokeLinejoin="round"
                />
                <path
                  d="M14 40 L170 132 L326 40"
                  fill="#FFD6E5"
                  stroke="#F6A6C1"
                  strokeWidth="4"
                  strokeLinejoin="round"
                />
                {/* Cute heart wax seal */}
                <circle
                  cx="170"
                  cy="128"
                  r="26"
                  fill="#F6A6C1"
                  stroke="#FFFFFF"
                  strokeWidth="4"
                />
                <text
                  x="170"
                  y="137"
                  textAnchor="middle"
                  fontSize="24"
                  fill="#FFFFFF"
                >
                  ♡
                </text>
              </svg>

              <span className="mt-4 inline-block font-[var(--font-display)] text-xl sm:text-2xl font-bold text-[#56364E]">
                {LETTER_CONTENT.envelopeLabel}
              </span>
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="letter"
            initial={{ opacity: 0, y: 34, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, type: 'spring', stiffness: 150, damping: 18 }}
            className="letter-paper relative w-full max-w-lg rounded-[1.8rem] px-6 py-7 sm:px-9 sm:py-9 text-left"
          >
            {/* Washi tape accent at top */}
            <div
              className="absolute -top-3 left-1/2 h-6 w-28 -translate-x-1/2 -rotate-2 rounded-sm bg-[#E8DDFD]/85 shadow-sm ring-1 ring-white"
              aria-hidden="true"
            />

            <div className="mb-4 flex items-center justify-between gap-2 border-b border-[#FFD6E5] pb-3">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-widest text-[#B47A96]">
                  {LETTER_CONTENT.dateStamp}
                </p>
                <h2 className="font-[var(--font-handwriting)] text-3xl sm:text-4xl font-bold text-[#56364E]">
                  {LETTER_CONTENT.title}
                </h2>
              </div>
              <span className="text-3xl" aria-hidden="true">
                🌷
              </span>
            </div>

            {/* Typewriter message body */}
            <div className="min-h-[260px] space-y-3.5 text-[15px] sm:text-base font-semibold leading-[1.7] text-[#56364E]">
              {visibleParagraphs.map((paragraph, idx) => (
                <p key={idx}>
                  {paragraph}
                  {idx === visibleParagraphs.length - 1 && !isTypingDone && (
                    <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-[#F6A6C1] align-middle" />
                  )}
                </p>
              ))}
            </div>

            {/* Skip typing or Continue button */}
            <div className="mt-7 flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
              {!isTypingDone ? (
                <button
                  type="button"
                  onClick={handleSkipTyping}
                  className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#FFEAF2] px-4 py-2 text-xs sm:text-sm font-bold text-[#7E5A75] transition hover:bg-[#FFD6E5] cursor-pointer"
                >
                  <FastForward className="h-3.5 w-3.5" />
                  <span>{LETTER_CONTENT.skipCta}</span>
                </button>
              ) : (
                <span className="text-xs font-bold text-[#A27A94]">
                  From your Uglu Buglu, with flowers & good vibes ♡
                </span>
              )}

              <motion.button
                type="button"
                onClick={() => {
                  soundEngine.playSparkle();
                  onNext();
                }}
                whileTap={{ scale: 0.96 }}
                className="kawaii-btn inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#F6A6C1] to-[#E8DDFD] px-6 py-3 text-sm sm:text-base font-bold text-[#56364E] ring-3 ring-white cursor-pointer"
              >
                <Gift className="h-4 w-4" />
                <span>{LETTER_CONTENT.continueCta}</span>
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
