// Fancy Icon-First UI Controller for Devas Chronicles (v2.0)
// Features:
// - Authentic Devas-Resource-Pack 3D Baked Icons & Pixel Art (icons instead of words!)
// - Exact 9-Slot Deck: 3 Main Hand (0 = Fist 1 DMG) + 2 Offhand + 3 Shared Gadget/Spell + 1 Ability Item + Unlimited Perks
// - Quick Main/Offhand Swap ([V] / ⇄ / Mouse Wheel / Click)
// - Strict Scroll Position Preservation (selecting/equipping/removing NEVER jumps to top!)

import {
  MAX_COST, MAX_MAIN_WEAPONS, MAX_OFFHANDS, MAX_TACTICAL_SLOTS, MAX_ABILITY_ITEMS,
  RARITY, SIX_STATS, MATERIALS, RESONANCE_CAP, ELEMENTS, PLAYER_COLORS, TILE_SIZE
} from '../constants.js';
import { getIconUrl } from '../graphics/pixelArt.js';
import {
  WEAPONS, WEAPON_MAP, FIST_WEAPON, getWeaponAbilityList, getWeaponStatLine
} from '../data/weapons.js';
import {
  PERKS, PERK_MAP, SIGNATURES, SIGNATURE_MAP,
  ABILITY_ITEMS, ABILITY_ITEM_MAP, SPELLS, SPELL_MAP, GADGET_MAP, ULTIMATES, ULTIMATE_MAP
} from '../data/items_perks.js';
import { BUILDINGS, BUILDING_MAP, CRAFTING_RECIPES } from '../data/recipes_buildings.js';
import { computeLoadoutCost, canFitInCost, getMetaSkillPointBudget } from '../engine/statsEngine.js';
import {
  saveMetaSave, getAllocatedMetaPoints, allocateMetaStat, resetMetaStats,
  validateStartingLoadout, getMetaXpRequired
} from '../systems/metaSaveSystem.js';
import { hasResources, isNearArcaneForge, executeCraftingRecipe } from '../systems/buildCraftSystem.js';
import { triggerShieldBlockKey, triggerWeaponSkillE, triggerTacticalSlot } from '../systems/combatSystem.js';
import { EFFECT_LABELS } from '../game.js';

const ico = (key, sizeCls = 'sm') =>
  `<img class="px-icon ${sizeCls}" src="${getIconUrl(key)}" alt="" draggable="false" />`;

export class DevasUIController {
  constructor(meta, net, onStartRun) {
    this.meta = meta;
    this.net = net;
    this.onStartRun = onStartRun;
    this.game = null;

    this.activeMetaTab = 'armory';
    this.armoryFilter = 'all'; // 'all' | 'melee' | 'bow' | 'wand' | 'shield' | 'extras'
    this.activeShopSub = 'perk';
    this.bpFilter = 'all';     // 'all' | 'weapon' | 'tactical' | 'ability' | 'perk'
    this.selectedTacSlot = 0;  // 0, 1, 2 target slot for Gadget/Spell swap

    this.inspectedArmory = { kind: 'weapon', id: 'broken_odachi' };
    this.inspectedShopId = PERKS[0]?.id || null;
    this.inspectedBuildId = BUILDINGS[0]?.id || null;
    this.inspectedCraftId = CRAFTING_RECIPES[0]?.id || null;
    this.inspectedBp = null;

    this.activeInRunPanel = null; // 'backpack' | 'build' | 'craft' | null
    this.capturingKeyFor = null;
    this.aiCompanions = 0;

    this._lastHotbarHtml = '';
    this._lastEffectsHtml = '';
    this._lastResHtml = '';
    this._lastSquadHtml = '';

    this._bindDom();
    this._updateLobbyRosterUi();
    this.renderMetaHub();
  }

  attachGame(game) {
    this.game = game;
  }

  // Preserves scrollTop across ALL scrollable containers so selecting/removing NEVER jumps to top!
  _withPreservedScroll(fn) {
    const scrollMap = new Map();
    document.querySelectorAll('[data-scroll-id]').forEach(el => {
      scrollMap.set(el.dataset.scrollId, el.scrollTop);
    });
    fn();
    document.querySelectorAll('[data-scroll-id]').forEach(el => {
      const id = el.dataset.scrollId;
      if (scrollMap.has(id)) {
        el.scrollTop = scrollMap.get(id);
      }
    });
  }

