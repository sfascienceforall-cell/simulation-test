/* SFA · habillage commun des pages de simulation — novembre 2026.
   - Pages de physique autonomes : chargé avec ../phys-meta.js (window.SFA_PHYS) ; s'installe tout seul.
   - Pages du moteur commun : kit/sim-page.js appelle SFASHELL.engine({...}) après avoir construit la page.
   Ajoute (sans rien retirer) : bandeau du chapitre (n / N, progression, onglets Simulations · Théorie · Exercices),
   barre d'outils (plein écran, recommencer, mode cinéma), panneau de réglages, simulation suivante / précédente, flèches du clavier,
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
    '<button type="button" data-a="st" title="Mode cinéma : la scène seule, en grand, au format du reel, avec enregistrement de la vidéo. Échap pour sortir.">' + ICO_ST + '<span class="tx"> Cinéma</span></button>' + "</span>";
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

/* ---------- mode cinéma (ex-mode studio, 11/12/2026 ; refait le 31/12/2026) : la scène seule, pour filmer les reels ----------
   Entrée : bouton « Cinéma » de la barre d'outils, ou ?cinema (?studio marche toujours) dans l'adresse. Sortie : Échap ou ✕.
   Format : ?cinema=9x16 | 4x5 | 1x1 | 16x9 (rien = dernier choix). ?studio=reglages ou ?cinema=reglages ouvre les réglages.
   Pour les simulations, rien ne change de nom : body.sfa-studio, SFA.studio === true (window.SFASTUDIO.on), et l'événement
   « sfa-studio » sur window (detail.on) à chaque changement. Rien de tout ceci n'agit tant que le mode n'est pas activé.
   - pages du moteur commun : la colonne .stage garde une largeur logique L (choisie pour remplir le cadre) et est agrandie
     par transform ; SFA.studioZoom donne l'agrandissement (le moteur affine ses canevas et corrige la souris) ;
   - pages de physique : les canevas (ou leur cadre) reçoivent une vraie taille plus grande, à proportions égales,
     et la page se redessine à son événement resize : la souris reste juste sans rien changer à leur code ;
   - enregistrement : chaque image est recomposée (fond, scène, titre, clics) dans un canevas caché au format choisi,
     filmé par captureStream + MediaRecorder. L'interface, le curseur et les repères n'y sont jamais. */
var ICO_ST = '<svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" style="display:block"><rect x="1" y="3.5" width="10" height="9" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M11 7l4-2.2v6.4L11 9z" fill="currentColor"/></svg>';
var ICO_RG = '<svg width="15" height="15" viewBox="0 0 16 16" aria-hidden="true" style="display:block;flex:none"><path d="M1.5 4h3.2M8.3 4h6.2M1.5 8h7.2M12.3 8h2.2M1.5 12h1.7M6.8 12h7.7" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="6.5" cy="4" r="1.8" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="10.5" cy="8" r="1.8" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="5" cy="12" r="1.8" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>';
function ico(d) { return '<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" style="display:block;flex:none" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">' + d + "</svg>"; }
var ICO_RE = ico('<path d="M13.2 8a5.2 5.2 0 1 1-1.6-3.7"/><path d="M13.4 1.8v3h-3"/>'), ICO_OP = ico('<path d="M2 5V3.2A1.2 1.2 0 0 1 3.200 2H5M11 2h1.800A1.200 1.200 0 0 1 14 3.200V5M14 11v1.800a1.200 1.200 0 0 1-1.200 1.200H11M5 14H3.200A1.200 1.200 0 0 1 2 12.800V11"/><circle cx="8" cy="8" r="1.600"/>'),
    ICO_FS = ico('<path d="M2 6V2h4M10 2h4v4M14 10v4h-4M6 14H2v-4"/>'), ICO_X = ico('<path d="M3.500 3.500l9 9M12.500 3.500l-9 9"/>');
var FMT = { plein: { t: "Plein écran", s: "Plein", r: 0 }, "9x16": { t: "9:16", n: "reel, story, TikTok", r: 9 / 16, out: [1080, 1920] }, "4x5": { t: "4:5", n: "publication Instagram", r: 4 / 5, out: [1080, 1350] },
            "1x1": { t: "1:1", n: "carré", r: 1, out: [1080, 1080] }, "16x9": { t: "16:9", n: "YouTube, paysage", r: 16 / 9, out: [1920, 1080] } };
var FMTS = ["plein", "9x16", "4x5", "1x1", "16x9"], ZONES = { h: 0.14, b: 0.20, d: 0.12 };   /* zones cachées par l'interface d'Instagram et de TikTok en 9:16 */
var CLE_CINE = "sfa_cinema_v1";
var SET = { fmt: "plein", titre: false, sign: false, rep: false, clics: false, cr: true, dur: 0 };
(function () { try { var p = JSON.parse(localStorage.getItem(CLE_CINE) || "null"); if (p) Object.keys(SET).forEach(function (k) { if (typeof p[k] === typeof SET[k]) SET[k] = p[k]; }); } catch (e) {} if (!FMT[SET.fmt]) SET.fmt = "plein"; })();
function saveSet() { try { localStorage.setItem(CLE_CINE, JSON.stringify(SET)); } catch (e) {} }
var RAF = window.requestAnimationFrame.bind(window), CAF = window.cancelAnimationFrame.bind(window);
var CALME = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
var ST = { on: false, host: null, eng: false, units: [], hid: [], gh: [], anc: [], bar: null, busy: false, t: 0,
           pan: null, pOpen: false, pFold: false, moved: [], pH: 0,
           bg: null, ov: null, fr: null, room: null, clair: [], hq: 0, dpr: null, pop: null, aide: null, nu: false, rec: null, gel: null, fx: [], tc: 0, th: 0 };
function paramFmt() { var m = /(?:^|[?&])cinema=([^&]*)/.exec(location.search); if (!m) return null;
  var v = ""; try { v = decodeURIComponent(m[1]).toLowerCase().replace(/[:\/\-*]/g, "x"); } catch (e) {} return FMT[v] ? v : null; }
function studioWanted() { return /(^|[?&])(studio|cinema)(=|&|$)/.test(location.search); }
function reglagesWanted() { return /(^|[?&])(studio|cinema)=reglages(&|$)/.test(location.search); }
function studioInit(host) {
  if (ST.host) return;
  ST.host = host; ST.eng = !!host.querySelector(".sim-body > .stage");
  window.addEventListener("keydown", cineKey, true);
  window.addEventListener("resize", function () { if (!ST.on || ST.busy) return; clearTimeout(ST.t); ST.t = setTimeout(studioLayout, 120); });
  if (studioWanted()) setTimeout(studioEnter, 30);
}
function fireResize() { ST.busy = true; try { window.dispatchEvent(new Event("resize")); } catch (e) {} ST.busy = false; }
/* adresse : ?studio… reste tel quel ; le format choisi s'écrit en ?cinema=9x16 ; tout est retiré à la sortie */
function studioUrl(on) {
  try { var u = new URL(location.href), q = u.search.replace(/^\?/, "").split("&").filter(Boolean);
    var regl = q.indexOf("cinema=reglages") >= 0, old = q.some(function (p) { return /^studio(=|$)/.test(p); });
    q = q.filter(function (p) { return !/^cinema(=|$)/.test(p) && (on || !/^studio(=|$)/.test(p)); });
    if (on) { if (SET.fmt !== "plein") q.push("cinema=" + SET.fmt); else if (!old && !regl) q.push("cinema"); if (regl && !old) q.push("cinema=reglages"); }
    u.search = q.length ? "?" + q.join("&") : "";
    if (u.href !== location.href) history.replaceState(history.state, "", u.href); } catch (e) {}
}
function studioSignal() {
  if (window.SFA) { window.SFA.studio = ST.on; if (!ST.on) window.SFA.studioZoom = 0; }
  try { window.dispatchEvent(new CustomEvent("sfa-studio", { detail: { on: ST.on } })); } catch (e) {}
}
function mine(e) { return e === ST.pan || e === ST.bg || e === ST.ov; }
function dock() { return (document.documentElement.clientWidth || window.innerWidth) < 760; }   /* téléphone : barre fixe en haut, la scène commence dessous */

