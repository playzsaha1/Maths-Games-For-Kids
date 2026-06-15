import React, { useState } from 'react';
import { GameStats, Achievement } from '../types';
import { ACHIEVEMENTS, LEVEL_TITLES, getUnlockedTitles } from '../utils/rewardsData';
import { motion } from 'motion/react';
import { Award, Trophy, Zap, Clock, ThumbsUp, Sparkles, User, BadgeAlert } from 'lucide-react';

interface MainDashboardProps {
  stats: GameStats;
  achievements: Achievement[];
  userName: string;
  onUpdateUserName: (name: string) => void;
  onUpdateTitle: (title: string) => void;
}

export const MainDashboard: React.FC<MainDashboardProps> = ({
  stats,
  achievements,
  userName,
  onUpdateUserName,
  onUpdateTitle
}) => {
  const [isEditingName, setIsEditingName] = useState(false);
  const [editedName, setEditedName] = useState(userName);

  // Experience calculations to next level
  const pointsForNextLevel = 250;
  const currentExp = stats.lifetimePoints % pointsForNextLevel;
  const expPercent = Math.min(100, Math.floor((currentExp / pointsForNextLevel) * 100));

  const unlockedTitlesList = getUnlockedTitles(stats.level);

  const saveName = () => {
    if (!editedName.trim()) return;
    onUpdateUserName(editedName.trim());
    setIsEditingName(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-white p-2">
      {/* LEFT PORTION: STUDENT IDENTITY PROFILE */}
      <div className="lg:col-span-4 flex flex-col gap-6">
        {/* Profile Details */}
        <div className="bg-slate-900/60 p-6 rounded-2xl border border-slate-800 shadow-xl overflow-hidden relative">
          <div className="absolute right-0 top-0 -mr-6 -mt-6 w-24 h-24 rounded-full bg-cyan-500/15 blur-xl pointer-events-none" />

          <div className="flex flex-col items-center text-center">
            {/* Avatar Placeholder badge */}
            <div className="w-16 h-16 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center mb-4 shadow">
              <User className="w-8 h-8 text-sky-400" />
            </div>

            {/* Editable Name panel */}
            {isEditingName ? (
              <div className="flex flex-col items-center gap-2 mt-1">
                <input
                  type="text"
                  maxLength={16}
                  value={editedName}
                  onChange={(e) => setEditedName(e.target.value)}
                  className="bg-slate-950 border border-slate-700 px-3 py-1.5 rounded-lg text-sm font-bold text-center focus:outline-none focus:ring-2 focus:ring-sky-500 text-white"
                />
                <div className="flex gap-1">
                  <button
                    onClick={saveName}
                    className="px-2.5 py-1 bg-sky-500 hover:bg-sky-450 rounded text-xs text-slate-950 font-bold"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => {
                      setEditedName(userName);
                      setIsEditingName(false);
                    }}
                    className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 rounded text-xs text-slate-350"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  {userName}
                  <button
                    onClick={() => setIsEditingName(true)}
                    className="text-xs text-slate-500 hover:text-sky-400 font-mono"
                  >
                    ✏️
                  </button>
                </h3>
              </div>
            )}

            {/* Student Rank Title Selector */}
            <div className="mt-2 text-center">
              <p className="text-[10px] text-slate-400 font-mono uppercase tracking-wider font-bold">ACTIVE TITLE</p>
              <select
                value={stats.selectedTitle || 'Number Novice'}
                onChange={(e) => onUpdateTitle(e.target.value)}
                className="mt-1 bg-slate-950/80 border border-slate-800/80 rounded px-2 py-1 text-xs font-semibold text-emerald-400 accent-emerald-500 outline-none"
              >
                {unlockedTitlesList.map(title => (
                  <option key={title} value={title} className="bg-slate-950 text-white">
                    🏆 {title}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Level Progress bar */}
          <div className="mt-8 pt-6 border-t border-slate-800/60">
            <div className="flex justify-between items-center mb-1.5 text-xs font-mono font-semibold">
              <span className="text-slate-400">Classroom Level {stats.level}</span>
              <span className="text-slate-300">{currentExp} / {pointsForNextLevel} XP</span>
            </div>
            {/* ProgressBar */}
            <div className="w-full bg-slate-950 h-3 rounded-full overflow-hidden border border-slate-800 relative">
              <div
                className="bg-sky-500 h-full rounded-full transition-all duration-300 shadow-md shadow-sky-500/20"
                style={{ width: `${expPercent}%` }}
              />
            </div>
            <p className="text-[10px] text-slate-400 mt-2 text-center font-medium">
              Earn {pointsForNextLevel - currentExp} more points to climb to Level {stats.level + 1}!
            </p>
          </div>
        </div>

        {/* STATS BENTO PANEL */}
        <div className="bg-slate-900/60 p-5 rounded-2xl border border-slate-800 shadow-xl">
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-1.5">
            <Trophy className="w-4 h-4 text-amber-400" />
            Classroom Statistics
          </h3>

          <div className="flex flex-col gap-3 font-mono text-xs">
            <div className="flex justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-slate-400">Balance:</span>
              <span className="font-bold text-yellow-400">{stats.points} pts</span>
            </div>
            <div className="flex justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-slate-400">Lifetime Score:</span>
              <span className="font-bold text-[#38bdf8]">{stats.lifetimePoints} pts</span>
            </div>
            <div className="flex justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-slate-400">Streak:</span>
              <span className="font-bold text-rose-400">🔥 {stats.streak} consecutive</span>
            </div>
            <div className="flex justify-between p-3 rounded-xl bg-slate-950 border border-slate-800">
              <span className="text-slate-400">Accuracy:</span>
              <span className="font-bold text-emerald-400">
                {stats.questionsAnswered > 0
                  ? `${Math.floor((stats.questionsCorrect / stats.questionsAnswered) * 100)}%`
                  : '100%'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* RIGHT PORTION: CHALLENGES & ACHIEVEMENT RECORDS */}
      <div className="lg:col-span-8 flex flex-col gap-6">
        <div className="bg-slate-900/40 p-6 rounded-3xl border border-slate-800 shadow-xl flex flex-col gap-6">
          <div className="border-b border-slate-850 pb-3 flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
                🏆 Principal Challenges
              </h2>
              <p className="text-sm text-slate-400 mt-0.5">
                Complete teacher challenges to claim additional point multipliers!
              </p>
            </div>
            {/* Score completed calculations */}
            <span className="px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider font-mono uppercase bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
              {achievements.filter(a => a.isUnlocked).length} / {achievements.length} Cleared
            </span>
          </div>

          {/* CHALLENGES LISTS */}
          <div className="flex flex-col gap-3.5">
            {achievements.map(ach => {
              // Calculate progress
              let currentVal = 0;
              if (ach.requirementType === 'correct_questions') currentVal = stats.questionsCorrect;
              else if (ach.requirementType === 'points_earned') currentVal = stats.lifetimePoints;
              else if (ach.requirementType === 'streak_reached') currentVal = stats.streak;
              else if (ach.requirementType === 'shop_items_bought') currentVal = stats.unlockedItemIds.length;
              else if (ach.requirementType === 'minigame_plays') currentVal = stats.lifetimePoints > 0 ? stats.questionsAnswered : 0; // fallback to counts

              const percent = Math.min(100, Math.floor((currentVal / ach.targetValue) * 100));

              return (
                <div
                  key={ach.id}
                  className={`p-4 rounded-2xl border transition-all relative overflow-hidden flex flex-col gap-3 bg-slate-950/60 ${
                    ach.isUnlocked
                      ? 'border-emerald-500/20 shadow-md ring-1 ring-emerald-500/5'
                      : 'border-slate-800'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="text-xl filter drop-shadow">
                        {ach.isUnlocked ? '🌟' : '🔒'}
                      </span>
                      <div>
                        <h4 className={`text-sm font-bold tracking-tight ${ach.isUnlocked ? 'text-emerald-300' : 'text-slate-200'}`}>
                          {ach.name}
                        </h4>
                        <p className="text-xs text-slate-400 mt-0.5 font-medium">{ach.description}</p>
                      </div>
                    </div>

                    {/* Reward Points potential */}
                    <span className="text-[11px] font-mono shrink-0 px-2.5 py-1 rounded bg-amber-500/10 border border-amber-500/20 text-amber-400 font-bold">
                      +{ach.pointsReward} XP
                    </span>
                  </div>

                  {/* MINI PROGRESS TRACKER */}
                  <div className="mt-1">
                    <div className="flex justify-between items-center text-[10px] font-mono text-slate-500 mb-1">
                      <span>PROGRESS</span>
                      <span>
                        {Math.min(ach.targetValue, currentVal)} / {ach.targetValue}
                      </span>
                    </div>

                    <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden border border-slate-850">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${ach.isUnlocked ? 'bg-emerald-500' : 'bg-[#4f46e5]'}`}
                        style={{ width: `${percent}%` }}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
