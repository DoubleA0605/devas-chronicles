// Monster & 10 Distinct Boss Definitions, PvE Vision Aggro AI, Building Collision & Special Attack Flash (for F-key Perfect Parry)
import { createAffinityState, tickEntityElementEffects } from '../engine/elementSystem.js';
import { WORLD_PX } from '../constants.js';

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

  // ===================== ALL 10 DEVAS BOSS TYPES =====================
  boss_colossus: {
    id: 'boss_colossus', name: '【先鋒首領】晶脈巨像・伊格尼斯', sprite: 'boss_colossus',
    isBoss: true, radius: 38, bossStyle: 'magma_ring',
    hp: 650, def: 45, dmg: 22, speed: 90, affinityBase: 48, xp: 140, gold: 120,
    ranged: true, projElement: 'fire', projColor: '#FF4D36', specialCd: 4.5,
    dropRarity: 'legendary'
  },
  boss_pegasus: {
    id: 'boss_pegasus', name: '【先鋒首領】聖翼天馬・珀伽索斯', sprite: 'boss_pegasus',
    isBoss: true, radius: 38, bossStyle: 'holy_charge',
    hp: 620, def: 36, dmg: 24, speed: 148, affinityBase: 46, xp: 145, gold: 125,
    ranged: true, projElement: 'light', projColor: '#FFF570', specialCd: 3.9,
    dropRarity: 'legendary'
  },
  boss_hive_queen: {
    id: 'boss_hive_queen', name: '【先鋒首領】劇毒蜂后・維斯帕', sprite: 'boss_hive_queen',
    isBoss: true, radius: 38, bossStyle: 'swarm_queen',
    hp: 640, def: 38, dmg: 21, speed: 112, affinityBase: 48, xp: 150, gold: 130,
    ranged: true, projElement: 'earth', projColor: '#ECC94B', specialCd: 4.2,
    dropRarity: 'legendary'
  },
  boss_selene: {
    id: 'boss_selene', name: '【區域首領】滿月祭司・塞勒涅之影', sprite: 'boss_selene',
    isBoss: true, radius: 38, bossStyle: 'lunar_frost',
    hp: 1080, def: 52, dmg: 27, speed: 112, affinityBase: 58, xp: 240, gold: 200,
    ranged: true, projElement: 'water', projColor: '#36D6FF', specialCd: 4.0,
    dropRarity: 'legendary'
  },
  boss_waltz: {
    id: 'boss_waltz', name: '【區域首領】喪狂舞者・華爾茲魅影', sprite: 'boss_waltz',
    isBoss: true, radius: 38, bossStyle: 'waltz_spiral',
    hp: 1020, def: 48, dmg: 26, speed: 126, affinityBase: 56, xp: 245, gold: 205,
    ranged: true, projElement: 'dark', projColor: '#9B4DFF', specialCd: 3.8,
    dropRarity: 'legendary'
  },
  boss_jormungandr: {
    id: 'boss_jormungandr', name: '【區域首領】塵世巨蟒・耶夢加得', sprite: 'boss_jormungandr',
    isBoss: true, radius: 40, bossStyle: 'venom_nova',
    hp: 1280, def: 58, dmg: 29, speed: 104, affinityBase: 62, xp: 260, gold: 220,
    ranged: true, projElement: 'earth', projColor: '#68D391', specialCd: 4.1,
    dropRarity: 'legendary'
  },
  boss_muramasa: {
    id: 'boss_muramasa', name: '【災厄領主】鬼神劍豪・妖刀村正', sprite: 'boss_muramasa',
    isBoss: true, radius: 38, bossStyle: 'iaido_slash',
    hp: 1380, def: 55, dmg: 32, speed: 142, affinityBase: 64, xp: 310, gold: 260,
    ranged: false, projElement: 'dark', projColor: '#E53E3E', specialCd: 3.5,
    dropRarity: 'legendary'
  },
  boss_shamash: {
    id: 'boss_shamash', name: '【災厄領主】烈日審判・沙瑪什化身', sprite: 'boss_shamash',
    isBoss: true, radius: 40, bossStyle: 'solar_judgment',
    hp: 1460, def: 62, dmg: 31, speed: 108, affinityBase: 66, xp: 320, gold: 270,
    ranged: true, projElement: 'fire', projColor: '#FFAA00', specialCd: 3.9,
    dropRarity: 'legendary'
  },
  boss_destroyer_dragon: {
    id: 'boss_destroyer_dragon', name: '【終局神話首領】災厄魔龍・毀滅者之主', sprite: 'boss_destroyer_dragon',
    isBoss: true, isFinalBoss: true, radius: 44, bossStyle: 'dragon_cataclysm',
    hp: 2050, def: 66, dmg: 35, speed: 122, affinityBase: 72, xp: 520, gold: 480,
    ranged: true, projElement: 'dark', projColor: '#CC1111', specialCd: 3.5,
    dropRarity: 'mythic'
  },
  boss_proto_destroyer: {
    id: 'boss_proto_destroyer', name: '【終局神話首領】原初機神・破滅之弓', sprite: 'boss_proto_destroyer',
    isBoss: true, isFinalBoss: true, radius: 44, bossStyle: 'proto_snipe',
    hp: 1980, def: 68, dmg: 36, speed: 118, affinityBase: 72, xp: 520, gold: 480,
    ranged: true, projElement: 'light', projColor: '#FF4D36', specialCd: 3.4,
    dropRarity: 'mythic'
  }
};

