// Valorant-Inspired Tactical Buy Menu & Icon-First UI Controller (Devas Chronicles v2.2)
// Features:
// - Full Valorant 3-Zone Tactical Buy Screen: Left 5P Squad/Credits Column + Center Multi-Column Categorized Matrix + Bottom Wide Abilities Dock + Right Spec Sheet
// - Reflects 3x Melee DMG, 3x Faster Bow LT, 2x Magic DMG, and 1.5x Faster Wand Attack Speed
// - Strict Host-Only Game Start, 5P Roster, Directional Arrow Ping [P], Fist (0 Cost), 1-Slot Ability Item, 3 Gadget/Spell Slots
// - Strict Scroll Position Preservation across all actions

import {
  MAX_COST, MAX_MAIN_WEAPONS, MAX_OFFHANDS, MAX_TACTICAL_SLOTS, MAX_ABILITY_ITEMS,
  RARITY, SIX_STATS, MATERIALS, RESONANCE_CAP, ELEMENTS, PLAYER_COLORS, TILE_SIZE,
  ATK_INTERVAL_MULT, MELEE_DMG_MULT, BOW_LT_FACTOR, MAGIC_DMG_MULT, WAND_INTERVAL_FACTOR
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
    this.selectedTacSlot = 0; // 0, 1, 2 target slot for Gadget/Spell swap

    this.inspectedArmory = { kind: 'weapon', id: 'broken_odachi' };
    this.inspectedShop = { sub: 'perk', id: PERKS[0]?.id };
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

  // Preserves scrollTop across ALL scrollable containers so selecting/removing/buying NEVER jumps to top!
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

    document.querySelectorAll('[data-ico]').forEach(el => {
      el.innerHTML = ico(el.dataset.ico, 'sm');
    });

    document.querySelectorAll('[data-meta-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        this.activeMetaTab = btn.dataset.metaTab;
        document.querySelectorAll('[data-meta-tab]').forEach(b => b.classList.toggle('active', b === btn));
        this.renderMetaHub();
      });
    });

    document.getElementById('inp-player-name').addEventListener('change', (e) => {
      const clean = e.target.value.trim().slice(0, 16) || '冒險者';
      this.meta.playerName = clean;
      saveMetaSave(this.meta);
      this.net.localName = clean;
      if (this.net.connected) {
        this.net.send({ type: 'update_profile', name: clean });
      }
      this.renderMetaHub();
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
      this.setLobbyStatus('SOLO READY');
      this._updateLobbyRosterUi();
      this.renderMetaHub();
    });

    document.getElementById('sel-ai-companions').addEventListener('change', (e) => {
      this.aiCompanions = Number(e.target.value || 0);
      this.renderMetaHub();
    });

    document.getElementById('btn-start-run').addEventListener('click', () => {
      if (this.net.connected && !this.net.isHost) {
        this.showToast('⚠️ 只有房主 (👑 Room Owner) 可以開始遊戲！');
        return;
      }
      const runSeed = Math.floor(100000 + Math.random() * 899999);
      if (this.net.connected) {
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
        this.setLobbyStatus('SOLO READY');
      } else {
        const owner = (roster || []).find(r => r.isHost);
        this.setLobbyStatus(
          `ROOM [${this.net.roomCode}] · ${roster.length}/5P · OWNER: ${owner?.name || 'HOST'}`
        );
      }
      this._updateLobbyRosterUi();
      if (!this.game?.running) this.renderMetaHub();
    };

    document.getElementById('hud-squad-list').addEventListener('click', (e) => {
      const card = e.target.closest('[data-ping-player]');
      if (!card || !this.game?.running) return;
      this.game.pingPlayerDirection(card.dataset.pingPlayer);
    });

    document.getElementById('hud-btn-build').addEventListener('click', () => this.togglePanel('build'));
    document.getElementById('hud-btn-craft').addEventListener('click', () => this.togglePanel('craft'));
    document.getElementById('hud-btn-backpack').addEventListener('click', () => this.togglePanel('backpack'));
    document.getElementById('hud-btn-retreat').addEventListener('click', () => {
      if (this.game?.running) {
        this.game.finishRun(false, '主動撤離結算（當局已鍛造史詩以下裝備、首領共鳴與局外經驗全數保留）！');
      }
    });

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
      btnStart.textContent = 'DEPLOY // START RUN';
      return;
    }

    btnLeave?.classList.remove('hidden');
    if (aiLbl) aiLbl.classList.toggle('hidden', !this.net.isHost);

    const roster = this.net.roster || [];
    strip.innerHTML = roster.map((member, i) => {
      const col = PLAYER_COLORS[(member.colorIdx ?? i) % PLAYER_COLORS.length];
      const isMe = member.playerId === this.net.playerId;
      return `
        <span class="roster-slot ${member.isHost ? 'host' : ''}" style="border-color:${member.isHost ? '#ffd700' : col}">
          ${ico(`player_${(member.colorIdx ?? i) % 5}_0`, 'xs')}
          <span style="color:${col}">${member.isHost ? '👑 ' : ''}${member.name}${isMe ? ' (YOU)' : ''}</span>
        </span>
      `;
    }).join('');

    if (this.net.isHost) {
      btnStart.disabled = false;
      btnStart.textContent = `👑 DEPLOY SQUAD (${roster.length}/5P)`;
    } else {
      btnStart.disabled = true;
      btnStart.textContent = '🔒 AWAITING OWNER...';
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

  // ===================== META HUB RENDERING =====================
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
        <span class="pill gold">¤ <b>${this.meta.gold}</b></span>
        <span class="pill xp">LV.<b>${this.meta.metaLevel}</b> <small>(${Math.floor(this.meta.metaXp)}/${reqXp})</small></span>
        <span class="pill cost ${costUsed >= MAX_COST ? 'warn' : ''}">COST <b>${costUsed}/${MAX_COST}</b></span>
      `;

      const body = document.getElementById('meta-tab-body');
      if (this.activeMetaTab === 'armory') {
        this._renderMetaArmoryTab(body);
      } else if (this.activeMetaTab === 'shop') {
        this._renderMetaShopTab(body);
      } else if (this.activeMetaTab === 'stats_ult') {
        this._renderMetaStatsAndUltTab(body);
      } else if (this.activeMetaTab === 'settings') {
        this._renderMetaSettingsTab(body);
      }
    });
  }

  // ===================== VALORANT SHARED COMPONENTS (LEFT SQUAD + BOTTOM ABILITIES DOCK + RIGHT SPEC) =====================
  _renderValorantSquadSidebarHtml() {
    const lo = this.meta.startingLoadout;
    const costUsed = computeLoadoutCost(lo);
    const reqXp = getMetaXpRequired(this.meta.metaLevel);
    const myColorIdx = this.net.connected ? (this.net.localColorIdx ?? 0) : 0;

    const mainIcons = lo.mainWeapons.length > 0
      ? lo.mainWeapons.map(id => ico(WEAPON_MAP[id]?.sprite || 'wpn_fist', 'sm')).join('')
      : ico('wpn_fist', 'sm');
    const offIcons = lo.offhands.map(id => ico(WEAPON_MAP[id]?.sprite || 'cat_shield', 'sm')).join('');
    const abIcon = lo.abilityItems[0] ? ico(ABILITY_ITEM_MAP[lo.abilityItems[0]]?.icon || 'cat_ability', 'sm') : '';

    // 4 Teammate Slots (Connected Peers or AI Previews)
    const peers = this.net.connected
      ? (this.net.roster || []).filter(r => r.playerId !== this.net.playerId)
      : [];
    const aiNames = ['騎士・艾倫 (AI)', '遊俠・凜 (AI)', '導師・梅露 (AI)', '刺客・夜影 (AI)'];
    const aiWpns = ['wpn_iron_sword', 'wpn_great_bow', 'wpn_healing_staff', 'wpn_torrent_dagger'];

    const mateCards = [];
    for (let i = 0; i < 4; i++) {
      const peer = peers[i];
      if (peer) {
        const col = PLAYER_COLORS[(peer.colorIdx ?? (i + 1)) % 5];
        mateCards.push(`
          <div class="val-mate-card" style="border-left:2px solid ${col}">
            <div class="val-avatar-box" style="width:36px;height:36px;">${ico(`player_${(peer.colorIdx ?? (i + 1)) % 5}_0`, 'sm')}</div>
            <div class="val-mate-info">
              <div class="val-mate-name" style="color:${col}">${peer.isHost ? '👑 ' : ''}${peer.name}</div>
              <div class="val-mate-sub">CONNECTED · READY</div>
            </div>
          </div>
        `);
      } else if (!this.net.connected && i < this.aiCompanions) {
        mateCards.push(`
          <div class="val-mate-card" style="border-left:2px solid var(--val-teal)">
            <div class="val-avatar-box" style="width:36px;height:36px;">${ico(`player_${(i + 1) % 5}_0`, 'sm')}</div>
            <div class="val-mate-info">
              <div class="val-mate-name">${aiNames[i]}</div>
              <div class="val-mate-sub">AI SQUADMATE</div>
            </div>
            ${ico(aiWpns[i], 'sm')}
          </div>
        `);
      } else {
        mateCards.push(`
          <div class="val-mate-card empty">
            <div class="val-avatar-box" style="width:36px;height:36px;">${ico('cat_weapon', 'xs')}</div>
            <div class="val-mate-info">
              <div class="val-mate-name">SLOT ${i + 2} // OPEN</div>
              <div class="val-mate-sub">CO-OP / AI</div>
            </div>
          </div>
        `);
      }
    }

    return `
      <aside class="val-squad-col">
        <div class="val-self-card">
          <div class="val-self-top">
            <div class="val-avatar-box">${ico(`player_${myColorIdx % 5}_0`, 'md')}</div>
            <div style="min-width:0;">
              <div style="font-size:13px;font-weight:900;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                ${this.net.connected && this.net.isHost ? '👑 ' : ''}${this.meta.playerName}
              </div>
              <div class="val-creds-sub">LV.${this.meta.metaLevel} (${Math.floor(this.meta.metaXp)}/${reqXp})</div>
            </div>
            <div class="val-creds">
              <div class="val-creds-num">¤ ${this.meta.gold}</div>
              <div class="val-creds-sub" style="color:var(--val-teal)">COST ${costUsed}/${MAX_COST}</div>
            </div>
          </div>
          <div class="val-self-gear">
            ${ico('cat_shield', 'xs')} ${offIcons || '<span class="muted">--</span>'}
            <span style="margin-left:auto;display:inline-flex;gap:4px;align-items:center;">${mainIcons}${abIcon}</span>
          </div>
          <div class="val-quick-row">
            <button data-act-fist="1" title="Unequip main weapons -> Use Fist (3.0 DMG, 0 Cost)">FIST 0C</button>
            <button id="btn-meta-swap-hands" title="Swap Main Hand & Offhand [V]">⇄ SWAP</button>
            <button data-save-preset="0" title="Save Preset 1">SAVE P1</button>
            <button data-load-preset="0" title="Load Preset 1">LOAD P1</button>
            <button data-save-preset="1" title="Save Preset 2">SAVE P2</button>
            <button data-load-preset="1" title="Load Preset 2">LOAD P2</button>
          </div>
        </div>
        ${mateCards.join('')}
      </aside>
    `;
  }

  _renderValorantAbilitiesDockHtml() {
    const lo = this.meta.startingLoadout;
    const costUsed = computeLoadoutCost(lo);

    const mainSlots = [0, 1, 2].map(idx => {
      const wId = lo.mainWeapons[idx];
      if (wId && WEAPON_MAP[wId]) {
        const w = WEAPON_MAP[wId];
        return `
          <div class="val-eq-slot" data-val-insp="weapon:${w.id}" title="${w.name} (${w.cost}C)">
            <span class="sk">${idx + 1}</span>
            ${ico(w.sprite, 'md')}
            <span class="sc">${w.cost}C</span>
            <button class="srm" data-unequip-main="${idx}">✕</button>
          </div>
        `;
      }
      if (idx === 0 && lo.mainWeapons.length === 0) {
        return `
          <div class="val-eq-slot" data-val-insp="weapon:fist" title="徒手拳擊 Fist (3.0 DMG · 0 Cost)">
            <span class="sk">1</span>
            ${ico('wpn_fist', 'md')}
            <span class="sc">0C</span>
          </div>
        `;
      }
      return `<div class="val-eq-slot empty" title="Empty Main Slot [${idx + 1}]"><span class="sk">${idx + 1}</span></div>`;
    }).join('');

    const offSlots = [0, 1].map(idx => {
      const oId = lo.offhands[idx];
      if (oId && WEAPON_MAP[oId]) {
        const w = WEAPON_MAP[oId];
        return `
          <div class="val-eq-slot" data-val-insp="weapon:${w.id}" title="${w.name} (${w.cost}C)">
            <span class="sk">X${idx + 1}</span>
            ${ico(w.sprite, 'md')}
            <span class="sc">${w.cost}C</span>
            <button class="srm" data-unequip-off="${idx}">✕</button>
          </div>
        `;
      }
      return `<div class="val-eq-slot empty"><span class="sk">X${idx + 1}</span></div>`;
    }).join('');

    const tacSlots = [0, 1, 2].map(idx => {
      const sId = lo.spells[idx];
      if (sId && SPELL_MAP[sId]) {
        const sp = SPELL_MAP[sId];
        return `
          <div class="val-eq-slot" data-val-insp="spell:${sp.id}" title="${sp.name} (${sp.cost}C)">
            <span class="sk">${idx + 4}</span>
            ${ico(sp.icon, 'md')}
            <span class="sc">${sp.cost}C</span>
            <button class="srm" data-unequip-spell="${sp.id}">✕</button>
          </div>
        `;
      }
      return `<div class="val-eq-slot empty" title="Shared Gadget/Spell Slot [${idx + 4}]"><span class="sk">${idx + 4}</span></div>`;
    }).join('');

    const abId = lo.abilityItems[0];
    const ab = abId ? ABILITY_ITEM_MAP[abId] : null;
    const abSlot = ab
      ? `
        <div class="val-eq-slot" data-val-insp="ab:${ab.id}" title="${ab.name} (${ab.cost}C)">
          <span class="sk">AB</span>
          ${ico(ab.icon, 'md')}
          <span class="sc">${ab.cost}C</span>
          <button class="srm" data-unequip-ab="${ab.id}">✕</button>
        </div>
      `
      : `<div class="val-eq-slot empty" title="1 Ability Item Slot"><span class="sk">AB</span></div>`;

    const perksHtml = lo.perks.map(pId => {
      const pk = PERK_MAP[pId];
      if (!pk) return '';
      return `
        <div class="val-eq-slot" style="width:40px;height:40px;" data-val-insp="perk:${pk.id}" title="${pk.name}: ${pk.desc}">
          ${ico(pk.icon, 'sm')}
          <span class="sc">${pk.cost}C</span>
          <button class="srm" data-unequip-perk="${pk.id}">✕</button>
        </div>
      `;
    }).join('');

    return `
      <div class="val-abilities-dock">
        <div class="val-dock-hdr">
          <span>ABILITIES &amp; ACTIVE LOADOUT</span>
          <span style="color:var(--val-teal)">LOADOUT COST: ${costUsed} / ${MAX_COST}</span>
        </div>
        <div class="val-dock-grid">
          <div class="val-ability-box">
            <div class="val-ability-box-lbl">MAIN HAND [1 · 2 · 3]</div>
            <div class="val-slot-strip">${mainSlots}</div>
          </div>
          <button class="val-swap-mid" data-quick-swap-hands="1" title="Quick Swap Main Hand & Offhand [V]">⇄<small>SWAP</small></button>
          <div class="val-ability-box">
            <div class="val-ability-box-lbl">OFFHAND [X1 · X2]</div>
            <div class="val-slot-strip">${offSlots}</div>
          </div>
          <div class="val-ability-box">
            <div class="val-ability-box-lbl">GADGET / SPELL [4 · 5 · 6]</div>
            <div class="val-slot-strip">${tacSlots}</div>
          </div>
          <div class="val-ability-box">
            <div class="val-ability-box-lbl">ABILITY [1]</div>
            <div class="val-slot-strip">${abSlot}</div>
          </div>
        </div>
        <div class="val-perk-bar">
          <span style="font-size:10px;font-weight:900;letter-spacing:1px;color:var(--val-teal);">ACTIVE PERKS:</span>
          ${perksHtml || '<span class="muted">NONE EQUIPPED (BUY OR EQUIP IN BUY SHOP TAB)</span>'}
        </div>
      </div>
    `;
  }

  _formatWeaponSpecRows(w) {
    const s = w.stats || {};
    const rows = [];
    rows.push(['CATEGORY', `${w.category.toUpperCase()} // ${w.subtype.toUpperCase()}`]);
    rows.push(['LOADOUT COST', `${w.cost} / ${MAX_COST}`]);
    if (w.category === 'bow') {
      const lt = Math.max(0.08, (s.loadTime || 1.2) * BOW_LT_FACTOR);
      rows.push(['DRAW TIME (LT)', `${lt.toFixed(2)}s (3X FAST)`]);
      rows.push(['ARROW POWER', `${s.pow} POW`]);
    } else if (w.category === 'wand') {
      const interval = (s.atkSpd || 0.65) * WAND_INTERVAL_FACTOR;
      rows.push(['FIRE RATE', `${(1 / interval).toFixed(2)} / sec (1.5X)`]);
      if (s.magicDmg) rows.push(['MAGIC DAMAGE', `${+(s.magicDmg * MAGIC_DMG_MULT).toFixed(1)} MDMG (2X)`]);
      if (s.dmg) rows.push(['MELEE DAMAGE', `${+(s.dmg * MELEE_DMG_MULT).toFixed(1)} DMG (3X)`]);
      if (s.manaCost) rows.push(['MANA COST', `${s.manaCost}`]);
    } else {
      const interval = (s.atkSpd || 0.75) * ATK_INTERVAL_MULT;
      rows.push(['FIRE RATE', `${(1 / interval).toFixed(2)} swings / sec`]);
      if (s.dmg) rows.push(['MELEE DAMAGE', `${+(s.dmg * MELEE_DMG_MULT).toFixed(1)} DMG (3X)`]);
    }
    if (s.hp) rows.push(['BONUS HP', `${s.hp > 0 ? '+' : ''}${s.hp}`]);
    if (s.def) rows.push(['ARMOR DEF', `+${s.def}`]);
    if (s.spd) rows.push(['MOVE SPEED', `${s.spd > 0 ? '+' : ''}${s.spd}%`]);
    if (s.baseMana) rows.push(['BASE MANA', `+${s.baseMana}`]);
    if (s.lifesteal) rows.push(['LIFESTEAL', `${s.lifesteal}%`]);
    for (const ek of ['fire', 'water', 'wind', 'earth', 'light', 'dark']) {
      if (s[`em_${ek}`]) rows.push([`${ek.toUpperCase()} EM`, `${s[`em_${ek}`]}`]);
    }
    return rows;
  }

  // ===================== 1. VALORANT ARMORY TAB (6 CATEGORIZED COLUMNS) =====================
  _renderMetaArmoryTab(container) {
    const lo = this.meta.startingLoadout;

    const columns = [
      {
        title: 'SIDEARMS & DAGGERS',
        items: [
          FIST_WEAPON,
          ...WEAPONS.filter(w => w.subtype === 'dagger' || ['baseball_bat', 'iron_sword', 'diamond_sword', 'mace'].includes(w.id))
        ]
      },
      {
        title: 'SWORDS & HEAVY',
        items: WEAPONS.filter(w =>
          w.subtype === 'longsword' || w.subtype === 'greatsword' || ['pegasus', 'kazeyaiba', 'soul_scythe'].includes(w.id)
        )
      },
      {
        title: 'ODACHIS',
        items: WEAPONS.filter(w => w.subtype === 'odachi')
      },
      {
        title: 'BOWS & SNIPERS',
        items: WEAPONS.filter(w => w.category === 'bow')
      },
      {
        title: 'WANDS & STAVES',
        items: WEAPONS.filter(w => w.category === 'wand')
      },
      {
        title: 'ARMOR // SHIELDS',
        items: WEAPONS.filter(w => w.category === 'shield')
      }
    ];

    const renderWeaponTile = (w) => {
      const isFist = w.id === 'fist';
      const unlocked = isFist || this.meta.unlockedWeapons.includes(w.id);
      const equipped = isFist
        ? lo.mainWeapons.length === 0
        : (lo.mainWeapons.includes(w.id) || lo.offhands.includes(w.id));
      const activeSel = this.inspectedArmory?.kind === 'weapon' && this.inspectedArmory?.id === w.id;
      const rCol = w.nameColor || RARITY[w.rarity].color;

      let statusHtml = '';
      if (equipped) {
        statusHtml = `<span class="val-status eq">EQUIPPED · ${w.cost}C</span>`;
      } else if (unlocked) {
        statusHtml = `<span class="val-status own">OWNED · ${w.cost}C</span>`;
      } else if (w.rarity === 'legendary' || w.rarity === 'mythic') {
        const cap = w.rarity === 'mythic' ? RESONANCE_CAP.mythic : RESONANCE_CAP.legendary;
        const cur = this.meta.resonance[w.id] || 0;
        statusHtml = `<span class="val-status lock">✦ ${cur}/${cap} · ${w.cost}C</span>`;
      } else {
        statusHtml = `<span class="val-status lock">⚒ FORGE · ${w.cost}C</span>`;
      }

      return `
        <div class="val-tile ${equipped ? 'equipped' : unlocked ? 'owned' : 'locked'} ${activeSel ? 'active-sel' : ''}"
             data-val-insp="weapon:${w.id}" data-val-dbl="weapon:${w.id}">
          <span class="val-tile-rarity" style="background:${rCol}"></span>
          <div class="val-tile-art">${ico(w.sprite, 'lg')}</div>
          <div class="val-tile-foot">
            ${statusHtml}
            <div class="val-item-name">${w.name}</div>
          </div>
        </div>
      `;
    };

    container.innerHTML = `
      <div class="val-buy-screen">
        ${this._renderValorantSquadSidebarHtml()}

        <div class="val-center-col">
          <div class="val-columns-board" data-scroll-id="armory-board">
            ${columns.map(col => `
              <div class="val-cat-col">
                <div class="val-cat-hdr">${col.title}</div>
                <div class="val-cat-stack">
                  ${col.items.map(renderWeaponTile).join('')}
                </div>
              </div>
            `).join('')}
          </div>

          ${this._renderValorantAbilitiesDockHtml()}
        </div>

        <aside class="val-spec-col" id="val-spec-pane" data-scroll-id="armory-spec">
          ${this._renderArmorySpecHtml()}
        </aside>
      </div>
    `;

    this._bindValorantHubEvents(container, 'armory');
  }

  _renderArmorySpecHtml() {
    const lo = this.meta.startingLoadout;
    const { kind, id } = this.inspectedArmory || { kind: 'weapon', id: 'broken_odachi' };

    if (kind !== 'weapon') {
      const map = kind === 'spell' ? SPELL_MAP : kind === 'ab' ? ABILITY_ITEM_MAP : PERK_MAP;
      const it = map[id];
      if (!it) return '';
      const eq = (kind === 'spell' && lo.spells.includes(id)) ||
                 (kind === 'ab' && lo.abilityItems.includes(id)) ||
                 (kind === 'perk' && lo.perks.includes(id));
      return `
        <div class="val-spec-showcase">${ico(it.icon, 'xl')}</div>
        <h3 class="val-spec-name" style="color:${it.color}">${it.name}</h3>
        <div class="val-spec-sub">${kind.toUpperCase()} // ${it.cost} COST</div>
        <div class="val-spec-rule"></div>
        <div style="font-size:12.5px;line-height:1.5;">${it.desc}</div>
        <div class="val-spec-actions">
          ${eq
            ? `<button class="val-btn danger" data-rm-extra="${kind}:${it.id}">UNEQUIP 卸下</button>`
            : `<button class="val-btn teal" data-eq-extra="${kind}:${it.id}">EQUIP 裝備</button>`}
        </div>
      `;
    }

    const w = WEAPON_MAP[id] || FIST_WEAPON;
    const isFist = w.id === 'fist';
    const unlocked = isFist || this.meta.unlockedWeapons.includes(w.id);
    const inMain = lo.mainWeapons.includes(w.id);
    const inOff = lo.offhands.includes(w.id);
    const rCol = w.nameColor || RARITY[w.rarity].color;
    const rows = this._formatWeaponSpecRows(w);
    const abilities = getWeaponAbilityList(w);

    let actHtml = '';
    if (isFist) {
      actHtml = lo.mainWeapons.length === 0
        ? `<button class="val-btn teal" disabled>EQUIPPED (FIST ACTIVE)</button>`
        : `<button class="val-btn teal" data-act-fist="1">SWITCH TO FIST (0 COST)</button>`;
    } else if (unlocked) {
      const btns = [];
      if (inMain) {
        btns.push(`<button class="val-btn danger" data-unequip-main="${lo.mainWeapons.indexOf(w.id)}">UNEQUIP MAIN 卸下主手</button>`);
      } else {
        btns.push(`<button class="val-btn teal" data-eq-main="${w.id}">EQUIP MAIN 裝入主手</button>`);
      }
      if (w.offhandCapable) {
        if (inOff) {
          btns.push(`<button class="val-btn danger" data-unequip-off="${lo.offhands.indexOf(w.id)}">UNEQUIP OFFHAND 卸下副手</button>`);
        } else {
          btns.push(`<button class="val-btn" data-eq-off="${w.id}">EQUIP OFFHAND 裝入副手</button>`);
        }
      }
      actHtml = btns.join('');
    } else if (w.rarity === 'legendary' || w.rarity === 'mythic') {
      const cap = w.rarity === 'mythic' ? 100 : 20;
      const cur = this.meta.resonance[w.id] || 0;
      actHtml = `<div class="muted" style="border:1px solid var(--val-line);padding:8px;text-align:center;">BOSS DROP ONLY · RESONANCE ${cur}/${cap}</div>`;
    } else {
      actHtml = `<div class="muted" style="border:1px solid var(--val-line);padding:8px;text-align:center;">CRAFT IN-RUN [C] TO UNLOCK PERMANENTLY</div>`;
    }

    return `
      <div class="val-spec-showcase">${ico(w.sprite, 'xl')}</div>
      <h3 class="val-spec-name" style="color:${rCol}">${w.name}</h3>
      <div class="val-spec-sub">${w.en} // ${RARITY[w.rarity].name}</div>
      <div class="val-spec-rule"></div>
      <div class="val-spec-table">
        ${rows.map(([k, v]) => `<div class="val-spec-row"><span>${k}</span><b>${v}</b></div>`).join('')}
      </div>
      <div class="val-spec-actions">${actHtml}</div>
      <div class="val-spec-abilities">
        ${abilities.map(a => `<div class="val-spec-ab"><span class="ab-trig">[${a.trigger}] ${a.name}</span><div>${a.desc}</div></div>`).join('')}
      </div>
      ${w.lore ? `<div class="val-spec-lore">"${w.lore}"</div>` : ''}
    `;
  }

  // ===================== 2. VALORANT BUY SHOP TAB (5 CATEGORIZED COLUMNS ALL AT ONCE!) =====================
  _renderMetaShopTab(container) {
    const lo = this.meta.startingLoadout;

    const shopColumns = [
      {
        title: 'OFFENSE & CLASS PERKS',
        sub: 'perk',
        items: PERKS.slice(0, 24)
      },
      {
        title: 'DEFENSE & AURA PERKS',
        sub: 'perk',
        items: PERKS.slice(24)
      },
      {
        title: 'TACTICAL SPELLS [4·5·6]',
        sub: 'spell',
        items: SPELLS
      },
      {
        title: 'POWDERS & GEMS [1 AB]',
        sub: 'ab',
        items: ABILITY_ITEMS.filter(a => a.id.startsWith('powder_') || a.id === 'super_powder' || ['ruby', 'sapphire', 'topaz', 'aquamarine', 'simple_prism', 'elemental_prism'].includes(a.id))
      },
      {
        title: 'ARROWS & TOOLS [1 AB]',
        sub: 'ab',
        items: ABILITY_ITEMS.filter(a => !(a.id.startsWith('powder_') || a.id === 'super_powder' || ['ruby', 'sapphire', 'topaz', 'aquamarine', 'simple_prism', 'elemental_prism'].includes(a.id)))
      }
    ];

    const isOwned = (sub, id) =>
      sub === 'perk' ? this.meta.unlockedPerks.includes(id)
      : sub === 'spell' ? this.meta.unlockedSpells.includes(id)
      : this.meta.unlockedAbilityItems.includes(id);

    const isEquipped = (sub, id) =>
      sub === 'perk' ? lo.perks.includes(id)
      : sub === 'spell' ? lo.spells.includes(id)
      : lo.abilityItems.includes(id);

    const renderShopTile = (sub, item) => {
      const owned = isOwned(sub, item.id);
      const eq = isEquipped(sub, item.id);
      const activeSel = this.inspectedShop?.id === item.id;
      let statusHtml = '';
      if (eq) statusHtml = `<span class="val-status eq">EQUIPPED · ${item.cost}C</span>`;
      else if (owned) statusHtml = `<span class="val-status own">OWNED · ${item.cost}C</span>`;
      else statusHtml = `<span class="val-status price">¤ ${item.goldPrice} · ${item.cost}C</span>`;

      return `
        <div class="val-tile ${eq ? 'equipped' : owned ? 'owned' : ''} ${activeSel ? 'active-sel' : ''}"
             data-shop-insp="${sub}:${item.id}" data-shop-dbl="${sub}:${item.id}">
          <span class="val-tile-rarity" style="background:${item.color || '#17e8b5'}"></span>
          <div class="val-tile-art">${ico(item.icon, 'lg')}</div>
          <div class="val-tile-foot">
            ${statusHtml}
            <div class="val-item-name">${item.name}</div>
          </div>
        </div>
      `;
    };

    container.innerHTML = `
      <div class="val-buy-screen">
        ${this._renderValorantSquadSidebarHtml()}

        <div class="val-center-col">
          <div class="val-columns-board" data-scroll-id="shop-board">
            ${shopColumns.map(col => `
              <div class="val-cat-col">
                <div class="val-cat-hdr">${col.title}</div>
                <div class="val-cat-stack">
                  ${col.items.map(it => renderShopTile(col.sub, it)).join('')}
                </div>
              </div>
            `).join('')}
          </div>

          ${this._renderValorantAbilitiesDockHtml()}
        </div>

        <aside class="val-spec-col" id="val-spec-pane" data-scroll-id="shop-spec">
          ${this._renderShopSpecHtml()}
        </aside>
      </div>
    `;

    this._bindValorantHubEvents(container, 'shop');
  }

  _renderShopSpecHtml() {
    const lo = this.meta.startingLoadout;
    const { sub, id } = this.inspectedShop || { sub: 'perk', id: PERKS[0].id };
    const map = sub === 'perk' ? PERK_MAP : sub === 'spell' ? SPELL_MAP : ABILITY_ITEM_MAP;
    const item = map[id] || PERKS[0];
    const unlockedList = sub === 'perk' ? this.meta.unlockedPerks
      : sub === 'spell' ? this.meta.unlockedSpells : this.meta.unlockedAbilityItems;
    const owned = unlockedList.includes(item.id);
    const eq = sub === 'perk' ? lo.perks.includes(item.id)
      : sub === 'spell' ? lo.spells.includes(item.id) : lo.abilityItems.includes(item.id);

    const rows = [
      ['TYPE', sub === 'perk' ? 'PASSIVE PERK' : sub === 'spell' ? 'TACTICAL SPELL [4·5·6]' : 'UNIQUE ABILITY ITEM [MAX 1]'],
      ['LOADOUT COST', `${item.cost} / ${MAX_COST}`],
      ['UNLOCK PRICE', owned ? 'OWNED' : `¤ ${item.goldPrice}`]
    ];
    if (item.cd) rows.push(['COOLDOWN', `${item.cd}s`]);
    if (item.manaCost) rows.push(['MANA COST', `${item.manaCost}`]);
    if (item.staminaCost) rows.push(['STAMINA COST', `${item.staminaCost}`]);

    return `
      <div class="val-spec-showcase">${ico(item.icon, 'xl')}</div>
      <h3 class="val-spec-name" style="color:${item.color || '#ece8e1'}">${item.name}</h3>
      <div class="val-spec-sub">${sub.toUpperCase()} // ${owned ? 'UNLOCKED' : `¤ ${item.goldPrice}`}</div>
      <div class="val-spec-rule"></div>
      <div class="val-spec-table">
        ${rows.map(([k, v]) => `<div class="val-spec-row"><span>${k}</span><b>${v}</b></div>`).join('')}
      </div>
      <div class="val-spec-abilities">
        <div class="val-spec-ab"><span class="ab-trig">EFFECT</span><div>${item.desc}</div></div>
      </div>
      <div class="val-spec-actions">
        ${!owned
          ? `<button class="val-btn teal" data-buy-item="${sub}:${item.id}">BUY &amp; EQUIP // ¤ ${item.goldPrice}</button>`
          : (eq
              ? `<button class="val-btn danger" data-rm-extra="${sub}:${item.id}">UNEQUIP 卸下</button>`
              : `<button class="val-btn teal" data-eq-extra="${sub}:${item.id}">${sub === 'ab' && lo.abilityItems.length > 0 ? 'SWAP ABILITY 替換能力槽' : 'EQUIP 裝備上陣'}</button>`)
        }
      </div>
    `;
  }

  _bindValorantHubEvents(container, mode) {
    const lo = this.meta.startingLoadout;

    // Inspect weapon/ability dock items without jumping scroll!
    container.querySelectorAll('[data-val-insp]').forEach(el => {
      el.addEventListener('click', (e) => {
        if (e.target.closest('button')) return;
        const [kind, id] = el.dataset.valInsp.split(':');
        if (mode === 'shop' && kind !== 'weapon') {
          this.inspectedShop = { sub: kind, id };
          container.querySelectorAll('.val-tile').forEach(t => {
            t.classList.toggle('active-sel', t.dataset.shopInsp === `${kind}:${id}`);
          });
          const pane = container.querySelector('#val-spec-pane');
          if (pane) { pane.innerHTML = this._renderShopSpecHtml(); this._bindSpecActions(pane); }
        } else {
          this.inspectedArmory = { kind, id };
          container.querySelectorAll('.val-tile').forEach(t => {
            t.classList.toggle('active-sel', t.dataset.valInsp === `${kind}:${id}`);
          });
          const pane = container.querySelector('#val-spec-pane');
          if (pane) { pane.innerHTML = this._renderArmorySpecHtml(); this._bindSpecActions(pane); }
        }
      });
    });

    // Double-click Armory weapon tile -> Instant Equip / Unequip
    container.querySelectorAll('[data-val-dbl]').forEach(el => {
      el.addEventListener('dblclick', () => {
        const [kind, id] = el.dataset.valDbl.split(':');
        if (kind !== 'weapon') return;
        if (id === 'fist') { lo.mainWeapons = []; saveMetaSave(this.meta); this.renderMetaHub(); return; }
        if (!this.meta.unlockedWeapons.includes(id)) return;
        const w = WEAPON_MAP[id];
        if (lo.mainWeapons.includes(id)) {
          lo.mainWeapons = lo.mainWeapons.filter(x => x !== id);
          saveMetaSave(this.meta); this.renderMetaHub();
        } else if (lo.offhands.includes(id)) {
          lo.offhands = lo.offhands.filter(x => x !== id);
          saveMetaSave(this.meta); this.renderMetaHub();
        } else if (w.category === 'shield') {
          this._equipMetaOffhand(id);
        } else {
          this._equipMetaMain(id);
        }
      });
    });

    // Inspect & Double-click Buy Shop tile -> Buy OR Equip/Unequip!
    container.querySelectorAll('[data-shop-insp]').forEach(el => {
      el.addEventListener('click', () => {
        const [sub, id] = el.dataset.shopInsp.split(':');
        this.inspectedShop = { sub, id };
        container.querySelectorAll('.val-tile').forEach(t => {
          t.classList.toggle('active-sel', t.dataset.shopInsp === `${sub}:${id}`);
        });
        const pane = container.querySelector('#val-spec-pane');
        if (pane) { pane.innerHTML = this._renderShopSpecHtml(); this._bindSpecActions(pane); }
      });
    });

    container.querySelectorAll('[data-shop-dbl]').forEach(el => {
      el.addEventListener('dblclick', () => {
        const [sub, id] = el.dataset.shopDbl.split(':');
        const list = sub === 'perk' ? this.meta.unlockedPerks : sub === 'spell' ? this.meta.unlockedSpells : this.meta.unlockedAbilityItems;
        if (!list.includes(id)) {
          this._buyShopItemBySub(sub, id);
        } else {
          this._toggleMetaExtra(sub, id);
        }
      });
    });

    const swapBtn = container.querySelector('#btn-meta-swap-hands');
    if (swapBtn) swapBtn.onclick = () => this._quickSwapMetaHands();
    container.querySelectorAll('[data-quick-swap-hands]').forEach(b => b.onclick = () => this._quickSwapMetaHands());

    container.querySelectorAll('[data-save-preset]').forEach(b => b.onclick = () => {
      const idx = Number(b.dataset.savePreset);
      this.meta.presets[idx] = JSON.parse(JSON.stringify(lo));
      saveMetaSave(this.meta); this.showToast(`SAVED PRESET P${idx + 1}`); this.renderMetaHub();
    });
    container.querySelectorAll('[data-load-preset]').forEach(b => b.onclick = () => {
      const idx = Number(b.dataset.loadPreset);
      if (!this.meta.presets[idx]) return this.showToast(`PRESET P${idx + 1} IS EMPTY`);
      this.meta.startingLoadout = JSON.parse(JSON.stringify(this.meta.presets[idx]));
      validateStartingLoadout(this.meta);
      saveMetaSave(this.meta); this.renderMetaHub();
    });

    this._bindSpecActions(container);
  }

  _bindSpecActions(root) {
    const lo = this.meta.startingLoadout;
    root.querySelectorAll('[data-act-fist]').forEach(b => b.onclick = () => {
      lo.mainWeapons = []; saveMetaSave(this.meta); this.renderMetaHub();
    });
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
    root.querySelectorAll('[data-eq-main]').forEach(b => b.onclick = () => this._equipMetaMain(b.dataset.eqMain));
    root.querySelectorAll('[data-eq-off]').forEach(b => b.onclick = () => this._equipMetaOffhand(b.dataset.eqOff));
    root.querySelectorAll('[data-eq-extra]').forEach(b => b.onclick = () => {
      const [k, id] = b.dataset.eqExtra.split(':');
      this._toggleMetaExtra(k, id, true);
    });
    root.querySelectorAll('[data-rm-extra]').forEach(b => b.onclick = () => {
      const [k, id] = b.dataset.rmExtra.split(':');
      this._toggleMetaExtra(k, id, false);
    });
    root.querySelectorAll('[data-buy-item]').forEach(b => b.onclick = () => {
      const [sub, id] = b.dataset.buyItem.split(':');
      this._buyShopItemBySub(sub, id);
    });
  }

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

  _buyShopItemBySub(sub, id) {
    const catalog = sub === 'perk' ? PERKS : sub === 'spell' ? SPELLS : ABILITY_ITEMS;
    const unlockedList = sub === 'perk' ? this.meta.unlockedPerks
      : sub === 'spell' ? this.meta.unlockedSpells : this.meta.unlockedAbilityItems;
    if (unlockedList.includes(id)) return;
    const item = catalog.find(x => x.id === id);
    if (!item) return;
    if (this.meta.gold < item.goldPrice) return this.showToast('金幣不足 (INSUFFICIENT CREDITS)！');
    this.meta.gold -= item.goldPrice;
    unlockedList.push(item.id);

    const lo = this.meta.startingLoadout;
    if (sub === 'perk' && canFitInCost(lo, item.cost)) {
      lo.perks.push(item.id);
    } else if (sub === 'spell' && lo.spells.length < MAX_TACTICAL_SLOTS && canFitInCost(lo, item.cost)) {
      lo.spells.push(item.id);
    } else if (sub === 'ab') {
      const prevCost = lo.abilityItems[0] ? (ABILITY_ITEM_MAP[lo.abilityItems[0]]?.cost || 0) : 0;
      if (lo.abilityItems.length === 0 && canFitInCost(lo, item.cost)) {
        lo.abilityItems = [item.id];
      } else if (computeLoadoutCost(lo) - prevCost + item.cost <= MAX_COST) {
        lo.abilityItems = [item.id];
      }
    }
    saveMetaSave(this.meta);
    this.showToast(`PURCHASED: ${item.name}`);
    this.renderMetaHub();
  }

  // ===================== 3. AGENT STATS & 15 ULTIMATES TAB =====================
  _renderMetaStatsAndUltTab(container) {
    const budget = getMetaSkillPointBudget(this.meta.metaLevel);
    const used = getAllocatedMetaPoints(this.meta);
    const selUlt = ULTIMATE_MAP[this.meta.selectedUltimate] || ULTIMATES[0];

    container.innerHTML = `
      <div class="split-2">
        <div class="panel-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <h3 style="margin:0;letter-spacing:1px;">// AGENT ATTRIBUTES 六維配點</h3>
            <span class="pill cost">POINTS <b>${budget - used} / ${budget}</b></span>
          </div>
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
                    <button class="val-btn" data-stat-sub="${st.id}">−</button>
                    <button class="val-btn teal" data-stat-add="${st.id}">＋</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
          <button class="val-btn" id="btn-reset-stats" style="margin-top:10px;">RESET ATTRIBUTES</button>
        </div>

        <div class="panel-card">
          <h3 style="margin:0 0 8px;letter-spacing:1px;">// ULTIMATE ABILITY [Q]</h3>
          <div style="display:flex;gap:12px;align-items:center;background:var(--val-teal-own);border:1px solid var(--val-teal);padding:10px;margin-bottom:10px;">
            ${ico(selUlt.icon, 'xl')}
            <div>
              <h4 style="margin:0;font-size:17px;color:${selUlt.color}">${selUlt.name}</h4>
              <span class="pill gold">⚡ ENERGY COST: ${selUlt.chargeCost}</span>
              <div style="font-size:12px;margin-top:5px;">${selUlt.desc}</div>
            </div>
          </div>

          <div class="ult-grid" data-scroll-id="ult-grid">
            ${ULTIMATES.map(u => {
              const active = this.meta.selectedUltimate === u.id;
              return `
                <div class="val-tile ${active ? 'equipped active-sel' : ''}" data-pick-ult="${u.id}">
                  <div class="val-tile-art">${ico(u.icon, 'md')}</div>
                  <div class="val-tile-foot">
                    <span class="val-status ${active ? 'eq' : 'own'}">${active ? 'EQUIPPED' : `${u.chargeCost}⚡`}</span>
                    <div class="val-item-name">${u.name.split(' ')[0]}</div>
                  </div>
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

  // ===================== 4. CONTROLS TAB =====================
  _renderMetaSettingsTab(container) {
    const labels = [
      ['skillE', 'cat_weapon', '武器主動技 [單按 E / 雙擊 E]'],
      ['shieldBlock', 'cat_shield', '副手盾牌格擋 / 紅光完美格擋'],
      ['handSwap', 'wpn_torrent_dagger', '主手 ⇄ 副手快速互換'],
      ['offhandSwap', 'shd_iron', '副手槽 1 / 2 切換'],
      ['tactical1', 'cat_spell', '道具/法術共用槽 1'],
      ['tactical2', 'cat_gadget', '道具/法術共用槽 2'],
      ['tactical3', 'gdg_grenade', '道具/法術共用槽 3'],
      ['ultimate', 'hud_ult', '施放終極大絕 Ultimate'],
      ['dash', 'cat_mobility', '衝刺閃避 Dash'],
      ['ping', 'ico_ping', '方向箭頭標記 Ping (亦支援中鍵 / Alt+左鍵)'],
      ['autoAttack', 'eff_sword', '自動攻擊開關 (預設 ON)'],
      ['autoAim', 'ico_arrow_buff', '自動瞄準開關'],
      ['buildMenu', 'bld_arrow_turret', '戰術建造選單'],
      ['craftMenu', 'bld_forge', '魔晶鍛造商店'],
      ['backpack', 'ico_cost', '戰術配裝與背包面板'],
      ['manaCharge', 'cat_mana', '長按突破 BaseMana 強行聚魔']
    ];
    container.innerHTML = `
      <div class="panel-card">
        <h3 style="margin:0 0 10px;letter-spacing:1px;">// KEYBINDINGS 快捷鍵設定</h3>
        <div class="stat-alloc-list">
          ${labels.map(([k, ic, title]) => `
            <div class="stat-alloc-row">
              <span style="display:inline-flex;align-items:center;gap:8px;">${ico(ic, 'sm')} ${title}</span>
              <button class="val-btn ${this.capturingKeyFor === k ? 'teal' : ''}" data-rebind="${k}">
                ${this.capturingKeyFor === k ? 'PRESS KEY...' : this.meta.keybinds[k]}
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

  // ===================== IN-RUN VALORANT TACTICAL PANELS ([B], [C], [Tab]) =====================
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

      const cols = [
        { title: 'FORTIFICATIONS & TECH', items: BUILDINGS.slice(0, 4) },
        { title: 'TACTICAL TURRETS', items: BUILDINGS.slice(4, 9) },
        { title: 'STRATEGIC STRUCTURES', items: BUILDINGS.slice(9) }
      ];

      this.elPanelContent.innerHTML = `
        <div class="modal-head">
          <h3><span class="val-slash">//</span> [B] TACTICAL STRUCTURES 陣地建造</h3>
          <button class="val-btn" id="btn-close-panel">✕ CLOSE [ESC]</button>
        </div>
        <div class="val-buy-screen modal-mode">
          <div class="val-columns-board">
            ${cols.map(c => `
              <div class="val-cat-col">
                <div class="val-cat-hdr">${c.title}</div>
                <div class="val-cat-stack">
                  ${c.items.map(b => {
                    const ok = hasResources(g.sharedResources, b.cost);
                    const act = b.id === selBld.id;
                    return `
                      <div class="val-tile ${ok ? 'owned' : 'locked'} ${act ? 'active-sel' : ''}"
                           data-bld-insp="${b.id}" data-bld-dbl="${b.id}">
                        <div class="val-tile-art">${ico(b.sprite, 'lg')}</div>
                        <div class="val-tile-foot">
                          <span class="val-status ${ok ? 'eq' : 'lock'}">${ok ? 'READY' : 'LACK MATS'} · HP ${b.hp}</span>
                          <div class="val-item-name">${b.name.split(' ')[0]}</div>
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            `).join('')}
          </div>

          <aside class="val-spec-col">
            <div class="val-spec-showcase">${ico(selBld.sprite, 'xl')}</div>
            <h3 class="val-spec-name">${selBld.name}</h3>
            <div class="val-spec-sub">MAX HP: ${selBld.hp}</div>
            <div class="val-spec-rule"></div>
            ${this._formatMatChips(selBld.cost, g.sharedResources)}
            <div style="font-size:12px;line-height:1.5;margin-top:8px;">${selBld.desc}</div>
            <div class="val-spec-actions">
              <button class="val-btn ${selAfford ? 'teal' : ''}" data-pick-build="${selBld.id}">
                ${selAfford ? 'DEPLOY STRUCTURE 預覽放置' : 'INSUFFICIENT MATERIALS'}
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

      const cols = [
        { title: 'FIELD SUPPLIES', items: CRAFTING_RECIPES.filter(r => r.type === 'consumable') },
        { title: 'UNCOMMON (ANYWHERE)', items: CRAFTING_RECIPES.filter(r => r.type === 'weapon' && !r.requiresForge) },
        { title: 'RARE FORGE', items: CRAFTING_RECIPES.filter(r => r.type === 'weapon' && r.requiresForge && WEAPON_MAP[r.weaponId]?.rarity === 'rare') },
        { title: 'EPIC PHYSICAL', items: CRAFTING_RECIPES.filter(r => r.type === 'weapon' && WEAPON_MAP[r.weaponId]?.rarity === 'epic' && !Object.keys(r.cost).some(k => k.startsWith('crystal_'))) },
        { title: 'EPIC CRYSTAL', items: CRAFTING_RECIPES.filter(r => r.type === 'weapon' && WEAPON_MAP[r.weaponId]?.rarity === 'epic' && Object.keys(r.cost).some(k => k.startsWith('crystal_'))) }
      ];

      const renderTile = (rcp) => {
        const affordable = hasResources(g.sharedResources, rcp.cost);
        const forgeOk = !rcp.requiresForge || nearForge;
        const act = rcp.id === selRcp.id;
        if (rcp.type === 'consumable') {
          return `
            <div class="val-tile ${affordable ? 'owned' : 'locked'} ${act ? 'active-sel' : ''}"
                 data-rcp-insp="${rcp.id}" data-rcp-dbl="${rcp.id}">
              <div class="val-tile-art">${ico(rcp.icon || 'gdg_large_hp', 'lg')}</div>
              <div class="val-tile-foot">
                <span class="val-status ${affordable ? 'eq' : 'lock'}">${affordable ? 'CRAFTABLE' : 'LACK MATS'}</span>
                <div class="val-item-name">${rcp.name.split(' ')[0]}</div>
              </div>
            </div>
          `;
        }
        const w = WEAPON_MAP[rcp.weaponId];
        const owned = p.loadout.mainWeapons.includes(w.id) || p.loadout.offhands.includes(w.id) || p.backpack.weapons.includes(w.id);
        const rCol = w.nameColor || RARITY[w.rarity].color;
        return `
          <div class="val-tile ${owned ? 'equipped' : (affordable && forgeOk) ? 'owned' : 'locked'} ${act ? 'active-sel' : ''}"
               data-rcp-insp="${rcp.id}" data-rcp-dbl="${rcp.id}">
            <span class="val-tile-rarity" style="background:${rCol}"></span>
            <div class="val-tile-art">${ico(w.sprite, 'lg')}</div>
            <div class="val-tile-foot">
              <span class="val-status ${owned ? 'eq' : (affordable && forgeOk) ? 'own' : 'lock'}">
                ${owned ? 'OWNED' : (!forgeOk ? 'NEED FORGE' : affordable ? `FORGE · ${w.cost}C` : `${w.cost}C`)}
              </span>
              <div class="val-item-name">${w.name}</div>
            </div>
          </div>
        `;
      };

      const renderSpec = () => {
        const affordable = hasResources(g.sharedResources, selRcp.cost);
        const forgeOk = !selRcp.requiresForge || nearForge;
        if (selRcp.type === 'consumable') {
          return `
            <div class="val-spec-showcase">${ico(selRcp.icon || 'gdg_large_hp', 'xl')}</div>
            <h3 class="val-spec-name">${selRcp.name}</h3>
            <div class="val-spec-sub">CONSUMABLE SUPPLY</div>
            <div class="val-spec-rule"></div>
            ${this._formatMatChips(selRcp.cost, g.sharedResources)}
            <div style="font-size:12px;margin-top:8px;">${selRcp.desc}</div>
            <div class="val-spec-actions">
              <button class="val-btn ${affordable ? 'teal' : ''}" data-do-craft="${selRcp.id}">CRAFT &amp; USE 立即使用</button>
            </div>
          `;
        }
        const w = WEAPON_MAP[selRcp.weaponId];
        const owned = p.loadout.mainWeapons.includes(w.id) || p.loadout.offhands.includes(w.id) || p.backpack.weapons.includes(w.id);
        const rows = this._formatWeaponSpecRows(w);
        return `
          <div class="val-spec-showcase">${ico(w.sprite, 'xl')}</div>
          <h3 class="val-spec-name" style="color:${w.nameColor || RARITY[w.rarity].color}">${w.name}</h3>
          <div class="val-spec-sub">${w.en} // ${RARITY[w.rarity].name}</div>
          <div class="val-spec-rule"></div>
          ${this._formatMatChips(selRcp.cost, g.sharedResources)}
          <div class="val-spec-table">
            ${rows.map(([k, v]) => `<div class="val-spec-row"><span>${k}</span><b>${v}</b></div>`).join('')}
          </div>
          <div class="val-spec-actions">
            ${owned
              ? `<button class="val-btn teal" disabled>OWNED IN LOADOUT / BACKPACK</button>`
              : `<button class="val-btn ${(affordable && forgeOk) ? 'teal' : ''}" data-do-craft="${selRcp.id}">
                  ${!forgeOk ? 'BUILD ARCANE FORGE [B] FIRST' : (affordable ? 'FORGE & EXTRACT 鍛造解鎖' : 'INSUFFICIENT MATERIALS')}
                 </button>`}
          </div>
          <div class="val-spec-abilities">
            ${getWeaponAbilityList(w).map(a => `<div class="val-spec-ab"><span class="ab-trig">[${a.trigger}] ${a.name}</span><div>${a.desc}</div></div>`).join('')}
          </div>
        `;
      };

      this.elPanelContent.innerHTML = `
        <div class="modal-head">
          <h3>
            <span class="val-slash">//</span> [C] ARCANE FORGE 魔晶鍛造
            ${nearForge
              ? `<span class="pill cost">FORGE LINKED</span>`
              : `<span class="pill warn">NO ARCANE FORGE NEARBY (BUILD VIA [B] FOR RARE/EPIC)</span>`}
          </h3>
          <button class="val-btn" id="btn-close-panel">✕ CLOSE [ESC]</button>
        </div>
        <div class="val-buy-screen modal-mode">
          <div class="val-columns-board">
            ${cols.map(c => `
              <div class="val-cat-col">
                <div class="val-cat-hdr">${c.title}</div>
                <div class="val-cat-stack">${c.items.map(renderTile).join('')}</div>
              </div>
            `).join('')}
          </div>
          <aside class="val-spec-col">${renderSpec()}</aside>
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

  // ===================== IN-RUN [Tab] VALORANT TACTICAL LOADOUT & BACKPACK =====================
  _renderBackpackPanel() {
    this._withPreservedScroll(() => {
      const g = this.game;
      const p = g.localPlayer;
      g.syncTacticalToLoadout(p);
      const lo = p.loadout;
      const bp = p.backpack;
      const costUsed = computeLoadoutCost(lo);

      const mainSlots = [0, 1, 2].map(idx => {
        const wId = lo.mainWeapons[idx];
        if (wId && WEAPON_MAP[wId]) {
          const w = WEAPON_MAP[wId];
          return `
            <div class="val-eq-slot ${p.activeMainIdx === idx ? 'target' : ''}" data-bp-sel-main="${idx}" title="${w.name}">
              <span class="sk">${idx + 1}</span>${ico(w.sprite, 'md')}<span class="sc">${w.cost}C</span>
              <button class="srm" data-bp-unmain="${idx}">✕</button>
            </div>
          `;
        }
        if (idx === 0 && lo.mainWeapons.length === 0) {
          return `<div class="val-eq-slot" title="Fist (3.0 DMG · 0 Cost)"><span class="sk">1</span>${ico('wpn_fist', 'md')}<span class="sc">0C</span></div>`;
        }
        return `<div class="val-eq-slot empty"><span class="sk">${idx + 1}</span></div>`;
      }).join('');

      const offSlots = [0, 1].map(idx => {
        const oId = lo.offhands[idx];
        if (oId && WEAPON_MAP[oId]) {
          const w = WEAPON_MAP[oId];
          return `
            <div class="val-eq-slot ${p.activeOffhandIdx === idx ? 'target' : ''}" data-bp-sel-off="${idx}" title="${w.name}">
              <span class="sk">X${idx + 1}</span>${ico(w.sprite, 'md')}<span class="sc">${w.cost}C</span>
              <button class="srm" data-bp-unoff="${idx}">✕</button>
            </div>
          `;
        }
        return `<div class="val-eq-slot empty"><span class="sk">X${idx + 1}</span></div>`;
      }).join('');

      const tacSlots = [0, 1, 2].map(idx => {
        const slot = p.tacticalSlots[idx];
        const isTarget = this.selectedTacSlot === idx;
        if (slot && slot.kind === 'gadget' && GADGET_MAP[slot.id]) {
          const gd = GADGET_MAP[slot.id];
          return `
            <div class="val-eq-slot ${isTarget ? 'target' : ''}" data-bp-tac-target="${idx}" title="${gd.name}">
              <span class="sk">${idx + 4}</span>${ico(gd.icon, 'md')}<span class="sc">x${slot.charges}</span>
              <button class="srm" data-bp-untac="${idx}">✕</button>
            </div>
          `;
        }
        if (slot && slot.kind === 'spell' && SPELL_MAP[slot.id]) {
          const sp = SPELL_MAP[slot.id];
          return `
            <div class="val-eq-slot ${isTarget ? 'target' : ''}" data-bp-tac-target="${idx}" title="${sp.name}">
              <span class="sk">${idx + 4}</span>${ico(sp.icon, 'md')}<span class="sc">${sp.cost}C</span>
              <button class="srm" data-bp-untac="${idx}">✕</button>
            </div>
          `;
        }
        return `<div class="val-eq-slot empty ${isTarget ? 'target' : ''}" data-bp-tac-target="${idx}"><span class="sk">${idx + 4}</span></div>`;
      }).join('');

      const abItem = lo.abilityItems[0] ? ABILITY_ITEM_MAP[lo.abilityItems[0]] : null;
      const abSlot = abItem
        ? `<div class="val-eq-slot" title="${abItem.name}"><span class="sk">AB</span>${ico(abItem.icon, 'md')}<span class="sc">${abItem.cost}C</span><button class="srm" data-bp-unab="0">✕</button></div>`
        : `<div class="val-eq-slot empty"><span class="sk">AB</span></div>`;

      const sigItem = lo.signature ? SIGNATURE_MAP[lo.signature] : null;
      const sigSlot = sigItem
        ? `<div class="val-eq-slot" style="border-color:#ffd700" title="${sigItem.name}"><span class="sk">SIG</span>${ico(sigItem.icon, 'md')}<button class="srm" data-bp-unsig="1">✕</button></div>`
        : `<div class="val-eq-slot empty"><span class="sk">SIG</span></div>`;

      // Categorized Backpack Columns
      const colWpn = bp.weapons.map((id, idx) => ({ kind: 'weapon', idx, item: WEAPON_MAP[id] })).filter(x => x.item);
      const colTac = [
        ...(bp.gadgets || []).map((gObj, idx) => ({ kind: 'gadget', idx, gObj, item: GADGET_MAP[gObj.id] })).filter(x => x.item),
        ...bp.spells.map((id, idx) => ({ kind: 'spell', idx, item: SPELL_MAP[id] })).filter(x => x.item)
      ];
      const colAb = [
        ...bp.abilityItems.map((id, idx) => ({ kind: 'ab', idx, item: ABILITY_ITEM_MAP[id] })).filter(x => x.item),
        ...bp.signatures.map((id, idx) => ({ kind: 'sig', idx, item: SIGNATURE_MAP[id] })).filter(x => x.item)
      ];
      const colPerk = bp.perks.map((id, idx) => ({ kind: 'perk', idx, item: PERK_MAP[id] })).filter(x => x.item);
      const allEntries = [...colWpn, ...colTac, ...colAb, ...colPerk];

      if (!this.inspectedBp || !allEntries.some(e => e.kind === this.inspectedBp.kind && e.idx === this.inspectedBp.idx)) {
        this.inspectedBp = allEntries[0] ? { kind: allEntries[0].kind, idx: allEntries[0].idx } : null;
      }
      const selEntry = allEntries.find(e => e.kind === this.inspectedBp?.kind && e.idx === this.inspectedBp?.idx) || null;

      const renderBpTile = (entry) => {
        const isSel = selEntry && selEntry.kind === entry.kind && selEntry.idx === entry.idx;
        if (entry.kind === 'weapon') {
          const w = entry.item;
          const rCol = w.nameColor || RARITY[w.rarity].color;
          return `
            <div class="val-tile owned ${isSel ? 'active-sel' : ''}" data-bp-insp="weapon:${entry.idx}" data-bp-dbl="weapon:${entry.idx}">
              <span class="val-tile-rarity" style="background:${rCol}"></span>
              <div class="val-tile-art">${ico(w.sprite, 'lg')}</div>
              <div class="val-tile-foot">
                <span class="val-status own">STORED · ${w.cost}C</span>
                <div class="val-item-name">${w.name}</div>
              </div>
            </div>
          `;
        }
        const it = entry.item;
        const tag = entry.kind === 'gadget' ? `x${entry.gObj.charges} · 0C` : `${it.cost || 0}C`;
        return `
          <div class="val-tile owned ${isSel ? 'active-sel' : ''}" data-bp-insp="${entry.kind}:${entry.idx}" data-bp-dbl="${entry.kind}:${entry.idx}">
            <span class="val-tile-rarity" style="background:${it.color || '#17e8b5'}"></span>
            <div class="val-tile-art">${ico(it.icon, 'lg')}</div>
            <div class="val-tile-foot">
              <span class="val-status own">${tag}</span>
              <div class="val-item-name">${it.name}</div>
            </div>
          </div>
        `;
      };

      this.elPanelContent.innerHTML = `
        <div class="modal-head">
          <h3>
            <span class="val-slash">//</span> [TAB] TACTICAL LOADOUT &amp; BACKPACK
            <span class="pill cost">COST ${costUsed} / ${MAX_COST}</span>
          </h3>
          <button class="val-btn" id="btn-close-panel">✕ CLOSE [ESC]</button>
        </div>

        <div class="val-abilities-dock" style="margin-bottom:10px;">
          <div class="val-dock-grid">
            <div class="val-ability-box"><div class="val-ability-box-lbl">MAIN HAND [1·2·3]</div><div class="val-slot-strip">${mainSlots}</div></div>
            <button class="val-swap-mid" id="btn-bp-swap-hands" title="Swap Hands [V]">⇄<small>[V]</small></button>
            <div class="val-ability-box"><div class="val-ability-box-lbl">OFFHAND [X1·X2]</div><div class="val-slot-strip">${offSlots}</div></div>
            <div class="val-ability-box"><div class="val-ability-box-lbl">GADGET/SPELL [TARGET:${this.selectedTacSlot + 4}]</div><div class="val-slot-strip">${tacSlots}</div></div>
            <div class="val-ability-box"><div class="val-ability-box-lbl">AB &amp; SIG</div><div class="val-slot-strip">${abSlot}${sigSlot}</div></div>
          </div>
          <div class="val-perk-bar">
            <span style="font-size:10px;font-weight:900;color:var(--val-teal);">ACTIVE PERKS:</span>
            ${lo.perks.map((id, i) => {
              const pk = PERK_MAP[id];
              return `<div class="val-eq-slot" style="width:38px;height:38px;" title="${pk?.name}: ${pk?.desc}">
                ${ico(pk?.icon || 'cat_perk', 'sm')}<span class="sc">${pk?.cost}C</span>
                <button class="srm" data-bp-unperk="${i}">✕</button>
              </div>`;
            }).join('') || '<span class="muted">NONE</span>'}
          </div>
        </div>

        <div class="val-buy-screen modal-mode">
          <div class="val-columns-board">
            ${[
              ['WEAPONS & SHIELDS', colWpn],
              ['GADGETS & SPELLS [4·5·6]', colTac],
              ['ABILITY & SIGNATURES', colAb],
              ['STORED PERKS', colPerk]
            ].map(([title, list]) => `
              <div class="val-cat-col">
                <div class="val-cat-hdr">${title}</div>
                <div class="val-cat-stack">
                  ${list.length > 0 ? list.map(renderBpTile).join('') : '<div class="muted" style="text-align:center;padding:12px;">EMPTY</div>'}
                </div>
              </div>
            `).join('')}
          </div>

          <aside class="val-spec-col">
            ${this._renderBpSpecHtml(selEntry)}
          </aside>
        </div>
      `;

      this._bindBackpackEvents();
    });
  }

  _renderBpSpecHtml(entry) {
    if (!entry) {
      return `<div class="muted" style="text-align:center;padding:24px;">SELECT AN ITEM IN BACKPACK TO EQUIP OR SWAP (0 MAIN WEAPONS = FIST 3.0 DMG · 0 COST)</div>`;
    }
    if (entry.kind === 'weapon') {
      const w = entry.item;
      const rows = this._formatWeaponSpecRows(w);
      return `
        <div class="val-spec-showcase">${ico(w.sprite, 'xl')}</div>
        <h3 class="val-spec-name" style="color:${w.nameColor || RARITY[w.rarity].color}">${w.name}</h3>
        <div class="val-spec-sub">${w.en} // ${w.cost} COST</div>
        <div class="val-spec-rule"></div>
        <div class="val-spec-table">${rows.map(([k, v]) => `<div class="val-spec-row"><span>${k}</span><b>${v}</b></div>`).join('')}</div>
        <div class="val-spec-actions">
          <button class="val-btn teal" data-bp-eqmain="${entry.idx}">EQUIP MAIN 裝入主手</button>
          ${w.offhandCapable ? `<button class="val-btn" data-bp-eqoff="${entry.idx}">EQUIP OFFHAND 裝入副手</button>` : ''}
        </div>
      `;
    }
    const it = entry.item;
    let btns = '';
    if (entry.kind === 'gadget' || entry.kind === 'spell') {
      btns = [0, 1, 2].map(slotIdx => `
        <button class="val-btn ${this.selectedTacSlot === slotIdx ? 'teal' : ''}" data-bp-swap-tac="${entry.kind}:${entry.idx}:${slotIdx}">
          EQUIP INTO SLOT [${slotIdx + 4}]
        </button>
      `).join('');
    } else if (entry.kind === 'ab') {
      btns = `<button class="val-btn teal" data-bp-eqab="${entry.idx}">SWAP UNIQUE ABILITY [AB]</button>`;
    } else if (entry.kind === 'sig') {
      btns = `<button class="val-btn teal" data-bp-eqsig="${entry.idx}">EQUIP SIGNATURE</button>`;
    } else if (entry.kind === 'perk') {
      btns = `<button class="val-btn teal" data-bp-eqperk="${entry.idx}">EQUIP PERK</button>`;
    }
    return `
      <div class="val-spec-showcase">${ico(it.icon, 'xl')}</div>
      <h3 class="val-spec-name" style="color:${it.color || '#ece8e1'}">${it.name}</h3>
      <div class="val-spec-sub">${entry.kind.toUpperCase()} // ${it.cost || 0} COST</div>
      <div class="val-spec-rule"></div>
      <div style="font-size:12px;line-height:1.5;">${it.desc}</div>
      <div class="val-spec-actions">${btns}</div>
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
        <h2 style="margin:0 0 4px;letter-spacing:1.5px;">// LEVEL ${newLevel} TACTICAL AUGMENT</h2>
        <p class="muted" style="margin:0;">SELECT ONE AUGMENT (GADGETS EQUIP INTO SLOTS [4·5·6] OR STORE IN [TAB])</p>
        <div class="choice-row">
          ${cards.map((c, idx) => `
            <div class="choice-card" data-pick-card="${idx}">
              ${ico(c.icon || 'cat_perk', 'xl')}
              <h3 style="color:${c.color};margin:4px 0 0;">${c.title}</h3>
              <span class="pill" style="border-color:${c.color}">${c.badge}</span>
              <p class="muted" style="color:var(--val-cream);margin:4px 0;">${c.desc}</p>
              <button class="val-btn teal">SELECT 選擇</button>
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
        <h2 style="color:${summary.victory ? 'var(--val-teal)' : '#5cc8ff'};letter-spacing:2px;">
          ${summary.victory ? '// VICTORY 凱旋通關' : '// EXTRACTION SETTLEMENT 撤離結算'}
        </h2>
        <p>${summary.summaryReason}</p>
        <div class="settle-stats">
          <div>TIME SURVIVED: <b>${mins}:${secs}</b></div>
          <div>ELIMINATIONS: <b>${summary.kills}</b> (BOSS: <b>${summary.bossKills}</b>)</div>
          <div>CREDITS EARNED: <b style="color:#ffe28a">+¤ ${summary.goldEarned}</b></div>
          <div>AGENT EXP: <b style="color:var(--val-teal)">+${summary.xpEarned} XP (LV.${this.meta.metaLevel})</b></div>
        </div>
        <div class="val-abilities-dock" style="text-align:left; margin:12px 0;">
          <div><strong>EXTRACTED ARSENAL:</strong>
            ${summary.newlyExtractedNames.length > 0 ? summary.newlyExtractedNames.join('、') : '<span class="muted">NONE</span>'}
          </div>
          <div style="margin-top:6px;"><strong>BOSS RESONANCE LOG:</strong>
            ${summary.resonanceLog.length > 0
              ? summary.resonanceLog.map(r => r.status === 'overflow_gold'
                  ? `<div>• ${r.weaponName}: MAX RESONANCE → +¤ ${r.goldBonus}</div>`
                  : `<div>• ${r.weaponName}: ${r.current}/${r.cap} ${r.status === 'unlocked_now' ? '【UNLOCKED!】' : ''}</div>`
                ).join('')
              : '<span class="muted">NONE</span>'}
          </div>
        </div>
        <button class="val-deploy-btn" id="btn-back-to-hub">RETURN TO LOBBY 返回整備大廳</button>
      </div>
    `;
    this.elSettlementModal.querySelector('#btn-back-to-hub').onclick = () => {
      this.elSettlementModal.classList.add('hidden');
      this.elHud.classList.add('hidden');
      this.elHub.classList.remove('hidden');
      this.renderMetaHub();
    };
  }

  // ===================== LIVE 60FPS HUD UPDATER =====================
  updateHud(game) {
    const p = game.localPlayer;
    if (!p || !p.computed) return;
    const st = p.computed;
    const ult = ULTIMATE_MAP[p.ultimateId] || ULTIMATE_MAP.ult_rampage;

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
    document.getElementById('txt-xp').textContent = `LV.${p.level} · DEF ${Math.round(st.def)} · STR ${Math.round(st.meleeStr)}`;

    const badges = [];
    if (p.combatTimer > 0) {
      badges.push(`<span class="eff-badge warn">${ico('eff_sword', 'xs')}${p.combatTimer.toFixed(1)}s</span>`);
    } else {
      badges.push(`<span class="eff-badge ok">${ico('cat_healing', 'xs')}REGEN</span>`);
    }
    if (p.shieldBlockCd > 0) {
      badges.push(`<span class="eff-badge warn">${ico('cat_shield', 'xs')}${p.shieldBlockCd.toFixed(1)}s</span>`);
    }
    for (const [ek, info] of Object.entries(EFFECT_LABELS)) {
      if ((p.effects[ek] || 0) > 0.05) {
        badges.push(`<span class="eff-badge" style="border-color:${info.col}">${ico(info.icon, 'xs')}${p.effects[ek].toFixed(1)}s</span>`);
      }
    }
    const effHtml = badges.join('');
    if (effHtml !== this._lastEffectsHtml) {
      document.getElementById('hud-active-effects').innerHTML = effHtml;
      this._lastEffectsHtml = effHtml;
    }

    const teammates = game.players.filter(tp => tp !== p);
    const squadHtml = teammates.map(tp => {
      const col = PLAYER_COLORS[(tp.colorIdx || 0) % PLAYER_COLORS.length];
      const hpR = Math.max(0, Math.min(100, (tp.hp / Math.max(1, tp.maxHp)) * 100));
      const distM = Math.round(Math.hypot(tp.x - p.x, tp.y - p.y) / TILE_SIZE);
      return `
        <div class="squad-card ${tp.downed ? 'downed' : ''}" data-ping-player="${tp.id}" title="Click to Ping ${tp.name}">
          ${ico(`player_${(tp.colorIdx || 0) % 5}_0`, 'xs')}
          <span style="color:${col};font-weight:800;max-width:86px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${tp.name}</span>
          <div class="squad-hp-bg"><div class="squad-hp-fill" style="width:${hpR}%;background:${tp.downed ? '#ff4655' : col}"></div></div>
          <span style="font-family:monospace;color:var(--val-cream);">${distM}m</span>
          ${ico('ico_ping', 'xs')}
        </div>
      `;
    }).join('');
    if (squadHtml !== this._lastSquadHtml) {
      document.getElementById('hud-squad-list').innerHTML = squadHtml;
      this._lastSquadHtml = squadHtml;
    }

    const m = Math.floor(game.elapsedSec / 60).toString().padStart(2, '0');
    const s = Math.floor(game.elapsedSec % 60).toString().padStart(2, '0');
    document.getElementById('hud-timer').textContent = `${m}:${s} / 25:00`;
    document.getElementById('hud-biome').innerHTML =
      `<span>${game.world.getBiomeNameAtPx(p.x, p.y)}</span><span>${ico('eff_sword', 'xs')} ${game.runKills}</span><span>¤ ${game.runGoldEarned}</span>`;

    const resHtml = Object.entries(MATERIALS).map(([k, mat]) =>
      `<div class="hud-res-pill" title="${mat.name}" style="color:${mat.color}">${ico(mat.icon, 'xs')}<b>${game.sharedResources[k] || 0}</b></div>`
    ).join('');
    if (resHtml !== this._lastResHtml) {
      document.getElementById('hud-resources').innerHTML = resHtml;
      this._lastResHtml = resHtml;
    }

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
        return `<div class="hot-slot active" data-hot-act="main:0" title="[1] Fist (3.0 DMG)"><span class="hk">1</span>${ico('wpn_fist', 'md')}<span class="hsub">3D</span></div>`;
      }
      return `<div class="hot-slot empty" title="Empty Main [${idx + 1}]"><span class="hk">${idx + 1}</span></div>`;
    }).join('');

    const offBoxes = [0, 1].map(idx => {
      const oId = p.loadout.offhands[idx];
      if (oId && WEAPON_MAP[oId]) {
        const w = WEAPON_MAP[oId];
        const act = idx === p.activeOffhandIdx;
        const spr = w.id === 'bladed_shield' ? `shd_bladed_${p.bladedShieldElement || 'fire'}` : w.sprite;
        return `<div class="hot-slot ${act ? 'active' : ''}" data-hot-act="off:${idx}" title="[X] Offhand ${idx + 1}: ${w.name}"><span class="hk">X${idx + 1}</span>${ico(spr, 'md')}</div>`;
      }
      return `<div class="hot-slot empty" title="Empty Offhand"><span class="hk">X${idx + 1}</span></div>`;
    }).join('');

    const fCd = p.shieldBlockCd > 0 ? `<div class="hcd">${Math.ceil(p.shieldBlockCd)}s</div>` : '';
    const eCdVal = Math.max(p.skillECd || 0, p.doubleECd || 0);
    const eCd = eCdVal > 0 ? `<div class="hcd">${Math.ceil(eCdVal)}s</div>` : '';

    const tacBoxes = [0, 1, 2].map(idx => {
      const slot = p.tacticalSlots[idx];
      const hk = idx + 4;
      if (slot && slot.kind === 'gadget' && GADGET_MAP[slot.id]) {
        const gd = GADGET_MAP[slot.id];
        const cdHtml = slot.charges <= 0 && slot.cdTimer > 0 ? `<div class="hcd">${Math.ceil(slot.cdTimer)}s</div>` : '';
        return `
          <div class="hot-slot" style="border-color:var(--val-teal)" data-hot-act="tac:${idx}" title="[${hk}/G] ${gd.name}">
            <span class="hk">${hk}</span>${ico(gd.icon, 'md')}<span class="hsub">x${slot.charges}</span>${cdHtml}
          </div>
        `;
      }
      if (slot && slot.kind === 'spell' && SPELL_MAP[slot.id]) {
        const sp = SPELL_MAP[slot.id];
        const rem = p.spellCds?.[sp.id] || 0;
        const cdHtml = rem > 0 ? `<div class="hcd">${Math.ceil(rem)}s</div>` : '';
        return `
          <div class="hot-slot" style="border-color:${sp.color}" data-hot-act="tac:${idx}" title="[${hk}/R] ${sp.name}">
            <span class="hk">${hk}</span>${ico(sp.icon, 'md')}${cdHtml}
          </div>
        `;
      }
      return `<div class="hot-slot empty" data-hot-act="tac:${idx}" title="Empty Slot [${hk}]"><span class="hk">${hk}</span></div>`;
    }).join('');

    const ab = st.activeAbId ? ABILITY_ITEM_MAP[st.activeAbId] : null;
    const abBox = ab
      ? `<div class="hot-slot active" data-hot-act="noop" title="${ab.name}"><span class="hk">AB</span>${ico(ab.icon, 'md')}</div>`
      : `<div class="hot-slot empty"><span class="hk">AB</span></div>`;

    const hotbarHtml = `
      ${mainBoxes}
      <div class="hot-slot" data-hot-act="swap_hands" title="[V] Swap Main & Offhand"><span class="hk">V</span><b style="color:var(--val-teal);font-size:16px;">⇄</b></div>
      ${offBoxes}
      <div class="hot-sep"></div>
      <div class="hot-slot" data-hot-act="block_f" title="[F] Shield Block / Perfect Parry"><span class="hk">F</span>${ico('cat_shield', 'md')}${fCd}</div>
      <div class="hot-slot" data-hot-act="skill_e" title="[E / Double-E] Weapon Skill"><span class="hk">E</span>${ico('cat_weapon', 'md')}${eCd}</div>
      <div class="hot-sep"></div>
      ${tacBoxes}
      ${abBox}
      <div class="hot-sep"></div>
      <div class="hot-slot ${game.autoAttack ? 'on-toggle' : ''}" data-hot-act="toggle_auto" title="[Y] Auto-Attack">
        <span class="hk">Y</span>${ico('eff_sword', 'sm')}<span class="hsub">${game.autoAttack ? 'AUTO' : 'OFF'}</span>
      </div>
      <div class="hot-slot ${game.autoAim ? 'on-toggle' : ''}" data-hot-act="toggle_aim" title="[T] Auto-Aim">
        <span class="hk">T</span>${ico('ico_arrow_buff', 'sm')}<span class="hsub">${game.autoAim ? 'AIM' : 'OFF'}</span>
      </div>
      <div class="hot-slot" data-hot-act="ping_dir" title="[P / Middle-Click] Arrow Ping">
        <span class="hk">P</span>${ico('ico_ping', 'sm')}<span class="hsub">PING</span>
      </div>
    `;

    if (hotbarHtml !== this._lastHotbarHtml) {
      document.getElementById('hud-hotbar-slots').innerHTML = hotbarHtml;
      this._lastHotbarHtml = hotbarHtml;
    }
  }
}