/* ---------- barre, options, aide ---------- */
function studioBar() {
  if (ST.bar) return;
  var b = document.createElement("div"); b.className = "sfa-studio-bar"; b.setAttribute("role", "toolbar"); b.setAttribute("aria-label", "Mode cinéma");
  function bt(a, cls, ic, tx, tip) { return '<button type="button" data-a="' + a + '" class="' + cls + '" title="' + tip + '" aria-label="' + tip + '">' + ic + (tx ? "<span>" + tx + "</span>" : "") + "</button>"; }
  b.innerHTML = bt("rg", "rg", ICO_RG, "Réglages", "Réglages de la simulation : curseurs, choix et valeurs") +
    '<span class="sfa-cine-seg" role="group" aria-label="Format du cadre">' + segFmt() + "</span>" +
    bt("op", "tx", ICO_OP, "Options", "Format, titre, repères, clics, durée de la vidéo") +
    bt("re", "tx re", ICO_RE, "Relancer", "Relancer la démo (R)") +
    (recOk() ? bt("rec", "rec", '<i class="pt"></i>', "Enregistrer", "Enregistrer la scène en vidéo (E)") : "") +
    (document.fullscreenEnabled ? bt("fs", "fs", ICO_FS, "", "Plein écran du navigateur") : "") + bt("ai", "ai", "<b>?</b>", "", "Raccourcis du clavier (?)") + bt("x", "x", ICO_X, "", "Quitter le mode cinéma (Échap)");
  b.addEventListener("click", function (e) { var t = e.target.closest("button"); if (!t) return;
    if (e.detail) t.blur();                                       /* clic de souris : la touche Espace reste à la simulation */
    var a = t.dataset.a;
    if (t.dataset.f) setFmt(t.dataset.f);
    else if (a === "x") studioExit();
    else if (a === "rg") { popClose(); panelToggle(!ST.pOpen); }
    else if (a === "re") relancer();
    else if (a === "op") popToggle();
    else if (a === "ai") aideToggle();
    else if (a === "rec") recToggle();
    else if (a === "fs") { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen().catch(function () {}); } });
  document.body.appendChild(b); ST.bar = b; barSync();
  /* ordinateur : la barre s'efface après 2 s ; elle revient quand la souris va en haut de l'écran ou dans le noir autour du cadre.
     Le curseur, lui, disparaît après 1,5 s sans bouger. */
  ST.show = function () { b.classList.add("vis"); clearTimeout(ST.th); ST.th = setTimeout(function hide() {
    if (ST.pop || ST.aide || b.matches(":hover")) { ST.th = setTimeout(hide, 1000); return; } b.classList.remove("vis"); }, 2000); };
  ST.near = function (ev) {
    document.body.classList.remove("sfa-cine-nocursor"); clearTimeout(ST.tc);
    ST.tc = setTimeout(function () { if (ST.on && !ST.pop && !ST.aide) document.body.classList.add("sfa-cine-nocursor"); }, 1500);
    var f = ST.fr; if (ev.clientY < 76 || (f && SET.fmt !== "plein" && (ev.clientX < f.x || ev.clientX > f.x + f.w))) ST.show(); };
  ST.down = function (ev) { ST.near(ev);
    if (ST.pop && !ST.pop.contains(ev.target) && !b.contains(ev.target)) popClose();
    if (ST.aide && !ST.aide.contains(ev.target) && !b.contains(ev.target)) aideToggle(false);
    if (ST.nu && ev.pointerType !== "mouse" && !ST.units.some(function (u) { return u.el.contains(ev.target); })) nuToggle(false);
    fxDown(ev); };
  document.addEventListener("pointermove", ST.near, true); document.addEventListener("pointerdown", ST.down, true);
  document.addEventListener("pointermove", fxMove, true); document.addEventListener("pointerup", fxUp, true); document.addEventListener("pointercancel", fxUp, true);
  ST.show(); ST.tc = setTimeout(function () { if (ST.on) document.body.classList.add("sfa-cine-nocursor"); }, 1500);
}
function segFmt() { return FMTS.map(function (f) { var r = FMT[f].r || 1.5, w = r >= 1 ? 13 : Math.round(13 * r), h = r >= 1 ? Math.round(13 / r) : 13;
  return '<button type="button" data-f="' + f + '" title="' + (f === "plein" ? "Tout l'écran" : "Cadre " + FMT[f].t + " : " + FMT[f].n) + ' (F : format suivant)"><i style="width:' + w + "px;height:" + h + 'px"></i>' + (FMT[f].s || FMT[f].t) + "</button>"; }).join(""); }
function barSync() {
  [ST.bar, ST.pop].forEach(function (z) { if (z) Array.prototype.forEach.call(z.querySelectorAll("[data-f]"), function (t) { var on = t.dataset.f === SET.fmt; t.classList.toggle("on", on); t.setAttribute("aria-pressed", on ? "true" : "false"); }); });
  if (ST.bar) { var rg = ST.bar.querySelector('[data-a="rg"]'); rg.classList.toggle("on", ST.pOpen); rg.setAttribute("aria-pressed", ST.pOpen ? "true" : "false");
    var op = ST.bar.querySelector('[data-a="op"]'); op.classList.toggle("on", !!ST.pop); op.setAttribute("aria-expanded", ST.pop ? "true" : "false"); op.querySelector("span").textContent = dock() ? FMT[SET.fmt].s || FMT[SET.fmt].t : "Options"; }
  if (ST.pop) { Array.prototype.forEach.call(ST.pop.querySelectorAll("[data-o]"), function (t) { t.checked = !!SET[t.dataset.o]; if (t.dataset.o === "rep") { t.disabled = SET.fmt !== "9x16"; t.closest("label").classList.toggle("off", t.disabled); } });
    Array.prototype.forEach.call(ST.pop.querySelectorAll("[data-d]"), function (t) { var on = +t.dataset.d === SET.dur; t.classList.toggle("on", on); t.setAttribute("aria-pressed", on ? "true" : "false"); }); }
}
function popToggle() { if (ST.pop) { popClose(); return; } aideToggle(false);
  var p = document.createElement("div"); p.className = "sfa-cine-pop"; p.setAttribute("role", "group"); p.setAttribute("aria-label", "Options du mode cinéma");
  function op(k, t, s) { return '<label class="op"><span>' + t + (s ? "<small>" + s + "</small>" : "") + '</span><input type="checkbox" role="switch" data-o="' + k + '"></label>'; }
  p.innerHTML = '<div class="gr fm"><h4>Format</h4><div class="sfa-cine-seg">' + segFmt() + "</div></div>" +
    '<div class="gr"><h4>À l\'image</h4>' + op("titre", "Titre de la simulation") + op("sign", "Signature SFA") + op("clics", "Montrer les clics", "un rond doux là où tu cliques") + "</div>" +
    '<div class="gr"><h4>Aide au cadrage</h4>' + op("rep", "Repères Instagram et TikTok", "en 9:16, jamais dans la vidéo") + "</div>" +
    (recOk() ? '<div class="gr"><h4>Vidéo</h4><div class="sfa-cine-seg du">' + [[0, "Libre"], [15, "15 s"], [30, "30 s"], [60, "60 s"]].map(function (d) { return '<button type="button" data-d="' + d[0] + '">' + d[1] + "</button>"; }).join("") + "</div>" + op("cr", "Compte à rebours 3, 2, 1") + "</div>" : "") +
    '<button type="button" class="nu" data-a="nu">Cacher toute l\'interface</button>';
  p.addEventListener("click", function (e) { var t = e.target.closest("button"); if (!t) return; if (e.detail) t.blur();
    if (t.dataset.f) setFmt(t.dataset.f); else if (t.dataset.d) { SET.dur = +t.dataset.d; saveSet(); barSync(); } else if (t.dataset.a === "nu") nuToggle(true); });
  p.addEventListener("change", function (e) { var k = e.target.dataset.o; if (k) optSet(k, e.target.checked); });
  document.body.appendChild(p); ST.pop = p; popPlace(); barSync();
}
function popPlace() { if (!ST.pop || !ST.bar) return; var b = ST.bar.getBoundingClientRect(), col = ST.bar.classList.contains("col");
  ST.pop.style.top = (col ? 12 : Math.round(b.bottom + 8)) + "px"; ST.pop.style.right = col ? Math.round(ST.vw - b.left + 8) + "px" : ""; ST.pop.style.maxHeight = "calc(100vh - " + (col ? 24 : Math.round(b.bottom + 20)) + "px)"; }
function popClose() { if (ST.pop) { ST.pop.remove(); ST.pop = null; barSync(); if (ST.show) ST.show(); } }
function optSet(k, v) { SET[k] = v == null ? !SET[k] : !!v; saveSet(); barSync(); if (k === "titre" || k === "sign" || k === "rep") studioLayout(); }
function aideToggle(on) {
  if (on == null) on = !ST.aide; if (!on) { if (ST.aide) { ST.aide.remove(); ST.aide = null; } return; } if (ST.aide) return; popClose();
  var d = document.createElement("div"); d.className = "sfa-cine-aide"; d.setAttribute("role", "dialog"); d.setAttribute("aria-label", "Raccourcis du clavier");
  d.innerHTML = "<h4>Raccourcis</h4><dl>" + [["R", "Relancer la démo"], ["Espace", "Pause, reprise"], ["F", "Format suivant"], ["T", "Titre"], ["G", "Repères 9:16"], ["C", "Montrer les clics"]].concat(recOk() ? [["E", "Enregistrer, arrêter"]] : [], [["H", "Cacher l'interface"], ["Échap", "Quitter"]])
    .map(function (r) { return "<div><dt><kbd>" + r[0] + "</kbd></dt><dd>" + r[1] + "</dd></div>"; }).join("") + "</dl>";
  d.addEventListener("click", function () { aideToggle(false); });
  document.body.appendChild(d); ST.aide = d;
}
function toast(html, ms) {
  var o = document.querySelector(".sfa-cine-toast"); if (o) o.remove(); if (!html) return null;
  var d = document.createElement("div"); d.className = "sfa-cine-toast"; d.setAttribute("role", "status"); d.innerHTML = html; document.body.appendChild(d);
  setTimeout(function () { d.classList.add("fin"); setTimeout(function () { d.remove(); }, 400); }, ms || 1800); return d;
}
function setFmt(f) { if (!FMT[f] || ST.rec) return; SET.fmt = f; saveSet(); if (!ST.on) return; studioUrl(true); barSync(); studioLayout(); popPlace(); }
/* H : plus rien d'autre que l'image (ni barre, ni cadre, ni repères, ni réglages) */
function nuToggle(on) { if (on == null) on = !ST.nu; if (on === ST.nu) return; popClose(); aideToggle(false);
  if (on) ST.nuP = ST.pOpen; ST.nu = on; document.body.classList.toggle("sfa-cine-nu", on);
  if (ST.nuP) panelToggle(!on); else studioLayout();
  if (on) toast(dock() ? "Interface cachée. Touche le noir autour de la scène pour la retrouver." : "Interface cachée. Touche <b>H</b> pour la retrouver.", 1700); else if (ST.show) ST.show(); }

/* ---------- clavier ---------- */
function saisie(t) { if (!t || !t.tagName) return false; if (t.isContentEditable || t.tagName === "TEXTAREA" || t.tagName === "SELECT") return true;
  return t.tagName === "INPUT" && !/^(range|checkbox|radio|button|submit|reset|color)$/i.test(t.type); }
