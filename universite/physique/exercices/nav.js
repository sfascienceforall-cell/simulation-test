/* SFA · navigation de la page d'exercices de physique BA1, alignée sur le catalogue (décembre 2026).
   La page garde son moteur et ses adresses (#c=… = chapitre d'exercices, index 0 à 19, inchangés).
   Ce fichier ajoute, à partir de ../phys-meta.js (window.SFA_PHYS) :
   - la barre « ‹ Chapitre n / 19 › Aperçu · Simulations · Théorie · Exercices », numérotée comme le catalogue ;
   - les 3 gros boutons Simulations · Théorie · Exercices ;
   - un choix entre deux chapitres d'exercices quand un chapitre du catalogue en a deux (Cinématique : MRU/MRUA, MCU/MCUA) ;
   - la rubrique « Révision » pour les QCM de révision (qui ne sont pas des chapitres du cours) ;
   - la colonne de droite et l'accueil de la page dans l'ordre du catalogue.
   Le lien « &k=<chapitre du catalogue> » dit d'où vient l'élève quand deux chapitres du catalogue partagent les mêmes exercices. */
(function () {
  "use strict";
  var P = window.SFA_PHYS, CH = window.CH;
  if (!P || !CH || !P.chapitres) return;
  var K = P.chapitres, REV = P.revision || [], NK = K.length, curK = null;
  function esc(t) { return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  function hq(h) { var q = {}; (h == null ? location.hash : h).replace(/^#/, "").split("&").forEach(function (kv) { var m = kv.split("="); if (m[0]) q[m[0]] = decodeURIComponent(m[1] || ""); }); return q; }
  function kIndex(id) { for (var i = 0; i < NK; i++) if (K[i].id === id) return i; return -1; }
  function exosOf(k) { return (K[k] && K[k].exos) || []; }
  function nEx(x) { return CH[x] ? CH[x].ex.length : 0; }
  function isRev(x) { return REV.indexOf(x) >= 0; }
  /* chapitre du catalogue de l'exercice x : celui de l'adresse (&k=), sinon le dernier utilisé, sinon le premier qui le contient */
  function kOf(x) {
    var q = kIndex(hq().k); if (q >= 0 && exosOf(q).indexOf(x) >= 0) return (curK = q);
    if (curK != null && exosOf(curK).indexOf(x) >= 0) return curK;
    for (var i = 0; i < NK; i++) if (exosOf(i).indexOf(x) >= 0) return (curK = i);
    return null;
  }
  /* adresse d'arrivée : la page a déjà réécrit l'adresse (sans &k=) avant le chargement de ce fichier */
  (function () { var q = hq(window.SFA_HASH0 || ""), k = kIndex(q.k), c = parseInt(q.c, 10); if (k >= 0 && exosOf(k).indexOf(c) >= 0) curK = k; })();
  function vue() { return typeof window.view === "string" ? window.view : "home"; }
  function at(x, v, k) { return "#c=" + x + (v ? "&v=" + v : "") + (k != null ? "&k=" + encodeURIComponent(K[k].id) : ""); }
  /* aller au chapitre k du catalogue, dans la vue v (chap, theo ou list) */
  function hrefK(k, v) { var e = exosOf(k); return e.length ? at(e[0], v === "chap" ? "" : v, k) : "../#c=" + k; }

  /* ---------- styles (la barre elle-même vient de kit/sfa-nav.css, déjà chargé) ---------- */
  var st = document.createElement("style");
  st.textContent =
    "a.ct{text-decoration:none;display:inline-flex;align-items:center}a.ct-ch{text-decoration:none;display:block}" +
    "a.ct-nav{display:flex;align-items:center;justify-content:center;text-decoration:none}.sfa-sim>.ch-tabs{margin-bottom:12px}" +
    ".sfa-list a[data-k],.sfa-list a[data-r]{display:flex;align-items:baseline;gap:8px}" +
    ".sfa-ex .bigrow.three{grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin:12px 0 6px}" +
    "@media(max-width:640px){.sfa-ex .bigrow.three{grid-template-columns:1fr}}" +
    ".sfa-ex a.bigbtn{display:block;text-decoration:none;color:inherit;padding:24px 16px}.sfa-ex .bigbtn .bi{display:block;font-size:22px;color:#185fa5;margin-bottom:6px}" +
    ".sfa-ex .bigbtn.sim{border-color:#cfe1f5;background:#f6faff}" +
    ".ex-sw[hidden]{display:none}.ex-sw{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:2px 2px 12px}.ex-sw span{font:700 12px Mulish,system-ui,sans-serif;color:#5f6b7a;margin-right:2px}" +
    ".ex-sw a{font:700 13px Mulish,system-ui,sans-serif;text-decoration:none;color:#2c3a4e;border:1.5px solid #e3e7ed;border-radius:99px;padding:6px 12px;background:#fff}" +
    ".ex-sw a.on{border-color:#185fa5;color:#185fa5;background:#eef5fd}.ex-sw a em{font-style:normal;color:#8a95a3;font-weight:600;margin-left:4px}" +
    ".sfa-list .nv-rev{font:800 11px Mulish,system-ui,sans-serif;letter-spacing:.06em;text-transform:uppercase;color:#8a95a3;margin:12px 8px 4px}" +
    ".sfa-list a.soon{color:#8a95a3}.ct-rev{font:700 12px Mulish,system-ui,sans-serif;color:#8a95a3}" +
    "#vHome h3.peek{font:800 14px Mulish,system-ui,sans-serif;margin:22px 2px 8px}";
  document.head.appendChild(st);

  /* ---------- barre du chapitre ---------- */
  var host = document.querySelector(".sfa-ex");
  var bar = document.createElement("nav"); bar.className = "ch-tabs"; bar.id = "chTabs"; bar.setAttribute("aria-label", "Chapitre"); bar.hidden = true;
  var sw = document.createElement("div"); sw.className = "ex-sw"; sw.hidden = true;
  /* la barre se place juste avant .sfa-ex : la remise à zéro « .sfa-ex * » de la page écraserait ses marges */
  host.insertBefore(sw, host.firstChild); host.parentNode.insertBefore(bar, host);
  function btn(cls, lab, href, dis, t) { return dis ? '<button type="button" class="' + cls + '" disabled aria-label="' + t + '">' + lab + "</button>" : '<a class="' + cls + '" href="' + href + '" title="' + t + '" aria-label="' + t + '">' + lab + "</a>"; }
  function ct(on, lab, href, n) { return '<a class="ct' + (on ? " on" : "") + '" href="' + href + '">' + lab + (n != null ? "<em>" + n + "</em>" : "") + "</a>"; }
  function render() {
    var v = vue(), x = window.ci;
    if (v === "home" || typeof x !== "number" || !CH[x]) { bar.hidden = true; sw.hidden = true; return; }
    var cur = { chap: "o", theo: "t", list: "e", exo: "e" }[v] || "o";
    if (isRev(x)) {
      var r = REV.indexOf(x);
      bar.innerHTML = btn("ct-nav", "‹", at(REV[r - 1], "list"), r === 0, "QCM précédent") +
        '<a class="ct-ch" href="#" data-home="1" title="Toutes les révisions"><small>Révision · QCM ' + (r + 1) + " sur " + REV.length + "</small><b>" + esc(CH[x].t) + "</b></a>" +
        '<div class="ct-seg">' + ct(true, "Questions", at(x, "list"), nEx(x)) + "</div>" +
        btn("ct-nav", "›", at(REV[r + 1], "list"), r === REV.length - 1, "QCM suivant");
      bar.hidden = false; sw.hidden = true; return;
    }
    var k = kOf(x); if (k == null) { bar.hidden = true; sw.hidden = true; return; }
    var c = K[k], ex = exosOf(k), tot = ex.reduce(function (a, e) { return a + nEx(e); }, 0), th = !!(CH[x].sub || CH[x].th);
    var nv = v === "exo" ? "list" : v;
    bar.innerHTML = btn("ct-nav", "‹", hrefK(k - 1, nv), k === 0, "Chapitre précédent") +
      '<a class="ct-ch" href="#" data-home="1" title="Tous les chapitres"><small>Chapitre ' + (k + 1) + " / " + NK + "</small><b>" + esc(c.t) + "</b></a>" +
      '<div class="ct-seg">' + ct(cur === "o", "Aperçu", "../#c=" + k) + ct(false, "Simulations", "../#c=" + k + "&v=sims", c.sims.length) +
      (th ? ct(cur === "t", "Théorie", at(x, "theo", k)) : "") + ct(cur === "e", "Exercices", at(x, "list", k), tot) + "</div>" +
      btn("ct-nav", "›", hrefK(k + 1, nv), k === NK - 1, "Chapitre suivant");
    bar.hidden = false;
    /* deux chapitres d'exercices pour ce chapitre du catalogue : petit choix sous la barre */
    if (ex.length > 1 && v !== "exo") {
      sw.innerHTML = "<span>Partie :</span>" + ex.map(function (e) { return '<a class="' + (e === x ? "on" : "") + '" href="' + at(e, v === "chap" ? "" : v, k) + '">' + esc(CH[e].t) + "<em>" + nEx(e) + "</em></a>"; }).join("");
      sw.hidden = false;
    } else sw.hidden = true;
    /* vue chapitre : titre du catalogue et 3 gros boutons */
    if (v === "chap") {
      document.getElementById("chTitle").textContent = c.t;
      var big = document.querySelector("#vChap .bigrow");
      if (big) {
        big.className = "bigrow three";
        big.innerHTML = '<a class="bigbtn sim" href="../#c=' + k + '&v=sims"><span class="bi">▶</span>Simulations<small>' + c.sims.length + " simulation" + (c.sims.length > 1 ? "s" : "") + " à manipuler</small></a>" +
          '<a class="bigbtn" href="' + at(x, "theo", k) + '"><span class="bi">∑</span>Théorie<small>rappels de notions + schémas animés</small></a>' +
          '<a class="bigbtn" href="' + at(x, "list", k) + '"><span class="bi">★</span>Exercices<small id="chExN">' + nEx(x) + " exercices, du plus simple à l’examen</small></a>";   /* #chExN : la page le remplit à chaque ouverture */
      }
    }
  }
  bar.addEventListener("click", function (e) { var h = e.target.closest("[data-home]"); if (!h) return; e.preventDefault(); curK = null; window.goHome(); });

  /* les anciens boutons « ☰ Chapitres » et « ◀ Retour » font double emploi avec la barre */
  Array.prototype.forEach.call(document.querySelectorAll("#vChap > .row, #vTheo > .row .btn, #vList > .row .btn"), function (b) {
    if (/Chapitres|Tous les chapitres|Retour/.test(b.textContent)) b.style.display = "none";
  });

  /* ---------- numéro affiché dans la carte « ta progression » (kit/sfa-progress.js) ---------- */
  window.SFA_CHLABEL = function (x) {
    if (isRev(x)) return "Révision · QCM " + (REV.indexOf(x) + 1) + " sur " + REV.length;
    var k = kOf(x); return k == null ? null : "Chapitre " + (k + 1) + " / " + NK;
  };

  /* ---------- colonne de droite : les chapitres du catalogue, puis la révision ---------- */
  var list = document.querySelector(".sfa-list ol");
  if (list) {
    var h = "";
    K.forEach(function (c, k) {
      var e = exosOf(k);
      h += '<li><a href="' + (e.length ? at(e[0], "", k) : "../#c=" + k) + '" data-k="' + k + '"' + (e.length ? "" : ' class="soon" title="Théorie et exercices : bientôt"') + "><i>" + String(k + 1).padStart(2, "0") + "</i>" + esc(c.t) +
        "<em>" + (e.length ? e.reduce(function (a, x) { return a + nEx(x); }, 0) : "bientôt") + "</em></a></li>";
    });
    h += '<li class="nv-rev">Révision</li>';
    REV.forEach(function (x, r) { h += '<li><a href="' + at(x, "list") + '" data-r="' + x + '"><i>Q' + (r + 1) + "</i>" + esc(CH[x].t) + "<em>" + nEx(x) + "</em></a></li>"; });
    list.innerHTML = h;
  }
  function hl() {
    var x = window.ci, v = vue(), k = v === "home" || isRev(x) ? null : kOf(x);
    Array.prototype.forEach.call(document.querySelectorAll(".sfa-list a[data-k], .sfa-list a[data-r]"), function (a) {
      var on = v !== "home" && (a.dataset.k != null ? +a.dataset.k === k : +a.dataset.r === x);
      a.classList.toggle("on", on); if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
  }

  /* ---------- accueil de la page : ordre du catalogue, puis la révision ---------- */
  function home() {
    var g = document.getElementById("homeGrid"); if (!g) return;
    g.innerHTML = "";
    var mc = window.ctx, mW = window.W, mH = window.H;
    function card(x, num, title, tag, lv, go) {
      var d = document.createElement("div"); d.className = "card";
      var pc = document.createElement("canvas"); pc.width = 460; pc.height = 260;
      if (x != null) { window.ctx = pc.getContext("2d"); window.W = 460; window.H = 260; window.ctx.fillStyle = "#fff"; window.ctx.fillRect(0, 0, 460, 260); try { CH[x].ic(); } catch (er) {} }
      var cap = document.createElement("div"); cap.className = "cap";
      cap.innerHTML = '<span class="num">' + num + '</span><div class="tt">' + esc(title) + '</div><span class="lv ' + lv + '">' + tag + "</span>";
      d.appendChild(pc); d.appendChild(cap); d.onclick = go; return d;
    }
    K.forEach(function (c, k) {
      var e = exosOf(k), n = e.reduce(function (a, x) { return a + nEx(x); }, 0);
      g.appendChild(e.length ? card(e[0], "ch. " + (k + 1), c.t, "théorie + " + n + " exercices", "lv2", function () { location.hash = at(e[0], "", k); })
                             : card(null, "ch. " + (k + 1), c.t, "théorie et exercices : bientôt", "lv1", function () { location.href = "../#c=" + k; }));
    });
    var hr = document.createElement("h3"); hr.className = "peek"; hr.textContent = "Révision : QCM sur tout le cours";
    g.parentNode.appendChild(hr);
    var g2 = document.createElement("div"); g2.className = "grid"; g.parentNode.appendChild(g2);
    REV.forEach(function (x, r) { g2.appendChild(card(x, "QCM " + (r + 1), CH[x].t, nEx(x) + " questions", "lv3", function () { location.hash = at(x, "list"); })); });
    window.ctx = mc; window.W = mW; window.H = mH;
  }
  home();

  /* ---------- l'adresse garde &k= (rechargement, lien partagé) ---------- */
  var setHash0 = window.setHash;
  function withK(h) {
    var m = /(?:^|&)c=(\d+)/.exec(h || "");
    if (!m || /(?:^|&)k=/.test(h) || curK == null || exosOf(curK).indexOf(+m[1]) < 0) return h;
    var x = +m[1], first = null; for (var i = 0; i < NK; i++) if (exosOf(i).indexOf(x) >= 0) { first = i; break; }
    return first === curK ? h : h + "&k=" + encodeURIComponent(K[curK].id);   /* inutile quand c'est le premier chapitre qui contient ces exercices */
  }
  if (typeof setHash0 === "function") window.setHash = function (h) { return setHash0.call(this, withK(h)); };
  if (curK != null && location.hash.replace(/^#/, "") !== withK(location.hash.replace(/^#/, ""))) { try { history.replaceState(null, "", "#" + withK(location.hash.replace(/^#/, ""))); window.curHash = location.hash; } catch (e) {} }

  /* ---------- branchement : après chaque changement de vue ---------- */
  var show0 = window.show;
  window.show = function (id) { show0.apply(this, arguments); render(); hl(); };
  addEventListener("hashchange", function () { setTimeout(function () { render(); hl(); }, 0); });
  render(); hl();
})();
