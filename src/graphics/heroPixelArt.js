// High-Precision 256×256 16-Frame Key-Visual-Matched Anime Hero Pixel Art Engine
// Each of the 15 Ultimate Heroes is custom-sculpted on a crisp 256×256 integer pixel grid
// (128×128 base anatomy scaled 2× cleanly + native 256×256 1px micro-detail pass for irises,
// eyelashes, specular hair strands, gold filigree rivets & sparkling aura filaments).
//
// Animation Layout (16 Frames):
//   Frames  0..3 : Idle Breathing, Gentle Hair/Cape/Ribbon Sway, Floating Props, Natural Blink (F3)
//   Frames  4..11: Smooth 8-Frame Run / Stride Cycle (Legs, Arms, Skirt/Coat Flare, Hair Wave)
//   Frames 12..15: 4-Frame Dynamic Attack / Cast Cycle (Wind-up, Explosive Lunge, Peak Aura, Recovery)

// ===================== CRISP INTEGER PIXEL ART RASTERIZER PRIMITIVES =====================
function px(ctx, x, y, col) {
  ctx.fillStyle = col;
  ctx.fillRect(Math.round(x), Math.round(y), 1, 1);
}

function pRect(ctx, x, y, w, h, col) {
  const rx = Math.round(x), ry = Math.round(y);
  const rw = Math.round(w), rh = Math.round(h);
  if (rw <= 0 || rh <= 0) return;
  ctx.fillStyle = col;
  ctx.fillRect(rx, ry, rw, rh);
}

function pEllipse(ctx, cx, cy, rx, ry, col) {
  const irx = Math.max(0.5, rx), iry = Math.max(0.5, ry);
  const icx = Math.round(cx), icy = Math.round(cy);
  ctx.fillStyle = col;
  for (let dy = -Math.ceil(iry); dy <= Math.ceil(iry); dy++) {
    const ny = dy / iry;
    if (Math.abs(ny) > 1) continue;
    const span = Math.round(irx * Math.sqrt(Math.max(0, 1 - ny * ny)));
    if (span >= 0) {
      ctx.fillRect(icx - span, icy + dy, span * 2 + 1, 1);
    }
  }
}

function pDiamond(ctx, cx, cy, r, col) {
  const icx = Math.round(cx), icy = Math.round(cy), ir = Math.max(1, Math.round(r));
  ctx.fillStyle = col;
  for (let dy = -ir; dy <= ir; dy++) {
    const span = ir - Math.abs(dy);
    ctx.fillRect(icx - span, icy + dy, span * 2 + 1, 1);
  }
}

function pStar(ctx, cx, cy, r, col) {
  const icx = Math.round(cx), icy = Math.round(cy), ir = Math.max(1, Math.round(r));
  ctx.fillStyle = col;
  ctx.fillRect(icx - ir, icy, ir * 2 + 1, 1);
  ctx.fillRect(icx, icy - ir, 1, ir * 2 + 1);
  if (ir >= 3) {
    ctx.fillRect(icx - 1, icy - 1, 3, 3);
  }
}

// Vertical / angled tapered band (for flowing hair locks, skirts, coats, sleeves, wings)
function pTaper(ctx, x0, y0, w0, x1, y1, w1, col) {
  const dy = Math.round(y1 - y0);
  const steps = Math.max(1, Math.abs(dy), Math.abs(Math.round(x1 - x0)));
  ctx.fillStyle = col;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const x = Math.round(x0 + (x1 - x0) * t);
    const y = Math.round(y0 + (y1 - y0) * t);
    const w = Math.max(1, Math.round(w0 + (w1 - w0) * t));
    ctx.fillRect(x - Math.floor(w / 2), y, w, 1);
  }
}

// Quadratic bezier rasterized purely on integer pixel grid (flowing twin-tails, ribbons, plumes)
function pCurve(ctx, x0, y0, cx, cy, x1, y1, w0, w1, col) {
  const dist = Math.hypot(cx - x0, cy - y0) + Math.hypot(x1 - cx, y1 - cy);
  const steps = Math.max(8, Math.ceil(dist * 1.4));
  ctx.fillStyle = col;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const inv = 1 - t;
    const x = inv * inv * x0 + 2 * inv * t * cx + t * t * x1;
    const y = inv * inv * y0 + 2 * inv * t * cy + t * t * y1;
    const w = Math.max(1, Math.round(w0 + (w1 - w0) * t));
    const r = Math.floor(w / 2);
    ctx.fillRect(Math.round(x) - r, Math.round(y) - Math.floor(r * 0.7), w, Math.max(1, Math.round(w * 0.75)));
  }
}

function pLine(ctx, x0, y0, x1, y1, thick, col) {
  const steps = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0)));
  const t = Math.max(1, Math.round(thick));
  const half = Math.floor(t / 2);
  ctx.fillStyle = col;
  for (let i = 0; i <= steps; i++) {
    const f = i / steps;
    const x = Math.round(x0 + (x1 - x0) * f);
    const y = Math.round(y0 + (y1 - y0) * f);
    ctx.fillRect(x - half, y - half, t, t);
  }
}

function pRing(ctx, cx, cy, rx, ry, col, stepDeg = 6, thick = 1) {
  ctx.fillStyle = col;
  for (let a = 0; a < 360; a += stepDeg) {
    const rad = (a * Math.PI) / 180;
    const x = Math.round(cx + Math.cos(rad) * rx);
    const y = Math.round(cy + Math.sin(rad) * ry);
    ctx.fillRect(x, y, thick, thick);
  }
}

function pChain(ctx, x0, y0, cx, cy, x1, y1, colDark, colLight, links = 9) {
  for (let i = 0; i <= links; i++) {
    const t = i / links;
    const inv = 1 - t;
    const x = Math.round(inv * inv * x0 + 2 * inv * t * cx + t * t * x1);
    const y = Math.round(inv * inv * y0 + 2 * inv * t * cy + t * t * y1);
    if (i % 2 === 0) {
      pRect(ctx, x - 2, y - 2, 5, 5, colDark);
      pRect(ctx, x - 1, y - 1, 3, 3, colLight);
      pRect(ctx, x, y, 1, 1, colDark);
    } else {
      pRect(ctx, x - 2, y - 1, 5, 3, colDark);
      pRect(ctx, x - 1, y, 3, 1, colLight);
    }
  }
}

function pDitherBand(ctx, x, y, w, h, col) {
  ctx.fillStyle = col;
  const rx = Math.round(x), ry = Math.round(y), rw = Math.round(w), rh = Math.round(h);
  for (let yy = 0; yy < rh; yy++) {
    for (let xx = 0; xx < rw; xx++) {
      if (((xx + yy) & 1) === 0) ctx.fillRect(rx + xx, ry + yy, 1, 1);
    }
  }
}

function shadeHex(hex, factor) {
  if (!hex || typeof hex !== 'string' || !hex.startsWith('#') || hex.length < 7) return hex || '#888888';
  const r = Math.min(255, Math.max(0, Math.round(parseInt(hex.slice(1, 3), 16) * factor)));
  const g = Math.min(255, Math.max(0, Math.round(parseInt(hex.slice(3, 5), 16) * factor)));
  const b = Math.min(255, Math.max(0, Math.round(parseInt(hex.slice(5, 7), 16) * factor)));
  return `#${r.toString(16).padStart(2, '0')}${g.toString(16).padStart(2, '0')}${b.toString(16).padStart(2, '0')}`;
}