function cineKey(ev) {
  if (!ST.on || ev.altKey || ev.ctrlKey || ev.metaKey) return;
  var t = ev.target, k = ev.key, done = true;
  if (k === "Escape") { if (document.fullscreenElement) return;
    if (ST.aide) aideToggle(false); else if (ST.pop) popClose(); else if (ST.rec) recToggle(); else if (ST.nu) nuToggle(false); else if (ST.pOpen) panelToggle(false); else studioExit(); }
  else if (saisie(t)) return;
  else if (k === "ArrowLeft" || k === "ArrowRight") { if (t === document.body || t === document.documentElement || (t.tagName === "BUTTON")) ev.stopImmediatePropagation(); return; }   /* pas de changement de page */
  else if (ev.repeat) return;
  else if (k === " ") { if (/^(BUTTON|A|INPUT|SUMMARY)$/.test(t.tagName) && t.type !== "range" && t.matches(":focus-visible")) return; pause(); }
  else switch (k.toLowerCase()) {
    case "r": relancer(); break;
    case "f": setFmt(FMTS[(FMTS.indexOf(SET.fmt) + 1) % FMTS.length]); if (!ST.rec) toast("<b>" + FMT[SET.fmt].t + "</b>", 900); break;
    case "t": if (!ST.rec) optSet("titre"); break;
    case "g": if (SET.fmt === "9x16") optSet("rep"); else toast("Les repères servent au format <b>9:16</b> (touche F).", 1600); break;
    case "c": optSet("clics"); toast(SET.clics ? "Clics montrés" : "Clics cachés", 900); break;
    case "e": if (recOk()) recToggle(); break;
    case "h": nuToggle(); break;
    case "?": aideToggle(); break;
    default: done = false; }
  if (done) { ev.preventDefault(); ev.stopImmediatePropagation(); }
}

/* ---------- relancer, pause ---------- */
function plat(t) { return String(t || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9❚⏸]+/g, " ").trim(); }
function boutons() { return Array.prototype.filter.call(ST.host.querySelectorAll("button,[role=button]"), function (b) { if (b.disabled || b.closest(".sh-tools,.sfa-sp-h,.sfa-cine-ov")) return false;
  for (var p = b; p && p !== ST.host; p = p.parentElement) if (p.style.display === "none" || p.hidden) return false; return true; }); }
/* le bouton de la page qui remet la démo au début : « Relancer la démo », sinon « Démo », « Rejouer… », « Recommencer » */
function relBtn() {
  var best = null, bn = 0;
  boutons().forEach(function (b) { var t = plat(b.textContent) || plat(b.title || b.getAttribute("aria-label")), n = 0;
    if (/automatiquement|en boucle/.test(t)) return;
    if (/^(relancer|rejouer|revoir|reprendre|recommencer)( \S+)? demo/.test(t)) n = 100; else if (/^(demo|demonstration)( automatique)?$/.test(t)) n = 80;
    else if (/^(rejouer|relancer)\b/.test(t)) n = 60; else if (/^recommencer\b/.test(t)) n = 50; else if (/^(replacer|reinitialiser|remettre a zero|revenir au depart)\b/.test(t)) n = 30;
    if (n > bn) { bn = n; best = b; } });
  return best;
}
function relancer(film) { var b = relBtn(); if (ST.gel) degel();
  if (b) { b.click(); return true; }
  if (!film && !ST.rec) location.reload();                         /* pas de démo à relancer : la page repart du début, toujours en mode cinéma */
  return false; }
/* Espace : le bouton pause de la page s'il existe ; sinon on fige ses images, comme quand on change d'onglet */
function pause() {
  if (ST.gel) { degel(); toast("Reprise", 700); return; }
  var b = boutons().filter(function (x) { return /(^|\s)(pause|❚❚|⏸)/.test(plat(x.textContent)) || /^(reprendre|lecture)$/.test(plat(x.textContent)); })[0];
  if (b) { b.click(); return; }
  var g = { q: [], raf: window.requestAnimationFrame, caf: window.cancelAnimationFrame }; ST.gel = g;
  window.requestAnimationFrame = function (f) { g.q.push(f); return -g.q.length; };
  window.cancelAnimationFrame = function (id) { if (id < 0) g.q[-id - 1] = null; else CAF(id); };
  toast("Pause : <b>Espace</b> pour reprendre", 1100);
}
function degel() { var g = ST.gel; if (!g) return; ST.gel = null; var ids = [];
  window.requestAnimationFrame = g.raf;
  g.q.forEach(function (f, i) { if (f) ids[i] = RAF(f); });
  window.cancelAnimationFrame = function (id) { if (id < 0) { if (ids[-id - 1]) CAF(ids[-id - 1]); } else CAF(id); }; }
/* ---------- entrée, sortie, mise en page ---------- */
function studioEnter() {
  if (ST.on || !ST.host) return;
  if (document.fullscreenElement === ST.host) { document.exitFullscreen().then(studioEnter, function () {}); return; }
  var pf = paramFmt(); if (pf) SET.fmt = pf;
  ST.on = true; studioUrl(true);
  document.body.classList.add("sfa-studio", "sfa-cine"); ST.host.classList.add("sfa-studio-host");
  /* un ancêtre transformé fausserait position:fixed : on le neutralise le temps du mode cinéma */
  for (var a = ST.host.parentElement; a && a !== document.body; a = a.parentElement) {
    var cs = getComputedStyle(a);
    if (cs.transform !== "none" || cs.filter !== "none" || /paint|layout|strict|content/.test(cs.contain || "") || cs.willChange.indexOf("transform") >= 0) {
      ST.anc.push([a, a.getAttribute("style")]); a.style.setProperty("transform", "none", "important"); a.style.setProperty("filter", "none", "important");
      a.style.setProperty("contain", "none", "important"); a.style.setProperty("will-change", "auto", "important"); a.style.setProperty("animation", "none", "important"); }
  }
  ST.pOpen = reglagesWanted(); ST.pFold = false; ST.pH = 0; ST.nu = false;
  decor(); studioBar(); studioSignal(); studioLayout();
  /* entrée en fondu : noir, puis le décor et la scène */
  if (!CALME) { ST.host.classList.add("sfa-cine-in"); setTimeout(function () { if (ST.host) ST.host.classList.remove("sfa-cine-in"); }, 900); }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (ST.on && SET.titre && !ST.rec) studioLayout(); });
}
function studioExit() {
  if (!ST.on) return;
  if (ST.rec) recStop(true);
  degel(); popClose(); aideToggle(false); toast(null);
  ST.on = false; studioUrl(false); clearTimeout(ST.t);
  if (document.fullscreenElement) document.exitFullscreen().catch(function () {});
  panelRestore(); ST.pOpen = false; if (ST.pan) { ST.pan.remove(); ST.pan = null; }
  studioReset(); ST.host.classList.remove("sfa-cine-in");
  ST.hid.forEach(function (e) { e.removeAttribute("data-sfa-studio-hide"); }); ST.hid = [];
  ST.anc.forEach(function (p) { if (p[1] == null) p[0].removeAttribute("style"); else p[0].setAttribute("style", p[1]); }); ST.anc = [];
  document.body.classList.remove("sfa-studio", "sfa-cine", "sfa-cine-nu", "sfa-cine-nocursor"); ST.host.classList.remove("sfa-studio-host");
  if (ST.bar) { document.removeEventListener("pointermove", ST.near, true); document.removeEventListener("pointerdown", ST.down, true);
    document.removeEventListener("pointermove", fxMove, true); document.removeEventListener("pointerup", fxUp, true); document.removeEventListener("pointercancel", fxUp, true);
    clearTimeout(ST.tc); clearTimeout(ST.th); ST.bar.remove(); ST.bar = null; }
  if (ST.bg) { ST.bg.remove(); ST.bg = null; } if (ST.ov) { ST.ov.remove(); ST.ov = null; } ST.fx = []; ST.fr = null;
  studioSignal(); fireResize();
}
/* finesse des canevas : beaucoup de pages lisent devicePixelRatio à chaque mise à la taille ; on leur en annonce un plus grand
   quand la scène est agrandie ou filmée, et on remet le vrai à la sortie */
