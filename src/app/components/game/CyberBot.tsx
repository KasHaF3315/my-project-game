import { motion } from 'motion/react';
import { Bot } from 'lucide-react';

interface CyberBotProps {
  expression: 'happy' | 'thinking' | 'excited' | null;
  isVisible: boolean;
}

export function CyberBot({ expression, isVisible }: CyberBotProps) {
  if (!isVisible) return null;

  return (
    <div className="absolute bottom-[20%] left-[25%] w-[80px] h-[80px] pointer-events-none z-30">
      <motion.div
        className="relative w-full h-full"
        animate={{
          y: [0, -15, 0],
          rotate: [0, 2, -2, 0],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        {/* Bot Glow */}
        <motion.div
          className="absolute inset-0 rounded-full"
          style={{
            background: `radial-gradient(circle, rgba(59, 130, 246, 0.4), transparent 70%)`,
          }}
          animate={{
            opacity: [0.3, 0.6, 0.3],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Bot Icon */}
        <motion.div
          className="relative w-full h-full flex items-center justify-center"
          animate={
            expression === 'excited'
              ? {
                  scale: [1, 1.2, 1],
                  rotate: [0, 10, -10, 0],
                }
              : expression === 'thinking'
              ? {
                  rotate: [0, 5, -5, 0],
                }
              : {}
          }
          transition={{
            duration: 0.5,
            repeat: expression ? Infinity : 0,
          }}
        >
          <Bot
            className={`w-16 h-16 ${
              expression === 'happy' || expression === 'excited'
                ? 'text-green-400'
                : expression === 'thinking'
                ? 'text-yellow-400'
                : 'text-blue-400'
            }`}
            style={{
              filter: 'drop-shadow(0 4px 8px rgba(0, 0, 0, 0.3))',
            }}
          />
        </motion.div>

        {/* Expression Indicator */}
        {expression && (
          <motion.div
            className="absolute -top-8 left-1/2 -translate-x-1/2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <div className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold shadow-lg">
              {expression === 'happy' && '😊'}
              {expression === 'excited' && '🎉'}
              {expression === 'thinking' && '💭'}
            </div>
          </motion.div>
        )}

        {/* Floating Particles around bot */}
        {expression === 'excited' && (
          <>
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={`particle-${i}`}
                className="absolute w-2 h-2 bg-yellow-400 rounded-full"
                style={{
                  left: '50%',
                  top: '50%',
                }}
                animate={{
                  x: [0, Math.cos((i / 8) * Math.PI * 2) * 40],
                  y: [0, Math.sin((i / 8) * Math.PI * 2) * 40],
                  opacity: [1, 0],
                  scale: [1, 0],
                }}
                transition={{
                  duration: 1,
                  repeat: Infinity,
                  delay: i * 0.1,
                }}
              />
            ))}
          </>
        )}
      </motion.div>
    </div>
  );
}
