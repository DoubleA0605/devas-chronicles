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

  // ==================== MODULE: ./bundle.js ====================
  __factories["./bundle.js"] = function(__exports, __require) {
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


  };

  // ==================== MODULE: ./constants.js ====================
  __factories["./constants.js"] = function(__exports, __require) {
// Core Constants, Element Definitions, Rarity Rules, Icon Mappings & Default Keybinds
const TILE_SIZE = 64;
const WORLD_TILES = 112;
const WORLD_PX = TILE_SIZE * WORLD_TILES;

const MAX_COST = 20;
const MAX_MAIN_WEAPONS = 3;
const MAX_OFFHANDS = 2;
const MAX_TACTICAL_SLOTS = 3; // 3 Shared Gadget / Spell Slots!
const MAX_GADGET_SLOTS = 3;
const MAX_ABILITY_ITEMS = 1;  // Strictly 1 Ability Item Slot!
const MAX_PLAYERS = 5;

// 2x Global Attack Speed + Archetype Multipliers (3x Melee DMG, 3x Faster Bow LT, 2x Magic DMG, 1.5x Faster Wand ATK SPD, 3x Mana Regen!)
const ATK_INTERVAL_MULT = 0.5;
const MELEE_DMG_MULT = 3.0;
const BOW_LT_DIV = 3.0;
const BOW_LT_FACTOR = ATK_INTERVAL_MULT / BOW_LT_DIV;
const MAGIC_DMG_MULT = 2.0;
const WAND_ATK_SPD_DIV = 1.5;
const WAND_INTERVAL_FACTOR = ATK_INTERVAL_MULT / WAND_ATK_SPD_DIV;
const MANA_REGEN_MULT = 3.0;

const RESONANCE_CAP = {
  legendary: 5,
  mythic: 10
};

const RESONANCE_OVERFLOW_GOLD = {
  legendary: 350,
  mythic: 1200
};

const RUN_DURATION_SEC = 1500;
const BOSS_TIMESTAMPS = [
  { time: 300,  bossPool: ['boss_colossus', 'boss_pegasus', 'boss_hive_queen'], label: '05:00 先鋒首領降臨' },
  { time: 600,  bossPool: ['boss_selene', 'boss_waltz', 'boss_jormungandr'],    label: '10:00 區域首領降臨' },
  { time: 900,  bossPool: ['boss_muramasa', 'boss_shamash', 'boss_pegasus'],    label: '15:00 災厄領主降臨' },
  { time: 1200, bossPool: ['boss_jormungandr', 'boss_shamash', 'boss_muramasa'], label: '20:00 遺跡古神降臨' },
  { time: 1500, bossPool: ['boss_destroyer_dragon', 'boss_proto_destroyer'],    label: '25:00 終局神話首領降臨', isFinal: true }
];

const RARITY = {
  common:    { id: 'common',    name: '普通', color: '#FFFFFF', bg: 'linear-gradient(145deg, #252a36, #191d26)', glow: 'rgba(255,255,255,0.2)' },
  uncommon:  { id: 'uncommon',  name: '優秀', color: '#55FF55', bg: 'linear-gradient(145deg, #1b3624, #122418)', glow: 'rgba(85,255,85,0.28)' },
  rare:      { id: 'rare',      name: '精良', color: '#5599FF', bg: 'linear-gradient(145deg, #1a2c4d, #111d33)', glow: 'rgba(85,153,255,0.32)' },
  epic:      { id: 'epic',      name: '史詩', color: '#B84DFF', bg: 'linear-gradient(145deg, #321a4d, #1e1030)', glow: 'rgba(184,77,255,0.38)' },
  legendary: { id: 'legendary', name: '傳說', color: '#FFAA00', bg: 'linear-gradient(145deg, #4a3210, #291c08)', glow: 'rgba(255,170,0,0.48)' },
  mythic:    { id: 'mythic',    name: '神話', color: '#FF2222', bg: 'linear-gradient(145deg, #4f1010, #2b0707)', glow: 'rgba(255,34,34,0.58)' }
};

const ELEMENTS = {
  fire:  { id: 'fire',  name: '火', en: 'Fire',  color: '#FF4D36', icon: 'cat_fire',  effIcon: 'eff_burn',      debuff: 'burn',      debuffName: '燃燒', duration: 5.0, canReact: true },
  water: { id: 'water', name: '水', en: 'Water', color: '#36D6FF', icon: 'cat_water', effIcon: 'eff_freeze',    debuff: 'freeze',    debuffName: '冰凍', duration: 5.0, canReact: true },
  wind:  { id: 'wind',  name: '風', en: 'Wind',  color: '#55FF66', icon: 'cat_wind',  effIcon: 'eff_paralysis', debuff: 'paralysis', debuffName: '麻痹', duration: 1.0, canReact: true },
  earth: { id: 'earth', name: '土', en: 'Earth', color: '#BA6630', icon: 'cat_earth', effIcon: 'eff_poison',    debuff: 'poison',    debuffName: '劇毒', duration: 5.0, canReact: true },
  light: { id: 'light', name: '光', en: 'Light', color: '#FFF570', icon: 'cat_light', effIcon: 'eff_seal',      debuff: 'seal',      debuffName: '封印', duration: 10.0, canReact: false },
  dark:  { id: 'dark',  name: '暗', en: 'Dark',  color: '#9B4DFF', icon: 'cat_dark',  effIcon: 'eff_chaos',     debuff: 'chaos',     debuffName: '混沌', duration: 10.0, canReact: false }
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
  { id: 'health',   name: '生命值', short: 'HP',      icon: 'hud_heart',   color: '#FC8181', desc: '+3 HP / 點 (上限 6 點 = +18 HP)' },
  { id: 'defense',  name: '防禦值', short: 'DEF',     icon: 'eff_shield',  color: '#63B3ED', desc: '+3 物理 DEF / 點 (上限 6 點 = +18 DEF)' },
  { id: 'strength', name: '力量值', short: 'STR',     icon: 'eff_sword',   color: '#FF7755', desc: '+3 全系 STR / 點 (上限 6 點 = +18 STR)' },
  { id: 'mana',     name: '魔力值', short: 'Mana',    icon: 'cat_mana',    color: '#B794F4', desc: '+1000 Max / +750 Base Mana / 點' },
  { id: 'stamina',  name: '耐力值', short: 'Stamina', icon: 'ico_stamina', color: '#F6E05E', desc: '+500 Stamina & +1% 回復 / 點' },
  { id: 'speed',    name: '速度值', short: 'SPD',     icon: 'ico_speed',   color: '#4FD1C5', desc: '+2.5% 移速 / 點 (上限 6 點 = +15% SPD)' }
];

const MATERIALS = {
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

const PLAYER_COLORS = ['#63B3ED', '#FC8181', '#68D391', '#B794F4', '#F6E05E'];

const DEFAULT_KEYBINDS = {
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

__exports.TILE_SIZE = TILE_SIZE;
__exports.WORLD_TILES = WORLD_TILES;
__exports.WORLD_PX = WORLD_PX;
__exports.MAX_COST = MAX_COST;
__exports.MAX_MAIN_WEAPONS = MAX_MAIN_WEAPONS;
__exports.MAX_OFFHANDS = MAX_OFFHANDS;
__exports.MAX_TACTICAL_SLOTS = MAX_TACTICAL_SLOTS;
__exports.MAX_GADGET_SLOTS = MAX_GADGET_SLOTS;
__exports.MAX_ABILITY_ITEMS = MAX_ABILITY_ITEMS;
__exports.MAX_PLAYERS = MAX_PLAYERS;
__exports.ATK_INTERVAL_MULT = ATK_INTERVAL_MULT;
__exports.MELEE_DMG_MULT = MELEE_DMG_MULT;
__exports.BOW_LT_DIV = BOW_LT_DIV;
__exports.BOW_LT_FACTOR = BOW_LT_FACTOR;
__exports.MAGIC_DMG_MULT = MAGIC_DMG_MULT;
__exports.WAND_ATK_SPD_DIV = WAND_ATK_SPD_DIV;
__exports.WAND_INTERVAL_FACTOR = WAND_INTERVAL_FACTOR;
__exports.MANA_REGEN_MULT = MANA_REGEN_MULT;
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
__exports.PLAYER_COLORS = PLAYER_COLORS;
__exports.DEFAULT_KEYBINDS = DEFAULT_KEYBINDS;
  };

  // ==================== MODULE: ./data/items_perks.js ====================
  __factories["./data/items_perks.js"] = function(__exports, __require) {
// Complete Original Devas Perks, Signatures, Ability Items, Spells, Gadgets & 15 Ultimates
// Every item includes its authentic Devas-Resource-Pack / Pixel Icon key (`icon`) for visual UI!

const PERKS = [
  { id: 'shield_1', name: '盾牌 I', cost: 1, goldPrice: 120, icon: 'cat_shield', color: '#00AAAA', desc: '副手裝備盾牌時 +10 DEF' },
  { id: 'shield_2', name: '盾牌 II', cost: 2, goldPrice: 240, icon: 'cat_shield', color: '#00AAAA', desc: '副手裝備盾牌時 +20 DEF' },
  { id: 'shield_3', name: '盾牌 III', cost: 4, goldPrice: 480, icon: 'cat_shield', color: '#00AAAA', desc: '副手裝備盾牌時 +40 DEF' },
  { id: 'warrior_1', name: '戰士 I', cost: 1, goldPrice: 120, icon: 'cat_weapon', color: '#FF5733', desc: '不持盾牌時 +5 近戰 STR' },
  { id: 'warrior_2', name: '戰士 II', cost: 3, goldPrice: 360, icon: 'cat_weapon', color: '#FF5733', desc: '不持盾牌時 +15 近戰 STR' },
  { id: 'shooter_1', name: '射手 I', cost: 1, goldPrice: 120, icon: 'cat_bow', color: '#68D391', desc: '不持盾牌時 +5 弓箭 STR' },
  { id: 'shooter_2', name: '射手 II', cost: 3, goldPrice: 360, icon: 'cat_bow', color: '#68D391', desc: '不持盾牌時 +15 弓箭 STR' },
  { id: 'mage_1', name: '法師 I', cost: 1, goldPrice: 120, icon: 'cat_wand', color: '#63B3ED', desc: '不持盾牌時 +5 法杖 STR' },
  { id: 'mage_2', name: '法師 II', cost: 3, goldPrice: 360, icon: 'cat_wand', color: '#63B3ED', desc: '不持盾牌時 +15 法杖 STR' },
  { id: 'quick_aim_1', name: '快速瞄準 I', cost: 1, goldPrice: 150, icon: 'ico_arrow_buff', color: '#F6E05E', desc: '拉弓時間減少 10%' },
  { id: 'quick_aim_2', name: '快速瞄準 II', cost: 2, goldPrice: 280, icon: 'ico_arrow_buff', color: '#F6E05E', desc: '拉弓時間減少 20%' },
  { id: 'quick_aim_3', name: '快速瞄準 III', cost: 3, goldPrice: 420, icon: 'ico_arrow_buff', color: '#F6E05E', desc: '拉弓時間減少 30%' },
  { id: 'ranger_1', name: '遊俠 I', cost: 1, goldPrice: 140, icon: 'arr_lightweight', color: '#9AE6B4', desc: '+60 弓箭與遠程額外射程' },
  { id: 'ranger_2', name: '遊俠 II', cost: 2, goldPrice: 260, icon: 'arr_lightweight', color: '#9AE6B4', desc: '+120 弓箭與遠程額外射程' },
  { id: 'ranger_3', name: '遊俠 III', cost: 3, goldPrice: 380, icon: 'arr_lightweight', color: '#9AE6B4', desc: '+180 弓箭與遠程額外射程' },
  { id: 'magic_string_1', name: '魔弦 I', cost: 1, goldPrice: 150, icon: 'cat_mana', color: '#B794F4', desc: '不持盾 +1500 Base Mana，常駐 +500 Stamina' },
  { id: 'magic_string_2', name: '魔弦 II', cost: 2, goldPrice: 280, icon: 'cat_mana', color: '#B794F4', desc: '不持盾 +2500 Base Mana，常駐 +1500 Stamina' },
  { id: 'magic_string_3', name: '魔弦 III', cost: 3, goldPrice: 420, icon: 'cat_mana', color: '#B794F4', desc: '不持盾 +3500 Base Mana，常駐 +2500 Stamina' },
  { id: 'totem_of_hope_1', name: '希望圖騰 I', cost: 1, goldPrice: 160, icon: 'cat_support', color: '#FBD38D', desc: '所有法陣與圖騰柱持續時間延長 +5 秒' },
  { id: 'totem_of_hope_2', name: '希望圖騰 II', cost: 2, goldPrice: 300, icon: 'cat_support', color: '#FBD38D', desc: '所有法陣與圖騰柱持續時間延長 +10 秒' },
  { id: 'wave_sense_1', name: '感知 I', cost: 1, goldPrice: 150, icon: 'cat_light', color: '#FFF570', desc: '使 7 格內怪物獲得發光標記 (+15% 易傷)' },
  { id: 'wave_sense_2', name: '感知 II', cost: 3, goldPrice: 340, icon: 'cat_light', color: '#FFF570', desc: '使 10 格內怪物獲得發光標記 (+15% 易傷)' },
  { id: 'wave_sense_3', name: '感知 III', cost: 5, goldPrice: 520, icon: 'cat_light', color: '#FFF570', desc: '使 15 格內怪物獲得發光標記 (+15% 易傷)' },
  { id: 'vampire_1', name: '吸血鬼 I', cost: 1, goldPrice: 180, icon: 'wpn_vampire_tooth', color: '#9B4DFF', desc: '-20% 近戰/弓 STR，獲得 +5% 吸血' },
  { id: 'vampire_2', name: '吸血鬼 II', cost: 3, goldPrice: 380, icon: 'wpn_vampire_tooth', color: '#9B4DFF', desc: '-20% 近戰/弓 STR，獲得 +10% 吸血' },
  { id: 'vampire_3', name: '吸血鬼 III', cost: 6, goldPrice: 680, icon: 'wpn_vampire_tooth', color: '#9B4DFF', desc: '-20% 近戰/弓 STR，+15% 吸血，擊殺回復目標最大HP 8% (上限18HP)' },
  { id: 'berserker', name: '狂戰士', cost: 3, goldPrice: 360, icon: 'ico_atk_buff', color: '#FF4D36', desc: 'HP<50% 時 +15 近戰 STR；HP<33% 時 +30 近戰 STR' },
  { id: 'unyielding_heart', name: '不屈之心', cost: 3, goldPrice: 350, icon: 'ico_def_buff', color: '#ED8936', desc: 'HP<50% 時 +15% DEF；HP<33% 時 +30% DEF' },
  { id: 'coward', name: '膽小鬼', cost: 4, goldPrice: 400, icon: 'ico_speed', color: '#4FD1C5', desc: 'HP<50% 時 +15% 移速；HP<33% 時 +30% 移速' },
  { id: 'defender', name: '防守者', cost: 3, goldPrice: 350, icon: 'shd_heavy', color: '#63B3ED', desc: '自身發光聚怪 (-15%速度/傷害)；15格內怪物附加黑暗與 -10% 速度' },
  { id: 'vikings', name: '維京人', cost: 4, goldPrice: 420, icon: 'eff_sword', color: '#F6AD55', desc: '基礎 +5 近戰 STR，6格內每位隊友額外 +5 近戰 STR' },
  { id: 'soldier', name: '軍人', cost: 4, goldPrice: 400, icon: 'wpn_iron_sword', color: '#FC8181', desc: '最大 HP < 115 時 +20 近戰 STR (近戰 STR 上限鎖定 50)' },
  { id: 'fighter', name: '鬥士', cost: 4, goldPrice: 400, icon: 'wpn_fist', color: '#F687B3', desc: 'DEF < 20 時 +20 近戰 STR (近戰 STR 上限鎖定 50)' },
  { id: 'resistor', name: '電阻器', cost: 4, goldPrice: 420, icon: 'eff_paralysis', color: '#66FFFF', desc: '當自身帶有任一負面效果時 +30 近戰 STR' },
  { id: 'aether_substance', name: '以太物質', cost: 4, goldPrice: 450, icon: 'cat_mobility', color: '#E2E8F0', desc: 'DEF 上限鎖定 ≤ 0；HP > 99% 時常駐隱形 (怪物失去仇恨鎖定)' },
  { id: 'awakened', name: '覺者', cost: 4, goldPrice: 480, icon: 'book_dark', color: '#B794F4', desc: '+50% 魔法傷害與 +50% Base Mana' },
  { id: 'drip_of_acheron', name: '黃泉之淚', cost: 4, goldPrice: 400, icon: 'cat_water', color: '#4299E1', desc: '12 格內怪物治療回復率降低 -50%' },
  { id: 'wanderer', name: '遊子', cost: 5, goldPrice: 500, icon: 'ico_feather', color: '#68D391', desc: '+30 弓箭 STR (4格內每有1名其他玩家 -10 弓箭 STR)' },
  { id: 'tank', name: '坦克', cost: 5, goldPrice: 520, icon: 'hud_armor', color: '#A0AEC0', desc: '+20 DEF & +20 HP，6格內每位隊友額外提供 +12 DEF' },
  { id: 'guardian', name: '守衛者', cost: 5, goldPrice: 520, icon: 'eff_shield', color: '#F6E05E', desc: '+30 HP；自身 HP > 30% 時，12格內隊友獲得 +30 DEF' },
  { id: 'rose_of_void', name: '奈落之瑰', cost: 5, goldPrice: 580, icon: 'eff_shield_deb', color: '#D53F8C', desc: '12 格範圍內所有怪物防禦力降低 -50%！' },
  { id: 'cast_off', name: '蛻殻', cost: 6, goldPrice: 620, icon: 'kanji_fire', color: '#FF4D36', desc: 'HP < 50% 時防禦歸零，爆發獲得 +50 近戰 STR 與 +20% 速度！' },
  { id: 'pearl_of_abyss', name: '虛淵珍珠', cost: 6, goldPrice: 600, icon: 'eff_sword_deb', color: '#805AD5', desc: '12 格範圍內所有怪物攻擊傷害降低 -25%' },
  { id: 'book_of_wisdom', name: '智慧之書', cost: 6, goldPrice: 640, icon: 'book_light', color: '#ECC94B', desc: '自身 -30% 耐力上限；自身與12格內隊友獲得 +25% 全屬性 EM！' },
  { id: 'shelter', name: '庇護所', cost: 7, goldPrice: 700, icon: 'shd_plasma', color: '#90CDF4', desc: '自身 +60 HP (攻速略減)；HP > 40% 時 7格內隊友獲得隱形保護' },
  { id: 'battle_flag', name: '戰旗 <三模式>', cost: 4, goldPrice: 460, icon: 'flag_red', color: '#F56565', desc: '自身發光聚怪，隨主武器[E]同步切換：攻擊(+40近戰STR) / 防禦(+40 DEF) / 輔助(回血+50%基礎魔力)' },
  { id: 'command_flag', name: '指揮旗 <三模式>', cost: 4, goldPrice: 460, icon: 'flag_blue', color: '#ED8936', desc: '10格團隊光環：攻擊(隊友+30 STR) / 防禦(隊友+35% DEF) / 撤退(每3s回8HP & +10%速度)' }
];

// 5 Signature Artifacts — Removed Last-Survivor restriction, ONLY obtainable via In-Run 3-Choice Rare Roll!
const SIGNATURES = [
  { id: 'sig_antibiotics', name: '抗生素 Antibiotics', icon: 'eff_shield', color: '#63B3ED', desc: '【招牌首飾】+100 物理與全元素 DEF，並完全免疫所有負面異常狀態！' },
  { id: 'sig_epiphyte', name: '附生植物 Epiphyte', icon: 'cat_healing', color: '#48BB78', desc: '【招牌首飾】+100% 自然回復、+50% 吸血，每次擊殺回復自身 8% 最大生命！' },
  { id: 'sig_fiesta', name: '狂歡節 Fiesta', icon: 'pow_super', color: '#F687B3', desc: '【招牌首飾】+100% 全六種屬性元素精通 (All EM 翻倍)！' },
  { id: 'sig_lone_wolf', name: '孤狼 Lone Wolf', icon: 'ico_atk_buff', color: '#FF4D36', desc: '【招牌首飾】+50 近戰與弓箭 STR、+20% 移速、+25% 吸血、減少 50% 技能耐力消耗！' },
  { id: 'sig_nihility', name: '虛無 Nihility', icon: 'gdg_nihility_gaze', color: '#9B4DFF', desc: '【招牌首飾】HP > 70% 時常駐隱形脫仇恨，並對視野內所有怪物施加黑暗減準！' }
];

// Ability Slot Items — Strictly MAX 1 Equipped! Always active when equipped.
const ABILITY_ITEMS = [
  { id: 'powder_fire_1', name: '火屬性粉末 I', cost: 1, goldPrice: 100, icon: 'pow_fire', color: '#FF4D36', desc: '【僅限近戰武器生效】+25% 火屬性近戰 EM (+2.0 保底火EM)' },
  { id: 'powder_water_1', name: '水屬性粉末 I', cost: 1, goldPrice: 100, icon: 'pow_water', color: '#36D6FF', desc: '【僅限近戰武器生效】+25% 水屬性近戰 EM (+2.0 保底水EM)' },
  { id: 'powder_wind_1', name: '風屬性粉末 I', cost: 1, goldPrice: 100, icon: 'pow_wind', color: '#55FF66', desc: '【僅限近戰武器生效】+25% 風屬性近戰 EM (+2.0 保底風EM)' },
  { id: 'powder_earth_1', name: '土屬性粉末 I', cost: 1, goldPrice: 100, icon: 'pow_earth', color: '#BA6630', desc: '【僅限近戰武器生效】+25% 土屬性近戰 EM (+2.0 保底土EM)' },
  { id: 'powder_fire_2', name: '火屬性粉末 II', cost: 3, goldPrice: 280, icon: 'pow_fire', color: '#FF4D36', desc: '【僅限近戰武器生效】+50% 火屬性近戰 EM (+4.0 保底火EM)' },
  { id: 'powder_water_2', name: '水屬性粉末 II', cost: 3, goldPrice: 280, icon: 'pow_water', color: '#36D6FF', desc: '【僅限近戰武器生效】+50% 水屬性近戰 EM (+4.0 保底水EM)' },
  { id: 'powder_wind_2', name: '風屬性粉末 II', cost: 3, goldPrice: 280, icon: 'pow_wind', color: '#55FF66', desc: '【僅限近戰武器生效】+50% 風屬性近戰 EM (+4.0 保底風EM)' },
  { id: 'powder_earth_2', name: '土屬性粉末 II', cost: 3, goldPrice: 280, icon: 'pow_earth', color: '#BA6630', desc: '【僅限近戰武器生效】+50% 土屬性近戰 EM (+4.0 保底土EM)' },
  { id: 'powder_light_2', name: '光屬性粉末 II', cost: 3, goldPrice: 280, icon: 'pow_light', color: '#FFF570', desc: '【僅限近戰武器生效】+50% 光屬性近戰 EM (+4.0 保底光EM)' },
  { id: 'powder_dark_2', name: '暗屬性粉末 II', cost: 3, goldPrice: 280, icon: 'pow_dark', color: '#9B4DFF', desc: '【僅限近戰武器生效】+50% 暗屬性近戰 EM (+4.0 保底暗EM)' },
  { id: 'super_powder', name: '超級粉末', cost: 7, goldPrice: 650, icon: 'pow_super', color: '#FF00E0', desc: '【僅限近戰武器生效】+75% 全近戰屬性 EM，-30 近戰 STR' },
  { id: 'iron_arrow', name: '鐵箭', cost: 1, goldPrice: 100, icon: 'arr_iron', color: '#FFFFFF', desc: '【僅限弓箭生效】+5 弓箭 STR' },
  { id: 'steel_arrow', name: '鋼箭', cost: 2, goldPrice: 200, icon: 'arr_steel', color: '#B84DFF', desc: '【僅限弓箭生效】+10 弓箭 STR' },
  { id: 'gold_arrow', name: '鍍金箭', cost: 3, goldPrice: 300, icon: 'arr_gold', color: '#FFAA00', desc: '【僅限弓箭生效】+20 弓箭 STR' },
  { id: 'lightweight_arrow', name: '輕型箭', cost: 3, goldPrice: 320, icon: 'arr_lightweight', color: '#55FF55', desc: '【僅限弓箭生效】+9 弓箭 STR、彈速提升、-20% 蓄力時間' },
  { id: 'heavy_arrow', name: '重型箭', cost: 3, goldPrice: 320, icon: 'arr_heavy', color: '#B84DFF', desc: '【僅限弓箭生效】+50 弓箭 STR，蓄力時間 +0.2s' },
  { id: 'elem_arrow_fire', name: '火屬性箭矢', cost: 3, goldPrice: 320, icon: 'arr_elem', color: '#FF4D36', desc: '【僅限弓箭生效】+12.5 弓箭 STR 及 +7.0 火屬性弓 EM' },
  { id: 'elem_arrow_water', name: '水屬性箭矢', cost: 3, goldPrice: 320, icon: 'arr_elem', color: '#36D6FF', desc: '【僅限弓箭生效】+12.5 弓箭 STR 及 +7.0 水屬性弓 EM' },
  { id: 'elem_arrow_wind', name: '風屬性箭矢', cost: 3, goldPrice: 320, icon: 'arr_elem', color: '#55FF66', desc: '【僅限弓箭生效】+12.5 弓箭 STR 及 +7.0 風屬性弓 EM' },
  { id: 'elem_arrow_earth', name: '土屬性箭矢', cost: 3, goldPrice: 320, icon: 'arr_elem', color: '#BA6630', desc: '【僅限弓箭生效】+12.5 弓箭 STR 及 +7.0 土屬性弓 EM' },
  { id: 'diamond_arrow', name: '鑽石箭', cost: 10, goldPrice: 900, icon: 'arr_steel', color: '#36D6FF', desc: '【僅限弓箭生效】基礎弓箭 POW 減半，每箭隨機追加 +2d6 (2~12) 額外 POW！' },
  { id: 'flint', name: '燧石', cost: 1, goldPrice: 110, icon: 'mat_stone', color: '#A0AEC0', desc: '+1 近戰基礎 DMG' },
  { id: 'whetstone', name: '磨刀石', cost: 4, goldPrice: 400, icon: 'ico_whetstone', color: '#CBD5E0', desc: '+4 近戰 DMG (快攻速武器+2)，-75% 近戰 STR，-100% 近戰 EM' },
  { id: 'ruby', name: '紅寶石', cost: 1, goldPrice: 120, icon: 'ico_ruby', color: '#E0115F', desc: '+15 最大 HP' },
  { id: 'sapphire', name: '藍寶石', cost: 1, goldPrice: 120, icon: 'ico_sapphire', color: '#0F52BA', desc: '+1500 Base Mana' },
  { id: 'topaz', name: '托帕石', cost: 1, goldPrice: 120, icon: 'ico_topaz', color: '#FFC067', desc: '+2000 最大 Stamina' },
  { id: 'aquamarine', name: '海藍寶石', cost: 4, goldPrice: 380, icon: 'ico_aquamarine', color: '#7FFFD4', desc: '+4500 Base Mana' },
  { id: 'mintalite_feather', name: '薄鋁羽毛', cost: 2, goldPrice: 240, icon: 'ico_feather', color: '#55FF55', desc: '+25% 移動速度' },
  { id: 'ferrosylph_amulet', name: '霞鐵護符', cost: 4, goldPrice: 380, icon: 'cat_ability', color: '#7FFFD4', desc: '+20 法杖 STR' },
  { id: 'simple_prism', name: '簡易元素棱鏡', cost: 6, goldPrice: 550, icon: 'ico_prism', color: '#FFFFFF', desc: '戰鬥中獲得全四基礎元素 +3.5 EM' },
  { id: 'elemental_prism', name: '元素棱鏡', cost: 12, goldPrice: 1100, icon: 'ico_prism', color: '#FFFFFF', desc: '全六屬性獲得 +5.0 EM！' }
];

// All 19 Spells — Meta Gold Shop Unlockable, Cast with [R]
const SPELLS = [
  { id: 'spell_leap', name: '飛躍', cost: 1, goldPrice: 180, cd: 8.0, staminaCost: 1500, icon: 'cat_mobility', color: '#55FF66', desc: '消耗 1500 耐力向準星方向快速飛躍突進。' },
  { id: 'spell_blast_jump', name: '爆能躍升', cost: 1, goldPrice: 200, cd: 9.0, staminaCost: 1600, icon: 'book_fire', color: '#FF4D36', desc: '原地爆炎躍起震退周圍怪物並獲得短暫無敵滯空。' },
  { id: 'spell_accelerock', name: '衝岩', cost: 1, goldPrice: 200, cd: 8.0, staminaCost: 1600, icon: 'book_earth', color: '#BA6630', desc: '瞬間地面岩石突進並撞擊路徑魔物。' },
  { id: 'spell_inferno', name: '熾燃焰域', cost: 1, goldPrice: 260, cd: 28.0, manaCost: 2500, duration: 30.0, arrayRadius: 260, icon: 'book_fire', color: '#FF4D36', desc: '展開 30s 火焰法陣：範圍內隊友 +2.0 火EM 及 +15 近戰/弓 STR。' },
  { id: 'spell_aqua_ring', name: '潮汐之環', cost: 1, goldPrice: 260, cd: 28.0, manaCost: 2500, duration: 30.0, arrayRadius: 260, icon: 'book_water', color: '#36D6FF', desc: '展開 30s 潮汐法陣：範圍內隊友 +2.0 水EM 及 -25% 技能 Mana 消耗。' },
  { id: 'spell_tornado', name: '風颶亂舞', cost: 1, goldPrice: 260, cd: 28.0, manaCost: 2500, duration: 30.0, arrayRadius: 260, icon: 'book_wind', color: '#55FF66', desc: '展開 30s 疾風法陣：範圍內隊友 +2.0 風EM 及 -25% 耐力消耗。' },
  { id: 'spell_floral_aroma', name: '芬馨花海', cost: 1, goldPrice: 260, cd: 28.0, manaCost: 2500, duration: 30.0, arrayRadius: 260, icon: 'book_earth', color: '#BA6630', desc: '展開 30s 花海法陣：範圍內隊友 +2.0 土EM 及 +25% 治療率。' },
  { id: 'spell_hp_array', name: '血量回復法陣', cost: 2, goldPrice: 420, cd: 22.0, manaCost: 2500, duration: 15.0, arrayRadius: 190, icon: 'cat_healing', color: '#68D391', desc: '展開 15s 生命法陣：每 3 秒為陣內所有隊友回復 4 HP。' },
  { id: 'spell_stamina_array', name: '耐力回復法陣', cost: 1, goldPrice: 240, cd: 25.0, manaCost: 2500, duration: 30.0, arrayRadius: 220, icon: 'ico_stamina', color: '#FBD38D', desc: '展開 30s 耐力法陣：陣內隊友每秒額外回復 +600 Stamina。' },
  { id: 'spell_mana_array', name: '魔力回復法陣', cost: 1, goldPrice: 260, cd: 25.0, manaCost: 2500, duration: 30.0, arrayRadius: 240, icon: 'cat_mana', color: '#63B3ED', desc: '展開 30s 魔力法陣：陣內隊友 +3000 Base Mana 並每秒回復 +400 Mana。' },
  { id: 'spell_def_array', name: '防禦法陣', cost: 1, goldPrice: 250, cd: 25.0, manaCost: 1000, duration: 30.0, arrayRadius: 220, icon: 'eff_shield', color: '#ECC94B', desc: '展開 30s 防禦法陣：陣內所有隊友獲得 +50 DEF！' },
  { id: 'spell_meat_shield', name: '肉盾', cost: 2, goldPrice: 380, cd: 25.0, staminaCost: 4000, duration: 20.0, icon: 'hud_armor', color: '#ED8936', desc: '持續 20s 護體光環：自身與周圍隊友獲得 +70 DEF！' },
  { id: 'spell_escape', name: '逃脫', cost: 1, goldPrice: 220, cd: 16.0, duration: 5.0, icon: 'ico_speed', color: '#4FD1C5', desc: '犧牲 33% 當前 HP，5 秒內獲得 +100% 極限移動速度！' },
  { id: 'spell_highlight_trap', name: '感知陷阱法陣', cost: 1, goldPrice: 200, cd: 18.0, manaCost: 2000, duration: 20.0, arrayRadius: 220, icon: 'book_light', color: '#FFF570', desc: '佈置法陣使踏入的所有怪物獲得 15s 發光標記 (+15% 易傷)。' },
  { id: 'spell_shred_array', name: '破甲法陣', cost: 1, goldPrice: 300, cd: 22.0, manaCost: 2000, duration: 20.0, arrayRadius: 220, icon: 'eff_shield_deb', color: '#FC8181', desc: '展開 20s 破甲法陣：陣內所有怪物 DEF 降低 -30%！' },
  { id: 'spell_gravity_array', name: '重力倍增法陣', cost: 1, goldPrice: 280, cd: 24.0, manaCost: 2500, duration: 30.0, arrayRadius: 240, icon: 'book_dark', color: '#9B4DFF', desc: '展開 30s 重力法陣：大幅減緩陣內所有怪物 40% 移動速度。' },
  { id: 'spell_invis_cloak', name: '隱形斗篷', cost: 1, goldPrice: 260, cd: 30.0, manaCost: 3500, duration: 15.0, icon: 'cat_dark', color: '#CBD5E0', desc: '獲得 15s 隱形狀態，怪物立即失去鎖定（受傷解除）。' },
  { id: 'spell_astral', name: '星體投射', cost: 1, goldPrice: 260, cd: 25.0, manaCost: 1800, duration: 8.0, icon: 'cat_spell', color: '#B794F4', desc: '靈體閃現脫戰並留下幻影誘餌吸引周圍怪物火力 8 秒。' },
  { id: 'spell_purify_wave', name: '淨化微風法陣', cost: 1, goldPrice: 240, cd: 22.0, manaCost: 1800, duration: 15.0, arrayRadius: 200, icon: 'cat_support', color: '#9AE6B4', desc: '驅散陣內負面異常並提升耐力與生命自然回復。' }
];

// All 23 Gadgets — 3 Active Slots on Bottom Bar + Unlimited Swap in [Tab] Backpack!
const GADGETS = [
  { id: 'gdg_ice_cage', name: '冰霜囚籠', cd: 45, maxCharges: 1, icon: 'eff_freeze', desc: '在身邊展開 7 秒寒冰結界阻擋並凍結靠近的怪物。' },
  { id: 'gdg_ice_barrier', name: '冰霜屏障', cd: 35, maxCharges: 1, icon: 'cat_water', desc: '於前方生成一道臨時冰牆阻擋怪物與彈幕 (30s)。' },
  { id: 'gdg_small_hp', name: '小瓶回復藥水', cd: 22, maxCharges: 2, icon: 'gdg_small_hp', desc: '立即回復 33% 最大生命值。' },
  { id: 'gdg_large_hp', name: '大瓶回復藥水', cd: 42, maxCharges: 1, icon: 'gdg_large_hp', desc: '立即回復 100% 滿額生命值！' },
  { id: 'gdg_mana_regen', name: '魔力回復藥水', cd: 30, maxCharges: 1, icon: 'gdg_mana_regen', desc: '10 秒內提升 +100% Mana 回復速度。' },
  { id: 'gdg_mana_pot', name: '魔力藥水', cd: 32, maxCharges: 2, icon: 'gdg_mana_pot', desc: '立即回滿 100% 最大 Mana。' },
  { id: 'gdg_crystal_pot', name: '結晶藥水', cd: 50, maxCharges: 1, icon: 'gdg_crystal_pot', desc: '立即獲得 +20 點終極技能能量！' },
  { id: 'gdg_battle_horn', name: '戰吼號角', cd: 35, maxCharges: 1, icon: 'gdg_battle_horn', desc: '15 秒內自身與周圍隊友 +15 近戰/弓 STR 且耐力消耗 -30%。' },
  { id: 'gdg_prelude', name: '序言唱詠', cd: 35, maxCharges: 1, icon: 'gdg_prelude', desc: '10 秒內提升 +100% 全屬性魔法 EM！' },
  { id: 'gdg_reborn_heart', name: '重燃心火', cd: 45, maxCharges: 2, icon: 'gdg_reborn_heart', desc: '消耗33%當前HP：20秒內獲得 +5 火EM 與 +25% 攻速爆發！' },
  { id: 'gdg_overload', name: '超負荷', cd: 50, maxCharges: 1, icon: 'gdg_overload', desc: '消耗 60% 當前 Mana，10 秒內所有技能與法杖 0 Mana 消耗無限連發！' },
  { id: 'gdg_nature_pot', name: '自然藥水', cd: 30, maxCharges: 2, icon: 'gdg_nature_pot', desc: '立即淨化自身所有負面異常狀態並小幅回血。' },
  { id: 'gdg_phantom_dive', name: '幽影潛行', cd: 18, maxCharges: 2, icon: 'wpn_dark_knife', desc: '瞬移至最近敵人背後奇襲並獲得 3 秒隱形。' },
  { id: 'gdg_acedia', name: '阿瑟迪亞', cd: 45, maxCharges: 1, icon: 'gdg_acedia', desc: '15 秒內大幅遲緩周圍所有怪物 50% 攻擊與施法頻率。' },
  { id: 'gdg_nihility_gaze', name: '虛無的凝視', cd: 35, maxCharges: 2, icon: 'gdg_nihility_gaze', desc: '10 秒內削弱周圍怪物元素抗性與傷害。' },
  { id: 'gdg_jump_pad', name: '彈跳墊', cd: 30, maxCharges: 1, icon: 'gdg_jump_pad', desc: '部署彈跳裝置，踩踏時高速彈射越過怪海。' },
  { id: 'gdg_explosive_trap', name: '爆破陷阱', cd: 28, maxCharges: 2, icon: 'gdg_explosive_trap', desc: '部署高爆地雷 (無友傷)：怪物觸發時造成 33% 最大生命真實傷害 (Boss上限80真傷)！' },
  { id: 'gdg_stun_trap', name: '暈眩陷阱', cd: 22, maxCharges: 3, icon: 'gdg_stun_trap', desc: '部署電擊陷阱 (無友傷)：觸發時範圍暈眩怪物 5 秒！' },
  { id: 'gdg_crystal_shield', name: '水晶護盾', cd: 35, maxCharges: 2, icon: 'gdg_crystal_shield', desc: '獲得 1.5 秒絕對無敵護盾！' },
  { id: 'gdg_demon_dice', name: '惡魔的六面骰', cd: 35, maxCharges: 1, icon: 'gdg_demon_dice', desc: '花費 10 終極能量擲骰：1~5 獲得 0/10/30/40/50 能量；擲出 6 清空能量！' },
  { id: 'gdg_lucky_coin', name: '幸運幣', cd: 20, maxCharges: 1, icon: 'ico_gold', desc: '戰鬥中拋硬幣：正面 20s 移速 +50%；反面短暫暈眩 1.5s。' },
  { id: 'gdg_escape_btn', name: '逃脫按鈕', cd: 45, maxCharges: 2, icon: 'cat_mobility', desc: '消耗 15% 當前 HP 立即重置戰鬥計時器為 0 (瞬間觸發脫戰回血與毀滅者重封印！)。' },
  { id: 'gdg_grenade', name: '手榴彈', cd: 12, maxCharges: 3, icon: 'gdg_grenade', desc: '投擲破片手榴彈：造成 15 點範圍真實傷害並瞬間炸開樹木與礦石！' }
];

// All 15 Ultimates — 10x Charge Cost (50-90 Energy), +1 Energy per monster kill, Zero Friendly Fire!
const ULTIMATES = [
  { id: 'ult_rampage', name: '狂暴 Rampage', chargeCost: 70, icon: 'ico_atk_buff', color: '#FF4D36', desc: '15 秒內獲得 +15% 速度、+30 近戰與弓箭 STR，並大幅強化衝刺距離！' },
  { id: 'ult_purify', name: '淨化 Purify', chargeCost: 50, icon: 'cat_healing', color: '#63B3ED', desc: '淨化全隊所有負面效果，賦予全隊 +15 吸收護盾與 30 秒元素護盾。' },
  { id: 'ult_death_chain', name: '死亡連鎖 Death Chain', chargeCost: 70, icon: 'wpn_soul_scythe', color: '#9B4DFF', desc: '瞬移斬擊最近敵人並標記 7 秒；7 秒內擊殺自動連鎖瞬移下一名敵人並刷新時間！' },
  { id: 'ult_starfall', name: '星塵 Starfall', chargeCost: 60, icon: 'kanji_light', color: '#FFF570', desc: '啟動 15 秒星辰守護：期間若受到致命傷將立即滿狀態原地復活並震飛怪群！' },
  { id: 'ult_death_mark', name: '死亡印記 Death Mark', chargeCost: 90, icon: 'kanji_dark', color: '#CC1111', desc: '對大範圍內所有敵人施加倒數印記 (無友傷)：引爆時秒殺普通怪，對 Boss 造成 180 + 18% 最大HP真實傷害！' },
  { id: 'ult_glory_heart', name: '榮耀之心 Glory Heart', chargeCost: 60, icon: 'hud_absorb', color: '#ECC94B', desc: '立即將自身吸收護盾 (ExtraHealth) 設置為 75 HP！' },
  { id: 'ult_great_grenade', name: '自爆兵 Great Grenade', chargeCost: 90, icon: 'gdg_grenade', color: '#ED8936', desc: '釋放超新星爆破 (已關閉友傷)：對周圍大範圍所有怪物造成 90 點真實傷害！' },
  { id: 'ult_instant_protect', name: '瞬移堡壘 Instant Protect', chargeCost: 50, icon: 'eff_shield', color: '#4FD1C5', desc: '瞬間支援交戰隊友(單人則原地展開)，自身與隊友獲得 +40 DEF 持續 20 秒！' },
  { id: 'ult_inspire', name: '靈光乍現 Inspiration', chargeCost: 90, icon: 'hud_ult', color: '#F687B3', desc: '全隊所有成員立即獲得 +30 點終極技能充能能量 (自身返還 +30)！' },
  { id: 'ult_all_seeing_eye', name: '全視之眼 All Seeing Eye', chargeCost: 50, icon: 'eff_seal', color: '#FFF570', desc: '對視野內所有怪物與 Boss 施加 15 秒封印 (-30% 最大HP) 與發光易傷標記！' },
  { id: 'ult_destroyer_befall', name: '「毀滅者」再臨', chargeCost: 70, icon: 'wpn_destroyer', color: '#CC1111', desc: '15 秒內使弓箭/遠程攻擊附體未削弱神話「毀滅者」(120 POW 貫穿神箭，且無自封副作用)！' },
  { id: 'ult_skybreaker', name: '破霄 Skybreaker', chargeCost: 50, icon: 'wpn_hurricane_bow', color: '#68D391', desc: '15 秒內大幅增加 +350 遠程射程與箭矢穿透能力！' },
  { id: 'ult_ethereal_ignition', name: '瞬華 Ethereal Ignition', chargeCost: 70, icon: 'ico_mana_buff', color: '#B794F4', desc: '15 秒內獲得 +30 法杖 STR 與 +50% Mana 極速回復！' },
  { id: 'ult_chaos_lockdown', name: '混沌禁錮 Chaos Lockdown', chargeCost: 80, icon: 'eff_chaos', color: '#805AD5', desc: '短暫詠唱後對大範圍內所有怪物與 Boss 施加 5 秒強制暈眩與麻痹！' },
  { id: 'ult_breeze', name: '隨風而行 Along With The Breeze', chargeCost: 70, icon: 'kanji_wind', color: '#55FF66', desc: '創造持續 15 秒疾風聖域：領域內全隊獲得 +60% 移動速度並每秒恢復 10 HP！' }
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

  // ==================== MODULE: ./data/packAssets.js ====================
  __factories["./data/packAssets.js"] = function(__exports, __require) {
// Auto-baked 64x64 / 32x32 pixel sprites & icons directly from Devas-Resource-Pack models & textures
const PACK_ASSETS = {
  "wpn_broken_odachi": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABpElEQVR42u2bSU4CURRFGRBGxrETJ47diAYxMFWIOnAJhrb6ECsiXWEJiIqyCI0hGt2Oi3jmfYNhDZ5/d3Bec/+tl1QmY2VlZQXQ5sbWNxp+cjsWZBEUepgkMuj3eQVQ4JbjSHqTMuFd15Ver8eEv+pec+FrjbokScKEV7PrdDrcncd2PoxCieOYCe/4nkTtNhP+olbldt4LAhlSd17BXd9jwl/GsTw9zpnwuu/JYMiNt1jDQ8fb7qAvjVaTG3Kw2V7j7YhqeOh4qwkP6/YacrAHzCAMRZ87G29p8Hq6xsZb9Ola3R4Lb+OtPV3b73me4XlhwIBfh8TFW4U8L2wbWOzp2pywyjuyaO3yTtcKe+ccyCIqmQLg4GdOQR78Q3lNjw08pggGNirJuJGXt7T8B42B167r6H/dn/HG3nS+vi/LSYUHP/eLZueRnV8Z3sf0lAev4Dr664aHG3vkzj+HReP279MTZsIbVffkc0bcee/3nV8lPBT8tJk3hrccV5id15DzMjriGh6y82jDy+VyolcdnOGtFyGbzQr+T6uMlZWV1T/XDy7IvQMlFME6AAAAAElFTkSuQmCC",
  "wpn_wooden_odachi": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABfklEQVR42u2bQUrDUBCGswhZiWs3brr2IkqstBu1McG68AxabaHYtVhpSoxVxB7AhZaWEhS9jocYmVciOUO/+SEH+Oafmfe/B/E8k8lkAmhzY+sXDf/zdCbIIpTw8zTiFUCBFfwrb3Ph34fHTPjZ3ZG1PRJewdHOY2e+yBJu27/dHooWANv2WPjZfUuQEbeMt+ijDr3wsOe8xlvszKPjbZHF3KPuY9giO59wFx463io4Fl6PObTzy/TE4i0y5Ngzlj1dW7y1eGszv+7w35M2+2KDcb4KiYu3Cnle33aw2Kdrhb2MazLt7vBmXmEfe/syHTRdAXDwk15dnvsHshivbnWYIjjYQVOyq1CW4/gfGgOvrmvrIxeec76zJ8VDwoN/6TfczCOdLxce8qhTcG396sLDtT1y5l9vGm7bf+anPPj8OpTRxa7otRYZb/WbjyKm87rwynjLcr4bupCDdL5ceIs0Ys48duEFQSD6qoOb+WoRfN8X/J9WnslkMq25/gDVU8I4xTD3BgAAAABJRU5ErkJggg==",
  "wpn_ice_odachi": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABEUlEQVR42u2bMQrCQBBFt1hSiU0IazZFqtzSzsZDWAla6xFEEDyA9oKdrf3IBBZyBfP+hxzgzZ+d+SybECRJkgBaLlYfNPzuYoYsgkOvD19DFgAPvz2ZnR9g+OMd3PZYeHf++gY7jz3zaHj8wEO3Pdp5xVu1vbK9nNeqU7afufNYeHS8xU97NLzirUKOBp6c17RXvJXzgle2/3dgrPMOudk/R1jsqitPUm4v48Vbh22axoZhGAuAhW/bdoTHFMEhc87mBSjwgfI8bQrf9z2v7R0+pSR47MDDOj+d9nKeAu/nHet8afuu65jw6D3vn/Y8Db6ua67zZdW5+zj4qqrMb3Vwq25ahBij4f+0CpIkSTPXD1l4vJfc7Cy9AAAAAElFTkSuQmCC",
  "wpn_poison_odachi": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABUElEQVR42u2bzUrDUBCFswhZibsQkyyyyntkX0XtD2iiaGkXdqNtcVUR8QcrFkkUfEof4soECnmGfue8wTdn7txzh8TzJEmSANrfO/hDw1fjxiGLYNBFUbjz6RevAHj4w17PlXcNF36wWHPb/vT+jev88PWT6/zx0wsXfrD6AA88Krw5f7n85cKXNzUXvrr+BsOPG3C2n9XcaX+2rBVvkfD91Zrb9v138Ktu9LxRvEXCo+NtdQtOeOWkVrxVvKUNPOzqul1jkVfXirdaXRPPPDneDucQ+C4kLt4a5NHJQwuLXV0b7MXVT/uiw62uDTYMQ5fnuRs9brjwcRy38JgiGGSSJM4KsIX3KJ+ndeGzLOO1vcFHUSR47MDDOt+d9nKeAm/nHev8tu3TNGXC656nwmOdN3ArADrkIKd9EASumM548N0i+L7v8H9aeZIkSTuufzYqX1h18eOaAAAAAElFTkSuQmCC",
  "wpn_fire_odachi": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABDUlEQVR42u2bwQnCQBBF97AEEfGyhJjkkIvpI/fYgC14tAALEGzPJixiZFYWtgXz/ocU8ObPznyWTQiSJEkAHQ+nDxrebsGQRXDoZVkMWQA8/GVdzR4JDH/fgdueCp+df53BzlPPPBpeAw/d9mjnFW/V9sr2cl6rTtl+485T4dHxVtMeDa94q5CjgSfnNe0Vb+W84JXt/xwY67xDvq+/RIdddeVJij33vHjrsG3b2jzPuQBY+L7vMzymCA45DIN5AQp8oDxPq+GnaeK1vcN3XSd47MDDOl9PezlPgffzjnW+tP04jkx49J73T3ueBp9S4jpfVp27j4Nvmsb8Vge36uoixBgN/6dVkCRJ2ri+YxpnIZoSjH4AAAAASUVORK5CYII=",
  "wpn_iron_odachi": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABEUlEQVR42u2bsQnCYBSE/yKkEpsQYgISENI5ixvYuoOFlZVY2IgLOEvsjHWcQNQdnrxAICuY726D793lcogJQZIkCaDpZPZBw9f1zZBHcOj98WDIA+DhT5ezPduWC/+4N9zYY+Hd+e/rzXUe+8yj4fGFh4492nnNW8Ve217O61WnbT9y57Hw6HmLb3s0vOatRo4KT86r7TVv5bzgte3/HRjrvENuVvMOFvuqc9jtemHX3ZI3bx02TVOrqqo7ABY+z/MOHnMEhyyKwvwAPXyg/D1tCF+WJS/2gqfC94WHdX7Y9ij4JEm4zvexz7JMsVfbk+A98oInFh4aHlt4cRyb/6qDgx8eIYoiw39pFSRJkkauH7lTpBpToTm0AAAAAElFTkSuQmCC",
  "wpn_electric_odachi": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABYUlEQVR42u2bPU7DQBCFt6RANG5cuKLmCtQpLQqX3MIuUlBRxZah4EeiCLJAQSuFCySFj+BzoMAdBg3SRqso4gD7zZNWW39v38zaa69zJpPJZEpfZ6f5Nxp+s90K1gS0AQp92y0EaUCA959rLjx25e+fH2WaJoO32NPg0Sv/87Xj1jwaHhv7l9clt+Gh4e+eHtjw6JpHw2O3urePFRcevfJ4eGzDw2916Mdb9DGWHWDaSY7Bs+ARNX8IiGp4ClgUxR4UeXSNhD8W+6S/0ipUPA5jn2WZ+HXC8H3fS9M0ouABPp5jQ5I0oOs68d7LMAx7WB3vNxcyvz5Pu+YVTuEVPBgRDNDoIxrezLk/AxReTYjrP3n4PM+lck7iJjiOo+Dg/9sGk4498kVGVx4Nfyz2CHiNPRoeHfuryxMWfNjTkTWvsFVVCTL2ClvXtbRtKzqj/7Evy5J9ywJ9z8ZkMplMAP0CKce1/lUoy5kAAAAASUVORK5CYII=",
  "wpn_muramasa": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABiUlEQVR42u2bPUrFQBSFZwFiF2KSIlWwSZmQ4skIKSSlZBGuwCfY2Gh4lQvI49m7ghTiElyAe7C2vnIGR4ZoYT3nXrgL+M65PzNDYoyGhoZG5HF8dPKBpIVv21a2xgidCB4eSQ0/sbkfws+M8OfWClKdZ4VfWMue2nkIsDCX/cRc9hPzqpu17Enht8zw14zwTdM4+B0j/NlmIxDggdV5CHBgdv6Z2fknZudnVnjkTve8nvD0Vqe3Or3VEcBTv9svzA+Y+m6v7/aEPa/TXvc8Yc9H/XXGX2Bhz0cPv765hWUf/Xc5gHt9vJC7bxGo4EMRXvaXcm+MfL6dukTp0w28cRwFKe+E8EmSSFVVMgyDqwQaAQCa57mDz7JM6rp2ItwwiODh4X5Zlg7eD0LMhKjf9QCWpqlzHvBwf70KkVG2Q9jzRVH8OP/fQ1I0Ze97nmrgAdz3/LrsaVYdwOng16uOCt5a+2vV0cB3XSdwn67nvQBXxkjf904Ayh+OAH3L+KNR1IcZDQ0NjVV8Af2NpgjGzYV4AAAAAElFTkSuQmCC",
  "wpn_baseball_bat": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAC1ElEQVR42u2azWpTURSF7wOIY19FaCUVo6YhFAqWDBw56aB0YKWDxhRyLZRWsaWEYm1UpBkUfyqC0tJZ8XV8iCNrx5XuHG+iDrvOPbBGGX3fvnefc/dJlpWrXOUq1xVc16/d+IkkC99dvRN+vHkYkhNBeKT/rBbO9hfCx825kISEGB4532+aBERaAuB67XsBIfyXnXkTgHzablhkJYwT4CUcPsVvdT0J/wKfL06F3ZVK6G80LDISAHKU1wy+16qOwB916iPwr9fvawlg0zMBrarFwyNby7cM3guQqj67vhfg4SkA8LuPb2vC9/NZy7jqS8MftAZhsxup/tL0EF5GwCR4PgGoOuC9AKnqo+NTQAyPjj/o+jPW8CThbb/PZ00A93ovYHNpyuBRfemm9/nFAPrrzoNCeBkBgNhbnQkIKw14BPCIh5esPuBZ+W/dpoXw6PgUAPDeel0L/rBdDUUCjrfnhgLQ9F61ROGR027zD3gElUfV3+WN0F27ayKk3nvAn7ycNwExfGfxpgEDngLkml5/o2YCcLrzAghPATLwRQIQHnEpYWt5Wh+eX3gccnj4978fe0T685ZbnYc/aF9+4EgJoARWnPDf95oWe++fVAZZqWjC+7H2xdtHQwGAR/CFh71eHp4CEAoYwncampNdD89LDQjgUJPwcgLGwfuJLvLh+YJFDp4DjliAh+c0VxLeX2hwrl8En6ktXmrE8Hga/CxfGt6f9jjs8ONsWfj4RoeXGv4mRxqesz0PT/Akqs/pDm904lm+NDzG2YTnfk8BsvCxAH+pwYsMmXHW/wjw8LL7fdz8fOUxyuY8v4RXfvR53vcXmJLn+0nnfX+BKd3tJ8HjpJcMPI66SAwvL8A3PQ+fVPV91+dRN0l4bnlJPPbj4JPY5wnu3/t4v09CgJ/sJLPfZ9GVFoL/5icDH0u4/K+e8Gjrb80wSfgiEVm5ylWucl3h9QuVCUTzZ5FJNQAAAABJRU5ErkJggg==",
  "wpn_iron_sword": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABnklEQVR42u2bvUpDQRCFtzIhBEGwuE0atdNG0glWCpYiktKfxs7GdBYWIhYiaOEPWJhCUQLXFzAPkecQ9R1GzsLKch9hvxk4ENJ9c+bO3rNwQ/Dy8vIqvGa71Q8a/vfr25BNEPTL+5shGyDgp9GzIRuQ4CXBoxqAh795uDNpOp2y4SXk2H9OJlFIeKTzt4/3JiGdT/ByHQd/cX0V4bXpcWMveAl5zid45DmfLzzf9tSxxy48NDz29Vbw47q28UfNzfNqAC7SpmDjeZ6a57HwnuepeR5/meF53vM8aOzTu71ve+IFJvb2FpHnm2CoPC+w4+3qHzCHV5YvPs8L7vKgZ5J+n+4tmBQvMyh5Pk2BmvB6tmIb/bko1MLbCsHUhPP9XpwAFPwgtE0NGIRgo5PFKMzoC/ywM29HoRMbIGkKpOKXX+78sFtF6X+p6ClIzku58zlw0fByXmM/yNxHPfPJeYE3nS/+mcc6nxYe0vnmUYd0vnnUYV9yMPCrSzNc5zf7LZPWllss5/Mm7Ky3LQn7zc1wt2v4r66Cl5eXV6H1BxqVr4nMyN3SAAAAAElFTkSuQmCC",
  "wpn_diamond_sword": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACgUlEQVR42u2bTW8SURiF+wOMa/+tK11o3RA3urJGgl0UxdQKM0OBVsIMXZimjQkfvTPDx4AahraJtZSWY86LGOLCHzDvvMmTALvn3Dt3cm7CxkY66aSTTsLn/r0HP1TLH2z9hMoQKN067UJlABRuf+2CAdjZK10BUPasdQYGQPmD14p2AEWD0IAB7G7/0rX6K3myk7+WAFTJ+10DkivMBJXyrz7eCKrkw9CAvCjNBV3yQx9h5CNTvhV0HXi+AQN4VF/gae1O2TPfNmAAD92FBKBK3rQNGMDjzwsJQNe2NwYM4Fn1TgLQtfItH+S5cysB6Drt/QDkZWkuqJLvhSHI1u6NoEo+Gg1A3hZmgir58bchRqMB3u1cC6rkWWcZgJO9wp62Vrfe5520zyurtJRnl2cAavu8ussM3X0+Utzn5TJj6EuXV9fn2eUJu7zaPs8un/Z5bX2eAajt8wyAXZ4BqOvzDIBdXt1lxnqfT/Rlxr9i/M4ur6LPU+zJ5oe/gqvLDMIun/g+T7nNTBGEnyfzGQi7vJo+v9oFDIHz6XgsqDrwig0LDOFN7lR2gCp5q2GBAXQmBrl8R1Cz9asNB47rwEyMBEC4C0jiD79910b9qILhJEAQL+HvJNG7QJ5510LJtdCLfXy/7AvrwomWt10blWYZndigGxtEFz09z3zNddA4qsKPffTPQwlAjbzjLVc+igNMLgcSgBr5fc9BybMRTJcrzwD0vOq8MmrNCnrTAN0/AaiRtz2+6qoYTkNEF31BjXz+sIByswx/ylfdQFAjn9m28P6wgC/jE4TnoaBGPlu0QfKewfH4RFD3p4N6x8cKtf+5UXPg/S+EjXTSSSedhM5vd4qN9IkPRd0AAAAASUVORK5CYII=",
  "wpn_pegasus": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACfElEQVR42u2a30uTYRTH9wdE1/090VWE4EWyMjMpzcxi4c3SEUpeKBQLpJeyuebUmYGz2Ebpmsy1n+qqzdnm3s295EWGI63IdTO/cV7Iy/6Afd8vPH/A53zPc55zHo7JZMiQIUMNpJMnTu3JoYUPPbkOxdIEuiAIcNTdion+05zwanAEKzNWKNYzXAEQ2GLgHsJTfRi3neV0Xwv2wWu/xAlfSNrgd3dzwpcKj5AIDGDBcYPv3uMwAK3wHD7XbT74X1sOVOJ2+J9d4IOffngNoYnz8CkdfPDesS7MPWhG3NUL50gzTwAEdMnRg6dDF+EbuwLXsJkLPubuxfRoG6aGz8Gk5jFxn8R9gQxPdmDe3o60r1N33znUxAMvZ1Fpgf/xZSQ3sqAZdf9NdvnXFoSdZnzcKuju08CjOIrguBky24v7LzVND0DDB0Hg1j1tiLlasOHtgbr7Fem5m8fgDZ8BAngQt+oBWE4l4VfasbNo4Un9w7W7kAyQwucLvcPa7C0kZq6Cwvl5pRU5fz++7H9HPJM5TnmqhkfOai7HOdtL0ctWtkH5pS3QkQ9pxCc7Od3/Wa8jUy5zwv8GUNA03tTPM8Ovbm7ywq8X8rzw1T81ZNQiZ9GTar+cSvG6Lz0+LbxMeMTwKbyNRDjv/c7BPhLZDCf8j6M6qJ+8jKrywn9mbnNlwKEccgR4ryadnsoJX6lWIZ8b1O89LfxSLMoLL10ebaf3qVRCIBzmhM9ul/EmssIJr9/76HtO+KPaLIKJOHGnl7RBK3lIl5Mjg5AFZUp45B1IL9zhhP+WGETS043oiwG+Lc3sqy59VUV29Xh/dFk2tf4XBJMhQ4YMNZD+AsnpIgl8+ttHAAAAAElFTkSuQmCC",
  "wpn_kazeyaiba": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAGw0lEQVR42u1baVNTZxj1B3T6uX+oM45jFatYa5kqbiCK2nHX2lKtg2O11WqL1TFuRBahroioyBYNhIJGiAkBwoWAIQvZyHJFndM5j15GGfjUjsi9vJl3AoFMeM77LOece5kzZ3bNrtk1u/7D+vSTz4KGDr4TnTAkCAw6hhi88MIJp/FAYMBXB7YihBD60IdneGZMEMIIYwhD6EY3XHAZCwQG++jFYbzACxCIQQwigIBxQGCgbTiOV3iFNNLwwQcFirEAsOMkOnEKSSQxilEMYMBYAHThLAZwGSpUcCqwBJ7juTFAYJB9uIQhlIHPLIMIIjIVDAMAT9+LEtlshswAcoMggvoHgQH24jz6USwAxBGXDOhBjzGyQANA2w78JSBo00D3vYDBMegOFKE29hOe4KSUQQIJyYCHykNjZEFD4mfc9O1EU6pQgic9NgwfYJD3IwUo7d4oGUAASI1rldpJAdAdKAzoQWw/ynrzYXblIoqoAMBJMDFYfu+pmA9dgnDbvwflvZsk/ckGKY74+ru7u/wLOEvmYeh6hr5A0AAwd62X+c8G2IUuCdJ3azGC1ZkYvLEIA9cyZPf/nYHI3Uz9gDAOgCsXIxhBuC4bgepM9F/NQPDOUozcz8Jw1WL4q5bI5msEJlX/9cwHQUtvAlDszEWsOR9x22ZEGlZj6OaXCNV8hZh1A+z4Q6ZETXAfIo1r5OcE6mX7xpkLAv/weOsWpDr3AZ79UgJuuJF4vBOxR3mS+pGmdRht2yaBslFe8WwGnSS+L/F4hwDmthbMTBAEgJZNSHcdgPr8FOylmbDCilSoGMnGbIzc/wZRSw4ST3ZBHTgOtTFLxiWBUoeK5H0Ez91+eOYBwD84dG+5pDtPvPPaShS78pD0nUM6UoIx6zoEqpcKEEn7bqh9R6AGTcDoRZhdOfK1GjgLd+shsHwmToyp9kcFABsda9lxc7WktQQWvwI1Vob2C/PfC0rtOwrVdxrpaBnqUQ8bbLjclSeNs8S9QTKjJrRPwOAz+wWJlQcXx7WGGyZ8NGBoI44Nrdq/F1e9WxG+txxqtATq8Bm4WwvfS2sBYfgM0vErkiUsFfYLqkc//FIW5BEEhGAItY4V4l21Sc+B7lM7fkfzyyPTB4aowIoFMtrY5asDe6W5SVp7T8BtOwh3w45JmWA6Xo5U4BJSITNG27cBfQeEPPFBJVmpfAdSa+oLiiwt+EGUivNEB+oxToBmLH+HmXfLv/3D9hB+mLtsvpAajrraaAHKevKhen6B2lMId932KXUAewIzhVMgXL9KRmEvesVIYSZQS9BZanl9VOQ1AWDgPH0CQrVJE5Z0m79H4GjHVSgVHw4EfpCrZN44AKplBZJP9yDl+EEanuPGqikBYGNk32DpcEo4b6+XK0ukzgyKIDAwZsMYxqRE+JxCSozX9NsHLXgyTr63XqnHtJQBKS1ZHYOJNW9EvCVfpoGzfMmk6c/NsRi6u0yAI1N03c1/r5YZGE+Vpop2nYEg0HAlOASJrxMwXo2yKJbpG6H8YCE7jWsQfrAC4bqVCNUsk/E3sQGmnQVIPftRQIo0rsVI7bdChydmiwYCA2VpeOBBP/pFXSpvHzxxq2LFtE8DbRJwk+OT8zP4RMPKcRCk+w+efMMD3AelVEiNCRrB66jMmjJbZgQn0CYCgyH9xfBxAYSZwI6vxkrfjMagSUAhHebpa4LIcT1bH4KIHZ2sEKEiCSgdLUXSZxJaTHJkNy+U+c5pwWyhPCaBemJeqBMA6rJlrmsnKnPeexpNaBJyw02ydM27TQDoq1yAMVuOiChd+AJaXbKp2WGHAw60oU3mMzUCCYsoxDtLZQJ4Khago3juzJbDk/IDuKRz0xkaxrAIHio+CibOf/YKjs/Gos9hM83VnzVGcsIRRnOUBgklb7Lje0QtuaB6rFKqYDcvwken7v6P9GfgJC4kMqanq0TlUd3J6Vty0FGRpa/AteBJThg8A+fJX3CsRaWyZVKdrzs7nBa4puYoZFqUFun4WvBz9Ly0tNcUHAUMzQySHd0D8ObKcK8IE1rhlKqUsDQ1bvl2wdSap38AOO7Y9ChXu3Fu/Cox7SxDpD+Dp0anSUHDgvYVQaCXp/vTpzwlAKx9Bk/biu4NTcxjtVn6B4DdnyaFdvoaAMwAQ6Q/HRst/XtwXgCgd9ek/Kb/09f8O6Y/HVrNtNR8e92fPgUPAaA7SwB4t+hT/GmcW2IodTXfzvb6V/yDY8a6PZZWNHsA7xC3pA8Z7xZ5AkDuX+XfrX/GNxkAvKZHDsCLm4b8LxEC0Kw0w7D/MaZLbT+7ZtfsMuT6Fw9ocOu2pZVeAAAAAElFTkSuQmCC",
  "wpn_soul_scythe": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAADxklEQVR42u2bTWsTURSG+wPElYuCH1AXaWwbUzJphA5N1dJqrTTFQhcNQtdu3It/wY+Fm/oTVFzZnyC4cJ2FIE7dunEhYij0yHvpO5wMM2nTzEzuTObCYTKBzpz3OR937s10YqIYxShGMYpRDCvGxQuTv4I2VuLdW640F5tSu1kzx/XVdRkLKBC182hHAGBlecUcaU7VMbZ2d80HkzsYBLC7s+sbzjfubfgAYPX5ug8Gn2G5gAARWuj83LwxAIAFRecSQDDyAKChMANqzpJst7bzI54AWPsEgHN+RwCVGxVpbbTyCQDRZ6rPTs/2GLIB4mGL7n2TBQuN2/kDgOgj0jgi+uwFsJnpmXwC4PzPVEfEg+LxXel6yUC4Ul4wZQAjhEyD0A2QBhhaOI+XSzUTfRpBoCdkHgLsxZOvAgv2AIifujZlAGgIBKAhZPapEc5CFAA8ax/Il9e/5c3TjkxOzcnnf135fnRk7Oj4OBQAegMN50vNh/LS+ymZgwDxBACDGEIgCEBgNhDA5oPNHgiZbJQE8Pzxp57oAsDbP39DIWgAEKxLJFMAWAIQcOlqyTddz4BAEGElEWyQmWmOcPKbiO/4XKUROr1pEMFsoHCkP6fKTAGAw10R6YjIB5G+jkdlg54lMjNFwrlDEd9hrPvP4nBUNmTuGQHOoYF1TyJ/WvT7ZQOzQM8KmA6tBcDo01mnvnwuZ/E3zAANwPoMYOdH9FfvrA4FgBmgp0R83tvbsxMAnGq32wIbpPb7AUAWZGatQABwcGtraygHNQA2Qg3XOgBa/LDRDwOAa1oPgOKHjX5YI2QGWFkCWnwc0Q9rhKx/NkJrAcQlPqoRhu0XWFP7EJ8UACsbIed8Riau2o8CENw4sQIAo4HVXpzR5/UhOrgmIIC473fuhx44xOVu3PcAAJhuhEndb+DU514dUj9pALr5jSz6XK7qVMTWVlK7tVEARiY+GAWKT/KeEM9VoFXi06hBAmC5wVIHwM2NtKNA8WyyuC+W16mL1xuTSUx1ZwGQevqzqembR+3qZmFv4Vz1PhLyKSywBm52cT/eWimeqW3Dw0Yw9RP3Axc+EOlZZaXZ7NJcXodGXUTkh/oRI+1mdxqEWAHoHyWbzaYf9Y8isi8y2gVGH39ju1i1WhXXdX3jQwZs3/PE8zzJ7Xu7rzodX3ilUjEGIBDPTp/bN7nNW1uuK4cn9f7e83ogNBoNyfVr7BAHsfi56p2IOI5jxNfrdSmXy5L7d/gJAAbxMAjH+dj8A4OeAcYSQBSMiWIUoxjFKEYxcjX+A5EKncYYW0X2AAAAAElFTkSuQmCC",
  "wpn_torrent_dagger": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAEzUlEQVR42u1bz08TQRTmDzCeKZSDMXLyZIJEattQwmYTTHrwP+DmBf4BORj0QKIhWtRETnrxbKIHTZRYRSMxpTEhcOCwcuBSToYEfyQ8897OG97ObltQ0u7udJNJG0LpfN+89+b73gx9fb2n9/Se3tOF5+yZ/gYOa8EfNuYABxNhFRlMAOyVadD7g3mwgggCvzsFeqhIQCIyYwswUHwCqSYBwdGqSxLUQAIy+YolBGxP+EOB99ZKkMndtgD8/izgQPC6BmxPwODVe5YR4LkgyRgqLcFA/o4dBFDoKwLw1ductgP8xvviUfjL1Z98DAPFxfQTwAUPtgr+qyIgW6zYQwCC1wRsFaj6W7X6cutDAoYK9+2o/rzvB0QQ5r9NBMh9H1+tED9MwO9vlwB2HMBXJoBWf/RW+lcfQUsC+L11BEjw268vQv/ITQtyvzEHf2ojcPDxAtleJmEwv3iqBMSuscJbHwJHAtj7MxlIgPfK+W8CGHR28jn9/Y3VG92PKun5Eazc+qj6r8+Q70cC4MP4P08YP4cyOjvx6Kix8qMcHwIYuCSAtr6xBYBamQg4rLoAX6+daNK86gjeJJfGz+vdIyHk+fE9N0B2p8j3I3gC/qbgv9bKAFvtJ62Bu8+0mTKJJnJVfzE+ft9ztecnsFEEtCBB5zmGujJRkmRuqMgeY8cJ0GbHtLsI3nO15UXAcmjwTUgg4MUKMHj5HbKXIKOg42kQsroq3HmiNMniImSuzNOqD3/5TuPuHtAIkaBqAoM3DRR/B9UAIw1koe0sARh6wutru7s5HfD7rQiQEYEhzZpBE4CRpRxkIA1UihHZa6XOni/IUx4+5DAny4aHfrfqwvDTl/5QRBBoUQ9QKwSUo1ph/FuBVrpKA0qFutOdg5VA+DMBigzT6rYigMGzWDJlM3oGnVoiDXB0VQGGTnrkQYdhdSkFauUAAedefNIFURc6KZlVKuhzBO4rqG5SV0VPQPAYzQ5qdRmdXiZgZTkHKw8u+2M5ByxqJHlYxEwDxd/T8Txvu+8LAvQk607LPV0OEjZGJZepQOB3HPCqOYid4ZF7vazIPNmTKkccGDlIAPoIjoDYnRxHSl5x0OGtFo8lbUOCqbREEfDr7XkioKP7+akQoITPccBj0TOJC9SRuIJv1ufXYqRN+Etdz58j8IZxij34SOW3VgLv3WjTyevmhSFtTVXXrIjG/qCj2d6slaCo8rzaqBdkHThOCsWmzy91elT4M/Ao7x6Qt/z5JICXvX154oPg5V4tC6WZ39QZylf8SBDSNvZd4qg+vyTADHVzm6PTYCF5pXFKRItcnvLg0OYHldpnH4SUtNq0eC5kxx9GencpbxPR52ezIltQrN1Nw4ID+wGhNpYgIDH3A0PeXxgf/rmsDXz4qbtDIg0Ss+otrS+ufN0JXnhUro1aWWbzQvTxEncr1LzgyLmMhU8Xs8acr+XlHUCVCnKLS+R5YMj7788GtLvs4XEbS9aCxN8DDlhfXM31GZ8EkQJyd9ARkrQ8b1f8OAVCd35VYZR9vNTc/jYbn9oJRuzpqQIesr4Y0nXnqPtrXHhO5X1/XfyMokcEJMG6nlbx4y2MCiFrANWxseKCs7S0sWlLdzwKunX8FBcSrP03t97Te3pPap+/+g04VKA21dsAAAAASUVORK5CYII=",
  "wpn_jorm_scale": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAEwUlEQVR42u2bz0pVURTGe4Bo3AM0iga9QRHh3/ybViSFWKSRoFzN1MQ/hZJYCEoS0qBnaNo4aNi4cbMGPkCDE9+G7/Ld1ToHzXDvc+45sMhzrvd61m+v/e1v7XM7d64+6qM+6iPSceH8xV+Itk1+58NatvdpMyOItoJBAIit/eXw76OZe1lbgECCr3YXmskTgJ5XGgQBaCiA5a3ZrHeoIxsY7ckqB4GlbwEwAGDwTk/W2XcjRCUBsMxfvplpjr5CuDXcWd3ki+Y+XmusTgUAHb3XqwXAznsmbMVvYLS7egBY9kh49+PrEBaGil+lyl/nPCFoBVgISH56abzFHNkoHQCMOEUPkQcEgeQRuDY5PxaC1+Y3pkKVlAYCk0es7jRC8jxXIP0jXdUDoMkTgD1H8gsbz5pV0Fh7EoLnmjgDq0TyAKj4TBaJKgD8HGJ7Lpge+gECWHs7F6KUAKzTY5kTCM8BwDo+Jl4EABVjASQlkNrlLW5Ot5gdBYJ5b+2uJgI4mjgDn2N/f+hub7g+OjYQvzpsmwsITJ5Ch+QJIO+GmZw2S3z/u8P18D6YJgT/3vbBSnN/IelOr+9217Gcnn6WLp0AgAqxnx8dgJe8DSZ/s/vasQBQPwgBmsCS94wU4Dx9/jAOBK/Ts+G1uUUiRqhYHZC8lrw1UqguXB+bHEwDgJYtznFzXMY0KHCeyeHqQABa8vwb+Ez0ELweZRqo8bGWl+e8QTq8la/vm0EAecucGiTbQHlaExUAjY4FwuSv7g2HOAkA2ztw7yCvqeJKEQ2Atb28wSIASMg6Pa7znrZATDkVvMo4MwBe+dtqUH+vAPizB4DJew0UxBDXrBiqxkSd/3l6AACXZq6EYPIEgPKfXpzI1OF5DRSSJ1gV3KjLH0cAzs82Qlq+xwXAEfYaKHy+VtWZl3xR8gSg51q+SFQBXF7vCtfwOpwcAdDotDRQ23NZnhgm4f5wk3kAGLa5QUVYm6tb5Xg/AcBAWTGM3h5bADoyqgVaxipmKo46sgoAgebJ6oq3ZJ558rwZm5AVQ90YoZjpPkHeHiEC/YOFmBwA6/ryVgNNQOF46zyEDV2fBxB6kETvD4tKAJp4U9SWxkMiCgCvafK6xBEAmx5OB/3spJLXPTyew+3t//ycfc+Osh/Z7wCAYsbRzZsWmOtweNbf8/1JJJ8HgF4fySsAqL2uDlYnWNK6PW61AO9PakNUASA4UogX3w5CAMLh0ZcAQEefys4R7R/p/ksL8jq/5DY+7Q0XAWAQgKq7FUsrhkk9FssDwGt2O9uuEDrPPZ/A34vS2PzL3t9k44G7CYqANjQbocWJFoHznhUguL4n+QDE2/j05q2CeDx7v+UJkKcFKobJP/kpcm1WD7Ce0yvYsGJYisffduPTujgCwLc8dJXwDJMubaV74uvZXSSH+YuujeWvXkFBlSpxCwCJUbCYKEodOzj2UZYaJRXDUn4FxgNgNcDTBUKAGJb2G6C6S0M1J4AiBwc/UOrEPQBMrsjBYdSTc3D/c/1X9+c5uFJ8leWkyXPUrf0lAMzzpF3caQHocqcbFTgvjZE5jfnR0efyV6l5XpS8qn20R1CxxY+jH303NhaESgrcSSC07X9xq4/6qI/KHn8A4RlDzsw+/gkAAAAASUVORK5CYII=",
  "wpn_jorm_tooth": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAFFElEQVR42u2aTUuUURiG/QHRuh/QKlr0C/okG7/LtA9bGGIWJShqYSaaRZFZCEUR0aIgiBZtgtZFIVSL9kGLoGU/4o371D3d8/i8M9PM9L5ndA484EjYua9zns8zbW2t1Vqt1VqRrq1btv30bEOLUzt8rDPpG+wIduR4V7DBU31J00OAAAqzAmkQD7u2einYyqPFYMsP55N7T280LwRs/MqtiaIw2uqT6yV28/5csA0FAJv+9vVdUisAfAaAszOnmg8CxXsAIA6/gy2sTAXjZ/4bAiGA8cunw89NAwEb/fH9cwAAIZ5AD8ClpQtJd/+hpOtIe7C+wc4gHjazdC65+/hq/BAoXk2vN23u5mQQWc4N5tceFA0AooeQJt6Km1o4F046LQ7sutcfzAMAe/j8dhJdreCJh1GcugHEl4sDaQCYHQgLwTGKG2HFMwDqCVMg6oD27n1VA+DPEGwBwIWiKJYUwJfPr9aJp0hWe7M3xksBLE+HAAhDwNs+sTMYxXsAACoKAJryCEBzvYoEgEM9+5NyJXEaABtE6UpHT/bkDwCiefI4YW6weMrL00nvQKEovtzfgq8rgB1XC674KABY8TBeU1xzXnWKP9i5pyoAalo30Pc1ngwM9SbDFwbygWCvvwLARgEAV7q9a2/F00/rHFV0GoD+E91xANDrz5MDABQ9tWzQArBBNVcAXt73/BRFD6xWACraZpbegY6QBfpP9MQBYF3Ftzj23wD8ji0RAUCKsz66eGe6ZvEWgLrAXwCFACDzWkDF26qP4tndjc+ONAQA/J0Bli11lAAYoHATGgVAg6sthVEHZF4L2NIXcz0PAAqgejbGYakNrEyxPUcL2QOw4mH2+rP0nZgbrRuADaxaZQIAIWQKgNf+w9tnLgCWv/Vef9wsDawWAGJA7gDUP0u6vDquP8XrsMQbqy2tXswWgBUPU/E0pL7zF4drzv0qnnGFpa9mGO7lzetH2QP4tPYiWKMAsPZHlPdmCbhRzDqagTITr90fAXitLwFUuykK1wcRzhPUnbxx2/u3L7MXD+Ppa9CjQXy1wY9R3r4bMM3xb6KTzFV8JQCM1Dz9SgBsq6sQ9HfM9VY8bmAutb8CwDQGzY4FUE48hdtxuE1xbKNVvLbdH9de53/69Fc0PLCw6dmREJ3t5tTP7bugug87SMwPUAHaQSssc/Fe+lMA2Gzo+hbHktHJoWTyypniBlW4fRgtRvc/KY5/A4GVsK3lIt6b/eH6a2cGIwAV770Ml1SLfwBAPKo6vBcQNP8/VpvRiIfZqM3IzVcailcATJEa3dkwQbz1dTVAyHXyazfkpS24Am8Cg6M1BWCFe5Z5pVfN4BNlqjf3s+4AsxMiAvBSm2cUnqv4Sq+9nPmpKzA7KAAID37etbeknLUpTouc6B499bWXwpD2bDxY9zYwO1IUbp/RvBQX9ZM3OzWK94YVBICsgHyuIrWTVAC5Rfl/mfvx1JCrEcTUHey3O7x8ziJKAUR36haAPT18ZnDSUpYAUCMcKOxOFU8A0fh5pfxvIejG6Q6cAKNr02tthcOiF277fjuAoAAK5Tc/9YZoyayWaz6vFYAGQPqrilU4Gi/o5yq8qb7nlybey9teBRdVPm+U+LRvgkVXwTUy93vitVuzsDIfVWUFwNYENj1Gm8/r6fyseHv6URcy9ULgVfYCnBZDG0a4N8OzAZFgmt7Pa5kD2IDYthkWXWDTCffcoa21Wqu1WqvJ1y/miZY3gqLTugAAAABJRU5ErkJggg==",
  "wpn_vampire_tooth": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAFsklEQVR42u2ay0+cVRjGz6LVjbEBN7Ur41rBpQpt4z9h6UaqadqF0VQ3VqoxYJvUeCssTLFlWu6VQqyUKZeB4TKF0nIZ7hRKUWvixj/iNc/LeT4O33wSl9+B7yRPzszA4vs97+VcZoxJRjKSkYxkJCMZPowXXzj8z76G7+vpEsyu9g38DwefF+imMXLdGPnZznveDIDVHSoWGgCljFEjUtaEVvt+T5pAA8ImALjRGGmxJtyyr/eUCYBpKisvgHczodFmQLOd2/eKCYDoPnNWYEDDayUKXHeoSOWacMPCt1gDWmw2eG0C4aGuExVqQLNmQlFkJrgm/GKNuO2rCXjo/vSvMlZfq/DQ46VpNWA7Ewp7wjXbCFttBrT7agIeGPDQ6uJUYAAEA6D/6gnhTOgyRjp9MgEPurrwSFSLU4EA31VRoWp6+6iK0G5ZZDM98uWB51Q0odMXExQewCF4aKimRuHvnjmr2s6EnU2R8FFqi7MJAbyNNuYnK7MqwEO5q3UK3/VuhQqrA0T4iy8fUdBLh49EGhBveJv2rHXCbzyeUwEewmeAL+gJZeU74DnDFBrjhQE0IWxAfqA7+GxteWarJ5w4qQJ8dXGx1JZvzfq67KhUF73kB/zS3KRANGB9eWYLdjWvAjy0Zj/HDNGAVGWlDGd6dHbhMdcUF3sCb+sf8Os2wmqAE3U1YDWvc7bma5ULf3+kX1KVp6S2rFxS753SzPACnk2PdR3uA8F7mxEoCcB3Xq5WeGh8dEAmc4N+wLsGhKFZBoSnAewFVLr5mgwN3N0B33j6tJpCY7yJfpQBrHemP6D/eLKocuGhsWyvpv/4WMYP+MX8A4F2gw9q3ql/GoDd3ujQvQL4dNP1eMPTgOW5hwX1TQOY4uGmR4XhIZQAsyH28ARfmS80YXNtQeGfrs2r2PTwN8Iz9QMThvv8gScYlzoCQoB3DQibQ3CkuwuP1IcmxjLxNIC3tYSnCMxIRxkQBa8GDKYlN7xV9w9yg/GGr37l1e2UXpnVmc3s2eaKCtCA/319ZwnQANQ5oo5ah1x4vI8tvBvxYF1fzSs8I/7X5ooqbAD/nylPeKz3AXxcIx91xNXjra13lgCAob+frau4y3PhUefs9ICnvIDnkuYudcwIwrMMWBa8B8jamgc4atyFn4xz3YePtzAAoG45EP7Pp8tb8BtLKpYFok54GsDap2Ld8d2jLaJOYHdtBzykkd9YCjZAmvLDfVr30Ihd472Axw4PitrnwwCAAp6GMO25/AGYBkCAh4b6u1Wx/QIUD7UwMy4QTeDW1T3aMtXdknDTXqM+mA4aH6Nff+x4vOt9YXZCVNYEd+/unuqg8AYICtJ+ML1tgFWsv/YOIk8DZid0jw9FmRCOugs/Yrt+GD72FxqMOuB5zIUBWM5cM7j+U0jxxtTVAJbbXC/gw5caMAAzDYC4+YEB7sEH8CNOV3fhY93lowwYuHcn6PhUgQn2lpcmAJ61jqbXdKPeT/hgi7vwSNxMgGhA+KqbXZ6NDqc8yFt41jgAZx+OqmiCmxX42ho1D1hucCCvfu3Fh5zuvi35qVwA76Y+TZifvq/C51zT3TSP7RF2N/iGkjek99wnAgMyVRdkprtjR5RhCiI/PTmiggGIOLu62/S8g6cBqZJSaT3+jkz/1qECMMApHFEBCAN0+2pTnvCxv7eLgr/z/gfyozHyHX6T93qpqvfcp9JfVaXCSS28pLW1tQXNDunO21svf6oC+O+NkcvGyLfGSENJqarnZr3c+uy8tLe3B5eUvK+jAe6pzkv4n4yRWmPkG2PkkjFywRj58MBBufLmW1JXfkyvpWDAsD2xAZolAxNwqZH1Le0J/5GFv2iMVBkjnxsj5x0DUO/9na3S0dEReVTFay/h+fAfGyNfGSNf2MgTHkL0/88a7v0PFakJu27vu5+o74lIJiMZyUhGMpKRjN3Gv4yediDA/MdnAAAAAElFTkSuQmCC",
  "wpn_pyreblood": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAFK0lEQVR42u2b/VIiRxTFey3MViUKKLjiQiqbkPWrWCAEZEDka42Axq3aaKmV8j9fwWfJA/k6eYhOnRvOeJmMrvtXZhq66pTFKFN9fn379u2e0ZhFW7RFWzQHWnIl93eY5sb45eWlPT09Fd3c3Ng///hkb29vrbMQaBxmoTAAuOYcABqHURiEYLj87ar10llR8bs1uX5+fu4WAD3iBPBuK2d3s1nRN0sJW8q+lWtO5QCaub6+tgSwky+IYBbGofdra24aZ6gDAMI7t5YW0Ti0vJRwL9zPzs7sxcWFqJjKiHkCmBjzH/NOjTzmOAHkX7/+F0AqMzPqlOd5f1FOQCCAH99uiQAA81uPOoTPfWPcBHB1dWWbmTcCoGFeiQgga4x8Dpp3AgCTHgBUNrds3iREMMyRx+eKeSXmHx4erHOjz8oOI50NhD3M50zCvZEPFjp7GxszABj+YQCcMc/1npUdzE+m0kueDn2nsj5LWygs/INLnnMAoKfMLy/NwbxHbR9W6DhtHvU9FKztgyVuLMx/TceY9LjBgXSFpwFE3jxH6dyYF21K8HvU+ADATQ7Ns+LrT+8V6dCnWR22BZOwBPElANzl6WoPQpUXafNhxhm6LFm9qYnntrnY5OQN9Vji0jzW+sit9+gIO6zLU4gAEAGIhGCn9TYXmxwsddp83swmvQibfwTAjvfFTMLfrWkANIUNDgBwl8f1nvfImQgnPXREdzi4M9NLVlBc57nDAwB+n/dcV0kvkjs8ApioEYPpnJk1Hkx0NA8dHh4KACY7Qoi8eW2K85wHEjrMj4+PrR51Amg0Gv5DC2Z7DTHyy93j/H9MdjDPjE3zUKfTsb1ezz+7h2q1mlw/OTmZSXiRT3pPTQEoN018o9HIF823Wi0B4HmeLZVKdjKZSMUHGHhaEzbvY1HmMgEyD9D49va2aHd31+7v74sODg5E3W5XjAMAAEH47nocKr3g3NciAJjUACBOB04JAKjX636EQKgFYvM4W89/hi9HnwBY2mKehwHA3wFCu90WAPx+LLa16GRqOuoEAHMw0Gw2fQCY9wBAc4PBQPIB/gaCeShW5gkgWPZydCHMc671zwHo/1Lxfx9WJkd6CuhTWUTA8rSAAQDAIACMMIxDMAs4TIydcsl2Kx/sx0bNBosm1heRBKEBsHxdV3t/Xe5qAJgWWAJhfm9vz3arZTuoVQWCLqD0IchLttP/6z6AJzX6cTR+YrQhXfoSAMwTwLBes0e1kh8FhMuphftvRBXAujqpCYawBjAcDkVcHnd2duzn0UAECL1q2XZ//eDfJ1gdRvJZ/1NrNT5zJSgUCiIap077bTE/6bVEJ96BJERC0KdBeoMVi9UhDECxWBQx9GH+92FHzPebNdG47c2cIsUOADr4/cqKhD3merVa9QXT+Om/0dVvC4CP7YZo1G3Z35oNG3akFptXXdDJdyurYv7u7k6Eio8QdILs1Csy+jQPIE89AOlHLQE+B6C8mrbNVMY3Dz2VJ2Tudw5EAADh2nLgAUhszGPkYR7aTqYlEr50FA7zo6OmiAkxdi836aMunPFBAPBTMmlf8kAEAoBx14vfa200Px6P/WLn/v5epsBLAMSi7n+uwzCPec6Rh3nI6VfTJdlt5C0yPt/E5sjTvHG1wdz7tTf2h2TSMuPDPJc95/8hAQYbmYxFwdNOZ/2MD80NAIQ+EhyEtzUJ4GuSXuwhwDDMQ3gf/+dUaj7Mawi9zU0LAQA0VwD0UniUXJ0/80EQZtEWbdEWzZH2DzlHbnkANANIAAAAAElFTkSuQmCC",
  "wpn_dark_knife": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAE40lEQVR42u2bW1MaWxCFfcCYyl0DAeKAIAkixweLgww3ucV4LZ806oNv/gX/9fkRfWr1yZo0c4aYPIW9YVetohjFmvV179699+DKynIsx3IshwfjzavcP0laGOPX19dyfn6uuru7k29XN3J/fy/eQqBxmIWSAOCadwBoHEZhEILhzVxZtrd2VZn0R71+eXnpFwAbcQIINgtSDMqqVGpVioWKXvOqBtDM7e2tEEC5VFHBLIxDm/min8aZ6gCA9E6/z6ho/D+l/Ev3i4sLubq6UuWygZongGKm7rd5zHECWH+bVgDQdNQ9B1AIiioAwPyejvqqvv+48dnPpe7m5kY+lesKIP1uS0UAa6sv9b235lHwAGC7VJXna29VMMzI4/3Gm00/uzyu9YCASEM27WF+7dlrv81DW4XtKQBMf28B2PWenR3Mw7jXS56t+mxtoaT09x4ANNt8Srzc49t5j95+IRodax79PfT/3t7BqP/OjbLocYMD2Q7PqcgzSqUPe78UMfwcPT4AcJND8+z4nOjyaHa6UXknBPEUAO7ybLcHzX2Xl2ScqcuWNbNeTjRht7nY5Lx8sa4iBCfM84ZtewoRADIAmRA3Yre52ORgqbPmISfMWwC8ccxZXoMxC4AZgw0OAHCXx/Wef2OuW1zcmL3h+M7MLllxcZ3nDg8A+Hn+zWepF/MfffbmjBhMM2rx6s9CR/NQr9dTACx2hDD35q0pzvP4gQRej46OxEadAA4ODqKHFqz2FqIz5m2xg3lWbJqH+v2+DIfD6OweajQaev34+Hiq4M190Zs1BSCkPiCcnJxEovlOp6MA2u227O3tydnZmXZ8gIGnNc7M+yQAzAC80ni1WlXVajWp1+uqVqulGgwGahwAAAjCZ50zz8hTBACTFgDE6cApAQDNZjPKEAi9gFMAorX6e/oy+gTA1hbzPAkAfg8Qut2uAuDnnSmAq6nnUwBgDgbCMIwAYN4DAM2Nx2OtB/gdCOYhp8wTQLztZXQhzHOu9T8D0G51o58ntclz3QVOncrqcVVKCxkAAAYBIMIwDsEs4LAwNhstaf3dll7nUOJNE/uLuQRhAbB9ZRWPt7sWAKYFlkCY393dlVazLZ2wpxBsAzV97P30dvqP7gN4UmM7OLwi2pBtfQkA5gmg2+5LqxFGWUC4PzpDAH41nwAQdba/8RS2ACaTiYrL487OjpyfXKgAITzoSPg9C+wKM9ft8ayvnuE9V4IgCFQ0Tn0ZHan5yfCLatAfaUEkBHsaZDdYzpwFxgFUKhUVUx/mv06O1Xw37KlGg8nUKZJzAHCD6Y2spj3m+v7+fiSYxisBIQMA4LA7UI0HEznsDSXpSM2p3WHmfU7NPzw8qNDxEYItkGEz1OjTPIDMegDizDN/3GSQ35ZysRaZh2bVCQAY9kcqAIBwza4ozjwE4WkPzEP5bEEz4amjcJgfHY5VLIjOPe+zR10444MAIPfh6eNsmgUATAXnnvfR/OnpadTsPD4+6hT4FQBO9P0/u2GYxzxn5GEe8vqr6frMr/hZUPH5TWxGnuZXfB0wl88VJJvJCys+zHPZ8/4fEmCwUqoJGp5KqR5VfGhhACD1UeAgfFuTAH6n6Lk/DbIFNa9fVy1UJJ8NFsO8hVCv7gsEANBCAbBL4aetvxbPfBzEynIsx3IshyfjX6UZ7jmlT1wGAAAAAElFTkSuQmCC",
  "wpn_blaze_sword": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACBUlEQVR42u2bMUvDUBSFswri7C7iHMEILUpRDKJFf4c49Bf4Q/wDhSzd6iZ0cClYi4Ia0EGFuFS3ilTpu3IueSGWWvd33oVDu37nvtx7kqZB4MuXL1+O18L84oAavtVqCaUJgG6325IkiaRpymUCYDudjsJnWcYHH0WRxHHMCR+GodRqNRUdfLVaFXQfojz29Xpdjz7lsa9UKpzH3g48GEAJj647d+wBMwuoPPCcO/aAwf7u9XoyzQinB56FtwZYWSMo9rwFRX4HPD673a7K7niKgVfueiBHojoNOPc8wFVnc9Lv93kMAKgMG0JpgMK/HQoMMKZZDMLyhnAa3rzuCwwwg5MCtjwcnTVA4R+3BQZAZVB8n1yP7sE/7QoMQPenAdrLwLnHXEXnAT9s/AlnDXAOXtJNUc2A/7UaXez85DXPs+ow7Rnhv25WRV5i7T4d/OfFssAAiA5+dL4kMOD7ao0Q/joUawAdvLnfEGic7RF2/jYS1d0657SHRowDz+QJj3LaAxwGmIctws7jpoa283m6o1x1duBRdh4dtxGXMt5ClPEW6Q4Rl/KaR7pTAxgTnoIj3lJe88ydp872wpztTZ7tOQdenu05b2wGB7zZ3jzvCAxAyqOc9jCAsvMflysCwQDauzrKp7f4dRYavx/z/ddGh55pFu/kBIz133u6vnz58uVK/QA9BaBhkGUXXQAAAABJRU5ErkJggg==",
  "wpn_leaf_sword": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABy0lEQVR42u2bu0oDYRCFt/OKiAFvSEQQFlGCqyIkVoJiEwuFgKQQLLQTxEosJYWPYSViAimiiFuIvsA2voSo7zByfvhlXcySes4MDLmQ5jtzZuZnNxsEFhYWFspjZHjyixp+YWpAKEUA9MrcqIRjfbIRFrhEAOzmYsHB765O8MGf7kVyfVzmhD/cDuVsvySX9TU++Gq5KFdHFbk4WOeDP68tS31rXmqVWU7bw/Loe8qBB3j0PR38TjTtbK9u4AEmDyhte3U9Dxjs79LMoPwnBD6fVJfctFdZecB7AXx6Ibzt0e9qe96D4vwOePc63u+SatWlqy6NhiDfg8BZn27aAxx5EwQSFYd4BADoy9urUAoAyKc4FuT3x+fvIExvCCp4/70fjmoFAFj7oePgkyT5A4r32fWoEh6Zhc+eFdRd5krb/jmOu8J5AdTCd6t89ve6bP/YEWRe5fUOPGb429a9g+/F9irhkek9TwdPWXlYHvA28Mz2Bs8FT237u2bTKm/wZnsm+Jb1POcJj3bP0x9v7WzP2vOUFzMMnnXa93LTQm/lu9yro4FHUlYeVc+7UUnR89TwlKsO/8lB0sF7AQBOCZ8WgfpRMwsLC5r4AfgFcnfRn79hAAAAAElFTkSuQmCC",
  "wpn_selene": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAC2ElEQVR42u2bS2sTYRSG8wPEtUsn12kb8k8qCqYqZOVfEFExxaipTQVDFUW06y666GYs9dpYrNrqTrA25jq9RDN8P+LIeyYnVGir235nDrxk/bzn9n0zk1gsiiiiiMLyOHnilIHUgvf2DEGqTADstm8I2t0Of9UYAFBjDEEAV5V9gPZ/h/AjcxucfTUGADIIDMEAwEv5q4Hv9w3BAMm8KngBBjwqAFJV9uhzybwqeAw7GODOrdOOtp6XVec+X9fX88g6Z/7ZZ878jq8x808/cb/v7WqEf/KRZOfr2fODE577eI3ECDXwKHPIfaQQXtZb5uEHnfBQZnaVcNRVBe93B/DVVX17XjKffvCe5MGGnsx3wmyn79e47FXd55F1GJCeqTE4DFCVeShVWdF3vG03DEGp6RU2QRV8fTOET5bf8i8MUAPf2DIEA5LlN9Rth0aoge80DUHJOyE8pAa+9dMQlLz9mk3otJQNvGbdUOLWK846DFA37ROTLznrqsoewFCiuMyDD1J3to/fVAgvr6fjN5Z48FkF/6+PD+StTfz6El9wYIAV8AKOgwx0EJTAO9de2HWf3/8ubu1HcGBJy0HHueoNr7NW9TxgvrQDNgA7XQBFeJrjXPHsHXb7J/tGK+DdPjpbo7GyR2N3Q1nT70eZ8LUbsAFyl3e9NgsGWL/mAPirZ2i0+o5fTbsLm6FgQNnTs+cB7xlDsZ7P8BiOaAc1BiDrgI8te2wApr/c663+SBFgmfy9YdmLMBMgbAdsgcPOCccePldYJCh1rjTMNmYCBiO2A1YkZJ0B3PcXZgjKXpz/C06MgAE4J1j3Nod7fmKa3IkKJc+WDoUTI6wyQMoeBjjjxf8CswoeWYey+Xl9X16fPlMiyBmf1Aefu7w4gC/qg0+fnyIYkC0oLPtcoUrQSH5KHzyust+/+ZS9VNEHj93t+z7Vt3xS+2ejZkMpvHUHmCiiiCKKI+IPcKX1kk1MCsAAAAAASUVORK5CYII=",
  "wpn_excalibur": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACgElEQVR42u2bP0srQRTF9wOItYiCoIV/OxtLRR6YUrDwo8RGizR2ATvjBlefUZNHEmNU0LD+ISoKaqOIpYWF5kOMnNEbdtdEfWXmzIXLwiZFfueee2dmkziODRs2bBge7W0dNSQt+FYup54eHhWVCIAFNNL3fVUo7fAIIPCARlJVX+BheySVAICE3QWeqvcFfvuvpx6uz3nhkRurrh58NPDZXE5lM57qH0xwwx8f7HLBAxbwA0Mf8BCDBh4D7qhUtPD3V1U+2/vlHd3zgKda6mBzgcdaTwef387U4elsL/DXpxWugQdYb2WZEz6Vduvw5XyWy/YpNwxPa3vAwwl08IPDCZXx0gpOoOr59XRK7/AATzfwBP6wVOCCx3QvZje17QFP1fNB+LuLE76BVykX9bQHPN2THMDTHmmD8HQPM/z9Eic8Kl+7HNM9f1M95uv5TS+t4SGCMQ8zfoLA6wAGPGy/V/jX+pWX792Rb7cTTWHkdTnYAL7lex4f/rnSpyRR3UZAUnmBX3NTTd/bkgKgsnKNQgXhscMD/HdOaXkXCJi0Be4BHj2PqxGVbyRAdyyp4QQQ9zpHE1qUl3yPmfBRB4gAAo5ccpwv7jBybQ+5IB5XZ46jU5xg9CZHBh2G21str8GXPtP46kfX+agAxlc/5ILXRN0FSJkJMvyCaRx89+S8QkKE2tOUzt5pNyQCxJGrUfsAge8aj9crrUX4BBchtDuMg48lQ/DRM0IjBxhz8tPwsaTq+rP47SEouCs0YkX4LXwzMYyAx1Oc/4E3pucBTg9fPTrg+sk5cmR2QSHp4DG15WAzNDPHZ3s50iLp/mwkAgT38w5bGHuAsWHDho1IvAO85s2HxTfVbAAAAABJRU5ErkJggg==",
  "wpn_giant_sword": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAB7ElEQVR42u2bvUoDQRSFpxQUQQS1EhFBqwVNGn9KCxsJCBZJJ2JlI1ZiqSk0CkEQa18mNsa/rBEiwU5ijO8wci7cZRg2LzBnLhxCIM13ZufcuzPEmFixYsUKvMbHZgbU8OuLk5bSBIUvzk+IqEygh784WLXHuwVO+KOdxB6WEjGADv5sb03gITr4yuaCrDrlymPPlzbmRHTwp5Wi3d9aElHCB/3YD4NS+KDT3h1jXUANPOz3YNNe4aHl2VGRGoGVPymvhB14eQZsF6azTxgQdOAB7vzq0qpgxL0xNjVGDAg+7V0D9EkAvK1Ws+8UT4DCqpKpkfANyIPXHIABbihSGKDAjcaDSIMwyCzw974PD+E3QRqQF3wutDsQ+cNRcG3PB6dpeT48xRudC998bIpo4Gs39Qz+o93mg1cBHqKBr9/dWgjwn52OiGrl1YD3NOWDVwEeokt7wL88PYsoW13r9Y0Lvnpdy+C/ul0xgApeBXiIrtUB/u/nV0QHDw16fW54iG7PA55uwkPKqwH97x4fvArwECU8XavTuV4nPLo+rwZgtKWa8NxWR/dio6su7/OtVEQVeGoA2hwdvIpyyHFPb6kOMP1ze2p4qnN7+usqANPBqwHufTwdvLvqVPD+6lPczQ8zgfqvZrFixaKpfzOdMGm7ICRNAAAAAElFTkSuQmCC",
  "wpn_an_utu": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACQElEQVR42u2bzUocQRSFexlICIRAklWQEEhWA0Y3iS6zyEYEIQvdibjKRrII2sb56Z4Mdmp0nOmocRV9BJ/Fx/AhbjhXz1CIyQPU6Qsfw8BsvlNVt6ronixrqqmmmkq8Hj96cS0tv/DmqUmGQPn5V08cqRDk5fc339vXz3Oa8lsrLfuy3PIA5OSL9Q8uD+Tk1z6+9lGXHHms+eXFGUdOPl+bt41Pbx1J+aSn/b+kKJ90t4+PsbEgGx7We7LdnvJg9uVDh0Fg5LdX36Xd8O4LYGnu+fQTASTd8HxrqyoDk7r2ILKFc8uWrjyA5Lt9HABnAuT7lzb9nvwM+BnCVJa0nj1IPwCOfizOPoAA4qaYbABc97H82elvh40wyV5AeQZwVx7gN0kGcF/ju/hzPpWOD0R3D0dJyO+128YATo5PXD450f/JE8gDiZsdJKuqMgD5ejxxZOQ7nY4xgNFopCdPIA9k5MPhgYF4BsjId4vCGABGXU6eyE37nd3cAOTrunZk5A/HRwYQwO7edy358dGNPBgOhx6AlDyBPJCRb/e6BiTlsb8zAKx3OXki1+3LfmkA8r/GE0fnVheCMYAQgp48CbfIdXufAT/6js7ZvtczgAC6ZaEl/21n2xgApjwCkJIncmt+UO0bgDyPuTprviyMAUjKEzn5oiwNQD7Pc0dGHvd3BoAjrpw84QVHRp6PquIZICOPB5R4KosABoOBjjwDiJ/HIwApebybgy0ufiEhUymOPvd42T8bSf/VrKmmmpKpv4eA7AFxk9/0AAAAAElFTkSuQmCC",
  "shd_wooden": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAADlklEQVR42u2b70tTURjH9wdE7wLfRiCBb6oXYoHQDwr6gT9mzrnN5tQk6FUQFL0SIkGjmXO22Ta0ICohM5aNNXXav9MfceN53Pd4dtqcbvfFfXbvgQ94d3bHPR/PPec5z7nX5/OKV7ziFRvK6VMdf4+i7Rt/r7fTGrh63ko/u6l4Eb3MvHrUazUSJFoWBBDp57eZ6J0u5mmoW9HT1cEsPrleJUjn8dAlS5ygkwqo9x3U45h+D3+jV033X7AcJ0EXUFwOMnu5CWYj7m9aACQQ1GsIkQIAPjMxzxEpAP89OwTUqoOQthCwm4sypVSYaWsBuoR6AkorEQb1+6tTClPAzOQVZwv4Nj/I6PfxRnyI8QRUGlhaCTNo3G52nCmmxxQ4V4wAjNYfZ+4yxXRYsRkfblkAfl+sAKKcm2DQKHO8yC8FGZECcMF2CCD+fJhmfqdCjDgBBEb/HwsBZicbYzwBxxCwv/aQwYwhWsBuZpz5mRxl6gnQJbhCQOl9hKklAMflXEyWgPW5fgUGQQpoWhFAYOUoVgChprmKgO3MA0aP/ApJoQLQRQnq9q0IIPbWpg6oiBAnQE+EYEqDAExtiACpTrwAPXnRjABgxv5maHyx84yzx4CDxU/18te8BbYzY1UCdAmuEUDooz++g96xlQgwOEeUgMPYP6ZwvQACjdnJRplyNqYwkyUiBWAQtEMAbiNTwI3us9atnnPOktBIABplxvnF5VGFaAFmLHBcAboEHOOcegIoFrh/rdPZAr7ODzAq+ZkOM/pa3/UCzHm/kIowaj+gEkabAhy9N4AL/DzXz6hg5t0o04oAbI05enuskYCtpSCjL37yi8MM6lTeULKA9deDTCsCcG4+EWRE3QIQkH87wpgpsFp7hxz4uF5AImCVVycZ3AJbiSAjSoDK7h4hgKa6kwjQJbSNAOJ73M+oBCoHTodxQCE5wugCHJ8VUqmvyuBnhwBCvIBydlyBIAmNQ4N/LQWY9hCwHPyvB5xUwMabEYWYHWIz+6uDhiPxofYIMlH5AugBiVYEEJsLfgazAvHpZR8jQgBhBi+6ADwcsZ2OeAIIfI7Q2Eyp6/uNYgQUkiGm1i3gCUiFmHoPSeYpEZoIVO0NiBGACzQb16wA8GW2jxGzP3iUgEaPybpeQK06IEYAMjf6QFbrpQnC9QLq1ZsvThAQ4MjlsO8YL07pM0UzAhydE7RTEmhLAXbJ8nnFK17xig3lH13u9LpALf7DAAAAAElFTkSuQmCC",
  "shd_iron": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAB70lEQVR42u3bsU7DMBAG4DwAYub1EEKISiDEAmx0Y0UsCMYyMZWxY56gYs+QKQuZ8gJBjnRVMI3ti13Jv8+W/qmSlX6SfWenLYo88sgjjwDj+Ojkx5Tkv/zzy3v/+rbam/OLq94GBI1FACqrj09rfLHgATiheQnocfnUR4egHoge+Hu7HVKW5S4hISABKPSZLdAA+744F8CEAgPQdZ1zxAO0bTsZfR+BAWiaZjLiATiBA/har4dUVfUn4gE4gQagB/YBUKnregiB0vyLxS1OH+BaBcQDmKqBvgSgADilcAohWYC5VSB6AFqzeiUQD+Cy41OgAWgZ+ACMA1cFTAciU88vHkDP1BI4PbvEATBtbuIB5laBaAHozk7lkGUQFmDuiRAG4PrmbgcQ6kSoQpg0twKglyfRA3AOQtAA+jKYexo0HYZobgUd/T5wiNNgcgDcKjDeZKMHCHkxmhQA52AkHkA/DGUAKQC2PgACwLUP4ADozZC4RmgMEO2liK0P8AEYVwJYAG5gAcabYKhOEBZg7lthSID7h2XwPmDcC6j5VaJ9RU4P6FMGRQG4XpXTfHAAvj+QShKAWwahAUJfikACcCIeQGWz2fwLHABFXWDaIh7AJfq8UQIUDn+cohcoyQKEQtKxkgIIhVXkkUceeQQYvx/32Plv/x7FAAAAAElFTkSuQmCC",
  "shd_heavy": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACRUlEQVR42u2b3UoCQRSA9wGi68ifWrVMLSIjxBShi0wXhUhE8AHswhsv7U4ELwTftIeYmIEjte3s7nFHmLMzB76rhWX2g5nzM+o4NmzYsKEgTk/OvsNI/cc/VKrssXYbyN11mUUJIi0LBGBIIisVAg4VVitdMe0k8AV1mi3G+VouBYvFYo8KAe16XUBSAADPoiApYOgNGSfow7ECgnhpdQSX5xkaAna7XWyMF7DdbqXA+4b9oUBbAdPJlHFgwZvNRorxAjCQE/A5mwlWq9UfjBeAgbQAWHASAZz1ei0AoeQEYDKB8QLCsgG8y3vzBKQEYFKhTEJqBWCzABkBsGf9mSCpgN5rT+BmczQFxDnxAdICYBskEfAbkAkCqsUSDQFBWSCs5jdegB/ZFijm8nQEhB1uxgs4NAuQEHCMNOh1PYH2dYDqjpCMAD6xVd0RckDmoDcQuJksK+Q0qwVkAjCNEGkBsn4A2w2GNUNwCN6Xb1ilUEzfYNQ4AYemQY62t0PjjzHjqByMpkoApjEiKQDmdioE+Juhfre/p+y6VkBqBcjqAHi31pPhyWjCOHHrAIwAEqNxrABMHUBCwOh9xDiyOiCJABLXY1ECsJATEHQIqqoEyQo49FbYSAGyEbk/C2h7NwALTJIGjRIQd1Tu3wLa3g34BST9gVQqBWDTICkB7cYz4xzrihyaIW3vBoIEYCAvoJS/SCSAM5/P/wHPmk8NgbZ1ABeAxXgBGLQW4MT445QqSdoKUCUpShZpAapkOTZs2LChIH4AVUUMRncaXioAAAAASUVORK5CYII=",
  "shd_plasma": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAADE0lEQVR42u2ay24aMRSGeYCq6z5bF12y6QtUQqy76gN0WUU8ARJCKeqCgCoE4hYIIMJNwHAp7Ng7Og7/6MSZG0FR7Rlb+qSYy4jzjXN8xnYqZZttttn2zu3jh0///EhE8Omfwxvi66/lK2IvhQuISuIlGCvAbwgrAr6dyZxJnzFbAP3ooP/rRAiIOMQzYQK+/Ph7Y9yscaEAHvgrASrqrGGCAHWYRxGQDpP3+fsfYwVICfV6XRCz6dSl3+9L8vm8SIyAbrcr6XQ6EgpeEeCZH7QTEJDpM15B+AmABKMEIGCeoMIE9O7vBXE4HCToE79vb7kA39ygnYAgZrOZAJPJRCROAIY3BU8g8U0eHyVcAE+M4/FYErVG0EGA/KGLxUIQCCBMwGg4dEFeaDabkmKxKKLUFf8tL6gC1GD5kN9ut5LEC1iv1884zjPor9ditVpJWq2W5HQ6ueD75XJZaDMzqAIeHh4EgR9LXCMAEvlUaZwAvIasv9/vJfwzVoCPAPUaRKPR0FcA7hKCJfAaglsulxL6O7YCuAT0q9WqhAsA8/n8BRQkwa8BAe12W18Bg8FAAAS33e3EaDQS2WzWE3qPgCDCSwAwRgAC8wsckCBQKBRELpeTgXIBXILWAlDIlEoliZvNp1M3SK87ToGX7+5eCOB5g4DYWq1mpgACfQKfoYAhwHEcifECIOESATQL4DkCOQBTJsHLZG0F9Ho9ATabjQR9TGkOq/5wd9FPjAAVvzqAvq8KoNUk7StBwn3Ov1KAKlJrAVwCBKB/PB4lvATe7XYS9YHIVAGSawUQEMBXi3Cd87KZvgJUglaBwwRwCVoKSPmc/IgqACs/KpVKxYUvlZMA7TdLgjZHrhVgxHmCKPuDfkvjfFkcAvw2R0wR4Lm7E0WA38YKH/JabplHEeCVF0gAH+7nu+y5OWLSBqlnAEEbpMrQjqcASEi0AJ/DEem4CQjCCnjLERntBaRCzgUnQsAb84MVoArwKniMPkwdUUDa+DttBVgBVoAVcGWRZAXEUkCUNcTYC7i0dE7ZZptttr1zewKzb8lMO1HlewAAAABJRU5ErkJggg==",
  "shd_bladed_fire": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABZ0lEQVR42u3buw3CMBAGYA+AqBmLmgIGSJMNqJiAAagZgBaoGYA6PUOAHPFI0AXljM8+2/9J11D5Pj+wbMcYBAKB8BzTyexGZTHF3y/HLZVDMNlgtcWfD1tWMrDyK54JpRahV/y6+uSmptMRQB3Ca2j2GtoF4OQYLE0IthHXauFeMCObekkiRIV493xogA6C/T0KwuCcl8zOtGhBigOgRkTM9SDkFPg1JZr9LvIoAAAAAAAAAAAAAAAAAAAAAIAx+XX4aQsoA4A457ONB0AxAASCS/EAAAAAAAAAACgAoG6ET6t5cAB1CMUBsG6KHHeCbcEapwB7TfgHYGArrea9gCuA0+3wM9U9lpA6H6AA1D2XCQmg8q2Q5JW5ulUfAKGngebVP8hISAnA50igVn/1xUsCJFG817Ugxd73OgLsVlnjvj/kvwEAkgbgZE4ARuD7gaSKB4AAQtLfEY3NrHrfN5ZBIBAIgXgAjAeAo5PUNhMAAAAASUVORK5CYII=",
  "shd_bladed_water": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABZElEQVR42u3buw0CMQwG4AyAqNmOAWjYgAKxAFdRsQEdooMZaKjpkRiA5pCLExFy0Dnk4SS/JTdU8ZcHUZIzBoFAIALHdDJ7cNlM8edX33HpgqkGixp+fPadJCVY1RUvhVKLYBe/Onxyc+LTF0AdwjA07YbaAJIcg6UKgRqx2N68C5bkcndnEbJCDD2fGsBGoN+zILjmfMy0pwUV3hwANyKyrgcpp8CvKbG/Zh4FAAAAAAAAAAAAAAAAAAAAADAmvw8/qYAmALhzPmo8AFoB4BB8igcAAAAAAAAAQAEAdyM8X1+SA6hDaA5AclPkuxOkglVOAema8A+Aayut5r2AL4DPkB9S3WOJWOcDHIC65zIpAVS+FYp5Za5u1QdA4mmgevVPMRKKAgg5ErjVX33xMQGKKD4kQJG9HxKACla570/5bwCAkgEkWRWAifD9QFHFAyACQtHfEY3Nqno/NJZBIBCICPEGrCDvl0dg2YkAAAAASUVORK5CYII=",
  "shd_bladed_wind": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABZUlEQVR42u3bKw4CMRAG4B6AoDklF0DhcetIkBwAjcBgkIQEvZ6EA2BKRixpyCzZKX1M23+SMajO1wdN2zUGgUAgAsd8tnhw2UzxL3vruByDqQaLGv60l06SEqzqipdCqUVwiz/a7pNnu2XTF0AdwjA03Ya6AJKcgqUKgRqxu6+8C5bkvl+zCFkhhp5PDeAi0O9ZEMbmfMx0pwUV3hwANyKyrgcpp8CvKXHtD3lHAQAAAAAAAAAAAAAAAAAAAABMye/DTyqgCQDunI8aD4BWADgEn+IBAAAAAAAAAFAAwN0Ib07L5ADqEJoDkNwU+e4EqWCVU0C6JvwDMLaVVvNewBfAZ8gPqe6xRKzzAQ5A3XOZlAAq3wrFvDJXt+oDIPE0UL36pxgJRQGEHAnc6q+++JgARRQfEqDI3g8JQAWr3Pen/DcAQMkAkqwKwET4fqCo4gEQAaHo74imZlW9HxrLIBAIRIR4A4zhn/UQR6FrAAAAAElFTkSuQmCC",
  "shd_bladed_earth": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABZklEQVR42u3bOwoCMRAG4BxArL2ZtY2FtQguXkBBRNbK1tLC1mtYewQvIVOsBJmVnZjHJPkHprHKfHkYkqwxCAQC4TnGo8mLy2qKf96PLZd9MMVgUcMft10rSQlWccVLodQi2MVf9stPXk8Nm64A6hC6oWk31AaQ5BAsVQjUiO1q5lywJA+bOYuQFKLr+dgANgL9ngShb86HTHtaUOHVAXAjIul6EHMK/JoS9/M67SgAAAAAAAAAAAAAAAAAAAAAgCH5ffhJBVQBwJ3zUeMBUAsAh+BSPAAAAAAAAAAACgC4G+FmMY0OoA6hOgDJTZHrTpAKVjkFpGvCPwB9W2k17wVcAVyGfJfqHkuEOh/gANQ9l4kJoPKtUMgrc3WrPgAiTwPVq3+MkZAVgM+RwK3+6osPCZBF8T4Bsux9nwBUsMp9f8x/AwDkDCDJogBMgO8HsioeAAEQsv6OaGgW1fu+sQwCgUAEiDeF5KWB5UOQYQAAAABJRU5ErkJggg==",
  "wpn_archers_bow": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABjklEQVR42u2aPQ7CMAyFs4PYkJi6wgk4QRcWrgFST8IFekkOUcRAlVo0/2meEz/JE0itv9p+SVqlRCKRSCQScdBhf3qHRDXJ367HKSSqgFAtAJ9SjgEA2Q6+Sb0e5zme92419P9949Lt5oCCIABaAZCqr1kCsCVJb9Y1EZ8oOgRRABQt++YA0KSHYViEnmRoKdPo+376RfGlcE4Aa9ejAKDsrQkAJnvLAcDWAsUnvZ7wOI6L0H8L2dbShGnfQ1idD4CQ6/0DAGV1OQCslTxE2dM+X0uYln3oU4e3OhuA2LKHtzoBkAAAlNXZANAtqcnqYiY9zNGWLwC2Vue62ksFAMrqbIsd01a1CquLBcB+0guADQBAW50NgGlb63Lz8FZXCgDsO7xUAGCtbosZAG11pQAoDmoWgOnUxxUAG6uzPXXbS0cWB5g5AbC3upQAWFqd757f1PMsrS4nAMVRAsATAEurSwWArdXlBKC4SwAkWAk2BUDVJgHQOgC6pof6ArMECIgvMAUASDs0l7xIVKc+QUsQr9t6/uMAAAAASUVORK5CYII=",
  "wpn_great_bow": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAJ0lEQVR42u3BAQ0AAADCoPdPbQ43oAAAAAAAAAAAAAAAAAAAAIB3A0BAAAGveg7oAAAAAElFTkSuQmCC",
  "wpn_crossbow": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAAwklEQVR42u3ZTWqEQBCA0T5AyDpnErUVRUXvv5pDdKhFwwSGXKDeg2LW/TFtzU8pAAAAAFC+v35eqQ+/LEuL17QheoT3EOli9EMPw9BinudpqUP0GPd9570e/eDjOAoRs++7ED1ETPoQtdYWI0Stf94RaTdHvxrrulqhx3F4YAohxOcQMUII8TlE2s0xTVOLua7LCo0Q27a5HvGhSggPTCGE+C/EeZ5WaESImefZCo2v4v23iZLRe4j0/3gVAAAAACi/8/HlPDYVNokAAAAASUVORK5CYII=",
  "wpn_nightmare": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAADiUlEQVR42u2aTWtTQRSGI0VBE0UXgpU25Ku5SXqbm+azN0lj2tS0tQ1WW3QjbrpRK2gXgi6kLuxCEKEbBQWLxW4EsWAX/glX/gx/xJF3zAk3uYmuc+YOHPKxe94zM+fMO+PzecMb3vDGEI5zgUu/tYZfqd4iLUUA9HyhRRVrmfLJun4iAHguv0oQoWwt6CvAor1OdrqhlwCAjQctWrRvUi27ROloST8BcskqGUGLpqIlPQV4mviiBKhmmpRLXNFHAIbHDDCjRSVAZmJGLwFeWt+VAMlQRi8BOPv4zCbKSgD0ANqUQUA+iL5VsNOGTRAB8LXssnwBAPg89VWBIgqTNUKgB6hkmnoIcGf8dUcANED5RE2f7L9r/OzAZ+MVahSvq8xnjZpsAQC3HTvsQLIAxVSdzHBefgUA3GZor0sATP2pSEp1gPnINbkCAOyFedQFX04vqbUPeHSA4gXYNj70FQDwos8AAHsU+9wFyNOfZ4DPd0KmAIDatY7pSfJjV/ax8SEAj83v5MgZuQJsRT65sg94OECAF9v+qnU/ceiCYw+QLbDI5aJcATbDe67sJ0N1ZX8BHkvgwtlxeQIAaMf85oI3grMEARS0f1RlX2T5A9Az86Br46sYG4QAuNr0/KMqxFUAwLzK/uibfQiAjCOQfQXvH5UzCwBxL7zfd+ODALzhNe31zhLgECPAw+iBK/vnA2OEAPRK9baywPlEyEth6AVw2lyD4PEb8Ftr+137g5jss83l/O/UiJ8QvAzg/Bzt/CIx4D6Hwzso+9j1neWPK4GYHqA3+1z2kHGGVRud4zv/Frn2+f/A6YudjHdqvqPsiYBnh7dfv4/jrhOamx5Ra/9+T913nva43+epLq7jY4e3F54FgNUt+rS3Wzl2mZwICICzvmj4XosbHh/C6fRoZXJy9mFyiod3mpwMj+yn2688RE/9Xnjc7vAFhxb+PlxeLmm410PwuhcPzw4v3+qqp21mU11uanG3dzf4RkEulNYIAWMDtV6Pm922xX115gYhYGwg81o8bQPgY+M9LdobVJtukW022k9alvSAh8kJeIBjrYu+0emFh8mJKT+bWVXTHc/ZtHjV/fdgM08QoJSaUzW+2n7EpAU8XnAjAI/Ma/WGLz4WIQSaHJ72Wj1hredalAhOUCqcl/t4YRC8FbMJAgBe7KHmfyJMhgt6bHb/EsHnDW94wxtDOP4Awl7C49cIxTkAAAAASUVORK5CYII=",
  "wpn_hurricane_bow": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAC3UlEQVR42u1b30tTYRjeHxBd9zd01V0XZVBhYWk0ivXD2Q9XGWg1FCy1IgxHkZgJEWbOXIgUOIop02VN5wpcIVsE6YnNXRfsosYau3ni/fSjY9s/4HnOCx/n3D7P+33v83zve47DYYcddtixSWPrlm0/qcE3vu0DJQkCumluALLoCKAGb976rrFbnNl3ve6Ge9KHL8tfOQkQ8E5/OxZTn3nPfygW4SNAwIZ/TOPYeAcvAaNLAdSNtCkCqGqAAP1eyODoxE0cHm7lJGB+JQ7Xm244X9zgIkBAGoWMAtswfR+1z1r5CNDr3GwvaoeICFDZz69CEyAmyDnSzkWABqktsJggIYAC/PzyAswEiAmqf3nH+h5Ayd6f1Q0gzZcgCgLmvsU3ZF9fgiy//VXh+12effeUTxVAiuz/D1DvAJFASxOwZnkrn30xQZXIocg+RQdIwMWMeFn2ASCbzRLIXqFy4bv84TGL6SmXPVkcft8ke/rMi+aL66Pz+3LmxfLmcjkkEgkuyyvPaDSqil4oFEIqleIyPfIeyc6iVCohn8+jYfKitU2PtLnM2RfgEsViEfVTjdYGrxsd5sIn5162PdXWN9/0xO0ZhkFw2zO1uWTLi+HR73SyJ9k/PtaFdDrNYXmNX/+yLzc8WQI+FovxZd89c0/1+ZPJJKffl1EXDXjzbU+eFxb61ZyParpjfhfNl0kv3XRHgMs6G+3lzL6Av/RxQH3oQJd9bXRalp7wTXZF61XlD3bhwGALR/b1dEcbnf0BL+omOklkb73RITofDoexx9+Mg+Nt2PXQw+P4NAF7R69g91ATdj44Q1L4Chm43t/F+U992H7biR2+kzxTHc9iP66t+FH1yAPnq+vWB67BHwp24MS7HlQ/XavwovdUn7Hte34VNX4vzJJHA/5IsBPVg82Q2R4d+FMzPTgd8alWtuU7OpUIqA54UbWu7ZSfr9cMe0H/95bDDjvssGOTxl+OuRg4evtOHgAAAABJRU5ErkJggg==",
  "wpn_destroyer": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAADgklEQVR42u2b30uTURjH3xoKtWVFFGppbro2x5prW865uVaakSUZBd2EQd5YQuVFPwiiLvSiktSb7KKS0F0kk36YYDAxKG8aBQsSDILd+0c88T3zrPed+wc8z3vgRfHu831+P+eoaeYxj3nMswlPha1yjTX87B0tyVIEQCdvacnxPsYCZD/sy86N2TJsBXjSq72CB+R+tuZYiQBYQEMAeEBmuiLDUoCpu1s/wwPY5QHAAj7UmKDUcPk3VgLI7H8qcoHigdPELglKAdqbz5GvPkwLL/dkWbr/4fqwEGB5PihyAasQWJ4P5WL+TiEAqxAA6D33DH1JOf9AAL+zhSAGCwEkPH4i60sB2FQAQF6vfy4ECLhbqbWpQ1QBNvAPPLMCFt8RV4QivnaK+jv5CHC5ZkTAovxN9GspWD81VPZVeQEAONH+o2D9xRHLYsSbj382AkhIOQJ77SFy1zppaca+qrQAgHvkfV+wfsgdF70/6n/I0UUfR63flRUAYDcbpklvfUyAEEF2gMoLcLVubIMAgEf8YwZQtgcA1HDTJwN8sydB6an9K4Avs2wnuQxRVoDe2mcGATABnjjaLRoguQ5TFn7QmTTASwEAjxDQVwbly17UdZEa6xK0e0cNVVir8p/K8I8DC1QswC7bAQHuqG7OL0BUFAFA/fZJAxh+d9W2iZpv27ZXiIAEmLxvSSspwJWDowbrS8vj95ivKx/76yIoJYB+1tfDCwFslWtYgA70TBaSn5LWL3b9cotVWBrJDxNgucVGypa9oaa5kokvPVW9gsSHHADXV+4muNj15d+Q8CQ0vr/pql/KJr4bzhcG66PbQ9OjaVv+lz1V4/6aruzJfl/f8QkvULnpGY4aBx7c8kIECADry+tvJa0/2JDcMOoCXk57AFd62iuGX3rrWIXbI/aVjfviTY9cc2HP59Pd9akd9+uLDnHBcShagA+6j/FYct5ufF1yxc0CfsDxRsB3hHso/dSShvsHXHE++/0++zidbDkvvjOxS+Jqi8XdPgAfet/R79TODMobXB53e8ru9UoJgEEG9/qAx+MmNg8bAAnLt/nPijKHe31WjxrQ24c9xwvwbB41Fr/miq3f5bOBh6UTwW7y2EP8HjLJZ6yAR7yzSngSHtAoeUr39qUEQG3HhxBg5/oYbGRzw+oNf6l/X2H3fpft/+7oRdDMYx7zmGeTnn82kqQ4Pvr3dQAAAABJRU5ErkJggg==",
  "wpn_scholar_wand": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACK0lEQVR42u2bS04CURBFnfmN8Rc/0WB0YsunQ9O0gCQQQAiBCAmJDJiwAffgEnDmzAELYOQaGBrXgYsocysp0zFxA31fJTeMz+2q6lev6LU1Fy5cuEhQ7O6cfkO08Pl8XorFotCZAGDf96VSqagoDSiVSgJRwiP1aeFzuRxn6ht8FEUqSvi7KFJRpj7lk483PdQ8ZeobPGXTwxOnhS+Xy1Kv11WUdd9qtQSihMfTpzQAsLVaTXq9Hic8zveAhyjhm82mirLuG42GQNQnPToD6E96tLO9m/DY7/TS6bQUCgU+AwCbyWQkDEM1gA7+9taTIMirAZSpD3jIwbPBZ7NZ3eHRGWA7PHR7uiUmYD3PE8o1FmALV3sKD1HC+8cbqurNIYcB9m8NwAepbRUV/GQykfF4LDcH6wpOB2+CCYBHBtAY8Dyfy+tyKaPRSE0YDocynU6Tb4Ce8FLbCv+xWqkBuNSEAVCiDbCmBwMAjukOv9PZTN4/P5MP3+l09DUHA57uL+Uhd6SXmi+LRfLhbWnZbrfFv9hSA/rhuVD8cdHS3i4zB4OBwntnmzxND3oMT3R/h9qvVqvJ3+jEmx5SHgag7ovX+8lPfcD1+32B0Pis5inSPm6AnfbQ+KzpUcBb3ZsBVvd0Tc/qnqbpvX19/da81T1V0/tb8zTvekDbhBc3IAgCHgNswsNhB5MdyoHmbi9+yaGzPcOE958J3W5XRfl1lnV72k/TXLhwkaj4AfUx9u+GU3nmAAAAAElFTkSuQmCC",
  "wpn_ignis_wand": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACIklEQVR42u2bS04CURBF38wPxviLn2g0OrHl06FpWkASCCCEQISERAZM2ARLcOoeXIfbcG6cu4gyt5IyxMQNvPsquWF8bldVV71HOxciRIgQHsXuzuk3RAtfLpelWq0KnQkAjuNYGo2GitKAWq0mECU8Up8WvlQqcaa+wWdZpqKEv88yFWXqUz759aaHmqdMfYOnbHp44rTw9Xpd2u22irLue72eQJTwePqUBgC21WrJaDTihMd8D3iIEr7b7aoo677T6QhEPenRGUA/6dHu9mHDYz/Ty+fzUqlU+AwAbKFQkDRN1QA6+Lu7SJKkrAZQpj7goQDPBl8sFvUOj84Au8NDt6e7xARsFEVCeY0F2Mr1nsJDlPDx8aaqeXvIYYD9WwPwyWVORQW/WCxkPp/L7cGGgtPBm2AC4JEBNAa8OScfzslsNlMTptOpLJdL/w3QCe8yp/Dy8qIG4FATBkBeG2BNDwYAHNsdfl+dk6/Vyn/4wWCgrzkY8PxwJY+lIz3UfHfOf3i7tOz3+xJfbKsB4/RcKP64aGlvh5mTyUTho7MtnqYHPaUnen+H2m82m/7f6Kw3PaQ8DEDdV2/2/U99wI3HY4HQ+KzmKdJ+3QCb9tD4rOlRwFvdmwFW93RNz+qepul9Ovdb81b3VE3vb83TvOsBbRveugFJkvAYYBsehh1sdp++z/j/HXIAnmLD+8+E4XCoovw6y7o97adpIUKE8Cp+AJbb6BJ7Mx8rAAAAAElFTkSuQmCC",
  "wpn_aqua_wand": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACI0lEQVR42u2bS04CURBF38wPxviLn2g0OrHl06FpWkASCCCEQISERAZM2ARLYOoeXIfbcG6cu4gyt0yZjokb6PsquWF8bldVv3pFO+fDhw8fGYrdndMviBa+XC5LtVoVOhMAHIahNBoNFaUBtVpNIEp4pD4tfKlU4kx9g0+SREUJf58kKsrUp3zy6aaHmqdMfYOnbHp44rTw9Xpd2u22irLue72eQJTwePqUBgC21WrJaDTihMf5HvAQJXy321VR1n2n0xGI+qRHZwD9SY92tvcTHvudXj6fl0qlwmcAYAuFgsRxrAbQwd/dBRJFZTWAMvUBD3l4Nvhisag7PDoDbIeHbk+3xARsEARCucYCbOV6T+EhSvjweFPVvD3kMMD+rQH46DKnooJfLBYyn8/l9mBDwengTTAB8MgAGgOcexXn3mU2m6kJ0+lUlstl9g3QE95lTuHXa1EDcKkJA6BMG2BNDwYAHNMdfp17kdXqM/vwg8FAX3Mw4PnhSh5LR3qp6dxb9uFtadnv9yW82FYDxvG5UPxx0dLeLjMnk4nCB2dbPE0PeopPdH+H2m82m9nf6KSbHlIeBqDuqzf72U99wI3HY4HQ+KzmKdI+bYCd9tD4rOlRwFvdmwFW93RNz+qepuk59/Fb81b3VE3vb83TvOsBbRNe2oAoipgM+JnwcNjBZIdyoLnbS19y/MATTHj/mTAcDlWUX2dZt6f9NM2HDx+Zim+DB+gSffllNwAAAABJRU5ErkJggg==",
  "wpn_ventus_wand": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACI0lEQVR42u2bS04CURBF38wPxviLn2g0OrH5dWiaFpAEAgghECEhkQETNuESmLoH1+E2nBvnLqLMrVimY+IG+r5Kbhif21XVr17Rzvnw4cNHhmJ35/QLooWvVCpSq9WEzgQAh2EozWZTRWlAvV4XiBIeqU8LXy6XOVPf4JMkUVHC3yWJijL1KZ98uumh5ilT3+Apmx6eOC18o9GQTqejoqz7fr8vECU8nj6lAYBtt9syHo854XG+BzxECd/r9VSUdd/tdgWiPunRGUB/0qOd7f2Ex36nVygUpFqt8hkA2GKxKHEcqwF08Pl8IFFUUQMoUx/wkIdngy+VSrrDozPAdnjo9nRLTMAGQSCUayzAVq/3FB6ihA+PN1Wt20MOA+zfGoCPLnMqKvjlcimLxUJuDzYUnA7eBBMAjwygMcC9OnHvTubzuZowm81ktVpl3wA94V3mFH4tazUAl5owAMq0Adb0YADAMd3h1704ef58zj78cDjU1xwMeLq/kofykV5qujeXfXhbWg4GAwkvttWASXwuFH9ctLS3y8zpdKrwwdkWT9ODHuMT3d+h9lutVvY3Oummh5SHAaj72s1+9lMfcJPJRCA0Pqt5irRPG2CnPTQ+a3oU8Fb3ZoDVPV3Ts7qnaXruw/3WvNU9VdP7W/M073pA24SXNiCKIiIDfiY8HHYw2aEcaO720pccCs8w4f1nwmg0UlF+nWXdnvbTNB8+fGQqvgGM8egSu5NdbwAAAABJRU5ErkJggg==",
  "wpn_terra_wand": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACJElEQVR42u2bzUoCYRSGZ9ePEf3RD4VRG8e/wXGc1ARFTRElBSEXQrhv3ap1u3bdTbfRFbjvIk68h04MQTcw73fgxfXzzjlnvvMdx/NcuHDhIkWxu3P6BdHCVyoVqdVqQmcCgIMgkGazqaI0oF6vC0QJj9SnhS+Xy5ypb/BxHKso4W/iWEWZ+pRPPtn0UPOUqW/wlE0PT5wWvtFoSKfTUVHWfb/fF4gSHk+f0gDAttttGY/HnPA43wMeooTv9XoqyrrvdrsCUZ/06AygP+nRzvZuwmO/0ysUClKtVvkMAGyxWJQoitQAOvh83pcwrKgBlKkPeMjBs8GXSiXd4dEZYDs8dHu6JSZgfd8XyjUWYKtXewoPUcIHx5uqVu6QwwD7twbgw2xGRQW/XC5lsVhI7mBDwengTTAB8MgAGgPkyRN582Q+n6sJs9lMVqtV+g3QE142o/Dy+aoG4FITBkCpNsCaHgwAOKY7/K4fPVl/PKcffjgc6msOBjzcXspd+UgvNdcvXvrhbWk5GAwkuNhWAybRuVD8cdHS3i4zp9OpwvtnWzxND7qPTnR/h9pvtVrp3+gkmx5SHgag7mvX++lPfcBNJhOB0Pis5inSPmmAnfbQ+KzpUcBb3ZsBVvd0Tc/qnqbpybv3W/NW91RN72/N07zrAW0TXtKAMAyJDPiZ8HDYwWSHcqC520tecgCeYsL7z4TRaKSi/DrLuj3tp2kuXLhIVXwDxunxDKHFbSQAAAAASUVORK5CYII=",
  "wpn_lux_wand": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACIklEQVR42u2bu04CYRCFt/OCMd7iJRqMNiy3DcuyApJAACEEIiQkUtDwfha+A42vYGFDb2tjNeZMHLMx8QX2/JOcUH9nZ2b/+Yf1PBcuXLhIUezvnX9AtPCVSkVqtZrQmQDgIAik2WyqKA2o1+sCUcIj9Wnhy+UyZ+obfBzHKkr4uzhWUaY+5ZNPNj3UPGXqGzxl08MTp4VvNBrS6XRUlHXf7/cFooTH06c0ALDtdlvG4zEnPM73gIco4Xu9noqy7rvdrkDUJz06A+hPerSzvZvw2O/0CoWCVKtVPgMAWywWJYoiNYAOPp/3JQwragBl6gMecvBs8KVSSXd4dAbYDg/dnm6JCVjf94VyjQXY6s2BwkOU8MHptqqVO+YwwP6tAfgwm1FRwS+XS1ksFpI72lJwOngTTAA8MoDGAO91Ld7Xp8znczVhNpvJarVKvwF6wstmFH4togbgUhMGQKk2wJoeDAA4pjv8ei/P8rzZpB9+OBzqaw4GPN1fy0P5RC81vfe39MPb0nIwGEhwtasGTKJLofjjoqW9XWZOp1OF9y92eJoe9Bid6f4Otd9qtdK/0Uk2PaQ8DEDd124P05/6gJtMJgKh8VnNU6R90gA77aHxWdOjgLe6NwOs7umantU9TdPzRH5r3uqequn9rXmadz2gbcJLGhCGIZEBPxMeDjuY7FAONHd7yUsOhWeY8P4zYTQaqSi/zrJuT/tpmgsXLlIV39zK9coJVN7nAAAAAElFTkSuQmCC",
  "wpn_tenebris_wand": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACKUlEQVR42u2bu0oDYRCFt/OKeMMLSkQb11yWbDZrEgMJSUwICSYQMEUK8wC2lpa26XwAn0N8C8FS7H2IkTMwsgi+wJ5/4JD6Ozsz+88/Wc9z4cKFixTFxvrBN0QLXywWpVwuC50JAA6CQGq1morSgEqlIhAlPFKfFr5QKHCmvsHHcayihL+MYxVl6lM++WTTQ81Tpr7BUzY9PHFa+Gq1Ks1mU0VZ951ORyBKeDx9SgMA22g0ZDAYcMLjfA94iBK+3W6rKOu+1WoJRH3SozOA/qRHO9u7CY/9Ti+bzUqpVOIzALC5XE6iKFID6OAvLnwJw6IaQJn6gIccPBt8Pp/XHR6dAbbDQ7enW2IC1vd9oVxjAbZ0uqnwECV8sLesqp/vcBhg/9YAfJhZU1HBz2YzmU6ncr69pOB08CaYAHhkAI0B996LLLx3mUwmasJ4PJb5fJ5+A/SEl1lT+I8nUQNwqQkDoFQbYE0PBgAc0x1+77yFvD18pR++1+vpaw4G3F6dyHVhVy81H73X9MPb0rLb7UpwvKoGDKMjofjjoqW9XWaORiOF9w9XeJoedBPt6/4OtV+v19O/0Uk2PaQ8DEDdl8+20p/6gBsOhwKh8VnNU6R90gA77aHxWdOjgLe6NwOs7umantU9TdN79j5/a97qnqrp/a15mnc9oG3CSxoQhiGPATbh4bCDyQ7lQHO3l7zkADzFhPefCf1+X0X5dZZ1e9pP01y4cJGq+AEH1O6wcXUIqgAAAABJRU5ErkJggg==",
  "wpn_rainbow_wand": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAB7klEQVR42u2bPUpDURCFswCxdgViYyGCCtHOn0owIGphIZgmT1KYJlEEfyCCKYzYKLFQGxESQYRoYWEhFlpoIS7A2kWMnMBc3nuYBThnppGU35l7z5y5iZmMl5eX1z+t3p6+H2r4qYNtURHwl0YQgA6XiwIBhop5UTGyexUxLwIAx7ZKkn95kPHqmoTOXzRkYrccBDELD8jKx3MCHqcBgpi/BoAD6NLNZYDNPd12uq6dN9/93PlxwvggyGBhJcDHjdGc48816wl4nISZ67MAX/t66xijCmKq84CPw+Lop8cgzNEUvIIBNn3v06fB5ATQri63rxLwkyebfxqhybuPzsZhAR/dt8JnmCBEGikVbArQ//rdEQAGB1AIkvYB8+FHk55G3fjIMw2vAiw0jmT/81101CEJIv2Zc/xuAmTXI9HrAHiT464b/MbjXZj/07UdyZ0eCsXqqw6v8FQ7PyBx1HX8Ub72UMPj3tPCI+XFV14qeCS7uOnRwVPfe8rOu+OnnrXo4PHQQQuPrY5y3KkAhXaTO+xQx1xK16dPejA96rBDveHR7/a0pudJjznpUYcdanjq9Zb+Tc+ftRye1PFpv8hA0qOFx7e31EnP11tWePxeZzRa9WctOvjZepWz8yrAwOK80P+XVsbLy8vLWP0CR0AmOY7icFkAAAAASUVORK5CYII=",
  "wpn_healing_wand": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACD0lEQVR42u2av0vCYRDG3SqNIIx+/4CWhEjSwsEIVBJES0SqpUWCaomm1iIIamiohiCipASXlsaWgghyCv+RdteL50sXb2b9Ae/zHhxZ2+e5u+c9j3w+Fy5cuLAoujr7P2hB8bfHizWxXgQAvt1u/ADF56fLkiDvDgv2iqCgqPTLdckDNeGt7wATFvle3ZLXm3Up7+W83yk8QGcdCXjkw+mqnOykhMoEIQDAtRNo4FWA8920mJ3QbIzWV19nH5/vjwscIpivgJoeEqOAhAjWC6Ctb7732hXVo2W7dwBUGW1/sDn/C1S7weq5R9tf7S/yOT6qrk8eHTwqDwGQdPA0X3Jawc9NBGV6JCDWu/tf8MjZ8W4JBdu4Wl9FUHj8pJv9WCwmyMlBPx98NpuVeDwuVi82/8Fr9engU6mUB55MJjlNLxKJ8FXeND2dezp4bX1aeMrWp4Z3pvcFj6See2p4OgHo19xEIiGUyw5gtysVMb/hUcGvxMfkrFbjFiA87JdoNCrlep3vrgf40EAH13GjGZ7qpudteaMBUQFyM0Nc8DC7fD7vCUAFrwIszfR5jk931jIdn/KOT2166XTag6ervjnzEIHS9DD3aH+YXiaT4aq+tr3b9Bg3PVrTA7yuunRr7nOjIeHe9u//3KCCxzETlx08dwtTPZwHTb3soBMoT9rFYpHrrW8lAi28CxcurIxPTDwKnN9B6CEAAAAASUVORK5CYII=",
  "wpn_healing_staff": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAB4klEQVR42u2av0rDUBTGu6mtCFLx/x9wsSAW05YMcWmCgRAxQ8F3yODQoXP6CHXK6ND3cO3YF3HveuQLHrkGrc73uwcuTbP9vnPOd08PbTRcuHDhwqLY2T58pwXFu9lsJtaLAMCyLL+B4nk6nQoEKIrCXhFMUBUBZzKZSJ7ngk+rK0AFMEXQ7xCAwgM04yqCCjAej4XKBBUcp+4JVFVQ9wSa7AMafY9niIFjvQh1E9RbQN/R3AIANU1P31tthDrp/Qaq1WB95q2e9NbBU0x6/zE9Kvi/+t5q+LurttyetSp4qr5XeJzB5a502htcpa8iKDw+6Xrf933BuT5u8sGnaSpBEIjVg806eM0+HXwURRV4GIacpud5Hl/mTdPTvqeD19KnhacsfWp4Z3qf8DjUfU8NTycA/Zg7HA6FctgB7PN8LuYvPCr4p+BCXhYLbgG6p03p9Xryulzy7fUA3zna4lpu1OGpdnrVlHfeEhXgoX/CBQ+zy7KsEoAKXgV47B9Ujk+31jIdn3KPT216cRxX8HTZN3seIlCaHvoe5Q/TS5KEK/ta9m7SY5z0aE0P8Drq0o25b6uVdPc3v/65QQWPZSY2O7ju7m/2OBeautlBJVCutEejEddd/5MItPAuXLiwMj4AUo0CaIQI3bAAAAAASUVORK5CYII=",
  "wpn_healing_scepter": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAB9klEQVR42u2az0pCURDG3VUaQRj9/wNtEiJJDRe3jUqC3MiF0Fv0MNGioIWRSJEELiwCoaiNRIX0GFEtQ9pNfIdGbrfoAc53Bgaj3e87M9+Mg5GICxcuXFgUI8OTb7Sg+N/N3a1YLwIAPz96P0Dx91W7LRDgtHFmrwgAe395NaD3jw8GVOE1ra4AFUBfGyI0L1oc8OFyVxEgAPK4XhcqE1QRAK/tQDXugn0f9AQK+OZlS5BhEcLTwWp4ZHgKwCCtF+DkvGHgD4+qfVidDs9PXbt3AMAj9w72f4FqNVDC05geBKCD155X06OCpy19gK4vxWV1LsYLj1xbHJVEfICr9FUEhccnXe9ns1lBLk9H+eB93xfP88TqxeY/eH19OvhCoWDA8/k8p+mlUim+lw+anvY9HbyWPi08ZelTwzvT+4ZHUvc9NTydAPRrbi6XE8plB7A7tZoEv+FRwW97C7Lb6XALkJyNSjqdlmq3y3fXA3xiaojruBGGp7rpmS1vPiYqwGZmhgseZlcul40AVPAqwFZmwjg+3Vkr6PiUd3xq0ysWiwae7vWDPQ8RKE0PfY/yh+mVSiWu19eyd5se46ZHa3qA11WXbs297vUkOT7Y/+UGFTyOmbjsYNxtrIxxHjT1soNKoDxpVyoVrln/lwi08C5cuLAyvgAjvTAeyAq6BgAAAABJRU5ErkJggg==",
  "wpn_waltz": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACIklEQVR42u2awUpCQRSGLUkqb1GL6JbdREEkF6FwuYpioiDI3RgSErbwAQra9xzRtpeop2jfI7TpHTrxDx0byyeYfw4M9+ruO/85/5kZzWR8+PDhw5HYDcJP+0kIvybLTzJ4e9EkwIb//+44uAJvZLcNcPW0ywMP0E71SuJy+tv3+SPrM1G/7wUnAvXLx4n78FAdC2VvJ8D50gccQKGybXS5bN68O136Co8e1yTY1UDR9wCH2kiCTgB8Z+B/vnN61AEWfb+/E4nCa1U4C287PZTOZYNF+VPAq8FBee19dX+ne9/e1aniANcWALzTW14DvL65tLPDuji7XrSD03MfYNHh+QJUF6rB+U0PwIKtA8ECaBRFMp1OTTVoOzg/8yeTiYHH8/H+XcIwdNfxV+73Ox2ZzWYyHo/l9vLZfdX/JqBWq0kcx1zgCt9ut6Xf7wvdxSaA0zTlhR8MBgaeLgGALZVKQl36lUrFzHtKeMz6JEn4EqCmB3jKcWfDZ9gC0I1Gg9f0oDxcn3beU5Y+gLvdrqD0KeFbrRYnvG16tOpTw8P0aOFpNzsA/nr7kPl8zgnf6/Xk6e5FRqMR3wGnWCwKVqFQ4FQfF5pIAM74lDc7gG82m3zwuMeH+pTwMD3A44cMb3qMZU9rekgALjWp+55SeS17yr7XWU8Jrwmgm/d6rofqgK/X63zqP9y8mr+rDIdD3ns9HG/pjrirfCDjw4cPH47EN/1hwd6zAF5BAAAAAElFTkSuQmCC",
  "wpn_hive_staff": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAACGElEQVR42u2bvUoDQRSF9wFEiSKEoMF/jSFiiK5biKKIQsDCQrCxFgQrsdLKPm1sfQmbLX0AawWtLXwAC4uRM3rDZVx/Wu+ZC4dl033n/uzMMEmSGDFixPin0d9XfoFo4V/vtp17Pnd0Rgg89PZ45i73G87dtx2FCSG8yJvwWQ2m4S/26g7S8CIYYNYEnfnr4yWvsBIebtY+TLDYDmHphyYA/un2qCczBsiE1/DrzVEvGIB2EHg8IVPwAJW+F3DR4vSQ//1kZ8Z1Dhf80xw81M6qhfDQSr3iNltVWwZoeAEtgocxMAAyVfraBA0L1cZKXgdbcx58frzkNpoVL7MGAFbaAPCt2eEv8Hg3aQAEAwAt71L2MGB3ddI1JgbtwksViAE682KEyUWPhgekzr7ZzGsD9MALzYABJrfAAiXffsADWJ5mwQU+TdOunv4AR69PjQzYP/QAXJZlXSn3MOvmDzkAjwrQw47iqOsneIrjLcDnee5ggNnv+m+Zp4PXUx/Zpyp7DS99T595qr6XzKP/qeGxmYHoSh/w2N/TwmOTQwuPoWfy/O4v8LRDjxJeL3Wl9Gnhl2vl3pEW1SaHEl6bQAufBMfalPDUpY+VHhY6WO5SZh+fO5qVXhE81fc+wquJTw8fSz/Cx77nAIfkhhYdvFxYojvRFQPkigotfH6V8Fxa+G7id04TR/lHJUDTZb7IhCRGjBgxDMU7ZIeawOJsypkAAAAASUVORK5CYII=",
  "wpn_virtuoso": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAG/0lEQVR42u2aUW8bRRSF+wMQz/w/nniD/4BUVUJCPIFU8YDUClqKgFJAtIgUSmmdunKcphvLpNE2qqxIjrEcW+7aiXvR2c5Zn9yu06ZxHLvdkUZer73rPWdm73fnrs+cKVrRila0ohWtaEUr2vTbu++81/T9rRJvod16all7K0yBqP2xZsN2KWz/3Nw13944Q2jAlbhhP2xtpwYMzaxsZiMz+63VS4XfNbMbu0lmysgZsrDiE7NUOF51u29mD4JQCFdT2AZiysKZgAuGyKuNnbT3g2juw2vXzCIzq5jZzWSUmgBT9oIBeP/UzYaFEo/+604nFdoJvR9eb7S66X70OI6tF4SrKaNgQk9MWQgTcJEQeb3ZtaXuwNpiALaxj/s/v71s5++UrR7HVotji+I4+x6F98P7QTBlrk3QCE6xf/WG1jJL++2hZe834zgVDgO0laIonRUbzpRWMGX52ZyaoLynCc0gupSYcXvbLBUH4RDnEak0YGuHW2UzGIPj5soEFW8hqBFxEAwDyolZwywd9S+XV2wtjo2IRJ+EyL8HY1NwHD5bDQbMhQlkPcVQyEgSnidmWf9qZS0Vn4Tv4RiPy0oOIrXthc/mIjBqskMhwyBkEC4Yo7kVRu6b6N80sCWCxEmIHAgiK0KD/YBIOw066I9pskNRfSdsICP2+389q8TxAUSy5yGSNMBt0BdTTg2R+JGbvWF2/1GIjhyFYD+3d8M0hgGKyE6IEURfJ5DDB708RIIG/XDumSKS4jlaEKqcp5A/ukkmhFhDAFwZjPMBIpGYU0QyR3gZDbrh2MosEUkD2iJUu7IfQtDRLi8t2S+Pn9i1R48zLKIrIrHtEcmltEckYoo3Ze+kZ4ImOxT5Z3fvhWSnKcmORyTaJ5evHEAkXvEeqIsCIj1ZyhJUFZEWTMOZo5NEJHm/J4Ja4T6+lzzfphBNb1XIviDyg7Mfp2iEAXjF94FIjOxwAlkqkifszxKRFI+LMgk8mJLYg34/JDsQQt4rIvHqEfn+F5+miKwFRH67vnEAkXlkeRkiB9NGpLKefSiIs5DkQMj5f+7bxWpkl6NH2ehpHQBCkhAbeHwn3M+KSHyvm0OWSYh8kIPIqSylyfp9ydZU1K44zmSnGoT45EaXySoK0/ijs+eyJTMw2ZFVZMchkstokkURWclB5LFM0OKGCsF7CmlrhafVzYQoIrsOkdd3dtNtRvCnITAqIts5iGzJMhoBE7NtEg2OjUhNdihKhWC/CqHjishODiKxvxWOaYUIjhgAAyqD5yjE9xSR3OaoM2BWRTyNQfyJZH/8OohU1nNUPe812cGPM2srByJ4RNIARWRNMElE3k/Gq8hScpAsUegYdQRMmoLfJ3UuPaxn1whD8BnxunaUpTQLG4cJ4ZSkkFEOIjF6HpFMdvaFLIrIi9X1lCiKSIwsY8x3G3F6LuYOnBEwBcG0Ga6LphGvr3UbaJKjQpoyfc1VdDGaQOS2Q2QjLIlxTEOSHUXknltFwoALlSgVB+E/1mNbDscTtzSmHMdZ0aUWOglzrECoQkpS3MAPYHZ4IR6R7AhaX0d182Tpu21dRa4GERAH4aU4zmYFzgVjqvHYlJqMOmfLsfMBnKAhQjRrUyF8CJKHSF4QMenrAYpIsr0cZlNfEh6YwnNhZDEjrtXHppAM1fDZ1DJCnIhCmOxQCGsCeYhkgvLZ99fsw3Pn7DCypMvlHESyQrwetmEKU2PMCC26cNRhSmna9UMuNKqStVEshfQdIlthNtwVRB5GlpYjC281XXbDlFvJsxdM4fXhdrhzUsVTIrLzCojUBKUeEHkUsiDCX1h5mCU72L/pcgFvykwesHpEtp0QZm5aDyDiNE84jCyrEsj8swQi0Sc7jPwzK4zkCWHWtikXpMvVPER6sqwKvrblXIzuiP6+esTZMvMiKYXcc0Im1f8HMhsmkYUR3J+LGaDOFpoGU6qn8dAkD5GcokQkDSAiezmIxPdBFkZw/yyBpjDZyZstp/acgIjckmSnL/8LUESS/203G2BKOSQ6iOB6LpjyU/1gErQm4svz8LgMF7Dm6gGKyK5DZN8h0lyZG43JzrKYwmTn0vpGaspUk51pl8077vF4W+oBefX/UTDlgZjSd6k1pztny1azOX8PS4lF5gOtnLK5X8MjgnuscTZ0JDVeiD9U5SGS203BV00iOE1i7qDLXJ8ajxbhHyNE5LZDpNb/Vyes4TXI+YpP7aiFjdM2gYhkTUDX8Kvxi1iLBGt+tuC4mSc70zCBZXNOd/Der+HVGFZ8NqV6lCVB8xb0jopICkey47GmGWBDyl00pbwoU/9lzxXZdQ1fjsdreE121LQ37j/FakZNkh0KZ7JTehPFv8oMYQ3wrfqLfZ4pZ4pWtKIVrWhFO7H2P17jU8IM2KorAAAAAElFTkSuQmCC",
  "wpn_inferno_staff": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABs0lEQVR42u2asUrEQBCG9wFUbE58lStPg40G2yuuE9KkMEWEYJFUVicEhLPydex9ASG9DzHy7zFhWQ651vln4Cdpv39mZ2c3CcHDw8PjH8bZyeWPihJetkHkLYh8tUJlxAwP7RYir3sT5Hsrpk3QLMtLkCjA7xayXq+j5PNhrgaT8IAsikLkcW+AgqeS93ORjwtbJii8arVaRR0yANpsNrE3mDEhN+AvE8qyjJqejRugJtze3cd3PBVeZXoZKLQqh7+6vrFZASk0pFWQgi+XS44mqEozD3jzBgD0ELzZ7OcdH7Dpu4Kbg1cD0rUOyHzLM3soyktfGx9MSMFNz/75sINyN7XFHbv15eVOceQ9tNZpzvu08GpA3/ezAXTw4zgKDKC77wPsMAzSNM1sACU8RHfTC2CHZ4Vv25YXHuu+qqoob3ps2UfWqeHpyj5terTwOuZSNr2u6yI85Zhb17Ug+xAlPLY8egMgh3d4slGXFj691qLMPPXx1m92WOEpx9y09L3pedPzpufwFOC011r63R4/I1PCA9zsv7jHZn/qT2V6CpwG0GY/N4ESPjUheHh4eBiKX7zdnbyUE1y+AAAAAElFTkSuQmCC",
  "wpn_cagebirds": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAB4UlEQVR42u2asUoDQRCG9wHE2sewCrESfBTBykawMlV8BiFgYSlY2RsrGyEQUA48tBCvSBFIEdBgYzHyr0wYlo0Ru9t/fhhyIdX3z+zs7OZCcLlcrhZqc2NrpkEHFX/vVRL6r3L6IFKEEQDodDoDRLfbHVgzLNwSvlfJ7kUj4eQxmnD28mNE6w0AvDVCvy+NOL4XBOARqqO7r2U1tB5+OByKhccnIBeLhYT9q2hATjvnb7J3OWuXCRYe4KvgVdPpNMZvQm9ohQnryl6fU8BVJjRNEyMc3rSnCtJmZ01RI3JZhgHvH5/xGZ8Kr9H6hmgjVwWA1kjhn+pnKWY+AEgOGqFVYMHH47EUNxzl1r+GzTzgizcAoDn4YrOfdnzA2mcFLw5eDbBrHZDpllfkoShX+tr4YIIFL/q4mw47KPeitri/bn1puVNcduTWOs1NDy28GqBbHSW8BaeDn8/nUlUVZ+YVHkEFrwY4PCv8ZDLhhce6H41GMbzpsWUfWaeGpyt72/Ro4XXMpWx6dV3znu6QcRUlPLY8egMQDu/wZKMuLTzlfV56yKGG95sdRnjKMdeWvjc9b3re9ByeApz2Wsv+b08LX8y7uP81YLt/K+HgmvetDdppz5pACW9NCC6Xy1WQvgHCmlzjdTm1LQAAAABJRU5ErkJggg==",
  "gdg_small_hp": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAADfklEQVR42u2aTWsTURSG+wPEtQtBq5V+kIYw/QgNDfQPdN2FSzf+AteC4EJwqSvduRIEF6UupMS4KmqhgsmiSSUgxEqkiwahRHHkXDzjuad37uQ6ydw7mTnw0NJJSt/nnvsxzUxN5ZVXXnmNsS5euNQblokM/vDmNR95cvuGBL12Z/OyPxESMDgPqwPCI6mWYBr83tYVAReQyinB2523PL8GYVEAlUArNRLgD72/ddWnPLp1XYJeoyNOBWB1Oh1BqrqAS9AJoBJQANT75mdBpgT0fV+A4VMnABcsGEHdNFAJ4MFTJwCDD1t9hio8FeC8BFMBX/u/JFThe72eIJMC4PelSkBcCRi8VqsFvNjZFWRKAEqA4PA9fE3NaVAlAH6GI4k0m03R2mHTgL42VXeOKgE8OKITAB1AOyKqnJEQJYATJqDRORYEAtbX/0HKuS0yrgAM429sCKTwrGh4pxZIehrkC51frQb8rlRCA/1YWQmICu5cB/Au4AIgOBIWzjT8qw9t+wKUW2C1Kgmg4cMEmATH8FYFqEb9rFyWOPE8Ld1iMWDY8IeeJ7AqwPTgY1K6Ue+srp4TkLgEG+EhJISnAqx2QZISMGT2BPwNzAUA+4WCIFMCUEKjVHJUADnsHBwPJOg14GxtLYC/lgtACRAccV4Al6ATwCWoOoCGVwlwYycYtQCyADonQClBI+B/p0GUAKemAQ9xWi5r+eZ5AaYCeBc8ePnGjXWAhhhUKokIgPATLaC9tKQUUJ+dFTgrIGoaUAFcAgqA8AgNv7ewcE5A4hJUAmDUKXEFUAkYHOECHtcb9rvARMCw0wAF0PBUAADhJ1bAQbEo4AKoBGcExJkGEyPg+/KyxJdSKZRWoRDwdO9QInMCuAQuQCWBC9j91LW/E4xagK4LcBdAAU50gYkA3TSA4PWPRwKVgNczM9IZwKqA1slPH4kj4HnrVCJMAIQHtqenJQHWboqoAFMJJgIwOAUFWL0rTELA27k5pQD6P4HUC+ASIPz2u7YIj9Dw2PaUWsPCTrDfHfiUo8VFicb8fCh8/6cCIDxCBdBV33oHqCSMSgCcCLkAGp4LsPo54TgE0C7AkFwAbn1WPyWOmgY6AVyCSgAdZRr87rMdd54P4DczFB6Ko3svn+POjLqJgCgJJgKcfG4wKQFOPzcYZxpECUjVA5PjYCqvvPLKa4z1B9gb7j0HxGWCAAAAAElFTkSuQmCC",
  "gdg_large_hp": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAEMklEQVR42u2ay0sbURSHXbhQIyFqSGJiYtSo8Ymvf6NrF11207+g0J1QkFKQgrTSN9IXYrEVFKUv0iykii2tlKS01hJoUUFx0ezaQsq5cC/nntxMJtV5xRz4cJIxIb/vnjuZuZmqqkpVqlKVMrDc9YEDvZRl8Kmz7TnOnfOdEnjfhTMtubKQwIPTsFpAeI6jJZQa/NJ4K4MKcOSUoO1OW57ug7BcAJaAyzES4INOjkdzmOvnOiTwPjziWACvTCbDcFQXUAlaArAELgBqM/2dcaoEZHM5Bg/vOAH8gAUjqDUNVAJocMcJ4MH1VpagCo8F2F5CqQL2sn8lVOEPDg4Yp1IAvJ+jBBxXAg+eSCQECyuvGadKAJcAwWEb/jrmbFAlAJ7jI8lJp9OstQtNA/y/jrpyVAmgwTlaAqADcEcUK9tIKCaAUkhAKrPP4I+zo6MCXLb7ijyuAB7mcHiYAeF/DgwwaOHwXIAtpgQ+G6QHuqOREcHu4GDBQKmuLkGx4BxbTAkangrI9PXlPnd3CwqFW4tEGKWGX333jWGJAFX7Q2AsAIcvJKCU4Dj8TDJljQDVqH+Jx3NbsZhgIxqVSIRCEqt+v6DUUYdtCG+JgFJPfEopPaPOH1MBpkiwInyh/ZYIMFsCn+cqMfD8k5YWdnJVdgL0TAkIb6oA1YHPCAHFgi9FowxTBRgdXO+B8EVHR3kImN/+Jfi4/1tCFZwHxALu+XwMLAC2HSGhFAHJ7u48AY+CQaUAx3QBFkAl4PDrvb2SgIVwmIXnqCSUvQAsAQu4sviGYaqAw7ExAW3l7f5+wad4XGIzFpMoNA1AwHJbmxQeC5j2eBi2EPBjaOjEBbyMxVh4kABwATebmhiOEUAl6BXAWx8LmPX78wRsbO8JAbBtiAR4U1jXw7UzMCBI9fRIId53dkqstbUJXoXDEsUEAHPBIAuvJYBfH5jWBfSDgwSOlgAqYbm5+b8EAJN1dWL0TRdAJZy0AC4BwmMBwJTbzbCtACpBS4DWNHgWieQJuNbQYE8Bb9vbJRKRiGAlGJR46vNJ6BFw2+tl4W0l4ENXl0BLAJVABdxd/yqBBQAQXiXgYnU1Cw9TxRQB9JvAaAEPAgGGSsBETY20KsQFmNoFWACVoCWASnjc2KhbwGWXS4Sny2KmC0i2tko8D4UEi36/xFxTk8SsxyO44XLlCUhu7TCwAAiPR1q1Lmj4ytD20Z8cppAAKoEKoG1PL5KwgKtuN4OGxxJMWxM0W8BMY2PeHFd1gO0FUAnQ+noEqA5yqvZPpHbN+W2AClgKBATzXq/EfY9H4lZ9vWC6tlZTAA6nEkD3m/rrED1xwdAgWmi9lgakEiwJb6UA1RSw5P4AswRQCTj4xMMVa+8JsFKAre4KKSajmBCt16kOcra7dc4sAba/ZdYoAY66YdIIqipVqUpVysD6B7IdKYvdefrZAAAAAElFTkSuQmCC",
  "gdg_mana_regen": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAADYElEQVR42u2aTWsTURSG8wOKSLUaTbA16s9x3YVLN/4C14LgQnCpC03TjStBaO2HoE1jd2IVFEwWtkpWtRBwYXZVuHImnOSd0zt3cp1k7p3MHHjox6Sl73PP/ZhmSqWiiiqqqCnWmblyb1xmMvijWzXF1O/cCIHX7t6sqpmQwMFlWBMUnsm0BNvg95cXA6SATE4J2e6y5eU1CssCUAJWZiTQH/pgeUkhj29fC4HXcMRRAFe32w3IVBdICSYBKIEFUO13fgTkSkBfqQAOnzkBvGDRCJqmgU6ADJ45ARx83OoLdOFRgPcSbAX87P8NoQvf6/UCcimAfl+mBCSVwMFbrdaQl9vNgFwJYAkUnD6nj5k5DeoE0Pd4JJlOpxO0dtQ0wNdm6s5RJ0AGZ0wCqAOwI+LKGwlxAiRRAtrd4wD++mpTDcHybotMKoDDXN9VARheFob3aoHE06Bc6Gq7aohpNCs7akhccO86QHaBFBDVzhjONvzrj4fuBejanwKjAAwfJcAmOId3KkA36tWdMJfemll4M2Lc8JXGAKcCbA8+NmUa9SurpwWkLsFFeApJ4VGA0y5IUwKHzJ0ADiwFEBcbA3IlgCVUGp4KqG2N+Hx8EgKvEYubI+RrpQCWgK3vvQApwSRAStB1AIbXCfBiJ5i0AFwAvROgk2AS8L/TIE6AV9NAhpCjLLm8McJWgOyCh2vv/FgHMMTSVjoCKPxMC6iudrUC5usDvBUQNw1QgJTAAig8g+EXVk4LSF2CTgCNOpJUAErg4IwU8GSv7b4LbASMOw1YAIZHAQSFn1kB5cYAKQAleCMgyTSYGQGVjTDlV9GcXx+x8v5biNwJkBKkAJ0EKaD59cj9TjBpAaYu4F2ABXjRBTYCTNOAgu99+R6gE3D2WfgM4FTAwa8/ikki4MXB7xBRAig8Mfc0fA5wdlOEAmwl2Ajg4AgLcHpXmIaAc3W9APyfQOYFSAkUfvPDYRCewfDc9kir7WAn+HR0opAL6yrE/Fo0cv9HARSeQQG46jvvAJ2ESQmgE6EUgOGlAKfvE05DAHYBh5QCeOtz+i5x3DQwCZASdAJwlDH4vefb/jwfIG9mEBlKYvpZOce9GXUbAXESbAR4+dxgWgK8fm4wyTSIE5CpByanQamooooqaor1DzVY5iHvMjmRAAAAAElFTkSuQmCC",
  "gdg_mana_pot": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAEHklEQVR42u2a20sUURzHx1uuZd7SsAsURX9Ozz702Ev0FIRBQSWIkV0UCo10RSIpzGK1xLTFVim6KiW0W2jKBpXKglD6EFqcOGc7s7/z27OzM+mcmVnnBx+c3XGX/X7O75ydmR1N88svv/yyscpKaxNmycngV48cIJzgsUMCcN+pw3tJTkjgwXFYI2h4jqclWA3eWLePgQV4ckrgdsctj/fRsFwAlADLMxLoB71Qt59A2o4eFID74IhDAbzi8TjDU12AJRgJgBK4AFpvY3OMTSVgmRAGD+85AXzBoiNoNA1kAnBwzwngwc3WMkIWHgpwvQSrAuaXfwvIwicSCcamFEDfz1MC1iuBB49EIjoPhkYZm0oAl0CD02361zNHgzIB9Dk+kpxYLMZaO9M0gP/rqTNHmQAcnGMkgHYA7Ihs5RoJ2QRgMgmIxhcY/PHuMNGB5bqvyPUK4GFqw4RBw1ePEAYuGJ4LcMWUgEeDeKHbFSY6NU8yByofJjrZgnNcMSVweCxgxwgxFS7Qu8qwGv7xxGeGIwJk7U8DQwEwfCYBVoLD8O3jUWcEyEa9cpiQ7YMpAn1/BIp6VgTyg4s6VkedbtPwjgiweuBjpcyMOn+MBSiR4ET4TPsdEaBaAp/nMjH0+ZLrn9jBVc4JMDMlaHilAmQLnx0CsgUv7UiiVIDdwc0uhOWdOSLg3sxPnfcLqwKy4DwgFFB48Q0DCqDbnpBgRUBVMF1AccuUVIBnugAKwBJg+JouUUBJ2zQLz5FJyHkBUAIUcKl/jKFUwJ5HKXArVw8Qncp+kbKQSKZpQAXQlofhoQDtbJjhCgG1D8mGC6joTIbXV/5/AvIbnzE8IwBLMCuAtz4UUNg8kSbg9cy8LoBu2yKBvim9rgdr50CKqn4xCA65tfeXTuDWkkA2AZTi1g8svJEAfn6grAvwB6cSOEYCsITCjm//JYBJOHlfH33lArCEjRbAJdDwUABFOz2YxK0CsAQjAUbTYFv7bJoA7dyoOwWU9q0JBG7/0CkKLgjkt80JmBFQ0PQiGd5NAipCKYwEYAlYQNeraQEogELDSwUc72bh6VRRIgB/E9gtoOjKO4ZUwIm7wlUhLkBpF0ABWIKRACxBa4maF1Af0sPjy2LKBZTcWRHY0p3QKbjxRUBr/SjSPJmi8XmagPGpWYYgoD4kjLTsuqDtV4ZmltYIJJMALAELwG2PT5KgAO3MMAOHhxKUXRNULSCvYSxtjss6wPUC0iQ0T5oSIFvkZO0fiX5X89sAFlBw86tO3rVpAe3ylEjTyxTnnxoKgOFkAvB+pb8O4QMXCA5ihNFrcUAswZHwTgqQTQFH7g9QJQBLgMEbeoacvSfASQGuuiskm4xsQoxeJ1vkXHfrnCoBrr9l1i4Bnrph0g40v/zyyy8b6y+ByicN6Ua5XAAAAABJRU5ErkJggg==",
  "gdg_crystal_pot": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAADsUlEQVR42u2aPWsUURSG8wPE2kJQFH+GpZDGxiIprDRFUomFLogKQkBR8KOJENFCQQvBSBrjB2GNiJAoQQ27hYlhqyS4XRQLFUbOhTO+c7xzZ26SuR+7c+BlZ2d2ln2fe86ZO3dnYKCOOuqoo8LYvWtPt6x60vj14wcS1t2xQxnhscbRvUlPQGDj0qxJZJ4VNQRb4+PD+5QkgChLQqa7THl5jMwyAISAEQ0E+qGXh/cnqImRgxnhMRxxBMDR6XSUosoCCcEEACEwAIoP71eV+grAj++JEpuPDgA3LBpBUxnoAEjj0QFg42WDR1s36joAwUOwBbCx/icjnflut6vUlwDo+6ICsF0IbLzZbKaaejKr1FcAGAIZp216jWY2qANA+3gkWe12W6V2XhngZ6O6c9QBkMZZJgCUAZgRRREMhCIAUnkAWq0NJX5/a3Q5FUZwl8jtAmAzM+cTJTQvA80zgCBKAmeDstElSz9T3T+zmWvowtC7VEXGWUGUhDQvAaxOJLnpjOa2av7FzIqSFwC69CfDCADN5wGwMY7mb99p+QGgG3UyRynOwpQmNQbf5sp21GmbzHsBYDvxsYkyo87vJQAnEHyYzzvuBYBrCFznOjC0/9zQczW56jkAZUqCzDsFoGt8VQAoMj42+EjJKYCqjZdthGS4JwA8frqZ6vPHXxnpjLNBBMBCALQdBQQbAFdOLJQGEE0WIAAJIQNgejEDYOTww/8ASAg9D0AHgQBcu/laySmAqbP/JFN58tRaqqsnP2XUODabUW4ZTC+qtEfzCAAboXcAyfy3HQfw8mInrX0SQiBFA0BCKAsAm58JwML8egqAtiuBQF9K63oYaHDpRrYM5KifPvIqlS0AEqV8EQC+P3CWBfKHEwSWCUARhLIASJOjnXT0nQOQEHYaAEPgpofG6epAChaAhGADACGQSQmAtoMEIBsfGpQApMoAQAUDAEfZBKAIwr0HXzJCADoIvJ9E5qlUnACQV4KqAXCn1wGg/bgqxACcZoFsdlsFQOfaAGDzclnMOQCbCY8UnkeTKQngzdxXJQkAR1q3Llj5ytDK8u8EZTPtRcm0lzdJCIDrXZpHCM7WBF0DoE4va1yXAdEBoM+XAaBrcrr0n2uuuflvwAQAb5BIpiuDbHwSAJrTAZDHnf47JCcuKGnEJNO50qCE4MW8TwC6EvDyfIArABICGr80/szvMwE+AQT1VEgRjCIgpvN0TS64R+dcAQj+kdmqAET1wGQVGqijjjrqqDD+Ar/HFuuxfqe0AAAAAElFTkSuQmCC",
  "gdg_nature_pot": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAADC0lEQVR42u3bz2sTQRQH8PwB4tmDIlT9J+pNz4I3DxU8KFS9eFBLQemlRXOwFA8GmwoKIoK/Wi0KmkOgFnqpLUqqbUnjgoIlQYu/mmILT97IG17H2c1uUiVvdga+txz2+5mZzCbZZDJ++OGHH/9xbN+2oxaWVBS/cXIfUAa7OnR6Du0EZxGwWO7EXqBwBAyWdxYASw0d6wDKteN7dPqP7FbhAM5thyQAdVhVma3MuLMaogA4wjh8UsHyzgBgCYB1aARAs84jGoD2MZan0PK2ZSF4o+IEAl70R/gMmDqs6NQ2qqExAXJvJ1RSCTAavJMLwMubAFEIWP5O+U95sQB4sTNQAw5Q+FXdlCn4oXPve1kHy4sGoPI8CHC/+KQpAHE3QzaAkeKYKhIHwEQQ9UEJL+4xVAFjlk8CcHtxWq8AfnxS2hKBl+cIt4JZFXMWn68tA4VjYPkwADohMCIQnjEAjoBl4gCElW9bAI6A5SkEwAuFAWCiirc9ACFwAIxtLzdKWPmbgYBbY45g3gTFia14IZhT5UUAcIStAMDy4gAIoVWA60vZvwA+1MpyVsHVlVctrQIEsCGIBXi4ntcpwbdNeQpVHROgZ2FARfw2aAYAZ95JABPBBkBL3xkAc9Yv1XM6zgGEvQnGAcAvTkUD4AXmoQII0Ht4V2IAvgqGK1kVUQgEQAhhAI82RhpuA3EAvDyFA2BpniQAR0sX5K2ArQA4u3hZlRcDwBHOFe+2BIDlRQLwX4fMk6B/bVjn1NcrOnEA+qZHVUR/KIoD4DRCGEBqVgEHSOU2iAIYWp7SsQF0Tp5JLwCWdwIg6n3ABtD1+qJK6gCiELLBhIpYhO4vgzoH3vfppBIgCsEDqO8F5t0AKMEqUKIA8rCkg+WdBDAR4gLQCZAaAI6wv9ANnS9Ou4MQF+BBMK+CABgC4I/TiAF4CT+BcnDuvI55/DUCwJlPJQAte+cATAQbAC8vFsB8KsTc7xT+GipqAoh8lK4ZABuC2CfJTYSkAOL/TRIXwLYNnPoHSTPJ+OGHH378g/Ebljmxs2iFtasAAAAASUVORK5CYII=",
  "gdg_battle_horn": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAFK0lEQVR42u2b32tcRRTH+weIz4JUY5qSdGnYxZBsGu3SpUGwmOJK3rKPjcSXIOTBKtIWAkII4g/EhxjzoG5RiyZR8cG2tqS12lbrkyWpSlO0/uiCIqhRQUbOid/r2dMz927sbvY2ewc+lN29bO/3MzNnZi6bTZuSlrSkJS1pSUtao9utt9xWburw8/Pzjv4FTRdeMj097ZpGhE8A2PCjQguQ4TUbRoYMMjMz44hqBGwIGXTD5dk2ByCAGB8fZ6qVAGk3jQgdnlh6pZ2RAiRR4cHExET8RYQJIL4qpZhqROjwktiK0AJkeClAYsmwet8ithLcYs4R1QgA9DkEyLoRJuDggQPxGg0yfMDFnc5d3BYaHgJkvQBjY2OMTwCBVSN+Aji84Nv7I8NrIECLkOHl0hnD3v8vfAW/P1aVgBPPtDJaghbQ8BFAN/Dbp+0OWL0vw1ewcjBSgBTx8PAwE2sBf5xsC7B6X4aXzI3f7g1PLDy3lSEBk5OTTMOHvg6vBfx5tDXA6v2Av5+vwBceNFyAXvet8FrAysIWxup9GX758qFVlh71CgANWwrDdn5WeCmA+byTsXpfCmAWH/EKkCJis+2VGx8zvBDAEq4WV/GEZ87ucm9Pbo6HgKitr7Xe+8JXCLhadMvnCl4BzLGe60Q0tA68+sRmR6xl2xsa/lzBLb3fwVjhmQ+zTCwE6MNMNQIkYQKWjtzJ+AQ0/CxA//nIyIh5qiPWuvX1CfiydAcjBZQ/3uFiEV7y+P79zOjoaIWI0pMtkeHl5scKf+mNFkb2fs2f4a3lOi1AhpfoUaHrhW/n5xOw+F4rUxMB9CUP7NnjgE8Gvf71VNoBXCOD+wSEyQgTgAJXt/CWgF25HHPtxL0VMogfPuh0BAlYuXBfAAVD+KGhoQq0AFynRdAZIGrrW/felwIAvffzhYLbnc+7QqHAkITy6d1MIOKzHKMFSBB+eN++YNpQeHnUhYioHd+6CNCfkYRfzu50D+7dG4Qqn7onABL+OnN3qABdOPVDDyJq2/vFm203PgroC3SPRwkgvpntDJAyfjqeYUgAuDa3vWL4y973hQd05K3bttcK39XVFaAFIPzAwEDAJ1MdASQCMkjC5ddTDAkAEFEsFiMF4KEHYY2ImguQ4SFAjgQtgHof4TF1cI2sFyTh9AtbGQoO6DuqEYDXdL/Y/9ckvJ7zYQJ6s1nGJ4AC9ff3X3c9vWcJkKOICBNA10NAXYufL7wORHx/vMedP5xhEOpGBOjeluFB3dZ9a+lbqwC8b11/5Z2MO/NyitHBtQD9uubh/8/SFxbeEoDrCQqD8BCQy+UYX3h8V90EQEImnfZufKzqHwg4lnXnS6vhBwcHK25cF0vZ+/S5FAB8AkDdTnsoKH19fW5Hb68pQFZ13GAgoFQpwFour8z+K2AqZYZ/qFBg5IhYNwGQ8OO7KUd8d7TH5fN5h5FhLX06fFUCpqoTQGTFVKt7eD0SZp9qYQkEBSURWsDXR7YHAmQ1p2uqEYAeluG1ALBuAqyzPgkANEUQfuHF9gBZ/CBATxmE1wJQD3zhQcOe9aMevPX0Ng4OrPCo+Lr3l+cy7qOXUgwCE3QWIFDhu7u7TQENfchprQyHD93lFWANfykAYRFeCoCYdDodDwF6OlhLI60aUoC1AQoTYO0IMedJRKx++gIRWgL2ED4Bl17rcCef3cJYAvTTJvmcMba/ANMy5DShoR8mwAp70zY9RcJ6f8P/KNoayhDQtH8j0HR/E5C0pCUtaUlLWjzbP2rDQwFEmlpVAAAAAElFTkSuQmCC",
  "gdg_prelude": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAADCElEQVR42u2Z7W4SQRSGewHG396Al+C1+Ner8Da8DhM/4kdoNTHGaGJj2iIFqWkEN2BwLV2LlkBt1TFnyLs9c5gdlpUWSs+bPD8gtPR9mDmzS1dWNBqNRqPRaDQajUaj0Wg0Gs1Z5+qVa10fl6Zws9U3hMxSSPB9sn+OjSGO+qdAAvH8xYaJoshy4STIspWGMcTfExdIIN5vRBYqDiBg4SVkFQ7xYTuy1CojpIBb3wbO61dfxWbh5kLewg+fNR1QHgI2P7dNcy9xIAEc/vvmPiTx5m+3fxtiUuExAXHiQAI4JKCd9FJuJ8MUuZ3OXQa90daOMSgPQoVrceIgBezu91Kqna4DJHzp9c2j3Y6DnClnLiNP+RuN2EEu7ZooHIJLIgGctWjPgQ9UYuYi+F7/eWDGBJAYuRUg4WZ8aOHLOq8EKSJLxt0jk8KP1pmtCgig8hwqT8+TgPurn0zWXIAEQhYoIgM/y6USXAS/riAKy8gqT1McBR+sNca2BkGv4/tULt28MmRRzAW+Cvh8KJ0YB3mVOZUITPxJAu49/Wja7aaFCwDyAkgONZRpJT0LLyjL3zn85cCl4vcdD41FrgRkqgssemHpyUtD+MpjCEIA4AJ+fD+FDyzaq3J4QkLLcwLwY5EgAcOB8QIJhO8qs5AAggT4TgEpgMMFEPvxCD60iOv1rylyy0BCVmFOeSuyVMojCpefJAHlaTWEBEgZEEBUd2ILX6pcBD3mnybhK+uDytfr1ZTCp4JPwJvNgYUPPmyNkIBut5PCBQAZuY/xqWaVXl9/bSmVHlt4+f8+DqUEvh2yToCQAKJcfhcUgGWLZSwFUFn+KWcJmPoECN0LQIC8G/SdAHzwSQFUXhIqj1IoCWR5CJAnwMxusbNMchlZJwANu5AA4Cs7SYA8AXwD8Ny+Y+AyQidAXgF4jOdC0z/rBJjbrTTemE9/3wkQEjDtCbCQX7TyPybPCcBPAd8ADBW+UN8f+gTIASgFLNXX6LyIT8Cl/r/BUpfVaDQajUaj0Wg0Go1Go9Fo5pt/lGgxJhdYzYgAAAAASUVORK5CYII=",
  "gdg_reborn_heart": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAEnklEQVR42u2bv2sVQRDHL72IxMZGRCQqiiIi2NpaWtgKNhK00EosxMpCSOF/kFL8K0xr/gPLQOwE/4WTeXnfy9w3M3N7u3vvPcMtDCa+3N3O52bn1+5rmnnMYx7zmMc8qo+LF6780RJ9lisbrfirnaaFPL/WtHriH+81LeTdrb7o60T0Z/o6kY2DwIpDeQBgBVIVZ+V3b57IRgGQyXx+uNV6EikbCUOD8hsFQCby6cFW68mbnaYTDYWV0yJW8/5uX7TyALARPgIAorf+4nrTg8LKeYrK754FtIeXe2L5nZU5vchZifIMwIIQ+QiRTvGDbVdx9juTK5/irFIARIrj+g7At1PRFvf2zolUB+CtsVTnhYlDcW+ZsIOEIgzg79emPTp8cgboJACs8BWFLPYDMiFMnO8TgRCFPQCi/EoAyA2iNcrK8lvHhODMtHhRQgQKM4CjvaUsATAEPE/+ttrbT1Hei9W1AIhFdMoThMkA6HVuharIm48FIEp6AH5+MJQfACBSlAuwdy8B0B4/7sS7nq1AlLesCsrzZxYEXDMaglygJyMeVyQHgFaekxYdyli8+4ny2vnqN84AitJlQOCQdPzlVHILG75ukdQsRcwdYgHA/QQElgkD4IiRZQFeZjWkOCufkiRpABqCB4AjAwCw/ygC8PJG02rRANg89XLh6/Rn7jJJBIA5WADkXw/A6IhQAoAh8GepADi/iABArAiCn6sBgGlXBbDfF89SGADXGfo5DKl4GbBPqAFA3rYFIReA9gdVAKQ2ONhaInH9QCIAnR3qvgAqTQtAVk0wBsAYCCkAOGtEQsXpMSBExVB2UbRqADq/EPHyew1BnONQNZgNYSoADAFvPQWAhtBlht8vnflby19kW0E30d9PfdkfbnUNmX0EgCHoNNdLmBhCdnWIimpqAAzBAsDVpQXAihrZkUBD0BO1uj85AKK6IqW8XjmAIT+AB+msjk3beuNRO9wDIMWQlTJXB4DdHky6JgBA8BTwAKAngEZJCoDsoqgrWTMBMIQSAOLxF7J3tksUAdD/lwyBm6EIWUNdHCume44uWu+LBuiP+31ZAuCOswfA20orApBS3Ixd954lMQB2lNof6Pvp39cCgCGkmP0QgKjjrJdDtMc4OhMcC8CzglwA8jPMPooIOixa88nuDnM6DIWGAOi3JW9HO0Ss3RQA4sAiALpI0nlB5xyX1xbFfwtAap7f28Y+2B5VUsODWwCsChHPQYI2CYDXt7dGAeC2V00AXnGELXQAKNodsirCtQDY84sjDaCoETpmY3QsgMXu0K9Ho0pqZHBYzxEAa/e4yvkhKxKIRK1vEWuiAkBkzNZYFwkMCF7vb3IrsCBMCcCzAqs9VtwOnxIAIORskQMALxfrDEFxAyQVQioA3czIASCJkwXA2wDRJ1KrH4bCpK1MLmmneLkMFkIVI2eLWiIAvN4nPRWGB1QBwBASAETdpZUdikwB8OxqfQCAz89dy4lQK+ZHPUFRPnfnmN/w2o/LRxunViJUunG6kYeiPQCWmZYC2MgvRjAEPclaALC+/4uvw6Qeqz0XX4eZxzzmMY95nLPxDxRc5NBn9PI0AAAAAElFTkSuQmCC",
  "gdg_overload": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAABZElEQVR42u3WMUsCYRzH8SdqjOZeQZN7Q2+ktsamcMmpoKFzqsBaWjspaLFFaHwmh4aE9AV0dTikmA56EGb/+D9xEqHVEujd9wM/Trf7/57nOR5jAAAAAAAAAAAAAPyXpcXl1vekavjdt75o1OEgcklFCTrk0SByw2/V71x0+J1aVbxOM/kl6IC66tnbiuS6z3Ix7LpdEASBK+AkuJdxxyMxxYwrQJOrVd1z7+GzAOPbrAkl656+bZhQGqZo1zUzXVB8BDSqJK8ul+9tV8KNdCfugHxPMpslm1m7svsa8yiBObfBQigFzVSXMFqlUM505TVKt71GC4jz2yAztwPcyxWt9/Vldfh8p+lyPGy77f/XAmbqvI/7Hf/frldcARvl62QNP9qSvm38NFAiv/TxOTdPsnLQk3JqbnjxCs6F8uJF0kvV9VYHnfdtwYtkmMp7/WpLTlM3+KSvPQAAAAAAAAAA0+0DU0ZOu4YlyqsAAAAASUVORK5CYII=",
  "gdg_acedia": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAFJUlEQVR42u2bfU8UVxSHSfpGkO7O7AuwthuhIGShRkpbN5WKBVtqU2RVFCNlsdJECqZCCbHaxCakSRP/0pjo1/MD+CGuOQfOzdnDuTNrZXZGdm7yhH2Z7M7vOfdtJktHR9rSlra0pS1taYu7Zbr7XrV1+MXNHQN/ibYLz7l4e820jQiXAOLI9wopgIeXHBkZPMhPq78boBkBR0IGnHDx17ohSABQvXwdaVYCSXtnRMjwQM/CVYQL4ISFJ85f/yX5IoIEINtbSDMiZHhOYkVIAQ3hmQCi8OSFKkOrvkZiJfifDBggSACE53h/bFoBfN4IElC9tJCs3sDDEx+MTphMvk+tvhRAcAHjsz8jLgHA3OqdZPQGKQDCc7r6yqHhgU+fPLeQACmChydileCqPg/Pgdc0ATw8UPrnX0RKkAJi7wFwArLiLgHyvY5nz0MF+FOTCAgYOTeDJFpA5eUri1Z9Hp7jXZx1hgey83MICPhucRmJvetr1ecCgnoGDy/fkwIofKm+jMQuQK77WngpgPcCWX1+3DGvYHEJyKxv7BHXUhi083NVXxsKWvW5AOD9k587BWR3d5GWSgjd9rKNT9BKQHyc60Vc4QF43PP9rBq+5QJCt77KxidoJSABQLav7BRAdNXm4qv+gUnw6wlTvLsVKoCv+0HhAQqtheckQoC8mGlm388JFLB4FXEJiP1aAL586NwF9aoOZYQIkBsflwCtJ3T7RZOI8JxTP84jI9OzDSL8xWuh+36++QkLT9U/9Ht4b3KcFMDDc2Sv8KemVAFy49MSAfAhXuW0IVwy4HnPb7cNQcfw4C4BQTKCBNC6H3n1uYDOgREkf6veIAOXvJVlA4AA/6/7FghG4Utfnm1ACqDjpAi4Bgjb+kZefS6AwNfX103nYMXkT00gIMH7cwuxIh78jUgBHAo//O20HTYQnl/qdi7U1PCRbH3DBMj3MkMVk125ZfyxL2wob3vHQhK8tbVAAXLilDc9gLBtb/FK7e17AXyArHiYAMB79MjCZWRXVxEQQPhPnzZ0f159V3gCLnkj2/dr4d8rnbBIARS+ODZuydy7ZwERJAMlPH6MgACCRAxUJ0MF0E0PAJ5HLoCHJwG8J0gBUH0Kb4fOYMVC8wVIyDx8iEBwIjc23pQAeo633GamDy+8HPNBAj4qf4a4BPSfmTTe8OiB4+E1TQCEz7GeFCQAPpsERDr5ucIfCDQ8agpLSyZXqyFwgm8rQFabhyciW/e1pe9NBdDr2vGFjQ2Tq9cRCszDcwHy+aGH/z9LX1B4TQAdD2DY/fAkgL7HFZ4+KzIBJOHDUtm98dGWvv0Ty09PGf+bKoY/Pn6m8cTFZMmrD+9zAccGhhGXACKyqz07qfQPme4Tg6oACsMnPxIANAhQlsuemzcwfH7+khq+dPorBB63XABJyC3fNHusmNzJiqGeoS19MnwzAiB8MwIAPtQiD3+gJ/xwYU8CcHcTRUgBvTsPrAAYm3ZDBEOkCQFUYR5eCuBzTsvv8hIggIAhQuELdzYsfPIjAXLIUHgpgOYDV3i774jrXj911czlBQxOaOFtxUT1czPnjXe2usd+YACuBQDaE3SV+1UBsd7k1FYG/8aSU4DW/bkACkvhuQASA0MuEQLkcNCWRlg1uABtAxQkQIanoUHLc6J++kIipATaQ7gEHN/9z/Ru30c0AfJuE7/PmNhfgEkZfJhA1w8SoIV9Z5scIkHVP/I/ita6Mglo2/8RaLv/CUhb2tKWtrSlLZntNeW9/lQqcUHuAAAAAElFTkSuQmCC",
  "gdg_nihility_gaze": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAFmElEQVR42u2bzW4cRRSFI0E2EBzsmHhiExv/xMb22BgiRiDE3wYBAgmJBSwisWUBCxAvgISEBJvseAGW2fJUPESj08mpnDm+VdM90zO2Q5d05NFM/92vbt26dat97Vrf+ta3vvWtb31bdFu6Mfh3Wj0Txt/ZO62o/bP30uft41GSfs/jXnv9zerKQfAeVANf2Tyo9k7fOaetw/uVHwfjLx2AJi4LA1R7p+9WG3sntVHQYGeYBMNpPHudUgAXPiRyxkH+8HxwSA0vAdg8eKNWdH2/18Ih4Ib60Odc+GRUbR6c1VLjKQeA7xzAzvFjCOs7x1XpXjx/IRByY/jcOD4Z1YqMdwBLtwZjWnl1txYBrN69l4yP7rswAO7u7s5tANDI68O3kxwERACl+xLArYd/zQ+CTlu5aYrG7wxHYwBojBq7/vkXSfq9T3t+LxqrAPAZmhsAHe/ay1FAYs+qvFfV2GhmgHJjXQFoUF0YAH0wRmm4qCYq2qMKwo9Dr0ZBkrNCCQBEbyOAOp4sGoC7aG6aUuXiQhMANDbNFMNRLfWKzlNnXIA3hNz9OedHY9aP0x4sAdB7safZ2zjGAfh1+TxpppkFggK4+fuftdwjfA7nw/txJQCDB99Uqz/9mHTj51+yAF58ebXa2j9N0pgQJVydeMHao38qCg8YAVAIfPgcAMKE9NoIZhAAOAQaenNwt4awsXuUNDcAOPn2348qaunX32pNAyBF7B++T9JrQwrAZ4kE7wmA5+8NxyBoUOW9Zk6SHAAhqLvzZi+trI1peWM7PE4BOIQSAPYoAMB4CJ9X1reTFMJcPKALADBmEoDVLz8LV4LoefY+ATgEel4nawWcuPLHwyIA3IhuVwKgM4hCcADL3z1oBQB/+X0u8E4FQPN/7bGoeIFoDIOvH72VBAh+HIKZGrb27dcprkAwHvJpNAdA5RAYd2YCwDk1B+Dw/vvJ+AgAhGP0HIcQAfA1QRQAb3/wYS0FgN/V4zjsOgPgvQ9j1rcPiwDcE6L1hENQAAxsHO802AHw9yjutAKQL2WdNx7Tjxp955NPx6S/RRC0l6NUmvN5CQBdn7/r9VvXEb1iy9Q2WhHCePRuUwDuCcwbEBApN54AsLyOAOjYjwDg+q2mQ1/8RImNGt8WgELgtdRleV9NZiIPUBAKIOdBMwPQ/B6f17b2QwAOIRcT1KMiAJDm+DRe5QCORx+NaaqUeBIA/GXAozwBUqP9WFVTAJHxCiECwHPVg1rFgSiQlIyZBoCDc8/Q1DcnGg95dcn3EVrNAmPB7slYvEoA2PtTz//qmrzYNABKEEoAIFaBmgDIZY5zBdC0p5sKAKIkxqP/JABpSbx71A0AnUsXCUBzec/2SgCYOc60AvRCx0UCgFjjUwg6/qN1w8x1gAiAFjmnNVTBPffxV0lMhzWLi7bTHEBu4dQpAK/2cr7tCoCmww5AM0LNCiMA3JGaeaNkUkoM43XamQUAl8tNUmItrBKAPlcndcAmAHxd3waCrxCbAMBfLLu9+gsAfu5MNYCmKXGuuNEmMIaVpSAl5pQGRRDmAiD3+gseYlJxYxoArC1o5Yl7A6gPavnb9wFeWFoOV4Bz2ytE1SYHgZF4EoCouIL6oJfMCQFVIq38YjXK4eH7jp3tCJUARBDgfjodTVoFenElAsAyOWuF6uoEgPv5tvlcAWgZ23eACCHaJ/BcX43XmmC0T0AAUYruL0vM9ZWZaKPkaWmLW+dnWQB6HD7DndX4EgAPlp4gdRb82kJgtdjdE3IAueMmAfBaomeodPmFvS2We7vz6Xt+jxckUWU5Oi7a4tbxPAnAhbwrWAIQVZYJIQJQenfA30RTAJfibVFKH6zJljmTnByAK/XmeLSELmWRDuDSvAN8UQCemf8D+N/+E0Tf+ta3vvWtb1ev/Qf+QmPCLbtztgAAAABJRU5ErkJggg==",
  "gdg_jump_pad": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAEsElEQVR42u2Zy08bVxSH8wdUXfcvQQiJBVQoLoocQRrzKK0LDTbE8aORSxwntmOBFQebIOGKRVlEbUUrQotIpT6o5BKhojSEiiY8uqiUdp8+oiSbLJpb/U50ro6n4ygBj1117pE+CUajmfl9c+fOPeNDh0yZMmXKlClTpkyZMmXK1MHr5ZdeuSdxXfihX0IKJNX7yr/7pnKlhJ5yB4V3t4CtPtWz/oY7Bbw2f4QE+Pei7hPAEsJ/xklA+P5Flz4GNwMKuFZA4G5ageLjZfc+Bq5fE4Af1CXFuEYCgn78KKrA1Sdxdwmg8A8iingYUQt/nyZyN/r//wIQcO73gProfuQpDyIqu35cFW6/RQLe++JIXSQ0ZN7ByUq/DqkP/woTH9wLqPzGAAkA577tIgG5XE7ZTZC1BOdg6iIBJ7m8N6BKdweJTx7H1OWdt0kAuHhzgARkdsKa7M8RzdjGO5rkj0FNYnNYc/K74xoZkInFYmp2dpZYXFwkkskk4agEHLy43a+KO0+58kdIffrbaYIlyOAHDd935bCKrfT/KzyYn5+n4MvLyzp8sVgkHJNgJwDP/PTuoMrfGlDp3VOa2Pe9FYTXejShVZ9mtHxMk7g1rEF4YBd+ZWWF/ufgpVKJcFQADppeO6pAYbtf5baOESygWvhqwZ8V/sTV1wm78Bj2+H9iYkJNTU0RLKBQKBB1FYAZ/8J2UDNS7tKc3Qxq5D6nVnsqkI9D4DMfhee7CwKBAIVPpVIqm80SEAC8Xq9aWlpSCwsLBASMj4/XXgIOeOYbjwKp6141eaePOEh4GZzDA3nnEZ4FAITv6OjQtLW1kYB8Pk8gvGMCIp+3qbGvDxPnr3srLv7kqk+TuRPUSBHB8lGNlBK65iOs4RGYBQAZvKWlhYAAIAU49giwAFycnLkja70aKWKk3K0Z/MqjOffTqCa41KsF8KsN8B1nCXbhpQBHF0Q46LvXXlWgFuGtQxjI8Ol0ukJAtfCM4wsgFoAJSb6nz28FNanbJzQX9iK2YF2ASYvxeDxaAIBchGcQ3ufzabB/3cOzACfCWwXwHWcB1vBWAXULz5PS8JddmrH1Ic2ZG35NcnPUlrMbI6qzs1PDgaQEhGIBduGlhLqHd1KA9c7ajRRJQ8JXQy5Y5HY5qfE2KUBK4LtvFcAjg/fz+/3ONztMPB5XTCaTsaXaPtPT0xq5XYZHsPb29oo5wPpqkwIcfcXJ3hp3DJ3Wiwp4HgkIzCAo/82vwWoiHO3u5LBFe8ltJndc1mdxv6MAx7AK4HPJa2hqaqoQ4PiQj0aj+lmWvTW6LDQb8nmVM/OLEAqF6BgIzsfnc+HckMevQCmg7pMdt5XcZkoB3d3dB4IFyMlTjh6rgLp94+NRwB8TWEJrayvR3Nys4W1ADmeJ3McOHJvDcvjJyUmCt9f9AyfuNMKjl+a+Gi2mVUCtJPBiZ25ujmi4ADyj/DUF4dFWzszMVIwC2ZAAuViRWPcDVim81EV42fI2RABLSCQS+mMC99ZSgLzD1gUNU21EWEcGji0bHpbQ0N8VcWL5NcWKNczzSqj2PZ8F/Kd+UH3Whez3h4v9nMuUKVOmTJkyZcqUKVOmaln/ALZ7bv07/iFgAAAAAElFTkSuQmCC",
  "gdg_explosive_trap": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAADl0lEQVR42u2ZTU9TQRSG+QFGE2OMMXHjwo/IlxAECY0xJhhLgCtt2qa0Vm6Rhg9pUcSIH2lcSYIxLmTJnoWJJqx14a4u/QPd8yPGnCFnPDOZKS29ty3mvMmzoJcO8773zJm5l64uFovFYrFYLBaLxWKxWCxWuDp96sLBSRy76YkhmUxG4ETp50FAx+4o8zAxE/h8bW1NNEq5XFbAz66xO9J8Kd4neTrdrVh92KOxnhxUvEjd0oDv+r4vFhcXnaRSqc4IAM2j6aPMU+OmeXOMWuaRlodgW4/UxEaiX6OcG1Z8WhpzYpp/NH5NrKysiHw+r0HNYwBIS8zjhMFsmOYBl3lzyeA4oYcAf6AYHxRANpvVSpmaNTmO+WQyqTEzM6MCwDkgH57cFn60RxJqCBhAO8zTACI/C5Ll3x8l7358ViGEFgAMLEbPyrKnTc00vLUQUZiG6TWXeXOrA8MYADBVWZe8/PNFcvd7LvwApHnv6rHN089N828X7tQ0TwO4/GtKMlEpScA8cH5vTAUw9+BGMCHQ7ioyA9q2Bhy37DdyQ4r8dLcEzMO+j8DBh5Y8cLFyXzJceSxJ7T+X9O55MgAMIZAAaLeHiYZpHqDmabnbOj3c5fz+G0lkL6sCAPNAYHcfmh2Woh+9rkqWmjDXcS3wO8tejwTN0wPO5OSkBAMwOz2WeeLrM+F/e60CCPwsYDvXN2MeTZvYzNMAhD92yPs5UV1PaNsdBBDKAQgGhG2OUigURPreFVFKDyhcpo6iWCxKaLjUPAYgxi8J6D1A1euWARxM9Ibf7W3mERpAIyGg6XrMAyI1ImDXAaqj51QA1Xh/cI3Odq73PE9Q0um0wjyc0JBc2xdAvxOLxTSs5hNDAs4bQLX/zL8Apvu0AJoOwTzX12verBCX8XrNu871UOYqgPiIDGA1djPYrY522Wg0ajVhgwYwPz+vYbtmGxvNg1HXub66FD8kPiLMag30wQYxje7u7mrs7OxobG9vK8xrFDjYmGPDoy6EgGZt2x0GEOr53gwAX0kFad4WAFZBzQC2XrXm6Y4uA5ww3CHX+7lGgHGQegKgyyCwbl8rAGgsCGxts7Oz2qQ3Nzc16LVGsQUAYFfHeWAVhB6ALYRWBoAhuAJo2fs+2l1hGZgTDyoAVxW43v+37S1vrQAaCcH2u7YXmh33D44wl0Hb73AQVfBfmj7qOaEZ+F/FLBaLxWKxWCwWi8VisVht0F/IcPh5zeI8EQAAAABJRU5ErkJggg==",
  "gdg_stun_trap": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAD1ElEQVR42u1ZwWpTQRTtB4hrf0AQsSgIWooukoWECImUEoSKgUBFFNFNXKUglCyElmzyK9mW7grdBkqW3XSVjxg5Iyec3MxLXpqX0uo9cJjMe/Nm7jkzb+a+dmPD4XA4HA6Hw+FwOBwOh8PhcKwL9+89GOe5VtRzt0os6uPxOKDkPZQhhJBqq2QbfY593RqxGowNkPXhcBjJe7ymJqCs1WqBRBtA29m6Nf1GjaEQK/jq6irojKvglAEUo+LJLAPsGLiWtarWagAGRDAc2AoDcO3s7CySJrAOjkajUK1WI9vvX0R+KD+MxD20wRgoaQCvs3+OyVWzVhPse8yAaIaKTRlgTaD477vPJ1QDrOCUAaxfXl4Groa1iT49PQ06+zqTQKPRmJDidnZ2Mon7+/v7od/vz5jw8c2juc+BOh7MOD8/D3bTXVn8xcXFpEMYcHJyEsXiPeXgiwLNug/hpBoA8eSifhEfiBWA2AaDQYytVCqtthp05tE5SnTebDYjU8L4Hv/YfTpD3mtVNyNVfKfTCV/fbU4xrwGYFDUAsUH8SgbozKNExygpvl6vR6bE//70esJfzZeRNAGCUuJJawLNomAlBJfL5RgXJgZ1xFapVCJXMoHLHZ2icxiApY6OKR5EAAiGAntfXk34s/EsUmceBrBuxbfb7UwDQJso4X1HfIgTMTI+NWB7e3t5AziAzrx2TvH4DQO+1Z9E6syTNAYCjo6OZo46FZ8yQE2w+xEMAG185LXFc6e3M68GoESbPOIx64eHh9EAe9SpeAqzBqC9msD9CLHBgJT4ay19dg4DUssK4G+Kx5FDE1IbH8TzvNadHnUedTSA1NMAUAMw2xCdNTmFbH5IJmAAgtTOKQRtPr99HEDU+Tu1i2PmIZwG8B7qetRxQwRQ9nq9SM309vb2InnUQTxXo3Il8UwntVQD8uTmNqfXbwGItyksTwb2x7HVAI7BfYnirQErn/sImJkdBsTAXFbWABqmBqQ+arQNwBXAvri8NXVme6a++jz61JOoMPGp9FI/Ypj6MkcHtM7nVTyM0/ydH0+4xjrFpQSnUuvCxVsTNLnh4BSkAaWCU3LlgFnPpfpelFbThELFZxmQN6fHvW63G46Pj/+e9+32lAl5RM37aLJtCxdPA5DYMLtbxgCIpwEgDaAJeYQtus/YwMLFp/4up4GpMZbWgIODg4kJW1tbUwaknmffWbMN2jT4Rv7yo4PNM8GuAhgA6mswT5zOLO63Wq1w42KXMSOL1oB5s7eId/bv/6AV/1/+I+ROz6TD4XA4HA6Hw+FwOBwOh8Px7+EP+Ewd0RZBEq4AAAAASUVORK5CYII=",
  "gdg_crystal_shield": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAADg0lEQVR42u2ZTWsTURSG+wPEtb/IRXdpU03MJMSZxHxMM2nFtKTtpOBKQVqKIFhwUymiSItdCYIrsehCQZEG1650oUhb3I3cq7fec+6ZfM4kVc8Lzy4f8z6Zyf2amOBwOBwOh8PhcDgcDofDGTJnz5z7ctoYafFUMhXoVMoVg2qlCvA8D5DNZE0uQay0ZZBMJAHTiWlJ7BLEF5SulALM2toawF/xDVZbq4C6Vzfwah6gudQEZFIZg3QqPRoBVHlcnCqPi1PlcfF+yscuQN3y+Pb2fd9AXMz8/DyAejSKThFS+EOtVjMoFAqA9MX0L+IWID6waBcDzFJzCaBfzDAC6vW6QT6bB1iWNRoBfZXvIICSYAhwil2Lq/KUgEhHAfVh+N951p01oC5mEAEryyuAUrEEcBxHQgmI/FfHw5AAFwq7GIF1/BJQO3wWSstvGbhVF+DYTqiA9fcbQaS/fK/lwwTg8p0EdCt+Uj5EgCgfmQDxIXiy0Ww2DfC/M57YCPAQ12q1DPDQ6eQdE9shBWy2H0uUgMnzk4NLOHnerWygg2XcfPvQuDP0oUtgX7YNXNcFUEVnpmYAqQspWF4TsHywBQTceeNJBhJAFafKU49FFOVxcVU+TIAorwu4/e7G8AIKdiHAzNXnOjLoMIel5aycASUgf7AtUQIEovzYBFAS+p3t9SpAldcFbHy4Swroe1U4bgGUBF2AXl5wr70ny1MC1GpTvNfKWL3dEeJFyenkqROQaO9IcPkwAY1rDYmSJ+jrLtB59NkPdB583TTY/r4D2Dt+3ZX7x68Mrh/tA3Ifn0uUACVBlccCVHGBemT6FoBlYAGUhLgF2J/2Zfn19hNQXhdQKVUkeLQYi4BBJYQJEIjyYQIWGgsSY6j82wUoCVfbu6QAVVyW/z0xwgKGWhWKN04lpoKtb9uA3aMXgFuHTw06LXgUeI3g/mgbiPKUgMXFRYlaC1ACIlsTdBNASYhTgNoiEwugMAGRrghHJYCSgAXo5cMERL4RchoEVMtVidpjoAREvgtk5+1AgAX08j8QpQA1qxN7fGECIt8FUuV18OYEtXVdLpUB1Gv0CQsFPjxR5cMExLLzi6ek1LQVT22p6S+eIvcyrabWI5SA2I6/KAGkBKe7hLgExH7iE5eAXiR0EzCS875xCqAkqEOOkZ/4/ndH3RwOh8PhcDgcDofD4XD+6fwE6z/JTySFCw4AAAAASUVORK5CYII=",
  "gdg_demon_dice": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAHRUlEQVR42u2bTW8bVRSGrW6K2oglgooimTZNo5SGJDjGwflwaAVbFogfwIY14hcgNghYsGaDKipQitogTBsliCgpUCpHCSXFtCBVlljmRxx0ztxz5tyPGY8d20wij/Sqreuo8zz3zLn3zkwLheExPIbH8Bge+TmeHnn2gBP6u2MPDf+8Dhz9OeYT+BuOhQQXDB6UQWLgW7fLlMKTjwHBMR+07hxNAanAjak4AXjYmaEU1t8nAUdGQibge6/E4dLHzw00p7X2KgXhUURan8gNPPxRBUoSsM7WZPwdDX93DFor4yIA4TnweJmSOwkWPCYNemsSnjpRgPkXzkHz60sAe4tR7o7F8EoASfjsHRHQujFByYUEq+QNPF7HFvBeBaBZg0KhQOCYMyMjEg1vCbh12RKg4XMhgKcojIbn4AgTvIorAH+PYoLwSgBFwVNWxgcvwZ2f4dEVgOYiRU7awCNg89qYJwGBdbgPuPB8aYgA/FzBcwYmgcocgVXkxDDm5KG5REEJdJ1rCQ+WRAKOvm6WGv6ZU6coIoH/DSMAL62BCvDgH0aRE1PgeFJ8SfAoawn8fS3AHX0WgNn8/Bxsfvo8/Ur/jmmkA60CEvBnDTAE+NCWwOAannoCgzrw9DMZ4N3MnDlLcSX0VYALzwKog7uj3qxZ8CFwEvJ4idJanfbguWo6EdA3CSF4t9zdkY+bmDPiBlqHBGBuXYaTJwoU3SCpD+zOQOvGJZEgzVNL+KrYewEaXgTwNcijbkTgCWHDk1Fv1uxSZ2he9HBzYwGr0wSvAXl6RHgWwBVgCfh2ggT0XAIJ4CnOjDLP3xqe8/bFixTs9Bb8/pw1reFmhzY8jgRd6hHgqMBztAAUBuujFBbQMwkheL5+WQItY1nAX9Gv+DmeHAHvz0XwG9FlUfjmPYGXtb1TBVoClz4F/14JwPAl40o4tIA0eBaAI21JMOWIoeao4Teq3v6ed3i0xA1UAcHfnIzCEuplaNVnLfieV4GGpzy5GqW5KOAMb1UCwv8yEYXhEcrAYz6C3ymeAJwKV6dh84tJeKNYjEqf4euzBA87CyIAowXQrNCrKiABDK3goTFDJ4nwvMwVYMzWWBxc7WEfQPj9DyUsgCWIAGx03DO2RgF252MBJrGAcnsBt2cpHUuw4M0ih0a3MRMJ2KiGod0trxGQJkH2+Cjg3zeh9UMFDn6qRuW/UwXYX5bRps/uVQDuv+ZVgbU2QAm4YzyUALXCw6bF8N4op+33lQCR8OW7UZQMaoIGnmMJwNFXvQEl6CpwF0gavisJLECmKYZvBxxKkgAtIUGASOCyX52mpkiNUQnQEg6256F1/Xz38N7+/reKnXbA5i4PZu5skWJJqJcoKAChKdtTFrwWEElQ1z1WgsD7VSD7CgPP9xC7gucRsgQEgPWKjeE5z50+bV8K+DPbU8GE4Anq19n4uue1QkDCSb2rNFXAPSazBPyi7tIhCVjKPLoYhuc/uwJIgpaWJuD7MsWTII0vrgLYrQE07GnREnD9vNxO77gK2gnAMBxGCwlVgRbRvFnyBfD0FRBAy2Hd/dWeIRZQtu8qffcypavnCfRF3aVN03IlaLA0Ce6tLzrR7an49wY+SYJ8z5FAAkwVyHceXaWwAExXD1RCEiwB9VKigBBwu4QEuBLsNUAsQW+dWYCW0HEjjBdDV8AK2qZpqRoUgPHA1l6UIFBSw2xXBdILUEJjwRMQkqCroPN1AAO7aSyQgBA8XeM/vxRnZ8ELQrk9IiRBqqBe8iWo6z4kgHsBNcJuBIiEkABTBYngAWhXQGYJZs2gl7nRDjEaCA2vJehZoOcCEke+DbhOErz0Ar7DYwRgtAAeZQ0tW2I9DV4rUg63I8SSN+HRS7rms0KnTZn6FpeWcLBRse4CaQlyV8hZA/RewJ25zALwz/ydty5c8JImwV1psgReOrfW56JFjttwcTvdK/isVZA0rSFYCJw2VDwr1EuWBAsmIICC8EYAZWWif/AhASzBrYLQYoglUHNEaIRPWEt4oxmqAobnrExQ5IFqr+HbVUFoqcsS4llhPoq7q+xQggePoEYApR+jnyqhXkpc75MABtfJKEC2yXvzVhieXpLAO0i42NEC+gUvAswqkFeCWoLb8IIClASGDV06LngmAZh+wbeTEOr20dogBk9aP3jwXPYJEvR7QnQnSUkYzJNhJSC0J3AlZE2SgNDtM7mTbASwhMG9H5BSBbiH0PN8xwLulyV860wLcJ8nsIDBvh0SqALeMeo5O4sAd9q0BKxXgrfS9f7+f3lf0JOwv6xSsyrDvUTcVZ8rIE2CvlWXizfDbHAV9xJZryRKEGj9vCFBQK7eEE0VgNmakiCElkDrffcBy4/jdhwJmHy+FWqAvdtnAQGpwJy10ShKACbX7wVLWeqbqHgnWUlIBNbQTnL/UnS75wmWAC0hA/CR/X8B3vMELeC4AScJ8P6DhJJwrIATnyek9YnhMTyGx/AYHvk5/gPOsSEJlFwqLgAAAABJRU5ErkJggg==",
  "gdg_grenade": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAHd0lEQVR42u2b308UVxTH/QOaJu2DtQkPxFiDJghoEFdAYUGQHysgC4ssuPwoQpGSgNgfik1MbJPaVmNTaapNY9pou4aiRiRW+8NUQ5s26Ut/xL7Zl770jzjNudMzOXu4d2Z2Z4Al3Um+2d3ZO8N+P/eec+7cGdaty225Lbfltty2fNvTT234JwitWeORSAR6enqUWlrblWpra23RPmqjU7imDtYUBDJOQhNtbW22KioqUj6TOCwS7kMAawIC9XooFAIOQPawHAVFRUV2219Pdivx4wlCQUFB9kLgvY4AUKYhzvdRe3z963T/EuP8fAgg6yDwWCc1Njam9DCqfPfuFCAoav/3mRElnXkdhKwJB2mc1NXVtUTV1dVKfB+2fXwqrgw5medhwLWqFQL/sBzSPLb5PqcM39TcYhuSRp3M0/eYUFccAv5B7EEvAJzMEwCCQMMcRSad9hGcFYUgzfup75QECQI3a5LMCXyULDsEMo/yOsR1cDAhouiHEwCCwIe5ziippLhYacUg4MkpkXnt4XQBFBYWamPdlBA5BHq/LBDIPMkJgM40n/SQyAyaJvMkL5WBIND8ALUsEGjoS/N+AdDQRsN4Xg4AgXgpjdw8zRECDQce9wQhCAA8tgkAQeAhIUsgT4LU29y8bOcbggSAohjWZX2ddCD4FBjFw4sDwM+6pEhCABwGtdu4caM63hcAnfkgAXCRWQ6Bf9aZJ4AchlJJiQ0wYwA683hCr7VeB0LWfwmA5xkJAKWbD/CQ2BUqTzGfMQST+aAA6LK5zDMyDDgEXTJE86h7w01wsXVX8AB2lZWlAPCaCJ0A8NjWwealkSdJk3HU1XiVPwAm8yTK4pQHULy0oXQxL+NfTnZ05uXcgIvM45BffLkF5gb3w2yi1gLw5xycWnjfbps2gL1VYW3vcZMm824A+DSWzLvNJuPxuJIEdHeoUenGkWYFoHx+BJp+Aiie6fAPABc1eC/LrK9b8JDtdGHAATiZ1lUfCeD+0Ra481JEAdh7dxTyztVByUxMAYhdm8ocQFlZmQJAoglMkACoV1HY1mTYBACNIYBNX7RB9PoklF46pABsuhCBZ9/eowD4SoI6CF4AuM0N3HrYJJ4ESQujB1IAFM602wAqLif8JUIEQKGA0i1puf1YuR/Px3+UXwA3+upg98KAUueXkxBNTkDD1VHY8G5NCgA8zjcAfM/rMa8MXg2ZAHiBopsq3xlqgLmhJhvAwM2TCkDpR4egeCaq8gEdk1Ei5GGwefPmlB74/US30i+vxpR+mOqExYmDSg/HIkpfDzcoJeNVMDtQZwOQMzxuyi3xSSGAxgfjMDg/rQAUfBKBA9fGFIAdH/oEwCEgAD78dAAIggkAQXQCwAE5GbcBDDYoAF3zx6Ay2asADN46Bd3XX/EHgIY9hQK+cgA49OHjs5ZeSwAkqix1lwIkdlqK5sMfP78Fl9tCSjoAuumuCQy146MDAeTfa7QB7EketgHkf1CfGQAOgUDIHIAyAiAI0XwlAnDzSLOCoOtJEwC35Pp5Txief1AL1bcSsC3ZqgBUJ/thx5XOFAAZjwJTElQADm63VPaMpfBzAPHtls4MAAzvVHoy2Q6fxirh1rA7gHSry49TnQoAQVifrLABzPbXpYzajGeEKAoFDmDxWIc3ANMJLYBM5gJUeWjfbycOwfnHV5Xe+PaCAjCbqEm5YAoEgJwPKAAT7QDRUoDmFywlQgCvd1g6N27peL0C8NXQfvhmrFVBTMc0HyW89PI2l6KVNgC8GDItqPqaC9DrEgA1eQBdxZamWi31bgWYrLHUlQdPjncsCwB6jwAutoXMS+jhcObTYSqD+MOLtm1bkpkVAIJgAJB3BeDRWESJA5B5wMv8n1chDsC0arx1y5bMbp3hAXggQSAA8kdDb8jSdA/A2aOWJsKWXiwBOLheiQB8N96uzqdLhKY1CN16AP9et0yGvY7mcc3A17ogJUBMXq4ACIIGwJPzJ+D70SYjAFlh3ADI2+wcQiDmZSlE8wSB/5DbA/UA070Apw9bem8M4M1+S8frAT57R4kA3B6JKACmum8CIK87+IihXselcDKPCuSeAC+DOgA3+vY5A/gPApp/NN7qCYC8+NFdeMmQQfPY42gc3+NDV4HdGSIAaF4HAJXsqVaa69undH+4AR6ONSuheQKAawISgNvERwKg72OxmBItjGLvo3lcJwz83iCeFM0jDN4LfM2OL4aY1vXSWQHSXQ/INmiazKMCN88hYI/za3qdMZ35dAFgMjNdDUrzUivyfACOApMxNwB8lKAJurEpb3XpbpTqeh97nF4Di3svEDJd2uITG/7sH6/jOKOTt8rdzC977+sSo9v1u9OyFpnjvW/XcQHAyTzF/6o8KWaKUy8LG/K5IPkkGN430AHgplfNvHxKNEgIEoAsk1Ty6LZY1jwxmuk6PzfIAWBoyDay17PumWG3siWToO76nj/0lPKARDYM+XSfJEv3Aoe+IwA00+MTnDXxPwNBQMCRQACyJtaDygk6ILqwWfUnwoOoEP+7f5bKbbktt+W2tbT9C5NV9A6uXxKBAAAAAElFTkSuQmCC",
  "book_fire": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAF7klEQVR42u2Z609TZxzHD5svdjF7vb9sL/Ziy5JpNreYzPtlVURh6SyUi9CizhYnFwutJbYHBcfxAkRoUETrCC54pssummDi3izT9rv8fs/5PZxWjHihE3x+yecFUEq/n/N9nufQWpYZM2bMmDFjxowZM2bMmDFjxswyzgdrP7xPvLHBnVgQxBslgcJOxWpQuHYaxcle5o2QIFc9cySIbPSARiQQq1KCrntPOx7lz2moASLBOVqL4sSJ1SVAgnc21oDCC9QALWGyj6HwBIlY8RIkOO7fxB8Ttgb3bmgykRrGbt2rkRas2CZI8Mcz50GQAL8EbsKJFobCP57OMtQALSG6h3lVAioiUoJnW6tBnI7WMU53VEPhu+oDjF+CiMDPHqNxzcu8eN3CmYHlbRM9ud28C0S5AN2C368wf46mGPmaKF5NIXsoALtpl0ZagPHnlyDB7eZvYdd/s/xLyS+gcOOshpfBdZspF0A4HSENSSCkBU40AOfQdmapAST4o2kbhaspVOwOUwTg9nmGW9C8m8m07WOk8kQ2WqcRAdQAAddPKcbjmmcFoZ83b12HbNu+ylz1p7agcStTLoDAryOaQn6IwZ3LmmKuB3bjdoYb4GuB07Rp0VB6nf+Ww+MrKdgHN1Y2vH4BfRZXXgQQxal+hpYAVZIoF0A4P9RpKDyJkBYULx3m8OUC5O921++G09GA4mgMyMUqF14HT1ila542vdlBhsIPH97H2LTJHQrA6QgvED+4gE8AkahZz+GFh6f2M/J3T7fV4N6FLmSbdsBp3bGk9S6PeSlJOviUpdd8+cbHDajfxIiAEgnHgsCtIYV7UTF3XjE7iPmBZhZAUKUJaUFxMonheIjvF4ojcWDyyRsmf1A/dBwS+ZNBvJAMfpKMBcau0wL8EqT2IoAo5hKKiW7NEwKI2UE47dUMhScR0gCMdyLTEgDmHBZoh7cAI61YNOjVbjDeMpLll+8Lc3iCMvzS9R6zJAn0oOnYu/j3p/cXBAi3S2svIJ9W3DjFOBE663doKAiRpfsHD78AbsD3XwOjMWTD2/mqI5+BHfwSyV0f8QsnCUwuxm2gvUAk03FIpA9sUOH7wqDmzmXWMM8tgMILLOGuJ2KoQQvQEnIJDIU3aSi8oAUcrWVwM4PCZC+jn2eiAw8yId4PCrkeOEf2A1MnMVC3HnDqgXNhxeQJpjDexacAQScC4WbbOTxBe5V7uIrxC3juJSACCjNvKwEECRAJctXz6UUlUBPm7bCGwgskoHj5Rw5PV50eOxyt5u/17v0Ufyd2Yj79HUPrn/eA2SGFewl/jfYxbn8Lh9dEqhQ+AS+8GdIvnWt4hwUIWsKFiKJMgl6TF9sZO7QRif1faKgFduNmXtcEnfvFy8cx3LoTyB1HcaiBQ1MDaAkQsszoJJC7TDcZUuGFVkvhE/BK7g7lSURAMV0FxDz8ErzgycAnGgovUPje6s9V+MbNwLVeYCSKxJ7PMNy0hcOzAGrFzBnFnKO4M8YUprNwE7UKEpAMAf0W3BarRMCy3BbTE1J4gQUc9yRQheXKLyKB2yCyCArvtOBBf61uCi8Nb0+gfYC5kmLoOJw+Vg23M6AFIFsFt9EL7wlY9v8H+G2uA56AfktBEkiAkIuXMhbBg1QNQw14mNwLu269uuqjRzGfCTG0DOQE0cfneCfjxrep8J0B4EwV3LClwnsCKvpWuz5/RYAn4VGHJ2K8W4dP7v6YGQhuYJzQV7yb85V3WhRTPSo4tUAk0u7uweHj24Cba+CmLBVeaLT+v3eSSiSkLRbAEkiASBiLaAlOcB2HpwYQtP4ZCS2/R/gEYGwt3DZLhRfCFb7qz2xDWkkg/ql9qzTEWISPNH18+k8Q2T+Es1XAXbXZ+u9DWIAn4bX8ZKlEQlxJYBF040QS5AbKL2DQYvwbq/+4LRfw2n+kxhLiSgDTbi0clz2WwtcUWT5PE1B+z7+y3h4XAYJIWUQAsdg/OSv+c4KnCVh1YZfyhsSqD2vGjBkzZsyYMWPGjBkzZsyYWXHzH17uZgFV1JOcAAAAAElFTkSuQmCC",
  "book_water": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAEOUlEQVR42u2Zz0tUURTH/QOidf9MrSJatXEXtIggiiBaRIL9WkiUZUqG0aJFo4KQpc1I9INstIVaJjhFGoEyOYlR0MYiR8ET5973fe+8+97T0ZzJGc+BL8ibN9f7/dxzzr3vTV2dhoaGhoaGhoaGhoaGhoaGRhlj9649P1g71njHoyyxdhQENtva84qG5oq+dgQErHpzaoCkJIiahCDTXZplAYL9bKm2AMB4Y3sXodZZ7qpbLRnVRCnA+OQiUe/EV1+5RfLVnEp7GohkQdVmAowPzS0TiwFICDIT2HxSKWxlFlQEZNDcMiQl057NQxICQADWVjVEmYVlhRBnHJJZIDNBXrOrn4mUAuvN941PPrzTZMpfShIAUj+QrWcXAEtmB1Yc98nPSjUQLj+bPRVLfzaPycdlQngHiF6X1zAOrz60nhH+/HjDVX+MijfQIAvQ2aMQ3LSXKx6UQrgE1ssEWee88hU3jwmc+ogJpEVjk2VQTGx0cecDeV8cgOB80emX0PtfVDnzmMCxDxSp+2Dyy5EUj1tZFwCrsb07BAl9Qza43ol5f8xS6h33/BMkDHCkSCGjUrIE4mqf/5ap78qeF7qN3HEA1TbcFYrb4qRRKYyfGpykTcHgm+tniFijC6tO/boQ5Fa44imaJa6CM0O3ARFkwbLJDNzD4+Y880lG3XJLDeaMeRZ7aBrLG5UEgW+6mJ2ijkIAAEoCEWduvR1AAkAGBM0x4+0yaTrf3mUmjmM1139gNrwYDS33PfM54sy9NDVrtGEAbB5iCIeI1oCwQm09z3wllQLKwW2Srwu/TQagKeK+697KR/vNSuRa33jemGdxrzr3Mm8kAWy4BADgFlkASRAwKReCrfF5X3GpyuYBA3XP3f6haYT2eyircO8oGLFxqdMvrCSATTdD/tKZB1kDAAKEsW9k5EJwDfLqu88FNzr7Q5khV93uAvGw5HXX+ImnVhLAlpwOMQgAtEwTHRyzioMgzcp6xzU2z8Lpj2tf7hRrNU2G8Phd3gjGL3wmOvokDKAsx2IekM1DDGD/uAUwsrA2BPdliDWzZFI46ZQY1jK19mSpfzzvA2iaJTo8kDfmAaDszwM8+MlU1gC49smKITAAyF017tjy/YA90Njj7/DcH/+z+JOjbXRsHLr5hag+nTfmAaCir9rxzwAAEPa9jUJwS8GaLnorH35ylCs+srDqC8bvcP/JzRjzEAP4b2+SJISmaQvAhcCrL5vfsNfIWHjyk9kTKABw7yfRged5Yx5i89viBxZMggFAe/vCJhgCb2nyMIXmif4B3Z4juus1W3kOYQCAsC1/WZIQLo9aCKxRD8KoIzbeVrCSjVVuty6Abf+TGk+OzUNnh4Lt8krOSmYKyicJgHvmr6q3xAAAAUocAFbcQ07V/06QBKDmzJbyQqLmzWpoaGhoaGhoaGhoaGhoaFRd/AVmcTZHGYMecwAAAABJRU5ErkJggg==",
  "book_wind": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAEMklEQVR42u2Zz0tUURTH3bWpFlHgvl3QsnbtotoYhNEvcVFKi1opQVDtdOeACrbSBkEbcpzchE5YIEnUmyylnU656QVG4f0Xbpwz832ed7zzQ3MmZ7wHvijvPa/3+7nnnHffey0tPnz48OHDhw8fPnz48OHDhw8fNYyjh1v/kA6s8dH0I0s6UBDI7MjrXvvJJCMdCAhY9cF0j5WSIJoSgkx3aZYECHxus8kAwHjfs26LWifpVWdtFtQUpQDjq2baZr8lIq2aTKShdA9LlgKyoGEzAcZzJmlJBEBCkJkwpLJAQtjLLKgLSBjHqkKj6ceRyDwkIQAEYO1VQ5RZWFMILuOQzAKZCfIYGXWVAumrSe148vJOQ+PWPAMkAKQ+hHrWAEiyKWLFcZ08V60BWX7InrqlP5nH5F2ZIA25jstjGIdWH6pkhM7f62uPxqh7Ay1XBtqYrHN9TJdApUyQdZ4rllJdzWMCi+ZsNAFdDlwGyrDeAuv9gbzOBSDaX4x1RyW0Zl7WzzwmsGBObat7TD4nJu8qBZeQAX3Jrhgk9A3Z4LLrA9GY1dQ7rvknSBjgp2mNGZWqVPv0u0x9Ld4vJLtYehxAlXcYbUgalcL4Ux/77a5g0MVfzAlLWg4nY5MuB0Gf07dGKRgl8wQCGZAr9gdcU+gpGVvOqC63qaCfzZPIw1xwi1UVBLpoZuGaXQnvRgCgUiBc5irdASQAZACaIxop/aTaL5gtbKup/mFWw34ydrtgPui3lLmLwWXWjgGQeYgg/DAtZSE8TT+MVKoUUA66SS79GucMQFPEdYPFlXf1G31sNhhk8yTqVdNBG0sC2HEJAMD38DoDKAUBk9IQuMbXByK5UpXMAwbqnlY8m09Ef+fKMj6fT7BxqRfBeZYEsOtmWHimb2MAECCshM9ZGoI2yCmsnguGU72xzJCrzneBErDkcW08FZxjSQB7sjvEIADwLuy0WXOE5YIgzcp6xzEyT8Luj2pf3inKNU2CMBcMs2D8g7lkU8GZGICabItpQDIPEYA35hADWA4nykLQL0PYzGaSU7jULlGKoIzMP7CzwVAEIGeu2IngdNF8AUDNnwdo8OH0BQbwPrzJIggEANKrljczsfcDlMbY/uZ+b216XDtH1D4Zhz6bDjsenGTzAFDXV+34ZwAACPPcG+IQdCnQe4IcVl49OcoVl0BhfMN02oXgOJuHCMB/e5MUh9DOADQEWv2t5lc0X+zsePKTZl1aM/dtJjjG5iEyvy8+sGxlQ7uFkqokuATyidhmCs0T/QNaMnfshungZiv3IQQAEPbllyUJ4VV4lSEUQEwWzU1uA7BsOlmyscrbrQaw7z+p0eTIPJQJL0a3y7fmBktmCsqnFAC952+ot8QAAAGKCwDJ9ZDT8N8JSgFoOrPVvJBoerM+fPjw4cOHDx8+fPjw4cOHj4aLv2odTOEBH+c3AAAAAElFTkSuQmCC",
  "book_earth": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAADVElEQVR42u2ZT2sTURTF+wHEtWvBoNFam5JSKKgFP4GICykudCUVKYqKSqD+QRcuiogrS3EjFGpRUARBEdz5WfwQI+fBGQ63902SNpk2yb1woJmZvM75vXvvezOZmoqIiIiIiIiIiIiIiIiIiIgYYhw9cuwfNLHG11+9KKCJggCz756uFT8/b5eaCAic9Zedx4VKQYwlBE13NQsRAs+NFQAaf3J3tWCtQ3bWx64UaPzvrx/Fpw8bpfCZsmWgWTCymUDjNEGzBKCZYLNAIQwyC2oBmWtumvYwTykEgiCsQTVEzcKhQvCMe8Y0E/SYzr4F9+f7175v3k7G0DNA/1musVkAkGaHvU7P9WrAll9tO0wC6NbcbNrrcT3GcTD7VDcjOL+yvFzUNuv9lIE1pnWeKwUFVpUJWuf8fq3meQP3Wxd21XJVKdh1364Mep0HwO4v+J3azPMGHs5drDRpU9ybWa88YEzHZN/QBofPHLOXeuc1+4LEAXZOTbuzabPAM4e/NfWtuF+A7DiEqpliDalRFcfffLte7AkGLn7eXiyg39++uDXtQagqBSvdMwCEHZPX8O8qo/beYJyChztnZpN6goCLbjVnik5roQRA5UB45rqtAHbTRIDaSFkiVWZVndsrpXFk7pvjjaS+AcA8BQg7izOVEF4/WyuVKwWWg9c/WONMe5rPXW+PbW2+T+Yh9Kqbp+eTFEDfJUAAHxemE4AcBN6UhVD1cOSVCeueJUF5WcZzMK660WwnKYA9N0N86XqjmQBQCsHLBmuQKazPBd4ToWZHDpYezxlXAAPZHXIQAlidWyoezF9K8iCoWTVqj3H3RygeRC/LrHHsSaz5oWyLMSDMUwDwqL3UEwQv3TmjuV2iFd4pHohxC+FKYzYBuNc6n6QQvN5g3w/ohkY3PbkmZ2edDa5W415JEAAheNngbXByM6+GFSiNc0ljcyOEA3uT1C8EO+N88lOznriJ4XJGCIfiBxYvG66dbO0qCRjuZhRCX8Eqg2ar+xBuYva1pNWVDVcb5xIEC8KKGaONVZdbC+DQ/6SGm4N56vKJs+VySSCaKVQOgN3zj9RbYgKgCMUDAHkPOSP/O0EOwNiZ7eWFxNibjYiIiIiIiIiIiIiIiIiIGLn4D4eJJk5XBhvXAAAAAElFTkSuQmCC",
  "book_light": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAFJklEQVR42u2ZfVPbRhCH8wE6/bvfvVPSNIDBQN5siCXLMsOQNIS2KdBOAOPYMRhkjLEHExJs2dvZPe1pJWCGkNjFcDvzzBAiJP2e2zud7AcPTJkyZcqUKVOmTJkyZcqUKVOmBlg//vBTHbm3wfO5OUDulQQM225tA0ADAA6JeyGBR9225iBrzWhYAnInJeh2d1MA0BI0tIR8bhYAvLslgIOnU0nA8Ax2QCihHuARKGLkJXBwgA743YYG4FxjWzNE1kpquAtGthPC4Ceg6ICUgJ3gOs8Im+b+cUA9lOAovpeAoYjk4BzCyswSefeFBsPPp6YIKSEqAjnQfMvNh4PRHGw3qeAJUEQFhF3wmeh16wTAF8ERZK1psDMJDXfBTSTowchMg21NDH4qSQFoO+RE/BwVgLi5pxqUoFBd4DrTkHMSxHUDhCN+TOca2g6TBQC0CewAOzOlwJ9pcXuukc9/FoAdwIQyrj8V8P/nkmPq2sMY9au7YJKIC0AAPgm4M+TvasCdhB0gu8B1Ji8NFY76GUmzM+PDDc83sPfpiFqeBSBqm9sIgvKoxgU0wXVmNaqTauL4fQofF8DXnU8lIO8+CzpliI9OvoGD03pszp9EdnmukyS4vfPOU8GcRgpAFtKPKLymVyT4upaVhF7Ho2N5nbjONPnmdYFP8C+AnvPxhY+mgDVBsICIhJzcBbZjtAD8CglAsKUR7gLsCjf3hOa6GvWL7w4yqITvsbC5BDeSgQdvnLcA6Z2/j904C1BtzwKQ8EWnJrhMQEvLog7wK6ILPLBpgWyTQDXFqnB5UL4eT0E1nQqbyxQewQzZrXXiWhLwoBfvVuCfz00tgNEjF7R9CG9s1A3gohbuFxLAnwPI30kBqgMe00jzHgPPl7V+g4X0z6DCVkHhBaEPhGR1/dWVhSD8MmDnpsvbxFcLwPAMdQIACeh3ti+84eHN5OwJDa/qUgLu+9Xe/1h0CZ/DA+iV9aLoOjNqu5zBtaEiOBTwwnlGlIsrFB7BterN+iohBXz1FGABqwAkAEEBoQS5pb0oAW+w73/UxI/nFyE1kkfUDfjvhfRDAH8L+t0PRLhHYGGn0OseEuXi7xSeWVp7S0gBN14M8Y8eWikSwGgJ3SJxMRSj2jVrjesWR7ALsnb4+HSdBIXOOVOBjEoQui7Oq6YZPgl4S13aWQ7CKxb/XiGkgO+yO+STsIByy4PNwwoRlaCCv5wf02B4hgTM/6rC25NBwCospMYgl50U3eCJRZYXzLOABpSLSwQKQKpfmuD+FRUwkG0xnhDDMyhgrb5LAnqdUmT04xJUN+wJMPwugF+CcGFrihavxTZIR9BubkF5Z1EL8M5bkP/zNYVnAQN/H8CTT6WfKAEBKAEFMNGR9FQ4v0hgB4BfgKz1KBj1fVr8CDqWA7MAdY5SIafC7yzCcbcNS3+8ovAsYKgftfPFNmMSVmofSUC/W9E3/jL9C+FYj4m8M65Wcxr53QBe0at6set39zQYHsEHcKq0SeEZFPC/fZIkJWy0PBKAoIBQQlVLcLPBI80vKILW587hv1MIAdCF52tvKTyD4W/FFyx8ExuBBCTz/l0khJoCW/rxKZ8gvH4wdf+UNi+42Mp9CApgCbfymyUp4c3+B5KA0Mapu6c3UFLArn9KyIVVPm7jAm79V2p4cxiecSvb+nG5flIjZKfw9LlKQHzPP1KfErMAhqVcJgC57CVn5L8nuErAnQt7nQ8k7nxYU6ZMmTJlypQpU6ZMmTJlytTI1X+HPg06oAwhEAAAAABJRU5ErkJggg==",
  "book_dark": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAADI0lEQVR42u2ZTYoqQRCE5wCPt1IUfxDdKYJLNyK4caU7cUDwGC7ceAIv5XnmEP2IhpAgJ6vVeer4kwkBY1vWdHyVmV3d/fERERERERERERERERERERERccP4+6f6Bb2t8clkkkFvBYHGF4vFUW8Bgas+Go0ylYJ4SQia7moWIgR+91IAaHw4HGasdciu+suVAo2vVqtsPp8fhc+ULQPNgqfNBBqnCZolAM0EmwUK4ZpZcBeQqeamaQ/zlEIgCMK6VkPULLwpBM+4Z0wzQY/p6ltwn5+fF5+8XYybZ4D+s1RjswAgzQ47Tr8714Atv7vtMAngVHOzaa/H9RjnwepTp4zg+8FgkN1t1S8pA2tM6zxVCgqsKBO0zvn7u5rnCdTr9W+1XFQK9rpvrww6zgNg9xf8zd3M8wQajUahSZvi3sp65QFjOif7hjY4fOac59Q7x/wXJE7Q7Xbd1bRZ4JnD35r6VtwvQHYeQtVMsYbUqIrzT6fT7EcwMHi/32fQcrl0a9qDUFQKVrpnAAg7J8fw7yKj9txgnIIHlC10FgQMqtVqWavVOgKgUiA8c6euAHbTRIDaSFkiRWZVGEvjyNxOp5PrYgAwTwHC4XAohDAej49KlQLLwesfrHGmPc2nxttjs9nsCBK9qlqt5lIAF5cAAfR6vRxACgJPykIoujnyyoR1z5KgvCzjdzCuqlQquRTAj5shfoTJAIBSCF42WINMYb0v8O4INTtSsPR4yrgCuMrukJMQAHrDdrvN5UFQs2rUHuPuj1A8iF6WWeNIbWv+JttiNkYKAHa73VkQvHTniqZ2id6Dk18xbiGUSqUcABoNpBC83mCfD+iGRjc9qSZnV50N7q7GU7tCheBlg7fBSa28GlagNM5LGpsbIfzak6RLIdgV552fmvXUbrezzWZzvJwRwkO8YPGyYb1efysJGD5lFEJd9/v9vNnqPgQACOEh3ywpBPQIQLAgrJrNZi5trHq5tQAe/pUaG6SKl8tyuZxLM4VKAbB7/qd6SmxBUB4AyLvJefr3BCkAL2f2nAcSL282IiIiIiIiIiIiIiIiIiLi6eIflBdl42TDWZcAAAAASUVORK5CYII=",
  "flag_red": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAFmElEQVR42u2Z61IbRxCF/QCp/E4F7VV7E5c8WqpiB2MwMtjgmODgCyi2EAZDbHx3XiwP0anTO2eYrEWCkRBUarrqFEKg1cw3Z7p7dq9d8+HDhw8fPnz48OHDhw8fPnz48OHDxrfffPcXNOw9V1dtvGMZFy7wc9ASiBfDz812LCtxIN04kJtBS3UVIGAMj/JUIIwRGmlcTQAUL94EcNkQCGAtjXSBoHOPCR9cCKbkUZao5oOWrMSh3EtC+SWNVF3jgn7ZlttRoO9dBgh+53oWCXQ0XchWnqhGAnArbMmPre/lsYEA3U1qCNCv7VjuxIHsVbnsVZmKcCYFAd9zP40Eej9bqY5nytEXggAgF8BC2LIQAACqAeRfAJhEouS1l6LAjqNfZaqRASyHgUAPkkg201jFrbAah/JHp1Dtd3IVIbybLS0IgML2gMYNQccYBQK5W5PjGhuAnSy1EAAAWnUgfJyr/gGATsCk4aBhrhhXqbseTAlEt+I7fy/aqpEBYKWh7SxVbSSR3AhaKjrh3Uwpn+c68rJT2MlDb2dK1Ruj5yZRQthG5x0cPsfKcyOYsuPAtrzruGAseYgQXACE4AIgBBfAwEDA5HerTAFwYBzssDxx2qDdv9N93ShQYRyAumAcMLYthwvgC57lbdWgzDQR3jJfBnGFAeDTXCUHdivkmpGRDyCC6BVt2c5T1ZIz2MUokPU0kvV0OJjFqCUQV/9Jlshv7VgFJ9Ct9TXGVIVwEax2NwrlsMrl1XShwsCXjJUPO7nqw2wlf/7QkcPpQl5UuRXAQP0yUx11cjmeLo0KFa65X2XyJE/kWdlWIbGhxEIA9DRP5QBgy0w1KDL7mk4AiLFWnLMA2ClSC4AQXACEwEn3itTCQAPVNxPG5CF+x4M0smWWWwcAUJK1LLdr4TUmDnXHXWlqAPXFSRuDYANEELD1yypXYfADkwMobA1Wiv0ql4+zlb7HREmhogAmoC6a8ras26O2P0DRNQSKhaH9kVdGSbD/CgCkzwqgCQF5gRAweQjvNUGhdNFR3Mtwwloaqnjt2jm1i3by1JZm5qULcQGSTb+oE+HA7GWbkPJUk9KL8mRfYhKsx32zckiEmPiBkwdeTxd6LYgJFZPkZ+GYJigkU7a91IWdQ1wAkAsApcgCyNMvAGA1CQDC5OAECJPHCqI8Ii9Au2ZysDq7OTrG3SqsKCcteH4hnaYFcL01JRC6wV6WquAGCNZjQnqYxpqdIW4JQEAGh9Cf46CCFWPLzCoCcdLHZqLcPhSaLYi/4zoPs0R1YYevJoANA4EAkHxcAITgAiAEFwD7A/6dblHHmMMME6gr9hsQVn41CVUXCoA1lgeiLZwAjdVxCEFjhBzAvw+crQAI2yZHIFlC2PfQrukaAYKTej9b2pxw1CksDHf1aft7aTjamf9rDx+swdCdKKwV19oyOQLC692irTmBTsBnuMLW6qacIRfQ1pgYcwHyw3OTQOkYJr0Nc7trYjdfmgAsBAMAE/4vAE0Ix05JO3FAZasBnYL/Ozln1JC6cTDZ+5D4MvQAT42dodthYNtQQMC9Q7dLAwAIbS5+1tvgZM/bltgkPFd7xgUQuskPZtU3s1oTv/9Iu7kAfmpNWQh0gguAvUETQG8IgL5zhH5rTph0AttsrPpKUmviq8/jL1zAZDbs1Ma7yAopT3TyFEodAQAk6v0rY/PXplGixde0A4xkvR3J/azWpT2HaALA4HtD7rjgd+QFF4AL4dBk957TG7gAYPc3pkzy/v5j/G9Z69JuuxMAIUDzpzwM4QqxL7+pp8l6m2CySH5ud7hryqB7H3H1lJsll/7UZb7xgORrHlFBvJ2OUxtPeMtxoGI3d9UetQ0FcN7PnwXAlX9QOs4Hl1f1AasPHz58+PDhw4cPHz58+PDh4/8ffwPLHeCEulTwKAAAAABJRU5ErkJggg==",
  "flag_blue": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAYAAACqaXHeAAAFz0lEQVR42u2Z+1JTVxTGfYBO/+6U3G/gM3SGGBJEDBBuQYU+Q2eqVlAuQcVqsXIvYLgIWjUU2xfrQ6zOt9Ze+5zEtKUkhExnr5lvCLmcs/dvr9ve58oVZ86cOXPmzJkzZ86cOXPmzJkzZ86sffnFV39C9d7zq93G25Rx4QKB9H2C9GL4G+lfpmC2RMGeeQqkH7DaAQLGEBtYIQhjhBoaVy0AlV68FsBlQ1AA4etPZYGypfMDwA870tMUza+wAukfKJQrUaj3CYX7fmQBABQf3qVgZpbfuwwQes9w7xJBqeIxRW++YjUEIHBthr7+5juKDqxaEKHcY4YARfp/omB2gZJje5QYFSmcVkHgifc9I6hr8oTVeft94wuhACA/gEB62kIAAAgAFIIfQCsSpV47mHnkjWNkl9UwgGBujqBw/3OK5JdZXigsUurWW1Zy7MAIN9+jztsVCwKgEB5QsyHwGLNzBPlDU8fVNACxwqaFAAAMoXfRQuiaPK0CAHGOyMxSID1T1yuaVeo6uu8ShPtAuGd8+BdWwwB4pXMlihU2WOH+FxRI3zMST+i8U6Gr3/5OqeIbO3nxgo9GH1jx4R3rCQij8w5OKpNUno5ubxwclrnHFnZT8pBC8APwIHgAFIIfQGKkbAEkRl4zABsWZrD18sTfDdr/uXpfMDvPwjgAFVLITQk5ibF5io9ssxKjZZMIZ+wNdYUBoGvyEyXHDm0ykoxcMTIgClsUG9pgIXHZAV97SOHrSxTqXaoLJpB+SCJZ/ejAGkXyP7PgCeqtuAbUlHwjN75Hod55ShaPKDXxjiUDf8QAkuNHrK7J3+jq1B+Uwv9j+1YAI94hmTlZPOYyBaVuGU28o8ToAUXzaxQvbLOCmTkusazMLMUG1yk5fkgJ5BlW2b5WTwCIplacswCIDW5aAArBD0Ah6KRjQ1sWBhooVmGbJw/pPcJ9z22Z1dABAC7JrBWjVZ44BAhNrTSSZeXiShuD0AZIQcCtk8U3LF7NkXKVEBq2UowfUNfUKb/nJUoRl9TxI4aKkGAvyMyRuj9AqdcoUCyMuj/ySiMJ9h8BgPRZAdRCQF5QCDz5qVN+rxYUSpd6lMYyPCGUe8rSa8Nr1ItiQ5u2NGteuhAvQLKJ46ajZRZiWRNSbHCNk1JibN/nKUe2HmPAsmofTJI89OWBX/lakhskocok5bfwmFpQSKba9qoubB/iBwD5AaAUKQCoFgBWUwFAmJx4wieevOSBHc4Lkhtem0qxbbs59ZjqcJGKotUGuohO07crvEsQusEYylhhi70BgutpQorkX5rsXLYhAQjI4BAmjIljxbRl1ioC6aTFOz7a8FGh2YL0f1wnevMl68I2X7UA0Aj5ASD5+AEohGoAm58B0P7A+3zTur3Gt5dAPWm/IT3HHoVyi6wLBaA1VjdEkfwr6+rYhKAxksZEPucw0VAAhKEN/hzJEkLcQ+Ly4gleaJzYnJCaOLYwqld/z0z+SWN7/v+6+fBq8CqFehdEORGgaJ7A6zgmhz7AeAJ+oyusrq7ljBsk6+p7Xi4Y3mHJ9yoGlCS9yI0XrT18qQVgIRgAmPC/Afgcwntb0jw3P/GqgfEUfE/3GDbp9cy39hwSN0MPgFiGO0PB7KxvQ7LAZ4f+Lk2qwj63ufiL33DGNzGvpVC8oKbUjXqegG4SXSZWPXJjmdXy80d1Nz+Aju7vLQT1hOo2da0+AAOhGsBudam7U7GeoG22nEGWWC1ffd3+wgs0mdXftd03niC9PU/eiHsDC2Bd6j26O+Pq0iiJi+Nkl8UHnc9Yl/YcohaADH6L6j0wQV7wA/BD4HpfPLYAID8AuLus+Anp+X4sv0qx/Drr0o7dFYB3+lLi1/UG5HnCtOnNH9g8IZN9W9UdyqQr1eeIpq631dMnhXDWAdWbgB6ny65NdnjBnjmWdnPt9qitLoBzH6+dAUDbPyht5oPLdn3A6syZM2fOnDlz5syZM2fOnDn7/9tfYR5nkEYxuB8AAAAASUVORK5CYII=",
  "eff_burn": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAjUlEQVR42u2UPQqEMBCF3wHE2vtY+VfINlbbC17CzsJDeDIFbQR3D7DVk0iEnGAW4X0QJt33JpMEEEIIIYQQ4unEUXL8TezlDPamXTMDWPk6HTvNQjiRkzYA+Zv5Bthvi02Au/vCyT8D+R3ZAXz5UZieANeUratbfo3CNMB9B2qAJUBYBghfQbj0KT2SE+ziRr4FMcWcAAAAAElFTkSuQmCC",
  "eff_freeze": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAgklEQVR42mNgGAWjYBSMglEwCkbBKBgFo2CoAz4eidcDZjHU8v9IbLr6+j8Dg+d/EADRC16/+E83R0As8vzPwBDx/80HkAPi/jc+vk8fByB87/1/+c7/cMzAEDwQIRD1P68HZHnCfwYGX3o7AJIGzBJADvD5D0uMdM8FyHi0UBqSAAB6HUp3D7L8ogAAAABJRU5ErkJggg==",
  "eff_paralysis": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAhElEQVR42u2UuwmAQBBEpwAxtgtRMBDRSGzAimzDyHLswsBEuAYEgxE9FStYEebBcpvN7O8AIYQQQggh/k4YRO4z4Uucr9y0aiIGkfp3cAvNTJxCh3gOblyJEuzmycbAU30CjuyJFkTjc/sOFCBqEJUfha2Bewcy3417Gc2v4B36lH7JDvGPQUbBlEizAAAAAElFTkSuQmCC",
  "eff_poison": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAjUlEQVR42mNgGAWjYBSMglEwCkbBKBgFo2CoAz4eidcDZjHU8v9IbLr6+r85g+d/KwZfML3g9Yv/dHMEyCKQpU4MEf/T5i37784Q97/x8X36OADmewsG7/+FK7b/j2eoB9N2DMH0D4Hgntb//gyZYBoUFXR1ACwN2DIE/rdk8PkPS4x0zwXIeLRQGpIAAC4TRnxkNp4fAAAAAElFTkSuQmCC",
  "eff_seal": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAjElEQVR42mNgGAWjYBSMglEwCkbBKBgFo2CoAz4eidcDZjHU8v9IbLr6+r+Ursn/v79fgekFr1/8p5sjQBaBLJU3t/v/++fT/0rWzv8bH9+njwNgvv/x9Q4Y6/pFwdl0DwEFC4f/3z5f+a9k7fJfxsCcvg6ApYEvH87+l9Y3+w9LjHTPBch4tFAakgAAMKZS2QdaKXwAAAAASUVORK5CYII=",
  "eff_chaos": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAo0lEQVR42mNgGAWjgAwgIiKCFY86YNQBow4YdcCoA0YdMOqAUQcMiAP4eCReD4gDQBZDLf8PY9PNATCLjXWd/5vpu4HpBa9f/KebI0AWgSy1NPb9b2ce+v/Dy///Gx/fp48DYL430XP5b2sW8n/LlP//HS0j/5sbetE/BFr8/v+3t4j4b2MWCI4KujoAngYMPP6b6rn+hyVGuiZEdDzaYxqSAABxlmMu0QtggAAAAABJRU5ErkJggg==",
  "eff_shield": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAj0lEQVR42u3UQQrCMBCF4S6bSVoUFd15DlsLuuhGhIIX8Cre10P8pcVCTjBSeB+EZDdvhiRFISIiIiKydnU6ff9W+Fec7OzaNSG2RLth1rEEcQtQWkNtPYdqYBsfhND5BFi6L8OVXXpy3rw5Vi+S3b0ncOED7NMw71Mg1wDzFKyhn4pb63sH8leQL31KqzQCYf4+4OoPjZAAAAAASUVORK5CYII=",
  "eff_shield_deb": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAkklEQVR42u3UTQrDIBAF4BygdN37OGZIaYRaXdejtDfJzbLoJpBDvGBpwBNMCbwPRHdvHH+6joiIiIjo6M6ny/q34F84mrXpriHOQVXhvWBaF5gVUYOcE4zjDY8YEULA+zPbFLDvXntFjHc8S0HOCddhsO2AiOAFIKX8nXtV2wJqF+rZ+xruFftlNH8F7eCndEgbsWtMHKrMENQAAAAASUVORK5CYII=",
  "eff_sword": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAgUlEQVR42u2UOwqEMBRFzwKGqV2CW5HRykamEMFKcA/u1A1MPaXc+ZBAVvBEuAdC0t3zXl4CxhhjjDHGXJ37rXqdFpzCVZxDq1YD6tKeRcIEfqEDSMdbI6iNEsjVP0DzV2ADraD+jA48QQtoSlcRKpBnQHv9b3/oDJSvoFz+lC7JB0ZKPISurvmIAAAAAElFTkSuQmCC",
  "eff_sword_deb": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAlklEQVR42u3UTQrCMBAF4B5AXHufTDKNmFhLsrZX8SbezIUboWuX8iRgoScYKbwPAtm9mclP1xERERERbd1+d5j/FvwLx2pv2jXEOagqvBfc5xfMimhBzglSOgGfN3LOuD0fNgUs3WtQjOMF12lCrQXHGG0nICLIOaGUiuE8IKjaFtCm0M6+jz2CVyyX0fwVrBc/pU36AkXnSYiSvJJLAAAAAElFTkSuQmCC",
  "ico_atk_buff": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAArUlEQVR42u2WMQoCQRAE7wFi7KdMDX2DoalfMDX1C6amfsFURME7UEQU9MASF04aMRN7EaZhqWWTLphgpygikciXabc6VdZy1l2ySKTyTQ+lX2DbR+kX2A1Q+gXKIUq/QDVC6RfYj1H6BQ4TlH6B4xSlX+A0Q+kXOM9RWstT8WWB0iKRCq9Lnqe5v7/9XuC24hNtY3iNoC5pTr4f8V6TbSdIAhACZF/LYjOO/HUeCSfLlhTUAlYAAAAASUVORK5CYII=",
  "ico_def_buff": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAA+UlEQVR42u3WzwoBURQGcA8ga69mJyt5ANkoG9mcnaxkM3mAKRtW8gKsZGOL/InJELL45N5uF5nccu4o3a9+Nc09db/VnEkkXFxcXL5IKpleK7FepuC6hvJ6xn45LlO8QQ+ezlhLiALnMbQJRdNzbCVEgdMQOI3I3JC5wLEPHAZk7NhnLhB2gbBH5rrMBfY+sO+QOZ+5QOABQZvMecwFdk1ILfpMzvIW2NYhNeizuoXvwKYKrUbR5Iydr+GqDKlC0eSMlf0gSiyLwLJE793PirC6nESJRR5SgTT5zvpmFAXmWWg5Us+xrOXH1YxZBkpsl//sh8TF5W9zA9IZVe2Wit3uAAAAAElFTkSuQmCC",
  "ico_hp_buff": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABAUlEQVR42u2WsQrCMBCG+wDi7KO6OLkJgjjo0kUHEQRBEAddCuIi+CQ+xC8ULqSaJnfHVRFy8C/lv/++Jg1pUeTK9Q/V7w2evri+mFc0GNcHfIXCQz7yqoejuiMmCk95VRBcALdKDJ8c4HwDqTHMey7xsCHqgGMFUmi/LTxqAEtPO8D+AlJbY+q4cXPCjdsTSNqjpM6xAHDfgDanbl4fQJI0h3p1x7DcgSQGUPZGQ7hBJgCNfVxsQEqFSf28t5mtQGIBCPymAG7FLAEcxKQEqfU6Tnhs/g3GS5Aa13HgeSd/Ru+DYmDdQYzmCMl82ZPbMZyC9JXBHyvxSwDOdZwrF6deElOKCQa+ULMAAAAASUVORK5CYII=",
  "ico_mana_buff": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABAElEQVR42u2XOw6CQBBA5wDG2oNb2djamNhYGBMbCy1oLLSwMbGhsPEGzzAwBHATkM+ikUlewvKZebCTBUSGGOLXYzyaPCJ6Ky4biPAuoQUPYPyXQDrvZ8jiRUKL3MFIZW5fItCJhCXW5CHIM8aKmYCcYlqV0GQByDUhdN+pjhMB2bcgkbtrh4BTtCBQe0r0ohXILiGoljA9vgdZJyxq9oZekBGwJ1AlkZ6TEZBZzEcSdQRyT6mpwFvCCxhVmtAEGvWCc36PYOgYxLW//TWhrFBRrNOVcAsR2W0bd74ca4ElFPH2NuxdINeQczD8fpBYQ049zXuZQK9fxMN/wRBN4wV7PJu98BLxPgAAAABJRU5ErkJggg==",
  "ico_arrow_buff": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAApElEQVR42mNgGAWjYBRQCPh4JF4PqOX/nwT/HxBHgC1/GvUfhunuCLADniX9h+GBccCLwv/INH0tf1UJthSGYXz6OeB1w39sNF1DAWzx2wnwkBiYnPBu+v8BKwvADvgwf4Ad8GndADvg87YBdsCXvQPsgO9nBtgBP64MsAN+3h7A2vD36/8wPDCV0d9P/2F4YBzw79d/ZHrAmmMD2iwbBaNgyAMArFakFas6U8wAAAAASUVORK5CYII=",
  "kanji_fire": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABEElEQVR42mNgGAWjYBSQAfh4JF6D8IBZ/v9B9H8QHhBHgB1wK+w/DNPdEWAHXA36D8PIDoBFDU0dBXbAKa//MAyzDJc4VSxE9+H/o27/YRibGEycOr494ISwBMoG0TCMzKdJFIAt2Gr1H4ThDoHykcVoFu9gCzeY/QdhuAOgfJgYfVL+aiOEA1Yb/YdhumVDlNS+QPM/DA9MOTBL9T8ypqsjwA6YqvgfhNHZ9HNAtyRqAdQt+R9ZjPYOaBVFdUCr6H8Ypml2BFvWIIBhCUwchqleNoAtKOX4D8PYDEZXg08t6ZYXsPyHYXwGoqtF1kOWQ8AGZjH8B2FiDEFWjw2T7QhSNCLHPzoebcyOglGADQAA6tpZY0iXhBkAAAAASUVORK5CYII=",
  "kanji_water": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABCklEQVR42u1WMQrCQBD0AWLtbywtfYKlpU+ws/QJlpYBCytBwUIQFDvBIpWFoAh2liNLWDKsURNyZ0BuYcje3jIzuU1CarUQIUIUjEa9ea1U/PYAKjehqMxAfAcE1sRPTInI7gIoVFTr3k9HyNdnQMEGsupeZr84AQo2kFV3JhzFQBbsvtMRCNHkCHwC9zg9diEbH4A88Pbg8dxH+1RIcoY38eE2IZer5nbNuRcTgw0gYAGt877tcWagvwIE1oDWuIdrzgz0lq+kti65RWkTQtCdpyKc85p7LUqfhr1rQWeWEMtVc/vG8L72OBmLkLSnAOMdMZv51lvYRCsCFHlInX+oKv8pCRHir+IJz9rCKd3rJsoAAAAASUVORK5CYII=",
  "kanji_wind": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABMklEQVR42u1WLW8CURDkBxA0P6qyDokD01QiqlBUVaJwJEgSRJMqXF1R1NSTlPIVCBcIdJsVQ4bNO+jBO0C8TSa7O7cfc+9yB5lMsGDBPFgumx8qrrY8+l2K4mIicMeK2XYiQOoCsPR7MxAXvAvgZ6v+a/0pDMt5FaDD+uueKDhGzsKY934CH6t3UdiYwbx3Ad3oVRS8EBx4jr0uf4vaAmA5x8yB934CnWVLFDZmMJ/Kq9dc1AX+EFIT0Ji/CDzAOdekIqA+r+0du+YAcy4BZ4nS5udZRVywP0CoPcYlFlCdPgo8x+xtrav/ZAFP0/LubhG7OMTIbf9Jyx/Ghb1hmgNYarm464lFaENpdL8bpDFgj/lQbVzfv0VwXPy5ix3iqrU4+zVNMsB+La/2ly1YsJu3P6UDCKSurquUAAAAAElFTkSuQmCC",
  "kanji_earth": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABXUlEQVR42u1WMUvDQBROaWuT2KpNjPhHkzUd6qCrSwdxMx0SSApZWoeKCDrUgoMdUrCOFqmDc+CTuzM2FC0Y0xzCffDx3jvevfuOe3lEkgQEBP4jduqHr2kWfjgeJKTJRUQ8lhCPS4jvS3wEvN+UwVjhI+BtWMFiWMXiqoyN9sNqwyWcD7bwQnhZxXxAyOJchZBCs6CGWU8GszU8B59+IDP/a03GU+L3ZOQqgjDyFESugsiTMXXlpe8pmLqMbE3JvydIwYmj4rGrglmF+mk76arY6FxY7YHRWR2j821wGUjksLtOA7edRvGfYCLg+nQXhFxmQP+4if7JHmVhApJ3DtsawnYT4RGhhp/mRC7C0sX8lg7f1hDYGnxbp5b6LRazNZbDcvW/NSjZdGEZoDQP4JgGHGufxutu7Vgkj+xjudQ3DWQXYS4LrLvNd7lJnFlA+hmy5HL7aREQEPgNPgDvSEtit5AlkwAAAABJRU5ErkJggg==",
  "kanji_light": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABL0lEQVR42u2WUUvDMBSF9wPEZ///j5g4nC9TJviksIc9KfShD6LYNnFbm+6TNFnb1cYH17QMeuCQm/SGc3rJJZlMRowY8Q9cXly9aw4mjsUgJpoGmuzJQEbBvaIZezdRGMgl5AL2oqyCnnsVr4QiUDHFmEeYtS9QkR8DpbD6QLMeV/z0J04WggqpH7JiPQ3R37wfQCMWcCweQGaZWmYBXk3Uye4NUs1XdOy9BY3oGrZrytGyv97fraqW264oaNdcezo3UZrZvMDm+U9xnePFBN9PVSVs7MpzfT/RwLIyIB85zNvykMvuDBjB++N2lAt3BeQC5AP1PaeJi3nrnzoNJHMQtyDuuqmCW2jWei0jbiDRnHHI8dOeyZRfjDWvzb0RT/u5JV2Pk8GebiNGnA1+AEpTtvRMiJ31AAAAAElFTkSuQmCC",
  "kanji_dark": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAABJklEQVR42mNgGAWjYBRQCfDxSLweUMsPuv35P2COAFm82/nLfxAGsWniEJjB6IYji29zfPsfhqniCJghIHqV7b3/MIxPnGohADJkqfV1uKEgNgwjW4AsR3UHzLc8/x8bRg4BZDFsaihywBTTg/+xYWQHIIvBaFyYLEf0Ge/8j46RHQDjw2hcepD1keSADsNN/9Exsq+wyaOrhdEkW16ru/g/DKPz0eXwBTvZ6QGksVx7zn98GNkSbHIUJUaQ5kLNKf9BGJ2N7kOYHDZMUQikqbb9B2FiSkJkjKyPKkUwLrkE5br/IIzMRsY0raBAhkcrlv9Hx8jiNHeAv0zGfxhGjgJkMZpXxV7Sif9BGMZGF6NLewCEXSQi/6NjujZSqFL+j4JRMOIAAP7QrjCx3CByAAAAAElFTkSuQmCC",
  "cat_weapon": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAd0lEQVR42mNgGAWjYLACPh6J19TGJFnu4uLyn9qYaEfAHLBixQqq4KHvgBs3bpCNRx1ANwcgxzldHYCsZtq0aWA8chyALIduMc0cgB7X2Hw9vB2A7Ah8FtPMAciWjkwHjBbFA+KAAWsPDHiTbMAcMOCt4lEwogAAq55a78WZNhQAAAAASUVORK5CYII=",
  "cat_perk": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAb0lEQVR42mNgGAWjYLACPh6J19TGJFnu4uLyn9qYaEfAHLBixQqq4KHvgBs3bpCNRx1AdQegx++0adMwMM0dgMu3ow6guwOQ08DIdMCARAF6VsSV/Ya3A0brAro7YMDaAwPeJBswBwx4q3gUjCgAADfLT8HEn8FPAAAAAElFTkSuQmCC",
  "cat_spell": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAhklEQVR42mNgGAWjYLACPh6J19TGJFnu4uLyn9qYaEfAHLBixQqq4KHvgBs3bpCNae4AZJ+OHAfgshSXGFUcQMin6JYOXweQmh5oHgLYxKdNmzYMHQAyFGYwLsfA1NDEAdh8h8tSmpYDA+4AYiyla1E8MhwwYO2BAW+SDZgDBrxVPApGFAAAXbFK5+wDZawAAAAASUVORK5CYII=",
  "cat_gadget": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAi0lEQVR42mNgGAWjYLACPh6J19TGJFnu4uLyn9qYaEfAHLBixQqq4KHvgBs3bpCN6eYAZB8PbwegW4SLTVMHYGOD8LRp08B4eDoAWxzjcgCyI6juAHxxjeyQkecAZEtp4gBC+R1b/A9PByA7AtlSdIvpXhQPeGVEUwcMWHtgwJtkA+aAAW8Vj4IRBQDZyUZVGvJovAAAAABJRU5ErkJggg==",
  "cat_ability": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAa0lEQVR42mNgGAWjYLACPh6J19TGJFnu4uLyn9qYaEfAHLBixQqq4KHvgBs3bpCNRx1AEwcgx++0adPgmO4OQBYbWQ5AtpSQmlEHDO9EOODZcMAcMFoU090BA9YeGPAm2YA5YMBbxaNgRAEAlbNXWUy4MwsAAAAASUVORK5CYII=",
  "cat_signature": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAgklEQVR42mNgGAWjYLACPh6J19TGJFnu4uLyn9qYaEfAHLBixQqq4KHvgBs3bpCNaeoAkNy0adPAeNQBdHUAcgKDOQCXI4aPA7BlL2SLkB2C7BiqOQDdAnQfD38H4LOM7okQm0MGpBwYdcCAV0Z0c8CAtQcGvEk2YA4Y8FbxKBhRAADzYED9IC3n6wAAAABJRU5ErkJggg==",
  "cat_shield": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAcUlEQVR42mNgGAWjYLACPh6J19TGJFnu4uLyn9qYaEfAHLBixQqq4KHvgBs3bpCNRx1AdQegx++0adMwMM0dgMu3ow4YdQBdHICcE9Atp3s5gJwNB6QgGnAHjNYFdHPAgLUHBrxJNmAOGPBW8SgYUQAAbaVX+6iEWscAAAAASUVORK5CYII=",
  "cat_bow": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAcklEQVR42mNgGAWjYLACPh6J19TGJFnu4uLyn9qYaEfAHLBixQqq4KHvgBs3bpCNRx1AUwdMmzYNK6a5A/BZhq5++DkAn+V0SQPE+HrkOICYLEoTB5BSPgw/B4wWxQPigAFrDwx4k2zAHDDgreJRMKIAAD9oV2sorwvZAAAAAElFTkSuQmCC",
  "cat_wand": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAdklEQVR42mNgGAWjYLACPh6J19TGJFnu4uLyn9qYaEfAHLBixQqq4KHvgBs3bpCNRx1Acwcgq8GmnuYOmDZtGhjjUjdyHABzBF2jAGTpgCbCAXMALMgHJBsSa/HwdcBoUTwgDhiw9sCAN8kGzAED3ioeBSMKAADPVmA173t3HQAAAABJRU5ErkJggg==",
  "cat_mobility": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAc0lEQVR42mNgGAWjYLACPh6J19TGJFnu4uLyn9qYaEfAHLBixQqq4KHvgBs3bpCNRx1AVwdMmzYNjAfEAciJbmQ5ANliukUBzCL0/E63RDhoHICM6ZYN8Vk2MhwwWhQPiAMGrD0w4E2yAXPAgLeKR8GIAgC6j1mZv/JzAQAAAABJRU5ErkJggg==",
  "cat_healing": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAZklEQVR42mNgGAWjYLACPh6J19TGJFnu4uLyn9qYaEfAHLBixQqq4KHvgBs3bpCNRx1AUweA5KZNmwbGow6gmwPQsxjMAch41AGjiXDkOGC0KKabAwasPTDgTbIBc8CAt4pHwYgCAFotT8HrN3KGAAAAAElFTkSuQmCC",
  "cat_deployable": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAcUlEQVR42mNgGAWjYLACPh6J19TGJFnu4uLyn9qYaEfAHLBixQqq4KHvgBs3bpCNRx1AEwcgx++0adPgmO4OQBYbdQDdHICex5HTALa0MDwdgCvLjZwQGFAHjBbFA+KAAWsPDHiTbMAcMOCt4lEwogAAJJFKe+ECSs4AAAAASUVORK5CYII=",
  "cat_support": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAd0lEQVR42mNgGAWjYLACPh6J19TGJFnu4uLyn9qYaEfAHLBixQqq4KHvgBs3bpCNRx1AEwfgimu6OADdQmT2tGnTwHj4OwAbG2Y53UMA2dKR4wDkYKd7FKBbhsvi4e2A0aKY7g4YsPbAgDfJBswBA94qHgUjCgAAYH9IuT6bJ4EAAAAASUVORK5CYII=",
  "cat_debuff": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAdUlEQVR42mNgGAWjYLACPh6J19TGJFnu4uLyn9qYaEfAHLBixQqq4KHvgBs3bpCNRx1AEwfgimu6OABfiEybNg2MR44DYBbCLB2QEBh5DsAW9HRNA/gS4IAWRAPugNG6gKYOGLD2wIA3yQbMAQPeKh4FIwoAAIHyVgOfaEcAAAAAAElFTkSuQmCC",
  "cat_mana": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAc0lEQVR42mNgGAWjYLACPh6J19TGJFnu4uLyn9qYaEfAHLBixQqq4KHvgBs3bpCNRx1AUweA5KZNmwbGdHUANnFcjhieDhiNggF1AKEowaaeZiGAnAYGJAoGzAGjRTHdHTBg7YEBb5INmAMGvFU8CkYUAADz61k/tCmxqQAAAABJRU5ErkJggg==",
  "cat_fire": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAe0lEQVR42mNgGAWjYLACPh6J19TGJFnu4uLyn9qYaEfAHLBixQqq4KHvgBs3bpCNRx1ANwfgUkdzByAntpHnAEKW08wByOIDEgID6oBp06bBxUFsZHEYprkDsFmELDe8HYDLIrpFwcisCwasPTDgTbIBc8CAt4pHwYgCAJNdUuve5DJxAAAAAElFTkSuQmCC",
  "cat_water": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAcUlEQVR42mNgGAWjYLACPh6J19TGJFnu4uLyn9qYaEfAHLBixQqq4KHvgBs3bpCNRx0w/B1ASM3wdgAx0UMTByCLT5s2DYxHlgOwWYrLETRNAzCH0D0EBo0DRktCujlgwNoDA94kGzAHDHireBSMKAAA8gdfpRjfvtgAAAAASUVORK5CYII=",
  "cat_wind": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAcklEQVR42mNgGAWjYLACPh6J19TGJFnu4uLyn9qYaEfAHLBixQqq4KHvgBs3bpCNRx0w/B2ALdENbwfgsghdDV1CYNq0aQTFRx1ANQeADMWGYWqQxWiSCAfcAaMl4YA6YMDaAwPeJBswBwx4q3gUjCgAAAF+UhPKj02OAAAAAElFTkSuQmCC",
  "cat_earth": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAi0lEQVR42mNgGAWjYLACPh6J19TGJFnu4uLyn9qYaEfAHLBixQqq4KHvgBs3bpCNqe4AZJ+NXAfgYuNSTzMHIFuMzh5+DsBm+LRp07CqAYnT1AEgC5AtQQ+Z4ekAQmkA2VK6OQDd17hCZng5AN0yXBbT1AEDWhkNiAMGrD0w4E2yAXPAgLeKR8GIAgBQ/0c//dc5CQAAAABJRU5ErkJggg==",
  "cat_light": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAgElEQVR42mNgGAWjYLACPh6J19TGJFnu4uLyn9qYaEfAHLBixQqq4KHvgBs3bpCNaeIAXD4dGQ7AFyW41NM9DSDrGX4OIMZBNHEAcmKbNm0aGONyALLc8HEANsMHxAHEOGbkOABmGToe8IJo+DlgwNoDA94kGzAHDHireBSMKAAAmBlTjblMP4sAAAAASUVORK5CYII=",
  "cat_dark": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAAd0lEQVR42mNgGAWjYLACPh6J19TGJFnu4uLyn9qYaEfAHLBixQqq4KHvgBs3bpCNRx0w/Bwwbdo0FDYMwyxDVz98HIBsEbLFMDXoDqOLA2AWI8sNXwcgG4grDaA7ZLQcGHXA8HHAgLUHBrxJNmAOGPBW8SgYUQAAGzBN22S1EyUAAAAASUVORK5CYII=",
  "pow_fire": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAABIklEQVR42u2YwQ3CMAxFMwDqmRMnJmADJmCProUYgSEYgTNHhgiCkmJcJwGUuA76X/KFgPof/XabOAdBEARBEGRP3WJ55dWU+dPWeV7mIei/HQMwC8FN+3031HE1luk70TSAFJscgJk4UePUrL+sh6Kf9e5Rh82rZoOQGvZXAHWISVy4aWo8ROleYe0JQmFUIZoGEBu2EED1OEXzLlWiB97gNRo727AVAIpBROd7Li4hJvR7fI2sn3durKJ3AgDmACSzn04hapz1Q7XR+hcAdEKMF5ImDjUnmU6AVI0QAOYE4A+yCUjvknmXHloSlMobqiZA9Zc5esFQNAapmEi/Vd2l1QJQ3Q80DRA7eZOM5eJianP/DUAz56FNn5FCEARB5nUDXraVf4rMgpUAAAAASUVORK5CYII=",
  "pow_water": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAABJklEQVR42u2YsRHCMAxFPQBHzR4UDEHDAGxAQc0ejETLBBTQc8wQjoATWcgOcLYic//f/cpw0Uu+5MTOQRAEQRAE2dN0MrtyV1W821wabvMQwd2OAJiF4EUvjk3r5bm36SdRNYAUmyEAM3GihdNit83TAcD+5fWp82gQUsP+CqAOwePCi6aF+yg97Nc6EAKjClE1gNSwuQCKxymWd8nJHqAbnEZjDzVsCYBsELH5PhQXXxj9HV+j6253653zSQDAGoBU7KdTKJg+vB9Kjdb/ACATwl9Emji0CKnoJEjRCAFgRIC3jYyBUBgx79KmJUFpvKFqApR/mSMXnK8OrYMYpGIi/Ff1K60UgO73QM0A0ZM3Oq0SNnlq9y1ANeehVZ+RQhAEQeZ1B7NRN8ou69GyAAAAAElFTkSuQmCC",
  "pow_wind": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAABJ0lEQVR42u2YwQnCQBBFc8khEDwp2ItFeLUEjxbgxSJysAI7sRbBIiIGNnyG2axKdjIr/8NcXCX/mT+T7FYVRVEURVGUP63a7VNWUeabU9PLcg+B/3YMwC2ENH1+7Ifq+uNYru9E0QBabFIAbuKExtHsvb8OhZ/tbuuh6kM91mIQWsP+CmAOIeMiTaPxEKV3hbUAgjCmEEUDaA07F0D2OMXyrtVUDyC8SWOnGjYHwGwQsfmeikswht+Ta7i+ubRjzXonCOANQDP76RRC47Ifso3WvwDACREuok0cNKGZngLJGiECLAkgH2QSBGG0vGsPLQ3K5A3VEiD7yxxeMBTGYCom2m9Nd2m5AEz3A0UDxE7eNGOpuLja3H8DUMx5aNFnpBRFUZR7vQCk3Bj65Tc8tgAAAABJRU5ErkJggg==",
  "pow_earth": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAABJUlEQVR42u2YsQ3CMBBFPQBQI8agYABaNqCgRmIBNqBlHUZgDGqGABHJ4et0tgHFlzP6X7oGg/If+XeJHQJFURRFUZQ/zSbzu6ymzO+m4SHLPQT+2ykAtxDS9GW/7Op6XPfl+k40DaDFpgTgJk5oHM3eztuu8LPTKnS1Ce8aDUJr2F8BzCFkXKRpNB6j9Kq4FkEQxhSiaQCtYYcCqB6nVN61yvUAwps0dqlhawAMBpGa76W4RGP4PbmG64dF6GvQO0EAbwCa2U+nEBqX/VBttP4FAE6IeBFt4qAJzXQOpGqECDAmgHyQSRCE0fKuPbQ0KJM3VEuA6i9zeMFYGINcTLTfmu7SagGY7geaBkidvGnGSnFxtbn/BqCZ89Cmz0gpiqIo93oCQNWEiTiuWjoAAAAASUVORK5CYII=",
  "pow_light": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAABJ0lEQVR42u2YwQ3CMAxFMwBw5sYEjMCJZdiACZiABdiCEZiBGSpmCIKSyDVOAqhxHfS/9C8EhF/z7bZxDoIgCIIgyJ4Ws2XH3VTx573z3OYh6NVOAZiF4EX767p3t4k2vRNNA0ixKQGYiRMtnBbr/bY3+ex2Wj193LnoySCkhv0VQB3iLS68aFp4iNLDr7UAQmFUIZoGEBt2JIDqcUrmXXKmByi8SmMXG7YCwGgQyfleiEsobPA9tkbXL4d59Kg7AQBzANJ0+XAK0cJ5P1QbrX8BQCdE3Hph4gyiIcUlA1I1QgCYEoDfyDjIAEbIu3TTkqBUnlA1Aao/zNE/DKYxyMVE+q3qW1otANX3gaYBUidvUmGluJh6uf8GoJnz0KbPSCEIgiDzugM4BBb+Udp7SgAAAABJRU5ErkJggg==",
  "pow_dark": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAABK0lEQVR42u2YsQ3CMBBFMwCiZg6YgAkoGQGJXZiChoaShpqSARAtHTQMgAQikqOv0zkGFF/O6H/pGgzKf+TfJXZVURRFURRF+dNwMLrJKsr8fLp9ynIPgf92DMAthDR9WJ/rOu2uTbm+E0UDaLFJAbiJExpHs4/LvS78bLU81jUZb5rqDUJr2F8BzCFkXKRpNB6i9K6wFkAQxhSiaACtYbsCyB6nWN61ausBhDdp7FTD5gDoDCI231NxCcbwe3IN1xezfVOd3gkCeAPQzH46hdC47Idso/UvAHBChItoEwdNaKbbQLJGiAB9AsgHmQRBGC3v2kNLgzJ5Q7UEyP4yhxcMhTFoi4n2W9NdWi4A0/1A0QCxkzfNWCourjb33wAUcx5a9BkpRVEU5V4vpOh/FuBnUKcAAAAASUVORK5CYII=",
  "pow_super": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAABQElEQVR42u2YQQrCMBBFewBx7WG9gUtXXsONCKKgi4KIiuBCQRe2lqKIR6gYnTDGaWtrkyYwD/7KonntT0zjeQzDMAzDMPbRbLSuapwa/KAzTdRYL4HvdpqAtRLqoJPb/RWE1U/CaQGqNnkC1tQJDzyPYHQS6banMrVJUBO2rIBxia+6ZAFVQnUCESxjVMJpAXLCViSgvU5F+k6xmwUiWN7IxC4zYf8VqEzil/WdqstiGYlQn4PIM4DfW8lU+iRYwDqBjNUlT2o9P4ts/VAGvvc4CWRYQBXAK0Q/vIhQjPexDAza30QyqgiW0VohFqhTQP0jU0U+ZFDfQQTPHxCBFUqsUu/rjexQTQpo38zhH4TgGgwPsQiulVoR6q4b2ZXqEjD6PuC0QNrJGzWwvLpY9XJfRMCZ81Cnz0gZhmEY63kA8RPbtZc9SesAAAAASUVORK5CYII=",
  "arr_iron": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAA+ElEQVR42u2XMQ6DMBAEeUCUOgV/gcKv8kP8JL+Bkj6PcATSWSeHEIgSaTfalbaBZsfcnbmukyRJkiQAXS+3+57hw6eUitkUQqiGhqAD2CoRGoA27DRNT7Z3AvgVwDAMxRxjXO0BfGi4KXQWAHLi0ANY6MV936/2fQELYPVMCeCDj+NYbVDtxIE8/TMAkLcuHUBb721oHxRu5m81rAeA/z3eKxeK5eQVAM1WRQdwpmFhT14Nq4b9cJ+lAVhCzfNcFuecq+Eb1gd7BwB96j64f2bblQAEcGAJb0NbcOixeQSA5ietPXWK23bra1AF/xsAX06dJEnSN/QAVZHOrgiWs1gAAAAASUVORK5CYII=",
  "arr_steel": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAA80lEQVR42u2XwQ2DMBAEKSCK/EwDFqVQggvhzYca6DJFENnSoZNDSBwFaTfalfYDnx1zd/i6TpIkSZIAdL3c7keGD59SWs3LshT3fb8ZGoIOYK9EaADqsNM0PdneCeAsgBjjah6GodgD+NBwU6gVAHLi0ANY6OwQQrHvC1gAq2dKAB/cl5BB1RMH8vRbACD/unQAdb3XoX1QuJm/17AeAP56fFQuFMvJKwCarYoOoKVhYU9eDauG/XKfpQHIoeZ5XrPHcdwM37A+2DsA6FP3wf0zAQigYQmvQ8PP/E8BaC5pVHeco69BFfxvAHw5dZIkSb/QA9IqPIMUAkDpAAAAAElFTkSuQmCC",
  "arr_gold": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAABBklEQVR42u2XMQrCUBBEcwCx9iQexc7KY3gLsbXRE6QSj2AhlmpvIyIIHiDyIxuWb340ojAjMzBN0szb7O7PzzJJkiRJAlC30zs3GT78Lh8X5mI/L72aDCtDQ9AB1LUIDUAc9rqePtneCeBXAD7YZtEv7QF8aLgt1BYAcuPQA1jo4NHgYT8XsADWz5QAPriFDjaoeONAVr8NAOSpSweQ6ve6/Q6385sGluL3uKldKC4nKQCaWxUdQJuBha28BlYD++F9lgYghLpdDkXw6bitDD+wPtgrAOiq++D+2TKflRaAABIAFjA4Dm3BodfmOwA0P2lx1SlO27qvQRX8bwB8O2WSJEnf0B2WQiqf8i+iwwAAAABJRU5ErkJggg==",
  "arr_lightweight": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAA80lEQVR42u2XUQqDMBBEPUDpd08teBSPkO+cwf9A8QyWCCtLmqS1tDBTZmB+9GfeursxwyBJkiRJALpebvee4cOHEDazaZqmw9AQdAC1FqEBKMOmlJ5s7wTwKwAfLMa42wP40HBb6CwA5MahB7DQ2fM87/ZzAQtg/UwJ4INb6GyDKjcOZPXPAECeunQArX6v7Xe4nd8bWIrf4167UFxOWgA0tyo6gDMDC1t5DawG9sP7LA1ADrWu65a9LMth+IH1wV4BQFfdB/fPxnHcLQABNAAsYHYZ2oJDr813AGh+0sqqU5y2ta9BFfxvAHw7DZIkSd/QAzljhiPzkviRAAAAAElFTkSuQmCC",
  "arr_heavy": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAAA9klEQVR42u2XMQ6DMBAEeUCUOp8yb3BJRUuF5Jqv5hFEtnTo5BgSokTajXalbaDZOe7OuOskSZIkCUDXy+1+ZPjwwzCs5mVZivu+3wwNQQfQahEagDrsPM9PtncC+BWADzaOY7EH8KHhttBZAMiNQw9gobNjjMV+LmABrJ8pAXxwC51tUPXGgaz+GQDIU5cOYK/fW/sdbucfDSzF7/FRu1BcTvYAaG5VdABnBha28hpYDeyH91kagBwqpbRmT9O0GX5gfbBXANBV98H9sxBCsQAEsANgAbPr0BYcem2+A0Dzk1ZXneK0bX0NquB/A+DbqZMkSfqGHjmrkcTbfcoXAAAAAElFTkSuQmCC",
  "arr_elem": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAYAAABXAvmHAAABB0lEQVR42u2XMQrCUBBEcwCx9n52egYbPYS1egQrSxsFwUYsBAsLS8FGsI38DxuWbxKNKMzIDEyTNPM2u/vzs0ySJEmSANRudS51hg9/Woxyc36YRq8n/cLQEHQAZS1CA5CGvW3HT7Z3AvgVgA+2X/aiPYAPDbeFmgJAbhx6AAsdPBx0o/1cwAJYP1MC+OAWOtig0o0DWf0mAJCnLh1AVb+X7Xe4nV83sBS/x3XtQnE5qQKguVXRATQZWNjKa2A1sB/eZ2kAQqj7eZcHX4+bwvAD64O9AoCuug/un63ms2gBCKACwAIGp6EtOPTafAeA5ictrTrFaVv2NaiC/w2Ab6dMkiTpG3oASvhXKX1vEJIAAAAASUVORK5CYII=",
  "hud_heart": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAAGElEQVR42u3BAQ0AAADCoPdP7ewBFAAANwkYAAEY02pdAAAAAElFTkSuQmCC",
  "hud_absorb": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAAGElEQVR42u3BAQ0AAADCoPdP7ewBFAAANwkYAAEY02pdAAAAAElFTkSuQmCC",
  "hud_armor": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABgAAAAYCAYAAADgdz34AAAAGElEQVR42u3BAQ0AAADCoPdP7ewBFAAANwkYAAEY02pdAAAAAElFTkSuQmCC",
  "hud_ult": "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABwAAAAcCAYAAAByDd+UAAAA7ElEQVR42u2UMQ/BUBSFn13MfofZ3zE1QXQyGPE3RBg7dMBGIkK61EJDSiJRg7Z+w5H35MrTyXKfBCc5y1u+3HvPeUL89TMC8GIhRM4YsJAvJtLsQAKVRAXSrGACLewAXidEOk1xHMRPMNuEEjCxA2U2mH7D7Eq/JzTZexoB6iktC8tMSik0fu+soATmqUQjwLK1g9cNcZuliNwEh37ME57shFQL1rQa/WmMpzRyE2WCkeUbG5DWOa6vsR1e+O8nAY7lY1R71IINSjC36mHe3GDV3qtanJwrby30KaVZV6qHRq8FW2g+8nn/9Y7uXikBN88Osb0AAAAASUVORK5CYII="
};

__exports.PACK_ASSETS = PACK_ASSETS;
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
    id: 'bedrock_wall', name: '基岩城牆 Bedrock Wall', sprite: 'bld_bedrock_wall',
    hp: 2500, solid: true, bossHits: 5,
    cost: { stone: 24, iron: 12, crystal_earth: 2 },
    desc: '【極限重裝防線】超硬基岩構築的終極城牆！首領彈幕、光束或近戰需命中 5 次才可將其摧毀！'
  },
  {
    id: 'arrow_turret', name: '物理箭塔 Arrow Turret', sprite: 'bld_arrow_turret',
    hp: 260, solid: true, range: 360, fireRate: 0.45, dmg: 5.5,
    cost: { wood: 12, stone: 10, iron: 3 },
    desc: '自動鎖定並高速射擊附近怪物，提供穩定物理火力支援。'
  },
  {
    id: 'tower_water', name: '寒冰水晶塔 Aqua Tower', sprite: 'bld_tower_water',
    hp: 280, solid: true, range: 380, fireRate: 0.55, dmg: 4.2, element: 'water', em: 5.0,
    cost: { stone: 10, iron: 4, crystal_water: 4 },
    desc: '發射寒冰光束削減怪物水韌性並掛上「冰凍」，完美搭配風塔或風武器觸發【導電】！'
  },
  {
    id: 'tower_wind', name: '疾風水晶塔 Wind Tower', sprite: 'bld_tower_wind',
    hp: 280, solid: true, range: 390, fireRate: 0.48, dmg: 4.0, element: 'wind', em: 5.0,
    cost: { stone: 10, iron: 4, crystal_wind: 4 },
    desc: '發射風刃削減怪物風韌性，對已「冰凍」怪群自動引爆全場連鎖閃電【導電】！'
  },
  {
    id: 'tower_fire', name: '烈焰水晶塔 Fire Tower', sprite: 'bld_tower_fire',
    hp: 280, solid: true, range: 370, fireRate: 0.58, dmg: 5.0, element: 'fire', em: 5.0,
    cost: { stone: 10, iron: 4, crystal_fire: 4 },
    desc: '發射火球削減火韌性，可與水/風/土協同引爆【蒸發】、【裂變】或【衰敗】！'
  },
  {
    id: 'tower_earth', name: '大地水晶塔 Earth Tower', sprite: 'bld_tower_earth',
    hp: 300, solid: true, range: 360, fireRate: 0.60, dmg: 4.5, element: 'earth', em: 5.0,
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
    id: 'tree_cutter', name: '自動伐木機 Tree Cutter', sprite: 'bld_tree_cutter',
    hp: 260, solid: true, harvestInterval: 5.0,
    cost: { wood: 8, stone: 6, iron: 2 },
    desc: '【自動採集】每 5 秒自動鋸木並為隊伍共享倉庫產出 +3 木材，輕鬆維持前線建設與藥水補給。'
  },
  {
    id: 'stone_miner', name: '自動採石機 Stone Miner', sprite: 'bld_stone_miner',
    hp: 300, solid: true, harvestInterval: 5.0,
    cost: { wood: 6, stone: 10, iron: 4 },
    desc: '【自動採集】每 5 秒自動鑿岩並為隊伍共享倉庫產出 +3 石礦（45% 機率額外獲得 +1 鐵礦）。'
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
    id: 'craft_potion_hp', type: 'consumable', name: '濃縮生命藥劑 (+45 HP)', icon: 'gdg_large_hp',
    requiresForge: false, cost: { wood: 3, bone: 2 },
    effect: 'heal_45', desc: '立即為自身回復 45 點生命值。'
  },
  {
    id: 'craft_potion_elix', type: 'consumable', name: '魔晶充能飲 (回滿Mana/耐力 +10能量)', icon: 'gdg_crystal_pot',
    requiresForge: false, cost: { stone: 3, crystal_water: 1 },
    effect: 'mana_ult', desc: '立即回滿 Mana 與耐力，並增加 +10 點終極技能能量。'
  },
  {
    id: 'craft_repair_kit', type: 'consumable', name: '陣地修復工具包 (建築回滿耐久)', icon: 'bld_forge',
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
// Complete Original Devas Arsenal — 100% Fixed Stats, Zero RNG Affixes + Authentic Devas-Resource-Pack 3D Baked Sprites.
// Every passive / active below is transcribed from lore/zh_tw.json + lore/en_us.json
// (numbers cross-checked with devas_complete_feature_guide.md §5). All original [Shift] skills -> [E],
// all original [Double Shift] skills -> [雙擊 E]. 1 block = 64 px. Arrow speed: 1 m/s = 140 px/s.

const { MELEE_DMG_MULT, BOW_LT_FACTOR, MAGIC_DMG_MULT } = __require("./constants.js");

const BLOCK = 64;
const MS_TO_PX = 140;

// Unarmed Fist fallback when 0 Main Weapons are equipped (1 DMG, 0 Cost!)
const FIST_WEAPON = {
  id: 'fist', code: 0, name: '徒手拳擊', en: 'Fist',
  category: 'melee', subtype: 'fist', cost: 0, rarity: 'common', sprite: 'wpn_fist',
  stats: { dmg: 1.0, atkSpd: 0.5, range: 84, weight: 60 },
  lore: '赤手空拳，1 點基礎傷害，不佔用任何裝備 Cost。',
  abilities: [
    { trigger: '被動', name: '無拘鐵拳 Unarmed', desc: '未裝備任何主武器時自動使用徒手拳擊（1.0 DMG，0 Cost），可將全部 20 Cost 投入盾牌、法術、能力物品與 Perk！' }
  ]
};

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
    trigger: '按住/自動蓄力', name: '蓄力射擊',
    desc: '蓄力至拉弓時間（⌚LT）滿額射出箭矢；未滿蓄力時射出按比例削弱的短程雷射箭。'
  },
  bow_hitscan: {
    trigger: '按住/自動射擊', name: '雷射弩模式',
    desc: '永遠射出即中雷射箭，射程 = 箭速×3 格 + 額外射程。'
  },
  magic_beam: {
    trigger: '左鍵/自動', name: '技能：魔法光束 Magic Beam',
    desc: '射出貫穿魔法光束，對光束路徑上的所有敵人造成傷害。'
  }
};

const S = (trigger, name, desc) => ({ trigger, name, desc });

const WEAPONS = [
  // ===================== COMMON STARTERS =====================
  {
    id: 'broken_odachi', code: 4010, name: '破損的大太刀', en: 'Broken Odachi',
    category: 'melee', subtype: 'odachi', cost: 1, rarity: 'common', sprite: 'wpn_broken_odachi', starter: true,
    stats: { dmg: 3.0, atkSpd: 0.75, range: 110, weight: 200 },
    lore: '曾被劍術高手用過。', abilities: []
  },
  {
    id: 'archers_bow', code: 7010, name: '射手之弓', en: "Archer's Bow",
    category: 'bow', subtype: 'longbow', cost: 1, rarity: 'common', sprite: 'wpn_archers_bow', starter: true,
    stats: { pow: 5.6, loadTime: 1.4, projSpd: 3.0 * MS_TO_PX, range: 640, weight: 160 },
    lore: '一把好老弓。', abilities: []
  },
  {
    id: 'scholar_wand', code: 8010, name: '巫師法杖', en: 'Scholar Wand',
    category: 'wand', subtype: 'beam', cost: 1, rarity: 'common', sprite: 'wpn_scholar_wand', starter: true,
    stats: { magicDmg: 2.5, baseMana: 1500, atkSpd: 0.6, manaCost: 1000, range: 520 },
    lore: '幼兒玩具。', abilities: []
  },

  // ===================== MELEE: SPECIAL =====================
  {
    id: 'baseball_bat', code: 1030, name: '棒球棍', en: 'Baseball Bat',
    category: 'melee', subtype: 'special', cost: 2, rarity: 'uncommon', sprite: 'wpn_baseball_bat',
    stats: { dmg: 4.0, atkSpd: 0.7, range: 104, weight: 250, knockback: 2.4 },
    lore: '電子遊戲中的經典近戰武器。',
    abilities: [S('被動', '擊退 II', '內建擊退 II 附魔。')]
  },
  {
    id: 'iron_sword', code: 1010, name: '鐵劍', en: 'Iron Sword',
    category: 'melee', subtype: 'special', cost: 3, rarity: 'rare', sprite: 'wpn_iron_sword',
    stats: { dmg: 5.0, atkSpd: 0.7, range: 108, weight: 200 },
    lore: '由技術精湛的鐵匠製作。', abilities: []
  },
  {
    id: 'diamond_sword', code: 1020, name: '鑽石劍', en: 'Diamond Sword',
    category: 'melee', subtype: 'special', cost: 5, rarity: 'epic', sprite: 'wpn_diamond_sword',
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
    category: 'melee', subtype: 'special', cost: 11, rarity: 'legendary', sprite: 'wpn_pegasus', sweep: true,
    stats: { dmg: 8.0, atkSpd: 0.7, range: 112, weight: 260 },
    activeE: { name: '騎士戰馬', cd: 10.0, manaCost: 6000, staminaCost: 2000, toggle: true },
    lore: '精準，一擊破敵。',
    abilities: [
      S('[E]（隱藏技能・源碼）', '騎士戰馬 Knight Horse', '消耗 6000 Mana + 2000 Stamina（冷卻 10 秒）召喚可騎乘戰馬；騎乘時依速度最高 +200% 武器傷害、+2.0 攻擊距離、+10.0 光屬性 EM。再按 [E] 下馬。')
    ]
  },
  {
    id: 'kazeyaiba', code: 1060, name: '風焰旋刃', en: 'Kazeyaiba',
    category: 'melee', subtype: 'hybrid_bow', cost: 12, rarity: 'legendary', sprite: 'wpn_kazeyaiba', sweep: true,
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
    category: 'melee', subtype: 'special', cost: 12, rarity: 'legendary', sprite: 'wpn_soul_scythe',
    stats: { dmg: 5.0, atkSpd: 0.8, range: 116, spd: 10, em_light: 5.0, weight: 280 },
    lore: '吞噬靈魂，將其化作鐮刀的一部分。',
    abilities: [
      S('被動', '聚魂者 Divine Soul', '每次擊殺都會增加 0.1 點基礎 DMG（最多 1000 級，✪ 等級顯示）。達 5 級起追加 7.0 暗屬性 EM，不再扣除最大 HP！倒地後重置。'),
      S('被動', '嗜魂者 Soul Seeker', '當自身血量低於 30% 時，增加 15 DEF 及 1 DMG。')
    ]
  },

  // ===================== MELEE: DAGGERS =====================
  {
    id: 'torrent_dagger', code: 2030, name: '激流', en: 'Torrent Dagger',
    category: 'melee', subtype: 'dagger', offhandCapable: true, cost: 6, rarity: 'epic', sprite: 'wpn_torrent_dagger',
    stats: { dmg: 4.0, atkSpd: 0.5, range: 92, em_water: 5.0, weight: 120 },
    offhandStats: { dmg: 1.2, spd: 10 },
    activeE: { name: '水流衝刺', cd: 0.6, staminaCost: 4000, dashBlocks: 4 },
    lore: '在激流中前進。',
    abilities: [S('[E]', '水流衝刺 Aqua Dash', '控制水流，使玩家向前衝刺。（消耗 4000 Stamina）')]
  },
  {
    id: 'jormungandr_scale', code: 2050, name: '耶夢加得的鱗片', en: "Jörmungandr's Scale",
    category: 'melee', subtype: 'dagger', offhandCapable: true, cost: 7, rarity: 'epic', sprite: 'wpn_jorm_scale',
    stats: { dmg: 3.5, atkSpd: 0.5, range: 92, em_earth: 2.0, em_dark: 2.0, weight: 120 },
    offhandStats: { dmg: 2.4 },
    lore: '終焉之時已至...',
    abilities: [S('被動', '莫比烏斯環 Mobius Ring', '不持盾時增加 10 DEF、10 HP、3000 Base Mana 及 2000 Stamina。')]
  },
  {
    id: 'vampire_tooth', code: 2020, name: '吸血鬼之牙', en: 'Vampire Tooth',
    category: 'melee', subtype: 'dagger', offhandCapable: true, cost: 8, rarity: 'epic', sprite: 'wpn_vampire_tooth',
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
    category: 'melee', subtype: 'dagger', offhandCapable: true, cost: 8, rarity: 'epic', sprite: 'wpn_pyreblood',
    stats: { dmg: 5.0, atkSpd: 0.5, range: 94, em_fire: 3.0, weight: 130 },
    offhandStats: {},
    activeE: { name: '致那奸詐的', cd: 0.8, staminaCost: 500, selfTrueDmg: 25 },
    lore: '業火，於血中沸騰。',
    abilities: [S('[E]', '致那奸詐的 Unto the Treacherous', '給予自身 25 真實 DMG，並向前飛躍，對着陸點半徑 4 格範圍內的所有敵人與生物造成 20 DMG 及 10 火屬性 EM。（消耗 500 Stamina）')]
  },
  {
    id: 'dark_knife', code: 2010, name: '黑刃', en: 'Dark Knife',
    category: 'melee', subtype: 'dagger', offhandCapable: true, cost: 9, rarity: 'epic', sprite: 'wpn_dark_knife',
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
    category: 'melee', subtype: 'dagger', offhandCapable: true, cost: 11, rarity: 'legendary', sprite: 'wpn_jorm_tooth',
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
    category: 'melee', subtype: 'longsword', cost: 6, rarity: 'epic', sprite: 'wpn_blaze_sword',
    stats: { dmg: 7.5, atkSpd: 0.8, range: 112, em_fire: 3.0, weight: 260 },
    lore: '由上乘的烈焰粉所製作。', abilities: []
  },
  {
    id: 'leaf_steel_sword', code: 3030, name: '鋼葉劍', en: 'Leaf Steel Sword',
    category: 'melee', subtype: 'longsword', cost: 8, rarity: 'epic', sprite: 'wpn_leaf_sword',
    stats: { dmg: 7.5, atkSpd: 0.8, range: 112, em_earth: 5.0, aff_wind: 15, weight: 250 },
    lore: '用富含土系元素的鋼鐵製成。',
    abilities: [S('被動', '大自然的欣賜 Bounty From Earth', '當你的最大 HP 低於 110 時，增加 30% 受治療量。')]
  },
  {
    id: 'jurisdiction_of_selene', code: 3020, name: '塞勒涅的權能', en: 'Jurisdiction of Selene',
    category: 'melee', subtype: 'longsword', cost: 12, rarity: 'legendary', sprite: 'wpn_selene',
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
    category: 'melee', subtype: 'longsword', cost: 14, rarity: 'legendary', sprite: 'wpn_excalibur',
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
    category: 'melee', subtype: 'odachi', cost: 3, rarity: 'uncommon', sprite: 'wpn_wooden_odachi',
    stats: { dmg: 4.0, atkSpd: 0.75, range: 110, spd: 15, weight: 180 },
    lore: '使用優質原木打造。', abilities: []
  },
  {
    id: 'ice_odachi', code: 4030, name: '寒冰大太刀', en: 'Ice Odachi',
    category: 'melee', subtype: 'odachi', cost: 4, rarity: 'rare', sprite: 'wpn_ice_odachi',
    stats: { dmg: 3.0, atkSpd: 0.75, range: 110, em_water: 4.0, weight: 220 },
    lore: 'Let it go!!!', abilities: []
  },
  {
    id: 'poison_odachi', code: 4040, name: '劇毒大太刀', en: 'Poison Odachi',
    category: 'melee', subtype: 'odachi', cost: 5, rarity: 'epic', sprite: 'wpn_poison_odachi',
    stats: { dmg: 4.0, atkSpd: 0.75, range: 110, em_earth: 4.0, weight: 240 },
    proc: { chance: 0.2, effect: 'poison', duration: 3.0, pctMaxHpPerSec: 7 },
    lore: '蛇蠍之噬。',
    abilities: [S('被動', '劇毒大太刀', '有 20% 的機率造成 3 秒的劇毒效果（7% HP/秒，以 100 HP 基準換算上限 7/秒）。')]
  },
  {
    id: 'fire_odachi', code: 4050, name: '烈焰大太刀', en: 'Fire Odachi',
    category: 'melee', subtype: 'odachi', cost: 5, rarity: 'epic', sprite: 'wpn_fire_odachi',
    stats: { dmg: 4.0, atkSpd: 0.75, range: 110, em_fire: 4.0, weight: 800 },
    proc: { chance: 0.2, effect: 'burn', duration: 4.0, dmgPerSec: 6 },
    lore: '開闢道路。',
    abilities: [S('被動', '烈焰大太刀', '有 20% 的機率造成 4 秒的燃燒效果（6 HP/秒）。')]
  },
  {
    id: 'iron_odachi', code: 4060, name: '鐵大太刀', en: 'Iron Odachi',
    category: 'melee', subtype: 'odachi', cost: 6, rarity: 'epic', sprite: 'wpn_iron_odachi',
    stats: { dmg: 7.0, atkSpd: 0.75, range: 110, stamina: 3000, weight: 280 },
    lore: '身經百戰。', abilities: []
  },
  {
    id: 'electric_odachi', code: 4070, name: '閃電大太刀', en: 'Electric Odachi',
    category: 'melee', subtype: 'odachi', cost: 6, rarity: 'epic', sprite: 'wpn_electric_odachi',
    stats: { dmg: 4.0, atkSpd: 0.75, range: 110, spd: 15, em_wind: 4.0, weight: 220 },
    lore: '我是來勢洶洶的風暴！', abilities: []
  },
  {
    id: 'muramasa', code: 4080, name: '妖刀村正', en: 'Demon Blade Muramasa',
    category: 'melee', subtype: 'odachi', cost: 13, rarity: 'legendary', sprite: 'wpn_muramasa',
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
    category: 'melee', subtype: 'greatsword', cost: 8, rarity: 'epic', sprite: 'wpn_giant_sword',
    stats: { dmg: 6.0, atkSpd: 1.0, range: 120, weight: 450 },
    lore: '由暮光之神所鍛造的劍。',
    abilities: [S('被動', '防禦是最好的攻擊 Defense is the Best Offense', '每 40 DEF 將增加 1 DMG。')]
  },
  {
    id: 'an_utu', code: 5020, name: '安烏圖的顯現', en: 'Manifestation of An-Utu',
    category: 'melee', subtype: 'greatsword', cost: 13, rarity: 'legendary', sprite: 'wpn_an_utu',
    stats: { dmg: 2.0, atkSpd: 1.0, range: 120, hpPct: 50, em_fire: 3.0, weight: 480 },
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
    category: 'shield', subtype: 'shield', offhandCapable: true, cost: 1, rarity: 'uncommon', sprite: 'shd_wooden',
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
    category: 'shield', subtype: 'shield', offhandCapable: true, cost: 4, rarity: 'rare', sprite: 'shd_bone',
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
    category: 'shield', subtype: 'shield', offhandCapable: true, cost: 6, rarity: 'epic', sprite: 'shd_rattan',
    stats: { dmg: 1.0, hp: 50, aff_fire: -15, aff_water: 25, aff_wind: 25, atkSpd: 0.7, range: 84 },
    offhandStats: { hp: 50, aff_fire: -15, aff_water: 10, aff_wind: 10 },
    lore: '完美的燃料。', abilities: []
  },
  {
    id: 'bedrock_shield', code: 6070, name: '基岩盾', en: 'Bedrock Shield',
    category: 'shield', subtype: 'shield', offhandCapable: true, cost: 7, rarity: 'epic', sprite: 'shd_bedrock',
    stats: { dmg: 5.0, hp: 20, def: 65, spd: -25, knockback: 1.6, atkSpd: 0.8, range: 86 },
    offhandStats: { hp: 20, def: 55 },
    lore: '噢！太堅硬了！',
    abilities: [S('被動', '擊退 I', '主手持有時內建擊退 I。')]
  },
  {
    id: 'bladed_shield', code: 6080, name: '盾刃', en: 'Bladed Shield',
    category: 'shield', subtype: 'shield', offhandCapable: true, cost: 8, rarity: 'epic', sprite: 'shd_bladed_fire', elementColorName: true,
    stats: { dmg: 6.0, atkSpd: 0.75, range: 92 },
    offhandStats: {},
    activeE: { name: '元素抗性', cd: 0.3 },
    lore: '受到元素精靈的加護。',
    abilities: [
      S('被動', '當前元素', '主手：6 DMG、5.0 當前元素 EM、+15 當前元素 AFF；副手：+5 當前元素 AFF。'),
      S('[E]', '元素抗性 Elemental Resistance', '切換火、水、風、土四種屬性（3D 盾刃模型顏色、EM 與 AFF 同步切換）。')
    ]
  },
  {
    id: 'mega_shield', code: 6040, name: '巨盾', en: 'Mega Shield',
    category: 'shield', subtype: 'shield', offhandCapable: true, cost: 9, rarity: 'epic', sprite: 'shd_mega',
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
    category: 'bow', subtype: 'longbow', cost: 5, rarity: 'rare', sprite: 'wpn_great_bow',
    stats: { pow: 7.0, loadTime: 1.0, projSpd: 5.0 * MS_TO_PX, range: 700, weight: 180 },
    lore: '值得信賴的弓。', abilities: []
  },
  {
    id: 'heavy_bow', code: 7030, name: '重型弓', en: 'Heavy Bow',
    category: 'bow', subtype: 'longbow', cost: 5, rarity: 'rare', sprite: 'wpn_heavy_bow',
    stats: { pow: 11.2, loadTime: 1.6, projSpd: 4.0 * MS_TO_PX, range: 700, spd: -10, weight: 260 },
    lore: '請小心使用。', abilities: []
  },
  {
    id: 'quick_charge_crossbow', code: 7040, name: '速射弩', en: 'Quick Charge Crossbow',
    category: 'bow', subtype: 'shortbow', cost: 9, rarity: 'epic', sprite: 'wpn_crossbow', hitscan: true,
    stats: { pow: 4.75, loadTime: 0.5, bowVelocity: 3.0, projSpd: 2600, range: 3.0 * 3 * BLOCK, spd: 10, weight: 120 },
    lore: '跑啊那裏有盾啊啊啊啊',
    abilities: [S('被動', '雷射模式（源碼）', '即中雷射箭；手持 +10% 速度。')]
  },
  {
    id: 'nightmare', code: 7050, name: '夢魘', en: 'Nightmare',
    category: 'bow', subtype: 'longbow', cost: 9, rarity: 'epic', sprite: 'wpn_nightmare',
    stats: { pow: 7.7, loadTime: 1.1, projSpd: 4.0 * MS_TO_PX, range: 720, weight: 200 },
    lore: '融入漆黑之中，化作夢魘。',
    abilities: [
      S('被動', '突發驚嚇 Jumpscare', '當你拉弓超過 1.5×攻速基準 時，獲得 200% ALL 🏹EM，箭矢獲得 +3 POW，並以 7 m/s 行進。'),
      S('被動', '完全蓄力 Full Charge', '當你的弓拉滿時，你將會獲得 1.8 POW <+7.0 暗屬性 EM>。')
    ]
  },
  {
    id: 'hurricane_bow', code: 7060, name: '颶風弓', en: 'Hurricane Bow',
    category: 'bow', subtype: 'longbow', offhandCapable: true, cost: 13, rarity: 'legendary', sprite: 'wpn_hurricane_bow',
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
    category: 'bow', subtype: 'longbow', cost: 20, rarity: 'mythic', sprite: 'wpn_destroyer',
    stats: { pow: 120.0, loadTime: 2.0, projSpd: 10.0 * MS_TO_PX, range: 900, weight: 320, allEm: -100 },
    lore: '自魔物殘骸所鑄造的毀滅之弓，因其威能而被施加禁錮。',
    abilities: [
      S('被動', '被封印的神話 Sealed Mythic Bow', '毀滅者將會固定擁有 120 POW、2.0 秒基準拉弓、0 🏹STR，並且你的箭矢會以 10 m/s 的固定速度行進。只有拉滿毀滅者時，玩家才可造成傷害。'),
      S('被動', '咒縛蝕啃 Seal Devour', '在戰鬥狀態時，「被封印的神話」將不再生效。毀滅者的⌚拉弓時間將減半，POW 將被減少 80%（24 POW），而箭矢飛行速度會被減少 3 m/s。'),
      S('被動', '咒縛移轉 Seal Inheritance', '在戰鬥狀態時，你會被附加封印效果（-40% 最大 HP）。')
    ]
  },

  // ===================== WANDS & STAVES =====================
  ...[
    ['ignis_wand', 8011, '真紅巫師法杖', 'Ignis Scholar Wand', 'fire', '#FF4D36', 'wpn_ignis_wand', '加上一抹魔法火焰...'],
    ['aqua_wand', 8012, '蒼青巫師法杖', 'Aqua Scholar Wand', 'water', '#36D6FF', 'wpn_aqua_wand', '控制流動的能力...'],
    ['ventus_wand', 8013, '龍捲巫師法杖', 'Ventus Scholar Wand', 'wind', '#55FF66', 'wpn_ventus_wand', '隨風飄蕩...'],
    ['terra_wand', 8014, '土曜巫師法杖', 'Terra Scholar Wand', 'earth', '#BA6630', 'wpn_terra_wand', '借助森林與大地之力...'],
    ['lux_wand', 8015, '銀光巫師法杖', 'Lux Scholar Wand', 'light', '#FFF570', 'wpn_lux_wand', '與榮光和正義同行...'],
    ['tenebris_wand', 8016, '幽影巫師法杖', 'Tenebris Scholar Wand', 'dark', '#9B4DFF', 'wpn_tenebris_wand', '以惡念施於惡魔...']
  ].map(([id, code, name, en, el, col, spr, lore]) => ({
    id, code, name, en, category: 'wand', subtype: 'beam', cost: 3, rarity: 'rare', nameColor: col, sprite: spr,
    stats: { magicDmg: 3.5, baseMana: 1500, [`em_${el}`]: 4.0, atkSpd: 0.6, manaCost: 1000, range: 520 },
    lore, abilities: [S('左鍵/自動', '技能：元素魔法光束', `射出${name.slice(0, 2)}屬性貫穿光束，對直線路徑上所有敵人造成傷害並施加 4.0 對應元素 EM。消耗 1000 Mana。`)]
  })),
  {
    id: 'rainbow_wand', code: 8020, name: '彩虹法杖', en: 'Rainbow Wand',
    category: 'wand', subtype: 'beam', cost: 7, rarity: 'epic', sprite: 'wpn_rainbow_wand',
    stats: { magicDmg: 7.5, baseMana: 2500, atkSpd: 0.6, manaCost: 1500, range: 540,
      em_fire: 1.0, em_water: 1.0, em_wind: 1.0, em_earth: 1.0, em_light: 1.0, em_dark: 1.0 },
    lore: '天翻地覆。',
    abilities: [S('左鍵/自動', '技能：魔法光束', '射出貫穿全場直線路徑所有敵人的彩虹光束，同時施加全 6 種元素（各 1.0 EM）。消耗 1500 Mana。')]
  },
  ...[
    ['healing_wand', 8040, '回復法杖', 'Healing Wand', 2, 'uncommon', 'wpn_healing_wand', 2.5, 500, 5.0, 750, 1.5],
    ['healing_staff', 8041, '回復魔杖', 'Healing Staff', 4, 'rare', 'wpn_healing_staff', 2.5, 500, 7.5, 1000, 3.0],
    ['healing_scepter', 8042, '回復權杖', 'Healing Scepter', 6, 'epic', 'wpn_healing_scepter', 4.0, 1000, 10.0, 2500, 2.0]
  ].map(([id, code, name, en, cost, rarity, spr, md, bm, heal, mana, cd]) => ({
    id, code, name, en, category: 'wand', subtype: 'healing_wand', cost, rarity, sprite: spr, healAmount: heal,
    stats: { magicDmg: md, dmg: 1.5, baseMana: bm, atkSpd: cd, manaCost: mana, range: 520 },
    lore: '治療系法杖。',
    abilities: [S('左鍵/自動', '技能：回復光束 Healing Beam', `射出可回復隊友 ${heal} HP 並貫穿路徑上所有敵人的光束（對每位命中的敵人依目標每 1 點最大 HP 增加 1% DMG，最多 200%）。消耗 ${mana} Mana。`)]
  })),
  {
    id: 'waltz', code: 8060, name: '華爾茲', en: 'Waltz',
    category: 'wand', subtype: 'waltz', cost: 7, rarity: 'epic', sprite: 'wpn_waltz', darkTyped: true,
    stats: { magicDmg: 3.5, atkSpd: 1.2, manaCost: 1100, range: 15 * BLOCK, waveSpeed: 5 * BLOCK },
    doubleE: { name: '喪狂舞步', cd: 25.0, minMana: 10000, manaCost: 10000, radiusBlocks: 15, debuffDur: 5.0, curseDur: 120, curseMax: 5, curseInterval: 18, selfDmgDownDur: 5.0 },
    lore: '以歡快舞步印證昔日風光。',
    abilities: [
      S('左鍵/自動', '華爾茲的迴聲 Echo of Waltz', '射出一發寬度 2 格、射程 15 格，以 5 m/s 速度推進的暗屬性月牙衝擊波（全貫穿）。消耗 1100 Mana。'),
      S('[雙擊 E]', '喪狂舞步 Frenzied Steps', '根據玩家的元素，在 5 秒內給予 15 格半徑範圍內的敵人所對應的元素減益效果。受影響的敵人會被附加持續 120 秒的詛咒，詛咒最多可疊加 5 次（每次附加詛咒之間有 18 秒的間隔）。一旦使用，使用者的 ALL DMG 將被減少 50%（5 秒）。消耗至少 10000 Mana（冷卻 25 秒）。'),
      S('被動', '華爾茲舞疫 Waltzing Plague', '對於每個級別的詛咒，華爾茲的迴聲將會造成額外的 4 點暗屬性 DMG。')
    ]
  },
  {
    id: 'hive_staff', code: 8080, name: '蜂巢法杖', en: 'Hive Staff',
    category: 'wand', subtype: 'hive', cost: 9, rarity: 'epic', sprite: 'wpn_hive_staff',
    stats: { dmg: 3.0, atkSpd: 0.7, range: 100, baseMana: 3000, hp: 20, weight: 200,
      beeManaCost: 3000, beeHpCost: 2, beeCd: 0.75, beeMax: 5, beeHp: 5, beeDmg: 2.5, beeEm: 3.0 },
    activeE: { name: '蜂群召回', cd: 10.0 },
    doubleE: { name: '蜂群獻祭新生', cd: 60.0, manaCost: 12000, healPerBee: 3, radiusBlocks: 7.5 },
    lore: '蜂巢法杖。',
    abilities: [
      S('右鍵', '技能：嗡嗡襲擊 Buzzing Assault', '召喚一隻蜜蜂來攻擊你的敵人（5 HP、2.5 DMG、3.0 土屬性 EM，最多 5 隻；蜜蜂在攻擊後 5 秒會死亡）。消耗 3000 Mana + 2 HP。'),
      S('[E]（隱藏・源碼）', '蜂群召回', '將你所有的蜜蜂傳送回身邊（冷卻 10 秒）。'),
      S('[雙擊 E]（隱藏・源碼）', '蜂群獻祭新生', '犧牲場上所有蜜蜂，每隻為 7.5 格內隊友回復 3 HP，並在身邊召喚 5 隻新蜜蜂。消耗 12000 Mana（冷卻 60 秒）。')
    ]
  },
  {
    id: 'virtuoso', code: 8050, name: '演奏家', en: 'Virtuoso',
    category: 'wand', subtype: 'virtuoso', cost: 6, rarity: 'epic', sprite: 'wpn_virtuoso',
    stats: { atkSpd: 10.0, range: 520, ballSpeed: 520,
      modes: [
        { name: '夜想曲 Nocturne', mode: '緩速', manaCost: 1500, radiusBlocks: 4, slowPct: 5, dur: 3.0, color: '#63B3ED' },
        { name: '詠嘆調 Aria', mode: '擊退', manaCost: 3000, radiusBlocks: 5, color: '#55FF66' },
        { name: '鎮魂曲 Requiem', mode: '干擾', manaCost: 4500, radiusBlocks: 3, slowPct: 100, dur: 3.0, blind: 1.0, color: '#FFAA00' }
      ] },
    doubleE: { name: '樂章切換', cd: 0.3 },
    lore: '演奏家：夜想曲／詠嘆調／鎮魂曲。',
    abilities: [
      S('左鍵/自動', '夜想曲 Nocturne', '射出一個魔球；一旦落地，半徑 4 格範圍內的敵人的速度將會被減少 5%（3 秒）。'),
      S('左鍵/自動', '詠嘆調 Aria', '射出一個魔球；一旦落地，半徑 5 格範圍內的敵人將會被彈走。消耗 3000 Mana。'),
      S('左鍵/自動', '鎮魂曲 Requiem', '射出一個魔球；一旦落地，半徑 3 格範圍內的敵人的速度將會被減少 100%（3 秒），同時給予敵人 1 秒的致盲效果。消耗 4500 Mana。'),
      S('[雙擊 E]', '樂章切換', '切換夜想曲、鎮魂曲、詠嘆調三種模式。')
    ]
  },
  {
    id: 'staff_of_inferno', code: 8030, name: '煉獄法杖', en: 'Staff of Inferno',
    category: 'wand', subtype: 'inferno', cost: 13, rarity: 'legendary', sprite: 'wpn_inferno_staff',
    stats: { magicDmg: 7.0, dmg: 1.5, baseMana: 2500, em_fire: 4.0, atkSpd: 0.6, manaCost: 500, range: 560, emberMax: 6, emberLife: 12 },
    activeE: { name: '餘燼歸返 / 烈焰齊射', cd: 0.5, recallMana: 2000, barrageMana: 4000 },
    lore: '喚起煉獄之火。',
    abilities: [
      S('左鍵/自動', '技能：火球術 Fireball', '能夠發射火球（落地後化為餘燼停留 12 秒）。消耗 500 Mana。'),
      S('[E]', '餘燼歸返 Ember Recall', '將所有火球召回身邊。消耗 2000 Mana。'),
      S('被動', '灰燼壁壘 Cinder Bastion', '召回的火球將使你獲得 20 點防禦。'),
      S('[E]（有環繞火球時）', '烈焰齊射 Inferno Barrage', '向敵人發射所有召回的火球。消耗 4000 Mana。')
    ]
  },
  {
    id: 'cagebirds', code: 8070, name: '籠中鳥', en: 'Cagebirds',
    category: 'wand', subtype: 'cagebirds', cost: 14, rarity: 'legendary', sprite: 'wpn_cagebirds',
    stats: { magicDmg: 5.0, dmg: 0, baseMana: 3000, em_water: 10.0, atkSpd: 1.0, manaCost: 1000, range: 560 },
    doubleE: { name: '若我未曾飛翔', cd: 3.0, manaCost: 5000, manaPerSec: 1000, maxRadiusBlocks: 30, expandBlocksPerSec: 10, wandMult: 3.5, hold: true },
    lore: '我本可以忍受黑暗。',
    abilities: [
      S('被動', '折翼 Clipped Wings', '被此武器施加冰凍狀態的敵人將獲得一層可疊加的「折翼」標記，持續 10 秒。重新施加冰凍將刷新持續時間並增加 1 層（最多 3 層），並重新觸發所有先前層數的效果；標記結束時所有層數重置。1：水屬性 AFF -50%；2：Mana 回復降低 50%（7 秒；怪物：特殊攻擊充能 -50%）；3：立即扣除 1500 Stamina（怪物：硬直 0.75 秒並打斷蓄力）。'),
      S('左鍵/自動', '技能：振翅 Flutter', '發射一道水刃，命中敵人時在目標周圍觸發額外 10×10 格大範圍水爆，對範圍內所有敵人造成同等傷害與水屬性 EM／折翼效果。消耗 1000 Mana。'),
      S('[雙擊並按住 E]', '若我未曾飛翔 If I Had Never Soared', '以自身為中心展開圓形「牢籠」，對範圍內所有帶有「折翼」標記的目標造成 3.5 倍魔杖傷害，並在施加傷害後移除標記。啟動期間「牢籠」持續消耗魔力並逐漸向外擴張（Mana 停止回復，最大半徑 30 格）。消耗：初始 5000 Mana + 每秒 1000 Mana。')
    ]
  }
];

const WEAPON_MAP = Object.fromEntries([[FIST_WEAPON.id, FIST_WEAPON], ...WEAPONS.map(w => [w.id, w])]);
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
  if (s.dmg) parts.push(`${+(s.dmg * MELEE_DMG_MULT).toFixed(1)} DMG`);
  if (s.pow) parts.push(`${s.pow} POW`);
  if (s.loadTime) parts.push(`${Math.max(0.08, s.loadTime * BOW_LT_FACTOR).toFixed(2)}s LT`);
  if (s.magicDmg) parts.push(`${+(s.magicDmg * MAGIC_DMG_MULT).toFixed(1)} MDMG`);
  if (s.hp) parts.push(`${s.hp > 0 ? '+' : ''}${s.hp} HP`);
  if (s.hpPct) parts.push(`+${s.hpPct}% 最大 HP`);
  if (s.def) parts.push(`+${s.def} DEF`);
  if (s.spd) parts.push(`${s.spd > 0 ? '+' : ''}${s.spd}% SPD`);
  if (s.baseMana) parts.push(`+${s.baseMana} Mana`);
  if (s.stamina) parts.push(`+${s.stamina} Stam`);
  if (s.lifesteal) parts.push(`${s.lifesteal}% LS`);
  for (const ek of ['fire', 'water', 'wind', 'earth', 'light', 'dark']) {
    if (s[`em_${ek}`]) parts.push(`${s[`em_${ek}`]} ${ek.toUpperCase()} EM`);
    if (s[`aff_${ek}`]) parts.push(`${s[`aff_${ek}`] > 0 ? '+' : ''}${s[`aff_${ek}`]} ${ek.toUpperCase()} AFF`);
  }
  return parts.join(' · ');
}

__exports.BLOCK = BLOCK;
__exports.MS_TO_PX = MS_TO_PX;
__exports.FIST_WEAPON = FIST_WEAPON;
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

// Boss Tenacity: All negative effect durations on Bosses are reduced to 1/4 (25%) of their original time!
function bossDebuffDur(target, sec) {
  return target?.isBoss ? sec * 0.25 : sec;
}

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
  target.effects.clipped_wings = bossDebuffDur(target, 10.0);
  const stacks = Math.min(3, (target.effects.clipped_wings_stacks || 0) + 1);
  target.effects.clipped_wings_stacks = stacks;

  // Reapply all previous stack effects per lore:
  // Stack 1: Water AFF -50% (handled dynamically in getEffectiveMaxAffinity)
  const cap = getEffectiveMaxAffinity(target, 'water');
  if (target.affinity?.water > cap) target.affinity.water = cap;

  // Stack 2: Mana Regen / Special CD recharge -50% for 7s (1/4 duration on Boss!)
  if (stacks >= 2) {
    target.effects.clipped_mana_slow = bossDebuffDur(target, 7.0);
  }
  // Stack 3: Instantly removes 1500 Stamina (on monsters: 0.75s stagger + interrupts windup; 1/4 on Boss!)
  if (stacks >= 3) {
    if (target.isMonster) {
      target.effects.paralysis = Math.max(target.effects.paralysis || 0, bossDebuffDur(target, 0.75));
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
    target.effects.burn = bossDebuffDur(target, 5.0);
  } else if (ek === 'water') {
    target.effects.freeze = bossDebuffDur(target, 5.0);
    if (attacker && attacker.computed?.mainWpn?.id === 'cagebirds') {
      applyCagebirdsClippedWings(target, gameCtx);
    }
  } else if (ek === 'wind') {
    target.effects.paralysis = bossDebuffDur(target, 1.0);
    if (target.specialWindup > 0) target.specialWindup = 0;
  } else if (ek === 'earth') {
    target.effects.poison = bossDebuffDur(target, 5.0);
  } else if (ek === 'light') {
    const hadSeal = target.effects.seal > 0;
    target.effects.seal = bossDebuffDur(target, 10.0);
    target.effects.glowing = Math.max(target.effects.glowing || 0, bossDebuffDur(target, 10.0));
    if (!hadSeal && target.isMonster) {
      target.hp = Math.min(target.hp, target.baseMaxHp * 0.70);
    }
  } else if (ek === 'dark') {
    target.effects.chaos = bossDebuffDur(target, 10.0);
    target.effects.darkness = Math.max(target.effects.darkness || 0, bossDebuffDur(target, 5.0));
  }

  gameCtx?.spawnFloatingText(target.x, target.y - 28, `破韌【${el.debuffName}】!`, el.color, true);
  gameCtx?.spawnBurstParticles(target.x, target.y, el.color, 12);
}

function triggerSecondaryReaction(rxId, elemA, elemB, target, attacker, gameCtx) {
  const rx = REACTIONS[rxId];
  target.reactionCd[rxId] = rx.cd;

  const debuffA = ELEMENTS[elemA].debuff;
  if (target.effects[debuffA] > bossDebuffDur(target, 1.0)) target.effects[debuffA] = bossDebuffDur(target, 1.0);
  target.affinity[elemA] = getEffectiveMaxAffinity(target, elemA);
  target.affinity[elemB] = getEffectiveMaxAffinity(target, elemB);

  gameCtx?.spawnFloatingText(target.x, target.y - 44, `⚡ ${rx.name}!`, rx.color, true);
  gameCtx?.spawnBurstParticles(target.x, target.y, rx.color, 20);

  if (rxId === 'vaporize') {
    gameCtx?.dealTrueDamage(target, 6.0, attacker, '#FF9966');
    target.effects.vaporize_slow = bossDebuffDur(target, 2.5);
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
      m.effects.paralysis = Math.max(m.effects.paralysis || 0, bossDebuffDur(m, 1.0));
      if (m !== target) {
        gameCtx?.spawnLightningArc(target.x, target.y, m.x, m.y, '#66FFFF');
      }
    }
  } else if (rxId === 'erosion') {
    target.effects.erosion = bossDebuffDur(target, 10.0);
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
    target.effects.sprout_lifesteal = bossDebuffDur(target, 5.0);
  } else if (rxId === 'decay') {
    target.effects.decay = bossDebuffDur(target, 10.0);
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

__exports.bossDebuffDur = bossDebuffDur;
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
const { ELEMENT_KEYS, MAX_COST, MAX_ABILITY_ITEMS, MELEE_DMG_MULT, MAGIC_DMG_MULT, MANA_REGEN_MULT } = __require("./constants.js");
const { WEAPON_MAP, FIST_WEAPON, BLOCK } = __require("./data/weapons.js");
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
  for (const aId of (loadout.abilityItems || []).slice(0, MAX_ABILITY_ITEMS)) {
    if (ABILITY_ITEM_MAP[aId]) total += ABILITY_ITEM_MAP[aId].cost;
  }
  for (const pId of (loadout.perks || [])) {
    if (PERK_MAP[pId]) total += PERK_MAP[pId].cost;
  }
  return total;
}

function getMetaMaxCost(metaLevel) {
  const lv = Math.max(1, Math.min(1000, Math.floor(metaLevel || 1)));
  let cost = MAX_COST + (lv >= 50 ? 5 : 0) + (lv >= 100 ? 5 : 0);
  for (const milestone of [600, 700, 800, 900, 1000]) {
    if (lv >= milestone) cost += 1;
  }
  return cost;
}

function getEffectiveMaxCost(metaLevel, bonusMaxCost = 0) {
  return getMetaMaxCost(metaLevel) + Math.max(0, Math.floor(bonusMaxCost || 0));
}

function canFitInCost(loadout, extraCost = 0, maxCost = MAX_COST) {
  return computeLoadoutCost(loadout) + extraCost <= maxCost;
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

// Meta Skill Point Budget (Max Lv.1000):
// Lv.1-100: Initial 2 pts + 1 pt every 10 levels (Lv.100 = 12 pts)
// Lv.120-580: +1 pt every 20 levels up to Lv.580 (+24 pts -> Lv.580 = 36/36 pts to max all 6 stats!)
function getMetaSkillPointBudget(metaLevel) {
  const lv = Math.max(1, Math.min(1000, Math.floor(metaLevel || 1)));
  const basePts = 2 + Math.floor(Math.min(lv, 100) / 10);
  const highPts = lv > 100 ? Math.floor((Math.min(lv, 580) - 100) / 20) : 0;
  return basePts + highPts;
}

function computePlayerStats(player, allies = [], activeArrays = []) {
  const mains = player.loadout.mainWeapons || [];
  const mainWeaponId = mains.length > 0 ? (mains[player.activeMainIdx] || mains[0]) : null;
  const offhandId = player.loadout.offhands[player.activeOffhandIdx] || null;
  // Unarmed fallback -> Fist (1.0 DMG, 0 Cost)!
  const mainWpn = mainWeaponId ? (WEAPON_MAP[mainWeaponId] || FIST_WEAPON) : FIST_WEAPON;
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
  let manaRegenMult = MANA_REGEN_MULT;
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
  let magicDmgMult = MAGIC_DMG_MULT;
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
    const stars = Math.min(1000, player.scytheStars || 0);
    if (stars >= 5) {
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

  // Single Equipped Ability Slot Item (Max 1 item allowed: Powders ONLY for Melee, Arrows ONLY for Bow!)
  const abItems = player.loadout.abilityItems || [];
  const activeAbId = abItems.length > 0 ? abItems[0] : null;
  const isMeleeMain = mainWpn.category === 'melee';
  const isBowMain = mainWpn.category === 'bow';
  if (activeAbId) {
    switch (activeAbId) {
      case 'powder_fire_1':  if (isMeleeMain) em.fire = em.fire * 1.25 + 2.0; break;
      case 'powder_water_1': if (isMeleeMain) em.water = em.water * 1.25 + 2.0; break;
      case 'powder_wind_1':  if (isMeleeMain) em.wind = em.wind * 1.25 + 2.0; break;
      case 'powder_earth_1': if (isMeleeMain) em.earth = em.earth * 1.25 + 2.0; break;
      case 'powder_fire_2':  if (isMeleeMain) em.fire = em.fire * 1.50 + 4.0; break;
      case 'powder_water_2': if (isMeleeMain) em.water = em.water * 1.50 + 4.0; break;
      case 'powder_wind_2':  if (isMeleeMain) em.wind = em.wind * 1.50 + 4.0; break;
      case 'powder_earth_2': if (isMeleeMain) em.earth = em.earth * 1.50 + 4.0; break;
      case 'powder_light_2': if (isMeleeMain) em.light = em.light * 1.50 + 4.0; break;
      case 'powder_dark_2':  if (isMeleeMain) em.dark = em.dark * 1.50 + 4.0; break;
      case 'super_powder':
        if (isMeleeMain) {
          for (const ek of ELEMENT_KEYS) em[ek] *= 1.75;
          meleeStr -= 30;
        }
        break;
      case 'iron_arrow': if (isBowMain) bowStr += 5; break;
      case 'steel_arrow': if (isBowMain) bowStr += 10; break;
      case 'gold_arrow': if (isBowMain) bowStr += 20; break;
      case 'lightweight_arrow': if (isBowMain) { bowStr += 9; loadTimeMult *= 0.8; } break;
      case 'heavy_arrow': if (isBowMain) bowStr += 50; break;
      case 'elem_arrow_fire':  if (isBowMain) { bowStr += 12.5; em.fire += 7.0; } break;
      case 'elem_arrow_water': if (isBowMain) { bowStr += 12.5; em.water += 7.0; } break;
      case 'elem_arrow_wind':  if (isBowMain) { bowStr += 12.5; em.wind += 7.0; } break;
      case 'elem_arrow_earth': if (isBowMain) { bowStr += 12.5; em.earth += 7.0; } break;
      case 'whetstone':
        if (isMeleeMain) {
          meleeStr *= 0.25;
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

  if (ms.hpPct) {
    maxHp *= (1 + ms.hpPct / 100);
  }
  if (offWpn?.offhandStats?.hpPct) {
    maxHp *= (1 + offWpn.offhandStats.hpPct / 100);
  }
  maxHp = Math.max(20, Math.round(maxHp));
  maxMana = Math.max(baseMana, Math.round(maxMana));
  speedPct = Math.max(25, speedPct);

  // Base Melee Damage with Lore-Exact Weapon Passives
  let baseMeleeDmg = ms.dmg ?? 1.5;
  if (mainWpn.id === 'soul_scythe') {
    // Divine Soul: +0.1 DMG per level (up to 1000 levels, no HP penalty!); Soul Seeker <30% HP: +1.5 DMG
    const stars = Math.min(1000, player.scytheStars || 0);
    baseMeleeDmg += stars * 0.1 + (hpRatio < 0.30 ? 1.5 : 0);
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
  // Apply global 3x Melee Damage multiplier!
  baseMeleeDmg *= MELEE_DMG_MULT;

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
__exports.getMetaMaxCost = getMetaMaxCost;
__exports.getEffectiveMaxCost = getEffectiveMaxCost;
__exports.canFitInCost = canFitInCost;
__exports.computeDefenseReductionPct = computeDefenseReductionPct;
__exports.applyHyperbolicDefense = applyHyperbolicDefense;
__exports.applyTrueDefense = applyTrueDefense;
__exports.getMetaSkillPointBudget = getMetaSkillPointBudget;
__exports.computePlayerStats = computePlayerStats;
  };

  // ==================== MODULE: ./entities/monster.js ====================
  __factories["./entities/monster.js"] = function(__exports, __require) {
// Monster & 10 Distinct Boss Definitions, Multi-Pattern Boss AI, Phase 2 Enrage, Telegraphs & Perfect Parry Flash
const { createAffinityState, tickEntityElementEffects } = __require("./engine/elementSystem.js");
const { WORLD_PX, TILE_SIZE } = __require("./constants.js");
const { applyBossBuildingHit } = __require("./systems/buildCraftSystem.js");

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
  mob_wave_sensor: {
    id: 'mob_wave_sensor', name: '波動偵測者 Wave Sensor', sprite: 'mob_wave_sensor',
    isWaveSensor: true,
    hp: 58, def: 18, dmg: 14, speed: 120, affinityBase: 22, xp: 22, gold: 14,
    ranged: true, projElement: 'light', projColor: '#FFD700', specialCd: 4.6
  },

  // ===================== ALL 10 DEVAS BOSS TYPES (FAST MOVEMENT + BULLET-HELL + 500 ALL-ELEMENT AFFINITY + PHASE 2 ENRAGE) =====================
  boss_colossus: {
    id: 'boss_colossus', name: '【先鋒首領】晶脈巨像・伊格尼斯', sprite: 'boss_colossus',
    isBoss: true, radius: 38, bossStyle: 'magma_ring',
    hp: 780, def: 46, dmg: 38, speed: 132, affinityBase: 500, xp: 150, gold: 130,
    ranged: true, projElement: 'fire', projColor: '#FF4D36', specialCd: 3.6,
    dropRarity: 'legendary'
  },
  boss_pegasus: {
    id: 'boss_pegasus', name: '【先鋒首領】聖翼天馬・珀伽索斯', sprite: 'boss_pegasus',
    isBoss: true, radius: 38, bossStyle: 'holy_charge',
    hp: 740, def: 38, dmg: 42, speed: 205, affinityBase: 500, xp: 155, gold: 135,
    ranged: true, projElement: 'light', projColor: '#FFF570', specialCd: 3.2,
    dropRarity: 'legendary'
  },
  boss_hive_queen: {
    id: 'boss_hive_queen', name: '【先鋒首領】劇毒蜂后・維斯帕', sprite: 'boss_hive_queen',
    isBoss: true, radius: 38, bossStyle: 'swarm_queen',
    hp: 760, def: 40, dmg: 37, speed: 160, affinityBase: 500, xp: 160, gold: 140,
    ranged: true, projElement: 'earth', projColor: '#ECC94B', specialCd: 3.4,
    dropRarity: 'legendary'
  },
  boss_selene: {
    id: 'boss_selene', name: '【區域首領】滿月祭司・塞勒涅之影', sprite: 'boss_selene',
    isBoss: true, radius: 38, bossStyle: 'lunar_frost',
    hp: 1260, def: 54, dmg: 48, speed: 162, affinityBase: 500, xp: 260, gold: 220,
    ranged: true, projElement: 'water', projColor: '#36D6FF', specialCd: 3.2,
    dropRarity: 'legendary'
  },
  boss_waltz: {
    id: 'boss_waltz', name: '【區域首領】喪狂舞者・華爾茲魅影', sprite: 'boss_waltz',
    isBoss: true, radius: 38, bossStyle: 'waltz_spiral',
    hp: 1180, def: 50, dmg: 46, speed: 182, affinityBase: 500, xp: 265, gold: 225,
    ranged: true, projElement: 'dark', projColor: '#9B4DFF', specialCd: 3.1,
    dropRarity: 'legendary'
  },
  boss_jormungandr: {
    id: 'boss_jormungandr', name: '【區域首領】塵世巨蟒・耶夢加得', sprite: 'boss_jormungandr',
    isBoss: true, radius: 40, bossStyle: 'venom_nova',
    hp: 1480, def: 60, dmg: 52, speed: 152, affinityBase: 500, xp: 280, gold: 240,
    ranged: true, projElement: 'earth', projColor: '#68D391', specialCd: 3.3,
    dropRarity: 'legendary'
  },
  boss_muramasa: {
    id: 'boss_muramasa', name: '【災厄領主】鬼神劍豪・妖刀村正', sprite: 'boss_muramasa',
    isBoss: true, radius: 38, bossStyle: 'iaido_slash',
    hp: 1620, def: 58, dmg: 58, speed: 202, affinityBase: 500, xp: 340, gold: 280,
    ranged: false, projElement: 'dark', projColor: '#E53E3E', specialCd: 2.9,
    dropRarity: 'legendary'
  },
  boss_shamash: {
    id: 'boss_shamash', name: '【災厄領主】烈日審判・沙瑪什化身', sprite: 'boss_shamash',
    isBoss: true, radius: 40, bossStyle: 'solar_judgment',
    hp: 1700, def: 64, dmg: 56, speed: 158, affinityBase: 500, xp: 350, gold: 290,
    ranged: true, projElement: 'fire', projColor: '#FFAA00', specialCd: 3.1,
    dropRarity: 'legendary'
  },
  boss_destroyer_dragon: {
    id: 'boss_destroyer_dragon', name: '【終局神話首領】災厄魔龍・毀滅者之主', sprite: 'boss_destroyer_dragon',
    isBoss: true, isFinalBoss: true, radius: 44, bossStyle: 'dragon_cataclysm',
    hp: 2450, def: 68, dmg: 66, speed: 180, affinityBase: 500, xp: 560, gold: 520,
    ranged: true, projElement: 'dark', projColor: '#CC1111', specialCd: 2.8,
    dropRarity: 'mythic'
  },
  boss_proto_destroyer: {
    id: 'boss_proto_destroyer', name: '【終局神話首領】原初機神・破滅之弓', sprite: 'boss_proto_destroyer',
    isBoss: true, isFinalBoss: true, radius: 44, bossStyle: 'proto_snipe',
    hp: 2380, def: 70, dmg: 68, speed: 172, affinityBase: 500, xp: 560, gold: 520,
    ranged: true, projElement: 'light', projColor: '#FF4D36', specialCd: 2.7,
    dropRarity: 'mythic'
  }
};

const ALL_BOSS_IDS = Object.values(MONSTER_DEFS).filter(d => d.isBoss).map(d => d.id);

const BOSS_ATTACK_GUIDE = {
  magma_ring:       ['🌋 熔岩震地環', '🔥 十字熔炎光束', '☄️ 晶脈隕石雙浪'],
  holy_charge:      ['⚡ 聖槍貫穿衝鋒', '✨ 聖光十字審判', '🌟 天馬羽刃風暴'],
  swarm_queen:      ['🐝 蜂王衛隊召喚', '☠️ 劇毒針幕螺旋', '🕸️ 酸液聚焦連射'],
  lunar_frost:      ['🌙 弦月冰環爆發', '❄️ 鏡花水月三連光束', '🌊 潮汐雙螺旋刃'],
  waltz_spiral:     ['🎻 喪狂咒紋旋舞', '👻 魅影瞬步背刺', '🎼 鎮魂巨浪衝擊'],
  venom_nova:       ['🐍 塵世巨蟒毒爆', '🌿 蛇牙貫穿突襲', '☠️ 諸神黃昏三元吐息'],
  iaido_slash:      ['⚔️ 居合瞬閃拔刀', '🩸 血月三連斬波', '👹 鬼神瞬步劍雨'],
  solar_judgment:   ['☀️ 烈日六芒光束', '🔥 日冕雙環爆裂', '⚖️ 太陽神錘重擊'],
  dragon_cataclysm: ['🐉 災厄毀滅龍息', '💀 終焉流星彈幕', '🔥 魔龍俯衝踐踏'],
  proto_snipe:      ['🎯 破滅磁軌神箭', '💠 軌道八向光束矩陣', '🚀 過載全彈齊射']
};

function getBossStageStrengthMult(timeSec = 0) {
  // Every next 5 min, Bosses are +10%, +20%, +30%, +50%, +100% stronger than normal!
  if (timeSec >= 1500) return 2.00;
  if (timeSec >= 1200) return 1.50;
  if (timeSec >= 900)  return 1.30;
  if (timeSec >= 600)  return 1.20;
  if (timeSec >= 300)  return 1.10;
  return 1.00;
}

function createMonsterEntity(idNum, defId, x, y, timeSec = 0, playerCount = 1) {
  const def = MONSTER_DEFS[defId] || MONSTER_DEFS.slime_water;
  const timeMult = 1 + (timeSec / 600) * 0.45;
  const fiveMinMult = Math.pow(1.05, Math.floor(Math.max(0, timeSec) / 300)); // Every 5 min: +5% HP & DMG!
  const bossStageMult = def.isBoss ? getBossStageStrengthMult(timeSec) : 1.0;
  const coopMult = 1 + (Math.max(1, playerCount) - 1) * 0.32;
  const hpScaled = Math.round(def.hp * timeMult * fiveMinMult * bossStageMult * coopMult);
  const affState = createAffinityState(def.isBoss ? 500 : def.affinityBase);

  return {
    id: idNum,
    defId: def.id,
    name: def.name,
    sprite: def.sprite,
    bossStyle: def.bossStyle || null,
    isMonster: true,
    isBoss: Boolean(def.isBoss),
    isWaveSensor: Boolean(def.isWaveSensor),
    isFinalBoss: Boolean(def.isFinalBoss),
    isFinalWaveBoss: false,
    dropRarity: def.dropRarity || null,
    x, y,
    vx: 0, vy: 0,
    radius: def.radius || 22,
    baseMaxHp: hpScaled,
    maxHp: hpScaled,
    hp: hpScaled,
    def: def.def + Math.floor(timeSec / 180) * 3,
    dmg: def.dmg * (1 + (timeSec / 900) * 0.40) * fiveMinMult * bossStageMult,
    speed: def.speed,
    ranged: def.ranged,
    projElement: def.projElement || null,
    projColor: def.projColor || '#FC8181',
    xp: def.xp,
    gold: def.gold,
    ...affState,
    effects: {},
    atkCd: 0.75 + Math.random() * 0.5,
    sensorPulseTimer: 1.2 + Math.random() * 0.8,
    specialTimer: def.specialCd * (0.55 + Math.random() * 0.35),
    specialCdBase: def.specialCd,
    specialWindup: 0,
    specialTargetAngle: 0,
    specialTelegraph: null, // Visual warning zone for beams / slams / cones!
    bossPatternIdx: 0,
    bossEnraged: false,
    flashTimer: 0,
    dead: false
  };
}

function pointToSegDist(px, py, x1, y1, x2, y2) {
  const vx = x2 - x1;
  const vy = y2 - y1;
  const lenSq = vx * vx + vy * vy || 1;
  const t = Math.max(0, Math.min(1, ((px - x1) * vx + (py - y1) * vy) / lenSq));
  return Math.hypot(px - (x1 + t * vx), py - (y1 + t * vy));
}

function prepareBossSpecialTelegraph(m, ang) {
  const idx = m.bossPatternIdx % 3;
  const enr = m.bossEnraged;
  const style = m.bossStyle;
  const skillName = (BOSS_ATTACK_GUIDE[style] && BOSS_ATTACK_GUIDE[style][idx]) || '⚡ 閃光強擊!';

  let telegraph = { type: 'ring', radius: m.radius + 130, color: m.projColor || '#FFD700', label: skillName };

  if (style === 'magma_ring') {
    if (idx === 0) telegraph = { type: 'slam', radius: enr ? 260 : 225, color: '#FF4D36', label: skillName };
    else if (idx === 1) {
      const base = enr ? Math.PI / 4 : 0;
      const count = enr ? 6 : 4;
      const angles = Array.from({ length: count }, (_, i) => base + (Math.PI * 2 * i) / count);
      telegraph = { type: 'beams', angles, range: 580, color: '#FF4D36', label: skillName };
    } else telegraph = { type: 'cone', angle: ang, spread: 0.7, range: 460, color: '#FF7733', label: skillName };
  } else if (style === 'holy_charge') {
    if (idx === 0) telegraph = { type: 'beams', angles: [ang], range: 440, color: '#FFF570', label: skillName };
    else if (idx === 1) telegraph = { type: 'beams', angles: [ang, ang + Math.PI / 2, ang + Math.PI, ang + Math.PI * 1.5], range: 560, color: '#FFF570', label: skillName };
    else telegraph = { type: 'cone', angle: ang, spread: 0.75, range: 500, color: '#FFF570', label: skillName };
  } else if (style === 'swarm_queen') {
    if (idx === 0) telegraph = { type: 'ring', radius: 190, color: '#ECC94B', label: skillName };
    else if (idx === 1) telegraph = { type: 'ring', radius: 220, color: '#68D391', label: skillName };
    else telegraph = { type: 'cone', angle: ang, spread: 0.45, range: 520, color: '#ECC94B', label: skillName };
  } else if (style === 'lunar_frost') {
    if (idx === 0) telegraph = { type: 'slam', radius: enr ? 255 : 220, color: '#36D6FF', label: skillName };
    else if (idx === 1) telegraph = { type: 'beams', angles: enr ? [ang - 0.34, ang - 0.17, ang, ang + 0.17, ang + 0.34] : [ang - 0.24, ang, ang + 0.24], range: 600, color: '#36D6FF', label: skillName };
    else telegraph = { type: 'ring', radius: 210, color: '#63B3ED', label: skillName };
  } else if (style === 'waltz_spiral') {
    if (idx === 0) telegraph = { type: 'ring', radius: 230, color: '#9B4DFF', label: skillName };
    else if (idx === 1) telegraph = { type: 'blink', angle: ang, range: 200, color: '#B794F4', label: skillName };
    else telegraph = { type: 'cone', angle: ang, spread: 0.55, range: 560, color: '#9B4DFF', label: skillName };
  } else if (style === 'venom_nova') {
    if (idx === 0) telegraph = { type: 'slam', radius: enr ? 280 : 245, color: '#68D391', label: skillName };
    else if (idx === 1) telegraph = { type: 'beams', angles: [ang], range: 420, color: '#68D391', label: skillName };
    else telegraph = { type: 'cone', angle: ang, spread: 0.9, range: 520, color: '#9AE6B4', label: skillName };
  } else if (style === 'iaido_slash') {
    if (idx === 0) telegraph = { type: 'beams', angles: [ang], range: 520, color: '#E53E3E', label: skillName };
    else if (idx === 1) telegraph = { type: 'cone', angle: ang, spread: 0.65, range: 520, color: '#E53E3E', label: skillName };
    else telegraph = { type: 'slam', radius: enr ? 245 : 210, color: '#FC8181', label: skillName };
  } else if (style === 'solar_judgment') {
    if (idx === 0) {
      const n = enr ? 8 : 6;
      const angles = Array.from({ length: n }, (_, i) => ang + (Math.PI * 2 * i) / n);
      telegraph = { type: 'beams', angles, range: 640, color: '#FFAA00', label: skillName };
    } else if (idx === 1) telegraph = { type: 'ring', radius: 240, color: '#FFAA00', label: skillName };
    else telegraph = { type: 'slam', radius: enr ? 275 : 235, color: '#FF7733', label: skillName };
  } else if (style === 'dragon_cataclysm') {
    if (idx === 0) telegraph = { type: 'beams', angles: [ang - 0.16, ang, ang + 0.16], range: 700, color: '#CC1111', label: skillName };
    else if (idx === 1) telegraph = { type: 'ring', radius: 270, color: '#9B4DFF', label: skillName };
    else telegraph = { type: 'slam', radius: enr ? 300 : 260, color: '#CC1111', label: skillName };
  } else if (style === 'proto_snipe') {
    if (idx === 0) telegraph = { type: 'beams', angles: enr ? [ang - 0.12, ang, ang + 0.12] : [ang], range: 840, color: '#FF4D36', label: skillName };
    else if (idx === 1) {
      const n = enr ? 10 : 8;
      const angles = Array.from({ length: n }, (_, i) => ang + (Math.PI * 2 * i) / n);
      telegraph = { type: 'beams', angles, range: 660, color: '#FFF570', label: skillName };
    } else telegraph = { type: 'cone', angle: ang, spread: 0.85, range: 640, color: '#FF4D36', label: skillName };
  }

  return telegraph;
}

function fireBossBeam(m, angle, range, dmgMult, color, emObj, game) {
  const ex = m.x + Math.cos(angle) * range;
  const ey = m.y + Math.sin(angle) * range;
  game.spawnLightningArc(m.x, m.y, ex, ey, color);
  // Boss attacks destroy player buildings along the beam (Bedrock Wall requires 5 Boss hits)!
  for (const b of (game.buildings || [])) {
    if (b.hp > 0 && pointToSegDist(b.x, b.y, m.x, m.y, ex, ey) <= 34) {
      applyBossBuildingHit(b, game, '💥 建築被首領摧毀!');
    }
  }
  const enrMult = m.bossEnraged ? 1.22 : 1.0;
  for (const p of game.players) {
    if (p.downed) continue;
    if (pointToSegDist(p.x, p.y, m.x, m.y, ex, ey) <= 28) {
      game.damagePlayerFromMonster(p, m, m.dmg * dmgMult * enrMult, true, emObj);
    }
  }
}

function updateMonsters(dt, game) {
  for (const m of game.monsters) {
    if (m.dead) continue;
    if (m.flashTimer > 0) m.flashTimer = Math.max(0, m.flashTimer - dt);

    // Boss Phase 2 Enrage below 50% HP!
    if (m.isBoss && !m.bossEnraged && m.hp < m.maxHp * 0.50) {
      m.bossEnraged = true;
      m.speed *= 1.24;
      game.createExplosionRing(m.x, m.y, 240, '#FF4D36');
      game.spawnFloatingText(m.x, m.y - m.radius - 28, '🔥 狂暴二階段覺醒!', '#FF4D36', true);
      game.ui?.showToast?.(`🔥 ${m.name} 進入狂暴二階段（攻擊強化・招式升級）！`);
    }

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
      if (m.effects.death_mark_pending <= dt * 1.5) {
        m.effects.death_mark_pending = 0;
        if (m.isBoss) {
          const bossTrue = 180 + m.maxHp * 0.18;
          game.dealTrueDamage(m, bossTrue, game.localPlayer, '#CC1111');
          game.spawnFloatingText(m.x, m.y - 46, '死亡印記引爆!', '#CC1111', true);
        } else {
          game.dealTrueDamage(m, m.hp + 999, null, '#CC1111');
        }
        continue;
      }
    }

    // Stunned or Paralyzed -> freeze AI & cancel windup
    if (m.effects.stun > 0 || m.effects.paralysis > 0 || m.effects.requiem_root > 0) {
      if (m.effects.stun > 0 || m.effects.paralysis > 0) {
        m.specialWindup = 0;
        m.specialTelegraph = null;
        continue;
      }
    }

    const blinded = Boolean(m.effects.darkness > 0 || m.effects.blindness > 0);
    const maxDetectRange = m.isBoss ? 2400 : (blinded ? 340 : 820);

    let target = null;
    let bestScore = Infinity;

    for (const dec of game.decoys) {
      const d = Math.hypot(dec.x - m.x, dec.y - m.y);
      if (d < 420 && d * 0.4 < bestScore) {
        bestScore = d * 0.4;
        target = dec;
      }
    }

    // Wave Sensor enemy: periodically pulses a radar scan that applies Glowing to ALL invisible players!
    if (m.isWaveSensor) {
      m.sensorPulseTimer = (m.sensorPulseTimer ?? 1.5) - dt;
      if (m.sensorPulseTimer <= 0) {
        m.sensorPulseTimer = 2.2;
        let revealedAny = false;
        for (const p of game.players) {
          if (p.downed) continue;
          if (p.computed?.invisible || (p.effects?.invis || 0) > 0) {
            p.effects.glowing = Math.max(p.effects.glowing || 0, 6.0);
            game.spawnFloatingText?.(p.x, p.y - 38, '👁️ 波動偵測：發光揭露!', '#FFF570', true);
            revealedAny = true;
          }
        }
        if (revealedAny) {
          game.createExplosionRing?.(m.x, m.y, 260, '#FFF570');
        }
      }
    }

    for (const p of game.players) {
      if (p.downed) continue;

      const pPerks = new Set(p.loadout?.perks || []);
      const dist = Math.hypot(p.x - m.x, p.y - m.y);
      // True Sight: All Bosses, Wave Sensors, and ALL enemies after 10:00 (600s) always see invisible players;
      // before 10:00, regular enemies within a 5x5 block area (±2.5 blocks = ±160px) also spot invisible players!
      const allSeeInvis = (game.elapsedSec || 0) >= 600 || m.isBoss || m.isWaveSensor;
      if (p.computed?.invisible && !allSeeInvis) {
        const half5x5 = 2.5 * TILE_SIZE;
        if (Math.abs(p.x - m.x) > half5x5 || Math.abs(p.y - m.y) > half5x5) continue;
      }
      if (pPerks.has('defender') && dist <= 960) m.effects.darkness = Math.max(m.effects.darkness || 0, 1.0);
      if (p.loadout?.signature === 'sig_nihility') m.effects.darkness = Math.max(m.effects.darkness || 0, 1.0);
      if (pPerks.has('wave_sense_1') && dist <= 448) m.effects.glowing = Math.max(m.effects.glowing || 0, 1.0);
      if (pPerks.has('wave_sense_2') && dist <= 640) m.effects.glowing = Math.max(m.effects.glowing || 0, 1.0);
      if (pPerks.has('wave_sense_3') && dist <= 960) m.effects.glowing = Math.max(m.effects.glowing || 0, 1.0);

      if (dist > maxDetectRange) continue;
      const tauntFactor = p.computed?.selfGlowing ? 0.42 : 1.0;
      const score = dist * tauntFactor;
      if (score < bestScore) {
        bestScore = score;
        target = p;
      }
    }

    if (!target) {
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
    const specialRegenMult = atkSlowMult * (m.effects.clipped_mana_slow > 0 ? 0.5 : 1.0) * (m.bossEnraged ? 1.32 : 1.0);

    if (m.specialWindup > 0) {
      m.specialWindup -= dt * atkSlowMult;
      if (m.specialWindup <= 0) {
        executeMonsterSpecialAttack(m, target, game, blinded);
        m.specialTelegraph = null;
      }
      continue;
    }

    m.specialTimer -= dt * specialRegenMult;
    if (m.specialTimer <= 0 && dist <= (m.isBoss ? 560 : 210)) {
      m.specialTimer = m.specialCdBase * (m.bossEnraged ? 0.78 : 1.0);
      m.specialWindup = m.isBoss ? 0.68 : 0.58; // Clear telegraph + Perfect Parry [F] Window!
      m.specialTargetAngle = ang;
      if (m.isBoss) {
        m.specialTelegraph = prepareBossSpecialTelegraph(m, ang);
        game.spawnFloatingText(m.x, m.y - m.radius - 20, m.specialTelegraph.label, m.specialTelegraph.color || '#FFD700', true);
      } else {
        m.specialTelegraph = null;
        game.spawnFloatingText(m.x, m.y - m.radius - 18, '⚡ 閃光強擊!', '#FFD700', true);
      }
      continue;
    }

    const desiredDist = m.ranged ? 240 : (m.radius + 22);
    if (dist > desiredDist) {
      const stepX = Math.cos(ang) * m.speed * slowFactor * dt;
      const stepY = Math.sin(ang) * m.speed * slowFactor * dt;
      const nx = m.x + stepX;
      const ny = m.y + stepY;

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
          m.atkCd = 1.0;
          if (m.isBoss) {
            applyBossBuildingHit(blockedBuilding, game, '💥 建築被首領衝撞摧毀!');
          } else {
            blockedBuilding.hp -= m.dmg * 0.85;
            blockedBuilding.flashTimer = 0.12;
            game.spawnFloatingText(blockedBuilding.x, blockedBuilding.y - 16, `-${Math.round(m.dmg * 0.85)}`, '#FC8181');
          }
        }
      } else {
        m.x = Math.max(48, Math.min(WORLD_PX - 48, nx));
        m.y = Math.max(48, Math.min(WORLD_PX - 48, ny));
      }
    }

    const enrDmgMult = m.bossEnraged ? 1.22 : 1.0;
    m.atkCd -= dt * atkSlowMult * (m.bossEnraged ? 1.15 : 1.0);
    if (m.atkCd <= 0) {
      if (!m.ranged && dist <= m.radius + 42) {
        m.atkCd = m.isBoss ? 0.85 : 1.15;
        if (!target.isDecoy) {
          game.damagePlayerFromMonster(target, m, m.dmg * enrDmgMult, false, m.projElement ? { [m.projElement]: 4.0 } : null);
        }
      } else if (m.ranged && dist <= 560) {
        m.atkCd = m.isBoss ? 0.88 : 1.9;
        const scatter = blinded ? (Math.random() - 0.5) * 0.85 : (Math.random() - 0.5) * 0.06;
        const shotAng = ang + scatter;
        const shots = m.isBoss ? (m.bossEnraged ? 7 : 5) : 1;
        for (let i = 0; i < shots; i++) {
          const spread = shots === 1 ? 0 : (i - Math.floor(shots / 2)) * 0.15;
          game.spawnProjectile({
            x: m.x, y: m.y,
            vx: Math.cos(shotAng + spread) * (m.isBoss ? 460 : 300),
            vy: Math.sin(shotAng + spread) * (m.isBoss ? 460 : 300),
            dmg: m.dmg * 0.92 * enrDmgMult,
            em: m.projElement ? { [m.projElement]: 5.0 } : null,
            color: m.projColor,
            radius: m.isBoss ? 10 : 6,
            maxDist: 620,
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
  const ang = m.specialTargetAngle + (blinded ? (Math.random() - 0.5) * 0.55 : 0);
  const enr = m.bossEnraged;
  const enrMult = enr ? 1.22 : 1.0;

  if (!m.isBoss) {
    m.vx += Math.cos(ang) * 420;
    m.vy += Math.sin(ang) * 420;
    game.createExplosionRing(m.x, m.y, 95, m.projColor || '#FFD700');
    for (const p of game.players) {
      if (p.downed) continue;
      const d = Math.hypot(p.x - (m.x + Math.cos(ang) * 44), p.y - (m.y + Math.sin(ang) * 44));
      if (d <= 96) {
        game.damagePlayerFromMonster(p, m, m.dmg * 1.75, true, m.projElement ? { [m.projElement]: 6.0 } : null);
      }
    }
    return;
  }

  const patternIdx = m.bossPatternIdx % 3;
  m.bossPatternIdx = (m.bossPatternIdx || 0) + 1;
  const tele = m.specialTelegraph || {};
  const style = m.bossStyle;
  const baseEm = m.projElement ? { [m.projElement]: enr ? 8.5 : 6.5 } : null;

  const dealAoeSlam = (cx, cy, radius, mult = 1.85, col = m.projColor || '#FFD700', emObj = baseEm) => {
    game.createExplosionRing(cx, cy, radius, col);
    for (const p of game.players) {
      if (p.downed) continue;
      if (Math.hypot(p.x - cx, p.y - cy) <= radius) {
        game.damagePlayerFromMonster(p, m, m.dmg * mult * enrMult, true, emObj);
      }
    }
  };

  const spawnShot = (a, speed, dmgMult, radius = 10, maxDist = 600, col = m.projColor || '#FFD700', emObj = baseEm) => {
    game.spawnProjectile({
      x: m.x, y: m.y,
      vx: Math.cos(a) * speed,
      vy: Math.sin(a) * speed,
      dmg: m.dmg * dmgMult * enrMult,
      em: emObj,
      color: col,
      radius,
      maxDist,
      fromTeam: false,
      sourceMonster: m,
      isSpecialFlash: true
    });
  };

  // ===================== 10 BOSS DISTINCT MULTI-PATTERN BULLET-HELL ARSENAL =====================
  if (style === 'magma_ring') {
    if (patternIdx === 0) {
      // 🌋 Magma Quake Slam + 18/24-way double molten ring
      m.vx += Math.cos(ang) * 440; m.vy += Math.sin(ang) * 440;
      dealAoeSlam(m.x, m.y, tele.radius || 235, 1.9, '#FF4D36', { fire: 8.0 });
      const n = enr ? 24 : 18;
      for (let i = 0; i < n; i++) {
        const a = (Math.PI * 2 * i) / n;
        spawnShot(a, i % 2 === 0 ? 410 : 300, 1.25, 11, 600, '#FF4D36', { fire: 6.5 });
      }
    } else if (patternIdx === 1) {
      // 🔥 Cross Flame Beams + 12 molten sparks
      const angles = tele.angles || [0, Math.PI / 2, Math.PI, Math.PI * 1.5];
      for (const a of angles) fireBossBeam(m, a, 580, 1.75, '#FF4D36', { fire: 9.0 }, game);
      for (let i = 0; i < (enr ? 16 : 12); i++) spawnShot(ang + (Math.PI * 2 * i) / (enr ? 16 : 12), 370, 1.15, 9, 540, '#FF7733', { fire: 5.5 });
    } else {
      // ☄️ Triple-wave Crystal Meteor Fan
      for (let i = -4; i <= 4; i++) {
        spawnShot(ang + i * 0.14, 510, 1.3, 11, 640, '#FF7733', { fire: 6.0 });
        spawnShot(ang + i * 0.14 + 0.07, 350, 1.15, 9, 580, '#FFAA00', { earth: 5.0 });
      }
    }
    return;
  }

  if (style === 'holy_charge') {
    if (patternIdx === 0) {
      // ⚡ High-speed Holy Lance Dash + piercing beam trail + 10 radial sparks
      m.vx += Math.cos(ang) * 980; m.vy += Math.sin(ang) * 980;
      fireBossBeam(m, ang, 460, 1.85, '#FFF570', { light: 8.5 }, game);
      dealAoeSlam(m.x + Math.cos(ang) * 90, m.y + Math.sin(ang) * 90, 155, 1.65, '#FFF570', { light: 7.0 });
      for (let i = 0; i < (enr ? 14 : 10); i++) spawnShot(ang + (Math.PI * 2 * i) / (enr ? 14 : 10), 420, 1.15, 9, 540, '#FFF570', { light: 5.5 });
    } else if (patternIdx === 1) {
      // ✨ Radiant Cross Judgment + 14 light orbs
      const angles = tele.angles || [ang, ang + Math.PI / 2, ang + Math.PI, ang + Math.PI * 1.5];
      for (const a of angles) fireBossBeam(m, a, 580, 1.7, '#FFF570', { light: 8.0 }, game);
      const n = enr ? 16 : 12;
      for (let i = 0; i < n; i++) spawnShot(ang + Math.PI / n + (Math.PI * 2 * i) / n, 420, 1.2, 9, 560, '#FFF570', { light: 5.5 });
    } else {
      // 🌟 Feather Barrage + double fan
      m.vx -= Math.cos(ang) * 440; m.vy -= Math.sin(ang) * 440;
      const half = enr ? 6 : 5;
      for (let i = -half; i <= half; i++) {
        spawnShot(ang + i * 0.12, 570, 1.3, 10, 660, '#FFF570', { light: 6.5, wind: 4.0 });
        if (i % 2 === 0) spawnShot(ang + i * 0.12 + 0.06, 400, 1.15, 9, 580, '#55FF66', { wind: 5.0 });
      }
    }
    return;
  }

  if (style === 'swarm_queen') {
    if (patternIdx === 0) {
      // 🐝 Royal Swarm Call + 14-way venom ring
      const summonCount = enr ? 3 : 2;
      for (let s = 0; s < summonCount && game.monsters.length < 95; s++) {
        const sa = ang + (s - 1) * 0.9;
        game.monsters.push(createMonsterEntity(
          game.nextMonsterId++, 'mob_wind_sprite',
          m.x + Math.cos(sa) * 70, m.y + Math.sin(sa) * 70,
          game.elapsedSec, game.players.length
        ));
      }
      dealAoeSlam(m.x, m.y, 175, 1.5, '#ECC94B', { earth: 7.0 });
      const n = enr ? 18 : 14;
      for (let i = 0; i < n; i++) spawnShot((Math.PI * 2 * i) / n, 410, 1.25, 10, 580, '#ECC94B', { earth: 6.5 });
    } else if (patternIdx === 1) {
      // ☠️ Dense Dual Offset Venom Spiral
      const n = enr ? 18 : 14;
      for (let i = 0; i < n; i++) {
        const a = ang + (Math.PI * 2 * i) / n;
        spawnShot(a, 490, 1.25, 9, 620, '#68D391', { earth: 7.0 });
        spawnShot(a + Math.PI / n, 330, 1.15, 9, 560, '#ECC94B', { earth: 6.0 });
      }
    } else {
      // 🕸️ Focused Acid 9-Needle Sniper Volley
      for (let i = -4; i <= 4; i++) {
        spawnShot(ang + i * 0.09, 610 - Math.abs(i) * 18, 1.4, 10, 680, '#68D391', { earth: 8.0 });
      }
    }
    return;
  }

  if (style === 'lunar_frost') {
    if (patternIdx === 0) {
      // 🌙 Crescent Frost Nova (18/22-way)
      dealAoeSlam(m.x, m.y, tele.radius || 225, 1.8, '#36D6FF', { water: 9.0 });
      const n = enr ? 22 : 18;
      for (let i = 0; i < n; i++) spawnShot((Math.PI * 2 * i) / n, i % 2 === 0 ? 430 : 320, 1.25, 10, 600, '#36D6FF', { water: 7.0 });
    } else if (patternIdx === 1) {
      // ❄️ Lunar Mirror Beams + 10 frost shards
      const angles = tele.angles || [ang - 0.24, ang, ang + 0.24];
      for (const a of angles) fireBossBeam(m, a, 620, 1.75, '#36D6FF', { water: 9.0 }, game);
      for (let i = -3; i <= 3; i++) spawnShot(ang + i * 0.16, 460, 1.2, 9, 580, '#63B3ED', { water: 6.5 });
    } else {
      // 🌊 Tidal Double Helix (16/20 pairs)
      const n = enr ? 18 : 14;
      for (let i = 0; i < n; i++) {
        const a = ang + (Math.PI * 2 * i) / n;
        spawnShot(a, 460, 1.25, 10, 620, '#63B3ED', { water: 6.5 });
        spawnShot(a + 0.18, 320, 1.15, 9, 560, '#FFF570', { light: 5.5 });
      }
    }
    return;
  }

  if (style === 'waltz_spiral') {
    if (patternIdx === 0) {
      // 🎻 Rotating Frenzied Dark Double Spiral
      const offset = (m.bossPatternIdx * 0.55);
      const n = enr ? 22 : 18;
      for (let i = 0; i < n; i++) {
        const a = offset + (Math.PI * 2 * i) / n;
        spawnShot(a, i % 2 === 0 ? 450 : 330, 1.3, 11, 640, '#9B4DFF', { dark: 7.5 });
      }
    } else if (patternIdx === 1) {
      // 👻 Phantom Blink Behind Target + 14-way Dark Ring!
      if (target) {
        const bx = Math.max(80, Math.min(WORLD_PX - 80, target.x + Math.cos(ang) * 120));
        const by = Math.max(80, Math.min(WORLD_PX - 80, target.y + Math.sin(ang) * 120));
        game.spawnLightningArc(m.x, m.y, bx, by, '#9B4DFF');
        m.x = bx; m.y = by;
      }
      dealAoeSlam(m.x, m.y, 195, 1.85, '#9B4DFF', { dark: 8.5 });
      const n = enr ? 16 : 12;
      for (let i = 0; i < n; i++) spawnShot((Math.PI * 2 * i) / n, 440, 1.25, 10, 560, '#B794F4', { dark: 6.5 });
    } else {
      // 🎼 Requiem Heavy Piercing Echo Waves (7 waves + 8 flanking orbs)
      for (let i = -3; i <= 3; i++) spawnShot(ang + i * 0.14, 520, 1.5, 15, 700, '#9B4DFF', { dark: 9.0 });
      for (let i = -3; i <= 3; i++) spawnShot(ang + i * 0.14 + 0.07, 360, 1.2, 10, 600, '#B794F4', { dark: 6.5 });
    }
    return;
  }

  if (style === 'venom_nova') {
    if (patternIdx === 0) {
      // 🐍 World-Serpent Venom Nova (20/26-way!)
      dealAoeSlam(m.x, m.y, tele.radius || 250, 1.9, '#68D391', { earth: 9.0, dark: 5.0 });
      const n = enr ? 26 : 20;
      for (let i = 0; i < n; i++) spawnShot((Math.PI * 2 * i) / n, i % 2 === 0 ? 430 : 310, 1.25, 11, 620, '#68D391', { earth: 7.5 });
    } else if (patternIdx === 1) {
      // 🌿 Serpent Fang Lunge + 9-way fang volley
      m.vx += Math.cos(ang) * 820; m.vy += Math.sin(ang) * 820;
      dealAoeSlam(m.x + Math.cos(ang) * 80, m.y + Math.sin(ang) * 80, 175, 1.8, '#68D391', { earth: 8.0 });
      for (let i = -4; i <= 4; i++) spawnShot(ang + i * 0.11, 580, 1.4, 11, 660, '#9AE6B4', { earth: 7.0 });
    } else {
      // ☠️ Ragnarok Tri-Element Breath (13-way double depth!)
      const elems = ['earth', 'dark', 'water'];
      const cols = ['#68D391', '#9B4DFF', '#36D6FF'];
      for (let i = -6; i <= 6; i++) {
        const ei = Math.abs(i) % 3;
        spawnShot(ang + i * 0.12, 480 + (6 - Math.abs(i)) * 18, 1.35, 11, 640, cols[ei], { [elems[ei]]: 7.5 });
      }
    }
    return;
  }

  if (style === 'iaido_slash') {
    if (patternIdx === 0) {
      // ⚔️ Iaido Flash Dash + Crimson Blade Beam + 10 slash waves!
      m.vx += Math.cos(ang) * 1020; m.vy += Math.sin(ang) * 1020;
      fireBossBeam(m, ang, 540, 1.95, '#E53E3E', { dark: 9.0 }, game);
      dealAoeSlam(m.x + Math.cos(ang) * 95, m.y + Math.sin(ang) * 95, 165, 1.75, '#E53E3E', { dark: 7.5 });
      for (let i = -3; i <= 3; i++) spawnShot(ang + i * 0.16, 520, 1.3, 11, 600, '#E53E3E', { dark: 7.0 });
    } else if (patternIdx === 1) {
      // 🩸 Blood Moon 5-Crescent Waves + 14-way Blood Ring
      for (let i = -2; i <= 2; i++) spawnShot(ang + i * 0.17, 600, 1.55, 15, 680, '#E53E3E', { dark: 8.5 });
      const n = enr ? 18 : 14;
      for (let i = 0; i < n; i++) spawnShot((Math.PI * 2 * i) / n, 410, 1.2, 10, 560, '#FC8181', { fire: 6.0 });
    } else {
      // 👹 Demon Blink Flurry (360° 18/22-Blade Storm)
      if (target) {
        const bx = Math.max(80, Math.min(WORLD_PX - 80, target.x - Math.cos(ang) * 90));
        const by = Math.max(80, Math.min(WORLD_PX - 80, target.y - Math.sin(ang) * 90));
        game.spawnLightningArc(m.x, m.y, bx, by, '#E53E3E');
        m.x = bx; m.y = by;
      }
      dealAoeSlam(m.x, m.y, tele.radius || 215, 1.9, '#E53E3E', { dark: 9.0 });
      const n = enr ? 22 : 18;
      for (let i = 0; i < n; i++) spawnShot((Math.PI * 2 * i) / n, i % 2 === 0 ? 520 : 380, 1.3, 10, 580, '#E53E3E', { dark: 6.5 });
    }
    return;
  }

  if (style === 'solar_judgment') {
    if (patternIdx === 0) {
      // ☀️ Solar Judgment 6/8-Way Laser Beams + 12 golden flares
      const angles = tele.angles || Array.from({ length: 6 }, (_, i) => ang + (Math.PI * 2 * i) / 6);
      for (const a of angles) fireBossBeam(m, a, 660, 1.85, '#FFAA00', { fire: 8.5, light: 6.0 }, game);
      const n = enr ? 16 : 12;
      for (let i = 0; i < n; i++) spawnShot(ang + (Math.PI * 2 * i) / n, 400, 1.2, 10, 580, '#FFF570', { light: 6.5 });
    } else if (patternIdx === 1) {
      // 🔥 Corona Dual Concentric Rings (16/20 pairs!)
      const n = enr ? 18 : 14;
      for (let i = 0; i < n; i++) {
        const a = (Math.PI * 2 * i) / n;
        spawnShot(a, 520, 1.3, 11, 660, '#FFAA00', { fire: 7.5 });
        spawnShot(a + Math.PI / n, 340, 1.2, 10, 600, '#FF4D36', { light: 6.5 });
      }
    } else {
      // ⚖️ Solar Hammer Leaping Slam + 9 Flame Lances
      m.vx += Math.cos(ang) * 680; m.vy += Math.sin(ang) * 680;
      dealAoeSlam(m.x, m.y, tele.radius || 240, 1.95, '#FFAA00', { fire: 9.5 });
      for (let i = -4; i <= 4; i++) spawnShot(ang + i * 0.13, 560, 1.4, 11, 660, '#FFF570', { fire: 7.0, light: 7.0 });
    }
    return;
  }

  if (style === 'dragon_cataclysm') {
    if (patternIdx === 0) {
      // 🐉 Cataclysmic 3-Beam Dragon Breath + 11 Flanking Dark Fireballs
      const angles = tele.angles || [ang - 0.16, ang, ang + 0.16];
      for (const a of angles) fireBossBeam(m, a, 720, 1.9, '#CC1111', { dark: 9.5, fire: 7.0 }, game);
      for (let i = -5; i <= 5; i++) spawnShot(ang + i * 0.16, 510 - Math.abs(i) * 16, 1.35, 12, 700, i % 2 === 0 ? '#CC1111' : '#9B4DFF', { dark: 7.5 });
    } else if (patternIdx === 1) {
      // 💀 Apocalypse 24/32-Way Alternating Bullet Curtain!
      const n = enr ? 32 : 24;
      for (let i = 0; i < n; i++) {
        const a = ang + (Math.PI * 2 * i) / n;
        const fast = i % 2 === 0;
        spawnShot(a, fast ? 540 : 350, 1.35, fast ? 12 : 10, 700, fast ? '#CC1111' : '#9B4DFF', fast ? { fire: 8.0 } : { dark: 8.0 });
      }
    } else {
      // 🔥 Dragon Dive Slam + 18-way shockwave
      m.vx += Math.cos(ang) * 840; m.vy += Math.sin(ang) * 840;
      dealAoeSlam(m.x, m.y, tele.radius || 270, 2.0, '#CC1111', { dark: 9.0, fire: 9.0 });
      const n = enr ? 22 : 16;
      for (let i = 0; i < n; i++) spawnShot((Math.PI * 2 * i) / n, 460, 1.3, 11, 640, '#FF4D36', { fire: 7.0 });
    }
    return;
  }

  if (style === 'proto_snipe') {
    if (patternIdx === 0) {
      // 🎯 Proto-Destroyer Railgun Beam + 9-Arrow 720px/s Sniper Fan!
      const angles = tele.angles || [ang];
      for (const a of angles) fireBossBeam(m, a, 860, 2.0, '#FF4D36', { light: 9.5 }, game);
      for (let i = -4; i <= 4; i++) spawnShot(ang + i * 0.09, 720, 1.55, 11, 840, '#CC1111', { light: 8.0 });
    } else if (patternIdx === 1) {
      // 💠 Orbital 8/10-Way Beam Matrix + 16 Ring Orbs
      const angles = tele.angles || Array.from({ length: 8 }, (_, i) => ang + (Math.PI * 2 * i) / 8);
      for (const a of angles) fireBossBeam(m, a, 680, 1.8, '#FFF570', { light: 8.5 }, game);
      const n = enr ? 20 : 16;
      for (let i = 0; i < n; i++) spawnShot(ang + Math.PI / n + (Math.PI * 2 * i) / n, 460, 1.25, 10, 660, '#FF4D36', { fire: 7.0 });
    } else {
      // 🚀 Full Salvo Overdrive (15/19-arrow double-layer volley + shockwave!)
      dealAoeSlam(m.x, m.y, 195, 1.65, '#FF4D36', { light: 7.0 });
      const half = enr ? 8 : 6;
      for (let i = -half; i <= half; i++) {
        spawnShot(ang + i * 0.09, 640, 1.4, 11, 780, i % 2 === 0 ? '#FF4D36' : '#FFF570', { light: 7.5 });
        if (i % 2 === 0) spawnShot(ang + i * 0.09 + 0.045, 450, 1.25, 10, 700, '#CC1111', { fire: 6.5 });
      }
    }
    return;
  }
}

__exports.MONSTER_DEFS = MONSTER_DEFS;
__exports.ALL_BOSS_IDS = ALL_BOSS_IDS;
__exports.BOSS_ATTACK_GUIDE = BOSS_ATTACK_GUIDE;
__exports.getBossStageStrengthMult = getBossStageStrengthMult;
__exports.createMonsterEntity = createMonsterEntity;
__exports.updateMonsters = updateMonsters;
  };

  // ==================== MODULE: ./game.js ====================
  __factories["./game.js"] = function(__exports, __require) {
// Core Real-Time Game Loop, Canvas 2D Pixel Renderer, Wave/Boss Director, Magnet XP & 5P Shared Rewards
const { TILE_SIZE, WORLD_TILES, WORLD_PX, RUN_DURATION_SEC, BOSS_TIMESTAMPS, ELEMENTS, ELEMENT_KEYS, RARITY, MAX_MAIN_WEAPONS, MAX_OFFHANDS, MAX_TACTICAL_SLOTS, MAX_ABILITY_ITEMS, ATK_INTERVAL_MULT, BOW_LT_FACTOR, MAGIC_DMG_MULT, MANA_REGEN_MULT, PLAYER_COLORS } = __require("./constants.js");
const { getSprite, getFlashSprite } = __require("./graphics/pixelArt.js");
const { WEAPON_MAP, FIST_WEAPON, LEGENDARY_WEAPONS, MYTHIC_WEAPONS, BLOCK } = __require("./data/weapons.js");
const { PERKS, PERK_MAP, SIGNATURES, SIGNATURE_MAP, GADGETS, GADGET_MAP, SPELL_MAP, ABILITY_ITEM_MAP, ULTIMATE_MAP } = __require("./data/items_perks.js");
const { BUILDING_MAP } = __require("./data/recipes_buildings.js");
const { computePlayerStats, applyHyperbolicDefense, applyTrueDefense, canFitInCost, getEffectiveMaxCost } = __require("./engine/statsEngine.js");
const { createAffinityState, applyElementalMastery, tickEntityElementEffects, getEffectiveMaxAffinity, bossDebuffDur } = __require("./engine/elementSystem.js");
const { WorldMap } = __require("./world/worldMap.js");
const { createMonsterEntity, updateMonsters, ALL_BOSS_IDS } = __require("./entities/monster.js");
const { canPlaceBuildingAtTile, placeBuilding, updateBuildings, applyBossBuildingHit } = __require("./systems/buildCraftSystem.js");
const { performPrimaryAttack, performRightClickSkill, fireBowShot, getEffectiveBowLoadTime, triggerShieldBlockKey, triggerWeaponSkillE, triggerWeaponDoubleE, triggerUltimate, castEquippedSpell, useEquippedGadget, triggerTacticalSlot } = __require("./systems/combatSystem.js");
const { addMetaXpAndGold, grantBossWeaponResonance, extractCraftedWeaponsToMeta } = __require("./systems/metaSaveSystem.js");

const EFFECT_LABELS = {
  burn:               { icon: 'eff_burn',       name: '燃燒', col: '#FF4D36' },
  freeze:             { icon: 'eff_freeze',     name: '冰凍', col: '#36D6FF' },
  paralysis:          { icon: 'eff_paralysis',  name: '麻痹', col: '#55FF66' },
  poison:             { icon: 'eff_poison',     name: '劇毒', col: '#BA6630' },
  seal:               { icon: 'eff_seal',       name: '封印', col: '#FFF570' },
  chaos:              { icon: 'eff_chaos',      name: '混沌', col: '#9B4DFF' },
  erosion:            { icon: 'eff_shield_deb', name: '侵蝕', col: '#A8E05F' },
  decay:              { icon: 'eff_sword_deb',  name: '衰敗', col: '#995533' },
  sprout_lifesteal:   { icon: 'cat_healing',    name: '萌發', col: '#44EE88' },
  stun:               { icon: 'eff_paralysis',  name: '暈眩', col: '#F6E05E' },
  glowing:            { icon: 'cat_light',      name: '發光', col: '#FFF570' },
  darkness:           { icon: 'cat_dark',       name: '黑暗', col: '#805AD5' },
  clipped_wings:      { icon: 'wpn_cagebirds',  name: '折翼', col: '#36D6FF' },
  waltz_curse:        { icon: 'wpn_waltz',      name: '舞疫', col: '#9B4DFF' },
  death_mark_pending: { icon: 'kanji_dark',     name: '死印', col: '#CC1111' },
  ult_rampage:        { icon: 'ico_atk_buff',   name: '狂暴', col: '#FF4D36' },
  ult_starfall:       { icon: 'kanji_light',    name: '星塵', col: '#FFF570' },
  ult_protect:        { icon: 'eff_shield',     name: '堡壘', col: '#4FD1C5' },
  ult_destroyer:      { icon: 'wpn_destroyer',  name: '毀滅者', col: '#CC1111' },
  ult_skybreaker:     { icon: 'ico_arrow_buff', name: '破霄', col: '#68D391' },
  ult_ethereal:       { icon: 'ico_mana_buff',  name: '瞬華', col: '#B794F4' },
  pegasus_mount:      { icon: 'wpn_pegasus',    name: '天馬', col: '#FFF570' },
  utu_sacrifice:      { icon: 'wpn_an_utu',     name: '獻祭', col: '#FFAA00' },
  overload:           { icon: 'gdg_overload',   name: '超負荷', col: '#36D6FF' },
  invis:              { icon: 'cat_mobility',   name: '隱形', col: '#CBD5E0' },
  meat_shield:        { icon: 'hud_armor',      name: '肉盾', col: '#ED8936' },
  battle_horn:        { icon: 'gdg_battle_horn', name: '戰吼', col: '#F6AD55' },
  reborn_heart:       { icon: 'gdg_reborn_heart', name: '心火', col: '#FF4D36' }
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
    this.autoAttack = true; // Default Auto-Attack ON!
    this.selectedBuildId = null; // non-null -> active grid placement preview!
    this.pings = []; // Active directional arrow pings: { x, y, name, colorIdx, life, maxLife }

    // Subscribe once to CoopNetworkManager multi-listener bus
    this.net.addEventListener((msg) => this._handleNetworkEvent(msg));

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
      if (e.code === (kb.perksMenu || 'KeyK')) {
        e.preventDefault();
        this.ui.togglePanel('perks');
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
      if (e.code === 'Digit1' && p.loadout.mainWeapons[0]) { p.activeMainIdx = 0; p.bowCharge = 0; this.recomputePlayer(p); }
      if (e.code === 'Digit2' && p.loadout.mainWeapons[1]) { p.activeMainIdx = 1; p.bowCharge = 0; this.recomputePlayer(p); }
      if (e.code === 'Digit3' && p.loadout.mainWeapons[2]) { p.activeMainIdx = 2; p.bowCharge = 0; this.recomputePlayer(p); }

      // Quick Offhand Slot Cycle [X]
      if (e.code === kb.offhandSwap && p.loadout.offhands.length > 1) {
        p.activeOffhandIdx = (p.activeOffhandIdx + 1) % p.loadout.offhands.length;
        this.recomputePlayer(p);
        const oWpn = WEAPON_MAP[p.loadout.offhands[p.activeOffhandIdx]];
        this.spawnFloatingText(p.x, p.y - 34, `副手：${oWpn?.name || ''}`, '#63B3ED');
      }
      // Quick Swap Active Main Hand <-> Active Offhand [V]
      if (e.code === kb.handSwap) {
        this.quickSwapMainAndOffhand(p);
      }
      // 3 Shared Gadget / Spell Slots [4] / [5] / [6]
      if (e.code === kb.tactical1) triggerTacticalSlot(p, 0, this.getAimAngle(p), this);
      if (e.code === kb.tactical2) triggerTacticalSlot(p, 1, this.getAimAngle(p), this);
      if (e.code === kb.tactical3) triggerTacticalSlot(p, 2, this.getAimAngle(p), this);

      if (e.code === kb.autoAim) {
        this.autoAim = !this.autoAim;
        this.spawnFloatingText(p.x, p.y - 36, this.autoAim ? '自動瞄準：ON' : '游標瞄準', '#F6E05E', true);
      }
      if (e.code === kb.autoAttack) {
        this.autoAttack = !this.autoAttack;
        this.spawnFloatingText(p.x, p.y - 36, this.autoAttack ? '自動攻擊：ON' : '手動攻擊', '#68D391', true);
      }
      if (e.code === (kb.ping || 'KeyP') && !e.repeat) {
        this.triggerCursorPing();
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
      // Middle-Click or Alt + Left-Click -> Send Directional Arrow Ping!
      if (e.button === 1 || (e.button === 0 && e.altKey)) {
        e.preventDefault();
        this.triggerCursorPing();
        return;
      }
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
    // Disable browser / Windows right-click context menu (Copy, Inspect, etc.) everywhere during in-game!
    document.addEventListener('contextmenu', (e) => {
      if (!this.running) return;
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      e.preventDefault();
    }, true);

    // Mouse Wheel Quick Cycle Main Hand Slots!
    this.canvas.addEventListener('wheel', (e) => {
      if (!this.running || this.pausedForModal) return;
      const lp = this.localPlayer;
      if (!lp || lp.downed || lp.loadout.mainWeapons.length <= 1) return;
      e.preventDefault();
      const dir = e.deltaY > 0 ? 1 : -1;
      const len = lp.loadout.mainWeapons.length;
      lp.activeMainIdx = (lp.activeMainIdx + dir + len) % len;
      lp.bowCharge = 0;
      this.recomputePlayer(lp);
      const w = WEAPON_MAP[lp.loadout.mainWeapons[lp.activeMainIdx]];
      if (w) this.spawnFloatingText(lp.x, lp.y - 34, `[${lp.activeMainIdx + 1}] ${w.name}`, '#FFD700');
    }, { passive: false });
  }

  quickSwapMainAndOffhand(p) {
    if (!p || p.downed) return;
    const lo = p.loadout;
    const mLen = lo.mainWeapons.length;
    const oLen = lo.offhands.length;
    if (mLen === 0 && oLen === 0) {
      this.spawnFloatingText(p.x, p.y - 34, '目前為徒手且無副手可切換', '#A0AEC0');
      return;
    }

    const mIdx = Math.min(p.activeMainIdx, Math.max(0, mLen - 1));
    const oIdx = Math.min(p.activeOffhandIdx, Math.max(0, oLen - 1));
    const mId = mLen > 0 ? lo.mainWeapons[mIdx] : null;
    const oId = oLen > 0 ? lo.offhands[oIdx] : null;
    const mWpn = mId ? WEAPON_MAP[mId] : null;

    if (mId && oId) {
      if (mWpn?.offhandCapable) {
        lo.mainWeapons[mIdx] = oId;
        lo.offhands[oIdx] = mId;
        p.bowCharge = 0;
        this.recomputePlayer(p);
        this.spawnFloatingText(p.x, p.y - 38, `⇄ 主副手互換：${WEAPON_MAP[oId]?.name} ⇄ ${mWpn.name}`, '#FFD700', true);
      } else if (mLen < MAX_MAIN_WEAPONS) {
        lo.offhands.splice(oIdx, 1);
        lo.mainWeapons.push(oId);
        p.activeMainIdx = lo.mainWeapons.length - 1;
        p.activeOffhandIdx = Math.max(0, lo.offhands.length - 1);
        p.bowCharge = 0;
        this.recomputePlayer(p);
        this.spawnFloatingText(p.x, p.y - 38, `⇄ 副手切入主手：${WEAPON_MAP[oId]?.name}`, '#63B3ED', true);
      } else if (oLen > 1) {
        p.activeOffhandIdx = (p.activeOffhandIdx + 1) % oLen;
        this.recomputePlayer(p);
        this.spawnFloatingText(p.x, p.y - 34, `副手切換：${WEAPON_MAP[lo.offhands[p.activeOffhandIdx]]?.name}`, '#63B3ED');
      } else {
        this.spawnFloatingText(p.x, p.y - 34, `${mWpn?.name} 為雙手/主手專用武器，無法置入副手`, '#FBD38D');
      }
    } else if (!mId && oId) {
      lo.offhands.splice(oIdx, 1);
      lo.mainWeapons.push(oId);
      p.activeMainIdx = 0;
      p.activeOffhandIdx = Math.max(0, lo.offhands.length - 1);
      this.recomputePlayer(p);
      this.spawnFloatingText(p.x, p.y - 38, `⇄ 副手移至主手：${WEAPON_MAP[oId]?.name}`, '#FFD700', true);
    } else if (mId && !oId) {
      if (mWpn?.offhandCapable) {
        lo.mainWeapons.splice(mIdx, 1);
        lo.offhands.push(mId);
        p.activeMainIdx = Math.max(0, lo.mainWeapons.length - 1);
        p.activeOffhandIdx = lo.offhands.length - 1;
        p.bowCharge = 0;
        this.recomputePlayer(p);
        this.spawnFloatingText(p.x, p.y - 38, `⇄ 主手移至副手：${mWpn.name}`, '#63B3ED', true);
      } else {
        this.spawnFloatingText(p.x, p.y - 34, `${mWpn?.name} 無法置入副手`, '#FBD38D');
      }
    }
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

    // Create Local Player with unique room colorIdx (0..4)
    const startLo = JSON.parse(JSON.stringify(this.meta.startingLoadout));
    const myColorIdx = this.net.connected ? (this.net.localColorIdx ?? 0) : 0;
    const myAng = (myColorIdx * Math.PI * 2) / 5;
    const mySpawnX = this.net.connected ? spawnX + Math.cos(myAng) * 42 : spawnX;
    const mySpawnY = this.net.connected ? spawnY + Math.sin(myAng) * 42 : spawnY;
    this.localPlayer = this._createPlayerObject(this.net.playerId, this.meta.playerName, myColorIdx, mySpawnX, mySpawnY, startLo);

    this.players = [this.localPlayer];

    // Spawn ALL Connected Co-op Room Players from authoritative roster!
    const rosterList = (options.roster && options.roster.length > 0)
      ? options.roster
      : (this.net.roster?.length > 0 ? this.net.roster : Array.from(this.net.peers.values()));

    let colorCounter = 1;
    for (const peer of rosterList) {
      if (!peer || peer.playerId === this.net.playerId) continue;
      if (this.players.length >= 5) break;
      const cIdx = peer.colorIdx ?? (colorCounter % 5);
      const offsetAng = (cIdx * Math.PI * 2) / 5;
      const px = spawnX + Math.cos(offsetAng) * 56;
      const py = spawnY + Math.sin(offsetAng) * 56;
      const rp = this._createPlayerObject(
        peer.playerId, peer.name || `隊友_${colorCounter}`, cIdx,
        px, py,
        { mainWeapons: ['broken_odachi'], offhands: [], spells: [], abilityItems: [], perks: [] }
      );
      rp.isRemote = true;
      rp.targetX = px;
      rp.targetY = py;
      rp.remoteAim = 0;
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
    this.pings = [];

    this.waveTimer = 1.0;
    this.lastFiveMinTier = 0;
    this._announced10MinSight = false;
    this.teamWipeTimer = 0;
    this.netSyncTimer = 0;
    this.hostMobSyncTimer = 0;
    this.vfxSyncTimer = 0;
    this._outgoingVfx = [];
    this.pendingLevelUps = 0;
    this.pendingLevelUpLevels = [];
    this.currentCardChoices = null;

    this.running = true;
    this.pausedForModal = false;
    this.selectedBuildId = null;
    this.lastFrameTime = performance.now();

    // Immediately announce our full starting state & loadout to all room peers!
    if (this.net.connected) {
      this._broadcastLocalPlayerState();
    }
    requestAnimationFrame((t) => this._loop(t));
  }

  _createPlayerObject(id, name, colorIdx, x, y, loadout) {
    // Unchosen unlocked weapons do NOT clutter the in-run backpack; players can craft any unlocked weapon for FREE in [C] Forge!
    const startSpells = (loadout.spells || []).slice(0, MAX_TACTICAL_SLOTS);
    const startAbility = (loadout.abilityItems || []).slice(0, MAX_ABILITY_ITEMS);
    const bpWeapons = [];
    const bpPerks = (this.meta.unlockedPerks || []).filter(pk => !(loadout.perks || []).includes(pk));
    const bpSpells = (this.meta.unlockedSpells || []).filter(s => !startSpells.includes(s));
    const bpAbility = (this.meta.unlockedAbilityItems || []).filter(a => !startAbility.includes(a));

    const tacticalSlots = [null, null, null];
    startSpells.forEach((sId, idx) => {
      if (idx < MAX_TACTICAL_SLOTS) tacticalSlots[idx] = { kind: 'spell', id: sId };
    });

    const p = {
      id, name, colorIdx,
      x, y,
      level: 1,
      xp: 0,
      xpReq: 28,
      bonusMaxCost: 0,
      metaStats: { ...this.meta.metaStats },
      tempStats: { health: 0, defense: 0, strength: 0, mana: 0, stamina: 0, speed: 0 },
      ultimateId: this.meta.selectedUltimate || 'ult_rampage',
      ultEnergy: 0,
      loadout: {
        mainWeapons: Array.isArray(loadout.mainWeapons) ? [...loadout.mainWeapons] : ['broken_odachi'],
        offhands: loadout.offhands ? [...loadout.offhands] : [],
        spells: [...startSpells],
        abilityItems: [...startAbility],
        perks: loadout.perks ? [...loadout.perks] : [],
        signature: null
      },
      // 3 Shared Gadget / Spell Tactical Slots on Bottom Bar!
      tacticalSlots,
      // Unlimited In-Run Backpack!
      backpack: {
        weapons: bpWeapons,
        perks: bpPerks,
        spells: bpSpells,
        gadgets: [],
        abilityItems: bpAbility,
        signatures: []
      },
      gadgets: [], // kept synced for compatibility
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

  getPlayerMaxCost(player) {
    return getEffectiveMaxCost(this.meta?.metaLevel || 1, player?.bonusMaxCost || 0);
  }

  syncTacticalToLoadout(player) {
    if (!player?.tacticalSlots) return;
    player.loadout.spells = player.tacticalSlots
      .filter(s => s && s.kind === 'spell')
      .map(s => s.id);
    player.gadgets = player.tacticalSlots.filter(s => s && s.kind === 'gadget');
  }

  recomputePlayer(player, initial = false) {
    this.syncTacticalToLoadout(player);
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
    } else if (this.net.connected) {
      // Keep Co-op network sync alive even while picking a Level-Up card so teammates never freeze or desync!
      this.netSyncTimer += dt;
      if (this.netSyncTimer >= 0.05) {
        this.netSyncTimer = 0;
        this._broadcastLocalPlayerState();
      }
      if (this.net.isHost) {
        this.hostMobSyncTimer = (this.hostMobSyncTimer || 0) + dt;
        if (this.hostMobSyncTimer >= 0.12) {
          this.hostMobSyncTimer = 0;
          this._broadcastHostMonsters();
        }
      }
    }
    this.render();
    this.ui.updateHud?.(this);

    requestAnimationFrame((t) => this._loop(t));
  }

  update(dt) {
    this.elapsedSec += dt;
    this.world.update(dt);

    const isAuthoritativeHost = !this.net.connected || this.net.isHost;

    // Every 5 minutes (300s): boost ALL living enemies' HP & DMG by +5% (new spawns also inherit this in createMonsterEntity!)
    const curFiveMinTier = Math.floor(this.elapsedSec / 300);
    if (curFiveMinTier > this.lastFiveMinTier) {
      this.lastFiveMinTier = curFiveMinTier;
      for (const mon of this.monsters) {
        if (mon.dead) continue;
        mon.maxHp = Math.round(mon.maxHp * 1.05);
        mon.hp = Math.round(mon.hp * 1.05);
        mon.dmg *= 1.05;
      }
      this.ui.showToast?.(`⚠️ 第 ${curFiveMinTier * 5} 分鐘浪潮強化：全場敵人 HP 與攻擊力 +5%！`);
    }

    // After 10 minutes (600s): all enemies gain true-sight against invisible players!
    if (this.elapsedSec >= 600 && !this._announced10MinSight) {
      this._announced10MinSight = true;
      this.ui.showToast?.('👁️ 10:00 警戒升級：所有敵人現已能看穿隱形玩家！');
    }

    // Check 5-Stage Boss Timeline Milestones (Host-authoritative in co-op!)
    if (isAuthoritativeHost) {
      for (const bm of BOSS_TIMESTAMPS) {
        if (this.elapsedSec >= bm.time && !this.spawnedBossMilestones.has(bm.time)) {
          this.spawnedBossMilestones.add(bm.time);
          const pool = bm.bossPool || ['boss_colossus'];
          const chosenBossId = pool[Math.floor(Math.random() * pool.length)];
          this.spawnBossNearTeam(chosenBossId, bm.label, Boolean(bm.isFinal));
        }
      }

      // Spawn regular & biome-scaled monster waves
      this.waveTimer -= dt;
      const maxMobs = Math.min(85, 22 + Math.floor(this.elapsedSec / 35) + (this.players.length - 1) * 8);
      if (this.waveTimer <= 0 && this.monsters.length < maxMobs) {
        this.waveTimer = Math.max(0.65, 2.2 - this.elapsedSec / 900);
        this._spawnWavePack();
      }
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
            if (arr.type === 'spell_mana_array') p.mana = Math.min(p.maxMana, p.mana + 400 * MANA_REGEN_MULT);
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

    // Check Team Wipe -> ONLY end the game when EVERY SINGLE player in the party is downed!
    if (this.players.length > 0 && this.players.every(p => p.downed)) {
      if (!this.net.connected) {
        this.finishRun(false, '全隊力竭倒下 — 觸發保底撤離結算！');
        return;
      } else if (this.net.isHost) {
        // In Co-op, confirm all players are genuinely downed for 1.2s so transient sync never ends the Owner's game early!
        this.teamWipeTimer = (this.teamWipeTimer || 0) + dt;
        if (this.teamWipeTimer >= 1.2) {
          this.net.send({ type: 'team_wipe' });
          this.finishRun(false, '全隊力竭倒下 — 觸發保底撤離結算！');
          return;
        }
      }
    } else {
      this.teamWipeTimer = 0;
    }

    updateBuildings(dt, this);
    if (!this.net.connected || this.net.isHost) {
      updateMonsters(dt, this);
    } else {
      // Smoothly interpolate Host-synced monsters on peer clients (snappy 10Hz sync!)
      for (const m of this.monsters) {
        if (m.dead) continue;
        if (m.flashTimer > 0) m.flashTimer = Math.max(0, m.flashTimer - dt);
        if (m.targetX !== undefined) {
          m.x += (m.targetX - m.x) * Math.min(1, dt * 18);
          m.y += (m.targetY - m.y) * Math.min(1, dt * 18);
        }
      }
    }
    this._updateProjectilesAndSummons(dt);
    this._updateXpGems(dt);
    this._updateVisualEffects(dt);

    // Broadcast local player state to 5P Co-op Room (~30 Hz for ultra-responsive movement!)
    this.netSyncTimer += dt;
    if (this.netSyncTimer >= 0.033 && this.net.connected) {
      this.netSyncTimer = 0;
      this._broadcastLocalPlayerState();
    }

    // Host broadcasts authoritative monster/Boss/time/building snapshot (~10 Hz!)
    this.hostMobSyncTimer = (this.hostMobSyncTimer || 0) + dt;
    if (this.hostMobSyncTimer >= 0.10 && this.net.connected && this.net.isHost) {
      this.hostMobSyncTimer = 0;
      this._broadcastHostMonsters();
    }

    // Flush batched particle, ring, beam, slash & projectile VFX (~16 Hz) to all teammates!
    this.vfxSyncTimer = (this.vfxSyncTimer || 0) + dt;
    if (this.vfxSyncTimer >= 0.06 && this.net.connected && this._outgoingVfx.length > 0) {
      this.vfxSyncTimer = 0;
      const batch = this._outgoingVfx.splice(0, 40);
      this.net.send({ type: 'net_vfx', items: batch });
    }
  }

  _queueNetVfx(item) {
    if (!this.net?.connected) return;
    if (this._outgoingVfx.length < 120) {
      this._outgoingVfx.push(item);
    }
  }

  _broadcastHostMonsters() {
    if (!this.net?.connected || !this.net?.isHost) return;
    const alive = this.monsters.filter(m => !m.dead);
    // Prioritize Bosses first so they are NEVER truncated by the 85-mob snapshot cap!
    const bosses = alive.filter(m => m.isBoss);
    const regulars = alive.filter(m => !m.isBoss);
    const ordered = [...bosses, ...regulars].slice(0, 85);
    const mobList = ordered.map(m => ({
      i: m.id, d: m.defId,
      x: Math.round(m.x), y: Math.round(m.y),
      h: Math.round(m.hp * 10) / 10, mh: m.maxHp,
      w: Math.round((m.specialWindup || 0) * 100) / 100,
      enr: m.bossEnraged ? 1 : 0,
      fw: m.isFinalWaveBoss ? 1 : 0
    }));
    const bldList = this.buildings.filter(b => b.hp > 0).map(b => ({
      id: b.id, type: b.type, tx: b.tx, ty: b.ty,
      x: Math.round(b.x), y: Math.round(b.y),
      hp: Math.round(b.hp), maxHp: Math.round(b.maxHp || b.hp),
      bh: b.bossHitsLeft || 0, mbh: b.maxBossHits || 0,
      ownerId: b.ownerId || ''
    }));
    this.net.send({
      type: 'host_monsters_sync',
      elapsedSec: Math.round(this.elapsedSec * 10) / 10,
      kills: this.runKills,
      gold: this.runGoldEarned,
      res: this.sharedResources,
      mobs: mobList,
      blds: bldList
    });
  }

  _broadcastLocalPlayerState() {
    const lp = this.localPlayer;
    if (!lp || !this.net.connected) return;
    this._stateTickCount = (this._stateTickCount || 0) + 1;
    const loKey = JSON.stringify(lp.loadout);
    const sendLoadout = (loKey !== this._lastSentLoadoutKey) || (this._stateTickCount % 15 === 0);
    if (sendLoadout) this._lastSentLoadoutKey = loKey;

    const payload = {
      type: 'player_state',
      name: lp.name,
      colorIdx: lp.colorIdx,
      x: Math.round(lp.x), y: Math.round(lp.y),
      vx: Math.round(lp.moveVx || 0), vy: Math.round(lp.moveVy || 0),
      aim: Math.round(this.getAimAngle(lp) * 100) / 100,
      hp: Math.round(lp.hp), maxHp: lp.maxHp,
      extraHealth: Math.round(lp.extraHealth || 0),
      downed: Boolean(lp.downed), facing: lp.facing,
      walkAnim: Math.round(lp.walkAnim * 10) / 10,
      shieldGuard: Math.round((lp.shieldGuardTimer || 0) * 100) / 100,
      bladedElem: lp.bladedShieldElement || 'fire',
      activeMainIdx: lp.activeMainIdx || 0,
      activeOffhandIdx: lp.activeOffhandIdx || 0
    };
    if (sendLoadout) payload.loadout = lp.loadout;
    this.net.send(payload);
  }

  _updateSinglePlayer(p, dt) {
    // Remote peer: NEVER run local recomputePlayer HP scaling or local DoTs on them!
    // Their HP, MaxHP, Downed state & position come 100% authoritatively from their own client's player_state!
    if (p.isRemote) {
      if (p.downed) {
        const rescuer = this.players.find(other => !other.isRemote && !other.downed && Math.hypot(other.x - p.x, other.y - p.y) <= 90);
        if (rescuer || (p.reviveProgress || 0) >= 10) {
          if (rescuer) p.reviveProgress = (p.reviveProgress || 0) + dt * 2.5;
          if (p.reviveProgress >= 10) {
            p.reviveProgress = 0;
            if (this.net?.connected) {
              this.net.send({ type: 'revive_player', targetId: p.id, by: rescuer?.name || this.localPlayer?.name || '隊友' });
            }
          }
        }
      }
      if (p.targetX !== undefined && p.targetY !== undefined) {
        p.targetX += (p.remoteVx || 0) * dt;
        p.targetY += (p.remoteVy || 0) * dt;
        const distJump = Math.hypot(p.targetX - p.x, p.targetY - p.y);
        if (distJump > 260) {
          p.x = p.targetX; p.y = p.targetY;
        } else {
          const alpha = Math.min(1, dt * 24);
          p.x += (p.targetX - p.x) * alpha;
          p.y += (p.targetY - p.y) * alpha;
        }
      }
      return;
    }

    this.recomputePlayer(p);
    const st = p.computed;

    if (p.downed) {
      // Allies within 90px rescue downed teammate
      const rescuer = this.players.find(other => !other.downed && Math.hypot(other.x - p.x, other.y - p.y) <= 90);
      if (rescuer || (p.reviveProgress || 0) >= 10) {
        if (rescuer) p.reviveProgress = (p.reviveProgress || 0) + dt * 2.5;
        if (p.reviveProgress >= 10) {
          p.downed = false;
          p.reviveProgress = 0;
          p.hp = Math.round(p.maxHp * 0.5);
          this.spawnFloatingText(p.x, p.y - 40, `${p.name} 已復甦!`, '#68D391', true);
          if (p.isRemote && this.net?.connected) {
            this.net.send({ type: 'revive_player', targetId: p.id, by: rescuer?.name || this.localPlayer?.name || '隊友' });
          } else if (p === this.localPlayer && this.net?.connected) {
            this._broadcastLocalPlayerState();
          }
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
    const allGadgetObjs = [
      ...(p.tacticalSlots || []).filter(s => s && s.kind === 'gadget'),
      ...(p.backpack?.gadgets || [])
    ];
    for (const g of allGadgetObjs) {
      const gDef = GADGET_MAP[g.id];
      if (gDef && g.charges < g.maxCharges) {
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
          this.applyPlayerAttackToMonster(p, m, 3.5 * (1 + st.wandStr / 100) * st.magicDmgMult, { fire: 2.5 }, 0.3);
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
      p.moveVx = mx * st.speedPx;
      p.moveVy = my * st.speedPx;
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
    } else {
      p.moveVx = 0;
      p.moveVy = 0;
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

    // Continuous Attack / Default Auto-Attack / Bow Auto-Charge!
    const aim = this.getAimAngle(p);
    const hasEnemyInBowRange = Boolean(this.getNearestMonster(p.x, p.y, (st.mainWpn.stats?.range || 700) + st.extraRange + 80));
    const hasEnemyInWandRange = Boolean(this.getNearestMonster(p.x, p.y, (st.mainWpn.stats?.range || 520) + st.extraRange + 40));
    const hasTargetNearMelee = Boolean(
      this.getNearestMonster(p.x, p.y, (st.mainWpn.stats?.range || 104) + (st.extraMeleeRange || 0) + 180) ||
      this.world.resources.some(r => r.hp > 0 && Math.hypot(r.x - p.x, r.y - p.y) <= 160)
    );

    if (st.mainWpn.category === 'bow') {
      const reqLoad = getEffectiveBowLoadTime(p);
      const targetCharge = st.mainWpn.id === 'nightmare'
        ? Math.max(reqLoad, 1.5 * BOW_LT_FACTOR + 0.01)
        : reqLoad;
      if (this.mouseDownL || this.mouseDownR) {
        p.bowCharge += dt;
        p.stamina = Math.max(0, p.stamina - 220 * dt);
      } else if (this.autoAttack && (hasEnemyInBowRange || p.bowCharge > 0.02) && p.atkCd <= 0) {
        p.bowCharge += dt;
        p.stamina = Math.max(0, p.stamina - 160 * dt);
        if (p.bowCharge >= targetCharge) {
          fireBowShot(p, aim, p.bowCharge, this, false);
          p.bowCharge = 0;
        }
      }
    } else if (st.mainWpn.id === 'kazeyaiba') {
      const kazReqLoad = Math.max(0.08, 2.0 * (st.loadTimeMult || 1) * BOW_LT_FACTOR);
      const hasEnemyInKazBowRange = Boolean(this.getNearestMonster(p.x, p.y, 17 * BLOCK + (st.extraRange || 0) + 80));
      // Kazeyaiba Auto-Attack uses BOTH Left-Click (melee slash) and Right-Click (bow laser) at the same time!
      if ((this.mouseDownL || (this.autoAttack && (hasTargetNearMelee || p.stamina > p.maxStamina * 0.4))) && p.atkCd <= 0) {
        performPrimaryAttack(p, aim, this);
      }
      if (this.mouseDownR) {
        p.bowCharge += dt;
        p.stamina = Math.max(0, p.stamina - 220 * dt);
      } else if (this.autoAttack && (hasEnemyInKazBowRange || p.bowCharge > 0.02)) {
        p.bowCharge += dt;
        p.stamina = Math.max(0, p.stamina - 160 * dt);
        if (p.bowCharge >= kazReqLoad) {
          fireBowShot(p, aim, p.bowCharge, this, true);
          p.bowCharge = 0;
        }
      }
    } else if (st.mainWpn.category === 'wand' && st.mainWpn.subtype !== 'hive') {
      const wantHeal = st.mainWpn.subtype === 'healing_wand' && p.hp < p.maxHp * 0.95;
      if ((this.mouseDownL || (this.autoAttack && (hasEnemyInWandRange || wantHeal))) && p.atkCd <= 0) {
        performPrimaryAttack(p, aim, this);
      }
      if (this.mouseDownR && p.subSkillCd <= 0) {
        performRightClickSkill(p, aim, this);
      }
    } else {
      if ((this.mouseDownL || (this.autoAttack && (hasTargetNearMelee || p.stamina > p.maxStamina * 0.45))) && p.atkCd <= 0) {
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
    bot.mana = Math.min(bot.maxMana, bot.mana + 550 * MANA_REGEN_MULT * dt);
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
    const isVisualOnly = Boolean(opts.visualOnly);
    const pr = {
      id: this.nextProjId++,
      x: opts.x, y: opts.y,
      startX: opts.x, startY: opts.y,
      vx: opts.vx, vy: opts.vy,
      dmg: opts.dmg || 4,
      em: opts.em || null,
      color: opts.color || '#FFF',
      radius: opts.radius || 6,
      waveHalfWidth: opts.waveHalfWidth || 0,
      angle: opts.angle ?? Math.atan2(opts.vy || 0, opts.vx || 1),
      pierce: opts.pierce || 1,
      maxDist: opts.maxDist || 480,
      fromTeam: opts.fromTeam !== false,
      ownerPlayer: opts.ownerPlayer || null,
      sourceMonster: opts.sourceMonster || null,
      isSpecialFlash: Boolean(opts.isSpecialFlash),
      bonusHpPctScale: Boolean(opts.bonusHpPctScale),
      isWaltzEcho: Boolean(opts.isWaltzEcho),
      isCagebirdsBlade: Boolean(opts.isCagebirdsBlade),
      leavesInfernoEmber: Boolean(opts.leavesInfernoEmber),
      virtuosoMode: opts.virtuosoMode ?? null,
      breaksResources: Boolean(opts.breaksResources),
      visualOnly: isVisualOnly,
      hitIds: new Set()
    };
    this.projectiles.push(pr);

    // Sync local player shots & Host monster/Boss projectiles to all teammates!
    if (!isVisualOnly && this.net?.connected) {
      const shouldSync = (pr.fromTeam && (!pr.ownerPlayer || pr.ownerPlayer === this.localPlayer)) ||
                         (!pr.fromTeam && this.net.isHost);
      if (shouldSync) {
        this._queueNetVfx({
          k: 'pr',
          x: Math.round(pr.x), y: Math.round(pr.y),
          vx: Math.round(pr.vx), vy: Math.round(pr.vy),
          c: pr.color, r: Math.round(pr.radius), md: Math.round(pr.maxDist),
          whw: Math.round(pr.waveHalfWidth), ang: Math.round(pr.angle * 100) / 100,
          sf: pr.isSpecialFlash ? 1 : 0, wz: pr.isWaltzEcho ? 1 : 0, ft: pr.fromTeam ? 1 : 0
        });
      }
    }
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
        if (!pr.visualOnly && pr.leavesInfernoEmber) this._spawnInfernoEmber(pr.ownerPlayer, pr.x, pr.y);
        pr.dead = true;
        continue;
      }
      if (pr.visualOnly) continue;

      if (pr.fromTeam) {
        const hitWaveCheck = (tx, ty, targetRadius) => {
          if (pr.waveHalfWidth > 0) {
            const dx = tx - pr.x;
            const dy = ty - pr.y;
            const c = Math.cos(pr.angle);
            const s = Math.sin(pr.angle);
            const along = dx * c + dy * s;
            const perp = -dx * s + dy * c;
            return Math.abs(along) <= targetRadius + 24 && Math.abs(perp) <= targetRadius + pr.waveHalfWidth;
          }
          return Math.hypot(tx - pr.x, ty - pr.y) <= targetRadius + pr.radius;
        };

        // Optional resource harvesting with arrows/beams/waves
        if (pr.breaksResources) {
          for (const res of this.world.resources) {
            if (res.hp > 0 && hitWaveCheck(res.x, res.y, 20)) {
              this.damageResourceNode(res, pr.dmg, pr.ownerPlayer);
              if (!pr.isWaltzEcho) {
                pr.pierce -= 1;
                if (pr.pierce <= 0) { pr.dead = true; break; }
              }
            }
          }
          if (pr.dead) continue;
        }

        for (const m of this.monsters) {
          if (m.dead || pr.hitIds.has(m.id)) continue;
          if (hitWaveCheck(m.x, m.y, m.radius)) {
            pr.hitIds.add(m.id);
            let finalRaw = pr.dmg;
            if (pr.bonusHpPctScale) {
              finalRaw *= (1 + Math.min(2.0, m.maxHp / 100));
            }
            if (pr.isWaltzEcho && (m.effects.waltz_curse_stacks || 0) > 0) {
              finalRaw += m.effects.waltz_curse_stacks * 4.0 * MAGIC_DMG_MULT;
            }
            this.applyPlayerAttackToMonster(pr.ownerPlayer || this.localPlayer, m, finalRaw, pr.em, 0.5);

            // Cagebirds Normal Attack (Flutter): extra 10x10 block blast (half-width = 5.0 * BLOCK = 320px) applying same DMG & EM/Clipped Wings to all enemies in range!
            if (pr.isCagebirdsBlade) {
              const half10x10 = 5.0 * BLOCK;
              this.createExplosionRing(m.x, m.y, half10x10, '#36D6FF');
              this.spawnBurstParticles(m.x, m.y, '#36D6FF', 16);
              for (const sub of this.monsters) {
                if (sub.dead) continue;
                if (Math.abs(sub.x - m.x) <= half10x10 + sub.radius && Math.abs(sub.y - m.y) <= half10x10 + sub.radius) {
                  this.applyPlayerAttackToMonster(pr.ownerPlayer || this.localPlayer, sub, finalRaw, pr.em, 0.25);
                }
              }
            }

            // Virtuoso musical AoE effects (Lore exact: Nocturne 4-block -5% SPD 3s, Aria 5-block bounce, Requiem 3-block 100% slow 3s + 1s Blindness)
            if (pr.virtuosoMode !== null) {
              if (pr.virtuosoMode === 0) {
                for (const sub of this.getMonstersInRadius(pr.x, pr.y, 4 * BLOCK)) sub.effects.nocturne_slow = bossDebuffDur(sub, 3.0);
              } else if (pr.virtuosoMode === 1) {
                this.createExplosionRing(pr.x, pr.y, 5 * BLOCK, '#55FF66');
                for (const sub of this.getMonstersInRadius(pr.x, pr.y, 5 * BLOCK)) {
                  const a = Math.atan2(sub.y - pr.y, sub.x - pr.x);
                  sub.vx += Math.cos(a) * 480; sub.vy += Math.sin(a) * 480;
                }
              } else if (pr.virtuosoMode === 2) {
                this.createExplosionRing(pr.x, pr.y, 3 * BLOCK, '#FFAA00');
                for (const sub of this.getMonstersInRadius(pr.x, pr.y, 3 * BLOCK)) {
                  sub.effects.requiem_root = bossDebuffDur(sub, 3.0);
                  sub.effects.blindness = bossDebuffDur(sub, 1.0);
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
        // Enemy projectile hitting buildings or players (Boss bullets destroy regular buildings in 1 hit; Bedrock Wall takes 5 hits!)
        const isBossBullet = Boolean(pr.sourceMonster?.isBoss);
        for (const b of this.buildings) {
          if (b.hp <= 0) continue;
          if ((isBossBullet || b.solid) && Math.hypot(b.x - pr.x, b.y - pr.y) <= (isBossBullet ? 32 + pr.radius : 28)) {
            if (isBossBullet) {
              applyBossBuildingHit(b, this, '💥 首領彈幕摧毀建築!');
            } else {
              b.hp -= pr.dmg * 0.7;
              b.flashTimer = 0.1;
            }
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

    // Relay peer attack damage to Host in multiplayer so Host monster HP & kills stay synced!
    if (this.net.connected && !this.net.isHost && !this._applyingRemoteHit && player === this.localPlayer) {
      this.net.send({
        type: 'client_hit_monster',
        monsterId: monster.id,
        dmg: Math.round(finalDmg * 10) / 10,
        em: emMap || null
      });
    }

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
    // CRITICAL Co-op Authority Rule: Never kill/down a remote player locally on the Host!
    // Forward damage to that player's own client so their real DEF/Shield/Parry/Starfall resolves it cleanly.
    if (player.isRemote) {
      if (this.net?.connected && this.net?.isHost) {
        this.net.send({
          type: 'host_damage_player',
          targetId: player.id,
          dmg: rawDmg,
          isSpecialFlash: Boolean(isSpecialFlash),
          em: emMap || null,
          isWaveSensor: Boolean(monster?.isWaveSensor),
          monsterId: monster?.id || null
        });
      }
      return;
    }
    if (player === this.localPlayer && this.pausedForModal) return;
    if (player.effects.parry_invuln > 0) return;

    const st = player.computed;
    // Pearl of Abyss aura (-25% monster damage) + Wave Sensor 1.5x DMG to Glowing players!
    let incoming = rawDmg;
    const isPlayerGlowing = Boolean((player.effects?.glowing || 0) > 0 || st.selfGlowing);
    if (monster?.isWaveSensor && isPlayerGlowing) {
      incoming *= 1.5;
      this.spawnFloatingText(player.x, player.y - 44, '👁️ 波動鎖定 1.5×!', '#FFF570', true);
    }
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
          monster.effects.stun = bossDebuffDur(monster, 1.5);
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
      if (player === this.localPlayer && this.players.some(other => other !== player && !other.downed)) {
        this.ui.showToast?.('💀 你已倒地！仍有隊友存活，等待隊友靠近即可救援復活！');
      }
      if (player === this.localPlayer && this.net?.connected) {
        this._broadcastLocalPlayerState();
      }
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
      // Soul Scythe 1000-stack soul counter (no HP penalty)!
      if (killer.computed?.mainWpn?.id === 'soul_scythe' && (killer.scytheStars || 0) < 1000) {
        killer.scytheStars = (killer.scytheStars || 0) + 1;
        this.spawnFloatingText(killer.x, killer.y - 42, `✪ 聚魂之星 (${killer.scytheStars}/1000)!`, '#FF4D36', true);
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

    // BOSS DROP: All 5 players simultaneously get the Boss Weapon for this run + +1 Resonance + Live Meta EXP!
    if (m.isBoss) {
      this.runBossKills += 1;
      const lvUp = addMetaXpAndGold(this.meta, 180, 0);
      if (lvUp) {
        this.ui.showToast?.(`⭐ 討伐首領獎勵：局外等級提升至 Lv.${this.meta.metaLevel}！`);
      }
      this._handleBossLootDrop(m);
      // ONLY end the run with Victory when defeating the 25:00 Final Wave Boss (NOT early Altar-summoned Destroyer bosses)!
      if (m.isFinalWaveBoss) {
        setTimeout(() => {
          if (this.running) {
            this.finishRun(true, `成功討伐 25:00 終局神話首領「${m.name}」—— 凱旋通關！`);
          }
        }, 1400);
      } else if (m.isFinalBoss) {
        this.ui.showToast?.(`🏆 成功討伐祭壇神話首領「${m.name}」！神話共鳴與掉落已入袋，征途繼續！`);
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
          if (this.net.connected && this.net.isHost) {
            this.net.send({ type: 'shared_xp_gain', xp: g.xp });
          }
        }
      }
    }
    this.xpGems = this.xpGems.filter(g => !g.collected);
  }

  _grantSharedTeamXp(xpAmt) {
    const p = this.localPlayer;
    // Every 1 outside meta level adds +1% in-game EXP gain boost!
    const metaLv = Math.max(0, this.meta?.metaLevel || 1);
    const boostedXp = xpAmt * (1 + metaLv * 0.01);
    p.xp += boostedXp;
    while (p.xp >= p.xpReq) {
      p.xp -= p.xpReq;
      p.level += 1;
      p.xpReq = Math.round(28 + p.level * 16 + Math.pow(p.level, 1.35) * 4);
      this.recomputePlayer(p);
      this.healPlayer(p, 8, true);
      this.pendingLevelUps += 1;
      this.pendingLevelUpLevels.push(p.level);
    }
    if (this.pendingLevelUps > 0 && !this.currentCardChoices) {
      this._presentNextLevelUpCards();
    }
  }

  _presentNextLevelUpCards() {
    if (this.pendingLevelUps <= 0) return;
    this.pendingLevelUps -= 1;
    const modalLevel = this.pendingLevelUpLevels.shift() ?? this.localPlayer.level;
    this.pausedForModal = true;

    const p = this.localPlayer;
    const pool = [];

    // 1. Perk Cards
    const availPerks = PERKS.filter(pk => !p.loadout.perks.includes(pk.id) && !p.backpack.perks.includes(pk.id));
    if (availPerks.length > 0) {
      const pk = availPerks[Math.floor(Math.random() * availPerks.length)];
      pool.push({
        kind: 'perk',
        id: pk.id,
        icon: pk.icon || 'cat_perk',
        title: pk.name,
        badge: `${pk.cost} Cost`,
        color: pk.color,
        desc: pk.desc
      });
    }

    // 2. Gadget Cards (0 Cost tactical items -> 3 Gadget/Spell Slots or Backpack!)
    const gdg = GADGETS[Math.floor(Math.random() * GADGETS.length)];
    pool.push({
      kind: 'gadget',
      id: gdg.id,
      icon: gdg.icon || 'cat_gadget',
      title: gdg.name,
      badge: `0 Cost · x${gdg.maxCharges} (${gdg.cd}s)`,
      color: '#36D6FF',
      desc: gdg.desc
    });

    // 3. Temporary Six-Stat Point Cards (0 Cost!)
    const statChoices = [
      { key: 'strength', icon: 'eff_sword',   label: '力量強化 (+6 STR)', col: '#FF5733' },
      { key: 'health',   icon: 'hud_heart',   label: '生命強化 (+6 HP)', col: '#FC8181' },
      { key: 'defense',  icon: 'eff_shield',  label: '防禦強化 (+6 DEF)', col: '#63B3ED' },
      { key: 'mana',     icon: 'cat_mana',    label: '魔力強化 (+1500 BaseMana)', col: '#B794F4' },
      { key: 'stamina',  icon: 'ico_stamina', label: '耐力強化 (+1000 Stam)', col: '#FBD38D' },
      { key: 'speed',    icon: 'ico_speed',   label: '速度強化 (+5% SPD)', col: '#68D391' }
    ];
    const stPick = statChoices[Math.floor(Math.random() * statChoices.length)];
    pool.push({
      kind: 'temp_stat',
      statKey: stPick.key,
      icon: stPick.icon,
      title: stPick.label,
      badge: '0 Cost · 當局永久',
      color: stPick.col,
      desc: '直接強化本局角色六維基礎戰力！'
    });

    // 4. Rare Signature Artifact Roll (24% chance!)
    const availSigs = SIGNATURES.filter(s => p.loadout.signature !== s.id && !p.backpack.signatures.includes(s.id));
    if (availSigs.length > 0 && Math.random() < 0.24) {
      const sg = availSigs[Math.floor(Math.random() * availSigs.length)];
      pool.push({
        kind: 'signature',
        id: sg.id,
        icon: sg.icon || 'cat_signature',
        title: sg.name,
        badge: '0 Cost 招牌金卡',
        color: '#FFAA00',
        desc: sg.desc
      });
    } else if (availPerks.length > 1) {
      const pk2 = availPerks[(Math.floor(Math.random() * availPerks.length) + 1) % availPerks.length];
      if (!pool.some(c => c.id === pk2.id)) {
        pool.push({
          kind: 'perk',
          id: pk2.id,
          icon: pk2.icon || 'cat_perk',
          title: pk2.name,
          badge: `${pk2.cost} Cost`,
          color: pk2.color,
          desc: pk2.desc
        });
      }
    }

    // Guarantee pool ALWAYS has at least 4 distinct choices so the 3-Choose-1 modal NEVER shows only 2 cards!
    const shuffledStats = [...statChoices].sort(() => Math.random() - 0.5);
    for (const sc of shuffledStats) {
      if (pool.length >= 4) break;
      if (!pool.some(c => c.kind === 'temp_stat' && c.statKey === sc.key)) {
        pool.push({
          kind: 'temp_stat',
          statKey: sc.key,
          icon: sc.icon,
          title: sc.label,
          badge: '0 Cost · 當局永久',
          color: sc.col,
          desc: '直接強化本局角色六維基礎戰力！'
        });
      }
    }
    for (const gd of [...GADGETS].sort(() => Math.random() - 0.5)) {
      if (pool.length >= 4) break;
      if (!pool.some(c => c.kind === 'gadget' && c.id === gd.id)) {
        pool.push({
          kind: 'gadget',
          id: gd.id,
          icon: gd.icon || 'cat_gadget',
          title: gd.name,
          badge: `0 Cost · x${gd.maxCharges} (${gd.cd}s)`,
          color: '#36D6FF',
          desc: gd.desc
        });
      }
    }

    // Pick 3 distinct cards (Every 10 levels when level > 50, guarantee a +3 Max Cost milestone card!)
    const shuffled = pool.sort(() => Math.random() - 0.5);
    let finalCards;
    if (modalLevel > 50 && modalLevel % 10 === 0) {
      const maxCostCard = {
        kind: 'max_cost',
        amount: 3,
        icon: 'ico_cost',
        title: '負重擴容 (+3 Max Cost)',
        badge: `Lv.${modalLevel} 里程碑金卡`,
        color: '#FFD700',
        desc: '本局裝備負重上限立即 +3 Max Cost，可同時裝備更多高階神兵與天賦！'
      };
      finalCards = [maxCostCard, ...shuffled.slice(0, 2)];
    } else {
      finalCards = shuffled.slice(0, 3);
    }
    this.currentCardChoices = finalCards;
    this.ui.showLevelUpModal?.(finalCards, modalLevel);
  }

  selectLevelUpCard(idx) {
    const card = this.currentCardChoices?.[idx];
    const p = this.localPlayer;
    if (!card || !p) return;

    if (card.kind === 'max_cost') {
      const addAmt = card.amount || 3;
      p.bonusMaxCost = (p.bonusMaxCost || 0) + addAmt;
      this.spawnFloatingText(p.x, p.y - 44, `負重上限 +${addAmt} Max Cost！(目前上限 ${this.getPlayerMaxCost(p)})`, '#FFD700', true);
    } else if (card.kind === 'perk') {
      const pk = PERK_MAP[card.id];
      // Put in Backpack (or auto-equip if fits effective Max Cost, while always controllable in Backpack!)
      if (pk && canFitInCost(p.loadout, pk.cost, this.getPlayerMaxCost(p))) {
        p.loadout.perks.push(pk.id);
        this.spawnFloatingText(p.x, p.y - 40, `裝備 Perk：${pk.name}`, pk.color, true);
      } else if (pk) {
        p.backpack.perks.push(pk.id);
        this.spawnFloatingText(p.x, p.y - 40, `Perk 已存入背包：${pk.name} (按 Tab 調配)`, pk.color, true);
      }
    } else if (card.kind === 'gadget') {
      const allGdg = [
        ...(p.tacticalSlots || []).filter(s => s && s.kind === 'gadget'),
        ...(p.backpack.gadgets || [])
      ];
      const existing = allGdg.find(g => g.id === card.id);
      const gDef = GADGET_MAP[card.id];
      if (existing) {
        existing.maxCharges += 1;
        existing.charges = existing.maxCharges;
        this.spawnFloatingText(p.x, p.y - 40, `${gDef.name} 充能上限 +1!`, '#36D6FF', true);
      } else if (gDef) {
        const newObj = { kind: 'gadget', id: gDef.id, charges: gDef.maxCharges, maxCharges: gDef.maxCharges, cdTimer: 0 };
        const emptyIdx = p.tacticalSlots.findIndex(s => !s);
        if (emptyIdx !== -1) {
          p.tacticalSlots[emptyIdx] = newObj;
          this.spawnFloatingText(p.x, p.y - 40, `裝入戰術槽 [${emptyIdx + 4}]：${gDef.name}`, '#36D6FF', true);
        } else {
          p.backpack.gadgets.push(newObj);
          this.spawnFloatingText(p.x, p.y - 40, `道具已存入背包 [Tab]：${gDef.name}`, '#36D6FF', true);
        }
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

      let pool = ['slime_water', 'slime_earth', 'mob_goblin', 'mob_wave_sensor'];
      if (biome === 1 || this.elapsedSec > 240) {
        pool = ['slime_earth', 'mob_goblin', 'mob_wind_sprite', 'slime_water', 'mob_wave_sensor'];
      }
      if (biome === 2 || this.elapsedSec > 540) {
        pool = ['slime_fire', 'mob_skeleton_mage', 'mob_golem', 'mob_wind_sprite', 'mob_wave_sensor'];
      }
      if (biome === 3 || this.elapsedSec > 960) {
        pool = ['mob_lux_sentinel', 'mob_void_wraith', 'mob_skeleton_mage', 'mob_golem', 'mob_wave_sensor'];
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

  spawnBossNearTeam(bossId, bannerText, isFinalWave = false) {
    const p = this.localPlayer;
    const ang = Math.random() * Math.PI * 2;
    const bx = Math.max(160, Math.min(WORLD_PX - 160, p.x + Math.cos(ang) * 440));
    const by = Math.max(160, Math.min(WORLD_PX - 160, p.y + Math.sin(ang) * 440));
    const boss = createMonsterEntity(this.nextMonsterId++, bossId, bx, by, this.elapsedSec, this.players.length);
    boss.isFinalWaveBoss = Boolean(isFinalWave);
    this.monsters.push(boss);
    this.ui.showToast?.(`⚠️ ${bannerText} 已降臨戰場！注意閃光紅圈按 [F] 完美格擋！`);
  }

  summonAltarBoss(ax, ay) {
    const legBosses = [
      'boss_colossus', 'boss_pegasus', 'boss_hive_queen', 'boss_selene',
      'boss_waltz', 'boss_jormungandr', 'boss_muramasa', 'boss_shamash'
    ];
    const mythicBosses = ['boss_destroyer_dragon', 'boss_proto_destroyer'];
    const pool = this.runBossKills >= 2 ? mythicBosses : legBosses;
    const pick = pool[Math.floor(Math.random() * pool.length)];

    // Pick a guaranteed open, in-bounds spawn spot clear of solid buildings around the Altar!
    let sx = Math.max(160, Math.min(WORLD_PX - 160, ax + 150));
    let sy = Math.max(160, Math.min(WORLD_PX - 160, ay - 110));
    for (const rad of [150, 210, 270]) {
      let found = false;
      for (let k = 0; k < 8; k++) {
        const a = (Math.PI * 2 * k) / 8;
        const cx = Math.max(160, Math.min(WORLD_PX - 160, ax + Math.cos(a) * rad));
        const cy = Math.max(160, Math.min(WORLD_PX - 160, ay + Math.sin(a) * rad));
        const blocked = this.buildings.some(b => b.hp > 0 && b.solid && Math.hypot(b.x - cx, b.y - cy) < 76);
        if (!blocked) {
          sx = cx; sy = cy; found = true; break;
        }
      }
      if (found) break;
    }

    const boss = createMonsterEntity(this.nextMonsterId++, pick, sx, sy, this.elapsedSec, this.players.length);
    boss.isFinalWaveBoss = false; // Altar-summoned Mythic Bosses drop full Mythic loot/resonance WITHOUT ending the run early!
    this.monsters.push(boss);

    // Dramatic summoning VFX + immediate Co-op Host sync so all teammates see the Boss right away!
    this.spawnLightningArc(ax, ay, sx, sy, '#FFD700');
    this.createExplosionRing(sx, sy, 220, boss.projColor || '#FFD700');
    this.spawnBurstParticles(sx, sy, '#FFD700', 28);
    this.ui.showToast?.(`🔥 討伐祭壇啟動：召喚「${boss.name}」（擊敗後可繼續征戰）！`);
    if (this.net?.connected && this.net?.isHost) {
      this.net.send({ type: 'boss_summoned_notice', name: boss.name, x: boss.x, y: boss.y });
      this._broadcastHostMonsters();
    }
    return boss;
  }

  finishRun(victory, summaryReason) {
    if (!this.running) return;
    this.running = false;
    this.pausedForModal = true;

    // Generous, fast Off-Game Meta EXP!
    const xpEarned = Math.round(120 + this.runKills * 8 + this.runBossKills * 320 + this.elapsedSec * 0.6 + (victory ? 600 : 0));
    const goldBonus = victory ? 250 : 0;
    const totalGold = this.runGoldEarned + goldBonus;

    // 100% Retain <= Epic crafted weapons even on Team Wipe!
    const newlyExtractedNames = extractCraftedWeaponsToMeta(this.meta, Array.from(this.extractedWeaponsSet));
    addMetaXpAndGold(this.meta, xpEarned, totalGold);
    this.meta.totalRuns = (this.meta.totalRuns || 0) + 1;
    this.meta.totalBossKills = (this.meta.totalBossKills || 0) + this.runBossKills;
    this.net.notifyHostEndRun?.();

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

  // Send a Directional Arrow Ping at cursor world position (synced to all 5 players!)
  triggerCursorPing() {
    if (!this.running || !this.localPlayer) return;
    const { wx, wy } = this.screenToTile(this.mouseX, this.mouseY);
    const px = Math.max(64, Math.min(WORLD_PX - 64, Math.round(wx)));
    const py = Math.max(64, Math.min(WORLD_PX - 64, Math.round(wy)));
    const lp = this.localPlayer;
    this._addPingBeacon(lp.id, lp.name, lp.colorIdx, px, py);
    this.net.send({
      type: 'player_ping',
      x: px,
      y: py
    });
  }

  // Ping directly onto a specific teammate's location (e.g. clicking squad portrait!)
  pingPlayerDirection(targetPlayerId) {
    if (!this.running || !this.localPlayer) return;
    const tp = this.players.find(p => p.id === targetPlayerId);
    if (!tp) return;
    const lp = this.localPlayer;
    this._addPingBeacon(lp.id, `${lp.name} ➔ ${tp.name}`, tp.colorIdx, Math.round(tp.x), Math.round(tp.y));
    this.net.send({
      type: 'player_ping',
      x: Math.round(tp.x),
      y: Math.round(tp.y),
      targetName: tp.name
    });
  }

  _addPingBeacon(senderId, name, colorIdx, x, y) {
    // Keep max 6 active pings cleanly
    if (this.pings.length >= 6) this.pings.shift();
    const col = PLAYER_COLORS[(colorIdx || 0) % PLAYER_COLORS.length];
    this.pings.push({
      senderId,
      name: name || '隊友',
      colorIdx: colorIdx || 0,
      color: col,
      x, y,
      life: 6.5,
      maxLife: 6.5
    });
    this.createExplosionRing(x, y, 110, col);
    this.spawnFloatingText(x, y - 34, `📍 ${name} 標記方向!`, col, true);
  }

  _handleNetworkEvent(msg) {
    if (msg.type === 'host_start_run' && !this.running) {
      this.ui.onHostStartRun?.(msg.seed || 20261203, msg.players || []);
      return;
    }
    if (!this.running) return;

    // Live Roster Sync: spawn newly joined teammates & remove disconnected ghosts!
    if (msg.type === 'room_roster' && Array.isArray(msg.players)) {
      const activeIds = new Set(msg.players.map(p => p.playerId));
      // Remove disconnected remote peers
      this.players = this.players.filter(p => {
        if (!p.isRemote) return true;
        const keep = activeIds.has(p.id);
        if (!keep) this.ui.showToast?.(`🔌 隊友「${p.name}」已離開房間`);
        return keep;
      });
      // Spawn any newly joined peer
      for (const peer of msg.players) {
        if (peer.playerId === this.net.playerId) continue;
        let existing = this.players.find(p => p.id === peer.playerId);
        if (!existing && this.players.length < 5) {
          const lp = this.localPlayer;
          const rp = this._createPlayerObject(
            peer.playerId, peer.name || '連線隊友', peer.colorIdx ?? (this.players.length % 5),
            lp.x + 48, lp.y + 48,
            { mainWeapons: ['broken_odachi'], offhands: [], spells: [], abilityItems: [], perks: [] }
          );
          rp.isRemote = true;
          rp.targetX = rp.x; rp.targetY = rp.y;
          this.players.push(rp);
          this.ui.showToast?.(`👋 隊友「${rp.name}」已加入戰局！`);
          this._broadcastLocalPlayerState();
        } else if (existing) {
          existing.name = peer.name || existing.name;
          if (peer.colorIdx !== undefined) existing.colorIdx = peer.colorIdx;
        }
      }
      return;
    }

    if (msg.type === 'player_state') {
      let rp = this.players.find(p => p.id === msg.senderId);
      if (!rp && this.players.length < 5) {
        const cIdx = msg.senderColorIdx ?? msg.colorIdx ?? (this.players.length % 5);
        rp = this._createPlayerObject(
          msg.senderId, msg.senderName || msg.name || '連線隊友', cIdx,
          msg.x, msg.y, msg.loadout || {}
        );
        rp.isRemote = true;
        rp.targetX = msg.x; rp.targetY = msg.y;
        this.players.push(rp);
      }
      if (rp && rp.isRemote) {
        rp.name = msg.senderName || msg.name || rp.name;
        if (msg.senderColorIdx !== undefined) rp.colorIdx = msg.senderColorIdx;
        rp.targetX = msg.x;
        rp.targetY = msg.y;
        rp.remoteVx = msg.vx || 0;
        rp.remoteVy = msg.vy || 0;
        rp.remoteAim = msg.aim ?? rp.remoteAim ?? 0;
        rp.downed = Boolean(msg.downed);
        rp.maxHp = Math.max(1, msg.maxHp || rp.maxHp || 100);
        rp.hp = rp.downed ? 0 : Math.max(1, msg.hp ?? rp.hp ?? rp.maxHp);
        rp.extraHealth = msg.extraHealth || 0;
        rp.facing = msg.facing || 1;
        rp.walkAnim = msg.walkAnim ?? rp.walkAnim;
        rp.shieldGuardTimer = msg.shieldGuard || 0;
        rp.bladedShieldElement = msg.bladedElem || 'fire';
        rp.activeMainIdx = msg.activeMainIdx || 0;
        rp.activeOffhandIdx = msg.activeOffhandIdx || 0;
        if (msg.loadout) rp.loadout = msg.loadout;
      }
    } else if (msg.type === 'player_ping') {
      const label = msg.targetName ? `${msg.senderName || '隊友'} ➔ ${msg.targetName}` : (msg.senderName || '隊友');
      this._addPingBeacon(msg.senderId, label, msg.senderColorIdx ?? 0, msg.x, msg.y);
    } else if (msg.type === 'net_slash') {
      this.slashArcs.push({ x: msg.x, y: msg.y, angle: msg.a, radius: msg.r, color: msg.c, life: 0.16, maxLife: 0.16 });
    } else if (msg.type === 'net_vfx' && Array.isArray(msg.items)) {
      for (const it of msg.items) {
        if (it.k === 'p') this.spawnBurstParticles(it.x, it.y, it.c, it.n || 8, true);
        else if (it.k === 'r') this.createExplosionRing(it.x, it.y, it.r, it.c, true);
        else if (it.k === 'l') this.spawnLightningArc(it.x1, it.y1, it.x2, it.y2, it.c, true);
        else if (it.k === 's') this.spawnSlashArc(it.x, it.y, it.a, it.r, it.c, true);
        else if (it.k === 'pr') {
          this.spawnProjectile({
            x: it.x, y: it.y, vx: it.vx, vy: it.vy,
            color: it.c, radius: it.r, maxDist: it.md,
            waveHalfWidth: it.whw || 0, angle: it.ang,
            isSpecialFlash: Boolean(it.sf), isWaltzEcho: Boolean(it.wz),
            fromTeam: Boolean(it.ft), visualOnly: true
          });
        }
      }
    } else if (msg.type === 'host_monsters_sync' && !this.net.isHost) {
      // Sync authoritative Game Clock (Time!) from Host so all players share identical time
      if (typeof msg.elapsedSec === 'number') {
        this.elapsedSec = msg.elapsedSec;
        const syncedTier = Math.floor(this.elapsedSec / 300);
        if (syncedTier > this.lastFiveMinTier) this.lastFiveMinTier = syncedTier;
        if (this.elapsedSec >= 600 && !this._announced10MinSight) {
          this._announced10MinSight = true;
          this.ui.showToast?.('👁️ 10:00 警戒升級：所有敵人現已能看穿隱形玩家！');
        }
      }
      if (typeof msg.kills === 'number') this.runKills = Math.max(this.runKills, msg.kills);
      if (typeof msg.gold === 'number') this.runGoldEarned = Math.max(this.runGoldEarned, msg.gold);
      if (msg.res && typeof msg.res === 'object') {
        for (const [k, v] of Object.entries(msg.res)) {
          this.sharedResources[k] = Math.max(this.sharedResources[k] || 0, v || 0);
        }
      }
      const byId = new Map(this.monsters.map(m => [m.id, m]));
      const nextList = [];
      for (const sm of (msg.mobs || [])) {
        let m = byId.get(sm.i);
        if (!m) {
          m = createMonsterEntity(sm.i, sm.d, sm.x, sm.y, this.elapsedSec, this.players.length);
        }
        m.targetX = sm.x;
        m.targetY = sm.y;
        m.hp = sm.h;
        m.maxHp = sm.mh;
        m.specialWindup = sm.w || 0;
        if (sm.enr) m.bossEnraged = true;
        if (sm.fw !== undefined) m.isFinalWaveBoss = Boolean(sm.fw);
        m.dead = false;
        nextList.push(m);
      }
      this.monsters = nextList;

      // Sync authoritative Buildings & HP (including Boss building destruction!) from Host
      if (Array.isArray(msg.blds)) {
        const nowMs = Date.now();
        const prevByTile = new Map(this.buildings.map(b => [`${b.tx},${b.ty}`, b]));
        const hostTiles = new Set();
        const nextBlds = [];
        for (const sb of msg.blds) {
          const key = `${sb.tx},${sb.ty}`;
          hostTiles.add(key);
          let b = prevByTile.get(key);
          if (!b) {
            const bDef = BUILDING_MAP[sb.type];
            if (!bDef) continue;
            b = {
              id: sb.id, type: sb.type, name: bDef.name, sprite: bDef.sprite,
              tx: sb.tx, ty: sb.ty, x: sb.x, y: sb.y,
              hp: sb.hp, maxHp: sb.maxHp || bDef.hp,
              bossHitsLeft: sb.bh ?? (bDef.bossHits || 0),
              maxBossHits: sb.mbh || (bDef.bossHits || 0),
              solid: bDef.solid, radius: bDef.radius || 0, range: bDef.range || 0,
              fireRate: bDef.fireRate || 1.0, fireCd: 0.2,
              dmg: bDef.dmg || 0, element: bDef.element || null, em: bDef.em || 0,
              drillTimer: bDef.drillInterval || 9.0,
              harvestTimer: bDef.harvestInterval || 5.0,
              ownerId: sb.ownerId || '', flashTimer: 0
            };
          } else {
            if (sb.hp < b.hp) b.flashTimer = 0.1;
            b.hp = sb.hp;
            b.maxHp = sb.maxHp || b.maxHp;
            if (sb.mbh) { b.bossHitsLeft = sb.bh; b.maxBossHits = sb.mbh; }
          }
          nextBlds.push(b);
        }
        // Keep brand-new locally placed buildings for 1.2s while Host processes place_building; explode truly destroyed ones
        for (const [key, oldB] of prevByTile.entries()) {
          if (!hostTiles.has(key)) {
            if (oldB._localPlacedAt && (nowMs - oldB._localPlacedAt) < 1200) {
              nextBlds.push(oldB);
            } else {
              this.spawnBurstParticles(oldB.x, oldB.y, '#FF4D36', 10, true);
            }
          }
        }
        this.buildings = nextBlds;
      }
    } else if (msg.type === 'client_hit_monster' && this.net.isHost) {
      const targetMob = this.monsters.find(m => !m.dead && m.id === msg.monsterId);
      const attacker = this.players.find(p => p.id === msg.senderId) || this.localPlayer;
      if (targetMob) {
        this._applyingRemoteHit = true;
        this.dealPhysicalDamage(targetMob, msg.dmg || 1, attacker, '#FFFFFF');
        if (msg.em && !targetMob.dead) {
          applyElementalMastery(targetMob, attacker, msg.em, this);
        }
        this._applyingRemoteHit = false;
      }
    } else if (msg.type === 'shared_xp_gain' && !this.net.isHost) {
      this._grantSharedTeamXp(msg.xp || 6);
    } else if (msg.type === 'sync_resources' && msg.resources) {
      for (const [k, v] of Object.entries(msg.resources)) {
        this.sharedResources[k] = Math.max(this.sharedResources[k] || 0, v);
      }
    } else if (msg.type === 'place_building' && msg.bld) {
      if (!this.buildings.some(b => b.hp > 0 && b.tx === msg.bld.tx && b.ty === msg.bld.ty)) {
        this.buildings.push(msg.bld);
        if (this.net.isHost) {
          this._broadcastHostMonsters();
        }
      }
    } else if (msg.type === 'request_altar_boss' && this.net.isHost) {
      // Non-owner placed a Boss Altar -> Host unconditionally summons the Boss & syncs to all players!
      const ax = typeof msg.x === 'number' ? msg.x : (this.localPlayer?.x || WORLD_PX / 2);
      const ay = typeof msg.y === 'number' ? msg.y : (this.localPlayer?.y || WORLD_PX / 2);
      this.summonAltarBoss(ax, ay);
    } else if (msg.type === 'boss_summoned_notice' && !this.net.isHost) {
      this.ui.showToast?.(`🔥 討伐祭壇啟動：召喚「${msg.name || '首領'}」（擊敗後可繼續征戰）！`);
    } else if (msg.type === 'host_damage_player' && msg.targetId === this.localPlayer?.id) {
      const srcMob = this.monsters.find(m => m.id === msg.monsterId) || {
        id: msg.monsterId,
        isWaveSensor: Boolean(msg.isWaveSensor),
        dead: false
      };
      this.damagePlayerFromMonster(this.localPlayer, srcMob, msg.dmg || 0, Boolean(msg.isSpecialFlash), msg.em || null);
    } else if (msg.type === 'revive_player' && msg.targetId === this.localPlayer?.id) {
      if (this.localPlayer.downed) {
        this.localPlayer.downed = false;
        this.localPlayer.reviveProgress = 0;
        this.localPlayer.hp = Math.round(this.localPlayer.maxHp * 0.5);
        this.spawnFloatingText(this.localPlayer.x, this.localPlayer.y - 44, `${msg.by || '隊友'} 救援成功!`, '#68D391', true);
        this.ui.showToast?.(`💚 隊友「${msg.by || '隊友'}」已將你扶起復活！`);
        this._broadcastLocalPlayerState();
      }
    } else if (msg.type === 'team_wipe' && !this.net.isHost) {
      this.finishRun(false, '全隊力竭倒下 — 觸發保底撤離結算！');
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

  spawnBurstParticles(x, y, color, count = 10, fromNet = false) {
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
    if (!fromNet && this.net?.connected) {
      this._queueNetVfx({ k: 'p', x: Math.round(x), y: Math.round(y), c: color, n: Math.min(18, count) });
    }
  }

  spawnSlashArc(x, y, angle, radius, color, fromNet = false) {
    this.slashArcs.push({ x, y, angle, radius, color, life: 0.16, maxLife: 0.16 });
    if (!fromNet && this.net?.connected) {
      this._queueNetVfx({
        k: 's',
        x: Math.round(x), y: Math.round(y),
        a: Math.round(angle * 100) / 100,
        r: Math.round(radius),
        c: color
      });
    }
  }

  createExplosionRing(x, y, maxRadius, color, fromNet = false) {
    this.rings.push({ x, y, maxRadius, color, life: 0.32, maxLife: 0.32 });
    if (!fromNet && this.net?.connected) {
      this._queueNetVfx({ k: 'r', x: Math.round(x), y: Math.round(y), r: Math.round(maxRadius), c: color });
    }
  }

  spawnLightningArc(x1, y1, x2, y2, color, fromNet = false) {
    this.lightningArcs.push({ x1, y1, x2, y2, color, life: 0.24 });
    if (!fromNet && this.net?.connected) {
      this._queueNetVfx({
        k: 'l',
        x1: Math.round(x1), y1: Math.round(y1),
        x2: Math.round(x2), y2: Math.round(y2),
        c: color
      });
    }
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

    for (const pg of this.pings) pg.life -= dt;
    this.pings = this.pings.filter(p => p.life > 0);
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

      // Boss Phase 2 Enrage Aura
      if (m.isBoss && m.bossEnraged) {
        ctx.save();
        const ep = 0.35 + 0.25 * Math.sin(performance.now() * 0.015);
        ctx.strokeStyle = `rgba(255, 77, 54, ${ep + 0.35})`;
        ctx.fillStyle = `rgba(255, 45, 25, ${ep * 0.45})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.radius + 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      // Special Attack Flash Warning Ring + Boss Attack Telegraphs (Beams / Slams / Cones!)
      if (m.specialWindup > 0) {
        ctx.save();
        const pulse = 0.55 + 0.45 * Math.sin(performance.now() * 0.035);
        const tele = m.specialTelegraph;
        if (tele && tele.type === 'beams' && Array.isArray(tele.angles)) {
          ctx.strokeStyle = tele.color || '#FF4D36';
          ctx.globalAlpha = 0.35 + 0.45 * pulse;
          ctx.lineWidth = 10;
          ctx.setLineDash([14, 8]);
          for (const ba of tele.angles) {
            ctx.beginPath();
            ctx.moveTo(m.x, m.y);
            ctx.lineTo(m.x + Math.cos(ba) * (tele.range || 580), m.y + Math.sin(ba) * (tele.range || 580));
            ctx.stroke();
          }
          ctx.setLineDash([]);
        } else if (tele && tele.type === 'slam') {
          ctx.fillStyle = 'rgba(255, 56, 36, 0.18)';
          ctx.strokeStyle = tele.color || '#FF4D36';
          ctx.globalAlpha = 0.5 + 0.45 * pulse;
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.arc(m.x, m.y, tele.radius || 220, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        } else if (tele && tele.type === 'cone') {
          ctx.fillStyle = 'rgba(255, 170, 0, 0.16)';
          ctx.strokeStyle = tele.color || '#FFAA00';
          ctx.globalAlpha = 0.45 + 0.45 * pulse;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(m.x, m.y);
          ctx.arc(m.x, m.y, tele.range || 480, (tele.angle || 0) - (tele.spread || 0.6), (tele.angle || 0) + (tele.spread || 0.6));
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }

        ctx.globalAlpha = 1;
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

      // MANDATORY UI: Active Effect Pixel Icons + Exact Countdown Duration on Monster!
      const activeTags = [];
      for (const [ek, metaTag] of Object.entries(EFFECT_LABELS)) {
        if ((m.effects[ek] || 0) > 0.05) {
          activeTags.push({ icon: metaTag.icon, sec: m.effects[ek].toFixed(1), col: metaTag.col });
        }
      }
      if (activeTags.length > 0) {
        const shown = activeTags.slice(0, 4);
        const itemW = 36;
        const startX = m.x - (shown.length * itemW) / 2;
        const iconY = by - (m.isBoss ? 30 : 16);
        ctx.font = 'bold 9px monospace';
        ctx.textAlign = 'left';
        shown.forEach((tg, i) => {
          const ix = Math.round(startX + i * itemW);
          ctx.drawImage(getSprite(tg.icon), ix, iconY, 13, 13);
          ctx.fillStyle = '#000';
          ctx.fillText(`${tg.sec}`, ix + 15, iconY + 11);
          ctx.fillStyle = tg.col || '#FFF570';
          ctx.fillText(`${tg.sec}`, ix + 14, iconY + 10);
        });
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
      if (pr.isWaltzEcho && pr.waveHalfWidth > 0) {
        // Render 2-block-wide (128px) glowing violet crescent shockwave!
        ctx.save();
        ctx.translate(pr.x, pr.y);
        ctx.rotate(pr.angle);
        const hw = pr.waveHalfWidth;
        // Outer dark-violet aura wave
        ctx.strokeStyle = 'rgba(155, 77, 255, 0.42)';
        ctx.lineWidth = 22;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-10, -hw);
        ctx.quadraticCurveTo(28, 0, -10, hw);
        ctx.stroke();
        // Mid vibrant amethyst crescent
        ctx.strokeStyle = '#B794F4';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(-6, -hw * 0.94);
        ctx.quadraticCurveTo(24, 0, -6, hw * 0.94);
        ctx.stroke();
        // Inner bright white-violet core edge
        ctx.strokeStyle = '#F3E8FF';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(-2, -hw * 0.85);
        ctx.quadraticCurveTo(22, 0, -2, hw * 0.85);
        ctx.stroke();
        ctx.restore();
        continue;
      }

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

    // 12. World-Space Bouncing Arrow Beacons for Active Tactical Pings!
    for (const pg of this.pings) {
      const bounce = Math.sin(performance.now() * 0.01) * 7;
      const pulseR = 18 + ((1 - (pg.life % 1.0)) * 28);
      ctx.save();
      ctx.strokeStyle = pg.color;
      ctx.lineWidth = 2.5;
      ctx.globalAlpha = Math.min(1, pg.life);
      ctx.beginPath();
      ctx.arc(pg.x, pg.y, pulseR, 0, Math.PI * 2);
      ctx.stroke();

      // Downward pointing bold arrow above ping spot
      const ay = pg.y - 22 + bounce;
      ctx.fillStyle = pg.color;
      ctx.strokeStyle = '#090C14';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(pg.x, ay + 14);
      ctx.lineTo(pg.x - 11, ay - 4);
      ctx.lineTo(pg.x - 4, ay - 4);
      ctx.lineTo(pg.x - 4, ay - 16);
      ctx.lineTo(pg.x + 4, ay - 16);
      ctx.lineTo(pg.x + 4, ay - 4);
      ctx.lineTo(pg.x + 11, ay - 4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#000';
      ctx.fillText(pg.name, pg.x + 1, ay - 21);
      ctx.fillStyle = pg.color;
      ctx.fillText(pg.name, pg.x, ay - 22);
      ctx.restore();
    }

    ctx.restore();

    // 13. Screen-Space Directional Arrows for Off-Screen Teammates & Active Pings!
    this._renderTeammateAndPingArrows(ctx, W, H, camX, camY);

    // Render Minimap in Top-Right
    this._renderMinimap();
  }

  _drawDirectionalArrowBadge(ctx, cx, cy, ang, color, label, subLabel, avatarSpriteKey = null, urgent = false) {
    ctx.save();
    const pulse = urgent ? (1 + 0.14 * Math.sin(performance.now() * 0.016)) : 1;
    ctx.translate(cx, cy);
    ctx.scale(pulse, pulse);

    // Rotated Directional Arrowhead pointing toward target
    ctx.save();
    ctx.rotate(ang);
    ctx.fillStyle = color;
    ctx.strokeStyle = '#090C14';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(28, 0);
    ctx.lineTo(10, -11);
    ctx.lineTo(14, 0);
    ctx.lineTo(10, 11);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Circular Avatar / Icon Hub
    ctx.fillStyle = 'rgba(13, 18, 30, 0.92)';
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, 0, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    if (avatarSpriteKey) {
      ctx.drawImage(getSprite(avatarSpriteKey), -13, -13, 26, 26);
    } else {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(0, 0, 6, 0, Math.PI * 2);
      ctx.fill();
    }

    // Crisp Name & Distance Tag
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(8, 11, 20, 0.88)';
    const tagW = Math.max(58, ctx.measureText(label).width + 12);
    ctx.fillRect(-tagW / 2, 18, tagW, subLabel ? 26 : 15);
    ctx.strokeStyle = color + '88';
    ctx.lineWidth = 1;
    ctx.strokeRect(-tagW / 2, 18, tagW, subLabel ? 26 : 15);

    ctx.fillStyle = color;
    ctx.fillText(label, 0, 29);
    if (subLabel) {
      ctx.fillStyle = '#EDF2F7';
      ctx.font = 'bold 10px monospace';
      ctx.fillText(subLabel, 0, 41);
    }
    ctx.restore();
  }

  _clampWorldTargetToScreenEdge(wx, wy, camX, camY, W, H) {
    const sx = wx - camX;
    const sy = wy - camY;
    const padLeft = 68, padRight = 68, padTop = 74, padBottom = 92;
    const onScreen = sx >= padLeft && sx <= W - padRight && sy >= padTop && sy <= H - padBottom;
    const cx = W / 2, cy = H / 2;
    const dx = sx - cx, dy = sy - cy;
    const ang = Math.atan2(dy, dx);
    if (onScreen) return { onScreen: true, x: sx, y: sy, ang };

    const halfW = (W / 2) - 72;
    const halfH = (H / 2) - 86;
    const cos = Math.cos(ang), sin = Math.sin(ang);
    const scaleX = Math.abs(cos) > 0.0001 ? halfW / Math.abs(cos) : Infinity;
    const scaleY = Math.abs(sin) > 0.0001 ? halfH / Math.abs(sin) : Infinity;
    const t = Math.min(scaleX, scaleY);
    return {
      onScreen: false,
      x: cx + cos * t,
      y: cy + sin * t,
      ang
    };
  }

  _renderTeammateAndPingArrows(ctx, W, H, camX, camY) {
    const lp = this.localPlayer;
    if (!lp) return;

    // 1. Off-Screen (or Downed) Teammate Directional Arrows!
    for (const p of this.players) {
      if (p === lp) continue;
      const distBlocks = Math.round(Math.hypot(p.x - lp.x, p.y - lp.y) / TILE_SIZE);
      const edge = this._clampWorldTargetToScreenEdge(p.x, p.y, camX, camY, W, H);
      if (!edge.onScreen || p.downed) {
        const col = p.downed ? '#FF4D36' : PLAYER_COLORS[(p.colorIdx || 0) % PLAYER_COLORS.length];
        const ax = edge.onScreen ? edge.x : edge.x;
        const ay = edge.onScreen ? edge.y - 62 : edge.y;
        const lbl = p.downed ? `救援 ${p.name}` : p.name;
        const sub = `${distBlocks}m · ${Math.ceil(p.hp)}HP`;
        this._drawDirectionalArrowBadge(
          ctx, ax, ay, edge.ang, col, lbl, sub,
          `player_${p.colorIdx || 0}_0`, Boolean(p.downed)
        );
      }
    }

    // 2. Active Tactical Ping Directional Arrows!
    for (const pg of this.pings) {
      const distBlocks = Math.round(Math.hypot(pg.x - lp.x, pg.y - lp.y) / TILE_SIZE);
      const edge = this._clampWorldTargetToScreenEdge(pg.x, pg.y, camX, camY, W, H);
      if (!edge.onScreen) {
        this._drawDirectionalArrowBadge(
          ctx, edge.x, edge.y, edge.ang,
          pg.color || '#FFD700',
          `📍 ${pg.name}`,
          `${distBlocks}m`,
          `player_${pg.colorIdx || 0}_0`,
          true
        );
      }
    }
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

    // Held Mainhand Weapon & Offhand Shield Sprite (Authentic 3D Baked Models + Fist!)
    const wpn = p.computed?.mainWpn;
    if (wpn && !p.downed) {
      const aim = p === this.localPlayer ? this.getAimAngle(p) : (p.remoteAim || 0);
      const mhSpr = wpn.id === 'bladed_shield' ? `shd_bladed_${p.bladedShieldElement || 'fire'}` : wpn.sprite;
      ctx.save();
      ctx.translate(p.x + Math.cos(aim) * 18, p.y + Math.sin(aim) * 18);
      ctx.rotate(aim + Math.PI / 4);
      ctx.drawImage(getSprite(mhSpr), -22, -22, 44, 44);
      ctx.restore();
    }
    const off = p.computed?.offWpn;
    if (off && !p.downed) {
      const shdSpr = off.id === 'bladed_shield' ? `shd_bladed_${p.bladedShieldElement || 'fire'}` : off.sprite;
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
    if (p === this.localPlayer && p.bowCharge > 0.02 && wpn?.category === 'bow') {
      const req = getEffectiveBowLoadTime(p);
      const pct = Math.min(1, p.bowCharge / Math.max(0.08, req));
      ctx.fillStyle = '#1A202C';
      ctx.fillRect(p.x - 24, p.y + 30, 48, 6);
      ctx.fillStyle = pct >= 0.99 ? '#FFD700' : '#63B3ED';
      ctx.fillRect(p.x - 24, p.y + 30, 48 * pct, 6);
    }

    // Teammate Overhead Colored Marker Arrow + HP Bar + Nameplate
    if (p !== this.localPlayer || p.downed) {
      const pCol = p.downed ? '#FC8181' : PLAYER_COLORS[(p.colorIdx || 0) % PLAYER_COLORS.length];
      // Overhead chevron arrow
      ctx.fillStyle = pCol;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y - 34);
      ctx.lineTo(p.x - 6, p.y - 42);
      ctx.lineTo(p.x + 6, p.y - 42);
      ctx.closePath();
      ctx.fill();

      // Teammate mini HP bar
      ctx.fillStyle = '#0D111A';
      ctx.fillRect(p.x - 20, p.y - 49, 40, 4);
      ctx.fillStyle = pCol;
      ctx.fillRect(p.x - 20, p.y - 49, 40 * Math.max(0, p.hp / Math.max(1, p.maxHp)), 4);

      ctx.fillStyle = '#000';
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'center';
      const txt = p.downed ? `${p.name} [救援 ${(p.reviveProgress || 0).toFixed(0)}/10]` : p.name;
      ctx.fillText(txt, p.x + 1, p.y - 52);
      ctx.fillStyle = pCol;
      ctx.fillText(txt, p.x, p.y - 53);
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

    // Co-op Players on Minimap (Colored by slot + white ring on local player)
    for (const p of this.players) {
      const col = PLAYER_COLORS[(p.colorIdx || 0) % PLAYER_COLORS.length];
      mctx.fillStyle = p.downed ? '#FF2222' : col;
      mctx.beginPath();
      mctx.arc(p.x * scale, p.y * scale, p === this.localPlayer ? 4 : 3.2, 0, Math.PI * 2);
      mctx.fill();
      if (p === this.localPlayer) {
        mctx.strokeStyle = '#FFFFFF';
        mctx.lineWidth = 1.5;
        mctx.stroke();
      }
    }

    // Active Ping Radar Rings on Minimap!
    for (const pg of this.pings) {
      const r = 3 + ((1 - (pg.life % 1.0)) * 8);
      mctx.strokeStyle = pg.color || '#FFD700';
      mctx.lineWidth = 1.5;
      mctx.beginPath();
      mctx.arc(pg.x * scale, pg.y * scale, r, 0, Math.PI * 2);
      mctx.stroke();
    }
  }
}

__exports.EFFECT_LABELS = EFFECT_LABELS;
__exports.DevasGameEngine = DevasGameEngine;
  };

  // ==================== MODULE: ./graphics/pixelArt.js ====================
  __factories["./graphics/pixelArt.js"] = function(__exports, __require) {
// Enhanced Pixel Art & Authentic Devas-Resource-Pack Asset Engine (imageSmoothingEnabled = false)
const { ELEMENTS } = __require("./constants.js");
const { PACK_ASSETS } = __require("./data/packAssets.js");

const spriteCache = new Map();
const flashCache = new Map();
const iconUrlCache = new Map();

// Pre-populate iconUrlCache with all baked Devas-Resource-Pack PNG Data URLs
for (const [k, uri] of Object.entries(PACK_ASSETS)) {
  iconUrlCache.set(k, uri);
}

function createCanvas(size = 64) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  return { c, ctx };
}

function p(ctx, x, y, w, h, color, scale = 2) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.floor(x) * scale, Math.floor(y) * scale, Math.ceil(w) * scale, Math.ceil(h) * scale);
}

function outlineCanvas(sourceCanvas, step = 2) {
  const size = sourceCanvas.width;
  const { c, ctx } = createCanvas(size);
  const sctx = sourceCanvas.getContext('2d');
  const img = sctx.getImageData(0, 0, size, size);
  const d = img.data;
  ctx.fillStyle = '#100e18';
  for (let y = 0; y < size; y += step) {
    for (let x = 0; x < size; x += step) {
      if (d[(y * size + x) * 4 + 3] > 20) continue;
      const neighbors = [[x - step, y], [x + step, y], [x, y - step], [x, y + step]];
      for (const [nx, ny] of neighbors) {
        if (nx >= 0 && nx < size && ny >= 0 && ny < size) {
          if (d[(ny * size + nx) * 4 + 3] > 120) {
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

function registerProceduralSprite(key, drawFn, size = 64, withOutline = true, exportIcon = true) {
  const { c, ctx } = createCanvas(size);
  drawFn(ctx);
  const finalCanvas = withOutline ? outlineCanvas(c, size >= 96 ? 3 : 2) : c;
  spriteCache.set(key, finalCanvas);
  flashCache.set(key, makeWhiteFlash(finalCanvas));
  if (exportIcon && !iconUrlCache.has(key)) {
    iconUrlCache.set(key, finalCanvas.toDataURL('image/png'));
  }
  return finalCanvas;
}

function registerPackSprite(key, dataUri, size = 64) {
  const { c, ctx } = createCanvas(size);
  spriteCache.set(key, c);
  flashCache.set(key, c);
  const img = new Image();
  const apply = () => {
    ctx.clearRect(0, 0, size, size);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(img, 0, 0, size, size);
    flashCache.set(key, makeWhiteFlash(c));
  };
  img.onload = apply;
  img.src = dataUri;
  if (img.complete && img.naturalWidth > 0) apply();
}

function getSprite(key) {
  return spriteCache.get(key) || spriteCache.get('wpn_fist') || spriteCache.get('slime_water');
}

function getFlashSprite(key) {
  return flashCache.get(key) || getSprite(key);
}

function getIconUrl(key) {
  return iconUrlCache.get(key) || iconUrlCache.get('cat_weapon') || '';
}

function initAllPixelSprites() {
  if (spriteCache.size > 0) return;

  // 0. Load ALL Authentic Devas-Resource-Pack Baked Models & Textures
  for (const [key, uri] of Object.entries(PACK_ASSETS)) {
    const sz = key.startsWith('eff_') || key.startsWith('cat_') || key.startsWith('ico_') || key.startsWith('kanji_') ? 32 : 64;
    registerPackSprite(key, uri, sz);
  }

  // 1. RICH SHADED BIOME GROUND TILES (64x64)
  const biomes = [
    { key: 'tile_grass',  base: '#2b5332', c1: '#33613b', c2: '#234529', blade: '#529e50', dot: '#86d66b' },
    { key: 'tile_forest', base: '#1b3828', c1: '#224532', c2: '#142b1f', blade: '#357350', dot: '#4fd1c5' },
    { key: 'tile_mine',   base: '#34323d', c1: '#3e3c4a', c2: '#282630', blade: '#555366', dot: '#90cdf4' },
    { key: 'tile_ruin',   base: '#251d33', c1: '#302642', c2: '#1b1526', blade: '#4c3a6e', dot: '#b794f4' }
  ];
  for (const b of biomes) {
    registerProceduralSprite(b.key, (ctx) => {
      p(ctx, 0, 0, 32, 32, b.base);
      const patches = [[2,3,5,4],[14,2,6,3],[23,8,5,5],[6,14,7,4],[18,17,6,4],[3,25,6,4],[22,25,6,5]];
      patches.forEach(([x, y, w, h], i) => p(ctx, x, y, w, h, i % 2 === 0 ? b.c1 : b.c2));
      const tufts = [[5,6],[11,11],[26,5],[8,21],[19,13],[27,21],[14,28]];
      tufts.forEach(([x, y], i) => {
        p(ctx, x, y, 1, 2, b.blade);
        if (i % 3 === 0) p(ctx, x + 1, y, 1, 1, b.dot);
      });
      if (b.key === 'tile_ruin') {
        p(ctx, 0, 0, 32, 1, '#392d52');
        p(ctx, 0, 0, 1, 32, '#392d52');
        p(ctx, 15, 15, 2, 2, '#6b46c1');
      } else if (b.key === 'tile_mine') {
        p(ctx, 15, 8, 3, 2, '#4a5568');
        p(ctx, 7, 24, 4, 2, '#4a5568');
      }
    }, 64, false, false);
  }

  // 2. COMPLEMENTARY WEAPON / SHIELD / UI PIXEL ICONS (Fist, Mace, Heavy Bow, Extra Shields, Materials, Stats)
  // Fist (徒手 1 DMG, 0 Cost)
  registerProceduralSprite('wpn_fist', (ctx) => {
    p(ctx, 9, 12, 14, 11, '#d69e2e');
    p(ctx, 10, 9, 3, 4, '#fbd38d');
    p(ctx, 14, 8, 3, 5, '#fbd38d');
    p(ctx, 18, 9, 3, 4, '#fbd38d');
    p(ctx, 21, 11, 3, 4, '#ecc94b');
    p(ctx, 8, 14, 3, 5, '#fbd38d');
    p(ctx, 10, 21, 12, 5, '#744210');
    p(ctx, 12, 22, 8, 2, '#ecc94b');
  });

  registerProceduralSprite('wpn_mace', (ctx) => {
    for (let i = 0; i < 13; i++) p(ctx, 6 + i, 25 - i, 2, 2, '#744210');
    p(ctx, 16, 5, 10, 10, '#4a5568');
    p(ctx, 17, 6, 8, 8, '#a0aec0');
    p(ctx, 19, 8, 4, 4, '#edf2f7');
    p(ctx, 15, 4, 2, 2, '#e2e8f0');
    p(ctx, 25, 4, 2, 2, '#e2e8f0');
    p(ctx, 25, 14, 2, 2, '#e2e8f0');
  });

  registerProceduralSprite('wpn_heavy_bow', (ctx) => {
    p(ctx, 9, 5, 2, 22, '#cbd5e0');
    p(ctx, 11, 4, 7, 3, '#4a5568');
    p(ctx, 17, 7, 5, 18, '#718096');
    p(ctx, 19, 9, 3, 14, '#cbd5e0');
    p(ctx, 11, 25, 7, 3, '#4a5568');
    p(ctx, 8, 15, 15, 2, '#ecc94b');
  });

  const extraShields = [
    { key: 'shd_bone',    c1: '#edf2f7', c2: '#cbd5e0', rim: '#718096' },
    { key: 'shd_rattan',  c1: '#975a16', c2: '#68d391', rim: '#744210' },
    { key: 'shd_bedrock', c1: '#2d3748', c2: '#4a5568', rim: '#1a202c' },
    { key: 'shd_mega',    c1: '#718096', c2: '#ecc94b', rim: '#2d3748' }
  ];
  for (const s of extraShields) {
    registerProceduralSprite(s.key, (ctx) => {
      p(ctx, 8, 5, 16, 17, s.rim);
      p(ctx, 10, 7, 12, 13, s.c1);
      p(ctx, 13, 9, 6, 9, s.c2);
      p(ctx, 10, 22, 12, 5, s.rim);
      p(ctx, 12, 22, 8, 3, s.c1);
    });
  }

  // Pixel Material & Stat Icons (32x32 / 64x64 — replaces ALL emojis!)
  registerProceduralSprite('mat_wood', (ctx) => {
    p(ctx, 5, 11, 22, 10, '#975a16');
    p(ctx, 7, 13, 18, 6, '#b7791f');
    p(ctx, 23, 11, 5, 10, '#fbd38d');
    p(ctx, 25, 14, 2, 4, '#975a16');
  });
  registerProceduralSprite('mat_stone', (ctx) => {
    p(ctx, 6, 10, 20, 14, '#718096');
    p(ctx, 8, 8, 15, 12, '#a0aec0');
    p(ctx, 10, 10, 7, 4, '#e2e8f0');
  });
  registerProceduralSprite('mat_iron', (ctx) => {
    p(ctx, 6, 11, 20, 10, '#a0aec0');
    p(ctx, 8, 9, 16, 10, '#e2e8f0');
    p(ctx, 10, 11, 10, 3, '#ffffff');
  });
  registerProceduralSprite('mat_bone', (ctx) => {
    p(ctx, 6, 7, 5, 5, '#edf2f7');
    p(ctx, 21, 20, 5, 5, '#edf2f7');
    for (let i = 0; i < 12; i++) p(ctx, 9 + i, 10 + i, 4, 3, '#e2e8f0');
  });
  for (const [ek, el] of Object.entries(ELEMENTS)) {
    registerProceduralSprite(`mat_crystal_${ek}`, (ctx) => {
      p(ctx, 12, 4, 8, 24, el.color);
      p(ctx, 8, 10, 16, 14, el.color);
      p(ctx, 14, 6, 3, 14, '#ffffff');
    });
  }

  // Gemstones, Tools & Coins
  registerProceduralSprite('ico_gold', (ctx) => {
    p(ctx, 7, 7, 18, 18, '#d69e2e');
    p(ctx, 9, 9, 14, 14, '#f6e05e');
    p(ctx, 14, 11, 4, 10, '#b7791f');
  });
  registerProceduralSprite('ico_cost', (ctx) => {
    p(ctx, 10, 5, 12, 22, '#38a169');
    p(ctx, 7, 9, 18, 14, '#48bb78');
    p(ctx, 12, 8, 5, 10, '#9ae6b4');
  });
  registerProceduralSprite('ico_ruby', (ctx) => {
    p(ctx, 9, 7, 14, 18, '#e0115f');
    p(ctx, 12, 9, 5, 8, '#feb2b2');
  });
  registerProceduralSprite('ico_sapphire', (ctx) => {
    p(ctx, 9, 7, 14, 18, '#2b6cb0');
    p(ctx, 12, 9, 5, 8, '#90cdf4');
  });
  registerProceduralSprite('ico_topaz', (ctx) => {
    p(ctx, 9, 7, 14, 18, '#d69e2e');
    p(ctx, 12, 9, 5, 8, '#fefcbf');
  });
  registerProceduralSprite('ico_aquamarine', (ctx) => {
    p(ctx, 8, 6, 16, 20, '#38b2ac');
    p(ctx, 11, 9, 6, 9, '#e6fffa');
  });
  registerProceduralSprite('ico_prism', (ctx) => {
    p(ctx, 13, 5, 6, 22, '#edf2f7');
    p(ctx, 9, 11, 14, 12, '#90cdf4');
    p(ctx, 12, 13, 4, 6, '#f687b3');
    p(ctx, 16, 13, 4, 6, '#68d391');
  });
  registerProceduralSprite('ico_whetstone', (ctx) => {
    p(ctx, 6, 12, 20, 9, '#718096');
    p(ctx, 8, 10, 16, 6, '#cbd5e0');
  });
  registerProceduralSprite('ico_feather', (ctx) => {
    for (let i = 0; i < 14; i++) p(ctx, 8 + i, 23 - i, 4, 3, '#68d391');
    for (let i = 0; i < 12; i++) p(ctx, 9 + i, 23 - i, 1, 1, '#ffffff');
  });
  registerProceduralSprite('ico_speed', (ctx) => {
    p(ctx, 10, 8, 10, 12, '#4fd1c5');
    p(ctx, 10, 18, 16, 6, '#81e6d9');
    p(ctx, 4, 11, 5, 2, '#f6e05e');
    p(ctx, 3, 16, 6, 2, '#f6e05e');
  });
  registerProceduralSprite('ico_stamina', (ctx) => {
    p(ctx, 14, 4, 7, 10, '#f6e05e');
    p(ctx, 10, 13, 12, 5, '#ecc94b');
    p(ctx, 11, 18, 7, 10, '#f6e05e');
  });

  // Directional Arrow Ping Icon
  registerProceduralSprite('ico_ping', (ctx) => {
    p(ctx, 13, 3, 6, 12, '#ffd700');
    p(ctx, 8, 12, 16, 4, '#ffd700');
    p(ctx, 10, 16, 12, 3, '#f6ad55');
    p(ctx, 13, 19, 6, 4, '#ed8936');
    p(ctx, 7, 25, 18, 3, '#63b3ed');
  });

  // 3. PLAYERS (5 Co-op Palettes, Detailed Shaded Adventurers)
  const playerColors = [
    { id: 0, cape: '#2b6cb0', trim: '#63b3ed', hair: '#ecc94b' },
    { id: 1, cape: '#c53030', trim: '#fc8181', hair: '#edf2f7' },
    { id: 2, cape: '#2f855a', trim: '#68d391', hair: '#fbd38d' },
    { id: 3, cape: '#805ad5', trim: '#b794f4', hair: '#feb2b2' },
    { id: 4, cape: '#d69e2e', trim: '#f6e05e', hair: '#4fd1c5' }
  ];
  for (const pc of playerColors) {
    for (let frame = 0; frame < 2; frame++) {
      registerProceduralSprite(`player_${pc.id}_${frame}`, (ctx) => {
        const bob = frame === 1 ? 1 : 0;
        p(ctx, 9, 27, 14, 3, 'rgba(0,0,0,0.38)');
        p(ctx, 8, 13 + bob, 16, 12, pc.cape);
        p(ctx, 9, 23 + bob, 14, 2, pc.trim);
        p(ctx, 11, 24 + (frame === 0 ? 0 : -1), 4, 4, '#4a3525');
        p(ctx, 17, 24 + (frame === 1 ? 0 : -1), 4, 4, '#4a3525');
        p(ctx, 11, 13 + bob, 10, 10, '#2d3748');
        p(ctx, 12, 14 + bob, 8, 7, '#a0aec0');
        p(ctx, 14, 15 + bob, 4, 4, '#edf2f7');
        p(ctx, 11, 20 + bob, 10, 2, '#744210');
        p(ctx, 15, 20 + bob, 2, 2, '#ecc94b');
        p(ctx, 11, 5 + bob, 10, 9, '#fbd38d');
        p(ctx, 10, 3 + bob, 12, 4, pc.hair);
        p(ctx, 9, 5 + bob, 3, 6, pc.hair);
        p(ctx, 20, 5 + bob, 3, 6, pc.hair);
        p(ctx, 13, 9 + bob, 2, 2, '#1a202c');
        p(ctx, 18, 9 + bob, 2, 2, '#1a202c');
      }, 64, true, frame === 0);
    }
  }

  registerProceduralSprite('mount_pegasus', (ctx) => {
    p(ctx, 6, 16, 20, 8, '#f7fafc');
    p(ctx, 21, 9, 6, 9, '#edf2f7');
    p(ctx, 24, 8, 5, 4, '#e2e8f0');
    p(ctx, 12, 14, 9, 4, '#ecc94b');
    p(ctx, 8, 24, 3, 5, '#cbd5e0');
    p(ctx, 21, 24, 3, 5, '#cbd5e0');
    p(ctx, 10, 10, 8, 6, '#fff570');
  }, 64, true, false);

  registerProceduralSprite('summon_bee', (ctx) => {
    p(ctx, 11, 13, 10, 6, '#ecc94b');
    p(ctx, 13, 13, 2, 6, '#1a202c');
    p(ctx, 17, 13, 2, 6, '#1a202c');
    p(ctx, 13, 8, 6, 5, '#bee3f8');
  }, 64, true, false);

  // 4. RESOURCE NODES & BUILDINGS (64x64)
  registerProceduralSprite('res_tree_oak', (ctx) => {
    p(ctx, 13, 19, 6, 10, '#744210');
    p(ctx, 6, 7, 20, 14, '#276749');
    p(ctx, 8, 4, 16, 13, '#38a169');
    p(ctx, 11, 5, 8, 6, '#68d391');
  });
  registerProceduralSprite('res_tree_mist', (ctx) => {
    p(ctx, 13, 19, 6, 10, '#44337a');
    p(ctx, 7, 6, 18, 15, '#285e61');
    p(ctx, 10, 3, 12, 11, '#38b2ac');
    p(ctx, 12, 5, 6, 5, '#81e6d9');
  });
  registerProceduralSprite('res_stone', (ctx) => {
    p(ctx, 5, 14, 22, 13, '#4a5568');
    p(ctx, 8, 10, 16, 13, '#718096');
    p(ctx, 10, 11, 9, 6, '#a0aec0');
    p(ctx, 12, 12, 4, 2, '#e2e8f0');
  });
  registerProceduralSprite('res_iron', (ctx) => {
    p(ctx, 5, 13, 22, 14, '#4a5568');
    p(ctx, 8, 9, 16, 14, '#718096');
    p(ctx, 10, 13, 4, 3, '#edf2f7');
    p(ctx, 17, 11, 5, 4, '#fbd38d');
    p(ctx, 14, 19, 5, 3, '#edf2f7');
  });
  for (const [ek, el] of Object.entries(ELEMENTS)) {
    registerProceduralSprite(`res_crystal_${ek}`, (ctx) => {
      p(ctx, 6, 22, 20, 6, '#2d3748');
      p(ctx, 12, 4, 8, 20, el.color);
      p(ctx, 7, 10, 6, 14, el.color);
      p(ctx, 19, 9, 6, 15, el.color);
      p(ctx, 14, 6, 2, 11, '#ffffff');
      p(ctx, 9, 12, 2, 7, '#ffffff');
    });
  }

  registerProceduralSprite('bld_campfire', (ctx) => {
    p(ctx, 7, 22, 18, 4, '#744210');
    p(ctx, 9, 20, 14, 5, '#975a16');
    p(ctx, 10, 9, 12, 12, '#ff4d36');
    p(ctx, 12, 12, 8, 9, '#ecc94b');
    p(ctx, 14, 14, 4, 6, '#ffffff');
  });
  registerProceduralSprite('bld_forge', (ctx) => {
    p(ctx, 5, 18, 22, 10, '#2d3748');
    p(ctx, 7, 12, 18, 7, '#718096');
    p(ctx, 9, 10, 14, 3, '#e2e8f0');
    p(ctx, 13, 3, 6, 6, '#36d6ff');
    p(ctx, 15, 4, 2, 3, '#ffffff');
  });
  registerProceduralSprite('bld_fence', (ctx) => {
    p(ctx, 4, 7, 5, 21, '#975a16');
    p(ctx, 23, 7, 5, 21, '#975a16');
    p(ctx, 2, 11, 28, 4, '#d69e2e');
    p(ctx, 2, 19, 28, 4, '#d69e2e');
  });
  registerProceduralSprite('bld_wall', (ctx) => {
    p(ctx, 3, 6, 26, 22, '#2d3748');
    p(ctx, 5, 8, 10, 8, '#a0aec0');
    p(ctx, 17, 8, 10, 8, '#718096');
    p(ctx, 5, 18, 22, 8, '#718096');
    p(ctx, 13, 12, 6, 6, '#63b3ed');
  });
  registerProceduralSprite('bld_bedrock_wall', (ctx) => {
    // Obsidian-dark reinforced bedrock bastion with glowing purple-gray seams & steel rivets
    p(ctx, 2, 4, 28, 24, '#0f1117');
    p(ctx, 4, 6, 24, 20, '#1e2430');
    p(ctx, 5, 7, 10, 8, '#2d3748');
    p(ctx, 17, 7, 10, 8, '#171923');
    p(ctx, 5, 17, 10, 8, '#171923');
    p(ctx, 17, 17, 10, 8, '#2d3748');
    p(ctx, 11, 11, 10, 10, '#4a5568');
    p(ctx, 13, 13, 6, 6, '#9f7aea');
    p(ctx, 15, 15, 2, 2, '#e9d8fd');
    // Corner rivets
    p(ctx, 4, 6, 2, 2, '#cbd5e0');
    p(ctx, 26, 6, 2, 2, '#cbd5e0');
    p(ctx, 4, 24, 2, 2, '#cbd5e0');
    p(ctx, 26, 24, 2, 2, '#cbd5e0');
  });
  registerProceduralSprite('bld_tree_cutter', (ctx) => {
    // Automated Timber Sawmill: oak frame + spinning silver circular sawblade + stacked logs
    p(ctx, 4, 17, 24, 11, '#744210');
    p(ctx, 6, 19, 20, 7, '#b7791f');
    p(ctx, 10, 7, 12, 12, '#cbd5e0');
    p(ctx, 12, 5, 8, 16, '#e2e8f0');
    p(ctx, 8, 9, 16, 8, '#a0aec0');
    p(ctx, 14, 11, 4, 4, '#2d3748');
    p(ctx, 15, 12, 2, 2, '#f6e05e');
    // Fresh cut green leaf & log accents
    p(ctx, 4, 13, 5, 4, '#48bb78');
    p(ctx, 23, 13, 5, 4, '#68d391');
  });
  registerProceduralSprite('bld_stone_miner', (ctx) => {
    // Automated Stone Quarry Extractor: steel derrick + heavy pickaxe jackhammer + stone hopper
    p(ctx, 4, 18, 24, 10, '#4a5568');
    p(ctx, 6, 20, 20, 6, '#718096');
    p(ctx, 9, 8, 14, 11, '#a0aec0');
    p(ctx, 11, 10, 10, 7, '#2d3748');
    // Jackhammer piston & ore light
    p(ctx, 14, 4, 4, 16, '#e2e8f0');
    p(ctx, 12, 4, 8, 3, '#ecc94b');
    p(ctx, 13, 21, 6, 6, '#cbd5e0');
    p(ctx, 15, 24, 2, 4, '#63b3ed');
  });
  registerProceduralSprite('bld_arrow_turret', (ctx) => {
    p(ctx, 8, 16, 16, 12, '#744210');
    p(ctx, 10, 10, 12, 8, '#b7791f');
    p(ctx, 5, 8, 22, 4, '#cbd5e0');
    p(ctx, 15, 3, 2, 11, '#ecc94b');
  });
  for (const ek of ['fire', 'water', 'wind', 'earth']) {
    const col = ELEMENTS[ek].color;
    registerProceduralSprite(`bld_tower_${ek}`, (ctx) => {
      p(ctx, 8, 18, 16, 10, '#2d3748');
      p(ctx, 10, 12, 12, 8, '#4a5568');
      p(ctx, 10, 3, 12, 11, col);
      p(ctx, 14, 5, 4, 6, '#ffffff');
    });
  }
  registerProceduralSprite('bld_totem', (ctx) => {
    p(ctx, 10, 8, 12, 20, '#6b46c1');
    p(ctx, 6, 11, 20, 5, '#ecc94b');
    p(ctx, 12, 3, 8, 7, '#63b3ed');
  });
  registerProceduralSprite('bld_drill', (ctx) => {
    p(ctx, 6, 7, 20, 14, '#d69e2e');
    p(ctx, 9, 9, 14, 8, '#2d3748');
    p(ctx, 11, 21, 10, 8, '#cbd5e0');
    p(ctx, 14, 24, 4, 5, '#ffffff');
  });
  registerProceduralSprite('bld_altar', (ctx) => {
    p(ctx, 4, 20, 24, 8, '#1a202c');
    p(ctx, 7, 14, 18, 7, '#553c9a');
    p(ctx, 11, 4, 10, 10, '#cc1111');
    p(ctx, 14, 6, 4, 5, '#fff570');
  });

  // 5. MONSTERS (64x64)
  const slimes = [
    { key: 'slime_water', c1: '#36d6ff', c2: '#ebf8ff' },
    { key: 'slime_earth', c1: '#68d391', c2: '#c6f6d5' },
    { key: 'slime_fire',  c1: '#ff4d36', c2: '#fbd38d' }
  ];
  for (const s of slimes) {
    registerProceduralSprite(s.key, (ctx) => {
      p(ctx, 6, 14, 20, 12, s.c1);
      p(ctx, 9, 10, 14, 5, s.c1);
      p(ctx, 9, 12, 6, 3, s.c2);
      p(ctx, 11, 18, 3, 3, '#1a202c');
      p(ctx, 18, 18, 3, 3, '#1a202c');
    }, 64, true, false);
  }
  registerProceduralSprite('mob_goblin', (ctx) => {
    p(ctx, 10, 14, 12, 11, '#744210');
    p(ctx, 9, 6, 14, 9, '#48bb78');
    p(ctx, 5, 8, 4, 3, '#48bb78');
    p(ctx, 23, 8, 4, 3, '#48bb78');
    p(ctx, 12, 9, 2, 2, '#e53e3e');
    p(ctx, 18, 9, 2, 2, '#e53e3e');
    p(ctx, 22, 12, 4, 10, '#a0aec0');
  }, 64, true, false);
  registerProceduralSprite('mob_wind_sprite', (ctx) => {
    p(ctx, 9, 8, 14, 14, '#55ff66');
    p(ctx, 4, 11, 24, 6, '#9ae6b4');
    p(ctx, 12, 12, 3, 3, '#1a202c');
    p(ctx, 17, 12, 3, 3, '#1a202c');
  }, 64, true, false);
  registerProceduralSprite('mob_skeleton_mage', (ctx) => {
    p(ctx, 9, 13, 14, 14, '#553c9a');
    p(ctx, 11, 5, 10, 9, '#edf2f7');
    p(ctx, 13, 8, 2, 2, '#9b4dff');
    p(ctx, 17, 8, 2, 2, '#9b4dff');
    p(ctx, 24, 6, 3, 20, '#805ad5');
    p(ctx, 23, 4, 5, 5, '#ff4d36');
  }, 64, true, false);
  registerProceduralSprite('mob_golem', (ctx) => {
    p(ctx, 6, 8, 20, 18, '#718096');
    p(ctx, 3, 11, 6, 13, '#4a5568');
    p(ctx, 23, 11, 6, 13, '#4a5568');
    p(ctx, 11, 11, 4, 3, '#ba6630');
    p(ctx, 17, 11, 4, 3, '#ba6630');
    p(ctx, 13, 16, 6, 6, '#ecc94b');
  }, 64, true, false);
  registerProceduralSprite('mob_lux_sentinel', (ctx) => {
    p(ctx, 9, 7, 14, 19, '#ecc94b');
    p(ctx, 4, 9, 24, 6, '#fff570');
    p(ctx, 13, 11, 6, 6, '#ffffff');
  }, 64, true, false);
  registerProceduralSprite('mob_void_wraith', (ctx) => {
    p(ctx, 8, 6, 16, 20, '#322659');
    p(ctx, 10, 9, 12, 14, '#805ad5');
    p(ctx, 12, 11, 3, 3, '#ff4d36');
    p(ctx, 17, 11, 3, 3, '#ff4d36');
  }, 64, true, false);
  registerProceduralSprite('mob_wave_sensor', (ctx) => {
    p(ctx, 6, 10, 20, 12, '#2b6cb0');
    p(ctx, 9, 6, 14, 20, '#3182ce');
    p(ctx, 4, 13, 24, 6, '#ecc94b');
    p(ctx, 11, 11, 10, 10, '#fff570');
    p(ctx, 14, 13, 4, 6, '#1a202c');
    p(ctx, 15, 14, 2, 2, '#ff4d36');
  }, 64, true, false);

  // 6. EXPANDED 10 DISTINCT BOSSES (96x96 = 32x32 logical grid at scale 3)
  const bossDraws = {
    boss_colossus: (ctx) => {
      p(ctx, 5, 6, 22, 22, '#4a5568', 3);
      p(ctx, 2, 9, 6, 16, '#2d3748', 3);
      p(ctx, 24, 9, 6, 16, '#2d3748', 3);
      p(ctx, 9, 3, 14, 6, '#ff4d36', 3);
      p(ctx, 10, 12, 4, 3, '#fff570', 3);
      p(ctx, 18, 12, 4, 3, '#fff570', 3);
      p(ctx, 12, 18, 8, 7, '#36d6ff', 3);
    },
    boss_selene: (ctx) => {
      p(ctx, 8, 8, 16, 20, '#2a4365', 3);
      p(ctx, 4, 10, 24, 10, '#36d6ff', 3);
      p(ctx, 11, 4, 10, 8, '#ebf8ff', 3);
      p(ctx, 12, 8, 3, 2, '#9b4dff', 3);
      p(ctx, 17, 8, 3, 2, '#9b4dff', 3);
      p(ctx, 6, 2, 20, 3, '#fff570', 3);
    },
    boss_pegasus: (ctx) => {
      p(ctx, 4, 12, 24, 11, '#f7fafc', 3);
      p(ctx, 2, 5, 12, 9, '#fff570', 3);
      p(ctx, 18, 4, 9, 10, '#edf2f7', 3);
      p(ctx, 23, 2, 4, 4, '#ecc94b', 3);
      p(ctx, 11, 13, 10, 5, '#63b3ed', 3);
      p(ctx, 7, 23, 4, 6, '#cbd5e0', 3);
      p(ctx, 21, 23, 4, 6, '#cbd5e0', 3);
    },
    boss_muramasa: (ctx) => {
      p(ctx, 8, 8, 16, 20, '#1a202c', 3);
      p(ctx, 6, 4, 20, 6, '#9b4dff', 3);
      p(ctx, 9, 2, 3, 5, '#ff4d36', 3);
      p(ctx, 20, 2, 3, 5, '#ff4d36', 3);
      p(ctx, 11, 10, 3, 3, '#ff4d36', 3);
      p(ctx, 18, 10, 3, 3, '#ff4d36', 3);
      p(ctx, 25, 4, 4, 24, '#e53e3e', 3);
    },
    boss_jormungandr: (ctx) => {
      p(ctx, 5, 16, 22, 11, '#276749', 3);
      p(ctx, 8, 7, 16, 12, '#38a169', 3);
      p(ctx, 10, 3, 12, 6, '#68d391', 3);
      p(ctx, 11, 7, 3, 3, '#9b4dff', 3);
      p(ctx, 18, 7, 3, 3, '#9b4dff', 3);
      p(ctx, 12, 11, 2, 4, '#ffffff', 3);
      p(ctx, 18, 11, 2, 4, '#ffffff', 3);
    },
    boss_shamash: (ctx) => {
      p(ctx, 6, 7, 20, 21, '#b7791f', 3);
      p(ctx, 3, 3, 26, 5, '#fff570', 3);
      p(ctx, 9, 9, 14, 14, '#ecc94b', 3);
      p(ctx, 12, 12, 8, 8, '#ff4d36', 3);
      p(ctx, 14, 14, 4, 4, '#ffffff', 3);
    },
    boss_hive_queen: (ctx) => {
      p(ctx, 3, 8, 26, 9, '#bee3f8', 3);
      p(ctx, 8, 10, 16, 17, '#ecc94b', 3);
      p(ctx, 8, 14, 16, 3, '#1a202c', 3);
      p(ctx, 8, 20, 16, 3, '#1a202c', 3);
      p(ctx, 11, 4, 10, 7, '#d69e2e', 3);
      p(ctx, 12, 6, 3, 3, '#e53e3e', 3);
      p(ctx, 17, 6, 3, 3, '#e53e3e', 3);
    },
    boss_waltz: (ctx) => {
      p(ctx, 6, 10, 20, 18, '#553c9a', 3);
      p(ctx, 9, 13, 14, 15, '#9b4dff', 3);
      p(ctx, 11, 4, 10, 8, '#edf2f7', 3);
      p(ctx, 11, 6, 10, 3, '#1a202c', 3);
      p(ctx, 13, 7, 2, 2, '#f687b3', 3);
      p(ctx, 17, 7, 2, 2, '#f687b3', 3);
    },
    boss_destroyer_dragon: (ctx) => {
      p(ctx, 2, 8, 28, 12, '#742a2a', 3);
      p(ctx, 9, 7, 14, 20, '#1a202c', 3);
      p(ctx, 11, 3, 10, 8, '#cc1111', 3);
      p(ctx, 9, 1, 3, 4, '#ecc94b', 3);
      p(ctx, 20, 1, 3, 4, '#ecc94b', 3);
      p(ctx, 12, 6, 3, 2, '#fff570', 3);
      p(ctx, 17, 6, 3, 2, '#fff570', 3);
      p(ctx, 13, 13, 6, 8, '#ff4d36', 3);
    },
    boss_proto_destroyer: (ctx) => {
      p(ctx, 5, 5, 22, 22, '#1a202c', 3);
      p(ctx, 3, 11, 26, 10, '#cc1111', 3);
      p(ctx, 9, 9, 14, 14, '#742a2a', 3);
      p(ctx, 12, 12, 8, 8, '#fff570', 3);
      p(ctx, 14, 14, 4, 4, '#ffffff', 3);
    }
  };
  for (const [bKey, fn] of Object.entries(bossDraws)) {
    registerProceduralSprite(bKey, fn, 96, true, true);
  }
}

__exports.getSprite = getSprite;
__exports.getFlashSprite = getFlashSprite;
__exports.getIconUrl = getIconUrl;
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
    onHostStartRun: (seed, roster) => ui._enterRunWithSeed(seed, roster)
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
// 1-5 Player Real-Time Co-op Networking (Authoritative Host Room Protocol + Keepalive + Local Multi-Tab Fallback)
const { MAX_PLAYERS } = __require("./constants.js");

class CoopNetworkManager {
  constructor() {
    this.roomCode = '';
    this.playerId = 'p_' + Math.random().toString(36).slice(2, 9);
    this.localName = '冒險者';
    this.localColorIdx = 0;
    this.hostId = this.playerId;
    this.isHost = true;
    this.connected = false;
    this.mode = 'solo'; // 'solo' | 'ws' | 'local_tabs'
    this.ws = null;
    this.bc = null;

    this.roster = []; // Full ordered list [{ playerId, name, colorIdx, isHost }]
    this.peers = new Map(); // Other players only: playerId -> { playerId, name, colorIdx, isHost }

    // Multi-listener support so UI Lobby AND Game Engine never overwrite each other!
    this._listeners = new Set();
    this.onRosterChange = null;
    this.onError = null;
  }

  // Subscribe to network events (returns unsubscribe fn)
  addEventListener(fn) {
    this._listeners.add(fn);
    return () => this._listeners.delete(fn);
  }

  _emitEvent(msg) {
    for (const fn of this._listeners) {
      try { fn(msg); } catch (e) { console.error('Net listener error:', e); }
    }
  }

  disconnect() {
    if (this.ws) {
      try {
        if (this.ws.readyState === 1) {
          this.ws.send(JSON.stringify({ type: 'leave_room', playerId: this.playerId }));
        }
        this.ws.close();
      } catch {}
      this.ws = null;
    }
    if (this.bc) {
      try {
        this.bc.postMessage({ type: 'peer_leave', senderId: this.playerId, room: this.roomCode });
        this.bc.close();
      } catch {}
      this.bc = null;
    }
    this.peers.clear();
    this.roster = [];
    this.connected = false;
    this.mode = 'solo';
    this.roomCode = '';
    this.hostId = this.playerId;
    this.isHost = true;
    this.localColorIdx = 0;
    this.onRosterChange?.([], true, []);
  }

  connectRoom(roomCode, playerName, asHost = true, onStatus) {
    this.disconnect();
    this.roomCode = (roomCode || 'DEVAS1').trim().toUpperCase().slice(0, 8);
    this.localName = (playerName || '冒險者').trim().slice(0, 16) || '冒險者';
    this.isHost = asHost;

    if (location.protocol.startsWith('http')) {
      const wsProto = location.protocol === 'https:' ? 'wss:' : 'ws:';
      const url = `${wsProto}//${location.host}/ws`;
      try {
        const ws = new WebSocket(url);
        let opened = false;
        const fallbackTimer = setTimeout(() => {
          if (!opened) {
            try { ws.close(); } catch {}
            this._connectBroadcastFallback(this.localName, asHost, onStatus);
          }
        }, 2200);

        ws.onopen = () => {
          opened = true;
          clearTimeout(fallbackTimer);
          this.ws = ws;
          this.mode = 'ws';
          ws.send(JSON.stringify({
            type: asHost ? 'create_room' : 'join_room',
            room: this.roomCode,
            playerId: this.playerId,
            name: this.localName,
            wantHost: asHost
          }));
          onStatus?.(`連線至伺服器驗證房間 [${this.roomCode}] 中...`);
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
            this._connectBroadcastFallback(this.localName, asHost, onStatus);
          }
        };
        ws.onclose = () => {
          if (this.mode === 'ws' && this.connected) {
            this.connected = false;
            this.isHost = true;
            this.roster = [];
            this.peers.clear();
            onStatus?.('已與連線伺服器斷開連線');
            this.onRosterChange?.([], true, []);
          }
        };
        return;
      } catch {
        this._connectBroadcastFallback(this.localName, asHost, onStatus);
        return;
      }
    }

    this._connectBroadcastFallback(this.localName, asHost, onStatus);
  }

  _connectBroadcastFallback(playerName, asHost, onStatus) {
    if (typeof BroadcastChannel === 'undefined') {
      onStatus?.('單機離線模式 (執行 start_game.bat 可開啟五人跨電腦連線)');
      return;
    }
    this.bc = new BroadcastChannel('devas_coop_room_' + this.roomCode);
    this.connected = true;
    this.mode = 'local_tabs';
    this.hostId = asHost ? this.playerId : null;
    this.isHost = asHost;
    this.localColorIdx = asHost ? 0 : (1 + Math.floor(Math.random() * 4));
    this._rebuildLocalTabRoster();

    this.bc.onmessage = (ev) => this._handleMessage(ev.data, onStatus);
    this.send({
      type: 'peer_hello',
      room: this.roomCode,
      playerId: this.playerId,
      name: playerName,
      isHost: this.isHost,
      colorIdx: this.localColorIdx
    });
    onStatus?.(
      asHost
        ? `已建立本機多分頁房間 [${this.roomCode}] (您是房主)`
        : `已加入本機多分頁房間 [${this.roomCode}] (等待房主開始)`
    );
  }

  _rebuildLocalTabRoster() {
    const all = [
      { playerId: this.playerId, name: this.localName, colorIdx: this.localColorIdx, isHost: this.isHost },
      ...Array.from(this.peers.values())
    ];
    all.forEach((p, idx) => { if (p.colorIdx === undefined) p.colorIdx = idx % 5; });
    this.roster = all;
    this.onRosterChange?.(Array.from(this.peers.values()), this.isHost, this.roster);
  }

  requestHostStartRun(seed) {
    if (!this.connected) return true; // Solo mode
    if (!this.isHost) {
      this.onError?.('只有房主 (👑) 可以開始遊戲！');
      return false;
    }
    if (this.mode === 'ws' && this.ws?.readyState === 1) {
      this.ws.send(JSON.stringify({
        type: 'host_start_run',
        room: this.roomCode,
        playerId: this.playerId,
        seed
      }));
      return true;
    }
    if (this.mode === 'local_tabs' && this.bc) {
      const msg = {
        type: 'host_start_run',
        senderId: this.playerId,
        room: this.roomCode,
        hostId: this.playerId,
        seed,
        players: this.roster
      };
      this.bc.postMessage(msg);
      this._emitEvent(msg);
      return true;
    }
    return false;
  }

  notifyHostEndRun() {
    if (this.connected && this.isHost) {
      this.send({ type: 'host_end_run' });
    }
  }

  send(payload) {
    if (!this.connected) return;
    const msg = {
      ...payload,
      senderId: this.playerId,
      senderName: this.localName,
      senderColorIdx: this.localColorIdx,
      room: this.roomCode
    };
    if (this.mode === 'ws' && this.ws?.readyState === 1) {
      this.ws.send(JSON.stringify(msg));
    } else if (this.mode === 'local_tabs' && this.bc) {
      this.bc.postMessage(msg);
    }
  }

  _applyServerRoster(msg) {
    this.connected = true;
    this.hostId = msg.hostId;
    this.isHost = msg.hostId === this.playerId;
    this.roster = (msg.players || []).map((p, idx) => ({
      playerId: p.playerId,
      name: p.name || `隊友_${idx + 1}`,
      colorIdx: p.colorIdx ?? (idx % 5),
      isHost: p.playerId === msg.hostId
    }));
    const me = this.roster.find(p => p.playerId === this.playerId);
    if (me) this.localColorIdx = me.colorIdx;

    this.peers.clear();
    for (const p of this.roster) {
      if (p.playerId !== this.playerId) {
        this.peers.set(p.playerId, p);
      }
    }
    this.onRosterChange?.(Array.from(this.peers.values()), this.isHost, this.roster);
  }

  _handleMessage(msg, onStatus) {
    if (!msg) return;

    if (msg.type === 'server_ping') {
      if (this.ws?.readyState === 1) {
        this.ws.send(JSON.stringify({ type: 'client_pong', t: msg.t }));
      }
      return;
    }

    if (msg.type === 'room_error' || msg.type === 'room_full') {
      const reason = msg.reason || '房間無法加入！';
      onStatus?.(`⚠️ ${reason}`);
      this.onError?.(reason);
      this.disconnect();
      return;
    }

    if (msg.type === 'join_accepted' || msg.type === 'room_roster') {
      this._applyServerRoster(msg);
      this._emitEvent(msg);
      return;
    }

    // Authoritative Host Start Run arrives for BOTH Host & Peers on WS!
    if (msg.type === 'host_start_run') {
      if (msg.players) this._applyServerRoster(msg);
      this._emitEvent(msg);
      return;
    }

    if (msg.senderId === this.playerId) return;

    // BroadcastChannel local multi-tab discovery
    if (msg.type === 'peer_hello') {
      if (this.peers.size + 1 < MAX_PLAYERS) {
        if (msg.isHost) {
          this.hostId = msg.senderId;
          this.isHost = false;
        }
        this.peers.set(msg.senderId, {
          playerId: msg.senderId,
          name: msg.name,
          colorIdx: msg.colorIdx ?? ((this.peers.size + 1) % 5),
          isHost: Boolean(msg.isHost)
        });
        this.send({
          type: 'peer_ack',
          name: this.localName,
          isHost: this.isHost,
          colorIdx: this.localColorIdx
        });
        this._rebuildLocalTabRoster();
      }
      return;
    }

    if (msg.type === 'peer_ack') {
      if (!this.peers.has(msg.senderId) && this.peers.size + 1 < MAX_PLAYERS) {
        if (msg.isHost) {
          this.hostId = msg.senderId;
          this.isHost = false;
        }
        this.peers.set(msg.senderId, {
          playerId: msg.senderId,
          name: msg.name,
          colorIdx: msg.colorIdx ?? ((this.peers.size + 1) % 5),
          isHost: Boolean(msg.isHost)
        });
        this._rebuildLocalTabRoster();
      }
      return;
    }

    if (msg.type === 'peer_leave') {
      this.peers.delete(msg.senderId);
      if (this.hostId === msg.senderId && this.peers.size === 0) {
        this.isHost = true;
        this.hostId = this.playerId;
      }
      this._rebuildLocalTabRoster();
      this._emitEvent({ type: 'room_roster', hostId: this.hostId, players: this.roster });
      return;
    }

    this._emitEvent(msg);
  }
}

__exports.CoopNetworkManager = CoopNetworkManager;
  };

  // ==================== MODULE: ./systems/buildCraftSystem.js ====================
  __factories["./systems/buildCraftSystem.js"] = function(__exports, __require) {
// Grid Building System ([B]) & Elemental Crystal Forging System ([C])
const { TILE_SIZE, WORLD_TILES, ELEMENTS, MAX_MAIN_WEAPONS, MAX_OFFHANDS, MANA_REGEN_MULT } = __require("./constants.js");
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
    bossHitsLeft: bDef.bossHits || 0,
    maxBossHits: bDef.bossHits || 0,
    solid: bDef.solid,
    radius: bDef.radius || 0,
    range: bDef.range || 0,
    fireRate: bDef.fireRate || 1.0,
    fireCd: 0.2,
    dmg: bDef.dmg || 0,
    element: bDef.element || null,
    em: bDef.em || 0,
    drillTimer: bDef.drillInterval || 9.0,
    harvestTimer: bDef.harvestInterval || 5.0,
    ownerId: player.id,
    flashTimer: 0,
    _localPlacedAt: Date.now()
  };
  game.buildings.push(bld);
  game.spawnBurstParticles(cx, cy, '#68D391', 12);
  game.spawnFloatingText(cx, cy - 28, `建造：${bDef.name}`, '#68D391', true);

  // Placing a Boss Altar immediately summons a Boss wave!
  // Host summons directly; non-host sends explicit request_altar_boss RPC so Host always spawns & syncs it!
  if (buildingId === 'boss_altar') {
    game.selectedBuildId = null;
    if (!game.net?.connected || game.net?.isHost) {
      game.summonAltarBoss(cx, cy);
    } else {
      game.broadcastNetEvent?.({ type: 'request_altar_boss', x: cx, y: cy });
      game.ui?.showToast?.('⏳ 討伐祭壇已啟動，正在召喚首領...');
    }
  }

  game.broadcastNetEvent?.({ type: 'place_building', bld, resources: game.sharedResources });
  return true;
}

function applyBossBuildingHit(b, game, destroyLabel = '💥 首領彈幕摧毀建築!') {
  if (!b || b.hp <= 0) return false;
  const maxHits = b.maxBossHits || (b.type === 'bedrock_wall' ? 5 : 1);
  if (maxHits > 1) {
    const curHits = (b.bossHitsLeft != null && b.bossHitsLeft > 0) ? b.bossHitsLeft : maxHits;
    const nextHits = curHits - 1;
    b.bossHitsLeft = nextHits;
    b.maxBossHits = maxHits;
    if (nextHits > 0) {
      b.hp = Math.max(1, Math.round((nextHits / maxHits) * (b.maxHp || 2500)));
      b.flashTimer = 0.16;
      game.spawnBurstParticles?.(b.x, b.y, '#9F7AEA', 10);
      game.spawnFloatingText?.(b.x, b.y - 24, `🧱 基岩防禦 (${nextHits}/${maxHits})`, '#D6BCFA', true);
      return false; // Survived!
    }
    b.hp = 0;
    game.createExplosionRing?.(b.x, b.y, 76, '#9F7AEA');
    game.spawnBurstParticles?.(b.x, b.y, '#FF4D36', 18);
    game.spawnFloatingText?.(b.x, b.y - 22, '💥 基岩城牆被首領擊碎!', '#FF4D36', true);
    return true;
  }
  b.hp = 0;
  game.createExplosionRing?.(b.x, b.y, 68, '#FF4D36');
  game.spawnBurstParticles?.(b.x, b.y, '#FF4D36', 14);
  game.spawnFloatingText?.(b.x, b.y - 22, destroyLabel, '#FF4D36', true);
  return true;
}

function updateBuildings(dt, game) {
  const isAuthHost = !game.net?.connected || game.net?.isHost;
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
          p.mana = Math.min(p.maxMana || 10000, p.mana + 250 * MANA_REGEN_MULT * dt);
        }
      }
      for (const m of game.monsters) {
        if (!m.dead && Math.hypot(m.x - b.x, m.y - b.y) <= b.radius) {
          m.effects.totem_shred = 0.5;
        }
      }
    }

    // 3. Automated Resource Harvesters (Tree Cutter, Stone Miner & Crystal Drill)
    if (b.type === 'tree_cutter') {
      b.harvestTimer = (b.harvestTimer ?? 5.0) - dt;
      if (b.harvestTimer <= 0) {
        b.harvestTimer = 5.0;
        if (isAuthHost) {
          game.sharedResources.wood = (game.sharedResources.wood || 0) + 3;
          game.spawnFloatingText(b.x, b.y - 28, `🪓 伐木機 +3 木材`, '#68D391', true);
          game.spawnBurstParticles(b.x, b.y, '#68D391', 5);
          if (game.net?.connected) game.net.send({ type: 'sync_resources', resources: game.sharedResources });
        }
      }
    }

    if (b.type === 'stone_miner') {
      b.harvestTimer = (b.harvestTimer ?? 5.0) - dt;
      if (b.harvestTimer <= 0) {
        b.harvestTimer = 5.0;
        if (isAuthHost) {
          game.sharedResources.stone = (game.sharedResources.stone || 0) + 3;
          const bonusIron = Math.random() < 0.45 ? 1 : 0;
          if (bonusIron) game.sharedResources.iron = (game.sharedResources.iron || 0) + 1;
          game.spawnFloatingText(
            b.x, b.y - 28,
            bonusIron ? `⛏ 採石機 +3 石礦 & +1 鐵礦` : `⛏ 採石機 +3 石礦`,
            '#CBD5E0', true
          );
          game.spawnBurstParticles(b.x, b.y, '#CBD5E0', 5);
          if (game.net?.connected) game.net.send({ type: 'sync_resources', resources: game.sharedResources });
        }
      }
    }

    if (b.type === 'crystal_drill') {
      b.drillTimer -= dt;
      if (b.drillTimer <= 0) {
        b.drillTimer = 9.0;
        if (isAuthHost) {
          const biome = game.world.getBiomeAtPx(b.x, b.y);
          const pool = biome >= 3
            ? ['crystal_light', 'crystal_dark', 'crystal_fire', 'crystal_water']
            : ['crystal_fire', 'crystal_water', 'crystal_wind', 'crystal_earth'];
          const pick = pool[Math.floor(Math.random() * pool.length)];
          game.sharedResources[pick] = (game.sharedResources[pick] || 0) + 2;
          game.sharedResources.iron = (game.sharedResources.iron || 0) + 2;
          game.spawnFloatingText(b.x, b.y - 32, `鑽探產出 +2 魔晶 & +2 鐵礦`, '#F6E05E', true);
          if (game.net?.connected) game.net.send({ type: 'sync_resources', resources: game.sharedResources });
          // Attract a small raider pack toward the drill
          game.spawnDrillRaiders?.(b.x, b.y);
        }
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
  const isMetaUnlocked = recipe.type === 'weapon' && (game.meta?.unlockedWeapons || []).includes(recipe.weaponId);

  if (!isMetaUnlocked && recipe.requiresForge && !isNearArcaneForge(player, game.buildings)) {
    return { ok: false, msg: '需靠近已建造的「奧術鍛造台」才可鍛造精良/史詩裝備！' };
  }
  if (!isMetaUnlocked && !hasResources(game.sharedResources, recipe.cost)) {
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

    if (!isMetaUnlocked) {
      spendResources(game.sharedResources, recipe.cost);
      // Unlock for permanent extraction (<= Epic always extracted even on wipe!)
      game.unlockWeaponForExtraction(wId);
    }

    const maxCost = game.getPlayerMaxCost ? game.getPlayerMaxCost(player) : 20;

    // Auto-equip if slot & effective Max Cost permit; otherwise store in Unlimited In-Run Backpack!
    let equippedWhere = '局內背包';
    if (wDef.category === 'shield') {
      if (player.loadout.offhands.length < MAX_OFFHANDS && canFitInCost(player.loadout, wDef.cost, maxCost)) {
        player.loadout.offhands.push(wId);
        equippedWhere = '副手裝備欄';
      } else {
        player.backpack.weapons.push(wId);
      }
    } else {
      if (player.loadout.mainWeapons.length < MAX_MAIN_WEAPONS && canFitInCost(player.loadout, wDef.cost, maxCost)) {
        player.loadout.mainWeapons.push(wId);
        equippedWhere = '主武器快捷欄';
      } else {
        player.backpack.weapons.push(wId);
      }
    }

    game.recomputePlayer(player);
    game.spawnFloatingText(player.x, player.y - 40, `${isMetaUnlocked ? '免素材重鑄' : '鍛造成功'}：${wDef.name}!`, '#FFAA00', true);
    game.spawnBurstParticles(player.x, player.y, '#FFAA00', 18);
    return {
      ok: true,
      msg: isMetaUnlocked
        ? `✨ 已免素材重鑄已解鎖武器「${wDef.name}」→ 放入${equippedWhere}！`
        : `成功鍛造「${wDef.name}」→ 已放入${equippedWhere}（並登錄永久帶出）！`
    };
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
__exports.applyBossBuildingHit = applyBossBuildingHit;
__exports.updateBuildings = updateBuildings;
__exports.executeCraftingRecipe = executeCraftingRecipe;
  };

  // ==================== MODULE: ./systems/combatSystem.js ====================
  __factories["./systems/combatSystem.js"] = function(__exports, __require) {
// Lore-Exact Devas Combat System (cross-checked against lore/en_us.json & lore/zh_tw.json)
// Supports LMB, RMB Subtype/Bow/Hive Skills, [F] Shield Block & Perfect Parry,
// Single [E], Double-Tap [E], and Double-Tap + Hold [E] (Cagebirds)!

const { ELEMENTS, ELEMENT_KEYS, CLASSICAL_ELEMENTS, ATK_INTERVAL_MULT, BOW_LT_FACTOR, MELEE_DMG_MULT, WAND_INTERVAL_FACTOR } = __require("./constants.js");
const { BLOCK, MS_TO_PX } = __require("./data/weapons.js");
const { SPELL_MAP, GADGET_MAP, ULTIMATE_MAP } = __require("./data/items_perks.js");
const { bossDebuffDur } = __require("./engine/elementSystem.js");

function getEffectiveBowLoadTime(player) {
  const st = player.computed;
  const wpn = st.mainWpn;
  const ms = wpn.stats || {};
  const ultDestroyer = player.effects?.ult_destroyer > 0;
  let reqLoad = (ms.loadTime || 1.2) * st.loadTimeMult * BOW_LT_FACTOR;
  if (st.activeAbId === 'heavy_arrow') reqLoad += 0.4 * BOW_LT_FACTOR;
  if (wpn.id === 'destroyer' && !st.destroyerSealed && !ultDestroyer) {
    reqLoad = Math.max(0.08, reqLoad - 1.0 * BOW_LT_FACTOR);
  }
  if (ultDestroyer) reqLoad = 2.0 * BOW_LT_FACTOR;
  return Math.max(0.08, reqLoad);
}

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
      player.atkCd = ms.atkSpd * st.atkSpdMult * WAND_INTERVAL_FACTOR;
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
    player.atkCd = (ms.atkSpd || 0.65) * st.atkSpdMult * WAND_INTERVAL_FACTOR;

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
      // Hit ALL monsters along the beam line (full piercing ray!)
      for (const m of game.monsters) {
        if (m.dead) continue;
        if (pointToSegmentDist(m.x, m.y, player.x, player.y, ex, ey) <= m.radius + 18) {
          game.applyPlayerAttackToMonster(player, m, wandBaseDmg, st.em, 0.35);
        }
      }
      return;
    }

    // 2C. Healing Wand / Staff / Scepter -> Healing Beam (pierces all allies & enemies in line!)
    if (wpn.subtype === 'healing_wand') {
      const healAmt = wpn.healAmount || 5.0;
      const ex = player.x + Math.cos(aimAngle) * range;
      const ey = player.y + Math.sin(aimAngle) * range;
      game.spawnLightningArc(player.x, player.y, ex, ey, '#9AE6B4');

      // Harvest resource nodes along ray
      for (const res of game.world.resources) {
        if (res.hp > 0 && pointToSegmentDist(res.x, res.y, player.x, player.y, ex, ey) <= 28) {
          game.damageResourceNode(res, Math.max(5, wandBaseDmg), player);
        }
      }

      // Heal allies touched by beam (or self if no teammate hit)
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

      // Enemy hit: pierce ALL enemies along beam line (+1% more DMG per 1 Max HP, capped at +200%)!
      for (const m of game.monsters) {
        if (m.dead) continue;
        if (pointToSegmentDist(m.x, m.y, player.x, player.y, ex, ey) <= m.radius + 18) {
          const bonusMult = 1 + Math.min(2.0, (m.maxHp || 100) * 0.01);
          game.applyPlayerAttackToMonster(player, m, wandBaseDmg * bonusMult, st.em, 0.3);
        }
      }
      return;
    }

    // 2D. Waltz -> Echo of Waltz (2-block-wide 128px shockwave! 15-block range at 5 m/s, +4 Dark DMG per Curse stack!)
    if (wpn.subtype === 'waltz') {
      game.spawnProjectile({
        x: player.x, y: player.y,
        vx: Math.cos(aimAngle) * (ms.waveSpeed || 320),
        vy: Math.sin(aimAngle) * (ms.waveSpeed || 320),
        angle: aimAngle,
        dmg: wandBaseDmg,
        em: { ...st.em, dark: Math.max(st.em.dark || 0, 2.5) },
        color: '#9B4DFF',
        radius: BLOCK,        // 1 block half-width = 2 blocks (128px) total wave width!
        waveHalfWidth: BLOCK, // 2-block-wide oriented crescent shockwave!
        pierce: 99,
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

    // 2F. Cagebirds -> Flutter (Water blade, 10.0 Water EM + extra 3x3 block blast on impact!)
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
        isCagebirdsBlade: true,
        breaksResources: true
      });
      return;
    }
  }

  // 3. MELEE, FIST, SHIELD & HIVE STAFF MELEE SWINGS
  const sCost = (ms.weight || 200) * 0.5 * st.staminaCostMult;
  player.stamina = Math.max(0, player.stamina - sCost);
  const intervalFactor = wpn.category === 'wand' ? WAND_INTERVAL_FACTOR : ATK_INTERVAL_MULT;
  player.atkCd = (ms.atkSpd || 0.75) * st.atkSpdMult * intervalFactor;

  const expectedDmg = st.baseMeleeDmg * (1 + st.meleeStr / 100) * st.dmgFinalMult;
  const darkBonus = st.darkKnifeStealthBonus ? (2.0 * MELEE_DMG_MULT) : 0; // Dark Knife Stealthiness scaled by 3x melee!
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
      const pDur = bossDebuffDur(m, wpn.proc.duration);
      if (wpn.proc.effect === 'burn') {
        m.effects.burn = Math.max(m.effects.burn || 0, pDur);
        m.effects.odachi_burn = pDur;
        game.spawnFloatingText(m.x, m.y - 34, '🔥 烈焰觸發 (6 HP/s)!', '#FF4D36');
      } else if (wpn.proc.effect === 'poison') {
        m.effects.poison = Math.max(m.effects.poison || 0, pDur);
        m.effects.odachi_poison = pDur;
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
    player.subSkillCd = (ms.beeCd || 0.75) * WAND_INTERVAL_FACTOR;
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
  const darkBonus = st.darkKnifeStealthBonus ? (2.0 * MELEE_DMG_MULT) : 0;

  if (wpn.subtype === 'dagger') {
    // Lore exact: Deal x0.3 of Regular Damage; equipping a SECOND dagger on offhand DOUBLES it to x0.6!
    const dualDagger = Boolean(st.offWpn && st.offWpn.subtype === 'dagger');
    const mult = dualDagger ? 0.6 : 0.3;
    player.subSkillCd = 0.25 * ATK_INTERVAL_MULT;
    game.spawnSlashArc(player.x, player.y, aimAngle, 92, dualDagger ? '#FFAA00' : '#B794F4');
    for (const m of game.getMonstersInRadius(player.x + Math.cos(aimAngle) * 44, player.y + Math.sin(aimAngle) * 44, 60)) {
      game.applyPlayerAttackToMonster(player, m, (regularDmg + darkBonus) * mult, st.em, 0.35);
    }
  } else if (wpn.subtype === 'longsword') {
    // Lore exact: Deal x1.25 of Regular Damage with longer attack range!
    player.subSkillCd = 1.25 * ATK_INTERVAL_MULT;
    player.stamina = Math.max(0, player.stamina - 350 * st.staminaCostMult);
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
    player.subSkillCd = 1.8 * ATK_INTERVAL_MULT;
    player.stamina = Math.max(0, player.stamina - 500 * st.staminaCostMult);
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
    const reqStam = 1200 * st.staminaCostMult;
    if (player.stamina < reqStam) {
      game.spawnFloatingText(player.x, player.y - 32, 'Stamina 不足!', '#FBD38D');
      player.subSkillCd = 0.2;
      return;
    }
    player.stamina -= reqStam;
    player.subSkillCd = 2.4 * ATK_INTERVAL_MULT;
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

  const reqLoad = isKazeyaibaBow ? (2.0 * st.loadTimeMult * BOW_LT_FACTOR) : getEffectiveBowLoadTime(player);

  const pureHitscan = Boolean(wpn.hitscan || isKazeyaibaBow);
  const chargeRatio = Math.min(1.0, chargeSec / Math.max(0.08, reqLoad));

  // Destroyer (and Destroyer Befall): ONLY deals damage when 100% fully charged!
  if (((wpn.id === 'destroyer' && st.destroyerSealed) || ultDestroyer) && chargeRatio < 0.98) {
    game.spawnFloatingText(player.x, player.y - 36, '毀滅者必須拉滿蓄力才可造成傷害!', '#CC1111', true);
    player.atkCd = 0.25;
    return;
  }

  let basePow = ms.pow || 6.0;
  if (ultDestroyer) basePow = 120.0;
  else if (wpn.id === 'destroyer' && !st.destroyerSealed) basePow = 24.0; // Seal Devour: -80% POW (120 -> 24)

  if (wpn.category === 'bow' && st.activeAbId === 'diamond_arrow' && !(wpn.id === 'destroyer' && st.destroyerSealed)) {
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
  } else if (wpn.category === 'bow' && st.activeAbId === 'lightweight_arrow') {
    speedPx += 2.0 * MS_TO_PX;
  } else if (wpn.category === 'bow' && st.activeAbId === 'heavy_arrow') {
    speedPx = Math.max(280, speedPx - 0.5 * MS_TO_PX);
  }

  // Nightmare Passives: Full Charge (+1.8 POW, +7.0 Dark EM) & Jumpscare (scaled to 3x faster LT!)
  if (wpn.id === 'nightmare') {
    if (chargeRatio >= 0.99) {
      basePow += 1.8;
      emOut.dark = (emOut.dark || 0) + 7.0;
    }
    if (chargeSec >= 1.5 * BOW_LT_FACTOR) {
      basePow += 3.0;
      for (const ek of ELEMENT_KEYS) emOut[ek] = (emOut[ek] || 0) * 3.0; // +200% ALL Bow EM
      speedPx = 7.0 * MS_TO_PX;
      game.spawnFloatingText(player.x, player.y - 38, '突發驚嚇 Jumpscare!', '#9B4DFF');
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
    if (!isKazeyaibaBow) {
      player.atkCd = 0.2 * BOW_LT_FACTOR;
    }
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
  player.atkCd = 0.22 * BOW_LT_FACTOR;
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
    parriedMonster.effects.stun = bossDebuffDur(parriedMonster, 1.6);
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
      m.effects.poison = bossDebuffDur(m, 5.0);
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
    const slamDmg = (st.baseMeleeDmg + fallBlocks * 1.0 * MELEE_DMG_MULT) * (1 + st.meleeStr / 100) * st.dmgFinalMult;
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
    const hitDmg = 20.0 * MELEE_DMG_MULT * (1 + st.meleeStr / 100) * st.dmgFinalMult;
    for (const m of game.getMonstersInRadius(lx, ly, rad)) {
      game.applyPlayerAttackToMonster(player, m, hitDmg, { fire: 10.0 }, 1.8);
    }
    game.spawnFloatingText(lx, ly - 44, '🔥 致那奸詐的! (-25 真傷 / 20 DMG + 10 火EM)', '#FF4D36', true);
  } else if (wpn.id === 'jormungandr_tooth') {
    // Ragnarok: 20-block radius Seal, Chaos, and Freeze!
    const rad = 20 * BLOCK;
    game.createExplosionRing(player.x, player.y, 420, '#9B4DFF');
    for (const m of game.getMonstersInRadius(player.x, player.y, rad)) {
      m.effects.seal = bossDebuffDur(m, 10.0);
      m.effects.glowing = bossDebuffDur(m, 10.0);
      m.effects.chaos = bossDebuffDur(m, 10.0);
      m.effects.darkness = bossDebuffDur(m, 5.0);
      m.effects.freeze = bossDebuffDur(m, 5.0);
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
      m.effects.waltz_curse = bossDebuffDur(m, 120.0);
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
        m.effects.seal = bossDebuffDur(m, 15.0);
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
        m.effects.stun = bossDebuffDur(m, 5.0);
        m.effects.paralysis = bossDebuffDur(m, 5.0);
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

function castSpellById(player, sId, aimAngle, game) {
  if (player.downed || !sId) return;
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

function castEquippedSpell(player, aimAngle, game) {
  if (player.downed) return;
  const tac = (player.tacticalSlots || []).filter(s => s && s.kind === 'spell');
  const spells = tac.length > 0 ? tac.map(s => s.id) : (player.loadout.spells || []);
  if (spells.length === 0) {
    game.spawnFloatingText(player.x, player.y - 32, '尚未裝備法術!', '#A0AEC0');
    return;
  }
  const readyId = spells.find(id => (player.spellCds?.[id] || 0) <= 0) || spells[player.activeSpellIdx % spells.length];
  castSpellById(player, readyId, aimAngle, game);
}

function activateGadgetObject(player, slot, aimAngle, game) {
  if (player.downed || !slot) return;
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
      for (const m of game.getMonstersInRadius(player.x, player.y, 15 * BLOCK)) m.effects.acedia = bossDebuffDur(m, 15.0);
      break;
    case 'gdg_nihility_gaze':
      for (const m of game.getMonstersInRadius(player.x, player.y, 10 * BLOCK)) m.effects.chaos = bossDebuffDur(m, 10.0);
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
      player.effects.parry_invuln = 1.5;
      break;
    case 'gdg_demon_dice': {
      player.ultEnergy = Math.max(0, (player.ultEnergy || 0) - 10);
      const roll = 1 + Math.floor(Math.random() * 6);
      if (roll === 6) {
        player.ultEnergy = 0;
        game.spawnFloatingText(player.x, player.y - 52, '惡魔骰 [6]：能量歸零!', '#CC1111', true);
      } else {
        const gain = [0, 0, 10, 30, 40, 50][roll];
        game.gainUltimateEnergy(player, gain);
        game.spawnFloatingText(player.x, player.y - 52, `惡魔骰 [${roll}]：+${gain} 能量!`, '#ECC94B', true);
      }
      break;
    }
    case 'gdg_lucky_coin':
      if (Math.random() < 0.5) {
        player.effects.lucky_heads = 20.0;
        game.spawnFloatingText(player.x, player.y - 50, '幸運幣【正面】：20s 速度 +50%!', '#F6E05E', true);
      } else {
        player.atkCd = 1.5;
        game.spawnFloatingText(player.x, player.y - 50, '幸運幣【反面】：短暫眩暈!', '#FC8181', true);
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
        game.dealTrueDamage(m, 15.0, player, '#FF7733');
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
        m.effects.freeze = bossDebuffDur(m, 7.0);
      }
      break;
  }
  game.recomputePlayer(player);
}

function useEquippedGadget(player, aimAngle, game) {
  if (player.downed) return;
  const tacGdg = (player.tacticalSlots || []).filter(s => s && s.kind === 'gadget');
  const gList = tacGdg.length > 0 ? tacGdg : (player.gadgets || []).filter(Boolean);
  if (gList.length === 0) {
    game.spawnFloatingText(player.x, player.y - 32, '尚未裝備道具!', '#A0AEC0');
    return;
  }
  const slot = gList.find(g => g.charges > 0) || gList[player.activeGadgetIdx % gList.length];
  activateGadgetObject(player, slot, aimAngle, game);
}

// Trigger specific 1 of the 3 Shared Gadget/Spell Slots ([4], [5], [6] or HUD click)
function triggerTacticalSlot(player, slotIdx, aimAngle, game) {
  if (player.downed) return;
  const slot = player.tacticalSlots?.[slotIdx];
  if (!slot) {
    game.spawnFloatingText(player.x, player.y - 32, `戰術槽 [${slotIdx + 4}] 為空 (按 Tab 配裝)`, '#A0AEC0');
    return;
  }
  if (slot.kind === 'spell') {
    castSpellById(player, slot.id, aimAngle, game);
  } else if (slot.kind === 'gadget') {
    activateGadgetObject(player, slot, aimAngle, game);
  }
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

__exports.getEffectiveBowLoadTime = getEffectiveBowLoadTime;
__exports.performPrimaryAttack = performPrimaryAttack;
__exports.performRightClickSkill = performRightClickSkill;
__exports.fireBowShot = fireBowShot;
__exports.triggerShieldBlockKey = triggerShieldBlockKey;
__exports.triggerWeaponSkillE = triggerWeaponSkillE;
__exports.triggerWeaponDoubleE = triggerWeaponDoubleE;
__exports.triggerUltimate = triggerUltimate;
__exports.castSpellById = castSpellById;
__exports.castEquippedSpell = castEquippedSpell;
__exports.activateGadgetObject = activateGadgetObject;
__exports.useEquippedGadget = useEquippedGadget;
__exports.triggerTacticalSlot = triggerTacticalSlot;
__exports.pointToSegmentDist = pointToSegmentDist;
  };

  // ==================== MODULE: ./systems/metaSaveSystem.js ====================
  __factories["./systems/metaSaveSystem.js"] = function(__exports, __require) {
// Meta-Progression Save System (LocalStorage): Six-Stats, Resonance (5/10), Gold Shop, Presets & Keybinds
const { DEFAULT_KEYBINDS, RESONANCE_CAP, RESONANCE_OVERFLOW_GOLD, MAX_COST, MAX_ABILITY_ITEMS, MAX_TACTICAL_SLOTS } = __require("./constants.js");
const { WEAPONS, WEAPON_MAP } = __require("./data/weapons.js");
const { computeLoadoutCost, getMetaSkillPointBudget, getMetaMaxCost } = __require("./engine/statsEngine.js");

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
    resonance: {}, // weaponId -> integer count (5 unlocks Legendary, 10 unlocks Mythic)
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
    // Ensure all 3 Common starter weapons are always unlocked, and retroactively unlock any weapon meeting the 5 / 10 Resonance cap!
    for (const w of WEAPONS) {
      if (w.starter && !merged.unlockedWeapons.includes(w.id)) {
        merged.unlockedWeapons.push(w.id);
      }
      if (w.rarity === 'legendary' || w.rarity === 'mythic') {
        const cap = w.rarity === 'mythic' ? RESONANCE_CAP.mythic : RESONANCE_CAP.legendary;
        if ((merged.resonance[w.id] || 0) >= cap) {
          merged.resonance[w.id] = cap;
          if (!merged.unlockedWeapons.includes(w.id)) {
            merged.unlockedWeapons.push(w.id);
          }
        }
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

// Fast, rewarding off-game Meta XP curve up to Max Lv.1000!
function getMetaXpRequired(metaLevel) {
  const lv = Math.max(1, Math.floor(metaLevel || 1));
  return lv <= 100 ? (40 + lv * 15) : (1540 + (lv - 100) * 6);
}

function addMetaXpAndGold(meta, xpGain, goldGain) {
  meta.gold = Math.max(0, Math.round((meta.gold || 0) + goldGain));
  meta.metaXp = (meta.metaXp || 0) + xpGain;
  let leveledUp = false;
  while (meta.metaLevel < 1000) {
    const req = getMetaXpRequired(meta.metaLevel);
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
  // Allow 0 Main Weapons (Unarmed Fist 1 DMG, 0 Cost)!
  lo.offhands = (lo.offhands || []).filter(id => meta.unlockedWeapons.includes(id)).slice(0, 2);
  lo.spells = (lo.spells || []).filter(id => meta.unlockedSpells.includes(id)).slice(0, MAX_TACTICAL_SLOTS);
  lo.abilityItems = (lo.abilityItems || []).filter(id => meta.unlockedAbilityItems.includes(id)).slice(0, MAX_ABILITY_ITEMS);
  lo.perks = (lo.perks || []).filter(id => meta.unlockedPerks.includes(id));
  const maxCost = getMetaMaxCost(meta.metaLevel);
  while (computeLoadoutCost(lo) > maxCost && lo.perks.length > 0) lo.perks.pop();
  while (computeLoadoutCost(lo) > maxCost && lo.abilityItems.length > 0) lo.abilityItems.pop();
  while (computeLoadoutCost(lo) > maxCost && lo.spells.length > 0) lo.spells.pop();
  while (computeLoadoutCost(lo) > maxCost && lo.offhands.length > 0) lo.offhands.pop();
  while (computeLoadoutCost(lo) > maxCost && lo.mainWeapons.length > 0) lo.mainWeapons.pop();
}

__exports.createDefaultMetaSave = createDefaultMetaSave;
__exports.loadMetaSave = loadMetaSave;
__exports.saveMetaSave = saveMetaSave;
__exports.getAllocatedMetaPoints = getAllocatedMetaPoints;
__exports.allocateMetaStat = allocateMetaStat;
__exports.resetMetaStats = resetMetaStats;
__exports.getMetaXpRequired = getMetaXpRequired;
__exports.addMetaXpAndGold = addMetaXpAndGold;
__exports.grantBossWeaponResonance = grantBossWeaponResonance;
__exports.extractCraftedWeaponsToMeta = extractCraftedWeaponsToMeta;
__exports.validateStartingLoadout = validateStartingLoadout;
  };

  // ==================== MODULE: ./ui/hudAndMenus.js ====================
  __factories["./ui/hudAndMenus.js"] = function(__exports, __require) {
// Sleek Medieval RPG Multi-Column UI Controller (Devas Chronicles v2.3)
// Features:
// - Keeps the clean 3-Zone Multi-Column Categorized Layout (Left Character/Party + Center Multi-Column Board + Right Arsenal Tome)
// - Prominent Top "Full Build Overview" Banner (Icons + Names + Cost Gauge + Main/Offhand/Tactical/Ability/Ultimate + Labeled Perks)
// - Live Computed Full-Build Stat Sheet (HP, DEF %, Effective DMG, Fire Rate, STR, Mana, SPD, 6-Element EM)
// - Sleek Gilded Medieval Dark-Fantasy Aesthetic & Scroll Position Lock

const { MAX_COST, MAX_MAIN_WEAPONS, MAX_OFFHANDS, MAX_TACTICAL_SLOTS, MAX_ABILITY_ITEMS, RARITY, SIX_STATS, MATERIALS, RESONANCE_CAP, ELEMENTS, ELEMENT_KEYS, PLAYER_COLORS, TILE_SIZE, ATK_INTERVAL_MULT, MELEE_DMG_MULT, BOW_LT_FACTOR, MAGIC_DMG_MULT, WAND_INTERVAL_FACTOR } = __require("./constants.js");
const { getIconUrl } = __require("./graphics/pixelArt.js");
const { WEAPONS, WEAPON_MAP, FIST_WEAPON, getWeaponAbilityList } = __require("./data/weapons.js");
const { PERKS, PERK_MAP, SIGNATURES, SIGNATURE_MAP, ABILITY_ITEMS, ABILITY_ITEM_MAP, SPELLS, SPELL_MAP, GADGET_MAP, ULTIMATES, ULTIMATE_MAP } = __require("./data/items_perks.js");
const { BUILDINGS, BUILDING_MAP, CRAFTING_RECIPES } = __require("./data/recipes_buildings.js");
const { computeLoadoutCost, canFitInCost, getMetaSkillPointBudget, computePlayerStats, computeDefenseReductionPct, getMetaMaxCost, getEffectiveMaxCost } = __require("./engine/statsEngine.js");
const { saveMetaSave, getAllocatedMetaPoints, allocateMetaStat, resetMetaStats, validateStartingLoadout, getMetaXpRequired } = __require("./systems/metaSaveSystem.js");
const { hasResources, isNearArcaneForge, executeCraftingRecipe } = __require("./systems/buildCraftSystem.js");
const { triggerShieldBlockKey, triggerWeaponSkillE, triggerTacticalSlot } = __require("./systems/combatSystem.js");
const { EFFECT_LABELS } = __require("./game.js");

const ico = (key, sizeCls = 'sm') =>
  `<img class="px-icon ${sizeCls}" src="${getIconUrl(key)}" alt="" draggable="false" />`;

class DevasUIController {
  constructor(meta, net, onStartRun) {
    this.meta = meta;
    this.net = net;
    this.onStartRun = onStartRun;
    this.game = null;

    this.activeMetaTab = 'lobby';
    this.lobbyMode = 'host'; // 'host' | 'join' | 'solo'
    this.roomCodeDraft = 'DEVAS1';
    this.lobbyStatusText = '單人整備中';
    this.selectedTacSlot = 0;

    this.inspectedArmory = { kind: 'weapon', id: 'broken_odachi' };
    this.inspectedShop = { sub: 'perk', id: PERKS[0]?.id };
    this.inspectedBuildId = BUILDINGS[0]?.id || null;
    this.inspectedCraftId = CRAFTING_RECIPES[0]?.id || null;
    this.inspectedBp = null;
    this.inspectedInRunPerkId = null;

    this.activeInRunPanel = null;
    this.capturingKeyFor = null;
    this.aiCompanions = 0;

    this._lastHotbarHtml = '';
    this._lastEffectsHtml = '';
    this._lastResHtml = '';
    this._lastSquadHtml = '';
    this._lastBossBarHtml = '';

    this._bindDom();
    this._updateLobbyRosterUi();
    this.renderMetaHub();
  }

  attachGame(game) {
    this.game = game;
  }

  _getMetaMaxCost() {
    return getMetaMaxCost(this.meta?.metaLevel || 1);
  }

  _getInRunMaxCost(player) {
    return getEffectiveMaxCost(this.meta?.metaLevel || 1, player?.bonusMaxCost || 0);
  }

  _withPreservedScroll(fn) {
    const scrollMap = new Map();
    document.querySelectorAll('[data-scroll-id]').forEach(el => {
      scrollMap.set(el.dataset.scrollId, el.scrollTop);
    });
    fn();
    document.querySelectorAll('[data-scroll-id]').forEach(el => {
      const id = el.dataset.scrollId;
      if (scrollMap.has(id)) {
        el.scrollTop = scrollMap.get(id);
      }
    });
  }

  _bindDom() {
    this.elHub = document.getElementById('meta-hub');
    this.elHud = document.getElementById('inrun-hud');
    this.elPanelOverlay = document.getElementById('inrun-panel-overlay');
    this.elPanelContent = document.getElementById('inrun-panel-content');
    this.elLevelModal = document.getElementById('levelup-modal');
    this.elSettlementModal = document.getElementById('settlement-modal');
    this.elToast = document.getElementById('toast-banner');
    this.elHotbarTooltip = document.getElementById('hotbar-item-tooltip');
    this._hoveredHotTipKey = null;

    document.querySelectorAll('[data-ico]').forEach(el => {
      el.innerHTML = ico(el.dataset.ico, 'sm');
    });

    document.querySelectorAll('[data-meta-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        this._switchMetaTab(btn.dataset.metaTab);
      });
    });

    const topRoomBadge = document.getElementById('top-room-badge');
    if (topRoomBadge) {
      topRoomBadge.addEventListener('click', () => this._switchMetaTab('lobby'));
    }

    this.net.onError = (errMsg) => {
      this.showToast(`⚠️ ${errMsg}`);
      this._updateLobbyRosterUi();
      if (!this.game?.running) this.renderMetaHub();
    };

    this.net.onRosterChange = (peers, isHost, roster) => {
      if (!this.net.connected) {
        this.setLobbyStatus('單人整備中');
      } else {
        const owner = (roster || []).find(r => r.isHost);
        this.setLobbyStatus(
          `隊伍 [${this.net.roomCode}] · ${roster.length}/5 人 · 隊長: ${owner?.name || '房主'}`
        );
      }
      this._updateLobbyRosterUi();
      if (!this.game?.running) this.renderMetaHub();
    };

    document.getElementById('hud-squad-list').addEventListener('click', (e) => {
      const card = e.target.closest('[data-ping-player]');
      if (!card || !this.game?.running) return;
      this.game.pingPlayerDirection(card.dataset.pingPlayer);
    });

    document.getElementById('hud-btn-build').addEventListener('click', () => this.togglePanel('build'));
    document.getElementById('hud-btn-craft').addEventListener('click', () => this.togglePanel('craft'));
    document.getElementById('hud-btn-backpack').addEventListener('click', () => this.togglePanel('backpack'));
    document.getElementById('hud-btn-perks')?.addEventListener('click', () => this.togglePanel('perks'));
    document.getElementById('hud-btn-retreat').addEventListener('click', () => {
      if (this.game?.running) {
        this.game.finishRun(false, '主動撤離結算（當局已鍛造史詩以下裝備、首領共鳴與局外經驗全數保留）！');
      }
    });

    document.getElementById('hud-hotbar-slots').addEventListener('click', (e) => {
      const slotEl = e.target.closest('[data-hot-act]');
      if (!slotEl || !this.game?.running || !this.game.localPlayer) return;
      const act = slotEl.dataset.hotAct;
      const p = this.game.localPlayer;
      if (act.startsWith('main:')) {
        const idx = Number(act.split(':')[1]);
        if (p.loadout.mainWeapons[idx]) {
          p.activeMainIdx = idx;
          p.bowCharge = 0;
          this.game.recomputePlayer(p);
        }
      } else if (act.startsWith('off:')) {
        const idx = Number(act.split(':')[1]);
        if (p.loadout.offhands[idx]) {
          p.activeOffhandIdx = idx;
          this.game.recomputePlayer(p);
        }
      } else if (act === 'swap_hands') {
        this.game.quickSwapMainAndOffhand(p);
      } else if (act === 'block_f') {
        triggerShieldBlockKey(p, this.game);
      } else if (act === 'skill_e') {
        triggerWeaponSkillE(p, this.game.getAimAngle(p), this.game);
      } else if (act.startsWith('tac:')) {
        const idx = Number(act.split(':')[1]);
        triggerTacticalSlot(p, idx, this.game.getAimAngle(p), this.game);
      } else if (act === 'toggle_aim') {
        this.game.autoAim = !this.game.autoAim;
      } else if (act === 'toggle_auto') {
        this.game.autoAttack = !this.game.autoAttack;
      } else if (act === 'ping_dir') {
        this.game.triggerCursorPing();
      }
    });

    const hotbarEl = document.getElementById('hud-hotbar-slots');
    if (hotbarEl) {
      hotbarEl.addEventListener('mouseover', (e) => {
        const slotEl = e.target.closest('[data-hot-tip]');
        if (!slotEl || !this.game?.running || !this.game.localPlayer) {
          this._hideHotbarTooltip();
          return;
        }
        this._showHotbarTooltipForSlot(slotEl, slotEl.dataset.hotTip);
      });
      hotbarEl.addEventListener('mouseleave', () => {
        this._hideHotbarTooltip();
      });
    }
  }

  _hideHotbarTooltip() {
    this._hoveredHotTipKey = null;
    if (this.elHotbarTooltip) {
      this.elHotbarTooltip.classList.add('hidden');
    }
  }

  _buildOrnateTooltipHtml({ iconKey, title, titleColor, subtitle, skillLines = [], statLines = [] }) {
    const topCrest = `<svg width="96" height="14" viewBox="0 0 96 14" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
      <rect x="46" y="0" width="4" height="14" fill="#f7df8c"/>
      <rect x="42" y="4" width="12" height="4" fill="#e8c66a"/>
      <rect x="34" y="6" width="28" height="4" fill="#c99c42"/>
      <rect x="20" y="8" width="56" height="4" fill="#c99c42"/>
      <rect x="24" y="4" width="4" height="4" fill="#f7df8c"/>
      <rect x="68" y="4" width="4" height="4" fill="#f7df8c"/>
      <rect x="10" y="10" width="76" height="2" fill="#e8c66a"/>
      <rect x="46" y="4" width="4" height="4" fill="#fff7d6"/>
    </svg>`;
    const botCrest = `<svg width="84" height="12" viewBox="0 0 84 12" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="0" width="64" height="2" fill="#e8c66a"/>
      <rect x="22" y="2" width="40" height="4" fill="#c99c42"/>
      <rect x="34" y="6" width="16" height="3" fill="#e8c66a"/>
      <rect x="40" y="9" width="4" height="3" fill="#f7df8c"/>
      <rect x="26" y="6" width="4" height="3" fill="#f7df8c"/>
      <rect x="54" y="6" width="4" height="3" fill="#f7df8c"/>
    </svg>`;

    return `
      <div class="rpg-tip-crest-top">${topCrest}</div>
      <div class="rpg-tip-crest-bot">${botCrest}</div>
      <span class="rpg-tip-corner tl"></span>
      <span class="rpg-tip-corner tr"></span>
      <span class="rpg-tip-corner bl"></span>
      <span class="rpg-tip-corner br"></span>
      <div class="rpg-tip-head">
        <div class="rpg-tip-icon-frame">${ico(iconKey || 'cat_weapon', 'md')}</div>
        <div class="rpg-tip-title-wrap">
          <div class="rpg-tip-title" style="color:${titleColor || '#55ffff'}">${title}</div>
          ${subtitle ? `<div class="rpg-tip-sub">${subtitle}</div>` : ''}
        </div>
      </div>
      <div class="rpg-tip-divider"></div>
      ${skillLines.length > 0 ? `<div class="rpg-tip-skills">${skillLines.map(l => `<div class="rpg-tip-skill-line">${l}</div>`).join('')}</div>` : ''}
      ${statLines.length > 0 ? `<div class="rpg-tip-stats">${statLines.map(s => `<div class="rpg-tip-stat-line ${s.neg ? 'neg' : s.elem ? 'elem' : ''}">${s.text}</div>`).join('')}</div>` : ''}
    `;
  }

  _buildWeaponHoverTooltipData(w, p, isOffhand = false) {
    const s = (isOffhand && w.offhandStats && Object.keys(w.offhandStats).length > 0) ? w.offhandStats : (w.stats || {});
    const fullStats = w.stats || {};
    const statLines = [];

    if (w.category === 'bow') {
      const lt = Math.max(0.08, (fullStats.loadTime || 1.2) * BOW_LT_FACTOR);
      statLines.push({ text: `+${fullStats.pow} 基礎弓箭威力 (POW)` });
      statLines.push({ text: `${lt.toFixed(2)}s 滿蓄拉弓時間 (LT)` });
    } else if (w.category === 'wand') {
      const iv = (fullStats.atkSpd || 0.65) * WAND_INTERVAL_FACTOR;
      if (fullStats.magicDmg) statLines.push({ text: `+${+(fullStats.magicDmg * MAGIC_DMG_MULT).toFixed(1)} 魔法傷害 (MDMG)` });
      if (fullStats.dmg) statLines.push({ text: `+${+(fullStats.dmg * MELEE_DMG_MULT).toFixed(1)} 揮擊傷害 (DMG)` });
      statLines.push({ text: `${(1 / iv).toFixed(1)} 次/秒 施法速度` });
      if (fullStats.manaCost) statLines.push({ text: `-${fullStats.manaCost} Mana / 次`, neg: true });
    } else if (s.dmg || fullStats.dmg) {
      const rawD = s.dmg ?? fullStats.dmg;
      statLines.push({ text: `+${+(rawD * MELEE_DMG_MULT).toFixed(1)} 近戰傷害 (DMG)` });
      if (!isOffhand && fullStats.atkSpd) {
        const iv = fullStats.atkSpd * ATK_INTERVAL_MULT;
        statLines.push({ text: `${(1 / iv).toFixed(1)} 次/秒 攻擊速度` });
      }
    }

    if (s.hp) statLines.push({ text: `${s.hp > 0 ? '+' : ''}${s.hp} 最大生命 (HP)`, neg: s.hp < 0 });
    if (s.hpPct) statLines.push({ text: `+${s.hpPct}% 最大生命 (Max HP)` });
    if (s.def) statLines.push({ text: `+${s.def} 護甲防禦 (DEF)` });
    if (s.spd) statLines.push({ text: `${s.spd > 0 ? '+' : ''}${s.spd}% 移動速度 (SPD)`, neg: s.spd < 0 });
    if (s.baseMana) statLines.push({ text: `+${s.baseMana} 基礎魔力 (BaseMana)` });
    if (s.stamina) statLines.push({ text: `+${s.stamina} 耐力上限 (Stamina)` });
    if (s.lifesteal) statLines.push({ text: `+${s.lifesteal}% 生命偷取` });
    for (const ek of ELEMENT_KEYS) {
      if (s[`em_${ek}`]) statLines.push({ text: `+${s[`em_${ek}`]} ${ELEMENTS[ek].name}屬性精通 (EM)`, elem: true });
      if (s[`aff_${ek}`]) statLines.push({ text: `${s[`aff_${ek}`] > 0 ? '+' : ''}${s[`aff_${ek}`]} ${ELEMENTS[ek].name}屬性抗性 (AFF)`, elem: true });
    }

    const abilities = getWeaponAbilityList(w);
    const skillLines = abilities.map(a =>
      `<span class="trig">[${a.trigger}]</span> <b>${a.name}</b> — ${a.desc}`
    );
    if (skillLines.length === 0 && w.lore) {
      skillLines.push(`<i>「${w.lore}」</i>`);
    }

    const spr = w.id === 'bladed_shield' ? `shd_bladed_${p?.bladedShieldElement || 'fire'}` : w.sprite;
    const rCol = w.nameColor || RARITY[w.rarity]?.color || '#55ffff';
    return {
      iconKey: spr,
      title: w.name,
      titleColor: rCol,
      subtitle: `${w.en} · ${RARITY[w.rarity]?.name || ''} · ${w.cost} Cost${isOffhand ? ' · 副手效果' : ''}`,
      skillLines,
      statLines
    };
  }

  _showHotbarTooltipForSlot(slotEl, tipKey) {
    if (!this.elHotbarTooltip || !this.game?.localPlayer) return;
    const p = this.game.localPlayer;
    const st = p.computed;
    let data = null;

    if (tipKey.startsWith('main:')) {
      const idx = Number(tipKey.split(':')[1]);
      const wId = p.loadout.mainWeapons[idx];
      if (wId && WEAPON_MAP[wId]) {
        data = this._buildWeaponHoverTooltipData(WEAPON_MAP[wId], p, false);
      } else if (idx === 0 && p.loadout.mainWeapons.length === 0) {
        data = this._buildWeaponHoverTooltipData(FIST_WEAPON, p, false);
      } else {
        data = { iconKey: 'cat_weapon', title: `空主手武器槽 [${idx + 1}]`, titleColor: '#a8967d', subtitle: '按 [Tab] 或 [C] 裝備兵裝', skillLines: ['目前未裝備武器。若全部主手為空，將自動啟用 0 Cost 徒手拳擊。'] };
      }
    } else if (tipKey.startsWith('off:')) {
      const idx = Number(tipKey.split(':')[1]);
      const oId = p.loadout.offhands[idx];
      if (oId && WEAPON_MAP[oId]) {
        data = this._buildWeaponHoverTooltipData(WEAPON_MAP[oId], p, true);
      } else {
        data = { iconKey: 'cat_shield', title: `空副手槽 [X${idx + 1}]`, titleColor: '#a8967d', subtitle: '盾牌 / 副手匕首專用', skillLines: ['可裝備盾牌啟用 [F] 完美格擋，或裝備副手匕首強化雙刃連擊。'] };
      }
    } else if (tipKey.startsWith('tac:')) {
      const idx = Number(tipKey.split(':')[1]);
      const slot = p.tacticalSlots[idx];
      if (slot && slot.kind === 'gadget' && GADGET_MAP[slot.id]) {
        const gd = GADGET_MAP[slot.id];
        data = {
          iconKey: gd.icon,
          title: gd.name,
          titleColor: '#55ffff',
          subtitle: `戰術道具 · 快捷鍵 [${idx + 4}] / [G] · 0 Cost`,
          skillLines: [gd.desc],
          statLines: [
            { text: `剩餘充能：${slot.charges} / ${slot.maxCharges}` },
            { text: `冷卻時間：${gd.cd} 秒` }
          ]
        };
      } else if (slot && slot.kind === 'spell' && SPELL_MAP[slot.id]) {
        const sp = SPELL_MAP[slot.id];
        data = {
          iconKey: sp.icon,
          title: sp.name,
          titleColor: sp.color || '#d084ff',
          subtitle: `奧術法術 · 快捷鍵 [${idx + 4}] / [R] · ${sp.cost} Cost`,
          skillLines: [sp.desc],
          statLines: [
            { text: `法術冷卻：${sp.cd} 秒` },
            ...(sp.manaCost ? [{ text: `-${sp.manaCost} Mana 消耗`, neg: true }] : [])
          ]
        };
      } else {
        data = { iconKey: 'cat_gadget', title: `空戰術槽 [${idx + 4}]`, titleColor: '#a8967d', subtitle: '法術 / 局內道具共用槽', skillLines: ['升級三選一獲得道具或按 [Tab] 從行囊裝入法術與道具。'] };
      }
    } else if (tipKey === 'ab') {
      const ab = st.activeAbId ? ABILITY_ITEM_MAP[st.activeAbId] : null;
      if (ab) {
        data = {
          iconKey: ab.icon,
          title: ab.name,
          titleColor: ab.color || '#55ffff',
          subtitle: `唯一能力物品 (上限 1 件) · ${ab.cost} Cost`,
          skillLines: [ab.desc],
          statLines: [{ text: '✦ 常駐被動生效中' }]
        };
      } else {
        data = { iconKey: 'cat_ability', title: '唯一能力物品槽', titleColor: '#a8967d', subtitle: '上限 1 件', skillLines: ['可於王國商會購買粉末（限近戰）、箭矢（限弓箭）、寶石等能力物品。'] };
      }
    } else if (tipKey === 'swap_hands') {
      data = { iconKey: 'cat_weapon', title: '快速互換主副手 [V]', titleColor: '#f7d983', subtitle: '亦可滾動滑鼠滾輪', skillLines: ['立即將目前啟用的主手與副手武器互相交換位置。'] };
    } else if (tipKey === 'block_f') {
      data = { iconKey: 'cat_shield', title: '舉盾格擋 / 完美格擋 [F]', titleColor: '#63b3ed', subtitle: '持盾專用戰技', skillLines: ['普通格擋：減傷 50%（5s CD）。', '完美格擋：於敵人閃光紅圈時按 [F]，100% 免疫傷害、震暈反擊且 0 秒冷卻！'] };
    } else if (tipKey === 'skill_e') {
      const w = st.mainWpn;
      const eAb = getWeaponAbilityList(w).filter(a => a.trigger.includes('E'));
      data = {
        iconKey: w.sprite,
        title: `武器戰技 [E] · ${w.name}`,
        titleColor: '#f7d983',
        subtitle: '單按 [E] 或 [雙擊 E] 觸發',
        skillLines: eAb.length > 0 ? eAb.map(a => `<span class="trig">[${a.trigger}]</span> <b>${a.name}</b> — ${a.desc}`) : ['目前手持武器無主動 [E] 戰技。']
      };
    } else if (tipKey === 'toggle_auto') {
      data = { iconKey: 'eff_sword', title: `自動攻擊 [Y]：${this.game.autoAttack ? '開啟中' : '已關閉'}`, titleColor: '#68d391', subtitle: '點擊或按 [Y] 切換', skillLines: ['開啟時會自動揮擊近戰、自動蓄力射箭或施放法杖攻擊。'] };
    } else if (tipKey === 'toggle_aim') {
      data = { iconKey: 'ico_arrow_buff', title: `自動瞄準 [T]：${this.game.autoAim ? '開啟中' : '已關閉'}`, titleColor: '#63b3ed', subtitle: '點擊或按 [T] 切換', skillLines: ['開啟時會自動鎖定距離最近的敵人方向。'] };
    } else if (tipKey === 'ping_dir') {
      data = { iconKey: 'ico_ping', title: '團隊方向箭頭標記 [P / 中鍵]', titleColor: '#f7d983', subtitle: '多人合作戰術信標', skillLines: ['向全隊發送螢幕邊緣與戰場方向箭頭標記，指引首領或集合位置。'] };
    }

    if (!data) {
      this._hideHotbarTooltip();
      return;
    }

    const tip = this.elHotbarTooltip;
    tip.innerHTML = this._buildOrnateTooltipHtml(data);
    tip.classList.remove('hidden');

    const rect = slotEl.getBoundingClientRect();
    const tipRect = tip.getBoundingClientRect();
    let left = rect.left + rect.width / 2 - tipRect.width / 2;
    left = Math.max(12, Math.min(window.innerWidth - tipRect.width - 12, left));
    const top = Math.max(14, rect.top - tipRect.height - 14);
    tip.style.left = `${Math.round(left)}px`;
    tip.style.top = `${Math.round(top)}px`;
  }

  _switchMetaTab(tabName) {
    this.activeMetaTab = tabName;
    document.querySelectorAll('[data-meta-tab]').forEach(b => {
      b.classList.toggle('active', b.dataset.metaTab === tabName);
    });
    this.renderMetaHub();
  }

  _updateLobbyRosterUi() {
    const badge = document.getElementById('top-room-badge');
    if (!badge) return;
    if (!this.net.connected) {
      badge.classList.remove('connected');
      badge.textContent = this.aiCompanions > 0
        ? `🏰 單人 + ${this.aiCompanions} 傭兵`
        : '🏰 出征大廳 · 單人';
      return;
    }
    const roster = this.net.roster || [];
    badge.classList.add('connected');
    badge.textContent = `${this.net.isHost ? '👑' : '🛡️'} 房號 ${this.net.roomCode} (${roster.length}/5)`;
  }

  _enterRunWithSeed(seed, roster = []) {
    const nameEl = document.getElementById('lobby-player-name');
    if (nameEl && nameEl.value.trim()) {
      this.meta.playerName = nameEl.value.trim().slice(0, 16);
    }
    validateStartingLoadout(this.meta);
    saveMetaSave(this.meta);
    this.elHub.classList.add('hidden');
    this.elHud.classList.remove('hidden');
    this._lastHotbarHtml = '';
    this._lastSquadHtml = '';
    this._lastBossBarHtml = '';
    const bossBar = document.getElementById('hud-boss-bar');
    if (bossBar) bossBar.classList.add('hidden');
    const aiCount = (!this.net.connected || this.net.isHost) ? this.aiCompanions : 0;
    this.onStartRun({ aiCompanions: aiCount, seed, roster });
  }

  setLobbyStatus(txt) {
    this.lobbyStatusText = txt;
    const el = document.getElementById('lobby-conn-status');
    if (el) el.textContent = txt;
    this._updateLobbyRosterUi();
  }

  showToast(msg) {
    if (!this.elToast) return;
    this.elToast.textContent = msg;
    this.elToast.classList.remove('hidden');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => this.elToast.classList.add('hidden'), 3800);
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
    this._withPreservedScroll(() => {
      validateStartingLoadout(this.meta);
      this._updateLobbyRosterUi();
      const reqXp = getMetaXpRequired(this.meta.metaLevel);
      const costUsed = computeLoadoutCost(this.meta.startingLoadout);
      const metaMaxCost = this._getMetaMaxCost();
      document.getElementById('meta-header-stats').innerHTML = `
        <span class="pill gold">${ico('ico_gold', 'xs')} <b>${this.meta.gold}</b></span>
        <span class="pill xp" title="每 1 級局外等級提供 +1% 局內 EXP 獲取加成（目前 +${this.meta.metaLevel}% 局內 EXP）">${ico('hud_ult', 'xs')} <b>Lv.${this.meta.metaLevel}</b> <small>(${Math.floor(this.meta.metaXp)}/${reqXp}) · +${this.meta.metaLevel}% EXP</small></span>
        <span class="pill cost ${costUsed >= metaMaxCost ? 'warn' : ''}" title="局外等級 Lv.50/100 各 +5 負重，Lv.600/700/800/900/1000 各 +1 負重 (最高 35 Cost)">${ico('ico_cost', 'xs')} 負重 <b>${costUsed}/${metaMaxCost}</b></span>
      `;

      const body = document.getElementById('meta-tab-body');
      if (this.activeMetaTab === 'lobby') {
        this._renderMetaLobbyTab(body);
      } else if (this.activeMetaTab === 'armory') {
        this._renderMetaArmoryTab(body);
      } else if (this.activeMetaTab === 'shop') {
        this._renderMetaShopTab(body);
      } else if (this.activeMetaTab === 'stats_ult') {
        this._renderMetaStatsAndUltTab(body);
      } else if (this.activeMetaTab === 'settings') {
        this._renderMetaSettingsTab(body);
      }
    });
  }

  // ===================== 0. DEDICATED HOST ROOM & START GAME LOBBY SCREEN =====================
  _renderMetaLobbyTab(container) {
    const lo = this.meta.startingLoadout;
    const costUsed = computeLoadoutCost(lo);
    const ult = ULTIMATE_MAP[this.meta.selectedUltimate] || ULTIMATES[0];
    const reqXp = getMetaXpRequired(this.meta.metaLevel);
    const myColorIdx = this.net.connected ? (this.net.localColorIdx ?? 0) : 0;
    const roster = this.net.connected ? (this.net.roster || []) : [];
    const owner = roster.find(r => r.isHost);

    const myGearIcons = [
      ...(lo.mainWeapons.length > 0 ? lo.mainWeapons.map(id => WEAPON_MAP[id]?.sprite).filter(Boolean) : ['wpn_fist']),
      ...lo.offhands.map(id => WEAPON_MAP[id]?.sprite).filter(Boolean),
      ult.icon
    ].slice(0, 5);

    // Build 5 Party Pedestals
    const aiDefs = [
      { name: '騎士・艾倫', role: 'AI 前排傭兵', wpn: 'wpn_iron_sword', off: 'shd_iron' },
      { name: '遊俠・凜', role: 'AI 弓箭傭兵', wpn: 'wpn_great_bow', off: 'wpn_torrent_dagger' },
      { name: '導師・梅露', role: 'AI 治療法師', wpn: 'wpn_healing_staff', off: 'cat_healing' },
      { name: '刺客・夜影', role: 'AI 暗影傭兵', wpn: 'wpn_dark_knife', off: 'wpn_vampire_tooth' }
    ];

    const pedestals = [];
    if (this.net.connected) {
      for (let i = 0; i < 5; i++) {
        const mem = roster[i];
        if (mem) {
          const isMe = mem.playerId === this.net.playerId;
          const col = PLAYER_COLORS[(mem.colorIdx ?? i) % PLAYER_COLORS.length];
          pedestals.push(`
            <div class="party-pedestal ${isMe ? 'is-me' : ''} ${mem.isHost ? 'is-host' : ''}" style="border-top:3px solid ${col}">
              <div class="pedestal-avatar">${ico(`player_${(mem.colorIdx ?? i) % 5}_0`, 'lg')}</div>
              <div class="pedestal-name" style="color:${col}">${mem.name}${isMe ? ' (你)' : ''}</div>
              <div class="pedestal-role">${mem.isHost ? '隊伍房主 · 領隊' : '協力冒險者'}</div>
              <div class="pedestal-gear-row">
                ${isMe ? myGearIcons.map(g => ico(g, 'xs')).join('') : `${ico('cat_weapon', 'xs')}<span class="muted">已連線就緒</span>`}
              </div>
              <span class="pedestal-ready">✓ 已就緒</span>
            </div>
          `);
        } else {
          const aiIdx = i - roster.length;
          if (this.net.isHost && aiIdx < this.aiCompanions && aiDefs[aiIdx]) {
            const ai = aiDefs[aiIdx];
            pedestals.push(`
              <div class="party-pedestal" style="border-top:3px solid var(--rpg-gold)">
                <div class="pedestal-avatar">${ico(`player_${(i) % 5}_0`, 'lg')}</div>
                <div class="pedestal-name">${ai.name}</div>
                <div class="pedestal-role">${ai.role}</div>
                <div class="pedestal-gear-row">${ico(ai.wpn, 'xs')}${ico(ai.off, 'xs')}</div>
                <span class="pedestal-ready">✓ 傭兵同行</span>
              </div>
            `);
          } else {
            pedestals.push(`
              <div class="party-pedestal empty">
                <div class="pedestal-avatar">${ico('cat_shield', 'md')}</div>
                <div class="pedestal-name muted">空位 ${i + 1}</div>
                <div class="pedestal-role">分享房號 [${this.net.roomCode}] 邀請好友</div>
                <div class="pedestal-gear-row"><span class="muted">等待加入...</span></div>
              </div>
            `);
          }
        }
      }
    } else {
      // Solo / Local + AI Pedestals
      pedestals.push(`
        <div class="party-pedestal is-me is-host" style="border-top:3px solid ${PLAYER_COLORS[0]}">
          <div class="pedestal-avatar">${ico('player_0_0', 'lg')}</div>
          <div class="pedestal-name" style="color:${PLAYER_COLORS[0]}">${this.meta.playerName} (你)</div>
          <div class="pedestal-role">單人領隊 · Lv.${this.meta.metaLevel}</div>
          <div class="pedestal-gear-row">${myGearIcons.map(g => ico(g, 'xs')).join('')}</div>
          <span class="pedestal-ready">✓ 出征就緒</span>
        </div>
      `);
      for (let i = 0; i < 4; i++) {
        if (i < this.aiCompanions) {
          const ai = aiDefs[i];
          pedestals.push(`
            <div class="party-pedestal" style="border-top:3px solid ${PLAYER_COLORS[(i + 1) % 5]}">
              <div class="pedestal-avatar">${ico(`player_${(i + 1) % 5}_0`, 'lg')}</div>
              <div class="pedestal-name" style="color:${PLAYER_COLORS[(i + 1) % 5]}">${ai.name}</div>
              <div class="pedestal-role">${ai.role}</div>
              <div class="pedestal-gear-row">${ico(ai.wpn, 'xs')}${ico(ai.off, 'xs')}</div>
              <span class="pedestal-ready">✓ 傭兵同行</span>
            </div>
          `);
        } else {
          pedestals.push(`
            <div class="party-pedestal empty">
              <div class="pedestal-avatar">${ico('cat_shield', 'md')}</div>
              <div class="pedestal-name muted">隊伍席位 ${i + 2}</div>
              <div class="pedestal-role">可於左側建立房間或招募 AI 傭兵</div>
              <div class="pedestal-gear-row"><span class="muted">未配置</span></div>
            </div>
          `);
        }
      }
    }

    const canStart = !this.net.connected || this.net.isHost;
    const totalPartyCount = this.net.connected
      ? Math.min(5, roster.length + (this.net.isHost ? this.aiCompanions : 0))
      : 1 + this.aiCompanions;
    const startBtnText = this.net.connected
      ? (this.net.isHost ? `👑 房主開始遊戲 (${totalPartyCount}/5 人)` : `🔒 等待房主 (${owner?.name || '隊長'}) 開始...`)
      : `⚔️ 開始遊戲 · 踏上征途 (${totalPartyCount}/5 人)`;

    const roomControlHtml = this.net.connected
      ? `
        <div class="lobby-card gilded">
          <div class="lobby-card-title">
            <span>${this.net.isHost ? '👑 隊伍房間控制 (房主)' : '🛡️ 已加入連線隊伍'}</span>
            <span style="font-size:11px;color:#9ae6b4;">● 連線中</span>
          </div>
          <div class="lobby-code-hero">
            <div>
              <div class="muted" style="font-size:10.5px;">集結房號 ROOM CODE</div>
              <strong>${this.net.roomCode}</strong>
            </div>
            <button class="rpg-btn gold" id="btn-copy-room">📋 複製房號</button>
          </div>
          <div id="lobby-conn-status" class="muted" style="margin-bottom:10px;line-height:1.45;">${this.lobbyStatusText}</div>
          ${this.net.isHost ? `
            <div style="font-size:11.5px;color:var(--rpg-gold);font-weight:700;margin-bottom:4px;">補位 AI 傭兵數量 (僅房主可調)</div>
            <div class="ai-pill-grid">
              ${[0, 1, 2, 4].map(n => `
                <button class="ai-pill-btn ${this.aiCompanions === n ? 'active' : ''}" data-pick-ai="${n}">
                  ${n === 0 ? '0 名 (純真人)' : `+${n} 名 AI 傭兵`}
                </button>
              `).join('')}
            </div>
          ` : `
            <div class="muted" style="padding:8px;background:rgba(14,11,9,0.65);border-radius:4px;border:1px solid var(--rpg-border);">
              🔒 只有 👑 房主可按下開始遊戲。等待期間可先前往「軍械庫配裝」或「王國商會」調整你的出戰流派！
            </div>
          `}
          <button class="rpg-btn crimson" id="btn-lobby-leave" style="width:100%;margin-top:10px;">🚪 離開目前房間</button>
        </div>
      `
      : `
        <div class="lobby-card gilded">
          <div class="lobby-card-title">
            <span>🏰 選擇出征模式 · 連線房間</span>
          </div>
          <div class="lobby-mode-tabs">
            <button class="lobby-mode-btn ${this.lobbyMode === 'host' ? 'active' : ''}" data-lobby-mode="host">👑 建立房間</button>
            <button class="lobby-mode-btn ${this.lobbyMode === 'join' ? 'active' : ''}" data-lobby-mode="join">🔗 加入房間</button>
            <button class="lobby-mode-btn ${this.lobbyMode === 'solo' ? 'active' : ''}" data-lobby-mode="solo">⚔️ 單人/傭兵</button>
          </div>

          ${this.lobbyMode === 'host' ? `
            <div class="muted" style="margin-bottom:8px;line-height:1.45;">建立專屬 1–5 人合作房間並成為 <b>👑 房主</b>，將房號分享給好友即可組隊開戰！</div>
            <div class="lobby-code-row">
              <input id="lobby-room-code" class="lobby-input" type="text" maxlength="8" value="${this.roomCodeDraft}" placeholder="輸入自訂房號" style="text-transform:uppercase;letter-spacing:1.5px;" />
              <button class="rpg-btn" id="btn-rand-room" title="隨機生成房號">🎲 隨機</button>
            </div>
            <button class="rpg-btn gold" id="btn-lobby-host" style="width:100%;padding:10px;font-size:13.5px;">👑 建立房間並成為房主</button>
          ` : this.lobbyMode === 'join' ? `
            <div class="muted" style="margin-bottom:8px;line-height:1.45;">輸入房主提供的集結房號，立即加入隊伍大廳並同步開局。</div>
            <div class="lobby-code-row">
              <input id="lobby-room-code" class="lobby-input" type="text" maxlength="8" value="${this.roomCodeDraft}" placeholder="輸入好友房號" style="text-transform:uppercase;letter-spacing:1.5px;" />
            </div>
            <button class="rpg-btn gold" id="btn-lobby-join" style="width:100%;padding:10px;font-size:13.5px;">🔗 加入好友隊伍房間</button>
          ` : `
            <div class="muted" style="margin-bottom:6px;line-height:1.45;">單人獨闖或招募 AI 傭兵同行，隨時可切換至連線模式。</div>
            <div class="ai-pill-grid">
              ${[0, 1, 2, 4].map(n => `
                <button class="ai-pill-btn ${this.aiCompanions === n ? 'active' : ''}" data-pick-ai="${n}">
                  ${n === 0 ? '獨行俠 (0 傭兵)' : n === 4 ? '滿編五人 (+4 傭兵)' : `+${n} 名 AI 傭兵`}
                </button>
              `).join('')}
            </div>
          `}
          <div id="lobby-conn-status" class="muted" style="margin-top:9px;font-size:11px;">狀態：${this.lobbyStatusText}</div>
        </div>
      `;

    const buildSummaryChips = [
      ...(lo.mainWeapons.length > 0
        ? lo.mainWeapons.map(id => WEAPON_MAP[id]).filter(Boolean).map(w => `<span class="lobby-mini-slot">${ico(w.sprite, 'xs')}${w.name}</span>`)
        : [`<span class="lobby-mini-slot">${ico('wpn_fist', 'xs')}徒手拳擊 (0C)</span>`]),
      ...lo.offhands.map(id => WEAPON_MAP[id]).filter(Boolean).map(w => `<span class="lobby-mini-slot">${ico(w.sprite, 'xs')}[副] ${w.name}</span>`),
      ...lo.spells.map(id => SPELL_MAP[id]).filter(Boolean).map(sp => `<span class="lobby-mini-slot" style="border-color:${sp.color}88">${ico(sp.icon, 'xs')}${sp.name}</span>`),
      ...(lo.abilityItems[0] && ABILITY_ITEM_MAP[lo.abilityItems[0]]
        ? [`<span class="lobby-mini-slot" style="border-color:${ABILITY_ITEM_MAP[lo.abilityItems[0]].color}88">${ico(ABILITY_ITEM_MAP[lo.abilityItems[0]].icon, 'xs')}${ABILITY_ITEM_MAP[lo.abilityItems[0]].name}</span>`]
        : []),
      `<span class="lobby-mini-slot" style="border-color:${ult.color}">${ico(ult.icon, 'xs')}[Q] ${ult.name.split(' ')[0]}</span>`,
      `<span class="lobby-mini-slot">${ico('cat_perk', 'xs')}天賦 ×${lo.perks.length}</span>`
    ].join('');

    container.innerHTML = `
      <div class="lobby-shell">
        <aside class="lobby-left-col">
          <div class="lobby-card">
            <div class="lobby-card-title">
              <span>🛡️ 冒險者檔案</span>
              <span style="font-size:11px;color:#9ae6b4;">Lv.${this.meta.metaLevel} (${Math.floor(this.meta.metaXp)}/${reqXp})</span>
            </div>
            <div class="lobby-profile-row">
              <div class="val-avatar-box">${ico(`player_${myColorIdx % 5}_0`, 'md')}</div>
              <div style="flex:1;min-width:0;">
                <div class="muted" style="font-size:10.5px;margin-bottom:3px;">冒險者名號</div>
                <input id="lobby-player-name" class="lobby-input" type="text" maxlength="16" value="${this.meta.playerName}" />
              </div>
            </div>
            <div style="display:flex;gap:6px;margin-top:10px;">
              <button class="rpg-btn" style="flex:1;" id="btn-lobby-go-armory">⚔️ 流派配裝</button>
              <button class="rpg-btn" style="flex:1;" id="btn-lobby-go-shop">💰 王國商會</button>
            </div>
          </div>

          ${roomControlHtml}

          <div class="lobby-card">
            <div class="lobby-card-title"><span>📜 本局討伐須知</span></div>
            <div class="muted" style="font-size:11.5px;line-height:1.55;">
              • <b>25:00 終局神話首領</b> 討伐成功即凱旋通關；使用祭壇提前召喚的神話首領僅提供滿滿共鳴與神兵，不會提前結束戰局。<br/>
              • <b>共鳴解鎖門檻</b>：傳說神兵 <b>5</b> 次、神話神兵 <b>10</b> 次即永久解鎖！<br/>
              • <b>團隊方向標記</b>：局內按 <b>[P]</b> 或滑鼠中鍵可向全隊發送箭頭標記。
            </div>
          </div>
        </aside>

        <section class="lobby-main-stage">
          <div class="party-stage-card">
            <div class="lobby-card-title" style="margin-bottom:12px;">
              <span>⚔️ 出征小隊整備席位 (${totalPartyCount} / 5 人)</span>
              <span class="muted">${this.net.connected ? `多人連線房間 [${this.net.roomCode}]` : '單人 / 本地 AI 傭兵編組'}</span>
            </div>
            <div class="party-stage-grid">${pedestals.join('')}</div>
          </div>

          <div class="lobby-launch-deck">
            <div>
              <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:7px;">
                <span style="font-size:12.5px;font-weight:800;color:var(--rpg-gold-bright);">當前出戰流派速覽 · 負重 ${costUsed}/${this._getMetaMaxCost()} Cost</span>
                <button class="rpg-btn" id="btn-lobby-edit-build" style="padding:3px 9px;font-size:11px;">編輯完整流派 ▸</button>
              </div>
              <div class="lobby-build-strip">${buildSummaryChips}</div>
            </div>

            <div>
              <button class="lobby-big-start-btn" id="btn-lobby-start-run" ${canStart ? '' : 'disabled'}>
                ${startBtnText}
              </button>
            </div>
          </div>
        </section>
      </div>
    `;

    // Bind Dedicated Lobby Controls
    const nameInput = container.querySelector('#lobby-player-name');
    if (nameInput) {
      nameInput.onchange = (e) => {
        const clean = e.target.value.trim().slice(0, 16) || '冒險者';
        this.meta.playerName = clean;
        saveMetaSave(this.meta);
        this.net.localName = clean;
        if (this.net.connected) this.net.send({ type: 'update_profile', name: clean });
        this.renderMetaHub();
      };
    }

    container.querySelectorAll('[data-lobby-mode]').forEach(btn => {
      btn.onclick = () => {
        this.lobbyMode = btn.dataset.lobbyMode;
        this.renderMetaHub();
      };
    });

    const codeInp = container.querySelector('#lobby-room-code');
    if (codeInp) {
      codeInp.oninput = (e) => {
        this.roomCodeDraft = e.target.value.toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 8);
        e.target.value = this.roomCodeDraft;
      };
    }

    const randBtn = container.querySelector('#btn-rand-room');
    if (randBtn) {
      randBtn.onclick = () => {
        const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
        let code = '';
        for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
        this.roomCodeDraft = code;
        this.renderMetaHub();
      };
    }

    const hostBtn = container.querySelector('#btn-lobby-host');
    if (hostBtn) {
      hostBtn.onclick = () => {
        const code = (codeInp?.value.trim() || this.roomCodeDraft || 'DEVAS1').toUpperCase();
        this.roomCodeDraft = code;
        if (nameInput?.value.trim()) {
          this.meta.playerName = nameInput.value.trim().slice(0, 16);
          saveMetaSave(this.meta);
        }
        this.net.connectRoom(code, this.meta.playerName, true, (st) => this.setLobbyStatus(st));
      };
    }

    const joinBtn = container.querySelector('#btn-lobby-join');
    if (joinBtn) {
      joinBtn.onclick = () => {
        const code = (codeInp?.value.trim() || this.roomCodeDraft || 'DEVAS1').toUpperCase();
        this.roomCodeDraft = code;
        if (nameInput?.value.trim()) {
          this.meta.playerName = nameInput.value.trim().slice(0, 16);
          saveMetaSave(this.meta);
        }
        this.net.connectRoom(code, this.meta.playerName, false, (st) => this.setLobbyStatus(st));
      };
    }

    const leaveBtn = container.querySelector('#btn-lobby-leave');
    if (leaveBtn) {
      leaveBtn.onclick = () => {
        this.net.disconnect();
        this.setLobbyStatus('單人整備中');
        this.renderMetaHub();
      };
    }

    const copyBtn = container.querySelector('#btn-copy-room');
    if (copyBtn) {
      copyBtn.onclick = () => {
        navigator.clipboard?.writeText(this.net.roomCode || '').catch(() => {});
        this.showToast(`📋 已複製房號「${this.net.roomCode}」，快貼給好友加入！`);
      };
    }

    container.querySelectorAll('[data-pick-ai]').forEach(btn => {
      btn.onclick = () => {
        this.aiCompanions = Number(btn.dataset.pickAi || 0);
        this.renderMetaHub();
      };
    });

    const goArmory = container.querySelector('#btn-lobby-go-armory');
    if (goArmory) goArmory.onclick = () => this._switchMetaTab('armory');
    const goShop = container.querySelector('#btn-lobby-go-shop');
    if (goShop) goShop.onclick = () => this._switchMetaTab('shop');
    const editBuild = container.querySelector('#btn-lobby-edit-build');
    if (editBuild) editBuild.onclick = () => this._switchMetaTab('armory');

    const startBtn = container.querySelector('#btn-lobby-start-run');
    if (startBtn) {
      startBtn.onclick = () => {
        if (this.net.connected && !this.net.isHost) {
          this.showToast('⚠️ 只有隊長 (👑 房主) 可以開始遊戲！');
          return;
        }
        const runSeed = Math.floor(100000 + Math.random() * 899999);
        if (this.net.connected) {
          this.net.requestHostStartRun(runSeed);
        } else {
          this._enterRunWithSeed(runSeed, []);
        }
      };
    }
  }

  // Computes live full-build stats in the Lobby so the player sees every synergy immediately!
  _computePreviewBuildStats() {
    const dummy = {
      id: 'preview',
      x: 0, y: 0,
      level: 1,
      hp: 100, maxHp: 100, stamina: 10000, combatTimer: 0,
      activeMainIdx: 0, activeOffhandIdx: 0,
      bladedShieldElement: 'fire',
      metaStats: { ...this.meta.metaStats },
      tempStats: {},
      loadout: {
        ...this.meta.startingLoadout,
        signature: null
      },
      effects: {}
    };
    return computePlayerStats(dummy, [dummy], []);
  }

  // ===================== LEFT SIDEBAR: LIVE FULL BUILD STAT SUMMARY + PARTY =====================
  _renderMedievalSquadAndStatsSidebarHtml() {
    const st = this._computePreviewBuildStats();
    const wpn = st.mainWpn;
    const ms = wpn.stats || {};
    const defRed = computeDefenseReductionPct(st.def).toFixed(1);
    const reqXp = getMetaXpRequired(this.meta.metaLevel);
    const ptBudget = getMetaSkillPointBudget(this.meta.metaLevel);
    const ptUsed = getAllocatedMetaPoints(this.meta);
    const myColorIdx = this.net.connected ? (this.net.localColorIdx ?? 0) : 0;

    let primaryAtkStr = '';
    let rateStr = '';
    if (wpn.category === 'bow') {
      const pow = (ms.pow || 6) * (1 + st.bowStr / 100) * st.dmgFinalMult;
      const lt = Math.max(0.08, (ms.loadTime || 1.2) * st.loadTimeMult * BOW_LT_FACTOR);
      primaryAtkStr = `${pow.toFixed(1)} 箭傷`;
      rateStr = `${lt.toFixed(2)}s 滿蓄`;
    } else if (wpn.category === 'wand' && wpn.subtype !== 'hive') {
      const md = (ms.magicDmg || 3.5) * (1 + st.wandStr / 100) * st.magicDmgMult * st.dmgFinalMult;
      const iv = (ms.atkSpd || 0.65) * st.atkSpdMult * WAND_INTERVAL_FACTOR;
      primaryAtkStr = `${md.toFixed(1)} 魔傷`;
      rateStr = `${(1 / iv).toFixed(1)} 發/秒`;
    } else {
      const md = st.baseMeleeDmg * (1 + st.meleeStr / 100) * st.dmgFinalMult;
      const iv = (ms.atkSpd || 0.75) * st.atkSpdMult * ATK_INTERVAL_MULT;
      primaryAtkStr = `${md.toFixed(1)} 近傷`;
      rateStr = `${(1 / iv).toFixed(1)} 斬/秒`;
    }

    const activeEms = ELEMENT_KEYS
      .filter(ek => Math.abs(st.em[ek] || 0) >= 0.1)
      .map(ek => `<span class="em-tag" style="color:${ELEMENTS[ek].color}">${ico(ELEMENTS[ek].icon, 'xs')}${ELEMENTS[ek].name} ${st.em[ek].toFixed(1)}</span>`)
      .join('');

    // 4 Party Slots
    const peers = this.net.connected
      ? (this.net.roster || []).filter(r => r.playerId !== this.net.playerId)
      : [];
    const aiNames = ['騎士・艾倫 (傭兵)', '遊俠・凜 (傭兵)', '導師・梅露 (傭兵)', '刺客・夜影 (傭兵)'];
    const aiWpns = ['wpn_iron_sword', 'wpn_great_bow', 'wpn_healing_staff', 'wpn_torrent_dagger'];

    const mateCards = [];
    for (let i = 0; i < 4; i++) {
      const peer = peers[i];
      if (peer) {
        const col = PLAYER_COLORS[(peer.colorIdx ?? (i + 1)) % 5];
        mateCards.push(`
          <div class="val-mate-card" style="border-left:3px solid ${col}">
            <div class="val-avatar-box" style="width:36px;height:36px;">${ico(`player_${(peer.colorIdx ?? (i + 1)) % 5}_0`, 'sm')}</div>
            <div class="val-mate-info">
              <div class="val-mate-name" style="color:${col}">${peer.isHost ? '👑 ' : ''}${peer.name}</div>
              <div class="val-mate-sub">已入隊整備中</div>
            </div>
          </div>
        `);
      } else if (!this.net.connected && i < this.aiCompanions) {
        mateCards.push(`
          <div class="val-mate-card" style="border-left:3px solid var(--rpg-gold)">
            <div class="val-avatar-box" style="width:36px;height:36px;">${ico(`player_${(i + 1) % 5}_0`, 'sm')}</div>
            <div class="val-mate-info">
              <div class="val-mate-name">${aiNames[i]}</div>
              <div class="val-mate-sub">同行 AI 傭兵</div>
            </div>
            ${ico(aiWpns[i], 'sm')}
          </div>
        `);
      } else {
        mateCards.push(`
          <div class="val-mate-card empty">
            <div class="val-avatar-box" style="width:36px;height:36px;">${ico('cat_shield', 'xs')}</div>
            <div class="val-mate-info">
              <div class="val-mate-name">隊伍席位 ${i + 2}</div>
              <div class="val-mate-sub">等待隊友或傭兵</div>
            </div>
          </div>
        `);
      }
    }

    return `
      <aside class="val-squad-col">
        <div class="rpg-char-sheet">
          <div class="rpg-char-head">
            <div class="val-avatar-box">${ico(`player_${myColorIdx % 5}_0`, 'md')}</div>
            <div style="min-width:0;">
              <div style="font-size:13.5px;font-weight:800;color:var(--rpg-gold-bright);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                ${this.net.connected && this.net.isHost ? '👑 ' : ''}${this.meta.playerName}
              </div>
              <div class="muted">Lv.${this.meta.metaLevel} (${Math.floor(this.meta.metaXp)}/${reqXp})</div>
            </div>
            <div class="rpg-gold-box">
              <div class="rpg-gold-num">${ico('ico_gold', 'xs')} ${this.meta.gold}</div>
              <div class="muted">持有金幣</div>
            </div>
          </div>

          <div style="font-size:11px;font-weight:800;color:var(--rpg-gold);margin-top:7px;display:flex;justify-content:space-between;">
            <span>⚔️ 流派即時面板 (${wpn.name})</span>
            <a href="#" id="lnk-jump-stats" style="color:#90cdf4;text-decoration:none;">六維 ${ptUsed}/${ptBudget} ▸</a>
          </div>

          <div class="live-stat-grid">
            <div class="live-stat-cell"><span>生命 HP</span><b style="color:#fc8181">${st.maxHp}</b></div>
            <div class="live-stat-cell"><span>防禦 DEF</span><b style="color:#90cdf4">${Math.round(st.def)} (${defRed}%)</b></div>
            <div class="live-stat-cell"><span>主武威力</span><b style="color:var(--rpg-gold-bright)">${primaryAtkStr}</b></div>
            <div class="live-stat-cell"><span>攻擊頻率</span><b>${rateStr}</b></div>
            <div class="live-stat-cell"><span>近/弓/杖STR</span><b>${Math.round(st.meleeStr)}/${Math.round(st.bowStr)}/${Math.round(st.wandStr)}</b></div>
            <div class="live-stat-cell"><span>移速/吸血</span><b>${Math.round(st.speedPct)}% / ${Math.round(st.lifesteal)}%</b></div>
            <div class="live-stat-cell"><span>魔力/回魔</span><b style="color:#d6bcfa">${st.baseMana} (${Math.round(st.baseMana * 0.15 * st.manaRegenMult)}/s)</b></div>
            <div class="live-stat-cell"><span>耐力上限</span><b style="color:#fef08a">${st.maxStamina}</b></div>
          </div>

          ${activeEms ? `<div class="live-em-row">${activeEms}</div>` : ''}

          <div class="val-quick-row">
            <button data-save-preset="0">存套裝 1</button>
            <button data-save-preset="1">存套裝 2</button>
            <button data-save-preset="2">存套裝 3</button>
            <button data-load-preset="0">讀套裝 1</button>
            <button data-load-preset="1">讀套裝 2</button>
            <button data-load-preset="2">讀套裝 3</button>
          </div>
        </div>

        ${mateCards.join('')}
      </aside>
    `;
  }

  // ===================== TOP HERO FULL BUILD OVERVIEW BANNER (SUPER VISIBLE!) =====================
  _renderFullBuildOverviewBannerHtml() {
    const lo = this.meta.startingLoadout;
    const costUsed = computeLoadoutCost(lo);
    const metaMaxCost = this._getMetaMaxCost();
    const costPct = Math.min(100, (costUsed / metaMaxCost) * 100);
    const ult = ULTIMATE_MAP[this.meta.selectedUltimate] || ULTIMATES[0];

    const mainCards = [0, 1, 2].map(idx => {
      const wId = lo.mainWeapons[idx];
      if (wId && WEAPON_MAP[wId]) {
        const w = WEAPON_MAP[wId];
        const rCol = w.nameColor || RARITY[w.rarity].color;
        return `
          <div class="ov-slot-card" style="border-color:${rCol}" data-val-insp="weapon:${w.id}" title="${w.name} (${w.cost} Cost)">
            <span class="sk">${idx + 1}</span>
            <span class="sc">${w.cost}C</span>
            ${ico(w.sprite, 'md')}
            <div class="sname" style="color:${rCol}">${w.name}</div>
            <button class="srm" data-unequip-main="${idx}" title="卸下">✕</button>
          </div>
        `;
      }
      if (idx === 0 && lo.mainWeapons.length === 0) {
        return `
          <div class="ov-slot-card" data-val-insp="weapon:fist" title="徒手拳擊 (3.0 DMG · 0 Cost)">
            <span class="sk">1</span>
            <span class="sc">0C</span>
            ${ico('wpn_fist', 'md')}
            <div class="sname" style="color:var(--rpg-gold-bright)">徒手拳擊</div>
          </div>
        `;
      }
      return `
        <div class="ov-slot-card empty" title="空主手槽 [${idx + 1}]">
          <span class="sk">${idx + 1}</span>
          ${ico('cat_weapon', 'xs')}
          <div class="sname muted">空主手</div>
        </div>
      `;
    }).join('');

    const offCards = [0, 1].map(idx => {
      const oId = lo.offhands[idx];
      if (oId && WEAPON_MAP[oId]) {
        const w = WEAPON_MAP[oId];
        const rCol = w.nameColor || RARITY[w.rarity].color;
        return `
          <div class="ov-slot-card" style="border-color:${rCol}" data-val-insp="weapon:${w.id}" title="${w.name} (${w.cost} Cost)">
            <span class="sk">X${idx + 1}</span>
            <span class="sc">${w.cost}C</span>
            ${ico(w.sprite, 'md')}
            <div class="sname" style="color:${rCol}">${w.name}</div>
            <button class="srm" data-unequip-off="${idx}" title="卸下">✕</button>
          </div>
        `;
      }
      return `
        <div class="ov-slot-card empty" title="空副手槽">
          <span class="sk">X${idx + 1}</span>
          ${ico('cat_shield', 'xs')}
          <div class="sname muted">空副手</div>
        </div>
      `;
    }).join('');

    const tacCards = [0, 1, 2].map(idx => {
      const sId = lo.spells[idx];
      if (sId && SPELL_MAP[sId]) {
        const sp = SPELL_MAP[sId];
        return `
          <div class="ov-slot-card" style="border-color:${sp.color}" data-val-insp="spell:${sp.id}" title="${sp.name} (${sp.cost} Cost)">
            <span class="sk">${idx + 4}</span>
            <span class="sc">${sp.cost}C</span>
            ${ico(sp.icon, 'md')}
            <div class="sname" style="color:${sp.color}">${sp.name}</div>
            <button class="srm" data-unequip-spell="${sp.id}" title="卸下">✕</button>
          </div>
        `;
      }
      return `
        <div class="ov-slot-card empty" title="法術 / 局內道具共用槽 [${idx + 4}]">
          <span class="sk">${idx + 4}</span>
          ${ico('cat_spell', 'xs')}
          <div class="sname muted">法術/道具</div>
        </div>
      `;
    }).join('');

    const abId = lo.abilityItems[0];
    const ab = abId ? ABILITY_ITEM_MAP[abId] : null;
    const abCard = ab
      ? `
        <div class="ov-slot-card" style="border-color:${ab.color}" data-val-insp="ab:${ab.id}" title="${ab.name} (${ab.cost} Cost)">
          <span class="sk">能</span>
          <span class="sc">${ab.cost}C</span>
          ${ico(ab.icon, 'md')}
          <div class="sname" style="color:${ab.color}">${ab.name}</div>
          <button class="srm" data-unequip-ab="${ab.id}" title="卸下">✕</button>
        </div>
      `
      : `
        <div class="ov-slot-card empty" title="唯一能力物品槽 (上限 1 件)">
          <span class="sk">能</span>
          ${ico('cat_ability', 'xs')}
          <div class="sname muted">無能力物</div>
        </div>
      `;

    const ultCard = `
      <div class="ov-slot-card" style="border-color:${ult.color}" id="ov-jump-ult" title="點擊更換終極大絕 [Q]：${ult.name}">
        <span class="sk">Q</span>
        <span class="sc">${ult.chargeCost}⚡</span>
        ${ico(ult.icon, 'md')}
        <div class="sname" style="color:${ult.color}">${ult.name.split(' ')[0]}</div>
      </div>
    `;

    const perksHtml = lo.perks.map(pId => {
      const pk = PERK_MAP[pId];
      if (!pk) return '';
      return `
        <span class="ov-perk-pill" style="border-color:${pk.color}99" data-val-insp="perk:${pk.id}" title="${pk.desc}">
          ${ico(pk.icon, 'xs')}
          <span style="color:${pk.color}">${pk.name}</span>
          <small style="color:var(--rpg-gold-bright)">${pk.cost}C</small>
          <button class="p-rm" data-unequip-perk="${pk.id}" title="卸下">✕</button>
        </span>
      `;
    }).join('');

    return `
      <section class="build-overview-banner">
        <div class="build-ov-header">
          <div class="build-ov-title">
            ${ico('cat_weapon', 'sm')}
            <span>當前出戰流派總覽</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            ${lo.mainWeapons.length > 0 ? `<button class="rpg-btn" data-act-fist="1" style="padding:3px 9px;font-size:11px;">${ico('wpn_fist', 'xs')} 改用徒手 (0C)</button>` : ''}
            <div class="cost-gauge-wrap" title="局外 Lv.50/100 各 +5 負重，Lv.600/700/800/900/1000 各 +1 負重 (最高 35 Cost)">
              ${ico('ico_cost', 'xs')}
              <b style="font-size:12.5px;color:var(--rpg-gold-bright)">負重 Cost: ${costUsed} / ${metaMaxCost}</b>
              <div class="cost-gauge-bar"><div class="cost-gauge-fill" style="width:${costPct}%"></div></div>
            </div>
          </div>
        </div>

        <div class="build-ov-deck">
          <div class="ov-group">
            <div class="ov-group-lbl"><span>主手武器 (${lo.mainWeapons.length}/3)</span></div>
            <div class="ov-slots-row">${mainCards}</div>
          </div>

          <button class="ov-swap-btn" data-quick-swap-hands="1" title="快速互換主手與副手 [V]">⇄<small>互換</small></button>

          <div class="ov-group">
            <div class="ov-group-lbl"><span>副手 (${lo.offhands.length}/2)</span></div>
            <div class="ov-slots-row">${offCards}</div>
          </div>

          <div class="ov-group">
            <div class="ov-group-lbl"><span>戰術法術 / 道具 (${lo.spells.length}/3)</span></div>
            <div class="ov-slots-row">${tacCards}</div>
          </div>

          <div class="ov-group">
            <div class="ov-group-lbl"><span>唯一能力</span></div>
            <div class="ov-slots-row">${abCard}</div>
          </div>

          <div class="ov-group">
            <div class="ov-group-lbl"><span>大絕 [Q]</span></div>
            <div class="ov-slots-row">${ultCard}</div>
          </div>
        </div>

        <div class="ov-perks-row">
          <span style="font-size:11.5px;font-weight:800;color:var(--rpg-gold);display:inline-flex;align-items:center;gap:4px;">
            ${ico('cat_perk', 'xs')} 已掛載天賦 (${lo.perks.length}):
          </span>
          ${perksHtml || '<span class="muted">尚未掛載天賦（可至上方「王國金幣商會」購買並直接點擊裝備）</span>'}
        </div>
      </section>
    `;
  }

  _formatWeaponSpecRows(w) {
    const s = w.stats || {};
    const rows = [];
    const catMap = { melee: '近戰兵刃', bow: '遠程弓弩', wand: '魔導法器', shield: '防具盾牌' };
    rows.push(['武器類型', `${catMap[w.category] || w.category} · ${w.subtype}`]);
    rows.push(['裝備負重', `${w.cost} Cost`]);
    if (w.category === 'bow') {
      const lt = Math.max(0.08, (s.loadTime || 1.2) * BOW_LT_FACTOR);
      rows.push(['滿蓄拉弓 (LT)', `${lt.toFixed(2)} 秒`]);
      rows.push(['基礎箭矢威力', `${s.pow} POW`]);
    } else if (w.category === 'wand') {
      const interval = (s.atkSpd || 0.65) * WAND_INTERVAL_FACTOR;
      rows.push(['施法頻率', `${(1 / interval).toFixed(2)} 次/秒`]);
      if (s.magicDmg) rows.push(['魔法傷害', `${+(s.magicDmg * MAGIC_DMG_MULT).toFixed(1)} MDMG`]);
      if (s.dmg) rows.push(['揮擊傷害', `${+(s.dmg * MELEE_DMG_MULT).toFixed(1)} DMG`]);
      if (s.manaCost) rows.push(['魔力消耗', `${s.manaCost} Mana`]);
    } else {
      const interval = (s.atkSpd || 0.75) * ATK_INTERVAL_MULT;
      rows.push(['揮砍頻率', `${(1 / interval).toFixed(2)} 次/秒`]);
      if (s.dmg) rows.push(['基礎近戰傷害', `${+(s.dmg * MELEE_DMG_MULT).toFixed(1)} DMG`]);
    }
    if (s.hp) rows.push(['生命加成', `${s.hp > 0 ? '+' : ''}${s.hp} HP`]);
    if (s.hpPct) rows.push(['最大生命加成', `+${s.hpPct}% Max HP`]);
    if (s.def) rows.push(['防禦加成', `+${s.def} DEF`]);
    if (s.spd) rows.push(['移動速度', `${s.spd > 0 ? '+' : ''}${s.spd}%`]);
    if (s.baseMana) rows.push(['基礎魔力', `+${s.baseMana}`]);
    if (s.lifesteal) rows.push(['生命偷取', `${s.lifesteal}%`]);
    for (const ek of ['fire', 'water', 'wind', 'earth', 'light', 'dark']) {
      if (s[`em_${ek}`]) rows.push([`${ELEMENTS[ek].name}元素精通`, `${s[`em_${ek}`]} EM`]);
    }
    return rows;
  }

  // ===================== 1. ARMORY TAB (TOP FULL BUILD OVERVIEW + 6 MEDIEVAL COLUMNS) =====================
  _renderMetaArmoryTab(container) {
    const lo = this.meta.startingLoadout;

    const columns = [
      {
        title: '短兵與匕首',
        items: [
          FIST_WEAPON,
          ...WEAPONS.filter(w => w.subtype === 'dagger' || ['baseball_bat', 'iron_sword', 'diamond_sword', 'mace'].includes(w.id))
        ]
      },
      {
        title: '長劍與重型巨劍',
        items: WEAPONS.filter(w =>
          w.subtype === 'longsword' || w.subtype === 'greatsword' || ['pegasus', 'kazeyaiba', 'soul_scythe'].includes(w.id)
        )
      },
      {
        title: '東國大太刀',
        items: WEAPONS.filter(w => w.subtype === 'odachi')
      },
      {
        title: '獵弓與勁弩',
        items: WEAPONS.filter(w => w.category === 'bow')
      },
      {
        title: '元素魔杖與法器',
        items: WEAPONS.filter(w => w.category === 'wand')
      },
      {
        title: '聖盾與重裝防具',
        items: WEAPONS.filter(w => w.category === 'shield')
      }
    ];

    const renderWeaponTile = (w) => {
      const isFist = w.id === 'fist';
      const unlocked = isFist || this.meta.unlockedWeapons.includes(w.id);
      const equipped = isFist
        ? lo.mainWeapons.length === 0
        : (lo.mainWeapons.includes(w.id) || lo.offhands.includes(w.id));
      const activeSel = this.inspectedArmory?.kind === 'weapon' && this.inspectedArmory?.id === w.id;
      const rCol = w.nameColor || RARITY[w.rarity].color;

      let statusHtml = '';
      if (equipped) {
        statusHtml = `<span class="val-status eq">✦ 已裝備 · ${w.cost}C</span>`;
      } else if (unlocked) {
        statusHtml = `<span class="val-status own">已解鎖 · ${w.cost}C</span>`;
      } else if (w.rarity === 'legendary' || w.rarity === 'mythic') {
        const cap = w.rarity === 'mythic' ? RESONANCE_CAP.mythic : RESONANCE_CAP.legendary;
        const cur = this.meta.resonance[w.id] || 0;
        statusHtml = `<span class="val-status lock">共鳴 ${cur}/${cap} · ${w.cost}C</span>`;
      } else {
        statusHtml = `<span class="val-status lock">待鍛造 · ${w.cost}C</span>`;
      }

      return `
        <div class="val-tile ${equipped ? 'equipped' : unlocked ? 'owned' : 'locked'} ${activeSel ? 'active-sel' : ''}"
             data-val-insp="weapon:${w.id}" data-val-dbl="weapon:${w.id}">
          <span class="val-tile-rarity" style="background:${rCol}"></span>
          <div class="val-tile-art">${ico(w.sprite, 'lg')}</div>
          <div class="val-tile-foot">
            ${statusHtml}
            <div class="val-item-name">${w.name}</div>
          </div>
        </div>
      `;
    };

    container.innerHTML = `
      <div class="val-buy-screen">
        ${this._renderMedievalSquadAndStatsSidebarHtml()}

        <div class="val-center-col">
          ${this._renderFullBuildOverviewBannerHtml()}

          <div class="val-columns-board" data-scroll-id="armory-board">
            ${columns.map(col => `
              <div class="val-cat-col">
                <div class="val-cat-hdr">${col.title}</div>
                <div class="val-cat-stack">
                  ${col.items.map(renderWeaponTile).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <aside class="val-spec-col" id="val-spec-pane" data-scroll-id="armory-spec">
          ${this._renderArmorySpecHtml()}
        </aside>
      </div>
    `;

    this._bindHubBoardEvents(container, 'armory');
  }

  _renderArmorySpecHtml() {
    const lo = this.meta.startingLoadout;
    const { kind, id } = this.inspectedArmory || { kind: 'weapon', id: 'broken_odachi' };

    if (kind !== 'weapon') {
      const map = kind === 'spell' ? SPELL_MAP : kind === 'ab' ? ABILITY_ITEM_MAP : PERK_MAP;
      const it = map[id];
      if (!it) return '';
      const eq = (kind === 'spell' && lo.spells.includes(id)) ||
                 (kind === 'ab' && lo.abilityItems.includes(id)) ||
                 (kind === 'perk' && lo.perks.includes(id));
      const kindLbl = kind === 'spell' ? '秘傳法術 [槽 4·5·6]' : kind === 'ab' ? '唯一能力物品 [上限 1]' : '角色天賦 Perk';
      return `
        <div class="val-spec-showcase">${ico(it.icon, 'xl')}</div>
        <h3 class="val-spec-name" style="color:${it.color}">${it.name}</h3>
        <div class="val-spec-sub">${kindLbl} · 負重 ${it.cost} Cost</div>
        <div class="val-spec-rule"></div>
        <div style="font-size:12.5px;line-height:1.55;">${it.desc}</div>
        <div class="val-spec-actions">
          ${eq
            ? `<button class="rpg-btn crimson" data-rm-extra="${kind}:${it.id}">卸下此裝備</button>`
            : `<button class="rpg-btn gold" data-eq-extra="${kind}:${it.id}">掛載至流派</button>`}
        </div>
      `;
    }

    const w = WEAPON_MAP[id] || FIST_WEAPON;
    const isFist = w.id === 'fist';
    const unlocked = isFist || this.meta.unlockedWeapons.includes(w.id);
    const inMain = lo.mainWeapons.includes(w.id);
    const inOff = lo.offhands.includes(w.id);
    const rCol = w.nameColor || RARITY[w.rarity].color;
    const rows = this._formatWeaponSpecRows(w);
    const abilities = getWeaponAbilityList(w);

    let actHtml = '';
    if (isFist) {
      actHtml = lo.mainWeapons.length === 0
        ? `<button class="rpg-btn gold" disabled>✦ 當前已啟用徒手拳擊</button>`
        : `<button class="rpg-btn gold" data-act-fist="1">卸下主武 · 改用徒手拳擊 (0 Cost)</button>`;
    } else if (unlocked) {
      const btns = [];
      if (inMain) {
        btns.push(`<button class="rpg-btn crimson" data-unequip-main="${lo.mainWeapons.indexOf(w.id)}">卸下主手武器</button>`);
      } else {
        btns.push(`<button class="rpg-btn gold" data-eq-main="${w.id}">裝備至主手</button>`);
      }
      if (w.offhandCapable) {
        if (inOff) {
          btns.push(`<button class="rpg-btn crimson" data-unequip-off="${lo.offhands.indexOf(w.id)}">卸下副手武裝</button>`);
        } else {
          btns.push(`<button class="rpg-btn" data-eq-off="${w.id}">裝備至副手</button>`);
        }
      }
      actHtml = btns.join('');
    } else if (w.rarity === 'legendary' || w.rarity === 'mythic') {
      const cap = w.rarity === 'mythic' ? 100 : 20;
      const cur = this.meta.resonance[w.id] || 0;
      actHtml = `<div class="muted" style="border:1px solid var(--rpg-border);border-radius:4px;padding:8px;text-align:center;">僅限局內討伐首領掉落（共鳴進度 ${cur}/${cap}）</div>`;
    } else {
      actHtml = `<div class="muted" style="border:1px solid var(--rpg-border);border-radius:4px;padding:8px;text-align:center;">於局內按 [C] 鍛造合成後即可永久帶出解鎖</div>`;
    }

    return `
      <div class="val-spec-showcase">${ico(w.sprite, 'xl')}</div>
      <h3 class="val-spec-name" style="color:${rCol}">${w.name}</h3>
      <div class="val-spec-sub">${w.en} · ${RARITY[w.rarity].name}</div>
      <div class="val-spec-rule"></div>
      <div class="val-spec-table">
        ${rows.map(([k, v]) => `<div class="val-spec-row"><span>${k}</span><b>${v}</b></div>`).join('')}
      </div>
      <div class="val-spec-actions">${actHtml}</div>
      <div class="val-spec-abilities">
        ${abilities.map(a => `<div class="val-spec-ab"><span class="ab-trig">【${a.trigger}】${a.name}</span><div>${a.desc}</div></div>`).join('')}
      </div>
      ${w.lore ? `<div class="val-spec-lore">「${w.lore}」</div>` : ''}
    `;
  }

  // ===================== 2. KINGDOM GOLD SHOP TAB (TOP BUILD OVERVIEW + 5 COLUMNS) =====================
  _renderMetaShopTab(container) {
    const lo = this.meta.startingLoadout;

    const shopColumns = [
      { title: '攻擊與職階天賦', sub: 'perk', items: PERKS.slice(0, 24) },
      { title: '守護與光環天賦', sub: 'perk', items: PERKS.slice(24) },
      { title: '秘傳法術卷軸 [4·5·6]', sub: 'spell', items: SPELLS },
      {
        title: '元素魔粉與寶石 [唯一能力]',
        sub: 'ab',
        items: ABILITY_ITEMS.filter(a => a.id.startsWith('powder_') || a.id === 'super_powder' || ['ruby', 'sapphire', 'topaz', 'aquamarine', 'simple_prism', 'elemental_prism'].includes(a.id))
      },
      {
        title: '特製箭矢與奇物 [唯一能力]',
        sub: 'ab',
        items: ABILITY_ITEMS.filter(a => !(a.id.startsWith('powder_') || a.id === 'super_powder' || ['ruby', 'sapphire', 'topaz', 'aquamarine', 'simple_prism', 'elemental_prism'].includes(a.id)))
      }
    ];

    const isOwned = (sub, id) =>
      sub === 'perk' ? this.meta.unlockedPerks.includes(id)
      : sub === 'spell' ? this.meta.unlockedSpells.includes(id)
      : this.meta.unlockedAbilityItems.includes(id);

    const isEquipped = (sub, id) =>
      sub === 'perk' ? lo.perks.includes(id)
      : sub === 'spell' ? lo.spells.includes(id)
      : lo.abilityItems.includes(id);

    const renderShopTile = (sub, item) => {
      const owned = isOwned(sub, item.id);
      const eq = isEquipped(sub, item.id);
      const activeSel = this.inspectedShop?.id === item.id;
      let statusHtml = '';
      if (eq) statusHtml = `<span class="val-status eq">✦ 已裝備 · ${item.cost}C</span>`;
      else if (owned) statusHtml = `<span class="val-status own">已擁有 · ${item.cost}C</span>`;
      else statusHtml = `<span class="val-status price">${item.goldPrice} 金幣 · ${item.cost}C</span>`;

      return `
        <div class="val-tile ${eq ? 'equipped' : owned ? 'owned' : ''} ${activeSel ? 'active-sel' : ''}"
             data-shop-insp="${sub}:${item.id}" data-shop-dbl="${sub}:${item.id}">
          <span class="val-tile-rarity" style="background:${item.color || '#e2b857'}"></span>
          <div class="val-tile-art">${ico(item.icon, 'lg')}</div>
          <div class="val-tile-foot">
            ${statusHtml}
            <div class="val-item-name">${item.name}</div>
          </div>
        </div>
      `;
    };

    container.innerHTML = `
      <div class="val-buy-screen">
        ${this._renderMedievalSquadAndStatsSidebarHtml()}

        <div class="val-center-col">
          ${this._renderFullBuildOverviewBannerHtml()}

          <div class="val-columns-board" data-scroll-id="shop-board">
            ${shopColumns.map(col => `
              <div class="val-cat-col">
                <div class="val-cat-hdr">${col.title}</div>
                <div class="val-cat-stack">
                  ${col.items.map(it => renderShopTile(col.sub, it)).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <aside class="val-spec-col" id="val-spec-pane" data-scroll-id="shop-spec">
          ${this._renderShopSpecHtml()}
        </aside>
      </div>
    `;

    this._bindHubBoardEvents(container, 'shop');
  }

  _renderShopSpecHtml() {
    const lo = this.meta.startingLoadout;
    const { sub, id } = this.inspectedShop || { sub: 'perk', id: PERKS[0].id };
    const map = sub === 'perk' ? PERK_MAP : sub === 'spell' ? SPELL_MAP : ABILITY_ITEM_MAP;
    const item = map[id] || PERKS[0];
    const unlockedList = sub === 'perk' ? this.meta.unlockedPerks
      : sub === 'spell' ? this.meta.unlockedSpells : this.meta.unlockedAbilityItems;
    const owned = unlockedList.includes(item.id);
    const eq = sub === 'perk' ? lo.perks.includes(item.id)
      : sub === 'spell' ? lo.spells.includes(item.id) : lo.abilityItems.includes(item.id);

    const typeLbl = sub === 'perk' ? '角色天賦 (無數量上限)' : sub === 'spell' ? '秘傳法術 (戰術槽 4·5·6)' : '唯一能力物品 (上限 1 件)';
    const rows = [
      ['裝備分類', typeLbl],
      ['佔用負重', `${item.cost} Cost`],
      ['商會售價', owned ? '已永久購入' : `${item.goldPrice} 金幣`]
    ];
    if (item.cd) rows.push(['冷卻時間', `${item.cd} 秒`]);
    if (item.manaCost) rows.push(['魔力消耗', `${item.manaCost} Mana`]);
    if (item.staminaCost) rows.push(['耐力消耗', `${item.staminaCost} Stamina`]);

    return `
      <div class="val-spec-showcase">${ico(item.icon, 'xl')}</div>
      <h3 class="val-spec-name" style="color:${item.color || 'var(--rpg-gold-bright)'}">${item.name}</h3>
      <div class="val-spec-sub">${owned ? '已收錄於藏品庫' : `售價 ${item.goldPrice} 金幣`}</div>
      <div class="val-spec-rule"></div>
      <div class="val-spec-table">
        ${rows.map(([k, v]) => `<div class="val-spec-row"><span>${k}</span><b>${v}</b></div>`).join('')}
      </div>
      <div class="val-spec-abilities">
        <div class="val-spec-ab"><span class="ab-trig">【裝備效果】</span><div>${item.desc}</div></div>
      </div>
      <div class="val-spec-actions">
        ${!owned
          ? `<button class="rpg-btn gold" data-buy-item="${sub}:${item.id}">${ico('ico_gold', 'xs')} ${item.goldPrice} 金幣購買並掛載</button>`
          : (eq
              ? `<button class="rpg-btn crimson" data-rm-extra="${sub}:${item.id}">卸下此裝備</button>`
              : `<button class="rpg-btn gold" data-eq-extra="${sub}:${item.id}">${sub === 'ab' && lo.abilityItems.length > 0 ? '替換唯一能力槽' : '裝備至當前流派'}</button>`)
        }
      </div>
    `;
  }

  _bindHubBoardEvents(container, mode) {
    const lo = this.meta.startingLoadout;

    const jumpStats = container.querySelector('#lnk-jump-stats');
    if (jumpStats) jumpStats.onclick = (e) => { e.preventDefault(); this._switchMetaTab('stats_ult'); };
    const jumpUlt = container.querySelector('#ov-jump-ult');
    if (jumpUlt) jumpUlt.onclick = () => this._switchMetaTab('stats_ult');

    container.querySelectorAll('[data-val-insp]').forEach(el => {
      el.addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        const [kind, id] = el.dataset.valInsp.split(':');
        if (mode === 'shop' && kind !== 'weapon') {
          this.inspectedShop = { sub: kind, id };
          container.querySelectorAll('.val-tile').forEach(t => {
            t.classList.toggle('active-sel', t.dataset.shopInsp === `${kind}:${id}`);
          });
          const pane = container.querySelector('#val-spec-pane');
          if (pane) { pane.innerHTML = this._renderShopSpecHtml(); this._bindSpecActions(pane); }
        } else {
          this.inspectedArmory = { kind, id };
          container.querySelectorAll('.val-tile').forEach(t => {
            t.classList.toggle('active-sel', t.dataset.valInsp === `${kind}:${id}`);
          });
          const pane = container.querySelector('#val-spec-pane');
          if (pane) { pane.innerHTML = this._renderArmorySpecHtml(); this._bindSpecActions(pane); }
        }
      });
    });

    container.querySelectorAll('[data-val-dbl]').forEach(el => {
      el.addEventListener('dblclick', () => {
        const [kind, id] = el.dataset.valDbl.split(':');
        if (kind !== 'weapon') return;
        if (id === 'fist') { lo.mainWeapons = []; saveMetaSave(this.meta); this.renderMetaHub(); return; }
        if (!this.meta.unlockedWeapons.includes(id)) return;
        const w = WEAPON_MAP[id];
        if (lo.mainWeapons.includes(id)) {
          lo.mainWeapons = lo.mainWeapons.filter(x => x !== id);
          saveMetaSave(this.meta); this.renderMetaHub();
        } else if (lo.offhands.includes(id)) {
          lo.offhands = lo.offhands.filter(x => x !== id);
          saveMetaSave(this.meta); this.renderMetaHub();
        } else if (w.category === 'shield') {
          this._equipMetaOffhand(id);
        } else {
          this._equipMetaMain(id);
        }
      });
    });

    container.querySelectorAll('[data-shop-insp]').forEach(el => {
      el.addEventListener('click', () => {
        const [sub, id] = el.dataset.shopInsp.split(':');
        this.inspectedShop = { sub, id };
        container.querySelectorAll('.val-tile').forEach(t => {
          t.classList.toggle('active-sel', t.dataset.shopInsp === `${sub}:${id}`);
        });
        const pane = container.querySelector('#val-spec-pane');
        if (pane) { pane.innerHTML = this._renderShopSpecHtml(); this._bindSpecActions(pane); }
      });
    });

    container.querySelectorAll('[data-shop-dbl]').forEach(el => {
      el.addEventListener('dblclick', () => {
        const [sub, id] = el.dataset.shopDbl.split(':');
        const list = sub === 'perk' ? this.meta.unlockedPerks : sub === 'spell' ? this.meta.unlockedSpells : this.meta.unlockedAbilityItems;
        if (!list.includes(id)) {
          this._buyShopItemBySub(sub, id);
        } else {
          this._toggleMetaExtra(sub, id);
        }
      });
    });

    container.querySelectorAll('[data-quick-swap-hands]').forEach(b => b.onclick = () => this._quickSwapMetaHands());

    container.querySelectorAll('[data-save-preset]').forEach(b => b.onclick = () => {
      const idx = Number(b.dataset.savePreset);
      this.meta.presets[idx] = JSON.parse(JSON.stringify(lo));
      saveMetaSave(this.meta); this.showToast(`已儲存流派套裝 ${idx + 1}`); this.renderMetaHub();
    });
    container.querySelectorAll('[data-load-preset]').forEach(b => b.onclick = () => {
      const idx = Number(b.dataset.loadPreset);
      if (!this.meta.presets[idx]) return this.showToast(`套裝 ${idx + 1} 尚無紀錄`);
      this.meta.startingLoadout = JSON.parse(JSON.stringify(this.meta.presets[idx]));
      validateStartingLoadout(this.meta);
      saveMetaSave(this.meta); this.renderMetaHub();
    });

    this._bindSpecActions(container);
  }

  _bindSpecActions(root) {
    const lo = this.meta.startingLoadout;
    root.querySelectorAll('[data-act-fist]').forEach(b => b.onclick = () => {
      lo.mainWeapons = []; saveMetaSave(this.meta); this.renderMetaHub();
    });
    root.querySelectorAll('[data-unequip-main]').forEach(b => b.onclick = (e) => {
      e.stopPropagation();
      lo.mainWeapons.splice(Number(b.dataset.unequipMain), 1);
      saveMetaSave(this.meta); this.renderMetaHub();
    });
    root.querySelectorAll('[data-unequip-off]').forEach(b => b.onclick = (e) => {
      e.stopPropagation();
      lo.offhands.splice(Number(b.dataset.unequipOff), 1);
      saveMetaSave(this.meta); this.renderMetaHub();
    });
    root.querySelectorAll('[data-unequip-spell]').forEach(b => b.onclick = (e) => {
      e.stopPropagation();
      lo.spells = lo.spells.filter(x => x !== b.dataset.unequipSpell);
      saveMetaSave(this.meta); this.renderMetaHub();
    });
    root.querySelectorAll('[data-unequip-ab]').forEach(b => b.onclick = (e) => {
      e.stopPropagation();
      lo.abilityItems = [];
      saveMetaSave(this.meta); this.renderMetaHub();
    });
    root.querySelectorAll('[data-unequip-perk]').forEach(b => b.onclick = (e) => {
      e.stopPropagation();
      lo.perks = lo.perks.filter(x => x !== b.dataset.unequipPerk);
      saveMetaSave(this.meta); this.renderMetaHub();
    });
    root.querySelectorAll('[data-eq-main]').forEach(b => b.onclick = () => this._equipMetaMain(b.dataset.eqMain));
    root.querySelectorAll('[data-eq-off]').forEach(b => b.onclick = () => this._equipMetaOffhand(b.dataset.eqOff));
    root.querySelectorAll('[data-eq-extra]').forEach(b => b.onclick = () => {
      const [k, id] = b.dataset.eqExtra.split(':');
      this._toggleMetaExtra(k, id, true);
    });
    root.querySelectorAll('[data-rm-extra]').forEach(b => b.onclick = () => {
      const [k, id] = b.dataset.rmExtra.split(':');
      this._toggleMetaExtra(k, id, false);
    });
    root.querySelectorAll('[data-buy-item]').forEach(b => b.onclick = () => {
      const [sub, id] = b.dataset.buyItem.split(':');
      this._buyShopItemBySub(sub, id);
    });
  }

  _quickSwapMetaHands() {
    const lo = this.meta.startingLoadout;
    const mId = lo.mainWeapons[0] || null;
    const oId = lo.offhands[0] || null;
    const mWpn = mId ? WEAPON_MAP[mId] : null;
    if (mId && oId) {
      if (mWpn?.offhandCapable) {
        lo.mainWeapons[0] = oId;
        lo.offhands[0] = mId;
      } else if (lo.mainWeapons.length < MAX_MAIN_WEAPONS) {
        lo.offhands.splice(0, 1);
        lo.mainWeapons.unshift(oId);
      } else {
        return this.showToast(`${mWpn?.name} 為雙手武器，無法置入副手`);
      }
    } else if (!mId && oId) {
      lo.offhands.splice(0, 1);
      lo.mainWeapons.push(oId);
    } else if (mId && !oId) {
      if (mWpn?.offhandCapable) {
        lo.mainWeapons.splice(0, 1);
        lo.offhands.push(mId);
      } else {
        return this.showToast(`${mWpn?.name} 無法置入副手`);
      }
    }
    saveMetaSave(this.meta);
    this.renderMetaHub();
  }

  _equipMetaMain(wId) {
    const lo = this.meta.startingLoadout;
    const w = WEAPON_MAP[wId];
    const maxCost = this._getMetaMaxCost();
    if (!w) return;
    if (lo.mainWeapons.length >= MAX_MAIN_WEAPONS) return this.showToast('主手槽已滿 (3/3)！');
    if (!canFitInCost(lo, w.cost, maxCost)) return this.showToast(`超出負重上限 ${maxCost} Cost！`);
    lo.mainWeapons.push(w.id);
    saveMetaSave(this.meta); this.renderMetaHub();
  }

  _equipMetaOffhand(wId) {
    const lo = this.meta.startingLoadout;
    const w = WEAPON_MAP[wId];
    const maxCost = this._getMetaMaxCost();
    if (!w || !w.offhandCapable) return;
    if (lo.offhands.length >= MAX_OFFHANDS) return this.showToast('副手槽已滿 (2/2)！');
    if (!canFitInCost(lo, w.cost, maxCost)) return this.showToast(`超出負重上限 ${maxCost} Cost！`);
    lo.offhands.push(w.id);
    saveMetaSave(this.meta); this.renderMetaHub();
  }

  _toggleMetaExtra(kind, id, forceEquip = null) {
    const lo = this.meta.startingLoadout;
    const maxCost = this._getMetaMaxCost();
    const map = kind === 'spell' ? SPELL_MAP : kind === 'ab' ? ABILITY_ITEM_MAP : PERK_MAP;
    const item = map[id];
    if (!item) return;

    if (kind === 'ab') {
      const has = lo.abilityItems.includes(id);
      if (has && forceEquip !== true) {
        lo.abilityItems = [];
      } else {
        const prevCost = lo.abilityItems[0] ? (ABILITY_ITEM_MAP[lo.abilityItems[0]]?.cost || 0) : 0;
        if (computeLoadoutCost(lo) - prevCost + item.cost > maxCost) {
          return this.showToast(`超出負重上限 ${maxCost} Cost！`);
        }
        lo.abilityItems = [id];
      }
    } else if (kind === 'spell') {
      const has = lo.spells.includes(id);
      if (has && forceEquip !== true) {
        lo.spells = lo.spells.filter(x => x !== id);
      } else if (!has) {
        if (lo.spells.length >= MAX_TACTICAL_SLOTS) return this.showToast('戰術法術/道具槽最多 3 格！');
        if (!canFitInCost(lo, item.cost, maxCost)) return this.showToast(`超出負重上限 ${maxCost} Cost！`);
        lo.spells.push(id);
      }
    } else {
      const has = lo.perks.includes(id);
      if (has && forceEquip !== true) {
        lo.perks = lo.perks.filter(x => x !== id);
      } else if (!has) {
        if (!canFitInCost(lo, item.cost, maxCost)) return this.showToast(`超出負重上限 ${maxCost} Cost！`);
        lo.perks.push(id);
      }
    }
    saveMetaSave(this.meta);
    this.renderMetaHub();
  }

  _buyShopItemBySub(sub, id) {
    const catalog = sub === 'perk' ? PERKS : sub === 'spell' ? SPELLS : ABILITY_ITEMS;
    const unlockedList = sub === 'perk' ? this.meta.unlockedPerks
      : sub === 'spell' ? this.meta.unlockedSpells : this.meta.unlockedAbilityItems;
    if (unlockedList.includes(id)) return;
    const item = catalog.find(x => x.id === id);
    if (!item) return;
    if (this.meta.gold < item.goldPrice) return this.showToast('金幣不足！進局討伐魔物與首領可快速獲取金幣！');
    this.meta.gold -= item.goldPrice;
    unlockedList.push(item.id);

    const lo = this.meta.startingLoadout;
    const maxCost = this._getMetaMaxCost();
    if (sub === 'perk' && canFitInCost(lo, item.cost, maxCost)) {
      lo.perks.push(item.id);
    } else if (sub === 'spell' && lo.spells.length < MAX_TACTICAL_SLOTS && canFitInCost(lo, item.cost, maxCost)) {
      lo.spells.push(item.id);
    } else if (sub === 'ab') {
      const prevCost = lo.abilityItems[0] ? (ABILITY_ITEM_MAP[lo.abilityItems[0]]?.cost || 0) : 0;
      if (computeLoadoutCost(lo) - prevCost + item.cost <= maxCost) {
        lo.abilityItems = [item.id];
      }
    }
    saveMetaSave(this.meta);
    this.showToast(`已購入「${item.name}」！`);
    this.renderMetaHub();
  }

  // ===================== 3. SIX-STATS & 15 ULTIMATES TAB =====================
  _renderMetaStatsAndUltTab(container) {
    const budget = getMetaSkillPointBudget(this.meta.metaLevel);
    const used = getAllocatedMetaPoints(this.meta);
    const selUlt = ULTIMATE_MAP[this.meta.selectedUltimate] || ULTIMATES[0];

    container.innerHTML = `
      ${this._renderFullBuildOverviewBannerHtml()}
      <div class="split-2">
        <div class="panel-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
            <h3 style="margin:0;color:var(--rpg-gold-bright);">六維基礎天賦配點 (最高 Lv.1000)</h3>
            <span class="pill cost">可用點數 <b>${budget - used} / ${budget}</b></span>
          </div>
          <div class="muted" style="font-size:11px;margin-bottom:8px;">
            Lv.1–100 每 10 級 +1 點 · Lv.120–580 每 20 級 +1 點（Lv.580 滿 36 點） · 負重上限於 Lv.50/100 (+5) 及 Lv.600/700/800/900/1000 (+1) 擴容！
          </div>
          <div class="stat-alloc-list">
            ${SIX_STATS.map(st => {
              const val = this.meta.metaStats[st.id] || 0;
              const pips = [0, 1, 2, 3, 4, 5].map(i => `<span class="stat-pip ${i < val ? 'on' : ''}"></span>`).join('');
              return `
                <div class="stat-alloc-row">
                  <div style="display:flex;align-items:center;gap:10px;">
                    ${ico(st.icon, 'md')}
                    <div>
                      <strong style="color:${st.color}">${st.name}</strong>
                      <span class="stat-pip-bar">${pips}</span>
                      <div class="muted">${st.desc}</div>
                    </div>
                  </div>
                  <div style="display:flex;gap:5px;">
                    <button class="rpg-btn" data-stat-sub="${st.id}">−</button>
                    <button class="rpg-btn gold" data-stat-add="${st.id}">＋</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
          <button class="rpg-btn" id="btn-reset-stats" style="margin-top:10px;">重置全部配點</button>
        </div>

        <div class="panel-card">
          <h3 style="margin:0 0 8px;color:var(--rpg-gold-bright);">選擇終極大絕 Ultimate [Q]</h3>
          <div style="display:flex;gap:12px;align-items:center;background:var(--rpg-gold-bg);border:1.5px solid var(--rpg-gold);border-radius:6px;padding:10px;margin-bottom:10px;">
            ${ico(selUlt.icon, 'xl')}
            <div>
              <h4 style="margin:0;font-size:17px;color:${selUlt.color}">${selUlt.name}</h4>
              <span class="pill gold">⚡ 充能需求 ${selUlt.chargeCost}</span>
              <div style="font-size:12px;margin-top:5px;">${selUlt.desc}</div>
            </div>
          </div>

          <div class="ult-grid" data-scroll-id="ult-grid">
            ${ULTIMATES.map(u => {
              const active = this.meta.selectedUltimate === u.id;
              return `
                <div class="val-tile ${active ? 'equipped active-sel' : ''}" data-pick-ult="${u.id}">
                  <div class="val-tile-art">${ico(u.icon, 'md')}</div>
                  <div class="val-tile-foot">
                    <span class="val-status ${active ? 'eq' : 'own'}">${active ? '✦ 已選用' : `${u.chargeCost} 能量`}</span>
                    <div class="val-item-name">${u.name.split(' ')[0]}</div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;

    this._bindSpecActions(container);
    container.querySelectorAll('[data-quick-swap-hands]').forEach(b => b.onclick = () => this._quickSwapMetaHands());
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

  // ===================== 4. KEYBINDS TAB =====================
  _renderMetaSettingsTab(container) {
    const labels = [
      ['skillE', 'cat_weapon', '武器主動技 [單按 E / 雙擊 E]'],
      ['shieldBlock', 'cat_shield', '副手盾牌格擋 / 紅光完美格擋'],
      ['handSwap', 'wpn_torrent_dagger', '主手 ⇄ 副手快速互換'],
      ['offhandSwap', 'shd_iron', '副手槽 1 / 2 切換'],
      ['tactical1', 'cat_spell', '戰術法術/道具槽 1'],
      ['tactical2', 'cat_gadget', '戰術法術/道具槽 2'],
      ['tactical3', 'gdg_grenade', '戰術法術/道具槽 3'],
      ['ultimate', 'hud_ult', '施放終極大絕 Ultimate'],
      ['dash', 'cat_mobility', '衝刺閃避 Dash'],
      ['ping', 'ico_ping', '方向箭頭標記 Ping (亦支援滑鼠中鍵 / Alt+左鍵)'],
      ['autoAttack', 'eff_sword', '自動攻擊開關 (預設開啟)'],
      ['autoAim', 'ico_arrow_buff', '自動瞄準開關'],
      ['buildMenu', 'bld_arrow_turret', '陣地建造選單'],
      ['craftMenu', 'bld_forge', '魔晶鍛造工坊'],
      ['backpack', 'ico_cost', '流派總覽與行囊面板'],
      ['perksMenu', 'cat_perk', '已解鎖天賦秘典獨立頁'],
      ['manaCharge', 'cat_mana', '長按突破 BaseMana 強行聚魔']
    ];
    container.innerHTML = `
      <div class="panel-card">
        <h3 style="margin:0 0 10px;color:var(--rpg-gold-bright);">操作與快捷鍵自訂綁定</h3>
        <div class="stat-alloc-list">
          ${labels.map(([k, ic, title]) => `
            <div class="stat-alloc-row">
              <span style="display:inline-flex;align-items:center;gap:8px;">${ico(ic, 'sm')} ${title}</span>
              <button class="rpg-btn ${this.capturingKeyFor === k ? 'gold' : ''}" data-rebind="${k}">
                ${this.capturingKeyFor === k ? '請按新鍵...' : this.meta.keybinds[k]}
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

  // ===================== IN-RUN PANELS ([B], [C], [Tab]) =====================
  togglePanel(panelName) {
    if (!this.game?.running) return;
    this._hideHotbarTooltip();
    if (this.activeInRunPanel === panelName) {
      this.closeAllPanels();
      return;
    }
    this.activeInRunPanel = panelName;
    this.elPanelOverlay.classList.remove('hidden');
    this.elPanelContent.scrollTop = 0;
    if (panelName === 'build') this._renderBuildPanel();
    else if (panelName === 'craft') this._renderCraftPanel();
    else if (panelName === 'backpack') this._renderBackpackPanel();
    else if (panelName === 'perks') this._renderInRunPerksPanel();
  }

  closeAllPanels() {
    this.activeInRunPanel = null;
    this.elPanelOverlay.classList.add('hidden');
  }

  _formatMatChips(costObj, bag) {
    return `<div class="mat-chip-row">` + Object.entries(costObj || {}).map(([m, req]) => {
      const mat = MATERIALS[m];
      const cur = bag[m] || 0;
      const ok = cur >= req;
      return `<span class="mat-chip ${ok ? 'ok' : 'lack'}" title="${mat?.name || m}">${ico(mat?.icon || 'mat_stone', 'xs')} ${cur}/${req}</span>`;
    }).join('') + `</div>`;
  }

  _renderBuildPanel() {
    this._withPreservedScroll(() => {
      const g = this.game;
      const selBld = BUILDING_MAP[this.inspectedBuildId] || BUILDINGS[0];
      const selAfford = hasResources(g.sharedResources, selBld.cost);

      const col1Ids = new Set(['campfire', 'arcane_forge', 'wood_fence', 'stone_wall', 'bedrock_wall']);
      const col2Ids = new Set(['arrow_turret', 'tower_water', 'tower_wind', 'tower_fire', 'tower_earth']);
      const cols = [
        { title: '防禦工事與工坊', items: BUILDINGS.filter(b => col1Ids.has(b.id)) },
        { title: '箭塔與元素水晶塔', items: BUILDINGS.filter(b => col2Ids.has(b.id)) },
        { title: '自動採集與聖物祭壇', items: BUILDINGS.filter(b => !col1Ids.has(b.id) && !col2Ids.has(b.id)) }
      ];

      this.elPanelContent.innerHTML = `
        <div class="modal-head">
          <h3>${ico('bld_arrow_turret', 'md')} [B] 陣地防禦建造</h3>
          <button class="rpg-btn" id="btn-close-panel">✕ 關閉 [Esc]</button>
        </div>
        <div class="val-buy-screen modal-mode">
          <div class="val-columns-board">
            ${cols.map(c => `
              <div class="val-cat-col">
                <div class="val-cat-hdr">${c.title}</div>
                <div class="val-cat-stack">
                  ${c.items.map(b => {
                    const ok = hasResources(g.sharedResources, b.cost);
                    const act = b.id === selBld.id;
                    return `
                      <div class="val-tile ${ok ? 'owned' : 'locked'} ${act ? 'active-sel' : ''}"
                           data-bld-insp="${b.id}" data-bld-dbl="${b.id}">
                        <div class="val-tile-art">${ico(b.sprite, 'lg')}</div>
                        <div class="val-tile-foot">
                          <span class="val-status ${ok ? 'eq' : 'lock'}">${ok ? '可建造' : '素材不足'} · 耐久 ${b.hp}</span>
                          <div class="val-item-name">${b.name.split(' ')[0]}</div>
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            `).join('')}
          </div>

          <aside class="val-spec-col">
            <div class="val-spec-showcase">${ico(selBld.sprite, 'xl')}</div>
            <h3 class="val-spec-name">${selBld.name}</h3>
            <div class="val-spec-sub">建築耐久度: ${selBld.hp}</div>
            <div class="val-spec-rule"></div>
            ${this._formatMatChips(selBld.cost, g.sharedResources)}
            <div style="font-size:12.5px;line-height:1.5;margin-top:8px;">${selBld.desc}</div>
            <div class="val-spec-actions">
              <button class="rpg-btn ${selAfford ? 'gold' : ''}" data-pick-build="${selBld.id}">
                ${selAfford ? '選擇並於地圖預覽放置' : '共享素材不足'}
              </button>
            </div>
          </aside>
        </div>
      `;

      this.elPanelContent.querySelector('#btn-close-panel').onclick = () => this.closeAllPanels();
    const swPerks = this.elPanelContent.querySelector('#btn-switch-to-perks');
    if (swPerks) swPerks.onclick = () => {
      this.activeInRunPanel = 'perks';
      this._renderInRunPerksPanel();
    };
      this.elPanelContent.querySelectorAll('[data-bld-insp]').forEach(el => el.onclick = () => {
        this.inspectedBuildId = el.dataset.bldInsp;
        this._renderBuildPanel();
      });
      const startPlace = (bId) => {
        g.selectedBuildId = bId;
        this.closeAllPanels();
        this.showToast(`左鍵於綠格放置「${BUILDING_MAP[bId]?.name}」，右鍵取消`);
      };
      this.elPanelContent.querySelectorAll('[data-bld-dbl]').forEach(el => el.ondblclick = () => startPlace(el.dataset.bldDbl));
      this.elPanelContent.querySelectorAll('[data-pick-build]').forEach(btn => btn.onclick = () => startPlace(btn.dataset.pickBuild));
    });
  }

  _renderCraftPanel() {
    this._withPreservedScroll(() => {
      const g = this.game;
      const p = g.localPlayer;
      const nearForge = isNearArcaneForge(p, g.buildings);
      const unlockedSet = new Set(this.meta.unlockedWeapons || []);
      const existingWpnIds = new Set(CRAFTING_RECIPES.filter(r => r.type === 'weapon').map(r => r.weaponId));

      // Dynamic 0-cost recipes for ALL unlocked weapons not already in CRAFTING_RECIPES (Legendary, Mythic & Starter weapons!)
      const unlockedExtraRecipes = WEAPONS
        .filter(w => unlockedSet.has(w.id) && !existingWpnIds.has(w.id))
        .sort((a, b) => {
          const order = { mythic: 0, legendary: 1, epic: 2, rare: 3, uncommon: 4, common: 5 };
          return (order[a.rarity] ?? 9) - (order[b.rarity] ?? 9);
        })
        .map(w => ({
          id: `unlocked_${w.id}`,
          type: 'weapon',
          weaponId: w.id,
          name: w.name,
          requiresForge: false,
          cost: {}
        }));

      const allRecipes = [...CRAFTING_RECIPES, ...unlockedExtraRecipes];
      const selRcp = allRecipes.find(r => r.id === this.inspectedCraftId) || allRecipes[0];

      const cols = [
        ...(unlockedExtraRecipes.length > 0 ? [{ title: '✨ 已解鎖神兵 (免素材)', items: unlockedExtraRecipes }] : []),
        { title: '戰地煉金補給', items: CRAFTING_RECIPES.filter(r => r.type === 'consumable') },
        { title: '基礎行軍鍛造', items: CRAFTING_RECIPES.filter(r => r.type === 'weapon' && !r.requiresForge) },
        { title: '精良奧術兵裝', items: CRAFTING_RECIPES.filter(r => r.type === 'weapon' && r.requiresForge && WEAPON_MAP[r.weaponId]?.rarity === 'rare') },
        { title: '史詩百煉神鐵', items: CRAFTING_RECIPES.filter(r => r.type === 'weapon' && WEAPON_MAP[r.weaponId]?.rarity === 'epic' && !Object.keys(r.cost).some(k => k.startsWith('crystal_'))) },
        { title: '史詩魔晶武裝', items: CRAFTING_RECIPES.filter(r => r.type === 'weapon' && WEAPON_MAP[r.weaponId]?.rarity === 'epic' && Object.keys(r.cost).some(k => k.startsWith('crystal_'))) }
      ];

      const renderTile = (rcp) => {
        const isFreeUnlocked = rcp.type === 'weapon' && unlockedSet.has(rcp.weaponId);
        const affordable = isFreeUnlocked || hasResources(g.sharedResources, rcp.cost);
        const forgeOk = isFreeUnlocked || !rcp.requiresForge || nearForge;
        const act = rcp.id === selRcp.id;
        if (rcp.type === 'consumable') {
          return `
            <div class="val-tile ${affordable ? 'owned' : 'locked'} ${act ? 'active-sel' : ''}"
                 data-rcp-insp="${rcp.id}" data-rcp-dbl="${rcp.id}">
              <div class="val-tile-art">${ico(rcp.icon || 'gdg_large_hp', 'lg')}</div>
              <div class="val-tile-foot">
                <span class="val-status ${affordable ? 'eq' : 'lock'}">${affordable ? '可調配' : '缺素材'}</span>
                <div class="val-item-name">${rcp.name.split(' ')[0]}</div>
              </div>
            </div>
          `;
        }
        const w = WEAPON_MAP[rcp.weaponId];
        const owned = p.loadout.mainWeapons.includes(w.id) || p.loadout.offhands.includes(w.id) || p.backpack.weapons.includes(w.id);
        const rCol = w.nameColor || RARITY[w.rarity].color;
        return `
          <div class="val-tile ${owned ? 'equipped' : (affordable && forgeOk) ? 'owned' : 'locked'} ${act ? 'active-sel' : ''}"
               data-rcp-insp="${rcp.id}" data-rcp-dbl="${rcp.id}">
            <span class="val-tile-rarity" style="background:${rCol}"></span>
            <div class="val-tile-art">${ico(w.sprite, 'lg')}</div>
            <div class="val-tile-foot">
              <span class="val-status ${owned ? 'eq' : isFreeUnlocked ? 'own' : (affordable && forgeOk) ? 'own' : 'lock'}">
                ${owned ? '✦ 本局已持有' : isFreeUnlocked ? `✦ 免素材 · ${w.cost}C` : (!forgeOk ? '需奧術鍛台' : affordable ? `可鍛造 · ${w.cost}C` : `${w.cost}C`)}
              </span>
              <div class="val-item-name" style="${isFreeUnlocked ? `color:${rCol}` : ''}">${w.name}</div>
            </div>
          </div>
        `;
      };

      const renderSpec = () => {
        const isFreeUnlocked = selRcp.type === 'weapon' && unlockedSet.has(selRcp.weaponId);
        const affordable = isFreeUnlocked || hasResources(g.sharedResources, selRcp.cost);
        const forgeOk = isFreeUnlocked || !selRcp.requiresForge || nearForge;
        if (selRcp.type === 'consumable') {
          return `
            <div class="val-spec-showcase">${ico(selRcp.icon || 'gdg_large_hp', 'xl')}</div>
            <h3 class="val-spec-name">${selRcp.name}</h3>
            <div class="val-spec-sub">戰地即用補給</div>
            <div class="val-spec-rule"></div>
            ${this._formatMatChips(selRcp.cost, g.sharedResources)}
            <div style="font-size:12.5px;margin-top:8px;">${selRcp.desc}</div>
            <div class="val-spec-actions">
              <button class="rpg-btn ${affordable ? 'gold' : ''}" data-do-craft="${selRcp.id}">立即合成並使用</button>
            </div>
          `;
        }
        const w = WEAPON_MAP[selRcp.weaponId];
        const owned = p.loadout.mainWeapons.includes(w.id) || p.loadout.offhands.includes(w.id) || p.backpack.weapons.includes(w.id);
        const rows = this._formatWeaponSpecRows(w);
        return `
          <div class="val-spec-showcase">${ico(w.sprite, 'xl')}</div>
          <h3 class="val-spec-name" style="color:${w.nameColor || RARITY[w.rarity].color}">${w.name}</h3>
          <div class="val-spec-sub">${w.en} · ${RARITY[w.rarity].name}</div>
          <div class="val-spec-rule"></div>
          ${isFreeUnlocked
            ? `<div class="pill cost" style="margin-bottom:6px;display:inline-flex;">✨ 已永久解鎖 · 免素材 0 資源直接重鑄</div>`
            : this._formatMatChips(selRcp.cost, g.sharedResources)}
          <div class="val-spec-table">
            ${rows.map(([k, v]) => `<div class="val-spec-row"><span>${k}</span><b>${v}</b></div>`).join('')}
          </div>
          <div class="val-spec-actions">
            ${owned
              ? `<button class="rpg-btn gold" disabled>✦ 已收錄於當前流派或行囊</button>`
              : `<button class="rpg-btn ${(affordable && forgeOk) ? 'gold' : ''}" data-do-craft="${selRcp.id}">
                  ${isFreeUnlocked ? '✨ 免素材重鑄此武器 (0 消耗)' : !forgeOk ? '需靠近奧術鍛造台 [B]' : (affordable ? '⚒️ 鍛造並登錄永久帶出' : '素材或魔晶不足')}
                 </button>`}
          </div>
          <div class="val-spec-abilities">
            ${getWeaponAbilityList(w).map(a => `<div class="val-spec-ab"><span class="ab-trig">【${a.trigger}】${a.name}</span><div>${a.desc}</div></div>`).join('')}
          </div>
        `;
      };

      this.elPanelContent.innerHTML = `
        <div class="modal-head">
          <h3>
            ${ico('bld_forge', 'md')} [C] 奧術魔晶鍛造工坊
            ${nearForge
              ? `<span class="pill cost">✓ 已連接奧術鍛造台</span>`
              : `<span class="pill warn">未靠近鍛台（已解鎖武器隨時免素材重鑄）</span>`}
          </h3>
          <button class="rpg-btn" id="btn-close-panel">✕ 關閉 [Esc]</button>
        </div>
        <div class="val-buy-screen modal-mode">
          <div class="val-columns-board">
            ${cols.map(c => `
              <div class="val-cat-col">
                <div class="val-cat-hdr">${c.title}</div>
                <div class="val-cat-stack">${c.items.map(renderTile).join('')}</div>
              </div>
            `).join('')}
          </div>
          <aside class="val-spec-col">${renderSpec()}</aside>
        </div>
      `;

      this.elPanelContent.querySelector('#btn-close-panel').onclick = () => this.closeAllPanels();
    const swPerks = this.elPanelContent.querySelector('#btn-switch-to-perks');
    if (swPerks) swPerks.onclick = () => {
      this.activeInRunPanel = 'perks';
      this._renderInRunPerksPanel();
    };
      this.elPanelContent.querySelectorAll('[data-rcp-insp]').forEach(el => el.onclick = () => {
        this.inspectedCraftId = el.dataset.rcpInsp;
        this._renderCraftPanel();
      });
      const doCraft = (id) => {
        const rcp = allRecipes.find(r => r.id === id);
        if (!rcp) return;
        const res = executeCraftingRecipe(rcp, p, g);
        this.showToast(res.msg);
        this._renderCraftPanel();
      };
      this.elPanelContent.querySelectorAll('[data-rcp-dbl]').forEach(el => el.ondblclick = () => doCraft(el.dataset.rcpDbl));
      this.elPanelContent.querySelectorAll('[data-do-craft]').forEach(btn => btn.onclick = () => doCraft(btn.dataset.doCraft));
    });
  }

  // ===================== IN-RUN [Tab] FULL BUILD OVERVIEW & BACKPACK =====================
  _renderBackpackPanel() {
    this._withPreservedScroll(() => {
      const g = this.game;
      const p = g.localPlayer;
      g.syncTacticalToLoadout(p);
      const lo = p.loadout;
      const bp = p.backpack;
      const st = p.computed;
      const costUsed = computeLoadoutCost(lo);
      const runMaxCost = this._getInRunMaxCost(p);
      const costPct = Math.min(100, (costUsed / runMaxCost) * 100);
      const defRed = computeDefenseReductionPct(st.def).toFixed(1);

      const mainCards = [0, 1, 2].map(idx => {
        const wId = lo.mainWeapons[idx];
        if (wId && WEAPON_MAP[wId]) {
          const w = WEAPON_MAP[wId];
          const rCol = w.nameColor || RARITY[w.rarity].color;
          return `
            <div class="ov-slot-card ${p.activeMainIdx === idx ? 'target' : ''}" style="border-color:${rCol}" data-bp-sel-main="${idx}" title="${w.name}">
              <span class="sk">${idx + 1}</span><span class="sc">${w.cost}C</span>
              ${ico(w.sprite, 'md')}
              <div class="sname" style="color:${rCol}">${w.name}</div>
              <button class="srm" data-bp-unmain="${idx}">✕</button>
            </div>
          `;
        }
        if (idx === 0 && lo.mainWeapons.length === 0) {
          return `<div class="ov-slot-card" title="徒手拳擊 (3.0 DMG · 0C)"><span class="sk">1</span><span class="sc">0C</span>${ico('wpn_fist', 'md')}<div class="sname" style="color:var(--rpg-gold-bright)">徒手拳擊</div></div>`;
        }
        return `<div class="ov-slot-card empty"><span class="sk">${idx + 1}</span>${ico('cat_weapon', 'xs')}<div class="sname muted">空主手</div></div>`;
      }).join('');

      const offCards = [0, 1].map(idx => {
        const oId = lo.offhands[idx];
        if (oId && WEAPON_MAP[oId]) {
          const w = WEAPON_MAP[oId];
          const rCol = w.nameColor || RARITY[w.rarity].color;
          return `
            <div class="ov-slot-card ${p.activeOffhandIdx === idx ? 'target' : ''}" style="border-color:${rCol}" data-bp-sel-off="${idx}" title="${w.name}">
              <span class="sk">X${idx + 1}</span><span class="sc">${w.cost}C</span>
              ${ico(w.sprite, 'md')}
              <div class="sname" style="color:${rCol}">${w.name}</div>
              <button class="srm" data-bp-unoff="${idx}">✕</button>
            </div>
          `;
        }
        return `<div class="ov-slot-card empty"><span class="sk">X${idx + 1}</span>${ico('cat_shield', 'xs')}<div class="sname muted">空副手</div></div>`;
      }).join('');

      const tacCards = [0, 1, 2].map(idx => {
        const slot = p.tacticalSlots[idx];
        const isTarget = this.selectedTacSlot === idx;
        if (slot && slot.kind === 'gadget' && GADGET_MAP[slot.id]) {
          const gd = GADGET_MAP[slot.id];
          return `
            <div class="ov-slot-card ${isTarget ? 'target' : ''}" data-bp-tac-target="${idx}" title="${gd.name}">
              <span class="sk">${idx + 4}</span><span class="sc">x${slot.charges}</span>
              ${ico(gd.icon, 'md')}
              <div class="sname">${gd.name}</div>
              <button class="srm" data-bp-untac="${idx}">✕</button>
            </div>
          `;
        }
        if (slot && slot.kind === 'spell' && SPELL_MAP[slot.id]) {
          const sp = SPELL_MAP[slot.id];
          return `
            <div class="ov-slot-card ${isTarget ? 'target' : ''}" style="border-color:${sp.color}" data-bp-tac-target="${idx}" title="${sp.name}">
              <span class="sk">${idx + 4}</span><span class="sc">${sp.cost}C</span>
              ${ico(sp.icon, 'md')}
              <div class="sname" style="color:${sp.color}">${sp.name}</div>
              <button class="srm" data-bp-untac="${idx}">✕</button>
            </div>
          `;
        }
        return `<div class="ov-slot-card empty ${isTarget ? 'target' : ''}" data-bp-tac-target="${idx}"><span class="sk">${idx + 4}</span>${ico('cat_gadget', 'xs')}<div class="sname muted">空戰術槽</div></div>`;
      }).join('');

      const abItem = lo.abilityItems[0] ? ABILITY_ITEM_MAP[lo.abilityItems[0]] : null;
      const abCard = abItem
        ? `<div class="ov-slot-card" style="border-color:${abItem.color}"><span class="sk">能</span><span class="sc">${abItem.cost}C</span>${ico(abItem.icon, 'md')}<div class="sname">${abItem.name}</div><button class="srm" data-bp-unab="0">✕</button></div>`
        : `<div class="ov-slot-card empty"><span class="sk">能</span>${ico('cat_ability', 'xs')}<div class="sname muted">無能力物</div></div>`;

      const sigItem = lo.signature ? SIGNATURE_MAP[lo.signature] : null;
      const sigCard = sigItem
        ? `<div class="ov-slot-card" style="border-color:#f7d983"><span class="sk">招</span><span class="sc">0C</span>${ico(sigItem.icon, 'md')}<div class="sname" style="color:#f7d983">${sigItem.name.split(' ')[0]}</div><button class="srm" data-bp-unsig="1">✕</button></div>`
        : `<div class="ov-slot-card empty"><span class="sk">招</span>${ico('cat_signature', 'xs')}<div class="sname muted">招牌遺物</div></div>`;

      const colWpn = bp.weapons.map((id, idx) => ({ kind: 'weapon', idx, item: WEAPON_MAP[id] })).filter(x => x.item);
      const colTac = [
        ...(bp.gadgets || []).map((gObj, idx) => ({ kind: 'gadget', idx, gObj, item: GADGET_MAP[gObj.id] })).filter(x => x.item),
        ...bp.spells.map((id, idx) => ({ kind: 'spell', idx, item: SPELL_MAP[id] })).filter(x => x.item)
      ];
      const colAb = [
        ...bp.abilityItems.map((id, idx) => ({ kind: 'ab', idx, item: ABILITY_ITEM_MAP[id] })).filter(x => x.item),
        ...bp.signatures.map((id, idx) => ({ kind: 'sig', idx, item: SIGNATURE_MAP[id] })).filter(x => x.item)
      ];
      const allEntries = [...colWpn, ...colTac, ...colAb];

      let selEntry = null;
      if (this.inspectedBp?.kind === 'equipped_weapon' && WEAPON_MAP[this.inspectedBp.weaponId]) {
        selEntry = { kind: 'equipped_weapon', item: WEAPON_MAP[this.inspectedBp.weaponId] };
      } else {
        if (!this.inspectedBp || !allEntries.some(e => e.kind === this.inspectedBp.kind && e.idx === this.inspectedBp.idx)) {
          if (allEntries[0]) {
            this.inspectedBp = { kind: allEntries[0].kind, idx: allEntries[0].idx };
          } else if (lo.mainWeapons[p.activeMainIdx] && WEAPON_MAP[lo.mainWeapons[p.activeMainIdx]]) {
            this.inspectedBp = { kind: 'equipped_weapon', weaponId: lo.mainWeapons[p.activeMainIdx] };
          } else {
            this.inspectedBp = null;
          }
        }
        selEntry = this.inspectedBp?.kind === 'equipped_weapon'
          ? { kind: 'equipped_weapon', item: WEAPON_MAP[this.inspectedBp.weaponId] }
          : (allEntries.find(e => e.kind === this.inspectedBp?.kind && e.idx === this.inspectedBp?.idx) || null);
      }

      const renderBpTile = (entry) => {
        const isSel = selEntry && selEntry.kind === entry.kind && selEntry.idx === entry.idx;
        if (entry.kind === 'weapon') {
          const w = entry.item;
          const rCol = w.nameColor || RARITY[w.rarity].color;
          return `
            <div class="val-tile owned ${isSel ? 'active-sel' : ''}" data-bp-insp="weapon:${entry.idx}" data-bp-dbl="weapon:${entry.idx}">
              <span class="val-tile-rarity" style="background:${rCol}"></span>
              <div class="val-tile-art">${ico(w.sprite, 'lg')}</div>
              <div class="val-tile-foot">
                <span class="val-status own">行囊 · ${w.cost}C</span>
                <div class="val-item-name">${w.name}</div>
              </div>
            </div>
          `;
        }
        const it = entry.item;
        const tag = entry.kind === 'gadget' ? `x${entry.gObj.charges}` : `${it.cost || 0}C`;
        return `
          <div class="bp-sq-tile ${isSel ? 'active-sel' : ''}" data-bp-insp="${entry.kind}:${entry.idx}" data-bp-dbl="${entry.kind}:${entry.idx}" title="${it.name}">
            <span class="val-tile-rarity" style="background:${it.color || '#e2b857'}"></span>
            <span class="bp-sq-tag">${tag}</span>
            ${ico(it.icon, 'md')}
            <div class="bp-sq-name">${it.name}</div>
          </div>
        `;
      };

      this.elPanelContent.innerHTML = `
        <div class="modal-head">
          <h3>
            ${ico('cat_weapon', 'md')} [Tab] 戰場流派總覽與無盡行囊
            <span class="pill">HP ${Math.ceil(p.hp)}/${p.maxHp} · DEF ${Math.round(st.def)} (${defRed}%) · STR ${Math.round(st.meleeStr)}/${Math.round(st.bowStr)}/${Math.round(st.wandStr)}</span>
          </h3>
          <div style="display:flex;gap:8px;align-items:center;">
            <button class="rpg-btn gold" id="btn-switch-to-perks">${ico('cat_perk', 'xs')} [K] 已解鎖天賦頁 ▸</button>
            <button class="rpg-btn" id="btn-close-panel">✕ 關閉 [Esc]</button>
          </div>
        </div>

        <section class="build-overview-banner">
          <div class="build-ov-header">
            <div class="build-ov-title">${ico('cat_weapon', 'sm')} <span>當前啟用流派裝備</span></div>
            <div class="cost-gauge-wrap">
              ${ico('ico_cost', 'xs')}
              <b style="color:var(--rpg-gold-bright)">負重 Cost: ${costUsed} / ${runMaxCost}</b>
              <div class="cost-gauge-bar"><div class="cost-gauge-fill" style="width:${costPct}%"></div></div>
            </div>
          </div>
          <div class="build-ov-deck">
            <div class="ov-group"><div class="ov-group-lbl"><span>主手武器</span></div><div class="ov-slots-row">${mainCards}</div></div>
            <button class="ov-swap-btn" id="btn-bp-swap-hands" title="互換主副手 [V]">⇄<small>[V]</small></button>
            <div class="ov-group"><div class="ov-group-lbl"><span>副手</span></div><div class="ov-slots-row">${offCards}</div></div>
            <div class="ov-group"><div class="ov-group-lbl"><span>戰術法術/道具 (目標槽:${this.selectedTacSlot + 4})</span></div><div class="ov-slots-row">${tacCards}</div></div>
            <div class="ov-group"><div class="ov-group-lbl"><span>唯一能力 &amp; 招牌</span></div><div class="ov-slots-row">${abCard}${sigCard}</div></div>
          </div>
          <div class="ov-perks-row">
            <span style="font-size:11.5px;font-weight:800;color:var(--rpg-gold);">${ico('cat_perk', 'xs')} 啟用天賦 (${lo.perks.length}):</span>
            ${lo.perks.map((id, i) => {
              const pk = PERK_MAP[id];
              return `<span class="ov-perk-pill" style="border-color:${pk?.color}99" title="${pk?.desc}">
                ${ico(pk?.icon || 'cat_perk', 'xs')}
                <span style="color:${pk?.color}">${pk?.name}</span>
                <small style="color:var(--rpg-gold-bright)">${pk?.cost}C</small>
                <button class="p-rm" data-bp-unperk="${i}">✕</button>
              </span>`;
            }).join('') || '<span class="muted">無</span>'}
          </div>
        </section>

        <div class="val-buy-screen modal-mode">
          <div class="val-columns-board">
            ${[
              ['行囊武器與盾牌', colWpn, false],
              ['戰術道具與法術 [槽 4·5·6]', colTac, true],
              ['唯一能力物與招牌遺物', colAb, true]
            ].map(([title, list, useSq]) => `
              <div class="val-cat-col">
                <div class="val-cat-hdr">${title}</div>
                <div class="${useSq ? 'bp-square-grid' : 'val-cat-stack'}">
                  ${list.length > 0 ? list.map(renderBpTile).join('') : '<div class="muted" style="text-align:center;padding:12px;">空</div>'}
                </div>
              </div>
            `).join('')}
          </div>

          <aside class="val-spec-col">
            ${this._renderBpSpecHtml(selEntry)}
          </aside>
        </div>
      `;

      this._bindBackpackEvents();
    });
  }

  _renderBpSpecHtml(entry) {
    if (!entry) {
      return `<div class="muted" style="text-align:center;padding:24px;">點選行囊或上方已裝備的武器即可檢視數值與完整武器技能（卸下全部主手武器時自動啟用 0 Cost 徒手拳擊；已解鎖武器可按 [C] 免素材重鑄）</div>`;
    }
    if (entry.kind === 'weapon' || entry.kind === 'equipped_weapon') {
      const w = entry.item;
      const rows = this._formatWeaponSpecRows(w);
      const abList = getWeaponAbilityList(w);
      return `
        <div class="val-spec-showcase">${ico(w.sprite, 'xl')}</div>
        <h3 class="val-spec-name" style="color:${w.nameColor || RARITY[w.rarity].color}">${w.name}</h3>
        <div class="val-spec-sub">${w.en} · ${RARITY[w.rarity].name} · ${w.cost} Cost</div>
        <div class="val-spec-rule"></div>
        <div class="val-spec-table">${rows.map(([k, v]) => `<div class="val-spec-row"><span>${k}</span><b>${v}</b></div>`).join('')}</div>
        ${entry.kind === 'weapon' ? `
          <div class="val-spec-actions">
            <button class="rpg-btn gold" data-bp-eqmain="${entry.idx}">裝備至主手</button>
            ${w.offhandCapable ? `<button class="rpg-btn" data-bp-eqoff="${entry.idx}">裝備至副手</button>` : ''}
          </div>
        ` : `<div class="pill cost" style="margin:8px 0;display:inline-flex;">✦ 當前已裝備於流派</div>`}
        ${w.lore ? `<div class="muted" style="font-style:italic;margin:6px 0 4px;">「${w.lore}」</div>` : ''}
        <div class="val-spec-abilities">
          ${abList.length > 0
            ? abList.map(a => `<div class="val-spec-ab"><span class="ab-trig">【${a.trigger}】${a.name}</span><div>${a.desc}</div></div>`).join('')
            : '<div class="muted">無額外特殊技能</div>'}
        </div>
      `;
    }
    const it = entry.item;
    let btns = '';
    if (entry.kind === 'gadget' || entry.kind === 'spell') {
      btns = [0, 1, 2].map(slotIdx => `
        <button class="rpg-btn ${this.selectedTacSlot === slotIdx ? 'gold' : ''}" data-bp-swap-tac="${entry.kind}:${entry.idx}:${slotIdx}">
          裝入戰術槽 [${slotIdx + 4}]
        </button>
      `).join('');
    } else if (entry.kind === 'ab') {
      btns = `<button class="rpg-btn gold" data-bp-eqab="${entry.idx}">替換唯一能力槽</button>`;
    } else if (entry.kind === 'sig') {
      btns = `<button class="rpg-btn gold" data-bp-eqsig="${entry.idx}">裝備招牌遺物</button>`;
    } else if (entry.kind === 'perk') {
      btns = `<button class="rpg-btn gold" data-bp-eqperk="${entry.idx}">掛載天賦 Perk</button>`;
    }
    return `
      <div class="val-spec-showcase">${ico(it.icon, 'xl')}</div>
      <h3 class="val-spec-name" style="color:${it.color || 'var(--rpg-gold-bright)'}">${it.name}</h3>
      <div class="val-spec-sub">負重 ${it.cost || 0} Cost</div>
      <div class="val-spec-rule"></div>
      <div style="font-size:12.5px;line-height:1.5;">${it.desc}</div>
      <div class="val-spec-actions">${btns}</div>
    `;
  }

  _bindBackpackEvents() {
    const g = this.game;
    const p = g.localPlayer;
    const lo = p.loadout;
    const bp = p.backpack;

    const refresh = () => {
      g.syncTacticalToLoadout(p);
      p.activeMainIdx = Math.min(p.activeMainIdx, Math.max(0, lo.mainWeapons.length - 1));
      p.activeOffhandIdx = Math.min(p.activeOffhandIdx, Math.max(0, lo.offhands.length - 1));
      g.recomputePlayer(p);
      this._renderBackpackPanel();
    };

    this.elPanelContent.querySelector('#btn-close-panel').onclick = () => this.closeAllPanels();
    const swPerks = this.elPanelContent.querySelector('#btn-switch-to-perks');
    if (swPerks) swPerks.onclick = () => {
      this.activeInRunPanel = 'perks';
      this._renderInRunPerksPanel();
    };
    this.elPanelContent.querySelector('#btn-bp-swap-hands').onclick = () => {
      g.quickSwapMainAndOffhand(p);
      refresh();
    };

    this.elPanelContent.querySelectorAll('[data-bp-sel-main]').forEach(el => el.onclick = (e) => {
      if (e.target.closest('button')) return;
      p.activeMainIdx = Number(el.dataset.bpSelMain);
      const wId = lo.mainWeapons[p.activeMainIdx];
      if (wId) this.inspectedBp = { kind: 'equipped_weapon', weaponId: wId };
      refresh();
    });
    this.elPanelContent.querySelectorAll('[data-bp-sel-off]').forEach(el => el.onclick = (e) => {
      if (e.target.closest('button')) return;
      p.activeOffhandIdx = Number(el.dataset.bpSelOff);
      const oId = lo.offhands[p.activeOffhandIdx];
      if (oId) this.inspectedBp = { kind: 'equipped_weapon', weaponId: oId };
      refresh();
    });
    this.elPanelContent.querySelectorAll('[data-bp-tac-target]').forEach(el => el.onclick = (e) => {
      if (e.target.closest('button')) return;
      this.selectedTacSlot = Number(el.dataset.bpTacTarget);
      this._renderBackpackPanel();
    });

    this.elPanelContent.querySelectorAll('[data-bp-unmain]').forEach(b => b.onclick = (e) => {
      e.stopPropagation();
      const [id] = lo.mainWeapons.splice(Number(b.dataset.bpUnmain), 1);
      if (id) bp.weapons.push(id);
      refresh();
    });
    this.elPanelContent.querySelectorAll('[data-bp-unoff]').forEach(b => b.onclick = (e) => {
      e.stopPropagation();
      const [id] = lo.offhands.splice(Number(b.dataset.bpUnoff), 1);
      if (id) bp.weapons.push(id);
      refresh();
    });
    this.elPanelContent.querySelectorAll('[data-bp-untac]').forEach(b => b.onclick = (e) => {
      e.stopPropagation();
      const tIdx = Number(b.dataset.bpUntac);
      const old = p.tacticalSlots[tIdx];
      p.tacticalSlots[tIdx] = null;
      if (old?.kind === 'gadget') bp.gadgets.push(old);
      else if (old?.kind === 'spell') bp.spells.push(old.id);
      refresh();
    });
    this.elPanelContent.querySelectorAll('[data-bp-unab]').forEach(b => b.onclick = () => {
      const [id] = lo.abilityItems.splice(0, 1);
      if (id) bp.abilityItems.push(id);
      refresh();
    });
    this.elPanelContent.querySelectorAll('[data-bp-unsig]').forEach(b => b.onclick = () => {
      if (lo.signature) { bp.signatures.push(lo.signature); lo.signature = null; refresh(); }
    });
    this.elPanelContent.querySelectorAll('[data-bp-unperk]').forEach(b => b.onclick = () => {
      const [id] = lo.perks.splice(Number(b.dataset.bpUnperk), 1);
      if (id) bp.perks.push(id);
      refresh();
    });

    this.elPanelContent.querySelectorAll('[data-bp-insp]').forEach(el => el.onclick = () => {
      const [kind, idx] = el.dataset.bpInsp.split(':');
      this.inspectedBp = { kind, idx: Number(idx) };
      this._renderBackpackPanel();
    });

    const runMaxCost = this._getInRunMaxCost(p);

    const equipTacIntoSlot = (kind, bpIdx, slotIdx) => {
      const existing = p.tacticalSlots[slotIdx];
      const freedCost = existing?.kind === 'spell' ? (SPELL_MAP[existing.id]?.cost || 0) : 0;
      if (kind === 'spell') {
        const sId = bp.spells[bpIdx];
        const sp = SPELL_MAP[sId];
        if (!sp) return;
        if (computeLoadoutCost(lo) - freedCost + sp.cost > runMaxCost) {
          return this.showToast(`超出負重上限 ${runMaxCost} Cost！`);
        }
        bp.spells.splice(bpIdx, 1);
        p.tacticalSlots[slotIdx] = { kind: 'spell', id: sId };
      } else {
        const gObj = bp.gadgets[bpIdx];
        if (!gObj) return;
        bp.gadgets.splice(bpIdx, 1);
        p.tacticalSlots[slotIdx] = gObj;
      }
      if (existing?.kind === 'gadget') bp.gadgets.push(existing);
      else if (existing?.kind === 'spell') bp.spells.push(existing.id);
      refresh();
    };

    this.elPanelContent.querySelectorAll('[data-bp-swap-tac]').forEach(b => b.onclick = () => {
      const [kind, bpIdx, slotIdx] = b.dataset.bpSwapTac.split(':');
      equipTacIntoSlot(kind, Number(bpIdx), Number(slotIdx));
    });

    this.elPanelContent.querySelectorAll('[data-bp-eqmain]').forEach(b => b.onclick = () => {
      const idx = Number(b.dataset.bpEqmain);
      const w = WEAPON_MAP[bp.weapons[idx]];
      if (!w) return;
      if (lo.mainWeapons.length >= MAX_MAIN_WEAPONS) {
        const curIdx = Math.min(p.activeMainIdx, 2);
        const oldId = lo.mainWeapons[curIdx];
        const oldCost = WEAPON_MAP[oldId]?.cost || 0;
        if (computeLoadoutCost(lo) - oldCost + w.cost > runMaxCost) return this.showToast(`超出負重上限 ${runMaxCost} Cost！`);
        lo.mainWeapons[curIdx] = w.id;
        bp.weapons.splice(idx, 1, oldId);
      } else {
        if (!canFitInCost(lo, w.cost, runMaxCost)) return this.showToast(`超出負重上限 ${runMaxCost} Cost！`);
        lo.mainWeapons.push(w.id);
        bp.weapons.splice(idx, 1);
      }
      refresh();
    });

    this.elPanelContent.querySelectorAll('[data-bp-eqoff]').forEach(b => b.onclick = () => {
      const idx = Number(b.dataset.bpEqoff);
      const w = WEAPON_MAP[bp.weapons[idx]];
      if (!w || !w.offhandCapable) return;
      if (lo.offhands.length >= MAX_OFFHANDS) {
        const curIdx = Math.min(p.activeOffhandIdx, 1);
        const oldId = lo.offhands[curIdx];
        const oldCost = WEAPON_MAP[oldId]?.cost || 0;
        if (computeLoadoutCost(lo) - oldCost + w.cost > runMaxCost) return this.showToast(`超出負重上限 ${runMaxCost} Cost！`);
        lo.offhands[curIdx] = w.id;
        bp.weapons.splice(idx, 1, oldId);
      } else {
        if (!canFitInCost(lo, w.cost, runMaxCost)) return this.showToast(`超出負重上限 ${runMaxCost} Cost！`);
        lo.offhands.push(w.id);
        bp.weapons.splice(idx, 1);
      }
      refresh();
    });

    this.elPanelContent.querySelectorAll('[data-bp-eqab]').forEach(b => b.onclick = () => {
      const idx = Number(b.dataset.bpEqab);
      const ab = ABILITY_ITEM_MAP[bp.abilityItems[idx]];
      if (!ab) return;
      const oldId = lo.abilityItems[0] || null;
      const oldCost = oldId ? (ABILITY_ITEM_MAP[oldId]?.cost || 0) : 0;
      if (computeLoadoutCost(lo) - oldCost + ab.cost > runMaxCost) return this.showToast(`超出負重上限 ${runMaxCost} Cost！`);
      bp.abilityItems.splice(idx, 1);
      if (oldId) bp.abilityItems.push(oldId);
      lo.abilityItems = [ab.id];
      refresh();
    });

    this.elPanelContent.querySelectorAll('[data-bp-eqsig]').forEach(b => b.onclick = () => {
      const idx = Number(b.dataset.bpEqsig);
      const newSig = bp.signatures.splice(idx, 1)[0];
      if (lo.signature) bp.signatures.push(lo.signature);
      lo.signature = newSig;
      refresh();
    });

    this.elPanelContent.querySelectorAll('[data-bp-eqperk]').forEach(b => b.onclick = () => {
      const idx = Number(b.dataset.bpEqperk);
      const pk = PERK_MAP[bp.perks[idx]];
      if (!pk) return;
      if (!canFitInCost(lo, pk.cost, runMaxCost)) return this.showToast(`超出負重上限 ${runMaxCost} Cost！`);
      lo.perks.push(pk.id);
      bp.perks.splice(idx, 1);
      refresh();
    });

    this.elPanelContent.querySelectorAll('[data-bp-dbl]').forEach(el => el.ondblclick = () => {
      const [kind, rawIdx] = el.dataset.bpDbl.split(':');
      const idx = Number(rawIdx);
      if (kind === 'gadget' || kind === 'spell') {
        const emptySlot = p.tacticalSlots.findIndex(s => !s);
        equipTacIntoSlot(kind, idx, emptySlot !== -1 ? emptySlot : this.selectedTacSlot);
      } else if (kind === 'weapon') {
        const w = WEAPON_MAP[bp.weapons[idx]];
        if (w?.category === 'shield') {
          this.elPanelContent.querySelector(`[data-bp-eqoff="${idx}"]`)?.click();
        } else {
          this.elPanelContent.querySelector(`[data-bp-eqmain="${idx}"]`)?.click();
        }
      } else if (kind === 'ab') {
        this.elPanelContent.querySelector(`[data-bp-eqab="${idx}"]`)?.click();
      } else if (kind === 'sig') {
        this.elPanelContent.querySelector(`[data-bp-eqsig="${idx}"]`)?.click();
      } else if (kind === 'perk') {
        this.elPanelContent.querySelector(`[data-bp-eqperk="${idx}"]`)?.click();
      }
    });
  }

  // ===================== IN-RUN [K] SEPARATE UNLOCKED PERKS PAGE =====================
  _renderInRunPerksPanel() {
    this._withPreservedScroll(() => {
      const g = this.game;
      const p = g.localPlayer;
      g.syncTacticalToLoadout(p);
      const lo = p.loadout;
      const bp = p.backpack;
      const costUsed = computeLoadoutCost(lo);
      const runMaxCost = this._getInRunMaxCost(p);
      const costPct = Math.min(100, (costUsed / runMaxCost) * 100);

      // Union of ALL permanently unlocked Meta Perks + any Perks obtained/equipped in this run!
      const availSet = new Set([
        ...(this.meta.unlockedPerks || []),
        ...(lo.perks || []),
        ...(bp.perks || [])
      ]);
      const unlockedPerksList = PERKS.filter(pk => availSet.has(pk.id));

      if (!this.inspectedInRunPerkId || !availSet.has(this.inspectedInRunPerkId)) {
        this.inspectedInRunPerkId = unlockedPerksList[0]?.id || null;
      }
      const selPerk = this.inspectedInRunPerkId ? PERK_MAP[this.inspectedInRunPerkId] : null;

      const cols = [
        { title: '防禦與生存', items: unlockedPerksList.filter(pk => pk.id.startsWith('shield_') || ['vampire_1', 'vampire_2', 'vampire_3', 'unyielding_heart', 'coward', 'guardian', 'shelter', 'tank', 'defender', 'aether_substance'].includes(pk.id)) },
        { title: '兵種與攻速', items: unlockedPerksList.filter(pk => pk.id.startsWith('warrior_') || pk.id.startsWith('shooter_') || pk.id.startsWith('mage_') || pk.id.startsWith('quick_aim_') || pk.id.startsWith('ranger_') || ['berserker', 'vikings', 'wanderer', 'cast_off', 'resistor'].includes(pk.id)) },
        { title: '元素與輔助', items: unlockedPerksList.filter(pk => pk.id.startsWith('magic_string_') || pk.id.startsWith('totem_of_hope_') || pk.id.startsWith('wave_sense_') || ['awakened', 'book_of_wisdom', 'pearl_of_abyss'].includes(pk.id)) }
      ];
      // Catch any remaining unlocked perks not matched above
      const shownIds = new Set(cols.flatMap(c => c.items.map(x => x.id)));
      const rest = unlockedPerksList.filter(pk => !shownIds.has(pk.id));
      if (rest.length > 0) cols.push({ title: '其他已解鎖天賦', items: rest });

      const renderPerkTile = (pk) => {
        const eq = lo.perks.includes(pk.id);
        const sel = selPerk?.id === pk.id;
        return `
          <div class="val-tile ${eq ? 'equipped' : 'owned'} ${sel ? 'active-sel' : ''}"
               data-irp-insp="${pk.id}" data-irp-toggle="${pk.id}">
            <span class="val-tile-rarity" style="background:${pk.color || '#e2b857'}"></span>
            <div class="val-tile-art">${ico(pk.icon || 'cat_perk', 'lg')}</div>
            <div class="val-tile-foot">
              <span class="val-status ${eq ? 'eq' : 'own'}">${eq ? '✦ 啟用中' : '可裝備'} · ${pk.cost}C</span>
              <div class="val-item-name" style="color:${pk.color || 'var(--rpg-ivory)'}">${pk.name}</div>
            </div>
          </div>
        `;
      };

      const renderSpec = () => {
        if (!selPerk) {
          return `<div class="muted" style="text-align:center;padding:28px;">尚未解鎖任何天賦！可於戰前「王國金幣商會」購買永久天賦，或透過升級三選一獲得當局天賦。</div>`;
        }
        const eq = lo.perks.includes(selPerk.id);
        return `
          <div class="val-spec-showcase">${ico(selPerk.icon || 'cat_perk', 'xl')}</div>
          <h3 class="val-spec-name" style="color:${selPerk.color || 'var(--rpg-gold-bright)'}">${selPerk.name}</h3>
          <div class="val-spec-sub">已解鎖天賦 Perk · 負重 ${selPerk.cost} Cost</div>
          <div class="val-spec-rule"></div>
          <div style="font-size:13px;line-height:1.55;margin-bottom:10px;">${selPerk.desc}</div>
          <div class="val-spec-actions">
            <button class="rpg-btn ${eq ? 'crimson' : 'gold'}" data-irp-act="${selPerk.id}">
              ${eq ? '✕ 卸下此天賦' : `✦ 裝備此天賦 (+${selPerk.cost} Cost)`}
            </button>
          </div>
        `;
      };

      this.elPanelContent.innerHTML = `
        <div class="modal-head">
          <h3>
            ${ico('cat_perk', 'md')} [K] 已解鎖天賦秘典 (共 ${unlockedPerksList.length} 項可用)
            <span class="pill cost">負重 ${costUsed} / ${runMaxCost} Cost</span>
          </h3>
          <div style="display:flex;gap:8px;align-items:center;">
            <button class="rpg-btn" id="btn-switch-to-bp">${ico('cat_weapon', 'xs')} [Tab] 返回行囊與裝備</button>
            <button class="rpg-btn" id="btn-close-panel">✕ 關閉 [Esc]</button>
          </div>
        </div>

        <section class="build-overview-banner" style="padding:9px 14px;">
          <div class="build-ov-header" style="margin-bottom:6px;">
            <div class="build-ov-title">${ico('cat_perk', 'sm')} <span>當前已啟用天賦 (${lo.perks.length})</span></div>
            <div class="cost-gauge-wrap">
              ${ico('ico_cost', 'xs')}
              <b style="color:var(--rpg-gold-bright)">負重 Cost: ${costUsed} / ${runMaxCost}</b>
              <div class="cost-gauge-bar"><div class="cost-gauge-fill" style="width:${costPct}%"></div></div>
            </div>
          </div>
          <div class="ov-perks-row" style="border-top:none;padding-top:2px;">
            ${lo.perks.map((id, i) => {
              const pk = PERK_MAP[id];
              return `<span class="ov-perk-pill" style="border-color:${pk?.color}99" data-irp-insp="${id}" title="${pk?.desc}">
                ${ico(pk?.icon || 'cat_perk', 'xs')}
                <span style="color:${pk?.color}">${pk?.name}</span>
                <small style="color:var(--rpg-gold-bright)">${pk?.cost}C</small>
                <button class="p-rm" data-irp-rm="${id}">✕</button>
              </span>`;
            }).join('') || '<span class="muted">尚未啟用任何天賦（雙擊下方任意已解鎖天賦即可立即裝備）</span>'}
          </div>
        </section>

        <div class="val-buy-screen modal-mode">
          <div class="val-columns-board">
            ${cols.map(c => `
              <div class="val-cat-col">
                <div class="val-cat-hdr">${c.title} (${c.items.length})</div>
                <div class="val-cat-stack">
                  ${c.items.length > 0 ? c.items.map(renderPerkTile).join('') : '<div class="muted" style="text-align:center;padding:12px;">尚無已解鎖項目</div>'}
                </div>
              </div>
            `).join('')}
          </div>
          <aside class="val-spec-col">${renderSpec()}</aside>
        </div>
      `;

      const togglePerkInRun = (perkId) => {
        const pk = PERK_MAP[perkId];
        if (!pk) return;
        const eqIdx = lo.perks.indexOf(perkId);
        if (eqIdx !== -1) {
          lo.perks.splice(eqIdx, 1);
          if (!bp.perks.includes(perkId)) bp.perks.push(perkId);
        } else {
          if (!canFitInCost(lo, pk.cost, runMaxCost)) {
            this.showToast(`超出負重上限 ${runMaxCost} Cost！`);
            return;
          }
          lo.perks.push(perkId);
          bp.perks = bp.perks.filter(x => x !== perkId);
        }
        g.recomputePlayer(p);
        this._renderInRunPerksPanel();
      };

      this.elPanelContent.querySelector('#btn-close-panel').onclick = () => this.closeAllPanels();
      this.elPanelContent.querySelector('#btn-switch-to-bp').onclick = () => {
        this.activeInRunPanel = 'backpack';
        this._renderBackpackPanel();
      };
      this.elPanelContent.querySelectorAll('[data-irp-insp]').forEach(el => el.onclick = (e) => {
        if (e.target.closest('button')) return;
        this.inspectedInRunPerkId = el.dataset.irpInsp;
        this._renderInRunPerksPanel();
      });
      this.elPanelContent.querySelectorAll('[data-irp-toggle]').forEach(el => el.ondblclick = () => {
        togglePerkInRun(el.dataset.irpToggle);
      });
      this.elPanelContent.querySelectorAll('[data-irp-act]').forEach(btn => btn.onclick = () => {
        togglePerkInRun(btn.dataset.irpAct);
      });
      this.elPanelContent.querySelectorAll('[data-irp-rm]').forEach(btn => btn.onclick = (e) => {
        e.stopPropagation();
        togglePerkInRun(btn.dataset.irpRm);
      });
    });
  }

  // ===================== LEVEL-UP 3-CHOICE MODAL & SETTLEMENT =====================
  showLevelUpModal(cards, newLevel) {
    this.elLevelModal.classList.remove('hidden');
    this.elLevelModal.innerHTML = `
      <div class="modal-box">
        <h2 style="margin:0 0 4px;color:var(--rpg-gold-bright);">Lv.${newLevel} 諸神賜福抉擇</h2>
        <p class="muted" style="margin:0;">選擇一項戰場強化（獲得之道具將自動裝入戰術槽 4·5·6，滿格則收入 [Tab] 行囊）</p>
        <div class="choice-row">
          ${cards.map((c, idx) => `
            <div class="choice-card" data-pick-card="${idx}">
              ${ico(c.icon || 'cat_perk', 'xl')}
              <h3 style="color:${c.color};margin:4px 0 0;">${c.title}</h3>
              <span class="pill" style="border-color:${c.color}">${c.badge}</span>
              <p class="muted" style="color:var(--rpg-ivory);margin:4px 0;">${c.desc}</p>
              <button class="rpg-btn gold">領受賜福</button>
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
        <h2 style="color:${summary.victory ? 'var(--rpg-gold-bright)' : '#90cdf4'};">
          ${summary.victory ? '🏆 凱旋通關 · 諸神榮耀' : '🛡️ 戰役撤離結算'}
        </h2>
        <p>${summary.summaryReason}</p>
        <div class="settle-stats">
          <div>征戰時間: <b>${mins}:${secs}</b></div>
          <div>討伐魔物: <b>${summary.kills}</b> (首領: <b>${summary.bossKills}</b>)</div>
          <div>獲得金幣: <b style="color:var(--rpg-gold-bright)">+${summary.goldEarned}</b></div>
          <div>局外歷練: <b style="color:#90cdf4">+${summary.xpEarned} XP (Lv.${this.meta.metaLevel})</b></div>
        </div>
        <div class="build-overview-banner" style="text-align:left; margin:12px 0;">
          <div><strong>⚒️ 本局永久帶出兵裝:</strong>
            ${summary.newlyExtractedNames.length > 0 ? summary.newlyExtractedNames.join('、') : '<span class="muted">無新鍛造未解鎖武器</span>'}
          </div>
          <div style="margin-top:6px;"><strong>👑 首領神兵共鳴紀錄:</strong>
            ${summary.resonanceLog.length > 0
              ? summary.resonanceLog.map(r => r.status === 'overflow_gold'
                  ? `<div>• ${r.weaponName}: 滿共鳴轉化 → +${r.goldBonus} 金幣</div>`
                  : `<div>• ${r.weaponName}: 共鳴 ${r.current}/${r.cap} ${r.status === 'unlocked_now' ? '【永久解鎖！】' : ''}</div>`
                ).join('')
              : '<span class="muted">無</span>'}
          </div>
        </div>
        <button class="rpg-start-btn" id="btn-back-to-hub">返回整備大廳</button>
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

    const hpPct = Math.max(0, Math.min(100, (p.hp / p.maxHp) * 100));
    document.getElementById('bar-hp').style.width = `${hpPct}%`;
    document.getElementById('txt-hp').textContent =
      `${Math.ceil(p.hp)}/${p.maxHp}` + (p.extraHealth > 0 ? ` (+${Math.ceil(p.extraHealth)})` : '');

    const manaPct = Math.max(0, Math.min(100, (p.mana / p.maxMana) * 100));
    const baseManaPct = Math.max(0, Math.min(100, (p.baseMana / p.maxMana) * 100));
    document.getElementById('bar-mana').style.width = `${manaPct}%`;
    document.getElementById('bar-basemana-mark').style.left = `${baseManaPct}%`;
    document.getElementById('txt-mana').textContent = `${Math.floor(p.mana)}/${p.maxMana}`;

    const stamPct = Math.max(0, Math.min(100, (p.stamina / p.maxStamina) * 100));
    document.getElementById('bar-stamina').style.width = `${stamPct}%`;
    document.getElementById('txt-stamina').textContent = `${Math.floor(p.stamina)}/${p.maxStamina}`;

    const ultPct = Math.max(0, Math.min(100, ((p.ultEnergy || 0) / ult.chargeCost) * 100));
    document.getElementById('bar-ult').style.width = `${ultPct}%`;
    document.getElementById('txt-ult').textContent = `[Q] ${Math.floor(p.ultEnergy || 0)}/${ult.chargeCost}`;

    const xpPct = Math.max(0, Math.min(100, (p.xp / p.xpReq) * 100));
    document.getElementById('bar-xp').style.width = `${xpPct}%`;
    document.getElementById('txt-xp').textContent = `Lv.${p.level} · DEF ${Math.round(st.def)} · STR ${Math.round(st.meleeStr)}`;

    const badges = [];
    if (p.combatTimer > 0) {
      badges.push(`<span class="eff-badge warn">${ico('eff_sword', 'xs')}${p.combatTimer.toFixed(1)}s</span>`);
    } else {
      badges.push(`<span class="eff-badge ok">${ico('cat_healing', 'xs')}回復中</span>`);
    }
    if (p.shieldBlockCd > 0) {
      badges.push(`<span class="eff-badge warn">${ico('cat_shield', 'xs')}${p.shieldBlockCd.toFixed(1)}s</span>`);
    }
    for (const [ek, info] of Object.entries(EFFECT_LABELS)) {
      if ((p.effects[ek] || 0) > 0.05) {
        badges.push(`<span class="eff-badge" style="border-color:${info.col}">${ico(info.icon, 'xs')}${p.effects[ek].toFixed(1)}s</span>`);
      }
    }
    const effHtml = badges.join('');
    if (effHtml !== this._lastEffectsHtml) {
      document.getElementById('hud-active-effects').innerHTML = effHtml;
      this._lastEffectsHtml = effHtml;
    }

    const teammates = game.players.filter(tp => tp !== p);
    const squadHtml = teammates.map(tp => {
      const col = PLAYER_COLORS[(tp.colorIdx || 0) % PLAYER_COLORS.length];
      const hpR = Math.max(0, Math.min(100, (tp.hp / Math.max(1, tp.maxHp)) * 100));
      const distM = Math.round(Math.hypot(tp.x - p.x, tp.y - p.y) / TILE_SIZE);
      return `
        <div class="squad-card ${tp.downed ? 'downed' : ''}" data-ping-player="${tp.id}" title="點擊發送方向箭頭標記「${tp.name}」">
          ${ico(`player_${(tp.colorIdx || 0) % 5}_0`, 'xs')}
          <span style="color:${col};font-weight:800;max-width:86px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${tp.name}</span>
          <div class="squad-hp-bg"><div class="squad-hp-fill" style="width:${hpR}%;background:${tp.downed ? '#d9534f' : col}"></div></div>
          <span style="font-family:monospace;color:var(--rpg-ivory);">${distM}m</span>
          ${ico('ico_ping', 'xs')}
        </div>
      `;
    }).join('');
    if (squadHtml !== this._lastSquadHtml) {
      document.getElementById('hud-squad-list').innerHTML = squadHtml;
      this._lastSquadHtml = squadHtml;
    }

    const m = Math.floor(game.elapsedSec / 60).toString().padStart(2, '0');
    const s = Math.floor(game.elapsedSec % 60).toString().padStart(2, '0');
    document.getElementById('hud-timer').textContent = `${m}:${s} / 25:00`;
    document.getElementById('hud-biome').innerHTML =
      `<span>${game.world.getBiomeNameAtPx(p.x, p.y)}</span><span>${ico('eff_sword', 'xs')} ${game.runKills}</span><span>${ico('ico_gold', 'xs')} ${game.runGoldEarned}</span>`;

    // Dramatic Top-Center Boss Health Bar (shows Boss HP, Phase 2 Enrage & Incoming Attack Telegraph!)
    const activeBoss = game.monsters.find(mon => !mon.dead && mon.isBoss);
    const bossBarEl = document.getElementById('hud-boss-bar');
    if (bossBarEl) {
      if (activeBoss) {
        const bPct = Math.max(0, Math.min(100, (activeBoss.hp / Math.max(1, activeBoss.maxHp)) * 100));
        const teleTxt = activeBoss.specialWindup > 0 && activeBoss.specialTelegraph?.label
          ? `<div class="boss-tele-alert">⚠️ 蓄力施放：${activeBoss.specialTelegraph.label}（抓準時機按 [F] 完美格擋或閃避！）</div>`
          : '';
        const bossHtml = `
          <div class="boss-bar-head">
            <span style="display:inline-flex;align-items:center;gap:6px;">
              ${ico(activeBoss.sprite, 'xs')}
              <span>${activeBoss.name}</span>
              ${activeBoss.bossEnraged ? '<span class="boss-enrage-tag">🔥 狂暴二階段</span>' : ''}
            </span>
            <span style="font-family:monospace;">${Math.ceil(activeBoss.hp)} / ${activeBoss.maxHp}</span>
          </div>
          <div class="boss-hp-track"><div class="boss-hp-fill" style="width:${bPct.toFixed(1)}%"></div></div>
          ${teleTxt}
        `;
        bossBarEl.classList.remove('hidden');
        bossBarEl.classList.toggle('enraged', Boolean(activeBoss.bossEnraged));
        if (bossHtml !== this._lastBossBarHtml) {
          bossBarEl.innerHTML = bossHtml;
          this._lastBossBarHtml = bossHtml;
        }
      } else if (!bossBarEl.classList.contains('hidden')) {
        bossBarEl.classList.add('hidden');
        this._lastBossBarHtml = '';
      }
    }

    const resHtml = Object.entries(MATERIALS).map(([k, mat]) =>
      `<div class="hud-res-pill" title="${mat.name}" style="color:${mat.color}">${ico(mat.icon, 'xs')}<b>${game.sharedResources[k] || 0}</b></div>`
    ).join('');
    if (resHtml !== this._lastResHtml) {
      document.getElementById('hud-resources').innerHTML = resHtml;
      this._lastResHtml = resHtml;
    }

    const mainBoxes = [0, 1, 2].map(idx => {
      const wId = p.loadout.mainWeapons[idx];
      if (wId && WEAPON_MAP[wId]) {
        const w = WEAPON_MAP[wId];
        const act = idx === p.activeMainIdx;
        const spr = w.id === 'bladed_shield' ? `shd_bladed_${p.bladedShieldElement || 'fire'}` : w.sprite;
        let sub = '';
        if (act && w.id === 'soul_scythe') sub = `<span class="hsub">✪${p.scytheStars || 0}</span>`;
        else if (act && w.id === 'staff_of_inferno') sub = `<span class="hsub">${p.orbitFireballs || 0}🔥</span>`;
        else if (act && w.id === 'virtuoso') sub = `<span class="hsub">M${(p.virtuosoMode || 0) + 1}</span>`;
        return `<div class="hot-slot ${act ? 'active' : ''}" data-hot-act="main:${idx}" data-hot-tip="main:${idx}"><span class="hk">${idx + 1}</span>${ico(spr, 'md')}${sub}</div>`;
      }
      if (idx === 0 && p.loadout.mainWeapons.length === 0) {
        return `<div class="hot-slot active" data-hot-act="main:0" data-hot-tip="main:0"><span class="hk">1</span>${ico('wpn_fist', 'md')}<span class="hsub">3D</span></div>`;
      }
      return `<div class="hot-slot empty" data-hot-tip="main:${idx}"><span class="hk">${idx + 1}</span></div>`;
    }).join('');

    const offBoxes = [0, 1].map(idx => {
      const oId = p.loadout.offhands[idx];
      if (oId && WEAPON_MAP[oId]) {
        const w = WEAPON_MAP[oId];
        const act = idx === p.activeOffhandIdx;
        const spr = w.id === 'bladed_shield' ? `shd_bladed_${p.bladedShieldElement || 'fire'}` : w.sprite;
        return `<div class="hot-slot ${act ? 'active' : ''}" data-hot-act="off:${idx}" data-hot-tip="off:${idx}"><span class="hk">X${idx + 1}</span>${ico(spr, 'md')}</div>`;
      }
      return `<div class="hot-slot empty" data-hot-tip="off:${idx}"><span class="hk">X${idx + 1}</span></div>`;
    }).join('');

    const fCd = p.shieldBlockCd > 0 ? `<div class="hcd">${Math.ceil(p.shieldBlockCd)}s</div>` : '';
    const eCdVal = Math.max(p.skillECd || 0, p.doubleECd || 0);
    const eCd = eCdVal > 0 ? `<div class="hcd">${Math.ceil(eCdVal)}s</div>` : '';

    const tacBoxes = [0, 1, 2].map(idx => {
      const slot = p.tacticalSlots[idx];
      const hk = idx + 4;
      if (slot && slot.kind === 'gadget' && GADGET_MAP[slot.id]) {
        const gd = GADGET_MAP[slot.id];
        const cdHtml = slot.charges <= 0 && slot.cdTimer > 0 ? `<div class="hcd">${Math.ceil(slot.cdTimer)}s</div>` : '';
        return `
          <div class="hot-slot" style="border-color:var(--rpg-gold)" data-hot-act="tac:${idx}" data-hot-tip="tac:${idx}">
            <span class="hk">${hk}</span>${ico(gd.icon, 'md')}<span class="hsub">x${slot.charges}</span>${cdHtml}
          </div>
        `;
      }
      if (slot && slot.kind === 'spell' && SPELL_MAP[slot.id]) {
        const sp = SPELL_MAP[slot.id];
        const rem = p.spellCds?.[sp.id] || 0;
        const cdHtml = rem > 0 ? `<div class="hcd">${Math.ceil(rem)}s</div>` : '';
        return `
          <div class="hot-slot" style="border-color:${sp.color}" data-hot-act="tac:${idx}" data-hot-tip="tac:${idx}">
            <span class="hk">${hk}</span>${ico(sp.icon, 'md')}${cdHtml}
          </div>
        `;
      }
      return `<div class="hot-slot empty" data-hot-act="tac:${idx}" data-hot-tip="tac:${idx}"><span class="hk">${hk}</span></div>`;
    }).join('');

    const ab = st.activeAbId ? ABILITY_ITEM_MAP[st.activeAbId] : null;
    const abBox = ab
      ? `<div class="hot-slot active" data-hot-act="noop" data-hot-tip="ab"><span class="hk">能</span>${ico(ab.icon, 'md')}</div>`
      : `<div class="hot-slot empty" data-hot-tip="ab"><span class="hk">能</span></div>`;

    const hotbarHtml = `
      ${mainBoxes}
      <div class="hot-slot" data-hot-act="swap_hands" data-hot-tip="swap_hands"><span class="hk">V</span><b style="color:var(--rpg-gold-bright);font-size:16px;">⇄</b></div>
      ${offBoxes}
      <div class="hot-sep"></div>
      <div class="hot-slot" data-hot-act="block_f" data-hot-tip="block_f"><span class="hk">F</span>${ico('cat_shield', 'md')}${fCd}</div>
      <div class="hot-slot" data-hot-act="skill_e" data-hot-tip="skill_e"><span class="hk">E</span>${ico('cat_weapon', 'md')}${eCd}</div>
      <div class="hot-sep"></div>
      ${tacBoxes}
      ${abBox}
      <div class="hot-sep"></div>
      <div class="hot-slot ${game.autoAttack ? 'on-toggle' : ''}" data-hot-act="toggle_auto" data-hot-tip="toggle_auto">
        <span class="hk">Y</span>${ico('eff_sword', 'sm')}<span class="hsub">${game.autoAttack ? 'AUTO' : 'OFF'}</span>
      </div>
      <div class="hot-slot ${game.autoAim ? 'on-toggle' : ''}" data-hot-act="toggle_aim" data-hot-tip="toggle_aim">
        <span class="hk">T</span>${ico('ico_arrow_buff', 'sm')}<span class="hsub">${game.autoAim ? 'AIM' : 'OFF'}</span>
      </div>
      <div class="hot-slot" data-hot-act="ping_dir" data-hot-tip="ping_dir">
        <span class="hk">P</span>${ico('ico_ping', 'sm')}<span class="hsub">標記</span>
      </div>
    `;

    if (hotbarHtml !== this._lastHotbarHtml) {
      document.getElementById('hud-hotbar-slots').innerHTML = hotbarHtml;
      this._lastHotbarHtml = hotbarHtml;
    }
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
