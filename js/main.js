(function (global) {
  'use strict';

  var BOARD_TURN_SEC = 16;
  var QUIZ_WAVE_SEC = 16;
  var STAR_RUSH_SEC = 18;
  var FINAL_RING_SEC = 20;
  var REVEAL_PAUSE_MS = 2800;

  var AudioCtx = global.AudioContext || global.webkitAudioContext;
  var audioCtx = null;
  var soundEnabled = true;

  function playTone(freq, dur, type, gainVal, endFreq) {
    if (!soundEnabled || !AudioCtx) return;
    if (!audioCtx) {
      try { audioCtx = new AudioCtx(); } catch (e) { return; }
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(function () {});
    }
    var now = audioCtx.currentTime;
    var osc = audioCtx.createOscillator();
    var gain = audioCtx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, now + dur);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(gainVal || 0.14, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  var sfx = {
    jump: function () { playTone(320, 0.14, 'sine', 0.13, 620); },
    dash: function () { playTone(520, 0.16, 'triangle', 0.12, 240); },
    bump: function () { playTone(160, 0.15, 'sawtooth', 0.13, 90); },
    dice: function () { playTone(440, 0.1, 'triangle', 0.12, 660); },
    star: function () { playTone(880, 0.12, 'sine', 0.12, 1180); },
    elim: function () { playTone(360, 0.35, 'sawtooth', 0.12, 110); },
    tick: function () { playTone(880, 0.04, 'sine', 0.07, 740); },
    correct: function () {
      playTone(523.25, 0.12, 'triangle', 0.15);
      setTimeout(function () { playTone(659.25, 0.12, 'triangle', 0.15); }, 80);
      setTimeout(function () { playTone(783.99, 0.22, 'sine', 0.18); }, 160);
    },
    fanfare: function () {
      var seq = [523.25, 659.25, 783.99, 1046.5];
      for (var i = 0; i < seq.length; i++) {
        (function (f, d) {
          setTimeout(function () { playTone(f, 0.28, 'triangle', 0.18); }, d);
        })(seq[i], i * 110);
      }
    }
  };

  function $(id) {
    return document.getElementById(id);
  }

  function isTouchDevice() {
    return ('ontouchstart' in global) || (navigator.maxTouchPoints > 0);
  }

  var engine = null;
  var controlMode = 'auto';
  var fpsMode = 'auto';
  var gameActive = false;

  var currentStageIdx = 0; // 0..3 (4 stages)
  var wavesPerStage = 2;
  var currentWave = 0;
  var matchSecondsLeft = 15 * 60;
  var matchTimerId = null;
  var phaseTimerId = null;
  var subIntervalId = null;
  var phaseTimeoutId = null;
  var phaseSecondsLeft = 0;

  var localRolledThisTurn = false;
  var localDoubleDiceActive = false;
  var spectatorCooldown = false;
  var questionCursor = 0;

  function applyControlMode(mode) {
    controlMode = mode || 'auto';
    var effective = controlMode === 'auto' ? (isTouchDevice() ? 'mobile' : 'pc') : controlMode;

    var pcEl = $('pc-keybinds');
    var mobEl = $('mobile-controls');
    if (pcEl) pcEl.classList.toggle('hidden', effective !== 'pc');
    if (mobEl) mobEl.classList.toggle('hidden', effective !== 'mobile');

    var sel = $('select-controls');
    if (sel && sel.value !== controlMode) sel.value = controlMode;

    var btn = $('btn-toggle-controls');
    if (btn) btn.textContent = effective === 'mobile' ? '📱 Mobile' : '🎮 PC';
  }

  function applyFpsMode(mode) {
    fpsMode = mode || 'auto';
    if (engine) engine.setTargetFps(fpsMode);
    var sel = $('select-fps');
    if (sel && sel.value !== String(fpsMode)) sel.value = String(fpsMode);
    var btn = $('btn-toggle-fps');
    if (btn) btn.textContent = fpsMode === 'auto' ? '⚡ Auto' : ('⚡ ' + fpsMode + ' FPS');
  }

  function formatMMSS(totalSec) {
    var s = Math.max(0, Math.floor(totalSec));
    var m = Math.floor(s / 60);
    var rem = s % 60;
    return (m < 10 ? '0' + m : String(m)) + ':' + (rem < 10 ? '0' + rem : String(rem));
  }

  function updateAliveHUD() {
    var alive = engine.getAlivePlayers();
    var total = engine.players.length || 35;
    var el = $('hud-alive');
    if (el) el.textContent = '👥 Sống sót: ' + alive.length + '/' + total;

    var lp = engine.localPlayer;
    var specBtn = $('btn-spectator-action');
    if (specBtn) {
      specBtn.classList.toggle('hidden', !gameActive || !lp || lp.alive);
    }
  }

  function updateBoardHUD() {
    var lp = engine.localPlayer;
    if (lp && $('player-stats-pill')) {
      $('player-stats-pill').textContent =
        '🏆 Cúp: ' + lp.trophies + ' • ⭐ Điểm: ' + lp.score + ' • Ô #' + (lp.tile + 1) +
        (lp.shielded ? ' • 🛡️' : '');
    }

    var itemsCatalog = (global.BR_QUESTIONS && global.BR_QUESTIONS.items) || [];
    for (var slot = 0; slot < 2; slot++) {
      var btn = $('btn-item-' + slot);
      if (!btn) continue;
      if (lp && lp.items[slot]) {
        var itemId = lp.items[slot];
        var found = itemsCatalog.find(function (it) { return it.id === itemId; });
        btn.textContent = found ? (found.icon + ' ' + found.name) : ('🎁 ' + itemId);
        btn.disabled = false;
      } else {
        btn.textContent = '🎁 Trống';
        btn.disabled = true;
      }
    }

    var lb = $('mini-leaderboard');
    if (lb) {
      var ranked = engine.getRankedPlayers().slice(0, 5);
      var html = '<div class="lb-title">Top 5 Dẫn Đầu</div>';
      for (var i = 0; i < ranked.length; i++) {
        var r = ranked[i];
        html +=
          '<div class="lb-row">' +
            '<span>' + (i + 1) + '. ' + r.name + (r.isLocal ? ' (Bạn)' : '') + '</span>' +
            '<strong>🏆' + r.trophies + ' ⭐' + r.score + '</strong>' +
          '</div>';
      }
      lb.innerHTML = html;
    }
  }

  function startMatch(playerName, remotePlayers) {
    $('lobby-overlay').classList.remove('active');
    $('victory-overlay').classList.remove('active');

    var durMin = parseInt($('select-duration').value, 10) || 15;
    wavesPerStage = durMin === 10 ? 1 : (durMin === 20 ? 3 : 2);
    matchSecondsLeft = durMin * 60;
    currentStageIdx = 0;
    currentWave = 0;
    questionCursor = 0;
    gameActive = true;

    engine.spawnBoardPlayers(playerName || 'Chiến Binh Đổi Mới', remotePlayers || []);
    engine.start();
    updateAliveHUD();
    updateBoardHUD();

    clearInterval(matchTimerId);
    $('hud-match-timer').textContent = '⏱ ' + formatMMSS(matchSecondsLeft);
    matchTimerId = setInterval(function () {
      if (!gameActive) return;
      matchSecondsLeft = Math.max(0, matchSecondsLeft - 1);
      $('hud-match-timer').textContent = '⏱ ' + formatMMSS(matchSecondsLeft);
    }, 1000);

    startStageBoardPhase();
  }

  function startStageBoardPhase() {
    if (!gameActive) return;
    if (currentStageIdx >= 4 || engine.getAlivePlayers().length <= 1) {
      endMatch();
      return;
    }

    var stageNames = [
      'GĐ 1/4 • Mini-game 1',
      'GĐ 2/4 • Mini-game 2',
      'GĐ 3/4 • Mini-game 3',
      'GĐ 4/4 • Chung Kết'
    ];
    $('hud-stage').textContent = stageNames[currentStageIdx] || 'Đấu Trường';
    $('hud-phase-badge').textContent = '🎲 Bàn Cờ';

    $('hud-board-controls').classList.remove('hidden');
    $('hud-question').classList.add('hidden');

    localRolledThisTurn = false;
    localDoubleDiceActive = false;
    $('btn-roll-dice').disabled = !engine.localPlayer || !engine.localPlayer.alive;
    $('dice-result-banner').textContent = 'Nhấn Tung Xúc Xắc (R) để di chuyển trên bàn cờ 30 ô!';

    engine.enterBoardPhase();
    updateBoardHUD();

    // Bots roll dice automatically with staggered timing
    var alive = engine.getAlivePlayers();
    for (var i = 0; i < alive.length; i++) {
      var p = alive[i];
      if (!p.isBot) continue;
      (function (bot) {
        setTimeout(function () {
          if (!gameActive || engine.roundState !== 'board') return;
          var roll = 1 + Math.floor(Math.random() * 6);
          applyBoardMove(bot, roll, false);
        }, 600 + Math.random() * 4000);
      })(p);
    }

    startPhaseCountdown(BOARD_TURN_SEC, function () {
      if (!localRolledThisTurn && engine.localPlayer && engine.localPlayer.alive) {
        rollLocalDice();
      }
      currentWave = 0;
      setTimeout(launchStageMinigame, 900);
    });
  }

  function applyBoardMove(player, steps, isLocal) {
    var nextTile = (player.tile + steps) % 30;
    engine.movePlayerToTile(player, nextTile);

    var tiles = (global.BR_QUESTIONS && global.BR_QUESTIONS.boardTiles) || [];
    var tileInfo = tiles[nextTile] || { type: 'quiz', label: 'Ô #' + (nextTile + 1) };
    var msg = 'Tung được ' + steps + ' → Ô #' + (nextTile + 1) + ' (' + tileInfo.label + ')';

    if (tileInfo.type === 'trophy') {
      player.trophies += 1;
      player.score += 150;
      msg += ' • +1 Cúp 🏆!';
    } else if (tileInfo.type === 'item') {
      var itemIds = ['double_dice', 'magnet', 'bomb', 'shield'];
      var picked = itemIds[Math.floor(Math.random() * itemIds.length)];
      if (player.items.length < 2) player.items.push(picked);
      player.score += 60;
      msg += ' • Nhận vật phẩm 🎁!';
    } else if (tileInfo.type === 'boost') {
      player.score += 120;
      msg += ' • +120 điểm 🚀!';
    } else if (tileInfo.type === 'trap') {
      if (player.shielded) {
        player.shielded = false;
        msg += ' • Khiên 🛡️ đỡ bẫy!';
      } else {
        player.score = Math.max(0, player.score - 80);
        msg += ' • -80 điểm ⚠️!';
      }
    } else {
      player.score += 80;
      msg += ' • +80 điểm!';
    }

    if (isLocal && $('dice-result-banner')) {
      $('dice-result-banner').textContent = msg;
      updateBoardHUD();
    }
  }

  function rollLocalDice() {
    if (localRolledThisTurn || engine.roundState !== 'board') return;
    var lp = engine.localPlayer;
    if (!lp || !lp.alive) return;

    localRolledThisTurn = true;
    $('btn-roll-dice').disabled = true;
    sfx.dice();

    var roll = 1 + Math.floor(Math.random() * 6);
    if (localDoubleDiceActive) {
      roll += 1 + Math.floor(Math.random() * 6);
      localDoubleDiceActive = false;
    }
    applyBoardMove(lp, roll, true);
  }

  function useLocalItem(slotIndex) {
    var lp = engine.localPlayer;
    if (!lp || !lp.alive || !lp.items[slotIndex]) return;
    var itemId = lp.items.splice(slotIndex, 1)[0];

    if (itemId === 'double_dice') {
      localDoubleDiceActive = true;
      $('dice-result-banner').textContent = '🎲 Đã kích hoạt Xúc Xắc Đôi cho lượt tung!';
    } else if (itemId === 'shield') {
      lp.shielded = true;
      $('dice-result-banner').textContent = '🛡️ Đã bật Khiên Bảo Vệ (đỡ 1 lần loại/bẫy)!';
    } else if (itemId === 'magnet') {
      lp.score += 120;
      $('dice-result-banner').textContent = '🧲 Nam Châm hút +120 điểm từ đối thủ!';
    } else if (itemId === 'bomb') {
      lp.score += 100;
      $('dice-result-banner').textContent = '💣 Đặt Bom phá rối đối thủ (+100 điểm)!';
    }
    sfx.correct();
    updateBoardHUD();
  }

  function getNextQuestion() {
    var qs = (global.BR_QUESTIONS && global.BR_QUESTIONS.questions) || [];
    if (qs.length === 0) {
      return {
        prompt: 'Đại hội XIII đặt mục tiêu đến năm 2045 Việt Nam trở thành nước gì?',
        options: ['Nước phát triển, thu nhập cao', 'Nước đang phát triển', 'Nước công nghiệp mới', 'Nước thu nhập trung bình'],
        answer: 0,
        explanation: 'Tầm nhìn 2045: Việt Nam trở thành nước phát triển, thu nhập cao.'
      };
    }
    var q = qs[questionCursor % qs.length];
    questionCursor++;
    return q;
  }

  function launchStageMinigame() {
    if (!gameActive) return;
    $('hud-board-controls').classList.add('hidden');
    clearInterval(subIntervalId);

    if (currentStageIdx === 0) {
      runQuizMinigameWave(false, 24);
    } else if (currentStageIdx === 1) {
      runStarRushMinigame(16);
    } else if (currentStageIdx === 2) {
      runQuizMinigameWave(true, 8);
    } else {
      runFinalRingMinigame();
    }
  }

  function runQuizMinigameWave(withBombs, targetSurvivors) {
    var q = getNextQuestion();
    $('hud-question').classList.remove('hidden');
    $('hud-phase-badge').textContent = withBombs
      ? '💣 Mưa Bom'
      : '❓ Bệ Đáp Án';

    showQuestionUI(q);
    engine.enterQuizMinigame(Number(q.answer));

    if (withBombs) {
      engine.spawnBombs(4);
      subIntervalId = setInterval(function () {
        if (gameActive && engine.roundState === 'quiz') {
          engine.spawnBombs(3);
        }
      }, 4500);
    }

    startPhaseCountdown(QUIZ_WAVE_SEC, function () {
      clearInterval(subIntervalId);
      revealQuestionUI(q);
      engine.revealAnswer(Number(q.answer));
      sfx.correct();

      var survivors = engine.getMinigameSurvivors();
      for (var i = 0; i < survivors.length; i++) {
        survivors[i].score += 200;
      }

      phaseTimeoutId = setTimeout(function () {
        currentWave++;
        if (currentWave < wavesPerStage) {
          runQuizMinigameWave(withBombs, targetSurvivors);
        } else {
          filterSurvivorsTo(targetSurvivors);
          currentStageIdx++;
          startStageBoardPhase();
        }
      }, REVEAL_PAUSE_MS);
    });
  }

  function runStarRushMinigame(targetSurvivors) {
    $('hud-question').classList.add('hidden');
    $('hud-phase-badge').textContent = '⭐ Săn Sao';
    engine.enterStarRushMinigame();

    startPhaseCountdown(STAR_RUSH_SEC, function () {
      var ranked = engine.getRankedPlayers();
      if (ranked[0]) ranked[0].trophies += 1;
      sfx.correct();
      filterSurvivorsTo(targetSurvivors);
      currentStageIdx++;
      startStageBoardPhase();
    });
  }

  function runFinalRingMinigame() {
    var q = getNextQuestion();
    $('hud-question').classList.remove('hidden');
    $('hud-phase-badge').textContent = '🔥 Vòng Bo';
    showQuestionUI(q);
    engine.enterQuizMinigame(Number(q.answer));

    var ringRadius = 17.5;
    engine.setSafeRingRadius(ringRadius);
    subIntervalId = setInterval(function () {
      if (!gameActive) return;
      ringRadius = Math.max(5.0, ringRadius - 0.65);
      engine.setSafeRingRadius(ringRadius);
    }, 1000);

    startPhaseCountdown(FINAL_RING_SEC, function () {
      clearInterval(subIntervalId);
      revealQuestionUI(q);
      engine.revealAnswer(Number(q.answer));
      sfx.correct();

      var survivors = engine.getMinigameSurvivors();
      for (var i = 0; i < survivors.length; i++) {
        survivors[i].score += 300;
        survivors[i].trophies += 1;
      }

      phaseTimeoutId = setTimeout(function () {
        filterSurvivorsTo(1);
        endMatch();
      }, REVEAL_PAUSE_MS);
    });
  }

  function filterSurvivorsTo(targetCount) {
    var alive = engine.getAlivePlayers();
    if (alive.length <= targetCount) {
      updateAliveHUD();
      return;
    }

    // Sort alive players by Trophies -> Score (and surviving current minigame first)
    alive.sort(function (a, b) {
      if (a.knockedOut !== b.knockedOut) return a.knockedOut ? 1 : -1;
      if (b.trophies !== a.trophies) return b.trophies - a.trophies;
      return b.score - a.score;
    });

    for (var i = targetCount; i < alive.length; i++) {
      var p = alive[i];
      if (p.shielded) {
        p.shielded = false;
        continue;
      }
      p.alive = false;
      p.mesh.visible = false;
      if (p.isLocal) sfx.elim();
    }

    updateAliveHUD();
  }

  function showQuestionUI(q) {
    $('q-text').textContent = q.prompt || '';
    for (var i = 0; i < 4; i++) {
      var optEl = $('q-opt-' + i);
      if (optEl) {
        optEl.classList.remove('correct', 'wrong');
        var label = optEl.querySelector('.opt-label');
        if (label) label.textContent = (q.options && q.options[i]) ? q.options[i] : '';
      }
    }
    $('q-feedback').textContent = '';
  }

  function revealQuestionUI(q) {
    var correctIdx = Number(q.answer);
    for (var i = 0; i < 4; i++) {
      var optEl = $('q-opt-' + i);
      if (optEl) optEl.classList.add(i === correctIdx ? 'correct' : 'wrong');
    }
    $('q-feedback').textContent = q.explanation || '';
  }

  function startPhaseCountdown(seconds, onComplete) {
    clearInterval(phaseTimerId);
    phaseSecondsLeft = seconds;
    updatePhaseTimerUI();
    phaseTimerId = setInterval(function () {
      if (!gameActive) return;
      phaseSecondsLeft--;
      updatePhaseTimerUI();
      if (phaseSecondsLeft > 0 && phaseSecondsLeft <= 4) sfx.tick();
      if (phaseSecondsLeft <= 0) {
        clearInterval(phaseTimerId);
        onComplete();
      }
    }, 1000);
  }

  function updatePhaseTimerUI() {
    var el = $('hud-timer');
    if (!el) return;
    el.textContent = Math.max(0, phaseSecondsLeft) + 's';
    el.classList.toggle('danger', phaseSecondsLeft <= 4);
  }

  function endMatch() {
    gameActive = false;
    clearInterval(matchTimerId);
    clearInterval(phaseTimerId);
    clearInterval(subIntervalId);
    clearTimeout(phaseTimeoutId);
    sfx.fanfare();

    var ranked = engine.getRankedPlayers();
    var winner = ranked[0];
    $('winner-name').textContent = winner ? winner.name : '---';

    var podium = $('podium-list');
    if (podium) {
      var html = '';
      var medals = ['🥇', '🥈', '🥉', '4️⃣', '5️⃣'];
      for (var i = 0; i < Math.min(5, ranked.length); i++) {
        var p = ranked[i];
        html +=
          '<div class="podium-row' + (i === 0 ? ' top-1' : '') + '">' +
            '<span>' + medals[i] + ' ' + p.name + (p.isLocal ? ' (Bạn)' : '') + '</span>' +
            '<strong>🏆 ' + p.trophies + ' Cúp • ⭐ ' + p.score + 'đ</strong>' +
          '</div>';
      }
      podium.innerHTML = html;
    }

    $('victory-overlay').classList.add('active');
  }

  function bindKeyboard() {
    document.addEventListener('keydown', function (e) {
      if (!gameActive) return;
      var tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'select' || tag === 'textarea') return;

      var k = e.key.toLowerCase();
      if (k === 'w' || e.key === 'ArrowUp') engine.setInput('up', true);
      else if (k === 's' || e.key === 'ArrowDown') engine.setInput('down', true);
      else if (k === 'a' || e.key === 'ArrowLeft') engine.setInput('left', true);
      else if (k === 'd' || e.key === 'ArrowRight') engine.setInput('right', true);
      else if (e.key === ' ') {
        e.preventDefault();
        if (engine.triggerJump()) sfx.jump();
      } else if (e.key === 'Shift') {
        if (engine.triggerDash()) sfx.dash();
      } else if (k === 'e') {
        if (engine.triggerBump()) sfx.bump();
      } else if (k === 'r') {
        rollLocalDice();
      } else if (k === 'q') {
        useLocalItem(0);
      } else if (k >= '1' && k <= '4') {
        engine.steerToPlatform(parseInt(k, 10) - 1);
      }
    });

    document.addEventListener('keyup', function (e) {
      if (!engine) return;
      var k = e.key.toLowerCase();
      if (k === 'w' || e.key === 'ArrowUp') engine.setInput('up', false);
      else if (k === 's' || e.key === 'ArrowDown') engine.setInput('down', false);
      else if (k === 'a' || e.key === 'ArrowLeft') engine.setInput('left', false);
      else if (k === 'd' || e.key === 'ArrowRight') engine.setInput('right', false);
    });
  }

  function bindTouchButton(id, onDown, onUp) {
    var btn = $(id);
    if (!btn) return;
    btn.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      onDown();
    });
    if (onUp) {
      btn.addEventListener('pointerup', onUp);
      btn.addEventListener('pointercancel', onUp);
      btn.addEventListener('pointerleave', onUp);
    }
  }

  function bindMobileControls() {
    bindTouchButton('btn-up', function () { engine.setInput('up', true); }, function () { engine.setInput('up', false); });
    bindTouchButton('btn-down', function () { engine.setInput('down', true); }, function () { engine.setInput('down', false); });
    bindTouchButton('btn-left', function () { engine.setInput('left', true); }, function () { engine.setInput('left', false); });
    bindTouchButton('btn-right', function () { engine.setInput('right', true); }, function () { engine.setInput('right', false); });

    bindTouchButton('btn-jump', function () { if (engine.triggerJump()) sfx.jump(); });
    bindTouchButton('btn-dash', function () { if (engine.triggerDash()) sfx.dash(); });
    bindTouchButton('btn-bump', function () { if (engine.triggerBump()) sfx.bump(); });
    bindTouchButton('btn-mobile-roll', rollLocalDice);
    bindTouchButton('btn-mobile-item', function () { useLocalItem(0); });

    for (var i = 0; i < 4; i++) {
      (function (idx) {
        bindTouchButton('btn-ans-' + idx, function () { engine.steerToPlatform(idx); });
      })(i);
    }
  }

  function renderOnlineRoster(roster) {
    var box = $('online-roster-box');
    if (!box) return;
    box.classList.remove('hidden');
    var names = roster.map(function (p) { return p.name + (p.isHost ? ' 👑' : ''); }).join(', ');
    box.textContent = 'Người chơi trong phòng (' + roster.length + '/35): ' + (names || 'Đang chờ...');
  }

  function init() {
    var canvas = $('game-canvas');
    engine = new global.Engine3D(canvas, {
      onStarCollected: function (player) {
        if (player.isLocal) sfx.star();
      },
      onFpsUpdate: function (fps, target) {
        var el = $('hud-fps');
        if (el) el.textContent = fps + ' FPS (' + (target === 'auto' ? 'Auto' : target) + ')';
      }
    });

    // Auto-fill room code if ?room=XXXX in URL
    if (global.GameNet) {
      var initialRoom = global.GameNet.getInitialRoomCode();
      if (initialRoom && $('input-room-code')) {
        $('input-room-code').value = initialRoom;
      }
    }

    applyControlMode('auto');
    applyFpsMode('auto');
    bindKeyboard();
    bindMobileControls();

    $('select-fps').addEventListener('change', function (e) { applyFpsMode(e.target.value); });
    $('select-controls').addEventListener('change', function (e) { applyControlMode(e.target.value); });

    $('btn-toggle-controls').addEventListener('click', function () {
      var eff = controlMode === 'auto' ? (isTouchDevice() ? 'mobile' : 'pc') : controlMode;
      applyControlMode(eff === 'pc' ? 'mobile' : 'pc');
    });

    $('btn-toggle-fps').addEventListener('click', function () {
      var order = ['auto', '60', '144'];
      applyFpsMode(order[(order.indexOf(String(fpsMode)) + 1) % order.length]);
    });

    $('btn-toggle-sound').addEventListener('click', function () {
      soundEnabled = !soundEnabled;
      $('btn-toggle-sound').textContent = soundEnabled ? '🔊' : '🔇';
    });

    $('btn-roll-dice').addEventListener('click', rollLocalDice);
    $('btn-item-0').addEventListener('click', function () { useLocalItem(0); });
    $('btn-item-1').addEventListener('click', function () { useLocalItem(1); });

    $('btn-spectator-action').addEventListener('click', function () {
      if (spectatorCooldown) return;
      spectatorCooldown = true;
      engine.triggerSpectatorCheer();
      sfx.star();
      $('btn-spectator-action').disabled = true;
      setTimeout(function () {
        spectatorCooldown = false;
        if ($('btn-spectator-action')) $('btn-spectator-action').disabled = false;
      }, 3000);
    });

    $('btn-copy-invite').addEventListener('click', function () {
      if (!global.GameNet) return;
      var url = global.GameNet.getInviteUrl();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).catch(function () {});
      }
      $('btn-copy-invite').textContent = '✓ Đã chép';
      setTimeout(function () { $('btn-copy-invite').textContent = '📋 Mời'; }, 1800);
    });

    $('btn-host-online').addEventListener('click', function () {
      var name = ($('input-player-name').value || '').trim() || 'Host';
      $('connection-status').textContent = 'Đang tạo phòng Online...';
      global.GameNet.hostRoom(name, {
        onConnected: function (info) {
          $('connection-status').textContent = 'Đã tạo phòng ' + info.roomCode + '! Chia sẻ mã hoặc link mời cho lớp.';
          $('hud-room-badge').classList.remove('hidden');
          $('hud-room-code-text').textContent = 'Phòng: ' + info.roomCode;
          $('btn-start-online-match').classList.remove('hidden');
        },
        onRosterChange: renderOnlineRoster,
        onError: function (msg) { $('connection-status').textContent = msg; }
      });
    });

    $('btn-join-online').addEventListener('click', function () {
      var name = ($('input-player-name').value || '').trim() || 'Chiến Binh';
      var code = ($('input-room-code').value || '').trim().toUpperCase();
      $('connection-status').textContent = 'Đang vào phòng ' + code + '...';
      global.GameNet.joinRoom(code, name, {
        onConnected: function (info) {
          $('connection-status').textContent = 'Đã vào phòng ' + info.roomCode + '! Chờ Host bắt đầu...';
          $('hud-room-badge').classList.remove('hidden');
          $('hud-room-code-text').textContent = 'Phòng: ' + info.roomCode;
        },
        onRosterChange: renderOnlineRoster,
        onMessage: function (msg) {
          if (msg && msg.type === 'start_match') {
            startMatch(name, msg.players || global.GameNet.roster);
          }
        },
        onError: function (msg) { $('connection-status').textContent = msg; }
      });
    });

    $('btn-start-online-match').addEventListener('click', function () {
      var name = ($('input-player-name').value || '').trim() || 'Host';
      var roster = global.GameNet ? global.GameNet.roster : [];
      if (global.GameNet) {
        global.GameNet.broadcast({ type: 'start_match', players: roster });
      }
      applyFpsMode($('select-fps').value);
      applyControlMode($('select-controls').value);
      startMatch(name, roster);
    });

    $('btn-play-solo').addEventListener('click', function () {
      var name = ($('input-player-name').value || '').trim() || 'Chiến Binh Đổi Mới';
      applyFpsMode($('select-fps').value);
      applyControlMode($('select-controls').value);
      startMatch(name, []);
    });

    $('btn-restart-br').addEventListener('click', function () {
      gameActive = false;
      clearInterval(matchTimerId);
      clearInterval(phaseTimerId);
      clearInterval(subIntervalId);
      clearTimeout(phaseTimeoutId);
      $('victory-overlay').classList.remove('active');
      $('lobby-overlay').classList.add('active');
    });

    engine.start();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
