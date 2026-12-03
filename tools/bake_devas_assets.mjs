// Pure Node.js Blockbench 3D Model + 2D Texture Baker for Devas-Resource-Pack
// Reads authentic .json models & .png UV textures -> rasterizes crisp 64x64 / 32x32 pixel sprites -> src/data/packAssets.js

import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const PACK_ROOT = 'c:/Users/user/AppData/Roaming/.minecraft/resourcepacks/Devas-Resource-Pack/assets/minecraft';
const MODELS_DIR = path.join(PACK_ROOT, 'models');
const TEXTURES_DIR = path.join(PACK_ROOT, 'textures');
const OUT_JS = 'd:/GoogleAG/Devas/web_game/src/data/packAssets.js';

// ==================== 1. PURE NODE PNG DECODER & ENCODER ====================
const pngCache = new Map();

function paethPredictor(a, b, c) {
  const p = a + b - c;
  const pa = Math.abs(p - a);
  const pb = Math.abs(p - b);
  const pc = Math.abs(p - c);
  if (pa <= pb && pa <= pc) return a;
  if (pb <= pc) return b;
  return c;
}

function decodePng(absPath) {
  if (pngCache.has(absPath)) return pngCache.get(absPath);
  if (!fs.existsSync(absPath)) return null;

  const buf = fs.readFileSync(absPath);
  let pos = 8; // skip PNG signature
  let width = 0, height = 0, bitDepth = 8, colorType = 6;
  let palette = null;
  let trns = null;
  const idats = [];

  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.subarray(pos + 4, pos + 8).toString('ascii');
    const data = buf.subarray(pos + 8, pos + 8 + len);
    pos += 12 + len;

    if (type === 'IHDR') {
      width = data.readUInt32BE(0);
      height = data.readUInt32BE(4);
      bitDepth = data[8];
      colorType = data[9];
    } else if (type === 'PLTE') {
      palette = data;
    } else if (type === 'tRNS') {
      trns = data;
    } else if (type === 'IDAT') {
      idats.push(data);
    } else if (type === 'IEND') {
      break;
    }
  }

  const raw = zlib.inflateSync(Buffer.concat(idats));
  const channels = colorType === 6 ? 4 : colorType === 2 ? 3 : colorType === 4 ? 2 : 1;
  const bitsPerPixel = channels * bitDepth;
  const bpp = Math.max(1, Math.ceil(bitsPerPixel / 8));
  const stride = Math.ceil((width * bitsPerPixel) / 8);

  const recon = Buffer.alloc(height * stride);
  let inOff = 0;
  for (let y = 0; y < height; y++) {
    const filter = raw[inOff++];
    const rowOff = y * stride;
    const prevOff = (y - 1) * stride;
    for (let i = 0; i < stride; i++) {
      const xByte = raw[inOff++];
      const a = i >= bpp ? recon[rowOff + i - bpp] : 0;
      const b = y > 0 ? recon[prevOff + i] : 0;
      const c = (y > 0 && i >= bpp) ? recon[prevOff + i - bpp] : 0;
      let val = xByte;
      if (filter === 1) val = (xByte + a) & 0xff;
      else if (filter === 2) val = (xByte + b) & 0xff;
      else if (filter === 3) val = (xByte + ((a + b) >> 1)) & 0xff;
      else if (filter === 4) val = (xByte + paethPredictor(a, b, c)) & 0xff;
      recon[rowOff + i] = val;
    }
  }

  const rgba = new Uint8Array(width * height * 4);
  for (let y = 0; y < height; y++) {
    const rowOff = y * stride;
    for (let x = 0; x < width; x++) {
      const outIdx = (y * width + x) * 4;
      if (colorType === 6 && bitDepth === 8) {
        const s = rowOff + x * 4;
        rgba[outIdx] = recon[s];
        rgba[outIdx + 1] = recon[s + 1];
        rgba[outIdx + 2] = recon[s + 2];
        rgba[outIdx + 3] = recon[s + 3];
      } else if (colorType === 2 && bitDepth === 8) {
        const s = rowOff + x * 3;
        rgba[outIdx] = recon[s];
        rgba[outIdx + 1] = recon[s + 1];
        rgba[outIdx + 2] = recon[s + 2];
        rgba[outIdx + 3] = 255;
      } else if (colorType === 3 && palette) {
        let idx = 0;
        if (bitDepth === 8) idx = recon[rowOff + x];
        else if (bitDepth === 4) {
          const byte = recon[rowOff + (x >> 1)];
          idx = (x & 1) === 0 ? (byte >> 4) : (byte & 0x0f);
        } else if (bitDepth === 2) {
          const byte = recon[rowOff + (x >> 2)];
          idx = (byte >> (6 - (x & 3) * 2)) & 0x03;
        } else if (bitDepth === 1) {
          const byte = recon[rowOff + (x >> 3)];
          idx = (byte >> (7 - (x & 7))) & 0x01;
        }
        rgba[outIdx] = palette[idx * 3] || 0;
        rgba[outIdx + 1] = palette[idx * 3 + 1] || 0;
        rgba[outIdx + 2] = palette[idx * 3 + 2] || 0;
        rgba[outIdx + 3] = (trns && idx < trns.length) ? trns[idx] : 255;
      } else if (colorType === 4 && bitDepth === 8) {
        const g = recon[rowOff + x * 2];
        rgba[outIdx] = g; rgba[outIdx + 1] = g; rgba[outIdx + 2] = g;
        rgba[outIdx + 3] = recon[rowOff + x * 2 + 1];
      } else {
        const g = recon[rowOff + x];
        rgba[outIdx] = g; rgba[outIdx + 1] = g; rgba[outIdx + 2] = g; rgba[outIdx + 3] = 255;
      }
    }
  }

  // Crop vertical animation strips if .mcmeta is present
  let finalH = height;
  if (fs.existsSync(absPath + '.mcmeta') && height > width && height % width === 0) {
    finalH = width;
  }

  const res = { width, height: finalH, data: rgba.subarray(0, width * finalH * 4) };
  pngCache.set(absPath, res);
  return res;
}