function setDpr(v) {
  try { if (!v) { if (ST.dpr) { Object.defineProperty(window, "devicePixelRatio", ST.dpr); ST.dpr = null; } return true; }
    if (!ST.dpr) { var d = Object.getOwnPropertyDescriptor(window, "devicePixelRatio"); if (!d || !d.configurable) return false; ST.dpr = d; }
    Object.defineProperty(window, "devicePixelRatio", { configurable: true, enumerable: true, get: function () { return v; }, set: function () {} }); return true; } catch (e) { return false; }
}
/* tailles posées par le mode cinéma : retirées avant chaque nouvelle mesure et à la sortie */
function studioReset() {
  if (window.SFA) window.SFA.studioZoom = 0;
  setDpr(0);
  ST.clair.forEach(function (e) { e.removeAttribute("data-sfa-cine-clair"); }); ST.clair = [];
  ST.gh.forEach(function (e) { e.removeAttribute("data-sfa-studio-ghost"); }); ST.gh = [];
  ST.units.forEach(function (u) { u.el.removeAttribute("data-sfa-studio-unit");
    Object.keys(u.prev).forEach(function (p) { var v = u.prev[p]; if (v[0]) u.el.style.setProperty(p, v[0], v[1]); else u.el.style.removeProperty(p); });
    if (u.bare && u.el.getAttribute("style") === "") u.el.removeAttribute("style"); });
  ST.units = [];
}
/* le décor : un canevas de fond (derrière la scène) et un calque transparent (devant : titre, signature, cadre, repères, clics) */
function decor() {
  var bg = document.createElement("div"); bg.className = "sfa-cine-bg"; bg.setAttribute("aria-hidden", "true"); bg.innerHTML = "<canvas></canvas><i></i>"; ST.host.appendChild(bg); ST.bg = bg; ST.bgc = bg.firstChild;
  var gr = bg.lastChild, u = 180 * 1.3; gr.style.backgroundImage = "url(" + grainTile().toDataURL() + ")"; gr.style.backgroundSize = u + "px " + u + "px";
  var ov = document.createElement("div"); ov.className = "sfa-cine-ov"; ov.setAttribute("aria-hidden", "true");
  ov.innerHTML = '<div class="sfa-cine-titre"></div><div class="sfa-cine-sign">SFA</div><canvas class="sfa-cine-fx"></canvas><div class="sfa-cine-cadre"></div>' +
    '<div class="sfa-cine-rep"><div class="z h"><span>Caché par l\'interface : 14 %</span></div><div class="z b"><span>Caché par la légende : 20 %</span></div><div class="z d"></div></div><div class="sfa-cine-cr"></div>';
  ov.querySelector(".sfa-cine-titre").textContent = titreSim(); ST.host.appendChild(ov); ST.ov = ov;
  var last = -1e9;
  RAF(function tour(now) { if (!ST.on || ST.bg !== bg) return; RAF(tour);
    var pas = CALME ? 1e12 : ST.rec ? 160 : 50; if (now - last >= pas || ST.bgSale) { last = now; ST.bgSale = false; bgEcran(now / 1000);
      if (!CALME) { var k = Math.floor(now / 83); gr.style.transform = "translate(" + -((k * 73) % u) + "px," + -((k * 127) % u) + "px)"; } } });
}
function titreSim() { var h = $(".sfa-titlecard h1") || $("h1"); return (h ? h.textContent : document.title.split("·")[0]).replace(/\s+/g, " ").trim().replace(/ ([:;?!»])/g, "\u00a0$1").replace(/« /g, "«\u00a0"); }
function box(e, x, y, w, h) { e.style.left = x + "px"; e.style.top = y + "px"; e.style.width = w + "px"; e.style.height = h + "px"; }
/* place laissée à la scène : l'écran, moins la barre (téléphone) et le panneau de réglages, puis le cadre au format choisi,
   puis, dans le cadre, la place du titre et de la signature */
function studioRoom() {
  var d = document.documentElement, vw = d.clientWidth || window.innerWidth, vh = d.clientHeight || window.innerHeight, top = dock() && !ST.nu ? 62 : 0;
  var w = vw, h = vh - top;
  if (ST.pOpen) { var g = panelGeom(vw, vh); if (g.land) w = vw - g.w - 24; else h = vh - top - g.h; }
  var F = FMT[SET.fmt], f = { x: 0, y: top, w: w, h: h }, plein = !F.r;
  if (!plein) { var m = dock() ? 6 : 10, fw = Math.min(w - 2 * m, (h - 2 * m) * F.r), fh = fw / F.r; f = { x: Math.round((w - fw) / 2), y: Math.round(top + (h - fh) / 2), w: Math.round(fw), h: Math.round(fh) }; }
  ST.fr = f; ST.vw = vw; ST.vh = vh;
  var haut = f.h > f.w * 1.05, reel = SET.fmt === "9x16", pad = Math.round(Math.max(8, Math.min(f.w, f.h) * 0.025)), y0 = pad, y1 = f.h - pad;
  if (ST.ov) {
    var ti = ST.ov.querySelector(".sfa-cine-titre"), si = ST.ov.querySelector(".sfa-cine-sign"), ca = ST.ov.querySelector(".sfa-cine-cadre"), re = ST.ov.querySelector(".sfa-cine-rep");
    ti.style.display = SET.titre ? "" : "none"; si.style.display = SET.sign ? "" : "none";
    if (SET.titre) {
      var fs = haut ? f.w * 0.066 : SET.fmt === "1x1" ? f.w * 0.05 : Math.min(f.w * 0.032, f.h * 0.06), tw = f.w * (haut ? 0.76 : 0.86), ty = reel ? f.h * (ZONES.h + 0.008) : f.h * 0.04;
      ti.style.width = tw + "px"; ti.style.left = f.x + (f.w - tw) / 2 + "px"; ti.style.top = f.y + ty + "px";
      for (var i = 0; i < 9; i++) { ti.style.fontSize = fs.toFixed(2) + "px"; if (ti.offsetHeight <= fs * 2.6 || i === 8) break; fs *= 0.93; }     /* deux lignes au plus */
      y0 = Math.round(ty + ti.offsetHeight + f.h * 0.018);
      if (reel && !ST.large) y1 = Math.round(f.h * (1 - ZONES.b));
    }
    if (SET.sign) { var ss = Math.max(9, Math.min(f.w, f.h) * 0.026); si.style.fontSize = ss.toFixed(2) + "px"; si.style.width = f.w + "px"; si.style.left = f.x + "px";
      var sy = reel && !ST.large ? f.h * (1 - ZONES.b) - ss * 1.7 : f.h - ss * 2.3; si.style.top = f.y + sy + "px"; y1 = Math.min(y1, Math.round(sy - ss * 0.7)); }
    ca.style.display = plein ? "none" : ""; box(ca, f.x, f.y, f.w, f.h);
    re.style.display = reel && SET.rep ? "" : "none"; box(re, f.x, f.y, f.w, f.h);
    var fx = ST.ov.querySelector(".sfa-cine-fx"), q = Math.min(2, window.devicePixelRatio || 1); box(fx, 0, 0, vw, vh); fx.width = Math.round(vw * q); fx.height = Math.round(vh * q);
  }
  if (ST.bg) { var b = plein ? { x: 0, y: 0, w: vw, h: vh } : f; ST.bgr = b; box(ST.bg, b.x, b.y, b.w, b.h); var z = Math.min(1, 340 / Math.max(b.w, b.h)); ST.bgc.width = Math.max(2, Math.round(b.w * z)); ST.bgc.height = Math.max(2, Math.round(b.h * z)); ST.bgSale = true; }
  return (ST.room = { w: f.w - 2 * pad, h: y1 - y0, vw: vw, vh: vh, cx: f.x + f.w / 2, cy: f.y + (y0 + y1) / 2 });
}
function studioScene() {
  function pose() { if (ST.eng) studioEngine(); else studioPhys(); }
  function aire() { var a = 0, m = 1e9; ST.units.forEach(function (u) { var r = u.el.getBoundingClientRect(); a += r.width * r.height; m = Math.min(m, r.width); }); return a * (m < 300 ? m * m / 9e4 : 1); }
  ST.large = false; pose();
  /* avec un titre en 9:16, la scène reste au-dessus de la légende (20 % du bas) ; si elle y perd trop, elle descend jusqu'en bas du cadre */
  if (SET.titre && SET.fmt === "9x16" && ST.units.length) { var a = aire(); studioReset(); ST.large = true; pose(); if (aire() < a * 1.35) { studioReset(); ST.large = false; pose(); } }
  clairs();
}
function studioLayout() {
  if (!ST.on) return;
  panelRestore(); studioReset();
  studioScene();
  if (ST.bar) { ST.bar.classList.toggle("dock", dock()); var f = ST.fr; var bande = SET.fmt === "plein" ? 0 : Math.floor(ST.vw - f.x - f.w - 24), cote = !dock() && bande >= 345, col = !dock() && !cote && bande >= 120 && ST.vh >= 600;
    /* dans le noir à droite du cadre s'il y a la place (en rangées, sinon en une colonne) ; sinon une seule rangée d'icônes */
    ST.bar.style.maxWidth = cote ? bande + "px" : ""; ST.bar.classList.toggle("col", col); ST.bar.classList.toggle("mini", !dock() && bande < 430); barSync(); }
  if (!ST.pOpen) return;
  panelFill();
  /* tiroir (portrait) : sa hauteur suit son contenu ; si la mesure change nettement, on refait la mise en page une fois */
  var g = panelGeom(), h0 = g.h; ST.pH = ST.pan ? ST.pan.querySelector(".sfa-sp-b").scrollHeight : 0;
  if (!g.land && !ST.pFold && Math.abs(panelGeom().h - h0) > 24) { panelRestore(); studioReset(); studioScene(); panelFill(); }
}
/* scènes à fond clair (sans palette de nuit) : cartes aux coins arrondis, ombre, halo de la couleur de la matière */
function clairs() {
  var sombre = "canvas.sfa-studio-dark,canvas.sfa-studio-night", L = [];
  if (ST.eng) { var s = ST.units[0]; if (s) L = Array.prototype.filter.call(s.el.querySelectorAll("canvas"), function (c) { return !c.matches(sombre) && c.offsetWidth > 60; }); }
  else L = ST.units.map(function (u) { return u.el; }).filter(function (e) { return !e.matches(sombre) && !e.querySelector(sombre); });
  L.forEach(function (e) { e.setAttribute("data-sfa-cine-clair", ""); }); ST.clair = L;
}

/* ---------- le fond : bleu nuit, halo doux et lent derrière la scène, vignette, grain très discret ----------
   Le même dessin sert à l'écran (petit canevas étiré) et à la vidéo (pleine définition). */
var grain = null;
function grainTile() { if (grain) return grain; var n = 180, c = document.createElement("canvas"); c.width = c.height = n; var x = c.getContext("2d"), d = x.createImageData(n, n), a = d.data;
  for (var i = 0; i < a.length; i += 4) { var v = Math.random(); a[i] = a[i + 1] = a[i + 2] = v < 0.5 ? 0 : 255; a[i + 3] = Math.random() * (v < 0.5 ? 26 : 11); } x.putImageData(d, 0, 0); return (grain = c); }
function accent() {   /* couleur de la matière (--acc), éclaircie pour servir de lumière */
  var v = ""; try { v = getComputedStyle(document.body).getPropertyValue("--acc").trim(); } catch (e) {}
  var m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(v), c = m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [47, 127, 209], M = Math.max(c[0], c[1], c[2]) || 1;
  return c.map(function (q) { return Math.round(q * 200 / M * 0.82 + 36); }); }
