/**
 * Zero-dependency Node.js Static File Server + RFC6455 WebSocket Server
 * Hỗ trợ nhiều phòng (tối đa 35 người/phòng) cho Pummel Party 3D Board Game (10–20 phút).
 */
const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const os = require("os");

const PORT = Number(process.env.PORT) || 3000;
const MAX_PLAYERS = 35;
const ROOT_DIR = __dirname;
const WS_GUID = "258EAFA5-E914-47DA-95CA-C5AB0DC85B11";

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
  ".md": "text/markdown; charset=utf-8"
};

const PLAYER_COLORS = [
  "#ef4444", "#3b82f6", "#eab308", "#22c55e", "#a855f7",
  "#ec4899", "#06b6d4", "#f97316", "#14b8a6", "#6366f1"
];

// Multi-room registry: roomCode -> room object
const rooms = new Map();
let nextIdCounter = 1;

function getOrCreateRoom(rawCode) {
  const code = String(rawCode || "DEFAULT").trim().toUpperCase().slice(0, 12) || "DEFAULT";
  if (!rooms.has(code)) {
    rooms.set(code, {
      code,
      phase: "lobby", // "lobby" | "board" | "minigame" | "ended"
      round: 0,
      maxRounds: 6,
      durationMin: 15,
      questionIndex: 0,
      players: new Map()
    });
  }
  return rooms.get(code);
}

function getLocalIPv4() {
  const nets = os.networkInterfaces();
  const addresses = [];
  for (const name of Object.keys(nets)) {
    for (const net of nets[name] || []) {
      if (net.family === "IPv4" && !net.internal) {
        addresses.push(net.address);
      }
    }
  }
  return addresses;
}

// ==================== RFC6455 WEBSOCKET HELPERS ====================
function encodeWsFrame(payloadText, opcode = 0x1) {
  const payload = Buffer.from(payloadText, "utf8");
  const len = payload.length;
  let header;

  if (len < 126) {
    header = Buffer.alloc(2);
    header[0] = 0x80 | opcode;
    header[1] = len;
  } else if (len < 65536) {
    header = Buffer.alloc(4);
    header[0] = 0x80 | opcode;
    header[1] = 126;
    header.writeUInt16BE(len, 2);
  } else {
    header = Buffer.alloc(10);
    header[0] = 0x80 | opcode;
    header[1] = 127;
    header.writeBigUInt64BE(BigInt(len), 2);
  }
  return Buffer.concat([header, payload]);
}

function sendWsJson(socket, obj) {
  if (!socket || socket.destroyed || !socket.writable) return;
  try {
    socket.write(encodeWsFrame(JSON.stringify(obj), 0x1));
  } catch {
    // Ignore write errors on closing sockets
  }
}

function broadcastRoom(room, obj, excludePlayerId = null) {
  const frame = encodeWsFrame(JSON.stringify(obj), 0x1);
  for (const [pid, player] of room.players.entries()) {
    if (excludePlayerId && pid === excludePlayerId) continue;
    if (player.ws && !player.ws.destroyed && player.ws.writable) {
      try {
        player.ws.write(frame);
      } catch {
        // Ignore broken pipe
      }
    }
  }
}

function serializePlayer(p) {
  return {
    id: p.id,
    name: p.name,
    color: p.color,
    isHost: p.isHost,
    x: p.x,
    y: p.y,
    z: p.z,
    ry: p.ry,
    alive: p.alive,
    trophies: p.trophies,
    score: p.score,
    tile: p.tile,
    items: p.items,
    shielded: p.shielded
  };
}

function serializePlayers(room) {
  const list = [];
  for (const p of room.players.values()) {
    list.push(serializePlayer(p));
  }
  return list;
}

function decodeWsFrames(buffer) {
  const frames = [];
  let offset = 0;

  while (offset + 2 <= buffer.length) {
    const byte1 = buffer[offset];
    const byte2 = buffer[offset + 1];
    const opcode = byte1 & 0x0f;
    const masked = (byte2 & 0x80) !== 0;
    let payloadLen = byte2 & 0x7f;
    let cursor = offset + 2;

    if (payloadLen === 126) {
      if (cursor + 2 > buffer.length) break;
      payloadLen = buffer.readUInt16BE(cursor);
      cursor += 2;
    } else if (payloadLen === 127) {
      if (cursor + 8 > buffer.length) break;
      payloadLen = Number(buffer.readBigUInt64BE(cursor));
      cursor += 8;
    }

    const maskLen = masked ? 4 : 0;
    if (cursor + maskLen + payloadLen > buffer.length) break;

    let maskKey = null;
    if (masked) {
      maskKey = buffer.subarray(cursor, cursor + 4);
      cursor += 4;
    }

    const payload = Buffer.alloc(payloadLen);
    for (let i = 0; i < payloadLen; i++) {
      payload[i] = masked ? buffer[cursor + i] ^ maskKey[i % 4] : buffer[cursor + i];
    }

    frames.push({ opcode, payload });
    offset = cursor + payloadLen;
  }

  return { frames, remaining: buffer.subarray(offset) };
}

