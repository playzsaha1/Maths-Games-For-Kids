export type GradeLevel = 'k-1' | '2-3' | '4-5' | '6-8' | '9-12';

export interface GradeConfig {
  id: GradeLevel;
  name: string;
  description: string;
  categories: string[];
}

export type MathCategory = 'Arithmetic' | 'Fractions' | 'Algebra' | 'Geometry' | 'WordProblems';

export interface Question {
  id: string;
  equation: string;
  expression?: string; // nicely formatted for display
  category: MathCategory;
  options: string[];
  correctAnswer: string;
  explanation: string;
  points: number;
}

export interface AvatarConfig {
  skinColor: string;
  eyesStyle: 'happy' | 'glasses' | 'cool' | 'wink' | 'star';
  hairStyle: 'classic' | 'spiky' | 'curls' | 'ponytail' | 'none';
  hairColor: string;
  outfitStyle: 'hero' | 'wizard' | 'astronaut' | 'casual' | 'tunic';
  outfitColor: string;
  accessoryId: string; // E.g., 'wand', 'sword'
  backgroundId: string; // E.g., 'forest', 'space'
}

export interface RewardItem {
  id: string;
  name: string;
  category: 'accessory' | 'background' | 'title';
  rarity: 'Common' | 'Rare' | 'Epic' | 'Legendary';
  cost: number;
  description: string;
  previewColor?: string; // Visual asset hints
  icon: string; // Emoji or asset label
}

export interface GameStats {
  points: number;
  lifetimePoints: number;
  level: number;
  streak: number;
  questionsAnswered: number;
  questionsCorrect: number;
  unlockedItemIds: string[];
  avatar: AvatarConfig;
  selectedTitle: string;
  unlockedTitles: string[];
  categoryPerformance: Record<string, { answered: number; correct: number }>;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  requirementType: 'correct_questions' | 'points_earned' | 'streak_reached' | 'shop_items_bought' | 'minigame_plays';
  targetValue: number;
  pointsReward: number;
  isUnlocked: boolean;
}
