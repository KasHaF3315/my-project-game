import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

interface CastleProps {
  currentLevel: number;
  isPlaying: boolean;
}

export function Castle({ currentLevel, isPlaying }: CastleProps) {
  const [windowLights, setWindowLights] = useState<boolean[]>([]);

  useEffect(() => {
    // Initialize window lights (8 windows)
    setWindowLights(Array(8).fill(false).map(() => Math.random() > 0.5));
    
    // Randomly toggle windows
    const interval = setInterval(() => {
      setWindowLights(prev => prev.map(() => Math.random() > 0.7));
    }, 2000 + Math.random() * 3000);

    return () => clearInterval(interval);
  }, []);

  // Castle glow intensity based on level
  const glowIntensity = 0.2 + (currentLevel / 5) * 0.3;

  return (
    <div className="absolute bottom-0 right-[5%] w-[400px] h-[500px] pointer-events-none z-10">
      {/* Castle Glow */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse at center, rgba(255, 215, 0, ${glowIntensity}), transparent 70%)`,
        }}
        animate={{
          opacity: [0.5, 0.8, 0.5],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Castle Structure */}
      <svg
        viewBox="0 0 400 500"
        className="w-full h-full"
        style={{ filter: 'drop-shadow(0 10px 30px rgba(0, 0, 0, 0.3))' }}
      >
        {/* Main Castle Body */}
        <motion.path
          d="M 100 300 L 100 150 L 200 50 L 300 150 L 300 300 Z"
          fill="rgba(139, 69, 19, 0.9)"
          stroke="rgba(101, 67, 33, 1)"
          strokeWidth="3"
          animate={isPlaying ? {
            y: [0, -2, 0],
          } : {}}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Castle Towers */}
        <motion.rect
          x="80"
          y="100"
          width="40"
          height="100"
          fill="rgba(139, 69, 19, 0.9)"
          stroke="rgba(101, 67, 33, 1)"
          strokeWidth="2"
          animate={isPlaying ? {
            y: [0, -1, 0],
          } : {}}
          transition={{
            duration: 3.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.2,
          }}
        />
        <motion.rect
          x="280"
          y="100"
          width="40"
          height="100"
          fill="rgba(139, 69, 19, 0.9)"
          stroke="rgba(101, 67, 33, 1)"
          strokeWidth="2"
          animate={isPlaying ? {
            y: [0, -1, 0],
          } : {}}
          transition={{
            duration: 3.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: 0.4,
          }}
        />

        {/* Tower Tops */}
        <polygon
          points="100,100 120,80 140,100"
          fill="rgba(184, 134, 11, 0.9)"
          stroke="rgba(139, 69, 19, 1)"
          strokeWidth="2"
        />
        <polygon
          points="300,100 320,80 340,100"
          fill="rgba(184, 134, 11, 0.9)"
          stroke="rgba(139, 69, 19, 1)"
          strokeWidth="2"
        />
        <polygon
          points="180,50 200,20 220,50"
          fill="rgba(184, 134, 11, 0.9)"
          stroke="rgba(139, 69, 19, 1)"
          strokeWidth="2"
        />

        {/* Windows with animated lights */}
        {windowLights.map((isLit, index) => {
          const positions = [
            { x: 120, y: 180 },
            { x: 160, y: 180 },
            { x: 240, y: 180 },
            { x: 280, y: 180 },
            { x: 90, y: 140 },
            { x: 310, y: 140 },
            { x: 150, y: 120 },
            { x: 250, y: 120 },
          ];
          const pos = positions[index] || { x: 0, y: 0 };

          return (
            <motion.rect
              key={`window-${index}`}
              x={pos.x}
              y={pos.y}
              width="20"
              height="25"
              fill={isLit ? 'rgba(255, 215, 0, 0.9)' : 'rgba(50, 50, 50, 0.8)'}
              stroke="rgba(101, 67, 33, 1)"
              strokeWidth="2"
              animate={isLit ? {
                opacity: [0.7, 1, 0.7],
              } : {}}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          );
        })}

        {/* Castle Base */}
        <rect
          x="100"
          y="300"
          width="200"
          height="200"
          fill="rgba(139, 69, 19, 0.95)"
          stroke="rgba(101, 67, 33, 1)"
          strokeWidth="3"
        />

        {/* Castle Details - Bricks */}
        {[...Array(15)].map((_, i) => (
          <line
            key={`brick-${i}`}
            x1={110 + (i % 5) * 40}
            y1={320 + Math.floor(i / 5) * 30}
            x2={130 + (i % 5) * 40}
            y2={320 + Math.floor(i / 5) * 30}
            stroke="rgba(101, 67, 33, 0.6)"
            strokeWidth="1"
          />
        ))}
      </svg>
    </div>
  );
}
