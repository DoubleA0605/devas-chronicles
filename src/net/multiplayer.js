// 1-5 Player Real-Time Co-op Networking (Authoritative Host Room Protocol + Keepalive + Local Multi-Tab Fallback)
import { MAX_PLAYERS } from '../constants.js';

export class CoopNetworkManager {
  constructor() {
    this.roomCode = '';
    this.playerId = 'p_' + Math.random().toString(36).slice(2, 9);
    this.localName = '冒險者';
    this.localColorIdx = 0;
    this.hostId = this.playerId;
    this.isHost = true;
    this.connected = false;
    this.mode = 'solo'; // 'solo' | 'ws' | 'local_tabs'
    this.ws = null;
    this.bc = null;

    this.roster = []; // Full ordered list [{ playerId, name, colorIdx, isHost }]
    this.peers = new Map(); // Other players only: playerId -> { playerId, name, colorIdx, isHost }
    this.rttMs = null; // Live ping in ms (WS mode)
    this._rttTimer = null;

    // Multi-listener support so UI Lobby AND Game Engine never overwrite each other!
    this._listeners = new Set();
    this.onRosterChange = null;
    this.onError = null;
  }

  // Subscribe to network events (returns unsubscribe fn)
  addEventListener(fn) {
    this._listeners.add(fn);
    return () => this._listeners.delete(fn);
  }

  _emitEvent(msg) {
    for (const fn of this._listeners) {
      try { fn(msg); } catch (e) { console.error('Net listener error:', e); }
    }
  }

  disconnect() {
    if (this._rttTimer) {
      clearInterval(this._rttTimer);
      this._rttTimer = null;
    }
    this.rttMs = null;
    if (this.ws) {
      try {
        if (this.ws.readyState === 1) {
          this.ws.send(JSON.stringify({ type: 'leave_room', playerId: this.playerId }));
        }
        this.ws.close();
      } catch {}
      this.ws = null;
    }
    if (this.bc) {
      try {
        this.bc.postMessage({ type: 'peer_leave', senderId: this.playerId, room: this.roomCode });
        this.bc.close();
      } catch {}
      this.bc = null;
    }
    this.peers.clear();
    this.roster = [];
    this.connected = false;
    this.mode = 'solo';
    this.roomCode = '';
    this.hostId = this.playerId;
    this.isHost = true;
    this.localColorIdx = 0;
    this.onRosterChange?.([], true, []);
  }

  getCustomServerUrl() {
    try {
      const qs = new URLSearchParams(location.search).get('server');
      if (qs && qs.trim()) return qs.trim().replace(/\/+$/, '');
      if (window.DEVAS_SERVER_URL) return String(window.DEVAS_SERVER_URL).trim().replace(/\/+$/, '');
      return (localStorage.getItem('devas_cloud_server_url') || '').trim().replace(/\/+$/, '');
    } catch {
      return '';
    }
  }

  setCustomServerUrl(url) {
    const clean = String(url || '').trim().replace(/\/+$/, '');
    try {
      if (clean) localStorage.setItem('devas_cloud_server_url', clean);
      else localStorage.removeItem('devas_cloud_server_url');
    } catch {}
  }

  _resolveCloudWsTarget() {
    const custom = this.getCustomServerUrl();
    if (custom) {
      let httpBase = custom;
      if (!/^https?:\/\//i.test(httpBase) && !/^wss?:\/\//i.test(httpBase)) {
        httpBase = 'https://' + httpBase;
      }
      const wsUrl = httpBase.replace(/^http:/i, 'ws:').replace(/^https:/i, 'wss:').replace(/\/ws$/i, '') + '/ws';
      const healthUrl = httpBase.replace(/^ws:/i, 'http:').replace(/^wss:/i, 'https:').replace(/\/ws$/i, '') + '/healthz';
      return { wsUrl, healthUrl, isCustom: true, isStaticHost: false };
    }
    const isStaticHost = /\.github\.io$/i.test(location.hostname) || location.protocol === 'file:';
    if (isStaticHost) {
      return { wsUrl: null, healthUrl: null, isCustom: false, isStaticHost: true };
    }
    const wsProto = location.protocol === 'https:' ? 'wss:' : 'ws:';
    return {
      wsUrl: `${wsProto}//${location.host}/ws`,
      healthUrl: `${location.protocol}//${location.host}/healthz`,
      isCustom: false,
      isStaticHost: false
    };
  }