// CRC32 table for PNG encoding
const crcTable = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
  crcTable[n] = c >>> 0;
}
function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function makeChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const tBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([tBuf, data])), 0);
  return Buffer.concat([len, tBuf, data, crcBuf]);
}
function encodePngBase64(width, height, rgba) {
  const sig = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; ihdr[9] = 6; ihdr[10] = 0; ihdr[11] = 0; ihdr[12] = 0;

  const raw = Buffer.alloc(height * (1 + width * 4));
  for (let y = 0; y < height; y++) {
    const rowStart = y * (1 + width * 4);
    raw[rowStart] = 0; // filter 0
    Buffer.from(rgba.buffer, rgba.byteOffset + y * width * 4, width * 4).copy(raw, rowStart + 1);
  }
  const idat = zlib.deflateSync(raw, { level: 9 });
  const out = Buffer.concat([
    sig,
    makeChunk('IHDR', ihdr),
    makeChunk('IDAT', idat),
    makeChunk('IEND', Buffer.alloc(0))
  ]);
  return 'data:image/png;base64,' + out.toString('base64');
}

// ==================== 2. MODEL LOADER & 3D BLOCKBENCH RASTERIZER ====================
function cleanMcRef(ref) {
  return String(ref || '').replace(/^minecraft:/, '');
}

function loadModelMerged(relModel) {
  const clean = cleanMcRef(relModel);
  if (clean.startsWith('item/generated') || clean.startsWith('item/handheld') || clean.startsWith('builtin/')) {
    return { textures: {}, elements: null, display: {} };
  }
  const full = path.join(MODELS_DIR, clean + '.json');
  if (!fs.existsSync(full)) return null;
  const raw = JSON.parse(fs.readFileSync(full, 'utf8'));
  let base = { textures: {}, elements: null, display: {}, texture_size: [16, 16] };
  if (raw.parent) {
    const p = loadModelMerged(raw.parent);
    if (p) base = p;
  }
  return {
    textures: { ...base.textures, ...(raw.textures || {}) },
    elements: raw.elements || base.elements,
    display: { ...base.display, ...(raw.display || {}) },
    texture_size: raw.texture_size || base.texture_size
  };
}

function resolveTextureKey(texturesMap, texRef) {
  let cur = texRef;
  for (let i = 0; i < 6; i++) {
    if (!cur || !cur.startsWith('#')) break;
    cur = texturesMap[cur.slice(1)];
  }
  if (!cur || cur.startsWith('#')) return null;
  const p = path.join(TEXTURES_DIR, cleanMcRef(cur) + '.png');
  return decodePng(p);
}

