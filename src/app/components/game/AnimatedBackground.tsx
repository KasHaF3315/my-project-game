import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

interface AnimatedBackgroundProps {
  currentLevel: number;
  isPlaying: boolean;
}

export function AnimatedBackground({ currentLevel, isPlaying }: AnimatedBackgroundProps) {
  const [timeOfDay, setTimeOfDay] = useState(0); // 0 = day, 1 = night

  // Calculate time of day based on level (early = day, late = night)
  useEffect(() => {
    setTimeOfDay(Math.min(currentLevel / 5, 1));
  }, [currentLevel]);

  // Sky gradient colors based on time of day
  const skyGradient = {
    day: 'from-blue-400 via-blue-300 to-blue-200',
    night: 'from-indigo-900 via-purple-900 to-indigo-800',
    transition: 'from-blue-600 via-purple-600 to-indigo-700',
  };

  const getSkyColor = () => {
    if (timeOfDay < 0.3) return skyGradient.day;
    if (timeOfDay > 0.7) return skyGradient.night;
    return skyGradient.transition;
  };

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Animated Sky Gradient */}
      <motion.div
        className={`absolute inset-0 bg-gradient-to-b ${getSkyColor()}`}
        animate={{
          opacity: [0.9, 1, 0.9],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Moving Clouds Layer 1 (Far) */}
      <div className="absolute inset-0">
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={`cloud-1-${i}`}
            className="absolute w-32 h-20 bg-white/20 rounded-full blur-sm"
            style={{
              left: `${(i * 15) % 100}%`,
              top: `${10 + (i % 3) * 15}%`,
            }}
            animate={{
              x: ['0%', '100vw'],
              y: [0, Math.sin(i) * 20],
            }}
            transition={{
              duration: 30 + i * 5,
              repeat: Infinity,
              ease: 'linear',
              delay: i * 2,
            }}
          />
        ))}
      </div>

      {/* Moving Clouds Layer 2 (Mid) */}
      <div className="absolute inset-0">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={`cloud-2-${i}`}
            className="absolute w-40 h-24 bg-white/25 rounded-full blur-md"
            style={{
              left: `${(i * 20) % 100}%`,
              top: `${20 + (i % 2) * 20}%`,
            }}
            animate={{
              x: ['-100vw', '100vw'],
              y: [0, Math.cos(i) * 15],
            }}
            transition={{
              duration: 25 + i * 3,
              repeat: Infinity,
              ease: 'linear',
              delay: i * 1.5,
            }}
          />
        ))}
      </div>

      {/* Floating Particles */}
      {isPlaying && (
        <div className="absolute inset-0">
          {[...Array(50)].map((_, i) => {
            const size = 2 + Math.random() * 3;
            const delay = Math.random() * 5;
            const duration = 10 + Math.random() * 15;
            const startX = Math.random() * 100;
            const startY = 100 + Math.random() * 20;

            return (
              <motion.div
                key={`particle-${i}`}
                className="absolute rounded-full bg-white/30"
                style={{
                  width: `${size}px`,
                  height: `${size}px`,
                  left: `${startX}%`,
                  top: `${startY}%`,
                }}
                animate={{
                  y: [0, -window.innerHeight - 100],
                  x: [0, (Math.random() - 0.5) * 100],
                  opacity: [0, 0.8, 0.8, 0],
                  scale: [0, 1, 1, 0],
                }}
                transition={{
                  duration,
                  repeat: Infinity,
                  delay,
                  ease: 'linear',
                }}
              />
            );
          })}
        </div>
      )}

      {/* Dynamic Lighting Effects */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at ${50 + Math.sin(Date.now() / 2000) * 20}% ${30 + Math.cos(Date.now() / 2000) * 10}%, rgba(255, 255, 255, ${0.1 * (1 - timeOfDay)}), transparent 60%)`,
        }}
        animate={{
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      {/* Stars (visible at night) */}
      {timeOfDay > 0.5 && (
        <div className="absolute inset-0">
          {[...Array(100)].map((_, i) => {
            const x = Math.random() * 100;
            const y = Math.random() * 100;
            const size = 1 + Math.random() * 2;
            const delay = Math.random() * 2;
            const twinkleDuration = 2 + Math.random() * 3;

            return (
              <motion.div
                key={`star-${i}`}
                className="absolute rounded-full bg-white"
                style={{
                  width: `${size}px`,
                  height: `${size}px`,
                  left: `${x}%`,
                  top: `${y}%`,
                  opacity: timeOfDay > 0.7 ? 0.8 : 0.3,
                }}
                animate={{
                  opacity: [0.3, 1, 0.3],
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: twinkleDuration,
                  repeat: Infinity,
                  delay,
                  ease: 'easeInOut',
                }}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
