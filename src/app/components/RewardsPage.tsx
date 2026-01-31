import { motion } from 'motion/react';
import { Shield, Lock, Crown, Sparkles, Zap, ArrowLeft, Trophy, Star } from 'lucide-react';
import { useEffect, useState } from 'react';
import { api } from '@/lib/api';

interface RewardsPageProps {
  onBack: () => void;
}

interface GameProgress {
  completedLevels: number[];
  lastPlayed: string;
}

export function RewardsPage({ onBack }: RewardsPageProps) {
  const [completedLevels, setCompletedLevels] = useState<number[]>([]);

  useEffect(() => {
    loadProgress().then((p) => setCompletedLevels(p?.completedLevels || []));
  }, []);

  const rewards = [
    { 
      level: 1, 
      name: 'Shield Badge', 
      icon: Shield, 
      color: 'from-blue-500 to-blue-600',
      description: 'Earned by completing The Broken Gate',
      points: 100
    },
    { 
      level: 2, 
      name: '50 Gold Coins', 
      icon: Sparkles, 
      color: 'from-purple-500 to-purple-600',
      description: 'Earned by completing The Trick of Numbers',
      points: 150
    },
    { 
      level: 3, 
      name: 'Shield of Security', 
      icon: Shield, 
      color: 'from-green-500 to-green-600',
      description: 'Earned by completing The Secret Chamber',
      points: 200
    },
    { 
      level: 4, 
      name: 'Magical Lock', 
      icon: Lock, 
      color: 'from-red-500 to-red-600',
      description: 'Earned by completing The Hacker\'s Storm',
      points: 250
    },
    { 
      level: 5, 
      name: 'Crown of Protection', 
      icon: Crown, 
      color: 'from-yellow-500 to-yellow-600',
      description: 'Earned by completing The Royal Vault',
      points: 300
    },
  ];

  const totalPoints = completedLevels.reduce((sum, level) => {
    const reward = rewards.find(r => r.level === level);
    return sum + (reward?.points || 0);
  }, 0);

  const maxPoints = rewards.reduce((sum, reward) => sum + reward.points, 0);
  const progressPercentage = (totalPoints / maxPoints) * 100;

  return (
    <div className="min-h-screen w-full bg-gradient-to-b from-[#1e3a5f] via-[#2d5a8a] to-[#1e3a5f] relative overflow-x-hidden">
      {/* Animated background stars */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0, 1, 0],
              scale: [0, 1.5, 0],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <div className="p-4 sm:p-6 safe-top">
          <button
            onClick={onBack}
            className="text-white/80 hover:text-white transition-colors p-2 flex items-center gap-2"
          >
            <ArrowLeft className="w-5 h-5 sm:w-6 sm:h-6" />
            <span className="text-sm sm:text-base">Back to Dashboard</span>
          </button>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-y-auto pb-24 px-4 sm:px-6 md:px-8">
          <div className="max-w-6xl mx-auto">
            {/* Title Section */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-6 sm:mb-8"
            >
              <div className="flex items-center justify-center mb-3 sm:mb-4">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 3 }}
                >
                  <Trophy className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 text-yellow-400" />
                </motion.div>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-2 sm:mb-4">
                Your Rewards
              </h1>
              <p className="text-white/80 text-base sm:text-lg md:text-xl">
                Collect shields and rewards by completing levels!
              </p>
            </motion.div>

            {/* Stats Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white/10 backdrop-blur-lg rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 mb-6 sm:mb-8"
            >
              <div className="grid grid-cols-3 gap-3 sm:gap-6">
                {/* Total Points */}
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1 sm:mb-2">
                    <Star className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-yellow-400" />
                  </div>
                  <p className="text-white/60 text-xs sm:text-sm mb-1">Total Points</p>
                  <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white">
                    {totalPoints}
                  </p>
                </div>

                {/* Completed Levels */}
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1 sm:mb-2">
                    <Trophy className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-green-400" />
                  </div>
                  <p className="text-white/60 text-xs sm:text-sm mb-1">Levels</p>
                  <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white">
                    {completedLevels.length} / 5
                  </p>
                </div>

                {/* Progress */}
                <div className="text-center">
                  <div className="flex items-center justify-center mb-1 sm:mb-2">
                    <Zap className="w-5 h-5 sm:w-6 sm:h-6 md:w-8 md:h-8 text-blue-400" />
                  </div>
                  <p className="text-white/60 text-xs sm:text-sm mb-1">Progress</p>
                  <p className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white">
                    {Math.round(progressPercentage)}%
                  </p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mt-4 sm:mt-6">
                <div className="h-3 sm:h-4 bg-white/20 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-green-400 to-blue-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${progressPercentage}%` }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                  />
                </div>
              </div>
            </motion.div>

            {/* Rewards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
              {rewards.map((reward, index) => {
                const isUnlocked = completedLevels.includes(reward.level);
                const Icon = reward.icon;

                return (
                  <motion.div
                    key={reward.level}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="relative"
                  >
                    <div
                      className={`bg-gradient-to-br ${reward.color} rounded-xl sm:rounded-2xl p-4 sm:p-5 md:p-6 shadow-lg transition-all ${
                        isUnlocked ? 'opacity-100' : 'opacity-40'
                      }`}
                    >
                      {/* Lock Overlay */}
                      {!isUnlocked && (
                        <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-xl sm:rounded-2xl backdrop-blur-sm">
                          <motion.div
                            animate={{ scale: [1, 1.1, 1] }}
                            transition={{ repeat: Infinity, duration: 2 }}
                          >
                            <Lock className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 text-white/80" />
                          </motion.div>
                        </div>
                      )}

                      {/* Reward Content */}
                      <div className="flex flex-col items-center text-center">
                        {/* Icon */}
                        <motion.div
                          animate={
                            isUnlocked
                              ? { rotate: [0, 10, -10, 0] }
                              : {}
                          }
                          transition={{ repeat: Infinity, duration: 3 }}
                          className="mb-3 sm:mb-4"
                        >
                          <Icon className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 text-white" />
                        </motion.div>

                        {/* Level Badge */}
                        <div className="bg-white/20 px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-bold text-white mb-2 sm:mb-3">
                          Level {reward.level}
                        </div>

                        {/* Name */}
                        <h3 className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-white mb-1 sm:mb-2">
                          {reward.name}
                        </h3>

                        {/* Description */}
                        <p className="text-white/80 text-xs sm:text-sm mb-2 sm:mb-3 line-clamp-2">
                          {reward.description}
                        </p>

                        {/* Points */}
                        <div className="flex items-center gap-1 sm:gap-2 bg-white/20 px-3 sm:px-4 py-1 sm:py-2 rounded-full">
                          <Star className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-300" />
                          <span className="text-white font-bold text-xs sm:text-sm">
                            {reward.points} pts
                          </span>
                        </div>

                        {/* Status */}
                        {isUnlocked && (
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="mt-3 sm:mt-4 flex items-center gap-1 sm:gap-2 text-green-300"
                          >
                            <Trophy className="w-4 h-4 sm:w-5 sm:h-5" />
                            <span className="font-bold text-xs sm:text-sm">Unlocked!</span>
                          </motion.div>
                        )}
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Achievement Message */}
            {completedLevels.length === 5 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-6 sm:mt-8 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 text-center"
              >
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                  className="inline-block mb-3 sm:mb-4"
                >
                  <Crown className="w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 lg:w-20 lg:h-20 text-white" />
                </motion.div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-2">
                  Master Guardian! 🎉
                </h2>
                <p className="text-white/90 text-base sm:text-lg md:text-xl">
                  You've collected all rewards and mastered password security!
                </p>
              </motion.div>
            )}

            {/* Motivation Message */}
            {completedLevels.length < 5 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="mt-6 sm:mt-8 bg-white/10 backdrop-blur-lg rounded-2xl sm:rounded-3xl p-4 sm:p-6 md:p-8 text-center"
              >
                <Sparkles className="w-10 h-10 sm:w-12 sm:h-12 text-yellow-400 mx-auto mb-3 sm:mb-4" />
                <p className="text-white text-base sm:text-lg">
                  Complete more levels to unlock all rewards!
                </p>
                <p className="text-white/60 mt-2 text-sm sm:text-base">
                  {5 - completedLevels.length} rewards remaining
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Progress helpers (use API when child is logged in)
export async function loadProgress(): Promise<GameProgress | null> {
  try {
    return await api.getProgress();
  } catch {
    return null;
  }
}

export async function saveProgress(completedLevels: number[]) {
  try {
    await api.saveProgress({ completedLevels, lastPlayed: new Date().toISOString() });
  } catch (e) {
    console.error('Failed to save progress:', e);
  }
}

export async function addCompletedLevel(level: number) {
  const p = await loadProgress();
  const arr = p?.completedLevels || [];
  if (!arr.includes(level)) {
    arr.push(level);
    await saveProgress(arr);
  }
}
