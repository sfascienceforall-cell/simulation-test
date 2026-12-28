/* SFA · bandeau de chapitre pour les anciennes pages de chimie (chimie/<id>/), décembre 2026.
   Ces pages sont listées dans les chapitres du cours de chimie BA1 (universite/chimie, meta.ext) mais gardent leur adresse.
   Ce fichier leur donne le même habillage que les autres simulations : bandeau du chapitre (traits, onglets
   Simulations · Théorie · Exercices), fil d'Ariane et colonne de droite du cours, « Simulation suivante ».
   À charger après ../../universite/chimie/liste-sims.js et ../../kit/sfa-shell.js. La simulation n'est pas touchée. */
(function () {
  "use strict";
  var L = window.SFA_SIMLIST, C = window.SFA_COURS, SH = window.SFASHELL;
  if (!L || !C || !SH) return;
  var BASE = "../../universite/chimie/";
  var id = location.pathname.replace(/index\.html$/, "").replace(/\/$/, "").split("/").pop();
  var ci = -1, k = -1;
  C.chapitres.forEach(function (c, i) { (L[c.id] || []).forEach(function (s, j) { if (s.id === id && ci < 0) { ci = i; k = j; } }); });
  if (ci < 0) return;                                   /* page qui n'est dans aucun chapitre du cours : rien à faire */
  var ch = C.chapitres[ci], mates = L[ch.id];
  function href(s) { return new URL(BASE + (s.h || s.id + "/"), location.href).href; }
  function esc(t) { return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
  var chap = BASE + "#c=" + ci, prev = mates[k - 1], next = mates[k + 1], nc = C.chapitres[ci + 1];
  document.body.classList.add("simpage", "m-chimie");

  /* fil d'Ariane et colonne de droite : ceux du cours */
  var cr = document.querySelector(".sfa-crumbs");
  if (cr) cr.innerHTML = '<a href="' + BASE + '">' + esc(C.court) + '</a>›<a href="' + chap + '">' + esc(ch.t) + "</a>›<b>" + esc(mates[k].t) + "</b>";
  var list = document.querySelector(".sfa-list");
  if (list) list.innerHTML = "<h2>" + esc(ch.t) + "<span>" + mates.length + " simulation" + (mates.length > 1 ? "s" : "") + "</span></h2><ol>" +
    mates.map(function (s, j) { return '<li><a href="' + href(s) + '"' + (j === k ? ' class="on" aria-current="page"' : "") + "><i>" + String(j + 1).padStart(2, "0") + "</i>" + esc(s.t) + "</a></li>"; }).join("") +
    '</ol><div class="sp-chap"><a href="' + chap + '">Tout le chapitre ' + (ci + 1) + " →</a></div>";

  /* suite du parcours, comme sur les autres pages de simulation */
  var host = document.querySelector(".sfa-sim");
  if (host && !document.querySelector(".sp-next")) {
    var nx = document.createElement("div"); nx.className = "sp-next";
    nx.innerHTML = '<a class="sp-go" href="' + chap + '&v=theo"><small>Rappel</small><b>Théorie du chapitre</b></a>' +
      '<a class="sp-go ex" href="' + chap + '&v=list"><small>S\'entraîner</small><b>Exercices du chapitre ★ → ★★★★★</b></a>' +
      (next ? '<a class="sp-go nx" href="' + href(next) + '" rel="next"><small>Simulation suivante →</small><b>' + esc(next.t) + "</b></a>"
            : nc ? '<a class="sp-go nx" href="' + BASE + "#c=" + (ci + 1) + '"><small>Chapitre suivant →</small><b>' + esc(nc.t) + "</b></a>" : "");
    var fin = document.getElementById("scene") ? [].slice.call(document.querySelectorAll("main .sfa-sim")).pop() : host;   /* scène en tête : la suite du parcours vient après les outils */
    fin.parentNode.insertBefore(nx, fin.nextSibling);
    if (prev) { var pv = document.createElement("a"); pv.className = "sp-prev"; pv.rel = "prev"; pv.href = href(prev); pv.textContent = "← " + prev.t; nx.parentNode.insertBefore(pv, nx.nextSibling); }
  }
  document.addEventListener("keydown", function (ev) {
    if (ev.altKey || ev.ctrlKey || ev.metaKey || ev.shiftKey || document.fullscreenElement) return;
    var t = ev.target, tag = t && t.tagName;
    if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA" || tag === "BUTTON" || (t && t.isContentEditable)) return;
    if (ev.key === "ArrowRight" && next) location.href = href(next);
    else if (ev.key === "ArrowLeft" && prev) location.href = href(prev);
  });

  /* bandeau du chapitre (kit/sfa-shell.js) : même progression que le cours (identifiant universite-chimie) */
  SH.engine({ cours: C.court, ci: ci, n: C.chapitres.length, titre: ch.t, cur: k, host: host, cid: "universite-chimie",
              sims: mates.map(function (s) { return { href: href(s), t: s.t }; }),
              theo: chap + "&v=theo", exos: chap + "&v=list" });
})();
