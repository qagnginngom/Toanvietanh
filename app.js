(function () {
  "use strict";

  const SUBJECT_NAMES = {
    math: "Môn Toán (Violympic)",
    vietnamese: "Môn Tiếng Việt (Trạng Nguyên)",
    english: "Môn Tiếng Anh (IOE)",
    speaking: "Luyện Nói Tiếng Anh (Speaking)"
  };

  const MODE_TITLES = {
    matching: "Vòng 1: Cặp Đôi Hoàn Hảo",
    sorting: "Vòng 2: Sắp Xếp Thông Minh",
    fillblank: "Vòng 3: Vượt Chướng Ngại Vật",
    quiz: "Vòng 4: Đỉnh Núi Trí Tuệ",
    truefalse: "Vòng 5: Đấu Trường Tốc Độ",
    speaking: "Luyện Nói & Chấm Phát Âm"
  };

  const ROUND_ORDER = ["matching", "sorting", "fillblank", "quiz", "truefalse"];

  // App State (Chuyên sâu Lớp 1 - 6 Chặng)
  const state = {
    stage: 1,
    subject: "math",
    mode: "matching",
    practiceMode: "exam",
    soundOn: true,
    miniGameEnabled: true,
    totalStars: 0,
    bestStreak: 0,
    starAccumSec: 0,
    lastMiniType: "mole",
    miniBest: { catch: 0, mole: 0, flow: 0 },
    progress: {},
    history: [],
    game: null
  };

  // Safe localStorage helpers
  function loadStats() {
    try {
      const saved = JSON.parse(localStorage.getItem("dtth_stats_v1") || "{}");
      if (typeof saved.totalStars === "number") state.totalStars = saved.totalStars;
      if (typeof saved.bestStreak === "number") state.bestStreak = saved.bestStreak;
      if (typeof saved.soundOn === "boolean") state.soundOn = saved.soundOn;
      if (typeof saved.miniGameEnabled === "boolean") state.miniGameEnabled = saved.miniGameEnabled;
      if (typeof saved.starAccumSec === "number") state.starAccumSec = saved.starAccumSec;
      if (typeof saved.lastMiniType === "string") state.lastMiniType = saved.lastMiniType;
      if (saved.miniBest && typeof saved.miniBest === "object") {
        state.miniBest = { ...state.miniBest, ...saved.miniBest };
      }

      const prog = JSON.parse(localStorage.getItem("dtth_progress_v1") || "{}");
      if (prog && typeof prog === "object") state.progress = prog;

      const hist = JSON.parse(localStorage.getItem("dtth_history_v1") || "[]");
      if (Array.isArray(hist)) state.history = hist;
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
          soundOn: state.soundOn,
          miniGameEnabled: state.miniGameEnabled,
          starAccumSec: state.starAccumSec,
          lastMiniType: state.lastMiniType,
          miniBest: state.miniBest
        })
      );
      localStorage.setItem("dtth_progress_v1", JSON.stringify(state.progress));
      localStorage.setItem("dtth_history_v1", JSON.stringify(state.history.slice(0, 20)));
    } catch (_) {}
  }

  function getProgressKey(stage, subject, mode) {
    return `g1_s${stage}_${subject}_${mode}`;
  }

  function countCompletedRounds(stage, subject) {
    return ROUND_ORDER.filter((m) => {
      const rec = state.progress[getProgressKey(stage, subject, m)];
      return rec && rec.completed;
    }).length;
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
    viewMiniGame: document.getElementById("viewMiniGame"),
    btnToggleMiniGame: document.getElementById("btnToggleMiniGame"),
    totalStars: document.getElementById("totalStars"),
    bestStreak: document.getElementById("bestStreak"),
    btnSound: document.getElementById("btnSound"),
    btnHome: document.getElementById("btnHome"),
    stageGrid: document.getElementById("stageGrid"),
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
    practiceModeBar: document.getElementById("practiceModeBar"),
    progMath: document.getElementById("progMath"),
    progViet: document.getElementById("progViet"),
    progEng: document.getElementById("progEng"),
    progSpeak: document.getElementById("progSpeak"),
    topicsSpeak: document.getElementById("topicsSpeak"),
    roundProgressSummary: document.getElementById("roundProgressSummary"),
    historyList: document.getElementById("historyList"),
    btnResetProgress: document.getElementById("btnResetProgress")
  };

  function showView(viewEl) {
    [els.viewHome, els.viewRounds, els.viewGame, els.viewResult, els.viewMiniGame].forEach((v) => {
      if (v) v.classList.remove("active");
    });
    viewEl.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function updateHeaderStats() {
    els.totalStars.textContent = state.totalStars;
    els.bestStreak.textContent = state.bestStreak;
    els.btnSound.textContent = state.soundOn ? "🔊" : "🔇";
    if (els.btnToggleMiniGame) {
      els.btnToggleMiniGame.classList.toggle("on", state.miniGameEnabled);
      els.btnToggleMiniGame.classList.toggle("off", !state.miniGameEnabled);
      els.btnToggleMiniGame.textContent = state.miniGameEnabled ? "🎮 Game: BẬT" : "🎮 Game: TẮT";
    }
  }

  function renderGradeTopics() {
    const meta = window.APP_DATA.curriculumMeta[state.stage];
    const stageTitle = window.APP_DATA.stageNames[state.stage];
    els.selectedGradeLabel.textContent = `Đang chọn: ${stageTitle}`;

    els.descMath.textContent = meta.math.desc;
    els.descViet.textContent = meta.vietnamese.desc;
    els.descEng.textContent = meta.english.desc;

    els.topicsMath.innerHTML = meta.math.topics.map((t) => `<span class="topic-chip">${t}</span>`).join("");
    els.topicsViet.innerHTML = meta.vietnamese.topics.map((t) => `<span class="topic-chip">${t}</span>`).join("");
    els.topicsEng.innerHTML = meta.english.topics.map((t) => `<span class="topic-chip">${t}</span>`).join("");

    if (els.progMath) els.progMath.textContent = `Tiến độ: ${countCompletedRounds(state.stage, "math")}/5 vòng`;
    if (els.progViet) els.progViet.textContent = `Tiến độ: ${countCompletedRounds(state.stage, "vietnamese")}/5 vòng`;
    if (els.progEng) els.progEng.textContent = `Tiến độ: ${countCompletedRounds(state.stage, "english")}/5 vòng`;

    const speakRec = state.progress[getProgressKey(state.stage, "speaking", "speaking")];
    if (els.progSpeak) {
      els.progSpeak.textContent = speakRec && speakRec.completed
        ? `✅ Đã hoàn thành (${speakRec.bestScore}/100)`
        : "Tiến độ: 0/1 chặng";
    }
    if (els.topicsSpeak && window.APP_DATA.speaking && window.APP_DATA.speaking[state.stage]) {
      const sampleWords = window.APP_DATA.speaking[state.stage].slice(0, 4).map((s) => s.text);
      els.topicsSpeak.innerHTML = sampleWords.map((w) => `<span class="topic-chip">${escapeHtml(w)}</span>`).join("");
    }
  }

  function renderRoundCardsState() {
    const doneCount = countCompletedRounds(state.stage, state.subject);
    if (els.roundProgressSummary) {
      els.roundProgressSummary.textContent =
        doneCount === 5
          ? "🏆 Xuất sắc! Bé đã qua cả 5/5 vòng của chặng này!"
          : `Tiến độ chặng ${state.stage}: ${doneCount}/5 vòng đã hoàn thành`;
    }

    let foundNext = false;
    ROUND_ORDER.forEach((mode, idx) => {
      const card = document.querySelector(`.round-card[data-mode="${mode}"]`);
      if (!card) return;
      const btn = card.querySelector(".btn-start-round");
      const existingBadge = card.querySelector(".round-status-badge");
      if (existingBadge) existingBadge.remove();

      card.classList.remove("completed", "next-up");
      const rec = state.progress[getProgressKey(state.stage, state.subject, mode)];

      const badge = document.createElement("div");
      badge.className = "round-status-badge";

      if (rec && rec.completed) {
        card.classList.add("completed");
        badge.classList.add("done");
        badge.textContent = `✅ Đã hoàn thành • Cao nhất: ${rec.bestScore}/100`;
        card.insertBefore(badge, card.querySelector("h3"));
        if (btn) btn.textContent = `🔄 Ôn lại Vòng ${idx + 1}`;
      } else if (!foundNext) {
        foundNext = true;
        card.classList.add("next-up");
        badge.classList.add("next");
        badge.textContent = "👉 Vòng tiếp theo";
        card.insertBefore(badge, card.querySelector("h3"));
        if (btn) btn.textContent = `Bắt đầu Vòng ${idx + 1}`;
      } else {
        if (btn) btn.textContent = `Bắt đầu Vòng ${idx + 1}`;
      }
    });

    renderHistory();
  }

  function renderHistory() {
    if (!els.historyList) return;
    const list = state.history.filter(
      (h) => h.stage === state.stage && h.subject === state.subject
    );
    if (list.length === 0) {
      els.historyList.innerHTML =
        '<p style="color:#64748b; font-weight:700;">Chưa có lịch sử thi cho môn này. Hãy bắt đầu Vòng 1 nhé!</p>';
      return;
    }
    els.historyList.innerHTML = list
      .slice(0, 8)
      .map(
        (h) => `
      <div class="history-row">
        <div>
          <strong>${escapeHtml(MODE_TITLES[h.mode] || h.mode)}</strong>
          <span style="color:#64748b; margin-left:8px; font-size:0.84rem;">${escapeHtml(h.date)}</span>
        </div>
        <div>
          <strong>${h.score}/100</strong> • ⏱️ ${escapeHtml(h.time)} • ${"⭐".repeat(Math.max(1, h.stars || 0))}
        </div>
      </div>`
      )
      .join("");
  }

  function openRoundSelector(subject) {
    state.subject = subject;
    if (subject === "speaking") {
      startSpeaking();
      return;
    }
    els.roundSelectionPill.textContent = `Chặng ${state.stage} • ${SUBJECT_NAMES[subject]}`;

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

    renderRoundCardsState();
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

  let autoJumpTimerId = null;
  let persistentMicStream = null;
  function releaseMicStream() {
    if (persistentMicStream) {
      persistentMicStream.getTracks().forEach((t) => t.stop());
      persistentMicStream = null;
    }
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

    const dataset = window.APP_DATA[state.subject][state.stage];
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

    els.hudTitle.textContent = `Chặng ${state.stage} • ${MODE_TITLES[mode]}`;
    els.hudTimer.textContent = "⏱️ 00:00";

    game.timerId = setInterval(() => {
      game.elapsed += 1;
      els.hudTimer.textContent = `⏱️ ${formatTime(game.elapsed)}`;
    }, 1000);

    showView(els.viewGame);

    // Nếu là môn Toán và bé đã qua vòng này rồi -> dùng bộ tự sinh đề mới không giới hạn!
    const prevRec = state.progress[getProgressKey(state.stage, state.subject, mode)];
    const useAutoGen =
      state.subject === "math" &&
      prevRec &&
      prevRec.completed &&
      typeof window.APP_DATA.generateMathRound === "function";

    if (useAutoGen) {
      els.hudTitle.innerHTML = `Chặng ${state.stage} • ${MODE_TITLES[mode]} <span class="auto-gen-badge">⚡ Đề tự sinh mới</span>`;
      const genData = window.APP_DATA.generateMathRound(state.stage, mode);
      if (mode === "matching") initMatching(genData);
      else if (mode === "sorting") initSorting(genData);
      else if (mode === "fillblank") initFillBlank(genData);
      else if (mode === "quiz") initQuiz(genData);
      else if (mode === "truefalse") initTrueFalse(genData);
      return;
    }

    const isFull = state.practiceMode === "full";
    const pickItems = (arr, examCount) => {
      const shuffled = shuffle(arr);
      return isFull ? shuffled : shuffled.slice(0, Math.min(examCount, shuffled.length));
    };

    if (mode === "matching") initMatching(pickItems(dataset.matching, 6));
    else if (mode === "sorting") initSorting(pickItems(dataset.sorting, 2));
    else if (mode === "fillblank") initFillBlank(pickItems(dataset.fillblank, 8));
    else if (mode === "quiz") initQuiz(pickItems(dataset.quiz, 8));
    else if (mode === "truefalse") initTrueFalse(pickItems(dataset.truefalse, 6));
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

  // ==========================================
  // MODE 6: SPEAKING (Luyện nói & Chấm phát âm)
  // ==========================================
  function normalizeSpeech(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/[^\w\s']/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function evaluateSpeech(targetItem, spokenAlternatives) {
    const targetNorm = normalizeSpeech(targetItem.text);
    const targetWords = targetNorm.split(" ").filter(Boolean);

    let bestScore = 0;
    let bestSpoken = spokenAlternatives[0] || "";

    for (const alt of spokenAlternatives) {
      const spokenNorm = normalizeSpeech(alt);
      if (!spokenNorm) continue;

      if (spokenNorm === targetNorm) {
        return { passed: true, score: 100, spoken: alt };
      }

      if (Array.isArray(targetItem.acceptWords)) {
        const matchedPrefix = targetItem.acceptWords.some((prefix) =>
          spokenNorm.includes(normalizeSpeech(prefix))
        );
        if (matchedPrefix) return { passed: true, score: 90, spoken: alt };
      }

      const spokenWords = spokenNorm.split(" ");
      let matchCount = 0;
      targetWords.forEach((tw) => {
        if (spokenWords.includes(tw)) matchCount++;
      });

      const wordRatio = targetWords.length > 0 ? matchCount / targetWords.length : 0;
      const pct = Math.round(wordRatio * 100);
      if (pct > bestScore) {
        bestScore = pct;
        bestSpoken = alt;
      }
    }

    return {
      passed: bestScore >= 70,
      score: bestScore,
      spoken: bestSpoken
    };
  }

  function startSpeaking() {
    stopTimer();
    state.mode = "speaking";
    const list = (window.APP_DATA.speaking && window.APP_DATA.speaking[state.stage]) || [];
    const game = {
      mode: "speaking",
      items: list.slice(),
      currentIdx: 0,
      score: 0,
      hearts: 3,
      streak: 0,
      elapsed: 0,
      completedSteps: 0,
      totalSteps: list.length,
      mistakes: [],
      passedCurrent: false,
      lastAudioUrl: null,
      timerId: null
    };
    state.game = game;

    els.hudTitle.textContent = `Chặng ${state.stage} • 🎤 Luyện Nói Tiếng Anh`;
    els.hudTimer.textContent = "⏱️ 00:00";
    game.timerId = setInterval(() => {
      game.elapsed += 1;
      els.hudTimer.textContent = `⏱️ ${formatTime(game.elapsed)}`;
    }, 1000);

    updateHud();
    showView(els.viewGame);
    renderSpeaking();
  }

  function renderSpeaking() {
    const g = state.game;
    const item = g.items[g.currentIdx];
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;

    els.arenaCard.innerHTML = `
      <div class="arena-instruction">
        <span>Bài nói ${g.currentIdx + 1}/${g.totalSteps} (Từ cơ bản đến nâng cao)</span>
        <span>${g.passedCurrent ? "✅ Đã đạt bài này!" : "🎤 Đọc đạt ≥ 70% để qua từ tiếp"}</span>
      </div>

      <div class="speak-box">
        <span class="speak-level-tag">${escapeHtml(item.level || "Luyện nói")}</span>
        <div class="speak-word">${escapeHtml(item.text)}</div>
        <div class="speak-meaning">Nghĩa: ${escapeHtml(item.meaning)}</div>

        <div class="speak-controls">
          <button class="btn-secondary" id="btnListenSample" type="button">🔊 Nghe mẫu</button>
          <button class="btn-secondary" id="btnListenSlow" type="button">🐢 Đọc chậm</button>
          <button class="btn-mic" id="btnRecordMic" type="button">🎤 Bấm để nói</button>
        </div>

        <div id="speakPlaybackWrap" style="margin-top:12px; display:${g.lastAudioUrl ? "block" : "none"};">
          <button class="btn-speak" id="btnPlayMyVoice" type="button">▶️ Nghe lại giọng của bé</button>
        </div>

        <div class="speak-transcript" id="speakStatus">
          ${
            SpeechRec
              ? "Nhấn <strong>🔊 Nghe mẫu</strong> rồi nhấn <strong>🎤 Bấm để nói</strong> để ghi âm."
              : "⚠️ Trình duyệt này không hỗ trợ chấm phát âm tự động. Bạn hãy dùng Chrome/Edge/Safari, hoặc bấm 'Qua từ tiếp' bên dưới."
          }
        </div>
      </div>

      <div id="speakFeedback"></div>

      <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:12px; margin-top:14px;">
        <button class="btn-secondary" id="btnSkipSpeak" type="button">Bỏ qua / Qua từ khác</button>
        <button class="btn-primary" id="btnNextSpeak" type="button" ${g.passedCurrent ? "" : "disabled"}>
          ${g.currentIdx + 1 >= g.totalSteps ? "Hoàn thành bài nói 🏆" : "Đạt rồi! Qua từ tiếp →"}
        </button>
      </div>
    `;

    document.getElementById("btnListenSample").addEventListener("click", () => speakEnglish(item.text));
    document.getElementById("btnListenSlow").addEventListener("click", () => {
      if (!("speechSynthesis" in window)) return;
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(item.text);
      u.lang = "en-US";
      u.rate = 0.62;
      window.speechSynthesis.speak(u);
    });

    if (g.lastAudioUrl) {
      const playBtn = document.getElementById("btnPlayMyVoice");
      if (playBtn) {
        playBtn.addEventListener("click", () => {
          new Audio(g.lastAudioUrl).play().catch(() => {});
        });
      }
    }

    const btnMic = document.getElementById("btnRecordMic");
    const statusBox = document.getElementById("speakStatus");
    const fbBox = document.getElementById("speakFeedback");
    const btnNext = document.getElementById("btnNextSpeak");

    btnMic.addEventListener("click", async () => {
      if (!SpeechRec) {
        statusBox.innerHTML = "❌ Trình duyệt không hỗ trợ nhận diện giọng nói. Hãy mở bằng <strong>Google Chrome</strong> hoặc <strong>Safari</strong>.";
        return;
      }

      // Ghi âm lại giọng bé (MediaRecorder) dùng chung 1 luồng mic để không bị hỏi quyền lại
      let mediaRecorder = null;
      let audioChunks = [];
      try {
        if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
          const hasLiveTrack =
            persistentMicStream &&
            persistentMicStream.getTracks().some((t) => t.readyState === "live");
          if (!hasLiveTrack) {
            persistentMicStream = await navigator.mediaDevices.getUserMedia({ audio: true });
          }
          mediaRecorder = new MediaRecorder(persistentMicStream);
          mediaRecorder.ondataavailable = (ev) => {
            if (ev.data.size > 0) audioChunks.push(ev.data);
          };
          mediaRecorder.onstop = () => {
            if (audioChunks.length > 0) {
              const blob = new Blob(audioChunks, { type: "audio/webm" });
              g.lastAudioUrl = URL.createObjectURL(blob);
              const wrap = document.getElementById("speakPlaybackWrap");
              if (wrap) {
                wrap.style.display = "block";
                const pb = document.getElementById("btnPlayMyVoice");
                if (pb) pb.onclick = () => new Audio(g.lastAudioUrl).play().catch(() => {});
              }
            }
          };
          mediaRecorder.start();
        }
      } catch (_) {}

      const rec = new SpeechRec();
      rec.lang = "en-US";
      rec.interimResults = false;
      rec.maxAlternatives = 3;

      btnMic.classList.add("recording");
      btnMic.textContent = "🎙️ Đang nghe bé nói...";
      btnMic.disabled = true;
      statusBox.textContent = "Hãy đọc to và rõ ràng từ/câu Tiếng Anh ở trên nhé!";

      rec.onresult = (event) => {
        const alts = [];
        for (let i = 0; i < event.results[0].length; i++) {
          alts.push(event.results[0][i].transcript);
        }
        const res = evaluateSpeech(item, alts);
        statusBox.innerHTML = `Bé vừa đọc: <strong>"${escapeHtml(res.spoken)}"</strong> (Độ chính xác: <strong>${res.score}%</strong>)`;

        if (res.passed) {
          sfxCorrect();
          if (!g.passedCurrent) {
            g.passedCurrent = true;
            g.completedSteps += 1;
            g.score += Math.round(100 / g.totalSteps);
            g.streak += 1;
            if (g.streak > state.bestStreak) state.bestStreak = g.streak;
            updateHud();
          }
          btnNext.disabled = false;
          fbBox.innerHTML = `
            <div class="feedback-banner ok">
              <span>🎉 Tuyệt vời! Bé phát âm đạt yêu cầu rồi! Bấm nút màu xanh để qua từ tiếp theo.</span>
            </div>`;
        } else {
          sfxWrong();
          g.streak = 0;
          fbBox.innerHTML = `
            <div class="feedback-banner err">
              <span>💡 Chưa đạt (cần ≥ 70%). Bé bấm <strong>🔊 Nghe mẫu</strong> rồi đọc lại nhé!</span>
            </div>`;
        }
      };

      rec.onerror = (err) => {
        statusBox.innerHTML = `⚠️ Không nghe rõ (${escapeHtml(err.error)}). Bé kiểm tra micro và thử bấm nói lại nhé!`;
      };

      rec.onend = () => {
        btnMic.classList.remove("recording");
        btnMic.textContent = "🎤 Bấm để nói lại";
        btnMic.disabled = false;
        if (mediaRecorder && mediaRecorder.state === "recording") {
          try { mediaRecorder.stop(); } catch (_) {}
        }
      };

      rec.start();
    });

    const goNext = (skipped) => {
      if (skipped && !g.passedCurrent) {
        g.mistakes.push({ q: `Từ chưa nói đạt: "${item.text}"`, correct: item.meaning });
        g.completedSteps += 1;
        updateHud();
      }
      if (g.currentIdx + 1 >= g.totalSteps) {
        finishGame();
      } else {
        g.currentIdx += 1;
        g.passedCurrent = false;
        g.lastAudioUrl = null;
        renderSpeaking();
      }
    };

    btnNext.addEventListener("click", () => {
      if (!g.passedCurrent) return;
      sfxClick();
      goNext(false);
    });

    document.getElementById("btnSkipSpeak").addEventListener("click", () => {
      sfxClick();
      goNext(true);
    });
  }

  // Finish Game & Summary
  function finishGame() {
    stopTimer();
    releaseMicStream();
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

    const speedBonus = finalScore >= 80 && g.elapsed < 240 ? 1 : 0;
    const totalEarned = starsEarned + speedBonus;
    state.totalStars += totalEarned;
    if (totalEarned > 0) {
      state.starAccumSec += g.elapsed;
    }

    // Save per-round progress (completed when score >= 60)
    const pKey = getProgressKey(state.stage, state.subject, state.mode);
    const prevRec = state.progress[pKey] || { completed: false, bestScore: 0, stars: 0 };
    const passed = finalScore >= 60;
    state.progress[pKey] = {
      completed: prevRec.completed || passed,
      bestScore: Math.max(prevRec.bestScore, finalScore),
      stars: Math.max(prevRec.stars, starsEarned),
      lastPlayed: new Date().toLocaleDateString("vi-VN")
    };

    const now = new Date();
    const dateStr = `${now.toLocaleDateString("vi-VN")} ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    state.history.unshift({
      date: dateStr,
      stage: state.stage,
      subject: state.subject,
      mode: state.mode,
      score: finalScore,
      time: formatTime(g.elapsed),
      stars: starsEarned
    });
    if (state.history.length > 20) state.history.length = 20;

    saveStats();
    updateHeaderStats();
    renderGradeTopics();
    sfxWin();

    if (typeof reportHistoryToSheet === "function") {
      reportHistoryToSheet({
        stage: state.stage,
        subject: SUBJECT_NAMES[state.subject] || state.subject,
        mode: MODE_TITLES[state.mode] || state.mode,
        score: finalScore,
        elapsedText: formatTime(g.elapsed)
      });
    }

    els.resultMedal.textContent = medal;
    els.resultTitle.textContent = title;
    els.resultSubtitle.textContent = `Chặng ${state.stage} • ${SUBJECT_NAMES[state.subject]} • ${MODE_TITLES[state.mode]}`;
    els.resScore.textContent = `${finalScore}/100`;
    els.resTime.textContent = formatTime(g.elapsed);
    els.resStars.textContent = speedBonus
      ? `+${totalEarned} ⭐ (gồm +1⚡)`
      : `+${totalEarned} ⭐`;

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

    // Tự động nhảy sang Game Thưởng 10–15s khi đủ 8 sao & chức năng đang BẬT
    if (state.miniGameEnabled && state.totalStars >= 8 && window.MINI_GAMES) {
      let rewardDur = 10;
      let speedNote = "⏱️ Trên 9 phút → Thưởng 10 giây chơi!";
      if (state.starAccumSec <= 420) {
        rewardDur = 15;
        speedNote = "⚡ Dưới 7 phút → Thưởng 15 giây (Nối Điểm Màu)!";
      } else if (state.starAccumSec <= 540) {
        rewardDur = 13;
        speedNote = "🌟 Từ 7–9 phút → Thưởng 13 giây chơi!";
      }

      state.totalStars -= 8;
      state.starAccumSec = 0;
      let nextGame;
      if (rewardDur === 15) {
        nextGame = "flow";
      } else {
        nextGame = state.lastMiniType === "catch" ? "mole" : "catch";
        state.lastMiniType = nextGame;
      }
      saveStats();
      updateHeaderStats();

      const autoNote = document.createElement("div");
      autoNote.className = "feedback-banner ok";
      autoNote.style.marginTop = "12px";
      autoNote.style.justifyContent = "center";
      autoNote.innerHTML = `🎮 Đủ 8 ⭐ rồi! Tự động mở Game Thưởng (${rewardDur}s) ngay sau 2 giây...`;
      els.resultReview.prepend(autoNote);

      autoJumpTimerId = setTimeout(() => {
        autoJumpTimerId = null;
        launchAutoMiniGame(nextGame, rewardDur, speedNote);
      }, 1800);
    }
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
  if (els.stageGrid) {
    els.stageGrid.addEventListener("click", (e) => {
      const btn = e.target.closest(".grade-btn");
      if (!btn) return;
      sfxClick();
      state.stage = Number(btn.dataset.stage);
      els.stageGrid.querySelectorAll(".grade-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderGradeTopics();
    });
  }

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
    clearAutoJump();
    stopTimer();
    releaseMicStream();
    if (window.MINI_GAMES) window.MINI_GAMES.stopActiveMiniGame();
    renderGradeTopics();
    showView(els.viewHome);
  });

  els.btnBackToHome.addEventListener("click", () => {
    sfxClick();
    renderGradeTopics();
    showView(els.viewHome);
  });

  els.btnQuitGame.addEventListener("click", () => {
    stopTimer();
    releaseMicStream();
    if (state.subject === "speaking") {
      renderGradeTopics();
      showView(els.viewHome);
      return;
    }
    renderRoundCardsState();
    showView(els.viewRounds);
  });

  els.btnReplay.addEventListener("click", () => {
    clearAutoJump();
    sfxClick();
    if (state.subject === "speaking") {
      startSpeaking();
    } else {
      startGame(state.mode);
    }
  });

  els.btnNextRound.addEventListener("click", () => {
    clearAutoJump();
    sfxClick();
    if (state.subject === "speaking") {
      renderGradeTopics();
      showView(els.viewHome);
      return;
    }
    renderRoundCardsState();
    showView(els.viewRounds);
  });

  if (els.btnResetProgress) {
    els.btnResetProgress.addEventListener("click", () => {
      sfxClick();
      ROUND_ORDER.forEach((m) => {
        delete state.progress[getProgressKey(state.stage, state.subject, m)];
      });
      state.history = state.history.filter(
        (h) => !(h.stage === state.stage && h.subject === state.subject)
      );
      saveStats();
      renderGradeTopics();
      renderRoundCardsState();
    });
  }

  els.btnSound.addEventListener("click", () => {
    state.soundOn = !state.soundOn;
    saveStats();
    updateHeaderStats();
    if (state.soundOn) sfxClick();
  });

  // PWA Install App & Service Worker
  const btnInstallApp = document.getElementById("btnInstallApp");
  const installModal = document.getElementById("installModal");
  const btnCloseInstallModal = document.getElementById("btnCloseInstallModal");
  let deferredPrompt = null;

  const isStandalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;
  if (isStandalone && btnInstallApp) {
    btnInstallApp.style.display = "none";
  }

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
    if (btnInstallApp) btnInstallApp.style.display = "inline-flex";
  });

  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    if (btnInstallApp) btnInstallApp.style.display = "none";
  });

  if (btnInstallApp) {
    btnInstallApp.addEventListener("click", async () => {
      sfxClick();
      if (deferredPrompt) {
        deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        if (choice && choice.outcome === "accepted") {
          btnInstallApp.style.display = "none";
        }
        deferredPrompt = null;
      } else if (installModal) {
        installModal.hidden = false;
      }
    });
  }

  if (btnCloseInstallModal && installModal) {
    btnCloseInstallModal.addEventListener("click", () => {
      sfxClick();
      installModal.hidden = true;
    });
    installModal.addEventListener("click", (e) => {
      if (e.target === installModal) installModal.hidden = true;
    });
  }

  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }

  // Auto Mini-Game Reward (15-20s) + Toggle ON/OFF
  const miniBonusBanner = document.getElementById("miniBonusBanner");
  const miniGameArena = document.getElementById("miniGameArena");
  const btnBackFromMini = document.getElementById("btnBackFromMini");

  function clearAutoJump() {
    if (autoJumpTimerId) {
      clearTimeout(autoJumpTimerId);
      autoJumpTimerId = null;
    }
  }

  function returnFromMiniGame() {
    renderGradeTopics();
    if (state.subject === "speaking") {
      showView(els.viewHome);
    } else {
      renderRoundCardsState();
      showView(els.viewRounds);
    }
  }

  function launchAutoMiniGame(gameType, durationSec, bannerText) {
    if (!window.MINI_GAMES || !miniGameArena) return;
    if (miniBonusBanner) miniBonusBanner.textContent = bannerText;
    showView(els.viewMiniGame);

    const hooks = {
      duration: durationSec,
      sfxCorrect,
      sfxWrong,
      sfxWin,
      onFinish: (key, sc) => {
        state.miniBest[key] = Math.max(state.miniBest[key] || 0, sc);
        saveStats();
        return state.miniBest[key];
      },
      onBackHome: returnFromMiniGame
    };

    if (gameType === "catch") {
      window.MINI_GAMES.startCatchStars(miniGameArena, hooks);
    } else if (gameType === "flow") {
      window.MINI_GAMES.startFlowConnect(miniGameArena, hooks);
    } else {
      window.MINI_GAMES.startWhackAMole(miniGameArena, hooks);
    }
  }

  if (els.btnToggleMiniGame) {
    els.btnToggleMiniGame.addEventListener("click", () => {
      sfxClick();
      state.miniGameEnabled = !state.miniGameEnabled;
      saveStats();
      updateHeaderStats();
    });
  }

  if (btnBackFromMini) {
    btnBackFromMini.addEventListener("click", () => {
      sfxClick();
      if (window.MINI_GAMES) window.MINI_GAMES.stopActiveMiniGame();
      returnFromMiniGame();
    });
  }

  // ==========================================
  // GOOGLE SHEETS TRACKER (Nhịp tim 30s + Lịch sử + Thiết bị + IP)
  // Dán link Web App Google Apps Script vào dấu ngoặc kép bên dưới:
  // ==========================================
  const TRACKER_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzcNO9VmHymCXaFmKmY7_4aTR8t9rKsZMfXQI7Xi9blogY5IyHIW-paYIZTgcNLdVcBMw/exec";

  function getDeviceId() {
    try {
      let id = localStorage.getItem("dtth_device_id");
      if (!id) {
        id = "DEV-" + Math.random().toString(36).slice(2, 8).toUpperCase();
        localStorage.setItem("dtth_device_id", id);
      }
      return id;
    } catch (_) {
      return "DEV-TEMP";
    }
  }

  function detectDeviceName() {
    const ua = navigator.userAgent || "";
    if (/iPhone/i.test(ua)) return "iPhone (Safari/Web)";
    if (/iPad/i.test(ua)) return "iPad";
    if (/Android/i.test(ua)) return "Điện thoại Android";
    if (/Windows/i.test(ua)) return "Máy tính Windows";
    if (/Mac/i.test(ua)) return "Máy tính Mac";
    return "Trình duyệt Web";
  }

  let cachedPublicIp = "Đang lấy...";
  if (TRACKER_SCRIPT_URL) {
    fetch("https://api.ipify.org?format=json")
      .then((r) => r.json())
      .then((d) => {
        if (d && d.ip) cachedPublicIp = d.ip;
      })
      .catch(() => {
        cachedPublicIp = "Không rõ / Offline";
      });
  }

  function postToTracker(payload) {
    if (!TRACKER_SCRIPT_URL) return;
    try {
      fetch(TRACKER_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload)
      }).catch(() => {});
    } catch (_) {}
  }

  function sendHeartbeat() {
    if (!TRACKER_SCRIPT_URL) return;
    const curActivity = state.game
      ? `Đang làm Chặng ${state.stage} (${SUBJECT_NAMES[state.subject]})`
      : `Đang ở Trang chủ (Chặng ${state.stage})`;
    postToTracker({
      action: "heartbeat",
      deviceId: getDeviceId(),
      userName: "Bé Lớp 1",
      device: detectDeviceName(),
      ip: cachedPublicIp,
      activity: curActivity
    });
  }

  function reportHistoryToSheet(info) {
    if (!TRACKER_SCRIPT_URL) return;
    postToTracker({
      action: "history",
      deviceId: getDeviceId(),
      userName: "Bé Lớp 1",
      device: detectDeviceName(),
      ip: cachedPublicIp,
      stage: info.stage,
      subject: info.subject,
      mode: info.mode,
      score: info.score,
      elapsedText: info.elapsedText
    });
  }

  if (TRACKER_SCRIPT_URL) {
    setTimeout(sendHeartbeat, 1500);
    setInterval(sendHeartbeat, 30000);
  }

  // Init
  loadStats();
  updateHeaderStats();
  renderGradeTopics();
})();
