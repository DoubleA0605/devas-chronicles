// Core Constants, Element Definitions, Rarity Rules, Icon Mappings & Default Keybinds
export const TILE_SIZE = 64;
export const WORLD_TILES = 112;
export const WORLD_PX = TILE_SIZE * WORLD_TILES;

export const MAX_COST = 20;
export const MAX_MAIN_WEAPONS = 3;
export const MAX_OFFHANDS = 2;
export const MAX_TACTICAL_SLOTS = 3; // 3 Shared Gadget / Spell Slots!
export const MAX_GADGET_SLOTS = 3;
export const MAX_ABILITY_ITEMS = 1;  // Strictly 1 Ability Item Slot!
export const MAX_PLAYERS = 5;

// 2x Global Attack Speed + Archetype Multipliers (3x Melee DMG, +20% Melee Range, 2x Dagger ATK SPD, 3x Faster Bow LT, 2x Magic DMG, 1.5x Faster Wand ATK SPD, 3x Mana Regen!)
export const ATK_INTERVAL_MULT = 0.5;
export const MELEE_DMG_MULT = 3.0;
export const MELEE_RANGE_MULT = 1.20;
export const DAGGER_ATK_SPD_MULT = 2.0;
export const DAGGER_INTERVAL_FACTOR = ATK_INTERVAL_MULT / DAGGER_ATK_SPD_MULT;
export const BOW_LT_DIV = 3.0;
export const BOW_LT_FACTOR = ATK_INTERVAL_MULT / BOW_LT_DIV;
export const MAGIC_DMG_MULT = 2.0;
export const WAND_ATK_SPD_DIV = 1.5;
export const WAND_INTERVAL_FACTOR = ATK_INTERVAL_MULT / WAND_ATK_SPD_DIV;
export const MANA_REGEN_MULT = 3.0;

export const RESONANCE_CAP = {
  legendary: 5,
  mythic: 10
};

export const RESONANCE_OVERFLOW_GOLD = {
  legendary: 350,
  mythic: 1200
};

export const RUN_DURATION_SEC = 1500;
export const BOSS_TIMESTAMPS = [
  { time: 300,  bossPool: ['boss_colossus', 'boss_pegasus', 'boss_hive_queen'], label: '05:00 先鋒首領降臨' },
  { time: 600,  bossPool: ['boss_selene', 'boss_waltz', 'boss_jormungandr'],    label: '10:00 區域首領降臨' },
  { time: 900,  bossPool: ['boss_muramasa', 'boss_shamash', 'boss_pegasus'],    label: '15:00 災厄領主降臨' },
  { time: 1200, bossPool: ['boss_jormungandr', 'boss_shamash', 'boss_muramasa'], label: '20:00 遺跡古神降臨' },
  { time: 1500, bossPool: ['boss_destroyer_dragon', 'boss_proto_destroyer'],    label: '25:00 終局神話首領降臨', isFinal: true }
];

export const RARITY = {
  common:    { id: 'common',    name: '普通', color: '#FFFFFF', bg: 'linear-gradient(145deg, #252a36, #191d26)', glow: 'rgba(255,255,255,0.2)' },
  uncommon:  { id: 'uncommon',  name: '優秀', color: '#55FF55', bg: 'linear-gradient(145deg, #1b3624, #122418)', glow: 'rgba(85,255,85,0.28)' },
  rare:      { id: 'rare',      name: '精良', color: '#5599FF', bg: 'linear-gradient(145deg, #1a2c4d, #111d33)', glow: 'rgba(85,153,255,0.32)' },
  epic:      { id: 'epic',      name: '史詩', color: '#B84DFF', bg: 'linear-gradient(145deg, #321a4d, #1e1030)', glow: 'rgba(184,77,255,0.38)' },
  legendary: { id: 'legendary', name: '傳說', color: '#FFAA00', bg: 'linear-gradient(145deg, #4a3210, #291c08)', glow: 'rgba(255,170,0,0.48)' },
  mythic:    { id: 'mythic',    name: '神話', color: '#FF2222', bg: 'linear-gradient(145deg, #4f1010, #2b0707)', glow: 'rgba(255,34,34,0.58)' }
};

export const ELEMENTS = {
  fire:  { id: 'fire',  name: '火', en: 'Fire',  color: '#FF4D36', icon: 'cat_fire',  effIcon: 'eff_burn',      debuff: 'burn',      debuffName: '燃燒', duration: 5.0, canReact: true },
  water: { id: 'water', name: '水', en: 'Water', color: '#36D6FF', icon: 'cat_water', effIcon: 'eff_freeze',    debuff: 'freeze',    debuffName: '冰凍', duration: 5.0, canReact: true },
  wind:  { id: 'wind',  name: '風', en: 'Wind',  color: '#55FF66', icon: 'cat_wind',  effIcon: 'eff_paralysis', debuff: 'paralysis', debuffName: '麻痹', duration: 1.0, canReact: true },
  earth: { id: 'earth', name: '土', en: 'Earth', color: '#BA6630', icon: 'cat_earth', effIcon: 'eff_poison',    debuff: 'poison',    debuffName: '劇毒', duration: 5.0, canReact: true },
  light: { id: 'light', name: '光', en: 'Light', color: '#FFF570', icon: 'cat_light', effIcon: 'eff_seal',      debuff: 'seal',      debuffName: '封印', duration: 10.0, canReact: false },
  dark:  { id: 'dark',  name: '暗', en: 'Dark',  color: '#9B4DFF', icon: 'cat_dark',  effIcon: 'eff_chaos',     debuff: 'chaos',     debuffName: '混沌', duration: 10.0, canReact: false }
};