function rotPoint([x, y, z], [ox, oy, oz], axis, deg) {
  const rad = (deg * Math.PI) / 180;
  const c = Math.cos(rad), s = Math.sin(rad);
  let dx = x - ox, dy = y - oy, dz = z - oz;
  let nx = dx, ny = dy, nz = dz;
  if (axis === 'x') { ny = dy * c - dz * s; nz = dy * s + dz * c; }
  else if (axis === 'y') { nx = dx * c + dz * s; nz = -dx * s + dz * c; }
  else if (axis === 'z') { nx = dx * c - dy * s; ny = dx * s + dy * c; }
  return [nx + ox, ny + oy, nz + oz];
}

function buildFaceQuad(from, to, dir) {
  const [x1, y1, z1] = from;
  const [x2, y2, z2] = to;
  switch (dir) {
    case 'north': return { verts: [[x2,y2,z1],[x1,y2,z1],[x1,y1,z1],[x2,y1,z1]], defUv: [16-x2, 16-y2, 16-x1, 16-y1], shade: 0.92 };
    case 'south': return { verts: [[x1,y2,z2],[x2,y2,z2],[x2,y1,z2],[x1,y1,z2]], defUv: [x1, 16-y2, x2, 16-y1], shade: 1.0 };
    case 'west':  return { verts: [[x1,y2,z1],[x1,y2,z2],[x1,y1,z2],[x1,y1,z1]], defUv: [z1, 16-y2, z2, 16-y1], shade: 0.84 };
    case 'east':  return { verts: [[x2,y2,z2],[x2,y2,z1],[x2,y1,z1],[x2,y1,z2]], defUv: [16-z2, 16-y2, 16-z1, 16-y1], shade: 0.88 };
    case 'up':    return { verts: [[x1,y2,z1],[x2,y2,z1],[x2,y2,z2],[x1,y2,z2]], defUv: [x1, z1, x2, z2], shade: 1.05 };
    case 'down':  return { verts: [[x1,y1,z2],[x2,y1,z2],[x2,y1,z1],[x1,y1,z1]], defUv: [x1, 16-z2, x2, 16-z1], shade: 0.75 };
  }
}

function addCrispOutline(rgba, size) {
  const copy = new Uint8Array(rgba);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;
      if (copy[idx + 3] > 20) continue;
      const nb = [[x-1,y],[x+1,y],[x,y-1],[x,y+1]];
      for (const [nx, ny] of nb) {
        if (nx >= 0 && nx < size && ny >= 0 && ny < size) {
          if (copy[(ny * size + nx) * 4 + 3] > 100) {
            rgba[idx] = 14; rgba[idx + 1] = 12; rgba[idx + 2] = 24; rgba[idx + 3] = 235;
            break;
          }
        }
      }
    }
  }
}

function rasterizeTriangle(v0, v1, v2, uv0, uv1, uv2, tex, shade, rgba, zbuf, size) {
  const minX = Math.max(0, Math.floor(Math.min(v0[0], v1[0], v2[0])));
  const maxX = Math.min(size - 1, Math.ceil(Math.max(v0[0], v1[0], v2[0])));
  const minY = Math.max(0, Math.floor(Math.min(v0[1], v1[1], v2[1])));
  const maxY = Math.min(size - 1, Math.ceil(Math.max(v0[1], v1[1], v2[1])));

  const denom = (v1[1] - v2[1]) * (v0[0] - v2[0]) + (v2[0] - v1[0]) * (v0[1] - v2[1]);
  if (Math.abs(denom) < 1e-5) return;

  for (let py = minY; py <= maxY; py++) {
    for (let px = minX; px <= maxX; px++) {
      const cx = px + 0.5, cy = py + 0.5;
      const w0 = ((v1[1] - v2[1]) * (cx - v2[0]) + (v2[0] - v1[0]) * (cy - v2[1])) / denom;
      const w1 = ((v2[1] - v0[1]) * (cx - v2[0]) + (v0[0] - v2[0]) * (cy - v2[1])) / denom;
      const w2 = 1 - w0 - w1;
      if (w0 < -0.002 || w1 < -0.002 || w2 < -0.002) continue;

      const z = w0 * v0[2] + w1 * v1[2] + w2 * v2[2];
      const pIdx = py * size + px;
      if (z < zbuf[pIdx]) continue;

      const u = (w0 * uv0[0] + w1 * uv1[0] + w2 * uv2[0]) / 16;
      const v = (w0 * uv0[1] + w1 * uv1[1] + w2 * uv2[1]) / 16;
      const tx = Math.max(0, Math.min(tex.width - 1, Math.floor(u * tex.width)));
      const ty = Math.max(0, Math.min(tex.height - 1, Math.floor(v * tex.height)));
      const tIdx = (ty * tex.width + tx) * 4;
      const alpha = tex.data[tIdx + 3];
      if (alpha < 30) continue;

      zbuf[pIdx] = z;
      const oIdx = pIdx * 4;
      rgba[oIdx] = Math.min(255, Math.round(tex.data[tIdx] * shade));
      rgba[oIdx + 1] = Math.min(255, Math.round(tex.data[tIdx + 1] * shade));
      rgba[oIdx + 2] = Math.min(255, Math.round(tex.data[tIdx + 2] * shade));
      rgba[oIdx + 3] = alpha;
    }
  }
}

