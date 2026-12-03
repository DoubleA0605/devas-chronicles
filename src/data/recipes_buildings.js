// Complete Crafting & Crystal Forging Recipes ([C]) and Tactical Buildings ([B])
// Rules:
// - Non-elemental weapons/shields (<= Epic): Wood / Stone / Iron / Bone
// - Elemental weapons/shields (<= Epic): Requires mined Elemental Crystals + Arcane Forge nearby for Rare/Epic!
// - Above Epic (Legendary & Mythic): Boss Drops ONLY (never craftable)

export const BUILDINGS = [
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

export const BUILDING_MAP = Object.fromEntries(BUILDINGS.map(b => [b.id, b]));

export const CRAFTING_RECIPES = [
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
