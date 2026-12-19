// MIND games: points, ranks, home page, quiz/story player and stats page.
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
  function isUnlocked(quiz, points) { return rankFor(points) >= tierOf(quiz) - 1; }
  function questionCount(quiz) {
    if (quiz.type === "story") return quiz.scored;
    if (quiz.type === "gauntlet") return quiz.count;
    return quiz.questions.length;
  }

  function dailyQuiz() {
    const key = todayKey();
    const pool = [];
    window.QUIZZES.filter(z => tierOf(z) === 1 && z.questions).forEach(z => z.questions.forEach(q => pool.push(q)));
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

  // ---------- rank bar (every page) ----------
  function renderRankBar() {
    const host = document.getElementById("rank-bar");
    if (!host) return;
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
      el("span", { class: "tag", text: questionCount(z) + " questions" })
    ];
    if (z.doOrDie) tags.push(el("span", { class: "tag danger", text: "☠ Do or die −" + Math.round(z.doOrDie * 100) + "%" }));
    const children = [
      el("div", { class: "emoji", text: unlocked ? z.emoji : "🔒" }),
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
    if (data.earned[z.id] === todayKey()) children.push(el("div", { class: "earned", text: "✓ Points earned today" }));
    return el("a", { class: "card", href: "quiz.html?id=" + encodeURIComponent(z.id) }, children);
  }

  function renderHome() {
    const host = document.getElementById("tiers");
    if (!host) return;
    const data = load();

    const counter = document.getElementById("question-count");
    if (counter) counter.textContent = window.QUIZZES.reduce((n, z) => n + (z.questions ? z.questions.length : 0) + (z.nodes ? Object.values(z.nodes).filter(x => x.type !== "choice").length : 0), 0);
    const dailyDone = document.getElementById("daily-status");
    if (dailyDone) {
      const d = data.best["daily-" + todayKey()];
      if (d) dailyDone.textContent = "You scored " + d.score + "/" + d.total + " today. Come back tomorrow for a new set.";
    }

    const tierInfo = [
      null,
      { title: "Level 1 · Warm-up", sub: "Open to everyone. Earn your first 50 points here." },
      { title: "Level 2 · Thinker", sub: "Longer, harder quizzes. 15 questions each." },
      { title: "Level 3 · Strategist", sub: "Story games. Your choices change where the story goes, and it gets harder as you go. Score under half and you lose 10% of your points." },
      { title: "Level 4 · Mastermind", sub: "20 expert questions. Score under half and you lose 10% of your points." },
      { title: "Level 5 · Elite", sub: "The gauntlet. 30 questions, and a loss costs 20% of your points." }
    ];
    host.innerHTML = "";
    for (let t = 1; t < tierInfo.length; t++) {
      const quizzes = window.QUIZZES.filter(z => tierOf(z) === t);
      if (!quizzes.length) continue;
      const unlocked = rankFor(data.points) >= t - 1;
      const grid = el("div", { class: "grid" });
      quizzes.forEach(z => grid.appendChild(quizCard(z, data, unlocked)));
      host.appendChild(el("section", { class: "tier" + (unlocked ? "" : " tier-locked") }, [
        el("div", { class: "section-title" }, [
          el("h2", { text: (unlocked ? "" : "🔒 ") + tierInfo[t].title }),
          el("span", { class: "tag", text: t === 1 ? "Free" : RANKS[t - 1].icon + " " + RANKS[t - 1].min + "+ points" })
        ]),
        el("p", { class: "tier-sub", text: tierInfo[t].sub }),
        grid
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

    let steps, stepNo, score, streak, bestStreak, bonus, answers, path, nodeId;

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
      const order = shuffle(q.options.map((_, i) => i));
      return { kind: "q", q: q.q, story: q.story, why: q.why, options: order.map(i => q.options[i]), answer: order.indexOf(q.answer), next: q.next };
    }
    function start() {
      score = 0; streak = 0; bestStreak = 0; bonus = 0; answers = []; path = []; stepNo = 0;
      if (quiz.type === "story") {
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
    function currentStep() {
      if (steps) return steps[stepNo] || null;
      const n = nodeId ? quiz.nodes[nodeId] : null;
      if (!n) return null;
      if (n.type === "choice") return { kind: "choice", text: n.text, options: n.options };
      return prepQuestion(n);
    }
    function totalScored() { return steps ? steps.length : quiz.scored; }

    function header() {
      return el("div", { class: "quiz-top" }, [
        el("span", { text: quiz.emoji + " " + quiz.title }),
        el("span", {}, [
          "Question " + Math.min(answers.length + 1, totalScored()) + " of " + totalScored() + " · Score " + score,
          streak >= 2 ? el("span", { class: "streak", text: " · 🔥 " + streak + " in a row" }) : ""
        ])
      ]);
    }
    function progressBar(done) {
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
      const isLast = steps ? stepNo + 1 === steps.length : !q.next;
      const next = el("button", { class: "btn", type: "button", text: isLast ? "See results" : "Next →" });
      next.style.display = "none";
      const bar = progressBar(answers.length);
      const cardKids = [];
      if (quiz.type === "story") cardKids.push(el("div", { class: "story-label", text: "Level " + (answers.length + 1) + " · it gets harder as you go" }));
      if (q.story) cardKids.push(el("p", { class: "story-text", text: q.story }));
      cardKids.push(el("h2", { text: q.q }), opts, feedback, el("div", { class: "quiz-actions" }, [next]));
      root.appendChild(el("div", { class: "quiz-wrap" }, [header(), bar, el("div", { class: "question-card" }, cardKids)]));

      const buttons = q.options.map((text, i) => {
        const b = el("button", { class: "option", type: "button" }, [el("span", { class: "key", text: "ABCD"[i] }), el("span", { text: text })]);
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
        let gotBonus = false;
        if (correct) {
          score++; streak++; bestStreak = Math.max(bestStreak, streak);
          if (streak % STREAK_BONUS_EVERY === 0) { bonus++; gotBonus = true; }
        } else { streak = 0; }
        answers.push({ q: q.q, chosen: q.options[i], correct: q.options[q.answer], isRight: correct, why: q.why });
        feedback.className = "feedback show " + (correct ? "right" : "wrong");
        feedback.innerHTML = "";
        let head = correct ? "✅ Correct!" : "❌ Not quite. The answer is " + q.options[q.answer] + ".";
        if (gotBonus) head += " 🔥 " + streak + " in a row: +1 bonus point!";
        feedback.appendChild(el("strong", { text: head }));
        feedback.appendChild(el("span", { text: q.why || "" }));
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

    function finish() {
      document.onkeydown = null;
      const total = answers.length;
      const pct = total ? Math.round(score / total * 100) : 0;
      const data = load();
      const beforePoints = data.points;
      const beforeRank = rankFor(beforePoints);
      const key = quiz.id === "daily" ? "daily-" + quiz.dateKey : quiz.id;
      const today = todayKey();

      // Points: 50% of score + streak bonus, once per game per day.
      let earned = 0;
      const alreadyToday = data.earned[key] === today;
      const lost = !!quiz.doOrDie && score / total < 0.5;
      if (!alreadyToday && !lost) {
        earned = round1(score * POINTS_SHARE + bonus);
        data.earned[key] = today;
      }
      // Do or die: under half loses a share of your total, every time.
      const penalty = lost ? round1(data.points * quiz.doOrDie) : 0;
      data.points = Math.max(0, round1(data.points + earned - penalty));

      const prev = data.best[key];
      const newBest = !prev || score > prev.score;
      if (newBest) data.best[key] = { score: score, total: total };
      data.plays.push({ id: quiz.id, title: quiz.title, score: score, total: total, right: score, wrong: total - score, streak: bestStreak, points: round1(earned - penalty), at: Date.now() });
      if (data.plays.length > 200) data.plays = data.plays.slice(-200);
      save(data);
      renderRankBar();

      const afterRank = rankFor(data.points);
      root.innerHTML = "";
      const shareText = "I scored " + score + "/" + total + " on " + quiz.title + " at MIND games 🧠 I'm a " + RANKS[afterRank].name + " with " + fmt(data.points) + " points. Can you beat me? " + location.href;
      const shareBtn = el("button", { class: "btn secondary", type: "button", text: "Share score" });
      shareBtn.addEventListener("click", () => {
        if (navigator.share) navigator.share({ title: "MIND games", text: shareText }).catch(() => {});
        else if (navigator.clipboard) navigator.clipboard.writeText(shareText).then(() => { shareBtn.textContent = "Copied!"; });
      });
      const again = el("button", { class: "btn", type: "button", text: "Play again" });
      again.addEventListener("click", () => { window.scrollTo(0, 0); start(); });

      const pts = [];
      if (lost) {
        pts.push(el("p", { class: "penalty", text: "☠ Do or die lost: −" + fmt(penalty) + " points (" + Math.round(quiz.doOrDie * 100) + "% of your total)" }));
      } else if (alreadyToday) {
        pts.push(el("p", { class: "muted", text: "You already earned points from this game today. Come back tomorrow, or try another one." }));
      } else {
        pts.push(el("p", { class: "gain", text: "+" + fmt(earned) + " points" + (bonus ? " (" + fmt(score * POINTS_SHARE) + " for your score + " + bonus + " streak bonus)" : " (50% of your score)") }));
      }
      pts.push(el("p", { class: "muted", text: "Total: " + fmt(beforePoints) + " → " + fmt(data.points) + " points" }));
      if (afterRank > beforeRank) pts.push(el("p", { class: "rankup", text: "🎉 Rank up! You're now " + RANKS[afterRank].icon + " " + RANKS[afterRank].name + ". New games unlocked." }));
      if (afterRank < beforeRank) pts.push(el("p", { class: "penalty", text: "⬇ You dropped to " + RANKS[afterRank].icon + " " + RANKS[afterRank].name + " and lost your " + RANKS[beforeRank].name + " badge. Win points back to climb again." }));

      root.appendChild(el("div", { class: "quiz-wrap" }, [
        el("div", { class: "result-hero" }, [
          el("div", { text: quiz.emoji + " " + quiz.title }),
          el("div", { class: "score-big", text: score + "/" + total }),
          el("p", { text: rating(pct) }),
          newBest && prev ? el("p", { class: "best", text: "New personal best! (was " + prev.score + "/" + prev.total + ")" }) : "",
          el("div", { class: "result-stats" }, [
            el("div", { class: "r", text: "✅ " + score + " right" }),
            el("div", { class: "w", text: "❌ " + (total - score) + " wrong" }),
            el("div", { text: "🔥 Best streak " + bestStreak })
          ]),
          el("div", { class: "points-box" }, pts),
          path.length ? el("p", { class: "muted", text: "Your path: " + path.join(" → ") }) : "",
          el("div", { class: "result-buttons" }, [again, shareBtn, el("a", { class: "btn secondary", href: "index.html", text: "More games" })])
        ]),
        el("h2", { text: "Your answers" }),
        el("div", { class: "review" }, answers.map((a, i) => el("div", { class: "review-item" + (a.isRight ? "" : " wrong") }, [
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
      stat(fmt(data.points), "Points"), stat(RANKS[r].icon + " " + RANKS[r].name, "Rank"),
      stat(plays.length, "Games played"), stat(right, "Right answers"), stat(wrong, "Wrong answers"), stat(acc + "%", "Accuracy"), stat(bestStreak, "Best streak")
    ]));

    root.appendChild(el("h2", { text: "Badges" }));
    root.appendChild(el("p", { class: "muted", text: "Your badge follows your points. Drop below a milestone and you lose that badge until you earn it back." }));
    root.appendChild(el("div", { class: "badges" }, RANKS.map((x, i) => el("div", { class: "badge" + (i <= r ? " got" : "") }, [
      el("div", { class: "badge-icon", text: i <= r ? x.icon : "🔒" }),
      el("div", { class: "badge-name", text: x.name }),
      el("div", { class: "badge-min", text: x.min + "+ pts" })
    ]))));

    if (!plays.length) {
      root.appendChild(el("p", {}, ["You haven't played yet. ", el("a", { href: "index.html", text: "Pick a quiz" }), " and your results will show up here."]));
      return;
    }
    root.appendChild(el("h2", { text: "Recent games" }));
    const tbody = el("tbody");
    plays.slice().reverse().slice(0, 25).forEach(p => {
      const pv = typeof p.points === "number" ? (p.points > 0 ? "+" + fmt(p.points) : fmt(p.points)) : "–";
      tbody.appendChild(el("tr", {}, [
        el("td", { text: p.title }),
        el("td", { text: p.score + "/" + p.total }),
        el("td", { text: "✅ " + p.right + "  ❌ " + p.wrong }),
        el("td", { class: p.points < 0 ? "neg" : "", text: pv }),
        el("td", { text: new Date(p.at).toLocaleDateString() })
      ]));
    });
    root.appendChild(el("table", {}, [el("thead", {}, [el("tr", {}, ["Game", "Score", "Right / wrong", "Points", "Date"].map(h => el("th", { text: h })))]), tbody]));
    const reset = el("button", { class: "btn secondary", type: "button", text: "Reset my stats" });
    reset.style.marginTop = "20px";
    reset.addEventListener("click", () => {
      if (reset.dataset.confirm) { localStorage.removeItem(STORE_KEY); location.reload(); }
      else { reset.dataset.confirm = "1"; reset.textContent = "Click again to erase all points and badges"; }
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
