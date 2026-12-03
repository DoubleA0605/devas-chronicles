// Devas 6-Element Affinity (元素韌性), Primary Break & 6 Secondary Reactions Engine
// Includes lore-exact Clipped Wings (Cagebirds) 3-stack escalation & Odachi Burn/Poison procs!

import { ELEMENTS, ELEMENT_KEYS, CLASSICAL_ELEMENTS, REACTIONS } from '../constants.js';

// Boss Tenacity: All negative effect durations on Bosses are reduced to 1/4 (25%) of their original time!
export function bossDebuffDur(target, sec) {
  return target?.isBoss ? sec * 0.25 : sec;
}

export function createAffinityState(baseMax = 20.0) {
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

export function getEffectiveMaxAffinity(entity, ek) {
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

export function applyElementalMastery(target, attacker, emMap, gameCtx) {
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

export function applyCagebirdsClippedWings(target, gameCtx) {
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

export function tickEntityElementEffects(entity, dt, gameCtx) {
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