  connectRoom(roomCode, playerName, asHost = true, onStatus, ultimateId = 'ult_rampage') {
    this.disconnect();
    this.roomCode = (roomCode || 'DEVAS1').trim().toUpperCase().slice(0, 8);
    this.localName = (playerName || '冒險者').trim().slice(0, 16) || '冒險者';
    this.localUltimateId = ultimateId || 'ult_rampage';
    this.isHost = asHost;

    const target = this._resolveCloudWsTarget();
    if (target.wsUrl) {
      const openWs = () => {
        try {
          const ws = new WebSocket(target.wsUrl);
          let opened = false;
          // Generous 12s timeout when waking up a free-tier Render.com instance!
          const timeoutMs = target.isCustom || /\.onrender\.com$/i.test(location.hostname) ? 12000 : 3200;
          const fallbackTimer = setTimeout(() => {
            if (!opened) {
              try { ws.close(); } catch {}
              onStatus?.('⚠️ 雲端伺服器回應超時，已切換至本機多分頁模式');
              this._connectBroadcastFallback(this.localName, asHost, onStatus);
            }
          }, timeoutMs);

          ws.onopen = () => {
            opened = true;
            clearTimeout(fallbackTimer);
            this.ws = ws;
            this.mode = 'ws';
            ws.send(JSON.stringify({
              type: asHost ? 'create_room' : 'join_room',
              room: this.roomCode,
              playerId: this.playerId,
              name: this.localName,
              ultimateId: this.localUltimateId,
              wantHost: asHost
            }));
            // Measure live RTT every 3s for real-time ping display & connection health
            if (this._rttTimer) clearInterval(this._rttTimer);
            this._rttTimer = setInterval(() => {
              if (this.ws?.readyState === 1) {
                this.ws.send(JSON.stringify({ type: 'rtt_ping', t: performance.now() }));
              }
            }, 3000);
            ws.send(JSON.stringify({ type: 'rtt_ping', t: performance.now() }));
            onStatus?.(`連線至伺服器驗證房間 [${this.roomCode}] 中...`);
          };
          ws.onmessage = (ev) => {
            try {
              const msg = JSON.parse(ev.data);
              this._handleMessage(msg, onStatus);
            } catch {}
          };
          ws.onerror = () => {
            if (!opened) {
              clearTimeout(fallbackTimer);
              this._connectBroadcastFallback(this.localName, asHost, onStatus);
            }
          };
          ws.onclose = () => {
            if (this.mode === 'ws' && this.connected) {
              this.connected = false;
              this.isHost = true;
              this.roster = [];
              this.peers.clear();
              onStatus?.('已與連線伺服器斷開連線');
              this.onRosterChange?.([], true, []);
            }
          };
        } catch {
          this._connectBroadcastFallback(this.localName, asHost, onStatus);
        }
      };

      // If connecting to an external Render backend (e.g. from GitHub Pages), wake /healthz first!
      if (target.isCustom && target.healthUrl) {
        onStatus?.(`⏳ 正在喚醒雲端伺服器 (${this.getCustomServerUrl()})...`);
        fetch(target.healthUrl, { mode: 'cors' })
          .catch(() => {})
          .finally(() => openWs());
      } else {
        openWs();
      }
      return;
    }

    if (target.isStaticHost) {
      onStatus?.('🌐 GitHub Pages 純靜態模式：填入 Render 免費後端網址即可跨網連線，目前使用本機多分頁模式');
    }
    this._connectBroadcastFallback(this.localName, asHost, onStatus);
  }

  _connectBroadcastFallback(playerName, asHost, onStatus) {
    if (typeof BroadcastChannel === 'undefined') {
      onStatus?.('單機離線模式 (執行 start_game.bat 可開啟五人跨電腦連線)');
      return;
    }
    this.bc = new BroadcastChannel('devas_coop_room_' + this.roomCode);
    this.connected = true;
    this.mode = 'local_tabs';
    this.hostId = asHost ? this.playerId : null;
    this.isHost = asHost;
    this.localColorIdx = asHost ? 0 : (1 + Math.floor(Math.random() * 4));
    this._rebuildLocalTabRoster();

    this.bc.onmessage = (ev) => this._handleMessage(ev.data, onStatus);
    this.send({
      type: 'peer_hello',
      room: this.roomCode,
      playerId: this.playerId,
      name: playerName,
      isHost: this.isHost,
      colorIdx: this.localColorIdx
    });
    onStatus?.(
      asHost
        ? `已建立本機多分頁房間 [${this.roomCode}] (您是房主)`
        : `已加入本機多分頁房間 [${this.roomCode}] (等待房主開始)`
    );
  }

  _rebuildLocalTabRoster() {
    const all = [
      { playerId: this.playerId, name: this.localName, colorIdx: this.localColorIdx, isHost: this.isHost },
      ...Array.from(this.peers.values())
    ];
    all.forEach((p, idx) => { if (p.colorIdx === undefined) p.colorIdx = idx % 5; });
    this.roster = all;
    this.onRosterChange?.(Array.from(this.peers.values()), this.isHost, this.roster);
  }

  requestHostStartRun(seed) {
    if (!this.connected) return true; // Solo mode
    if (!this.isHost) {
      this.onError?.('只有房主 (👑) 可以開始遊戲！');
      return false;
    }
    if (this.mode === 'ws' && this.ws?.readyState === 1) {
      this.ws.send(JSON.stringify({
        type: 'host_start_run',
        room: this.roomCode,
        playerId: this.playerId,
        seed
      }));
      return true;
    }
    if (this.mode === 'local_tabs' && this.bc) {
      const msg = {
        type: 'host_start_run',
        senderId: this.playerId,
        room: this.roomCode,
        hostId: this.playerId,
        seed,
        players: this.roster
      };
      this.bc.postMessage(msg);
      this._emitEvent(msg);
      return true;
    }
    return false;
  }

