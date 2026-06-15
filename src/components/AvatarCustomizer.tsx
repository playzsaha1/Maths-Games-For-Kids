import React from 'react';
import { AvatarConfig, RewardItem } from '../types';
import { REWARD_ITEMS } from '../utils/rewardsData';
import { motion } from 'motion/react';
import { Sparkles, Check, Lock, Palette } from 'lucide-react';

interface AvatarCustomizerProps {
  config: AvatarConfig;
  unlockedItemIds: string[];
  points: number;
  onUpdate: (updated: Partial<AvatarConfig>) => void;
}

// Available colors list for customization
const SKIN_COLORS = ['#FDBA74', '#F43F5E', '#84CC16', '#06B6D4', '#EAB308', '#9333EA', '#78350F'];
const HAIR_COLORS = ['#D97706', '#EF4444', '#1E3A8A', '#10B981', '#3F3F46', '#FFFFFF', '#EC4899'];
const OUTFIT_COLORS = ['#3B82F6', '#EF4444', '#10B981', '#F59E0B', '#8B5CF6', '#EC4899', '#14B8A6'];

// The component for rendering Avatar as rich SVGs.
export const AvatarRenderer: React.FC<{ config: AvatarConfig; className?: string; animate?: boolean }> = ({
  config,
  className = 'w-48 h-48',
  animate = true
}) => {
  const { skinColor, eyesStyle, hairStyle, hairColor, outfitStyle, outfitColor, accessoryId, backgroundId } = config;

  // Background style colors & elements
  const getBackgroundContent = () => {
    switch (backgroundId) {
      case 'forest':
        return (
          <g>
            <rect width="200" height="200" fill="#15803D" />
            <path d="M 20,200 L 60,120 L 100,200 Z" fill="#166534" opacity="0.6" />
            <path d="M 80,200 L 130,100 L 180,200 Z" fill="#14532D" opacity="0.8" />
            <path d="M 120,200 L 160,130 L 200,200 Z" fill="#166534" opacity="0.5" />
            <circle cx="150" cy="50" r="1.5" fill="#FEF08A" />
            <circle cx="50" cy="70" r="2" fill="#FEF08A" />
          </g>
        );
      case 'cyberpunk':
        return (
          <g>
            <rect width="200" height="200" fill="#1E1B4B" />
            {/* Grid Lines */}
            <line x1="0" y1="180" x2="200" y2="180" stroke="#EC4899" strokeWidth="1" opacity="0.4" />
            <line x1="0" y1="150" x2="200" y2="150" stroke="#EC4899" strokeWidth="0.8" opacity="0.3" />
            <line x1="0" y1="120" x2="200" y2="120" stroke="#EC4899" strokeWidth="0.5" opacity="0.2" />
            <line x1="100" y1="100" x2="20" y2="200" stroke="#06B6D4" strokeWidth="1" opacity="0.4" />
            <line x1="100" y1="100" x2="180" y2="200" stroke="#06B6D4" strokeWidth="1" opacity="0.4" />
            <line x1="100" y1="100" x2="100" y2="200" stroke="#06B6D4" strokeWidth="0.5" opacity="0.3" />
            {/* Binary Sparks */}
            <text x="15" y="40" fill="#06B6D4" fontSize="10" fontFamily="monospace" opacity="0.4">01</text>
            <text x="160" y="60" fill="#EC4899" fontSize="10" fontFamily="monospace" opacity="0.4">10</text>
            <text x="140" y="110" fill="#06B6D4" fontSize="9" fontFamily="monospace" opacity="0.2">1101</text>
          </g>
        );
      case 'castle':
        return (
          <g>
            <rect width="200" height="200" fill="#475569" />
            <rect x="0" y="140" width="200" height="60" fill="#334155" />
            {/* Stone lines */}
            <rect x="30" y="150" width="40" height="15" fill="#1e293b" opacity="0.2" />
            <rect x="120" y="170" width="50" height="15" fill="#1e293b" opacity="0.2" />
            {/* Battlements */}
            <rect x="10" y="115" width="30" height="25" fill="#334155" />
            <rect x="60" y="115" width="30" height="25" fill="#334155" />
            <rect x="110" y="115" width="30" height="25" fill="#334155" />
            <rect x="160" y="115" width="30" height="25" fill="#334155" />
            {/* Banner */}
            <path d="M 80,40 L 100,50 L 120,40 L 120,105 L 100,115 L 80,105 Z" fill="#EF4444" />
            <path d="M 90,50 L 100,55 L 110,50 L 110,95 L 100,105 L 90,95 Z" fill="#F59E0B" />
          </g>
        );
      case 'space':
        return (
          <g>
            <rect width="200" height="200" fill="#09090B" />
            {/* Nebulae gradient circles */}
            <circle cx="150" cy="50" r="40" fill="#8B5CF6" opacity="0.15" filter="blur(6px)" />
            <circle cx="40" cy="140" r="50" fill="#EC4899" opacity="0.1" filter="blur(8px)" />
            {/* Stars */}
            <circle cx="20" cy="30" r="1" fill="#FFF" />
            <circle cx="180" cy="40" r="1.5" fill="#FFF" />
            <circle cx="90" cy="80" r="1" fill="#FFF" />
            <circle cx="160" cy="160" r="1" fill="#FFF" />
            <circle cx="60" cy="120" r="1.5" fill="#FFF" />
            {/* Orbiting planet */}
            <circle cx="140" cy="120" r="10" fill="#10B981" />
            <ellipse cx="140" cy="120" rx="16" ry="4" stroke="#D1FAE5" strokeWidth="1.5" fill="none" opacity="0.5" />
          </g>
        );
      case 'classroom':
      default:
        return (
          <g>
            <rect width="200" height="200" fill="#0F766E" />
            {/* Chalkboard border */}
            <rect x="10" y="10" width="180" height="180" rx="6" fill="none" stroke="#78350F" strokeWidth="8" />
            {/* Blackboard sketches */}
            <text x="30" y="35" fill="#CCFBF1" fontSize="10" fontFamily="monospace" opacity="0.4">E = mc²</text>
            <text x="40" y="65" fill="#CCFBF1" fontSize="12" fontFamily="monospace" opacity="0.3">3.14...</text>
            <text x="140" y="40" fill="#CCFBF1" fontSize="11" fontFamily="monospace" opacity="0.4">1+1=2</text>
            <path d="M 130,120 L 160,120 L 160,150 Z" fill="none" stroke="#CCFBF1" strokeWidth="1" strokeDasharray="2" opacity="0.4" />
            <text x="145" y="145" fill="#CCFBF1" fontSize="8" fontFamily="monospace" opacity="0.3">90°</text>
          </g>
        );
    }
  };

  return (
    <div className={`relative rounded-xl overflow-hidden shadow-lg aspect-square bg-slate-800 border-4 border-slate-700/80 ${className}`}>
      <svg viewBox="0 0 200 200" className="w-full h-full select-none">
        {/* BACKGROUND SCENE */}
        {getBackgroundContent()}

        {/* PET BACK (Owl / Dragon tail) */}
        {accessoryId === 'dragon_pet' && (
          <motion.g
            animate={animate ? { y: [0, -3, 0] } : {}}
            transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
          >
            {/* Dragon Wings */}
            <path d="M 40,75 C 20,60 15,85 25,95 Z" fill="#DC2626" />
            <path d="M 40,75 L 30,85 L 25,95 Z" fill="#EF4444" />
          </motion.g>
        )}

        {/* AVATAR BODY (Outfit) */}
        <g id="body">
          {outfitStyle === 'hero' && (
            <g>
              {/* Knights shoulders and metal plates */}
              <path d="M 40,200 C 40,140 160,140 160,200 Z" fill={outfitColor} />
              <path d="M 60,148 L 50,200" stroke="#94A3B8" strokeWidth="3" />
              <path d="M 140,148 L 150,200" stroke="#94A3B8" strokeWidth="3" />
              <rect x="80" y="160" width="40" height="40" rx="3" fill="#64748B" />
              <polygon points="100,165 110,180 90,180" fill="#F59E0B" />
            </g>
          )}
          {outfitStyle === 'wizard' && (
            <g>
              <path d="M 40,200 C 40,140 160,140 160,200 Z" fill="#6D28D9" />
              {/* Wizard collar robes */}
              <path d="M 80,142 L 100,175 L 120,142 Z" fill="#EAB308" />
              <path d="M 90,142 L 100,165 L 110,142 Z" fill="#1E1B4B" />
              {/* Gold stars */}
              <polygon points="65,165 70,170 65,175 60,170" fill="#F59E0B" />
              <polygon points="135,165 140,170 135,175 130,170" fill="#F59E0B" />
            </g>
          )}
          {outfitStyle === 'astronaut' && (
            <g>
              {/* White spacesuit */}
              <path d="M 40,200 C 40,140 160,140 160,200 Z" fill="#E2E8F0" />
              <circle cx="100" cy="172" r="14" fill="#3B82F6" />
              {/* Rocket Badge */}
              <path d="M 100,165 L 104,175 L 96,175 Z" fill="#EF4444" />
              <rect x="85" y="190" width="30" height="10" fill="#94A3B8" rx="2" />
            </g>
          )}
          {outfitStyle === 'tunic' && (
            <g>
              {/* Ancient scholar toga */}
              <path d="M 40,200 C 40,140 160,140 160,200 Z" fill="#F3F4F6" />
              <path d="M 40,140 Q 60,180 160,200" fill="none" stroke="#D1D5DB" strokeWidth="6" />
              <path d="M 40,140 Q 100,140 160,155 Z" fill="#10B981" /> {/* Green sash */}
            </g>
          )}
          {outfitStyle === 'casual' && (
            <g>
              {/* Basic T-shirt */}
              <path d="M 40,200 C 40,140 160,140 160,200 Z" fill={outfitColor} />
              {/* Neckline */}
              <circle cx="100" cy="142" r="12" fill={skinColor} />
              <path d="M 85,142 C 85,150 115,150 115,142" fill="none" stroke={outfitColor} strokeWidth="3" />
            </g>
          )}
        </g>

        {/* AVATAR HEAD (Skin) */}
        <circle cx="100" cy="100" r="42" fill={skinColor} stroke="#78350F" strokeWidth="1.5" />

        {/* EYES */}
        <g id="eyes">
          {eyesStyle === 'happy' && (
            <g stroke="#000" strokeWidth="3" fill="none" strokeLinecap="round">
              <path d="M 82,98 Q 88,90 94,98" />
              <path d="M 106,98 Q 112,90 118,98" />
            </g>
          )}
          {eyesStyle === 'glasses' && (
            <g>
              <circle cx="85" cy="98" r="9" fill="none" stroke="#000" strokeWidth="2.5" />
              <circle cx="115" cy="98" r="9" fill="none" stroke="#000" strokeWidth="2.5" />
              <line x1="94" y1="98" x2="106" y2="98" stroke="#000" strokeWidth="3" />
              <line x1="76" y1="98" x2="68" y2="92" stroke="#000" strokeWidth="1.5" />
              <line x1="124" y1="98" x2="132" y2="92" stroke="#000" strokeWidth="1.5" />
            </g>
          )}
          {eyesStyle === 'cool' && (
            <g fill="#1E293B">
              {/* Cool shades */}
              <polygon points="73,90 97,90 94,105 76,105" />
              <polygon points="103,90 127,90 124,105 106,105" />
              <line x1="97" y1="94" x2="103" y2="94" stroke="#1E293B" strokeWidth="2" />
              {/* White shine factor */}
              <line x1="76" y1="94" x2="85" y2="94" stroke="#FFF" strokeWidth="1.5" opacity="0.8" />
              <line x1="106" y1="94" x2="115" y2="94" stroke="#FFF" strokeWidth="1.5" opacity="0.8" />
            </g>
          )}
          {eyesStyle === 'wink' && (
            <g stroke="#000" strokeWidth="3" fill="none" strokeLinecap="round">
              <path d="M 82,98 Q 88,90 94,98" /> {/* Happy arched eye */}
              <line x1="106" y1="96" x2="118" y2="100" strokeWidth="3" /> {/* Closed eye */}
              <line x1="106" y1="100" x2="118" y2="96" strokeWidth="3" />
            </g>
          )}
          {eyesStyle === 'star' && (
            <g fill="#F59E0B">
              {/* Star Eyes */}
              <polygon points="85,88 88,94 94,95 89,99 91,105 85,101 79,105 81,99 76,95 82,94" />
              <polygon points="115,88 118,94 124,95 119,99 121,105 115,101 109,105 111,99 106,95 112,94" />
            </g>
          )}
        </g>

        {/* SMILE */}
        <path d="M 88,118 Q 100,132 112,118" fill="none" stroke="#000" strokeWidth="2.5" strokeLinecap="round" />

        {/* CHEEKS */}
        <circle cx="75" cy="112" r="4.5" fill="#EF4444" opacity="0.3" />
        <circle cx="125" cy="112" r="4.5" fill="#EF4444" opacity="0.3" />

        {/* HAIR */}
        <g id="hair" fill={hairColor}>
          {hairStyle === 'classic' && (
            <path d="M 58,100 C 50,60 150,60 142,100 C 135,70 65,70 58,100 Z" />
          )}
          {hairStyle === 'spiky' && (
            <g>
              <polygon points="56,85 70,55 80,75" />
              <polygon points="76,70 90,45 100,70" />
              <polygon points="96,70 110,45 120,70" />
              <polygon points="116,75 130,55 144,85" />
              {/* Hair Base */}
              <path d="M 58,95 C 60,75 140,75 142,95 C 130,80 70,80 58,95 Z" />
            </g>
          )}
          {hairStyle === 'curls' && (
            <g>
              <circle cx="65" cy="80" r="14" />
              <circle cx="80" cy="68" r="16" />
              <circle cx="100" cy="63" r="18" />
              <circle cx="120" cy="68" r="16" />
              <circle cx="135" cy="80" r="14" />
              <circle cx="56" cy="95" r="10" />
              <circle cx="144" cy="95" r="10" />
            </g>
          )}
          {hairStyle === 'ponytail' && (
            <g>
              {/* Bun/tail in back */}
              <circle cx="148" cy="105" r="15" fill={hairColor} />
              <path d="M 148,105 Q 165,120 155,145 Q 140,125 148,105 Z" fill={hairColor} />
              {/* Front Bangs */}
              <path d="M 58,95 C 50,65 150,65 142,95 C 135,72 65,72 58,95 Z" />
            </g>
          )}
        </g>

        {/* ACCESSORY OVERLAYS */}
        {accessoryId === 'propeller_hat' && (
          <g>
            {/* Blue base cap */}
            <path d="M 68,70 C 68,50 132,50 132,70 Z" fill="#3B82F6" />
            {/* Yellow brim */}
            <path d="M 60,70 Q 100,60 140,70 Q 140,74 135,74 L 65,74 Z" fill="#EAB308" stroke="#CA8A04" strokeWidth="0.8" />
            {/* Propeller pin */}
            <rect x="98" y="44" width="4" height="12" fill="#4B5563" />
            {/* Rotating propeller */}
            <motion.g
              animate={animate ? { rotateY: [0, 360] } : {}}
              transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
              style={{ originX: '100px', originY: '44px' }}
            >
              <ellipse cx="100" cy="44" rx="20" ry="4" fill="#EF4444" />
            </motion.g>
          </g>
        )}

        {/* CHAMPION CROWN */}
        {accessoryId === 'champion_crown' && (
          <motion.g
            animate={animate ? { y: [0, -2, 0] } : {}}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          >
            {/* Golden crown spikes with jewels */}
            <polygon points="68,66 75,44 87,58 100,35 113,58 125,44 132,66" fill="#F59E0B" stroke="#D97706" strokeWidth="1.5" />
            {/* Jewels */}
            <circle cx="75" cy="44" r="2.5" fill="#EF4444" />
            <circle cx="100" cy="35" r="3.2" fill="#3B82F6" />
            <circle cx="125" cy="44" r="2.5" fill="#EF4444" />
            <rect x="74" y="60" width="52" height="6" fill="#D97706" rx="1" />
            {/* Crown sparkles */}
            <motion.path
              d="M 55,30 L 61,35 L 55,40 L 49,35 Z"
              fill="#FFF"
              animate={animate ? { opacity: [0.2, 1, 0.2] } : {}}
              transition={{ repeat: Infinity, duration: 1.5 }}
            />
          </motion.g>
        )}

        {/* WEAPONS & HANDHELD ITEMS */}
        {accessoryId === 'golden_sword' && (
          <motion.g
            animate={animate ? { rotate: [0, 8, 0], y: [0, -2, 0] } : {}}
            transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
            style={{ originX: '45px', originY: '175px' }}
          >
            {/* Ruler Sword in Hand */}
            {/* Hand placeholder node */}
            <circle cx="45" cy="165" r="9" fill={skinColor} stroke="#78350F" />
            {/* Metric scales markings on sword blade */}
            <polygon points="41,165 41,75 49,65 57,75 57,165" fill="#FBBF24" stroke="#D97706" strokeWidth="1" />
            {/* Inch notch markings */}
            <line x1="45" y1="85" x2="49" y2="85" stroke="#D97706" />
            <line x1="45" y1="105" x2="49" y2="105" stroke="#D97706" />
            <line x1="45" y1="125" x2="49" y2="125" stroke="#D97706" />
            {/* Guard */}
            <rect x="33" y="160" width="30" height="6" rx="2" fill="#B45309" />
            {/* Handle */}
            <rect x="44" y="165" width="8" height="20" fill="#78350F" />
            <circle cx="48" cy="188" r="5" fill="#F59E0B" />
          </motion.g>
        )}

        {accessoryId === 'magic_wand' && (
          <motion.g
            animate={animate ? { rotate: [0, -10, 0] } : {}}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            style={{ originX: '155px', originY: '165px' }}
          >
            {/* Wizard Hand */}
            <circle cx="155" cy="165" r="9" fill={skinColor} stroke="#78350F" />
            {/* Star sparkler wand */}
            <rect x="151" y="95" width="8" height="75" fill="#78350F" rx="3" />
            {/* Magic orb star */}
            <polygon points="155,75 160,86 172,87 163,95 166,107 155,101 144,107 147,95 138,87 150,86" fill="#38BDF8" />
            <circle cx="155" cy="91" r="5" fill="#FEF08A" />
            <path d="M 130,70 L 135,75 M 175,70 L 170,75 M 155,60 L 155,66" stroke="#FEF08A" strokeWidth="2" strokeLinecap="round" />
          </motion.g>
        )}

        {accessoryId === 'calculator_shield' && (
          <motion.g
            animate={animate ? { y: [0, -3, 0] } : {}}
            transition={{ repeat: Infinity, duration: 2.5, ease: "easeInOut" }}
          >
            {/* Abacus Shield */}
            <circle cx="160" cy="140" r="24" fill="#92400E" stroke="#5E2307" strokeWidth="2.5" />
            <rect x="144" y="124" width="32" height="32" fill="#FEF3C7" stroke="#92400E" strokeWidth="2" rx="1" />
            {/* Abacus Bars and Beads */}
            <line x1="144" y1="132" x2="176" y2="132" stroke="#451A03" strokeWidth="1.2" />
            <line x1="144" y1="140" x2="176" y2="140" stroke="#451A03" strokeWidth="1.2" />
            <line x1="144" y1="148" x2="176" y2="148" stroke="#451A03" strokeWidth="1.2" />
            {/* Beads */}
            <circle cx="150" cy="132" r="2.5" fill="#DC2626" />
            <circle cx="156" cy="132" r="2.5" fill="#DC2626" />
            <circle cx="168" cy="140" r="2.5" fill="#EAB308" />
            <circle cx="152" cy="148" r="2.5" fill="#2563EB" />
          </motion.g>
        )}

        {/* SIDES FLYING PETS / COMPANIONS */}
        {accessoryId === 'flying_pet' && (
          <motion.g
            animate={animate ? { y: [-6, 6, -6] } : {}}
            transition={{ repeat: Infinity, duration: 3.2, ease: "easeInOut" }}
          >
            {/* Robotic Owl Owl sidekick hovering */}
            <rect x="15" y="60" width="22" height="26" rx="11" fill="#475569" stroke="#334155" strokeWidth="1.5" />
            {/* Giant glowing cyber lenses */}
            <circle cx="21" cy="70" r="5" fill="#22C55E" />
            <circle cx="21" cy="70" r="2.2" fill="#FFF" />
            <circle cx="31" cy="70" r="5" fill="#22C55E" />
            <circle cx="31" cy="70" r="2.2" fill="#FFF" />
            {/* Beak */}
            <polygon points="25,74 27,74 26,78" fill="#F59E0B" />
            {/* Wing flappers */}
            <path d="M 12,68 C 8,63 -2,75 14,79 Z" fill="#334155" />
          </motion.g>
        )}

        {accessoryId === 'dragon_pet' && (
          <motion.g
            animate={animate ? { y: [4, -4, 4] } : {}}
            transition={{ repeat: Infinity, duration: 2.8, ease: "easeInOut" }}
          >
            {/* Shoulder Fire Dragon sitting */}
            <path d="M 172,130 Q 155,105 145,130 Z" fill="#DC2626" /> {/* Tail */}
            {/* Dragon Body */}
            <rect x="145" y="125" width="22" height="28" rx="8" fill="#DC2626" />
            {/* Small Head */}
            <rect x="138" y="110" width="18" height="18" rx="5" fill="#EF4444" />
            {/* Eyes */}
            <circle cx="145" cy="116" r="2.5" fill="#FBBF24" />
            <circle cx="145" cy="116" r="1" fill="#000" />
            {/* Flame Breath */}
            <path d="M 136,118 Q 120,118 126,124 Z" fill="#F97316" />
            <path d="M 136,118 Q 124,116 130,121 Z" fill="#EF4444" />
          </motion.g>
        )}
      </svg>
    </div>
  );
};

