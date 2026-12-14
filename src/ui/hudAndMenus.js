// Sleek Medieval RPG Multi-Column UI Controller (Devas Chronicles v2.3)
// Features:
// - Keeps the clean 3-Zone Multi-Column Categorized Layout (Left Character/Party + Center Multi-Column Board + Right Arsenal Tome)
// - Prominent Top "Full Build Overview" Banner (Icons + Names + Cost Gauge + Main/Offhand/Tactical/Ability/Ultimate + Labeled Perks)
// - Live Computed Full-Build Stat Sheet (HP, DEF %, Effective DMG, Fire Rate, STR, Mana, SPD, 6-Element EM)
// - Sleek Gilded Medieval Dark-Fantasy Aesthetic & Scroll Position Lock

import {
  MAX_COST, MAX_MAIN_WEAPONS, MAX_OFFHANDS, MAX_TACTICAL_SLOTS, MAX_ABILITY_ITEMS,
  RARITY, SIX_STATS, MATERIALS, RESONANCE_CAP, ELEMENTS, ELEMENT_KEYS, PLAYER_COLORS, TILE_SIZE,
  ATK_INTERVAL_MULT, MELEE_DMG_MULT, MELEE_RANGE_MULT, BOW_LT_FACTOR, MAGIC_DMG_MULT,
  WAND_INTERVAL_FACTOR, DAGGER_INTERVAL_FACTOR
} from '../constants.js';
import { getIconUrl, getWeaponShowcaseUrl, getHeroIconUrl } from '../graphics/pixelArt.js';
import {
  WEAPONS, WEAPON_MAP, FIST_WEAPON, getWeaponAbilityList
} from '../data/weapons.js';
import {
  PERKS, PERK_MAP, SIGNATURES, SIGNATURE_MAP,
  ABILITY_ITEMS, ABILITY_ITEM_MAP, SPELLS, SPELL_MAP, GADGET_MAP, ULTIMATES, ULTIMATE_MAP
} from '../data/items_perks.js';
import { BUILDINGS, BUILDING_MAP, CRAFTING_RECIPES } from '../data/recipes_buildings.js';
import {
  computeLoadoutCost, canFitInCost, getMetaSkillPointBudget,
  computePlayerStats, computeDefenseReductionPct,
  getMetaMaxCost, getEffectiveMaxCost
} from '../engine/statsEngine.js';
import {
  saveMetaSave, getAllocatedMetaPoints, allocateMetaStat, resetMetaStats,
  validateStartingLoadout, getMetaXpRequired
} from '../systems/metaSaveSystem.js';
import { hasResources, isNearArcaneForge, executeCraftingRecipe } from '../systems/buildCraftSystem.js';
import { triggerShieldBlockKey, triggerWeaponSkillE, triggerTacticalSlot } from '../systems/combatSystem.js';
import { EFFECT_LABELS } from '../game.js';
import {
  renderHomePage, renderCharacterPage, renderStorePage, renderCoopRoomPage, renderSettingsPage
} from './hsrMetaPages.js';

const ico = (key, sizeCls = 'sm') =>
  `<img class="px-icon ${sizeCls}" src="${getIconUrl(key)}" alt="" draggable="false" />`;

export class DevasUIController {
  constructor(meta, net, onStartRun) {
    this.meta = meta;
    this.net = net;
    this.onStartRun = onStartRun;
    this.game = null;

    this.activeMetaTab = 'home';
    this.activeCharSub = 'details'; // 'details' | 'weapons' | 'perks' | 'traces'
    this.charWeaponCat = 'all';
    this.charPerkSub = 'perk';
    this.storeCat = 'perk';
    this.storeOwnedFilter = 'all';
    this.inspectedCharBuild = null;
    this.lobbyMode = 'host'; // 'host' | 'join'
    this.roomCodeDraft = 'DEVAS1';
    this.lobbyStatusText = '單人整備中';
    this.selectedTacSlot = 0;

    this.inspectedArmory = { kind: 'weapon', id: 'broken_odachi' };
    this.inspectedShop = { sub: 'perk', id: PERKS[0]?.id };
    this.inspectedBuildId = BUILDINGS[0]?.id || null;
    this.inspectedCraftId = CRAFTING_RECIPES[0]?.id || null;
    this.inspectedBp = null;
    this.inspectedInRunPerkId = null;

    this.activeInRunPanel = null;
    this.capturingKeyFor = null;
    this.aiCompanions = 0;

    this._lastHotbarHtml = '';
    this._lastEffectsHtml = '';
    this._lastResHtml = '';
    this._lastSquadHtml = '';
    this._lastBossBarHtml = '';

    this._bindDom();
    this._updateLobbyRosterUi();
    this.renderMetaHub();
  }

  attachGame(game) {
    this.game = game;
  }

  _getMetaMaxCost() {
    return getMetaMaxCost(this.meta?.metaLevel || 1);
  }

  _getInRunMaxCost(player) {
    return getEffectiveMaxCost(this.meta?.metaLevel || 1, player?.bonusMaxCost || 0);
  }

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
    this.elHotbarTooltip = document.getElementById('hotbar-item-tooltip');
    this._hoveredHotTipKey = null;

    document.querySelectorAll('[data-ico]').forEach(el => {
      el.innerHTML = ico(el.dataset.ico, el.dataset.icoSz || 'sm');
    });

    document.querySelectorAll('[data-meta-tab]').forEach(btn => {
      btn.addEventListener('click', () => {
        this._switchMetaTab(btn.dataset.metaTab);
      });
    });

    const topRoomBadge = document.getElementById('top-room-badge');
    if (topRoomBadge) {
      topRoomBadge.addEventListener('click', () => this._switchMetaTab('lobby'));
    }

    this.net.onError = (errMsg) => {
      this.showToast(`◆ ${errMsg}`);
      this._updateLobbyRosterUi();
      if (!this.game?.running) this.renderMetaHub();
    };

