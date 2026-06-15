import { RewardItem, AvatarConfig, Achievement } from '../types';

export const DEFAULT_AVATAR: AvatarConfig = {
  skinColor: '#FDBA74', // Warm peach
  eyesStyle: 'happy',
  hairStyle: 'classic',
  hairColor: '#D97706', // Brown-orange
  outfitStyle: 'casual',
  outfitColor: '#3B82F6', // Blue
  accessoryId: 'none',
  backgroundId: 'classroom'
};

export const REWARD_ITEMS: RewardItem[] = [
  // --- ACCESSORIES ---
  {
    id: 'none',
    name: 'No Accessory',
    category: 'accessory',
    rarity: 'Common',
    cost: 0,
    description: 'Keep it clean and simple.',
    icon: '❌'
  },
  {
    id: 'propeller_hat',
    name: 'Propeller Hat',
    category: 'accessory',
    rarity: 'Common',
    cost: 100,
    description: 'Spin your way into higher learning!',
    icon: '🎓'
  },
  {
    id: 'cool_specs',
    name: 'Super Specs',
    category: 'accessory',
    rarity: 'Common',
    cost: 150,
    description: 'Special lenses that see mathematical equations in the air.',
    icon: '🕶️'
  },
  {
    id: 'golden_sword',
    name: 'Golden Ruler Sword',
    category: 'accessory',
    rarity: 'Rare',
    cost: 300,
    description: 'Constructed from pure metrics to divide and conquer any numerical threat.',
    icon: '⚔️'
  },
  {
    id: 'magic_wand',
    name: 'Pi Wand',
    category: 'accessory',
    rarity: 'Rare',
    cost: 350,
    description: 'Chant "3.14159..." to summon circles of infinite magic.',
    icon: '🪄'
  },
  {
    id: 'calculator_shield',
    name: 'Abacus Shield',
    category: 'accessory',
    rarity: 'Rare',
    cost: 400,
    description: 'Unbreakable defense constructed from ancient slide rules.',
    icon: '🛡️'
  },
  {
    id: 'flying_pet',
    name: 'Cyber Owl Companion',
    category: 'accessory',
    rarity: 'Epic',
    cost: 600,
    description: 'A wise robotic owl that calculates wind speed and prime factors.',
    icon: '🦉'
  },
  {
    id: 'dragon_pet',
    name: 'Fire Math-Drake',
    category: 'accessory',
    rarity: 'Legendary',
    cost: 1000,
    description: 'A baby dragon that breathes warm numbers and burns algebra worksheets.',
    icon: '🐲'
  },
  {
    id: 'champion_crown',
    name: 'Crown of Arithmetic',
    category: 'accessory',
    rarity: 'Legendary',
    cost: 1200,
    description: 'Sits only on the head of true numerical royalty.',
    icon: '👑'
  },

  // --- BACKGROUNDS ---
  {
    id: 'classroom',
    name: 'Default Classroom',
    category: 'background',
    rarity: 'Common',
    cost: 0,
    description: 'A quiet place to study numbers.',
    icon: '🏫',
    previewColor: '#0F766E' // Teal chalkboard
  },
  {
    id: 'forest',
    name: 'Whispering Forest',
    category: 'background',
    rarity: 'Common',
    cost: 120,
    description: 'Study math in the quiet rustle of green birches.',
    icon: '🌲',
    previewColor: '#15803D' // Forest green
  },
  {
    id: 'cyberpunk',
    name: 'Neon Grid World',
    category: 'background',
    rarity: 'Rare',
    cost: 350,
    description: 'A digital realm floating on a coordinate grid matrix.',
    icon: '🌃',
    previewColor: '#1E1B4B' // Deep dark indigo
  },
  {
    id: 'castle',
    name: 'Castle of Logic',
    category: 'background',
    rarity: 'Epic',
    cost: 650,
    description: 'A majestic stone keep defended by algebra sentries.',
    icon: '🏰',
    previewColor: '#475569' // Slate stone
  },
  {
    id: 'space',
    name: 'Cosmic Equations',
    category: 'background',
    rarity: 'Legendary',
    cost: 1100,
    description: 'Float alongside shooting stars shaped like square roots.',
    icon: '🌌',
    previewColor: '#09090B' // Cosmic black
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first_steps',
    name: 'First Steps',
    description: 'Answer 1 maths question correctly',
    requirementType: 'correct_questions',
    targetValue: 1,
    pointsReward: 25,
    isUnlocked: false
  },
  {
    id: 'math_apprentice',
    name: 'Math Apprentice',
    description: 'Answer 10 maths questions correctly',
    requirementType: 'correct_questions',
    targetValue: 10,
    pointsReward: 100,
    isUnlocked: false
  },
  {
    id: 'streak_master',
    name: 'Calculation Streak',
    description: 'Reach a correct streak of 5 questions',
    requirementType: 'streak_reached',
    targetValue: 5,
    pointsReward: 150,
    isUnlocked: false
  },
  {
    id: 'point_collector',
    name: 'Fortune of Numbers',
    description: 'Earn 500 lifetime points',
    requirementType: 'points_earned',
    targetValue: 500,
    pointsReward: 120,
    isUnlocked: false
  },
  {
    id: 'shop_buyer',
    name: 'Fashion Student',
    description: 'Unlock 3 rewards from the item shop',
    requirementType: 'shop_items_bought',
    targetValue: 3,
    pointsReward: 200,
    isUnlocked: false
  },
  {
    id: 'game_conqueror',
    name: 'Arcade Scholar',
    description: 'Play 5 math mini-games',
    requirementType: 'minigame_plays',
    targetValue: 5,
    pointsReward: 150,
    isUnlocked: false
  }
];

// Helper to calculate titles based on levels
export const LEVEL_TITLES = [
  { level: 1, title: 'Number Novice' },
  { level: 3, title: 'Fraction Finder' },
  { level: 5, title: 'Equation Apprentice' },
  { level: 8, title: 'Geometry Knight' },
  { level: 12, title: 'Algebra Alchemist' },
  { level: 18, title: 'Calculus Conqueror' },
  { level: 25, title: 'Math Legend' }
];
export function getUnlockedTitles(level: number): string[] {
  return LEVEL_TITLES.filter(t => level >= t.level).map(t => t.title);
}
