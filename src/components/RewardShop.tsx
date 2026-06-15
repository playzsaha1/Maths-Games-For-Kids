import React, { useState } from 'react';
import { RewardItem } from '../types';
import { REWARD_ITEMS } from '../utils/rewardsData';
import { Coins, Sparkles, Check, Lock, Award, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface RewardShopProps {
  points: number;
  unlockedItemIds: string[];
  onLockClick: (itemId: string, cost: number) => void;
}

export const RewardShop: React.FC<RewardShopProps> = ({
  points,
  unlockedItemIds,
  onLockClick
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'accessory' | 'background'>('all');
  const [justUnlocked, setJustUnlocked] = useState<string | null>(null);

  const filteredItems = REWARD_ITEMS.filter(item => {
    // Hide default items with cost 0 in store shelves to look cleaner
    if (item.cost === 0) return false;
    if (activeTab === 'all') return true;
    return item.category === activeTab;
  });

  const handlePurchase = (item: RewardItem) => {
    if (points < item.cost) return;
    onLockClick(item.id, item.cost);
    setJustUnlocked(item.name);
    setTimeout(() => setJustUnlocked(null), 3000);
  };

  const getRarityBadgeColor = (rarity: RewardItem['rarity']) => {
    switch (rarity) {
      case 'Legendary':
        return 'bg-rose-500/10 border-rose-500/30 text-rose-300';
      case 'Epic':
        return 'bg-purple-500/10 border-purple-500/30 text-purple-300';
      case 'Rare':
        return 'bg-blue-500/10 border-blue-500/30 text-blue-300';
      case 'Common':
      default:
        return 'bg-slate-500/10 border-slate-500/20 text-slate-300';
    }
  };

  return (
    <div className="flex flex-col gap-6 text-white p-2">
      {/* HEADER STATUS */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 p-5 rounded-3xl bg-slate-900/60 border border-slate-800 shadow-xl overflow-hidden relative">
        <div className="absolute right-0 top-0 -mr-6 -mt-6 w-32 h-32 rounded-full bg-amber-500/10 blur-xl pointer-events-none" />
        
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <span>🎒</span> Reward Depot & Lockers
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Exchange your earned math points for epic avatar accessories, digital companions, and customized scenes!
          </p>
        </div>

        {/* Math Points Purse */}
        <div className="flex items-center gap-3 bg-slate-950/80 border border-amber-500/30 rounded-2xl py-2.5 px-5 select-none shrink-0 scale-102">
          <Coins className="w-6 h-6 text-yellow-400 animate-bounce" />
          <div>
            <p className="text-[10px] text-slate-400 font-mono uppercase tracking-wider font-bold">Your Balance</p>
            <p className="text-xl font-extrabold text-yellow-400 font-mono tracking-wide">{points} pts</p>
          </div>
        </div>
      </div>

      {/* FILTER CONTROL TABBAR */}
      <div className="flex items-center gap-2 border-b border-slate-800/80 pb-3">
        {(['all', 'accessory', 'background'] as const).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-1.5 rounded-xl text-xs font-bold capitalize transition-all ${
              activeTab === tab
                ? 'bg-sky-500 text-slate-950 shadow-md'
                : 'bg-slate-800/40 border border-slate-800 hover:bg-slate-800/70 text-slate-300'
            }`}
          >
            {tab === 'all' ? 'All Rewards' : tab === 'accessory' ? 'Accessories' : 'Backgrounds'}
          </button>
        ))}
      </div>

      {/* PURCHASE NOTIFIER POPUP */}
      <AnimatePresence>
        {justUnlocked && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="p-4 bg-emerald-500/20 border-2 border-emerald-400/80 text-emerald-200 rounded-2xl flex items-center gap-3 shadow-xl"
          >
            <Sparkles className="w-5 h-5 text-yellow-400 fill-yellow-400 shrink-0" />
            <div>
              <p className="font-bold text-sm">Amazing Unlock! 🎉</p>
              <p className="text-xs text-slate-200">You successfully unlocked <strong>{justUnlocked}</strong>! Try equipping it in your Wardrobe tab!</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ITEMS STORE SHELF GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map(item => {
          const isUnlocked = unlockedItemIds.includes(item.id);
          const canAfford = points >= item.cost;
          const isBackground = item.category === 'background';

          return (
            <div
              key={item.id}
              className={`flex flex-col rounded-2xl p-5 border transition-all duration-200 bg-slate-900/40 relative overflow-hidden group ${
                isUnlocked
                  ? 'border-emerald-500/20 shadow-lg shadow-emerald-500/5'
                  : 'border-slate-800'
              }`}
            >
              {/* Rarity and cost panel */}
              <div className="flex items-center justify-between mb-4">
                <span className={`px-2 py-0.5 text-[10px] uppercase tracking-wider font-extrabold rounded-full border ${getRarityBadgeColor(item.rarity)}`}>
                  {item.rarity}
                </span>

                <div className="flex items-center gap-1 text-[11px] font-mono select-none">
                  {isUnlocked ? (
                    <span className="flex items-center gap-0.5 text-emerald-400 font-extrabold bg-emerald-500/10 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                      <ShieldCheck className="w-3.5 h-3.5" /> Unlocked
                    </span>
                  ) : (
                    <span className={`flex items-center gap-1 font-extrabold px-2.5 py-0.5 rounded-full text-yellow-400 bg-yellow-500/10 border border-yellow-500/20`}>
                      🎁 {item.cost} pts
                    </span>
                  )}
                </div>
              </div>

              {/* Graphic container wrapper */}
              <div
                className="w-full aspect-video rounded-xl mb-4 flex items-center justify-center text-4xl shadow relative overflow-hidden group-hover:scale-[1.02] transition-transform"
                style={{
                  backgroundColor: isBackground ? item.previewColor || '#475569' : '#0F172A',
                  backgroundImage: !isBackground ? 'radial-gradient(ellipse at center, #1E293B, #0F172A)' : 'none'
                }}
              >
                <div className="text-4xl filter drop-shadow-md select-none transform group-hover:scale-110 transition-transform">{item.icon}</div>
                
                {/* Background layout decor bits */}
                {isBackground && (
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
                )}
              </div>

              {/* Details & description text */}
              <h4 className="text-base font-bold text-white mb-1 tracking-tight group-hover:text-amber-300 transition-colors">{item.name}</h4>
              <p className="text-xs text-slate-400 font-medium leading-relaxed mb-6 flex-1">{item.description}</p>

              {/* Action Button trigger */}
              {isUnlocked ? (
                <button
                  disabled
                  className="w-full py-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 font-bold text-xs rounded-xl flex items-center justify-center gap-1"
                >
                  <Check className="w-4 h-4 text-emerald-400" /> Equipped / Unlocked
                </button>
              ) : (
                <button
                  onClick={() => handlePurchase(item)}
                  disabled={!canAfford}
                  className={`w-full py-2.5 rounded-xl font-bold text-xs shadow-md transition-all select-none ${
                    canAfford
                      ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold cursor-pointer active:scale-95'
                      : 'bg-slate-800 text-slate-500 border border-slate-900 cursor-not-allowed opacity-50'
                  }`}
                >
                  {canAfford ? 'Buy & Unlock Asset' : 'Need More Math Points!'}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
