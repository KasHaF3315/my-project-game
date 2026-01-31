import { motion } from 'motion/react';
import { useState, useEffect } from 'react';

interface PlayerCharacterProps {
  reaction: 'idle' | 'success' | 'failure' | null;
  onReactionComplete?: () => void;
}

export function PlayerCharacter({ reaction, onReactionComplete }: PlayerCharacterProps) {
  const [isBreathing, setIsBreathing] = useState(true);

  useEffect(() => {
    if (reaction === 'success' || reaction === 'failure') {
      setIsBreathing(false);
      const timer = setTimeout(() => {
        setIsBreathing(true);
        if (onReactionComplete) onReactionComplete();
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [reaction, onReactionComplete]);

  return (
    <div className="absolute bottom-[15%] left-[10%] w-[120px] h-[150px] pointer-events-none z-30">
      <motion.div
        className="relative w-full h-full"
        animate={
          isBreathing
            ? {
                y: [0, -5, 0],
                scale: [1, 1.02, 1],
              }
            : reaction === 'success'
            ? {
                y: [0, -30, 0],
                rotate: [0, 5, -5, 0],
                scale: [1, 1.2, 1],
              }
            : reaction === 'failure'
            ? {
                x: [0, -10, 10, -10, 0],
                rotate: [0, -5, 5, -5, 0],
              }
            : {}
        }
        transition={{
          duration: isBreathing ? 2 : 0.5,
          repeat: isBreathing ? Infinity : 0,
          ease: 'easeInOut',
        }}
      >
        {/* Character Body - Simple but appealing design */}
        <svg viewBox="0 0 120 150" className="w-full h-full">
          {/* Shadow */}
          <ellipse
            cx="60"
            cy="145"
            rx="25"
            ry="5"
            fill="rgba(0, 0, 0, 0.3)"
          />

          {/* Body */}
          <motion.rect
            x="35"
            y="70"
            width="50"
            height="60"
            rx="8"
            fill="rgba(59, 130, 246, 0.9)"
            stroke="rgba(37, 99, 235, 1)"
            strokeWidth="2"
            animate={
              reaction === 'success'
                ? {
                    fill: [
                      'rgba(59, 130, 246, 0.9)',
                      'rgba(34, 197, 94, 0.9)',
                      'rgba(59, 130, 246, 0.9)',
                    ],
                  }
                : reaction === 'failure'
                ? {
                    fill: [
                      'rgba(59, 130, 246, 0.9)',
                      'rgba(239, 68, 68, 0.9)',
                      'rgba(59, 130, 246, 0.9)',
                    ],
                  }
                : {}
            }
            transition={{ duration: 0.3 }}
          />

          {/* Head */}
          <motion.circle
            cx="60"
            cy="40"
            r="25"
            fill="rgba(253, 224, 71, 0.9)"
            stroke="rgba(234, 179, 8, 1)"
            strokeWidth="2"
            animate={
              reaction === 'success'
                ? {
                    scale: [1, 1.1, 1],
                  }
                : {}
            }
          />

          {/* Eyes */}
          <circle cx="52" cy="38" r="3" fill="rgba(0, 0, 0, 1)" />
          <circle cx="68" cy="38" r="3" fill="rgba(0, 0, 0, 1)" />

          {/* Mouth */}
          <motion.path
            d={
              reaction === 'success'
                ? 'M 50 48 Q 60 55, 70 48'
                : reaction === 'failure'
                ? 'M 50 48 Q 60 45, 70 48'
                : 'M 50 48 Q 60 52, 70 48'
            }
            stroke="rgba(0, 0, 0, 1)"
            strokeWidth="2"
            fill="none"
            strokeLinecap="round"
          />

          {/* Arms */}
          <motion.path
            d="M 35 80 Q 20 90, 25 100"
            stroke="rgba(253, 224, 71, 0.9)"
            strokeWidth="6"
            fill="none"
            strokeLinecap="round"
            animate={
              reaction === 'success'
                ? {
                    d: [
                      'M 35 80 Q 20 90, 25 100',
                      'M 35 80 Q 10 70, 15 60',
                      'M 35 80 Q 20 90, 25 100',
                    ],
                  }
                : {}
            }
            transition={{ duration: 0.5 }}
          />
          <motion.path
            d="M 85 80 Q 100 90, 95 100"
            stroke="rgba(253, 224, 71, 0.9)"
            strokeWidth="6"
            fill="none"
            strokeLinecap="round"
            animate={
              reaction === 'success'
                ? {
                    d: [
                      'M 85 80 Q 100 90, 95 100',
                      'M 85 80 Q 105 70, 105 60',
                      'M 85 80 Q 100 90, 95 100',
                    ],
                  }
                : {}
            }
            transition={{ duration: 0.5 }}
          />

          {/* Legs */}
          <rect x="40" y="130" width="12" height="20" rx="3" fill="rgba(37, 99, 235, 1)" />
          <rect x="68" y="130" width="12" height="20" rx="3" fill="rgba(37, 99, 235, 1)" />

          {/* Success Sparkles */}
          {reaction === 'success' && (
            <>
              {[...Array(6)].map((_, i) => (
                <motion.circle
                  key={`sparkle-${i}`}
                  cx={60 + Math.cos((i / 6) * Math.PI * 2) * 40}
                  cy={60 + Math.sin((i / 6) * Math.PI * 2) * 40}
                  r="3"
                  fill="rgba(255, 215, 0, 1)"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{
                    opacity: [0, 1, 0],
                    scale: [0, 1.5, 0],
                  }}
                  transition={{
                    duration: 0.8,
                    delay: i * 0.1,
                    repeat: Infinity,
                  }}
                />
              ))}
            </>
          )}
        </svg>
      </motion.div>
    </div>
  );
}
