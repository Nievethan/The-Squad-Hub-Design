import { useState } from 'react';
import { RoommateHQ } from './components/RoommateHQ';
import { QuestBoard } from './components/QuestBoard';
import { RewardsProfile } from './components/RewardsProfile';
import { IncomeStream } from './components/IncomeStream';
import { Users, Target, Trophy, TrendingUp } from 'lucide-react';

type Page = 'quests' | 'roommates' | 'rewards' | 'income';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('quests');
  const [userXP, setUserXP] = useState(2450);
  const [userLevel, setUserLevel] = useState(5);
  const [hasNotification, setHasNotification] = useState(true);

  const addXP = (amount: number) => {
    setUserXP(prev => {
      const newXP = prev + amount;
      // Level up every 1000 XP
      if (Math.floor(newXP / 1000) > userLevel) {
        setUserLevel(Math.floor(newXP / 1000));
      }
      return newXP;
    });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'quests':
        return <QuestBoard userXP={userXP} addXP={addXP} />;
      case 'roommates':
        return <RoommateHQ addXP={addXP} hasNotification={hasNotification} setHasNotification={setHasNotification} />;
      case 'rewards':
        return <RewardsProfile userXP={userXP} userLevel={userLevel} />;
      case 'income':
        return <IncomeStream />;
      default:
        return <QuestBoard userXP={userXP} addXP={addXP} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 text-white flex">
      {/* Sidebar Navigation */}
      <aside className="w-72 bg-black/30 backdrop-blur-sm border-r border-white/10 flex flex-col">
        {/* Logo & User Info */}
        <div className="p-6 border-b border-white/10">
          <h1 className="text-3xl mb-4">Squad Hub</h1>
          
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center text-2xl border-4 border-purple-500">
              👤
            </div>
            <div className="flex-1">
              <p className="text-sm text-purple-300 mb-1">Level {userLevel} Budgeteer</p>
              <div className="bg-gradient-to-r from-yellow-500 to-orange-500 px-3 py-1 rounded-full inline-block">
                <p className="text-sm">{userXP.toLocaleString()} XP</p>
              </div>
            </div>
          </div>

          {/* XP Progress Bar */}
          <div className="space-y-1">
            <div className="flex justify-between text-xs text-gray-400">
              <span>Level {userLevel}</span>
              <span>Level {userLevel + 1}</span>
            </div>
            <div className="w-full h-2 bg-black/40 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-500"
                style={{ width: `${((userXP % 1000) / 1000) * 100}%` }}
              />
            </div>
            <p className="text-xs text-gray-400 text-center">{userXP % 1000}/1000 XP</p>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 p-4">
          <button
            onClick={() => setCurrentPage('quests')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-all ${
              currentPage === 'quests' 
                ? 'bg-gradient-to-r from-purple-600 to-blue-600 shadow-lg' 
                : 'hover:bg-white/10'
            }`}
          >
            <Target className="w-5 h-5" />
            <span>Quest Board</span>
          </button>
          
          <button
            onClick={() => setCurrentPage('roommates')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-all relative ${
              currentPage === 'roommates' 
                ? 'bg-gradient-to-r from-purple-600 to-blue-600 shadow-lg' 
                : 'hover:bg-white/10'
            }`}
          >
            {hasNotification && (
              <span className="absolute top-2 right-2 w-3 h-3 bg-orange-500 rounded-full animate-pulse" />
            )}
            <Users className="w-5 h-5" />
            <span>Roommate HQ</span>
          </button>
          
          <button
            onClick={() => setCurrentPage('income')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-all ${
              currentPage === 'income' 
                ? 'bg-gradient-to-r from-purple-600 to-blue-600 shadow-lg' 
                : 'hover:bg-white/10'
            }`}
          >
            <TrendingUp className="w-5 h-5" />
            <span>Income Stream</span>
          </button>
          
          <button
            onClick={() => setCurrentPage('rewards')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-all ${
              currentPage === 'rewards' 
                ? 'bg-gradient-to-r from-purple-600 to-blue-600 shadow-lg' 
                : 'hover:bg-white/10'
            }`}
          >
            <Trophy className="w-5 h-5" />
            <span>Rewards</span>
          </button>
        </nav>

        {/* Footer Stats */}
        <div className="p-4 border-t border-white/10 space-y-2">
          <div className="bg-white/5 rounded-lg p-3">
            <p className="text-xs text-gray-400 mb-1">Today's Progress</p>
            <div className="flex items-center justify-between">
              <span className="text-sm">Daily Quests</span>
              <span className="text-sm text-green-400">0/3</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 overflow-auto">
        <div className="max-w-7xl mx-auto p-8">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}