function bgDessin(c, W, H, t, R, clair) {
  var N = [64, 112, 190], A = ST.acc || (ST.acc = accent().map(function (q, i) { return Math.round(q * 0.68 + N[i] * 0.32); })), m = Math.max(W, H), cx = W / 2, cy = H * 0.46, s = CALME ? 0 : 1;
  function rad(x, y, rx, ry, st) { var k = ry / rx; c.save(); c.translate(x, y); c.scale(1, k); var q = c.createRadialGradient(0, 0, 0, 0, 0, rx); st.forEach(function (p) { q.addColorStop(p[0], p[1]); }); c.fillStyle = q; c.fillRect(-x, -y / k, W, H / k); c.restore(); }
  function rgba(C, a) { return "rgba(" + C[0] + "," + C[1] + "," + C[2] + "," + a.toFixed(4) + ")"; }
  c.globalCompositeOperation = "source-over"; c.fillStyle = "#05080f"; c.fillRect(0, 0, W, H);
  rad(cx, cy, W * 0.78, H * 0.68, [[0, "#121d31"], [0.45, "#0d1524"], [1, "rgba(5,8,15,0)"]]);
  c.globalCompositeOperation = "lighter";
  var ex = (R ? R.w : W) * 0.5, ey = (R ? R.h : H) * 0.5, rx = R ? R.x + ex : cx, ry = R ? R.y + ey : cy, a = 1 + s * 0.10 * Math.sin(t / 5.3);
  if (clair) { rad(rx + s * W * 0.03 * Math.sin(t / 7), ry + s * H * 0.02 * Math.cos(t / 8.5), ex + m * 0.24, ey + m * 0.22, [[0, rgba(A, 0.34 * a)], [0.5, rgba(A, 0.20 * a)], [0.78, rgba(A, 0.06 * a)], [1, rgba(A, 0)]]); }
  else { rad(rx + s * W * 0.10 * Math.sin(t / 9), ry - H * 0.05 + s * H * 0.05 * Math.cos(t / 11), W * 0.62, H * 0.46, [[0, rgba(N, 0.085 * a)], [0.5, rgba(N, 0.035 * a)], [1, rgba(N, 0)]]);
    rad(rx - s * W * 0.16 * Math.sin(t / 13 + 1), ry + H * 0.24 + s * H * 0.05 * Math.sin(t / 10), W * 0.6, H * 0.34, [[0, rgba(A, 0.075)], [0.5, rgba(A, 0.03)], [1, rgba(A, 0)]]); }
  c.globalCompositeOperation = "source-over";
  rad(cx, H * 0.5, W * 0.74, H * 0.74, [[0, "rgba(0,0,0,0)"], [0.62, "rgba(0,0,0,0)"], [1, "rgba(0,0,0,.50)"]]);
}
function grainDessin(c, W, H, t, g) { var s = CALME ? 0 : 1, k = Math.floor(t * 12), T = grainTile(), z = Math.max(0.5, g); c.save(); c.scale(z, z); c.translate(s * -((k * 73) % 180), s * -((k * 127) % 180)); c.fillStyle = c.createPattern(T, "repeat"); c.fillRect(0, 0, W / z + 180, H / z + 180); c.restore();
}
function bgEcran(t) { var b = ST.bgr, z = ST.bgc.width / b.w, c = ST.bgc.getContext("2d"), R = sceneRect(); bgDessin(c, ST.bgc.width, ST.bgc.height, t, R && { x: (R.x - b.x) * z, y: (R.y - b.y) * z, w: R.w * z, h: R.h * z }, ST.clair.length > 0); ombres(c, b, z); }
/* ombre des scènes à fond clair, dessinée dans le décor (elle ne tombe donc jamais sur le canevas voisin) ; o : coin du cadre, i : échelle */
function ombres(c, o, i) { if (!ST.clair.length) return; c.save(); c.shadowColor = "rgba(0,0,0,.62)"; c.shadowBlur = 60 * i; c.shadowOffsetY = 22 * i; c.fillStyle = "#0b1220";
  ST.clair.forEach(function (e) { var b = e.getBoundingClientRect(); rond(c, (b.left - o.x + 2) * i, (b.top - o.y + 2) * i, (b.width - 4) * i, (b.height - 4) * i, 16 * i); c.fill(); }); c.restore(); }
function sceneRect() { var L = ST.clair.length ? ST.clair : ST.units.map(function (u) { return u.el; }), a = 1e9, b = 1e9, c = -1e9, d = -1e9;
  L.forEach(function (e) { var r = e.getBoundingClientRect(); if (r.width) { a = Math.min(a, r.left); b = Math.min(b, r.top); c = Math.max(c, r.right); d = Math.max(d, r.bottom); } });
  return c > a ? { x: a, y: b, w: c - a, h: d - b } : null; }

/* ---------- clics montrés : un rond doux au clic et au glissé ---------- */
function fxDown(ev) { if (!ST.on || !SET.clics || !ST.host.contains(ev.target) || (ST.pan && ST.pan.contains(ev.target))) return;
  ST.fx.push({ id: ev.pointerId, x: ev.clientX, y: ev.clientY, t0: performance.now(), t1: 0 }); if (ST.fx.length > 12) ST.fx.shift();
  if (!ST.fxOn) { ST.fxOn = true; RAF(fxTour); } }
function fxMove(ev) { ST.fx.forEach(function (p) { if (!p.t1 && p.id === ev.pointerId) { p.x = ev.clientX; p.y = ev.clientY; } }); }
function fxUp(ev) { ST.fx.forEach(function (p) { if (!p.t1 && p.id === ev.pointerId) p.t1 = Math.max(performance.now(), p.t0 + 160); }); }
function fxTour() {
  var cv = ST.ov && ST.ov.querySelector(".sfa-cine-fx"); if (!cv) { ST.fxOn = false; return; }
  var c = cv.getContext("2d"), q = cv.width / (ST.vw || cv.width), now = performance.now();
  c.setTransform(1, 0, 0, 1, 0, 0); c.clearRect(0, 0, cv.width, cv.height); ST.fx = ST.fx.filter(function (p) { return !p.t1 || now - p.t1 < 460; });
  if (!ST.fx.length) { ST.fxOn = false; return; } c.setTransform(q, 0, 0, q, 0, 0); fxDessin(c, now); RAF(fxTour);
}
function fxDessin(c, now) { var R = Math.max(15, Math.min(30, Math.min(ST.fr.w, ST.fr.h) * 0.042));
  ST.fx.forEach(function (p) { var a = Math.min(1, (now - p.t0) / 150), b = p.t1 && now > p.t1 ? Math.min(1, (now - p.t1) / 460) : 0; a = 1 - Math.pow(1 - a, 3); var e = 1 - Math.pow(1 - b, 2), r = R * (0.55 + 0.45 * a) * (1 + 0.75 * e), al = a * (1 - b);
    if (al <= 0) return; c.save(); c.beginPath(); c.arc(p.x, p.y, r, 0, 6.2832); c.fillStyle = "rgba(244,197,66," + (0.26 * al).toFixed(3) + ")"; c.fill();
    c.lineWidth = R * 0.17; c.strokeStyle = "rgba(10,18,32," + (0.22 * al).toFixed(3) + ")"; c.stroke(); c.lineWidth = R * 0.10; c.strokeStyle = "rgba(255,214,102," + (0.95 * al).toFixed(3) + ")"; c.stroke(); c.restore(); }); }

/* ---------- panneau « Réglages » du mode cinéma (12/12/2026) ----------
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
  if (ST.bar && g.land) { var bb = ST.bar.getBoundingClientRect(); p.style.top = Math.round(bb.bottom + 10) + "px"; p.style.maxHeight = "calc(100vh - " + Math.round(bb.bottom + 22) + "px)"; } else { p.style.top = ""; p.style.maxHeight = ""; }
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
  Array.prototype.forEach.call(host.children, function (e) { if (e !== body && !mine(e)) hideEl(e); });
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
  /* vidéo : canevas aussi fins que l'image finale ; à l'écran : on n'affine que les simulations qui gèrent leur canevas elles-mêmes */
  var q = ST.hq || window.devicePixelRatio || 1, cvs = Array.prototype.filter.call(stage.querySelectorAll("canvas"), function (c) { return c.offsetWidth > 60; });
  if (s * q > 1.02 && cvs.some(function (c) { return c.width < c.offsetWidth * s * q * 0.93; })) {
    var hm = cvs.reduce(function (m, c) { return Math.max(m, c.offsetWidth, c.offsetHeight); }, best.L);
    if (setDpr(Math.min(s * q, 4096 / hm))) { if (window.SFA) window.SFA.studioZoom = 1; fireResize(); }
  }
  stage.style.setProperty("left", Math.round(room.cx) + "px", "important"); stage.style.setProperty("top", Math.round(room.cy) + "px", "important");
  stage.style.setProperty("transform", "translate(-50%,-50%) scale(" + s.toFixed(4) + ")", "important");
}
/* pages de physique : la scène = les canevas visibles (ou le cadre qu'ils remplissent). Chacun est sorti du flux
   (position:fixed) et agrandi à proportions égales, à la même place relative que dans la page : la disposition
   (deux canevas côte à côte, l'un sous l'autre…) est gardée, et la page se redessine à la nouvelle taille. */