function handleClientMessage(socket, clientState, msg) {
  if (!msg || typeof msg.type !== "string") return;

  if (msg.type === "ping") {
    sendWsJson(socket, { type: "pong", t: msg.t || Date.now() });
    return;
  }

  if (msg.type === "join") {
    if (clientState.playerId) return;
    const room = getOrCreateRoom(msg.roomCode);
    if (room.players.size >= MAX_PLAYERS) {
      sendWsJson(socket, { type: "error", message: `Phòng ${room.code} đã đủ 35 người chơi!` });
      return;
    }

    const id = "p" + nextIdCounter++;
    const cleanName = String(msg.name || `Sinh viên ${nextIdCounter - 1}`).trim().slice(0, 20) || `Player ${id}`;
    const isHost = room.players.size === 0;
    const color = PLAYER_COLORS[(nextIdCounter - 2) % PLAYER_COLORS.length];

    const angle = (room.players.size / MAX_PLAYERS) * Math.PI * 2;
    const radius = 3 + (room.players.size % 3) * 1.5;

    const player = {
      id,
      name: cleanName,
      color,
      isHost,
      x: Math.cos(angle) * radius,
      y: 1.5,
      z: Math.sin(angle) * radius,
      ry: 0,
      alive: true,
      trophies: 0,
      score: 0,
      tile: 0,
      items: [],
      shielded: false,
      ws: socket
    };

    room.players.set(id, player);
    clientState.playerId = id;
    clientState.roomCode = room.code;

    sendWsJson(socket, {
      type: "welcome",
      playerId: id,
      roomCode: room.code,
      isHost,
      phase: room.phase,
      round: room.round,
      maxRounds: room.maxRounds,
      durationMin: room.durationMin,
      questionIndex: room.questionIndex,
      players: serializePlayers(room)
    });

    broadcastRoom(room, { type: "player_join", player: serializePlayer(player) }, id);
    return;
  }

  const room = rooms.get(clientState.roomCode);
  if (!room) return;
  const p = room.players.get(clientState.playerId);
  if (!p) return;

  switch (msg.type) {
    case "start": {
      if (!p.isHost) return;
      const dur = [10, 15, 20].includes(Number(msg.durationMin)) ? Number(msg.durationMin) : 15;
      room.durationMin = dur;
      room.maxRounds = dur === 10 ? 4 : dur === 20 ? 8 : 6;
      room.round = 1;
      room.phase = "board";
      room.questionIndex = 0;

      for (const pl of room.players.values()) {
        pl.alive = true;
        pl.trophies = 0;
        pl.score = 0;
        pl.tile = 0;
        pl.items = [];
        pl.shielded = false;
      }

      broadcastRoom(room, {
        type: "game_start",
        phase: room.phase,
        round: room.round,
        maxRounds: room.maxRounds,
        durationMin: room.durationMin,
        questionIndex: room.questionIndex,
        players: serializePlayers(room)
      });
      break;
    }

    case "phase_sync": {
      if (!p.isHost) return;
      if (typeof msg.phase === "string") room.phase = msg.phase;
      if (typeof msg.round === "number") room.round = msg.round;
      if (typeof msg.questionIndex === "number") room.questionIndex = msg.questionIndex;
      broadcastRoom(room, {
        type: "phase_sync",
        phase: room.phase,
        round: room.round,
        maxRounds: room.maxRounds,
        questionIndex: room.questionIndex,
        subEvent: msg.subEvent || null
      });
      break;
    }

    case "dice_roll": {
      if (typeof msg.tile === "number") p.tile = msg.tile;
      if (typeof msg.trophies === "number") p.trophies = msg.trophies;
      if (typeof msg.score === "number") p.score = msg.score;
      if (Array.isArray(msg.items)) p.items = msg.items.slice(0, 2);
      if (typeof msg.shielded === "boolean") p.shielded = msg.shielded;

      broadcastRoom(
        room,
        {
          type: "player_dice_roll",
          id: p.id,
          roll: Number(msg.roll) || 1,
          tile: p.tile,
          trophies: p.trophies,
          score: p.score,
          items: p.items,
          shielded: p.shielded
        },
        p.id
      );
      break;
    }

    case "use_item": {
      if (Array.isArray(msg.items)) p.items = msg.items.slice(0, 2);
      if (typeof msg.shielded === "boolean") p.shielded = msg.shielded;
      if (typeof msg.score === "number") p.score = msg.score;
      broadcastRoom(
        room,
        {
          type: "player_use_item",
          id: p.id,
          itemId: msg.itemId || null,
          targetId: msg.targetId || null,
          items: p.items,
          shielded: p.shielded,
          score: p.score
        },
        p.id
      );
      break;
    }

    case "move": {
      if (typeof msg.x === "number") p.x = msg.x;
      if (typeof msg.y === "number") p.y = msg.y;
      if (typeof msg.z === "number") p.z = msg.z;
      if (typeof msg.ry === "number") p.ry = msg.ry;
      if (typeof msg.alive === "boolean") p.alive = msg.alive;

      broadcastRoom(
        room,
        {
          type: "player_move",
          id: p.id,
          x: p.x,
          y: p.y,
          z: p.z,
          ry: p.ry,
          alive: p.alive
        },
        p.id
      );
      break;
    }

    case "bump": {
      broadcastRoom(
        room,
        {
          type: "player_bump",
          fromId: p.id,
          targetId: msg.targetId || null,
          vx: Number(msg.vx) || 0,
          vy: Number(msg.vy) || 0,
          vz: Number(msg.vz) || 0
        },
        p.id
      );
      break;
    }

    case "minigame_score": {
      if (typeof msg.score === "number") p.score = msg.score;
      if (typeof msg.trophies === "number") p.trophies = msg.trophies;
      p.alive = true; // Non-elimination mode: all players stay active
      broadcastRoom(
        room,
        {
          type: "player_score",
          id: p.id,
          score: p.score,
          trophies: p.trophies,
          alive: true
        },
        p.id
      );
      break;
    }

    case "score_sync": {
      if (typeof msg.score === "number") p.score = msg.score;
      if (typeof msg.trophies === "number") p.trophies = msg.trophies;
      p.alive = true;
      broadcastRoom(
        room,
        {
          type: "score_sync",
          id: p.id,
          score: p.score,
          trophies: p.trophies,
          alive: true
        },
        p.id
      );
      break;
    }

    case "shoot": {
      broadcastRoom(
        room,
        {
          type: "player_shoot",
          id: p.id,
          x: Number(msg.x) || p.x,
          y: Number(msg.y) || p.y,
          z: Number(msg.z) || p.z,
          dx: Number(msg.dx) || 0,
          dz: Number(msg.dz) || 1
        },
        p.id
      );
      break;
    }

    case "runner_lane": {
      broadcastRoom(
        room,
        {
          type: "player_runner_lane",
          id: p.id,
          lane: Number(msg.lane) || 0,
          y: Number(msg.y) || 0
        },
        p.id
      );
      break;
    }

    case "end_game": {
      if (!p.isHost) return;
      room.phase = "ended";
      broadcastRoom(room, {
        type: "game_end",
        phase: room.phase,
        players: serializePlayers(room)
      });
      break;
    }

    case "restart": {
      if (!p.isHost) return;
      room.phase = "lobby";
      room.round = 0;
      room.questionIndex = 0;
      for (const pl of room.players.values()) {
        pl.alive = true;
        pl.trophies = 0;
        pl.score = 0;
        pl.tile = 0;
        pl.items = [];
        pl.shielded = false;
      }
      broadcastRoom(room, {
        type: "room_reset",
        phase: room.phase,
        players: serializePlayers(room)
      });
      break;
    }
  }
}

