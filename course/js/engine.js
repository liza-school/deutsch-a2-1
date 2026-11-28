/* Німецька A2.1 — рушій курсу. Дані реєструються через COURSE.addLesson({...}).
   Без збірки й сервера: лекції підключаються як <script> у index.html (file:// теж працює). */
(function () {
  "use strict";
  var LESSONS = [];
  var byId = {};

  function addLesson(l) {
    l.words = l.words || [];
    l.verbs = l.verbs || [];
    LESSONS.push(l);
    byId[l.id] = l;
  }

  // ---- прогрес у localStorage ----
  function keyOf(w) { return w.de; }
  function store(id) {
    try { return JSON.parse(localStorage.getItem("de-a21:" + id) || "[]"); }
    catch (e) { return []; }
  }
  function saveKnown(id, set) {
    localStorage.setItem("de-a21:" + id, JSON.stringify(Array.from(set)));
  }
  function knownSet(id) { return new Set(store(id)); }
  function progress(l) {
    var total = l.words.length + l.verbs.length;
    if (!total) return 0;
    return Math.round(100 * knownSet(l.id).size / total);
  }

  // ---- озвучення (de-DE) ----
  function speak(text) {
    if (!window.speechSynthesis) return;
    var u = new SpeechSynthesisUtterance(text);
    u.lang = "de-DE"; u.rate = .92;
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  }

  function el(html) { var d = document.createElement("div"); d.innerHTML = html.trim(); return d.firstChild; }
  function esc(s) { return (s || "").replace(/[&<>"]/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  // ---- картка слова ----
  function wordCard(w) {
    var head, pl = "";
    var emo = w.emoji ? '<span class="wemoji">' + w.emoji + "</span>" : "";
    if (w.noun) {
      var a = w.noun.article;
      head = emo + '<span class="art art-' + a + '">' + a + "</span> " + esc(w.noun.word);
      if (w.noun.plural) pl = '<div class="pl">Pl. ' + esc(w.noun.plural) + "</div>";
    } else {
      head = emo + esc(w.de);
    }
    var ex = "";
    if (w.example) {
      var th = w.example.theme === "hp" ? "hp" : "op";
      var icon = th === "hp" ? "🧙" : "👒";
      ex = '<div class="ex ' + th + '">' + icon + " " + esc(w.example.de) +
           '<span class="uae">' + esc(w.example.ua) + "</span></div>";
    }
    var say = w.noun ? (w.noun.article + " " + w.noun.word) : w.de;
    return '<div class="card"><button class="speak" data-say="' + esc(say) + '">🔊</button>' +
      '<div class="de">' + head + "</div>" + pl +
      '<div class="ua">' + esc(w.ua) + "</div>" + ex + "</div>";
  }

  function verbCard(v) {
    var ex = "";
    if (v.example) {
      var th = v.example.theme === "hp" ? "hp" : "op";
      var icon = th === "hp" ? "🧙" : "👒";
      ex = '<div class="ex ' + th + '" style="margin-top:10px">' + icon + " " + esc(v.example.de) +
           '<span class="uae">' + esc(v.example.ua) + "</span></div>";
    }
    return '<div class="verb"><button class="speak" data-say="' + esc(v.inf) + '">🔊</button>' +
      '<div class="inf">' + esc(v.inf) + '</div><div class="ua">' + esc(v.ua) + "</div>" +
      "<table><tr><td class='k'>Präsens</td><td class='v'>" + esc(v.praes) + "</td></tr>" +
      "<tr><td class='k'>Präteritum</td><td class='v'>" + esc(v.praet) + "</td></tr>" +
      "<tr><td class='k'>Perfekt</td><td class='v'>" + esc(v.perf) + "</td></tr></table>" + ex + "</div>";
  }

  // ---- домашня: список лекцій ----
  function home() {
    var app = document.getElementById("app");
    var cards = LESSONS.map(function (l) {
      var p = progress(l);
      return '<a class="lektion-card" href="#/' + l.id + '">' +
        '<div class="num">LEKTION ' + l.lektion + "</div>" +
        '<div class="ttl">' + esc(l.title) + "</div>" +
        '<div class="meta">' + l.words.length + " слів · " + l.verbs.length + " дієслів</div>" +
        '<div class="bar"><i style="width:' + p + '%"></i></div></a>';
    }).join("");
    app.innerHTML = '<h1>Німецька A2.1</h1>' +
      '<p class="lead">Beste Freunde — слова й неправильні дієслова за лекціями 19–27. ' +
      'Вчи картки, перевіряй себе у квізі. Прогрес зберігається у цьому браузері.</p>' +
      '<div class="lektion-grid">' + cards + "</div>";
    miniProgress("");
  }

  // ---- сторінка лекції ----
  function lessonPage(id, tab) {
    var l = byId[id];
    if (!l) { location.hash = "#/"; return; }
    tab = tab || "learn";
    var app = document.getElementById("app");
    var head = '<a class="back" href="#/">← Усі лекції</a>' +
      "<h1>Lektion " + l.lektion + " · " + esc(l.title) + "</h1>" +
      '<div class="tabs">' +
      tabBtn(id, "learn", "Вчити", tab) +
      tabBtn(id, "verbs", "Дієслова (" + l.verbs.length + ")", tab) +
      tabBtn(id, "quiz", "Квіз", tab) + "</div>";
    var body = "";
    if (tab === "learn") {
      if (l.bridge) {
        var th = l.bridge.theme === "hp" ? "hp" : "op";
        var icon = th === "hp" ? "🧙" : "👒";
        body += '<div class="bridge ' + th + '"><h3>' + icon + " " + esc(l.bridge.title || "Місток") + "</h3>" +
          "<div>" + esc(l.bridge.de) + '</div><div class="uae">' + esc(l.bridge.ua) + "</div></div>";
      }
      body += l.words.map(wordCard).join("");
    } else if (tab === "verbs") {
      body += l.verbs.length ? l.verbs.map(verbCard).join("")
                             : '<p class="lead">У цій лекції неправильних дієслів нема.</p>';
    } else {
      body += '<div id="quizMount"></div>';
    }
    app.innerHTML = head + body;
    if (tab === "quiz") runQuiz(l);
    miniProgress(progress(l) + "%");
  }

  function tabBtn(id, t, label, cur) {
    return '<button class="tab ' + (t === cur ? "on" : "") + '" data-tab="' + t +
      '" data-id="' + id + '">' + label + "</button>";
  }

  // ---- квіз: DE↔UA, 4 варіанти, прогрес ----
  function runQuiz(l) {
    var pool = l.words.map(function (w) { return { k: keyOf(w), q: w.noun ? (w.noun.article + " " + w.noun.word) : w.de, a: w.ua }; })
      .concat(l.verbs.map(function (v) { return { k: v.inf, q: v.inf, a: v.ua }; }));
    if (pool.length < 4) { document.getElementById("quizMount").innerHTML = '<p class="lead">Замало карток для квізу.</p>'; return; }
    var known = knownSet(l.id);
    var order = pool.slice().sort(function () { return Math.random() - .5; });
    var i = 0;

    function ask() {
      if (i >= order.length) { order = pool.slice().sort(function () { return Math.random() - .5; }); i = 0; }
      var item = order[i];
      var rev = Math.random() < .5;                       // напрям
      var prompt = rev ? item.a : item.q;
      var answer = rev ? item.q : item.a;
      var others = pool.filter(function (p) { return p.k !== item.k; }).sort(function () { return Math.random() - .5; }).slice(0, 3);
      var opts = others.map(function (p) { return rev ? p.q : p.a; }).concat([answer]).sort(function () { return Math.random() - .5; });
      var mount = document.getElementById("quizMount");
      mount.innerHTML = '<div class="quiz"><div class="pill">' + (rev ? "Переклади → німецькою" : "Переклади → українською") +
        " · знаю " + known.size + "/" + pool.length + '</div><div class="q">' + esc(prompt) + "</div>" +
        '<div class="opts">' + opts.map(function (o) { return '<button class="btn">' + esc(o) + "</button>"; }).join("") + "</div>" +
        '<div class="fb" id="fb"></div><div class="row"><button class="primary" id="next" style="display:none">Далі →</button></div></div>';
      var done = false;
      Array.prototype.forEach.call(mount.querySelectorAll(".btn"), function (b) {
        b.addEventListener("click", function () {
          if (done) return; done = true;
          var ok = b.textContent === answer;
          if (ok) { b.classList.add("ok"); known.add(item.k); saveKnown(l.id, known); }
          else {
            b.classList.add("no");
            Array.prototype.forEach.call(mount.querySelectorAll(".btn"), function (x) {
              if (x.textContent === answer) x.classList.add("ok"); });
            known.delete(item.k); saveKnown(l.id, known);
          }
          document.getElementById("fb").className = "fb " + (ok ? "ok" : "no");
          document.getElementById("fb").textContent = ok ? "✓ Правильно!" : "✗ Правильно: " + answer;
          document.getElementById("next").style.display = "";
          miniProgress(Math.round(100 * known.size / pool.length) + "%");
        });
      });
      mount.querySelector("#next").addEventListener("click", function () { i++; ask(); });
    }
    ask();
  }

  function miniProgress(t) {
    var m = document.getElementById("progressMini");
    if (m) m.textContent = t ? ("прогрес " + t) : "";
  }

  // ---- роутер ----
  function route() {
    var h = location.hash.replace(/^#\/?/, "");
    if (!h) return home();
    var parts = h.split("/");
    lessonPage(parts[0], parts[1]);
  }

  document.addEventListener("click", function (e) {
    var s = e.target.closest ? e.target.closest(".speak") : null;
    if (s) { speak(s.getAttribute("data-say")); return; }
    var t = e.target.closest ? e.target.closest(".tab") : null;
    if (t) { location.hash = "#/" + t.getAttribute("data-id") + "/" + t.getAttribute("data-tab"); }
  });

  window.addEventListener("hashchange", route);

  window.COURSE = {
    addLesson: addLesson,
    start: function () { route(); }
  };
})();
