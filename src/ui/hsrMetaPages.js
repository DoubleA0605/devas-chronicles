// Honkai: Star Rail / Genshin-Inspired Meta Hub Pages (Devas Chronicles v3.0)
// 1. Divergent Universe Main Page (Single Play + Multiplayer Room entry + Active Hero Backdrop)
// 2. HSR Character Page (15-Hero Circular Roster Rail + Per-Character Builds + Cosmic Stage + Blade Orbital Build Ring)
// 3. Dedicated Buy-Only Kingdom Store Page (Separated from Character Build/Perks!)
// 4. Dedicated Multiplayer Room Sub-Page (Host / Join / 5-Player Party Pedestal Stage)
// 5. Keybinds Settings Sub-Page

import {
  RARITY, SIX_STATS, RESONANCE_CAP, ELEMENTS, ELEMENT_KEYS, PLAYER_COLORS,
  ATK_INTERVAL_MULT, BOW_LT_FACTOR, WAND_INTERVAL_FACTOR, DAGGER_INTERVAL_FACTOR
} from '../constants.js';
import { getIconUrl, getWeaponShowcaseUrl, getHeroIconUrl } from '../graphics/pixelArt.js';
import { WEAPONS, WEAPON_MAP, FIST_WEAPON, getWeaponAbilityList } from '../data/weapons.js';
import {
  PERKS, PERK_MAP, ABILITY_ITEMS, ABILITY_ITEM_MAP,
  SPELLS, SPELL_MAP, ULTIMATES, ULTIMATE_MAP
} from '../data/items_perks.js';
import {
  computeLoadoutCost, getMetaSkillPointBudget, computeDefenseReductionPct
} from '../engine/statsEngine.js';
import {
  saveMetaSave, getAllocatedMetaPoints, allocateMetaStat, resetMetaStats,
  getMetaXpRequired, switchSelectedCharacter
} from '../systems/metaSaveSystem.js';

const ico = (key, sizeCls = 'sm') =>
  `<img class="px-icon ${sizeCls}" src="${getIconUrl(key)}" alt="" draggable="false" />`;

function showRulesModal() {
  const modal = document.getElementById('rules-modal');
  if (!modal) return;
  modal.classList.remove('hidden');
  modal.innerHTML = `
    <div class="modal-box" style="max-width:560px;text-align:left;">
      <div class="modal-head">
        <h3>◇ 討伐規則 · RULES</h3>
        <button class="diamond-close-btn" id="btn-close-rules" title="關閉"><span>✕</span></button>
      </div>
      <div style="font-size:13px;line-height:1.75;color:var(--rpg-ivory);">
        <p style="margin:6px 0;"><b style="color:var(--rpg-gold-bright);">◆ 25:00 終局神話討伐</b>：生存至 25:00 並擊敗終局神話首領即凱旋通關；透過祭壇提前召喚之首領僅提供共鳴與神兵，不會提前結束戰局。</p>
        <p style="margin:6px 0;"><b style="color:var(--rpg-gold-bright);">◆ 獨立角色流派 (Per-Character Builds)</b>：15 名英雄各自擁有獨立配裝（主副武器、戰術法術、唯一能力與天賦）；切換英雄即自動載入其專屬流派。</p>
        <p style="margin:6px 0;"><b style="color:var(--rpg-gold-bright);">◆ 首領神兵共鳴解鎖</b>：傳說神兵累積 <b>5</b> 次、神話神兵累積 <b>10</b> 次共鳴即永久解鎖，局內按 [C] 免素材重鑄。</p>
        <p style="margin:6px 0;"><b style="color:var(--rpg-gold-bright);">◆ 局外成長與負重擴容</b>：每 1 級局外等級賦予 +1% 局內 EXP 加成；Lv.50/100 各 +5 Cost，Lv.600–1000 每 100 級再 +1 Cost（最高 35 Cost）。</p>
        <p style="margin:6px 0;"><b style="color:var(--rpg-gold-bright);">◆ 戰場協作信標</b>：局內按 <b>[P]</b> 或滑鼠中鍵向全隊發送箭頭標記；按 <b>[F]</b> 於首領紅光瞬間觸發完美格擋。</p>
      </div>
    </div>
  `;
  modal.querySelector('#btn-close-rules').onclick = () => modal.classList.add('hidden');
  modal.onclick = (e) => { if (e.target === modal) modal.classList.add('hidden'); };
}

// ============================================================================
// 1. HONKAI: STAR RAIL DIVERGENT UNIVERSE MAIN PAGE (Single Play + Multiplayer)
// ============================================================================
export function renderHomePage(ui, container) {
  const meta = ui.meta;
  const lo = meta.startingLoadout;
  const ult = ULTIMATE_MAP[meta.selectedUltimate] || ULTIMATES[0];
  const costUsed = computeLoadoutCost(lo);
  const maxCost = ui._getMetaMaxCost();
  const reqXp = getMetaXpRequired(meta.metaLevel);
  const myColorIdx = ui.net.connected ? (ui.net.localColorIdx ?? 0) : 0;

  const totalWeapons = WEAPONS.length;
  const ownedWeapons = (meta.unlockedWeapons || []).length;
  const totalStore = PERKS.length + SPELLS.length + ABILITY_ITEMS.length;
  const ownedStore = (meta.unlockedPerks?.length || 0) + (meta.unlockedSpells?.length || 0) + (meta.unlockedAbilityItems?.length || 0);
  const coopBadgeTxt = ui.net.connected
    ? `房間 [${ui.net.roomCode}] (${(ui.net.roster || []).length}/5)`
    : '進入多人房';

  container.innerHTML = `
    <div class="hsr-home-shell">
      <div class="hsr-home-hero-bg">
        <img class="hero-backdrop" src="${ult.portrait}" alt="${ult.heroTitle || ult.name}" />
      </div>

      <!-- Left Celestial Floating Navigation Rail (Image 1 Layout) -->
      <aside class="hsr-home-left">
        <div>
          <div class="hsr-home-brand">
            <span class="hsr-home-brand-emblem">${ico('wpn_excalibur', 'xs')}</span>
            <div class="hsr-home-brand-txt">
              <small>DEVAS CHRONICLES</small>
              <strong>諸神編年史</strong>
            </div>
          </div>

          <nav class="hsr-home-menu">
            <button class="hsr-home-nav-item" data-go-page="character" data-char-sub="details">
              <span class="hsr-home-nav-ico">${ico('hud_ult', 'xs')}</span>
              <div><span>角色與流派</span><small>Characters &amp; Builds</small></div>
            </button>
            <button class="hsr-home-nav-item" data-go-page="character" data-char-sub="perks">
              <span class="hsr-home-nav-ico">${ico('cat_perk', 'xs')}</span>
              <div><span>角色天賦配置</span><small>Perks &amp; Orbital Build</small></div>
            </button>
            <button class="hsr-home-nav-item" data-go-page="store">
              <span class="hsr-home-nav-ico">${ico('ico_gold', 'xs')}</span>
              <div><span>王國商會</span><small>Kingdom Store</small></div>
            </button>
            <button class="hsr-home-nav-item" data-go-page="coop">
              <span class="hsr-home-nav-ico">${ico('flag_blue', 'xs')}</span>
              <div><span>多人連線室</span><small>Multiplayer Room</small></div>
            </button>
            <button class="hsr-home-nav-item" data-go-page="settings">
              <span class="hsr-home-nav-ico">${ico('cat_support', 'xs')}</span>
              <div><span>鍵位設定</span><small>Keybinds</small></div>
            </button>
          </nav>
        </div>

        <div class="hsr-home-footer-bar">
          <div class="hsr-home-prof-top">
            <div class="hsr-home-px-badge" data-go-page="character" data-char-sub="details" title="點擊切換出戰角色">
              <img src="${getHeroIconUrl(ult.id, myColorIdx)}" alt="" />
            </div>
            <div style="flex:1;min-width:0;">
              <div style="font-size:10px;color:var(--rpg-muted);letter-spacing:0.6px;">ADVENTURER</div>
              <input id="home-player-name" class="hsr-home-name-inp" type="text" maxlength="16" value="${meta.playerName}" />
            </div>
          </div>
          <div class="hsr-home-xp-line">
            <span style="display:inline-flex;align-items:center;gap:4px;">${ico('ico_gold', 'xs')} <b>${meta.gold}</b></span>
            <span>EXP ${Math.floor(meta.metaXp)}/${reqXp} (+${meta.metaLevel}%)</span>
          </div>
        </div>
      </aside>

      <!-- Right Diagonal Parchment-Alabaster Architectural Wing (Image 1 Exact Geometry!) -->
      <div class="hsr-home-right-wrap">
        <section class="hsr-home-right">
          <div class="hsr-right-top-utils">
            ${ui.net.connected ? `<button class="hsr-rules-btn" data-go-page="coop" style="border-color:#2f855a;color:#1b5e3a;">● ${coopBadgeTxt}</button>` : ''}
            <button class="hsr-rules-btn" id="btn-home-rules">◇ 規則 Rules</button>
          </div>

          <div class="hsr-right-hero-block">
            <div class="hsr-ribbon-tag">ACTIVE CHARACTER · 出戰英雄</div>
            <h1 class="hsr-hero-display-title">${ult.heroTitle || ult.name}</h1>
            <div class="hsr-hero-display-sub">${ult.name} · ${ult.heroEn || ''}</div>

            <!-- Dark Gold Level & Cost Banner (Image 1 Synchronicity Level Card) -->
            <div class="hsr-level-banner" data-go-page="character" data-char-sub="traces" title="點擊檢視角色詳情與六維配點">
              <div class="hsr-level-cost-box">
                ${ico('ico_cost', 'md')}
                <span>${costUsed}/${maxCost}C</span>
              </div>
              <div class="hsr-level-main-card">
                <div style="display:flex;align-items:center;gap:12px;">
                  ${ico('hud_ult', 'md')}
                  <div class="lv-meta">
                    <small>冒險者等級</small>
                    <strong style="font-size:14px;letter-spacing:0.6px;">Adventurer Level</strong>
                  </div>
                </div>
                <div class="lv-num">${meta.metaLevel}</div>
              </div>
            </div>

            <!-- Two Metric Cards Side-by-Side (Image 1 Gallery / Computing Array) -->
            <div class="hsr-metric-pair">
              <div class="hsr-metric-card" data-go-page="character" data-char-sub="weapons">
                <div class="hsr-metric-top">
                  ${ico('cat_weapon', 'md')}
                  <div>
                    <strong>神兵武庫</strong>
                    <small>目前裝備 ${lo.mainWeapons.length} 主 / ${lo.offhands.length} 副</small>
                  </div>
                </div>
                <div class="hsr-metric-foot">${ownedWeapons} / ${totalWeapons}</div>
              </div>

              <div class="hsr-metric-card" data-go-page="store">
                <div class="hsr-metric-top">
                  ${ico('cat_perk', 'md')}
                  <div>
                    <strong>商會藏品</strong>
                    <small>目前天賦 ×${lo.perks.length} · 法術 ×${lo.spells.length}</small>
                  </div>
                </div>
                <div class="hsr-metric-foot">${ownedStore} / ${totalStore}</div>
              </div>
            </div>
          </div>

          <!-- Dual Launch Actions: Single Play + Multiplayer Room Sub-Page -->
          <div class="hsr-home-launch-stack">
            <div class="hsr-solo-ai-bar">
              <span>單人同行 AI 傭兵</span>
              <div class="hsr-solo-ai-pills">
                ${[0, 1, 2, 4].map(n => `
                  <button class="hsr-solo-ai-pill ${ui.aiCompanions === n ? 'active' : ''}" data-home-ai="${n}">
                    ${n === 0 ? '獨行' : `+${n} AI`}
                  </button>
                `).join('')}
              </div>
            </div>

            <button class="lobby-big-start-btn" id="btn-home-solo-start">
              <span>單人出征 · Single Play (${1 + ui.aiCompanions}/5)</span>
            </button>

            <button class="hsr-coop-entry-btn" id="btn-home-coop-room">
              <span>多人連線 · Multiplayer Room ${ui.net.connected ? `(${coopBadgeTxt})` : ''}</span>
            </button>
          </div>
        </section>
      </div>
    </div>
  `;

  // Bind Main Page Events
  container.querySelectorAll('[data-go-page]').forEach(el => {
    el.onclick = () => {
      if (el.dataset.charSub) ui.activeCharSub = el.dataset.charSub;
      ui._switchMetaTab(el.dataset.goPage);
    };
  });

  const nameInp = container.querySelector('#home-player-name');
  if (nameInp) {
    nameInp.onchange = (e) => {
      const clean = e.target.value.trim().slice(0, 16) || '冒險者';
      meta.playerName = clean;
      saveMetaSave(meta);
      ui.net.localName = clean;
      if (ui.net.connected) ui.net.send({ type: 'update_profile', name: clean });
      ui.renderMetaHub();
    };
  }

  container.querySelectorAll('[data-home-ai]').forEach(btn => {
    btn.onclick = () => {
      ui.aiCompanions = Number(btn.dataset.homeAi || 0);
      ui.renderMetaHub();
    };
  });

  const rulesBtn = container.querySelector('#btn-home-rules');
  if (rulesBtn) rulesBtn.onclick = () => showRulesModal();

  const soloBtn = container.querySelector('#btn-home-solo-start');
  if (soloBtn) {
    soloBtn.onclick = () => {
      if (nameInp?.value.trim()) {
        meta.playerName = nameInp.value.trim().slice(0, 16);
        saveMetaSave(meta);
      }
      if (ui.net.connected) {
        ui.net.disconnect();
        ui.setLobbyStatus('單人整備中');
      }
      const runSeed = Math.floor(100000 + Math.random() * 899999);
      ui._enterRunWithSeed(runSeed, []);
    };
  }

  const coopBtn = container.querySelector('#btn-home-coop-room');
  if (coopBtn) coopBtn.onclick = () => ui._switchMetaTab('coop');
}