function bakeModelSprite(relModel, size = 64, forceRot = null) {
  const model = loadModelMerged(relModel);
  if (!model) return null;

  // 2D Layer Model fallback
  if (!model.elements || model.elements.length === 0) {
    const t0 = model.textures.layer0 || Object.values(model.textures)[0];
    if (!t0) return null;
    const png = decodePng(path.join(TEXTURES_DIR, cleanMcRef(t0) + '.png'));
    return png ? bake2dPngData(png, size) : null;
  }

  // Choose GUI viewing angles: use model's display.gui.rotation if defined, else isometric item angle [20, -35, -45]
  const guiRot = forceRot || model.display?.gui?.rotation || [18, -32, -42];
  const [rx, ry, rz] = guiRot;

  const quads = [];
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;

  for (const el of model.elements) {
    for (const [dir, face] of Object.entries(el.faces || {})) {
      const tex = resolveTextureKey(model.textures, face.texture);
      if (!tex) continue;
      const q = buildFaceQuad(el.from, el.to, dir);
      let verts = q.verts.map(pt => {
        let v = pt;
        if (el.rotation) {
          v = rotPoint(v, el.rotation.origin || [8, 8, 8], el.rotation.axis, el.rotation.angle);
        }
        // Apply GUI Euler rotation around [8,8,8]
        v = rotPoint(v, [8, 8, 8], 'x', rx);
        v = rotPoint(v, [8, 8, 8], 'y', ry);
        v = rotPoint(v, [8, 8, 8], 'z', rz);
        return v;
      });

      for (const v of verts) {
        if (v[0] < minX) minX = v[0];
        if (v[0] > maxX) maxX = v[0];
        if (v[1] < minY) minY = v[1];
        if (v[1] > maxY) maxY = v[1];
      }

      const [u1, v1, u2, v2] = face.uv || q.defUv;
      let uvs = [[u1, v1], [u2, v1], [u2, v2], [u1, v2]];
      const fRot = ((face.rotation || 0) / 90) % 4;
      for (let r = 0; r < fRot; r++) uvs = [uvs[3], uvs[0], uvs[1], uvs[2]];

      quads.push({ verts, uvs, tex, shade: q.shade });
    }
  }

  if (quads.length === 0 || !isFinite(minX)) return null;

  const spanX = Math.max(0.5, maxX - minX);
  const spanY = Math.max(0.5, maxY - minY);
  const pad = 5;
  const avail = size - pad * 2;
  const scale = avail / Math.max(spanX, spanY);
  const cx = (minX + maxX) / 2;
  const cy = (minY + maxY) / 2;

  const rgba = new Uint8Array(size * size * 4);
  const zbuf = new Float32Array(size * size).fill(-Infinity);

  for (const q of quads) {
    const sv = q.verts.map(v => [
      size / 2 + (v[0] - cx) * scale,
      size / 2 - (v[1] - cy) * scale, // flip Y to screen down
      v[2]
    ]);
    rasterizeTriangle(sv[0], sv[1], sv[2], q.uvs[0], q.uvs[1], q.uvs[2], q.tex, q.shade, rgba, zbuf, size);
    rasterizeTriangle(sv[0], sv[2], sv[3], q.uvs[0], q.uvs[2], q.uvs[3], q.tex, q.shade, rgba, zbuf, size);
  }

  addCrispOutline(rgba, size);
  return encodePngBase64(size, size, rgba);
}

