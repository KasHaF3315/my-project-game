import { motion } from 'motion/react';

interface GateProps {
  currentLevel: number;
  progress: number; // 0-1, represents progress through current level
  isShaking: boolean;
  onShakeComplete?: () => void;
}

export function Gate({ currentLevel, progress, isShaking, onShakeComplete }: GateProps) {
  // Gate opening animation based on progress
  const gateOpenAngle = progress * 90; // Opens from 0 to 90 degrees

  // Gate color/intensity based on level
  const gateColor = {
    1: 'rgba(139, 69, 19, 0.95)',
    2: 'rgba(160, 82, 45, 0.95)',
    3: 'rgba(184, 134, 11, 0.95)',
    4: 'rgba(205, 133, 63, 0.95)',
    5: 'rgba(218, 165, 32, 0.95)',
  }[currentLevel] || 'rgba(139, 69, 19, 0.95)';

  return (
    <div className="absolute bottom-0 left-[15%] w-[300px] h-[400px] pointer-events-none z-20">
      {/* Gate Glow Effect */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at center, rgba(255, 215, 0, ${0.3 * progress}), transparent 60%)`,
        }}
        animate={{
          opacity: [0.4, 0.7, 0.4],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <svg
        viewBox="0 0 300 400"
        className="w-full h-full"
        style={{ filter: 'drop-shadow(0 10px 20px rgba(0, 0, 0, 0.4))' }}
      >
        {/* Gate Structure - Left Door */}
        <motion.g
          transformOrigin="0 350"
          animate={{
            rotate: isShaking ? [0, -2, 2, -2, 0] : -gateOpenAngle,
          }}
          transition={{
            type: 'spring',
            stiffness: 100,
            damping: 15,
            onComplete: isShaking ? onShakeComplete : undefined,
          }}
        >
          <rect
            x="50"
            y="200"
            width="80"
            height="200"
            fill={gateColor}
            stroke="rgba(101, 67, 33, 1)"
            strokeWidth="4"
            rx="5"
          />
          {/* Gate Details */}
          <rect x="60" y="220" width="60" height="8" fill="rgba(101, 67, 33, 0.8)" />
          <rect x="60" y="250" width="60" height="8" fill="rgba(101, 67, 33, 0.8)" />
          <rect x="60" y="280" width="60" height="8" fill="rgba(101, 67, 33, 0.8)" />
          <rect x="60" y="310" width="60" height="8" fill="rgba(101, 67, 33, 0.8)" />
          {/* Gate Handle */}
          <circle cx="120" cy="300" r="5" fill="rgba(184, 134, 11, 1)" />
        </motion.g>

        {/* Gate Structure - Right Door */}
        <motion.g
          transformOrigin="300 350"
          animate={{
            rotate: isShaking ? [0, 2, -2, 2, 0] : gateOpenAngle,
          }}
          transition={{
            type: 'spring',
            stiffness: 100,
            damping: 15,
          }}
        >
          <rect
            x="170"
            y="200"
            width="80"
            height="200"
            fill={gateColor}
            stroke="rgba(101, 67, 33, 1)"
            strokeWidth="4"
            rx="5"
          />
          {/* Gate Details */}
          <rect x="180" y="220" width="60" height="8" fill="rgba(101, 67, 33, 0.8)" />
          <rect x="180" y="250" width="60" height="8" fill="rgba(101, 67, 33, 0.8)" />
          <rect x="180" y="280" width="60" height="8" fill="rgba(101, 67, 33, 0.8)" />
          <rect x="180" y="310" width="60" height="8" fill="rgba(101, 67, 33, 0.8)" />
          {/* Gate Handle */}
          <circle cx="180" cy="300" r="5" fill="rgba(184, 134, 11, 1)" />
        </motion.g>

        {/* Gate Arch */}
        <path
          d="M 50 200 Q 150 150, 250 200"
          fill="none"
          stroke="rgba(101, 67, 33, 1)"
          strokeWidth="6"
        />
        <path
          d="M 50 200 Q 150 150, 250 200 L 250 210 L 50 210 Z"
          fill="rgba(139, 69, 19, 0.9)"
          stroke="rgba(101, 67, 33, 1)"
          strokeWidth="2"
        />

        {/* Gate Lock/Emblem (disappears as gate opens) */}
          <motion.circle
            cx="150"
            cy="250"
            r="15"
            fill="rgba(184, 134, 11, 0.9)"
            stroke="rgba(139, 69, 19, 1)"
            strokeWidth="3"
            animate={{
              opacity: 1 - progress,
              scale: 1 - progress * 0.5,
            }}
            transition={{
              duration: 0.3,
            }}
          />
          <motion.text
            x="150"
            y="255"
            textAnchor="middle"
            fill="rgba(101, 67, 33, 1)"
            fontSize="16"
            fontWeight="bold"
            animate={{
              opacity: 1 - progress,
            }}
          >
            🔒
          </motion.text>
      </svg>

      {/* Light Burst Effect when gate opens */}
      {progress > 0.8 && (
        <motion.div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(circle at center, rgba(255, 215, 0, 0.4), transparent 70%)`,
          }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{
            opacity: [0, 0.6, 0],
            scale: [0.5, 1.5, 2],
          }}
          transition={{
            duration: 1,
            repeat: Infinity,
            ease: 'easeOut',
          }}
        />
      )}
    </div>
  );
}