function studioPhys() {
  var host = ST.host, ctl = ".sh-tools,.sh-ctrl,.row,.fml,.info,.legend,.hint";
  ST.hid.forEach(function (e) { e.removeAttribute("data-sfa-studio-hide"); }); ST.hid = [];
  document.body.classList.remove("sfa-studio"); host.classList.remove("sfa-studio-host");     /* mesure dans la mise en page normale */
  var cand = Array.prototype.filter.call(host.querySelectorAll("canvas,svg"), function (c) {
    if ((ST.bg && ST.bg.contains(c)) || (ST.ov && ST.ov.contains(c)) || (ST.pan && ST.pan.contains(c))) return false;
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
  var place = physPlace(host, units);
  document.body.classList.add("sfa-studio"); host.classList.add("sfa-studio-host");
  /* ne restent visibles que les canevas de la scène ; leurs cadres intermédiaires deviennent transparents */
  units.forEach(function (u) {
    for (var n = u; n !== host && n.parentElement; n = n.parentElement) {
      Array.prototype.forEach.call(n.parentElement.children, function (e) {
        if (e === n || mine(e) || e.tagName === "SCRIPT" || e.tagName === "STYLE") return;
        if (!units.some(function (v) { return e === v || e.contains(v); })) hideEl(e);
      });
      if (n !== u && n.parentElement !== host) ghost(n.parentElement);
      if (n.parentElement === host) break;
    }
  });
  Array.prototype.forEach.call(host.children, function (e) {
    if (e.tagName === "SCRIPT" || e.tagName === "STYLE" || mine(e)) return;
    if (units.length ? !units.some(function (v) { return e === v || e.contains(v); }) : e.matches(ctl)) hideEl(e);
    else if (units.indexOf(e) < 0 && units.length) ghost(e);
  });
  if (!units.length) return;
  var k = place.k, ox = ST.room.cx - place.w * k / 2, oy = ST.room.cy - place.h * k / 2, wm = 1;
  ST.units = units.map(function (u, i) {
    var r = place.r[i]; wm = Math.max(wm, r.width * k, r.height * k);
    var set = { position: "fixed", left: Math.round(ox + r.left * k) + "px", top: Math.round(oy + r.top * k) + "px",
      width: Math.floor(r.width * k) + "px", height: Math.floor(r.height * k) + "px", "max-width": "none", "max-height": "none", "min-width": "0", "min-height": "0", margin: "0", flex: "none", transform: "none" };
    var o = unit(u, Object.keys(set)); u.setAttribute("data-sfa-studio-unit", "");
    Object.keys(set).forEach(function (p) { u.style.setProperty(p, set[p], "important"); });
    return o;
  });
  /* modes d'emploi posés sur la scène (« Glisse pour tourner la vue… ») : inutiles à l'image */
  units.forEach(function (u) { Array.prototype.forEach.call(u.querySelectorAll("div,span,p,small"), function (e) { if (!e.children.length && /molette pour zoomer|^\s*Glisse(r)? /i.test(e.textContent)) hideEl(e); }); });
  if (ST.hq && ST.hq > (window.devicePixelRatio || 1)) setDpr(Math.min(ST.hq, 4096 / wm));      /* vidéo : canevas aussi fins que l'image finale */
  fireResize();
}
/* Place des canevas. Plein écran : la disposition de la page. Dans un cadre : on essaie la page à plusieurs largeurs (comme sur un
   téléphone, les scènes y sont plus hautes) et, s'il y a plusieurs canevas, l'un sous l'autre ou côte à côte ; on garde ce qui remplit le mieux. */
function physPlace(host, units) {
  var room = studioRoom(), best = null, css = host.getAttribute("style"), W0 = host.getBoundingClientRect().width;
  function essai(R, bonus) { var x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9, A = 0;
    R.forEach(function (r) { x0 = Math.min(x0, r.left); y0 = Math.min(y0, r.top); x1 = Math.max(x1, r.left + r.width); y1 = Math.max(y1, r.top + r.height); A += r.width * r.height; });
    var w = x1 - x0, h = y1 - y0; if (!(w > 40 && h > 40)) return; var k = Math.min(room.w / w, room.h / h), s = k * k * A * bonus, wm = Math.min.apply(null, R.map(function (r) { return r.width * k; }));
    if (SET.fmt !== "plein" && wm < 300) s *= wm * wm / 9e4;      /* les textes des pages de physique gardent leur taille : un canevas trop étroit devient illisible */
    if (!best || s > best.s) best = { s: s, k: k, w: w, h: h, r: R.map(function (r) { return { left: r.left - x0, top: r.top - y0, width: r.width, height: r.height }; }) }; }
  function mesure(bonus) { var R = units.map(function (u) { var r = u.getBoundingClientRect(); return { left: r.left, top: r.top, width: r.width, height: r.height }; });
    if (R.some(function (r) { return r.width < 100 || r.height < 60; })) return;
    essai(R, 1.12 * bonus); if (SET.fmt === "plein" || R.length < 2 || R.length > 3) return;
    var wm = Math.max.apply(null, R.map(function (r) { return r.width; })), hm = Math.max.apply(null, R.map(function (r) { return r.height; })), y = 0, x = 0, gap = wm * 0.02;
    essai(R.map(function (r) { var o = { left: 0, top: y, width: wm, height: r.height * wm / r.width }; y += o.height + gap; return o; }), bonus);
    essai(R.map(function (r) { var o = { left: x, top: 0, width: r.width * hm / r.height, height: hm }; x += o.width + gap; return o; }), bonus); }
  if (!units.length) return { k: 1, w: 1, h: 1, r: [] };
  mesure(1.06);
  if (SET.fmt !== "plein") { [900, 760, 640, 540, 460, 400].forEach(function (w) { if (w > W0 - 20) return;
      host.style.setProperty("width", w + "px", "important"); host.style.setProperty("max-width", w + "px", "important"); host.style.setProperty("box-sizing", "border-box", "important"); fireResize(); mesure(1); });
    if (css == null) host.removeAttribute("style"); else host.setAttribute("style", css); fireResize(); }
  return best || { k: 1, w: 1, h: 1, r: units.map(function () { return { left: 0, top: 0, width: 300, height: 200 }; }) };
}
/* propriétés posées sur un élément : on garde leurs valeurs d'origine pour les rendre telles quelles à la sortie */
function unit(el, props) { var prev = {}; props.forEach(function (p) { prev[p] = [el.style.getPropertyValue(p), el.style.getPropertyPriority(p)]; }); return { el: el, prev: prev, bare: !el.hasAttribute("style") }; }
function ghost(e) { if (!e.hasAttribute("data-sfa-studio-ghost")) { e.setAttribute("data-sfa-studio-ghost", ""); ST.gh.push(e); } }
/* un attribut plutôt qu'une classe : certaines pages réécrivent className (ex. gaz-piston) */
function hideEl(e) { if (!e.hasAttribute("data-sfa-studio-hide")) { e.setAttribute("data-sfa-studio-hide", ""); ST.hid.push(e); } }

/* ---------- enregistrer la vidéo ----------
   On ne filme pas l'écran : chaque image est recomposée dans un canevas caché, au format et à la définition finale. */
var MIMES = ['video/mp4;codecs="avc1.64002A"', 'video/mp4;codecs="avc1.640033"', 'video/mp4;codecs="avc1.4D402A"', 'video/mp4;codecs="avc1.42E02A"', 'video/mp4;codecs="avc1.42E01E"', "video/mp4;codecs=avc1", "video/mp4", "video/webm;codecs=vp9", "video/webm;codecs=h264", "video/webm;codecs=vp8", "video/webm"];
var recM = null;
function recMimes() { if (recM) return recM; recM = [];
  try { if (window.MediaRecorder && MediaRecorder.isTypeSupported && document.createElement("canvas").captureStream)
    recM = MIMES.filter(function (m) { return !(m === "video/mp4" && window.chrome) && MediaRecorder.isTypeSupported(m); }); } catch (e) {}
  return recM; }
function recOk() { return recMimes().length > 0; }
function recTaille() { var F = FMT[SET.fmt]; if (F.out) return F.out; var f = ST.fr, k = Math.min(1080 / Math.min(f.w, f.h), 1920 / Math.max(f.w, f.h)); return [2 * Math.round(f.w * k / 2), 2 * Math.round(f.h * k / 2)]; }
function recNom(ext) { var t = titreSim().replace(/\u00a0/g, " ").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/œ/g, "oe").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60).replace(/-+$/, "") || "simulation";
  return "sfa-" + t + (SET.fmt === "plein" ? "" : "-" + SET.fmt) + "." + ext; }
