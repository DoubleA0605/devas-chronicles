// Deterministic Multi-Biome World Map & Destructible Resource Node System
import { TILE_SIZE, WORLD_TILES, WORLD_PX } from '../constants.js';

// Simple seeded PRNG (Mulberry32) so 1-5 co-op players share identical terrain
export function createSeededRng(seed = 1337) {
  let a = seed >>> 0;
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export class WorldMap {
  constructor(seed = 20261203) {
    this.seed = seed;
    this.rng = createSeededRng(seed);
    this.tiles = new Uint8Array(WORLD_TILES * WORLD_TILES); // 0: grass, 1: forest, 2: mine, 3: ruin
    this.tileVariants = new Uint8Array(WORLD_TILES * WORLD_TILES); // 0..3 HD variant per tile!
    this.sceneryProps = []; // Non-blocking HD decorative props (flowers, mushrooms, rubble, ruin pillars)
    this.resources = [];
    this.nextResId = 1;
    this.respawnTimer = 0;
    this.generate();
  }

  generate() {
    const cx = WORLD_TILES / 2;
    const cy = WORLD_TILES / 2;

    for (let ty = 0; ty < WORLD_TILES; ty++) {
      for (let tx = 0; tx < WORLD_TILES; tx++) {
        const dx = tx - cx;
        const dy = ty - cy;
        const dist = Math.hypot(dx, dy);
        // Pseudo-noise warp
        const warp = Math.sin(tx * 0.18 + this.seed * 0.01) * 3.5 + Math.cos(ty * 0.18) * 3.5;
        const d = dist + warp;

        let biome = 0; // Grasslands
        if (d > 42) biome = 3;      // Ancient Ruins (outer ring)
        else if (d > 27) biome = 2; // Crystal Mines
        else if (d > 14) biome = 1; // Misty Woods
        else biome = 0;             // Grasslands (center)

        this.tiles[ty * WORLD_TILES + tx] = biome;
        // Deterministic PRNG distribution across all 4 rich HD ground tile variants (0..3)
        this.tileVariants[ty * WORLD_TILES + tx] = Math.floor(this.rng() * 4);

        // Keep central 6-tile spawn clearing open (with a starter Campfire & starter Crystals nearby)
        if (dist < 4.5) continue;
        // Keep border 2 tiles clear
        if (tx < 2 || ty < 2 || tx >= WORLD_TILES - 2 || ty >= WORLD_TILES - 2) continue;

        const r = this.rng();
        let placedResource = false;
        if (biome === 0) {
          if (r < 0.055) { this.spawnResourceTile(tx, ty, 'tree_oak'); placedResource = true; }
          else if (r < 0.085) { this.spawnResourceTile(tx, ty, 'stone'); placedResource = true; }
          else if (r < 0.092 && dist > 9) { this.spawnResourceTile(tx, ty, 'iron'); placedResource = true; }
        } else if (biome === 1) {
          if (r < 0.085) { this.spawnResourceTile(tx, ty, 'tree_mist'); placedResource = true; }
          else if (r < 0.105) { this.spawnResourceTile(tx, ty, 'stone'); placedResource = true; }
          else if (r < 0.118) { this.spawnResourceTile(tx, ty, 'iron'); placedResource = true; }
          else if (r < 0.128) { this.spawnResourceTile(tx, ty, this.rng() < 0.5 ? 'crystal_wind' : 'crystal_earth'); placedResource = true; }
        } else if (biome === 2) {
          if (r < 0.045) { this.spawnResourceTile(tx, ty, 'stone'); placedResource = true; }
          else if (r < 0.085) { this.spawnResourceTile(tx, ty, 'iron'); placedResource = true; }
          else if (r < 0.125) {
            const cList = ['crystal_fire', 'crystal_water', 'crystal_wind', 'crystal_earth'];
            this.spawnResourceTile(tx, ty, cList[Math.floor(this.rng() * cList.length)]);
            placedResource = true;
          }
        } else if (biome === 3) {
          if (r < 0.030) { this.spawnResourceTile(tx, ty, 'iron'); placedResource = true; }
          else if (r < 0.075) {
            const cList = ['crystal_light', 'crystal_dark', 'crystal_fire', 'crystal_water', 'crystal_wind', 'crystal_earth'];
            const pick = this.rng() < 0.55
              ? (this.rng() < 0.5 ? 'crystal_light' : 'crystal_dark')
              : cList[Math.floor(this.rng() * cList.length)];
            this.spawnResourceTile(tx, ty, pick);
            placedResource = true;
          }
        }

        // Sprinkle non-blocking HD decorative scenery props across empty biome tiles!
        if (!placedResource && r > 0.945) {
          const propMap = ['prop_meadow_flowers', 'prop_forest_mushroom', 'prop_mine_rubble', 'prop_ruin_pillar'];
          this.sceneryProps.push({
            x: tx * TILE_SIZE + TILE_SIZE / 2,
            y: ty * TILE_SIZE + TILE_SIZE / 2,
            sprite: propMap[biome] || 'prop_meadow_flowers',
            biome
          });
        }
      }
    }

    // Guarantee starter resource cluster near spawn so players can immediately test gathering & crafting
    const starterNodes = [
      [cx - 6, cy - 3, 'tree_oak'], [cx - 7, cy + 2, 'tree_oak'],
      [cx + 6, cy - 2, 'stone'],    [cx + 6, cy + 3, 'iron'],
      [cx - 4, cy + 6, 'crystal_water'], [cx + 4, cy + 6, 'crystal_wind'],
      [cx, cy - 7, 'crystal_fire']
    ];
    for (const [sx, sy, kind] of starterNodes) {
      this.spawnResourceTile(Math.floor(sx), Math.floor(sy), kind);
    }
  }

  spawnResourceTile(tx, ty, kind) {
    if (this.getResourceAtTile(tx, ty)) return null;
    const def = RESOURCE_NODE_DEFS[kind];
    if (!def) return null;
    const node = {
      id: this.nextResId++,
      tx, ty,
      x: tx * TILE_SIZE + TILE_SIZE / 2,
      y: ty * TILE_SIZE + TILE_SIZE / 2,
      kind,
      sprite: def.sprite,
      name: def.name,
      hp: def.hp,
      maxHp: def.hp,
      drops: def.drops,
      flashTimer: 0
    };
    this.resources.push(node);
    return node;
  }

  getBiomeAtPx(x, y) {
    const tx = Math.max(0, Math.min(WORLD_TILES - 1, Math.floor(x / TILE_SIZE)));
    const ty = Math.max(0, Math.min(WORLD_TILES - 1, Math.floor(y / TILE_SIZE)));
    return this.tiles[ty * WORLD_TILES + tx];
  }

  getBiomeNameAtPx(x, y) {
    const b = this.getBiomeAtPx(x, y);
    return ['翠綠平原 Grasslands', '迷霧森林 Misty Woods', '晶脈礦區 Crystal Mines', '遠古神殿遺跡 Ancient Ruins'][b] || '翠綠平原';
  }

  getResourceAtTile(tx, ty) {
    return this.resources.find(r => r.tx === tx && r.ty === ty && r.hp > 0) || null;
  }

  update(dt) {
    for (const r of this.resources) {
      if (r.flashTimer > 0) r.flashTimer = Math.max(0, r.flashTimer - dt);
    }
    this.resources = this.resources.filter(r => r.hp > 0);

    // Gentle ecological replenishment every 12s if node count drops
    this.respawnTimer += dt;
    if (this.respawnTimer >= 12.0 && this.resources.length < 480) {
      this.respawnTimer = 0;
      for (let i = 0; i < 6; i++) {
        const tx = 4 + Math.floor(Math.random() * (WORLD_TILES - 8));
        const ty = 4 + Math.floor(Math.random() * (WORLD_TILES - 8));
        const dist = Math.hypot(tx - WORLD_TILES / 2, ty - WORLD_TILES / 2);
        if (dist < 6) continue;
        const b = this.tiles[ty * WORLD_TILES + tx];
        const pool = b === 0 ? ['tree_oak', 'stone']
          : b === 1 ? ['tree_mist', 'crystal_wind', 'crystal_earth']
          : b === 2 ? ['iron', 'crystal_fire', 'crystal_water', 'crystal_wind', 'crystal_earth']
          : ['crystal_light', 'crystal_dark', 'iron'];
        this.spawnResourceTile(tx, ty, pool[Math.floor(Math.random() * pool.length)]);
      }
    }
  }
}

export const RESOURCE_NODE_DEFS = {
  tree_oak:      { name: '橡木樹', sprite: 'res_tree_oak', hp: 18, drops: { wood: [4, 6] } },
  tree_mist:     { name: '迷霧古木', sprite: 'res_tree_mist', hp: 26, drops: { wood: [6, 9] } },
  stone:         { name: '花崗岩塊', sprite: 'res_stone', hp: 24, drops: { stone: [4, 7] } },
  iron:          { name: '富鐵礦脈', sprite: 'res_iron', hp: 34, drops: { stone: [2, 3], iron: [3, 5] } },
  crystal_fire:  { name: '赤紅火魔晶簇', sprite: 'res_crystal_fire', hp: 38, drops: { crystal_fire: [2, 4], stone: [1, 2] } },
  crystal_water: { name: '蒼青水魔晶簇', sprite: 'res_crystal_water', hp: 38, drops: { crystal_water: [2, 4], stone: [1, 2] } },
  crystal_wind:  { name: '翠嵐風魔晶簇', sprite: 'res_crystal_wind', hp: 38, drops: { crystal_wind: [2, 4], stone: [1, 2] } },
  crystal_earth: { name: '厚土岩魔晶簇', sprite: 'res_crystal_earth', hp: 38, drops: { crystal_earth: [2, 4], stone: [1, 2] } },
  crystal_light: { name: '聖輝光魔晶簇', sprite: 'res_crystal_light', hp: 46, drops: { crystal_light: [2, 4], iron: [1, 2] } },
  crystal_dark:  { name: '淵黯暗魔晶簇', sprite: 'res_crystal_dark', hp: 46, drops: { crystal_dark: [2, 4], iron: [1, 2] } }
};
