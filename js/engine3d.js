(function (global) {
  'use strict';

  var PLATFORM_CONFIG = [
    { id: 0, label: 'A', color: 0xef4444, x: -8.5, z: -8.5 },
    { id: 1, label: 'B', color: 0x3b82f6, x: 8.5, z: -8.5 },
    { id: 2, label: 'C', color: 0xeab308, x: -8.5, z: 8.5 },
    { id: 3, label: 'D', color: 0x22c55e, x: 8.5, z: 8.5 }
  ];

  var TILE_COLORS = {
    trophy: 0xf5b82e,
    item: 0xa855f7,
    trap: 0xef4444,
    boost: 0x06b6d4,
    quiz: 0x3b82f6
  };

  var TILE_ICONS = {
    trophy: '🏆',
    item: '🎁',
    trap: '⚠️',
    boost: '🚀',
    quiz: '❓'
  };

  var BOARD_RADIUS = 24;
  var PLATFORM_HALF = 4.2; // 8.4 x 8.4
  var HUB_RADIUS = 5.2;
  var GRAVITY = -30;
  var JUMP_VELOCITY = 12.8;
  var MOVE_SPEED = 10.5;
  var VOID_Y = -12;

  var BOT_NAMES = [
    'Minh Anh', 'Gia Bảo', 'Khánh Linh', 'Tuấn Kiệt', 'Ngọc Hân',
    'Đức Anh', 'Thảo Vy', 'Hoàng Nam', 'Phương Nhi', 'Quốc Bảo',
    'Thanh Trúc', 'Hữu Phước', 'Yến Nhi', 'Anh Khoa', 'Mỹ Duyên',
    'Nhật Minh', 'Bảo Ngọc', 'Trung Hiếu', 'Tường Vi', 'Văn Hùng',
    'Kiều Trang', 'Công Thành', 'Diệu Linh', 'Phúc Thịnh', 'Hà My',
    'Trọng Nghĩa', 'Lan Anh', 'Xuân Trường', 'Quỳnh Như', 'Đình Phong',
    'Mai Phương', 'Hải Đăng', 'Kim Ngân', 'Thiên Ân'
  ];

  var PLAYER_COLORS = [
    0xf43f5e, 0x3b82f6, 0x10b981, 0xf59e0b, 0x8b5cf6,
    0x06b6d4, 0xec4899, 0x84cc16, 0xf97316, 0x6366f1
  ];

  function createTextSprite(text, bgColor, textColor, fontSize, width, height) {
    var canvas = document.createElement('canvas');
    canvas.width = width || 256;
    canvas.height = height || 64;
    var ctx = canvas.getContext('2d');

    if (bgColor) {
      ctx.fillStyle = bgColor;
      ctx.beginPath();
      var r = 14;
      ctx.moveTo(r, 0);
      ctx.lineTo(canvas.width - r, 0);
      ctx.quadraticCurveTo(canvas.width, 0, canvas.width, r);
      ctx.lineTo(canvas.width, canvas.height - r);
      ctx.quadraticCurveTo(canvas.width, canvas.height, canvas.width - r, canvas.height);
      ctx.lineTo(r, canvas.height);
      ctx.quadraticCurveTo(0, canvas.height, 0, canvas.height - r);
      ctx.lineTo(0, r);
      ctx.quadraticCurveTo(0, 0, r, 0);
      ctx.closePath();
      ctx.fill();
    }

    ctx.font = '700 ' + (fontSize || 30) + 'px "Be Vietnam Pro", Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = textColor || '#ffffff';
    ctx.fillText(text, canvas.width / 2, canvas.height / 2 + 1);

    var texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    var mat = new THREE.SpriteMaterial({ map: texture, transparent: true, depthTest: false });
    return new THREE.Sprite(mat);
  }

  function getTilePosition(tileIndex) {
    var idx = ((tileIndex % 30) + 30) % 30;
    var angle = (idx / 30) * Math.PI * 2 - Math.PI / 2;
    return {
      x: Math.cos(angle) * BOARD_RADIUS,
      z: Math.sin(angle) * BOARD_RADIUS
    };
  }

  function Engine3D(canvas, callbacks) {
    this.canvas = canvas;
    this.callbacks = callbacks || {};
    this.targetFps = 'auto';
    this.cameraMode = 'board'; // 'board' | 'minigame'
    this.running = false;
    this.rafId = null;

    this.lastTime = performance.now();
    this.fpsAccumTime = 0;
    this.fpsFrames = 0;
    this.lastRenderTime = performance.now();

    this.players = [];
    this.localPlayer = null;
    this.platforms = [];
    this.boardTiles = [];
    this.stars = [];
    this.bombs = [];
    this.safeRingMesh = null;
    this.safeRingRadius = 999;
    this.particles = [];
    this.clouds = [];

    this.input = {
      up: false,
      down: false,
      left: false,
      right: false,
      autoTargetPlatform: null
    };

    this.roundState = 'board'; // 'board' | 'quiz' | 'reveal' | 'starrush'
    this.currentCorrectIndex = -1;
    this.revealTimer = 0;

    this._initScene();
    this._buildArena();
    this._buildBoardRing();
    this._bindResize();
  }

  Engine3D.prototype._initScene = function () {
    var THREE = global.THREE;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0b1630);
    this.scene.fog = new THREE.FogExp2(0x0b1630, 0.0085);

    var w = this.canvas.clientWidth || global.innerWidth;
    var h = this.canvas.clientHeight || global.innerHeight;

    this.camera = new THREE.PerspectiveCamera(50, w / h, 0.1, 240);
    this.camera.position.set(0, 34, 38);
    this.camera.lookAt(0, 0, 2);

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setSize(w, h, false);
    this.renderer.setPixelRatio(Math.min(global.devicePixelRatio || 1, 1.5));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    var hemi = new THREE.HemisphereLight(0xdbeafe, 0x1e293b, 0.9);
    this.scene.add(hemi);

    var dirLight = new THREE.DirectionalLight(0xfffbeb, 1.25);
    dirLight.position.set(22, 38, 20);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 2048;
    dirLight.shadow.mapSize.height = 2048;
    dirLight.shadow.camera.near = 5;
    dirLight.shadow.camera.far = 110;
    var d = 34;
    dirLight.shadow.camera.left = -d;
    dirLight.shadow.camera.right = d;
    dirLight.shadow.camera.top = d;
    dirLight.shadow.camera.bottom = -d;
    this.scene.add(dirLight);

    var rimLight = new THREE.DirectionalLight(0x38bdf8, 0.45);
    rimLight.position.set(-24, 14, -22);
    this.scene.add(rimLight);
  };

  Engine3D.prototype._buildArena = function () {
    var THREE = global.THREE;

    // Central Safe Hub
    var hubGeo = new THREE.CylinderGeometry(HUB_RADIUS, HUB_RADIUS * 0.92, 1.6, 16);
    var hubMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.55, metalness: 0.15 });
    var hub = new THREE.Mesh(hubGeo, hubMat);
    hub.position.set(0, -0.8, 0);
    hub.receiveShadow = true;
    this.scene.add(hub);

    var ringGeo = new THREE.TorusGeometry(HUB_RADIUS - 0.15, 0.14, 10, 32);
    var ringMat = new THREE.MeshStandardMaterial({ color: 0xf5b82e, roughness: 0.3, metalness: 0.7 });
    var ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.02;
    this.scene.add(ring);

    // 4 Answer Platforms
    for (var i = 0; i < PLATFORM_CONFIG.length; i++) {
      var cfg = PLATFORM_CONFIG[i];
      var group = new THREE.Group();
      group.position.set(cfg.x, 0, cfg.z);

      var baseGeo = new THREE.BoxGeometry(PLATFORM_HALF * 2, 1.4, PLATFORM_HALF * 2);
      var baseMat = new THREE.MeshStandardMaterial({ color: cfg.color, roughness: 0.42, metalness: 0.12 });
      var baseMesh = new THREE.Mesh(baseGeo, baseMat);
      baseMesh.position.y = -0.7;
      baseMesh.receiveShadow = true;
      baseMesh.castShadow = true;
      group.add(baseMesh);

      var padGeo = new THREE.BoxGeometry(PLATFORM_HALF * 1.72, 0.1, PLATFORM_HALF * 1.72);
      var padMat = new THREE.MeshStandardMaterial({ color: 0xffffff, transparent: true, opacity: 0.18 });
      var padMesh = new THREE.Mesh(padGeo, padMat);
      padMesh.position.y = 0.05;
      group.add(padMesh);

      var labelSprite = createTextSprite(cfg.label, 'rgba(15,23,42,0.85)', '#ffffff', 58, 128, 128);
      labelSprite.scale.set(2.4, 2.4, 1);
      labelSprite.position.set(0, 3.2, 0);
      group.add(labelSprite);

      var bridgeGeo = new THREE.BoxGeometry(3.0, 0.5, 5.2);
      var bridgeMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.6 });
      var bridge = new THREE.Mesh(bridgeGeo, bridgeMat);
      bridge.position.set(cfg.x * 0.46, -0.32, cfg.z * 0.46);
      bridge.lookAt(cfg.x, -0.32, cfg.z);
      bridge.receiveShadow = true;
      this.scene.add(bridge);

      this.scene.add(group);
      this.platforms.push({
        id: cfg.id,
        label: cfg.label,
        x: cfg.x,
        z: cfg.z,
        group: group,
        dropped: false,
        dropVel: 0
      });
    }

    // Decorative clouds
    var cloudGeo = new THREE.SphereGeometry(2.4, 10, 8);
    var cloudMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.2, roughness: 1 });
    for (var c = 0; c < 14; c++) {
      var cloud = new THREE.Mesh(cloudGeo, cloudMat);
      var angle = (c / 14) * Math.PI * 2;
      var dist = 34 + (c % 3) * 8;
      cloud.position.set(Math.cos(angle) * dist, -5 + (c % 4) * 3.5, Math.sin(angle) * dist);
      cloud.scale.set(1.8 + (c % 2) * 0.8, 0.55, 1.2);
      this.scene.add(cloud);
      this.clouds.push({ mesh: cloud, angle: angle, dist: dist, speed: 0.015 + (c % 3) * 0.008 });
    }
  };

  Engine3D.prototype._buildBoardRing = function () {
    var THREE = global.THREE;
    var dataTiles = (global.BR_QUESTIONS && Array.isArray(global.BR_QUESTIONS.boardTiles))
      ? global.BR_QUESTIONS.boardTiles
      : null;

    // Glowing board track ring underneath
    var trackGeo = new THREE.TorusGeometry(BOARD_RADIUS, 0.25, 8, 60);
    var trackMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.35 });
    var track = new THREE.Mesh(trackGeo, trackMat);
    track.rotation.x = Math.PI / 2;
    track.position.y = -0.35;
    this.scene.add(track);

    var defaultTypes = ['quiz', 'item', 'boost', 'trap', 'trophy'];

    for (var i = 0; i < 30; i++) {
      var pos = getTilePosition(i);
      var type = (dataTiles && dataTiles[i] && dataTiles[i].type)
        ? dataTiles[i].type
        : defaultTypes[i % defaultTypes.length];

      var tileGeo = new THREE.CylinderGeometry(1.75, 1.9, 0.7, 8);
      var tileMat = new THREE.MeshStandardMaterial({
        color: TILE_COLORS[type] || 0x3b82f6,
        roughness: 0.38,
        metalness: 0.15
      });
      var tileMesh = new THREE.Mesh(tileGeo, tileMat);
      tileMesh.position.set(pos.x, -0.35, pos.z);
      tileMesh.receiveShadow = true;
      tileMesh.castShadow = true;
      this.scene.add(tileMesh);

      var iconSprite = createTextSprite(TILE_ICONS[type] || '❓', null, '#ffffff', 44, 96, 96);
      iconSprite.scale.set(1.5, 1.5, 1);
      iconSprite.position.set(pos.x, 1.1, pos.z);
      this.scene.add(iconSprite);

      this.boardTiles.push({
        index: i,
        type: type,
        x: pos.x,
        z: pos.z,
        mesh: tileMesh
      });
    }
  };

  Engine3D.prototype._bindResize = function () {
    var self = this;
    this._onResize = function () {
      if (!self.renderer || !self.camera) return;
      var w = self.canvas.clientWidth || global.innerWidth;
      var h = self.canvas.clientHeight || global.innerHeight;
      self.camera.aspect = w / h;
      self.camera.updateProjectionMatrix();
      self.renderer.setSize(w, h, false);
    };
    global.addEventListener('resize', this._onResize);
  };

  Engine3D.prototype.setTargetFps = function (mode) {
    if (mode === 60 || mode === '60') this.targetFps = 60;
    else if (mode === 144 || mode === '144') this.targetFps = 144;
    else this.targetFps = 'auto';
  };

  Engine3D.prototype.setCameraMode = function (mode) {
    this.cameraMode = mode === 'minigame' ? 'minigame' : 'board';
  };

  Engine3D.prototype._createPlayerMesh = function (name, colorHex, isLocal) {
    var THREE = global.THREE;
    var group = new THREE.Group();

    var bodyGeo = new THREE.CylinderGeometry(0.32, 0.44, 0.95, 12);
    var bodyMat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.35, metalness: 0.1 });
    var body = new THREE.Mesh(bodyGeo, bodyMat);
    body.position.y = 0.48;
    body.castShadow = true;
    group.add(body);

    var headGeo = new THREE.SphereGeometry(0.34, 14, 12);
    var headMat = new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.4 });
    var head = new THREE.Mesh(headGeo, headMat);
    head.position.y = 1.22;
    head.castShadow = true;
    group.add(head);

    if (isLocal) {
      var indGeo = new THREE.RingGeometry(0.55, 0.72, 24);
      var indMat = new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide });
      var ind = new THREE.Mesh(indGeo, indMat);
      ind.rotation.x = -Math.PI / 2;
      ind.position.y = 0.05;
      group.add(ind);
    }

    var crownGeo = new THREE.ConeGeometry(0.26, 0.32, 5);
    var crownMat = new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      emissive: 0xca8a04,
      emissiveIntensity: 0.35,
      metalness: 0.8,
      roughness: 0.2
    });
    var crown = new THREE.Mesh(crownGeo, crownMat);
    crown.position.y = 1.72;
    crown.visible = false;
    group.add(crown);

    var tagBg = isLocal ? 'rgba(200, 16, 46, 0.88)' : 'rgba(15, 23, 42, 0.75)';
    var tag = createTextSprite(name, tagBg, '#ffffff', 26, 220, 48);
    tag.scale.set(2.1, 0.46, 1);
    tag.position.y = 2.15;
    group.add(tag);

    this.scene.add(group);
    return { group: group, crown: crown };
  };

  Engine3D.prototype.spawnBoardPlayers = function (localName, remotePlayers) {
    this._clearPlayers();
    this.resetPlatforms();
    this.clearStars();

    var totalSlots = 35;
    var remotes = Array.isArray(remotePlayers) ? remotePlayers : [];

    this.localPlayer = this._addPlayer({
      id: 'local',
      name: localName || 'Bạn',
      isLocal: true,
      isBot: false,
      color: 0xe11d48,
      index: 0
    });

    for (var r = 0; r < remotes.length && this.players.length < totalSlots; r++) {
      var rp = remotes[r];
      if (rp.isLocal || rp.isHost && this.localPlayer.name === rp.name) continue;
      this._addPlayer({
        id: rp.id || ('remote-' + r),
        name: rp.name || ('Người chơi ' + (r + 1)),
        isLocal: false,
        isBot: false,
        isRemote: true,
        color: PLAYER_COLORS[(r + 1) % PLAYER_COLORS.length],
        index: this.players.length
      });
    }

    var botIdx = 0;
    while (this.players.length < totalSlots) {
      this._addPlayer({
        id: 'bot-' + botIdx,
        name: BOT_NAMES[botIdx % BOT_NAMES.length],
        isLocal: false,
        isBot: true,
        color: PLAYER_COLORS[(botIdx + 2) % PLAYER_COLORS.length],
        index: this.players.length
      });
      botIdx++;
    }

    if (this.renderer && this.players.length > 20) {
      this.renderer.setPixelRatio(Math.min(global.devicePixelRatio || 1, 1.25));
    }

    this.enterBoardPhase();
  };

  Engine3D.prototype._addPlayer = function (opts) {
    var visual = this._createPlayerMesh(opts.name, opts.color, opts.isLocal);
    var pos = getTilePosition(0);
    visual.group.position.set(pos.x, 0, pos.z);

    var player = {
      id: opts.id,
      name: opts.name,
      isLocal: Boolean(opts.isLocal),
      isBot: Boolean(opts.isBot),
      isRemote: Boolean(opts.isRemote),
      trophies: 0,
      score: 0,
      tile: 0,
      items: [],
      shielded: false,
      alive: true,
      knockedOut: false,
      x: pos.x,
      y: 0,
      z: pos.z,
      vx: 0,
      vy: 0,
      vz: 0,
      grounded: true,
      dashTimer: 0,
      dashCooldown: 0,
      bumpCooldown: 0,
      knockVx: 0,
      knockVz: 0,
      hopTargetX: pos.x,
      hopTargetZ: pos.z,
      hopProgress: 1,
      hopStartX: pos.x,
      hopStartZ: pos.z,
      botTargetX: 0,
      botTargetZ: 0,
      botThinkTimer: Math.random() * 0.5,
      botChosenPlatform: -1,
      mesh: visual.group,
      crown: visual.crown
    };

    this.players.push(player);
    return player;
  };

  Engine3D.prototype._clearPlayers = function () {
    for (var i = 0; i < this.players.length; i++) {
      this.scene.remove(this.players[i].mesh);
    }
    this.players = [];
    this.localPlayer = null;
  };

  Engine3D.prototype.movePlayerToTile = function (player, tileIndex) {
    var idx = ((tileIndex % 30) + 30) % 30;
    player.tile = idx;
    var pos = getTilePosition(idx);
    // Slight jitter so 35 players on same tile don't overlap completely
    var pIdx = this.players.indexOf(player);
    var jAngle = (pIdx / 35) * Math.PI * 2;
    var jRad = player.isLocal ? 0 : 0.75;
    player.hopStartX = player.x;
    player.hopStartZ = player.z;
    player.hopTargetX = pos.x + Math.cos(jAngle) * jRad;
    player.hopTargetZ = pos.z + Math.sin(jAngle) * jRad;
    player.hopProgress = 0;
  };

  Engine3D.prototype.enterBoardPhase = function () {
    this.roundState = 'board';
    this.setCameraMode('board');
    this.resetPlatforms();
    this.clearStars();
    this.clearBombs();
    this.setSafeRingRadius(999);

    for (var i = 0; i < this.players.length; i++) {
      var p = this.players[i];
      if (!p.alive) {
        p.mesh.visible = false;
        continue;
      }
      p.knockedOut = false;
      p.mesh.visible = true;
      p.vy = 0;
      p.y = 0;
      p.knockVx = 0;
      p.knockVz = 0;
      this.movePlayerToTile(p, p.tile);
      p.hopProgress = 1;
      p.x = p.hopTargetX;
      p.z = p.hopTargetZ;
      p.mesh.position.set(p.x, 0, p.z);
    }
  };

  Engine3D.prototype.enterQuizMinigame = function (correctIndex) {
    this.roundState = 'quiz';
    this.currentCorrectIndex = correctIndex;
    this.setCameraMode('minigame');
    this.resetPlatforms();
    this.clearStars();
    this.clearBombs();

    for (var i = 0; i < this.players.length; i++) {
      var p = this.players[i];
      if (!p.alive) {
        p.mesh.visible = false;
        continue;
      }
      p.knockedOut = false;
      p.mesh.visible = true;
      var angle = (i / 35) * Math.PI * 2;
      var rad = p.isLocal ? 0.4 : (1.4 + (i % 4) * 0.75);
      p.x = Math.cos(angle) * rad;
      p.z = Math.sin(angle) * rad;
      p.y = 0;
      p.vy = 0;
      p.knockVx = 0;
      p.knockVz = 0;
      p.grounded = true;
      p.mesh.position.set(p.x, 0, p.z);

      if (p.isBot) {
        p.botChosenPlatform = Math.random() < 0.7
          ? correctIndex
          : (correctIndex + 1 + Math.floor(Math.random() * 3)) % 4;
        p.botThinkTimer = 0.3 + Math.random() * 1.4;
      }
    }
  };

  Engine3D.prototype.revealAnswer = function (correctIndex) {
    this.roundState = 'reveal';
    this.currentCorrectIndex = correctIndex;
    this.revealTimer = 0;
  };

  Engine3D.prototype.enterStarRushMinigame = function () {
    this.roundState = 'starrush';
    this.setCameraMode('minigame');
    this.resetPlatforms();
    this.clearStars();
    this.clearBombs();
    this.setSafeRingRadius(999);

    for (var i = 0; i < this.players.length; i++) {
      var p = this.players[i];
      if (!p.alive) {
        p.mesh.visible = false;
        continue;
      }
      p.knockedOut = false;
      p.mesh.visible = true;
      var angle = (i / 35) * Math.PI * 2;
      var rad = p.isLocal ? 0.5 : (1.5 + (i % 4) * 0.8);
      p.x = Math.cos(angle) * rad;
      p.z = Math.sin(angle) * rad;
      p.y = 0;
      p.vy = 0;
      p.knockVx = 0;
      p.knockVz = 0;
      p.grounded = true;
      p.mesh.position.set(p.x, 0, p.z);
    }

    this.spawnStars(18);
  };

  Engine3D.prototype.spawnStars = function (count) {
    var THREE = global.THREE;
    var starGeo = new THREE.OctahedronGeometry(0.45, 0);
    var starMat = new THREE.MeshStandardMaterial({
      color: 0xfacc15,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.6,
      metalness: 0.7,
      roughness: 0.2
    });

    for (var i = 0; i < count; i++) {
      var mesh = new THREE.Mesh(starGeo, starMat);
      var pos = this._randomArenaPoint();
      mesh.position.set(pos.x, 0.85, pos.z);
      mesh.castShadow = true;
      this.scene.add(mesh);
      this.stars.push({ mesh: mesh, x: pos.x, z: pos.z, phase: Math.random() * Math.PI * 2 });
    }
  };

  Engine3D.prototype._randomArenaPoint = function () {
    if (Math.random() < 0.35) {
      var a = Math.random() * Math.PI * 2;
      var r = Math.random() * (HUB_RADIUS - 1.2);
      return { x: Math.cos(a) * r, z: Math.sin(a) * r };
    }
    var plat = PLATFORM_CONFIG[Math.floor(Math.random() * PLATFORM_CONFIG.length)];
    return {
      x: plat.x + (Math.random() - 0.5) * (PLATFORM_HALF * 1.5),
      z: plat.z + (Math.random() - 0.5) * (PLATFORM_HALF * 1.5)
    };
  };

  Engine3D.prototype.clearStars = function () {
    for (var i = 0; i < this.stars.length; i++) {
      this.scene.remove(this.stars[i].mesh);
    }
    this.stars = [];
  };

  Engine3D.prototype.spawnBombs = function (count) {
    var THREE = global.THREE;
    var ringGeo = new THREE.RingGeometry(2.3, 2.7, 28);
    var ringMat = new THREE.MeshBasicMaterial({ color: 0xef4444, side: THREE.DoubleSide, transparent: true, opacity: 0.85 });
    var fillGeo = new THREE.CircleGeometry(2.3, 28);
    var fillMat = new THREE.MeshBasicMaterial({ color: 0xef4444, side: THREE.DoubleSide, transparent: true, opacity: 0.22 });
    var sphereGeo = new THREE.SphereGeometry(0.55, 12, 10);
    var sphereMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, emissive: 0xdc2626, emissiveIntensity: 0.5 });

    for (var i = 0; i < (count || 4); i++) {
      var pos = this._randomArenaPoint();
      var group = new THREE.Group();
      group.position.set(pos.x, 0.08, pos.z);

      var ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = -Math.PI / 2;
      group.add(ring);

      var fill = new THREE.Mesh(fillGeo, fillMat);
      fill.rotation.x = -Math.PI / 2;
      group.add(fill);

      var bombSphere = new THREE.Mesh(sphereGeo, sphereMat);
      bombSphere.position.y = 12;
      group.add(bombSphere);

      this.scene.add(group);
      this.bombs.push({
        group: group,
        sphere: bombSphere,
        x: pos.x,
        z: pos.z,
        fuse: 2.1
      });
    }
  };

  Engine3D.prototype.clearBombs = function () {
    for (var i = 0; i < this.bombs.length; i++) {
      this.scene.remove(this.bombs[i].group);
    }
    this.bombs = [];
  };

  Engine3D.prototype.setSafeRingRadius = function (radius) {
    var THREE = global.THREE;
    this.safeRingRadius = radius;
    if (radius >= 100) {
      if (this.safeRingMesh) {
        this.scene.remove(this.safeRingMesh);
        this.safeRingMesh = null;
      }
      return;
    }

    if (!this.safeRingMesh) {
      var geo = new THREE.TorusGeometry(1, 0.025, 8, 64);
      var mat = new THREE.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0.88 });
      this.safeRingMesh = new THREE.Mesh(geo, mat);
      this.safeRingMesh.rotation.x = Math.PI / 2;
      this.safeRingMesh.position.y = 0.15;
      this.scene.add(this.safeRingMesh);
    }
    this.safeRingMesh.scale.set(radius, radius, 1);
  };

  Engine3D.prototype.triggerSpectatorCheer = function () {
    var colors = [0xfacc15, 0x38bdf8, 0xf43f5e, 0x22c55e];
    for (var i = 0; i < 4; i++) {
      var pos = this._randomArenaPoint();
      this._spawnParticles(pos.x, 3.5, pos.z, colors[i % colors.length], 10);
    }
  };

  Engine3D.prototype.getAlivePlayers = function () {
    return this.players.filter(function (p) { return p.alive; });
  };

  Engine3D.prototype.resetPlatforms = function () {
    for (var i = 0; i < this.platforms.length; i++) {
      var plat = this.platforms[i];
      plat.dropped = false;
      plat.dropVel = 0;
      plat.group.position.set(plat.x, 0, plat.z);
      plat.group.rotation.set(0, 0, 0);
    }
  };

  Engine3D.prototype.setInput = function (key, pressed) {
    if (key in this.input) {
      this.input[key] = Boolean(pressed);
      if (pressed && (key === 'up' || key === 'down' || key === 'left' || key === 'right')) {
        this.input.autoTargetPlatform = null;
      }
    }
  };

  Engine3D.prototype.steerToPlatform = function (platformIndex) {
    if (platformIndex >= 0 && platformIndex < 4) {
      this.input.autoTargetPlatform = platformIndex;
    }
  };

  Engine3D.prototype.triggerJump = function () {
    var p = this.localPlayer;
    if (!p || p.knockedOut || !p.grounded || this.roundState === 'board') return false;
    p.vy = JUMP_VELOCITY;
    p.grounded = false;
    this._spawnParticles(p.x, p.y + 0.1, p.z, 0xffffff, 6);
    return true;
  };

  Engine3D.prototype.triggerDash = function () {
    var p = this.localPlayer;
    if (!p || p.knockedOut || p.dashCooldown > 0 || this.roundState === 'board') return false;
    p.dashTimer = 0.2;
    p.dashCooldown = 1.4;
    this._spawnParticles(p.x, p.y + 0.5, p.z, 0x38bdf8, 10);
    return true;
  };

  Engine3D.prototype.triggerBump = function () {
    var p = this.localPlayer;
    if (!p || p.knockedOut || p.bumpCooldown > 0 || this.roundState === 'board') return false;
    p.bumpCooldown = 1.25;
    this._spawnParticles(p.x, p.y + 0.6, p.z, 0xfacc15, 10);
    var radius = 2.7;
    for (var i = 0; i < this.players.length; i++) {
      var target = this.players[i];
      if (target.knockedOut || target === p) continue;
      var dx = target.x - p.x;
      var dz = target.z - p.z;
      var dist = Math.sqrt(dx * dx + dz * dz);
      if (dist < radius && dist > 0.001) {
        var force = 15.5 * (1 - dist / (radius + 0.5));
        target.knockVx += (dx / dist) * force;
        target.knockVz += (dz / dist) * force;
        target.vy = Math.max(target.vy, 4.5);
        target.grounded = false;
      }
    }
    return true;
  };

  Engine3D.prototype._spawnParticles = function (x, y, z, colorHex, count) {
    var THREE = global.THREE;
    var geo = new THREE.BoxGeometry(0.18, 0.18, 0.18);
    var mat = new THREE.MeshBasicMaterial({ color: colorHex });
    for (var i = 0; i < (count || 8); i++) {
      var mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(x, y, z);
      this.scene.add(mesh);
      this.particles.push({
        mesh: mesh,
        vx: (Math.random() - 0.5) * 8,
        vy: Math.random() * 6 + 2,
        vz: (Math.random() - 0.5) * 8,
        life: 0.55
      });
    }
  };

  Engine3D.prototype.getRankedPlayers = function () {
    return this.players.slice().sort(function (a, b) {
      if (a.alive !== b.alive) return a.alive ? -1 : 1;
      if (b.trophies !== a.trophies) return b.trophies - a.trophies;
      return b.score - a.score;
    });
  };

  Engine3D.prototype.getMinigameSurvivors = function () {
    return this.players.filter(function (p) { return !p.knockedOut; });
  };

  Engine3D.prototype._isOnGroundAt = function (x, z) {
    if (x * x + z * z <= HUB_RADIUS * HUB_RADIUS) return true;
    for (var i = 0; i < this.platforms.length; i++) {
      var p = this.platforms[i];
      if (p.dropped) continue;
      if (Math.abs(x - p.x) <= PLATFORM_HALF && Math.abs(z - p.z) <= PLATFORM_HALF) return true;
      var dot = x * p.x + z * p.z;
      if (dot > 0) {
        var len = Math.sqrt(p.x * p.x + p.z * p.z);
        var ux = p.x / len;
        var uz = p.z / len;
        var proj = x * ux + z * uz;
        var perp = Math.abs(-x * uz + z * ux);
        if (proj >= HUB_RADIUS - 0.8 && proj <= len && perp <= 1.7) return true;
      }
    }
    return false;
  };

  Engine3D.prototype._updatePlatforms = function (dt) {
    if (this.roundState !== 'reveal') return;
    this.revealTimer += dt;
    for (var i = 0; i < this.platforms.length; i++) {
      var plat = this.platforms[i];
      if (i !== this.currentCorrectIndex) {
        if (this.revealTimer < 0.65) {
          plat.group.position.x = plat.x + (Math.random() - 0.5) * 0.36;
          plat.group.position.z = plat.z + (Math.random() - 0.5) * 0.36;
        } else {
          plat.dropped = true;
          plat.dropVel -= 26 * dt;
          plat.group.position.y += plat.dropVel * dt;
          plat.group.rotation.x += 0.4 * dt;
        }
      }
    }
  };

  Engine3D.prototype._updateStars = function (dt, nowSec) {
    if (this.roundState !== 'starrush') return;
    for (var i = this.stars.length - 1; i >= 0; i--) {
      var st = this.stars[i];
      st.mesh.rotation.y += 2.6 * dt;
      st.mesh.position.y = 0.85 + Math.sin(nowSec * 3.5 + st.phase) * 0.2;

      for (var pIdx = 0; pIdx < this.players.length; pIdx++) {
        var p = this.players[pIdx];
        if (!p.alive) continue;
      if (p.knockedOut) continue;
        var dx = p.x - st.x;
        var dz = p.z - st.z;
        if (dx * dx + dz * dz < 1.75) {
          p.score += 50;
          this._spawnParticles(st.x, 1.0, st.z, 0xfacc15, 8);
          if (typeof this.callbacks.onStarCollected === 'function') {
            this.callbacks.onStarCollected(p);
          }
          // Respawn star elsewhere
          var nextPos = this._randomArenaPoint();
          st.x = nextPos.x;
          st.z = nextPos.z;
          st.mesh.position.set(st.x, 0.85, st.z);
          break;
        }
      }
    }
  };

  Engine3D.prototype._updateBombs = function (dt) {
    for (var i = this.bombs.length - 1; i >= 0; i--) {
      var b = this.bombs[i];
      b.fuse -= dt;
      b.sphere.position.y = Math.max(0.5, (b.fuse / 2.1) * 12);
      if (b.fuse <= 0) {
        this._spawnParticles(b.x, 0.8, b.z, 0xef4444, 14);
        for (var j = 0; j < this.players.length; j++) {
          var p = this.players[j];
          if (!p.alive || p.knockedOut) continue;
          var dx = p.x - b.x;
          var dz = p.z - b.z;
          var dist = Math.sqrt(dx * dx + dz * dz);
          if (dist < 2.8) {
            if (p.shielded) {
              p.shielded = false;
            } else {
              var nx = dist > 0.01 ? dx / dist : 1;
              var nz = dist > 0.01 ? dz / dist : 0;
              p.knockVx += nx * 16;
              p.knockVz += nz * 16;
              p.vy = 6.5;
              p.grounded = false;
            }
          }
        }
        this.scene.remove(b.group);
        this.bombs.splice(i, 1);
      }
    }
  };

  Engine3D.prototype._updatePlayers = function (dt) {
    var leader = this.getRankedPlayers()[0];

    for (var i = 0; i < this.players.length; i++) {
      var p = this.players[i];
      p.crown.visible = (p === leader && (p.trophies > 0 || p.score > 0));

      if (this.roundState === 'board') {
        if (p.hopProgress < 1) {
          p.hopProgress = Math.min(1, p.hopProgress + dt * 2.4);
          p.x = p.hopStartX + (p.hopTargetX - p.hopStartX) * p.hopProgress;
          p.z = p.hopStartZ + (p.hopTargetZ - p.hopStartZ) * p.hopProgress;
          p.y = Math.sin(p.hopProgress * Math.PI) * 1.6;
          p.mesh.position.set(p.x, p.y, p.z);
        }
        continue;
      }

      if (!p.alive) continue;
      if (p.knockedOut) continue;

      if (p.dashCooldown > 0) p.dashCooldown = Math.max(0, p.dashCooldown - dt);
      if (p.dashTimer > 0) p.dashTimer = Math.max(0, p.dashTimer - dt);
      if (p.bumpCooldown > 0) p.bumpCooldown = Math.max(0, p.bumpCooldown - dt);

      var moveX = 0;
      var moveZ = 0;

      if (p.isLocal) {
        if (this.input.autoTargetPlatform !== null) {
          var tp = PLATFORM_CONFIG[this.input.autoTargetPlatform];
          var tdx = tp.x - p.x;
          var tdz = tp.z - p.z;
          var td = Math.sqrt(tdx * tdx + tdz * tdz);
          if (td > 0.7) { moveX = tdx / td; moveZ = tdz / td; }
          else { this.input.autoTargetPlatform = null; }
        } else {
          if (this.input.up) moveZ -= 1;
          if (this.input.down) moveZ += 1;
          if (this.input.left) moveX -= 1;
          if (this.input.right) moveX += 1;
        }
      } else if (p.isBot) {
        p.botThinkTimer -= dt;
        if (this.roundState === 'quiz' && p.botChosenPlatform >= 0 && p.botThinkTimer <= 0) {
          var bp = PLATFORM_CONFIG[p.botChosenPlatform];
          var bdx = bp.x + ((i % 5) - 2) * 1.1 - p.x;
          var bdz = bp.z + ((Math.floor(i / 5) % 5) - 2) * 1.1 - p.z;
          var bd = Math.sqrt(bdx * bdx + bdz * bdz);
          if (bd > 1.0) { moveX = bdx / bd; moveZ = bdz / bd; }
        } else if (this.roundState === 'starrush' && this.stars.length > 0) {
          var targetStar = this.stars[i % this.stars.length];
          var sdx = targetStar.x - p.x;
          var sdz = targetStar.z - p.z;
          var sd = Math.sqrt(sdx * sdx + sdz * sdz);
          if (sd > 0.3) { moveX = sdx / sd; moveZ = sdz / sd; }
        }
      }

      var mag = Math.sqrt(moveX * moveX + moveZ * moveZ);
      if (mag > 0.001) { moveX /= mag; moveZ /= mag; }

      var speedMult = p.dashTimer > 0 ? 2.45 : 1.0;
      p.x += (moveX * MOVE_SPEED * speedMult + p.knockVx) * dt;
      p.z += (moveZ * MOVE_SPEED * speedMult + p.knockVz) * dt;
      p.knockVx *= Math.pow(0.05, dt);
      p.knockVz *= Math.pow(0.05, dt);

      var onGround = this._isOnGroundAt(p.x, p.z);
      if (onGround && p.y >= -0.2 && p.y <= 0.25 && p.vy <= 0) {
        p.y = 0;
        p.vy = 0;
        p.grounded = true;
      } else {
        p.grounded = false;
        p.vy += GRAVITY * dt;
        p.y += p.vy * dt;
      }

      if (this.safeRingRadius < 100) {
        var rDist = Math.sqrt(p.x * p.x + p.z * p.z);
        if (rDist > this.safeRingRadius) {
          if (p.shielded) {
            p.shielded = false;
            p.x *= (this.safeRingRadius * 0.7) / rDist;
            p.z *= (this.safeRingRadius * 0.7) / rDist;
          } else {
            p.knockedOut = true;
            p.mesh.visible = false;
            this._spawnParticles(p.x, p.y + 1, p.z, 0xef4444, 10);
            continue;
          }
        }
      }

      if (p.y < VOID_Y) {
        p.knockedOut = true;
        p.mesh.visible = false;
        this._spawnParticles(p.x, VOID_Y + 2, p.z, 0x38bdf8, 12);
        continue;
      }

      p.mesh.position.set(p.x, p.y, p.z);
    }
  };

  Engine3D.prototype._updateParticles = function (dt) {
    for (var i = this.particles.length - 1; i >= 0; i--) {
      var pt = this.particles[i];
      pt.life -= dt;
      if (pt.life <= 0) {
        this.scene.remove(pt.mesh);
        this.particles.splice(i, 1);
      } else {
        pt.vy -= 18 * dt;
        pt.mesh.position.x += pt.vx * dt;
        pt.mesh.position.y += pt.vy * dt;
        pt.mesh.position.z += pt.vz * dt;
        pt.mesh.scale.setScalar(Math.max(0.1, pt.life * 1.8));
      }
    }
  };

  Engine3D.prototype._updateCamera = function (dt) {
    var desiredX = 0;
    var desiredY = 34;
    var desiredZ = 38;
    var lookX = 0;
    var lookZ = 2;

    if (this.cameraMode === 'minigame') {
      var target = this.localPlayer;
      var tx = target && !target.knockedOut ? target.x * 0.6 : 0;
      var tz = target && !target.knockedOut ? target.z * 0.6 : 0;
      desiredX = tx;
      desiredY = 17.5;
      desiredZ = tz + 19.5;
      lookX = tx;
      lookZ = tz - 1.2;
    }

    var lerp = 1 - Math.pow(0.015, dt);
    this.camera.position.x += (desiredX - this.camera.position.x) * lerp;
    this.camera.position.y += (desiredY - this.camera.position.y) * lerp;
    this.camera.position.z += (desiredZ - this.camera.position.z) * lerp;
    this.camera.lookAt(lookX, 0, lookZ);
  };

  Engine3D.prototype.start = function () {
    if (this.running) return;
    this.running = true;
    this.lastTime = performance.now();
    this.lastRenderTime = performance.now();

    var self = this;
    function loop(now) {
      if (!self.running) return;
      self.rafId = global.requestAnimationFrame(loop);

      if (self.targetFps !== 'auto') {
        var interval = 1000 / self.targetFps;
        var elapsed = now - self.lastRenderTime;
        if (elapsed < interval - 0.5) return;
        self.lastRenderTime = now - (elapsed % interval);
      }

      var dt = Math.min(0.05, (now - self.lastTime) / 1000);
      self.lastTime = now;

      self._updatePlatforms(dt);
      self._updateStars(dt, now / 1000);
      self._updateBombs(dt);
      self._updatePlayers(dt);
      self._updateParticles(dt);
      self._updateCamera(dt);

      for (var c = 0; c < self.clouds.length; c++) {
        var cl = self.clouds[c];
        cl.angle += cl.speed * dt;
        cl.mesh.position.x = Math.cos(cl.angle) * cl.dist;
        cl.mesh.position.z = Math.sin(cl.angle) * cl.dist;
      }

      self.renderer.render(self.scene, self.camera);

      self.fpsFrames++;
      self.fpsAccumTime += dt;
      if (self.fpsAccumTime >= 0.5) {
        var measured = Math.round(self.fpsFrames / self.fpsAccumTime);
        self.fpsFrames = 0;
        self.fpsAccumTime = 0;
        if (typeof self.callbacks.onFpsUpdate === 'function') {
          self.callbacks.onFpsUpdate(measured, self.targetFps);
        }
      }
    }

    this.rafId = global.requestAnimationFrame(loop);
  };

  Engine3D.prototype.stop = function () {
    this.running = false;
    if (this.rafId !== null) {
      global.cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  };

  global.Engine3D = Engine3D;
})(window);
