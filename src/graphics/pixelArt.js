// Enhanced Pixel Art & Authentic Devas-Resource-Pack Asset Engine (imageSmoothingEnabled = false)
import { ELEMENTS } from '../constants.js';
import { PACK_ASSETS } from '../data/packAssets.js';

const spriteCache = new Map();
const flashCache = new Map();
const iconUrlCache = new Map();

// Pre-populate iconUrlCache with all baked Devas-Resource-Pack PNG Data URLs
for (const [k, uri] of Object.entries(PACK_ASSETS)) {
  iconUrlCache.set(k, uri);
}

function createCanvas(size = 64) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  return { c, ctx };
}

function p(ctx, x, y, w, h, color, scale = 2) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.floor(x) * scale, Math.floor(y) * scale, Math.ceil(w) * scale, Math.ceil(h) * scale);
}

function outlineCanvas(sourceCanvas, step = 2) {
  const size = sourceCanvas.width;
  const { c, ctx } = createCanvas(size);
  const sctx = sourceCanvas.getContext('2d');
  const img = sctx.getImageData(0, 0, size, size);
  const d = img.data;
  ctx.fillStyle = '#100e18';
  for (let y = 0; y < size; y += step) {
    for (let x = 0; x < size; x += step) {
      if (d[(y * size + x) * 4 + 3] > 20) continue;
      const neighbors = [[x - step, y], [x + step, y], [x, y - step], [x, y + step]];
      for (const [nx, ny] of neighbors) {
        if (nx >= 0 && nx < size && ny >= 0 && ny < size) {
          if (d[(ny * size + nx) * 4 + 3] > 120) {
            ctx.fillRect(x, y, step, step);
            break;
          }
        }
      }
    }
  }
  ctx.drawImage(sourceCanvas, 0, 0);
  return c;
}

function makeWhiteFlash(sourceCanvas) {
  const { c, ctx } = createCanvas(sourceCanvas.width);
  ctx.drawImage(sourceCanvas, 0, 0);
  ctx.globalCompositeOperation = 'source-in';
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, c.width, c.height);
  ctx.globalCompositeOperation = 'source-over';
  return c;
}

function registerProceduralSprite(key, drawFn, size = 64, withOutline = true, exportIcon = true) {
  const { c, ctx } = createCanvas(size);
  drawFn(ctx);
  const finalCanvas = withOutline ? outlineCanvas(c, size >= 96 ? 3 : 2) : c;
  spriteCache.set(key, finalCanvas);
  flashCache.set(key, makeWhiteFlash(finalCanvas));
  if (exportIcon && !iconUrlCache.has(key)) {
    iconUrlCache.set(key, finalCanvas.toDataURL('image/png'));
  }
  return finalCanvas;
}

function registerPackSprite(key, dataUri, size = 64) {
  const { c, ctx } = createCanvas(size);
  spriteCache.set(key, c);
  flashCache.set(key, c);
  const img = new Image();
  const apply = () => {
    ctx.clearRect(0, 0, size, size);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(img, 0, 0, size, size);
    flashCache.set(key, makeWhiteFlash(c));
  };
  img.onload = apply;
  img.src = dataUri;
  if (img.complete && img.naturalWidth > 0) apply();
}

export function getSprite(key) {
  return spriteCache.get(key) || spriteCache.get('wpn_fist') || spriteCache.get('slime_water');
}

export function getFlashSprite(key) {
  return flashCache.get(key) || getSprite(key);
}

export function getIconUrl(key) {
  return iconUrlCache.get(key) || iconUrlCache.get('cat_weapon') || '';
}