function bake2dPngData(png, size = 64, outline = true) {
  const rgba = new Uint8Array(size * size * 4);
  const pad = outline ? 4 : 0;
  const avail = size - pad * 2;
  const scale = avail / Math.max(png.width, png.height);
  const drawW = Math.round(png.width * scale);
  const drawH = Math.round(png.height * scale);
  const ox = Math.floor((size - drawW) / 2);
  const oy = Math.floor((size - drawH) / 2);

  for (let y = 0; y < drawH; y++) {
    const sy = Math.min(png.height - 1, Math.floor((y / drawH) * png.height));
    for (let x = 0; x < drawW; x++) {
      const sx = Math.min(png.width - 1, Math.floor((x / drawW) * png.width));
      const sIdx = (sy * png.width + sx) * 4;
      const dIdx = ((oy + y) * size + (ox + x)) * 4;
      rgba[dIdx] = png.data[sIdx];
      rgba[dIdx + 1] = png.data[sIdx + 1];
      rgba[dIdx + 2] = png.data[sIdx + 2];
      rgba[dIdx + 3] = png.data[sIdx + 3];
    }
  }
  if (outline) addCrispOutline(rgba, size);
  return encodePngBase64(size, size, rgba);
}

function bakeTex(relTex, size = 64, outline = true) {
  const png = decodePng(path.join(TEXTURES_DIR, relTex + '.png'));
  if (!png) return null;
  return bake2dPngData(png, size, outline);
}

