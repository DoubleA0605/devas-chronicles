// Monster & 10 Distinct Boss Definitions, Multi-Pattern Boss AI, Phase 2 Enrage, Telegraphs & Perfect Parry Flash
import { createAffinityState, tickEntityElementEffects } from '../engine/elementSystem.js';
import { WORLD_PX, TILE_SIZE } from '../constants.js';
import { applyBossBuildingHit } from '../systems/buildCraftSystem.js';

export const MONSTER_DEFS = {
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

export const ALL_BOSS_IDS = Object.values(MONSTER_DEFS).filter(d => d.isBoss).map(d => d.id);

export const BOSS_ATTACK_GUIDE = {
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

export function getBossStageStrengthMult(timeSec = 0) {
  // Every next 5 min, Bosses are +10%, +20%, +30%, +50%, +100% stronger than normal!
  if (timeSec >= 1500) return 2.00;
  if (timeSec >= 1200) return 1.50;
  if (timeSec >= 900)  return 1.30;
  if (timeSec >= 600)  return 1.20;
  if (timeSec >= 300)  return 1.10;
  return 1.00;
}

export function createMonsterEntity(idNum, defId, x, y, timeSec = 0, playerCount = 1) {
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

export function updateMonsters(dt, game) {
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
