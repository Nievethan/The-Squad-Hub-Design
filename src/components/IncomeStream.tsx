import { useState } from 'react';
import { motion } from 'motion/react';
import { DndContext, DragEndEvent, useDraggable, useDroppable } from '@dnd-kit/core';
import { Calendar, DollarSign, AlertTriangle, TrendingUp } from 'lucide-react';

interface IncomeEvent {
  id: string;
  name: string;
  amount: number;
  date: string;
  month: string;
  icon: string;
}

interface BudgetBucket {
  id: string;
  name: string;
  allocated: number;
  needed: number;
  icon: string;
  color: string;
}

function DraggableCoin({ id, amount }: { id: string; amount: number }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: id,
  });

  const style = transform
    ? {
        transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
        opacity: isDragging ? 0.5 : 1,
      }
    : undefined;

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      whileHover={{ scale: 1.1 }}
      className="bg-gradient-to-br from-yellow-400 to-orange-500 w-16 h-16 rounded-full flex items-center justify-center cursor-grab active:cursor-grabbing border-4 border-yellow-300 shadow-lg"
    >
      <span className="text-sm">${amount}</span>
    </motion.div>
  );
}

function DroppableBucket({ bucket, onWarning }: { bucket: BudgetBucket; onWarning: boolean }) {
  const { setNodeRef, isOver } = useDroppable({
    id: bucket.id,
  });

  const percentFilled = (bucket.allocated / bucket.needed) * 100;
  const isOverfilled = bucket.allocated > bucket.needed;
  const isUnderfilled = bucket.allocated < bucket.needed;

  return (
    <div
      ref={setNodeRef}
      className={`bg-gradient-to-br ${bucket.color} border-4 rounded-2xl p-6 transition-all ${
        isOver ? 'border-yellow-400 scale-105' : 'border-white/20'
      } ${onWarning && bucket.id === 'rent' ? 'animate-shake' : ''}`}
    >
      <div className="flex items-center gap-3 mb-4">
        <span className="text-4xl">{bucket.icon}</span>
        <div className="flex-1">
          <h4 className="mb-1">{bucket.name}</h4>
          <p className="text-sm text-gray-300">
            ${bucket.allocated} / ${bucket.needed}
          </p>
        </div>
        {isUnderfilled && (
          <AlertTriangle className="w-6 h-6 text-red-400" />
        )}
      </div>

      {/* Fill Indicator */}
      <div className="relative w-full h-32 bg-black/40 rounded-xl overflow-hidden border-2 border-white/20">
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: `${Math.min(percentFilled, 100)}%` }}
          className={`absolute bottom-0 left-0 w-full ${
            isOverfilled
              ? 'bg-gradient-to-t from-red-500 to-red-400'
              : percentFilled >= 100
              ? 'bg-gradient-to-t from-green-500 to-green-400'
              : 'bg-gradient-to-t from-blue-500 to-cyan-400'
          } flex items-center justify-center`}
        >
          <span className="text-2xl">
            {bucket.allocated > 0 && `$${bucket.allocated}`}
          </span>
        </motion.div>

        {bucket.allocated === 0 && (
          <div className="absolute inset-0 flex items-center justify-center text-gray-500">
            <span>Drag coins here</span>
          </div>
        )}
      </div>

      {isOverfilled && (
        <p className="text-xs text-red-400 mt-2 text-center">
          ⚠️ Over-allocated!
        </p>
      )}
    </div>
  );
}

