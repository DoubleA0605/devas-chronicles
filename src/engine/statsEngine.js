// Devas Fixed-Point Inspired Stat Aggregation, Hyperbolic Defense & Loadout Cost Engine
// Cross-checked against lore/en_us.json, lore/zh_tw.json & devas_complete_feature_guide.md
import { ELEMENT_KEYS, MAX_COST, MAX_ABILITY_ITEMS, MELEE_DMG_MULT, MELEE_RANGE_MULT, MAGIC_DMG_MULT, MANA_REGEN_MULT } from '../constants.js';
import { WEAPON_MAP, FIST_WEAPON, BLOCK } from '../data/weapons.js';
import { PERK_MAP, ABILITY_ITEM_MAP, SPELL_MAP } from '../data/items_perks.js';

export function computeLoadoutCost(loadout) {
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

export function getMetaMaxCost(metaLevel) {
  const lv = Math.max(1, Math.min(1000, Math.floor(metaLevel || 1)));
  let cost = MAX_COST + (lv >= 50 ? 5 : 0) + (lv >= 100 ? 5 : 0);
  for (const milestone of [600, 700, 800, 900, 1000]) {
    if (lv >= milestone) cost += 1;
  }
  return cost;
}

export function getEffectiveMaxCost(metaLevel, bonusMaxCost = 0) {
  return getMetaMaxCost(metaLevel) + Math.max(0, Math.floor(bonusMaxCost || 0));
}

export function canFitInCost(loadout, extraCost = 0, maxCost = MAX_COST) {
  return computeLoadoutCost(loadout) + extraCost <= maxCost;
}

// Exact Devas Hyperbolic Defense Formula: D(x) = 60*x / (|x| + 40) %
export function computeDefenseReductionPct(def) {
  return (60 * def) / (Math.abs(def) + 40);
}

export function applyHyperbolicDefense(rawDmg, def) {
  const pct = computeDefenseReductionPct(def);
  return Math.max(0.1, rawDmg * (1 - pct / 100));
}

export function applyTrueDefense(trueDmg, trueDef = 0) {
  return trueDmg * (100 / (100 + Math.max(0, trueDef)));
}

// Meta Skill Point Budget (Max Lv.1000):
// Lv.1-100: Initial 2 pts + 1 pt every 10 levels (Lv.100 = 12 pts)
// Lv.120-580: +1 pt every 20 levels up to Lv.580 (+24 pts -> Lv.580 = 36/36 pts to max all 6 stats!)
export function getMetaSkillPointBudget(metaLevel) {
  const lv = Math.max(1, Math.min(1000, Math.floor(metaLevel || 1)));
  const basePts = 2 + Math.floor(Math.min(lv, 100) / 10);
  const highPts = lv > 100 ? Math.floor((Math.min(lv, 580) - 100) / 20) : 0;
  return basePts + highPts;
}

export function computePlayerStats(player, allies = [], activeArrays = []) {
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

  // All melee weapons gain +20% swing range; Soul Scythe gains an additional +0.1% swing range per kill (up to 1000 kills)!
  let meleeRangeMult = mainWpn.category === 'melee' ? MELEE_RANGE_MULT : 1.0;
  if (mainWpn.id === 'soul_scythe') {
    const stars = Math.min(1000, player.scytheStars || 0);
    meleeRangeMult *= (1 + stars * 0.001);
  }
  const meleeSwingRange = Math.round(((ms.range || 104) + (extraMeleeRange || 0)) * meleeRangeMult);

  return {
    mainWpn, offWpn, holdingShield, activeAbId,
    maxHp, def, trueDef, meleeStr, bowStr, wandStr,
    maxMana, baseMana, maxStamina, staminaRegenMult, manaRegenMult,
    speedPct, speedPx: 225 * (speedPct / 100),
    recovery, healRate, lifesteal, extraRange, extraMeleeRange, meleeRangeMult, meleeSwingRange,
    loadTimeMult, manaCostMult, staminaCostMult,
    dmgFinalMult, magicDmgMult, atkSpdMult,
    baseMeleeDmg, darkKnifeStealthBonus, destroyerSealed,
    selfGlowing, invisible, immuneBlind, immuneDarkness, immuneAllDebuff, antiKb,
    arrayBonusSec, em, aff
  };
}