function recToggle() { if (!ST.rec) recPrep(); else if (ST.rec.etat === "film") recStop(false); else if (ST.rec.etat !== "fin") recStop(true); }
function recPrep() {
  if (ST.rec || !recOk()) return; popClose(); aideToggle(false); if (ST.gel) degel();
  var out = recTaille(), r = ST.rec = { etat: "pret", W: out[0], H: out[1], morceaux: [], fmt: SET.fmt };
  document.body.classList.add("sfa-cine-film");
  ST.hq = r.W / ST.fr.w; studioLayout(); r.pil = pilule();
  if (!SET.cr) { recGo(r); return; }
  var cr = ST.ov.querySelector(".sfa-cine-cr"), f = ST.fr, n = 3; box(cr, f.x, f.y, f.w, f.h); cr.classList.add("on");
  (function pas() { if (ST.rec !== r) return; if (n === 0) { cr.classList.remove("on"); cr.innerHTML = ""; recGo(r); return; } cr.innerHTML = "<b>" + n + "</b>"; n--; r.min = setTimeout(pas, 850); })();
}
function recGo(r) {
  var cv = document.createElement("canvas"); cv.width = r.W; cv.height = r.H; r.cv = cv; r.c = cv.getContext("2d", { alpha: false }) || cv.getContext("2d"); r.c.imageSmoothingQuality = "high";
  relancer(true); r.etat = "film"; r.ops = null;
  /* deux images de marge : la démo a repris du début avant la première image de la vidéo */
  RAF(function () { RAF(function () { if (ST.rec !== r) return;
    var ok = false; r.t0 = performance.now(); recImage(r, r.t0);
    try { var flux = cv.captureStream(60), px = r.W * r.H, debit = Math.round(Math.max(12e6, Math.min(20e6, px * 8.2))); r.flux = flux;
      recMimes().some(function (m) { try { r.mr = new MediaRecorder(flux, { mimeType: m, videoBitsPerSecond: debit }); r.mime = m; r.mr.ondataavailable = function (e) { if (e.data && e.data.size) r.morceaux.push(e.data); };
        r.mr.onstop = function () { recFin(r); }; r.mr.onerror = function () { r.parti = true; recStop(false); };
        r.mr.onstart = function () { r.parti = true; if (r.finir) setTimeout(function () { if (ST.rec === r) recStop(false); }, 200); }; r.mr.start(1000); ok = true; } catch (e) { ok = false; } return ok; });
    } catch (e) { ok = false; }
    if (!ok) { recStop(true); toast("Ce navigateur n'a pas pu démarrer l'enregistrement. Essaie avec Chrome ou Safari à jour.", 4200); return; }
    r.n = 0; RAF(function tour(now) { if (ST.rec !== r || r.etat !== "film") return; RAF(tour); var t = performance.now(); recImage(r, t); r.n++; var s = (t - r.t0) / 1000;
      if (r.sec !== Math.floor(s)) { r.sec = Math.floor(s); r.pil.querySelector("time").textContent = mmss(r.sec) + (SET.dur ? " / " + mmss(SET.dur) : ""); }
      if (SET.dur && s >= SET.dur) recStop(false); });
  }); });
}
function mmss(s) { return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0"); }
function pilule() { var p = document.createElement("div"); p.className = "sfa-cine-pil" + (dock() ? " dock" : ""); p.innerHTML = '<i class="pt"></i><time>' + (SET.dur ? "0:00 / " + mmss(SET.dur) : "0:00") + '</time><button type="button" title="Arrêter et télécharger la vidéo (E)"><i></i>Arrêter</button>';
  p.querySelector("button").addEventListener("click", function (e) { if (e.detail) this.blur(); recToggle(); }); document.body.appendChild(p); return p; }
function recStop(annule) { var r = ST.rec; if (!r) return; clearTimeout(r.min);
  /* arrêt demandé avant que l'encodeur ait vraiment démarré (ordinateur chargé) : on l'attend, sinon le fichier serait vide ; un second appui annule */
  if (!annule && !r.parti) { if (r.finir) annule = true; else { r.finir = true; if (r.pil) r.pil.classList.add("att"); return; } }
  r.annule = !!annule;
  if (r.mr && r.mr.state !== "inactive") { r.etat = "fin"; r.dur = (performance.now() - r.t0) / 1000; if (r.pil) r.pil.classList.add("att"); try { r.mr.stop(); } catch (e) { recFin(r); } if (annule) recFin(r); }
  else recFin(r); }
function recFin(r) {
  if (r.clos) return; r.clos = true; if (r.flux) r.flux.getTracks().forEach(function (t) { t.stop(); });
  if (r.pil) r.pil.remove(); document.body.classList.remove("sfa-cine-film"); var cr = ST.ov && ST.ov.querySelector(".sfa-cine-cr"); if (cr) { cr.classList.remove("on"); cr.innerHTML = ""; }
  ST.rec = null; ST.hq = 0; if (ST.on) { studioLayout(); if (ST.show) ST.show(); }
  if (r.annule || !r.morceaux.length) { if (!r.annule) toast("La vidéo est vide : l'onglet doit rester affiché pendant l'enregistrement.", 4200); return; }
  var ext = /mp4/.test(r.mime) ? "mp4" : "webm", type = r.mime.split(";")[0], b = new Blob(r.morceaux, { type: type }), nom = recNom(ext), url = URL.createObjectURL(b), a = document.createElement("a");
  a.href = url; a.download = nom; a.style.display = "none"; document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(url); }, 120000);
  window.SFASTUDIO.derniere = { nom: nom, type: type, octets: b.size, duree: r.dur, images: r.n, w: r.W, h: r.H };
  var d = toast("<b>Vidéo enregistrée</b> · " + Math.round(r.dur) + " s · " + r.W + " × " + r.H + " · " + S1(b.size / 1048576) + " Mo<small>" + esc(nom) + "</small>" +
    (r.dur > 1 && r.n / r.dur < 30 ? "<small>Seulement " + Math.round(r.n / r.dur) + " images par seconde : ferme les autres onglets et applications, puis recommence.</small>" : ""), 5600);
  /* téléphone : la feuille de partage permet de la ranger dans Photos ou de l'envoyer à Instagram */
  try { var fi = new File([b], nom, { type: type }); if (d && window.matchMedia("(pointer:coarse)").matches && navigator.canShare && navigator.canShare({ files: [fi] })) { var bt = document.createElement("button"); bt.type = "button"; bt.textContent = "Partager"; bt.onclick = function () { navigator.share({ files: [fi] }).catch(function () {}); }; d.appendChild(bt); } } catch (e) {}
}
function S1(x) { return x.toFixed(1).replace(".", ","); }

/* l'image du moment, recomposée au format choisi (canevas) : sert aux contrôles et aux vignettes */
function image() { if (!ST.on || !ST.fr) return null; var o = recTaille(), cv = document.createElement("canvas"); cv.width = o[0]; cv.height = o[1]; var r = { W: o[0], H: o[1], c: cv.getContext("2d") }; recImage(r, performance.now()); return cv; }

