// Tailwind runtime config extracted from source HTML
<script>
    tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          fontFamily: {
            sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
            mono: ['"JetBrains Mono"', 'monospace'],
          },
          colors: {
            roBg: '#121317',
            roPanel: '#1f2126',
            roCard: '#292c33',
            roCardHover: '#32363f',
            roBorder: 'rgba(255, 255, 255, 0.08)',
            roBlue: '#3b82f6',
            roAccent: '#4f8df5',
            roLavender: '#b4a2f8',
            roLavenderDark: '#927de0',
          }
        }
      }
    }
  </script>
/* ReChess UI Controller powered by chess.js */
(function () {
  const $ = (id) => document.getElementById(id);
  const FILES = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
  const PIECE_VALUES = { p: 1, n: 3, b: 3, r: 5, q: 9, k: 0 };

  const chess = new Chess();

  let mode = 'local'; // local | p2p-host | p2p-join
  let myColor = null; // null (local), 'w' (host), 'b' (guest)
  let flipped = false;
  let selected = null; // algebraic square like "e2"
  let legalTargets = []; // verbose move objects from chess.moves()
  let viewIndex = -1; // -1 = starting position, otherwise index into historySnapshots
  let historySnapshots = []; // [{ san, from, to, color, board, captured, inCheck }]
  let manualGameOver = false;
  let manualResultText = '';
  let pendingPromo = null; // { from, to }\n  let dragMoved = false;

  // Clocks (10:00 each)
  const INITIAL_TIME = 600;
  let clocks = { w: INITIAL_TIME, b: INITIAL_TIME };
  let timerId = null;

  const p2p = new P2PConnection({
    onStatus(msg, ok) {
      const el = $('conn-status');
      el.textContent = msg;
      el.className = 'conn-status' + (ok ? ' ok' : '');
      $('conn-dot').classList.toggle('connected', ok);
    },
    onOpen(isHost) {
      resetGame(false);
      if (isHost) sendState();
      switchTab('game');
      render();
    },
    onClose() {
      stopClock();
      render();
    },
    onMessage(msg) {
      handleRemote(msg);
    },
  });

  function rcToAlg(r, c) {
    return FILES[c] + (8 - r);
  }

  function isGameOver() {
    return manualGameOver || chess.game_over();
  }

  function getResultText() {
    if (manualGameOver) return manualResultText;
    if (chess.in_checkmate()) {
      return chess.turn() === 'w' ? 'Black wins by checkmate' : 'White wins by checkmate';
    }
    if (chess.in_stalemate()) return 'Draw by stalemate';
    if (chess.in_threefold_repetition()) return 'Draw by threefold repetition';
    if (chess.insufficient_material()) return 'Draw by insufficient material';
    if (chess.in_draw()) return 'Draw';
    return '';
  }

  function isLiveView() {
    return viewIndex === historySnapshots.length - 1;
  }

  function rebuildSnapshots() {
    const replay = new Chess();
    const verboseMoves = chess.history({ verbose: true });
    const captured = { w: [], b: [] };
    historySnapshots = verboseMoves.map((m) => {
      replay.move(m);
      if (m.captured) captured[m.color].push(m.captured);
      return {
        san: m.san,
        from: m.from,
        to: m.to,
        color: m.color,
        board: replay.board(),
        captured: { w: [...captured.w], b: [...captured.b] },
        inCheck: replay.in_check(),
      };
    });
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return `${m}:${r.toString().padStart(2, '0')}`;
  }

  function startClock() {
    if (timerId) return;
    timerId = setInterval(() => {
      if (isGameOver() || historySnapshots.length === 0) return;
      if (mode.startsWith('p2p') && !p2p.connected) return;
      const turn = chess.turn();
      clocks[turn] = Math.max(0, clocks[turn] - 1);
      if (clocks[turn] === 0) {
        manualGameOver = true;
        const winner = turn === 'w' ? 'Black' : 'White';
        manualResultText = `${winner} wins on time`;
        stopClock();
        if (p2p.connected) sendState();
      }
      renderClocks();
      if (isGameOver()) renderStatus();
    }, 1000);
  }

  function stopClock() {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function resetGame(broadcast = true) {
    stopClock();
    chess.reset();
    manualGameOver = false;
    manualResultText = '';
    clocks = { w: INITIAL_TIME, b: INITIAL_TIME };
    selected = null;
    legalTargets = [];
    historySnapshots = [];
    viewIndex = -1;
    pendingPromo = null;
    $('promo-modal').classList.add('hidden');
    $('draw-offer-banner').classList.add('hidden');
    render();
    if (broadcast && p2p.connected) sendState();
  }

  function sendState() {
    p2p.send({
      kind: 'state',
      pgn: chess.pgn(),
      clocks,
      manualGameOver,
      manualResultText,
    });
  }

  function handleRemote(msg) {
    if (msg.kind === 'move') {
      const moved = chess.move({
        from: msg.from,
        to: msg.to,
        promotion: msg.promotion || undefined,
      });
      if (moved) {
        rebuildSnapshots();
        viewIndex = historySnapshots.length - 1;
        selected = null;
        legalTargets = [];
        startClock();
        render();
      }
    } else if (msg.kind === 'state') {
      chess.reset();
      if (msg.pgn) chess.load_pgn(msg.pgn);
      manualGameOver = Boolean(msg.manualGameOver);
      manualResultText = msg.manualResultText || '';
      if (msg.clocks) clocks = { ...msg.clocks };
      rebuildSnapshots();
      viewIndex = historySnapshots.length - 1;
      selected = null;
      legalTargets = [];
      if (historySnapshots.length > 0 && !isGameOver()) startClock();
      else stopClock();
      render();
    } else if (msg.kind === 'draw-offer') {
      $('draw-offer-banner').classList.remove('hidden');
      switchTab('players');
    } else if (msg.kind === 'draw-accept') {
      manualGameOver = true;
      manualResultText = 'Draw by agreement';
      stopClock();
      $('draw-offer-banner').classList.add('hidden');
      render();
    } else if (msg.kind === 'draw-decline') {
      $('game-status').textContent = 'Draw declined';
      $('draw-offer-banner').classList.add('hidden');
    } else if (msg.kind === 'resign') {
      manualGameOver = true;
      const winner = msg.color === 'w' ? 'Black' : 'White';
      manualResultText = `${winner} wins by resignation`;
      stopClock();
      render();
    }
  }

  function canInteract() {
    if (isGameOver() || !isLiveView()) return false;
    if (mode === 'local') return true;
    if (!p2p.connected) return false;
    return chess.turn() === myColor;
  }

  function onSquareClick(sq) {
    if (!canInteract()) return;
    const piece = chess.get(sq);

    if (selected) {
      const matching = legalTargets.filter((m) => m.to === sq);
      if (matching.length > 0) {
        if (matching.some((m) => m.promotion)) {
          openPromotionModal(selected, sq);
          return;
        }
        executeMove(selected, sq, null);
        return;
      }
      if (selected === sq) {
        selected = null;
        legalTargets = [];
        renderBoard();
        return;
      }
    }

    if (piece && piece.color === chess.turn()) {
      selected = sq;
      legalTargets = chess.moves({ square: sq, verbose: true });
    } else {
      selected = null;
      legalTargets = [];
    }
    renderBoard();
  }

  function openPromotionModal(from, to) {
    pendingPromo = { from, to };
    const choices = $('promo-choices');
    const color = chess.turn();
    choices.innerHTML = ['q', 'r', 'b', 'n']
      .map((t) => `<button class="promo-btn" data-type="${t}">${getPieceSVG(color, t)}</button>`)
      .join('');
    choices.querySelectorAll('.promo-btn').forEach((btn) => {
      btn.onclick = () => {
        const pType = btn.dataset.type;
        $('promo-modal').classList.add('hidden');
        executeMove(pendingPromo.from, pendingPromo.to, pType);
        pendingPromo = null;
      };
    });
    $('promo-modal').classList.remove('hidden');
  }

  function executeMove(from, to, promotion) {
    const moveObj = promotion ? { from, to, promotion } : { from, to };
    const moved = chess.move(moveObj);
    if (!moved) return;
    selected = null;
    legalTargets = [];
    rebuildSnapshots();
    viewIndex = historySnapshots.length - 1;
    startClock();
    render();
    if (p2p.connected) {
      p2p.send({ kind: 'move', from, to, promotion });
    }
  }

  function getDisplayedState() {
    if (viewIndex < 0) {
      return {
        board: new Chess().board(),
        lastMove: null,
        captured: { w: [], b: [] },
        inCheckColor: null,
      };
    }
    const snap = historySnapshots[viewIndex];
    const nextColor = snap.color === 'w' ? 'b' : 'w';
    return {
      board: snap.board,
      lastMove: { from: snap.from, to: snap.to },
      captured: snap.captured,
      inCheckColor: snap.inCheck ? nextColor : null,
    };
  }

  function renderBoard() {
    const boardEl = $('board');
    const { board, lastMove, inCheckColor } = getDisplayedState();
    const html = [];

    for (let vr = 0; vr < 8; vr++) {
      for (let vc = 0; vc < 8; vc++) {
        const r = flipped ? 7 - vr : vr;
        const c = flipped ? 7 - vc : vc;
        const sq = rcToAlg(r, c);
        const isLight = (r + c) % 2 === 0;
        const piece = board[r][c];

        const classes = ['square', isLight ? 'light' : 'dark'];
        if (lastMove && (lastMove.from === sq || lastMove.to === sq)) {
          classes.push('last-move');
        }
        if (selected === sq && isLiveView()) {
          classes.push('selected');
        }
        if (inCheckColor && piece && piece.type === 'k' && piece.color === inCheckColor) {
          classes.push('in-check');
        }

        const isTarget = isLiveView() && legalTargets.some((m) => m.to === sq);
        const rankLabel = vc === 0 ? `<span class="coord-rank">${8 - r}</span>` : '';
        const fileLabel = vr === 7 ? `<span class="coord-file">${FILES[c]}</span>` : '';
        const pieceHTML = piece ? getPieceSVG(piece.color, piece.type) : '';
        const targetHTML = isTarget
          ? piece
            ? '<span class="legal-ring"></span>'
            : '<span class="legal-dot"></span>'
          : '';

        html.push(
          `<div class="${classes.join(' ')}" data-sq="${sq}">` +
            rankLabel +
            fileLabel +
            pieceHTML +
            targetHTML +
          `</div>`
        );
      }
    }

    boardEl.innerHTML = html.join('');
    boardEl.querySelectorAll('.square').forEach((el) => {
      el.onclick = () => {
        if (!dragMoved) onSquareClick(el.dataset.sq);
        dragMoved = false;
      };
      el.ondragover = (e) => { if (canInteract()) e.preventDefault(); };
      el.ondrop = (e) => {
        e.preventDefault();
        const from = e.dataTransfer.getData('text/chess-square');
        const to = el.dataset.sq;
        if (from && from !== to && canInteract()) {
          selected = from;
          legalTargets = chess.moves({ square: from, verbose: true });
          const move = legalTargets.find((m) => m.to === to);
          if (move) move.promotion ? openPromotionModal(from, to) : executeMove(from, to, null);
          else onSquareClick(to);
        }
      };
      const pieceEl = el.querySelector('.piece-svg');
      if (pieceEl) {
        pieceEl.setAttribute('draggable', 'true');
        pieceEl.ondragstart = (e) => {
          const sq = el.dataset.sq;
          if (!canInteract() || !chess.get(sq) || chess.get(sq).color !== chess.turn()) {
            e.preventDefault(); return;
          }
          dragMoved = true;
          e.dataTransfer.setData('text/chess-square', sq);
          e.dataTransfer.effectAllowed = 'move';
          selected = sq;
          legalTargets = chess.moves({ square: sq, verbose: true });
          el.classList.add('drag-origin');
        };
        pieceEl.ondragend = () => {
          boardEl.querySelectorAll('.drag-origin').forEach((x) => x.classList.remove('drag-origin'));
          setTimeout(() => { dragMoved = false; }, 0);
        };
      }
    });
  }

  function renderMoveList() {
    const listEl = $('move-list');
    const rows = [];
    for (let i = 0; i < historySnapshots.length; i += 2) {
      const num = i / 2 + 1;
      const wMove = historySnapshots[i];
      const bMove = historySnapshots[i + 1];
      rows.push(
        `<div class="move-row">` +
          `<div class="move-num">${num}.</div>` +
          `<button class="move-cell ${viewIndex === i ? 'active' : ''}" data-idx="${i}">${wMove.san}</button>` +
          (bMove
            ? `<button class="move-cell ${viewIndex === i + 1 ? 'active' : ''}" data-idx="${i + 1}">${bMove.san}</button>`
            : `<div></div>`) +
        `</div>`
      );
    }
    listEl.innerHTML = rows.join('');
    listEl.querySelectorAll('.move-cell').forEach((btn) => {
      btn.onclick = () => {
        viewIndex = Number(btn.dataset.idx);
        selected = null;
        legalTargets = [];
        render();
      };
    });
    if (isLiveView()) {
      listEl.scrollTop = listEl.scrollHeight;
    }
  }

  function renderPlayers() {
    const { captured } = getDisplayedState();
    const bottomColor = flipped ? 'b' : 'w';
    const topColor = flipped ? 'w' : 'b';

    const wMat = captured.w.reduce((s, t) => s + (PIECE_VALUES[t] || 0), 0);
    const bMat = captured.b.reduce((s, t) => s + (PIECE_VALUES[t] || 0), 0);

    function capHTML(color, myMat, oppMat) {
      const oppColor = color === 'w' ? 'b' : 'w';
      const icons = captured[color].map((t) => getPieceSVG(oppColor, t)).join('');
      const diff = myMat - oppMat;
      return icons + (diff > 0 ? `<span class="mat-adv">+${diff}</span>` : '');
    }

    $('top-name').textContent =
      mode === 'local'
        ? topColor === 'w' ? 'White' : 'Black'
        : topColor === myColor ? 'You' : 'Opponent';
    $('bottom-name').textContent =
      mode === 'local'
        ? bottomColor === 'w' ? 'White' : 'Black'
        : bottomColor === myColor ? 'You' : 'Opponent';

    $('top-avatar').textContent = topColor.toUpperCase();
    $('top-avatar').classList.toggle('light', topColor === 'w');
    $('bottom-avatar').textContent = bottomColor.toUpperCase();
    $('bottom-avatar').classList.toggle('light', bottomColor === 'w');

    $('top-captured').innerHTML = capHTML(topColor, topColor === 'w' ? wMat : bMat, topColor === 'w' ? bMat : wMat);
    $('bottom-captured').innerHTML = capHTML(bottomColor, bottomColor === 'w' ? wMat : bMat, bottomColor === 'w' ? bMat : wMat);
  }

  function renderClocks() {
    const bottomColor = flipped ? 'b' : 'w';
    const topColor = flipped ? 'w' : 'b';
    const over = isGameOver();
    const turn = chess.turn();
    $('top-clock').textContent = formatTime(clocks[topColor]);
    $('bottom-clock').textContent = formatTime(clocks[bottomColor]);
    $('top-clock').classList.toggle('active', !over && turn === topColor);
    $('bottom-clock').classList.toggle('active', !over && turn === bottomColor);
  }

  function renderStatus() {
    const statusEl = $('game-status');
    const over = isGameOver();
    if (over) {
      statusEl.textContent = getResultText();
    } else if (mode.startsWith('p2p') && !p2p.connected) {
      statusEl.textContent = 'Waiting for P2P connection...';
    } else if (!isLiveView()) {
      statusEl.textContent = 'Viewing move history (click ⏭ for live)';
    } else {
      const turnText = chess.turn() === 'w' ? 'White to move' : 'Black to move';
      statusEl.textContent = chess.in_check() ? `${turnText} (Check)` : turnText;
    }

    $('btn-first').disabled = viewIndex < 0;
    $('btn-prev').disabled = viewIndex < 0;
    $('btn-next').disabled = viewIndex >= historySnapshots.length - 1;
    $('btn-last').disabled = viewIndex >= historySnapshots.length - 1;
    $('btn-draw').disabled = over;
    $('btn-resign').disabled = over;
  }

  function render() {
    renderBoard();
    renderMoveList();
    renderPlayers();
    renderClocks();
    renderStatus();
  }

  function switchTab(tab) {
    const isGame = tab === 'game';
    $('tab-game').classList.toggle('active', isGame);
    $('tab-players').classList.toggle('active', !isGame);
    $('panel-game').classList.toggle('hidden', !isGame);
    $('panel-players').classList.toggle('hidden', isGame);
  }

  function setMode(m) {
    mode = m;
    $('btn-local').classList.toggle('active', m === 'local');
    $('btn-host').classList.toggle('active', m === 'p2p-host');
    $('btn-join').classList.toggle('active', m === 'p2p-join');

    $('host-ui').classList.toggle('hidden', m !== 'p2p-host');
    $('join-ui').classList.toggle('hidden', m !== 'p2p-join');
    $('p2p-idle-note').classList.toggle('hidden', m !== 'local');

    if (m === 'local') {
      p2p.close();
      myColor = null;
      flipped = false;
      $('mode-label').textContent = 'Local 2P';
      $('my-color-label').textContent = 'Both (Local)';
      $('conn-status').textContent = 'Not connected';
      $('conn-status').className = 'conn-status';
      $('conn-dot').classList.remove('connected');
      switchTab('game');
      resetGame(false);
    } else if (m === 'p2p-host') {
      myColor = 'w';
      flipped = false;
      $('mode-label').textContent = 'P2P Host (White)';
      $('my-color-label').textContent = 'White (Host)';
      switchTab('players');
      $('offer-out').value = '';
      p2p.startHost((offer) => {
        $('offer-out').value = offer;
      });
      render();
    } else if (m === 'p2p-join') {
      myColor = 'b';
      flipped = true;
      $('mode-label').textContent = 'P2P Guest (Black)';
      $('my-color-label').textContent = 'Black (Guest)';
      switchTab('players');
      $('answer-out').value = '';
      render();
    }
  }

  // Event Wiring
  $('btn-local').onclick = () => setMode('local');
  $('btn-host').onclick = () => setMode('p2p-host');
  $('btn-join').onclick = () => setMode('p2p-join');
  $('btn-new').onclick = () => resetGame(true);
  $('btn-undo').onclick = () => {
    if (!canInteract() || !chess.history().length) return;
    chess.undo();
    rebuildSnapshots();
    viewIndex = historySnapshots.length - 1;
    selected = null;
    legalTargets = [];
    render();
    if (p2p.connected) sendState();
  };
  $('btn-copy-pgn').onclick = async () => {
    const pgn = chess.pgn() || '[Game has no moves yet]';
    try {
      await navigator.clipboard.writeText(pgn);
      $('btn-copy-pgn').textContent = 'Copied!';
      setTimeout(() => $('btn-copy-pgn').textContent = 'Copy PGN', 1200);
    } catch {
      alert('Clipboard access unavailable.\\n\\n' + pgn);
    }
  };
  document.addEventListener('keydown', (e) => {
    if (/INPUT|TEXTAREA/.test(e.target.tagName)) return;
    if (e.key === 'f' || e.key === 'F') {
      flipped = !flipped;
      render();
    } else if (e.key === 'ArrowLeft' && viewIndex >= 0) {
      viewIndex--;
      render();
    } else if (e.key === 'ArrowRight' && viewIndex < historySnapshots.length - 1) {
      viewIndex++;
      render();
    } else if (e.key === 'Escape') {
      selected = null;
      legalTargets = [];
      renderBoard();
    }
  });

  $('tab-game').onclick = () => switchTab('game');
  $('tab-players').onclick = () => switchTab('players');

  $('btn-flip').onclick = () => {
    flipped = !flipped;
    render();
  };
  $('btn-first').onclick = () => { viewIndex = -1; render(); };
  $('btn-prev').onclick = () => { if (viewIndex >= 0) viewIndex--; render(); };
  $('btn-next').onclick = () => { if (viewIndex < historySnapshots.length - 1) viewIndex++; render(); };
  $('btn-last').onclick = () => { viewIndex = historySnapshots.length - 1; render(); };

  $('btn-draw').onclick = () => {
    if (isGameOver()) return;
    if (mode === 'local') {
      manualGameOver = true;
      manualResultText = 'Draw by agreement';
      stopClock();
      render();
    } else if (p2p.connected) {
      p2p.send({ kind: 'draw-offer' });
      $('game-status').textContent = 'Draw offer sent...';
    }
  };

  $('btn-accept-draw').onclick = () => {
    manualGameOver = true;
    manualResultText = 'Draw by agreement';
    stopClock();
    $('draw-offer-banner').classList.add('hidden');
    if (p2p.connected) p2p.send({ kind: 'draw-accept' });
    render();
  };

  $('btn-decline-draw').onclick = () => {
    $('draw-offer-banner').classList.add('hidden');
    if (p2p.connected) p2p.send({ kind: 'draw-decline' });
  };

  $('btn-resign').onclick = () => {
    if (isGameOver()) return;
    const losingColor = mode === 'local' ? chess.turn() : myColor;
    const winner = losingColor === 'w' ? 'Black' : 'White';
    manualGameOver = true;
    manualResultText = `${winner} wins by resignation`;
    stopClock();
    if (p2p.connected) p2p.send({ kind: 'resign', color: losingColor });
    render();
  };

  // P2P Signaling Buttons
  $('copy-offer').onclick = () => {
    if ($('offer-out').value) {
      navigator.clipboard.writeText($('offer-out').value);
      $('conn-status').textContent = 'Offer copied';
    }
  };
  $('accept-answer').onclick = () => p2p.acceptAnswer($('answer-in').value);
  $('create-answer').onclick = () =>
    p2p.createAnswer($('offer-in').value, (ans) => {
      $('answer-out').value = ans;
    });
  $('copy-answer').onclick = () => {
    if ($('answer-out').value) {
      navigator.clipboard.writeText($('answer-out').value);
      $('conn-status').textContent = 'Answer copied';
    }
  };

  // Init
  setMode('local');
})();