function removePlayer(roomCode, playerId) {
  if (!roomCode || !playerId) return;
  const room = rooms.get(roomCode);
  if (!room || !room.players.has(playerId)) return;

  const wasHost = room.players.get(playerId).isHost;
  room.players.delete(playerId);

  let newHostId = null;
  if (wasHost && room.players.size > 0) {
    const first = room.players.values().next().value;
    first.isHost = true;
    newHostId = first.id;
  }

  broadcastRoom(room, {
    type: "player_leave",
    id: playerId,
    newHostId
  });

  if (room.players.size === 0) {
    rooms.delete(roomCode);
  }
}

// ==================== HTTP STATIC SERVER ====================
const server = http.createServer((req, res) => {
  const reqUrl = (req.url || "/").split("?")[0];

  if (reqUrl === "/health") {
    let totalPlayers = 0;
    for (const r of rooms.values()) totalPlayers += r.players.size;
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(
      JSON.stringify({
        ok: true,
        rooms: rooms.size,
        players: totalPlayers,
        maxPlayersPerRoom: MAX_PLAYERS
      })
    );
    return;
  }

  const filePath = reqUrl === "/" ? "/index.html" : reqUrl;
  const safePath = path.normalize(filePath).replace(/^(\.\.[/\\])+/, "");
  const fullPath = path.join(ROOT_DIR, safePath);

  if (!fullPath.startsWith(ROOT_DIR)) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("403 Forbidden");
    return;
  }

  fs.stat(fullPath, (err, stats) => {
    if (err || !stats.isFile()) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("404 Not Found");
      return;
    }

    const ext = path.extname(fullPath).toLowerCase();
    const contentType = MIME_TYPES[ext] || "application/octet-stream";
    res.writeHead(200, { "Content-Type": contentType });
    fs.createReadStream(fullPath).pipe(res);
  });
});

