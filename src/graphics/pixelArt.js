// HD Pixel Art, 16-Frame Hero Animator, Weapon Illustration Enhancer & Rich Biome Scenery Engine
import { ELEMENTS, RARITY } from '../constants.js';
import { PACK_ASSETS } from '../data/packAssets.js';
import { ULTIMATE_MAP } from '../data/items_perks.js';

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

// ===================== HD 64x64 NATIVE 16-FRAME HERO PIXEL ANIMATOR =====================
// Frames 0..3:  Idle Breathing (4 frames: chest breathe, hair sway, cape flutter, blink on frame 3)
// Frames 4..11: Smooth 8-Phase Run Cycle (8 anatomical stride phases + dynamic cape & hair flow)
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

  const hairDark = shadeHex(pal.hair, 0.72);
  const hairLight = shadeHex(pal.hair, 1.22);
  const armorDark = shadeHex(pal.armor, 0.68);
  const armorMid = pal.armor;
  const armorHi = pal.armorHi || shadeHex(pal.armor, 1.35);
  const capeDark = shadeHex(pal.cape, 0.68);
  const capeMid = pal.cape;
  const skinDark = shadeHex(pal.skin, 0.86);

  // Compute exact animation kinematics across all 16 frames!
  let bobY = 0;
  let leanX = 0;
  let leftLegX = 0, leftLegY = 0, rightLegX = 0, rightLegY = 0;
  let leftArmX = 0, leftArmY = 0, rightArmX = 0, rightArmY = 0;
  let capeWave = 0;
  let hairWave = 0;
  let blink = false;
  let atkGlow = 0;

  if (isIdle) {
    // 4-frame gentle breathing & breeze
    const breathe = [0, 0, -1, 0][f];
    bobY = breathe;
    capeWave = [0, 1, 2, 1][f];
    hairWave = [0, 1, 1, 0][f];
    blink = (f === 3);
  } else if (isWalk) {
    // 8-frame anatomical run cycle (phase 0..7)
    const wp = f - 4;
    const rad = (wp / 8) * Math.PI * 2;
    const stride = Math.sin(rad);
    const liftL = Math.max(0, -Math.cos(rad));
    const liftR = Math.max(0, Math.cos(rad));
    bobY = Math.round(-Math.abs(Math.sin(rad)) * 2.2);
    leanX = 1;
    leftLegX = Math.round(stride * 5.5);
    leftLegY = Math.round(-liftL * 3.5);
    rightLegX = Math.round(-stride * 5.5);
    rightLegY = Math.round(-liftR * 3.5);
    leftArmX = Math.round(-stride * 4);
    leftArmY = Math.round(liftR * 1.5);
    rightArmX = Math.round(stride * 4);
    rightArmY = Math.round(liftL * 1.5);
    capeWave = Math.round(3 + Math.sin(rad - 0.8) * 2.5);
    hairWave = Math.round(2 + Math.cos(rad) * 2);
  } else if (isAtk) {
    // 4-frame attack / cast sequence: 12=windup, 13=lunge, 14=peak impact, 15=recovery
    const ap = f - 12;
    leanX = [-2, 3, 4, 1][ap];
    bobY = [1, -2, -1, 0][ap];
    leftLegX = [-2, -4, -3, -1][ap];
    rightLegX = [1, 5, 5, 2][ap];
    rightArmX = [-5, 7, 8, 3][ap];
    rightArmY = [-3, -2, 0, 1][ap];
    leftArmX = [2, -4, -5, -1][ap];
    capeWave = [1, 6, 7, 3][ap];
    hairWave = [-1, 5, 6, 2][ap];
    atkGlow = [0.25, 0.75, 1.0, 0.35][ap];
  }

  const cx = 32 + leanX;
  const baseY = 12 + bobY;

  // --- 1. Back Silhouette Special Props (Wings / Halo / Chains / Twin-tails / Long Hair) ---
  if (pal.style === 'wings') {
    // Apocalyptic tattered obsidian-crimson energy wings
    const wf = Math.round(Math.sin((f / 16) * Math.PI * 2) * 2);
    hd(ctx, cx - 22, baseY + 14 + wf, 12, 16, '#18181b');
    hd(ctx, cx - 26, baseY + 10 + wf, 9, 10, '#7f1d1d');
    hd(ctx, cx - 24, baseY + 12 + wf, 4, 4, '#ef4444');
    hd(ctx, cx + 10, baseY + 14 - wf, 12, 16, '#18181b');
    hd(ctx, cx + 17, baseY + 10 - wf, 9, 10, '#7f1d1d');
    hd(ctx, cx + 20, baseY + 12 - wf, 4, 4, '#ef4444');
  } else if (pal.style === 'halo') {
    // Floating geometric teal spacetime halo behind shoulders
    const hf = f % 4 === 1 || f % 4 === 2 ? -1 : 0;
    hd(ctx, cx - 15, baseY + 6 + hf, 30, 2, '#5eead4');
    hd(ctx, cx - 17, baseY + 10 + hf, 3, 12, '#2dd4bf');
    hd(ctx, cx + 14, baseY + 10 + hf, 3, 12, '#2dd4bf');
    hd(ctx, cx - 15, baseY + 22 + hf, 30, 2, '#14b8a6');
  } else if (pal.style === 'warden') {
    // Floating amethyst lock-chains & monolith shards
    const cf = Math.round(Math.sin((f / 8) * Math.PI) * 2);
    hd(ctx, cx - 20, baseY + 14 + cf, 4, 14, '#7e22ce');
    hd(ctx, cx - 19, baseY + 16 + cf, 2, 10, '#d8b4fe');
    hd(ctx, cx + 16, baseY + 12 - cf, 4, 14, '#7e22ce');
    hd(ctx, cx + 17, baseY + 14 - cf, 2, 10, '#d8b4fe');
  } else if (pal.style === 'dancer') {
    // Swirling floating mint-jade silk dancer ribbons
    const rf = Math.round(Math.sin((f / 8) * Math.PI * 2) * 3);
    hd(ctx, cx - 22 - capeWave * 0.4, baseY + 20 + rf, 10, 4, '#a7f3d0');
    hd(ctx, cx - 25 - capeWave * 0.5, baseY + 24 + rf, 7, 10, '#6ee7b7');
    hd(ctx, cx + 13, baseY + 18 - rf, 10, 4, '#a7f3d0');
    hd(ctx, cx + 18, baseY + 22 - rf, 6, 11, '#34d399');
  }

  // --- 2. Flowing Multi-Layer Cape / Cloak ---
  const cShift = Math.round(capeWave);
  hd(ctx, cx - 13 - cShift, baseY + 17, 25 + Math.round(cShift * 0.6), 21, capeDark);
  hd(ctx, cx - 11 - Math.round(cShift * 0.7), baseY + 16, 22 + Math.round(cShift * 0.4), 19, capeMid);
  // Gilded / glowing bottom trim on cape
  hd(ctx, cx - 12 - cShift, baseY + 35, 24 + Math.round(cShift * 0.6), 3, pal.trim);

  // Back long hair for long-haired styles
  if (['valkyrie', 'priestess', 'twintails', 'ponytail', 'goggles', 'strategist', 'wings', 'witch', 'warden', 'dancer'].includes(pal.style)) {
    const hw = Math.round(hairWave);
    if (pal.style === 'twintails' || pal.style === 'goggles') {
      hd(ctx, cx - 16 - hw, baseY + 6, 7, 22, hairDark);
      hd(ctx, cx - 15 - hw, baseY + 7, 5, 19, pal.hair);
      hd(ctx, cx - 14 - hw, baseY + 12, 2, 10, pal.hairAccent);
      hd(ctx, cx + 9 + Math.round(hw * 0.4), baseY + 6, 7, 22, hairDark);
      hd(ctx, cx + 10 + Math.round(hw * 0.4), baseY + 7, 5, 19, pal.hair);
      hd(ctx, cx + 12 + Math.round(hw * 0.4), baseY + 12, 2, 10, pal.hairAccent);
    } else if (pal.style === 'ponytail') {
      hd(ctx, cx - 17 - hw, baseY + 5, 10, 18, hairDark);
      hd(ctx, cx - 15 - hw, baseY + 6, 7, 15, pal.hair);
      hd(ctx, cx - 14 - hw, baseY + 9, 3, 10, pal.hairAccent);
    } else {
      hd(ctx, cx - 12 - Math.round(hw * 0.6), baseY + 7, 24, 20, hairDark);
      hd(ctx, cx - 10 - Math.round(hw * 0.4), baseY + 8, 20, 17, pal.hair);
    }
  }

  // --- 3. Animated Legs & Armored Boots (High-Density 8-Phase Stride!) ---
  const legBaseY = 44 + Math.round(bobY * 0.4);
  // Left leg
  hd(ctx, cx - 7 + leftLegX, legBaseY + leftLegY, 5, 7, armorDark);
  hd(ctx, cx - 7 + leftLegX, legBaseY + 6 + leftLegY, 6, 5, '#2b1e19');
  hd(ctx, cx - 6 + leftLegX, legBaseY + 6 + leftLegY, 4, 2, pal.trim);
  // Right leg
  hd(ctx, cx + 2 + rightLegX, legBaseY + rightLegY, 5, 7, armorDark);
  hd(ctx, cx + 2 + rightLegX, legBaseY + 6 + rightLegY, 6, 5, '#3b2922');
  hd(ctx, cx + 3 + rightLegX, legBaseY + 6 + rightLegY, 4, 2, pal.trim);

  // --- 4. Torso, Armored Cuirass / Gown, Shoulder Pauldrons & Belt ---
  hd(ctx, cx - 9, baseY + 17, 18, 16, armorDark);
  hd(ctx, cx - 8, baseY + 18, 16, 13, armorMid);
  // Chest highlight & central emblem
  hd(ctx, cx - 5, baseY + 19, 10, 7, armorHi);
  hd(ctx, cx - 2, baseY + 20, 4, 4, pal.trim);
  // Skirt / Coat-tails over thighs
  hd(ctx, cx - 10, baseY + 31, 20, 5, armorMid);
  hd(ctx, cx - 9, baseY + 34, 18, 2, pal.trim);
  // Ornate Belt & Buckle
  hd(ctx, cx - 9, baseY + 29, 18, 3, '#3b2314');
  hd(ctx, cx - 2, baseY + 29, 4, 3, '#f6e05e');
  // Detailed Pauldrons / Mantle
  hd(ctx, cx - 12, baseY + 17, 6, 6, armorHi);
  hd(ctx, cx - 12, baseY + 17, 6, 2, pal.trim);
  hd(ctx, cx + 6, baseY + 17, 6, 6, armorHi);
  hd(ctx, cx + 6, baseY + 17, 6, 2, pal.trim);

  // --- 5. Animated Arms & Gauntlets ---
  // Back arm
  hd(ctx, cx - 11 + leftArmX, baseY + 22 + leftArmY, 4, 8, armorDark);
  hd(ctx, cx - 11 + leftArmX, baseY + 28 + leftArmY, 4, 3, pal.skin);
  // Front weapon arm
  hd(ctx, cx + 7 + rightArmX, baseY + 22 + rightArmY, 4, 8, armorHi);
  hd(ctx, cx + 7 + rightArmX, baseY + 28 + rightArmY, 4, 3, pal.skin);

  // --- 6. High-Definition Anime Head, Expressive Eyes & Hair ---
  // Neck
  hd(ctx, cx - 3, baseY + 14, 6, 4, skinDark);
  // Face silhouette (16x15 HD pixels!)
  hd(ctx, cx - 8, baseY + 2, 16, 13, pal.skin);
  hd(ctx, cx - 6, baseY + 14, 12, 2, skinDark);
  // Subtle anime blush
  hd(ctx, cx - 6, baseY + 11, 2, 1, '#fda4af');
  hd(ctx, cx + 5, baseY + 11, 2, 1, '#fda4af');

  // Expressive Eyes (blink on idle frame 3!)
  if (blink) {
    hd(ctx, cx - 5, baseY + 9, 4, 1, '#1e1b2e');
    hd(ctx, cx + 2, baseY + 9, 4, 1, '#1e1b2e');
  } else {
    // Left eye
    hd(ctx, cx - 5, baseY + 7, 4, 4, '#ffffff');
    hd(ctx, cx - 4, baseY + 7, 3, 4, pal.eye);
    hd(ctx, cx - 4, baseY + 7, 1, 1, '#ffffff');
    hd(ctx, cx - 5, baseY + 6, 4, 1, '#1a1525');
    // Right eye
    hd(ctx, cx + 2, baseY + 7, 4, 4, '#ffffff');
    hd(ctx, cx + 3, baseY + 7, 3, 4, pal.eye);
    hd(ctx, cx + 3, baseY + 7, 1, 1, '#ffffff');
    hd(ctx, cx + 2, baseY + 6, 4, 1, '#1a1525');

    // Special hero eye accents: Strategist glasses / Inquisitor glowing golden truth eye!
    if (pal.style === 'strategist') {
      hd(ctx, cx - 6, baseY + 7, 5, 1, '#eab308');
      hd(ctx, cx + 1, baseY + 7, 5, 1, '#eab308');
      hd(ctx, cx - 1, baseY + 8, 2, 1, '#eab308');
    } else if (pal.style === 'inquisitor') {
      hd(ctx, cx + 1, baseY + 6, 6, 6, 'rgba(255,245,112,0.45)');
      hd(ctx, cx + 3, baseY + 8, 2, 2, '#ffffff');
    }
  }

  // Front Hair Crown, Layered Bangs & Highlight Streaks
  hd(ctx, cx - 10, baseY - 2, 20, 7, pal.hair);
  hd(ctx, cx - 9, baseY - 3, 18, 3, hairLight);
  hd(ctx, cx - 10, baseY + 2, 4, 10, pal.hair);
  hd(ctx, cx + 6, baseY + 2, 4, 10, pal.hair);
  // Stylized jagged anime bangs
  hd(ctx, cx - 7, baseY + 3, 3, 4, pal.hair);
  hd(ctx, cx - 3, baseY + 2, 3, 5, pal.hair);
  hd(ctx, cx + 1, baseY + 3, 3, 4, pal.hair);
  hd(ctx, cx + 4, baseY + 2, 3, 4, pal.hair);
  // Colored hair accent streak
  hd(ctx, cx - 2, baseY - 1, 2, 6, pal.hairAccent);
  hd(ctx, cx + 5, baseY + 1, 2, 5, pal.hairAccent);

  // --- 7. Iconic Hero Headgear (Valkyrie wings, Witch hat, Goggles, Priestess hood/crown!) ---
  if (pal.style === 'valkyrie') {
    hd(ctx, cx - 12, baseY - 4, 4, 6, '#f8fafc');
    hd(ctx, cx - 10, baseY - 2, 3, 4, '#d4af37');
    hd(ctx, cx + 8, baseY - 4, 4, 6, '#f8fafc');
    hd(ctx, cx + 7, baseY - 2, 3, 4, '#d4af37');
  } else if (pal.style === 'witch') {
    // Wide-brimmed starry amethyst witch hat!
    hd(ctx, cx - 15, baseY - 2, 30, 3, '#2e1065');
    hd(ctx, cx - 14, baseY - 1, 28, 1, '#facc15');
    hd(ctx, cx - 9, baseY - 8, 18, 6, '#3b0764');
    hd(ctx, cx - 5, baseY - 12, 11, 5, '#4c1d95');
    hd(ctx, cx - 1, baseY - 10, 3, 2, '#fde047');
  } else if (pal.style === 'goggles') {
    hd(ctx, cx - 8, baseY + 1, 16, 3, '#78350f');
    hd(ctx, cx - 7, baseY, 5, 4, '#f59e0b');
    hd(ctx, cx - 6, baseY + 1, 3, 2, '#38bdf8');
    hd(ctx, cx + 2, baseY, 5, 4, '#f59e0b');
    hd(ctx, cx + 3, baseY + 1, 3, 2, '#38bdf8');
  } else if (pal.style === 'priestess' || pal.style === 'dancer') {
    hd(ctx, cx - 8, baseY - 2, 16, 2, '#eab308');
    hd(ctx, cx - 1, baseY - 4, 3, 3, pal.eye);
  }

  // --- 8. Attack / Cast Kinetic Energy Aura (Frames 12..15) ---
  if (atkGlow > 0) {
    ctx.save();
    ctx.globalAlpha = atkGlow * 0.65;
    hd(ctx, cx + 8 + rightArmX, baseY + 20 + rightArmY, 6, 12, pal.trim);
    hd(ctx, cx + 10 + rightArmX, baseY + 22 + rightArmY, 3, 8, '#ffffff');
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
      const { c, ctx } = createCanvas(64);
      drawHdHeroFrame(ctx, pal, i);
      frames[i] = outlineCanvas(c, 1, '#0c0914');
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
