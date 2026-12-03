/* Auto-generated bundle from web_game/src/ — Edit modular files in src/ and run: node build.mjs */
(function() {
  "use strict";
  const __factories = Object.create(null);
  const __cache = Object.create(null);
  function __require(id) {
    if (__cache[id]) return __cache[id].exports;
    const mod = { exports: {} };
    __cache[id] = mod;
    if (!__factories[id]) throw new Error("Missing module: " + id);
    __factories[id](mod.exports, __require);
    return mod.exports;
  }

  // ==================== MODULE: ./constants.js ====================
  __factories["./constants.js"] = function(__exports, __require) {
// Core Constants, Element Definitions, Rarity Rules & Default Keybinds for Devas Web

const TILE_SIZE = 64;
const WORLD_TILES = 112; // 112x112 tiles = 7168x7168 world
const WORLD_PX = TILE_SIZE * WORLD_TILES;

const MAX_COST = 20;
const MAX_MAIN_WEAPONS = 3;
const MAX_OFFHANDS = 2;
const MAX_PLAYERS = 5;

const RESONANCE_CAP = {
  legendary: 20,
  mythic: 100
};

const RESONANCE_OVERFLOW_GOLD = {
  legendary: 350,
  mythic: 1200
};

const RUN_DURATION_SEC = 1500; // 25:00 HoloCure-style survival timeline (Bosses at 10:00, 20:00, 25:00 + Altar summon)
const BOSS_TIMESTAMPS = [
  { time: 600, bossId: 'boss_colossus', label: '10:00 區域首領：晶脈巨像' },
  { time: 1200, bossId: 'boss_selene', label: '20:00 遺跡首領：塞勒涅之影' },
  { time: 1500, bossId: 'boss_destroyer_dragon', label: '25:00 終局神話首領：毀滅者魔龍', isFinal: true }
];

const RARITY = {
  common:    { id: 'common',    name: '普通 Common',    color: '#FFFFFF', bg: '#2c313a' },
  uncommon:  { id: 'uncommon',  name: '優秀 Uncommon',  color: '#55FF55', bg: '#1e3824' },
  rare:      { id: 'rare',      name: '精良 Rare',      color: '#5599FF', bg: '#1c2d4a' },
  epic:      { id: 'epic',      name: '史詩 Epic',      color: '#B84DFF', bg: '#321b47' },
  legendary: { id: 'legendary', name: '傳說 Legendary', color: '#FFAA00', bg: '#473214' },
  mythic:    { id: 'mythic',    name: '神話 Mythic',    color: '#CC1111', bg: '#451212' }
};

const ELEMENTS = {
  fire:  { id: 'fire',  name: '火', en: 'Fire',  color: '#FF4D36', debuff: 'burn',      debuffName: '燃燒', duration: 5.0, canReact: true },
  water: { id: 'water', name: '水', en: 'Water', color: '#36D6FF', debuff: 'freeze',    debuffName: '冰凍', duration: 5.0, canReact: true },
  wind:  { id: 'wind',  name: '風', en: 'Wind',  color: '#55FF66', debuff: 'paralysis', debuffName: '麻痹', duration: 1.0, canReact: true },
  earth: { id: 'earth', name: '土', en: 'Earth', color: '#BA6630', debuff: 'poison',    debuffName: '劇毒', duration: 5.0, canReact: true },
  light: { id: 'light', name: '光', en: 'Light', color: '#FFF570', debuff: 'seal',      debuffName: '封印', duration: 10.0, canReact: false },
  dark:  { id: 'dark',  name: '暗', en: 'Dark',  color: '#9B4DFF', debuff: 'chaos',     debuffName: '混沌', duration: 10.0, canReact: false }
};

const ELEMENT_KEYS = ['fire', 'water', 'wind', 'earth', 'light', 'dark'];
const CLASSICAL_ELEMENTS = ['fire', 'water', 'wind', 'earth'];

const REACTIONS = {
  vaporize:  { id: 'vaporize',  name: '蒸發 Vaporize',  color: '#FF9966', cd: 5.0, desc: '立即 6.0 真實傷害 + 減速 10% (2.5s)' },
  fission:   { id: 'fission',   name: '裂變 Fission',   color: '#FF7733', cd: 5.0, desc: '立即 8.0 真實傷害 + 範圍爆炸震退' },
  electrify: { id: 'electrify', name: '導電 Electrify', color: '#66FFFF', cd: 5.0, desc: '[單向:冰凍+風] 6.0 真實傷害 + 連鎖半徑5格冰凍目標 (6.0×N 真傷 + 1s麻痹)' },
  erosion:   { id: 'erosion',   name: '侵蝕 Erosion',   color: '#A8E05F', cd: 5.0, desc: '全元素韌性上限 -75% (10s)' },
  sprout:    { id: 'sprout',    name: '萌發 Sprout',    color: '#44EE88', cd: 5.0, desc: '3%最大HP傷害 + 回復自身6%HP + 對目標+15%吸血 (5s)' },
  decay:     { id: 'decay',     name: '衰敗 Decay',     color: '#995533', cd: 5.0, desc: '-100%治療率 + 每秒0.5%當前HP真實傷害 (10s)' }
};

const SIX_STATS = [
  { id: 'health',   name: '❤ 生命值', short: 'HP',      desc: '每點 +3 HP (上限 6 點 = +18 HP)' },
  { id: 'defense',  name: '⛨ 防禦值', short: 'DEF',     desc: '每點 +3 物理 DEF (上限 6 點 = +18 DEF)' },
  { id: 'strength', name: '🗡 力量值', short: 'STR',     desc: '每點 +3 近戰/弓/法杖 STR (上限 6 點 = +18 STR)' },
  { id: 'mana',     name: '🧪 魔力值', short: 'Mana',    desc: '每點 +1000 Max Mana 及 +750 Base Mana' },
  { id: 'stamina',  name: '🍖 耐力值', short: 'Stamina', desc: '每點 +500 Max Stamina 及 +1% 耐力回復' },
  { id: 'speed',    name: '⚡ 速度',   short: 'SPD',     desc: '每點 +2.5% 移動速度 (上限 6 點 = +15% SPD)' }
];

const MATERIALS = {
  wood:          { id: 'wood',          name: '木材',     color: '#C28B4E', icon: '🪵' },
  stone:         { id: 'stone',         name: '石材',     color: '#9EA7B0', icon: '🪨' },
  iron:          { id: 'iron',          name: '鐵礦',     color: '#D8E3EC', icon: '⛏️' },
  bone:          { id: 'bone',          name: '魔物骨核', color: '#E8E2C8', icon: '🦴' },
  crystal_fire:  { id: 'crystal_fire',  name: '火魔晶',   color: '#FF4D36', icon: '🔥' },
  crystal_water: { id: 'crystal_water', name: '水魔晶',   color: '#36D6FF', icon: '💧' },
  crystal_wind:  { id: 'crystal_wind',  name: '風魔晶',   color: '#55FF66', icon: '🌪️' },
  crystal_earth: { id: 'crystal_earth', name: '土魔晶',   color: '#BA6630', icon: '🌿' },
  crystal_light: { id: 'crystal_light', name: '光魔晶',   color: '#FFF570', icon: '✨' },
  crystal_dark:  { id: 'crystal_dark',  name: '暗魔晶',   color: '#9B4DFF', icon: '🌑' }
};

const DEFAULT_KEYBINDS = {
  dash: 'Space',
  skillE: 'KeyE',       // Replaces original Devas Shift / Double-Shift weapon & flag active skills
  shieldBlock: 'KeyF',  // Independent Offhand Shield Normal Block / Perfect Parry
  ultimate: 'KeyQ',     // Ultimate release
  spell: 'KeyR',        // Cast equipped Spell
  spellCycle: 'KeyZ',   // Cycle equipped Spell if > 1
  gadget: 'KeyG',       // Use active Gadget
  abilitySlot: 'KeyV',  // Cycle equipped Ability Slot item
  offhandSwap: 'KeyX',  // Swap Offhand 1 <-> 2
  autoAim: 'KeyT',      // Toggle Auto-Aim vs Manual Cursor Aim
  buildMenu: 'KeyB',    // Build Menu
  craftMenu: 'KeyC',    // Crafting & Crystal Forging Menu
  backpack: 'Tab',      // Unlimited In-Run Backpack & Cost Loadout
  manaCharge: 'ShiftLeft' // Hold to brute-force convert Stamina -> Mana above BaseMana
};

__exports.TILE_SIZE = TILE_SIZE;
__exports.WORLD_TILES = WORLD_TILES;
__exports.WORLD_PX = WORLD_PX;
__exports.MAX_COST = MAX_COST;
__exports.MAX_MAIN_WEAPONS = MAX_MAIN_WEAPONS;
__exports.MAX_OFFHANDS = MAX_OFFHANDS;
__exports.MAX_PLAYERS = MAX_PLAYERS;
__exports.RESONANCE_CAP = RESONANCE_CAP;
__exports.RESONANCE_OVERFLOW_GOLD = RESONANCE_OVERFLOW_GOLD;
__exports.RUN_DURATION_SEC = RUN_DURATION_SEC;
__exports.BOSS_TIMESTAMPS = BOSS_TIMESTAMPS;
__exports.RARITY = RARITY;
__exports.ELEMENTS = ELEMENTS;
__exports.ELEMENT_KEYS = ELEMENT_KEYS;
__exports.CLASSICAL_ELEMENTS = CLASSICAL_ELEMENTS;
__exports.REACTIONS = REACTIONS;
__exports.SIX_STATS = SIX_STATS;
__exports.MATERIALS = MATERIALS;
__exports.DEFAULT_KEYBINDS = DEFAULT_KEYBINDS;
  };

  // ==================== MODULE: ./data/items_perks.js ====================
  __factories["./data/items_perks.js"] = function(__exports, __require) {
// Complete Original Devas Perks, Signatures, Ability Items, Spells, Gadgets & 15 Ultimates
// Verified against devas_complete_feature_guide.md §6 - §7 & lore/zh_tw.json

const PERKS = [
  { id: 'shield_1', name: '盾牌 I', cost: 1, goldPrice: 120, color: '#00AAAA', desc: '副手裝備盾牌時 +10 DEF' },
  { id: 'shield_2', name: '盾牌 II', cost: 2, goldPrice: 240, color: '#00AAAA', desc: '副手裝備盾牌時 +20 DEF' },
  { id: 'shield_3', name: '盾牌 III', cost: 4, goldPrice: 480, color: '#00AAAA', desc: '副手裝備盾牌時 +40 DEF' },
  { id: 'warrior_1', name: '戰士 I', cost: 1, goldPrice: 120, color: '#FF5733', desc: '不持盾牌時 +5 近戰 STR' },
  { id: 'warrior_2', name: '戰士 II', cost: 3, goldPrice: 360, color: '#FF5733', desc: '不持盾牌時 +15 近戰 STR' },
  { id: 'shooter_1', name: '射手 I', cost: 1, goldPrice: 120, color: '#68D391', desc: '不持盾牌時 +5 弓箭 STR' },
  { id: 'shooter_2', name: '射手 II', cost: 3, goldPrice: 360, color: '#68D391', desc: '不持盾牌時 +15 弓箭 STR' },
  { id: 'mage_1', name: '法師 I', cost: 1, goldPrice: 120, color: '#63B3ED', desc: '不持盾牌時 +5 法杖 STR' },
  { id: 'mage_2', name: '法師 II', cost: 3, goldPrice: 360, color: '#63B3ED', desc: '不持盾牌時 +15 法杖 STR' },
  { id: 'quick_aim_1', name: '快速瞄準 I', cost: 1, goldPrice: 150, color: '#F6E05E', desc: '拉弓時間 > 0.5s 時減少 10% 蓄力時間' },
  { id: 'quick_aim_2', name: '快速瞄準 II', cost: 2, goldPrice: 280, color: '#F6E05E', desc: '拉弓時間 > 0.5s 時減少 20% 蓄力時間' },
  { id: 'quick_aim_3', name: '快速瞄準 III', cost: 3, goldPrice: 420, color: '#F6E05E', desc: '拉弓時間 > 0.5s 時減少 30% 蓄力時間' },
  { id: 'ranger_1', name: '遊俠 I', cost: 1, goldPrice: 140, color: '#9AE6B4', desc: '+60 弓箭與遠程額外射程' },
  { id: 'ranger_2', name: '遊俠 II', cost: 2, goldPrice: 260, color: '#9AE6B4', desc: '+120 弓箭與遠程額外射程' },
  { id: 'ranger_3', name: '遊俠 III', cost: 3, goldPrice: 380, color: '#9AE6B4', desc: '+180 弓箭與遠程額外射程' },
  { id: 'magic_string_1', name: '魔弦 I', cost: 1, goldPrice: 150, color: '#B794F4', desc: '不持盾 +1500 Base Mana，常駐 +500 Stamina' },
  { id: 'magic_string_2', name: '魔弦 II', cost: 2, goldPrice: 280, color: '#B794F4', desc: '不持盾 +2500 Base Mana，常駐 +1500 Stamina' },
  { id: 'magic_string_3', name: '魔弦 III', cost: 3, goldPrice: 420, color: '#B794F4', desc: '不持盾 +3500 Base Mana，常駐 +2500 Stamina' },
  { id: 'totem_of_hope_1', name: '希望圖騰 I', cost: 1, goldPrice: 160, color: '#FBD38D', desc: '所有法陣與圖騰柱持續時間延長 +5 秒' },
  { id: 'totem_of_hope_2', name: '希望圖騰 II', cost: 2, goldPrice: 300, color: '#FBD38D', desc: '所有法陣與圖騰柱持續時間延長 +10 秒' },
  { id: 'wave_sense_1', name: '感知 I', cost: 1, goldPrice: 150, color: '#FFF570', desc: '使 7 格內怪物獲得發光標記 (+15% 易傷)' },
  { id: 'wave_sense_2', name: '感知 II', cost: 3, goldPrice: 340, color: '#FFF570', desc: '使 10 格內怪物獲得發光標記 (+15% 易傷)' },
  { id: 'wave_sense_3', name: '感知 III', cost: 5, goldPrice: 520, color: '#FFF570', desc: '使 15 格內怪物獲得發光標記 (+15% 易傷)' },
  { id: 'vampire_1', name: '吸血鬼 I', cost: 1, goldPrice: 180, color: '#9B4DFF', desc: '-20% 近戰/弓 STR，獲得 +5% 吸血' },
  { id: 'vampire_2', name: '吸血鬼 II', cost: 3, goldPrice: 380, color: '#9B4DFF', desc: '-20% 近戰/弓 STR，獲得 +10% 吸血' },
  { id: 'vampire_3', name: '吸血鬼 III', cost: 6, goldPrice: 680, color: '#9B4DFF', desc: '-20% 近戰/弓 STR，+15% 吸血，擊殺回復目標最大HP 8% (上限18HP)' },
  { id: 'berserker', name: '狂戰士', cost: 3, goldPrice: 360, color: '#FF4D36', desc: 'HP<50% 時 +15 近戰 STR；HP<33% 時 +30 近戰 STR' },
  { id: 'unyielding_heart', name: '不屈之心', cost: 3, goldPrice: 350, color: '#ED8936', desc: 'HP<50% 時 +15% DEF；HP<33% 時 +30% DEF' },
  { id: 'coward', name: '膽小鬼', cost: 4, goldPrice: 400, color: '#4FD1C5', desc: 'HP<50% 時 +15% 移速；HP<33% 時 +30% 移速' },
  { id: 'defender', name: '防守者', cost: 3, goldPrice: 350, color: '#63B3ED', desc: '自身發光聚怪 (-15%速度/傷害)；15格內怪物附加黑暗與 -10% 速度' },
  { id: 'vikings', name: '維京人', cost: 4, goldPrice: 420, color: '#F6AD55', desc: '基礎 +5 近戰 STR，6格內每位隊友額外 +5 近戰 STR' },
  { id: 'soldier', name: '軍人', cost: 4, goldPrice: 400, color: '#FC8181', desc: '最大 HP < 115 時 +20 近戰 STR (近戰 STR 上限鎖定 50)' },
  { id: 'fighter', name: '鬥士', cost: 4, goldPrice: 400, color: '#F687B3', desc: 'DEF < 20 時 +20 近戰 STR (近戰 STR 上限鎖定 50)' },
  { id: 'resistor', name: '電阻器', cost: 4, goldPrice: 420, color: '#66FFFF', desc: '當自身帶有任一負面效果時 +30 近戰 STR' },
  { id: 'aether_substance', name: '以太物質', cost: 4, goldPrice: 450, color: '#E2E8F0', desc: 'DEF 上限鎖定 ≤ 0；HP > 99% 時常駐隱形 (怪物失去仇恨鎖定)' },
  { id: 'awakened', name: '覺者', cost: 4, goldPrice: 480, color: '#B794F4', desc: '+50% 魔法傷害與 +50% Base Mana (自身承受微弱致盲暗角)' },
  { id: 'drip_of_acheron', name: '黃泉之淚', cost: 4, goldPrice: 400, color: '#4299E1', desc: '12 格內怪物治療回復率降低 -50%' },
  { id: 'wanderer', name: '遊子', cost: 5, goldPrice: 500, color: '#68D391', desc: '+30 弓箭 STR (4格內每有1名其他玩家 -10 弓箭 STR)' },
  { id: 'tank', name: '坦克', cost: 5, goldPrice: 520, color: '#A0AEC0', desc: '+20 DEF & +20 HP，6格內每位隊友額外提供 +12 DEF' },
  { id: 'guardian', name: '守衛者', cost: 5, goldPrice: 520, color: '#F6E05E', desc: '+30 HP；自身 HP > 30% 時，12格內隊友獲得 +30 DEF' },
  { id: 'rose_of_void', name: '奈落之瑰', cost: 5, goldPrice: 580, color: '#D53F8C', desc: '12 格範圍內所有怪物防禦力降低 -50%！' },
  { id: 'cast_off', name: '蛻殻', cost: 6, goldPrice: 620, color: '#FF4D36', desc: 'HP < 50% 時防禦歸零，爆發獲得 +50 近戰 STR 與 +20% 速度！' },
  { id: 'pearl_of_abyss', name: '虛淵珍珠', cost: 6, goldPrice: 600, color: '#805AD5', desc: '12 格範圍內所有怪物攻擊傷害降低 -25%' },
  { id: 'book_of_wisdom', name: '智慧之書', cost: 6, goldPrice: 640, color: '#ECC94B', desc: '自身 -30% 耐力上限；自身與12格內隊友獲得 +25% 全屬性 EM！' },
  { id: 'shelter', name: '庇護所', cost: 7, goldPrice: 700, color: '#90CDF4', desc: '自身 +60 HP (攻速略減)；HP > 40% 時 7格內隊友獲得隱形保護' },
  { id: 'battle_flag', name: '戰旗 <三模式>', cost: 4, goldPrice: 460, color: '#F56565', desc: '自身發光聚怪，隨主武器[E]同步切換：攻擊(+40近戰STR) / 防禦(+40 DEF) / 輔助(回血+50%基礎魔力)' },
  { id: 'command_flag', name: '指揮旗 <三模式>', cost: 4, goldPrice: 460, color: '#ED8936', desc: '10格團隊光環：攻擊(隊友+30 STR) / 防禦(隊友+35% DEF) / 撤退(每3s回8HP & +10%速度)' }
];

// 5 Signature Artifacts — Removed Last-Survivor restriction, ONLY obtainable via In-Run 3-Choice Rare Roll!
const SIGNATURES = [
  { id: 'sig_antibiotics', name: '抗生素 Antibiotics', color: '#63B3ED', desc: '【招牌首飾】+100 物理與全元素 DEF，並完全免疫所有負面異常狀態！' },
  { id: 'sig_epiphyte', name: '附生植物 Epiphyte', color: '#48BB78', desc: '【招牌首飾】+100% 自然回復、+50% 吸血，每次擊殺回復自身 8% 最大生命！' },
  { id: 'sig_fiesta', name: '狂歡節 Fiesta', color: '#F687B3', desc: '【招牌首飾】+100% 全六種屬性元素精通 (All EM 翻倍)！' },
  { id: 'sig_lone_wolf', name: '孤狼 Lone Wolf', color: '#FF4D36', desc: '【招牌首飾】+50 近戰與弓箭 STR、+20% 移速、+25% 吸血、減少 50% 技能耐力消耗！' },
  { id: 'sig_nihility', name: '虛無 Nihility', color: '#9B4DFF', desc: '【招牌首飾】HP > 70% 時常駐隱形脫仇恨，並對視野內所有怪物施加黑暗減準！' }
];

// Ability Slot Items — Meta Gold Shop Unlockable, Cycle active slot in-game with [V]
const ABILITY_ITEMS = [
  { id: 'powder_fire_1', name: '火屬性粉末 I', cost: 1, goldPrice: 100, color: '#FF4D36', desc: '激活時：+25% 火屬性近戰 EM (+2.0 保底火EM)' },
  { id: 'powder_water_1', name: '水屬性粉末 I', cost: 1, goldPrice: 100, color: '#36D6FF', desc: '激活時：+25% 水屬性近戰 EM (+2.0 保底水EM)' },
  { id: 'powder_wind_1', name: '風屬性粉末 I', cost: 1, goldPrice: 100, color: '#55FF66', desc: '激活時：+25% 風屬性近戰 EM (+2.0 保底風EM)' },
  { id: 'powder_earth_1', name: '土屬性粉末 I', cost: 1, goldPrice: 100, color: '#BA6630', desc: '激活時：+25% 土屬性近戰 EM (+2.0 保底土EM)' },
  { id: 'powder_fire_2', name: '火屬性粉末 II', cost: 3, goldPrice: 280, color: '#FF4D36', desc: '激活時：+50% 火屬性近戰 EM (+4.0 保底火EM)' },
  { id: 'powder_water_2', name: '水屬性粉末 II', cost: 3, goldPrice: 280, color: '#36D6FF', desc: '激活時：+50% 水屬性近戰 EM (+4.0 保底水EM)' },
  { id: 'powder_wind_2', name: '風屬性粉末 II', cost: 3, goldPrice: 280, color: '#55FF66', desc: '激活時：+50% 風屬性近戰 EM (+4.0 保底風EM)' },
  { id: 'powder_earth_2', name: '土屬性粉末 II', cost: 3, goldPrice: 280, color: '#BA6630', desc: '激活時：+50% 土屬性近戰 EM (+4.0 保底土EM)' },
  { id: 'powder_light_2', name: '光屬性粉末 II', cost: 3, goldPrice: 280, color: '#FFF570', desc: '激活時：+50% 光屬性近戰 EM (+4.0 保底光EM)' },
  { id: 'powder_dark_2', name: '暗屬性粉末 II', cost: 3, goldPrice: 280, color: '#9B4DFF', desc: '激活時：+50% 暗屬性近戰 EM (+4.0 保底暗EM)' },
  { id: 'super_powder', name: '超級粉末', cost: 7, goldPrice: 650, color: '#FF00E0', desc: '激活時：+75% 全近戰屬性 EM，-30 近戰 STR' },
  { id: 'iron_arrow', name: '鐵箭', cost: 1, goldPrice: 100, color: '#FFFFFF', desc: '激活時：+5 弓箭 STR' },
  { id: 'steel_arrow', name: '鋼箭', cost: 2, goldPrice: 200, color: '#B84DFF', desc: '激活時：+10 弓箭 STR' },
  { id: 'gold_arrow', name: '鍍金箭', cost: 3, goldPrice: 300, color: '#FFAA00', desc: '激活時：+20 弓箭 STR' },
  { id: 'lightweight_arrow', name: '輕型箭', cost: 3, goldPrice: 320, color: '#55FF55', desc: '激活時：+9 弓箭 STR、彈速提升、-20% 蓄力時間' },
  { id: 'heavy_arrow', name: '重型箭', cost: 3, goldPrice: 320, color: '#B84DFF', desc: '激活時：+50 弓箭 STR，蓄力時間 +0.4s' },
  { id: 'elem_arrow_fire', name: '火屬性箭矢', cost: 3, goldPrice: 320, color: '#FF4D36', desc: '激活時：+12.5 弓箭 STR 及 +7.0 火屬性弓 EM' },
  { id: 'elem_arrow_water', name: '水屬性箭矢', cost: 3, goldPrice: 320, color: '#36D6FF', desc: '激活時：+12.5 弓箭 STR 及 +7.0 水屬性弓 EM' },
  { id: 'elem_arrow_wind', name: '風屬性箭矢', cost: 3, goldPrice: 320, color: '#55FF66', desc: '激活時：+12.5 弓箭 STR 及 +7.0 風屬性弓 EM' },
  { id: 'elem_arrow_earth', name: '土屬性箭矢', cost: 3, goldPrice: 320, color: '#BA6630', desc: '激活時：+12.5 弓箭 STR 及 +7.0 土屬性弓 EM' },
  { id: 'diamond_arrow', name: '鑽石箭', cost: 10, goldPrice: 900, color: '#36D6FF', desc: '激活時：基礎弓箭 POW 減半，每箭隨機追加 +2d6 (2~12) 額外 POW！' },
  { id: 'flint', name: '燧石', cost: 1, goldPrice: 110, color: '#A0AEC0', desc: '激活時：+1 近戰基礎 DMG' },
  { id: 'whetstone', name: '磨刀石', cost: 4, goldPrice: 400, color: '#CBD5E0', desc: '激活時：+4 近戰 DMG (快攻速武器+2)，-75% 近戰 STR，-100% 近戰 EM' },
  { id: 'ruby', name: '紅寶石', cost: 1, goldPrice: 120, color: '#E0115F', desc: '激活時：+15 最大 HP' },
  { id: 'sapphire', name: '藍寶石', cost: 1, goldPrice: 120, color: '#0F52BA', desc: '激活時：+1500 Base Mana' },
  { id: 'topaz', name: '托帕石', cost: 1, goldPrice: 120, color: '#FFC067', desc: '激活時：+2000 最大 Stamina' },
  { id: 'aquamarine', name: '海藍寶石', cost: 4, goldPrice: 380, color: '#7FFFD4', desc: '激活時：+4500 Base Mana' },
  { id: 'mintalite_feather', name: '薄鋁羽毛', cost: 2, goldPrice: 240, color: '#55FF55', desc: '激活時：+25% 移動速度' },
  { id: 'ferrosylph_amulet', name: '霞鐵護符', cost: 4, goldPrice: 380, color: '#7FFFD4', desc: '激活時：+20 法杖 STR' },
  { id: 'simple_prism', name: '簡易元素棱鏡', cost: 6, goldPrice: 550, color: '#FFFFFF', desc: '激活時：戰鬥中獲得全四基礎元素 +3.5 EM' },
  { id: 'elemental_prism', name: '元素棱鏡', cost: 12, goldPrice: 1100, color: '#FFFFFF', desc: '激活時：全六屬性獲得 +5.0 EM！' }
];

// All 19 Spells — Meta Gold Shop Unlockable, Cast with [R]
const SPELLS = [
  { id: 'spell_leap', name: '飛躍 [⬈]', cost: 1, goldPrice: 180, cd: 8.0, staminaCost: 1500, color: '#55FF66', desc: '消耗 1500 耐力向準星方向快速飛躍突進。' },
  { id: 'spell_blast_jump', name: '爆能躍升 [↑]', cost: 1, goldPrice: 200, cd: 9.0, staminaCost: 1600, color: '#FF4D36', desc: '原地爆炎躍起震退周圍怪物並獲得短暫無敵滯空。' },
  { id: 'spell_accelerock', name: '衝岩 [→]', cost: 1, goldPrice: 200, cd: 8.0, staminaCost: 1600, color: '#BA6630', desc: '瞬間地面岩石突進並撞擊路徑魔物。' },
  { id: 'spell_inferno', name: '熾燃焰域', cost: 1, goldPrice: 260, cd: 28.0, manaCost: 2500, duration: 30.0, arrayRadius: 260, color: '#FF4D36', desc: '展開 30s 火焰法陣：範圍內隊友 +2.0 火EM 及 +15 近戰/弓 STR。' },
  { id: 'spell_aqua_ring', name: '潮汐之環', cost: 1, goldPrice: 260, cd: 28.0, manaCost: 2500, duration: 30.0, arrayRadius: 260, color: '#36D6FF', desc: '展開 30s 潮汐法陣：範圍內隊友 +2.0 水EM 及 -25% 技能 Mana 消耗。' },
  { id: 'spell_tornado', name: '風颶亂舞', cost: 1, goldPrice: 260, cd: 28.0, manaCost: 2500, duration: 30.0, arrayRadius: 260, color: '#55FF66', desc: '展開 30s 疾風法陣：範圍內隊友 +2.0 風EM 及 -25% 耐力消耗。' },
  { id: 'spell_floral_aroma', name: '芬馨花海', cost: 1, goldPrice: 260, cd: 28.0, manaCost: 2500, duration: 30.0, arrayRadius: 260, color: '#BA6630', desc: '展開 30s 花海法陣：範圍內隊友 +2.0 土EM 及 +25% 治療率。' },
  { id: 'spell_hp_array', name: '血量回復法陣', cost: 2, goldPrice: 420, cd: 22.0, manaCost: 2500, duration: 15.0, arrayRadius: 190, color: '#68D391', desc: '展開 15s 生命法陣：每 3 秒為陣內所有隊友回復 4 HP。' },
  { id: 'spell_stamina_array', name: '耐力回復法陣', cost: 1, goldPrice: 240, cd: 25.0, manaCost: 2500, duration: 30.0, arrayRadius: 220, color: '#FBD38D', desc: '展開 30s 耐力法陣：陣內隊友每秒額外回復 +600 Stamina。' },
  { id: 'spell_mana_array', name: '魔力回復法陣', cost: 1, goldPrice: 260, cd: 25.0, manaCost: 2500, duration: 30.0, arrayRadius: 240, color: '#63B3ED', desc: '展開 30s 魔力法陣：陣內隊友 +3000 Base Mana 並每秒回復 +400 Mana。' },
  { id: 'spell_def_array', name: '防禦法陣', cost: 1, goldPrice: 250, cd: 25.0, manaCost: 1000, duration: 30.0, arrayRadius: 220, color: '#ECC94B', desc: '展開 30s 防禦法陣：陣內所有隊友獲得 +50 DEF！' },
  { id: 'spell_meat_shield', name: '肉盾', cost: 2, goldPrice: 380, cd: 25.0, staminaCost: 4000, duration: 20.0, color: '#ED8936', desc: '持續 20s 護體光環：自身與周圍隊友獲得 +70 DEF！' },
  { id: 'spell_escape', name: '逃脫', cost: 1, goldPrice: 220, cd: 16.0, duration: 5.0, color: '#4FD1C5', desc: '犧牲 33% 當前 HP，5 秒內獲得 +100% 極限移動速度！' },
  { id: 'spell_highlight_trap', name: '感知陷阱法陣', cost: 1, goldPrice: 200, cd: 18.0, manaCost: 2000, duration: 20.0, arrayRadius: 220, color: '#FFF570', desc: '佈置法陣使踏入的所有怪物獲得 15s 發光標記 (+15% 易傷)。' },
  { id: 'spell_shred_array', name: '破甲法陣', cost: 1, goldPrice: 300, cd: 22.0, manaCost: 2000, duration: 20.0, arrayRadius: 220, color: '#FC8181', desc: '展開 20s 破甲法陣：陣內所有怪物 DEF 降低 -30%！' },
  { id: 'spell_gravity_array', name: '重力倍增法陣', cost: 1, goldPrice: 280, cd: 24.0, manaCost: 2500, duration: 30.0, arrayRadius: 240, color: '#9B4DFF', desc: '展開 30s 重力法陣：大幅減緩陣內所有怪物 40% 移動速度。' },
  { id: 'spell_invis_cloak', name: '隱形斗篷', cost: 1, goldPrice: 260, cd: 30.0, manaCost: 3500, duration: 15.0, color: '#CBD5E0', desc: '獲得 15s 隱形狀態，怪物立即失去鎖定（受傷解除）。' },
  { id: 'spell_astral', name: '星體投射', cost: 1, goldPrice: 260, cd: 25.0, manaCost: 1800, duration: 8.0, color: '#B794F4', desc: '靈體閃現脫戰並留下幻影誘餌吸引周圍怪物火力 8 秒。' },
  { id: 'spell_purify_wave', name: '淨化微風法陣', cost: 1, goldPrice: 240, cd: 22.0, manaCost: 1800, duration: 15.0, arrayRadius: 200, color: '#9AE6B4', desc: '驅散陣內負面異常並提升耐力與生命自然回復。' }
];

// All 23 Gadgets — Obtained ONLY via In-Run 3-Choice Level-Up Cards! Trigger with [G]
const GADGETS = [
  { id: 'gdg_ice_cage', name: '冰霜囚籠', cd: 45, maxCharges: 1, desc: '在身邊展開 7 秒寒冰結界阻擋並凍結靠近的怪物。' },
  { id: 'gdg_ice_barrier', name: '冰霜屏障', cd: 35, maxCharges: 1, desc: '於前方生成一道臨時冰牆阻擋怪物與彈幕 (30s)。' },
  { id: 'gdg_small_hp', name: '小瓶回復藥水', cd: 22, maxCharges: 2, desc: '立即回復 33% 最大生命值。' },
  { id: 'gdg_large_hp', name: '大瓶回復藥水', cd: 42, maxCharges: 1, desc: '立即回復 100% 滿額生命值！' },
  { id: 'gdg_mana_regen', name: '魔力回復藥水', cd: 30, maxCharges: 1, desc: '10 秒內提升 +100% Mana 回復速度。' },
  { id: 'gdg_mana_pot', name: '魔力藥水', cd: 32, maxCharges: 2, desc: '立即回滿 100% 最大 Mana。' },
  { id: 'gdg_crystal_pot', name: '結晶藥水', cd: 50, maxCharges: 1, desc: '立即獲得 +20 點終極技能能量！' },
  { id: 'gdg_battle_horn', name: '戰吼號角', cd: 35, maxCharges: 1, desc: '15 秒內自身與周圍隊友 +15 近戰/弓 STR 且耐力消耗 -30%。' },
  { id: 'gdg_prelude', name: '序言唱詠', cd: 35, maxCharges: 1, desc: '10 秒內提升 +100% 全屬性魔法 EM！' },
  { id: 'gdg_reborn_heart', name: '重燃心火', cd: 45, maxCharges: 2, desc: '消耗33%當前HP：20秒內獲得 +5 火EM 與 +25% 攻速爆發！' },
  { id: 'gdg_overload', name: '超負荷', cd: 50, maxCharges: 1, desc: '消耗 60% 當前 Mana，10 秒內所有技能與法杖 0 Mana 消耗無限連發！' },
  { id: 'gdg_nature_pot', name: '自然藥水', cd: 30, maxCharges: 2, desc: '立即淨化自身所有負面異常狀態並小幅回血。' },
  { id: 'gdg_phantom_dive', name: '幽影潛行', cd: 18, maxCharges: 2, desc: '瞬移至最近敵人背後奇襲並獲得 3 秒隱形。' },
  { id: 'gdg_acedia', name: '阿瑟迪亞', cd: 45, maxCharges: 1, desc: '15 秒內大幅遲緩周圍所有怪物 50% 攻擊與施法頻率。' },
  { id: 'gdg_nihility_gaze', name: '虛無的凝視', cd: 35, maxCharges: 2, desc: '10 秒內削弱周圍怪物元素抗性與傷害。' },
  { id: 'gdg_jump_pad', name: '彈跳墊', cd: 30, maxCharges: 1, desc: '部署彈跳裝置，踩踏時高速彈射越過怪海。' },
  { id: 'gdg_explosive_trap', name: '爆破陷阱', cd: 28, maxCharges: 2, desc: '部署高爆地雷 (無友傷)：怪物觸發時造成 33% 最大生命真實傷害 (Boss上限80真傷)！' },
  { id: 'gdg_stun_trap', name: '暈眩陷阱', cd: 22, maxCharges: 3, desc: '部署電擊陷阱 (無友傷)：觸發時範圍暈眩怪物 5 秒！' },
  { id: 'gdg_crystal_shield', name: '水晶護盾', cd: 35, maxCharges: 2, desc: '獲得 1.5 秒絕對無敵護盾！' },
  { id: 'gdg_demon_dice', name: '惡魔的六面骰', cd: 35, maxCharges: 1, desc: '花費 10 終極能量擲骰：1~5 獲得 0/10/30/40/50 能量；擲出 6 清空能量！' },
  { id: 'gdg_lucky_coin', name: '幸運幣', cd: 20, maxCharges: 1, desc: '戰鬥中拋硬幣：正面 20s 移速 +50%；反面短暫暈眩 1.5s。' },
  { id: 'gdg_escape_btn', name: '逃脫按鈕', cd: 45, maxCharges: 2, desc: '消耗 15% 當前 HP 立即重置戰鬥計時器為 0 (瞬間觸發脫戰回血與毀滅者重封印！)。' },
  { id: 'gdg_grenade', name: '手榴彈', cd: 12, maxCharges: 3, desc: '投擲破片手榴彈：造成 15 點範圍真實傷害並瞬間炸開樹木與礦石！' }
];

// All 15 Ultimates — 10x Charge Cost (50-90 Energy), +1 Energy per monster kill, Zero Friendly Fire!
const ULTIMATES = [
  { id: 'ult_rampage', name: '狂暴 Rampage', chargeCost: 70, color: '#FF4D36', desc: '15 秒內獲得 +15% 速度、+30 近戰與弓箭 STR，並大幅強化衝刺距離！' },
  { id: 'ult_purify', name: '淨化 Purify', chargeCost: 50, color: '#63B3ED', desc: '淨化全隊所有負面效果，賦予全隊 +15 吸收護盾與 30 秒元素護盾。' },
  { id: 'ult_death_chain', name: '死亡連鎖 Death Chain', chargeCost: 70, color: '#9B4DFF', desc: '瞬移斬擊最近敵人並標記 7 秒；7 秒內擊殺自動連鎖瞬移下一名敵人並刷新時間！' },
  { id: 'ult_starfall', name: '星塵 Starfall', chargeCost: 60, color: '#FFF570', desc: '啟動 15 秒星辰守護：期間若受到致命傷將立即滿狀態原地復活並震飛怪群！' },
  { id: 'ult_death_mark', name: '死亡印記 Death Mark', chargeCost: 90, color: '#CC1111', desc: '對大範圍內所有敵人施加倒數印記 (無友傷)：引爆時秒殺普通怪，對 Boss 造成 180 + 18% 最大HP真實傷害！' },
  { id: 'ult_glory_heart', name: '榮耀之心 Glory Heart', chargeCost: 60, color: '#ECC94B', desc: '立即將自身吸收護盾 (ExtraHealth) 設置為 75 HP！' },
  { id: 'ult_great_grenade', name: '自爆兵 Great Grenade', chargeCost: 90, color: '#ED8936', desc: '釋放超新星爆破 (已關閉友傷)：對周圍大範圍所有怪物造成 90 點真實傷害！' },
  { id: 'ult_instant_protect', name: '瞬移堡壘 Instant Protect', chargeCost: 50, color: '#4FD1C5', desc: '瞬間支援交戰隊友(單人則原地展開)，自身與隊友獲得 +40 DEF 持續 20 秒！' },
  { id: 'ult_inspire', name: '靈光乍現 Inspiration', chargeCost: 90, color: '#F687B3', desc: '全隊所有成員立即獲得 +30 點終極技能充能能量 (自身返還 +30)！' },
  { id: 'ult_all_seeing_eye', name: '全視之眼 All Seeing Eye', chargeCost: 50, color: '#FFF570', desc: '對視野內所有怪物與 Boss 施加 15 秒封印 (-30% 最大HP) 與發光易傷標記！' },
  { id: 'ult_destroyer_befall', name: '「毀滅者」再臨', chargeCost: 70, color: '#CC1111', desc: '15 秒內使弓箭/遠程攻擊附體未削弱神話「毀滅者」(60 POW 貫穿神箭，且無自封副作用)！' },
  { id: 'ult_skybreaker', name: '破霄 Skybreaker', chargeCost: 50, color: '#68D391', desc: '15 秒內大幅增加 +350 遠程射程與箭矢穿透能力！' },
  { id: 'ult_ethereal_ignition', name: '瞬華 Ethereal Ignition', chargeCost: 70, color: '#B794F4', desc: '15 秒內獲得 +30 法杖 STR 與 +50% Mana 極速回復！' },
  { id: 'ult_chaos_lockdown', name: '混沌禁錮 Chaos Lockdown', chargeCost: 80, color: '#805AD5', desc: '短暫詠唱後對大範圍內所有怪物與 Boss 施加 5 秒強制暈眩與麻痹！' },
  { id: 'ult_breeze', name: '隨風而行 Along With The Breeze', chargeCost: 70, color: '#55FF66', desc: '創造持續 15 秒疾風聖域：領域內全隊獲得 +60% 移動速度並每秒恢復 10 HP！' }
];

const PERK_MAP = Object.fromEntries(PERKS.map(p => [p.id, p]));
const SIGNATURE_MAP = Object.fromEntries(SIGNATURES.map(s => [s.id, s]));
const ABILITY_ITEM_MAP = Object.fromEntries(ABILITY_ITEMS.map(a => [a.id, a]));
const SPELL_MAP = Object.fromEntries(SPELLS.map(s => [s.id, s]));
const GADGET_MAP = Object.fromEntries(GADGETS.map(g => [g.id, g]));
const ULTIMATE_MAP = Object.fromEntries(ULTIMATES.map(u => [u.id, u]));

__exports.PERKS = PERKS;
__exports.SIGNATURES = SIGNATURES;
__exports.ABILITY_ITEMS = ABILITY_ITEMS;
__exports.SPELLS = SPELLS;
__exports.GADGETS = GADGETS;
__exports.ULTIMATES = ULTIMATES;
__exports.PERK_MAP = PERK_MAP;
__exports.SIGNATURE_MAP = SIGNATURE_MAP;
__exports.ABILITY_ITEM_MAP = ABILITY_ITEM_MAP;
__exports.SPELL_MAP = SPELL_MAP;
__exports.GADGET_MAP = GADGET_MAP;
__exports.ULTIMATE_MAP = ULTIMATE_MAP;
  };

  // ==================== MODULE: ./data/recipes_buildings.js ====================
  __factories["./data/recipes_buildings.js"] = function(__exports, __require) {
// Complete Crafting & Crystal Forging Recipes ([C]) and Tactical Buildings ([B])
// Rules:
// - Non-elemental weapons/shields (<= Epic): Wood / Stone / Iron / Bone
// - Elemental weapons/shields (<= Epic): Requires mined Elemental Crystals + Arcane Forge nearby for Rare/Epic!
// - Above Epic (Legendary & Mythic): Boss Drops ONLY (never craftable)

const BUILDINGS = [
  {
    id: 'campfire', name: '營火 Campfire', sprite: 'bld_campfire',
    hp: 180, solid: false, radius: 190,
    cost: { wood: 8, stone: 4 },
    desc: '靠近時每秒回復 4 HP 與 500 耐力，並加速倒地隊友復甦。'
  },
  {
    id: 'arcane_forge', name: '奧術鍛造台 Arcane Forge', sprite: 'bld_forge',
    hp: 300, solid: true, radius: 240,
    cost: { wood: 10, stone: 12, iron: 4 },
    desc: '【核心科技】靠近時於 [C] 合成面板解鎖全系列「精良 Rare」與「史詩 Epic」魔晶武器鍛造！'
  },
  {
    id: 'wood_fence', name: '木柵欄 Wooden Fence', sprite: 'bld_fence',
    hp: 220, solid: true,
    cost: { wood: 5 },
    desc: '阻擋怪物前進路線，構建聚怪防線。'
  },
  {
    id: 'stone_wall', name: '晶石防壁 Crystal Wall', sprite: 'bld_wall',
    hp: 620, solid: true,
    cost: { stone: 10, iron: 3 },
    desc: '高耐久重型防壁，能長時間抵擋精英怪群與首領衝撞。'
  },
  {
    id: 'arrow_turret', name: '物理箭塔 Arrow Turret', sprite: 'bld_arrow_turret',
    hp: 260, solid: true, range: 360, fireRate: 0.9, dmg: 5.5,
    cost: { wood: 12, stone: 10, iron: 3 },
    desc: '自動鎖定並射擊附近怪物，提供穩定物理火力支援。'
  },
  {
    id: 'tower_water', name: '寒冰水晶塔 Aqua Tower', sprite: 'bld_tower_water',
    hp: 280, solid: true, range: 380, fireRate: 1.1, dmg: 4.2, element: 'water', em: 5.0,
    cost: { stone: 10, iron: 4, crystal_water: 4 },
    desc: '發射寒冰光束削減怪物水韌性並掛上「冰凍」，完美搭配風塔或風武器觸發【導電】！'
  },
  {
    id: 'tower_wind', name: '疾風水晶塔 Wind Tower', sprite: 'bld_tower_wind',
    hp: 280, solid: true, range: 390, fireRate: 0.95, dmg: 4.0, element: 'wind', em: 5.0,
    cost: { stone: 10, iron: 4, crystal_wind: 4 },
    desc: '發射風刃削減怪物風韌性，對已「冰凍」怪群自動引爆全場連鎖閃電【導電】！'
  },
  {
    id: 'tower_fire', name: '烈焰水晶塔 Fire Tower', sprite: 'bld_tower_fire',
    hp: 280, solid: true, range: 370, fireRate: 1.15, dmg: 5.0, element: 'fire', em: 5.0,
    cost: { stone: 10, iron: 4, crystal_fire: 4 },
    desc: '發射火球削減火韌性，可與水/風/土協同引爆【蒸發】、【裂變】或【衰敗】！'
  },
  {
    id: 'tower_earth', name: '大地水晶塔 Earth Tower', sprite: 'bld_tower_earth',
    hp: 300, solid: true, range: 360, fireRate: 1.2, dmg: 4.5, element: 'earth', em: 5.0,
    cost: { stone: 12, iron: 4, crystal_earth: 4 },
    desc: '發射翠毒晶刺削減土韌性，可協同引爆【侵蝕 (-75%全韌性)】或【萌發 (吸血)】！'
  },
  {
    id: 'array_totem', name: '法陣圖騰柱 Array Totem', sprite: 'bld_totem',
    hp: 320, solid: true, radius: 280,
    cost: { wood: 10, stone: 10, crystal_light: 2, crystal_water: 2 },
    desc: '陣地聖物：範圍內隊友獲得 +35 DEF、每秒 +250 Mana，且範圍內怪物防禦 -20%！'
  },
  {
    id: 'crystal_drill', name: '自動魔晶鑽探機 Crystal Drill', sprite: 'bld_drill',
    hp: 380, solid: true, drillInterval: 9.0,
    cost: { stone: 14, iron: 8, bone: 4 },
    desc: '每 9 秒自動挖掘產出隨機屬性魔晶與鐵礦（運轉時會吸引額外怪群圍攻，適合築牆守礦！）。'
  },
  {
    id: 'boss_altar', name: '遠古討伐祭壇 Boss Altar', sprite: 'bld_altar',
    hp: 500, solid: true,
    cost: { stone: 18, iron: 8, crystal_light: 3, crystal_dark: 3 },
    desc: '召喚區域首領（若已擊敗兩大首領則可提前召喚終局神話首領），加速刷取傳說與神話共鳴！'
  }
];

const BUILDING_MAP = Object.fromEntries(BUILDINGS.map(b => [b.id, b]));

const CRAFTING_RECIPES = [
  // --- Field Consumables (Instant effect, craftable anywhere) ---
  {
    id: 'craft_potion_hp', type: 'consumable', name: '濃縮生命藥劑 (回復 45 HP)',
    requiresForge: false, cost: { wood: 3, bone: 2 },
    effect: 'heal_45', desc: '立即為自身回復 45 點生命值。'
  },
  {
    id: 'craft_potion_elix', type: 'consumable', name: '魔晶充能飲 (回滿 Mana & 耐力 +10 終極能量)',
    requiresForge: false, cost: { stone: 3, crystal_water: 1 },
    effect: 'mana_ult', desc: '立即回滿 Mana 與耐力，並增加 +10 點終極技能能量。'
  },
  {
    id: 'craft_repair_kit', type: 'consumable', name: '陣地修復工具包 (周圍建築回滿耐久)',
    requiresForge: false, cost: { wood: 6, stone: 6 },
    effect: 'repair_buildings', desc: '立即修復周圍 350 像素內所有友方建築 100% 耐久度。'
  },

  // --- UNCOMMON WEAPONS & SHIELDS (Craftable Anywhere, Non-Elemental) ---
  { id: 'rcp_wooden_shield', type: 'weapon', weaponId: 'wooden_shield', requiresForge: false, cost: { wood: 8 } },
  { id: 'rcp_iron_shield', type: 'weapon', weaponId: 'iron_shield', requiresForge: false, cost: { wood: 6, iron: 4 } },
  { id: 'rcp_baseball_bat', type: 'weapon', weaponId: 'baseball_bat', requiresForge: false, cost: { wood: 10, stone: 3 } },
  { id: 'rcp_wooden_odachi', type: 'weapon', weaponId: 'wooden_odachi', requiresForge: false, cost: { wood: 14, bone: 2 } },
  { id: 'rcp_healing_wand', type: 'weapon', weaponId: 'healing_wand', requiresForge: false, cost: { wood: 8, stone: 4, bone: 3 } },

  // --- RARE NON-ELEMENTAL WEAPONS & SHIELDS (Requires Arcane Forge) ---
  { id: 'rcp_iron_sword', type: 'weapon', weaponId: 'iron_sword', requiresForge: true, cost: { wood: 4, iron: 8 } },
  { id: 'rcp_bone_shield', type: 'weapon', weaponId: 'bone_shield', requiresForge: true, cost: { wood: 6, bone: 10, iron: 3 } },
  { id: 'rcp_healing_staff', type: 'weapon', weaponId: 'healing_staff', requiresForge: true, cost: { wood: 10, iron: 5, bone: 6 } },
  { id: 'rcp_great_bow', type: 'weapon', weaponId: 'great_bow', requiresForge: true, cost: { wood: 14, iron: 6, bone: 4 } },
  { id: 'rcp_heavy_bow', type: 'weapon', weaponId: 'heavy_bow', requiresForge: true, cost: { wood: 12, stone: 10, iron: 8 } },

  // --- RARE ELEMENTAL WEAPONS (Requires Mined Elemental Crystals + Arcane Forge) ---
  { id: 'rcp_ice_odachi', type: 'weapon', weaponId: 'ice_odachi', requiresForge: true, cost: { iron: 5, crystal_water: 5 } },
  { id: 'rcp_ignis_wand', type: 'weapon', weaponId: 'ignis_wand', requiresForge: true, cost: { wood: 6, crystal_fire: 5 } },
  { id: 'rcp_aqua_wand', type: 'weapon', weaponId: 'aqua_wand', requiresForge: true, cost: { wood: 6, crystal_water: 5 } },
  { id: 'rcp_ventus_wand', type: 'weapon', weaponId: 'ventus_wand', requiresForge: true, cost: { wood: 6, crystal_wind: 5 } },
  { id: 'rcp_terra_wand', type: 'weapon', weaponId: 'terra_wand', requiresForge: true, cost: { wood: 6, crystal_earth: 5 } },
  { id: 'rcp_lux_wand', type: 'weapon', weaponId: 'lux_wand', requiresForge: true, cost: { wood: 6, crystal_light: 4 } },
  { id: 'rcp_tenebris_wand', type: 'weapon', weaponId: 'tenebris_wand', requiresForge: true, cost: { wood: 6, crystal_dark: 4 } },

  // --- EPIC NON-ELEMENTAL WEAPONS & SHIELDS (Standard High-Tier Materials + Arcane Forge) ---
  { id: 'rcp_diamond_sword', type: 'weapon', weaponId: 'diamond_sword', requiresForge: true, cost: { iron: 14, stone: 10, bone: 6 } },
  { id: 'rcp_iron_odachi', type: 'weapon', weaponId: 'iron_odachi', requiresForge: true, cost: { wood: 8, iron: 16, bone: 6 } },
  { id: 'rcp_mace', type: 'weapon', weaponId: 'mace', requiresForge: true, cost: { stone: 18, iron: 16, bone: 8 } },
  { id: 'rcp_giant_sword', type: 'weapon', weaponId: 'giant_sword', requiresForge: true, cost: { stone: 20, iron: 20, bone: 8 } },
  { id: 'rcp_heavy_shield', type: 'weapon', weaponId: 'heavy_shield', requiresForge: true, cost: { stone: 12, iron: 14 } },
  { id: 'rcp_bedrock_shield', type: 'weapon', weaponId: 'bedrock_shield', requiresForge: true, cost: { stone: 26, iron: 14 } },
  { id: 'rcp_mega_shield', type: 'weapon', weaponId: 'mega_shield', requiresForge: true, cost: { stone: 32, iron: 18, bone: 8 } },
  { id: 'rcp_quick_crossbow', type: 'weapon', weaponId: 'quick_charge_crossbow', requiresForge: true, cost: { wood: 16, iron: 16, bone: 8 } },
  { id: 'rcp_healing_scepter', type: 'weapon', weaponId: 'healing_scepter', requiresForge: true, cost: { wood: 12, iron: 12, bone: 12 } },

  // --- EPIC ELEMENTAL WEAPONS & SHIELDS (Mined Elemental Crystals + Arcane Forge) ---
  { id: 'rcp_poison_odachi', type: 'weapon', weaponId: 'poison_odachi', requiresForge: true, cost: { iron: 8, bone: 6, crystal_earth: 7 } },
  { id: 'rcp_fire_odachi', type: 'weapon', weaponId: 'fire_odachi', requiresForge: true, cost: { iron: 8, bone: 6, crystal_fire: 7 } },
  { id: 'rcp_electric_odachi', type: 'weapon', weaponId: 'electric_odachi', requiresForge: true, cost: { iron: 10, crystal_wind: 8 } },
  { id: 'rcp_blaze_sword', type: 'weapon', weaponId: 'blaze_sword', requiresForge: true, cost: { iron: 10, crystal_fire: 8 } },
  { id: 'rcp_leaf_steel_sword', type: 'weapon', weaponId: 'leaf_steel_sword', requiresForge: true, cost: { iron: 12, crystal_earth: 8, crystal_wind: 3 } },
  { id: 'rcp_torrent_dagger', type: 'weapon', weaponId: 'torrent_dagger', requiresForge: true, cost: { iron: 8, crystal_water: 8 } },
  { id: 'rcp_jorm_scale', type: 'weapon', weaponId: 'jormungandr_scale', requiresForge: true, cost: { iron: 8, bone: 8, crystal_earth: 5, crystal_dark: 5 } },
  { id: 'rcp_vampire_tooth', type: 'weapon', weaponId: 'vampire_tooth', requiresForge: true, cost: { bone: 12, crystal_dark: 8 } },
  { id: 'rcp_pyreblood', type: 'weapon', weaponId: 'pyreblood', requiresForge: true, cost: { iron: 10, bone: 6, crystal_fire: 9 } },
  { id: 'rcp_dark_knife', type: 'weapon', weaponId: 'dark_knife', requiresForge: true, cost: { iron: 10, crystal_dark: 9 } },
  { id: 'rcp_rattan_shield', type: 'weapon', weaponId: 'rattan_shield', requiresForge: true, cost: { wood: 20, crystal_water: 5, crystal_wind: 5 } },
  { id: 'rcp_bladed_shield', type: 'weapon', weaponId: 'bladed_shield', requiresForge: true, cost: { iron: 12, crystal_fire: 3, crystal_water: 3, crystal_wind: 3, crystal_earth: 3 } },
  { id: 'rcp_nightmare', type: 'weapon', weaponId: 'nightmare', requiresForge: true, cost: { wood: 14, bone: 8, crystal_dark: 8 } },
  { id: 'rcp_rainbow_wand', type: 'weapon', weaponId: 'rainbow_wand', requiresForge: true, cost: { wood: 10, crystal_fire: 2, crystal_water: 2, crystal_wind: 2, crystal_earth: 2, crystal_light: 2, crystal_dark: 2 } },
  { id: 'rcp_waltz', type: 'weapon', weaponId: 'waltz', requiresForge: true, cost: { wood: 10, bone: 6, crystal_dark: 8 } },
  { id: 'rcp_virtuoso', type: 'weapon', weaponId: 'virtuoso', requiresForge: true, cost: { wood: 12, crystal_wind: 5, crystal_light: 4 } },
  { id: 'rcp_hive_staff', type: 'weapon', weaponId: 'hive_staff', requiresForge: true, cost: { wood: 16, bone: 8, crystal_earth: 9 } }
];

__exports.BUILDINGS = BUILDINGS;
__exports.BUILDING_MAP = BUILDING_MAP;
__exports.CRAFTING_RECIPES = CRAFTING_RECIPES;
  };

  // ==================== MODULE: ./data/weapons.js ====================
  __factories["./data/weapons.js"] = function(__exports, __require) {
// Complete Original Devas Arsenal — 100% Fixed Stats, Zero RNG Affixes.
// Every passive / active below is transcribed from lore/zh_tw.json + lore/en_us.json
// (numbers cross-checked with devas_complete_feature_guide.md §5). All original [Shift] skills -> [E],
// all original [Double Shift] skills -> [雙擊 E]. 1 block = 64 px. Arrow speed: 1 m/s = 140 px/s.

const BLOCK = 64;
const MS_TO_PX = 140;

// Subtype techniques (lore keys dv2.ability.dagger / longsword / greatsword / odachi / sweep)
const SUBTYPE_LORE = {
  dagger: {
    trigger: '右鍵', name: '匕首 Dagger',
    desc: '右鍵時造成匕首原本傷害的 0.3 倍；在非慣用手裝備另一把匕首能夠讓傷害提升 2 倍。'
  },
  longsword: {
    trigger: '右鍵', name: '長劍 Longsword',
    desc: '右鍵時造成長劍原本傷害的 1.25 倍（此攻擊有更長的攻擊範圍）。'
  },
  greatsword: {
    trigger: '右鍵', name: '巨劍 Greatsword',
    desc: '右鍵時造成巨劍原本傷害 2 倍的範圍傷害（需要大量的 Stamina，並會減緩你的速度）。'
  },
  odachi: {
    trigger: '右鍵', name: '大太刀 Odachi',
    desc: '右鍵時向前突刺，對路徑上的敵人造成 2 倍的 DMG。'
  },
  sweep: {
    trigger: '左鍵', name: '橫掃之刃 Sweeping Edge',
    desc: '左鍵攻擊時造成 0.75 倍的範圍 DMG（此攻擊對主要目標造成 1.0 倍傷害）。'
  },
  bow: {
    trigger: '按住左/右鍵', name: '蓄力射擊',
    desc: '按住蓄力至拉弓時間（⌚LT）滿額射出箭矢；未滿蓄力時射出按比例削弱的短程雷射箭。'
  },
  bow_hitscan: {
    trigger: '按住左/右鍵', name: '雷射弩模式',
    desc: '永遠射出即中雷射箭，射程 = 箭速×3 格 + 額外射程。'
  },
  magic_beam: {
    trigger: '左鍵', name: '技能：魔法光束 Magic Beam',
    desc: '射出光束（雷射）。'
  }
};

const S = (trigger, name, desc) => ({ trigger, name, desc });

const WEAPONS = [
  // ===================== COMMON STARTERS =====================
  {
    id: 'broken_odachi', code: 4010, name: '破損的大太刀', en: 'Broken Odachi',
    category: 'melee', subtype: 'odachi', cost: 1, rarity: 'common', sprite: 'wpn_odachi', starter: true,
    stats: { dmg: 3.0, atkSpd: 0.75, range: 110, weight: 200 },
    lore: '曾被劍術高手用過。', abilities: []
  },
  {
    id: 'archers_bow', code: 7010, name: '射手之弓', en: "Archer's Bow",
    category: 'bow', subtype: 'longbow', cost: 1, rarity: 'common', sprite: 'wpn_bow', starter: true,
    stats: { pow: 5.6, loadTime: 1.4, projSpd: 3.0 * MS_TO_PX, range: 640, weight: 160 },
    lore: '一把好老弓。', abilities: []
  },
  {
    id: 'scholar_wand', code: 8010, name: '巫師法杖', en: 'Scholar Wand',
    category: 'wand', subtype: 'beam', cost: 1, rarity: 'common', sprite: 'wpn_wand', starter: true,
    stats: { magicDmg: 2.5, baseMana: 1500, atkSpd: 0.6, manaCost: 1000, range: 520 },
    lore: '幼兒玩具。', abilities: []
  },

  // ===================== MELEE: SPECIAL =====================
  {
    id: 'baseball_bat', code: 1030, name: '棒球棍', en: 'Baseball Bat',
    category: 'melee', subtype: 'special', cost: 2, rarity: 'uncommon', sprite: 'wpn_bat',
    stats: { dmg: 4.0, atkSpd: 0.7, range: 104, weight: 250, knockback: 2.4 },
    lore: '電子遊戲中的經典近戰武器。',
    abilities: [S('被動', '擊退 II', '內建擊退 II 附魔。')]
  },
  {
    id: 'iron_sword', code: 1010, name: '鐵劍', en: 'Iron Sword',
    category: 'melee', subtype: 'special', cost: 3, rarity: 'rare', sprite: 'wpn_sword',
    stats: { dmg: 5.0, atkSpd: 0.7, range: 108, weight: 200 },
    lore: '由技術精湛的鐵匠製作。', abilities: []
  },
  {
    id: 'diamond_sword', code: 1020, name: '鑽石劍', en: 'Diamond Sword',
    category: 'melee', subtype: 'special', cost: 5, rarity: 'epic', sprite: 'wpn_sword_water',
    stats: { dmg: 7.0, atkSpd: 0.7, range: 108, weight: 300 },
    lore: '經典。', abilities: []
  },
  {
    id: 'mace', code: 1050, name: 'Mace', en: 'Mace',
    category: 'melee', subtype: 'special', cost: 7, rarity: 'epic', sprite: 'wpn_mace',
    stats: { dmg: 7.0, atkSpd: 0.9, range: 104, weight: 1000 },
    activeE: { name: '高處墜擊（俯視角改編）', cd: 6.0, staminaCost: 1200, leapBlocks: 6 },
    lore: 'Higher the fall, higher the damage.',
    abilities: [
      S('被動', '墜落增傷（源碼）', '每墜落 1 格 +1.0 DMG；命中後獲得輕盈（免除本次墜落傷害）；自身墜落傷害 +70%。'),
      S('[E]', '高處墜擊（俯視角改編）', '躍起 6 格後砸落：本次攻擊 +6.0 DMG 範圍震擊；若未命中任何敵人，承受 (6-3)×1.7 = 5.1 墜落傷害。')
    ]
  },
  {
    id: 'pegasus', code: 1070, name: '天馬', en: 'Pegasus',
    category: 'melee', subtype: 'special', cost: 11, rarity: 'legendary', sprite: 'wpn_sword_gold', sweep: true,
    stats: { dmg: 8.0, atkSpd: 0.7, range: 112, weight: 260 },
    activeE: { name: '騎士戰馬', cd: 10.0, manaCost: 6000, staminaCost: 2000, toggle: true },
    lore: '精準，一擊破敵。',
    abilities: [
      S('[E]（隱藏技能・源碼）', '騎士戰馬 Knight Horse', '消耗 6000 Mana + 2000 Stamina（冷卻 10 秒）召喚可騎乘戰馬；騎乘時依速度最高 +200% 武器傷害、+2.0 攻擊距離、+10.0 光屬性 EM。再按 [E] 下馬。')
    ]
  },
  {
    id: 'kazeyaiba', code: 1060, name: '風焰旋刃', en: 'Kazeyaiba',
    category: 'melee', subtype: 'hybrid_bow', cost: 12, rarity: 'legendary', sprite: 'wpn_odachi_wind', sweep: true,
    stats: { dmg: 7.0, atkSpd: 0.75, range: 110 + BLOCK, weight: 260,
      pow: 8.0, loadTime: 2.0, bowVelocity: 3.0, extraLaserRange: 8 },
    bowEm: { wind: 20.0, fire: -5.0, water: -5.0, earth: -5.0, light: -5.0, dark: -5.0 },
    activeE: { name: '焚風雷鳴', cd: 45.0, duration: 10.0 },
    lore: '劃破蒼穹的雙翼炎牙。',
    abilities: [
      S('右鍵（按住）', '弓形態（源碼）', '8 POW、2.0 秒拉弓、20.0 風屬性 EM、其他元素 EM -5.0、雷射射程 +8 格。'),
      S('[E]', '焚風雷鳴 Scorching Gales', '製造龍捲風困住敵人（6 格牽引、3 秒）。你的攻擊速度將降低至四分之一；你及附近的隊友將獲得 4 點火屬性 EM 及 4 點風屬性 EM，同時減少自身 75% 傷害，並增加攻擊範圍 1 格。（冷卻：45 秒）')
    ]
  },
  {
    id: 'soul_scythe', code: 1040, name: '掠魂之鐮', en: 'Soul Scythe',
    category: 'melee', subtype: 'special', cost: 12, rarity: 'legendary', sprite: 'wpn_scythe',
    stats: { dmg: 5.0, atkSpd: 0.8, range: 116, spd: 10, em_light: 5.0, weight: 280 },
    lore: '吞噬靈魂，將其化作鐮刀的一部分。',
    abilities: [
      S('被動', '聚魂者 Divine Soul', '每次擊殺都會增加 1 點 DMG（最多 5 次，✪ 星數顯示）。滿 5 星時 -30 HP 並追加 7.0 暗屬性 EM（源碼）。倒地後重置。'),
      S('被動', '嗜魂者 Soul Seeker', '當自身血量低於 30% 時，增加 15 DEF 及 1 DMG。')
    ]
  },

  // ===================== MELEE: DAGGERS =====================
  {
    id: 'torrent_dagger', code: 2030, name: '激流', en: 'Torrent Dagger',
    category: 'melee', subtype: 'dagger', offhandCapable: true, cost: 6, rarity: 'epic', sprite: 'wpn_dagger_water',
    stats: { dmg: 4.0, atkSpd: 0.5, range: 92, em_water: 5.0, weight: 120 },
    offhandStats: { dmg: 1.2, spd: 10 },
    activeE: { name: '水流衝刺', cd: 0.6, staminaCost: 4000, dashBlocks: 4 },
    lore: '在激流中前進。',
    abilities: [S('[E]', '水流衝刺 Aqua Dash', '控制水流，使玩家向前衝刺。（消耗 4000 Stamina）')]
  },
  {
    id: 'jormungandr_scale', code: 2050, name: '耶夢加得的鱗片', en: "Jörmungandr's Scale",
    category: 'melee', subtype: 'dagger', offhandCapable: true, cost: 7, rarity: 'epic', sprite: 'wpn_dagger_earth',
    stats: { dmg: 3.5, atkSpd: 0.5, range: 92, em_earth: 2.0, em_dark: 2.0, weight: 120 },
    offhandStats: { dmg: 2.4 },
    lore: '終焉之時已至...',
    abilities: [S('被動', '莫比烏斯環 Mobius Ring', '不持盾時增加 10 DEF、10 HP、3000 Base Mana 及 2000 Stamina。')]
  },
  {
    id: 'vampire_tooth', code: 2020, name: '吸血鬼之牙', en: 'Vampire Tooth',
    category: 'melee', subtype: 'dagger', offhandCapable: true, cost: 8, rarity: 'epic', sprite: 'wpn_dagger_dark',
    stats: { dmg: 4.0, atkSpd: 0.5, range: 92, lifesteal: 10, em_dark: 5.0, weight: 120 },
    offhandStats: {},
    lore: '我偷走了吸血鬼的牙 :D',
    abilities: [
      S('被動', '血魔視覺 Vampire Sight', '手持這把武器時免疫致盲效果。'),
      S('被動', '恐光症 Photophobia', '在獲得發光效果時增加 20% 速度，同時減少 10% DMG。')
    ]
  },
  {
    id: 'pyreblood', code: 2060, name: '燄血', en: 'Pyreblood',
    category: 'melee', subtype: 'dagger', offhandCapable: true, cost: 8, rarity: 'epic', sprite: 'wpn_dagger_fire',
    stats: { dmg: 5.0, atkSpd: 0.5, range: 94, em_fire: 3.0, weight: 130 },
    offhandStats: {},
    activeE: { name: '致那奸詐的', cd: 0.8, staminaCost: 500, selfTrueDmg: 25 },
    lore: '業火，於血中沸騰。',
    abilities: [S('[E]', '致那奸詐的 Unto the Treacherous', '給予自身 25 真實 DMG，並向前飛躍，對着陸點半徑 4 格範圍內的所有敵人與生物造成 20 DMG 及 10 火屬性 EM。（消耗 500 Stamina）')]
  },
  {
    id: 'dark_knife', code: 2010, name: '黑刃', en: 'Dark Knife',
    category: 'melee', subtype: 'dagger', offhandCapable: true, cost: 9, rarity: 'epic', sprite: 'wpn_dagger_dark',
    stats: { dmg: 4.5, atkSpd: 0.5, range: 92, em_dark: 5.0, weight: 110 },
    offhandStats: {},
    lore: '刺客? 黑刃? Trivago.',
    abilities: [
      S('被動', '影潛者 Shadow Assassin', '手持這把武器時免疫發光效果。'),
      S('被動', '隱秘性 Stealthiness', '在隱形狀態下手持此武器時，將會被增益 2 點暗屬性 DMG 和 20% 速度。')
    ]
  },
  {
    id: 'jormungandr_tooth', code: 2040, name: '耶夢加得之牙', en: "Jörmungandr's Tooth",
    category: 'melee', subtype: 'dagger', offhandCapable: true, cost: 11, rarity: 'legendary', sprite: 'wpn_dagger_earth',
    stats: { dmg: 5.5, atkSpd: 0.5, range: 94, em_earth: 2.0, weight: 130 },
    offhandStats: { dmg: 1.2, spd: 10 },
    activeE: { name: '諸神黃昏', cd: 1.0, minMana: 15000, manaCost: 15000, radiusBlocks: 20 },
    offhandE: { name: '銜尾蛇的吞噬', cd: 1.0, manaCost: 5000, radiusBlocks: 5 },
    lore: '終焉，伴隨著新生。',
    abilities: [
      S('[E]（主手）', '諸神黃昏 Ragnarok', '給予半徑 20 格範圍內的敵人封印、混沌及冰凍效果。（消耗至少 15000 Mana）'),
      S('[E]（副手持有）', '銜尾蛇的吞噬 Ouroboros\' Devour', '副手持有這把武器時，給予半徑 5 格範圍內的敵人劇毒效果。（消耗固定 5000 Mana）')
    ]
  },

  // ===================== MELEE: LONGSWORDS =====================
  {
    id: 'blaze_sword', code: 3040, name: '熾焰劍', en: 'Blaze Sword',
    category: 'melee', subtype: 'longsword', cost: 6, rarity: 'epic', sprite: 'wpn_sword_fire',
    stats: { dmg: 7.5, atkSpd: 0.8, range: 112, em_fire: 3.0, weight: 260 },
    lore: '由上乘的烈焰粉所製作。', abilities: []
  },
  {
    id: 'leaf_steel_sword', code: 3030, name: '鋼葉劍', en: 'Leaf Steel Sword',
    category: 'melee', subtype: 'longsword', cost: 8, rarity: 'epic', sprite: 'wpn_sword_earth',
    stats: { dmg: 7.5, atkSpd: 0.8, range: 112, em_earth: 5.0, aff_wind: 15, weight: 250 },
    lore: '用富含土系元素的鋼鐵製成。',
    abilities: [S('被動', '大自然的欣賜 Bounty From Earth', '當你的最大 HP 低於 110 時，增加 30% 受治療量。')]
  },
  {
    id: 'jurisdiction_of_selene', code: 3020, name: '塞勒涅的權能', en: 'Jurisdiction of Selene',
    category: 'melee', subtype: 'longsword', cost: 12, rarity: 'legendary', sprite: 'wpn_sword_water',
    stats: { dmg: 7.0, atkSpd: 0.8, range: 112, em_water: 3.0, aff_fire: 25, weight: 240 },
    activeE: { name: '鏡花水月', cd: 1.0, manaCost: 1500, radiusBlocks: 1.5 },
    lore: '汝等無需驚惶，因為祂與汝等同在，直至萬物消逝。',
    abilities: [
      S('被動', '滿月 Full Moon', '當 HP 高於 33% 時，免疫致盲效果和黑暗效果。'),
      S('被動', '殘月 Waning Moon', '當 HP 低於 33% 時，免疫發光效果。'),
      S('被動', '新月 Crescent', '給予直徑 4 格範圍內的敵人冰凍效果。'),
      S('[E]', '鏡花水月 Lunacy', '控制水流，推動直徑 3 格範圍內的敵人後退。（消耗 Mana）')
    ]
  },
  {
    id: 'excalibur', code: 3010, name: '王者之劍', en: 'Excalibur',
    category: 'melee', subtype: 'longsword', cost: 14, rarity: 'legendary', sprite: 'wpn_sword_gold',
    stats: { dmg: 8.5, atkSpd: 0.8, range: 116, selfGlowing: true, weight: 280 },
    lore: '力量的代價。',
    abilities: [
      S('被動', '金光璀璨的聖劍 Shiny Weapon', '手持這把武器時將會獲得發光 I 效果（俯視角：吸引怪物仇恨）。'),
      S('被動', '王者的意志 Glory of Justice', '在 HP 低於 51% 時增加 3 點 DMG <+20.0 光屬性 EM>。')
    ]
  },

  // ===================== MELEE: ODACHIS =====================
  {
    id: 'wooden_odachi', code: 4020, name: '木大太刀', en: 'Wooden Odachi',
    category: 'melee', subtype: 'odachi', cost: 3, rarity: 'uncommon', sprite: 'wpn_odachi_wood',
    stats: { dmg: 4.0, atkSpd: 0.75, range: 110, spd: 15, weight: 180 },
    lore: '使用優質原木打造。', abilities: []
  },
  {
    id: 'ice_odachi', code: 4030, name: '寒冰大太刀', en: 'Ice Odachi',
    category: 'melee', subtype: 'odachi', cost: 4, rarity: 'rare', sprite: 'wpn_odachi_ice',
    stats: { dmg: 3.0, atkSpd: 0.75, range: 110, em_water: 4.0, weight: 220 },
    lore: 'Let it go!!!', abilities: []
  },
  {
    id: 'poison_odachi', code: 4040, name: '劇毒大太刀', en: 'Poison Odachi',
    category: 'melee', subtype: 'odachi', cost: 5, rarity: 'epic', sprite: 'wpn_odachi_poison',
    stats: { dmg: 4.0, atkSpd: 0.75, range: 110, em_earth: 4.0, weight: 240 },
    proc: { chance: 0.2, effect: 'poison', duration: 3.0, pctMaxHpPerSec: 7 },
    lore: '蛇蠍之噬。',
    abilities: [S('被動', '劇毒大太刀', '有 20% 的機率造成 3 秒的劇毒效果（7% HP/秒，以 100 HP 基準換算上限 7/秒）。')]
  },
  {
    id: 'fire_odachi', code: 4050, name: '烈焰大太刀', en: 'Fire Odachi',
    category: 'melee', subtype: 'odachi', cost: 5, rarity: 'epic', sprite: 'wpn_odachi_fire',
    stats: { dmg: 4.0, atkSpd: 0.75, range: 110, em_fire: 4.0, weight: 800 },
    proc: { chance: 0.2, effect: 'burn', duration: 4.0, dmgPerSec: 6 },
    lore: '開闢道路。',
    abilities: [S('被動', '烈焰大太刀', '有 20% 的機率造成 4 秒的燃燒效果（6 HP/秒）。')]
  },
  {
    id: 'iron_odachi', code: 4060, name: '鐵大太刀', en: 'Iron Odachi',
    category: 'melee', subtype: 'odachi', cost: 6, rarity: 'epic', sprite: 'wpn_odachi',
    stats: { dmg: 7.0, atkSpd: 0.75, range: 110, stamina: 3000, weight: 280 },
    lore: '身經百戰。', abilities: []
  },
  {
    id: 'electric_odachi', code: 4070, name: '閃電大太刀', en: 'Electric Odachi',
    category: 'melee', subtype: 'odachi', cost: 6, rarity: 'epic', sprite: 'wpn_odachi_wind',
    stats: { dmg: 4.0, atkSpd: 0.75, range: 110, spd: 15, em_wind: 4.0, weight: 220 },
    lore: '我是來勢洶洶的風暴！', abilities: []
  },
  {
    id: 'muramasa', code: 4080, name: '妖刀村正', en: 'Demon Blade Muramasa',
    category: 'melee', subtype: 'odachi', cost: 13, rarity: 'legendary', sprite: 'wpn_odachi_muramasa',
    stats: { dmg: 5.0, atkSpd: 0.75, range: 114, hp: -30, em_fire: 2.5, em_earth: 2.5, em_dark: 3.0, weight: 260 },
    lore: '被惡鬼詛咒的刀，刀中充斥著無盡的血性與混沌。',
    abilities: [
      S('被動', '村正 Muramasa', '每擁有 2 點暗屬性 EM，增加 1 點 DMG。'),
      S('被動', '與惡鬼的契約 Pact with the Demon', '當 HP 低於 50%，增加 20 DEF，30 點暗屬性、10 點火屬性、10 點土屬性 AFF 和 1.5 DMG。')
    ]
  },

  // ===================== MELEE: GREATSWORDS =====================
  {
    id: 'giant_sword', code: 5010, name: '巨人之劍', en: 'Giant Sword',
    category: 'melee', subtype: 'greatsword', cost: 8, rarity: 'epic', sprite: 'wpn_greatsword',
    stats: { dmg: 6.0, atkSpd: 1.0, range: 120, weight: 450 },
    lore: '由暮光之神所鍛造的劍。',
    abilities: [S('被動', '防禦是最好的攻擊 Defense is the Best Offense', '每 40 DEF 將增加 1 DMG。')]
  },
  {
    id: 'an_utu', code: 5020, name: '安烏圖的顯現', en: 'Manifestation of An-Utu',
    category: 'melee', subtype: 'greatsword', cost: 13, rarity: 'legendary', sprite: 'wpn_greatsword_utu',
    stats: { dmg: 2.0, atkSpd: 1.0, range: 120, hp: 50, em_fire: 3.0, weight: 480 },
    activeE: { name: '為「祂」而獻祭', cd: 20.0, duration: 15.0 },
    lore: '應當敬畏神，做好覺悟！因那沙瑪什審判之時已經到了。',
    abilities: [
      S('被動', '會見沙瑪什的代價 Price of meeting Shamash', '當 HP 高於 50% 時，你的自然回復倍數將會減少 100%。'),
      S('[E]', '為「祂」而獻祭 Sacrifice for god', '減少現時 HP 的 33%，同時於 15 秒內，以每 30 最大 HP 增加 1 DMG。（當你的 HP 超過 50% 時將減至 50% HP）（冷卻 20 秒）'),
      S('被動', '安烏圖的神跡 Blessing of Utu', '當 HP 低於 50% 時，增加 20 DEF，5 DMG 以及 20 全屬性 AFF。')
    ]
  },

  // ===================== SHIELDS ([F] block / perfect parry) =====================
  {
    id: 'wooden_shield', code: 6010, name: '木盾', en: 'Wooden Shield',
    category: 'shield', subtype: 'shield', offhandCapable: true, cost: 1, rarity: 'uncommon', sprite: 'shd_wood',
    stats: { dmg: 1.0, hp: 8, def: 30, atkSpd: 0.7, range: 84 },
    offhandStats: { hp: 8, def: 15 },
    lore: '您會從RPG遊戲中的初始NPC那裡獲得的盾牌。', abilities: []
  },
  {
    id: 'iron_shield', code: 6020, name: '鐵盾', en: 'Iron Shield',
    category: 'shield', subtype: 'shield', offhandCapable: true, cost: 2, rarity: 'uncommon', sprite: 'shd_iron',
    stats: { dmg: 1.0, hp: 10, def: 35, atkSpd: 0.7, range: 84 },
    offhandStats: { hp: 10, def: 20 },
    lore: '哇哦好閃哦哦哦', abilities: []
  },
  {
    id: 'bone_shield', code: 6060, name: '骨盾', en: 'Bone Shield',
    category: 'shield', subtype: 'shield', offhandCapable: true, cost: 4, rarity: 'rare', sprite: 'shd_iron',
    stats: { dmg: 2.0, hp: 10, def: 30, atkSpd: 0.7, range: 84 },
    offhandStats: { hp: 10, def: 25, spd: 10 },
    lore: '咯咯！', abilities: []
  },
  {
    id: 'heavy_shield', code: 6030, name: '重型盾', en: 'Heavy Shield',
    category: 'shield', subtype: 'shield', offhandCapable: true, cost: 5, rarity: 'epic', sprite: 'shd_heavy',
    stats: { dmg: 2.0, hp: 15, def: 50, spd: -10, atkSpd: 0.8, range: 84 },
    offhandStats: { hp: 15, def: 40, spd: -10 },
    lore: '由技術精湛的鐵匠製作。',
    abilities: [
      S('被動', '無敵堡壘 Unbeatable Fortress', '在 HP 低於 40% 時增加 20 DEF（無法疊加）。'),
      S('被動', '重型盾 Heavy Shield', '減少 10% 速度。')
    ]
  },
  {
    id: 'rattan_shield', code: 6090, name: '藤盾', en: 'Rattan Shield',
    category: 'shield', subtype: 'shield', offhandCapable: true, cost: 6, rarity: 'epic', sprite: 'shd_wood',
    stats: { dmg: 1.0, hp: 50, aff_fire: -15, aff_water: 25, aff_wind: 25, atkSpd: 0.7, range: 84 },
    offhandStats: { hp: 50, aff_fire: -15, aff_water: 10, aff_wind: 10 },
    lore: '完美的燃料。', abilities: []
  },
  {
    id: 'bedrock_shield', code: 6070, name: '基岩盾', en: 'Bedrock Shield',
    category: 'shield', subtype: 'shield', offhandCapable: true, cost: 7, rarity: 'epic', sprite: 'shd_heavy',
    stats: { dmg: 5.0, hp: 20, def: 65, spd: -25, knockback: 1.6, atkSpd: 0.8, range: 86 },
    offhandStats: { hp: 20, def: 55 },
    lore: '噢！太堅硬了！',
    abilities: [S('被動', '擊退 I', '主手持有時內建擊退 I。')]
  },
  {
    id: 'bladed_shield', code: 6080, name: '盾刃', en: 'Bladed Shield',
    category: 'shield', subtype: 'shield', offhandCapable: true, cost: 8, rarity: 'epic', sprite: 'shd_fire', elementColorName: true,
    stats: { dmg: 6.0, atkSpd: 0.75, range: 92 },
    offhandStats: {},
    activeE: { name: '元素抗性', cd: 0.3 },
    lore: '受到元素精靈的加護。',
    abilities: [
      S('被動', '當前元素', '主手：6 DMG、5.0 當前元素 EM、+15 當前元素 AFF；副手：+5 當前元素 AFF。'),
      S('[E]', '元素抗性 Elemental Resistance', '切換火、水、風、土四種屬性（名稱顏色、EM 與 AFF 同步切換）。')
    ]
  },
  {
    id: 'mega_shield', code: 6040, name: '巨盾', en: 'Mega Shield',
    category: 'shield', subtype: 'shield', offhandCapable: true, cost: 9, rarity: 'epic', sprite: 'shd_heavy',
    stats: { dmg: 3.0, hp: 25, def: 100, spd: -30, antiKb: true, atkSpd: 0.85, range: 86 },
    offhandStats: { hp: 25, def: 60, antiKb: true },
    lore: '由混凝土打造的巨牆。',
    abilities: [S('被動', '抗擊退 Anti-Knockback', '獲得擊退抗性。')]
  },
  {
    id: 'plasma_shield', code: 6050, name: '等離子盾', en: 'Plasma Shield',
    category: 'shield', subtype: 'shield', offhandCapable: true, cost: 11, rarity: 'legendary', sprite: 'shd_plasma',
    stats: { dmg: 7.0, hp: 20, def: 30, em_light: 5.0, selfGlowing: true, atkSpd: 0.75, range: 90 },
    offhandStats: { dmg: 1.0, hp: 20, def: 50, spd: 10, aff_light: 5, aff_dark: 5, selfGlowing: true },
    lore: '充滿力量的魔力盾牌。',
    abilities: [
      S('被動', '散發光芒的護盾 Shiny Shield', '手持這面護盾時將會獲得發光效果（俯視角：吸引怪物仇恨）。'),
      S('被動', '希望之星 Beacon of Hope', '當 HP 低於 33% 時，增加 15 全屬性 AFF。')
    ]
  },

  // ===================== BOWS =====================
  {
    id: 'great_bow', code: 7020, name: '精良弓', en: 'Great Bow',
    category: 'bow', subtype: 'longbow', cost: 5, rarity: 'rare', sprite: 'wpn_bow',
    stats: { pow: 7.0, loadTime: 1.0, projSpd: 5.0 * MS_TO_PX, range: 700, weight: 180 },
    lore: '值得信賴的弓。', abilities: []
  },
  {
    id: 'heavy_bow', code: 7030, name: '重型弓', en: 'Heavy Bow',
    category: 'bow', subtype: 'longbow', cost: 5, rarity: 'rare', sprite: 'wpn_bow',
    stats: { pow: 11.2, loadTime: 1.6, projSpd: 4.0 * MS_TO_PX, range: 700, spd: -10, weight: 260 },
    lore: '請小心使用。', abilities: []
  },
  {
    id: 'quick_charge_crossbow', code: 7040, name: '速射弩', en: 'Quick Charge Crossbow',
    category: 'bow', subtype: 'shortbow', cost: 9, rarity: 'epic', sprite: 'wpn_bow', hitscan: true,
    stats: { pow: 4.75, loadTime: 0.5, bowVelocity: 3.0, projSpd: 2600, range: 3.0 * 3 * BLOCK, spd: 10, weight: 120 },
    lore: '跑啊那裏有盾啊啊啊啊',
    abilities: [S('被動', '雷射模式（源碼）', '0.5 秒蓄力的即中雷射箭；手持 +10% 速度。')]
  },
  {
    id: 'nightmare', code: 7050, name: '夢魘', en: 'Nightmare',
    category: 'bow', subtype: 'longbow', cost: 9, rarity: 'epic', sprite: 'wpn_bow_dark',
    stats: { pow: 7.7, loadTime: 1.1, projSpd: 4.0 * MS_TO_PX, range: 720, weight: 200 },
    lore: '融入漆黑之中，化作夢魘。',
    abilities: [
      S('被動', '突發驚嚇 Jumpscare', '當你拉弓超過 1.5 秒時，你將會獲得 200% ALL 🏹EM，箭矢會獲得 +3 POW，並且你的箭矢會以 7 m/s 的速度行進。'),
      S('被動', '完全蓄力 Full Charge', '當你的弓拉滿時，你將會獲得 1.8 POW <+7.0 暗屬性 EM>。')
    ]
  },
  {
    id: 'hurricane_bow', code: 7060, name: '颶風弓', en: 'Hurricane Bow',
    category: 'bow', subtype: 'longbow', offhandCapable: true, cost: 13, rarity: 'legendary', sprite: 'wpn_bow_wind',
    stats: { pow: 9.0, dmg: 5.0, loadTime: 0.9, projSpd: 3.5 * MS_TO_PX, range: 720, spd: 15, baseMana: 1200, em_wind: 1.0, weight: 160 },
    bowEm: { wind: 3.0, fire: -3.0, water: -3.0, earth: -3.0, light: -3.0, dark: -3.0 },
    offhandStats: {},
    activeE: { name: '操縱輕風', cd: 0.5, manaCost: 1500, duration: 2.5 },
    offhandE: { name: '高壓氣流', cd: 0.6, manaCost: 1500, dashBlocks: 3 },
    lore: '掌握手中的狂風。',
    abilities: [
      S('[E]（主手）', '操縱輕風 Manipulation of Wind', '在你腳下製造一陣風以助緩降（俯視角：2.5 秒浮空，免疫擊退、移速 +30%）。（消耗 Mana）'),
      S('[E]（副手持有）', '高壓氣流 Pressurized Wind', '副手持有這把弓時，產生使玩家退後的陣風。（消耗 Mana）'),
      S('被動', '箭矢元素（源碼）', '弓箭：4.0 風屬性 EM、其他元素 EM -3.0；主手：+15% 速度、+1200 Base Mana。')
    ]
  },
  {
    id: 'destroyer', code: 7070, name: '毀滅者', en: 'Destroyer',
    category: 'bow', subtype: 'longbow', cost: 20, rarity: 'mythic', sprite: 'wpn_bow_mythic',
    stats: { pow: 60.0, loadTime: 2.0, projSpd: 10.0 * MS_TO_PX, range: 900, weight: 320, allEm: -100 },
    lore: '自魔物殘骸所鑄造的毀滅之弓，因其威能而被施加禁錮。',
    abilities: [
      S('被動', '被封印的神話 Sealed Mythic Bow', '毀滅者將會固定擁有 60 POW、2.0 秒拉弓時間、0 🏹STR，並且你的箭矢會以 10 m/s 的固定速度行進。只有拉滿毀滅者時，玩家才可造成傷害。'),
      S('被動', '咒縛蝕啃 Seal Devour', '在戰鬥狀態時，「被封印的神話」將不再生效。毀滅者的⌚拉弓時間將被減少 1.0 秒，POW 將被減少 80%，而箭矢飛行速度會被減少 3 m/s。'),
      S('被動', '咒縛移轉 Seal Inheritance', '在戰鬥狀態時，你會被附加封印效果（-40% 最大 HP）。')
    ]
  },

  // ===================== WANDS & STAVES =====================
  ...[
    ['ignis_wand', 8011, '真紅巫師法杖', 'Ignis Scholar Wand', 'fire', '#FF4D36', 'wpn_wand_fire', '加上一抹魔法火焰...'],
    ['aqua_wand', 8012, '蒼青巫師法杖', 'Aqua Scholar Wand', 'water', '#36D6FF', 'wpn_wand_water', '控制流動的能力...'],
    ['ventus_wand', 8013, '龍捲巫師法杖', 'Ventus Scholar Wand', 'wind', '#55FF66', 'wpn_wand_wind', '隨風飄蕩...'],
    ['terra_wand', 8014, '土曜巫師法杖', 'Terra Scholar Wand', 'earth', '#BA6630', 'wpn_wand_earth', '借助森林與大地之力...'],
    ['lux_wand', 8015, '銀光巫師法杖', 'Lux Scholar Wand', 'light', '#FFF570', 'wpn_wand_light', '與榮光和正義同行...'],
    ['tenebris_wand', 8016, '幽影巫師法杖', 'Tenebris Scholar Wand', 'dark', '#9B4DFF', 'wpn_wand_dark', '以惡念施於惡魔...']
  ].map(([id, code, name, en, el, col, spr, lore]) => ({
    id, code, name, en, category: 'wand', subtype: 'beam', cost: 3, rarity: 'rare', nameColor: col, sprite: spr,
    stats: { magicDmg: 3.5, baseMana: 1500, [`em_${el}`]: 4.0, atkSpd: 0.6, manaCost: 1000, range: 520 },
    lore, abilities: [S('左鍵', '技能：元素魔法光束', `射出${name.slice(0, 2)}屬性光束（4.0 對應元素 EM）。消耗 1000 Mana。`)]
  })),
  {
    id: 'rainbow_wand', code: 8020, name: '彩虹法杖', en: 'Rainbow Wand',
    category: 'wand', subtype: 'beam', cost: 7, rarity: 'epic', sprite: 'wpn_wand_rainbow',
    stats: { magicDmg: 7.5, baseMana: 2500, atkSpd: 0.6, manaCost: 1500, range: 540,
      em_fire: 1.0, em_water: 1.0, em_wind: 1.0, em_earth: 1.0, em_light: 1.0, em_dark: 1.0 },
    lore: '天翻地覆。',
    abilities: [S('左鍵', '技能：魔法光束', '射出同時施加全 6 種元素（各 1.0 EM）的光束。消耗 1500 Mana。')]
  },
  ...[
    ['healing_wand', 8040, '回復法杖', 'Healing Wand', 2, 'uncommon', 2.5, 500, 5.0, 750, 1.5],
    ['healing_staff', 8041, '回復魔杖', 'Healing Staff', 4, 'rare', 2.5, 500, 7.5, 1000, 3.0],
    ['healing_scepter', 8042, '回復權杖', 'Healing Scepter', 6, 'epic', 4.0, 1000, 10.0, 2500, 2.0]
  ].map(([id, code, name, en, cost, rarity, md, bm, heal, mana, cd]) => ({
    id, code, name, en, category: 'wand', subtype: 'healing_wand', cost, rarity, sprite: 'wpn_wand_light', healAmount: heal,
    stats: { magicDmg: md, dmg: 1.5, baseMana: bm, atkSpd: cd, manaCost: mana, range: 520 },
    lore: '治療系法杖。',
    abilities: [S('左鍵', '技能：回復光束 Healing Beam', `射出可回復隊友 ${heal} HP 的光束（每當擊中敵人時，依目標每 1 點最大 HP 增加 1% DMG，最多 200%）。消耗 ${mana} Mana（冷卻 ${cd} 秒）。`)]
  })),
  {
    id: 'waltz', code: 8060, name: '華爾茲', en: 'Waltz',
    category: 'wand', subtype: 'waltz', cost: 7, rarity: 'epic', sprite: 'wpn_wand_dark', darkTyped: true,
    stats: { magicDmg: 3.5, atkSpd: 1.2, manaCost: 1100, range: 15 * BLOCK, waveSpeed: 5 * BLOCK },
    doubleE: { name: '喪狂舞步', cd: 25.0, minMana: 10000, manaCost: 10000, radiusBlocks: 15, debuffDur: 5.0, curseDur: 120, curseMax: 5, curseInterval: 18, selfDmgDownDur: 5.0 },
    lore: '以歡快舞步印證昔日風光。',
    abilities: [
      S('左鍵', '華爾茲的迴聲 Echo of Waltz', '射出一發射程為 15 格，以 5 m/s 速度行走的衝擊波（暗屬性傷害，穿透）。消耗 1100 Mana（冷卻 1.2 秒）。'),
      S('[雙擊 E]', '喪狂舞步 Frenzied Steps', '根據玩家的元素，在 5 秒內給予 15 格半徑範圍內的敵人所對應的元素減益效果。受影響的敵人會被附加持續 120 秒的詛咒，詛咒最多可疊加 5 次（每次附加詛咒之間有 18 秒的間隔）。一旦使用，使用者的 ALL DMG 將被減少 50%（5 秒）。消耗至少 10000 Mana（冷卻 25 秒）。'),
      S('被動', '華爾茲舞疫 Waltzing Plague', '對於每個級別的詛咒，華爾茲的迴聲將會造成額外的 4 點暗屬性 DMG。')
    ]
  },
  {
    id: 'hive_staff', code: 8080, name: '蜂巢法杖', en: 'Hive Staff',
    category: 'wand', subtype: 'hive', cost: 9, rarity: 'epic', sprite: 'wpn_wand_earth',
    stats: { dmg: 3.0, atkSpd: 0.7, range: 100, baseMana: 3000, hp: 20, weight: 200,
      beeManaCost: 3000, beeHpCost: 2, beeCd: 0.75, beeMax: 5, beeHp: 5, beeDmg: 2.5, beeEm: 3.0 },
    activeE: { name: '蜂群召回', cd: 10.0 },
    doubleE: { name: '蜂群獻祭新生', cd: 60.0, manaCost: 12000, healPerBee: 3, radiusBlocks: 7.5 },
    lore: '蜂巢法杖。',
    abilities: [
      S('右鍵', '技能：嗡嗡襲擊 Buzzing Assault', '召喚一隻蜜蜂來攻擊你的敵人（5 HP、2.5 DMG、3.0 土屬性 EM，最多 5 隻；蜜蜂在攻擊後 5 秒會死亡）。消耗 3000 Mana + 2 HP（冷卻 0.75 秒）。'),
      S('[E]（隱藏・源碼）', '蜂群召回', '將你所有的蜜蜂傳送回身邊（冷卻 10 秒）。'),
      S('[雙擊 E]（隱藏・源碼）', '蜂群獻祭新生', '犧牲場上所有蜜蜂，每隻為 7.5 格內隊友回復 3 HP，並在身邊召喚 5 隻新蜜蜂。消耗 12000 Mana（冷卻 60 秒）。')
    ]
  },
  {
    id: 'virtuoso', code: 8050, name: '演奏家', en: 'Virtuoso',
    category: 'wand', subtype: 'virtuoso', cost: 6, rarity: 'epic', sprite: 'wpn_wand_rainbow',
    stats: { atkSpd: 10.0, range: 520, ballSpeed: 520,
      modes: [
        { name: '夜想曲 Nocturne', mode: '緩速', manaCost: 1500, radiusBlocks: 4, slowPct: 5, dur: 3.0, color: '#63B3ED' },
        { name: '詠嘆調 Aria', mode: '擊退', manaCost: 3000, radiusBlocks: 5, color: '#55FF66' },
        { name: '鎮魂曲 Requiem', mode: '干擾', manaCost: 4500, radiusBlocks: 3, slowPct: 100, dur: 3.0, blind: 1.0, color: '#FFAA00' }
      ] },
    doubleE: { name: '樂章切換', cd: 0.3 },
    lore: '演奏家：夜想曲／詠嘆調／鎮魂曲。',
    abilities: [
      S('左鍵', '夜想曲 Nocturne', '射出一個魔球；一旦落地，半徑 4 格範圍內的敵人的速度將會被減少 5%（3 秒）。（冷卻 10 秒）'),
      S('左鍵', '詠嘆調 Aria', '射出一個魔球；一旦落地，半徑 5 格範圍內的敵人（及隊友，本作關閉隊友彈飛）將會被彈走。消耗 3000 Mana（冷卻 10 秒）'),
      S('左鍵', '鎮魂曲 Requiem', '射出一個魔球；一旦落地，半徑 3 格範圍內的敵人的速度將會被減少 100%（3 秒），同時給予敵人 1 秒的致盲效果。消耗 4500 Mana（冷卻 10 秒）'),
      S('[雙擊 E]', '樂章切換', '蹲下兩次以切換夜想曲、鎮魂曲、詠嘆調三種模式。')
    ]
  },
  {
    id: 'staff_of_inferno', code: 8030, name: '煉獄法杖', en: 'Staff of Inferno',
    category: 'wand', subtype: 'inferno', cost: 13, rarity: 'legendary', sprite: 'wpn_wand_fire',
    stats: { magicDmg: 7.0, dmg: 1.5, baseMana: 2500, em_fire: 4.0, atkSpd: 0.6, manaCost: 500, range: 560, emberMax: 6, emberLife: 12 },
    activeE: { name: '餘燼歸返 / 烈焰齊射', cd: 0.5, recallMana: 2000, barrageMana: 4000 },
    lore: '喚起煉獄之火。',
    abilities: [
      S('左鍵', '技能：火球術 Fireball', '能夠發射火球（落地後化為餘燼停留 12 秒）。消耗 500 Mana。'),
      S('[E]', '餘燼歸返 Ember Recall', '將所有火球召回身邊。消耗 2000 Mana。'),
      S('被動', '灰燼壁壘 Cinder Bastion', '召回的火球將使你獲得 20 點防禦。'),
      S('[E]（有環繞火球時）', '烈焰齊射 Inferno Barrage', '向敵人發射所有召回的火球。消耗 4000 Mana。')
    ]
  },
  {
    id: 'cagebirds', code: 8070, name: '籠中鳥', en: 'Cagebirds',
    category: 'wand', subtype: 'cagebirds', cost: 14, rarity: 'legendary', sprite: 'wpn_wand_water',
    stats: { magicDmg: 5.0, dmg: 0, baseMana: 3000, em_water: 10.0, atkSpd: 1.0, manaCost: 1000, range: 560 },
    doubleE: { name: '若我未曾飛翔', cd: 3.0, manaCost: 5000, manaPerSec: 1000, maxRadiusBlocks: 30, expandBlocksPerSec: 10, wandMult: 3.5, hold: true },
    lore: '我本可以忍受黑暗。',
    abilities: [
      S('被動', '折翼 Clipped Wings', '被此武器施加冰凍狀態的敵人將獲得一層可疊加的「折翼」標記，持續 10 秒。重新施加冰凍將刷新持續時間並增加 1 層（最多 3 層），並重新觸發所有先前層數的效果；標記結束時所有層數重置。1：水屬性 AFF -50%；2：Mana 回復降低 50%（7 秒；怪物：特殊攻擊充能 -50%）；3：立即扣除 1500 Stamina（怪物：硬直 0.75 秒並打斷蓄力）。'),
      S('左鍵', '技能：振翅 Flutter', '發射一道水刃。消耗 1000 Mana（冷卻 1 秒）。'),
      S('[雙擊並按住 E]', '若我未曾飛翔 If I Had Never Soared', '以自身為中心展開圓形「牢籠」，對範圍內所有帶有「折翼」標記的目標造成 3.5 倍魔杖傷害，並在施加傷害後移除標記。啟動期間「牢籠」持續消耗魔力並逐漸向外擴張（Mana 停止回復，最大半徑 30 格）。消耗：初始 5000 Mana + 每秒 1000 Mana。')
    ]
  }
];

const WEAPON_MAP = Object.fromEntries(WEAPONS.map(w => [w.id, w]));
const LEGENDARY_WEAPONS = WEAPONS.filter(w => w.rarity === 'legendary');
const MYTHIC_WEAPONS = WEAPONS.filter(w => w.rarity === 'mythic');

// Full ability list for UI tooltips (subtype technique + weapon-specific lore abilities)
function getWeaponAbilityList(w) {
  if (!w) return [];
  const list = [];
  if (SUBTYPE_LORE[w.subtype]) list.push(SUBTYPE_LORE[w.subtype]);
  if (w.sweep) list.push(SUBTYPE_LORE.sweep);
  if (w.category === 'bow') list.push(w.hitscan ? SUBTYPE_LORE.bow_hitscan : SUBTYPE_LORE.bow);
  if (w.id === 'scholar_wand') list.push(SUBTYPE_LORE.magic_beam);
  return list.concat(w.abilities || []);
}

function getWeaponStatLine(w) {
  const s = w.stats || {};
  const parts = [];
  if (s.dmg) parts.push(`${s.dmg} DMG`);
  if (s.pow) parts.push(`${s.pow} POW`);
  if (s.loadTime) parts.push(`${s.loadTime}s ⌚LT`);
  if (s.magicDmg) parts.push(`${s.magicDmg} MagicDmg`);
  if (s.hp) parts.push(`${s.hp > 0 ? '+' : ''}${s.hp} HP`);
  if (s.def) parts.push(`+${s.def} DEF`);
  if (s.spd) parts.push(`${s.spd > 0 ? '+' : ''}${s.spd}% SPD`);
  if (s.baseMana) parts.push(`+${s.baseMana} Base Mana`);
  if (s.stamina) parts.push(`+${s.stamina} Stamina`);
  if (s.lifesteal) parts.push(`${s.lifesteal}% 吸血`);
  for (const ek of ['fire', 'water', 'wind', 'earth', 'light', 'dark']) {
    if (s[`em_${ek}`]) parts.push(`${s[`em_${ek}`]} ${ek.toUpperCase()} EM`);
    if (s[`aff_${ek}`]) parts.push(`${s[`aff_${ek}`] > 0 ? '+' : ''}${s[`aff_${ek}`]} ${ek.toUpperCase()} AFF`);
  }
  return parts.join(' · ');
}

__exports.BLOCK = BLOCK;
__exports.MS_TO_PX = MS_TO_PX;
__exports.SUBTYPE_LORE = SUBTYPE_LORE;
__exports.WEAPONS = WEAPONS;
__exports.WEAPON_MAP = WEAPON_MAP;
__exports.LEGENDARY_WEAPONS = LEGENDARY_WEAPONS;
__exports.MYTHIC_WEAPONS = MYTHIC_WEAPONS;
__exports.getWeaponAbilityList = getWeaponAbilityList;
__exports.getWeaponStatLine = getWeaponStatLine;
  };

  // ==================== MODULE: ./engine/elementSystem.js ====================
  __factories["./engine/elementSystem.js"] = function(__exports, __require) {
// Devas 6-Element Affinity (元素韌性), Primary Break & 6 Secondary Reactions Engine
// Includes lore-exact Clipped Wings (Cagebirds) 3-stack escalation & Odachi Burn/Poison procs!

const { ELEMENTS, ELEMENT_KEYS, CLASSICAL_ELEMENTS, REACTIONS } = __require("./constants.js");

function createAffinityState(baseMax = 20.0) {
  const max = {};
  const cur = {};
  for (const ek of ELEMENT_KEYS) {
    max[ek] = baseMax;
    cur[ek] = baseMax;
  }
  return {
    maxAffinity: max,
    affinity: cur,
    lastAffinityHitTimer: 0,
    reactionCd: { vaporize: 0, fission: 0, electrify: 0, erosion: 0, sprout: 0, decay: 0 }
  };
}

function getEffectiveMaxAffinity(entity, ek) {
  let base = entity.maxAffinity?.[ek] ?? 20.0;
  if (entity.effects?.erosion > 0) base *= 0.25; // Erosion: -75% all Max Affinities
  if (ek === 'water' && (entity.effects?.clipped_wings_stacks || 0) >= 1 && entity.effects?.clipped_wings > 0) {
    base *= 0.50; // Cagebirds Clipped Wings Stack 1: -50% Water AFF
  }
  return Math.max(2.0, base);
}

function resolveReactionPair(activeElem, hitElem) {
  const pair = new Set([activeElem, hitElem]);
  if (pair.has('fire') && pair.has('water')) return 'vaporize';
  if (pair.has('fire') && pair.has('wind')) return 'fission';
  // Electrify: STRICTLY ONE-WAY (Water Freeze -> Wind)
  if (activeElem === 'water' && hitElem === 'wind') return 'electrify';
  if (pair.has('earth') && pair.has('wind')) return 'erosion';
  if (pair.has('water') && pair.has('earth')) return 'sprout';
  if (pair.has('fire') && pair.has('earth')) return 'decay';
  return null;
}

function applyElementalMastery(target, attacker, emMap, gameCtx) {
  if (!target || target.dead || !emMap) return;

  for (const ek of ELEMENT_KEYS) {
    const rawEm = emMap[ek] || 0;
    if (rawEm <= 0.01) continue;

    const effMax = getEffectiveMaxAffinity(target, ek);
    if (target.affinity[ek] > effMax) target.affinity[ek] = effMax;

    target.affinity[ek] -= rawEm;
    target.lastAffinityHitTimer = 10.0;

    // 1. Secondary Reaction Check (Classical Elements ONLY: fire, water, wind, earth; Light & Dark excluded)
    if (CLASSICAL_ELEMENTS.includes(ek) && target.affinity[ek] <= effMax * 0.75) {
      let activeClassical = null;
      for (const cek of CLASSICAL_ELEMENTS) {
        if (cek === ek) continue;
        const debuffKey = ELEMENTS[cek].debuff;
        if ((target.effects?.[debuffKey] || 0) > 0) {
          activeClassical = cek;
          break;
        }
      }

      if (activeClassical) {
        const rxId = resolveReactionPair(activeClassical, ek);
        if (rxId && (target.reactionCd?.[rxId] || 0) <= 0) {
          triggerSecondaryReaction(rxId, activeClassical, ek, target, attacker, gameCtx);
          continue;
        }
      }
    }

    // 2. Primary Elemental Affinity Break (<= 0)
    if (target.affinity[ek] <= 0) {
      target.affinity[ek] = effMax;
      triggerPrimaryBreak(ek, target, attacker, gameCtx);
    }
  }
}

function applyCagebirdsClippedWings(target, gameCtx) {
  if (!target.effects) target.effects = {};
  target.effects.clipped_wings = 10.0;
  const stacks = Math.min(3, (target.effects.clipped_wings_stacks || 0) + 1);
  target.effects.clipped_wings_stacks = stacks;

  // Reapply all previous stack effects per lore:
  // Stack 1: Water AFF -50% (handled dynamically in getEffectiveMaxAffinity)
  const cap = getEffectiveMaxAffinity(target, 'water');
  if (target.affinity?.water > cap) target.affinity.water = cap;

  // Stack 2: Mana Regen / Special CD recharge -50% for 7s
  if (stacks >= 2) {
    target.effects.clipped_mana_slow = 7.0;
  }
  // Stack 3: Instantly removes 1500 Stamina (on monsters: 0.75s stagger + interrupts windup)
  if (stacks >= 3) {
    if (target.isMonster) {
      target.effects.paralysis = Math.max(target.effects.paralysis || 0, 0.75);
      target.specialWindup = 0;
    } else if (typeof target.stamina === 'number') {
      target.stamina = Math.max(0, target.stamina - 1500);
    }
  }
  gameCtx?.spawnFloatingText(target.x, target.y - 38, `🕊️ 折翼 x${stacks}!`, '#36D6FF', true);
}

function triggerPrimaryBreak(ek, target, attacker, gameCtx) {
  const el = ELEMENTS[ek];
  if (!target.effects) target.effects = {};

  if (ek === 'fire') {
    target.effects.burn = 5.0;
  } else if (ek === 'water') {
    target.effects.freeze = 5.0;
    if (attacker && attacker.computed?.mainWpn?.id === 'cagebirds') {
      applyCagebirdsClippedWings(target, gameCtx);
    }
  } else if (ek === 'wind') {
    target.effects.paralysis = 1.0;
    if (target.specialWindup > 0) target.specialWindup = 0;
  } else if (ek === 'earth') {
    target.effects.poison = 5.0;
  } else if (ek === 'light') {
    const hadSeal = target.effects.seal > 0;
    target.effects.seal = 10.0;
    target.effects.glowing = Math.max(target.effects.glowing || 0, 10.0);
    if (!hadSeal && target.isMonster) {
      target.hp = Math.min(target.hp, target.baseMaxHp * 0.70);
    }
  } else if (ek === 'dark') {
    target.effects.chaos = 10.0;
    target.effects.darkness = Math.max(target.effects.darkness || 0, 5.0);
  }

  gameCtx?.spawnFloatingText(target.x, target.y - 28, `破韌【${el.debuffName}】!`, el.color, true);
  gameCtx?.spawnBurstParticles(target.x, target.y, el.color, 12);
}

function triggerSecondaryReaction(rxId, elemA, elemB, target, attacker, gameCtx) {
  const rx = REACTIONS[rxId];
  target.reactionCd[rxId] = rx.cd;

  const debuffA = ELEMENTS[elemA].debuff;
  if (target.effects[debuffA] > 1.0) target.effects[debuffA] = 1.0;
  target.affinity[elemA] = getEffectiveMaxAffinity(target, elemA);
  target.affinity[elemB] = getEffectiveMaxAffinity(target, elemB);

  gameCtx?.spawnFloatingText(target.x, target.y - 44, `⚡ ${rx.name}!`, rx.color, true);
  gameCtx?.spawnBurstParticles(target.x, target.y, rx.color, 20);

  if (rxId === 'vaporize') {
    gameCtx?.dealTrueDamage(target, 6.0, attacker, '#FF9966');
    target.effects.vaporize_slow = 2.5;
  } else if (rxId === 'fission') {
    gameCtx?.dealTrueDamage(target, 8.0, attacker, '#FF7733');
    gameCtx?.createExplosionRing(target.x, target.y, 180, '#FF7733');
    const nearby = gameCtx?.getMonstersInRadius(target.x, target.y, 180) || [];
    for (const m of nearby) {
      const ang = Math.atan2(m.y - target.y, m.x - target.x);
      m.vx = (m.vx || 0) + Math.cos(ang) * 420;
      m.vy = (m.vy || 0) + Math.sin(ang) * 420;
      if (m !== target) gameCtx?.dealTrueDamage(m, 4.0, attacker, '#FF7733');
    }
  } else if (rxId === 'electrify') {
    // 5 blocks = 320px chain to all Frozen entities
    const frozenTargets = (gameCtx?.getMonstersInRadius(target.x, target.y, 320) || [])
      .filter(m => m === target || (m.effects?.freeze || 0) > 0);
    const chainCount = Math.max(1, frozenTargets.length);
    const chainDmg = 6.0 * chainCount;
    for (const m of frozenTargets) {
      gameCtx?.dealTrueDamage(m, chainDmg, attacker, '#66FFFF');
      m.effects.paralysis = Math.max(m.effects.paralysis || 0, 1.0);
      if (m !== target) {
        gameCtx?.spawnLightningArc(target.x, target.y, m.x, m.y, '#66FFFF');
      }
    }
  } else if (rxId === 'erosion') {
    target.effects.erosion = 10.0;
    for (const ek of ELEMENT_KEYS) {
      const cap = getEffectiveMaxAffinity(target, ek);
      if (target.affinity[ek] > cap) target.affinity[ek] = cap;
    }
  } else if (rxId === 'sprout') {
    const maxCap = (attacker?.maxHp || 100) * 4;
    const dmg = Math.min(maxCap, (target.maxHp || 100) * 0.03);
    gameCtx?.dealTrueDamage(target, Math.max(3.0, dmg), attacker, '#44EE88');
    if (attacker && !attacker.downed) {
      gameCtx?.healPlayer(attacker, (attacker.maxHp || 100) * 0.06);
    }
    target.effects.sprout_lifesteal = 5.0;
  } else if (rxId === 'decay') {
    target.effects.decay = 10.0;
  }
}

function tickEntityElementEffects(entity, dt, gameCtx) {
  if (!entity || entity.dead) return;
  const ef = entity.effects || (entity.effects = {});

  if (entity.reactionCd) {
    for (const k of Object.keys(entity.reactionCd)) {
      if (entity.reactionCd[k] > 0) entity.reactionCd[k] = Math.max(0, entity.reactionCd[k] - dt);
    }
  }

  if (entity.lastAffinityHitTimer > 0) {
    entity.lastAffinityHitTimer -= dt;
    if (entity.lastAffinityHitTimer <= 0 && entity.affinity) {
      for (const ek of ELEMENT_KEYS) {
        entity.affinity[ek] = getEffectiveMaxAffinity(entity, ek);
      }
    }
  }

  entity._dotAcc = (entity._dotAcc || 0) + dt;
  const doTick = entity._dotAcc >= 0.5;
  if (doTick) entity._dotAcc -= 0.5;

  if (ef.burn > 0 && doTick) {
    // Fire Odachi proc sets odachi_burn (6 HP/s = 3.0 per 0.5s); normal Burn = 3 HP/s (1.5 per 0.5s)
    const rate = ef.odachi_burn > 0 ? 3.0 : 1.5;
    gameCtx?.dealTrueDamage(entity, rate, null, '#FF4D36', true);
  }
  if (ef.freeze > 0 && doTick) {
    gameCtx?.dealPhysicalDamage(entity, 0.5, null, '#36D6FF', true);
  }
  if (ef.poison > 0 && doTick) {
    const maxHp = entity.maxHp || 100;
    const perHalfSec = ef.odachi_poison > 0
      ? Math.min(3.5, maxHp * 0.035) // Poison Odachi: 7% HP/s (capped at 7/s)
      : Math.min(3.0, maxHp * 0.01); // Standard Poison: 2% Max HP/s (capped at 6/s)
    gameCtx?.dealTrueDamage(entity, perHalfSec, null, '#BA6630', true);
  }
  if (ef.decay > 0 && doTick) {
    const curHp = Math.max(1, entity.hp || 1);
    gameCtx?.dealTrueDamage(entity, Math.max(0.4, curHp * 0.0025), null, '#995533', true);
  }

  for (const k of Object.keys(ef)) {
    if (k.endsWith('_stacks') || k.endsWith('_last_time')) continue;
    if (ef[k] > 0) {
      ef[k] = Math.max(0, ef[k] - dt);
      if (k === 'clipped_wings' && ef[k] <= 0) {
        ef.clipped_wings_stacks = 0;
      }
      if (k === 'waltz_curse' && ef[k] <= 0) {
        ef.waltz_curse_stacks = 0;
      }
    }
  }

  if (entity.isMonster && entity.baseMaxHp) {
    entity.maxHp = ef.seal > 0 ? Math.round(entity.baseMaxHp * 0.70) : entity.baseMaxHp;
    if (entity.hp > entity.maxHp) entity.hp = entity.maxHp;
  }
}

__exports.createAffinityState = createAffinityState;
__exports.getEffectiveMaxAffinity = getEffectiveMaxAffinity;
__exports.applyElementalMastery = applyElementalMastery;
__exports.applyCagebirdsClippedWings = applyCagebirdsClippedWings;
__exports.tickEntityElementEffects = tickEntityElementEffects;
  };

  // ==================== MODULE: ./engine/statsEngine.js ====================
  __factories["./engine/statsEngine.js"] = function(__exports, __require) {
// Devas Fixed-Point Inspired Stat Aggregation, Hyperbolic Defense & Loadout Cost Engine
// Cross-checked against lore/en_us.json, lore/zh_tw.json & devas_complete_feature_guide.md
const { ELEMENT_KEYS, MAX_COST } = __require("./constants.js");
const { WEAPON_MAP, BLOCK } = __require("./data/weapons.js");
const { PERK_MAP, ABILITY_ITEM_MAP, SPELL_MAP } = __require("./data/items_perks.js");

function computeLoadoutCost(loadout) {
  let total = 0;
  for (const wId of (loadout.mainWeapons || [])) {
    if (WEAPON_MAP[wId]) total += WEAPON_MAP[wId].cost;
  }
  for (const oId of (loadout.offhands || [])) {
    if (WEAPON_MAP[oId]) total += WEAPON_MAP[oId].cost;
  }
  for (const sId of (loadout.spells || [])) {
    if (SPELL_MAP[sId]) total += SPELL_MAP[sId].cost;
  }
  for (const aId of (loadout.abilityItems || [])) {
    if (ABILITY_ITEM_MAP[aId]) total += ABILITY_ITEM_MAP[aId].cost;
  }
  for (const pId of (loadout.perks || [])) {
    if (PERK_MAP[pId]) total += PERK_MAP[pId].cost;
  }
  return total;
}

function canFitInCost(loadout, extraCost = 0) {
  return computeLoadoutCost(loadout) + extraCost <= MAX_COST;
}

// Exact Devas Hyperbolic Defense Formula: D(x) = 60*x / (|x| + 40) %
function computeDefenseReductionPct(def) {
  return (60 * def) / (Math.abs(def) + 40);
}

function applyHyperbolicDefense(rawDmg, def) {
  const pct = computeDefenseReductionPct(def);
  return Math.max(0.1, rawDmg * (1 - pct / 100));
}

function applyTrueDefense(trueDmg, trueDef = 0) {
  return trueDmg * (100 / (100 + Math.max(0, trueDef)));
}

// Meta Skill Point Budget: Initial Lv1 = 2 pts, +1 pt every 10 levels, Lv100 = 12 pts
function getMetaSkillPointBudget(metaLevel) {
  const lv = Math.max(1, Math.min(100, Math.floor(metaLevel || 1)));
  return 2 + Math.floor(lv / 10);
}

function computePlayerStats(player, allies = [], activeArrays = []) {
  const mainWeaponId = player.loadout.mainWeapons[player.activeMainIdx] || player.loadout.mainWeapons[0];
  const offhandId = player.loadout.offhands[player.activeOffhandIdx] || null;
  const mainWpn = WEAPON_MAP[mainWeaponId] || WEAPON_MAP.broken_odachi;
  const offWpn = offhandId ? WEAPON_MAP[offhandId] : null;
  const holdingShield = Boolean(
    (mainWpn && mainWpn.category === 'shield') ||
    (offWpn && offWpn.category === 'shield')
  );

  // Six-stat points = Meta allocation (0..6 each) + In-Run temporary stat cards
  const sp = {};
  for (const k of ['health', 'defense', 'strength', 'mana', 'stamina', 'speed']) {
    sp[k] = (player.metaStats?.[k] || 0) + (player.tempStats?.[k] || 0);
  }

  // In-run level-up base progression
  const runLv = Math.max(1, player.level || 1) - 1;

  let maxHp = 100 + sp.health * 3 + runLv * 2.5;
  let def = sp.defense * 3 + runLv * 0.6;
  let trueDef = 0;
  let meleeStr = sp.strength * 3 + runLv * 1.2;
  let bowStr = sp.strength * 3 + runLv * 1.2;
  let wandStr = sp.strength * 3 + runLv * 1.2;
  let maxMana = 10000 + sp.mana * 1000 + runLv * 150;
  let baseMana = 2500 + sp.mana * 750 + runLv * 100;
  let maxStamina = 10000 + sp.stamina * 500;
  let staminaRegenMult = 1.0 + sp.stamina * 0.01;
  let manaRegenMult = 1.0;
  let speedPct = 100 + sp.speed * 2.5;
  let recovery = 2500;
  let healRate = 1.0;
  let lifesteal = 0;
  let extraRange = 0;
  let extraMeleeRange = 0;
  let loadTimeMult = 1.0;
  let manaCostMult = 1.0;
  let staminaCostMult = 1.0;
  let dmgFinalMult = 1.0;
  let magicDmgMult = 1.0;
  let atkSpdMult = 1.0;
  let selfGlowing = false;
  let immuneBlind = false;
  let immuneDarkness = false;
  let immuneGlowing = false;
  let immuneAllDebuff = false;
  let antiKb = false;

  const em = { fire: 0, water: 0, wind: 0, earth: 0, light: 0, dark: 0 };
  const aff = { fire: 20, water: 20, wind: 20, earth: 20, light: 20, dark: 20 };

  // Mainhand stats
  const ms = mainWpn.stats || {};
  maxHp += ms.hp || 0;
  def += ms.def || 0;
  baseMana += ms.baseMana || 0;
  maxStamina += ms.stamina || 0;
  speedPct += ms.spd || 0;
  lifesteal += ms.lifesteal || 0;
  if (ms.selfGlowing) selfGlowing = true;
  if (ms.antiKb) antiKb = true;
  for (const ek of ELEMENT_KEYS) {
    em[ek] += ms[`em_${ek}`] || 0;
    aff[ek] += ms[`aff_${ek}`] || 0;
  }

  // Bladed shield dynamic element (MH: +5.0 Active EM, +15 Active AFF; OH: +5 Active AFF)
  const bsElem = player.bladedShieldElement || 'fire';
  if (mainWpn.id === 'bladed_shield') {
    em[bsElem] += 5.0;
    aff[bsElem] += 15;
  }

  // Offhand stats
  if (offWpn) {
    const os = offWpn.offhandStats || {};
    maxHp += os.hp || 0;
    def += os.def || 0;
    speedPct += os.spd || 0;
    lifesteal += os.lifesteal || 0;
    if (os.selfGlowing) selfGlowing = true;
    if (os.antiKb) antiKb = true;
    for (const ek of ELEMENT_KEYS) {
      em[ek] += os[`em_${ek}`] || 0;
      aff[ek] += os[`aff_${ek}`] || 0;
    }
    if (offWpn.id === 'bladed_shield') {
      aff[bsElem] += 5;
    }
  }

  const prevMax = player.maxHp || 100;
  const hpRatio = Math.max(0, Math.min(1, (player.hp ?? prevMax) / prevMax));

  // Lore-exact Weapon Passives
  if (mainWpn.id === 'soul_scythe') {
    const stars = Math.min(5, player.scytheStars || 0);
    if (stars >= 5) {
      maxHp -= 30;
      em.dark += 7.0;
    }
    if (hpRatio < 0.30) def += 15;
  }
  if ((mainWpn.id === 'jormungandr_scale' || offWpn?.id === 'jormungandr_scale') && !holdingShield) {
    def += 10;
    maxHp += 10;
    baseMana += 3000;
    maxStamina += 2000;
  }
  if (mainWpn.id === 'vampire_tooth') {
    immuneBlind = true;
  }
  if (mainWpn.id === 'dark_knife') {
    immuneGlowing = true;
  }
  if (mainWpn.id === 'jurisdiction_of_selene') {
    if (hpRatio > 0.33) {
      immuneBlind = true;
      immuneDarkness = true;
    } else {
      immuneGlowing = true;
    }
  }
  if (mainWpn.id === 'excalibur' && hpRatio < 0.51) {
    em.light += 20.0;
  }
  if (mainWpn.id === 'muramasa' && hpRatio < 0.50) {
    def += 20;
    aff.dark += 30;
    aff.fire += 10;
    aff.earth += 10;
  }
  if (mainWpn.id === 'an_utu') {
    // Price of meeting Shamash (>50% HP): -100% Recovery; Blessing of Utu (<50% HP): +20 DEF, +5 DMG, +20 All AFF
    if (hpRatio > 0.50) {
      recovery = 0;
    } else {
      def += 20;
      for (const ek of ELEMENT_KEYS) aff[ek] += 20;
    }
  }
  // Heavy Shield: Unbeatable Fortress (+20 DEF <40% HP, Does NOT stack!)
  if ((mainWpn.id === 'heavy_shield' || offWpn?.id === 'heavy_shield') && hpRatio < 0.40) {
    def += 20;
  }
  // Plasma Shield: Beacon of Hope (+15 All AFF <33% HP)
  if ((mainWpn.id === 'plasma_shield' || offWpn?.id === 'plasma_shield') && hpRatio < 0.33) {
    for (const ek of ELEMENT_KEYS) aff[ek] += 15;
  }
  // Staff of Inferno: Cinder Bastion (+20 DEF while fireballs homed/orbiting)
  if (mainWpn.id === 'staff_of_inferno' && (player.orbitFireballs || 0) > 0) {
    def += 20;
  }

  // Active Ability Slot Item ([V] cycles)
  const abItems = player.loadout.abilityItems || [];
  const activeAbId = abItems.length > 0 ? abItems[player.activeAbilityIdx % abItems.length] : null;
  if (activeAbId) {
    switch (activeAbId) {
      case 'powder_fire_1':  em.fire = em.fire * 1.25 + 2.0; break;
      case 'powder_water_1': em.water = em.water * 1.25 + 2.0; break;
      case 'powder_wind_1':  em.wind = em.wind * 1.25 + 2.0; break;
      case 'powder_earth_1': em.earth = em.earth * 1.25 + 2.0; break;
      case 'powder_fire_2':  em.fire = em.fire * 1.50 + 4.0; break;
      case 'powder_water_2': em.water = em.water * 1.50 + 4.0; break;
      case 'powder_wind_2':  em.wind = em.wind * 1.50 + 4.0; break;
      case 'powder_earth_2': em.earth = em.earth * 1.50 + 4.0; break;
      case 'powder_light_2': em.light = em.light * 1.50 + 4.0; break;
      case 'powder_dark_2':  em.dark = em.dark * 1.50 + 4.0; break;
      case 'super_powder':
        for (const ek of ELEMENT_KEYS) em[ek] *= 1.75;
        meleeStr -= 30;
        break;
      case 'iron_arrow': bowStr += 5; break;
      case 'steel_arrow': bowStr += 10; break;
      case 'gold_arrow': bowStr += 20; break;
      case 'lightweight_arrow': bowStr += 9; loadTimeMult *= 0.8; break;
      case 'heavy_arrow': bowStr += 50; break;
      case 'elem_arrow_fire':  bowStr += 12.5; em.fire += 7.0; break;
      case 'elem_arrow_water': bowStr += 12.5; em.water += 7.0; break;
      case 'elem_arrow_wind':  bowStr += 12.5; em.wind += 7.0; break;
      case 'elem_arrow_earth': bowStr += 12.5; em.earth += 7.0; break;
      case 'whetstone':
        meleeStr *= 0.25;
        if (mainWpn.category === 'melee') {
          for (const ek of ELEMENT_KEYS) em[ek] = 0;
        }
        break;
      case 'ruby': maxHp += 15; break;
      case 'sapphire': baseMana += 1500; break;
      case 'topaz': maxStamina += 2000; break;
      case 'aquamarine': baseMana += 4500; break;
      case 'mintalite_feather': speedPct += 25; break;
      case 'ferrosylph_amulet': wandStr += 20; break;
      case 'simple_prism':
        if (player.combatTimer > 0) {
          em.fire += 3.5; em.water += 3.5; em.wind += 3.5; em.earth += 3.5;
        }
        break;
      case 'elemental_prism':
        for (const ek of ELEMENT_KEYS) em[ek] += 5.0;
        break;
    }
  }

  const otherAllies = allies.filter(a => a.id !== player.id && !a.downed);
  const allies6m = otherAllies.filter(a => Math.hypot(a.x - player.x, a.y - player.y) <= 6 * BLOCK).length;
  const allies4m = otherAllies.filter(a => Math.hypot(a.x - player.x, a.y - player.y) <= 4 * BLOCK).length;
  const allies15m = otherAllies.filter(a => Math.hypot(a.x - player.x, a.y - player.y) <= 15 * BLOCK).length;

  const perks = new Set(player.loadout.perks || []);
  let capMeleeStr50 = false;
  let capDefZero = false;
  let arrayBonusSec = 0;

  if (perks.has('shield_1') && holdingShield) def += 10;
  if (perks.has('shield_2') && holdingShield) def += 20;
  if (perks.has('shield_3') && holdingShield) def += 40;
  if (perks.has('warrior_1') && !holdingShield) meleeStr += 5;
  if (perks.has('warrior_2') && !holdingShield) meleeStr += 15;
  if (perks.has('shooter_1') && !holdingShield) bowStr += 5;
  if (perks.has('shooter_2') && !holdingShield) bowStr += 15;
  if (perks.has('mage_1') && !holdingShield) wandStr += 5;
  if (perks.has('mage_2') && !holdingShield) wandStr += 15;
  if (perks.has('quick_aim_1')) loadTimeMult *= 0.9;
  if (perks.has('quick_aim_2')) loadTimeMult *= 0.8;
  if (perks.has('quick_aim_3')) loadTimeMult *= 0.7;
  if (perks.has('ranger_1')) extraRange += BLOCK;
  if (perks.has('ranger_2')) extraRange += 2 * BLOCK;
  if (perks.has('ranger_3')) extraRange += 3 * BLOCK;
  if (perks.has('magic_string_1')) { if (!holdingShield) baseMana += 1500; maxStamina += 500; }
  if (perks.has('magic_string_2')) { if (!holdingShield) baseMana += 2500; maxStamina += 1500; }
  if (perks.has('magic_string_3')) { if (!holdingShield) baseMana += 3500; maxStamina += 2500; }
  if (perks.has('totem_of_hope_1')) arrayBonusSec += 5;
  if (perks.has('totem_of_hope_2')) arrayBonusSec += 10;
  if (perks.has('vampire_1')) { meleeStr *= 0.8; bowStr *= 0.8; lifesteal += 5; }
  if (perks.has('vampire_2')) { meleeStr *= 0.8; bowStr *= 0.8; lifesteal += 10; }
  if (perks.has('vampire_3')) { meleeStr *= 0.8; bowStr *= 0.8; lifesteal += 15; }
  if (perks.has('berserker')) {
    if (hpRatio < 0.33) meleeStr += 30;
    else if (hpRatio < 0.50) meleeStr += 15;
  }
  if (perks.has('unyielding_heart')) {
    if (hpRatio < 0.33) def *= 1.30;
    else if (hpRatio < 0.50) def *= 1.15;
  }
  if (perks.has('coward')) {
    if (hpRatio < 0.33) speedPct += 30;
    else if (hpRatio < 0.50) speedPct += 15;
  }
  if (perks.has('defender')) {
    speedPct -= 15;
    dmgFinalMult *= 0.85;
    selfGlowing = true;
  }
  if (perks.has('vikings')) meleeStr += 5 + allies6m * 5;
  if (perks.has('tank')) { def += 20 + allies6m * 12; maxHp += 20; }
  if (perks.has('wanderer')) bowStr += Math.max(-10, 30 - allies4m * 10);
  if (perks.has('guardian')) maxHp += 30;
  if (perks.has('awakened')) { magicDmgMult *= 1.5; baseMana *= 1.5; }
  if (perks.has('book_of_wisdom')) {
    maxStamina *= 0.7;
    for (const ek of ELEMENT_KEYS) em[ek] *= 1.25;
  }
  if (perks.has('shelter')) { maxHp += 60; atkSpdMult *= 1.25; }
  if (perks.has('aether_substance')) capDefZero = true;
  if (perks.has('cast_off') && hpRatio < 0.50) {
    capDefZero = true;
    meleeStr += 50;
    speedPct += 20;
  }

  const flagMode = player.flagMode || 0;
  if (perks.has('battle_flag')) {
    selfGlowing = true;
    if (flagMode === 0) { def -= 20; if (allies15m === 0) meleeStr += 40; }
    else if (flagMode === 1) { speedPct -= 10; dmgFinalMult *= 0.9; def += 40; }
    else { def *= 0.85; speedPct += 10; baseMana *= 1.5; }
  }
  if (perks.has('command_flag')) {
    selfGlowing = true;
    if (flagMode === 0 || flagMode === 1) { def *= 0.85; dmgFinalMult *= 0.85; }
    else { def *= 0.9; speedPct += 10; }
  }

  // Team Aura Perks + Kazeyaiba Scorching Gales team buff!
  for (const ally of otherAllies) {
    const dist = Math.hypot(ally.x - player.x, ally.y - player.y);
    const ap = new Set(ally.loadout?.perks || []);
    const aRatio = (ally.hp || 100) / (ally.maxHp || 100);
    if (ap.has('guardian') && aRatio > 0.30 && dist <= 12 * BLOCK) def += 30;
    if (ap.has('book_of_wisdom') && dist <= 12 * BLOCK) {
      for (const ek of ELEMENT_KEYS) em[ek] *= 1.25;
    }
    if (ap.has('defender') && dist <= 7 * BLOCK) immuneGlowing = true;
    if (ap.has('command_flag') && dist <= 10 * BLOCK) {
      const afm = ally.flagMode || 0;
      if (afm === 0) { meleeStr += 30; bowStr += 30; }
      else if (afm === 1) { def *= 1.35; for (const ek of ELEMENT_KEYS) aff[ek] += 10; }
      else { speedPct += 10; }
    }
    if ((ally.effects?.kazeyaiba_buff || 0) > 0 && dist <= 8 * BLOCK) {
      em.fire += 4.0;
      em.wind += 4.0;
    }
  }

  const sig = player.loadout.signature;
  if (sig === 'sig_antibiotics') {
    def += 100;
    trueDef += 40;
    immuneAllDebuff = true;
  } else if (sig === 'sig_epiphyte') {
    recovery *= 2.0;
    lifesteal += 50;
  } else if (sig === 'sig_fiesta') {
    for (const ek of ELEMENT_KEYS) em[ek] *= 2.0;
  } else if (sig === 'sig_lone_wolf') {
    meleeStr += 50;
    bowStr += 50;
    speedPct += 20;
    lifesteal += 25;
    staminaCostMult *= 0.5;
  }

  for (const arr of activeArrays) {
    if (Math.hypot(arr.x - player.x, arr.y - player.y) <= arr.radius) {
      if (arr.type === 'spell_inferno') { em.fire += 2.0; meleeStr += 15; bowStr += 15; }
      if (arr.type === 'spell_aqua_ring') { em.water += 2.0; manaCostMult *= 0.75; }
      if (arr.type === 'spell_tornado') { em.wind += 2.0; staminaCostMult *= 0.75; }
      if (arr.type === 'spell_floral_aroma') { em.earth += 2.0; healRate *= 1.25; }
      if (arr.type === 'spell_mana_array') { baseMana += 3000; }
      if (arr.type === 'spell_def_array') { def += 50; }
      if (arr.type === 'totem_aura') { def += 35; }
      if (arr.type === 'ult_breeze') { speedPct += 60; }
    }
  }

  const effects = player.effects || {};
  const hasAnyDebuff = Boolean(
    effects.burn > 0 || effects.freeze > 0 || effects.paralysis > 0 ||
    effects.poison > 0 || effects.seal > 0 || effects.chaos > 0
  );
  if (perks.has('resistor') && hasAnyDebuff) meleeStr += 30;

  if (effects.ult_rampage > 0) { speedPct += 15; meleeStr += 30; bowStr += 30; }
  if (effects.ult_protect > 0) { def += 40; }
  if (effects.ult_skybreaker > 0) { extraRange += 10 * BLOCK; }
  if (effects.ult_ethereal > 0) { wandStr += 30; manaRegenMult *= 1.5; }
  if (effects.meat_shield > 0) { def += 70; }
  if (effects.spell_escape > 0) { speedPct += 100; }
  if (effects.battle_horn > 0) { meleeStr += 15; bowStr += 15; staminaCostMult *= 0.7; }
  if (effects.prelude > 0 && mainWpn.category === 'wand') {
    for (const ek of ELEMENT_KEYS) em[ek] *= 2.0;
  }
  if (effects.reborn_heart > 0) { em.fire += 5.0; atkSpdMult *= 0.75; }
  if (effects.overload > 0) { manaCostMult = 0; }
  if (effects.mana_regen_pot > 0) { manaRegenMult *= 2.0; }
  if (effects.lucky_heads > 0) { speedPct += 50; }
  if (effects.greatsword_slow > 0) { speedPct -= 35; }
  if (effects.hurricane_gust > 0) { speedPct += 30; antiKb = true; }

  // Waltz Frenzied Steps: User's ALL DMG reduced by 50%!
  if (effects.waltz_self_nerf > 0) {
    dmgFinalMult *= 0.50;
  }

  // Kazeyaiba Scorching Gales (Lore exact: quartered attack speed, quartered damage, +4 Fire EM, +4 Wind EM, +1 block range!)
  if (effects.kazeyaiba_buff > 0) {
    atkSpdMult *= 4.0;   // 1/4 attack frequency (4x delay)
    dmgFinalMult *= 0.25; // quartered damage (-75% DMG)
    em.fire += 4.0;
    em.wind += 4.0;
    extraMeleeRange += BLOCK;
    extraRange += BLOCK;
  }

  // Pegasus Knight Horse mount (Source exact: +speed, up to +200% Weapon DMG based on speed, +2.0 range, +10.0 Light EM)
  if (effects.pegasus_mount > 0) {
    speedPct += 65;
    extraMeleeRange += 2 * BLOCK;
    em.light += 10.0;
    antiKb = true;
  }

  // Cagebirds "If I Had Never Soared": Mana regeneration is suspended during Cage expansion!
  if (player.cageExpanding) {
    manaRegenMult = 0;
  }

  // Real Mythic Destroyer: Sealed Out-of-Combat vs Seal Devour & Seal Inheritance In-Combat!
  let destroyerSealed = false;
  if (mainWpn.id === 'destroyer') {
    if (player.combatTimer <= 0) {
      destroyerSealed = true;
      for (const ek of ELEMENT_KEYS) em[ek] = 0;
    } else {
      maxHp *= 0.60; // Seal Inheritance (-40% Max HP while in combat)
      selfGlowing = true;
    }
  }

  if (!immuneAllDebuff) {
    if (effects.freeze > 0) { speedPct -= 20; healRate *= 0.5; recovery = 0; }
    if (effects.seal > 0) { maxHp *= 0.70; selfGlowing = true; }
    if (effects.chaos > 0) { def *= 0.75; for (const ek of ELEMENT_KEYS) em[ek] *= 0.5; }
    if (effects.decay > 0) { healRate = 0; }
  }

  if (player.stamina <= 500) { speedPct -= 55; dmgFinalMult *= 0.35; }
  else if (player.stamina <= 1000) { speedPct -= 40; }
  else if (player.stamina <= 2000) { speedPct -= 15; }

  if (perks.has('soldier')) {
    if (maxHp < 115) meleeStr += 20;
    capMeleeStr50 = true;
  }
  if (perks.has('fighter')) {
    if (def < 20) meleeStr += 20;
    capMeleeStr50 = true;
  }
  if (capMeleeStr50) meleeStr = Math.min(50, meleeStr);
  if (capDefZero) def = Math.min(0, def);

  if (mainWpn.id === 'leaf_steel_sword' && maxHp < 110) healRate *= 1.30;

  let invisible = Boolean(effects.invis > 0);
  if (perks.has('aether_substance') && hpRatio > 0.99) invisible = true;
  if (sig === 'sig_nihility' && hpRatio > 0.70) invisible = true;
  for (const ally of otherAllies) {
    const ap = new Set(ally.loadout?.perks || []);
    if (ap.has('shelter') && (ally.hp / ally.maxHp) > 0.40 && Math.hypot(ally.x - player.x, ally.y - player.y) <= 7 * BLOCK) {
      invisible = true;
    }
  }

  // Dark Knife / Selene Waning Moon / Defender ally immunity to Glowing
  if (immuneGlowing) selfGlowing = false;

  // Vampire Tooth Photophobia: +20% SPD, -10% DMG while Glowing
  if (mainWpn.id === 'vampire_tooth' && selfGlowing) {
    speedPct += 20;
    dmgFinalMult *= 0.90;
  }
  // Dark Knife Stealthiness: +2 Dark DMG & +20% SPD while Invisible
  const darkKnifeStealthBonus = mainWpn.id === 'dark_knife' && invisible;
  if (darkKnifeStealthBonus) {
    speedPct += 20;
  }

  maxHp = Math.max(20, Math.round(maxHp));
  maxMana = Math.max(baseMana, Math.round(maxMana));
  speedPct = Math.max(25, speedPct);

  // Base Melee Damage with Lore-Exact Weapon Passives
  let baseMeleeDmg = ms.dmg ?? 1.5;
  if (mainWpn.id === 'soul_scythe') {
    // Divine Soul: +1.5 DMG per star in code (lore text says +1 DMG, code 5 -> 6.5 -> 8 -> 9.5 -> 11 -> 12.5); Soul Seeker <30% HP: +1.5 DMG
    const stars = Math.min(5, player.scytheStars || 0);
    baseMeleeDmg += stars * 1.5 + (hpRatio < 0.30 ? 1.5 : 0);
  }
  if (mainWpn.id === 'excalibur' && hpRatio < 0.51) baseMeleeDmg += 3.0;
  if (mainWpn.id === 'muramasa') {
    baseMeleeDmg += Math.floor(em.dark / 2) * 1.0 + (hpRatio < 0.50 ? 1.5 : 0);
  }
  if (mainWpn.id === 'giant_sword') {
    baseMeleeDmg += Math.max(0, Math.floor(def / 40)) * 1.0;
  }
  if (mainWpn.id === 'an_utu') {
    if (hpRatio < 0.50) baseMeleeDmg += 5.0;
    if (effects.utu_sacrifice > 0) baseMeleeDmg += Math.floor(maxHp / 30) * 1.0;
  }
  if (activeAbId === 'flint') baseMeleeDmg += 1.0;
  if (activeAbId === 'whetstone') baseMeleeDmg += (ms.atkSpd || 0.75) < 0.6 ? 2.0 : 4.0;
  if (effects.pegasus_mount > 0) {
    // Up to +200% Weapon DMG (3.0x total) based on speed!
    const speedBonusRatio = Math.min(2.0, Math.max(0, (speedPct - 100) / 50));
    baseMeleeDmg *= (1 + speedBonusRatio);
  }

  return {
    mainWpn, offWpn, holdingShield, activeAbId,
    maxHp, def, trueDef, meleeStr, bowStr, wandStr,
    maxMana, baseMana, maxStamina, staminaRegenMult, manaRegenMult,
    speedPct, speedPx: 225 * (speedPct / 100),
    recovery, healRate, lifesteal, extraRange, extraMeleeRange,
    loadTimeMult, manaCostMult, staminaCostMult,
    dmgFinalMult, magicDmgMult, atkSpdMult,
    baseMeleeDmg, darkKnifeStealthBonus, destroyerSealed,
    selfGlowing, invisible, immuneBlind, immuneDarkness, immuneAllDebuff, antiKb,
    arrayBonusSec, em, aff
  };
}

__exports.computeLoadoutCost = computeLoadoutCost;
__exports.canFitInCost = canFitInCost;
__exports.computeDefenseReductionPct = computeDefenseReductionPct;
__exports.applyHyperbolicDefense = applyHyperbolicDefense;
__exports.applyTrueDefense = applyTrueDefense;
__exports.getMetaSkillPointBudget = getMetaSkillPointBudget;
__exports.computePlayerStats = computePlayerStats;
  };

  // ==================== MODULE: ./entities/monster.js ====================
  __factories["./entities/monster.js"] = function(__exports, __require) {
// Monster & Boss Definitions, PvE Vision Aggro AI, Building Collision & Special Attack Flash (for F-key Perfect Parry)
const { createAffinityState, tickEntityElementEffects } = __require("./engine/elementSystem.js");
const { WORLD_PX } = __require("./constants.js");

const MONSTER_DEFS = {
  slime_water: {
    id: 'slime_water', name: '蒼藍史萊姆', sprite: 'slime_water',
    hp: 20, def: 4, dmg: 6, speed: 92, affinityBase: 14, xp: 6, gold: 3,
    ranged: false, specialCd: 7.5
  },
  slime_earth: {
    id: 'slime_earth', name: '翠森史萊姆', sprite: 'slime_earth',
    hp: 24, def: 8, dmg: 7, speed: 88, affinityBase: 16, xp: 7, gold: 3,
    ranged: false, specialCd: 8.0
  },
  slime_fire: {
    id: 'slime_fire', name: '熔岩史萊姆', sprite: 'slime_fire',
    hp: 28, def: 8, dmg: 9, speed: 98, affinityBase: 18, xp: 8, gold: 4,
    ranged: false, specialCd: 6.5
  },
  mob_goblin: {
    id: 'mob_goblin', name: '狂暴哥布林', sprite: 'mob_goblin',
    hp: 34, def: 12, dmg: 10, speed: 128, affinityBase: 18, xp: 10, gold: 5,
    ranged: false, specialCd: 5.5
  },
  mob_wind_sprite: {
    id: 'mob_wind_sprite', name: '疾風妖精', sprite: 'mob_wind_sprite',
    hp: 30, def: 10, dmg: 9, speed: 145, affinityBase: 18, xp: 11, gold: 5,
    ranged: true, projElement: 'wind', projColor: '#55FF66', specialCd: 6.0
  },
  mob_skeleton_mage: {
    id: 'mob_skeleton_mage', name: '骸骨奧術師', sprite: 'mob_skeleton_mage',
    hp: 44, def: 14, dmg: 12, speed: 96, affinityBase: 22, xp: 15, gold: 8,
    ranged: true, projElement: 'fire', projColor: '#FF4D36', specialCd: 5.5
  },
  mob_golem: {
    id: 'mob_golem', name: '晶脈重岩魔像', sprite: 'mob_golem',
    hp: 90, def: 45, dmg: 16, speed: 74, affinityBase: 26, xp: 24, gold: 12,
    ranged: false, specialCd: 5.0
  },
  mob_lux_sentinel: {
    id: 'mob_lux_sentinel', name: '聖輝守衛機關', sprite: 'mob_lux_sentinel',
    hp: 76, def: 32, dmg: 15, speed: 105, affinityBase: 26, xp: 24, gold: 14,
    ranged: true, projElement: 'light', projColor: '#FFF570', specialCd: 5.2
  },
  mob_void_wraith: {
    id: 'mob_void_wraith', name: '深淵虛無怨靈', sprite: 'mob_void_wraith',
    hp: 82, def: 28, dmg: 17, speed: 132, affinityBase: 26, xp: 26, gold: 15,
    ranged: false, specialCd: 4.8
  },

  // ===================== STAGE & MYTHIC BOSSES =====================
  boss_colossus: {
    id: 'boss_colossus', name: '【區域首領】晶脈巨像・伊格尼斯', sprite: 'boss_colossus',
    isBoss: true, radius: 38,
    hp: 680, def: 45, dmg: 24, speed: 92, affinityBase: 50, xp: 140, gold: 120,
    ranged: true, projElement: 'fire', projColor: '#FF4D36', specialCd: 4.5,
    dropRarity: 'legendary'
  },
  boss_selene: {
    id: 'boss_selene', name: '【遺跡首領】滿月祭司・塞勒涅之影', sprite: 'boss_selene',
    isBoss: true, radius: 38,
    hp: 1150, def: 55, dmg: 28, speed: 112, affinityBase: 60, xp: 240, gold: 200,
    ranged: true, projElement: 'water', projColor: '#36D6FF', specialCd: 4.0,
    dropRarity: 'legendary'
  },
  boss_destroyer_dragon: {
    id: 'boss_destroyer_dragon', name: '【終局神話首領】災厄魔龍・毀滅者之主', sprite: 'boss_destroyer_dragon',
    isBoss: true, isFinalBoss: true, radius: 44,
    hp: 1950, def: 65, dmg: 34, speed: 120, affinityBase: 72, xp: 500, gold: 450,
    ranged: true, projElement: 'dark', projColor: '#CC1111', specialCd: 3.6,
    dropRarity: 'mythic'
  }
};

function createMonsterEntity(idNum, defId, x, y, timeSec = 0, playerCount = 1) {
  const def = MONSTER_DEFS[defId] || MONSTER_DEFS.slime_water;
  const timeMult = 1 + (timeSec / 600) * 0.45;
  const coopMult = 1 + (Math.max(1, playerCount) - 1) * 0.32;
  const hpScaled = Math.round(def.hp * timeMult * coopMult);
  const affState = createAffinityState(def.affinityBase);

  return {
    id: idNum,
    defId: def.id,
    name: def.name,
    sprite: def.sprite,
    isMonster: true,
    isBoss: Boolean(def.isBoss),
    isFinalBoss: Boolean(def.isFinalBoss),
    dropRarity: def.dropRarity || null,
    x, y,
    vx: 0, vy: 0,
    radius: def.radius || 22,
    baseMaxHp: hpScaled,
    maxHp: hpScaled,
    hp: hpScaled,
    def: def.def + Math.floor(timeSec / 180) * 3,
    dmg: def.dmg * (1 + (timeSec / 900) * 0.35),
    speed: def.speed,
    ranged: def.ranged,
    projElement: def.projElement || null,
    projColor: def.projColor || '#FC8181',
    xp: def.xp,
    gold: def.gold,
    ...affState,
    effects: {},
    atkCd: 0.8 + Math.random() * 0.6,
    specialTimer: def.specialCd * (0.6 + Math.random() * 0.4),
    specialCdBase: def.specialCd,
    specialWindup: 0, // > 0 means Special Attack Flash is active! (0.55s window for F-key Perfect Parry!)
    specialTargetAngle: 0,
    flashTimer: 0,
    dead: false
  };
}

function updateMonsters(dt, game) {
  for (const m of game.monsters) {
    if (m.dead) continue;
    if (m.flashTimer > 0) m.flashTimer = Math.max(0, m.flashTimer - dt);

    tickEntityElementEffects(m, dt, game);
    if (m.hp <= 0) {
      game.killMonster(m, game.localPlayer);
      continue;
    }

    // Apply knockback velocity decay
    if (Math.abs(m.vx) > 1 || Math.abs(m.vy) > 1) {
      m.x += m.vx * dt;
      m.y += m.vy * dt;
      m.vx *= Math.pow(0.05, dt);
      m.vy *= Math.pow(0.05, dt);
    }

    // Death Mark countdown execution (No friendly fire; executes mobs, heavy True DMG to Boss!)
    if (m.effects.death_mark_pending > 0) {
      // ticking down in effects; check right before expiry
      if (m.effects.death_mark_pending <= dt * 1.5) {
        m.effects.death_mark_pending = 0;
        if (m.isBoss) {
          const bossTrue = 180 + m.maxHp * 0.18;
          game.dealTrueDamage(m, bossTrue, game.localPlayer, '#CC1111');
          game.spawnFloatingText(m.x, m.y - 46, '☠ 死亡印記引爆!', '#CC1111', true);
        } else {
          game.dealTrueDamage(m, m.hp + 999, null, '#CC1111'); // 0 Ult energy per Devas Death Mark rule
        }
        continue;
      }
    }

    // Stunned or Paralyzed -> freeze AI & cancel windup
    if (m.effects.stun > 0 || m.effects.paralysis > 0 || m.effects.requiem_root > 0) {
      if (m.effects.stun > 0 || m.effects.paralysis > 0) {
        m.specialWindup = 0;
        continue;
      }
    }

    // Find best target player respecting PvE Vision Rules:
    // - Invisible players are UNTARGETABLE (drops aggro!)
    // - Glowing players attract 2.2x aggro priority (Tank Taunt!)
    // - Monster Darkness/Blindness cuts aggro radius by -55%!
    const blinded = Boolean(m.effects.darkness > 0 || m.effects.blindness > 0);
    const maxDetectRange = m.isBoss ? 2200 : (blinded ? 340 : 820);

    // Check decoy (Astral Projection) first
    let target = null;
    let bestScore = Infinity;

    for (const dec of game.decoys) {
      const d = Math.hypot(dec.x - m.x, dec.y - m.y);
      if (d < 420 && d * 0.4 < bestScore) {
        bestScore = d * 0.4;
        target = dec;
      }
    }

    for (const p of game.players) {
      if (p.downed) continue;
      if (p.computed?.invisible) continue; // Invisible drops monster lock!

      // Check Defender / Nihility aura applying Darkness to monster
      const pPerks = new Set(p.loadout?.perks || []);
      const dist = Math.hypot(p.x - m.x, p.y - m.y);
      if (pPerks.has('defender') && dist <= 960) m.effects.darkness = Math.max(m.effects.darkness || 0, 1.0);
      if (p.loadout?.signature === 'sig_nihility') m.effects.darkness = Math.max(m.effects.darkness || 0, 1.0);
      if (pPerks.has('wave_sense_1') && dist <= 448) m.effects.glowing = Math.max(m.effects.glowing || 0, 1.0);
      if (pPerks.has('wave_sense_2') && dist <= 640) m.effects.glowing = Math.max(m.effects.glowing || 0, 1.0);
      if (pPerks.has('wave_sense_3') && dist <= 960) m.effects.glowing = Math.max(m.effects.glowing || 0, 1.0);

      if (dist > maxDetectRange) continue;
      const tauntFactor = p.computed?.selfGlowing ? 0.42 : 1.0; // Glowing pulls aggro!
      const score = dist * tauntFactor;
      if (score < bestScore) {
        bestScore = score;
        target = p;
      }
    }

    if (!target) {
      // Idle wander
      m._wanderAng = (m._wanderAng ?? Math.random() * Math.PI * 2) + (Math.random() - 0.5) * dt * 2;
      m.x += Math.cos(m._wanderAng) * m.speed * 0.25 * dt;
      m.y += Math.sin(m._wanderAng) * m.speed * 0.25 * dt;
      continue;
    }

    const dx = target.x - m.x;
    const dy = target.y - m.y;
    const dist = Math.hypot(dx, dy) || 1;
    const ang = Math.atan2(dy, dx);

    const slowFactor =
      (m.effects.freeze > 0 ? 0.80 : 1.0) *
      (m.effects.vaporize_slow > 0 ? 0.90 : 1.0) *
      (m.effects.nocturne_slow > 0 ? 0.95 : 1.0) *
      (m.effects.gravity_slow > 0 ? 0.60 : 1.0) *
      (m.effects.defender_slow > 0 ? 0.90 : 1.0) *
      (m.effects.requiem_root > 0 ? 0.0 : 1.0);

    const atkSlowMult = (m.effects.acedia > 0 ? 0.5 : 1.0);
    const specialRegenMult = atkSlowMult * (m.effects.clipped_mana_slow > 0 ? 0.5 : 1.0);

    // Special Attack Flash State Machine (0.58s crimson/gold flash -> heavy strike that F-key Perfect Parry counters!)
    if (m.specialWindup > 0) {
      m.specialWindup -= dt * atkSlowMult;
      if (m.specialWindup <= 0) {
        executeMonsterSpecialAttack(m, target, game, blinded);
      }
      continue;
    }

    m.specialTimer -= dt * specialRegenMult;
    if (m.specialTimer <= 0 && dist <= (m.isBoss ? 360 : 210)) {
      m.specialTimer = m.specialCdBase;
      m.specialWindup = 0.58; // 0.58s Flash Window for Player Perfect Parry [F]!
      m.specialTargetAngle = ang;
      game.spawnFloatingText(m.x, m.y - m.radius - 18, '⚡ 閃光強擊!', '#FFD700', true);
      continue;
    }

    // Movement & Building Obstacle Check
    const desiredDist = m.ranged ? 240 : (m.radius + 22);
    if (dist > desiredDist) {
      const stepX = Math.cos(ang) * m.speed * slowFactor * dt;
      const stepY = Math.sin(ang) * m.speed * slowFactor * dt;
      const nx = m.x + stepX;
      const ny = m.y + stepY;

      // Check solid buildings (Fences, Walls, Turrets)
      let blockedBuilding = null;
      for (const b of game.buildings) {
        if (b.hp > 0 && b.solid && Math.hypot(b.x - nx, b.y - ny) < m.radius + 26) {
          blockedBuilding = b;
          break;
        }
      }

      if (blockedBuilding) {
        m.atkCd -= dt * atkSlowMult;
        if (m.atkCd <= 0) {
          m.atkCd = 1.1;
          blockedBuilding.hp -= m.dmg * 0.8;
          blockedBuilding.flashTimer = 0.12;
          game.spawnFloatingText(blockedBuilding.x, blockedBuilding.y - 16, `-${Math.round(m.dmg * 0.8)}`, '#FC8181');
        }
      } else {
        m.x = Math.max(48, Math.min(WORLD_PX - 48, nx));
        m.y = Math.max(48, Math.min(WORLD_PX - 48, ny));
      }
    }

    // Regular Melee or Ranged Attack
    m.atkCd -= dt * atkSlowMult;
    if (m.atkCd <= 0) {
      if (!m.ranged && dist <= m.radius + 34) {
        m.atkCd = 1.15;
        if (!target.isDecoy) {
          game.damagePlayerFromMonster(target, m, m.dmg, false);
        }
      } else if (m.ranged && dist <= 420) {
        m.atkCd = m.isBoss ? 1.35 : 1.9;
        // Blindness / Darkness scatters ranged monster aim heavily!
        const scatter = blinded ? (Math.random() - 0.5) * 0.85 : (Math.random() - 0.5) * 0.08;
        const shotAng = ang + scatter;
        const shots = m.isBoss ? 3 : 1;
        for (let i = 0; i < shots; i++) {
          const spread = shots === 1 ? 0 : (i - 1) * 0.22;
          game.spawnProjectile({
            x: m.x, y: m.y,
            vx: Math.cos(shotAng + spread) * (m.isBoss ? 380 : 300),
            vy: Math.sin(shotAng + spread) * (m.isBoss ? 380 : 300),
            dmg: m.dmg * 0.85,
            em: m.projElement ? { [m.projElement]: 4.0 } : null,
            color: m.projColor,
            radius: m.isBoss ? 9 : 6,
            maxDist: 480,
            fromTeam: false,
            sourceMonster: m,
            isSpecialFlash: false
          });
        }
      }
    }
  }
}

function executeMonsterSpecialAttack(m, target, game, blinded) {
  const ang = m.specialTargetAngle + (blinded ? (Math.random() - 0.5) * 0.6 : 0);
  // Lunge dash forward + Special Flash Strike (Parryable with F for 100% block & 0s CD!)
  m.vx += Math.cos(ang) * (m.isBoss ? 520 : 420);
  m.vy += Math.sin(ang) * (m.isBoss ? 520 : 420);
  game.createExplosionRing(m.x, m.y, m.isBoss ? 150 : 95, '#FFD700');

  for (const p of game.players) {
    if (p.downed) continue;
    const d = Math.hypot(p.x - (m.x + Math.cos(ang) * 48), p.y - (m.y + Math.sin(ang) * 48));
    if (d <= (m.isBoss ? 155 : 96)) {
      game.damagePlayerFromMonster(p, m, m.dmg * 1.75, true); // isSpecialAttack = true!
    }
  }

  if (m.isBoss) {
    // Boss radial special projectiles (also marked isSpecialFlash: true so F-Parry works on them!)
    const count = m.isFinalBoss ? 8 : 5;
    for (let i = 0; i < count; i++) {
      const a = ang + (i - Math.floor(count / 2)) * 0.28;
      game.spawnProjectile({
        x: m.x, y: m.y,
        vx: Math.cos(a) * 420,
        vy: Math.sin(a) * 420,
        dmg: m.dmg * 1.35,
        em: m.projElement ? { [m.projElement]: 6.0 } : null,
        color: '#FFD700',
        radius: 10,
        maxDist: 560,
        fromTeam: false,
        sourceMonster: m,
        isSpecialFlash: true
      });
    }
  }
}

__exports.MONSTER_DEFS = MONSTER_DEFS;
__exports.createMonsterEntity = createMonsterEntity;
__exports.updateMonsters = updateMonsters;
  };

  // ==================== MODULE: ./game.js ====================
  __factories["./game.js"] = function(__exports, __require) {
// Core Real-Time Game Loop, Canvas 2D Pixel Renderer, Wave/Boss Director, Magnet XP & 5P Shared Rewards
const { TILE_SIZE, WORLD_TILES, WORLD_PX, RUN_DURATION_SEC, BOSS_TIMESTAMPS, ELEMENTS, ELEMENT_KEYS, RARITY, MAX_MAIN_WEAPONS, MAX_OFFHANDS } = __require("./constants.js");
const { getSprite, getFlashSprite } = __require("./graphics/pixelArt.js");
const { WEAPON_MAP, LEGENDARY_WEAPONS, MYTHIC_WEAPONS, BLOCK } = __require("./data/weapons.js");
const { PERKS, PERK_MAP, SIGNATURES, SIGNATURE_MAP, GADGETS, GADGET_MAP, SPELL_MAP, ABILITY_ITEM_MAP, ULTIMATE_MAP } = __require("./data/items_perks.js");
const { BUILDING_MAP } = __require("./data/recipes_buildings.js");
const { computePlayerStats, applyHyperbolicDefense, applyTrueDefense, canFitInCost } = __require("./engine/statsEngine.js");
const { createAffinityState, applyElementalMastery, tickEntityElementEffects, getEffectiveMaxAffinity } = __require("./engine/elementSystem.js");
const { WorldMap } = __require("./world/worldMap.js");
const { createMonsterEntity, updateMonsters } = __require("./entities/monster.js");
const { canPlaceBuildingAtTile, placeBuilding, updateBuildings } = __require("./systems/buildCraftSystem.js");
const { performPrimaryAttack, performRightClickSkill, fireBowShot, triggerShieldBlockKey, triggerWeaponSkillE, triggerWeaponDoubleE, triggerUltimate, castEquippedSpell, useEquippedGadget } = __require("./systems/combatSystem.js");
const { addMetaXpAndGold, grantBossWeaponResonance, extractCraftedWeaponsToMeta } = __require("./systems/metaSaveSystem.js");

const EFFECT_LABELS = {
  burn: { icon: '🔥燃燒', col: '#FF4D36' },
  freeze: { icon: '❄️冰凍', col: '#36D6FF' },
  paralysis: { icon: '⚡麻痹', col: '#55FF66' },
  poison: { icon: '☠️劇毒', col: '#BA6630' },
  seal: { icon: '✨封印', col: '#FFF570' },
  chaos: { icon: '🌑混沌', col: '#9B4DFF' },
  erosion: { icon: '🧪侵蝕', col: '#A8E05F' },
  decay: { icon: '🥀衰敗', col: '#995533' },
  sprout_lifesteal: { icon: '🌱萌發吸血', col: '#44EE88' },
  stun: { icon: '💫暈眩', col: '#F6E05E' },
  glowing: { icon: '👁️發光', col: '#FFF570' },
  darkness: { icon: '🕶️黑暗', col: '#805AD5' },
  clipped_wings: { icon: '🕊️折翼', col: '#36D6FF' },
  waltz_curse: { icon: '🎵舞疫', col: '#9B4DFF' },
  death_mark_pending: { icon: '💀死印', col: '#CC1111' },
  ult_rampage: { icon: '💢狂暴', col: '#FF4D36' },
  ult_starfall: { icon: '⭐星塵復活', col: '#FFF570' },
  ult_protect: { icon: '🛡️瞬移堡壘', col: '#4FD1C5' },
  ult_destroyer: { icon: '🏹毀滅者再臨', col: '#CC1111' },
  ult_skybreaker: { icon: '🏹破霄', col: '#68D391' },
  ult_ethereal: { icon: '🔮瞬華', col: '#B794F4' },
  pegasus_mount: { icon: '🐎天馬聖騎', col: '#FFF570' },
  utu_sacrifice: { icon: '☀️安烏圖獻祭', col: '#FFAA00' },
  overload: { icon: '⚡超負荷0魔耗', col: '#36D6FF' },
  invis: { icon: '👻隱形', col: '#CBD5E0' },
  meat_shield: { icon: '🧱肉盾+70DEF', col: '#ED8936' },
  battle_horn: { icon: '📯戰吼', col: '#F6AD55' },
  reborn_heart: { icon: '❤️‍🔥重燃心火', col: '#FF4D36' }
};

class DevasGameEngine {
  constructor(canvas, minimapCanvas, meta, net, uiCallbacks) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.minimapCanvas = minimapCanvas;
    this.mctx = minimapCanvas.getContext('2d');
    this.meta = meta;
    this.net = net;
    this.ui = uiCallbacks;

    this.worldPx = WORLD_PX;
    this.running = false;
    this.pausedForModal = false;

    // Input state
    this.keys = new Set();
    this.mouseX = 0;
    this.mouseY = 0;
    this.mouseDownL = false;
    this.mouseDownR = false;
    this.autoAim = false;
    this.selectedBuildId = null; // non-null -> active grid placement preview!

    this._bindInputs();
  }

  _bindInputs() {
    window.addEventListener('keydown', (e) => {
      if (this.ui.isCapturingKeybind?.(e)) return;
      if (!this.running) return;

      const kb = this.meta.keybinds;
      if (e.code === kb.backpack) {
        e.preventDefault();
        this.ui.togglePanel('backpack');
        return;
      }
      if (e.code === kb.buildMenu) {
        e.preventDefault();
        this.ui.togglePanel('build');
        return;
      }
      if (e.code === kb.craftMenu) {
        e.preventDefault();
        this.ui.togglePanel('craft');
        return;
      }
      if (e.code === 'Escape') {
        this.selectedBuildId = null;
        this.ui.closeAllPanels();
        return;
      }

      if (this.pausedForModal) return;
      this.keys.add(e.code);

      const p = this.localPlayer;
      if (!p || p.downed) return;

      // Quick Main Weapon Swap 1 / 2 / 3
      if (e.code === 'Digit1' && p.loadout.mainWeapons[0]) { p.activeMainIdx = 0; this.recomputePlayer(p); }
      if (e.code === 'Digit2' && p.loadout.mainWeapons[1]) { p.activeMainIdx = 1; this.recomputePlayer(p); }
      if (e.code === 'Digit3' && p.loadout.mainWeapons[2]) { p.activeMainIdx = 2; this.recomputePlayer(p); }

      if (e.code === kb.offhandSwap && p.loadout.offhands.length > 1) {
        p.activeOffhandIdx = (p.activeOffhandIdx + 1) % p.loadout.offhands.length;
        this.recomputePlayer(p);
        const oWpn = WEAPON_MAP[p.loadout.offhands[p.activeOffhandIdx]];
        this.spawnFloatingText(p.x, p.y - 34, `切換副手：${oWpn?.name || ''}`, '#63B3ED');
      }
      if (e.code === kb.abilitySlot && p.loadout.abilityItems.length > 0) {
        p.activeAbilityIdx = (p.activeAbilityIdx + 1) % p.loadout.abilityItems.length;
        this.recomputePlayer(p);
        const ab = ABILITY_ITEM_MAP[p.loadout.abilityItems[p.activeAbilityIdx]];
        this.spawnFloatingText(p.x, p.y - 34, `激活能力槽：${ab?.name || ''}`, ab?.color || '#FFF');
      }
      if (e.code === kb.spellCycle && p.loadout.spells.length > 1) {
        p.activeSpellIdx = (p.activeSpellIdx + 1) % p.loadout.spells.length;
      }
      if (e.code === kb.autoAim) {
        this.autoAim = !this.autoAim;
        this.spawnFloatingText(p.x, p.y - 36, this.autoAim ? '🎯 自動瞄準：開啟' : '🖱️ 手動游標瞄準', '#F6E05E', true);
      }
      if (e.code === kb.dash) {
        e.preventDefault();
        this._performDash(p);
      }
      if (e.code === kb.shieldBlock) {
        triggerShieldBlockKey(p, this);
      }
      if (e.code === kb.skillE && !e.repeat) {
        const nowMs = performance.now();
        if (nowMs - (this._lastEPressMs || 0) <= 340 && p.computed?.mainWpn?.doubleE) {
          this._lastEPressMs = 0;
          triggerWeaponDoubleE(p, this);
        } else {
          this._lastEPressMs = nowMs;
          triggerWeaponSkillE(p, this.getAimAngle(p), this);
        }
      }
      if (e.code === kb.ultimate) {
        triggerUltimate(p, this);
      }
      if (e.code === kb.spell) {
        castEquippedSpell(p, this.getAimAngle(p), this);
      }
      if (e.code === kb.gadget) {
        useEquippedGadget(p, this.getAimAngle(p), this);
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
      if (e.code === this.meta.keybinds.skillE && this.localPlayer?.cageExpanding) {
        this.localPlayer.cageExpanding = false;
        this.localPlayer.doubleECd = 3.0;
        this.recomputePlayer(this.localPlayer);
      }
    });

    this.canvas.addEventListener('mousemove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      this.mouseX = (e.clientX - rect.left) * (this.canvas.width / rect.width);
      this.mouseY = (e.clientY - rect.top) * (this.canvas.height / rect.height);
    });

    this.canvas.addEventListener('mousedown', (e) => {
      if (!this.running || this.pausedForModal) return;
      if (e.button === 0) {
        if (this.selectedBuildId) {
          const { tx, ty } = this.screenToTile(this.mouseX, this.mouseY);
          placeBuilding(tx, ty, this.selectedBuildId, this.localPlayer, this);
          return;
        }
        this.mouseDownL = true;
      } else if (e.button === 2) {
        if (this.selectedBuildId) {
          this.selectedBuildId = null;
          return;
        }
        this.mouseDownR = true;
      }
    });

    window.addEventListener('mouseup', (e) => {
      const lp = this.localPlayer;
      const wpn = lp?.computed?.mainWpn;
      if (e.button === 0) {
        if (this.running && !this.pausedForModal && wpn?.category === 'bow' && lp.bowCharge > 0.05) {
          fireBowShot(lp, this.getAimAngle(lp), lp.bowCharge, this, false);
          lp.bowCharge = 0;
        }
        this.mouseDownL = false;
      }
      if (e.button === 2) {
        if (this.running && !this.pausedForModal && (wpn?.category === 'bow' || wpn?.id === 'kazeyaiba') && lp.bowCharge > 0.05) {
          fireBowShot(lp, this.getAimAngle(lp), lp.bowCharge, this, wpn.id === 'kazeyaiba');
          lp.bowCharge = 0;
        }
        this.mouseDownR = false;
      }
    });

    this.canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  }

  startNewRun(options = {}) {
    const seed = options.seed || 20261203;
    this.world = new WorldMap(seed);

    const spawnX = (WORLD_TILES / 2) * TILE_SIZE;
    const spawnY = (WORLD_TILES / 2) * TILE_SIZE;

    // Shared Team Inventory & Rewards (5-Player Shared Economy!)
    this.sharedResources = {
      wood: 18, stone: 12, iron: 4, bone: 2,
      crystal_fire: 0, crystal_water: 0, crystal_wind: 0,
      crystal_earth: 0, crystal_light: 0, crystal_dark: 0
    };
    this.runGoldEarned = 0;
    this.runKills = 0;
    this.runBossKills = 0;
    this.elapsedSec = 0;
    this.spawnedBossMilestones = new Set();
    this.extractedWeaponsSet = new Set();
    this.resonanceLog = []; // { weaponName, rarity, status, current, cap, goldBonus }

    // Create Local Player
    const startLo = JSON.parse(JSON.stringify(this.meta.startingLoadout));
    this.localPlayer = this._createPlayerObject(this.net.playerId, this.meta.playerName, 0, spawnX, spawnY, startLo);

    this.players = [this.localPlayer];

    // Add connected Co-op Network Peers (up to 5 players total)
    let colorCounter = 1;
    for (const peer of this.net.peers.values()) {
      if (this.players.length >= 5) break;
      const offsetAng = (colorCounter * Math.PI * 2) / 5;
      const rp = this._createPlayerObject(
        peer.playerId, peer.name || `隊友_${colorCounter}`, colorCounter % 5,
        spawnX + Math.cos(offsetAng) * 64, spawnY + Math.sin(offsetAng) * 64,
        { mainWeapons: ['broken_odachi'], offhands: ['wooden_shield'], spells: [], abilityItems: [], perks: [] }
      );
      rp.isRemote = true;
      this.players.push(rp);
      colorCounter++;
    }

    // Optional AI Co-op Companions if user toggled AI Squad in Lobby (great for solo testing 5-man Devas team auras!)
    const aiCount = Math.min(5 - this.players.length, options.aiCompanions || 0);
    const aiTemplates = [
      { name: '騎士・艾倫 (AI)', wpn: 'iron_sword', off: 'iron_shield', perks: ['tank', 'guardian'] },
      { name: '遊俠・凜 (AI)', wpn: 'great_bow', off: null, perks: ['shooter_2'] },
      { name: '導師・梅露 (AI)', wpn: 'healing_staff', off: null, perks: ['book_of_wisdom'] },
      { name: '刺客・夜影 (AI)', wpn: 'torrent_dagger', off: 'wooden_shield', perks: ['vikings'] }
    ];
    for (let i = 0; i < aiCount; i++) {
      const tpl = aiTemplates[i % aiTemplates.length];
      const a = ((i + 1) * Math.PI * 2) / (aiCount + 1);
      const bot = this._createPlayerObject(
        `ai_${i}`, tpl.name, (colorCounter++) % 5,
        spawnX + Math.cos(a) * 80, spawnY + Math.sin(a) * 80,
        { mainWeapons: [tpl.wpn], offhands: tpl.off ? [tpl.off] : [], spells: [], abilityItems: [], perks: tpl.perks }
      );
      bot.isAi = true;
      this.players.push(bot);
    }

    // Place a starter Campfire near spawn clearing
    this.buildings = [];
    this.nextBuildingId = 1;
    const cTx = Math.floor(WORLD_TILES / 2);
    const cTy = Math.floor(WORLD_TILES / 2) - 2;
    this.buildings.push({
      id: this.nextBuildingId++,
      type: 'campfire',
      name: BUILDING_MAP.campfire.name,
      sprite: 'bld_campfire',
      tx: cTx, ty: cTy,
      x: cTx * TILE_SIZE + 32,
      y: cTy * TILE_SIZE + 32,
      hp: 220, maxHp: 220,
      solid: false, radius: 190,
      flashTimer: 0
    });

    this.monsters = [];
    this.nextMonsterId = 1;
    this.projectiles = [];
    this.nextProjId = 1;
    this.xpGems = [];
    this.summons = [];
    this.infernoEmbers = [];
    this.tornadoes = [];
    this.traps = [];
    this.decoys = [];
    this.activeArrays = [];
    this.particles = [];
    this.floatingTexts = [];
    this.slashArcs = [];
    this.rings = [];
    this.lightningArcs = [];
    this.afterimages = [];

    this.waveTimer = 1.0;
    this.netSyncTimer = 0;
    this.pendingLevelUps = 0;
    this.currentCardChoices = null;

    // Network event listener
    this.net.onEvent = (msg) => this._handleNetworkEvent(msg);

    this.running = true;
    this.pausedForModal = false;
    this.selectedBuildId = null;
    this.lastFrameTime = performance.now();
    requestAnimationFrame((t) => this._loop(t));
  }

  _createPlayerObject(id, name, colorIdx, x, y, loadout) {
    // Also place any unlocked but unequipped Meta weapons/perks/spells/abilityItems into Unlimited Backpack so player can swap freely!
    const bpWeapons = (this.meta.unlockedWeapons || []).filter(
      w => !loadout.mainWeapons.includes(w) && !loadout.offhands.includes(w)
    );
    const bpPerks = (this.meta.unlockedPerks || []).filter(p => !loadout.perks.includes(p));
    const bpSpells = (this.meta.unlockedSpells || []).filter(s => !loadout.spells.includes(s));
    const bpAbility = (this.meta.unlockedAbilityItems || []).filter(a => !loadout.abilityItems.includes(a));

    const p = {
      id, name, colorIdx,
      x, y,
      level: 1,
      xp: 0,
      xpReq: 28,
      metaStats: { ...this.meta.metaStats },
      tempStats: { health: 0, defense: 0, strength: 0, mana: 0, stamina: 0, speed: 0 },
      ultimateId: this.meta.selectedUltimate || 'ult_rampage',
      ultEnergy: 0,
      loadout: {
        mainWeapons: loadout.mainWeapons || ['broken_odachi'],
        offhands: loadout.offhands || [],
        spells: loadout.spells || [],
        abilityItems: loadout.abilityItems || [],
        perks: loadout.perks || [],
        signature: null
      },
      // Unlimited In-Run Backpack!
      backpack: {
        weapons: bpWeapons,
        perks: bpPerks,
        spells: bpSpells,
        abilityItems: bpAbility,
        signatures: []
      },
      gadgets: [], // { id, charges, maxCharges, cdTimer }
      activeMainIdx: 0,
      activeOffhandIdx: 0,
      activeAbilityIdx: 0,
      activeSpellIdx: 0,
      activeGadgetIdx: 0,
      bladedShieldElement: 'fire',
      flagMode: 0,
      virtuosoMode: 0,
      scytheStars: 0,
      orbitFireballs: 0,
      hp: 100,
      maxHp: 100,
      extraHealth: 0,
      mana: 2500,
      maxMana: 10000,
      baseMana: 2500,
      stamina: 10000,
      maxStamina: 10000,
      combatTimer: 0,
      atkCd: 0,
      subSkillCd: 0,
      skillECd: 0,
      dashCd: 0,
      shieldBlockCd: 0,
      shieldGuardTimer: 0,
      parryWindowTimer: 0,
      bowCharge: 0,
      spellCds: {},
      effects: {},
      ...createAffinityState(20.0),
      walkAnim: 0,
      facing: 1,
      downed: false,
      reviveProgress: 0
    };
    this.recomputePlayer(p, true);
    return p;
  }

  recomputePlayer(player, initial = false) {
    const prevMax = player.maxHp || 100;
    const st = computePlayerStats(player, this.players || [player], this.activeArrays || []);
    player.computed = st;
    player.maxHp = st.maxHp;
    player.maxMana = st.maxMana;
    player.baseMana = st.baseMana;
    player.maxStamina = st.maxStamina;
    if (initial) {
      player.hp = st.maxHp;
      player.mana = st.baseMana;
      player.stamina = st.maxStamina;
    } else if (prevMax > 0 && prevMax !== st.maxHp) {
      // Proportional HP scaling per Devas §4.1!
      const ratio = Math.min(1, player.hp / prevMax);
      player.hp = Math.max(1, Math.round(st.maxHp * ratio));
    }
  }

  _loop(now) {
    if (!this.running) return;
    const rawDt = (now - this.lastFrameTime) / 1000;
    this.lastFrameTime = now;
    const dt = Math.min(0.05, Math.max(0.001, rawDt));

    if (!this.pausedForModal) {
      this.update(dt);
    }
    this.render();
    this.ui.updateHud?.(this);

    requestAnimationFrame((t) => this._loop(t));
  }

  update(dt) {
    this.elapsedSec += dt;
    this.world.update(dt);

    // Check Boss Timeline Milestones (10:00, 20:00, 25:00)
    for (const bm of BOSS_TIMESTAMPS) {
      if (this.elapsedSec >= bm.time && !this.spawnedBossMilestones.has(bm.bossId)) {
        this.spawnedBossMilestones.add(bm.bossId);
        this.spawnBossNearTeam(bm.bossId, bm.label);
      }
    }

    // Spawn regular & biome-scaled monster waves (HoloCure continuous pressure)
    this.waveTimer -= dt;
    const maxMobs = Math.min(85, 22 + Math.floor(this.elapsedSec / 35) + (this.players.length - 1) * 8);
    if (this.waveTimer <= 0 && this.monsters.length < maxMobs) {
      this.waveTimer = Math.max(0.65, 2.2 - this.elapsedSec / 900);
      this._spawnWavePack();
    }

    // Update Active Spell Arrays
    for (const arr of this.activeArrays) {
      arr.life -= dt;
      arr._tick = (arr._tick || 0) + dt;
      if (arr._tick >= 1.0) {
        arr._tick -= 1.0;
        for (const p of this.players) {
          if (p.downed) continue;
          if (Math.hypot(p.x - arr.x, p.y - arr.y) <= arr.radius) {
            if (arr.type === 'spell_hp_array') this.healPlayer(p, 1.4, true);
            if (arr.type === 'ult_breeze') this.healPlayer(p, 10.0, true);
            if (arr.type === 'spell_stamina_array') p.stamina = Math.min(p.maxStamina, p.stamina + 600);
            if (arr.type === 'spell_mana_array') p.mana = Math.min(p.maxMana, p.mana + 400);
          }
        }
        for (const m of this.monsters) {
          if (m.dead) continue;
          if (Math.hypot(m.x - arr.x, m.y - arr.y) <= arr.radius) {
            if (arr.type === 'spell_highlight_trap') m.effects.glowing = 15.0;
            if (arr.type === 'spell_shred_array') m.effects.totem_shred = 1.5;
            if (arr.type === 'spell_gravity_array') m.effects.gravity_slow = 1.5;
          }
        }
      }
    }
    this.activeArrays = this.activeArrays.filter(a => a.life > 0);

    // Update Players (Local, AI Companions & Remote)
    for (const p of this.players) {
      this._updateSinglePlayer(p, dt);
    }

    // Check Team Wipe -> Trigger Zero-Loss Settlement!
    if (this.players.every(p => p.downed)) {
      this.finishRun(false, '全隊力竭倒下 — 觸發保底撤離結算！');
      return;
    }

    updateBuildings(dt, this);
    updateMonsters(dt, this);
    this._updateProjectilesAndSummons(dt);
    this._updateXpGems(dt);
    this._updateVisualEffects(dt);

    // Broadcast local player state to 5P Co-op Room
    this.netSyncTimer += dt;
    if (this.netSyncTimer >= 0.08 && this.net.connected) {
      this.netSyncTimer = 0;
      const lp = this.localPlayer;
      this.net.send({
        type: 'player_state',
        x: Math.round(lp.x), y: Math.round(lp.y),
        hp: Math.round(lp.hp), maxHp: lp.maxHp,
        downed: lp.downed, facing: lp.facing,
        loadout: lp.loadout
      });
    }
  }

  _updateSinglePlayer(p, dt) {
    this.recomputePlayer(p);
    const st = p.computed;

    if (p.downed) {
      // Allies within 90px rescue downed teammate
      const rescuer = this.players.find(other => !other.downed && Math.hypot(other.x - p.x, other.y - p.y) <= 90);
      if (rescuer || this.players.length === 1) {
        if (this.players.length === 1) return; // solo death ends run above
        p.reviveProgress = (p.reviveProgress || 0) + dt * 2.5;
        if (p.reviveProgress >= 10) {
          p.downed = false;
          p.reviveProgress = 0;
          p.hp = Math.round(p.maxHp * 0.5);
          this.spawnFloatingText(p.x, p.y - 40, `${p.name} 已復甦!`, '#68D391', true);
        }
      }
      return;
    }

    // Cooldowns & CombatTimer
    if (p.combatTimer > 0) p.combatTimer = Math.max(0, p.combatTimer - dt);
    if (p.atkCd > 0) p.atkCd = Math.max(0, p.atkCd - dt);
    if (p.subSkillCd > 0) p.subSkillCd = Math.max(0, p.subSkillCd - dt);
    if (p.skillECd > 0) p.skillECd = Math.max(0, p.skillECd - dt);
    if (p.doubleECd > 0) p.doubleECd = Math.max(0, p.doubleECd - dt);
    if (p.dashCd > 0) p.dashCd = Math.max(0, p.dashCd - dt);

    // Cagebirds Double-E Hold ("If I Had Never Soared"): 1000 Mana/s, expands up to 30 blocks, 3.5x Wand DMG to Clipped Wings!
    if (p.cageExpanding) {
      if (st.mainWpn.id !== 'cagebirds' || !this.keys.has(this.meta.keybinds.skillE) || p.mana < 1000 * st.manaCostMult * dt) {
        p.cageExpanding = false;
        p.doubleECd = 3.0;
      } else {
        p.mana -= 1000 * st.manaCostMult * dt;
        p.cageRadius = Math.min(30 * BLOCK, (p.cageRadius || 64) + 10 * BLOCK * dt);
        const cageDmg = 5.0 * 3.5 * (1 + st.wandStr / 100) * st.magicDmgMult * st.dmgFinalMult;
        for (const m of this.getMonstersInRadius(p.x, p.y, p.cageRadius)) {
          if (!p.cageHitIds.has(m.id) && (m.effects.clipped_wings || 0) > 0) {
            p.cageHitIds.add(m.id);
            m.effects.clipped_wings = 0;
            m.effects.clipped_wings_stacks = 0;
            this.applyPlayerAttackToMonster(p, m, cageDmg, { water: 10.0 }, 0.4);
            this.spawnFloatingText(m.x, m.y - 36, '🕊️ 牢籠折翼引爆 (3.5x)!', '#36D6FF', true);
          }
        }
        if (p.cageRadius >= 30 * BLOCK) {
          p.cageExpanding = false;
          p.doubleECd = 3.0;
        }
      }
    }
    if (p.shieldBlockCd > 0) p.shieldBlockCd = Math.max(0, p.shieldBlockCd - dt);
    if (p.shieldGuardTimer > 0) p.shieldGuardTimer = Math.max(0, p.shieldGuardTimer - dt);
    if (p.parryWindowTimer > 0) p.parryWindowTimer = Math.max(0, p.parryWindowTimer - dt);

    for (const sk of Object.keys(p.spellCds)) {
      if (p.spellCds[sk] > 0) p.spellCds[sk] = Math.max(0, p.spellCds[sk] - dt);
    }
    for (const g of p.gadgets) {
      const gDef = GADGET_MAP[g.id];
      if (g.charges < g.maxCharges) {
        g.cdTimer -= dt;
        if (g.cdTimer <= 0) {
          g.charges += 1;
          g.cdTimer = g.charges < g.maxCharges ? gDef.cd : 0;
        }
      }
    }

    tickEntityElementEffects(p, dt, this);

    // Jurisdiction of Selene Passive: Crescent freezes monsters within 4-block diameter (130px)
    if (st.mainWpn.id === 'jurisdiction_of_selene') {
      p._seleneAcc = (p._seleneAcc || 0) + dt;
      if (p._seleneAcc >= 2.0) {
        p._seleneAcc = 0;
        for (const m of this.getMonstersInRadius(p.x, p.y, 130)) {
          m.effects.freeze = Math.max(m.effects.freeze || 0, 2.5);
        }
      }
    }

    // Staff of Inferno Orbiting Fireballs contact damage
    if ((p.orbitFireballs || 0) > 0) {
      p._orbitAng = (p._orbitAng || 0) + dt * 4.2;
      p._orbitHitAcc = (p._orbitHitAcc || 0) + dt;
      if (p._orbitHitAcc >= 0.4) {
        p._orbitHitAcc = 0;
        for (const m of this.getMonstersInRadius(p.x, p.y, 92)) {
          this.applyPlayerAttackToMonster(p, m, 3.5 * (1 + st.wandStr / 100), { fire: 2.5 }, 0.3);
        }
      }
    }

    // Command Flag / Battle Flag periodic team heal
    const perks = new Set(p.loadout.perks);
    if ((perks.has('battle_flag') || perks.has('command_flag')) && p.flagMode === 2) {
      p._flagHealAcc = (p._flagHealAcc || 0) + dt;
      if (p._flagHealAcc >= 3.0) {
        p._flagHealAcc = 0;
        for (const ally of this.players) {
          if (!ally.downed && Math.hypot(ally.x - p.x, ally.y - p.y) <= 500) {
            this.healPlayer(ally, 6, true);
          }
        }
      }
    }

    // Out-of-Combat Natural Health Regeneration (Devas §4.1: CombatTimer == 0 & Stamina >= 4000)
    if (p.combatTimer <= 0 && p.stamina >= 4000 && st.recovery > 0 && p.hp < p.maxHp) {
      const pctPerSec = Math.max(0, 20 - 400000 / (st.recovery + 20000));
      p.hp = Math.min(p.maxHp, p.hp + (p.maxHp * (pctPerSec / 100)) * dt * st.healRate);
    }

    // Remote Peer skips local input
    if (p.isRemote) return;

    // AI Companion Logic
    if (p.isAi) {
      this._updateAiCompanion(p, dt);
      return;
    }

    // Local Player Movement (WASD / Arrow Keys)
    let mx = 0, my = 0;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) my -= 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) my += 1;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) mx -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) mx += 1;

    const moving = mx !== 0 || my !== 0;
    if (moving) {
      const len = Math.hypot(mx, my);
      mx /= len; my /= len;
      if (mx !== 0) p.facing = mx > 0 ? 1 : -1;
      p.walkAnim += dt * 8;
      const nx = Math.max(48, Math.min(WORLD_PX - 48, p.x + mx * st.speedPx * dt));
      const ny = Math.max(48, Math.min(WORLD_PX - 48, p.y + my * st.speedPx * dt));
      // Light obstacle slide around resource nodes
      const resHit = this.world.resources.find(r => r.hp > 0 && Math.hypot(r.x - nx, r.y - ny) < 34);
      if (!resHit) {
        p.x = nx; p.y = ny;
      } else {
        if (!this.world.resources.some(r => r.hp > 0 && Math.hypot(r.x - nx, r.y - p.y) < 34)) p.x = nx;
        if (!this.world.resources.some(r => r.hp > 0 && Math.hypot(r.x - p.x, r.y - ny) < 34)) p.y = ny;
      }

      // Over-cap Mana Decay on movement (Devas §4.1)
      if (p.mana > p.baseMana) {
        const drain = Math.min(p.mana - p.baseMana, 120 * dt);
        p.mana -= drain;
        p.stamina = Math.min(p.maxStamina, p.stamina + drain * 0.6);
      }
    }

    // Stamina Regeneration (Devas §4.1: x2 standing still, x2 out of combat, x1.5 walking)
    const actMult = (moving ? 1.35 : 2.0) * (p.combatTimer <= 0 ? 1.6 : 1.0);
    p.stamina = Math.min(p.maxStamina, p.stamina + 820 * st.staminaRegenMult * actMult * dt);

    // Mana Auto-Recharge up to BaseMana & Brute-Force Mana Charging ([ShiftLeft])
    if (p.mana < p.baseMana && p.stamina > 300) {
      const gain = p.baseMana * 0.15 * st.manaRegenMult * dt;
      p.mana = Math.min(p.baseMana, p.mana + gain);
      p.stamina = Math.max(0, p.stamina - 180 * dt);
    } else if (this.keys.has(this.meta.keybinds.manaCharge) && p.stamina > 800 && p.mana < p.maxMana) {
      p.mana = Math.min(p.maxMana, p.mana + 1800 * st.manaRegenMult * dt);
      p.stamina = Math.max(0, p.stamina - 1300 * dt);
    }

    // Continuous Attack / Bow Charge (including Kazeyaiba RMB Bow Mode!)
    const aim = this.getAimAngle(p);
    if (st.mainWpn.category === 'bow') {
      if (this.mouseDownL || this.mouseDownR) {
        p.bowCharge += dt;
        p.stamina = Math.max(0, p.stamina - 320 * dt);
      }
    } else if (st.mainWpn.id === 'kazeyaiba') {
      if (this.mouseDownR) {
        p.bowCharge += dt;
        p.stamina = Math.max(0, p.stamina - 280 * dt);
      } else if (this.mouseDownL && p.atkCd <= 0) {
        performPrimaryAttack(p, aim, this);
      }
    } else {
      if (this.mouseDownL && p.atkCd <= 0) {
        performPrimaryAttack(p, aim, this);
      }
      if (this.mouseDownR && p.subSkillCd <= 0) {
        performRightClickSkill(p, aim, this);
      }
    }
  }

  _updateAiCompanion(bot, dt) {
    const leader = this.localPlayer;
    const distLeader = Math.hypot(leader.x - bot.x, leader.y - bot.y);
    const nearestMob = this.getNearestMonster(bot.x, bot.y, 380);

    if (distLeader > 260) {
      const a = Math.atan2(leader.y - bot.y, leader.x - bot.x);
      bot.x += Math.cos(a) * bot.computed.speedPx * dt;
      bot.y += Math.sin(a) * bot.computed.speedPx * dt;
      bot.walkAnim += dt * 7;
    } else if (nearestMob) {
      const dMob = Math.hypot(nearestMob.x - bot.x, nearestMob.y - bot.y);
      const a = Math.atan2(nearestMob.y - bot.y, nearestMob.x - bot.x);
      const wantDist = bot.computed.mainWpn.category === 'melee' ? 75 : 220;
      if (dMob > wantDist) {
        bot.x += Math.cos(a) * bot.computed.speedPx * 0.85 * dt;
        bot.y += Math.sin(a) * bot.computed.speedPx * 0.85 * dt;
      }
      if (bot.atkCd <= 0) {
        if (bot.computed.mainWpn.category === 'bow') {
          fireBowShot(bot, a, 1.1, this);
        } else {
          performPrimaryAttack(bot, a, this);
        }
      }
      // AI Perfect Parry when monster flashes!
      if (bot.computed.holdingShield && nearestMob.specialWindup > 0 && dMob < 135) {
        triggerShieldBlockKey(bot, this);
      }
    }
    bot.stamina = Math.min(bot.maxStamina, bot.stamina + 900 * dt);
    bot.mana = Math.min(bot.maxMana, bot.mana + 550 * dt);
  }

  _performDash(p) {
    if (p.dashCd > 0) return;
    p.dashCd = 2.4;
    let dx = 0, dy = 0;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) dy -= 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) dy += 1;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) dx -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) dx += 1;

    let ang = this.getAimAngle(p);
    if (dx !== 0 || dy !== 0) ang = Math.atan2(dy, dx);

    const dist = p.effects.ult_rampage > 0 ? 235 : 165;
    const sx = p.x, sy = p.y;
    for (let i = 1; i <= 3; i++) {
      this.spawnAfterimage(p, sx + Math.cos(ang) * (dist * i / 4), sy + Math.sin(ang) * (dist * i / 4));
    }
    p.x = Math.max(48, Math.min(WORLD_PX - 48, sx + Math.cos(ang) * dist));
    p.y = Math.max(48, Math.min(WORLD_PX - 48, sy + Math.sin(ang) * dist));
    p.effects.parry_invuln = Math.max(p.effects.parry_invuln || 0, 0.25);
  }

  getAimAngle(p) {
    if (this.autoAim) {
      const nearest = this.getNearestMonster(p.x, p.y, 560);
      if (nearest) return Math.atan2(nearest.y - p.y, nearest.x - p.x);
    }
    const camX = p.x - this.canvas.width / 2;
    const camY = p.y - this.canvas.height / 2;
    return Math.atan2((this.mouseY + camY) - p.y, (this.mouseX + camX) - p.x);
  }

  screenToTile(sx, sy) {
    const p = this.localPlayer;
    const wx = sx + (p.x - this.canvas.width / 2);
    const wy = sy + (p.y - this.canvas.height / 2);
    return {
      tx: Math.floor(wx / TILE_SIZE),
      ty: Math.floor(wy / TILE_SIZE),
      wx, wy
    };
  }

  spawnProjectile(opts) {
    this.projectiles.push({
      id: this.nextProjId++,
      x: opts.x, y: opts.y,
      startX: opts.x, startY: opts.y,
      vx: opts.vx, vy: opts.vy,
      dmg: opts.dmg || 4,
      em: opts.em || null,
      color: opts.color || '#FFF',
      radius: opts.radius || 6,
      pierce: opts.pierce || 1,
      maxDist: opts.maxDist || 480,
      fromTeam: opts.fromTeam !== false,
      ownerPlayer: opts.ownerPlayer || null,
      sourceMonster: opts.sourceMonster || null,
      isSpecialFlash: Boolean(opts.isSpecialFlash),
      bonusHpPctScale: Boolean(opts.bonusHpPctScale),
      isWaltzEcho: Boolean(opts.isWaltzEcho),
      leavesInfernoEmber: Boolean(opts.leavesInfernoEmber),
      virtuosoMode: opts.virtuosoMode ?? null,
      breaksResources: Boolean(opts.breaksResources),
      hitIds: new Set()
    });
  }

  _spawnInfernoEmber(ownerPlayer, x, y) {
    if (!ownerPlayer) return;
    const mine = this.infernoEmbers.filter(e => e.ownerId === ownerPlayer.id);
    if (mine.length >= 6) {
      const oldest = mine[0];
      const idx = this.infernoEmbers.indexOf(oldest);
      if (idx >= 0) this.infernoEmbers.splice(idx, 1);
    }
    this.infernoEmbers.push({ ownerId: ownerPlayer.id, x, y, life: 12.0 });
  }

  _updateProjectilesAndSummons(dt) {
    for (const pr of this.projectiles) {
      pr.x += pr.vx * dt;
      pr.y += pr.vy * dt;
      if (Math.hypot(pr.x - pr.startX, pr.y - pr.startY) >= pr.maxDist) {
        if (pr.leavesInfernoEmber) this._spawnInfernoEmber(pr.ownerPlayer, pr.x, pr.y);
        pr.dead = true;
        continue;
      }

      if (pr.fromTeam) {
        // Optional resource harvesting with arrows/beams
        if (pr.breaksResources) {
          for (const res of this.world.resources) {
            if (res.hp > 0 && Math.hypot(res.x - pr.x, res.y - pr.y) <= 26) {
              this.damageResourceNode(res, pr.dmg, pr.ownerPlayer);
              pr.pierce -= 1;
              if (pr.pierce <= 0) { pr.dead = true; break; }
            }
          }
          if (pr.dead) continue;
        }

        for (const m of this.monsters) {
          if (m.dead || pr.hitIds.has(m.id)) continue;
          if (Math.hypot(m.x - pr.x, m.y - pr.y) <= m.radius + pr.radius) {
            pr.hitIds.add(m.id);
            let finalRaw = pr.dmg;
            if (pr.bonusHpPctScale) {
              finalRaw *= (1 + Math.min(2.0, m.maxHp / 100));
            }
            if (pr.isWaltzEcho && (m.effects.waltz_curse_stacks || 0) > 0) {
              finalRaw += m.effects.waltz_curse_stacks * 4.0;
            }
            this.applyPlayerAttackToMonster(pr.ownerPlayer || this.localPlayer, m, finalRaw, pr.em, 0.5);

            // Virtuoso musical AoE effects (Lore exact: Nocturne 4-block -5% SPD 3s, Aria 5-block bounce, Requiem 3-block 100% slow 3s + 1s Blindness)
            if (pr.virtuosoMode !== null) {
              if (pr.virtuosoMode === 0) {
                for (const sub of this.getMonstersInRadius(pr.x, pr.y, 4 * BLOCK)) sub.effects.nocturne_slow = 3.0;
              } else if (pr.virtuosoMode === 1) {
                this.createExplosionRing(pr.x, pr.y, 5 * BLOCK, '#55FF66');
                for (const sub of this.getMonstersInRadius(pr.x, pr.y, 5 * BLOCK)) {
                  const a = Math.atan2(sub.y - pr.y, sub.x - pr.x);
                  sub.vx += Math.cos(a) * 480; sub.vy += Math.sin(a) * 480;
                }
              } else if (pr.virtuosoMode === 2) {
                this.createExplosionRing(pr.x, pr.y, 3 * BLOCK, '#FFAA00');
                for (const sub of this.getMonstersInRadius(pr.x, pr.y, 3 * BLOCK)) {
                  sub.effects.requiem_root = 3.0;
                  sub.effects.blindness = 1.0;
                }
              }
            }

            pr.pierce -= 1;
            if (pr.pierce <= 0) {
              if (pr.leavesInfernoEmber) this._spawnInfernoEmber(pr.ownerPlayer, pr.x, pr.y);
              pr.dead = true;
              break;
            }
          }
        }
      } else {
        // Enemy projectile hitting buildings or players
        for (const b of this.buildings) {
          if (b.hp > 0 && b.solid && Math.hypot(b.x - pr.x, b.y - pr.y) <= 28) {
            b.hp -= pr.dmg * 0.7;
            b.flashTimer = 0.1;
            pr.dead = true;
            break;
          }
        }
        if (pr.dead) continue;

        for (const p of this.players) {
          if (p.downed) continue;
          if (Math.hypot(p.x - pr.x, p.y - pr.y) <= 22 + pr.radius) {
            this.damagePlayerFromMonster(p, pr.sourceMonster, pr.dmg, pr.isSpecialFlash, pr.em);
            pr.dead = true;
            break;
          }
        }
      }
    }
    this.projectiles = this.projectiles.filter(p => !p.dead);

    // Hive Bees summons
    for (const s of this.summons) {
      s.life -= dt;
      s.atkCd -= dt;
      const target = this.getNearestMonster(s.x, s.y, 380);
      if (target) {
        const a = Math.atan2(target.y - s.y, target.x - s.x);
        s.x += Math.cos(a) * 260 * dt;
        s.y += Math.sin(a) * 260 * dt;
        if (Math.hypot(target.x - s.x, target.y - s.y) <= 32 && s.atkCd <= 0) {
          s.atkCd = 0.75;
          this.applyPlayerAttackToMonster(s.ownerPlayer || this.localPlayer, target, 3.2, { earth: 3.0 }, 0.2);
          s.life = Math.min(s.life, 5.0);
        }
      } else if (s.ownerPlayer) {
        s.x += (s.ownerPlayer.x - s.x) * 2.5 * dt;
        s.y += (s.ownerPlayer.y - s.y) * 2.5 * dt;
      }
    }
    this.summons = this.summons.filter(s => s.life > 0);

    // Deployable Traps (Zero Friendly Fire!)
    for (const tr of this.traps) {
      tr.life -= dt;
      const hitMob = this.monsters.find(m => !m.dead && Math.hypot(m.x - tr.x, m.y - tr.y) <= 58);
      if (hitMob) {
        tr.life = 0;
        if (tr.kind === 'explosive') {
          this.createExplosionRing(tr.x, tr.y, 180, '#FF4D36');
          for (const m of this.getMonstersInRadius(tr.x, tr.y, 180)) {
            const dmg = m.isBoss ? Math.min(80, m.maxHp * 0.12) : m.maxHp * 0.33;
            this.dealTrueDamage(m, dmg, this.localPlayer, '#FF4D36');
          }
        } else {
          this.createExplosionRing(tr.x, tr.y, 180, '#66FFFF');
          for (const m of this.getMonstersInRadius(tr.x, tr.y, 180)) {
            m.effects.stun = 5.0;
          }
        }
      }
    }
    this.traps = this.traps.filter(t => t.life > 0);

    for (const d of this.decoys) d.life -= dt;
    this.decoys = this.decoys.filter(d => d.life > 0);

    // Staff of Inferno Ground Embers
    for (const emb of this.infernoEmbers) emb.life -= dt;
    this.infernoEmbers = this.infernoEmbers.filter(e => e.life > 0);

    // Kazeyaiba Scorching Gales Tornadoes (6-block pull & trap for 3s)
    for (const tor of this.tornadoes) {
      tor.life -= dt;
      for (const m of this.getMonstersInRadius(tor.x, tor.y, tor.radius)) {
        m.x += (tor.x - m.x) * 3.8 * dt;
        m.y += (tor.y - m.y) * 3.8 * dt;
      }
    }
    this.tornadoes = this.tornadoes.filter(t => t.life > 0);
  }

  applyPlayerAttackToMonster(player, monster, rawPhysicalDmg, emMap, knockback = 0.6) {
    if (!monster || monster.dead) return;
    if (player) player.combatTimer = 10.0;

    // Monster Defense with Chaos (-25%), Totem/Array Shred (-30%), Rose of Void (-50%)
    let mDef = monster.def || 0;
    if (monster.effects.chaos > 0) mDef *= 0.75;
    if (monster.effects.totem_shred > 0) mDef *= 0.70;
    for (const p of this.players) {
      if (!p.downed && p.loadout?.perks?.includes('rose_of_void') && Math.hypot(p.x - monster.x, p.y - monster.y) <= 768) {
        mDef *= 0.50;
        break;
      }
    }

    let finalDmg = applyHyperbolicDefense(rawPhysicalDmg, mDef);
    // Glowing vulnerability in 2D PvE (+15% extra damage taken!)
    if (monster.effects.glowing > 0) finalDmg *= 1.15;

    this.dealPhysicalDamage(monster, finalDmg, player, '#FFFFFF');

    // Lifesteal (+ Sprout +15% Lifesteal mark!)
    const lsPct = (player?.computed?.lifesteal || 0) + (monster.effects.sprout_lifesteal > 0 ? 15 : 0);
    if (player && lsPct > 0 && !player.downed) {
      this.healPlayer(player, finalDmg * (lsPct / 100), true);
    }

    // Knockback
    if (knockback > 0 && player && !monster.isBoss) {
      const a = Math.atan2(monster.y - player.y, monster.x - player.x);
      monster.vx += Math.cos(a) * 140 * knockback;
      monster.vy += Math.sin(a) * 140 * knockback;
    }

    // Apply Elemental Mastery -> Toughness Cut -> Primary Break / Secondary Reactions!
    if (emMap && !monster.dead) {
      applyElementalMastery(monster, player, emMap, this);
    }
  }

  dealPhysicalDamage(target, amount, attacker, color = '#FFFFFF', quiet = false) {
    if (!target || target.dead) return;
    target.hp -= amount;
    target.flashTimer = 0.12;
    if (!quiet || amount >= 1.0) {
      this.spawnFloatingText(
        target.x + (Math.random() - 0.5) * 18,
        target.y - 22,
        amount >= 10 ? `${Math.round(amount)}` : `${amount.toFixed(1)}`,
        color
      );
    }
    if (target.isMonster && target.hp <= 0) {
      this.killMonster(target, attacker);
    }
  }

  dealTrueDamage(target, amount, attacker, color = '#FF9966', quiet = false) {
    if (!target || target.dead) return;
    target.hp -= amount;
    target.flashTimer = 0.14;
    if (!quiet || amount >= 1.2) {
      this.spawnFloatingText(
        target.x + (Math.random() - 0.5) * 22,
        target.y - 28,
        `✦${amount >= 10 ? Math.round(amount) : amount.toFixed(1)}`,
        color,
        amount >= 12
      );
    }
    if (target.isMonster && target.hp <= 0) {
      this.killMonster(target, attacker);
    }
  }

  damagePlayerFromMonster(player, monster, rawDmg, isSpecialFlash = false, emMap = null) {
    if (!player || player.downed) return;
    if (player.effects.parry_invuln > 0) return;

    const st = player.computed;
    // Pearl of Abyss aura (-25% monster damage)
    let incoming = rawDmg;
    for (const ally of this.players) {
      if (!ally.downed && ally.loadout?.perks?.includes('pearl_of_abyss') && Math.hypot(ally.x - player.x, ally.y - player.y) <= 768) {
        incoming *= 0.75;
        break;
      }
    }

    // Check [F] Shield Block: Normal Block (50% + 5s CD) vs Perfect Parry (100% on Flash + 0s CD)!
    if (st.holdingShield && (player.shieldGuardTimer > 0 || player.parryWindowTimer > 0)) {
      if (isSpecialFlash && player.parryWindowTimer > 0) {
        // PERFECT PARRY!
        player.shieldGuardTimer = 0;
        player.parryWindowTimer = 0;
        player.effects.parry_invuln = 0.6;
        // 0s CD!
        this.createExplosionRing(player.x, player.y, 120, '#FFD700');
        this.spawnFloatingText(player.x, player.y - 44, '⚡ 完美格擋 100%! (無冷卻)', '#FFD700', true);
        if (monster && !monster.dead) {
          monster.effects.stun = 1.5;
          this.dealTrueDamage(monster, 10 + st.def * 0.2, player, '#FFD700');
        }
        return;
      } else if (player.shieldGuardTimer > 0 && player.shieldBlockCd <= 0) {
        // NORMAL BLOCK: 50% damage reduction, then 5.0s CD!
        incoming *= 0.50;
        player.shieldGuardTimer = 0;
        player.parryWindowTimer = 0;
        player.shieldBlockCd = 5.0;
        this.spawnFloatingText(player.x, player.y - 40, '🛡 普通格擋 -50% (5s CD)', '#63B3ED', true);
      }
    }

    player.combatTimer = 10.0;
    if (player.effects.invis > 0) player.effects.invis = 0; // Invisibility Cloak breaks on hit

    let finalDmg = applyHyperbolicDefense(incoming, st.def);

    // ExtraHealth (Absorption Shield) absorbs first!
    if (player.extraHealth > 0) {
      const absorbed = Math.min(player.extraHealth, finalDmg);
      player.extraHealth -= absorbed;
      finalDmg -= absorbed;
    }

    player.hp -= finalDmg;
    this.spawnFloatingText(player.x, player.y - 26, `-${finalDmg.toFixed(1)}`, '#FC8181');

    if (emMap && !st.immuneAllDebuff) {
      applyElementalMastery(player, monster, emMap, this);
    }

    if (player.hp <= 0) {
      // Starfall Ultimate instant revival!
      if (player.effects.ult_starfall > 0) {
        player.effects.ult_starfall = 0;
        player.hp = player.maxHp;
        player.extraHealth = 25;
        this.createExplosionRing(player.x, player.y, 200, '#FFF570');
        this.spawnFloatingText(player.x, player.y - 48, '⭐ 星塵守護復活!', '#FFF570', true);
        return;
      }
      player.hp = 0;
      player.downed = true;
      player.scytheStars = 0; // Soul Scythe resets stars on death!
      player.cageExpanding = false;
      this.spawnFloatingText(player.x, player.y - 42, `${player.name} 倒地!`, '#CC1111', true);
    }
  }

  healPlayer(player, amount, quiet = false) {
    if (!player || player.downed || amount <= 0) return;
    const rate = player.computed?.healRate ?? 1.0;
    const real = amount * rate;
    if (real <= 0.05) return;
    const before = player.hp;
    player.hp = Math.min(player.maxHp, player.hp + real);
    if (!quiet && player.hp - before >= 0.8) {
      this.spawnFloatingText(player.x, player.y - 30, `+${(player.hp - before).toFixed(1)} HP`, '#68D391');
    }
  }

  gainUltimateEnergy(player, pts) {
    if (!player) return;
    const ult = ULTIMATE_MAP[player.ultimateId] || ULTIMATE_MAP.ult_rampage;
    player.ultEnergy = Math.min(ult.chargeCost, (player.ultEnergy || 0) + pts);
  }

  killMonster(m, killer) {
    if (m.dead) return;
    m.dead = true;
    this.runKills += 1;

    // +1 Ultimate Energy per monster kill (10x energy system!)
    for (const p of this.players) {
      if (!p.downed) this.gainUltimateEnergy(p, m.isBoss ? 15 : 1);
    }

    if (killer && !killer.downed) {
      // Soul Scythe 5-star soul counter!
      if (killer.computed?.mainWpn?.id === 'soul_scythe' && (killer.scytheStars || 0) < 5) {
        killer.scytheStars = (killer.scytheStars || 0) + 1;
        this.spawnFloatingText(killer.x, killer.y - 42, `✪ 聚魂之星 (${killer.scytheStars}/5)!`, '#FF4D36', true);
        this.recomputePlayer(killer);
      }
      // Vampire III & Epiphyte Signature on-kill heal
      if (killer.loadout?.perks?.includes('vampire_3') || killer.loadout?.signature === 'sig_epiphyte') {
        this.healPlayer(killer, Math.min(18, m.maxHp * 0.08));
      }
      // Death Chain Ultimate reset & chain teleport!
      if (killer.effects?.death_chain > 0) {
        const nextM = this.getNearestMonster(killer.x, killer.y, 480);
        if (nextM) {
          killer.x = nextM.x - 24;
          killer.y = nextM.y;
          killer.effects.death_chain = 7.0;
          this.spawnFloatingText(killer.x, killer.y - 40, '⛓️ 死亡連鎖追擊!', '#9B4DFF', true);
        }
      }
    }

    // Shared Gold, Bone drop & XP Gem!
    this.runGoldEarned += m.gold;
    if (Math.random() < 0.35 || m.isBoss) {
      this.sharedResources.bone = (this.sharedResources.bone || 0) + (m.isBoss ? 8 : 1);
    }
    this.xpGems.push({
      x: m.x, y: m.y,
      xp: m.xp,
      color: m.isBoss ? '#FFAA00' : '#63B3ED'
    });
    this.spawnBurstParticles(m.x, m.y, m.projColor || '#63B3ED', m.isBoss ? 34 : 10);

    // BOSS DROP: All 5 players simultaneously get the Boss Weapon for this run + +1 Resonance each!
    if (m.isBoss) {
      this.runBossKills += 1;
      this._handleBossLootDrop(m);
      if (m.isFinalBoss) {
        setTimeout(() => {
          if (this.running) {
            this.finishRun(true, '成功討伐終局神話首領「災厄魔龍・毀滅者之主」—— 凱旋通關！');
          }
        }, 1400);
      }
    }
  }

  _handleBossLootDrop(boss) {
    let dropWpn = null;
    if (boss.dropRarity === 'mythic' || (boss.isFinalBoss && Math.random() < 0.75)) {
      dropWpn = MYTHIC_WEAPONS[0]; // Destroyer (20 Cost)
      // Also drop a bonus Legendary on Final Boss!
      const bonusLeg = LEGENDARY_WEAPONS[Math.floor(Math.random() * LEGENDARY_WEAPONS.length)];
      this._grantSharedBossWeaponToTeam(bonusLeg.id);
    } else {
      dropWpn = LEGENDARY_WEAPONS[Math.floor(Math.random() * LEGENDARY_WEAPONS.length)];
    }
    if (dropWpn) {
      this._grantSharedBossWeaponToTeam(dropWpn.id);
      this.net.send({ type: 'boss_drop', weaponId: dropWpn.id });
    }
  }

  _grantSharedBossWeaponToTeam(weaponId) {
    const wDef = WEAPON_MAP[weaponId];
    if (!wDef) return;
    const p = this.localPlayer;

    // Give weapon into local player's Unlimited In-Run Backpack immediately so they can use it this run!
    const alreadyInRun =
      p.loadout.mainWeapons.includes(weaponId) ||
      p.loadout.offhands.includes(weaponId) ||
      p.backpack.weapons.includes(weaponId);
    if (!alreadyInRun) {
      p.backpack.weapons.push(weaponId);
    }

    // Grant +1 Resonance (or convert overflow >=20 / >=100 directly into Gold!)
    const res = grantBossWeaponResonance(this.meta, weaponId);
    this.resonanceLog.push({
      weaponName: wDef.name,
      rarity: wDef.rarity,
      ...res
    });

    if (res.status === 'overflow_gold') {
      this.spawnFloatingText(p.x, p.y - 58, `👑 Boss掉落【${wDef.name}】滿共鳴轉化 +${res.goldBonus} 金幣!`, '#FFAA00', true);
      this.ui.showToast?.(`👑 全隊共享掉落「${wDef.name}」！已達滿共鳴，自動轉化為 +${res.goldBonus} 金幣！`);
    } else if (res.status === 'unlocked_now') {
      this.spawnFloatingText(p.x, p.y - 58, `🌟【${wDef.name}】達成 ${res.cap} 共鳴永久解鎖!`, '#FFAA00', true);
      this.ui.showToast?.(`🌟 恭喜！「${wDef.name}」累積滿 ${res.cap} 點共鳴，已永久解鎖至局外武器庫！`);
    } else {
      this.spawnFloatingText(p.x, p.y - 58, `✨ Boss掉落【${wDef.name}】進入背包 & 共鳴 +1 (${res.current}/${res.cap})!`, RARITY[wDef.rarity].color, true);
      this.ui.showToast?.(`✨ 全隊獲得「${wDef.name}」當局使用權，並累積 +1 共鳴 (${res.current}/${res.cap})！`);
    }
  }

  unlockWeaponForExtraction(weaponId) {
    this.extractedWeaponsSet.add(weaponId);
  }

  damageResourceNode(res, dmg, player) {
    if (!res || res.hp <= 0) return;
    res.hp -= dmg;
    res.flashTimer = 0.12;
    this.spawnBurstParticles(res.x, res.y, '#CBD5E0', 4);
    if (res.hp <= 0) {
      const dropTexts = [];
      for (const [mat, [mn, mx]] of Object.entries(res.drops)) {
        const amt = mn + Math.floor(Math.random() * (mx - mn + 1));
        this.sharedResources[mat] = (this.sharedResources[mat] || 0) + amt;
        dropTexts.push(`+${amt}`);
      }
      this.spawnFloatingText(res.x, res.y - 24, `採集 ${res.name} ${dropTexts.join(' ')}`, '#68D391', true);
      this.net.send({ type: 'sync_resources', resources: this.sharedResources });
    }
  }

  _updateXpGems(dt) {
    for (const g of this.xpGems) {
      // Magnet pull toward nearest living player within 195px
      let nearest = null;
      let bestD = 195;
      for (const p of this.players) {
        if (p.downed) continue;
        const d = Math.hypot(p.x - g.x, p.y - g.y);
        if (d < bestD) { bestD = d; nearest = p; }
      }
      if (nearest) {
        const a = Math.atan2(nearest.y - g.y, nearest.x - g.x);
        const pullSpd = 380 + (195 - bestD) * 2.2;
        g.x += Math.cos(a) * pullSpd * dt;
        g.y += Math.sin(a) * pullSpd * dt;
        if (bestD <= 26) {
          g.collected = true;
          this._grantSharedTeamXp(g.xp);
        }
      }
    }
    this.xpGems = this.xpGems.filter(g => !g.collected);
  }

  _grantSharedTeamXp(xpAmt) {
    const p = this.localPlayer;
    p.xp += xpAmt;
    while (p.xp >= p.xpReq) {
      p.xp -= p.xpReq;
      p.level += 1;
      p.xpReq = Math.round(28 + p.level * 16 + Math.pow(p.level, 1.35) * 4);
      this.recomputePlayer(p);
      this.healPlayer(p, 8, true);
      this.pendingLevelUps += 1;
    }
    if (this.pendingLevelUps > 0 && !this.currentCardChoices) {
      this._presentNextLevelUpCards();
    }
  }

  _presentNextLevelUpCards() {
    if (this.pendingLevelUps <= 0) return;
    this.pendingLevelUps -= 1;
    this.pausedForModal = true;

    const p = this.localPlayer;
    const pool = [];

    // 1. Perk Cards (go into Unlimited Backpack for player to equip within Max Cost 20!)
    const availPerks = PERKS.filter(pk => !p.loadout.perks.includes(pk.id) && !p.backpack.perks.includes(pk.id));
    if (availPerks.length > 0) {
      const pk = availPerks[Math.floor(Math.random() * availPerks.length)];
      pool.push({
        kind: 'perk',
        id: pk.id,
        title: `【普通 Perk】${pk.name}`,
        badge: `${pk.cost} Cost (進入背包自由調配)`,
        color: pk.color,
        desc: pk.desc
      });
    }

    // 2. Gadget Cards (0 Cost tactical items!)
    const gdg = GADGETS[Math.floor(Math.random() * GADGETS.length)];
    pool.push({
      kind: 'gadget',
      id: gdg.id,
      title: `【戰術道具 Gadget】${gdg.name}`,
      badge: `0 Cost | 最大充能 ${gdg.maxCharges} (${gdg.cd}s CD)`,
      color: '#36D6FF',
      desc: gdg.desc
    });

    // 3. Temporary Six-Stat Point Cards (0 Cost!)
    const statChoices = [
      { key: 'strength', label: '🗡 臨時力量加點 (+2 點 = +6 全系 STR)', col: '#FF5733' },
      { key: 'health',   label: '❤ 臨時生命加點 (+2 點 = +6 Max HP & 回血)', col: '#FC8181' },
      { key: 'defense',  label: '⛨ 臨時防禦加點 (+2 點 = +6 物理 DEF)', col: '#63B3ED' },
      { key: 'mana',     label: '🧪 臨時魔力加點 (+2 點 = +2000 Max / +1500 Base Mana)', col: '#B794F4' },
      { key: 'stamina',  label: '🍖 臨時耐力加點 (+2 點 = +1000 Stamina & +2% 回復)', col: '#FBD38D' },
      { key: 'speed',    label: '⚡ 臨時速度加點 (+2 點 = +5% 移動速度)', col: '#68D391' }
    ];
    const stPick = statChoices[Math.floor(Math.random() * statChoices.length)];
    pool.push({
      kind: 'temp_stat',
      statKey: stPick.key,
      title: `【局內強化】${stPick.label}`,
      badge: '0 Cost | 當局永久生效',
      color: stPick.col,
      desc: '突破局外 6 點限制，直接提升本局角色六維基礎戰力！'
    });

    // 4. Rare Signature Artifact Roll (22% chance! Only obtainable in 3-choice cards, no Last-Survivor restriction!)
    const availSigs = SIGNATURES.filter(s => p.loadout.signature !== s.id && !p.backpack.signatures.includes(s.id));
    if (availSigs.length > 0 && Math.random() < 0.24) {
      const sg = availSigs[Math.floor(Math.random() * availSigs.length)];
      pool.push({
        kind: 'signature',
        id: sg.id,
        title: `🌟【稀有招牌 Signature】${sg.name}`,
        badge: '0 Cost 金卡 | 移除最後一人限制!',
        color: '#FFAA00',
        desc: sg.desc
      });
    } else if (availPerks.length > 1) {
      const pk2 = availPerks[(Math.floor(Math.random() * availPerks.length) + 1) % availPerks.length];
      if (!pool.some(c => c.id === pk2.id)) {
        pool.push({
          kind: 'perk',
          id: pk2.id,
          title: `【普通 Perk】${pk2.name}`,
          badge: `${pk2.cost} Cost (進入背包自由調配)`,
          color: pk2.color,
          desc: pk2.desc
        });
      }
    }

    // Pick 3 distinct cards
    const shuffled = pool.sort(() => Math.random() - 0.5).slice(0, 3);
    this.currentCardChoices = shuffled;
    this.ui.showLevelUpModal?.(shuffled, p.level);
  }

  selectLevelUpCard(idx) {
    const card = this.currentCardChoices?.[idx];
    const p = this.localPlayer;
    if (!card || !p) return;

    if (card.kind === 'perk') {
      const pk = PERK_MAP[card.id];
      // Put in Backpack (or auto-equip if fits Cost, while always controllable in Backpack!)
      if (pk && canFitInCost(p.loadout, pk.cost)) {
        p.loadout.perks.push(pk.id);
        this.spawnFloatingText(p.x, p.y - 40, `裝備 Perk：${pk.name}`, pk.color, true);
      } else if (pk) {
        p.backpack.perks.push(pk.id);
        this.spawnFloatingText(p.x, p.y - 40, `Perk 已存入背包：${pk.name} (按 Tab 調配)`, pk.color, true);
      }
    } else if (card.kind === 'gadget') {
      const existing = p.gadgets.find(g => g.id === card.id);
      const gDef = GADGET_MAP[card.id];
      if (existing) {
        existing.maxCharges += 1;
        existing.charges = existing.maxCharges;
      } else if (gDef) {
        p.gadgets.push({ id: gDef.id, charges: gDef.maxCharges, maxCharges: gDef.maxCharges, cdTimer: 0 });
      }
    } else if (card.kind === 'temp_stat') {
      p.tempStats[card.statKey] = (p.tempStats[card.statKey] || 0) + 2;
      if (card.statKey === 'health') this.healPlayer(p, 6, true);
    } else if (card.kind === 'signature') {
      if (!p.loadout.signature) {
        p.loadout.signature = card.id;
      } else {
        p.backpack.signatures.push(card.id);
      }
    }

    this.recomputePlayer(p);
    this.currentCardChoices = null;

    if (this.pendingLevelUps > 0) {
      this._presentNextLevelUpCards();
    } else {
      this.pausedForModal = false;
    }
  }

  _spawnWavePack() {
    const p = this.localPlayer;
    const count = 2 + Math.floor(Math.random() * 3);
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const dist = 540 + Math.random() * 180;
      const sx = Math.max(80, Math.min(WORLD_PX - 80, p.x + Math.cos(ang) * dist));
      const sy = Math.max(80, Math.min(WORLD_PX - 80, p.y + Math.sin(ang) * dist));
      const biome = this.world.getBiomeAtPx(sx, sy);

      let pool = ['slime_water', 'slime_earth', 'mob_goblin'];
      if (biome === 1 || this.elapsedSec > 240) {
        pool = ['slime_earth', 'mob_goblin', 'mob_wind_sprite', 'slime_water'];
      }
      if (biome === 2 || this.elapsedSec > 540) {
        pool = ['slime_fire', 'mob_skeleton_mage', 'mob_golem', 'mob_wind_sprite', 'slime_water'];
      }
      if (biome === 3 || this.elapsedSec > 960) {
        pool = ['mob_lux_sentinel', 'mob_void_wraith', 'mob_skeleton_mage', 'mob_golem'];
      }
      const defId = pool[Math.floor(Math.random() * pool.length)];
      this.monsters.push(createMonsterEntity(this.nextMonsterId++, defId, sx, sy, this.elapsedSec, this.players.length));
    }
    this.monsters = this.monsters.filter(m => !m.dead);
  }

  spawnDrillRaiders(x, y) {
    for (let i = 0; i < 2; i++) {
      const a = Math.random() * Math.PI * 2;
      this.monsters.push(createMonsterEntity(
        this.nextMonsterId++, 'mob_goblin',
        x + Math.cos(a) * 380, y + Math.sin(a) * 380,
        this.elapsedSec, this.players.length
      ));
    }
  }

  spawnBossNearTeam(bossId, bannerText) {
    const p = this.localPlayer;
    const ang = Math.random() * Math.PI * 2;
    const bx = Math.max(160, Math.min(WORLD_PX - 160, p.x + Math.cos(ang) * 440));
    const by = Math.max(160, Math.min(WORLD_PX - 160, p.y + Math.sin(ang) * 440));
    const boss = createMonsterEntity(this.nextMonsterId++, bossId, bx, by, this.elapsedSec, this.players.length);
    this.monsters.push(boss);
    this.ui.showToast?.(`⚠️ ${bannerText} 已降臨戰場！注意閃光紅圈按 [F] 完美格擋！`);
  }

  summonAltarBoss(ax, ay) {
    const bossPool = this.runBossKills >= 2
      ? ['boss_destroyer_dragon', 'boss_selene', 'boss_colossus']
      : (this.runBossKills >= 1 ? ['boss_selene', 'boss_colossus'] : ['boss_colossus']);
    const pick = bossPool[0];
    const boss = createMonsterEntity(this.nextMonsterId++, pick, ax + 90, ay - 90, this.elapsedSec, this.players.length);
    this.monsters.push(boss);
    this.ui.showToast?.(`🔥 遠古討伐祭壇啟動：召喚「${boss.name}」！`);
  }

  finishRun(victory, summaryReason) {
    if (!this.running) return;
    this.running = false;
    this.pausedForModal = true;

    const xpEarned = Math.round(45 + this.runKills * 2.5 + this.runBossKills * 95 + (victory ? 250 : 0));
    const goldBonus = victory ? 180 : 0;
    const totalGold = this.runGoldEarned + goldBonus;

    // 100% Retain <= Epic crafted weapons even on Team Wipe!
    const newlyExtractedNames = extractCraftedWeaponsToMeta(this.meta, Array.from(this.extractedWeaponsSet));
    addMetaXpAndGold(this.meta, xpEarned, totalGold);
    this.meta.totalRuns = (this.meta.totalRuns || 0) + 1;
    this.meta.totalBossKills = (this.meta.totalBossKills || 0) + this.runBossKills;

    this.ui.showSettlementScreen?.({
      victory,
      summaryReason,
      elapsedSec: this.elapsedSec,
      kills: this.runKills,
      bossKills: this.runBossKills,
      goldEarned: totalGold,
      xpEarned,
      newlyExtractedNames,
      resonanceLog: this.resonanceLog
    });
  }

  _handleNetworkEvent(msg) {
    if (msg.type === 'host_start_run' && !this.running) {
      this.ui.onHostStartRun?.(msg.seed || 20261203);
      return;
    }
    if (!this.running) return;
    if (msg.type === 'player_state') {
      let rp = this.players.find(p => p.id === msg.senderId);
      if (!rp && this.players.length < 5) {
        rp = this._createPlayerObject(msg.senderId, '連線隊友', this.players.length % 5, msg.x, msg.y, msg.loadout || {});
        rp.isRemote = true;
        this.players.push(rp);
      }
      if (rp) {
        rp.x = msg.x; rp.y = msg.y;
        rp.hp = msg.hp; rp.maxHp = msg.maxHp;
        rp.downed = msg.downed; rp.facing = msg.facing || 1;
      }
    } else if (msg.type === 'sync_resources' && msg.resources) {
      for (const [k, v] of Object.entries(msg.resources)) {
        this.sharedResources[k] = Math.max(this.sharedResources[k] || 0, v);
      }
    } else if (msg.type === 'place_building' && msg.bld) {
      if (!this.buildings.some(b => b.tx === msg.bld.tx && b.ty === msg.bld.ty)) {
        this.buildings.push(msg.bld);
      }
    } else if (msg.type === 'boss_drop' && msg.weaponId) {
      this._grantSharedBossWeaponToTeam(msg.weaponId);
    }
  }

  broadcastNetEvent(payload) {
    this.net.send(payload);
  }

  // Helpers & VFX Spawners
  getMonstersInRadius(x, y, r) {
    return this.monsters.filter(m => !m.dead && Math.hypot(m.x - x, m.y - y) <= r + m.radius);
  }

  getNearestMonster(x, y, maxR = Infinity) {
    let best = null, bestD = maxR;
    for (const m of this.monsters) {
      if (m.dead) continue;
      const d = Math.hypot(m.x - x, m.y - y);
      if (d < bestD) { bestD = d; best = m; }
    }
    return best;
  }

  spawnFloatingText(x, y, text, color = '#FFFFFF', bold = false) {
    if (this.floatingTexts.length > 75) this.floatingTexts.shift();
    this.floatingTexts.push({ x, y, text, color, bold, life: bold ? 1.15 : 0.78, maxLife: bold ? 1.15 : 0.78 });
  }

  spawnBurstParticles(x, y, color, count = 10) {
    for (let i = 0; i < count; i++) {
      if (this.particles.length > 180) this.particles.shift();
      const a = Math.random() * Math.PI * 2;
      const spd = 60 + Math.random() * 170;
      this.particles.push({
        x, y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        color,
        size: 3 + Math.floor(Math.random() * 4),
        life: 0.35 + Math.random() * 0.25
      });
    }
  }

  spawnSlashArc(x, y, angle, radius, color) {
    this.slashArcs.push({ x, y, angle, radius, color, life: 0.16, maxLife: 0.16 });
  }

  createExplosionRing(x, y, maxRadius, color) {
    this.rings.push({ x, y, maxRadius, color, life: 0.32, maxLife: 0.32 });
  }

  spawnLightningArc(x1, y1, x2, y2, color) {
    this.lightningArcs.push({ x1, y1, x2, y2, color, life: 0.24 });
  }

  spawnAfterimage(player, x, y) {
    this.afterimages.push({ x, y, colorIdx: player.colorIdx, life: 0.28 });
  }

  _updateVisualEffects(dt) {
    for (const pt of this.particles) {
      pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.life -= dt;
    }
    this.particles = this.particles.filter(p => p.life > 0);

    for (const ft of this.floatingTexts) {
      ft.y -= 32 * dt; ft.life -= dt;
    }
    this.floatingTexts = this.floatingTexts.filter(f => f.life > 0);

    for (const s of this.slashArcs) s.life -= dt;
    this.slashArcs = this.slashArcs.filter(s => s.life > 0);

    for (const r of this.rings) r.life -= dt;
    this.rings = this.rings.filter(r => r.life > 0);

    for (const l of this.lightningArcs) l.life -= dt;
    this.lightningArcs = this.lightningArcs.filter(l => l.life > 0);

    for (const a of this.afterimages) a.life -= dt;
    this.afterimages = this.afterimages.filter(a => a.life > 0);
  }

  // ===================== 64x64 PIXEL-CRISP CANVAS RENDERER =====================
  render() {
    const ctx = this.ctx;
    const W = this.canvas.width;
    const H = this.canvas.height;
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, W, H);

    const lp = this.localPlayer;
    if (!lp) return;

    const camX = Math.floor(lp.x - W / 2);
    const camY = Math.floor(lp.y - H / 2);

    ctx.save();
    ctx.translate(-camX, -camY);

    // 1. Visible Biome Ground Tiles
    const startTx = Math.max(0, Math.floor(camX / TILE_SIZE) - 1);
    const endTx = Math.min(WORLD_TILES - 1, Math.ceil((camX + W) / TILE_SIZE) + 1);
    const startTy = Math.max(0, Math.floor(camY / TILE_SIZE) - 1);
    const endTy = Math.min(WORLD_TILES - 1, Math.ceil((camY + H) / TILE_SIZE) + 1);
    const tileKeys = ['tile_grass', 'tile_forest', 'tile_mine', 'tile_ruin'];

    for (let ty = startTy; ty <= endTy; ty++) {
      for (let tx = startTx; tx <= endTx; tx++) {
        const b = this.world.tiles[ty * WORLD_TILES + tx];
        ctx.drawImage(getSprite(tileKeys[b]), tx * TILE_SIZE, ty * TILE_SIZE);
      }
    }

    // 2. Active Field Arrays & Building Aura Rings
    for (const arr of this.activeArrays) {
      ctx.save();
      ctx.strokeStyle = arr.color;
      ctx.fillStyle = arr.color + '22';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(arr.x, arr.y, arr.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = arr.color;
      ctx.font = 'bold 12px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`${arr.name} (${arr.life.toFixed(1)}s)`, arr.x, arr.y - arr.radius + 16);
      ctx.restore();
    }

    for (const b of this.buildings) {
      if (b.radius > 0) {
        ctx.save();
        ctx.strokeStyle = b.type === 'campfire' ? 'rgba(255,170,50,0.35)' : 'rgba(99,179,237,0.35)';
        ctx.setLineDash([6, 6]);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }

    // 3. [B] Building Placement Grid Preview (Green = Valid, Red = Invalid!)
    if (this.selectedBuildId) {
      const { tx, ty } = this.screenToTile(this.mouseX, this.mouseY);
      const check = canPlaceBuildingAtTile(tx, ty, this.selectedBuildId, lp, this);
      const gx = tx * TILE_SIZE;
      const gy = ty * TILE_SIZE;
      ctx.save();
      ctx.fillStyle = check.ok ? 'rgba(72, 187, 120, 0.42)' : 'rgba(245, 101, 101, 0.45)';
      ctx.strokeStyle = check.ok ? '#48BB78' : '#F56565';
      ctx.lineWidth = 3;
      ctx.fillRect(gx, gy, TILE_SIZE, TILE_SIZE);
      ctx.strokeRect(gx, gy, TILE_SIZE, TILE_SIZE);
      const bDef = BUILDING_MAP[this.selectedBuildId];
      if (bDef) {
        ctx.globalAlpha = 0.78;
        ctx.drawImage(getSprite(bDef.sprite), gx, gy);
      }
      ctx.globalAlpha = 1.0;
      ctx.fillStyle = check.ok ? '#9AE6B4' : '#FEB2B2';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(check.reason, gx + 32, gy - 6);
      ctx.restore();
    }

    // 4. Resource Nodes (with White Hit Flash & HP bar)
    for (const r of this.world.resources) {
      if (r.x < camX - 80 || r.x > camX + W + 80 || r.y < camY - 80 || r.y > camY + H + 80) continue;
      const spr = r.flashTimer > 0 ? getFlashSprite(r.sprite) : getSprite(r.sprite);
      ctx.drawImage(spr, Math.round(r.x - 32), Math.round(r.y - 32));
      if (r.hp < r.maxHp) {
        ctx.fillStyle = '#1A202C';
        ctx.fillRect(r.x - 20, r.y - 36, 40, 5);
        ctx.fillStyle = '#68D391';
        ctx.fillRect(r.x - 20, r.y - 36, 40 * (r.hp / r.maxHp), 5);
      }
    }

    // 5. Buildings, Traps, Inferno Embers, Tornadoes & Cagebirds Cage
    for (const emb of this.infernoEmbers) {
      ctx.fillStyle = '#FF4D36';
      ctx.beginPath();
      ctx.arc(emb.x, emb.y, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFF570';
      ctx.beginPath();
      ctx.arc(emb.x, emb.y, 4, 0, Math.PI * 2);
      ctx.fill();
    }
    for (const tor of this.tornadoes) {
      ctx.save();
      ctx.strokeStyle = '#55FF66';
      ctx.fillStyle = 'rgba(85, 255, 102, 0.14)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(tor.x, tor.y, tor.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    for (const p of this.players) {
      if (p.cageExpanding && p.cageRadius > 0) {
        ctx.save();
        ctx.strokeStyle = '#36D6FF';
        ctx.fillStyle = 'rgba(54, 214, 255, 0.12)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.cageRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    }
    for (const tr of this.traps) {
      ctx.fillStyle = tr.kind === 'explosive' ? '#FF4D36' : '#66FFFF';
      ctx.beginPath();
      ctx.arc(tr.x, tr.y, 10, 0, Math.PI * 2);
      ctx.fill();
    }
    for (const b of this.buildings) {
      const spr = b.flashTimer > 0 ? getFlashSprite(b.sprite) : getSprite(b.sprite);
      ctx.drawImage(spr, Math.round(b.x - 32), Math.round(b.y - 32));
      if (b.hp < b.maxHp) {
        ctx.fillStyle = '#1A202C';
        ctx.fillRect(b.x - 24, b.y - 38, 48, 5);
        ctx.fillStyle = '#ECC94B';
        ctx.fillRect(b.x - 24, b.y - 38, 48 * (b.hp / b.maxHp), 5);
      }
    }

    // 6. XP Gems
    for (const g of this.xpGems) {
      ctx.fillStyle = g.color;
      ctx.fillRect(Math.round(g.x - 5), Math.round(g.y - 5), 10, 10);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(Math.round(g.x - 2), Math.round(g.y - 2), 4, 4);
    }

    // 7. Dash Afterimages
    for (const af of this.afterimages) {
      ctx.save();
      ctx.globalAlpha = (af.life / 0.28) * 0.45;
      ctx.drawImage(getSprite(`player_${af.colorIdx}_0`), Math.round(af.x - 32), Math.round(af.y - 32));
      ctx.restore();
    }

    // 8. Monsters & Bosses (with Special Attack Flash, HP Bar, 6-Element Toughness Bars & Active Debuff Timers!)
    for (const m of this.monsters) {
      if (m.dead) continue;
      if (m.x < camX - 140 || m.x > camX + W + 140 || m.y < camY - 140 || m.y > camY + H + 140) continue;

      const sz = m.isBoss ? 96 : 64;
      const half = sz / 2;

      // Special Attack Flash Warning Ring (Signals F-Key Perfect Parry Window!)
      if (m.specialWindup > 0) {
        ctx.save();
        const pulse = 0.55 + 0.45 * Math.sin(performance.now() * 0.035);
        ctx.strokeStyle = `rgba(255, 215, 0, ${pulse})`;
        ctx.fillStyle = 'rgba(255, 77, 54, 0.24)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.radius + 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      if (m.effects.glowing > 0) {
        ctx.strokeStyle = '#FFF570';
        ctx.lineWidth = 2;
        ctx.strokeRect(m.x - half, m.y - half, sz, sz);
      }

      const spr = (m.flashTimer > 0 || (m.specialWindup > 0 && Math.floor(performance.now() / 70) % 2 === 0))
        ? getFlashSprite(m.sprite)
        : getSprite(m.sprite);
      ctx.drawImage(spr, Math.round(m.x - half), Math.round(m.y - half));

      // Monster HP Bar
      const bw = m.isBoss ? 110 : 52;
      const bx = Math.round(m.x - bw / 2);
      const by = Math.round(m.y - half - 18);
      ctx.fillStyle = 'rgba(12, 14, 22, 0.88)';
      ctx.fillRect(bx - 1, by - 1, bw + 2, 7);
      ctx.fillStyle = m.isBoss ? '#FF4D36' : '#E53E3E';
      ctx.fillRect(bx, by, bw * Math.max(0, m.hp / m.maxHp), 5);

      if (m.isBoss) {
        ctx.fillStyle = '#FFD700';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`${m.name} (${Math.ceil(m.hp)}/${m.maxHp})`, m.x, by - 6);
      }

      // MANDATORY UI: Monster 6-Element Affinity / Toughness Bars (怪物的元素韌性顯示 + 75% 反應線!)
      const segW = Math.floor(bw / 6);
      const ay = by + 7;
      ELEMENT_KEYS.forEach((ek, idx) => {
        const sx = bx + idx * segW;
        const effMax = getEffectiveMaxAffinity(m, ek);
        const cur = Math.max(0, Math.min(effMax, m.affinity[ek] ?? effMax));
        const ratio = cur / effMax;
        ctx.fillStyle = '#141722';
        ctx.fillRect(sx, ay, segW - 1, 4);
        ctx.fillStyle = ELEMENTS[ek].color;
        ctx.fillRect(sx, ay, Math.max(0, (segW - 1) * ratio), 4);
        // 75% reaction threshold tick mark for classical elements
        if (idx < 4 && ratio < 0.99) {
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(sx + Math.floor((segW - 1) * 0.75), ay, 1, 4);
        }
      });

      // MANDATORY UI: Active Effect Icons + Exact Countdown Duration on Monster!
      const activeTags = [];
      for (const [ek, metaTag] of Object.entries(EFFECT_LABELS)) {
        if ((m.effects[ek] || 0) > 0.05) {
          activeTags.push(`${metaTag.icon}${m.effects[ek].toFixed(1)}s`);
        }
      }
      if (activeTags.length > 0) {
        ctx.font = 'bold 10px monospace';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#FFF570';
        ctx.fillText(activeTags.slice(0, 3).join(' '), m.x, by - (m.isBoss ? 20 : 4));
      }
    }

    // 9. Summons & Decoys
    for (const s of this.summons) {
      ctx.drawImage(getSprite('summon_bee'), Math.round(s.x - 24), Math.round(s.y - 24), 48, 48);
    }
    for (const d of this.decoys) {
      ctx.save();
      ctx.globalAlpha = 0.55;
      ctx.drawImage(getSprite('player_3_0'), Math.round(d.x - 32), Math.round(d.y - 32));
      ctx.restore();
    }

    // 10. Players (1-5 Co-op Squad)
    for (const p of this.players) {
      this._renderPlayer(ctx, p);
    }

    // 11. Projectiles, Slash Arcs, Rings, Lightning Arcs, Particles & Floating Damage Numbers
    for (const pr of this.projectiles) {
      ctx.fillStyle = pr.color;
      ctx.beginPath();
      ctx.arc(pr.x, pr.y, pr.radius, 0, Math.PI * 2);
      ctx.fill();
      if (pr.isSpecialFlash) {
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    }

    for (const sa of this.slashArcs) {
      ctx.save();
      ctx.strokeStyle = sa.color;
      ctx.globalAlpha = sa.life / sa.maxLife;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(sa.x, sa.y, sa.radius * 0.78, sa.angle - 0.9, sa.angle + 0.9);
      ctx.stroke();
      ctx.restore();
    }

    for (const rg of this.rings) {
      const prog = 1 - rg.life / rg.maxLife;
      ctx.save();
      ctx.strokeStyle = rg.color;
      ctx.globalAlpha = rg.life / rg.maxLife;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(rg.x, rg.y, rg.maxRadius * prog, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    for (const la of this.lightningArcs) {
      ctx.save();
      ctx.strokeStyle = la.color;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(la.x1, la.y1);
      const mx = (la.x1 + la.x2) / 2 + (Math.random() - 0.5) * 26;
      const my = (la.y1 + la.y2) / 2 + (Math.random() - 0.5) * 26;
      ctx.lineTo(mx, my);
      ctx.lineTo(la.x2, la.y2);
      ctx.stroke();
      ctx.restore();
    }

    for (const pt of this.particles) {
      ctx.fillStyle = pt.color;
      ctx.fillRect(Math.round(pt.x), Math.round(pt.y), pt.size, pt.size);
    }

    for (const ft of this.floatingTexts) {
      ctx.save();
      ctx.globalAlpha = Math.min(1, ft.life / ft.maxLife + 0.2);
      ctx.font = ft.bold ? 'bold 15px sans-serif' : 'bold 12px monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#000000';
      ctx.fillText(ft.text, Math.round(ft.x) + 1, Math.round(ft.y) + 1);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, Math.round(ft.x), Math.round(ft.y));
      ctx.restore();
    }

    ctx.restore();

    // Render Minimap in Top-Right
    this._renderMinimap();
  }

  _renderPlayer(ctx, p) {
    ctx.save();
    if (p.downed) ctx.globalAlpha = 0.4;
    else if (p.computed?.invisible) ctx.globalAlpha = 0.46;

    // Glowing Taunt Halo
    if (p.computed?.selfGlowing && !p.downed) {
      ctx.strokeStyle = '#FFF570';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 28, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Shield Guard / Parry Aura
    if (p.shieldGuardTimer > 0) {
      ctx.strokeStyle = p.parryWindowTimer > 0 ? '#FFD700' : '#63B3ED';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 32, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Pegasus Mount
    if (p.effects?.pegasus_mount > 0) {
      ctx.drawImage(getSprite('mount_pegasus'), Math.round(p.x - 32), Math.round(p.y - 16));
    }

    const frame = Math.floor(p.walkAnim) % 2;
    ctx.drawImage(getSprite(`player_${p.colorIdx}_${frame}`), Math.round(p.x - 32), Math.round(p.y - 32));

    // Held Mainhand Weapon & Offhand Shield Sprite
    const wpn = p.computed?.mainWpn;
    if (wpn && !p.downed) {
      const aim = p === this.localPlayer ? this.getAimAngle(p) : 0;
      ctx.save();
      ctx.translate(p.x + Math.cos(aim) * 18, p.y + Math.sin(aim) * 18);
      ctx.rotate(aim + Math.PI / 4);
      ctx.drawImage(getSprite(wpn.sprite), -22, -22, 44, 44);
      ctx.restore();
    }
    const off = p.computed?.offWpn;
    if (off && !p.downed) {
      const shdSpr = off.id === 'bladed_shield' ? `shd_${p.bladedShieldElement || 'fire'}` : off.sprite;
      ctx.drawImage(getSprite(shdSpr), Math.round(p.x - 30), Math.round(p.y - 10), 34, 34);
    }

    // Orbiting Fireballs (Staff of Inferno)
    if ((p.orbitFireballs || 0) > 0) {
      for (let i = 0; i < p.orbitFireballs; i++) {
        const a = (p._orbitAng || 0) + (i * Math.PI * 2) / p.orbitFireballs;
        ctx.fillStyle = '#FF4D36';
        ctx.beginPath();
        ctx.arc(p.x + Math.cos(a) * 44, p.y + Math.sin(a) * 44, 7, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Bow Charge Bar
    if (p === this.localPlayer && p.bowCharge > 0.05 && wpn?.category === 'bow') {
      const req = (wpn.stats.loadTime || 1.2) * (p.computed?.loadTimeMult || 1);
      const pct = Math.min(1, p.bowCharge / Math.max(0.25, req));
      ctx.fillStyle = '#1A202C';
      ctx.fillRect(p.x - 24, p.y + 30, 48, 6);
      ctx.fillStyle = pct >= 0.99 ? '#FFD700' : '#63B3ED';
      ctx.fillRect(p.x - 24, p.y + 30, 48 * pct, 6);
    }

    // Teammate Nameplate
    if (p !== this.localPlayer || p.downed) {
      ctx.fillStyle = p.downed ? '#FC8181' : '#EDF2F7';
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(p.downed ? `${p.name} [倒地救援中 ${(p.reviveProgress || 0).toFixed(0)}/10]` : p.name, p.x, p.y - 36);
    }

    ctx.restore();
  }

  _renderMinimap() {
    const mctx = this.mctx;
    const mw = this.minimapCanvas.width;
    const mh = this.minimapCanvas.height;
    mctx.clearRect(0, 0, mw, mh);

    // Biome rings background
    mctx.fillStyle = '#20192b'; // Ruin outer
    mctx.fillRect(0, 0, mw, mh);
    const cx = mw / 2, cy = mh / 2;
    const scale = mw / WORLD_PX;

    mctx.fillStyle = '#3a3842';
    mctx.beginPath(); mctx.arc(cx, cy, 42 * TILE_SIZE * scale, 0, Math.PI * 2); mctx.fill();
    mctx.fillStyle = '#1e3d2b';
    mctx.beginPath(); mctx.arc(cx, cy, 27 * TILE_SIZE * scale, 0, Math.PI * 2); mctx.fill();
    mctx.fillStyle = '#2e5736';
    mctx.beginPath(); mctx.arc(cx, cy, 14 * TILE_SIZE * scale, 0, Math.PI * 2); mctx.fill();

    // Crystal veins on minimap
    for (const r of this.world.resources) {
      if (r.kind.startsWith('crystal_')) {
        const ek = r.kind.replace('crystal_', '');
        mctx.fillStyle = ELEMENTS[ek]?.color || '#FFF';
        mctx.fillRect(r.x * scale - 1, r.y * scale - 1, 2, 2);
      }
    }

    // Buildings
    for (const b of this.buildings) {
      mctx.fillStyle = '#68D391';
      mctx.fillRect(b.x * scale - 2, b.y * scale - 2, 4, 4);
    }

    // Monsters & Bosses
    for (const m of this.monsters) {
      if (m.dead) continue;
      if (m.isBoss) {
        mctx.fillStyle = '#FFD700';
        mctx.fillRect(m.x * scale - 3, m.y * scale - 3, 7, 7);
      } else {
        mctx.fillStyle = '#FC8181';
        mctx.fillRect(m.x * scale - 1, m.y * scale - 1, 2, 2);
      }
    }

    // Co-op Players
    for (const p of this.players) {
      mctx.fillStyle = p === this.localPlayer ? '#FFFFFF' : '#63B3ED';
      mctx.beginPath();
      mctx.arc(p.x * scale, p.y * scale, p === this.localPlayer ? 3.5 : 2.5, 0, Math.PI * 2);
      mctx.fill();
    }
  }
}



__exports.DevasGameEngine = DevasGameEngine;
__exports.EFFECT_LABELS = EFFECT_LABELS;
  };

  // ==================== MODULE: ./graphics/pixelArt.js ====================
  __factories["./graphics/pixelArt.js"] = function(__exports, __require) {
// Procedural 64x64 Retro Pixel Art Offscreen Renderer (imageSmoothingEnabled = false)
const { ELEMENTS } = __require("./constants.js");

const spriteCache = new Map();
const flashCache = new Map();

function createCanvas(size = 64) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  return { c, ctx };
}

// Draw logical pixels on a 32x32 grid scaled 2x -> crisp 64x64 retro pixel art
function p(ctx, x, y, w, h, color, scale = 2) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.floor(x) * scale, Math.floor(y) * scale, Math.ceil(w) * scale, Math.ceil(h) * scale);
}

function outline32(sourceCanvas) {
  const size = sourceCanvas.width;
  const { c, ctx } = createCanvas(size);
  const sctx = sourceCanvas.getContext('2d');
  const img = sctx.getImageData(0, 0, size, size);
  const d = img.data;
  ctx.fillStyle = '#121019';
  const step = 2;
  for (let y = 0; y < size; y += step) {
    for (let x = 0; x < size; x += step) {
      const a = d[(y * size + x) * 4 + 3];
      if (a > 0) continue;
      const neighbors = [
        [x - step, y], [x + step, y], [x, y - step], [x, y + step]
      ];
      for (const [nx, ny] of neighbors) {
        if (nx >= 0 && nx < size && ny >= 0 && ny < size) {
          if (d[(ny * size + nx) * 4 + 3] > 128) {
            ctx.fillRect(x, y, step, step);
            break;
          }
        }
      }
    }
  }
  ctx.drawImage(sourceCanvas, 0, 0);
  return c;
}

function makeWhiteFlash(sourceCanvas) {
  const { c, ctx } = createCanvas(sourceCanvas.width);
  ctx.drawImage(sourceCanvas, 0, 0);
  ctx.globalCompositeOperation = 'source-in';
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.globalCompositeOperation = 'source-over';
  return c;
}

function registerSprite(key, drawFn, size = 64, withOutline = true) {
  const { c, ctx } = createCanvas(size);
  drawFn(ctx);
  const finalCanvas = withOutline ? outline32(c) : c;
  spriteCache.set(key, finalCanvas);
  flashCache.set(key, makeWhiteFlash(finalCanvas));
  return finalCanvas;
}

function getSprite(key) {
  return spriteCache.get(key) || spriteCache.get('slime_water');
}

function getFlashSprite(key) {
  return flashCache.get(key) || getSprite(key);
}

function initAllPixelSprites() {
  if (spriteCache.size > 0) return;

  // 1. BIOME TILES (64x64 seamless retro pixel ground)
  const biomes = [
    { key: 'tile_grass',  base: '#2e5736', alt1: '#36663f', alt2: '#25472c', accent: '#68b85d' },
    { key: 'tile_forest', base: '#1e3d2b', alt1: '#254a35', alt2: '#173021', accent: '#3e7a52' },
    { key: 'tile_mine',   base: '#3a3842', alt1: '#45434f', alt2: '#2e2c36', accent: '#626073' },
    { key: 'tile_ruin',   base: '#2a2238', alt1: '#352b47', alt2: '#20192b', accent: '#6e529c' }
  ];
  for (const b of biomes) {
    registerSprite(b.key, (ctx) => {
      p(ctx, 0, 0, 32, 32, b.base);
      const pts = [[3,4],[12,7],[24,3],[7,18],[19,15],[28,22],[5,28],[16,27],[25,11]];
      pts.forEach(([x, y], i) => {
        p(ctx, x, y, 3, 2, i % 2 === 0 ? b.alt1 : b.alt2);
      });
      p(ctx, 9, 11, 1, 2, b.accent);
      p(ctx, 22, 24, 2, 1, b.accent);
      if (b.key === 'tile_ruin') {
        // Subtle ancient rune tile border
        p(ctx, 0, 0, 32, 1, '#3b3050');
        p(ctx, 0, 0, 1, 32, '#3b3050');
        p(ctx, 15, 15, 2, 2, '#513c78');
      }
    }, 64, false);
  }

  // 2. PLAYER SPRITES (5 co-op color palettes, 2 walk frames each)
  const playerColors = [
    { id: 0, cape: '#2b6cb0', trim: '#63b3ed', hair: '#ecc94b' },
    { id: 1, cape: '#c53030', trim: '#fc8181', hair: '#edf2f7' },
    { id: 2, cape: '#2f855a', trim: '#68d391', hair: '#fbd38d' },
    { id: 3, cape: '#805ad5', trim: '#b794f4', hair: '#feb2b2' },
    { id: 4, cape: '#d69e2e', trim: '#f6e05e', hair: '#4fd1c5' }
  ];
  for (const pc of playerColors) {
    for (let frame = 0; frame < 2; frame++) {
      registerSprite(`player_${pc.id}_${frame}`, (ctx) => {
        const bob = frame === 1 ? 1 : 0;
        // Shadow
        p(ctx, 10, 27, 12, 3, 'rgba(0,0,0,0.35)');
        // Cape
        p(ctx, 9, 13 + bob, 14, 11, pc.cape);
        p(ctx, 10, 23 + bob, 12, 2, pc.trim);
        // Boots
        p(ctx, 11, 24 + (frame === 0 ? 0 : -1), 4, 4, '#4a3525');
        p(ctx, 17, 24 + (frame === 1 ? 0 : -1), 4, 4, '#4a3525');
        // Tunic / Armor chest
        p(ctx, 11, 13 + bob, 10, 10, '#4a5568');
        p(ctx, 13, 14 + bob, 6, 7, '#a0aec0');
        p(ctx, 12, 20 + bob, 8, 2, '#744210'); // belt
        p(ctx, 15, 20 + bob, 2, 2, '#ecc94b'); // buckle
        // Head & Face
        p(ctx, 11, 5 + bob, 10, 9, '#fbd38d');
        p(ctx, 10, 4 + bob, 12, 4, pc.hair);
        p(ctx, 10, 6 + bob, 2, 5, pc.hair);
        p(ctx, 20, 6 + bob, 2, 5, pc.hair);
        // Eyes
        p(ctx, 13, 9 + bob, 2, 2, '#1a202c');
        p(ctx, 18, 9 + bob, 2, 2, '#1a202c');
      });
    }
  }

  // Knight Horse mount for Pegasus
  registerSprite('mount_pegasus', (ctx) => {
    p(ctx, 6, 16, 20, 8, '#f7fafc');
    p(ctx, 21, 9, 6, 9, '#edf2f7');
    p(ctx, 24, 8, 5, 4, '#e2e8f0');
    p(ctx, 12, 14, 9, 4, '#ecc94b'); // golden saddle
    p(ctx, 8, 24, 3, 5, '#cbd5e0');
    p(ctx, 21, 24, 3, 5, '#cbd5e0');
    p(ctx, 11, 11, 7, 5, '#fff570'); // light wing
  });

  // Hive Bee summon
  registerSprite('summon_bee', (ctx) => {
    p(ctx, 12, 13, 8, 6, '#ecc94b');
    p(ctx, 14, 13, 2, 6, '#1a202c');
    p(ctx, 18, 13, 2, 6, '#1a202c');
    p(ctx, 13, 9, 5, 4, '#bee3f8');
  });

  // 3. WEAPON & SHIELD SPRITES (drawn near player hand & UI icons)
  const weaponVisuals = [
    { key: 'wpn_sword', blade: '#cbd5e0', edge: '#ffffff', hilt: '#ecc94b', type: 'sword' },
    { key: 'wpn_sword_fire', blade: '#ff4d36', edge: '#ffd166', hilt: '#9b2c2c', type: 'sword' },
    { key: 'wpn_sword_earth', blade: '#68d391', edge: '#c6f6d5', hilt: '#744210', type: 'sword' },
    { key: 'wpn_sword_water', blade: '#36d6ff', edge: '#e6fffa', hilt: '#2b6cb0', type: 'sword' },
    { key: 'wpn_sword_gold', blade: '#fff570', edge: '#ffffff', hilt: '#d69e2e', type: 'sword' },
    { key: 'wpn_odachi', blade: '#e2e8f0', edge: '#ffffff', hilt: '#742a2a', type: 'odachi' },
    { key: 'wpn_odachi_wood', blade: '#b7791f', edge: '#d69e2e', hilt: '#5f370e', type: 'odachi' },
    { key: 'wpn_odachi_ice', blade: '#63b3ed', edge: '#ebf8ff', hilt: '#2c5282', type: 'odachi' },
    { key: 'wpn_odachi_fire', blade: '#f56565', edge: '#fefcbf', hilt: '#742a2a', type: 'odachi' },
    { key: 'wpn_odachi_poison', blade: '#68d391', edge: '#9ae6b4', hilt: '#22543d', type: 'odachi' },
    { key: 'wpn_odachi_wind', blade: '#4fd1c5', edge: '#e6fffa', hilt: '#234e52', type: 'odachi' },
    { key: 'wpn_odachi_muramasa', blade: '#9b4dff', edge: '#fc8181', hilt: '#1a202c', type: 'odachi' },
    { key: 'wpn_dagger', blade: '#a0aec0', edge: '#edf2f7', hilt: '#4a5568', type: 'dagger' },
    { key: 'wpn_dagger_water', blade: '#36d6ff', edge: '#ffffff', hilt: '#2b6cb0', type: 'dagger' },
    { key: 'wpn_dagger_fire', blade: '#ff4d36', edge: '#fbd38d', hilt: '#742a2a', type: 'dagger' },
    { key: 'wpn_dagger_dark', blade: '#805ad5', edge: '#d6bcfa', hilt: '#1a202c', type: 'dagger' },
    { key: 'wpn_dagger_earth', blade: '#ba6630', edge: '#68d391', hilt: '#276749', type: 'dagger' },
    { key: 'wpn_greatsword', blade: '#718096', edge: '#e2e8f0', hilt: '#d69e2e', type: 'greatsword' },
    { key: 'wpn_greatsword_utu', blade: '#ff4d36', edge: '#fff570', hilt: '#ecc94b', type: 'greatsword' },
    { key: 'wpn_mace', blade: '#718096', edge: '#cbd5e0', hilt: '#744210', type: 'mace' },
    { key: 'wpn_bat', blade: '#c28b4e', edge: '#ecc94b', hilt: '#744210', type: 'mace' },
    { key: 'wpn_scythe', blade: '#9b4dff', edge: '#fff570', hilt: '#2d3748', type: 'scythe' },
    { key: 'wpn_bow', blade: '#b7791f', edge: '#edf2f7', hilt: '#744210', type: 'bow' },
    { key: 'wpn_bow_wind', blade: '#48bb78', edge: '#c6f6d5', hilt: '#276749', type: 'bow' },
    { key: 'wpn_bow_dark', blade: '#805ad5', edge: '#e9d8fd', hilt: '#322659', type: 'bow' },
    { key: 'wpn_bow_mythic', blade: '#cc1111', edge: '#ff6b6b', hilt: '#1a202c', type: 'bow' },
    { key: 'wpn_wand', blade: '#9f7aea', edge: '#ffffff', hilt: '#744210', type: 'wand' },
    { key: 'wpn_wand_fire', blade: '#ff4d36', edge: '#fff570', hilt: '#742a2a', type: 'wand' },
    { key: 'wpn_wand_water', blade: '#36d6ff', edge: '#ffffff', hilt: '#2a4365', type: 'wand' },
    { key: 'wpn_wand_wind', blade: '#55ff66', edge: '#ffffff', hilt: '#22543d', type: 'wand' },
    { key: 'wpn_wand_earth', blade: '#ba6630', edge: '#fbd38d', hilt: '#5f370e', type: 'wand' },
    { key: 'wpn_wand_light', blade: '#fff570', edge: '#ffffff', hilt: '#b7791f', type: 'wand' },
    { key: 'wpn_wand_dark', blade: '#9b4dff', edge: '#e9d8fd', hilt: '#2d3748', type: 'wand' },
    { key: 'wpn_wand_rainbow', blade: '#f687b3', edge: '#63b3ed', hilt: '#ecc94b', type: 'wand' }
  ];

  for (const w of weaponVisuals) {
    registerSprite(w.key, (ctx) => {
      if (w.type === 'sword') {
        p(ctx, 8, 22, 4, 4, w.hilt);
        p(ctx, 10, 18, 6, 3, w.hilt);
        for (let i = 0; i < 12; i++) {
          p(ctx, 13 + i, 17 - i, 3, 3, w.blade);
          p(ctx, 13 + i, 16 - i, 1, 1, w.edge);
        }
      } else if (w.type === 'odachi') {
        p(ctx, 6, 24, 5, 3, w.hilt);
        for (let i = 0; i < 16; i++) {
          p(ctx, 10 + i, 22 - i, 2, 2, w.blade);
          p(ctx, 10 + i, 21 - i, 1, 1, w.edge);
        }
      } else if (w.type === 'dagger') {
        p(ctx, 11, 20, 4, 3, w.hilt);
        for (let i = 0; i < 8; i++) {
          p(ctx, 14 + i, 18 - i, 2, 2, w.blade);
        }
      } else if (w.type === 'greatsword') {
        p(ctx, 6, 24, 5, 4, w.hilt);
        p(ctx, 9, 19, 8, 3, w.hilt);
        for (let i = 0; i < 14; i++) {
          p(ctx, 12 + i, 18 - i, 5, 5, w.blade);
          p(ctx, 13 + i, 17 - i, 2, 2, w.edge);
        }
      } else if (w.type === 'mace') {
        for (let i = 0; i < 11; i++) p(ctx, 8 + i, 23 - i, 2, 2, w.hilt);
        p(ctx, 17, 7, 8, 8, w.blade);
        p(ctx, 19, 9, 4, 4, w.edge);
      } else if (w.type === 'scythe') {
        for (let i = 0; i < 16; i++) p(ctx, 8 + i, 25 - i, 2, 2, w.hilt);
        p(ctx, 15, 6, 11, 4, w.blade);
        p(ctx, 23, 9, 4, 6, w.edge);
      } else if (w.type === 'bow') {
        p(ctx, 11, 6, 3, 20, '#e2e8f0'); // bowstring
        p(ctx, 14, 6, 5, 3, w.blade);
        p(ctx, 18, 9, 4, 14, w.blade);
        p(ctx, 14, 23, 5, 3, w.blade);
        p(ctx, 20, 12, 2, 8, w.edge);
      } else if (w.type === 'wand') {
        for (let i = 0; i < 13; i++) p(ctx, 8 + i, 24 - i, 2, 2, w.hilt);
        p(ctx, 19, 7, 6, 6, w.blade);
        p(ctx, 21, 9, 2, 2, w.edge);
      }
    });
  }

  // Shields
  const shieldColors = [
    { key: 'shd_wood', main: '#b7791f', rim: '#744210' },
    { key: 'shd_iron', main: '#a0aec0', rim: '#edf2f7' },
    { key: 'shd_heavy', main: '#4a5568', rim: '#cbd5e0' },
    { key: 'shd_plasma', main: '#fff570', rim: '#63b3ed' },
    { key: 'shd_fire', main: '#ff4d36', rim: '#fbd38d' },
    { key: 'shd_water', main: '#36d6ff', rim: '#ebf8ff' },
    { key: 'shd_wind', main: '#55ff66', rim: '#c6f6d5' },
    { key: 'shd_earth', main: '#ba6630', rim: '#ecc94b' }
  ];
  for (const s of shieldColors) {
    registerSprite(s.key, (ctx) => {
      p(ctx, 10, 7, 12, 14, s.rim);
      p(ctx, 12, 9, 8, 10, s.main);
      p(ctx, 12, 21, 8, 4, s.rim);
      p(ctx, 14, 21, 4, 3, s.main);
    });
  }

  // 4. RESOURCE NODES (Trees, Rocks, Iron, 6 Elemental Crystals)
  registerSprite('res_tree_oak', (ctx) => {
    p(ctx, 13, 20, 6, 9, '#744210');
    p(ctx, 7, 7, 18, 14, '#2f855a');
    p(ctx, 10, 4, 12, 12, '#48bb78');
    p(ctx, 12, 6, 5, 4, '#9ae6b4');
  });
  registerSprite('res_tree_mist', (ctx) => {
    p(ctx, 14, 19, 4, 10, '#553c9a');
    p(ctx, 8, 6, 16, 15, '#2c7a7b');
    p(ctx, 11, 3, 10, 10, '#4fd1c5');
  });
  registerSprite('res_stone', (ctx) => {
    p(ctx, 6, 14, 20, 13, '#718096');
    p(ctx, 9, 10, 14, 12, '#a0aec0');
    p(ctx, 11, 11, 6, 4, '#cbd5e0');
  });
  registerSprite('res_iron', (ctx) => {
    p(ctx, 6, 13, 20, 14, '#4a5568');
    p(ctx, 9, 10, 14, 12, '#718096');
    p(ctx, 10, 14, 4, 3, '#edf2f7');
    p(ctx, 17, 12, 4, 4, '#fbd38d');
    p(ctx, 14, 20, 5, 3, '#edf2f7');
  });
  for (const [ek, el] of Object.entries(ELEMENTS)) {
    registerSprite(`res_crystal_${ek}`, (ctx) => {
      p(ctx, 7, 22, 18, 6, '#4a5568');
      // 3 jagged glowing crystal shards
      p(ctx, 13, 5, 6, 19, el.color);
      p(ctx, 8, 11, 5, 13, el.color);
      p(ctx, 19, 10, 5, 14, el.color);
      p(ctx, 14, 7, 2, 10, '#ffffff');
      p(ctx, 9, 13, 2, 6, '#ffffff');
    });
  }

  // 5. BUILDINGS ([B] Menu)
  registerSprite('bld_campfire', (ctx) => {
    p(ctx, 8, 22, 16, 4, '#744210');
    p(ctx, 10, 20, 12, 6, '#975a16');
    p(ctx, 11, 10, 10, 11, '#ff4d36');
    p(ctx, 13, 13, 6, 8, '#ecc94b');
    p(ctx, 15, 15, 2, 5, '#ffffff');
  });
  registerSprite('bld_forge', (ctx) => {
    p(ctx, 6, 18, 20, 10, '#2d3748');
    p(ctx, 8, 13, 16, 6, '#718096');
    p(ctx, 10, 11, 12, 3, '#cbd5e0');
    p(ctx, 13, 5, 6, 6, '#36d6ff'); // arcane crystal hovering
  });
  registerSprite('bld_fence', (ctx) => {
    p(ctx, 4, 8, 5, 20, '#975a16');
    p(ctx, 23, 8, 5, 20, '#975a16');
    p(ctx, 2, 12, 28, 4, '#b7791f');
    p(ctx, 2, 20, 28, 4, '#b7791f');
  });
  registerSprite('bld_wall', (ctx) => {
    p(ctx, 3, 7, 26, 21, '#4a5568');
    p(ctx, 5, 9, 10, 7, '#a0aec0');
    p(ctx, 17, 9, 10, 7, '#718096');
    p(ctx, 5, 18, 22, 7, '#718096');
    p(ctx, 13, 13, 6, 6, '#63b3ed');
  });
  registerSprite('bld_arrow_turret', (ctx) => {
    p(ctx, 8, 16, 16, 12, '#744210');
    p(ctx, 10, 10, 12, 8, '#b7791f');
    p(ctx, 6, 8, 20, 4, '#cbd5e0'); // crossbow arms
    p(ctx, 15, 4, 2, 10, '#ecc94b');
  });
  for (const ek of ['fire', 'water', 'wind', 'earth']) {
    const col = ELEMENTS[ek].color;
    registerSprite(`bld_tower_${ek}`, (ctx) => {
      p(ctx, 9, 18, 14, 10, '#2d3748');
      p(ctx, 11, 12, 10, 8, '#4a5568');
      p(ctx, 11, 4, 10, 10, col);
      p(ctx, 14, 6, 4, 5, '#ffffff');
    });
  }
  registerSprite('bld_totem', (ctx) => {
    p(ctx, 11, 8, 10, 20, '#805ad5');
    p(ctx, 7, 11, 18, 5, '#ecc94b');
    p(ctx, 13, 4, 6, 6, '#63b3ed');
  });
  registerSprite('bld_drill', (ctx) => {
    p(ctx, 7, 8, 18, 14, '#d69e2e');
    p(ctx, 10, 10, 12, 8, '#2d3748');
    p(ctx, 12, 22, 8, 7, '#cbd5e0'); // drill bit
    p(ctx, 14, 25, 4, 4, '#ffffff');
  });
  registerSprite('bld_altar', (ctx) => {
    p(ctx, 5, 20, 22, 8, '#2d3748');
    p(ctx, 8, 14, 16, 7, '#553c9a');
    p(ctx, 12, 5, 8, 9, '#cc1111');
    p(ctx, 14, 7, 4, 4, '#fff570');
  });

  // 6. MONSTERS (64x64)
  const slimes = [
    { key: 'slime_water', c1: '#36d6ff', c2: '#ebf8ff' },
    { key: 'slime_earth', c1: '#68d391', c2: '#c6f6d5' },
    { key: 'slime_fire',  c1: '#ff4d36', c2: '#fbd38d' }
  ];
  for (const s of slimes) {
    registerSprite(s.key, (ctx) => {
      p(ctx, 7, 14, 18, 12, s.c1);
      p(ctx, 10, 11, 12, 4, s.c1);
      p(ctx, 10, 13, 5, 3, s.c2);
      p(ctx, 11, 18, 3, 3, '#1a202c');
      p(ctx, 18, 18, 3, 3, '#1a202c');
    });
  }
  registerSprite('mob_goblin', (ctx) => {
    p(ctx, 10, 14, 12, 11, '#744210');
    p(ctx, 9, 6, 14, 9, '#48bb78');
    p(ctx, 5, 8, 4, 3, '#48bb78'); // ears
    p(ctx, 23, 8, 4, 3, '#48bb78');
    p(ctx, 12, 9, 2, 2, '#e53e3e');
    p(ctx, 18, 9, 2, 2, '#e53e3e');
    p(ctx, 22, 12, 4, 10, '#a0aec0'); // club/blade
  });
  registerSprite('mob_wind_sprite', (ctx) => {
    p(ctx, 9, 8, 14, 14, '#55ff66');
    p(ctx, 5, 11, 22, 6, '#9ae6b4');
    p(ctx, 12, 12, 3, 3, '#1a202c');
    p(ctx, 17, 12, 3, 3, '#1a202c');
  });
  registerSprite('mob_skeleton_mage', (ctx) => {
    p(ctx, 9, 13, 14, 14, '#553c9a');
    p(ctx, 11, 5, 10, 9, '#edf2f7');
    p(ctx, 13, 8, 2, 2, '#9b4dff');
    p(ctx, 17, 8, 2, 2, '#9b4dff');
    p(ctx, 24, 6, 3, 20, '#805ad5');
    p(ctx, 23, 4, 5, 5, '#ff4d36');
  });
  registerSprite('mob_golem', (ctx) => {
    p(ctx, 6, 8, 20, 18, '#718096');
    p(ctx, 4, 11, 5, 13, '#4a5568');
    p(ctx, 23, 11, 5, 13, '#4a5568');
    p(ctx, 11, 11, 4, 3, '#ba6630');
    p(ctx, 17, 11, 4, 3, '#ba6630');
    p(ctx, 13, 16, 6, 6, '#ecc94b');
  });
  registerSprite('mob_lux_sentinel', (ctx) => {
    p(ctx, 9, 7, 14, 19, '#ecc94b');
    p(ctx, 5, 9, 22, 6, '#fff570');
    p(ctx, 13, 11, 6, 6, '#ffffff');
  });
  registerSprite('mob_void_wraith', (ctx) => {
    p(ctx, 8, 6, 16, 20, '#322659');
    p(ctx, 10, 9, 12, 14, '#805ad5');
    p(ctx, 12, 11, 3, 3, '#ff4d36');
    p(ctx, 17, 11, 3, 3, '#ff4d36');
  });

  // 7. BOSSES (96x96 = 32x32 logical grid at scale 3)
  registerSprite('boss_colossus', (ctx) => {
    p(ctx, 5, 6, 22, 22, '#4a5568', 3);
    p(ctx, 2, 9, 6, 16, '#2d3748', 3);
    p(ctx, 24, 9, 6, 16, '#2d3748', 3);
    p(ctx, 10, 4, 12, 6, '#ff4d36', 3); // crystal crown
    p(ctx, 10, 12, 4, 3, '#fff570', 3);
    p(ctx, 18, 12, 4, 3, '#fff570', 3);
    p(ctx, 12, 18, 8, 7, '#36d6ff', 3); // core
  }, 96, true);

  registerSprite('boss_selene', (ctx) => {
    p(ctx, 8, 8, 16, 20, '#2a4365', 3);
    p(ctx, 5, 10, 22, 10, '#36d6ff', 3);
    p(ctx, 11, 4, 10, 8, '#ebf8ff', 3);
    p(ctx, 12, 8, 3, 2, '#9b4dff', 3);
    p(ctx, 17, 8, 3, 2, '#9b4dff', 3);
    p(ctx, 7, 2, 18, 3, '#fff570', 3); // crescent halo
  }, 96, true);

  registerSprite('boss_destroyer_dragon', (ctx) => {
    p(ctx, 2, 8, 28, 12, '#742a2a', 3); // wings
    p(ctx, 9, 7, 14, 20, '#1a202c', 3); // body
    p(ctx, 11, 3, 10, 8, '#cc1111', 3); // head
    p(ctx, 9, 1, 3, 4, '#ecc94b', 3);   // horns
    p(ctx, 20, 1, 3, 4, '#ecc94b', 3);
    p(ctx, 12, 6, 3, 2, '#fff570', 3);
    p(ctx, 17, 6, 3, 2, '#fff570', 3);
    p(ctx, 13, 13, 6, 8, '#ff4d36', 3); // mythic core
  }, 96, true);
}

__exports.getSprite = getSprite;
__exports.getFlashSprite = getFlashSprite;
__exports.initAllPixelSprites = initAllPixelSprites;
  };

  // ==================== MODULE: ./main.js ====================
  __factories["./main.js"] = function(__exports, __require) {
// Entry Point: Devas Web Chronicles (HoloCure-style Survival Roguelike + Crystal Forging + Tactical Building + 1-5P Co-op)
const { initAllPixelSprites } = __require("./graphics/pixelArt.js");
const { loadMetaSave } = __require("./systems/metaSaveSystem.js");
const { CoopNetworkManager } = __require("./net/multiplayer.js");
const { DevasUIController } = __require("./ui/hudAndMenus.js");
const { DevasGameEngine } = __require("./game.js");

function boot() {
  initAllPixelSprites();

  const canvas = document.getElementById('game-canvas');
  const minimapCanvas = document.getElementById('minimap-canvas');

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
  };
  window.addEventListener('resize', resize);
  resize();

  const meta = loadMetaSave();
  const net = new CoopNetworkManager();
  net.localName = meta.playerName;

  let engine = null;
  const ui = new DevasUIController(meta, net, (runOpts) => {
    engine.startNewRun(runOpts);
  });

  engine = new DevasGameEngine(canvas, minimapCanvas, meta, net, {
    updateHud: (g) => ui.updateHud(g),
    togglePanel: (name) => ui.togglePanel(name),
    closeAllPanels: () => ui.closeAllPanels(),
    showLevelUpModal: (cards, lv) => ui.showLevelUpModal(cards, lv),
    showSettlementScreen: (sum) => ui.showSettlementScreen(sum),
    showToast: (msg) => ui.showToast(msg),
    isCapturingKeybind: (ev) => ui.isCapturingKeybind(ev),
    onHostStartRun: (seed) => ui._enterRunWithSeed(seed)
  });

  ui.attachGame(engine);
  window.__DEVAS_GAME__ = engine;
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}

/* =========================================================================================
 * 📋 第二階段擴充建議清單 (Phase 2 Expansion Roadmap)
 * =========================================================================================
 * 1. 【原版職業預設套件與天賦樹 (Devas 6 Classes Integration)】
 *    - 導入原版六大職業（Fallen Saint 墮聖、Knight 騎士、Hunter 獵人、Vagabond 浪人、Professor 教授、Black Wizard 黑魔導）
 *      作為快速一鍵配裝模板與專屬外觀披風解鎖。
 * 2. 【Devas Survival 原版八木種鍛造前傳支線】
 *    - 整合 %addon.devas_survival 早期工藝樹（樹皮、木柄、燧石鑿刀，以及橡木/樺木/杉木/櫻花木等八種木材色調變體武器）。
 * 3. 【多階段史詩遺跡副本與新神話武器】
 *    - 為四大生態域增設專屬地形機關（沙漠流沙、大宅迷宮、海島潮汐，致敬原版 Hill / Desert / Mansion / Island / Meki 地圖），
 *      並設計對應多階段形態轉換的團隊機制型首領。
 * 4. 【進階建築自動化與元素連鎖陣地】
 *    - 新增「魔晶傳送帶」、「元素增幅稜鏡塔（折射法杖光束）」與「隨身碟藍圖一鍵建造（致敬原版 USB 系統）」。
 * 5. 【權威伺服器同步與雲端存檔匯出/匯入】
 *    - 將 server.mjs 升級為完整伺服器端怪物權威模擬、房間列表大廳，並支援將局外存檔匯出為加密「Devas USB 配置碼」跨裝置分享。
 * 6. 【程序化 WebAudio 復古晶片音效與粒子等級設定】
 *    - 使用 Web Audio API 合成拉弓滿蓄清脆鐘聲（還原原版 Bell Chime）、完美格擋金屬鏗鏘聲與元素反應爆鳴音效，
 *      並實作原版 Particle Level 1~5 特效密度調節。
 * ========================================================================================= */


  };

  // ==================== MODULE: ./net/multiplayer.js ====================
  __factories["./net/multiplayer.js"] = function(__exports, __require) {
// 1-5 Player Real-Time Co-op Networking (WebSocket Room Client + BroadcastChannel Local Multi-Tab Fallback)
const { MAX_PLAYERS } = __require("./constants.js");

class CoopNetworkManager {
  constructor() {
    this.roomCode = '';
    this.playerId = 'p_' + Math.random().toString(36).slice(2, 9);
    this.isHost = true;
    this.connected = false;
    this.mode = 'solo'; // 'solo' | 'ws' | 'local_tabs'
    this.ws = null;
    this.bc = null;
    this.peers = new Map(); // id -> { id, name, colorIdx, x, y, hp, maxHp, downed, loadout }
    this.onEvent = null;
    this.onRosterChange = null;
  }

  disconnect() {
    if (this.ws) {
      try { this.ws.close(); } catch {}
      this.ws = null;
    }
    if (this.bc) {
      try { this.bc.close(); } catch {}
      this.bc = null;
    }
    this.peers.clear();
    this.connected = false;
    this.mode = 'solo';
    this.isHost = true;
  }

  connectRoom(roomCode, playerName, asHost = true, onStatus) {
    this.disconnect();
    this.roomCode = (roomCode || 'DEVAS1').toUpperCase().slice(0, 8);
    this.isHost = asHost;

    // Try WebSocket server if served over http/https; automatically fall back to BroadcastChannel!
    if (location.protocol.startsWith('http')) {
      const wsProto = location.protocol === 'https:' ? 'wss:' : 'ws:';
      const url = `${wsProto}//${location.host}/ws`;
      try {
        const ws = new WebSocket(url);
        let opened = false;
        const fallbackTimer = setTimeout(() => {
          if (!opened) {
            try { ws.close(); } catch {}
            this._connectBroadcastFallback(playerName, onStatus);
          }
        }, 1200);

        ws.onopen = () => {
          opened = true;
          clearTimeout(fallbackTimer);
          this.ws = ws;
          this.connected = true;
          this.mode = 'ws';
          ws.send(JSON.stringify({
            type: 'join_room',
            room: this.roomCode,
            playerId: this.playerId,
            name: playerName,
            wantHost: asHost
          }));
          onStatus?.(`已連線至五人連線伺服器 (房間: ${this.roomCode})`);
        };
        ws.onmessage = (ev) => {
          try {
            const msg = JSON.parse(ev.data);
            this._handleMessage(msg, onStatus);
          } catch {}
        };
        ws.onerror = () => {
          if (!opened) {
            clearTimeout(fallbackTimer);
            this._connectBroadcastFallback(playerName, onStatus);
          }
        };
        ws.onclose = () => {
          if (this.mode === 'ws') {
            this.connected = false;
            onStatus?.('與連線伺服器斷開連線');
          }
        };
        return;
      } catch {
        this._connectBroadcastFallback(playerName, onStatus);
        return;
      }
    }

    this._connectBroadcastFallback(playerName, onStatus);
  }

  _connectBroadcastFallback(playerName, onStatus) {
    if (typeof BroadcastChannel === 'undefined') {
      onStatus?.('單機離線模式 (可開啟 node server.mjs 啟用跨裝置五人連機)');
      return;
    }
    this.bc = new BroadcastChannel('devas_coop_room_' + this.roomCode);
    this.connected = true;
    this.mode = 'local_tabs';
    this.bc.onmessage = (ev) => this._handleMessage(ev.data, onStatus);
    this.send({
      type: 'peer_hello',
      room: this.roomCode,
      playerId: this.playerId,
      name: playerName,
      isHost: this.isHost
    });
    onStatus?.(`已開啟本機多分頁五人連線頻道 (房間: ${this.roomCode}，最多 ${MAX_PLAYERS} 人共享收益)`);
  }

  send(payload) {
    if (!this.connected) return;
    const msg = { ...payload, senderId: this.playerId, room: this.roomCode };
    if (this.mode === 'ws' && this.ws?.readyState === 1) {
      this.ws.send(JSON.stringify(msg));
    } else if (this.mode === 'local_tabs' && this.bc) {
      this.bc.postMessage(msg);
    }
  }

  _handleMessage(msg, onStatus) {
    if (!msg || msg.senderId === this.playerId) return;

    if (msg.type === 'room_roster') {
      this.isHost = msg.hostId === this.playerId;
      this.peers.clear();
      for (const p of (msg.players || [])) {
        if (p.playerId !== this.playerId) {
          this.peers.set(p.playerId, p);
        }
      }
      this.onRosterChange?.(Array.from(this.peers.values()), this.isHost);
      return;
    }

    if (msg.type === 'room_full') {
      onStatus?.('該房間已滿 5 人上限！');
      this.disconnect();
      return;
    }

    if (msg.type === 'peer_hello') {
      if (this.peers.size + 1 < MAX_PLAYERS) {
        this.peers.set(msg.senderId, { playerId: msg.senderId, name: msg.name });
        this.send({ type: 'peer_ack', name: this.localName || '隊友' });
        this.onRosterChange?.(Array.from(this.peers.values()), this.isHost);
      }
      return;
    }

    if (msg.type === 'peer_ack') {
      if (!this.peers.has(msg.senderId) && this.peers.size + 1 < MAX_PLAYERS) {
        this.peers.set(msg.senderId, { playerId: msg.senderId, name: msg.name });
        this.onRosterChange?.(Array.from(this.peers.values()), this.isHost);
      }
      return;
    }

    this.onEvent?.(msg);
  }
}

__exports.CoopNetworkManager = CoopNetworkManager;
  };

  // ==================== MODULE: ./systems/buildCraftSystem.js ====================
  __factories["./systems/buildCraftSystem.js"] = function(__exports, __require) {
// Grid Building System ([B]) & Elemental Crystal Forging System ([C])
const { TILE_SIZE, WORLD_TILES, ELEMENTS, MAX_MAIN_WEAPONS, MAX_OFFHANDS } = __require("./constants.js");
const { BUILDING_MAP } = __require("./data/recipes_buildings.js");
const { WEAPON_MAP } = __require("./data/weapons.js");
const { canFitInCost } = __require("./engine/statsEngine.js");

function hasResources(bag, costObj) {
  for (const [mat, req] of Object.entries(costObj || {})) {
    if ((bag[mat] || 0) < req) return false;
  }
  return true;
}

function spendResources(bag, costObj) {
  for (const [mat, req] of Object.entries(costObj || {})) {
    bag[mat] = Math.max(0, (bag[mat] || 0) - req);
  }
}

function isNearArcaneForge(player, buildings) {
  for (const b of buildings) {
    if (b.hp > 0 && b.type === 'arcane_forge') {
      if (Math.hypot(b.x - player.x, b.y - player.y) <= (b.radius || 260)) return true;
    }
  }
  return false;
}

function canPlaceBuildingAtTile(tx, ty, buildingId, player, game) {
  const bDef = BUILDING_MAP[buildingId];
  if (!bDef) return { ok: false, reason: '未知建築' };
  if (tx < 2 || ty < 2 || tx >= WORLD_TILES - 2 || ty >= WORLD_TILES - 2) {
    return { ok: false, reason: '超出地圖邊界' };
  }
  const cx = tx * TILE_SIZE + TILE_SIZE / 2;
  const cy = ty * TILE_SIZE + TILE_SIZE / 2;
  if (Math.hypot(cx - player.x, cy - player.y) > 420) {
    return { ok: false, reason: '距離過遠' };
  }
  if (game.world.getResourceAtTile(tx, ty)) {
    return { ok: false, reason: '已有資源點' };
  }
  if (game.buildings.some(b => b.hp > 0 && b.tx === tx && b.ty === ty)) {
    return { ok: false, reason: '此格已有建築' };
  }
  if (bDef.solid) {
    for (const p of game.players) {
      if (!p.downed && Math.hypot(p.x - cx, p.y - cy) < 36) {
        return { ok: false, reason: '與角色重疊' };
      }
    }
    for (const m of game.monsters) {
      if (!m.dead && Math.hypot(m.x - cx, m.y - cy) < 38) {
        return { ok: false, reason: '有魔物阻擋' };
      }
    }
  }
  if (!hasResources(game.sharedResources, bDef.cost)) {
    return { ok: false, reason: '資源不足' };
  }
  return { ok: true, reason: '可建造' };
}

function placeBuilding(tx, ty, buildingId, player, game) {
  const check = canPlaceBuildingAtTile(tx, ty, buildingId, player, game);
  if (!check.ok) {
    game.spawnFloatingText(player.x, player.y - 36, check.reason, '#FC8181');
    return false;
  }
  const bDef = BUILDING_MAP[buildingId];
  spendResources(game.sharedResources, bDef.cost);

  const cx = tx * TILE_SIZE + TILE_SIZE / 2;
  const cy = ty * TILE_SIZE + TILE_SIZE / 2;
  const bonusLife = player.computed?.arrayBonusSec || 0;

  const bld = {
    id: game.nextBuildingId++,
    type: buildingId,
    name: bDef.name,
    sprite: bDef.sprite,
    tx, ty,
    x: cx, y: cy,
    hp: bDef.hp,
    maxHp: bDef.hp + bonusLife * 8,
    solid: bDef.solid,
    radius: bDef.radius || 0,
    range: bDef.range || 0,
    fireRate: bDef.fireRate || 1.0,
    fireCd: 0.2,
    dmg: bDef.dmg || 0,
    element: bDef.element || null,
    em: bDef.em || 0,
    drillTimer: bDef.drillInterval || 9.0,
    ownerId: player.id,
    flashTimer: 0
  };
  game.buildings.push(bld);
  game.spawnBurstParticles(cx, cy, '#68D391', 12);
  game.spawnFloatingText(cx, cy - 28, `建造：${bDef.name}`, '#68D391', true);

  // Placing a Boss Altar immediately summons a Boss wave!
  if (buildingId === 'boss_altar') {
    game.summonAltarBoss(cx, cy);
  }

  game.broadcastNetEvent?.({ type: 'place_building', bld, resources: game.sharedResources });
  return true;
}

function updateBuildings(dt, game) {
  for (const b of game.buildings) {
    if (b.hp <= 0) continue;
    if (b.flashTimer > 0) b.flashTimer = Math.max(0, b.flashTimer - dt);

    // 1. Campfire healing & stamina recovery
    if (b.type === 'campfire') {
      b._healAcc = (b._healAcc || 0) + dt;
      if (b._healAcc >= 1.0) {
        b._healAcc -= 1.0;
        for (const p of game.players) {
          if (Math.hypot(p.x - b.x, p.y - b.y) <= b.radius) {
            if (!p.downed) {
              game.healPlayer(p, 4.0, true);
              p.stamina = Math.min(p.maxStamina || 10000, p.stamina + 500);
            } else {
              p.reviveProgress = (p.reviveProgress || 0) + 1.8;
            }
          }
        }
      }
    }

    // 2. Array Totem mana regeneration & monster defense shred
    if (b.type === 'array_totem') {
      for (const p of game.players) {
        if (!p.downed && Math.hypot(p.x - b.x, p.y - b.y) <= b.radius) {
          p.mana = Math.min(p.maxMana || 10000, p.mana + 250 * dt);
        }
      }
      for (const m of game.monsters) {
        if (!m.dead && Math.hypot(m.x - b.x, m.y - b.y) <= b.radius) {
          m.effects.totem_shred = 0.5;
        }
      }
    }

    // 3. Automated Crystal Drill
    if (b.type === 'crystal_drill') {
      b.drillTimer -= dt;
      if (b.drillTimer <= 0) {
        b.drillTimer = 9.0;
        const biome = game.world.getBiomeAtPx(b.x, b.y);
        const pool = biome >= 3
          ? ['crystal_light', 'crystal_dark', 'crystal_fire', 'crystal_water']
          : ['crystal_fire', 'crystal_water', 'crystal_wind', 'crystal_earth'];
        const pick = pool[Math.floor(Math.random() * pool.length)];
        game.sharedResources[pick] = (game.sharedResources[pick] || 0) + 2;
        game.sharedResources.iron = (game.sharedResources.iron || 0) + 2;
        game.spawnFloatingText(b.x, b.y - 32, `鑽探產出 +2 魔晶 & +2 鐵礦`, '#F6E05E', true);
        // Attract a small raider pack toward the drill
        game.spawnDrillRaiders?.(b.x, b.y);
      }
    }

    // 4. Arrow Turret & Elemental Crystal Towers
    if (b.range > 0 && b.dmg > 0) {
      b.fireCd -= dt;
      if (b.fireCd <= 0) {
        let best = null;
        let bestDist = b.range;
        for (const m of game.monsters) {
          if (m.dead) continue;
          const d = Math.hypot(m.x - b.x, m.y - b.y);
          if (d <= bestDist) {
            bestDist = d;
            best = m;
          }
        }
        if (best) {
          b.fireCd = b.fireRate;
          const ang = Math.atan2(best.y - b.y, best.x - b.x);
          const col = b.element ? ELEMENTS[b.element].color : '#ECC94B';
          const emPayload = b.element ? { [b.element]: b.em } : null;
          game.spawnProjectile({
            x: b.x, y: b.y - 10,
            vx: Math.cos(ang) * 560,
            vy: Math.sin(ang) * 560,
            dmg: b.dmg,
            em: emPayload,
            color: col,
            radius: 6,
            maxDist: b.range + 40,
            fromTeam: true,
            ownerPlayer: game.localPlayer
          });
        } else {
          b.fireCd = 0.25;
        }
      }
    }
  }
  game.buildings = game.buildings.filter(b => b.hp > 0);
}

function executeCraftingRecipe(recipe, player, game) {
  if (recipe.requiresForge && !isNearArcaneForge(player, game.buildings)) {
    return { ok: false, msg: '需靠近已建造的「奧術鍛造台」才可鍛造精良/史詩裝備！' };
  }
  if (!hasResources(game.sharedResources, recipe.cost)) {
    return { ok: false, msg: '共享隊伍素材或屬性魔晶不足！' };
  }

  if (recipe.type === 'weapon') {
    const wId = recipe.weaponId;
    const wDef = WEAPON_MAP[wId];
    if (!wDef) return { ok: false, msg: '未知武器配方' };

    const alreadyOwned =
      player.backpack.weapons.includes(wId) ||
      player.loadout.mainWeapons.includes(wId) ||
      player.loadout.offhands.includes(wId);
    if (alreadyOwned) {
      return { ok: false, msg: `本局已擁有「${wDef.name}」（固定屬性不重複鍛造）！` };
    }

    spendResources(game.sharedResources, recipe.cost);

    // Unlock for permanent extraction (<= Epic always extracted even on wipe!)
    game.unlockWeaponForExtraction(wId);

    // Auto-equip if slot & Cost 20 permit; otherwise store in Unlimited In-Run Backpack!
    let equippedWhere = '局內背包';
    if (wDef.category === 'shield') {
      if (player.loadout.offhands.length < MAX_OFFHANDS && canFitInCost(player.loadout, wDef.cost)) {
        player.loadout.offhands.push(wId);
        equippedWhere = '副手裝備欄';
      } else {
        player.backpack.weapons.push(wId);
      }
    } else {
      if (player.loadout.mainWeapons.length < MAX_MAIN_WEAPONS && canFitInCost(player.loadout, wDef.cost)) {
        player.loadout.mainWeapons.push(wId);
        equippedWhere = '主武器快捷欄';
      } else {
        player.backpack.weapons.push(wId);
      }
    }

    game.recomputePlayer(player);
    game.spawnFloatingText(player.x, player.y - 40, `鍛造成功：${wDef.name}!`, '#FFAA00', true);
    game.spawnBurstParticles(player.x, player.y, '#FFAA00', 18);
    return { ok: true, msg: `成功鍛造「${wDef.name}」→ 已放入${equippedWhere}（並登錄永久帶出）！` };
  }

  // Field Consumables
  spendResources(game.sharedResources, recipe.cost);
  if (recipe.effect === 'heal_45') {
    game.healPlayer(player, 45);
  } else if (recipe.effect === 'mana_ult') {
    player.mana = player.maxMana || 10000;
    player.stamina = player.maxStamina || 10000;
    game.gainUltimateEnergy(player, 10);
  } else if (recipe.effect === 'repair_buildings') {
    for (const b of game.buildings) {
      if (Math.hypot(b.x - player.x, b.y - player.y) <= 360) {
        b.hp = b.maxHp;
      }
    }
    game.spawnFloatingText(player.x, player.y - 36, '周圍建築已滿額修復！', '#68D391', true);
  }
  return { ok: true, msg: `已合成並使用「${recipe.name}」！` };
}

__exports.hasResources = hasResources;
__exports.spendResources = spendResources;
__exports.isNearArcaneForge = isNearArcaneForge;
__exports.canPlaceBuildingAtTile = canPlaceBuildingAtTile;
__exports.placeBuilding = placeBuilding;
__exports.updateBuildings = updateBuildings;
__exports.executeCraftingRecipe = executeCraftingRecipe;
  };

  // ==================== MODULE: ./systems/combatSystem.js ====================
  __factories["./systems/combatSystem.js"] = function(__exports, __require) {
// Lore-Exact Devas Combat System (cross-checked against lore/en_us.json & lore/zh_tw.json)
// Supports LMB, RMB Subtype/Bow/Hive Skills, [F] Shield Block & Perfect Parry,
// Single [E], Double-Tap [E], and Double-Tap + Hold [E] (Cagebirds)!

const { ELEMENTS, ELEMENT_KEYS, CLASSICAL_ELEMENTS } = __require("./constants.js");
const { BLOCK, MS_TO_PX } = __require("./data/weapons.js");
const { SPELL_MAP, GADGET_MAP, ULTIMATE_MAP } = __require("./data/items_perks.js");

function performPrimaryAttack(player, aimAngle, game) {
  if (player.downed || player.atkCd > 0) return;
  const st = player.computed;
  const wpn = st.mainWpn;
  const ms = wpn.stats || {};

  // Break temporary invisibility on attack
  if (player.effects.invis > 0) player.effects.invis = 0;

  // 1. BOWS (charging handled in game loop; quick tap fires light laser arrow)
  if (wpn.category === 'bow') {
    fireBowShot(player, aimAngle, Math.max(0.25, player.bowCharge || 0.25), game, false);
    player.bowCharge = 0;
    return;
  }

  // 2. WANDS & STAVES (except Hive Staff whose LMB is 3 DMG melee swing; RMB is Buzzing Assault!)
  if (wpn.category === 'wand' && wpn.subtype !== 'hive') {
    const wandBaseDmg = (ms.magicDmg || 3.0) * (1 + st.wandStr / 100) * st.magicDmgMult * st.dmgFinalMult;
    const range = (ms.range || 520) + st.extraRange;

    // 2A. Virtuoso (Nocturne / Aria / Requiem — 10s CD, mode-specific Mana cost)
    if (wpn.subtype === 'virtuoso') {
      const modeIdx = player.virtuosoMode || 0;
      const modeDef = ms.modes[modeIdx];
      const mCost = modeDef.manaCost * st.manaCostMult;
      if (player.mana < mCost) {
        game.spawnFloatingText(player.x, player.y - 32, 'Mana 不足!', '#63B3ED');
        player.atkCd = 0.25;
        return;
      }
      player.mana -= mCost;
      player.atkCd = ms.atkSpd * st.atkSpdMult;
      game.spawnProjectile({
        x: player.x, y: player.y,
        vx: Math.cos(aimAngle) * ms.ballSpeed,
        vy: Math.sin(aimAngle) * ms.ballSpeed,
        dmg: 4.5 * (1 + st.wandStr / 100) * st.magicDmgMult * st.dmgFinalMult,
        em: st.em,
        color: modeDef.color,
        radius: 11,
        maxDist: range,
        fromTeam: true,
        ownerPlayer: player,
        virtuosoMode: modeIdx
      });
      return;
    }

    const mCost = (ms.manaCost || 1000) * st.manaCostMult;
    if (player.mana < mCost) {
      game.spawnFloatingText(player.x, player.y - 32, 'Mana 不足!', '#63B3ED');
      player.atkCd = 0.25;
      return;
    }
    player.mana -= mCost;
    player.atkCd = (ms.atkSpd || 0.65) * st.atkSpdMult;

    // 2B. Scholar Wand / 6 Elemental Scholar Wands / Rainbow Wand -> Raycast Magic Beam!
    if (wpn.subtype === 'beam') {
      const ex = player.x + Math.cos(aimAngle) * range;
      const ey = player.y + Math.sin(aimAngle) * range;
      const beamCol = wpn.id === 'rainbow_wand' ? '#F687B3' : (wpn.nameColor || '#B794F4');
      game.spawnLightningArc(player.x, player.y, ex, ey, beamCol);

      // Harvest resource nodes along ray
      for (const res of game.world.resources) {
        if (res.hp > 0 && pointToSegmentDist(res.x, res.y, player.x, player.y, ex, ey) <= 28) {
          game.damageResourceNode(res, Math.max(5, wandBaseDmg), player);
        }
      }
      // Hit monsters along ray (up to 2 targets for rainbow/beam)
      let hits = 0;
      for (const m of game.monsters) {
        if (m.dead) continue;
        if (pointToSegmentDist(m.x, m.y, player.x, player.y, ex, ey) <= m.radius + 18) {
          game.applyPlayerAttackToMonster(player, m, wandBaseDmg, st.em, 0.35);
          hits++;
          if (hits >= (wpn.id === 'rainbow_wand' ? 3 : 1)) break;
        }
      }
      return;
    }

    // 2C. Healing Wand / Staff / Scepter -> Healing Beam
    if (wpn.subtype === 'healing_wand') {
      const healAmt = wpn.healAmount || 5.0;
      const ex = player.x + Math.cos(aimAngle) * range;
      const ey = player.y + Math.sin(aimAngle) * range;
      game.spawnLightningArc(player.x, player.y, ex, ey, '#9AE6B4');

      // Heal allies touched by beam (or self / closest injured ally in range)
      let healedTeammate = false;
      for (const ally of game.players) {
        if (ally.downed) continue;
        if (ally !== player && pointToSegmentDist(ally.x, ally.y, player.x, player.y, ex, ey) <= 44) {
          game.healPlayer(ally, healAmt);
          healedTeammate = true;
        }
      }
      if (!healedTeammate) {
        game.healPlayer(player, healAmt);
      }

      // Enemy hit: +1% more DMG per 1 Max HP (100 internal = 1 HP in Devas scoreboard), capped at +200%!
      for (const m of game.monsters) {
        if (m.dead) continue;
        if (pointToSegmentDist(m.x, m.y, player.x, player.y, ex, ey) <= m.radius + 18) {
          const bonusMult = 1 + Math.min(2.0, (m.maxHp || 100) * 0.01);
          game.applyPlayerAttackToMonster(player, m, wandBaseDmg * bonusMult, st.em, 0.3);
          break;
        }
      }
      return;
    }

    // 2D. Waltz -> Echo of Waltz (15-block range at 5 m/s = 320 px/s, +4 Dark DMG per Curse stack!)
    if (wpn.subtype === 'waltz') {
      game.spawnProjectile({
        x: player.x, y: player.y,
        vx: Math.cos(aimAngle) * (ms.waveSpeed || 320),
        vy: Math.sin(aimAngle) * (ms.waveSpeed || 320),
        dmg: wandBaseDmg,
        em: { ...st.em, dark: Math.max(st.em.dark || 0, 2.5) },
        color: '#9B4DFF',
        radius: 14,
        pierce: 5,
        maxDist: ms.range || 15 * BLOCK,
        fromTeam: true,
        ownerPlayer: player,
        isWaltzEcho: true,
        breaksResources: true
      });
      return;
    }

    // 2E. Staff of Inferno -> Fireball (leaves ground Ember on impact/end for Ember Recall!)
    if (wpn.subtype === 'inferno') {
      game.spawnProjectile({
        x: player.x, y: player.y,
        vx: Math.cos(aimAngle) * 620,
        vy: Math.sin(aimAngle) * 620,
        dmg: wandBaseDmg,
        em: st.em,
        color: '#FF4D36',
        radius: 9,
        pierce: 1,
        maxDist: range,
        fromTeam: true,
        ownerPlayer: player,
        leavesInfernoEmber: true,
        breaksResources: true
      });
      return;
    }

    // 2F. Cagebirds -> Flutter (Water blade, 10.0 Water EM!)
    if (wpn.subtype === 'cagebirds') {
      game.spawnProjectile({
        x: player.x, y: player.y,
        vx: Math.cos(aimAngle) * 720,
        vy: Math.sin(aimAngle) * 720,
        dmg: wandBaseDmg,
        em: st.em,
        color: '#36D6FF',
        radius: 11,
        pierce: 3,
        maxDist: range,
        fromTeam: true,
        ownerPlayer: player,
        breaksResources: true
      });
      return;
    }
  }

  // 3. MELEE, SHIELD & HIVE STAFF MELEE SWINGS
  const sCost = (ms.weight || 200) * st.staminaCostMult;
  player.stamina = Math.max(0, player.stamina - sCost);
  player.atkCd = (ms.atkSpd || 0.75) * st.atkSpdMult;

  const expectedDmg = st.baseMeleeDmg * (1 + st.meleeStr / 100) * st.dmgFinalMult;
  const darkBonus = st.darkKnifeStealthBonus ? 2.0 : 0; // Dark Knife Stealthiness: +2 Dark DMG!
  const swingRange = (ms.range || 104) + (st.extraMeleeRange || 0);

  game.spawnSlashArc(player.x, player.y, aimAngle, swingRange, resolveSwingColor(wpn, st));

  // Harvest Resource Nodes in melee cone
  for (const res of game.world.resources) {
    if (res.hp <= 0) continue;
    const d = Math.hypot(res.x - player.x, res.y - player.y);
    if (d <= swingRange + 28 && angleDiff(Math.atan2(res.y - player.y, res.x - player.x), aimAngle) <= 1.25) {
      game.damageResourceNode(res, Math.max(5, expectedDmg + 3), player);
    }
  }

  const inCone = [];
  for (const m of game.monsters) {
    if (m.dead) continue;
    const d = Math.hypot(m.x - player.x, m.y - player.y);
    if (d <= swingRange + m.radius && angleDiff(Math.atan2(m.y - player.y, m.x - player.x), aimAngle) <= 1.15) {
      inCone.push({ m, d });
    }
  }
  inCone.sort((a, b) => a.d - b.d);

  for (let i = 0; i < inCone.length; i++) {
    const m = inCone[i].m;
    // Sweeping Edge (Kazeyaiba & Pegasus): 1.0x main target, 0.75x AoE to nearby enemies!
    if (i > 0 && !wpn.sweep && wpn.subtype !== 'greatsword' && i >= 2) break;
    const mult = i === 0 ? 1.0 : (wpn.sweep ? 0.75 : 0.65);
    game.applyPlayerAttackToMonster(player, m, expectedDmg * mult + darkBonus, st.em, ms.knockback || 0.8);

    // Fire Odachi (20% chance 4s Burn at 6 HP/s) & Poison Odachi (20% chance 3s Poison at 7% HP/s)
    if (wpn.proc && Math.random() < wpn.proc.chance) {
      if (wpn.proc.effect === 'burn') {
        m.effects.burn = Math.max(m.effects.burn || 0, wpn.proc.duration);
        m.effects.odachi_burn = wpn.proc.duration;
        game.spawnFloatingText(m.x, m.y - 34, '🔥 烈焰觸發 (6 HP/s)!', '#FF4D36');
      } else if (wpn.proc.effect === 'poison') {
        m.effects.poison = Math.max(m.effects.poison || 0, wpn.proc.duration);
        m.effects.odachi_poison = wpn.proc.duration;
        game.spawnFloatingText(m.x, m.y - 34, '☠️ 劇毒觸發 (7% HP/s)!', '#68D391');
      }
    }
  }
}

function performRightClickSkill(player, aimAngle, game) {
  if (player.downed || player.subSkillCd > 0) return;
  const st = player.computed;
  const wpn = st.mainWpn;
  const ms = wpn.stats || {};

  // Hive Staff RMB — Buzzing Assault: 3000 Mana + 2 HP, 0.75s CD, summons Bee (max 5, dies 5s after first hit)
  if (wpn.id === 'hive_staff') {
    const mCost = (ms.beeManaCost || 3000) * st.manaCostMult;
    const hpCost = ms.beeHpCost || 2;
    if (player.mana < mCost) {
      game.spawnFloatingText(player.x, player.y - 32, 'Mana 不足 (需 3000)!', '#63B3ED');
      player.subSkillCd = 0.25;
      return;
    }
    if (player.hp <= hpCost) {
      game.spawnFloatingText(player.x, player.y - 32, 'HP 不足!', '#FC8181');
      player.subSkillCd = 0.25;
      return;
    }
    const myBees = game.summons.filter(s => s.ownerId === player.id && s.kind === 'bee');
    if (myBees.length >= (ms.beeMax || 5)) {
      game.spawnFloatingText(player.x, player.y - 32, '蜜蜂已達上限 (5/5)!', '#ECC94B');
      player.subSkillCd = 0.3;
      return;
    }
    player.mana -= mCost;
    player.hp -= hpCost;
    player.subSkillCd = ms.beeCd || 0.75;
    game.summons.push({
      id: game.nextProjId++,
      kind: 'bee',
      ownerId: player.id,
      ownerPlayer: player,
      x: player.x + Math.cos(aimAngle) * 32,
      y: player.y + Math.sin(aimAngle) * 32,
      hp: ms.beeHp || 5,
      dmg: ms.beeDmg || 2.5,
      emEarth: ms.beeEm || 3.0,
      hasAttacked: false,
      life: 25.0,
      atkCd: 0.15
    });
    game.spawnFloatingText(player.x, player.y - 34, '🐝 嗡嗡襲擊!', '#ECC94B');
    return;
  }

  const regularDmg = st.baseMeleeDmg * (1 + st.meleeStr / 100) * st.dmgFinalMult;
  const darkBonus = st.darkKnifeStealthBonus ? 2.0 : 0;

  if (wpn.subtype === 'dagger') {
    // Lore exact: Deal x0.3 of Regular Damage; equipping a SECOND dagger on offhand DOUBLES it to x0.6!
    const dualDagger = Boolean(st.offWpn && st.offWpn.subtype === 'dagger');
    const mult = dualDagger ? 0.6 : 0.3;
    player.subSkillCd = 0.25;
    game.spawnSlashArc(player.x, player.y, aimAngle, 92, dualDagger ? '#FFAA00' : '#B794F4');
    for (const m of game.getMonstersInRadius(player.x + Math.cos(aimAngle) * 44, player.y + Math.sin(aimAngle) * 44, 60)) {
      game.applyPlayerAttackToMonster(player, m, (regularDmg + darkBonus) * mult, st.em, 0.35);
    }
  } else if (wpn.subtype === 'longsword') {
    // Lore exact: Deal x1.25 of Regular Damage with longer attack range!
    player.subSkillCd = 1.25;
    player.stamina = Math.max(0, player.stamina - 450 * st.staminaCostMult);
    const len = 195 + (st.extraMeleeRange || 0);
    const ex = player.x + Math.cos(aimAngle) * len;
    const ey = player.y + Math.sin(aimAngle) * len;
    game.spawnLightningArc(player.x, player.y, ex, ey, '#EDF2F7');
    for (const m of game.monsters) {
      if (!m.dead && pointToSegmentDist(m.x, m.y, player.x, player.y, ex, ey) <= m.radius + 22) {
        game.applyPlayerAttackToMonster(player, m, regularDmg * 1.25, st.em, 1.1);
      }
    }
  } else if (wpn.subtype === 'odachi') {
    // Lore exact: Forward stab dealing x2 DMG to entities passed through!
    player.subSkillCd = 1.8;
    player.stamina = Math.max(0, player.stamina - 650 * st.staminaCostMult);
    const sx = player.x, sy = player.y;
    const dashDist = 180;
    const ex = Math.max(48, Math.min(game.worldPx - 48, sx + Math.cos(aimAngle) * dashDist));
    const ey = Math.max(48, Math.min(game.worldPx - 48, sy + Math.sin(aimAngle) * dashDist));
    player.x = ex; player.y = ey;
    game.spawnAfterimage(player, sx, sy);
    game.spawnLightningArc(sx, sy, ex, ey, '#63B3ED');
    for (const m of game.monsters) {
      if (!m.dead && pointToSegmentDist(m.x, m.y, sx, sy, ex, ey) <= m.radius + 30) {
        game.applyPlayerAttackToMonster(player, m, regularDmg * 2.0, st.em, 1.0);
      }
    }
  } else if (wpn.subtype === 'greatsword') {
    // Lore exact: Deal x2 AOE Damage (Requires large amount of Stamina, and slows you down)!
    const reqStam = 1600 * st.staminaCostMult;
    if (player.stamina < reqStam) {
      game.spawnFloatingText(player.x, player.y - 32, 'Stamina 不足!', '#FBD38D');
      player.subSkillCd = 0.25;
      return;
    }
    player.stamina -= reqStam;
    player.subSkillCd = 2.4;
    player.effects.greatsword_slow = 1.6; // slows user down per lore!
    game.createExplosionRing(player.x, player.y, 155, '#ECC94B');
    for (const m of game.getMonstersInRadius(player.x, player.y, 155)) {
      game.applyPlayerAttackToMonster(player, m, regularDmg * 2.0, st.em, 2.2);
    }
    for (const r of game.world.resources) {
      if (r.hp > 0 && Math.hypot(r.x - player.x, r.y - player.y) <= 155) {
        game.damageResourceNode(r, regularDmg * 2.0, player);
      }
    }
  } else {
    performPrimaryAttack(player, aimAngle, game);
  }
}

function fireBowShot(player, aimAngle, chargeSec, game, isKazeyaibaBow = false) {
  const st = player.computed;
  const wpn = st.mainWpn;
  const ms = wpn.stats || {};
  const ultDestroyer = player.effects.ult_destroyer > 0;

  let reqLoad = (ms.loadTime || 1.2) * st.loadTimeMult;
  if (st.activeAbId === 'heavy_arrow') reqLoad += 0.4;
  if (wpn.id === 'destroyer' && !st.destroyerSealed && !ultDestroyer) {
    reqLoad = Math.max(0.5, reqLoad - 1.0); // Seal Devour: -1.0s LT!
  }
  if (ultDestroyer) reqLoad = 2.0;

  const pureHitscan = Boolean(wpn.hitscan || isKazeyaibaBow);
  const chargeRatio = Math.min(1.0, chargeSec / Math.max(0.25, reqLoad));

  // Destroyer (and Destroyer Befall): ONLY deals damage when 100% fully charged!
  if (((wpn.id === 'destroyer' && st.destroyerSealed) || ultDestroyer) && chargeRatio < 0.98) {
    game.spawnFloatingText(player.x, player.y - 36, '毀滅者必須拉滿蓄力才可造成傷害!', '#CC1111', true);
    player.atkCd = 0.25;
    return;
  }

  let basePow = ms.pow || 6.0;
  if (ultDestroyer) basePow = 60.0;
  else if (wpn.id === 'destroyer' && !st.destroyerSealed) basePow = 12.0; // Seal Devour: -80% POW (60 -> 12)

  if (st.activeAbId === 'diamond_arrow' && !(wpn.id === 'destroyer' && st.destroyerSealed)) {
    const roll2d6 = (1 + Math.floor(Math.random() * 6)) + (1 + Math.floor(Math.random() * 6));
    basePow = basePow * 0.5 + roll2d6;
  }

  // Build Bow EM map (applying Hurricane Bow / Kazeyaiba bowEm offsets!)
  const emOut = { ...st.em };
  if (wpn.bowEm) {
    for (const ek of ELEMENT_KEYS) {
      emOut[ek] = Math.max(0, (emOut[ek] || 0) + (wpn.bowEm[ek] || 0));
    }
  }
  if (wpn.id === 'destroyer') {
    for (const ek of ELEMENT_KEYS) emOut[ek] = 0; // -100 All EM
  }

  let speedPx = ms.projSpd || (5.0 * MS_TO_PX);
  if (ultDestroyer || (wpn.id === 'destroyer' && st.destroyerSealed)) {
    speedPx = 10.0 * MS_TO_PX; // fixed 10 m/s
  } else if (wpn.id === 'destroyer' && !st.destroyerSealed) {
    speedPx = 7.0 * MS_TO_PX; // Seal Devour: -3 m/s -> 7 m/s!
  } else if (st.activeAbId === 'lightweight_arrow') {
    speedPx += 2.0 * MS_TO_PX;
  } else if (st.activeAbId === 'heavy_arrow') {
    speedPx = Math.max(280, speedPx - 0.5 * MS_TO_PX);
  }

  // Nightmare Passives: Full Charge (+1.8 POW, +7.0 Dark EM) & Jumpscare (>1.5s: +200% ALL Bow EM, +3 POW, 7 m/s)
  if (wpn.id === 'nightmare') {
    if (chargeRatio >= 0.99) {
      basePow += 1.8;
      emOut.dark = (emOut.dark || 0) + 7.0;
    }
    if (chargeSec >= 1.5) {
      basePow += 3.0;
      for (const ek of ELEMENT_KEYS) emOut[ek] = (emOut[ek] || 0) * 3.0; // +200% ALL Bow EM
      speedPx = 7.0 * MS_TO_PX;
      game.spawnFloatingText(player.x, player.y - 38, '👁️ 突發驚嚇 Jumpscare!', '#9B4DFF');
    }
  }

  const lockedZeroStr = (wpn.id === 'destroyer' && st.destroyerSealed) || ultDestroyer;
  const strMult = lockedZeroStr ? 1.0 : (1 + st.bowStr / 100);
  const scaleMult = (pureHitscan && isKazeyaibaBow) ? chargeRatio : (0.5 + 0.5 * chargeRatio);
  const finalDmg = basePow * strMult * scaleMult * st.dmgFinalMult;

  // Hitscan Laser Mode (Quick Charge Crossbow, Kazeyaiba RMB, or under-charged bow shot)
  if (pureHitscan) {
    const laserRange = isKazeyaibaBow
      ? (9 + 8) * BLOCK + st.extraRange
      : (ms.range || 9 * BLOCK) + st.extraRange;
    const ex = player.x + Math.cos(aimAngle) * laserRange;
    const ey = player.y + Math.sin(aimAngle) * laserRange;
    const col = isKazeyaibaBow ? '#55FF66' : '#63B3ED';
    game.spawnLightningArc(player.x, player.y, ex, ey, col);
    for (const res of game.world.resources) {
      if (res.hp > 0 && pointToSegmentDist(res.x, res.y, player.x, player.y, ex, ey) <= 26) {
        game.damageResourceNode(res, finalDmg, player);
      }
    }
    let hits = 0;
    for (const m of game.monsters) {
      if (!m.dead && pointToSegmentDist(m.x, m.y, player.x, player.y, ex, ey) <= m.radius + 18) {
        game.applyPlayerAttackToMonster(player, m, finalDmg, emOut, 0.6);
        hits++;
        if (hits >= (isKazeyaibaBow ? 3 : 1)) break;
      }
    }
    player.atkCd = 0.2;
    return;
  }

  const pierce = (ultDestroyer || wpn.id === 'destroyer' || player.effects.ult_skybreaker > 0) ? 5 : (chargeRatio >= 0.99 ? 2 : 1);
  game.spawnProjectile({
    x: player.x, y: player.y,
    vx: Math.cos(aimAngle) * speedPx,
    vy: Math.sin(aimAngle) * speedPx,
    dmg: finalDmg,
    em: emOut,
    color: (ultDestroyer || wpn.id === 'destroyer') ? '#CC1111' : '#F6E05E',
    radius: (ultDestroyer || wpn.id === 'destroyer') ? 11 : 6,
    pierce,
    maxDist: (ms.range || 700) + st.extraRange,
    fromTeam: true,
    ownerPlayer: player,
    breaksResources: true
  });
  player.atkCd = 0.22;
}

// [F] Independent Offhand Shield Block & Perfect Parry
function triggerShieldBlockKey(player, game) {
  if (player.downed) return;
  const st = player.computed;
  if (!st.holdingShield) {
    game.spawnFloatingText(player.x, player.y - 34, '未裝備盾牌!', '#A0AEC0');
    return;
  }

  // Instant Perfect Parry if any nearby monster is inside its Special Attack Flash window!
  let parriedMonster = null;
  for (const m of game.monsters) {
    if (!m.dead && m.specialWindup > 0 && Math.hypot(m.x - player.x, m.y - player.y) <= (m.isBoss ? 220 : 150)) {
      parriedMonster = m;
      break;
    }
  }

  if (parriedMonster) {
    parriedMonster.specialWindup = 0;
    parriedMonster.effects.stun = 1.6;
    player.effects.parry_invuln = 0.65;
    // Perfect Parry: 100% Block, 0s CD!
    game.createExplosionRing(player.x, player.y, 130, '#FFD700');
    game.spawnBurstParticles(player.x, player.y, '#FFD700', 22);
    game.spawnFloatingText(player.x, player.y - 46, '⚡ 完美格擋 PERFECT PARRY! (100% 減傷 / 0s CD)', '#FFD700', true);
    game.dealTrueDamage(parriedMonster, 12 + st.def * 0.25, player, '#FFD700');
    return;
  }

  if (player.shieldBlockCd > 0) {
    game.spawnFloatingText(player.x, player.y - 34, `普通格擋冷卻中 (${player.shieldBlockCd.toFixed(1)}s)`, '#FC8181');
    return;
  }

  player.shieldGuardTimer = 0.60;
  player.parryWindowTimer = 0.48;
  game.spawnFloatingText(player.x, player.y - 30, '🛡 舉盾架勢', '#63B3ED');
}

// [E] Single-Press Skill (replaces original Devas [Shift])
function triggerWeaponSkillE(player, aimAngle, game) {
  if (player.downed) return;
  const st = player.computed;
  const wpn = st.mainWpn;
  const off = st.offWpn;
  const perks = new Set(player.loadout.perks || []);

  // 1. Offhand Jörmungandr's Tooth -> Ouroboros' Devour (5000 Mana fixed, 5-block Poison!)
  if (off?.id === 'jormungandr_tooth' && wpn.id !== 'jormungandr_tooth') {
    const cost = 5000 * st.manaCostMult;
    if (player.mana < cost) {
      game.spawnFloatingText(player.x, player.y - 32, '銜尾蛇吞噬需 5000 Mana!', '#63B3ED');
      return;
    }
    player.mana -= cost;
    game.createExplosionRing(player.x, player.y, 5 * BLOCK, '#68D391');
    for (const m of game.getMonstersInRadius(player.x, player.y, 5 * BLOCK)) {
      m.effects.poison = 5.0;
    }
    game.spawnFloatingText(player.x, player.y - 40, '🐍 銜尾蛇的吞噬 (5格劇毒)!', '#68D391', true);
    return;
  }

  // 2. Offhand Hurricane Bow -> Pressurized Wind (propel backward!)
  if (off?.id === 'hurricane_bow' && wpn.id !== 'hurricane_bow') {
    const cost = 1500 * st.manaCostMult;
    if (player.mana < cost) { game.spawnFloatingText(player.x, player.y - 32, 'Mana 不足!', '#63B3ED'); return; }
    player.mana -= cost;
    player.x = Math.max(48, Math.min(game.worldPx - 48, player.x - Math.cos(aimAngle) * (3 * BLOCK)));
    player.y = Math.max(48, Math.min(game.worldPx - 48, player.y - Math.sin(aimAngle) * (3 * BLOCK)));
    game.spawnBurstParticles(player.x, player.y, '#55FF66', 14);
    game.spawnFloatingText(player.x, player.y - 38, '💨 高壓氣流!', '#55FF66');
    return;
  }

  // 3. Bladed Shield Element Swap (<Fire / Water / Wind / Earth>)
  if (wpn.id === 'bladed_shield' || (off?.id === 'bladed_shield' && !wpn.activeE)) {
    const order = ['fire', 'water', 'wind', 'earth'];
    player.bladedShieldElement = order[(order.indexOf(player.bladedShieldElement || 'fire') + 1) % 4];
    const el = ELEMENTS[player.bladedShieldElement];
    game.spawnFloatingText(player.x, player.y - 38, `盾刃 <${el.name}>`, el.color, true);
    game.recomputePlayer(player);
    return;
  }

  // 4. Pegasus Toggle Dismount if already mounted
  if (wpn.id === 'pegasus' && player.effects.pegasus_mount > 0) {
    player.effects.pegasus_mount = 0;
    game.spawnFloatingText(player.x, player.y - 36, '解除天馬騎乘', '#EDF2F7');
    game.recomputePlayer(player);
    return;
  }

  // 5. Staff of Inferno: Ember Recall (2000 Mana) vs Inferno Barrage (4000 Mana)
  if (wpn.id === 'staff_of_inferno') {
    if ((player.orbitFireballs || 0) > 0) {
      const cost = 4000 * st.manaCostMult;
      if (player.mana < cost) {
        game.spawnFloatingText(player.x, player.y - 32, '烈焰齊射需 4000 Mana!', '#63B3ED');
        return;
      }
      player.mana -= cost;
      const count = player.orbitFireballs;
      player.orbitFireballs = 0;
      const wandDmg = 7.0 * (1 + st.wandStr / 100) * st.magicDmgMult * st.dmgFinalMult;
      for (let i = 0; i < count; i++) {
        const spread = aimAngle + (i - (count - 1) / 2) * 0.14;
        game.spawnProjectile({
          x: player.x, y: player.y,
          vx: Math.cos(spread) * 760,
          vy: Math.sin(spread) * 760,
          dmg: wandDmg * 1.25,
          em: { fire: 6.0 },
          color: '#FF4D36',
          radius: 10,
          maxDist: 620,
          fromTeam: true,
          ownerPlayer: player
        });
      }
      game.spawnFloatingText(player.x, player.y - 42, `☄️ 烈焰齊射 x${count}!`, '#FF4D36', true);
      game.recomputePlayer(player);
      return;
    } else {
      const myEmbers = game.infernoEmbers.filter(e => e.ownerId === player.id);
      if (myEmbers.length === 0) {
        game.spawnFloatingText(player.x, player.y - 32, '場上尚無火球餘燼可召回 (請先左鍵投擲火球)!', '#FBD38D');
        return;
      }
      const cost = 2000 * st.manaCostMult;
      if (player.mana < cost) {
        game.spawnFloatingText(player.x, player.y - 32, '餘燼歸返需 2000 Mana!', '#63B3ED');
        return;
      }
      player.mana -= cost;
      player.orbitFireballs = myEmbers.length;
      game.infernoEmbers = game.infernoEmbers.filter(e => e.ownerId !== player.id);
      game.spawnFloatingText(player.x, player.y - 42, `🔥 餘燼歸返 x${player.orbitFireballs} (灰燼壁壘 +20 DEF)!`, '#FF4D36', true);
      game.recomputePlayer(player);
      return;
    }
  }

  // 6. Weapons that ONLY use Double-E (Waltz, Virtuoso, Cagebirds): remind or cycle flag if equipped
  if (!wpn.activeE) {
    if (perks.has('battle_flag') || perks.has('command_flag')) {
      player.flagMode = ((player.flagMode || 0) + 1) % 3;
      const modeNames = ['<攻擊模式>', '<防禦模式>', '<輔助/撤退模式>'];
      game.spawnFloatingText(player.x, player.y - 38, `旗幟切換：${modeNames[player.flagMode]}`, '#F6AD55', true);
      game.recomputePlayer(player);
    } else if (wpn.doubleE) {
      game.spawnFloatingText(player.x, player.y - 34, `請【雙擊 E】發動「${wpn.doubleE.name}」!`, '#FFD700');
    } else {
      game.spawnFloatingText(player.x, player.y - 32, '此武器無 [E] 主動技能', '#A0AEC0');
    }
    return;
  }

  if (player.skillECd > 0) {
    game.spawnFloatingText(player.x, player.y - 32, `[E] 冷卻中 (${player.skillECd.toFixed(1)}s)`, '#FC8181');
    return;
  }

  const act = wpn.activeE;
  // Jörmungandr's Tooth Ragnarok requires at least 15000 Mana!
  if (act.minMana && player.mana < act.minMana * st.manaCostMult) {
    game.spawnFloatingText(player.x, player.y - 36, `諸神黃昏需至少 ${Math.round(act.minMana * st.manaCostMult)} Mana (可按住 Shift 聚魔或配魔力裝)!`, '#9B4DFF', true);
    return;
  }

  const mCost = (act.manaCost || 0) * st.manaCostMult;
  const sCost = (act.staminaCost || 0) * st.staminaCostMult;
  if (player.mana < mCost) { game.spawnFloatingText(player.x, player.y - 32, 'Mana 不足!', '#63B3ED'); return; }
  if (player.stamina < sCost) { game.spawnFloatingText(player.x, player.y - 32, 'Stamina 不足!', '#FBD38D'); return; }

  player.mana -= mCost;
  player.stamina -= sCost;
  player.skillECd = act.cd || 5.0;

  if (wpn.id === 'mace') {
    // Leap 6 blocks -> +6.0 DMG fall bonus; Feather Falling if hit >=1 enemy, else (6-3)*1.7 = 5.1 self fall damage!
    const fallBlocks = act.leapBlocks || 6;
    const lx = Math.max(48, Math.min(game.worldPx - 48, player.x + Math.cos(aimAngle) * 135));
    const ly = Math.max(48, Math.min(game.worldPx - 48, player.y + Math.sin(aimAngle) * 135));
    player.x = lx; player.y = ly;
    game.createExplosionRing(lx, ly, 145, '#CBD5E0');
    const slamDmg = (st.baseMeleeDmg + fallBlocks * 1.0) * (1 + st.meleeStr / 100) * st.dmgFinalMult;
    const targets = game.getMonstersInRadius(lx, ly, 145);
    for (const m of targets) {
      game.applyPlayerAttackToMonster(player, m, slamDmg, st.em, 2.0);
    }
    if (targets.length === 0) {
      const selfFall = (fallBlocks - 3) * 1.7;
      player.hp = Math.max(1, player.hp - selfFall);
      game.spawnFloatingText(lx, ly - 38, `落空墜傷 -${selfFall.toFixed(1)} HP!`, '#FC8181');
    } else {
      game.spawnFloatingText(lx, ly - 40, `🔨 墜擊命中 (+${fallBlocks} DMG & 輕盈免傷)!`, '#ECC94B', true);
    }
  } else if (wpn.id === 'pegasus') {
    player.effects.pegasus_mount = 12.0;
    game.spawnFloatingText(player.x, player.y - 42, '🐎 騎士戰馬召喚! (速度增傷/+2距離/+10光EM)', '#FFF570', true);
  } else if (wpn.id === 'kazeyaiba') {
    // Scorching Gales: 6-block Tornado for 3s; quartered ATK-SPD & DMG, user + allies +4 Fire EM & +4 Wind EM, +1 range!
    player.effects.kazeyaiba_buff = act.duration || 10.0;
    const tx = player.x + Math.cos(aimAngle) * 160;
    const ty = player.y + Math.sin(aimAngle) * 160;
    game.tornadoes.push({ x: tx, y: ty, radius: 6 * BLOCK, life: 3.0 });
    game.spawnFloatingText(tx, ty - 42, '🌪️ 焚風雷鳴! (6格龍捲禁錮 3s)', '#55FF66', true);
  } else if (wpn.id === 'torrent_dagger') {
    const sx = player.x, sy = player.y;
    const dist = (act.dashBlocks || 4) * BLOCK;
    player.x = Math.max(48, Math.min(game.worldPx - 48, sx + Math.cos(aimAngle) * dist));
    player.y = Math.max(48, Math.min(game.worldPx - 48, sy + Math.sin(aimAngle) * dist));
    game.spawnAfterimage(player, sx, sy);
    game.spawnBurstParticles(player.x, player.y, '#36D6FF', 14);
    game.spawnFloatingText(player.x, player.y - 36, '🌊 水流衝刺!', '#36D6FF');
  } else if (wpn.id === 'pyreblood') {
    // Unto the Treacherous: 25 True DMG to self, leap forward, 20 DMG + 10 Fire EM in 4-block (256px) radius!
    player.hp = Math.max(1, player.hp - 25);
    const lx = Math.max(48, Math.min(game.worldPx - 48, player.x + Math.cos(aimAngle) * 180));
    const ly = Math.max(48, Math.min(game.worldPx - 48, player.y + Math.sin(aimAngle) * 180));
    player.x = lx; player.y = ly;
    const rad = 4 * BLOCK;
    game.createExplosionRing(lx, ly, rad, '#FF4D36');
    const hitDmg = 20.0 * (1 + st.meleeStr / 100) * st.dmgFinalMult;
    for (const m of game.getMonstersInRadius(lx, ly, rad)) {
      game.applyPlayerAttackToMonster(player, m, hitDmg, { fire: 10.0 }, 1.8);
    }
    game.spawnFloatingText(lx, ly - 44, '🔥 致那奸詐的! (-25 真傷 / 20 DMG + 10 火EM)', '#FF4D36', true);
  } else if (wpn.id === 'jormungandr_tooth') {
    // Ragnarok: 20-block radius Seal, Chaos, and Freeze!
    const rad = 20 * BLOCK;
    game.createExplosionRing(player.x, player.y, 420, '#9B4DFF');
    for (const m of game.getMonstersInRadius(player.x, player.y, rad)) {
      m.effects.seal = 10.0;
      m.effects.glowing = 10.0;
      m.effects.chaos = 10.0;
      m.effects.darkness = 5.0;
      m.effects.freeze = 5.0;
    }
    game.spawnFloatingText(player.x, player.y - 46, '🐍 諸神黃昏 (20格 封印+混沌+冰凍)!', '#9B4DFF', true);
  } else if (wpn.id === 'jurisdiction_of_selene') {
    // Lunacy: 3-block diameter (1.5 blocks = 96px radius) hydro-push backward!
    const rad = 1.5 * BLOCK;
    game.createExplosionRing(player.x, player.y, rad + 32, '#36D6FF');
    for (const m of game.getMonstersInRadius(player.x, player.y, rad + 32)) {
      const a = Math.atan2(m.y - player.y, m.x - player.x);
      m.vx += Math.cos(a) * 520;
      m.vy += Math.sin(a) * 520;
    }
    game.spawnFloatingText(player.x, player.y - 38, '🌙 鏡花水月!', '#36D6FF');
  } else if (wpn.id === 'an_utu') {
    // Sacrifice for God: reduce 33% current HP (caps to 50% HP when HP > 50%), +1 DMG per 30 Max HP for 15s!
    if (player.hp > player.maxHp * 0.50) {
      player.hp = Math.max(1, player.maxHp * 0.50);
    } else {
      player.hp = Math.max(1, player.hp * 0.67);
    }
    player.effects.utu_sacrifice = 15.0;
    game.spawnFloatingText(player.x, player.y - 44, `☀️ 為「祂」而獻祭 (+${Math.floor(player.maxHp / 30)} DMG / 15s)!`, '#FFAA00', true);
  } else if (wpn.id === 'hurricane_bow') {
    // Manipulation of Wind (no offhand) vs Pressurized Wind (with item in offhand)!
    if (off) {
      player.x = Math.max(48, Math.min(game.worldPx - 48, player.x - Math.cos(aimAngle) * (3 * BLOCK)));
      player.y = Math.max(48, Math.min(game.worldPx - 48, player.y - Math.sin(aimAngle) * (3 * BLOCK)));
      game.spawnBurstParticles(player.x, player.y, '#55FF66', 14);
      game.spawnFloatingText(player.x, player.y - 38, '💨 高壓氣流!', '#55FF66');
    } else {
      player.effects.hurricane_gust = 2.5;
      game.spawnBurstParticles(player.x, player.y, '#55FF66', 12);
      game.spawnFloatingText(player.x, player.y - 38, '🍃 操縱輕風!', '#55FF66');
    }
  } else if (wpn.id === 'hive_staff') {
    // Single [E]: Teleport all your bees back to you (10s CD)!
    const myBees = game.summons.filter(s => s.ownerId === player.id && s.kind === 'bee');
    myBees.forEach((b, i) => {
      const a = (Math.PI * 2 * i) / Math.max(1, myBees.length);
      b.x = player.x + Math.cos(a) * 36;
      b.y = player.y + Math.sin(a) * 36;
    });
    game.spawnFloatingText(player.x, player.y - 38, `🐝 蜂群召回 (${myBees.length} 隻)!`, '#ECC94B');
  }
  game.recomputePlayer(player);
}

// [Double-E] & [Double-E Hold] Skills (Waltz, Hive Staff Double-Shift, Virtuoso, Cagebirds!)
function triggerWeaponDoubleE(player, game) {
  if (player.downed) return false;
  const st = player.computed;
  const wpn = st.mainWpn;
  if (!wpn.doubleE) return false;

  if ((player.doubleECd || 0) > 0) {
    game.spawnFloatingText(player.x, player.y - 34, `[雙擊 E] 冷卻中 (${player.doubleECd.toFixed(1)}s)`, '#FC8181');
    return true;
  }

  const de = wpn.doubleE;

  // 1. Virtuoso: Cycle Nocturne -> Requiem -> Aria
  if (wpn.id === 'virtuoso') {
    player.virtuosoMode = ((player.virtuosoMode || 0) + 1) % 3;
    player.doubleECd = de.cd || 0.3;
    const mDef = wpn.stats.modes[player.virtuosoMode];
    game.spawnFloatingText(player.x, player.y - 40, `🎼 演奏家：${mDef.name} (${mDef.mode})`, mDef.color, true);
    return true;
  }

  // 2. Waltz: Frenzied Steps (>= 10000 Mana, 25s CD, 15-block debuff + 120s Curse max 5 w/ 18s interval, -50% user ALL DMG)
  if (wpn.id === 'waltz') {
    const req = (de.minMana || 10000) * st.manaCostMult;
    if (player.mana < req) {
      game.spawnFloatingText(player.x, player.y - 36, `喪狂舞步需至少 ${Math.round(req)} Mana!`, '#9B4DFF', true);
      return true;
    }
    player.mana -= req;
    player.doubleECd = de.cd || 25.0;
    player.effects.waltz_self_nerf = 5.0; // -50% ALL DMG

    // Determine dominant element of player (defaults to dark -> chaos)
    let domElem = 'dark';
    let bestVal = 0;
    for (const ek of ELEMENT_KEYS) {
      if ((st.em[ek] || 0) > bestVal) { bestVal = st.em[ek]; domElem = ek; }
    }
    const debKey = ELEMENTS[domElem].debuff;
    const rad = 15 * BLOCK;
    game.createExplosionRing(player.x, player.y, 380, '#9B4DFF');
    const nowSec = game.elapsedSec;
    for (const m of game.getMonstersInRadius(player.x, player.y, rad)) {
      m.effects[debKey] = Math.max(m.effects[debKey] || 0, 5.0);
      const lastCurse = m.effects.waltz_curse_last_time ?? -999;
      if (nowSec - lastCurse >= 18.0 || !m.effects.waltz_curse_stacks) {
        m.effects.waltz_curse_stacks = Math.min(5, (m.effects.waltz_curse_stacks || 0) + 1);
        m.effects.waltz_curse_last_time = nowSec;
      }
      m.effects.waltz_curse = 120.0;
      game.spawnFloatingText(m.x, m.y - 32, `🎵 舞疫詛咒 Lv.${m.effects.waltz_curse_stacks}`, '#9B4DFF');
    }
    game.spawnFloatingText(player.x, player.y - 46, '💃 喪狂舞步! (15格元素減益 & 舞疫詛咒)', '#9B4DFF', true);
    game.recomputePlayer(player);
    return true;
  }

  // 3. Hive Staff Double-E: 12000 Mana, 60s CD, sacrifice active bees (heal allies in 7.5 blocks 3 HP/bee) & summon 5 new bees!
  if (wpn.id === 'hive_staff') {
    const req = (de.manaCost || 12000) * st.manaCostMult;
    if (player.mana < req) {
      game.spawnFloatingText(player.x, player.y - 36, `蜂群獻祭新生需 ${Math.round(req)} Mana (可按 Shift 聚魔)!`, '#ECC94B', true);
      return true;
    }
    player.mana -= req;
    player.doubleECd = de.cd || 60.0;
    const oldBees = game.summons.filter(s => s.ownerId === player.id && s.kind === 'bee');
    game.summons = game.summons.filter(s => !(s.ownerId === player.id && s.kind === 'bee'));
    const healAmt = oldBees.length * 3;
    if (healAmt > 0) {
      for (const ally of game.players) {
        if (!ally.downed && Math.hypot(ally.x - player.x, ally.y - player.y) <= 7.5 * BLOCK) {
          game.healPlayer(ally, healAmt);
        }
      }
    }
    for (let i = 0; i < 5; i++) {
      const a = (Math.PI * 2 * i) / 5;
      game.summons.push({
        id: game.nextProjId++,
        kind: 'bee',
        ownerId: player.id,
        ownerPlayer: player,
        x: player.x + Math.cos(a) * 48,
        y: player.y + Math.sin(a) * 48,
        hp: 5, dmg: 2.5, emEarth: 3.0,
        hasAttacked: false,
        life: 25.0,
        atkCd: 0.15
      });
    }
    game.spawnFloatingText(player.x, player.y - 44, `🐝 蜂群獻祭新生 (+${healAmt} HP & 召喚 5 蜂)!`, '#ECC94B', true);
    return true;
  }

  // 4. Cagebirds Double-E + Hold: "If I Had Never Soared" (5000 Mana initial + 1000 Mana/s, expands up to 30 blocks, 3.5x Wand DMG to Clipped Wings!)
  if (wpn.id === 'cagebirds') {
    const req = (de.manaCost || 5000) * st.manaCostMult;
    if (player.mana < req) {
      game.spawnFloatingText(player.x, player.y - 36, `若我未曾飛翔需 ${Math.round(req)} Mana!`, '#36D6FF', true);
      return true;
    }
    player.mana -= req;
    player.cageExpanding = true;
    player.cageRadius = 64;
    player.cageHitIds = new Set();
    game.spawnFloatingText(player.x, player.y - 46, '🕊️ 若我未曾飛翔 (按住 E 持續擴張水之牢籠)!', '#36D6FF', true);
    game.recomputePlayer(player);
    return true;
  }

  return false;
}

// [Q] All 15 Ultimates (50-90 Energy, Zero Friendly Fire!)
function triggerUltimate(player, game) {
  if (player.downed) return;
  const ult = ULTIMATE_MAP[player.ultimateId] || ULTIMATE_MAP.ult_rampage;
  if ((player.ultEnergy || 0) < ult.chargeCost) {
    game.spawnFloatingText(player.x, player.y - 36, `終極能量不足 (${Math.floor(player.ultEnergy || 0)}/${ult.chargeCost})`, '#A0AEC0');
    return;
  }

  player.ultEnergy -= ult.chargeCost;
  game.spawnBurstParticles(player.x, player.y, ult.color, 32);
  game.createExplosionRing(player.x, player.y, 220, ult.color);
  game.spawnFloatingText(player.x, player.y - 54, `🌟 終極技能：【${ult.name}】!`, ult.color, true);

  switch (ult.id) {
    case 'ult_rampage':
      player.effects.ult_rampage = 15.0;
      break;
    case 'ult_purify':
      for (const p of game.players) {
        for (const deb of ['burn', 'freeze', 'paralysis', 'poison', 'seal', 'chaos', 'decay']) {
          if (p.effects) p.effects[deb] = 0;
        }
        p.extraHealth = Math.max(p.extraHealth || 0, 10);
      }
      break;
    case 'ult_death_chain': {
      const nearest = game.getNearestMonster(player.x, player.y, 650);
      if (nearest) {
        player.x = nearest.x - 28;
        player.y = nearest.y;
        player.effects.death_chain = 7.0;
        game.dealTrueDamage(nearest, 32, player, '#9B4DFF');
      }
      break;
    }
    case 'ult_starfall':
      player.effects.ult_starfall = 15.0;
      break;
    case 'ult_death_mark':
      for (const m of game.getMonstersInRadius(player.x, player.y, 20 * BLOCK)) {
        m.effects.death_mark_pending = 5.0;
        game.spawnFloatingText(m.x, m.y - 32, '☠ 死亡印記 (5.0s)', '#CC1111', true);
      }
      break;
    case 'ult_glory_heart':
      player.extraHealth = 75;
      break;
    case 'ult_great_grenade':
      game.createExplosionRing(player.x, player.y, 7 * BLOCK, '#ED8936');
      for (const m of game.getMonstersInRadius(player.x, player.y, 7 * BLOCK)) {
        game.dealTrueDamage(m, 90.0, player, '#ED8936');
      }
      break;
    case 'ult_instant_protect': {
      const ally = game.players.find(p => p.id !== player.id && !p.downed);
      if (ally) { player.x = ally.x + 32; player.y = ally.y; ally.effects.ult_protect = 20.0; }
      player.effects.ult_protect = 20.0;
      break;
    }
    case 'ult_inspire':
      for (const p of game.players) game.gainUltimateEnergy(p, 30);
      break;
    case 'ult_all_seeing_eye':
      for (const m of game.getMonstersInRadius(player.x, player.y, 25 * BLOCK)) {
        m.effects.seal = 15.0;
        m.effects.glowing = 15.0;
      }
      break;
    case 'ult_destroyer_befall':
      player.effects.ult_destroyer = 15.0;
      break;
    case 'ult_skybreaker':
      player.effects.ult_skybreaker = 15.0;
      break;
    case 'ult_ethereal_ignition':
      player.effects.ult_ethereal = 15.0;
      break;
    case 'ult_chaos_lockdown':
      game.createExplosionRing(player.x, player.y, 15 * BLOCK, '#805AD5');
      for (const m of game.getMonstersInRadius(player.x, player.y, 15 * BLOCK)) {
        m.effects.stun = 5.0;
        m.effects.paralysis = 5.0;
      }
      break;
    case 'ult_breeze':
      game.activeArrays.push({
        type: 'ult_breeze',
        name: '隨風而行領域',
        x: player.x, y: player.y,
        radius: 10 * BLOCK,
        color: '#55FF66',
        life: 15.0
      });
      break;
  }
  game.recomputePlayer(player);
}

function castEquippedSpell(player, aimAngle, game) {
  if (player.downed) return;
  const spells = player.loadout.spells || [];
  if (spells.length === 0) {
    game.spawnFloatingText(player.x, player.y - 32, '尚未裝備法術 (可於局外金幣商店購買)!', '#A0AEC0');
    return;
  }
  const sId = spells[player.activeSpellIdx % spells.length];
  const sp = SPELL_MAP[sId];
  if (!sp) return;

  player.spellCds = player.spellCds || {};
  if ((player.spellCds[sId] || 0) > 0) {
    game.spawnFloatingText(player.x, player.y - 32, `${sp.name} 冷卻 ${player.spellCds[sId].toFixed(1)}s`, '#FC8181');
    return;
  }

  const st = player.computed;
  const mCost = (sp.manaCost || 0) * st.manaCostMult;
  const sCost = (sp.staminaCost || 0) * st.staminaCostMult;
  if (player.mana < mCost) { game.spawnFloatingText(player.x, player.y - 32, 'Mana 不足!', '#63B3ED'); return; }
  if (player.stamina < sCost) { game.spawnFloatingText(player.x, player.y - 32, 'Stamina 不足!', '#FBD38D'); return; }

  player.mana -= mCost;
  player.stamina -= sCost;
  player.spellCds[sId] = sp.cd;

  const bonusSec = st.arrayBonusSec || 0;
  if (sp.arrayRadius) {
    game.activeArrays.push({
      type: sp.id,
      name: sp.name,
      x: player.x, y: player.y,
      radius: sp.arrayRadius,
      color: sp.color,
      life: (sp.duration || 20) + bonusSec
    });
    game.spawnFloatingText(player.x, player.y - 38, `展開法陣：${sp.name}`, sp.color, true);
  } else if (sId === 'spell_leap' || sId === 'spell_accelerock') {
    const sx = player.x, sy = player.y;
    player.x = Math.max(48, Math.min(game.worldPx - 48, sx + Math.cos(aimAngle) * 195));
    player.y = Math.max(48, Math.min(game.worldPx - 48, sy + Math.sin(aimAngle) * 195));
    game.spawnAfterimage(player, sx, sy);
  } else if (sId === 'spell_blast_jump') {
    player.effects.parry_invuln = 0.8;
    game.createExplosionRing(player.x, player.y, 140, '#FF4D36');
    for (const m of game.getMonstersInRadius(player.x, player.y, 140)) {
      const a = Math.atan2(m.y - player.y, m.x - player.x);
      m.vx += Math.cos(a) * 380; m.vy += Math.sin(a) * 380;
    }
  } else if (sId === 'spell_meat_shield') {
    player.effects.meat_shield = 20.0 + bonusSec;
  } else if (sId === 'spell_escape') {
    player.hp = Math.max(1, player.hp * 0.67);
    player.effects.spell_escape = 5.0;
  } else if (sId === 'spell_invis_cloak') {
    player.effects.invis = 15.0;
  } else if (sId === 'spell_astral') {
    game.decoys.push({ isDecoy: true, x: player.x, y: player.y, life: 8.0 });
    player.effects.invis = 4.0;
    player.x = Math.max(48, Math.min(game.worldPx - 48, player.x + Math.cos(aimAngle) * 160));
    player.y = Math.max(48, Math.min(game.worldPx - 48, player.y + Math.sin(aimAngle) * 160));
  }
  game.recomputePlayer(player);
}

function useEquippedGadget(player, aimAngle, game) {
  if (player.downed) return;
  const gList = player.gadgets || [];
  if (gList.length === 0) {
    game.spawnFloatingText(player.x, player.y - 32, '尚未獲得道具 (升級三選一取得)!', '#A0AEC0');
    return;
  }
  const slot = gList[player.activeGadgetIdx % gList.length];
  const gDef = GADGET_MAP[slot.id];
  if (!gDef) return;
  if (slot.charges <= 0) {
    game.spawnFloatingText(player.x, player.y - 32, `${gDef.name} 補充中 (${slot.cdTimer.toFixed(1)}s)`, '#FC8181');
    return;
  }

  slot.charges -= 1;
  if (slot.cdTimer <= 0) slot.cdTimer = gDef.cd;
  game.spawnFloatingText(player.x, player.y - 40, `使用道具：${gDef.name}`, '#36D6FF', true);

  switch (slot.id) {
    case 'gdg_small_hp': game.healPlayer(player, player.maxHp * 0.33); break;
    case 'gdg_large_hp': game.healPlayer(player, player.maxHp); break;
    case 'gdg_mana_regen': player.effects.mana_regen_pot = 10.0; break;
    case 'gdg_mana_pot': player.mana = player.maxMana; break;
    case 'gdg_crystal_pot': game.gainUltimateEnergy(player, 20); break;
    case 'gdg_battle_horn':
      for (const p of game.players) {
        if (!p.downed && Math.hypot(p.x - player.x, p.y - player.y) <= 25 * BLOCK) p.effects.battle_horn = 15.0;
      }
      break;
    case 'gdg_prelude': player.effects.prelude = 10.0; break;
    case 'gdg_reborn_heart':
      player.hp = Math.max(1, player.hp * 0.67);
      player.effects.reborn_heart = 20.0;
      break;
    case 'gdg_overload':
      player.mana *= 0.4;
      player.effects.overload = 10.0;
      break;
    case 'gdg_nature_pot':
      for (const k of ['burn', 'freeze', 'paralysis', 'poison', 'seal', 'chaos', 'decay']) player.effects[k] = 0;
      break;
    case 'gdg_phantom_dive': {
      const m = game.getNearestMonster(player.x, player.y, 15 * BLOCK);
      if (m) { player.x = m.x - 24; player.y = m.y; }
      player.effects.invis = 3.0;
      break;
    }
    case 'gdg_acedia':
      for (const m of game.getMonstersInRadius(player.x, player.y, 15 * BLOCK)) m.effects.acedia = 15.0;
      break;
    case 'gdg_nihility_gaze':
      for (const m of game.getMonstersInRadius(player.x, player.y, 10 * BLOCK)) m.effects.chaos = 10.0;
      break;
    case 'gdg_jump_pad':
      player.x = Math.max(48, Math.min(game.worldPx - 48, player.x + Math.cos(aimAngle) * 260));
      player.y = Math.max(48, Math.min(game.worldPx - 48, player.y + Math.sin(aimAngle) * 260));
      break;
    case 'gdg_explosive_trap':
      game.traps.push({ kind: 'explosive', x: player.x, y: player.y, life: 200 });
      break;
    case 'gdg_stun_trap':
      game.traps.push({ kind: 'stun', x: player.x, y: player.y, life: 200 });
      break;
    case 'gdg_crystal_shield':
      player.effects.parry_invuln = 1.0;
      break;
    case 'gdg_demon_dice': {
      player.ultEnergy = Math.max(0, (player.ultEnergy || 0) - 10);
      const roll = 1 + Math.floor(Math.random() * 6);
      if (roll === 6) {
        player.ultEnergy = 0;
        game.spawnFloatingText(player.x, player.y - 52, '🎲 惡魔骰擲出 6：能量全數歸零!', '#CC1111', true);
      } else {
        const gain = [0, 0, 10, 30, 40, 50][roll];
        game.gainUltimateEnergy(player, gain);
        game.spawnFloatingText(player.x, player.y - 52, `🎲 惡魔骰擲出 ${roll}：+${gain} 能量!`, '#ECC94B', true);
      }
      break;
    }
    case 'gdg_lucky_coin':
      if (Math.random() < 0.5) {
        player.effects.lucky_heads = 20.0;
        game.spawnFloatingText(player.x, player.y - 50, '🪙 幸運幣【頭】：20s 速度 +50%!', '#F6E05E', true);
      } else {
        player.atkCd = 2.0;
        game.spawnFloatingText(player.x, player.y - 50, '🪙 幸運幣【尾】：自身眩暈!', '#FC8181', true);
      }
      break;
    case 'gdg_escape_btn':
      player.hp = Math.max(1, player.hp * 0.85);
      player.combatTimer = 0;
      break;
    case 'gdg_grenade': {
      const gx = player.x + Math.cos(aimAngle) * 180;
      const gy = player.y + Math.sin(aimAngle) * 180;
      game.createExplosionRing(gx, gy, 5 * BLOCK, '#FF7733');
      for (const m of game.getMonstersInRadius(gx, gy, 5 * BLOCK)) {
        game.dealTrueDamage(m, 10.0, player, '#FF7733');
      }
      for (const r of game.world.resources) {
        if (r.hp > 0 && Math.hypot(r.x - gx, r.y - gy) <= 5 * BLOCK) {
          game.damageResourceNode(r, 999, player);
        }
      }
      break;
    }
    case 'gdg_ice_cage':
    case 'gdg_ice_barrier':
      game.createExplosionRing(player.x, player.y, 175, '#36D6FF');
      player.extraHealth = Math.max(player.extraHealth || 0, 20);
      for (const m of game.getMonstersInRadius(player.x, player.y, 175)) {
        m.effects.freeze = 7.0;
      }
      break;
  }
  game.recomputePlayer(player);
}

function angleDiff(a, b) {
  let d = a - b;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return Math.abs(d);
}

function pointToSegmentDist(px, py, x1, y1, x2, y2) {
  const vx = x2 - x1, vy = y2 - y1;
  const wx = px - x1, wy = py - y1;
  const c1 = wx * vx + wy * vy;
  if (c1 <= 0) return Math.hypot(px - x1, py - y1);
  const c2 = vx * vx + vy * vy;
  if (c2 <= c1) return Math.hypot(px - x2, py - y2);
  const b = c1 / c2;
  return Math.hypot(px - (x1 + b * vx), py - (y1 + b * vy));
}

function resolveSwingColor(wpn, st) {
  if (wpn.id === 'bladed_shield') return ELEMENTS[st.bsElem || 'fire']?.color || '#FF4D36';
  if (wpn.nameColor) return wpn.nameColor;
  for (const ek of CLASSICAL_ELEMENTS.concat(['light', 'dark'])) {
    if ((st.em[ek] || 0) >= 3) return ELEMENTS[ek].color;
  }
  return '#EDF2F7';
}

__exports.performPrimaryAttack = performPrimaryAttack;
__exports.performRightClickSkill = performRightClickSkill;
__exports.fireBowShot = fireBowShot;
__exports.triggerShieldBlockKey = triggerShieldBlockKey;
__exports.triggerWeaponSkillE = triggerWeaponSkillE;
__exports.triggerWeaponDoubleE = triggerWeaponDoubleE;
__exports.triggerUltimate = triggerUltimate;
__exports.castEquippedSpell = castEquippedSpell;
__exports.useEquippedGadget = useEquippedGadget;
__exports.pointToSegmentDist = pointToSegmentDist;
  };

  // ==================== MODULE: ./systems/metaSaveSystem.js ====================
  __factories["./systems/metaSaveSystem.js"] = function(__exports, __require) {
// Meta-Progression Save System (LocalStorage): Six-Stats, Resonance (20/100), Gold Shop, Presets & Keybinds
const { DEFAULT_KEYBINDS, RESONANCE_CAP, RESONANCE_OVERFLOW_GOLD, MAX_COST } = __require("./constants.js");
const { WEAPONS, WEAPON_MAP } = __require("./data/weapons.js");
const { computeLoadoutCost, getMetaSkillPointBudget } = __require("./engine/statsEngine.js");

const SAVE_KEY = 'devas_web_chronicles_save_v1';

function createDefaultMetaSave() {
  const starterWeapons = WEAPONS.filter(w => w.starter).map(w => w.id);
  return {
    playerName: '冒險者_' + Math.floor(100 + Math.random() * 900),
    metaLevel: 1,
    metaXp: 0,
    gold: 250, // Small starter gold so new players can try buying a 1-Cost Perk/Spell/Ability Item in Meta Shop!
    metaStats: {
      health: 0,
      defense: 0,
      strength: 0,
      mana: 0,
      stamina: 0,
      speed: 0
    },
    selectedUltimate: 'ult_rampage',
    unlockedWeapons: [...starterWeapons],
    resonance: {}, // weaponId -> integer count (20 unlocks Legendary, 100 unlocks Mythic)
    unlockedPerks: [],
    unlockedSpells: [],
    unlockedAbilityItems: [],
    startingLoadout: {
      mainWeapons: ['broken_odachi', 'archers_bow', 'scholar_wand'],
      offhands: [],
      spells: [],
      abilityItems: [],
      perks: []
    },
    presets: [null, null, null, null],
    keybinds: { ...DEFAULT_KEYBINDS },
    totalRuns: 0,
    totalBossKills: 0
  };
}

function loadMetaSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return createDefaultMetaSave();
    const parsed = JSON.parse(raw);
    const base = createDefaultMetaSave();
    const merged = {
      ...base,
      ...parsed,
      metaStats: { ...base.metaStats, ...(parsed.metaStats || {}) },
      resonance: { ...(parsed.resonance || {}) },
      startingLoadout: { ...base.startingLoadout, ...(parsed.startingLoadout || {}) },
      keybinds: { ...base.keybinds, ...(parsed.keybinds || {}) }
    };
    // Ensure all 3 Common starter weapons are always unlocked
    for (const w of WEAPONS) {
      if (w.starter && !merged.unlockedWeapons.includes(w.id)) {
        merged.unlockedWeapons.push(w.id);
      }
    }
    return merged;
  } catch {
    return createDefaultMetaSave();
  }
}

function saveMetaSave(meta) {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(meta));
  } catch (e) {
    console.warn('Save failed:', e);
  }
}

function getAllocatedMetaPoints(meta) {
  return Object.values(meta.metaStats || {}).reduce((a, b) => a + b, 0);
}

function allocateMetaStat(meta, statKey, delta) {
  const cur = meta.metaStats[statKey] || 0;
  const next = cur + delta;
  if (next < 0 || next > 6) return false; // Max 6 points per stat!
  const budget = getMetaSkillPointBudget(meta.metaLevel);
  const used = getAllocatedMetaPoints(meta);
  if (delta > 0 && used + delta > budget) return false;
  meta.metaStats[statKey] = next;
  saveMetaSave(meta);
  return true;
}

function resetMetaStats(meta) {
  for (const k of Object.keys(meta.metaStats)) meta.metaStats[k] = 0;
  saveMetaSave(meta);
}

function addMetaXpAndGold(meta, xpGain, goldGain) {
  meta.gold = Math.max(0, Math.round((meta.gold || 0) + goldGain));
  meta.metaXp = (meta.metaXp || 0) + xpGain;
  let leveledUp = false;
  while (meta.metaLevel < 100) {
    const req = 120 + meta.metaLevel * 45;
    if (meta.metaXp >= req) {
      meta.metaXp -= req;
      meta.metaLevel += 1;
      leveledUp = true;
    } else {
      break;
    }
  }
  saveMetaSave(meta);
  return leveledUp;
}

// Record Boss Legendary/Mythic Resonance (+1) or convert overflow into Gold!
function grantBossWeaponResonance(meta, weaponId) {
  const wDef = WEAPON_MAP[weaponId];
  if (!wDef) return { status: 'invalid', goldBonus: 0 };

  const isMythic = wDef.rarity === 'mythic';
  const cap = isMythic ? RESONANCE_CAP.mythic : RESONANCE_CAP.legendary;
  const overflowGold = isMythic ? RESONANCE_OVERFLOW_GOLD.mythic : RESONANCE_OVERFLOW_GOLD.legendary;

  if (meta.unlockedWeapons.includes(weaponId) || (meta.resonance[weaponId] || 0) >= cap) {
    meta.resonance[weaponId] = cap;
    if (!meta.unlockedWeapons.includes(weaponId)) meta.unlockedWeapons.push(weaponId);
    meta.gold += overflowGold;
    saveMetaSave(meta);
    return { status: 'overflow_gold', goldBonus: overflowGold, current: cap, cap };
  }

  meta.resonance[weaponId] = (meta.resonance[weaponId] || 0) + 1;
  const cur = meta.resonance[weaponId];
  let unlockedNow = false;
  if (cur >= cap) {
    if (!meta.unlockedWeapons.includes(weaponId)) {
      meta.unlockedWeapons.push(weaponId);
    }
    unlockedNow = true;
  }
  saveMetaSave(meta);
  return { status: unlockedNow ? 'unlocked_now' : 'progress', goldBonus: 0, current: cur, cap };
}

// Extract <= Epic crafted/obtained weapons permanently (even on team wipe!)
function extractCraftedWeaponsToMeta(meta, weaponIds) {
  const newlyUnlocked = [];
  for (const wId of weaponIds) {
    const wDef = WEAPON_MAP[wId];
    if (!wDef) continue;
    if (wDef.rarity === 'legendary' || wDef.rarity === 'mythic') continue;
    if (!meta.unlockedWeapons.includes(wId)) {
      meta.unlockedWeapons.push(wId);
      newlyUnlocked.push(wDef.name);
    }
  }
  saveMetaSave(meta);
  return newlyUnlocked;
}

function validateStartingLoadout(meta) {
  const lo = meta.startingLoadout;
  lo.mainWeapons = (lo.mainWeapons || []).filter(id => meta.unlockedWeapons.includes(id)).slice(0, 3);
  if (lo.mainWeapons.length === 0) lo.mainWeapons = ['broken_odachi'];
  lo.offhands = (lo.offhands || []).filter(id => meta.unlockedWeapons.includes(id)).slice(0, 2);
  lo.spells = (lo.spells || []).filter(id => meta.unlockedSpells.includes(id));
  lo.abilityItems = (lo.abilityItems || []).filter(id => meta.unlockedAbilityItems.includes(id));
  lo.perks = (lo.perks || []).filter(id => meta.unlockedPerks.includes(id));
  while (computeLoadoutCost(lo) > MAX_COST && lo.perks.length > 0) lo.perks.pop();
  while (computeLoadoutCost(lo) > MAX_COST && lo.abilityItems.length > 0) lo.abilityItems.pop();
  while (computeLoadoutCost(lo) > MAX_COST && lo.spells.length > 0) lo.spells.pop();
  while (computeLoadoutCost(lo) > MAX_COST && lo.offhands.length > 0) lo.offhands.pop();
  while (computeLoadoutCost(lo) > MAX_COST && lo.mainWeapons.length > 1) lo.mainWeapons.pop();
}

__exports.createDefaultMetaSave = createDefaultMetaSave;
__exports.loadMetaSave = loadMetaSave;
__exports.saveMetaSave = saveMetaSave;
__exports.getAllocatedMetaPoints = getAllocatedMetaPoints;
__exports.allocateMetaStat = allocateMetaStat;
__exports.resetMetaStats = resetMetaStats;
__exports.addMetaXpAndGold = addMetaXpAndGold;
__exports.grantBossWeaponResonance = grantBossWeaponResonance;
__exports.extractCraftedWeaponsToMeta = extractCraftedWeaponsToMeta;
__exports.validateStartingLoadout = validateStartingLoadout;
  };

  // ==================== MODULE: ./ui/hudAndMenus.js ====================
  __factories["./ui/hudAndMenus.js"] = function(__exports, __require) {
// Complete UI Controller: Meta Hub (Loadout, Resonance, 6-Stats, 15 Ultimates, Gold Shop, Keybinds, 5P Co-op)
// & In-Run HUD (4 Resource Bars, Effect Timers, Minimap, Shared Materials, [B] Build, [C] Craft, [Tab] Backpack, 3-Choice, Settlement)

const { MAX_COST, MAX_MAIN_WEAPONS, MAX_OFFHANDS, RARITY, SIX_STATS, MATERIALS, RESONANCE_CAP, RUN_DURATION_SEC, ELEMENTS } = __require("./constants.js");
const { WEAPONS, WEAPON_MAP, getWeaponAbilityList, getWeaponStatLine } = __require("./data/weapons.js");
const { PERKS, PERK_MAP, SIGNATURES, SIGNATURE_MAP, ABILITY_ITEMS, ABILITY_ITEM_MAP, SPELLS, SPELL_MAP, GADGET_MAP, ULTIMATES, ULTIMATE_MAP } = __require("./data/items_perks.js");
const { BUILDINGS, CRAFTING_RECIPES } = __require("./data/recipes_buildings.js");
const { computeLoadoutCost, canFitInCost, getMetaSkillPointBudget } = __require("./engine/statsEngine.js");
const { saveMetaSave, getAllocatedMetaPoints, allocateMetaStat, resetMetaStats, validateStartingLoadout } = __require("./systems/metaSaveSystem.js");
const { hasResources, isNearArcaneForge, executeCraftingRecipe } = __require("./systems/buildCraftSystem.js");
const { EFFECT_LABELS } = __require("./game.js");

class DevasUIController {
  constructor(meta, net, onStartRun) {
    this.meta = meta;
    this.net = net;
    this.onStartRun = onStartRun;
    this.game = null;
    this.activeMetaTab = 'armory';
    this.activeShopSub = 'perk';
    this.activeInRunPanel = null; // 'backpack' | 'build' | 'craft' | null
    this.capturingKeyFor = null;
    this.aiCompanions = 0;

    this._bindDom();
    this.renderMetaHub();
  }

  attachGame(game) {
    this.game = game;
  }

  _bindDom() {
    this.elHub = document.getElementById('meta-hub');
    this.elHud = document.getElementById('inrun-hud');
    this.elPanelOverlay = document.getElementById('inrun-panel-overlay');
    this.elPanelContent = document.getElementById('inrun-panel-content');
    this.elLevelModal = document.getElementById('levelup-modal');
    this.elSettlementModal = document.getElementById('settlement-modal');
    this.elToast = document.getElementById('toast-banner');

    // Meta tab switcher
    document.querySelectorAll('[data-meta-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.activeMetaTab = btn.dataset.metaTab;
        document.querySelectorAll('[data-meta-tab]').forEach(b => b.classList.toggle('active', b === btn));
        this.renderMetaHub();
      });
    });

    // Co-op Room & Start Run controls
    document.getElementById('btn-host-room').addEventListener('click', () => {
      const code = document.getElementById('inp-room-code').value.trim() || 'DEVAS1';
      this.meta.playerName = document.getElementById('inp-player-name').value.trim() || this.meta.playerName;
      saveMetaSave(this.meta);
      this.net.localName = this.meta.playerName;
      this.net.connectRoom(code, this.meta.playerName, true, (st) => this.setLobbyStatus(st));
    });

    document.getElementById('btn-join-room').addEventListener('click', () => {
      const code = document.getElementById('inp-room-code').value.trim() || 'DEVAS1';
      this.meta.playerName = document.getElementById('inp-player-name').value.trim() || this.meta.playerName;
      saveMetaSave(this.meta);
      this.net.localName = this.meta.playerName;
      this.net.connectRoom(code, this.meta.playerName, false, (st) => this.setLobbyStatus(st));
    });

    document.getElementById('sel-ai-companions').addEventListener('change', (e) => {
      this.aiCompanions = Number(e.target.value || 0);
    });

    document.getElementById('btn-start-run').addEventListener('click', () => {
      const runSeed = 20261203;
      if (this.net.connected) {
        this.net.send({ type: 'host_start_run', seed: runSeed });
      }
      this._enterRunWithSeed(runSeed);
    });

    this.net.onEvent = (msg) => {
      if (msg.type === 'host_start_run' && !this.game?.running) {
        this._enterRunWithSeed(msg.seed || 20261203);
      }
    };

    // Quick HUD buttons
    document.getElementById('hud-btn-build').addEventListener('click', () => this.togglePanel('build'));
    document.getElementById('hud-btn-craft').addEventListener('click', () => this.togglePanel('craft'));
    document.getElementById('hud-btn-backpack').addEventListener('click', () => this.togglePanel('backpack'));
    document.getElementById('hud-btn-retreat').addEventListener('click', () => {
      if (this.game?.running) {
        this.game.finishRun(false, '主動啟動撤離結算（當局已鍛造史詩以下裝備與 Boss 共鳴全數保留）！');
      }
    });

    this.net.onRosterChange = (peers, isHost) => {
      this.setLobbyStatus(
        `房間 [${this.net.roomCode}] 連線人數: ${peers.length + 1}/5 (${isHost ? '房主' : '隊員'}) — 隊友: ${peers.map(p => p.name).join(', ') || '等待加入'}`
      );
    };
  }

  _enterRunWithSeed(seed) {
    this.meta.playerName = document.getElementById('inp-player-name').value.trim() || this.meta.playerName;
    validateStartingLoadout(this.meta);
    saveMetaSave(this.meta);
    this.elHub.classList.add('hidden');
    this.elHud.classList.remove('hidden');
    this.onStartRun({ aiCompanions: this.aiCompanions, seed });
  }

  setLobbyStatus(txt) {
    const el = document.getElementById('coop-status-text');
    if (el) el.textContent = txt;
  }

  showToast(msg) {
    if (!this.elToast) return;
    this.elToast.textContent = msg;
    this.elToast.classList.remove('hidden');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => this.elToast.classList.add('hidden'), 4200);
  }

  isCapturingKeybind(e) {
    if (!this.capturingKeyFor) return false;
    e.preventDefault();
    if (e.code !== 'Escape') {
      this.meta.keybinds[this.capturingKeyFor] = e.code;
      saveMetaSave(this.meta);
    }
    this.capturingKeyFor = null;
    this.renderMetaHub();
    return true;
  }

  // ===================== META HUB RENDERING =====================
  renderMetaHub() {
    validateStartingLoadout(this.meta);
    document.getElementById('inp-player-name').value = this.meta.playerName || '冒險者';
    const reqXp = 120 + this.meta.metaLevel * 45;
    const costUsed = computeLoadoutCost(this.meta.startingLoadout);
    document.getElementById('meta-header-stats').innerHTML = `
      <span class="pill gold">🪙 金幣: <b>${this.meta.gold}</b></span>
      <span class="pill xp">⭐ 局外等級: <b>Lv.${this.meta.metaLevel}/100</b> (${Math.floor(this.meta.metaXp)}/${reqXp} XP)</span>
      <span class="pill cost ${costUsed >= MAX_COST ? 'warn' : ''}">⚖️ 出戰 Cost: <b>${costUsed} / ${MAX_COST}</b></span>
      <span class="pill">🏆 累計討伐首領: <b>${this.meta.totalBossKills || 0}</b></span>
    `;

    const body = document.getElementById('meta-tab-body');
    if (this.activeMetaTab === 'armory') {
      this._renderMetaArmoryTab(body);
    } else if (this.activeMetaTab === 'stats_ult') {
      this._renderMetaStatsAndUltTab(body);
    } else if (this.activeMetaTab === 'shop') {
      this._renderMetaShopTab(body);
    } else if (this.activeMetaTab === 'settings') {
      this._renderMetaSettingsTab(body);
    }
  }

  _renderWeaponCardHtml(w, actionBtnHtml = '', extraBadge = '') {
    const rCol = w.nameColor || RARITY[w.rarity].color;
    const abilities = getWeaponAbilityList(w);
    return `
      <div class="item-card" style="border-color:${rCol}66; background:${RARITY[w.rarity].bg}">
        <div class="item-card-head">
          <strong style="color:${rCol}">${w.name} <small>(${w.en})</small></strong>
          <span class="cost-tag">${w.cost} Cost</span>
        </div>
        <div class="item-sub">${RARITY[w.rarity].name} · ${getWeaponStatLine(w)} ${extraBadge}</div>
        <div class="item-lore">"${w.lore || ''}"</div>
        <div class="ability-list">
          ${abilities.map(a => `<div><span class="ab-trig">[${a.trigger}] ${a.name}：</span>${a.desc}</div>`).join('')}
        </div>
        ${actionBtnHtml ? `<div class="item-actions">${actionBtnHtml}</div>` : ''}
      </div>
    `;
  }

  _renderMetaArmoryTab(container) {
    const lo = this.meta.startingLoadout;
    const costUsed = computeLoadoutCost(lo);

    const eqMainHtml = lo.mainWeapons.map((id, idx) => {
      const w = WEAPON_MAP[id];
      return `<span class="eq-chip" style="border-color:${w.nameColor || RARITY[w.rarity].color}">
        [${idx + 1}] ${w.name} (${w.cost}C)
        ${lo.mainWeapons.length > 1 ? `<button data-unequip-main="${idx}">✕</button>` : ''}
      </span>`;
    }).join('');

    const eqOffHtml = lo.offhands.map((id, idx) => {
      const w = WEAPON_MAP[id];
      return `<span class="eq-chip" style="border-color:${w.nameColor || RARITY[w.rarity].color}">
        副手${idx + 1}: ${w.name} (${w.cost}C)
        <button data-unequip-off="${idx}">✕</button>
      </span>`;
    }).join('') || '<span class="muted">無副手 (可裝盾牌或雙持匕首/副手弓)</span>';

    const eqOtherHtml = [
      ...lo.spells.map(id => `<span class="eq-chip" style="border-color:#63B3ED">法術: ${SPELL_MAP[id]?.name} (${SPELL_MAP[id]?.cost}C) <button data-unequip-spell="${id}">✕</button></span>`),
      ...lo.abilityItems.map(id => `<span class="eq-chip" style="border-color:#ECC94B">能力物: ${ABILITY_ITEM_MAP[id]?.name} (${ABILITY_ITEM_MAP[id]?.cost}C) <button data-unequip-ab="${id}">✕</button></span>`),
      ...lo.perks.map(id => `<span class="eq-chip" style="border-color:#B794F4">Perk: ${PERK_MAP[id]?.name} (${PERK_MAP[id]?.cost}C) <button data-unequip-perk="${id}">✕</button></span>`)
    ].join('') || '<span class="muted">可於下方或「金幣商店」解鎖並掛載法術、能力物品與任意數量 Perk</span>';

    // Unlocked equippable items (Spells / Ability Items / Perks)
    const unlockedExtras = [
      ...this.meta.unlockedSpells.filter(id => !lo.spells.includes(id)).map(id => ({ kind: 'spell', item: SPELL_MAP[id] })),
      ...this.meta.unlockedAbilityItems.filter(id => !lo.abilityItems.includes(id)).map(id => ({ kind: 'ab', item: ABILITY_ITEM_MAP[id] })),
      ...this.meta.unlockedPerks.filter(id => !lo.perks.includes(id)).map(id => ({ kind: 'perk', item: PERK_MAP[id] }))
    ].filter(x => x.item);

    const weaponsHtml = WEAPONS.map(w => {
      const unlocked = this.meta.unlockedWeapons.includes(w.id);
      const inMain = lo.mainWeapons.includes(w.id);
      const inOff = lo.offhands.includes(w.id);
      let badge = '';
      let btn = '';

      if (w.rarity === 'legendary' || w.rarity === 'mythic') {
        const cap = w.rarity === 'mythic' ? RESONANCE_CAP.mythic : RESONANCE_CAP.legendary;
        const cur = unlocked ? cap : (this.meta.resonance[w.id] || 0);
        badge = `<span class="res-badge">✦ 共鳴 ${cur}/${cap}</span>`;
      }

      if (unlocked) {
        const btns = [];
        if (!inMain && w.category !== 'shield') {
          btns.push(`<button class="btn-sm" data-eq-main="${w.id}">裝備主武器</button>`);
        }
        if (!inOff && w.offhandCapable) {
          btns.push(`<button class="btn-sm alt" data-eq-off="${w.id}">裝備副手</button>`);
        }
        if (inMain || inOff) {
          btns.push(`<span class="equipped-tag">✓ 已上陣</span>`);
        }
        btn = btns.join(' ');
      } else if (w.rarity === 'legendary' || w.rarity === 'mythic') {
        const cap = w.rarity === 'mythic' ? 100 : 20;
        btn = `<span class="locked-tag">🔒 僅限局內 Boss 掉落 (滿 ${cap} 共鳴永久解鎖)</span>`;
      } else {
        btn = `<span class="locked-tag">⚒️ 局內 [C] 鍛造合成後即可永久帶出解鎖</span>`;
      }
      return this._renderWeaponCardHtml(w, btn, badge);
    }).join('');

    container.innerHTML = `
      <div class="loadout-box">
        <div class="loadout-row">
          <div><strong>當前出戰配置 (Cost: ${costUsed}/${MAX_COST})</strong></div>
          <div class="preset-btns">
            ${[0, 1, 2, 3].map(i => `
              <button class="btn-xs" data-save-preset="${i}">存配置${i + 1}</button>
              ${this.meta.presets[i] ? `<button class="btn-xs alt" data-load-preset="${i}">讀${i + 1}</button>` : ''}
            `).join('')}
          </div>
        </div>
        <div class="loadout-row"><b>主武器 (${lo.mainWeapons.length}/3):</b> ${eqMainHtml}</div>
        <div class="loadout-row"><b>副手 (${lo.offhands.length}/2):</b> ${eqOffHtml}</div>
        <div class="loadout-row"><b>法術 / 能力物品 / Perk (無數量上限):</b> ${eqOtherHtml}</div>
        ${unlockedExtras.length > 0 ? `
          <div class="loadout-row">
            <b>倉庫待掛載項目:</b>
            ${unlockedExtras.map(({ kind, item }) => `
              <button class="btn-xs" data-eq-extra="${kind}:${item.id}" title="${item.desc}">+ ${item.name} (${item.cost}C)</button>
            `).join('')}
          </div>
        ` : ''}
      </div>
      <h3 class="sec-title">全原版 Devas 武器與盾牌圖鑑（共 ${WEAPONS.length} 件 · 固定屬性零隨機詞條）</h3>
      <div class="card-grid">${weaponsHtml}</div>
    `;

    // Bind Armory actions
    container.querySelectorAll('[data-unequip-main]').forEach(b => b.onclick = () => {
      lo.mainWeapons.splice(Number(b.dataset.unequipMain), 1);
      saveMetaSave(this.meta); this.renderMetaHub();
    });
    container.querySelectorAll('[data-unequip-off]').forEach(b => b.onclick = () => {
      lo.offhands.splice(Number(b.dataset.unequipOff), 1);
      saveMetaSave(this.meta); this.renderMetaHub();
    });
    container.querySelectorAll('[data-unequip-spell]').forEach(b => b.onclick = () => {
      lo.spells = lo.spells.filter(x => x !== b.dataset.unequipSpell);
      saveMetaSave(this.meta); this.renderMetaHub();
    });
    container.querySelectorAll('[data-unequip-ab]').forEach(b => b.onclick = () => {
      lo.abilityItems = lo.abilityItems.filter(x => x !== b.dataset.unequipAb);
      saveMetaSave(this.meta); this.renderMetaHub();
    });
    container.querySelectorAll('[data-unequip-perk]').forEach(b => b.onclick = () => {
      lo.perks = lo.perks.filter(x => x !== b.dataset.unequipPerk);
      saveMetaSave(this.meta); this.renderMetaHub();
    });
    container.querySelectorAll('[data-eq-main]').forEach(b => b.onclick = () => {
      const w = WEAPON_MAP[b.dataset.eqMain];
      if (lo.mainWeapons.length >= MAX_MAIN_WEAPONS) return this.showToast('主武器最多裝備 3 把！');
      if (!canFitInCost(lo, w.cost)) return this.showToast(`超過 Max Cost ${MAX_COST} 上限！`);
      lo.mainWeapons.push(w.id);
      saveMetaSave(this.meta); this.renderMetaHub();
    });
    container.querySelectorAll('[data-eq-off]').forEach(b => b.onclick = () => {
      const w = WEAPON_MAP[b.dataset.eqOff];
      if (lo.offhands.length >= MAX_OFFHANDS) return this.showToast('副手最多裝備 2 件！');
      if (!canFitInCost(lo, w.cost)) return this.showToast(`超過 Max Cost ${MAX_COST} 上限！`);
      lo.offhands.push(w.id);
      saveMetaSave(this.meta); this.renderMetaHub();
    });
    container.querySelectorAll('[data-eq-extra]').forEach(b => b.onclick = () => {
      const [kind, id] = b.dataset.eqExtra.split(':');
      const map = kind === 'spell' ? SPELL_MAP : kind === 'ab' ? ABILITY_ITEM_MAP : PERK_MAP;
      const item = map[id];
      if (!canFitInCost(lo, item.cost)) return this.showToast(`超過 Max Cost ${MAX_COST} 上限！`);
      if (kind === 'spell') lo.spells.push(id);
      else if (kind === 'ab') lo.abilityItems.push(id);
      else lo.perks.push(id);
      saveMetaSave(this.meta); this.renderMetaHub();
    });
    container.querySelectorAll('[data-save-preset]').forEach(b => b.onclick = () => {
      const idx = Number(b.dataset.savePreset);
      this.meta.presets[idx] = JSON.parse(JSON.stringify(lo));
      saveMetaSave(this.meta); this.showToast(`已儲存至配置槽 ${idx + 1}！`); this.renderMetaHub();
    });
    container.querySelectorAll('[data-load-preset]').forEach(b => b.onclick = () => {
      const idx = Number(b.dataset.loadPreset);
      if (this.meta.presets[idx]) {
        this.meta.startingLoadout = JSON.parse(JSON.stringify(this.meta.presets[idx]));
        validateStartingLoadout(this.meta);
        saveMetaSave(this.meta); this.renderMetaHub();
      }
    });
  }

  _renderMetaStatsAndUltTab(container) {
    const budget = getMetaSkillPointBudget(this.meta.metaLevel);
    const used = getAllocatedMetaPoints(this.meta);

    container.innerHTML = `
      <div class="split-2">
        <div class="panel-card">
          <h3>✎ 原版 Devas 六維基礎加點 (可用點數: ${budget - used} / ${budget})</h3>
          <p class="muted">局外 Lv.1 初始 2 點，每升 10 級 +1 點，Lv.100 滿額 12 點；每項屬性最多點 6 點（不佔裝備 Cost）。</p>
          <div class="stat-alloc-list">
            ${SIX_STATS.map(st => {
              const val = this.meta.metaStats[st.id] || 0;
              return `
                <div class="stat-alloc-row">
                  <div>
                    <strong>${st.name}</strong> <span class="pill">${val} / 6</span>
                    <div class="muted">${st.desc}</div>
                  </div>
                  <div class="stat-btns">
                    <button class="btn-sm alt" data-stat-sub="${st.id}">-</button>
                    <button class="btn-sm" data-stat-add="${st.id}">+</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
          <button class="btn-sm alt" id="btn-reset-stats" style="margin-top:10px;">重置全部加點</button>
        </div>

        <div class="panel-card">
          <h3>🌟 選擇終極技能 Ultimate (全 15 種原版大絕 · 10 倍能量制)</h3>
          <p class="muted">每擊殺 1 隻魔物獲得 +1 點能量，蓄滿 50～90 點按 [Q] 釋放（五人合作已全面關閉對隊友誤傷）。</p>
          <div class="ult-list">
            ${ULTIMATES.map(u => {
              const active = this.meta.selectedUltimate === u.id;
              return `
                <div class="ult-card ${active ? 'selected' : ''}" data-pick-ult="${u.id}">
                  <div class="item-card-head">
                    <strong style="color:${u.color}">${u.name}</strong>
                    <span class="cost-tag">⚡ ${u.chargeCost} 能量</span>
                  </div>
                  <div class="item-sub">${u.desc}</div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll('[data-stat-add]').forEach(b => b.onclick = () => {
      allocateMetaStat(this.meta, b.dataset.statAdd, 1); this.renderMetaHub();
    });
    container.querySelectorAll('[data-stat-sub]').forEach(b => b.onclick = () => {
      allocateMetaStat(this.meta, b.dataset.statSub, -1); this.renderMetaHub();
    });
    container.querySelector('#btn-reset-stats').onclick = () => {
      resetMetaStats(this.meta); this.renderMetaHub();
    };
    container.querySelectorAll('[data-pick-ult]').forEach(el => el.onclick = () => {
      this.meta.selectedUltimate = el.dataset.pickUlt;
      saveMetaSave(this.meta); this.renderMetaHub();
    });
  }

  _renderMetaShopTab(container) {
    const sub = this.activeShopSub;
    const catalog = sub === 'perk' ? PERKS : sub === 'spell' ? SPELLS : ABILITY_ITEMS;
    const unlockedList = sub === 'perk' ? this.meta.unlockedPerks
      : sub === 'spell' ? this.meta.unlockedSpells : this.meta.unlockedAbilityItems;

    container.innerHTML = `
      <div class="shop-subtabs">
        <button class="btn-sm ${sub === 'perk' ? '' : 'alt'}" data-shop-sub="perk">普通 Perk (${this.meta.unlockedPerks.length}/${PERKS.length})</button>
        <button class="btn-sm ${sub === 'spell' ? '' : 'alt'}" data-shop-sub="spell">法術 Spells (${this.meta.unlockedSpells.length}/${SPELLS.length})</button>
        <button class="btn-sm ${sub === 'ab' ? '' : 'alt'}" data-shop-sub="ab">能力物品 Ability Items (${this.meta.unlockedAbilityItems.length}/${ABILITY_ITEMS.length})</button>
        <span class="pill gold" style="margin-left:auto;">持有金幣: 🪙 ${this.meta.gold}</span>
      </div>
      <div class="card-grid" style="margin-top:12px;">
        ${catalog.map(item => {
          const owned = unlockedList.includes(item.id);
          return `
            <div class="item-card" style="border-color:${item.color || '#63B3ED'}66">
              <div class="item-card-head">
                <strong style="color:${item.color || '#EDF2F7'}">${item.name}</strong>
                <span class="cost-tag">${item.cost} Cost</span>
              </div>
              <div class="item-sub">${item.desc}</div>
              <div class="item-actions">
                ${owned
                  ? `<span class="equipped-tag">✓ 已永久解鎖 (可於武器庫配裝上陣)</span>`
                  : `<button class="btn-sm" data-buy-item="${item.id}">🪙 ${item.goldPrice} 金幣購買</button>`
                }
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;

    container.querySelectorAll('[data-shop-sub]').forEach(b => b.onclick = () => {
      this.activeShopSub = b.dataset.shopSub; this.renderMetaHub();
    });
    container.querySelectorAll('[data-buy-item]').forEach(b => b.onclick = () => {
      const id = b.dataset.buyItem;
      const item = catalog.find(x => x.id === id);
      if (!item) return;
      if (this.meta.gold < item.goldPrice) return this.showToast('金幣不足！進局擊殺魔物或刷滿共鳴可賺取大量金幣！');
      this.meta.gold -= item.goldPrice;
      unlockedList.push(item.id);
      // Auto-equip if fits Cost 20!
      if (canFitInCost(this.meta.startingLoadout, item.cost)) {
        if (sub === 'perk') this.meta.startingLoadout.perks.push(item.id);
        else if (sub === 'spell') this.meta.startingLoadout.spells.push(item.id);
        else this.meta.startingLoadout.abilityItems.push(item.id);
      }
      saveMetaSave(this.meta);
      this.showToast(`成功解鎖「${item.name}」！`);
      this.renderMetaHub();
    });
  }

  _renderMetaSettingsTab(container) {
    const labels = [
      ['skillE', '武器 / 盾刃 / 戰旗主動技 (預設 E，取代原版 Shift；支援雙擊 E)'],
      ['shieldBlock', '副手盾牌獨立格擋 / 完美格擋 (預設 F)'],
      ['dash', '短距離衝刺 Dash (預設 Space)'],
      ['ultimate', '施放終極技能 Ultimate (預設 Q)'],
      ['spell', '施放法術 Spell (預設 R)'],
      ['gadget', '使用道具 Gadget (預設 G)'],
      ['abilitySlot', '切換激活能力物品槽 (預設 V)'],
      ['offhandSwap', '切換副手 1 / 2 (預設 X)'],
      ['autoAim', '切換自動 / 手動游標瞄準 (預設 T)'],
      ['buildMenu', '開啟建造選單 (預設 B)'],
      ['craftMenu', '開啟合成與魔晶鍛造面板 (預設 C)'],
      ['backpack', '開啟局內無限背包與配裝面板 (預設 Tab)'],
      ['manaCharge', '長按突破 BaseMana 強行聚魔 (預設 ShiftLeft)']
    ];
    container.innerHTML = `
      <div class="panel-card">
        <h3>⌨️ 操作與自訂改鍵設定</h3>
        <p class="muted">點擊右側按鈕後按下任意新按鍵即可完成綁定（按 Esc 取消）。</p>
        <div class="stat-alloc-list">
          ${labels.map(([k, title]) => `
            <div class="stat-alloc-row">
              <span>${title}</span>
              <button class="btn-sm ${this.capturingKeyFor === k ? '' : 'alt'}" data-rebind="${k}">
                ${this.capturingKeyFor === k ? '請按下新按鍵...' : this.meta.keybinds[k]}
              </button>
            </div>
          `).join('')}
        </div>
      </div>
    `;
    container.querySelectorAll('[data-rebind]').forEach(b => b.onclick = () => {
      this.capturingKeyFor = b.dataset.rebind;
      this.renderMetaHub();
    });
  }

  // ===================== IN-RUN PANELS ([B], [C], [Tab] Unlimited Backpack) =====================
  togglePanel(panelName) {
    if (!this.game?.running) return;
    if (this.activeInRunPanel === panelName) {
      this.closeAllPanels();
      return;
    }
    this.activeInRunPanel = panelName;
    this.elPanelOverlay.classList.remove('hidden');
    if (panelName === 'build') this._renderBuildPanel();
    else if (panelName === 'craft') this._renderCraftPanel();
    else if (panelName === 'backpack') this._renderBackpackPanel();
  }

  closeAllPanels() {
    this.activeInRunPanel = null;
    this.elPanelOverlay.classList.add('hidden');
  }

  _formatMatCost(costObj, bag) {
    return Object.entries(costObj || {}).map(([m, req]) => {
      const mat = MATERIALS[m];
      const cur = bag[m] || 0;
      const ok = cur >= req;
      return `<span style="color:${ok ? '#9AE6B4' : '#FC8181'}">${mat?.icon || ''}${mat?.name || m} ${cur}/${req}</span>`;
    }).join(' · ');
  }

  _renderBuildPanel() {
    const g = this.game;
    this.elPanelContent.innerHTML = `
      <div class="modal-head">
        <h3>🏗️ [B] 戰術陣地建造選單 (選擇建築後於地圖綠格左鍵放置，右鍵取消)</h3>
        <button class="btn-sm alt" id="btn-close-panel">關閉 [Esc]</button>
      </div>
      <div class="card-grid">
        ${BUILDINGS.map(b => {
          const affordable = hasResources(g.sharedResources, b.cost);
          return `
            <div class="item-card">
              <div class="item-card-head">
                <strong>${b.name}</strong>
                <span class="cost-tag">耐久 ${b.hp}</span>
              </div>
              <div class="item-sub">${this._formatMatCost(b.cost, g.sharedResources)}</div>
              <div class="item-sub">${b.desc}</div>
              <div class="item-actions">
                <button class="btn-sm ${affordable ? '' : 'alt'}" data-pick-build="${b.id}">
                  ${affordable ? '選擇並預覽放置' : '資源不足'}
                </button>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
    this.elPanelContent.querySelector('#btn-close-panel').onclick = () => this.closeAllPanels();
    this.elPanelContent.querySelectorAll('[data-pick-build]').forEach(btn => btn.onclick = () => {
      g.selectedBuildId = btn.dataset.pickBuild;
      this.closeAllPanels();
      this.showToast(`建造預覽中：左鍵於綠格放置「${BUILDINGS.find(x => x.id === g.selectedBuildId)?.name}」，右鍵取消`);
    });
  }

  _renderCraftPanel() {
    const g = this.game;
    const p = g.localPlayer;
    const nearForge = isNearArcaneForge(p, g.buildings);

    this.elPanelContent.innerHTML = `
      <div class="modal-head">
        <h3>⚒️ [C] 武器魔晶鍛造與戰地合成面板 ${nearForge ? '<span class="pill" style="color:#68D391">✓ 已連接奧術鍛造台</span>' : '<span class="pill warn">⚠️ 未靠近奧術鍛造台 (僅可合成優秀階級與補給；請按 [B] 建造奧術鍛造台解鎖 Rare/Epic)</span>'}</h3>
        <button class="btn-sm alt" id="btn-close-panel">關閉 [Esc]</button>
      </div>
      <div class="card-grid">
        ${CRAFTING_RECIPES.map(rcp => {
          const affordable = hasResources(g.sharedResources, rcp.cost);
          const forgeOk = !rcp.requiresForge || nearForge;
          if (rcp.type === 'consumable') {
            return `
              <div class="item-card">
                <div class="item-card-head"><strong>🧪 ${rcp.name}</strong><span class="cost-tag">戰地補給</span></div>
                <div class="item-sub">${this._formatMatCost(rcp.cost, g.sharedResources)}</div>
                <div class="item-sub">${rcp.desc}</div>
                <div class="item-actions">
                  <button class="btn-sm ${affordable ? '' : 'alt'}" data-do-craft="${rcp.id}">立即合成使用</button>
                </div>
              </div>
            `;
          }
          const w = WEAPON_MAP[rcp.weaponId];
          const ownedInRun = p.loadout.mainWeapons.includes(w.id) || p.loadout.offhands.includes(w.id) || p.backpack.weapons.includes(w.id);
          const actHtml = ownedInRun
            ? `<span class="equipped-tag">✓ 已擁有於裝備或背包</span>`
            : `<button class="btn-sm ${(affordable && forgeOk) ? '' : 'alt'}" data-do-craft="${rcp.id}">
                ${!forgeOk ? '需靠近奧術鍛造台' : (affordable ? '⚒️ 鍛造並登錄永久帶出' : '素材/魔晶不足')}
               </button>`;
          return this._renderWeaponCardHtml(w, actHtml, `<div>所需素材：${this._formatMatCost(rcp.cost, g.sharedResources)}</div>`);
        }).join('')}
      </div>
    `;
    this.elPanelContent.querySelector('#btn-close-panel').onclick = () => this.closeAllPanels();
    this.elPanelContent.querySelectorAll('[data-do-craft]').forEach(btn => btn.onclick = () => {
      const rcp = CRAFTING_RECIPES.find(r => r.id === btn.dataset.doCraft);
      if (!rcp) return;
      const res = executeCraftingRecipe(rcp, p, g);
      this.showToast(res.msg);
      this._renderCraftPanel();
    });
  }

  _renderBackpackPanel() {
    const g = this.game;
    const p = g.localPlayer;
    const lo = p.loadout;
    const bp = p.backpack;
    const costUsed = computeLoadoutCost(lo);

    this.elPanelContent.innerHTML = `
      <div class="modal-head">
        <h3>🎒 [Tab] 局內無限背包與即時 Cost 配裝調配 (當前啟用 Cost: ${costUsed} / ${MAX_COST})</h3>
        <button class="btn-sm alt" id="btn-close-panel">關閉 [Esc]</button>
      </div>
      <div class="loadout-box">
        <div class="loadout-row"><b>啟用主武器 (${lo.mainWeapons.length}/3):</b>
          ${lo.mainWeapons.map((id, i) => `<span class="eq-chip">${WEAPON_MAP[id]?.name} (${WEAPON_MAP[id]?.cost}C) ${lo.mainWeapons.length > 1 ? `<button data-bp-unmain="${i}">卸下</button>` : ''}</span>`).join('')}
        </div>
        <div class="loadout-row"><b>啟用副手 (${lo.offhands.length}/2):</b>
          ${lo.offhands.map((id, i) => `<span class="eq-chip">${WEAPON_MAP[id]?.name} (${WEAPON_MAP[id]?.cost}C) <button data-bp-unoff="${i}">卸下</button></span>`).join('') || '<span class="muted">無</span>'}
        </div>
        <div class="loadout-row"><b>招牌首飾 Signature (0 Cost):</b>
          ${lo.signature ? `<span class="eq-chip" style="border-color:#FFAA00">${SIGNATURE_MAP[lo.signature]?.name} <button data-bp-unsig="1">卸下</button></span>` : '<span class="muted">尚未從三選一抽中</span>'}
        </div>
        <div class="loadout-row"><b>啟用 Perk / 法術 / 能力物品 (無數量上限):</b>
          ${lo.perks.map((id, i) => `<span class="eq-chip">Perk: ${PERK_MAP[id]?.name} (${PERK_MAP[id]?.cost}C) <button data-bp-unperk="${i}">卸下</button></span>`).join('')}
          ${lo.spells.map((id, i) => `<span class="eq-chip">法術: ${SPELL_MAP[id]?.name} (${SPELL_MAP[id]?.cost}C) <button data-bp-unspell="${i}">卸下</button></span>`).join('')}
          ${lo.abilityItems.map((id, i) => `<span class="eq-chip">能力物: ${ABILITY_ITEM_MAP[id]?.name} (${ABILITY_ITEM_MAP[id]?.cost}C) <button data-bp-unab="${i}">卸下</button></span>`).join('')}
        </div>
      </div>

      <h4>📦 局內無限容量背包（所有獲得的傳說/鍛造武器、三選一 Perk 皆存放於此，點擊即可裝備）</h4>
      <div class="card-grid">
        ${bp.weapons.map((id, idx) => {
          const w = WEAPON_MAP[id];
          if (!w) return '';
          const btns = [];
          if (w.category !== 'shield') btns.push(`<button class="btn-sm" data-bp-eqmain="${idx}">裝至主武</button>`);
          if (w.offhandCapable) btns.push(`<button class="btn-sm alt" data-bp-eqoff="${idx}">裝至副手</button>`);
          return this._renderWeaponCardHtml(w, btns.join(' '));
        }).join('')}
        ${bp.signatures.map((id, idx) => {
          const sg = SIGNATURE_MAP[id];
          return `<div class="item-card" style="border-color:#FFAA00"><div class="item-card-head"><strong style="color:#FFAA00">${sg.name}</strong><span class="cost-tag">0 Cost</span></div><div class="item-sub">${sg.desc}</div><div class="item-actions"><button class="btn-sm" data-bp-eqsig="${idx}">裝備招牌</button></div></div>`;
        }).join('')}
        ${bp.perks.map((id, idx) => {
          const pk = PERK_MAP[id];
          return `<div class="item-card"><div class="item-card-head"><strong style="color:${pk.color}">${pk.name}</strong><span class="cost-tag">${pk.cost} Cost</span></div><div class="item-sub">${pk.desc}</div><div class="item-actions"><button class="btn-sm" data-bp-eqperk="${idx}">裝備 Perk</button></div></div>`;
        }).join('')}
        ${bp.spells.map((id, idx) => {
          const sp = SPELL_MAP[id];
          return `<div class="item-card"><div class="item-card-head"><strong style="color:${sp.color}">${sp.name}</strong><span class="cost-tag">${sp.cost} Cost</span></div><div class="item-sub">${sp.desc}</div><div class="item-actions"><button class="btn-sm" data-bp-eqspell="${idx}">裝備法術</button></div></div>`;
        }).join('')}
        ${bp.abilityItems.map((id, idx) => {
          const ab = ABILITY_ITEM_MAP[id];
          return `<div class="item-card"><div class="item-card-head"><strong style="color:${ab.color}">${ab.name}</strong><span class="cost-tag">${ab.cost} Cost</span></div><div class="item-sub">${ab.desc}</div><div class="item-actions"><button class="btn-sm" data-bp-eqab="${idx}">裝備能力槽</button></div></div>`;
        }).join('')}
      </div>
    `;

    this.elPanelContent.querySelector('#btn-close-panel').onclick = () => this.closeAllPanels();

    const refresh = () => {
      p.activeMainIdx = Math.min(p.activeMainIdx, Math.max(0, lo.mainWeapons.length - 1));
      p.activeOffhandIdx = Math.min(p.activeOffhandIdx, Math.max(0, lo.offhands.length - 1));
      g.recomputePlayer(p);
      this._renderBackpackPanel();
    };

    this.elPanelContent.querySelectorAll('[data-bp-unmain]').forEach(b => b.onclick = () => {
      const [id] = lo.mainWeapons.splice(Number(b.dataset.bpUnmain), 1);
      bp.weapons.push(id); refresh();
    });
    this.elPanelContent.querySelectorAll('[data-bp-unoff]').forEach(b => b.onclick = () => {
      const [id] = lo.offhands.splice(Number(b.dataset.bpUnoff), 1);
      bp.weapons.push(id); refresh();
    });
    this.elPanelContent.querySelectorAll('[data-bp-unsig]').forEach(b => b.onclick = () => {
      if (lo.signature) { bp.signatures.push(lo.signature); lo.signature = null; refresh(); }
    });
    this.elPanelContent.querySelectorAll('[data-bp-unperk]').forEach(b => b.onclick = () => {
      const [id] = lo.perks.splice(Number(b.dataset.bpUnperk), 1);
      bp.perks.push(id); refresh();
    });
    this.elPanelContent.querySelectorAll('[data-bp-unspell]').forEach(b => b.onclick = () => {
      const [id] = lo.spells.splice(Number(b.dataset.bpUnspell), 1);
      bp.spells.push(id); refresh();
    });
    this.elPanelContent.querySelectorAll('[data-bp-unab]').forEach(b => b.onclick = () => {
      const [id] = lo.abilityItems.splice(Number(b.dataset.bpUnab), 1);
      bp.abilityItems.push(id); refresh();
    });

    this.elPanelContent.querySelectorAll('[data-bp-eqmain]').forEach(b => b.onclick = () => {
      const idx = Number(b.dataset.bpEqmain);
      const w = WEAPON_MAP[bp.weapons[idx]];
      if (lo.mainWeapons.length >= MAX_MAIN_WEAPONS) return this.showToast('主武器欄已滿 (3/3)，請先卸下一把！');
      if (!canFitInCost(lo, w.cost)) return this.showToast(`Cost 超出上限 ${MAX_COST}！請先卸下其他裝備！`);
      lo.mainWeapons.push(w.id); bp.weapons.splice(idx, 1); refresh();
    });
    this.elPanelContent.querySelectorAll('[data-bp-eqoff]').forEach(b => b.onclick = () => {
      const idx = Number(b.dataset.bpEqoff);
      const w = WEAPON_MAP[bp.weapons[idx]];
      if (lo.offhands.length >= MAX_OFFHANDS) return this.showToast('副手欄已滿 (2/2)，請先卸下一件！');
      if (!canFitInCost(lo, w.cost)) return this.showToast(`Cost 超出上限 ${MAX_COST}！`);
      lo.offhands.push(w.id); bp.weapons.splice(idx, 1); refresh();
    });
    this.elPanelContent.querySelectorAll('[data-bp-eqsig]').forEach(b => b.onclick = () => {
      const idx = Number(b.dataset.bpEqsig);
      const newSig = bp.signatures.splice(idx, 1)[0];
      if (lo.signature) bp.signatures.push(lo.signature);
      lo.signature = newSig; refresh();
    });
    this.elPanelContent.querySelectorAll('[data-bp-eqperk]').forEach(b => b.onclick = () => {
      const idx = Number(b.dataset.bpEqperk);
      const pk = PERK_MAP[bp.perks[idx]];
      if (!canFitInCost(lo, pk.cost)) return this.showToast(`Cost 超出上限 ${MAX_COST}！`);
      lo.perks.push(pk.id); bp.perks.splice(idx, 1); refresh();
    });
    this.elPanelContent.querySelectorAll('[data-bp-eqspell]').forEach(b => b.onclick = () => {
      const idx = Number(b.dataset.bpEqspell);
      const sp = SPELL_MAP[bp.spells[idx]];
      if (!canFitInCost(lo, sp.cost)) return this.showToast(`Cost 超出上限 ${MAX_COST}！`);
      lo.spells.push(sp.id); bp.spells.splice(idx, 1); refresh();
    });
    this.elPanelContent.querySelectorAll('[data-bp-eqab]').forEach(b => b.onclick = () => {
      const idx = Number(b.dataset.bpEqab);
      const ab = ABILITY_ITEM_MAP[bp.abilityItems[idx]];
      if (!canFitInCost(lo, ab.cost)) return this.showToast(`Cost 超出上限 ${MAX_COST}！`);
      lo.abilityItems.push(ab.id); bp.abilityItems.splice(idx, 1); refresh();
    });
  }

  // ===================== LEVEL-UP 3-CHOICE MODAL & SETTLEMENT =====================
  showLevelUpModal(cards, newLevel) {
    this.elLevelModal.classList.remove('hidden');
    this.elLevelModal.innerHTML = `
      <div class="modal-box">
        <h2>✨ 升至 Lv.${newLevel}！請選擇一項強化卡片 ✨</h2>
        <p class="muted">選取的 Perk 若超出當前剩餘 Cost 將自動存入「局內無限背包 [Tab]」供您隨時調配！</p>
        <div class="choice-row">
          ${cards.map((c, idx) => `
            <div class="choice-card" style="border-color:${c.color}" data-pick-card="${idx}">
              <h3 style="color:${c.color}">${c.title}</h3>
              <div class="pill" style="margin:6px 0;">${c.badge}</div>
              <p>${c.desc}</p>
              <button class="btn-sm">選擇此強化</button>
            </div>
          `).join('')}
        </div>
      </div>
    `;
    this.elLevelModal.querySelectorAll('[data-pick-card]').forEach(el => {
      el.onclick = () => {
        this.elLevelModal.classList.add('hidden');
        this.game?.selectLevelUpCard(Number(el.dataset.pickCard));
      };
    });
  }

  showSettlementScreen(summary) {
    this.closeAllPanels();
    this.elLevelModal.classList.add('hidden');
    this.elSettlementModal.classList.remove('hidden');
    const mins = Math.floor(summary.elapsedSec / 60);
    const secs = Math.floor(summary.elapsedSec % 60).toString().padStart(2, '0');

    this.elSettlementModal.innerHTML = `
      <div class="modal-box">
        <h2 style="color:${summary.victory ? '#FFD700' : '#63B3ED'}">
          ${summary.victory ? '🏆 凱旋通關 VICTORY!' : '🛡️ 戰役撤離結算 SETTLEMENT'}
        </h2>
        <p>${summary.summaryReason}</p>
        <div class="settle-stats">
          <div>⏱️ 生存時間: <b>${mins}:${secs}</b></div>
          <div>⚔️ 擊殺魔物: <b>${summary.kills}</b> (首領: <b>${summary.bossKills}</b>)</div>
          <div>🪙 獲得共享金幣: <b style="color:#FFD700">+${summary.goldEarned}</b></div>
          <div>⭐ 獲得局外經驗: <b style="color:#63B3ED">+${summary.xpEarned} XP</b></div>
        </div>
        <div class="loadout-box" style="text-align:left; margin:12px 0;">
          <div><strong>⚒️ 本局新帶出永久解鎖武器 (史詩或以下 100% 保留):</strong>
            ${summary.newlyExtractedNames.length > 0 ? summary.newlyExtractedNames.join('、') : '<span class="muted">本局無新鍛造未解鎖武器</span>'}
          </div>
          <div style="margin-top:8px;"><strong>👑 首領傳說/神話武器共鳴紀錄:</strong>
            ${summary.resonanceLog.length > 0
              ? summary.resonanceLog.map(r => r.status === 'overflow_gold'
                  ? `<div>• ${r.weaponName}: 已滿共鳴 → 自動轉化 +${r.goldBonus} 金幣</div>`
                  : `<div>• ${r.weaponName}: 共鳴 ${r.current}/${r.cap} ${r.status === 'unlocked_now' ? '🌟【永久解鎖！】' : ''}</div>`
                ).join('')
              : '<span class="muted">本局尚未擊敗首領</span>'}
          </div>
        </div>
        <button class="btn-primary" id="btn-back-to-hub">返回局外整備大廳</button>
      </div>
    `;
    this.elSettlementModal.querySelector('#btn-back-to-hub').onclick = () => {
      this.elSettlementModal.classList.add('hidden');
      this.elHud.classList.add('hidden');
      this.elHub.classList.remove('hidden');
      this.renderMetaHub();
    };
  }

  // ===================== LIVE 60FPS HUD UPDATER =====================
  updateHud(game) {
    const p = game.localPlayer;
    if (!p || !p.computed) return;
    const st = p.computed;
    const ult = ULTIMATE_MAP[p.ultimateId] || ULTIMATE_MAP.ult_rampage;

    // 1. 4 Resource Bars + XP Bar
    const hpPct = Math.max(0, Math.min(100, (p.hp / p.maxHp) * 100));
    document.getElementById('bar-hp').style.width = `${hpPct}%`;
    document.getElementById('txt-hp').textContent =
      `HP ${Math.ceil(p.hp)}/${p.maxHp}` + (p.extraHealth > 0 ? ` (+${Math.ceil(p.extraHealth)} 護盾)` : '');

    const manaPct = Math.max(0, Math.min(100, (p.mana / p.maxMana) * 100));
    const baseManaPct = Math.max(0, Math.min(100, (p.baseMana / p.maxMana) * 100));
    document.getElementById('bar-mana').style.width = `${manaPct}%`;
    document.getElementById('bar-basemana-mark').style.left = `${baseManaPct}%`;
    document.getElementById('txt-mana').textContent = `Mana ${Math.floor(p.mana)}/${p.maxMana} (Base ${p.baseMana})`;

    const stamPct = Math.max(0, Math.min(100, (p.stamina / p.maxStamina) * 100));
    document.getElementById('bar-stamina').style.width = `${stamPct}%`;
    document.getElementById('txt-stamina').textContent = `Stamina ${Math.floor(p.stamina)}/${p.maxStamina}`;

    const ultPct = Math.max(0, Math.min(100, ((p.ultEnergy || 0) / ult.chargeCost) * 100));
    document.getElementById('bar-ult').style.width = `${ultPct}%`;
    document.getElementById('txt-ult').textContent = `[Q] ${ult.name}: ${Math.floor(p.ultEnergy || 0)}/${ult.chargeCost}`;

    const xpPct = Math.max(0, Math.min(100, (p.xp / p.xpReq) * 100));
    document.getElementById('bar-xp').style.width = `${xpPct}%`;
    document.getElementById('txt-xp').textContent = `Lv.${p.level} (${Math.floor(p.xp)}/${p.xpReq}) | DEF ${Math.round(st.def)} | STR ${Math.round(st.meleeStr)}/${Math.round(st.bowStr)}/${Math.round(st.wandStr)}`;

    // 2. Mandatory All Active Effect Durations + CombatTimer + Cooldowns
    const statusChips = [];
    if (p.combatTimer > 0) {
      statusChips.push(`<span class="eff-chip warn">⚔️ 戰鬥狀態 ${p.combatTimer.toFixed(1)}s</span>`);
    } else {
      statusChips.push(`<span class="eff-chip ok">🌿 脫戰自然回復中</span>`);
    }
    if (p.shieldBlockCd > 0) {
      statusChips.push(`<span class="eff-chip warn">🛡️ 普通格擋CD ${p.shieldBlockCd.toFixed(1)}s (紅光仍可完美格擋!)</span>`);
    }
    if (p.skillECd > 0) statusChips.push(`<span class="eff-chip">[E] CD ${p.skillECd.toFixed(1)}s</span>`);
    if (p.doubleECd > 0) statusChips.push(`<span class="eff-chip">[雙擊E] CD ${p.doubleECd.toFixed(1)}s</span>`);
    for (const [ek, info] of Object.entries(EFFECT_LABELS)) {
      if ((p.effects[ek] || 0) > 0.05) {
        statusChips.push(`<span class="eff-chip" style="border-color:${info.col}">${info.icon} ${p.effects[ek].toFixed(1)}s</span>`);
      }
    }
    document.getElementById('hud-active-effects').innerHTML = statusChips.join('');

    // 3. Top-Center Timer & Biome
    const m = Math.floor(game.elapsedSec / 60).toString().padStart(2, '0');
    const s = Math.floor(game.elapsedSec % 60).toString().padStart(2, '0');
    document.getElementById('hud-timer').textContent = `${m}:${s} / 25:00`;
    document.getElementById('hud-biome').textContent =
      `${game.world.getBiomeNameAtPx(p.x, p.y)} · 擊殺 ${game.runKills} · 🪙 ${game.runGoldEarned}`;

    // 4. Top-Right Shared Resources
    document.getElementById('hud-resources').innerHTML = Object.entries(MATERIALS).map(([k, mat]) =>
      `<span class="res-item" style="color:${mat.color}">${mat.icon}${mat.name}: <b>${game.sharedResources[k] || 0}</b></span>`
    ).join('');

    // 5. Bottom Hotbar
    const wpn = st.mainWpn;
    let extraWpnState = '';
    if (wpn.id === 'soul_scythe') {
      const stCount = p.scytheStars || 0;
      extraWpnState = ` (${'✪'.repeat(stCount)}${'✩'.repeat(5 - stCount)})`;
    } else if (wpn.id === 'bladed_shield') {
      extraWpnState = ` <${ELEMENTS[p.bladedShieldElement || 'fire'].name}>`;
    } else if (wpn.id === 'virtuoso') {
      extraWpnState = ` [${wpn.stats.modes[p.virtuosoMode || 0].name.split(' ')[0]}]`;
    } else if (wpn.id === 'staff_of_inferno') {
      const embCount = game.infernoEmbers.filter(e => e.ownerId === p.id).length;
      extraWpnState = ` [餘燼:${embCount} / 環繞:${p.orbitFireballs || 0}]`;
    }

    const mainsHtml = p.loadout.mainWeapons.map((id, idx) => {
      const w = WEAPON_MAP[id];
      const act = idx === p.activeMainIdx;
      return `<div class="slot-box ${act ? 'active' : ''}">[${idx + 1}] ${w?.name}${act ? extraWpnState : ''}</div>`;
    }).join('');

    const offName = st.offWpn
      ? (st.offWpn.id === 'bladed_shield' ? `盾刃<${ELEMENTS[p.bladedShieldElement || 'fire'].name}>` : st.offWpn.name)
      : '無副手';
    const spellId = p.loadout.spells[p.activeSpellIdx % Math.max(1, p.loadout.spells.length)];
    const spellTxt = spellId ? `${SPELL_MAP[spellId]?.name}` : '無法術';
    const gdgSlot = p.gadgets[p.activeGadgetIdx % Math.max(1, p.gadgets.length)];
    const gdgTxt = gdgSlot ? `${GADGET_MAP[gdgSlot.id]?.name} (${gdgSlot.charges}/${gdgSlot.maxCharges})` : '無道具';
    const abTxt = st.activeAbId ? ABILITY_ITEM_MAP[st.activeAbId]?.name : '無能力物';
    const costNow = computeLoadoutCost(p.loadout);

    document.getElementById('hud-hotbar-slots').innerHTML = `
      ${mainsHtml}
      <div class="slot-box">[X] 副手: ${offName}</div>
      <div class="slot-box">[F] 盾反 | [E] 武器技</div>
      <div class="slot-box">[R] ${spellTxt}</div>
      <div class="slot-box">[G] ${gdgTxt}</div>
      <div class="slot-box">[V] ${abTxt}</div>
      <div class="slot-box">${this.game.autoAim ? '🎯自動瞄準[T]' : '🖱️手動瞄準[T]'} | Cost ${costNow}/${MAX_COST}</div>
    `;
  }
}

__exports.DevasUIController = DevasUIController;
  };

  // ==================== MODULE: ./world/worldMap.js ====================
  __factories["./world/worldMap.js"] = function(__exports, __require) {
// Deterministic Multi-Biome World Map & Destructible Resource Node System
const { TILE_SIZE, WORLD_TILES, WORLD_PX } = __require("./constants.js");

// Simple seeded PRNG (Mulberry32) so 1-5 co-op players share identical terrain
function createSeededRng(seed = 1337) {
  let a = seed >>> 0;
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

class WorldMap {
  constructor(seed = 20261203) {
    this.seed = seed;
    this.rng = createSeededRng(seed);
    this.tiles = new Uint8Array(WORLD_TILES * WORLD_TILES); // 0: grass, 1: forest, 2: mine, 3: ruin
    this.resources = [];
    this.nextResId = 1;
    this.respawnTimer = 0;
    this.generate();
  }

  generate() {
    const cx = WORLD_TILES / 2;
    const cy = WORLD_TILES / 2;

    for (let ty = 0; ty < WORLD_TILES; ty++) {
      for (let tx = 0; tx < WORLD_TILES; tx++) {
        const dx = tx - cx;
        const dy = ty - cy;
        const dist = Math.hypot(dx, dy);
        // Pseudo-noise warp
        const warp = Math.sin(tx * 0.18 + this.seed * 0.01) * 3.5 + Math.cos(ty * 0.18) * 3.5;
        const d = dist + warp;

        let biome = 0; // Grasslands
        if (d > 42) biome = 3;      // Ancient Ruins (outer ring)
        else if (d > 27) biome = 2; // Crystal Mines
        else if (d > 14) biome = 1; // Misty Woods
        else biome = 0;             // Grasslands (center)

        this.tiles[ty * WORLD_TILES + tx] = biome;

        // Keep central 6-tile spawn clearing open (with a starter Campfire & starter Crystals nearby)
        if (dist < 4.5) continue;
        // Keep border 2 tiles clear
        if (tx < 2 || ty < 2 || tx >= WORLD_TILES - 2 || ty >= WORLD_TILES - 2) continue;

        const r = this.rng();
        if (biome === 0) {
          if (r < 0.055) this.spawnResourceTile(tx, ty, 'tree_oak');
          else if (r < 0.085) this.spawnResourceTile(tx, ty, 'stone');
          else if (r < 0.092 && dist > 9) this.spawnResourceTile(tx, ty, 'iron');
        } else if (biome === 1) {
          if (r < 0.085) this.spawnResourceTile(tx, ty, 'tree_mist');
          else if (r < 0.105) this.spawnResourceTile(tx, ty, 'stone');
          else if (r < 0.118) this.spawnResourceTile(tx, ty, 'iron');
          else if (r < 0.128) this.spawnResourceTile(tx, ty, this.rng() < 0.5 ? 'crystal_wind' : 'crystal_earth');
        } else if (biome === 2) {
          if (r < 0.045) this.spawnResourceTile(tx, ty, 'stone');
          else if (r < 0.085) this.spawnResourceTile(tx, ty, 'iron');
          else if (r < 0.125) {
            const cList = ['crystal_fire', 'crystal_water', 'crystal_wind', 'crystal_earth'];
            this.spawnResourceTile(tx, ty, cList[Math.floor(this.rng() * cList.length)]);
          }
        } else if (biome === 3) {
          if (r < 0.030) this.spawnResourceTile(tx, ty, 'iron');
          else if (r < 0.075) {
            const cList = ['crystal_light', 'crystal_dark', 'crystal_fire', 'crystal_water', 'crystal_wind', 'crystal_earth'];
            const pick = this.rng() < 0.55
              ? (this.rng() < 0.5 ? 'crystal_light' : 'crystal_dark')
              : cList[Math.floor(this.rng() * cList.length)];
            this.spawnResourceTile(tx, ty, pick);
          }
        }
      }
    }

    // Guarantee starter resource cluster near spawn so players can immediately test gathering & crafting
    const starterNodes = [
      [cx - 6, cy - 3, 'tree_oak'], [cx - 7, cy + 2, 'tree_oak'],
      [cx + 6, cy - 2, 'stone'],    [cx + 6, cy + 3, 'iron'],
      [cx - 4, cy + 6, 'crystal_water'], [cx + 4, cy + 6, 'crystal_wind'],
      [cx, cy - 7, 'crystal_fire']
    ];
    for (const [sx, sy, kind] of starterNodes) {
      this.spawnResourceTile(Math.floor(sx), Math.floor(sy), kind);
    }
  }

  spawnResourceTile(tx, ty, kind) {
    if (this.getResourceAtTile(tx, ty)) return null;
    const def = RESOURCE_NODE_DEFS[kind];
    if (!def) return null;
    const node = {
      id: this.nextResId++,
      tx, ty,
      x: tx * TILE_SIZE + TILE_SIZE / 2,
      y: ty * TILE_SIZE + TILE_SIZE / 2,
      kind,
      sprite: def.sprite,
      name: def.name,
      hp: def.hp,
      maxHp: def.hp,
      drops: def.drops,
      flashTimer: 0
    };
    this.resources.push(node);
    return node;
  }

  getBiomeAtPx(x, y) {
    const tx = Math.max(0, Math.min(WORLD_TILES - 1, Math.floor(x / TILE_SIZE)));
    const ty = Math.max(0, Math.min(WORLD_TILES - 1, Math.floor(y / TILE_SIZE)));
    return this.tiles[ty * WORLD_TILES + tx];
  }

  getBiomeNameAtPx(x, y) {
    const b = this.getBiomeAtPx(x, y);
    return ['翠綠平原 Grasslands', '迷霧森林 Misty Woods', '晶脈礦區 Crystal Mines', '遠古神殿遺跡 Ancient Ruins'][b] || '翠綠平原';
  }

  getResourceAtTile(tx, ty) {
    return this.resources.find(r => r.tx === tx && r.ty === ty && r.hp > 0) || null;
  }

  update(dt) {
    for (const r of this.resources) {
      if (r.flashTimer > 0) r.flashTimer = Math.max(0, r.flashTimer - dt);
    }
    this.resources = this.resources.filter(r => r.hp > 0);

    // Gentle ecological replenishment every 12s if node count drops
    this.respawnTimer += dt;
    if (this.respawnTimer >= 12.0 && this.resources.length < 480) {
      this.respawnTimer = 0;
      for (let i = 0; i < 6; i++) {
        const tx = 4 + Math.floor(Math.random() * (WORLD_TILES - 8));
        const ty = 4 + Math.floor(Math.random() * (WORLD_TILES - 8));
        const dist = Math.hypot(tx - WORLD_TILES / 2, ty - WORLD_TILES / 2);
        if (dist < 6) continue;
        const b = this.tiles[ty * WORLD_TILES + tx];
        const pool = b === 0 ? ['tree_oak', 'stone']
          : b === 1 ? ['tree_mist', 'crystal_wind', 'crystal_earth']
          : b === 2 ? ['iron', 'crystal_fire', 'crystal_water', 'crystal_wind', 'crystal_earth']
          : ['crystal_light', 'crystal_dark', 'iron'];
        this.spawnResourceTile(tx, ty, pool[Math.floor(Math.random() * pool.length)]);
      }
    }
  }
}

const RESOURCE_NODE_DEFS = {
  tree_oak:      { name: '橡木樹', sprite: 'res_tree_oak', hp: 18, drops: { wood: [4, 6] } },
  tree_mist:     { name: '迷霧古木', sprite: 'res_tree_mist', hp: 26, drops: { wood: [6, 9] } },
  stone:         { name: '花崗岩塊', sprite: 'res_stone', hp: 24, drops: { stone: [4, 7] } },
  iron:          { name: '富鐵礦脈', sprite: 'res_iron', hp: 34, drops: { stone: [2, 3], iron: [3, 5] } },
  crystal_fire:  { name: '赤紅火魔晶簇', sprite: 'res_crystal_fire', hp: 38, drops: { crystal_fire: [2, 4], stone: [1, 2] } },
  crystal_water: { name: '蒼青水魔晶簇', sprite: 'res_crystal_water', hp: 38, drops: { crystal_water: [2, 4], stone: [1, 2] } },
  crystal_wind:  { name: '翠嵐風魔晶簇', sprite: 'res_crystal_wind', hp: 38, drops: { crystal_wind: [2, 4], stone: [1, 2] } },
  crystal_earth: { name: '厚土岩魔晶簇', sprite: 'res_crystal_earth', hp: 38, drops: { crystal_earth: [2, 4], stone: [1, 2] } },
  crystal_light: { name: '聖輝光魔晶簇', sprite: 'res_crystal_light', hp: 46, drops: { crystal_light: [2, 4], iron: [1, 2] } },
  crystal_dark:  { name: '淵黯暗魔晶簇', sprite: 'res_crystal_dark', hp: 46, drops: { crystal_dark: [2, 4], iron: [1, 2] } }
};

__exports.RESOURCE_NODE_DEFS = RESOURCE_NODE_DEFS;
__exports.createSeededRng = createSeededRng;
__exports.WorldMap = WorldMap;
  };

  __require("./main.js");
})();
