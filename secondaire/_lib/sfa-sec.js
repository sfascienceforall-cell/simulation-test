/* SFA · moteur commun des pages de simulations et d'exercices (secondaire et université), novembre 2026.
   Une page = SFA.page({...}) + des SFA.sim({...}) + des SFA.exos(chapitre, [...]).  Voir _lib/GUIDE.md. */
(function(){
"use strict";
var S = window.SFA = {meta:null, sims:[], exos:{}, open:null};

S.page = function(m){ S.meta = m; preload01(); };
S.sim  = function(d){
  /* même id déjà déclaré (fichier chargé deux fois) : on remplace sur place, sans doublon */
  for (var i = 0; i < S.sims.length; i++) if (d && S.sims[i].id === d.id){ S.sims[i] = d; return; }
  S.sims.push(d);
};
/* Page dédiée à une simulation : les aides communes d'un cours (B4, C4…) vivent dans sims-01.js ;
   on l'insère avant les fichiers des autres chapitres pour qu'ils les trouvent.
   Appelé depuis S.page (page.js) : le script écrit s'exécute juste après page.js, donc après ses aides (C5…). */
var preloaded = false;
function preload01(){
  if (preloaded || !window.SFA_SIMPAGE || document.readyState !== "loading" || window.SFA_NO_PRELOAD) return;
  if (S.meta && S.meta.visuels) return;   /* cours « visuels » (ex. quantique) : pas de sims-01.js */
  preloaded = true;
  try { document.write('<script src="../sims-01.js"><\/script>'); } catch (e){}
}
S.exos = function(ch, list){ (S.exos[ch] = S.exos[ch] || []).push.apply(S.exos[ch], list); };

function el(tag, attrs, html){
  var e = document.createElement(tag);
  if (attrs) for (var k in attrs){ if (k === "class") e.className = attrs[k]; else e.setAttribute(k, attrs[k]); }
  if (html != null) e.innerHTML = html;
  return e;
}
S.el = el;

/* ---------- format des nombres (virgule décimale belge) ---------- */
S.fmt = function(x, d){
  if (x === null || x === undefined || isNaN(x)) return "—";
  if (!isFinite(x)) return x > 0 ? "+∞" : "−∞";
  if (d === undefined) d = 2;
  var s = Number(x).toFixed(d);
  if (d > 0) s = s.replace(/\.?0+$/, "");
  if (/^-0(\.0*)?$/.test(s)) s = s.slice(1);   /* évite « −0 » pour un tout petit négatif */
  return s.replace("-", "−").replace(".", ",");
};
S.sci = function(x, d){
  if (!isFinite(x) || x === 0) return S.fmt(x, d);
  var e = Math.floor(Math.log10(Math.abs(x))), m = x / Math.pow(10, e);
  if (e >= -2 && e <= 3) return S.fmt(x, d === undefined ? 3 : d);
  return S.fmt(m, d === undefined ? 2 : d) + "·10<sup>" + String(e).replace("-", "−") + "</sup>";
};
S.stars = function(n){ var s = ""; for (var i = 1; i <= 5; i++) s += i <= n ? "★" : "<i>★</i>"; return '<span class="stars" title="Difficulté ' + n + '/5">' + s + "</span>"; };

/* ---------- kit donné à chaque simulation ---------- */
function Kit(stage, ctrl, panel){
  this.stage = stage; this.ctrl = ctrl; this.panel = panel; this._raf = null; this._alive = true; this._cv = [];
}
Kit.prototype.canvas = function(h, opts){
  /* renvoie {cv, ctx, W, H, clear()} en coordonnées CSS ; redimensionné automatiquement */
  var cv = el("canvas"); this.stage.appendChild(cv);
  var o = {cv:cv, ctx:cv.getContext("2d"), W:0, H:h || 360, ratio:(opts && opts.ratio) || 0};
  var self = this;
  o.resize = function(){
    var w = Math.max(260, cv.parentNode ? cv.parentNode.clientWidth : 600);
    var hh = o.ratio ? Math.round(w * o.ratio) : (h || 360);
    var dpr = window.devicePixelRatio || 1;
    /* mode studio (kit/sfa-shell.js) : la scène est agrandie de S.studioZoom, on affine d'autant le canevas */
    if (S.studio && S.studioZoom > 1) dpr = Math.min(dpr * S.studioZoom, 4096 / w, 4096 / hh);
    cv.width = Math.round(w * dpr); cv.height = Math.round(hh * dpr);
    cv.style.height = hh + "px";
    o.W = w; o.H = hh; o.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (o._auVide) o._auVide();
    if (self._draw) self._draw();
  };
  o.clear = function(){ o.ctx.clearRect(0, 0, o.W, o.H); };
  o.resize(); this._cv.push(o);
  if (opts && opts.studio) S.studioDark(o);
  else if (!opts || opts.studio !== false){ AUTO.push(o); if (S.studio) setTimeout(function(){ nightAuto(0); }, 60); }   /* palette de nuit automatique en mode studio */
  /* position du pointeur en coordonnées CSS */
  o.pointer = function(fn){
    var down = false;
    function pos(ev){ var r = cv.getBoundingClientRect(); var t = ev.touches ? ev.touches[0] : ev;
      if (S.studio && r.width > 0) return {x:(t.clientX - r.left) * o.W / r.width, y:(t.clientY - r.top) * o.H / r.height};   /* scène agrandie en mode studio */
      return {x:t.clientX - r.left, y:t.clientY - r.top}; }
    cv.addEventListener("pointerdown", function(ev){ down = true; cv.setPointerCapture(ev.pointerId); fn("down", pos(ev)); });
    cv.addEventListener("pointermove", function(ev){ fn(down ? "drag" : "move", pos(ev)); });
    cv.addEventListener("pointerup", function(ev){ down = false; fn("up", pos(ev)); });
  };
  return o;
};
/* fonction de dessin appelée après chaque changement de contrôle et au redimensionnement */
Kit.prototype.draw = function(fn){ this._draw = fn; fn(); };
Kit.prototype.redraw = function(){ if (this._draw) this._draw(); fillAll(this.panel || document); };
Kit.prototype._ctl = function(){ var d = el("div", {"class":"ctl"}); this.ctrl.appendChild(d); return d; };
/* remplissage coloré des curseurs (comme les pages de chimie) : --p = position en %, --pc = couleur */
function fillRange(r){
  var mn = parseFloat(r.min), mx = parseFloat(r.max), v = parseFloat(r.value);
  if (!isFinite(mn)) mn = 0; if (!isFinite(mx)) mx = 100;
  var p = mx > mn ? Math.max(0, Math.min(100, (v - mn) / (mx - mn) * 100)) : 0;
  r.style.setProperty("--p", p.toFixed(2) + "%");
  var ac = r.style.accentColor; if (ac && ac !== "auto") r.style.setProperty("--pc", ac);
}
function fillAll(root){ if (root && root.querySelectorAll) Array.prototype.forEach.call(root.querySelectorAll("input[type=range]"), fillRange); }
S.fillRange = fillRange;
Kit.prototype.slider = function(label, min, max, step, val, unit, fn){
  var d = this._ctl(), self = this;
  var lab = el("label"); lab.innerHTML = "<span>" + label + "</span>";
  var out = el("output"); lab.appendChild(out);
  var r = el("input", {type:"range", min:min, max:max, step:step, value:val});
  d.appendChild(lab); d.appendChild(r);
  var dec = (String(step).split(".")[1] || "").length;
  /* cur garde la valeur exacte : un <input type=range> arrondit au pas lors d'un r.value = v (animations en pas fins) */
  var cur = parseFloat(r.value);
  var o = {get value(){ return cur; }, set:function(v){ v = Math.max(parseFloat(r.min), Math.min(parseFloat(r.max), parseFloat(v))); cur = v; r.value = v; show(); }, el:r};
  r.classList.add("sfa-r");
  function show(){ out.innerHTML = S.fmt(cur, dec) + (unit ? " <i>" + unit + "</i>" : ""); fillRange(r); }
  /* premier geste pendant une démo : l'arrêter remet les réglages à sa valeur ; on redonne alors celle que l'élève vient de choisir */
  r.addEventListener("input", function(){ var x = parseFloat(r.value); cur = x; show(); if (fn){ fn(x); if (cur !== x){ cur = x; r.value = x; show(); fn(x); } } self.redraw(); });
  show(); return o;
};
Kit.prototype.select = function(label, options, val, fn){
  /* options : ["a","b"] ou [[valeur, texte], ...] */
  var d = this._ctl(), self = this;
  d.appendChild(el("label", null, "<span>" + label + "</span>"));
  var s = el("select");
  options.forEach(function(op){ var v = Array.isArray(op) ? op[0] : op, t = Array.isArray(op) ? op[1] : op; var o = el("option", {value:v}, t); s.appendChild(o); });
  if (val !== undefined) s.value = val;
  d.appendChild(s);
  var o = {get value(){ return s.value; }, set:function(v){ s.value = v; }, el:s};
  s.addEventListener("change", function(){ if (fn) fn(s.value); self.redraw(); });
  return o;
};
Kit.prototype.seg = function(label, options, val, fn){
  var d = this._ctl(), self = this;
  if (label) d.appendChild(el("label", null, "<span>" + label + "</span>"));
  var box = el("div", {"class":"seg"}); d.appendChild(box);
  var cur = val !== undefined ? val : (Array.isArray(options[0]) ? options[0][0] : options[0]);
  var btns = [];
  options.forEach(function(op){
    var v = Array.isArray(op) ? op[0] : op, t = Array.isArray(op) ? op[1] : op;
    var b = el("button", {type:"button"}, t); box.appendChild(b); btns.push([v, b]);
    b.addEventListener("click", function(){ cur = v; paint(); if (fn) fn(v); self.redraw(); });
  });
  function paint(){ btns.forEach(function(p){ p[1].classList.toggle("on", String(p[0]) === String(cur)); }); }
  paint();
  return {get value(){ return cur; }, set:function(v){ cur = v; paint(); }};
};
Kit.prototype.toggle = function(label, val, fn){
  var d = this._ctl(), self = this;
  d.classList.add("tg");
  var lab = el("label", {style:"justify-content:flex-start;gap:8px;cursor:pointer"});
  var c = el("input", {type:"checkbox", role:"switch"}); c.checked = !!val; lab.appendChild(c); lab.appendChild(el("span", null, label));
  d.appendChild(lab);
  c.addEventListener("change", function(){ if (fn) fn(c.checked); self.redraw(); });
  return {get value(){ return c.checked; }, set:function(v){ c.checked = !!v; }};
};
Kit.prototype.input = function(label, val, fn, type){
  var d = this._ctl(), self = this;
  d.appendChild(el("label", null, "<span>" + label + "</span>"));
  var i = el("input", {type:type || "text", value:val}); d.appendChild(i);
  i.addEventListener("input", function(){ if (fn) fn(i.value); self.redraw(); });
  return {get value(){ return i.value; }, set:function(v){ i.value = v; }, el:i};
};
Kit.prototype.button = function(text, fn, primary){
  var last = this.ctrl.lastElementChild, box;
  if (last && last.classList.contains("btns")) box = last; else { box = el("div", {"class":"btns"}); this.ctrl.appendChild(box); }
  var b = el("button", {type:"button", "class":"btn" + (primary ? " pri" : "")}, text); box.appendChild(b);
  var self = this; b.addEventListener("click", function(){ fn(); self.redraw(); });
  return b;
};
Kit.prototype.readouts = function(labels){
  /* labels : ["pH", "Volume"] → objet {set(i, html)} */
  var box = el("div", {"class":"read"}); this.ctrl.appendChild(box);
  if (labels.length === 1) box.classList.add("one");
  var cells = labels.map(function(l){ var r = el("div", {"class":"ro"}, "<small>" + l + "</small><b>—</b>"); box.appendChild(r); return r.querySelector("b"); });
  /* chiffres : police d'instrument (monospace) ; texte sans chiffre : police du site, plus lisible */
  return {set:function(i, html){ var c = cells[i]; if (!c) return;
    html = html == null ? "" : String(html);
    var same = c._h === html, first = c._h === undefined; c._h = html;
    /* « 787 kJ/mol » : l'unité en plus discret (texte simple seulement) */
    var mu = html.indexOf("<") < 0 ? /^([^A-Za-zÀ-ÿ]*[0-9∞])\s+([A-Za-zµμΩÅ°%][A-Za-zµμΩÅ°%\/·⋅²³⁻¹⁰-⁹0-9\-]{0,9})$/.exec(html.trim()) : null;
    c.innerHTML = mu ? mu[1] + ' <span class="u">' + mu[2] + "</span>" : html;
    var t = html.replace(/<[^>]+>/g, "").replace(/&[a-z]+;/g, " ").trim();
    /* « valeur + unité courte » = nombre ; une phrase (« 1er quadrant », « retombe au sol ») = texte */
    var words = t.replace(/[^A-Za-zÀ-ÿ\s]/g, " ").split(/\s+/).filter(function(w){ return w.length >= 3; });
    var unitish = /^[\s−\-+±≈~<>≤≥=0-9,.·×^⁰-⁹()∞%°\/a-zA-Zµμ²³⁻¹\[\]]*$/.test(t) && words.join("").length <= 7;
    c.classList.toggle("txt", !/[0-9∞]/.test(t) || (!unitish && words.length >= 1));
    c.classList.toggle("long", t.length > 16);
    if (!first && !same){ var ro = c.parentNode; ro.classList.add("hot"); clearTimeout(ro._t); ro._t = setTimeout(function(){ ro.classList.remove("hot"); }, 450); }
  }, el:box};
};
Kit.prototype.note = function(html, kind, where){
  var n = el("div", {"class":"note" + (kind ? " " + kind : "")}, html);
  (where === "stage" ? this.stage : this.ctrl).appendChild(n);
  return {set:function(h, k){ n.innerHTML = h; n.className = "note" + (k ? " " + k : ""); }, el:n};
};
/* boucle d'animation : fn(dt en s, t en s) ; s'arrête quand le panneau est fermé. Renvoie {play(), pause(), running} */
Kit.prototype.loop = function(fn){
  var self = this, last = null, t = 0, st = {running:false};
  function frame(ts){
    if (!self._alive || !st.running) { last = null; return; }
    if (last === null) last = ts;
    var dt = Math.min(0.05, (ts - last) / 1000); last = ts; t += dt;
    fn(dt, t); self._raf = requestAnimationFrame(frame);
  }
  st.play = function(){ if (!st.running){ st.running = true; self._raf = requestAnimationFrame(frame); } };
  st.pause = function(){ st.running = false; };
  st.reset = function(){ t = 0; };
  return st;
};

/* ---------- aides de dessin (refonte visuelle novembre 2026 : mêmes signatures, rendu plus fin) ---------- */
var GRID = "#eef1f5", AXIS = "#a3adba", TICK = "#7b8694", LAB = "#2c3a4e";
var FONT = "Mulish, system-ui, -apple-system, 'Segoe UI', sans-serif";
function rrect(ctx, x, y, w, h, r){
  r = Math.max(0, Math.min(r || 0, w / 2, h / 2));
  ctx.beginPath(); ctx.moveTo(x + r, y); ctx.lineTo(x + w - r, y); ctx.arcTo(x + w, y, x + w, y + r, r);
  ctx.lineTo(x + w, y + h - r); ctx.arcTo(x + w, y + h, x + w - r, y + h, r); ctx.lineTo(x + r, y + h);
  ctx.arcTo(x, y + h, x, y + h - r, r); ctx.lineTo(x, y + r); ctx.arcTo(x, y, x + r, y, r); ctx.closePath();
}
/* couleur sous un point du canevas (pour le liseré des étiquettes) ; blanc si transparent */
function bgAt(ctx, x, y){
  /* palette de nuit (mode studio) : le fond « vide » du canevas est le bleu nuit du studio, pas le blanc */
  var nb = isNight(ctx), B = nb ? NIGHT.rgb : [255, 255, 255], B0 = "rgb(" + B.join(",") + ")";
  try {
    var m = ctx.getTransform ? ctx.getTransform() : {a:1, d:1, e:0, f:0};
    var px = Math.round(x * m.a + m.e), py = Math.round(y * m.d + m.f);
    if (px < 0 || py < 0 || px >= ctx.canvas.width || py >= ctx.canvas.height) return B0;
    var d = ctx.getImageData(px, py, 1, 1).data;
    if (d[3] < 40) return B0;
    var a = d[3] / 255;   /* composé sur le fond du canevas */
    return "rgb(" + Math.round(d[0] * a + B[0] * (1 - a)) + "," + Math.round(d[1] * a + B[1] * (1 - a)) + "," + Math.round(d[2] * a + B[2] * (1 - a)) + ")";
  } catch (e){ return B0; }
}
function lum(col){ var m = /rgb\((\d+),(\d+),(\d+)/.exec(col) || [0, 255, 255, 255]; return (0.299 * m[1] + 0.587 * m[2] + 0.114 * m[3]) / 255; }
/* texte avec liseré de la couleur du fond : reste lisible par-dessus une grille ou une courbe */
function haloText(ctx, s, x, y, halo, raw){
  /* raw : couleur lue sur le canevas (bgAt), déjà « de nuit » : on ne la retraduit pas */
  ctx.save(); ctx.lineJoin = "round"; ctx.lineWidth = 3.5; if (raw) ctx._raw = true; ctx.strokeStyle = halo; ctx._raw = false; ctx.strokeText(s, x, y); ctx.restore();
  ctx.fillText(s, x, y);
}
/* couleur + transparence (hex #rgb/#rrggbb ; sinon renvoie la couleur telle quelle) */
function tint(col, a){
  var h = String(col || "").trim();
  if (/^#([0-9a-f]{3})$/i.test(h)) h = "#" + h[1] + h[1] + h[2] + h[2] + h[3] + h[3];
  var m = /^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(h);
  if (!m) return col;
  return "rgba(" + parseInt(m[1], 16) + "," + parseInt(m[2], 16) + "," + parseInt(m[3], 16) + "," + a + ")";
}
/* ---------- palette de nuit du mode studio (12/12/2026) ----------
   S.studioDark(c) (ou k.canvas(h, {studio:true})) : en mode normal, rien ne change. Quand SFA.studio est vrai, chaque couleur
   posée sur ce canevas (fillStyle, strokeStyle, dégradés, ombres) est traduite en couleur de nuit : encre → texte clair,
   bleu/jaune/vert/rouge SFA → teintes éclaircies, gris clairs (grilles, cadres) → traits très discrets, fond blanc → transparent
   (la scène se fond dans le fond bleu nuit du studio). Le canevas reçoit sfa-studio-dark (comme les surfaces um-c10) ;
   il est redessiné à chaque événement « sfa-studio ». c.dark() dit si la palette de nuit est active. */
var NIGHT = {rgb:[13, 20, 33], fill:"#121b2b"};
var NMAP = {"#1e3f8f":"#6aa8ff", "#1f4b9e":"#6aa8ff", "#2f7fd1":"#6aa8ff", "#1d4ed8":"#6aa8ff", "#2563eb":"#6aa8ff", "#185fa5":"#6aa8ff", "#378add":"#7cb6ff", "#1e40af":"#6aa8ff", "#3b82f6":"#7cb6ff", "#0b3d91":"#6aa8ff",
  "#f4c542":"#f4c542", "#b45309":"#f4c542", "#c26a0c":"#f4c542", "#d97706":"#f4c542", "#ba7517":"#f4c542", "#f59e0b":"#f4c542", "#e0a800":"#f4c542", "#ca8a04":"#f4c542",
  "#2e6b55":"#3ecf9a", "#24775a":"#3ecf9a", "#15803d":"#3ecf9a", "#16a34a":"#3ecf9a", "#047857":"#3ecf9a", "#1d4637":"#3ecf9a", "#059669":"#3ecf9a", "#2f9e6e":"#3ecf9a",
  "#b42318":"#ff7a7a", "#c0321d":"#ff7a7a", "#dc2626":"#ff7a7a", "#b91c1c":"#ff7a7a", "#a32d2d":"#ff7a7a", "#e5484d":"#ff7a7a", "#ef4444":"#ff7a7a",
  "#0f1b2d":"#e8eef8", "#13233a":"#e8eef8", "#111827":"#e8eef8", "#000000":"#e8eef8", "#1f2937":"#e3e9f3",
  "#5b21b6":"#b69cff", "#6236c4":"#b69cff", "#7c3aed":"#b69cff", "#6d28d9":"#b69cff",
  "#0e7490":"#4fd6e8", "#0e7f96":"#4fd6e8", "#0891b2":"#4fd6e8",
  "#be185d":"#ff8cc6", "#c43a7a":"#ff8cc6", "#db2777":"#ff8cc6", "#e07a1f":"#ffab5e", "#ea580c":"#ffab5e"};
var NAMED = {white:[255, 255, 255], black:[0, 0, 0], red:[220, 38, 38], green:[22, 163, 74], blue:[37, 99, 235], orange:[234, 88, 12], gold:[244, 197, 66], gray:[128, 128, 128], grey:[128, 128, 128], navy:[15, 27, 45]};
function isNight(ctx){ return !!(S.studio && ctx && ctx.canvas && ctx.canvas._night); }
function parseCol(s){
  s = String(s).trim().toLowerCase(); var m;
  if (s[0] === "#"){ var h = s.slice(1); if (h.length === 3 || h.length === 4) h = h.split("").map(function(c){ return c + c; }).join("");
    if (h.length !== 6 && h.length !== 8) return null; var n = parseInt(h.slice(0, 6), 16); return [n >> 16, n >> 8 & 255, n & 255, h.length === 8 ? parseInt(h.slice(6), 16) / 255 : 1]; }
  if ((m = /^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:[\s,\/]+([\d.]+%?))?\s*\)$/.exec(s))){ var a = m[4] == null ? 1 : /%$/.test(m[4]) ? parseFloat(m[4]) / 100 : +m[4]; return [+m[1], +m[2], +m[3], a]; }
  if ((m = /^hsla?\(\s*([-\d.]+)(?:deg)?[\s,]+([\d.]+)%[\s,]+([\d.]+)%(?:[\s,\/]+([\d.]+%?))?\s*\)$/.exec(s))){ var rgb = hsl2rgb(((+m[1] % 360) + 360) % 360 / 360, +m[2] / 100, +m[3] / 100); rgb.push(m[4] == null ? 1 : /%$/.test(m[4]) ? parseFloat(m[4]) / 100 : +m[4]); return rgb; }
  if (s === "transparent") return [0, 0, 0, 0];
  if (NAMED[s]) return NAMED[s].concat([1]);
  return null;
}
function rgb2hsl(r, g, b){ r /= 255; g /= 255; b /= 255; var mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, h = 0, s = 0, d = mx - mn;
  if (d > 1e-6){ s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn); h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4; h /= 6; } return [h, s, l]; }
function hsl2rgb(h, s, l){ if (s < 1e-6) return [Math.round(l * 255), Math.round(l * 255), Math.round(l * 255)];
  function f(p, q, t){ if (t < 0) t += 1; if (t > 1) t -= 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < 0.5 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; }
  var q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q; return [Math.round(f(p, q, h + 1 / 3) * 255), Math.round(f(p, q, h) * 255), Math.round(f(p, q, h - 1 / 3) * 255)]; }
function hex6(r, g, b){ return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1); }
var NCACHE = {}, NCOUNT = 0;
/* kind : "f" (remplissage, texte), "s" (trait), "sh" (ombre) */
function nightCol(v, kind){
  var key = kind + v; if (NCACHE[key] !== undefined) return NCACHE[key];
  var c = parseCol(v), out = v;
  if (c && c[3] > 0){
    var a = c[3], hx = hex6(c[0] | 0, c[1] | 0, c[2] | 0), hsl = rgb2hsl(c[0], c[1], c[2]), h = hsl[0], s = hsl[1], l = hsl[2], rgb;
    var grey = (Math.max(c[0], c[1], c[2]) - Math.min(c[0], c[1], c[2])) / 255 < 0.12 || s < 0.15;
    if (kind === "sh"){ rgb = grey || l < 0.45 ? [0, 0, 0] : hsl2rgb(h, Math.max(s, 0.6), Math.max(l, 0.62)); a = grey || l < 0.45 ? Math.min(0.7, a * 1.8) : a; }
    else if (NMAP[hx]){ var t = parseInt(NMAP[hx].slice(1), 16); rgb = [t >> 16, t >> 8 & 255, t & 255]; }
    else if (grey){   /* gris : encre → clair ; gris moyen → gris-bleu lisible ; gris clair (grilles, cadres, fonds) → bleu nuit très discret */
      var L = l < 0.5 ? 0.93 - 0.42 * l : l < 0.82 ? 0.70 - (l - 0.5) * 0.4 : kind === "s" ? 0.16 + (1 - l) * 0.9 : 0.11 + (1 - l) * 0.35;
      rgb = hsl2rgb(Math.max(Math.max(c[0], c[1], c[2]) - Math.min(c[0], c[1], c[2]), 0) > 6 ? h : 0.6, L < 0.35 ? 0.36 : 0.2, L);
    }
    else if (l > 0.86){ rgb = hsl2rgb(h, Math.min(s, 0.55), kind === "s" ? 0.34 : 0.13 + (1 - l) * 0.5); }   /* teinte pâle (fond de zone) → teinte sombre */
    else { rgb = hsl2rgb(h, Math.min(0.95, Math.max(s, 0.65)), l < 0.62 ? 0.62 + l * 0.1 : Math.min(l, 0.86)); }   /* couleur vive → éclaircie */
    out = a >= 0.999 ? hex6(rgb[0], rgb[1], rgb[2]) : "rgba(" + rgb[0] + "," + rgb[1] + "," + rgb[2] + "," + (+a.toFixed(3)) + ")";
  }
  if (++NCOUNT > 4000){ NCACHE = {}; NCOUNT = 0; }
  NCACHE[key] = out; return out;
}
function lightCol(v){ if (v && typeof v === "object") return !!v._lt; var c = parseCol(v); if (!c || c[3] < 0.85) return false; var hsl = rgb2hsl(c[0], c[1], c[2]); return hsl[2] > 0.9 && hsl[1] < 0.6; }
S.night = function(col, kind){ return S.studio ? nightCol(col, kind || "f") : col; };
/* map (facultatif) : traductions propres à la simulation, prioritaires : {"#b98a5a":"#1a2130", "s:#4b5768":"#8696ad"}
   (préfixe f: remplissage, s: trait, sh: ombre) ; c.raw(fn) dessine sans traduction. */
