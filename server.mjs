// Zero-Dependency HTTP + RFC-6455 WebSocket 5-Player Co-op Room Server (Node v22+)
// Features:
// - Strict Create Room vs Join Room validation (prevents phantom solo rooms on typo)
// - Authoritative Room Owner (Host) enforcement: ONLY Room Owner can start the run!
// - Deterministic Player Slot & Color assignment (0..4) + Late-join / Reconnect state sync
// - 15s WebSocket Keepalive Heartbeat so Cloudflare Tunnel (trycloudflare.com) never drops idle lobby peers

import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 3000);
const BIND_HOST = '0.0.0.0';
const MAX_ROOM_PLAYERS = 5;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.mjs': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};

const COMPRESSIBLE_EXTS = new Set(['.html', '.js', '.mjs', '.css', '.json', '.svg']);
const staticCache = new Map(); // safePath -> { mtimeMs, raw, gz }

// rooms: Map<roomCode, {
//   hostId: string,
//   inRun: boolean,
//   seed: number | null,
//   clients: Map<socket, { playerId, name, colorIdx, ultimateId }>
// }>
const rooms = new Map();

const server = http.createServer((req, res) => {
  // CORS headers so GitHub Pages static frontend can check /healthz & connect to Render WS backend!
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, HEAD, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') {
    res.writeHead(204);
    res.end();
    return;
  }

  const urlPath = (req.url || '/').split('?')[0];
  if (urlPath === '/healthz' || urlPath === '/api/status') {
    let totalPlayers = 0;
    for (const rm of rooms.values()) totalPlayers += rm.clients.size;
    const body = JSON.stringify({
      ok: true,
      service: 'devas-chronicles-coop',
      version: '2.3',
      rooms: rooms.size,
      players: totalPlayers,
      uptimeSec: Math.round(process.uptime())
    });
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
    res.end(body);
    return;
  }

  const relPath = urlPath === '/' ? 'index.html' : urlPath.replace(/^\/+/, '');
  const safePath = path.normalize(path.join(__dirname, relPath));
  if (!safePath.startsWith(__dirname)) {
    res.writeHead(403);
    res.end('Forbidden');
    return;
  }

  fs.stat(safePath, (statErr, stats) => {
    if (statErr || !stats.isFile()) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    const ext = path.extname(safePath).toLowerCase();
    const isAsset = relPath.startsWith('assets/');
    const cacheCtrl = isAsset ? 'public, max-age=86400' : 'no-cache';
    const acceptGzip = COMPRESSIBLE_EXTS.has(ext) && /\bgzip\b/i.test(req.headers['accept-encoding'] || '');

    const serveEntry = (entry) => {
      const headers = {
        'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
        'Cache-Control': cacheCtrl,
        'Vary': 'Accept-Encoding'
      };
      if (acceptGzip && entry.gz) {
        headers['Content-Encoding'] = 'gzip';
        headers['Content-Length'] = entry.gz.length;
        res.writeHead(200, headers);
        res.end(req.method === 'HEAD' ? undefined : entry.gz);
      } else {
        headers['Content-Length'] = entry.raw.length;
        res.writeHead(200, headers);
        res.end(req.method === 'HEAD' ? undefined : entry.raw);
      }
    };

    const cached = staticCache.get(safePath);
    if (cached && cached.mtimeMs === stats.mtimeMs) {
      serveEntry(cached);
      return;
    }

    fs.readFile(safePath, (err, data) => {
      if (err) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      const gz = COMPRESSIBLE_EXTS.has(ext) ? zlib.gzipSync(data, { level: 6 }) : null;
      const entry = { mtimeMs: stats.mtimeMs, raw: data, gz };
      if (staticCache.size < 120) staticCache.set(safePath, entry);
      serveEntry(entry);
    });
  });
});

function pickFreeColorIdx(rm) {
  const used = new Set(Array.from(rm.clients.values()).map(c => c.colorIdx));
  for (let i = 0; i < MAX_ROOM_PLAYERS; i++) {
    if (!used.has(i)) return i;
  }
  return rm.clients.size % MAX_ROOM_PLAYERS;
}

