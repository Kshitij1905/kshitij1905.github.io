// MIND games: shared helpers, home page, quiz player and stats page.
(function () {
  const STORE_KEY = "mindgames_v1";

  // ---------- storage ----------
  function load() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY)) || { plays: [], best: {} }; }
    catch (e) { return { plays: [], best: {} }; }
  }
  function save(data) {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(data)); } catch (e) { /* storage full or blocked */ }
  }

  // ---------- helpers ----------
  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) for (const k in attrs) {
      if (k === "class") node.className = attrs[k];
      else if (k === "text") node.textContent = attrs[k];
      else node.setAttribute(k, attrs[k]);
    }
    (children || []).forEach(c => node.appendChild(typeof c === "string" ? document.createTextNode(c) : c));
    return node;
  }
  // Seeded random so the daily challenge is the same for everyone on a given day.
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
  function todayKey() {
    const d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }
  function dailyQuiz() {
    const key = todayKey();
    const seed = Number(key.replace(/-/g, ""));
    const pool = [];
    window.QUIZZES.forEach(z => z.questions.forEach(q => pool.push(Object.assign({ from: z.title }, q))));
    return {
      id: "daily",
      title: "Daily Challenge",
      category: "Mixed",
      emoji: "📅",
      difficulty: "Mixed",
      description: "10 mixed questions, new every day.",
      questions: shuffle(pool, seeded(seed)).slice(0, 10),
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

  // ---------- home page ----------
  function renderHome() {
    const grid = document.getElementById("quiz-grid");
    if (!grid) return;
    const data = load();
    const filters = document.getElementById("filters");
    const cats = ["All"].concat([...new Set(window.QUIZZES.map(z => z.category))]);
    let current = "All";

    function draw() {
      grid.innerHTML = "";
      window.QUIZZES.filter(z => current === "All" || z.category === current).forEach(z => {
        const best = data.best[z.id];
        const card = el("a", { class: "card", href: "quiz.html?id=" + encodeURIComponent(z.id) }, [
          el("div", { class: "emoji", text: z.emoji }),
          el("h3", { text: z.title }),
          el("p", { text: z.description }),
          el("div", { class: "meta" }, [
            el("span", { class: "tag", text: z.category }),
            el("span", { class: "tag " + z.difficulty, text: z.difficulty }),
            el("span", { class: "tag", text: z.questions.length + " questions" })
          ])
        ]);
        if (best) card.appendChild(el("div", { class: "best", text: "Your best: " + best.score + "/" + best.total }));
        grid.appendChild(card);
      });
    }
    cats.forEach(c => {
      const b = el("button", { class: "chip" + (c === current ? " active" : ""), text: c, type: "button" });
      b.addEventListener("click", () => {
        current = c;
        filters.querySelectorAll(".chip").forEach(x => x.classList.toggle("active", x === b));
        draw();
      });
      filters.appendChild(b);
    });
    draw();

    const total = window.QUIZZES.reduce((n, z) => n + z.questions.length, 0);
    const counter = document.getElementById("question-count");
    if (counter) counter.textContent = total;
    const dailyDone = document.getElementById("daily-status");
    if (dailyDone) {
      const d = data.best["daily-" + todayKey()];
      if (d) dailyDone.textContent = "You scored " + d.score + "/" + d.total + " today. Come back tomorrow for a new set.";
    }
  }

  // ---------- quiz page ----------
  function renderQuiz() {
    const root = document.getElementById("quiz-root");
    if (!root) return;
    const id = new URLSearchParams(location.search).get("id") || "daily";
    const quiz = findQuiz(id);
    if (!quiz) {
      root.appendChild(el("div", { class: "result-hero" }, [
        el("h2", { text: "Quiz not found" }),
        el("p", { text: "That quiz doesn't exist. Pick one from the home page." }),
        el("a", { class: "btn", href: "index.html", text: "Back to quizzes" })
      ]));
      return;
    }
    document.title = quiz.title + " Quiz | MIND games";
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", quiz.title + ": " + quiz.description + " Free online quiz on MIND games.");

    let questions, idx, score, streak, bestStreak, answers;

    function start() {
      // Shuffle question order (not for daily, which is already fixed) and option order every play.
      const base = quiz.id === "daily" ? quiz.questions : shuffle(quiz.questions);
      questions = base.map(q => {
        const order = shuffle([0, 1, 2, 3].slice(0, q.options.length));
        return { q: q.q, why: q.why, options: order.map(i => q.options[i]), answer: order.indexOf(q.answer) };
      });
      idx = 0; score = 0; streak = 0; bestStreak = 0; answers = [];
      showQuestion();
    }

    function showQuestion() {
      root.innerHTML = "";
      const q = questions[idx];
      const top = el("div", { class: "quiz-top" }, [
        el("span", { text: quiz.emoji + " " + quiz.title }),
        el("span", {}, [
          "Question " + (idx + 1) + " of " + questions.length + " · Score " + score,
          streak >= 2 ? el("span", { class: "streak", text: " · 🔥 " + streak + " in a row" }) : ""
        ])
      ]);
      const bar = el("div", { class: "progress" }, [el("div")]);
      const opts = el("div", { class: "options" });
      const feedback = el("div", { class: "feedback", "aria-live": "polite" });
      const next = el("button", { class: "btn", type: "button", text: idx + 1 === questions.length ? "See results" : "Next question →" });
      next.style.display = "none";
      const card = el("div", { class: "question-card" }, [el("h2", { text: q.q }), opts, feedback, el("div", { class: "quiz-actions" }, [next])]);
      root.appendChild(el("div", { class: "quiz-wrap" }, [top, bar, card]));
      requestAnimationFrame(() => { bar.firstChild.style.width = (idx / questions.length * 100) + "%"; });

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
        if (correct) { score++; streak++; bestStreak = Math.max(bestStreak, streak); } else { streak = 0; }
        answers.push({ q: q.q, chosen: q.options[i], correct: q.options[q.answer], isRight: correct, why: q.why });
        feedback.className = "feedback show " + (correct ? "right" : "wrong");
        feedback.innerHTML = "";
        feedback.appendChild(el("strong", { text: correct ? "✅ Correct!" : "❌ Not quite. The answer is " + q.options[q.answer] + "." }));
        feedback.appendChild(el("span", { text: q.why || "" }));
        bar.firstChild.style.width = ((idx + 1) / questions.length * 100) + "%";
        next.style.display = "inline-block";
        next.focus();
      }
      next.addEventListener("click", () => {
        idx++;
        if (idx < questions.length) showQuestion(); else finish();
      });
      // Keyboard: A-D or 1-4 to answer, Enter for next.
      document.onkeydown = e => {
        const k = e.key.toLowerCase();
        const map = { a: 0, b: 1, c: 2, d: 3, "1": 0, "2": 1, "3": 2, "4": 3 };
        if (!answered && k in map && map[k] < buttons.length) choose(map[k]);
      };
    }

    function finish() {
      document.onkeydown = null;
      const total = questions.length;
      const pct = Math.round(score / total * 100);
      const data = load();
      const key = quiz.id === "daily" ? "daily-" + quiz.dateKey : quiz.id;
      const prev = data.best[key];
      const newBest = !prev || score > prev.score;
      if (newBest) data.best[key] = { score: score, total: total };
      data.plays.push({ id: quiz.id, title: quiz.title, score: score, total: total, right: score, wrong: total - score, streak: bestStreak, at: Date.now() });
      if (data.plays.length > 200) data.plays = data.plays.slice(-200);
      save(data);

      root.innerHTML = "";
      const shareText = "I scored " + score + "/" + total + " on the " + quiz.title + " quiz at MIND games 🧠 Can you beat me? " + location.href;
      const shareBtn = el("button", { class: "btn secondary", type: "button", text: "Share score" });
      shareBtn.addEventListener("click", () => {
        if (navigator.share) navigator.share({ title: "MIND games", text: shareText }).catch(() => {});
        else if (navigator.clipboard) navigator.clipboard.writeText(shareText).then(() => { shareBtn.textContent = "Copied!"; });
      });
      const again = el("button", { class: "btn", type: "button", text: "Play again" });
      again.addEventListener("click", start);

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
          el("div", { class: "result-buttons" }, [again, shareBtn, el("a", { class: "btn secondary", href: "index.html", text: "More quizzes" })])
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

    start();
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
    const stat = (num, lbl) => el("div", { class: "stat" }, [el("div", { class: "num", text: String(num) }), el("div", { class: "lbl", text: lbl })]);
    root.appendChild(el("div", { class: "stat-grid" }, [
      stat(plays.length, "Quizzes played"), stat(right, "Right answers"), stat(wrong, "Wrong answers"), stat(acc + "%", "Accuracy"), stat(bestStreak, "Best streak")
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
    root.appendChild(el("table", {}, [el("thead", {}, [el("tr", {}, ["Quiz", "Score", "Right / wrong", "Date"].map(h => el("th", { text: h })))]), tbody]));
    const reset = el("button", { class: "btn secondary", type: "button", text: "Reset my stats" });
    reset.style.marginTop = "20px";
    reset.addEventListener("click", () => {
      if (reset.dataset.confirm) { localStorage.removeItem(STORE_KEY); location.reload(); }
      else { reset.dataset.confirm = "1"; reset.textContent = "Click again to erase everything"; }
    });
    root.appendChild(reset);
  }

  document.addEventListener("DOMContentLoaded", () => {
    renderHome();
    renderQuiz();
    renderStats();
  });
})();