/* ---------- recomposition d'une image ---------- */
function recImage(r, now) {
  var c = r.c, f = ST.fr, k = r.W / f.w, R = sceneRect();
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.imageSmoothingEnabled = true;
  fondVideo(r, now, k, R); c.drawImage(r.fond, 0, 0, r.W, r.H);
  var kg = CALME ? 0 : Math.floor(now / 83), g = r.grain; c.drawImage(g, -((kg * 73) % r.marge), -((kg * 127) % r.marge));
  c.setTransform(k, 0, 0, r.H / f.h, -f.x * k, -f.y * r.H / f.h);
  /* la liste des choses à dessiner est refaite à chaque image si c'est rapide, sinon une dizaine de fois par seconde (les canevas, eux, sont relus à chaque image) */
  if (!r.ops || r.cout < 2.5 || now - r.tOps > 100) { var a = performance.now(), L = []; ST.units.forEach(function (u) { peindre(u.el, L, 1); });
    if (SET.titre) peindre(ST.ov.querySelector(".sfa-cine-titre"), L, 1); if (SET.sign) peindre(ST.ov.querySelector(".sfa-cine-sign"), L, 1); r.ops = L; r.tOps = now; r.cout = performance.now() - a; }
  r.ops.forEach(function (o) { c.save(); try { o(c); } catch (e) {} c.restore(); });
  if (ST.fx.length) fxDessin(c, now);
}
/* le décor n'a que des dégradés doux : calculé en petit une vingtaine de fois par seconde, puis agrandi ; le grain, lui, est à la vraie définition */
function fondVideo(r, now, k, R) {
  var z = 1 / 5, f = ST.fr, c, i;
  if (!r.fond) { r.fond = document.createElement("canvas"); r.fond.width = Math.round(r.W * z); r.fond.height = Math.round(r.H * z); r.tF = -1e9;
    var u = k * 1.3; r.marge = Math.round(180 * u); r.grain = document.createElement("canvas"); r.grain.width = r.W + r.marge; r.grain.height = r.H + r.marge; grainDessin(r.grain.getContext("2d"), r.grain.width, r.grain.height, 0, u); }
  if (now - r.tF < 50 || (CALME && r.tF > 0 && r.nF > 3)) return; r.tF = now; r.nF = (r.nF || 0) + 1; c = r.fond.getContext("2d"); i = k * z; c.setTransform(1, 0, 0, 1, 0, 0);
  bgDessin(c, r.fond.width, r.fond.height, now / 1000, R && { x: (R.x - f.x) * i, y: (R.y - f.y) * i, w: R.w * i, h: R.h * i }, ST.clair.length > 0);
  ombres(c, f, i);
}
function visCol(v) { return v && v !== "transparent" && !/,\s*0\)$/.test(v); }
function rond(c, x, y, w, h, r) { r = Math.max(0, Math.min(r, w / 2, h / 2)); c.beginPath(); if (!r) { c.rect(x, y, w, h); return; } c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
/* un élément de la page (cadre, canevas, dessin SVG, image, texte) traduit en ordres de dessin, dans les coordonnées de l'écran */
function peindre(el, L, al, coupe) {
  var cs = getComputedStyle(el); if (cs.display === "none") return; al *= parseFloat(cs.opacity); if (!(al > 0.01)) return;
  var r = el.getBoundingClientRect(), vis = cs.visibility !== "hidden", tag = el.tagName.toLowerCase(), q = el.offsetWidth ? r.width / el.offsetWidth : 1; if (!isFinite(q) || !q) q = 1;
  var x = r.left, y = r.top, w = r.width, h = r.height, rr = /%/.test(cs.borderTopLeftRadius) ? Math.min(w, h) * parseFloat(cs.borderTopLeftRadius) / 100 : (parseFloat(cs.borderTopLeftRadius) || 0) * q;
  var clair = el.hasAttribute("data-sfa-cine-clair"), couper = coupe;
  function op(fn) { L.push(function (c) { c.globalAlpha = al; if (coupe) { rond(c, coupe[0], coupe[1], coupe[2], coupe[3], coupe[4]); c.clip(); } fn(c); }); }
  if (vis && w > 0.5 && h > 0.5) {
    var fond = cs.backgroundColor, bi = cs.backgroundImage, bw = (parseFloat(cs.borderTopWidth) || 0) * q;
    if (clair && !visCol(fond) && tag === "canvas") op(function (c) { c.fillStyle = "#fff"; rond(c, x, y, w, h, rr); c.fill(); });
    if (visCol(fond)) op(function (c) { c.fillStyle = fond; rond(c, x, y, w, h, rr); c.fill(); });
    if (bi && /gradient/.test(bi)) { var G = degrade(bi); if (G) op(function (c) { c.fillStyle = G(c, x, y, w, h); rond(c, x, y, w, h, rr); c.fill(); }); }
    if (tag === "canvas" || tag === "img" || tag === "svg") {
      var pl = (parseFloat(cs.borderLeftWidth) + parseFloat(cs.paddingLeft) || 0) * q, pt = (parseFloat(cs.borderTopWidth) + parseFloat(cs.paddingTop) || 0) * q, pr = (parseFloat(cs.borderRightWidth) + parseFloat(cs.paddingRight) || 0) * q, pb = (parseFloat(cs.borderBottomWidth) + parseFloat(cs.paddingBottom) || 0) * q;
      var src = tag === "svg" ? svgImg(el, w) : el;
      if (tag !== "img" || memeSite(el)) op(function (c) { if (tag === "svg") src = svgImg(el, w); else if (tag === "canvas") src = glImg(el); if (!src || !(src.width || src.naturalWidth)) return; if (rr) { rond(c, x, y, w, h, rr); c.clip(); } c.imageSmoothingQuality = "high"; c.drawImage(src, x + pl, y + pt, w - pl - pr, h - pt - pb); });
    }
    if (bw > 0 && cs.borderTopStyle !== "none" && visCol(cs.borderTopColor)) op(function (c) { c.strokeStyle = cs.borderTopColor; c.lineWidth = bw; rond(c, x + bw / 2, y + bw / 2, w - bw, h - bw, rr - bw / 2); c.stroke(); });
    if (clair) op(function (c) { c.strokeStyle = "rgba(255,255,255,.14)"; c.lineWidth = 1; rond(c, x - 0.5, y - 0.5, w + 1, h + 1, rr); c.stroke(); });
  }
  if (tag === "canvas" || tag === "svg" || tag === "img" || /^(input|select|textarea|script|style|video|iframe)$/.test(tag)) return;
  if (/hidden|clip|auto|scroll/.test(cs.overflowX) && w > 1) couper = [x, y, w, h, rr];
  for (var n = el.firstChild; n; n = n.nextSibling) { if (n.nodeType === 1) peindre(n, L, al, couper); else if (n.nodeType === 3 && vis && /\S/.test(n.nodeValue)) texte(n, cs, L, al, q, couper); }
}
function texte(n, cs, L, al, q, coupe) {
  var g = document.createRange(), lignes = [], re = /\S+/g, m, v = n.nodeValue;
  while ((m = re.exec(v))) { g.setStart(n, m.index); g.setEnd(n, m.index + m[0].length); var b = g.getBoundingClientRect(); if (!b.width) continue; var d = lignes[lignes.length - 1];
    if (d && Math.abs(d.y - b.top) < b.height * 0.4) { d.t += " " + m[0]; d.r = b.right; } else lignes.push({ t: m[0], x: b.left, y: b.top, h: b.height, r: b.right }); }
  if (!lignes.length) return; var tt = cs.textTransform, ls = parseFloat(cs.letterSpacing) || 0, police = cs.fontStyle + " " + cs.fontWeight + " " + parseFloat(cs.fontSize) * q + "px " + cs.fontFamily, col = cs.color, om = /^(rgba?\([^)]*\)) (\S+)px (\S+)px (\S+)px$/.exec(cs.textShadow);
  L.push(function (c) { c.globalAlpha = al; if (coupe) { rond(c, coupe[0], coupe[1], coupe[2], coupe[3], coupe[4]); c.clip(); } c.font = police; if ("letterSpacing" in c) c.letterSpacing = ls * q + "px"; c.fillStyle = col; c.textBaseline = "alphabetic"; c.textAlign = "left";
    if (om) { var z = c.getTransform().a; c.shadowColor = om[1]; c.shadowOffsetX = om[2] * q * z; c.shadowOffsetY = om[3] * q * z; c.shadowBlur = om[4] * q * z; }
    lignes.forEach(function (l) { var s = tt === "uppercase" ? l.t.toUpperCase() : l.t, e = c.measureText(s), a = e.fontBoundingBoxAscent, d = e.fontBoundingBoxDescent; if (!a) { a = l.h * 0.78; d = l.h * 0.22; }
      c.fillText(s, l.x, l.y + (l.h - a - d) / 2 + a); }); });
}
function memeSite(im) { try { return im.complete && im.naturalWidth > 0 && (/^data:|^blob:/.test(im.src) || new URL(im.src, location.href).origin === location.origin); } catch (e) { return false; } }
/* dégradés CSS simples (linear-gradient, radial-gradient) */
function degrade(s) { var m = /(linear|radial)-gradient\((.*)\)/.exec(s); if (!m) return null; var p = m[2].split(/,(?![^(]*\))/).map(function (x) { return x.trim(); }), ang = 180, cols = [];
  if (m[1] === "linear" && !/rgb|#|hsl/.test(p[0])) { var a = /(-?[\d.]+)deg/.exec(p[0]); ang = a ? +a[1] : /top/.test(p[0]) ? 0 : /right/.test(p[0]) ? 90 : /left/.test(p[0]) ? 270 : 180; p.shift(); } else if (m[1] === "radial" && !/^rgb|^#|^hsl/.test(p[0])) p.shift();
  p.forEach(function (x) { var q = /^(rgba?\([^)]*\)|#\w+|\w+)(?:\s+([\d.]+)%)?/.exec(x); if (q) cols.push([q[1], q[2] == null ? null : q[2] / 100]); }); if (cols.length < 2) return null;
  cols.forEach(function (k, i) { if (k[1] == null) k[1] = i / (cols.length - 1); });
  return function (c, x, y, w, h) { var g; if (m[1] === "radial") g = c.createRadialGradient(x + w / 2, y + h / 2, 0, x + w / 2, y + h / 2, Math.hypot(w, h) / 2);
    else { var t = ang * Math.PI / 180, l = Math.abs(w * Math.sin(t)) + Math.abs(h * Math.cos(t)), dx = Math.sin(t) * l / 2, dy = -Math.cos(t) * l / 2; g = c.createLinearGradient(x + w / 2 - dx, y + h / 2 - dy, x + w / 2 + dx, y + h / 2 + dy); }
    cols.forEach(function (k) { try { g.addColorStop(Math.max(0, Math.min(1, k[1])), k[0]); } catch (e) {} }); return g; }; }
/* scènes 3D (WebGL) : leur image n'est lisible que juste après leur rendu ; on en garde une copie pour les moments où la page ne redessine pas (pause) */
var gls = new WeakMap(), petit = null;
function glImg(el) {
  var o = gls.get(el); if (o === undefined) { var d2 = null; try { d2 = el.getContext("2d"); } catch (e) {} o = d2 ? null : { cv: document.createElement("canvas"), ok: false }; gls.set(el, o); }
  if (!o || !el.width) return el; if (ST.gel && o.ok) return o.cv;
  if (!petit) { petit = document.createElement("canvas"); petit.width = petit.height = 8; petit = petit.getContext("2d", { willReadFrequently: true }); }
  petit.clearRect(0, 0, 8, 8); petit.drawImage(el, 0, 0, 8, 8); var p = petit.getImageData(0, 0, 8, 8).data, s = 0; for (var i = 0; i < 256; i += 4) s += (p[i] + p[i + 1] + p[i + 2]) * p[i + 3];
  if (s) { if (o.cv.width !== el.width || o.cv.height !== el.height) { o.cv.width = el.width; o.cv.height = el.height; } var c = o.cv.getContext("2d"); c.clearRect(0, 0, el.width, el.height); c.drawImage(el, 0, 0); o.ok = true; }
  return o.ok ? o.cv : el;
}
/* scènes en SVG : recopiées avec leurs styles calculés, puis relues comme une image (une douzaine de fois par seconde) */
var SVGP = ["fill", "fill-opacity", "fill-rule", "stroke", "stroke-width", "stroke-opacity", "stroke-dasharray", "stroke-dashoffset", "stroke-linecap", "stroke-linejoin", "opacity", "font-family", "font-size", "font-weight", "font-style", "text-anchor", "dominant-baseline", "letter-spacing", "display", "visibility", "paint-order", "marker-end", "marker-start", "stop-color", "stop-opacity"];
var svgs = new WeakMap();
function svgImg(el, w) { var o = svgs.get(el), now = performance.now(); if (!o) svgs.set(el, (o = { im: null, occ: false, t: -1e9 }));
  if (!o.occ && now - o.t > 80) { o.t = now; o.occ = true;
    try { var cl = el.cloneNode(true), A = [el].concat(Array.prototype.slice.call(el.querySelectorAll("*"))), B = [cl].concat(Array.prototype.slice.call(cl.querySelectorAll("*")));
      A.forEach(function (e, i) { var s = getComputedStyle(e), t = ""; SVGP.forEach(function (p) { var v = s.getPropertyValue(p); if (v) t += p + ":" + v + ";"; }); B[i].setAttribute("style", t); });
      var W = el.clientWidth || w, H = el.clientHeight || el.getBoundingClientRect().height, z = Math.max(1, (ST.hq || 1) * w / W); if (!cl.getAttribute("viewBox")) cl.setAttribute("viewBox", "0 0 " + W + " " + H);
      cl.setAttribute("width", Math.round(W * z)); cl.setAttribute("height", Math.round(H * z)); cl.setAttribute("xmlns", "http://www.w3.org/2000/svg");
      var im = new Image(); im.onload = function () { o.im = im; o.occ = false; }; im.onerror = function () { o.occ = false; }; im.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(new XMLSerializer().serializeToString(cl)); } catch (e) { o.occ = false; } }
  return o.im; }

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
window.SFASTUDIO = { get on() { return ST.on; }, get reglages() { return ST.pOpen; }, enter: studioEnter, exit: studioExit, layout: studioLayout, toggleReglages: panelToggle,
  get format() { return SET.fmt; }, setFormat: setFmt, relancer: relancer, get enregistre() { return !!ST.rec; }, enregistrer: function () { if (ST.on && recOk() && !ST.rec) recToggle(); }, arreter: function () { if (ST.rec) recStop(false); }, image: image };
window.SFACINEMA = window.SFASTUDIO;
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", phys); else phys();
})();
