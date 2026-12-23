import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

interface FloatingParticlesProps {
  intense?: boolean;
  reducedMotion?: boolean;
}

const AMBIENT_ITEMS = [
  { id: 1, symbol: '🌸', left: '6%', top: '12%', size: 22, dur: 9, delay: 0 },
  { id: 2, symbol: '💗', left: '88%', top: '16%', size: 18, dur: 11, delay: 1.2 },
  { id: 3, symbol: '✨', left: '16%', top: '42%', size: 18, dur: 7.5, delay: 0.4 },
  { id: 4, symbol: '🌷', left: '82%', top: '52%', size: 22, dur: 10, delay: 2.1 },
  { id: 5, symbol: '⭐', left: '10%', top: '78%', size: 16, dur: 8.5, delay: 1.7 },
  { id: 6, symbol: '🌼', left: '91%', top: '80%', size: 20, dur: 9.5, delay: 0.8 },
  { id: 7, symbol: '🤍', left: '48%', top: '8%', size: 16, dur: 12, delay: 2.5 },
  { id: 8, symbol: '🦋', left: '72%', top: '28%', size: 18, dur: 13, delay: 3 },
  { id: 9, symbol: '✿', left: '26%', top: '84%', size: 18, dur: 8, delay: 1.1 },
  { id: 10, symbol: '✦', left: '64%', top: '74%', size: 16, dur: 7, delay: 0.2 },
];

export function FloatingParticles({ intense = false, reducedMotion = false }: FloatingParticlesProps) {
  if (reducedMotion) return null;

  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden z-0" aria-hidden="true">
      {AMBIENT_ITEMS.map((item) => (
        <motion.span
          key={item.id}
          className="absolute select-none opacity-65"
          style={{
            left: item.left,
            top: item.top,
            fontSize: intense ? item.size + 4 : item.size,
            color: '#F6A6C1',
          }}
          animate={{
            y: [0, -24, 6, 0],
            x: [0, 10, -8, 0],
            rotate: [-8, 12, -8],
            scale: intense ? [1, 1.2, 1] : [0.95, 1.08, 0.95],
          }}
          transition={{
            duration: intense ? item.dur * 0.72 : item.dur,
            delay: item.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          {item.symbol}
        </motion.span>
      ))}
    </div>
  );
}

interface ClickSparkle {
  id: number;
  x: number;
  y: number;
  symbols: string[];
}

export function ClickSparkleLayer({ enabled = true }: { enabled?: boolean }) {
  const [bursts, setBursts] = useState<ClickSparkle[]>([]);

  useEffect(() => {
    if (!enabled) return;
    let nextId = 1;
    const handlePointerDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target?.closest('button, [data-sparkle="true"]')) return;
      const id = nextId++;
      setBursts((prev) => [
        ...prev.slice(-6),
        {
          id,
          x: e.clientX,
          y: e.clientY,
          symbols: ['✨', '💗', '🌸', '⭐'],
        },
      ]);
      window.setTimeout(() => {
        setBursts((prev) => prev.filter((b) => b.id !== id));
      }, 700);
    };

    window.addEventListener('pointerdown', handlePointerDown);
    return () => window.removeEventListener('pointerdown', handlePointerDown);
  }, [enabled]);

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
      <AnimatePresence>
        {bursts.map((burst) => (
          <div
            key={burst.id}
            style={{ position: 'fixed', left: burst.x, top: burst.y }}
          >
            {burst.symbols.map((symbol, idx) => {
              const angle = (idx / burst.symbols.length) * Math.PI * 2 + 0.4;
              const dist = 28 + (idx % 2) * 14;
              return (
                <motion.span
                  key={idx}
                  className="absolute text-sm -translate-x-1/2 -translate-y-1/2"
                  initial={{ x: 0, y: 0, scale: 0.5, opacity: 1 }}
                  animate={{
                    x: Math.cos(angle) * dist,
                    y: Math.sin(angle) * dist - 10,
                    scale: 1.15,
                    opacity: 0,
                  }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.62, ease: 'easeOut' }}
                >
                  {symbol}
                </motion.span>
              );
            })}
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
}