// ==================== WEBSOCKET UPGRADE & HEARTBEAT ====================
const wsClients = new Set();

server.on("upgrade", (req, socket) => {
  const upgradeHeader = String(req.headers["upgrade"] || "").toLowerCase();
  const key = req.headers["sec-websocket-key"];
  if (upgradeHeader !== "websocket" || !key) {
    socket.destroy();
    return;
  }

  socket.setNoDelay(true);
  socket.setKeepAlive(true, 25000);

  const acceptKey = crypto
    .createHash("sha1")
    .update(key + WS_GUID)
    .digest("base64");

  const headers = [
    "HTTP/1.1 101 Switching Protocols",
    "Upgrade: websocket",
    "Connection: Upgrade",
    `Sec-WebSocket-Accept: ${acceptKey}`,
    "\r\n"
  ];
  socket.write(headers.join("\r\n"));

  const clientState = { playerId: null, roomCode: null, buffer: Buffer.alloc(0), isAlive: true, socket };
  wsClients.add(clientState);

  socket.on("data", (chunk) => {
    clientState.isAlive = true;
    clientState.buffer = Buffer.concat([clientState.buffer, chunk]);
    const { frames, remaining } = decodeWsFrames(clientState.buffer);
    clientState.buffer = remaining;

    for (const frame of frames) {
      if (frame.opcode === 0x8) {
        socket.end();
        return;
      }
      if (frame.opcode === 0x9) {
        socket.write(encodeWsFrame(frame.payload.toString("utf8"), 0xA));
        continue;
      }
      if (frame.opcode === 0xA) {
        clientState.isAlive = true;
        continue;
      }
      if (frame.opcode === 0x1) {
        try {
          const msg = JSON.parse(frame.payload.toString("utf8"));
          handleClientMessage(socket, clientState, msg);
        } catch {
          // Ignore malformed JSON
        }
      }
    }
  });

  const cleanup = () => {
    wsClients.delete(clientState);
    removePlayer(clientState.roomCode, clientState.playerId);
  };

  socket.on("close", cleanup);
  socket.on("error", cleanup);
});

const heartbeatTimer = setInterval(() => {
  for (const clientState of wsClients) {
    const sock = clientState.socket;
    if (!sock || sock.destroyed || !sock.writable) {
      wsClients.delete(clientState);
      removePlayer(clientState.roomCode, clientState.playerId);
      continue;
    }
    if (!clientState.isAlive) {
      sock.destroy();
      wsClients.delete(clientState);
      removePlayer(clientState.roomCode, clientState.playerId);
      continue;
    }
    clientState.isAlive = false;
    try {
      sock.write(encodeWsFrame("hb", 0x9));
    } catch {
      sock.destroy();
    }
  }
}, 25000);
heartbeatTimer.unref();

server.listen(PORT, "0.0.0.0", () => {
  const ips = getLocalIPv4();
  console.log("====================================================");
  console.log(" PUMMEL PARTY 3D ĐỔI MỚI - SERVER ĐA PHÒNG (35/PHÒNG)");
  console.log("====================================================");
  console.log(` Local:   http://localhost:${PORT}`);
  if (ips.length > 0) {
    for (const ip of ips) {
      console.log(` LAN IP:  http://${ip}:${PORT}`);
    }
  }
  console.log("====================================================");
});
