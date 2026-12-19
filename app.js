// MIND games: home page, quiz/story player and stats page. (Points, ranks and locks are switched off for now; the code is kept for later.)
(function () {
  const STORE_KEY = "mindgames_v1";

  // Ranks are based on your CURRENT points, so losing points can drop your rank.
  // A rank unlocks the games of the tier with the same number.
  const RANKS = [
    { name: "Rookie", min: 0, icon: "🌱" },
    { name: "Thinker", min: 50, icon: "💡" },
    { name: "Strategist", min: 100, icon: "♟️" },
    { name: "Mastermind", min: 200, icon: "🧠" },
    { name: "Elite", min: 400, icon: "🏆" },
    { name: "Legend", min: 800, icon: "👑" }
  ];
  const POINTS_SHARE = 0.5;     // 50% of your score becomes points
  const STREAK_BONUS_EVERY = 5; // +1 point for every 5 right answers in a row

  // ---------- storage ----------
  function load() {
    let d;
    try { d = JSON.parse(localStorage.getItem(STORE_KEY)); } catch (e) { d = null; }
    d = d || {};
    d.plays = d.plays || [];
    d.best = d.best || {};
    d.earned = d.earned || {};   // quizId -> date points were last earned
    d.points = typeof d.points === "number" ? d.points : 0;
    return d;
  }
  function save(data) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(data)); } catch (e) { /* storage blocked */ }
  }

  // ---------- helpers ----------
  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) for (const k in attrs) {
      if (k === "class") node.className = attrs[k];
      else if (k === "text") node.textContent = attrs[k];
      else node.setAttribute(k, attrs[k]);
    }
    (children || []).forEach(c => { if (c !== "" && c != null) node.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return node;
  }
  function seeded(seed) {
    return function () {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    };
  }
  function shuffle(arr, rnd) {
    rnd = rnd || Math.random;
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }
  function round1(n) { return Math.round(n * 10) / 10; }
  function fmt(n) { return String(round1(n)); }
  function todayKey() {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function rankFor(points) {
    let r = 0;
    RANKS.forEach((x, i) => { if (points >= x.min) r = i; });
    return r;
  }
  function tierOf(quiz) { return quiz.tier || 1; }
  function isUnlocked() { return true; }
  function questionCount(quiz) {
    if (quiz.type === "story") return quiz.scored;
    if (quiz.type === "gauntlet") return quiz.count;
    if (quiz.type === "speed") return "Up to " + quiz.count;
    if (quiz.type === "memory") return "8 pairs ·";
    return quiz.questions.length;
  }

  function dailyQuiz() {
    const key = todayKey();
    const pool = [];
    window.QUIZZES.filter(z => z.classic).forEach(z => z.questions.forEach(q => pool.push(q)));
    return {
      id: "daily", title: "Daily Challenge", category: "Mixed", emoji: "📅", difficulty: "Mixed", tier: 1,
      description: "10 mixed questions, new every day.",
      questions: shuffle(pool, seeded(Number(key.replace(/-/g, "")))).slice(0, 10),
      dateKey: key
    };
  }
  function findQuiz(id) {
    if (id === "daily") return dailyQuiz();
    return window.QUIZZES.find(z => z.id === id);
  }
  function rating(pct) {
    if (pct === 100) return "Flawless. Your mind is on fire 🔥";
    if (pct >= 80) return "Sharp thinking! Nearly perfect.";
    if (pct >= 60) return "Solid score. A few traps got you.";
    if (pct >= 40) return "Not bad. Review the misses and try again.";
    return "Tough round. Read the explanations and have another go.";
  }

  // ---------- little animations ----------
  const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function popAt(target) {
    if (reduceMotion || !target) return;
    const r = target.getBoundingClientRect();
    const colors = ["#ffcc3d", "#22c55e", "#8b5cf6", "#ec4899", "#38bdf8"];
    for (let i = 0; i < 14; i++) {
      const s = el("span", { class: "spark" });
      s.style.left = (r.left + r.width / 2) + "px";
      s.style.top = (r.top + r.height / 2) + "px";
      s.style.background = colors[i % colors.length];
      const ang = (Math.PI * 2 * i) / 14, dist = 40 + Math.random() * 40;
      s.style.setProperty("--dx", Math.cos(ang) * dist + "px");
      s.style.setProperty("--dy", Math.sin(ang) * dist + "px");
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 700);
    }
  }

  const MINDY_SVG =
    '<svg class="mindy" viewBox="0 0 200 260" aria-hidden="true">' +
    '<g class="leg leg-l"><line x1="82" y1="160" x2="72" y2="228" stroke="#ff8fb1" stroke-width="11" stroke-linecap="round"/><ellipse cx="66" cy="232" rx="18" ry="9" fill="#4c1d95"/></g>' +
    '<g class="leg leg-r"><line x1="118" y1="160" x2="128" y2="228" stroke="#ff8fb1" stroke-width="11" stroke-linecap="round"/><ellipse cx="134" cy="232" rx="18" ry="9" fill="#4c1d95"/></g>' +
    '<g class="arm arm-l"><line x1="44" y1="112" x2="8" y2="70" stroke="#ff8fb1" stroke-width="10" stroke-linecap="round"/><circle cx="8" cy="70" r="10" fill="#ffd1df"/></g>' +
    '<g class="arm arm-r"><line x1="156" y1="112" x2="192" y2="70" stroke="#ff8fb1" stroke-width="10" stroke-linecap="round"/><circle cx="192" cy="70" r="10" fill="#ffd1df"/></g>' +
    '<g class="body">' +
    '<ellipse cx="100" cy="105" rx="64" ry="60" fill="#ff8fb1"/>' +
    '<path d="M100 48 C92 70 108 82 100 104 M62 78 C78 80 80 96 66 104 M138 78 C122 80 120 96 134 104 M70 130 C84 120 96 134 108 126" stroke="#e2557f" stroke-width="5" fill="none" stroke-linecap="round"/>' +
    '<rect x="60" y="92" width="34" height="20" rx="7" fill="#111"/><rect x="106" y="92" width="34" height="20" rx="7" fill="#111"/><line x1="94" y1="100" x2="106" y2="100" stroke="#111" stroke-width="4"/>' +
    '<rect x="66" y="95" width="10" height="4" rx="2" fill="#fff" opacity=".6"/><rect x="112" y="95" width="10" height="4" rx="2" fill="#fff" opacity=".6"/>' +
    '<path d="M78 128 Q100 150 122 128" stroke="#7a1f3d" stroke-width="5" fill="#fff" stroke-linecap="round"/>' +
    '<circle cx="58" cy="124" r="7" fill="#ff5c8a" opacity=".6"/><circle cx="142" cy="124" r="7" fill="#ff5c8a" opacity=".6"/>' +
    '</g></svg>';
  const DANCE_LINES = [
    "Mindy is doing the victory wiggle!",
    "Big brain energy. Mindy can't stop dancing 🕺",
    "Nobody tell Mindy she can't dance.",
    "That score deserves a disco. 🪩",
    "Mindy's legs have left the chat."
  ];
  function celebrate(score, total) {
    const overlay = el("div", { class: "celebrate", role: "dialog", "aria-label": "You won!" });
    const dance = "dance-" + (1 + Math.floor(Math.random() * 3));
    const wrap = el("div", { class: "mindy-wrap " + dance });
    wrap.innerHTML = MINDY_SVG; // static markup, no user data
    const close = el("button", { class: "btn", type: "button", text: "Keep going →" });
    overlay.appendChild(el("div", { class: "celebrate-box" }, [
      el("div", { class: "celebrate-title", text: score === total ? "PERFECT! 🎉" : "YOU WON! 🎉" }),
      wrap,
      el("p", { text: DANCE_LINES[Math.floor(Math.random() * DANCE_LINES.length)] }),
      close
    ]));
    if (!reduceMotion) {
      const colors = ["#ffcc3d", "#22c55e", "#8b5cf6", "#ec4899", "#38bdf8", "#f97316"];
      for (let i = 0; i < 90; i++) {
        const c = el("span", { class: "confetti" });
        c.style.left = Math.random() * 100 + "vw";
        c.style.background = colors[i % colors.length];
        c.style.animationDelay = (Math.random() * 1.5) + "s";
        c.style.animationDuration = (2.5 + Math.random() * 2) + "s";
        c.style.transform = "rotate(" + Math.random() * 360 + "deg)";
        overlay.appendChild(c);
      }
    }
    close.addEventListener("click", () => overlay.remove());
    overlay.addEventListener("click", e => { if (e.target === overlay) overlay.remove(); });
    document.body.appendChild(overlay);
    close.focus();
  }

  // ---------- rank bar (every page) ----------
  function renderRankBar() {
    const host = document.getElementById("rank-bar");
    if (!host || true) return; // points and ranks are switched off for now
    const data = load();
    const r = rankFor(data.points);
    const next = RANKS[r + 1];
    host.innerHTML = "";
    const pct = next ? Math.min(100, (data.points - RANKS[r].min) / (next.min - RANKS[r].min) * 100) : 100;
    host.appendChild(el("a", { class: "rank-pill", href: "stats.html", title: "Your rank and points" }, [
      el("span", { class: "rank-name", text: RANKS[r].icon + " " + RANKS[r].name }),
      el("span", { class: "rank-pts", text: fmt(data.points) + " pts" }),
      el("span", { class: "rank-track" }, [el("span", { class: "rank-fill", style: "width:" + pct + "%" })]),
      el("span", { class: "rank-next", text: next ? fmt(next.min - data.points) + " to " + next.name : "Max rank" })
    ]));
  }

  // ---------- home page ----------
  function quizCard(z, data, unlocked) {
    const best = data.best[z.id];
    const tags = [
      el("span", { class: "tag", text: z.category }),
      el("span", { class: "tag " + z.difficulty.replace(/\s+/g, ""), text: z.difficulty }),
      el("span", { class: "tag", text: questionCount(z) + (z.type === "memory" ? " score out of 10" : " questions") })
    ];
    if (z.doOrDie) tags.push(el("span", { class: "tag danger", text: "☠ Do or die −" + Math.round(z.doOrDie * 100) + "%" }));
    const children = [
      z.cover
        ? el("div", { class: "cover", style: "background:" + z.cover }, [el("span", { class: "cover-emoji", text: unlocked ? z.emoji : "🔒" })])
        : el("div", { class: "emoji", text: unlocked ? z.emoji : "🔒" }),
      el("h3", { text: z.title }),
      el("p", { text: z.description }),
      el("div", { class: "meta" }, tags)
    ];
    if (!unlocked) {
      const need = RANKS[tierOf(z) - 1];
      children.push(el("div", { class: "lock-msg", text: "Reach " + need.name + " (" + need.min + " points) to unlock" }));
      return el("div", { class: "card locked" }, children);
    }
    if (best) children.push(el("div", { class: "best", text: "Your best: " + best.score + "/" + best.total }));
    return el("a", { class: "card", href: "quiz.html?id=" + encodeURIComponent(z.id) }, children);
  }

  function renderHome() {
    const host = document.getElementById("tiers");
    if (!host) return;
    const data = load();

    const counter = document.getElementById("question-count");
    if (counter) counter.textContent = window.QUIZZES.reduce((n, z) => n + (z.questions ? z.questions.length : 0) + (z.nodes ? Object.values(z.nodes).filter(x => x.type !== "choice").length : 0), 0) + "+";
    const dailyDone = document.getElementById("daily-status");
    if (dailyDone) {
      const d = data.best["daily-" + todayKey()];
      if (d) dailyDone.textContent = "You scored " + d.score + "/" + d.total + " today. Come back tomorrow for a new set.";
    }

    const tierInfo = [
      null,
      { title: "Level 1 · Warm-up", sub: "Race the clock, bust myths, spot the odd one out, train your memory or escape a haunted house." },
      { title: "Level 2 · Thinker", sub: "Tougher logic: tricky patterns, brain-benders and a jungle treasure hunt." },
      { title: "Level 3 · Strategist", sub: "Story games. Your choices change where the story goes, and the puzzles get harder as you go." },
      { title: "Level 4 · Mastermind", sub: "20 expert questions on science and tech." },
      { title: "Level 5 · Elite", sub: "The gauntlet: 30 random questions from every hard game. Can you survive it?" }
    ];
    host.innerHTML = "";
    for (let t = 1; t < tierInfo.length; t++) {
      const quizzes = window.QUIZZES.filter(z => tierOf(z) === t);
      if (!quizzes.length) continue;
      const unlocked = true;
      const grid = el("div", { class: "grid" });
      quizzes.filter(z => !z.classic).forEach(z => grid.appendChild(quizCard(z, data, unlocked)));
      const classics = quizzes.filter(z => z.classic);
      let classicRow = "";
      if (classics.length) {
        classicRow = el("div", { class: "classics" }, [
          el("h3", { text: "📚 Classic quizzes" }),
          el("div", { class: "classic-list" }, classics.map(z => {
            const best = data.best[z.id];
            return el("a", { class: "classic", href: "quiz.html?id=" + encodeURIComponent(z.id) }, [
              el("span", { text: z.emoji + " " + z.title }),
              best ? el("span", { class: "best", text: best.score + "/" + best.total }) : el("span", { class: "tag " + z.difficulty, text: z.difficulty })
            ]);
          }))
        ]);
      }
      host.appendChild(el("section", { class: "tier" + (unlocked ? "" : " tier-locked") }, [
        el("div", { class: "section-title" }, [
          el("h2", { text: (unlocked ? "" : "🔒 ") + tierInfo[t].title }),
          el("span", { class: "tag level-tag", text: ["", "Easy", "Medium", "Hard", "Very hard", "Expert"][t] })
        ]),
        el("p", { class: "tier-sub", text: tierInfo[t].sub }),
        grid,
        classicRow
      ]));
    }
  }

  // ---------- quiz page ----------
  function renderQuiz() {
    const root = document.getElementById("quiz-root");
    if (!root) return;
    const id = new URLSearchParams(location.search).get("id") || "daily";
    const quiz = findQuiz(id);
    const data0 = load();
    if (!quiz) {
      root.appendChild(el("div", { class: "result-hero" }, [
        el("h2", { text: "Quiz not found" }),
        el("p", { text: "That quiz doesn't exist. Pick one from the home page." }),
        el("a", { class: "btn", href: "index.html", text: "Back to quizzes" })
      ]));
      return;
    }
    document.title = quiz.title + " | MIND games";
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", quiz.title + ": " + quiz.description + " Free brain game on MIND games.");

    if (!isUnlocked(quiz, data0.points)) {
      const need = RANKS[tierOf(quiz) - 1];
      root.appendChild(el("div", { class: "quiz-wrap" }, [el("div", { class: "result-hero" }, [
        el("div", { class: "score-big", text: "🔒" }),
        el("h2", { text: quiz.title + " is locked" }),
        el("p", { text: "You need " + need.name + " rank (" + need.min + " points) to play this. You have " + fmt(data0.points) + "." }),
        el("a", { class: "btn", href: "index.html", text: "Earn more points" })
      ])]));
      return;
    }

    let steps, stepNo, score, streak, bestStreak, bonus, answers, path, nodeId, timer, deadline, memoryMoves;

    // Warn before do-or-die games.
    if (quiz.doOrDie) {
      const go = el("button", { class: "btn", type: "button", text: "I'm in. Start" });
      root.appendChild(el("div", { class: "quiz-wrap" }, [el("div", { class: "result-hero" }, [
        el("div", { class: "score-big", text: "☠" }),
        el("h2", { text: quiz.title }),
        el("p", { text: quiz.description }),
        el("p", { class: "warn", text: "Do or die: score under half and you lose " + Math.round(quiz.doOrDie * 100) + "% of your points (right now that's " + fmt(data0.points * quiz.doOrDie) + " of your " + fmt(data0.points) + "). Your rank can drop." }),
        el("div", { class: "result-buttons" }, [go, el("a", { class: "btn secondary", href: "index.html", text: "Not now" })])
      ])]));
      go.addEventListener("click", start);
    } else {
      start();
    }

    function prepQuestion(q) {
      const order = quiz.type === "truefalse" ? q.options.map((_, i) => i) : shuffle(q.options.map((_, i) => i));
      return { kind: "q", q: q.q, story: q.story, why: q.why, options: order.map(i => q.options[i]), answer: order.indexOf(q.answer), next: q.next };
    }
    function start() {
      score = 0; streak = 0; bestStreak = 0; bonus = 0; answers = []; path = []; stepNo = 0; memoryMoves = 0;
      stopTimer();
      if (quiz.type === "memory") { runMemory(); return; }
      if (quiz.type === "speed") {
        steps = [];
        deadline = Date.now() + quiz.seconds * 1000;
        timer = setInterval(tick, 100);
      } else if (quiz.type === "story") {
        nodeId = quiz.start;
        steps = null;
      } else if (quiz.type === "gauntlet") {
        const pool = [];
        quiz.from.forEach(fid => { const z = findQuiz(fid); if (z && z.questions) z.questions.forEach(q => pool.push(q)); });
        steps = shuffle(pool).slice(0, quiz.count).map(prepQuestion);
      } else {
        const base = quiz.id === "daily" ? quiz.questions : shuffle(quiz.questions);
        steps = base.map(prepQuestion);
      }
      showStep();
    }
    // Story games walk a graph of nodes; normal quizzes walk a list.
    // Beat the Clock: random quick maths, generated on the fly.
    function mathQuestion() {
      const r = n => Math.floor(Math.random() * n);
      const kind = r(4);
      let a, b, text, ans;
      if (kind === 0) { a = 10 + r(80); b = 10 + r(80); text = a + " + " + b; ans = a + b; }
      else if (kind === 1) { a = 30 + r(70); b = 5 + r(a - 5); text = a + " − " + b; ans = a - b; }
      else if (kind === 2) { a = 2 + r(11); b = 2 + r(11); text = a + " × " + b; ans = a * b; }
      else { b = 2 + r(10); ans = 2 + r(11); a = b * ans; text = a + " ÷ " + b; }
      const opts = new Set([ans]);
      while (opts.size < 4) { const d = ans + (r(2) ? 1 : -1) * (1 + r(10)); if (d >= 0) opts.add(d); }
      const options = shuffle([...opts]).map(String);
      return { kind: "q", q: text + " = ?", options: options, answer: options.indexOf(String(ans)), why: text + " = " + ans };
    }
    function stopTimer() { if (timer) { clearInterval(timer); timer = null; } }
    function tick() {
      const left = Math.max(0, deadline - Date.now());
      const t = document.getElementById("time-left");
      if (t) t.textContent = "⏱ " + Math.ceil(left / 1000) + "s";
      const bar = document.querySelector(".progress.time div");
      if (bar) bar.style.width = (left / (quiz.seconds * 1000) * 100) + "%";
      if (left <= 0) { stopTimer(); finish(); }
    }

    function currentStep() {
      if (quiz.type === "speed") {
        if (stepNo >= quiz.count) return null;
        if (!steps[stepNo]) steps[stepNo] = mathQuestion();
        return steps[stepNo];
      }
      if (steps) return steps[stepNo] || null;
      const n = nodeId ? quiz.nodes[nodeId] : null;
      if (!n) return null;
      if (n.type === "choice") return { kind: "choice", text: n.text, options: n.options };
      return prepQuestion(n);
    }
    function totalScored() { return quiz.type === "speed" ? quiz.count : steps ? steps.length : quiz.scored; }

    function header() {
      if (quiz.type === "speed") {
        return el("div", { class: "quiz-top" }, [
          el("span", { text: quiz.emoji + " " + quiz.title }),
          el("span", {}, ["Score " + score + " · ", el("span", { id: "time-left", class: "time-left", text: "⏱ " + Math.ceil(Math.max(0, deadline - Date.now()) / 1000) + "s" })])
        ]);
      }
      return el("div", { class: "quiz-top" }, [
        el("span", { text: quiz.emoji + " " + quiz.title }),
        el("span", {}, [
          "Question " + Math.min(answers.length + 1, totalScored()) + " of " + totalScored() + " · Score " + score,
          streak >= 2 ? el("span", { class: "streak", text: " · 🔥 " + streak + " in a row" }) : ""
        ])
      ]);
    }
    function progressBar(done) {
      if (quiz.type === "speed") {
        const tb = el("div", { class: "progress time" }, [el("div")]);
        tb.firstChild.style.width = (Math.max(0, deadline - Date.now()) / (quiz.seconds * 1000) * 100) + "%";
        return tb;
      }
      const bar = el("div", { class: "progress" }, [el("div")]);
      bar.firstChild.style.width = (done / totalScored() * 100) + "%";
      return bar;
    }

    function showStep() {
      root.innerHTML = "";
      const step = currentStep();
      if (!step) { finish(); return; }

      if (step.kind === "choice") {
        document.onkeydown = null;
        const opts = el("div", { class: "options" });
        const card = el("div", { class: "question-card choice-card" }, [
          el("div", { class: "story-label", text: "Your choice" }),
          el("h2", { text: step.text }),
          el("p", { class: "muted", text: "No right or wrong here. It decides where the story goes next." }),
          opts
        ]);
        step.options.forEach((o, i) => {
          const b = el("button", { class: "option", type: "button" }, [el("span", { class: "key", text: "ABCD"[i] }), el("span", { text: o.text })]);
          b.addEventListener("click", () => { path.push(o.text); nodeId = o.next; showStep(); });
          opts.appendChild(b);
        });
        root.appendChild(el("div", { class: "quiz-wrap" }, [header(), progressBar(answers.length), card]));
        return;
      }

      const q = step;
      const opts = el("div", { class: "options" });
      const feedback = el("div", { class: "feedback", "aria-live": "polite" });
      const isLast = quiz.type === "speed" ? stepNo + 1 >= quiz.count : steps ? stepNo + 1 === steps.length : !q.next;
      const next = el("button", { class: "btn", type: "button", text: isLast ? "See results" : "Next →" });
      next.style.display = "none";
      const bar = progressBar(answers.length);
      const cardKids = [];
      if (quiz.type === "story") cardKids.push(el("div", { class: "story-label", text: "Level " + (answers.length + 1) + " · it gets harder as you go" }));
      if (q.story) cardKids.push(el("p", { class: "story-text", text: q.story }));
      if (quiz.type === "truefalse") cardKids.push(el("div", { class: "tf-label", text: "True or false?" }));
      cardKids.push(el("h2", { class: quiz.type === "speed" ? "big-sum" : "", text: q.q }), opts, feedback, el("div", { class: "quiz-actions" }, [next]));
      opts.className = "options" + (quiz.type === "oddone" ? " emoji-options" : "") + (quiz.type === "truefalse" ? " tf-options" : "") + (quiz.type === "speed" ? " speed-options" : "");
      root.appendChild(el("div", { class: "quiz-wrap" }, [header(), bar, el("div", { class: "question-card slide-in" }, cardKids)]));

      const buttons = q.options.map((text, i) => {
        const b = quiz.type === "oddone"
          ? el("button", { class: "option emoji-tile", type: "button", "aria-label": "Option " + "ABCD"[i] }, [el("span", { text: text })])
          : quiz.type === "truefalse"
            ? el("button", { class: "option tf-" + (i === 0 ? "true" : "false"), type: "button" }, [el("span", { text: (i === 0 ? "👍 " : "👎 ") + text })])
            : el("button", { class: "option", type: "button" }, [el("span", { class: "key", text: "ABCD"[i] }), el("span", { text: text })]);
        b.addEventListener("click", () => choose(i));
        opts.appendChild(b);
        return b;
      });

      let answered = false;
      function choose(i) {
        if (answered) return;
        answered = true;
        const correct = i === q.answer;
        buttons.forEach(b => { b.disabled = true; });
        buttons[q.answer].classList.add("right");
        if (!correct) buttons[i].classList.add("wrong");
        if (!correct) opts.parentNode.classList.add("shake");
        if (correct) popAt(buttons[i]);
        let gotBonus = false;
        if (correct) {
          score++; streak++; bestStreak = Math.max(bestStreak, streak);
          if (streak % STREAK_BONUS_EVERY === 0) { bonus++; gotBonus = true; }
        } else { streak = 0; }
        answers.push({ q: q.q, chosen: q.options[i], correct: q.options[q.answer], isRight: correct, why: q.why });
        feedback.className = "feedback show " + (correct ? "right" : "wrong");
        feedback.innerHTML = "";
        let head = correct ? "✅ Correct!" : "❌ Not quite. The answer is " + q.options[q.answer] + ".";
        if (gotBonus) head += " 🔥 " + streak + " in a row!";
        feedback.appendChild(el("strong", { text: head }));
        feedback.appendChild(el("span", { text: q.why || "" }));
        if (quiz.type === "speed") {
          // Keep it moving: no explanation screen, jump to the next sum.
          setTimeout(() => { if (timer) { stepNo++; showStep(); } }, correct ? 250 : 650);
          return;
        }
        bar.firstChild.style.width = (answers.length / totalScored() * 100) + "%";
        next.style.display = "inline-block";
        next.focus();
      }
      next.addEventListener("click", () => {
        if (steps) stepNo++; else nodeId = q.next;
        showStep();
      });
      document.onkeydown = e => {
        const map = { a: 0, b: 1, c: 2, d: 3, "1": 0, "2": 1, "3": 2, "4": 3 };
        const k = e.key.toLowerCase();
        if (!answered && k in map && map[k] < buttons.length) choose(map[k]);
      };
    }

    // Memory Match: 8 pairs. Perfect = 8 moves = 10/10; every 2 extra moves costs a point.
    function runMemory() {
      root.innerHTML = "";
      const symbols = shuffle(quiz.pairs).slice(0, 8);
      const deck = shuffle(symbols.concat(symbols));
      let first = null, busy = false, matched = 0;
      const movesEl = el("span", { text: "Moves 0" });
      const grid = el("div", { class: "memory-grid" });
      root.appendChild(el("div", { class: "quiz-wrap" }, [
        el("div", { class: "quiz-top" }, [el("span", { text: quiz.emoji + " " + quiz.title }), movesEl]),
        el("p", { class: "muted", text: "Find all 8 pairs. Fewer moves means a higher score." }),
        grid
      ]));
      deck.forEach(sym => {
        const card = el("button", { class: "mem-card", type: "button", "aria-label": "Hidden card" }, [
          el("span", { class: "mem-inner" }, [el("span", { class: "mem-back", text: "🧠" }), el("span", { class: "mem-front", text: sym })])
        ]);
        card.addEventListener("click", () => {
          if (busy || card.classList.contains("flipped")) return;
          card.classList.add("flipped");
          if (!first) { first = card; return; }
          memoryMoves++;
          movesEl.textContent = "Moves " + memoryMoves;
          const a = first; first = null;
          if (a.querySelector(".mem-front").textContent === sym) {
            a.classList.add("matched"); card.classList.add("matched"); popAt(card);
            matched++;
            if (matched === symbols.length) setTimeout(finish, 700);
          } else {
            busy = true;
            setTimeout(() => { a.classList.remove("flipped"); card.classList.remove("flipped"); busy = false; }, 800);
          }
        });
        grid.appendChild(card);
      });
    }

    function finish() {
      document.onkeydown = null;
      stopTimer();
      if (quiz.type === "memory") {
        score = Math.max(1, Math.min(10, 10 - Math.floor((memoryMoves - 8) / 2)));
      }
      const total = quiz.type === "memory" ? 10 : answers.length;
      const pct = total ? Math.round(score / total * 100) : 0;
      const data = load();
      const key = quiz.id === "daily" ? "daily-" + quiz.dateKey : quiz.id;

      const prev = data.best[key];
      const newBest = !prev || score > prev.score;
      if (newBest) data.best[key] = { score: score, total: total };
      data.plays.push({ id: quiz.id, title: quiz.title, score: score, total: total, right: score, wrong: total - score, streak: bestStreak, at: Date.now() });
      if (data.plays.length > 200) data.plays = data.plays.slice(-200);
      save(data);

      root.innerHTML = "";
      if (pct >= 70 && score >= 5) celebrate(score, total);
      const shareText = "I scored " + score + "/" + total + " on " + quiz.title + " at MIND games 🧠 Can you beat me? " + location.href;
      const shareBtn = el("button", { class: "btn secondary", type: "button", text: "Share score" });
      shareBtn.addEventListener("click", () => {
        if (navigator.share) navigator.share({ title: "MIND games", text: shareText }).catch(() => {});
        else if (navigator.clipboard) navigator.clipboard.writeText(shareText).then(() => { shareBtn.textContent = "Copied!"; });
      });
      const again = el("button", { class: "btn", type: "button", text: "Play again" });
      again.addEventListener("click", () => { window.scrollTo(0, 0); start(); });

      root.appendChild(el("div", { class: "quiz-wrap" }, [
        el("div", { class: "result-hero" }, [
          el("div", { text: quiz.emoji + " " + quiz.title }),
          el("div", { class: "score-big", text: score + "/" + total }),
          el("p", { text: rating(pct) }),
          newBest && prev ? el("p", { class: "best", text: "New personal best! (was " + prev.score + "/" + prev.total + ")" }) : "",
          quiz.type === "memory"
            ? el("div", { class: "result-stats" }, [el("div", { text: "🃏 All pairs found in " + memoryMoves + " moves" })])
            : el("div", { class: "result-stats" }, [
              el("div", { class: "r", text: "✅ " + score + " right" }),
              el("div", { class: "w", text: "❌ " + (total - score) + " wrong" }),
              el("div", { text: "🔥 Best streak " + bestStreak })
            ]),
          path.length ? el("p", { class: "muted", text: "Your path: " + path.join(" → ") }) : "",
          el("div", { class: "result-buttons" }, [again, shareBtn, el("a", { class: "btn secondary", href: "index.html", text: "More games" })])
        ]),
        answers.length && quiz.type !== "speed" ? el("h2", { text: "Your answers" }) : "",
        quiz.type === "speed" ? "" : el("div", { class: "review" }, answers.map((a, i) => el("div", { class: "review-item" + (a.isRight ? "" : " wrong") }, [
          el("h4", { text: (i + 1) + ". " + a.q }),
          el("div", { class: "ans" }, a.isRight
            ? [el("span", { class: "correct", text: "✅ You chose: " + a.chosen })]
            : [el("span", { class: "you-wrong", text: "❌ You chose: " + a.chosen }), el("br"), el("span", { class: "correct", text: "✔ Right answer: " + a.correct })]),
          el("div", { class: "why", text: a.why || "" })
        ])))
      ]));
      window.scrollTo(0, 0);
    }
  }

  // ---------- stats page ----------
  function renderStats() {
    const root = document.getElementById("stats-root");
    if (!root) return;
    const data = load();
    const plays = data.plays;
    const right = plays.reduce((n, p) => n + p.right, 0);
    const wrong = plays.reduce((n, p) => n + p.wrong, 0);
    const acc = right + wrong ? Math.round(right / (right + wrong) * 100) : 0;
    const bestStreak = plays.reduce((n, p) => Math.max(n, p.streak || 0), 0);
    const r = rankFor(data.points);
    const stat = (num, lbl) => el("div", { class: "stat" }, [el("div", { class: "num", text: String(num) }), el("div", { class: "lbl", text: lbl })]);
    root.appendChild(el("div", { class: "stat-grid" }, [
      stat(plays.length, "Games played"), stat(right, "Right answers"), stat(wrong, "Wrong answers"), stat(acc + "%", "Accuracy"), stat(bestStreak, "Best streak")
    ]));

    if (!plays.length) {
      root.appendChild(el("p", {}, ["You haven't played yet. ", el("a", { href: "index.html", text: "Pick a quiz" }), " and your results will show up here."]));
      return;
    }
    root.appendChild(el("h2", { text: "Recent games" }));
    const tbody = el("tbody");
    plays.slice().reverse().slice(0, 25).forEach(p => {
      tbody.appendChild(el("tr", {}, [
        el("td", { text: p.title }),
        el("td", { text: p.score + "/" + p.total }),
        el("td", { text: "✅ " + p.right + "  ❌ " + p.wrong }),
        el("td", { text: new Date(p.at).toLocaleDateString() })
      ]));
    });
    root.appendChild(el("table", {}, [el("thead", {}, [el("tr", {}, ["Game", "Score", "Right / wrong", "Date"].map(h => el("th", { text: h })))]), tbody]));
    const reset = el("button", { class: "btn secondary", type: "button", text: "Reset my stats" });
    reset.style.marginTop = "20px";
    reset.addEventListener("click", () => {
      if (reset.dataset.confirm) { localStorage.removeItem(STORE_KEY); location.reload(); }
      else { reset.dataset.confirm = "1"; reset.textContent = "Click again to erase your history"; }
    });
    root.appendChild(reset);
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderRankBar();
    renderHome();
    renderQuiz();
    renderStats();
  });
})();
