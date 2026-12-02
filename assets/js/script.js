(function () {
  "use strict";




  /* Формула накопления (по расчёту заказчика):
     взнос 250 Br/мес → за вычетом 8% = 230 Br идёт в накопление;
     каждый месяц: баланс = (баланс + 230) × (1 + 6% / 12).
     Один игровой год = 12 таких месяцев. */
  var MONTHLY = 250, LOAD = 0.08, RATE = 0.06;
  var NET = MONTHLY * (1 - LOAD);
  var f = 6;
  function addYear(bal) {
    for (var mo = 0; mo < 12; mo++) bal = (bal + NET) * (1 + RATE / 12);
    return bal;
  }

  var D_ = window.GAME_DATA;
  var LINKS = D_.LINKS, v = D_.MYTHS, F = D_.EVENTS, I = D_.BONUS, P = D_.PRODUCTS, O = D_.TIPS;
  var $ = Object.fromEntries(v.map(function (t) { return [t.id, t]; }));

  var q = "stravita-game-v2";
  var l = { myths: [], best: null, rules: false };
  try { Object.assign(l, JSON.parse(localStorage.getItem(q) || "{}")); } catch (e) {}
  var L = function () { try { localStorage.setItem(q, JSON.stringify(l)); } catch (e) {} };


  var g = function (t) { return document.querySelector(t); };
  var m = g("#app");
  var stageEl = g("#stage");
  var IMG = "assets/img/";
  /* Иконки встроены в код (одним файлом, без 10 отдельных запросов). Исходные SVG лежат в assets/img/icons/ */
  var ICONS = {"mark": "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 64 64%22 width=%2264%22 height=%2264%22%3E%3Crect x=%2232%22 y=%224%22 width=%2211%22 height=%2222%22 rx=%225.5%22 transform=%22rotate%2840 37 15%29%22 fill=%22%238dc63f%22/%3E%3Cpath d=%22M12 34 L27 49 L53 22%22 stroke=%22%230a5aa8%22 stroke-width=%2211%22 fill=%22none%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22/%3E%3C/svg%3E", "cash": "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 64 64%22 width=%2264%22 height=%2264%22%3E%3Crect x=%226%22 y=%2216%22 width=%2246%22 height=%2228%22 rx=%226%22 fill=%22%23bfeee2%22 stroke=%22%231a9e8f%22 stroke-width=%222.5%22/%3E%3Crect x=%2212%22 y=%2222%22 width=%2246%22 height=%2228%22 rx=%226%22 fill=%22%23d9f6ee%22 stroke=%22%231a9e8f%22 stroke-width=%222.5%22/%3E%3Ccircle cx=%2235%22 cy=%2236%22 r=%229%22 fill=%22%23f5b83d%22 stroke=%22%23c98a10%22 stroke-width=%222%22/%3E%3Ctext font-family=%22Arial,Helvetica,sans-serif%22 x=%2235%22 y=%2240%22 font-size=%229%22 font-weight=%22800%22 text-anchor=%22middle%22 fill=%22%237a4e00%22%3EBr%3C/text%3E%3C/svg%3E", "early": "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 64 64%22 width=%2264%22 height=%2264%22%3E%3Ccircle cx=%2230%22 cy=%2230%22 r=%2220%22 fill=%22%23f5b83d%22 stroke=%22%23c98a10%22 stroke-width=%222.5%22/%3E%3Cpath d=%22M30 14 L26 28 L34 32 L28 46%22 stroke=%22%237a4e00%22 stroke-width=%223%22 fill=%22none%22 stroke-linejoin=%22round%22/%3E%3Cpath d=%22M44 46 H60 M52 38 L60 46 L52 54%22 stroke=%22%23b3261e%22 stroke-width=%224%22 fill=%22none%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22/%3E%3C/svg%3E", "family": "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 64 64%22 width=%2264%22 height=%2264%22%3E%3Ccircle cx=%2220%22 cy=%2218%22 r=%228%22 fill=%22%23f9c9a0%22/%3E%3Cpath d=%22M8 54 V34 C8 28 32 28 32 34 V54Z%22 fill=%22%230a5aa8%22/%3E%3Ccircle cx=%2244%22 cy=%2226%22 r=%226%22 fill=%22%23f9c9a0%22/%3E%3Cpath d=%22M34 54 V40 C34 35 54 35 54 40 V54Z%22 fill=%22%238dc63f%22/%3E%3C/svg%3E", "med": "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 64 64%22 width=%2264%22 height=%2264%22%3E%3Ccircle cx=%2232%22 cy=%2232%22 r=%2226%22 fill=%22%23ffe3e3%22/%3E%3Cpath d=%22M26 16 H38 V26 H48 V38 H38 V48 H26 V38 H16 V26 H26Z%22 fill=%22%23b3261e%22/%3E%3C/svg%3E", "pens": "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 64 64%22 width=%2264%22 height=%2264%22%3E%3Ccircle cx=%2232%22 cy=%2238%22 r=%2217%22 fill=%22%23f9d56e%22/%3E%3Cpath d=%22M4 44 C16 34 26 40 32 44 C40 38 52 36 60 44 V58 H4Z%22 fill=%22%238dc63f%22/%3E%3Cpath d=%22M4 52 C20 44 40 56 60 50 V58 H4Z%22 fill=%22%23009639%22/%3E%3Ccircle cx=%2232%22 cy=%2238%22 r=%2217%22 fill=%22none%22 stroke=%22%23f5b83d%22 stroke-width=%222%22 stroke-dasharray=%222 5%22/%3E%3C/svg%3E", "shield": "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 64 64%22 width=%2264%22 height=%2264%22%3E%3Cpath d=%22M32 4 L54 12 V32 C54 46 44 55 32 60 C20 55 10 46 10 32 V12 Z%22 fill=%22%23002F6C%22/%3E%3Cpath d=%22M32 4 L54 12 V32 C54 46 44 55 32 60 Z%22 fill=%22%230a5aa8%22/%3E%3Cpath d=%22M21 31 L29 39 L44 22%22 stroke=%22%238dc63f%22 stroke-width=%226%22 fill=%22none%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22/%3E%3C/svg%3E", "tax": "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 64 64%22 width=%2264%22 height=%2264%22%3E%3Cpath d=%22M14 6 H40 L52 18 V58 H14Z%22 fill=%22%23fff%22 stroke=%22%230a5aa8%22 stroke-width=%223%22 stroke-linejoin=%22round%22/%3E%3Cpath d=%22M40 6 V18 H52%22 fill=%22%23dbe9ff%22 stroke=%22%230a5aa8%22 stroke-width=%223%22 stroke-linejoin=%22round%22/%3E%3Ccircle cx=%2226%22 cy=%2230%22 r=%224%22 fill=%22none%22 stroke=%22%23009639%22 stroke-width=%223%22/%3E%3Ccircle cx=%2240%22 cy=%2244%22 r=%224%22 fill=%22none%22 stroke=%22%23009639%22 stroke-width=%223%22/%3E%3Cpath d=%22M40 26 L26 48%22 stroke=%22%23009639%22 stroke-width=%223%22 stroke-linecap=%22round%22/%3E%3C/svg%3E", "tree": "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 64 64%22 width=%2264%22 height=%2264%22%3E%3Crect x=%2229%22 y=%2234%22 width=%226%22 height=%2224%22 rx=%223%22 fill=%22%238a5a2b%22/%3E%3Ccircle cx=%2232%22 cy=%2226%22 r=%2218%22 fill=%22%23009639%22/%3E%3Ccircle cx=%2224%22 cy=%2220%22 r=%229%22 fill=%22%238dc63f%22/%3E%3Ccircle cx=%2242%22 cy=%2230%22 r=%224%22 fill=%22%23f5b83d%22/%3E%3Ccircle cx=%2222%22 cy=%2232%22 r=%223.5%22 fill=%22%23f5b83d%22/%3E%3Ccircle cx=%2236%22 cy=%2216%22 r=%223%22 fill=%22%23f5b83d%22/%3E%3C/svg%3E", "two": "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 64 64%22 width=%2264%22 height=%2264%22%3E%3Ccircle cx=%2222%22 cy=%2240%22 r=%2216%22 fill=%22%23f5b83d%22 stroke=%22%23c98a10%22 stroke-width=%222.5%22/%3E%3Ctext font-family=%22Arial,Helvetica,sans-serif%22 x=%2222%22 y=%2246%22 font-size=%2215%22 font-weight=%22800%22 text-anchor=%22middle%22 fill=%22%237a4e00%22%3EBr%3C/text%3E%3Cpath d=%22M44 8 L60 14 V30 C60 42 52 49 44 53 C36 49 28 42 28 30 V14 Z%22 fill=%22%230a5aa8%22/%3E%3Cpath d=%22M37 30 L43 36 L53 24%22 stroke=%22%238dc63f%22 stroke-width=%225%22 fill=%22none%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22/%3E%3C/svg%3E", "young": "data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 64 64%22 width=%2264%22 height=%2264%22%3E%3Cellipse cx=%2232%22 cy=%2254%22 rx=%2220%22 ry=%225%22 fill=%22%23cfe6d2%22/%3E%3Cpath d=%22M32 54 V28%22 stroke=%22%23009639%22 stroke-width=%224%22 stroke-linecap=%22round%22/%3E%3Cpath d=%22M32 34 C18 34 12 24 14 14 C26 14 32 22 32 34Z%22 fill=%22%238dc63f%22/%3E%3Cpath d=%22M32 28 C44 28 52 20 50 8 C38 8 32 16 32 28Z%22 fill=%22%23009639%22/%3E%3Ccircle cx=%2248%22 cy=%2248%22 r=%227%22 fill=%22%23f5b83d%22 stroke=%22%23c98a10%22 stroke-width=%222%22/%3E%3C/svg%3E"};
  var LOGO = IMG + "brand/logo.webp";
  var n = function (t) { return t === "lg" ? '<img class="wm" src="' + LOGO + '" alt="Стравита" width="450" height="120" draggable="false">' : '<img src="' + ICONS[t] + '" alt="" width="64" height="64" draggable="false">'; };
  var r = function (t) { return Math.round(t).toLocaleString("ru-RU") + " Br"; };

  function toast(msg) {
    var old = stageEl.querySelector(".toast");
    if (old) old.remove();
    var el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    stageEl.appendChild(el);
    setTimeout(function () { if (el.parentNode) el.remove(); }, 2400);
  }

  var e, y = 0, u = "";
  var p = function (t) { m.innerHTML = t; };
  var M = '<div class="lg">' + n("lg") + '</div>';
  var z = function (t) { t = t || "‹ Назад"; return '<div class="top"><button class="lnk" data-a="back" style="font-size:1.4em">' + t + "</button>" + M + '<span style="width:5em"></span></div>'; };

  function k(t, i) {
    var s = document.createElement("div");
    s.className = "dim";
    s.innerHTML = '<div class="pop">' + t + "</div>";
    m.appendChild(s);
    s.querySelectorAll("[data-k]").forEach(function (a) {
      a.onclick = function () { s.remove(); if (i) i(a.dataset.k); };
    });
    return s;
  }

  function j() {
    p('<div class="scr c"><div class="lg big">' + n("lg") + '</div><h1>ПАРА К<br>БУДУЩЕМУ</h1><div class="fan"><div class="fc">' + n("two") + '2 в 1</div><div class="fc">' + n("pens") + 'Пенсия</div><div class="fc">' + n("cash") + 'Наличные</div></div><p style="margin:0">Найди пары и открой секреты финансового планирования</p><button class="btn" data-a="myths">ВСЕ МИФЫ</button><button class="btn f" data-a="play">НАЧАТЬ ИГРУ</button><button class="lnk" data-a="rules">Как играть?</button></div>');
  }

  function S(t) {
    p('<div class="scr">' + z() + '<div class="pd" style="align-items:stretch;text-align:left"><div class="t">Как играть?</div><div class="li">' + n("lg") + '12 закрытых карт, 6 пар.</div><div class="li">' + n("two") + 'Открывайте по две карты за ход.</div><div class="li">' + n("cash") + '12 попыток. Закончатся — игра покажет результат.</div><div class="li">' + n("family") + 'Нашли пару: выберите, как поступить в жизненной ситуации. Можно взять подсказку.</div><div class="li">' + n("shield") + 'Миф про травму даёт «Щит»: болезнь и травма не отнимают деньги, +2 попытки.</div><div class="li">' + n("tree") + 'Каждая пара — год накопления: 250 Br в месяц, 6% годовых.</div><button class="btn f" data-a="' + (t ? "go" : "back") + '" style="margin-top:.6em">ПОНЯТНО' + (t ? ", ИГРАЕМ" : "") + "</button></div></div>");
  }

  function Y() {
    p('<div class="scr">' + z() + '<div class="pd" style="align-items:stretch;text-align:left"><div class="t">Мои разоблачённые мифы</div></div><div class="mg">' + v.map(function (t) {
      return l.myths.includes(t.id) ? '<button class="mc" data-a="myth" data-id="' + t.id + '">' + n(t.ic) + t.t + "</button>" : '<div class="mc lk">🔒 ' + t.t + "</div>";
    }).join("") + '</div><p class="s" style="padding:.8em 1.4em">Открыто ' + l.myths.length + " из " + f + ". Нажмите на открытый миф, чтобы перечитать разбор. Прогресс хранится в браузере." + (l.best ? "<br>Лучший результат: " + r(l.best.cap) + ", " + l.best.lvl + "." : "") + "</p></div>");
  }

  function _(t) {
    u = m.innerHTML;
    var i = P[t];
    p('<div class="scr">' + z() + '<div class="pd"><div class="hero">' + n(i.ic) + '</div><div class="t">' + i.t + "</div>" + i.li.map(function (s) { return '<div class="li">' + n(s[0]) + s[1] + "</div>"; }).join("") + '<a class="btn gr" href="' + i.url + '" target="_blank" rel="noopener" style="margin-top:.4em">' + i.cta + '</a><a class="btn f" href="' + LINKS.online.url + '" target="_blank" rel="noopener">' + LINKS.online.label.toUpperCase() + '</a><button class="btn" data-a="play">СЫГРАТЬ ЕЩЁ РАЗ</button></div></div>');
  }

  function C() {
    var t = v.concat(v).map(function (i) { return i.id; });
    for (var i = t.length - 1; i > 0; i--) {
      var s = Math.floor(Math.random() * (i + 1));
      var _tmp = t[i]; t[i] = t[s]; t[s] = _tmp;
    }
    e = { deck: t, op: [], done: [], used: 0, lim: 12, cap: 0, cashv: 0, paid: 0, yr: 0, shield: false, okc: 0, lost: 0, saved: 0, hist: [], lock: false };
    y = 0;
    G();
  }

  function G() {
    p('<div class="scr"><div class="top"><span>Попыток<b id="at"></b></span>' + M + '<span style="text-align:right">Капитал<b id="cp">0 Br</b></span></div><div class="bar2"><span class="chip" id="ps"></span><button class="ib" data-a="pause" aria-label="Пауза">⏸</button></div><div class="grid">' + e.deck.map(function (t, i) {
      return '<button class="cd" data-i="' + i + '" aria-label="Карта"><div class="in"><div class="bk">' + n("mark") + '</div><div class="ft">' + n($[t].ic) + "<span>" + $[t].t + "</span></div></div></button>";
    }).join("") + '</div><div class="prog">' + v.map(function () { return "<i></i>"; }).join("") + '</div><p class="s" id="pg" style="padding:0 2.4em"></p><p class="tip" id="tp"></p></div>');
    x();
  }

  function x() {
    g("#at").textContent = e.used + "/" + e.lim;
    document.querySelectorAll(".prog i").forEach(function (t, i) { t.classList.toggle("a", i < e.done.length); });
    g("#pg").textContent = "Найдено пар: " + e.done.length + " из " + f + " · Год " + e.yr;
    g("#ps").textContent = e.shield ? "🛡 Щит включён" : "Найдите пары";
    g("#tp").textContent = "💡 " + O[Math.min(e.done.length, O.length - 1)];
  }

  function T(t) {
    var i = g("#cp");
    if (!i) { y = t; return; }
    var s = y, a = performance.now();
    (function o(d) {
      var b = Math.min(1, (d - a) / 600);
      y = s + (t - s) * b;
      i.textContent = r(y);
      if (b < 1) requestAnimationFrame(o);
    })(a);
  }

  function J(t) {
    if (e.lock) return;
    var i = m.querySelectorAll(".cd"), s = i[t];
    if (s.classList.contains("fl")) return;
    s.classList.add("fl");
    e.op.push(t);
    if (e.op.length < 2) return;
    e.used++;
    e.lock = true;
    x();
    var a = e.op[0], o = e.op[1];
    e.op = [];
    if (e.deck[a] === e.deck[o]) {
      setTimeout(function () {
        i[a].classList.add("ok"); i[o].classList.add("ok");
        e.done.push(e.deck[a]); x();
        setTimeout(function () { K($[e.deck[a]]); }, 450);
      }, 550);
    } else {
      setTimeout(function () {
        i[a].classList.remove("fl"); i[o].classList.remove("fl");
        e.lock = false;
        if (e.used >= e.lim) V(false);
      }, 900);
    }
  }

  function K(t) {
    var i = t.sit, s = 0;
    var a = k('<div class="who"><span class="av">' + n("family") + "</span><div><b>" + i.who + '</b><div class="bub">«' + i.say + '»</div></div></div><div class="t" style="font-size:1.05em">' + i.q + '</div><div class="ocs">' + i.o.map(function (o, d) {
      return '<button class="oc" data-k="' + d + '"><i>' + "АБВ"[d] + "</i>" + o.t + "</button>";
    }).join("") + '</div><div id="hn"><button class="lnk" data-h>💡 Нужна подсказка?</button></div>', function (o) { Z(t, i.o[o].ok === 1, 0, i.o[o], s); });
    a.querySelector("[data-h]").onclick = function () {
      s = 1;
      a.querySelector("#hn").innerHTML = '<div class="inf" style="font-weight:600">' + i.hint + "</div>";
    };
  }

  function Z(t, i, s, a, o) {
    var d = "";
    if (!s) {
      var c = e.cap;
      e.yr++;
      e.okc += i ? 1 : 0;
      e.paid += MONTHLY * 12;
      e.cashv += MONTHLY * 12;
      e.cap = addYear(e.cap);
      e.hist.push({ a: e.cap, b: e.cashv });
      T(e.cap); x();
      d = '<div class="gain">+1 год накопления: +' + r(e.cap - c) + '</div><p class="s">12 взносов по ' + MONTHLY + ' Br. В накопление идёт ' + NET + ' Br (за вычетом ' + LOAD * 100 + '%), доход 6% годовых начисляется каждый месяц.</p>';
    }
    var b = s ? '<b class="ok1">Миф «' + t.t + "»</b>" : i ? '<b class="ok1">✔ Верно! Это миф (' + e.done.length + "/" + f + ")</b>" : '<b class="amb">Не совсем. Это миф (' + e.done.length + "/" + f + ")</b>";
    k('<div class="hero ' + (!s && !i ? "y" : "") + '">' + n(t.ic) + "</div>" + b + (a ? "<p>" + a.fb + "</p>" : "") + '<p><span class="tag tm">Миф</span> ' + t.m + '</p><p><span class="tag tf">Факт</span> ' + t.f + "</p>" + d + '<button class="btn f" data-k="n">' + (s ? "ЗАКРЫТЬ" : "ДАЛЬШЕ") + "</button>", function () {
      if (s) return;
      if (!l.myths.includes(t.id)) { l.myths.push(t.id); L(); }
      var h = [];
      if (t.bonus) h.push(function (w) { U(t.bonus, w); });
      var c = F[e.done.length];
      if (c) h.push(function (w) { D(c, w); });
      N(h);
    });
  }

  var N = function (t) {
    var i = t.shift();
    if (i) { i(function () { N(t); }); } else { R(); }
  };

  function R() {
    if (e.done.length === f) V(true);
    else if (e.used >= e.lim) V(false);
    else e.lock = false;
  }

  function U(t, i) {
    var s = I[t];
    e.shield = true; e.lim += 2;
    x();
    k('<div class="hero g">' + n(s.ic) + '</div><div class="t">' + s.t + "</div><p>" + s.d + '</p><div class="gain">' + s.g + '</div><button class="btn f" data-k="n">ДАЛЬШЕ</button>', i);
  }

  function D(t, i) {
    var s = e.cap * t.l, a;
    if (e.shield) {
      e.saved += s;
      a = '<div class="gain">Щит сработал! Капитал цел: ' + r(e.cap) + '</div><p class="s">Накопительное страхование жизни защищает накопления.</p>';
    } else {
      e.cap -= s; e.lost += s;
      if (e.hist.length) e.hist[e.hist.length - 1].a = e.cap;
      T(e.cap);
      a = '<div class="loss">−' + r(s) + " (−" + t.l * 100 + '% капитала)</div><p class="s">Щита нет, накопления ничем не защищены. Найдите миф про травму: он даёт «Щит».</p>';
    }
    k('<div class="hero ' + (e.shield ? "g" : "r") + '">' + n(e.shield ? "shield" : t.ic) + '</div><div class="t">' + t.t + '</div><p class="s">' + t.s + "</p>" + a + '<button class="btn f" data-k="n">ПРОДОЛЖИТЬ</button>', i);
  }

  function shareResult() {
    var txt = "Я прошёл игру «Пара к будущему» от Стравиты! Мой накопленный капитал: " + r(e.cap) + " (развеяно мифов: " + e.done.length + "/" + f + "). Проверь свою финансовую грамотность: https://stravita.by";
    if (navigator.share) {
      navigator.share({ title: "Пара к будущему — Стравита", text: txt, url: "https://stravita.by" }).catch(function () {});
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(txt).then(function () {
        toast("Результат скопирован в буфер обмена!");
      }).catch(function () {
        toast("Скопируйте результат вручную");
      });
    } else {
      toast("Результат: " + r(e.cap));
    }
  }

  function V(t) {
    e.lock = true;
    var i = t ? (e.lost > 0 ? "планировщик" : "финансовый стратег") : "новичок";
    if (!l.best || e.cap > l.best.cap) { l.best = { cap: Math.round(e.cap), lvl: i }; L(); }
    var s = [{ a: 0, b: 0 }].concat(e.hist);
    var a = Math.max.apply(null, [1].concat(s.map(function (c) { return Math.max(c.a, c.b); })));
    var o = Math.max(1, s.length - 1);
    var d = function (c) {
      return s.map(function (w, Q) {
        return (12 + Q / o * 176) + "," + (86 - w[c] / a * 66);
      }).join(" ");
    };
    var b = '<svg class="gsv" viewBox="0 0 200 104"><defs><linearGradient id="ga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#009639" stop-opacity=".35"/><stop offset="1" stop-color="#009639" stop-opacity="0"/></linearGradient></defs><polygon points="' + d("a") + ' 188,86 12,86" fill="url(#ga)"/><polyline points="' + d("a") + '" fill="none" stroke="#009639" stroke-width="2.5"/><polyline points="' + d("b") + '" fill="none" stroke="#9aa7b8" stroke-width="2" stroke-dasharray="4 3"/><text x="10" y="12" font-size="8" font-weight="800" fill="#009639">Со Стравитой: ' + r(e.cap) + '</text><text x="10" y="99" font-size="7" fill="#7a8899">Наличные без процента: ' + r(e.cashv) + "</text></svg>";
    var h = '<div class="inf">Вы внесли: ' + r(e.paid) + " · капитал: " + r(e.cap) + "</div>" + (e.saved ? '<div class="gain">Щит сохранил вам ' + r(e.saved) + "</div>" : "") + (e.lost ? '<div class="loss">События без щита забрали ' + r(e.lost) + "</div>" : "");

    var allLinksHtml = '<div class="links-box"><div class="lt">Полезные сервисы Стравиты</div><div class="lgrid">' +
      ["online", "calc", "life", "child", "pens", "tax"].map(function (k) {
        return '<a class="litem" href="' + LINKS[k].url + '" target="_blank" rel="noopener">' + LINKS[k].label + '</a>';
      }).join("") + '</div></div>';

    p('<div class="scr"><div class="top"><span></span>' + M + '<span style="width:2em"></span></div><div class="pd" style="gap:.55em"><div class="t">' + (t ? "Все мифы развеяны!" : "Попытки закончились") + '</div><div class="big">' + e.done.length + "/" + f + '</div><div class="pill">Уровень: ' + i + " · верных ответов: " + e.okc + "/" + f + "</div>" + b + '<p class="s">Расчёт условный: 250 Br в месяц (в накопление 230 Br), 6% годовых, начисление ежемесячно</p>' + h +
      '<a class="btn gr" href="' + LINKS.online.url + '" target="_blank" rel="noopener">ЗАКЛЮЧИТЬ ДОГОВОР ОНЛАЙН</a>' +
      '<button class="btn" data-a="ins">О СТРАХОВАНИИ ЖИЗНИ</button>' +
      allLinksHtml +
      '<div class="row"><button class="btn gr-out" data-a="share">ПОДЕЛИТЬСЯ</button><button class="btn f" data-a="play">ЕЩЁ РАЗ</button></div>' +
      "</div></div>");
  }

  /* ---------- Делегирование событий ---------- */
  m.addEventListener("click", function (t) {
    var cd = t.target.closest(".cd");
    if (cd) {
      if (!e) return;
      return J(+cd.dataset.i);
    }
    var s = t.target.closest("[data-a]");
    if (!s) return;
    var a = s.dataset.a;
    if (a === "play") {
      if (l.rules) C(); else S(true);
    } else if (a === "go") {
      l.rules = true; L(); C();
    } else if (a === "rules") {
      u = m.innerHTML; S(false);
    } else if (a === "myths") {
      u = m.innerHTML; Y();
    } else if (a === "back") {
      if (u) p(u); else j();
      u = "";
    } else if (a === "myth") {
      Z($[s.dataset.id], true, true);
    } else if (a === "ins") {
      _(a);
    } else if (a === "share") {
      shareResult();
    } else if (a === "pause") {
      k('<div class="t">Пауза</div><p class="s">Прогресс мифов сохранён в браузере</p><button class="btn f" data-k="c">ПРОДОЛЖИТЬ</button><button class="btn" data-k="r">НАЧАТЬ ЗАНОВО</button><button class="btn" data-k="h">НА ГЛАВНУЮ</button>', function (o) {
        if (o === "r") C();
        if (o === "h") j();
      });
    }
  });

  j();
})();