export const ALL_BOSS_IDS = Object.values(MONSTER_DEFS).filter(d => d.isBoss).map(d => d.id);

export function createMonsterEntity(idNum, defId, x, y, timeSec = 0, playerCount = 1) {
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
    bossStyle: def.bossStyle || null,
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
    specialWindup: 0, // > 0 means Special Attack Flash is active! (0.58s window for F-key Perfect Parry!)
    specialTargetAngle: 0,
    flashTimer: 0,
    dead: false
  };
}

export function updateMonsters(dt, game) {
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
        continue;
      }
    }

    const blinded = Boolean(m.effects.darkness > 0 || m.effects.blindness > 0);
    const maxDetectRange = m.isBoss ? 2200 : (blinded ? 340 : 820);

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
      if (p.computed?.invisible) continue;

      const pPerks = new Set(p.loadout?.perks || []);
      const dist = Math.hypot(p.x - m.x, p.y - m.y);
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
    const specialRegenMult = atkSlowMult * (m.effects.clipped_mana_slow > 0 ? 0.5 : 1.0);

    if (m.specialWindup > 0) {
      m.specialWindup -= dt * atkSlowMult;
      if (m.specialWindup <= 0) {
        executeMonsterSpecialAttack(m, target, game, blinded);
      }
      continue;
    }

    m.specialTimer -= dt * specialRegenMult;
    if (m.specialTimer <= 0 && dist <= (m.isBoss ? 440 : 210)) {
      m.specialTimer = m.specialCdBase;
      m.specialWindup = 0.58; // 0.58s Flash Window for Player Perfect Parry [F]!
      m.specialTargetAngle = ang;
      game.spawnFloatingText(m.x, m.y - m.radius - 18, '⚡ 閃光強擊!', '#FFD700', true);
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

    m.atkCd -= dt * atkSlowMult;
    if (m.atkCd <= 0) {
      if (!m.ranged && dist <= m.radius + 36) {
        m.atkCd = m.isBoss ? 0.95 : 1.15;
        if (!target.isDecoy) {
          game.damagePlayerFromMonster(target, m, m.dmg, false);
        }
      } else if (m.ranged && dist <= 450) {
        m.atkCd = m.isBoss ? 1.30 : 1.9;
        const scatter = blinded ? (Math.random() - 0.5) * 0.85 : (Math.random() - 0.5) * 0.08;
        const shotAng = ang + scatter;
        const shots = m.isBoss ? 3 : 1;
        for (let i = 0; i < shots; i++) {
          const spread = shots === 1 ? 0 : (i - 1) * 0.22;
          game.spawnProjectile({
            x: m.x, y: m.y,
            vx: Math.cos(shotAng + spread) * (m.isBoss ? 390 : 300),
            vy: Math.sin(shotAng + spread) * (m.isBoss ? 390 : 300),
            dmg: m.dmg * 0.85,
            em: m.projElement ? { [m.projElement]: 4.0 } : null,
            color: m.projColor,
            radius: m.isBoss ? 9 : 6,
            maxDist: 500,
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

  // Distinct Special Patterns per Boss Type!
  const lungeForce =
    (m.bossStyle === 'iaido_slash' || m.bossStyle === 'holy_charge') ? 760 :
    (m.isBoss ? 500 : 420);

  m.vx += Math.cos(ang) * lungeForce;
  m.vy += Math.sin(ang) * lungeForce;
  game.createExplosionRing(m.x, m.y, m.isBoss ? 160 : 95, m.projColor || '#FFD700');

  for (const p of game.players) {
    if (p.downed) continue;
    const d = Math.hypot(p.x - (m.x + Math.cos(ang) * 48), p.y - (m.y + Math.sin(ang) * 48));
    if (d <= (m.isBoss ? 160 : 96)) {
      game.damagePlayerFromMonster(p, m, m.dmg * 1.75, true, m.projElement ? { [m.projElement]: 6.0 } : null);
    }
  }

  if (!m.isBoss) return;

  if (m.bossStyle === 'swarm_queen') {
    // Hive Queen summons 2 fast毒刺衛蜂 minions + fires 6 poison stingers!
    for (let s = 0; s < 2 && game.monsters.length < 95; s++) {
      const sa = ang + (s === 0 ? -0.9 : 0.9);
      game.monsters.push(createMonsterEntity(
        game.nextMonsterId++, 'mob_wind_sprite',
        m.x + Math.cos(sa) * 64, m.y + Math.sin(sa) * 64,
        game.elapsedSec, game.players.length
      ));
    }
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI * 2 * i) / 6;
      game.spawnProjectile({
        x: m.x, y: m.y, vx: Math.cos(a) * 380, vy: Math.sin(a) * 380,
        dmg: m.dmg * 1.2, em: { earth: 6.0 }, color: '#ECC94B', radius: 9, maxDist: 520,
        fromTeam: false, sourceMonster: m, isSpecialFlash: true
      });
    }
  } else if (m.bossStyle === 'waltz_spiral' || m.bossStyle === 'venom_nova' || m.bossStyle === 'solar_judgment') {
    // 10-way radial elemental ring!
    const count = 10;
    for (let i = 0; i < count; i++) {
      const a = ang + (Math.PI * 2 * i) / count;
      game.spawnProjectile({
        x: m.x, y: m.y, vx: Math.cos(a) * 360, vy: Math.sin(a) * 360,
        dmg: m.dmg * 1.25, em: m.projElement ? { [m.projElement]: 6.0 } : null,
        color: m.projColor || '#FFD700', radius: 10, maxDist: 560,
        fromTeam: false, sourceMonster: m, isSpecialFlash: true
      });
    }
  } else if (m.bossStyle === 'proto_snipe') {
    // High-velocity 5-arrow Destroyer sniper fan!
    for (let i = -2; i <= 2; i++) {
      const a = ang + i * 0.14;
      game.spawnProjectile({
        x: m.x, y: m.y, vx: Math.cos(a) * 660, vy: Math.sin(a) * 660,
        dmg: m.dmg * 1.5, em: { light: 7.0 }, color: '#FF4D36', radius: 11, maxDist: 760,
        fromTeam: false, sourceMonster: m, isSpecialFlash: true
      });
    }
  } else {
    const count = m.isFinalBoss ? 8 : 5;
    for (let i = 0; i < count; i++) {
      const a = ang + (i - Math.floor(count / 2)) * 0.28;
      game.spawnProjectile({
        x: m.x, y: m.y,
        vx: Math.cos(a) * 430,
        vy: Math.sin(a) * 430,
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
