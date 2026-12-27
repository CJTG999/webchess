// =========================================================================
    // 1. PIECE SVGs (Chunky bold RoChess-inspired cartoon-3D vector pieces)
    // =========================================================================
    const PIECE_SVGS = {
      wP: `<svg class="piece-svg" viewBox="0 0 45 45">
        <path d="M22.5 8.5c-3.1 0-5.4 2.3-5.4 5.2 0 1.4.6 2.7 1.5 3.6-2.4 1.3-3.9 3.6-3.9 6.3 0 2 .9 3.8 2.4 5.1-3.4 1.3-7.6 4.7-7.6 10.6h26c0-5.9-4.2-9.3-7.6-10.6 1.5-1.3 2.4-3.1 2.4-5.1 0-2.7-1.5-5-3.9-6.3.9-.9 1.5-2.2 1.5-3.6 0-2.9-2.3-5.2-5.4-5.2z" fill="url(#wGrad)" stroke="#1b1e26" stroke-width="2.7" stroke-linejoin="round" stroke-linecap="round"/>
        <path d="M13 35.5h19" stroke="#1b1e26" stroke-width="2" stroke-linecap="round" opacity="0.22"/>
      </svg>`,
      wR: `<svg class="piece-svg" viewBox="0 0 45 45">
        <g fill="url(#wGrad)" stroke="#1b1e26" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
          <path d="M10.5 14V8.5h4.8v2.5h4.8V8.5h4.8v2.5h4.8V8.5h4.8V14l-3.2 3.2v12.2l2.7 3.1v3H11v-3l2.7-3.1V17.2z"/>
          <path d="M8.5 39.3h28v-3.8h-28z"/>
        </g>
        <path d="M13.8 17.2h17.4M13.8 29.4h17.4" stroke="#1b1e26" stroke-width="1.8" stroke-linecap="round" opacity="0.35"/>
      </svg>`,
      wN: `<svg class="piece-svg" viewBox="0 0 45 45">
        <g stroke="#1b1e26" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
          <path d="M11 39.3h24.5c1-12-1.5-23.5-10.2-27.8-.4-2-.5-3.6-2.4-4.2-1.2 1.1-2.2 2.4-2.8 3.6-1.8-.3-3.5.3-4.8 1.5l-4.5 5.4c-1.8 2.2-1.8 5.2.6 6.2 1.4.6 3.1.2 4.3-.7 1.3-1 2.7-2.2 4-3.1-.5 3.6-4.5 6.8-7.4 10.6-1.1 1.5-1.5 3.3-1.5 5.2v3.3z" fill="url(#wGrad)"/>
          <path d="M10 39.3h26v-3.3H10z" fill="#e2e8f0"/>
          <circle cx="17.8" cy="16.5" r="1.4" fill="#1b1e26" stroke="none"/>
          <path d="M23.5 14c3.8 2.6 6.2 8.2 6.8 17" fill="none" stroke="#1b1e26" stroke-width="1.7" opacity="0.28"/>
        </g>
      </svg>`,
      wB: `<svg class="piece-svg" viewBox="0 0 45 45">
        <g stroke="#1b1e26" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="22.5" cy="8.2" r="2.8" fill="#ffffff"/>
          <path d="M22.5 11.2c-5.8 3.5-9.2 9.4-7.4 15.6.9 2.9 2.7 4.7 3.6 6.4h7.6c.9-1.7 2.7-3.5 3.6-6.4 1.8-6.2-1.6-12.1-7.4-15.6z" fill="url(#wGrad)"/>
          <path d="M10 38.8c3.6-1.6 8.2-1.6 12.5-.2 4.3-1.4 8.9-1.4 12.5.2l1.8-2.4c-3.9-2.2-9.2-2.2-14.3-1-5.1-1.2-10.4-1.2-14.3 1z" fill="#e2e8f0"/>
          <path d="M22.5 16.2v6M19.5 19.2h6" stroke="#1b1e26" stroke-width="2.2"/>
        </g>
      </svg>`,
      wQ: `<svg class="piece-svg" viewBox="0 0 45 45">
        <g fill="url(#wGrad)" stroke="#1b1e26" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M10.2 31.8 6.8 14.5l7.2 8.2 3.2-11.2 5.3 10.6 5.3-10.6 3.2 11.2 7.2-8.2-3.4 17.3z"/>
          <path d="M10.2 31.8c0 2.6 1.5 4.2 3.2 5.2v2.3h18.2V37c1.7-1 3.2-2.6 3.2-5.2-4.8-1.4-19.8-1.4-24.6 0z"/>
          <circle cx="6.8" cy="13.2" r="2.3" fill="#ffffff"/>
          <circle cx="17.2" cy="10.4" r="2.3" fill="#ffffff"/>
          <circle cx="27.8" cy="10.4" r="2.3" fill="#ffffff"/>
          <circle cx="38.2" cy="13.2" r="2.3" fill="#ffffff"/>
        </g>
        <path d="M13 35.6c5.8-1.1 13.2-1.1 19 0" fill="none" stroke="#1b1e26" stroke-width="1.8" opacity="0.32"/>
      </svg>`,
      wK: `<svg class="piece-svg" viewBox="0 0 45 45">
        <g stroke="#1b1e26" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
          <path d="M22.5 12V5.5M19 8.2h7" stroke-width="2.8"/>
          <path d="M22.5 22.8c3.6-5.2 2.8-9.8 0-10.8-2.8 1-3.6 5.6 0 10.8z" fill="#ffffff"/>
          <path d="M11 36.2c0-4.2-4.5-6.2-4.5-10.8 0-4.5 4.2-7.5 8.8-5.5 2.7 1.2 5.2 3.5 7.2 6.8 2-3.3 4.5-5.6 7.2-6.8 4.6-2 8.8 1 8.8 5.5 0 4.6-4.5 6.6-4.5 10.8v3.1H11z" fill="url(#wGrad)"/>
          <path d="M12.5 34.8c5.8-1.4 14.2-1.4 20 0" fill="none" stroke="#1b1e26" stroke-width="1.8" opacity="0.3"/>
        </g>
      </svg>`,

      bP: `<svg class="piece-svg" viewBox="0 0 45 45">
        <path d="M22.5 8.5c-3.1 0-5.4 2.3-5.4 5.2 0 1.4.6 2.7 1.5 3.6-2.4 1.3-3.9 3.6-3.9 6.3 0 2 .9 3.8 2.4 5.1-3.4 1.3-7.6 4.7-7.6 10.6h26c0-5.9-4.2-9.3-7.6-10.6 1.5-1.3 2.4-3.1 2.4-5.1 0-2.7-1.5-5-3.9-6.3.9-.9 1.5-2.2 1.5-3.6 0-2.9-2.3-5.2-5.4-5.2z" fill="url(#bGrad)" stroke="#14161c" stroke-width="2.7" stroke-linejoin="round" stroke-linecap="round"/>
        <path d="M13 35.5h19" stroke="#cbd5e1" stroke-width="1.6" stroke-linecap="round" opacity="0.28"/>
      </svg>`,
      bR: `<svg class="piece-svg" viewBox="0 0 45 45">
        <g fill="url(#bGrad)" stroke="#14161c" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
          <path d="M10.5 14V8.5h4.8v2.5h4.8V8.5h4.8v2.5h4.8V8.5h4.8V14l-3.2 3.2v12.2l2.7 3.1v3H11v-3l2.7-3.1V17.2z"/>
          <path d="M8.5 39.3h28v-3.8h-28z"/>
        </g>
        <path d="M13.8 17.2h17.4M13.8 29.4h17.4" stroke="#cbd5e1" stroke-width="1.5" stroke-linecap="round" opacity="0.32"/>
      </svg>`,
      bN: `<svg class="piece-svg" viewBox="0 0 45 45">
        <g stroke="#14161c" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
          <path d="M11 39.3h24.5c1-12-1.5-23.5-10.2-27.8-.4-2-.5-3.6-2.4-4.2-1.2 1.1-2.2 2.4-2.8 3.6-1.8-.3-3.5.3-4.8 1.5l-4.5 5.4c-1.8 2.2-1.8 5.2.6 6.2 1.4.6 3.1.2 4.3-.7 1.3-1 2.7-2.2 4-3.1-.5 3.6-4.5 6.8-7.4 10.6-1.1 1.5-1.5 3.3-1.5 5.2v3.3z" fill="url(#bGrad)"/>
          <path d="M10 39.3h26v-3.3H10z" fill="#2b2f38"/>
          <circle cx="17.8" cy="16.5" r="1.45" fill="#e2e8f0" stroke="none"/>
          <path d="M23.5 14c3.8 2.6 6.2 8.2 6.8 17" fill="none" stroke="#cbd5e1" stroke-width="1.6" opacity="0.3"/>
        </g>
      </svg>`,
      bB: `<svg class="piece-svg" viewBox="0 0 45 45">
        <g stroke="#14161c" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
          <circle cx="22.5" cy="8.2" r="2.8" fill="#585d68"/>
          <path d="M22.5 11.2c-5.8 3.5-9.2 9.4-7.4 15.6.9 2.9 2.7 4.7 3.6 6.4h7.6c.9-1.7 2.7-3.5 3.6-6.4 1.8-6.2-1.6-12.1-7.4-15.6z" fill="url(#bGrad)"/>
          <path d="M10 38.8c3.6-1.6 8.2-1.6 12.5-.2 4.3-1.4 8.9-1.4 12.5.2l1.8-2.4c-3.9-2.2-9.2-2.2-14.3-1-5.1-1.2-10.4-1.2-14.3 1z" fill="#2b2f38"/>
          <path d="M22.5 16.2v6M19.5 19.2h6" stroke="#cbd5e1" stroke-width="2" opacity="0.72"/>
        </g>
      </svg>`,
      bQ: `<svg class="piece-svg" viewBox="0 0 45 45">
        <g fill="url(#bGrad)" stroke="#14161c" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M10.2 31.8 6.8 14.5l7.2 8.2 3.2-11.2 5.3 10.6 5.3-10.6 3.2 11.2 7.2-8.2-3.4 17.3z"/>
          <path d="M10.2 31.8c0 2.6 1.5 4.2 3.2 5.2v2.3h18.2V37c1.7-1 3.2-2.6 3.2-5.2-4.8-1.4-19.8-1.4-24.6 0z"/>
          <circle cx="6.8" cy="13.2" r="2.3" fill="#585d68"/>
          <circle cx="17.2" cy="10.4" r="2.3" fill="#585d68"/>
          <circle cx="27.8" cy="10.4" r="2.3" fill="#585d68"/>
          <circle cx="38.2" cy="13.2" r="2.3" fill="#585d68"/>
        </g>
        <path d="M13 35.6c5.8-1.1 13.2-1.1 19 0" fill="none" stroke="#cbd5e1" stroke-width="1.6" opacity="0.35"/>
      </svg>`,
      bK: `<svg class="piece-svg" viewBox="0 0 45 45">
        <g stroke="#14161c" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">
          <path d="M22.5 12V5.5M19 8.2h7" stroke-width="2.8"/>
          <path d="M22.5 22.8c3.6-5.2 2.8-9.8 0-10.8-2.8 1-3.6 5.6 0 10.8z" fill="#585d68"/>
          <path d="M11 36.2c0-4.2-4.5-6.2-4.5-10.8 0-4.5 4.2-7.5 8.8-5.5 2.7 1.2 5.2 3.5 7.2 6.8 2-3.3 4.5-5.6 7.2-6.8 4.6-2 8.8 1 8.8 5.5 0 4.6-4.5 6.6-4.5 10.8v3.1H11z" fill="url(#bGrad)"/>
          <path d="M12.5 34.8c5.8-1.4 14.2-1.4 20 0" fill="none" stroke="#cbd5e1" stroke-width="1.6" opacity="0.32"/>
        </g>
      </svg>`
    };

    const PIECE_VALUES = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };
    const PIECE_GLYPHS = {
      w: { p: '♙', n: '♘', b: '♗', r: '♖', q: '♕' },
      b: { p: '♟', n: '♞', b: '♝', r: '♜', q: '♛' }
    };

    // =========================================================================
    // 2. APPLICATION STATE
    // =========================================================================
    const game = new Chess();
    let mode = 'gemini';          // 'gemini' | 'stockfish' | 'arena'
    let playerColor = 'w';        // 'w' | 'b'
    let boardOrientation = 'w';   // 'w' | 'b'
    let boardTheme = 'rochess';   // 'rochess' | 'emerald' | 'wood'
    let selectedSquare = null;
    let legalTargets = [];
    let lastMove = null;          // { from, to }
    let hintMove = null;          // { from, to, san }
    let pendingPromotion = null;  // { from, to }
    let drawnArrows = [];         // [{ from, to }]
    let arrowDraw = null;         // live RMB arrow preview state
    let arrowSvgEl = null;
    let arrowRafId = null;
    let isAiBusy = false;
    let arenaTimer = null;
    let logEntries = [];
    let lastEvalCp = 0;           // White's perspective centipawns
    let lastEvalMate = null;      // Integer mate-in-X from White's perspective
    let lastEvalDepth = 0;
    let geminiThoughtHistory = []; // Array of { moveNum, side, san, thought, ideas, candidateMoves, plan, nativeThought }
    let thinkingViewMode = 'latest'; // 'latest' | 'all'

    // DOM refs
    const boardEl = document.getElementById('board');
    const evalBottomWhiteEl = document.getElementById('evalBottomWhite');
    const evalBarLabelEl = document.getElementById('evalBarLabel');
    const evalReadoutPillEl = document.getElementById('evalReadoutPill');
    const topEvalMiniEl = document.getElementById('topEvalMini');
    const evalDepthBadgeEl = document.getElementById('evalDepthBadge');
    const gameStatusTextEl = document.getElementById('gameStatusText');
    const turnIndicatorDotEl = document.getElementById('turnIndicatorDot');
    const moveHistoryEl = document.getElementById('moveHistory');
    const aiThoughtTextEl = document.getElementById('aiThoughtText');
    const protocolLogEl = document.getElementById('protocolLog');
    const logCountBadgeEl = document.getElementById('logCountBadge');
    const engineDotEl = document.getElementById('engineDot');
    const engineStatusTextEl = document.getElementById('engineStatusText');
    const hintBannerEl = document.getElementById('hintBanner');
    const hintMoveTextEl = document.getElementById('hintMoveText');
    const gameOverOverlayEl = document.getElementById('gameOverOverlay');
    const promotionModalEl = document.getElementById('promotionModal');
    const promotionChoicesEl = document.getElementById('promotionChoices');
    const geminiThinkingBadgeEl = document.getElementById('geminiThinkingBadge');
    const geminiThinkingDotEl = document.getElementById('geminiThinkingDot');
    const geminiThinkingStatusEl = document.getElementById('geminiThinkingStatus');
    const geminiAnalyzingStateEl = document.getElementById('geminiAnalyzingState');
    const geminiThinkingContentEl = document.getElementById('geminiThinkingContent');
    const thinkingHistoryCountEl = document.getElementById('thinkingHistoryCount');
    const thinkingTabLatestEl = document.getElementById('thinkingTabLatest');
    const thinkingTabAllEl = document.getElementById('thinkingTabAll');
    const leftTabInfoEl = document.getElementById('leftTabInfo');
    const leftTabGameEl = document.getElementById('leftTabGame');
    const leftTabTimerEl = document.getElementById('leftTabTimer');
    const leftTabSetupEl = document.getElementById('leftTabSetup');
    const leftTabOnlineEl = document.getElementById('leftTabOnline');
    const leftPaneInfoEl = document.getElementById('leftPaneInfo');
    const leftPaneGameEl = document.getElementById('leftPaneGame');
    const leftPaneTimerEl = document.getElementById('leftPaneTimer');
    const leftPaneSetupEl = document.getElementById('leftPaneSetup');
    const leftPaneOnlineEl = document.getElementById('leftPaneOnline');
    const topTurnPillEl = document.getElementById('topTurnPill');
    const bottomTurnPillEl = document.getElementById('bottomTurnPill');
    const topTurnLabelEl = document.getElementById('topTurnLabel');
    const bottomTurnLabelEl = document.getElementById('bottomTurnLabel');

    // Left sidebar tab switching (pure UI navigation, preserves all DOM elements & listeners)
    function switchLeftTab(tab) {
      const tabs = [
        { key: 'info', btn: leftTabInfoEl, pane: leftPaneInfoEl },
        { key: 'game', btn: leftTabGameEl, pane: leftPaneGameEl },
        { key: 'timer', btn: leftTabTimerEl, pane: leftPaneTimerEl },
        { key: 'setup', btn: leftTabSetupEl, pane: leftPaneSetupEl },
        { key: 'online', btn: leftTabOnlineEl, pane: leftPaneOnlineEl }
      ];
      let activeIdx = 0;
      tabs.forEach((t, i) => {
        const active = t.key === tab;
        if (active) activeIdx = i;
        t.pane.classList.toggle('hidden', !active);
        t.btn.classList.toggle('active', active);
        t.btn.classList.toggle('text-slate-400', !active);
        const icon = t.btn.querySelector('span');
        if (icon) icon.classList.toggle('text-[#4f8df5]', active);
        if (active) {
          t.pane.classList.remove('pane-enter');
          void t.pane.offsetWidth;
          t.pane.classList.add('pane-enter');
        }
      });

      const indicator = document.getElementById('leftTabIndicator');
      if (indicator) {
        indicator.style.transform = `translateX(${activeIdx * 100}%)`;
      }
    }
    // =========================================================================
    // 2B. CHESS CLOCK / TIMER ENGINE (Presets, Increment, Low-Time, Flagfall)
    // =========================================================================
    let timerEnabled = false;
    let timerBaseMs = 5 * 60 * 1000;
    let timerIncMs = 0;
    let timerWhiteMs = timerBaseMs;
    let timerBlackMs = timerBaseMs;
    let timerRunning = false;
    let timerFlagged = false;
    let timerLastTick = null;
    let timerIntervalId = null;

    function formatClockMs(ms) {
      const clamped = Math.max(0, ms);
      const totalSec = clamped / 1000;
      if (totalSec < 10) {
        const s = Math.floor(totalSec);
        const tenths = Math.floor((clamped % 1000) / 100);
        return `0:0${s}.${tenths}`;
      }
      const whole = Math.ceil(totalSec);
      const m = Math.floor(whole / 60);
      const s = whole % 60;
      return `${m}:${String(s).padStart(2, '0')}`;
    }

    function stopClockTick() {
      timerRunning = false;
      timerLastTick = null;
      if (timerIntervalId) {
        clearInterval(timerIntervalId);
        timerIntervalId = null;
      }
    }

    function resetClocks() {
      stopClockTick();
      timerFlagged = false;
      timerWhiteMs = timerBaseMs;
      timerBlackMs = timerBaseMs;
      updateTimerTabUI();
      updatePlayerBars();
    }

    function startClockIfReady() {
      if (!timerEnabled || timerFlagged || game.game_over()) return;
      if (!timerRunning) {
        timerRunning = true;
        timerLastTick = performance.now();
        timerIntervalId = setInterval(tickChessClock, 100);
      }
    }

    function onMoveCompletedClock(movedColor) {
      if (!timerEnabled || timerFlagged) return;
      if (timerIncMs > 0 && timerRunning) {
        if (movedColor === 'w') timerWhiteMs += timerIncMs;
        else timerBlackMs += timerIncMs;
      }
      if (game.game_over()) {
        stopClockTick();
      } else {
        startClockIfReady();
        timerLastTick = performance.now();
      }
      updateTimerTabUI();
      updatePlayerBars();
    }

    function tickChessClock() {
      if (!timerEnabled || !timerRunning || timerFlagged || game.game_over()) {
        stopClockTick();
        return;
      }
      const now = performance.now();
      const dt = Math.max(0, now - (timerLastTick || now));
      timerLastTick = now;

      if (game.turn() === 'w') {
        timerWhiteMs = Math.max(0, timerWhiteMs - dt);
        if (timerWhiteMs <= 0) return handleTimeOut('w');
      } else {
        timerBlackMs = Math.max(0, timerBlackMs - dt);
        if (timerBlackMs <= 0) return handleTimeOut('b');
      }

      updateTimerTabUI();
      updatePlayerBars();
    }

    function handleTimeOut(flaggedColor) {
      timerFlagged = true;
      stopClockTick();
      clearTimeout(arenaTimer);
      isAiBusy = false;
      const loser = flaggedColor === 'w' ? 'White' : 'Black';
      const winner = flaggedColor === 'w' ? 'Black' : 'White';
      gameStatusTextEl.textContent = `Time Out — ${winner} wins!`;
      playSfx('gameover');
      showGameOver('Time Out!', `${loser} ran out of time. ${winner} wins.`, '⏱');
      updateTimerTabUI();
      updatePlayerBars();
    }

    function applyTimeControl(minutes, incSec, autoEnable = true) {
      const m = Math.max(1, Math.min(180, Number(minutes) || 5));
      const inc = Math.max(0, Math.min(60, Number(incSec) || 0));
      timerBaseMs = m * 60 * 1000;
      timerIncMs = inc * 1000;
      if (autoEnable) timerEnabled = true;
      document.getElementById('customMinInput').value = m;
      document.getElementById('customIncInput').value = inc;
      resetClocks();
      if (autoEnable) {
        showToast(`Timer set: ${m}+${inc}`);
        if (game.history().length > 0 && !game.game_over()) startClockIfReady();
      }
    }

    function updateTimerTabUI() {
      const toggleBtn = document.getElementById('timerToggleBtn');
      const subtitle = document.getElementById('timerStatusSubtitle');
      const wPrev = document.getElementById('timerWhitePreview');
      const bPrev = document.getElementById('timerBlackPreview');
      if (!toggleBtn) return;

      const baseMin = Math.round(timerBaseMs / 60000);
      const incSec = Math.round(timerIncMs / 1000);

      if (timerEnabled) {
        toggleBtn.textContent = 'On';
        toggleBtn.className = 'px-3 py-1 rounded-full text-[10.5px] font-bold border transition bg-[#2c5bd4]/35 border-[#4f8df5]/70 text-blue-100';
        subtitle.textContent = timerRunning ? `Active · ${baseMin}+${incSec}` : `Ready · ${baseMin}+${incSec}`;
        wPrev.textContent = formatClockMs(timerWhiteMs);
        bPrev.textContent = formatClockMs(timerBlackMs);
      } else {
        toggleBtn.textContent = 'Off';
        toggleBtn.className = 'px-3 py-1 rounded-full text-[10.5px] font-bold border transition bg-[#1b1d23] border-white/10 text-slate-300 hover:bg-[#252932]';
        subtitle.textContent = 'Off — Unlimited time';
        wPrev.textContent = '--:--';
        bPrev.textContent = '--:--';
      }

      document.querySelectorAll('.timer-preset-btn').forEach(btn => {
        const match = timerEnabled &&
          Number(btn.dataset.min) === baseMin &&
          Number(btn.dataset.inc) === incSec;
        btn.className = match
          ? 'timer-preset-btn py-1.5 rounded-xl text-[11px] font-bold border transition bg-[#2c5bd4]/35 border-[#4f8df5]/70 text-blue-100'
          : 'timer-preset-btn py-1.5 rounded-xl text-[11px] font-bold border transition bg-[#1b1d23] border-white/[0.08] text-slate-200 hover:bg-[#252932]';
      });
    }


    // =========================================================================
    // 3. STOCKFISH WEB WORKER + GRACEFUL BUILT-IN ALPHA-BETA FALLBACK
    // =========================================================================
    let stockfishWorker = null;
    let stockfishReady = false;
    let sfPendingResolve = null;

    function initStockfish() {
      try {
        const workerCode = `importScripts('https://cdnjs.cloudflare.com/ajax/libs/stockfish.js/10.0.2/stockfish.js');`;
        const blob = new Blob([workerCode], { type: 'application/javascript' });
        stockfishWorker = new Worker(URL.createObjectURL(blob));

        stockfishWorker.onmessage = (event) => {
          const line = String(event.data || '');
          if (line === 'uciok') {
            stockfishReady = true;
            engineDotEl.className = 'w-2 h-2 rounded-full bg-emerald-400';
            engineStatusTextEl.textContent = 'Stockfish 10 Ready';
          }
          if (line.startsWith('info depth')) {
            const depthMatch = line.match(/depth (\d+)/);
            const cpMatch = line.match(/score cp (-?\d+)/);
            const mateMatch = line.match(/score mate (-?\d+)/);
            const sideSign = game.turn() === 'w' ? 1 : -1;
            if (depthMatch) lastEvalDepth = parseInt(depthMatch[1], 10);
            if (mateMatch) {
              lastEvalMate = parseInt(mateMatch[1], 10) * sideSign;
              lastEvalCp = lastEvalMate > 0 ? 10000 : -10000;
              updateEvalUI();
            } else if (cpMatch) {
              lastEvalMate = null;
              lastEvalCp = parseInt(cpMatch[1], 10) * sideSign;
              updateEvalUI();
            }
          }
          if (line.startsWith('bestmove') && sfPendingResolve) {
            const best = line.split(' ')[1];
            const resolver = sfPendingResolve;
            sfPendingResolve = null;
            resolver(best);
          }
        };

        stockfishWorker.onerror = () => {
          enableFallbackEngine();
        };

        stockfishWorker.postMessage('uci');

        setTimeout(() => {
          if (!stockfishReady) enableFallbackEngine();
        }, 3500);
      } catch (err) {
        enableFallbackEngine();
      }
    }

    function enableFallbackEngine() {
      if (stockfishWorker) {
        try { stockfishWorker.terminate(); } catch (_) {}
        stockfishWorker = null;
      }
      stockfishReady = false;
      engineDotEl.className = 'w-2 h-2 rounded-full bg-amber-400';
      engineStatusTextEl.textContent = 'Local Engine (Fallback)';
    }

    const PST = {
      p: [0,0,0,0,0,0,0,0, 50,50,50,50,50,50,50,50, 10,10,20,30,30,20,10,10, 5,5,10,25,25,10,5,5, 0,0,0,20,20,0,0,0, 5,-5,-10,0,0,-10,-5,5, 5,10,10,-20,-20,10,10,5, 0,0,0,0,0,0,0,0],
      n: [-50,-40,-30,-30,-30,-30,-40,-50, -40,-20,0,0,0,0,-20,-40, -30,0,10,15,15,10,0,-30, -30,5,15,20,20,15,5,-30, -30,0,15,20,20,15,0,-30, -30,5,10,15,15,10,5,-30, -40,-20,0,5,5,0,-20,-40, -50,-40,-30,-30,-30,-30,-40,-50],
      b: [-20,-10,-10,-10,-10,-10,-10,-20, -10,0,0,0,0,0,0,-10, -10,0,5,10,10,5,0,-10, -10,5,5,10,10,5,5,-10, -10,0,10,10,10,10,0,-10, -10,10,10,10,10,10,10,-10, -10,5,0,0,0,0,5,-10, -20,-10,-10,-10,-10,-10,-10,-20],
      r: [0,0,0,0,0,0,0,0, 5,10,10,10,10,10,10,5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, -5,0,0,0,0,0,0,-5, 0,0,0,5,5,0,0,0],
      q: [-20,-10,-10,-5,-5,-10,-10,-20, -10,0,0,0,0,0,0,-10, -10,0,5,5,5,5,0,-10, -5,0,5,5,5,5,0,-5, 0,0,5,5,5,5,0,-5, -10,5,5,5,5,5,0,-10, -10,0,5,0,0,0,0,-10, -20,-10,-10,-5,-5,-10,-10,-20],
      k: [-30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -30,-40,-40,-50,-50,-40,-40,-30, -20,-30,-30,-40,-40,-30,-30,-20, -10,-20,-20,-20,-20,-20,-20,-10, 20,20,0,0,0,0,20,20, 20,30,10,0,0,10,30,20]
    };

    function evaluateBoardStatic(chessObj) {
      if (chessObj.in_checkmate()) {
        return chessObj.turn() === 'w' ? -9999 : 9999;
      }
      if (chessObj.in_draw() || chessObj.in_stalemate() || chessObj.insufficient_material()) return 0;
      const b = chessObj.board();
      const val = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 20000 };
      let score = 0;
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const piece = b[r][c];
          if (!piece) continue;
          const idx = piece.color === 'w' ? r * 8 + c : (7 - r) * 8 + c;
          const pts = val[piece.type] + (PST[piece.type][idx] || 0);
          score += piece.color === 'w' ? pts : -pts;
        }
      }
      return score;
    }

    function minimax(chessObj, depth, alpha, beta, maximizing) {
      if (depth === 0 || chessObj.game_over()) {
        return evaluateBoardStatic(chessObj);
      }
      const moves = chessObj.moves({ verbose: true });
      moves.sort((a, b) => (b.captured ? 1 : 0) - (a.captured ? 1 : 0));

      if (maximizing) {
        let best = -Infinity;
        for (const m of moves) {
          chessObj.move(m);
          best = Math.max(best, minimax(chessObj, depth - 1, alpha, beta, false));
          chessObj.undo();
          alpha = Math.max(alpha, best);
          if (beta <= alpha) break;
        }
        return best;
      } else {
        let best = Infinity;
        for (const m of moves) {
          chessObj.move(m);
          best = Math.min(best, minimax(chessObj, depth - 1, alpha, beta, true));
          chessObj.undo();
          beta = Math.min(beta, best);
          if (beta <= alpha) break;
        }
        return best;
      }
    }

    function getLocalBestMove(chessObj, requestedDepth) {
      const depth = Math.min(Math.max(requestedDepth, 1), 3);
      const moves = chessObj.moves({ verbose: true });
      if (!moves.length) return null;
      const isMax = chessObj.turn() === 'w';
      let bestMove = moves[0];
      let bestVal = isMax ? -Infinity : Infinity;

      for (const m of moves) {
        chessObj.move(m);
        const val = minimax(chessObj, depth - 1, -Infinity, Infinity, !isMax);
        chessObj.undo();
        if (isMax ? val > bestVal : val < bestVal) {
          bestVal = val;
          bestMove = m;
        }
      }
      lastEvalMate = null;
      lastEvalCp = bestVal;
      lastEvalDepth = depth;
      updateEvalUI();
      return bestMove.from + bestMove.to + (bestMove.promotion || '');
    }

    async function askStockfish(fen, depth) {
      if (stockfishReady && stockfishWorker) {
        return new Promise((resolve) => {
          sfPendingResolve = resolve;
          stockfishWorker.postMessage('stop');
          stockfishWorker.postMessage('position fen ' + fen);
          stockfishWorker.postMessage('go depth ' + Math.min(depth, 12));
          setTimeout(() => {
            if (sfPendingResolve === resolve) {
              sfPendingResolve = null;
              resolve(getLocalBestMove(new Chess(fen), Math.min(depth, 2)));
            }
          }, 5000);
        });
      }
      await new Promise(r => setTimeout(r, 180));
      return getLocalBestMove(new Chess(fen), depth);
    }

    function refreshEvaluation() {
      if (game.game_over()) {
        if (game.in_checkmate()) {
          lastEvalMate = game.turn() === 'w' ? -0 : 0;
          lastEvalCp = game.turn() === 'w' ? -10000 : 10000;
        } else {
          lastEvalMate = null;
          lastEvalCp = 0;
        }
        updateEvalUI();
        return;
      }
      if (stockfishReady && stockfishWorker && !sfPendingResolve) {
        stockfishWorker.postMessage('stop');
        stockfishWorker.postMessage('position fen ' + game.fen());
        stockfishWorker.postMessage('go depth 8');
      } else {
        lastEvalMate = null;
        lastEvalCp = evaluateBoardStatic(game);
        lastEvalDepth = 1;
        updateEvalUI();
      }
    }

    function updateEvalUI() {
      let pct = 50;
      let label = '0.0';
      let pill = 'Eval: 0.00';

      if (lastEvalMate !== null) {
        const sign = lastEvalMate > 0 ? '+' : '-';
        label = `M${Math.abs(lastEvalMate)}`;
        pill = `Eval: ${sign}M${Math.abs(lastEvalMate)}`;
        pct = lastEvalMate >= 0 ? 96 : 4;
      } else {
        const pawns = lastEvalCp / 100;
        const clamped = Math.max(-8, Math.min(8, pawns));
        pct = 50 + (clamped / 8) * 46;
        label = (pawns >= 0 ? '+' : '') + pawns.toFixed(1);
        pill = `Eval: ${(pawns >= 0 ? '+' : '') + pawns.toFixed(2)}`;
      }

      evalBottomWhiteEl.style.height = `${pct}%`;
      evalDepthBadgeEl.textContent = lastEvalDepth ? `depth ${lastEvalDepth}` : 'depth —';

      // Smoothly interpolate numeric eval text when not a mate score
      if (lastEvalMate !== null) {
        cancelAnimationFrame(window._evalTweenRaf);
        evalBarLabelEl.textContent = label;
        evalReadoutPillEl.textContent = pill;
        if (topEvalMiniEl) topEvalMiniEl.textContent = label;
      } else {
        const target = lastEvalCp / 100;
        const from = typeof window._evalDisplayVal === 'number' ? window._evalDisplayVal : target;
        const startTime = performance.now();
        const duration = 360;
        cancelAnimationFrame(window._evalTweenRaf);
        const step = (now) => {
          const t = Math.min(1, (now - startTime) / duration);
          const eased = 1 - Math.pow(1 - t, 3); // easeOutCubic
          const cur = from + (target - from) * eased;
          window._evalDisplayVal = cur;
          const s1 = (cur >= 0 ? '+' : '') + cur.toFixed(1);
          const s2 = `Eval: ${(cur >= 0 ? '+' : '') + cur.toFixed(2)}`;
          evalBarLabelEl.textContent = s1;
          evalReadoutPillEl.textContent = s2;
          if (topEvalMiniEl) topEvalMiniEl.textContent = s1;
          if (t < 1) window._evalTweenRaf = requestAnimationFrame(step);
        };
        window._evalTweenRaf = requestAnimationFrame(step);
      }

      // Subtle ambient aura tint around chessboard based on position balance
      const auraEl = document.getElementById('boardAura');
      if (auraEl) {
        if (lastEvalCp >= 180) {
          auraEl.style.boxShadow = '0 0 90px rgba(226, 232, 240, 0.16), 0 0 42px rgba(79, 141, 245, 0.16)';
        } else if (lastEvalCp <= -180) {
          auraEl.style.boxShadow = '0 0 90px rgba(139, 92, 246, 0.22), 0 0 42px rgba(59, 130, 246, 0.12)';
        } else {
          auraEl.style.boxShadow = '0 0 80px rgba(79, 141, 245, 0.14)';
        }
      }
    }

    // =========================================================================
    // 4. GEMINI AI MOVE PROTOCOL (Structured JSON + Retry + Debug Log)
    // =========================================================================
    const API_KEY_STORAGE_KEY = 'gemini_chess_api_key';

    function getStoredApiKey() {
      try {
        return (localStorage.getItem(API_KEY_STORAGE_KEY) || '').trim();
      } catch (_) {
        return '';
      }
    }

    function updateApiKeyStatusUI() {
      const savedKey = getStoredApiKey();
      const inputEl = document.getElementById('geminiApiKeyInput');
      const badgeEl = document.getElementById('apiKeyStatusBadge');
      const dotEl = document.getElementById('apiKeyStatusDot');
      const textEl = document.getElementById('apiKeyStatusText');

      if (inputEl && document.activeElement !== inputEl) {
        inputEl.value = savedKey;
      }

      if (savedKey) {
        badgeEl.className = 'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9.5px] font-bold bg-emerald-500/15 border border-emerald-500/30 text-emerald-300';
        dotEl.className = 'w-1.5 h-1.5 rounded-full bg-emerald-400';
        textEl.textContent = 'Key Active';
      } else {
        badgeEl.className = 'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9.5px] font-bold bg-amber-500/15 border border-amber-500/30 text-amber-300';
        dotEl.className = 'w-1.5 h-1.5 rounded-full bg-amber-400';
        textEl.textContent = 'No Key — Set Key';
      }
    }

    function addProtocolLog(title, detail, type = 'info') {
      const time = new Date().toLocaleTimeString([], { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
      logEntries.unshift({ time, title, detail, type });
      if (logEntries.length > 40) logEntries.pop();
      logCountBadgeEl.textContent = logEntries.length;

      const colorMap = {
        info: 'border-white/10 text-slate-300 bg-[#1e2027]',
        send: 'border-[#4f8df5]/40 text-blue-200 bg-blue-950/35',
        ok: 'border-emerald-500/40 text-emerald-200 bg-emerald-950/35',
        err: 'border-rose-500/40 text-rose-200 bg-rose-950/35',
      };

      protocolLogEl.innerHTML = logEntries.map(e => `
        <div class="p-2 rounded-lg border ${colorMap[e.type] || colorMap.info}">
          <div class="flex items-center justify-between text-[9px] opacity-75 mb-1">
            <span class="font-bold">${escapeHtml(e.title)}</span>
            <span>${e.time}</span>
          </div>
          <pre class="whitespace-pre-wrap break-all leading-snug">${escapeHtml(e.detail)}</pre>
        </div>
      `).join('');
    }

    function escapeHtml(str) {
      return String(str).replace(/[&<>"']/g, s => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[s]));
    }

    function setGeminiThinkingState(state) {
      if (state === 'thinking') {
        geminiThinkingBadgeEl.className = 'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9.5px] font-bold bg-[#2c5bd4]/30 border border-[#4f8df5]/50 text-blue-100 animate-pulse-soft';
        geminiThinkingDotEl.className = 'w-1.5 h-1.5 rounded-full bg-[#60a5fa]';
        geminiThinkingStatusEl.textContent = 'Thinking...';
        geminiAnalyzingStateEl.classList.remove('hidden');
      } else if (state === 'chosen') {
        geminiThinkingBadgeEl.className = 'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9.5px] font-bold bg-emerald-500/15 border border-emerald-500/30 text-emerald-300';
        geminiThinkingDotEl.className = 'w-1.5 h-1.5 rounded-full bg-emerald-400';
        geminiThinkingStatusEl.textContent = 'Move Chosen';
        geminiAnalyzingStateEl.classList.add('hidden');
      } else if (state === 'error') {
        geminiThinkingBadgeEl.className = 'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9.5px] font-bold bg-rose-500/15 border border-rose-500/30 text-rose-300';
        geminiThinkingDotEl.className = 'w-1.5 h-1.5 rounded-full bg-rose-400';
        geminiThinkingStatusEl.textContent = 'Error';
        geminiAnalyzingStateEl.classList.add('hidden');
      } else {
        geminiThinkingBadgeEl.className = 'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9.5px] font-bold bg-[#1a1c22] border border-white/[0.08] text-slate-300';
        geminiThinkingDotEl.className = 'w-1.5 h-1.5 rounded-full bg-slate-400';
        geminiThinkingStatusEl.textContent = 'Idle';
        geminiAnalyzingStateEl.classList.add('hidden');
      }
    }

    function renderGeminiThinkingBox() {
      thinkingHistoryCountEl.textContent = geminiThoughtHistory.length;

      thinkingTabLatestEl.className = thinkingViewMode === 'latest'
        ? 'px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#2c5bd4]/35 text-blue-100 border border-[#4f8df5]/50 transition'
        : 'px-2 py-0.5 rounded-full text-[10px] font-bold text-slate-400 hover:text-slate-200 border border-transparent transition';

      thinkingTabAllEl.className = thinkingViewMode === 'all'
        ? 'px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#2c5bd4]/35 text-blue-100 border border-[#4f8df5]/50 transition'
        : 'px-2 py-0.5 rounded-full text-[10px] font-bold text-slate-400 hover:text-slate-200 border border-transparent transition';

      if (!geminiThoughtHistory.length) {
        geminiThinkingContentEl.innerHTML = `
          <div class="rounded-xl bg-[#181a20] border border-white/[0.06] p-2.5 text-[11px] text-slate-400 leading-relaxed">
            Gemini's conversational thoughts, candidate moves, key ideas, and next plan will appear here during and after every move.
          </div>
        `;
        return;
      }

      const items = thinkingViewMode === 'latest' ? [geminiThoughtHistory[0]] : geminiThoughtHistory;
      geminiThinkingContentEl.innerHTML = items.map((entry, idx) => {
        const moveLabel = `${entry.moveNum}${entry.side === 'w' ? '.' : '...'} ${entry.san}`;
        const candidateMoves = Array.isArray(entry.candidateMoves) ? entry.candidateMoves : [];
        const ideas = Array.isArray(entry.ideas) ? entry.ideas : [];
        const plan = entry.plan || '';
        return `
        <div class="rounded-xl bg-[#181a20] border ${idx === 0 ? 'border-[#4f8df5]/40 animate-fade-slide-in' : 'border-white/[0.07]'} p-2.5 space-y-2">
          <div class="flex items-center justify-between gap-2">
            <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#2c5bd4]/30 border border-[#4f8df5]/45 text-blue-100 font-mono text-[10.5px] font-bold">
              ${escapeHtml(moveLabel)}
            </span>
            <span class="text-[9.5px] text-slate-400 font-semibold">${entry.side === 'w' ? 'White' : 'Black'}</span>
          </div>

          <p class="text-[11px] text-slate-200 leading-relaxed">${escapeHtml(entry.thought)}</p>

          ${candidateMoves.length ? `
            <div>
              <div class="text-[9px] font-bold uppercase tracking-wider text-slate-400 mb-1">Candidate Moves</div>
              <div class="flex flex-wrap gap-1">
                ${candidateMoves.map(cm => `
                  <span class="px-2 py-0.5 rounded-full bg-[#24272f] border border-white/10 text-slate-200 font-mono text-[9.5px]">${escapeHtml(cm)}</span>
                `).join('')}
              </div>
            </div>
          ` : ''}

          ${ideas.length ? `
            <div>
              <div class="text-[9px] font-bold uppercase tracking-wider text-emerald-300/90 mb-1">Key Ideas</div>
              <ul class="list-disc list-inside space-y-0.5 text-[10.5px] text-slate-300 leading-snug">
                ${ideas.map(idea => `<li>${escapeHtml(idea)}</li>`).join('')}
              </ul>
            </div>
          ` : ''}

          ${plan ? `
            <div class="rounded-lg bg-blue-950/35 border border-[#4f8df5]/30 p-2">
              <div class="text-[9px] font-bold uppercase tracking-wider text-blue-300 mb-0.5">Next Plan</div>
              <p class="text-[10.5px] text-blue-100/90 leading-snug">${escapeHtml(plan)}</p>
            </div>
          ` : ''}

          ${entry.nativeThought ? `
            <details class="rounded-lg bg-[#1e2027] border border-white/[0.07] overflow-hidden group">
              <summary class="px-2 py-1.5 cursor-pointer select-none flex items-center justify-between text-[9px] font-bold uppercase tracking-wider text-amber-300/90 hover:bg-white/[0.04] transition">
                <span>Internal Reasoning</span>
                <span class="text-slate-400 group-open:rotate-180 transition-transform">▼</span>
              </summary>
              <div class="px-2 pb-2 pt-1 border-t border-white/[0.06]">
                <p class="text-[10.5px] text-slate-400 leading-relaxed whitespace-pre-wrap">${escapeHtml(entry.nativeThought)}</p>
              </div>
            </details>
          ` : ''}
        </div>
      `;
      }).join('');
    }

    async function callGeminiForMove() {
      setGeminiThinkingState('thinking');
      const modelName = (document.getElementById('geminiModelInput').value || 'gemini-3-flash-preview').trim();
      const inputKey = (document.getElementById('geminiApiKeyInput')?.value || '').trim();
      const apiKey = inputKey || getStoredApiKey() || '';
      const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${encodeURIComponent(apiKey)}`;

      const fen = game.fen();
      const pgn = game.pgn() || '(Opening position)';
      const legalVerbose = game.moves({ verbose: true });
      const legalSan = legalVerbose.map(m => m.san);
      const legalUci = legalVerbose.map(m => m.from + m.to + (m.promotion || ''));
      const side = game.turn() === 'w' ? 'White' : 'Black';
      const moveNum = Math.floor(game.history().length / 2) + 1;
      const sideCode = game.turn();

      let lastErrorNote = '';

      for (let attempt = 1; attempt <= 3; attempt++) {
        const systemInstruction = `You are a strong, tactical chess engine and engaging commentator playing as ${side}.
Respond ONLY with valid JSON matching this schema:
{
  "move": "<exact legal SAN move>",
  "thought": "<2-4 sentence conversational explanation of the position, threats, and why this move is best>",
  "ideas": ["<key tactical/positional idea 1>", "<key idea 2>"],
  "candidate_moves": ["<other move considered>", "<another move considered>"],
  "plan": "<what you plan to do over the next 1-2 moves>"
}
The "move" field MUST be exactly one move from the provided Legal Moves (SAN) list.`;

        const userPrompt = `Current Position (FEN): ${fen}
Game PGN: ${pgn}
Turn: ${side}
Legal Moves (SAN): ${legalSan.join(', ')}
Legal Moves (UCI): ${legalUci.join(', ')}
${lastErrorNote ? `\nCORRECTION REQUIRED: ${lastErrorNote}\nPick strictly one legal move from the SAN list above.` : ''}
Choose the strongest legal move now.`;

        addProtocolLog(`→ Gemini Request (Attempt ${attempt}/3)`, `Model: ${modelName}\nFEN: ${fen}\nLegal (${legalSan.length}): ${legalSan.slice(0, 18).join(', ')}${legalSan.length > 18 ? '…' : ''}`, 'send');

        const payload = {
          contents: [{ parts: [{ text: userPrompt }] }],
          systemInstruction: { parts: [{ text: systemInstruction }] },
          generationConfig: {
            responseMimeType: 'application/json',
            responseSchema: {
              type: 'OBJECT',
              properties: {
                move: { type: 'STRING' },
                thought: { type: 'STRING' },
                ideas: { type: 'ARRAY', items: { type: 'STRING' } },
                candidate_moves: { type: 'ARRAY', items: { type: 'STRING' } },
                plan: { type: 'STRING' }
              },
              required: ['move', 'thought']
            },
            temperature: 0.25
          }
        };

        try {
          const resp = await fetch(apiUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });

          if (!resp.ok) {
            if (resp.status === 400 || resp.status === 403) {
              const authMsg = `Authentication failed (HTTP ${resp.status}). Please enter a valid Gemini API key in Setup → Gemini API Key and click Save.`;
              addProtocolLog(`✗ API Key Error (HTTP ${resp.status})`, authMsg, 'err');
              showToast('Invalid or missing Gemini API key. Open Setup to add your key.');
              break;
            }
            throw new Error(`HTTP ${resp.status}`);
          }

          const data = await resp.json();
          const parts = data?.candidates?.[0]?.content?.parts || [];
          const nativeThought = parts
            .filter(p => p && p.thought === true && typeof p.text === 'string')
            .map(p => p.text.trim())
            .filter(Boolean)
            .join('\n\n');
          const textPart = parts.find(p => p && !p.thought && typeof p.text === 'string') || parts[0];
          const rawText = textPart?.text || '';
          addProtocolLog(`← Gemini Raw Response`, rawText, 'info');

          let parsed = null;
          try {
            parsed = JSON.parse(rawText);
          } catch (_) {
            const match = rawText.match(/\{[\s\S]*\}/);
            if (match) parsed = JSON.parse(match[0]);
          }

          const candidateMove = (parsed?.move || '').trim();
          const thought = (parsed?.thought || 'Calculated tactical continuation.').trim();
          const ideas = Array.isArray(parsed?.ideas) ? parsed.ideas.map(String) : [];
          const candidateMoves = Array.isArray(parsed?.candidate_moves) ? parsed.candidate_moves.map(String) : [];
          const plan = typeof parsed?.plan === 'string' ? parsed.plan.trim() : '';

          const testGame = new Chess(fen);
          let applied = testGame.move(candidateMove, { sloppy: true });
          if (!applied && legalUci.includes(candidateMove)) {
            applied = testGame.move({
              from: candidateMove.slice(0, 2),
              to: candidateMove.slice(2, 4),
              promotion: candidateMove[4] || undefined
            });
          }

          if (applied) {
            addProtocolLog(`✓ Validated Move: ${applied.san}`, `Thought: ${thought}`, 'ok');
            geminiThoughtHistory.unshift({
              moveNum,
              side: sideCode,
              san: applied.san,
              thought,
              ideas,
              candidateMoves,
              plan,
              nativeThought: nativeThought || ''
            });
            renderGeminiThinkingBox();
            setGeminiThinkingState('chosen');
            return { san: applied.san, thought };
          } else {
            lastErrorNote = `Your previous move "${candidateMove}" is illegal or invalid.`;
            addProtocolLog(`✗ Illegal Move Rejected`, lastErrorNote, 'err');
          }
        } catch (err) {
          lastErrorNote = `Network/API error: ${err.message}`;
          addProtocolLog(`✗ API Error (Attempt ${attempt})`, lastErrorNote, 'err');
          if (attempt < 3) await new Promise(r => setTimeout(r, 800 * attempt));
        }
      }

      const fallbackUci = await askStockfish(fen, 2);
      const fbGame = new Chess(fen);
      const fbApplied = fbGame.move({
        from: fallbackUci.slice(0, 2),
        to: fallbackUci.slice(2, 4),
        promotion: fallbackUci[4] || undefined
      });
      const fallbackThought = 'Fallback tactical move played (Gemini API unavailable).';
      addProtocolLog(`⚠ Fallback Engine Used`, `Applied ${fbApplied?.san || fallbackUci} because Gemini could not respond.`, 'err');
      geminiThoughtHistory.unshift({
        moveNum,
        side: sideCode,
        san: fbApplied ? fbApplied.san : fallbackUci,
        thought: fallbackThought,
        ideas: [],
        candidateMoves: [],
        plan: '',
        nativeThought: ''
      });
      renderGeminiThinkingBox();
      setGeminiThinkingState('error');
      showToast('Gemini unreachable — used Stockfish fallback for this move.');
      return {
        san: fbApplied ? fbApplied.san : fallbackUci,
        thought: fallbackThought
      };
    }

    // =========================================================================
    // 5. GAME FLOW & TURN ORCHESTRATION
    // =========================================================================
    const prefersReducedMotion = () =>
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function animateMoveTransition(moveObj, onDone) {
      if (!moveObj || prefersReducedMotion()) {
        if (onDone) onDone();
        return;
      }

      const movesToAnimate = [{ from: moveObj.from, to: moveObj.to }];
      if (moveObj.flags && (moveObj.flags.includes('k') || moveObj.flags.includes('q'))) {
        const rank = moveObj.color === 'w' ? '1' : '8';
        if (moveObj.flags.includes('k')) movesToAnimate.push({ from: `h${rank}`, to: `f${rank}` });
        if (moveObj.flags.includes('q')) movesToAnimate.push({ from: `a${rank}`, to: `d${rank}` });
      }

      const boardRect = boardEl.getBoundingClientRect();
      const ghosts = [];

      if (moveObj.captured) {
        const capSq = moveObj.flags && moveObj.flags.includes('e')
          ? moveObj.to[0] + moveObj.from[1]
          : moveObj.to;
        const capEl = boardEl.querySelector(`[data-sq="${capSq}"]`);
        const capPieceSvg = capEl ? capEl.querySelector('.piece-svg') : null;
        if (capEl && capPieceSvg) {
          const capRect = capEl.getBoundingClientRect();
          const fadeWrap = document.createElement('div');
          fadeWrap.className = 'piece-capture-fade';
          fadeWrap.style.left = `${capRect.left - boardRect.left}px`;
          fadeWrap.style.top = `${capRect.top - boardRect.top}px`;
          fadeWrap.style.width = `${capRect.width}px`;
          fadeWrap.style.height = `${capRect.height}px`;
          fadeWrap.innerHTML = capPieceSvg.outerHTML;
          boardEl.appendChild(fadeWrap);
          setTimeout(() => fadeWrap.remove(), 250);
        }
      }

      movesToAnimate.forEach(({ from, to }) => {
        const fromEl = boardEl.querySelector(`[data-sq="${from}"]`);
        const toEl = boardEl.querySelector(`[data-sq="${to}"]`);
        const pieceWrap = fromEl ? fromEl.querySelector('[data-piece-sq]') : null;
        if (!fromEl || !toEl || !pieceWrap) return;

        const fromRect = fromEl.getBoundingClientRect();
        const toRect = toEl.getBoundingClientRect();
        const dx = toRect.left - fromRect.left;
        const dy = toRect.top - fromRect.top;

        const ghost = document.createElement('div');
        ghost.className = 'piece-ghost';
        ghost.style.left = `${fromRect.left - boardRect.left}px`;
        ghost.style.top = `${fromRect.top - boardRect.top}px`;
        ghost.style.width = `${fromRect.width}px`;
        ghost.style.height = `${fromRect.height}px`;
        ghost.style.transform = 'translate3d(0, 0, 0) scale(1.06)';
        ghost.innerHTML = pieceWrap.innerHTML;

        pieceWrap.style.visibility = 'hidden';
        boardEl.appendChild(ghost);
        ghosts.push({ ghost, dx, dy });
      });

      if (!ghosts.length) {
        if (onDone) onDone();
        return;
      }

      requestAnimationFrame(() => {
        ghosts.forEach(({ ghost, dx, dy }) => {
          ghost.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(1)`;
        });
      });

      setTimeout(() => {
        ghosts.forEach(({ ghost }) => ghost.remove());
        if (onDone) onDone();
        const destPiece = boardEl.querySelector(`[data-sq="${moveObj.to}"] .piece-svg`);
        if (destPiece) {
          destPiece.classList.add('piece-settle');
          setTimeout(() => destPiece.classList.remove('piece-settle'), 230);
        }
      }, 255);
    }

    function isHumanTurn() {
      if (mode === 'arena' || timerFlagged) return false;
      if (mode === 'p2p') {
        return p2pConn && p2pConn.connected && game.turn() === playerColor && !game.game_over() && !isAiBusy;
      }
      return game.turn() === playerColor && !game.game_over() && !isAiBusy;
    }

    async function maybeTriggerAiTurn() {
      if (mode === 'p2p') return;
      if (game.game_over() || timerFlagged) return;
      clearTimeout(arenaTimer);

      const turn = game.turn();
      let whoPlays = null;

      if (mode === 'arena') {
        whoPlays = turn === 'w' ? 'stockfish' : 'gemini';
      } else if (turn !== playerColor) {
        whoPlays = mode;
      }

      if (!whoPlays) return;

      isAiBusy = true;
      updatePlayerBars();

      let appliedMove = null;
      if (whoPlays === 'gemini') {
        const res = await callGeminiForMove();
        if (res && res.san && !game.game_over()) {
          const mv = game.move(res.san, { sloppy: true });
          if (mv) {
            appliedMove = mv;
            lastMove = { from: mv.from, to: mv.to };
            aiThoughtTextEl.textContent = `Gemini (${mv.san}): "${res.thought}"`;
          }
        }
      } else {
        const depth = parseInt(document.getElementById('stockfishDepthSelect').value, 10) || 3;
        const uci = await askStockfish(game.fen(), depth);
        if (uci && uci.length >= 4 && !game.game_over()) {
          const mv = game.move({
            from: uci.slice(0, 2),
            to: uci.slice(2, 4),
            promotion: uci[4] || undefined
          });
          if (mv) {
            appliedMove = mv;
            lastMove = { from: mv.from, to: mv.to };
            if (mode === 'arena') {
              aiThoughtTextEl.textContent = `Stockfish played ${mv.san} at depth ${depth}.`;
            } else {
              aiThoughtTextEl.textContent = `Stockfish responded with ${mv.san} (depth ${depth}).`;
            }
          }
        }
      }

      isAiBusy = false;
      hintMove = null;
      hintBannerEl.classList.add('hidden');
      if (appliedMove) { playMoveSfx(appliedMove); onMoveCompletedClock(appliedMove.color); }
      animateMoveTransition(appliedMove, () => {
        renderAll();
        refreshEvaluation();
        if (mode === 'arena' && !game.game_over()) {
          arenaTimer = setTimeout(maybeTriggerAiTurn, 650);
        }
      });
    }

    function executeUserMove(from, to, promotion = null) {
      const moveSpec = promotion ? { from, to, promotion } : { from, to };
      const mv = game.move(moveSpec);
      if (!mv) return false;
      lastMove = { from: mv.from, to: mv.to };
      selectedSquare = null;
      legalTargets = [];
      hintMove = null;
      hintBannerEl.classList.add('hidden');
      playMoveSfx(mv);
      onMoveCompletedClock(mv.color);
      if (mode === 'p2p' && p2pConn && p2pConn.connected) {
        const sent = p2pConn.send({
          kind: 'move',
          from: mv.from,
          to: mv.to,
          promotion: mv.promotion || null,
          san: mv.san,
          fen: game.fen(),
          pgn: game.pgn()
        });
        if (!sent) {
          console.warn('P2P send failed — channel not open');
          showToast('Move not sent — connection issue');
        }
      }
      animateMoveTransition(mv, () => {
        renderAll();
        refreshEvaluation();
        if (mode !== 'p2p') setTimeout(maybeTriggerAiTurn, 180);
      });
      return true;
    }

    function applyRemoteMove(from, to, promotion, fen, pgn) {
      if (game.game_over() || timerFlagged) return;
      // Prefer applying the explicit move; fall back to full FEN/PGN if needed
      let mv = null;
      try {
        const moveSpec = promotion ? { from, to, promotion } : { from, to };
        mv = game.move(moveSpec);
      } catch (_) {}
      if (!mv && (fen || pgn)) {
        try {
          if (pgn) { game.reset(); game.load_pgn(pgn); }
          else if (fen) { game.load(fen); }
          const hist = game.history({ verbose: true });
          mv = hist.length ? hist[hist.length - 1] : null;
          if (mv) lastMove = { from: mv.from, to: mv.to };
          selectedSquare = null;
          legalTargets = [];
          hintMove = null;
          hintBannerEl.classList.add('hidden');
          if (mv) playMoveSfx(mv);
          renderAll();
          refreshEvaluation();
          return;
        } catch (err) {
          console.warn('P2P remote state apply failed', err);
          return;
        }
      }
      if (!mv) {
        console.warn('P2P remote move rejected', from, to, promotion);
        return;
      }
      lastMove = { from: mv.from, to: mv.to };
      selectedSquare = null;
      legalTargets = [];
      hintMove = null;
      hintBannerEl.classList.add('hidden');
      playMoveSfx(mv);
      onMoveCompletedClock(mv.color);
      animateMoveTransition(mv, () => {
        renderAll();
        refreshEvaluation();
      });
    }

    function attemptMove(from, to) {
      const moves = game.moves({ square: from, verbose: true });
      const matching = moves.filter(m => m.to === to);
      if (!matching.length) return false;

      if (matching.some(m => m.promotion)) {
        pendingPromotion = { from, to };
        showPromotionModal(game.turn());
        return true;
      }
      return executeUserMove(from, to);
    }

    function showPromotionModal(color) {
      const opts = ['q', 'r', 'b', 'n'];
      promotionChoicesEl.innerHTML = opts.map(p => `
        <button data-promo="${p}" class="w-12 h-12 rounded-xl ro-btn flex items-center justify-center">
          ${PIECE_SVGS[color + p.toUpperCase()]}
        </button>
      `).join('');
      promotionChoicesEl.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', () => {
          const p = btn.dataset.promo;
          promotionModalEl.classList.add('hidden');
          if (pendingPromotion) {
            executeUserMove(pendingPromotion.from, pendingPromotion.to, p);
            pendingPromotion = null;
          }
        });
      });
      promotionModalEl.classList.remove('hidden');
    }

    // =========================================================================
    // 6. BOARD & UI RENDERING (RoChess Palette + Lavender Last Move!)
    // =========================================================================
    function getThemePalette() {
      if (boardTheme === 'emerald') {
        return {
          light: '#eeeed2',
          dark: '#769656',
          lastLight: '#f6f669',
          lastDark: '#baca44',
          select: '#facc15'
        };
      }
      if (boardTheme === 'wood') {
        return {
          light: '#f0d9b5',
          dark: '#b58863',
          lastLight: '#f5e17a',
          lastDark: '#c9b452',
          select: '#fbbf24'
        };
      }
      // Default: RoChess! Cool off-white + Steel-Slate Blue + Lavender-Periwinkle Last Move
      return {
        light: '#eef1f5',
        dark: '#6884a7',
        lastLight: '#cabdfa',
        lastDark: '#9e8de6',
        select: '#8d75f0'
      };
    }

    function renderBoard() {
      const files = ['a','b','c','d','e','f','g','h'];
      const ranks = ['8','7','6','5','4','3','2','1'];
      const displayRanks = boardOrientation === 'w' ? ranks : [...ranks].reverse();
      const displayFiles = boardOrientation === 'w' ? files : [...files].reverse();

      const palette = getThemePalette();
      const inCheckSquare = findKingInCheckSquare();
      let html = '';

      displayRanks.forEach((rank, rIdx) => {
        displayFiles.forEach((file, fIdx) => {
          const sq = file + rank;
          const isLight = (files.indexOf(file) + parseInt(rank, 10)) % 2 === 1;
          let bg = isLight ? palette.light : palette.dark;

          if (lastMove && (lastMove.from === sq || lastMove.to === sq)) {
            bg = isLight ? palette.lastLight : palette.lastDark;
          }
          if (selectedSquare === sq) {
            bg = palette.select;
          }
          if (hintMove && (hintMove.from === sq || hintMove.to === sq)) {
            bg = '#38bdf8';
          }
          if (inCheckSquare === sq) {
            bg = '#ef4444';
          }

          const piece = game.get(sq);
          const isLegal = legalTargets.includes(sq);
          const coordTextColor = isLight ? palette.dark : palette.light;

          html += `
            <div class="square${inCheckSquare === sq ? ' square-check' : ''}" data-sq="${sq}" style="background-color:${bg};">
              ${fIdx === 0 ? `<span class="coord-label coord-rank" style="color:${coordTextColor}">${rank}</span>` : ''}
              ${rIdx === 7 ? `<span class="coord-label coord-file" style="color:${coordTextColor}">${file}</span>` : ''}
              ${piece ? `<div class="w-full h-full flex items-center justify-center" draggable="false" data-piece-draggable="${isHumanTurn() && piece.color === playerColor}" data-piece-sq="${sq}">${PIECE_SVGS[piece.color + piece.type.toUpperCase()]}</div>` : ''}
              ${isLegal ? (piece ? `<span class="legal-ring"></span>` : `<span class="legal-dot"></span>`) : ''}
            </div>
          `;
        });
      });

      boardEl.innerHTML = html;

      boardEl.querySelectorAll('.square').forEach(el => {
        const sq = el.dataset.sq;
        el.addEventListener('click', () => {
          if (suppressNextClick) {
            suppressNextClick = false;
            return;
          }
          onSquareClick(sq);
        });
      });

      boardEl.querySelectorAll('[data-piece-draggable="true"]').forEach(pieceEl => {
        pieceEl.addEventListener('dragstart', (e) => e.preventDefault());
        pieceEl.addEventListener('pointerdown', (e) => startPointerDrag(e, pieceEl));
      });

      redrawArrows();
    }

    // Smooth Spring-Interpolated SVG Pointer Drag (zero square bg, velocity tilt & snap-back)
    let activeDrag = null;
    let suppressNextClick = false;
    let dragRafId = null;

    function startPointerDrag(e, pieceEl) {
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      if (!isHumanTurn()) return;

      const from = pieceEl.dataset.pieceSq;
      const piece = game.get(from);
      if (!piece || piece.color !== playerColor) return;

      e.preventDefault();
      const rect = pieceEl.getBoundingClientRect();

      activeDrag = {
        from,
        startX: e.clientX,
        startY: e.clientY,
        targetX: e.clientX,
        targetY: e.clientY,
        curX: e.clientX,
        curY: e.clientY,
        tilt: 0,
        width: rect.width,
        height: rect.height,
        originCx: rect.left + rect.width / 2,
        originCy: rect.top + rect.height / 2,
        svgHtml: PIECE_SVGS[piece.color + piece.type.toUpperCase()],
        ghostEl: null,
        hoveredSqEl: null,
        started: false
      };

      window.addEventListener('pointermove', onPointerDragMove);
      window.addEventListener('pointerup', onPointerDragEnd);
      window.addEventListener('pointercancel', onPointerDragCancel);
    }

    function runDragSpringLoop() {
      if (!activeDrag || !activeDrag.started || !activeDrag.ghostEl) return;

      const dx = activeDrag.targetX - activeDrag.curX;
      const dy = activeDrag.targetY - activeDrag.curY;
      const lerp = 0.34;

      activeDrag.curX += dx * lerp;
      activeDrag.curY += dy * lerp;

      // Subtle velocity-based tilt (feels tactile and alive!)
      const desiredTilt = Math.max(-12, Math.min(12, dx * 0.42));
      activeDrag.tilt += (desiredTilt - activeDrag.tilt) * 0.25;

      activeDrag.ghostEl.style.left = `${activeDrag.curX}px`;
      activeDrag.ghostEl.style.top = `${activeDrag.curY}px`;
      activeDrag.ghostEl.style.transform = `translate(-50%, -50%) scale(1.16) rotate(${activeDrag.tilt.toFixed(2)}deg)`;

      dragRafId = requestAnimationFrame(runDragSpringLoop);
    }

    function clearHoveredDragSquare() {
      if (activeDrag && activeDrag.hoveredSqEl) {
        activeDrag.hoveredSqEl.classList.remove('drag-over');
        activeDrag.hoveredSqEl = null;
      }
    }

    function onPointerDragMove(e) {
      if (!activeDrag) return;
      activeDrag.targetX = e.clientX;
      activeDrag.targetY = e.clientY;

      const dist = Math.hypot(e.clientX - activeDrag.startX, e.clientY - activeDrag.startY);
      if (!activeDrag.started && dist > 5) {
        activeDrag.started = true;
        selectedSquare = activeDrag.from;
        legalTargets = game.moves({ square: activeDrag.from, verbose: true }).map(m => m.to);
        renderBoard();

        const originPiece = boardEl.querySelector(`[data-piece-sq="${activeDrag.from}"]`);
        if (originPiece) originPiece.style.opacity = '0';

        const ghost = document.createElement('div');
        ghost.className = 'drag-piece-float';
        ghost.style.width = `${activeDrag.width}px`;
        ghost.style.height = `${activeDrag.height}px`;
        ghost.style.left = `${activeDrag.curX}px`;
        ghost.style.top = `${activeDrag.curY}px`;
        ghost.style.transform = 'translate(-50%, -50%) scale(1.16)';
        ghost.innerHTML = activeDrag.svgHtml;
        document.body.appendChild(ghost);
        activeDrag.ghostEl = ghost;

        cancelAnimationFrame(dragRafId);
        dragRafId = requestAnimationFrame(runDragSpringLoop);
      }

      if (activeDrag.started) {
        const elUnder = document.elementFromPoint(e.clientX, e.clientY);
        const sqEl = elUnder ? elUnder.closest('.square') : null;
        if (sqEl !== activeDrag.hoveredSqEl) {
          clearHoveredDragSquare();
          if (sqEl && legalTargets.includes(sqEl.dataset.sq)) {
            sqEl.classList.add('drag-over');
            activeDrag.hoveredSqEl = sqEl;
          }
        }
      }
    }

    function cleanupPointerDragListeners() {
      cancelAnimationFrame(dragRafId);
      dragRafId = null;
      window.removeEventListener('pointermove', onPointerDragMove);
      window.removeEventListener('pointerup', onPointerDragEnd);
      window.removeEventListener('pointercancel', onPointerDragCancel);
    }

    function onPointerDragEnd(e) {
      if (!activeDrag) return;
      const drag = activeDrag;
      clearHoveredDragSquare();
      cleanupPointerDragListeners();
      activeDrag = null;

      if (!drag.started) {
        return;
      }

      suppressNextClick = true;
      setTimeout(() => { suppressNextClick = false; }, 0);

      const elUnder = document.elementFromPoint(e.clientX, e.clientY);
      const targetSquareEl = elUnder ? elUnder.closest('.square') : null;
      const targetSq = targetSquareEl ? targetSquareEl.dataset.sq : null;

      if (targetSq && targetSq !== drag.from && legalTargets.includes(targetSq)) {
        // Smoothly glide ghost straight to destination square center before landing
        const targetRect = targetSquareEl.getBoundingClientRect();
        const tx = targetRect.left + targetRect.width / 2;
        const ty = targetRect.top + targetRect.height / 2;
        if (drag.ghostEl) {
          const g = drag.ghostEl;
          g.style.transition = 'left 110ms cubic-bezier(0.22, 1, 0.36, 1), top 110ms cubic-bezier(0.22, 1, 0.36, 1), transform 110ms cubic-bezier(0.22, 1, 0.36, 1)';
          requestAnimationFrame(() => {
            g.style.left = `${tx}px`;
            g.style.top = `${ty}px`;
            g.style.transform = 'translate(-50%, -50%) scale(1) rotate(0deg)';
          });
          setTimeout(() => g.remove(), 120);
        }
        // Execute move without double-ghosting
        const moves = game.moves({ square: drag.from, verbose: true });
        const matching = moves.filter(m => m.to === targetSq);
        if (matching.some(m => m.promotion)) {
          pendingPromotion = { from: drag.from, to: targetSq };
          showPromotionModal(game.turn());
        } else {
          // Must go through executeUserMove so P2P peers receive the move
          executeUserMove(drag.from, targetSq);
          const destPiece = boardEl.querySelector(`[data-sq="${targetSq}"] .piece-svg`);
          if (destPiece) {
            destPiece.classList.add('piece-settle');
            setTimeout(() => destPiece.classList.remove('piece-settle'), 230);
          }
        }
      } else {
        // Spring smoothly back to origin square
        if (drag.ghostEl) {
          const g = drag.ghostEl;
          g.style.transition = 'left 200ms cubic-bezier(0.22, 1, 0.36, 1), top 200ms cubic-bezier(0.22, 1, 0.36, 1), transform 200ms cubic-bezier(0.22, 1, 0.36, 1)';
          requestAnimationFrame(() => {
            g.style.left = `${drag.originCx}px`;
            g.style.top = `${drag.originCy}px`;
            g.style.transform = 'translate(-50%, -50%) scale(1) rotate(0deg)';
          });
          setTimeout(() => {
            g.remove();
            renderBoard();
          }, 205);
        } else {
          renderBoard();
        }
      }
    }

    function onPointerDragCancel() {
      if (!activeDrag) return;
      clearHoveredDragSquare();
      const g = activeDrag.ghostEl;
      cleanupPointerDragListeners();
      activeDrag = null;
      if (g) g.remove();
      renderBoard();
    }

    // =========================================================================
    // Board arrows (RMB drag): live preview while held, snap to square on release
    // =========================================================================
    function ensureArrowOverlay() {
      if (arrowSvgEl && arrowSvgEl.isConnected) return arrowSvgEl;
      const frame = boardEl.parentElement;
      if (!frame) return null;
      if (getComputedStyle(frame).position === 'static') {
        frame.style.position = 'relative';
      }
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('class', 'board-arrow-overlay');
      Object.assign(svg.style, {
        position: 'absolute',
        left: '0',
        top: '0',
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: '25',
        overflow: 'visible'
      });
      const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
      const marker = document.createElementNS('http://www.w3.org/2000/svg', 'marker');
      marker.setAttribute('id', 'boardArrowHead');
      marker.setAttribute('viewBox', '0 0 10 10');
      marker.setAttribute('refX', '9');
      marker.setAttribute('refY', '5');
      marker.setAttribute('markerWidth', '4.2');
      marker.setAttribute('markerHeight', '4.2');
      marker.setAttribute('orient', 'auto-start-reverse');
      const tip = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      tip.setAttribute('d', 'M 0 0 L 10 5 L 0 10 z');
      tip.setAttribute('fill', 'rgba(255, 170, 40, 0.92)');
      marker.appendChild(tip);
      const markerPreview = document.createElementNS('http://www.w3.org/2000/svg', 'marker');
      markerPreview.setAttribute('id', 'boardArrowHeadPreview');
      markerPreview.setAttribute('viewBox', '0 0 10 10');
      markerPreview.setAttribute('refX', '9');
      markerPreview.setAttribute('refY', '5');
      markerPreview.setAttribute('markerWidth', '4.2');
      markerPreview.setAttribute('markerHeight', '4.2');
      markerPreview.setAttribute('orient', 'auto-start-reverse');
      const tipP = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      tipP.setAttribute('d', 'M 0 0 L 10 5 L 0 10 z');
      tipP.setAttribute('fill', 'rgba(255, 170, 40, 0.55)');
      markerPreview.appendChild(tipP);
      defs.appendChild(marker);
      defs.appendChild(markerPreview);
      svg.appendChild(defs);
      frame.appendChild(svg);
      arrowSvgEl = svg;
      return arrowSvgEl;
    }

    function squareFromClientPoint(clientX, clientY) {
      const el = document.elementFromPoint(clientX, clientY);
      if (!el) return null;
      const sqEl = el.closest ? el.closest('.square') : null;
      return sqEl && sqEl.dataset.sq ? sqEl.dataset.sq : null;
    }

    function squareCenterInBoard(sq) {
      const el = boardEl.querySelector(`[data-sq="${sq}"]`);
      if (!el) return null;
      const br = boardEl.getBoundingClientRect();
      const sr = el.getBoundingClientRect();
      return {
        x: sr.left + sr.width / 2 - br.left,
        y: sr.top + sr.height / 2 - br.top
      };
    }

    function clientToBoardLocal(clientX, clientY) {
      const br = boardEl.getBoundingClientRect();
      return { x: clientX - br.left, y: clientY - br.top };
    }

    function makeArrowLine(x1, y1, x2, y2, preview, strokePx) {
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      line.setAttribute('x1', x1);
      line.setAttribute('y1', y1);
      line.setAttribute('x2', x2);
      line.setAttribute('y2', y2);
      line.setAttribute('stroke', preview ? 'rgba(255, 170, 40, 0.55)' : 'rgba(255, 170, 40, 0.92)');
      line.setAttribute('stroke-width', String(strokePx));
      line.setAttribute('stroke-linecap', 'round');
      line.setAttribute('marker-end', preview ? 'url(#boardArrowHeadPreview)' : 'url(#boardArrowHead)');
      line.setAttribute('opacity', preview ? '0.85' : '1');
      return line;
    }

    function redrawArrows() {
      const svg = ensureArrowOverlay();
      if (!svg) return;
      const br = boardEl.getBoundingClientRect();
      const w = Math.max(1, br.width);
      const h = Math.max(1, br.height);
      svg.setAttribute('viewBox', `0 0 ${w} ${h}`);
      svg.setAttribute('preserveAspectRatio', 'none');

      // Clear previous lines (keep defs)
      while (svg.childNodes.length > 1) svg.removeChild(svg.lastChild);

      const strokePx = Math.max(8, Math.min(18, w / 28));
      const markerSize = Math.max(3.5, Math.min(5.5, w / 90));
      const head = svg.querySelector('#boardArrowHead');
      const headP = svg.querySelector('#boardArrowHeadPreview');
      if (head) {
        head.setAttribute('markerWidth', String(markerSize));
        head.setAttribute('markerHeight', String(markerSize));
      }
      if (headP) {
        headP.setAttribute('markerWidth', String(markerSize));
        headP.setAttribute('markerHeight', String(markerSize));
      }

      for (const a of drawnArrows) {
        const from = squareCenterInBoard(a.from);
        const to = squareCenterInBoard(a.to);
        if (!from || !to) continue;
        // Shorten slightly so head sits before square center
        const dx = to.x - from.x;
        const dy = to.y - from.y;
        const len = Math.hypot(dx, dy) || 1;
        const shorten = Math.min(len * 0.14, strokePx * 1.6);
        const x2 = to.x - (dx / len) * shorten;
        const y2 = to.y - (dy / len) * shorten;
        svg.appendChild(makeArrowLine(from.x, from.y, x2, y2, false, strokePx));
      }

      if (arrowDraw) {
        const from = squareCenterInBoard(arrowDraw.fromSq);
        if (from) {
          const tipX = arrowDraw.curX;
          const tipY = arrowDraw.curY;
          const dx = tipX - from.x;
          const dy = tipY - from.y;
          const len = Math.hypot(dx, dy) || 1;
          if (len > 6) {
            const shorten = Math.min(len * 0.08, strokePx * 1.2);
            const x2 = tipX - (dx / len) * shorten;
            const y2 = tipY - (dy / len) * shorten;
            svg.appendChild(makeArrowLine(from.x, from.y, x2, y2, true, strokePx * 0.92));
          }
        }
      }
    }

    function runArrowPreviewLoop() {
      if (!arrowDraw) return;
      const dx = arrowDraw.targetX - arrowDraw.curX;
      const dy = arrowDraw.targetY - arrowDraw.curY;
      const lerp = 0.38;
      arrowDraw.curX += dx * lerp;
      arrowDraw.curY += dy * lerp;
      redrawArrows();
      if (Math.abs(dx) > 0.15 || Math.abs(dy) > 0.15 || arrowDraw) {
        arrowRafId = requestAnimationFrame(runArrowPreviewLoop);
      }
    }

    function startArrowDraw(e) {
      if (e.button !== 2) return;
      const fromSq = squareFromClientPoint(e.clientX, e.clientY);
      if (!fromSq) return;
      e.preventDefault();
      const local = clientToBoardLocal(e.clientX, e.clientY);
      const fromCenter = squareCenterInBoard(fromSq);
      arrowDraw = {
        fromSq,
        curX: fromCenter ? fromCenter.x : local.x,
        curY: fromCenter ? fromCenter.y : local.y,
        targetX: local.x,
        targetY: local.y
      };
      window.addEventListener('pointermove', onArrowDrawMove);
      window.addEventListener('pointerup', onArrowDrawEnd);
      window.addEventListener('pointercancel', onArrowDrawCancel);
      if (arrowRafId) cancelAnimationFrame(arrowRafId);
      arrowRafId = requestAnimationFrame(runArrowPreviewLoop);
      redrawArrows();
    }

    function onArrowDrawMove(e) {
      if (!arrowDraw) return;
      const local = clientToBoardLocal(e.clientX, e.clientY);
      arrowDraw.targetX = local.x;
      arrowDraw.targetY = local.y;
    }

    function onArrowDrawEnd(e) {
      if (!arrowDraw) return;
      const fromSq = arrowDraw.fromSq;
      // Prefer square under release point; fall back to nearest by current tip
      let toSq = squareFromClientPoint(e.clientX, e.clientY);
      if (!toSq) {
        // Snap tip to nearest square center among all squares
        let best = null;
        let bestDist = Infinity;
        boardEl.querySelectorAll('.square').forEach(el => {
          const sq = el.dataset.sq;
          const c = squareCenterInBoard(sq);
          if (!c) return;
          const d = Math.hypot(c.x - arrowDraw.curX, c.y - arrowDraw.curY);
          if (d < bestDist) {
            bestDist = d;
            best = sq;
          }
        });
        toSq = best;
      }
      cleanupArrowDrawListeners();
      if (arrowRafId) {
        cancelAnimationFrame(arrowRafId);
        arrowRafId = null;
      }
      arrowDraw = null;

      if (toSq && toSq !== fromSq) {
        const idx = drawnArrows.findIndex(a => a.from === fromSq && a.to === toSq);
        if (idx >= 0) {
          drawnArrows.splice(idx, 1); // toggle off if same arrow already exists
        } else {
          drawnArrows.push({ from: fromSq, to: toSq });
        }
      }
      redrawArrows();
    }

    function onArrowDrawCancel() {
      cleanupArrowDrawListeners();
      if (arrowRafId) {
        cancelAnimationFrame(arrowRafId);
        arrowRafId = null;
      }
      arrowDraw = null;
      redrawArrows();
    }

    function cleanupArrowDrawListeners() {
      window.removeEventListener('pointermove', onArrowDrawMove);
      window.removeEventListener('pointerup', onArrowDrawEnd);
      window.removeEventListener('pointercancel', onArrowDrawCancel);
    }

    function clearDrawnArrows() {
      drawnArrows = [];
      arrowDraw = null;
      if (arrowRafId) {
        cancelAnimationFrame(arrowRafId);
        arrowRafId = null;
      }
      redrawArrows();
    }

    function initBoardArrows() {
      ensureArrowOverlay();
      boardEl.addEventListener('contextmenu', (e) => {
        e.preventDefault();
      });
      // Capture RMB on the board frame so piece elements don't steal it
      const frame = boardEl.parentElement;
      const target = frame || boardEl;
      target.addEventListener('pointerdown', (e) => {
        if (e.button === 2) startArrowDraw(e);
      });
      // Left-click clears arrows (standard chess-UI behaviour)
      boardEl.addEventListener('pointerdown', (e) => {
        if (e.button === 0 && drawnArrows.length) {
          clearDrawnArrows();
        }
      }, true);
      window.addEventListener('resize', () => redrawArrows());
    }

    function findKingInCheckSquare() {
      if (!game.in_check()) return null;
      const turn = game.turn();
      const board = game.board();
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          const p = board[r][c];
          if (p && p.type === 'k' && p.color === turn) {
            return 'abcdefgh'[c] + (8 - r);
          }
        }
      }
      return null;
    }

    function selectSquare(sq) {
      selectedSquare = sq;
      legalTargets = game.moves({ square: sq, verbose: true }).map(m => m.to);
      renderBoard();
    }

    function onSquareClick(sq) {
      if (!isHumanTurn()) return;
      if (selectedSquare) {
        if (selectedSquare === sq) {
          selectedSquare = null;
          legalTargets = [];
          renderBoard();
          return;
        }
        if (legalTargets.includes(sq)) {
          attemptMove(selectedSquare, sq);
          return;
        }
      }
      const piece = game.get(sq);
      if (piece && piece.color === playerColor) {
        selectSquare(sq);
      } else {
        selectedSquare = null;
        legalTargets = [];
        renderBoard();
      }
    }

    function renderCapturedPieces() {
      const startCounts = { p: 8, n: 2, b: 2, r: 2, q: 1 };
      const cur = { w: { p:0,n:0,b:0,r:0,q:0 }, b: { p:0,n:0,b:0,r:0,q:0 } };
      let matW = 0, matB = 0;

      for (const row of game.board()) {
        for (const p of row) {
          if (!p || p.type === 'k') continue;
          cur[p.color][p.type]++;
          if (p.color === 'w') matW += PIECE_VALUES[p.type];
          else matB += PIECE_VALUES[p.type];
        }
      }

      const capByW = [];
      const capByB = [];
      for (const t of ['q','r','b','n','p']) {
        for (let i = 0; i < startCounts[t] - cur.b[t]; i++) capByW.push(PIECE_GLYPHS.b[t]);
        for (let i = 0; i < startCounts[t] - cur.w[t]; i++) capByB.push(PIECE_GLYPHS.w[t]);
      }

      const diff = matW - matB;
      const topIsWhite = boardOrientation === 'b';
      document.getElementById('topCaptured').textContent = (topIsWhite ? capByW : capByB).join(' ');
      document.getElementById('bottomCaptured').textContent = (topIsWhite ? capByB : capByW).join(' ');

      const topAdv = topIsWhite ? diff : -diff;
      const botAdv = -topAdv;
      document.getElementById('topMaterialBadge').textContent = topAdv > 0 ? `+${topAdv}` : '';
      document.getElementById('bottomMaterialBadge').textContent = botAdv > 0 ? `+${botAdv}` : '';
    }

    function updatePlayerBars() {
      const topName = document.getElementById('topPlayerName');
      const botName = document.getElementById('bottomPlayerName');
      const topAvatar = document.getElementById('topAvatar');
      const botAvatar = document.getElementById('bottomAvatar');
      const topThink = document.getElementById('topThinking');
      const botThink = document.getElementById('bottomThinking');

      let oppLabel, userLabel;
      if (mode === 'p2p') {
        userLabel = `You (${playerColor === 'w' ? 'White' : 'Black'})`;
        oppLabel = playerColor === 'w' ? 'Opponent (Black)' : 'Opponent (White)';
      } else {
        oppLabel = mode === 'gemini' ? 'Gemini 3.5 Flash Lite' : mode === 'stockfish' ? 'Stockfish Engine' : 'Gemini 3.5 Flash Lite (Black)';
        userLabel = mode === 'arena' ? 'Stockfish Engine (White)' : `You (${playerColor === 'w' ? 'White' : 'Black'})`;
      }

      const topColor = boardOrientation === 'w' ? 'b' : 'w';
      const isTopTurn = game.turn() === topColor && !game.game_over();
      const isBotTurn = game.turn() !== topColor && !game.game_over();

      if (boardOrientation === 'w') {
        topName.textContent = oppLabel;
        topAvatar.textContent = mode === 'stockfish' ? '⚙️' : '🤖';
        botName.textContent = userLabel;
        botAvatar.textContent = mode === 'arena' ? '⚙️' : '👤';
        topThink.classList.toggle('hidden', !(isAiBusy && (mode === 'arena' ? game.turn() === 'b' : game.turn() !== playerColor)));
        botThink.classList.toggle('hidden', !(isAiBusy && mode === 'arena' && game.turn() === 'w'));
      } else {
        topName.textContent = userLabel;
        topAvatar.textContent = mode === 'arena' ? '⚙️' : '👤';
        botName.textContent = oppLabel;
        botAvatar.textContent = mode === 'stockfish' ? '⚙️' : '🤖';
        botThink.classList.toggle('hidden', !(isAiBusy && (mode === 'arena' ? game.turn() === 'b' : game.turn() !== playerColor)));
        topThink.classList.toggle('hidden', !(isAiBusy && mode === 'arena' && game.turn() === 'w'));
      }

      // RoChess-style glowing white active turn pill (shows live clock when Timer is enabled!)
      if (topTurnPillEl && bottomTurnPillEl) {
        const botColor = topColor === 'w' ? 'b' : 'w';
        const topMs = topColor === 'w' ? timerWhiteMs : timerBlackMs;
        const botMs = botColor === 'w' ? timerWhiteMs : timerBlackMs;
        const topDanger = timerEnabled && isTopTurn && !timerFlagged && topMs < 20000;
        const botDanger = timerEnabled && isBotTurn && !timerFlagged && botMs < 20000;

        topTurnPillEl.className = `flex-1 rounded-xl px-3 py-2 flex items-center justify-between transition-all duration-200 ${topDanger ? 'ro-pill-danger' : (isTopTurn && !timerFlagged ? 'ro-pill-active' : 'ro-pill-inactive')}`;
        bottomTurnPillEl.className = `w-full rounded-xl px-3.5 py-2 flex items-center justify-between transition-all duration-200 ${botDanger ? 'ro-pill-danger' : (isBotTurn && !timerFlagged ? 'ro-pill-active' : 'ro-pill-inactive')}`;

        if (timerEnabled) {
          topTurnLabelEl.textContent = formatClockMs(topMs);
          bottomTurnLabelEl.textContent = formatClockMs(botMs);
        } else {
          topTurnLabelEl.textContent = (game.game_over() || timerFlagged) ? 'OVER' : (isTopTurn ? (isAiBusy ? 'THINKING' : 'TO MOVE') : 'WAIT');
          bottomTurnLabelEl.textContent = (game.game_over() || timerFlagged) ? 'OVER' : (isBotTurn ? (isAiBusy ? 'THINKING' : (mode === 'arena' ? 'TO MOVE' : 'YOUR TURN')) : 'WAIT');
        }
      }
    }

    function renderMoveHistory() {
      const hist = game.history();
      if (!hist.length) {
        moveHistoryEl.innerHTML = `<div class="text-slate-500 text-[11px] italic py-8 text-center">No moves played yet.</div>`;
        return;
      }
      let rows = '';
      for (let i = 0; i < hist.length; i += 2) {
        const moveNum = Math.floor(i / 2) + 1;
        const wMove = hist[i] || '';
        const bMove = hist[i + 1] || '';
        const isWLast = i === hist.length - 1;
        const isBLast = i + 1 === hist.length - 1;
        rows += `
          <div class="grid grid-cols-[26px_1fr_1fr] gap-1.5 items-center px-2 py-1 rounded-lg ${isWLast || isBLast ? 'animate-fade-slide-in' : 'hover:bg-white/[0.03]'}">
            <span class="text-slate-500 font-semibold text-[11px]">${moveNum}.</span>
            <span class="px-2 py-0.5 rounded-md font-bold ${isWLast ? 'bg-white/15 text-white shadow-inner' : 'text-slate-200'}">${wMove}</span>
            <span class="px-2 py-0.5 rounded-md font-bold ${isBLast ? 'bg-white/15 text-white shadow-inner' : 'text-slate-300'}">${bMove}</span>
          </div>
        `;
      }
      moveHistoryEl.innerHTML = rows;
      moveHistoryEl.scrollTop = moveHistoryEl.scrollHeight;
    }

    function renderStatus() {
      const turn = game.turn();
      turnIndicatorDotEl.className = `w-2.5 h-2.5 rounded-full border border-slate-500 flex-shrink-0 ${turn === 'w' ? 'bg-white' : 'bg-[#2a2d36]'}`;

      if (game.in_checkmate()) {
        const winner = turn === 'w' ? 'Black' : 'White';
        gameStatusTextEl.textContent = `Checkmate — ${winner} wins!`;
        showGameOver('Checkmate!', `${winner} wins the game.`, '🏆');
      } else if (game.in_stalemate()) {
        gameStatusTextEl.textContent = 'Draw — Stalemate';
        showGameOver('Stalemate', 'Game ended in a draw.', '🤝');
      } else if (game.in_draw() || game.insufficient_material() || game.in_threefold_repetition()) {
        gameStatusTextEl.textContent = 'Draw';
        showGameOver('Draw', 'Insufficient material or repetition.', '🤝');
      } else if (game.in_check()) {
        gameStatusTextEl.textContent = `${turn === 'w' ? 'White' : 'Black'} to move (Check!)`;
      } else {
        gameStatusTextEl.textContent = `${turn === 'w' ? 'White' : 'Black'} to move`;
      }
    }

    function showGameOver(title, reason, icon) {
      document.getElementById('gameOverTitle').textContent = title;
      document.getElementById('gameOverReason').textContent = reason;
      document.getElementById('gameOverIcon').textContent = icon;
      gameOverOverlayEl.classList.remove('hidden');
    }

    function renderAll() {
      renderBoard();
      renderCapturedPieces();
      updatePlayerBars();
      renderMoveHistory();
      renderStatus();
    }

    function showToast(msg) {
      const t = document.getElementById('toast');
      t.textContent = msg;
      t.classList.remove('hidden', 'toast-animate');
      void t.offsetWidth;
      t.classList.add('toast-animate');
      clearTimeout(showToast._timer);
      showToast._timer = setTimeout(() => t.classList.add('hidden'), 2800);
    }

    function resetGame() {
      clearTimeout(arenaTimer);
      isAiBusy = false;
      game.reset();
      selectedSquare = null;
      legalTargets = [];
      lastMove = null;
      hintMove = null;
      clearDrawnArrows();
      lastEvalCp = 0;
      lastEvalMate = null;
      lastEvalDepth = 0;
      geminiThoughtHistory = [];
      setGeminiThinkingState('idle');
      renderGeminiThinkingBox();
      hintBannerEl.classList.add('hidden');
      gameOverOverlayEl.classList.add('hidden');
      if (mode === 'p2p') {
        aiThoughtTextEl.textContent = p2pConn && p2pConn.connected
          ? (p2pConn.isHost ? 'P2P game ready — you are White.' : 'P2P game ready — you are Black.')
          : 'P2P mode — connect with a partner in the Online tab.';
      } else {
        aiThoughtTextEl.textContent = mode === 'arena'
          ? 'Arena mode started: Stockfish (White) vs Gemini (Black).'
          : 'New game started. Make your move or ask Stockfish for a hint.';
      }
      boardOrientation = playerColor;
      resetClocks();
      renderAll();
      updateEvalUI();
      if (mode === 'p2p' && p2pConn && p2pConn.connected && p2pConn.isHost) {
        p2pConn.send({ kind: 'state', pgn: game.pgn(), fen: game.fen() });
      }
      if (mode !== 'p2p' && (mode === 'arena' || playerColor === 'b')) {
        setTimeout(maybeTriggerAiTurn, 400);
      }
    }

    function cycleBoardTheme() {
      const themes = ['rochess', 'emerald', 'wood'];
      const labels = { rochess: 'RoChess', emerald: 'Emerald', wood: 'Wood' };
      const next = themes[(themes.indexOf(boardTheme) + 1) % themes.length];
      boardTheme = next;
      document.getElementById('themeToggleBtn').textContent = `Board: ${labels[next]}`;
      renderBoard();
    }

    // =========================================================================
    // 7. EVENT LISTENERS
    // =========================================================================
    leftTabInfoEl.addEventListener('click', () => switchLeftTab('info'));
    leftTabGameEl.addEventListener('click', () => switchLeftTab('game'));
    leftTabTimerEl.addEventListener('click', () => switchLeftTab('timer'));
    leftTabSetupEl.addEventListener('click', () => switchLeftTab('setup'));
    leftTabOnlineEl.addEventListener('click', () => switchLeftTab('online'));

    // Timer tab controls
    document.getElementById('timerToggleBtn').addEventListener('click', () => {
      timerEnabled = !timerEnabled;
      if (timerEnabled) {
        resetClocks();
        if (game.history().length > 0 && !game.game_over()) startClockIfReady();
        showToast(`Timer enabled (${Math.round(timerBaseMs / 60000)}+${Math.round(timerIncMs / 1000)})`);
      } else {
        stopClockTick();
        timerFlagged = false;
        showToast('Timer disabled');
      }
      updateTimerTabUI();
      updatePlayerBars();
    });

    document.querySelectorAll('.timer-preset-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        applyTimeControl(btn.dataset.min, btn.dataset.inc, true);
      });
    });

    document.getElementById('applyCustomTimerBtn').addEventListener('click', () => {
      const m = document.getElementById('customMinInput').value;
      const inc = document.getElementById('customIncInput').value;
      applyTimeControl(m, inc, true);
    });

    document.getElementById('resetTimerBtn').addEventListener('click', () => {
      resetClocks();
      showToast('Clocks reset');
    });

    document.getElementById('quickLogBtn').addEventListener('click', () => {
      switchLeftTab('setup');
      document.getElementById('protocolDrawer').open = true;
    });
    document.getElementById('quickSetupBtn').addEventListener('click', () => {
      switchLeftTab('setup');
      document.getElementById('geminiApiKeyInput').focus();
    });

    // Top center icon strip shortcuts
    document.getElementById('stripTabGame').addEventListener('click', () => switchLeftTab('game'));
    document.getElementById('stripFlipBtn').addEventListener('click', () => document.getElementById('flipBtn').click());
    document.getElementById('stripHintBtn').addEventListener('click', () => document.getElementById('hintBtn').click());
    document.getElementById('stripThemeBtn').addEventListener('click', cycleBoardTheme);
    document.getElementById('stripThinkingBtn').addEventListener('click', () => {
      switchLeftTab('game');
      document.getElementById('thinkingCardAnchor').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
    document.getElementById('stripLogBtn').addEventListener('click', () => document.getElementById('quickLogBtn').click());
    document.getElementById('stripSetupBtn').addEventListener('click', () => document.getElementById('quickSetupBtn').click());

    document.querySelectorAll('.mode-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        mode = btn.dataset.mode;
        document.querySelectorAll('.mode-btn').forEach(b => {
          const active = b.dataset.mode === mode;
          b.className = active
            ? 'mode-btn px-1.5 py-2 rounded-xl text-[11px] font-bold border transition bg-[#2c5bd4]/30 border-[#4f8df5]/70 text-blue-100'
            : 'mode-btn px-1.5 py-2 rounded-xl text-[11px] font-bold border transition bg-[#1b1d23] border-white/[0.08] text-slate-300 hover:bg-[#242730]';
        });
        resetGame();
      });
    });

    document.getElementById('playerColorSelect').addEventListener('change', (e) => {
      playerColor = e.target.value;
      resetGame();
    });

    document.getElementById('newGameBtn').addEventListener('click', resetGame);
    document.getElementById('overlayNewGameBtn').addEventListener('click', resetGame);
    document.getElementById('overlayCloseBtn').addEventListener('click', () => gameOverOverlayEl.classList.add('hidden'));

    document.getElementById('undoBtn').addEventListener('click', () => {
      if (isAiBusy || game.history().length === 0) return;
      game.undo();
      if (mode !== 'arena' && game.turn() !== playerColor && game.history().length > 0) {
        game.undo();
      }
      const hist = game.history({ verbose: true });
      lastMove = hist.length ? { from: hist[hist.length - 1].from, to: hist[hist.length - 1].to } : null;
      selectedSquare = null;
      legalTargets = [];
      hintMove = null;
      hintBannerEl.classList.add('hidden');
      renderAll();
      refreshEvaluation();
    });

    document.getElementById('flipBtn').addEventListener('click', () => {
      boardOrientation = boardOrientation === 'w' ? 'b' : 'w';
      renderAll();
    });

    document.getElementById('hintBtn').addEventListener('click', async () => {
      if (game.game_over() || isAiBusy) return;
      showToast('Calculating Stockfish hint…');
      const uci = await askStockfish(game.fen(), 4);
      if (uci && uci.length >= 4) {
        const tmp = new Chess(game.fen());
        const mv = tmp.move({ from: uci.slice(0,2), to: uci.slice(2,4), promotion: uci[4] || undefined });
        if (mv) {
          hintMove = { from: mv.from, to: mv.to, san: mv.san };
          hintMoveTextEl.textContent = mv.san;
          hintBannerEl.classList.remove('hidden');
          switchLeftTab('game');
          renderBoard();
        }
      }
    });

    document.getElementById('clearHintBtn').addEventListener('click', () => {
      hintMove = null;
      hintBannerEl.classList.add('hidden');
      renderBoard();
    });

    document.getElementById('resignBtn').addEventListener('click', () => {
      if (game.game_over() || timerFlagged) return;
      stopClockTick();
      clearTimeout(arenaTimer);
      const loserColor = mode === 'arena' ? game.turn() : playerColor;
      const loser = loserColor === 'w' ? 'White' : 'Black';
      const winner = loser === 'White' ? 'Black' : 'White';
      if (mode === 'p2p' && p2pConn && p2pConn.connected) {
        p2pConn.send({ kind: 'resign', color: loserColor });
      }
      showGameOver('Resigned', `${loser} resigned. ${winner} wins.`, '⚐');
    });

    document.getElementById('themeToggleBtn').addEventListener('click', cycleBoardTheme);

    document.getElementById('copyPgnBtn').addEventListener('click', () => {
      const pgn = game.pgn() || 'No moves played.';
      const ta = document.createElement('textarea');
      ta.value = pgn;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      showToast('PGN copied to clipboard!');
    });

    document.getElementById('clearLogBtn').addEventListener('click', () => {
      logEntries = [];
      logCountBadgeEl.textContent = '0';
      protocolLogEl.innerHTML = `<div class="text-slate-500 italic">Log cleared.</div>`;
    });

    thinkingTabLatestEl.addEventListener('click', () => {
      thinkingViewMode = 'latest';
      renderGeminiThinkingBox();
    });

    thinkingTabAllEl.addEventListener('click', () => {
      thinkingViewMode = 'all';
      renderGeminiThinkingBox();
    });

    document.getElementById('clearThinkingBtn').addEventListener('click', () => {
      geminiThoughtHistory = [];
      setGeminiThinkingState('idle');
      renderGeminiThinkingBox();
    });

    document.getElementById('toggleApiKeyBtn').addEventListener('click', () => {
      const inputEl = document.getElementById('geminiApiKeyInput');
      const isHidden = inputEl.type === 'password';
      inputEl.type = isHidden ? 'text' : 'password';
    });

    document.getElementById('saveApiKeyBtn').addEventListener('click', () => {
      const inputEl = document.getElementById('geminiApiKeyInput');
      const val = (inputEl.value || '').trim();
      try {
        if (val) {
          localStorage.setItem(API_KEY_STORAGE_KEY, val);
          showToast('Gemini API key saved locally!');
          addProtocolLog('🔑 API Key Updated', 'Custom Gemini API key saved in localStorage.', 'ok');
        } else {
          localStorage.removeItem(API_KEY_STORAGE_KEY);
          showToast('API key cleared.');
        }
      } catch (_) {
        showToast('Could not access localStorage in this browser.');
      }
      updateApiKeyStatusUI();
    });

    document.getElementById('clearApiKeyBtn').addEventListener('click', () => {
      const inputEl = document.getElementById('geminiApiKeyInput');
      inputEl.value = '';
      try {
        localStorage.removeItem(API_KEY_STORAGE_KEY);
      } catch (_) {}
      updateApiKeyStatusUI();
      showToast('Gemini API key removed.');
      addProtocolLog('🔑 API Key Cleared', 'Removed saved Gemini API key from localStorage.', 'info');
    });

    // =========================================================================
    // 7B. WEB AUDIO API SFX ENGINE (4 Presets, Volume, Mute & localStorage)
    // =========================================================================
    const SFX_STORAGE_KEY = 'webchess_sfx_prefs';
    const SFX_LABELS = {
      rochess: 'RoChess Pop',
      wood: 'Classic Wood',
      modern: 'Crisp Modern',
      retro: 'Retro 8-Bit'
    };

    let sfxEnabled = true;
    let sfxPreset = 'rochess';
    let sfxVolume = 0.7;
    let audioCtx = null;

    function loadSfxPrefs() {
      try {
        const raw = localStorage.getItem(SFX_STORAGE_KEY);
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (typeof parsed.enabled === 'boolean') sfxEnabled = parsed.enabled;
        if (parsed.preset && SFX_LABELS[parsed.preset]) sfxPreset = parsed.preset;
        if (typeof parsed.volume === 'number') sfxVolume = Math.max(0, Math.min(1, parsed.volume));
      } catch (_) {}
    }

    function saveSfxPrefs() {
      try {
        localStorage.setItem(SFX_STORAGE_KEY, JSON.stringify({
          enabled: sfxEnabled,
          preset: sfxPreset,
          volume: sfxVolume
        }));
      } catch (_) {}
    }

    function getAudioCtx() {
      if (!audioCtx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        audioCtx = new AC();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }
      return audioCtx;
    }

    function playTone(ctx, { type = 'sine', freq = 440, endFreq = null, start = 0, dur = 0.09, gain = 0.25 }) {
      const now = ctx.currentTime + start;
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq !== null) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), now + dur);
      }
      const vol = Math.max(0.0001, gain * sfxVolume);
      env.gain.setValueAtTime(0.0001, now);
      env.gain.linearRampToValueAtTime(vol, now + 0.006);
      env.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(env);
      env.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + dur + 0.02);
    }

    function playNoiseBurst(ctx, { start = 0, dur = 0.05, freq = 1200, q = 1.4, gain = 0.14 }) {
      const sampleRate = ctx.sampleRate;
      const frameCount = Math.max(1, Math.floor(sampleRate * dur));
      const buf = ctx.createBuffer(1, frameCount, sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < frameCount; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / frameCount);
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = freq;
      filter.Q.value = q;
      const env = ctx.createGain();
      const now = ctx.currentTime + start;
      const vol = Math.max(0.0001, gain * sfxVolume);
      env.gain.setValueAtTime(vol, now);
      env.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      src.connect(filter);
      filter.connect(env);
      env.connect(ctx.destination);
      src.start(now);
      src.stop(now + dur + 0.01);
    }

    function playSfx(kind = 'move') {
      if (!sfxEnabled || sfxVolume <= 0.001) return;
      const ctx = getAudioCtx();
      if (!ctx) return;

      if (sfxPreset === 'rochess') {
        if (kind === 'move') {
          playTone(ctx, { type: 'sine', freq: 330, endFreq: 520, dur: 0.065, gain: 0.22 });
          playNoiseBurst(ctx, { dur: 0.03, freq: 1800, q: 1.8, gain: 0.06 });
        } else if (kind === 'capture') {
          playTone(ctx, { type: 'triangle', freq: 420, endFreq: 165, dur: 0.11, gain: 0.28 });
          playNoiseBurst(ctx, { dur: 0.065, freq: 950, q: 1.1, gain: 0.16 });
        } else if (kind === 'castle') {
          playTone(ctx, { type: 'sine', freq: 300, endFreq: 480, start: 0, dur: 0.06, gain: 0.2 });
          playTone(ctx, { type: 'sine', freq: 390, endFreq: 620, start: 0.075, dur: 0.07, gain: 0.22 });
        } else if (kind === 'check') {
          playTone(ctx, { type: 'triangle', freq: 660, endFreq: 880, start: 0, dur: 0.09, gain: 0.24 });
          playTone(ctx, { type: 'sine', freq: 990, start: 0.08, dur: 0.14, gain: 0.2 });
        } else if (kind === 'promote') {
          playTone(ctx, { type: 'sine', freq: 523, start: 0, dur: 0.09, gain: 0.2 });
          playTone(ctx, { type: 'sine', freq: 659, start: 0.07, dur: 0.09, gain: 0.2 });
          playTone(ctx, { type: 'sine', freq: 784, start: 0.14, dur: 0.16, gain: 0.22 });
        } else if (kind === 'gameover') {
          playTone(ctx, { type: 'triangle', freq: 523, start: 0, dur: 0.12, gain: 0.22 });
          playTone(ctx, { type: 'triangle', freq: 659, start: 0.1, dur: 0.12, gain: 0.22 });
          playTone(ctx, { type: 'triangle', freq: 784, start: 0.2, dur: 0.26, gain: 0.24 });
        }
      } else if (sfxPreset === 'wood') {
        if (kind === 'move') {
          playNoiseBurst(ctx, { dur: 0.045, freq: 720, q: 2.2, gain: 0.28 });
          playTone(ctx, { type: 'triangle', freq: 195, endFreq: 95, dur: 0.05, gain: 0.2 });
        } else if (kind === 'capture') {
          playNoiseBurst(ctx, { dur: 0.075, freq: 520, q: 1.5, gain: 0.34 });
          playTone(ctx, { type: 'triangle', freq: 155, endFreq: 70, dur: 0.08, gain: 0.26 });
        } else if (kind === 'castle') {
          playNoiseBurst(ctx, { start: 0, dur: 0.04, freq: 760, q: 2.1, gain: 0.25 });
          playNoiseBurst(ctx, { start: 0.09, dur: 0.045, freq: 640, q: 2.1, gain: 0.26 });
        } else if (kind === 'check') {
          playNoiseBurst(ctx, { dur: 0.045, freq: 980, q: 2.4, gain: 0.26 });
          playTone(ctx, { type: 'sine', freq: 580, start: 0.02, dur: 0.16, gain: 0.18 });
        } else if (kind === 'promote') {
          playTone(ctx, { type: 'triangle', freq: 440, start: 0, dur: 0.09, gain: 0.18 });
          playTone(ctx, { type: 'triangle', freq: 554, start: 0.08, dur: 0.1, gain: 0.18 });
          playTone(ctx, { type: 'triangle', freq: 659, start: 0.16, dur: 0.16, gain: 0.2 });
        } else if (kind === 'gameover') {
          playTone(ctx, { type: 'triangle', freq: 392, start: 0, dur: 0.16, gain: 0.2 });
          playTone(ctx, { type: 'triangle', freq: 523, start: 0.14, dur: 0.32, gain: 0.22 });
        }
      } else if (sfxPreset === 'modern') {
        if (kind === 'move') {
          playTone(ctx, { type: 'sine', freq: 620, endFreq: 420, dur: 0.055, gain: 0.14 });
        } else if (kind === 'capture') {
          playTone(ctx, { type: 'sine', freq: 480, endFreq: 210, dur: 0.09, gain: 0.2 });
          playNoiseBurst(ctx, { dur: 0.035, freq: 2400, q: 1.9, gain: 0.08 });
        } else if (kind === 'castle') {
          playTone(ctx, { type: 'sine', freq: 560, start: 0, dur: 0.05, gain: 0.13 });
          playTone(ctx, { type: 'sine', freq: 720, start: 0.07, dur: 0.07, gain: 0.14 });
        } else if (kind === 'check') {
          playTone(ctx, { type: 'sine', freq: 880, start: 0, dur: 0.14, gain: 0.18 });
        } else if (kind === 'promote') {
          playTone(ctx, { type: 'sine', freq: 784, start: 0, dur: 0.08, gain: 0.16 });
          playTone(ctx, { type: 'sine', freq: 1047, start: 0.07, dur: 0.16, gain: 0.18 });
        } else if (kind === 'gameover') {
          playTone(ctx, { type: 'sine', freq: 659, start: 0, dur: 0.12, gain: 0.16 });
          playTone(ctx, { type: 'sine', freq: 988, start: 0.11, dur: 0.28, gain: 0.18 });
        }
      } else if (sfxPreset === 'retro') {
        if (kind === 'move') {
          playTone(ctx, { type: 'square', freq: 340, endFreq: 510, dur: 0.05, gain: 0.09 });
        } else if (kind === 'capture') {
          playTone(ctx, { type: 'sawtooth', freq: 280, endFreq: 110, dur: 0.1, gain: 0.12 });
        } else if (kind === 'castle') {
          playTone(ctx, { type: 'square', freq: 290, start: 0, dur: 0.045, gain: 0.09 });
          playTone(ctx, { type: 'square', freq: 440, start: 0.06, dur: 0.06, gain: 0.09 });
        } else if (kind === 'check') {
          playTone(ctx, { type: 'square', freq: 740, start: 0, dur: 0.06, gain: 0.1 });
          playTone(ctx, { type: 'square', freq: 980, start: 0.07, dur: 0.08, gain: 0.1 });
        } else if (kind === 'promote') {
          playTone(ctx, { type: 'square', freq: 523, start: 0, dur: 0.055, gain: 0.09 });
          playTone(ctx, { type: 'square', freq: 659, start: 0.06, dur: 0.055, gain: 0.09 });
          playTone(ctx, { type: 'square', freq: 1047, start: 0.12, dur: 0.12, gain: 0.1 });
        } else if (kind === 'gameover') {
          playTone(ctx, { type: 'square', freq: 392, start: 0, dur: 0.09, gain: 0.1 });
          playTone(ctx, { type: 'square', freq: 523, start: 0.1, dur: 0.09, gain: 0.1 });
          playTone(ctx, { type: 'square', freq: 659, start: 0.2, dur: 0.22, gain: 0.1 });
        }
      }
    }

    function playMoveSfx(mv) {
      if (!mv) return;
      if (game.in_checkmate()) {
        playSfx('gameover');
      } else if (game.in_check()) {
        playSfx('check');
      } else if (mv.promotion) {
        playSfx('promote');
      } else if (mv.flags && (mv.flags.includes('k') || mv.flags.includes('q'))) {
        playSfx('castle');
      } else if (mv.captured) {
        playSfx('capture');
      } else {
        playSfx('move');
      }
    }

    function updateSfxUI() {
      const headerBtn = document.getElementById('sfxHeaderBtn');
      const toggleBtn = document.getElementById('sfxToggleBtn');
      const statusText = document.getElementById('sfxStatusText');
      const slider = document.getElementById('sfxVolumeSlider');
      if (headerBtn) headerBtn.textContent = sfxEnabled ? '🔊 SFX' : '🔇 Muted';
      if (slider) slider.value = Math.round(sfxVolume * 100);
      if (toggleBtn) {
        toggleBtn.textContent = sfxEnabled ? 'On' : 'Off';
        toggleBtn.className = sfxEnabled
          ? 'px-3 py-1 rounded-full text-[10px] font-bold border transition bg-[#2c5bd4]/35 border-[#4f8df5]/70 text-blue-100'
          : 'px-3 py-1 rounded-full text-[10px] font-bold border transition bg-[#1b1d23] border-white/10 text-slate-300 hover:bg-[#252932]';
      }
      if (statusText) {
        statusText.textContent = sfxEnabled ? `On · ${SFX_LABELS[sfxPreset]}` : 'Disabled';
      }
      document.querySelectorAll('.sfx-preset-btn').forEach(btn => {
        const active = sfxEnabled && btn.dataset.sfx === sfxPreset;
        btn.className = active
          ? 'sfx-preset-btn py-1.5 rounded-xl text-[10.5px] font-bold border transition bg-[#2c5bd4]/35 border-[#4f8df5]/70 text-blue-100'
          : 'sfx-preset-btn py-1.5 rounded-xl text-[10.5px] font-bold border transition bg-[#1b1d23] border-white/[0.08] text-slate-300 hover:bg-[#252932]';
      });
    }

    function initSfxControls() {
      loadSfxPrefs();
      updateSfxUI();

      const toggleSfx = () => {
        sfxEnabled = !sfxEnabled;
        saveSfxPrefs();
        updateSfxUI();
        if (sfxEnabled) playSfx('move');
        showToast(sfxEnabled ? `SFX On (${SFX_LABELS[sfxPreset]})` : 'SFX Disabled');
      };

      const headerBtn = document.getElementById('sfxHeaderBtn');
      const toggleBtn = document.getElementById('sfxToggleBtn');
      const slider = document.getElementById('sfxVolumeSlider');
      const previewBtn = document.getElementById('sfxPreviewBtn');

      if (headerBtn) headerBtn.addEventListener('click', toggleSfx);
      if (toggleBtn) toggleBtn.addEventListener('click', toggleSfx);
      if (slider) {
        slider.addEventListener('input', (e) => {
          sfxVolume = Number(e.target.value) / 100;
          saveSfxPrefs();
        });
      }
      if (previewBtn) previewBtn.addEventListener('click', () => playSfx('capture'));

      document.querySelectorAll('.sfx-preset-btn').forEach(btn => {
        btn.addEventListener('click', () => {
          sfxPreset = btn.dataset.sfx;
          sfxEnabled = true;
          saveSfxPrefs();
          updateSfxUI();
          playSfx('move');
        });
      });
    }

    // =========================================================================
    // 8. WHOLE-PAGE AMBIENT EFFECTS (Smooth Cursor Spotlight & Parallax Stars)
    // =========================================================================
    function initPageAmbientEffects() {
      if (prefersReducedMotion()) return;

      const glowEl = document.getElementById('cursorGlow');
      const canvas = document.getElementById('bgParticles');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');

      let vw = window.innerWidth;
      let vh = window.innerHeight;
      let dpr = Math.min(window.devicePixelRatio || 1, 2);

      // Smoothly interpolated cursor coordinates
      const mouse = { tx: vw * 0.5, ty: vh * 0.4, cx: vw * 0.5, cy: vh * 0.4, active: false };

      const resize = () => {
        vw = window.innerWidth;
        vh = window.innerHeight;
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.floor(vw * dpr);
        canvas.height = Math.floor(vh * dpr);
        canvas.style.width = `${vw}px`;
        canvas.style.height = `${vh}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      };
      resize();
      window.addEventListener('resize', resize);

      window.addEventListener('pointermove', (e) => {
        mouse.tx = e.clientX;
        mouse.ty = e.clientY;
        if (!mouse.active) {
          mouse.active = true;
          if (glowEl) glowEl.style.opacity = '1';
        }
      }, { passive: true });

      document.addEventListener('pointerleave', () => {
        if (glowEl) glowEl.style.opacity = '0';
        mouse.active = false;
      });

      // Soft drifting cosmic motes
      const PARTICLE_COUNT = Math.min(48, Math.max(24, Math.floor((vw * vh) / 36000)));
      const particles = Array.from({ length: PARTICLE_COUNT }, () => ({
        x: Math.random() * vw,
        y: Math.random() * vh,
        r: 0.7 + Math.random() * 1.5,
        vx: (Math.random() - 0.5) * 0.14,
        vy: -0.06 - Math.random() * 0.16,
        alpha: 0.14 + Math.random() * 0.34,
        depth: 0.35 + Math.random() * 0.65,
        hue: Math.random() > 0.65 ? '186, 170, 252' : '155, 192, 255'
      }));

      let t = 0;
      const tick = () => {
        t += 0.012;
        // Smooth lerp toward cursor
        mouse.cx += (mouse.tx - mouse.cx) * 0.085;
        mouse.cy += (mouse.ty - mouse.cy) * 0.085;

        if (glowEl) {
          glowEl.style.left = `${mouse.cx}px`;
          glowEl.style.top = `${mouse.cy}px`;
        }

        // Subtle normalized parallax offset
        const px = (mouse.cx / Math.max(vw, 1) - 0.5) * 26;
        const py = (mouse.cy / Math.max(vh, 1) - 0.5) * 20;

        ctx.clearRect(0, 0, vw, vh);
        for (const p of particles) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.y < -10) { p.y = vh + 10; p.x = Math.random() * vw; }
          if (p.x < -10) p.x = vw + 10;
          if (p.x > vw + 10) p.x = -10;

          const drawX = p.x - px * p.depth;
          const drawY = p.y - py * p.depth;
          const twinkle = 0.75 + 0.25 * Math.sin(t * 2 + p.x * 0.02);

          ctx.beginPath();
          ctx.arc(drawX, drawY, p.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${p.hue}, ${(p.alpha * twinkle).toFixed(3)})`;
          ctx.fill();
        }

        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);

      // Smooth click ripple on buttons (skips tooltip buttons so overflow stays visible for tooltips)
      document.addEventListener('pointerdown', (e) => {
        const btn = e.target.closest('button:not(:disabled)');
        if (!btn || btn.hasAttribute('data-tooltip')) return;
        const rect = btn.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const size = Math.max(rect.width, rect.height) * 2.1;
        const ripple = document.createElement('span');
        ripple.className = 'btn-ripple';
        ripple.style.width = `${size}px`;
        ripple.style.height = `${size}px`;
        ripple.style.left = `${e.clientX - rect.left}px`;
        ripple.style.top = `${e.clientY - rect.top}px`;
        btn.classList.add('btn-ripple-host');
        btn.appendChild(ripple);
        setTimeout(() => ripple.remove(), 540);
      });

      // Subtle magnetic hover nudge for top strip & circular dock icon buttons
      document.querySelectorAll('.ro-strip-btn, .ro-icon-btn').forEach((btn) => {
        btn.addEventListener('pointermove', (e) => {
          const rect = btn.getBoundingClientRect();
          const relX = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
          const relY = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
          btn.style.transform = `translate(${(relX * 2.5).toFixed(1)}px, ${(relY * 2.5 - 1).toFixed(1)}px) scale(1.06)`;
        });
        btn.addEventListener('pointerleave', () => {
          btn.style.transform = '';
        });
      });
    }


    // =========================================================================
    // P2P ONLINE (manual WebRTC signaling, no server)
    // =========================================================================
    let p2pConn = null;
    let p2pRole = null; // 'host' | 'join' | null

    function setP2pStatus(msg, ok) {
      const el = document.getElementById('p2pStatus');
      if (!el) return;
      el.textContent = msg;
      el.className = ok
        ? 'text-[10px] text-emerald-400 text-center font-semibold'
        : 'text-[10px] text-slate-400 text-center';
    }

    function enterP2pMode(asHost) {
      mode = 'p2p';
      playerColor = asHost ? 'w' : 'b';
      boardOrientation = playerColor;
      document.getElementById('playerColorSelect').value = playerColor;
      document.querySelectorAll('.mode-btn').forEach(b => {
        b.className = 'mode-btn px-1.5 py-2 rounded-xl text-[11px] font-bold border transition bg-[#1b1d23] border-white/[0.08] text-slate-300 hover:bg-[#242730]';
      });
      resetGame();
      updatePlayerBars();
    }

    function handleP2pMessage(msg) {
      if (!msg || !msg.kind) return;
      if (msg.kind === 'move') {
        applyRemoteMove(msg.from, msg.to, msg.promotion, msg.fen, msg.pgn);
      } else if (msg.kind === 'state') {
        try {
          if (msg.pgn) {
            game.reset();
            game.load_pgn(msg.pgn);
          } else if (msg.fen) {
            game.load(msg.fen);
          }
          const hist = game.history({ verbose: true });
          lastMove = hist.length ? { from: hist[hist.length - 1].from, to: hist[hist.length - 1].to } : null;
          selectedSquare = null;
          legalTargets = [];
          renderAll();
          refreshEvaluation();
        } catch (err) {
          console.warn('P2P state apply failed', err);
        }
      } else if (msg.kind === 'resign') {
        stopClockTick();
        const loser = msg.color === 'w' ? 'White' : 'Black';
        const winner = loser === 'White' ? 'Black' : 'White';
        showGameOver('Resigned', `${loser} resigned. ${winner} wins.`, '⚐');
      } else if (msg.kind === 'chat') {
        showToast(msg.text || 'Message from opponent');
      }
    }

    function initP2pControls() {
      if (typeof P2PConnection === 'undefined') {
        setP2pStatus('P2P module missing', false);
        return;
      }

      const hostUi = document.getElementById('p2pHostUi');
      const joinUi = document.getElementById('p2pJoinUi');
      const idleNote = document.getElementById('p2pIdleNote');

      function showRole(role) {
        // role: 'host' | 'join' | null
        hostUi.classList.toggle('hidden', role !== 'host');
        joinUi.classList.toggle('hidden', role !== 'join');
        idleNote.classList.toggle('hidden', role !== null);
        p2pRole = role;
      }

      p2pConn = new P2PConnection({
        onStatus(msg, ok) { setP2pStatus(msg, ok); },
        onOpen(isHost) {
          enterP2pMode(isHost);
          showToast(isHost ? 'Connected! You are White.' : 'Connected! You are Black.');
          if (isHost) {
            p2pConn.send({ kind: 'state', pgn: game.pgn(), fen: game.fen() });
          }
        },
        onClose() {
          setP2pStatus('Disconnected', false);
        },
        onMessage(msg) { handleP2pMessage(msg); }
      });

      // ---- Host: generate Offer ----
      document.getElementById('p2pHostBtn').addEventListener('click', async () => {
        showRole('host');
        document.getElementById('p2pOfferOut').value = '';
        document.getElementById('p2pAnswerIn').value = '';
        setP2pStatus('Generating offer…', false);
        await p2pConn.startHost((offer) => {
          document.getElementById('p2pOfferOut').value = offer;
          setP2pStatus('Offer ready — copy & send to guest', false);
        });
      });

      document.getElementById('p2pCopyOfferBtn').addEventListener('click', async () => {
        const val = document.getElementById('p2pOfferOut').value;
        if (!val) { showToast('Offer not ready yet'); return; }
        try {
          await navigator.clipboard.writeText(val);
          setP2pStatus('Offer copied', false);
          showToast('Offer copied');
        } catch {
          showToast('Copy failed — select the Offer text manually');
        }
      });

      document.getElementById('p2pAcceptAnswerBtn').addEventListener('click', async () => {
        const answer = (document.getElementById('p2pAnswerIn').value || '').trim();
        if (!answer) { showToast('Paste their Answer first'); return; }
        const ok = await p2pConn.acceptAnswer(answer);
        if (!ok) showToast('Invalid answer');
      });

      // ---- Join: paste Offer, create Answer ----
      document.getElementById('p2pJoinBtn').addEventListener('click', () => {
        showRole('join');
        document.getElementById('p2pOfferIn').value = '';
        document.getElementById('p2pAnswerOut').value = '';
        setP2pStatus('Paste host Offer, then Create Answer', false);
      });

      document.getElementById('p2pCreateAnswerBtn').addEventListener('click', async () => {
        const offer = (document.getElementById('p2pOfferIn').value || '').trim();
        if (!offer) { showToast('Paste the host Offer first'); return; }
        document.getElementById('p2pAnswerOut').value = '';
        const ok = await p2pConn.createAnswer(offer, (answer) => {
          document.getElementById('p2pAnswerOut').value = answer;
          setP2pStatus('Answer ready — copy & send back to host', false);
        });
        if (!ok) showToast('Invalid offer');
      });

      document.getElementById('p2pCopyAnswerBtn').addEventListener('click', async () => {
        const val = document.getElementById('p2pAnswerOut').value;
        if (!val) { showToast('Answer not ready yet'); return; }
        try {
          await navigator.clipboard.writeText(val);
          setP2pStatus('Answer copied', false);
          showToast('Answer copied');
        } catch {
          showToast('Copy failed — select the Answer text manually');
        }
      });

      document.getElementById('p2pDisconnectBtn').addEventListener('click', () => {
        if (p2pConn) p2pConn.close();
        showRole(null);
        if (mode === 'p2p') {
          mode = 'gemini';
          playerColor = 'w';
          document.querySelectorAll('.mode-btn').forEach(b => {
            const active = b.dataset.mode === 'gemini';
            b.className = active
              ? 'mode-btn px-1.5 py-2 rounded-xl text-[11px] font-bold border transition bg-[#2c5bd4]/30 border-[#4f8df5]/70 text-blue-100'
              : 'mode-btn px-1.5 py-2 rounded-xl text-[11px] font-bold border transition bg-[#1b1d23] border-white/[0.08] text-slate-300 hover:bg-[#242730]';
          });
          resetGame();
        }
        setP2pStatus('Not connected', false);
        showToast('Disconnected');
      });

      showRole(null);
    }


    // Boot
    window.addEventListener('load', () => {
      updateApiKeyStatusUI();
      initStockfish();
      renderAll();
      renderGeminiThinkingBox();
      setGeminiThinkingState('idle');
      updateEvalUI();
      updateTimerTabUI();
      initSfxControls();
      initPageAmbientEffects();
      initP2pControls();
      initBoardArrows();
    });