// ==================== 3. BAKE ALL DEVAS PACK MODELS & ICONS ====================
const MODEL_SPECS = {
  // Melee & Starters
  wpn_broken_odachi:   ['rpg/weapon/sword/odachi/stone', [0, 0, -45]],
  wpn_wooden_odachi:   ['rpg/weapon/sword/odachi/wood', [0, 0, -45]],
  wpn_ice_odachi:      ['rpg/weapon/sword/odachi/water', [0, 0, -45]],
  wpn_poison_odachi:   ['rpg/weapon/sword/odachi/earth', [0, 0, -45]],
  wpn_fire_odachi:     ['rpg/weapon/sword/odachi/fire', [0, 0, -45]],
  wpn_iron_odachi:     ['rpg/weapon/sword/odachi/iron', [0, 0, -45]],
  wpn_electric_odachi: ['rpg/weapon/devas_2/odachi/virtuoustreaty', [0, 0, -45]],
  wpn_muramasa:        ['rpg/weapon/devas_2/odachi/muramasa', [0, 0, -45]],

  wpn_baseball_bat:    ['rpg/weapon/devas_2/baseball_bat', [15, -30, -45]],
  wpn_iron_sword:      ['rpg/weapon/sword/katana/iron', [0, 0, -45]],
  wpn_diamond_sword:   ['rpg/weapon/sword/katana/mithril', [0, 0, -45]],
  wpn_pegasus:         ['rpg/weapon/devas_2/lance/pegasus/pegasus', [15, -25, -45]],
  wpn_kazeyaiba:       ['rpg/weapon/devas_2/kazeyaiba', [15, -25, -45]],
  wpn_soul_scythe:     ['rpg/weapon/devas_2/soul_scythe2', [15, -25, -35]],

  wpn_torrent_dagger:  ['rpg/weapon/devas_2/dagger/torrent_dagger', [15, -25, -45]],
  wpn_jorm_scale:      ['rpg/weapon/devas_2/dagger/jormungandrs_scale', [15, -25, -45]],
  wpn_jorm_tooth:      ['rpg/weapon/devas_2/dagger/jormungandrs_tooth', [15, -25, -45]],
  wpn_vampire_tooth:   ['rpg/weapon/devas_2/dagger/vampire_tooth', [15, -25, -45]],
  wpn_pyreblood:       ['rpg/weapon/devas_2/dagger/cursed_dagger_placeholder', [15, -25, -45]],
  wpn_dark_knife:      ['rpg/weapon/devas_2/dagger/dark_knife', [15, -25, -45]],

  wpn_blaze_sword:     ['rpg/weapon/sword/longsword/golden', [0, 0, -45]],
  wpn_leaf_sword:      ['rpg/weapon/sword/longsword/iron', [0, 0, -45]],
  wpn_selene:          ['rpg/weapon/devas_2/longsword/jurisdiction_of_selene', [0, -180, 135]],
  wpn_excalibur:       ['rpg/weapon/devas_2/longsword/excalibur', [0, -180, 135]],

  wpn_giant_sword:     ['rpg/weapon/sword/greatsword/iron', [0, 0, -45]],
  wpn_an_utu:          ['rpg/weapon/sword/greatsword/stone', [0, 0, -45]],

  // Shields
  shd_wooden:          ['rpg/weapon/devas_2/shield/wooden_shield', [15, -25, -5]],
  shd_iron:            ['rpg/weapon/devas_2/shield/iron_shield', [15, -25, -5]],
  shd_heavy:           ['rpg/weapon/devas_2/shield/heavy_shield', [15, -25, -5]],
  shd_plasma:          ['rpg/weapon/devas_2/shield/plasma_shield', [15, -25, -5]],
  shd_bladed_fire:     ['rpg/weapon/devas_2/shield/bladed_shield/fire', [15, -25, -5]],
  shd_bladed_water:    ['rpg/weapon/devas_2/shield/bladed_shield/water', [15, -25, -5]],
  shd_bladed_wind:     ['rpg/weapon/devas_2/shield/bladed_shield/wind', [15, -25, -5]],
  shd_bladed_earth:    ['rpg/weapon/devas_2/shield/bladed_shield/earth', [15, -25, -5]],

  // Bows
  wpn_archers_bow:     ['rpg/weapon/bow/regular/bow', [0, 0, 0]],
  wpn_great_bow:       ['rpg/weapon/bow/greatbow/greatbow', [0, 0, 0]],
  wpn_heavy_bow:       ['rpg/weapon/bow/base/bow', [0, 0, 0]],
  wpn_crossbow:        ['rpg/weapon/bow/quick_charge_bow/crossbow', [18, -30, -25]],
  wpn_nightmare:       ['rpg/weapon/bow/nightmare/nightmare', [12, -25, -35]],
  wpn_hurricane_bow:   ['rpg/weapon/bow/hurricane_bow/hurricane_bow', [12, -25, -35]],
  wpn_destroyer:       ['rpg/weapon/bow/nightmare/golden_nightmare', [12, -25, -35]],

  // Wands & Staves
  wpn_scholar_wand:    ['rpg/wand/basic_wand/nor_wand', [15, -25, -45]],
  wpn_ignis_wand:      ['rpg/wand/basic_wand/fire_wand', [15, -25, -45]],
  wpn_aqua_wand:       ['rpg/wand/basic_wand/water_wand', [15, -25, -45]],
  wpn_ventus_wand:     ['rpg/wand/basic_wand/wind_wand', [15, -25, -45]],
  wpn_terra_wand:      ['rpg/wand/basic_wand/earth_wand', [15, -25, -45]],
  wpn_lux_wand:        ['rpg/wand/basic_wand/light_wand', [15, -25, -45]],
  wpn_tenebris_wand:   ['rpg/wand/basic_wand/dark_wand', [15, -25, -45]],
  wpn_rainbow_wand:    ['rpg/wand/poseidon', [15, -25, -45]],
  wpn_healing_wand:    ['rpg/wand/cross/new_cross/healing_wand', [15, -25, -45]],
  wpn_healing_staff:   ['rpg/wand/cross/new_cross/healing_staff', [15, -25, -45]],
  wpn_healing_scepter: ['rpg/wand/cross/new_cross/healing_scepter', [15, -25, -45]],
  wpn_waltz:           ['rpg/wand/waltz', [15, -25, -45]],
  wpn_hive_staff:      ['rpg/wand/staff_of_placeholder_bee', [15, -25, -45]],
  wpn_virtuoso:        ['rpg/wand/virtuoso/modes/1', [15, -25, -45]],
  wpn_inferno_staff:   ['rpg/wand/staff_of_terrestria', [15, -25, -45]],
  wpn_cagebirds:       ['rpg/wand/staff_of_placeholder_water', [15, -25, -45]],

  // Gadgets & Buildings from Pack Models
  gdg_small_hp:        ['rpg/gadget/potion/small_red', [18, -30, 0]],
  gdg_large_hp:        ['rpg/gadget/potion/large_red', [18, -30, 0]],
  gdg_mana_regen:      ['rpg/gadget/potion/small_blue', [18, -30, 0]],
  gdg_mana_pot:        ['rpg/gadget/potion/large_blue', [18, -30, 0]],
  gdg_crystal_pot:     ['rpg/gadget/potion/large_crystal', [18, -30, 0]],
  gdg_nature_pot:      ['rpg/gadget/potion/natural_potion', [18, -30, 0]],
  gdg_battle_horn:     ['rpg/gadget/battle_horn', [18, -30, -20]],
  gdg_prelude:         ['rpg/gadget/prelude_incantation', [18, -30, -20]],
  gdg_reborn_heart:    ['rpg/gadget/reborn_heart', [18, -30, 0]],
  gdg_overload:        ['rpg/gadget/overload', [18, -30, 0]],
  gdg_acedia:          ['rpg/gadget/acedia', [18, -30, -20]],
  gdg_nihility_gaze:   ['rpg/gadget/nihilitys_gaze', [18, -30, 0]],
  gdg_jump_pad:        ['rpg/gadget/jump_pad', [28, -35, 0]],
  gdg_explosive_trap:  ['rpg/gadget/explosive_trap', [28, -35, 0]],
  gdg_stun_trap:       ['rpg/gadget/stun_trap', [28, -35, 0]],
  gdg_crystal_shield:  ['rpg/gadget/crystal_shield', [18, -25, 0]],
  gdg_demon_dice:      ['rpg/gadget/demon_dice', [25, -35, 15]],
  gdg_grenade:         ['rpg/gadget/grenade', [18, -30, 0]],
  gdg_ice_cage:        ['rpg/gadget/ice_cage', [22, -35, 0]],
  gdg_ice_barrier:     ['rpg/gadget/ice_wall', [22, -35, 0]],

  // Spell Books & Crystals & Furniture
  book_fire:           ['rpg/book/fire', [25, -30, -15]],
  book_water:          ['rpg/book/water', [25, -30, -15]],
  book_wind:           ['rpg/book/wind', [25, -30, -15]],
  book_earth:          ['rpg/book/earth', [25, -30, -15]],
  book_light:          ['rpg/book/light', [25, -30, -15]],
  book_dark:           ['rpg/book/dark', [25, -30, -15]],
  bld_forge_pack:      ['furniture/anvil', [25, -35, 0]],
  flag_red:            ['devas_2/flag/flag/red_flag', [18, -30, 0]],
  flag_blue:           ['devas_2/flag/flag/blue_flag', [18, -30, 0]]
};

