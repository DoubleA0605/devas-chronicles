// Entry Point: Devas Web Chronicles (HoloCure-style Survival Roguelike + Crystal Forging + Tactical Building + 1-5P Co-op)
import { initAllPixelSprites } from './graphics/pixelArt.js';
import { loadMetaSave } from './systems/metaSaveSystem.js';
import { CoopNetworkManager } from './net/multiplayer.js';
import { DevasUIController } from './ui/hudAndMenus.js';
import { DevasGameEngine } from './game.js';

function boot() {
  initAllPixelSprites();

  const canvas = document.getElementById('game-canvas');
  const minimapCanvas = document.getElementById('minimap-canvas');

  const resize = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;
  };
  window.addEventListener('resize', resize);
  resize();

  const meta = loadMetaSave();
  const net = new CoopNetworkManager();
  net.localName = meta.playerName;

  let engine = null;
  const ui = new DevasUIController(meta, net, (runOpts) => {
    engine.startNewRun(runOpts);
  });

  engine = new DevasGameEngine(canvas, minimapCanvas, meta, net, {
    updateHud: (g) => ui.updateHud(g),
    togglePanel: (name) => ui.togglePanel(name),
    closeAllPanels: () => ui.closeAllPanels(),
    showLevelUpModal: (cards, lv) => ui.showLevelUpModal(cards, lv),
    showSettlementScreen: (sum) => ui.showSettlementScreen(sum),
    showToast: (msg) => ui.showToast(msg),
    isCapturingKeybind: (ev) => ui.isCapturingKeybind(ev),
    onHostStartRun: (seed, roster) => ui._enterRunWithSeed(seed, roster)
  });

  ui.attachGame(engine);
  window.__DEVAS_GAME__ = engine;
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}

/* =========================================================================================
 * 📋 第二階段擴充建議清單 (Phase 2 Expansion Roadmap)
 * =========================================================================================
 * 1. 【原版職業預設套件與天賦樹 (Devas 6 Classes Integration)】
 *    - 導入原版六大職業（Fallen Saint 墮聖、Knight 騎士、Hunter 獵人、Vagabond 浪人、Professor 教授、Black Wizard 黑魔導）
 *      作為快速一鍵配裝模板與專屬外觀披風解鎖。
 * 2. 【Devas Survival 原版八木種鍛造前傳支線】
 *    - 整合 %addon.devas_survival 早期工藝樹（樹皮、木柄、燧石鑿刀，以及橡木/樺木/杉木/櫻花木等八種木材色調變體武器）。
 * 3. 【多階段史詩遺跡副本與新神話武器】
 *    - 為四大生態域增設專屬地形機關（沙漠流沙、大宅迷宮、海島潮汐，致敬原版 Hill / Desert / Mansion / Island / Meki 地圖），
 *      並設計對應多階段形態轉換的團隊機制型首領。
 * 4. 【進階建築自動化與元素連鎖陣地】
 *    - 新增「魔晶傳送帶」、「元素增幅稜鏡塔（折射法杖光束）」與「隨身碟藍圖一鍵建造（致敬原版 USB 系統）」。
 * 5. 【權威伺服器同步與雲端存檔匯出/匯入】
 *    - 將 server.mjs 升級為完整伺服器端怪物權威模擬、房間列表大廳，並支援將局外存檔匯出為加密「Devas USB 配置碼」跨裝置分享。
 * 6. 【程序化 WebAudio 復古晶片音效與粒子等級設定】
 *    - 使用 Web Audio API 合成拉弓滿蓄清脆鐘聲（還原原版 Bell Chime）、完美格擋金屬鏗鏘聲與元素反應爆鳴音效，
 *      並實作原版 Particle Level 1~5 特效密度調節。
 * ========================================================================================= */
