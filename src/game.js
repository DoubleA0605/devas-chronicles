// Core Real-Time Game Loop, Canvas 2D Pixel Renderer, Wave/Boss Director, Magnet XP & 5P Shared Rewards
import {
  TILE_SIZE, WORLD_TILES, WORLD_PX, RUN_DURATION_SEC, BOSS_TIMESTAMPS,
  ELEMENTS, ELEMENT_KEYS, RARITY, MAX_MAIN_WEAPONS, MAX_OFFHANDS,
  MAX_TACTICAL_SLOTS, MAX_ABILITY_ITEMS, ATK_INTERVAL_MULT, BOW_LT_FACTOR, MAGIC_DMG_MULT, MANA_REGEN_MULT, PLAYER_COLORS
} from './constants.js';
import { getSprite, getFlashSprite, getHeroFrameSprite } from './graphics/pixelArt.js';
import { WEAPON_MAP, FIST_WEAPON, LEGENDARY_WEAPONS, MYTHIC_WEAPONS, BLOCK } from './data/weapons.js';
import {
  PERKS, PERK_MAP, SIGNATURES, SIGNATURE_MAP,
  GADGETS, GADGET_MAP, SPELL_MAP, ABILITY_ITEM_MAP, ULTIMATE_MAP
} from './data/items_perks.js';
import { BUILDING_MAP } from './data/recipes_buildings.js';
import {
  computePlayerStats, applyHyperbolicDefense, applyTrueDefense, canFitInCost, getEffectiveMaxCost
} from './engine/statsEngine.js';
import {
  createAffinityState, applyElementalMastery, tickEntityElementEffects, getEffectiveMaxAffinity, bossDebuffDur, applyCagebirdsClippedWings
} from './engine/elementSystem.js';
import { WorldMap } from './world/worldMap.js';
import { createMonsterEntity, updateMonsters, ALL_BOSS_IDS } from './entities/monster.js';
import {
  canPlaceBuildingAtTile, placeBuilding, updateBuildings, applyBossBuildingHit
} from './systems/buildCraftSystem.js';
import {
  performPrimaryAttack, performRightClickSkill, fireBowShot, getEffectiveBowLoadTime,
  triggerShieldBlockKey, triggerWeaponSkillE, triggerWeaponDoubleE, triggerUltimate,
  castEquippedSpell, useEquippedGadget, triggerTacticalSlot
} from './systems/combatSystem.js';
import {
  addMetaXpAndGold, grantBossWeaponResonance, extractCraftedWeaponsToMeta
} from './systems/metaSaveSystem.js';

export const EFFECT_LABELS = {
  burn:               { icon: 'eff_burn',       name: '燃燒', col: '#FF4D36' },
  freeze:             { icon: 'eff_freeze',     name: '冰凍', col: '#36D6FF' },
  paralysis:          { icon: 'eff_paralysis',  name: '麻痹', col: '#55FF66' },
  poison:             { icon: 'eff_poison',     name: '劇毒', col: '#BA6630' },
  seal:               { icon: 'eff_seal',       name: '封印', col: '#FFF570' },
  chaos:              { icon: 'eff_chaos',      name: '混沌', col: '#9B4DFF' },
  erosion:            { icon: 'eff_shield_deb', name: '侵蝕', col: '#A8E05F' },
  decay:              { icon: 'eff_sword_deb',  name: '衰敗', col: '#995533' },
  sprout_lifesteal:   { icon: 'cat_healing',    name: '萌發', col: '#44EE88' },
  stun:               { icon: 'eff_paralysis',  name: '暈眩', col: '#F6E05E' },
  glowing:            { icon: 'cat_light',      name: '發光', col: '#FFF570' },
  darkness:           { icon: 'cat_dark',       name: '黑暗', col: '#805AD5' },
  clipped_wings:      { icon: 'wpn_cagebirds',  name: '折翼', col: '#36D6FF' },
  waltz_curse:        { icon: 'wpn_waltz',      name: '舞疫', col: '#9B4DFF' },
  death_mark_pending: { icon: 'kanji_dark',     name: '死印', col: '#CC1111' },
  ult_rampage:        { icon: 'ico_atk_buff',   name: '狂暴', col: '#FF4D36' },
  ult_starfall:       { icon: 'kanji_light',    name: '星塵', col: '#FFF570' },
  ult_protect:        { icon: 'eff_shield',     name: '堡壘', col: '#4FD1C5' },
  ult_destroyer:      { icon: 'wpn_destroyer',  name: '毀滅者', col: '#CC1111' },
  ult_skybreaker:     { icon: 'ico_arrow_buff', name: '破霄', col: '#68D391' },
  ult_ethereal:       { icon: 'ico_mana_buff',  name: '瞬華', col: '#B794F4' },
  pegasus_mount:      { icon: 'wpn_pegasus',    name: '天馬', col: '#FFF570' },
  utu_sacrifice:      { icon: 'wpn_an_utu',     name: '獻祭', col: '#FFAA00' },
  overload:           { icon: 'gdg_overload',   name: '超負荷', col: '#36D6FF' },
  invis:              { icon: 'cat_mobility',   name: '隱形', col: '#CBD5E0' },
  meat_shield:        { icon: 'hud_armor',      name: '肉盾', col: '#ED8936' },
  battle_horn:        { icon: 'gdg_battle_horn', name: '戰吼', col: '#F6AD55' },
  reborn_heart:       { icon: 'gdg_reborn_heart', name: '心火', col: '#FF4D36' }
};

export class DevasGameEngine {
  constructor(canvas, minimapCanvas, meta, net, uiCallbacks) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.minimapCanvas = minimapCanvas;
    this.mctx = minimapCanvas.getContext('2d');
    this.meta = meta;
    this.net = net;
    this.ui = uiCallbacks;

    this.worldPx = WORLD_PX;
    this.running = false;
    this.pausedForModal = false;

    // Input state
    this.keys = new Set();
    this.mouseX = 0;
    this.mouseY = 0;
    this.mouseDownL = false;
    this.mouseDownR = false;
    this.autoAim = false;
    this.autoAttack = true; // Default Auto-Attack ON!
    this.selectedBuildId = null; // non-null -> active grid placement preview!
    this.pings = []; // Active directional arrow pings: { x, y, name, colorIdx, life, maxLife }

    // Subscribe once to CoopNetworkManager multi-listener bus
    this.net.addEventListener((msg) => this._handleNetworkEvent(msg));