S.studioDark = function(c, map){
  if (!c) return c; if (map) c.nightMap = map; if (c._nightOn) return c; c._nightOn = true;
  var ctx = c.ctx, cv = c.cv, P = CanvasRenderingContext2D.prototype; cv._night = true;
  cv.classList.add("sfa-studio-dark", "sfa-studio-night");
  function on(){ return S.studio && !ctx._raw; }
  [["fillStyle", "f"], ["strokeStyle", "s"], ["shadowColor", "sh"]].forEach(function(pk){
    var d = Object.getOwnPropertyDescriptor(P, pk[0]); if (!d || !d.set) return;
    Object.defineProperty(ctx, pk[0], {configurable:true, get:function(){ return d.get.call(ctx); },
      set:function(v){ var n = on(); if (pk[1] === "f") ctx._lt = n && lightCol(v); d.set.call(ctx, n && typeof v === "string" ? own(v, pk[1]) || nightCol(v, pk[1]) : v); }});
  });
  function own(v, kd){ var m = c.nightMap; if (!m) return null; var q = String(v).replace(/\s+/g, "").toLowerCase(); return m[kd + ":" + q] || m[q] || null; }
  ["createLinearGradient", "createRadialGradient", "createConicGradient"].forEach(function(f){
    var nat = ctx[f]; if (typeof nat !== "function") return;
    ctx[f] = function(){ var g = nat.apply(ctx, arguments); if (!on()) return g; var add = g.addColorStop; g._lt = true;
      g.addColorStop = function(o, col){ if (!lightCol(col)) g._lt = false; add.call(g, o, own(col, "f") || nightCol(col, "f")); }; return g; };
  });
  /* fond clair qui couvre (presque) tout le canevas : non peint, la scène reste transparente sur le fond du studio */
  var fr = ctx.fillRect, sv = ctx.save, rs = ctx.restore, stack = [];
  ctx.fillRect = function(x, y, w, h){
    if (on() && ctx._lt){ var m = ctx.getTransform(), aw = Math.abs(w * m.a), ah = Math.abs(h * m.d); if (aw * ah >= 0.8 * cv.width * cv.height) return; }
    return fr.call(ctx, x, y, w, h); };
  ctx.save = function(){ stack.push(ctx._lt); return sv.call(ctx); };
  ctx.restore = function(){ if (stack.length) ctx._lt = stack.pop(); return rs.call(ctx); };
  c.dark = function(){ return !!S.studio; };
  c.raw = function(fn){ ctx._raw = true; try { fn(); } finally { ctx._raw = false; } };
  window.addEventListener("sfa-studio", function(){ if (cv.isConnected) c.resize(); });
  return c;
};
/* ---------- palette de nuit automatique (31/12/2026) ----------
   En mode studio, tout canevas de k.canvas dont l'auteur n'a rien précisé passe en palette de nuit sans que la simulation soit
   modifiée. k.canvas(h, {studio:true}) ou S.studioDark(c) : palette de l'auteur, inchangée ; k.canvas(h, {studio:false}) : jamais.
   À l'entrée en studio on regarde l'image claire déjà dessinée (sceneKind) : scène déjà sombre ou décor réaliste plein cadre
   → palette d'origine ; NIGHT_KEEP liste les exceptions par identifiant. Sinon la couleur est traduite AU MOMENT DU TRACÉ,
   selon son rôle : texte (contraste d'au moins 4,5 avec ce qu'il y a dessous), trait, petit objet, grande surface, dégradé de
   volume (reflets et ordre des tons gardés) ou de fond (assombri). Hors du mode studio, le contexte du canevas reste celui du
   navigateur : rien n'est posé dessus avant l'entrée, tout est retiré à la sortie. */
