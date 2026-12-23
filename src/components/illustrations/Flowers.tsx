import { motion } from 'framer-motion';

export type FlowerVariant = 'tulip' | 'blossom' | 'daisy' | 'lavender' | 'rose';

interface FlowerProps {
  variant?: FlowerVariant;
  size?: number;
  color?: string;
  stemHeight?: number;
  className?: string;
  delay?: number;
  bloom?: boolean;
  sway?: boolean;
}

export function Flower({
  variant = 'blossom',
  size = 54,
  color = '#F6A6C1',
  stemHeight = 36,
  className = '',
  delay = 0,
  bloom = true,
  sway = true,
}: FlowerProps) {
  const totalHeight = size + stemHeight;

  return (
    <motion.div
      className={`inline-flex flex-col items-center origin-bottom ${className}`}
      style={{ width: size, height: totalHeight }}
      initial={bloom ? { scale: 0, y: 18, opacity: 0 } : false}
      animate={
        bloom
          ? {
              scale: 1,
              y: 0,
              opacity: 1,
              rotate: sway ? [-2.5, 2.5, -2.5] : 0,
            }
          : { rotate: sway ? [-2.5, 2.5, -2.5] : 0 }
      }
      transition={{
        scale: { duration: 0.65, delay, type: 'spring', stiffness: 180, damping: 14 },
        y: { duration: 0.6, delay, ease: 'easeOut' },
        opacity: { duration: 0.45, delay },
        rotate: sway
          ? {
              duration: 3.4 + (delay % 2),
              delay: delay * 0.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }
          : undefined,
      }}
    >
      <svg
        viewBox={`0 0 80 ${80 + stemHeight}`}
        className="w-full h-full overflow-visible"
        aria-hidden="true"
      >
        {/* Stem */}
        {stemHeight > 0 && (
          <g>
            <path
              d={`M40 46 Q${40 + (variant === 'tulip' ? 3 : -2)} ${46 + stemHeight * 0.5}, 40 ${76 + stemHeight}`}
              stroke="#7DB892"
              strokeWidth="5"
              strokeLinecap="round"
              fill="none"
            />
            <ellipse
              cx="30"
              cy={56 + stemHeight * 0.42}
              rx="10"
              ry="5.5"
              transform={`rotate(-28 30 ${56 + stemHeight * 0.42})`}
              fill="#97CDA8"
            />
            <ellipse
              cx="50"
              cy={62 + stemHeight * 0.55}
              rx="9"
              ry="5"
              transform={`rotate(24 50 ${62 + stemHeight * 0.55})`}
              fill="#84BF98"
            />
          </g>
        )}

        {/* Blossom head */}
        {variant === 'tulip' && (
          <g transform="translate(40 36)">
            <path
              d="M-20 -4 C-22 -24, -10 -32, 0 -22 C10 -32, 22 -24, 20 -4 C20 14, 10 22, 0 22 C-10 22, -20 14, -20 -4 Z"
              fill={color}
              stroke="#FFFFFF"
              strokeWidth="2.5"
            />
            <path d="M-8 -18 Q0 -30 8 -18 Q12 6 0 20 Q-12 6 -8 -18 Z" fill="#FFFFFF" opacity="0.24" />
          </g>
        )}

        {variant === 'daisy' && (
          <g transform="translate(40 36)">
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
              <ellipse
                key={angle}
                cx="0"
                cy="-17"
                rx="7.5"
                ry="13"
                transform={`rotate(${angle})`}
                fill="#FFFDF9"
                stroke="#F6D6E2"
                strokeWidth="1.5"
              />
            ))}
            <circle cx="0" cy="0" r="10.5" fill="#FFD97D" stroke="#F4BC52" strokeWidth="2" />
            <circle cx="-3" cy="-3" r="2.5" fill="#FFF8D6" opacity="0.8" />
          </g>
        )}

        {variant === 'blossom' && (
          <g transform="translate(40 36)">
            {[0, 72, 144, 216, 288].map((angle) => (
              <path
                key={angle}
                d="M0 0 C-11 -8, -14 -24, 0 -28 C14 -24, 11 -8, 0 0 Z"
                transform={`rotate(${angle})`}
                fill={color}
                stroke="#FFFFFF"
                strokeWidth="2"
              />
            ))}
            <circle cx="0" cy="0" r="8" fill="#FFE6A7" />
            <circle cx="0" cy="0" r="4" fill="#F6A6C1" opacity="0.6" />
          </g>
        )}

        {variant === 'lavender' && (
          <g transform="translate(40 30)">
            {[
              { x: 0, y: -22, r: 6 },
              { x: -7, y: -12, r: 6.5 },
              { x: 7, y: -12, r: 6.5 },
              { x: -8, y: -1, r: 7 },
              { x: 8, y: -1, r: 7 },
              { x: 0, y: -3, r: 6.5 },
              { x: -6, y: 10, r: 6 },
              { x: 6, y: 10, r: 6 },
            ].map((b, idx) => (
              <circle
                key={idx}
                cx={b.x}
                cy={b.y}
                r={b.r}
                fill={idx % 2 === 0 ? color : '#D8C2FA'}
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
            ))}
          </g>
        )}

        {variant === 'rose' && (
          <g transform="translate(40 36)">
            <circle cx="0" cy="0" r="22" fill={color} stroke="#FFFFFF" strokeWidth="2.5" />
            <path
              d="M-12 -4 C-12 -14, 10 -16, 12 -4 C14 8, -4 14, -8 4 C-10 -2, 2 -8, 4 -1 C5 3, 0 5, -2 2"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="3"
              strokeLinecap="round"
              opacity="0.72"
            />
          </g>
        )}
      </svg>
    </motion.div>
  );
}
