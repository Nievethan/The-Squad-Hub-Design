import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from 'recharts';
import { CheckCircle, XCircle, Camera, DollarSign, Users } from 'lucide-react';

interface Bill {
  id: string;
  name: string;
  amount: number;
  dueDate: string;
  status: 'pending' | 'approved' | 'contested';
  paidBy: string[];
}

interface Roommate {
  name: string;
  avatar: string;
  owes: number;
  color: string;
}

interface RoommateHQProps {
  addXP: (amount: number) => void;
  hasNotification: boolean;
  setHasNotification: (value: boolean) => void;
}

export function RoommateHQ({ addXP, hasNotification, setHasNotification }: RoommateHQProps) {
  const [bills, setBills] = useState<Bill[]>([
    { id: '1', name: 'Rent', amount: 2400, dueDate: 'Dec 1', status: 'approved', paidBy: ['You', 'Alex', 'Sam'] },
    { id: '2', name: 'Internet', amount: 80, dueDate: 'Dec 5', status: 'pending', paidBy: [] },
    { id: '3', name: 'Groceries', amount: 156, dueDate: 'Nov 28', status: 'approved', paidBy: ['You', 'Alex', 'Sam'] }
  ]);

  const [roommates] = useState<Roommate[]>([
    { name: 'You', avatar: '👤', owes: 0, color: '#3B82F6' },
    { name: 'Alex', avatar: '🦊', owes: 26.67, color: '#10B981' },
    { name: 'Sam', avatar: '🐼', owes: 26.67, color: '#F59E0B' }
  ]);

  const [showQuickSplit, setShowQuickSplit] = useState(false);
  const [showSettlement, setShowSettlement] = useState(false);
  const [streak, setStreak] = useState(3);
  const [swipedBills, setSwipedBills] = useState<Set<string>>(new Set());

  const pieData = roommates.map(rm => ({
    name: rm.name,
    value: rm.owes > 0 ? rm.owes : 1,
    color: rm.color
  }));

  const handleSwipe = (billId: string, direction: 'approve' | 'contest') => {
    setSwipedBills(prev => new Set(prev).add(billId));
    
    setTimeout(() => {
      setBills(prev =>
        prev.map(bill =>
          bill.id === billId
            ? { ...bill, status: direction === 'approve' ? 'approved' : 'contested' }
            : bill
        )
      );
      
      if (direction === 'approve') {
        addXP(50);
      }
      
      setSwipedBills(prev => {
        const next = new Set(prev);
        next.delete(billId);
        return next;
      });
    }, 300);
  };

  const handleQuickSplit = () => {
    setShowQuickSplit(false);
    addXP(100);
    setHasNotification(false);
    // Simulate approving the pending bill
    setBills(prev =>
      prev.map(bill =>
        bill.status === 'pending' ? { ...bill, status: 'approved', paidBy: ['You', 'Alex', 'Sam'] } : bill
      )
    );
  };

  const handleSettleUp = () => {
    setShowSettlement(true);
    addXP(500);
    setStreak(prev => prev + 1);
  };

  const totalOwed = roommates.reduce((sum, rm) => sum + rm.owes, 0);
  const squadStatus = totalOwed === 0 ? 'all-good' : 'settlement-needed';

  return (
    <div className="space-y-6">
      {/* Header with Status */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="mb-2">Roommate HQ</h2>
          <div className="flex items-center gap-2">
            {squadStatus === 'all-good' ? (
              <span className="bg-green-500/20 text-green-300 px-4 py-1 rounded-full border border-green-500/50 flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                Squad Status: All Good
              </span>
            ) : (
              <span className="bg-orange-500/20 text-orange-300 px-4 py-1 rounded-full border border-orange-500/50 flex items-center gap-2">
                <Users className="w-4 h-4" />
                Settlement Needed
              </span>
            )}
          </div>
        </div>

        {/* Streak Counter */}
        <div className="bg-gradient-to-r from-purple-600/30 to-pink-600/30 border-2 border-purple-500/50 rounded-xl p-4 text-center">
          <p className="text-sm text-gray-300 mb-1">On-Time Rent Streak</p>
          <p className="text-3xl">🔥 {streak}</p>
          <p className="text-xs text-purple-300 mt-1">+500 XP per month</p>
        </div>
      </div>

      {/* Pizza Pie Chart */}
      <section className="bg-gradient-to-br from-blue-600/30 to-cyan-600/30 border-2 border-blue-500/50 rounded-xl p-6 backdrop-blur-sm">
        <h3 className="mb-4">Who Owes What</h3>
        
        <div className="flex items-center justify-between gap-6">
          <div className="flex-1">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => value > 1 ? `$${value.toFixed(2)}` : ''}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="flex-1 space-y-3">
            {roommates.map((rm, idx) => (
              <div
                key={idx}
                className="bg-white/10 rounded-lg p-3 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{rm.avatar}</span>
                  <span>{rm.name}</span>
                </div>
                <span className={rm.owes > 0 ? 'text-orange-300' : 'text-green-300'}>
                  {rm.owes > 0 ? `Owes $${rm.owes.toFixed(2)}` : 'Settled ✓'}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bill Feed */}
      <section>
        <h3 className="mb-4">Bill Feed</h3>
        <div className="space-y-3">
          {bills.map((bill) => {
            const isSwiping = swipedBills.has(bill.id);
            
            return (
              <motion.div
                key={bill.id}
                drag={bill.status === 'pending' ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                onDragEnd={(e, info) => {
                  if (info.offset.x > 100) {
                    handleSwipe(bill.id, 'approve');
                  } else if (info.offset.x < -100) {
                    handleSwipe(bill.id, 'contest');
                  }
                }}
                animate={isSwiping ? { opacity: 0, scale: 0.8 } : { opacity: 1, scale: 1 }}
                className={`bg-gradient-to-r ${
                  bill.status === 'approved'
                    ? 'from-green-600/30 to-emerald-600/30 border-green-500/50'
                    : bill.status === 'contested'
                    ? 'from-red-600/30 to-orange-600/30 border-red-500/50'
                    : 'from-purple-600/30 to-blue-600/30 border-purple-500/50'
                } border-2 rounded-xl p-4 backdrop-blur-sm ${
                  bill.status === 'pending' ? 'cursor-grab active:cursor-grabbing' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="mb-1">{bill.name}</h4>
                    <p className="text-sm text-gray-300">Due: {bill.dueDate}</p>
                    {bill.paidBy.length > 0 && (
                      <p className="text-xs text-gray-400 mt-1">Split between: {bill.paidBy.join(', ')}</p>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-4">
                    <p className="text-2xl">${bill.amount}</p>
                    
                    {bill.status === 'approved' && (
                      <CheckCircle className="w-6 h-6 text-green-400" />
                    )}
                    {bill.status === 'contested' && (
                      <XCircle className="w-6 h-6 text-red-400" />
                    )}
                    {bill.status === 'pending' && (
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleSwipe(bill.id, 'approve')}
                          className="bg-green-500/20 p-2 rounded-lg hover:bg-green-500/40 transition-colors"
                        >
                          <CheckCircle className="w-5 h-5 text-green-400" />
                        </button>
                        <button
                          onClick={() => handleSwipe(bill.id, 'contest')}
                          className="bg-red-500/20 p-2 rounded-lg hover:bg-red-500/40 transition-colors"
                        >
                          <XCircle className="w-5 h-5 text-red-400" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
                
                {bill.status === 'pending' && (
                  <p className="text-xs text-gray-400 mt-2 text-center">
                    ← Swipe left to contest • Swipe right to approve →
                  </p>
                )}
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Action Buttons */}
      <div className="flex gap-4">
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowQuickSplit(true)}
          className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-4 rounded-xl flex items-center justify-center gap-2"
        >
          <Camera className="w-5 h-5" />
          Quick Split
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleSettleUp}
          disabled={totalOwed === 0}
          className="flex-1 bg-gradient-to-r from-orange-600 to-pink-600 px-6 py-4 rounded-xl flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <DollarSign className="w-5 h-5" />
          Settle Up
        </motion.button>
      </div>

      {/* Quick Split Modal */}
      <AnimatePresence>
        {showQuickSplit && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-6"
            onClick={() => setShowQuickSplit(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-gradient-to-br from-purple-900 to-blue-900 border-2 border-purple-500/50 rounded-2xl p-8 max-w-md w-full"
            >
              <h3 className="mb-4">Quick Split</h3>
              
              <div className="bg-white/10 rounded-xl p-6 mb-6 text-center">
                <Camera className="w-16 h-16 mx-auto mb-3 text-gray-400" />
                <p className="text-gray-300">Snap a photo of your receipt</p>
                <p className="text-sm text-gray-400 mt-2">AI will auto-scan items and assign costs</p>
              </div>

              <div className="space-y-3 mb-6">
                <p className="text-sm text-gray-300">Tap roommates to assign items:</p>
                <div className="flex gap-3 justify-center">
                  {roommates.map((rm, idx) => (
                    <button
                      key={idx}
                      className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center text-2xl hover:scale-110 transition-transform"
                    >
                      {rm.avatar}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowQuickSplit(false)}
                  className="flex-1 bg-white/10 px-4 py-3 rounded-xl hover:bg-white/20 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleQuickSplit}
                  className="flex-1 bg-gradient-to-r from-purple-600 to-blue-600 px-4 py-3 rounded-xl"
                >
                  Split Bill
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Settlement Modal */}
      <AnimatePresence>
        {showSettlement && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-6"
            onClick={() => setShowSettlement(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-gradient-to-br from-green-900 to-emerald-900 border-2 border-green-500/50 rounded-2xl p-8 max-w-md w-full"
            >
              <h3 className="mb-4">Settlement Plan</h3>
              
              <div className="bg-white/10 rounded-xl p-6 mb-6 space-y-3">
                <div className="flex items-center justify-between">
                  <span>🦊 Alex pays 👤 You</span>
                  <span className="text-green-300">$26.67</span>
                </div>
                <div className="flex items-center justify-between">
                  <span>🐼 Sam pays 👤 You</span>
                  <span className="text-green-300">$26.67</span>
                </div>
              </div>

              <div className="bg-yellow-500/20 border border-yellow-500/50 rounded-xl p-4 mb-6">
                <p className="text-sm text-yellow-300">🎉 Streak Maintained! +500 XP</p>
              </div>

              <button
                onClick={() => setShowSettlement(false)}
                className="w-full bg-gradient-to-r from-green-600 to-emerald-600 px-4 py-3 rounded-xl"
              >
                Done
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}