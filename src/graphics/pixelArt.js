// HD Pixel Art, 16-Frame Hero Animator, Weapon Illustration Enhancer & Rich Biome Scenery Engine
import { ELEMENTS, RARITY } from '../constants.js';
import { PACK_ASSETS } from '../data/packAssets.js';
import { ULTIMATE_MAP } from '../data/items_perks.js';
import { drawKeyVisualHeroFrame } from './heroPixelArt.js';

const spriteCache = new Map();
const flashCache = new Map();
const iconUrlCache = new Map();
const heroFrameCache = new Map();
const weaponShowcaseCache = new Map();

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

// Native 1:1 HD pixel helper (for 64x64 high-density pixel art!)
function hd(ctx, x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.fillRect(Math.round(x), Math.round(y), Math.max(1, Math.round(w)), Math.max(1, Math.round(h)));
}

function shadeHex(hex, factor) {
  if (!hex || hex[0] !== '#' || hex.length < 7) return hex || '#888888';
  const r = Math.max(0, Math.min(255, Math.round(parseInt(hex.slice(1, 3), 16) * factor)));
  const g = Math.max(0, Math.min(255, Math.round(parseInt(hex.slice(3, 5), 16) * factor)));
  const b = Math.max(0, Math.min(255, Math.round(parseInt(hex.slice(5, 7), 16) * factor)));
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

function outlineCanvas(sourceCanvas, step = 2, inkColor = '#0d0b14') {
  const size = sourceCanvas.width;
  const { c, ctx } = createCanvas(size);
  const sctx = sourceCanvas.getContext('2d');
  const img = sctx.getImageData(0, 0, size, size);
  const d = img.data;
  ctx.fillStyle = inkColor;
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

function registerProceduralSprite(key, drawFn, size = 64, withOutline = true, exportIcon = true, outlineStep = null, forceIconOverwrite = false) {
  const { c, ctx } = createCanvas(size);
  drawFn(ctx);
  const step = outlineStep ?? (size >= 96 ? 3 : 2);
  const finalCanvas = withOutline ? outlineCanvas(c, step) : c;
  spriteCache.set(key, finalCanvas);
  flashCache.set(key, makeWhiteFlash(finalCanvas));
  if (exportIcon && (forceIconOverwrite || !iconUrlCache.has(key))) {
    iconUrlCache.set(key, finalCanvas.toDataURL('image/png'));
  }
  return finalCanvas;
}

function registerPackSprite(key, dataUri, size = 64) {
  const isWeapon = key.startsWith('wpn_') || key.startsWith('shd_');
  const targetSize = isWeapon ? 96 : size;
  const { c, ctx } = createCanvas(targetSize);
  spriteCache.set(key, c);
  flashCache.set(key, c);
  const img = new Image();
  const apply = () => {
    ctx.clearRect(0, 0, targetSize, targetSize);
    ctx.imageSmoothingEnabled = false;
    if (isWeapon) {
      // Enhanced HD weapon render: subtle warm/cool rim depth + razor-crisp upscale
      ctx.save();
      ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
      ctx.shadowBlur = 4;
      ctx.shadowOffsetY = 2;
      ctx.drawImage(img, 6, 6, targetSize - 12, targetSize - 12);
      ctx.restore();
      // Subtle top-left metallic sheen accent
      ctx.save();
      ctx.globalCompositeOperation = 'source-atop';
      const sheen = ctx.createLinearGradient(0, 0, targetSize, targetSize);
      sheen.addColorStop(0, 'rgba(255,255,255,0.22)');
      sheen.addColorStop(0.35, 'rgba(255,255,255,0)');
      sheen.addColorStop(0.7, 'rgba(255,255,255,0)');
      sheen.addColorStop(1, 'rgba(15,10,30,0.18)');
      ctx.fillStyle = sheen;
      ctx.fillRect(0, 0, targetSize, targetSize);
      ctx.restore();
    } else {
      ctx.drawImage(img, 0, 0, targetSize, targetSize);
    }
    flashCache.set(key, makeWhiteFlash(c));
    if (isWeapon) {
      weaponShowcaseCache.clear(); // Refresh showcase cards once async image finishes decoding
    }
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

// ===================== HD WEAPON ILLUSTRATION SHOWCASE RENDERER =====================
// Renders any weapon onto a rich 180x180 gilded fantasy illustration card with rarity aura,
// arcane geometry, elemental glow, dramatic rim lighting & metallic sparkle!
export function getWeaponShowcaseUrl(weapon, bladedElem = 'fire') {
  if (!weapon) return getIconUrl('wpn_fist');
  const sprKey = weapon.id === 'bladed_shield' ? `shd_bladed_${bladedElem}` : weapon.sprite;
  const cacheKey = `${weapon.id}:${sprKey}`;
  if (weaponShowcaseCache.has(cacheKey)) return weaponShowcaseCache.get(cacheKey);
  if (typeof document === 'undefined') return getIconUrl(sprKey);

  const S = 180;
  const { c, ctx } = createCanvas(S);
  ctx.imageSmoothingEnabled = true;

  const rCol = weapon.nameColor || RARITY[weapon.rarity]?.color || '#e2b857';
  const s = weapon.stats || {};
  let elemCol = rCol;
  for (const ek of ['fire', 'water', 'wind', 'earth', 'light', 'dark']) {
    if (s[`em_${ek}`] > 0) { elemCol = ELEMENTS[ek]?.color || rCol; break; }
  }
  if (weapon.id === 'bladed_shield') elemCol = ELEMENTS[bladedElem]?.color || rCol;

  // 1. Deep dark medieval velvet backdrop with radial rarity glow
  const bg = ctx.createRadialGradient(S / 2, S / 2, 10, S / 2, S / 2, S * 0.54);
  bg.addColorStop(0, elemCol + '42');
  bg.addColorStop(0.55, rCol + '1a');
  bg.addColorStop(1, 'rgba(12, 9, 8, 0.0)');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, S, S);

  // 2. Intricate Arcane Runic Halo Rings (Legendary/Mythic get double rings + star rays!)
  ctx.save();
  ctx.translate(S / 2, S / 2);
  ctx.strokeStyle = rCol + '55';
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(0, 0, 68, 0, Math.PI * 2); ctx.stroke();

  ctx.strokeStyle = elemCol + '44';
  ctx.setLineDash([6, 5]);
  ctx.beginPath(); ctx.arc(0, 0, 56, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);

  // Geometric diamond crest
  ctx.strokeStyle = rCol + '40';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(0, -76); ctx.lineTo(76, 0); ctx.lineTo(0, 76); ctx.lineTo(-76, 0);
  ctx.closePath(); ctx.stroke();

  if (weapon.rarity === 'legendary' || weapon.rarity === 'mythic') {
    const rays = weapon.rarity === 'mythic' ? 12 : 8;
    for (let i = 0; i < rays; i++) {
      const a = (Math.PI * 2 * i) / rays;
      ctx.strokeStyle = (i % 2 === 0 ? rCol : elemCol) + '55';
      ctx.lineWidth = i % 2 === 0 ? 2 : 1;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 38, Math.sin(a) * 38);
      ctx.lineTo(Math.cos(a) * 78, Math.sin(a) * 78);
      ctx.stroke();
    }
  }
  ctx.restore();

  // 3. Draw high-res weapon sprite at hero display angle with dramatic aura glow
  const spr = getSprite(sprKey);
  if (spr) {
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.shadowColor = elemCol;
    ctx.shadowBlur = weapon.rarity === 'mythic' ? 22 : weapon.rarity === 'legendary' ? 16 : 10;
    ctx.drawImage(spr, 26, 26, S - 52, S - 52);
    // Second pass sharp crisp pixel detail
    ctx.shadowBlur = 0;
    ctx.drawImage(spr, 26, 26, S - 52, S - 52);
    ctx.restore();
  }

  // 4. Floating spark motes & specular star glints
  const sparks = [[36, 44, 3], [142, 38, 4], [146, 134, 3], [42, 138, 2.5], [90, 22, 2.5], [156, 86, 2]];
  for (let i = 0; i < sparks.length; i++) {
    const [sx, sy, sr] = sparks[i];
    ctx.fillStyle = i % 2 === 0 ? '#ffffff' : elemCol;
    ctx.beginPath(); ctx.arc(sx, sy, sr * 0.65, 0, Math.PI * 2); ctx.fill();
    if (sr >= 3) {
      ctx.strokeStyle = '#ffffffaa';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(sx - sr * 2, sy); ctx.lineTo(sx + sr * 2, sy);
      ctx.moveTo(sx, sy - sr * 2); ctx.lineTo(sx, sy + sr * 2);
      ctx.stroke();
    }
  }

  const url = c.toDataURL('image/png');
  weaponShowcaseCache.set(cacheKey, url);
  return url;
}

// ===================== ULTRA-HD 128x128 NATIVE 16-FRAME HERO PIXEL ANIMATOR =====================
// True 128x128 pixel art canvas with multi-tone cel shading, twin-specular anime eyes,
// layered armor filigree, dynamic cape/hair physics, and hero-specific headgear/wings/halos!
// Frames 0..3:  Idle Breathing (4 frames: chest breathe, hair sway, cape flutter, blink on frame 3)
// Frames 4..11: Smooth 8-Phase Run Cycle (8 anatomical stride phases + knee bend + flowing cape)
// Frames 12..15: Attack / Cast Cycle (wind-up, explosive lunge, peak energy flash, follow-through)
const FALLBACK_PALETTES = [
  { hair: '#ecc94b', hairAccent: '#fef08a', eye: '#38bdf8', skin: '#fde2cc', armor: '#2d3748', armorHi: '#a0aec0', cape: '#2b6cb0', trim: '#63b3ed', style: 'ponytail' },
  { hair: '#edf2f7', hairAccent: '#fc8181', eye: '#ef4444', skin: '#fde2cc', armor: '#1f2937', armorHi: '#d4af37', cape: '#c53030', trim: '#fc8181', style: 'valkyrie' },
  { hair: '#fbd38d', hairAccent: '#68d391', eye: '#22c55e', skin: '#fde2cc', armor: '#14532d', armorHi: '#86efac', cape: '#2f855a', trim: '#68d391', style: 'ranger' },
  { hair: '#feb2b2', hairAccent: '#c084fc', eye: '#a855f7', skin: '#fce4d8', armor: '#3b0764', armorHi: '#d8b4fe', cape: '#805ad5', trim: '#b794f4', style: 'witch' },
  { hair: '#4fd1c5', hairAccent: '#fef08a', eye: '#facc15', skin: '#fde2cc', armor: '#27272a', armorHi: '#facc15', cape: '#d69e2e', trim: '#f6e05e', style: 'halo' }
];

function drawHdHeroFrame(ctx, pal, frameIdx) {
  const f = ((frameIdx % 16) + 16) % 16;
  const isIdle = f < 4;
  const isWalk = f >= 4 && f < 12;
  const isAtk = f >= 12;

  const hairDark = shadeHex(pal.hair, 0.66);
  const hairMid = pal.hair;
  const hairLight = shadeHex(pal.hair, 1.24);
  const armorDeep = shadeHex(pal.armor, 0.56);
  const armorDark = shadeHex(pal.armor, 0.76);
  const armorMid = pal.armor;
  const armorHi = pal.armorHi || shadeHex(pal.armor, 1.38);
  const capeDeep = shadeHex(pal.cape, 0.54);
  const capeDark = shadeHex(pal.cape, 0.74);
  const capeMid = pal.cape;
  const capeLight = shadeHex(pal.cape, 1.22);
  const skinDark = shadeHex(pal.skin, 0.85);
  const skinMid = pal.skin;
  const skinHi = shadeHex(pal.skin, 1.07);
  const eyeDeep = shadeHex(pal.eye, 0.55);

  let bobY = 0;
  let leanX = 0;
  let leftLegX = 0, leftLegY = 0, rightLegX = 0, rightLegY = 0;
  let leftArmX = 0, leftArmY = 0, rightArmX = 0, rightArmY = 0;
  let capeWave = 0;
  let hairWave = 0;
  let blink = false;
  let atkGlow = 0;

  if (isIdle) {
    bobY = [0, -1, -2, -1][f];
    capeWave = [0, 2, 4, 2][f];
    hairWave = [0, 1, 3, 1][f];
    blink = (f === 3);
  } else if (isWalk) {
    const wp = f - 4;
    const rad = (wp / 8) * Math.PI * 2;
    const stride = Math.sin(rad);
    const liftL = Math.max(0, -Math.cos(rad));
    const liftR = Math.max(0, Math.cos(rad));
    bobY = Math.round(-Math.abs(Math.sin(rad)) * 4.5);
    leanX = 2;
    leftLegX = Math.round(stride * 11);
    leftLegY = Math.round(-liftL * 7);
    rightLegX = Math.round(-stride * 11);
    rightLegY = Math.round(-liftR * 7);
    leftArmX = Math.round(-stride * 8);
    leftArmY = Math.round(liftR * 3);
    rightArmX = Math.round(stride * 8);
    rightArmY = Math.round(liftL * 3);
    capeWave = Math.round(6 + Math.sin(rad - 0.8) * 5);
    hairWave = Math.round(4 + Math.cos(rad) * 4);
  } else if (isAtk) {
    const ap = f - 12;
    leanX = [-4, 6, 8, 2][ap];
    bobY = [2, -4, -2, 0][ap];
    leftLegX = [-4, -9, -7, -2][ap];
    rightLegX = [2, 10, 11, 4][ap];
    rightArmX = [-10, 14, 16, 6][ap];
    rightArmY = [-6, -4, 0, 2][ap];
    leftArmX = [4, -8, -10, -2][ap];
    capeWave = [2, 12, 15, 6][ap];
    hairWave = [-2, 10, 13, 4][ap];
    atkGlow = [0.3, 0.8, 1.0, 0.35][ap];
  }

  const cx = 64 + leanX;
  const baseY = 22 + bobY;

  // --- 1. Iconic Back Silhouette Props (Wings / Halo / Chains / Silk Ribbons) ---
  if (pal.style === 'wings') {
    const wf = Math.round(Math.sin((f / 16) * Math.PI * 2) * 4);
    // Tattered obsidian-crimson energy deity wings
    hd(ctx, cx - 44, baseY + 26 + wf, 24, 32, '#14121c');
    hd(ctx, cx - 52, baseY + 18 + wf, 18, 20, '#7f1d1d');
    hd(ctx, cx - 48, baseY + 22 + wf, 10, 12, '#dc2626');
    hd(ctx, cx - 46, baseY + 24 + wf, 4, 6, '#fef08a');
    hd(ctx, cx + 20, baseY + 26 - wf, 24, 32, '#14121c');
    hd(ctx, cx + 34, baseY + 18 - wf, 18, 20, '#7f1d1d');
    hd(ctx, cx + 38, baseY + 22 - wf, 10, 12, '#dc2626');
    hd(ctx, cx + 42, baseY + 24 - wf, 4, 6, '#fef08a');
  } else if (pal.style === 'halo') {
    const hf = Math.round(Math.sin((f / 8) * Math.PI) * 3);
    hd(ctx, cx - 32, baseY + 12 + hf, 64, 4, '#5eead4');
    hd(ctx, cx - 35, baseY + 18 + hf, 5, 26, '#2dd4bf');
    hd(ctx, cx + 30, baseY + 18 + hf, 5, 26, '#2dd4bf');
    hd(ctx, cx - 32, baseY + 44 + hf, 64, 4, '#14b8a6');
    hd(ctx, cx - 30, baseY + 13 + hf, 60, 2, '#ecfeff');
  } else if (pal.style === 'warden') {
    const cf = Math.round(Math.sin((f / 8) * Math.PI) * 4);
    hd(ctx, cx - 42, baseY + 24 + cf, 8, 30, '#581c87');
    hd(ctx, cx - 40, baseY + 26 + cf, 4, 24, '#c084fc');
    hd(ctx, cx - 39, baseY + 30 + cf, 2, 16, '#f3e8ff');
    hd(ctx, cx + 34, baseY + 22 - cf, 8, 30, '#581c87');
    hd(ctx, cx + 36, baseY + 24 - cf, 4, 24, '#c084fc');
    hd(ctx, cx + 37, baseY + 28 - cf, 2, 16, '#f3e8ff');
  } else if (pal.style === 'dancer') {
    const rf = Math.round(Math.sin((f / 8) * Math.PI * 2) * 5);
    hd(ctx, cx - 46 - capeWave * 0.4, baseY + 38 + rf, 22, 8, '#a7f3d0');
    hd(ctx, cx - 50 - capeWave * 0.5, baseY + 46 + rf, 14, 20, '#34d399');
    hd(ctx, cx - 48 - capeWave * 0.5, baseY + 48 + rf, 5, 14, '#ecfdf5');
    hd(ctx, cx + 24, baseY + 36 - rf, 22, 8, '#a7f3d0');
    hd(ctx, cx + 36, baseY + 44 - rf, 14, 22, '#34d399');
    hd(ctx, cx + 40, baseY + 46 - rf, 5, 14, '#ecfdf5');
  }

  // --- 2. Multi-Layer Billowing Cloak / Cape (with dynamic fold highlights & gilded hem!) ---
  const cShift = Math.round(capeWave);
  hd(ctx, cx - 26 - cShift, baseY + 35, 50 + Math.round(cShift * 0.65), 42, capeDeep);
  hd(ctx, cx - 23 - Math.round(cShift * 0.75), baseY + 33, 45 + Math.round(cShift * 0.45), 38, capeDark);
  hd(ctx, cx - 19 - Math.round(cShift * 0.5), baseY + 34, 38 + Math.round(cShift * 0.3), 34, capeMid);
  // Subtle cape vertical cloth fold highlight
  hd(ctx, cx - 10 - Math.round(cShift * 0.4), baseY + 38, 6, 26, capeLight);
  hd(ctx, cx + 8 - Math.round(cShift * 0.2), baseY + 40, 5, 24, capeLight);
  // Gilded/glowing lower cape trim + border filigree
  hd(ctx, cx - 24 - cShift, baseY + 71, 47 + Math.round(cShift * 0.65), 5, pal.trim);
  hd(ctx, cx - 22 - cShift, baseY + 72, 43 + Math.round(cShift * 0.65), 2, '#ffffff66');

  // --- 3. Back Flowing Hair (Long hair / Twin-tails / High Ponytail) ---
  if (['valkyrie', 'priestess', 'twintails', 'ponytail', 'goggles', 'strategist', 'wings', 'witch', 'warden', 'dancer'].includes(pal.style)) {
    const hw = Math.round(hairWave);
    if (pal.style === 'twintails' || pal.style === 'goggles') {
      hd(ctx, cx - 34 - hw, baseY + 12, 15, 44, hairDark);
      hd(ctx, cx - 31 - hw, baseY + 14, 10, 38, hairMid);
      hd(ctx, cx - 29 - hw, baseY + 20, 4, 24, pal.hairAccent);
      hd(ctx, cx - 27 - hw, baseY + 18, 2, 12, hairLight);
      hd(ctx, cx + 19 + Math.round(hw * 0.45), baseY + 12, 15, 44, hairDark);
      hd(ctx, cx + 21 + Math.round(hw * 0.45), baseY + 14, 10, 38, hairMid);
      hd(ctx, cx + 25 + Math.round(hw * 0.45), baseY + 20, 4, 24, pal.hairAccent);
    } else if (pal.style === 'ponytail') {
      hd(ctx, cx - 35 - hw, baseY + 10, 20, 38, hairDark);
      hd(ctx, cx - 31 - hw, baseY + 12, 14, 32, hairMid);
      hd(ctx, cx - 28 - hw, baseY + 18, 6, 20, pal.hairAccent);
      hd(ctx, cx - 26 - hw, baseY + 14, 3, 10, hairLight);
    } else {
      hd(ctx, cx - 25 - Math.round(hw * 0.65), baseY + 14, 50, 42, hairDark);
      hd(ctx, cx - 22 - Math.round(hw * 0.45), baseY + 16, 44, 36, hairMid);
      hd(ctx, cx - 16 - Math.round(hw * 0.3), baseY + 22, 8, 22, hairLight);
      hd(ctx, cx + 10 - Math.round(hw * 0.3), baseY + 24, 6, 20, pal.hairAccent);
    }
  }

  // --- 4. Animated Legs, Thigh Armor & Knee-High Armored Boots ---
  const legBaseY = 88 + Math.round(bobY * 0.45);
  // Left leg
  hd(ctx, cx - 14 + leftLegX, legBaseY + leftLegY, 10, 14, armorDeep);
  hd(ctx, cx - 12 + leftLegX, legBaseY + leftLegY, 6, 12, armorDark);
  hd(ctx, cx - 15 + leftLegX, legBaseY + 12 + leftLegY, 12, 12, '#241a18');
  hd(ctx, cx - 13 + leftLegX, legBaseY + 12 + leftLegY, 8, 4, pal.trim);
  hd(ctx, cx - 13 + leftLegX, legBaseY + 18 + leftLegY, 8, 4, '#3d2c26');
  // Right leg
  hd(ctx, cx + 4 + rightLegX, legBaseY + rightLegY, 10, 14, armorDeep);
  hd(ctx, cx + 6 + rightLegX, legBaseY + rightLegY, 6, 12, armorDark);
  hd(ctx, cx + 3 + rightLegX, legBaseY + 12 + rightLegY, 12, 12, '#2d201c');
  hd(ctx, cx + 5 + rightLegX, legBaseY + 12 + rightLegY, 8, 4, pal.trim);
  hd(ctx, cx + 5 + rightLegX, legBaseY + 18 + rightLegY, 8, 4, '#4a362e');

  // --- 5. Layered Torso, Cuirass / Gown, Collar Lapels, Sash & Pauldrons ---
  hd(ctx, cx - 18, baseY + 34, 36, 33, armorDeep);
  hd(ctx, cx - 16, baseY + 36, 32, 27, armorMid);
  // Breastplate / Corset highlight panel
  hd(ctx, cx - 11, baseY + 38, 22, 15, armorHi);
  hd(ctx, cx - 7, baseY + 40, 14, 8, shadeHex(armorHi, 1.15));
  // Central Chest Gemstone / Crest Emblem
  hd(ctx, cx - 4, baseY + 41, 8, 8, pal.trim);
  hd(ctx, cx - 2, baseY + 43, 4, 4, '#ffffff');
  // Pleated Skirt / Coat-tails over waist
  hd(ctx, cx - 21, baseY + 62, 42, 12, armorDark);
  hd(ctx, cx - 18, baseY + 63, 36, 9, armorMid);
  hd(ctx, cx - 4, baseY + 63, 8, 10, armorHi);
  hd(ctx, cx - 19, baseY + 71, 38, 3, pal.trim);
  // Ornate Belt & Golden Buckle
  hd(ctx, cx - 18, baseY + 58, 36, 6, '#362114');
  hd(ctx, cx - 18, baseY + 58, 36, 2, '#5c3a21');
  hd(ctx, cx - 5, baseY + 57, 10, 8, '#e2b857');
  hd(ctx, cx - 3, baseY + 59, 6, 4, pal.eye);
  // Layered Shoulder Pauldrons / Royal Mantle
  hd(ctx, cx - 25, baseY + 34, 12, 12, armorDark);
  hd(ctx, cx - 24, baseY + 35, 10, 9, armorHi);
  hd(ctx, cx - 25, baseY + 34, 12, 3, pal.trim);
  hd(ctx, cx + 13, baseY + 34, 12, 12, armorDark);
  hd(ctx, cx + 14, baseY + 35, 10, 9, armorHi);
  hd(ctx, cx + 13, baseY + 34, 12, 3, pal.trim);

  // --- 6. Articulated Arms, Bracers & Hands ---
  // Back arm
  hd(ctx, cx - 22 + leftArmX, baseY + 44 + leftArmY, 8, 16, armorDark);
  hd(ctx, cx - 22 + leftArmX, baseY + 54 + leftArmY, 8, 4, pal.trim);
  hd(ctx, cx - 21 + leftArmX, baseY + 58 + leftArmY, 7, 6, skinMid);
  // Front weapon arm
  hd(ctx, cx + 14 + rightArmX, baseY + 44 + rightArmY, 8, 16, armorHi);
  hd(ctx, cx + 14 + rightArmX, baseY + 54 + rightArmY, 8, 4, pal.trim);
  hd(ctx, cx + 15 + rightArmX, baseY + 58 + rightArmY, 7, 6, skinHi);

  // --- 7. High-Resolution Anime Head (34x30 pixels!), Twin-Highlight Eyes & Layered Hair ---
  // Neck + Collarbone shadow
  hd(ctx, cx - 6, baseY + 29, 12, 7, skinDark);
  hd(ctx, cx - 5, baseY + 30, 10, 4, skinMid);
  // Face sculpt (soft chin taper)
  hd(ctx, cx - 16, baseY + 5, 32, 23, skinMid);
  hd(ctx, cx - 14, baseY + 26, 28, 4, skinMid);
  hd(ctx, cx - 10, baseY + 29, 20, 2, skinDark);
  hd(ctx, cx - 12, baseY + 8, 24, 12, skinHi);
  // Soft cheek blush
  hd(ctx, cx - 13, baseY + 22, 5, 2, '#fda4af88');
  hd(ctx, cx + 9, baseY + 22, 5, 2, '#fda4af88');
  // Delicate anime mouth
  hd(ctx, cx - 3, baseY + 25, 6, 2, '#c57b72');

  // Expressive Twin-Highlight Anime Eyes (blink on idle frame 3!)
  if (blink) {
    hd(ctx, cx - 11, baseY + 18, 9, 2, '#1c172b');
    hd(ctx, cx + 3, baseY + 18, 9, 2, '#1c172b');
  } else {
    // Left eye (9x9 pixel sculpt!)
    hd(ctx, cx - 11, baseY + 13, 9, 9, '#ffffff');
    hd(ctx, cx - 10, baseY + 14, 7, 8, pal.eye);
    hd(ctx, cx - 9, baseY + 15, 5, 5, eyeDeep);
    hd(ctx, cx - 9, baseY + 14, 3, 3, '#ffffff'); // Main specular glint
    hd(ctx, cx - 6, baseY + 19, 2, 2, '#fef08a'); // Secondary iris shimmer
    hd(ctx, cx - 12, baseY + 12, 10, 2, '#181326'); // Upper lash
    // Right eye
    hd(ctx, cx + 3, baseY + 13, 9, 9, '#ffffff');
    hd(ctx, cx + 4, baseY + 14, 7, 8, pal.eye);
    hd(ctx, cx + 5, baseY + 15, 5, 5, eyeDeep);
    hd(ctx, cx + 5, baseY + 14, 3, 3, '#ffffff');
    hd(ctx, cx + 8, baseY + 19, 2, 2, '#fef08a');
    hd(ctx, cx + 3, baseY + 12, 10, 2, '#181326');

    if (pal.style === 'strategist') {
      // Refined golden-rimmed spectacles
      hd(ctx, cx - 13, baseY + 13, 12, 2, '#e2b857');
      hd(ctx, cx - 13, baseY + 21, 12, 2, '#e2b857');
      hd(ctx, cx + 2, baseY + 13, 12, 2, '#e2b857');
      hd(ctx, cx + 2, baseY + 21, 12, 2, '#e2b857');
      hd(ctx, cx - 1, baseY + 16, 3, 2, '#e2b857');
    } else if (pal.style === 'inquisitor') {
      // Glowing golden truth crest eye
      hd(ctx, cx + 2, baseY + 11, 12, 12, 'rgba(255,245,112,0.45)');
      hd(ctx, cx + 6, baseY + 15, 4, 4, '#ffffff');
    }
  }

  // Front Hair Crown, Specular Halo Band, Detailed Anime Bangs & Streaks
  hd(ctx, cx - 20, baseY - 4, 40, 14, hairMid);
  hd(ctx, cx - 18, baseY - 7, 36, 7, hairLight);
  hd(ctx, cx - 14, baseY - 3, 28, 3, '#ffffff48'); // Anime hair specular sheen halo!
  // Framing side locks
  hd(ctx, cx - 21, baseY + 4, 8, 22, hairDark);
  hd(ctx, cx - 19, baseY + 5, 6, 20, hairMid);
  hd(ctx, cx + 13, baseY + 4, 8, 22, hairDark);
  hd(ctx, cx + 13, baseY + 5, 6, 20, hairMid);
  // Multi-strand tapered anime bangs
  hd(ctx, cx - 14, baseY + 6, 6, 9, hairMid);
  hd(ctx, cx - 7, baseY + 5, 6, 11, hairMid);
  hd(ctx, cx + 1, baseY + 6, 6, 10, hairMid);
  hd(ctx, cx + 8, baseY + 5, 6, 9, hairMid);
  // Vibrant signature hair accent streaks
  hd(ctx, cx - 5, baseY - 2, 4, 13, pal.hairAccent);
  hd(ctx, cx + 10, baseY + 2, 4, 11, pal.hairAccent);

  // --- 8. Detailed Hero Headgear (Valkyrie wings, Starry Witch Hat, Brass Goggles, Tiara) ---
  if (pal.style === 'valkyrie') {
    hd(ctx, cx - 25, baseY - 9, 8, 13, '#f8fafc');
    hd(ctx, cx - 22, baseY - 5, 6, 8, '#d4af37');
    hd(ctx, cx + 17, baseY - 9, 8, 13, '#f8fafc');
    hd(ctx, cx + 16, baseY - 5, 6, 8, '#d4af37');
  } else if (pal.style === 'witch') {
    hd(ctx, cx - 31, baseY - 4, 62, 6, '#2e1065');
    hd(ctx, cx - 29, baseY - 2, 58, 2, '#facc15');
    hd(ctx, cx - 18, baseY - 15, 36, 12, '#3b0764');
    hd(ctx, cx - 11, baseY - 23, 22, 10, '#4c1d95');
    hd(ctx, cx - 4, baseY - 20, 6, 4, '#fde047');
  } else if (pal.style === 'goggles') {
    hd(ctx, cx - 17, baseY + 1, 34, 6, '#78350f');
    hd(ctx, cx - 15, baseY - 1, 11, 9, '#f59e0b');
    hd(ctx, cx - 13, baseY + 1, 7, 5, '#38bdf8');
    hd(ctx, cx - 12, baseY + 2, 3, 2, '#ffffff');
    hd(ctx, cx + 4, baseY - 1, 11, 9, '#f59e0b');
    hd(ctx, cx + 6, baseY + 1, 7, 5, '#38bdf8');
    hd(ctx, cx + 7, baseY + 2, 3, 2, '#ffffff');
  } else if (pal.style === 'priestess' || pal.style === 'dancer') {
    hd(ctx, cx - 16, baseY - 4, 32, 4, '#eab308');
    hd(ctx, cx - 3, baseY - 8, 6, 6, pal.eye);
    hd(ctx, cx - 1, baseY - 7, 2, 2, '#ffffff');
  }

  // --- 9. Attack / Cast Kinetic Energy Aura (Frames 12..15) ---
  if (atkGlow > 0) {
    ctx.save();
    ctx.globalAlpha = atkGlow * 0.72;
    hd(ctx, cx + 16 + rightArmX, baseY + 40 + rightArmY, 12, 24, pal.trim);
    hd(ctx, cx + 19 + rightArmX, baseY + 44 + rightArmY, 6, 16, '#ffffff');
    ctx.restore();
  }
}

export function getHeroFrameSprite(ultId, frameIdx = 0, colorIdx = 0) {
  const f = ((Math.floor(frameIdx) % 16) + 16) % 16;
  const key = ultId && ULTIMATE_MAP[ultId] ? ultId : `fallback_${(colorIdx || 0) % 5}`;
  let frames = heroFrameCache.get(key);
  if (!frames) {
    const pal = (ultId && ULTIMATE_MAP[ultId]?.palette) || FALLBACK_PALETTES[(colorIdx || 0) % FALLBACK_PALETTES.length];
    frames = new Array(16);
    for (let i = 0; i < 16; i++) {
      const { c, ctx } = createCanvas(256);
      drawKeyVisualHeroFrame(ctx, ultId, pal, i);
      frames[i] = outlineCanvas(c, 2, '#0b0914');
    }
    heroFrameCache.set(key, frames);
  }
  return frames[f];
}

export function getHeroIconUrl(ultId, colorIdx = 0) {
  const key = `hero_ico_${ultId || ('c' + (colorIdx || 0))}`;
  if (iconUrlCache.has(key)) return iconUrlCache.get(key);
  const spr = getHeroFrameSprite(ultId, 0, colorIdx);
  const url = spr.toDataURL('image/png');
  iconUrlCache.set(key, url);
  return url;
}

export function initAllPixelSprites() {
  if (spriteCache.size > 0) return;

  // 0. Load ALL Authentic Devas-Resource-Pack Baked Models & Textures (weapons upgraded to 96x96 HD!)
  for (const [key, uri] of Object.entries(PACK_ASSETS)) {
    const sz = key.startsWith('eff_') || key.startsWith('cat_') || key.startsWith('ico_') || key.startsWith('kanji_') ? 32 : 64;
    registerPackSprite(key, uri, sz);
  }

  // 1. RICH MULTI-VARIANT HD BIOME GROUND TILES (4 variants × 4 biomes = 16 lush 64x64 native HD tiles!)
  const biomes = [
    { key: 'tile_grass',  base: '#2b5433', c1: '#33633c', c2: '#23462a', c3: '#3c7143', blade: '#5ab058', dot: '#9ae675', accent: '#fef08a' },
    { key: 'tile_forest', base: '#1a3829', c1: '#214533', c2: '#132a1f', c3: '#295440', blade: '#38825b', dot: '#5eead4', accent: '#63b3ed' },
    { key: 'tile_mine',   base: '#31303b', c1: '#3c3b48', c2: '#25242e', c3: '#474657', blade: '#5e5d72', dot: '#90cdf4', accent: '#cbd5e0' },
    { key: 'tile_ruin',   base: '#231b31', c1: '#2d2340', c2: '#191324', c3: '#3a2d52', blade: '#5a4382', dot: '#c4b5fd', accent: '#e2b857' }
  ];
  for (const b of biomes) {
    for (let v = 0; v < 4; v++) {
      const drawTile = (ctx) => {
        hd(ctx, 0, 0, 64, 64, b.base);
        // Deterministic rich organic patches & micro-shading
        const seedBase = v * 17 + b.key.length * 7;
        for (let i = 0; i < 14; i++) {
          const px = ((i * 23 + seedBase * 11) % 56);
          const py = ((i * 19 + seedBase * 13) % 56);
          const pw = 6 + ((i + v) % 8);
          const ph = 4 + ((i * 3 + v) % 7);
          hd(ctx, px, py, pw, ph, i % 3 === 0 ? b.c1 : i % 3 === 1 ? b.c2 : b.c3);
        }

        if (b.key === 'tile_grass') {
          // Layered swaying grass blades + tiny pebbles + occasional wildflowers
          for (let i = 0; i < 14; i++) {
            const gx = (i * 17 + v * 13) % 58 + 2;
            const gy = (i * 29 + v * 7) % 56 + 3;
            hd(ctx, gx, gy, 2, 4, b.blade);
            hd(ctx, gx + 2, gy + 1, 1, 3, b.dot);
          }
          if (v === 1 || v === 3) {
            // Tiny meadow blossoms
            const fx = v === 1 ? 18 : 44, fy = v === 1 ? 22 : 42;
            hd(ctx, fx, fy, 3, 3, v === 1 ? '#fef08a' : '#fbb6ce');
            hd(ctx, fx + 1, fy + 1, 1, 1, '#ffffff');
            hd(ctx, fx + 24 % 48, fy + 18 % 44, 2, 2, '#90cdf4');
          }
          if (v === 2) {
            // Mossy meadow stepping stone
            hd(ctx, 24, 28, 12, 8, '#5a6b65');
            hd(ctx, 26, 29, 8, 5, '#7a8f87');
            hd(ctx, 27, 30, 4, 2, '#a3b8b0');
          }
        } else if (b.key === 'tile_forest') {
          // Moss tufts, fallen pine/autumn leaves & faint bioluminescent spore specks
          for (let i = 0; i < 12; i++) {
            const fx = (i * 21 + v * 9) % 58 + 2;
            const fy = (i * 13 + v * 17) % 56 + 3;
            hd(ctx, fx, fy, 2, 3, b.blade);
            if (i % 4 === 0) hd(ctx, fx + 2, fy + 1, 2, 2, '#744210');
          }
          if (v === 2 || v === 3) {
            const mx = v === 2 ? 14 : 46, my = v === 2 ? 42 : 16;
            hd(ctx, mx, my, 4, 3, '#4fd1c5');
            hd(ctx, mx + 1, my, 2, 1, '#e6fffa');
          }
        } else if (b.key === 'tile_mine') {
          // Basalt flagstones, fractured cracks & glittering ore flecks
          hd(ctx, 0, 31, 64, 1, '#201f28');
          hd(ctx, 31, 0, 1, 64, '#201f28');
          hd(ctx, 2, 2, 28, 2, '#4a495c');
          hd(ctx, 34, 34, 28, 2, '#4a495c');
          if (v === 1 || v === 3) {
            hd(ctx, 12 + v * 6, 18, 9, 2, '#1a1922');
            hd(ctx, 16 + v * 6, 20, 6, 2, '#1a1922');
            hd(ctx, 42, 46, 3, 2, '#63b3ed');
            hd(ctx, 43, 46, 1, 1, '#ffffff');
          }
        } else if (b.key === 'tile_ruin') {
          // Ancient carved temple stone blocks with gilded/arcane runic seams!
          hd(ctx, 0, 0, 64, 2, '#161020');
          hd(ctx, 0, 0, 2, 64, '#161020');
          hd(ctx, 2, 2, 60, 2, '#3d2f57');
          hd(ctx, 2, 2, 2, 60, '#3d2f57');
          hd(ctx, 31, 2, 2, 60, '#1a1326');
          hd(ctx, 2, 31, 60, 2, '#1a1326');
          if (v === 0 || v === 2) {
            // Arcane inlaid corner rune
            hd(ctx, 12, 12, 8, 2, '#6b46c1');
            hd(ctx, 12, 12, 2, 8, '#6b46c1');
            hd(ctx, 14, 14, 3, 3, v === 2 ? '#e2b857' : '#b794f4');
          }
          if (v === 3) {
            // Glowing void crevice
            hd(ctx, 20, 40, 18, 2, '#9f7aea');
            hd(ctx, 24, 41, 10, 1, '#f3e8ff');
          }
        }
      };
      registerProceduralSprite(`${b.key}_${v}`, drawTile, 64, false, false);
      if (v === 0) spriteCache.set(b.key, spriteCache.get(`${b.key}_0`));
    }
  }

  // 1B. HD NON-BLOCKING WORLD SCENERY PROPS (64x64 native HD detail!)
  registerProceduralSprite('prop_meadow_flowers', (ctx) => {
    hd(ctx, 18, 38, 28, 10, 'rgba(0,0,0,0.20)');
    for (const [fx, fy, c] of [[22, 30, '#fef08a'], [32, 26, '#fbb6ce'], [40, 33, '#90cdf4'], [28, 37, '#ffffff']]) {
      hd(ctx, fx, fy + 4, 2, 7, '#38a169');
      hd(ctx, fx - 2, fy, 6, 5, c);
      hd(ctx, fx, fy + 1, 2, 2, '#ffffff');
    }
  }, 64, false, false);
  registerProceduralSprite('prop_forest_mushroom', (ctx) => {
    hd(ctx, 20, 42, 24, 8, 'rgba(0,0,0,0.25)');
    hd(ctx, 24, 33, 5, 11, '#cbd5e0');
    hd(ctx, 18, 25, 17, 10, '#319795');
    hd(ctx, 20, 23, 13, 6, '#4fd1c5');
    hd(ctx, 23, 25, 3, 2, '#e6fffa');
    hd(ctx, 30, 27, 2, 2, '#e6fffa');
    // Small companion shroom
    hd(ctx, 38, 38, 4, 7, '#cbd5e0');
    hd(ctx, 34, 33, 11, 6, '#63b3ed');
    hd(ctx, 37, 34, 3, 2, '#ebf8ff');
  }, 64, false, false);
  registerProceduralSprite('prop_mine_rubble', (ctx) => {
    hd(ctx, 16, 40, 32, 9, 'rgba(0,0,0,0.28)');
    hd(ctx, 18, 32, 16, 12, '#4a5568');
    hd(ctx, 20, 30, 12, 8, '#718096');
    hd(ctx, 33, 35, 13, 9, '#2d3748');
    hd(ctx, 35, 33, 8, 6, '#4a5568');
    // Tiny crystal glint
    hd(ctx, 29, 27, 5, 10, '#36d6ff');
    hd(ctx, 30, 28, 2, 6, '#ffffff');
  }, 64, false, false);
  registerProceduralSprite('prop_ruin_pillar', (ctx) => {
    hd(ctx, 18, 46, 28, 10, 'rgba(0,0,0,0.34)');
    hd(ctx, 21, 14, 22, 36, '#2d2340');
    hd(ctx, 23, 16, 18, 32, '#43345e');
    hd(ctx, 19, 12, 26, 6, '#5c4982');
    hd(ctx, 19, 44, 26, 6, '#5c4982');
    // Glowing golden rune line down the ruined column
    hd(ctx, 30, 20, 4, 18, '#9f7aea');
    hd(ctx, 31, 22, 2, 14, '#fef08a');
  }, 64, true, false, 1);

  // 2. HD WEAPON / SHIELD / UI PIXEL ICONS (Upgraded 64x64 native HD pixel art + repair 4 blank PACK_ASSETS icons!)
  registerProceduralSprite('hud_heart', (ctx) => {
    hd(ctx, 12, 16, 16, 14, '#dc2626');
    hd(ctx, 36, 16, 16, 14, '#dc2626');
    hd(ctx, 10, 22, 44, 14, '#ef4444');
    hd(ctx, 15, 34, 34, 10, '#dc2626');
    hd(ctx, 21, 43, 22, 7, '#b91c1c');
    hd(ctx, 27, 49, 10, 6, '#991b1b');
    // Glossy ruby specular shine
    hd(ctx, 16, 19, 8, 6, '#fca5a5');
    hd(ctx, 17, 20, 4, 3, '#ffffff');
  }, 64, true, true, 1, true);

  registerProceduralSprite('hud_absorb', (ctx) => {
    hd(ctx, 12, 16, 16, 14, '#d97706');
    hd(ctx, 36, 16, 16, 14, '#d97706');
    hd(ctx, 10, 22, 44, 14, '#f59e0b');
    hd(ctx, 15, 34, 34, 10, '#eab308');
    hd(ctx, 21, 43, 22, 7, '#ca8a04');
    hd(ctx, 27, 49, 10, 6, '#a16207');
    hd(ctx, 16, 19, 9, 6, '#fef08a');
    hd(ctx, 17, 20, 4, 3, '#ffffff');
  }, 64, true, true, 1, true);

  registerProceduralSprite('hud_armor', (ctx) => {
    hd(ctx, 14, 12, 36, 12, '#64748b');
    hd(ctx, 18, 16, 28, 30, '#94a3b8');
    hd(ctx, 22, 20, 20, 22, '#cbd5e0');
    hd(ctx, 26, 22, 12, 10, '#f8fafc');
    hd(ctx, 14, 12, 10, 14, '#e2e8f0');
    hd(ctx, 40, 12, 10, 14, '#e2e8f0');
    hd(ctx, 20, 40, 24, 5, '#d97706');
    hd(ctx, 29, 39, 6, 7, '#fde047');
  }, 64, true, true, 1, true);

  // Bespoke Crisp 64x64 HD UI / Stat / Action-Bar Icons (Replaces tiny/grey baked Minecraft icons!)
  registerProceduralSprite('eff_shield', (ctx) => {
    // Gleaming Sapphire & Champagne-Gold Kite Shield (DEF)
    hd(ctx, 13, 10, 38, 26, '#c8a654');
    hd(ctx, 17, 14, 30, 22, '#2563eb');
    hd(ctx, 17, 36, 30, 10, '#c8a654');
    hd(ctx, 21, 36, 22, 8, '#1d4ed8');
    hd(ctx, 23, 46, 18, 8, '#c8a654');
    hd(ctx, 26, 46, 12, 5, '#1e40af');
    hd(ctx, 29, 54, 6, 4, '#c8a654');
    hd(ctx, 20, 16, 12, 14, '#60a5fa');
    hd(ctx, 29, 14, 6, 32, '#f4e2b8');
    hd(ctx, 19, 25, 26, 5, '#f4e2b8');
    hd(ctx, 22, 17, 4, 4, '#ffffff');
  }, 64, true, true, 1, true);

  registerProceduralSprite('cat_shield', (ctx) => {
    // Ornate Steel & Gold Paladin Guard Shield (F Block / Party Seat)
    hd(ctx, 12, 9, 40, 28, '#d9be83');
    hd(ctx, 16, 13, 32, 22, '#334155');
    hd(ctx, 16, 35, 32, 10, '#d9be83');
    hd(ctx, 20, 35, 24, 8, '#1e293b');
    hd(ctx, 23, 45, 18, 8, '#d9be83');
    hd(ctx, 27, 45, 10, 5, '#0f172a');
    hd(ctx, 29, 53, 6, 4, '#d9be83');
    hd(ctx, 19, 15, 12, 16, '#64748b');
    hd(ctx, 27, 20, 10, 14, '#38bdf8');
    hd(ctx, 29, 22, 5, 7, '#e0f2fe');
  }, 64, true, true, 1, true);

  registerProceduralSprite('eff_sword', (ctx) => {
    // Blazing Crimson-Gold Greatsword Blade (STR / Y Auto / Lv)
    for (let i = 0; i < 26; i++) {
      hd(ctx, 20 + i, 38 - i, 7, 7, '#e2e8f0');
      hd(ctx, 22 + i, 36 - i, 4, 4, '#ffffff');
      hd(ctx, 19 + i, 40 - i, 5, 4, '#f97316');
    }
    hd(ctx, 43, 10, 9, 9, '#ffffff');
    hd(ctx, 14, 34, 18, 5, '#d9be83');
    hd(ctx, 22, 32, 5, 18, '#d9be83');
    for (let i = 0; i < 10; i++) hd(ctx, 10 + i, 50 - i, 5, 5, '#7c2d12');
    hd(ctx, 8, 50, 7, 7, '#f59e0b');
  }, 64, true, true, 1, true);

  registerProceduralSprite('cat_weapon', (ctx) => {
    // Crossed Gilded Longswords (Armory / E Skill / Tab Backpack)
    for (let i = 0; i < 28; i++) {
      hd(ctx, 14 + i, 44 - i, 6, 6, '#cbd5e1');
      hd(ctx, 16 + i, 42 - i, 3, 3, '#ffffff');
      hd(ctx, 44 - i, 44 - i, 6, 6, '#94a3b8');
      hd(ctx, 44 - i, 42 - i, 3, 3, '#f8fafc');
    }
    hd(ctx, 11, 39, 13, 5, '#d9be83');
    hd(ctx, 40, 39, 13, 5, '#d9be83');
    hd(ctx, 8, 48, 8, 8, '#e0b84e');
    hd(ctx, 48, 48, 8, 8, '#e0b84e');
    hd(ctx, 28, 26, 8, 8, '#f4e2b8');
  }, 64, true, true, 1, true);

  registerProceduralSprite('cat_mana', (ctx) => {
    // Luminous Sapphire Arcane Mana Crystal (Mana Bar / Six-Stats)
    hd(ctx, 26, 7, 12, 10, '#38bdf8');
    hd(ctx, 20, 15, 24, 16, '#0284c7');
    hd(ctx, 15, 25, 34, 14, '#0369a1');
    hd(ctx, 20, 39, 24, 10, '#0284c7');
    hd(ctx, 26, 49, 12, 8, '#0c4a6e');
    hd(ctx, 22, 16, 12, 22, '#7dd3fc');
    hd(ctx, 25, 19, 6, 14, '#e0f2fe');
    hd(ctx, 27, 21, 3, 6, '#ffffff');
  }, 64, true, true, 1, true);

  registerProceduralSprite('hud_ult', (ctx) => {
    // Radiant Champagne-Gold Astral Ultimate Star Crest ([Q] / Ultimates Tab)
    hd(ctx, 28, 6, 8, 52, '#f4e2b8');
    hd(ctx, 6, 28, 52, 8, '#f4e2b8');
    hd(ctx, 22, 18, 20, 28, '#eab308');
    hd(ctx, 18, 22, 28, 20, '#eab308');
    hd(ctx, 24, 24, 16, 16, '#fef08a');
    hd(ctx, 28, 28, 8, 8, '#ffffff');
    // 4 diagonal rays
    hd(ctx, 14, 14, 8, 8, '#d9be83');
    hd(ctx, 42, 14, 8, 8, '#d9be83');
    hd(ctx, 14, 42, 8, 8, '#d9be83');
    hd(ctx, 42, 42, 8, 8, '#d9be83');
  }, 64, true, true, 1, true);

  registerProceduralSprite('cat_perk', (ctx) => {
    // Gilded Emerald-Gold Arcane Grimoire Tome (K Perks)
    hd(ctx, 13, 10, 38, 44, '#1e3a4c');
    hd(ctx, 17, 13, 30, 38, '#285269');
    hd(ctx, 13, 10, 7, 44, '#b89444');
    hd(ctx, 13, 10, 38, 4, '#e6cc8a');
    hd(ctx, 13, 50, 38, 4, '#e6cc8a');
    hd(ctx, 47, 10, 4, 44, '#e6cc8a');
    hd(ctx, 27, 20, 10, 22, '#6ee7b7');
    hd(ctx, 22, 26, 20, 10, '#6ee7b7');
    hd(ctx, 29, 28, 6, 6, '#ffffff');
  }, 64, true, true, 1, true);

  registerProceduralSprite('cat_support', (ctx) => {
    // Precision Brass & Champagne Astrolabe Gear (Keybinds Settings)
    hd(ctx, 26, 8, 12, 48, '#d9be83');
    hd(ctx, 8, 26, 48, 12, '#d9be83');
    hd(ctx, 14, 14, 36, 36, '#b89444');
    hd(ctx, 18, 18, 28, 28, '#f4e2b8');
    hd(ctx, 24, 24, 16, 16, '#132833');
    hd(ctx, 28, 28, 8, 8, '#67cde8');
  }, 64, true, true, 1, true);

  registerProceduralSprite('cat_healing', (ctx) => {
    // Luminous Emerald Restoration Cross (Healing / Regen)
    hd(ctx, 22, 10, 20, 44, '#16a34a');
    hd(ctx, 10, 22, 44, 20, '#16a34a');
    hd(ctx, 25, 13, 14, 38, '#4ade80');
    hd(ctx, 13, 25, 38, 14, '#4ade80');
    hd(ctx, 27, 18, 6, 16, '#dcfce7');
    hd(ctx, 18, 27, 16, 6, '#dcfce7');
  }, 64, true, true, 1, true);

  registerProceduralSprite('ico_arrow_buff', (ctx) => {
    // Crisp Cyan-Gold Precision Targeting Reticle (T Auto-Aim)
    hd(ctx, 14, 14, 36, 5, '#67cde8');
    hd(ctx, 14, 45, 36, 5, '#67cde8');
    hd(ctx, 14, 14, 5, 36, '#67cde8');
    hd(ctx, 45, 14, 5, 36, '#67cde8');
    hd(ctx, 29, 6, 6, 16, '#f4e2b8');
    hd(ctx, 29, 42, 6, 16, '#f4e2b8');
    hd(ctx, 6, 29, 16, 6, '#f4e2b8');
    hd(ctx, 42, 29, 16, 6, '#f4e2b8');
    hd(ctx, 28, 28, 8, 8, '#ef4444');
    hd(ctx, 30, 30, 4, 4, '#ffffff');
  }, 64, true, true, 1, true);

  registerProceduralSprite('ico_gold', (ctx) => {
    // Gleaming Royal Gold Sovereign Coin
    hd(ctx, 16, 10, 32, 44, '#b45309');
    hd(ctx, 10, 16, 44, 32, '#b45309');
    hd(ctx, 16, 14, 32, 36, '#eab308');
    hd(ctx, 14, 16, 36, 32, '#eab308');
    hd(ctx, 19, 17, 26, 30, '#facc15');
    hd(ctx, 28, 20, 8, 24, '#fef08a');
    hd(ctx, 23, 25, 18, 14, '#ca8a04');
    hd(ctx, 27, 27, 10, 10, '#fef9c3');
  }, 64, true, true, 1, true);

  registerProceduralSprite('cat_spell', (ctx) => {
    // Luminous Amethyst Arcane Spell Scroll & Rune Orb
    hd(ctx, 14, 12, 36, 40, '#7c3aed');
    hd(ctx, 18, 16, 28, 32, '#a855f7');
    hd(ctx, 12, 10, 40, 6, '#e0bc60');
    hd(ctx, 12, 48, 40, 6, '#e0bc60');
    hd(ctx, 24, 22, 16, 20, '#e9d5ff');
    hd(ctx, 29, 26, 6, 12, '#ffffff');
  }, 64, true, true, 1, true);

  registerProceduralSprite('cat_ability', (ctx) => {
    // Faceted Cyan-Gold Unique Relic Prism
    hd(ctx, 24, 8, 16, 10, '#f4e2b8');
    hd(ctx, 16, 18, 32, 14, '#38bdf8');
    hd(ctx, 12, 26, 40, 12, '#0284c7');
    hd(ctx, 18, 38, 28, 10, '#38bdf8');
    hd(ctx, 24, 48, 16, 8, '#d9be83');
    hd(ctx, 24, 20, 12, 18, '#e0f2fe');
    hd(ctx, 27, 23, 5, 8, '#ffffff');
  }, 64, true, true, 1, true);

  registerProceduralSprite('cat_gadget', (ctx) => {
    // Brass & Amber Tactical Alchemist Orb
    hd(ctx, 24, 8, 16, 8, '#d9be83');
    hd(ctx, 16, 18, 32, 34, '#b45309');
    hd(ctx, 12, 24, 40, 22, '#ea580c');
    hd(ctx, 18, 22, 28, 26, '#f97316');
    hd(ctx, 22, 25, 12, 12, '#fef08a');
    hd(ctx, 24, 27, 5, 5, '#ffffff');
  }, 64, true, true, 1, true);

  registerProceduralSprite('cat_bow', (ctx) => {
    // Emerald Ranger Recurve Bow Icon
    hd(ctx, 17, 10, 2, 44, '#e2e8f0');
    hd(ctx, 19, 9, 13, 5, '#15803d');
    hd(ctx, 30, 13, 8, 38, '#22c55e');
    hd(ctx, 33, 17, 4, 30, '#86efac');
    hd(ctx, 19, 50, 13, 5, '#15803d');
    hd(ctx, 14, 30, 34, 3, '#f4e2b8');
    hd(ctx, 46, 27, 8, 9, '#dcfce7');
  }, 64, true, true, 1, true);

  registerProceduralSprite('cat_wand', (ctx) => {
    // Sapphire Arcane Scepter Icon
    for (let i = 0; i < 28; i++) hd(ctx, 12 + i, 48 - i, 5, 5, '#1e3a8a');
    for (let i = 0; i < 24; i++) hd(ctx, 14 + i, 46 - i, 3, 3, '#60a5fa');
    hd(ctx, 36, 10, 16, 16, '#38bdf8');
    hd(ctx, 40, 14, 8, 8, '#e0f2fe');
    hd(ctx, 42, 16, 4, 4, '#ffffff');
  }, 64, true, true, 1, true);

  registerProceduralSprite('cat_light', (ctx) => {
    // Radiant Solar Eye & Starburst Icon
    hd(ctx, 28, 8, 8, 48, '#facc15');
    hd(ctx, 8, 28, 48, 8, '#facc15');
    hd(ctx, 18, 18, 28, 28, '#fef08a');
    hd(ctx, 25, 25, 14, 14, '#ffffff');
  }, 64, true, true, 1, true);

  registerProceduralSprite('cat_water', (ctx) => {
    // Luminous Azure Droplet Icon
    hd(ctx, 28, 9, 8, 10, '#7dd3fc');
    hd(ctx, 22, 18, 20, 12, '#38bdf8');
    hd(ctx, 16, 28, 32, 16, '#0284c7');
    hd(ctx, 20, 44, 24, 9, '#0369a1');
    hd(ctx, 22, 24, 8, 12, '#bae6fd');
    hd(ctx, 24, 26, 4, 6, '#ffffff');
  }, 64, true, true, 1, true);

  registerProceduralSprite('cat_mobility', (ctx) => {
    // Ethereal Mist Wing / Aether Veil Icon
    hd(ctx, 12, 22, 36, 12, '#cbd5e1');
    hd(ctx, 18, 14, 30, 14, '#f1f5f9');
    hd(ctx, 24, 34, 26, 12, '#94a3b8');
    hd(ctx, 24, 18, 16, 8, '#ffffff');
  }, 64, true, true, 1, true);

  registerProceduralSprite('eff_paralysis', (ctx) => {
    // High-Voltage Cyan Lightning Bolt Icon
    hd(ctx, 30, 7, 14, 12, '#67e8f9');
    hd(ctx, 22, 19, 20, 11, '#22d3ee');
    hd(ctx, 16, 28, 26, 10, '#67e8f9');
    hd(ctx, 26, 38, 14, 10, '#06b6d4');
    hd(ctx, 20, 46, 12, 10, '#a5f3fc');
    hd(ctx, 26, 22, 8, 12, '#ffffff');
  }, 64, true, true, 1, true);

  registerProceduralSprite('wpn_great_bow', (ctx) => {
    // Elegant Golden-Trimmed Recurve Great Bow (replaces blank 150-char pack sprite!)
    hd(ctx, 18, 8, 2, 48, '#e2e8f0');
    hd(ctx, 20, 7, 14, 5, '#92400e');
    hd(ctx, 32, 11, 9, 42, '#b45309');
    hd(ctx, 35, 14, 5, 36, '#d97706');
    hd(ctx, 37, 18, 2, 28, '#fde68a');
    hd(ctx, 20, 52, 14, 5, '#92400e');
    hd(ctx, 31, 26, 11, 12, '#5a3210');
    hd(ctx, 33, 28, 7, 8, '#f59e0b');
    hd(ctx, 15, 30, 34, 3, '#f6e05e');
    hd(ctx, 47, 27, 8, 9, '#edf2f7');
    hd(ctx, 50, 29, 4, 5, '#ffffff');
  }, 64, true, true, 1, true);

  registerProceduralSprite('wpn_fist', (ctx) => {
    // Gilded martial gauntlet fist (64x64 HD)
    hd(ctx, 16, 24, 30, 20, '#b7791f');
    hd(ctx, 18, 22, 26, 18, '#e2b857');
    hd(ctx, 18, 16, 7, 10, '#fbd38d');
    hd(ctx, 26, 14, 7, 12, '#fef08a');
    hd(ctx, 34, 16, 7, 10, '#fbd38d');
    hd(ctx, 41, 20, 6, 10, '#ecc94b');
    hd(ctx, 14, 28, 7, 12, '#fbd38d');
    hd(ctx, 18, 42, 26, 11, '#5a3210');
    hd(ctx, 20, 44, 22, 4, '#f6e05e');
    hd(ctx, 28, 45, 6, 4, '#36d6ff');
  }, 64, true, true, 1);

  registerProceduralSprite('wpn_mace', (ctx) => {
    // Heavy Flanged Steel & Gold War Mace (64x64 HD)
    for (let i = 0; i < 28; i++) {
      hd(ctx, 10 + i, 52 - i, 5, 5, i % 4 === 0 ? '#5a3210' : '#8b5a2b');
      hd(ctx, 11 + i, 52 - i, 2, 2, '#d69e2e');
    }
    hd(ctx, 31, 10, 22, 22, '#2d3748');
    hd(ctx, 34, 13, 16, 16, '#718096');
    hd(ctx, 37, 15, 10, 10, '#cbd5e0');
    hd(ctx, 39, 17, 5, 5, '#ffffff');
    // Flanged steel spikes
    hd(ctx, 39, 4, 6, 7, '#e2e8f0');
    hd(ctx, 52, 18, 7, 6, '#e2e8f0');
    hd(ctx, 27, 8, 6, 6, '#ecc94b');
    hd(ctx, 50, 8, 6, 6, '#ecc94b');
    hd(ctx, 50, 30, 6, 6, '#ecc94b');
  }, 64, true, true, 1);

  registerProceduralSprite('wpn_heavy_bow', (ctx) => {
    // Reinforced Steel-Reinforced Heavy Warbow (64x64 HD)
    hd(ctx, 17, 9, 3, 46, '#e2e8f0'); // Bowstring
    hd(ctx, 20, 7, 15, 6, '#2d3748');
    hd(ctx, 33, 12, 11, 40, '#4a5568');
    hd(ctx, 36, 15, 6, 34, '#a0aec0');
    hd(ctx, 38, 19, 3, 26, '#edf2f7');
    hd(ctx, 20, 51, 15, 6, '#2d3748');
    hd(ctx, 32, 26, 13, 12, '#744210'); // Leather grip
    hd(ctx, 34, 28, 9, 8, '#d69e2e');
    // Nocked heavy golden war-arrow
    hd(ctx, 14, 30, 36, 4, '#ecc94b');
    hd(ctx, 48, 27, 8, 10, '#edf2f7');
    hd(ctx, 52, 29, 5, 6, '#ffffff');
  }, 64, true, true, 1);

  const extraShields = [
    { key: 'shd_bone',    c1: '#edf2f7', c2: '#cbd5e0', rim: '#4a5568', gem: '#90cdf4' },
    { key: 'shd_rattan',  c1: '#975a16', c2: '#48bb78', rim: '#5a3210', gem: '#9ae6b4' },
    { key: 'shd_bedrock', c1: '#1e2430', c2: '#4a5568', rim: '#0f1117', gem: '#b794f4' },
    { key: 'shd_mega',    c1: '#64748b', c2: '#e2b857', rim: '#1e293b', gem: '#fef08a' }
  ];
  for (const s of extraShields) {
    registerProceduralSprite(s.key, (ctx) => {
      hd(ctx, 14, 8, 36, 36, s.rim);
      hd(ctx, 18, 12, 28, 28, s.c1);
      hd(ctx, 23, 16, 18, 20, s.c2);
      hd(ctx, 18, 44, 28, 10, s.rim);
      hd(ctx, 22, 44, 20, 7, s.c1);
      hd(ctx, 27, 51, 10, 5, s.rim);
      // Specular corner shine & center boss gem
      hd(ctx, 20, 14, 8, 3, 'rgba(255,255,255,0.45)');
      hd(ctx, 28, 23, 8, 8, s.gem);
      hd(ctx, 30, 25, 3, 3, '#ffffff');
    }, 64, true, true, 1);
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

  // 3. PLAYERS (Legacy keys backed by our NEW 64x64 HD 16-Frame Hero Animator!)
  for (let cid = 0; cid < 5; cid++) {
    const f0 = getHeroFrameSprite(null, 0, cid);
    const f1 = getHeroFrameSprite(null, 6, cid);
    spriteCache.set(`player_${cid}_0`, f0);
    spriteCache.set(`player_${cid}_1`, f1);
    flashCache.set(`player_${cid}_0`, makeWhiteFlash(f0));
    flashCache.set(`player_${cid}_1`, makeWhiteFlash(f1));
    iconUrlCache.set(`player_${cid}_0`, f0.toDataURL('image/png'));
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

  // 4. HD RESOURCE NODES & ANIMATED BUILDINGS (64x64 native HD detail!)
  registerProceduralSprite('res_tree_oak', (ctx) => {
    // Rich layered oak trunk with roots & lush sunlit leaf clusters
    hd(ctx, 25, 36, 14, 22, '#5a3210');
    hd(ctx, 28, 36, 7, 20, '#8b5a2b');
    hd(ctx, 21, 53, 22, 5, '#4a250b');
    // Canopy shadow, mid & bright crown
    hd(ctx, 10, 16, 44, 26, '#1e523a');
    hd(ctx, 14, 9, 36, 26, '#2f855a');
    hd(ctx, 18, 6, 28, 19, '#48bb78');
    hd(ctx, 22, 8, 16, 10, '#68d391');
    hd(ctx, 26, 9, 8, 4, '#9ae6b4');
    // Tiny sunlit blossom specks
    hd(ctx, 18, 22, 3, 3, '#fef08a');
    hd(ctx, 41, 18, 3, 3, '#9ae6b4');
  }, 64, true, true, 1);

  registerProceduralSprite('res_tree_mist', (ctx) => {
    // Enchanted misty azure-violet conifer tree
    hd(ctx, 26, 38, 12, 20, '#322659');
    hd(ctx, 29, 38, 5, 18, '#553c9a');
    hd(ctx, 10, 22, 44, 20, '#1d4044');
    hd(ctx, 14, 12, 36, 22, '#285e61');
    hd(ctx, 18, 5, 28, 18, '#38b2ac');
    hd(ctx, 23, 7, 16, 10, '#81e6d9');
    hd(ctx, 28, 9, 6, 4, '#e6fffa');
    // Hanging bioluminescent wisp berries
    hd(ctx, 17, 36, 3, 4, '#5eead4');
    hd(ctx, 44, 34, 3, 4, '#63b3ed');
  }, 64, true, true, 1);

  registerProceduralSprite('res_stone', (ctx) => {
    hd(ctx, 10, 28, 44, 26, '#334155');
    hd(ctx, 14, 20, 36, 28, '#475569');
    hd(ctx, 18, 18, 26, 20, '#64748b');
    hd(ctx, 20, 20, 16, 10, '#94a3b8');
    hd(ctx, 23, 21, 8, 4, '#e2e8f0');
    hd(ctx, 34, 34, 12, 2, '#1e293b');
  }, 64, true, true, 1);

  registerProceduralSprite('res_iron', (ctx) => {
    hd(ctx, 10, 26, 44, 28, '#334155');
    hd(ctx, 15, 18, 34, 28, '#475569');
    hd(ctx, 19, 17, 24, 18, '#64748b');
    // Metallic iron & amber ore veins
    hd(ctx, 20, 24, 9, 7, '#e2e8f0');
    hd(ctx, 22, 25, 4, 3, '#ffffff');
    hd(ctx, 34, 21, 10, 8, '#f6ad55');
    hd(ctx, 36, 22, 4, 3, '#fefcbf');
    hd(ctx, 27, 36, 11, 7, '#cbd5e0');
    hd(ctx, 29, 37, 4, 3, '#ffffff');
  }, 64, true, true, 1);

  for (const [ek, el] of Object.entries(ELEMENTS)) {
    const darkC = shadeHex(el.color, 0.58);
    registerProceduralSprite(`res_crystal_${ek}`, (ctx) => {
      hd(ctx, 12, 44, 40, 12, '#1e293b');
      hd(ctx, 16, 42, 32, 10, '#334155');
      // 3 faceted crystal spires
      hd(ctx, 24, 8, 16, 38, darkC);
      hd(ctx, 26, 6, 12, 36, el.color);
      hd(ctx, 28, 10, 4, 22, '#ffffff');
      hd(ctx, 13, 20, 13, 26, darkC);
      hd(ctx, 15, 18, 9, 24, el.color);
      hd(ctx, 17, 21, 3, 14, '#ffffff');
      hd(ctx, 38, 18, 13, 28, darkC);
      hd(ctx, 40, 16, 9, 26, el.color);
      hd(ctx, 42, 20, 3, 14, '#ffffff');
    }, 64, true, true, 1);
  }

  // Animated 4-frame Campfire!
  for (let cf = 0; cf < 4; cf++) {
    const sway = [0, 2, -1, 1][cf];
    const tall = [0, 3, 1, -2][cf];
    registerProceduralSprite(`bld_campfire_${cf}`, (ctx) => {
      hd(ctx, 12, 44, 40, 10, '#4a250b');
      hd(ctx, 15, 41, 34, 9, '#744210');
      hd(ctx, 18, 39, 28, 7, '#975a16');
      // Layered flickering flame tongues
      hd(ctx, 19 + sway, 18 - tall, 26, 24 + tall, '#e53e3e');
      hd(ctx, 22 + sway, 22 - Math.round(tall * 0.7), 20, 20 + Math.round(tall * 0.7), '#ed8936');
      hd(ctx, 25 + Math.round(sway * 0.5), 27, 14, 15, '#f6e05e');
      hd(ctx, 28, 31, 8, 10, '#ffffff');
      // Rising floating spark
      hd(ctx, 28 + sway * 2, 10 - cf * 2, 3, 3, '#fef08a');
    }, 64, true, cf === 0, 1);
  }
  spriteCache.set('bld_campfire', spriteCache.get('bld_campfire_0'));
  flashCache.set('bld_campfire', flashCache.get('bld_campfire_0'));
  iconUrlCache.set('bld_campfire', spriteCache.get('bld_campfire_0').toDataURL('image/png'));

  // Animated 4-frame Arcane Forge!
  for (let ff = 0; ff < 4; ff++) {
    const floatY = [0, -2, -3, -1][ff];
    registerProceduralSprite(`bld_forge_${ff}`, (ctx) => {
      hd(ctx, 10, 36, 44, 20, '#1e293b');
      hd(ctx, 14, 24, 36, 15, '#475569');
      hd(ctx, 18, 20, 28, 6, '#cbd5e0');
      hd(ctx, 20, 21, 24, 2, '#ffffff');
      // Glowing runic anvil inlay
      hd(ctx, 24, 38, 16, 4, '#36d6ff');
      // Levitating arcane crystal core
      hd(ctx, 26, 6 + floatY, 12, 12, '#3182ce');
      hd(ctx, 28, 4 + floatY, 8, 14, '#36d6ff');
      hd(ctx, 30, 7 + floatY, 4, 8, '#ffffff');
    }, 64, true, ff === 0, 1);
  }
  spriteCache.set('bld_forge', spriteCache.get('bld_forge_0'));
  flashCache.set('bld_forge', flashCache.get('bld_forge_0'));
  iconUrlCache.set('bld_forge', spriteCache.get('bld_forge_0').toDataURL('image/png'));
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

  // 5. TRUE NATIVE 64x64 HD MONSTERS (scale=1 high-density pixel art!)
  const slimes = [
    { key: 'slime_water', c0: '#1a85b8', c1: '#36d6ff', c2: '#b3f0ff', core: '#0d4f73' },
    { key: 'slime_earth', c0: '#276749', c1: '#48bb78', c2: '#c6f6d5', core: '#1c4532' },
    { key: 'slime_fire',  c0: '#b91c1c', c1: '#ff4d36', c2: '#fde68a', core: '#7f1d1d' }
  ];
  for (const s of slimes) {
    registerProceduralSprite(s.key, (ctx) => {
      hd(ctx, 10, 32, 44, 22, s.c0);
      hd(ctx, 12, 24, 40, 26, s.c1);
      hd(ctx, 17, 17, 30, 12, s.c1);
      hd(ctx, 22, 14, 20, 6, s.c2);
      // Translucent inner core & glossy highlight bubbles
      hd(ctx, 20, 30, 24, 14, s.core);
      hd(ctx, 17, 21, 10, 6, s.c2);
      hd(ctx, 19, 22, 4, 3, '#ffffff');
      hd(ctx, 41, 28, 4, 4, s.c2);
      // Expressive glowing eyes
      hd(ctx, 21, 34, 6, 7, '#0f172a');
      hd(ctx, 22, 35, 2, 2, '#ffffff');
      hd(ctx, 37, 34, 6, 7, '#0f172a');
      hd(ctx, 38, 35, 2, 2, '#ffffff');
    }, 64, true, false, 1);
  }

  registerProceduralSprite('mob_goblin', (ctx) => {
    // Armored Savage Goblin Raider (64x64 native HD)
    hd(ctx, 20, 44, 9, 12, '#4a250b');
    hd(ctx, 35, 44, 9, 12, '#4a250b');
    hd(ctx, 18, 28, 28, 20, '#5a3210');
    hd(ctx, 21, 30, 22, 14, '#8b5a2b');
    hd(ctx, 20, 40, 24, 4, '#2d3748');
    hd(ctx, 29, 39, 6, 5, '#ecc94b');
    // Head + Pointed Ears + Jagged Mohawk
    hd(ctx, 18, 12, 28, 18, '#2f855a');
    hd(ctx, 20, 14, 24, 15, '#48bb78');
    hd(ctx, 8, 16, 11, 6, '#38a169');
    hd(ctx, 45, 16, 11, 6, '#38a169');
    hd(ctx, 22, 19, 6, 4, '#ef4444');
    hd(ctx, 23, 20, 2, 2, '#fef08a');
    hd(ctx, 36, 19, 6, 4, '#ef4444');
    hd(ctx, 37, 20, 2, 2, '#fef08a');
    // Jagged iron cleaver
    hd(ctx, 46, 22, 8, 22, '#64748b');
    hd(ctx, 48, 24, 5, 18, '#cbd5e0');
    hd(ctx, 51, 24, 2, 16, '#ffffff');
  }, 64, true, false, 1);

  registerProceduralSprite('mob_wind_sprite', (ctx) => {
    // Ethereal Gale Spirit with layered translucent wings (64x64 native HD)
    hd(ctx, 6, 20, 52, 14, '#34d399');
    hd(ctx, 10, 22, 44, 10, '#a7f3d0');
    hd(ctx, 14, 16, 36, 6, '#ecfdf5');
    hd(ctx, 19, 15, 26, 28, '#10b981');
    hd(ctx, 22, 17, 20, 22, '#6ee7b7');
    hd(ctx, 25, 20, 14, 14, '#d1fae5');
    hd(ctx, 24, 25, 5, 6, '#064e3b');
    hd(ctx, 25, 26, 2, 2, '#ffffff');
    hd(ctx, 35, 25, 5, 6, '#064e3b');
    hd(ctx, 36, 26, 2, 2, '#ffffff');
    // Swirling breeze tail
    hd(ctx, 26, 42, 12, 12, '#34d399');
    hd(ctx, 29, 46, 6, 10, '#a7f3d0');
  }, 64, true, false, 1);

  registerProceduralSprite('mob_skeleton_mage', (ctx) => {
    // Arcane Lich Acolyte with tattered purple hood, skull & ember staff (64x64 HD)
    hd(ctx, 17, 26, 30, 30, '#3b0764');
    hd(ctx, 20, 28, 24, 26, '#581c87');
    hd(ctx, 27, 28, 10, 26, '#7e22ce');
    hd(ctx, 26, 30, 12, 3, '#ecc94b');
    // Detailed skull face
    hd(ctx, 21, 9, 22, 19, '#e2e8f0');
    hd(ctx, 23, 11, 18, 14, '#ffffff');
    hd(ctx, 24, 16, 5, 5, '#1e1b4b');
    hd(ctx, 25, 17, 3, 3, '#c084fc');
    hd(ctx, 35, 16, 5, 5, '#1e1b4b');
    hd(ctx, 36, 17, 3, 3, '#c084fc');
    hd(ctx, 27, 24, 10, 3, '#cbd5e0');
    // Arcane fire staff
    hd(ctx, 48, 12, 5, 42, '#581c87');
    hd(ctx, 49, 14, 2, 38, '#a855f7');
    hd(ctx, 45, 6, 11, 11, '#ef4444');
    hd(ctx, 47, 8, 7, 7, '#f6e05e');
    hd(ctx, 49, 10, 3, 3, '#ffffff');
  }, 64, true, false, 1);

  registerProceduralSprite('mob_golem', (ctx) => {
    // Heavy Crystal-Core Stone Golem (64x64 HD)
    hd(ctx, 13, 14, 38, 38, '#475569');
    hd(ctx, 16, 17, 32, 30, '#64748b');
    hd(ctx, 20, 19, 24, 12, '#94a3b8');
    // Massive boulder arms
    hd(ctx, 5, 20, 12, 28, '#334155');
    hd(ctx, 7, 22, 8, 22, '#64748b');
    hd(ctx, 47, 20, 12, 28, '#334155');
    hd(ctx, 49, 22, 8, 22, '#64748b');
    // Glowing amber runes & chest core
    hd(ctx, 21, 22, 8, 5, '#f97316');
    hd(ctx, 35, 22, 8, 5, '#f97316');
    hd(ctx, 25, 31, 14, 14, '#d97706');
    hd(ctx, 28, 34, 8, 8, '#fef08a');
    hd(ctx, 30, 36, 4, 4, '#ffffff');
  }, 64, true, false, 1);

  registerProceduralSprite('mob_lux_sentinel', (ctx) => {
    // Radiant Golden Automaton Sentinel (64x64 HD)
    hd(ctx, 8, 18, 48, 13, '#d97706');
    hd(ctx, 11, 20, 42, 9, '#fef08a');
    hd(ctx, 19, 12, 26, 40, '#b45309');
    hd(ctx, 22, 15, 20, 34, '#f59e0b');
    hd(ctx, 25, 18, 14, 26, '#fde68a');
    hd(ctx, 26, 22, 12, 12, '#38bdf8');
    hd(ctx, 28, 24, 8, 8, '#ffffff');
  }, 64, true, false, 1);

  registerProceduralSprite('mob_void_wraith', (ctx) => {
    // Abyssal Void Wraith with jagged shadow cloak & scarlet eyes (64x64 HD)
    hd(ctx, 14, 12, 36, 42, '#1e1b4b');
    hd(ctx, 18, 16, 28, 32, '#4c1d95');
    hd(ctx, 22, 20, 20, 22, '#7c3aed');
    hd(ctx, 24, 22, 5, 6, '#ff2e2e');
    hd(ctx, 25, 23, 2, 2, '#fef08a');
    hd(ctx, 35, 22, 5, 6, '#ff2e2e');
    hd(ctx, 36, 23, 2, 2, '#fef08a');
    // Floating dark wispy tendrils
    hd(ctx, 16, 48, 6, 10, '#312e81');
    hd(ctx, 29, 50, 6, 10, '#4c1d95');
    hd(ctx, 42, 48, 6, 10, '#312e81');
  }, 64, true, false, 1);

  registerProceduralSprite('mob_wave_sensor', (ctx) => {
    // All-Seeing Astral Radar Eye Drone (64x64 HD)
    hd(ctx, 8, 25, 48, 14, '#ca8a04');
    hd(ctx, 11, 27, 42, 10, '#facc15');
    hd(ctx, 14, 16, 36, 32, '#1d4ed8');
    hd(ctx, 18, 12, 28, 40, '#2563eb');
    hd(ctx, 20, 20, 24, 24, '#fef08a');
    hd(ctx, 24, 24, 16, 16, '#0f172a');
    hd(ctx, 28, 28, 8, 8, '#ef4444');
    hd(ctx, 30, 29, 3, 3, '#ffffff');
  }, 64, true, false, 1);

  // 6. ULTRA-HD 512x512 BOSSES (All 10 Distinct Bosses — 128x128 base architecture at 4px + native 512x512 micro-detail pass!)
  const bp = (ctx, x, y, w, h, color) => hd(ctx, x * 4, y * 4, w * 4, h * 4, color);
  const bossDraws = {
    boss_colossus: (ctx) => {
      // Ignis Crystal-Magma Colossus (256x256)
      // Towering obsidian shoulders & molten magma crown
      bp(ctx, 10, 32, 26, 62, '#1e293b');
      bp(ctx, 14, 36, 18, 52, '#334155');
      bp(ctx, 92, 32, 26, 62, '#1e293b');
      bp(ctx, 96, 36, 18, 52, '#334155');
      bp(ctx, 12, 40, 20, 8, '#ef4444');
      bp(ctx, 96, 40, 20, 8, '#ef4444');
      // Armored titan torso & legs
      bp(ctx, 28, 24, 72, 84, '#334155');
      bp(ctx, 34, 28, 60, 74, '#475569');
      bp(ctx, 40, 32, 48, 36, '#64748b');
      // Volcanic jagged crystal crown
      bp(ctx, 38, 12, 52, 18, '#b91c1c');
      bp(ctx, 44, 6, 12, 20, '#ff4d36');
      bp(ctx, 58, 4, 12, 22, '#f97316');
      bp(ctx, 72, 6, 12, 20, '#ff4d36');
      bp(ctx, 61, 8, 6, 12, '#fef08a');
      // Glowing molten visor eyes
      bp(ctx, 42, 44, 16, 10, '#7f1d1d');
      bp(ctx, 44, 46, 12, 6, '#fff570');
      bp(ctx, 70, 44, 16, 10, '#7f1d1d');
      bp(ctx, 72, 46, 12, 6, '#fff570');
      // Radiant Aqua-Crystal Reactor Chest Core + magma cracks
      bp(ctx, 46, 64, 36, 30, '#0c4a6e');
      bp(ctx, 50, 68, 28, 22, '#36d6ff');
      bp(ctx, 56, 72, 16, 14, '#e0f2fe');
      bp(ctx, 60, 75, 8, 8, '#ffffff');
      bp(ctx, 36, 84, 10, 4, '#ff4d36');
      bp(ctx, 82, 84, 10, 4, '#ff4d36');
    },
    boss_selene: (ctx) => {
      // Full-Moon Priestess Selene's Shadow (256x256)
      // Giant luminous crescent moon halo behind head
      bp(ctx, 24, 6, 80, 12, '#facc15');
      bp(ctx, 28, 8, 72, 8, '#fef9c3');
      bp(ctx, 18, 14, 14, 14, '#facc15');
      bp(ctx, 96, 14, 14, 14, '#facc15');
      // Billowing frost-water priestess mantle & wings
      bp(ctx, 14, 40, 100, 42, '#0c4a6e');
      bp(ctx, 18, 44, 92, 34, '#0284c7');
      bp(ctx, 24, 48, 80, 26, '#36d6ff');
      // Layered royal lunar robes
      bp(ctx, 36, 36, 56, 78, '#1e3a5f');
      bp(ctx, 42, 40, 44, 70, '#2a4365');
      bp(ctx, 52, 44, 24, 64, '#38bdf8');
      bp(ctx, 56, 48, 16, 56, '#e0f2fe');
      // Silver-white lunar hair & face
      bp(ctx, 42, 18, 44, 28, '#cbd5e0');
      bp(ctx, 46, 20, 36, 24, '#f8fafc');
      bp(ctx, 48, 30, 11, 8, '#7c3aed');
      bp(ctx, 50, 32, 5, 4, '#e9d5ff');
      bp(ctx, 69, 30, 11, 8, '#7c3aed');
      bp(ctx, 71, 32, 5, 4, '#e9d5ff');
      // Gilded lunar trim
      bp(ctx, 36, 108, 56, 6, '#e2b857');
    },
    boss_pegasus: (ctx) => {
      // Radiant Winged Pegasus Sovereign (256x256)
      // Wide feathered golden-white angelic wings
      bp(ctx, 8, 18, 52, 36, '#eab308');
      bp(ctx, 12, 22, 44, 28, '#fef08a');
      bp(ctx, 16, 26, 34, 20, '#ffffff');
      bp(ctx, 68, 18, 52, 36, '#eab308');
      bp(ctx, 72, 22, 44, 28, '#fef08a');
      // Armored celestial stallion body
      bp(ctx, 20, 48, 86, 42, '#cbd5e0');
      bp(ctx, 24, 52, 78, 34, '#f8fafc');
      bp(ctx, 42, 52, 42, 22, '#2563eb');
      bp(ctx, 46, 56, 34, 14, '#63b3ed');
      bp(ctx, 54, 58, 18, 10, '#facc15');
      // Regal head, mane & golden horn
      bp(ctx, 76, 18, 32, 38, '#e2e8f0');
      bp(ctx, 80, 22, 24, 30, '#ffffff');
      bp(ctx, 94, 8, 12, 16, '#f59e0b');
      bp(ctx, 97, 10, 6, 12, '#fef08a');
      bp(ctx, 92, 30, 8, 6, '#38bdf8');
      // Armored hooves/legs
      bp(ctx, 26, 88, 14, 28, '#cbd5e0');
      bp(ctx, 26, 108, 14, 8, '#eab308');
      bp(ctx, 84, 88, 14, 28, '#cbd5e0');
      bp(ctx, 84, 108, 14, 8, '#eab308');
    },
    boss_muramasa: (ctx) => {
      // Demon-God Blademaster Muramasa (256x256)
      // Towering crimson cursed katana
      bp(ctx, 98, 10, 14, 104, '#7f1d1d');
      bp(ctx, 101, 14, 8, 96, '#ef4444');
      bp(ctx, 104, 18, 3, 86, '#fecaca');
      bp(ctx, 92, 86, 26, 6, '#d4af37');
      // Dark samurai shogun armor & violet spirit aura
      bp(ctx, 24, 34, 74, 80, '#111827');
      bp(ctx, 30, 38, 62, 70, '#1f2937');
      bp(ctx, 36, 46, 50, 14, '#7f1d1d');
      bp(ctx, 36, 66, 50, 14, '#7f1d1d');
      bp(ctx, 34, 44, 54, 4, '#d4af37');
      bp(ctx, 34, 64, 54, 4, '#d4af37');
      // Demon Kabuto helm with blazing crimson horns
      bp(ctx, 26, 18, 70, 22, '#581c87');
      bp(ctx, 32, 22, 58, 16, '#9333ea');
      bp(ctx, 34, 6, 12, 22, '#dc2626');
      bp(ctx, 37, 8, 6, 16, '#fca5a5');
      bp(ctx, 76, 6, 12, 22, '#dc2626');
      bp(ctx, 79, 8, 6, 16, '#fca5a5');
      // Glowing scarlet oni eyes
      bp(ctx, 42, 40, 12, 8, '#ff2e2e');
      bp(ctx, 45, 42, 6, 4, '#fef08a');
      bp(ctx, 68, 40, 12, 8, '#ff2e2e');
      bp(ctx, 71, 42, 6, 4, '#fef08a');
    },
    boss_jormungandr: (ctx) => {
      // World Serpent Jormungandr (256x256)
      // Coiled emerald-jade serpent body with scale plates
      bp(ctx, 16, 64, 96, 48, '#14532d');
      bp(ctx, 22, 68, 84, 38, '#166534');
      for (let i = 0; i < 6; i++) {
        bp(ctx, 26 + i * 13, 74, 9, 12, '#22c55e');
        bp(ctx, 28 + i * 13, 90, 9, 10, '#4ade80');
      }
      // Rising armored hood & serpent head
      bp(ctx, 28, 28, 72, 46, '#15803d');
      bp(ctx, 34, 32, 60, 38, '#22c55e');
      bp(ctx, 38, 12, 52, 28, '#4ade80');
      bp(ctx, 44, 16, 40, 18, '#86efac');
      // Venomous violet slit eyes & razor ivory fangs
      bp(ctx, 42, 28, 14, 12, '#581c87');
      bp(ctx, 46, 30, 6, 8, '#e9d5ff');
      bp(ctx, 72, 28, 14, 12, '#581c87');
      bp(ctx, 76, 30, 6, 8, '#e9d5ff');
      bp(ctx, 46, 44, 8, 18, '#ffffff');
      bp(ctx, 74, 44, 8, 18, '#ffffff');
      bp(ctx, 48, 56, 4, 6, '#a855f7');
      bp(ctx, 76, 56, 4, 6, '#a855f7');
    },
    boss_shamash: (ctx) => {
      // Solar Judgment Avatar Shamash (256x256)
      // Blazing sun-ray crown
      bp(ctx, 12, 12, 104, 18, '#f59e0b');
      bp(ctx, 16, 16, 96, 10, '#fef08a');
      for (let i = 0; i < 5; i++) {
        bp(ctx, 22 + i * 20, 4, 8, 14, '#fff570');
      }
      // Monolithic gilded sun deity carapace
      bp(ctx, 24, 28, 80, 86, '#92400e');
      bp(ctx, 30, 34, 68, 74, '#d97706');
      bp(ctx, 36, 40, 56, 62, '#f59e0b');
      bp(ctx, 42, 46, 44, 46, '#fde047');
      // Blazing solar furnace core
      bp(ctx, 48, 52, 32, 32, '#dc2626');
      bp(ctx, 54, 58, 20, 20, '#ff7733');
      bp(ctx, 58, 62, 12, 12, '#ffffff');
    },
    boss_hive_queen: (ctx) => {
      // Venom Hive Empress Vespa (256x256)
      // Iridescent translucent crystal wings
      bp(ctx, 8, 30, 112, 34, '#93c5fd');
      bp(ctx, 14, 34, 100, 26, '#e0f2fe');
      bp(ctx, 20, 38, 88, 14, '#ffffff');
      // Striped gilded queen thorax & stinger abdomen
      bp(ctx, 32, 38, 64, 74, '#d97706');
      bp(ctx, 36, 42, 56, 66, '#facc15');
      bp(ctx, 34, 54, 60, 12, '#18181b');
      bp(ctx, 34, 76, 60, 12, '#18181b');
      bp(ctx, 44, 96, 40, 12, '#18181b');
      bp(ctx, 58, 108, 12, 14, '#a855f7');
      // Royal jeweled head & crimson compound eyes
      bp(ctx, 42, 16, 44, 26, '#ca8a04');
      bp(ctx, 46, 20, 36, 20, '#facc15');
      bp(ctx, 48, 24, 12, 12, '#dc2626');
      bp(ctx, 51, 26, 4, 4, '#fecaca');
      bp(ctx, 68, 24, 12, 12, '#dc2626');
      bp(ctx, 71, 26, 4, 4, '#fecaca');
      bp(ctx, 54, 8, 20, 10, '#fef08a');
    },
    boss_waltz: (ctx) => {
      // Mad Masquerade Phantom Waltz (256x256)
      // Swirling amethyst opera gown & phantom cloak
      bp(ctx, 20, 42, 88, 74, '#3b0764');
      bp(ctx, 28, 46, 72, 66, '#581c87');
      bp(ctx, 38, 52, 52, 56, '#9333ea');
      bp(ctx, 46, 58, 36, 46, '#c084fc');
      bp(ctx, 24, 108, 80, 6, '#f472b6');
      // Porcelain masquerade head & black domino mask
      bp(ctx, 42, 16, 44, 30, '#e2e8f0');
      bp(ctx, 46, 20, 36, 24, '#ffffff');
      bp(ctx, 42, 24, 44, 12, '#18181b');
      bp(ctx, 50, 28, 10, 6, '#f472b6');
      bp(ctx, 53, 29, 4, 3, '#ffffff');
      bp(ctx, 68, 28, 10, 6, '#f472b6');
      bp(ctx, 71, 29, 4, 3, '#ffffff');
      // Floating crescent notes
      bp(ctx, 12, 26, 12, 24, '#f472b6');
      bp(ctx, 104, 26, 12, 24, '#c084fc');
    },
    boss_destroyer_dragon: (ctx) => {
      // Mythic Cataclysm Dragon Lord of Destruction (256x256)
      // Sweeping massive crimson-obsidian dragon wings
      bp(ctx, 4, 28, 120, 48, '#450a0a');
      bp(ctx, 8, 32, 112, 38, '#7f1d1d');
      bp(ctx, 14, 36, 100, 26, '#991b1b');
      bp(ctx, 22, 42, 84, 12, '#dc2626');
      // Obsidian scaled dragon body
      bp(ctx, 34, 26, 60, 86, '#0f172a');
      bp(ctx, 40, 30, 48, 76, '#1e293b');
      // Horned dragon skull & glowing molten jaw
      bp(ctx, 42, 12, 44, 30, '#991b1b');
      bp(ctx, 46, 16, 36, 24, '#dc2626');
      bp(ctx, 34, 4, 12, 18, '#d97706');
      bp(ctx, 36, 6, 6, 12, '#fef08a');
      bp(ctx, 82, 4, 12, 18, '#d97706');
      bp(ctx, 86, 6, 6, 12, '#fef08a');
      bp(ctx, 48, 24, 12, 8, '#fff570');
      bp(ctx, 68, 24, 12, 8, '#fff570');
      // Apocalyptic glowing heart core
      bp(ctx, 50, 52, 28, 34, '#ef4444');
      bp(ctx, 55, 58, 18, 22, '#f97316');
      bp(ctx, 59, 63, 10, 12, '#fef08a');
    },
    boss_proto_destroyer: (ctx) => {
      // Mythic Orbital Sovereign Proto-Destroyer (256x256)
      // Twin floating railgun pylons & crimson orbital wings
      bp(ctx, 8, 42, 112, 42, '#7f1d1d');
      bp(ctx, 14, 46, 100, 34, '#dc2626');
      bp(ctx, 4, 24, 14, 80, '#1e293b');
      bp(ctx, 7, 28, 8, 72, '#ef4444');
      bp(ctx, 110, 24, 14, 80, '#1e293b');
      bp(ctx, 113, 28, 8, 72, '#ef4444');
      // Central obsidian-gold orbital monolith chassis
      bp(ctx, 22, 18, 84, 92, '#111827');
      bp(ctx, 28, 24, 72, 80, '#1f2937');
      bp(ctx, 34, 30, 60, 68, '#7f1d1d');
      bp(ctx, 42, 38, 44, 52, '#ef4444');
      // Blinding white-gold mythic singularity eye
      bp(ctx, 48, 46, 32, 32, '#facc15');
      bp(ctx, 54, 52, 20, 20, '#fef9c3');
      bp(ctx, 58, 56, 12, 12, '#ffffff');
    }
  };
  // Native 512x512 fine micro-detail pass for every Boss (armor rivets, glowing arcane runes, specular flares!)
  const drawBoss512MicroDetail = (ctx, bKey) => {
    const accentMap = {
      boss_colossus: ['#ff4d36', '#36d6ff', '#fef08a'],
      boss_selene: ['#38bdf8', '#facc15', '#e0f2fe'],
      boss_pegasus: ['#fef08a', '#63b3ed', '#ffffff'],
      boss_muramasa: ['#ef4444', '#c084fc', '#f4e2b8'],
      boss_jormungandr: ['#4ade80', '#a855f7', '#dcfce7'],
      boss_shamash: ['#fef08a', '#ff7733', '#ffffff'],
      boss_hive_queen: ['#facc15', '#a855f7', '#e0f2fe'],
      boss_waltz: ['#f472b6', '#c084fc', '#ffffff'],
      boss_destroyer_dragon: ['#ef4444', '#facc15', '#ffffff'],
      boss_proto_destroyer: ['#ef4444', '#facc15', '#ffffff']
    };
    const [c1, c2, c3] = accentMap[bKey] || ['#f4e2b8', '#67cde8', '#ffffff'];
    // Subtle forged armor bevel highlights & symmetrical filigree rivets on 512x512 grid
    for (let i = 0; i < 8; i++) {
      const y = 132 + i * 32;
      hd(ctx, 168, y, 4, 14, c1);
      hd(ctx, 340, y, 4, 14, c1);
      hd(ctx, 174, y + 4, 3, 3, c3);
      hd(ctx, 335, y + 4, 3, 3, c3);
    }
    // Crisp celestial diamond energy nodes & 2px arcane corner sparks
    for (const [sx, sy] of [[96, 140], [416, 140], [120, 360], [392, 360], [256, 76]]) {
      hd(ctx, sx - 6, sy - 1, 12, 2, c2);
      hd(ctx, sx - 1, sy - 6, 2, 12, c2);
      hd(ctx, sx - 2, sy - 2, 4, 4, c3);
    }
    // Central high-energy core specular glint
    hd(ctx, 248, 224, 16, 3, c3);
    hd(ctx, 254, 218, 4, 15, c3);
  };

  for (const [bKey, fn] of Object.entries(bossDraws)) {
    registerProceduralSprite(bKey, (ctx) => {
      fn(ctx);
      drawBoss512MicroDetail(ctx, bKey);
    }, 512, true, true, 3);
  }
}
