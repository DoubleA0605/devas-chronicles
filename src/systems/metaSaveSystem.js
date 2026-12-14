// Meta-Progression Save System (LocalStorage): Six-Stats, Resonance (5/10), Gold Shop, Presets & Keybinds
import {
  DEFAULT_KEYBINDS, RESONANCE_CAP, RESONANCE_OVERFLOW_GOLD,
  MAX_COST, MAX_ABILITY_ITEMS, MAX_TACTICAL_SLOTS
} from '../constants.js';
import { WEAPONS, WEAPON_MAP } from '../data/weapons.js';
import { computeLoadoutCost, getMetaSkillPointBudget, getMetaMaxCost } from '../engine/statsEngine.js';

const SAVE_KEY = 'devas_web_chronicles_save_v1';

function makeDefaultCharBuild() {
  return {
    mainWeapons: ['broken_odachi', 'archers_bow', 'scholar_wand'],
    offhands: [],
    spells: [],
    abilityItems: [],
    perks: []
  };
}

export function createDefaultMetaSave() {
  const starterWeapons = WEAPONS.filter(w => w.starter).map(w => w.id);
  const initialBuild = makeDefaultCharBuild();
  return {
    playerName: '冒險者_' + Math.floor(100 + Math.random() * 900),
    metaLevel: 1,
    metaXp: 0,
    gold: 250,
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
    startingLoadout: initialBuild,
    characterBuilds: {
      ult_rampage: JSON.parse(JSON.stringify(initialBuild))
    },
    presets: [null, null, null, null],
    keybinds: { ...DEFAULT_KEYBINDS },
    totalRuns: 0,
    totalBossKills: 0
  };
}

export function getCharacterBuild(meta, ultId) {
  if (!meta.characterBuilds || typeof meta.characterBuilds !== 'object') {
    meta.characterBuilds = {};
  }
  const key = ultId || meta.selectedUltimate || 'ult_rampage';
  if (!meta.characterBuilds[key]) {
    meta.characterBuilds[key] = makeDefaultCharBuild();
  }
  return meta.characterBuilds[key];
}

export function syncActiveCharacterBuild(meta) {
  const key = meta.selectedUltimate || 'ult_rampage';
  if (!meta.characterBuilds || typeof meta.characterBuilds !== 'object') {
    meta.characterBuilds = {};
  }
  meta.characterBuilds[key] = {
    mainWeapons: [...(meta.startingLoadout?.mainWeapons || [])],
    offhands: [...(meta.startingLoadout?.offhands || [])],
    spells: [...(meta.startingLoadout?.spells || [])],
    abilityItems: [...(meta.startingLoadout?.abilityItems || [])],
    perks: [...(meta.startingLoadout?.perks || [])]
  };
}

export function switchSelectedCharacter(meta, nextUltId) {
  if (!nextUltId) return;
  // Save current character's build first
  syncActiveCharacterBuild(meta);
  meta.selectedUltimate = nextUltId;
  // Load target character's own dedicated build!
  const target = getCharacterBuild(meta, nextUltId);
  meta.startingLoadout = {
    mainWeapons: [...(target.mainWeapons || [])],
    offhands: [...(target.offhands || [])],
    spells: [...(target.spells || [])],
    abilityItems: [...(target.abilityItems || [])],
    perks: [...(target.perks || [])]
  };
  validateStartingLoadout(meta);
  syncActiveCharacterBuild(meta);
  saveMetaSave(meta);
}

export function loadMetaSave() {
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
      characterBuilds: { ...(parsed.characterBuilds || {}) },
      keybinds: { ...base.keybinds, ...(parsed.keybinds || {}) }
    };
    const selKey = merged.selectedUltimate || 'ult_rampage';
    if (!merged.characterBuilds[selKey]) {
      merged.characterBuilds[selKey] = JSON.parse(JSON.stringify(merged.startingLoadout));
    } else {
      merged.startingLoadout = JSON.parse(JSON.stringify(merged.characterBuilds[selKey]));
    }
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

export function saveMetaSave(meta) {
  try {
    syncActiveCharacterBuild(meta);
    localStorage.setItem(SAVE_KEY, JSON.stringify(meta));
  } catch (e) {
    console.warn('Save failed:', e);
  }
}

export function getAllocatedMetaPoints(meta) {
  return Object.values(meta.metaStats || {}).reduce((a, b) => a + b, 0);
}

export function allocateMetaStat(meta, statKey, delta) {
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

export function resetMetaStats(meta) {
  for (const k of Object.keys(meta.metaStats)) meta.metaStats[k] = 0;
  saveMetaSave(meta);
}

// Fast, rewarding off-game Meta XP curve up to Max Lv.1000!
export function getMetaXpRequired(metaLevel) {
  const lv = Math.max(1, Math.floor(metaLevel || 1));
  return lv <= 100 ? (40 + lv * 15) : (1540 + (lv - 100) * 6);
}

export function addMetaXpAndGold(meta, xpGain, goldGain) {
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
export function grantBossWeaponResonance(meta, weaponId) {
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
export function extractCraftedWeaponsToMeta(meta, weaponIds) {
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

export function validateStartingLoadout(meta) {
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
