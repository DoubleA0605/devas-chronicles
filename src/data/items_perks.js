// Complete Original Devas Perks, Signatures, Ability Items, Spells, Gadgets & 15 Ultimates
// Every item includes its authentic Devas-Resource-Pack / Pixel Icon key (`icon`) for visual UI!

export const PERKS = [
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
export const SIGNATURES = [
  { id: 'sig_antibiotics', name: '抗生素 Antibiotics', icon: 'eff_shield', color: '#63B3ED', desc: '【招牌首飾】+100 物理與全元素 DEF，並完全免疫所有負面異常狀態！' },
  { id: 'sig_epiphyte', name: '附生植物 Epiphyte', icon: 'cat_healing', color: '#48BB78', desc: '【招牌首飾】+100% 自然回復、+50% 吸血，每次擊殺回復自身 8% 最大生命！' },
  { id: 'sig_fiesta', name: '狂歡節 Fiesta', icon: 'pow_super', color: '#F687B3', desc: '【招牌首飾】+100% 全六種屬性元素精通 (All EM 翻倍)！' },
  { id: 'sig_lone_wolf', name: '孤狼 Lone Wolf', icon: 'ico_atk_buff', color: '#FF4D36', desc: '【招牌首飾】+50 近戰與弓箭 STR、+20% 移速、+25% 吸血、減少 50% 技能耐力消耗！' },
  { id: 'sig_nihility', name: '虛無 Nihility', icon: 'gdg_nihility_gaze', color: '#9B4DFF', desc: '【招牌首飾】HP > 70% 時常駐隱形脫仇恨，並對視野內所有怪物施加黑暗減準！' }
];

// Ability Slot Items — Strictly MAX 1 Equipped! Always active when equipped.
export const ABILITY_ITEMS = [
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
export const SPELLS = [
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
export const GADGETS = [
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

// All 15 Ultimates — Full Anime Hero Personas, Portraits, Quotes & HD 16-Frame Sprite Palettes!
export const ULTIMATES = [
  {
    id: 'ult_rampage', name: '狂暴 Rampage', chargeCost: 70, icon: 'ico_atk_buff', color: '#FF4D36',
    heroTitle: '猩紅狂戰女武神', heroEn: 'Crimson Valkyrie',
    heroQuote: '「讓戰火燃盡一切——跟我一起撕裂戰場！」',
    portrait: './assets/portraits/ult_rampage.jpg',
    palette: { hair: '#e2e8f0', hairAccent: '#ff3b30', eye: '#ff2e2e', skin: '#fce0cc', armor: '#1c1b22', armorHi: '#d4af37', cape: '#b91c1c', trim: '#f59e0b', style: 'valkyrie' },
    desc: '15 秒內獲得 +15% 速度、+30 近戰與弓箭 STR，並大幅強化衝刺距離！'
  },
  {
    id: 'ult_purify', name: '淨化 Purify', chargeCost: 50, icon: 'cat_healing', color: '#63B3ED',
    heroTitle: '聖殿星典祭司', heroEn: 'Astral Sanctuary Priestess',
    heroQuote: '「星輝與聖水將滌淨污穢，諸君請安心前行。」',
    portrait: './assets/portraits/ult_purify.jpg',
    palette: { hair: '#f6d365', hairAccent: '#fef08a', eye: '#38bdf8', skin: '#fff1e6', armor: '#e0f2fe', armorHi: '#ffffff', cape: '#f8fafc', trim: '#d4af37', style: 'priestess' },
    desc: '淨化全隊所有負面效果，賦予全隊 +15 吸收護盾與 30 秒元素護盾。'
  },
  {
    id: 'ult_death_chain', name: '死亡連鎖 Death Chain', chargeCost: 70, icon: 'wpn_soul_scythe', color: '#9B4DFF',
    heroTitle: '冥界死神少女', heroEn: 'Underworld Reaper',
    heroQuote: '「下一個靈魂是誰呢？鎖鏈已經綁住你囉♪」',
    portrait: './assets/portraits/ult_death_chain.jpg',
    palette: { hair: '#1e1b2e', hairAccent: '#9b4dff', eye: '#c084fc', skin: '#f8e7e0', armor: '#2e1065', armorHi: '#a855f7', cape: '#181024', trim: '#c4b5fd', style: 'twintails' },
    desc: '瞬移斬擊最近敵人並標記 7 秒；7 秒內擊殺自動連鎖瞬移下一名敵人並刷新時間！'
  },
  {
    id: 'ult_starfall', name: '星塵 Starfall', chargeCost: 60, icon: 'kanji_light', color: '#FFF570',
    heroTitle: '墜落星辰少年', heroEn: 'Fallen Star Traveler',
    heroQuote: '「只要星盤仍在轉動，我們就絕不會在此倒下。」',
    portrait: './assets/portraits/ult_starfall.jpg',
    palette: { hair: '#e5e7eb', hairAccent: '#fde047', eye: '#facc15', skin: '#fde6d4', armor: '#1e293b', armorHi: '#facc15', cape: '#1e1b4b', trim: '#fde047', style: 'traveler' },
    desc: '啟動 15 秒星辰守護：期間若受到致命傷將立即滿狀態原地復活並震飛怪群！'
  },
  {
    id: 'ult_death_mark', name: '死亡印記 Death Mark', chargeCost: 90, icon: 'kanji_dark', color: '#CC1111',
    heroTitle: '血月暗殺貴公子', heroEn: 'Blood Moon Noble',
    heroQuote: '「死印已刻下——請靜候鐘聲敲響的終焉。」',
    portrait: './assets/portraits/ult_death_mark.jpg',
    palette: { hair: '#f1f5f9', hairAccent: '#cbd5e1', eye: '#dc2626', skin: '#fae8df', armor: '#18181b', armorHi: '#d4af37', cape: '#7f1d1d', trim: '#ef4444', style: 'noble' },
    desc: '對大範圍內所有敵人施加倒數印記 (無友傷)：引爆時秒殺普通怪，對 Boss 造成 180 + 18% 最大HP真實傷害！'
  },
  {
    id: 'ult_glory_heart', name: '榮耀之心 Glory Heart', chargeCost: 60, icon: 'hud_absorb', color: '#ECC94B',
    heroTitle: '黃金王國女騎士', heroEn: 'Golden Lion Captain',
    heroQuote: '「以王國與榮耀之名，我將化為全隊最堅實的盾！」',
    portrait: './assets/portraits/ult_glory_heart.jpg',
    palette: { hair: '#f59e0b', hairAccent: '#ef4444', eye: '#f59e0b', skin: '#fde3d0', armor: '#f8fafc', armorHi: '#facc15', cape: '#b91c1c', trim: '#fde047', style: 'ponytail' },
    desc: '立即將自身吸收護盾 (ExtraHealth) 設置為 75 HP！'
  },
  {
    id: 'ult_great_grenade', name: '自爆兵 Great Grenade', chargeCost: 90, icon: 'gdg_grenade', color: '#ED8936',
    heroTitle: '瘋狂鍊金爆破少女', heroEn: 'Supernova Alchemist',
    heroQuote: '「哈哈哈哈！超新星配方完成——全場給我炸飛吧！」',
    portrait: './assets/portraits/ult_great_grenade.jpg',
    palette: { hair: '#f97316', hairAccent: '#ef4444', eye: '#fbbf24', skin: '#fde2cc', armor: '#451a03', armorHi: '#f59e0b', cape: '#9a3412', trim: '#fdba74', style: 'goggles' },
    desc: '釋放超新星爆破 (已關閉友傷)：對周圍大範圍所有怪物造成 90 點真實傷害！'
  },
  {
    id: 'ult_instant_protect', name: '瞬移堡壘 Instant Protect', chargeCost: 50, icon: 'eff_shield', color: '#4FD1C5',
    heroTitle: '蒼翠時空衛士', heroEn: 'Spacetime Aegis',
    heroQuote: '「空間折躍完成——有我在，沒人能傷你分毫。」',
    portrait: './assets/portraits/ult_instant_protect.jpg',
    palette: { hair: '#38bdf8', hairAccent: '#2dd4bf', eye: '#5eead4', skin: '#f7decb', armor: '#e2e8f0', armorHi: '#14b8a6', cape: '#0f766e', trim: '#5eead4', style: 'halo' },
    desc: '瞬間支援交戰隊友(單人則原地展開)，自身與隊友獲得 +40 DEF 持續 20 秒！'
  },
  {
    id: 'ult_inspire', name: '靈光乍現 Inspiration', chargeCost: 90, icon: 'hud_ult', color: '#F687B3',
    heroTitle: '王立戰術軍師', heroEn: 'Royal Grand Strategist',
    heroQuote: '「勝負早已寫入推演之中——諸位，釋放全力吧！」',
    portrait: './assets/portraits/ult_inspire.jpg',
    palette: { hair: '#f472b6', hairAccent: '#c084fc', eye: '#f472b6', skin: '#fce4d8', armor: '#f8fafc', armorHi: '#be185d', cape: '#831843', trim: '#f9a8d4', style: 'strategist' },
    desc: '全隊所有成員立即獲得 +30 點終極技能充能能量 (自身返還 +30)！'
  },
  {
    id: 'ult_all_seeing_eye', name: '全視之眼 All Seeing Eye', chargeCost: 50, icon: 'eff_seal', color: '#FFF570',
    heroTitle: '太陽神殿審判官', heroEn: 'Solar Inquisitor',
    heroQuote: '「一切破綻無所遁形——接受真理之眼的審判。」',
    portrait: './assets/portraits/ult_all_seeing_eye.jpg',
    palette: { hair: '#facc15', hairAccent: '#fef08a', eye: '#fef08a', skin: '#fce7d6', armor: '#f8fafc', armorHi: '#eab308', cape: '#fef9c3', trim: '#ca8a04', style: 'inquisitor' },
    desc: '對視野內所有怪物與 Boss 施加 15 秒封印 (-30% 最大HP) 與發光易傷標記！'
  },
  {
    id: 'ult_destroyer_befall', name: '「毀滅者」再臨', chargeCost: 70, icon: 'wpn_destroyer', color: '#CC1111',
    heroTitle: '終焉神話降臨者', heroEn: 'Apocalyptic Avatar',
    heroQuote: '「封印解放——見證毀滅神弓貫穿蒼穹之刻！」',
    portrait: './assets/portraits/ult_destroyer_befall.jpg',
    palette: { hair: '#111827', hairAccent: '#f59e0b', eye: '#ff1e1e', skin: '#f5ddd0', armor: '#18181b', armorHi: '#dc2626', cape: '#450a0a', trim: '#ef4444', style: 'wings' },
    desc: '15 秒內使弓箭/遠程攻擊附體未削弱神話「毀滅者」(120 POW 貫穿神箭，且無自封副作用)！'
  },
  {
    id: 'ult_skybreaker', name: '破霄 Skybreaker', chargeCost: 50, icon: 'wpn_hurricane_bow', color: '#68D391',
    heroTitle: '疾風鷹眼獵人', heroEn: 'Gale Hawkeye Hunter',
    heroQuote: '「千里之外一箭穿雲——這片天空由我主宰！」',
    portrait: './assets/portraits/ult_skybreaker.jpg',
    palette: { hair: '#15803d', hairAccent: '#4ade80', eye: '#facc15', skin: '#f6dcc9', armor: '#14532d', armorHi: '#cbd5e1', cape: '#166534', trim: '#86efac', style: 'ranger' },
    desc: '15 秒內大幅增加 +350 遠程射程與箭矢穿透能力！'
  },
  {
    id: 'ult_ethereal_ignition', name: '瞬華 Ethereal Ignition', chargeCost: 70, icon: 'ico_mana_buff', color: '#B794F4',
    heroTitle: '紫晶魔導魔女', heroEn: 'Amethyst Arcane Witch',
    heroQuote: '「魔力滿溢吧！就讓這場星月狂想曲震撼世界！」',
    portrait: './assets/portraits/ult_ethereal_ignition.jpg',
    palette: { hair: '#c4b5fd', hairAccent: '#a78bfa', eye: '#a855f7', skin: '#fce8df', armor: '#4c1d95', armorHi: '#e9d5ff', cape: '#2e1065', trim: '#facc15', style: 'witch' },
    desc: '15 秒內獲得 +30 法杖 STR 與 +50% Mana 極速回復！'
  },
  {
    id: 'ult_chaos_lockdown', name: '混沌禁錮 Chaos Lockdown', chargeCost: 80, icon: 'eff_chaos', color: '#805AD5',
    heroTitle: '虛空鎖鏈典獄長', heroEn: 'Void Chain Warden',
    heroQuote: '「萬物靜止——在混沌封魔陣前，連神明也無法動彈。」',
    portrait: './assets/portraits/ult_chaos_lockdown.jpg',
    palette: { hair: '#4c1d95', hairAccent: '#a855f7', eye: '#c084fc', skin: '#f5e2d8', armor: '#18181b', armorHi: '#9333ea', cape: '#3b0764', trim: '#d4af37', style: 'warden' },
    desc: '短暫詠唱後對大範圍內所有怪物與 Boss 施加 5 秒強制暈眩與麻痹！'
  },
  {
    id: 'ult_breeze', name: '隨風而行 Along With The Breeze', chargeCost: 70, icon: 'kanji_wind', color: '#55FF66',
    heroTitle: '青嵐風靈舞姬', heroEn: 'Azure Gale Dancer',
    heroQuote: '「微風輕拂傷痕，隨我一同踏風疾馳吧！」',
    portrait: './assets/portraits/ult_breeze.jpg',
    palette: { hair: '#6ee7b7', hairAccent: '#a7f3d0', eye: '#10b981', skin: '#fff0e5', armor: '#ecfdf5', armorHi: '#34d399', cape: '#059669', trim: '#fef08a', style: 'dancer' },
    desc: '創造持續 15 秒疾風聖域：領域內全隊獲得 +60% 移動速度並每秒恢復 10 HP！'
  }
];

export const PERK_MAP = Object.fromEntries(PERKS.map(p => [p.id, p]));
export const SIGNATURE_MAP = Object.fromEntries(SIGNATURES.map(s => [s.id, s]));
export const ABILITY_ITEM_MAP = Object.fromEntries(ABILITY_ITEMS.map(a => [a.id, a]));
export const SPELL_MAP = Object.fromEntries(SPELLS.map(s => [s.id, s]));
export const GADGET_MAP = Object.fromEntries(GADGETS.map(g => [g.id, g]));
export const ULTIMATE_MAP = Object.fromEntries(ULTIMATES.map(u => [u.id, u]));
