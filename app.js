(function () {
  "use strict";

  const SUBJECT_NAMES = {
    math: "Môn Toán (Violympic)",
    vietnamese: "Môn Tiếng Việt (Trạng Nguyên)",
    english: "Môn Tiếng Anh (IOE)"
  };

  const MODE_TITLES = {
    matching: "Vòng 1: Cặp Đôi Hoàn Hảo",
    sorting: "Vòng 2: Sắp Xếp Thông Minh",
    fillblank: "Vòng 3: Vượt Chướng Ngại Vật",
    quiz: "Vòng 4: Đỉnh Núi Trí Tuệ",
    truefalse: "Vòng 5: Đấu Trường Tốc Độ"
  };

  // App State
  const state = {
    grade: 1,
    subject: "math",
    mode: "matching",
    practiceMode: "exam",
    soundOn: true,
    totalStars: 0,
    bestStreak: 0,
    game: null
  };

  // Safe localStorage helpers
  function loadStats() {
    try {
      const saved = JSON.parse(localStorage.getItem("dtth_stats_v1") || "{}");
      if (typeof saved.totalStars === "number") state.totalStars = saved.totalStars;
      if (typeof saved.bestStreak === "number") state.bestStreak = saved.bestStreak;
      if (typeof saved.soundOn === "boolean") state.soundOn = saved.soundOn;
    } catch (_) {
      // Ignore storage errors in restricted contexts
    }
  }

  function saveStats() {
    try {
      localStorage.setItem(
        "dtth_stats_v1",
        JSON.stringify({
          totalStars: state.totalStars,
          bestStreak: state.bestStreak,
          soundOn: state.soundOn
        })
      );
    } catch (_) {}
  }

  // Audio Synthesizer (Web Audio API)
  let audioCtx = null;
  function playTone(freq, duration, type = "sine", delay = 0) {
    if (!state.soundOn) return;
    try {
      if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return;
        audioCtx = new Ctx();
      }
      if (audioCtx.state === "suspended") audioCtx.resume();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      const start = audioCtx.currentTime + delay;
      gain.gain.setValueAtTime(0.12, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(start);
      osc.stop(start + duration);
    } catch (_) {}
  }

  function sfxClick() { playTone(520, 0.06, "triangle"); }
  function sfxCorrect() {
    playTone(587, 0.1, "sine", 0);
    playTone(880, 0.16, "sine", 0.08);
  }
  function sfxWrong() {
    playTone(220, 0.16, "sawtooth", 0);
    playTone(170, 0.2, "sawtooth", 0.12);
  }
  function sfxWin() {
    [523, 659, 784, 1046].forEach((f, i) => playTone(f, 0.18, "triangle", i * 0.1));
  }

  function speakEnglish(text) {
    if (!text || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "en-US";
      utter.rate = 0.88;
      window.speechSynthesis.speak(utter);
    } catch (_) {}
  }

  // DOM Elements
  const els = {
    viewHome: document.getElementById("viewHome"),
    viewRounds: document.getElementById("viewRounds"),
    viewGame: document.getElementById("viewGame"),
    viewResult: document.getElementById("viewResult"),
    totalStars: document.getElementById("totalStars"),
    bestStreak: document.getElementById("bestStreak"),
    btnSound: document.getElementById("btnSound"),
    btnHome: document.getElementById("btnHome"),
    gradeGrid: document.getElementById("gradeGrid"),
    selectedGradeLabel: document.getElementById("selectedGradeLabel"),
    descMath: document.getElementById("descMath"),
    descViet: document.getElementById("descViet"),
    descEng: document.getElementById("descEng"),
    topicsMath: document.getElementById("topicsMath"),
    topicsViet: document.getElementById("topicsViet"),
    topicsEng: document.getElementById("topicsEng"),
    btnBackToHome: document.getElementById("btnBackToHome"),
    roundSelectionPill: document.getElementById("roundSelectionPill"),
    roundTitleSorting: document.getElementById("roundTitleSorting"),
    roundDescSorting: document.getElementById("roundDescSorting"),
    roundDescFill: document.getElementById("roundDescFill"),
    btnQuitGame: document.getElementById("btnQuitGame"),
    hudTitle: document.getElementById("hudTitle"),
    progressFill: document.getElementById("progressFill"),
    hudHearts: document.getElementById("hudHearts"),
    hudTimer: document.getElementById("hudTimer"),
    hudScore: document.getElementById("hudScore"),
    arenaCard: document.getElementById("arenaCard"),
    resultMedal: document.getElementById("resultMedal"),
    resultTitle: document.getElementById("resultTitle"),
    resultSubtitle: document.getElementById("resultSubtitle"),
    resScore: document.getElementById("resScore"),
    resTime: document.getElementById("resTime"),
    resStars: document.getElementById("resStars"),
    resultReview: document.getElementById("resultReview"),
    btnReplay: document.getElementById("btnReplay"),
    btnNextRound: document.getElementById("btnNextRound"),
    practiceModeBar: document.getElementById("practiceModeBar")
  };

  function showView(viewEl) {
    [els.viewHome, els.viewRounds, els.viewGame, els.viewResult].forEach((v) =>
      v.classList.remove("active")
    );
    viewEl.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function updateHeaderStats() {
    els.totalStars.textContent = state.totalStars;
    els.bestStreak.textContent = state.bestStreak;
    els.btnSound.textContent = state.soundOn ? "🔊" : "🔇";
  }

  function renderGradeTopics() {
    const meta = window.APP_DATA.curriculumMeta[state.grade];
    els.selectedGradeLabel.textContent = `Đang chọn: Lớp ${state.grade}`;

    els.descMath.textContent = meta.math.desc;
    els.descViet.textContent = meta.vietnamese.desc;
    els.descEng.textContent = meta.english.desc;

    els.topicsMath.innerHTML = meta.math.topics.map((t) => `<span class="topic-chip">${t}</span>`).join("");
    els.topicsViet.innerHTML = meta.vietnamese.topics.map((t) => `<span class="topic-chip">${t}</span>`).join("");
    els.topicsEng.innerHTML = meta.english.topics.map((t) => `<span class="topic-chip">${t}</span>`).join("");
  }

  function openRoundSelector(subject) {
    state.subject = subject;
    els.roundSelectionPill.textContent = `Lớp ${state.grade} • ${SUBJECT_NAMES[subject]}`;

    if (subject === "math") {
      els.roundTitleSorting.textContent = "Sắp Xếp Tăng Dần";
      els.roundDescSorting.textContent = "Sắp xếp các số và biểu thức theo thứ tự từ bé đến lớn (Violympic).";
      els.roundDescFill.textContent = "Tính toán và điền trực tiếp kết quả số vào ô trống.";
    } else if (subject === "english") {
      els.roundTitleSorting.textContent = "Sắp Xếp Câu (IOE)";
      els.roundDescSorting.textContent = "Sắp xếp các từ bị xáo trộn thành câu Tiếng Anh đúng ngữ pháp.";
      els.roundDescFill.textContent = "Điền chữ cái hoặc từ còn thiếu (có hỗ trợ nghe phát âm).";
    } else {
      els.roundTitleSorting.textContent = "Ghép Câu Hoàn Chỉnh";
      els.roundDescSorting.textContent = "Sắp xếp các từ ngữ thành câu văn hoặc tục ngữ đúng.";
      els.roundDescFill.textContent = "Điền vần, chữ cái chính tả hoặc từ còn thiếu vào chỗ trống.";
    }

    showView(els.viewRounds);
  }

  // Utilities
  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function formatTime(sec) {
    const m = String(Math.floor(sec / 60)).padStart(2, "0");
    const s = String(sec % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  function stopTimer() {
    if (state.game && state.game.timerId) {
      clearInterval(state.game.timerId);
      state.game.timerId = null;
    }
  }

  function updateHud() {
    const g = state.game;
    els.hudScore.textContent = g.score;
    els.hudHearts.textContent = "❤️".repeat(Math.max(0, g.hearts)) + "🤍".repeat(Math.max(0, 3 - g.hearts));
    const pct = g.totalSteps > 0 ? Math.round((g.completedSteps / g.totalSteps) * 100) : 0;
    els.progressFill.style.width = `${Math.min(100, pct)}%`;
  }

  // Start Game
  function startGame(mode) {
    stopTimer();
    state.mode = mode;

    const dataset = window.APP_DATA[state.subject][state.grade];
    const game = {
      mode,
      score: 0,
      hearts: 3,
      streak: 0,
      elapsed: 0,
      completedSteps: 0,
      totalSteps: 1,
      mistakes: [],
      timerId: null
    };
    state.game = game;

    els.hudTitle.textContent = `Lớp ${state.grade} • ${MODE_TITLES[mode]}`;
    els.hudTimer.textContent = "⏱️ 00:00";

    game.timerId = setInterval(() => {
      game.elapsed += 1;
      els.hudTimer.textContent = `⏱️ ${formatTime(game.elapsed)}`;
    }, 1000);

    showView(els.viewGame);

    const isFull = state.practiceMode === "full";
    const pickItems = (arr, examCount) => {
      const shuffled = shuffle(arr);
      return isFull ? shuffled : shuffled.slice(0, Math.min(examCount, shuffled.length));
    };

    if (mode === "matching") initMatching(pickItems(dataset.matching, 6));
    else if (mode === "sorting") initSorting(pickItems(dataset.sorting, 3));
    else if (mode === "fillblank") initFillBlank(pickItems(dataset.fillblank, 8));
    else if (mode === "quiz") initQuiz(pickItems(dataset.quiz, 8));
    else if (mode === "truefalse") initTrueFalse(pickItems(dataset.truefalse, 8));
  }

  // ==========================================
  // MODE 1: MATCHING (Cặp đôi hoàn hảo)
  // ==========================================
  function initMatching(pairs) {
    const g = state.game;
    g.totalSteps = pairs.length;
    g.selectedTile = null;
    g.locked = false;

    const tiles = [];
    pairs.forEach((p, idx) => {
      tiles.push({ id: `L-${idx}`, pairId: idx, text: p.left });
      tiles.push({ id: `R-${idx}`, pairId: idx, text: p.right });
    });
    g.tiles = shuffle(tiles);

    updateHud();
    renderMatching();
  }

  function renderMatching() {
    const g = state.game;
    els.arenaCard.innerHTML = `
      <div class="arena-instruction">
        <span>Chọn 2 thẻ có nội dung tương ứng để ghép thành cặp đúng!</span>
        <span>Còn lại: <strong>${g.totalSteps - g.completedSteps}</strong> cặp</span>
      </div>
      <div class="match-grid" id="matchGrid">
        ${g.tiles
          .map(
            (t, idx) => `
          <button class="match-tile ${t.matched ? "matched" : ""}" data-idx="${idx}" type="button">
            ${escapeHtml(t.text)}
          </button>`
          )
          .join("")}
      </div>
    `;

    const grid = document.getElementById("matchGrid");
    grid.addEventListener("click", (e) => {
      const btn = e.target.closest(".match-tile");
      if (!btn || g.locked) return;
      const idx = Number(btn.dataset.idx);
      const tile = g.tiles[idx];
      if (!tile || tile.matched) return;

      if (g.selectedIdx === idx) {
        btn.classList.remove("selected");
        g.selectedIdx = null;
        return;
      }

      sfxClick();
      if (state.subject === "english" && tile.id.startsWith("L-")) {
        speakEnglish(tile.text);
      }

      if (g.selectedIdx === null || g.selectedIdx === undefined) {
        g.selectedIdx = idx;
        btn.classList.add("selected");
        return;
      }

      const prevIdx = g.selectedIdx;
      const prevTile = g.tiles[prevIdx];
      const prevBtn = grid.querySelector(`[data-idx="${prevIdx}"]`);
      g.selectedIdx = null;

      if (prevTile.pairId === tile.pairId) {
        sfxCorrect();
        prevTile.matched = true;
        tile.matched = true;
        prevBtn.classList.remove("selected");
        prevBtn.classList.add("matched");
        btn.classList.add("matched");

        g.completedSteps += 1;
        g.streak += 1;
        if (g.streak > state.bestStreak) state.bestStreak = g.streak;
        g.score = Math.round((g.completedSteps / g.totalSteps) * 100);
        updateHud();

        if (g.completedSteps >= g.totalSteps) {
          setTimeout(finishGame, 420);
        }
      } else {
        sfxWrong();
        g.locked = true;
        g.streak = 0;
        g.hearts -= 1;
        prevBtn.classList.remove("selected");
        prevBtn.classList.add("wrong");
        btn.classList.add("wrong");
        g.mistakes.push({
          q: `Ghép cặp nhầm: "${prevTile.text}" với "${tile.text}"`,
          correct: "Hãy chú ý tìm đúng cặp tương ứng nhé!"
        });
        updateHud();

        setTimeout(() => {
          prevBtn.classList.remove("wrong");
          btn.classList.remove("wrong");
          g.locked = false;
          if (g.hearts <= 0) finishGame();
        }, 550);
      }
    });
  }

  // ==========================================
  // MODE 2: SORTING (Sắp xếp tăng dần / Ghép câu)
  // ==========================================
  function initSorting(rounds) {
    const g = state.game;
    g.rounds = rounds;
    g.totalSteps = rounds.length;
    g.currentIdx = 0;
    loadSortingRound();
  }

  function loadSortingRound() {
    const g = state.game;
    const round = g.rounds[g.currentIdx];
    g.pool = shuffle(round.items.map((item, i) => ({ ...item, uid: i })));
    g.picked = [];
    g.answered = false;
    updateHud();
    renderSortingRound();
  }

  function renderSortingRound() {
    const g = state.game;
    const round = g.rounds[g.currentIdx];

    els.arenaCard.innerHTML = `
      <div class="arena-instruction">
        <span>Bài ${g.currentIdx + 1}/${g.totalSteps}: ${escapeHtml(round.prompt)}</span>
      </div>

      <p style="font-weight:800; margin-bottom:8px; color:#0369a1;">Thứ tự em đã chọn (bấm vào thẻ để bỏ chọn):</p>
      <div class="sort-target" id="sortTarget">
        ${
          g.picked.length === 0
            ? '<span style="color:#64748b; font-weight:700;">Bấm các thẻ bên dưới theo đúng thứ tự...</span>'
            : g.picked
                .map(
                  (item, idx) =>
                    `<button class="sort-chip" data-action="unpick" data-pos="${idx}" type="button">${escapeHtml(item.label)}</button>`
                )
                .join("")
        }
      </div>

      <p style="font-weight:800; margin-bottom:8px; color:#475569;">Các thẻ có sẵn:</p>
      <div class="sort-pool" id="sortPool">
        ${g.pool
          .map((item) => {
            const isUsed = g.picked.some((p) => p.uid === item.uid);
            return `<button class="sort-chip ${isUsed ? "used" : ""}" data-action="pick" data-uid="${item.uid}" type="button">${escapeHtml(item.label)}</button>`;
          })
          .join("")}
      </div>

      <div style="display:flex; gap:12px; flex-wrap:wrap;">
        <button class="btn-primary" id="btnCheckSort" type="button" ${
          g.picked.length < g.pool.length || g.answered ? "disabled" : ""
        }>Kiểm tra đáp án</button>
        <button class="btn-secondary" id="btnResetSort" type="button">Làm lại thẻ</button>
      </div>
      <div id="sortFeedback"></div>
    `;

    document.getElementById("sortPool").addEventListener("click", (e) => {
      if (g.answered) return;
      const btn = e.target.closest("[data-action='pick']");
      if (!btn) return;
      const uid = Number(btn.dataset.uid);
      const item = g.pool.find((x) => x.uid === uid);
      if (item && !g.picked.some((p) => p.uid === uid)) {
        sfxClick();
        g.picked.push(item);
        renderSortingRound();
      }
    });

    document.getElementById("sortTarget").addEventListener("click", (e) => {
      if (g.answered) return;
      const btn = e.target.closest("[data-action='unpick']");
      if (!btn) return;
      const pos = Number(btn.dataset.pos);
      sfxClick();
      g.picked.splice(pos, 1);
      renderSortingRound();
    });

    document.getElementById("btnResetSort").addEventListener("click", () => {
      if (g.answered) return;
      g.picked = [];
      renderSortingRound();
    });

    document.getElementById("btnCheckSort").addEventListener("click", () => {
      if (g.answered || g.picked.length < g.pool.length) return;
      g.answered = true;

      const sortedExpected = round.items.slice().sort((a, b) => a.value - b.value);
      const isCorrect = g.picked.every((item, idx) => item.value === sortedExpected[idx].value);

      const fb = document.getElementById("sortFeedback");
      const expectedStr = sortedExpected.map((x) => x.label).join(state.subject === "math" ? " → " : " ");

      if (isCorrect) {
        sfxCorrect();
        g.score += Math.round(100 / g.totalSteps);
        g.streak += 1;
        if (g.streak > state.bestStreak) state.bestStreak = g.streak;
        fb.innerHTML = `
          <div class="feedback-banner ok">
            <span>🎉 Chính xác tuyệt đối! (${escapeHtml(expectedStr)})</span>
            <button class="btn-primary" id="btnNextSort" type="button">Tiếp tục →</button>
          </div>`;
      } else {
        sfxWrong();
        g.streak = 0;
        g.hearts -= 1;
        g.mistakes.push({ q: round.prompt, correct: expectedStr });
        fb.innerHTML = `
          <div class="feedback-banner err">
            <span>❌ Chưa đúng rồi! Thứ tự đúng là: <strong>${escapeHtml(expectedStr)}</strong></span>
            <button class="btn-primary" id="btnNextSort" type="button">Tiếp tục →</button>
          </div>`;
      }

      g.completedSteps += 1;
      updateHud();

      if (state.subject === "english") {
        speakEnglish(sortedExpected.map((x) => x.label).join(" "));
      }

      document.getElementById("btnNextSort").addEventListener("click", () => {
        if (g.hearts <= 0 || g.currentIdx + 1 >= g.totalSteps) {
          finishGame();
        } else {
          g.currentIdx += 1;
          loadSortingRound();
        }
      });
    });
  }

  // ==========================================
  // MODE 3: FILL IN THE BLANK (Vượt chướng ngại vật)
  // ==========================================
  function initFillBlank(questions) {
    const g = state.game;
    g.questions = shuffle(questions);
    g.totalSteps = g.questions.length;
    g.currentIdx = 0;
    updateHud();
    renderFillBlank();
  }

  function renderFillBlank() {
    const g = state.game;
    const item = g.questions[g.currentIdx];
    g.answered = false;

    els.arenaCard.innerHTML = `
      <div class="arena-instruction">
        <span>Chướng ngại vật ${g.currentIdx + 1}/${g.totalSteps}</span>
        ${g.streak >= 2 ? `<span style="color:#ea580c;">🔥 Chuỗi đúng: ${g.streak}</span>` : ""}
      </div>

      <div class="question-box">
        <span class="question-badge">Điền đáp án</span>
        <div class="question-text">${escapeHtml(item.q)}</div>
        ${
          item.speak
            ? `<button class="btn-speak" id="btnSpeak" type="button">🔊 Nghe phát âm</button>`
            : ""
        }
      </div>

      <form class="fill-form" id="fillForm">
        <input class="fill-input" id="fillInput" type="text" placeholder="Nhập câu trả lời của em..." autocomplete="off" />
        <button class="btn-primary" type="submit">Trả lời</button>
      </form>
      <div id="fillFeedback"></div>
    `;

    const input = document.getElementById("fillInput");
    input.focus();

    if (item.speak) {
      document.getElementById("btnSpeak").addEventListener("click", () => speakEnglish(item.speak));
    }

    document.getElementById("fillForm").addEventListener("submit", (e) => {
      e.preventDefault();
      if (g.answered) return;
      const raw = input.value.trim();
      if (!raw) return;

      g.answered = true;
      input.disabled = true;

      const normalized = raw.toLowerCase().replace(/\s+/g, " ");
      const accepted = item.accept.map((a) => a.toLowerCase().replace(/\s+/g, " "));
      const isCorrect = accepted.includes(normalized);

      const fb = document.getElementById("fillFeedback");
      if (isCorrect) {
        sfxCorrect();
        g.streak += 1;
        if (g.streak > state.bestStreak) state.bestStreak = g.streak;
        g.score += Math.round(100 / g.totalSteps);
        fb.innerHTML = `
          <div class="feedback-banner ok">
            <div>
              <strong>🎉 Chính xác!</strong> ${escapeHtml(item.explain)}
            </div>
            <button class="btn-primary" id="btnNextFill" type="button">Câu tiếp theo →</button>
          </div>`;
      } else {
        sfxWrong();
        g.streak = 0;
        g.hearts -= 1;
        g.mistakes.push({ q: item.q, correct: `${item.answer} (${item.explain})` });
        fb.innerHTML = `
          <div class="feedback-banner err">
            <div>
              <strong>❌ Chưa đúng!</strong> Đáp án: <strong>${escapeHtml(item.answer)}</strong>. ${escapeHtml(item.explain)}
            </div>
            <button class="btn-primary" id="btnNextFill" type="button">Tiếp tục →</button>
          </div>`;
      }

      g.completedSteps += 1;
      updateHud();

      document.getElementById("btnNextFill").addEventListener("click", () => {
        if (g.hearts <= 0 || g.currentIdx + 1 >= g.totalSteps) {
          finishGame();
        } else {
          g.currentIdx += 1;
          renderFillBlank();
        }
      });
    });
  }

  // ==========================================
  // MODE 4: QUIZ (Đỉnh núi trí tuệ)
  // ==========================================
  function initQuiz(questions) {
    const g = state.game;
    g.questions = shuffle(questions);
    g.totalSteps = g.questions.length;
    g.currentIdx = 0;
    updateHud();
    renderQuiz();
  }

  function renderQuiz() {
    const g = state.game;
    const item = g.questions[g.currentIdx];
    g.answered = false;
    const letters = ["A", "B", "C", "D"];

    els.arenaCard.innerHTML = `
      <div class="arena-instruction">
        <span>Câu hỏi ${g.currentIdx + 1}/${g.totalSteps}</span>
        ${g.streak >= 2 ? `<span style="color:#ea580c;">🔥 Combo x${g.streak}</span>` : ""}
      </div>

      <div class="question-box">
        <span class="question-badge">Trắc nghiệm 4 lựa chọn</span>
        <div class="question-text">${escapeHtml(item.q)}</div>
        ${
          item.speak
            ? `<button class="btn-speak" id="btnSpeakQuiz" type="button">🔊 Nghe phát âm</button>`
            : ""
        }
      </div>

      <div class="options-grid" id="optionsGrid">
        ${item.options
          .map(
            (opt, idx) => `
          <button class="option-btn" data-idx="${idx}" type="button">
            <span class="option-letter">${letters[idx]}</span>
            <span>${escapeHtml(opt)}</span>
          </button>`
          )
          .join("")}
      </div>
      <div id="quizFeedback"></div>
    `;

    if (item.speak) {
      document.getElementById("btnSpeakQuiz").addEventListener("click", () => speakEnglish(item.speak));
    }

    const grid = document.getElementById("optionsGrid");
    grid.addEventListener("click", (e) => {
      const btn = e.target.closest(".option-btn");
      if (!btn || g.answered) return;
      g.answered = true;

      const chosen = Number(btn.dataset.idx);
      const allBtns = grid.querySelectorAll(".option-btn");
      allBtns.forEach((b) => (b.disabled = true));

      const isCorrect = chosen === item.correct;
      allBtns[item.correct].classList.add("correct");
      if (!isCorrect) btn.classList.add("wrong");

      const fb = document.getElementById("quizFeedback");
      if (isCorrect) {
        sfxCorrect();
        g.streak += 1;
        if (g.streak > state.bestStreak) state.bestStreak = g.streak;
        g.score += Math.round(100 / g.totalSteps);
        fb.innerHTML = `
          <div class="feedback-banner ok">
            <div><strong>🎉 Tuyệt vời!</strong> ${escapeHtml(item.explain)}</div>
            <button class="btn-primary" id="btnNextQuiz" type="button">Tiếp tục →</button>
          </div>`;
      } else {
        sfxWrong();
        g.streak = 0;
        g.hearts -= 1;
        g.mistakes.push({
          q: item.q,
          correct: `${item.options[item.correct]} — ${item.explain}`
        });
        fb.innerHTML = `
          <div class="feedback-banner err">
            <div><strong>❌ Tiếc quá!</strong> ${escapeHtml(item.explain)}</div>
            <button class="btn-primary" id="btnNextQuiz" type="button">Tiếp tục →</button>
          </div>`;
      }

      g.completedSteps += 1;
      updateHud();

      document.getElementById("btnNextQuiz").addEventListener("click", () => {
        if (g.hearts <= 0 || g.currentIdx + 1 >= g.totalSteps) {
          finishGame();
        } else {
          g.currentIdx += 1;
          renderQuiz();
        }
      });
    });
  }

  // ==========================================
  // MODE 5: TRUE / FALSE (Đấu trường tốc độ)
  // ==========================================
  function initTrueFalse(questions) {
    const g = state.game;
    g.questions = shuffle(questions);
    g.totalSteps = g.questions.length;
    g.currentIdx = 0;
    updateHud();
    renderTrueFalse();
  }

  function renderTrueFalse() {
    const g = state.game;
    const item = g.questions[g.currentIdx];
    g.answered = false;

    els.arenaCard.innerHTML = `
      <div class="arena-instruction">
        <span>Phán đoán nhanh ${g.currentIdx + 1}/${g.totalSteps}</span>
        ${g.streak >= 2 ? `<span style="color:#ea580c;">🔥 Combo x${g.streak}</span>` : ""}
      </div>

      <div class="question-box">
        <span class="question-badge">Nhận định Đúng hay Sai?</span>
        <div class="question-text">${escapeHtml(item.q)}</div>
        ${
          item.speak
            ? `<button class="btn-speak" id="btnSpeakTF" type="button">🔊 Nghe phát âm</button>`
            : ""
        }
      </div>

      <div class="tf-grid" id="tfGrid">
        <button class="tf-btn tf-true" data-val="true" type="button">✅ ĐÚNG</button>
        <button class="tf-btn tf-false" data-val="false" type="button">❌ SAI</button>
      </div>
      <div id="tfFeedback"></div>
    `;

    if (item.speak) {
      document.getElementById("btnSpeakTF").addEventListener("click", () => speakEnglish(item.speak));
    }

    const grid = document.getElementById("tfGrid");
    grid.addEventListener("click", (e) => {
      const btn = e.target.closest(".tf-btn");
      if (!btn || g.answered) return;
      g.answered = true;

      const chosen = btn.dataset.val === "true";
      const allBtns = grid.querySelectorAll(".tf-btn");
      allBtns.forEach((b) => (b.disabled = true));

      const isCorrect = chosen === item.isTrue;
      const correctBtn = grid.querySelector(`[data-val="${item.isTrue}"]`);
      correctBtn.classList.add("correct");
      if (!isCorrect) btn.classList.add("wrong");

      const fb = document.getElementById("tfFeedback");
      if (isCorrect) {
        sfxCorrect();
        g.streak += 1;
        if (g.streak > state.bestStreak) state.bestStreak = g.streak;
        g.score += Math.round(100 / g.totalSteps);
        fb.innerHTML = `
          <div class="feedback-banner ok">
            <div><strong>🎉 Chuẩn xác!</strong> ${escapeHtml(item.explain)}</div>
            <button class="btn-primary" id="btnNextTF" type="button">Tiếp tục →</button>
          </div>`;
      } else {
        sfxWrong();
        g.streak = 0;
        g.hearts -= 1;
        g.mistakes.push({
          q: item.q,
          correct: `${item.isTrue ? "ĐÚNG" : "SAI"} — ${item.explain}`
        });
        fb.innerHTML = `
          <div class="feedback-banner err">
            <div><strong>❌ Chưa đúng!</strong> Đáp án là <strong>${item.isTrue ? "ĐÚNG" : "SAI"}</strong>. ${escapeHtml(item.explain)}</div>
            <button class="btn-primary" id="btnNextTF" type="button">Tiếp tục →</button>
          </div>`;
      }

      g.completedSteps += 1;
      updateHud();

      document.getElementById("btnNextTF").addEventListener("click", () => {
        if (g.hearts <= 0 || g.currentIdx + 1 >= g.totalSteps) {
          finishGame();
        } else {
          g.currentIdx += 1;
          renderTrueFalse();
        }
      });
    });
  }

  // Finish Game & Summary
  function finishGame() {
    stopTimer();
    const g = state.game;
    const finalScore = Math.min(100, g.score);

    let starsEarned = 0;
    let medal = "🥉";
    let title = "Cố gắng thêm nhé!";

    if (finalScore >= 90) {
      starsEarned = 3;
      medal = "🥇";
      title = "Xuất sắc! Huy chương Vàng!";
    } else if (finalScore >= 60) {
      starsEarned = 2;
      medal = "🥈";
      title = "Làm tốt lắm! Huy chương Bạc!";
    } else if (finalScore >= 20) {
      starsEarned = 1;
      medal = "🥉";
      title = "Hoàn thành vòng thi!";
    }

    state.totalStars += starsEarned;
    saveStats();
    updateHeaderStats();
    sfxWin();

    els.resultMedal.textContent = medal;
    els.resultTitle.textContent = title;
    els.resultSubtitle.textContent = `Lớp ${state.grade} • ${SUBJECT_NAMES[state.subject]} • ${MODE_TITLES[state.mode]}`;
    els.resScore.textContent = `${finalScore}/100`;
    els.resTime.textContent = formatTime(g.elapsed);
    els.resStars.textContent = `+${starsEarned} ⭐`;

    if (g.mistakes.length > 0) {
      els.resultReview.innerHTML =
        `<h3 style="margin-bottom:10px; font-size:1rem;">📝 Ôn lại các câu chưa đúng:</h3>` +
        g.mistakes
          .map(
            (m) => `
          <div class="review-item">
            <div><strong>Câu hỏi:</strong> ${escapeHtml(m.q)}</div>
            <div style="color:#15803d; margin-top:4px;"><strong>Đáp án đúng:</strong> ${escapeHtml(m.correct)}</div>
          </div>`
          )
          .join("");
    } else {
      els.resultReview.innerHTML = `
        <div class="feedback-banner ok" style="justify-content:center;">
          🌟 Không có lỗi sai nào! Em nắm kiến thức rất vững!
        </div>`;
    }

    showView(els.viewResult);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // Event Bindings
  els.gradeGrid.addEventListener("click", (e) => {
    const btn = e.target.closest(".grade-btn");
    if (!btn) return;
    sfxClick();
    state.grade = Number(btn.dataset.grade);
    els.gradeGrid.querySelectorAll(".grade-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    renderGradeTopics();
  });

  document.querySelectorAll(".btn-subject").forEach((btn) => {
    btn.addEventListener("click", () => {
      sfxClick();
      openRoundSelector(btn.dataset.subject);
    });
  });

  document.querySelectorAll(".btn-start-round").forEach((btn) => {
    btn.addEventListener("click", () => {
      sfxClick();
      startGame(btn.dataset.mode);
    });
  });

  if (els.practiceModeBar) {
    els.practiceModeBar.addEventListener("click", (e) => {
      const btn = e.target.closest(".pm-btn");
      if (!btn) return;
      sfxClick();
      state.practiceMode = btn.dataset.pmode;
      els.practiceModeBar.querySelectorAll(".pm-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
    });
  }

  els.btnHome.addEventListener("click", () => {
    stopTimer();
    showView(els.viewHome);
  });

  els.btnBackToHome.addEventListener("click", () => {
    sfxClick();
    showView(els.viewHome);
  });

  els.btnQuitGame.addEventListener("click", () => {
    stopTimer();
    showView(els.viewRounds);
  });

  els.btnReplay.addEventListener("click", () => {
    sfxClick();
    startGame(state.mode);
  });

  els.btnNextRound.addEventListener("click", () => {
    sfxClick();
    showView(els.viewRounds);
  });

  els.btnSound.addEventListener("click", () => {
    state.soundOn = !state.soundOn;
    saveStats();
    updateHeaderStats();
    if (state.soundOn) sfxClick();
  });

  // Init
  loadStats();
  updateHeaderStats();
  renderGradeTopics();
})();
