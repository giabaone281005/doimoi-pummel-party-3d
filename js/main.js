(function (global) {
  'use strict';

  var BOARD_DICE_SEC = 14;
  var BOARD_QUIZ_SEC = 11;
  var QUIZ_WAVE_SEC = 14;
  var REVEAL_PAUSE_MS = 2500;

  var PACING_CONFIG = {
    10: {
      stages: ['mg1_quiz', 'mg2_shooter', 'mg3_runner', 'mg4_stars'],
      quizWaves: 3, shooterSec: 48, runnerSec: 50, starBombSec: 48
    },
    15: {
      stages: ['mg1_quiz', 'mg2_shooter', 'mg3_runner', 'mg4_stars', 'mg1_quiz', 'mg3_runner'],
      quizWaves: 3, shooterSec: 54, runnerSec: 56, starBombSec: 54
    },
    20: {
      stages: ['mg1_quiz', 'mg2_shooter', 'mg3_runner', 'mg4_stars', 'mg1_quiz', 'mg2_shooter', 'mg3_runner', 'mg4_stars'],
      quizWaves: 4, shooterSec: 60, runnerSec: 63, starBombSec: 60
    }
  };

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
    shoot: function () { playTone(760, 0.09, 'sawtooth', 0.1, 280); },
    dice: function () { playTone(440, 0.1, 'triangle', 0.12, 660); },
    star: function () { playTone(880, 0.12, 'sine', 0.12, 1180); },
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

  function mulberry32(a) {
    return function () {
      var t = a += 0x6D2B79F5;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function buildMatchDeck(seed) {
    var rng = mulberry32(seed || Date.now());
    var raw = (global.BR_QUESTIONS && global.BR_QUESTIONS.questions) || [];
    var byStage = { 1: [], 2: [], 3: [], 4: [], 5: [], 6: [] };
    for (var i = 0; i < raw.length; i++) {
      var q = raw[i];
      var sid = Number(q.stageId) || 1;
      if (!byStage[sid]) byStage[sid] = [];
      // Clone & shuffle options
      var idxs = [0, 1, 2, 3];
      for (var j = 3; j > 0; j--) {
        var r = Math.floor(rng() * (j + 1));
        var tmp = idxs[j]; idxs[j] = idxs[r]; idxs[r] = tmp;
      }
      var newOpts = idxs.map(function (ix) { return q.options[ix]; });
      var newAns = idxs.indexOf(Number(q.answer));
      byStage[sid].push({
        id: q.id,
        stageId: sid,
        prompt: q.prompt,
        options: newOpts,
        answer: newAns,
        explanation: q.explanation
      });
    }

    // Shuffle within each stage
    for (var s = 1; s <= 6; s++) {
      var arr = byStage[s];
      for (var k = arr.length - 1; k > 0; k--) {
        var rr = Math.floor(rng() * (k + 1));
        var t = arr[k]; arr[k] = arr[rr]; arr[rr] = t;
      }
    }

    // Interleave stages 1..6 evenly
    var deck = [];
    var maxLen = 12;
    for (var row = 0; row < maxLen; row++) {
      for (var st = 1; st <= 6; st++) {
        if (byStage[st][row]) deck.push(byStage[st][row]);
      }
    }
    return deck;
  }

  var engine = null;
  var controlMode = 'auto';
  var fpsMode = 'auto';
  var gameActive = false;

  var matchConfig = PACING_CONFIG[15];
  var matchSeed = 12345;
  var matchDeck = [];
  var questionCursor = 0;

  var currentStageIdx = 0;
  var currentWave = 0;
  var scoreMult = 1;
  var runnerCombo = 0;

  var matchSecondsLeft = 15 * 60;
  var matchTimerId = null;
  var phaseTimerId = null;
  var subIntervalId = null;
  var subIntervalId2 = null;
  var phaseTimeoutId = null;
  var hudScoreIntervalId = null;
  var keybindFadeTimeoutId = null;
  var phaseSecondsLeft = 0;

  var localRolledThisTurn = false;
  var localDoubleDiceActive = false;
  var activeQuickQuiz = null; // { q, mode: 'board'|'mg2'|'mg4', answered: bool }
  var transitionOverlayEl = null;

  function setBodyScene(sceneName) {
    document.body.dataset.scene = sceneName;
    var kb = $('pc-keybinds');
    if (kb) {
      kb.classList.remove('faded');
      clearTimeout(keybindFadeTimeoutId);
      keybindFadeTimeoutId = setTimeout(function () {
        kb.classList.add('faded');
      }, 5000);
    }
  }

  function setQuizPromptActive(active) {
    document.body.classList.toggle('quiz-prompt-active', Boolean(active));
  }

  function ensureTransitionOverlay() {
    if (transitionOverlayEl) return transitionOverlayEl;
    var el = document.createElement('div');
    el.id = 'scene-transition-overlay';
    el.style.cssText =
      'position:fixed;inset:0;z-index:900;display:flex;align-items:center;justify-content:center;' +
      'background:radial-gradient(circle at center,rgba(15,23,42,0.96),rgba(2,6,23,0.99));' +
      'color:#f8fafc;opacity:0;pointer-events:none;transition:opacity 0.45s ease;padding:24px;text-align:center;';
    el.innerHTML =
      '<div style="max-width:640px;">' +
        '<div id="sto-kicker" style="color:#facc15;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;margin-bottom:8px;font-size:0.95rem;"></div>' +
        '<h2 id="sto-title" style="margin:0 0 12px;font-size:clamp(1.6rem,4vw,2.6rem);font-weight:900;"></h2>' +
        '<p id="sto-desc" style="margin:0 0 14px;color:#cbd5e1;font-size:1.1rem;line-height:1.5;"></p>' +
        '<div id="sto-extra" style="color:#38bdf8;font-weight:700;font-size:1rem;"></div>' +
      '</div>';
    document.body.appendChild(el);
    transitionOverlayEl = el;
    return el;
  }

  function showSceneTransition(kicker, title, desc, hint, onMidpoint, onDone) {
    var el = ensureTransitionOverlay();
    el.querySelector('#sto-kicker').textContent = kicker || '';
    el.querySelector('#sto-title').textContent = title || '';
    el.querySelector('#sto-desc').textContent = desc || '';
    el.querySelector('#sto-extra').textContent = hint || '';
    el.style.pointerEvents = 'auto';
    el.style.opacity = '1';

    setTimeout(function () {
      if (typeof onMidpoint === 'function') onMidpoint();
    }, 480);

    setTimeout(function () {
      el.style.opacity = '0';
      el.style.pointerEvents = 'none';
      setTimeout(function () {
        if (typeof onDone === 'function') onDone();
      }, 450);
    }, 2000);
  }

  function showScoreboardFlash(onDone) {
    var el = ensureTransitionOverlay();
    var ranked = engine.getRankedPlayers();
    var lp = engine.localPlayer;
    var myRank = lp ? (ranked.indexOf(lp) + 1) : 1;

    var topHtml = ranked.slice(0, 5).map(function (p, idx) {
      return '<div style="display:flex;justify-content:space-between;padding:6px 12px;background:rgba(255,255,255,0.06);border-radius:8px;margin-bottom:6px;">' +
        '<span>#' + (idx + 1) + ' ' + p.name + (p.isLocal ? ' (Bạn)' : '') + '</span>' +
        '<strong style="color:#facc15;">⭐ ' + p.score + 'đ • 🏆 ' + p.trophies + '</strong>' +
      '</div>';
    }).join('');

    el.querySelector('#sto-kicker').textContent = 'BẢNG XẾP HẠNG TẠM THỜI';
    el.querySelector('#sto-title').textContent = 'Hạng của bạn: #' + myRank + ' / ' + ranked.length;
    el.querySelector('#sto-desc').innerHTML = topHtml;
    el.querySelector('#sto-extra').textContent = 'Chuẩn bị quay lại Bàn Cờ 30 ô...';
    el.style.pointerEvents = 'auto';
    el.style.opacity = '1';

    setTimeout(function () {
      el.style.opacity = '0';
      el.style.pointerEvents = 'none';
      setTimeout(function () {
        if (typeof onDone === 'function') onDone();
      }, 420);
    }, 2300);
  }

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

  function updateMyScoreHUD() {
    var el = $('hud-my-score');
    if (!el || !engine || !engine.localPlayer) return;
    var ranked = engine.getRankedPlayers();
    var lp = engine.localPlayer;
    var rank = ranked.indexOf(lp) + 1;
    el.textContent = '🏅 Hạng #' + rank + ' • ⭐ ' + lp.score + 'đ' + (scoreMult > 1 ? ' 🔥x2' : '');
  }

  function updateAliveHUD() {
    var total = engine.players.length || 35;
    var el = $('hud-alive');
    if (el) el.textContent = '👥 Đang chơi: ' + total + '/' + total;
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
      var html = '<div class="lb-title">Top 5 Điểm Cao Nhất</div>';
      for (var i = 0; i < ranked.length; i++) {
        var r = ranked[i];
        html +=
          '<div class="lb-row">' +
            '<span>' + (i + 1) + '. ' + r.name + (r.isLocal ? ' (Bạn)' : '') + '</span>' +
            '<strong>⭐' + r.score + ' 🏆' + r.trophies + '</strong>' +
          '</div>';
      }
      lb.innerHTML = html;
    }
    updateMyScoreHUD();
  }

  function clearPhaseTimers() {
    clearInterval(phaseTimerId);
    clearInterval(subIntervalId);
    clearInterval(subIntervalId2);
    clearTimeout(phaseTimeoutId);
  }

  function startMatch(playerName, remotePlayers, seedOverride) {
    $('lobby-overlay').classList.remove('active');
    $('victory-overlay').classList.remove('active');

    var durMin = parseInt($('select-duration').value, 10) || 15;
    matchConfig = PACING_CONFIG[durMin] || PACING_CONFIG[15];
    matchSeed = seedOverride || Date.now();
    matchDeck = buildMatchDeck(matchSeed);
    questionCursor = 0;

    matchSecondsLeft = durMin * 60;
    currentStageIdx = 0;
    currentWave = 0;
    scoreMult = 1;
    runnerCombo = 0;
    gameActive = true;

    engine.scoreMultiplier = 1;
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

    clearInterval(hudScoreIntervalId);
    hudScoreIntervalId = setInterval(updateMyScoreHUD, 800);

    startStageBoardPhase();
  }

  function startStageBoardPhase() {
    if (!gameActive) return;
    if (currentStageIdx >= matchConfig.stages.length) {
      endMatch();
      return;
    }

    clearPhaseTimers();
    activeQuickQuiz = null;
    setQuizPromptActive(false);
    setBodyScene('board');

    var isFinal = (currentStageIdx === matchConfig.stages.length - 1);
    scoreMult = isFinal ? 2 : 1;
    engine.scoreMultiplier = scoreMult;

    $('hud-stage').textContent = 'Chặng ' + (currentStageIdx + 1) + '/' + matchConfig.stages.length;
    $('hud-phase-badge').textContent = '🎲 Bàn Cờ';

    $('hud-board-controls').classList.remove('hidden');
    $('hud-question').classList.add('hidden');
    $('hud-question').classList.remove('compact');

    localRolledThisTurn = false;
    localDoubleDiceActive = false;
    $('btn-roll-dice').disabled = false;
    $('dice-result-banner').textContent = 'Tung Xúc Xắc (R) để đi trên bàn cờ 30 ô!';

    engine.enterBoardPhase();
    updateBoardHUD();

    for (var i = 0; i < engine.players.length; i++) {
      var p = engine.players[i];
      if (!p.isBot) continue;
      (function (bot) {
        setTimeout(function () {
          if (!gameActive || engine.activeScene !== 'board') return;
          var roll = 1 + Math.floor(Math.random() * 6);
          applyBoardMove(bot, roll, false);
        }, 600 + Math.random() * 3800);
      })(p);
    }

    if (global.GameNet) {
      global.GameNet.broadcast({ type: 'phase_sync', scene: 'board', stageIdx: currentStageIdx, seed: matchSeed });
    }

    startPhaseCountdown(BOARD_DICE_SEC, function () {
      if (!localRolledThisTurn) rollLocalDice();
      startBoardLightningQuiz();
    });
  }

  function startBoardLightningQuiz() {
    if (!gameActive) return;
    var q = getNextQuestion();
    activeQuickQuiz = { q: q, mode: 'board', answered: false };
    setQuizPromptActive(true);

    $('hud-phase-badge').textContent = '⚡ Câu Hỏi Nhanh';
    $('hud-question').classList.remove('hidden', 'compact');
    showQuestionUI(q);

    startPhaseCountdown(BOARD_QUIZ_SEC, function () {
      if (activeQuickQuiz && !activeQuickQuiz.answered) {
        revealQuestionUI(q);
      }
      setQuizPromptActive(false);
      activeQuickQuiz = null;
      currentWave = 0;
      phaseTimeoutId = setTimeout(launchStageMinigame, 1400);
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
      player.score += 300 * scoreMult;
      msg += ' • +1 Cúp 🏆 & +' + (300 * scoreMult) + 'đ!';
    } else if (tileInfo.type === 'item') {
      var itemIds = ['double_dice', 'magnet', 'bomb', 'shield'];
      var picked = itemIds[Math.floor(Math.random() * itemIds.length)];
      if (player.items.length < 2) player.items.push(picked);
      player.score += 80 * scoreMult;
      msg += ' • Nhận vật phẩm 🎁!';
    } else if (tileInfo.type === 'boost') {
      player.score += 150 * scoreMult;
      msg += ' • +' + (150 * scoreMult) + 'đ 🚀!';
    } else if (tileInfo.type === 'trap') {
      if (player.shielded) {
        player.shielded = false;
        msg += ' • Khiên 🛡️ đỡ bẫy!';
      } else {
        player.score = Math.max(0, player.score - 60);
        msg += ' • -60đ ⚠️!';
      }
    } else {
      player.score += 100 * scoreMult;
      msg += ' • +' + (100 * scoreMult) + 'đ!';
    }

    if (isLocal && $('dice-result-banner')) {
      $('dice-result-banner').textContent = msg;
      updateBoardHUD();
    }
  }

  function rollLocalDice() {
    if (localRolledThisTurn || engine.activeScene !== 'board') return;
    var lp = engine.localPlayer;
    if (!lp) return;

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
    if (!lp || !lp.items[slotIndex]) return;
    var itemId = lp.items.splice(slotIndex, 1)[0];

    if (itemId === 'double_dice') {
      localDoubleDiceActive = true;
      $('dice-result-banner').textContent = '🎲 Đã bật Xúc Xắc Đôi!';
    } else if (itemId === 'shield') {
      lp.shielded = true;
      $('dice-result-banner').textContent = '🛡️ Đã bật Khiên Bảo Vệ!';
    } else if (itemId === 'magnet') {
      lp.score += 150 * scoreMult;
      $('dice-result-banner').textContent = '🧲 Nam Châm hút +' + (150 * scoreMult) + 'đ!';
    } else if (itemId === 'bomb') {
      lp.score += 120 * scoreMult;
      $('dice-result-banner').textContent = '💣 Đặt Bom phá rối (+' + (120 * scoreMult) + 'đ)!';
    }
    sfx.correct();
    updateBoardHUD();
  }

  function getNextQuestion() {
    if (matchDeck.length === 0) {
      matchDeck = buildMatchDeck(matchSeed);
    }
    if (matchDeck.length === 0) {
      return {
        prompt: 'Đại hội XIII đặt mục tiêu đến năm 2045 Việt Nam trở thành nước gì?',
        options: ['Nước phát triển, thu nhập cao', 'Nước đang phát triển', 'Nước công nghiệp mới', 'Nước thu nhập trung bình'],
        answer: 0,
        explanation: 'Tầm nhìn 2045: Việt Nam trở thành nước phát triển, thu nhập cao.'
      };
    }
    var q = matchDeck[questionCursor % matchDeck.length];
    questionCursor++;
    return q;
  }

  function handleQuickQuizAnswer(optIdx) {
    if (!activeQuickQuiz || activeQuickQuiz.answered) return;
    activeQuickQuiz.answered = true;
    var q = activeQuickQuiz.q;
    var lp = engine.localPlayer;
    var isCorrect = Number(optIdx) === Number(q.answer);

    revealQuestionUI(q, optIdx);

    if (isCorrect && lp) {
      sfx.correct();
      if (activeQuickQuiz.mode === 'board') {
        var tiles = (global.BR_QUESTIONS && global.BR_QUESTIONS.boardTiles) || [];
        var onQuizTile = tiles[lp.tile] && tiles[lp.tile].type === 'quiz';
        var bonus = (onQuizTile ? 300 : 150) * scoreMult;
        lp.score += bonus;
        $('q-feedback').textContent = '✓ Chính xác! +' + bonus + 'đ! ' + (q.explanation || '');
      } else if (activeQuickQuiz.mode === 'mg4') {
        var mg4Bonus = 200 * scoreMult;
        lp.score += mg4Bonus;
        lp.shielded = true;
        $('q-feedback').textContent = '✓ Chính xác! +' + mg4Bonus + 'đ & Khiên 🛡️ né bom!';
      }
      updateMyScoreHUD();
    } else {
      $('q-feedback').textContent = '✗ Chưa đúng! ' + (q.explanation || '');
    }
  }

  function launchStageMinigame() {
    if (!gameActive) return;
    clearPhaseTimers();
    $('hud-board-controls').classList.add('hidden');
    $('hud-question').classList.add('hidden');

    var sceneKey = matchConfig.stages[currentStageIdx];
    var isFinal = (currentStageIdx === matchConfig.stages.length - 1);
    var finalBanner = isFinal ? ' 🔥 CHUNG KẾT NHÂN ĐÔI ĐIỂM (x2)!' : '';

    var metaMap = {
      mg1_quiz: {
        kicker: 'CHUYỂN CẢNH • MINI-GAME' + finalBanner,
        title: 'Đấu Trường Bục Đáp Án',
        desc: 'Chạy lên bục A / B / C / D đúng trước khi hết giờ (+250đ/câu)!',
        hint: 'Điều khiển: WASD/Mũi tên, Space Nhảy, Shift Lướt, E Đẩy, phím 1-4',
        fn: runMinigame1PlatformQuiz
      },
      mg2_shooter: {
        kicker: 'CHUYỂN CẢNH • MINI-GAME' + finalBanner,
        title: 'Đấu Súng Tri Thức 3D',
        desc: 'Bắn Drone màu trùng đáp án ĐÚNG (+200đ) và hạ mục tiêu (+50/+120đ)!',
        hint: 'Điều khiển: F hoặc Click chuột / nút Bắn để bắn tia laser!',
        fn: runMinigame2Shooter
      },
      mg3_runner: {
        kicker: 'CHUYỂN CẢNH • MINI-GAME' + finalBanner,
        title: 'Đường Chạy 4 Làn (Subway Surfers)',
        desc: 'Nhảy qua chướng ngại vật đỏ và lọt vào Cổng Đáp Án đúng (+300đ combo)!',
        hint: 'Điều khiển: A/D hoặc ←/→ hoặc 1-4 chuyển làn • Space nhảy!',
        fn: runMinigame3Runner
      },
      mg4_stars: {
        kicker: 'CHUYỂN CẢNH • MINI-GAME' + finalBanner,
        title: 'Mưa Bom & Săn Sao Kho Báu',
        desc: 'Nhặt Sao (+60/+150đ), né Bom đỏ (-40đ), trả lời nhanh nhận Khiên 🛡️!',
        hint: 'Điều khiển: Di chuyển + Lướt (Shift) + Nhảy (Space)!',
        fn: runMinigame4StarsAndBombs
      }
    };

    var meta = metaMap[sceneKey];
    if (!meta) {
      endMatch();
      return;
    }

    if (global.GameNet) {
      global.GameNet.broadcast({ type: 'phase_sync', scene: sceneKey, stageIdx: currentStageIdx, seed: matchSeed });
    }

    showSceneTransition(meta.kicker, meta.title, meta.desc, meta.hint, function () {
      setBodyScene(sceneKey);
      engine.loadScene(sceneKey);
    }, meta.fn);
  }

  /* ---- MINI-GAME 1: ĐẤU TRƯỜNG BỤC ĐÁP ÁN ---- */
  function runMinigame1PlatformQuiz() {
    var q = getNextQuestion();
    var isGolden = (currentWave === matchConfig.quizWaves - 1);
    $('hud-question').classList.remove('hidden', 'compact');
    $('hud-phase-badge').textContent = isGolden ? '🌟 Câu Hỏi Vàng' : '❓ Bục Đáp Án';
    showQuestionUI(q);
    engine.enterQuizMinigame(Number(q.answer));

    startPhaseCountdown(QUIZ_WAVE_SEC, function () {
      revealQuestionUI(q);
      engine.revealAnswer(Number(q.answer));
      sfx.correct();

      var pts = (isGolden ? 350 : 250) * scoreMult;
      var winners = engine.getQuizCorrectPlayers();
      for (var i = 0; i < winners.length; i++) {
        winners[i].score += pts;
      }
      updateMyScoreHUD();

      phaseTimeoutId = setTimeout(function () {
        currentWave++;
        if (currentWave < matchConfig.quizWaves) {
          runMinigame1PlatformQuiz();
        } else {
          currentStageIdx++;
          showScoreboardFlash(startStageBoardPhase);
        }
      }, REVEAL_PAUSE_MS);
    });
  }

  /* ---- MINI-GAME 2: ĐẤU SÚNG TRI THỨC (SOLO SHOOTER + QUIZ DRONES) ---- */
  function runMinigame2Shooter() {
    $('hud-phase-badge').textContent = '🔫 Đấu Súng 3D';
    engine.enterShooterMinigame();

    function cycleShooterQuiz() {
      var q = getNextQuestion();
      $('hud-question').classList.remove('hidden');
      $('hud-question').classList.add('compact');
      showQuestionUI(q);
      engine.setShooterQuizTarget(Number(q.answer));
    }

    cycleShooterQuiz();
    subIntervalId = setInterval(function () {
      if (gameActive && engine.activeScene === 'mg2_shooter') {
        cycleShooterQuiz();
      }
    }, 16000);

    startPhaseCountdown(matchConfig.shooterSec, function () {
      clearInterval(subIntervalId);
      $('hud-question').classList.add('hidden');
      $('hud-question').classList.remove('compact');
      sfx.correct();
      currentStageIdx++;
      showScoreboardFlash(startStageBoardPhase);
    });
  }

  /* ---- MINI-GAME 3: ĐƯỜNG CHẠY 4 LÀN KIỂU SUBWAY SURFERS ---- */
  function runMinigame3Runner() {
    runnerCombo = 0;
    $('hud-question').classList.remove('hidden', 'compact');
    $('hud-phase-badge').textContent = '🏃 Đường Chạy 4 Làn';
    engine.runnerSpeed = 16;
    engine.enterRunnerMinigame();

    var currentGateQ = getNextQuestion();
    showQuestionUI(currentGateQ);
    engine.spawnRunnerGate(Number(currentGateQ.answer));

    subIntervalId = setInterval(function () {
      if (gameActive && engine.activeScene === 'mg3_runner') {
        engine.spawnRunnerObstacle();
      }
    }, 1700);

    subIntervalId2 = setInterval(function () {
      if (gameActive && engine.activeScene === 'mg3_runner') {
        engine.runnerSpeed = Math.min(19.5, engine.runnerSpeed + 0.8);
        currentGateQ = getNextQuestion();
        showQuestionUI(currentGateQ);
        engine.spawnRunnerGate(Number(currentGateQ.answer));
      }
    }, 8800);

    startPhaseCountdown(matchConfig.runnerSec, function () {
      clearInterval(subIntervalId);
      clearInterval(subIntervalId2);
      $('hud-question').classList.add('hidden');
      sfx.correct();
      currentStageIdx++;
      showScoreboardFlash(startStageBoardPhase);
    });
  }

  /* ---- MINI-GAME 4: MƯA BOM & SĂN SAO KHO BÁU ---- */
  function runMinigame4StarsAndBombs() {
    $('hud-phase-badge').textContent = '💣 Mưa Bom & Sao';
    engine.enterStarRushMinigame();
    engine.spawnBombs(4);

    function cycleStarQuiz() {
      var q = getNextQuestion();
      activeQuickQuiz = { q: q, mode: 'mg4', answered: false };
      setQuizPromptActive(true);
      $('hud-question').classList.remove('hidden');
      $('hud-question').classList.add('compact');
      showQuestionUI(q);
    }

    cycleStarQuiz();
    subIntervalId = setInterval(function () {
      if (gameActive && engine.activeScene === 'mg4_stars') {
        engine.spawnBombs(4);
      }
    }, 4200);

    subIntervalId2 = setInterval(function () {
      if (gameActive && engine.activeScene === 'mg4_stars') {
        cycleStarQuiz();
      }
    }, 16000);

    startPhaseCountdown(matchConfig.starBombSec, function () {
      clearInterval(subIntervalId);
      clearInterval(subIntervalId2);
      setQuizPromptActive(false);
      activeQuickQuiz = null;
      $('hud-question').classList.add('hidden');
      $('hud-question').classList.remove('compact');
      sfx.correct();
      currentStageIdx++;
      if (currentStageIdx >= matchConfig.stages.length) {
        endMatch();
      } else {
        showScoreboardFlash(startStageBoardPhase);
      }
    });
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

  function revealQuestionUI(q, pickedIdx) {
    var correctIdx = Number(q.answer);
    for (var i = 0; i < 4; i++) {
      var optEl = $('q-opt-' + i);
      if (!optEl) continue;
      if (i === correctIdx) optEl.classList.add('correct');
      else if (pickedIdx === undefined || i === pickedIdx) optEl.classList.add('wrong');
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
    clearInterval(hudScoreIntervalId);
    clearPhaseTimers();
    setQuizPromptActive(false);
    setBodyScene('victory');
    engine.loadScene('board');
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
            '<strong>⭐ ' + p.score + 'đ • 🏆 ' + p.trophies + ' Cúp</strong>' +
          '</div>';
      }
      podium.innerHTML = html;
    }

    $('victory-overlay').classList.add('active');
  }

  function fireLocalShot() {
    if (!gameActive || !engine) return;
    if (engine.triggerShoot()) sfx.shoot();
  }

  function bindKeyboard() {
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        var drawer = $('hud-settings-drawer');
        if (drawer && !drawer.classList.contains('hidden')) {
          drawer.classList.add('hidden');
          if ($('btn-settings-menu')) $('btn-settings-menu').setAttribute('aria-expanded', 'false');
        }
      }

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
      } else if (k === 'f') {
        fireLocalShot();
      } else if (k === 'r') {
        rollLocalDice();
      } else if (k === 'q') {
        useLocalItem(0);
      } else if (k >= '1' && k <= '4') {
        var idx = parseInt(k, 10) - 1;
        if (activeQuickQuiz && !activeQuickQuiz.answered) {
          handleQuickQuizAnswer(idx);
        } else {
          engine.steerToPlatform(idx);
        }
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
    bindTouchButton('btn-shoot', fireLocalShot);
    bindTouchButton('btn-mobile-roll', rollLocalDice);
    bindTouchButton('btn-mobile-item', function () { useLocalItem(0); });

    for (var i = 0; i < 4; i++) {
      (function (idx) {
        bindTouchButton('btn-ans-' + idx, function () {
          if (activeQuickQuiz && !activeQuickQuiz.answered) {
            handleQuickQuizAnswer(idx);
          } else {
            engine.steerToPlatform(idx);
          }
        });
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
    setBodyScene('lobby');

    var canvas = $('game-canvas');
    engine = new global.Engine3D(canvas, {
      onStarCollected: function (player) {
        if (player.isLocal) sfx.star();
      },
      onShooterQuizHit: function (player) {
        if (player.isLocal) {
          sfx.correct();
          $('q-feedback').textContent = '🎯 Bắn trúng Drone Đáp Án! +' + (200 * scoreMult) + 'đ!';
        }
      },
      onRunnerGateResult: function (isCorrect) {
        if (isCorrect) {
          runnerCombo++;
          var comboBonus = runnerCombo >= 3 ? 150 : (runnerCombo === 2 ? 80 : 0);
          if (comboBonus > 0 && engine.localPlayer) {
            engine.localPlayer.score += comboBonus * scoreMult;
          }
          sfx.correct();
          $('q-feedback').textContent = '✓ Chính xác! Combo x' + runnerCombo + ' (+' + ((300 + comboBonus) * scoreMult) + 'đ)!';
        } else {
          runnerCombo = 0;
          $('q-feedback').textContent = '✗ Sai làn rồi! Tiếp tục chạy!';
        }
      },
      onFpsUpdate: function (fps, target) {
        var el = $('hud-fps');
        if (el) el.textContent = fps + ' FPS (' + (target === 'auto' ? 'Auto' : target) + ')';
      }
    });

    canvas.addEventListener('pointerdown', function () {
      if (gameActive && engine.activeScene === 'mg2_shooter') {
        fireLocalShot();
      }
    });

    // Clickable #q-opt-0..3 for Board Lightning Quiz & MG4 Treasure Quiz
    for (var qi = 0; qi < 4; qi++) {
      (function (idx) {
        var optEl = $('q-opt-' + idx);
        if (optEl) {
          optEl.addEventListener('click', function () {
            if (activeQuickQuiz && !activeQuickQuiz.answered) {
              handleQuickQuizAnswer(idx);
            }
          });
        }
      })(qi);
    }

    // Settings drawer toggle + outside click close
    var settingsBtn = $('btn-settings-menu');
    var settingsDrawer = $('hud-settings-drawer');
    if (settingsBtn && settingsDrawer) {
      settingsBtn.addEventListener('click', function (e) {
        e.stopPropagation();
        var isHidden = settingsDrawer.classList.toggle('hidden');
        settingsBtn.setAttribute('aria-expanded', isHidden ? 'false' : 'true');
      });
      document.addEventListener('click', function (e) {
        if (!settingsDrawer.classList.contains('hidden') &&
            !settingsDrawer.contains(e.target) &&
            e.target !== settingsBtn) {
          settingsDrawer.classList.add('hidden');
          settingsBtn.setAttribute('aria-expanded', 'false');
        }
      });
    }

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
            startMatch(name, msg.players || global.GameNet.roster, msg.seed);
          }
        },
        onError: function (msg) { $('connection-status').textContent = msg; }
      });
    });

    $('btn-start-online-match').addEventListener('click', function () {
      var name = ($('input-player-name').value || '').trim() || 'Host';
      var roster = global.GameNet ? global.GameNet.roster : [];
      var seed = Date.now();
      if (global.GameNet) {
        global.GameNet.broadcast({ type: 'start_match', players: roster, seed: seed });
      }
      applyFpsMode($('select-fps').value);
      applyControlMode($('select-controls').value);
      startMatch(name, roster, seed);
    });

    $('btn-play-solo').addEventListener('click', function () {
      var name = ($('input-player-name').value || '').trim() || 'Chiến Binh Đổi Mới';
      applyFpsMode($('select-fps').value);
      applyControlMode($('select-controls').value);
      startMatch(name, [], Date.now());
    });

    $('btn-restart-br').addEventListener('click', function () {
      gameActive = false;
      clearInterval(matchTimerId);
      clearInterval(hudScoreIntervalId);
      clearPhaseTimers();
      setQuizPromptActive(false);
      setBodyScene('lobby');
      engine.loadScene('board');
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