  notifyHostEndRun() {
    if (this.connected && this.isHost) {
      this.send({ type: 'host_end_run' });
    }
  }

  send(payload, droppable = false) {
    if (!this.connected) return;
    if (this.mode === 'ws' && this.ws?.readyState === 1) {
      // Drop stale high-freq snapshots if browser send buffer backs up > 128 KB
      if (droppable && this.ws.bufferedAmount > 131072) return;
      const msg = {
        ...payload,
        senderId: this.playerId,
        senderName: this.localName,
        senderColorIdx: this.localColorIdx,
        room: this.roomCode
      };
      this.ws.send(JSON.stringify(msg));
    } else if (this.mode === 'local_tabs' && this.bc) {
      const msg = {
        ...payload,
        senderId: this.playerId,
        senderName: this.localName,
        senderColorIdx: this.localColorIdx,
        room: this.roomCode
      };
      this.bc.postMessage(msg);
    }
  }

  _applyServerRoster(msg) {
    this.connected = true;
    this.hostId = msg.hostId;
    this.isHost = msg.hostId === this.playerId;
    this.roster = (msg.players || []).map((p, idx) => ({
      playerId: p.playerId,
      name: p.name || `隊友_${idx + 1}`,
      colorIdx: p.colorIdx ?? (idx % 5),
      ultimateId: p.ultimateId || 'ult_rampage',
      isHost: p.playerId === msg.hostId
    }));
    const me = this.roster.find(p => p.playerId === this.playerId);
    if (me) this.localColorIdx = me.colorIdx;

    this.peers.clear();
    for (const p of this.roster) {
      if (p.playerId !== this.playerId) {
        this.peers.set(p.playerId, p);
      }
    }
    this.onRosterChange?.(Array.from(this.peers.values()), this.isHost, this.roster);
  }

  _handleMessage(msg, onStatus) {
    if (!msg) return;

    if (msg.type === 'server_ping') {
      if (this.ws?.readyState === 1) {
        this.ws.send(JSON.stringify({ type: 'client_pong', t: msg.t }));
      }
      return;
    }

    if (msg.type === 'rtt_pong' && typeof msg.t === 'number') {
      const sample = Math.max(1, Math.round(performance.now() - msg.t));
      this.rttMs = this.rttMs == null ? sample : Math.round(this.rttMs * 0.6 + sample * 0.4);
      return;
    }

    if (msg.type === 'room_error' || msg.type === 'room_full') {
      const reason = msg.reason || '房間無法加入！';
      onStatus?.(`⚠️ ${reason}`);
      this.onError?.(reason);
      this.disconnect();
      return;
    }

    if (msg.type === 'join_accepted' || msg.type === 'room_roster') {
      this._applyServerRoster(msg);
      this._emitEvent(msg);
      return;
    }

    // Authoritative Host Start Run arrives for BOTH Host & Peers on WS!
    if (msg.type === 'host_start_run') {
      if (msg.players) this._applyServerRoster(msg);
      this._emitEvent(msg);
      return;
    }

    if (msg.senderId === this.playerId) return;

    // BroadcastChannel local multi-tab discovery
    if (msg.type === 'peer_hello') {
      if (this.peers.size + 1 < MAX_PLAYERS) {
        if (msg.isHost) {
          this.hostId = msg.senderId;
          this.isHost = false;
        }
        this.peers.set(msg.senderId, {
          playerId: msg.senderId,
          name: msg.name,
          colorIdx: msg.colorIdx ?? ((this.peers.size + 1) % 5),
          isHost: Boolean(msg.isHost)
        });
        this.send({
          type: 'peer_ack',
          name: this.localName,
          isHost: this.isHost,
          colorIdx: this.localColorIdx
        });
        this._rebuildLocalTabRoster();
      }
      return;
    }

    if (msg.type === 'peer_ack') {
      if (!this.peers.has(msg.senderId) && this.peers.size + 1 < MAX_PLAYERS) {
        if (msg.isHost) {
          this.hostId = msg.senderId;
          this.isHost = false;
        }
        this.peers.set(msg.senderId, {
          playerId: msg.senderId,
          name: msg.name,
          colorIdx: msg.colorIdx ?? ((this.peers.size + 1) % 5),
          isHost: Boolean(msg.isHost)
        });
        this._rebuildLocalTabRoster();
      }
      return;
    }

    if (msg.type === 'peer_leave') {
      this.peers.delete(msg.senderId);
      if (this.hostId === msg.senderId && this.peers.size === 0) {
        this.isHost = true;
        this.hostId = this.playerId;
      }
      this._rebuildLocalTabRoster();
      this._emitEvent({ type: 'room_roster', hostId: this.hostId, players: this.roster });
      return;
    }

    this._emitEvent(msg);
  }
}