export function IncomeStream() {
  const [incomeEvents] = useState<IncomeEvent[]>([
    { id: '1', name: 'OSAP', amount: 3500, date: 'Sep 15', month: 'September', icon: '🎓' },
    { id: '2', name: 'Part-time Job', amount: 800, date: 'Sep 30', month: 'September', icon: '💼' },
    { id: '3', name: 'Grant', amount: 1200, date: 'Oct 5', month: 'October', icon: '🏆' },
    { id: '4', name: 'Part-time Job', amount: 800, date: 'Oct 31', month: 'October', icon: '💼' },
    { id: '5', name: 'Parental Support', amount: 500, date: 'Nov 1', month: 'November', icon: '👨‍👩‍👧' },
    { id: '6', name: 'Part-time Job', amount: 800, date: 'Nov 30', month: 'November', icon: '💼' },
  ]);

  const [buckets, setBuckets] = useState<BudgetBucket[]>([
    { id: 'rent', name: 'Rent', allocated: 0, needed: 800, icon: '🏠', color: 'from-purple-600/30 to-purple-700/30' },
    { id: 'food', name: 'Food', allocated: 0, needed: 400, icon: '🍕', color: 'from-green-600/30 to-green-700/30' },
    { id: 'fun', name: 'Fun', allocated: 0, needed: 200, icon: '🎮', color: 'from-pink-600/30 to-pink-700/30' },
  ]);

  const [availableCoins, setAvailableCoins] = useState<Array<{ id: string; amount: number }>>([
    { id: 'coin-1', amount: 100 },
    { id: 'coin-2', amount: 100 },
    { id: 'coin-3', amount: 100 },
    { id: 'coin-4', amount: 100 },
    { id: 'coin-5', amount: 100 },
    { id: 'coin-6', amount: 100 },
    { id: 'coin-7', amount: 100 },
    { id: 'coin-8', amount: 100 },
  ]);

  const [showWarning, setShowWarning] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState('November');

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over) {
      const coinAmount = availableCoins.find(c => c.id === active.id)?.amount || 100;
      const bucket = buckets.find(b => b.id === over.id);

      if (bucket) {
        setBuckets(prev =>
          prev.map(b =>
            b.id === over.id ? { ...b, allocated: b.allocated + coinAmount } : b
          )
        );

        setAvailableCoins(prev => prev.filter(c => c.id !== active.id));

        // Check if fun bucket is overfilled and rent is underfilled
        const updatedBuckets = buckets.map(b =>
          b.id === over.id ? { ...b, allocated: b.allocated + coinAmount } : b
        );
        const funBucket = updatedBuckets.find(b => b.id === 'fun');
        const rentBucket = updatedBuckets.find(b => b.id === 'rent');

        if (
          funBucket &&
          rentBucket &&
          funBucket.allocated > funBucket.needed &&
          rentBucket.allocated < rentBucket.needed
        ) {
          setShowWarning(true);
          setTimeout(() => setShowWarning(false), 2000);
        }
      }
    }
  };

  const resetBudget = () => {
    setBuckets(prev => prev.map(b => ({ ...b, allocated: 0 })));
    setAvailableCoins([
      { id: 'coin-1', amount: 100 },
      { id: 'coin-2', amount: 100 },
      { id: 'coin-3', amount: 100 },
      { id: 'coin-4', amount: 100 },
      { id: 'coin-5', amount: 100 },
      { id: 'coin-6', amount: 100 },
      { id: 'coin-7', amount: 100 },
      { id: 'coin-8', amount: 100 },
    ]);
    setShowWarning(false);
  };

  const currentMonthEvents = incomeEvents.filter(e => e.month === selectedMonth);
  const totalIncome = currentMonthEvents.reduce((sum, e) => sum + e.amount, 0);
  const totalAllocated = buckets.reduce((sum, b) => sum + b.allocated, 0);
  const totalNeeded = buckets.reduce((sum, b) => sum + b.needed, 0);

  return (
    <div className="space-y-6">
      {/* Month Selector */}
      <section>
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="w-6 h-6 text-cyan-400" />
          <h2>Semester Timeline</h2>
        </div>

        <div className="flex gap-2 overflow-x-auto pb-2">
          {['September', 'October', 'November', 'December'].map((month) => (
            <button
              key={month}
              onClick={() => setSelectedMonth(month)}
              className={`px-6 py-3 rounded-xl whitespace-nowrap transition-all ${
                selectedMonth === month
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600'
                  : 'bg-white/10 hover:bg-white/20'
              }`}
            >
              {month}
            </button>
          ))}
        </div>
      </section>

      {/* Income Timeline for Selected Month */}
      <section className="bg-gradient-to-br from-cyan-600/30 to-blue-600/30 border-2 border-cyan-500/50 rounded-xl p-6 backdrop-blur-sm">
        <div className="flex items-center justify-between mb-6">
          <h3>Supply Drops - {selectedMonth}</h3>
          <div className="flex items-center gap-2 bg-green-500/20 px-4 py-2 rounded-full border border-green-500/50">
            <TrendingUp className="w-4 h-4 text-green-400" />
            <span className="text-green-300">${totalIncome.toLocaleString()}</span>
          </div>
        </div>

        <div className="space-y-4">
          {currentMonthEvents.map((event) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-gradient-to-r from-green-600/30 to-emerald-600/30 border-2 border-green-500/50 rounded-xl p-4 flex items-center gap-4"
            >
              <span className="text-4xl">{event.icon}</span>
              <div className="flex-1">
                <h4>{event.name}</h4>
                <p className="text-sm text-gray-300">{event.date}</p>
              </div>
              <div className="text-right">
                <p className="text-2xl text-green-300">+${event.amount}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Resource Allocation */}
      <section>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3>Resource Allocation</h3>
            <p className="text-sm text-gray-300">
              Drag coins into buckets to allocate your income
            </p>
          </div>
          <button
            onClick={resetBudget}
            className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition-colors"
          >
            Reset
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-white/10 rounded-lg p-4 text-center">
            <p className="text-sm text-gray-300 mb-1">Available</p>
            <p className="text-2xl text-yellow-400">${totalIncome - totalAllocated}</p>
          </div>
          <div className="bg-white/10 rounded-lg p-4 text-center">
            <p className="text-sm text-gray-300 mb-1">Allocated</p>
            <p className="text-2xl text-blue-400">${totalAllocated}</p>
          </div>
          <div className="bg-white/10 rounded-lg p-4 text-center">
            <p className="text-sm text-gray-300 mb-1">Required</p>
            <p className="text-2xl text-purple-400">${totalNeeded}</p>
          </div>
        </div>

        <DndContext onDragEnd={handleDragEnd}>
          {/* Available Coins */}
          <div className="bg-gradient-to-br from-yellow-600/20 to-orange-600/20 border-2 border-yellow-500/50 rounded-xl p-6 mb-6">
            <div className="flex items-center gap-2 mb-4">
              <DollarSign className="w-5 h-5 text-yellow-400" />
              <h4>Available Coins</h4>
            </div>
            
            <div className="flex flex-wrap gap-3 min-h-[80px]">
              {availableCoins.length > 0 ? (
                availableCoins.map((coin) => (
                  <DraggableCoin key={coin.id} id={coin.id} amount={coin.amount} />
                ))
              ) : (
                <p className="text-gray-400 text-center w-full py-4">
                  All coins allocated! Reset to start over.
                </p>
              )}
            </div>
          </div>

          {/* Budget Buckets */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {buckets.map((bucket) => (
              <DroppableBucket
                key={bucket.id}
                bucket={bucket}
                onWarning={showWarning}
              />
            ))}
          </div>
        </DndContext>

        {/* Warning Message */}
        {showWarning && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-6 bg-red-500/20 border-2 border-red-500/50 rounded-xl p-4 text-center"
          >
            <AlertTriangle className="w-8 h-8 text-red-400 mx-auto mb-2" />
            <p className="text-red-300">
              ⚠️ Warning: You're spending too much on Fun while Rent is underfunded!
            </p>
          </motion.div>
        )}

        {/* Success Message */}
        {totalAllocated === totalNeeded && availableCoins.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-6 bg-green-500/20 border-2 border-green-500/50 rounded-xl p-6 text-center"
          >
            <span className="text-6xl mb-3 block">🎉</span>
            <h3 className="mb-2">Perfect Allocation!</h3>
            <p className="text-green-300">You've allocated all your income responsibly!</p>
            <p className="text-sm text-green-400 mt-2">+200 XP Bonus</p>
          </motion.div>
        )}
      </section>

      {/* Predictive View */}
      <section className="bg-gradient-to-br from-indigo-600/30 to-purple-600/30 border-2 border-indigo-500/50 rounded-xl p-6 backdrop-blur-sm">
        <h3 className="mb-4">Upcoming Supply Drops</h3>
        
        <div className="relative">
          {/* Timeline */}
          <div className="absolute top-8 left-0 right-0 h-1 bg-white/20" />
          
          <div className="relative flex justify-between items-start">
            {incomeEvents.slice(0, 4).map((event, idx) => (
              <div key={event.id} className="flex flex-col items-center">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-full flex items-center justify-center text-2xl border-4 border-green-400 mb-2 relative z-10">
                  {event.icon}
                </div>
                <p className="text-xs text-gray-400 mb-1">{event.date}</p>
                <p className="text-sm">{event.name}</p>
                <p className="text-xs text-green-300">${event.amount}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}