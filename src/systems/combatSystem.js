// Lore-Exact Devas Combat System (cross-checked against lore/en_us.json & lore/zh_tw.json)
// Supports LMB, RMB Subtype/Bow/Hive Skills, [F] Shield Block & Perfect Parry,
// Single [E], Double-Tap [E], and Double-Tap + Hold [E] (Cagebirds)!

import {
  ELEMENTS, ELEMENT_KEYS, CLASSICAL_ELEMENTS,
  ATK_INTERVAL_MULT, BOW_LT_FACTOR, MELEE_DMG_MULT, MELEE_RANGE_MULT,
  WAND_INTERVAL_FACTOR, DAGGER_INTERVAL_FACTOR
} from '../constants.js';
import { BLOCK, MS_TO_PX } from '../data/weapons.js';
import { SPELL_MAP, GADGET_MAP, ULTIMATE_MAP } from '../data/items_perks.js';
import { bossDebuffDur } from '../engine/elementSystem.js';

export function getEffectiveBowLoadTime(player) {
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

export function performPrimaryAttack(player, aimAngle, game) {
  if (player.downed || player.atkCd > 0) return;
  const st = player.computed;
  const wpn = st.mainWpn;
  const ms = wpn.stats || {};
  player.atkAnimTimer = 0.28;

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
  const intervalFactor = wpn.category === 'wand'
    ? WAND_INTERVAL_FACTOR
    : (wpn.subtype === 'dagger' ? DAGGER_INTERVAL_FACTOR : ATK_INTERVAL_MULT);
  player.atkCd = (ms.atkSpd || 0.75) * st.atkSpdMult * intervalFactor;

  const expectedDmg = st.baseMeleeDmg * (1 + st.meleeStr / 100) * st.dmgFinalMult;
  const darkBonus = st.darkKnifeStealthBonus ? (2.0 * MELEE_DMG_MULT) : 0; // Dark Knife Stealthiness scaled by 3x melee!
  const swingRange = st.meleeSwingRange || Math.round(((ms.range || 104) + (st.extraMeleeRange || 0)) * (wpn.category === 'melee' ? MELEE_RANGE_MULT : 1.0));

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

export function performRightClickSkill(player, aimAngle, game) {
  if (player.downed || player.subSkillCd > 0) return;
  const st = player.computed;
  const wpn = st.mainWpn;
  const ms = wpn.stats || {};
  player.atkAnimTimer = 0.28;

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
    // Lore exact: Deal x0.3 of Regular Damage; equipping a SECOND dagger on offhand DOUBLES it to x0.6! (Daggers attack 2x faster + 20% melee range!)
    const dualDagger = Boolean(st.offWpn && st.offWpn.subtype === 'dagger');
    const mult = dualDagger ? 0.6 : 0.3;
    const dRange = Math.round(92 * (st.meleeRangeMult || MELEE_RANGE_MULT));
    const dHitRad = Math.round(60 * (st.meleeRangeMult || MELEE_RANGE_MULT));
    player.subSkillCd = 0.25 * DAGGER_INTERVAL_FACTOR;
    game.spawnSlashArc(player.x, player.y, aimAngle, dRange, dualDagger ? '#FFAA00' : '#B794F4');
    for (const m of game.getMonstersInRadius(player.x + Math.cos(aimAngle) * 44 * MELEE_RANGE_MULT, player.y + Math.sin(aimAngle) * 44 * MELEE_RANGE_MULT, dHitRad)) {
      game.applyPlayerAttackToMonster(player, m, (regularDmg + darkBonus) * mult, st.em, 0.35);
    }
  } else if (wpn.subtype === 'longsword') {
    // Lore exact: Deal x1.25 of Regular Damage with longer attack range (+20% melee swing range)!
    player.subSkillCd = 1.25 * ATK_INTERVAL_MULT;
    player.stamina = Math.max(0, player.stamina - 350 * st.staminaCostMult);
    const len = Math.round((195 + (st.extraMeleeRange || 0)) * (st.meleeRangeMult || MELEE_RANGE_MULT));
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
    const gsRad = Math.round(155 * (st.meleeRangeMult || MELEE_RANGE_MULT));
    game.createExplosionRing(player.x, player.y, gsRad, '#ECC94B');
    for (const m of game.getMonstersInRadius(player.x, player.y, gsRad)) {
      game.applyPlayerAttackToMonster(player, m, regularDmg * 2.0, st.em, 2.2);
    }
    for (const r of game.world.resources) {
      if (r.hp > 0 && Math.hypot(r.x - player.x, r.y - player.y) <= gsRad) {
        game.damageResourceNode(r, regularDmg * 2.0, player);
      }
    }
  } else {
    performPrimaryAttack(player, aimAngle, game);
  }
}

export function fireBowShot(player, aimAngle, chargeSec, game, isKazeyaibaBow = false) {
  const st = player.computed;
  const wpn = st.mainWpn;
  const ms = wpn.stats || {};
  const ultDestroyer = player.effects.ult_destroyer > 0;
  player.atkAnimTimer = 0.28;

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
export function triggerShieldBlockKey(player, game) {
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
export function triggerWeaponSkillE(player, aimAngle, game) {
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
export function triggerWeaponDoubleE(player, game) {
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
export function triggerUltimate(player, game) {
  if (player.downed) return;
  const ult = ULTIMATE_MAP[player.ultimateId] || ULTIMATE_MAP.ult_rampage;
  if ((player.ultEnergy || 0) < ult.chargeCost) {
    game.spawnFloatingText(player.x, player.y - 36, `終極能量不足 (${Math.floor(player.ultEnergy || 0)}/${ult.chargeCost})`, '#A0AEC0');
    return;
  }

  player.ultEnergy -= ult.chargeCost;
  player.atkAnimTimer = 0.36;
  game.triggerUltimateCutIn?.(ult, player.name, true);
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

export function castSpellById(player, sId, aimAngle, game) {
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

export function castEquippedSpell(player, aimAngle, game) {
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

export function activateGadgetObject(player, slot, aimAngle, game) {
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

export function useEquippedGadget(player, aimAngle, game) {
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
export function triggerTacticalSlot(player, slotIdx, aimAngle, game) {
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

export function pointToSegmentDist(px, py, x1, y1, x2, y2) {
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
