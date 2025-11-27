import { useState } from 'react';
import { motion } from 'motion/react';
import { Zap, FileCheck, Target, Crown, Users as UsersIcon } from 'lucide-react';

interface Quest {
  id: string;
  title: string;
  description: string;
  reward: number;
  completed: boolean;
  icon: JSX.Element;
}

interface QuestBoardProps {
  userXP: number;
  addXP: (amount: number) => void;
}

export function QuestBoard({ userXP, addXP }: QuestBoardProps) {
  const [dailyQuests, setDailyQuests] = useState<Quest[]>([
    {
      id: '1',
      title: 'The Zero-Spend Day',
      description: "Don't spend discretionary money today",
      reward: 100,
      completed: false,
      icon: <Target className="w-6 h-6" />
    },
    {
      id: '2',
      title: 'The 5-Minute Audit',
      description: 'Categorize 3 uncategorized transactions',
      reward: 50,
      completed: false,
      icon: <FileCheck className="w-6 h-6" />
    },
    {
      id: '3',
      title: 'Squad Sync',
      description: 'Check in with your roommates about shared bills',
      reward: 75,
      completed: false,
      icon: <UsersIcon className="w-6 h-6" />
    }
  ]);

  const [bossHealth, setBossHealth] = useState(65);
  const [showLeaderboard, setShowLeaderboard] = useState(false);

  const completeQuest = (questId: string) => {
    const quest = dailyQuests.find(q => q.id === questId);
    if (quest && !quest.completed) {
      addXP(quest.reward);
      setDailyQuests(prev =>
        prev.map(q => (q.id === questId ? { ...q, completed: true } : q))
      );
    }
  };

  const attackBoss = () => {
    if (bossHealth > 0) {
      setBossHealth(prev => Math.max(0, prev - 5));
      addXP(25);
    }
  };

  const leaderboardData = [
    { rank: 1, name: 'Alex', xp: 3200, avatar: '🦊' },
    { rank: 2, name: 'You', xp: userXP, avatar: '👤' },
    { rank: 3, name: 'Sam', xp: 2100, avatar: '🐼' },
    { rank: 4, name: 'Jordan', xp: 1850, avatar: '🦁' },
    { rank: 5, name: 'Casey', xp: 1600, avatar: '🐸' }
  ];

  return (
    <div className="space-y-6">
      {/* Daily Quests */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <Zap className="w-6 h-6 text-yellow-400" />
          <h2>Daily Quests</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {dailyQuests.map((quest) => (
            <motion.div
              key={quest.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={`bg-gradient-to-br ${
                quest.completed
                  ? 'from-green-600/30 to-emerald-700/30 border-green-500/50'
                  : 'from-purple-600/30 to-blue-600/30 border-purple-500/50'
              } border-2 rounded-xl p-6 cursor-pointer backdrop-blur-sm relative overflow-hidden`}
              onClick={() => !quest.completed && completeQuest(quest.id)}
            >
              {quest.completed && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute top-4 right-4 w-8 h-8 bg-green-500 rounded-full flex items-center justify-center"
                >
                  <span>✓</span>
                </motion.div>
              )}
              
              <div className="mb-3 text-yellow-400">
                {quest.icon}
              </div>
              
              <h3 className="mb-2">{quest.title}</h3>
              <p className="text-sm text-gray-300 mb-4">{quest.description}</p>
              
              <div className="flex items-center gap-2">
                <div className="bg-yellow-500/20 px-3 py-1 rounded-full border border-yellow-500/50">
                  <span className="text-sm text-yellow-300">+{quest.reward} Gold</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Boss Battle */}
      <section className="bg-gradient-to-br from-red-600/20 to-orange-600/20 border-2 border-red-500/50 rounded-xl p-8 backdrop-blur-sm">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Crown className="w-8 h-8 text-orange-400" />
            <div>
              <h2>Boss Battle: Tuition Monster</h2>
              <p className="text-sm text-gray-300">Monthly Goal - Every dollar saved deals damage!</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-400">Health</p>
            <p className="text-2xl">{bossHealth}%</p>
          </div>
        </div>

        {/* Boss Health Bar */}
        <div className="relative w-full h-12 bg-black/40 rounded-full overflow-hidden mb-4">
          <motion.div
            initial={{ width: '100%' }}
            animate={{ width: `${bossHealth}%` }}
            transition={{ duration: 0.5 }}
            className="absolute top-0 left-0 h-full bg-gradient-to-r from-red-500 to-orange-500 flex items-center justify-center"
          >
            <span className="text-sm">💀 Tuition Monster</span>
          </motion.div>
        </div>

        {/* Boss Visual */}
        <div className="flex items-center justify-between">
          <div className="text-8xl">
            {bossHealth > 50 ? '👹' : bossHealth > 20 ? '😰' : bossHealth > 0 ? '🤕' : '💀'}
          </div>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={attackBoss}
            disabled={bossHealth === 0}
            className="bg-gradient-to-r from-orange-500 to-red-500 px-6 py-3 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {bossHealth > 0 ? '⚔️ Attack! (Save $1)' : '🎉 Victory!'}
          </motion.button>
        </div>

        {bossHealth === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 bg-green-500/20 border border-green-500/50 rounded-lg p-4 text-center"
          >
            <p>🎊 Boss Defeated! You saved enough for tuition this month!</p>
            <p className="text-sm text-green-300 mt-1">+1000 XP Bonus</p>
          </motion.div>
        )}
      </section>

      {/* Leaderboard */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <h2>Squad Leaderboard</h2>
          <button
            onClick={() => setShowLeaderboard(!showLeaderboard)}
            className="text-sm text-purple-300 hover:text-purple-100"
          >
            {showLeaderboard ? 'Hide' : 'Show'}
          </button>
        </div>

        {showLeaderboard && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="bg-gradient-to-br from-indigo-600/30 to-purple-600/30 border-2 border-indigo-500/50 rounded-xl overflow-hidden backdrop-blur-sm"
          >
            {leaderboardData.map((player, index) => (
              <div
                key={index}
                className={`flex items-center justify-between p-4 border-b border-white/10 last:border-b-0 ${
                  player.name === 'You' ? 'bg-yellow-500/10' : ''
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    player.rank === 1 ? 'bg-yellow-500/30 border-2 border-yellow-400' :
                    player.rank === 2 ? 'bg-gray-400/30 border-2 border-gray-300' :
                    player.rank === 3 ? 'bg-orange-600/30 border-2 border-orange-500' :
                    'bg-white/10'
                  }`}>
                    <span className="text-sm">#{player.rank}</span>
                  </div>
                  <span className="text-2xl">{player.avatar}</span>
                  <span>{player.name}</span>
                </div>
                <div className="text-yellow-400">
                  {player.xp.toLocaleString()} XP
                </div>
              </div>
            ))}
          </motion.div>
        )}
      </section>
    </div>
  );
}