// ===================== KEY-VISUAL HERO APPEARANCE REGISTRY =====================
// Every hero entry is calibrated directly from its ult_*.jpg high-res anime portrait!
const HERO_VISUALS = {
  ult_rampage: {
    gender: 'f', outfit: 'valkyrie_plate', hairStyle: 'wild_long_streaks', expr: 'fierce_grin',
    hair: '#e9eef4', hairDark: '#9ca8ba', hairHi: '#ffffff', hairStreak: '#e63232',
    eye: '#f02828', eyeHi: '#ff9696', skin: '#fde2cf',
    primary: '#1e1c24', secondary: '#2f2b38', trim: '#e0b84e', trimHi: '#fff1b8',
    cape: '#9e1c22', capeHi: '#d42c34', legStyle: 'armored_thigh',
    headgear: 'valkyrie_wings', aura: 'crimson_sparks'
  },
  ult_purify: {
    gender: 'f', outfit: 'priestess_hood', hairStyle: 'wavy_long_braid', expr: 'serene',
    hair: '#f2cc6b', hairDark: '#c49334', hairHi: '#fff2b5', hairStreak: '#ffe699',
    eye: '#2cb8e8', eyeHi: '#b3f2ff', skin: '#fff0e4',
    primary: '#b6dff5', secondary: '#f7fbff', trim: '#d8b256', trimHi: '#fff3c4',
    cape: '#f4f8fc', capeHi: '#ffffff', legStyle: 'bare_slippers',
    headgear: 'star_pins', aura: 'purify_circle'
  },
  ult_death_chain: {
    gender: 'f', outfit: 'gothic_corset', hairStyle: 'gothic_twintails', expr: 'playful',
    hair: '#1f1a2c', hairDark: '#100d18', hairHi: '#4f406b', hairStreak: '#9b4dff',
    eye: '#c64dff', eyeHi: '#f8ccff', skin: '#fceae3',
    primary: '#241a33', secondary: '#5b2699', trim: '#c7b8e6', trimHi: '#f4ebff',
    cape: '#171124', capeHi: '#3d2263', legStyle: 'bare_strapped',
    headgear: 'purple_bows', aura: 'violet_chains'
  },
  ult_starfall: {
    gender: 'm', outfit: 'astrologer_cloak', hairStyle: 'short_tousled', expr: 'gentle',
    hair: '#d6d7dc', hairDark: '#9498a6', hairHi: '#f5f6fa', hairStreak: '#fae392',
    eye: '#e8a825', eyeHi: '#fff4a3', skin: '#fce4d2',
    primary: '#f2ede0', secondary: '#253263', trim: '#dfb85c', trimHi: '#fff1b8',
    cape: '#161e3e', capeHi: '#28366e', legStyle: 'trousers',
    headgear: 'ahoge_hood', aura: 'starlight_ring'
  },
  ult_death_mark: {
    gender: 'm', outfit: 'blood_noble_coat', hairStyle: 'short_sleek', expr: 'smirk',
    hair: '#e6eaf0', hairDark: '#a0a9b8', hairHi: '#ffffff', hairStreak: '#cbd5e1',
    eye: '#d91e36', eyeHi: '#ff96a3', skin: '#fae7de',
    primary: '#181922', secondary: '#2a2c38', trim: '#d9b154', trimHi: '#fff0b3',
    cape: '#941622', capeHi: '#c92634', legStyle: 'trousers',
    headgear: 'high_collar', aura: 'crimson_sigil'
  },
  ult_glory_heart: {
    gender: 'f', outfit: 'lion_paladin', hairStyle: 'high_ponytail', expr: 'determined',
    hair: '#ec9642', hairDark: '#b35c1e', hairHi: '#ffd08a', hairStreak: '#f7b955',
    eye: '#e8951c', eyeHi: '#fff099', skin: '#fce1cd',
    primary: '#eff2f7', secondary: '#d0d7e3', trim: '#e6b83e', trimHi: '#fff3b8',
    cape: '#ad1d24', capeHi: '#dc2f36', legStyle: 'plate_greaves',
    headgear: 'crimson_ribbon', aura: 'lion_gold'
  },
  ult_great_grenade: {
    gender: 'f', outfit: 'alchemist_apron', hairStyle: 'fluffy_twintails', expr: 'manic_grin',
    hair: '#e55c22', hairDark: '#9c3210', hairHi: '#ff9c59', hairStreak: '#ff7d38',
    eye: '#f5a623', eyeHi: '#fff599', skin: '#fde0c8',
    primary: '#36302d', secondary: '#524741', trim: '#c29046', trimHi: '#f5d284',
    cape: '#26211f', capeHi: '#4a3d36', legStyle: 'workshop_boots',
    headgear: 'brass_goggles', aura: 'ember_sparks'
  },
  ult_instant_protect: {
    gender: 'm', outfit: 'aegis_techplate', hairStyle: 'short_tousled', expr: 'determined',
    hair: '#3ba9bd', hairDark: '#1d697a', hairHi: '#8ef0fc', hairStreak: '#5ce1f0',
    eye: '#26d6f0', eyeHi: '#ccfaff', skin: '#f8dfc9',
    primary: '#eef5f8', secondary: '#145566', trim: '#c7b88d', trimHi: '#4bf2ff',
    cape: '#0f4756', capeHi: '#1c768c', legStyle: 'plate_greaves',
    headgear: 'none', aura: 'hex_halo'
  },
  ult_inspire: {
    gender: 'f', outfit: 'strategist_coat', hairStyle: 'parted_wavy_long', expr: 'gentle',
    hair: '#d18fa3', hairDark: '#94566b', hairHi: '#f5c6d5', hairStreak: '#e6acc0',
    eye: '#9b59d6', eyeHi: '#e6ccff', skin: '#fce4d8',
    primary: '#f4f1ee', secondary: '#6e1d30', trim: '#dfb65a', trimHi: '#fff0bd',
    cape: '#e6e0db', capeHi: '#7c2237', legStyle: 'trousers',
    headgear: 'gold_glasses', aura: 'rose_orbits'
  },
  ult_all_seeing_eye: {
    gender: 'm', outfit: 'solar_inquisitor', hairStyle: 'short_tousled', expr: 'calm_eye_glow',
    hair: '#ebd074', hairDark: '#b38d30', hairHi: '#fff5ba', hairStreak: '#ffe88a',
    eye: '#e5b82e', eyeHi: '#ffffff', skin: '#fce5d4',
    primary: '#f5f6f8', secondary: '#1b1d26', trim: '#dfb64e', trimHi: '#fff6c2',
    cape: '#eceef2', capeHi: '#ffffff', legStyle: 'trousers',
    headgear: 'solar_eye_flame', aura: 'solar_halo'
  },
  ult_destroyer_befall: {
    gender: 'm', outfit: 'abyss_spiked_armor', hairStyle: 'wild_long_underglow', expr: 'fierce_marks',
    hair: '#17151f', hairDark: '#0b0910', hairHi: '#3d374f', hairStreak: '#f7b936',
    eye: '#f59e0b', eyeHi: '#fff5a3', skin: '#f5dac8',
    primary: '#1a1721', secondary: '#302736', trim: '#d9ae4c', trimHi: '#ff3838',
    cape: '#8f1822', capeHi: '#d42632', legStyle: 'armored_dark',
    headgear: 'crimson_marks', aura: 'fallen_wings'
  },
  ult_skybreaker: {
    gender: 'm', outfit: 'ranger_furcoat', hairStyle: 'short_spiky', expr: 'smirk',
    hair: '#1d5e3a', hairDark: '#0e3620', hairHi: '#4cc47c', hairStreak: '#34a867',
    eye: '#eab308', eyeHi: '#fef9b0', skin: '#f7dcc8',
    primary: '#214536', secondary: '#34634e', trim: '#cad6d2', trimHi: '#6ef2be',
    cape: '#183328', capeHi: '#2a5241', legStyle: 'ranger_trousers',
    headgear: 'fur_mantle', aura: 'gale_swirl'
  },
  ult_ethereal_ignition: {
    gender: 'f', outfit: 'amethyst_witch_gown', hairStyle: 'wavy_long_flowing', expr: 'playful',
    hair: '#c19cf2', hairDark: '#7d54b8', hairHi: '#ebdcff', hairStreak: '#a878f0',
    eye: '#b24df0', eyeHi: '#f3d1ff', skin: '#fce7df',
    primary: '#2b1952', secondary: '#552b9c', trim: '#e0bc60', trimHi: '#f5dcff',
    cape: '#1f103d', capeHi: '#6b36bf', legStyle: 'bare_witch',
    headgear: 'starry_witch_hat', aura: 'amethyst_crystals'
  },
  ult_chaos_lockdown: {
    gender: 'm', outfit: 'warden_trench', hairStyle: 'swept_long_back', expr: 'stern',
    hair: '#1f1930', hairDark: '#100c1a', hairHi: '#4e3c73', hairStreak: '#9e54ff',
    eye: '#c064ff', eyeHi: '#f7d9ff', skin: '#f5e1d6',
    primary: '#181721', secondary: '#2c273a', trim: '#d4b054', trimHi: '#c87aff',
    cape: '#13111c', capeHi: '#2d1c4d', legStyle: 'trousers',
    headgear: 'high_collar', aura: 'warden_chains'
  },
  ult_breeze: {
    gender: 'f', outfit: 'hanfu_dancer', hairStyle: 'mint_flowing_bells', expr: 'joyful',
    hair: '#8be6be', hairDark: '#48a87e', hairHi: '#d4ffeb', hairStreak: '#b3fae0',
    eye: '#18b882', eyeHi: '#c7ffee', skin: '#ffefe4',
    primary: '#359c74', secondary: '#e8fff5', trim: '#e3cc7c', trimHi: '#9efad6',
    cape: '#72d9b2', capeHi: '#cffced', legStyle: 'barefoot_anklets',
    headgear: 'jade_bells', aura: 'wind_chimes'
  }
};