export const AvatarCustomizer: React.FC<AvatarCustomizerProps> = ({
  config,
  unlockedItemIds,
  points,
  onUpdate
}) => {
  // Grab unlocked assets from reward catalog
  const unlockedAccessories = REWARD_ITEMS.filter(
    item => item.category === 'accessory' && (item.cost === 0 || unlockedItemIds.includes(item.id))
  );

  const unlockedBackgrounds = REWARD_ITEMS.filter(
    item => item.category === 'background' && (item.cost === 0 || unlockedItemIds.includes(item.id))
  );

  const EYES_OPTIONS = [
    { id: 'happy', label: '😊 Happy', desc: 'Warm structural arcs' },
    { id: 'glasses', label: '👓 Smart', desc: 'Round studious rims' },
    { id: 'cool', label: '🕶️ Cool', desc: 'Dark sleek styling shades' },
    { id: 'wink', label: '😉 Playful', desc: 'Humorous wink' },
    { id: 'star', label: '🤩 Sparkly', desc: 'Shiny stars of inspiration' }
  ];

  const HAIR_OPTIONS = [
    { id: 'classic', label: '👨‍💼 Classic' },
    { id: 'spiky', label: '🔥 Spiky' },
    { id: 'curls', label: '🌀 Curls' },
    { id: 'ponytail', label: '👱‍♀️ Ponytail' },
    { id: 'none', label: '🥚 Smooth' }
  ];

  const OUTFIT_OPTIONS = [
    { id: 'casual', label: '👕 Casual Shirt' },
    { id: 'hero', label: '🛡️ Hero Armor' },
    { id: 'wizard', label: '🔮 Mystic Robes' },
    { id: 'astronaut', label: '🚀 Spacesuit' },
    { id: 'tunic', label: '📜 Scholar Tunic' }
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-white p-2">
      {/* LEFT ASPECT: PREVIEW PORTRAIT */}
      <div className="lg:col-span-4 flex flex-col items-center justify-start bg-slate-900/60 p-6 rounded-2xl border border-slate-800">
        <h3 className="text-xl font-semibold mb-4 flex items-center gap-2 text-sky-400">
          <Sparkles className="w-5 h-5 text-yellow-400" />
          Current Profile
        </h3>

        <AvatarRenderer config={config} className="w-56 h-56 lg:w-64 lg:h-64 shadow-2xl mb-4" />

        <div className="text-center">
          <p className="text-sm text-slate-400 font-mono">Customized Gear</p>
          <div className="flex flex-wrap gap-2 justify-center mt-2">
            <span className="px-2 py-1 bg-slate-800 rounded text-xs text-yellow-400 border border-slate-700 font-semibold uppercase tracking-wider">
              {REWARD_ITEMS.find(i => i.id === config.accessoryId)?.name || 'Basic'}
            </span>
            <span className="px-2 py-1 bg-slate-800 rounded text-xs text-emerald-400 border border-slate-700 font-semibold uppercase tracking-wider">
              {REWARD_ITEMS.find(i => i.id === config.backgroundId)?.name || 'Slate Classroom'}
            </span>
          </div>
        </div>
      </div>

      {/* RIGHT ASPECT: CONTROLS PALETTE */}
      <div className="lg:col-span-8 flex flex-col gap-6 bg-slate-900/40 p-6 rounded-3xl border border-slate-800 max-h-[600px] overflow-y-auto">
        <div className="border-b border-slate-800 pb-3">
          <h2 className="text-2xl font-bold tracking-tight text-white flex items-center gap-2">
            <Palette className="w-6 h-6 text-indigo-400" />
            Character Wardrobe
          </h2>
          <p className="text-sm text-slate-400 mt-1">
            Personalize your look. Unlock extra premium gear and backgrounds inside the Item Shop using math scores!
          </p>
        </div>

        {/* 1. PHYSICAL LOOKS */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">1. Physical Looks</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Eyes Style */}
            <div className="bg-slate-800/40 p-3 rounded-lg border border-slate-700/50">
              <label className="text-sm font-medium block mb-2 text-slate-300">Eyes Design</label>
              <select
                value={config.eyesStyle}
                onChange={(e) => onUpdate({ eyesStyle: e.target.value as any })}
                className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                {EYES_OPTIONS.map(opt => (
                  <option key={opt.id} value={opt.id}>{opt.label}</option>
                ))}
              </select>
            </div>

            {/* Hair Style */}
            <div className="bg-slate-800/40 p-3 rounded-lg border border-slate-700/50">
              <label className="text-sm font-medium block mb-2 text-slate-300">Hair Cut</label>
              <select
                value={config.hairStyle}
                onChange={(e) => onUpdate({ hairStyle: e.target.value as any })}
                className="w-full bg-slate-900 border border-slate-700 rounded px-2.5 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
              >
                {HAIR_OPTIONS.map(opt => (
                  <option key={opt.id} value={opt.id}>{opt.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* 2. COLOR SWATCHES */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">2. Color Palettes</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Skin Tone */}
            <div className="bg-slate-800/40 p-3 rounded-lg border border-slate-700/50">
              <span className="text-xs font-semibold text-slate-300 block mb-2">Skin Tone</span>
              <div className="flex gap-1.5 flex-wrap">
                {SKIN_COLORS.map(color => (
                  <button
                    key={color}
                    onClick={() => onUpdate({ skinColor: color })}
                    style={{ backgroundColor: color }}
                    className={`w-6 h-6 rounded-full border-2 ${config.skinColor === color ? 'border-white scale-110 shadow-lg' : 'border-transparent hover:scale-105'}`}
                  />
                ))}
              </div>
            </div>

            {/* Hair Color */}
            <div className="bg-slate-800/40 p-3 rounded-lg border border-slate-700/50">
              <span className="text-xs font-semibold text-slate-300 block mb-2">Hair Color</span>
              <div className="flex gap-1.5 flex-wrap">
                {HAIR_COLORS.map(color => (
                  <button
                    key={color}
                    onClick={() => onUpdate({ hairColor: color })}
                    style={{ backgroundColor: color }}
                    className={`w-6 h-6 rounded-full border-2 ${config.hairColor === color ? 'border-white scale-110 shadow-lg' : 'border-transparent hover:scale-105'}`}
                  />
                ))}
              </div>
            </div>

            {/* Outfit Color */}
            <div className="bg-slate-800/40 p-3 rounded-lg border border-slate-700/50">
              <span className="text-xs font-semibold text-slate-300 block mb-2">Outfit Tint</span>
              <div className="flex gap-1.5 flex-wrap">
                {OUTFIT_COLORS.map(color => (
                  <button
                    key={color}
                    onClick={() => onUpdate({ outfitColor: color })}
                    style={{ backgroundColor: color }}
                    className={`w-6 h-6 rounded-full border-2 ${config.outfitColor === color ? 'border-white scale-110 shadow-lg' : 'border-transparent hover:scale-105'}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 3. CLOTHING STYLES */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">3. Suit & Outfit Styles</h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-2.5">
            {OUTFIT_OPTIONS.map(opt => (
              <button
                key={opt.id}
                onClick={() => onUpdate({ outfitStyle: opt.id as any })}
                className={`py-2 px-3 rounded-xl text-xs font-medium border text-center transition-all ${config.outfitStyle === opt.id ? 'bg-sky-500/20 border-sky-400 text-sky-200' : 'bg-slate-800/30 border-slate-700/70 hover:bg-slate-800/60 text-slate-300'}`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* 4. PREMIUM HANDHELD / PETS ACCESSORIES */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
            4. Unlocked Accessories ({unlockedAccessories.length - 1} unlocked)
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {REWARD_ITEMS.filter(i => i.category === 'accessory').map(item => {
              const isUnlocked = item.cost === 0 || unlockedItemIds.includes(item.id);
              const isSelected = config.accessoryId === item.id;

              return (
                <button
                  key={item.id}
                  disabled={!isUnlocked}
                  onClick={() => onUpdate({ accessoryId: item.id })}
                  className={`flex items-center gap-3 p-2.5 rounded-xl border text-left transition-all ${
                    isSelected
                      ? 'bg-amber-500/10 border-amber-500/80 text-amber-200'
                      : isUnlocked
                      ? 'bg-slate-800/40 border-slate-700/55 hover:bg-slate-800/70 text-slate-200'
                      : 'bg-slate-900/80 border-slate-800/90 text-slate-500 cursor-not-allowed opacity-60'
                  }`}
                >
                  <span className="text-2xl">{item.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold truncate">{item.name}</p>
                    <p className="text-xs text-slate-400 truncate">{item.description}</p>
                  </div>
                  <div className="flex-shrink-0">
                    {isSelected ? (
                      <Check className="w-5 h-5 text-amber-500" />
                    ) : !isUnlocked ? (
                      <div className="flex items-center gap-1 text-[11px] font-mono text-amber-500/90 bg-amber-500/15 py-0.5 px-1.5 rounded">
                        <Lock className="w-3 h-3" />
                        {item.cost}
                      </div>
                    ) : null}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 5. DYNAMIC PRESTIGE BACKGROUNDS */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">
            5. Unlocked Adventure Backgrounds ({unlockedBackgrounds.length - 1} unlocked)
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {REWARD_ITEMS.filter(i => i.category === 'background').map(item => {
              const isUnlocked = item.cost === 0 || unlockedItemIds.includes(item.id);
              const isSelected = config.backgroundId === item.id;

              return (
                <button
                  key={item.id}
                  disabled={!isUnlocked}
                  onClick={() => onUpdate({ backgroundId: item.id })}
                  className={`flex items-center gap-3 p-2.5 rounded-xl border text-left transition-all ${
                    isSelected
                      ? 'bg-emerald-500/10 border-emerald-500/80 text-emerald-200'
                      : isUnlocked
                      ? 'bg-slate-800/40 border-slate-700/55 hover:bg-slate-800/70 text-slate-200'
                      : 'bg-slate-900/80 border-slate-800/90 text-slate-500 cursor-not-allowed opacity-60'
                  }`}
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center text-xl font-bold shadow"
                    style={{ backgroundColor: item.previewColor || '#475569' }}
                  >
                    {item.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold truncate">{item.name}</p>
                    <p className="text-xs text-slate-400 truncate">{item.description}</p>
                  </div>
                  <div className="flex-shrink-0">
                    {isSelected ? (
                      <Check className="w-5 h-5 text-emerald-400" />
                    ) : !isUnlocked ? (
                      <div className="flex items-center gap-1 text-[11px] font-mono text-amber-500/90 bg-amber-500/15 py-0.5 px-1.5 rounded">
                        <Lock className="w-3 h-3" />
                        {item.cost}
                      </div>
                    ) : null}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
