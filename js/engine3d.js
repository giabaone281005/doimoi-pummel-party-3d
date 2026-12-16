(function (global) {
  'use strict';

  var PLATFORM_CONFIG = [
    { id: 0, label: 'A', color: 0xef4444, x: -11.4, z: -11.4 },
    { id: 1, label: 'B', color: 0x3b82f6, x: 11.4, z: -11.4 },
    { id: 2, label: 'C', color: 0xeab308, x: -11.4, z: 11.4 },
    { id: 3, label: 'D', color: 0x22c55e, x: 11.4, z: 11.4 }
  ];

  var LANE_X = [-6.3, -2.1, 2.1, 6.3];
  var LANE_COLORS = [0xef4444, 0x3b82f6, 0xeab308, 0x22c55e];
  var LANE_LABELS = ['A', 'B', 'C', 'D'];

  var TILE_COLORS = {
    trophy: 0xf5b82e,
    item: 0xa855f7,
    trap: 0xef4444,
    boost: 0x06b6d4,
    quiz: 0x3b82f6
  };

  var SCENE_THEMES = {
    board: { bg: 0x0c1938, fog: 0x0c1938, density: 0.0055 },
    mg1_quiz: { bg: 0x2a1437, fog: 0x2a1437, density: 0.007 },
    mg2_shooter: { bg: 0x09081a, fog: 0x09081a, density: 0.0095 },
    mg3_runner: { bg: 0x0e2954, fog: 0x0e2954, density: 0.0068 },
    mg4_stars: { bg: 0x24130c, fog: 0x24130c, density: 0.007 }
  };

  var BOARD_RADIUS = 30;
  var PLATFORM_HALF = 5.4;
  var HUB_RADIUS = 6.6;
  var SHOOTER_HALF = 19.0;
  var ISLAND_RADIUS = 19.5;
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

  function clamp(v, min, max) {
    return v < min ? min : (v > max ? max : v);
  }

  function createTextSpriteMaterial(text, bgColor, textColor, fontSize, width, height) {
    var THREE = global.THREE;
    var canvas = document.createElement('canvas');
    canvas.width = width || 256;
    canvas.height = height || 64;
    var ctx = canvas.getContext('2d');

    if (bgColor) {
      ctx.fillStyle = bgColor;
      ctx.beginPath();
      var r = 18;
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

    ctx.font = '700 ' + (fontSize || 28) + 'px "Be Vietnam Pro", Inter, system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = textColor || '#ffffff';
    ctx.fillText(text, canvas.width / 2, canvas.height / 2 + 1);

    var texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    return new THREE.SpriteMaterial({ map: texture, transparent: true, depthTest: false });
  }

  function createTextSprite(text, bgColor, textColor, fontSize, width, height) {
    return new global.THREE.Sprite(createTextSpriteMaterial(text, bgColor, textColor, fontSize, width, height));
  }

  function makeProceduralTexture(kind, renderer) {
    var THREE = global.THREE;
    var c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    var ctx = c.getContext('2d');

    if (kind === 'stone') {
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(0, 0, 512, 512);
      ctx.strokeStyle = 'rgba(245,184,46,0.22)';
      ctx.lineWidth = 4;
      for (var i = 0; i < 512; i += 64) {
        ctx.strokeRect(i, 0, 64, 512);
        ctx.strokeRect(0, i, 512, 64);
      }
      ctx.fillStyle = 'rgba(255,255,255,0.04)';
      for (var k = 0; k < 180; k++) {
        ctx.fillRect((k * 73) % 512, (k * 137) % 512, 8, 8);
      }
    } else if (kind === 'cyber') {
      ctx.fillStyle = '#110f29';
      ctx.fillRect(0, 0, 512, 512);
      ctx.strokeStyle = 'rgba(56,189,248,0.28)';
      ctx.lineWidth = 3;
      for (var g = 0; g < 512; g += 64) {
        ctx.beginPath(); ctx.moveTo(g, 0); ctx.lineTo(g, 512); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(0, g); ctx.lineTo(512, g); ctx.stroke();
      }
      ctx.fillStyle = 'rgba(168,85,247,0.25)';
      ctx.fillRect(60, 60, 12, 12);
      ctx.fillRect(316, 316, 12, 12);
    } else if (kind === 'runner') {
      ctx.fillStyle = 'rgba(255,255,255,0.08)';
      ctx.fillRect(0, 0, 512, 512);
      ctx.fillStyle = 'rgba(255,255,255,0.18)';
      for (var y = 0; y < 512; y += 128) {
        ctx.beginPath();
        ctx.moveTo(64, y + 96);
        ctx.lineTo(256, y + 24);
        ctx.lineTo(448, y + 96);
        ctx.lineTo(448, y + 116);
        ctx.lineTo(256, y + 48);
        ctx.lineTo(64, y + 116);
        ctx.closePath();
        ctx.fill();
      }
    } else {
      ctx.fillStyle = '#15803d';
      ctx.fillRect(0, 0, 512, 512);
      ctx.fillStyle = 'rgba(250,204,21,0.12)';
      for (var p = 0; p < 140; p++) {
        ctx.beginPath();
        ctx.arc((p * 97) % 512, (p * 173) % 512, 6, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    var tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.anisotropy = renderer && renderer.capabilities ? Math.min(4, renderer.capabilities.getMaxAnisotropy()) : 4;
    if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  function createStarGeometry() {
    var THREE = global.THREE;
    var shape = new THREE.Shape();
    var outer = 0.52;
    var inner = 0.23;
    for (var i = 0; i < 10; i++) {
      var a = (i / 10) * Math.PI * 2 - Math.PI / 2;
      var r = i % 2 === 0 ? outer : inner;
      if (i === 0) shape.moveTo(Math.cos(a) * r, Math.sin(a) * r);
      else shape.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    shape.closePath();
    var geo = new THREE.ExtrudeGeometry(shape, { depth: 0.16, bevelEnabled: true, bevelThickness: 0.05, bevelSize: 0.05, bevelSegments: 2 });
    geo.center();
    return geo;
  }

  function getTilePosition(tileIndex) {
    var idx = ((tileIndex % 30) + 30) % 30;
    var angle = (idx / 30) * Math.PI * 2 - Math.PI / 2;
    return {
      x: Math.cos(angle) * BOARD_RADIUS,
      z: Math.sin(angle) * BOARD_RADIUS
    };
  }

  function createTileOrnament(type) {
    var THREE = global.THREE;
    var g = new THREE.Group();
    if (type === 'trophy') {
      var gold = new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xca8a04, emissiveIntensity: 0.35, metalness: 0.85, roughness: 0.2 });
      var cup = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.24, 0.64, 12), gold);
      cup.position.y = 0.45;
      var stem = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.15, 0.3, 8), gold);
      stem.position.y = 0.15;
      var base = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.12, 0.48), gold);
      g.add(cup, stem, base);
    } else if (type === 'item') {
      var box = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.65, 0.65), new THREE.MeshStandardMaterial({ color: 0xa855f7, roughness: 0.35 }));
      var ribMat = new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.25 });
      var r1 = new THREE.Mesh(new THREE.BoxGeometry(0.69, 0.69, 0.14), ribMat);
      var r2 = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.69, 0.69), ribMat);
      g.add(box, r1, r2);
    } else if (type === 'boost') {
      var padMat = new THREE.MeshStandardMaterial({ color: 0x22d3ee, emissive: 0x0891b2, emissiveIntensity: 0.55 });
      var c1 = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.12, 0.22), padMat);
      c1.position.z = -0.16;
      var c2 = new THREE.Mesh(new THREE.BoxGeometry(0.6, 0.12, 0.22), padMat);
      c2.position.z = 0.18;
      g.add(c1, c2);
    } else if (type === 'trap') {
      var spike = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.45, 0),
        new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0x991b1b, emissiveIntensity: 0.4, roughness: 0.3 })
      );
      g.add(spike);
    } else {
      var gem = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.42, 0),
        new THREE.MeshStandardMaterial({ color: 0x60a5fa, emissive: 0x2563eb, emissiveIntensity: 0.45, metalness: 0.4, roughness: 0.2 })
      );
      g.add(gem);
    }
    return g;
  }

  function Engine3D(canvas, callbacks) {
    this.canvas = canvas;
    this.callbacks = callbacks || {};
    this.targetFps = 'auto';
    this.activeScene = 'board';
    this.scoreMultiplier = 1;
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
    this.tileOrnaments = [];
    this.boardMonument = null;
    this.stars = [];
    this.bombs = [];
    this.targets = [];
    this.bolts = [];
    this.runnerObstacles = [];
    this.runnerGates = [];
    this.runnerStripes = [];
    this.runnerSkyline = [];
    this.particlePool = [];
    this.clouds = [];
    this.cloudsGroup = new global.THREE.Group();

    this.scenes = {
      board: new global.THREE.Group(),
      mg1_quiz: new global.THREE.Group(),
      mg2_shooter: new global.THREE.Group(),
      mg3_runner: new global.THREE.Group(),
      mg4_stars: new global.THREE.Group()
    };

    this.input = { up: false, down: false, left: false, right: false, autoTargetPlatform: null };
    this.roundState = 'board';
    this.currentCorrectIndex = -1;
    this.revealTimer = 0;
    this.runnerSpeed = 16;

    this._initScene();
    this._initSharedAssets();

    var keys = Object.keys(this.scenes);
    for (var i = 0; i < keys.length; i++) {
      this.scene.add(this.scenes[keys[i]]);
    }
    this.scene.add(this.cloudsGroup);

    this._buildBoardScene();
    this._buildQuizScene();
    this._buildShooterScene();
    this._buildRunnerScene();
    this._buildStarsScene();
    this._buildClouds();
    this._initParticlePool();
    this._bindResize();

    this.loadScene('board');
  }

  Engine3D.prototype._initScene = function () {
    var THREE = global.THREE;
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(SCENE_THEMES.board.bg);
    this.scene.fog = new THREE.FogExp2(SCENE_THEMES.board.fog, SCENE_THEMES.board.density);

    var w = this.canvas.clientWidth || global.innerWidth;
    var h = this.canvas.clientHeight || global.innerHeight;

    this.camera = new THREE.PerspectiveCamera(50, w / h, 0.1, 320);
    this.camera.position.set(0, 46, 52);
    this.camera.lookAt(0, 0, 1);

    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
      powerPreference: 'high-performance'
    });
    this.renderer.setSize(w, h, false);
    this.renderer.setPixelRatio(Math.min(global.devicePixelRatio || 1, 1.5));
    if (THREE.SRGBColorSpace) this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // Bake lightweight procedural PMREM environment map
    if (THREE.PMREMGenerator) {
      var pmrem = new THREE.PMREMGenerator(this.renderer);
      var envScene = new THREE.Scene();
      envScene.background = new THREE.Color(0x1e293b);
      var topBox = new THREE.Mesh(new THREE.BoxGeometry(20, 2, 20), new THREE.MeshBasicMaterial({ color: 0xfef3c7 }));
      topBox.position.y = 10;
      var sideBox = new THREE.Mesh(new THREE.BoxGeometry(2, 20, 20), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
      sideBox.position.x = -12;
      envScene.add(topBox, sideBox);
      this.scene.environment = pmrem.fromScene(envScene, 0.04).texture;
      topBox.geometry.dispose(); topBox.material.dispose();
      sideBox.geometry.dispose(); sideBox.material.dispose();
      pmrem.dispose();
    }

    var hemi = new THREE.HemisphereLight(0xe0f2fe, 0x1e293b, 0.9);
    this.scene.add(hemi);

    var dirLight = new THREE.DirectionalLight(0xfffbeb, 1.3);
    dirLight.position.set(24, 42, 22);
    dirLight.castShadow = true;
    dirLight.shadow.mapSize.width = 1024;
    dirLight.shadow.mapSize.height = 1024;
    dirLight.shadow.camera.near = 5;
    dirLight.shadow.camera.far = 130;
    var d = 42;
    dirLight.shadow.camera.left = -d;
    dirLight.shadow.camera.right = d;
    dirLight.shadow.camera.top = d;
    dirLight.shadow.camera.bottom = -d;
    this.scene.add(dirLight);

    var rimLight = new THREE.DirectionalLight(0x38bdf8, 0.45);
    rimLight.position.set(-24, 16, -24);
    this.scene.add(rimLight);
  };

  Engine3D.prototype._initSharedAssets = function () {
    var THREE = global.THREE;
    this.textures = {
      stone: makeProceduralTexture('stone', this.renderer),
      cyber: makeProceduralTexture('cyber', this.renderer),
      runner: makeProceduralTexture('runner', this.renderer),
      grass: makeProceduralTexture('grass', this.renderer)
    };

    // Pre-cache A/B/C/D SpriteMaterials for MG3 Runner gates (zero GC churn)
    this.laneLabelMaterials = [];
    for (var l = 0; l < 4; l++) {
      this.laneLabelMaterials.push(createTextSpriteMaterial(LANE_LABELS[l], 'rgba(15,23,42,0.9)', '#ffffff', 52, 96, 96));
    }

    // Shared geometries & materials for dynamic objects
    this.sharedGeo = {
      bolt: new THREE.SphereGeometry(0.24, 8, 8),
      obstacle: new THREE.BoxGeometry(3.2, 1.15, 0.95),
      star: createStarGeometry(),
      bombRing: new THREE.RingGeometry(2.3, 2.7, 28),
      bombFill: new THREE.CircleGeometry(2.3, 28),
      bombSphere: new THREE.SphereGeometry(0.55, 12, 10),
      droneCore: new THREE.OctahedronGeometry(0.52, 0),
      droneRing: new THREE.TorusGeometry(0.82, 0.07, 8, 20),
      particle: new THREE.BoxGeometry(0.2, 0.2, 0.2)
    };

    this.sharedMat = {
      boltLocal: new THREE.MeshBasicMaterial({ color: 0x38bdf8 }),
      boltBot: new THREE.MeshBasicMaterial({ color: 0xf43f5e }),
      obstacle: new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0x991b1b, emissiveIntensity: 0.45 }),
      starGold: new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xf59e0b, emissiveIntensity: 0.6, metalness: 0.75, roughness: 0.2 }),
      starRainbow: new THREE.MeshStandardMaterial({ color: 0xec4899, emissive: 0xdb2777, emissiveIntensity: 0.65, metalness: 0.75, roughness: 0.2 }),
      bombRing: new THREE.MeshBasicMaterial({ color: 0xef4444, side: THREE.DoubleSide, transparent: true, opacity: 0.85 }),
      bombFill: new THREE.MeshBasicMaterial({ color: 0xef4444, side: THREE.DoubleSide, transparent: true, opacity: 0.22 }),
      bombSphere: new THREE.MeshStandardMaterial({ color: 0x1e293b, emissive: 0xdc2626, emissiveIntensity: 0.55 }),
      droneRing: new THREE.MeshStandardMaterial({ color: 0xf8fafc, metalness: 0.8, roughness: 0.2 })
    };
  };

  Engine3D.prototype._initParticlePool = function () {
    var THREE = global.THREE;
    for (var i = 0; i < 120; i++) {
      var mat = new THREE.MeshBasicMaterial({ color: 0xffffff });
      var mesh = new THREE.Mesh(this.sharedGeo.particle, mat);
      mesh.visible = false;
      this.scene.add(mesh);
      this.particlePool.push({ mesh: mesh, mat: mat, active: false, vx: 0, vy: 0, vz: 0, life: 0 });
    }
  };

  Engine3D.prototype._buildClouds = function () {
    var THREE = global.THREE;
    var cloudGeo = new THREE.SphereGeometry(2.8, 10, 8);
    var cloudMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.18, roughness: 1 });
    for (var c = 0; c < 14; c++) {
      var cloud = new THREE.Mesh(cloudGeo, cloudMat);
      var angle = (c / 14) * Math.PI * 2;
      var dist = 46 + (c % 3) * 10;
      cloud.position.set(Math.cos(angle) * dist, -8 + (c % 4) * 3.5, Math.sin(angle) * dist);
      cloud.scale.set(2.0 + (c % 2) * 0.8, 0.55, 1.3);
      this.cloudsGroup.add(cloud);
      this.clouds.push({ mesh: cloud, angle: angle, dist: dist, speed: 0.015 + (c % 3) * 0.008 });
    }
  };

  /* ---- SCENE 1: BOARD ONLY (NO A/B/C/D PLATFORMS) ---- */
  Engine3D.prototype._buildBoardScene = function () {
    var THREE = global.THREE;
    var root = this.scenes.board;

    var islandTex = this.textures.stone.clone();
    islandTex.repeat.set(4, 4);
    islandTex.needsUpdate = true;

    var island = new THREE.Mesh(
      new THREE.CylinderGeometry(13.5, 10.5, 2.4, 24),
      new THREE.MeshStandardMaterial({ map: islandTex, color: 0x334155, roughness: 0.65 })
    );
    island.position.set(0, -1.3, 0);
    island.receiveShadow = true;
    root.add(island);

    var ped = new THREE.Mesh(
      new THREE.CylinderGeometry(3.2, 3.8, 1.5, 16),
      new THREE.MeshStandardMaterial({ color: 0xf5b82e, roughness: 0.25, metalness: 0.78 })
    );
    ped.position.y = 0.65;
    root.add(ped);

    var monumentGroup = new THREE.Group();
    monumentGroup.position.y = 3.6;
    var starGem = new THREE.Mesh(
      new THREE.OctahedronGeometry(2.1, 0),
      new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xd97706, emissiveIntensity: 0.5, metalness: 0.85, roughness: 0.15 })
    );
    var halo = new THREE.Mesh(
      new THREE.TorusGeometry(3.0, 0.16, 10, 32),
      new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0xb91c1c, emissiveIntensity: 0.45 })
    );
    monumentGroup.add(starGem, halo);
    root.add(monumentGroup);
    this.boardMonument = monumentGroup;

    // 6 Stage Archways around board
    var archMat = new THREE.MeshStandardMaterial({ color: 0xf5b82e, metalness: 0.6, roughness: 0.3 });
    for (var s = 0; s < 6; s++) {
      var ang = (s / 6) * Math.PI * 2;
      var pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.6, 5.5, 8), archMat);
      pillar.position.set(Math.cos(ang) * 35.5, 2.0, Math.sin(ang) * 35.5);
      root.add(pillar);
    }

    // Distant sky islands
    var distMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.85 });
    for (var d = 0; d < 6; d++) {
      var da = (d / 6) * Math.PI * 2 + 0.3;
      var dr = 62 + (d % 3) * 12;
      var dis = new THREE.Mesh(new THREE.ConeGeometry(7, 8, 8), distMat);
      dis.rotation.x = Math.PI;
      dis.position.set(Math.cos(da) * dr, -4 + (d % 2) * 5, Math.sin(da) * dr);
      root.add(dis);
    }

    var track = new THREE.Mesh(
      new THREE.TorusGeometry(BOARD_RADIUS, 0.32, 8, 64),
      new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.4 })
    );
    track.rotation.x = Math.PI / 2;
    track.position.y = -0.35;
    root.add(track);

    var dataTiles = (global.BR_QUESTIONS && Array.isArray(global.BR_QUESTIONS.boardTiles))
      ? global.BR_QUESTIONS.boardTiles : null;
    var defaultTypes = ['quiz', 'item', 'boost', 'trap', 'trophy'];

    for (var i = 0; i < 30; i++) {
      var pos = getTilePosition(i);
      var type = (dataTiles && dataTiles[i] && dataTiles[i].type) ? dataTiles[i].type : defaultTypes[i % defaultTypes.length];

      var tileMesh = new THREE.Mesh(
        new THREE.CylinderGeometry(2.0, 2.2, 0.78, 8),
        new THREE.MeshStandardMaterial({ color: TILE_COLORS[type] || 0x3b82f6, roughness: 0.35, metalness: 0.18 })
      );
      tileMesh.position.set(pos.x, -0.35, pos.z);
      tileMesh.receiveShadow = true;
      tileMesh.castShadow = true;
      root.add(tileMesh);

      var ornament = createTileOrnament(type);
      ornament.position.set(pos.x, 1.15, pos.z);
      root.add(ornament);
      this.tileOrnaments.push({ mesh: ornament, baseY: 1.15, phase: i * 0.4 });
      this.boardTiles.push({ index: i, type: type, x: pos.x, z: pos.z, mesh: tileMesh });
    }
  };

  /* ---- SCENE 2: MINI-GAME 1 (COLOSSEUM QUIZ PLATFORMS) ---- */
  Engine3D.prototype._buildQuizScene = function () {
    var THREE = global.THREE;
    var root = this.scenes.mg1_quiz;

    var colRing = new THREE.Mesh(
      new THREE.TorusGeometry(26, 1.0, 10, 48),
      new THREE.MeshStandardMaterial({ color: 0x7e22ce, emissive: 0x581c87, emissiveIntensity: 0.3 })
    );
    colRing.rotation.x = Math.PI / 2;
    colRing.position.y = -2.0;
    root.add(colRing);

    var hubTex = this.textures.stone.clone();
    hubTex.repeat.set(3, 3);
    hubTex.needsUpdate = true;

    var hub = new THREE.Mesh(
      new THREE.CylinderGeometry(HUB_RADIUS, HUB_RADIUS * 0.92, 1.6, 16),
      new THREE.MeshStandardMaterial({ map: hubTex, color: 0x312e81, roughness: 0.45, metalness: 0.2 })
    );
    hub.position.set(0, -0.8, 0);
    hub.receiveShadow = true;
    root.add(hub);

    var ring = new THREE.Mesh(
      new THREE.TorusGeometry(HUB_RADIUS - 0.15, 0.18, 10, 32),
      new THREE.MeshStandardMaterial({ color: 0xf5b82e, roughness: 0.25, metalness: 0.8 })
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.03;
    root.add(ring);

    for (var i = 0; i < PLATFORM_CONFIG.length; i++) {
      var cfg = PLATFORM_CONFIG[i];
      var group = new THREE.Group();
      group.position.set(cfg.x, 0, cfg.z);

      var baseMesh = new THREE.Mesh(
        new THREE.BoxGeometry(PLATFORM_HALF * 2, 1.4, PLATFORM_HALF * 2),
        new THREE.MeshStandardMaterial({ color: cfg.color, roughness: 0.35, metalness: 0.18 })
      );
      baseMesh.position.y = -0.7;
      baseMesh.receiveShadow = true;
      baseMesh.castShadow = true;
      group.add(baseMesh);

      var trimMesh = new THREE.Mesh(
        new THREE.BoxGeometry(PLATFORM_HALF * 2 + 0.3, 0.22, PLATFORM_HALF * 2 + 0.3),
        new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3, metalness: 0.45 })
      );
      trimMesh.position.y = -0.05;
      group.add(trimMesh);

      var labelSprite = createTextSprite(cfg.label, 'rgba(15,23,42,0.88)', '#ffffff', 58, 128, 128);
      labelSprite.scale.set(2.6, 2.6, 1);
      labelSprite.position.set(0, 3.4, 0);
      group.add(labelSprite);

      var bridge = new THREE.Mesh(
        new THREE.BoxGeometry(4.2, 0.5, 7.2),
        new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.55 })
      );
      bridge.position.set(cfg.x * 0.46, -0.32, cfg.z * 0.46);
      bridge.lookAt(cfg.x, -0.32, cfg.z);
      bridge.receiveShadow = true;
      root.add(bridge);

      root.add(group);
      this.platforms.push({ id: cfg.id, label: cfg.label, x: cfg.x, z: cfg.z, group: group, dropped: false, dropVel: 0 });
    }
  };

  /* ---- SCENE 3: MINI-GAME 2 (SCI-FI NEON SHOOTER ARENA) ---- */
  Engine3D.prototype._buildShooterScene = function () {
    var THREE = global.THREE;
    var root = this.scenes.mg2_shooter;

    var cyberTex = this.textures.cyber.clone();
    cyberTex.repeat.set(6, 6);
    cyberTex.needsUpdate = true;

    var floor = new THREE.Mesh(
      new THREE.BoxGeometry(SHOOTER_HALF * 2, 1.2, SHOOTER_HALF * 2),
      new THREE.MeshStandardMaterial({ map: cyberTex, color: 0x1e1b4b, roughness: 0.35, metalness: 0.4 })
    );
    floor.position.y = -0.6;
    floor.receiveShadow = true;
    root.add(floor);

    var wallMat = new THREE.MeshStandardMaterial({ color: 0x0ea5e9, emissive: 0x0284c7, emissiveIntensity: 0.55 });
    var wallPos = [
      { x: 0, z: -SHOOTER_HALF, w: SHOOTER_HALF * 2, d: 0.5 },
      { x: 0, z: SHOOTER_HALF, w: SHOOTER_HALF * 2, d: 0.5 },
      { x: -SHOOTER_HALF, z: 0, w: 0.5, d: SHOOTER_HALF * 2 },
      { x: SHOOTER_HALF, z: 0, w: 0.5, d: SHOOTER_HALF * 2 }
    ];
    for (var w = 0; w < wallPos.length; w++) {
      var wp = wallPos[w];
      var wall = new THREE.Mesh(new THREE.BoxGeometry(wp.w, 1.3, wp.d), wallMat);
      wall.position.set(wp.x, 0.65, wp.z);
      root.add(wall);
    }

    // 8 Cover Crates
    var crateMat = new THREE.MeshStandardMaterial({ color: 0x7c3aed, emissive: 0x4c1d95, emissiveIntensity: 0.35, roughness: 0.35 });
    var crateCoords = [[-6.5, -6.5], [6.5, -6.5], [-6.5, 6.5], [6.5, 6.5], [0, -12.5], [0, 12.5], [-12.5, 0], [12.5, 0]];
    for (var c = 0; c < crateCoords.length; c++) {
      var crate = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.4, 2.2), crateMat);
      crate.position.set(crateCoords[c][0], 0.7, crateCoords[c][1]);
      crate.castShadow = true;
      root.add(crate);
    }

    // Outer neon skyline
    var skyMat = new THREE.MeshStandardMaterial({ color: 0x1e1b4b, emissive: 0x312e81, emissiveIntensity: 0.35 });
    for (var n = 0; n < 12; n++) {
      var na = (n / 12) * Math.PI * 2;
      var nr = 32 + (n % 3) * 8;
      var nh = 8 + (n % 4) * 5;
      var tower = new THREE.Mesh(new THREE.BoxGeometry(3.2, nh, 3.2), skyMat);
      tower.position.set(Math.cos(na) * nr, nh / 2 - 4, Math.sin(na) * nr);
      root.add(tower);
    }
  };

  /* ---- SCENE 4: MINI-GAME 3 (4-LANE SUBWAY SURFERS RUNNER) ---- */
  Engine3D.prototype._buildRunnerScene = function () {
    var THREE = global.THREE;
    var root = this.scenes.mg3_runner;
    var trackLen = 220;

    var runnerTex = this.textures.runner.clone();
    runnerTex.repeat.set(1, 24);
    runnerTex.needsUpdate = true;

    for (var l = 0; l < 4; l++) {
      var laneMesh = new THREE.Mesh(
        new THREE.BoxGeometry(3.9, 0.6, trackLen),
        new THREE.MeshStandardMaterial({ map: runnerTex, color: LANE_COLORS[l], roughness: 0.4, metalness: 0.15 })
      );
      laneMesh.position.set(LANE_X[l], -0.3, -85);
      laneMesh.receiveShadow = true;
      root.add(laneMesh);

      var label = new THREE.Sprite(this.laneLabelMaterials[l]);
      label.scale.set(1.8, 1.8, 1);
      label.position.set(LANE_X[l], 1.0, -4);
      root.add(label);
    }

    var stripeGeo = new THREE.BoxGeometry(16.8, 0.05, 0.6);
    var stripeMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.25 });
    for (var s = 0; s < 18; s++) {
      var stripe = new THREE.Mesh(stripeGeo, stripeMat);
      stripe.position.set(0, 0.03, 10 - s * 11);
      root.add(stripe);
      this.runnerStripes.push(stripe);
    }

    var bldgMat = new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.6 });
    for (var b = 0; b < 14; b++) {
      var h = 6 + (b % 4) * 3.5;
      var leftB = new THREE.Mesh(new THREE.BoxGeometry(4, h, 5), bldgMat);
      leftB.position.set(-13.5, h / 2 - 1, 5 - b * 14);
      var rightB = new THREE.Mesh(new THREE.BoxGeometry(4, h, 5), bldgMat);
      rightB.position.set(13.5, h / 2 - 1, 5 - b * 14);
      root.add(leftB, rightB);
      this.runnerSkyline.push(leftB, rightB);
    }
  };

  /* ---- SCENE 5: MINI-GAME 4 (TREASURE ISLAND STARS & BOMBS) ---- */
  Engine3D.prototype._buildStarsScene = function () {
    var THREE = global.THREE;
    var root = this.scenes.mg4_stars;

    var ocean = new THREE.Mesh(
      new THREE.CircleGeometry(80, 32),
      new THREE.MeshStandardMaterial({ color: 0x0369a1, roughness: 0.2, metalness: 0.35 })
    );
    ocean.rotation.x = -Math.PI / 2;
    ocean.position.y = -1.6;
    root.add(ocean);

    var island = new THREE.Mesh(
      new THREE.CylinderGeometry(ISLAND_RADIUS, ISLAND_RADIUS * 0.88, 1.8, 32),
      new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.75 })
    );
    island.position.y = -0.9;
    island.receiveShadow = true;
    root.add(island);

    var grassTex = this.textures.grass.clone();
    grassTex.repeat.set(4, 4);
    grassTex.needsUpdate = true;

    var innerGrass = new THREE.Mesh(
      new THREE.CylinderGeometry(ISLAND_RADIUS * 0.75, ISLAND_RADIUS * 0.75, 0.15, 28),
      new THREE.MeshStandardMaterial({ map: grassTex, color: 0x15803d, roughness: 0.7 })
    );
    innerGrass.position.y = 0.02;
    innerGrass.receiveShadow = true;
    root.add(innerGrass);

    // Palm trees & rocks near rim
    var trunkMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.8 });
    var leafMat = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.5 });
    for (var p = 0; p < 6; p++) {
      var pa = (p / 6) * Math.PI * 2;
      var trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.35, 3.6, 8), trunkMat);
      trunk.position.set(Math.cos(pa) * 18.0, 1.8, Math.sin(pa) * 18.0);
      var crown = new THREE.Mesh(new THREE.ConeGeometry(1.8, 1.2, 7), leafMat);
      crown.position.set(Math.cos(pa) * 18.0, 3.8, Math.sin(pa) * 18.0);
      root.add(trunk, crown);
    }
  };

  Engine3D.prototype.snapCameraToScene = function (name) {
    if (name === 'board') {
      this.camera.position.set(0, 46, 52);
      this.camera.lookAt(0, 0, 1);
    } else if (name === 'mg3_runner') {
      this.camera.position.set(0, 7.5, 13.8);
      this.camera.lookAt(0, 1.2, -28);
    } else {
      this.camera.position.set(0, 21.5, 24.0);
      this.camera.lookAt(0, 0, -1.2);
    }
  };

  Engine3D.prototype.loadScene = function (name) {
    if (!this.scenes[name]) return;
    this.activeScene = name;

    var keys = Object.keys(this.scenes);
    for (var i = 0; i < keys.length; i++) {
      this.scenes[keys[i]].visible = (keys[i] === name);
    }

    // Hide global clouds in MG3 Runner so no dark disc appears on track
    this.cloudsGroup.visible = (name !== 'mg3_runner');

    var theme = SCENE_THEMES[name] || SCENE_THEMES.board;
    this.scene.background.setHex(theme.bg);
    this.scene.fog.color.setHex(theme.fog);
    this.scene.fog.density = theme.density;

    this._clearDynamicEntities();
    this.resetPlatforms();
    this.snapCameraToScene(name);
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

  Engine3D.prototype._createPlayerMesh = function (name, colorHex, isLocal, idx) {
    var THREE = global.THREE;
    var rootGroup = new THREE.Group();
    var visualRig = new THREE.Group();
    rootGroup.add(visualRig);

    var torso = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.38, 0.72, 16),
      new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.28, metalness: 0.18 })
    );
    torso.position.y = 0.62;
    torso.castShadow = true;
    visualRig.add(torso);

    var belt = new THREE.Mesh(
      new THREE.CylinderGeometry(0.38, 0.38, 0.12, 16),
      new THREE.MeshStandardMaterial({ color: 0xfacc15, roughness: 0.25, metalness: 0.6 })
    );
    belt.position.y = 0.4;
    visualRig.add(belt);

    var head = new THREE.Mesh(
      new THREE.SphereGeometry(0.35, 18, 14),
      new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.35 })
    );
    head.position.y = 1.24;
    head.castShadow = true;
    visualRig.add(head);

    var visorMat = THREE.MeshPhysicalMaterial
      ? new THREE.MeshPhysicalMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.55, clearcoat: 1.0, roughness: 0.1 })
      : new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.55 });
    var visor = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.16, 0.22), visorMat);
    visor.position.set(0, 1.26, 0.26);
    visualRig.add(visor);

    // Jetpack + flame cones
    var jetpack = new THREE.Mesh(
      new THREE.BoxGeometry(0.34, 0.38, 0.2),
      new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.6, roughness: 0.3 })
    );
    jetpack.position.set(0, 0.68, -0.36);
    var flameMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    var flameL = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.35, 8), flameMat);
    flameL.rotation.x = Math.PI;
    flameL.position.set(-0.09, 0.38, -0.36);
    flameL.visible = false;
    var flameR = flameL.clone();
    flameR.position.x = 0.09;
    visualRig.add(jetpack, flameL, flameR);

    var limbMat = new THREE.MeshStandardMaterial({ color: colorHex, roughness: 0.38 });
    var leftArm = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.45, 0.16), limbMat);
    leftArm.position.set(-0.44, 0.68, 0);
    var rightArm = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.45, 0.16), limbMat);
    rightArm.position.set(0.44, 0.68, 0);
    var leftLeg = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.34, 0.18), limbMat);
    leftLeg.position.set(-0.16, 0.17, 0);
    var rightLeg = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.34, 0.18), limbMat);
    rightLeg.position.set(0.16, 0.17, 0);
    visualRig.add(leftArm, rightArm, leftLeg, rightLeg);

    var blaster = new THREE.Mesh(
      new THREE.BoxGeometry(0.16, 0.16, 0.56),
      new THREE.MeshStandardMaterial({ color: 0x0ea5e9, emissive: 0x0369a1, emissiveIntensity: 0.5 })
    );
    blaster.position.set(0.46, 0.66, 0.32);
    blaster.visible = false;
    visualRig.add(blaster);

    if (isLocal) {
      var ind = new THREE.Mesh(
        new THREE.RingGeometry(0.55, 0.72, 24),
        new THREE.MeshBasicMaterial({ color: 0xfacc15, side: THREE.DoubleSide })
      );
      ind.rotation.x = -Math.PI / 2;
      ind.position.y = 0.04;
      rootGroup.add(ind);
    }

    var crown = new THREE.Mesh(
      new THREE.ConeGeometry(0.24, 0.3, 5),
      new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xca8a04, emissiveIntensity: 0.4, metalness: 0.8 })
    );
    crown.position.y = 1.72;
    crown.visible = false;
    visualRig.add(crown);

    var tagBg = isLocal ? 'rgba(200, 16, 46, 0.92)' : 'rgba(15, 23, 42, 0.78)';
    var tag = createTextSprite(name, tagBg, '#ffffff', 30, 384, 72);
    tag.scale.set(2.35, 0.44, 1);
    tag.position.y = 2.2;
    rootGroup.add(tag);

    this.scene.add(rootGroup);
    return {
      group: rootGroup,
      visualRig: visualRig,
      crown: crown,
      blaster: blaster,
      flameL: flameL,
      flameR: flameR,
      leftArm: leftArm,
      rightArm: rightArm,
      leftLeg: leftLeg,
      rightLeg: rightLeg
    };
  };

  Engine3D.prototype.spawnBoardPlayers = function (localName, remotePlayers) {
    this._clearPlayers();
    this._clearDynamicEntities();

    var totalSlots = 35;
    var remotes = Array.isArray(remotePlayers) ? remotePlayers : [];

    this.localPlayer = this._addPlayer({
      id: 'local',
      name: localName || 'Bạn',
      isLocal: true,
      isBot: false,
      color: 0xe11d48,
      idx: 0
    });

    for (var r = 0; r < remotes.length && this.players.length < totalSlots; r++) {
      var rp = remotes[r];
      if (rp.isLocal || (rp.isHost && this.localPlayer.name === rp.name)) continue;
      this._addPlayer({
        id: rp.id || ('remote-' + r),
        name: rp.name || ('Người chơi ' + (r + 1)),
        isLocal: false,
        isBot: false,
        isRemote: true,
        color: PLAYER_COLORS[(r + 1) % PLAYER_COLORS.length],
        idx: this.players.length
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
        idx: this.players.length
      });
      botIdx++;
    }

    if (this.renderer && this.players.length > 20) {
      this.renderer.setPixelRatio(Math.min(global.devicePixelRatio || 1, 1.25));
    }

    this.enterBoardPhase();
  };

  Engine3D.prototype._addPlayer = function (opts) {
    var visual = this._createPlayerMesh(opts.name, opts.color, opts.isLocal, opts.idx || 0);
    var pos = getTilePosition(0);
    visual.group.position.set(pos.x, 0, pos.z);

    var player = {
      id: opts.id,
      name: opts.name,
      isLocal: Boolean(opts.isLocal),
      isBot: Boolean(opts.isBot),
      isRemote: Boolean(opts.isRemote),
      alive: true,
      trophies: 0,
      score: 0,
      tile: 0,
      items: [],
      shielded: false,
      stunTimer: 0,
      landSquashTimer: 0,
      blasterRecoil: 0,
      lane: Math.floor(Math.random() * 4),
      x: pos.x,
      y: 0,
      z: pos.z,
      vy: 0,
      grounded: true,
      dashTimer: 0,
      dashCooldown: 0,
      bumpCooldown: 0,
      shootCooldown: 0,
      knockVx: 0,
      knockVz: 0,
      facingX: 0,
      facingZ: 1,
      hopTargetX: pos.x,
      hopTargetZ: pos.z,
      hopProgress: 1,
      hopStartX: pos.x,
      hopStartZ: pos.z,
      botThinkTimer: Math.random() * 0.5,
      botChosenPlatform: -1,
      mesh: visual.group,
      visualRig: visual.visualRig,
      crown: visual.crown,
      blaster: visual.blaster,
      flameL: visual.flameL,
      flameR: visual.flameR,
      leftArm: visual.leftArm,
      rightArm: visual.rightArm,
      leftLeg: visual.leftLeg,
      rightLeg: visual.rightLeg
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

  Engine3D.prototype._clearDynamicEntities = function () {
    var i;
    for (i = 0; i < this.stars.length; i++) this.scenes.mg4_stars.remove(this.stars[i].mesh);
    this.stars = [];
    for (i = 0; i < this.bombs.length; i++) this.scenes.mg4_stars.remove(this.bombs[i].group);
    this.bombs = [];
    for (i = 0; i < this.targets.length; i++) this.scenes.mg2_shooter.remove(this.targets[i].group);
    this.targets = [];
    for (i = 0; i < this.bolts.length; i++) this.scenes.mg2_shooter.remove(this.bolts[i].mesh);
    this.bolts = [];
    for (i = 0; i < this.runnerObstacles.length; i++) this.scenes.mg3_runner.remove(this.runnerObstacles[i].mesh);
    this.runnerObstacles = [];
    for (i = 0; i < this.runnerGates.length; i++) this.scenes.mg3_runner.remove(this.runnerGates[i].group);
    this.runnerGates = [];
  };

  Engine3D.prototype.movePlayerToTile = function (player, tileIndex) {
    var idx = ((tileIndex % 30) + 30) % 30;
    player.tile = idx;
    var pos = getTilePosition(idx);
    var pIdx = this.players.indexOf(player);
    var jAngle = (pIdx / 35) * Math.PI * 2;
    var jRad = player.isLocal ? 0 : 1.15;
    player.hopStartX = player.x;
    player.hopStartZ = player.z;
    player.hopTargetX = pos.x + Math.cos(jAngle) * jRad;
    player.hopTargetZ = pos.z + Math.sin(jAngle) * jRad;
    player.hopProgress = 0;
  };

  Engine3D.prototype.enterBoardPhase = function () {
    this.roundState = 'board';
    this.loadScene('board');

    for (var i = 0; i < this.players.length; i++) {
      var p = this.players[i];
      p.blaster.visible = false;
      p.stunTimer = 0;
      p.vy = 0;
      p.y = 0;
      this.movePlayerToTile(p, p.tile);
      p.hopProgress = 1;
      p.x = p.hopTargetX;
      p.z = p.hopTargetZ;
      p.mesh.position.set(p.x, 0, p.z);
    }
  };

  Engine3D.prototype._placePlayersInArena = function (spreadRadius) {
    var r = spreadRadius || 4.6;
    for (var i = 0; i < this.players.length; i++) {
      var p = this.players[i];
      var angle = (i / 35) * Math.PI * 2;
      var rad = p.isLocal ? 0.5 : (1.5 + (i % 4) * (r / 4));
      p.x = Math.cos(angle) * rad;
      p.z = Math.sin(angle) * rad;
      p.y = 0;
      p.vy = 0;
      p.knockVx = 0;
      p.knockVz = 0;
      p.stunTimer = 0;
      p.grounded = true;
      p.mesh.position.set(p.x, 0, p.z);
    }
  };

  Engine3D.prototype.enterQuizMinigame = function (correctIndex) {
    this.roundState = 'quiz';
    this.currentCorrectIndex = correctIndex;
    this.loadScene('mg1_quiz');
    this._placePlayersInArena(4.6);

    for (var i = 0; i < this.players.length; i++) {
      var p = this.players[i];
      p.blaster.visible = false;
      if (p.isBot) {
        p.botChosenPlatform = Math.random() < 0.7
          ? correctIndex
          : (correctIndex + 1 + Math.floor(Math.random() * 3)) % 4;
        p.botThinkTimer = 0.25 + Math.random() * 1.4;
      }
    }
  };

  Engine3D.prototype.revealAnswer = function (correctIndex) {
    this.roundState = 'reveal';
    this.currentCorrectIndex = correctIndex;
    this.revealTimer = 0;
  };

  Engine3D.prototype.enterShooterMinigame = function () {
    this.roundState = 'shooter';
    this.loadScene('mg2_shooter');
    this._placePlayersInArena(11.5);

    for (var i = 0; i < this.players.length; i++) {
      this.players[i].blaster.visible = true;
    }
    this._spawnTargetOrbs(26);
  };

  Engine3D.prototype.setShooterQuizTarget = function (correctIndex) {
    this.currentCorrectIndex = correctIndex;
  };

  Engine3D.prototype._spawnTargetOrbs = function (count) {
    var THREE = global.THREE;
    for (var i = 0; i < count; i++) {
      var optIdx = i % 4;
      var group = new THREE.Group();
      var coreMat = new THREE.MeshStandardMaterial({
        color: LANE_COLORS[optIdx],
        emissive: LANE_COLORS[optIdx],
        emissiveIntensity: 0.55,
        metalness: 0.5,
        roughness: 0.2
      });
      var core = new THREE.Mesh(this.sharedGeo.droneCore, coreMat);
      var ring1 = new THREE.Mesh(this.sharedGeo.droneRing, this.sharedMat.droneRing);
      ring1.rotation.x = Math.PI / 3;
      group.add(core, ring1);

      var x = (Math.random() - 0.5) * (SHOOTER_HALF * 1.7);
      var z = (Math.random() - 0.5) * (SHOOTER_HALF * 1.7);
      group.position.set(x, 1.15, z);
      this.scenes.mg2_shooter.add(group);
      this.targets.push({
        group: group,
        ring: ring1,
        x: x,
        z: z,
        optionIdx: optIdx,
        points: optIdx === 0 ? 120 : 50,
        phase: Math.random() * Math.PI * 2
      });
    }
  };

  Engine3D.prototype.enterRunnerMinigame = function () {
    this.roundState = 'runner';
    this.loadScene('mg3_runner');

    for (var i = 0; i < this.players.length; i++) {
      var p = this.players[i];
      p.blaster.visible = false;
      p.stunTimer = 0;
      p.lane = i % 4;
      p.x = LANE_X[p.lane];
      p.z = p.isLocal ? 2.5 : (0 - (i % 5) * 1.4);
      p.y = 0;
      p.vy = 0;
      p.grounded = true;
      p.mesh.rotation.y = Math.PI;
      p.mesh.position.set(p.x, 0, p.z);
    }
  };

  Engine3D.prototype.spawnRunnerObstacle = function () {
    var lane = Math.floor(Math.random() * 4);
    var mesh = new global.THREE.Mesh(this.sharedGeo.obstacle, this.sharedMat.obstacle);
    mesh.position.set(LANE_X[lane], 0.58, -115);
    this.scenes.mg3_runner.add(mesh);
    this.runnerObstacles.push({ mesh: mesh, lane: lane, z: -115, hit: false });
  };

  Engine3D.prototype.spawnRunnerGate = function (correctIndex) {
    var THREE = global.THREE;
    var group = new THREE.Group();
    group.position.set(0, 0, -130);

    for (var l = 0; l < 4; l++) {
      var arch = new THREE.Mesh(
        new THREE.BoxGeometry(3.3, 3.4, 0.6),
        new THREE.MeshStandardMaterial({
          color: LANE_COLORS[l],
          emissive: LANE_COLORS[l],
          emissiveIntensity: 0.35,
          transparent: true,
          opacity: 0.85
        })
      );
      arch.position.set(LANE_X[l], 1.7, 0);
      group.add(arch);

      var spr = new THREE.Sprite(this.laneLabelMaterials[l]);
      spr.scale.set(2.0, 2.0, 1);
      spr.position.set(LANE_X[l], 4.0, 0.4);
      group.add(spr);
    }

    this.scenes.mg3_runner.add(group);
    this.runnerGates.push({ group: group, z: -130, correctIndex: correctIndex, resolved: false });

    for (var i = 0; i < this.players.length; i++) {
      var p = this.players[i];
      if (p.isBot) {
        p.lane = Math.random() < 0.72 ? correctIndex : Math.floor(Math.random() * 4);
      }
    }
  };

  Engine3D.prototype.enterStarRushMinigame = function () {
    this.roundState = 'starrush';
    this.loadScene('mg4_stars');
    this._placePlayersInArena(10.0);

    for (var i = 0; i < this.players.length; i++) {
      this.players[i].blaster.visible = false;
    }
    this.spawnStars(26);
  };

  Engine3D.prototype.spawnStars = function (count) {
    var THREE = global.THREE;
    for (var i = 0; i < count; i++) {
      var isRainbow = i % 5 === 0;
      var mesh = new THREE.Mesh(this.sharedGeo.star, isRainbow ? this.sharedMat.starRainbow : this.sharedMat.starGold);
      var a = Math.random() * Math.PI * 2;
      var r = Math.random() * (ISLAND_RADIUS - 2.2);
      var x = Math.cos(a) * r;
      var z = Math.sin(a) * r;
      mesh.position.set(x, 0.9, z);
      this.scenes.mg4_stars.add(mesh);
      this.stars.push({ mesh: mesh, x: x, z: z, points: isRainbow ? 150 : 60, phase: Math.random() * Math.PI * 2 });
    }
  };

  Engine3D.prototype.spawnBombs = function (count) {
    var THREE = global.THREE;
    for (var i = 0; i < (count || 4); i++) {
      var a = Math.random() * Math.PI * 2;
      var r = Math.random() * (ISLAND_RADIUS - 2.5);
      var x = Math.cos(a) * r;
      var z = Math.sin(a) * r;
      var group = new THREE.Group();
      group.position.set(x, 0.08, z);

      var ring = new THREE.Mesh(this.sharedGeo.bombRing, this.sharedMat.bombRing);
      ring.rotation.x = -Math.PI / 2;
      var fill = new THREE.Mesh(this.sharedGeo.bombFill, this.sharedMat.bombFill);
      fill.rotation.x = -Math.PI / 2;
      var sphere = new THREE.Mesh(this.sharedGeo.bombSphere, this.sharedMat.bombSphere);
      sphere.position.y = 12;

      group.add(ring, fill, sphere);
      this.scenes.mg4_stars.add(group);
      this.bombs.push({ group: group, sphere: sphere, x: x, z: z, fuse: 2.1 });
    }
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
      var wasPressed = this.input[key];
      this.input[key] = Boolean(pressed);
      if (pressed && !wasPressed && this.activeScene === 'mg3_runner' && this.localPlayer) {
        if (key === 'left') this.localPlayer.lane = Math.max(0, this.localPlayer.lane - 1);
        if (key === 'right') this.localPlayer.lane = Math.min(3, this.localPlayer.lane + 1);
      }
      if (pressed && (key === 'up' || key === 'down' || key === 'left' || key === 'right')) {
        this.input.autoTargetPlatform = null;
      }
    }
  };

  Engine3D.prototype.steerToPlatform = function (platformIndex) {
    if (platformIndex < 0 || platformIndex > 3) return;
    if (this.activeScene === 'mg3_runner' && this.localPlayer) {
      this.localPlayer.lane = platformIndex;
      return;
    }
    this.input.autoTargetPlatform = platformIndex;
  };

  Engine3D.prototype.triggerJump = function () {
    var p = this.localPlayer;
    if (!p || !p.grounded || this.activeScene === 'board') return false;
    p.vy = JUMP_VELOCITY;
    p.grounded = false;
    this._spawnParticles(p.x, p.y + 0.1, p.z, 0xffffff, 6);
    return true;
  };

  Engine3D.prototype.triggerDash = function () {
    var p = this.localPlayer;
    if (!p || p.dashCooldown > 0 || this.activeScene === 'board' || this.activeScene === 'mg3_runner') return false;
    p.dashTimer = 0.2;
    p.dashCooldown = 1.4;
    this._spawnParticles(p.x, p.y + 0.5, p.z, 0x38bdf8, 10);
    return true;
  };

  Engine3D.prototype.triggerBump = function () {
    var p = this.localPlayer;
    if (!p || p.bumpCooldown > 0 || this.activeScene === 'board' || this.activeScene === 'mg3_runner') return false;
    p.bumpCooldown = 1.25;
    this._spawnParticles(p.x, p.y + 0.6, p.z, 0xfacc15, 10);
    var radius = 2.7;
    for (var i = 0; i < this.players.length; i++) {
      var target = this.players[i];
      if (target === p) continue;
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

  Engine3D.prototype.triggerShoot = function (shooter) {
    var p = shooter || this.localPlayer;
    if (!p || p.shootCooldown > 0 || this.activeScene !== 'mg2_shooter') return false;
    p.shootCooldown = 0.28;
    p.blasterRecoil = 0.14;

    var dx = p.facingX || 0;
    var dz = p.facingZ || 1;
    var mag = Math.sqrt(dx * dx + dz * dz) || 1;
    dx /= mag;
    dz /= mag;

    var bolt = new global.THREE.Mesh(this.sharedGeo.bolt, p.isLocal ? this.sharedMat.boltLocal : this.sharedMat.boltBot);
    bolt.position.set(p.x + dx * 0.6, 0.85, p.z + dz * 0.6);
    this.scenes.mg2_shooter.add(bolt);

    this.bolts.push({ mesh: bolt, owner: p, x: bolt.position.x, z: bolt.position.z, vx: dx * 28, vz: dz * 28, life: 1.4 });
    return true;
  };

  Engine3D.prototype._spawnParticles = function (x, y, z, colorHex, count) {
    var spawned = 0;
    var targetCount = count || 8;
    for (var i = 0; i < this.particlePool.length && spawned < targetCount; i++) {
      var pt = this.particlePool[i];
      if (pt.active) continue;
      pt.active = true;
      pt.life = 0.55;
      pt.vx = (Math.random() - 0.5) * 8;
      pt.vy = Math.random() * 6 + 2;
      pt.vz = (Math.random() - 0.5) * 8;
      pt.mat.color.setHex(colorHex);
      pt.mesh.position.set(x, y, z);
      pt.mesh.scale.setScalar(1);
      pt.mesh.visible = true;
      spawned++;
    }
  };

  Engine3D.prototype.getAlivePlayers = function () {
    return this.players;
  };

  Engine3D.prototype.getQuizCorrectPlayers = function () {
    var cPlat = PLATFORM_CONFIG[this.currentCorrectIndex];
    if (!cPlat) return [];
    return this.players.filter(function (p) {
      return p.y > -2 &&
        Math.abs(p.x - cPlat.x) <= PLATFORM_HALF + 0.4 &&
        Math.abs(p.z - cPlat.z) <= PLATFORM_HALF + 0.4;
    });
  };

  Engine3D.prototype.getRankedPlayers = function () {
    return this.players.slice().sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      return b.trophies - a.trophies;
    });
  };

  Engine3D.prototype._isOnGroundAt = function (x, z) {
    if (this.activeScene === 'mg2_shooter') {
      return Math.abs(x) <= SHOOTER_HALF && Math.abs(z) <= SHOOTER_HALF;
    }
    if (this.activeScene === 'mg4_stars') {
      return x * x + z * z <= ISLAND_RADIUS * ISLAND_RADIUS;
    }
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
        if (proj >= HUB_RADIUS - 0.8 && proj <= len && perp <= 2.2) return true;
      }
    }
    return false;
  };

  Engine3D.prototype._updateBoardScene = function (dt, nowSec) {
    if (this.boardMonument) {
      this.boardMonument.rotation.y += 1.1 * dt;
      this.boardMonument.position.y = 3.6 + Math.sin(nowSec * 2) * 0.25;
    }
    for (var t = 0; t < this.tileOrnaments.length; t++) {
      var orn = this.tileOrnaments[t];
      orn.mesh.rotation.y += 1.5 * dt;
      orn.mesh.position.y = orn.baseY + Math.sin(nowSec * 2.5 + orn.phase) * 0.14;
    }
  };

  Engine3D.prototype._updateQuizScene = function (dt) {
    if (this.roundState !== 'reveal') return;
    this.revealTimer += dt;
    for (var i = 0; i < this.platforms.length; i++) {
      var plat = this.platforms[i];
      if (i !== this.currentCorrectIndex) {
        if (this.revealTimer < 0.55) {
          plat.group.position.x = plat.x + (Math.random() - 0.5) * 0.35;
          plat.group.position.z = plat.z + (Math.random() - 0.5) * 0.35;
        } else {
          plat.dropped = true;
          plat.dropVel -= 26 * dt;
          plat.group.position.y += plat.dropVel * dt;
          plat.group.rotation.x += 0.4 * dt;
        }
      }
    }
  };

  Engine3D.prototype._updateShooterScene = function (dt, nowSec) {
    var mult = this.scoreMultiplier || 1;
    for (var t = 0; t < this.targets.length; t++) {
      var orb = this.targets[t];
      orb.ring.rotation.y += 3.0 * dt;
      orb.ring.rotation.z += 1.8 * dt;
      orb.group.position.y = 1.15 + Math.sin(nowSec * 3 + orb.phase) * 0.25;
    }

    for (var i = this.bolts.length - 1; i >= 0; i--) {
      var b = this.bolts[i];
      b.life -= dt;
      b.x += b.vx * dt;
      b.z += b.vz * dt;
      b.mesh.position.set(b.x, 0.85, b.z);

      var hit = false;
      for (var j = 0; j < this.targets.length; j++) {
        var tg = this.targets[j];
        var dx = b.x - tg.x;
        var dz = b.z - tg.z;
        if (dx * dx + dz * dz < 1.1) {
          var isCrit = (this.currentCorrectIndex >= 0 && tg.optionIdx === this.currentCorrectIndex);
          b.owner.score += (isCrit ? 200 : tg.points) * mult;
          this._spawnParticles(tg.x, 1.15, tg.z, isCrit ? 0x22c55e : 0xfacc15, 10);
          if (b.owner.isLocal && isCrit && typeof this.callbacks.onShooterQuizHit === 'function') {
            this.callbacks.onShooterQuizHit(b.owner, true);
          } else if (b.owner.isLocal && typeof this.callbacks.onStarCollected === 'function') {
            this.callbacks.onStarCollected(b.owner);
          }
          tg.x = (Math.random() - 0.5) * (SHOOTER_HALF * 1.7);
          tg.z = (Math.random() - 0.5) * (SHOOTER_HALF * 1.7);
          tg.group.position.set(tg.x, 1.15, tg.z);
          hit = true;
          break;
        }
      }

      if (!hit) {
        for (var pIdx = 0; pIdx < this.players.length; pIdx++) {
          var rp = this.players[pIdx];
          if (rp === b.owner) continue;
          var pdx = b.x - rp.x;
          var pdz = b.z - rp.z;
          if (pdx * pdx + pdz * pdz < 0.75) {
            b.owner.score += 30 * mult;
            rp.knockVx += b.vx * 0.25;
            rp.knockVz += b.vz * 0.25;
            this._spawnParticles(rp.x, 1.0, rp.z, 0x38bdf8, 6);
            hit = true;
            break;
          }
        }
      }

      if (hit || b.life <= 0) {
        this.scenes.mg2_shooter.remove(b.mesh);
        this.bolts.splice(i, 1);
      }
    }
  };

  Engine3D.prototype._updateRunnerScene = function (dt) {
    var speed = this.runnerSpeed;
    var mult = this.scoreMultiplier || 1;

    for (var s = 0; s < this.runnerStripes.length; s++) {
      var st = this.runnerStripes[s];
      st.position.z += speed * dt;
      if (st.position.z > 15) st.position.z -= 198;
    }

    for (var b = 0; b < this.runnerSkyline.length; b++) {
      var bldg = this.runnerSkyline[b];
      bldg.position.z += speed * 0.65 * dt;
      if (bldg.position.z > 20) bldg.position.z -= 196;
    }

    for (var o = this.runnerObstacles.length - 1; o >= 0; o--) {
      var ob = this.runnerObstacles[o];
      ob.z += speed * dt;
      ob.mesh.position.z = ob.z;
      if (!ob.hit) {
        for (var pIdx = 0; pIdx < this.players.length; pIdx++) {
          var p = this.players[pIdx];
          if (p.lane === ob.lane && Math.abs(p.z - ob.z) < 0.9 && p.y < 0.95) {
            p.stunTimer = 0.7;
            this._spawnParticles(p.x, 0.8, p.z, 0xef4444, 6);
            if (p.isBot && Math.random() < 0.5) p.vy = JUMP_VELOCITY;
          }
        }
      }
      if (ob.z > 18) {
        this.scenes.mg3_runner.remove(ob.mesh);
        this.runnerObstacles.splice(o, 1);
      }
    }

    for (var g = this.runnerGates.length - 1; g >= 0; g--) {
      var gt = this.runnerGates[g];
      gt.z += speed * dt;
      gt.group.position.z = gt.z;
      if (!gt.resolved && gt.z >= 1.5) {
        gt.resolved = true;
        for (var k = 0; k < this.players.length; k++) {
          var pl = this.players[k];
          if (pl.lane === gt.correctIndex) {
            pl.score += 300 * mult;
            if (pl.isLocal) {
              this._spawnParticles(pl.x, 1.8, pl.z, 0x22c55e, 14);
              if (typeof this.callbacks.onRunnerGateResult === 'function') {
                this.callbacks.onRunnerGateResult(true);
              }
            }
          } else {
            pl.stunTimer = 0.7;
            if (pl.isLocal && typeof this.callbacks.onRunnerGateResult === 'function') {
              this.callbacks.onRunnerGateResult(false);
            }
          }
        }
      }
      if (gt.z > 20) {
        this.scenes.mg3_runner.remove(gt.group);
        this.runnerGates.splice(g, 1);
      }
    }
  };

  Engine3D.prototype._updateStarsScene = function (dt, nowSec) {
    var mult = this.scoreMultiplier || 1;
    for (var i = 0; i < this.stars.length; i++) {
      var st = this.stars[i];
      st.mesh.rotation.y += 2.8 * dt;
      st.mesh.position.y = 0.9 + Math.sin(nowSec * 3.5 + st.phase) * 0.22;
      for (var pIdx = 0; pIdx < this.players.length; pIdx++) {
        var p = this.players[pIdx];
        var dx = p.x - st.x;
        var dz = p.z - st.z;
        if (dx * dx + dz * dz < 1.75) {
          p.score += st.points * mult;
          this._spawnParticles(st.x, 1.0, st.z, 0xfacc15, 8);
          if (p.isLocal && typeof this.callbacks.onStarCollected === 'function') {
            this.callbacks.onStarCollected(p);
          }
          var a = Math.random() * Math.PI * 2;
          var r = Math.random() * (ISLAND_RADIUS - 2.2);
          st.x = Math.cos(a) * r;
          st.z = Math.sin(a) * r;
          st.mesh.position.set(st.x, 0.9, st.z);
          break;
        }
      }
    }

    for (var bIdx = this.bombs.length - 1; bIdx >= 0; bIdx--) {
      var b = this.bombs[bIdx];
      b.fuse -= dt;
      b.sphere.position.y = Math.max(0.5, (b.fuse / 2.1) * 12);
      if (b.fuse <= 0) {
        this._spawnParticles(b.x, 0.8, b.z, 0xef4444, 14);
        for (var j = 0; j < this.players.length; j++) {
          var pl = this.players[j];
          var bdx = pl.x - b.x;
          var bdz = pl.z - b.z;
          var dist = Math.sqrt(bdx * bdx + bdz * bdz);
          if (dist < 2.8) {
            if (pl.shielded) {
              pl.shielded = false;
            } else {
              pl.score = Math.max(0, pl.score - 40);
              var nx = dist > 0.01 ? bdx / dist : 1;
              var nz = dist > 0.01 ? bdz / dist : 0;
              pl.knockVx += nx * 15;
              pl.knockVz += nz * 15;
              pl.vy = 6.0;
              pl.grounded = false;
            }
          }
        }
        this.scenes.mg4_stars.remove(b.group);
        this.bombs.splice(bIdx, 1);
      }
    }
  };

  Engine3D.prototype._animateCharacter = function (p, isMoving, dt, nowSec) {
    var rig = p.visualRig;
    if (!rig) return;

    p.flameL.visible = p.dashTimer > 0;
    p.flameR.visible = p.dashTimer > 0;

    if (p.blasterRecoil > 0) {
      p.blasterRecoil = Math.max(0, p.blasterRecoil - dt);
      p.blaster.position.z = 0.32 - p.blasterRecoil * 1.1;
    }

    if (p.landSquashTimer > 0) {
      p.landSquashTimer = Math.max(0, p.landSquashTimer - dt);
      rig.scale.set(1.14, 0.86, 1.14);
    } else if (!p.grounded) {
      rig.scale.set(0.9, 1.14, 0.9);
    } else {
      rig.scale.set(1, 1, 1);
    }

    if (p.stunTimer > 0) {
      rig.rotation.z = Math.sin(nowSec * 30) * 0.22;
    } else {
      rig.rotation.z = 0;
    }

    if (isMoving) {
      var swing = Math.sin(nowSec * 14) * 0.65;
      p.leftArm.rotation.x = swing;
      p.rightArm.rotation.x = -swing;
      p.leftLeg.rotation.x = -swing;
      p.rightLeg.rotation.x = swing;
      rig.position.y = Math.abs(Math.sin(nowSec * 14)) * 0.08;
    } else {
      p.leftArm.rotation.x = 0;
      p.rightArm.rotation.x = 0;
      p.leftLeg.rotation.x = 0;
      p.rightLeg.rotation.x = 0;
      rig.position.y = Math.sin(nowSec * 3) * 0.03;
    }
  };

  Engine3D.prototype._updatePlayers = function (dt, nowSec) {
    var leader = this.getRankedPlayers()[0];

    for (var i = 0; i < this.players.length; i++) {
      var p = this.players[i];
      p.crown.visible = (p === leader && (p.trophies > 0 || p.score > 0));
      if (p.stunTimer > 0) p.stunTimer = Math.max(0, p.stunTimer - dt);
      if (p.dashCooldown > 0) p.dashCooldown = Math.max(0, p.dashCooldown - dt);
      if (p.dashTimer > 0) p.dashTimer = Math.max(0, p.dashTimer - dt);
      if (p.bumpCooldown > 0) p.bumpCooldown = Math.max(0, p.bumpCooldown - dt);
      if (p.shootCooldown > 0) p.shootCooldown = Math.max(0, p.shootCooldown - dt);

      if (this.activeScene === 'board') {
        if (p.hopProgress < 1) {
          p.hopProgress = Math.min(1, p.hopProgress + dt * 2.4);
          p.x = p.hopStartX + (p.hopTargetX - p.hopStartX) * p.hopProgress;
          p.z = p.hopStartZ + (p.hopTargetZ - p.hopStartZ) * p.hopProgress;
          p.y = Math.sin(p.hopProgress * Math.PI) * 1.6;
          p.mesh.position.set(p.x, p.y, p.z);
          this._animateCharacter(p, true, dt, nowSec);
        } else {
          this._animateCharacter(p, false, dt, nowSec);
        }
        continue;
      }

      if (this.activeScene === 'mg3_runner') {
        var targetX = LANE_X[p.lane];
        p.x += (targetX - p.x) * Math.min(1, dt * 14);
        if (!p.grounded || p.vy > 0) {
          p.vy += GRAVITY * dt;
          p.y += p.vy * dt;
          if (p.y <= 0) { p.y = 0; p.vy = 0; p.grounded = true; p.landSquashTimer = 0.12; }
        }
        p.mesh.position.set(p.x, p.y, p.z);
        this._animateCharacter(p, p.stunTimer <= 0, dt, nowSec);
        continue;
      }

      var moveX = 0;
      var moveZ = 0;

      if (p.isLocal && p.stunTimer <= 0) {
        if (this.input.autoTargetPlatform !== null && this.activeScene === 'mg1_quiz') {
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
      } else if (p.isBot && p.stunTimer <= 0) {
        p.botThinkTimer -= dt;
        if (this.activeScene === 'mg1_quiz' && p.botChosenPlatform >= 0 && p.botThinkTimer <= 0) {
          var bp = PLATFORM_CONFIG[p.botChosenPlatform];
          var bdx = bp.x + ((i % 5) - 2) * 1.5 - p.x;
          var bdz = bp.z + ((Math.floor(i / 5) % 5) - 2) * 1.5 - p.z;
          var bd = Math.sqrt(bdx * bdx + bdz * bdz);
          if (bd > 1.0) { moveX = bdx / bd; moveZ = bdz / bd; }
        } else if (this.activeScene === 'mg2_shooter' && this.targets.length > 0) {
          var tgt = this.targets[i % this.targets.length];
          var odx = tgt.x - p.x;
          var odz = tgt.z - p.z;
          var od = Math.sqrt(odx * odx + odz * odz);
          if (od > 2.5) { moveX = odx / od; moveZ = odz / od; }
          if (od < 12.5 && p.shootCooldown <= 0 && Math.random() < 0.06) {
            p.facingX = odx / (od || 1);
            p.facingZ = odz / (od || 1);
            this.triggerShoot(p);
          }
        } else if (this.activeScene === 'mg4_stars' && this.stars.length > 0) {
          var star = this.stars[i % this.stars.length];
          var sdx = star.x - p.x;
          var sdz = star.z - p.z;
          var sd = Math.sqrt(sdx * sdx + sdz * sdz);
          if (sd > 0.3) { moveX = sdx / sd; moveZ = sdz / sd; }
        }
      }

      var mag = Math.sqrt(moveX * moveX + moveZ * moveZ);
      if (mag > 0.001) {
        moveX /= mag;
        moveZ /= mag;
        p.facingX = moveX;
        p.facingZ = moveZ;
        p.mesh.rotation.y = Math.atan2(moveX, moveZ);
      }

      var speedMult = p.dashTimer > 0 ? 2.45 : 1.0;
      p.x += (moveX * MOVE_SPEED * speedMult + p.knockVx) * dt;
      p.z += (moveZ * MOVE_SPEED * speedMult + p.knockVz) * dt;
      p.knockVx *= Math.pow(0.05, dt);
      p.knockVz *= Math.pow(0.05, dt);

      var wasGrounded = p.grounded;
      var onGround = this._isOnGroundAt(p.x, p.z);
      if (onGround && p.y >= -0.2 && p.y <= 0.25 && p.vy <= 0) {
        p.y = 0;
        p.vy = 0;
        p.grounded = true;
        if (!wasGrounded) p.landSquashTimer = 0.12;
      } else {
        p.grounded = false;
        p.vy += GRAVITY * dt;
        p.y += p.vy * dt;
      }

      if (p.y < VOID_Y) {
        p.x = (Math.random() - 0.5) * 3;
        p.z = (Math.random() - 0.5) * 3;
        p.y = 4;
        p.vy = 0;
        p.knockVx = 0;
        p.knockVz = 0;
        p.stunTimer = 0.6;
        this._spawnParticles(p.x, 1.0, p.z, 0x38bdf8, 10);
      }

      p.mesh.position.set(p.x, p.y, p.z);
      this._animateCharacter(p, mag > 0.05, dt, nowSec);
    }
  };

  Engine3D.prototype._updateParticles = function (dt) {
    for (var i = 0; i < this.particlePool.length; i++) {
      var pt = this.particlePool[i];
      if (!pt.active) continue;
      pt.life -= dt;
      if (pt.life <= 0) {
        pt.active = false;
        pt.mesh.visible = false;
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
    var desiredY = 46;
    var desiredZ = 52;
    var lookX = 0;
    var lookY = 0;
    var lookZ = 1;

    if (this.activeScene === 'mg3_runner') {
      var lp = this.localPlayer;
      var rx = lp ? lp.x * 0.45 : 0;
      desiredX = rx;
      desiredY = 7.5;
      desiredZ = 13.8;
      lookX = rx * 0.6;
      lookY = 1.2;
      lookZ = -28;
    } else if (this.activeScene !== 'board') {
      var target = this.localPlayer;
      var bound = this.activeScene === 'mg1_quiz' ? 10 : 12;
      var tx = target ? clamp(target.x * 0.6, -bound, bound) : 0;
      var tz = target ? clamp(target.z * 0.6, -bound, bound) : 0;
      desiredX = tx;
      desiredY = this.activeScene === 'mg1_quiz' ? 22.5 : (this.activeScene === 'mg2_shooter' ? 20.5 : 21.0);
      desiredZ = tz + (this.activeScene === 'mg1_quiz' ? 24.5 : (this.activeScene === 'mg2_shooter' ? 23.0 : 23.5));
      lookX = tx;
      lookZ = tz - 1.2;
    }

    var lerp = 1 - Math.pow(0.015, dt);
    this.camera.position.x += (desiredX - this.camera.position.x) * lerp;
    this.camera.position.y += (desiredY - this.camera.position.y) * lerp;
    this.camera.position.z += (desiredZ - this.camera.position.z) * lerp;
    this.camera.lookAt(lookX, lookY, lookZ);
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
      var nowSec = now / 1000;

      if (self.activeScene === 'board') self._updateBoardScene(dt, nowSec);
      else if (self.activeScene === 'mg1_quiz') self._updateQuizScene(dt);
      else if (self.activeScene === 'mg2_shooter') self._updateShooterScene(dt, nowSec);
      else if (self.activeScene === 'mg3_runner') self._updateRunnerScene(dt);
      else if (self.activeScene === 'mg4_stars') self._updateStarsScene(dt, nowSec);

      self._updatePlayers(dt, nowSec);
      self._updateParticles(dt);
      self._updateCamera(dt);

      if (self.cloudsGroup.visible) {
        for (var c = 0; c < self.clouds.length; c++) {
          var cl = self.clouds[c];
          cl.angle += cl.speed * dt;
          cl.mesh.position.x = Math.cos(cl.angle) * cl.dist;
          cl.mesh.position.z = Math.sin(cl.angle) * cl.dist;
        }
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