var NIGHT_KEEP = {"p4-c03-parachute":[0]};   /* id : true (tous les canevas) ou [rangs des canevas gardés] */
/* scènes sombres avec un graphe ou un cartouche blanc incrusté : la palette de nuit y est meilleure (même écriture) */
var NIGHT_FORCE = {"ch-kirchhoff":[0], "ch-catalyse-heterogene":[0], "org-hydrogenation-catalytique-surface":[0], "pq-condensat-bose-einstein":[1]};
var AUTO = [], NBG = [13, 22, 38];
function cl(x, a, b){ return x < a ? a : x > b ? b : x; }
function mix(a, b, t){ return a + (b - a) * t; }
function ramp(x, xs, ys){ for (var i = 1; i < xs.length; i++) if (x <= xs[i]) return mix(ys[i - 1], ys[i], cl((x - xs[i - 1]) / (xs[i] - xs[i - 1]), 0, 1)); return ys[ys.length - 1]; }
function rlum(r, g, b){ function f(v){ v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); } return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); }
function css(rgb, a){ return a >= 0.999 ? hex6(rgb[0], rgb[1], rgb[2]) : "rgba(" + rgb[0] + "," + rgb[1] + "," + rgb[2] + "," + (+a.toFixed(3)) + ")"; }
function info(v){   /* couleur → {c:[r,g,b,a], h, s, l, grey} (gardé en mémoire) */
  var o = info.m[v]; if (o !== undefined) return o;
  if (++info.n > 5000){ info.m = {}; info.n = 0; }
  var c = parseCol(v); if (!c) return (info.m[v] = null);
  var q = rgb2hsl(c[0], c[1], c[2]), d = (Math.max(c[0], c[1], c[2]) - Math.min(c[0], c[1], c[2])) / 255;
  var m = NMAP[hex6(c[0] | 0, c[1] | 0, c[2] | 0)], ink = q[2] < 0.34 && d < 0.22;
  return (info.m[v] = {c:c, h:q[0], s:q[1], l:q[2], d:d, grey:d < 0.12 || q[1] < 0.15 || ink, nm:m && !ink ? parseCol(m).slice(0, 3) : null});   /* nm : couleur SFA éclaircie (table NMAP) */
}
info.m = {}; info.n = 0;
/* surface : t = 0 petit objet (pastille, pointe de flèche) … 1 grande surface */
function surf(i, t, g){   /* g : genre de tracé {rect: cadre droit ou arrondi, part: part du canevas couverte} */
  g = g || {}; var a = i.c[3], l = i.l, h = i.d > 0.02 ? i.h : 0.6, A, B;
  if (i.grey){
    if (l > 0.94 && a < 0.6) return t > 0.6 && (g.rect || g.part > 0.02) ? [hsl2rgb(0.6, 0.4, 0.16), a] : [[255, 255, 255], a * mix(0.6, 0.35, t)];   /* voile blanc → voile de nuit ; petit reflet blanc : reste un reflet */
    if (l < 0.4 && a < 0.45 && g.rond) return [[0, 0, 0], Math.min(0.5, a * 2.2)];              /* ombre portée : reste une ombre */
    A = ramp(l, [0, 0.5, 0.82, 0.9, 1], [0.93, 0.72, 0.58, 0.24, 0.15]); B = ramp(l, [0, 0.25, 0.5, 0.8, 0.9, 1], [0.36, 0.42, 0.42, 0.30, 0.20, 0.145]);
    if (l < 0.4 && g.part > 0.05) B = 0.12 + 0.2 * l; else if (g.rect === 1 && l < 0.4) B = 0.25 + 0.1 * l; else if (g.rond && l > 0.9 && !(g.part > 0.05)) { A = 0.18; B = 0.29; }   /* écran d'appareil : reste sombre ; nuage, vapeur : ardoise */
    var L = mix(A, B, t); return [hsl2rgb(h, L < 0.32 ? 0.40 : L < 0.6 ? 0.20 : 0.24, L), a];
  }
  if (i.h > 0.035 && i.h < 0.12 && l > 0.66 && l < 0.88 && i.s > 0.3 && i.s < 0.97 && a > 0.9 && !(g.part > 0.05) && !(g.rect && t > 0.97)) return [hsl2rgb(i.h, i.s * 0.85, l * 0.93), a];   /* peau, bois clair : gardés */
  if (a < 0.5) return [i.nm || hsl2rgb(h, cl(i.s, 0.55, 0.95) * (g.part > 0.05 && l > 0.75 ? 0.6 : 1), l < 0.62 ? 0.62 + l * 0.08 : Math.min(l, g.part > 0.05 ? 0.55 : 0.80)), a];                          /* voile de couleur */
  A = l < 0.62 ? 0.60 + l * 0.12 : l < 0.86 ? 0.70 : 0.24; B = ramp(l, [0.1, 0.42, 0.56, 0.62, 0.76, 0.9, 1], [0.36, 0.44, 0.55, 0.52, 0.33, 0.21, 0.15]);
  if (l < 0.3 && (g.rect || g.part > 0.05)) B = (g.part > 0.05 ? 0.09 : 0.15) + 0.45 * l;         /* écran sombre : reste sombre */
  if (g.part > 0.12 && l > 0.42) B = Math.min(B, ramp(l, [0.42, 0.6, 0.76], [0.42, 0.38, 0.28]));   /* très grande surface : jamais éblouissante */
  var S1 = l > 0.7 ? Math.min(i.s, 0.5) : i.s; if (g.part > 0.05 && l > 0.78){ S1 = Math.min(S1, h > 0.05 && h < 0.24 ? 0.28 : 0.4); B *= 0.88; }   /* grand fond pâle : teinte sourde, sans olive ni brun sale */
  var q = hsl2rgb(h, mix(cl(i.s, 0.6, 0.95), S1, t), mix(A, B, i.nm ? 1 : t));
  return [i.nm ? [0, 1, 2].map(function(k){ return Math.round(mix(i.nm[k], q[k], t)); }) : q, a];
}
function trait(i, t){   /* trait fin ; un trait épais (t → 1 : route, tuyau, bras) se traite comme une surface */
  if (t > 0) { var f = surf(i, t), g = trait(i, 0); return [[0, 1, 2].map(function(k){ return Math.round(mix(g[0][k], f[0][k], t)); }), mix(g[1], f[1], t)]; }
  var l = i.l, a = i.c[3], h = i.d > 0.02 ? i.h : 0.6;
  if (i.grey){ if (l > 0.94 && a < 0.6) return [[255, 255, 255], a * 0.6];
    var L = ramp(l, [0, 0.5, 0.75, 0.88, 1], [0.93, 0.70, 0.50, 0.27, 0.15]); return [hsl2rgb(h, L < 0.35 ? 0.36 : 0.22, L), a]; }
  if (i.nm) return [i.nm, a];
  if (l > 0.86) return [hsl2rgb(h, Math.min(i.s, 0.55), 0.34), a];
  return [hsl2rgb(h, cl(i.s, 0.6, 0.95), l < 0.62 ? 0.62 + l * 0.1 : Math.min(l, 0.84)), a];
}
/* texte : clair sur fond sombre, sombre sur fond clair, puis poussé jusqu'à un contraste de 5 */
function ecrit(i, bg, ga){   /* ga : transparence globale (un fondu, ga < 0,6, est voulu : on n'y touche pas) */
  var B = rlum(bg[0], bg[1], bg[2]), dk = B < 0.18, h = i.d > 0.02 ? i.h : 0.6, l = i.l, s, L, rgb, n, a = i.c[3], al = ga > 0.6 ? a * ga : a;
  if (i.grey){ s = 0.3; L = dk ? (l > 0.82 ? 0.96 : ramp(l, [0, 0.5, 0.82], [0.94, 0.74, 0.68])) : (l > 0.4 && l < 0.82 ? 0.22 : 0.10); }
  else { s = cl(i.s, 0.55, 0.95); L = dk ? (l < 0.62 ? 0.66 + l * 0.08 : Math.min(l, 0.90)) : 0.24; }
  if (i.nm && dk){ var q = rgb2hsl(i.nm[0], i.nm[1], i.nm[2]); h = q[0]; s = q[1]; L = q[2]; }
  for (n = 0; n < 30; n++){ rgb = hsl2rgb(h, s, L); var T = al < 0.999 ? rlum(mix(bg[0], rgb[0], al), mix(bg[1], rgb[1], al), mix(bg[2], rgb[2], al)) : rlum(rgb[0], rgb[1], rgb[2]);
    if ((Math.max(T, B) + 0.05) / (Math.min(T, B) + 0.05) >= 5) break;
    L += dk ? 0.03 : -0.03; if (L > 0.99 || L < 0.01) { rgb = dk ? [255, 255, 255] : [0, 0, 0]; if (a > 0.5) a = 1; break; } }
  return [rgb, a];
}
/* image claire à l'entrée du studio → "vide", "sombre", "decor" ou "clair" */
var PROBE = null;
function sceneKind(cv){
  var n = 64, d, i, j; if (!cv.width || !cv.height) return "vide";
  try { if (!PROBE){ PROBE = document.createElement("canvas"); PROBE.width = PROBE.height = n; PROBE = PROBE.getContext("2d", {willReadFrequently:true}); }
    PROBE.clearRect(0, 0, n, n); PROBE.drawImage(cv, 0, 0, n, n); d = PROBE.getImageData(0, 0, n, n).data; } catch (e){ return "decor"; }
  var any = 0, pale = 0, dark = 0, edge = 0, ne = 0, mean = 0, epale = 0;
  for (j = 0; j < n; j++) for (i = 0; i < n; i++){ var k = 4 * (j * n + i), a = d[k + 3] / 255; if (a > 0.02) any++;
    var r = d[k] * a + 255 * (1 - a), g = d[k + 1] * a + 255 * (1 - a), b = d[k + 2] * a + 255 * (1 - a), L = (0.299 * r + 0.587 * g + 0.114 * b) / 255, P = L > 0.82 && Math.min(r, g, b) > 185;
    mean += L; if (P) pale++; if (L < 0.32) dark++; if (i < 2 || j < 2 || i > n - 3 || j > n - 3){ ne++; edge += L; if (P) epale++; } }
  var N = n * n; pale /= N; dark /= N; mean /= N; edge /= ne; epale /= ne;
  cv._sc = [pale, dark, mean, edge, epale].map(function(v){ return +v.toFixed(2); });
  if (!any) return "vide";
  if (edge < 0.45 || (edge < 0.7 && (mean < 0.45 || dark > 0.38))) return "sombre";
  if (pale < 0.22 && epale < 0.35) return "decor";
  return "clair";
}
/* image préparée hors écran (carte de chaleur, décor mis en cache) surtout pâle : copie de nuit, refaite quand l'image change */
var IMGS = window.WeakMap ? new WeakMap() : null, LUT = {};
function nightImg(im){
  if (!IMGS || !(im instanceof HTMLCanvasElement) || im.isConnected || im._night || im.width * im.height > 3e6 || im.width < 24 || im.height < 24) return im;
  var n = 32, d, i, e = IMGS.get(im), now = performance.now(); if (e && now - e.t < 40 && now >= e.t) return e.out || im;
  try { sceneKind(im); d = PROBE.getImageData(0, 0, 64, 64).data; } catch (er){ return im; }
  var sig = 0, op = 0, pale = 0; for (i = 0; i < d.length; i += 4){ sig = (sig * 31 + d[i] + d[i + 1] * 3 + d[i + 2] * 7 + d[i + 3]) | 0; if (d[i + 3] > 128){ op++; if (Math.min(d[i], d[i + 1], d[i + 2]) > 195) pale++; } }
  if (e && e.sig === sig){ e.t = now; return e.out || im; }
  e = {t:now, sig:sig, out:null}; IMGS.set(im, e); if (op < 0.6 * 4096 || pale < 0.35 * op) return im;   /* sprite détouré ou vaporeux (bille, nuage) : gardé */
  var o = document.createElement("canvas"), x = o.getContext("2d"); o.width = im.width; o.height = im.height; x.drawImage(im, 0, 0);
  try { var D = x.getImageData(0, 0, o.width, o.height), p = D.data; } catch (er){ return im; }
  for (i = 0; i < p.length; i += 4){ if (!p[i + 3]) continue; var k = (p[i] >> 2) << 12 | (p[i + 1] >> 2) << 6 | p[i + 2] >> 2, v = LUT[k]; if (!v){ v = LUT[k] = surf(info("rgb(" + p[i] + "," + p[i + 1] + "," + p[i + 2] + ")"), 1)[0]; } p[i] = v[0]; p[i + 1] = v[1]; p[i + 2] = v[2]; }
  x.putImageData(D, 0, 0); e.out = o; return o;
}
/* éléments HTML posés dans la scène (notes, boutons, champs) : mêmes tons que les cadres de nuit */
function nightCss(){
  if (document.getElementById("sfa-nuit-css")) return; var e = el("style", {id:"sfa-nuit-css"}), p = "body.sfa-studio .stage.sfa-nuit ";
  e.textContent = p + ".note{background:#16233a!important;color:#e3e9f3!important;border-color:rgba(170,195,235,.22)!important}" + p + ".note *{color:inherit!important}" +
    p + ".note.ok{border-left-color:#3ecf9a!important}" + p + ".note.warn{border-left-color:#f4c542!important}" + p + ".note.bad{border-left-color:#ff7a7a!important}" +
    p + "button," + p + "select{background-color:#1b2a45!important;color:#e3e9f3!important;border-color:rgba(170,195,235,.28)!important;box-shadow:none!important}";
  document.head.appendChild(e);
}
var GFN = ["createLinearGradient", "createRadialGradient", "createConicGradient"];
function nightOn(c){
  var ctx = c.ctx, cv = c.cv; if (c._au) return; c._au = true; cv._night = true; cv.classList.add("sfa-studio-dark", "sfa-studio-night"); cv.style.setProperty("border-radius", "12px", "important");
  var scene = cv.closest ? cv.closest(".stage") : null; if (scene) scene.classList.add("sfa-nuit"); nightCss();
  var P = CanvasRenderingContext2D.prototype, own = {}, nat = {}, D = {};
  ["fillStyle", "strokeStyle", "shadowColor", "globalCompositeOperation"].forEach(function(p){ D[p] = Object.getOwnPropertyDescriptor(P, p); });
  /* f, s : couleurs voulues par l'auteur ; r = posées « telles quelles » (ctx._raw) */
  var st = {f:"#000000", s:"#000000", fr:false, sr:false}, stack = [], fills = [], halo = null;
  var x0, y0, x1, y1, np, na, ot;
  function reset(){ x0 = y0 = 1e9; x1 = y1 = -1e9; np = na = 0; ot = false; }
  function pt(x, y){ if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  reset();
  function put(name, fn){ own[name] = Object.getOwnPropertyDescriptor(ctx, name) || null; nat[name] = ctx[name]; Object.defineProperty(ctx, name, {configurable:true, writable:true, value:fn}); }
  function prop(name, get, set){ own[name] = Object.getOwnPropertyDescriptor(ctx, name) || null; Object.defineProperty(ctx, name, {configurable:true, get:get, set:set}); }
  function style(p, k){ var d = D[p]; prop(p, function(){ return st[k]; }, function(v){ d.set.call(ctx, v); var g = d.get.call(ctx); st[k] = typeof v === "string" ? g : v; st[k + "r"] = !!ctx._raw; }); }
  style("fillStyle", "f"); style("strokeStyle", "s");
  prop("shadowColor", function(){ return D.shadowColor.get.call(ctx); }, function(v){ D.shadowColor.set.call(ctx, ctx._raw || typeof v !== "string" ? v : nightCol(v, "sh")); });
  prop("globalCompositeOperation", function(){ return D.globalCompositeOperation.get.call(ctx); }, function(v){ var m = {multiply:"screen", darken:"lighten", "color-burn":"color-dodge"}; D.globalCompositeOperation.set.call(ctx, !ctx._raw && m[v] || v); });
  GFN.forEach(function(f){ if (typeof ctx[f] !== "function") return;
    put(f, function(){ var g = nat[f].apply(ctx, arguments), add = g.addColorStop; if (ctx._raw) return g; g._mk = [f, arguments]; g._st = []; g._n = {};
      g.addColorStop = function(o, col){ add.call(g, o, col); g._st.push([o, col]); g._n = {}; }; return g; }); });
  /* cadre du tracé en pixels du canevas : [x0, y0, x1, y1, part du canevas, petit côté en px CSS] */
  function box(a, b, c1, d1){
    var m = ctx.getTransform(), X = [m.a * a + m.c * b, m.a * c1 + m.c * b, m.a * a + m.c * d1, m.a * c1 + m.c * d1], Y = [m.b * a + m.d * b, m.b * c1 + m.d * b, m.b * a + m.d * d1, m.b * c1 + m.d * d1];
    var u = cl(Math.min.apply(null, X) + m.e, 0, cv.width), v = cl(Math.min.apply(null, Y) + m.f, 0, cv.height), w = cl(Math.max.apply(null, X) + m.e, 0, cv.width), z = cl(Math.max.apply(null, Y) + m.f, 0, cv.height);
    var kx = Math.hypot(m.a, m.b), ky = Math.hypot(m.c, m.d), q = cv.width / (c.W || cv.width);
    return [u, v, w, z, (w - u) * (z - v) / (cv.width * cv.height || 1), Math.min(Math.abs(c1 - a) * kx, Math.abs(d1 - b) * ky) / q];
  }
  function size(b){ return cl((b[5] - 13) / 26, 0, 1) * cl(b[4] / 0.004, 0, 1); }
  /* dégradé : volume (un ton moyen ou foncé présent) → ordre des tons gardé ; fond (tout est pâle) → assombri */
  function grad(g, t, part){
    var big = part > 0.12, hi = 0;
    var key = Math.round(t * 6) + (big ? "b" : part > 0.04 ? "m" : ""); if (g._n[key]) return g._n[key];
    var I = g._st.map(function(q){ return info(q[1]); }), op = I.filter(function(i){ return i && i.c[3] > 0.3; }), lo = 1, m = 0; op.forEach(function(i){ lo = Math.min(lo, i.l); hi = Math.max(hi, i.l); m += i.l; }); m = op.length ? m / op.length : 1;
    var vol = lo < 0.78 && !(big && m > 0.62), n = nat[g._mk[0]].apply(ctx, g._mk[1]), al = I.some(function(i){ return i && i.c[3] < 0.05; });
    g._st.forEach(function(q, k){ var i = I[k], out = q[1], r;
      if (i){ var a = i.c[3];
        if (al && i.l < 0.4 && i.grey && !op.length) r = [[0, 0, 0], Math.min(0.5, a * 2)];   /* ombre douce */
        else if (al && i.l > 0.94 && i.grey) r = [[255, 255, 255], a * (big ? 0.1 : mix(0.75, 0.3, t))];
        else if (al && !op.length && !i.grey) r = trait(i, 0);
        else if (vol){ var L = op.length && hi < 0.3 && part > 0.04 ? 0.08 + 0.7 * i.l : mix(0.20 + 0.72 * i.l, 0.19 + 0.42 * i.l, big ? 1 : t * 0.75); r = [hsl2rgb(i.d > 0.02 ? i.h : 0.6, i.grey ? Math.max(i.s, 0.12) * 0.9 : i.s * (i.l > 0.85 ? 0.8 : 0.95), L), a]; }
        else r = surf(i, a < 0.3 && !i.grey ? 0 : Math.max(t, 0.8), {part:big ? 0.2 : 0});
        out = css(r[0], r[1]); }
      try { n.addColorStop(q[0], out); } catch (e){} });
    g._n[key] = n; return n;
  }
  function pose(p, v){ D[p].set.call(ctx, v); }
  function opaque(v){ if (typeof v === "object") return !!(v && v._st && v._st.length && v._st.every(function(q){ var i = info(q[1]); return i && i.c[3] > 0.9; })); var i = info(v); return !!i && i.c[3] > 0.9; }
  function pale(v){ if (typeof v === "object") return !!(v && v._st && v._st.length && v._st.every(function(q){ var i = info(q[1]); return i && i.l > 0.84; })); var i = info(v); return !!i && i.l > 0.88 && (i.grey || i.l > 0.9); }
  /* couleur de remplissage pour ce cadre ; note la surface peinte (fond des textes à venir) */
  function peins(b, rect){
    var v = st.f, t = size(b), i, r;
    if (st.fr) { pose("fillStyle", v); fills.push([b, null, 0]); return; }
    if (typeof v === "object"){ pose("fillStyle", v && v._st ? grad(v, t, b[4]) : v); fills.push([b, null, 0]); return; }
    i = info(v); if (!i){ pose("fillStyle", v); fills.push([b, null, 0]); return; }
    if (rect === 2 && i.l > 0.6) t = 1;                     /* tuiles et bandes : même règle quelle que soit la taille */
    if (rect && i.l < 0.35 && (rect === 2 ? b[5] > 3 && i.grey : b[5] > 10.5 && b[4] > 0.0012)) t = 1;                           /* petit afficheur, carreau noir */
    r = surf(i, t, {rect:rect, rond:rect === 0 && ot, part:b[4]}); pose("fillStyle", css(r[0], r[1]));
    if (r[1] * ctx.globalAlpha > 0.05) fills.push([b, r[0], rect && ctx.globalCompositeOperation === "source-over" ? r[1] * ctx.globalAlpha : 0]);
    if (fills.length > 4000) fills.splice(0, 2000);
  }
  /* suite de bandes ou de carreaux jointifs (franges, spectre, échelle de pH, image en carreaux) : les couleurs sont des données,
     on les garde telles quelles, sauf si elles sont surtout pâles (carte sur fond blanc). Une suite se reconnaît à partir de 8 bandes ;
     elle est retenue d'un dessin à l'autre (clé : ligne ou colonne). */
  var suite = null, bandes = {}, nb = 0;
  function bande(x, y, w, h){
    var i = typeof st.f === "string" && !st.fr ? info(st.f) : null; if (!i || i.c[3] < 0.9 || Math.min(w, h) > 14){ suite = null; return false; }
    var s0 = suite, kh = "h" + Math.round(y) + "," + Math.round(h), kv = "v" + Math.round(x) + "," + Math.round(w);
    var o = s0 && w <= 14 && Math.abs(y - s0.y) < 0.6 && Math.abs(h - s0.h) < 0.6 && x > s0.x && Math.abs(x - s0.x - s0.w) < 1.4 ? kh : s0 && h <= 14 && Math.abs(x - s0.x) < 0.6 && Math.abs(w - s0.w) < 0.6 && y > s0.y && Math.abs(y - s0.y - s0.h) < 1.4 ? kv : "";
    suite = {x:x, y:y, w:w, h:h, k:o, n:o ? s0.n + 1 : 1, p:(o ? s0.p : 0) + (i.l > 0.86 ? 1 : 0), c:o && s0.c ? s0.c : {}}; suite.c[st.f] = 1;
    if (o && suite.n >= 8 && Object.keys(suite.c).length > 3){ if (!bandes[o] && ++nb > 600){ bandes = {}; nb = 0; } bandes[o] = suite.p > 0.5 * suite.n ? 1 : 2; }
    return (bandes[kh] || bandes[kv]) === 2;
  }
  put("beginPath", function(){ reset(); return nat.beginPath.call(ctx); });
  put("moveTo", function(x, y){ pt(x, y); np++; return nat.moveTo.call(ctx, x, y); });
  put("lineTo", function(x, y){ pt(x, y); np++; return nat.lineTo.call(ctx, x, y); });
  put("arcTo", function(a, b, c1, d, r){ pt(a, b); pt(c1, d); na++; return nat.arcTo.call(ctx, a, b, c1, d, r); });
  put("quadraticCurveTo", function(a, b, x, y){ pt(a, b); pt(x, y); ot = true; return nat.quadraticCurveTo.call(ctx, a, b, x, y); });
  put("bezierCurveTo", function(a, b, c1, d, x, y){ pt(a, b); pt(c1, d); pt(x, y); ot = true; return nat.bezierCurveTo.call(ctx, a, b, c1, d, x, y); });
  put("arc", function(x, y, r){ pt(x - r, y - r); pt(x + r, y + r); ot = true; return nat.arc.apply(ctx, arguments); });
  put("ellipse", function(x, y, r, q){ var R = Math.max(r, q); pt(x - (arguments[4] ? R : r), y - (arguments[4] ? R : q)); pt(x + (arguments[4] ? R : r), y + (arguments[4] ? R : q)); ot = true; return nat.ellipse.apply(ctx, arguments); });
  put("rect", function(x, y, w, h){ pt(x, y); pt(x + w, y + h); na += 4; return nat.rect.call(ctx, x, y, w, h); });
  if (ctx.roundRect) put("roundRect", function(x, y, w, h){ pt(x, y); pt(x + w, y + h); na += 4; return nat.roundRect.apply(ctx, arguments); });
  /* fond clair qui couvre (presque) tout : effacé au lieu d'être peint, la scène se fond dans le fond du studio */
  function fond(b, x, y, w, h){
    if (st.fr || b[4] < 0.8 || !pale(st.f) || ctx.globalCompositeOperation !== "source-over") return false;
    var a = opaque(st.f) ? ctx.globalAlpha : typeof st.f === "string" ? info(st.f).c[3] * ctx.globalAlpha : 0;
    nat.save.call(ctx); if (w === undefined) nat.clip.call(ctx); D.shadowColor.set.call(ctx, "transparent"); pose("fillStyle", "#000"); ctx.globalAlpha = a; D.globalCompositeOperation.set.call(ctx, "destination-out");
    if (w === undefined){ nat.setTransform.call(ctx, 1, 0, 0, 1, 0, 0); nat.fillRect.call(ctx, 0, 0, cv.width, cv.height); } else nat.fillRect.call(ctx, x, y, w, h);
    nat.restore.call(ctx); if (a > 0.9) fills = []; return true;
  }
  nat.clip = ctx.clip; nat.setTransform = ctx.setTransform;
  put("save", function(){ stack.push({f:st.f, s:st.s, fr:st.fr, sr:st.sr}); return nat.save.call(ctx); });
  put("restore", function(){ if (stack.length) st = stack.pop(); return nat.restore.call(ctx); });
  put("clearRect", function(x, y, w, h){ var b = box(x, y, x + w, y + h); if (b[4] > 0.8) fills = []; else fills.push([b, NBG, 1]); return nat.clearRect.call(ctx, x, y, w, h); });
  put("fillRect", function(x, y, w, h){ var b = box(x, y, x + w, y + h); if (fond(b, x, y, w, h)) return; if (bande(x, y, w, h)){ pose("fillStyle", st.f); fills.push([b, null, 0]); } else peins(b, 2); return nat.fillRect.call(ctx, x, y, w, h); });
  put("fill", function(p){ var b = p && typeof p === "object" ? [0, 0, cv.width, cv.height, 0.02, 40] : box(x0, y0, x1, y1), rc = !ot && na >= 4 && np <= 6;
    if (x1 < x0 && !(p && typeof p === "object")) return nat.fill.apply(ctx, arguments);
    if (rc && fond(b)) return; peins(b, rc ? 1 : 0); return nat.fill.apply(ctx, arguments); });
  function traceur(){ var v = st.s, i; if (st.sr) { pose("strokeStyle", v); return; }
    var m = ctx.getTransform(), t = cl((ctx.lineWidth * Math.hypot(m.a, m.b) * (c.W || cv.width) / cv.width - 9) / 14, 0, 1);
    if (typeof v === "object"){ pose("strokeStyle", v && v._st ? grad(v, t, 0) : v); return; }
    i = info(v); if (!i) { pose("strokeStyle", v); return; } var r = trait(i, t); pose("strokeStyle", css(r[0], r[1])); }
  put("stroke", function(p){ traceur(); var m = ctx.lineWidth / 2; if (m > 2 && x1 >= x0 && !(p && typeof p === "object")) fills.push([box(x0 - m, y0 - m, x1 + m, y1 + m), null, 0]); return nat.stroke.apply(ctx, arguments); });   /* trait épais : un texte peut être posé dessus */
  put("strokeRect", function(){ traceur(); return nat.strokeRect.apply(ctx, arguments); });
  put("drawImage", function(im, a, b, w, h){ var n = arguments.length, q = n >= 9 ? [arguments[5], arguments[6], arguments[7], arguments[8]] : [a, b, w || im.width, h || im.height]; fills.push([box(q[0], q[1], q[0] + q[2], q[1] + q[3]), null, 0]); if (!ctx._raw) arguments[0] = nightImg(im); return nat.drawImage.apply(ctx, arguments); });
  put("putImageData", function(){ fills.push([[0, 0, cv.width, cv.height, 1, 100], null, 0]); return nat.putImageData.apply(ctx, arguments); });
  /* fond sous un texte : connu d'après les surfaces peintes, sinon lu sur le canevas (gardé 120 ms) */
  var lu = {}, nl = 0;
  function tbox(s, x, y){ var m = ctx.measureText(s), w = m.width, al = ctx.textAlign, u = al === "center" ? x - w / 2 : al === "right" || al === "end" ? x - w : x; var A = m.actualBoundingBoxAscent || 6, d = m.actualBoundingBoxDescent || 0, b = box(u, y - A, u + w, y + d), T = ctx.getTransform();
    if (Math.abs(T.b) > 0.03 * Math.abs(T.a)) b.inc = [0.1, 0.3, 0.5, 0.7, 0.9].map(function(k){ var X = u + w * k, Y = y + (d - A) / 2; return [Math.round(T.a * X + T.c * Y + T.e), Math.round(T.b * X + T.d * Y + T.f)]; });   /* texte incliné : points pris sur sa ligne */
    return b; }
  function dessous(b){
    var base = NBG, over = [], k, f; if (b[2] - b[0] < 1 || b[3] - b[1] < 1) return base;
    for (k = fills.length - 1; k >= 0; k--){ f = fills[k]; var q = f[0]; if (q[2] <= b[0] || q[0] >= b[2] || q[3] <= b[1] || q[1] >= b[3] || (q[2] - q[0]) * (q[3] - q[1]) < 4) continue;
      if (!f[1] || !f[2] || !(q[0] <= b[0] + 2 && q[1] <= b[1] + 2 && q[2] >= b[2] - 2 && q[3] >= b[3] - 2)) return lis(b);
      over.push(f); if (f[2] > 0.97) break; }
    for (k = over.length - 1; k >= 0; k--){ f = over[k]; base = [0, 1, 2].map(function(j){ return mix(base[j], f[1][j], f[2]); }); }
    return base;
  }
  function lis(b){
    var key = Math.round(b[0]) + "," + Math.round(b[1]) + "," + Math.round(b[2]), now = performance.now(), e = lu[key]; if (e && now - e[0] < 120 && now >= e[0]) return e[1];
    if (++nl > 800){ lu = {}; nl = 0; }
    try { var w = Math.max(1, Math.round(b[2] - b[0])), h = Math.max(1, Math.round(b[3] - b[1])), R = [], j, k, n;
      if (b.inc) b.inc.forEach(function(p){ var d = ctx.getImageData(p[0], p[1], 1, 1).data, a = d[3] / 255; R.push([d[0] * a + NBG[0] * (1 - a), d[1] * a + NBG[1] * (1 - a), d[2] * a + NBG[2] * (1 - a)]); });
      else for (j = 0; j < 2; j++){ var d = ctx.getImageData(Math.round(b[0]), Math.round(b[1] + h * (j ? 0.75 : 0.3)), w, 1).data; n = Math.max(1, Math.floor(w / 16));
        for (k = 0; k < w; k += n){ var a = d[4 * k + 3] / 255; R.push([d[4 * k] * a + NBG[0] * (1 - a), d[4 * k + 1] * a + NBG[1] * (1 - a), d[4 * k + 2] * a + NBG[2] * (1 - a)]); } }
      R.sort(function(p, q){ return p[0] + 2 * p[1] + p[2] - q[0] - 2 * q[1] - q[2]; }); e = R[R.length >> 1]; var p = R[Math.floor(R.length * 0.15)], q = R[Math.floor(R.length * 0.85)], u = rlum(p[0], p[1], p[2]), v = rlum(q[0], q[1], q[2]);
      if (u < 0.13 && v > 0.2 && (v + 0.05) / (u + 0.05) > 2.6){ e = NBG.slice(); e.mix = true; }   /* à cheval sur du clair et du sombre : texte clair à liseré de nuit */
    } catch (er){ e = NBG; }
    lu[key] = [now, e]; return e;
  }
  put("strokeText", function(s, x, y){
    var v = st.s, bg, i; if (st.sr || typeof v !== "string" || !(i = info(v))){ traceur(); }
    else { if (i.l > 0.8){ bg = dessous(tbox(s, x, y)); if (rlum(bg[0], bg[1], bg[2]) > 0.12) bg = NBG; pose("strokeStyle", css(bg.map(Math.round), i.c[3])); }   /* liseré blanc → liseré de la couleur du fond */
      else if (i.l < 0.35) pose("strokeStyle", css(NBG, i.c[3])); else traceur(); }
    var hc = parseCol(D.strokeStyle.get.call(ctx)); halo = hc && hc[3] * ctx.globalAlpha > 0.5 && ctx.lineWidth >= 2 ? [String(s), x, y, hc] : null;
    return nat.strokeText.apply(ctx, arguments); });
  put("fillText", function(s, x, y){
    var v = st.f, i; if (st.fr || typeof v !== "string" || !(i = info(v))){ pose("fillStyle", typeof v === "object" && v && v._st && !st.fr ? grad(v, 0, 0) : v); return nat.fillText.apply(ctx, arguments); }
    if (i.c[3] > 0 && ctx.globalAlpha > 0.02){ var bg = halo && halo[0] === String(s) && halo[1] === x && halo[2] === y ? halo[3] : dessous(tbox(s, x, y)); var r = ecrit(i, bg, ctx.globalAlpha); pose("fillStyle", css(r[0], r[1]));
      if (bg.mix){ nat.save.call(ctx); D.shadowColor.set.call(ctx, "transparent"); ctx.lineJoin = "round"; ctx.lineWidth = cl(tbox(s, x, y)[5] * 0.4, 2, 5); pose("strokeStyle", css(NBG, 0.85)); nat.strokeText.apply(ctx, arguments); nat.restore.call(ctx); } }
    halo = null; return nat.fillText.apply(ctx, arguments); });
  c.dark = function(){ return !!(S.studio && cv._night); };
  c.raw = function(fn){ ctx._raw = true; try { fn(); } finally { ctx._raw = false; } };
  c._auVide = function(){ st = {f:"#000000", s:"#000000", fr:false, sr:false}; stack = []; fills = []; lu = {}; reset(); };
  c._auFin = function(){ Object.keys(own).forEach(function(p){ delete ctx[p]; if (own[p]) Object.defineProperty(ctx, p, own[p]); });
    cv._night = false; cv.classList.remove("sfa-studio-dark", "sfa-studio-night"); cv.style.removeProperty("border-radius"); if (scene) scene.classList.remove("sfa-nuit"); c._au = false; delete c.dark; delete c.raw; delete c._auVide; delete c._auFin; };
}
/* après la mise en page du studio (jamais pendant : la scène peut avoir un instant une largeur que l'auteur n'a pas prévue) */
function redessine(c){ setTimeout(function(){ try { if (c.cv.isConnected) c.resize(); } catch (e){} }, 0); }
/* entrée (ou sortie) du studio : une décision par canevas ; un canevas encore vide est revu un peu plus tard */
function nightAuto(essai){
  if (!S.studio){ AUTO.forEach(function(c){ c.cv._auto = ""; if (c._auFin){ c._auFin(); redessine(c); } }); return; }
  var vides = false, id = window.SFA_SIMPAGE;
  AUTO.forEach(function(c, rang){ var cv = c.cv, X = NIGHT_KEEP[id]; if (c._nightOn || c._au || cv._auto || !cv.isConnected || cv.classList.contains("sfa-studio-dark")) return;
    var F = NIGHT_FORCE[id], k = X === true || (X && X.indexOf(rang) >= 0) ? "exception" : F && F.indexOf(rang) >= 0 ? "clair" : sceneKind(cv); if (k === "vide"){ if (essai < 40) { vides = true; return; } k = "clair"; }
    cv._auto = k === "clair" ? "nuit" : k; if (k === "clair"){ nightOn(c); redessine(c); } });
  if (vides) setTimeout(function(){ if (S.studio) nightAuto(essai + 1); }, 50);
}
window.addEventListener("sfa-studio", function(){ nightAuto(0); });
S.draw = {
  /* repère : {x0,x1,y0,y1, l,r,t,b, stepX, stepY, xl, yl, grid, equal, hideZero, arrows} → fonctions X(x), Y(y) */
  axes: function(c, opt, opt2){
    if (opt && opt.ctx){ c = opt; opt = opt2; }   /* compat : axes(c, c, opt) */
    opt = opt || {};
    var L = opt.l || 46, R = opt.r || 16, T = opt.t || 16, B = opt.b || 34;
    var W = c.W, H = c.H, ctx = c.ctx;
    if (opt.equal){   /* même échelle en x et en y : on centre la zone de tracé */
      var wpx = W - L - R, hpx = H - T - B, u0 = Math.min(wpx / (opt.x1 - opt.x0), hpx / (opt.y1 - opt.y0));
      var ddx = (wpx - u0 * (opt.x1 - opt.x0)) / 2, ddy = (hpx - u0 * (opt.y1 - opt.y0)) / 2;
      L += ddx; R += ddx; T += ddy; B += ddy;
    }
    var ax = {x0:opt.x0, x1:opt.x1, y0:opt.y0, y1:opt.y1};
    ax.X = function(x){ return L + (x - ax.x0) / (ax.x1 - ax.x0) * (W - L - R); };
    ax.Y = function(y){ return H - B - (y - ax.y0) / (ax.y1 - ax.y0) * (H - T - B); };
    ax.ix = function(px){ return ax.x0 + (px - L) / (W - L - R) * (ax.x1 - ax.x0); };
    ax.iy = function(py){ return ax.y0 + (H - B - py) / (H - T - B) * (ax.y1 - ax.y0); };
    ax.L = L; ax.R = W - R; ax.T = T; ax.B = H - B;
    /* pas « rond » ; moins de graduations sur un petit écran */
    function nice(span, px){ var target = Math.max(4, Math.min(8, px / 62)), raw = span / target, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p; return (m < 1.5 ? 1 : m < 3.5 ? 2 : m < 7.5 ? 5 : 10) * p; }
    var spanX = ax.x1 - ax.x0, spanY = ax.y1 - ax.y0;
    var sx = opt.stepX || nice(spanX, W - L - R), sy = opt.stepY || nice(spanY, H - T - B);
    if (opt.equal && !opt.stepX && !opt.stepY){ sx = sy = Math.max(sx, sy); }
    if (!(sx > 0) || !isFinite(sx) || spanX / sx > 400) sx = spanX / 8 || 1;
    if (!(sy > 0) || !isFinite(sy) || spanY / sy > 400) sy = spanY / 8 || 1;
    var cr = function(v){ return Math.round(v) + 0.5; };   /* traits nets d'un pixel */
    var xs = [], ys = [], gx, gy;
    for (gx = Math.ceil(ax.x0 / sx - 1e-9) * sx; gx <= ax.x1 + 1e-9 * Math.abs(sx); gx += sx) xs.push(Math.abs(gx) < sx * 1e-9 ? 0 : gx);
    for (gy = Math.ceil(ax.y0 / sy - 1e-9) * sy; gy <= ax.y1 + 1e-9 * Math.abs(sy); gy += sy) ys.push(Math.abs(gy) < sy * 1e-9 ? 0 : gy);
    ctx.save(); ctx.lineWidth = 1; ctx.lineCap = "butt"; ctx.setLineDash([]);
    if (opt.grid !== false){
      ctx.strokeStyle = GRID; ctx.beginPath();
      xs.forEach(function(v){ var p = cr(ax.X(v)); ctx.moveTo(p, T); ctx.lineTo(p, H - B); });
      ys.forEach(function(v){ var p = cr(ax.Y(v)); ctx.moveTo(L, p); ctx.lineTo(W - R, p); });
      ctx.stroke();
    }
    var yx = (ax.y0 <= 0 && ax.y1 >= 0) ? ax.Y(0) : H - B, xy = (ax.x0 <= 0 && ax.x1 >= 0) ? ax.X(0) : L;
    var yxc = cr(yx), xyc = cr(xy);
    /* axes + petites graduations */
    ctx.strokeStyle = AXIS; ctx.lineWidth = 1.25; ctx.beginPath();
    ctx.moveTo(L, yxc); ctx.lineTo(W - R, yxc); ctx.moveTo(xyc, T); ctx.lineTo(xyc, H - B);
    xs.forEach(function(v){ var p = cr(ax.X(v)); ctx.moveTo(p, yxc - 2.5); ctx.lineTo(p, yxc + 2.5); });
    ys.forEach(function(v){ var p = cr(ax.Y(v)); ctx.moveTo(xyc - 2.5, p); ctx.lineTo(xyc + 2.5, p); });
    ctx.stroke();
    if (opt.arrows){   /* flèches au bout des axes (facultatif) */
      ctx.fillStyle = AXIS; ctx.beginPath();
      ctx.moveTo(W - R + 6, yxc); ctx.lineTo(W - R - 2, yxc - 4); ctx.lineTo(W - R - 2, yxc + 4); ctx.closePath();
      ctx.moveTo(xyc, T - 6); ctx.lineTo(xyc - 4, T + 2); ctx.lineTo(xyc + 4, T + 2); ctx.closePath(); ctx.fill();
    }
    /* étiquettes des graduations : on en saute si elles se chevauchent */
    ctx.font = "600 10.5px " + FONT; ctx.fillStyle = TICK;
    var lx = xs.filter(function(v){ return !(v === 0 && opt.hideZero); }).map(function(v){ return [v, S.fmt(v, 3).replace(/<[^>]+>/g, "")]; });
    var wmax = 0; lx.forEach(function(p){ wmax = Math.max(wmax, ctx.measureText(p[1]).width); });
    var pxs = xs.length > 1 ? Math.abs(ax.X(xs[1]) - ax.X(xs[0])) : 1e9, kx = Math.max(1, Math.ceil((wmax + 8) / pxs));
    var pys = ys.length > 1 ? Math.abs(ax.Y(ys[0]) - ax.Y(ys[1])) : 1e9, ky = Math.max(1, Math.ceil(16 / pys));
    ctx.textAlign = "center"; ctx.textBaseline = "top";
    lx.forEach(function(p){ var i = Math.round((p[0] - xs[0]) / sx); if (i % kx) return;
      /* « 0 » à l'origine : décalé à gauche de l'axe vertical, comme dans un manuel */
      if (p[0] === 0 && Math.abs(ax.X(0) - xy) < 1 && xy > L + 8){ ctx.save(); ctx.textAlign = "right"; ctx.fillText(p[1], xy - 5, Math.min(H - B, yx) + 5); ctx.restore(); return; }
      ctx.fillText(p[1], ax.X(p[0]), Math.min(H - B, yx) + 5); });
    ctx.textAlign = "right"; ctx.textBaseline = "middle";
    ys.forEach(function(v, i){ if (v === 0 || i % ky) return; ctx.fillText(S.fmt(v, 3), Math.max(L, xy) - 6, ax.Y(v)); });
    /* noms des axes, avec un liseré de la couleur du fond */
    ctx.font = "700 11.5px " + FONT; ctx.fillStyle = LAB;
    if (opt.xl){
      ctx.textAlign = "right";
      /* axe en bas du cadre et marge suffisante : nom sous les graduations, à l'abri des tracés */
      if (Math.abs(yx - (H - B)) < 1 && B >= 30 && H - yx >= 30){ ctx.textBaseline = "top"; ctx.fillText(opt.xl, W - R, yx + 18); }
      else { ctx.textBaseline = "bottom"; haloText(ctx, opt.xl, W - R, yx - 5, bgAt(ctx, W - R - 4, yx - 10), true); }
    }
    if (opt.yl){ ctx.textAlign = "left"; ctx.textBaseline = "top"; haloText(ctx, opt.yl, xy + 7, T, bgAt(ctx, xy + 12, T + 6), true); }
    ctx.restore();
    return ax;
  },
  /* trace y = f(x) dans le repère ax ; gère les discontinuités (sauts > H) */
  fn: function(c, ax, f, color, width, dash){
    var ctx = c.ctx, n = Math.max(240, Math.round((ax.R - ax.L) * 2)), started = false, prevY = null;
    ctx.save(); ctx.beginPath(); ctx.rect(ax.L, ax.T - 3, ax.R - ax.L, ax.B - ax.T + 6); ctx.clip();
    ctx.strokeStyle = color || "#1e3f8f"; ctx.lineWidth = width || 2.4; ctx.lineJoin = "round"; ctx.lineCap = dash ? "butt" : "round";
    ctx.setLineDash(dash || []);
    ctx.beginPath();
    for (var i = 0; i <= n; i++){
      var x = ax.x0 + (ax.x1 - ax.x0) * i / n, y = f(x), py = ax.Y(y);
      if (!isFinite(y) || isNaN(y) || (prevY !== null && Math.abs(py - prevY) > c.H * 1.5)){ started = false; prevY = isFinite(y) ? py : null; continue; }
      if (py < -4 * c.H) py = -4 * c.H; else if (py > 5 * c.H) py = 5 * c.H;   /* évite les tracés géants hors cadre */
      if (!started){ ctx.moveTo(ax.X(x), py); started = true; } else ctx.lineTo(ax.X(x), py);
      prevY = py;
    }
    ctx.stroke(); ctx.restore();
  },
  /* point : les points « repères » (rayon ≥ 4,5) ont un halo et un liseré blanc */
  dot: function(c, x, y, r, color){
    var ctx = c.ctx; r = r || 5; color = color || "#13233a";
    if (!isFinite(x) || !isFinite(y)) return;
    ctx.save(); ctx.setLineDash([]);
    if (r >= 4.5 && r <= 14){ ctx.globalAlpha = 0.16; ctx.beginPath(); ctx.arc(x, y, r + 4, 0, 2 * Math.PI); ctx.fillStyle = color; ctx.fill(); ctx.globalAlpha = 1; }
    ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fillStyle = color; ctx.fill();
    if (r >= 4.5){ ctx.lineWidth = Math.min(2, r * 0.28); ctx.strokeStyle = "rgba(255,255,255,.95)"; ctx.stroke(); }
    ctx.restore();
  },
  line: function(c, x1, y1, x2, y2, color, w, dash){ var ctx = c.ctx; ctx.save(); ctx.strokeStyle = color || "#13233a"; ctx.lineWidth = w || 2; ctx.lineCap = dash ? "butt" : "round"; ctx.setLineDash(dash || []); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore(); },
  /* flèche à pointe effilée ; la pointe se réduit pour les flèches courtes */
  arrow: function(c, x1, y1, x2, y2, color, w){
    var ctx = c.ctx, dx = x2 - x1, dy = y2 - y1, len = Math.sqrt(dx * dx + dy * dy);
    if (!isFinite(len)) return;
    w = w || 2; color = color || "#13233a";
    var a = Math.atan2(dy, dx), h = Math.min(8 + w * 1.8, Math.max(len * 0.5, 4)), sp = 0.42;
    ctx.save(); ctx.setLineDash([]); ctx.strokeStyle = ctx.fillStyle = color; ctx.lineWidth = w; ctx.lineCap = "round"; ctx.lineJoin = "round";
    if (len > h * 0.8){ ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2 - Math.cos(a) * h * 0.7, y2 - Math.sin(a) * h * 0.7); ctx.stroke(); }
    if (len < 0.5){ ctx.restore(); return; }
    ctx.beginPath(); ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - h * Math.cos(a - sp), y2 - h * Math.sin(a - sp));
    ctx.lineTo(x2 - h * 0.72 * Math.cos(a), y2 - h * 0.72 * Math.sin(a));
    ctx.lineTo(x2 - h * Math.cos(a + sp), y2 - h * Math.sin(a + sp));
    ctx.closePath(); ctx.lineWidth = 1; ctx.fill(); ctx.stroke(); ctx.restore();
  },
  /* texte : {size, color, align, base, weight, math, bg, halo (true ou couleur), font} */
  text: function(c, s, x, y, opt){
    opt = opt || {}; var ctx = c.ctx; ctx.save(); s = String(s == null ? "" : s);
    var size = opt.size || 13;
    ctx.font = opt.font || ((opt.italic ? "italic " : "") + (opt.weight || 700) + " " + size + "px " + (opt.math ? "'STIX Two Text', 'Cambria Math', serif" : opt.mono ? "'JetBrains Mono', ui-monospace, monospace" : FONT));
    ctx.fillStyle = opt.color || "#0f1b2d"; ctx.textAlign = opt.align || "center"; ctx.textBaseline = opt.base || "middle";
    if (opt.bg){
      var w = ctx.measureText(s).width + 10, hh = size + 7;
      var bx = ctx.textAlign === "left" || ctx.textAlign === "start" ? x - 5 : ctx.textAlign === "right" || ctx.textAlign === "end" ? x - w + 5 : x - w / 2;
      var by = ctx.textBaseline === "top" ? y - 3 : ctx.textBaseline === "bottom" || ctx.textBaseline === "alphabetic" ? y - hh + 3 : y - hh / 2;
      ctx.fillStyle = opt.bg; rrect(ctx, bx, by, w, hh, Math.min(6, hh / 2)); ctx.fill();
      ctx.fillStyle = opt.color || "#0f1b2d";
    }
    if (opt.halo){ haloText(ctx, s, x, y, opt.halo === true ? bgAt(ctx, x, y) : opt.halo, opt.halo === true); }
    else ctx.fillText(s, x, y);
    ctx.restore();
  },
  /* ---- aides facultatives (nouvelles) ---- */
  /* étiquette en pastille teintée : label(c, "E₁ pH 8,73", x, y, {color, align, size, fill}) */
  label: function(c, s, x, y, opt){
    opt = opt || {}; var col = opt.color || S.draw.palette.ink;
    S.draw.text(c, s, x, y, {size:opt.size || 11.5, weight:opt.weight || 800, color:col, align:opt.align, base:opt.base, math:opt.math,
      bg:opt.fill || (tint(col, 0.12) === col ? "rgba(255,255,255,.92)" : tint(col, 0.12))});
  },
  /* halo lumineux (source, étoile, point chaud) */
  glow: function(c, x, y, r, color, a){
    var ctx = c.ctx; if (!isFinite(x) || !isFinite(y) || !(r > 0)) return;
    var g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, tint(color || "#f4c542", a == null ? 0.55 : a)); g.addColorStop(1, tint(color || "#f4c542", 0));
    ctx.save(); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 2 * Math.PI); ctx.fill(); ctx.restore();
  },
  /* cartouche arrondi (légende, encadré) : panel(c, x, y, w, h, {fill, stroke, radius, shadow, title}) */
  panel: function(c, x, y, w, h, opt){
    opt = opt || {}; var ctx = c.ctx; ctx.save();
    if (opt.shadow !== false){ ctx.shadowColor = "rgba(15,27,45,.10)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 2; }
    rrect(ctx, x, y, w, h, opt.radius == null ? 9 : opt.radius); ctx.fillStyle = opt.fill || "rgba(255,255,255,.96)"; ctx.fill();
    ctx.shadowColor = "transparent"; ctx.lineWidth = 1; ctx.strokeStyle = opt.stroke || "#e3e7ed"; ctx.stroke();
    if (opt.title){ ctx.font = "800 10px " + FONT; ctx.fillStyle = opt.titleColor || "#5f6b7a"; ctx.textAlign = "left"; ctx.textBaseline = "top"; ctx.fillText(String(opt.title).toUpperCase(), x + 10, y + 8); }
    ctx.restore();
  },
  /* légende : legend(c, [[couleur, "texte", tirets?], …], x, y, {box:true}) → hauteur occupée */
  legend: function(c, items, x, y, opt){
    opt = opt || {}; var ctx = c.ctx, lh = 17, w = 0;
    ctx.save(); ctx.font = "600 11px " + FONT;
    items.forEach(function(it){ w = Math.max(w, ctx.measureText(it[1]).width); });
    var bw = w + 38, bh = items.length * lh + 10;
    if (opt.align === "right") x -= bw;
    if (opt.box !== false) S.draw.panel(c, x, y, bw, bh, {shadow:false});
    items.forEach(function(it, i){
      var yy = y + 5 + lh * i + lh / 2;
      ctx.strokeStyle = it[0]; ctx.lineWidth = 3; ctx.lineCap = it[2] ? "butt" : "round"; ctx.setLineDash(it[2] ? [5, 4] : []);
      ctx.beginPath(); ctx.moveTo(x + 9, yy); ctx.lineTo(x + 25, yy); ctx.stroke();
      ctx.setLineDash([]); ctx.fillStyle = "#2c3a4e"; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillText(it[1], x + 31, yy);
    });
    ctx.restore(); return bh;
  },
  /* afficheur d'instrument (type pH-mètre) : display(c, "2,88", x, y, {w, h, caption, color}) ; x, y = centre */
  display: function(c, s, x, y, opt){
    opt = opt || {}; var ctx = c.ctx, w = opt.w || 104, h = opt.h || 50, x0 = x - w / 2, y0 = y - h / 2;
    ctx.save();
    rrect(ctx, x0, y0, w, h, 8); ctx.fillStyle = "#13233a"; ctx.fill();
    rrect(ctx, x0 + 5, y0 + 5, w - 10, h - (opt.caption ? 19 : 10), 5); ctx.fillStyle = opt.screen || "#e8f3ec"; ctx.fill();
    ctx.fillStyle = opt.color || "#13233a"; ctx.font = "600 " + (opt.size || Math.round(h * 0.42)) + "px 'JetBrains Mono', ui-monospace, monospace";
    ctx.textAlign = "center"; ctx.textBaseline = "middle"; ctx.fillText(String(s), x, y0 + 5 + (h - (opt.caption ? 19 : 10)) / 2 + 1);
    if (opt.caption){ ctx.font = "700 9px " + FONT; ctx.fillStyle = "#c9d3df"; ctx.fillText(opt.caption, x, y0 + h - 7); }
    ctx.restore();
  },
  /* aire sous la courbe entre a et b (ou entre f et g si g est une fonction) */
  area: function(c, ax, f, a, b, color, alpha, g){
    var ctx = c.ctx, n = Math.max(60, Math.round(Math.abs(ax.X(b) - ax.X(a)))), i, x;
    var base = typeof g === "function" ? g : function(){ return typeof g === "number" ? g : 0; };
    ctx.save(); ctx.beginPath(); ctx.rect(ax.L, ax.T, ax.R - ax.L, ax.B - ax.T); ctx.clip();
    ctx.beginPath();
    for (i = 0; i <= n; i++){ x = a + (b - a) * i / n; var y = f(x); if (!isFinite(y)) y = 0; i ? ctx.lineTo(ax.X(x), ax.Y(y)) : ctx.moveTo(ax.X(x), ax.Y(y)); }
    for (i = n; i >= 0; i--){ x = a + (b - a) * i / n; var y2 = base(x); if (!isFinite(y2)) y2 = 0; ctx.lineTo(ax.X(x), ax.Y(y2)); }
    ctx.closePath(); color = color || "#1e3f8f"; alpha = alpha == null ? 0.16 : alpha;
    var tc = tint(color, alpha); if (tc === color){ ctx.fillStyle = color; ctx.globalAlpha = alpha; } else ctx.fillStyle = tc;
    ctx.fill(); ctx.restore();
  },
  rrect: function(c, x, y, w, h, r){ rrect(c.ctx, x, y, w, h, r); },
  tint: tint,
  /* palette : mêmes noms qu'avant (teintes légèrement harmonisées) ; « mat » = couleur de la matière de la page */
  palette: {acc:"#1f4b9e", red:"#c0321d", green:"#24775a", violet:"#6236c4", amber:"#c26a0c", teal:"#0e7f96", ink:"#0f1b2d", grey:"#8a95a3", light:"#e3e7ed", yellow:"#f4c542",
    blue:"#2f7fd1", pink:"#c43a7a", orange:"#e07a1f", mat:"#1e3f8f", grid:GRID, axis:AXIS, paper:"#ffffff"}
};
/* couleur de la matière, lue dans la feuille de style (--acc) */
function syncMat(){
  try { var v = getComputedStyle(document.body).getPropertyValue("--acc").trim(); if (v) S.draw.palette.mat = v; } catch (e){}
}
S.syncMat = syncMat;