export function initAllPixelSprites() {
  if (spriteCache.size > 0) return;

  // 0. Load ALL Authentic Devas-Resource-Pack Baked Models & Textures
  for (const [key, uri] of Object.entries(PACK_ASSETS)) {
    const sz = key.startsWith('eff_') || key.startsWith('cat_') || key.startsWith('ico_') || key.startsWith('kanji_') ? 32 : 64;
    registerPackSprite(key, uri, sz);
  }

  // 1. RICH SHADED BIOME GROUND TILES (64x64)
  const biomes = [
    { key: 'tile_grass',  base: '#2b5332', c1: '#33613b', c2: '#234529', blade: '#529e50', dot: '#86d66b' },
    { key: 'tile_forest', base: '#1b3828', c1: '#224532', c2: '#142b1f', blade: '#357350', dot: '#4fd1c5' },
    { key: 'tile_mine',   base: '#34323d', c1: '#3e3c4a', c2: '#282630', blade: '#555366', dot: '#90cdf4' },
    { key: 'tile_ruin',   base: '#251d33', c1: '#302642', c2: '#1b1526', blade: '#4c3a6e', dot: '#b794f4' }
  ];
  for (const b of biomes) {
    registerProceduralSprite(b.key, (ctx) => {
      p(ctx, 0, 0, 32, 32, b.base);
      const patches = [[2,3,5,4],[14,2,6,3],[23,8,5,5],[6,14,7,4],[18,17,6,4],[3,25,6,4],[22,25,6,5]];
      patches.forEach(([x, y, w, h], i) => p(ctx, x, y, w, h, i % 2 === 0 ? b.c1 : b.c2));
      const tufts = [[5,6],[11,11],[26,5],[8,21],[19,13],[27,21],[14,28]];
      tufts.forEach(([x, y], i) => {
        p(ctx, x, y, 1, 2, b.blade);
        if (i % 3 === 0) p(ctx, x + 1, y, 1, 1, b.dot);
      });
      if (b.key === 'tile_ruin') {
        p(ctx, 0, 0, 32, 1, '#392d52');
        p(ctx, 0, 0, 1, 32, '#392d52');
        p(ctx, 15, 15, 2, 2, '#6b46c1');
      } else if (b.key === 'tile_mine') {
        p(ctx, 15, 8, 3, 2, '#4a5568');
        p(ctx, 7, 24, 4, 2, '#4a5568');
      }
    }, 64, false, false);
  }

  // 2. COMPLEMENTARY WEAPON / SHIELD / UI PIXEL ICONS (Fist, Mace, Heavy Bow, Extra Shields, Materials, Stats)
  // Fist (徒手 1 DMG, 0 Cost)
  registerProceduralSprite('wpn_fist', (ctx) => {
    p(ctx, 9, 12, 14, 11, '#d69e2e');
    p(ctx, 10, 9, 3, 4, '#fbd38d');
    p(ctx, 14, 8, 3, 5, '#fbd38d');
    p(ctx, 18, 9, 3, 4, '#fbd38d');
    p(ctx, 21, 11, 3, 4, '#ecc94b');
    p(ctx, 8, 14, 3, 5, '#fbd38d');
    p(ctx, 10, 21, 12, 5, '#744210');
    p(ctx, 12, 22, 8, 2, '#ecc94b');
  });

  registerProceduralSprite('wpn_mace', (ctx) => {
    for (let i = 0; i < 13; i++) p(ctx, 6 + i, 25 - i, 2, 2, '#744210');
    p(ctx, 16, 5, 10, 10, '#4a5568');
    p(ctx, 17, 6, 8, 8, '#a0aec0');
    p(ctx, 19, 8, 4, 4, '#edf2f7');
    p(ctx, 15, 4, 2, 2, '#e2e8f0');
    p(ctx, 25, 4, 2, 2, '#e2e8f0');
    p(ctx, 25, 14, 2, 2, '#e2e8f0');
  });

  registerProceduralSprite('wpn_heavy_bow', (ctx) => {
    p(ctx, 9, 5, 2, 22, '#cbd5e0');
    p(ctx, 11, 4, 7, 3, '#4a5568');
    p(ctx, 17, 7, 5, 18, '#718096');
    p(ctx, 19, 9, 3, 14, '#cbd5e0');
    p(ctx, 11, 25, 7, 3, '#4a5568');
    p(ctx, 8, 15, 15, 2, '#ecc94b');
  });

  const extraShields = [
    { key: 'shd_bone',    c1: '#edf2f7', c2: '#cbd5e0', rim: '#718096' },
    { key: 'shd_rattan',  c1: '#975a16', c2: '#68d391', rim: '#744210' },
    { key: 'shd_bedrock', c1: '#2d3748', c2: '#4a5568', rim: '#1a202c' },
    { key: 'shd_mega',    c1: '#718096', c2: '#ecc94b', rim: '#2d3748' }
  ];
  for (const s of extraShields) {
    registerProceduralSprite(s.key, (ctx) => {
      p(ctx, 8, 5, 16, 17, s.rim);
      p(ctx, 10, 7, 12, 13, s.c1);
      p(ctx, 13, 9, 6, 9, s.c2);
      p(ctx, 10, 22, 12, 5, s.rim);
      p(ctx, 12, 22, 8, 3, s.c1);
    });
  }

  // Pixel Material & Stat Icons (32x32 / 64x64 — replaces ALL emojis!)
  registerProceduralSprite('mat_wood', (ctx) => {
    p(ctx, 5, 11, 22, 10, '#975a16');
    p(ctx, 7, 13, 18, 6, '#b7791f');
    p(ctx, 23, 11, 5, 10, '#fbd38d');
    p(ctx, 25, 14, 2, 4, '#975a16');
  });
  registerProceduralSprite('mat_stone', (ctx) => {
    p(ctx, 6, 10, 20, 14, '#718096');
    p(ctx, 8, 8, 15, 12, '#a0aec0');
    p(ctx, 10, 10, 7, 4, '#e2e8f0');
  });
  registerProceduralSprite('mat_iron', (ctx) => {
    p(ctx, 6, 11, 20, 10, '#a0aec0');
    p(ctx, 8, 9, 16, 10, '#e2e8f0');
    p(ctx, 10, 11, 10, 3, '#ffffff');
  });
  registerProceduralSprite('mat_bone', (ctx) => {
    p(ctx, 6, 7, 5, 5, '#edf2f7');
    p(ctx, 21, 20, 5, 5, '#edf2f7');
    for (let i = 0; i < 12; i++) p(ctx, 9 + i, 10 + i, 4, 3, '#e2e8f0');
  });
  for (const [ek, el] of Object.entries(ELEMENTS)) {
    registerProceduralSprite(`mat_crystal_${ek}`, (ctx) => {
      p(ctx, 12, 4, 8, 24, el.color);
      p(ctx, 8, 10, 16, 14, el.color);
      p(ctx, 14, 6, 3, 14, '#ffffff');
    });
  }

  // Gemstones, Tools & Coins
  registerProceduralSprite('ico_gold', (ctx) => {
    p(ctx, 7, 7, 18, 18, '#d69e2e');
    p(ctx, 9, 9, 14, 14, '#f6e05e');
    p(ctx, 14, 11, 4, 10, '#b7791f');
  });
  registerProceduralSprite('ico_cost', (ctx) => {
    p(ctx, 10, 5, 12, 22, '#38a169');
    p(ctx, 7, 9, 18, 14, '#48bb78');
    p(ctx, 12, 8, 5, 10, '#9ae6b4');
  });
  registerProceduralSprite('ico_ruby', (ctx) => {
    p(ctx, 9, 7, 14, 18, '#e0115f');
    p(ctx, 12, 9, 5, 8, '#feb2b2');
  });
  registerProceduralSprite('ico_sapphire', (ctx) => {
    p(ctx, 9, 7, 14, 18, '#2b6cb0');
    p(ctx, 12, 9, 5, 8, '#90cdf4');
  });
  registerProceduralSprite('ico_topaz', (ctx) => {
    p(ctx, 9, 7, 14, 18, '#d69e2e');
    p(ctx, 12, 9, 5, 8, '#fefcbf');
  });
  registerProceduralSprite('ico_aquamarine', (ctx) => {
    p(ctx, 8, 6, 16, 20, '#38b2ac');
    p(ctx, 11, 9, 6, 9, '#e6fffa');
  });
  registerProceduralSprite('ico_prism', (ctx) => {
    p(ctx, 13, 5, 6, 22, '#edf2f7');
    p(ctx, 9, 11, 14, 12, '#90cdf4');
    p(ctx, 12, 13, 4, 6, '#f687b3');
    p(ctx, 16, 13, 4, 6, '#68d391');
  });
  registerProceduralSprite('ico_whetstone', (ctx) => {
    p(ctx, 6, 12, 20, 9, '#718096');
    p(ctx, 8, 10, 16, 6, '#cbd5e0');
  });
  registerProceduralSprite('ico_feather', (ctx) => {
    for (let i = 0; i < 14; i++) p(ctx, 8 + i, 23 - i, 4, 3, '#68d391');
    for (let i = 0; i < 12; i++) p(ctx, 9 + i, 23 - i, 1, 1, '#ffffff');
  });
  registerProceduralSprite('ico_speed', (ctx) => {
    p(ctx, 10, 8, 10, 12, '#4fd1c5');
    p(ctx, 10, 18, 16, 6, '#81e6d9');
    p(ctx, 4, 11, 5, 2, '#f6e05e');
    p(ctx, 3, 16, 6, 2, '#f6e05e');
  });
  registerProceduralSprite('ico_stamina', (ctx) => {
    p(ctx, 14, 4, 7, 10, '#f6e05e');
    p(ctx, 10, 13, 12, 5, '#ecc94b');
    p(ctx, 11, 18, 7, 10, '#f6e05e');
  });

  // Directional Arrow Ping Icon
  registerProceduralSprite('ico_ping', (ctx) => {
    p(ctx, 13, 3, 6, 12, '#ffd700');
    p(ctx, 8, 12, 16, 4, '#ffd700');
    p(ctx, 10, 16, 12, 3, '#f6ad55');
    p(ctx, 13, 19, 6, 4, '#ed8936');
    p(ctx, 7, 25, 18, 3, '#63b3ed');
  });

  // 3. PLAYERS (5 Co-op Palettes, Detailed Shaded Adventurers)
  const playerColors = [
    { id: 0, cape: '#2b6cb0', trim: '#63b3ed', hair: '#ecc94b' },
    { id: 1, cape: '#c53030', trim: '#fc8181', hair: '#edf2f7' },
    { id: 2, cape: '#2f855a', trim: '#68d391', hair: '#fbd38d' },
    { id: 3, cape: '#805ad5', trim: '#b794f4', hair: '#feb2b2' },
    { id: 4, cape: '#d69e2e', trim: '#f6e05e', hair: '#4fd1c5' }
  ];
  for (const pc of playerColors) {
    for (let frame = 0; frame < 2; frame++) {
      registerProceduralSprite(`player_${pc.id}_${frame}`, (ctx) => {
        const bob = frame === 1 ? 1 : 0;
        p(ctx, 9, 27, 14, 3, 'rgba(0,0,0,0.38)');
        p(ctx, 8, 13 + bob, 16, 12, pc.cape);
        p(ctx, 9, 23 + bob, 14, 2, pc.trim);
        p(ctx, 11, 24 + (frame === 0 ? 0 : -1), 4, 4, '#4a3525');
        p(ctx, 17, 24 + (frame === 1 ? 0 : -1), 4, 4, '#4a3525');
        p(ctx, 11, 13 + bob, 10, 10, '#2d3748');
        p(ctx, 12, 14 + bob, 8, 7, '#a0aec0');
        p(ctx, 14, 15 + bob, 4, 4, '#edf2f7');
        p(ctx, 11, 20 + bob, 10, 2, '#744210');
        p(ctx, 15, 20 + bob, 2, 2, '#ecc94b');
        p(ctx, 11, 5 + bob, 10, 9, '#fbd38d');
        p(ctx, 10, 3 + bob, 12, 4, pc.hair);
        p(ctx, 9, 5 + bob, 3, 6, pc.hair);
        p(ctx, 20, 5 + bob, 3, 6, pc.hair);
        p(ctx, 13, 9 + bob, 2, 2, '#1a202c');
        p(ctx, 18, 9 + bob, 2, 2, '#1a202c');
      }, 64, true, frame === 0);
    }
  }

  registerProceduralSprite('mount_pegasus', (ctx) => {
    p(ctx, 6, 16, 20, 8, '#f7fafc');
    p(ctx, 21, 9, 6, 9, '#edf2f7');
    p(ctx, 24, 8, 5, 4, '#e2e8f0');
    p(ctx, 12, 14, 9, 4, '#ecc94b');
    p(ctx, 8, 24, 3, 5, '#cbd5e0');
    p(ctx, 21, 24, 3, 5, '#cbd5e0');
    p(ctx, 10, 10, 8, 6, '#fff570');
  }, 64, true, false);

  registerProceduralSprite('summon_bee', (ctx) => {
    p(ctx, 11, 13, 10, 6, '#ecc94b');
    p(ctx, 13, 13, 2, 6, '#1a202c');
    p(ctx, 17, 13, 2, 6, '#1a202c');
    p(ctx, 13, 8, 6, 5, '#bee3f8');
  }, 64, true, false);

  // 4. RESOURCE NODES & BUILDINGS (64x64)
  registerProceduralSprite('res_tree_oak', (ctx) => {
    p(ctx, 13, 19, 6, 10, '#744210');
    p(ctx, 6, 7, 20, 14, '#276749');
    p(ctx, 8, 4, 16, 13, '#38a169');
    p(ctx, 11, 5, 8, 6, '#68d391');
  });
  registerProceduralSprite('res_tree_mist', (ctx) => {
    p(ctx, 13, 19, 6, 10, '#44337a');
    p(ctx, 7, 6, 18, 15, '#285e61');
    p(ctx, 10, 3, 12, 11, '#38b2ac');
    p(ctx, 12, 5, 6, 5, '#81e6d9');
  });
  registerProceduralSprite('res_stone', (ctx) => {
    p(ctx, 5, 14, 22, 13, '#4a5568');
    p(ctx, 8, 10, 16, 13, '#718096');
    p(ctx, 10, 11, 9, 6, '#a0aec0');
    p(ctx, 12, 12, 4, 2, '#e2e8f0');
  });
  registerProceduralSprite('res_iron', (ctx) => {
    p(ctx, 5, 13, 22, 14, '#4a5568');
    p(ctx, 8, 9, 16, 14, '#718096');
    p(ctx, 10, 13, 4, 3, '#edf2f7');
    p(ctx, 17, 11, 5, 4, '#fbd38d');
    p(ctx, 14, 19, 5, 3, '#edf2f7');
  });
  for (const [ek, el] of Object.entries(ELEMENTS)) {
    registerProceduralSprite(`res_crystal_${ek}`, (ctx) => {
      p(ctx, 6, 22, 20, 6, '#2d3748');
      p(ctx, 12, 4, 8, 20, el.color);
      p(ctx, 7, 10, 6, 14, el.color);
      p(ctx, 19, 9, 6, 15, el.color);
      p(ctx, 14, 6, 2, 11, '#ffffff');
      p(ctx, 9, 12, 2, 7, '#ffffff');
    });
  }

  registerProceduralSprite('bld_campfire', (ctx) => {
    p(ctx, 7, 22, 18, 4, '#744210');
    p(ctx, 9, 20, 14, 5, '#975a16');
    p(ctx, 10, 9, 12, 12, '#ff4d36');
    p(ctx, 12, 12, 8, 9, '#ecc94b');
    p(ctx, 14, 14, 4, 6, '#ffffff');
  });
  registerProceduralSprite('bld_forge', (ctx) => {
    p(ctx, 5, 18, 22, 10, '#2d3748');
    p(ctx, 7, 12, 18, 7, '#718096');
    p(ctx, 9, 10, 14, 3, '#e2e8f0');
    p(ctx, 13, 3, 6, 6, '#36d6ff');
    p(ctx, 15, 4, 2, 3, '#ffffff');
  });
  registerProceduralSprite('bld_fence', (ctx) => {
    p(ctx, 4, 7, 5, 21, '#975a16');
    p(ctx, 23, 7, 5, 21, '#975a16');
    p(ctx, 2, 11, 28, 4, '#d69e2e');
    p(ctx, 2, 19, 28, 4, '#d69e2e');
  });
  registerProceduralSprite('bld_wall', (ctx) => {
    p(ctx, 3, 6, 26, 22, '#2d3748');
    p(ctx, 5, 8, 10, 8, '#a0aec0');
    p(ctx, 17, 8, 10, 8, '#718096');
    p(ctx, 5, 18, 22, 8, '#718096');
    p(ctx, 13, 12, 6, 6, '#63b3ed');
  });
  registerProceduralSprite('bld_bedrock_wall', (ctx) => {
    // Obsidian-dark reinforced bedrock bastion with glowing purple-gray seams & steel rivets
    p(ctx, 2, 4, 28, 24, '#0f1117');
    p(ctx, 4, 6, 24, 20, '#1e2430');
    p(ctx, 5, 7, 10, 8, '#2d3748');
    p(ctx, 17, 7, 10, 8, '#171923');
    p(ctx, 5, 17, 10, 8, '#171923');
    p(ctx, 17, 17, 10, 8, '#2d3748');
    p(ctx, 11, 11, 10, 10, '#4a5568');
    p(ctx, 13, 13, 6, 6, '#9f7aea');
    p(ctx, 15, 15, 2, 2, '#e9d8fd');
    // Corner rivets
    p(ctx, 4, 6, 2, 2, '#cbd5e0');
    p(ctx, 26, 6, 2, 2, '#cbd5e0');
    p(ctx, 4, 24, 2, 2, '#cbd5e0');
    p(ctx, 26, 24, 2, 2, '#cbd5e0');
  });
  registerProceduralSprite('bld_tree_cutter', (ctx) => {
    // Automated Timber Sawmill: oak frame + spinning silver circular sawblade + stacked logs
    p(ctx, 4, 17, 24, 11, '#744210');
    p(ctx, 6, 19, 20, 7, '#b7791f');
    p(ctx, 10, 7, 12, 12, '#cbd5e0');
    p(ctx, 12, 5, 8, 16, '#e2e8f0');
    p(ctx, 8, 9, 16, 8, '#a0aec0');
    p(ctx, 14, 11, 4, 4, '#2d3748');
    p(ctx, 15, 12, 2, 2, '#f6e05e');
    // Fresh cut green leaf & log accents
    p(ctx, 4, 13, 5, 4, '#48bb78');
    p(ctx, 23, 13, 5, 4, '#68d391');
  });
  registerProceduralSprite('bld_stone_miner', (ctx) => {
    // Automated Stone Quarry Extractor: steel derrick + heavy pickaxe jackhammer + stone hopper
    p(ctx, 4, 18, 24, 10, '#4a5568');
    p(ctx, 6, 20, 20, 6, '#718096');
    p(ctx, 9, 8, 14, 11, '#a0aec0');
    p(ctx, 11, 10, 10, 7, '#2d3748');
    // Jackhammer piston & ore light
    p(ctx, 14, 4, 4, 16, '#e2e8f0');
    p(ctx, 12, 4, 8, 3, '#ecc94b');
    p(ctx, 13, 21, 6, 6, '#cbd5e0');
    p(ctx, 15, 24, 2, 4, '#63b3ed');
  });
  registerProceduralSprite('bld_arrow_turret', (ctx) => {
    p(ctx, 8, 16, 16, 12, '#744210');
    p(ctx, 10, 10, 12, 8, '#b7791f');
    p(ctx, 5, 8, 22, 4, '#cbd5e0');
    p(ctx, 15, 3, 2, 11, '#ecc94b');
  });
  for (const ek of ['fire', 'water', 'wind', 'earth']) {
    const col = ELEMENTS[ek].color;
    registerProceduralSprite(`bld_tower_${ek}`, (ctx) => {
      p(ctx, 8, 18, 16, 10, '#2d3748');
      p(ctx, 10, 12, 12, 8, '#4a5568');
      p(ctx, 10, 3, 12, 11, col);
      p(ctx, 14, 5, 4, 6, '#ffffff');
    });
  }
  registerProceduralSprite('bld_totem', (ctx) => {
    p(ctx, 10, 8, 12, 20, '#6b46c1');
    p(ctx, 6, 11, 20, 5, '#ecc94b');
    p(ctx, 12, 3, 8, 7, '#63b3ed');
  });
  registerProceduralSprite('bld_drill', (ctx) => {
    p(ctx, 6, 7, 20, 14, '#d69e2e');
    p(ctx, 9, 9, 14, 8, '#2d3748');
    p(ctx, 11, 21, 10, 8, '#cbd5e0');
    p(ctx, 14, 24, 4, 5, '#ffffff');
  });
  registerProceduralSprite('bld_altar', (ctx) => {
    p(ctx, 4, 20, 24, 8, '#1a202c');
    p(ctx, 7, 14, 18, 7, '#553c9a');
    p(ctx, 11, 4, 10, 10, '#cc1111');
    p(ctx, 14, 6, 4, 5, '#fff570');
  });

  // 5. MONSTERS (64x64)
  const slimes = [
    { key: 'slime_water', c1: '#36d6ff', c2: '#ebf8ff' },
    { key: 'slime_earth', c1: '#68d391', c2: '#c6f6d5' },
    { key: 'slime_fire',  c1: '#ff4d36', c2: '#fbd38d' }
  ];
  for (const s of slimes) {
    registerProceduralSprite(s.key, (ctx) => {
      p(ctx, 6, 14, 20, 12, s.c1);
      p(ctx, 9, 10, 14, 5, s.c1);
      p(ctx, 9, 12, 6, 3, s.c2);
      p(ctx, 11, 18, 3, 3, '#1a202c');
      p(ctx, 18, 18, 3, 3, '#1a202c');
    }, 64, true, false);
  }
  registerProceduralSprite('mob_goblin', (ctx) => {
    p(ctx, 10, 14, 12, 11, '#744210');
    p(ctx, 9, 6, 14, 9, '#48bb78');
    p(ctx, 5, 8, 4, 3, '#48bb78');
    p(ctx, 23, 8, 4, 3, '#48bb78');
    p(ctx, 12, 9, 2, 2, '#e53e3e');
    p(ctx, 18, 9, 2, 2, '#e53e3e');
    p(ctx, 22, 12, 4, 10, '#a0aec0');
  }, 64, true, false);
  registerProceduralSprite('mob_wind_sprite', (ctx) => {
    p(ctx, 9, 8, 14, 14, '#55ff66');
    p(ctx, 4, 11, 24, 6, '#9ae6b4');
    p(ctx, 12, 12, 3, 3, '#1a202c');
    p(ctx, 17, 12, 3, 3, '#1a202c');
  }, 64, true, false);
  registerProceduralSprite('mob_skeleton_mage', (ctx) => {
    p(ctx, 9, 13, 14, 14, '#553c9a');
    p(ctx, 11, 5, 10, 9, '#edf2f7');
    p(ctx, 13, 8, 2, 2, '#9b4dff');
    p(ctx, 17, 8, 2, 2, '#9b4dff');
    p(ctx, 24, 6, 3, 20, '#805ad5');
    p(ctx, 23, 4, 5, 5, '#ff4d36');
  }, 64, true, false);
  registerProceduralSprite('mob_golem', (ctx) => {
    p(ctx, 6, 8, 20, 18, '#718096');
    p(ctx, 3, 11, 6, 13, '#4a5568');
    p(ctx, 23, 11, 6, 13, '#4a5568');
    p(ctx, 11, 11, 4, 3, '#ba6630');
    p(ctx, 17, 11, 4, 3, '#ba6630');
    p(ctx, 13, 16, 6, 6, '#ecc94b');
  }, 64, true, false);
  registerProceduralSprite('mob_lux_sentinel', (ctx) => {
    p(ctx, 9, 7, 14, 19, '#ecc94b');
    p(ctx, 4, 9, 24, 6, '#fff570');
    p(ctx, 13, 11, 6, 6, '#ffffff');
  }, 64, true, false);
  registerProceduralSprite('mob_void_wraith', (ctx) => {
    p(ctx, 8, 6, 16, 20, '#322659');
    p(ctx, 10, 9, 12, 14, '#805ad5');
    p(ctx, 12, 11, 3, 3, '#ff4d36');
    p(ctx, 17, 11, 3, 3, '#ff4d36');
  }, 64, true, false);
  registerProceduralSprite('mob_wave_sensor', (ctx) => {
    p(ctx, 6, 10, 20, 12, '#2b6cb0');
    p(ctx, 9, 6, 14, 20, '#3182ce');
    p(ctx, 4, 13, 24, 6, '#ecc94b');
    p(ctx, 11, 11, 10, 10, '#fff570');
    p(ctx, 14, 13, 4, 6, '#1a202c');
    p(ctx, 15, 14, 2, 2, '#ff4d36');
  }, 64, true, false);

  // 6. EXPANDED 10 DISTINCT BOSSES (96x96 = 32x32 logical grid at scale 3)
  const bossDraws = {
    boss_colossus: (ctx) => {
      p(ctx, 5, 6, 22, 22, '#4a5568', 3);
      p(ctx, 2, 9, 6, 16, '#2d3748', 3);
      p(ctx, 24, 9, 6, 16, '#2d3748', 3);
      p(ctx, 9, 3, 14, 6, '#ff4d36', 3);
      p(ctx, 10, 12, 4, 3, '#fff570', 3);
      p(ctx, 18, 12, 4, 3, '#fff570', 3);
      p(ctx, 12, 18, 8, 7, '#36d6ff', 3);
    },
    boss_selene: (ctx) => {
      p(ctx, 8, 8, 16, 20, '#2a4365', 3);
      p(ctx, 4, 10, 24, 10, '#36d6ff', 3);
      p(ctx, 11, 4, 10, 8, '#ebf8ff', 3);
      p(ctx, 12, 8, 3, 2, '#9b4dff', 3);
      p(ctx, 17, 8, 3, 2, '#9b4dff', 3);
      p(ctx, 6, 2, 20, 3, '#fff570', 3);
    },
    boss_pegasus: (ctx) => {
      p(ctx, 4, 12, 24, 11, '#f7fafc', 3);
      p(ctx, 2, 5, 12, 9, '#fff570', 3);
      p(ctx, 18, 4, 9, 10, '#edf2f7', 3);
      p(ctx, 23, 2, 4, 4, '#ecc94b', 3);
      p(ctx, 11, 13, 10, 5, '#63b3ed', 3);
      p(ctx, 7, 23, 4, 6, '#cbd5e0', 3);
      p(ctx, 21, 23, 4, 6, '#cbd5e0', 3);
    },
    boss_muramasa: (ctx) => {
      p(ctx, 8, 8, 16, 20, '#1a202c', 3);
      p(ctx, 6, 4, 20, 6, '#9b4dff', 3);
      p(ctx, 9, 2, 3, 5, '#ff4d36', 3);
      p(ctx, 20, 2, 3, 5, '#ff4d36', 3);
      p(ctx, 11, 10, 3, 3, '#ff4d36', 3);
      p(ctx, 18, 10, 3, 3, '#ff4d36', 3);
      p(ctx, 25, 4, 4, 24, '#e53e3e', 3);
    },
    boss_jormungandr: (ctx) => {
      p(ctx, 5, 16, 22, 11, '#276749', 3);
      p(ctx, 8, 7, 16, 12, '#38a169', 3);
      p(ctx, 10, 3, 12, 6, '#68d391', 3);
      p(ctx, 11, 7, 3, 3, '#9b4dff', 3);
      p(ctx, 18, 7, 3, 3, '#9b4dff', 3);
      p(ctx, 12, 11, 2, 4, '#ffffff', 3);
      p(ctx, 18, 11, 2, 4, '#ffffff', 3);
    },
    boss_shamash: (ctx) => {
      p(ctx, 6, 7, 20, 21, '#b7791f', 3);
      p(ctx, 3, 3, 26, 5, '#fff570', 3);
      p(ctx, 9, 9, 14, 14, '#ecc94b', 3);
      p(ctx, 12, 12, 8, 8, '#ff4d36', 3);
      p(ctx, 14, 14, 4, 4, '#ffffff', 3);
    },
    boss_hive_queen: (ctx) => {
      p(ctx, 3, 8, 26, 9, '#bee3f8', 3);
      p(ctx, 8, 10, 16, 17, '#ecc94b', 3);
      p(ctx, 8, 14, 16, 3, '#1a202c', 3);
      p(ctx, 8, 20, 16, 3, '#1a202c', 3);
      p(ctx, 11, 4, 10, 7, '#d69e2e', 3);
      p(ctx, 12, 6, 3, 3, '#e53e3e', 3);
      p(ctx, 17, 6, 3, 3, '#e53e3e', 3);
    },
    boss_waltz: (ctx) => {
      p(ctx, 6, 10, 20, 18, '#553c9a', 3);
      p(ctx, 9, 13, 14, 15, '#9b4dff', 3);
      p(ctx, 11, 4, 10, 8, '#edf2f7', 3);
      p(ctx, 11, 6, 10, 3, '#1a202c', 3);
      p(ctx, 13, 7, 2, 2, '#f687b3', 3);
      p(ctx, 17, 7, 2, 2, '#f687b3', 3);
    },
    boss_destroyer_dragon: (ctx) => {
      p(ctx, 2, 8, 28, 12, '#742a2a', 3);
      p(ctx, 9, 7, 14, 20, '#1a202c', 3);
      p(ctx, 11, 3, 10, 8, '#cc1111', 3);
      p(ctx, 9, 1, 3, 4, '#ecc94b', 3);
      p(ctx, 20, 1, 3, 4, '#ecc94b', 3);
      p(ctx, 12, 6, 3, 2, '#fff570', 3);
      p(ctx, 17, 6, 3, 2, '#fff570', 3);
      p(ctx, 13, 13, 6, 8, '#ff4d36', 3);
    },
    boss_proto_destroyer: (ctx) => {
      p(ctx, 5, 5, 22, 22, '#1a202c', 3);
      p(ctx, 3, 11, 26, 10, '#cc1111', 3);
      p(ctx, 9, 9, 14, 14, '#742a2a', 3);
      p(ctx, 12, 12, 8, 8, '#fff570', 3);
      p(ctx, 14, 14, 4, 4, '#ffffff', 3);
    }
  };
  for (const [bKey, fn] of Object.entries(bossDraws)) {
    registerProceduralSprite(bKey, fn, 96, true, true);
  }
}
