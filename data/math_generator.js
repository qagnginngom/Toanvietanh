(function () {
  "use strict";

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function pick(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  // Tạo phép cộng hoặc trừ KHÔNG NHỚ chuẩn Lớp 1 theo từng chặng (1..6)
  function makeExpr(stage) {
    if (stage === 1) {
      // Phạm vi 0..5
      if (Math.random() < 0.65) {
        const a = randInt(0, 5);
        const b = randInt(0, 5 - a);
        return { expr: `${a} + ${b}`, val: a + b, op: "+", a, b };
      }
      const a = randInt(1, 5);
      const b = randInt(0, a);
      return { expr: `${a} - ${b}`, val: a - b, op: "-", a, b };
    }

    if (stage === 2) {
      // Phép cộng phạm vi 10
      const a = randInt(1, 9);
      const b = randInt(1, 10 - a);
      return { expr: `${a} + ${b}`, val: a + b, op: "+", a, b };
    }

    if (stage === 3) {
      // Cộng trừ phạm vi 10
      if (Math.random() < 0.35) {
        const a = randInt(1, 9);
        const b = randInt(1, 10 - a);
        return { expr: `${a} + ${b}`, val: a + b, op: "+", a, b };
      }
      const a = randInt(2, 10);
      const b = randInt(0, a);
      return { expr: `${a} - ${b}`, val: a - b, op: "-", a, b };
    }

    if (stage === 4) {
      // Cộng trừ không nhớ phạm vi 20
      if (Math.random() < 0.5) {
        const u1 = randInt(0, 8);
        const u2 = randInt(1, 9 - u1);
        const a = 10 + u1;
        return { expr: `${a} + ${u2}`, val: a + u2, op: "+", a, b: u2 };
      }
      const u1 = randInt(1, 9);
      const u2 = randInt(1, u1);
      const a = 10 + u1;
      return { expr: `${a} - ${u2}`, val: a - u2, op: "-", a, b: u2 };
    }

    // Chặng 5 & 6: Cộng trừ không nhớ phạm vi 100
    if (Math.random() < 0.5) {
      const t1 = randInt(1, 7);
      const t2 = randInt(1, 9 - t1);
      const u1 = randInt(0, 8);
      const u2 = randInt(0, 9 - u1);
      const a = t1 * 10 + u1;
      const b = t2 * 10 + u2;
      return { expr: `${a} + ${b}`, val: a + b, op: "+", a, b };
    }
    const t1 = randInt(3, 9);
    const t2 = randInt(1, t1 - 1);
    const u1 = randInt(1, 9);
    const u2 = randInt(0, u1);
    const a = t1 * 10 + u1;
    const b = t2 * 10 + u2;
    return { expr: `${a} - ${b}`, val: a - b, op: "-", a, b };
  }

  function genMatching(stage) {
    const pairs = [];
    const usedRight = new Set();
    const usedLeft = new Set();
    let guard = 0;
    while (pairs.length < 6 && guard < 200) {
      guard++;
      const item = makeExpr(stage);
      const r = String(item.val);
      if (!usedRight.has(r) && !usedLeft.has(item.expr)) {
        usedRight.add(r);
        usedLeft.add(item.expr);
        pairs.push({ left: item.expr, right: r });
      }
    }
    return pairs;
  }

  function genSorting(stage) {
    const rounds = [];
    for (let r = 0; r < 3; r++) {
      const items = [];
      const usedVals = new Set();
      let guard = 0;
      while (items.length < 5 && guard < 200) {
        guard++;
        const ex = makeExpr(stage);
        if (!usedVals.has(ex.val)) {
          usedVals.add(ex.val);
          items.push({ label: ex.expr, value: ex.val });
        }
      }
      rounds.push({
        prompt: "⚡ Tự sinh: Sắp xếp các biểu thức theo giá trị TĂNG DẦN:",
        items
      });
    }
    return rounds;
  }

  function genFillBlank(stage) {
    const list = [];
    for (let i = 0; i < 8; i++) {
      const type = i % 4;
      if (type === 0) {
        // Tính trực tiếp
        const ex = makeExpr(stage);
        list.push({
          q: `⚡ Tính nhẩm: ${ex.expr} = ?`,
          answer: String(ex.val),
          accept: [String(ex.val)],
          explain: `${ex.expr} = ${ex.val}.`
        });
      } else if (type === 1) {
        // Tìm thành phần chưa biết: a + ... = c hoặc c - ... = b
        const ex = makeExpr(stage);
        if (ex.op === "+") {
          list.push({
            q: `⚡ Điền số thích hợp vào chỗ trống: ${ex.a} + ... = ${ex.val}`,
            answer: String(ex.b),
            accept: [String(ex.b)],
            explain: `${ex.a} + ${ex.b} = ${ex.val} nên số cần điền là ${ex.b}.`
          });
        } else {
          list.push({
            q: `⚡ Điền số thích hợp vào chỗ trống: ${ex.a} - ... = ${ex.val}`,
            answer: String(ex.b),
            accept: [String(ex.b)],
            explain: `${ex.a} - ${ex.b} = ${ex.val} nên số cần điền là ${ex.b}.`
          });
        }
      } else if (type === 2) {
        // Cân bằng hai vế
        const ex1 = makeExpr(stage);
        const part = randInt(0, ex1.val);
        const miss = ex1.val - part;
        list.push({
          q: `⚡ Cân bằng hai vế: ${ex1.expr} = ${part} + ...`,
          answer: String(miss),
          accept: [String(miss)],
          explain: `Vế trái ${ex1.expr} = ${ex1.val}. Vậy ${part} + ${miss} = ${ex1.val}.`
        });
      } else {
        // Quy luật dãy số hoặc liền trước/liền sau
        const maxNum = stage === 1 ? 4 : stage <= 3 ? 9 : stage === 4 ? 19 : 98;
        const n = randInt(1, maxNum);
        if (Math.random() < 0.5) {
          list.push({
            q: `⚡ Số liền sau của số ${n} là số nào?`,
            answer: String(n + 1),
            accept: [String(n + 1)],
            explain: `Số liền sau của ${n} là ${n} + 1 = ${n + 1}.`
          });
        } else {
          list.push({
            q: `⚡ Số liền trước của số ${n + 1} là số nào?`,
            answer: String(n),
            accept: [String(n)],
            explain: `Số liền trước của ${n + 1} là ${n + 1} - 1 = ${n}.`
          });
        }
      }
    }
    return list;
  }

  function genQuiz(stage) {
    const list = [];
    for (let i = 0; i < 8; i++) {
      const ex = makeExpr(stage);
      const ans = ex.val;
      const optsSet = new Set([ans]);
      while (optsSet.size < 4) {
        const delta = pick([-3, -2, -1, 1, 2, 3, 4, 10]);
        const cand = ans + delta;
        if (cand >= 0 && cand <= 100) optsSet.add(cand);
      }
      const options = Array.from(optsSet).sort(() => Math.random() - 0.5).map(String);
      const correct = options.indexOf(String(ans));
      list.push({
        q: `⚡ Kết quả của phép tính ${ex.expr} là bao nhiêu?`,
        options,
        correct,
        explain: `${ex.expr} = ${ans}.`
      });
    }
    return list;
  }

  function genTrueFalse(stage) {
    const list = [];
    for (let i = 0; i < 6; i++) {
      const ex = makeExpr(stage);
      const isTrue = i % 2 === 0;
      const shown = isTrue ? ex.val : Math.max(0, ex.val + pick([-2, -1, 1, 2]));
      const actualTrue = shown === ex.val;
      list.push({
        q: `⚡ ${ex.expr} = ${shown}`,
        isTrue: actualTrue,
        explain: `${ex.expr} = ${ex.val}.`
      });
    }
    return list;
  }

  window.APP_DATA.generateMathRound = function (stage, mode) {
    if (mode === "matching") return genMatching(stage);
    if (mode === "sorting") return genSorting(stage);
    if (mode === "fillblank") return genFillBlank(stage);
    if (mode === "quiz") return genQuiz(stage);
    if (mode === "truefalse") return genTrueFalse(stage);
    return [];
  };
})();
