import { motion, AnimatePresence } from 'motion/react';
import { Bug } from 'lucide-react';

interface HackerEnemyProps {
  isVisible: boolean;
  onDefeated?: () => void;
}

export function HackerEnemy({ isVisible, onDefeated }: HackerEnemyProps) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="absolute bottom-[25%] right-[20%] w-[100px] h-[100px] pointer-events-none z-25"
          initial={{ opacity: 0, scale: 0, x: 100 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          exit={{
            opacity: 0,
            scale: 0,
            x: -100,
            rotate: 360,
          }}
          transition={{
            type: 'spring',
            stiffness: 200,
            damping: 20,
          }}
          onAnimationComplete={(definition: any) => {
            if (definition.opacity === 0 && onDefeated) {
              onDefeated();
            }
          }}
        >
          {/* Smoke Effect */}
          <div className="absolute inset-0">
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={`smoke-${i}`}
                className="absolute w-8 h-8 bg-gray-600/40 rounded-full blur-md"
                style={{
                  left: '50%',
                  top: '50%',
                }}
                animate={{
                  x: [
                    0,
                    (Math.random() - 0.5) * 60,
                    (Math.random() - 0.5) * 100,
                  ],
                  y: [
                    0,
                    -30 - Math.random() * 30,
                    -60 - Math.random() * 40,
                  ],
                  opacity: [0.6, 0.4, 0],
                  scale: [1, 1.5, 2],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.2,
                  ease: 'easeOut',
                }}
              />
            ))}
          </div>

          {/* Hacker Icon */}
          <motion.div
            className="relative w-full h-full flex items-center justify-center"
            animate={{
              rotate: [0, 10, -10, 0],
              y: [0, -5, 0],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <Bug
              className="w-16 h-16 text-red-500"
              style={{
                filter: 'drop-shadow(0 4px 12px rgba(239, 68, 68, 0.6))',
              }}
            />
          </motion.div>

          {/* Red Glow */}
          <motion.div
            className="absolute inset-0 rounded-full"
            style={{
              background: `radial-gradient(circle, rgba(239, 68, 68, 0.4), transparent 70%)`,
            }}
            animate={{
              opacity: [0.3, 0.6, 0.3],
              scale: [1, 1.3, 1],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />

          {/* Attack Lines */}
          <div className="absolute inset-0">
            {[...Array(4)].map((_, i) => {
              const angle = (i / 4) * Math.PI * 2;
              const length = 40;
              return (
                <motion.div
                  key={`attack-${i}`}
                  className="absolute bg-red-500/50"
                  style={{
                    left: '50%',
                    top: '50%',
                    width: '2px',
                    height: `${length}px`,
                    transformOrigin: '0 0',
                    transform: `rotate(${angle * (180 / Math.PI)}deg)`,
                  }}
                  animate={{
                    opacity: [0, 0.8, 0],
                    scaleY: [0, 1, 0],
                  }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                    delay: i * 0.25,
                  }}
                />
              );
            })}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
