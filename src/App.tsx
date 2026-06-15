import { useState, useEffect } from 'react';
import { GameStats, AvatarConfig, Achievement, GradeLevel } from './types';
import { DEFAULT_AVATAR, ACHIEVEMENTS, REWARD_ITEMS, getUnlockedTitles } from './utils/rewardsData';
import { MainDashboard } from './components/MainDashboard';
import { MathPractice } from './components/MathPractice';
import { AvatarCustomizer } from './components/AvatarCustomizer';
import { RewardShop } from './components/RewardShop';
import { MiniGames } from './components/MiniGames';
import { Trophy, Coins, Award, Sparkles, LayoutDashboard, BrainCircuit, Heart, Store, ChevronRight } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'practice' | 'wardrobe' | 'arcade' | 'shop'>('dashboard');
  
  // Student core game state
  const [userName, setUserName] = useState('Math Champ');
  const [selectedTitle, setSelectedTitle] = useState('Number Novice');
  const [points, setPoints] = useState(150); // Give 150 base points to start so they can play mini games!
  const [lifetimePoints, setLifetimePoints] = useState(150);
  const [level, setLevel] = useState(1);
  const [streak, setStreak] = useState(0);
  const [questionsAnswered, setQuestionsAnswered] = useState(0);
  const [questionsCorrect, setQuestionsCorrect] = useState(0);
  const [unlockedItemIds, setUnlockedItemIds] = useState<string[]>([]);
  const [avatar, setAvatar] = useState<AvatarConfig>(DEFAULT_AVATAR);
  const [achievements, setAchievements] = useState<Achievement[]>(ACHIEVEMENTS);
  const [miniGamePlays, setMiniGamePlays] = useState(0);

  // Load from LocalStorage
  useEffect(() => {
    try {
      const savedStats = localStorage.getItem('math_quest_stats_v1');
      if (savedStats) {
        const parsed = JSON.parse(savedStats);
        if (parsed.userName) setUserName(parsed.userName);
        if (parsed.selectedTitle) setSelectedTitle(parsed.selectedTitle);
        if (parsed.points !== undefined) setPoints(parsed.points);
        if (parsed.lifetimePoints !== undefined) setLifetimePoints(parsed.lifetimePoints);
        if (parsed.level !== undefined) setLevel(parsed.level);
        if (parsed.streak !== undefined) setStreak(parsed.streak);
        if (parsed.questionsAnswered !== undefined) setQuestionsAnswered(parsed.questionsAnswered);
        if (parsed.questionsCorrect !== undefined) setQuestionsCorrect(parsed.questionsCorrect);
        if (parsed.unlockedItemIds) setUnlockedItemIds(parsed.unlockedItemIds);
        if (parsed.avatar) setAvatar(parsed.avatar);
        if (parsed.miniGamePlays !== undefined) setMiniGamePlays(parsed.miniGamePlays);
        
        if (parsed.achievements) {
          setAchievements(parsed.achievements);
        }
      }
    } catch (e) {
      console.error('Error reading localStorage state:', e);
    }
  }, []);

  // Save back to LocalStorage
  const saveState = (updatedProps: Record<string, any>) => {
    try {
      const merged = {
        userName,
        selectedTitle,
        points,
        lifetimePoints,
        level,
        streak,
        questionsAnswered,
        questionsCorrect,
        unlockedItemIds,
        avatar,
        achievements,
        miniGamePlays,
        ...updatedProps
      };
      localStorage.setItem('math_quest_stats_v1', JSON.stringify(merged));
    } catch (e) {
      console.error('Error writing to localStorage state:', e);
    }
  };

  // Helper check achievements fulfillment
  const evaluateAchievements = (
    correct: number,
    lifePoints: number,
    currStreak: number,
    unlockedItemsCount: number,
    playsCount: number,
    currentAchievements: Achievement[]
  ): { updatedAchievements: Achievement[]; bonusPoints: number } => {
    let bonusPoints = 0;
    const updatedAchievements = currentAchievements.map(ach => {
      if (ach.isUnlocked) return ach;

      let met = false;
      if (ach.requirementType === 'correct_questions' && correct >= ach.targetValue) met = true;
      else if (ach.requirementType === 'points_earned' && lifePoints >= ach.targetValue) met = true;
      else if (ach.requirementType === 'streak_reached' && currStreak >= ach.targetValue) met = true;
      else if (ach.requirementType === 'shop_items_bought' && unlockedItemsCount >= ach.targetValue) met = true;
      else if (ach.requirementType === 'minigame_plays' && playsCount >= ach.targetValue) met = true;

      if (met) {
        bonusPoints += ach.pointsReward;
        return { ...ach, isUnlocked: true };
      }
      return ach;
    });

    return { updatedAchievements, bonusPoints };
  };

  // State handlers triggers
  const handleAnswerCorrect = (pointsGained: number) => {
    const nextCorrect = questionsCorrect + 1;
    const nextTotal = questionsAnswered + 1;
    const nextStreak = streak + 1;
    
    const rawPoints = points + pointsGained;
    const rawLifePoints = lifetimePoints + pointsGained;

    // Check level calculations (approx level up every 250 XP/points)
    const nextLevel = 1 + Math.floor(rawLifePoints / 250);
    const leveledUp = nextLevel > level;

    // Check achievements
    const { updatedAchievements, bonusPoints } = evaluateAchievements(
      nextCorrect,
      rawLifePoints,
      nextStreak,
      unlockedItemIds.length,
      miniGamePlays,
      achievements
    );

    const finalPoints = rawPoints + bonusPoints;
    const finalLifePoints = rawLifePoints + bonusPoints;

    setQuestionsCorrect(nextCorrect);
    setQuestionsAnswered(nextTotal);
    setStreak(nextStreak);
    setPoints(finalPoints);
    setLifetimePoints(finalLifePoints);
    if (leveledUp) {
      setLevel(nextLevel);
      // alert(`CONGRATULATIONS! Level Up to Level ${nextLevel}! 🌟`);
    }
    setAchievements(updatedAchievements);

    saveState({
      questionsCorrect: nextCorrect,
      questionsAnswered: nextTotal,
      streak: nextStreak,
      points: finalPoints,
      lifetimePoints: finalLifePoints,
      level: leveledUp ? nextLevel : level,
      achievements: updatedAchievements
    });
  };

  const handleAnswerIncorrect = () => {
    const nextTotal = questionsAnswered + 1;
    setQuestionsAnswered(nextTotal);
    setStreak(0); // reset streak

    saveState({
      questionsAnswered: nextTotal,
      streak: 0
    });
  };

  const handleUpdateAvatar = (updated: Partial<AvatarConfig>) => {
    const nextAv = { ...avatar, ...updated };
    setAvatar(nextAv);
    saveState({ avatar: nextAv });
  };

  const handlePurchaseItem = (itemId: string, cost: number) => {
    if (points < cost) return;

    const nextPoints = points - cost;
    const nextUnlocked = [...unlockedItemIds, itemId];

    // Re-verify achievements (like shop_items_bought)
    const { updatedAchievements, bonusPoints } = evaluateAchievements(
      questionsCorrect,
      lifetimePoints,
      streak,
      nextUnlocked.length,
      miniGamePlays,
      achievements
    );

    setPoints(nextPoints + bonusPoints);
    setUnlockedItemIds(nextUnlocked);
    setAchievements(updatedAchievements);

    saveState({
      points: nextPoints + bonusPoints,
      unlockedItemIds: nextUnlocked,
      achievements: updatedAchievements
    });
  };

  const handleMiniGamePlayed = () => {
    const nextPlays = miniGamePlays + 1;
    setMiniGamePlays(nextPlays);

    const { updatedAchievements, bonusPoints } = evaluateAchievements(
      questionsCorrect,
      lifetimePoints,
      streak,
      unlockedItemIds.length,
      nextPlays,
      achievements
    );

    setPoints(pts => pts + bonusPoints);
    setAchievements(updatedAchievements);

    saveState({
      miniGamePlays: nextPlays,
      achievements: updatedAchievements,
      points: points + bonusPoints
    });
  };

  // Settle external game points increment payouts
  const handleSettleArbitraryEarnValues = (amount: number) => {
    const nextPoints = points + amount;
    const nextLifePoints = lifetimePoints + amount;

    const nextLevel = 1 + Math.floor(nextLifePoints / 250);

    const { updatedAchievements, bonusPoints } = evaluateAchievements(
      questionsCorrect,
      nextLifePoints,
      streak,
      unlockedItemIds.length,
      miniGamePlays,
      achievements
    );

    setPoints(nextPoints + bonusPoints);
    setLifetimePoints(nextLifePoints + bonusPoints);
    setAchievements(updatedAchievements);
    if (nextLevel > level) {
      setLevel(nextLevel);
    }

    saveState({
      points: nextPoints + bonusPoints,
      lifetimePoints: nextLifePoints + bonusPoints,
      level: nextLevel > level ? nextLevel : level,
      achievements: updatedAchievements
    });
  };

  const handleSettleArbitraryDeductValues = (amount: number) => {
    const nextPoints = Math.max(0, points - amount);
    setPoints(nextPoints);
    saveState({ points: nextPoints });
  };

  const handleUpdateUserName = (newName: string) => {
    setUserName(newName);
    saveState({ userName: newName });
  };

  const handleUpdateTitle = (newTitle: string) => {
    setSelectedTitle(newTitle);
    saveState({ selectedTitle: newTitle });
  };

  // Math categories for current visual title selection
  const statsObj: GameStats = {
    points,
    lifetimePoints,
    level,
    streak,
    questionsAnswered,
    questionsCorrect,
    unlockedItemIds,
    avatar,
    selectedTitle,
    unlockedTitles: getUnlockedTitles(level),
    categoryPerformance: {}
  };

  // Convert current grade level selection based on stats level
  const getAutoCalculatedGradeLevel = (): GradeLevel => {
    if (level <= 2) return 'k-1';
    if (level <= 5) return '2-3';
    if (level <= 8) return '4-5';
    if (level <= 12) return '6-8';
    return '9-12';
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-indigo-500 selection:text-white">
      
      {/* 1. TOP HEADER BRAND NAV BAR */}
      <header className="sticky top-0 z-40 bg-slate-900/90 border-b border-slate-800 backdrop-blur-md px-4 sm:px-6 py-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Logo & Student Title Panel */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 border border-indigo-500/30 flex items-center justify-center text-xl select-none animate-bounce">
              📐
            </div>
            <div>
              <h1 className="text-lg font-black tracking-tight flex items-center gap-1.5 text-white">
                Maths Adventure Game
              </h1>
              <div className="flex items-center gap-1.5 text-xs text-slate-400 mt-0.5">
                <span className="font-bold text-sky-400">{userName}</span>
                <ChevronRight className="w-3 h-3 text-slate-600" />
                <span className="text-emerald-400 font-bold font-mono">{selectedTitle}</span>
              </div>
            </div>
          </div>

          {/* Quick HUD Metrics */}
          <div className="flex items-center gap-4">
            {/* Level bubble */}
            <div className="bg-slate-950/80 border border-slate-800 rounded-xl py-1.5 px-3 flex items-center gap-2 select-none">
              <span className="w-5 h-5 rounded-full bg-sky-500/20 text-sky-400 font-mono text-[10px] font-black flex items-center justify-center border border-sky-450">
                L
              </span>
              <div className="text-left font-mono leading-none">
                <span className="text-xs text-slate-400 block font-bold leading-none">Level</span>
                <span className="text-sm font-extrabold text-white scale-102 leading-none block mt-0.5">{level}</span>
              </div>
            </div>

            {/* Streak Multiplier */}
            {streak > 0 && (
              <div className="bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-xl py-1.5 px-3 flex items-center gap-1.5 text-xs font-mono font-bold animate-pulse select-none">
                <span>🔥</span> Streak: {streak}
              </div>
            )}

            {/* Points balance */}
            <div className="bg-slate-940 border border-amber-500/30 rounded-xl py-1.5 px-3 flex items-center gap-2 select-none">
              <Coins className="w-4 h-4 text-yellow-400" />
              <div className="text-left line-clamp-1 leading-none font-mono">
                <span className="text-[10px] text-slate-400 block font-semibold leading-none">Math Balance</span>
                <span className="text-sm font-extrabold text-yellow-400 scale-102 mt-0.5 block leading-none">{points} pts</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* 2. SUB-NAVIGATION TABS */}
      <nav className="bg-slate-900 border-b border-slate-800/80 px-4 py-2 flex overflow-x-auto no-scrollbar scroll-smooth">
        <div className="max-w-7xl mx-auto flex items-center gap-2 w-full mt-1.5 mb-1">
          <button
            onClick={() => setActiveTab('dashboard')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold shrink-0 transition-all ${
              activeTab === 'dashboard'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <LayoutDashboard className="w-4 h-4" /> Student Profile
          </button>

          <button
            onClick={() => setActiveTab('practice')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold shrink-0 transition-all ${
              activeTab === 'practice'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <BrainCircuit className="w-4 h-4" /> Math Practice
          </button>

          <button
            onClick={() => setActiveTab('wardrobe')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold shrink-0 transition-all ${
              activeTab === 'wardrobe'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            👕 Character Customizer
          </button>

          <button
            onClick={() => setActiveTab('arcade')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold shrink-0 transition-all ${
              activeTab === 'arcade'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            🕹️ High-Stakes Arcade
          </button>

          <button
            onClick={() => setActiveTab('shop')}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold shrink-0 transition-all ${
              activeTab === 'shop'
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Store className="w-4 h-4" /> Item Shop
          </button>
        </div>
      </nav>

      {/* 3. MAIN WORKSPACE */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 py-8">
        
        {activeTab === 'dashboard' && (
          <MainDashboard
            stats={statsObj}
            achievements={achievements}
            userName={userName}
            onUpdateUserName={handleUpdateUserName}
            onUpdateTitle={handleUpdateTitle}
          />
        )}

        {activeTab === 'practice' && (
          <MathPractice
            currentGrade={getAutoCalculatedGradeLevel()}
            onAnswerCorrect={handleAnswerCorrect}
            onAnswerIncorrect={handleAnswerIncorrect}
            streak={streak}
          />
        )}

        {activeTab === 'wardrobe' && (
          <AvatarCustomizer
            config={avatar}
            unlockedItemIds={unlockedItemIds}
            points={points}
            onUpdate={handleUpdateAvatar}
          />
        )}

        {activeTab === 'arcade' && (
          <MiniGames
            points={points}
            onEarnPoints={handleSettleArbitraryEarnValues}
            onDeductPoints={handleSettleArbitraryDeductValues}
            onTriggerGamePlay={handleMiniGamePlayed}
          />
        )}

        {activeTab === 'shop' && (
          <RewardShop
            points={points}
            unlockedItemIds={unlockedItemIds}
            onLockClick={handlePurchaseItem}
          />
        )}

      </main>

      {/* 4. FOOTER CREDITS */}
      <footer className="bg-slate-900 border-t border-slate-800 py-6 text-center text-xs text-slate-500 font-mono">
        <p>© 2026 MathQuest Educational. Crafted to make students fall in love with calculations!</p>
      </footer>

    </div>
  );
}