const TEX_SPECS = {
  // Active Effects & Buff Icons (32x32)
  eff_burn:        ['rpg/ui/active_effects/burn', 32],
  eff_freeze:      ['rpg/ui/active_effects/frost', 32],
  eff_paralysis:   ['rpg/ui/active_effects/paralyze', 32],
  eff_poison:      ['rpg/ui/active_effects/poison', 32],
  eff_seal:        ['rpg/ui/active_effects/seal', 32],
  eff_chaos:       ['rpg/ui/active_effects/chaos', 32],
  eff_shield:      ['rpg/ui/active_effects/shield', 32],
  eff_shield_deb:  ['rpg/ui/active_effects/shield_debuff', 32],
  eff_sword:       ['rpg/ui/active_effects/sword', 32],
  eff_sword_deb:   ['rpg/ui/active_effects/sword_debuff', 32],

  // Combat Buff Particles & Element Kanji (32x32)
  ico_atk_buff:    ['particles/combat/atk_buff', 32],
  ico_def_buff:    ['particles/combat/def_buff', 32],
  ico_hp_buff:     ['particles/combat/health_buff', 32],
  ico_mana_buff:   ['particles/combat/mana_buff', 32],
  ico_arrow_buff:  ['particles/combat/arrow_buff', 32],
  kanji_fire:      ['particles/fire/kanji', 32],
  kanji_water:     ['particles/water/kanji', 32],
  kanji_wind:      ['particles/wind/kanji', 32],
  kanji_earth:     ['particles/earth/kanji', 32],
  kanji_light:     ['particles/light/kanji', 32],
  kanji_dark:      ['particles/dark/kanji', 32],

  // Category UI Icons (32x32)
  cat_weapon:      ['rpg/gui/category/weapon', 32],
  cat_perk:        ['rpg/gui/category/perk', 32],
  cat_spell:       ['rpg/gui/category/spell', 32],
  cat_gadget:      ['rpg/gui/category/gadget', 32],
  cat_ability:     ['rpg/gui/category/ability_item', 32],
  cat_signature:   ['rpg/gui/category/signature', 32],
  cat_shield:      ['rpg/gui/category/shield', 32],
  cat_bow:         ['rpg/gui/category/bow', 32],
  cat_wand:        ['rpg/gui/category/wand', 32],
  cat_mobility:    ['rpg/gui/category/mobility', 32],
  cat_healing:     ['rpg/gui/category/healing', 32],
  cat_deployable:  ['rpg/gui/category/deployable', 32],
  cat_support:     ['rpg/gui/category/supportive', 32],
  cat_debuff:      ['rpg/gui/category/debuff', 32],
  cat_mana:        ['rpg/gui/category/mana', 32],
  cat_fire:        ['rpg/gui/category/fire', 32],
  cat_water:       ['rpg/gui/category/water', 32],
  cat_wind:        ['rpg/gui/category/wind', 32],
  cat_earth:       ['rpg/gui/category/earth', 32],
  cat_light:       ['rpg/gui/category/light', 32],
  cat_dark:        ['rpg/gui/category/dark', 32],

  // Powders & Arrows (48x48)
  pow_fire:        ['rpg/item/powder/fire', 48],
  pow_water:       ['rpg/item/powder/water', 48],
  pow_wind:        ['rpg/item/powder/wind', 48],
  pow_earth:       ['rpg/item/powder/earth', 48],
  pow_light:       ['rpg/item/powder/light', 48],
  pow_dark:        ['rpg/item/powder/dark', 48],
  pow_super:       ['rpg/item/powder/super', 48],
  arr_iron:        ['rpg/arrow/iron', 48],
  arr_steel:       ['rpg/arrow/steel', 48],
  arr_gold:        ['rpg/arrow/gold', 48],
  arr_lightweight: ['rpg/arrow/lightweight', 48],
  arr_heavy:       ['rpg/arrow/heavy', 48],
  arr_elem:        ['rpg/arrow/rose_gold', 48],

  // HUD Hearts & Ultimate Crystal
  hud_heart:       ['gui/sprites/hud/heart/full', 24],
  hud_absorb:      ['gui/sprites/hud/heart/absorbing_full', 24],
  hud_armor:       ['gui/sprites/hud/armor_full', 24],
  hud_ult:         ['rpg/ui/_new_statsbar/ultimate', 28]
};