export const ELEMENT_KEYS = ['fire', 'water', 'wind', 'earth', 'light', 'dark'];
export const CLASSICAL_ELEMENTS = ['fire', 'water', 'wind', 'earth'];

export const REACTIONS = {
  vaporize:  { id: 'vaporize',  name: '蒸發 Vaporize',  color: '#FF9966', cd: 5.0, desc: '立即 6.0 真實傷害 + 減速 10% (2.5s)' },
  fission:   { id: 'fission',   name: '裂變 Fission',   color: '#FF7733', cd: 5.0, desc: '立即 8.0 真實傷害 + 範圍爆炸震退' },
  electrify: { id: 'electrify', name: '導電 Electrify', color: '#66FFFF', cd: 5.0, desc: '[單向:冰凍+風] 6.0 真實傷害 + 連鎖半徑5格冰凍目標 (6.0×N 真傷 + 1s麻痹)' },
  erosion:   { id: 'erosion',   name: '侵蝕 Erosion',   color: '#A8E05F', cd: 5.0, desc: '全元素韌性上限 -75% (10s)' },
  sprout:    { id: 'sprout',    name: '萌發 Sprout',    color: '#44EE88', cd: 5.0, desc: '3%最大HP傷害 + 回復自身6%HP + 對目標+15%吸血 (5s)' },
  decay:     { id: 'decay',     name: '衰敗 Decay',     color: '#995533', cd: 5.0, desc: '-100%治療率 + 每秒0.5%當前HP真實傷害 (10s)' }
};

export const SIX_STATS = [
  { id: 'health',   name: '生命值', short: 'HP',      icon: 'hud_heart',   color: '#FC8181', desc: '+3 HP / 點 (上限 6 點 = +18 HP)' },
  { id: 'defense',  name: '防禦值', short: 'DEF',     icon: 'eff_shield',  color: '#63B3ED', desc: '+3 物理 DEF / 點 (上限 6 點 = +18 DEF)' },
  { id: 'strength', name: '力量值', short: 'STR',     icon: 'eff_sword',   color: '#FF7755', desc: '+3 全系 STR / 點 (上限 6 點 = +18 STR)' },
  { id: 'mana',     name: '魔力值', short: 'Mana',    icon: 'cat_mana',    color: '#B794F4', desc: '+1000 Max / +750 Base Mana / 點' },
  { id: 'stamina',  name: '耐力值', short: 'Stamina', icon: 'ico_stamina', color: '#F6E05E', desc: '+500 Stamina & +1% 回復 / 點' },
  { id: 'speed',    name: '速度值', short: 'SPD',     icon: 'ico_speed',   color: '#4FD1C5', desc: '+2.5% 移速 / 點 (上限 6 點 = +15% SPD)' }
];

export const MATERIALS = {
  wood:          { id: 'wood',          name: '木材',   color: '#C28B4E', icon: 'mat_wood' },
  stone:         { id: 'stone',         name: '石材',   color: '#9EA7B0', icon: 'mat_stone' },
  iron:          { id: 'iron',          name: '鐵礦',   color: '#D8E3EC', icon: 'mat_iron' },
  bone:          { id: 'bone',          name: '骨核',   color: '#E8E2C8', icon: 'mat_bone' },
  crystal_fire:  { id: 'crystal_fire',  name: '火魔晶', color: '#FF4D36', icon: 'mat_crystal_fire' },
  crystal_water: { id: 'crystal_water', name: '水魔晶', color: '#36D6FF', icon: 'mat_crystal_water' },
  crystal_wind:  { id: 'crystal_wind',  name: '風魔晶', color: '#55FF66', icon: 'mat_crystal_wind' },
  crystal_earth: { id: 'crystal_earth', name: '土魔晶', color: '#BA6630', icon: 'mat_crystal_earth' },
  crystal_light: { id: 'crystal_light', name: '光魔晶', color: '#FFF570', icon: 'mat_crystal_light' },
  crystal_dark:  { id: 'crystal_dark',  name: '暗魔晶', color: '#9B4DFF', icon: 'mat_crystal_dark' }
};

export const PLAYER_COLORS = ['#63B3ED', '#FC8181', '#68D391', '#B794F4', '#F6E05E'];

export const DEFAULT_KEYBINDS = {
  dash: 'Space',
  skillE: 'KeyE',
  shieldBlock: 'KeyF',
  ultimate: 'KeyQ',
  spell: 'KeyR',
  gadget: 'KeyG',
  tactical1: 'Digit4',
  tactical2: 'Digit5',
  tactical3: 'Digit6',
  offhandSwap: 'KeyX',
  handSwap: 'KeyV',
  ping: 'KeyP',
  autoAim: 'KeyT',
  autoAttack: 'KeyY',
  buildMenu: 'KeyB',
  craftMenu: 'KeyC',
  backpack: 'Tab',
  perksMenu: 'KeyK',
  manaCharge: 'ShiftLeft'
};
