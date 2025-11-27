import { useState } from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, Award, Lock, Star, Crown, Zap } from 'lucide-react';

interface Reward {
  id: string;
  name: string;
  description: string;
  cost: number;
  type: 'real' | 'digital';
  available: boolean;
  limited?: boolean;
  icon: string;
}

interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earned: boolean;
  date?: string;
}

interface RewardsProfileProps {
  userXP: number;
  userLevel: number;
}

export function RewardsProfile({ userXP, userLevel }: RewardsProfileProps) {
  const [selectedTab, setSelectedTab] = useState<'shop' | 'trophies'>('shop');
  const [userGold] = useState(850);

  const [rewards] = useState<Reward[]>([
    {
      id: '1',
      name: '5% Off Campus Bookstore',
      description: 'Valid for one purchase',
      cost: 500,
      type: 'real',
      available: true,
      limited: true,
      icon: '📚'
    },
    {
      id: '2',
      name: 'Free Coffee',
      description: 'Student Union Café',
      cost: 300,
      type: 'real',
      available: true,
      icon: '☕'
    },
    {
      id: '3',
      name: 'Arctic Fox Avatar',
      description: 'Exclusive avatar skin',
      cost: 400,
      type: 'digital',
      available: true,
      limited: true,
      icon: '🦊'
    },
    {
      id: '4',
      name: 'Neon Purple Theme',
      description: 'Customize your profile',
      cost: 250,
      type: 'digital',
      available: true,
      icon: '🎨'
    },
    {
      id: '5',
      name: 'Streak Freeze',
      description: 'Skip a quest without penalty',
      cost: 600,
      type: 'digital',
      available: true,
      icon: '❄️'
    },
    {
      id: '6',
      name: 'Golden Crown Badge',
      description: 'Show off your achievement',
      cost: 1000,
      type: 'digital',
      available: false,
      icon: '👑'
    }
  ]);

  const [badges] = useState<Badge[]>([
    {
      id: '1',
      name: 'The Iron Wall',
      description: 'Avoided overspending on a Friday night',
      icon: '🛡️',
      earned: true,
      date: 'Nov 22, 2025'
    },
    {
      id: '2',
      name: 'Early Bird',
      description: 'Paid rent before the due date 3 times',
      icon: '🐦',
      earned: true,
      date: 'Nov 15, 2025'
    },
    {
      id: '3',
      name: 'Quest Master',
      description: 'Completed 10 daily quests in a row',
      icon: '⚡',
      earned: true,
      date: 'Nov 10, 2025'
    },
    {
      id: '4',
      name: 'Team Player',
      description: 'Settled bills with roommates 5 times',
      icon: '🤝',
      earned: false
    },
    {
      id: '5',
      name: 'Boss Slayer',
      description: 'Defeated your first monthly boss',
      icon: '⚔️',
      earned: false
    },
    {
      id: '6',
      name: 'Legendary Saver',
      description: 'Saved $1000 in a single month',
      icon: '💎',
      earned: false
    }
  ]);

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <section className="bg-gradient-to-br from-purple-600/30 to-pink-600/30 border-2 border-purple-500/50 rounded-xl p-8 backdrop-blur-sm">
        <div className="flex items-center gap-6">
          {/* Avatar */}
          <div className="relative">
            <div className="w-24 h-24 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center text-4xl border-4 border-yellow-400">
              👤
            </div>
            <div className="absolute -bottom-2 -right-2 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full px-3 py-1 border-2 border-yellow-400">
              <span className="text-sm">Lv {userLevel}</span>
            </div>
          </div>

          {/* Stats */}
          <div className="flex-1">
            <h2 className="mb-2">Your Profile</h2>
            <div className="flex items-center gap-6">
              <div>
                <p className="text-sm text-gray-300">Total XP</p>
                <p className="text-2xl text-yellow-400">{userXP.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-sm text-gray-300">Gold</p>
                <p className="text-2xl text-yellow-400">{userGold}</p>
              </div>
              <div>
                <p className="text-sm text-gray-300">Badges</p>
                <p className="text-2xl text-purple-400">{badges.filter(b => b.earned).length}/{badges.length}</p>
              </div>
            </div>

            {/* XP Progress to Next Level */}
            <div className="mt-4">
              <div className="flex items-center justify-between text-sm text-gray-300 mb-1">
                <span>Level {userLevel}</span>
                <span>Level {userLevel + 1}</span>
              </div>
              <div className="w-full h-3 bg-black/40 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${((userXP % 1000) / 1000) * 100}%` }}
                  className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                />
              </div>
              <p className="text-xs text-gray-400 mt-1">{userXP % 1000}/1000 XP to next level</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tab Navigation */}
      <div className="flex gap-2 bg-black/30 p-1 rounded-xl">
        <button
          onClick={() => setSelectedTab('shop')}
          className={`flex-1 py-3 rounded-lg flex items-center justify-center gap-2 transition-all ${
            selectedTab === 'shop' ? 'bg-purple-600' : 'hover:bg-white/10'
          }`}
        >
          <ShoppingBag className="w-5 h-5" />
          Loot Shop
        </button>
        <button
          onClick={() => setSelectedTab('trophies')}
          className={`flex-1 py-3 rounded-lg flex items-center justify-center gap-2 transition-all ${
            selectedTab === 'trophies' ? 'bg-purple-600' : 'hover:bg-white/10'
          }`}
        >
          <Award className="w-5 h-5" />
          Trophy Case
        </button>
      </div>

      {/* Loot Shop */}
      {selectedTab === 'shop' && (
        <section>
          <div className="flex items-center justify-between mb-4">
            <h3>Available Rewards</h3>
            <div className="flex items-center gap-2 bg-yellow-500/20 px-4 py-2 rounded-full border border-yellow-500/50">
              <Star className="w-4 h-4 text-yellow-400" />
              <span className="text-yellow-300">{userGold} Gold</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {rewards.map((reward) => {
              const canAfford = userGold >= reward.cost;
              const isAvailable = reward.available;

              return (
                <motion.div
                  key={reward.id}
                  whileHover={isAvailable ? { scale: 1.02 } : {}}
                  className={`bg-gradient-to-br ${
                    !isAvailable
                      ? 'from-gray-700/30 to-gray-800/30 border-gray-600/50'
                      : reward.type === 'real'
                      ? 'from-green-600/30 to-emerald-600/30 border-green-500/50'
                      : 'from-blue-600/30 to-cyan-600/30 border-blue-500/50'
                  } border-2 rounded-xl p-6 backdrop-blur-sm relative`}
                >
                  {reward.limited && isAvailable && (
                    <div className="absolute top-3 right-3 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
                      LIMITED
                    </div>
                  )}

                  {!isAvailable && (
                    <div className="absolute top-3 right-3">
                      <Lock className="w-5 h-5 text-gray-500" />
                    </div>
                  )}

                  <div className="text-5xl mb-3">{reward.icon}</div>
                  
                  <h4 className="mb-1">{reward.name}</h4>
                  <p className="text-sm text-gray-300 mb-4">{reward.description}</p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Star className="w-4 h-4 text-yellow-400" />
                      <span className="text-yellow-300">{reward.cost}</span>
                    </div>

                    {isAvailable && (
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        disabled={!canAfford}
                        className={`px-4 py-2 rounded-lg ${
                          canAfford
                            ? 'bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500'
                            : 'bg-gray-600 cursor-not-allowed opacity-50'
                        }`}
                      >
                        Redeem
                      </motion.button>
                    )}

                    {!isAvailable && (
                      <span className="text-sm text-gray-500">Locked</span>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>
      )}

      {/* Trophy Case */}
      {selectedTab === 'trophies' && (
        <section>
          <h3 className="mb-4">Your Achievements</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {badges.map((badge) => (
              <motion.div
                key={badge.id}
                whileHover={{ scale: 1.02 }}
                className={`bg-gradient-to-br ${
                  badge.earned
                    ? 'from-yellow-600/30 to-orange-600/30 border-yellow-500/50'
                    : 'from-gray-700/30 to-gray-800/30 border-gray-600/50'
                } border-2 rounded-xl p-6 backdrop-blur-sm relative`}
              >
                {badge.earned && (
                  <div className="absolute top-3 right-3">
                    <Crown className="w-5 h-5 text-yellow-400" />
                  </div>
                )}

                <div className="flex items-start gap-4">
                  <div
                    className={`text-5xl ${
                      badge.earned ? 'grayscale-0' : 'grayscale opacity-30'
                    }`}
                  >
                    {badge.icon}
                  </div>

                  <div className="flex-1">
                    <h4 className="mb-1">{badge.name}</h4>
                    <p className="text-sm text-gray-300 mb-2">{badge.description}</p>

                    {badge.earned && badge.date && (
                      <div className="flex items-center gap-2 text-xs text-yellow-300">
                        <Zap className="w-3 h-3" />
                        <span>Earned on {badge.date}</span>
                      </div>
                    )}

                    {!badge.earned && (
                      <p className="text-xs text-gray-500">Not yet earned</p>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Achievement Progress */}
          <div className="mt-6 bg-gradient-to-br from-purple-600/30 to-indigo-600/30 border-2 border-purple-500/50 rounded-xl p-6 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-3">
              <h4>Achievement Progress</h4>
              <span className="text-2xl">{badges.filter(b => b.earned).length}/{badges.length}</span>
            </div>
            
            <div className="w-full h-4 bg-black/40 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${(badges.filter(b => b.earned).length / badges.length) * 100}%` }}
                className="h-full bg-gradient-to-r from-yellow-500 to-orange-500"
              />
            </div>

            <p className="text-sm text-gray-300 mt-2">
              {badges.length - badges.filter(b => b.earned).length} more to unlock!
            </p>
          </div>
        </section>
      )}
    </div>
  );
}