// Grid Building System ([B]) & Elemental Crystal Forging System ([C])
import { TILE_SIZE, WORLD_TILES, ELEMENTS, MAX_MAIN_WEAPONS, MAX_OFFHANDS, MANA_REGEN_MULT } from '../constants.js';
import { BUILDING_MAP } from '../data/recipes_buildings.js';
import { WEAPON_MAP } from '../data/weapons.js';
import { canFitInCost } from '../engine/statsEngine.js';

export function hasResources(bag, costObj) {
  for (const [mat, req] of Object.entries(costObj || {})) {
    if ((bag[mat] || 0) < req) return false;
  }
  return true;
}

export function spendResources(bag, costObj) {
  for (const [mat, req] of Object.entries(costObj || {})) {
    bag[mat] = Math.max(0, (bag[mat] || 0) - req);
  }
}

export function isNearArcaneForge(player, buildings) {
  for (const b of buildings) {
    if (b.hp > 0 && b.type === 'arcane_forge') {
      if (Math.hypot(b.x - player.x, b.y - player.y) <= (b.radius || 260)) return true;
    }
  }
  return false;
}

export function canPlaceBuildingAtTile(tx, ty, buildingId, player, game) {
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

export function placeBuilding(tx, ty, buildingId, player, game) {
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

export function applyBossBuildingHit(b, game, destroyLabel = '💥 首領彈幕摧毀建築!') {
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

export function updateBuildings(dt, game) {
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

export function executeCraftingRecipe(recipe, player, game) {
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
