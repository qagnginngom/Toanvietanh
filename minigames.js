(function () {
  "use strict";

  let activeCleanup = null;

  function stopActiveMiniGame() {
    if (typeof activeCleanup === "function") {
      activeCleanup();
      activeCleanup = null;
    }
  }

  function renderMiniResult(container, title, score, bestScore, onBack) {
    container.innerHTML = `
      <div style="text-align:center; padding: 20px 10px;">
        <div style="font-size:4rem; margin-bottom:8px;">🏆</div>
        <h2 style="font-size:1.7rem; font-weight:900; margin-bottom:6px;">Hết giờ! (${title})</h2>
        <p style="color:#52637a; font-weight:700; margin-bottom:18px;">
          Điểm lượt này: <strong style="color:#2563eb; font-size:1.3rem;">${score}</strong> •
          Kỷ lục: <strong style="color:#ea580c; font-size:1.3rem;">${bestScore}</strong>
        </p>
        <p style="background:#f0fdf4; border:1px solid #86efac; color:#166534; padding:12px; border-radius:12px; font-weight:700; margin-bottom:20px;">
          🌟 Muốn chơi lượt tiếp theo? Bé hãy quay lại làm thêm bài học để tích đủ 8 ⭐ nhé!
        </p>
        <button class="btn-primary" id="btnMiniDoneBack" type="button">Quay lại học bài →</button>
      </div>
    `;
    document.getElementById("btnMiniDoneBack").addEventListener("click", onBack);
  }

  // ==========================================
  // GAME 1: HỨNG SAO RƠI (15–20 giây)
  // ==========================================
  function startCatchStars(container, hooks) {
    stopActiveMiniGame();
    const totalDur = (hooks && hooks.duration) || 15;
    let timeLeft = totalDur;
    let score = 0;
    let ended = false;

    container.innerHTML = `
      <div class="mini-hud">
        <span>🦁 Hứng Sao Rơi</span>
        <span>⏱️ <strong id="miniTime">${totalDur}</strong>s</span>
        <span>🎯 Điểm: <strong id="miniScore">0</strong></span>
      </div>
      <canvas class="catch-canvas" id="catchCanvas" width="560" height="380"></canvas>
      <p style="text-align:center; margin-top:10px; font-weight:700; color:#52637a;">
        Kéo ngón tay / di chuyển chuột (hoặc bấm ⬅️ ➡️) để hứng ⭐ (+10), 💎 (+20) và né 💣 (-15)!
      </p>
    `;

    const canvas = document.getElementById("catchCanvas");
    const ctx = canvas.getContext("2d");
    const timeEl = document.getElementById("miniTime");
    const scoreEl = document.getElementById("miniScore");

    const player = { x: canvas.width / 2, y: canvas.height - 42, w: 66, h: 36 };
    const items = [];
    let keys = { left: false, right: false };
    let rafId = null;

    function spawnItem() {
      const r = Math.random();
      let type = "star";
      let icon = "⭐";
      let pts = 10;
      let speed = 3.2 + (totalDur - timeLeft) * 0.14;

      if (r < 0.18) {
        type = "bomb";
        icon = "💣";
        pts = -15;
        speed += 0.6;
      } else if (r < 0.34) {
        type = "gem";
        icon = "💎";
        pts = 20;
        speed += 0.8;
      }

      items.push({
        x: 24 + Math.random() * (canvas.width - 48),
        y: -20,
        speed,
        type,
        icon,
        pts
      });
    }

    function setPlayerX(clientX) {
      const rect = canvas.getBoundingClientRect();
      const scaleX = canvas.width / rect.width;
      const nx = (clientX - rect.left) * scaleX;
      player.x = Math.max(player.w / 2, Math.min(canvas.width - player.w / 2, nx));
    }

    const onMouseMove = (e) => setPlayerX(e.clientX);
    const onTouchMove = (e) => {
      if (e.touches && e.touches[0]) {
        e.preventDefault();
        setPlayerX(e.touches[0].clientX);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === "ArrowLeft") keys.left = true;
      if (e.key === "ArrowRight") keys.right = true;
    };
    const onKeyUp = (e) => {
      if (e.key === "ArrowLeft") keys.left = false;
      if (e.key === "ArrowRight") keys.right = false;
    };

    canvas.addEventListener("mousemove", onMouseMove);
    canvas.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    let frame = 0;
    function loop() {
      if (ended) return;
      frame++;
      if (keys.left) player.x = Math.max(player.w / 2, player.x - 7);
      if (keys.right) player.x = Math.min(canvas.width - player.w / 2, player.x + 7);

      const spawnRate = timeLeft <= 7 ? 15 : 22;
      if (frame % spawnRate === 0) spawnItem();

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw Player (Sư tử + Giỏ)
      ctx.font = "38px Segoe UI Emoji, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("🦁", player.x, player.y);

      // Update & Draw Items
      for (let i = items.length - 1; i >= 0; i--) {
        const it = items[i];
        it.y += it.speed;
        ctx.font = "30px Segoe UI Emoji, sans-serif";
        ctx.fillText(it.icon, it.x, it.y);

        const hitY = Math.abs(it.y - player.y) < 28;
        const hitX = Math.abs(it.x - player.x) < 38;
        if (hitY && hitX) {
          score = Math.max(0, score + it.pts);
          scoreEl.textContent = score;
          if (it.type === "bomb") hooks.sfxWrong();
          else hooks.sfxCorrect();
          items.splice(i, 1);
          continue;
        }

        if (it.y > canvas.height + 24) {
          items.splice(i, 1);
        }
      }

      rafId = requestAnimationFrame(loop);
    }

    const timerId = setInterval(() => {
      timeLeft -= 1;
      timeEl.textContent = timeLeft;
      if (timeLeft <= 0) {
        finish();
      }
    }, 1000);

    function cleanup() {
      ended = true;
      clearInterval(timerId);
      if (rafId) cancelAnimationFrame(rafId);
      canvas.removeEventListener("mousemove", onMouseMove);
      canvas.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    }

    function finish() {
      cleanup();
      activeCleanup = null;
      hooks.sfxWin();
      const best = hooks.onFinish("catch", score);
      renderMiniResult(container, "Hứng Sao Rơi", score, best, hooks.onBackHome);
    }

    activeCleanup = cleanup;
    rafId = requestAnimationFrame(loop);
  }

  // ==========================================
  // GAME 2: ĐẬP CHUỘT CHŨI SIÊU TỐC (Có búa đập, trồi hố, chữ bay & rung)
  // ==========================================
  function startWhackAMole(container, hooks) {
    stopActiveMiniGame();
    const totalDur = (hooks && hooks.duration) || 15;
    let timeLeft = totalDur;
    let score = 0;
    let combo = 0;
    let ended = false;

    container.innerHTML = `
      <div class="mini-hud">
        <span>🐹 Đập Chuột Chũi</span>
        <span id="moleCombo" style="color:#ea580c;"></span>
        <span>⏱️ <strong id="moleTime">${totalDur}</strong>s</span>
        <span>🎯 Điểm: <strong id="moleScore">0</strong></span>
      </div>
      <div class="mole-board" id="moleBoard">
        <div class="mole-grid" id="moleGrid">
          ${Array.from({ length: 9 })
            .map(
              (_, i) => `
            <button class="mole-hole" data-idx="${i}" type="button">
              <span class="mole-char"></span>
              <span class="mole-dirt"></span>
            </button>`
            )
            .join("")}
        </div>
      </div>
      <p style="text-align:center; margin-top:14px; font-weight:700; color:#52637a;">
        Đập nhanh 🐹 (+10đ) hoặc chuột vàng 👑 (+25đ) • Tránh 💣 (-15đ)!
      </p>
    `;

    const board = document.getElementById("moleBoard");
    const grid = document.getElementById("moleGrid");
    const holes = Array.from(grid.querySelectorAll(".mole-hole"));
    const timeEl = document.getElementById("moleTime");
    const scoreEl = document.getElementById("moleScore");
    const comboEl = document.getElementById("moleCombo");
    const states = Array(9).fill(null);

    function spawnFx(hole, text, isBad) {
      const hammer = document.createElement("span");
      hammer.className = "mole-hammer";
      hammer.textContent = "🔨";
      hole.appendChild(hammer);

      const floatEl = document.createElement("span");
      floatEl.className = `mole-float ${isBad ? "bad" : ""}`;
      floatEl.textContent = text;
      hole.appendChild(floatEl);

      setTimeout(() => {
        hammer.remove();
        floatEl.remove();
      }, 560);
    }

    function spawnMole() {
      if (ended) return;
      const empty = [];
      for (let i = 0; i < 9; i++) {
        if (!states[i]) empty.push(i);
      }
      if (empty.length === 0) return;

      const idx = empty[Math.floor(Math.random() * empty.length)];
      const r = Math.random();
      let type = "mole";
      let icon = "🐹";
      let pts = 10;
      if (r < 0.16) {
        type = "bomb";
        icon = "💣";
        pts = -15;
      } else if (r < 0.32) {
        type = "king";
        icon = "👑";
        pts = 25;
      }

      states[idx] = { type, pts };
      const hole = holes[idx];
      hole.querySelector(".mole-char").textContent = icon;
      hole.classList.remove("hit", "boom", "whacked");
      hole.classList.add("up");

      const stayMs = timeLeft <= 7 ? 720 : 980;
      setTimeout(() => {
        if (states[idx]) {
          states[idx] = null;
          hole.classList.remove("up");
        }
      }, stayMs);
    }

    grid.addEventListener("click", (e) => {
      if (ended) return;
      const hole = e.target.closest(".mole-hole");
      if (!hole) return;
      const idx = Number(hole.dataset.idx);
      const st = states[idx];

      if (!st) {
        // Đập hụt vẫn vung búa!
        spawnFx(hole, "Hụt!", true);
        combo = 0;
        comboEl.textContent = "";
        return;
      }

      states[idx] = null;
      score = Math.max(0, score + st.pts);
      scoreEl.textContent = score;

      if (st.type === "bomb") {
        hooks.sfxWrong();
        combo = 0;
        comboEl.textContent = "";
        hole.querySelector(".mole-char").textContent = "💥";
        hole.classList.add("boom", "whacked");
        board.classList.remove("board-shake");
        void board.offsetWidth;
        board.classList.add("board-shake");
        spawnFx(hole, "-15 💥", true);
      } else {
        hooks.sfxCorrect();
        combo += 1;
        comboEl.textContent = combo >= 2 ? `🔥 Combo x${combo}` : "";
        hole.classList.add("hit", "whacked");
        spawnFx(hole, st.type === "king" ? "+25 👑" : "+10 ⭐", false);
      }

      setTimeout(() => {
        hole.classList.remove("up", "hit", "boom", "whacked");
      }, 220);
    });

    const spawnId = setInterval(spawnMole, 580);
    const timerId = setInterval(() => {
      timeLeft -= 1;
      timeEl.textContent = timeLeft;
      if (timeLeft <= 0) {
        finish();
      }
    }, 1000);

    function cleanup() {
      ended = true;
      clearInterval(spawnId);
      clearInterval(timerId);
    }

    function finish() {
      cleanup();
      activeCleanup = null;
      hooks.sfxWin();
      const best = hooks.onFinish("mole", score);
      renderMiniResult(container, "Đập Chuột Chũi", score, best, hooks.onBackHome);
    }

    activeCleanup = cleanup;
    spawnMole();
  }

  // ==========================================
  // GAME 3: NỐI ĐIỂM MÀU (FLOW CONNECT 4x4 - 20s)
  // ==========================================
  const FLOW_LEVELS = [
    // Level 1 (giống hình mẫu 4x4)
    [
      { color: "#facc15", a: [0, 0], b: [2, 2] },
      { color: "#f472b6", a: [0, 1], b: [1, 3] },
      { color: "#22c55e", a: [2, 1], b: [3, 0] },
      { color: "#0d9488", a: [2, 3], b: [3, 1] }
    ],
    // Level 2
    [
      { color: "#ef4444", a: [0, 0], b: [3, 0] },
      { color: "#facc15", a: [0, 1], b: [3, 1] },
      { color: "#22c55e", a: [0, 2], b: [1, 2] },
      { color: "#38bdf8", a: [2, 2], b: [3, 2] }
    ],
    // Level 3
    [
      { color: "#f472b6", a: [0, 0], b: [1, 3] },
      { color: "#facc15", a: [1, 0], b: [2, 2] },
      { color: "#22c55e", a: [2, 0], b: [2, 1] },
      { color: "#0d9488", a: [2, 3], b: [3, 2] }
    ],
    // Level 4
    [
      { color: "#ef4444", a: [0, 0], b: [0, 1] },
      { color: "#facc15", a: [0, 2], b: [3, 3] },
      { color: "#22c55e", a: [2, 0], b: [3, 2] },
      { color: "#38bdf8", a: [1, 2], b: [2, 1] }
    ]
  ];

  function startFlowConnect(container, hooks) {
    stopActiveMiniGame();
    const totalDur = (hooks && hooks.duration) || 20;
    let timeLeft = totalDur;
    let score = 0;
    let levelIdx = 0;
    let ended = false;

    container.innerHTML = `
      <div class="mini-hud">
        <span>🎨 Nối Điểm Màu (4×4)</span>
        <span>⏱️ <strong id="flowTime">${totalDur}</strong>s</span>
        <span>🎯 Điểm: <strong id="flowScore">0</strong></span>
      </div>
      <canvas class="flow-canvas" id="flowCanvas" width="340" height="340"></canvas>
      <p style="text-align:center; margin-top:10px; font-weight:700; color:#52637a;">
        Kéo nối các cặp chấm cùng màu sao cho các đường không cắt nhau!
      </p>
    `;

    const canvas = document.getElementById("flowCanvas");
    const ctx = canvas.getContext("2d");
    const timeEl = document.getElementById("flowTime");
    const scoreEl = document.getElementById("flowScore");

    const N = 4;
    const cell = canvas.width / N;
    let pairs = [];
    let paths = {}; // colorIdx -> [[r,c], ...]
    let draggingColor = null;

    function loadLevel(idx) {
      pairs = FLOW_LEVELS[idx % FLOW_LEVELS.length];
      paths = {};
      pairs.forEach((_, i) => {
        paths[i] = [];
      });
      draggingColor = null;
      draw();
    }

    function sameCell(p1, p2) {
      return p1 && p2 && p1[0] === p2[0] && p1[1] === p2[1];
    }

    function getEndpointColor(r, c) {
      for (let i = 0; i < pairs.length; i++) {
        if (sameCell(pairs[i].a, [r, c]) || sameCell(pairs[i].b, [r, c])) return i;
      }
      return -1;
    }

    function getPathOwner(r, c) {
      for (let i = 0; i < pairs.length; i++) {
        if (paths[i].some((pt) => pt[0] === r && pt[1] === c)) return i;
      }
      return -1;
    }

    function isPairComplete(i) {
      const p = paths[i];
      if (p.length < 2) return false;
      const first = p[0];
      const last = p[p.length - 1];
      return (
        (sameCell(first, pairs[i].a) && sameCell(last, pairs[i].b)) ||
        (sameCell(first, pairs[i].b) && sameCell(last, pairs[i].a))
      );
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Grid lines
      ctx.strokeStyle = "#334155";
      ctx.lineWidth = 1.5;
      for (let i = 0; i <= N; i++) {
        ctx.beginPath();
        ctx.moveTo(i * cell, 0);
        ctx.lineTo(i * cell, canvas.height);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i * cell);
        ctx.lineTo(canvas.width, i * cell);
        ctx.stroke();
      }

      // Draw paths
      pairs.forEach((pair, idx) => {
        const p = paths[idx];
        if (!p || p.length < 2) return;
        ctx.strokeStyle = pair.color;
        ctx.lineWidth = cell * 0.28;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.beginPath();
        p.forEach(([r, c], k) => {
          const x = c * cell + cell / 2;
          const y = r * cell + cell / 2;
          if (k === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.stroke();
      });

      // Draw endpoints
      pairs.forEach((pair) => {
        [pair.a, pair.b].forEach(([r, c]) => {
          const x = c * cell + cell / 2;
          const y = r * cell + cell / 2;
          ctx.fillStyle = pair.color;
          ctx.beginPath();
          ctx.arc(x, y, cell * 0.28, 0, Math.PI * 2);
          ctx.fill();
        });
      });
    }

    function getCellFromClient(clientX, clientY) {
      const rect = canvas.getBoundingClientRect();
      const x = ((clientX - rect.left) / rect.width) * canvas.width;
      const y = ((clientY - rect.top) / rect.height) * canvas.height;
      const c = Math.floor(x / cell);
      const r = Math.floor(y / cell);
      if (r < 0 || r >= N || c < 0 || c >= N) return null;
      return [r, c];
    }

    function handleStart(clientX, clientY) {
      if (ended) return;
      const rc = getCellFromClient(clientX, clientY);
      if (!rc) return;
      const [r, c] = rc;
      const ep = getEndpointColor(r, c);
      if (ep !== -1) {
        draggingColor = ep;
        paths[ep] = [[r, c]];
        draw();
        return;
      }
      const owner = getPathOwner(r, c);
      if (owner !== -1) {
        draggingColor = owner;
        const idxInPath = paths[owner].findIndex((pt) => pt[0] === r && pt[1] === c);
        paths[owner] = paths[owner].slice(0, idxInPath + 1);
        draw();
      }
    }

    function handleMove(clientX, clientY) {
      if (ended || draggingColor === null) return;
      const rc = getCellFromClient(clientX, clientY);
      if (!rc) return;
      const [r, c] = rc;
      const curPath = paths[draggingColor];
      const last = curPath[curPath.length - 1];
      if (!last || sameCell(last, [r, c])) return;

      // Must be orthogonal neighbor
      if (Math.abs(last[0] - r) + Math.abs(last[1] - c) !== 1) return;

      // Backtrack if stepping on previous cell in own path
      const existingIdx = curPath.findIndex((pt) => pt[0] === r && pt[1] === c);
      if (existingIdx !== -1) {
        paths[draggingColor] = curPath.slice(0, existingIdx + 1);
        draw();
        return;
      }

      // Stop if already completed at the other endpoint
      if (isPairComplete(draggingColor)) return;

      // Cannot step on another color's endpoint
      const ep = getEndpointColor(r, c);
      if (ep !== -1 && ep !== draggingColor) return;

      // Cut other color's path if crossing
      const owner = getPathOwner(r, c);
      if (owner !== -1 && owner !== draggingColor) {
        const cutIdx = paths[owner].findIndex((pt) => pt[0] === r && pt[1] === c);
        paths[owner] = paths[owner].slice(0, cutIdx);
      }

      curPath.push([r, c]);
      draw();

      if (isPairComplete(draggingColor)) {
        hooks.sfxCorrect();
        // Check all pairs complete
        if (pairs.every((_, i) => isPairComplete(i))) {
          score += 100;
          scoreEl.textContent = score;
          levelIdx += 1;
          setTimeout(() => {
            if (!ended) loadLevel(levelIdx);
          }, 260);
        }
      }
    }

    function handleEnd() {
      draggingColor = null;
    }

    const onMouseDown = (e) => handleStart(e.clientX, e.clientY);
    const onMouseMove = (e) => handleMove(e.clientX, e.clientY);
    const onTouchStart = (e) => {
      if (e.touches && e.touches[0]) {
        e.preventDefault();
        handleStart(e.touches[0].clientX, e.touches[0].clientY);
      }
    };
    const onTouchMove = (e) => {
      if (e.touches && e.touches[0]) {
        e.preventDefault();
        handleMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    canvas.addEventListener("mousedown", onMouseDown);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", handleEnd);
    canvas.addEventListener("touchstart", onTouchStart, { passive: false });
    canvas.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", handleEnd);

    const timerId = setInterval(() => {
      timeLeft -= 1;
      timeEl.textContent = timeLeft;
      if (timeLeft <= 0) finish();
    }, 1000);

    function cleanup() {
      ended = true;
      clearInterval(timerId);
      canvas.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", handleEnd);
      canvas.removeEventListener("touchstart", onTouchStart);
      canvas.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", handleEnd);
    }

    function finish() {
      cleanup();
      activeCleanup = null;
      hooks.sfxWin();
      const best = hooks.onFinish("flow", score);
      renderMiniResult(container, "Nối Điểm Màu", score, best, hooks.onBackHome);
    }

    activeCleanup = cleanup;
    loadLevel(0);
  }

  window.MINI_GAMES = {
    startCatchStars,
    startWhackAMole,
    startFlowConnect,
    stopActiveMiniGame
  };
})();