/* ---------- rendu de la page ---------- */
function openSim(d, host){
  if (S.open){ S.open.close(); }
  var panel = el("div", {"class":"sim", id:"sim-" + d.id});
  panel.innerHTML = '<div class="sim-h"><div><h4>' + d.titre + "</h4><p>" + (d.but || "") + '</p></div><button class="x" type="button">Fermer ✕</button></div>';
  var body = el("div", {"class":"sim-body"}), stage = el("div", {"class":"stage"}), ctrl = el("div", {"class":"ctrl"});
  body.appendChild(stage); body.appendChild(ctrl); panel.appendChild(body);
  if (d.aRetenir){ panel.appendChild(el("div", {"class":"note ok", style:"margin-top:12px"}, "<b>À retenir.</b> " + d.aRetenir)); }
  if (d.piege){ panel.appendChild(el("div", {"class":"note warn", style:"margin-top:8px"}, "<b>Piège.</b> " + d.piege)); }
  host.parentNode.insertBefore(panel, host.nextSibling);
  syncMat();
  var kit = new Kit(stage, ctrl, panel);
  var onResize = function(){ kit._cv.forEach(function(o){ o.resize(); }); };
  window.addEventListener("resize", onResize);
  S.open = {id:d.id, close:function(){ kit._alive = false; if (kit._raf) cancelAnimationFrame(kit._raf); window.removeEventListener("resize", onResize); panel.remove(); S.open = null; try{history.replaceState(null, "", location.pathname + location.search);}catch(e){} }};
  panel.querySelector(".x").addEventListener("click", function(){ S.open && S.open.close(); });
  try { d.build(kit, S); } catch (e){ stage.appendChild(el("div", {"class":"note bad"}, "Erreur dans la simulation : " + e.message)); if (window.console) console.error(e); }
  fillAll(panel);
  panel.addEventListener("input", function(ev){ if (ev.target && ev.target.type === "range") fillRange(ev.target); });
  try{history.replaceState(null, "", "#" + d.id);}catch(e){}
  panel.scrollIntoView({behavior:"smooth", block:"start"});
}
S.openSim = function(id){ var d = S.sims.filter(function(s){ return s.id === id; })[0]; var c = document.querySelector('[data-sim="' + id + '"]'); if (d && c) openSim(d, c.closest(".grid")); };