    this.net.onRosterChange = (peers, isHost, roster) => {
      if (!this.net.connected) {
        this.setLobbyStatus('單人整備中');
      } else {
        const owner = (roster || []).find(r => r.isHost);
        this.setLobbyStatus(
          `隊伍 [${this.net.roomCode}] · ${roster.length}/5 人 · 隊長: ${owner?.name || '房主'}`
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
    document.getElementById('hud-btn-perks')?.addEventListener('click', () => this.togglePanel('perks'));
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

    const hotbarEl = document.getElementById('hud-hotbar-slots');
    if (hotbarEl) {
      hotbarEl.addEventListener('mouseover', (e) => {
        const slotEl = e.target.closest('[data-hot-tip]');
        if (!slotEl || !this.game?.running || !this.game.localPlayer) {
          this._hideHotbarTooltip();
          return;
        }
        this._showHotbarTooltipForSlot(slotEl, slotEl.dataset.hotTip);
      });
      hotbarEl.addEventListener('mouseleave', () => {
        this._hideHotbarTooltip();
      });
    }
  }

  _hideHotbarTooltip() {
    this._hoveredHotTipKey = null;
    if (this.elHotbarTooltip) {
      this.elHotbarTooltip.classList.add('hidden');
    }
  }

  _buildOrnateTooltipHtml({ iconKey, title, titleColor, subtitle, skillLines = [], statLines = [] }) {
    const topCrest = `<svg width="96" height="14" viewBox="0 0 96 14" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
      <rect x="46" y="0" width="4" height="14" fill="#f7df8c"/>
      <rect x="42" y="4" width="12" height="4" fill="#e8c66a"/>
      <rect x="34" y="6" width="28" height="4" fill="#c99c42"/>
      <rect x="20" y="8" width="56" height="4" fill="#c99c42"/>
      <rect x="24" y="4" width="4" height="4" fill="#f7df8c"/>
      <rect x="68" y="4" width="4" height="4" fill="#f7df8c"/>
      <rect x="10" y="10" width="76" height="2" fill="#e8c66a"/>
      <rect x="46" y="4" width="4" height="4" fill="#fff7d6"/>
    </svg>`;
    const botCrest = `<svg width="84" height="12" viewBox="0 0 84 12" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">
      <rect x="10" y="0" width="64" height="2" fill="#e8c66a"/>
      <rect x="22" y="2" width="40" height="4" fill="#c99c42"/>
      <rect x="34" y="6" width="16" height="3" fill="#e8c66a"/>
      <rect x="40" y="9" width="4" height="3" fill="#f7df8c"/>
      <rect x="26" y="6" width="4" height="3" fill="#f7df8c"/>
      <rect x="54" y="6" width="4" height="3" fill="#f7df8c"/>
    </svg>`;

    return `
      <div class="rpg-tip-crest-top">${topCrest}</div>
      <div class="rpg-tip-crest-bot">${botCrest}</div>
      <span class="rpg-tip-corner tl"></span>
      <span class="rpg-tip-corner tr"></span>
      <span class="rpg-tip-corner bl"></span>
      <span class="rpg-tip-corner br"></span>
      <div class="rpg-tip-head">
        <div class="rpg-tip-icon-frame">${ico(iconKey || 'cat_weapon', 'md')}</div>
        <div class="rpg-tip-title-wrap">
          <div class="rpg-tip-title" style="color:${titleColor || '#55ffff'}">${title}</div>
          ${subtitle ? `<div class="rpg-tip-sub">${subtitle}</div>` : ''}
        </div>
      </div>
      <div class="rpg-tip-divider"></div>
      ${skillLines.length > 0 ? `<div class="rpg-tip-skills">${skillLines.map(l => `<div class="rpg-tip-skill-line">${l}</div>`).join('')}</div>` : ''}
      ${statLines.length > 0 ? `<div class="rpg-tip-stats">${statLines.map(s => `<div class="rpg-tip-stat-line ${s.neg ? 'neg' : s.elem ? 'elem' : ''}">${s.text}</div>`).join('')}</div>` : ''}
    `;
  }

  _buildWeaponHoverTooltipData(w, p, isOffhand = false) {
    const s = (isOffhand && w.offhandStats && Object.keys(w.offhandStats).length > 0) ? w.offhandStats : (w.stats || {});
    const fullStats = w.stats || {};
    const statLines = [];

    if (w.category === 'bow') {
      const lt = Math.max(0.08, (fullStats.loadTime || 1.2) * BOW_LT_FACTOR);
      statLines.push({ text: `+${fullStats.pow} 基礎弓箭威力 (POW)` });
      statLines.push({ text: `${lt.toFixed(2)}s 滿蓄拉弓時間 (LT)` });
    } else if (w.category === 'wand') {
      const iv = (fullStats.atkSpd || 0.65) * WAND_INTERVAL_FACTOR;
      if (fullStats.magicDmg) statLines.push({ text: `+${+(fullStats.magicDmg * MAGIC_DMG_MULT).toFixed(1)} 魔法傷害 (MDMG)` });
      if (fullStats.dmg) statLines.push({ text: `+${+(fullStats.dmg * MELEE_DMG_MULT).toFixed(1)} 揮擊傷害 (DMG)` });
      statLines.push({ text: `${(1 / iv).toFixed(1)} 次/秒 施法速度` });
      if (fullStats.manaCost) statLines.push({ text: `-${fullStats.manaCost} Mana / 次`, neg: true });
    } else if (s.dmg || fullStats.dmg) {
      const rawD = s.dmg ?? fullStats.dmg;
      statLines.push({ text: `+${+(rawD * MELEE_DMG_MULT).toFixed(1)} 近戰傷害 (DMG)` });
      if (!isOffhand && fullStats.atkSpd) {
        const iv = fullStats.atkSpd * (w.subtype === 'dagger' ? DAGGER_INTERVAL_FACTOR : ATK_INTERVAL_MULT);
        statLines.push({ text: `${(1 / iv).toFixed(1)} 次/秒 攻擊速度` });
      }
      if (!isOffhand && w.category === 'melee') {
        const baseR = fullStats.range || 104;
        const mult = MELEE_RANGE_MULT * (w.id === 'soul_scythe' ? (1 + Math.min(1000, p?.scytheStars || 0) * 0.001) : 1);
        statLines.push({ text: `${Math.round(baseR * mult)} px 揮擊範圍` });
      }
    }

    if (s.hp) statLines.push({ text: `${s.hp > 0 ? '+' : ''}${s.hp} 最大生命 (HP)`, neg: s.hp < 0 });
    if (s.hpPct) statLines.push({ text: `+${s.hpPct}% 最大生命 (Max HP)` });
    if (s.def) statLines.push({ text: `+${s.def} 護甲防禦 (DEF)` });
    if (s.spd) statLines.push({ text: `${s.spd > 0 ? '+' : ''}${s.spd}% 移動速度 (SPD)`, neg: s.spd < 0 });
    if (s.baseMana) statLines.push({ text: `+${s.baseMana} 基礎魔力 (BaseMana)` });
    if (s.stamina) statLines.push({ text: `+${s.stamina} 耐力上限 (Stamina)` });
    if (s.lifesteal) statLines.push({ text: `+${s.lifesteal}% 生命偷取` });
    for (const ek of ELEMENT_KEYS) {
      if (s[`em_${ek}`]) statLines.push({ text: `+${s[`em_${ek}`]} ${ELEMENTS[ek].name}屬性精通 (EM)`, elem: true });
      if (s[`aff_${ek}`]) statLines.push({ text: `${s[`aff_${ek}`] > 0 ? '+' : ''}${s[`aff_${ek}`]} ${ELEMENTS[ek].name}屬性抗性 (AFF)`, elem: true });
    }

    const abilities = getWeaponAbilityList(w);
    const skillLines = abilities.map(a =>
      `<span class="trig">[${a.trigger}]</span> <b>${a.name}</b> — ${a.desc}`
    );
    if (skillLines.length === 0 && w.lore) {
      skillLines.push(`<i>「${w.lore}」</i>`);
    }

    const spr = w.id === 'bladed_shield' ? `shd_bladed_${p?.bladedShieldElement || 'fire'}` : w.sprite;
    const rCol = w.nameColor || RARITY[w.rarity]?.color || '#55ffff';
    return {
      iconKey: spr,
      title: w.name,
      titleColor: rCol,
      subtitle: `${w.en} · ${RARITY[w.rarity]?.name || ''} · ${w.cost} Cost${isOffhand ? ' · 副手效果' : ''}`,
      skillLines,
      statLines
    };
  }

  _showHotbarTooltipForSlot(slotEl, tipKey) {
    if (!this.elHotbarTooltip || !this.game?.localPlayer) return;
    const p = this.game.localPlayer;
    const st = p.computed;
    let data = null;

    if (tipKey.startsWith('main:')) {
      const idx = Number(tipKey.split(':')[1]);
      const wId = p.loadout.mainWeapons[idx];
      if (wId && WEAPON_MAP[wId]) {
        data = this._buildWeaponHoverTooltipData(WEAPON_MAP[wId], p, false);
      } else if (idx === 0 && p.loadout.mainWeapons.length === 0) {
        data = this._buildWeaponHoverTooltipData(FIST_WEAPON, p, false);
      } else {
        data = { iconKey: 'cat_weapon', title: `空主手武器槽 [${idx + 1}]`, titleColor: '#a8967d', subtitle: '按 [Tab] 或 [C] 裝備兵裝', skillLines: ['目前未裝備武器。若全部主手為空，將自動啟用 0 Cost 徒手拳擊。'] };
      }
    } else if (tipKey.startsWith('off:')) {
      const idx = Number(tipKey.split(':')[1]);
      const oId = p.loadout.offhands[idx];
      if (oId && WEAPON_MAP[oId]) {
        data = this._buildWeaponHoverTooltipData(WEAPON_MAP[oId], p, true);
      } else {
        data = { iconKey: 'cat_shield', title: `空副手槽 [X${idx + 1}]`, titleColor: '#a8967d', subtitle: '盾牌 / 副手匕首專用', skillLines: ['可裝備盾牌啟用 [F] 完美格擋，或裝備副手匕首強化雙刃連擊。'] };
      }
    } else if (tipKey.startsWith('tac:')) {
      const idx = Number(tipKey.split(':')[1]);
      const slot = p.tacticalSlots[idx];
      if (slot && slot.kind === 'gadget' && GADGET_MAP[slot.id]) {
        const gd = GADGET_MAP[slot.id];
        data = {
          iconKey: gd.icon,
          title: gd.name,
          titleColor: '#55ffff',
          subtitle: `戰術道具 · 快捷鍵 [${idx + 4}] / [G] · 0 Cost`,
          skillLines: [gd.desc],
          statLines: [
            { text: `剩餘充能：${slot.charges} / ${slot.maxCharges}` },
            { text: `冷卻時間：${gd.cd} 秒` }
          ]
        };
      } else if (slot && slot.kind === 'spell' && SPELL_MAP[slot.id]) {
        const sp = SPELL_MAP[slot.id];
        data = {
          iconKey: sp.icon,
          title: sp.name,
          titleColor: sp.color || '#d084ff',
          subtitle: `奧術法術 · 快捷鍵 [${idx + 4}] / [R] · ${sp.cost} Cost`,
          skillLines: [sp.desc],
          statLines: [
            { text: `法術冷卻：${sp.cd} 秒` },
            ...(sp.manaCost ? [{ text: `-${sp.manaCost} Mana 消耗`, neg: true }] : [])
          ]
        };
      } else {
        data = { iconKey: 'cat_gadget', title: `空戰術槽 [${idx + 4}]`, titleColor: '#a8967d', subtitle: '法術 / 局內道具共用槽', skillLines: ['升級三選一獲得道具或按 [Tab] 從行囊裝入法術與道具。'] };
      }
    } else if (tipKey === 'ab') {
      const ab = st.activeAbId ? ABILITY_ITEM_MAP[st.activeAbId] : null;
      if (ab) {
        data = {
          iconKey: ab.icon,
          title: ab.name,
          titleColor: ab.color || '#55ffff',
          subtitle: `唯一能力物品 (上限 1 件) · ${ab.cost} Cost`,
          skillLines: [ab.desc],
          statLines: [{ text: '✦ 常駐被動生效中' }]
        };
      } else {
        data = { iconKey: 'cat_ability', title: '唯一能力物品槽', titleColor: '#a8967d', subtitle: '上限 1 件', skillLines: ['可於王國商會購買粉末（限近戰）、箭矢（限弓箭）、寶石等能力物品。'] };
      }
    } else if (tipKey === 'swap_hands') {
      data = { iconKey: 'cat_weapon', title: '快速互換主副手 [V]', titleColor: '#f7d983', subtitle: '亦可滾動滑鼠滾輪', skillLines: ['立即將目前啟用的主手與副手武器互相交換位置。'] };
    } else if (tipKey === 'block_f') {
      data = { iconKey: 'cat_shield', title: '舉盾格擋 / 完美格擋 [F]', titleColor: '#63b3ed', subtitle: '持盾專用戰技', skillLines: ['普通格擋：減傷 50%（5s CD）。', '完美格擋：於敵人閃光紅圈時按 [F]，100% 免疫傷害、震暈反擊且 0 秒冷卻！'] };
    } else if (tipKey === 'skill_e') {
      const w = st.mainWpn;
      const eAb = getWeaponAbilityList(w).filter(a => a.trigger.includes('E'));
      data = {
        iconKey: w.sprite,
        title: `武器戰技 [E] · ${w.name}`,
        titleColor: '#f7d983',
        subtitle: '單按 [E] 或 [雙擊 E] 觸發',
        skillLines: eAb.length > 0 ? eAb.map(a => `<span class="trig">[${a.trigger}]</span> <b>${a.name}</b> — ${a.desc}`) : ['目前手持武器無主動 [E] 戰技。']
      };
    } else if (tipKey === 'toggle_auto') {
      data = { iconKey: 'eff_sword', title: `自動攻擊 [Y]：${this.game.autoAttack ? '開啟中' : '已關閉'}`, titleColor: '#68d391', subtitle: '點擊或按 [Y] 切換', skillLines: ['開啟時會自動揮擊近戰、自動蓄力射箭或施放法杖攻擊。'] };
    } else if (tipKey === 'toggle_aim') {
      data = { iconKey: 'ico_arrow_buff', title: `自動瞄準 [T]：${this.game.autoAim ? '開啟中' : '已關閉'}`, titleColor: '#63b3ed', subtitle: '點擊或按 [T] 切換', skillLines: ['開啟時會自動鎖定距離最近的敵人方向。'] };
    } else if (tipKey === 'ping_dir') {
      data = { iconKey: 'ico_ping', title: '團隊方向箭頭標記 [P / 中鍵]', titleColor: '#f7d983', subtitle: '多人合作戰術信標', skillLines: ['向全隊發送螢幕邊緣與戰場方向箭頭標記，指引首領或集合位置。'] };
    }

    if (!data) {
      this._hideHotbarTooltip();
      return;
    }

    const tip = this.elHotbarTooltip;
    tip.innerHTML = this._buildOrnateTooltipHtml(data);
    tip.classList.remove('hidden');

    const rect = slotEl.getBoundingClientRect();
    const tipRect = tip.getBoundingClientRect();
    let left = rect.left + rect.width / 2 - tipRect.width / 2;
    left = Math.max(12, Math.min(window.innerWidth - tipRect.width - 12, left));
    const top = Math.max(14, rect.top - tipRect.height - 14);
    tip.style.left = `${Math.round(left)}px`;
    tip.style.top = `${Math.round(top)}px`;
  }

  _switchMetaTab(tabName) {
    this.activeMetaTab = tabName;
    document.querySelectorAll('[data-meta-tab]').forEach(b => {
      b.classList.toggle('active', b.dataset.metaTab === tabName);
    });
    const bodyEl = document.getElementById('meta-tab-body');
    if (bodyEl) bodyEl.scrollTop = 0;
    this.renderMetaHub();
  }

  _updateLobbyRosterUi() {
    const badge = document.getElementById('top-room-badge');
    if (!badge) return;
    if (!this.net.connected) {
      badge.classList.remove('connected');
      badge.textContent = this.aiCompanions > 0
        ? `◆ 單人 + ${this.aiCompanions} 傭兵`
        : '◆ 出征大廳 · 單人';
      return;
    }
    const roster = this.net.roster || [];
    badge.classList.add('connected');
    badge.textContent = `${this.net.isHost ? '✦' : '◇'} 房號 ${this.net.roomCode} (${roster.length}/5)`;
  }

  _enterRunWithSeed(seed, roster = []) {
    const nameEl = document.getElementById('lobby-player-name');
    if (nameEl && nameEl.value.trim()) {
      this.meta.playerName = nameEl.value.trim().slice(0, 16);
    }
    validateStartingLoadout(this.meta);
    saveMetaSave(this.meta);
    this.elHub.classList.add('hidden');
    this.elHud.classList.remove('hidden');
    this._lastHotbarHtml = '';
    this._lastSquadHtml = '';
    this._lastBossBarHtml = '';
    const bossBar = document.getElementById('hud-boss-bar');
    if (bossBar) bossBar.classList.add('hidden');
    const aiCount = (!this.net.connected || this.net.isHost) ? this.aiCompanions : 0;
    this.onStartRun({ aiCompanions: aiCount, seed, roster });
  }

  setLobbyStatus(txt) {
    this.lobbyStatusText = txt;
    const el = document.getElementById('lobby-conn-status');
    if (el) el.textContent = txt;
    this._updateLobbyRosterUi();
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

  // ===================== META HUB RENDERING (HSR FULL-BLEED PAGES) =====================
  renderMetaHub() {
    this._withPreservedScroll(() => {
      validateStartingLoadout(this.meta);
      this._updateLobbyRosterUi();

      const body = document.getElementById('meta-tab-body');
      if (!body) return;
      if (this.activeMetaTab === 'home') {
        renderHomePage(this, body);
      } else if (this.activeMetaTab === 'character' || this.activeMetaTab === 'armory' || this.activeMetaTab === 'stats_ult') {
        renderCharacterPage(this, body);
      } else if (this.activeMetaTab === 'store' || this.activeMetaTab === 'shop') {
        renderStorePage(this, body);
      } else if (this.activeMetaTab === 'coop' || this.activeMetaTab === 'lobby') {
        renderCoopRoomPage(this, body);
      } else if (this.activeMetaTab === 'settings') {
        renderSettingsPage(this, body);
      } else {
        renderHomePage(this, body);
      }
    });
  }

  // Dedicated Store-Only Purchase (keeps Buy Page separate from Character Build/Perks Page!)
  _buyShopItemOnly(sub, id) {
    const catalog = sub === 'perk' ? PERKS : sub === 'spell' ? SPELLS : ABILITY_ITEMS;
    const unlockedList = sub === 'perk' ? this.meta.unlockedPerks
      : sub === 'spell' ? this.meta.unlockedSpells : this.meta.unlockedAbilityItems;
    if (unlockedList.includes(id)) return;
    const item = catalog.find(x => x.id === id);
    if (!item) return;
    if (this.meta.gold < item.goldPrice) return this.showToast('◆ 金幣不足！進局討伐魔物與首領可快速獲取金幣');
    this.meta.gold -= item.goldPrice;
    unlockedList.push(item.id);
    saveMetaSave(this.meta);
    this.showToast(`◆ 已購入「${item.name}」！可前往角色天賦頁自由配置`);
    this.renderMetaHub();
  }

  // ===================== 0. DEDICATED HOST ROOM & START GAME LOBBY SCREEN =====================
  _renderMetaLobbyTab(container) {
    const lo = this.meta.startingLoadout;
    const costUsed = computeLoadoutCost(lo);
    const ult = ULTIMATE_MAP[this.meta.selectedUltimate] || ULTIMATES[0];
    const reqXp = getMetaXpRequired(this.meta.metaLevel);
    const myColorIdx = this.net.connected ? (this.net.localColorIdx ?? 0) : 0;
    const roster = this.net.connected ? (this.net.roster || []) : [];
    const owner = roster.find(r => r.isHost);

    const myGearIcons = [
      ...(lo.mainWeapons.length > 0 ? lo.mainWeapons.map(id => WEAPON_MAP[id]?.sprite).filter(Boolean) : ['wpn_fist']),
      ...lo.offhands.map(id => WEAPON_MAP[id]?.sprite).filter(Boolean),
      ult.icon
    ].slice(0, 5);

    // Build 5 Party Pedestals (with High-Precision Anime Hero Splash Portraits!)
    const aiDefs = [
      { name: '騎士・艾倫', role: 'AI 前排傭兵', wpn: 'wpn_iron_sword', off: 'shd_iron', ultId: 'ult_glory_heart' },
      { name: '遊俠・凜', role: 'AI 弓箭傭兵', wpn: 'wpn_great_bow', off: 'wpn_torrent_dagger', ultId: 'ult_skybreaker' },
      { name: '導師・梅露', role: 'AI 治療法師', wpn: 'wpn_healing_staff', off: 'cat_healing', ultId: 'ult_purify' },
      { name: '刺客・夜影', role: 'AI 暗影傭兵', wpn: 'wpn_dark_knife', off: 'wpn_vampire_tooth', ultId: 'ult_death_mark' }
    ];

    const renderPedestalPortrait = (uObj) => `
      <div class="pedestal-portrait-wrap" style="border-color:${uObj.color}99">
        <img src="${uObj.portrait}" alt="${uObj.heroTitle || uObj.name}" loading="lazy" />
        <div class="pedestal-hero-tag" style="color:${uObj.color}">${uObj.heroTitle || uObj.name.split(' ')[0]}</div>
      </div>
    `;

    const pedestals = [];
    if (this.net.connected) {
      for (let i = 0; i < 5; i++) {
        const mem = roster[i];
        if (mem) {
          const isMe = mem.playerId === this.net.playerId;
          const col = PLAYER_COLORS[(mem.colorIdx ?? i) % PLAYER_COLORS.length];
          const memUlt = isMe ? ult : (ULTIMATE_MAP[mem.ultimateId] || ULTIMATES[(mem.colorIdx ?? i) % ULTIMATES.length]);
          pedestals.push(`
            <div class="party-pedestal ${isMe ? 'is-me' : ''} ${mem.isHost ? 'is-host' : ''}" style="border-top:3px solid ${col}">
              ${renderPedestalPortrait(memUlt)}
              <div class="pedestal-name" style="color:${col}">${mem.name}${isMe ? ' (你)' : ''}</div>
              <div class="pedestal-role">${mem.isHost ? '隊伍房主 · 領隊' : '協力冒險者'}</div>
              <div class="pedestal-gear-row">
                ${isMe ? myGearIcons.map(g => ico(g, 'xs')).join('') : `${ico(memUlt.icon, 'xs')}<span class="muted">已連線就緒</span>`}
              </div>
              <span class="pedestal-ready">✓ 已就緒</span>
            </div>
          `);
        } else {
          const aiIdx = i - roster.length;
          if (this.net.isHost && aiIdx < this.aiCompanions && aiDefs[aiIdx]) {
            const ai = aiDefs[aiIdx];
            const aiUlt = ULTIMATE_MAP[ai.ultId] || ULTIMATES[0];
            pedestals.push(`
              <div class="party-pedestal" style="border-top:3px solid var(--rpg-gold)">
                ${renderPedestalPortrait(aiUlt)}
                <div class="pedestal-name">${ai.name}</div>
                <div class="pedestal-role">${ai.role}</div>
                <div class="pedestal-gear-row">${ico(ai.wpn, 'xs')}${ico(ai.off, 'xs')}</div>
                <span class="pedestal-ready">✓ 傭兵同行</span>
              </div>
            `);
          } else {
            pedestals.push(`
              <div class="party-pedestal empty">
                <div class="pedestal-avatar">${ico('cat_shield', 'md')}</div>
                <div class="pedestal-name muted">空位 ${i + 1}</div>
                <div class="pedestal-role">分享房號 [${this.net.roomCode}] 邀請好友</div>
                <div class="pedestal-gear-row"><span class="muted">等待加入...</span></div>
              </div>
            `);
          }
        }
      }
    } else {
      // Solo / Local + AI Pedestals
      pedestals.push(`
        <div class="party-pedestal is-me is-host" style="border-top:3px solid ${PLAYER_COLORS[0]}">
          ${renderPedestalPortrait(ult)}
          <div class="pedestal-name" style="color:${PLAYER_COLORS[0]}">${this.meta.playerName} (你)</div>
          <div class="pedestal-role">單人領隊 · Lv.${this.meta.metaLevel}</div>
          <div class="pedestal-gear-row">${myGearIcons.map(g => ico(g, 'xs')).join('')}</div>
          <span class="pedestal-ready">✓ 出征就緒</span>
        </div>
      `);
      for (let i = 0; i < 4; i++) {
        if (i < this.aiCompanions) {
          const ai = aiDefs[i];
          const aiUlt = ULTIMATE_MAP[ai.ultId] || ULTIMATES[0];
          pedestals.push(`
            <div class="party-pedestal" style="border-top:3px solid ${PLAYER_COLORS[(i + 1) % 5]}">
              ${renderPedestalPortrait(aiUlt)}
              <div class="pedestal-name" style="color:${PLAYER_COLORS[(i + 1) % 5]}">${ai.name}</div>
              <div class="pedestal-role">${ai.role}</div>
              <div class="pedestal-gear-row">${ico(ai.wpn, 'xs')}${ico(ai.off, 'xs')}</div>
              <span class="pedestal-ready">✓ 傭兵同行</span>
            </div>
          `);
        } else {
          pedestals.push(`
            <div class="party-pedestal empty">
              <div class="pedestal-avatar">${ico('cat_shield', 'md')}</div>
              <div class="pedestal-name muted">隊伍席位 ${i + 2}</div>
              <div class="pedestal-role">可於左側建立房間或招募 AI 傭兵</div>
              <div class="pedestal-gear-row"><span class="muted">未配置</span></div>
            </div>
          `);
        }
      }
    }

    const canStart = !this.net.connected || this.net.isHost;
    const totalPartyCount = this.net.connected
      ? Math.min(5, roster.length + (this.net.isHost ? this.aiCompanions : 0))
      : 1 + this.aiCompanions;
    const startBtnText = this.net.connected
      ? (this.net.isHost ? `房主出征 · 開始遊戲 (${totalPartyCount}/5 人)` : `等待領隊 (${owner?.name || '房主'}) 開始`)
      : `踏上征途 · 開始遊戲 (${totalPartyCount}/5 人)`;

    const roomControlHtml = this.net.connected
      ? `
        <div class="lobby-card gilded">
          <div class="lobby-card-title">
            <span>◇ ${this.net.isHost ? '隊伍房間控制 · HOST' : '已加入連線隊伍'}</span>
            <span style="font-size:11px;color:#aef0d4;">● 連線中</span>
          </div>
          <div class="lobby-code-hero">
            <div>
              <div class="muted" style="font-size:10.5px;letter-spacing:1px;">ROOM CODE · 集結房號</div>
              <strong>${this.net.roomCode}</strong>
            </div>
            <button class="rpg-btn gold" id="btn-copy-room">複製房號</button>
          </div>
          <div id="lobby-conn-status" class="muted" style="margin-bottom:10px;line-height:1.45;">${this.lobbyStatusText}</div>
          ${this.net.isHost ? `
            <div style="font-size:11.5px;color:var(--rpg-gold);font-weight:700;margin-bottom:4px;">補位 AI 傭兵數量 (僅房主可調)</div>
            <div class="ai-pill-grid">
              ${[0, 1, 2, 4].map(n => `
                <button class="ai-pill-btn ${this.aiCompanions === n ? 'active' : ''}" data-pick-ai="${n}">
                  ${n === 0 ? '0 名 (純真人)' : `+${n} 名 AI 傭兵`}
                </button>
              `).join('')}
            </div>
          ` : `
            <div class="muted" style="padding:8px;background:rgba(8,19,26,0.72);border:1px solid var(--rpg-border);">
              僅隊伍領隊 (HOST) 可按下開始遊戲。等待期間可先前往「軍械庫配裝」或「王國商會」調整出戰流派。
            </div>
          `}
          <button class="rpg-btn crimson" id="btn-lobby-leave" style="width:100%;margin-top:10px;">離開目前房間</button>
        </div>
      `
      : `
        <div class="lobby-card gilded">
          <div class="lobby-card-title">
            <span>◇ 連線房間</span>
          </div>
          <div class="lobby-mode-tabs">
            <button class="lobby-mode-btn ${this.lobbyMode === 'host' ? 'active' : ''}" data-lobby-mode="host">建立房間</button>
            <button class="lobby-mode-btn ${this.lobbyMode === 'join' ? 'active' : ''}" data-lobby-mode="join">加入房間</button>
            <button class="lobby-mode-btn ${this.lobbyMode === 'solo' ? 'active' : ''}" data-lobby-mode="solo">單人 / 傭兵</button>
          </div>

          ${this.lobbyMode === 'host' ? `
            <div class="muted" style="margin-bottom:8px;line-height:1.45;">建立專屬 1–5 人合作房間並成為 <b>領隊 HOST</b>，將房號分享給好友即可組隊開戰。</div>
            <div class="lobby-code-row">
              <input id="lobby-room-code" class="lobby-input" type="text" maxlength="8" value="${this.roomCodeDraft}" placeholder="輸入自訂房號" style="text-transform:uppercase;letter-spacing:1.5px;" />
              <button class="rpg-btn" id="btn-rand-room" title="隨機生成房號">隨機</button>
            </div>
            <button class="rpg-btn gold" id="btn-lobby-host" style="width:100%;padding:10px;font-size:13.5px;">建立房間並成為房主</button>
          ` : this.lobbyMode === 'join' ? `
            <div class="muted" style="margin-bottom:8px;line-height:1.45;">輸入房主提供的集結房號，立即加入隊伍大廳並同步開局。</div>
            <div class="lobby-code-row">
              <input id="lobby-room-code" class="lobby-input" type="text" maxlength="8" value="${this.roomCodeDraft}" placeholder="輸入好友房號" style="text-transform:uppercase;letter-spacing:1.5px;" />
            </div>
            <button class="rpg-btn gold" id="btn-lobby-join" style="width:100%;padding:10px;font-size:13.5px;">加入好友隊伍房間</button>
          ` : `
            <div class="muted" style="margin-bottom:6px;line-height:1.45;">單人獨闖或招募 AI 傭兵同行，隨時可切換至連線模式。</div>
            <div class="ai-pill-grid">
              ${[0, 1, 2, 4].map(n => `
                <button class="ai-pill-btn ${this.aiCompanions === n ? 'active' : ''}" data-pick-ai="${n}">
                  ${n === 0 ? '獨行俠 (0 傭兵)' : n === 4 ? '滿編五人 (+4 傭兵)' : `+${n} 名 AI 傭兵`}
                </button>
              `).join('')}
            </div>
          `}
          <div id="lobby-conn-status" class="muted" style="margin-top:9px;font-size:11px;">狀態：${this.lobbyStatusText}</div>
          <details class="cloud-server-box" ${this.net.getCustomServerUrl?.() ? 'open' : ''}>
            <summary>◇ 雲端連線伺服器設定 (Render / GitHub Pages)</summary>
            <div class="muted" style="font-size:10.5px;margin:5px 0 4px;">若使用 GitHub Pages 開啟前端，可填入免費 Render 後端網址（留空則自動連線同網域伺服器）：</div>
            <div style="display:flex;gap:5px;">
              <input id="lobby-server-url" class="lobby-input" type="text" value="${this.net.getCustomServerUrl?.() || ''}" placeholder="例如 https://devas-chronicles.onrender.com" style="font-size:11px;padding:5px 7px;" />
              <button class="rpg-btn" id="btn-save-server-url" style="padding:4px 8px;font-size:11px;white-space:nowrap;">套用</button>
            </div>
          </details>
        </div>
      `;

    const buildSummaryChips = [
      ...(lo.mainWeapons.length > 0
        ? lo.mainWeapons.map(id => WEAPON_MAP[id]).filter(Boolean).map(w => `<span class="lobby-mini-slot">${ico(w.sprite, 'xs')}${w.name}</span>`)
        : [`<span class="lobby-mini-slot">${ico('wpn_fist', 'xs')}徒手拳擊 (0C)</span>`]),
      ...lo.offhands.map(id => WEAPON_MAP[id]).filter(Boolean).map(w => `<span class="lobby-mini-slot">${ico(w.sprite, 'xs')}[副] ${w.name}</span>`),
      ...lo.spells.map(id => SPELL_MAP[id]).filter(Boolean).map(sp => `<span class="lobby-mini-slot" style="border-color:${sp.color}88">${ico(sp.icon, 'xs')}${sp.name}</span>`),
      ...(lo.abilityItems[0] && ABILITY_ITEM_MAP[lo.abilityItems[0]]
        ? [`<span class="lobby-mini-slot" style="border-color:${ABILITY_ITEM_MAP[lo.abilityItems[0]].color}88">${ico(ABILITY_ITEM_MAP[lo.abilityItems[0]].icon, 'xs')}${ABILITY_ITEM_MAP[lo.abilityItems[0]].name}</span>`]
        : []),
      `<span class="lobby-mini-slot" style="border-color:${ult.color}">${ico(ult.icon, 'xs')}[Q] ${ult.name.split(' ')[0]}</span>`,
      `<span class="lobby-mini-slot">${ico('cat_perk', 'xs')}天賦 ×${lo.perks.length}</span>`
    ].join('');

    container.innerHTML = `
      <div class="lobby-shell">
        <aside class="lobby-left-col">
          <div class="lobby-card">
            <div class="lobby-card-title">
              <span>◇ 冒險者檔案</span>
              <span style="font-size:11px;color:#aef0d4;">Lv.${this.meta.metaLevel} (${Math.floor(this.meta.metaXp)}/${reqXp})</span>
            </div>
            <div class="lobby-profile-row">
              <div class="val-avatar-box" title="當前出戰 128×128 像素英雄外觀"><img class="hero-px-preview" src="${getHeroIconUrl(this.meta.selectedUltimate, myColorIdx)}" alt="" /></div>
              <div style="flex:1;min-width:0;">
                <div class="muted" style="font-size:10.5px;margin-bottom:3px;">冒險者名號</div>
                <input id="lobby-player-name" class="lobby-input" type="text" maxlength="16" value="${this.meta.playerName}" />
              </div>
            </div>
            <div style="display:flex;gap:6px;margin-top:10px;">
              <button class="rpg-btn" style="flex:1;" id="btn-lobby-go-armory">${ico('cat_weapon', 'xs')} 流派配裝</button>
              <button class="rpg-btn" style="flex:1;" id="btn-lobby-go-shop">${ico('ico_gold', 'xs')} 王國商會</button>
            </div>
          </div>

          ${roomControlHtml}

          <div class="lobby-card">
            <div class="lobby-card-title"><span>◇ 討伐規則</span></div>
            <div class="muted" style="font-size:11.5px;line-height:1.6;">
              • <b>25:00 終局神話首領</b> 討伐成功即凱旋通關；祭壇提前召喚之首領僅提供共鳴與神兵，不會提前結束戰局。<br/>
              • <b>共鳴解鎖門檻</b>：傳說神兵 <b>5</b> 次、神話神兵 <b>10</b> 次永久解鎖。<br/>
              • <b>團隊方向信標</b>：局內按 <b>[P]</b> 或滑鼠中鍵向全隊發送箭頭標記。
            </div>
          </div>
        </aside>

        <section class="lobby-main-stage">
          <div class="party-stage-card">
            <div class="lobby-card-title" style="margin-bottom:12px;">
              <span>◇ 出征小隊整備席位 (${totalPartyCount} / 5 人)</span>
              <span class="muted">${this.net.connected ? `多人連線房間 [${this.net.roomCode}]` : '單人 / 本地 AI 傭兵編組'}</span>
            </div>
            <div class="party-stage-grid">${pedestals.join('')}</div>
          </div>

          <div class="lobby-launch-deck">
            <div>
              <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:7px;">
                <span style="font-size:12.5px;font-weight:700;color:var(--rpg-gold-bright);letter-spacing:0.4px;">◆ 當前出戰流派速覽 · 負重 ${costUsed}/${this._getMetaMaxCost()} Cost</span>
                <button class="rpg-btn" id="btn-lobby-edit-build" style="padding:3px 10px;font-size:11px;">編輯完整流派 ▸</button>
              </div>
              <div class="lobby-build-strip">${buildSummaryChips}</div>
            </div>

            <div>
              <button class="lobby-big-start-btn" id="btn-lobby-start-run" ${canStart ? '' : 'disabled'}>
                <span>${startBtnText}</span>
              </button>
            </div>
          </div>
        </section>
      </div>
    `;

    // Bind Dedicated Lobby Controls
    const nameInput = container.querySelector('#lobby-player-name');
    if (nameInput) {
      nameInput.onchange = (e) => {
        const clean = e.target.value.trim().slice(0, 16) || '冒險者';
        this.meta.playerName = clean;
        saveMetaSave(this.meta);
        this.net.localName = clean;
        if (this.net.connected) this.net.send({ type: 'update_profile', name: clean });
        this.renderMetaHub();
      };
    }

    container.querySelectorAll('[data-lobby-mode]').forEach(btn => {
      btn.onclick = () => {
        this.lobbyMode = btn.dataset.lobbyMode;
        this.renderMetaHub();
      };
    });

    const codeInp = container.querySelector('#lobby-room-code');
    if (codeInp) {
      codeInp.oninput = (e) => {
        this.roomCodeDraft = e.target.value.toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 8);
        e.target.value = this.roomCodeDraft;
      };
    }

    const randBtn = container.querySelector('#btn-rand-room');
    if (randBtn) {
      randBtn.onclick = () => {
        const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
        let code = '';
        for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
        this.roomCodeDraft = code;
        this.renderMetaHub();
      };
    }

    const srvInp = container.querySelector('#lobby-server-url');
    const saveSrvBtn = container.querySelector('#btn-save-server-url');
    if (saveSrvBtn && srvInp) {
      saveSrvBtn.onclick = () => {
        const val = srvInp.value.trim();
        this.net.setCustomServerUrl?.(val);
        this.showToast(val ? `◆ 已設定雲端伺服器：${val}` : '◆ 已恢復預設同網域伺服器');
        this.renderMetaHub();
      };
    }

    const hostBtn = container.querySelector('#btn-lobby-host');
    if (hostBtn) {
      hostBtn.onclick = () => {
        if (srvInp) this.net.setCustomServerUrl?.(srvInp.value.trim());
        const code = (codeInp?.value.trim() || this.roomCodeDraft || 'DEVAS1').toUpperCase();
        this.roomCodeDraft = code;
        if (nameInput?.value.trim()) {
          this.meta.playerName = nameInput.value.trim().slice(0, 16);
          saveMetaSave(this.meta);
        }
        this.net.connectRoom(code, this.meta.playerName, true, (st) => this.setLobbyStatus(st), this.meta.selectedUltimate);
      };
    }

    const joinBtn = container.querySelector('#btn-lobby-join');
    if (joinBtn) {
      joinBtn.onclick = () => {
        if (srvInp) this.net.setCustomServerUrl?.(srvInp.value.trim());
        const code = (codeInp?.value.trim() || this.roomCodeDraft || 'DEVAS1').toUpperCase();
        this.roomCodeDraft = code;
        if (nameInput?.value.trim()) {
          this.meta.playerName = nameInput.value.trim().slice(0, 16);
          saveMetaSave(this.meta);
        }
        this.net.connectRoom(code, this.meta.playerName, false, (st) => this.setLobbyStatus(st), this.meta.selectedUltimate);
      };
    }

    const leaveBtn = container.querySelector('#btn-lobby-leave');
    if (leaveBtn) {
      leaveBtn.onclick = () => {
        this.net.disconnect();
        this.setLobbyStatus('單人整備中');
        this.renderMetaHub();
      };
    }

    const copyBtn = container.querySelector('#btn-copy-room');
    if (copyBtn) {
      copyBtn.onclick = () => {
        navigator.clipboard?.writeText(this.net.roomCode || '').catch(() => {});
        this.showToast(`◆ 已複製房號「${this.net.roomCode}」，請分享給好友加入`);
      };
    }

    container.querySelectorAll('[data-pick-ai]').forEach(btn => {
      btn.onclick = () => {
        this.aiCompanions = Number(btn.dataset.pickAi || 0);
        this.renderMetaHub();
      };
    });

    const goArmory = container.querySelector('#btn-lobby-go-armory');
    if (goArmory) goArmory.onclick = () => this._switchMetaTab('armory');
    const goShop = container.querySelector('#btn-lobby-go-shop');
    if (goShop) goShop.onclick = () => this._switchMetaTab('shop');
    const editBuild = container.querySelector('#btn-lobby-edit-build');
    if (editBuild) editBuild.onclick = () => this._switchMetaTab('armory');

    const startBtn = container.querySelector('#btn-lobby-start-run');
    if (startBtn) {
      startBtn.onclick = () => {
        if (this.net.connected && !this.net.isHost) {
          this.showToast('◆ 只有隊伍領隊 (HOST) 可以開始遊戲');
          return;
        }
        const runSeed = Math.floor(100000 + Math.random() * 899999);
        if (this.net.connected) {
          this.net.requestHostStartRun(runSeed);
        } else {
          this._enterRunWithSeed(runSeed, []);
        }
      };
    }
  }

  // Computes live full-build stats in the Lobby so the player sees every synergy immediately!
  _computePreviewBuildStats() {
    const dummy = {
      id: 'preview',
      x: 0, y: 0,
      level: 1,
      hp: 100, maxHp: 100, stamina: 10000, combatTimer: 0,
      activeMainIdx: 0, activeOffhandIdx: 0,
      bladedShieldElement: 'fire',
      metaStats: { ...this.meta.metaStats },
      tempStats: {},
      loadout: {
        ...this.meta.startingLoadout,
        signature: null
      },
      effects: {}
    };
    return computePlayerStats(dummy, [dummy], []);
  }

  // ===================== LEFT SIDEBAR: LIVE FULL BUILD STAT SUMMARY + PARTY =====================
  _renderMedievalSquadAndStatsSidebarHtml() {
    const st = this._computePreviewBuildStats();
    const wpn = st.mainWpn;
    const ms = wpn.stats || {};
    const defRed = computeDefenseReductionPct(st.def).toFixed(1);
    const reqXp = getMetaXpRequired(this.meta.metaLevel);
    const ptBudget = getMetaSkillPointBudget(this.meta.metaLevel);
    const ptUsed = getAllocatedMetaPoints(this.meta);
    const myColorIdx = this.net.connected ? (this.net.localColorIdx ?? 0) : 0;

    let primaryAtkStr = '';
    let rateStr = '';
    if (wpn.category === 'bow') {
      const pow = (ms.pow || 6) * (1 + st.bowStr / 100) * st.dmgFinalMult;
      const lt = Math.max(0.08, (ms.loadTime || 1.2) * st.loadTimeMult * BOW_LT_FACTOR);
      primaryAtkStr = `${pow.toFixed(1)} 箭傷`;
      rateStr = `${lt.toFixed(2)}s 滿蓄`;
    } else if (wpn.category === 'wand' && wpn.subtype !== 'hive') {
      const md = (ms.magicDmg || 3.5) * (1 + st.wandStr / 100) * st.magicDmgMult * st.dmgFinalMult;
      const iv = (ms.atkSpd || 0.65) * st.atkSpdMult * WAND_INTERVAL_FACTOR;
      primaryAtkStr = `${md.toFixed(1)} 魔傷`;
      rateStr = `${(1 / iv).toFixed(1)} 發/秒`;
    } else {
      const md = st.baseMeleeDmg * (1 + st.meleeStr / 100) * st.dmgFinalMult;
      const iv = (ms.atkSpd || 0.75) * st.atkSpdMult * (wpn.subtype === 'dagger' ? DAGGER_INTERVAL_FACTOR : ATK_INTERVAL_MULT);
      primaryAtkStr = `${md.toFixed(1)} 近傷`;
      rateStr = `${(1 / iv).toFixed(1)} 斬/秒`;
    }

    const activeEms = ELEMENT_KEYS
      .filter(ek => Math.abs(st.em[ek] || 0) >= 0.1)
      .map(ek => `<span class="em-tag" style="color:${ELEMENTS[ek].color}">${ico(ELEMENTS[ek].icon, 'xs')}${ELEMENTS[ek].name} ${st.em[ek].toFixed(1)}</span>`)
      .join('');

    // 4 Party Slots
    const peers = this.net.connected
      ? (this.net.roster || []).filter(r => r.playerId !== this.net.playerId)
      : [];
    const aiNames = ['騎士・艾倫 (傭兵)', '遊俠・凜 (傭兵)', '導師・梅露 (傭兵)', '刺客・夜影 (傭兵)'];
    const aiWpns = ['wpn_iron_sword', 'wpn_great_bow', 'wpn_healing_staff', 'wpn_torrent_dagger'];

    const mateCards = [];
    for (let i = 0; i < 4; i++) {
      const peer = peers[i];
      if (peer) {
        const col = PLAYER_COLORS[(peer.colorIdx ?? (i + 1)) % 5];
        mateCards.push(`
          <div class="val-mate-card" style="border-left:3px solid ${col}">
            <div class="val-avatar-box" style="width:36px;height:36px;">${ico(`player_${(peer.colorIdx ?? (i + 1)) % 5}_0`, 'sm')}</div>
            <div class="val-mate-info">
              <div class="val-mate-name" style="color:${col}">${peer.isHost ? '✦ ' : ''}${peer.name}</div>
              <div class="val-mate-sub">已入隊整備中</div>
            </div>
          </div>
        `);
      } else if (!this.net.connected && i < this.aiCompanions) {
        mateCards.push(`
          <div class="val-mate-card" style="border-left:3px solid var(--rpg-gold)">
            <div class="val-avatar-box" style="width:36px;height:36px;">${ico(`player_${(i + 1) % 5}_0`, 'sm')}</div>
            <div class="val-mate-info">
              <div class="val-mate-name">${aiNames[i]}</div>
              <div class="val-mate-sub">同行 AI 傭兵</div>
            </div>
            ${ico(aiWpns[i], 'sm')}
          </div>
        `);
      } else {
        mateCards.push(`
          <div class="val-mate-card empty">
            <div class="val-avatar-box" style="width:36px;height:36px;">${ico('cat_shield', 'xs')}</div>
            <div class="val-mate-info">
              <div class="val-mate-name">隊伍席位 ${i + 2}</div>
              <div class="val-mate-sub">等待隊友或傭兵</div>
            </div>
          </div>
        `);
      }
    }

    return `
      <aside class="val-squad-col">
        <div class="rpg-char-sheet">
          <div class="rpg-char-head">
            <div class="val-avatar-box"><img class="hero-px-preview" src="${getHeroIconUrl(this.meta.selectedUltimate, myColorIdx)}" alt="" /></div>
            <div style="min-width:0;">
              <div style="font-size:13.5px;font-weight:800;color:var(--rpg-gold-bright);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                ${this.net.connected && this.net.isHost ? '✦ ' : ''}${this.meta.playerName}
              </div>
              <div class="muted">Lv.${this.meta.metaLevel} (${Math.floor(this.meta.metaXp)}/${reqXp})</div>
            </div>
            <div class="rpg-gold-box">
              <div class="rpg-gold-num">${ico('ico_gold', 'xs')} ${this.meta.gold}</div>
              <div class="muted">持有金幣</div>
            </div>
          </div>

          <div style="font-size:11px;font-weight:700;color:var(--rpg-gold);margin-top:8px;display:flex;justify-content:space-between;">
            <span>◇ 流派即時面板 (${wpn.name})</span>
            <a href="#" id="lnk-jump-stats" style="color:#8cd8f5;text-decoration:none;">六維 ${ptUsed}/${ptBudget} ▸</a>
          </div>

          <div class="live-stat-grid">
            <div class="live-stat-cell"><span>生命 HP</span><b style="color:#fc8181">${st.maxHp}</b></div>
            <div class="live-stat-cell"><span>防禦 DEF</span><b style="color:#90cdf4">${Math.round(st.def)} (${defRed}%)</b></div>
            <div class="live-stat-cell"><span>主武威力</span><b style="color:var(--rpg-gold-bright)">${primaryAtkStr}</b></div>
            <div class="live-stat-cell"><span>攻擊頻率</span><b>${rateStr}</b></div>
            <div class="live-stat-cell"><span>近/弓/杖STR</span><b>${Math.round(st.meleeStr)}/${Math.round(st.bowStr)}/${Math.round(st.wandStr)}</b></div>
            <div class="live-stat-cell"><span>移速/吸血</span><b>${Math.round(st.speedPct)}% / ${Math.round(st.lifesteal)}%</b></div>
            <div class="live-stat-cell"><span>魔力/回魔</span><b style="color:#d6bcfa">${st.baseMana} (${Math.round(st.baseMana * 0.15 * st.manaRegenMult)}/s)</b></div>
            <div class="live-stat-cell"><span>耐力上限</span><b style="color:#fef08a">${st.maxStamina}</b></div>
          </div>

          ${activeEms ? `<div class="live-em-row">${activeEms}</div>` : ''}

          <div class="val-quick-row">
            <button data-save-preset="0">存套裝 1</button>
            <button data-save-preset="1">存套裝 2</button>
            <button data-save-preset="2">存套裝 3</button>
            <button data-load-preset="0">讀套裝 1</button>
            <button data-load-preset="1">讀套裝 2</button>
            <button data-load-preset="2">讀套裝 3</button>
          </div>
        </div>

        ${mateCards.join('')}
      </aside>
    `;
  }

  // ===================== TOP HERO FULL BUILD OVERVIEW BANNER (SUPER VISIBLE!) =====================
  _renderFullBuildOverviewBannerHtml() {
    const lo = this.meta.startingLoadout;
    const costUsed = computeLoadoutCost(lo);
    const metaMaxCost = this._getMetaMaxCost();
    const costPct = Math.min(100, (costUsed / metaMaxCost) * 100);
    const ult = ULTIMATE_MAP[this.meta.selectedUltimate] || ULTIMATES[0];

    const mainCards = [0, 1, 2].map(idx => {
      const wId = lo.mainWeapons[idx];
      if (wId && WEAPON_MAP[wId]) {
        const w = WEAPON_MAP[wId];
        const rCol = w.nameColor || RARITY[w.rarity].color;
        return `
          <div class="ov-slot-card" style="border-color:${rCol}" data-val-insp="weapon:${w.id}" title="${w.name} (${w.cost} Cost)">
            <span class="sk">${idx + 1}</span>
            <span class="sc">${w.cost}C</span>
            ${ico(w.sprite, 'md')}
            <div class="sname" style="color:${rCol}">${w.name}</div>
            <button class="srm" data-unequip-main="${idx}" title="卸下">✕</button>
          </div>
        `;
      }
      if (idx === 0 && lo.mainWeapons.length === 0) {
        return `
          <div class="ov-slot-card" data-val-insp="weapon:fist" title="徒手拳擊 (3.0 DMG · 0 Cost)">
            <span class="sk">1</span>
            <span class="sc">0C</span>
            ${ico('wpn_fist', 'md')}
            <div class="sname" style="color:var(--rpg-gold-bright)">徒手拳擊</div>
          </div>
        `;
      }
      return `
        <div class="ov-slot-card empty" title="空主手槽 [${idx + 1}]">
          <span class="sk">${idx + 1}</span>
          ${ico('cat_weapon', 'xs')}
          <div class="sname muted">空主手</div>
        </div>
      `;
    }).join('');

    const offCards = [0, 1].map(idx => {
      const oId = lo.offhands[idx];
      if (oId && WEAPON_MAP[oId]) {
        const w = WEAPON_MAP[oId];
        const rCol = w.nameColor || RARITY[w.rarity].color;
        return `
          <div class="ov-slot-card" style="border-color:${rCol}" data-val-insp="weapon:${w.id}" title="${w.name} (${w.cost} Cost)">
            <span class="sk">X${idx + 1}</span>
            <span class="sc">${w.cost}C</span>
            ${ico(w.sprite, 'md')}
            <div class="sname" style="color:${rCol}">${w.name}</div>
            <button class="srm" data-unequip-off="${idx}" title="卸下">✕</button>
          </div>
        `;
      }
      return `
        <div class="ov-slot-card empty" title="空副手槽">
          <span class="sk">X${idx + 1}</span>
          ${ico('cat_shield', 'xs')}
          <div class="sname muted">空副手</div>
        </div>
      `;
    }).join('');

    const tacCards = [0, 1, 2].map(idx => {
      const sId = lo.spells[idx];
      if (sId && SPELL_MAP[sId]) {
        const sp = SPELL_MAP[sId];
        return `
          <div class="ov-slot-card" style="border-color:${sp.color}" data-val-insp="spell:${sp.id}" title="${sp.name} (${sp.cost} Cost)">
            <span class="sk">${idx + 4}</span>
            <span class="sc">${sp.cost}C</span>
            ${ico(sp.icon, 'md')}
            <div class="sname" style="color:${sp.color}">${sp.name}</div>
            <button class="srm" data-unequip-spell="${sp.id}" title="卸下">✕</button>
          </div>
        `;
      }
      return `
        <div class="ov-slot-card empty" title="法術 / 局內道具共用槽 [${idx + 4}]">
          <span class="sk">${idx + 4}</span>
          ${ico('cat_spell', 'xs')}
          <div class="sname muted">法術/道具</div>
        </div>
      `;
    }).join('');

    const abId = lo.abilityItems[0];
    const ab = abId ? ABILITY_ITEM_MAP[abId] : null;
    const abCard = ab
      ? `
        <div class="ov-slot-card" style="border-color:${ab.color}" data-val-insp="ab:${ab.id}" title="${ab.name} (${ab.cost} Cost)">
          <span class="sk">能</span>
          <span class="sc">${ab.cost}C</span>
          ${ico(ab.icon, 'md')}
          <div class="sname" style="color:${ab.color}">${ab.name}</div>
          <button class="srm" data-unequip-ab="${ab.id}" title="卸下">✕</button>
        </div>
      `
      : `
        <div class="ov-slot-card empty" title="唯一能力物品槽 (上限 1 件)">
          <span class="sk">能</span>
          ${ico('cat_ability', 'xs')}
          <div class="sname muted">無能力物</div>
        </div>
      `;

    const ultCard = `
      <div class="ov-slot-card" style="border-color:${ult.color}" id="ov-jump-ult" title="點擊更換終極大絕 [Q]：${ult.name}">
        <span class="sk">Q</span>
        <span class="sc">${ult.chargeCost}</span>
        ${ico(ult.icon, 'md')}
        <div class="sname" style="color:${ult.color}">${ult.name.split(' ')[0]}</div>
      </div>
    `;

    const perksHtml = lo.perks.map(pId => {
      const pk = PERK_MAP[pId];
      if (!pk) return '';
      return `
        <span class="ov-perk-pill" style="border-color:${pk.color}99" data-val-insp="perk:${pk.id}" title="${pk.desc}">
          ${ico(pk.icon, 'xs')}
          <span style="color:${pk.color}">${pk.name}</span>
          <small style="color:var(--rpg-gold-bright)">${pk.cost}C</small>
          <button class="p-rm" data-unequip-perk="${pk.id}" title="卸下">✕</button>
        </span>
      `;
    }).join('');

    return `
      <section class="build-overview-banner">
        <div class="build-ov-header">
          <div class="build-ov-title">
            ${ico('cat_weapon', 'sm')}
            <span>當前出戰流派總覽</span>
          </div>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            ${lo.mainWeapons.length > 0 ? `<button class="rpg-btn" data-act-fist="1" style="padding:3px 9px;font-size:11px;">${ico('wpn_fist', 'xs')} 改用徒手 (0C)</button>` : ''}
            <div class="cost-gauge-wrap" title="局外 Lv.50/100 各 +5 負重，Lv.600/700/800/900/1000 各 +1 負重 (最高 35 Cost)">
              ${ico('ico_cost', 'xs')}
              <b style="font-size:12.5px;color:var(--rpg-gold-bright)">負重 Cost: ${costUsed} / ${metaMaxCost}</b>
              <div class="cost-gauge-bar"><div class="cost-gauge-fill" style="width:${costPct}%"></div></div>
            </div>
          </div>
        </div>

        <div class="build-ov-deck">
          <div class="ov-group">
            <div class="ov-group-lbl"><span>主手武器 (${lo.mainWeapons.length}/3)</span></div>
            <div class="ov-slots-row">${mainCards}</div>
          </div>

          <button class="ov-swap-btn" data-quick-swap-hands="1" title="快速互換主手與副手 [V]">⇄<small>互換</small></button>

          <div class="ov-group">
            <div class="ov-group-lbl"><span>副手 (${lo.offhands.length}/2)</span></div>
            <div class="ov-slots-row">${offCards}</div>
          </div>

          <div class="ov-group">
            <div class="ov-group-lbl"><span>戰術法術 / 道具 (${lo.spells.length}/3)</span></div>
            <div class="ov-slots-row">${tacCards}</div>
          </div>

          <div class="ov-group">
            <div class="ov-group-lbl"><span>唯一能力</span></div>
            <div class="ov-slots-row">${abCard}</div>
          </div>

          <div class="ov-group">
            <div class="ov-group-lbl"><span>大絕 [Q]</span></div>
            <div class="ov-slots-row">${ultCard}</div>
          </div>
        </div>

        <div class="ov-perks-row">
          <span style="font-size:11.5px;font-weight:800;color:var(--rpg-gold);display:inline-flex;align-items:center;gap:4px;">
            ${ico('cat_perk', 'xs')} 已掛載天賦 (${lo.perks.length}):
          </span>
          ${perksHtml || '<span class="muted">尚未掛載天賦（可至上方「王國金幣商會」購買並直接點擊裝備）</span>'}
        </div>
      </section>
    `;
  }

  _formatWeaponSpecRows(w) {
    const s = w.stats || {};
    const rows = [];
    const catMap = { melee: '近戰兵刃', bow: '遠程弓弩', wand: '魔導法器', shield: '防具盾牌' };
    rows.push(['武器類型', `${catMap[w.category] || w.category} · ${w.subtype}`]);
    rows.push(['裝備負重', `${w.cost} Cost`]);
    if (w.category === 'bow') {
      const lt = Math.max(0.08, (s.loadTime || 1.2) * BOW_LT_FACTOR);
      rows.push(['滿蓄拉弓 (LT)', `${lt.toFixed(2)} 秒`]);
      rows.push(['基礎箭矢威力', `${s.pow} POW`]);
    } else if (w.category === 'wand') {
      const interval = (s.atkSpd || 0.65) * WAND_INTERVAL_FACTOR;
      rows.push(['施法頻率', `${(1 / interval).toFixed(2)} 次/秒`]);
      if (s.magicDmg) rows.push(['魔法傷害', `${+(s.magicDmg * MAGIC_DMG_MULT).toFixed(1)} MDMG`]);
      if (s.dmg) rows.push(['揮擊傷害', `${+(s.dmg * MELEE_DMG_MULT).toFixed(1)} DMG`]);
      if (s.manaCost) rows.push(['魔力消耗', `${s.manaCost} Mana`]);
    } else {
      const interval = (s.atkSpd || 0.75) * (w.subtype === 'dagger' ? DAGGER_INTERVAL_FACTOR : ATK_INTERVAL_MULT);
      rows.push(['揮砍頻率', `${(1 / interval).toFixed(2)} 次/秒`]);
      if (s.dmg) rows.push(['基礎近戰傷害', `${+(s.dmg * MELEE_DMG_MULT).toFixed(1)} DMG`]);
      if (w.category === 'melee') rows.push(['揮擊範圍', `${Math.round((s.range || 104) * MELEE_RANGE_MULT)} px (+20%)`]);
    }
    if (s.hp) rows.push(['生命加成', `${s.hp > 0 ? '+' : ''}${s.hp} HP`]);
    if (s.hpPct) rows.push(['最大生命加成', `+${s.hpPct}% Max HP`]);
    if (s.def) rows.push(['防禦加成', `+${s.def} DEF`]);
    if (s.spd) rows.push(['移動速度', `${s.spd > 0 ? '+' : ''}${s.spd}%`]);
    if (s.baseMana) rows.push(['基礎魔力', `+${s.baseMana}`]);
    if (s.lifesteal) rows.push(['生命偷取', `${s.lifesteal}%`]);
    for (const ek of ['fire', 'water', 'wind', 'earth', 'light', 'dark']) {
      if (s[`em_${ek}`]) rows.push([`${ELEMENTS[ek].name}元素精通`, `${s[`em_${ek}`]} EM`]);
    }
    return rows;
  }

  // ===================== 1. ARMORY TAB (TOP FULL BUILD OVERVIEW + 6 MEDIEVAL COLUMNS) =====================
  _renderMetaArmoryTab(container) {
    const lo = this.meta.startingLoadout;

    const columns = [
      {
        title: '短兵與匕首',
        items: [
          FIST_WEAPON,
          ...WEAPONS.filter(w => w.subtype === 'dagger' || ['baseball_bat', 'iron_sword', 'diamond_sword', 'mace'].includes(w.id))
        ]
      },
      {
        title: '長劍與重型巨劍',
        items: WEAPONS.filter(w =>
          w.subtype === 'longsword' || w.subtype === 'greatsword' || ['pegasus', 'kazeyaiba', 'soul_scythe'].includes(w.id)
        )
      },
      {
        title: '東國大太刀',
        items: WEAPONS.filter(w => w.subtype === 'odachi')
      },
      {
        title: '獵弓與勁弩',
        items: WEAPONS.filter(w => w.category === 'bow')
      },
      {
        title: '元素魔杖與法器',
        items: WEAPONS.filter(w => w.category === 'wand')
      },
      {
        title: '聖盾與重裝防具',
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
        statusHtml = `<span class="val-status eq">✦ 已裝備 · ${w.cost}C</span>`;
      } else if (unlocked) {
        statusHtml = `<span class="val-status own">已解鎖 · ${w.cost}C</span>`;
      } else if (w.rarity === 'legendary' || w.rarity === 'mythic') {
        const cap = w.rarity === 'mythic' ? RESONANCE_CAP.mythic : RESONANCE_CAP.legendary;
        const cur = this.meta.resonance[w.id] || 0;
        statusHtml = `<span class="val-status lock">共鳴 ${cur}/${cap} · ${w.cost}C</span>`;
      } else {
        statusHtml = `<span class="val-status lock">待鍛造 · ${w.cost}C</span>`;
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
        ${this._renderMedievalSquadAndStatsSidebarHtml()}

        <div class="val-center-col">
          ${this._renderFullBuildOverviewBannerHtml()}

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
        </div>

        <aside class="val-spec-col" id="val-spec-pane" data-scroll-id="armory-spec">
          ${this._renderArmorySpecHtml()}
        </aside>
      </div>
    `;

    this._bindHubBoardEvents(container, 'armory');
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
      const kindLbl = kind === 'spell' ? '秘傳法術 [槽 4·5·6]' : kind === 'ab' ? '唯一能力物品 [上限 1]' : '角色天賦 Perk';
      return `
        <div class="val-spec-showcase">${ico(it.icon, 'xl')}</div>
        <h3 class="val-spec-name" style="color:${it.color}">${it.name}</h3>
        <div class="val-spec-sub">${kindLbl} · 負重 ${it.cost} Cost</div>
        <div class="val-spec-rule"></div>
        <div style="font-size:12.5px;line-height:1.55;">${it.desc}</div>
        <div class="val-spec-actions">
          ${eq
            ? `<button class="rpg-btn crimson" data-rm-extra="${kind}:${it.id}">卸下此裝備</button>`
            : `<button class="rpg-btn gold" data-eq-extra="${kind}:${it.id}">掛載至流派</button>`}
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
        ? `<button class="rpg-btn gold" disabled>✦ 當前已啟用徒手拳擊</button>`
        : `<button class="rpg-btn gold" data-act-fist="1">卸下主武 · 改用徒手拳擊 (0 Cost)</button>`;
    } else if (unlocked) {
      const btns = [];
      if (inMain) {
        btns.push(`<button class="rpg-btn crimson" data-unequip-main="${lo.mainWeapons.indexOf(w.id)}">卸下主手武器</button>`);
      } else {
        btns.push(`<button class="rpg-btn gold" data-eq-main="${w.id}">裝備至主手</button>`);
      }
      if (w.offhandCapable) {
        if (inOff) {
          btns.push(`<button class="rpg-btn crimson" data-unequip-off="${lo.offhands.indexOf(w.id)}">卸下副手武裝</button>`);
        } else {
          btns.push(`<button class="rpg-btn" data-eq-off="${w.id}">裝備至副手</button>`);
        }
      }
      actHtml = btns.join('');
    } else if (w.rarity === 'legendary' || w.rarity === 'mythic') {
      const cap = w.rarity === 'mythic' ? RESONANCE_CAP.mythic : RESONANCE_CAP.legendary;
      const cur = this.meta.resonance[w.id] || 0;
      actHtml = `<div class="muted" style="border:1px solid var(--rpg-border);border-radius:4px;padding:8px;text-align:center;">僅限局內討伐首領掉落（共鳴進度 ${cur}/${cap}）</div>`;
    } else {
      actHtml = `<div class="muted" style="border:1px solid var(--rpg-border);border-radius:4px;padding:8px;text-align:center;">於局內按 [C] 鍛造合成後即可永久帶出解鎖</div>`;
    }

    return `
      <div class="val-spec-showcase"><img class="wpn-hd-showcase" src="${getWeaponShowcaseUrl(w)}" alt="${w.name}" /></div>
      <h3 class="val-spec-name" style="color:${rCol}">${w.name}</h3>
      <div class="val-spec-sub">${w.en} · ${RARITY[w.rarity].name}</div>
      <div class="val-spec-rule"></div>
      <div class="val-spec-table">
        ${rows.map(([k, v]) => `<div class="val-spec-row"><span>${k}</span><b>${v}</b></div>`).join('')}
      </div>
      <div class="val-spec-actions">${actHtml}</div>
      <div class="val-spec-abilities">
        ${abilities.map(a => `<div class="val-spec-ab"><span class="ab-trig">【${a.trigger}】${a.name}</span><div>${a.desc}</div></div>`).join('')}
      </div>
      ${w.lore ? `<div class="val-spec-lore">「${w.lore}」</div>` : ''}
    `;
  }

  // ===================== 2. KINGDOM GOLD SHOP TAB (TOP BUILD OVERVIEW + 5 COLUMNS) =====================
  _renderMetaShopTab(container) {
    const lo = this.meta.startingLoadout;

    const shopColumns = [
      { title: '攻擊與職階天賦', sub: 'perk', items: PERKS.slice(0, 24) },
      { title: '守護與光環天賦', sub: 'perk', items: PERKS.slice(24) },
      { title: '秘傳法術卷軸 [4·5·6]', sub: 'spell', items: SPELLS },
      {
        title: '元素魔粉與寶石 [唯一能力]',
        sub: 'ab',
        items: ABILITY_ITEMS.filter(a => a.id.startsWith('powder_') || a.id === 'super_powder' || ['ruby', 'sapphire', 'topaz', 'aquamarine', 'simple_prism', 'elemental_prism'].includes(a.id))
      },
      {
        title: '特製箭矢與奇物 [唯一能力]',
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
      if (eq) statusHtml = `<span class="val-status eq">✦ 已裝備 · ${item.cost}C</span>`;
      else if (owned) statusHtml = `<span class="val-status own">已擁有 · ${item.cost}C</span>`;
      else statusHtml = `<span class="val-status price">${item.goldPrice} 金幣 · ${item.cost}C</span>`;

      return `
        <div class="val-tile ${eq ? 'equipped' : owned ? 'owned' : ''} ${activeSel ? 'active-sel' : ''}"
             data-shop-insp="${sub}:${item.id}" data-shop-dbl="${sub}:${item.id}">
          <span class="val-tile-rarity" style="background:${item.color || '#e2b857'}"></span>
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
        ${this._renderMedievalSquadAndStatsSidebarHtml()}

        <div class="val-center-col">
          ${this._renderFullBuildOverviewBannerHtml()}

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
        </div>

        <aside class="val-spec-col" id="val-spec-pane" data-scroll-id="shop-spec">
          ${this._renderShopSpecHtml()}
        </aside>
      </div>
    `;

    this._bindHubBoardEvents(container, 'shop');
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

    const typeLbl = sub === 'perk' ? '角色天賦 (無數量上限)' : sub === 'spell' ? '秘傳法術 (戰術槽 4·5·6)' : '唯一能力物品 (上限 1 件)';
    const rows = [
      ['裝備分類', typeLbl],
      ['佔用負重', `${item.cost} Cost`],
      ['商會售價', owned ? '已永久購入' : `${item.goldPrice} 金幣`]
    ];
    if (item.cd) rows.push(['冷卻時間', `${item.cd} 秒`]);
    if (item.manaCost) rows.push(['魔力消耗', `${item.manaCost} Mana`]);
    if (item.staminaCost) rows.push(['耐力消耗', `${item.staminaCost} Stamina`]);

    return `
      <div class="val-spec-showcase">${ico(item.icon, 'xl')}</div>
      <h3 class="val-spec-name" style="color:${item.color || 'var(--rpg-gold-bright)'}">${item.name}</h3>
      <div class="val-spec-sub">${owned ? '已收錄於藏品庫' : `售價 ${item.goldPrice} 金幣`}</div>
      <div class="val-spec-rule"></div>
      <div class="val-spec-table">
        ${rows.map(([k, v]) => `<div class="val-spec-row"><span>${k}</span><b>${v}</b></div>`).join('')}
      </div>
      <div class="val-spec-abilities">
        <div class="val-spec-ab"><span class="ab-trig">【裝備效果】</span><div>${item.desc}</div></div>
      </div>
      <div class="val-spec-actions">
        ${!owned
          ? `<button class="rpg-btn gold" data-buy-item="${sub}:${item.id}">${ico('ico_gold', 'xs')} ${item.goldPrice} 金幣購買並掛載</button>`
          : (eq
              ? `<button class="rpg-btn crimson" data-rm-extra="${sub}:${item.id}">卸下此裝備</button>`
              : `<button class="rpg-btn gold" data-eq-extra="${sub}:${item.id}">${sub === 'ab' && lo.abilityItems.length > 0 ? '替換唯一能力槽' : '裝備至當前流派'}</button>`)
        }
      </div>
    `;
  }

  _bindHubBoardEvents(container, mode) {
    const lo = this.meta.startingLoadout;

    const jumpStats = container.querySelector('#lnk-jump-stats');
    if (jumpStats) jumpStats.onclick = (e) => { e.preventDefault(); this._switchMetaTab('stats_ult'); };
    const jumpUlt = container.querySelector('#ov-jump-ult');
    if (jumpUlt) jumpUlt.onclick = () => this._switchMetaTab('stats_ult');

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

    container.querySelectorAll('[data-quick-swap-hands]').forEach(b => b.onclick = () => this._quickSwapMetaHands());

    container.querySelectorAll('[data-save-preset]').forEach(b => b.onclick = () => {
      const idx = Number(b.dataset.savePreset);
      this.meta.presets[idx] = JSON.parse(JSON.stringify(lo));
      saveMetaSave(this.meta); this.showToast(`已儲存流派套裝 ${idx + 1}`); this.renderMetaHub();
    });
    container.querySelectorAll('[data-load-preset]').forEach(b => b.onclick = () => {
      const idx = Number(b.dataset.loadPreset);
      if (!this.meta.presets[idx]) return this.showToast(`套裝 ${idx + 1} 尚無紀錄`);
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
    const maxCost = this._getMetaMaxCost();
    if (!w) return;
    if (lo.mainWeapons.length >= MAX_MAIN_WEAPONS) return this.showToast('主手槽已滿 (3/3)！');
    if (!canFitInCost(lo, w.cost, maxCost)) return this.showToast(`超出負重上限 ${maxCost} Cost！`);
    lo.mainWeapons.push(w.id);
    saveMetaSave(this.meta); this.renderMetaHub();
  }

  _equipMetaOffhand(wId) {
    const lo = this.meta.startingLoadout;
    const w = WEAPON_MAP[wId];
    const maxCost = this._getMetaMaxCost();
    if (!w || !w.offhandCapable) return;
    if (lo.offhands.length >= MAX_OFFHANDS) return this.showToast('副手槽已滿 (2/2)！');
    if (!canFitInCost(lo, w.cost, maxCost)) return this.showToast(`超出負重上限 ${maxCost} Cost！`);
    lo.offhands.push(w.id);
    saveMetaSave(this.meta); this.renderMetaHub();
  }

  _toggleMetaExtra(kind, id, forceEquip = null) {
    const lo = this.meta.startingLoadout;
    const maxCost = this._getMetaMaxCost();
    const map = kind === 'spell' ? SPELL_MAP : kind === 'ab' ? ABILITY_ITEM_MAP : PERK_MAP;
    const item = map[id];
    if (!item) return;

    if (kind === 'ab') {
      const has = lo.abilityItems.includes(id);
      if (has && forceEquip !== true) {
        lo.abilityItems = [];
      } else {
        const prevCost = lo.abilityItems[0] ? (ABILITY_ITEM_MAP[lo.abilityItems[0]]?.cost || 0) : 0;
        if (computeLoadoutCost(lo) - prevCost + item.cost > maxCost) {
          return this.showToast(`超出負重上限 ${maxCost} Cost！`);
        }
        lo.abilityItems = [id];
      }
    } else if (kind === 'spell') {
      const has = lo.spells.includes(id);
      if (has && forceEquip !== true) {
        lo.spells = lo.spells.filter(x => x !== id);
      } else if (!has) {
        if (lo.spells.length >= MAX_TACTICAL_SLOTS) return this.showToast('戰術法術/道具槽最多 3 格！');
        if (!canFitInCost(lo, item.cost, maxCost)) return this.showToast(`超出負重上限 ${maxCost} Cost！`);
        lo.spells.push(id);
      }
    } else {
      const has = lo.perks.includes(id);
      if (has && forceEquip !== true) {
        lo.perks = lo.perks.filter(x => x !== id);
      } else if (!has) {
        if (!canFitInCost(lo, item.cost, maxCost)) return this.showToast(`超出負重上限 ${maxCost} Cost！`);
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
    if (this.meta.gold < item.goldPrice) return this.showToast('金幣不足！進局討伐魔物與首領可快速獲取金幣！');
    this.meta.gold -= item.goldPrice;
    unlockedList.push(item.id);

    const lo = this.meta.startingLoadout;
    const maxCost = this._getMetaMaxCost();
    if (sub === 'perk' && canFitInCost(lo, item.cost, maxCost)) {
      lo.perks.push(item.id);
    } else if (sub === 'spell' && lo.spells.length < MAX_TACTICAL_SLOTS && canFitInCost(lo, item.cost, maxCost)) {
      lo.spells.push(item.id);
    } else if (sub === 'ab') {
      const prevCost = lo.abilityItems[0] ? (ABILITY_ITEM_MAP[lo.abilityItems[0]]?.cost || 0) : 0;
      if (computeLoadoutCost(lo) - prevCost + item.cost <= maxCost) {
        lo.abilityItems = [item.id];
      }
    }
    saveMetaSave(this.meta);
    this.showToast(`已購入「${item.name}」！`);
    this.renderMetaHub();
  }

  // ===================== 3. SIX-STATS & 15 ULTIMATES TAB =====================
  _renderMetaStatsAndUltTab(container) {
    const budget = getMetaSkillPointBudget(this.meta.metaLevel);
    const used = getAllocatedMetaPoints(this.meta);
    const selUlt = ULTIMATE_MAP[this.meta.selectedUltimate] || ULTIMATES[0];

    container.innerHTML = `
      ${this._renderFullBuildOverviewBannerHtml()}
      <div class="split-2">
        <div class="panel-card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
            <h3 style="margin:0;color:var(--rpg-gold-bright);font-family:var(--font-display);letter-spacing:0.6px;">◇ 六維天賦配點</h3>
            <span class="pill cost">可用點數 <b>${budget - used} / ${budget}</b></span>
          </div>
          <div class="muted" style="font-size:11px;margin-bottom:8px;">
            Lv.1–100 每 10 級 +1 點 · Lv.120–580 每 20 級 +1 點（Lv.580 滿 36 點） · 負重上限於 Lv.50/100 (+5) 及 Lv.600/700/800/900/1000 (+1) 擴容！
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
                    <button class="rpg-btn" data-stat-sub="${st.id}">−</button>
                    <button class="rpg-btn gold" data-stat-add="${st.id}">＋</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
          <button class="rpg-btn" id="btn-reset-stats" style="margin-top:10px;">重置全部配點</button>
        </div>

        <div class="panel-card">
          <h3 style="margin:0 0 10px;color:var(--rpg-gold-bright);font-family:var(--font-display);letter-spacing:0.6px;">◇ 終極大絕英雄 · ULTIMATE [Q]</h3>
          <div class="ult-hero-showcase" style="border-color:${selUlt.color}">
            <div class="ult-hero-splash" style="border-color:${selUlt.color}">
              <img src="${selUlt.portrait}" alt="${selUlt.heroTitle || selUlt.name}" />
            </div>
            <div class="ult-hero-pixel-stage" title="局內 128×128 高精 16 幀像素形象預覽">
              <img src="${getHeroIconUrl(selUlt.id, 0)}" alt="${selUlt.name} 128×128" />
              <small>128×128 PIXEL</small>
            </div>
            <div class="ult-hero-info">
              <div style="font-size:11px;font-weight:800;letter-spacing:1.3px;color:${selUlt.color};text-transform:uppercase;">${selUlt.heroTitle || ''} · ${selUlt.heroEn || ''}</div>
              <h4 style="margin:0;font-size:20px;font-family:var(--font-display);color:#fff;">${selUlt.name}</h4>
              <div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">
                <span class="pill gold">✦ 充能需求 ${selUlt.chargeCost}</span>
                <span class="pill cost">◇ 128×128 · 16-Frame 精繪</span>
              </div>
              ${selUlt.heroQuote ? `<div class="ult-hero-quote" style="border-left-color:${selUlt.color}">${selUlt.heroQuote}</div>` : ''}
              <div style="font-size:12px;line-height:1.48;color:var(--rpg-ivory);">${selUlt.desc}</div>
            </div>
          </div>

          <div class="ult-grid" data-scroll-id="ult-grid">
            ${ULTIMATES.map(u => {
              const active = this.meta.selectedUltimate === u.id;
              return `
                <div class="ult-portrait-tile ${active ? 'active-sel' : ''}" data-pick-ult="${u.id}" style="${active ? `border-color:${u.color};box-shadow:0 0 16px ${u.color}88;` : ''}">
                  <img src="${u.portrait}" alt="${u.heroTitle || u.name}" loading="lazy" />
                  <span class="ult-portrait-badge" style="color:${active ? '#fff5b8' : '#f2e2b6'}">${active ? '✦ 出戰中' : `EN ${u.chargeCost}`}</span>
                  <div class="ult-portrait-overlay">
                    <div class="ult-portrait-sub" style="color:${u.color}">${u.heroTitle || ''}</div>
                    <div class="ult-portrait-title">${u.name.split(' ')[0]}</div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      </div>
    `;

    this._bindSpecActions(container);
    container.querySelectorAll('[data-quick-swap-hands]').forEach(b => b.onclick = () => this._quickSwapMetaHands());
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
      saveMetaSave(this.meta);
      if (this.net.connected) {
        this.net.send({ type: 'update_profile', name: this.meta.playerName, ultimateId: this.meta.selectedUltimate });
      }
      this.renderMetaHub();
    });
  }

  // ===================== 4. KEYBINDS TAB =====================
  _renderMetaSettingsTab(container) {
    const labels = [
      ['skillE', 'cat_weapon', '武器主動技 [單按 E / 雙擊 E]'],
      ['shieldBlock', 'cat_shield', '副手盾牌格擋 / 紅光完美格擋'],
      ['handSwap', 'wpn_torrent_dagger', '主手 ⇄ 副手快速互換'],
      ['offhandSwap', 'shd_iron', '副手槽 1 / 2 切換'],
      ['tactical1', 'cat_spell', '戰術法術/道具槽 1'],
      ['tactical2', 'cat_gadget', '戰術法術/道具槽 2'],
      ['tactical3', 'gdg_grenade', '戰術法術/道具槽 3'],
      ['ultimate', 'hud_ult', '施放終極大絕 Ultimate'],
      ['dash', 'cat_mobility', '衝刺閃避 Dash'],
      ['ping', 'ico_ping', '方向箭頭標記 Ping (亦支援滑鼠中鍵 / Alt+左鍵)'],
      ['autoAttack', 'eff_sword', '自動攻擊開關 (預設開啟)'],
      ['autoAim', 'ico_arrow_buff', '自動瞄準開關'],
      ['buildMenu', 'bld_arrow_turret', '陣地建造選單'],
      ['craftMenu', 'bld_forge', '魔晶鍛造工坊'],
      ['backpack', 'ico_cost', '流派總覽與行囊面板'],
      ['perksMenu', 'cat_perk', '已解鎖天賦秘典獨立頁'],
      ['manaCharge', 'cat_mana', '長按突破 BaseMana 強行聚魔']
    ];
    container.innerHTML = `
      <div class="panel-card">
        <h3 style="margin:0 0 10px;color:var(--rpg-gold-bright);font-family:var(--font-display);letter-spacing:0.6px;">◇ 操作鍵位設定</h3>
        <div class="stat-alloc-list">
          ${labels.map(([k, ic, title]) => `
            <div class="stat-alloc-row">
              <span style="display:inline-flex;align-items:center;gap:8px;">${ico(ic, 'sm')} ${title}</span>
              <button class="rpg-btn ${this.capturingKeyFor === k ? 'gold' : ''}" data-rebind="${k}">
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

  // ===================== IN-RUN PANELS ([B], [C], [Tab]) =====================
  togglePanel(panelName) {
    if (!this.game?.running) return;
    this._hideHotbarTooltip();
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
    else if (panelName === 'perks') this._renderInRunPerksPanel();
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

      const col1Ids = new Set(['campfire', 'arcane_forge', 'wood_fence', 'stone_wall', 'bedrock_wall']);
      const col2Ids = new Set(['arrow_turret', 'tower_water', 'tower_wind', 'tower_fire', 'tower_earth']);
      const cols = [
        { title: '防禦工事與工坊', items: BUILDINGS.filter(b => col1Ids.has(b.id)) },
        { title: '箭塔與元素水晶塔', items: BUILDINGS.filter(b => col2Ids.has(b.id)) },
        { title: '自動採集與聖物祭壇', items: BUILDINGS.filter(b => !col1Ids.has(b.id) && !col2Ids.has(b.id)) }
      ];

      this.elPanelContent.innerHTML = `
        <div class="modal-head">
          <h3>${ico('bld_arrow_turret', 'md')} [B] 陣地防禦建造</h3>
          <button class="diamond-close-btn" id="btn-close-panel" title="關閉 [Esc]"><span>✕</span></button>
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
                          <span class="val-status ${ok ? 'eq' : 'lock'}">${ok ? '可建造' : '素材不足'} · 耐久 ${b.hp}</span>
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
            <div class="val-spec-sub">建築耐久度: ${selBld.hp}</div>
            <div class="val-spec-rule"></div>
            ${this._formatMatChips(selBld.cost, g.sharedResources)}
            <div style="font-size:12.5px;line-height:1.5;margin-top:8px;">${selBld.desc}</div>
            <div class="val-spec-actions">
              <button class="rpg-btn ${selAfford ? 'gold' : ''}" data-pick-build="${selBld.id}">
                ${selAfford ? '選擇並於地圖預覽放置' : '共享素材不足'}
              </button>
            </div>
          </aside>
        </div>
      `;

      this.elPanelContent.querySelector('#btn-close-panel').onclick = () => this.closeAllPanels();
    const swPerks = this.elPanelContent.querySelector('#btn-switch-to-perks');
    if (swPerks) swPerks.onclick = () => {
      this.activeInRunPanel = 'perks';
      this._renderInRunPerksPanel();
    };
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
      const unlockedSet = new Set(this.meta.unlockedWeapons || []);
      const existingWpnIds = new Set(CRAFTING_RECIPES.filter(r => r.type === 'weapon').map(r => r.weaponId));

      // Dynamic 0-cost recipes for ALL unlocked weapons not already in CRAFTING_RECIPES (Legendary, Mythic & Starter weapons!)
      const unlockedExtraRecipes = WEAPONS
        .filter(w => unlockedSet.has(w.id) && !existingWpnIds.has(w.id))
        .sort((a, b) => {
          const order = { mythic: 0, legendary: 1, epic: 2, rare: 3, uncommon: 4, common: 5 };
          return (order[a.rarity] ?? 9) - (order[b.rarity] ?? 9);
        })
        .map(w => ({
          id: `unlocked_${w.id}`,
          type: 'weapon',
          weaponId: w.id,
          name: w.name,
          requiresForge: false,
          cost: {}
        }));

      const allRecipes = [...CRAFTING_RECIPES, ...unlockedExtraRecipes];
      const selRcp = allRecipes.find(r => r.id === this.inspectedCraftId) || allRecipes[0];

      const cols = [
        ...(unlockedExtraRecipes.length > 0 ? [{ title: '✦ 已解鎖神兵 (免素材)', items: unlockedExtraRecipes }] : []),
        { title: '戰地煉金補給', items: CRAFTING_RECIPES.filter(r => r.type === 'consumable') },
        { title: '基礎行軍鍛造', items: CRAFTING_RECIPES.filter(r => r.type === 'weapon' && !r.requiresForge) },
        { title: '精良奧術兵裝', items: CRAFTING_RECIPES.filter(r => r.type === 'weapon' && r.requiresForge && WEAPON_MAP[r.weaponId]?.rarity === 'rare') },
        { title: '史詩百煉神鐵', items: CRAFTING_RECIPES.filter(r => r.type === 'weapon' && WEAPON_MAP[r.weaponId]?.rarity === 'epic' && !Object.keys(r.cost).some(k => k.startsWith('crystal_'))) },
        { title: '史詩魔晶武裝', items: CRAFTING_RECIPES.filter(r => r.type === 'weapon' && WEAPON_MAP[r.weaponId]?.rarity === 'epic' && Object.keys(r.cost).some(k => k.startsWith('crystal_'))) }
      ];

      const renderTile = (rcp) => {
        const isFreeUnlocked = rcp.type === 'weapon' && unlockedSet.has(rcp.weaponId);
        const affordable = isFreeUnlocked || hasResources(g.sharedResources, rcp.cost);
        const forgeOk = isFreeUnlocked || !rcp.requiresForge || nearForge;
        const act = rcp.id === selRcp.id;
        if (rcp.type === 'consumable') {
          return `
            <div class="val-tile ${affordable ? 'owned' : 'locked'} ${act ? 'active-sel' : ''}"
                 data-rcp-insp="${rcp.id}" data-rcp-dbl="${rcp.id}">
              <div class="val-tile-art">${ico(rcp.icon || 'gdg_large_hp', 'lg')}</div>
              <div class="val-tile-foot">
                <span class="val-status ${affordable ? 'eq' : 'lock'}">${affordable ? '可調配' : '缺素材'}</span>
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
              <span class="val-status ${owned ? 'eq' : isFreeUnlocked ? 'own' : (affordable && forgeOk) ? 'own' : 'lock'}">
                ${owned ? '✦ 本局已持有' : isFreeUnlocked ? `✦ 免素材 · ${w.cost}C` : (!forgeOk ? '需奧術鍛台' : affordable ? `可鍛造 · ${w.cost}C` : `${w.cost}C`)}
              </span>
              <div class="val-item-name" style="${isFreeUnlocked ? `color:${rCol}` : ''}">${w.name}</div>
            </div>
          </div>
        `;
      };

      const renderSpec = () => {
        const isFreeUnlocked = selRcp.type === 'weapon' && unlockedSet.has(selRcp.weaponId);
        const affordable = isFreeUnlocked || hasResources(g.sharedResources, selRcp.cost);
        const forgeOk = isFreeUnlocked || !selRcp.requiresForge || nearForge;
        if (selRcp.type === 'consumable') {
          return `
            <div class="val-spec-showcase">${ico(selRcp.icon || 'gdg_large_hp', 'xl')}</div>
            <h3 class="val-spec-name">${selRcp.name}</h3>
            <div class="val-spec-sub">戰地即用補給</div>
            <div class="val-spec-rule"></div>
            ${this._formatMatChips(selRcp.cost, g.sharedResources)}
            <div style="font-size:12.5px;margin-top:8px;">${selRcp.desc}</div>
            <div class="val-spec-actions">
              <button class="rpg-btn ${affordable ? 'gold' : ''}" data-do-craft="${selRcp.id}">立即合成並使用</button>
            </div>
          `;
        }
        const w = WEAPON_MAP[selRcp.weaponId];
        const owned = p.loadout.mainWeapons.includes(w.id) || p.loadout.offhands.includes(w.id) || p.backpack.weapons.includes(w.id);
        const rows = this._formatWeaponSpecRows(w);
        return `
          <div class="val-spec-showcase"><img class="wpn-hd-showcase" src="${getWeaponShowcaseUrl(w)}" alt="${w.name}" /></div>
          <h3 class="val-spec-name" style="color:${w.nameColor || RARITY[w.rarity].color}">${w.name}</h3>
          <div class="val-spec-sub">${w.en} · ${RARITY[w.rarity].name}</div>
          <div class="val-spec-rule"></div>
          ${isFreeUnlocked
            ? `<div class="pill cost" style="margin-bottom:6px;display:inline-flex;">✦ 已永久解鎖 · 免素材 0 資源直接重鑄</div>`
            : this._formatMatChips(selRcp.cost, g.sharedResources)}
          <div class="val-spec-table">
            ${rows.map(([k, v]) => `<div class="val-spec-row"><span>${k}</span><b>${v}</b></div>`).join('')}
          </div>
          <div class="val-spec-actions">
            ${owned
              ? `<button class="rpg-btn gold" disabled>✦ 已收錄於當前流派或行囊</button>`
              : `<button class="rpg-btn ${(affordable && forgeOk) ? 'gold' : ''}" data-do-craft="${selRcp.id}">
                  ${isFreeUnlocked ? '✦ 免素材重鑄此武器 (0 消耗)' : !forgeOk ? '需靠近奧術鍛造台 [B]' : (affordable ? '鍛造並登錄永久帶出' : '素材或魔晶不足')}
                 </button>`}
          </div>
          <div class="val-spec-abilities">
            ${getWeaponAbilityList(w).map(a => `<div class="val-spec-ab"><span class="ab-trig">【${a.trigger}】${a.name}</span><div>${a.desc}</div></div>`).join('')}
          </div>
        `;
      };

      this.elPanelContent.innerHTML = `
        <div class="modal-head">
          <h3>
            ${ico('bld_forge', 'md')} [C] 奧術魔晶鍛造工坊
            ${nearForge
              ? `<span class="pill cost">✓ 已連接奧術鍛造台</span>`
              : `<span class="pill warn">未靠近鍛台（已解鎖武器隨時免素材重鑄）</span>`}
          </h3>
          <button class="diamond-close-btn" id="btn-close-panel" title="關閉 [Esc]"><span>✕</span></button>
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
    const swPerks = this.elPanelContent.querySelector('#btn-switch-to-perks');
    if (swPerks) swPerks.onclick = () => {
      this.activeInRunPanel = 'perks';
      this._renderInRunPerksPanel();
    };
      this.elPanelContent.querySelectorAll('[data-rcp-insp]').forEach(el => el.onclick = () => {
        this.inspectedCraftId = el.dataset.rcpInsp;
        this._renderCraftPanel();
      });
      const doCraft = (id) => {
        const rcp = allRecipes.find(r => r.id === id);
        if (!rcp) return;
        const res = executeCraftingRecipe(rcp, p, g);
        this.showToast(res.msg);
        this._renderCraftPanel();
      };
      this.elPanelContent.querySelectorAll('[data-rcp-dbl]').forEach(el => el.ondblclick = () => doCraft(el.dataset.rcpDbl));
      this.elPanelContent.querySelectorAll('[data-do-craft]').forEach(btn => btn.onclick = () => doCraft(btn.dataset.doCraft));
    });
  }

  // ===================== IN-RUN [Tab] FULL BUILD OVERVIEW & BACKPACK =====================
  _renderBackpackPanel() {
    this._withPreservedScroll(() => {
      const g = this.game;
      const p = g.localPlayer;
      g.syncTacticalToLoadout(p);
      const lo = p.loadout;
      const bp = p.backpack;
      const st = p.computed;
      const costUsed = computeLoadoutCost(lo);
      const runMaxCost = this._getInRunMaxCost(p);
      const costPct = Math.min(100, (costUsed / runMaxCost) * 100);
      const defRed = computeDefenseReductionPct(st.def).toFixed(1);

      const mainCards = [0, 1, 2].map(idx => {
        const wId = lo.mainWeapons[idx];
        if (wId && WEAPON_MAP[wId]) {
          const w = WEAPON_MAP[wId];
          const rCol = w.nameColor || RARITY[w.rarity].color;
          return `
            <div class="ov-slot-card ${p.activeMainIdx === idx ? 'target' : ''}" style="border-color:${rCol}" data-bp-sel-main="${idx}" title="${w.name}">
              <span class="sk">${idx + 1}</span><span class="sc">${w.cost}C</span>
              ${ico(w.sprite, 'md')}
              <div class="sname" style="color:${rCol}">${w.name}</div>
              <button class="srm" data-bp-unmain="${idx}">✕</button>
            </div>
          `;
        }
        if (idx === 0 && lo.mainWeapons.length === 0) {
          return `<div class="ov-slot-card" title="徒手拳擊 (3.0 DMG · 0C)"><span class="sk">1</span><span class="sc">0C</span>${ico('wpn_fist', 'md')}<div class="sname" style="color:var(--rpg-gold-bright)">徒手拳擊</div></div>`;
        }
        return `<div class="ov-slot-card empty"><span class="sk">${idx + 1}</span>${ico('cat_weapon', 'xs')}<div class="sname muted">空主手</div></div>`;
      }).join('');

      const offCards = [0, 1].map(idx => {
        const oId = lo.offhands[idx];
        if (oId && WEAPON_MAP[oId]) {
          const w = WEAPON_MAP[oId];
          const rCol = w.nameColor || RARITY[w.rarity].color;
          return `
            <div class="ov-slot-card ${p.activeOffhandIdx === idx ? 'target' : ''}" style="border-color:${rCol}" data-bp-sel-off="${idx}" title="${w.name}">
              <span class="sk">X${idx + 1}</span><span class="sc">${w.cost}C</span>
              ${ico(w.sprite, 'md')}
              <div class="sname" style="color:${rCol}">${w.name}</div>
              <button class="srm" data-bp-unoff="${idx}">✕</button>
            </div>
          `;
        }
        return `<div class="ov-slot-card empty"><span class="sk">X${idx + 1}</span>${ico('cat_shield', 'xs')}<div class="sname muted">空副手</div></div>`;
      }).join('');

      const tacCards = [0, 1, 2].map(idx => {
        const slot = p.tacticalSlots[idx];
        const isTarget = this.selectedTacSlot === idx;
        if (slot && slot.kind === 'gadget' && GADGET_MAP[slot.id]) {
          const gd = GADGET_MAP[slot.id];
          return `
            <div class="ov-slot-card ${isTarget ? 'target' : ''}" data-bp-tac-target="${idx}" title="${gd.name}">
              <span class="sk">${idx + 4}</span><span class="sc">x${slot.charges}</span>
              ${ico(gd.icon, 'md')}
              <div class="sname">${gd.name}</div>
              <button class="srm" data-bp-untac="${idx}">✕</button>
            </div>
          `;
        }
        if (slot && slot.kind === 'spell' && SPELL_MAP[slot.id]) {
          const sp = SPELL_MAP[slot.id];
          return `
            <div class="ov-slot-card ${isTarget ? 'target' : ''}" style="border-color:${sp.color}" data-bp-tac-target="${idx}" title="${sp.name}">
              <span class="sk">${idx + 4}</span><span class="sc">${sp.cost}C</span>
              ${ico(sp.icon, 'md')}
              <div class="sname" style="color:${sp.color}">${sp.name}</div>
              <button class="srm" data-bp-untac="${idx}">✕</button>
            </div>
          `;
        }
        return `<div class="ov-slot-card empty ${isTarget ? 'target' : ''}" data-bp-tac-target="${idx}"><span class="sk">${idx + 4}</span>${ico('cat_gadget', 'xs')}<div class="sname muted">空戰術槽</div></div>`;
      }).join('');

      const abItem = lo.abilityItems[0] ? ABILITY_ITEM_MAP[lo.abilityItems[0]] : null;
      const abCard = abItem
        ? `<div class="ov-slot-card" style="border-color:${abItem.color}"><span class="sk">能</span><span class="sc">${abItem.cost}C</span>${ico(abItem.icon, 'md')}<div class="sname">${abItem.name}</div><button class="srm" data-bp-unab="0">✕</button></div>`
        : `<div class="ov-slot-card empty"><span class="sk">能</span>${ico('cat_ability', 'xs')}<div class="sname muted">無能力物</div></div>`;

      const sigItem = lo.signature ? SIGNATURE_MAP[lo.signature] : null;
      const sigCard = sigItem
        ? `<div class="ov-slot-card" style="border-color:#f7d983"><span class="sk">招</span><span class="sc">0C</span>${ico(sigItem.icon, 'md')}<div class="sname" style="color:#f7d983">${sigItem.name.split(' ')[0]}</div><button class="srm" data-bp-unsig="1">✕</button></div>`
        : `<div class="ov-slot-card empty"><span class="sk">招</span>${ico('cat_signature', 'xs')}<div class="sname muted">招牌遺物</div></div>`;

      const colWpn = bp.weapons.map((id, idx) => ({ kind: 'weapon', idx, item: WEAPON_MAP[id] })).filter(x => x.item);
      const colTac = [
        ...(bp.gadgets || []).map((gObj, idx) => ({ kind: 'gadget', idx, gObj, item: GADGET_MAP[gObj.id] })).filter(x => x.item),
        ...bp.spells.map((id, idx) => ({ kind: 'spell', idx, item: SPELL_MAP[id] })).filter(x => x.item)
      ];
      const colAb = [
        ...bp.abilityItems.map((id, idx) => ({ kind: 'ab', idx, item: ABILITY_ITEM_MAP[id] })).filter(x => x.item),
        ...bp.signatures.map((id, idx) => ({ kind: 'sig', idx, item: SIGNATURE_MAP[id] })).filter(x => x.item)
      ];
      const allEntries = [...colWpn, ...colTac, ...colAb];

      let selEntry = null;
      if (this.inspectedBp?.kind === 'equipped_weapon' && WEAPON_MAP[this.inspectedBp.weaponId]) {
        selEntry = { kind: 'equipped_weapon', item: WEAPON_MAP[this.inspectedBp.weaponId] };
      } else {
        if (!this.inspectedBp || !allEntries.some(e => e.kind === this.inspectedBp.kind && e.idx === this.inspectedBp.idx)) {
          if (allEntries[0]) {
            this.inspectedBp = { kind: allEntries[0].kind, idx: allEntries[0].idx };
          } else if (lo.mainWeapons[p.activeMainIdx] && WEAPON_MAP[lo.mainWeapons[p.activeMainIdx]]) {
            this.inspectedBp = { kind: 'equipped_weapon', weaponId: lo.mainWeapons[p.activeMainIdx] };
          } else {
            this.inspectedBp = null;
          }
        }
        selEntry = this.inspectedBp?.kind === 'equipped_weapon'
          ? { kind: 'equipped_weapon', item: WEAPON_MAP[this.inspectedBp.weaponId] }
          : (allEntries.find(e => e.kind === this.inspectedBp?.kind && e.idx === this.inspectedBp?.idx) || null);
      }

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
                <span class="val-status own">行囊 · ${w.cost}C</span>
                <div class="val-item-name">${w.name}</div>
              </div>
            </div>
          `;
        }
        const it = entry.item;
        const tag = entry.kind === 'gadget' ? `x${entry.gObj.charges}` : `${it.cost || 0}C`;
        return `
          <div class="bp-sq-tile ${isSel ? 'active-sel' : ''}" data-bp-insp="${entry.kind}:${entry.idx}" data-bp-dbl="${entry.kind}:${entry.idx}" title="${it.name}">
            <span class="val-tile-rarity" style="background:${it.color || '#e2b857'}"></span>
            <span class="bp-sq-tag">${tag}</span>
            ${ico(it.icon, 'md')}
            <div class="bp-sq-name">${it.name}</div>
          </div>
        `;
      };

      this.elPanelContent.innerHTML = `
        <div class="modal-head">
          <h3>
            ${ico('cat_weapon', 'md')} [Tab] 戰場流派總覽與無盡行囊
            <span class="pill">HP ${Math.ceil(p.hp)}/${p.maxHp} · DEF ${Math.round(st.def)} (${defRed}%) · STR ${Math.round(st.meleeStr)}/${Math.round(st.bowStr)}/${Math.round(st.wandStr)}</span>
          </h3>
          <div style="display:flex;gap:10px;align-items:center;">
            <button class="rpg-btn gold" id="btn-switch-to-perks">${ico('cat_perk', 'xs')} [K] 已解鎖天賦頁 ▸</button>
            <button class="diamond-close-btn" id="btn-close-panel" title="關閉 [Esc]"><span>✕</span></button>
          </div>
        </div>

        <section class="build-overview-banner">
          <div class="build-ov-header">
            <div class="build-ov-title">${ico('cat_weapon', 'sm')} <span>當前啟用流派裝備</span></div>
            <div class="cost-gauge-wrap">
              ${ico('ico_cost', 'xs')}
              <b style="color:var(--rpg-gold-bright)">負重 Cost: ${costUsed} / ${runMaxCost}</b>
              <div class="cost-gauge-bar"><div class="cost-gauge-fill" style="width:${costPct}%"></div></div>
            </div>
          </div>
          <div class="build-ov-deck">
            <div class="ov-group"><div class="ov-group-lbl"><span>主手武器</span></div><div class="ov-slots-row">${mainCards}</div></div>
            <button class="ov-swap-btn" id="btn-bp-swap-hands" title="互換主副手 [V]">⇄<small>[V]</small></button>
            <div class="ov-group"><div class="ov-group-lbl"><span>副手</span></div><div class="ov-slots-row">${offCards}</div></div>
            <div class="ov-group"><div class="ov-group-lbl"><span>戰術法術/道具 (目標槽:${this.selectedTacSlot + 4})</span></div><div class="ov-slots-row">${tacCards}</div></div>
            <div class="ov-group"><div class="ov-group-lbl"><span>唯一能力 &amp; 招牌</span></div><div class="ov-slots-row">${abCard}${sigCard}</div></div>
          </div>
          <div class="ov-perks-row">
            <span style="font-size:11.5px;font-weight:800;color:var(--rpg-gold);">${ico('cat_perk', 'xs')} 啟用天賦 (${lo.perks.length}):</span>
            ${lo.perks.map((id, i) => {
              const pk = PERK_MAP[id];
              return `<span class="ov-perk-pill" style="border-color:${pk?.color}99" title="${pk?.desc}">
                ${ico(pk?.icon || 'cat_perk', 'xs')}
                <span style="color:${pk?.color}">${pk?.name}</span>
                <small style="color:var(--rpg-gold-bright)">${pk?.cost}C</small>
                <button class="p-rm" data-bp-unperk="${i}">✕</button>
              </span>`;
            }).join('') || '<span class="muted">無</span>'}
          </div>
        </section>

        <div class="val-buy-screen modal-mode">
          <div class="val-columns-board">
            ${[
              ['行囊武器與盾牌', colWpn, false],
              ['戰術道具與法術 [槽 4·5·6]', colTac, true],
              ['唯一能力物與招牌遺物', colAb, true]
            ].map(([title, list, useSq]) => `
              <div class="val-cat-col">
                <div class="val-cat-hdr">${title}</div>
                <div class="${useSq ? 'bp-square-grid' : 'val-cat-stack'}">
                  ${list.length > 0 ? list.map(renderBpTile).join('') : '<div class="muted" style="text-align:center;padding:12px;">空</div>'}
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
      return `<div class="muted" style="text-align:center;padding:24px;">點選行囊或上方已裝備的武器即可檢視數值與完整武器技能（卸下全部主手武器時自動啟用 0 Cost 徒手拳擊；已解鎖武器可按 [C] 免素材重鑄）</div>`;
    }
    if (entry.kind === 'weapon' || entry.kind === 'equipped_weapon') {
      const w = entry.item;
      const rows = this._formatWeaponSpecRows(w);
      const abList = getWeaponAbilityList(w);
      return `
        <div class="val-spec-showcase"><img class="wpn-hd-showcase" src="${getWeaponShowcaseUrl(w, this.game?.localPlayer?.bladedShieldElement || 'fire')}" alt="${w.name}" /></div>
        <h3 class="val-spec-name" style="color:${w.nameColor || RARITY[w.rarity].color}">${w.name}</h3>
        <div class="val-spec-sub">${w.en} · ${RARITY[w.rarity].name} · ${w.cost} Cost</div>
        <div class="val-spec-rule"></div>
        <div class="val-spec-table">${rows.map(([k, v]) => `<div class="val-spec-row"><span>${k}</span><b>${v}</b></div>`).join('')}</div>
        ${entry.kind === 'weapon' ? `
          <div class="val-spec-actions">
            <button class="rpg-btn gold" data-bp-eqmain="${entry.idx}">裝備至主手</button>
            ${w.offhandCapable ? `<button class="rpg-btn" data-bp-eqoff="${entry.idx}">裝備至副手</button>` : ''}
          </div>
        ` : `<div class="pill cost" style="margin:8px 0;display:inline-flex;">✦ 當前已裝備於流派</div>`}
        ${w.lore ? `<div class="muted" style="font-style:italic;margin:6px 0 4px;">「${w.lore}」</div>` : ''}
        <div class="val-spec-abilities">
          ${abList.length > 0
            ? abList.map(a => `<div class="val-spec-ab"><span class="ab-trig">【${a.trigger}】${a.name}</span><div>${a.desc}</div></div>`).join('')
            : '<div class="muted">無額外特殊技能</div>'}
        </div>
      `;
    }
    const it = entry.item;
    let btns = '';
    if (entry.kind === 'gadget' || entry.kind === 'spell') {
      btns = [0, 1, 2].map(slotIdx => `
        <button class="rpg-btn ${this.selectedTacSlot === slotIdx ? 'gold' : ''}" data-bp-swap-tac="${entry.kind}:${entry.idx}:${slotIdx}">
          裝入戰術槽 [${slotIdx + 4}]
        </button>
      `).join('');
    } else if (entry.kind === 'ab') {
      btns = `<button class="rpg-btn gold" data-bp-eqab="${entry.idx}">替換唯一能力槽</button>`;
    } else if (entry.kind === 'sig') {
      btns = `<button class="rpg-btn gold" data-bp-eqsig="${entry.idx}">裝備招牌遺物</button>`;
    } else if (entry.kind === 'perk') {
      btns = `<button class="rpg-btn gold" data-bp-eqperk="${entry.idx}">掛載天賦 Perk</button>`;
    }
    return `
      <div class="val-spec-showcase">${ico(it.icon, 'xl')}</div>
      <h3 class="val-spec-name" style="color:${it.color || 'var(--rpg-gold-bright)'}">${it.name}</h3>
      <div class="val-spec-sub">負重 ${it.cost || 0} Cost</div>
      <div class="val-spec-rule"></div>
      <div style="font-size:12.5px;line-height:1.5;">${it.desc}</div>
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
    const swPerks = this.elPanelContent.querySelector('#btn-switch-to-perks');
    if (swPerks) swPerks.onclick = () => {
      this.activeInRunPanel = 'perks';
      this._renderInRunPerksPanel();
    };
    this.elPanelContent.querySelector('#btn-bp-swap-hands').onclick = () => {
      g.quickSwapMainAndOffhand(p);
      refresh();
    };

    this.elPanelContent.querySelectorAll('[data-bp-sel-main]').forEach(el => el.onclick = (e) => {
      if (e.target.closest('button')) return;
      p.activeMainIdx = Number(el.dataset.bpSelMain);
      const wId = lo.mainWeapons[p.activeMainIdx];
      if (wId) this.inspectedBp = { kind: 'equipped_weapon', weaponId: wId };
      refresh();
    });
    this.elPanelContent.querySelectorAll('[data-bp-sel-off]').forEach(el => el.onclick = (e) => {
      if (e.target.closest('button')) return;
      p.activeOffhandIdx = Number(el.dataset.bpSelOff);
      const oId = lo.offhands[p.activeOffhandIdx];
      if (oId) this.inspectedBp = { kind: 'equipped_weapon', weaponId: oId };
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

    const runMaxCost = this._getInRunMaxCost(p);

    const equipTacIntoSlot = (kind, bpIdx, slotIdx) => {
      const existing = p.tacticalSlots[slotIdx];
      const freedCost = existing?.kind === 'spell' ? (SPELL_MAP[existing.id]?.cost || 0) : 0;
      if (kind === 'spell') {
        const sId = bp.spells[bpIdx];
        const sp = SPELL_MAP[sId];
        if (!sp) return;
        if (computeLoadoutCost(lo) - freedCost + sp.cost > runMaxCost) {
          return this.showToast(`超出負重上限 ${runMaxCost} Cost！`);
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
        if (computeLoadoutCost(lo) - oldCost + w.cost > runMaxCost) return this.showToast(`超出負重上限 ${runMaxCost} Cost！`);
        lo.mainWeapons[curIdx] = w.id;
        bp.weapons.splice(idx, 1, oldId);
      } else {
        if (!canFitInCost(lo, w.cost, runMaxCost)) return this.showToast(`超出負重上限 ${runMaxCost} Cost！`);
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
        if (computeLoadoutCost(lo) - oldCost + w.cost > runMaxCost) return this.showToast(`超出負重上限 ${runMaxCost} Cost！`);
        lo.offhands[curIdx] = w.id;
        bp.weapons.splice(idx, 1, oldId);
      } else {
        if (!canFitInCost(lo, w.cost, runMaxCost)) return this.showToast(`超出負重上限 ${runMaxCost} Cost！`);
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
      if (computeLoadoutCost(lo) - oldCost + ab.cost > runMaxCost) return this.showToast(`超出負重上限 ${runMaxCost} Cost！`);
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
      if (!canFitInCost(lo, pk.cost, runMaxCost)) return this.showToast(`超出負重上限 ${runMaxCost} Cost！`);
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

  // ===================== IN-RUN [K] SEPARATE UNLOCKED PERKS PAGE =====================
  _renderInRunPerksPanel() {
    this._withPreservedScroll(() => {
      const g = this.game;
      const p = g.localPlayer;
      g.syncTacticalToLoadout(p);
      const lo = p.loadout;
      const bp = p.backpack;
      const costUsed = computeLoadoutCost(lo);
      const runMaxCost = this._getInRunMaxCost(p);
      const costPct = Math.min(100, (costUsed / runMaxCost) * 100);

      // Union of ALL permanently unlocked Meta Perks + any Perks obtained/equipped in this run!
      const availSet = new Set([
        ...(this.meta.unlockedPerks || []),
        ...(lo.perks || []),
        ...(bp.perks || [])
      ]);
      const unlockedPerksList = PERKS.filter(pk => availSet.has(pk.id));

      if (!this.inspectedInRunPerkId || !availSet.has(this.inspectedInRunPerkId)) {
        this.inspectedInRunPerkId = unlockedPerksList[0]?.id || null;
      }
      const selPerk = this.inspectedInRunPerkId ? PERK_MAP[this.inspectedInRunPerkId] : null;

      const cols = [
        { title: '防禦與生存', items: unlockedPerksList.filter(pk => pk.id.startsWith('shield_') || ['vampire_1', 'vampire_2', 'vampire_3', 'unyielding_heart', 'coward', 'guardian', 'shelter', 'tank', 'defender', 'aether_substance'].includes(pk.id)) },
        { title: '兵種與攻速', items: unlockedPerksList.filter(pk => pk.id.startsWith('warrior_') || pk.id.startsWith('shooter_') || pk.id.startsWith('mage_') || pk.id.startsWith('quick_aim_') || pk.id.startsWith('ranger_') || ['berserker', 'vikings', 'wanderer', 'cast_off', 'resistor'].includes(pk.id)) },
        { title: '元素與輔助', items: unlockedPerksList.filter(pk => pk.id.startsWith('magic_string_') || pk.id.startsWith('totem_of_hope_') || pk.id.startsWith('wave_sense_') || ['awakened', 'book_of_wisdom', 'pearl_of_abyss'].includes(pk.id)) }
      ];
      // Catch any remaining unlocked perks not matched above
      const shownIds = new Set(cols.flatMap(c => c.items.map(x => x.id)));
      const rest = unlockedPerksList.filter(pk => !shownIds.has(pk.id));
      if (rest.length > 0) cols.push({ title: '其他已解鎖天賦', items: rest });

      const renderPerkTile = (pk) => {
        const eq = lo.perks.includes(pk.id);
        const sel = selPerk?.id === pk.id;
        return `
          <div class="val-tile ${eq ? 'equipped' : 'owned'} ${sel ? 'active-sel' : ''}"
               data-irp-insp="${pk.id}" data-irp-toggle="${pk.id}">
            <span class="val-tile-rarity" style="background:${pk.color || '#e2b857'}"></span>
            <div class="val-tile-art">${ico(pk.icon || 'cat_perk', 'lg')}</div>
            <div class="val-tile-foot">
              <span class="val-status ${eq ? 'eq' : 'own'}">${eq ? '✦ 啟用中' : '可裝備'} · ${pk.cost}C</span>
              <div class="val-item-name" style="color:${pk.color || 'var(--rpg-ivory)'}">${pk.name}</div>
            </div>
          </div>
        `;
      };

      const renderSpec = () => {
        if (!selPerk) {
          return `<div class="muted" style="text-align:center;padding:28px;">尚未解鎖任何天賦！可於戰前「王國金幣商會」購買永久天賦，或透過升級三選一獲得當局天賦。</div>`;
        }
        const eq = lo.perks.includes(selPerk.id);
        return `
          <div class="val-spec-showcase">${ico(selPerk.icon || 'cat_perk', 'xl')}</div>
          <h3 class="val-spec-name" style="color:${selPerk.color || 'var(--rpg-gold-bright)'}">${selPerk.name}</h3>
          <div class="val-spec-sub">已解鎖天賦 Perk · 負重 ${selPerk.cost} Cost</div>
          <div class="val-spec-rule"></div>
          <div style="font-size:13px;line-height:1.55;margin-bottom:10px;">${selPerk.desc}</div>
          <div class="val-spec-actions">
            <button class="rpg-btn ${eq ? 'crimson' : 'gold'}" data-irp-act="${selPerk.id}">
              ${eq ? '✕ 卸下此天賦' : `✦ 裝備此天賦 (+${selPerk.cost} Cost)`}
            </button>
          </div>
        `;
      };

      this.elPanelContent.innerHTML = `
        <div class="modal-head">
          <h3>
            ${ico('cat_perk', 'md')} [K] 已解鎖天賦秘典 (共 ${unlockedPerksList.length} 項可用)
            <span class="pill cost">負重 ${costUsed} / ${runMaxCost} Cost</span>
          </h3>
          <div style="display:flex;gap:10px;align-items:center;">
            <button class="rpg-btn" id="btn-switch-to-bp">${ico('cat_weapon', 'xs')} [Tab] 返回行囊與裝備</button>
            <button class="diamond-close-btn" id="btn-close-panel" title="關閉 [Esc]"><span>✕</span></button>
          </div>
        </div>

        <section class="build-overview-banner" style="padding:9px 14px;">
          <div class="build-ov-header" style="margin-bottom:6px;">
            <div class="build-ov-title">${ico('cat_perk', 'sm')} <span>當前已啟用天賦 (${lo.perks.length})</span></div>
            <div class="cost-gauge-wrap">
              ${ico('ico_cost', 'xs')}
              <b style="color:var(--rpg-gold-bright)">負重 Cost: ${costUsed} / ${runMaxCost}</b>
              <div class="cost-gauge-bar"><div class="cost-gauge-fill" style="width:${costPct}%"></div></div>
            </div>
          </div>
          <div class="ov-perks-row" style="border-top:none;padding-top:2px;">
            ${lo.perks.map((id, i) => {
              const pk = PERK_MAP[id];
              return `<span class="ov-perk-pill" style="border-color:${pk?.color}99" data-irp-insp="${id}" title="${pk?.desc}">
                ${ico(pk?.icon || 'cat_perk', 'xs')}
                <span style="color:${pk?.color}">${pk?.name}</span>
                <small style="color:var(--rpg-gold-bright)">${pk?.cost}C</small>
                <button class="p-rm" data-irp-rm="${id}">✕</button>
              </span>`;
            }).join('') || '<span class="muted">尚未啟用任何天賦（雙擊下方任意已解鎖天賦即可立即裝備）</span>'}
          </div>
        </section>

        <div class="val-buy-screen modal-mode">
          <div class="val-columns-board">
            ${cols.map(c => `
              <div class="val-cat-col">
                <div class="val-cat-hdr">${c.title} (${c.items.length})</div>
                <div class="val-cat-stack">
                  ${c.items.length > 0 ? c.items.map(renderPerkTile).join('') : '<div class="muted" style="text-align:center;padding:12px;">尚無已解鎖項目</div>'}
                </div>
              </div>
            `).join('')}
          </div>
          <aside class="val-spec-col">${renderSpec()}</aside>
        </div>
      `;

      const togglePerkInRun = (perkId) => {
        const pk = PERK_MAP[perkId];
        if (!pk) return;
        const eqIdx = lo.perks.indexOf(perkId);
        if (eqIdx !== -1) {
          lo.perks.splice(eqIdx, 1);
          if (!bp.perks.includes(perkId)) bp.perks.push(perkId);
        } else {
          if (!canFitInCost(lo, pk.cost, runMaxCost)) {
            this.showToast(`超出負重上限 ${runMaxCost} Cost！`);
            return;
          }
          lo.perks.push(perkId);
          bp.perks = bp.perks.filter(x => x !== perkId);
        }
        g.recomputePlayer(p);
        this._renderInRunPerksPanel();
      };

      this.elPanelContent.querySelector('#btn-close-panel').onclick = () => this.closeAllPanels();
      this.elPanelContent.querySelector('#btn-switch-to-bp').onclick = () => {
        this.activeInRunPanel = 'backpack';
        this._renderBackpackPanel();
      };
      this.elPanelContent.querySelectorAll('[data-irp-insp]').forEach(el => el.onclick = (e) => {
        if (e.target.closest('button')) return;
        this.inspectedInRunPerkId = el.dataset.irpInsp;
        this._renderInRunPerksPanel();
      });
      this.elPanelContent.querySelectorAll('[data-irp-toggle]').forEach(el => el.ondblclick = () => {
        togglePerkInRun(el.dataset.irpToggle);
      });
      this.elPanelContent.querySelectorAll('[data-irp-act]').forEach(btn => btn.onclick = () => {
        togglePerkInRun(btn.dataset.irpAct);
      });
      this.elPanelContent.querySelectorAll('[data-irp-rm]').forEach(btn => btn.onclick = (e) => {
        e.stopPropagation();
        togglePerkInRun(btn.dataset.irpRm);
      });
    });
  }

  // ===================== LEVEL-UP 3-CHOICE MODAL & SETTLEMENT =====================
  showLevelUpModal(cards, newLevel) {
    this.elLevelModal.classList.remove('hidden');
    this.elLevelModal.innerHTML = `
      <div class="modal-box">
        <h2 style="margin:0 0 2px;font-family:var(--font-display);letter-spacing:1.2px;color:var(--rpg-gold-bright);">◇ Lv.${newLevel} 諸神賜福抉擇 ◇</h2>
        <div class="ornate-divider"></div>
        <p class="muted" style="margin:0;">選擇一項戰場強化（獲得之道具將自動裝入戰術槽 4·5·6，滿格則收入 [Tab] 行囊）</p>
        <div class="choice-row">
          ${cards.map((c, idx) => `
            <div class="choice-card" data-pick-card="${idx}">
              ${ico(c.icon || 'cat_perk', 'xl')}
              <h3 style="color:${c.color};margin:4px 0 0;">${c.title}</h3>
              <span class="pill" style="border-color:${c.color}">${c.badge}</span>
              <p class="muted" style="color:var(--rpg-ivory);margin:4px 0;">${c.desc}</p>
              <button class="rpg-btn gold">領受賜福</button>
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
        <h2 style="margin:0 0 2px;font-family:var(--font-display);letter-spacing:1.4px;color:${summary.victory ? 'var(--rpg-gold-bright)' : '#8cd8f5'};">
          ${summary.victory ? '◇ 凱旋通關 · 諸神榮耀 ◇' : '◇ 戰役撤離結算 ◇'}
        </h2>
        <div class="ornate-divider"></div>
        <p>${summary.summaryReason}</p>
        <div class="settle-stats">
          <div>征戰時間: <b>${mins}:${secs}</b></div>
          <div>討伐魔物: <b>${summary.kills}</b> (首領: <b>${summary.bossKills}</b>)</div>
          <div>獲得金幣: <b style="color:var(--rpg-gold-bright)">+${summary.goldEarned}</b></div>
          <div>局外歷練: <b style="color:#8cd8f5">+${summary.xpEarned} XP (Lv.${this.meta.metaLevel})</b></div>
        </div>
        <div class="build-overview-banner" style="text-align:left; margin:12px 0;">
          <div><strong>◆ 本局永久帶出兵裝:</strong>
            ${summary.newlyExtractedNames.length > 0 ? summary.newlyExtractedNames.join('、') : '<span class="muted">無新鍛造未解鎖武器</span>'}
          </div>
          <div style="margin-top:6px;"><strong>✦ 首領神兵共鳴紀錄:</strong>
            ${summary.resonanceLog.length > 0
              ? summary.resonanceLog.map(r => r.status === 'overflow_gold'
                  ? `<div>• ${r.weaponName}: 滿共鳴轉化 → +${r.goldBonus} 金幣</div>`
                  : `<div>• ${r.weaponName}: 共鳴 ${r.current}/${r.cap} ${r.status === 'unlocked_now' ? '【永久解鎖！】' : ''}</div>`
                ).join('')
              : '<span class="muted">無</span>'}
          </div>
        </div>
        <button class="rpg-start-btn" id="btn-back-to-hub">返回整備大廳</button>
      </div>
    `;
    this.elSettlementModal.querySelector('#btn-back-to-hub').onclick = () => {
      this.elSettlementModal.classList.add('hidden');
      this.elHud.classList.add('hidden');
      this.elHub.classList.remove('hidden');
      this.renderMetaHub();
    };
  }

  showUltimateCutIn(ult, casterName = '英雄') {
    const el = document.getElementById('ult-cutin-banner');
    if (!el || !ult) return;
    clearTimeout(this._cutInTimer);
    el.style.setProperty('--cutin-col', ult.color || '#f7d983');
    el.innerHTML = `
      <div class="ult-cutin-inner">
        <div class="ult-cutin-art">
          <img src="${ult.portrait}" alt="${ult.heroTitle || ult.name}" />
        </div>
        <div class="ult-cutin-text">
          <div class="ult-cutin-caster">${casterName} · ${ult.heroTitle || ult.heroEn || 'ULTIMATE'}</div>
          <div class="ult-cutin-name">【${ult.name}】</div>
          ${ult.heroQuote ? `<div class="ult-cutin-quote">${ult.heroQuote}</div>` : ''}
        </div>
      </div>
    `;
    el.classList.remove('hidden');
    // Restart CSS keyframe animation cleanly
    el.style.animation = 'none';
    void el.offsetWidth;
    el.style.animation = '';
    this._cutInTimer = setTimeout(() => {
      el.classList.add('hidden');
    }, 1780);
  }

  // ===================== LIVE 15HZ HUD UPDATER =====================
  updateHud(game) {
    const p = game.localPlayer;
    if (!p || !p.computed) return;
    const st = p.computed;
    const ult = ULTIMATE_MAP[p.ultimateId] || ULTIMATE_MAP.ult_rampage;

    // Update Hero Portrait Avatar beside HUD Bars (pulses gold when [Q] Ultimate is ready!)
    const heroPortEl = document.getElementById('hud-hero-portrait');
    if (heroPortEl) {
      const ultReady = (p.ultEnergy || 0) >= ult.chargeCost;
      if (this._lastHudHeroUltId !== ult.id) {
        this._lastHudHeroUltId = ult.id;
        heroPortEl.style.borderColor = ult.color || '#e2b857';
        heroPortEl.innerHTML = `
          <img src="${ult.portrait}" alt="${ult.heroTitle || ult.name}" />
          <div class="hud-hero-qtag">[Q] ${ult.name.split(' ')[0]}</div>
        `;
      }
      heroPortEl.classList.toggle('ult-ready', ultReady);
    }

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

    const badges = [];
    if (p.combatTimer > 0) {
      badges.push(`<span class="eff-badge warn">${ico('eff_sword', 'xs')}${p.combatTimer.toFixed(1)}s</span>`);
    } else {
      badges.push(`<span class="eff-badge ok">${ico('cat_healing', 'xs')}回復中</span>`);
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
        <div class="squad-card ${tp.downed ? 'downed' : ''}" data-ping-player="${tp.id}" title="點擊發送方向箭頭標記「${tp.name}」">
          ${ico(`player_${(tp.colorIdx || 0) % 5}_0`, 'xs')}
          <span style="color:${col};font-weight:800;max-width:86px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${tp.name}</span>
          <div class="squad-hp-bg"><div class="squad-hp-fill" style="width:${hpR}%;background:${tp.downed ? '#d9534f' : col}"></div></div>
          <span style="font-family:monospace;color:var(--rpg-ivory);">${distM}m</span>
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
    const timerTxt = `${m}:${s} / 25:00`;
    if (timerTxt !== this._lastTimerTxt) {
      document.getElementById('hud-timer').textContent = timerTxt;
      this._lastTimerTxt = timerTxt;
    }
    const pingBadge = game.net?.connected && game.net?.mode === 'ws' && game.net?.rttMs != null
      ? `<span style="color:${game.net.rttMs < 80 ? '#68d391' : game.net.rttMs < 160 ? '#f6e05e' : '#fc8181'};font-family:monospace;">● ${game.net.rttMs}ms</span>`
      : '';
    const biomeHtml =
      `<span>${game.world.getBiomeNameAtPx(p.x, p.y)}</span><span>${ico('eff_sword', 'xs')} ${game.runKills}</span><span>${ico('ico_gold', 'xs')} ${game.runGoldEarned}</span>${pingBadge}`;
    if (biomeHtml !== this._lastBiomeHtml) {
      document.getElementById('hud-biome').innerHTML = biomeHtml;
      this._lastBiomeHtml = biomeHtml;
    }

    // Dramatic Top-Center Boss Health Bar (shows Boss HP, Phase 2 Enrage & Incoming Attack Telegraph!)
    const activeBoss = game.monsters.find(mon => !mon.dead && mon.isBoss);
    const bossBarEl = document.getElementById('hud-boss-bar');
    if (bossBarEl) {
      if (activeBoss) {
        const bPct = Math.max(0, Math.min(100, (activeBoss.hp / Math.max(1, activeBoss.maxHp)) * 100));
        const teleTxt = activeBoss.specialWindup > 0 && activeBoss.specialTelegraph?.label
          ? `<div class="boss-tele-alert">◆ 蓄力施放：${activeBoss.specialTelegraph.label}（抓準時機按 [F] 完美格擋或閃避）</div>`
          : '';
        const bossHtml = `
          <div class="boss-bar-head">
            <span style="display:inline-flex;align-items:center;gap:6px;">
              ${ico(activeBoss.sprite, 'xs')}
              <span>${activeBoss.name}</span>
              ${activeBoss.bossEnraged ? '<span class="boss-enrage-tag">PHASE II · 狂暴</span>' : ''}
            </span>
            <span style="font-family:monospace;">${Math.ceil(activeBoss.hp)} / ${activeBoss.maxHp}</span>
          </div>
          <div class="boss-hp-track"><div class="boss-hp-fill" style="width:${bPct.toFixed(1)}%"></div></div>
          ${teleTxt}
        `;
        bossBarEl.classList.remove('hidden');
        bossBarEl.classList.toggle('enraged', Boolean(activeBoss.bossEnraged));
        if (bossHtml !== this._lastBossBarHtml) {
          bossBarEl.innerHTML = bossHtml;
          this._lastBossBarHtml = bossHtml;
        }
      } else if (!bossBarEl.classList.contains('hidden')) {
        bossBarEl.classList.add('hidden');
        this._lastBossBarHtml = '';
      }
    }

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
        return `<div class="hot-slot ${act ? 'active' : ''}" data-hot-act="main:${idx}" data-hot-tip="main:${idx}"><span class="hk">${idx + 1}</span>${ico(spr, 'md')}${sub}</div>`;
      }
      if (idx === 0 && p.loadout.mainWeapons.length === 0) {
        return `<div class="hot-slot active" data-hot-act="main:0" data-hot-tip="main:0"><span class="hk">1</span>${ico('wpn_fist', 'md')}<span class="hsub">3D</span></div>`;
      }
      return `<div class="hot-slot empty" data-hot-tip="main:${idx}"><span class="hk">${idx + 1}</span></div>`;
    }).join('');

    const offBoxes = [0, 1].map(idx => {
      const oId = p.loadout.offhands[idx];
      if (oId && WEAPON_MAP[oId]) {
        const w = WEAPON_MAP[oId];
        const act = idx === p.activeOffhandIdx;
        const spr = w.id === 'bladed_shield' ? `shd_bladed_${p.bladedShieldElement || 'fire'}` : w.sprite;
        return `<div class="hot-slot ${act ? 'active' : ''}" data-hot-act="off:${idx}" data-hot-tip="off:${idx}"><span class="hk">X${idx + 1}</span>${ico(spr, 'md')}</div>`;
      }
      return `<div class="hot-slot empty" data-hot-tip="off:${idx}"><span class="hk">X${idx + 1}</span></div>`;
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
          <div class="hot-slot" style="border-color:var(--rpg-gold)" data-hot-act="tac:${idx}" data-hot-tip="tac:${idx}">
            <span class="hk">${hk}</span>${ico(gd.icon, 'md')}<span class="hsub">x${slot.charges}</span>${cdHtml}
          </div>
        `;
      }
      if (slot && slot.kind === 'spell' && SPELL_MAP[slot.id]) {
        const sp = SPELL_MAP[slot.id];
        const rem = p.spellCds?.[sp.id] || 0;
        const cdHtml = rem > 0 ? `<div class="hcd">${Math.ceil(rem)}s</div>` : '';
        return `
          <div class="hot-slot" style="border-color:${sp.color}" data-hot-act="tac:${idx}" data-hot-tip="tac:${idx}">
            <span class="hk">${hk}</span>${ico(sp.icon, 'md')}${cdHtml}
          </div>
        `;
      }
      return `<div class="hot-slot empty" data-hot-act="tac:${idx}" data-hot-tip="tac:${idx}"><span class="hk">${hk}</span></div>`;
    }).join('');

    const ab = st.activeAbId ? ABILITY_ITEM_MAP[st.activeAbId] : null;
    const abBox = ab
      ? `<div class="hot-slot active" data-hot-act="noop" data-hot-tip="ab"><span class="hk">能</span>${ico(ab.icon, 'md')}</div>`
      : `<div class="hot-slot empty" data-hot-tip="ab"><span class="hk">能</span></div>`;

    const hotbarHtml = `
      ${mainBoxes}
      <div class="hot-slot hot-swap" data-hot-act="swap_hands" data-hot-tip="swap_hands"><span class="hk">V</span><b style="color:var(--rpg-gold-bright);font-size:18px;">⇄</b></div>
      ${offBoxes}
      <div class="hot-sep"></div>
      <div class="hot-slot" data-hot-act="block_f" data-hot-tip="block_f"><span class="hk">F</span>${ico('cat_shield', 'md')}${fCd}</div>
      <div class="hot-slot" data-hot-act="skill_e" data-hot-tip="skill_e"><span class="hk">E</span>${ico('cat_weapon', 'md')}${eCd}</div>
      <div class="hot-sep"></div>
      ${tacBoxes}
      ${abBox}
      <div class="hot-sep"></div>
      <div class="hot-slot hot-util ${game.autoAttack ? 'on-toggle' : ''}" data-hot-act="toggle_auto" data-hot-tip="toggle_auto">
        <span class="hk">Y</span>${ico('eff_sword', 'md')}<span class="hsub">${game.autoAttack ? 'AUTO' : 'OFF'}</span>
      </div>
      <div class="hot-slot hot-util ${game.autoAim ? 'on-toggle' : ''}" data-hot-act="toggle_aim" data-hot-tip="toggle_aim">
        <span class="hk">T</span>${ico('ico_arrow_buff', 'md')}<span class="hsub">${game.autoAim ? 'AIM' : 'OFF'}</span>
      </div>
      <div class="hot-slot hot-util" data-hot-act="ping_dir" data-hot-tip="ping_dir">
        <span class="hk">P</span>${ico('ico_ping', 'md')}<span class="hsub">標記</span>
      </div>
    `;

    if (hotbarHtml !== this._lastHotbarHtml) {
      document.getElementById('hud-hotbar-slots').innerHTML = hotbarHtml;
      this._lastHotbarHtml = hotbarHtml;
    }
  }
}