  _bindDom() {
    this.elHub = document.getElementById('meta-hub');
    this.elHud = document.getElementById('inrun-hud');
    this.elPanelOverlay = document.getElementById('inrun-panel-overlay');
    this.elPanelContent = document.getElementById('inrun-panel-content');
    this.elLevelModal = document.getElementById('levelup-modal');
    this.elSettlementModal = document.getElementById('settlement-modal');
    this.elToast = document.getElementById('toast-banner');

    // Inject static pixel icons into index.html placeholders
    document.querySelectorAll('[data-ico]').forEach(el => {
      el.innerHTML = ico(el.dataset.ico, 'sm');
    });

    // Meta tab switcher
    document.querySelectorAll('[data-meta-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.activeMetaTab = btn.dataset.metaTab;
        document.querySelectorAll('[data-meta-tab]').forEach(b => b.classList.toggle('active', b === btn));
        this.renderMetaHub();
      });
    });

    // Co-op Room & Host-Only Start Run controls
    document.getElementById('inp-player-name').addEventListener('change', (e) => {
      const clean = e.target.value.trim().slice(0, 16) || '冒險者';
      this.meta.playerName = clean;
      saveMetaSave(this.meta);
      this.net.localName = clean;
      if (this.net.connected) {
        this.net.send({ type: 'update_profile', name: clean });
      }
    });

    document.getElementById('btn-host-room').addEventListener('click', () => {
      const code = document.getElementById('inp-room-code').value.trim() || 'DEVAS1';
      this.meta.playerName = document.getElementById('inp-player-name').value.trim() || this.meta.playerName;
      saveMetaSave(this.meta);
      this.net.connectRoom(code, this.meta.playerName, true, (st) => this.setLobbyStatus(st));
    });

    document.getElementById('btn-join-room').addEventListener('click', () => {
      const code = document.getElementById('inp-room-code').value.trim() || 'DEVAS1';
      this.meta.playerName = document.getElementById('inp-player-name').value.trim() || this.meta.playerName;
      saveMetaSave(this.meta);
      this.net.connectRoom(code, this.meta.playerName, false, (st) => this.setLobbyStatus(st));
    });

    document.getElementById('btn-leave-room').addEventListener('click', () => {
      this.net.disconnect();
      this.setLobbyStatus('已離開房間，切換回單人模式');
      this._updateLobbyRosterUi();
    });

    document.getElementById('sel-ai-companions').addEventListener('change', (e) => {
      this.aiCompanions = Number(e.target.value || 0);
    });

    document.getElementById('btn-start-run').addEventListener('click', () => {
      if (this.net.connected && !this.net.isHost) {
        this.showToast('⚠️ 只有房主 (👑 Room Owner) 可以開始遊戲！');
        return;
      }
      const runSeed = Math.floor(100000 + Math.random() * 899999);
      if (this.net.connected) {
        // Authoritative Server/Host broadcast starts ALL connected players together!
        this.net.requestHostStartRun(runSeed);
      } else {
        this._enterRunWithSeed(runSeed, []);
      }
    });

    this.net.onError = (errMsg) => {
      this.showToast(`⚠️ ${errMsg}`);
      this._updateLobbyRosterUi();
    };

    this.net.onRosterChange = (peers, isHost, roster) => {
      if (!this.net.connected) {
        this.setLobbyStatus('單人模式就緒');
      } else {
        const owner = (roster || []).find(r => r.isHost);
        this.setLobbyStatus(
          `房號 [${this.net.roomCode}] · ${roster.length}/5P · 房主: ${owner?.name || '房主'}`
        );
      }
      this._updateLobbyRosterUi();
    };

    // Clickable Squad List Delegation -> Arrow Ping Teammate Direction!
    document.getElementById('hud-squad-list').addEventListener('click', (e) => {
      const card = e.target.closest('[data-ping-player]');
      if (!card || !this.game?.running) return;
      this.game.pingPlayerDirection(card.dataset.pingPlayer);
    });

    // Quick HUD buttons
    document.getElementById('hud-btn-build').addEventListener('click', () => this.togglePanel('build'));
    document.getElementById('hud-btn-craft').addEventListener('click', () => this.togglePanel('craft'));
    document.getElementById('hud-btn-backpack').addEventListener('click', () => this.togglePanel('backpack'));
    document.getElementById('hud-btn-retreat').addEventListener('click', () => {
      if (this.game?.running) {
        this.game.finishRun(false, '主動撤離結算（當局已鍛造史詩以下裝備、首領共鳴與局外經驗全數保留）！');
      }
    });

    // Clickable Bottom Hotbar Delegation!
    document.getElementById('hud-hotbar-slots').addEventListener('click', (e) => {
      const slotEl = e.target.closest('[data-hot-act]');
      if (!slotEl || !this.game?.running || !this.game.localPlayer) return;
      const act = slotEl.dataset.hotAct;
      const p = this.game.localPlayer;
      if (act.startsWith('main:')) {
        const idx = Number(act.split(':')[1]);
        if (p.loadout.mainWeapons[idx]) {
          p.activeMainIdx = idx;
          p.bowCharge = 0;
          this.game.recomputePlayer(p);
        }
      } else if (act.startsWith('off:')) {
        const idx = Number(act.split(':')[1]);
        if (p.loadout.offhands[idx]) {
          p.activeOffhandIdx = idx;
          this.game.recomputePlayer(p);
        }
      } else if (act === 'swap_hands') {
        this.game.quickSwapMainAndOffhand(p);
      } else if (act === 'block_f') {
        triggerShieldBlockKey(p, this.game);
      } else if (act === 'skill_e') {
        triggerWeaponSkillE(p, this.game.getAimAngle(p), this.game);
      } else if (act.startsWith('tac:')) {
        const idx = Number(act.split(':')[1]);
        triggerTacticalSlot(p, idx, this.game.getAimAngle(p), this.game);
      } else if (act === 'toggle_aim') {
        this.game.autoAim = !this.game.autoAim;
      } else if (act === 'toggle_auto') {
        this.game.autoAttack = !this.game.autoAttack;
      } else if (act === 'ping_dir') {
        this.game.triggerCursorPing();
      }
    });
  }

  _updateLobbyRosterUi() {
    const strip = document.getElementById('coop-roster-strip');
    const btnStart = document.getElementById('btn-start-run');
    const btnLeave = document.getElementById('btn-leave-room');
    const aiLbl = document.getElementById('lbl-ai-companions');
    if (!strip || !btnStart) return;

    if (!this.net.connected) {
      strip.innerHTML = '';
      btnLeave?.classList.add('hidden');
      aiLbl?.classList.remove('hidden');
      btnStart.disabled = false;
      btnStart.textContent = 'START RUN 出擊';
      return;
    }

    btnLeave?.classList.remove('hidden');
    // Only Room Owner configures AI fill count
    if (aiLbl) aiLbl.classList.toggle('hidden', !this.net.isHost);

    const roster = this.net.roster || [];
    const slots = [];
    for (let i = 0; i < 5; i++) {
      const member = roster[i];
      if (member) {
        const col = PLAYER_COLORS[(member.colorIdx ?? i) % PLAYER_COLORS.length];
        const isMe = member.playerId === this.net.playerId;
        slots.push(`
          <span class="roster-slot ${member.isHost ? 'host' : ''}" style="border-color:${member.isHost ? '#ffd700' : col}">
            ${ico(`player_${(member.colorIdx ?? i) % 5}_0`, 'xs')}
            <span style="color:${col}">${member.isHost ? '👑 ' : ''}${member.name}${isMe ? ' (你)' : ''}</span>
          </span>
        `);
      } else {
        slots.push(`<span class="roster-slot empty">空位 ${i + 1}</span>`);
      }
    }
    strip.innerHTML = slots.join('');

    if (this.net.isHost) {
      btnStart.disabled = false;
      btnStart.textContent = `👑 房主開始遊戲 (${roster.length}/5P)`;
    } else {
      btnStart.disabled = true;
      btnStart.textContent = '🔒 等待房主開始遊戲...';
    }
  }

  _enterRunWithSeed(seed, roster = []) {
    this.meta.playerName = document.getElementById('inp-player-name').value.trim() || this.meta.playerName;
    validateStartingLoadout(this.meta);
    saveMetaSave(this.meta);
    this.elHub.classList.add('hidden');
    this.elHud.classList.remove('hidden');
    this._lastHotbarHtml = '';
    this._lastSquadHtml = '';
    const aiCount = (!this.net.connected || this.net.isHost) ? this.aiCompanions : 0;
    this.onStartRun({ aiCompanions: aiCount, seed, roster });
  }

  setLobbyStatus(txt) {
    const el = document.getElementById('coop-status-text');
    if (el) el.textContent = txt;
  }

  showToast(msg) {
    if (!this.elToast) return;
    this.elToast.textContent = msg;
    this.elToast.classList.remove('hidden');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => this.elToast.classList.add('hidden'), 3800);
  }

  isCapturingKeybind(e) {
    if (!this.capturingKeyFor) return false;
    e.preventDefault();
    if (e.code !== 'Escape') {
      this.meta.keybinds[this.capturingKeyFor] = e.code;
      saveMetaSave(this.meta);
    }
    this.capturingKeyFor = null;
    this.renderMetaHub();
    return true;
  }

  // ===================== META HUB RENDERING (SCROLL-LOCKED & ICON-FIRST) =====================
  renderMetaHub() {
    this._withPreservedScroll(() => {
      validateStartingLoadout(this.meta);
      const nameInput = document.getElementById('inp-player-name');
      if (document.activeElement !== nameInput) {
        nameInput.value = this.meta.playerName || '冒險者';
      }
      const reqXp = getMetaXpRequired(this.meta.metaLevel);
      const costUsed = computeLoadoutCost(this.meta.startingLoadout);
      document.getElementById('meta-header-stats').innerHTML = `
        <span class="pill gold">${ico('ico_gold', 'xs')} <b>${this.meta.gold}</b></span>
        <span class="pill xp">${ico('hud_ult', 'xs')} <b>Lv.${this.meta.metaLevel}</b> <small>(${Math.floor(this.meta.metaXp)}/${reqXp})</small></span>
        <span class="pill cost ${costUsed >= MAX_COST ? 'warn' : ''}">${ico('ico_cost', 'xs')} <b>${costUsed}/${MAX_COST}</b></span>
        <span class="pill">${ico('eff_sword', 'xs')} 首領 <b>${this.meta.totalBossKills || 0}</b></span>
      `;

      const body = document.getElementById('meta-tab-body');
      if (this.activeMetaTab === 'armory') {
        this._renderMetaArmoryTab(body);
      } else if (this.activeMetaTab === 'stats_ult') {
        this._renderMetaStatsAndUltTab(body);
      } else if (this.activeMetaTab === 'shop') {
        this._renderMetaShopTab(body);
      } else if (this.activeMetaTab === 'settings') {
        this._renderMetaSettingsTab(body);
      }
    });
  }

  // Swap Main Hand[0] <-> Offhand[0] inside Meta Hub Armory
  _quickSwapMetaHands() {
    const lo = this.meta.startingLoadout;
    const mId = lo.mainWeapons[0] || null;
    const oId = lo.offhands[0] || null;
    const mWpn = mId ? WEAPON_MAP[mId] : null;
    if (mId && oId) {
      if (mWpn?.offhandCapable) {
        lo.mainWeapons[0] = oId;
        lo.offhands[0] = mId;
      } else if (lo.mainWeapons.length < MAX_MAIN_WEAPONS) {
        lo.offhands.splice(0, 1);
        lo.mainWeapons.unshift(oId);
      } else {
        return this.showToast(`${mWpn?.name} 為雙手武器，無法置入副手`);
      }
    } else if (!mId && oId) {
      lo.offhands.splice(0, 1);
      lo.mainWeapons.push(oId);
    } else if (mId && !oId) {
      if (mWpn?.offhandCapable) {
        lo.mainWeapons.splice(0, 1);
        lo.offhands.push(mId);
      } else {
        return this.showToast(`${mWpn?.name} 無法置入副手`);
      }
    }
    saveMetaSave(this.meta);
    this.renderMetaHub();
  }

  _renderMetaArmoryTab(container) {
    const lo = this.meta.startingLoadout;
    const costUsed = computeLoadoutCost(lo);
    const costPct = Math.min(100, (costUsed / MAX_COST) * 100);

    // 1. 3 Main Hand Visual Slots (Slot 0 shows Fist when all 3 empty!)
    const mainSlotsHtml = [0, 1, 2].map(idx => {
      const wId = lo.mainWeapons[idx];
      if (wId && WEAPON_MAP[wId]) {
        const w = WEAPON_MAP[wId];
        const col = w.nameColor || RARITY[w.rarity].color;
        return `
          <div class="vis-slot" style="border-color:${col}; box-shadow:0 0 10px ${RARITY[w.rarity].glow}" data-insp="weapon:${w.id}" title="${w.name} (${w.cost} Cost)">
            <span class="slot-key">${idx + 1}</span>
            ${ico(w.sprite, 'md')}
            <span class="slot-cost">${w.cost}C</span>
            <button class="slot-rm" data-unequip-main="${idx}" title="卸下">✕</button>
          </div>
        `;
      }
      if (idx === 0 && lo.mainWeapons.length === 0) {
        return `
          <div class="vis-slot fist-active" data-insp="weapon:fist" title="徒手拳擊 (1 DMG · 0 Cost)">
            <span class="slot-key">1</span>
            ${ico('wpn_fist', 'md')}
            <span class="slot-cost">0C</span>
          </div>
        `;
      }
      return `<div class="vis-slot empty" title="空主手槽 [${idx + 1}]"><span class="slot-key">${idx + 1}</span></div>`;
    }).join('');

    // 2. 2 Offhand Visual Slots
    const offSlotsHtml = [0, 1].map(idx => {
      const oId = lo.offhands[idx];
      if (oId && WEAPON_MAP[oId]) {
        const w = WEAPON_MAP[oId];
        const col = w.nameColor || RARITY[w.rarity].color;
        return `
          <div class="vis-slot" style="border-color:${col}" data-insp="weapon:${w.id}" title="副手 ${idx + 1}: ${w.name}">
            <span class="slot-key">X${idx + 1}</span>
            ${ico(w.sprite, 'md')}
            <span class="slot-cost">${w.cost}C</span>
            <button class="slot-rm" data-unequip-off="${idx}" title="卸下">✕</button>
          </div>
        `;
      }
      return `<div class="vis-slot empty" title="空副手槽"><span class="slot-key">X${idx + 1}</span>${ico('cat_shield', 'xs')}</div>`;
    }).join('');

    // 3. 3 Shared Gadget / Spell Slots (Meta Hub pre-equips up to 3 Spells; Gadgets join in-run!)
    const tacSlotsHtml = [0, 1, 2].map(idx => {
      const sId = lo.spells[idx];
      if (sId && SPELL_MAP[sId]) {
        const sp = SPELL_MAP[sId];
        return `
          <div class="vis-slot" style="border-color:${sp.color}" data-insp="spell:${sp.id}" title="${sp.name} (${sp.cost} Cost)">
            <span class="slot-key">${idx + 4}</span>
            ${ico(sp.icon, 'md')}
            <span class="slot-cost">${sp.cost}C</span>
            <button class="slot-rm" data-unequip-spell="${sId}" title="卸下">✕</button>
          </div>
        `;
      }
      return `<div class="vis-slot empty" title="道具/法術共用槽 [${idx + 4}]"><span class="slot-key">${idx + 4}</span>${ico('cat_gadget', 'xs')}</div>`;
    }).join('');

    // 4. Strictly 1 Ability Item Slot
    const abId = lo.abilityItems[0];
    const abItem = abId ? ABILITY_ITEM_MAP[abId] : null;
    const abSlotHtml = abItem
      ? `
        <div class="vis-slot" style="border-color:${abItem.color}" data-insp="ab:${abItem.id}" title="唯一能力槽: ${abItem.name}">
          <span class="slot-key">能</span>
          ${ico(abItem.icon, 'md')}
          <span class="slot-cost">${abItem.cost}C</span>
          <button class="slot-rm" data-unequip-ab="${abItem.id}" title="卸下">✕</button>
        </div>
      `
      : `<div class="vis-slot empty" title="唯一能力物品槽 (上限 1 件)"><span class="slot-key">能</span>${ico('cat_ability', 'xs')}</div>`;

    // 5. Unlimited Perks Visual Strip
    const perksHtml = lo.perks.map(pId => {
      const pk = PERK_MAP[pId];
      if (!pk) return '';
      return `
        <div class="perk-mini" style="border-color:${pk.color}" data-insp="perk:${pk.id}" title="${pk.name}: ${pk.desc}">
          ${ico(pk.icon, 'sm')}
          <span class="slot-cost">${pk.cost}C</span>
          <button class="slot-rm" data-unequip-perk="${pk.id}">✕</button>
        </div>
      `;
    }).join('');

    // Build Filtered Tile List
    const tiles = [];
    if (this.armoryFilter === 'all') {
      // Include Fist tile right at the front so player sees Unarmed Fist!
      tiles.push({ kind: 'weapon', item: FIST_WEAPON });
    }
    if (this.armoryFilter !== 'extras') {
      for (const w of WEAPONS) {
        if (this.armoryFilter === 'melee' && w.category !== 'melee') continue;
        if (this.armoryFilter === 'bow' && w.category !== 'bow') continue;
        if (this.armoryFilter === 'wand' && w.category !== 'wand') continue;
        if (this.armoryFilter === 'shield' && !w.offhandCapable) continue;
        tiles.push({ kind: 'weapon', item: w });
      }
    }
    if (this.armoryFilter === 'all' || this.armoryFilter === 'extras') {
      for (const id of this.meta.unlockedAbilityItems) {
        if (ABILITY_ITEM_MAP[id]) tiles.push({ kind: 'ab', item: ABILITY_ITEM_MAP[id] });
      }
      for (const id of this.meta.unlockedSpells) {
        if (SPELL_MAP[id]) tiles.push({ kind: 'spell', item: SPELL_MAP[id] });
      }
      for (const id of this.meta.unlockedPerks) {
        if (PERK_MAP[id]) tiles.push({ kind: 'perk', item: PERK_MAP[id] });
      }
    }

    const tilesHtml = tiles.map(({ kind, item }) => this._renderArmoryTileHtml(kind, item, lo)).join('');

    container.innerHTML = `
      <div class="deck-bar">
        <div class="deck-top">
          <div class="cost-meter">
            ${ico('ico_cost', 'xs')}
            <b>Cost ${costUsed} / ${MAX_COST}</b>
            <div class="cost-bar-bg"><div class="cost-bar-fill" style="width:${costPct}%"></div></div>
          </div>
          <div style="display:flex; gap:5px; flex-wrap:wrap; align-items:center;">
            ${lo.mainWeapons.length > 0 ? `<button class="btn-xs alt" id="btn-clear-mains" title="卸下所有主武器改用徒手拳擊 (1 DMG · 0 Cost)">${ico('wpn_fist', 'xs')} 徒手模式</button>` : ''}
            ${[0, 1, 2, 3].map(i => `
              <button class="btn-xs" data-save-preset="${i}">存${i + 1}</button>
              ${this.meta.presets[i] ? `<button class="btn-xs alt" data-load-preset="${i}">讀${i + 1}</button>` : ''}
            `).join('')}
          </div>
        </div>

        <div class="deck-slots-row">
          <div class="slot-group"><span class="slot-group-lbl">主手</span>${mainSlotsHtml}</div>
          <button class="swap-hands-btn" id="btn-meta-swap-hands" title="快速互換主手與副手 [V]">⇄<small>互換</small></button>
          <div class="slot-group"><span class="slot-group-lbl">副手</span>${offSlotsHtml}</div>
          <div class="slot-group"><span class="slot-group-lbl">道具法術</span>${tacSlotsHtml}</div>
          <div class="slot-group"><span class="slot-group-lbl">能力</span>${abSlotHtml}</div>
        </div>

        <div class="perk-strip">
          <span class="muted" style="display:inline-flex;align-items:center;gap:4px;">${ico('cat_perk', 'xs')} Perk:</span>
          ${perksHtml || '<span class="muted">無 (點擊下方已解鎖圖示或前往金幣商店購買)</span>'}
        </div>
      </div>

      <div class="showcase-layout">
        <div>
          <div class="filter-pills">
            ${[
              ['all', 'cat_weapon', '全部'],
              ['melee', 'eff_sword', '近戰'],
              ['bow', 'cat_bow', '弓弩'],
              ['wand', 'cat_wand', '法杖'],
              ['shield', 'cat_shield', '盾牌/副手'],
              ['extras', 'cat_perk', '已解鎖能力/法術/Perk']
            ].map(([fKey, fIco, fLbl]) => `
              <button class="filter-btn ${this.armoryFilter === fKey ? 'active' : ''}" data-arm-filter="${fKey}">
                ${ico(fIco, 'xs')} ${fLbl}
              </button>
            `).join('')}
            <span class="muted" style="margin-left:auto;">單擊檢視 · 雙擊快速穿脫</span>
          </div>
          <div class="icon-tile-grid">${tilesHtml}</div>
        </div>

        <aside class="inspector-card" id="armory-inspector" data-scroll-id="armory-insp">
          ${this._renderArmoryInspectorHtml()}
        </aside>
      </div>
    `;

    this._bindArmoryEvents(container);
  }

  _renderArmoryTileHtml(kind, item, lo) {
    const isSelected = this.inspectedArmory?.kind === kind && this.inspectedArmory?.id === item.id;
    if (kind === 'weapon') {
      const isFist = item.id === 'fist';
      const unlocked = isFist || this.meta.unlockedWeapons.includes(item.id);
      const equipped = isFist ? lo.mainWeapons.length === 0 : (lo.mainWeapons.includes(item.id) || lo.offhands.includes(item.id));
      const rCol = item.nameColor || RARITY[item.rarity].color;
      let resBar = '';
      if (item.rarity === 'legendary' || item.rarity === 'mythic') {
        const cap = item.rarity === 'mythic' ? RESONANCE_CAP.mythic : RESONANCE_CAP.legendary;
        const cur = unlocked ? cap : (this.meta.resonance[item.id] || 0);
        resBar = `<div class="tile-res-bar" title="共鳴 ${cur}/${cap}"><div class="tile-res-fill" style="width:${(cur / cap) * 100}%"></div></div>`;
      }
      return `
        <div class="icon-tile ${unlocked ? '' : 'locked'} ${isSelected ? 'selected-tile' : ''}"
             style="border-color:${rCol}88; background:${RARITY[item.rarity].bg}"
             data-insp="weapon:${item.id}" data-dbl-eq="weapon:${item.id}">
          ${equipped ? `<span class="tile-eq-dot">✓</span>` : (!unlocked ? `<span class="tile-lock-dot">${item.rarity === 'legendary' || item.rarity === 'mythic' ? `${this.meta.resonance[item.id] || 0}/${item.rarity === 'mythic' ? 100 : 20}` : '未鍛造'}</span>` : '')}
          <span class="tile-cost">${item.cost}C</span>
          ${ico(item.sprite, 'lg')}
          <div class="tile-name" style="color:${rCol}">${item.name}</div>
          ${resBar}
        </div>
      `;
    }

    const equipped =
      (kind === 'spell' && lo.spells.includes(item.id)) ||
      (kind === 'ab' && lo.abilityItems.includes(item.id)) ||
      (kind === 'perk' && lo.perks.includes(item.id));
    const col = item.color || '#63B3ED';
    return `
      <div class="icon-tile ${isSelected ? 'selected-tile' : ''}"
           style="border-color:${col}88"
           data-insp="${kind}:${item.id}" data-dbl-eq="${kind}:${item.id}">
        ${equipped ? `<span class="tile-eq-dot">✓</span>` : ''}
        <span class="tile-cost">${item.cost}C</span>
        ${ico(item.icon, 'lg')}
        <div class="tile-name" style="color:${col}">${item.name}</div>
      </div>
    `;
  }

  _renderArmoryInspectorHtml() {
    const lo = this.meta.startingLoadout;
    const { kind, id } = this.inspectedArmory || { kind: 'weapon', id: 'broken_odachi' };

    if (kind === 'weapon') {
      const w = WEAPON_MAP[id] || FIST_WEAPON;
      const isFist = w.id === 'fist';
      const unlocked = isFist || this.meta.unlockedWeapons.includes(w.id);
      const inMain = lo.mainWeapons.includes(w.id);
      const inOff = lo.offhands.includes(w.id);
      const rCol = w.nameColor || RARITY[w.rarity].color;
      const abilities = getWeaponAbilityList(w);

      let resInfo = '';
      if (w.rarity === 'legendary' || w.rarity === 'mythic') {
        const cap = w.rarity === 'mythic' ? RESONANCE_CAP.mythic : RESONANCE_CAP.legendary;
        const cur = unlocked ? cap : (this.meta.resonance[w.id] || 0);
        resInfo = `<span class="pill gold">${ico('hud_ult', 'xs')} 共鳴 ${cur}/${cap}</span>`;
      }

      let actions = '';
      if (isFist) {
        actions = lo.mainWeapons.length === 0
          ? `<span class="pill cost">✓ 當前為徒手拳擊模式 (1 DMG · 0 Cost)</span>`
          : `<button class="btn-sm" data-act-fist="1">${ico('wpn_fist', 'xs')} 卸下全部主武改用徒手</button>`;
      } else if (unlocked) {
        const btns = [];
        if (inMain) {
          btns.push(`<button class="btn-sm alt" data-unequip-main="${lo.mainWeapons.indexOf(w.id)}">卸下主手</button>`);
        } else {
          btns.push(`<button class="btn-sm" data-eq-main="${w.id}">${ico('cat_weapon', 'xs')} 裝入主手</button>`);
        }
        if (w.offhandCapable) {
          if (inOff) {
            btns.push(`<button class="btn-sm alt" data-unequip-off="${lo.offhands.indexOf(w.id)}">卸下副手</button>`);
          } else {
            btns.push(`<button class="btn-sm gold-btn" data-eq-off="${w.id}">${ico('cat_shield', 'xs')} 裝入副手</button>`);
          }
        }
        actions = btns.join('');
      } else if (w.rarity === 'legendary' || w.rarity === 'mythic') {
        const cap = w.rarity === 'mythic' ? 100 : 20;
        actions = `<span class="muted">局內討伐首領掉落（滿 ${cap} 共鳴永久解鎖）</span>`;
      } else {
        actions = `<span class="muted">局內按 [C] 鍛造合成後即可永久帶出解鎖</span>`;
      }

      return `
        <div class="insp-hero">
          <div class="insp-icon-frame" style="border-color:${rCol}; background:${RARITY[w.rarity].bg}">
            ${ico(w.sprite, 'xl')}
          </div>
          <div>
            <h4 class="insp-title" style="color:${rCol}">${w.name}</h4>
            <div class="muted" style="margin-bottom:4px;">${w.en}</div>
            <div class="insp-tags">
              <span class="pill cost">${w.cost} Cost</span>
              <span class="pill" style="color:${rCol}">${RARITY[w.rarity].name}</span>
              ${resInfo}
            </div>
          </div>
        </div>
        <div class="insp-stats">${getWeaponStatLine(w) || '基礎戰鬥武裝'}</div>
        <div class="insp-actions">${actions}</div>
        ${w.lore ? `<div class="insp-lore">"${w.lore}"</div>` : ''}
        <div class="insp-abilities">
          ${abilities.map(a => `<div class="insp-ab-item"><span class="ab-trig">[${a.trigger}] ${a.name}：</span>${a.desc}</div>`).join('')}
        </div>
      `;
    }

    const map = kind === 'spell' ? SPELL_MAP : kind === 'ab' ? ABILITY_ITEM_MAP : PERK_MAP;
    const item = map[id];
    if (!item) return '';
    const equipped =
      (kind === 'spell' && lo.spells.includes(id)) ||
      (kind === 'ab' && lo.abilityItems.includes(id)) ||
      (kind === 'perk' && lo.perks.includes(id));

    return `
      <div class="insp-hero">
        <div class="insp-icon-frame" style="border-color:${item.color}">
          ${ico(item.icon, 'xl')}
        </div>
        <div>
          <h4 class="insp-title" style="color:${item.color}">${item.name}</h4>
          <div class="insp-tags">
            <span class="pill cost">${item.cost} Cost</span>
            <span class="pill">${kind === 'ab' ? '唯一能力槽 (上限1)' : kind === 'spell' ? '道具/法術槽 (上限3)' : 'Perk'}</span>
          </div>
        </div>
      </div>
      <div class="insp-stats">${item.desc}</div>
      <div class="insp-actions">
        ${equipped
          ? `<button class="btn-sm alt" data-rm-extra="${kind}:${item.id}">卸下</button>`
          : `<button class="btn-sm" data-eq-extra="${kind}:${item.id}">${kind === 'ab' && lo.abilityItems.length > 0 ? '替換唯一能力物' : '裝備上陣'}</button>`
        }
      </div>
    `;
  }

  _bindArmoryEvents(container) {
    const lo = this.meta.startingLoadout;

    container.querySelectorAll('[data-arm-filter]').forEach(b => b.onclick = () => {
      this.armoryFilter = b.dataset.armFilter;
      this.renderMetaHub();
    });

    // Click tile -> Inspect ONLY (updates sticky inspector in-place, zero scroll change!)
    container.querySelectorAll('[data-insp]').forEach(el => {
      el.addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        const [kind, id] = el.dataset.insp.split(':');
        this.inspectedArmory = { kind, id };
        container.querySelectorAll('.icon-tile').forEach(t => {
          t.classList.toggle('selected-tile', t.dataset.insp === `${kind}:${id}`);
        });
        const insp = container.querySelector('#armory-inspector');
        if (insp) {
          insp.innerHTML = this._renderArmoryInspectorHtml();
          this._bindArmoryInspectorActions(insp);
        }
      });
    });

    // Double-click tile -> Instant Equip / Unequip!
    container.querySelectorAll('[data-dbl-eq]').forEach(el => {
      el.addEventListener('dblclick', () => {
        const [kind, id] = el.dataset.dblEq.split(':');
        if (kind === 'weapon') {
          if (id === 'fist') { lo.mainWeapons = []; saveMetaSave(this.meta); this.renderMetaHub(); return; }
          if (!this.meta.unlockedWeapons.includes(id)) return;
          const w = WEAPON_MAP[id];
          if (lo.mainWeapons.includes(id)) {
            lo.mainWeapons = lo.mainWeapons.filter(x => x !== id);
          } else if (lo.offhands.includes(id)) {
            lo.offhands = lo.offhands.filter(x => x !== id);
          } else if (w.category === 'shield') {
            this._equipMetaOffhand(id); return;
          } else {
            this._equipMetaMain(id); return;
          }
          saveMetaSave(this.meta); this.renderMetaHub();
        } else {
          this._toggleMetaExtra(kind, id);
        }
      });
    });

    const clearBtn = container.querySelector('#btn-clear-mains');
    if (clearBtn) clearBtn.onclick = () => { lo.mainWeapons = []; saveMetaSave(this.meta); this.renderMetaHub(); };

    const swapBtn = container.querySelector('#btn-meta-swap-hands');
    if (swapBtn) swapBtn.onclick = () => this._quickSwapMetaHands();

    this._bindArmorySlotButtons(container);
    const insp = container.querySelector('#armory-inspector');
    if (insp) this._bindArmoryInspectorActions(insp);

    container.querySelectorAll('[data-save-preset]').forEach(b => b.onclick = () => {
      const idx = Number(b.dataset.savePreset);
      this.meta.presets[idx] = JSON.parse(JSON.stringify(lo));
      saveMetaSave(this.meta); this.showToast(`已儲存配置 ${idx + 1}`); this.renderMetaHub();
    });
    container.querySelectorAll('[data-load-preset]').forEach(b => b.onclick = () => {
      const idx = Number(b.dataset.loadPreset);
      if (this.meta.presets[idx]) {
        this.meta.startingLoadout = JSON.parse(JSON.stringify(this.meta.presets[idx]));
        validateStartingLoadout(this.meta);
        saveMetaSave(this.meta); this.renderMetaHub();
      }
    });
  }

  _bindArmorySlotButtons(root) {
    const lo = this.meta.startingLoadout;
    root.querySelectorAll('[data-unequip-main]').forEach(b => b.onclick = (e) => {
      e.stopPropagation();
      lo.mainWeapons.splice(Number(b.dataset.unequipMain), 1);
      saveMetaSave(this.meta); this.renderMetaHub();
    });
    root.querySelectorAll('[data-unequip-off]').forEach(b => b.onclick = (e) => {
      e.stopPropagation();
      lo.offhands.splice(Number(b.dataset.unequipOff), 1);
      saveMetaSave(this.meta); this.renderMetaHub();
    });
    root.querySelectorAll('[data-unequip-spell]').forEach(b => b.onclick = (e) => {
      e.stopPropagation();
      lo.spells = lo.spells.filter(x => x !== b.dataset.unequipSpell);
      saveMetaSave(this.meta); this.renderMetaHub();
    });
    root.querySelectorAll('[data-unequip-ab]').forEach(b => b.onclick = (e) => {
      e.stopPropagation();
      lo.abilityItems = [];
      saveMetaSave(this.meta); this.renderMetaHub();
    });
    root.querySelectorAll('[data-unequip-perk]').forEach(b => b.onclick = (e) => {
      e.stopPropagation();
      lo.perks = lo.perks.filter(x => x !== b.dataset.unequipPerk);
      saveMetaSave(this.meta); this.renderMetaHub();
    });
  }

  _bindArmoryInspectorActions(insp) {
    const lo = this.meta.startingLoadout;
    this._bindArmorySlotButtons(insp);
    insp.querySelectorAll('[data-act-fist]').forEach(b => b.onclick = () => {
      lo.mainWeapons = []; saveMetaSave(this.meta); this.renderMetaHub();
    });
    insp.querySelectorAll('[data-eq-main]').forEach(b => b.onclick = () => this._equipMetaMain(b.dataset.eqMain));
    insp.querySelectorAll('[data-eq-off]').forEach(b => b.onclick = () => this._equipMetaOffhand(b.dataset.eqOff));
    insp.querySelectorAll('[data-eq-extra]').forEach(b => b.onclick = () => {
      const [k, id] = b.dataset.eqExtra.split(':');
      this._toggleMetaExtra(k, id, true);
    });
    insp.querySelectorAll('[data-rm-extra]').forEach(b => b.onclick = () => {
      const [k, id] = b.dataset.rmExtra.split(':');
      this._toggleMetaExtra(k, id, false);
    });
  }

  _equipMetaMain(wId) {
    const lo = this.meta.startingLoadout;
    const w = WEAPON_MAP[wId];
    if (!w) return;
    if (lo.mainWeapons.length >= MAX_MAIN_WEAPONS) return this.showToast('主手槽已滿 (3/3)！');
    if (!canFitInCost(lo, w.cost)) return this.showToast(`超出 Max Cost ${MAX_COST}！`);
    lo.mainWeapons.push(w.id);
    saveMetaSave(this.meta); this.renderMetaHub();
  }

  _equipMetaOffhand(wId) {
    const lo = this.meta.startingLoadout;
    const w = WEAPON_MAP[wId];
    if (!w || !w.offhandCapable) return;
    if (lo.offhands.length >= MAX_OFFHANDS) return this.showToast('副手槽已滿 (2/2)！');
    if (!canFitInCost(lo, w.cost)) return this.showToast(`超出 Max Cost ${MAX_COST}！`);
    lo.offhands.push(w.id);
    saveMetaSave(this.meta); this.renderMetaHub();
  }

  _toggleMetaExtra(kind, id, forceEquip = null) {
    const lo = this.meta.startingLoadout;
    const map = kind === 'spell' ? SPELL_MAP : kind === 'ab' ? ABILITY_ITEM_MAP : PERK_MAP;
    const item = map[id];
    if (!item) return;

    if (kind === 'ab') {
      const has = lo.abilityItems.includes(id);
      if (has && forceEquip !== true) {
        lo.abilityItems = [];
      } else {
        // Auto-replace the single Ability Item slot!
        const prevCost = lo.abilityItems[0] ? (ABILITY_ITEM_MAP[lo.abilityItems[0]]?.cost || 0) : 0;
        if (computeLoadoutCost(lo) - prevCost + item.cost > MAX_COST) {
          return this.showToast(`超出 Max Cost ${MAX_COST}！`);
        }
        lo.abilityItems = [id];
      }
    } else if (kind === 'spell') {
      const has = lo.spells.includes(id);
      if (has && forceEquip !== true) {
        lo.spells = lo.spells.filter(x => x !== id);
      } else if (!has) {
        if (lo.spells.length >= MAX_TACTICAL_SLOTS) return this.showToast('道具/法術共用槽最多 3 格！');
        if (!canFitInCost(lo, item.cost)) return this.showToast(`超出 Max Cost ${MAX_COST}！`);
        lo.spells.push(id);
      }
    } else {
      const has = lo.perks.includes(id);
      if (has && forceEquip !== true) {
        lo.perks = lo.perks.filter(x => x !== id);
      } else if (!has) {
        if (!canFitInCost(lo, item.cost)) return this.showToast(`超出 Max Cost ${MAX_COST}！`);
        lo.perks.push(id);
      }
    }
    saveMetaSave(this.meta);
    this.renderMetaHub();
  }

  // ===================== STATS & 15 ULTIMATES TAB =====================
  _renderMetaStatsAndUltTab(container) {
    const budget = getMetaSkillPointBudget(this.meta.metaLevel);
    const used = getAllocatedMetaPoints(this.meta);
    const selUlt = ULTIMATE_MAP[this.meta.selectedUltimate] || ULTIMATES[0];

    container.innerHTML = `
      <div class="split-2">
        <div class="panel-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <h3 style="margin:0;display:flex;align-items:center;gap:6px;">${ico('eff_sword', 'sm')} 六維基礎加點</h3>
            <span class="pill xp">剩餘點數 <b>${budget - used} / ${budget}</b></span>
          </div>
          <p class="muted" style="margin-top:0;">局外升級已大幅加速！每升 10 級額外 +1 點（上限 12 點，單項上限 6 點，0 Cost）。</p>
          <div class="stat-alloc-list">
            ${SIX_STATS.map(st => {
              const val = this.meta.metaStats[st.id] || 0;
              const pips = [0, 1, 2, 3, 4, 5].map(i => `<span class="stat-pip ${i < val ? 'on' : ''}"></span>`).join('');
              return `
                <div class="stat-alloc-row">
                  <div style="display:flex;align-items:center;gap:10px;">
                    ${ico(st.icon, 'md')}
                    <div>
                      <strong style="color:${st.color}">${st.name}</strong>
                      <span class="stat-pip-bar">${pips}</span>
                      <div class="muted">${st.desc}</div>
                    </div>
                  </div>
                  <div style="display:flex;gap:5px;">
                    <button class="btn-sm alt" data-stat-sub="${st.id}">−</button>
                    <button class="btn-sm" data-stat-add="${st.id}">＋</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
          <button class="btn-sm alt" id="btn-reset-stats" style="margin-top:10px;">重置配點</button>
        </div>

        <div class="panel-card">
          <h3 style="margin:0 0 8px;display:flex;align-items:center;gap:6px;">${ico('hud_ult', 'sm')} 終極大絕 Ultimate [Q]</h3>
          <div class="insp-hero" style="background:rgba(0,0,0,0.28);padding:10px;border-radius:10px;margin-bottom:10px;">
            <div class="insp-icon-frame" style="border-color:${selUlt.color};width:62px;height:62px;">
              ${ico(selUlt.icon, 'lg')}
            </div>
            <div>
              <h4 class="insp-title" style="color:${selUlt.color}">${selUlt.name}</h4>
              <span class="pill gold">${ico('hud_ult', 'xs')} 充能需求 ${selUlt.chargeCost}</span>
              <div class="muted" style="margin-top:4px;color:#e2e8f0;">${selUlt.desc}</div>
            </div>
          </div>

          <div class="ult-grid" data-scroll-id="ult-grid">
            ${ULTIMATES.map(u => {
              const active = this.meta.selectedUltimate === u.id;
              return `
                <div class="icon-tile ${active ? 'selected-tile' : ''}" style="border-color:${u.color}88;height:86px;" data-pick-ult="${u.id}">
                  ${active ? '<span class="tile-eq-dot">✓</span>' : ''}
                  <span class="tile-cost">${u.chargeCost}⚡</span>
                  ${ico(u.icon, 'md')}
                  <div class="tile-name" style="color:${u.color}">${u.name.split(' ')[0]}</div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;

    container.querySelectorAll('[data-stat-add]').forEach(b => b.onclick = () => {
      allocateMetaStat(this.meta, b.dataset.statAdd, 1); this.renderMetaHub();
    });
    container.querySelectorAll('[data-stat-sub]').forEach(b => b.onclick = () => {
      allocateMetaStat(this.meta, b.dataset.statSub, -1); this.renderMetaHub();
    });
    container.querySelector('#btn-reset-stats').onclick = () => {
      resetMetaStats(this.meta); this.renderMetaHub();
    };
    container.querySelectorAll('[data-pick-ult]').forEach(el => el.onclick = () => {
      this.meta.selectedUltimate = el.dataset.pickUlt;
      saveMetaSave(this.meta); this.renderMetaHub();
    });
  }

  // ===================== GOLD SHOP TAB (ICON GRID + STICKY INSPECTOR) =====================
  _renderMetaShopTab(container) {
    const sub = this.activeShopSub;
    const catalog = sub === 'perk' ? PERKS : sub === 'spell' ? SPELLS : ABILITY_ITEMS;
    const unlockedList = sub === 'perk' ? this.meta.unlockedPerks
      : sub === 'spell' ? this.meta.unlockedSpells : this.meta.unlockedAbilityItems;

    if (!catalog.some(x => x.id === this.inspectedShopId)) {
      this.inspectedShopId = catalog[0]?.id;
    }
    const selItem = catalog.find(x => x.id === this.inspectedShopId) || catalog[0];
    const selOwned = unlockedList.includes(selItem.id);

    container.innerHTML = `
      <div class="filter-pills">
        <button class="filter-btn ${sub === 'perk' ? 'active' : ''}" data-shop-sub="perk">${ico('cat_perk', 'xs')} Perk (${this.meta.unlockedPerks.length}/${PERKS.length})</button>
        <button class="filter-btn ${sub === 'spell' ? 'active' : ''}" data-shop-sub="spell">${ico('cat_spell', 'xs')} 法術 (${this.meta.unlockedSpells.length}/${SPELLS.length})</button>
        <button class="filter-btn ${sub === 'ab' ? 'active' : ''}" data-shop-sub="ab">${ico('cat_ability', 'xs')} 唯一能力物 (${this.meta.unlockedAbilityItems.length}/${ABILITY_ITEMS.length})</button>
        <span class="pill gold" style="margin-left:auto;">${ico('ico_gold', 'xs')} <b>${this.meta.gold}</b></span>
      </div>

      <div class="showcase-layout">
        <div class="icon-tile-grid">
          ${catalog.map(item => {
            const owned = unlockedList.includes(item.id);
            const active = item.id === selItem.id;
            return `
              <div class="icon-tile ${active ? 'selected-tile' : ''}" style="border-color:${item.color || '#63B3ED'}88"
                   data-shop-insp="${item.id}" data-shop-dbl="${item.id}">
                ${owned ? `<span class="tile-eq-dot">已擁有</span>` : `<span class="tile-lock-dot">${item.goldPrice}G</span>`}
                <span class="tile-cost">${item.cost}C</span>
                ${ico(item.icon, 'lg')}
                <div class="tile-name" style="color:${item.color || '#EDF2F7'}">${item.name}</div>
              </div>
            `;
          }).join('')}
        </div>

        <aside class="inspector-card" id="shop-inspector">
          <div class="insp-hero">
            <div class="insp-icon-frame" style="border-color:${selItem.color}">
              ${ico(selItem.icon, 'xl')}
            </div>
            <div>
              <h4 class="insp-title" style="color:${selItem.color}">${selItem.name}</h4>
              <div class="insp-tags">
                <span class="pill cost">${selItem.cost} Cost</span>
                <span class="pill gold">${ico('ico_gold', 'xs')} ${selItem.goldPrice}</span>
              </div>
            </div>
          </div>
          <div class="insp-stats">${selItem.desc}</div>
          <div class="insp-actions">
            ${selOwned
              ? `<span class="pill cost">✓ 已永久解鎖（可於武器庫裝備）</span>`
              : `<button class="btn-sm gold-btn" data-buy-item="${selItem.id}">${ico('ico_gold', 'xs')} ${selItem.goldPrice} 金幣購買</button>`
            }
          </div>
        </aside>
      </div>
    `;

    container.querySelectorAll('[data-shop-sub]').forEach(b => b.onclick = () => {
      this.activeShopSub = b.dataset.shopSub; this.renderMetaHub();
    });
    container.querySelectorAll('[data-shop-insp]').forEach(el => el.onclick = () => {
      this.inspectedShopId = el.dataset.shopInsp;
      this.renderMetaHub();
    });
    container.querySelectorAll('[data-shop-dbl]').forEach(el => el.ondblclick = () => {
      this._buyShopItem(el.dataset.shopDbl, catalog, unlockedList, sub);
    });
    container.querySelectorAll('[data-buy-item]').forEach(b => b.onclick = () => {
      this._buyShopItem(b.dataset.buyItem, catalog, unlockedList, sub);
    });
  }

  _buyShopItem(id, catalog, unlockedList, sub) {
    if (unlockedList.includes(id)) return;
    const item = catalog.find(x => x.id === id);
    if (!item) return;
    if (this.meta.gold < item.goldPrice) return this.showToast('金幣不足！進局討伐魔物與首領可快速賺取金幣！');
    this.meta.gold -= item.goldPrice;
    unlockedList.push(item.id);

    const lo = this.meta.startingLoadout;
    if (sub === 'perk' && canFitInCost(lo, item.cost)) {
      lo.perks.push(item.id);
    } else if (sub === 'spell' && lo.spells.length < MAX_TACTICAL_SLOTS && canFitInCost(lo, item.cost)) {
      lo.spells.push(item.id);
    } else if (sub === 'ab' && lo.abilityItems.length === 0 && canFitInCost(lo, item.cost)) {
      lo.abilityItems = [item.id];
    }
    saveMetaSave(this.meta);
    this.showToast(`已解鎖「${item.name}」！`);
    this.renderMetaHub();
  }

  // ===================== SETTINGS TAB =====================
  _renderMetaSettingsTab(container) {
    const labels = [
      ['skillE', 'cat_weapon', '武器 / 盾刃 / 戰旗主動技 (支援單按 E 與雙擊 E)'],
      ['shieldBlock', 'cat_shield', '副手盾牌格擋 / 紅光完美格擋'],
      ['handSwap', 'wpn_torrent_dagger', '主手 ⇄ 副手快速互換'],
      ['offhandSwap', 'shd_iron', '副手槽 1 / 2 切換'],
      ['tactical1', 'cat_spell', '道具/法術共用槽 1'],
      ['tactical2', 'cat_gadget', '道具/法術共用槽 2'],
      ['tactical3', 'gdg_grenade', '道具/法術共用槽 3'],
      ['ultimate', 'hud_ult', '施放終極大絕 Ultimate'],
      ['dash', 'cat_mobility', '衝刺閃避 Dash'],
      ['ping', 'ico_ping', '方向箭頭標記 Ping (亦支援滑鼠中鍵 / Alt+左鍵)'],
      ['autoAttack', 'eff_sword', '自動攻擊開關 (預設開啟)'],
      ['autoAim', 'ico_arrow_buff', '自動瞄準開關'],
      ['buildMenu', 'bld_arrow_turret', '戰術建造選單'],
      ['craftMenu', 'bld_forge', '魔晶鍛造面板'],
      ['backpack', 'ico_cost', '無限背包與即時配裝面板'],
      ['manaCharge', 'cat_mana', '長按突破 BaseMana 強行聚魔']
    ];
    container.innerHTML = `
      <div class="panel-card">
        <h3 style="margin:0 0 8px;">快捷鍵自訂綁定</h3>
        <div class="stat-alloc-list">
          ${labels.map(([k, ic, title]) => `
            <div class="stat-alloc-row">
              <span style="display:inline-flex;align-items:center;gap:8px;">${ico(ic, 'sm')} ${title}</span>
              <button class="btn-sm ${this.capturingKeyFor === k ? '' : 'alt'}" data-rebind="${k}">
                ${this.capturingKeyFor === k ? '請按新鍵...' : this.meta.keybinds[k]}
              </button>
            </div>
          `).join('')}
        </div>
      </div>
    `;
    container.querySelectorAll('[data-rebind]').forEach(b => b.onclick = () => {
      this.capturingKeyFor = b.dataset.rebind;
      this.renderMetaHub();
    });
  }

  // ===================== IN-RUN PANELS ([B], [C], [Tab] Unlimited Backpack) =====================
  togglePanel(panelName) {
    if (!this.game?.running) return;
    if (this.activeInRunPanel === panelName) {
      this.closeAllPanels();
      return;
    }
    this.activeInRunPanel = panelName;
    this.elPanelOverlay.classList.remove('hidden');
    this.elPanelContent.scrollTop = 0;
    if (panelName === 'build') this._renderBuildPanel();
    else if (panelName === 'craft') this._renderCraftPanel();
    else if (panelName === 'backpack') this._renderBackpackPanel();
  }

  closeAllPanels() {
    this.activeInRunPanel = null;
    this.elPanelOverlay.classList.add('hidden');
  }

  // Icon-only material chips!
  _formatMatChips(costObj, bag) {
    return `<div class="mat-chip-row">` + Object.entries(costObj || {}).map(([m, req]) => {
      const mat = MATERIALS[m];
      const cur = bag[m] || 0;
      const ok = cur >= req;
      return `<span class="mat-chip ${ok ? 'ok' : 'lack'}" title="${mat?.name || m}">${ico(mat?.icon || 'mat_stone', 'xs')} ${cur}/${req}</span>`;
    }).join('') + `</div>`;
  }

  _renderBuildPanel() {
    this._withPreservedScroll(() => {
      const g = this.game;
      const selBld = BUILDING_MAP[this.inspectedBuildId] || BUILDINGS[0];
      const selAfford = hasResources(g.sharedResources, selBld.cost);

      this.elPanelContent.innerHTML = `
        <div class="modal-head">
          <h3>${ico('bld_arrow_turret', 'md')} [B] 戰術陣地建造</h3>
          <button class="btn-sm alt" id="btn-close-panel">✕ [Esc]</button>
        </div>
        <div class="showcase-layout">
          <div class="icon-tile-grid">
            ${BUILDINGS.map(b => {
              const ok = hasResources(g.sharedResources, b.cost);
              const act = b.id === selBld.id;
              return `
                <div class="icon-tile ${act ? 'selected-tile' : ''} ${ok ? '' : 'locked'}"
                     data-bld-insp="${b.id}" data-bld-dbl="${b.id}">
                  <span class="tile-cost">HP ${b.hp}</span>
                  ${ico(b.sprite, 'lg')}
                  <div class="tile-name">${b.name.split(' ')[0]}</div>
                </div>
              `;
            }).join('')}
          </div>
          <aside class="inspector-card">
            <div class="insp-hero">
              <div class="insp-icon-frame">${ico(selBld.sprite, 'xl')}</div>
              <div>
                <h4 class="insp-title">${selBld.name}</h4>
                <span class="pill">耐久 ${selBld.hp}</span>
              </div>
            </div>
            ${this._formatMatChips(selBld.cost, g.sharedResources)}
            <div class="insp-stats">${selBld.desc}</div>
            <div class="insp-actions">
              <button class="btn-sm ${selAfford ? '' : 'alt'}" data-pick-build="${selBld.id}">
                ${selAfford ? '選擇並預覽放置' : '素材不足'}
              </button>
            </div>
          </aside>
        </div>
      `;

      this.elPanelContent.querySelector('#btn-close-panel').onclick = () => this.closeAllPanels();
      this.elPanelContent.querySelectorAll('[data-bld-insp]').forEach(el => el.onclick = () => {
        this.inspectedBuildId = el.dataset.bldInsp;
        this._renderBuildPanel();
      });
      const startPlace = (bId) => {
        g.selectedBuildId = bId;
        this.closeAllPanels();
        this.showToast(`左鍵於綠格放置「${BUILDING_MAP[bId]?.name}」，右鍵取消`);
      };
      this.elPanelContent.querySelectorAll('[data-bld-dbl]').forEach(el => el.ondblclick = () => startPlace(el.dataset.bldDbl));
      this.elPanelContent.querySelectorAll('[data-pick-build]').forEach(btn => btn.onclick = () => startPlace(btn.dataset.pickBuild));
    });
  }

  _renderCraftPanel() {
    this._withPreservedScroll(() => {
      const g = this.game;
      const p = g.localPlayer;
      const nearForge = isNearArcaneForge(p, g.buildings);
      const selRcp = CRAFTING_RECIPES.find(r => r.id === this.inspectedCraftId) || CRAFTING_RECIPES[0];

      const renderRcpDetail = () => {
        const affordable = hasResources(g.sharedResources, selRcp.cost);
        const forgeOk = !selRcp.requiresForge || nearForge;
        if (selRcp.type === 'consumable') {
          return `
            <div class="insp-hero">
              <div class="insp-icon-frame">${ico(selRcp.icon || 'gdg_large_hp', 'xl')}</div>
              <div><h4 class="insp-title">${selRcp.name}</h4><span class="pill cost">戰地補給</span></div>
            </div>
            ${this._formatMatChips(selRcp.cost, g.sharedResources)}
            <div class="insp-stats">${selRcp.desc}</div>
            <div class="insp-actions">
              <button class="btn-sm ${affordable ? '' : 'alt'}" data-do-craft="${selRcp.id}">立即合成使用</button>
            </div>
          `;
        }
        const w = WEAPON_MAP[selRcp.weaponId];
        const rCol = w.nameColor || RARITY[w.rarity].color;
        const owned = p.loadout.mainWeapons.includes(w.id) || p.loadout.offhands.includes(w.id) || p.backpack.weapons.includes(w.id);
        return `
          <div class="insp-hero">
            <div class="insp-icon-frame" style="border-color:${rCol};background:${RARITY[w.rarity].bg}">${ico(w.sprite, 'xl')}</div>
            <div>
              <h4 class="insp-title" style="color:${rCol}">${w.name}</h4>
              <div class="insp-tags"><span class="pill cost">${w.cost} Cost</span><span class="pill" style="color:${rCol}">${RARITY[w.rarity].name}</span></div>
            </div>
          </div>
          ${this._formatMatChips(selRcp.cost, g.sharedResources)}
          <div class="insp-stats">${getWeaponStatLine(w)}</div>
          <div class="insp-actions">
            ${owned
              ? `<span class="pill cost">✓ 已擁有於裝備或背包</span>`
              : `<button class="btn-sm ${(affordable && forgeOk) ? 'gold-btn' : 'alt'}" data-do-craft="${selRcp.id}">
                  ${!forgeOk ? '需靠近奧術鍛造台 [B]' : (affordable ? '鍛造並永久解鎖' : '素材/魔晶不足')}
                 </button>`}
          </div>
          <div class="insp-abilities">
            ${getWeaponAbilityList(w).map(a => `<div class="insp-ab-item"><span class="ab-trig">[${a.trigger}] ${a.name}：</span>${a.desc}</div>`).join('')}
          </div>
        `;
      };

      this.elPanelContent.innerHTML = `
        <div class="modal-head">
          <h3>
            ${ico('bld_forge', 'md')} [C] 魔晶鍛造
            ${nearForge
              ? `<span class="pill cost">${ico('bld_forge', 'xs')} 已連接奧術鍛造台</span>`
              : `<span class="pill warn">未靠近奧術鍛造台 (按 [B] 建造解鎖精良/史詩)</span>`}
          </h3>
          <button class="btn-sm alt" id="btn-close-panel">✕ [Esc]</button>
        </div>
        <div class="showcase-layout">
          <div class="icon-tile-grid">
            ${CRAFTING_RECIPES.map(rcp => {
              const affordable = hasResources(g.sharedResources, rcp.cost);
              const forgeOk = !rcp.requiresForge || nearForge;
              const act = rcp.id === selRcp.id;
              if (rcp.type === 'consumable') {
                return `
                  <div class="icon-tile ${act ? 'selected-tile' : ''} ${affordable ? '' : 'locked'}"
                       data-rcp-insp="${rcp.id}" data-rcp-dbl="${rcp.id}">
                    <span class="tile-cost">補給</span>
                    ${ico(rcp.icon || 'gdg_large_hp', 'lg')}
                    <div class="tile-name">${rcp.name.split(' ')[0]}</div>
                  </div>
                `;
              }
              const w = WEAPON_MAP[rcp.weaponId];
              const rCol = w.nameColor || RARITY[w.rarity].color;
              const owned = p.loadout.mainWeapons.includes(w.id) || p.loadout.offhands.includes(w.id) || p.backpack.weapons.includes(w.id);
              return `
                <div class="icon-tile ${act ? 'selected-tile' : ''} ${(affordable && forgeOk) || owned ? '' : 'locked'}"
                     style="border-color:${rCol}88;background:${RARITY[w.rarity].bg}"
                     data-rcp-insp="${rcp.id}" data-rcp-dbl="${rcp.id}">
                  ${owned ? `<span class="tile-eq-dot">✓</span>` : (!forgeOk ? `<span class="tile-lock-dot">鍛台</span>` : '')}
                  <span class="tile-cost">${w.cost}C</span>
                  ${ico(w.sprite, 'lg')}
                  <div class="tile-name" style="color:${rCol}">${w.name}</div>
                </div>
              `;
            }).join('')}
          </div>
          <aside class="inspector-card">${renderRcpDetail()}</aside>
        </div>
      `;

      this.elPanelContent.querySelector('#btn-close-panel').onclick = () => this.closeAllPanels();
      this.elPanelContent.querySelectorAll('[data-rcp-insp]').forEach(el => el.onclick = () => {
        this.inspectedCraftId = el.dataset.rcpInsp;
        this._renderCraftPanel();
      });
      const doCraft = (id) => {
        const rcp = CRAFTING_RECIPES.find(r => r.id === id);
        if (!rcp) return;
        const res = executeCraftingRecipe(rcp, p, g);
        this.showToast(res.msg);
        this._renderCraftPanel();
      };
      this.elPanelContent.querySelectorAll('[data-rcp-dbl]').forEach(el => el.ondblclick = () => doCraft(el.dataset.rcpDbl));
      this.elPanelContent.querySelectorAll('[data-do-craft]').forEach(btn => btn.onclick = () => doCraft(btn.dataset.doCraft));
    });
  }

  // ===================== IN-RUN [Tab] UNLIMITED BACKPACK (9 SLOTS + GADGET/SPELL SWAP) =====================
  _renderBackpackPanel() {
    this._withPreservedScroll(() => {
      const g = this.game;
      const p = g.localPlayer;
      g.syncTacticalToLoadout(p);
      const lo = p.loadout;
      const bp = p.backpack;
      const costUsed = computeLoadoutCost(lo);
      const costPct = Math.min(100, (costUsed / MAX_COST) * 100);

      // 1. 3 Main Hand Slots (0 = Fist 1 DMG!)
      const mainSlotsHtml = [0, 1, 2].map(idx => {
        const wId = lo.mainWeapons[idx];
        if (wId && WEAPON_MAP[wId]) {
          const w = WEAPON_MAP[wId];
          const col = w.nameColor || RARITY[w.rarity].color;
          return `
            <div class="vis-slot ${p.activeMainIdx === idx ? 'target-slot' : ''}" style="border-color:${col}" data-bp-sel-main="${idx}" title="${w.name}">
              <span class="slot-key">${idx + 1}</span>
              ${ico(w.sprite, 'md')}
              <span class="slot-cost">${w.cost}C</span>
              <button class="slot-rm" data-bp-unmain="${idx}">✕</button>
            </div>
          `;
        }
        if (idx === 0 && lo.mainWeapons.length === 0) {
          return `<div class="vis-slot fist-active" title="徒手拳擊 (1 DMG · 0 Cost)"><span class="slot-key">1</span>${ico('wpn_fist', 'md')}<span class="slot-cost">0C</span></div>`;
        }
        return `<div class="vis-slot empty"><span class="slot-key">${idx + 1}</span></div>`;
      }).join('');

      // 2. 2 Offhand Slots
      const offSlotsHtml = [0, 1].map(idx => {
        const oId = lo.offhands[idx];
        if (oId && WEAPON_MAP[oId]) {
          const w = WEAPON_MAP[oId];
          const col = w.nameColor || RARITY[w.rarity].color;
          return `
            <div class="vis-slot ${p.activeOffhandIdx === idx ? 'target-slot' : ''}" style="border-color:${col}" data-bp-sel-off="${idx}" title="${w.name}">
              <span class="slot-key">X${idx + 1}</span>
              ${ico(w.sprite, 'md')}
              <span class="slot-cost">${w.cost}C</span>
              <button class="slot-rm" data-bp-unoff="${idx}">✕</button>
            </div>
          `;
        }
        return `<div class="vis-slot empty"><span class="slot-key">X${idx + 1}</span>${ico('cat_shield', 'xs')}</div>`;
      }).join('');

      // 3. 3 Shared Gadget / Spell Slots (Click to target slot [4]/[5]/[6] for instant swap!)
      const tacSlotsHtml = [0, 1, 2].map(idx => {
        const slot = p.tacticalSlots[idx];
        const isTarget = this.selectedTacSlot === idx;
        if (slot && slot.kind === 'gadget' && GADGET_MAP[slot.id]) {
          const gd = GADGET_MAP[slot.id];
          return `
            <div class="vis-slot ${isTarget ? 'target-slot' : ''}" style="border-color:#36D6FF" data-bp-tac-target="${idx}" title="槽[${idx + 4}] 道具: ${gd.name} (點擊選為替換目標槽)">
              <span class="slot-key">${idx + 4}</span>
              ${ico(gd.icon, 'md')}
              <span class="slot-cost">x${slot.charges}</span>
              <button class="slot-rm" data-bp-untac="${idx}">✕</button>
            </div>
          `;
        }
        if (slot && slot.kind === 'spell' && SPELL_MAP[slot.id]) {
          const sp = SPELL_MAP[slot.id];
          return `
            <div class="vis-slot ${isTarget ? 'target-slot' : ''}" style="border-color:${sp.color}" data-bp-tac-target="${idx}" title="槽[${idx + 4}] 法術: ${sp.name} (點擊選為替換目標槽)">
              <span class="slot-key">${idx + 4}</span>
              ${ico(sp.icon, 'md')}
              <span class="slot-cost">${sp.cost}C</span>
              <button class="slot-rm" data-bp-untac="${idx}">✕</button>
            </div>
          `;
        }
        return `
          <div class="vis-slot empty ${isTarget ? 'target-slot' : ''}" data-bp-tac-target="${idx}" title="點擊選為道具/法術放入槽 [${idx + 4}]">
            <span class="slot-key">${idx + 4}</span>${ico('cat_gadget', 'xs')}
          </div>
        `;
      }).join('');

      // 4. 1 Ability Item Slot + 1 Signature Slot
      const abId = lo.abilityItems[0];
      const abItem = abId ? ABILITY_ITEM_MAP[abId] : null;
      const abSlotHtml = abItem
        ? `<div class="vis-slot" style="border-color:${abItem.color}" title="${abItem.name}"><span class="slot-key">能</span>${ico(abItem.icon, 'md')}<span class="slot-cost">${abItem.cost}C</span><button class="slot-rm" data-bp-unab="0">✕</button></div>`
        : `<div class="vis-slot empty" title="唯一能力槽"><span class="slot-key">能</span>${ico('cat_ability', 'xs')}</div>`;

      const sigItem = lo.signature ? SIGNATURE_MAP[lo.signature] : null;
      const sigSlotHtml = sigItem
        ? `<div class="vis-slot" style="border-color:#FFAA00" title="${sigItem.name}"><span class="slot-key">招</span>${ico(sigItem.icon, 'md')}<span class="slot-cost">0C</span><button class="slot-rm" data-bp-unsig="1">✕</button></div>`
        : `<div class="vis-slot empty" title="招牌首飾槽 (三選一稀有金卡)"><span class="slot-key">招</span>${ico('cat_signature', 'xs')}</div>`;

      // Collect Backpack Items
      const bagItems = [];
      if (this.bpFilter === 'all' || this.bpFilter === 'weapon') {
        bp.weapons.forEach((id, idx) => {
          if (WEAPON_MAP[id]) bagItems.push({ kind: 'weapon', idx, id, item: WEAPON_MAP[id] });
        });
      }
      if (this.bpFilter === 'all' || this.bpFilter === 'tactical') {
        (bp.gadgets || []).forEach((gObj, idx) => {
          if (GADGET_MAP[gObj.id]) bagItems.push({ kind: 'gadget', idx, id: gObj.id, gObj, item: GADGET_MAP[gObj.id] });
        });
        bp.spells.forEach((id, idx) => {
          if (SPELL_MAP[id]) bagItems.push({ kind: 'spell', idx, id, item: SPELL_MAP[id] });
        });
      }
      if (this.bpFilter === 'all' || this.bpFilter === 'ability') {
        bp.abilityItems.forEach((id, idx) => {
          if (ABILITY_ITEM_MAP[id]) bagItems.push({ kind: 'ab', idx, id, item: ABILITY_ITEM_MAP[id] });
        });
        bp.signatures.forEach((id, idx) => {
          if (SIGNATURE_MAP[id]) bagItems.push({ kind: 'sig', idx, id, item: SIGNATURE_MAP[id] });
        });
      }
      if (this.bpFilter === 'all' || this.bpFilter === 'perk') {
        bp.perks.forEach((id, idx) => {
          if (PERK_MAP[id]) bagItems.push({ kind: 'perk', idx, id, item: PERK_MAP[id] });
        });
      }

      if (!this.inspectedBp || !bagItems.some(b => b.kind === this.inspectedBp.kind && b.idx === this.inspectedBp.idx)) {
        this.inspectedBp = bagItems[0] ? { kind: bagItems[0].kind, idx: bagItems[0].idx } : null;
      }
      const selEntry = bagItems.find(b => b.kind === this.inspectedBp?.kind && b.idx === this.inspectedBp?.idx) || null;

      this.elPanelContent.innerHTML = `
        <div class="modal-head">
          <h3>
            ${ico('cat_weapon', 'md')} [Tab] 即時配裝與無限背包
            <span class="pill cost">${ico('ico_cost', 'xs')} Cost ${costUsed}/${MAX_COST}</span>
          </h3>
          <button class="btn-sm alt" id="btn-close-panel">✕ [Esc]</button>
        </div>

        <div class="deck-bar">
          <div class="deck-slots-row">
            <div class="slot-group"><span class="slot-group-lbl">主手</span>${mainSlotsHtml}</div>
            <button class="swap-hands-btn" id="btn-bp-swap-hands" title="快速互換主手與副手 [V]">⇄<small>[V]</small></button>
            <div class="slot-group"><span class="slot-group-lbl">副手</span>${offSlotsHtml}</div>
            <div class="slot-group"><span class="slot-group-lbl">道具法術</span>${tacSlotsHtml}</div>
            <div class="slot-group"><span class="slot-group-lbl">能力</span>${abSlotHtml}</div>
            <div class="slot-group"><span class="slot-group-lbl">招牌</span>${sigSlotHtml}</div>
          </div>

          <div class="perk-strip">
            <span class="muted">${ico('cat_perk', 'xs')} Perk:</span>
            ${lo.perks.map((id, i) => {
              const pk = PERK_MAP[id];
              return `<div class="perk-mini" style="border-color:${pk?.color}" title="${pk?.name}: ${pk?.desc}">
                ${ico(pk?.icon || 'cat_perk', 'sm')}
                <span class="slot-cost">${pk?.cost}C</span>
                <button class="slot-rm" data-bp-unperk="${i}">✕</button>
              </div>`;
            }).join('') || '<span class="muted">無</span>'}
          </div>
        </div>

        <div class="showcase-layout">
          <div>
            <div class="filter-pills">
              ${[
                ['all', 'cat_weapon', '全部背包'],
                ['weapon', 'eff_sword', '武器/盾牌'],
                ['tactical', 'cat_gadget', `道具/法術 (目標槽:${this.selectedTacSlot + 4})`],
                ['ability', 'cat_ability', '能力/招牌'],
                ['perk', 'cat_perk', 'Perk']
              ].map(([fk, fi, fl]) => `
                <button class="filter-btn ${this.bpFilter === fk ? 'active' : ''}" data-bp-filter="${fk}">${ico(fi, 'xs')} ${fl}</button>
              `).join('')}
            </div>

            <div class="icon-tile-grid">
              ${bagItems.length > 0 ? bagItems.map(entry => {
                const isSel = selEntry && selEntry.kind === entry.kind && selEntry.idx === entry.idx;
                if (entry.kind === 'weapon') {
                  const w = entry.item;
                  const rCol = w.nameColor || RARITY[w.rarity].color;
                  return `
                    <div class="icon-tile ${isSel ? 'selected-tile' : ''}" style="border-color:${rCol}88;background:${RARITY[w.rarity].bg}"
                         data-bp-insp="weapon:${entry.idx}" data-bp-dbl="weapon:${entry.idx}">
                      <span class="tile-cost">${w.cost}C</span>
                      ${ico(w.sprite, 'lg')}
                      <div class="tile-name" style="color:${rCol}">${w.name}</div>
                    </div>
                  `;
                }
                const it = entry.item;
                const badge = entry.kind === 'gadget' ? `x${entry.gObj.charges}` : `${it.cost || 0}C`;
                const col = it.color || '#36D6FF';
                return `
                  <div class="icon-tile ${isSel ? 'selected-tile' : ''}" style="border-color:${col}88"
                       data-bp-insp="${entry.kind}:${entry.idx}" data-bp-dbl="${entry.kind}:${entry.idx}">
                    <span class="tile-cost">${badge}</span>
                    ${ico(it.icon, 'lg')}
                    <div class="tile-name" style="color:${col}">${it.name}</div>
                  </div>
                `;
              }).join('') : '<div class="muted" style="grid-column:1/-1;padding:24px;text-align:center;">背包目前無閒置物品（卸下的裝備、新獲得的道具與三選一卡片會自動存放於此）</div>'}
            </div>
          </div>

          <aside class="inspector-card">
            ${this._renderBpInspectorHtml(selEntry)}
          </aside>
        </div>
      `;

      this._bindBackpackEvents();
    });
  }

  _renderBpInspectorHtml(entry) {
    if (!entry) {
      return `<div class="muted" style="text-align:center;padding:20px;">點選背包中的圖示即可檢視詳情或一鍵替換槽位（若卸下全部主手武器，將自動使用 0 Cost 徒手拳擊 1 DMG）</div>`;
    }
    if (entry.kind === 'weapon') {
      const w = entry.item;
      const rCol = w.nameColor || RARITY[w.rarity].color;
      return `
        <div class="insp-hero">
          <div class="insp-icon-frame" style="border-color:${rCol};background:${RARITY[w.rarity].bg}">${ico(w.sprite, 'xl')}</div>
          <div>
            <h4 class="insp-title" style="color:${rCol}">${w.name}</h4>
            <div class="insp-tags"><span class="pill cost">${w.cost} Cost</span><span class="pill" style="color:${rCol}">${RARITY[w.rarity].name}</span></div>
          </div>
        </div>
        <div class="insp-stats">${getWeaponStatLine(w)}</div>
        <div class="insp-actions">
          <button class="btn-sm" data-bp-eqmain="${entry.idx}">${ico('cat_weapon', 'xs')} 裝入主手</button>
          ${w.offhandCapable ? `<button class="btn-sm gold-btn" data-bp-eqoff="${entry.idx}">${ico('cat_shield', 'xs')} 裝入副手</button>` : ''}
        </div>
        <div class="insp-abilities">
          ${getWeaponAbilityList(w).map(a => `<div class="insp-ab-item"><span class="ab-trig">[${a.trigger}] ${a.name}：</span>${a.desc}</div>`).join('')}
        </div>
      `;
    }

    const it = entry.item;
    const col = it.color || '#36D6FF';
    let actions = '';
    if (entry.kind === 'gadget' || entry.kind === 'spell') {
      // 1-click swap into any of the 3 Gadget/Spell slots [4], [5], [6]!
      actions = [0, 1, 2].map(slotIdx => `
        <button class="btn-sm ${this.selectedTacSlot === slotIdx ? 'gold-btn' : ''}" data-bp-swap-tac="${entry.kind}:${entry.idx}:${slotIdx}">
          裝入槽 [${slotIdx + 4}]
        </button>
      `).join('');
    } else if (entry.kind === 'ab') {
      actions = `<button class="btn-sm gold-btn" data-bp-eqab="${entry.idx}">裝備/替換唯一能力槽</button>`;
    } else if (entry.kind === 'sig') {
      actions = `<button class="btn-sm gold-btn" data-bp-eqsig="${entry.idx}">裝備招牌首飾</button>`;
    } else if (entry.kind === 'perk') {
      actions = `<button class="btn-sm" data-bp-eqperk="${entry.idx}">裝備 Perk</button>`;
    }

    return `
      <div class="insp-hero">
        <div class="insp-icon-frame" style="border-color:${col}">${ico(it.icon, 'xl')}</div>
        <div>
          <h4 class="insp-title" style="color:${col}">${it.name}</h4>
          <span class="pill cost">${it.cost || 0} Cost</span>
        </div>
      </div>
      <div class="insp-stats">${it.desc}</div>
      <div class="insp-actions">${actions}</div>
    `;
  }

  _bindBackpackEvents() {
    const g = this.game;
    const p = g.localPlayer;
    const lo = p.loadout;
    const bp = p.backpack;

    const refresh = () => {
      g.syncTacticalToLoadout(p);
      p.activeMainIdx = Math.min(p.activeMainIdx, Math.max(0, lo.mainWeapons.length - 1));
      p.activeOffhandIdx = Math.min(p.activeOffhandIdx, Math.max(0, lo.offhands.length - 1));
      g.recomputePlayer(p);
      this._renderBackpackPanel();
    };

    this.elPanelContent.querySelector('#btn-close-panel').onclick = () => this.closeAllPanels();
    this.elPanelContent.querySelector('#btn-bp-swap-hands').onclick = () => {
      g.quickSwapMainAndOffhand(p);
      refresh();
    };

    this.elPanelContent.querySelectorAll('[data-bp-filter]').forEach(b => b.onclick = () => {
      this.bpFilter = b.dataset.bpFilter;
      this._renderBackpackPanel();
    });
    this.elPanelContent.querySelectorAll('[data-bp-sel-main]').forEach(el => el.onclick = (e) => {
      if (e.target.closest('button')) return;
      p.activeMainIdx = Number(el.dataset.bpSelMain);
      refresh();
    });
    this.elPanelContent.querySelectorAll('[data-bp-sel-off]').forEach(el => el.onclick = (e) => {
      if (e.target.closest('button')) return;
      p.activeOffhandIdx = Number(el.dataset.bpSelOff);
      refresh();
    });
    this.elPanelContent.querySelectorAll('[data-bp-tac-target]').forEach(el => el.onclick = (e) => {
      if (e.target.closest('button')) return;
      this.selectedTacSlot = Number(el.dataset.bpTacTarget);
      this._renderBackpackPanel();
    });

    // Unequip buttons (Main Hand can go all the way down to 0 -> Fist!)
    this.elPanelContent.querySelectorAll('[data-bp-unmain]').forEach(b => b.onclick = (e) => {
      e.stopPropagation();
      const [id] = lo.mainWeapons.splice(Number(b.dataset.bpUnmain), 1);
      if (id) bp.weapons.push(id);
      refresh();
    });
    this.elPanelContent.querySelectorAll('[data-bp-unoff]').forEach(b => b.onclick = (e) => {
      e.stopPropagation();
      const [id] = lo.offhands.splice(Number(b.dataset.bpUnoff), 1);
      if (id) bp.weapons.push(id);
      refresh();
    });
    this.elPanelContent.querySelectorAll('[data-bp-untac]').forEach(b => b.onclick = (e) => {
      e.stopPropagation();
      const tIdx = Number(b.dataset.bpUntac);
      const old = p.tacticalSlots[tIdx];
      p.tacticalSlots[tIdx] = null;
      if (old?.kind === 'gadget') bp.gadgets.push(old);
      else if (old?.kind === 'spell') bp.spells.push(old.id);
      refresh();
    });
    this.elPanelContent.querySelectorAll('[data-bp-unab]').forEach(b => b.onclick = () => {
      const [id] = lo.abilityItems.splice(0, 1);
      if (id) bp.abilityItems.push(id);
      refresh();
    });
    this.elPanelContent.querySelectorAll('[data-bp-unsig]').forEach(b => b.onclick = () => {
      if (lo.signature) { bp.signatures.push(lo.signature); lo.signature = null; refresh(); }
    });
    this.elPanelContent.querySelectorAll('[data-bp-unperk]').forEach(b => b.onclick = () => {
      const [id] = lo.perks.splice(Number(b.dataset.bpUnperk), 1);
      if (id) bp.perks.push(id);
      refresh();
    });

    // Inspect & Double-click equip
    this.elPanelContent.querySelectorAll('[data-bp-insp]').forEach(el => el.onclick = () => {
      const [kind, idx] = el.dataset.bpInsp.split(':');
      this.inspectedBp = { kind, idx: Number(idx) };
      this._renderBackpackPanel();
    });

    const equipTacIntoSlot = (kind, bpIdx, slotIdx) => {
      const existing = p.tacticalSlots[slotIdx];
      const freedCost = existing?.kind === 'spell' ? (SPELL_MAP[existing.id]?.cost || 0) : 0;
      if (kind === 'spell') {
        const sId = bp.spells[bpIdx];
        const sp = SPELL_MAP[sId];
        if (!sp) return;
        if (computeLoadoutCost(lo) - freedCost + sp.cost > MAX_COST) {
          return this.showToast(`超出 Max Cost ${MAX_COST}！`);
        }
        bp.spells.splice(bpIdx, 1);
        p.tacticalSlots[slotIdx] = { kind: 'spell', id: sId };
      } else {
        const gObj = bp.gadgets[bpIdx];
        if (!gObj) return;
        bp.gadgets.splice(bpIdx, 1);
        p.tacticalSlots[slotIdx] = gObj;
      }
      if (existing?.kind === 'gadget') bp.gadgets.push(existing);
      else if (existing?.kind === 'spell') bp.spells.push(existing.id);
      refresh();
    };

    this.elPanelContent.querySelectorAll('[data-bp-swap-tac]').forEach(b => b.onclick = () => {
      const [kind, bpIdx, slotIdx] = b.dataset.bpSwapTac.split(':');
      equipTacIntoSlot(kind, Number(bpIdx), Number(slotIdx));
    });

    this.elPanelContent.querySelectorAll('[data-bp-eqmain]').forEach(b => b.onclick = () => {
      const idx = Number(b.dataset.bpEqmain);
      const w = WEAPON_MAP[bp.weapons[idx]];
      if (!w) return;
      if (lo.mainWeapons.length >= MAX_MAIN_WEAPONS) {
        // Swap with active Main Hand slot if cost fits!
        const curIdx = Math.min(p.activeMainIdx, 2);
        const oldId = lo.mainWeapons[curIdx];
        const oldCost = WEAPON_MAP[oldId]?.cost || 0;
        if (computeLoadoutCost(lo) - oldCost + w.cost > MAX_COST) return this.showToast(`超出 Max Cost ${MAX_COST}！`);
        lo.mainWeapons[curIdx] = w.id;
        bp.weapons.splice(idx, 1, oldId);
      } else {
        if (!canFitInCost(lo, w.cost)) return this.showToast(`超出 Max Cost ${MAX_COST}！`);
        lo.mainWeapons.push(w.id);
        bp.weapons.splice(idx, 1);
      }
      refresh();
    });

    this.elPanelContent.querySelectorAll('[data-bp-eqoff]').forEach(b => b.onclick = () => {
      const idx = Number(b.dataset.bpEqoff);
      const w = WEAPON_MAP[bp.weapons[idx]];
      if (!w || !w.offhandCapable) return;
      if (lo.offhands.length >= MAX_OFFHANDS) {
        const curIdx = Math.min(p.activeOffhandIdx, 1);
        const oldId = lo.offhands[curIdx];
        const oldCost = WEAPON_MAP[oldId]?.cost || 0;
        if (computeLoadoutCost(lo) - oldCost + w.cost > MAX_COST) return this.showToast(`超出 Max Cost ${MAX_COST}！`);
        lo.offhands[curIdx] = w.id;
        bp.weapons.splice(idx, 1, oldId);
      } else {
        if (!canFitInCost(lo, w.cost)) return this.showToast(`超出 Max Cost ${MAX_COST}！`);
        lo.offhands.push(w.id);
        bp.weapons.splice(idx, 1);
      }
      refresh();
    });

    this.elPanelContent.querySelectorAll('[data-bp-eqab]').forEach(b => b.onclick = () => {
      const idx = Number(b.dataset.bpEqab);
      const ab = ABILITY_ITEM_MAP[bp.abilityItems[idx]];
      if (!ab) return;
      const oldId = lo.abilityItems[0] || null;
      const oldCost = oldId ? (ABILITY_ITEM_MAP[oldId]?.cost || 0) : 0;
      if (computeLoadoutCost(lo) - oldCost + ab.cost > MAX_COST) return this.showToast(`超出 Max Cost ${MAX_COST}！`);
      bp.abilityItems.splice(idx, 1);
      if (oldId) bp.abilityItems.push(oldId);
      lo.abilityItems = [ab.id];
      refresh();
    });

    this.elPanelContent.querySelectorAll('[data-bp-eqsig]').forEach(b => b.onclick = () => {
      const idx = Number(b.dataset.bpEqsig);
      const newSig = bp.signatures.splice(idx, 1)[0];
      if (lo.signature) bp.signatures.push(lo.signature);
      lo.signature = newSig;
      refresh();
    });

    this.elPanelContent.querySelectorAll('[data-bp-eqperk]').forEach(b => b.onclick = () => {
      const idx = Number(b.dataset.bpEqperk);
      const pk = PERK_MAP[bp.perks[idx]];
      if (!pk) return;
      if (!canFitInCost(lo, pk.cost)) return this.showToast(`超出 Max Cost ${MAX_COST}！`);
      lo.perks.push(pk.id);
      bp.perks.splice(idx, 1);
      refresh();
    });

    this.elPanelContent.querySelectorAll('[data-bp-dbl]').forEach(el => el.ondblclick = () => {
      const [kind, rawIdx] = el.dataset.bpDbl.split(':');
      const idx = Number(rawIdx);
      if (kind === 'gadget' || kind === 'spell') {
        const emptySlot = p.tacticalSlots.findIndex(s => !s);
        equipTacIntoSlot(kind, idx, emptySlot !== -1 ? emptySlot : this.selectedTacSlot);
      } else if (kind === 'weapon') {
        const w = WEAPON_MAP[bp.weapons[idx]];
        if (w?.category === 'shield') {
          this.elPanelContent.querySelector(`[data-bp-eqoff="${idx}"]`)?.click();
        } else {
          this.elPanelContent.querySelector(`[data-bp-eqmain="${idx}"]`)?.click();
        }
      } else if (kind === 'ab') {
        this.elPanelContent.querySelector(`[data-bp-eqab="${idx}"]`)?.click();
      } else if (kind === 'sig') {
        this.elPanelContent.querySelector(`[data-bp-eqsig="${idx}"]`)?.click();
      } else if (kind === 'perk') {
        this.elPanelContent.querySelector(`[data-bp-eqperk="${idx}"]`)?.click();
      }
    });
  }

  // ===================== LEVEL-UP 3-CHOICE MODAL & SETTLEMENT =====================
  showLevelUpModal(cards, newLevel) {
    this.elLevelModal.classList.remove('hidden');
    this.elLevelModal.innerHTML = `
      <div class="modal-box">
        <h2 style="margin:0 0 4px;">Lv.${newLevel} 戰術強化選擇</h2>
        <p class="muted" style="margin:0;">道具將自動裝入底部 3 格戰術槽（滿格則存入 [Tab] 背包隨時替換）</p>
        <div class="choice-row">
          ${cards.map((c, idx) => `
            <div class="choice-card" style="border-color:${c.color}" data-pick-card="${idx}">
              <div class="insp-icon-frame" style="border-color:${c.color}">${ico(c.icon || 'cat_perk', 'xl')}</div>
              <h3 style="color:${c.color};margin:4px 0 0;">${c.title}</h3>
              <span class="pill" style="border-color:${c.color}">${c.badge}</span>
              <p class="muted" style="color:#e2e8f0;margin:4px 0;">${c.desc}</p>
              <button class="btn-sm">選擇</button>
            </div>
          `).join('')}
        </div>
      </div>
    `;
    this.elLevelModal.querySelectorAll('[data-pick-card]').forEach(el => {
      el.onclick = () => {
        this.elLevelModal.classList.add('hidden');
        this.game?.selectLevelUpCard(Number(el.dataset.pickCard));
      };
    });
  }

  showSettlementScreen(summary) {
    this.closeAllPanels();
    this.elLevelModal.classList.add('hidden');
    this.elSettlementModal.classList.remove('hidden');
    const mins = Math.floor(summary.elapsedSec / 60);
    const secs = Math.floor(summary.elapsedSec % 60).toString().padStart(2, '0');

    this.elSettlementModal.innerHTML = `
      <div class="modal-box">
        <h2 style="color:${summary.victory ? '#FFD700' : '#63B3ED'}">
          ${summary.victory ? 'VICTORY 凱旋通關!' : 'SETTLEMENT 撤離結算'}
        </h2>
        <p>${summary.summaryReason}</p>
        <div class="settle-stats">
          <div>生存時間: <b>${mins}:${secs}</b></div>
          <div>擊殺: <b>${summary.kills}</b> (首領 <b>${summary.bossKills}</b>)</div>
          <div>${ico('ico_gold', 'xs')} 金幣: <b style="color:#FFD700">+${summary.goldEarned}</b></div>
          <div>${ico('hud_ult', 'xs')} 局外經驗: <b style="color:#63B3ED">+${summary.xpEarned} XP (Lv.${this.meta.metaLevel})</b></div>
        </div>
        <div class="deck-bar" style="text-align:left; margin:12px 0;">
          <div><strong>本局永久帶出武器:</strong>
            ${summary.newlyExtractedNames.length > 0 ? summary.newlyExtractedNames.join('、') : '<span class="muted">無新鍛造未解鎖武器</span>'}
          </div>
          <div style="margin-top:6px;"><strong>首領傳說/神話共鳴:</strong>
            ${summary.resonanceLog.length > 0
              ? summary.resonanceLog.map(r => r.status === 'overflow_gold'
                  ? `<div>• ${r.weaponName}: 滿共鳴 → +${r.goldBonus} 金幣</div>`
                  : `<div>• ${r.weaponName}: ${r.current}/${r.cap} ${r.status === 'unlocked_now' ? '【永久解鎖！】' : ''}</div>`
                ).join('')
              : '<span class="muted">無</span>'}
          </div>
        </div>
        <button class="btn-primary" id="btn-back-to-hub">返回整備大廳</button>
      </div>
    `;
    this.elSettlementModal.querySelector('#btn-back-to-hub').onclick = () => {
      this.elSettlementModal.classList.add('hidden');
      this.elHud.classList.add('hidden');
      this.elHub.classList.remove('hidden');
      this.renderMetaHub();
    };
  }

  // ===================== LIVE 60FPS ICON-FIRST HUD UPDATER =====================
  updateHud(game) {
    const p = game.localPlayer;
    if (!p || !p.computed) return;
    const st = p.computed;
    const ult = ULTIMATE_MAP[p.ultimateId] || ULTIMATE_MAP.ult_rampage;

    // 1. Bars
    const hpPct = Math.max(0, Math.min(100, (p.hp / p.maxHp) * 100));
    document.getElementById('bar-hp').style.width = `${hpPct}%`;
    document.getElementById('txt-hp').textContent =
      `${Math.ceil(p.hp)}/${p.maxHp}` + (p.extraHealth > 0 ? ` (+${Math.ceil(p.extraHealth)})` : '');

    const manaPct = Math.max(0, Math.min(100, (p.mana / p.maxMana) * 100));
    const baseManaPct = Math.max(0, Math.min(100, (p.baseMana / p.maxMana) * 100));
    document.getElementById('bar-mana').style.width = `${manaPct}%`;
    document.getElementById('bar-basemana-mark').style.left = `${baseManaPct}%`;
    document.getElementById('txt-mana').textContent = `${Math.floor(p.mana)}/${p.maxMana}`;

    const stamPct = Math.max(0, Math.min(100, (p.stamina / p.maxStamina) * 100));
    document.getElementById('bar-stamina').style.width = `${stamPct}%`;
    document.getElementById('txt-stamina').textContent = `${Math.floor(p.stamina)}/${p.maxStamina}`;

    const ultPct = Math.max(0, Math.min(100, ((p.ultEnergy || 0) / ult.chargeCost) * 100));
    document.getElementById('bar-ult').style.width = `${ultPct}%`;
    document.getElementById('txt-ult').textContent = `[Q] ${Math.floor(p.ultEnergy || 0)}/${ult.chargeCost}`;

    const xpPct = Math.max(0, Math.min(100, (p.xp / p.xpReq) * 100));
    document.getElementById('bar-xp').style.width = `${xpPct}%`;
    document.getElementById('txt-xp').textContent = `Lv.${p.level} · DEF ${Math.round(st.def)} · STR ${Math.round(st.meleeStr)}`;

    // 2. Compact Icon-Only Active Effects + Timers
    const badges = [];
    if (p.combatTimer > 0) {
      badges.push(`<span class="eff-badge warn" title="戰鬥狀態">${ico('eff_sword', 'xs')}${p.combatTimer.toFixed(1)}s</span>`);
    } else {
      badges.push(`<span class="eff-badge ok" title="脫戰自然回復中">${ico('cat_healing', 'xs')}REGEN</span>`);
    }
    if (p.shieldBlockCd > 0) {
      badges.push(`<span class="eff-badge warn" title="普通格擋冷卻 (紅光仍可完美格擋)">${ico('cat_shield', 'xs')}${p.shieldBlockCd.toFixed(1)}s</span>`);
    }
    for (const [ek, info] of Object.entries(EFFECT_LABELS)) {
      if ((p.effects[ek] || 0) > 0.05) {
        badges.push(`<span class="eff-badge" style="border-color:${info.col}" title="${info.name}">${ico(info.icon, 'xs')}${p.effects[ek].toFixed(1)}s</span>`);
      }
    }
    const effHtml = badges.join('');
    if (effHtml !== this._lastEffectsHtml) {
      document.getElementById('hud-active-effects').innerHTML = effHtml;
      this._lastEffectsHtml = effHtml;
    }

    // 2B. Live Co-op Squad List (Click any teammate to send Directional Arrow Ping!)
    const teammates = game.players.filter(tp => tp !== p);
    const squadHtml = teammates.map(tp => {
      const col = PLAYER_COLORS[(tp.colorIdx || 0) % PLAYER_COLORS.length];
      const hpR = Math.max(0, Math.min(100, (tp.hp / Math.max(1, tp.maxHp)) * 100));
      const distM = Math.round(Math.hypot(tp.x - p.x, tp.y - p.y) / TILE_SIZE);
      return `
        <div class="squad-card ${tp.downed ? 'downed' : ''}" data-ping-player="${tp.id}" title="點擊發送方向箭頭標記「${tp.name}」位置!">
          ${ico(`player_${(tp.colorIdx || 0) % 5}_0`, 'xs')}
          <span style="color:${col};font-weight:800;max-width:86px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${tp.name}</span>
          <div class="squad-hp-bg"><div class="squad-hp-fill" style="width:${hpR}%;background:${tp.downed ? '#f56565' : col}"></div></div>
          <span style="font-family:monospace;color:#cbd5e0;">${distM}m</span>
          ${ico('ico_ping', 'xs')}
        </div>
      `;
    }).join('');
    if (squadHtml !== this._lastSquadHtml) {
      document.getElementById('hud-squad-list').innerHTML = squadHtml;
      this._lastSquadHtml = squadHtml;
    }

    // 3. Top-Center Timer & Kills/Gold Icons
    const m = Math.floor(game.elapsedSec / 60).toString().padStart(2, '0');
    const s = Math.floor(game.elapsedSec % 60).toString().padStart(2, '0');
    document.getElementById('hud-timer').textContent = `${m}:${s} / 25:00`;
    document.getElementById('hud-biome').innerHTML =
      `<span>${game.world.getBiomeNameAtPx(p.x, p.y)}</span><span>${ico('eff_sword', 'xs')} ${game.runKills}</span><span>${ico('ico_gold', 'xs')} ${game.runGoldEarned}</span>`;

    // 4. Top-Right Shared Resources (Icon + Number Only!)
    const resHtml = Object.entries(MATERIALS).map(([k, mat]) =>
      `<div class="hud-res-pill" title="${mat.name}" style="color:${mat.color}">${ico(mat.icon, 'xs')}<b>${game.sharedResources[k] || 0}</b></div>`
    ).join('');
    if (resHtml !== this._lastResHtml) {
      document.getElementById('hud-resources').innerHTML = resHtml;
      this._lastResHtml = resHtml;
    }

    // 5. Fancy Visual Bottom Action Bar (3 Main + ⇄ + 2 Off + F/E + 3 Gadget/Spell + 1 Ability + Auto toggles!)
    const mainBoxes = [0, 1, 2].map(idx => {
      const wId = p.loadout.mainWeapons[idx];
      if (wId && WEAPON_MAP[wId]) {
        const w = WEAPON_MAP[wId];
        const act = idx === p.activeMainIdx;
        const spr = w.id === 'bladed_shield' ? `shd_bladed_${p.bladedShieldElement || 'fire'}` : w.sprite;
        let sub = '';
        if (act && w.id === 'soul_scythe') sub = `<span class="hsub">✪${p.scytheStars || 0}</span>`;
        else if (act && w.id === 'staff_of_inferno') sub = `<span class="hsub">${p.orbitFireballs || 0}🔥</span>`;
        else if (act && w.id === 'virtuoso') sub = `<span class="hsub">M${(p.virtuosoMode || 0) + 1}</span>`;
        return `<div class="hot-slot ${act ? 'active' : ''}" data-hot-act="main:${idx}" title="[${idx + 1}] ${w.name}"><span class="hk">${idx + 1}</span>${ico(spr, 'md')}${sub}</div>`;
      }
      if (idx === 0 && p.loadout.mainWeapons.length === 0) {
        return `<div class="hot-slot active" data-hot-act="main:0" title="[1] 徒手拳擊 (1 DMG)"><span class="hk">1</span>${ico('wpn_fist', 'md')}<span class="hsub">1D</span></div>`;
      }
      return `<div class="hot-slot empty" title="空主手 [${idx + 1}]"><span class="hk">${idx + 1}</span></div>`;
    }).join('');

    const offBoxes = [0, 1].map(idx => {
      const oId = p.loadout.offhands[idx];
      if (oId && WEAPON_MAP[oId]) {
        const w = WEAPON_MAP[oId];
        const act = idx === p.activeOffhandIdx;
        const spr = w.id === 'bladed_shield' ? `shd_bladed_${p.bladedShieldElement || 'fire'}` : w.sprite;
        return `<div class="hot-slot ${act ? 'active' : ''}" data-hot-act="off:${idx}" title="[X] 副手 ${idx + 1}: ${w.name}"><span class="hk">X${idx + 1}</span>${ico(spr, 'md')}</div>`;
      }
      return `<div class="hot-slot empty" title="空副手"><span class="hk">X${idx + 1}</span></div>`;
    }).join('');

    const fCd = p.shieldBlockCd > 0 ? `<div class="hcd">${Math.ceil(p.shieldBlockCd)}s</div>` : '';
    const eCdVal = Math.max(p.skillECd || 0, p.doubleECd || 0);
    const eCd = eCdVal > 0 ? `<div class="hcd">${Math.ceil(eCdVal)}s</div>` : '';

    // 3 Shared Gadget / Spell Slots!
    const tacBoxes = [0, 1, 2].map(idx => {
      const slot = p.tacticalSlots[idx];
      const hk = idx + 4;
      if (slot && slot.kind === 'gadget' && GADGET_MAP[slot.id]) {
        const gd = GADGET_MAP[slot.id];
        const cdHtml = slot.charges <= 0 && slot.cdTimer > 0 ? `<div class="hcd">${Math.ceil(slot.cdTimer)}s</div>` : '';
        return `
          <div class="hot-slot" style="border-color:#36D6FF" data-hot-act="tac:${idx}" title="[${hk}/G] ${gd.name}">
            <span class="hk">${hk}</span>
            ${ico(gd.icon, 'md')}
            <span class="hsub">x${slot.charges}</span>
            ${cdHtml}
          </div>
        `;
      }
      if (slot && slot.kind === 'spell' && SPELL_MAP[slot.id]) {
        const sp = SPELL_MAP[slot.id];
        const rem = p.spellCds?.[sp.id] || 0;
        const cdHtml = rem > 0 ? `<div class="hcd">${Math.ceil(rem)}s</div>` : '';
        return `
          <div class="hot-slot" style="border-color:${sp.color}" data-hot-act="tac:${idx}" title="[${hk}/R] ${sp.name}">
            <span class="hk">${hk}</span>
            ${ico(sp.icon, 'md')}
            ${cdHtml}
          </div>
        `;
      }
      return `<div class="hot-slot empty" data-hot-act="tac:${idx}" title="空道具/法術槽 [${hk}]"><span class="hk">${hk}</span></div>`;
    }).join('');

    // 1 Ability Item Slot
    const ab = st.activeAbId ? ABILITY_ITEM_MAP[st.activeAbId] : null;
    const abBox = ab
      ? `<div class="hot-slot active" style="border-color:${ab.color}" title="唯一能力物: ${ab.name}"><span class="hk">能</span>${ico(ab.icon, 'md')}</div>`
      : `<div class="hot-slot empty" title="無能力物"><span class="hk">能</span></div>`;

    const hotbarHtml = `
      ${mainBoxes}
      <div class="hot-slot" data-hot-act="swap_hands" title="[V] 快速互換主手與副手"><span class="hk">V</span><b style="color:#ffd700;font-size:17px;">⇄</b></div>
      ${offBoxes}
      <div class="hot-sep"></div>
      <div class="hot-slot" data-hot-act="block_f" title="[F] 盾牌格擋 / 紅光完美格擋"><span class="hk">F</span>${ico('cat_shield', 'md')}${fCd}</div>
      <div class="hot-slot" data-hot-act="skill_e" title="[E / 雙擊E] 武器技能"><span class="hk">E</span>${ico('cat_weapon', 'md')}${eCd}</div>
      <div class="hot-sep"></div>
      ${tacBoxes}
      ${abBox}
      <div class="hot-sep"></div>
      <div class="hot-slot ${game.autoAttack ? 'on-toggle' : ''}" data-hot-act="toggle_auto" title="[Y] 自動攻擊 (${game.autoAttack ? 'ON' : 'OFF'})">
        <span class="hk">Y</span>${ico('eff_sword', 'sm')}<span class="hsub">${game.autoAttack ? 'AUTO' : 'OFF'}</span>
      </div>
      <div class="hot-slot ${game.autoAim ? 'on-toggle' : ''}" data-hot-act="toggle_aim" title="[T] 自動瞄準 (${game.autoAim ? 'ON' : 'OFF'})">
        <span class="hk">T</span>${ico('ico_arrow_buff', 'sm')}<span class="hsub">${game.autoAim ? 'AIM' : 'OFF'}</span>
      </div>
      <div class="hot-slot" data-hot-act="ping_dir" title="[P / 中鍵 / Alt+左鍵] 方向箭頭標記 Ping">
        <span class="hk">P</span>${ico('ico_ping', 'sm')}<span class="hsub">PING</span>
      </div>
    `;

    if (hotbarHtml !== this._lastHotbarHtml) {
      document.getElementById('hud-hotbar-slots').innerHTML = hotbarHtml;
      this._lastHotbarHtml = hotbarHtml;
    }
  }
}