const baked = {};
let okModels = 0, okTex = 0;

for (const [key, [rel, rot]] of Object.entries(MODEL_SPECS)) {
  try {
    const uri = bakeModelSprite(rel, 64, rot);
    if (uri) { baked[key] = uri; okModels++; }
    else console.warn('Skipped empty model:', key, rel);
  } catch (e) {
    console.warn('Error baking model:', key, e.message);
  }
}

for (const [key, [rel, sz]] of Object.entries(TEX_SPECS)) {
  try {
    const uri = bakeTex(rel, sz, true);
    if (uri) { baked[key] = uri; okTex++; }
    else console.warn('Skipped tex:', key, rel);
  } catch (e) {
    console.warn('Error baking tex:', key, e.message);
  }
}

const jsContent = `// Auto-baked 64x64 / 32x32 pixel sprites & icons directly from Devas-Resource-Pack models & textures\nexport const PACK_ASSETS = ${JSON.stringify(baked, null, 2)};\n`;
fs.writeFileSync(OUT_JS, jsContent, 'utf8');
const kb = (Buffer.byteLength(jsContent) / 1024).toFixed(1);
console.log(`Baked ${okModels} 3D Blockbench models + ${okTex} 2D pack textures -> ${OUT_JS} (${kb} KB)`);