function renderExo(x, i, ch){
  var box = el("div", {"class":"exo", "data-s":x.s || 1});
  var kind = x.choix ? "QCM" : "Exercice";
  box.innerHTML = '<div class="exo-h">' + S.stars(x.s || 1) + "<b>" + kind + " " + ch + "." + (i + 1) + (x.t ? " · " + x.t : "") + "</b></div>" + '<div class="st">' + x.enonce + "</div>";
  if (x.choix){
    var q = el("div", {"class":"qcm"}), fb = el("div", {"class":"fb"}); var done = false;
    x.choix.forEach(function(c, j){
      var b = el("button", {type:"button"}, "<b>" + "ABCDEF"[j] + ".</b> " + c); q.appendChild(b);
      b.addEventListener("click", function(){
        if (done) return; done = true;
        var ok = j === x.bonne;
        b.classList.add(ok ? "good" : "badc");
        if (!ok) q.children[x.bonne].classList.add("good");
        var why = x.pourquoi && x.pourquoi[j] ? x.pourquoi[j] : "";
        fb.innerHTML = (ok ? "✅ <b>Bonne réponse.</b> " : "❌ <b>Pas tout à fait.</b> " + (why ? why + " " : "")) + (x.corrige ? "<br>" + x.corrige : "");
      });
    });
    box.appendChild(q); box.appendChild(fb);
    var again = el("button", {type:"button", "class":"x", style:"margin-top:4px"}, "Recommencer");
    again.addEventListener("click", function(){ done = false; fb.innerHTML = ""; Array.prototype.forEach.call(q.children, function(b){ b.className = ""; }); });
    box.appendChild(again);
  } else {
    if (x.indice) box.appendChild(el("details", null, "<summary>Indice</summary><div>" + x.indice + "</div>"));
    box.appendChild(el("details", null, "<summary>Corrigé pas à pas</summary><div>" + (x.corrige || "") + (x.reponse ? '<p><b>Réponse : ' + x.reponse + "</b></p>" : "") + "</div>"));
  }
  return box;
}

