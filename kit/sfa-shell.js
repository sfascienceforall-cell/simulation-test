/* SFA · habillage commun des pages de simulation — novembre 2026.
   - Pages de physique autonomes : chargé avec ../phys-meta.js (window.SFA_PHYS) ; s'installe tout seul.
   - Pages du moteur commun : kit/sim-page.js appelle SFASHELL.engine({...}) après avoir construit la page.
   Ajoute (sans rien retirer) : bandeau du chapitre (n / N, progression, onglets Simulations · Théorie · Exercices),
   barre d'outils (plein écran, recommencer), panneau de réglages, simulation suivante / précédente, flèches du clavier,
   coches « déjà ouverte ». La progression est gardée dans ce navigateur (clé sfa_progress_v1, aucune donnée envoyée). */
(function () {
"use strict";
var LS = "sfa_progress_v1";
function load() { try { var p = JSON.parse(localStorage.getItem(LS) || "null"); if (p && p.v === 1) { p.visits = p.visits || {}; p.attempts = p.attempts || []; return p; } } catch (e) {} return { v: 1, visits: {}, attempts: [] }; }
function save(p) { try { localStorage.setItem(LS, JSON.stringify(p)); } catch (e) {} }
function keyOf(href) { try { return new URL(href, location.href).pathname.replace(/index\.html$/, "").replace(/\/?$/, "/"); } catch (e) { return String(href); } }
function visit(href) { var p = load(), k = keyOf(href), o = p.visits[k] || { n: 0 }; o.n++; o.last = Date.now(); if (!o.first) o.first = o.last; p.visits[k] = o; save(p); }
function seen(href) { return !!load().visits[keyOf(href)]; }
function esc(t) { return String(t == null ? "" : t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;"); }
function $(s, r) { return (r || document).querySelector(s); }

/* bandeau du chapitre : o = {cours, ci, n, titre, sims:[{href,t}], cur, theo, exos} */
function strip(o) {
  var main = $(".sfa-grid main") || $("main"); if (!main || $(".sh-strip")) return;
  var nSeen = 0, dots = o.sims.map(function (s, i) {
    var sn = i === o.cur || seen(s.href); if (sn) nSeen++;
    return '<a href="' + esc(s.href) + '" title="' + esc(s.t) + '" class="' + (i === o.cur ? "cur" : sn ? "seen" : "") + '" aria-label="' + esc(s.t) + '"></a>';
  }).join("");
  var d = document.createElement("div"); d.className = "sh-strip";
  d.innerHTML = '<div class="sh-l"><small>' + esc(o.cours) + " · Chapitre " + (o.ci + 1) + " / " + o.n + "</small><b>" + esc(o.titre) + "</b>" +
    '<div class="sh-prog"><div class="sh-dots">' + dots + '</div><span class="sh-cnt">' + nSeen + " sur " + o.sims.length + " ouverte" + (nSeen > 1 ? "s" : "") + "</span></div></div>" +
    (o.visuels ? solo(o) : !o.theo && !o.exos ? '<nav class="sh-tabs" aria-label="Parties du chapitre"><a class="on" aria-current="page">Simulations</a><span class="sh-soon">Théorie et exercices : bientôt</span></nav>' :
    '<nav class="sh-tabs" aria-label="Parties du chapitre"><a class="on" aria-current="page">Simulations</a>' +
    '<a href="' + esc(o.theo || "#") + '"' + (o.theo ? "" : ' class="dis"') + ">Théorie</a>" +
    '<a href="' + esc(o.exos || "#") + '"' + (o.exos ? "" : ' class="dis"') + ">Exercices" + (o.ex ? ' <span class="sh-exn">' + o.ex.ok + (o.ex.n ? "/" + o.ex.n : "") + " ✓</span>" : "") + "</a></nav>");
  main.insertBefore(d, main.firstChild);
}

/* cours « simulations seules » (ex. quantique) : à la place des onglets, « ‹ Simulation k / n › » */
function solo(o) {
  var p = o.sims[o.cur - 1], n = o.sims[o.cur + 1];
  function arr(s, lab, t) { return s ? '<a class="sh-arr" href="' + esc(s.href) + '" title="' + esc(s.t) + '" aria-label="' + t + '">' + lab + "</a>" : '<span class="sh-arr off" aria-hidden="true">' + lab + "</span>"; }
  return '<nav class="sh-tabs sh-solo" aria-label="Simulations du chapitre">' + arr(p, "‹", "Simulation précédente") +
    "<span>Simulation " + (o.cur + 1) + " / " + o.sims.length + "<small>cours de simulations</small></span>" + arr(n, "›", "Simulation suivante") + "</nav>";
}

/* barre d'outils de la simulation */
function tools(host) {
  if (!host || host.querySelector(".sh-tools")) return;
  host.classList.add("sh-fs");
  var t = document.createElement("div"); t.className = "sh-tools";
  t.innerHTML = '<span class="lab">Simulation interactive</span><span class="bt">' +
    '<button type="button" data-a="re" title="Remettre la simulation à zéro">↺<span class="tx"> Recommencer</span></button>' +
    (document.fullscreenEnabled ? '<button type="button" data-a="fs" title="Afficher la simulation en plein écran">⛶<span class="tx"> Plein écran</span></button>' : "") +
    '<button type="button" data-a="st" title="Mode studio : la scène seule, en grand, sur fond sombre (pour filmer). Échap pour sortir.">' + ICO_ST + '<span class="tx"> Studio</span></button>' + "</span>";
  t.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.dataset.a === "re") location.reload();
    else if (b.dataset.a === "st") studioEnter();
    else if (document.fullscreenElement) document.exitFullscreen();
    else host.requestFullscreen().catch(function () {});
  });
  document.addEventListener("fullscreenchange", function () {
    var b = t.querySelector('[data-a="fs"]'); if (b) b.innerHTML = document.fullscreenElement ? '✕<span class="tx"> Quitter le plein écran</span>' : '⛶<span class="tx"> Plein écran</span>';
    setTimeout(function () { window.dispatchEvent(new Event("resize")); }, 60);
  });
  host.insertBefore(t, host.firstChild);
  studioInit(host);
}

/* ---------- mode studio (11/12/2026) : la scène seule, le plus grand possible, sur fond sombre, pour filmer les reels ----------
   Entrée : bouton « Studio » de la barre d'outils, ou ?studio dans l'adresse. Sortie : Échap ou le petit ✕ en haut à droite.
   Pour les simulations : body.sfa-studio, SFA.studio === true (window.SFASTUDIO.on), et l'événement « sfa-studio »
   sur window (detail.on) à chaque changement. Rien de tout ceci n'agit tant que le mode n'est pas activé.
   - pages du moteur commun : la colonne .stage garde une largeur logique L (choisie pour remplir l'écran) et est agrandie
     par transform ; SFA.studioZoom donne l'agrandissement (le moteur affine ses canevas et corrige la souris) ;
   - pages de physique : les canevas (ou leur cadre) reçoivent une vraie taille plus grande, à proportions égales,
     et la page se redessine à son événement resize : la souris reste juste sans rien changer à leur code. */
var ICO_ST = '<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" style="display:block"><rect x="1" y="3.5" width="10" height="9" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M11 7l4-2.2v6.4L11 9z" fill="currentColor"/></svg>';
var ICO_RG = '<svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true" style="display:block;flex:none"><path d="M1.5 4h3.2M8.3 4h6.2M1.5 8h7.2M12.3 8h2.2M1.5 12h1.7M6.8 12h7.7" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="6.5" cy="4" r="1.8" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="10.5" cy="8" r="1.8" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="5" cy="12" r="1.8" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>';
var ST = { on: false, host: null, eng: false, units: [], hid: [], gh: [], anc: [], bar: null, busy: false, t: 0,
           pan: null, pOpen: false, pFold: false, moved: [], pH: 0 };
function studioWanted() { return /(^|[?&])studio(=|&|$)/.test(location.search); }
function reglagesWanted() { return /(^|[?&])studio=reglages(&|$)/.test(location.search); }
function studioInit(host) {
  if (ST.host) return;
  ST.host = host; ST.eng = !!host.querySelector(".sim-body > .stage");
  /* Échap : ferme d'abord le panneau de réglages, puis le mode studio */
  document.addEventListener("keydown", function (ev) { if (!ST.on || ev.key !== "Escape" || document.fullscreenElement) return;
    ev.preventDefault(); if (ST.pOpen) panelToggle(false); else studioExit(); });
  window.addEventListener("resize", function () { if (!ST.on || ST.busy) return; clearTimeout(ST.t); ST.t = setTimeout(studioLayout, 120); });
  if (studioWanted()) setTimeout(studioEnter, 30);
}
function fireResize() { ST.busy = true; try { window.dispatchEvent(new Event("resize")); } catch (e) {} ST.busy = false; }
function studioUrl(on) {
  try { var u = new URL(location.href); if (on) { if (!studioWanted()) u.search = (u.search ? u.search + "&" : "?") + "studio"; }
    else { var q = u.search.replace(/^\?/, "").split("&").filter(function (p) { return p && !/^studio(=|$)/.test(p); }).join("&"); u.search = q ? "?" + q : ""; }
    if (u.href !== location.href) history.replaceState(history.state, "", u.href); } catch (e) {}
}
function studioSignal() {
  if (window.SFA) { window.SFA.studio = ST.on; if (!ST.on) window.SFA.studioZoom = 0; }
  try { window.dispatchEvent(new CustomEvent("sfa-studio", { detail: { on: ST.on } })); } catch (e) {}
}
function studioBar() {
  if (ST.bar) return;
  var b = document.createElement("div"); b.className = "sfa-studio-bar";
  b.innerHTML = '<button type="button" data-a="rg" class="rg" aria-pressed="false" title="Réglages de la simulation : curseurs, choix et valeurs (Échap pour fermer)">' + ICO_RG + '<span>Réglages</span></button>' +
    (document.fullscreenEnabled ? '<button type="button" data-a="fs" title="Plein écran">⛶</button>' : "") + '<button type="button" data-a="x" title="Quitter le mode studio (Échap)">✕</button>';
  b.addEventListener("click", function (e) { var t = e.target.closest("button"); if (!t) return;
    if (t.dataset.a === "x") studioExit();
    else if (t.dataset.a === "rg") panelToggle(!ST.pOpen);
    else if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(function () {}); });
  if (ST.pOpen) { var rg = b.querySelector('[data-a="rg"]'); rg.classList.add("on"); rg.setAttribute("aria-pressed", "true"); }
  document.body.appendChild(b); ST.bar = b;
  /* bouton discret : visible quelques secondes, puis seulement quand la souris approche du coin haut droit */
  var hide = 0;
  function show() { b.classList.add("vis"); clearTimeout(hide); hide = setTimeout(function () { b.classList.remove("vis"); }, 2200); }
  ST.near = function (ev) { if (ev.clientX > window.innerWidth - 170 && ev.clientY < 110) show(); };   /* souris ou doigt près du coin */
  document.addEventListener("pointermove", ST.near); document.addEventListener("pointerdown", ST.near); show();
}
function studioEnter() {
  if (ST.on || !ST.host) return;
  if (document.fullscreenElement === ST.host) { document.exitFullscreen().then(studioEnter, function () {}); return; }
  ST.on = true; studioUrl(true);
  document.body.classList.add("sfa-studio"); ST.host.classList.add("sfa-studio-host");
  /* un ancêtre transformé fausserait position:fixed : on le neutralise le temps du mode studio */
  for (var a = ST.host.parentElement; a && a !== document.body; a = a.parentElement) {
    var cs = getComputedStyle(a);
    if (cs.transform !== "none" || cs.filter !== "none" || /paint|layout|strict|content/.test(cs.contain || "") || cs.willChange.indexOf("transform") >= 0) {
      ST.anc.push([a, a.getAttribute("style")]); a.style.setProperty("transform", "none", "important"); a.style.setProperty("filter", "none", "important");
      a.style.setProperty("contain", "none", "important"); a.style.setProperty("will-change", "auto", "important"); a.style.setProperty("animation", "none", "important"); }
  }
  ST.pOpen = reglagesWanted(); ST.pFold = false; ST.pH = 0;
  studioBar(); studioSignal(); studioLayout();
}
function studioExit() {
  if (!ST.on) return;
  ST.on = false; studioUrl(false); clearTimeout(ST.t);
  if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
  panelRestore(); ST.pOpen = false; if (ST.pan) { ST.pan.remove(); ST.pan = null; }
  studioReset();
  ST.hid.forEach(function (e) { e.removeAttribute("data-sfa-studio-hide"); }); ST.hid = [];
  ST.anc.forEach(function (p) { if (p[1] == null) p[0].removeAttribute("style"); else p[0].setAttribute("style", p[1]); }); ST.anc = [];
  document.body.classList.remove("sfa-studio"); ST.host.classList.remove("sfa-studio-host");
  if (ST.bar) { document.removeEventListener("pointermove", ST.near); document.removeEventListener("pointerdown", ST.near); ST.bar.remove(); ST.bar = null; }
  studioSignal(); fireResize();
}
/* tailles posées par le mode studio : retirées avant chaque nouvelle mesure et à la sortie */
function studioReset() {
  if (window.SFA) window.SFA.studioZoom = 0;
  ST.gh.forEach(function (e) { e.removeAttribute("data-sfa-studio-ghost"); }); ST.gh = [];
  ST.units.forEach(function (u) { u.el.removeAttribute("data-sfa-studio-unit");
    Object.keys(u.prev).forEach(function (p) { var v = u.prev[p]; if (v[0]) u.el.style.setProperty(p, v[0], v[1]); else u.el.style.removeProperty(p); });
    if (u.bare && u.el.getAttribute("style") === "") u.el.removeAttribute("style"); });
  ST.units = [];
}
/* place laissée à la scène : tout l'écran, moins le panneau de réglages s'il est ouvert (colonne à droite ou tiroir en bas) */
function studioRoom() {
  var d = document.documentElement, vw = d.clientWidth || window.innerWidth, vh = d.clientHeight || window.innerHeight, pad = Math.round(Math.max(8, Math.min(vw, vh) * 0.025));
  var w = vw, h = vh;
  if (ST.pOpen) { var g = panelGeom(vw, vh); if (g.land) w = vw - g.w - 24; else h = vh - g.h; }
  return { w: w - 2 * pad, h: h - 2 * pad, vw: vw, vh: vh, cx: w / 2, cy: h / 2 };
}
function studioLayout() {
  if (!ST.on) return;
  panelRestore(); studioReset();
  if (ST.eng) studioEngine(); else studioPhys();
  if (!ST.pOpen) return;
  panelFill();
  /* tiroir (portrait) : sa hauteur suit son contenu ; si la mesure change nettement, on refait la mise en page une fois */
  var g = panelGeom(), h0 = g.h; ST.pH = ST.pan ? ST.pan.querySelector(".sfa-sp-b").scrollHeight : 0;
  if (!g.land && !ST.pFold && Math.abs(panelGeom().h - h0) > 24) { panelRestore(); studioReset(); if (ST.eng) studioEngine(); else studioPhys(); panelFill(); }
}

/* ---------- panneau « Réglages » du mode studio (12/12/2026) ----------
   Les vrais contrôles de la simulation (curseurs, choix, boutons, valeurs) sont déplacés dans un panneau sombre,
   puis remis à leur place : ils restent branchés. Fermé par défaut (pour filmer propre), ouvert d'office avec ?studio=reglages.
   Paysage : colonne à droite ; portrait ou téléphone : tiroir en bas, repliable. La scène se recentre dans la place restante. */
function panelGeom(vw, vh) {
  var d = document.documentElement; vw = vw || d.clientWidth || window.innerWidth; vh = vh || d.clientHeight || window.innerHeight;
  var land = vw >= 760 && vw / vh >= 1.15;
  if (land) return { land: true, w: Math.round(Math.min(340, Math.max(270, vw * 0.27))), h: vh };
  var head = 46, full = Math.round(vh * 0.46);
  return { land: false, w: vw, h: ST.pFold ? head : Math.min(full, ST.pH ? ST.pH + head + 4 : full) };
}
function panelEl() {
  if (ST.pan) return ST.pan;
  var p = document.createElement("div"); p.className = "sfa-studio-panel"; p.setAttribute("role", "region"); p.setAttribute("aria-label", "Réglages de la simulation");
  p.innerHTML = '<div class="sfa-sp-h">' + ICO_RG + '<b>Réglages</b><button type="button" data-a="fold" class="sfa-sp-fold" title="Replier ou déplier le tiroir" aria-expanded="true">▾</button>' +
    '<button type="button" data-a="close" title="Fermer les réglages (Échap)">✕</button></div><div class="sfa-sp-b"></div>';
  p.addEventListener("click", function (e) { var t = e.target.closest(".sfa-sp-h button"); if (!t) { if (ST.pFold && e.target.closest(".sfa-sp-h")) { ST.pFold = false; studioLayout(); } return; }
    if (t.dataset.a === "close") panelToggle(false); else { ST.pFold = !ST.pFold; studioLayout(); } });
  ST.host.appendChild(p); ST.pan = p; return p;
}
function panelToggle(on) {
  if (!ST.on) return;
  ST.pOpen = !!on; if (on) ST.pFold = false;
  if (ST.bar) { var b = ST.bar.querySelector('[data-a="rg"]'); if (b) { b.setAttribute("aria-pressed", on ? "true" : "false"); b.classList.toggle("on", !!on); } }
  if (!on) { panelRestore(); if (ST.pan) ST.pan.classList.remove("open"); }
  studioLayout();
}
/* ce qu'on montre : moteur commun → la colonne .ctrl entière ; physique → les blocs cachés qui contiennent des commandes ou des lectures */
function panelItems() {
  var host = ST.host;
  if (ST.eng) { var c = host.querySelector(".sim-body > .ctrl"); return c && c.children.length ? [c] : []; }
  var rd = /(^|[\s_-])(read|reads|readout|readouts|info|val|values|mesures?)($|[\s_-])/i;
  var list = ST.hid.filter(function (e) {
    if (!host.contains(e) || e.tagName === "SCRIPT" || e.tagName === "STYLE" || e.matches(".sh-tools,.sfa-studio-panel") || e.closest(".sh-tools")) return false;
    if (e.matches("input,select,button,textarea") || e.querySelector("input,select,button,textarea")) return true;
    return rd.test(e.className || "") && (e.textContent || "").trim().length > 0;
  });
  list = list.filter(function (e) { return !list.some(function (o) { return o !== e && o.contains(e); }); });
  list.sort(function (a, b) { return a.compareDocumentPosition(b) & 4 ? -1 : 1; });
  return list;
}
function panelFill() {
  var p = panelEl(), body = p.querySelector(".sfa-sp-b"), g = panelGeom();
  p.classList.add("open"); p.classList.toggle("land", g.land); p.classList.toggle("port", !g.land); p.classList.toggle("fold", !g.land && ST.pFold);
  p.style.height = g.land ? "" : g.h + "px"; p.style.width = g.land ? g.w + "px" : "";
  var fb = p.querySelector(".sfa-sp-fold"); if (fb) { fb.setAttribute("aria-expanded", ST.pFold ? "false" : "true"); fb.textContent = ST.pFold ? "▴" : "▾"; }
  var items = panelItems();
  if (!items.length) { body.innerHTML = '<p class="sfa-sp-none">Cette simulation n\u2019a pas de réglages : tout se fait à la souris, dans la scène.</p>'; return; }
  var none = body.querySelector(".sfa-sp-none"); if (none) none.remove();
  items.forEach(function (el) {
    var ph = document.createComment("sfa-studio-reglages"); el.parentNode.insertBefore(ph, el); body.appendChild(el);
    if (el.hasAttribute("data-sfa-studio-hide")) { el.removeAttribute("data-sfa-studio-hide"); ST.hid = ST.hid.filter(function (x) { return x !== el; }); }
    ST.moved.push([el, ph]);
  });
}
function panelRestore() {
  ST.moved.forEach(function (m) { if (m[1].parentNode) { m[1].parentNode.insertBefore(m[0], m[1]); m[1].remove(); } });
  ST.moved = [];
}
/* moteur commun : on cherche la largeur logique L qui remplit le mieux l'écran, puis on agrandit la colonne */
function studioEngine() {
  var host = ST.host, body = host.querySelector(".sim-body"), stage = body && body.querySelector(".stage"); if (!stage) return;
  Array.prototype.forEach.call(host.children, function (e) { if (e !== body && e !== ST.pan) hideEl(e); });
  Array.prototype.forEach.call(body.children, function (e) { if (e !== stage) hideEl(e); });
  ST.units = [unit(stage, ["width", "transform", "left", "top"])];
  var room = studioRoom(), best = null, all = [];
  [360, 400, 440, 480, 520, 560, 600, 640, 700, 760, 840, 920, 1000, 1100].forEach(function (L) {
    stage.style.setProperty("width", L + "px", "important"); fireResize();
    var H = stage.offsetHeight || 1, s = Math.min(room.w / L, room.h / H); all.push({ L: L, H: H, s: s, A: s * s * L * H });
  });
  var amax = Math.max.apply(null, all.map(function (o) { return o.A; }));
  /* à surface égale : de préférence sans réduire (s ≥ 1, textes lisibles), puis la largeur la plus proche de 640 */
  all.forEach(function (o) { if (o.A < amax * 0.97) return; var g = o.s >= 0.999, bg = best && best.s >= 0.999;
    if (!best || (g && !bg) || (g === bg && (g ? Math.abs(o.L - 640) < Math.abs(best.L - 640) : o.s > best.s))) best = o; });
  stage.style.setProperty("width", best.L + "px", "important");
  if (window.SFA) window.SFA.studioZoom = best.s;
  fireResize();
  var H = stage.offsetHeight || best.H, s = Math.min(room.w / best.L, room.h / H);
  if (window.SFA && Math.abs(s - best.s) > 0.01) { window.SFA.studioZoom = s; fireResize(); }
  stage.style.setProperty("left", Math.round(room.cx) + "px", "important"); stage.style.setProperty("top", Math.round(room.cy) + "px", "important");
  stage.style.setProperty("transform", "translate(-50%,-50%) scale(" + s.toFixed(4) + ")", "important");
}
/* pages de physique : la scène = les canevas visibles (ou le cadre qu'ils remplissent), agrandis à proportions égales */
/* pages de physique : la scène = les canevas visibles (ou le cadre qu'ils remplissent). Chacun est sorti du flux
   (position:fixed) et agrandi à proportions égales, à la même place relative que dans la page : la disposition
   (deux canevas côte à côte, l'un sous l'autre…) est gardée, et la page se redessine à la nouvelle taille. */
function studioPhys() {
  var host = ST.host, ctl = ".sh-tools,.sh-ctrl,.row,.fml,.info,.legend,.hint";
  ST.hid.forEach(function (e) { e.removeAttribute("data-sfa-studio-hide"); }); ST.hid = [];
  document.body.classList.remove("sfa-studio"); host.classList.remove("sfa-studio-host");     /* mesure dans la mise en page normale */
  var cand = Array.prototype.filter.call(host.querySelectorAll("canvas,svg"), function (c) {
    var r = c.getBoundingClientRect(); if (r.width < 120 || r.height < 80) return false;
    for (var p = c.parentElement; p && p !== host; p = p.parentElement) if (p.matches(ctl)) return false;
    return true;
  });
  var units = [];
  cand.forEach(function (c) {
    var u = c, r = c.getBoundingClientRect();
    /* un canevas qui remplit son cadre et le suit quand il grandit (three.js, position:absolute…) : c'est le cadre qu'on agrandit */
    while (u.parentElement && u.parentElement !== host) {
      var p = u.parentElement, q = p.getBoundingClientRect(), cs = getComputedStyle(p);
      var iw = q.width - parseFloat(cs.borderLeftWidth) - parseFloat(cs.borderRightWidth) - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      var ih = q.height - parseFloat(cs.borderTopWidth) - parseFloat(cs.borderBottomWidth) - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      if (!(Math.abs(iw - r.width) < 3 && Math.abs(ih - r.height) < 3)) break;
      var css = p.getAttribute("style"), h0 = u.getBoundingClientRect().height;
      p.style.setProperty("height", (q.height + 40) + "px", "important");
      var grows = u.getBoundingClientRect().height > h0 + 30;
      if (css == null) p.removeAttribute("style"); else p.setAttribute("style", css);
      if (!grows) break;
      u = p; r = q;
    }
    if (units.indexOf(u) < 0 && !units.some(function (v) { return v.contains(u); })) units = units.filter(function (v) { return !u.contains(v); }).concat([u]);
  });
  var rects = units.map(function (u) { return u.getBoundingClientRect(); });
  document.body.classList.add("sfa-studio"); host.classList.add("sfa-studio-host");
  /* ne restent visibles que les canevas de la scène ; leurs cadres intermédiaires deviennent transparents */
  units.forEach(function (u) {
    for (var n = u; n !== host && n.parentElement; n = n.parentElement) {
      Array.prototype.forEach.call(n.parentElement.children, function (e) {
        if (e === n || e === ST.pan || e.tagName === "SCRIPT" || e.tagName === "STYLE") return;
        if (!units.some(function (v) { return e === v || e.contains(v); })) hideEl(e);
      });
      if (n !== u && n.parentElement !== host) ghost(n.parentElement);
      if (n.parentElement === host) break;
    }
  });
  Array.prototype.forEach.call(host.children, function (e) {
    if (e.tagName === "SCRIPT" || e.tagName === "STYLE" || e === ST.pan) return;
    if (units.length ? !units.some(function (v) { return e === v || e.contains(v); }) : e.matches(ctl)) hideEl(e);
    else if (units.indexOf(e) < 0 && units.length) ghost(e);
  });
  if (!units.length) return;
  var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
  rects.forEach(function (r) { x0 = Math.min(x0, r.left); y0 = Math.min(y0, r.top); x1 = Math.max(x1, r.right); y1 = Math.max(y1, r.bottom); });
  var room = studioRoom(), k = Math.min(room.w / (x1 - x0), room.h / (y1 - y0));
  var ox = room.cx - (x1 - x0) * k / 2, oy = room.cy - (y1 - y0) * k / 2;
  ST.units = units.map(function (u, i) {
    var r = rects[i];
    var set = { position: "fixed", left: Math.round(ox + (r.left - x0) * k) + "px", top: Math.round(oy + (r.top - y0) * k) + "px",
      width: Math.floor(r.width * k) + "px", height: Math.floor(r.height * k) + "px", "max-width": "none", "max-height": "none", "min-width": "0", "min-height": "0", margin: "0", flex: "none", transform: "none" };
    var o = unit(u, Object.keys(set)); u.setAttribute("data-sfa-studio-unit", "");
    Object.keys(set).forEach(function (p) { u.style.setProperty(p, set[p], "important"); });
    return o;
  });
  fireResize();
}
/* propriétés posées sur un élément : on garde leurs valeurs d'origine pour les rendre telles quelles à la sortie */
function unit(el, props) { var prev = {}; props.forEach(function (p) { prev[p] = [el.style.getPropertyValue(p), el.style.getPropertyPriority(p)]; }); return { el: el, prev: prev, bare: !el.hasAttribute("style") }; }
function ghost(e) { if (!e.hasAttribute("data-sfa-studio-ghost")) { e.setAttribute("data-sfa-studio-ghost", ""); ST.gh.push(e); } }
/* un attribut plutôt qu'une classe : certaines pages réécrivent className (ex. gaz-piston) */
function hideEl(e) { if (!e.hasAttribute("data-sfa-studio-hide")) { e.setAttribute("data-sfa-studio-hide", ""); ST.hid.push(e); } }

/* coches dans la liste latérale */
function marks() {
  Array.prototype.forEach.call(document.querySelectorAll(".sfa-list ol a"), function (a) { if (!a.classList.contains("on") && seen(a.href)) a.classList.add("sh-seen"); });
}

function keys(prev, next) {
  document.addEventListener("keydown", function (ev) {
    if (ev.altKey || ev.ctrlKey || ev.metaKey || ev.shiftKey || document.fullscreenElement || ST.on) return;
    var t = ev.target, tag = t && t.tagName;
    if (tag === "INPUT" || tag === "SELECT" || tag === "TEXTAREA" || tag === "BUTTON" || (t && t.isContentEditable)) return;
    if (ev.key === "ArrowRight" && next) location.href = next;
    else if (ev.key === "ArrowLeft" && prev) location.href = prev;
  });
}

/* ---------- pages de physique autonomes ---------- */
function phys() {
  var P = window.SFA_PHYS; if (!P) return;
  var id = location.pathname.replace(/index\.html$/, "").replace(/\/$/, "").split("/").pop();
  var ci = -1, k = -1;
  P.chapitres.forEach(function (c, i) { c.sims.forEach(function (s, j) { if (s.id === id && ci < 0) { ci = i; k = j; } }); });
  if (ci < 0) return;                                   /* page hors carte (ex. exercices) : on ne touche à rien */
  var c = P.chapitres[ci], prev = c.sims[k - 1], next = c.sims[k + 1], nc = P.chapitres[ci + 1];
  var exo = c.exo != null ? "../exercices/#c=" + c.exo : null, kk = "&k=" + encodeURIComponent(c.id);
  document.body.classList.add("sh-phys", "simpage");
  document.body.style.setProperty("--acc", "#b42318"); document.body.style.setProperty("--acc-t", "#fdeceb");
  visit(location.href);
  var exs = null;
  if (c.exo != null) { var pr = load(), last = {}; (pr.attempts || []).forEach(function (a) { if (a.c === "physique-ba1" && a.ch === c.exo) last[a.k] = a; });
    var okN = 0, tN = 0; Object.keys(last).forEach(function (kk) { tN++; if (last[kk].ok) okN++; });
    var cn = pr.courses && pr.courses["physique-ba1"] && pr.courses["physique-ba1"].chN; if (tN) exs = { ok: okN, n: cn ? cn[c.exo] : 0 }; }
  strip({ cours: P.cours, ci: ci, n: P.chapitres.length, titre: c.t, cur: k, ex: exs,
          sims: c.sims.map(function (s) { return { href: "../" + s.id + "/", t: s.t }; }),
          theo: exo ? exo + "&v=theo" + kk : null, exos: exo ? exo + "&v=list" + kk : null });
  var host = $(".sfa-sim");
  tools(host);
  /* panneau de réglages : les rangées de commandes consécutives sont regroupées dans une carte */
  if (host) {
    var kids = Array.prototype.slice.call(host.children), run = [];
    var flush = function () {
      if (run.length) { var box = document.createElement("div"); box.className = "sh-ctrl"; box.innerHTML = "<h3>Réglages</h3>";
        run[0].parentNode.insertBefore(box, run[0]); run.forEach(function (r) { box.appendChild(r); }); }
      run = [];
    };
    kids.forEach(function (el) { if (el.classList && el.classList.contains("row")) run.push(el); else if (el.tagName !== "SCRIPT" || !run.length) flush(); });
    flush();
  }
  /* suite du parcours */
  if (host && !$(".sp-next")) {
    var nx = document.createElement("div"); nx.className = "sp-next";
    nx.innerHTML = (exo ? '<a class="sp-go" href="' + exo + '&v=theo' + kk + '"><small>Rappel</small><b>Théorie du chapitre</b></a>' +
                          '<a class="sp-go ex" href="' + exo + '&v=list' + kk + '"><small>S\'entraîner</small><b>Exercices du chapitre ★ → ★★★★★</b></a>' : "") +
      (next ? '<a class="sp-go nx" href="../' + next.id + '/" rel="next"><small>Simulation suivante →</small><b>' + esc(next.t) + "</b></a>"
            : nc ? '<a class="sp-go nx" href="../' + nc.sims[0].id + '/"><small>Chapitre suivant →</small><b>' + esc(nc.t) + "</b></a>" : "");
    host.parentNode.insertBefore(nx, host.nextSibling);
    if (prev) { var pv = document.createElement("a"); pv.className = "sp-prev"; pv.rel = "prev"; pv.href = "../" + prev.id + "/"; pv.textContent = "← " + prev.t; nx.parentNode.insertBefore(pv, nx.nextSibling); }
  }
  var list = $(".sfa-list");
  if (list && !list.querySelector(".sp-chap")) { var ch = document.createElement("div"); ch.className = "sp-chap"; ch.innerHTML = '<a href="../#' + c.id + '">Tout le chapitre ' + (ci + 1) + " →</a>"; list.appendChild(ch); }
  marks();
  keys(prev ? "../" + prev.id + "/" : null, next ? "../" + next.id + "/" : null);
}

/* ---------- pages du moteur commun (appelé par sim-page.js ; il gère déjà flèches et suite du parcours) ---------- */
function engine(o) {
  visit(location.href);
  /* exercices réussis du chapitre (même identifiant de cours que sfa-progress : chemin du dossier du cours) */
  var parent = location.pathname.replace(/index\.html$/, "").replace(/\/$/, "").split("/").slice(0, -1);
  var cid = o.cid || parent.slice(-3).filter(function (x) { return x && x !== "simulation-test"; }).join("-");
  var pr = load(), last = {}, exs = null; (pr.attempts || []).forEach(function (a) { if (a.c === cid && a.ch === o.ci) last[a.k] = a; });
  var okN = 0, tN = 0; Object.keys(last).forEach(function (kk) { tN++; if (last[kk].ok) okN++; });
  var cn = pr.courses && pr.courses[cid] && pr.courses[cid].chN; if (tN) exs = { ok: okN, n: cn ? cn[o.ci] : 0 };
  strip({ cours: o.cours, ci: o.ci, n: o.n, titre: o.titre, cur: o.cur, sims: o.sims, theo: o.theo, exos: o.exos, ex: exs, visuels: o.visuels });
  tools(o.host || $(".simhost"));
  marks();
}

window.SFASHELL = { engine: engine, visit: visit, seen: seen, load: load, save: save, key: keyOf };
window.SFASTUDIO = { get on() { return ST.on; }, get reglages() { return ST.pOpen; }, enter: studioEnter, exit: studioExit, layout: studioLayout, toggleReglages: panelToggle };
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", phys); else phys();
})();
