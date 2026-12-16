(function (global) {
  'use strict';

  var PEER_PREFIX = 'doimoi-pummel-';

  function generateRoomCode() {
    var chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    var code = 'DM';
    for (var i = 0; i < 4; i++) {
      code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
  }

  function getQueryParam(name) {
    try {
      var params = new URLSearchParams(global.location.search || '');
      return params.get(name) || '';
    } catch (e) {
      return '';
    }
  }

  function getWsUrl() {
    var custom = getQueryParam('server');
    if (custom) return custom;
    if (global.location.protocol === 'file:' || !global.location.host) return null;
    var host = global.location.hostname || '';
    var isStaticHost =
      host.indexOf('github.io') !== -1 ||
      host.indexOf('pages.dev') !== -1 ||
      host.indexOf('netlify.app') !== -1 ||
      host.indexOf('vercel.app') !== -1;
    if (isStaticHost) return null;
    var proto = global.location.protocol === 'https:' ? 'wss:' : 'ws:';
    return proto + '//' + global.location.host;
  }

  var GameNet = {
    mode: 'offline', // 'offline' | 'ws' | 'peer'
    isHost: false,
    roomCode: '',
    localId: 'local',
    localName: 'Bạn',
    roster: [],
    ws: null,
    wsPingTimer: null,
    peer: null,
    connections: [],
    hostConn: null,
    callbacks: {},

    getInitialRoomCode: function () {
      return getQueryParam('room').toUpperCase().trim();
    },

    getInviteUrl: function () {
      var base = global.location.origin + global.location.pathname;
      if (global.location.protocol === 'file:') {
        return '?room=' + this.roomCode;
      }
      return base + '?room=' + encodeURIComponent(this.roomCode);
    },

    hostRoom: function (playerName, callbacks) {
      this.disconnect();
      this.isHost = true;
      this.localName = playerName || 'Host';
      this.roomCode = generateRoomCode();
      this.callbacks = callbacks || {};
      this.roster = [{ id: 'host', name: this.localName, isHost: true }];
      this.localId = 'host';

      var wsUrl = getWsUrl();
      if (wsUrl) {
        this._connectWs(wsUrl, true);
      } else {
        this._hostPeer();
      }
      return this.roomCode;
    },

    joinRoom: function (roomCode, playerName, callbacks) {
      this.disconnect();
      this.isHost = false;
      this.localName = playerName || 'Người chơi';
      this.roomCode = (roomCode || '').toUpperCase().trim();
      this.callbacks = callbacks || {};
      this.roster = [];

      if (!this.roomCode) {
        if (this.callbacks.onError) this.callbacks.onError('Vui lòng nhập mã phòng!');
        return;
      }

      var wsUrl = getWsUrl();
      if (wsUrl) {
        this._connectWs(wsUrl, false);
      } else {
        this._joinPeer();
      }
    },

    _connectWs: function (wsUrl, asHost) {
      var self = this;
      var settled = false;
      try {
        this.ws = new WebSocket(wsUrl);
      } catch (e) {
        if (asHost) this._hostPeer();
        else this._joinPeer();
        return;
      }

      var fallbackTimer = setTimeout(function () {
        if (!settled) {
          settled = true;
          try { self.ws.close(); } catch (err) {}
          if (asHost) self._hostPeer();
          else self._joinPeer();
        }
      }, 2500);

      this.ws.onopen = function () {
        settled = true;
        clearTimeout(fallbackTimer);
        self.mode = 'ws';
        self.ws.send(JSON.stringify({
          type: 'join',
          name: self.localName,
          roomCode: self.roomCode,
          isHost: asHost
        }));

        self.wsPingTimer = setInterval(function () {
          if (self.ws && self.ws.readyState === WebSocket.OPEN) {
            self.ws.send(JSON.stringify({ type: 'ping' }));
          }
        }, 20000);

        if (self.callbacks.onConnected) {
          self.callbacks.onConnected({ mode: 'ws', roomCode: self.roomCode, isHost: asHost });
        }
        if (self.callbacks.onRosterChange) {
          self.callbacks.onRosterChange(self.roster);
        }
      };

      this.ws.onmessage = function (ev) {
        try {
          var msg = JSON.parse(ev.data);
          if (msg.type === 'pong') return;
          if (msg.type === 'roster' && Array.isArray(msg.players)) {
            self.roster = msg.players;
            if (self.callbacks.onRosterChange) self.callbacks.onRosterChange(self.roster);
          } else if (self.callbacks.onMessage) {
            self.callbacks.onMessage(msg);
          }
        } catch (e) {}
      };

      this.ws.onerror = function () {
        if (!settled) {
          settled = true;
          clearTimeout(fallbackTimer);
          if (asHost) self._hostPeer();
          else self._joinPeer();
        }
      };
    },

    _hostPeer: function () {
      var self = this;
      if (typeof global.Peer !== 'function') {
        if (this.callbacks.onError) {
          this.callbacks.onError('Chế độ Online PeerJS chưa sẵn sàng. Bạn có thể chơi Solo + 34 Bot!');
        }
        return;
      }

      this.mode = 'peer';
      this.peer = new global.Peer(PEER_PREFIX + this.roomCode);

      this.peer.on('open', function (id) {
        self.localId = id;
        if (self.callbacks.onConnected) {
          self.callbacks.onConnected({ mode: 'peer', roomCode: self.roomCode, isHost: true });
        }
        if (self.callbacks.onRosterChange) {
          self.callbacks.onRosterChange(self.roster);
        }
      });

      this.peer.on('connection', function (conn) {
        self.connections.push(conn);
        conn.on('data', function (data) {
          if (!data || typeof data !== 'object') return;
          if (data.type === 'join') {
            var entry = { id: conn.peer, name: data.name || 'Người chơi', isHost: false };
            self.roster = self.roster.filter(function (p) { return p.id !== conn.peer; });
            if (self.roster.length < 35) {
              self.roster.push(entry);
            }
            self.broadcast({ type: 'roster', players: self.roster });
            if (self.callbacks.onRosterChange) self.callbacks.onRosterChange(self.roster);
          } else if (self.callbacks.onMessage) {
            self.callbacks.onMessage(data, conn.peer);
          }
        });
        conn.on('close', function () {
          self.connections = self.connections.filter(function (c) { return c !== conn; });
          self.roster = self.roster.filter(function (p) { return p.id !== conn.peer; });
          self.broadcast({ type: 'roster', players: self.roster });
          if (self.callbacks.onRosterChange) self.callbacks.onRosterChange(self.roster);
        });
      });

      this.peer.on('error', function (err) {
        if (self.callbacks.onError) {
          self.callbacks.onError('Lỗi PeerJS: ' + (err && err.message ? err.message : 'Không thể tạo phòng'));
        }
      });
    },

    _joinPeer: function () {
      var self = this;
      if (typeof global.Peer !== 'function') {
        if (this.callbacks.onError) {
          this.callbacks.onError('Chế độ Online PeerJS chưa sẵn sàng.');
        }
        return;
      }

      this.mode = 'peer';
      this.peer = new global.Peer();

      this.peer.on('open', function (id) {
        self.localId = id;
        var conn = self.peer.connect(PEER_PREFIX + self.roomCode, { reliable: true });
        self.hostConn = conn;

        conn.on('open', function () {
          conn.send({ type: 'join', name: self.localName });
          if (self.callbacks.onConnected) {
            self.callbacks.onConnected({ mode: 'peer', roomCode: self.roomCode, isHost: false });
          }
        });

        conn.on('data', function (data) {
          if (!data || typeof data !== 'object') return;
          if (data.type === 'roster' && Array.isArray(data.players)) {
            self.roster = data.players;
            if (self.callbacks.onRosterChange) self.callbacks.onRosterChange(self.roster);
          } else if (self.callbacks.onMessage) {
            self.callbacks.onMessage(data);
          }
        });

        conn.on('close', function () {
          if (self.callbacks.onError) self.callbacks.onError('Mất kết nối tới Host.');
        });
      });

      this.peer.on('error', function () {
        if (self.callbacks.onError) {
          self.callbacks.onError('Không tìm thấy phòng "' + self.roomCode + '". Kiểm tra lại mã phòng!');
        }
      });
    },

    broadcast: function (msg) {
      if (this.mode === 'ws' && this.ws && this.ws.readyState === WebSocket.OPEN) {
        this.ws.send(JSON.stringify(msg));
      } else if (this.mode === 'peer' && this.isHost) {
        for (var i = 0; i < this.connections.length; i++) {
          var c = this.connections[i];
          if (c && c.open) {
            try { c.send(msg); } catch (e) {}
          }
        }
      }
    },

    send: function (msg) {
      if (this.mode === 'ws' && this.ws && this.ws.readyState === WebSocket.OPEN) {
        this.ws.send(JSON.stringify(msg));
      } else if (this.mode === 'peer') {
        if (this.isHost) {
          this.broadcast(msg);
        } else if (this.hostConn && this.hostConn.open) {
          try { this.hostConn.send(msg); } catch (e) {}
        }
      }
    },

    disconnect: function () {
      if (this.wsPingTimer !== null) {
        clearInterval(this.wsPingTimer);
        this.wsPingTimer = null;
      }
      if (this.ws) {
        try { this.ws.close(); } catch (e) {}
        this.ws = null;
      }
      if (this.peer) {
        try { this.peer.destroy(); } catch (e) {}
        this.peer = null;
      }
      this.connections = [];
      this.hostConn = null;
      this.mode = 'offline';
    }
  };

  global.GameNet = GameNet;
})(window);