S.render = function(){
  var m = S.meta; if (!m) return;
  document.body.classList.add("m-" + (m.matiere || "maths"));
  document.title = m.titre + " · SFA";
  var root = document.getElementById("app") || document.body;
  var base = m.base || "../../";
  var nav = (m.nav || [
    ["https://sciencesforall.be", "Site SFA"],
    [base + "../", "Simulations de physique"],
    [base + "../chimie/", "Chimie"],
    [base, "Lycée", true],
    [base + "../universite/", "Université"],
    [base + "../prepa/", "Prépa concours médecine"]
  ]).map(function(n){ return '<a href="' + n[0] + '"' + (n[2] ? ' class="on"' : "") + ">" + n[1] + "</a>"; }).join("");
  var nS = S.sims.length, nE = 0, nQ = 0;
  Object.keys(S.exos).forEach(function(k){ if (typeof S.exos[k] === "object" && S.exos[k].forEach) S.exos[k].forEach(function(x){ if (x.choix) nQ++; else nE++; }); });
  var html = '<header class="top"><a class="logo" href="https://sciencesforall.be"><i>SFA</i>Science For All</a><nav>' + nav + "</nav></header>";
  html += '<main class="wrap"><div class="hero"><span class="kicker">' + (m.kicker || "") + "</span><h1>" + m.titre + "</h1><p>" + (m.intro || "") + "</p>";
  html += '<div class="counts"><span><b>' + m.chapitres.length + "</b> chapitres</span><span><b>" + nS + "</b> simulations</span><span><b>" + nE + "</b> exercices corrigés</span><span><b>" + nQ + "</b> QCM</span></div></div>";
  html += '<nav class="chips">' + m.chapitres.map(function(c){ var k = S.sims.filter(function(s){ return s.ch === c.id; }).length; return '<a href="#ch-' + c.id + '">' + c.num + ". " + c.titre + "<span>" + k + "</span></a>"; }).join("") + "</nav>";
  html += '<div class="filt">Filtrer les exercices : <span class="seg" id="fstar"></span></div><div id="chs"></div>';
  html += '<div class="foot">' + (m.pied || "Contenu SFA original. Chaque simulation et chaque exercice ont été relus par un professeur de la matière.") + "</div></main>";
  root.innerHTML = html;
  var chs = root.querySelector("#chs");
  m.chapitres.forEach(function(c){
    var sec = el("section", {"class":"ch", id:"ch-" + c.id});
    sec.innerHTML = '<div class="ch-h"><span class="n">' + c.num + "</span><h2>" + c.titre + "</h2></div>" + '<div class="ch-intro">' + (c.resume || "") + (c.attendus ? '<div class="attendus"><b>Au programme :</b> ' + c.attendus + "</div>" : "") + "</div>";
    var sims = S.sims.filter(function(s){ return s.ch === c.id; });
    if (sims.length){
      sec.appendChild(el("h3", {"class":"sub"}, "Simulations"));
      var g = el("div", {"class":"grid"});
      sims.forEach(function(d){
        var b = el("button", {"class":"card", type:"button", "data-sim":d.id}, (d.tag ? '<span class="tag">' + d.tag + "</span>" : "") + "<b>" + d.titre + "</b><small>" + (d.resume || d.but || "") + '</small><span class="go">Lancer la simulation →</span>');
        b.addEventListener("click", function(){ openSim(d, g); });
        g.appendChild(b);
      });
      sec.appendChild(g);
    }
    var ex = (S.exos[c.id] || []).slice().sort(function(a, b){ return (a.s || 1) - (b.s || 1); });
    if (ex.length){
      sec.appendChild(el("h3", {"class":"sub"}, "Exercices et QCM · du ★ au ★★★★★"));
      var list = el("div", {"class":"exos"});
      ex.forEach(function(x, i){ list.appendChild(renderExo(x, i, c.num)); });
      sec.appendChild(list);
    }
    chs.appendChild(sec);
  });
  /* filtre par étoiles */
  var fs = root.querySelector("#fstar"), cur = 0;
  [[0, "Tous"], [1, "★"], [2, "★★"], [3, "★★★"], [4, "★★★★"], [5, "★★★★★"]].forEach(function(p){
    var b = el("button", {type:"button"}, p[1]); if (p[0] === 0) b.className = "on"; fs.appendChild(b);
    b.addEventListener("click", function(){ cur = p[0]; Array.prototype.forEach.call(fs.children, function(x){ x.className = ""; }); b.className = "on";
      Array.prototype.forEach.call(document.querySelectorAll(".exo"), function(e){ e.style.display = (!cur || +e.getAttribute("data-s") === cur) ? "" : "none"; }); });
  });
  var h = location.hash.slice(1);
  if (h && !/^ch-/.test(h)) setTimeout(function(){ S.openSim(h); }, 50);
};
/* page dédiée à une seule simulation (kit/sim-page.js) */
S.mount = function(d, host){
  var body = el("div", {"class":"sim-body"}), stage = el("div", {"class":"stage"}), ctrl = el("div", {"class":"ctrl"});
  body.appendChild(stage); body.appendChild(ctrl); host.appendChild(body);
  syncMat();
  if (d.aRetenir || d.piege){
    var keys = el("div", {"class":"sp-keys" + (d.aRetenir && d.piege ? " two" : "")});
    if (d.aRetenir) keys.appendChild(el("div", {"class":"sp-key ok"}, "<h3>À retenir</h3><p>" + d.aRetenir + "</p>"));
    if (d.piege) keys.appendChild(el("div", {"class":"sp-key warn"}, "<h3>Piège classique</h3><p>" + d.piege + "</p>"));
    host.appendChild(keys);
  }
  var kit = new Kit(stage, ctrl, host);
  window.addEventListener("resize", function(){ kit._cv.forEach(function(o){ o.resize(); }); });
  try { d.build(kit, S); } catch (e){ stage.appendChild(el("div", {"class":"note bad"}, "Erreur dans la simulation : " + e.message)); if (window.console) console.error(e); }
  fillAll(host);
  /* curseurs créés par la simulation elle-même (hors k.slider) : remplissage suivi au fil des saisies */
  host.addEventListener("input", function(ev){ if (ev.target && ev.target.type === "range") fillRange(ev.target); });
  if (!ctrl.children.length) body.classList.add("solo");
  return kit;
};
document.addEventListener("DOMContentLoaded", function(){ if (!window.SFA_SIMPAGE) S.render(); });
})();