function getRoomSnapshot(code) {
  const rm = rooms.get(code);
  if (!rm) return null;
  const players = Array.from(rm.clients.values()).map(p => ({
    playerId: p.playerId,
    name: p.name,
    colorIdx: p.colorIdx,
    ultimateId: p.ultimateId || 'ult_rampage',
    isHost: p.playerId === rm.hostId
  }));
  return {
    room: code,
    hostId: rm.hostId,
    inRun: rm.inRun,
    seed: rm.seed,
    players
  };
}

function broadcastRoster(code) {
  const rm = rooms.get(code);
  if (!rm) return;
  const frame = encodeWsFrame({ type: 'room_roster', ...getRoomSnapshot(code) });
  broadcastWsFrame(rm, frame, null, false);
}

// Native RFC-6455 WebSocket Upgrade Handler
server.on('upgrade', (req, socket) => {
  const key = req.headers['sec-websocket-key'];
  if (!key) {
    socket.destroy();
    return;
  }
  const accept = crypto
    .createHash('sha1')
    .update(key + '258EAFA5-E914-47DA-95CA-C5AB0DC85B11')
    .digest('base64');

  socket.write(
    'HTTP/1.1 101 Switching Protocols\r\n' +
    'Upgrade: websocket\r\n' +
    'Connection: Upgrade\r\n' +
    `Sec-WebSocket-Accept: ${accept}\r\n\r\n`
  );

  socket.setNoDelay(true);

  let currentRoom = null;
  let buffer = Buffer.alloc(0);

  // 15s keepalive heartbeat for Cloudflare Tunnel / NAT routers
  const keepAliveTimer = setInterval(() => {
    if (socket.destroyed) {
      clearInterval(keepAliveTimer);
      return;
    }
    sendWsJson(socket, { type: 'server_ping', t: Date.now() });
  }, 15000);

  socket.on('data', (chunk) => {
    buffer = buffer.length === 0 ? chunk : Buffer.concat([buffer, chunk]);
    while (buffer.length >= 2) {
      const firstByte = buffer[0];
      const opcode = firstByte & 0x0f;
      if (opcode === 0x8) {
        socket.end();
        return;
      }
      const secondByte = buffer[1];
      const masked = (secondByte & 0x80) !== 0;
      let payloadLen = secondByte & 0x7f;
      let offset = 2;
      if (payloadLen === 126) {
        if (buffer.length < 4) return;
        payloadLen = buffer.readUInt16BE(2);
        offset = 4;
      } else if (payloadLen === 127) {
        if (buffer.length < 10) return;
        payloadLen = Number(buffer.readBigUInt64BE(2));
        offset = 10;
      }
      const maskLen = masked ? 4 : 0;
      if (buffer.length < offset + maskLen + payloadLen) return;

      const payload = Buffer.alloc(payloadLen);
      if (masked) {
        const mask = buffer.subarray(offset, offset + 4);
        for (let i = 0; i < payloadLen; i++) {
          payload[i] = buffer[offset + 4 + i] ^ mask[i % 4];
        }
      } else {
        buffer.copy(payload, 0, offset, offset + payloadLen);
      }
      buffer = buffer.subarray(offset + maskLen + payloadLen);

      if (opcode === 0x9) {
        // Respond to WS Ping with Pong (0x8A)
        if (!socket.destroyed) socket.write(Buffer.from([0x8a, 0x00]));
      } else if (opcode === 0x1) {
        handleWsText(socket, payload.toString('utf8'));
      }
    }
  });

  function handleWsText(sock, rawText) {
    let msg;
    try { msg = JSON.parse(rawText); } catch { return; }

    if (msg.type === 'client_pong') return;
    if (msg.type === 'rtt_ping') {
      sendWsJson(sock, { type: 'rtt_pong', t: msg.t });
      return;
    }

    // 1. CREATE ROOM (Host) or JOIN ROOM (Client)
    if (msg.type === 'create_room' || msg.type === 'join_room') {
      cleanupSocketFromRoom(sock);

      const code = String(msg.room || 'DEVAS1').trim().toUpperCase().slice(0, 8);
      const pName = String(msg.name || '冒險者').trim().slice(0, 16) || '冒險者';
      const pId = String(msg.playerId || ('p_' + Math.random().toString(36).slice(2, 9)));
      const isCreate = msg.type === 'create_room' || Boolean(msg.wantHost && msg.strictCreate);

      if (isCreate) {
        if (rooms.has(code)) {
          const existing = rooms.get(code);
          // Allow same host reconnecting, otherwise tell user room already exists (or let them join if empty)
          if (existing.clients.size > 0 && existing.hostId !== pId) {
            sendWsJson(sock, {
              type: 'room_error',
              reason: `房號 [${code}] 已存在！請點選「加入」進入該房間，或更換新房號建立。`
            });
            return;
          }
        } else {
          rooms.set(code, { hostId: pId, inRun: false, seed: null, clients: new Map() });
        }
      } else {
        // join_room: Room MUST exist unless legacy fallback explicitly requested
        if (!rooms.has(code)) {
          sendWsJson(sock, {
            type: 'room_error',
            reason: `找不到房號 [${code}]！請確認房主已按下「開房」且房號輸入一致。`
          });
          return;
        }
      }

      const rm = rooms.get(code);
      // Remove stale duplicate socket with same playerId if reconnecting
      for (const [oldSock, info] of rm.clients.entries()) {
        if (info.playerId === pId && oldSock !== sock) {
          rm.clients.delete(oldSock);
        }
      }

      if (rm.clients.size >= MAX_ROOM_PLAYERS && !rm.clients.has(sock)) {
        sendWsJson(sock, { type: 'room_full', reason: `房間 [${code}] 已滿 5 人上限！` });
        return;
      }

      currentRoom = code;
      const colorIdx = isCreate && rm.clients.size === 0 ? 0 : pickFreeColorIdx(rm);
      const ultId = String(msg.ultimateId || 'ult_rampage').slice(0, 32);
      rm.clients.set(sock, { playerId: pId, name: pName, colorIdx, ultimateId: ultId });

      sendWsJson(sock, {
        type: 'join_accepted',
        ...getRoomSnapshot(code),
        yourId: pId,
        yourColorIdx: colorIdx
      });
      broadcastRoster(code);

      // If room is already mid-run, immediately sync late/reconnecting joiner into the run!
      if (rm.inRun && rm.seed) {
        sendWsJson(sock, {
          type: 'host_start_run',
          seed: rm.seed,
          ...getRoomSnapshot(code)
        });
      }
      return;
    }

    if (msg.type === 'leave_room') {
      cleanupSocketFromRoom(sock);
      return;
    }

    if (!currentRoom || !rooms.has(currentRoom)) return;
    const rm = rooms.get(currentRoom);
    const senderInfo = rm.clients.get(sock);
    if (!senderInfo) return;

    // 2. STRICT HOST-ONLY GAME START!
    if (msg.type === 'host_start_run') {
      if (senderInfo.playerId !== rm.hostId) {
        sendWsJson(sock, {
          type: 'room_error',
          reason: '只有房主 (Room Owner) 可以開始遊戲！'
        });
        return;
      }
      rm.inRun = true;
      rm.seed = msg.seed || Date.now();
      const snap = getRoomSnapshot(currentRoom);
      // Broadcast authoritative start + complete player roster to ALL 5 players (including host!)
      for (const peerSock of rm.clients.keys()) {
        sendWsJson(peerSock, {
          type: 'host_start_run',
          seed: rm.seed,
          ...snap
        });
      }
      return;
    }

    if (msg.type === 'host_end_run') {
      if (senderInfo.playerId === rm.hostId) {
        rm.inRun = false;
        rm.seed = null;
        broadcastRoster(currentRoom);
      }
      return;
    }

    // Update name or Ultimate Hero portrait in roster if changed
    if (msg.type === 'update_profile') {
      if (msg.name) senderInfo.name = String(msg.name).trim().slice(0, 16) || senderInfo.name;
      if (msg.ultimateId) senderInfo.ultimateId = String(msg.ultimateId).slice(0, 32);
      broadcastRoster(currentRoom);
      return;
    }

    // 3. Optimized Relay Routing:
    // - Host-only events go straight to Host socket (saves 75% relay overhead in 5P rooms!)
    // - Single-target player events (host_damage_player, revive_player) go directly to that target player!
    // - Broadcasts pre-encode the WS frame ONCE & drop stale high-freq snapshots if a slow peer backs up!
    const enriched = {
      ...msg,
      senderId: senderInfo.playerId,
      senderName: senderInfo.name,
      senderColorIdx: senderInfo.colorIdx
    };

    const t = msg.type;
    if (t === 'client_hits_batch' || t === 'client_hit_monster' || t === 'request_altar_boss') {
      for (const [peerSock, info] of rm.clients.entries()) {
        if (info.playerId === rm.hostId && peerSock !== sock) {
          sendWsJson(peerSock, enriched);
          break;
        }
      }
      return;
    }

    if ((t === 'host_damage_player' || t === 'revive_player') && msg.targetId) {
      for (const [peerSock, info] of rm.clients.entries()) {
        if (info.playerId === msg.targetId && peerSock !== sock) {
          sendWsJson(peerSock, enriched);
          break;
        }
      }
      return;
    }

    const droppable = (t === 'player_state' || t === 'host_monsters_sync' || t === 'net_vfx');
    const frame = encodeWsFrame(enriched);
    broadcastWsFrame(rm, frame, sock, droppable);
  }

  function cleanupSocketFromRoom(sock) {
    if (currentRoom && rooms.has(currentRoom)) {
      const rm = rooms.get(currentRoom);
      const removed = rm.clients.get(sock);
      rm.clients.delete(sock);
      if (rm.clients.size === 0) {
        rooms.delete(currentRoom);
      } else {
        if (removed && rm.hostId === removed.playerId) {
          rm.hostId = rm.clients.values().next().value.playerId;
        }
        broadcastRoster(currentRoom);
      }
      currentRoom = null;
    }
  }

  socket.on('close', () => {
    clearInterval(keepAliveTimer);
    cleanupSocketFromRoom(socket);
  });
  socket.on('error', () => {
    clearInterval(keepAliveTimer);
    cleanupSocketFromRoom(socket);
  });
});