// ============================================================================
// 2. HONKAI: STAR RAIL CHARACTER PAGE (Per-Character Builds + Orbital Ring!)
// ============================================================================
export function renderCharacterPage(ui, container) {
  const meta = ui.meta;
  const ult = ULTIMATE_MAP[meta.selectedUltimate] || ULTIMATES[0];
  const lo = meta.startingLoadout;
  const costUsed = computeLoadoutCost(lo);
  const maxCost = ui._getMetaMaxCost();
  const sub = ui.activeCharSub || 'details'; // 'details' | 'weapons' | 'perks' | 'traces'
  const st = ui._computePreviewBuildStats();
  const defRed = computeDefenseReductionPct(st.def).toFixed(1);

  const wpn = st.mainWpn;
  const ms = wpn.stats || {};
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

  // --- SUB-VIEW CONTENT ---
  let centerHtml = '';
  let rightHtml = '';

  if (sub === 'details') {
    const powerScore = Math.round(
      st.maxHp * 2.5 +
      st.def * 8 +
      (st.meleeStr + st.bowStr + st.wandStr) * 4 +
      st.baseMana * 0.04 +
      costUsed * 35 +
      meta.metaLevel * 18
    );
    const eqWeapons = lo.mainWeapons.map(id => WEAPON_MAP[id]).filter(Boolean);
    const primaryWpn = eqWeapons[0] || FIST_WEAPON;
    const secondWpn = eqWeapons[1] || (lo.offhands[0] ? WEAPON_MAP[lo.offhands[0]] : null);
    const firstSpell = lo.spells[0] ? SPELL_MAP[lo.spells[0]] : null;
    const firstAb = lo.abilityItems[0] ? ABILITY_ITEM_MAP[lo.abilityItems[0]] : null;
    const firstPerk = lo.perks[0] ? PERK_MAP[lo.perks[0]] : null;
    const slot3Item = firstSpell || firstAb || firstPerk;

    centerHtml = `
      <div class="hsr-splash-center">
        <div class="hsr-power-crest">
          <div class="hsr-power-num">${powerScore}</div>
          <div class="hsr-power-line">
            <span class="spear-l"></span>
            <span class="hsr-power-lbl">COMBAT POWER · 戰力</span>
            <span class="spear-r"></span>
          </div>
        </div>
      </div>
    `;

    rightHtml = `
      <div class="hsr-dossier-head">
        <div style="min-width:0;flex:1;">
          <div class="hsr-dossier-en">${ult.heroEn || 'HERO'}</div>
          <h2 class="hsr-dossier-name">${ult.heroTitle || ult.name}</h2>
        </div>
        <div class="hsr-dossier-rank" style="color:${ult.color}">SSR</div>
      </div>
      <div class="hsr-dossier-rule" style="--hero-col:${ult.color}"></div>

      <div class="hsr-dossier-tags">
        <span>${ult.name.split(' ')[0]}</span>
        <span>${primaryWpn.name}</span>
        <span>${costUsed}/${maxCost} Cost</span>
      </div>

      <!-- 4 Diamond Trait Medallions (Reference Image Style!) -->
      <div class="hsr-diamond-row">
        <button class="hsr-diamond-medallion" data-char-sub-jump="weapons" title="主手兵裝：${primaryWpn.name}">
          <span>${ico(primaryWpn.sprite, 'xs')}</span>
        </button>
        <button class="hsr-diamond-medallion" data-char-sub-jump="perks" title="天賦配置：已裝 ${lo.perks.length} 項">
          <span>${ico('cat_perk', 'xs')}</span>
        </button>
        <button class="hsr-diamond-medallion" data-char-sub-jump="perks" title="戰術法術：已裝 ${lo.spells.length}/3">
          <span>${ico('cat_spell', 'xs')}</span>
        </button>
        <button class="hsr-diamond-medallion" data-char-sub-jump="traces" title="六維天賦配點">
          <span>${ico('hud_ult', 'xs')}</span>
        </button>
      </div>

      <!-- Level Plate with '+' Traces Jump Button -->
      <div class="hsr-dossier-lv-bar">
        <div class="lv-left">
          <small>LV.</small>
          <strong>${meta.metaLevel}</strong>
          <span>/ 1000</span>
        </div>
        <button class="hsr-lv-plus-btn" data-char-sub-jump="traces" title="前往六維天賦配點">＋</button>
      </div>

      <!-- Translucent Obsidian Stats Frame -->
      <div class="hsr-dossier-stats">
        <div class="hsr-stat-row"><span>${ico('hud_heart', 'xs')} HP</span><b>${st.maxHp}</b></div>
        <div class="hsr-stat-row"><span>${ico('eff_sword', 'xs')} ATK · 主武威力</span><b style="color:var(--rpg-gold-bright)">${primaryAtkStr}</b></div>
        <div class="hsr-stat-row"><span>${ico('eff_shield', 'xs')} DEF · 物理減傷</span><b>${Math.round(st.def)} (${defRed}%)</b></div>
        <div class="hsr-stat-row"><span>${ico('ico_speed', 'xs')} SPD · 移速 / 頻率</span><b>${Math.round(st.speedPct)}% · ${rateStr}</b></div>
        <div class="hsr-stat-row"><span>${ico('cat_mana', 'xs')} MANA · 基礎魔力</span><b>${st.baseMana}</b></div>
        <div class="hsr-stat-row"><span>${ico('cat_weapon', 'xs')} STR · 近 / 弓 / 杖</span><b>${Math.round(st.meleeStr)} / ${Math.round(st.bowStr)} / ${Math.round(st.wandStr)}</b></div>
      </div>
      ${activeEms ? `<div class="live-em-row">${activeEms}</div>` : ''}

      <!-- 4 Square Skill & Loadout Icon Dock (Reference Image Bottom-Right!) -->
      <div class="hsr-skill-dock">
        <div class="hsr-skill-tile active" style="border-color:${ult.color}" title="[Q] ${ult.name}：${ult.desc}">
          ${ico(ult.icon, 'md')}
          <span class="sk-lv">Q</span>
        </div>
        <div class="hsr-skill-tile" data-char-sub-jump="weapons" title="主武：${primaryWpn.name}">
          ${ico(primaryWpn.sprite, 'md')}
          <span class="sk-lv">1</span>
        </div>
        <div class="hsr-skill-tile ${secondWpn ? '' : 'empty'}" data-char-sub-jump="weapons" title="${secondWpn ? secondWpn.name : '點擊配置副武 / 副手'}">
          ${ico(secondWpn ? secondWpn.sprite : 'cat_shield', 'md')}
          <span class="sk-lv">2</span>
        </div>
        <div class="hsr-skill-tile ${slot3Item ? '' : 'empty'}" data-char-sub-jump="perks" title="${slot3Item ? slot3Item.name : '點擊配置天賦與法術'}">
          ${ico(slot3Item ? slot3Item.icon : 'cat_perk', 'md')}
          <span class="sk-lv">${lo.perks.length}</span>
        </div>
      </div>

      <div class="hsr-dossier-ult-note" style="border-left-color:${ult.color}">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:2px;">
          <b style="color:${ult.color};font-size:12px;">[Q] ${ult.name}</b>
          <span class="pill gold" style="padding:1px 6px;font-size:10px;white-space:nowrap;flex-shrink:0;">EN ${ult.chargeCost}</span>
        </div>
        <div style="font-size:11.5px;line-height:1.45;color:var(--rpg-ivory);">${ult.desc}</div>
      </div>

      <button class="lobby-big-start-btn" id="btn-char-deploy-solo" style="padding:11px 16px;font-size:14px;margin-top:auto;">
        <span>以「${ult.heroTitle || ult.name}」單人出征</span>
      </button>
    `;
  } else if (sub === 'weapons') {
    const wCat = ui.charWeaponCat || 'all';
    const wCats = [
      ['all', '全部兵裝'],
      ['melee', '近戰與太刀'],
      ['bow', '獵弓勁弩'],
      ['wand', '魔導法器'],
      ['shield', '聖盾防具']
    ];
    const allList = [FIST_WEAPON, ...WEAPONS].filter(w => wCat === 'all' || w.category === wCat);
    const mainCards = [0, 1, 2].map(idx => {
      const wId = lo.mainWeapons[idx];
      if (wId && WEAPON_MAP[wId]) {
        const w = WEAPON_MAP[wId];
        const rCol = w.nameColor || RARITY[w.rarity].color;
        return `<div class="ov-slot-card" style="border-color:${rCol}" data-val-insp="weapon:${w.id}"><span class="sk">${idx + 1}</span><span class="sc">${w.cost}C</span>${ico(w.sprite, 'md')}<div class="sname" style="color:${rCol}">${w.name}</div><button class="srm" data-unequip-main="${idx}">✕</button></div>`;
      }
      if (idx === 0 && lo.mainWeapons.length === 0) {
        return `<div class="ov-slot-card" data-val-insp="weapon:fist"><span class="sk">1</span><span class="sc">0C</span>${ico('wpn_fist', 'md')}<div class="sname" style="color:var(--rpg-gold-bright)">徒手拳擊</div></div>`;
      }
      return `<div class="ov-slot-card empty"><span class="sk">${idx + 1}</span>${ico('cat_weapon', 'xs')}<div class="sname muted">空主手</div></div>`;
    }).join('');
    const offCards = [0, 1].map(idx => {
      const oId = lo.offhands[idx];
      if (oId && WEAPON_MAP[oId]) {
        const w = WEAPON_MAP[oId];
        const rCol = w.nameColor || RARITY[w.rarity].color;
        return `<div class="ov-slot-card" style="border-color:${rCol}" data-val-insp="weapon:${w.id}"><span class="sk">X${idx + 1}</span><span class="sc">${w.cost}C</span>${ico(w.sprite, 'md')}<div class="sname" style="color:${rCol}">${w.name}</div><button class="srm" data-unequip-off="${idx}">✕</button></div>`;
      }
      return `<div class="ov-slot-card empty"><span class="sk">X${idx + 1}</span>${ico('cat_shield', 'xs')}<div class="sname muted">空副手</div></div>`;
    }).join('');

    centerHtml = `
      <div class="build-overview-banner" style="margin-bottom:10px;">
        <div class="build-ov-header" style="margin-bottom:7px;padding-bottom:6px;">
          <div class="build-ov-title">${ico('cat_weapon', 'sm')} <span>${ult.heroTitle} · 專屬兵裝槽</span></div>
          ${lo.mainWeapons.length > 0 ? `<button class="rpg-btn" data-act-fist="1" style="padding:3px 9px;font-size:11px;">${ico('wpn_fist', 'xs')} 改用徒手 (0C)</button>` : ''}
        </div>
        <div class="build-ov-deck">
          <div class="ov-group"><div class="ov-group-lbl"><span>主手 (${lo.mainWeapons.length}/3)</span></div><div class="ov-slots-row">${mainCards}</div></div>
          <button class="ov-swap-btn" data-quick-swap-hands="1" title="主副手互換 [V]">⇄<small>互換</small></button>
          <div class="ov-group"><div class="ov-group-lbl"><span>副手 (${lo.offhands.length}/2)</span></div><div class="ov-slots-row">${offCards}</div></div>
        </div>
      </div>

      <div class="hsr-filter-bar">
        <div class="hsr-filter-tabs">
          ${wCats.map(([k, lbl]) => `<button class="hsr-filter-tab ${wCat === k ? 'active' : ''}" data-wcat="${k}">${lbl}</button>`).join('')}
        </div>
        <span class="muted">雙擊已解鎖兵裝可快速裝備 / 卸下</span>
      </div>

      <div class="hsr-card-grid" data-scroll-id="char-weapons-grid">
        ${allList.map(w => {
          const isFist = w.id === 'fist';
          const unlocked = isFist || meta.unlockedWeapons.includes(w.id);
          const equipped = isFist ? lo.mainWeapons.length === 0 : (lo.mainWeapons.includes(w.id) || lo.offhands.includes(w.id));
          const activeSel = ui.inspectedArmory?.kind === 'weapon' && ui.inspectedArmory?.id === w.id;
          const rCol = w.nameColor || RARITY[w.rarity].color;
          let stHtml = '';
          if (equipped) stHtml = `<span class="val-status eq">✦ 已裝備 · ${w.cost}C</span>`;
          else if (unlocked) stHtml = `<span class="val-status own">已解鎖 · ${w.cost}C</span>`;
          else if (w.rarity === 'legendary' || w.rarity === 'mythic') {
            const cap = w.rarity === 'mythic' ? RESONANCE_CAP.mythic : RESONANCE_CAP.legendary;
            stHtml = `<span class="val-status lock">共鳴 ${meta.resonance[w.id] || 0}/${cap}</span>`;
          } else {
            stHtml = `<span class="val-status lock">局內鍛造 · ${w.cost}C</span>`;
          }
          return `
            <div class="val-tile ${equipped ? 'equipped' : unlocked ? 'owned' : 'locked'} ${activeSel ? 'active-sel' : ''}"
                 data-val-insp="weapon:${w.id}" data-val-dbl="weapon:${w.id}">
              <span class="val-tile-rarity" style="background:${rCol}"></span>
              <div class="val-tile-art">${ico(w.sprite, 'lg')}</div>
              <div class="val-tile-foot">${stHtml}<div class="val-item-name">${w.name}</div></div>
            </div>
          `;
        }).join('')}
      </div>
    `;
    rightHtml = `<div id="val-spec-pane">${ui._renderArmorySpecHtml()}</div>`;
  } else if (sub === 'perks') {
    // SEPARATE CHARACTER BUILD / PERKS PAGE WITH HSR BLADE ORBITAL RING (OWNED ITEMS ONLY — BUYING IS IN STORE!)
    const pTab = ui.charPerkSub || 'perk'; // 'perk' | 'spell' | 'ab'
    const ownedPerks = PERKS.filter(p => (meta.unlockedPerks || []).includes(p.id));
    const ownedSpells = SPELLS.filter(s => (meta.unlockedSpells || []).includes(s.id));
    const ownedAbs = ABILITY_ITEMS.filter(a => (meta.unlockedAbilityItems || []).includes(a.id));

    const sp0 = lo.spells[0] ? SPELL_MAP[lo.spells[0]] : null;
    const sp1 = lo.spells[1] ? SPELL_MAP[lo.spells[1]] : null;
    const sp2 = lo.spells[2] ? SPELL_MAP[lo.spells[2]] : null;
    const ab0 = lo.abilityItems[0] ? ABILITY_ITEM_MAP[lo.abilityItems[0]] : null;

    const orbitNode = (posCls, label, item, kind, emptyIco, rmAttr) => item
      ? `
        <div class="hsr-orbit-node ${posCls}" style="border-color:${item.color || '#f2e2b6'}" data-char-insp="${kind}:${item.id}" title="${item.name}">
          ${ico(item.icon, 'md')}
          <span class="orb-lbl">${item.name.slice(0, 6)}</span>
          ${rmAttr ? `<button class="orb-rm" ${rmAttr} title="卸下">✕</button>` : ''}
        </div>
      `
      : `
        <div class="hsr-orbit-node empty ${posCls}" data-perk-sub-tab="${kind}">
          ${ico(emptyIco, 'sm')}
          <span class="orb-lbl">${label}</span>
        </div>
      `;

    const curList = pTab === 'perk' ? ownedPerks : pTab === 'spell' ? ownedSpells : ownedAbs;
    const isEq = (id) => pTab === 'perk' ? lo.perks.includes(id) : pTab === 'spell' ? lo.spells.includes(id) : lo.abilityItems.includes(id);

    centerHtml = `
      <!-- Blade-Inspired Orbital Relic/Perk Build Ring (Reference Image 2!) -->
      <div class="hsr-orbit-stage">
        <div class="hsr-orbit-ring-outer"></div>
        <div class="hsr-orbit-ring-inner"></div>
        <div class="hsr-orbit-core">
          <img src="${getHeroIconUrl(ult.id, 0)}" alt="" />
          <small>${costUsed}/${maxCost} C</small>
        </div>
        ${orbitNode('pos-tl', '法術槽 4', sp0, 'spell', 'cat_spell', sp0 ? `data-unequip-spell="${sp0.id}"` : '')}
        ${orbitNode('pos-tr', '法術槽 5', sp1, 'spell', 'cat_spell', sp1 ? `data-unequip-spell="${sp1.id}"` : '')}
        ${orbitNode('pos-ml', '法術槽 6', sp2, 'spell', 'cat_spell', sp2 ? `data-unequip-spell="${sp2.id}"` : '')}
        ${orbitNode('pos-mr', '唯一能力', ab0, 'ab', 'cat_ability', ab0 ? `data-unequip-ab="${ab0.id}"` : '')}
        <div class="hsr-orbit-node pos-bl" style="border-color:${ult.color}" data-char-sub-jump="details" title="終極大絕 [Q]：${ult.name}">
          ${ico(ult.icon, 'md')}
          <span class="orb-lbl">[Q] ${ult.name.split(' ')[0]}</span>
        </div>
        <div class="hsr-orbit-node pos-br" style="border-color:var(--rpg-gold-bright)" data-perk-sub-tab="perk" title="已掛載天賦數量">
          ${ico('cat_perk', 'md')}
          <span class="orb-lbl">天賦 ×${lo.perks.length}</span>
        </div>
      </div>

      <div class="hsr-filter-bar">
        <div class="hsr-filter-tabs">
          <button class="hsr-filter-tab ${pTab === 'perk' ? 'active' : ''}" data-perk-sub-tab="perk">已擁有天賦 (${ownedPerks.length})</button>
          <button class="hsr-filter-tab ${pTab === 'spell' ? 'active' : ''}" data-perk-sub-tab="spell">已擁有法術 (${ownedSpells.length})</button>
          <button class="hsr-filter-tab ${pTab === 'ab' ? 'active' : ''}" data-perk-sub-tab="ab">已擁有能力物 (${ownedAbs.length})</button>
        </div>
        <button class="rpg-btn gold" data-go-page="store" style="padding:5px 14px;font-size:11.5px;">${ico('ico_gold', 'xs')} 前往王國商會購買 ▸</button>
      </div>

      ${curList.length > 0 ? `
        <div class="hsr-card-grid" data-scroll-id="char-perks-grid">
          ${curList.map(it => {
            const eq = isEq(it.id);
            const sel = ui.inspectedCharBuild?.kind === pTab && ui.inspectedCharBuild?.id === it.id;
            return `
              <div class="val-tile ${eq ? 'equipped' : 'owned'} ${sel ? 'active-sel' : ''}"
                   data-char-insp="${pTab}:${it.id}" data-char-toggle="${pTab}:${it.id}">
                <span class="val-tile-rarity" style="background:${it.color || '#d9c48e'}"></span>
                <div class="val-tile-art">${ico(it.icon, 'lg')}</div>
                <div class="val-tile-foot">
                  <span class="val-status ${eq ? 'eq' : 'own'}">${eq ? '✦ 已裝備' : '點擊裝備'} · ${it.cost}C</span>
                  <div class="val-item-name">${it.name}</div>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      ` : `
        <div class="panel-card" style="text-align:center;padding:26px 16px;">
          <div style="font-size:13.5px;color:var(--rpg-gold-bright);font-weight:700;margin-bottom:6px;">尚未購買此類藏品</div>
          <div class="muted" style="margin-bottom:12px;">角色流派頁專注於裝備配置；請前往「王國商會」使用金幣購買天賦、法術與能力物品。</div>
          <button class="rpg-btn gold" data-go-page="store">${ico('ico_gold', 'xs')} 前往王國商會選購 ▸</button>
        </div>
      `}
    `;

    // Right Column: Exact Image 2 Stats + Active Set/Build Effects + Selected Item Inspector!
    const insp = ui.inspectedCharBuild;
    const inspMap = insp?.kind === 'spell' ? SPELL_MAP : insp?.kind === 'ab' ? ABILITY_ITEM_MAP : PERK_MAP;
    const inspItem = insp ? inspMap[insp.id] : (ownedPerks[0] || ownedSpells[0] || ownedAbs[0] || null);
    const inspKind = insp ? insp.kind : (ownedPerks[0] ? 'perk' : ownedSpells[0] ? 'spell' : 'ab');
    const inspEq = inspItem && (inspKind === 'perk' ? lo.perks.includes(inspItem.id) : inspKind === 'spell' ? lo.spells.includes(inspItem.id) : lo.abilityItems.includes(inspItem.id));

    rightHtml = `
      <div class="hsr-stat-table">
        <div class="hsr-stat-row"><span>${ico('hud_heart', 'xs')} HP</span><b>${st.maxHp}</b></div>
        <div class="hsr-stat-row"><span>${ico('eff_sword', 'xs')} 主武威力</span><b style="color:var(--rpg-gold-bright)">${primaryAtkStr}</b></div>
        <div class="hsr-stat-row"><span>${ico('eff_shield', 'xs')} DEF</span><b>${Math.round(st.def)} (${defRed}%)</b></div>
        <div class="hsr-stat-row"><span>${ico('ico_cost', 'xs')} 角色負重</span><b style="color:${costUsed >= maxCost ? '#ff9ea5' : '#aef0d4'}">${costUsed} / ${maxCost} Cost</b></div>
      </div>

      ${inspItem ? `
        <div class="val-spec-ab" style="border-left-color:${inspItem.color || 'var(--rpg-gold)'}">
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:5px;">
            ${ico(inspItem.icon, 'md')}
            <div>
              <div style="font-weight:800;font-size:14px;color:${inspItem.color || 'var(--rpg-gold-bright)'}">${inspItem.name}</div>
              <div class="muted">${inspKind === 'perk' ? '角色天賦' : inspKind === 'spell' ? '戰術法術' : '唯一能力物品'} · ${inspItem.cost} Cost</div>
            </div>
          </div>
          <div style="font-size:12px;line-height:1.5;margin-bottom:8px;">${inspItem.desc}</div>
          <button class="rpg-btn ${inspEq ? 'crimson' : 'gold'}" style="width:100%;" data-char-toggle="${inspKind}:${inspItem.id}">
            ${inspEq ? '卸下此配置' : `裝備給「${ult.heroTitle}」`}
          </button>
        </div>
      ` : ''}

      <div style="font-size:12px;font-weight:800;color:var(--rpg-gold-bright);margin-top:4px;letter-spacing:0.5px;">◇ 當前生效流派效果 (${lo.perks.length} 天賦)</div>
      <div style="display:flex;flex-direction:column;gap:6px;overflow-y:auto;flex:1;min-height:110px;">
        ${lo.perks.map(pId => {
          const pk = PERK_MAP[pId];
          if (!pk) return '';
          return `
            <div class="val-spec-ab" style="padding:6px 8px;border-left-color:${pk.color || 'var(--rpg-gold)'};display:flex;justify-content:space-between;gap:6px;align-items:flex-start;">
              <div>
                <div style="font-size:12px;font-weight:800;color:${pk.color || 'var(--rpg-gold-bright)'}">${pk.name} <small style="color:var(--rpg-muted)">(${pk.cost}C)</small></div>
                <div class="muted" style="font-size:11px;line-height:1.4;">${pk.desc}</div>
              </div>
              <button class="rpg-btn crimson" style="padding:2px 6px;font-size:10px;" data-unequip-perk="${pk.id}">✕</button>
            </div>
          `;
        }).join('') || '<div class="muted" style="padding:8px;">尚未為此角色裝備任何天賦（雙擊左側已擁有項目即可裝備）。</div>'}
      </div>

      <div class="val-quick-row">
        <button data-save-preset="0">存套裝 1</button>
        <button data-save-preset="1">存套裝 2</button>
        <button data-save-preset="2">存套裝 3</button>
        <button data-load-preset="0">讀套裝 1</button>
        <button data-load-preset="1">讀套裝 2</button>
        <button data-load-preset="2">讀套裝 3</button>
      </div>
    `;
  } else if (sub === 'traces') {
    const budget = getMetaSkillPointBudget(meta.metaLevel);
    const used = getAllocatedMetaPoints(meta);
    centerHtml = `
      <div class="panel-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
          <h3 style="margin:0;color:var(--rpg-gold-bright);font-family:var(--font-display);letter-spacing:0.6px;">◇ 六維天賦配點 · TRACES</h3>
          <span class="pill cost">可用點數 <b>${budget - used} / ${budget}</b></span>
        </div>
        <div class="muted" style="font-size:11px;margin-bottom:10px;">
          Lv.1–100 每 10 級 +1 點 · Lv.120–580 每 20 級 +1 點（滿 36 點） · 負重上限於 Lv.50/100 (+5) 及 Lv.600–1000 (+1) 擴容
        </div>
        <div class="stat-alloc-list">
          ${SIX_STATS.map(s => {
            const val = meta.metaStats[s.id] || 0;
            const pips = [0, 1, 2, 3, 4, 5].map(i => `<span class="stat-pip ${i < val ? 'on' : ''}"></span>`).join('');
            return `
              <div class="stat-alloc-row">
                <div style="display:flex;align-items:center;gap:10px;">
                  ${ico(s.icon, 'md')}
                  <div>
                    <strong style="color:${s.color}">${s.name}</strong>
                    <span class="stat-pip-bar">${pips}</span>
                    <div class="muted">${s.desc}</div>
                  </div>
                </div>
                <div style="display:flex;gap:5px;">
                  <button class="rpg-btn" data-stat-sub="${s.id}">−</button>
                  <button class="rpg-btn gold" data-stat-add="${s.id}">＋</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
        <button class="rpg-btn" id="btn-reset-stats" style="margin-top:11px;">重置全部配點</button>
      </div>
    `;
    rightHtml = `
      <div style="font-family:var(--font-display);font-size:15px;color:var(--rpg-gold-bright);font-weight:700;">◇ 當前角色即時屬性</div>
      <div class="ornate-divider" style="margin:2px 0;"></div>
      <div class="hsr-stat-table">
        <div class="hsr-stat-row"><span>${ico('hud_heart', 'xs')} 最大生命 HP</span><b style="color:#fc8181">${st.maxHp}</b></div>
        <div class="hsr-stat-row"><span>${ico('eff_shield', 'xs')} 物理防禦 DEF</span><b style="color:#8cd8f5">${Math.round(st.def)} (${defRed}%)</b></div>
        <div class="hsr-stat-row"><span>${ico('eff_sword', 'xs')} 主武威力</span><b style="color:var(--rpg-gold-bright)">${primaryAtkStr}</b></div>
        <div class="hsr-stat-row"><span>${ico('cat_weapon', 'xs')} 近 / 弓 / 杖 STR</span><b>${Math.round(st.meleeStr)} / ${Math.round(st.bowStr)} / ${Math.round(st.wandStr)}</b></div>
        <div class="hsr-stat-row"><span>${ico('cat_mana', 'xs')} 基礎魔力</span><b style="color:#d6bcfa">${st.baseMana}</b></div>
        <div class="hsr-stat-row"><span>${ico('ico_stamina', 'xs')} 耐力上限</span><b style="color:#fef08a">${st.maxStamina}</b></div>
        <div class="hsr-stat-row"><span>${ico('ico_speed', 'xs')} 移動速度</span><b style="color:#81e6d9">${Math.round(st.speedPct)}%</b></div>
      </div>
    `;
  }

  const isSplash = sub === 'details';
  container.innerHTML = `
    <div class="hsr-subpage ${isSplash ? 'is-details-splash' : ''}" style="--hero-col:${ult.color || '#d9c48e'}">
      ${isSplash ? `
        <div class="hsr-detail-splash-bg">
          <img class="splash-ambient" src="${ult.portrait}" alt="" />
          <img class="splash-hero-art" src="${ult.portrait}" alt="${ult.heroTitle || ult.name}" />
          <div class="splash-vignette"></div>
        </div>
      ` : ''}
      <header class="hsr-subpage-header">
        <div class="hsr-subpage-title">
          <span class="rpg-crest" style="width:28px;height:28px;">${ico(ult.icon, 'xs')}</span>
          <div>
            <small>CHARACTER DETAILS · ${ult.heroEn || 'HERO'}</small>
            <strong>${ult.heroTitle || ult.name} <span style="color:var(--rpg-gold);font-size:13px;">· 獨立角色流派</span></strong>
          </div>
        </div>
        <div class="hsr-subpage-actions">
          <span class="pill gold">${ico('ico_gold', 'xs')} <b>${meta.gold}</b></span>
          <span class="pill cost ${costUsed >= maxCost ? 'warn' : ''}">${ico('ico_cost', 'xs')} <b>${costUsed}/${maxCost}</b></span>
          <button class="rpg-btn" data-go-page="store">${ico('ico_gold', 'xs')} 王國商會</button>
          <button class="hsr-close-x" data-go-page="home" title="返回主頁">✕</button>
        </div>
      </header>

      <div class="hsr-char-layout">
        <!-- Far-Left Circular 15-Hero Portrait Rail (Exact Images 2 & 3!) -->
        <aside class="hsr-roster-rail" data-scroll-id="hsr-roster-rail">
          ${ULTIMATES.map(u => `
            <button class="hsr-roster-orb ${u.id === ult.id ? 'active' : ''}" data-select-hero="${u.id}" title="${u.heroTitle} · ${u.name}">
              <img src="${u.portrait}" alt="${u.heroTitle || u.name}" loading="lazy" />
            </button>
          `).join('')}
        </aside>

        <!-- Inner-Left Vertical Sub-Page Menu -->
        <nav class="hsr-char-nav">
          <button class="hsr-char-nav-btn ${sub === 'details' ? 'active' : ''}" data-char-sub-jump="details">
            ${ico('hud_ult', 'sm')}<div><span>詳情</span><small>Details</small></div>
          </button>
          <button class="hsr-char-nav-btn ${sub === 'weapons' ? 'active' : ''}" data-char-sub-jump="weapons">
            ${ico('cat_weapon', 'sm')}<div><span>兵裝</span><small>Weapons</small></div>
          </button>
          <button class="hsr-char-nav-btn ${sub === 'perks' ? 'active' : ''}" data-char-sub-jump="perks">
            ${ico('cat_perk', 'sm')}<div><span>天賦流派</span><small>Perks &amp; Build</small></div>
          </button>
          <button class="hsr-char-nav-btn ${sub === 'traces' ? 'active' : ''}" data-char-sub-jump="traces">
            ${ico('ico_stamina', 'sm')}<div><span>六維</span><small>Traces</small></div>
          </button>
        </nav>

        <!-- Center Stage / Build Area -->
        <section class="hsr-char-center" data-scroll-id="hsr-char-center">${centerHtml}</section>

        <!-- Right Spec / Stats / Active Effects Column -->
        <aside class="hsr-char-right" data-scroll-id="hsr-char-right">${rightHtml}</aside>
      </div>
    </div>
  `;

  // Bind Character Page Events
  container.querySelectorAll('[data-go-page]').forEach(el => {
    el.onclick = () => ui._switchMetaTab(el.dataset.goPage);
  });
  container.querySelectorAll('[data-select-hero]').forEach(btn => {
    btn.onclick = () => {
      switchSelectedCharacter(meta, btn.dataset.selectHero);
      if (ui.net.connected) {
        ui.net.send({ type: 'update_profile', name: meta.playerName, ultimateId: meta.selectedUltimate });
      }
      ui.renderMetaHub();
    };
  });
  container.querySelectorAll('[data-char-sub-jump]').forEach(btn => {
    btn.onclick = () => {
      ui.activeCharSub = btn.dataset.charSubJump;
      ui.renderMetaHub();
    };
  });
  container.querySelectorAll('[data-wcat]').forEach(btn => {
    btn.onclick = () => {
      ui.charWeaponCat = btn.dataset.wcat;
      ui.renderMetaHub();
    };
  });
  container.querySelectorAll('[data-perk-sub-tab]').forEach(btn => {
    btn.onclick = () => {
      ui.charPerkSub = btn.dataset.perkSubTab;
      ui.renderMetaHub();
    };
  });

  // Details solo deploy button
  const deployBtn = container.querySelector('#btn-char-deploy-solo');
  if (deployBtn) {
    deployBtn.onclick = () => {
      if (ui.net.connected) ui.net.disconnect();
      ui._enterRunWithSeed(Math.floor(100000 + Math.random() * 899999), []);
    };
  }

  // Perks / Spells / Ability inspect & equip toggles
  container.querySelectorAll('[data-char-insp]').forEach(el => {
    el.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      const [kind, id] = el.dataset.charInsp.split(':');
      ui.inspectedCharBuild = { kind, id };
      ui.renderMetaHub();
    });
  });
  container.querySelectorAll('[data-char-toggle]').forEach(el => {
    const isBtn = el.tagName === 'BUTTON';
    el.addEventListener(isBtn ? 'click' : 'dblclick', () => {
      const [kind, id] = el.dataset.charToggle.split(':');
      ui.inspectedCharBuild = { kind, id };
      ui._toggleMetaExtra(kind, id);
    });
  });

  // Six-Stats allocation bindings
  container.querySelectorAll('[data-stat-add]').forEach(b => b.onclick = () => {
    allocateMetaStat(meta, b.dataset.statAdd, 1); ui.renderMetaHub();
  });
  container.querySelectorAll('[data-stat-sub]').forEach(b => b.onclick = () => {
    allocateMetaStat(meta, b.dataset.statSub, -1); ui.renderMetaHub();
  });
  const resetStatsBtn = container.querySelector('#btn-reset-stats');
  if (resetStatsBtn) resetStatsBtn.onclick = () => { resetMetaStats(meta); ui.renderMetaHub(); };

  // Reuse weapon/preset/unequip action bindings cleanly!
  ui._bindHubBoardEvents(container, 'armory');
}

// ============================================================================
// 3. SEPARATE DEDICATED BUY-ONLY KINGDOM STORE PAGE (王國商會 Store)
// ============================================================================
export function renderStorePage(ui, container) {
  const meta = ui.meta;
  const ult = ULTIMATE_MAP[meta.selectedUltimate] || ULTIMATES[0];
  const sub = ui.storeCat || 'perk'; // 'perk' | 'spell' | 'ab'
  const filterOwned = ui.storeOwnedFilter || 'all'; // 'all' | 'unowned' | 'owned'

  const catalog = sub === 'perk' ? PERKS : sub === 'spell' ? SPELLS : ABILITY_ITEMS;
  const unlockedList = sub === 'perk' ? meta.unlockedPerks : sub === 'spell' ? meta.unlockedSpells : meta.unlockedAbilityItems;
  const filtered = catalog.filter(it => {
    const own = unlockedList.includes(it.id);
    if (filterOwned === 'unowned') return !own;
    if (filterOwned === 'owned') return own;
    return true;
  });

  if (!ui.inspectedShop || ui.inspectedShop.sub !== sub || !catalog.some(x => x.id === ui.inspectedShop.id)) {
    ui.inspectedShop = { sub, id: (filtered[0] || catalog[0])?.id };
  }
  const selItem = catalog.find(x => x.id === ui.inspectedShop.id) || catalog[0];
  const selOwned = selItem && unlockedList.includes(selItem.id);

  const isSplash = sub === 'details';
  container.innerHTML = `
    <div class="hsr-subpage ${isSplash ? 'is-details-splash' : ''}" style="--hero-col:${ult.color || '#d9c48e'}">
      ${isSplash ? `
        <div class="hsr-detail-splash-bg">
          <img class="splash-ambient" src="${ult.portrait}" alt="" />
          <img class="splash-hero-art" src="${ult.portrait}" alt="${ult.heroTitle || ult.name}" />
          <div class="splash-vignette"></div>
        </div>
      ` : ''}
      <header class="hsr-subpage-header">
        <div class="hsr-subpage-title">
          <span class="rpg-crest" style="width:28px;height:28px;">${ico('ico_gold', 'xs')}</span>
          <div>
            <small>KINGDOM STORE · 購買專用</small>
            <strong>王國商會</strong>
          </div>
        </div>
        <div class="hsr-subpage-actions">
          <span class="pill gold">${ico('ico_gold', 'xs')} <b>${meta.gold} 金幣</b></span>
          <button class="rpg-btn" data-go-char-perks="1">${ico('cat_perk', 'xs')} 前往「${ult.heroTitle}」天賦配裝 ▸</button>
          <button class="hsr-close-x" data-go-page="home" title="返回主頁">✕</button>
        </div>
      </header>

      <div class="hsr-store-body">
        <div class="hsr-store-left" data-scroll-id="store-left-scroll">
          <div class="hsr-filter-bar">
            <div class="hsr-filter-tabs">
              <button class="hsr-filter-tab ${sub === 'perk' ? 'active' : ''}" data-store-cat="perk">角色天賦 Perks (${meta.unlockedPerks.length}/${PERKS.length})</button>
              <button class="hsr-filter-tab ${sub === 'spell' ? 'active' : ''}" data-store-cat="spell">秘傳法術 Spells (${meta.unlockedSpells.length}/${SPELLS.length})</button>
              <button class="hsr-filter-tab ${sub === 'ab' ? 'active' : ''}" data-store-cat="ab">唯一能力物品 (${meta.unlockedAbilityItems.length}/${ABILITY_ITEMS.length})</button>
            </div>
            <div class="hsr-filter-tabs">
              <button class="hsr-filter-tab ${filterOwned === 'all' ? 'active' : ''}" data-store-own="all">全部</button>
              <button class="hsr-filter-tab ${filterOwned === 'unowned' ? 'active' : ''}" data-store-own="unowned">未購買</button>
              <button class="hsr-filter-tab ${filterOwned === 'owned' ? 'active' : ''}" data-store-own="owned">已擁有</button>
            </div>
          </div>

          <div class="hsr-card-grid">
            ${filtered.map(it => {
              const owned = unlockedList.includes(it.id);
              const sel = selItem?.id === it.id;
              return `
                <div class="val-tile ${owned ? 'owned' : ''} ${sel ? 'active-sel' : ''}" data-store-insp="${sub}:${it.id}">
                  <span class="val-tile-rarity" style="background:${it.color || '#d9c48e'}"></span>
                  <div class="val-tile-art">${ico(it.icon, 'lg')}</div>
                  <div class="val-tile-foot">
                    <span class="val-status ${owned ? 'own' : 'price'}">${owned ? `✓ 已擁有 · ${it.cost}C` : `${it.goldPrice} 金幣 · ${it.cost}C`}</span>
                    <div class="val-item-name">${it.name}</div>
                  </div>
                </div>
              `;
            }).join('') || '<div class="muted" style="padding:20px;">此篩選條件下無項目。</div>'}
          </div>
        </div>

        <aside class="val-spec-col" style="max-height:100%;">
          ${selItem ? `
            <div class="val-spec-showcase">${ico(selItem.icon, 'xl')}</div>
            <h3 class="val-spec-name" style="color:${selItem.color || 'var(--rpg-gold-bright)'}">${selItem.name}</h3>
            <div class="val-spec-sub">${selOwned ? '已永久收錄於藏品庫' : `售價 ${selItem.goldPrice} 金幣`}</div>
            <div class="val-spec-rule"></div>
            <div class="val-spec-table">
              <div class="val-spec-row"><span>分類</span><b>${sub === 'perk' ? '角色天賦 Perk' : sub === 'spell' ? '戰術法術 [4·5·6]' : '唯一能力物品'}</b></div>
              <div class="val-spec-row"><span>佔用負重</span><b>${selItem.cost} Cost</b></div>
              <div class="val-spec-row"><span>商會售價</span><b>${selOwned ? '已購入' : `${selItem.goldPrice} 金幣`}</b></div>
              ${selItem.cd ? `<div class="val-spec-row"><span>冷卻時間</span><b>${selItem.cd} 秒</b></div>` : ''}
              ${selItem.manaCost ? `<div class="val-spec-row"><span>魔力消耗</span><b>${selItem.manaCost} Mana</b></div>` : ''}
            </div>
            <div class="val-spec-abilities">
              <div class="val-spec-ab"><span class="ab-trig">【效果說明】</span><div>${selItem.desc}</div></div>
            </div>
            <div class="val-spec-actions">
              ${!selOwned
                ? `<button class="rpg-btn gold" id="btn-store-buy" data-buy="${sub}:${selItem.id}">${ico('ico_gold', 'xs')} 支付 ${selItem.goldPrice} 金幣購買</button>`
                : `<button class="rpg-btn" disabled>✓ 已永久擁有</button>
                   <button class="rpg-btn gold" data-go-char-perks="1">前往角色天賦頁裝備 ▸</button>`
              }
            </div>
          ` : ''}
        </aside>
      </div>
    </div>
  `;

  container.querySelectorAll('[data-go-page]').forEach(el => el.onclick = () => ui._switchMetaTab(el.dataset.goPage));
  container.querySelectorAll('[data-go-char-perks]').forEach(el => el.onclick = () => {
    ui.activeCharSub = 'perks';
    ui.charPerkSub = sub;
    ui._switchMetaTab('character');
  });
  container.querySelectorAll('[data-store-cat]').forEach(btn => btn.onclick = () => {
    ui.storeCat = btn.dataset.storeCat;
    ui.renderMetaHub();
  });
  container.querySelectorAll('[data-store-own]').forEach(btn => btn.onclick = () => {
    ui.storeOwnedFilter = btn.dataset.storeOwn;
    ui.renderMetaHub();
  });
  container.querySelectorAll('[data-store-insp]').forEach(el => el.onclick = () => {
    const [s, id] = el.dataset.storeInsp.split(':');
    ui.inspectedShop = { sub: s, id };
    ui.renderMetaHub();
  });
  const buyBtn = container.querySelector('#btn-store-buy');
  if (buyBtn) {
    buyBtn.onclick = () => {
      const [s, id] = buyBtn.dataset.buy.split(':');
      ui._buyShopItemOnly(s, id);
    };
  }
}

// ============================================================================
// 4. DEDICATED MULTIPLAYER ROOM SUB-PAGE (多人連線整備室 Co-op Room)
// ============================================================================
export function renderCoopRoomPage(ui, container) {
  const meta = ui.meta;
  const lo = meta.startingLoadout;
  const costUsed = computeLoadoutCost(lo);
  const ult = ULTIMATE_MAP[meta.selectedUltimate] || ULTIMATES[0];
  const reqXp = getMetaXpRequired(meta.metaLevel);
  const myColorIdx = ui.net.connected ? (ui.net.localColorIdx ?? 0) : 0;
  const roster = ui.net.connected ? (ui.net.roster || []) : [];
  const owner = roster.find(r => r.isHost);

  const myGearIcons = [
    ...(lo.mainWeapons.length > 0 ? lo.mainWeapons.map(id => WEAPON_MAP[id]?.sprite).filter(Boolean) : ['wpn_fist']),
    ...lo.offhands.map(id => WEAPON_MAP[id]?.sprite).filter(Boolean),
    ult.icon
  ].slice(0, 5);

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
  if (ui.net.connected) {
    for (let i = 0; i < 5; i++) {
      const mem = roster[i];
      if (mem) {
        const isMe = mem.playerId === ui.net.playerId;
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
        if (ui.net.isHost && aiIdx < ui.aiCompanions && aiDefs[aiIdx]) {
          const ai = aiDefs[aiIdx];
          const aiUlt = ULTIMATE_MAP[ai.ultId] || ULTIMATES[0];
          pedestals.push(`
            <div class="party-pedestal" style="border-top:3px solid var(--rpg-gold)">
              ${renderPedestalPortrait(aiUlt)}
              <div class="pedestal-name">${ai.name}</div>
              <div class="pedestal-role">${ai.role}</div>
              <div class="pedestal-gear-row">${ico(ai.wpn, 'xs')}${ico(ai.off, 'xs')}</div>
              <span class="pedestal-ready">✓ 傭兵補位</span>
            </div>
          `);
        } else {
          pedestals.push(`
            <div class="party-pedestal empty">
              <div class="pedestal-avatar">${ico('cat_shield', 'md')}</div>
              <div class="pedestal-name muted">空位 ${i + 1}</div>
              <div class="pedestal-role">分享房號 [${ui.net.roomCode}] 邀請好友</div>
              <div class="pedestal-gear-row"><span class="muted">等待加入...</span></div>
            </div>
          `);
        }
      }
    }
  } else {
    pedestals.push(`
      <div class="party-pedestal is-me is-host" style="border-top:3px solid ${PLAYER_COLORS[0]}">
        ${renderPedestalPortrait(ult)}
        <div class="pedestal-name" style="color:${PLAYER_COLORS[0]}">${meta.playerName} (你)</div>
        <div class="pedestal-role">尚未建立或加入房間</div>
        <div class="pedestal-gear-row">${myGearIcons.map(g => ico(g, 'xs')).join('')}</div>
        <span class="pedestal-ready">準備連線</span>
      </div>
    `);
    for (let i = 1; i < 5; i++) {
      pedestals.push(`
        <div class="party-pedestal empty">
          <div class="pedestal-avatar">${ico('cat_shield', 'md')}</div>
          <div class="pedestal-name muted">隊友席位 ${i + 1}</div>
          <div class="pedestal-role">於左側建立或加入多人房間</div>
          <div class="pedestal-gear-row"><span class="muted">等待連線</span></div>
        </div>
      `);
    }
  }

  const canStart = ui.net.connected && ui.net.isHost;
  const totalPartyCount = ui.net.connected
    ? Math.min(5, roster.length + (ui.net.isHost ? ui.aiCompanions : 0))
    : 1;
  const startBtnText = !ui.net.connected
    ? '請先於左側建立或加入房間'
    : ui.net.isHost
      ? `房主出征 · 開始多人遊戲 (${totalPartyCount}/5)`
      : `等待房主 (${owner?.name || '領隊'}) 開始`;

  const roomMode = ui.lobbyMode === 'join' ? 'join' : 'host';
  const roomControlHtml = ui.net.connected
    ? `
      <div class="lobby-card gilded">
        <div class="lobby-card-title">
          <span>◇ ${ui.net.isHost ? '隊伍房間控制 · HOST' : '已加入連線隊伍'}</span>
          <span style="font-size:11px;color:#aef0d4;">● 連線中</span>
        </div>
        <div class="lobby-code-hero">
          <div>
            <div class="muted" style="font-size:10.5px;letter-spacing:1px;">ROOM CODE · 集結房號</div>
            <strong>${ui.net.roomCode}</strong>
          </div>
          <button class="rpg-btn gold" id="btn-copy-room">複製房號</button>
        </div>
        <div id="lobby-conn-status" class="muted" style="margin-bottom:10px;line-height:1.45;">${ui.lobbyStatusText}</div>
        ${ui.net.isHost ? `
          <div style="font-size:11.5px;color:var(--rpg-gold);font-weight:700;margin-bottom:4px;">補位 AI 傭兵數量 (僅房主可調)</div>
          <div class="ai-pill-grid">
            ${[0, 1, 2, 4].map(n => `
              <button class="ai-pill-btn ${ui.aiCompanions === n ? 'active' : ''}" data-pick-ai="${n}">
                ${n === 0 ? '0 名 (純真人)' : `+${n} 名 AI 傭兵`}
              </button>
            `).join('')}
          </div>
        ` : `
          <div class="muted" style="padding:8px;background:rgba(8,19,26,0.72);border:1px solid var(--rpg-border);">
            等待隊伍領隊 (HOST) 啟動戰局，期間可隨時前往角色頁調整流派。
          </div>
        `}
        <button class="rpg-btn crimson" id="btn-lobby-leave" style="width:100%;margin-top:10px;">離開目前房間</button>
      </div>
    `
    : `
      <div class="lobby-card gilded">
        <div class="lobby-card-title"><span>◇ 建立或加入連線房間</span></div>
        <div class="lobby-mode-tabs" style="grid-template-columns:1fr 1fr;">
          <button class="lobby-mode-btn ${roomMode === 'host' ? 'active' : ''}" data-lobby-mode="host">建立房間</button>
          <button class="lobby-mode-btn ${roomMode === 'join' ? 'active' : ''}" data-lobby-mode="join">加入房間</button>
        </div>
        ${roomMode === 'host' ? `
          <div class="muted" style="margin-bottom:8px;line-height:1.45;">建立 1–5 人合作房間並成為 <b>領隊 HOST</b>，將房號分享給好友即可組隊開戰。</div>
          <div class="lobby-code-row">
            <input id="lobby-room-code" class="lobby-input" type="text" maxlength="8" value="${ui.roomCodeDraft}" placeholder="輸入自訂房號" style="text-transform:uppercase;letter-spacing:1.5px;" />
            <button class="rpg-btn" id="btn-rand-room">隨機</button>
          </div>
          <button class="rpg-btn gold" id="btn-lobby-host" style="width:100%;padding:10px;font-size:13.5px;">建立房間並成為房主</button>
        ` : `
          <div class="muted" style="margin-bottom:8px;line-height:1.45;">輸入房主提供的集結房號，立即加入多人隊伍大廳並同步開局。</div>
          <div class="lobby-code-row">
            <input id="lobby-room-code" class="lobby-input" type="text" maxlength="8" value="${ui.roomCodeDraft}" placeholder="輸入好友房號" style="text-transform:uppercase;letter-spacing:1.5px;" />
          </div>
          <button class="rpg-btn gold" id="btn-lobby-join" style="width:100%;padding:10px;font-size:13.5px;">加入好友隊伍房間</button>
        `}
        <div id="lobby-conn-status" class="muted" style="margin-top:9px;font-size:11px;">狀態：${ui.lobbyStatusText}</div>
        <details class="cloud-server-box" ${ui.net.getCustomServerUrl?.() ? 'open' : ''}>
          <summary>◇ 雲端連線伺服器設定 (Render / GitHub Pages)</summary>
          <div class="muted" style="font-size:10.5px;margin:5px 0 4px;">留空則自動連線同網域伺服器：</div>
          <div style="display:flex;gap:5px;">
            <input id="lobby-server-url" class="lobby-input" type="text" value="${ui.net.getCustomServerUrl?.() || ''}" placeholder="https://devas-chronicles.onrender.com" style="font-size:11px;padding:5px 7px;" />
            <button class="rpg-btn" id="btn-save-server-url" style="padding:4px 8px;font-size:11px;white-space:nowrap;">套用</button>
          </div>
        </details>
      </div>
    `;

  const isSplash = sub === 'details';
  container.innerHTML = `
    <div class="hsr-subpage ${isSplash ? 'is-details-splash' : ''}" style="--hero-col:${ult.color || '#d9c48e'}">
      ${isSplash ? `
        <div class="hsr-detail-splash-bg">
          <img class="splash-ambient" src="${ult.portrait}" alt="" />
          <img class="splash-hero-art" src="${ult.portrait}" alt="${ult.heroTitle || ult.name}" />
          <div class="splash-vignette"></div>
        </div>
      ` : ''}
      <header class="hsr-subpage-header">
        <div class="hsr-subpage-title">
          <span class="rpg-crest" style="width:28px;height:28px;">${ico('flag_blue', 'xs')}</span>
          <div>
            <small>MULTIPLAYER CO-OP · 1–5P ROOM</small>
            <strong>多人連線整備室</strong>
          </div>
        </div>
        <div class="hsr-subpage-actions">
          <button class="rpg-btn" data-go-page="character">${ico('hud_ult', 'xs')} 更換角色 / 流派</button>
          <button class="hsr-close-x" data-go-page="home" title="返回主頁">✕</button>
        </div>
      </header>

      <div class="hsr-coop-body">
        <div class="lobby-shell">
          <aside class="lobby-left-col">
            <div class="lobby-card">
              <div class="lobby-card-title">
                <span>◇ 出戰角色檔案</span>
                <span style="font-size:11px;color:#aef0d4;">Lv.${meta.metaLevel} (${Math.floor(meta.metaXp)}/${reqXp})</span>
              </div>
              <div class="lobby-profile-row">
                <div class="val-avatar-box"><img class="hero-px-preview" src="${getHeroIconUrl(ult.id, myColorIdx)}" alt="" /></div>
                <div style="flex:1;min-width:0;">
                  <div class="muted" style="font-size:10.5px;margin-bottom:3px;">冒險者名號</div>
                  <input id="lobby-player-name" class="lobby-input" type="text" maxlength="16" value="${meta.playerName}" />
                </div>
              </div>
            </div>
            ${roomControlHtml}
          </aside>

          <section class="lobby-main-stage">
            <div class="party-stage-card">
              <div class="lobby-card-title" style="margin-bottom:12px;">
                <span>◇ 多人小隊集結席位 (${totalPartyCount} / 5 人)</span>
                <span class="muted">${ui.net.connected ? `房間 [${ui.net.roomCode}]` : '未連線'}</span>
              </div>
              <div class="party-stage-grid">${pedestals.join('')}</div>
            </div>

            <div class="lobby-launch-deck">
              <div>
                <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">
                  <span style="font-size:12.5px;font-weight:700;color:var(--rpg-gold-bright);">◆ 當前出戰：${ult.heroTitle} · 負重 ${costUsed}/${ui._getMetaMaxCost()} Cost</span>
                  <button class="rpg-btn" data-go-page="character" style="padding:3px 10px;font-size:11px;">調整角色流派 ▸</button>
                </div>
                <div class="lobby-build-strip">
                  ${(lo.mainWeapons.length > 0 ? lo.mainWeapons.map(id => WEAPON_MAP[id]).filter(Boolean).map(w => `<span class="lobby-mini-slot">${ico(w.sprite, 'xs')}${w.name}</span>`) : [`<span class="lobby-mini-slot">${ico('wpn_fist', 'xs')}徒手拳擊</span>`]).join('')}
                  <span class="lobby-mini-slot" style="border-color:${ult.color}">${ico(ult.icon, 'xs')}[Q] ${ult.name.split(' ')[0]}</span>
                  <span class="lobby-mini-slot">${ico('cat_perk', 'xs')}天賦 ×${lo.perks.length}</span>
                </div>
              </div>
              <div>
                <button class="lobby-big-start-btn" id="btn-coop-start-run" ${canStart ? '' : 'disabled'}>
                  <span>${startBtnText}</span>
                </button>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  `;

  // Bind Multiplayer Room Events
  container.querySelectorAll('[data-go-page]').forEach(el => el.onclick = () => ui._switchMetaTab(el.dataset.goPage));

  const nameInput = container.querySelector('#lobby-player-name');
  if (nameInput) {
    nameInput.onchange = (e) => {
      const clean = e.target.value.trim().slice(0, 16) || '冒險者';
      meta.playerName = clean;
      saveMetaSave(meta);
      ui.net.localName = clean;
      if (ui.net.connected) ui.net.send({ type: 'update_profile', name: clean });
      ui.renderMetaHub();
    };
  }
  container.querySelectorAll('[data-lobby-mode]').forEach(btn => btn.onclick = () => {
    ui.lobbyMode = btn.dataset.lobbyMode;
    ui.renderMetaHub();
  });
  const codeInp = container.querySelector('#lobby-room-code');
  if (codeInp) {
    codeInp.oninput = (e) => {
      ui.roomCodeDraft = e.target.value.toUpperCase().replace(/[^A-Z0-9_-]/g, '').slice(0, 8);
      e.target.value = ui.roomCodeDraft;
    };
  }
  const randBtn = container.querySelector('#btn-rand-room');
  if (randBtn) {
    randBtn.onclick = () => {
      const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
      let code = '';
      for (let i = 0; i < 6; i++) code += chars[Math.floor(Math.random() * chars.length)];
      ui.roomCodeDraft = code;
      ui.renderMetaHub();
    };
  }
  const srvInp = container.querySelector('#lobby-server-url');
  const saveSrvBtn = container.querySelector('#btn-save-server-url');
  if (saveSrvBtn && srvInp) {
    saveSrvBtn.onclick = () => {
      const val = srvInp.value.trim();
      ui.net.setCustomServerUrl?.(val);
      ui.showToast(val ? `◆ 已設定雲端伺服器：${val}` : '◆ 已恢復預設同網域伺服器');
      ui.renderMetaHub();
    };
  }
  const hostBtn = container.querySelector('#btn-lobby-host');
  if (hostBtn) {
    hostBtn.onclick = () => {
      if (srvInp) ui.net.setCustomServerUrl?.(srvInp.value.trim());
      const code = (codeInp?.value.trim() || ui.roomCodeDraft || 'DEVAS1').toUpperCase();
      ui.roomCodeDraft = code;
      if (nameInput?.value.trim()) { meta.playerName = nameInput.value.trim().slice(0, 16); saveMetaSave(meta); }
      ui.net.connectRoom(code, meta.playerName, true, (st) => ui.setLobbyStatus(st), meta.selectedUltimate);
    };
  }
  const joinBtn = container.querySelector('#btn-lobby-join');
  if (joinBtn) {
    joinBtn.onclick = () => {
      if (srvInp) ui.net.setCustomServerUrl?.(srvInp.value.trim());
      const code = (codeInp?.value.trim() || ui.roomCodeDraft || 'DEVAS1').toUpperCase();
      ui.roomCodeDraft = code;
      if (nameInput?.value.trim()) { meta.playerName = nameInput.value.trim().slice(0, 16); saveMetaSave(meta); }
      ui.net.connectRoom(code, meta.playerName, false, (st) => ui.setLobbyStatus(st), meta.selectedUltimate);
    };
  }
  const leaveBtn = container.querySelector('#btn-lobby-leave');
  if (leaveBtn) {
    leaveBtn.onclick = () => {
      ui.net.disconnect();
      ui.setLobbyStatus('單人整備中');
      ui.renderMetaHub();
    };
  }
  const copyBtn = container.querySelector('#btn-copy-room');
  if (copyBtn) {
    copyBtn.onclick = () => {
      navigator.clipboard?.writeText(ui.net.roomCode || '').catch(() => {});
      ui.showToast(`◆ 已複製房號「${ui.net.roomCode}」`);
    };
  }
  container.querySelectorAll('[data-pick-ai]').forEach(btn => btn.onclick = () => {
    ui.aiCompanions = Number(btn.dataset.pickAi || 0);
    ui.renderMetaHub();
  });
  const startBtn = container.querySelector('#btn-coop-start-run');
  if (startBtn) {
    startBtn.onclick = () => {
      if (!ui.net.connected) return ui.showToast('◆ 請先建立或加入多人房間');
      if (!ui.net.isHost) return ui.showToast('◆ 只有隊伍領隊 (HOST) 可以開始遊戲');
      const runSeed = Math.floor(100000 + Math.random() * 899999);
      ui.net.requestHostStartRun(runSeed);
    };
  }
}

// ============================================================================
// 5. KEYBINDS SETTINGS SUB-PAGE
// ============================================================================
export function renderSettingsPage(ui, container) {
  const labels = [
    ['skillE', 'cat_weapon', '武器主動技 [單按 E / 雙擊 E]'],
    ['shieldBlock', 'cat_shield', '副手盾牌格擋 / 紅光完美格擋'],
    ['handSwap', 'wpn_torrent_dagger', '主手 ⇄ 副手快速互換'],
    ['offhandSwap', 'shd_iron', '副手槽 1 / 2 切換'],
    ['tactical1', 'cat_spell', '戰術法術/道具槽 1'],
    ['tactical2', 'cat_gadget', '戰術法術/道具槽 2'],
    ['tactical3', 'gdg_grenade', '戰術法術/道具槽 3'],
    ['ultimate', 'hud_ult', '施放終極大絕 Ultimate'],
    ['dash', 'ico_speed', '衝刺閃避 Dash'],
    ['ping', 'ico_ping', '方向箭頭標記 Ping (亦支援滑鼠中鍵 / Alt+左鍵)'],
    ['autoAttack', 'eff_sword', '自動攻擊開關'],
    ['autoAim', 'ico_arrow_buff', '自動瞄準開關'],
    ['buildMenu', 'bld_arrow_turret', '陣地建造選單'],
    ['craftMenu', 'bld_forge', '魔晶鍛造工坊'],
    ['backpack', 'ico_cost', '流派總覽與行囊面板'],
    ['perksMenu', 'cat_perk', '已解鎖天賦秘典獨立頁'],
    ['manaCharge', 'cat_mana', '長按突破 BaseMana 強行聚魔']
  ];
  const isSplash = sub === 'details';
  container.innerHTML = `
    <div class="hsr-subpage ${isSplash ? 'is-details-splash' : ''}" style="--hero-col:${ult.color || '#d9c48e'}">
      ${isSplash ? `
        <div class="hsr-detail-splash-bg">
          <img class="splash-ambient" src="${ult.portrait}" alt="" />
          <img class="splash-hero-art" src="${ult.portrait}" alt="${ult.heroTitle || ult.name}" />
          <div class="splash-vignette"></div>
        </div>
      ` : ''}
      <header class="hsr-subpage-header">
        <div class="hsr-subpage-title">
          <span class="rpg-crest" style="width:28px;height:28px;">${ico('cat_support', 'xs')}</span>
          <div>
            <small>SYSTEM SETTINGS · KEYBINDS</small>
            <strong>操作鍵位設定</strong>
          </div>
        </div>
        <div class="hsr-subpage-actions">
          <button class="hsr-close-x" data-go-page="home" title="返回主頁">✕</button>
        </div>
      </header>
      <div class="hsr-coop-body" style="max-width:860px;margin:0 auto;width:100%;">
        <div class="panel-card">
          <div class="stat-alloc-list">
            ${labels.map(([k, ic, title]) => `
              <div class="stat-alloc-row">
                <span style="display:inline-flex;align-items:center;gap:8px;">${ico(ic, 'sm')} ${title}</span>
                <button class="rpg-btn ${ui.capturingKeyFor === k ? 'gold' : ''}" data-rebind="${k}">
                  ${ui.capturingKeyFor === k ? '請按新鍵...' : ui.meta.keybinds[k]}
                </button>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  `;
  container.querySelectorAll('[data-go-page]').forEach(el => el.onclick = () => ui._switchMetaTab(el.dataset.goPage));
  container.querySelectorAll('[data-rebind]').forEach(b => b.onclick = () => {
    ui.capturingKeyFor = b.dataset.rebind;
    ui.renderMetaHub();
  });
}