// ===================== MAIN 256×256 16-FRAME HERO RENDERER =====================
export function drawKeyVisualHeroFrame(ctx, ultId, fallbackPal, frameIdx) {
  ctx.save();
  ctx.scale(2, 2);
  const f = ((frameIdx % 16) + 16) % 16;
  const isIdle = f < 4;
  const isWalk = f >= 4 && f < 12;
  const isAtk = f >= 12;

  const v = HERO_VISUALS[ultId] || {
    gender: 'f', outfit: 'lion_paladin', hairStyle: 'high_ponytail', expr: 'determined',
    hair: fallbackPal?.hair || '#ecc94b',
    hairDark: shadeHex(fallbackPal?.hair || '#ecc94b', 0.65),
    hairHi: shadeHex(fallbackPal?.hair || '#ecc94b', 1.28),
    hairStreak: fallbackPal?.hairAccent || '#fef08a',
    eye: fallbackPal?.eye || '#38bdf8',
    eyeHi: '#ffffff',
    skin: fallbackPal?.skin || '#fde2cc',
    primary: fallbackPal?.armor || '#2d3748',
    secondary: fallbackPal?.armorHi || '#a0aec0',
    trim: fallbackPal?.trim || '#e0b84e',
    trimHi: '#fff3c4',
    cape: fallbackPal?.cape || '#2b6cb0',
    capeHi: shadeHex(fallbackPal?.cape || '#2b6cb0', 1.26),
    legStyle: 'plate_greaves',
    headgear: 'none',
    aura: 'none'
  };

  const skinDark = shadeHex(v.skin, 0.85);
  const skinHi = shadeHex(v.skin, 1.06);
  const primDark = shadeHex(v.primary, 0.66);
  const primHi = shadeHex(v.primary, 1.24);
  const secDark = shadeHex(v.secondary, 0.70);
  const capeDark = shadeHex(v.cape, 0.62);
  const eyeDeep = shadeHex(v.eye, 0.48);

  // --- 16-Frame Articulation Kinematics ---
  let bobY = 0, leanX = 0;
  let legLX = 0, legLY = 0, legRX = 0, legRY = 0;
  let armLX = 0, armLY = 0, armRX = 0, armRY = 0;
  let flow = 0, hairFlow = 0;
  let blink = false;
  let atkFlash = 0;
  const phase = (f / 16) * Math.PI * 2;
  const floatWave = Math.round(Math.sin(phase) * 3);

  if (isIdle) {
    bobY = [0, -1, -2, -1][f];
    flow = [0, 2, 4, 2][f];
    hairFlow = [0, 1, 3, 2][f];
    blink = (f === 3);
  } else if (isWalk) {
    const rad = ((f - 4) / 8) * Math.PI * 2;
    const s = Math.sin(rad);
    const liftL = Math.max(0, -Math.cos(rad));
    const liftR = Math.max(0, Math.cos(rad));
    bobY = Math.round(-Math.abs(s) * 4);
    leanX = 2;
    legLX = Math.round(s * 10);
    legLY = Math.round(-liftL * 6);
    legRX = Math.round(-s * 10);
    legRY = Math.round(-liftR * 6);
    armLX = Math.round(-s * 7);
    armLY = Math.round(liftR * 3);
    armRX = Math.round(s * 7);
    armRY = Math.round(liftL * 3);
    flow = Math.round(6 + Math.sin(rad - 0.7) * 5);
    hairFlow = Math.round(5 + Math.cos(rad) * 4);
  } else if (isAtk) {
    const ap = f - 12;
    leanX = [-4, 6, 8, 2][ap];
    bobY = [2, -4, -2, 0][ap];
    legLX = [-4, -9, -7, -2][ap];
    legRX = [3, 9, 10, 4][ap];
    armRX = [-9, 14, 15, 6][ap];
    armRY = [-6, -4, 0, 2][ap];
    armLX = [4, -7, -9, -2][ap];
    flow = [3, 12, 15, 6][ap];
    hairFlow = [-1, 10, 13, 5][ap];
    atkFlash = [0.25, 0.8, 1.0, 0.35][ap];
  }

  // Hovering slightly higher for Wind Dancer (ult_breeze)
  const hoverOff = v.legStyle === 'barefoot_anklets' ? Math.round(-3 + Math.sin(phase) * 2.5) : 0;
  const cx = 64 + leanX;
  const headY = 30 + bobY + hoverOff; // Center of face around y=36..44
  const bodyY = headY + 23;           // Shoulders around y=53
  const hipY = bodyY + 27;            // Waist/hip around y=80
  const footY = 114 + Math.round(bobY * 0.35) + hoverOff;

  // =========================================================================
  // LAYER 1: BACK AURAS, WINGS, MAGIC HALOS, FLOATING CHAINS & WIND-CHIMES
  // =========================================================================
  if (v.aura === 'fallen_wings') {
    const wf = Math.round(Math.sin(phase) * 4);
    // Massive tattered black-feathered fallen-angel wings with crimson rim glow
    for (const dir of [-1, 1]) {
      const wx = cx + dir * 16;
      pCurve(ctx, wx, bodyY + 6, wx + dir * 24, bodyY - 12 + wf * dir, wx + dir * 44, bodyY - 2 + wf * dir, 14, 4, '#0f0c14');
      pCurve(ctx, wx, bodyY + 12, wx + dir * 26, bodyY + 2 + wf * dir, wx + dir * 42, bodyY + 16 + wf * dir, 12, 3, '#1d1421');
      pCurve(ctx, wx, bodyY + 18, wx + dir * 20, bodyY + 16 + wf * dir, wx + dir * 34, bodyY + 32 + wf * dir, 9, 2, '#140f1a');
      // Individual dark feather tips & crimson lightning edge
      pLine(ctx, wx + dir * 20, bodyY - 5 + wf * dir, wx + dir * 43, bodyY - 3 + wf * dir, 1, '#e12d39');
      pLine(ctx, wx + dir * 24, bodyY + 8 + wf * dir, wx + dir * 40, bodyY + 16 + wf * dir, 1, '#b91c1c');
      pStar(ctx, wx + dir * 35, bodyY + 4 + wf * dir, 2, '#fca5a5');
    }
  } else if (v.aura === 'hex_halo') {
    // Glowing hexagonal futuristic cyan spacetime rune ring behind back
    const hy = bodyY + 4 + floatWave;
    pRing(ctx, cx, hy, 34, 24, '#14b8a6', 10, 2);
    pRing(ctx, cx, hy, 28, 19, '#5eead4', 12, 1);
    for (let k = 0; k < 6; k++) {
      const a = (k * 60 + f * 7.5) * Math.PI / 180;
      pDiamond(ctx, cx + Math.cos(a) * 34, hy + Math.sin(a) * 24, 3, '#67e8f9');
      px(ctx, cx + Math.cos(a) * 34, hy + Math.sin(a) * 24, '#ffffff');
    }
  } else if (v.aura === 'solar_halo') {
    // Golden Solar Inquisitor astrolabe ring behind right shoulder
    const sx = cx - 22, sy = bodyY + 2 + floatWave;
    pRing(ctx, sx, sy, 22, 22, '#d4a63a', 10, 1);
    pRing(ctx, sx, sy, 15, 15, '#fef08a', 15, 1);
    pStar(ctx, sx, sy, 5, '#fff5a3');
    // Floating Eye of Truth glyph on opposite side
    const ex = cx + 32, ey = bodyY + 16 - floatWave;
    pRing(ctx, ex, ey, 11, 11, '#eab308', 18, 1);
    pEllipse(ctx, ex, ey, 6, 3, '#fef08a');
    pDiamond(ctx, ex, ey, 2, '#92400e');
    px(ctx, ex, ey, '#ffffff');
  } else if (v.aura === 'purify_circle') {
    // Glowing cyan arcane sanctuary circle + ice crystals
    const mx = cx + 30, my = headY + 14 + floatWave;
    pRing(ctx, mx, my, 15, 15, '#38bdf8', 12, 1);
    pRing(ctx, mx, my, 9, 9, '#bae6fd', 18, 1);
    pStar(ctx, mx, my, 4, '#e0f2fe');
    pDiamond(ctx, cx - 34, bodyY + 18 - floatWave, 3, '#7dd3fc');
    px(ctx, cx - 34, bodyY + 17 - floatWave, '#ffffff');
  } else if (v.aura === 'violet_chains') {
    // Floating glowing violet chains & wisps
    pChain(ctx, cx - 44, bodyY - 2 + floatWave, cx - 28, bodyY + 14, cx - 12, bodyY + 24, '#4c1d95', '#d8b4fe', 7);
    pChain(ctx, cx + 14, bodyY + 20, cx + 30, bodyY + 8, cx + 44, bodyY - 6 - floatWave, '#4c1d95', '#d8b4fe', 7);
    // Floating purple soul flames
    pEllipse(ctx, cx - 34, headY + 4 - floatWave, 4, 6, '#9333ea');
    pEllipse(ctx, cx - 34, headY + 5 - floatWave, 2, 3, '#f5d0fe');
    pEllipse(ctx, cx + 35, headY + 8 + floatWave, 4, 6, '#9333ea');
    pEllipse(ctx, cx + 35, headY + 9 + floatWave, 2, 3, '#f5d0fe');
  } else if (v.aura === 'warden_chains') {
    pChain(ctx, cx - 46, headY + 12 + floatWave, cx - 26, bodyY + 18, cx - 10, hipY, '#3b0764', '#c084fc', 8);
    pChain(ctx, cx + 12, bodyY + 14, cx + 30, bodyY + 22, cx + 46, headY + 8 - floatWave, '#3b0764', '#c084fc', 8);
    // Floating void monolith shards
    pTaper(ctx, cx + 38, headY + 4 - floatWave, 2, cx + 38, headY + 22 - floatWave, 8, '#3b2b54');
    pLine(ctx, cx + 38, headY + 8 - floatWave, cx + 38, headY + 18 - floatWave, 1, '#e879f9');
  } else if (v.aura === 'amethyst_crystals') {
    for (const [ox, oy, s] of [[-38, headY + 10 + floatWave, 4], [38, headY + 6 - floatWave, 5], [-34, hipY + 2 - floatWave, 3], [36, hipY + 6 + floatWave, 4]]) {
      pTaper(ctx, cx + ox, oy - s, 1, cx + ox, oy, s + 2, '#9333ea');
      pTaper(ctx, cx + ox, oy, s + 2, cx + ox, oy + s, 1, '#6b21a8');
      pRect(ctx, cx + ox - 1, oy - Math.floor(s / 2), 2, Math.max(2, s), '#f3e8ff');
    }
  } else if (v.aura === 'starlight_ring') {
    pRing(ctx, cx, bodyY + 18, 40, 14, 'rgba(250, 224, 120, 0.55)', 12, 1);
    pStar(ctx, cx - 36, headY + 8 + floatWave, 3, '#fef08a');
    pStar(ctx, cx + 36, headY + 14 - floatWave, 3, '#fde047');
  } else if (v.aura === 'rose_orbits') {
    pRing(ctx, cx - 32, headY + 10 + floatWave, 14, 7, '#f5c2d1', 16, 1);
    pRing(ctx, cx + 34, bodyY + 18 - floatWave, 13, 6, '#f5d48e', 16, 1);
    pStar(ctx, cx - 32, headY + 10 + floatWave, 2, '#fff0f5');
  } else if (v.aura === 'crimson_sigil') {
    const rx = cx - 30, ry = bodyY + 4 + floatWave;
    pRing(ctx, rx, ry, 14, 10, '#ef4444', 14, 1);
    pDiamond(ctx, rx, ry, 7, 'rgba(239, 68, 68, 0.35)');
    pStar(ctx, rx, ry, 5, '#fca5a5');
  } else if (v.aura === 'wind_chimes') {
    // Swirling emerald wind rings below feet + floating glass wind-chimes (風鈴) with white paper slips!
    pRing(ctx, cx, footY + 3, 28, 7, '#6ee7b7', 10, 2);
    pRing(ctx, cx, footY + 4, 18, 4, '#ecfdf5', 14, 1);
    // Flowing translucent celadon dancer silk ribbons arching around her
    pCurve(ctx, cx - 18, bodyY + 8, cx - 46, bodyY - 4 + floatWave, cx - 40 - flow * 0.4, hipY + 12, 7, 3, '#a7f3d0');
    pCurve(ctx, cx - 18, bodyY + 9, cx - 44, bodyY - 2 + floatWave, cx - 38 - flow * 0.4, hipY + 10, 3, 1, '#ecfdf5');
    pCurve(ctx, cx + 18, bodyY + 8, cx + 46, bodyY - 6 - floatWave, cx + 42, hipY + 10, 7, 3, '#a7f3d0');
    pCurve(ctx, cx + 18, bodyY + 9, cx + 44, bodyY - 4 - floatWave, cx + 40, hipY + 8, 3, 1, '#ecfdf5');
    // Two iconic glass wind-chimes (風鈴)
    for (const [wx, wy] of [[cx - 40, bodyY + 18 + floatWave], [cx + 40, headY + 12 - floatWave]]) {
      pEllipse(ctx, wx, wy, 4, 4, '#a7f3d0');
      pEllipse(ctx, wx - 1, wy - 1, 2, 2, '#ffffff');
      pRect(ctx, wx - 1, wy + 5, 2, 9, '#f8fafc');
      px(ctx, wx, wy + 7, '#34d399');
    }
  } else if (v.aura === 'gale_swirl') {
    pCurve(ctx, cx - 36, bodyY + 24, cx - 12, bodyY + 34 + floatWave, cx + 36, bodyY + 10, 3, 1, '#6ee7b7');
    pEllipse(ctx, cx - 34, headY + 14 + floatWave, 3, 1, '#334155');
    pEllipse(ctx, cx + 34, bodyY + 26 - floatWave, 3, 1, '#34d399');
  } else if (v.aura === 'crimson_sparks') {
    pStar(ctx, cx - 35, bodyY + 4 + floatWave, 3, '#ff6b4a');
    pStar(ctx, cx + 36, headY + 14 - floatWave, 2, '#fde047');
  } else if (v.aura === 'ember_sparks') {
    pStar(ctx, cx - 34, headY + 12 + floatWave, 2, '#fb923c');
    pStar(ctx, cx + 35, bodyY + 16 - floatWave, 3, '#fef08a');
  }

  // =========================================================================
  // LAYER 2: BILLOWING CAPE / COAT BACK / LONG COAT-TAILS
  // =========================================================================
  if (v.outfit === 'valkyrie_plate' || v.outfit === 'lion_paladin') {
    // Wide dramatic flowing crimson cape with gold filigree edge
    pTaper(ctx, cx - 6 - flow * 0.2, bodyY + 2, 34, cx - 10 - flow * 0.85, footY - 8, 56, capeDark);
    pTaper(ctx, cx - 4 - flow * 0.15, bodyY + 3, 30, cx - 8 - flow * 0.75, footY - 10, 48, v.cape);
    pTaper(ctx, cx - 2 - flow * 0.1, bodyY + 6, 12, cx - 5 - flow * 0.5, footY - 14, 18, v.capeHi);
    if (v.outfit === 'valkyrie_plate') {
      // Jagged crimson battle tears along lower edge
      for (let t = -24; t <= 20; t += 8) {
        pTaper(ctx, cx + t - flow * 0.8, footY - 12, 6, cx + t - 3 - flow * 0.9, footY - 2, 1, v.cape);
      }
    } else {
      // Royal golden border embroidery along crimson cape hem
      pLine(ctx, cx - 32 - flow * 0.75, footY - 11, cx + 16 - flow * 0.65, footY - 11, 2, v.trim);
    }
  } else if (v.outfit === 'astrologer_cloak') {
    // Iconic Midnight-Blue Starry Cloak with golden constellation dots & gold trim!
    pTaper(ctx, cx, bodyY + 2, 36, cx - flow * 0.65, footY - 6, 62, '#10162e');
    pTaper(ctx, cx, bodyY + 3, 32, cx - flow * 0.55, footY - 8, 54, v.cape);
    pLine(ctx, cx - 26 - flow * 0.55, footY - 9, cx + 26 - flow * 0.5, footY - 9, 2, v.trim);
    // Tiny constellation stars on cloak
    for (const [sx, sy] of [[-16, 18], [-22, 34], [18, 22], [14, 38], [-6, 42]]) {
      px(ctx, cx + sx - flow * 0.35, bodyY + sy, '#fef08a');
    }
  } else if (v.outfit === 'priestess_hood') {
    // Flowing white-and-gold wide priestess mantle
    pTaper(ctx, cx, bodyY + 2, 34, cx - flow * 0.5, footY - 8, 60, '#cbd9e8');
    pTaper(ctx, cx, bodyY + 3, 30, cx - flow * 0.45, footY - 10, 52, '#f8fbff');
    pLine(ctx, cx - 24 - flow * 0.45, footY - 10, cx + 24 - flow * 0.4, footY - 10, 2, v.trim);
  } else if (v.outfit === 'blood_noble_coat' || v.outfit === 'strategist_coat' || v.outfit === 'solar_inquisitor' || v.outfit === 'warden_trench') {
    // Tailored aristocratic open longcoat back flapping dynamically!
    const innerCol = v.outfit === 'blood_noble_coat' ? '#a61c28' : v.outfit === 'strategist_coat' ? '#6e1d30' : v.cape;
    pTaper(ctx, cx, bodyY + 8, 28, cx - flow * 0.5, footY - 6, 48, primDark);
    pTaper(ctx, cx, bodyY + 12, 22, cx - flow * 0.45, footY - 8, 40, innerCol);
    pLine(ctx, cx - 22 - flow * 0.48, footY - 8, cx + 22 - flow * 0.42, footY - 8, 2, v.trim);
  } else if (v.outfit === 'ranger_furcoat') {
    pTaper(ctx, cx - 4, bodyY + 6, 26, cx - 10 - flow * 0.7, footY - 12, 42, v.cape);
    pTaper(ctx, cx - 4, bodyY + 8, 20, cx - 8 - flow * 0.6, footY - 14, 32, v.capeHi);
  }

  // =========================================================================
  // LAYER 3: BACK FLOWING HAIR (Distinct Per Key Visual!)
  // =========================================================================
  const hw = Math.round(hairFlow);
  if (v.hairStyle === 'gothic_twintails' || v.hairStyle === 'fluffy_twintails') {
    const isFluffy = v.hairStyle === 'fluffy_twintails';
    // Sweeping anime twin-tails on both sides!
    for (const dir of [-1, 1]) {
      const startX = cx + dir * 15, startY = headY - 4;
      const midX = cx + dir * (isFluffy ? 34 : 32) - hw * 0.45;
      const midY = headY + (isFluffy ? 8 : 16);
      const endX = cx + dir * (isFluffy ? 38 : 42) - hw * 0.8;
      const endY = headY + (isFluffy ? 34 : 46);
      pCurve(ctx, startX, startY, midX, midY, endX, endY, isFluffy ? 13 : 11, 3, v.hairDark);
      pCurve(ctx, startX, startY + 1, midX - dir * 1, midY, endX - dir * 2, endY - 3, isFluffy ? 9 : 7, 2, v.hair);
      pCurve(ctx, startX, startY + 2, midX - dir * 2, midY - 1, endX - dir * 4, endY - 8, 3, 1, v.hairHi);
      if (isFluffy) {
        // Extra bouncy fiery curl tuft
        pCurve(ctx, midX, midY, midX + dir * 10, midY - 6, midX + dir * 14, midY + 8, 6, 1, v.hair);
      } else {
        // Second sleek lower ribbon strand for Death Chain
        pCurve(ctx, startX, startY + 4, midX - dir * 4, midY + 10, endX - dir * 6, endY + 10, 6, 1, v.hairDark);
        pCurve(ctx, startX, startY + 5, midX - dir * 4, midY + 10, endX - dir * 7, endY + 7, 3, 1, v.hairStreak);
      }
    }
  } else if (v.hairStyle === 'high_ponytail') {
    // High voluminous golden-orange ponytail sweeping dramatically!
    pCurve(ctx, cx - 2, headY - 14, cx - 26 - hw * 0.4, headY - 16, cx - 42 - hw, headY + 12, 16, 4, v.hairDark);
    pCurve(ctx, cx - 2, headY - 13, cx - 24 - hw * 0.35, headY - 14, cx - 39 - hw, headY + 9, 12, 3, v.hair);
    pCurve(ctx, cx - 2, headY - 13, cx - 20 - hw * 0.3, headY - 13, cx - 32 - hw * 0.8, headY + 2, 5, 1, v.hairHi);
    // Fluttering crimson hair ribbon tails!
    pCurve(ctx, cx - 8, headY - 12, cx - 22, headY - 4, cx - 32 - hw * 0.6, headY + 10, 4, 1, '#dc2626');
    pCurve(ctx, cx - 6, headY - 11, cx - 18, headY + 2, cx - 24 - hw * 0.5, headY + 16, 3, 1, '#ef4444');
  } else if (v.hairStyle === 'wild_long_streaks' || v.hairStyle === 'wild_long_underglow') {
    // Sweeping wild wind-blown long hair (Rampage Valkyrie / Destroyer Avatar)
    const underCol = v.hairStyle === 'wild_long_underglow' ? '#f59e0b' : v.hairStreak;
    pCurve(ctx, cx, headY - 6, cx + 26 + hw * 0.4, headY - 10, cx + 44 + hw * 0.6, headY + 14, 18, 4, v.hairDark);
    pCurve(ctx, cx, headY - 4, cx + 24 + hw * 0.35, headY - 6, cx + 40 + hw * 0.5, headY + 10, 14, 3, v.hair);
    pCurve(ctx, cx + 4, headY + 4, cx + 22 + hw * 0.3, headY + 10, cx + 36 + hw * 0.5, headY + 28, 12, 2, underCol);
    pCurve(ctx, cx - 6, headY + 2, cx - 22 - hw * 0.4, headY + 18, cx - 30 - hw * 0.6, headY + 42, 14, 3, v.hairDark);
    pCurve(ctx, cx - 6, headY + 3, cx - 20 - hw * 0.35, headY + 18, cx - 26 - hw * 0.5, headY + 38, 9, 2, underCol);
    pCurve(ctx, cx - 4, headY + 3, cx - 18 - hw * 0.3, headY + 16, cx - 22 - hw * 0.4, headY + 34, 6, 1, v.hair);
  } else if (['wavy_long_braid', 'parted_wavy_long', 'wavy_long_flowing', 'mint_flowing_bells', 'swept_long_back'].includes(v.hairStyle)) {
    // Lush cascading wavy anime long hair!
    const spread = v.hairStyle === 'mint_flowing_bells' ? 32 : 26;
    pTaper(ctx, cx, headY - 2, 34, cx - hw * 0.45, bodyY + 36, spread * 2, v.hairDark);
    pTaper(ctx, cx, headY, 30, cx - hw * 0.38, bodyY + 32, spread * 1.75, v.hair);
    // Flowing outer wavy hair curls
    pCurve(ctx, cx - 14, headY + 8, cx - spread - hw * 0.4, headY + 22, cx - spread - 6 - hw * 0.6, bodyY + 26, 10, 2, v.hair);
    pCurve(ctx, cx + 14, headY + 8, cx + spread + hw * 0.3, headY + 20, cx + spread + 8 + hw * 0.4, bodyY + 24, 10, 2, v.hair);
    pCurve(ctx, cx - 10, headY + 12, cx - 20 - hw * 0.3, headY + 24, cx - 22 - hw * 0.4, bodyY + 22, 4, 1, v.hairHi);
    pCurve(ctx, cx + 10, headY + 12, cx + 20 + hw * 0.2, headY + 24, cx + 22 + hw * 0.3, bodyY + 20, 4, 1, v.hairHi);
  }

  // =========================================================================
  // LAYER 4: ANIMATED LEGS, THIGHS, BOOTS OR BAREFOOT ANKLETS
  // =========================================================================
  const drawLeg = (lx, ly, isRight) => {
    const x = cx + (isRight ? 7 : -7) + lx;
    const topY = hipY + 4;
    const botY = footY + ly;
    const midY = Math.round((topY + botY) * 0.52);

    if (v.legStyle === 'barefoot_anklets') {
      // Graceful bare legs + delicate jade bead anklets + bare feet (ult_breeze)
      pTaper(ctx, x, topY, 9, x, botY - 4, 6, v.skin);
      pTaper(ctx, x - 2, topY, 2, x - 1, botY - 5, 2, skinDark);
      pTaper(ctx, x + 1, topY + 2, 2, x + 1, botY - 6, 1, skinHi);
      // Delicate jade bead anklet
      pRect(ctx, x - 3, botY - 8, 7, 2, '#10b981');
      px(ctx, x, botY - 7, '#fef08a');
      // Small delicate bare foot
      pEllipse(ctx, x + (isRight ? 1 : -1), botY - 2, 4, 2, v.skin);
    } else if (v.legStyle === 'bare_slippers' || v.legStyle === 'bare_strapped' || v.legStyle === 'bare_witch') {
      // Bare thighs/legs + styled footwear
      pTaper(ctx, x, topY, 10, x, midY + 4, 7, v.skin);
      pTaper(ctx, x - 2, topY, 2, x - 2, midY + 4, 2, skinDark);
      if (v.legStyle === 'bare_strapped') {
        // Gothic crisscrossed lace-up boots (ult_death_chain)
        pTaper(ctx, x, midY + 2, 8, x, botY, 7, '#181320');
        pLine(ctx, x - 3, midY + 4, x + 3, midY + 8, 1, '#9b4dff');
        pLine(ctx, x + 3, midY + 4, x - 3, midY + 8, 1, '#9b4dff');
      } else if (v.legStyle === 'bare_witch') {
        pTaper(ctx, x, midY + 5, 7, x, botY, 6, '#27174d');
        pRect(ctx, x - 3, midY + 5, 7, 2, v.trim);
      } else {
        // White-gold priestess slippers (ult_purify)
        pTaper(ctx, x, midY + 4, 7, x, botY - 4, 6, v.skin);
        pEllipse(ctx, x, botY - 2, 5, 3, '#f8fbff');
        pRect(ctx, x - 3, botY - 4, 6, 1, v.trim);
      }
    } else if (v.legStyle === 'armored_thigh') {
      // Bare upper thigh + knee-high black & gold armored greaves (ult_rampage)
      pTaper(ctx, x, topY, 10, x, midY - 1, 8, v.skin);
      pTaper(ctx, x, midY - 2, 10, x, botY, 8, '#1a1820');
      pDiamond(ctx, x, midY, 4, v.trim);
      pRect(ctx, x - 2, midY + 2, 4, botY - midY - 4, '#2d2936');
      pRect(ctx, x - 4, botY - 3, 9, 4, '#131118');
    } else if (v.legStyle === 'plate_greaves') {
      // Full white/gold or teal-white knight greaves
      pTaper(ctx, x, topY, 10, x, botY, 8, primDark);
      pTaper(ctx, x + 1, topY + 1, 7, x + 1, botY - 2, 6, v.primary);
      pDiamond(ctx, x, midY, 4, v.trim);
      pRect(ctx, x - 4, botY - 3, 9, 4, secDark);
    } else {
      // Tailored dark trousers + leather/military boots
      const trouserCol = v.legStyle === 'ranger_trousers' ? '#1f2622' : '#181a24';
      pTaper(ctx, x, topY, 10, x, midY + 3, 8, trouserCol);
      pTaper(ctx, x + 1, topY + 1, 4, x + 1, midY + 2, 3, shadeHex(trouserCol, 1.35));
      if (v.legStyle === 'ranger_trousers' && !isRight) {
        pRect(ctx, x - 5, topY + 6, 10, 2, '#6b4226');
        pRect(ctx, x - 5, topY + 10, 10, 2, '#6b4226');
      }
      // Boot
      const bootCol = v.legStyle === 'workshop_boots' || v.legStyle === 'ranger_trousers' ? '#3d281d' : '#12131a';
      pTaper(ctx, x, midY + 2, 9, x, botY, 8, bootCol);
      pRect(ctx, x - 4, midY + 2, 9, 2, v.trim);
      pEllipse(ctx, x + (isRight ? 1 : -1), botY - 1, 5, 2, shadeHex(bootCol, 0.78));
    }
  };
  drawLeg(legLX, legLY, false);
  drawLeg(legRX, legRY, true);

  // =========================================================================
  // LAYER 5: CUSTOM OUTFIT TORSO, SKIRT/COAT, EMBROIDERY & SIGNATURE DETAILS
  // =========================================================================
  // Core torso silhouette
  const waistW = v.gender === 'f' ? 20 : 24;
  const chestW = v.gender === 'f' ? 25 : 28;
  pTaper(ctx, cx, bodyY, chestW, cx, hipY, waistW, primDark);
  pTaper(ctx, cx, bodyY + 1, chestW - 4, cx, hipY - 1, waistW - 3, v.primary);

  // Outfit-specific sculptural craftsmanship!
  if (v.outfit === 'valkyrie_plate') {
    // Heart-shaped neckline skin cutout + ornate gold chestplate crest + tattered battle skirt
    pEllipse(ctx, cx, bodyY + 5, 6, 4, v.skin);
    pLine(ctx, cx - 8, bodyY + 8, cx, bodyY + 12, 2, v.trim);
    pLine(ctx, cx + 8, bodyY + 8, cx, bodyY + 12, 2, v.trim);
    pDiamond(ctx, cx, bodyY + 13, 3, v.trimHi);
    // Pleated armored skirt + center gold-embroidered battle tabard
    pTaper(ctx, cx, hipY - 1, 24, cx, hipY + 15, 36, '#1a1820');
    pTaper(ctx, cx, hipY, 9, cx, hipY + 20, 12, '#221f2b');
    pLine(ctx, cx - 5, hipY + 2, cx - 5, hipY + 18, 1, v.trim);
    pLine(ctx, cx + 5, hipY + 2, cx + 5, hipY + 18, 1, v.trim);
    pDiamond(ctx, cx, hipY + 10, 3, v.trim);
    // Ornate black & gold pauldrons
    for (const d of [-1, 1]) {
      pEllipse(ctx, cx + d * 16, bodyY + 5, 7, 6, '#1c1a24');
      pEllipse(ctx, cx + d * 16, bodyY + 4, 5, 4, v.trim);
      pEllipse(ctx, cx + d * 16, bodyY + 5, 3, 2, '#282433');
    }
  } else if (v.outfit === 'priestess_hood') {
    // Pastel blue embroidered bodice + layered white/blue ruffled priestess skirt + white hooded capelet!
    pTaper(ctx, cx, bodyY + 2, 22, cx, hipY + 2, 18, '#a7d7f0');
    pLine(ctx, cx - 4, bodyY + 8, cx, bodyY + 12, 1, v.trim);
    pLine(ctx, cx + 4, bodyY + 8, cx, bodyY + 12, 1, v.trim);
    // Layered blue & white lace skirt
    pTaper(ctx, cx, hipY - 1, 22, cx, hipY + 18, 42, '#99cbe8');
    pTaper(ctx, cx, hipY + 1, 18, cx, hipY + 16, 36, '#f8fbff');
    pTaper(ctx, cx, hipY, 12, cx, hipY + 20, 16, '#b4dff5');
    pLine(ctx, cx - 7, hipY + 2, cx - 7, hipY + 18, 1, v.trim);
    pLine(ctx, cx + 7, hipY + 2, cx + 7, hipY + 18, 1, v.trim);
    // Signature White Hooded Shoulder Capelet with gold border & cyan gem brooch!
    pTaper(ctx, cx, bodyY - 2, 24, cx, bodyY + 15, 44, '#e2ebf5');
    pTaper(ctx, cx, bodyY - 1, 22, cx, bodyY + 13, 40, '#ffffff');
    pLine(ctx, cx - 19, bodyY + 13, cx + 19, bodyY + 13, 2, v.trim);
    pDiamond(ctx, cx, bodyY + 4, 3, '#38bdf8');
    px(ctx, cx, bodyY + 3, '#ffffff');
  } else if (v.outfit === 'gothic_corset') {
    // Bare collarbone + black lace choker + purple corset with X-lacing + ruffled gothic lolita skirt!
    pEllipse(ctx, cx, bodyY + 3, 8, 4, v.skin);
    pRect(ctx, cx - 5, bodyY - 1, 10, 3, '#14101c');
    px(ctx, cx, bodyY + 3, '#c7b8e6'); // Tiny silver cross
    pRect(ctx, cx - 7, bodyY + 6, 14, 7, '#5b2699');
    pRect(ctx, cx - 6, bodyY + 7, 12, 4, '#7c3aed');
    // Corset purple X-lacing down torso
    for (let y = bodyY + 13; y < hipY - 2; y += 4) {
      pLine(ctx, cx - 4, y, cx + 4, y + 3, 1, '#a855f7');
      pLine(ctx, cx + 4, y, cx - 4, y + 3, 1, '#a855f7');
    }
    // Tiered ruffled black-and-violet gothic skirt
    pTaper(ctx, cx, hipY - 2, 22, cx, hipY + 17, 46, '#140f1f');
    pTaper(ctx, cx, hipY, 20, cx, hipY + 14, 40, '#2a1c42');
    pTaper(ctx, cx, hipY + 2, 10, cx, hipY + 15, 18, '#5b2699');
    pDitherBand(ctx, cx - 20, hipY + 14, 40, 3, '#0b0812');
    pLine(ctx, cx - 18, hipY + 11, cx + 18, hipY + 11, 1, '#c7b8e6');
  } else if (v.outfit === 'astrologer_cloak') {
    // Cream-white & navy tunic + leather cross-strap + navy hooded mantle + gold astrolabe clasp!
    pTaper(ctx, cx, bodyY + 1, 22, cx, hipY + 16, 30, '#f2ede0');
    pTaper(ctx, cx, bodyY + 3, 12, cx, hipY + 14, 14, '#243163');
    pLine(ctx, cx - 10, bodyY + 3, cx + 10, hipY - 1, 3, '#6b4226'); // Diagonal leather strap
    // Midnight starry shoulder mantle on right side
    pTaper(ctx, cx + 2, bodyY - 2, 26, cx + 6, bodyY + 14, 38, '#1b2652');
    pLine(ctx, cx - 10, bodyY + 14, cx + 24, bodyY + 14, 1, v.trim);
    pDiamond(ctx, cx + 8, bodyY + 4, 4, v.trim);
    px(ctx, cx + 8, bodyY + 4, '#fff8c4');
    // Double belt
    pRect(ctx, cx - 12, hipY - 3, 24, 4, '#5c371e');
    pDiamond(ctx, cx - 4, hipY - 1, 3, v.trim);
  } else if (v.outfit === 'blood_noble_coat') {
    // High collar + crimson inner V-vest + 3 horizontal gold clasps + gold epaulette & chain!
    pRect(ctx, cx - 9, bodyY - 5, 18, 8, '#14151d');
    pRect(ctx, cx - 7, bodyY - 4, 14, 5, '#a61c28');
    pTaper(ctx, cx, bodyY + 2, 10, cx, bodyY + 15, 2, '#9e1924');
    // Horizontal gold military frog clasps
    for (let i = 0; i < 3; i++) {
      pRect(ctx, cx - 5, bodyY + 12 + i * 5, 10, 2, v.trim);
    }
    // Diagonal gold chest aiguillette chain
    pCurve(ctx, cx - 12, bodyY + 4, cx, bodyY + 10, cx + 13, bodyY + 5, 1, 1, v.trim);
    // Split longcoat skirts flaring out with crimson lining
    pTaper(ctx, cx - 9, hipY - 1, 12, cx - 16 - flow * 0.25, hipY + 24, 16, '#181922');
    pTaper(ctx, cx + 9, hipY - 1, 12, cx + 16 + flow * 0.15, hipY + 24, 16, '#181922');
    pLine(ctx, cx - 14 - flow * 0.2, hipY + 22, cx - 6, hipY + 10, 2, '#b91c26');
    pLine(ctx, cx + 14 + flow * 0.1, hipY + 22, cx + 6, hipY + 10, 2, '#b91c26');
    // Gold shoulder epaulette
    pRect(ctx, cx + 10, bodyY + 1, 10, 4, v.trim);
  } else if (v.outfit === 'lion_paladin') {
    // Pure white-gold plate cuirass with iconic GOLDEN LION CREST on chest & pauldrons!
    pTaper(ctx, cx, bodyY + 2, 24, cx, hipY - 2, 18, '#f5f7fb');
    pEllipse(ctx, cx, bodyY + 10, 6, 5, '#e8b93c'); // Golden lion mane
    pEllipse(ctx, cx, bodyY + 10, 3, 3, '#fff0a6'); // Golden lion face
    px(ctx, cx - 1, bodyY + 9, '#92400e');
    px(ctx, cx + 1, bodyY + 9, '#92400e');
    // White-gold armored tassets + dark tabard
    pTaper(ctx, cx, hipY - 1, 24, cx, hipY + 18, 36, '#eef2f7');
    pTaper(ctx, cx, hipY, 10, cx, hipY + 19, 12, '#1f232e');
    pLine(ctx, cx - 6, hipY + 1, cx - 6, hipY + 18, 1, v.trim);
    pLine(ctx, cx + 6, hipY + 1, cx + 6, hipY + 18, 1, v.trim);
    // White & gold lion pauldrons
    for (const d of [-1, 1]) {
      pEllipse(ctx, cx + d * 16, bodyY + 5, 8, 6, '#f5f7fb');
      pEllipse(ctx, cx + d * 16, bodyY + 5, 4, 4, '#e6b83e');
    }
  } else if (v.outfit === 'alchemist_apron') {
    // Charcoal leather apron + asymmetrical brass pauldron + utility belt with glowing orange bombs & vials!
    pTaper(ctx, cx, bodyY + 2, 22, cx, hipY + 18, 34, '#36302d');
    pTaper(ctx, cx, bodyY + 4, 16, cx, hipY + 15, 24, '#473e3a');
    // Crossed heavy leather utility belts
    pRect(ctx, cx - 13, hipY - 4, 26, 5, '#6e4726');
    pRect(ctx, cx - 3, hipY - 5, 6, 7, '#d4a64a');
    // Glowing orange spherical bomb flasks on left hip + glowing potion vial on right hip!
    pEllipse(ctx, cx - 13, hipY + 6, 5, 5, '#ea580c');
    pEllipse(ctx, cx - 14, hipY + 5, 3, 3, '#fde047');
    pRect(ctx, cx + 11, hipY + 2, 4, 9, '#f59e0b');
    pRect(ctx, cx + 12, hipY + 4, 2, 5, '#fef08a');
    // Asymmetrical riveted brass shoulder pad (right side)
    pEllipse(ctx, cx + 15, bodyY + 5, 7, 5, '#a87d38');
    pEllipse(ctx, cx + 15, bodyY + 4, 5, 3, '#dfb664');
  } else if (v.outfit === 'aegis_techplate') {
    // Sleek white & deep-teal paladin armor with glowing cyan diamond conduits!
    pTaper(ctx, cx, bodyY + 2, 26, cx, hipY - 1, 20, '#124e5e');
    pTaper(ctx, cx, bodyY + 2, 24, cx, bodyY + 16, 14, '#eef5f8');
    pDiamond(ctx, cx, bodyY + 9, 4, '#38e8ff');
    px(ctx, cx, bodyY + 9, '#ffffff');
    // Armored white/teal split skirt
    pTaper(ctx, cx - 10, hipY - 1, 12, cx - 16, hipY + 20, 14, '#145869');
    pTaper(ctx, cx + 10, hipY - 1, 12, cx + 16, hipY + 20, 14, '#145869');
    pRect(ctx, cx - 11, hipY - 2, 22, 4, '#d9e5ec');
    pDiamond(ctx, cx, hipY, 3, '#38e8ff');
    // Layered white-cyan tech pauldrons
    for (const d of [-1, 1]) {
      pEllipse(ctx, cx + d * 17, bodyY + 5, 8, 6, '#eef5f8');
      pDiamond(ctx, cx + d * 17, bodyY + 5, 3, '#38e8ff');
    }
  } else if (v.outfit === 'strategist_coat') {
    // Crisp white royal military coat open over burgundy gold-frogged vest + gold fringe epaulettes!
    pTaper(ctx, cx, bodyY + 1, 16, cx, hipY + 4, 14, '#6e1d30'); // Burgundy vest
    for (let i = 0; i < 3; i++) pRect(ctx, cx - 4, bodyY + 10 + i * 5, 8, 2, v.trim);
    // White lapels & split coat panels
    pTaper(ctx, cx - 9, bodyY + 2, 10, cx - 14 - flow * 0.2, hipY + 24, 16, '#f4f1ee');
    pTaper(ctx, cx + 9, bodyY + 2, 10, cx + 14 + flow * 0.1, hipY + 24, 16, '#f4f1ee');
    pLine(ctx, cx - 6, bodyY + 4, cx - 4, bodyY + 14, 2, '#7c2237');
    pLine(ctx, cx + 6, bodyY + 4, cx + 4, bodyY + 14, 2, '#7c2237');
    // Gold fringed military epaulettes & gold chest cord!
    for (const d of [-1, 1]) {
      pRect(ctx, cx + d * 14 - 5, bodyY, 10, 4, '#e0b84e');
      pDitherBand(ctx, cx + d * 14 - 5, bodyY + 4, 10, 3, '#fff0b3');
    }
    pCurve(ctx, cx - 12, bodyY + 5, cx - 6, bodyY + 14, cx - 2, bodyY + 9, 1, 1, '#e8c468');
  } else if (v.outfit === 'solar_inquisitor') {
    // High-collared white & gold inquisitor coat over jet-black gold-frogged waistcoat!
    pRect(ctx, cx - 9, bodyY - 5, 18, 8, '#f4f5f8');
    pRect(ctx, cx - 6, bodyY - 4, 12, 6, '#1a1b22');
    pTaper(ctx, cx, bodyY + 2, 14, cx, hipY + 5, 12, '#1a1b22');
    for (let i = 0; i < 3; i++) pRect(ctx, cx - 4, bodyY + 10 + i * 5, 8, 2, v.trim);
    // White-and-gold open inquisitor coat skirts
    pTaper(ctx, cx - 10, bodyY + 2, 10, cx - 15 - flow * 0.25, hipY + 25, 16, '#f5f6f8');
    pTaper(ctx, cx + 10, bodyY + 2, 10, cx + 15 + flow * 0.15, hipY + 25, 16, '#f5f6f8');
    pLine(ctx, cx - 14 - flow * 0.25, hipY + 24, cx - 6, hipY + 24, 2, v.trim);
    pLine(ctx, cx + 6, hipY + 24, cx + 14 + flow * 0.15, hipY + 24, 2, v.trim);
    // Sculpted gold right shoulder mantle
    pEllipse(ctx, cx - 15, bodyY + 4, 8, 6, '#dfb64e');
    pEllipse(ctx, cx - 15, bodyY + 3, 5, 4, '#fff4b8');
  } else if (v.outfit === 'abyss_spiked_armor') {
    // Obsidian spiked demon-hunter armor with glowing molten crimson veins & red scarf!
    pTaper(ctx, cx, bodyY + 2, 26, cx, hipY, 20, '#181520');
    // Glowing crimson chest fissures
    pLine(ctx, cx - 7, bodyY + 8, cx, bodyY + 14, 1, '#ff3333');
    pLine(ctx, cx + 7, bodyY + 8, cx, bodyY + 14, 1, '#ff3333');
    pLine(ctx, cx - 5, bodyY + 16, cx - 3, hipY - 2, 1, '#ef4444');
    pLine(ctx, cx + 5, bodyY + 16, cx + 3, hipY - 2, 1, '#ef4444');
    // Flowing crimson neck scarf
    pRect(ctx, cx - 10, bodyY - 1, 20, 5, '#9e1924');
    pCurve(ctx, cx - 10, bodyY + 3, cx - 26 - flow * 0.4, bodyY + 14, cx - 34 - flow * 0.8, hipY + 10, 6, 2, '#9e1924');
    // Tattered dark-crimson war skirt
    pTaper(ctx, cx, hipY, 10, cx, hipY + 22, 14, '#7f161e');
    pLine(ctx, cx, hipY + 4, cx, hipY + 20, 1, '#ff4d4d');
    // Spiked gold-black pauldrons
    for (const d of [-1, 1]) {
      pEllipse(ctx, cx + d * 16, bodyY + 5, 7, 6, '#1d1824');
      pTaper(ctx, cx + d * 18, bodyY + 2, 5, cx + d * 24, bodyY - 5, 1, '#e0b84e');
    }
  } else if (v.outfit === 'ranger_furcoat') {
    // Dark emerald ranger coat + silver embroidery + brown cross-belts + fluffy dark fur shoulder pelt!
    pTaper(ctx, cx, bodyY + 2, 24, cx, hipY + 14, 32, '#214536');
    pLine(ctx, cx, bodyY + 4, cx, hipY + 12, 1, '#cad6d2');
    pLine(ctx, cx - 11, bodyY + 3, cx + 11, hipY - 1, 3, '#6b4226');
    pLine(ctx, cx + 10, bodyY + 4, cx - 10, hipY - 1, 2, '#57341d');
    pRect(ctx, cx - 12, hipY - 2, 24, 4, '#5c371e');
    // Iconic fluffy dark feathered shoulder pelt + silver shoulder guard
    pEllipse(ctx, cx - 14, bodyY + 3, 9, 6, '#27302e');
    pEllipse(ctx, cx + 14, bodyY + 2, 9, 6, '#27302e');
    pEllipse(ctx, cx + 15, bodyY + 5, 7, 5, '#cbd5e1');
    pDiamond(ctx, cx + 15, bodyY + 5, 2, '#34d399');
  } else if (v.outfit === 'amethyst_witch_gown') {
    // Off-shoulder bare neckline + purple/silver bodice + central glowing amethyst gem + high-slit starry gown!
    pEllipse(ctx, cx, bodyY + 3, 10, 4, v.skin);
    pRect(ctx, cx - 5, bodyY - 2, 10, 4, '#241442'); // Choker
    px(ctx, cx, bodyY, '#d8b4fe');
    pTaper(ctx, cx, bodyY + 6, 22, cx, hipY, 17, '#27174d');
    pRect(ctx, cx - 8, bodyY + 6, 16, 6, '#e2daf0'); // Silver-lilac bust trim
    pDiamond(ctx, cx, bodyY + 9, 3, '#c084fc');
    px(ctx, cx, bodyY + 9, '#ffffff');
    // Asymmetric high-slit starry witch skirt with silver hip drape & gold embroidery
    pTaper(ctx, cx - 8, hipY - 1, 14, cx - 16 - flow * 0.2, hipY + 24, 22, '#231345');
    pTaper(ctx, cx + 8, hipY - 1, 14, cx + 18 + flow * 0.2, hipY + 24, 20, '#231345');
    pTaper(ctx, cx - 10, hipY - 1, 10, cx - 15, hipY + 11, 14, '#d8d0e8');
    pLine(ctx, cx - 16, hipY + 22, cx - 6, hipY + 22, 1, v.trim);
    pLine(ctx, cx + 8, hipY + 22, cx + 18, hipY + 22, 1, v.trim);
  } else if (v.outfit === 'warden_trench') {
    // High-collared black & gold trench coat + glowing purple diamond chest gem + criss-crossed chest chains + brass padlock!
    pRect(ctx, cx - 9, bodyY - 5, 18, 8, '#15141e');
    pLine(ctx, cx - 8, bodyY - 4, cx + 8, bodyY - 4, 1, v.trim);
    pDiamond(ctx, cx, bodyY + 6, 4, '#a855f7');
    px(ctx, cx, bodyY + 6, '#f5d0fe');
    // Heavy glowing purple chains criss-crossing his torso!
    pLine(ctx, cx - 12, bodyY + 4, cx + 12, hipY - 2, 2, '#9333ea');
    pLine(ctx, cx - 12, bodyY + 4, cx + 12, hipY - 2, 1, '#e9d5ff');
    pLine(ctx, cx + 12, bodyY + 4, cx - 12, hipY - 2, 2, '#9333ea');
    pLine(ctx, cx + 12, bodyY + 4, cx - 12, hipY - 2, 1, '#e9d5ff');
    // Belt + hanging antique brass padlock
    pRect(ctx, cx - 13, hipY - 3, 26, 4, '#5e4429');
    pRect(ctx, cx + 11, hipY + 2, 5, 6, '#c49f4c');
    px(ctx, cx + 13, hipY + 5, '#18141c');
    // Flaring black-gold trench skirts
    pTaper(ctx, cx - 9, hipY, 12, cx - 16 - flow * 0.25, hipY + 24, 16, '#181721');
    pTaper(ctx, cx + 9, hipY, 12, cx + 16 + flow * 0.15, hipY + 24, 16, '#181721');
    pDiamond(ctx, cx - 8, hipY + 12, 3, '#a855f7');
  } else if (v.outfit === 'hanfu_dancer') {
    // Iconic Jade-Green & Ivory Eastern Dancer Hanfu Dress + Silver-Jade Waist Belt + High-Slit Flowing Skirt!
    pEllipse(ctx, cx, bodyY + 3, 8, 4, v.skin);
    pRect(ctx, cx - 4, bodyY - 1, 8, 3, '#2d8f69'); // Jade collar
    // Crossed ivory inner + jade outer bodice
    pTaper(ctx, cx, bodyY + 5, 20, cx, hipY, 16, '#2f966f');
    pLine(ctx, cx - 6, bodyY + 5, cx + 1, bodyY + 13, 2, '#f4fff9');
    pLine(ctx, cx + 6, bodyY + 5, cx - 1, bodyY + 13, 2, '#4cc494');
    // Ornate silver-jade waist sash & dangling jade bi-disc pendant!
    pRect(ctx, cx - 10, hipY - 4, 20, 5, '#1d694d');
    pDiamond(ctx, cx, hipY - 2, 4, '#d6f5e8');
    px(ctx, cx, hipY - 2, '#10b981');
    pLine(ctx, cx, hipY + 2, cx, hipY + 12, 1, '#5eead4');
    pRect(ctx, cx - 2, hipY + 10, 4, 4, '#34d399');
    // High-slit flowing celadon-jade Hanfu skirt panels (revealing graceful bare legs!)
    pTaper(ctx, cx - 10, hipY, 12, cx - 19 - flow * 0.3, hipY + 26, 18, '#2d8f69');
    pTaper(ctx, cx - 10, hipY + 2, 6, cx - 17 - flow * 0.25, hipY + 24, 10, '#6ee7b7');
    pTaper(ctx, cx + 10, hipY, 12, cx + 19 + flow * 0.2, hipY + 26, 18, '#2d8f69');
    pTaper(ctx, cx + 10, hipY + 2, 6, cx + 17 + flow * 0.15, hipY + 24, 10, '#6ee7b7');
    pLine(ctx, cx - 18 - flow * 0.3, hipY + 24, cx - 12 - flow * 0.25, hipY + 24, 1, '#e8d282');
    pLine(ctx, cx + 12 + flow * 0.15, hipY + 24, cx + 18 + flow * 0.2, hipY + 24, 1, '#e8d282');
  }

  // =========================================================================
  // LAYER 6: ARTICULATED ARMS, BILLOWING SLEEVES & HANDS
  // =========================================================================
  const drawArm = (ax, ay, isRight) => {
    const d = isRight ? 1 : -1;
    const sx = cx + d * 14;
    const sy = bodyY + 6;
    const ex = sx + d * 4 + ax;
    const ey = sy + 18 + ay;

    if (v.outfit === 'hanfu_dancer') {
      // Iconic huge billowing translucent celadon-mint dancer sleeves!
      pTaper(ctx, sx, sy, 8, ex + d * 5, ey + 6, 18, '#7ad9b5');
      pTaper(ctx, sx, sy + 1, 5, ex + d * 4, ey + 4, 12, '#d1fce9');
      pLine(ctx, ex - 2, ey + 5, ex + d * 10, ey + 5, 1, '#e3cc7c');
      pEllipse(ctx, ex, ey - 1, 3, 3, v.skin);
    } else if (v.outfit === 'amethyst_witch_gown') {
      // Sheer starry bell sleeves
      pTaper(ctx, sx, sy + 2, 6, ex + d * 3, ey + 4, 13, '#4c258c');
      pTaper(ctx, sx, sy + 3, 3, ex + d * 2, ey + 2, 8, '#875fd4');
      pEllipse(ctx, ex, ey, 3, 3, v.skin);
    } else {
      const slvCol = v.outfit === 'strategist_coat' || v.outfit === 'solar_inquisitor' || v.outfit === 'priestess_hood'
        ? '#f2f3f6'
        : v.primary;
      const gloveCol = ['blood_noble_coat', 'solar_inquisitor', 'warden_trench', 'alchemist_apron', 'abyss_spiked_armor', 'valkyrie_plate'].includes(v.outfit)
        ? '#1a1922'
        : v.skin;
      pLine(ctx, sx, sy, ex, ey - 2, 6, shadeHex(slvCol, 0.78));
      pLine(ctx, sx, sy, ex, ey - 3, 4, slvCol);
      pRect(ctx, ex - 3, ey - 5, 7, 3, v.outfit === 'strategist_coat' ? '#7c2237' : v.trim);
      pEllipse(ctx, ex, ey + 1, 3, 3, gloveCol);
    }
  };
  drawArm(armLX, armLY, false);
  drawArm(armRX, armRY, true);

  // =========================================================================
  // LAYER 7: HIGH-DETAIL ANIME HEAD, FACE, EXPRESSIVE EYES & SIGNATURE HAIR
  // =========================================================================
  // Neck & collarbone shadow
  pRect(ctx, cx - 4, headY + 16, 8, 8, skinDark);
  pRect(ctx, cx - 3, headY + 17, 6, 6, v.skin);

  // Sculpted Anime Face (rounded cheeks, delicate tapered chin)
  pEllipse(ctx, cx, headY + 5, 15, 13, v.skin);
  pTaper(ctx, cx, headY + 10, 26, cx, headY + 19, 10, v.skin);
  pRect(ctx, cx - 4, headY + 18, 8, 1, skinDark); // Chin edge shade
  pEllipse(ctx, cx, headY + 3, 11, 6, skinHi);    // Forehead/cheek highlight

  // Subtle cute anime ears
  pEllipse(ctx, cx - 15, headY + 7, 2, 3, v.skin);
  pEllipse(ctx, cx + 15, headY + 7, 2, 3, v.skin);

  // Soft cheek blush (stronger on female anime characters)
  if (v.gender === 'f') {
    pRect(ctx, cx - 12, headY + 11, 4, 2, 'rgba(255, 138, 154, 0.45)');
    pRect(ctx, cx + 8, headY + 11, 4, 2, 'rgba(255, 138, 154, 0.45)');
  }
  // Crimson face markings for Destroyer Befall (ult_destroyer_befall)
  if (v.headgear === 'crimson_marks') {
    pLine(ctx, cx - 11, headY + 10, cx - 7, headY + 14, 1, '#ef4444');
    pLine(ctx, cx - 8, headY + 13, cx - 10, headY + 16, 1, '#dc2626');
    pDiamond(ctx, cx, headY - 2, 2, '#ef4444');
  }
  // Cute soot smudge for Supernova Alchemist (ult_great_grenade)
  if (v.headgear === 'brass_goggles') {
    pRect(ctx, cx + 7, headY + 11, 4, 2, 'rgba(54, 42, 36, 0.55)');
  }

  // Expressive Anime Mouth (calibrated per character!)
  if (v.expr === 'fierce_grin' || v.expr === 'manic_grin') {
    pRect(ctx, cx - 4, headY + 14, 8, 3, '#ffffff');
    pLine(ctx, cx - 4, headY + 14, cx + 4, headY + 14, 1, '#542a2a');
    pLine(ctx, cx - 3, headY + 17, cx + 3, headY + 17, 1, '#542a2a');
  } else if (v.expr === 'joyful') {
    pRect(ctx, cx - 3, headY + 14, 6, 3, '#e07a7a');
    pRect(ctx, cx - 2, headY + 14, 4, 1, '#ffffff');
  } else if (v.expr === 'smirk' || v.expr === 'playful') {
    pLine(ctx, cx - 3, headY + 15, cx + 2, headY + 15, 1, '#b86c66');
    px(ctx, cx + 3, headY + 14, '#b86c66');
  } else {
    pRect(ctx, cx - 2, headY + 15, 4, 1, '#b86c66');
  }

  // Expressive Multi-Tone Anime Eyes (9×8px sculpt per eye, natural blink on F3!)
  if (blink) {
    pRect(ctx, cx - 11, headY + 8, 8, 2, '#1c1528');
    pRect(ctx, cx + 3, headY + 8, 8, 2, '#1c1528');
  } else {
    const eyeH = v.gender === 'f' ? 8 : 6;
    const eyeTop = headY + (v.gender === 'f' ? 4 : 5);
    for (const [ex, isLeft] of [[cx - 11, true], [cx + 3, false]]) {
      // Sclera
      pRect(ctx, ex, eyeTop, 8, eyeH, '#ffffff');
      // Iris & deep upper gradient
      pRect(ctx, ex + 1, eyeTop + 1, 6, eyeH - 1, v.eye);
      pRect(ctx, ex + 2, eyeTop + 1, 4, Math.max(2, eyeH - 4), eyeDeep);
      // Crisp double anime specular highlight!
      pRect(ctx, ex + 2, eyeTop + 1, 2, 2, '#ffffff');
      pRect(ctx, ex + 4, eyeTop + eyeH - 3, 2, 2, v.eyeHi);
      // Thick upper eyelash & angled brow
      pRect(ctx, ex - 1, eyeTop - 1, 10, 2, '#1a1326');
      if (v.expr === 'fierce_grin' || v.expr === 'determined' || v.expr === 'fierce_marks' || v.expr === 'stern') {
        pLine(ctx, ex + (isLeft ? 0 : 7), eyeTop - 4, ex + (isLeft ? 7 : 0), eyeTop - 2, 1, v.hairDark);
      } else {
        pRect(ctx, ex + 1, eyeTop - 3, 6, 1, v.hairDark);
      }
    }
    // Blazing Solar Left Eye Flame Wisp (ult_all_seeing_eye)
    if (v.headgear === 'solar_eye_flame') {
      pEllipse(ctx, cx + 7, headY + 8, 5, 4, 'rgba(255, 245, 140, 0.72)');
      pCurve(ctx, cx + 8, headY + 8, cx + 18, headY + 4 + floatWave * 0.5, cx + 28, headY - 4 + floatWave, 4, 1, '#fef08a');
      pRect(ctx, cx + 6, headY + 7, 3, 3, '#ffffff');
    }
    // Gold-rimmed oval spectacles (ult_inspire)
    if (v.headgear === 'gold_glasses') {
      pRing(ctx, cx - 7, headY + 8, 6, 4, '#e0b84e', 24, 1);
      pRing(ctx, cx + 7, headY + 8, 6, 4, '#e0b84e', 24, 1);
      pRect(ctx, cx - 1, headY + 7, 2, 1, '#e0b84e');
    }
  }

  // Front Hair Crown, Anime Specular Halo Band, Framing Locks & Tapered Bangs!
  pEllipse(ctx, cx, headY - 4, 18, 11, v.hair);
  pEllipse(ctx, cx, headY - 8, 15, 6, v.hairHi);
  // Signature anime curved specular sheen highlight band across top of hair!
  pRect(ctx, cx - 11, headY - 7, 22, 2, 'rgba(255,255,255,0.45)');
  pRect(ctx, cx - 8, headY - 6, 16, 1, 'rgba(255,255,255,0.65)');

  // Side face-framing locks (longer on female heroes)
  const lockLen = v.gender === 'f' ? 24 : 13;
  pTaper(ctx, cx - 15, headY - 1, 7, cx - 17, headY + lockLen, 2, v.hairDark);
  pTaper(ctx, cx - 14, headY, 5, cx - 15, headY + lockLen - 2, 2, v.hair);
  pTaper(ctx, cx + 15, headY - 1, 7, cx + 17, headY + lockLen, 2, v.hairDark);
  pTaper(ctx, cx + 14, headY, 5, cx + 15, headY + lockLen - 2, 2, v.hair);

  // Tapered anime forehead bangs (customized for center-parted strategist vs full bangs!)
  // Subtle forehead hair-cast shadow right beneath bangs for richer anime face depth
  pRect(ctx, cx - 12, headY + 2, 24, 2, skinDark);
  if (v.hairStyle === 'parted_wavy_long') {
    pCurve(ctx, cx, headY - 11, cx - 11, headY - 8, cx - 15, headY + 5, 6, 2, v.hair);
    pCurve(ctx, cx, headY - 11, cx + 11, headY - 8, cx + 15, headY + 5, 6, 2, v.hair);
  } else {
    pTaper(ctx, cx - 11, headY - 5, 7, cx - 12, headY + 7, 2, v.hair);
    pTaper(ctx, cx - 5, headY - 6, 7, cx - 5, headY + 9, 2, v.hair);
    pTaper(ctx, cx + 2, headY - 6, 7, cx + 2, headY + 8, 2, v.hair);
    pTaper(ctx, cx + 9, headY - 5, 7, cx + 10, headY + 7, 2, v.hair);
    // Signature accent hair streak (e.g. Rampage's crimson center bang!)
    if (v.hairStyle === 'wild_long_streaks') {
      pTaper(ctx, cx - 3, headY - 7, 3, cx - 2, headY + 9, 1, v.hairStreak);
    }
  }

  // Cute ahoge hair tuft on top for Starfall / Rampage / Grenade / Breeze
  if (['wild_long_streaks', 'short_tousled', 'fluffy_twintails', 'mint_flowing_bells'].includes(v.hairStyle)) {
    pCurve(ctx, cx, headY - 14, cx - 4, headY - 21, cx + 5, headY - 19, 3, 1, v.hair);
  }

  // =========================================================================
  // LAYER 8: ICONIC HERO HEADGEAR (Valkyrie Wings, Starry Witch Hat, Goggles, Bows, Jade Bells)
  // =========================================================================
  if (v.headgear === 'valkyrie_wings') {
    // Sculpted gold brow-guards + tall white-feathered Valkyrie ear-wings!
    for (const d of [-1, 1]) {
      pTaper(ctx, cx + d * 16, headY + 1, 5, cx + d * 24, headY - 18, 2, '#f8fafc');
      pTaper(ctx, cx + d * 15, headY - 1, 4, cx + d * 21, headY - 14, 2, '#ffffff');
      pTaper(ctx, cx + d * 14, headY + 2, 5, cx + d * 18, headY - 6, 3, '#e0b84e');
      pLine(ctx, cx + d * 8, headY - 6, cx + d * 15, headY - 3, 2, '#e0b84e');
    }
  } else if (v.headgear === 'starry_witch_hat') {
    // Iconic HUGE tilted starry purple witch hat with golden crescent moon & dangling amethyst gems!
    pEllipse(ctx, cx + 2, headY - 10, 32, 8, '#211040');
    pEllipse(ctx, cx + 2, headY - 11, 29, 6, '#381c6b');
    pRing(ctx, cx + 2, headY - 10, 31, 7, '#e0bc60', 10, 1);
    // Tall curved witch hat cone
    pCurve(ctx, cx, headY - 13, cx + 4, headY - 28, cx + 18, headY - 27, 22, 3, '#26134a');
    pCurve(ctx, cx + 1, headY - 14, cx + 5, headY - 26, cx + 15, headY - 26, 14, 2, '#402078');
    // Golden crescent moon emblem on hat band
    pEllipse(ctx, cx + 5, headY - 15, 4, 4, '#facc15');
    pEllipse(ctx, cx + 7, headY - 15, 3, 3, '#26134a');
    // Dangling amethyst charm crystals hanging from hat brim!
    for (const bx of [cx - 22, cx + 24]) {
      pLine(ctx, bx, headY - 7, bx, headY + 1, 1, '#e0bc60');
      pDiamond(ctx, bx, headY + 3, 2, '#d8b4fe');
    }
    // Starry dots on brim
    px(ctx, cx - 14, headY - 10, '#fef08a');
    px(ctx, cx + 14, headY - 9, '#fef08a');
  } else if (v.headgear === 'brass_goggles') {
    // Oversized riveted brass steampunk goggles resting on forehead!
    pRect(ctx, cx - 17, headY - 7, 34, 4, '#4a2c18');
    for (const gx of [cx - 8, cx + 8]) {
      pEllipse(ctx, gx, headY - 7, 7, 6, '#966b28');
      pEllipse(ctx, gx, headY - 7, 5, 4, '#dfb45c');
      pEllipse(ctx, gx, headY - 7, 4, 3, '#7dd3fc');
      pRect(ctx, gx - 2, headY - 9, 2, 2, '#ffffff');
    }
  } else if (v.headgear === 'purple_bows') {
    // Twin dark-purple gothic bows tying her twin-tails + silver cross hairpin!
    for (const d of [-1, 1]) {
      pDiamond(ctx, cx + d * 15, headY - 9, 5, '#581c87');
      pDiamond(ctx, cx + d * 15, headY - 9, 3, '#a855f7');
      px(ctx, cx + d * 15, headY - 9, '#f5d0fe');
    }
    pStar(ctx, cx + 9, headY - 3, 2, '#e2e8f0');
  } else if (v.headgear === 'star_pins') {
    // Delicate golden 4-point star hairpins & tiny aqua crystal hair charms (ult_purify)
    pStar(ctx, cx - 10, headY - 7, 3, '#fff3b8');
    pStar(ctx, cx + 10, headY - 6, 2, '#fff3b8');
    pDiamond(ctx, cx - 16, headY + 2, 2, '#7dd3fc');
  } else if (v.headgear === 'jade_bells') {
    // Delicate jade hair beads & tiny hanging emerald bell (ult_breeze)
    pEllipse(ctx, cx - 14, headY - 5, 3, 3, '#10b981');
    pEllipse(ctx, cx + 15, headY + 1, 3, 4, '#10b981');
    pRect(ctx, cx + 14, headY + 4, 3, 2, '#fef08a');
    pStar(ctx, cx + 7, headY - 12, 2, '#fef08a');
  }

  // =========================================================================
  // LAYER 9: ATTACK / CAST KINETIC ENERGY BURST (Frames 12..15)
  // =========================================================================
  if (atkFlash > 0) {
    ctx.save();
    ctx.globalAlpha = atkFlash * 0.78;
    pCurve(ctx, cx + 14 + armRX, bodyY + 10 + armRY, cx + 26 + armRX, bodyY + 24 + armRY, cx + 12 + armRX, bodyY + 42 + armRY, 8, 2, v.trimHi);
    pStar(ctx, cx + 20 + armRX, bodyY + 22 + armRY, 6, '#ffffff');
    ctx.restore();
  }
  ctx.restore();

  // =========================================================================
  // LAYER 10: NATIVE 256×256 1PX MICRO-DETAIL PASS (Crisp Irises, Hair Strands, Gold Filigree!)
  // =========================================================================
  const cx2 = Math.round(cx * 2);
  const hy2 = Math.round(headY * 2);
  const by2 = Math.round(bodyY * 2);
  const hip2 = Math.round(hipY * 2);
  const fw2 = Math.round(floatWave * 2);

  if (!blink) {
    // Ultra-crisp 256×256 iris pupils, crescent lower eye rim & delicate wing lashes
    const eyeTop2 = hy2 + (v.gender === 'f' ? 8 : 10);
    const eyeH2 = v.gender === 'f' ? 16 : 12;
    for (const [ex2, isL] of [[cx2 - 22, true], [cx2 + 6, false]]) {
      // Deep crisp pupil core
      pRect(ctx, ex2 + 6, eyeTop2 + 5, 4, Math.max(4, eyeH2 - 9), '#110c1c');
      // Pinpoint secondary micro-glint
      pRect(ctx, ex2 + 4, eyeTop2 + 2, 3, 3, '#ffffff');
      px(ctx, ex2 + 11, eyeTop2 + 4, '#ffffff');
      // Delicate lower iris reflection crescent
      pRect(ctx, ex2 + 5, eyeTop2 + eyeH2 - 3, 6, 2, v.eyeHi);
      // Outer winged eyelash flick (1px sharp!)
      const wingX = isL ? ex2 - 3 : ex2 + 17;
      pRect(ctx, wingX, eyeTop2 - 1, 2, 2, '#140f20');
      px(ctx, isL ? wingX - 1 : wingX + 2, eyeTop2 - 2, '#140f20');
    }
  }

  // Fine 1px hair specular glints & crisp strand separators across crown
  for (let i = -20; i <= 20; i += 5) {
    pRect(ctx, cx2 + i, hy2 - 15 + Math.abs(i % 3), 2, 5, 'rgba(255,255,255,0.42)');
    pRect(ctx, cx2 + i + 2, hy2 - 8, 1, 7, v.hairDark);
  }

  // Micro-filigree gold buttons / crystal specular points on outfit & collar
  pRect(ctx, cx2 - 1, by2 + 10, 2, 2, '#ffffff');
  for (let r = -12; r <= 12; r += 6) {
    px(ctx, cx2 + r, hip2 + 2, v.trimHi);
  }

  // Native 256×256 crisp 1px sparkling aura motes around hero
  const m1x = cx2 - 64 + Math.round(Math.cos(phase) * 8);
  const m1y = by2 - 10 + fw2;
  const m2x = cx2 + 64 - Math.round(Math.cos(phase) * 8);
  const m2y = by2 + 16 - fw2;
  pStar(ctx, m1x, m1y, 3, v.trimHi);
  px(ctx, m1x, m1y, '#ffffff');
  pStar(ctx, m2x, m2y, 2, v.eyeHi);
  px(ctx, m2x, m2y, '#ffffff');
}