function encodeWsFrame(obj) {
  const data = Buffer.from(JSON.stringify(obj), 'utf8');
  let header;
  if (data.length < 126) {
    header = Buffer.from([0x81, data.length]);
  } else if (data.length < 65536) {
    header = Buffer.allocUnsafe(4);
    header[0] = 0x81;
    header[1] = 126;
    header.writeUInt16BE(data.length, 2);
  } else {
    header = Buffer.allocUnsafe(10);
    header[0] = 0x81;
    header[1] = 127;
    header.writeBigUInt64BE(BigInt(data.length), 2);
  }
  return Buffer.concat([header, data]);
}

function broadcastWsFrame(rm, frame, excludeSock = null, droppable = false) {
  for (const peerSock of rm.clients.keys()) {
    if (peerSock === excludeSock || !peerSock || peerSock.destroyed || !peerSock.writable) continue;
    // Backpressure shedding: drop stale high-freq snapshots if a slow peer's TCP write queue > 192 KB
    if (droppable && peerSock.writableLength > 196608) continue;
    try { peerSock.write(frame); } catch {}
  }
}

function sendWsJson(sock, obj) {
  if (!sock || sock.destroyed || !sock.writable) return;
  try {
    sock.write(encodeWsFrame(obj));
  } catch {}
}

server.listen(PORT, BIND_HOST, () => {
  console.log(`\n========================================================`);
  console.log(`  Devas Web Chronicles (1-5P Co-op Server v2.3 Cloud-Ready)`);
  console.log(`  Listening on: http://${BIND_HOST}:${PORT} (Health: /healthz)`);
  console.log(`========================================================\n`);
});

for (const sig of ['SIGTERM', 'SIGINT']) {
  process.on(sig, () => {
    server.close(() => process.exit(0));
    setTimeout(() => process.exit(0), 2000).unref();
  });
}
