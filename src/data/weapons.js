// Complete Original Devas Arsenal — 100% Fixed Stats, Zero RNG Affixes + Authentic Devas-Resource-Pack 3D Baked Sprites.
// Every passive / active below is transcribed from lore/zh_tw.json + lore/en_us.json
// (numbers cross-checked with devas_complete_feature_guide.md §5). All original [Shift] skills -> [E],
// all original [Double Shift] skills -> [雙擊 E]. 1 block = 64 px. Arrow speed: 1 m/s = 140 px/s.

import { MELEE_DMG_MULT, BOW_LT_FACTOR, MAGIC_DMG_MULT } from '../constants.js';

export const BLOCK = 64;
export const MS_TO_PX = 140;

// Unarmed Fist fallback when 0 Main Weapons are equipped (1 DMG, 0 Cost!)
export const FIST_WEAPON = {
  id: 'fist', code: 0, name: '徒手拳擊', en: 'Fist',
  category: 'melee', subtype: 'fist', cost: 0, rarity: 'common', sprite: 'wpn_fist',
  stats: { dmg: 1.0, atkSpd: 0.5, range: 84, weight: 60 },
  lore: '赤手空拳，1 點基礎傷害，不佔用任何裝備 Cost。',
  abilities: [
    { trigger: '被動', name: '無拘鐵拳 Unarmed', desc: '未裝備任何主武器時自動使用徒手拳擊（1.0 DMG，0 Cost），可將全部 20 Cost 投入盾牌、法術、能力物品與 Perk！' }
  ]
};

// Subtype techniques (lore keys dv2.ability.dagger / longsword / greatsword / odachi / sweep)
export const SUBTYPE_LORE = {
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

export const WEAPONS = [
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
      S('被動', '聚魂者 Divine Soul', '每次擊殺都會增加 0.1 點基礎 DMG 與 +0.1% 揮擊範圍（最多 1000 級，✪ 等級顯示）。達 5 級起追加 7.0 暗屬性 EM，不再扣除最大 HP！倒地後重置。'),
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
      S('[雙擊並按住 E]', '若我未曾飛翔 If I Had Never Soared', '以自身為中心展開圓形「牢籠」，對範圍內【所有敵人】造成 5 點基礎魔法傷害並直接施加冰凍與「折翼」效果（若目標已帶有「折翼」，再額外觸發 3.5 倍魔杖引爆傷害！）。啟動期間「牢籠」持續消耗魔力並逐漸向外擴張（Mana 停止回復，最大半徑 30 格）。消耗：初始 5000 Mana + 每秒 1000 Mana。')
    ]
  }
];

export const WEAPON_MAP = Object.fromEntries([[FIST_WEAPON.id, FIST_WEAPON], ...WEAPONS.map(w => [w.id, w])]);
export const LEGENDARY_WEAPONS = WEAPONS.filter(w => w.rarity === 'legendary');
export const MYTHIC_WEAPONS = WEAPONS.filter(w => w.rarity === 'mythic');

// Full ability list for UI tooltips (subtype technique + weapon-specific lore abilities)
export function getWeaponAbilityList(w) {
  if (!w) return [];
  const list = [];
  if (SUBTYPE_LORE[w.subtype]) list.push(SUBTYPE_LORE[w.subtype]);
  if (w.sweep) list.push(SUBTYPE_LORE.sweep);
  if (w.category === 'bow') list.push(w.hitscan ? SUBTYPE_LORE.bow_hitscan : SUBTYPE_LORE.bow);
  if (w.id === 'scholar_wand') list.push(SUBTYPE_LORE.magic_beam);
  return list.concat(w.abilities || []);
}

export function getWeaponStatLine(w) {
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
