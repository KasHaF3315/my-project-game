import { motion } from 'motion/react';

interface FloorPathProps {
  currentLevel: number;
  isPlaying: boolean;
}

export function FloorPath({ currentLevel, isPlaying }: FloorPathProps) {
  // Create perspective effect with tiles
  const tilesPerRow = 20;
  const rows = 8;

  return (
    <div className="absolute bottom-0 left-0 right-0 h-[40%] pointer-events-none z-5 overflow-hidden">
      {/* Ground Base */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(to top, 
            rgba(101, 67, 33, 0.9) 0%,
            rgba(139, 69, 19, 0.8) 30%,
            rgba(160, 82, 45, 0.7) 60%,
            rgba(184, 134, 11, 0.6) 100%
          )`,
          clipPath: 'polygon(0% 100%, 10% 80%, 20% 70%, 30% 65%, 40% 60%, 50% 58%, 60% 60%, 70% 65%, 80% 70%, 90% 80%, 100% 100%)',
        }}
      />

      {/* Animated Tiles for Depth Illusion */}
      <div className="absolute inset-0">
        {Array.from({ length: rows }).map((_, rowIndex) =>
          Array.from({ length: tilesPerRow }).map((_, tileIndex) => {
            const perspectiveX = (tileIndex / tilesPerRow) * 100;
            const perspectiveY = 100 - (rowIndex / rows) * 40;
            const tileWidth = 100 / tilesPerRow;
            const tileHeight = 40 / rows;

            return (
              <motion.div
                key={`tile-${rowIndex}-${tileIndex}`}
                className="absolute border"
                style={{
                  left: `${perspectiveX}%`,
                  top: `${perspectiveY}%`,
                  width: `${tileWidth}%`,
                  height: `${tileHeight}%`,
                  borderColor: `rgba(101, 67, 33, 0.3)`,
                  backgroundColor: `rgba(${101 + rowIndex * 5}, ${67 + rowIndex * 3}, ${33 + rowIndex * 2}, 0.4)`,
                  transform: `perspective(500px) rotateX(${30 - rowIndex * 2}deg)`,
                  transformOrigin: 'bottom',
                }}
                animate={
                  isPlaying
                    ? {
                        backgroundColor: [
                          `rgba(${101 + rowIndex * 5}, ${67 + rowIndex * 3}, ${33 + rowIndex * 2}, 0.4)`,
                          `rgba(${101 + rowIndex * 5 + 20}, ${67 + rowIndex * 3 + 10}, ${33 + rowIndex * 2 + 10}, 0.5)`,
                          `rgba(${101 + rowIndex * 5}, ${67 + rowIndex * 3}, ${33 + rowIndex * 2}, 0.4)`,
                        ],
                      }
                    : {}
                }
                transition={{
                  duration: 2 + Math.random() * 2,
                  repeat: Infinity,
                  delay: (rowIndex + tileIndex) * 0.05,
                  ease: 'easeInOut',
                }}
              />
            );
          })
        )}
      </div>

      {/* Moving Path Lines for Runner Effect */}
      {isPlaying && (
        <div className="absolute inset-0">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={`line-${i}`}
              className="absolute w-full h-1 bg-yellow-400/30"
              style={{
                top: `${60 + i * 8}%`,
                left: '0%',
              }}
              animate={{
                x: ['-100%', '100%'],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.4,
                ease: 'linear',
              }}
            />
          ))}
        </div>
      )}

      {/* Side Path Borders */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(to right,
            rgba(0, 0, 0, 0.3) 0%,
            transparent 5%,
            transparent 95%,
            rgba(0, 0, 0, 0.3) 100%
          )`,
        }}
      />
    </div>
  );
}
