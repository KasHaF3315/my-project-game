import { ReactNode, useState, useEffect } from 'react';
import { AnimatedBackground } from './AnimatedBackground';
import { Castle } from './Castle';
import { Gate } from './Gate';
import { PlayerCharacter } from './PlayerCharacter';
import { CyberBot } from './CyberBot';
import { HackerEnemy } from './HackerEnemy';
import { FloorPath } from './FloorPath';

interface GameSceneProps {
  children: ReactNode;
  currentLevel: number;
  gameState: 'start' | 'playing' | 'level-complete';
  playerReaction?: 'idle' | 'success' | 'failure' | null;
  showHacker?: boolean;
  levelProgress?: number; // 0-1, progress through current level
  onPlayerReactionComplete?: () => void;
  onHackerDefeated?: () => void;
}

export function GameScene({
  children,
  currentLevel,
  gameState,
  playerReaction = null,
  showHacker = false,
  levelProgress = 0,
  onPlayerReactionComplete,
  onHackerDefeated,
}: GameSceneProps) {
  const [gateShaking, setGateShaking] = useState(false);
  const [cyberBotExpression, setCyberBotExpression] = useState<'happy' | 'thinking' | 'excited' | null>(null);

  const isPlaying = gameState === 'playing';

  // Update CyberBot expression based on game state
  useEffect(() => {
    if (playerReaction === 'success') {
      setCyberBotExpression('excited');
      setTimeout(() => setCyberBotExpression('happy'), 2000);
    } else if (playerReaction === 'failure') {
      setCyberBotExpression('thinking');
      setTimeout(() => setCyberBotExpression(null), 2000);
    } else if (isPlaying) {
      setCyberBotExpression('happy');
    } else {
      setCyberBotExpression(null);
    }
  }, [playerReaction, isPlaying]);

  // Gate shake on wrong attempts
  useEffect(() => {
    if (playerReaction === 'failure') {
      setGateShaking(true);
    }
  }, [playerReaction]);

  const handleGateShakeComplete = () => {
    setGateShaking(false);
  };

  // Calculate gate progress based on level and current progress
  const gateProgress = levelProgress;

  return (
    <div className="relative min-h-screen w-full overflow-hidden">
      {/* Animated Background Layer */}
      <AnimatedBackground currentLevel={currentLevel} isPlaying={isPlaying} />

      {/* Floor Path Layer */}
      <FloorPath currentLevel={currentLevel} isPlaying={isPlaying} />

      {/* Castle Layer (Background) */}
      <Castle currentLevel={currentLevel} isPlaying={isPlaying} />

      {/* Gate Layer */}
      <Gate
        currentLevel={currentLevel}
        progress={gateProgress}
        isShaking={gateShaking}
        onShakeComplete={handleGateShakeComplete}
      />

      {/* Character Layer */}
      <PlayerCharacter
        reaction={playerReaction}
        onReactionComplete={onPlayerReactionComplete}
      />

      {/* CyberBot Layer */}
      <CyberBot
        expression={cyberBotExpression}
        isVisible={isPlaying || gameState === 'level-complete'}
      />

      {/* Hacker Enemy Layer */}
      <HackerEnemy
        isVisible={showHacker}
        onDefeated={onHackerDefeated}
      />

      {/* Game Content Layer (UI, Questions, etc.) */}
      <div className="relative z-40">
        {children}
      </div>
    </div>
  );
}