    this._bindInputs();
  }

  _bindInputs() {
    window.addEventListener('keydown', (e) => {
      if (this.ui.isCapturingKeybind?.(e)) return;
      if (!this.running) return;

      const kb = this.meta.keybinds;
      if (e.code === kb.backpack) {
        e.preventDefault();
        this.ui.togglePanel('backpack');
        return;
      }
      if (e.code === (kb.perksMenu || 'KeyK')) {
        e.preventDefault();
        this.ui.togglePanel('perks');
        return;
      }
      if (e.code === kb.buildMenu) {
        e.preventDefault();
        this.ui.togglePanel('build');
        return;
      }
      if (e.code === kb.craftMenu) {
        e.preventDefault();
        this.ui.togglePanel('craft');
        return;
      }
      if (e.code === 'Escape') {
        this.selectedBuildId = null;
        this.ui.closeAllPanels();
        return;
      }

      if (this.pausedForModal) return;
      this.keys.add(e.code);

      const p = this.localPlayer;
      if (!p || p.downed) return;

      // Quick Main Weapon Swap 1 / 2 / 3
      if (e.code === 'Digit1' && p.loadout.mainWeapons[0]) { p.activeMainIdx = 0; p.bowCharge = 0; this.recomputePlayer(p); }
      if (e.code === 'Digit2' && p.loadout.mainWeapons[1]) { p.activeMainIdx = 1; p.bowCharge = 0; this.recomputePlayer(p); }
      if (e.code === 'Digit3' && p.loadout.mainWeapons[2]) { p.activeMainIdx = 2; p.bowCharge = 0; this.recomputePlayer(p); }

      // Quick Offhand Slot Cycle [X]
      if (e.code === kb.offhandSwap && p.loadout.offhands.length > 1) {
        p.activeOffhandIdx = (p.activeOffhandIdx + 1) % p.loadout.offhands.length;
        this.recomputePlayer(p);
        const oWpn = WEAPON_MAP[p.loadout.offhands[p.activeOffhandIdx]];
        this.spawnFloatingText(p.x, p.y - 34, `副手：${oWpn?.name || ''}`, '#63B3ED');
      }
      // Quick Swap Active Main Hand <-> Active Offhand [V]
      if (e.code === kb.handSwap) {
        this.quickSwapMainAndOffhand(p);
      }
      // 3 Shared Gadget / Spell Slots [4] / [5] / [6]
      if (e.code === kb.tactical1) triggerTacticalSlot(p, 0, this.getAimAngle(p), this);
      if (e.code === kb.tactical2) triggerTacticalSlot(p, 1, this.getAimAngle(p), this);
      if (e.code === kb.tactical3) triggerTacticalSlot(p, 2, this.getAimAngle(p), this);

      if (e.code === kb.autoAim) {
        this.autoAim = !this.autoAim;
        this.spawnFloatingText(p.x, p.y - 36, this.autoAim ? '自動瞄準：ON' : '游標瞄準', '#F6E05E', true);
      }
      if (e.code === kb.autoAttack) {
        this.autoAttack = !this.autoAttack;
        this.spawnFloatingText(p.x, p.y - 36, this.autoAttack ? '自動攻擊：ON' : '手動攻擊', '#68D391', true);
      }
      if (e.code === (kb.ping || 'KeyP') && !e.repeat) {
        this.triggerCursorPing();
      }
      if (e.code === kb.dash) {
        e.preventDefault();
        this._performDash(p);
      }
      if (e.code === kb.shieldBlock) {
        triggerShieldBlockKey(p, this);
      }
      if (e.code === kb.skillE && !e.repeat) {
        const nowMs = performance.now();
        if (nowMs - (this._lastEPressMs || 0) <= 340 && p.computed?.mainWpn?.doubleE) {
          this._lastEPressMs = 0;
          triggerWeaponDoubleE(p, this);
        } else {
          this._lastEPressMs = nowMs;
          triggerWeaponSkillE(p, this.getAimAngle(p), this);
        }
      }
      if (e.code === kb.ultimate) {
        triggerUltimate(p, this);
      }
      if (e.code === kb.spell) {
        castEquippedSpell(p, this.getAimAngle(p), this);
      }
      if (e.code === kb.gadget) {
        useEquippedGadget(p, this.getAimAngle(p), this);
      }
    });

    window.addEventListener('keyup', (e) => {
      this.keys.delete(e.code);
      if (e.code === this.meta.keybinds.skillE && this.localPlayer?.cageExpanding) {
        this.localPlayer.cageExpanding = false;
        this.localPlayer.doubleECd = 3.0;
        this.recomputePlayer(this.localPlayer);
      }
    });

    this.canvas.addEventListener('mousemove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      this.mouseX = (e.clientX - rect.left) * (this.canvas.width / rect.width);
      this.mouseY = (e.clientY - rect.top) * (this.canvas.height / rect.height);
    });

    this.canvas.addEventListener('mousedown', (e) => {
      if (!this.running || this.pausedForModal) return;
      // Middle-Click or Alt + Left-Click -> Send Directional Arrow Ping!
      if (e.button === 1 || (e.button === 0 && e.altKey)) {
        e.preventDefault();
        this.triggerCursorPing();
        return;
      }
      if (e.button === 0) {
        if (this.selectedBuildId) {
          const { tx, ty } = this.screenToTile(this.mouseX, this.mouseY);
          placeBuilding(tx, ty, this.selectedBuildId, this.localPlayer, this);
          return;
        }
        this.mouseDownL = true;
      } else if (e.button === 2) {
        if (this.selectedBuildId) {
          this.selectedBuildId = null;
          return;
        }
        this.mouseDownR = true;
      }
    });

    window.addEventListener('mouseup', (e) => {
      const lp = this.localPlayer;
      const wpn = lp?.computed?.mainWpn;
      if (e.button === 0) {
        if (this.running && !this.pausedForModal && wpn?.category === 'bow' && lp.bowCharge > 0.05) {
          fireBowShot(lp, this.getAimAngle(lp), lp.bowCharge, this, false);
          lp.bowCharge = 0;
        }
        this.mouseDownL = false;
      }
      if (e.button === 2) {
        if (this.running && !this.pausedForModal && (wpn?.category === 'bow' || wpn?.id === 'kazeyaiba') && lp.bowCharge > 0.05) {
          fireBowShot(lp, this.getAimAngle(lp), lp.bowCharge, this, wpn.id === 'kazeyaiba');
          lp.bowCharge = 0;
        }
        this.mouseDownR = false;
      }
    });

    this.canvas.addEventListener('contextmenu', (e) => e.preventDefault());
    // Disable browser / Windows right-click context menu (Copy, Inspect, etc.) everywhere during in-game!
    document.addEventListener('contextmenu', (e) => {
      if (!this.running) return;
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      e.preventDefault();
    }, true);

    // Mouse Wheel Quick Cycle Main Hand Slots!
    this.canvas.addEventListener('wheel', (e) => {
      if (!this.running || this.pausedForModal) return;
      const lp = this.localPlayer;
      if (!lp || lp.downed || lp.loadout.mainWeapons.length <= 1) return;
      e.preventDefault();
      const dir = e.deltaY > 0 ? 1 : -1;
      const len = lp.loadout.mainWeapons.length;
      lp.activeMainIdx = (lp.activeMainIdx + dir + len) % len;
      lp.bowCharge = 0;
      this.recomputePlayer(lp);
      const w = WEAPON_MAP[lp.loadout.mainWeapons[lp.activeMainIdx]];
      if (w) this.spawnFloatingText(lp.x, lp.y - 34, `[${lp.activeMainIdx + 1}] ${w.name}`, '#FFD700');
    }, { passive: false });
  }

  quickSwapMainAndOffhand(p) {
    if (!p || p.downed) return;
    const lo = p.loadout;
    const mLen = lo.mainWeapons.length;
    const oLen = lo.offhands.length;
    if (mLen === 0 && oLen === 0) {
      this.spawnFloatingText(p.x, p.y - 34, '目前為徒手且無副手可切換', '#A0AEC0');
      return;
    }

    const mIdx = Math.min(p.activeMainIdx, Math.max(0, mLen - 1));
    const oIdx = Math.min(p.activeOffhandIdx, Math.max(0, oLen - 1));
    const mId = mLen > 0 ? lo.mainWeapons[mIdx] : null;
    const oId = oLen > 0 ? lo.offhands[oIdx] : null;
    const mWpn = mId ? WEAPON_MAP[mId] : null;

    if (mId && oId) {
      if (mWpn?.offhandCapable) {
        lo.mainWeapons[mIdx] = oId;
        lo.offhands[oIdx] = mId;
        p.bowCharge = 0;
        this.recomputePlayer(p);
        this.spawnFloatingText(p.x, p.y - 38, `⇄ 主副手互換：${WEAPON_MAP[oId]?.name} ⇄ ${mWpn.name}`, '#FFD700', true);
      } else if (mLen < MAX_MAIN_WEAPONS) {
        lo.offhands.splice(oIdx, 1);
        lo.mainWeapons.push(oId);
        p.activeMainIdx = lo.mainWeapons.length - 1;
        p.activeOffhandIdx = Math.max(0, lo.offhands.length - 1);
        p.bowCharge = 0;
        this.recomputePlayer(p);
        this.spawnFloatingText(p.x, p.y - 38, `⇄ 副手切入主手：${WEAPON_MAP[oId]?.name}`, '#63B3ED', true);
      } else if (oLen > 1) {
        p.activeOffhandIdx = (p.activeOffhandIdx + 1) % oLen;
        this.recomputePlayer(p);
        this.spawnFloatingText(p.x, p.y - 34, `副手切換：${WEAPON_MAP[lo.offhands[p.activeOffhandIdx]]?.name}`, '#63B3ED');
      } else {
        this.spawnFloatingText(p.x, p.y - 34, `${mWpn?.name} 為雙手/主手專用武器，無法置入副手`, '#FBD38D');
      }
    } else if (!mId && oId) {
      lo.offhands.splice(oIdx, 1);
      lo.mainWeapons.push(oId);
      p.activeMainIdx = 0;
      p.activeOffhandIdx = Math.max(0, lo.offhands.length - 1);
      this.recomputePlayer(p);
      this.spawnFloatingText(p.x, p.y - 38, `⇄ 副手移至主手：${WEAPON_MAP[oId]?.name}`, '#FFD700', true);
    } else if (mId && !oId) {
      if (mWpn?.offhandCapable) {
        lo.mainWeapons.splice(mIdx, 1);
        lo.offhands.push(mId);
        p.activeMainIdx = Math.max(0, lo.mainWeapons.length - 1);
        p.activeOffhandIdx = lo.offhands.length - 1;
        p.bowCharge = 0;
        this.recomputePlayer(p);
        this.spawnFloatingText(p.x, p.y - 38, `⇄ 主手移至副手：${mWpn.name}`, '#63B3ED', true);
      } else {
        this.spawnFloatingText(p.x, p.y - 34, `${mWpn?.name} 無法置入副手`, '#FBD38D');
      }
    }
  }

  startNewRun(options = {}) {
    const seed = options.seed || 20261203;
    this.world = new WorldMap(seed);

    const spawnX = (WORLD_TILES / 2) * TILE_SIZE;
    const spawnY = (WORLD_TILES / 2) * TILE_SIZE;

    // Shared Team Inventory & Rewards (5-Player Shared Economy!)
    this.sharedResources = {
      wood: 18, stone: 12, iron: 4, bone: 2,
      crystal_fire: 0, crystal_water: 0, crystal_wind: 0,
      crystal_earth: 0, crystal_light: 0, crystal_dark: 0
    };
    this.runGoldEarned = 0;
    this.runKills = 0;
    this.runBossKills = 0;
    this.elapsedSec = 0;
    this.spawnedBossMilestones = new Set();
    this.extractedWeaponsSet = new Set();
    this.resonanceLog = []; // { weaponName, rarity, status, current, cap, goldBonus }

    // Create Local Player with unique room colorIdx (0..4)
    const startLo = JSON.parse(JSON.stringify(this.meta.startingLoadout));
    const myColorIdx = this.net.connected ? (this.net.localColorIdx ?? 0) : 0;
    const myAng = (myColorIdx * Math.PI * 2) / 5;
    const mySpawnX = this.net.connected ? spawnX + Math.cos(myAng) * 42 : spawnX;
    const mySpawnY = this.net.connected ? spawnY + Math.sin(myAng) * 42 : spawnY;
    this.localPlayer = this._createPlayerObject(this.net.playerId, this.meta.playerName, myColorIdx, mySpawnX, mySpawnY, startLo);

    this.players = [this.localPlayer];

    // Spawn ALL Connected Co-op Room Players from authoritative roster!
    const rosterList = (options.roster && options.roster.length > 0)
      ? options.roster
      : (this.net.roster?.length > 0 ? this.net.roster : Array.from(this.net.peers.values()));

    let colorCounter = 1;
    for (const peer of rosterList) {
      if (!peer || peer.playerId === this.net.playerId) continue;
      if (this.players.length >= 5) break;
      const cIdx = peer.colorIdx ?? (colorCounter % 5);
      const offsetAng = (cIdx * Math.PI * 2) / 5;
      const px = spawnX + Math.cos(offsetAng) * 56;
      const py = spawnY + Math.sin(offsetAng) * 56;
      const rp = this._createPlayerObject(
        peer.playerId, peer.name || `隊友_${colorCounter}`, cIdx,
        px, py,
        { mainWeapons: ['broken_odachi'], offhands: [], spells: [], abilityItems: [], perks: [] }
      );
      rp.isRemote = true;
      rp.targetX = px;
      rp.targetY = py;
      rp.remoteAim = 0;
      this.players.push(rp);
      colorCounter++;
    }

    // Optional AI Co-op Companions if user toggled AI Squad in Lobby (great for solo testing 5-man Devas team auras!)
    const aiCount = Math.min(5 - this.players.length, options.aiCompanions || 0);
    const aiTemplates = [
      { name: '騎士・艾倫 (AI)', wpn: 'iron_sword', off: 'iron_shield', perks: ['tank', 'guardian'], ult: 'ult_glory_heart' },
      { name: '遊俠・凜 (AI)', wpn: 'great_bow', off: null, perks: ['shooter_2'], ult: 'ult_skybreaker' },
      { name: '導師・梅露 (AI)', wpn: 'healing_staff', off: null, perks: ['book_of_wisdom'], ult: 'ult_purify' },
      { name: '刺客・夜影 (AI)', wpn: 'torrent_dagger', off: 'wooden_shield', perks: ['vikings'], ult: 'ult_death_mark' }
    ];
    for (let i = 0; i < aiCount; i++) {
      const tpl = aiTemplates[i % aiTemplates.length];
      const a = ((i + 1) * Math.PI * 2) / (aiCount + 1);
      const bot = this._createPlayerObject(
        `ai_${i}`, tpl.name, (colorCounter++) % 5,
        spawnX + Math.cos(a) * 80, spawnY + Math.sin(a) * 80,
        { mainWeapons: [tpl.wpn], offhands: tpl.off ? [tpl.off] : [], spells: [], abilityItems: [], perks: tpl.perks }
      );
      bot.isAi = true;
      bot.ultimateId = tpl.ult;
      this.players.push(bot);
    }

    // Place a starter Campfire near spawn clearing
    this.buildings = [];
    this.nextBuildingId = 1;
    const cTx = Math.floor(WORLD_TILES / 2);
    const cTy = Math.floor(WORLD_TILES / 2) - 2;
    this.buildings.push({
      id: this.nextBuildingId++,
      type: 'campfire',
      name: BUILDING_MAP.campfire.name,
      sprite: 'bld_campfire',
      tx: cTx, ty: cTy,
      x: cTx * TILE_SIZE + 32,
      y: cTy * TILE_SIZE + 32,
      hp: 220, maxHp: 220,
      solid: false, radius: 190,
      flashTimer: 0
    });

    this.monsters = [];
    this.nextMonsterId = 1;
    this.projectiles = [];
    this.nextProjId = 1;
    this.xpGems = [];
    this.summons = [];
    this.infernoEmbers = [];
    this.tornadoes = [];
    this.traps = [];
    this.decoys = [];
    this.activeArrays = [];
    this.particles = [];
    this.floatingTexts = [];
    this.slashArcs = [];
    this.rings = [];
    this.lightningArcs = [];
    this.afterimages = [];
    this.pings = [];

    this.waveTimer = 1.0;
    this.lastFiveMinTier = 0;
    this._announced10MinSight = false;
    this.teamWipeTimer = 0;
    this.netSyncTimer = 0;
    this.hostMobSyncTimer = 0;
    this.vfxSyncTimer = 0;
    this.clientHitSyncTimer = 0;
    this.xpMergeTimer = 0;
    this.minimapTimer = 1;
    this.hudUpdateTimer = 1;
    this._outgoingVfx = [];
    this._outgoingClientHits = [];
    this._lastBldSig = '';
    this._lastResSig = '';
    this._hostSyncSeq = 0;
    this._lastPlayerNetSig = '';
    this._idlePlayerSyncTimer = 0;
    this.pendingLevelUps = 0;
    this.pendingLevelUpLevels = [];
    this.currentCardChoices = null;

    this.running = true;
    this.pausedForModal = false;
    this.selectedBuildId = null;
    this.lastFrameTime = performance.now();

    // Immediately announce our full starting state & loadout to all room peers!
    if (this.net.connected) {
      this._broadcastLocalPlayerState();
    }
    requestAnimationFrame((t) => this._loop(t));
  }

  _createPlayerObject(id, name, colorIdx, x, y, loadout) {
    // Unchosen unlocked weapons do NOT clutter the in-run backpack; players can craft any unlocked weapon for FREE in [C] Forge!
    const startSpells = (loadout.spells || []).slice(0, MAX_TACTICAL_SLOTS);
    const startAbility = (loadout.abilityItems || []).slice(0, MAX_ABILITY_ITEMS);
    const bpWeapons = [];
    const bpPerks = (this.meta.unlockedPerks || []).filter(pk => !(loadout.perks || []).includes(pk));
    const bpSpells = (this.meta.unlockedSpells || []).filter(s => !startSpells.includes(s));
    const bpAbility = (this.meta.unlockedAbilityItems || []).filter(a => !startAbility.includes(a));

    const tacticalSlots = [null, null, null];
    startSpells.forEach((sId, idx) => {
      if (idx < MAX_TACTICAL_SLOTS) tacticalSlots[idx] = { kind: 'spell', id: sId };
    });

    const p = {
      id, name, colorIdx,
      x, y,
      level: 1,
      xp: 0,
      xpReq: 28,
      bonusMaxCost: 0,
      metaStats: { ...this.meta.metaStats },
      tempStats: { health: 0, defense: 0, strength: 0, mana: 0, stamina: 0, speed: 0 },
      ultimateId: this.meta.selectedUltimate || 'ult_rampage',
      ultEnergy: 0,
      loadout: {
        mainWeapons: Array.isArray(loadout.mainWeapons) ? [...loadout.mainWeapons] : ['broken_odachi'],
        offhands: loadout.offhands ? [...loadout.offhands] : [],
        spells: [...startSpells],
        abilityItems: [...startAbility],
        perks: loadout.perks ? [...loadout.perks] : [],
        signature: null
      },
      // 3 Shared Gadget / Spell Tactical Slots on Bottom Bar!
      tacticalSlots,
      // Unlimited In-Run Backpack!
      backpack: {
        weapons: bpWeapons,
        perks: bpPerks,
        spells: bpSpells,
        gadgets: [],
        abilityItems: bpAbility,
        signatures: []
      },
      gadgets: [], // kept synced for compatibility
      activeMainIdx: 0,
      activeOffhandIdx: 0,
      activeAbilityIdx: 0,
      activeSpellIdx: 0,
      activeGadgetIdx: 0,
      bladedShieldElement: 'fire',
      flagMode: 0,
      virtuosoMode: 0,
      scytheStars: 0,
      orbitFireballs: 0,
      hp: 100,
      maxHp: 100,
      extraHealth: 0,
      mana: 2500,
      maxMana: 10000,
      baseMana: 2500,
      stamina: 10000,
      maxStamina: 10000,
      combatTimer: 0,
      atkCd: 0,
      subSkillCd: 0,
      skillECd: 0,
      dashCd: 0,
      shieldBlockCd: 0,
      shieldGuardTimer: 0,
      parryWindowTimer: 0,
      idleAnim: Math.random() * 4,
      atkAnimTimer: 0,
      bowCharge: 0,
      spellCds: {},
      effects: {},
      ...createAffinityState(20.0),
      walkAnim: 0,
      facing: 1,
      downed: false,
      reviveProgress: 0
    };
    this.recomputePlayer(p, true);
    return p;
  }

  getPlayerMaxCost(player) {
    return getEffectiveMaxCost(this.meta?.metaLevel || 1, player?.bonusMaxCost || 0);
  }

  syncTacticalToLoadout(player) {
    if (!player?.tacticalSlots) return;
    player.loadout.spells = player.tacticalSlots
      .filter(s => s && s.kind === 'spell')
      .map(s => s.id);
    player.gadgets = player.tacticalSlots.filter(s => s && s.kind === 'gadget');
  }

  recomputePlayer(player, initial = false) {
    this.syncTacticalToLoadout(player);
    const prevMax = player.maxHp || 100;
    const st = computePlayerStats(player, this.players || [player], this.activeArrays || []);
    player.computed = st;
    player.maxHp = st.maxHp;
    player.maxMana = st.maxMana;
    player.baseMana = st.baseMana;
    player.maxStamina = st.maxStamina;
    if (initial) {
      player.hp = st.maxHp;
      player.mana = st.baseMana;
      player.stamina = st.maxStamina;
    } else if (prevMax > 0 && prevMax !== st.maxHp) {
      // Proportional HP scaling per Devas §4.1!
      const ratio = Math.min(1, player.hp / prevMax);
      player.hp = Math.max(1, Math.round(st.maxHp * ratio));
    }
  }

  _loop(now) {
    if (!this.running) return;
    const rawDt = (now - this.lastFrameTime) / 1000;
    this.lastFrameTime = now;
    const dt = Math.min(0.05, Math.max(0.001, rawDt));

    if (!this.pausedForModal) {
      this.update(dt);
    } else if (this.net.connected) {
      // Keep Co-op network sync alive even while picking a Level-Up card so teammates never freeze or desync!
      this.netSyncTimer += dt;
      this._idlePlayerSyncTimer = (this._idlePlayerSyncTimer || 0) + dt;
      if (this.netSyncTimer >= 0.066) {
        this.netSyncTimer = 0;
        this._broadcastLocalPlayerState(false);
      }
      if (!this.net.isHost && this._outgoingClientHits.length > 0) {
        this._flushOutgoingClientHits();
      }
      if (this.net.isHost) {
        this.hostMobSyncTimer = (this.hostMobSyncTimer || 0) + dt;
        if (this.hostMobSyncTimer >= 0.10) {
          this.hostMobSyncTimer = 0;
          this._broadcastHostMonsters(false);
        }
      }
    }
    this.render(dt);
    // Throttle heavy DOM HUD updates to ~15 Hz (66ms) to eliminate 60fps DOM layout thrashing!
    this.hudUpdateTimer = (this.hudUpdateTimer || 0) + dt;
    if (this.hudUpdateTimer >= 0.066) {
      this.hudUpdateTimer = 0;
      this.ui.updateHud?.(this);
    }

    requestAnimationFrame((t) => this._loop(t));
  }

  update(dt) {
    this.elapsedSec += dt;
    this.world.update(dt);

    const isAuthoritativeHost = !this.net.connected || this.net.isHost;

    // Every 5 minutes (300s): boost ALL living enemies' HP & DMG by +5% (new spawns also inherit this in createMonsterEntity!)
    const curFiveMinTier = Math.floor(this.elapsedSec / 300);
    if (curFiveMinTier > this.lastFiveMinTier) {
      this.lastFiveMinTier = curFiveMinTier;
      for (const mon of this.monsters) {
        if (mon.dead) continue;
        mon.maxHp = Math.round(mon.maxHp * 1.05);
        mon.hp = Math.round(mon.hp * 1.05);
        mon.dmg *= 1.05;
      }
      this.ui.showToast?.(`⚠️ 第 ${curFiveMinTier * 5} 分鐘浪潮強化：全場敵人 HP 與攻擊力 +5%！`);
    }

    // After 10 minutes (600s): all enemies gain true-sight against invisible players!
    if (this.elapsedSec >= 600 && !this._announced10MinSight) {
      this._announced10MinSight = true;
      this.ui.showToast?.('👁️ 10:00 警戒升級：所有敵人現已能看穿隱形玩家！');
    }

    // Check 5-Stage Boss Timeline Milestones (Host-authoritative in co-op!)
    if (isAuthoritativeHost) {
      for (const bm of BOSS_TIMESTAMPS) {
        if (this.elapsedSec >= bm.time && !this.spawnedBossMilestones.has(bm.time)) {
          this.spawnedBossMilestones.add(bm.time);
          const pool = bm.bossPool || ['boss_colossus'];
          const chosenBossId = pool[Math.floor(Math.random() * pool.length)];
          this.spawnBossNearTeam(chosenBossId, bm.label, Boolean(bm.isFinal));
        }
      }

      // Spawn regular & biome-scaled monster waves
      this.waveTimer -= dt;
      const maxMobs = Math.min(85, 22 + Math.floor(this.elapsedSec / 35) + (this.players.length - 1) * 8);
      if (this.waveTimer <= 0 && this.monsters.length < maxMobs) {
        this.waveTimer = Math.max(0.65, 2.2 - this.elapsedSec / 900);
        this._spawnWavePack();
      }
    }

    // Update Active Spell Arrays
    for (const arr of this.activeArrays) {
      arr.life -= dt;
      arr._tick = (arr._tick || 0) + dt;
      if (arr._tick >= 1.0) {
        arr._tick -= 1.0;
        for (const p of this.players) {
          if (p.downed) continue;
          if (Math.hypot(p.x - arr.x, p.y - arr.y) <= arr.radius) {
            if (arr.type === 'spell_hp_array') this.healPlayer(p, 1.4, true);
            if (arr.type === 'ult_breeze') this.healPlayer(p, 10.0, true);
            if (arr.type === 'spell_stamina_array') p.stamina = Math.min(p.maxStamina, p.stamina + 600);
            if (arr.type === 'spell_mana_array') p.mana = Math.min(p.maxMana, p.mana + 400 * MANA_REGEN_MULT);
          }
        }
        for (const m of this.monsters) {
          if (m.dead) continue;
          if (Math.hypot(m.x - arr.x, m.y - arr.y) <= arr.radius) {
            if (arr.type === 'spell_highlight_trap') m.effects.glowing = 15.0;
            if (arr.type === 'spell_shred_array') m.effects.totem_shred = 1.5;
            if (arr.type === 'spell_gravity_array') m.effects.gravity_slow = 1.5;
          }
        }
      }
    }
    this.activeArrays = this.activeArrays.filter(a => a.life > 0);

    // Update Players (Local, AI Companions & Remote)
    for (const p of this.players) {
      this._updateSinglePlayer(p, dt);
    }

    // Check Team Wipe -> ONLY end the game when EVERY SINGLE player in the party is downed!
    if (this.players.length > 0 && this.players.every(p => p.downed)) {
      if (!this.net.connected) {
        this.finishRun(false, '全隊力竭倒下 — 觸發保底撤離結算！');
        return;
      } else if (this.net.isHost) {
        // In Co-op, confirm all players are genuinely downed for 1.2s so transient sync never ends the Owner's game early!
        this.teamWipeTimer = (this.teamWipeTimer || 0) + dt;
        if (this.teamWipeTimer >= 1.2) {
          this.net.send({ type: 'team_wipe' });
          this.finishRun(false, '全隊力竭倒下 — 觸發保底撤離結算！');
          return;
        }
      }
    } else {
      this.teamWipeTimer = 0;
    }

    updateBuildings(dt, this);
    if (!this.net.connected || this.net.isHost) {
      updateMonsters(dt, this);
    } else {
      // Smoothly interpolate Host-synced monsters with velocity dead-reckoning (15Hz sync -> buttery 60fps!)
      for (const m of this.monsters) {
        if (m.dead) continue;
        if (m.flashTimer > 0) m.flashTimer = Math.max(0, m.flashTimer - dt);
        if (m.targetX !== undefined) {
          if (m.remoteVx || m.remoteVy) {
            m.targetX += (m.remoteVx || 0) * dt;
            m.targetY += (m.remoteVy || 0) * dt;
          }
          const dx = m.targetX - m.x;
          const dy = m.targetY - m.y;
          if (dx * dx + dy * dy > 280 * 280) {
            m.x = m.targetX;
            m.y = m.targetY;
          } else {
            const alpha = Math.min(1, dt * 20);
            m.x += dx * alpha;
            m.y += dy * alpha;
          }
        }
      }
    }
    this._updateProjectilesAndSummons(dt);
    this._updateXpGems(dt);
    this._updateVisualEffects(dt);

    // Broadcast local player state to 5P Co-op Room (~30 Hz active, auto-throttled to ~5 Hz when idle!)
    this.netSyncTimer += dt;
    this._idlePlayerSyncTimer = (this._idlePlayerSyncTimer || 0) + dt;
    if (this.netSyncTimer >= 0.033 && this.net.connected) {
      this.netSyncTimer = 0;
      this._broadcastLocalPlayerState(false);
    }

    // Flush batched Guest hit packets (~40 Hz = 1 packet per AoE instead of 30+ packets!)
    this.clientHitSyncTimer = (this.clientHitSyncTimer || 0) + dt;
    if (this.clientHitSyncTimer >= 0.025 && this.net.connected && !this.net.isHost && this._outgoingClientHits.length > 0) {
      this.clientHitSyncTimer = 0;
      this._flushOutgoingClientHits();
    }

    // Host broadcasts authoritative compact monster/Boss/time/delta-building snapshot (~15 Hz!)
    this.hostMobSyncTimer = (this.hostMobSyncTimer || 0) + dt;
    if (this.hostMobSyncTimer >= 0.066 && this.net.connected && this.net.isHost) {
      this.hostMobSyncTimer = 0;
      this._broadcastHostMonsters(false);
    }

    // Flush batched particle, ring, beam, slash & projectile VFX (~16 Hz, droppable on backpressure!)
    this.vfxSyncTimer = (this.vfxSyncTimer || 0) + dt;
    if (this.vfxSyncTimer >= 0.06 && this.net.connected && this._outgoingVfx.length > 0) {
      this.vfxSyncTimer = 0;
      const batch = this._outgoingVfx.splice(0, 32);
      this.net.send({ type: 'net_vfx', items: batch }, true);
    }
  }

  _queueNetVfx(item) {
    if (!this.net?.connected) return;
    // Coalesce adjacent same-color particle bursts within 48px to slash team-fight VFX packets!
    if (item.k === 'p') {
      for (let i = this._outgoingVfx.length - 1; i >= Math.max(0, this._outgoingVfx.length - 12); i--) {
        const prev = this._outgoingVfx[i];
        if (prev.k === 'p' && prev.c === item.c) {
          const dx = prev.x - item.x, dy = prev.y - item.y;
          if (dx * dx + dy * dy <= 48 * 48) {
            prev.n = Math.min(16, (prev.n || 6) + Math.ceil((item.n || 6) * 0.5));
            return;
          }
        }
      }
    }
    if (this._outgoingVfx.length < 96) {
      this._outgoingVfx.push(item);
    }
  }

  _queueClientHit(monsterId, dmg, emMap = null, extraFx = null) {
    if (!this.net?.connected || this.net.isHost) return;
    const rd = Math.round(dmg * 10) / 10;
    // Merge multiple hits on the same monster within the same 25ms batch window!
    for (let i = this._outgoingClientHits.length - 1; i >= 0; i--) {
      const h = this._outgoingClientHits[i];
      if (h[0] === monsterId) {
        h[1] = Math.round((h[1] + rd) * 10) / 10;
        if (emMap) {
          if (!h[2]) h[2] = { ...emMap };
          else {
            for (const [ek, ev] of Object.entries(emMap)) {
              h[2][ek] = (h[2][ek] || 0) + ev;
            }
          }
        }
        if (extraFx && !h[3]) h[3] = extraFx;
        return;
      }
    }
    this._outgoingClientHits.push(extraFx ? [monsterId, rd, emMap || null, extraFx] : [monsterId, rd, emMap || null]);
  }

  _flushOutgoingClientHits() {
    if (!this.net?.connected || this.net.isHost || this._outgoingClientHits.length === 0) return;
    const hits = this._outgoingClientHits.splice(0, 60);
    this.net.send({ type: 'client_hits_batch', hits }, false);
  }

  _broadcastHostMonsters(forceFull = false) {
    if (!this.net?.connected || !this.net?.isHost) return;
    this._hostSyncSeq = (this._hostSyncSeq || 0) + 1;
    const sendFullMeta = forceFull || (this._hostSyncSeq % 15 === 1);

    const alive = this.monsters.filter(m => !m.dead);
    // Prioritize Bosses first so they are NEVER truncated by the 85-mob snapshot cap!
    const bosses = alive.filter(m => m.isBoss);
    const regulars = alive.filter(m => !m.isBoss);
    const ordered = [...bosses, ...regulars].slice(0, 85);
    const invDt = 15; // 15 Hz velocity estimate
    // Compact array tuple: [id, defId, x, y, hp, maxHp, windup, flags, vx, vy] (~55% smaller JSON!)
    const mobList = ordered.map(m => {
      const rx = Math.round(m.x);
      const ry = Math.round(m.y);
      const vx = m._prevNetX !== undefined ? Math.max(-450, Math.min(450, Math.round((rx - m._prevNetX) * invDt))) : 0;
      const vy = m._prevNetY !== undefined ? Math.max(-450, Math.min(450, Math.round((ry - m._prevNetY) * invDt))) : 0;
      m._prevNetX = rx;
      m._prevNetY = ry;
      const flags = (m.bossEnraged ? 1 : 0) | (m.isFinalWaveBoss ? 2 : 0);
      return [
        m.id, m.defId, rx, ry,
        Math.round(m.hp * 10) / 10, m.maxHp,
        Math.round((m.specialWindup || 0) * 100) / 100,
        flags, vx, vy
      ];
    });

    const payload = {
      type: 'host_monsters_sync',
      elapsedSec: Math.round(this.elapsedSec * 10) / 10,
      kills: this.runKills,
      gold: this.runGoldEarned,
      mobs: mobList
    };

    // Delta-send resources only when changed (or every 1s safety resync)
    const resSig = Object.values(this.sharedResources).join(',');
    if (sendFullMeta || resSig !== this._lastResSig) {
      this._lastResSig = resSig;
      payload.res = this.sharedResources;
    }

    // Delta-send buildings only when count/HP/bossHits changed (or every 1s safety resync)
    let bldSig = '';
    for (let i = 0; i < this.buildings.length; i++) {
      const b = this.buildings[i];
      if (b.hp > 0) bldSig += `${b.id}:${Math.round(b.hp)}:${b.bossHitsLeft || 0}|`;
    }
    if (sendFullMeta || bldSig !== this._lastBldSig) {
      this._lastBldSig = bldSig;
      payload.blds = this.buildings.filter(b => b.hp > 0).map(b => ({
        id: b.id, type: b.type, tx: b.tx, ty: b.ty,
        x: Math.round(b.x), y: Math.round(b.y),
        hp: Math.round(b.hp), maxHp: Math.round(b.maxHp || b.hp),
        bh: b.bossHitsLeft || 0, mbh: b.maxBossHits || 0,
        ownerId: b.ownerId || ''
      }));
    }

    this.net.send(payload, !forceFull);
  }

  _broadcastLocalPlayerState(force = true) {
    const lp = this.localPlayer;
    if (!lp || !this.net.connected) return;
    this._stateTickCount = (this._stateTickCount || 0) + 1;

    const rx = Math.round(lp.x), ry = Math.round(lp.y);
    const vx = Math.round(lp.moveVx || 0), vy = Math.round(lp.moveVy || 0);
    const aim = Math.round(this.getAimAngle(lp) * 100) / 100;
    const rhp = Math.round(lp.hp);
    const cageR = lp.cageExpanding ? Math.round(lp.cageRadius || 0) : 0;
    const atkA = (lp.atkAnimTimer || 0) > 0 ? 1 : 0;
    const stateSig = `${rx},${ry},${vx},${vy},${aim},${rhp},${lp.maxHp},${Math.round(lp.extraHealth || 0)},${lp.downed ? 1 : 0},${lp.activeMainIdx || 0},${lp.activeOffhandIdx || 0},${cageR},${atkA},${lp.ultimateId || ''},${lp.shieldGuardTimer > 0 ? 1 : 0},${lp.bladedShieldElement || ''}`;

    // Skip redundant packets when standing still & unchanged (drops idle rate from 30Hz to 5Hz!)
    if (!force && stateSig === this._lastPlayerNetSig && (this._idlePlayerSyncTimer || 0) < 0.2) {
      return;
    }
    this._lastPlayerNetSig = stateSig;
    this._idlePlayerSyncTimer = 0;

    // Only stringify loadout every 5 ticks or when forced
    let sendLoadout = force;
    if (!sendLoadout && (this._stateTickCount % 5 === 0)) {
      const loKey = JSON.stringify(lp.loadout);
      if (loKey !== this._lastSentLoadoutKey || (this._stateTickCount % 30 === 0)) {
        this._lastSentLoadoutKey = loKey;
        sendLoadout = true;
      }
    } else if (force) {
      this._lastSentLoadoutKey = JSON.stringify(lp.loadout);
    }

    const payload = {
      type: 'player_state',
      name: lp.name,
      colorIdx: lp.colorIdx,
      ultId: lp.ultimateId || 'ult_rampage',
      x: rx, y: ry, vx, vy, aim,
      hp: rhp, maxHp: lp.maxHp,
      extraHealth: Math.round(lp.extraHealth || 0),
      downed: Boolean(lp.downed), facing: lp.facing,
      walkAnim: Math.round(lp.walkAnim * 10) / 10,
      atkA,
      shieldGuard: Math.round((lp.shieldGuardTimer || 0) * 100) / 100,
      bladedElem: lp.bladedShieldElement || 'fire',
      activeMainIdx: lp.activeMainIdx || 0,
      activeOffhandIdx: lp.activeOffhandIdx || 0,
      cageR
    };
    if (sendLoadout) payload.loadout = lp.loadout;
    this.net.send(payload, !force);
  }

  _updateSinglePlayer(p, dt) {
    // Tick 16-frame character idle & attack timers for every hero!
    p.idleAnim = (p.idleAnim || 0) + dt * 5.0;
    if ((p.atkAnimTimer || 0) > 0) p.atkAnimTimer = Math.max(0, p.atkAnimTimer - dt);

    // Remote peer: NEVER run local recomputePlayer HP scaling or local DoTs on them!
    // Their HP, MaxHP, Downed state & position come 100% authoritatively from their own client's player_state!
    if (p.isRemote) {
      const spdSq = (p.remoteVx || 0) * (p.remoteVx || 0) + (p.remoteVy || 0) * (p.remoteVy || 0);
      p.isMovingNow = spdSq > 225;
      if (p.isMovingNow) p.walkAnim = (p.walkAnim || 0) + dt * 12;
      if (p.downed) {
        const rescuer = this.players.find(other => !other.isRemote && !other.downed && Math.hypot(other.x - p.x, other.y - p.y) <= 90);
        if (rescuer || (p.reviveProgress || 0) >= 10) {
          if (rescuer) p.reviveProgress = (p.reviveProgress || 0) + dt * 2.5;
          if (p.reviveProgress >= 10) {
            p.reviveProgress = 0;
            if (this.net?.connected) {
              this.net.send({ type: 'revive_player', targetId: p.id, by: rescuer?.name || this.localPlayer?.name || '隊友' });
            }
          }
        }
      }
      if (p.targetX !== undefined && p.targetY !== undefined) {
        p.targetX += (p.remoteVx || 0) * dt;
        p.targetY += (p.remoteVy || 0) * dt;
        const distJump = Math.hypot(p.targetX - p.x, p.targetY - p.y);
        if (distJump > 260) {
          p.x = p.targetX; p.y = p.targetY;
        } else {
          const alpha = Math.min(1, dt * 24);
          p.x += (p.targetX - p.x) * alpha;
          p.y += (p.targetY - p.y) * alpha;
        }
      }
      return;
    }

    this.recomputePlayer(p);
    const st = p.computed;

    if (p.downed) {
      // Allies within 90px rescue downed teammate
      const rescuer = this.players.find(other => !other.downed && Math.hypot(other.x - p.x, other.y - p.y) <= 90);
      if (rescuer || (p.reviveProgress || 0) >= 10) {
        if (rescuer) p.reviveProgress = (p.reviveProgress || 0) + dt * 2.5;
        if (p.reviveProgress >= 10) {
          p.downed = false;
          p.reviveProgress = 0;
          p.hp = Math.round(p.maxHp * 0.5);
          this.spawnFloatingText(p.x, p.y - 40, `${p.name} 已復甦!`, '#68D391', true);
          if (p.isRemote && this.net?.connected) {
            this.net.send({ type: 'revive_player', targetId: p.id, by: rescuer?.name || this.localPlayer?.name || '隊友' });
          } else if (p === this.localPlayer && this.net?.connected) {
            this._broadcastLocalPlayerState();
          }
        }
      }
      return;
    }

    // Cooldowns & CombatTimer
    if (p.combatTimer > 0) p.combatTimer = Math.max(0, p.combatTimer - dt);
    if (p.atkCd > 0) p.atkCd = Math.max(0, p.atkCd - dt);
    if (p.subSkillCd > 0) p.subSkillCd = Math.max(0, p.subSkillCd - dt);
    if (p.skillECd > 0) p.skillECd = Math.max(0, p.skillECd - dt);
    if (p.doubleECd > 0) p.doubleECd = Math.max(0, p.doubleECd - dt);
    if (p.dashCd > 0) p.dashCd = Math.max(0, p.dashCd - dt);

    // Cagebirds Double-E Hold ("If I Had Never Soared"): 1000 Mana/s, expands up to 30 blocks!
    // Applies Freeze + Clipped Wings effect to ALL enemies in area & deals 5 base DMG (plus 3.5x detonation if already marked)!
    if (p.cageExpanding) {
      if (st.mainWpn.id !== 'cagebirds' || !this.keys.has(this.meta.keybinds.skillE) || p.mana < 1000 * st.manaCostMult * dt) {
        p.cageExpanding = false;
        p.cageRadius = 0;
        p.doubleECd = 3.0;
      } else {
        p.mana -= 1000 * st.manaCostMult * dt;
        p.cageRadius = Math.min(30 * BLOCK, (p.cageRadius || 64) + 10 * BLOCK * dt);
        const wandScale = (1 + st.wandStr / 100) * st.magicDmgMult * st.dmgFinalMult;
        const baseAreaDmg = 5.0 * wandScale;
        const detonateDmg = 5.0 * 3.5 * wandScale;
        for (const m of this.getMonstersInRadius(p.x, p.y, p.cageRadius)) {
          if (p.cageHitIds.has(m.id)) continue;
          p.cageHitIds.add(m.id);
          const hadClipped = (m.effects.clipped_wings || 0) > 0;
          if (hadClipped) {
            m.effects.clipped_wings = 0;
            m.effects.clipped_wings_stacks = 0;
            this.applyPlayerAttackToMonster(p, m, detonateDmg + baseAreaDmg, { water: 10.0 }, 0.4, 'cage_clip');
            if (!m.dead) {
              m.effects.freeze = Math.max(m.effects.freeze || 0, bossDebuffDur(m, 5.0));
              applyCagebirdsClippedWings(m, this);
            }
            this.spawnFloatingText(m.x, m.y - 36, '🕊️ 牢籠折翼引爆 (3.5x + 折翼)!', '#36D6FF', true);
          } else {
            this.applyPlayerAttackToMonster(p, m, baseAreaDmg, { water: 10.0 }, 0.35, 'cage_clip');
            if (!m.dead) {
              m.effects.freeze = Math.max(m.effects.freeze || 0, bossDebuffDur(m, 5.0));
              applyCagebirdsClippedWings(m, this);
            }
          }
        }
        if (p.cageRadius >= 30 * BLOCK) {
          p.cageExpanding = false;
          p.cageRadius = 0;
          p.doubleECd = 3.0;
        }
      }
    }
    if (p.shieldBlockCd > 0) p.shieldBlockCd = Math.max(0, p.shieldBlockCd - dt);
    if (p.shieldGuardTimer > 0) p.shieldGuardTimer = Math.max(0, p.shieldGuardTimer - dt);
    if (p.parryWindowTimer > 0) p.parryWindowTimer = Math.max(0, p.parryWindowTimer - dt);

    for (const sk of Object.keys(p.spellCds)) {
      if (p.spellCds[sk] > 0) p.spellCds[sk] = Math.max(0, p.spellCds[sk] - dt);
    }
    const allGadgetObjs = [
      ...(p.tacticalSlots || []).filter(s => s && s.kind === 'gadget'),
      ...(p.backpack?.gadgets || [])
    ];
    for (const g of allGadgetObjs) {
      const gDef = GADGET_MAP[g.id];
      if (gDef && g.charges < g.maxCharges) {
        g.cdTimer -= dt;
        if (g.cdTimer <= 0) {
          g.charges += 1;
          g.cdTimer = g.charges < g.maxCharges ? gDef.cd : 0;
        }
      }
    }

    tickEntityElementEffects(p, dt, this);

    // Jurisdiction of Selene Passive: Crescent freezes monsters within 4-block diameter (130px)
    if (st.mainWpn.id === 'jurisdiction_of_selene') {
      p._seleneAcc = (p._seleneAcc || 0) + dt;
      if (p._seleneAcc >= 2.0) {
        p._seleneAcc = 0;
        for (const m of this.getMonstersInRadius(p.x, p.y, 130)) {
          m.effects.freeze = Math.max(m.effects.freeze || 0, 2.5);
        }
      }
    }

    // Staff of Inferno Orbiting Fireballs contact damage
    if ((p.orbitFireballs || 0) > 0) {
      p._orbitAng = (p._orbitAng || 0) + dt * 4.2;
      p._orbitHitAcc = (p._orbitHitAcc || 0) + dt;
      if (p._orbitHitAcc >= 0.4) {
        p._orbitHitAcc = 0;
        for (const m of this.getMonstersInRadius(p.x, p.y, 92)) {
          this.applyPlayerAttackToMonster(p, m, 3.5 * (1 + st.wandStr / 100) * st.magicDmgMult, { fire: 2.5 }, 0.3);
        }
      }
    }

    // Command Flag / Battle Flag periodic team heal
    const perks = new Set(p.loadout.perks);
    if ((perks.has('battle_flag') || perks.has('command_flag')) && p.flagMode === 2) {
      p._flagHealAcc = (p._flagHealAcc || 0) + dt;
      if (p._flagHealAcc >= 3.0) {
        p._flagHealAcc = 0;
        for (const ally of this.players) {
          if (!ally.downed && Math.hypot(ally.x - p.x, ally.y - p.y) <= 500) {
            this.healPlayer(ally, 6, true);
          }
        }
      }
    }

    // Out-of-Combat Natural Health Regeneration (Devas §4.1: CombatTimer == 0 & Stamina >= 4000)
    if (p.combatTimer <= 0 && p.stamina >= 4000 && st.recovery > 0 && p.hp < p.maxHp) {
      const pctPerSec = Math.max(0, 20 - 400000 / (st.recovery + 20000));
      p.hp = Math.min(p.maxHp, p.hp + (p.maxHp * (pctPerSec / 100)) * dt * st.healRate);
    }

    // AI Companion Logic
    if (p.isAi) {
      this._updateAiCompanion(p, dt);
      return;
    }

    // Local Player Movement (WASD / Arrow Keys)
    let mx = 0, my = 0;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) my -= 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) my += 1;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) mx -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) mx += 1;

    const moving = mx !== 0 || my !== 0;
    p.isMovingNow = moving;
    if (moving) {
      const len = Math.hypot(mx, my);
      mx /= len; my /= len;
      p.moveVx = mx * st.speedPx;
      p.moveVy = my * st.speedPx;
      if (mx !== 0) p.facing = mx > 0 ? 1 : -1;
      p.walkAnim += dt * 13;
      const nx = Math.max(48, Math.min(WORLD_PX - 48, p.x + mx * st.speedPx * dt));
      const ny = Math.max(48, Math.min(WORLD_PX - 48, p.y + my * st.speedPx * dt));
      // Light obstacle slide around resource nodes
      const resHit = this.world.resources.find(r => r.hp > 0 && Math.hypot(r.x - nx, r.y - ny) < 34);
      if (!resHit) {
        p.x = nx; p.y = ny;
      } else {
        if (!this.world.resources.some(r => r.hp > 0 && Math.hypot(r.x - nx, r.y - p.y) < 34)) p.x = nx;
        if (!this.world.resources.some(r => r.hp > 0 && Math.hypot(r.x - p.x, r.y - ny) < 34)) p.y = ny;
      }

      // Over-cap Mana Decay on movement (Devas §4.1)
      if (p.mana > p.baseMana) {
        const drain = Math.min(p.mana - p.baseMana, 120 * dt);
        p.mana -= drain;
        p.stamina = Math.min(p.maxStamina, p.stamina + drain * 0.6);
      }
    } else {
      p.moveVx = 0;
      p.moveVy = 0;
    }

    // Stamina Regeneration (Devas §4.1: x2 standing still, x2 out of combat, x1.5 walking)
    const actMult = (moving ? 1.35 : 2.0) * (p.combatTimer <= 0 ? 1.6 : 1.0);
    p.stamina = Math.min(p.maxStamina, p.stamina + 820 * st.staminaRegenMult * actMult * dt);

    // Mana Auto-Recharge up to BaseMana & Brute-Force Mana Charging ([ShiftLeft])
    if (p.mana < p.baseMana && p.stamina > 300) {
      const gain = p.baseMana * 0.15 * st.manaRegenMult * dt;
      p.mana = Math.min(p.baseMana, p.mana + gain);
      p.stamina = Math.max(0, p.stamina - 180 * dt);
    } else if (this.keys.has(this.meta.keybinds.manaCharge) && p.stamina > 800 && p.mana < p.maxMana) {
      p.mana = Math.min(p.maxMana, p.mana + 1800 * st.manaRegenMult * dt);
      p.stamina = Math.max(0, p.stamina - 1300 * dt);
    }

    // Continuous Attack / Default Auto-Attack / Bow Auto-Charge!
    const aim = this.getAimAngle(p);
    const hasEnemyInBowRange = Boolean(this.getNearestMonster(p.x, p.y, (st.mainWpn.stats?.range || 700) + st.extraRange + 80));
    const hasEnemyInWandRange = Boolean(this.getNearestMonster(p.x, p.y, (st.mainWpn.stats?.range || 520) + st.extraRange + 40));
    const hasTargetNearMelee = Boolean(
      this.getNearestMonster(p.x, p.y, (st.meleeSwingRange || ((st.mainWpn.stats?.range || 104) + (st.extraMeleeRange || 0))) + 180) ||
      this.world.resources.some(r => r.hp > 0 && Math.hypot(r.x - p.x, r.y - p.y) <= 160)
    );

    if (st.mainWpn.category === 'bow') {
      const reqLoad = getEffectiveBowLoadTime(p);
      const targetCharge = st.mainWpn.id === 'nightmare'
        ? Math.max(reqLoad, 1.5 * BOW_LT_FACTOR + 0.01)
        : reqLoad;
      if (this.mouseDownL || this.mouseDownR) {
        p.bowCharge += dt;
        p.stamina = Math.max(0, p.stamina - 220 * dt);
      } else if (this.autoAttack && (hasEnemyInBowRange || p.bowCharge > 0.02) && p.atkCd <= 0) {
        p.bowCharge += dt;
        p.stamina = Math.max(0, p.stamina - 160 * dt);
        if (p.bowCharge >= targetCharge) {
          fireBowShot(p, aim, p.bowCharge, this, false);
          p.bowCharge = 0;
        }
      }
    } else if (st.mainWpn.id === 'kazeyaiba') {
      const kazReqLoad = Math.max(0.08, 2.0 * (st.loadTimeMult || 1) * BOW_LT_FACTOR);
      const hasEnemyInKazBowRange = Boolean(this.getNearestMonster(p.x, p.y, 17 * BLOCK + (st.extraRange || 0) + 80));
      // Kazeyaiba Auto-Attack uses BOTH Left-Click (melee slash) and Right-Click (bow laser) at the same time!
      if ((this.mouseDownL || (this.autoAttack && (hasTargetNearMelee || p.stamina > p.maxStamina * 0.4))) && p.atkCd <= 0) {
        performPrimaryAttack(p, aim, this);
      }
      if (this.mouseDownR) {
        p.bowCharge += dt;
        p.stamina = Math.max(0, p.stamina - 220 * dt);
      } else if (this.autoAttack && (hasEnemyInKazBowRange || p.bowCharge > 0.02)) {
        p.bowCharge += dt;
        p.stamina = Math.max(0, p.stamina - 160 * dt);
        if (p.bowCharge >= kazReqLoad) {
          fireBowShot(p, aim, p.bowCharge, this, true);
          p.bowCharge = 0;
        }
      }
    } else if (st.mainWpn.category === 'wand' && st.mainWpn.subtype !== 'hive') {
      const wantHeal = st.mainWpn.subtype === 'healing_wand' && p.hp < p.maxHp * 0.95;
      if ((this.mouseDownL || (this.autoAttack && (hasEnemyInWandRange || wantHeal))) && p.atkCd <= 0) {
        performPrimaryAttack(p, aim, this);
      }
      if (this.mouseDownR && p.subSkillCd <= 0) {
        performRightClickSkill(p, aim, this);
      }
    } else {
      if ((this.mouseDownL || (this.autoAttack && (hasTargetNearMelee || p.stamina > p.maxStamina * 0.45))) && p.atkCd <= 0) {
        performPrimaryAttack(p, aim, this);
      }
      if (this.mouseDownR && p.subSkillCd <= 0) {
        performRightClickSkill(p, aim, this);
      }
    }
  }

  _updateAiCompanion(bot, dt) {
    const leader = this.localPlayer;
    const distLeader = Math.hypot(leader.x - bot.x, leader.y - bot.y);
    const nearestMob = this.getNearestMonster(bot.x, bot.y, 380);

    bot.isMovingNow = false;
    if (distLeader > 260) {
      const a = Math.atan2(leader.y - bot.y, leader.x - bot.x);
      const dx = Math.cos(a) * bot.computed.speedPx * dt;
      bot.x += dx;
      bot.y += Math.sin(a) * bot.computed.speedPx * dt;
      if (Math.abs(dx) > 0.1) bot.facing = dx > 0 ? 1 : -1;
      bot.walkAnim += dt * 12;
      bot.isMovingNow = true;
    } else if (nearestMob) {
      const dMob = Math.hypot(nearestMob.x - bot.x, nearestMob.y - bot.y);
      const a = Math.atan2(nearestMob.y - bot.y, nearestMob.x - bot.x);
      if (Math.abs(Math.cos(a)) > 0.1) bot.facing = Math.cos(a) > 0 ? 1 : -1;
      const wantDist = bot.computed.mainWpn.category === 'melee' ? 75 : 220;
      if (dMob > wantDist) {
        bot.x += Math.cos(a) * bot.computed.speedPx * 0.85 * dt;
        bot.y += Math.sin(a) * bot.computed.speedPx * 0.85 * dt;
        bot.walkAnim += dt * 11;
        bot.isMovingNow = true;
      }
      if (bot.atkCd <= 0) {
        if (bot.computed.mainWpn.category === 'bow') {
          fireBowShot(bot, a, 1.1, this);
        } else {
          performPrimaryAttack(bot, a, this);
        }
      }
      // AI Perfect Parry when monster flashes!
      if (bot.computed.holdingShield && nearestMob.specialWindup > 0 && dMob < 135) {
        triggerShieldBlockKey(bot, this);
      }
    }
    bot.stamina = Math.min(bot.maxStamina, bot.stamina + 900 * dt);
    bot.mana = Math.min(bot.maxMana, bot.mana + 550 * MANA_REGEN_MULT * dt);
  }

  _performDash(p) {
    if (p.dashCd > 0) return;
    p.dashCd = 2.4;
    let dx = 0, dy = 0;
    if (this.keys.has('KeyW') || this.keys.has('ArrowUp')) dy -= 1;
    if (this.keys.has('KeyS') || this.keys.has('ArrowDown')) dy += 1;
    if (this.keys.has('KeyA') || this.keys.has('ArrowLeft')) dx -= 1;
    if (this.keys.has('KeyD') || this.keys.has('ArrowRight')) dx += 1;

    let ang = this.getAimAngle(p);
    if (dx !== 0 || dy !== 0) ang = Math.atan2(dy, dx);

    const dist = p.effects.ult_rampage > 0 ? 235 : 165;
    const sx = p.x, sy = p.y;
    for (let i = 1; i <= 3; i++) {
      this.spawnAfterimage(p, sx + Math.cos(ang) * (dist * i / 4), sy + Math.sin(ang) * (dist * i / 4));
    }
    p.x = Math.max(48, Math.min(WORLD_PX - 48, sx + Math.cos(ang) * dist));
    p.y = Math.max(48, Math.min(WORLD_PX - 48, sy + Math.sin(ang) * dist));
    p.effects.parry_invuln = Math.max(p.effects.parry_invuln || 0, 0.25);
  }

  getAimAngle(p) {
    if (this.autoAim) {
      const nearest = this.getNearestMonster(p.x, p.y, 560);
      if (nearest) return Math.atan2(nearest.y - p.y, nearest.x - p.x);
    }
    const camX = p.x - this.canvas.width / 2;
    const camY = p.y - this.canvas.height / 2;
    return Math.atan2((this.mouseY + camY) - p.y, (this.mouseX + camX) - p.x);
  }

  screenToTile(sx, sy) {
    const p = this.localPlayer;
    const wx = sx + (p.x - this.canvas.width / 2);
    const wy = sy + (p.y - this.canvas.height / 2);
    return {
      tx: Math.floor(wx / TILE_SIZE),
      ty: Math.floor(wy / TILE_SIZE),
      wx, wy
    };
  }

  spawnProjectile(opts) {
    const isVisualOnly = Boolean(opts.visualOnly);
    const pr = {
      id: this.nextProjId++,
      x: opts.x, y: opts.y,
      startX: opts.x, startY: opts.y,
      vx: opts.vx, vy: opts.vy,
      dmg: opts.dmg || 4,
      em: opts.em || null,
      color: opts.color || '#FFF',
      radius: opts.radius || 6,
      waveHalfWidth: opts.waveHalfWidth || 0,
      angle: opts.angle ?? Math.atan2(opts.vy || 0, opts.vx || 1),
      pierce: opts.pierce || 1,
      maxDist: opts.maxDist || 480,
      fromTeam: opts.fromTeam !== false,
      ownerPlayer: opts.ownerPlayer || null,
      sourceMonster: opts.sourceMonster || null,
      isSpecialFlash: Boolean(opts.isSpecialFlash),
      bonusHpPctScale: Boolean(opts.bonusHpPctScale),
      isWaltzEcho: Boolean(opts.isWaltzEcho),
      isCagebirdsBlade: Boolean(opts.isCagebirdsBlade),
      leavesInfernoEmber: Boolean(opts.leavesInfernoEmber),
      virtuosoMode: opts.virtuosoMode ?? null,
      breaksResources: Boolean(opts.breaksResources),
      visualOnly: isVisualOnly,
      hitIds: new Set()
    };
    this.projectiles.push(pr);

    // Sync local player shots & Host monster/Boss projectiles to all teammates!
    if (!isVisualOnly && this.net?.connected) {
      const shouldSync = (pr.fromTeam && (!pr.ownerPlayer || pr.ownerPlayer === this.localPlayer)) ||
                         (!pr.fromTeam && this.net.isHost);
      if (shouldSync) {
        this._queueNetVfx({
          k: 'pr',
          x: Math.round(pr.x), y: Math.round(pr.y),
          vx: Math.round(pr.vx), vy: Math.round(pr.vy),
          c: pr.color, r: Math.round(pr.radius), md: Math.round(pr.maxDist),
          whw: Math.round(pr.waveHalfWidth), ang: Math.round(pr.angle * 100) / 100,
          sf: pr.isSpecialFlash ? 1 : 0, wz: pr.isWaltzEcho ? 1 : 0, ft: pr.fromTeam ? 1 : 0
        });
      }
    }
  }

  _spawnInfernoEmber(ownerPlayer, x, y) {
    if (!ownerPlayer) return;
    const mine = this.infernoEmbers.filter(e => e.ownerId === ownerPlayer.id);
    if (mine.length >= 6) {
      const oldest = mine[0];
      const idx = this.infernoEmbers.indexOf(oldest);
      if (idx >= 0) this.infernoEmbers.splice(idx, 1);
    }
    this.infernoEmbers.push({ ownerId: ownerPlayer.id, x, y, life: 12.0 });
  }

  _updateProjectilesAndSummons(dt) {
    for (const pr of this.projectiles) {
      pr.x += pr.vx * dt;
      pr.y += pr.vy * dt;
      if (Math.hypot(pr.x - pr.startX, pr.y - pr.startY) >= pr.maxDist) {
        if (!pr.visualOnly && pr.leavesInfernoEmber) this._spawnInfernoEmber(pr.ownerPlayer, pr.x, pr.y);
        pr.dead = true;
        continue;
      }
      if (pr.visualOnly) continue;

      if (pr.fromTeam) {
        const hitWaveCheck = (tx, ty, targetRadius) => {
          if (pr.waveHalfWidth > 0) {
            const dx = tx - pr.x;
            const dy = ty - pr.y;
            const c = Math.cos(pr.angle);
            const s = Math.sin(pr.angle);
            const along = dx * c + dy * s;
            const perp = -dx * s + dy * c;
            return Math.abs(along) <= targetRadius + 24 && Math.abs(perp) <= targetRadius + pr.waveHalfWidth;
          }
          return Math.hypot(tx - pr.x, ty - pr.y) <= targetRadius + pr.radius;
        };

        // Optional resource harvesting with arrows/beams/waves
        if (pr.breaksResources) {
          for (const res of this.world.resources) {
            if (res.hp > 0 && hitWaveCheck(res.x, res.y, 20)) {
              this.damageResourceNode(res, pr.dmg, pr.ownerPlayer);
              if (!pr.isWaltzEcho) {
                pr.pierce -= 1;
                if (pr.pierce <= 0) { pr.dead = true; break; }
              }
            }
          }
          if (pr.dead) continue;
        }

        for (const m of this.monsters) {
          if (m.dead || pr.hitIds.has(m.id)) continue;
          if (hitWaveCheck(m.x, m.y, m.radius)) {
            pr.hitIds.add(m.id);
            let finalRaw = pr.dmg;
            if (pr.bonusHpPctScale) {
              finalRaw *= (1 + Math.min(2.0, m.maxHp / 100));
            }
            if (pr.isWaltzEcho && (m.effects.waltz_curse_stacks || 0) > 0) {
              finalRaw += m.effects.waltz_curse_stacks * 4.0 * MAGIC_DMG_MULT;
            }
            this.applyPlayerAttackToMonster(pr.ownerPlayer || this.localPlayer, m, finalRaw, pr.em, 0.5);

            // Cagebirds Normal Attack (Flutter): extra 10x10 block blast (half-width = 5.0 * BLOCK = 320px) applying same DMG & EM/Clipped Wings to all enemies in range!
            if (pr.isCagebirdsBlade) {
              const half10x10 = 5.0 * BLOCK;
              this.createExplosionRing(m.x, m.y, half10x10, '#36D6FF');
              this.spawnBurstParticles(m.x, m.y, '#36D6FF', 16);
              for (const sub of this.monsters) {
                if (sub.dead) continue;
                if (Math.abs(sub.x - m.x) <= half10x10 + sub.radius && Math.abs(sub.y - m.y) <= half10x10 + sub.radius) {
                  this.applyPlayerAttackToMonster(pr.ownerPlayer || this.localPlayer, sub, finalRaw, pr.em, 0.25);
                }
              }
            }

            // Virtuoso musical AoE effects (Lore exact: Nocturne 4-block -5% SPD 3s, Aria 5-block bounce, Requiem 3-block 100% slow 3s + 1s Blindness)
            if (pr.virtuosoMode !== null) {
              if (pr.virtuosoMode === 0) {
                for (const sub of this.getMonstersInRadius(pr.x, pr.y, 4 * BLOCK)) sub.effects.nocturne_slow = bossDebuffDur(sub, 3.0);
              } else if (pr.virtuosoMode === 1) {
                this.createExplosionRing(pr.x, pr.y, 5 * BLOCK, '#55FF66');
                for (const sub of this.getMonstersInRadius(pr.x, pr.y, 5 * BLOCK)) {
                  const a = Math.atan2(sub.y - pr.y, sub.x - pr.x);
                  sub.vx += Math.cos(a) * 480; sub.vy += Math.sin(a) * 480;
                }
              } else if (pr.virtuosoMode === 2) {
                this.createExplosionRing(pr.x, pr.y, 3 * BLOCK, '#FFAA00');
                for (const sub of this.getMonstersInRadius(pr.x, pr.y, 3 * BLOCK)) {
                  sub.effects.requiem_root = bossDebuffDur(sub, 3.0);
                  sub.effects.blindness = bossDebuffDur(sub, 1.0);
                }
              }
            }

            pr.pierce -= 1;
            if (pr.pierce <= 0) {
              if (pr.leavesInfernoEmber) this._spawnInfernoEmber(pr.ownerPlayer, pr.x, pr.y);
              pr.dead = true;
              break;
            }
          }
        }
      } else {
        // Enemy projectile hitting buildings or players (Boss bullets destroy regular buildings in 1 hit; Bedrock Wall takes 5 hits!)
        const isBossBullet = Boolean(pr.sourceMonster?.isBoss);
        for (const b of this.buildings) {
          if (b.hp <= 0) continue;
          if ((isBossBullet || b.solid) && Math.hypot(b.x - pr.x, b.y - pr.y) <= (isBossBullet ? 32 + pr.radius : 28)) {
            if (isBossBullet) {
              applyBossBuildingHit(b, this, '💥 首領彈幕摧毀建築!');
            } else {
              b.hp -= pr.dmg * 0.7;
              b.flashTimer = 0.1;
            }
            pr.dead = true;
            break;
          }
        }
        if (pr.dead) continue;

        for (const p of this.players) {
          if (p.downed) continue;
          if (Math.hypot(p.x - pr.x, p.y - pr.y) <= 22 + pr.radius) {
            this.damagePlayerFromMonster(p, pr.sourceMonster, pr.dmg, pr.isSpecialFlash, pr.em);
            pr.dead = true;
            break;
          }
        }
      }
    }
    this.projectiles = this.projectiles.filter(p => !p.dead);

    // Hive Bees summons
    for (const s of this.summons) {
      s.life -= dt;
      s.atkCd -= dt;
      const target = this.getNearestMonster(s.x, s.y, 380);
      if (target) {
        const a = Math.atan2(target.y - s.y, target.x - s.x);
        s.x += Math.cos(a) * 260 * dt;
        s.y += Math.sin(a) * 260 * dt;
        if (Math.hypot(target.x - s.x, target.y - s.y) <= 32 && s.atkCd <= 0) {
          s.atkCd = 0.75;
          this.applyPlayerAttackToMonster(s.ownerPlayer || this.localPlayer, target, 3.2, { earth: 3.0 }, 0.2);
          s.life = Math.min(s.life, 5.0);
        }
      } else if (s.ownerPlayer) {
        s.x += (s.ownerPlayer.x - s.x) * 2.5 * dt;
        s.y += (s.ownerPlayer.y - s.y) * 2.5 * dt;
      }
    }
    this.summons = this.summons.filter(s => s.life > 0);

    // Deployable Traps (Zero Friendly Fire!)
    for (const tr of this.traps) {
      tr.life -= dt;
      const hitMob = this.monsters.find(m => !m.dead && Math.hypot(m.x - tr.x, m.y - tr.y) <= 58);
      if (hitMob) {
        tr.life = 0;
        if (tr.kind === 'explosive') {
          this.createExplosionRing(tr.x, tr.y, 180, '#FF4D36');
          for (const m of this.getMonstersInRadius(tr.x, tr.y, 180)) {
            const dmg = m.isBoss ? Math.min(80, m.maxHp * 0.12) : m.maxHp * 0.33;
            this.dealTrueDamage(m, dmg, this.localPlayer, '#FF4D36');
          }
        } else {
          this.createExplosionRing(tr.x, tr.y, 180, '#66FFFF');
          for (const m of this.getMonstersInRadius(tr.x, tr.y, 180)) {
            m.effects.stun = 5.0;
          }
        }
      }
    }
    this.traps = this.traps.filter(t => t.life > 0);

    for (const d of this.decoys) d.life -= dt;
    this.decoys = this.decoys.filter(d => d.life > 0);

    // Staff of Inferno Ground Embers
    for (const emb of this.infernoEmbers) emb.life -= dt;
    this.infernoEmbers = this.infernoEmbers.filter(e => e.life > 0);

    // Kazeyaiba Scorching Gales Tornadoes (6-block pull & trap for 3s)
    for (const tor of this.tornadoes) {
      tor.life -= dt;
      for (const m of this.getMonstersInRadius(tor.x, tor.y, tor.radius)) {
        m.x += (tor.x - m.x) * 3.8 * dt;
        m.y += (tor.y - m.y) * 3.8 * dt;
      }
    }
    this.tornadoes = this.tornadoes.filter(t => t.life > 0);
  }

  applyPlayerAttackToMonster(player, monster, rawPhysicalDmg, emMap, knockback = 0.6, extraFx = null) {
    if (!monster || monster.dead) return;
    if (player) player.combatTimer = 10.0;

    // Monster Defense with Chaos (-25%), Totem/Array Shred (-30%), Rose of Void (-50%)
    let mDef = monster.def || 0;
    if (monster.effects.chaos > 0) mDef *= 0.75;
    if (monster.effects.totem_shred > 0) mDef *= 0.70;
    for (const p of this.players) {
      if (!p.downed && p.loadout?.perks?.includes('rose_of_void') && Math.hypot(p.x - monster.x, p.y - monster.y) <= 768) {
        mDef *= 0.50;
        break;
      }
    }

    let finalDmg = applyHyperbolicDefense(rawPhysicalDmg, mDef);
    // Glowing vulnerability in 2D PvE (+15% extra damage taken!)
    if (monster.effects.glowing > 0) finalDmg *= 1.15;

    this.dealPhysicalDamage(monster, finalDmg, player, '#FFFFFF');

    // Batch peer attack damage to Host in multiplayer (1 packet per AoE instead of 30+ packets!)
    if (this.net.connected && !this.net.isHost && !this._applyingRemoteHit && player === this.localPlayer) {
      this._queueClientHit(monster.id, finalDmg, emMap || null, extraFx);
    }

    // Lifesteal (+ Sprout +15% Lifesteal mark!)
    const lsPct = (player?.computed?.lifesteal || 0) + (monster.effects.sprout_lifesteal > 0 ? 15 : 0);
    if (player && lsPct > 0 && !player.downed) {
      this.healPlayer(player, finalDmg * (lsPct / 100), true);
    }

    // Knockback
    if (knockback > 0 && player && !monster.isBoss) {
      const a = Math.atan2(monster.y - player.y, monster.x - player.x);
      monster.vx += Math.cos(a) * 140 * knockback;
      monster.vy += Math.sin(a) * 140 * knockback;
    }

    // Apply Elemental Mastery -> Toughness Cut -> Primary Break / Secondary Reactions!
    if (emMap && !monster.dead) {
      applyElementalMastery(monster, player, emMap, this);
    }
  }

  dealPhysicalDamage(target, amount, attacker, color = '#FFFFFF', quiet = false) {
    if (!target || target.dead) return;
    target.hp -= amount;
    target.flashTimer = 0.12;
    if (!quiet || amount >= 1.0) {
      this.spawnFloatingText(
        target.x + (Math.random() - 0.5) * 18,
        target.y - 22,
        amount >= 10 ? `${Math.round(amount)}` : `${amount.toFixed(1)}`,
        color
      );
    }
    if (target.isMonster && target.hp <= 0) {
      this.killMonster(target, attacker);
    }
  }

  dealTrueDamage(target, amount, attacker, color = '#FF9966', quiet = false) {
    if (!target || target.dead) return;
    target.hp -= amount;
    target.flashTimer = 0.14;
    if (!quiet || amount >= 1.2) {
      this.spawnFloatingText(
        target.x + (Math.random() - 0.5) * 22,
        target.y - 28,
        `✦${amount >= 10 ? Math.round(amount) : amount.toFixed(1)}`,
        color,
        amount >= 12
      );
    }
    if (target.isMonster && target.hp <= 0) {
      this.killMonster(target, attacker);
    }
  }

  damagePlayerFromMonster(player, monster, rawDmg, isSpecialFlash = false, emMap = null) {
    if (!player || player.downed) return;
    // CRITICAL Co-op Authority Rule: Never kill/down a remote player locally on the Host!
    // Forward damage to that player's own client so their real DEF/Shield/Parry/Starfall resolves it cleanly.
    if (player.isRemote) {
      if (this.net?.connected && this.net?.isHost) {
        this.net.send({
          type: 'host_damage_player',
          targetId: player.id,
          dmg: rawDmg,
          isSpecialFlash: Boolean(isSpecialFlash),
          em: emMap || null,
          isWaveSensor: Boolean(monster?.isWaveSensor),
          monsterId: monster?.id || null
        });
      }
      return;
    }
    if (player === this.localPlayer && this.pausedForModal) return;
    if (player.effects.parry_invuln > 0) return;

    const st = player.computed;
    // Pearl of Abyss aura (-25% monster damage) + Wave Sensor 1.5x DMG to Glowing players!
    let incoming = rawDmg;
    const isPlayerGlowing = Boolean((player.effects?.glowing || 0) > 0 || st.selfGlowing);
    if (monster?.isWaveSensor && isPlayerGlowing) {
      incoming *= 1.5;
      this.spawnFloatingText(player.x, player.y - 44, '👁️ 波動鎖定 1.5×!', '#FFF570', true);
    }
    for (const ally of this.players) {
      if (!ally.downed && ally.loadout?.perks?.includes('pearl_of_abyss') && Math.hypot(ally.x - player.x, ally.y - player.y) <= 768) {
        incoming *= 0.75;
        break;
      }
    }

    // Check [F] Shield Block: Normal Block (50% + 5s CD) vs Perfect Parry (100% on Flash + 0s CD)!
    if (st.holdingShield && (player.shieldGuardTimer > 0 || player.parryWindowTimer > 0)) {
      if (isSpecialFlash && player.parryWindowTimer > 0) {
        // PERFECT PARRY!
        player.shieldGuardTimer = 0;
        player.parryWindowTimer = 0;
        player.effects.parry_invuln = 0.6;
        // 0s CD!
        this.createExplosionRing(player.x, player.y, 120, '#FFD700');
        this.spawnFloatingText(player.x, player.y - 44, '⚡ 完美格擋 100%! (無冷卻)', '#FFD700', true);
        if (monster && !monster.dead) {
          monster.effects.stun = bossDebuffDur(monster, 1.5);
          this.dealTrueDamage(monster, 10 + st.def * 0.2, player, '#FFD700');
        }
        return;
      } else if (player.shieldGuardTimer > 0 && player.shieldBlockCd <= 0) {
        // NORMAL BLOCK: 50% damage reduction, then 5.0s CD!
        incoming *= 0.50;
        player.shieldGuardTimer = 0;
        player.parryWindowTimer = 0;
        player.shieldBlockCd = 5.0;
        this.spawnFloatingText(player.x, player.y - 40, '🛡 普通格擋 -50% (5s CD)', '#63B3ED', true);
      }
    }

    player.combatTimer = 10.0;
    if (player.effects.invis > 0) player.effects.invis = 0; // Invisibility Cloak breaks on hit

    let finalDmg = applyHyperbolicDefense(incoming, st.def);

    // ExtraHealth (Absorption Shield) absorbs first!
    if (player.extraHealth > 0) {
      const absorbed = Math.min(player.extraHealth, finalDmg);
      player.extraHealth -= absorbed;
      finalDmg -= absorbed;
    }

    player.hp -= finalDmg;
    this.spawnFloatingText(player.x, player.y - 26, `-${finalDmg.toFixed(1)}`, '#FC8181');

    if (emMap && !st.immuneAllDebuff) {
      applyElementalMastery(player, monster, emMap, this);
    }

    if (player.hp <= 0) {
      // Starfall Ultimate instant revival!
      if (player.effects.ult_starfall > 0) {
        player.effects.ult_starfall = 0;
        player.hp = player.maxHp;
        player.extraHealth = 25;
        this.createExplosionRing(player.x, player.y, 200, '#FFF570');
        this.spawnFloatingText(player.x, player.y - 48, '⭐ 星塵守護復活!', '#FFF570', true);
        return;
      }
      player.hp = 0;
      player.downed = true;
      player.scytheStars = 0; // Soul Scythe resets stars on death!
      player.cageExpanding = false;
      this.spawnFloatingText(player.x, player.y - 42, `${player.name} 倒地!`, '#CC1111', true);
      if (player === this.localPlayer && this.players.some(other => other !== player && !other.downed)) {
        this.ui.showToast?.('💀 你已倒地！仍有隊友存活，等待隊友靠近即可救援復活！');
      }
      if (player === this.localPlayer && this.net?.connected) {
        this._broadcastLocalPlayerState();
      }
    }
  }

  healPlayer(player, amount, quiet = false) {
    if (!player || player.downed || amount <= 0) return;
    const rate = player.computed?.healRate ?? 1.0;
    const real = amount * rate;
    if (real <= 0.05) return;
    const before = player.hp;
    player.hp = Math.min(player.maxHp, player.hp + real);
    if (!quiet && player.hp - before >= 0.8) {
      this.spawnFloatingText(player.x, player.y - 30, `+${(player.hp - before).toFixed(1)} HP`, '#68D391');
    }
  }

  gainUltimateEnergy(player, pts) {
    if (!player) return;
    const ult = ULTIMATE_MAP[player.ultimateId] || ULTIMATE_MAP.ult_rampage;
    player.ultEnergy = Math.min(ult.chargeCost, (player.ultEnergy || 0) + pts);
  }

  killMonster(m, killer) {
    if (m.dead) return;
    m.dead = true;
    this.runKills += 1;

    // +1 Ultimate Energy per monster kill (10x energy system!)
    for (const p of this.players) {
      if (!p.downed) this.gainUltimateEnergy(p, m.isBoss ? 15 : 1);
    }

    if (killer && !killer.downed) {
      // Soul Scythe 1000-stack soul counter (no HP penalty)!
      if (killer.computed?.mainWpn?.id === 'soul_scythe' && (killer.scytheStars || 0) < 1000) {
        killer.scytheStars = (killer.scytheStars || 0) + 1;
        this.spawnFloatingText(killer.x, killer.y - 42, `✪ 聚魂之星 (${killer.scytheStars}/1000)!`, '#FF4D36', true);
        this.recomputePlayer(killer);
      }
      // Vampire III & Epiphyte Signature on-kill heal
      if (killer.loadout?.perks?.includes('vampire_3') || killer.loadout?.signature === 'sig_epiphyte') {
        this.healPlayer(killer, Math.min(18, m.maxHp * 0.08));
      }
      // Death Chain Ultimate reset & chain teleport!
      if (killer.effects?.death_chain > 0) {
        const nextM = this.getNearestMonster(killer.x, killer.y, 480);
        if (nextM) {
          killer.x = nextM.x - 24;
          killer.y = nextM.y;
          killer.effects.death_chain = 7.0;
          this.spawnFloatingText(killer.x, killer.y - 40, '⛓️ 死亡連鎖追擊!', '#9B4DFF', true);
        }
      }
    }

    // Shared Gold, Bone drop & XP Gem!
    this.runGoldEarned += m.gold;
    if (Math.random() < 0.35 || m.isBoss) {
      this.sharedResources.bone = (this.sharedResources.bone || 0) + (m.isBoss ? 8 : 1);
    }
    this.spawnXpGem(m.x, m.y, m.xp, Boolean(m.isBoss));
    this.spawnBurstParticles(m.x, m.y, m.projColor || '#63B3ED', m.isBoss ? 28 : 8);

    // BOSS DROP: All 5 players simultaneously get the Boss Weapon for this run + +1 Resonance + Live Meta EXP!
    if (m.isBoss) {
      this.runBossKills += 1;
      const lvUp = addMetaXpAndGold(this.meta, 180, 0);
      if (lvUp) {
        this.ui.showToast?.(`⭐ 討伐首領獎勵：局外等級提升至 Lv.${this.meta.metaLevel}！`);
      }
      this._handleBossLootDrop(m);
      // ONLY end the run with Victory when defeating the 25:00 Final Wave Boss (NOT early Altar-summoned Destroyer bosses)!
      if (m.isFinalWaveBoss) {
        setTimeout(() => {
          if (this.running) {
            this.finishRun(true, `成功討伐 25:00 終局神話首領「${m.name}」—— 凱旋通關！`);
          }
        }, 1400);
      } else if (m.isFinalBoss) {
        this.ui.showToast?.(`🏆 成功討伐祭壇神話首領「${m.name}」！神話共鳴與掉落已入袋，征途繼續！`);
      }
    }
  }

  _handleBossLootDrop(boss) {
    let dropWpn = null;
    if (boss.dropRarity === 'mythic' || (boss.isFinalBoss && Math.random() < 0.75)) {
      dropWpn = MYTHIC_WEAPONS[0]; // Destroyer (20 Cost)
      // Also drop a bonus Legendary on Final Boss!
      const bonusLeg = LEGENDARY_WEAPONS[Math.floor(Math.random() * LEGENDARY_WEAPONS.length)];
      this._grantSharedBossWeaponToTeam(bonusLeg.id);
    } else {
      dropWpn = LEGENDARY_WEAPONS[Math.floor(Math.random() * LEGENDARY_WEAPONS.length)];
    }
    if (dropWpn) {
      this._grantSharedBossWeaponToTeam(dropWpn.id);
      this.net.send({ type: 'boss_drop', weaponId: dropWpn.id });
    }
  }

  _grantSharedBossWeaponToTeam(weaponId) {
    const wDef = WEAPON_MAP[weaponId];
    if (!wDef) return;
    const p = this.localPlayer;

    // Give weapon into local player's Unlimited In-Run Backpack immediately so they can use it this run!
    const alreadyInRun =
      p.loadout.mainWeapons.includes(weaponId) ||
      p.loadout.offhands.includes(weaponId) ||
      p.backpack.weapons.includes(weaponId);
    if (!alreadyInRun) {
      p.backpack.weapons.push(weaponId);
    }

    // Grant +1 Resonance (or convert overflow >=20 / >=100 directly into Gold!)
    const res = grantBossWeaponResonance(this.meta, weaponId);
    this.resonanceLog.push({
      weaponName: wDef.name,
      rarity: wDef.rarity,
      ...res
    });

    if (res.status === 'overflow_gold') {
      this.spawnFloatingText(p.x, p.y - 58, `👑 Boss掉落【${wDef.name}】滿共鳴轉化 +${res.goldBonus} 金幣!`, '#FFAA00', true);
      this.ui.showToast?.(`👑 全隊共享掉落「${wDef.name}」！已達滿共鳴，自動轉化為 +${res.goldBonus} 金幣！`);
    } else if (res.status === 'unlocked_now') {
      this.spawnFloatingText(p.x, p.y - 58, `🌟【${wDef.name}】達成 ${res.cap} 共鳴永久解鎖!`, '#FFAA00', true);
      this.ui.showToast?.(`🌟 恭喜！「${wDef.name}」累積滿 ${res.cap} 點共鳴，已永久解鎖至局外武器庫！`);
    } else {
      this.spawnFloatingText(p.x, p.y - 58, `✨ Boss掉落【${wDef.name}】進入背包 & 共鳴 +1 (${res.current}/${res.cap})!`, RARITY[wDef.rarity].color, true);
      this.ui.showToast?.(`✨ 全隊獲得「${wDef.name}」當局使用權，並累積 +1 共鳴 (${res.current}/${res.cap})！`);
    }
  }

  unlockWeaponForExtraction(weaponId) {
    this.extractedWeaponsSet.add(weaponId);
  }

  damageResourceNode(res, dmg, player) {
    if (!res || res.hp <= 0) return;
    res.hp -= dmg;
    res.flashTimer = 0.12;
    this.spawnBurstParticles(res.x, res.y, '#CBD5E0', 4);
    if (res.hp <= 0) {
      const dropTexts = [];
      for (const [mat, [mn, mx]] of Object.entries(res.drops)) {
        const amt = mn + Math.floor(Math.random() * (mx - mn + 1));
        this.sharedResources[mat] = (this.sharedResources[mat] || 0) + amt;
        dropTexts.push(`+${amt}`);
      }
      this.spawnFloatingText(res.x, res.y - 24, `採集 ${res.name} ${dropTexts.join(' ')}`, '#68D391', true);
      this.net.send({ type: 'sync_resources', resources: this.sharedResources });
    }
  }

  _getXpGemStyle(xp, isBoss = false) {
    if (isBoss || xp >= 400) return { color: '#FFAA00', size: 16 };
    if (xp >= 120) return { color: '#F6E05E', size: 14 };
    if (xp >= 35) return { color: '#68D391', size: 12 };
    return { color: '#63B3ED', size: 10 };
  }

  spawnXpGem(x, y, xp, isBoss = false) {
    const val = Math.max(1, xp || 1);
    const mergeRadiusSq = 140 * 140;
    // Immediately combine into a nearby XP orb if one already exists within 140px!
    for (let i = this.xpGems.length - 1; i >= 0; i--) {
      const g = this.xpGems[i];
      if (g.collected) continue;
      const dx = g.x - x;
      const dy = g.y - y;
      if (dx * dx + dy * dy <= mergeRadiusSq) {
        const total = g.xp + val;
        const w = val / total;
        g.x = g.x + (x - g.x) * Math.min(0.35, w);
        g.y = g.y + (y - g.y) * Math.min(0.35, w);
        g.xp = total;
        g.count = (g.count || 1) + 1;
        g.isBoss = Boolean(g.isBoss || isBoss);
        const st = this._getXpGemStyle(g.xp, g.isBoss);
        g.color = st.color;
        g.size = st.size;
        return g;
      }
    }
    const st = this._getXpGemStyle(val, isBoss);
    const gem = { x, y, xp: val, count: 1, isBoss: Boolean(isBoss), color: st.color, size: st.size };
    this.xpGems.push(gem);
    if (this.xpGems.length > 36) {
      this._mergeNearbyXpGems(this.xpGems.length > 56);
    }
    return gem;
  }

  _mergeNearbyXpGems(wide = false) {
    if (this.xpGems.length <= 1) return;
    const cellSize = wide ? 300 : 175;
    const buckets = new Map();
    for (let i = 0; i < this.xpGems.length; i++) {
      const g = this.xpGems[i];
      if (g.collected) continue;
      const key = `${Math.floor(g.x / cellSize)},${Math.floor(g.y / cellSize)}`;
      const existing = buckets.get(key);
      if (existing) {
        const total = existing.xp + g.xp;
        existing.x = (existing.x * existing.xp + g.x * g.xp) / total;
        existing.y = (existing.y * existing.xp + g.y * g.xp) / total;
        existing.xp = total;
        existing.count = (existing.count || 1) + (g.count || 1);
        existing.isBoss = Boolean(existing.isBoss || g.isBoss);
        const st = this._getXpGemStyle(existing.xp, existing.isBoss);
        existing.color = st.color;
        existing.size = st.size;
      } else {
        buckets.set(key, g);
      }
    }
    if (buckets.size < this.xpGems.length) {
      this.xpGems = Array.from(buckets.values());
    }
  }

  _updateXpGems(dt) {
    if (this.xpGems.length === 0) return;

    // Periodically merge nearby XP particles into 1 condensed orb to prevent late-game lag!
    this.xpMergeTimer = (this.xpMergeTimer || 0) + dt;
    if (this.xpMergeTimer >= 0.45 && this.xpGems.length > 8) {
      this.xpMergeTimer = 0;
      this._mergeNearbyXpGems(this.xpGems.length > 52);
    }

    const livingPlayers = this.players.filter(p => !p.downed);
    const pullRadiusSq = 195 * 195;
    let totalCollectedXp = 0;
    let writeIdx = 0;

    for (let i = 0; i < this.xpGems.length; i++) {
      const g = this.xpGems[i];
      let nearest = null;
      let bestDSq = pullRadiusSq;
      for (let j = 0; j < livingPlayers.length; j++) {
        const p = livingPlayers[j];
        const dx = p.x - g.x;
        const dy = p.y - g.y;
        const dSq = dx * dx + dy * dy;
        if (dSq < bestDSq) { bestDSq = dSq; nearest = p; }
      }
      if (nearest) {
        const bestD = Math.sqrt(bestDSq);
        if (bestD <= 28) {
          totalCollectedXp += g.xp;
          continue; // Drop from compacted array!
        }
        const invD = 1 / Math.max(0.001, bestD);
        const pullSpd = 400 + (195 - bestD) * 2.4;
        g.x += (nearest.x - g.x) * invD * pullSpd * dt;
        g.y += (nearest.y - g.y) * invD * pullSpd * dt;
      }
      this.xpGems[writeIdx++] = g;
    }
    this.xpGems.length = writeIdx;

    if (totalCollectedXp > 0) {
      this._grantSharedTeamXp(totalCollectedXp);
      if (this.net.connected && this.net.isHost) {
        this.net.send({ type: 'shared_xp_gain', xp: Math.round(totalCollectedXp * 10) / 10 });
      }
    }
  }

  _grantSharedTeamXp(xpAmt) {
    const p = this.localPlayer;
    // Every 1 outside meta level adds +1% in-game EXP gain boost!
    const metaLv = Math.max(0, this.meta?.metaLevel || 1);
    const boostedXp = xpAmt * (1 + metaLv * 0.01);
    p.xp += boostedXp;
    while (p.xp >= p.xpReq) {
      p.xp -= p.xpReq;
      p.level += 1;
      p.xpReq = Math.round(28 + p.level * 16 + Math.pow(p.level, 1.35) * 4);
      this.recomputePlayer(p);
      this.healPlayer(p, 8, true);
      this.pendingLevelUps += 1;
      this.pendingLevelUpLevels.push(p.level);
    }
    if (this.pendingLevelUps > 0 && !this.currentCardChoices) {
      this._presentNextLevelUpCards();
    }
  }

  _presentNextLevelUpCards() {
    if (this.pendingLevelUps <= 0) return;
    this.pendingLevelUps -= 1;
    const modalLevel = this.pendingLevelUpLevels.shift() ?? this.localPlayer.level;
    this.pausedForModal = true;

    const p = this.localPlayer;
    const pool = [];

    // 1. Perk Cards
    const availPerks = PERKS.filter(pk => !p.loadout.perks.includes(pk.id) && !p.backpack.perks.includes(pk.id));
    if (availPerks.length > 0) {
      const pk = availPerks[Math.floor(Math.random() * availPerks.length)];
      pool.push({
        kind: 'perk',
        id: pk.id,
        icon: pk.icon || 'cat_perk',
        title: pk.name,
        badge: `${pk.cost} Cost`,
        color: pk.color,
        desc: pk.desc
      });
    }

    // 2. Gadget Cards (0 Cost tactical items -> 3 Gadget/Spell Slots or Backpack!)
    const gdg = GADGETS[Math.floor(Math.random() * GADGETS.length)];
    pool.push({
      kind: 'gadget',
      id: gdg.id,
      icon: gdg.icon || 'cat_gadget',
      title: gdg.name,
      badge: `0 Cost · x${gdg.maxCharges} (${gdg.cd}s)`,
      color: '#36D6FF',
      desc: gdg.desc
    });

    // 3. Temporary Six-Stat Point Cards (0 Cost!)
    const statChoices = [
      { key: 'strength', icon: 'eff_sword',   label: '力量強化 (+6 STR)', col: '#FF5733' },
      { key: 'health',   icon: 'hud_heart',   label: '生命強化 (+6 HP)', col: '#FC8181' },
      { key: 'defense',  icon: 'eff_shield',  label: '防禦強化 (+6 DEF)', col: '#63B3ED' },
      { key: 'mana',     icon: 'cat_mana',    label: '魔力強化 (+1500 BaseMana)', col: '#B794F4' },
      { key: 'stamina',  icon: 'ico_stamina', label: '耐力強化 (+1000 Stam)', col: '#FBD38D' },
      { key: 'speed',    icon: 'ico_speed',   label: '速度強化 (+5% SPD)', col: '#68D391' }
    ];
    const stPick = statChoices[Math.floor(Math.random() * statChoices.length)];
    pool.push({
      kind: 'temp_stat',
      statKey: stPick.key,
      icon: stPick.icon,
      title: stPick.label,
      badge: '0 Cost · 當局永久',
      color: stPick.col,
      desc: '直接強化本局角色六維基礎戰力！'
    });

    // 4. Rare Signature Artifact Roll (24% chance!)
    const availSigs = SIGNATURES.filter(s => p.loadout.signature !== s.id && !p.backpack.signatures.includes(s.id));
    if (availSigs.length > 0 && Math.random() < 0.24) {
      const sg = availSigs[Math.floor(Math.random() * availSigs.length)];
      pool.push({
        kind: 'signature',
        id: sg.id,
        icon: sg.icon || 'cat_signature',
        title: sg.name,
        badge: '0 Cost 招牌金卡',
        color: '#FFAA00',
        desc: sg.desc
      });
    } else if (availPerks.length > 1) {
      const pk2 = availPerks[(Math.floor(Math.random() * availPerks.length) + 1) % availPerks.length];
      if (!pool.some(c => c.id === pk2.id)) {
        pool.push({
          kind: 'perk',
          id: pk2.id,
          icon: pk2.icon || 'cat_perk',
          title: pk2.name,
          badge: `${pk2.cost} Cost`,
          color: pk2.color,
          desc: pk2.desc
        });
      }
    }

    // Guarantee pool ALWAYS has at least 4 distinct choices so the 3-Choose-1 modal NEVER shows only 2 cards!
    const shuffledStats = [...statChoices].sort(() => Math.random() - 0.5);
    for (const sc of shuffledStats) {
      if (pool.length >= 4) break;
      if (!pool.some(c => c.kind === 'temp_stat' && c.statKey === sc.key)) {
        pool.push({
          kind: 'temp_stat',
          statKey: sc.key,
          icon: sc.icon,
          title: sc.label,
          badge: '0 Cost · 當局永久',
          color: sc.col,
          desc: '直接強化本局角色六維基礎戰力！'
        });
      }
    }
    for (const gd of [...GADGETS].sort(() => Math.random() - 0.5)) {
      if (pool.length >= 4) break;
      if (!pool.some(c => c.kind === 'gadget' && c.id === gd.id)) {
        pool.push({
          kind: 'gadget',
          id: gd.id,
          icon: gd.icon || 'cat_gadget',
          title: gd.name,
          badge: `0 Cost · x${gd.maxCharges} (${gd.cd}s)`,
          color: '#36D6FF',
          desc: gd.desc
        });
      }
    }

    // Pick 3 distinct cards (Every 10 levels when level > 50, guarantee a +3 Max Cost milestone card!)
    const shuffled = pool.sort(() => Math.random() - 0.5);
    let finalCards;
    if (modalLevel > 50 && modalLevel % 10 === 0) {
      const maxCostCard = {
        kind: 'max_cost',
        amount: 3,
        icon: 'ico_cost',
        title: '負重擴容 (+3 Max Cost)',
        badge: `Lv.${modalLevel} 里程碑金卡`,
        color: '#FFD700',
        desc: '本局裝備負重上限立即 +3 Max Cost，可同時裝備更多高階神兵與天賦！'
      };
      finalCards = [maxCostCard, ...shuffled.slice(0, 2)];
    } else {
      finalCards = shuffled.slice(0, 3);
    }
    this.currentCardChoices = finalCards;
    this.ui.showLevelUpModal?.(finalCards, modalLevel);
  }

  selectLevelUpCard(idx) {
    const card = this.currentCardChoices?.[idx];
    const p = this.localPlayer;
    if (!card || !p) return;

    if (card.kind === 'max_cost') {
      const addAmt = card.amount || 3;
      p.bonusMaxCost = (p.bonusMaxCost || 0) + addAmt;
      this.spawnFloatingText(p.x, p.y - 44, `負重上限 +${addAmt} Max Cost！(目前上限 ${this.getPlayerMaxCost(p)})`, '#FFD700', true);
    } else if (card.kind === 'perk') {
      const pk = PERK_MAP[card.id];
      // Put in Backpack (or auto-equip if fits effective Max Cost, while always controllable in Backpack!)
      if (pk && canFitInCost(p.loadout, pk.cost, this.getPlayerMaxCost(p))) {
        p.loadout.perks.push(pk.id);
        this.spawnFloatingText(p.x, p.y - 40, `裝備 Perk：${pk.name}`, pk.color, true);
      } else if (pk) {
        p.backpack.perks.push(pk.id);
        this.spawnFloatingText(p.x, p.y - 40, `Perk 已存入背包：${pk.name} (按 Tab 調配)`, pk.color, true);
      }
    } else if (card.kind === 'gadget') {
      const allGdg = [
        ...(p.tacticalSlots || []).filter(s => s && s.kind === 'gadget'),
        ...(p.backpack.gadgets || [])
      ];
      const existing = allGdg.find(g => g.id === card.id);
      const gDef = GADGET_MAP[card.id];
      if (existing) {
        existing.maxCharges += 1;
        existing.charges = existing.maxCharges;
        this.spawnFloatingText(p.x, p.y - 40, `${gDef.name} 充能上限 +1!`, '#36D6FF', true);
      } else if (gDef) {
        const newObj = { kind: 'gadget', id: gDef.id, charges: gDef.maxCharges, maxCharges: gDef.maxCharges, cdTimer: 0 };
        const emptyIdx = p.tacticalSlots.findIndex(s => !s);
        if (emptyIdx !== -1) {
          p.tacticalSlots[emptyIdx] = newObj;
          this.spawnFloatingText(p.x, p.y - 40, `裝入戰術槽 [${emptyIdx + 4}]：${gDef.name}`, '#36D6FF', true);
        } else {
          p.backpack.gadgets.push(newObj);
          this.spawnFloatingText(p.x, p.y - 40, `道具已存入背包 [Tab]：${gDef.name}`, '#36D6FF', true);
        }
      }
    } else if (card.kind === 'temp_stat') {
      p.tempStats[card.statKey] = (p.tempStats[card.statKey] || 0) + 2;
      if (card.statKey === 'health') this.healPlayer(p, 6, true);
    } else if (card.kind === 'signature') {
      if (!p.loadout.signature) {
        p.loadout.signature = card.id;
      } else {
        p.backpack.signatures.push(card.id);
      }
    }

    this.recomputePlayer(p);
    this.currentCardChoices = null;

    if (this.pendingLevelUps > 0) {
      this._presentNextLevelUpCards();
    } else {
      this.pausedForModal = false;
    }
  }

  _spawnWavePack() {
    const p = this.localPlayer;
    const count = 2 + Math.floor(Math.random() * 3);
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const dist = 540 + Math.random() * 180;
      const sx = Math.max(80, Math.min(WORLD_PX - 80, p.x + Math.cos(ang) * dist));
      const sy = Math.max(80, Math.min(WORLD_PX - 80, p.y + Math.sin(ang) * dist));
      const biome = this.world.getBiomeAtPx(sx, sy);

      let pool = ['slime_water', 'slime_earth', 'mob_goblin', 'mob_wave_sensor'];
      if (biome === 1 || this.elapsedSec > 240) {
        pool = ['slime_earth', 'mob_goblin', 'mob_wind_sprite', 'slime_water', 'mob_wave_sensor'];
      }
      if (biome === 2 || this.elapsedSec > 540) {
        pool = ['slime_fire', 'mob_skeleton_mage', 'mob_golem', 'mob_wind_sprite', 'mob_wave_sensor'];
      }
      if (biome === 3 || this.elapsedSec > 960) {
        pool = ['mob_lux_sentinel', 'mob_void_wraith', 'mob_skeleton_mage', 'mob_golem', 'mob_wave_sensor'];
      }
      const defId = pool[Math.floor(Math.random() * pool.length)];
      this.monsters.push(createMonsterEntity(this.nextMonsterId++, defId, sx, sy, this.elapsedSec, this.players.length));
    }
    this.monsters = this.monsters.filter(m => !m.dead);
  }

  spawnDrillRaiders(x, y) {
    for (let i = 0; i < 2; i++) {
      const a = Math.random() * Math.PI * 2;
      this.monsters.push(createMonsterEntity(
        this.nextMonsterId++, 'mob_goblin',
        x + Math.cos(a) * 380, y + Math.sin(a) * 380,
        this.elapsedSec, this.players.length
      ));
    }
  }

  spawnBossNearTeam(bossId, bannerText, isFinalWave = false) {
    const p = this.localPlayer;
    const ang = Math.random() * Math.PI * 2;
    const bx = Math.max(160, Math.min(WORLD_PX - 160, p.x + Math.cos(ang) * 440));
    const by = Math.max(160, Math.min(WORLD_PX - 160, p.y + Math.sin(ang) * 440));
    const boss = createMonsterEntity(this.nextMonsterId++, bossId, bx, by, this.elapsedSec, this.players.length);
    boss.isFinalWaveBoss = Boolean(isFinalWave);
    this.monsters.push(boss);
    this.ui.showToast?.(`⚠️ ${bannerText} 已降臨戰場！注意閃光紅圈按 [F] 完美格擋！`);
  }

  summonAltarBoss(ax, ay) {
    const legBosses = [
      'boss_colossus', 'boss_pegasus', 'boss_hive_queen', 'boss_selene',
      'boss_waltz', 'boss_jormungandr', 'boss_muramasa', 'boss_shamash'
    ];
    const mythicBosses = ['boss_destroyer_dragon', 'boss_proto_destroyer'];
    const pool = this.runBossKills >= 2 ? mythicBosses : legBosses;
    const pick = pool[Math.floor(Math.random() * pool.length)];

    // Pick a guaranteed open, in-bounds spawn spot clear of solid buildings around the Altar!
    let sx = Math.max(160, Math.min(WORLD_PX - 160, ax + 150));
    let sy = Math.max(160, Math.min(WORLD_PX - 160, ay - 110));
    for (const rad of [150, 210, 270]) {
      let found = false;
      for (let k = 0; k < 8; k++) {
        const a = (Math.PI * 2 * k) / 8;
        const cx = Math.max(160, Math.min(WORLD_PX - 160, ax + Math.cos(a) * rad));
        const cy = Math.max(160, Math.min(WORLD_PX - 160, ay + Math.sin(a) * rad));
        const blocked = this.buildings.some(b => b.hp > 0 && b.solid && Math.hypot(b.x - cx, b.y - cy) < 76);
        if (!blocked) {
          sx = cx; sy = cy; found = true; break;
        }
      }
      if (found) break;
    }

    const boss = createMonsterEntity(this.nextMonsterId++, pick, sx, sy, this.elapsedSec, this.players.length);
    boss.isFinalWaveBoss = false; // Altar-summoned Mythic Bosses drop full Mythic loot/resonance WITHOUT ending the run early!
    this.monsters.push(boss);

    // Dramatic summoning VFX + immediate Co-op Host sync so all teammates see the Boss right away!
    this.spawnLightningArc(ax, ay, sx, sy, '#FFD700');
    this.createExplosionRing(sx, sy, 220, boss.projColor || '#FFD700');
    this.spawnBurstParticles(sx, sy, '#FFD700', 28);
    this.ui.showToast?.(`🔥 討伐祭壇啟動：召喚「${boss.name}」（擊敗後可繼續征戰）！`);
    if (this.net?.connected && this.net?.isHost) {
      this.net.send({ type: 'boss_summoned_notice', name: boss.name, x: boss.x, y: boss.y });
      this._broadcastHostMonsters();
    }
    return boss;
  }

  finishRun(victory, summaryReason) {
    if (!this.running) return;
    this.running = false;
    this.pausedForModal = true;

    // Generous, fast Off-Game Meta EXP!
    const xpEarned = Math.round(120 + this.runKills * 8 + this.runBossKills * 320 + this.elapsedSec * 0.6 + (victory ? 600 : 0));
    const goldBonus = victory ? 250 : 0;
    const totalGold = this.runGoldEarned + goldBonus;

    // 100% Retain <= Epic crafted weapons even on Team Wipe!
    const newlyExtractedNames = extractCraftedWeaponsToMeta(this.meta, Array.from(this.extractedWeaponsSet));
    addMetaXpAndGold(this.meta, xpEarned, totalGold);
    this.meta.totalRuns = (this.meta.totalRuns || 0) + 1;
    this.meta.totalBossKills = (this.meta.totalBossKills || 0) + this.runBossKills;
    this.net.notifyHostEndRun?.();

    this.ui.showSettlementScreen?.({
      victory,
      summaryReason,
      elapsedSec: this.elapsedSec,
      kills: this.runKills,
      bossKills: this.runBossKills,
      goldEarned: totalGold,
      xpEarned,
      newlyExtractedNames,
      resonanceLog: this.resonanceLog
    });
  }

  // Send a Directional Arrow Ping at cursor world position (synced to all 5 players!)
  triggerCursorPing() {
    if (!this.running || !this.localPlayer) return;
    const { wx, wy } = this.screenToTile(this.mouseX, this.mouseY);
    const px = Math.max(64, Math.min(WORLD_PX - 64, Math.round(wx)));
    const py = Math.max(64, Math.min(WORLD_PX - 64, Math.round(wy)));
    const lp = this.localPlayer;
    this._addPingBeacon(lp.id, lp.name, lp.colorIdx, px, py);
    this.net.send({
      type: 'player_ping',
      x: px,
      y: py
    });
  }

  // Ping directly onto a specific teammate's location (e.g. clicking squad portrait!)
  pingPlayerDirection(targetPlayerId) {
    if (!this.running || !this.localPlayer) return;
    const tp = this.players.find(p => p.id === targetPlayerId);
    if (!tp) return;
    const lp = this.localPlayer;
    this._addPingBeacon(lp.id, `${lp.name} ➔ ${tp.name}`, tp.colorIdx, Math.round(tp.x), Math.round(tp.y));
    this.net.send({
      type: 'player_ping',
      x: Math.round(tp.x),
      y: Math.round(tp.y),
      targetName: tp.name
    });
  }

  _addPingBeacon(senderId, name, colorIdx, x, y) {
    // Keep max 6 active pings cleanly
    if (this.pings.length >= 6) this.pings.shift();
    const col = PLAYER_COLORS[(colorIdx || 0) % PLAYER_COLORS.length];
    this.pings.push({
      senderId,
      name: name || '隊友',
      colorIdx: colorIdx || 0,
      color: col,
      x, y,
      life: 6.5,
      maxLife: 6.5
    });
    this.createExplosionRing(x, y, 110, col);
    this.spawnFloatingText(x, y - 34, `📍 ${name} 標記方向!`, col, true);
  }

  _handleNetworkEvent(msg) {
    if (msg.type === 'host_start_run' && !this.running) {
      this.ui.onHostStartRun?.(msg.seed || 20261203, msg.players || []);
      return;
    }
    if (!this.running) return;

    // Live Roster Sync: spawn newly joined teammates & remove disconnected ghosts!
    if (msg.type === 'room_roster' && Array.isArray(msg.players)) {
      const activeIds = new Set(msg.players.map(p => p.playerId));
      // Remove disconnected remote peers
      this.players = this.players.filter(p => {
        if (!p.isRemote) return true;
        const keep = activeIds.has(p.id);
        if (!keep) this.ui.showToast?.(`🔌 隊友「${p.name}」已離開房間`);
        return keep;
      });
      // Spawn any newly joined peer
      for (const peer of msg.players) {
        if (peer.playerId === this.net.playerId) continue;
        let existing = this.players.find(p => p.id === peer.playerId);
        if (!existing && this.players.length < 5) {
          const lp = this.localPlayer;
          const rp = this._createPlayerObject(
            peer.playerId, peer.name || '連線隊友', peer.colorIdx ?? (this.players.length % 5),
            lp.x + 48, lp.y + 48,
            { mainWeapons: ['broken_odachi'], offhands: [], spells: [], abilityItems: [], perks: [] }
          );
          rp.isRemote = true;
          rp.targetX = rp.x; rp.targetY = rp.y;
          this.players.push(rp);
          this.ui.showToast?.(`👋 隊友「${rp.name}」已加入戰局！`);
          this._broadcastLocalPlayerState();
        } else if (existing) {
          existing.name = peer.name || existing.name;
          if (peer.colorIdx !== undefined) existing.colorIdx = peer.colorIdx;
        }
      }
      return;
    }

    if (msg.type === 'player_state') {
      let rp = this.players.find(p => p.id === msg.senderId);
      if (!rp && this.players.length < 5) {
        const cIdx = msg.senderColorIdx ?? msg.colorIdx ?? (this.players.length % 5);
        rp = this._createPlayerObject(
          msg.senderId, msg.senderName || msg.name || '連線隊友', cIdx,
          msg.x, msg.y, msg.loadout || {}
        );
        rp.isRemote = true;
        rp.targetX = msg.x; rp.targetY = msg.y;
        this.players.push(rp);
      }
      if (rp && rp.isRemote) {
        rp.name = msg.senderName || msg.name || rp.name;
        if (msg.senderColorIdx !== undefined) rp.colorIdx = msg.senderColorIdx;
        rp.targetX = msg.x;
        rp.targetY = msg.y;
        rp.remoteVx = msg.vx || 0;
        rp.remoteVy = msg.vy || 0;
        rp.remoteAim = msg.aim ?? rp.remoteAim ?? 0;
        rp.downed = Boolean(msg.downed);
        rp.maxHp = Math.max(1, msg.maxHp || rp.maxHp || 100);
        rp.hp = rp.downed ? 0 : Math.max(1, msg.hp ?? rp.hp ?? rp.maxHp);
        rp.extraHealth = msg.extraHealth || 0;
        rp.facing = msg.facing || 1;
        rp.walkAnim = msg.walkAnim ?? rp.walkAnim;
        rp.shieldGuardTimer = msg.shieldGuard || 0;
        rp.bladedShieldElement = msg.bladedElem || 'fire';
        rp.activeMainIdx = msg.activeMainIdx || 0;
        rp.activeOffhandIdx = msg.activeOffhandIdx || 0;
        rp.cageExpanding = (msg.cageR || 0) > 0;
        rp.cageRadius = msg.cageR || 0;
        if (msg.ultId) rp.ultimateId = msg.ultId;
        if (msg.atkA) rp.atkAnimTimer = Math.max(rp.atkAnimTimer || 0, 0.22);
        if (msg.loadout) rp.loadout = msg.loadout;
      }
    } else if (msg.type === 'player_ping') {
      const label = msg.targetName ? `${msg.senderName || '隊友'} ➔ ${msg.targetName}` : (msg.senderName || '隊友');
      this._addPingBeacon(msg.senderId, label, msg.senderColorIdx ?? 0, msg.x, msg.y);
    } else if (msg.type === 'net_slash') {
      this.slashArcs.push({ x: msg.x, y: msg.y, angle: msg.a, radius: msg.r, color: msg.c, life: 0.16, maxLife: 0.16 });
    } else if (msg.type === 'net_vfx' && Array.isArray(msg.items)) {
      for (const it of msg.items) {
        if (it.k === 'p') this.spawnBurstParticles(it.x, it.y, it.c, it.n || 8, true);
        else if (it.k === 'r') this.createExplosionRing(it.x, it.y, it.r, it.c, true);
        else if (it.k === 'l') this.spawnLightningArc(it.x1, it.y1, it.x2, it.y2, it.c, true);
        else if (it.k === 's') this.spawnSlashArc(it.x, it.y, it.a, it.r, it.c, true);
        else if (it.k === 'pr') {
          this.spawnProjectile({
            x: it.x, y: it.y, vx: it.vx, vy: it.vy,
            color: it.c, radius: it.r, maxDist: it.md,
            waveHalfWidth: it.whw || 0, angle: it.ang,
            isSpecialFlash: Boolean(it.sf), isWaltzEcho: Boolean(it.wz),
            fromTeam: Boolean(it.ft), visualOnly: true
          });
        }
      }
    } else if (msg.type === 'host_monsters_sync' && !this.net.isHost) {
      // Sync authoritative Game Clock (Time!) from Host so all players share identical time
      if (typeof msg.elapsedSec === 'number') {
        this.elapsedSec = msg.elapsedSec;
        const syncedTier = Math.floor(this.elapsedSec / 300);
        if (syncedTier > this.lastFiveMinTier) this.lastFiveMinTier = syncedTier;
        if (this.elapsedSec >= 600 && !this._announced10MinSight) {
          this._announced10MinSight = true;
          this.ui.showToast?.('👁️ 10:00 警戒升級：所有敵人現已能看穿隱形玩家！');
        }
      }
      if (typeof msg.kills === 'number') this.runKills = Math.max(this.runKills, msg.kills);
      if (typeof msg.gold === 'number') this.runGoldEarned = Math.max(this.runGoldEarned, msg.gold);
      if (msg.res && typeof msg.res === 'object') {
        for (const [k, v] of Object.entries(msg.res)) {
          this.sharedResources[k] = Math.max(this.sharedResources[k] || 0, v || 0);
        }
      }
      const byId = new Map(this.monsters.map(m => [m.id, m]));
      const nextList = [];
      for (const sm of (msg.mobs || [])) {
        // Support both ultra-compact array tuples [id, defId, x, y, hp, maxHp, windup, flags, vx, vy] and legacy objects
        const isArr = Array.isArray(sm);
        const mid = isArr ? sm[0] : sm.i;
        const mdef = isArr ? sm[1] : sm.d;
        const mx = isArr ? sm[2] : sm.x;
        const my = isArr ? sm[3] : sm.y;
        const mhp = isArr ? sm[4] : sm.h;
        const mmh = isArr ? sm[5] : sm.mh;
        const mw = isArr ? sm[6] : (sm.w || 0);
        const mflags = isArr ? (sm[7] || 0) : ((sm.enr ? 1 : 0) | (sm.fw ? 2 : 0));
        const mvx = isArr ? (sm[8] || 0) : 0;
        const mvy = isArr ? (sm[9] || 0) : 0;

        let m = byId.get(mid);
        if (!m) {
          m = createMonsterEntity(mid, mdef, mx, my, this.elapsedSec, this.players.length);
        }
        m.targetX = mx;
        m.targetY = my;
        m.remoteVx = mvx;
        m.remoteVy = mvy;
        m.hp = mhp;
        m.maxHp = mmh;
        m.specialWindup = mw;
        if (mflags & 1) m.bossEnraged = true;
        m.isFinalWaveBoss = Boolean(mflags & 2);
        m.dead = false;
        nextList.push(m);
      }
      this.monsters = nextList;

      // Sync authoritative Buildings & HP (including Boss building destruction!) from Host
      if (Array.isArray(msg.blds)) {
        const nowMs = Date.now();
        const prevByTile = new Map(this.buildings.map(b => [`${b.tx},${b.ty}`, b]));
        const hostTiles = new Set();
        const nextBlds = [];
        for (const sb of msg.blds) {
          const key = `${sb.tx},${sb.ty}`;
          hostTiles.add(key);
          let b = prevByTile.get(key);
          if (!b) {
            const bDef = BUILDING_MAP[sb.type];
            if (!bDef) continue;
            b = {
              id: sb.id, type: sb.type, name: bDef.name, sprite: bDef.sprite,
              tx: sb.tx, ty: sb.ty, x: sb.x, y: sb.y,
              hp: sb.hp, maxHp: sb.maxHp || bDef.hp,
              bossHitsLeft: sb.bh ?? (bDef.bossHits || 0),
              maxBossHits: sb.mbh || (bDef.bossHits || 0),
              solid: bDef.solid, radius: bDef.radius || 0, range: bDef.range || 0,
              fireRate: bDef.fireRate || 1.0, fireCd: 0.2,
              dmg: bDef.dmg || 0, element: bDef.element || null, em: bDef.em || 0,
              drillTimer: bDef.drillInterval || 9.0,
              harvestTimer: bDef.harvestInterval || 5.0,
              ownerId: sb.ownerId || '', flashTimer: 0
            };
          } else {
            if (sb.hp < b.hp) b.flashTimer = 0.1;
            b.hp = sb.hp;
            b.maxHp = sb.maxHp || b.maxHp;
            if (sb.mbh) { b.bossHitsLeft = sb.bh; b.maxBossHits = sb.mbh; }
          }
          nextBlds.push(b);
        }
        // Keep brand-new locally placed buildings for 1.2s while Host processes place_building; explode truly destroyed ones
        for (const [key, oldB] of prevByTile.entries()) {
          if (!hostTiles.has(key)) {
            if (oldB._localPlacedAt && (nowMs - oldB._localPlacedAt) < 1200) {
              nextBlds.push(oldB);
            } else {
              this.spawnBurstParticles(oldB.x, oldB.y, '#FF4D36', 10, true);
            }
          }
        }
        this.buildings = nextBlds;
      }
    } else if (msg.type === 'client_hits_batch' && this.net.isHost && Array.isArray(msg.hits)) {
      const attacker = this.players.find(p => p.id === msg.senderId) || this.localPlayer;
      const mobMap = new Map(this.monsters.map(m => [m.id, m]));
      this._applyingRemoteHit = true;
      for (const h of msg.hits) {
        const targetMob = mobMap.get(h[0]);
        if (!targetMob || targetMob.dead) continue;
        this.dealPhysicalDamage(targetMob, h[1] || 1, attacker, '#FFFFFF');
        if (h[2] && !targetMob.dead) {
          applyElementalMastery(targetMob, attacker, h[2], this);
        }
        if (h[3] === 'cage_clip' && !targetMob.dead) {
          targetMob.effects.freeze = Math.max(targetMob.effects.freeze || 0, bossDebuffDur(targetMob, 5.0));
          applyCagebirdsClippedWings(targetMob, this);
        }
      }
      this._applyingRemoteHit = false;
    } else if (msg.type === 'client_hit_monster' && this.net.isHost) {
      const targetMob = this.monsters.find(m => !m.dead && m.id === msg.monsterId);
      const attacker = this.players.find(p => p.id === msg.senderId) || this.localPlayer;
      if (targetMob) {
        this._applyingRemoteHit = true;
        this.dealPhysicalDamage(targetMob, msg.dmg || 1, attacker, '#FFFFFF');
        if (msg.em && !targetMob.dead) {
          applyElementalMastery(targetMob, attacker, msg.em, this);
        }
        this._applyingRemoteHit = false;
      }
    } else if (msg.type === 'shared_xp_gain' && !this.net.isHost) {
      this._grantSharedTeamXp(msg.xp || 6);
    } else if (msg.type === 'sync_resources' && msg.resources) {
      for (const [k, v] of Object.entries(msg.resources)) {
        this.sharedResources[k] = Math.max(this.sharedResources[k] || 0, v);
      }
    } else if (msg.type === 'place_building' && msg.bld) {
      if (!this.buildings.some(b => b.hp > 0 && b.tx === msg.bld.tx && b.ty === msg.bld.ty)) {
        this.buildings.push(msg.bld);
        if (this.net.isHost) {
          this._broadcastHostMonsters(true);
        }
      }
    } else if (msg.type === 'request_altar_boss' && this.net.isHost) {
      // Non-owner placed a Boss Altar -> Host unconditionally summons the Boss & syncs to all players!
      const ax = typeof msg.x === 'number' ? msg.x : (this.localPlayer?.x || WORLD_PX / 2);
      const ay = typeof msg.y === 'number' ? msg.y : (this.localPlayer?.y || WORLD_PX / 2);
      this.summonAltarBoss(ax, ay);
    } else if (msg.type === 'boss_summoned_notice' && !this.net.isHost) {
      this.ui.showToast?.(`🔥 討伐祭壇啟動：召喚「${msg.name || '首領'}」（擊敗後可繼續征戰）！`);
    } else if (msg.type === 'host_damage_player' && msg.targetId === this.localPlayer?.id) {
      const srcMob = this.monsters.find(m => m.id === msg.monsterId) || {
        id: msg.monsterId,
        isWaveSensor: Boolean(msg.isWaveSensor),
        dead: false
      };
      this.damagePlayerFromMonster(this.localPlayer, srcMob, msg.dmg || 0, Boolean(msg.isSpecialFlash), msg.em || null);
    } else if (msg.type === 'revive_player' && msg.targetId === this.localPlayer?.id) {
      if (this.localPlayer.downed) {
        this.localPlayer.downed = false;
        this.localPlayer.reviveProgress = 0;
        this.localPlayer.hp = Math.round(this.localPlayer.maxHp * 0.5);
        this.spawnFloatingText(this.localPlayer.x, this.localPlayer.y - 44, `${msg.by || '隊友'} 救援成功!`, '#68D391', true);
        this.ui.showToast?.(`💚 隊友「${msg.by || '隊友'}」已將你扶起復活！`);
        this._broadcastLocalPlayerState();
      }
    } else if (msg.type === 'team_wipe' && !this.net.isHost) {
      this.finishRun(false, '全隊力竭倒下 — 觸發保底撤離結算！');
    } else if (msg.type === 'boss_drop' && msg.weaponId) {
      this._grantSharedBossWeaponToTeam(msg.weaponId);
    } else if (msg.type === 'ult_cutin' && msg.ultId) {
      const u = ULTIMATE_MAP[msg.ultId];
      if (u) this.triggerUltimateCutIn(u, msg.caster || msg.senderName || '隊友', false);
    }
  }

  triggerUltimateCutIn(ult, casterName = '', broadcast = false) {
    if (!ult) return;
    this.ui?.showUltimateCutIn?.(ult, casterName || this.localPlayer?.name || '英雄');
    if (broadcast && this.net?.connected) {
      this.net.send({ type: 'ult_cutin', ultId: ult.id, caster: casterName || this.localPlayer?.name || '英雄' });
    }
  }

  broadcastNetEvent(payload) {
    this.net.send(payload);
  }

  // Helpers & VFX Spawners
  getMonstersInRadius(x, y, r) {
    const out = [];
    for (let i = 0; i < this.monsters.length; i++) {
      const m = this.monsters[i];
      if (m.dead) continue;
      const dx = m.x - x;
      const dy = m.y - y;
      const lim = r + m.radius;
      if (dx * dx + dy * dy <= lim * lim) out.push(m);
    }
    return out;
  }

  getNearestMonster(x, y, maxR = Infinity) {
    let best = null;
    let bestDSq = maxR === Infinity ? Infinity : maxR * maxR;
    for (let i = 0; i < this.monsters.length; i++) {
      const m = this.monsters[i];
      if (m.dead) continue;
      const dx = m.x - x;
      const dy = m.y - y;
      const dSq = dx * dx + dy * dy;
      if (dSq < bestDSq) { bestDSq = dSq; best = m; }
    }
    return best;
  }

  spawnFloatingText(x, y, text, color = '#FFFFFF', bold = false) {
    if (this.floatingTexts.length >= 55) this.floatingTexts.shift();
    this.floatingTexts.push({ x, y, text, color, bold, life: bold ? 1.1 : 0.72, maxLife: bold ? 1.1 : 0.72 });
  }

  spawnBurstParticles(x, y, color, count = 10, fromNet = false) {
    // Viewport cull off-screen particles from remote peers so faraway fights never lag local FPS!
    const lp = this.localPlayer;
    if (fromNet && lp) {
      const dx = x - lp.x, dy = y - lp.y;
      if (dx * dx + dy * dy > 1150 * 1150) return;
    }
    const capped = Math.min(count, 24);
    for (let i = 0; i < capped; i++) {
      if (this.particles.length >= 140) this.particles.shift();
      const a = Math.random() * Math.PI * 2;
      const spd = 60 + Math.random() * 170;
      this.particles.push({
        x, y,
        vx: Math.cos(a) * spd,
        vy: Math.sin(a) * spd,
        color,
        size: 3 + Math.floor(Math.random() * 4),
        life: 0.32 + Math.random() * 0.22
      });
    }
    if (!fromNet && this.net?.connected) {
      this._queueNetVfx({ k: 'p', x: Math.round(x), y: Math.round(y), c: color, n: Math.min(12, capped) });
    }
  }

  spawnSlashArc(x, y, angle, radius, color, fromNet = false) {
    this.slashArcs.push({ x, y, angle, radius, color, life: 0.16, maxLife: 0.16 });
    if (!fromNet && this.net?.connected) {
      this._queueNetVfx({
        k: 's',
        x: Math.round(x), y: Math.round(y),
        a: Math.round(angle * 100) / 100,
        r: Math.round(radius),
        c: color
      });
    }
  }

  createExplosionRing(x, y, maxRadius, color, fromNet = false) {
    this.rings.push({ x, y, maxRadius, color, life: 0.32, maxLife: 0.32 });
    if (!fromNet && this.net?.connected) {
      this._queueNetVfx({ k: 'r', x: Math.round(x), y: Math.round(y), r: Math.round(maxRadius), c: color });
    }
  }

  spawnLightningArc(x1, y1, x2, y2, color, fromNet = false) {
    this.lightningArcs.push({ x1, y1, x2, y2, color, life: 0.24 });
    if (!fromNet && this.net?.connected) {
      this._queueNetVfx({
        k: 'l',
        x1: Math.round(x1), y1: Math.round(y1),
        x2: Math.round(x2), y2: Math.round(y2),
        c: color
      });
    }
  }

  spawnAfterimage(player, x, y) {
    this.afterimages.push({
      x, y,
      colorIdx: player.colorIdx,
      ultId: player.ultimateId || null,
      frame: this._resolveHeroFrame(player),
      facing: player.facing || 1,
      life: 0.28
    });
  }

  _resolveHeroFrame(p) {
    // 16-Frame HD Character Animation State Machine:
    // Frames 12..15: 4-frame Attack / Cast lunge & energy burst
    // Frames 4..11:  8-frame Smooth Anatomical Run Cycle
    // Frames 0..3:   4-frame Idle Breathing & Hair/Cape Breeze
    if ((p.atkAnimTimer || 0) > 0) {
      const prog = 1 - Math.min(1, p.atkAnimTimer / 0.28);
      return 12 + Math.min(3, Math.floor(prog * 4));
    }
    const moving = p.isMovingNow || Math.hypot(p.moveVx || 0, p.moveVy || 0) > 12;
    if (moving) {
      return 4 + (Math.floor(p.walkAnim || 0) % 8);
    }
    return Math.floor(p.idleAnim || 0) % 4;
  }

  _updateVisualEffects(dt) {
    for (const pt of this.particles) {
      pt.x += pt.vx * dt; pt.y += pt.vy * dt; pt.life -= dt;
    }
    this.particles = this.particles.filter(p => p.life > 0);

    for (const ft of this.floatingTexts) {
      ft.y -= 32 * dt; ft.life -= dt;
    }
    this.floatingTexts = this.floatingTexts.filter(f => f.life > 0);

    for (const s of this.slashArcs) s.life -= dt;
    this.slashArcs = this.slashArcs.filter(s => s.life > 0);

    for (const r of this.rings) r.life -= dt;
    this.rings = this.rings.filter(r => r.life > 0);

    for (const l of this.lightningArcs) l.life -= dt;
    this.lightningArcs = this.lightningArcs.filter(l => l.life > 0);

    for (const a of this.afterimages) a.life -= dt;
    this.afterimages = this.afterimages.filter(a => a.life > 0);

    for (const pg of this.pings) pg.life -= dt;
    this.pings = this.pings.filter(p => p.life > 0);
  }

  // ===================== 64x64 PIXEL-CRISP CANVAS RENDERER =====================
  render(dt = 0.016) {
    const ctx = this.ctx;
    const W = this.canvas.width;
    const H = this.canvas.height;
    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, W, H);

    const lp = this.localPlayer;
    if (!lp) return;

    const camX = Math.floor(lp.x - W / 2);
    const camY = Math.floor(lp.y - H / 2);
    const viewMinX = camX - 96;
    const viewMaxX = camX + W + 96;
    const viewMinY = camY - 96;
    const viewMaxY = camY + H + 96;

    ctx.save();
    ctx.translate(-camX, -camY);

    // 1. Visible Multi-Variant HD Biome Ground Tiles (16 rich handcrafted tile variants!)
    const startTx = Math.max(0, Math.floor(camX / TILE_SIZE) - 1);
    const endTx = Math.min(WORLD_TILES - 1, Math.ceil((camX + W) / TILE_SIZE) + 1);
    const startTy = Math.max(0, Math.floor(camY / TILE_SIZE) - 1);
    const endTy = Math.min(WORLD_TILES - 1, Math.ceil((camY + H) / TILE_SIZE) + 1);
    const tileKeys = ['tile_grass', 'tile_forest', 'tile_mine', 'tile_ruin'];
    const tileVariants = this.world.tileVariants;

    for (let ty = startTy; ty <= endTy; ty++) {
      const rowIdx = ty * WORLD_TILES;
      for (let tx = startTx; tx <= endTx; tx++) {
        const idx = rowIdx + tx;
        const b = this.world.tiles[idx];
        const v = tileVariants ? tileVariants[idx] : 0;
        ctx.drawImage(getSprite(`${tileKeys[b]}_${v}`), tx * TILE_SIZE, ty * TILE_SIZE);
      }
    }

    // 1B. Non-Blocking HD Scenery Props (Wildflowers, Glowing Mushrooms, Crystal Rubble, Ruin Pillars!)
    const props = this.world.sceneryProps || [];
    for (let i = 0; i < props.length; i++) {
      const prp = props[i];
      if (prp.x < viewMinX || prp.x > viewMaxX || prp.y < viewMinY || prp.y > viewMaxY) continue;
      ctx.drawImage(getSprite(prp.sprite), Math.round(prp.x - 32), Math.round(prp.y - 32));
    }

    // 2. Active Field Arrays & Building Aura Rings
    for (const arr of this.activeArrays) {
      ctx.save();
      ctx.strokeStyle = arr.color;
      ctx.fillStyle = arr.color + '22';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(arr.x, arr.y, arr.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = arr.color;
      ctx.font = 'bold 12px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`${arr.name} (${arr.life.toFixed(1)}s)`, arr.x, arr.y - arr.radius + 16);
      ctx.restore();
    }

    for (const b of this.buildings) {
      if (b.radius > 0) {
        ctx.save();
        ctx.strokeStyle = b.type === 'campfire' ? 'rgba(255,170,50,0.35)' : 'rgba(99,179,237,0.35)';
        ctx.setLineDash([6, 6]);
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }
    }

    // 3. [B] Building Placement Grid Preview (Green = Valid, Red = Invalid!)
    if (this.selectedBuildId) {
      const { tx, ty } = this.screenToTile(this.mouseX, this.mouseY);
      const check = canPlaceBuildingAtTile(tx, ty, this.selectedBuildId, lp, this);
      const gx = tx * TILE_SIZE;
      const gy = ty * TILE_SIZE;
      ctx.save();
      ctx.fillStyle = check.ok ? 'rgba(72, 187, 120, 0.42)' : 'rgba(245, 101, 101, 0.45)';
      ctx.strokeStyle = check.ok ? '#48BB78' : '#F56565';
      ctx.lineWidth = 3;
      ctx.fillRect(gx, gy, TILE_SIZE, TILE_SIZE);
      ctx.strokeRect(gx, gy, TILE_SIZE, TILE_SIZE);
      const bDef = BUILDING_MAP[this.selectedBuildId];
      if (bDef) {
        ctx.globalAlpha = 0.78;
        ctx.drawImage(getSprite(bDef.sprite), gx, gy);
      }
      ctx.globalAlpha = 1.0;
      ctx.fillStyle = check.ok ? '#9AE6B4' : '#FEB2B2';
      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(check.reason, gx + 32, gy - 6);
      ctx.restore();
    }

    const nowAnim = performance.now();
    const animFrame4 = Math.floor(nowAnim / 140) % 4;

    // 4. HD Resource Nodes (with Ground Shadows, Crystal Glow Halos, White Hit Flash & HP bar)
    for (const r of this.world.resources) {
      if (r.x < camX - 80 || r.x > camX + W + 80 || r.y < camY - 80 || r.y > camY + H + 80) continue;
      // Soft elliptical ground shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.30)';
      ctx.beginPath();
      ctx.ellipse(r.x, r.y + 22, 24, 9, 0, 0, Math.PI * 2);
      ctx.fill();
      // Subtle ambient crystal aura for elemental crystal veins
      if (r.kind.startsWith('crystal_')) {
        const ek = r.kind.replace('crystal_', '');
        const cCol = ELEMENTS[ek]?.color || '#63B3ED';
        const pulseR = 36 + Math.sin(nowAnim * 0.005 + r.id) * 6;
        ctx.fillStyle = cCol + '22';
        ctx.beginPath();
        ctx.arc(r.x, r.y + 4, pulseR, 0, Math.PI * 2);
        ctx.fill();
      }
      const spr = r.flashTimer > 0 ? getFlashSprite(r.sprite) : getSprite(r.sprite);
      ctx.drawImage(spr, Math.round(r.x - 32), Math.round(r.y - 32));
      if (r.hp < r.maxHp) {
        ctx.fillStyle = '#1A202C';
        ctx.fillRect(r.x - 20, r.y - 36, 40, 5);
        ctx.fillStyle = '#68D391';
        ctx.fillRect(r.x - 20, r.y - 36, 40 * (r.hp / r.maxHp), 5);
      }
    }

    // 5. Buildings, Traps, Inferno Embers, Tornadoes & Cagebirds Cage
    for (const emb of this.infernoEmbers) {
      ctx.fillStyle = '#FF4D36';
      ctx.beginPath();
      ctx.arc(emb.x, emb.y, 8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#FFF570';
      ctx.beginPath();
      ctx.arc(emb.x, emb.y, 4, 0, Math.PI * 2);
      ctx.fill();
    }
    for (const tor of this.tornadoes) {
      ctx.save();
      ctx.strokeStyle = '#55FF66';
      ctx.fillStyle = 'rgba(85, 255, 102, 0.14)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(tor.x, tor.y, tor.radius, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    for (const p of this.players) {
      if (p.cageExpanding && p.cageRadius > 0) {
        ctx.save();
        ctx.strokeStyle = '#36D6FF';
        ctx.fillStyle = 'rgba(54, 214, 255, 0.12)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.cageRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    }
    for (const tr of this.traps) {
      ctx.fillStyle = tr.kind === 'explosive' ? '#FF4D36' : '#66FFFF';
      ctx.beginPath();
      ctx.arc(tr.x, tr.y, 10, 0, Math.PI * 2);
      ctx.fill();
    }
    for (const b of this.buildings) {
      if (b.x < viewMinX || b.x > viewMaxX || b.y < viewMinY || b.y > viewMaxY) continue;
      // Soft ground shadow
      ctx.fillStyle = 'rgba(0, 0, 0, 0.34)';
      ctx.beginPath();
      ctx.ellipse(b.x, b.y + 22, 26, 10, 0, 0, Math.PI * 2);
      ctx.fill();
      // Dynamic warm firelight pool for Campfire & arcane light pool for Forge!
      if (b.type === 'campfire') {
        const flick = 115 + Math.sin(nowAnim * 0.014 + b.id) * 14;
        const grd = ctx.createRadialGradient(b.x, b.y, 6, b.x, b.y, flick);
        grd.addColorStop(0, 'rgba(255, 165, 60, 0.30)');
        grd.addColorStop(0.55, 'rgba(255, 110, 35, 0.11)');
        grd.addColorStop(1, 'rgba(255, 90, 20, 0)');
        ctx.fillStyle = grd;
        ctx.beginPath(); ctx.arc(b.x, b.y, flick, 0, Math.PI * 2); ctx.fill();
      } else if (b.type === 'arcane_forge') {
        const pulse = 96 + Math.sin(nowAnim * 0.008 + b.id) * 10;
        const grd = ctx.createRadialGradient(b.x, b.y, 6, b.x, b.y, pulse);
        grd.addColorStop(0, 'rgba(54, 214, 255, 0.26)');
        grd.addColorStop(1, 'rgba(54, 214, 255, 0)');
        ctx.fillStyle = grd;
        ctx.beginPath(); ctx.arc(b.x, b.y, pulse, 0, Math.PI * 2); ctx.fill();
      }
      const bSprKey = b.type === 'campfire'
        ? `bld_campfire_${animFrame4}`
        : b.type === 'arcane_forge'
          ? `bld_forge_${animFrame4}`
          : b.sprite;
      const spr = b.flashTimer > 0 ? getFlashSprite(bSprKey) : getSprite(bSprKey);
      ctx.drawImage(spr, Math.round(b.x - 32), Math.round(b.y - 32));
      if (b.hp < b.maxHp) {
        ctx.fillStyle = '#1A202C';
        ctx.fillRect(b.x - 24, b.y - 38, 48, 5);
        ctx.fillStyle = '#ECC94B';
        ctx.fillRect(b.x - 24, b.y - 38, 48 * (b.hp / b.maxHp), 5);
      }
    }

    // 6. Condensed XP Gems (Viewport-culled & tiered by combined XP!)
    for (let i = 0; i < this.xpGems.length; i++) {
      const g = this.xpGems[i];
      if (g.x < viewMinX || g.x > viewMaxX || g.y < viewMinY || g.y > viewMaxY) continue;
      const sz = g.size || 10;
      const half = sz >> 1;
      const gx = Math.round(g.x);
      const gy = Math.round(g.y);
      if (sz >= 14) {
        ctx.fillStyle = g.color + '44';
        ctx.fillRect(gx - half - 2, gy - half - 2, sz + 4, sz + 4);
      }
      ctx.fillStyle = g.color;
      ctx.fillRect(gx - half, gy - half, sz, sz);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(gx - 2, gy - 2, 4, 4);
      if ((g.count || 1) >= 4 || g.xp >= 120) {
        ctx.font = 'bold 10px monospace';
        ctx.textAlign = 'center';
        ctx.fillStyle = '#000';
        ctx.fillText(`+${Math.round(g.xp)}`, gx + 1, gy - half - 2);
        ctx.fillStyle = g.color;
        ctx.fillText(`+${Math.round(g.xp)}`, gx, gy - half - 3);
      }
    }

    // 7. HD Hero Dash Afterimages
    for (const af of this.afterimages) {
      ctx.save();
      ctx.globalAlpha = (af.life / 0.28) * 0.48;
      ctx.translate(Math.round(af.x), Math.round(af.y));
      if ((af.facing || 1) < 0) ctx.scale(-1, 1);
      ctx.drawImage(getHeroFrameSprite(af.ultId, af.frame || 6, af.colorIdx), -38, -42, 76, 76);
      ctx.restore();
    }

    // 8. Monsters & Bosses (with Ground Contact Shadows, Special Attack Flash, HP Bar, 6-Element Toughness Bars & Active Debuff Timers!)
    for (const m of this.monsters) {
      if (m.dead) continue;
      if (m.x < camX - 140 || m.x > camX + W + 140 || m.y < camY - 140 || m.y > camY + H + 140) continue;

      const sz = m.isBoss ? 96 : 64;
      const half = sz / 2;

      // Ground contact shadow beneath every monster & boss
      ctx.fillStyle = m.isBoss ? 'rgba(0, 0, 0, 0.44)' : 'rgba(0, 0, 0, 0.30)';
      ctx.beginPath();
      ctx.ellipse(m.x, m.y + half * 0.62, m.isBoss ? 36 : 20, m.isBoss ? 13 : 8, 0, 0, Math.PI * 2);
      ctx.fill();

      // Boss Phase 2 Enrage Aura
      if (m.isBoss && m.bossEnraged) {
        ctx.save();
        const ep = 0.35 + 0.25 * Math.sin(performance.now() * 0.015);
        ctx.strokeStyle = `rgba(255, 77, 54, ${ep + 0.35})`;
        ctx.fillStyle = `rgba(255, 45, 25, ${ep * 0.45})`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.radius + 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      // Special Attack Flash Warning Ring + Boss Attack Telegraphs (Beams / Slams / Cones!)
      if (m.specialWindup > 0) {
        ctx.save();
        const pulse = 0.55 + 0.45 * Math.sin(performance.now() * 0.035);
        const tele = m.specialTelegraph;
        if (tele && tele.type === 'beams' && Array.isArray(tele.angles)) {
          ctx.strokeStyle = tele.color || '#FF4D36';
          ctx.globalAlpha = 0.35 + 0.45 * pulse;
          ctx.lineWidth = 10;
          ctx.setLineDash([14, 8]);
          for (const ba of tele.angles) {
            ctx.beginPath();
            ctx.moveTo(m.x, m.y);
            ctx.lineTo(m.x + Math.cos(ba) * (tele.range || 580), m.y + Math.sin(ba) * (tele.range || 580));
            ctx.stroke();
          }
          ctx.setLineDash([]);
        } else if (tele && tele.type === 'slam') {
          ctx.fillStyle = 'rgba(255, 56, 36, 0.18)';
          ctx.strokeStyle = tele.color || '#FF4D36';
          ctx.globalAlpha = 0.5 + 0.45 * pulse;
          ctx.lineWidth = 3.5;
          ctx.beginPath();
          ctx.arc(m.x, m.y, tele.radius || 220, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        } else if (tele && tele.type === 'cone') {
          ctx.fillStyle = 'rgba(255, 170, 0, 0.16)';
          ctx.strokeStyle = tele.color || '#FFAA00';
          ctx.globalAlpha = 0.45 + 0.45 * pulse;
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.moveTo(m.x, m.y);
          ctx.arc(m.x, m.y, tele.range || 480, (tele.angle || 0) - (tele.spread || 0.6), (tele.angle || 0) + (tele.spread || 0.6));
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }

        ctx.globalAlpha = 1;
        ctx.strokeStyle = `rgba(255, 215, 0, ${pulse})`;
        ctx.fillStyle = 'rgba(255, 77, 54, 0.24)';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.radius + 24, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      if (m.effects.glowing > 0) {
        ctx.strokeStyle = '#FFF570';
        ctx.lineWidth = 2;
        ctx.strokeRect(m.x - half, m.y - half, sz, sz);
      }

      const spr = (m.flashTimer > 0 || (m.specialWindup > 0 && Math.floor(performance.now() / 70) % 2 === 0))
        ? getFlashSprite(m.sprite)
        : getSprite(m.sprite);
      ctx.drawImage(spr, Math.round(m.x - half), Math.round(m.y - half));

      // Monster HP Bar
      const bw = m.isBoss ? 110 : 52;
      const bx = Math.round(m.x - bw / 2);
      const by = Math.round(m.y - half - 18);
      ctx.fillStyle = 'rgba(12, 14, 22, 0.88)';
      ctx.fillRect(bx - 1, by - 1, bw + 2, 7);
      ctx.fillStyle = m.isBoss ? '#FF4D36' : '#E53E3E';
      ctx.fillRect(bx, by, bw * Math.max(0, m.hp / m.maxHp), 5);

      if (m.isBoss) {
        ctx.fillStyle = '#FFD700';
        ctx.font = 'bold 12px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`${m.name} (${Math.ceil(m.hp)}/${m.maxHp})`, m.x, by - 6);
      }

      // MANDATORY UI: Monster 6-Element Affinity / Toughness Bars (怪物的元素韌性顯示 + 75% 反應線!)
      const segW = Math.floor(bw / 6);
      const ay = by + 7;
      ELEMENT_KEYS.forEach((ek, idx) => {
        const sx = bx + idx * segW;
        const effMax = getEffectiveMaxAffinity(m, ek);
        const cur = Math.max(0, Math.min(effMax, m.affinity[ek] ?? effMax));
        const ratio = cur / effMax;
        ctx.fillStyle = '#141722';
        ctx.fillRect(sx, ay, segW - 1, 4);
        ctx.fillStyle = ELEMENTS[ek].color;
        ctx.fillRect(sx, ay, Math.max(0, (segW - 1) * ratio), 4);
        // 75% reaction threshold tick mark for classical elements
        if (idx < 4 && ratio < 0.99) {
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(sx + Math.floor((segW - 1) * 0.75), ay, 1, 4);
        }
      });

      // MANDATORY UI: Active Effect Pixel Icons + Exact Countdown Duration on Monster!
      const activeTags = [];
      for (const [ek, metaTag] of Object.entries(EFFECT_LABELS)) {
        if ((m.effects[ek] || 0) > 0.05) {
          activeTags.push({ icon: metaTag.icon, sec: m.effects[ek].toFixed(1), col: metaTag.col });
        }
      }
      if (activeTags.length > 0) {
        const shown = activeTags.slice(0, 4);
        const itemW = 36;
        const startX = m.x - (shown.length * itemW) / 2;
        const iconY = by - (m.isBoss ? 30 : 16);
        ctx.font = 'bold 9px monospace';
        ctx.textAlign = 'left';
        shown.forEach((tg, i) => {
          const ix = Math.round(startX + i * itemW);
          ctx.drawImage(getSprite(tg.icon), ix, iconY, 13, 13);
          ctx.fillStyle = '#000';
          ctx.fillText(`${tg.sec}`, ix + 15, iconY + 11);
          ctx.fillStyle = tg.col || '#FFF570';
          ctx.fillText(`${tg.sec}`, ix + 14, iconY + 10);
        });
      }
    }

    // 9. Summons & Decoys
    for (const s of this.summons) {
      ctx.drawImage(getSprite('summon_bee'), Math.round(s.x - 24), Math.round(s.y - 24), 48, 48);
    }
    for (const d of this.decoys) {
      ctx.save();
      ctx.globalAlpha = 0.55;
      ctx.drawImage(getSprite('player_3_0'), Math.round(d.x - 32), Math.round(d.y - 32));
      ctx.restore();
    }

    // 10. Players (1-5 Co-op Squad)
    for (const p of this.players) {
      this._renderPlayer(ctx, p);
    }

    // 11. Projectiles, Slash Arcs, Rings, Lightning Arcs, Particles & Floating Damage Numbers (Viewport-culled!)
    for (const pr of this.projectiles) {
      if (pr.x < viewMinX - 80 || pr.x > viewMaxX + 80 || pr.y < viewMinY - 80 || pr.y > viewMaxY + 80) continue;
      if (pr.isWaltzEcho && pr.waveHalfWidth > 0) {
        // Render 2-block-wide (128px) glowing violet crescent shockwave!
        ctx.save();
        ctx.translate(pr.x, pr.y);
        ctx.rotate(pr.angle);
        const hw = pr.waveHalfWidth;
        // Outer dark-violet aura wave
        ctx.strokeStyle = 'rgba(155, 77, 255, 0.42)';
        ctx.lineWidth = 22;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-10, -hw);
        ctx.quadraticCurveTo(28, 0, -10, hw);
        ctx.stroke();
        // Mid vibrant amethyst crescent
        ctx.strokeStyle = '#B794F4';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(-6, -hw * 0.94);
        ctx.quadraticCurveTo(24, 0, -6, hw * 0.94);
        ctx.stroke();
        // Inner bright white-violet core edge
        ctx.strokeStyle = '#F3E8FF';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(-2, -hw * 0.85);
        ctx.quadraticCurveTo(22, 0, -2, hw * 0.85);
        ctx.stroke();
        ctx.restore();
        continue;
      }

      ctx.fillStyle = pr.color;
      ctx.beginPath();
      ctx.arc(pr.x, pr.y, pr.radius, 0, Math.PI * 2);
      ctx.fill();
      if (pr.isSpecialFlash) {
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    }

    for (const sa of this.slashArcs) {
      ctx.save();
      ctx.strokeStyle = sa.color;
      ctx.globalAlpha = sa.life / sa.maxLife;
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(sa.x, sa.y, sa.radius * 0.78, sa.angle - 0.9, sa.angle + 0.9);
      ctx.stroke();
      ctx.restore();
    }

    for (const rg of this.rings) {
      const prog = 1 - rg.life / rg.maxLife;
      ctx.save();
      ctx.strokeStyle = rg.color;
      ctx.globalAlpha = rg.life / rg.maxLife;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(rg.x, rg.y, rg.maxRadius * prog, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    for (const la of this.lightningArcs) {
      ctx.save();
      ctx.strokeStyle = la.color;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(la.x1, la.y1);
      const mx = (la.x1 + la.x2) / 2 + (Math.random() - 0.5) * 26;
      const my = (la.y1 + la.y2) / 2 + (Math.random() - 0.5) * 26;
      ctx.lineTo(mx, my);
      ctx.lineTo(la.x2, la.y2);
      ctx.stroke();
      ctx.restore();
    }

    for (const pt of this.particles) {
      if (pt.x < viewMinX || pt.x > viewMaxX || pt.y < viewMinY || pt.y > viewMaxY) continue;
      ctx.fillStyle = pt.color;
      ctx.fillRect(Math.round(pt.x), Math.round(pt.y), pt.size, pt.size);
    }

    for (const ft of this.floatingTexts) {
      if (ft.x < viewMinX || ft.x > viewMaxX || ft.y < viewMinY || ft.y > viewMaxY) continue;
      ctx.save();
      ctx.globalAlpha = Math.min(1, ft.life / ft.maxLife + 0.2);
      ctx.font = ft.bold ? 'bold 15px sans-serif' : 'bold 12px monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#000000';
      ctx.fillText(ft.text, Math.round(ft.x) + 1, Math.round(ft.y) + 1);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, Math.round(ft.x), Math.round(ft.y));
      ctx.restore();
    }

    // 12. World-Space Bouncing Arrow Beacons for Active Tactical Pings!
    for (const pg of this.pings) {
      const bounce = Math.sin(performance.now() * 0.01) * 7;
      const pulseR = 18 + ((1 - (pg.life % 1.0)) * 28);
      ctx.save();
      ctx.strokeStyle = pg.color;
      ctx.lineWidth = 2.5;
      ctx.globalAlpha = Math.min(1, pg.life);
      ctx.beginPath();
      ctx.arc(pg.x, pg.y, pulseR, 0, Math.PI * 2);
      ctx.stroke();

      // Downward pointing bold arrow above ping spot
      const ay = pg.y - 22 + bounce;
      ctx.fillStyle = pg.color;
      ctx.strokeStyle = '#090C14';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(pg.x, ay + 14);
      ctx.lineTo(pg.x - 11, ay - 4);
      ctx.lineTo(pg.x - 4, ay - 4);
      ctx.lineTo(pg.x - 4, ay - 16);
      ctx.lineTo(pg.x + 4, ay - 16);
      ctx.lineTo(pg.x + 4, ay - 4);
      ctx.lineTo(pg.x + 11, ay - 4);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      ctx.font = 'bold 12px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#000';
      ctx.fillText(pg.name, pg.x + 1, ay - 21);
      ctx.fillStyle = pg.color;
      ctx.fillText(pg.name, pg.x, ay - 22);
      ctx.restore();
    }

    ctx.restore();

    // 12B. Biome Atmosphere Motes (26 pooled drifting fireflies / spores / crystal sparkles / void embers) + Cinematic Vignette!
    this._renderBiomeAtmosphere(ctx, W, H, lp, dt);

    // 13. Screen-Space Directional Arrows for Off-Screen Teammates & Active Pings!
    this._renderTeammateAndPingArrows(ctx, W, H, camX, camY);

    // Render Minimap in Top-Right (throttled to ~15 Hz to eliminate redundant 60fps crystal/tile redraws!)
    this.minimapTimer = (this.minimapTimer || 0) + dt;
    if (this.minimapTimer >= 0.066) {
      this.minimapTimer = 0;
      this._renderMinimap();
    }
  }

  _drawDirectionalArrowBadge(ctx, cx, cy, ang, color, label, subLabel, avatarSpriteKey = null, urgent = false) {
    ctx.save();
    const pulse = urgent ? (1 + 0.14 * Math.sin(performance.now() * 0.016)) : 1;
    ctx.translate(cx, cy);
    ctx.scale(pulse, pulse);

    // Rotated Directional Arrowhead pointing toward target
    ctx.save();
    ctx.rotate(ang);
    ctx.fillStyle = color;
    ctx.strokeStyle = '#090C14';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(28, 0);
    ctx.lineTo(10, -11);
    ctx.lineTo(14, 0);
    ctx.lineTo(10, 11);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Circular Avatar / Icon Hub
    ctx.fillStyle = 'rgba(13, 18, 30, 0.92)';
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, 0, 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    if (avatarSpriteKey) {
      ctx.drawImage(getSprite(avatarSpriteKey), -13, -13, 26, 26);
    } else {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(0, 0, 6, 0, Math.PI * 2);
      ctx.fill();
    }

    // Crisp Name & Distance Tag
    ctx.font = 'bold 11px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(8, 11, 20, 0.88)';
    const tagW = Math.max(58, ctx.measureText(label).width + 12);
    ctx.fillRect(-tagW / 2, 18, tagW, subLabel ? 26 : 15);
    ctx.strokeStyle = color + '88';
    ctx.lineWidth = 1;
    ctx.strokeRect(-tagW / 2, 18, tagW, subLabel ? 26 : 15);

    ctx.fillStyle = color;
    ctx.fillText(label, 0, 29);
    if (subLabel) {
      ctx.fillStyle = '#EDF2F7';
      ctx.font = 'bold 10px monospace';
      ctx.fillText(subLabel, 0, 41);
    }
    ctx.restore();
  }

  _clampWorldTargetToScreenEdge(wx, wy, camX, camY, W, H) {
    const sx = wx - camX;
    const sy = wy - camY;
    const padLeft = 68, padRight = 68, padTop = 74, padBottom = 92;
    const onScreen = sx >= padLeft && sx <= W - padRight && sy >= padTop && sy <= H - padBottom;
    const cx = W / 2, cy = H / 2;
    const dx = sx - cx, dy = sy - cy;
    const ang = Math.atan2(dy, dx);
    if (onScreen) return { onScreen: true, x: sx, y: sy, ang };

    const halfW = (W / 2) - 72;
    const halfH = (H / 2) - 86;
    const cos = Math.cos(ang), sin = Math.sin(ang);
    const scaleX = Math.abs(cos) > 0.0001 ? halfW / Math.abs(cos) : Infinity;
    const scaleY = Math.abs(sin) > 0.0001 ? halfH / Math.abs(sin) : Infinity;
    const t = Math.min(scaleX, scaleY);
    return {
      onScreen: false,
      x: cx + cos * t,
      y: cy + sin * t,
      ang
    };
  }

  _renderTeammateAndPingArrows(ctx, W, H, camX, camY) {
    const lp = this.localPlayer;
    if (!lp) return;

    // 1. Off-Screen (or Downed) Teammate Directional Arrows!
    for (const p of this.players) {
      if (p === lp) continue;
      const distBlocks = Math.round(Math.hypot(p.x - lp.x, p.y - lp.y) / TILE_SIZE);
      const edge = this._clampWorldTargetToScreenEdge(p.x, p.y, camX, camY, W, H);
      if (!edge.onScreen || p.downed) {
        const col = p.downed ? '#FF4D36' : PLAYER_COLORS[(p.colorIdx || 0) % PLAYER_COLORS.length];
        const ax = edge.onScreen ? edge.x : edge.x;
        const ay = edge.onScreen ? edge.y - 62 : edge.y;
        const lbl = p.downed ? `救援 ${p.name}` : p.name;
        const sub = `${distBlocks}m · ${Math.ceil(p.hp)}HP`;
        this._drawDirectionalArrowBadge(
          ctx, ax, ay, edge.ang, col, lbl, sub,
          `player_${p.colorIdx || 0}_0`, Boolean(p.downed)
        );
      }
    }

    // 2. Active Tactical Ping Directional Arrows!
    for (const pg of this.pings) {
      const distBlocks = Math.round(Math.hypot(pg.x - lp.x, pg.y - lp.y) / TILE_SIZE);
      const edge = this._clampWorldTargetToScreenEdge(pg.x, pg.y, camX, camY, W, H);
      if (!edge.onScreen) {
        this._drawDirectionalArrowBadge(
          ctx, edge.x, edge.y, edge.ang,
          pg.color || '#FFD700',
          `📍 ${pg.name}`,
          `${distBlocks}m`,
          `player_${pg.colorIdx || 0}_0`,
          true
        );
      }
    }
  }

  _renderBiomeAtmosphere(ctx, W, H, lp, dt) {
    const biome = this.world.getBiomeAtPx(lp.x, lp.y);
    const biomeColors = ['#fef08a', '#5eead4', '#90cdf4', '#c4b5fd'];
    const col = biomeColors[biome] || '#fef08a';
    if (!this._ambientMotes) {
      this._ambientMotes = Array.from({ length: 26 }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        vx: (Math.random() - 0.5) * 26,
        vy: -10 - Math.random() * 18,
        r: 1.4 + Math.random() * 2.2,
        ph: Math.random() * Math.PI * 2
      }));
    }
    const t = performance.now() * 0.0025;
    ctx.save();
    for (let i = 0; i < this._ambientMotes.length; i++) {
      const mt = this._ambientMotes[i];
      mt.x = (mt.x + (mt.vx + Math.sin(t + mt.ph) * 14) * dt + W) % W;
      mt.y = (mt.y + mt.vy * dt + H) % H;
      const a = 0.24 + 0.36 * (0.5 + 0.5 * Math.sin(t * 1.8 + mt.ph));
      ctx.globalAlpha = a;
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(mt.x, mt.y, mt.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    // Soft atmospheric border vignette for dramatic depth
    if (!this._vignetteGrad || this._vignetteW !== W || this._vignetteH !== H) {
      this._vignetteW = W; this._vignetteH = H;
      const vg = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.36, W / 2, H / 2, Math.max(W, H) * 0.72);
      vg.addColorStop(0, 'rgba(0,0,0,0)');
      vg.addColorStop(1, 'rgba(6, 5, 12, 0.38)');
      this._vignetteGrad = vg;
    }
    ctx.fillStyle = this._vignetteGrad;
    ctx.fillRect(0, 0, W, H);
    ctx.restore();
  }

  _renderPlayer(ctx, p) {
    ctx.save();
    if (p.downed) ctx.globalAlpha = 0.4;
    else if (p.computed?.invisible) ctx.globalAlpha = 0.46;

    // Crisp soft ground contact shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.38)';
    ctx.beginPath();
    ctx.ellipse(p.x, p.y + 24, 20, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    // Glowing Taunt Halo
    if (p.computed?.selfGlowing && !p.downed) {
      ctx.strokeStyle = '#FFF570';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 30, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Shield Guard / Parry Aura
    if (p.shieldGuardTimer > 0) {
      ctx.strokeStyle = p.parryWindowTimer > 0 ? '#FFD700' : '#63B3ED';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(p.x, p.y, 34, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Pegasus Mount
    if (p.effects?.pegasus_mount > 0) {
      ctx.drawImage(getSprite('mount_pegasus'), Math.round(p.x - 32), Math.round(p.y - 16));
    }

    // High-Resolution 64x64 16-Frame Hero Sprite (rendered crisply at 76x76 with directional flip!)
    const heroFrame = this._resolveHeroFrame(p);
    const heroSpr = getHeroFrameSprite(p.ultimateId, heroFrame, p.colorIdx);
    ctx.save();
    ctx.translate(Math.round(p.x), Math.round(p.y));
    if ((p.facing || 1) < 0) ctx.scale(-1, 1);
    ctx.drawImage(heroSpr, -38, -42, 76, 76);
    ctx.restore();

    // Held Mainhand Weapon & Offhand Shield Sprite (96x96 HD models + dynamic attack lunge!)
    const wpn = p.computed?.mainWpn;
    if (wpn && !p.downed) {
      const aim = p === this.localPlayer ? this.getAimAngle(p) : (p.remoteAim || 0);
      const mhSpr = wpn.id === 'bladed_shield' ? `shd_bladed_${p.bladedShieldElement || 'fire'}` : wpn.sprite;
      const atkProg = (p.atkAnimTimer || 0) > 0 ? Math.sin((1 - p.atkAnimTimer / 0.28) * Math.PI) : 0;
      const thrust = 20 + atkProg * 12;
      const swingRot = atkProg * 0.55;
      ctx.save();
      ctx.translate(p.x + Math.cos(aim) * thrust, p.y + Math.sin(aim) * thrust);
      ctx.rotate(aim + Math.PI / 4 + swingRot);
      ctx.drawImage(getSprite(mhSpr), -25, -25, 50, 50);
      ctx.restore();
    }
    const off = p.computed?.offWpn;
    if (off && !p.downed) {
      const shdSpr = off.id === 'bladed_shield' ? `shd_bladed_${p.bladedShieldElement || 'fire'}` : off.sprite;
      ctx.drawImage(getSprite(shdSpr), Math.round(p.x - 34), Math.round(p.y - 10), 38, 38);
    }

    // Orbiting Fireballs (Staff of Inferno)
    if ((p.orbitFireballs || 0) > 0) {
      for (let i = 0; i < p.orbitFireballs; i++) {
        const a = (p._orbitAng || 0) + (i * Math.PI * 2) / p.orbitFireballs;
        ctx.fillStyle = '#FF4D36';
        ctx.beginPath();
        ctx.arc(p.x + Math.cos(a) * 44, p.y + Math.sin(a) * 44, 7, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Bow Charge Bar
    if (p === this.localPlayer && p.bowCharge > 0.02 && wpn?.category === 'bow') {
      const req = getEffectiveBowLoadTime(p);
      const pct = Math.min(1, p.bowCharge / Math.max(0.08, req));
      ctx.fillStyle = '#1A202C';
      ctx.fillRect(p.x - 24, p.y + 30, 48, 6);
      ctx.fillStyle = pct >= 0.99 ? '#FFD700' : '#63B3ED';
      ctx.fillRect(p.x - 24, p.y + 30, 48 * pct, 6);
    }

    // Teammate Overhead Colored Marker Arrow + HP Bar + Nameplate
    if (p !== this.localPlayer || p.downed) {
      const pCol = p.downed ? '#FC8181' : PLAYER_COLORS[(p.colorIdx || 0) % PLAYER_COLORS.length];
      // Overhead chevron arrow
      ctx.fillStyle = pCol;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y - 34);
      ctx.lineTo(p.x - 6, p.y - 42);
      ctx.lineTo(p.x + 6, p.y - 42);
      ctx.closePath();
      ctx.fill();

      // Teammate mini HP bar
      ctx.fillStyle = '#0D111A';
      ctx.fillRect(p.x - 20, p.y - 49, 40, 4);
      ctx.fillStyle = pCol;
      ctx.fillRect(p.x - 20, p.y - 49, 40 * Math.max(0, p.hp / Math.max(1, p.maxHp)), 4);

      ctx.fillStyle = '#000';
      ctx.font = 'bold 11px sans-serif';
      ctx.textAlign = 'center';
      const txt = p.downed ? `${p.name} [救援 ${(p.reviveProgress || 0).toFixed(0)}/10]` : p.name;
      ctx.fillText(txt, p.x + 1, p.y - 52);
      ctx.fillStyle = pCol;
      ctx.fillText(txt, p.x, p.y - 53);
    }

    ctx.restore();
  }

  _renderMinimap() {
    const mctx = this.mctx;
    const mw = this.minimapCanvas.width;
    const mh = this.minimapCanvas.height;
    mctx.clearRect(0, 0, mw, mh);

    // Biome rings background
    mctx.fillStyle = '#20192b'; // Ruin outer
    mctx.fillRect(0, 0, mw, mh);
    const cx = mw / 2, cy = mh / 2;
    const scale = mw / WORLD_PX;

    mctx.fillStyle = '#3a3842';
    mctx.beginPath(); mctx.arc(cx, cy, 42 * TILE_SIZE * scale, 0, Math.PI * 2); mctx.fill();
    mctx.fillStyle = '#1e3d2b';
    mctx.beginPath(); mctx.arc(cx, cy, 27 * TILE_SIZE * scale, 0, Math.PI * 2); mctx.fill();
    mctx.fillStyle = '#2e5736';
    mctx.beginPath(); mctx.arc(cx, cy, 14 * TILE_SIZE * scale, 0, Math.PI * 2); mctx.fill();

    // Crystal veins on minimap
    for (const r of this.world.resources) {
      if (r.kind.startsWith('crystal_')) {
        const ek = r.kind.replace('crystal_', '');
        mctx.fillStyle = ELEMENTS[ek]?.color || '#FFF';
        mctx.fillRect(r.x * scale - 1, r.y * scale - 1, 2, 2);
      }
    }

    // Buildings
    for (const b of this.buildings) {
      mctx.fillStyle = '#68D391';
      mctx.fillRect(b.x * scale - 2, b.y * scale - 2, 4, 4);
    }

    // Monsters & Bosses
    for (const m of this.monsters) {
      if (m.dead) continue;
      if (m.isBoss) {
        mctx.fillStyle = '#FFD700';
        mctx.fillRect(m.x * scale - 3, m.y * scale - 3, 7, 7);
      } else {
        mctx.fillStyle = '#FC8181';
        mctx.fillRect(m.x * scale - 1, m.y * scale - 1, 2, 2);
      }
    }

    // Co-op Players on Minimap (Colored by slot + white ring on local player)
    for (const p of this.players) {
      const col = PLAYER_COLORS[(p.colorIdx || 0) % PLAYER_COLORS.length];
      mctx.fillStyle = p.downed ? '#FF2222' : col;
      mctx.beginPath();
      mctx.arc(p.x * scale, p.y * scale, p === this.localPlayer ? 4 : 3.2, 0, Math.PI * 2);
      mctx.fill();
      if (p === this.localPlayer) {
        mctx.strokeStyle = '#FFFFFF';
        mctx.lineWidth = 1.5;
        mctx.stroke();
      }
    }

    // Active Ping Radar Rings on Minimap!
    for (const pg of this.pings) {
      const r = 3 + ((1 - (pg.life % 1.0)) * 8);
      mctx.strokeStyle = pg.color || '#FFD700';
      mctx.lineWidth = 1.5;
      mctx.beginPath();
      mctx.arc(pg.x * scale, pg.y * scale, r, 0, Math.PI * 2);
      mctx.stroke();
    }
  }
}
