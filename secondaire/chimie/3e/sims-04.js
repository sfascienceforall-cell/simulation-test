/* Chapitre 4 · Tableau périodique : métaux et non-métaux */
/* LABC : aides de dessin du lot refonte-phys-c, style « labo épuré » et « schéma 2D » (décision du 12/12/2026) ; même bloc dans chaque fichier, le premier chargé sert */
window.LABC = window.LABC || (function(){
  var F = "Mulish, system-ui, sans-serif", X = {};
  X.INK = "#13233a"; X.MUT = "#5f6b7a"; X.LINE = "#c9d1dc"; X.BLUE = "#1a5fa8"; X.GREEN = "#0f7a5c"; X.RED = "#c8372d"; X.ORANGE = "#e08a1e";
  X.font = function(s, w){ return (w || 700) + " " + s + "px " + F; };
  X.clamp = function(v, a, b){ return v < a ? a : v > b ? b : v; };
  X.ease = function(u){ u = X.clamp(u, 0, 1); return u * u * (3 - 2 * u); };
  X.lerp = function(a, b, u){ return a + (b - a) * u; };
  /* hauteur du canevas selon sa largeur */
  X.adapt = function(c, f){ Object.defineProperty(c, "ratio", {configurable:true, get:function(){ var w = Math.max(260, c.cv.parentNode ? c.cv.parentNode.clientWidth : 600); return f(w) / w; }}); c.resize(); };
  X.rr = function(ctx, x, y, w, h, r){ r = Math.max(0, Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2)); ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
  X.lin = function(ctx, x0, y0, x1, y1, st){ var g = ctx.createLinearGradient(x0, y0, x1, y1); st.forEach(function(s){ g.addColorStop(s[0], s[1]); }); return g; };
  X.rad = function(ctx, x, y, r0, r1, st){ var g = ctx.createRadialGradient(x, y, Math.max(0, r0), x, y, Math.max(0.01, r1)); st.forEach(function(s){ g.addColorStop(s[0], s[1]); }); return g; };
  function hex(h){ var m0 = /^rgba?\((\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(String(h)); if (m0) return [+m0[1], +m0[2], +m0[3]]; h = String(h); if (h.length === 4) h = "#" + h[1] + h[1] + h[2] + h[2] + h[3] + h[3]; var n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
  X.hex = hex;
  /* palette de nuit du mode studio (k.canvas(h, {studio:true})) : X.dk(ctx) dit si elle est active ; X.raw(ctx, fn) dessine
     sans traduction automatique, pour les couleurs de décor choisies ici (cartes bleu nuit, métal sombre, écrans, ombres) */
  X.dk = function(ctx){ return !!(window.SFA && SFA.studio && ctx && ctx.canvas && ctx.canvas._night); };
  X.raw = function(ctx, fn){ var o = ctx._raw; ctx._raw = true; try { fn(); } finally { ctx._raw = o; } };
  X.N = {card:"#16243a", edge:"rgba(150,180,230,.22)", grid:"rgba(130,160,210,.07)", tag:"rgba(22,36,58,.94)", m0:"#2c3849", m1:"#19212e", scr:"#0d1b15", txt:"#a6f0c0"};
  X.nhex = function(col){ var v = SFA.night(col, "f"), m = /^rgba?\((\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(v); return m ? "#" + ((1 << 24) + (+m[1] << 16) + (+m[2] << 8) + +m[3]).toString(16).slice(1) : v; };
  X.shade = function(h, f){ var c = hex(h); return "rgb(" + c.map(function(v){ return Math.max(0, Math.min(255, Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f))); }).join(",") + ")"; };
  X.rgba = function(h, a){ var c = hex(h); return "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a + ")"; };
  X.rgb = function(v){ return "rgb(" + v.map(function(x){ return Math.round(255 * X.clamp(x, 0, 1)); }).join(",") + ")"; };
  /* fond clair du labo : dégradé très doux et quadrillage léger */
  X.bg = function(ctx, W, H, grid){
    if (X.dk(ctx)){ ctx.clearRect(0, 0, W, H); if (grid !== false) X.raw(ctx, function(){ ctx.strokeStyle = X.N.grid; ctx.lineWidth = 1; ctx.beginPath(); var s = grid || 24, i; for (i = s; i < W; i += s){ ctx.moveTo(Math.round(i) + 0.5, 0); ctx.lineTo(Math.round(i) + 0.5, H); } for (i = s; i < H; i += s){ ctx.moveTo(0, Math.round(i) + 0.5); ctx.lineTo(W, Math.round(i) + 0.5); } ctx.stroke(); }); return; }
    ctx.fillStyle = X.lin(ctx, 0, 0, 0, H, [[0, "#f5f7fa"], [1, "#e6eaf0"]]); ctx.fillRect(0, 0, W, H);
    if (grid !== false){ ctx.strokeStyle = "rgba(120,135,160,.10)"; ctx.lineWidth = 1; ctx.beginPath(); var s = grid || 24, i; for (i = s; i < W; i += s){ ctx.moveTo(Math.round(i) + 0.5, 0); ctx.lineTo(Math.round(i) + 0.5, H); } for (i = s; i < H; i += s){ ctx.moveTo(0, Math.round(i) + 0.5); ctx.lineTo(W, Math.round(i) + 0.5); } ctx.stroke(); } };
  /* fond blanc uni du schéma */
  X.paper = function(ctx, W, H){ if (X.dk(ctx)){ ctx.clearRect(0, 0, W, H); return; } ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, W, H); };
  /* ombre portée douce, elliptique */
  X.shadow = function(ctx, x, y, rx, ry, a){ if (rx <= 0 || ry <= 0) return; if (X.dk(ctx) && !ctx._raw){ X.raw(ctx, function(){ X.shadow(ctx, x, y, rx, ry, Math.min(0.6, (a == null ? 0.25 : a) * 2.2)); }); return; } ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / rx); ctx.fillStyle = X.rad(ctx, 0, 0, 0, rx, [[0, "rgba(15,20,30," + (a == null ? 0.25 : a) + ")"], [1, "rgba(15,20,30,0)"]]); ctx.beginPath(); ctx.arc(0, 0, rx, 0, 6.2832); ctx.fill(); ctx.restore(); };
  X.glow = function(ctx, x, y, r, col, a){ if (r <= 0 || a <= 0) return; ctx.save(); ctx.globalAlpha = Math.min(1, a); ctx.fillStyle = X.rad(ctx, x, y, 0, r, [[0, col], [1, X.rgba(col.charAt(0) === "#" ? col : "#ffffff", 0)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.restore(); };
  X.ball = function(ctx, x, y, r, col){ if (r <= 0) return; if (X.dk(ctx) && !ctx._raw){ var cn = X.nhex(col); X.raw(ctx, function(){ X.ball(ctx, x, y, r, cn); }); return; } ctx.fillStyle = X.rad(ctx, x - r * 0.35, y - r * 0.4, r * 0.05, r * 1.05, [[0, X.shade(col, 0.5)], [0.4, col], [1, X.shade(col, -0.45)]]); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); };
  /* boîtier d'instrument : face légèrement bombée, ombre portée */
  X.box = function(ctx, x, y, w, h, col, r){
    /* studio : métal sombre (boîtier gris) ou teinte de nuit assombrie (boîtier coloré), liseré fin */
    if (X.dk(ctx)){ var c0 = hex(col), gr = Math.max(c0[0], c0[1], c0[2]) - Math.min(c0[0], c0[1], c0[2]) < 40, cn = gr ? null : X.nhex(col);
      X.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(0,0,0,.45)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4; X.rr(ctx, x, y, w, h, r == null ? 8 : r); ctx.fillStyle = gr ? X.lin(ctx, x, y, x, y + h, [[0, X.N.m0], [1, X.N.m1]]) : X.lin(ctx, x, y, x, y + h, [[0, X.shade(cn, -0.25)], [1, X.shade(cn, -0.5)]]); ctx.fill(); ctx.restore();
        X.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, r == null ? 8 : r); ctx.strokeStyle = X.N.edge; ctx.lineWidth = 1; ctx.stroke(); }); return; }
    ctx.save(); ctx.shadowColor = "rgba(15,27,45,.22)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 4; X.rr(ctx, x, y, w, h, r == null ? 8 : r); ctx.fillStyle = X.lin(ctx, x, y, x, y + h, [[0, X.shade(col, 0.18)], [1, X.shade(col, -0.12)]]); ctx.fill(); ctx.restore(); X.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, r == null ? 8 : r); ctx.strokeStyle = "rgba(15,27,45,.18)"; ctx.lineWidth = 1; ctx.stroke(); };
  /* écran d'afficheur */
  X.lcd = function(ctx, x, y, w, h, txt, s, col){
    if (X.dk(ctx)){ var tc = col ? SFA.night(col, "f") : X.N.txt; X.raw(ctx, function(){ X.rr(ctx, x, y, w, h, 4); ctx.fillStyle = X.N.scr; ctx.fill(); ctx.strokeStyle = X.N.edge; ctx.lineWidth = 1; ctx.stroke(); X.T(ctx, txt, x + w - 8, y + h / 2 + 1, {s:s, w:800, c:tc, a:"right"}); }); return; }
    X.rr(ctx, x, y, w, h, 4); ctx.fillStyle = X.lin(ctx, 0, y, 0, y + h, [[0, "#1d2a24"], [1, "#26352d"]]); ctx.fill(); X.T(ctx, txt, x + w - 8, y + h / 2 + 1, {s:s, w:800, c:col || "#9ff0b8", a:"right"}); };
  /* texte avec indices : « U_s », « R_{ch} » */
  function parts(t){ var out = [], re = /_\{([^}]*)\}|_([A-Za-z0-9]+)/g, m, last = 0; t = String(t); while ((m = re.exec(t))){ if (m.index > last) out.push([t.slice(last, m.index), 0]); out.push([m[1] != null ? m[1] : m[2], 1]); last = re.lastIndex; } if (last < t.length) out.push([t.slice(last), 0]); return out; }
  X.tw = function(ctx, t, s, w){ ctx.save(); var v = 0; parts(t).forEach(function(p){ ctx.font = X.font(p[1] ? s * 0.72 : s, w); v += ctx.measureText(p[0]).width; }); ctx.restore(); return v; };
  /* texte : o = {s, w, c, a (align), b (baseline), halo} */
  X.T = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 13, w = o.w || 700, P = parts(t), tw = X.tw(ctx, t, s, w), x0 = o.a === "left" ? x : o.a === "right" ? x - tw : x - tw / 2;
    ctx.save(); ctx.textAlign = "left"; ctx.textBaseline = o.b || "middle";
    P.forEach(function(p){ var ss = p[1] ? s * 0.72 : s, yy = y + (p[1] ? s * 0.28 : 0); ctx.font = X.font(ss, w);
      if (o.halo){ ctx.lineJoin = "round"; ctx.lineWidth = o.hw || 3.5; ctx.strokeStyle = o.halo; ctx.strokeText(p[0], x0, yy); }
      ctx.fillStyle = o.c || X.INK; ctx.fillText(p[0], x0, yy); x0 += ctx.measureText(p[0]).width; });
    ctx.restore(); return tw; };
  /* carte blanche ombrée */
  X.card = function(ctx, x, y, w, h, o){ o = o || {};
    /* studio : carte bleu nuit un peu plus claire que le fond, liseré fin, sans ombre */
    if (X.dk(ctx) && (!o.fill || /^#f{3}(f{3})?$|^rgba?\(255, ?255, ?255/i.test(o.fill))){ X.raw(ctx, function(){ X.rr(ctx, x, y, w, h, o.r || 12); ctx.fillStyle = X.N.card; ctx.fill(); X.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, o.r || 12); ctx.strokeStyle = X.N.edge; ctx.lineWidth = 1; ctx.stroke(); }); return; }
    ctx.save(); ctx.shadowColor = "rgba(15,27,45," + (o.sh == null ? 0.12 : o.sh) + ")"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 3; X.rr(ctx, x, y, w, h, o.r || 12); ctx.fillStyle = o.fill || "#ffffff"; ctx.fill(); ctx.restore(); X.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, o.r || 12); ctx.strokeStyle = o.stroke || "rgba(15,27,45,.07)"; ctx.lineWidth = 1; ctx.stroke(); };
  /* étiquette en pastille ; renvoie sa largeur. o = {s, w, c, bg, a, dot} */
  X.tag = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 12, tw = X.tw(ctx, t, s, o.w || 800), pad = 7, dw = o.dot ? 13 : 0, w = tw + pad * 2 + dw, h = s + 9, x0 = o.a === "left" ? x : o.a === "right" ? x - w : x - w / 2;
    if (X.dk(ctx) && !o.bg) X.raw(ctx, function(){ ctx.save(); X.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.fillStyle = X.N.tag; ctx.fill(); ctx.strokeStyle = X.N.edge; ctx.lineWidth = 1; ctx.stroke(); ctx.restore(); });
    else { ctx.save(); X.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.fillStyle = o.bg || "rgba(255,255,255,.94)"; ctx.fill(); ctx.strokeStyle = o.stroke || "rgba(15,27,45,.12)"; ctx.lineWidth = 1; ctx.stroke(); ctx.restore(); }
    if (o.dot){ ctx.fillStyle = o.dot; ctx.beginPath(); ctx.arc(x0 + pad + 4, y, 4, 0, 6.2832); ctx.fill(); }
    X.T(ctx, t, x0 + pad + dw, y + 0.5, {s:s, w:o.w || 800, c:o.c || X.INK, a:"left"}); return w; };
  X.tagW = function(ctx, t, o){ o = o || {}; return X.tw(ctx, t, o.s || 12, o.w || 800) + 14 + (o.dot ? 13 : 0); };
  /* flèche : trait + pointe pleine */
  X.arrow = function(ctx, x0, y0, x1, y1, col, w, hs, dash){ var a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); if (L < 1) return; hs = Math.min(hs || 9, L * 0.6); ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = w || 2; ctx.lineCap = "round"; if (dash) ctx.setLineDash(dash);
    ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1 - Math.cos(a) * hs * 0.8, y1 - Math.sin(a) * hs * 0.8); ctx.stroke(); ctx.setLineDash([]);
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - Math.cos(a - 0.4) * hs, y1 - Math.sin(a - 0.4) * hs); ctx.lineTo(x1 - Math.cos(a + 0.4) * hs, y1 - Math.sin(a + 0.4) * hs); ctx.closePath(); ctx.fill(); ctx.restore(); };
  X.line = function(ctx, pts, col, w, dash){ ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 2; ctx.lineJoin = "round"; ctx.lineCap = "round"; if (dash) ctx.setLineDash(dash); ctx.beginPath(); pts.forEach(function(q, i){ if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.stroke(); ctx.restore(); };
  /* point sur une polyligne, à la fraction f de sa longueur */
  X.along = function(pts, f){ var L = 0, seg = [], i; for (i = 1; i < pts.length; i++){ var l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(l); L += l; } var d = ((f % 1) + 1) % 1 * L; for (i = 0; i < seg.length; i++){ if (d <= seg[i]){ var u = seg[i] ? d / seg[i] : 0; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * u, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * u]; } d -= seg[i]; } return pts[pts.length - 1]; };
  /* poignée à attraper (cercle blanc cerclé) */
  X.grip = function(ctx, x, y, col, r){ r = r || 7; ctx.save(); ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 1; ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.restore(); ctx.strokeStyle = col; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); };
  /* titre de la carte du haut : grande valeur + phrase sobre en minuscules */
  X.head = function(ctx, x, y, w, h, big, small, o){ o = o || {}; X.card(ctx, x, y, w, h); var bs = o.bs || 24; X.T(ctx, big, x + 16, y + (small ? h * 0.38 : h / 2), {s:bs, w:800, a:"left", c:o.c || X.INK}); if (small) X.T(ctx, small, x + 16, y + h * 0.74, {s:o.ss || 13, w:600, a:"left", c:o.sc || X.MUT}); };
  /* démonstration automatique : tourne dès l'ouverture, s'arrête dès qu'on touche une commande */
  X.demo = function(k, onStart){ var d = {on:true, t:0}; d.stop = function(){ d.on = false; }; d.btn = k.button("▶ Relancer la démo", function(){ d.on = true; d.t = 0; if (onStart) onStart(); }); return d; };
  return X;
})();
(function(){
var D = SFA.draw, P = D.palette, T = D.text, F = SFA.fmt;
function rr(c,x,y,w,h,fill,stroke,lw,r){ var g=c.ctx; g.save(); g.beginPath(); if(g.roundRect) g.roundRect(x,y,w,h,r||6); else g.rect(x,y,w,h); if(fill){g.fillStyle=fill;g.fill();} if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||1.5;g.stroke();} g.restore(); }
function circ(c,x,y,r,fill,stroke,lw){ var g=c.ctx; g.beginPath(); g.arc(x,y,r,0,6.2832); if(fill){g.fillStyle=fill;g.fill();} if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||1;g.stroke();} }
function rng(seed){ var a=seed>>>0; return function(){ a|=0; a=a+0x6D2B79F5|0; var t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; }

/* Z : symbole, nom, masse, électronégativité, rayon (pm), état à 20 °C, catégorie, période, groupe */
var E = [null,
 ["H","hydrogène",1.01,2.20,25,"g","nm",1,1],["He","hélium",4.00,null,31,"g","nob",1,18],
 ["Li","lithium",6.94,0.98,145,"s","alc",2,1],["Be","béryllium",9.01,1.57,105,"s","ate",2,2],["B","bore",10.81,2.04,85,"s","meta",2,13],["C","carbone",12.01,2.55,70,"s","nm",2,14],["N","azote",14.01,3.04,65,"g","nm",2,15],["O","oxygène",16.00,3.44,60,"g","nm",2,16],["F","fluor",19.00,3.98,50,"g","hal",2,17],["Ne","néon",20.18,null,38,"g","nob",2,18],
 ["Na","sodium",22.99,0.93,180,"s","alc",3,1],["Mg","magnésium",24.31,1.31,150,"s","ate",3,2],["Al","aluminium",26.98,1.61,125,"s","mp",3,13],["Si","silicium",28.09,1.90,110,"s","meta",3,14],["P","phosphore",30.97,2.19,100,"s","nm",3,15],["S","soufre",32.06,2.58,100,"s","nm",3,16],["Cl","chlore",35.45,3.16,100,"g","hal",3,17],["Ar","argon",39.95,null,71,"g","nob",3,18],
 ["K","potassium",39.10,0.82,220,"s","alc",4,1],["Ca","calcium",40.08,1.00,180,"s","ate",4,2],
 ["Sc","scandium",44.96,1.36,160,"s","tra",4,3],["Ti","titane",47.87,1.54,140,"s","tra",4,4],["V","vanadium",50.94,1.63,135,"s","tra",4,5],["Cr","chrome",52.00,1.66,140,"s","tra",4,6],["Mn","manganèse",54.94,1.55,140,"s","tra",4,7],["Fe","fer",55.85,1.83,140,"s","tra",4,8],["Co","cobalt",58.93,1.88,135,"s","tra",4,9],["Ni","nickel",58.69,1.91,135,"s","tra",4,10],["Cu","cuivre",63.55,1.90,135,"s","tra",4,11],["Zn","zinc",65.38,1.65,135,"s","tra",4,12],
 ["Ga","gallium",69.72,1.81,130,"s","mp",4,13],["Ge","germanium",72.63,2.01,125,"s","meta",4,14],["As","arsenic",74.92,2.18,115,"s","meta",4,15],["Se","sélénium",78.97,2.55,115,"s","nm",4,16],["Br","brome",79.90,2.96,115,"l","hal",4,17],["Kr","krypton",83.80,null,88,"g","nob",4,18]
];
var CAT = {alc:["Alcalins","#e76f51"], ate:["Alcalino-terreux","#f4a261"], tra:["Métaux de transition","#a3c4bc"], mp:["Autres métaux","#8ab6d6"], meta:["Métalloïdes","#d4a5c9"], nm:["Autres non-métaux","#e9d985"], hal:["Halogènes","#2a9d8f"], nob:["Gaz nobles","#9d8cd6"]};
var MET = {alc:1,ate:1,tra:1,mp:1};
var STATE = {s:["Solide","#b8c4d4"], l:["Liquide","#2a9d8f"], g:["Gaz","#f4a261"]};
function valence(z){ var e=E[z], g=e[8]; if(g>=3&&g<=12) return null; if(z===2) return 2; return g<=2?g:g-10; }
function metalType(z){ var c=E[z][6]; return MET[c]?"Métal":(c==="meta"?"Métalloïde":"Non-métal"); }
function lerp(a,b,t){ return Math.round(a+(b-a)*t); }
function seqColor(t){ t=Math.max(0,Math.min(1,t)); var c0=[238,243,251], c1=[30,63,143]; return "rgb("+lerp(c0[0],c1[0],t)+","+lerp(c0[1],c1[1],t)+","+lerp(c0[2],c1[2],t)+")"; }

/* ---------- 1 · Tableau interactif ---------- */
var PROP = {
  cat:"Famille chimique", met:"Métal / non-métal", etat:"État à 20 °C", val:"Électrons de valence", en:"Électronégativité", ray:"Rayon atomique (pm)", mas:"Masse atomique (u)"
};
var TREND = {
  cat:"Les familles forment des colonnes (alcalins : groupe 1 ; halogènes : groupe 17 ; gaz nobles : groupe 18) : elles ont des propriétés voisines.",
  met:"Les métaux sont à gauche et au centre, les non-métaux à droite et en haut ; les métalloïdes (B, Si, Ge, As) forment un « escalier » entre les deux.",
  etat:"À 20 °C : presque tous les métaux sont solides ; les gaz sont des non-métaux ; le brome est le seul non-métal liquide (et le mercure, plus loin, le seul métal liquide).",
  val:"Le nombre d'électrons de valence est égal au numéro du groupe pour les groupes 1 et 2, puis au numéro du groupe moins 10 pour les groupes 13 à 18 (He : 2). Pour les métaux de transition, il n'y a pas de règle simple à ce niveau.",
  en:"L'électronégativité augmente de gauche à droite dans une période et de bas en haut dans un groupe : le fluor est le plus électronégatif. Les gaz nobles n'ont pas de valeur (grisés).",
  ray:"Le rayon atomique diminue de gauche à droite dans une période et augmente de haut en bas dans un groupe (valeurs approximatives, méthodes de mesure différentes pour les gaz nobles).",
  mas:"La masse atomique augmente presque toujours avec Z (exceptions visibles ici : Ar/K, Co/Ni) : le tableau est classé par numéro atomique, pas par masse."
};
SFA.sim({
  id:"c3-c04-tableau", ch:"c04", tag:"Classique",
  titre:"Tableau périodique interactif : colorie par propriété",
  resume:"Colorie les 36 premiers éléments selon la famille, l'état, l'électronégativité, le rayon… La loupe agrandit la zone touchée : numéro atomique, symbole, nom et valeur.",
  but:"Choisis une propriété à colorier, puis touche un élément dans le petit tableau ou dans la loupe (ou utilise le curseur). La loupe montre la zone de l'élément et la fiche du haut donne Z, le symbole, le nom et la valeur. En mode « famille », toute la colonne de l'élément est surlignée. Repère les tendances le long d'une période et dans un groupe.",
  aRetenir:"Le tableau classe les éléments par numéro atomique Z croissant. Les colonnes (groupes) rassemblent des éléments de propriétés voisines et de même nombre d'électrons de valence ; les lignes (périodes) correspondent au remplissage des couches. Les métaux sont à gauche, les non-métaux à droite.",
  piege:"Le tableau n'est pas un classement par masse (c'est par Z). Ne confonds pas période (ligne) et groupe (colonne). Seuls les 36 premiers éléments sont représentés ici. La loupe saute les métaux de transition (groupes 3 à 12) quand l'élément choisi n'en est pas un.",
  build:function(k,S){
    var D = LABC, c = k.canvas(560, {studio:true});
    function dims(w){ var wide = w >= 440, hh = wide ? 86 : 80, cs = (w - 40) / 18, oh = 4 * cs + 16, zh = 4 * (wide ? 56 : 58) + 28, leg = wide ? 62 : 78; return {hh:hh, cs:cs, oh:oh, zh:zh, leg:leg, H:10 + hh + 8 + 36 + 8 + oh + 8 + zh + 8 + leg + 10}; }
    D.adapt(c, function(w){ return Math.round(dims(w).H); });
    var MAIN = [1, 2, 13, 14, 15, 16, 17, 18], TRANS = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
    var st = {T:0, dt:0, di:0, drag:false, win:null, prev:null, fade:1, lh:null}, G = {};
    function stop(){ demo.stop(); }
    var pr = k.select("Colorier selon", Object.keys(PROP).map(function(i){ return [i, PROP[i]]; }), "cat", function(){ stop(); });
    var zs = k.slider("Élément choisi (Z)", 1, 36, 1, 11, "", function(){ stop(); });
    var demo = D.demo(k, function(){ st.dt = 0; st.di = 0; });
    var ro = k.readouts(["Élément", "Période · groupe", "Famille", "Type", "Électrons de valence", "État (20 °C)"]);
    var nt = k.note("", "");
    /* démonstration : une propriété, un chemin d'éléments (≥ 1,6 s par élément) */
    var DEMO = [["cat", [3, 11, 19, 9, 17, 35]], ["met", [11, 12, 13, 14, 15, 16, 17]], ["etat", [1, 6, 8, 35, 26, 18]], ["ray", [3, 11, 19, 20, 32, 35]]], STEP = 1.6;
    var TR = {cat:"Une famille = une colonne", met:"Métaux à gauche, non-métaux à droite", etat:"À 20 °C : un seul liquide ici, le brome", val:"Électrons de valence ↔ n° du groupe", en:"Électronégativité : grandit vers F ↗", ray:"Rayon : grandit vers le bas ↓ et à gauche ←", mas:"La masse augmente presque toujours avec Z"};
    function rng(idx){ var mn = 1e9, mx = -1e9; for (var z = 1; z <= 36; z++){ var v = E[z][idx]; if (v !== null){ mn = Math.min(mn, v); mx = Math.max(mx, v); } } return [mn, mx]; }
    function value(z, p){ return p === "val" ? valence(z) : p === "en" ? E[z][3] : p === "ray" ? E[z][4] : p === "mas" ? E[z][2] : null; }
    function fill(z, p){ var e = E[z];
      if (p === "cat") return CAT[e[6]][1];
      if (p === "met"){ var mt = metalType(z); return mt === "Métal" ? "#8ab6d6" : mt === "Métalloïde" ? "#d4a5c9" : "#e9d985"; }
      if (p === "etat") return STATE[e[5]][1];
      var v = value(z, p), rg = p === "en" ? rng(3) : p === "ray" ? rng(4) : p === "mas" ? rng(2) : [1, 8];
      if (v === null || v === undefined) return "#e6e9ee";
      return seqColor((v - rg[0]) / (rg[1] - rg[0])); }
    function f2(v){ return v.toFixed(2).replace(".", ","); }
    function lumi(col){ var h = D.hex(col); return (0.299 * h[0] + 0.587 * h[1] + 0.114 * h[2]) / 255; }
    function txtVal(z, p){ var e = E[z], v;
      if (p === "cat") return CAT[e[6]][0]; if (p === "met") return metalType(z); if (p === "etat") return STATE[e[5]][0];
      if (p === "val"){ v = valence(z); return v === null ? "variable" : String(v); }
      if (p === "en") return e[3] === null ? "pas de valeur" : f2(e[3]);
      if (p === "ray") return "≈ " + e[4] + " pm"; return f2(e[2]) + " u"; }
    function short(z, p){ var e = E[z], v;
      if (p === "en") return e[3] === null ? "—" : f2(e[3]); if (p === "ray") return String(e[4]); if (p === "mas") return e[2].toFixed(1).replace(".", ",");
      if (p === "val"){ v = valence(z); return v === null ? "—" : String(v); } return ""; }
    function at(col, row){ for (var z = 1; z <= 36; z++) if (E[z][8] === col && E[z][7] === row) return z; return 0; }
    /* fenêtre de la loupe : colonnes entières, groupes 1-2 et 13-18 (ou métaux de transition) */
    function windowFor(Z, ncol){ var g = E[Z][8], tr = g >= 3 && g <= 12, L = tr ? TRANS : MAIN, idx = L.indexOf(g), s = D.clamp(Math.round(idx - (ncol - 1) / 2), 0, L.length - ncol); return {tr:tr, cols:L.slice(s, s + ncol), key:(tr ? "t" : "m") + s}; }
    function pick(pt){ var z = 0;
      if (G.ov && pt.x >= G.ov.x && pt.x <= G.ov.x + 18 * G.ov.cs && pt.y >= G.ov.y && pt.y <= G.ov.y + 4 * G.ov.cs) z = at(Math.floor((pt.x - G.ov.x) / G.ov.cs) + 1, Math.floor((pt.y - G.ov.y) / G.ov.cs) + 1);
      else if (G.zm && pt.x >= G.zm.x && pt.x <= G.zm.x + G.zm.w && pt.y >= G.zm.y && pt.y <= G.zm.y + G.zm.h){ var ci = Math.floor((pt.x - G.zm.x) / G.zm.cw), col = G.zm.cols[ci];
        if (col){ if (G.zm.tr) z = at(col, 4); else z = at(col, Math.floor((pt.y - G.zm.y) / G.zm.ch) + 1); } }
      return z; }
    c.pointer(function(type, pt){
      if (type === "move"){ c.cv.style.cursor = pick(pt) ? "pointer" : "default"; return; }
      if (type === "down"){ var z = pick(pt); if (z){ stop(); zs.set(z); st.drag = true; render(); } }
      if (type === "drag" && st.drag){ var z2 = pick(pt); if (z2 && z2 !== zs.value){ zs.set(z2); render(); } }
      if (type === "up") st.drag = false;
    });
    /* rangées de la même famille dans la colonne de l'élément (Li-Na-K sans H, F-Cl-Br…) */
    function famRows(Z){ var g = E[Z][8], ct = E[Z][6], r0 = E[Z][7], r1 = r0; while (r0 > 1 && at(g, r0 - 1) && E[at(g, r0 - 1)][6] === ct) r0--; while (r1 < 4 && at(g, r1 + 1) && E[at(g, r1 + 1)][6] === ct) r1++; return [r0, r1]; }
    function famFrame(ctx, x, y, w, h, r, col){ D.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = D.shade(col, -0.28); ctx.lineWidth = 2.6; D.rr(ctx, x, y, w, h, r); ctx.stroke(); ctx.restore(); }); }
    function selMark(ctx, x, y, w, h, r, dk, lw){ D.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = dk ? "#ffffff" : "#13233a"; ctx.lineWidth = lw || 2.6; D.rr(ctx, x, y, w, h, r); ctx.stroke(); ctx.restore(); }); }
    function legendRows(ctx, p, W){ if (!(p === "cat" || p === "met" || p === "etat")) return 1; var items = p === "cat" ? Object.keys(CAT).map(function(q){ return CAT[q]; }) : [1, 2, 3], lx = 22, rows = 1;
      if (p !== "cat") return 1; items.forEach(function(it){ var w = D.tw(ctx, it[0], 11.5, 700) + 22; if (lx + w > W - 16){ lx = 22; rows++; } lx += w + 8; }); return rows; }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, wide = W >= 440, dk = D.dk(ctx), p = pr.value, Z = Math.round(zs.value), e = E[Z], i, z, dm = dims(W);
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- fiche de l'élément choisi ---- */
      var hh = dm.hh, tile = wide ? 70 : 64, tx = 22, ty = 10 + (hh - tile) / 2, fc = fill(Z, p);
      D.card(ctx, 10, 10, W - 20, hh);
      D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(15,27,45,.18)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 2; D.rr(ctx, tx, ty, tile, tile, 8); ctx.fillStyle = fc; ctx.fill(); ctx.restore(); });
      selMark(ctx, tx + 0.75, ty + 0.75, tile - 1.5, tile - 1.5, 8, dk, 1.5);
      var tcol = lumi(fc) < 0.5 ? "#ffffff" : "#13233a";
      D.raw(ctx, function(){ D.T(ctx, String(Z), tx + 7, ty + 11, {s:12, w:800, c:tcol, a:"left"}); D.T(ctx, e[0], tx + tile / 2, ty + tile * 0.56, {s:wide ? 31 : 28, w:800, c:tcol}); });
      var nx = tx + tile + 14, ns = wide ? 24 : 20, s2 = wide ? 14 : 12;
      D.T(ctx, e[1], nx, 10 + hh * 0.27, {s:ns, w:800, c:D.INK, a:"left"});
      D.T(ctx, "Z = " + Z + " · période " + e[7] + " · groupe " + e[8], nx, 10 + hh * 0.55, {s:s2, w:700, c:D.MUT, a:"left"});
      var pv = PROP[p].replace(/ \(.*\)/, "") + " : " + txtVal(Z, p), ps = s2;
      while (ps > 11 && D.tw(ctx, pv, ps, 800) > W - 20 - nx) ps -= 0.5;
      D.T(ctx, pv, nx, 10 + hh * 0.8, {s:ps, w:800, c:D.BLUE, a:"left"});
      var ms = f2(e[2]) + " u"; if (D.tw(ctx, e[1], ns, 800) + D.tw(ctx, ms, 13, 800) + nx + 30 < W) D.T(ctx, ms, W - 24, 10 + hh * 0.27, {s:13, w:800, c:D.MUT, a:"right"});
      /* ---- petit tableau complet, avec la phrase de la phase en titre ---- */
      var oy = 10 + hh + 8, cs = dm.cs, oh = dm.oh + 28, trt = TR[p], trs = wide ? 17 : 16; D.card(ctx, 10, oy, W - 20, oh);
      while (trs > 13 && D.tw(ctx, trt, trs, 800) > W - 48) trs -= 0.5;
      D.T(ctx, trt, W / 2, oy + 16, {s:trs, w:800, c:D.INK});
      var ox = 20, oyy = oy + 32; G.ov = {x:ox, y:oyy, cs:cs};
      var fr0 = famRows(Z), fcol = CAT[e[6]][1];
      var ncol = W < 440 ? 4 : W < 520 ? 5 : 6, win = windowFor(Z, ncol);
      D.raw(ctx, function(){ for (z = 1; z <= 36; z++){ var ee = E[z], x = ox + (ee[8] - 1) * cs, y = oyy + (ee[7] - 1) * cs, fz = fill(z, p);
        ctx.fillStyle = fz; D.rr(ctx, x + 1, y + 1, cs - 2, cs - 2, Math.min(3, cs * 0.14)); ctx.fill();
        if (cs >= 23) D.T(ctx, ee[0], x + cs / 2, y + cs / 2 + 0.5, {s:Math.max(11, Math.min(13, cs * 0.44)), w:800, c:lumi(fz) < 0.5 ? "#ffffff" : "#13233a"}); } });
      /* cadre de la loupe (gris discret), par blocs de colonnes contiguës */
      var runs = [], cur = null; win.cols.forEach(function(g){ if (cur && g === cur[1] + 1) cur[1] = g; else { cur = [g, g]; runs.push(cur); } });
      if (p === "cat") famFrame(ctx, ox + (e[8] - 1) * cs - 1.5, oyy + (fr0[0] - 1) * cs - 1.5, cs + 3, (fr0[1] - fr0[0] + 1) * cs + 3, 4, fcol);   /* phase famille : un seul cadre */
      else { runs.forEach(function(rn){ ctx.save(); ctx.strokeStyle = dk ? "rgba(220,230,245,.45)" : "rgba(19,35,58,.35)"; ctx.lineWidth = 1.5; D.rr(ctx, ox + (rn[0] - 1) * cs - 1.5, oyy - 1.5, (rn[1] - rn[0] + 1) * cs + 3, 4 * cs + 3, 4); ctx.stroke(); ctx.restore(); });
        selMark(ctx, ox + (e[8] - 1) * cs + 0.5, oyy + (e[7] - 1) * cs + 0.5, cs - 1, cs - 1, 3, dk); }
      /* ---- légende (hauteur selon le nombre d'entrées) et loupe ---- */
      var rows = legendRows(ctx, p, W), legH = p === "cat" || p === "met" || p === "etat" ? 14 + rows * 19 : 44;
      if (st.lh === null) st.lh = legH; var lh = st.lh;
      var zy = oy + oh + 8, zh = H - 10 - lh - 8 - zy; D.card(ctx, 10, zy, W - 20, zh);
      var zx = 20, zyy = zy + 24, zcw = (W - 40) / ncol, zch = (zh - 32) / 4;
      if (st.win !== win.key){ st.prev = st.win ? G.lastWin : null; st.win = win.key; st.fade = st.prev ? 0 : 1; }
      G.lastWin = win;
      G.zm = {x:zx, y:zyy, w:W - 40, h:4 * zch, cw:zcw, ch:zch, cols:win.cols, tr:win.tr};
      D.T(ctx, win.tr ? "loupe : métaux de transition (période 4)" : "loupe", zx, zy + 13, {s:11.5, w:800, c:D.MUT, a:"left"});
      function drawWin(w, alpha){
        ctx.save(); ctx.globalAlpha = alpha;
        w.cols.forEach(function(col, ci){ var cx = zx + ci * zcw;
          if (!w.tr && ci > 0 && w.cols[ci - 1] === 2 && col === 13){ D.line(ctx, [[cx, zyy - 4], [cx, zyy + 4 * zch + 2]], "rgba(19,35,58,.35)", 1.2, [3, 3]); D.tag(ctx, "⋯ 3 à 12 ⋯", cx, zyy - 9, {s:11, c:D.MUT}); }
          var rowsW = w.tr ? [4] : [1, 2, 3, 4];
          rowsW.forEach(function(row, ri){ var ch2 = w.tr ? Math.min(zch * 1.6, 4 * zch) : zch, cy = w.tr ? zyy + (4 * zch - ch2) / 2 : zyy + (row - 1) * zch, zz = at(col, row);
            if (!zz){ ctx.save(); ctx.strokeStyle = "rgba(19,35,58,.06)"; ctx.setLineDash([3, 4]); D.rr(ctx, cx + 3, cy + 3, zcw - 6, ch2 - 6, 6); ctx.stroke(); ctx.restore(); return; }
            var ez = E[zz], fz2 = fill(zz, p), sel = zz === Z, tc = lumi(fz2) < 0.5 ? "#ffffff" : "#13233a";
            D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, cy + 2, 0, cy + ch2 - 2, [[0, D.shade(fz2, 0.04)], [1, fz2]]); D.rr(ctx, cx + 2, cy + 2, zcw - 4, ch2 - 4, 6); ctx.fill();
              D.T(ctx, String(zz), cx + 8, cy + 12, {s:11, w:800, c:tc, a:"left"});
              var sv = short(zz, p); if (sv) D.T(ctx, sv, cx + zcw - 7, cy + 12, {s:11, w:700, c:tc, a:"right"});
              D.T(ctx, ez[0], cx + zcw / 2, cy + ch2 * 0.5, {s:wide ? 21 : 20, w:800, c:tc});
              var nm = ez[1], nfs = 11.5; while (nfs > 11 && D.tw(ctx, nm, nfs, 700) > zcw - 8) nfs -= 0.5;
              if (D.tw(ctx, nm, nfs, 700) <= zcw - 6) D.T(ctx, nm, cx + zcw / 2, cy + ch2 - 11, {s:nfs, w:700, c:tc}); });
            if (sel) selMark(ctx, cx + 2, cy + 2, zcw - 4, ch2 - 4, 6, dk); });
          if (p === "cat" && col === e[8] && !w.tr) famFrame(ctx, cx, zyy + (fr0[0] - 1) * zch, zcw, (fr0[1] - fr0[0] + 1) * zch, 8, fcol); });
        ctx.restore(); }
      ctx.save(); ctx.beginPath(); ctx.rect(zx - 4, zyy - 20, W - 32, 4 * zch + 24); ctx.clip();
      if (st.prev && st.fade < 1) drawWin(st.prev, 1 - st.fade);
      drawWin(win, st.fade);
      ctx.restore();
      /* fondu de 16 px aux bords quand la loupe ne montre pas tout */
      var L0 = win.tr ? TRANS : MAIN, moreL = L0.indexOf(win.cols[0]) > 0, moreR = L0.indexOf(win.cols[win.cols.length - 1]) < L0.length - 1, cardC = dk ? "rgba(22,36,58," : "rgba(255,255,255,";
      D.raw(ctx, function(){ if (moreL){ ctx.fillStyle = D.lin(ctx, 10, 0, 26, 0, [[0, cardC + "1)"], [1, cardC + "0)"]]); ctx.fillRect(11, zyy - 2, 16, 4 * zch + 4); }
        if (moreR){ ctx.fillStyle = D.lin(ctx, W - 26, 0, W - 10, 0, [[0, cardC + "0)"], [1, cardC + "1)"]]); ctx.fillRect(W - 27, zyy - 2, 16, 4 * zch + 4); } });
      /* ---- légende ---- */
      var ly = H - 10 - lh; D.card(ctx, 10, ly, W - 20, lh);
      if (p === "cat" || p === "met" || p === "etat"){
        var items = p === "cat" ? Object.keys(CAT).map(function(q){ return CAT[q]; }) : p === "met" ? [["Métal", "#8ab6d6"], ["Métalloïde", "#d4a5c9"], ["Non-métal", "#e9d985"]] : Object.keys(STATE).map(function(q){ return STATE[q]; });
        var lx = 22, yy = ly + 16, ls = 11.5;
        if (p !== "cat"){ var tot = 0; items.forEach(function(it){ tot += D.tw(ctx, it[0], ls, 700) + 30; }); lx = Math.max(22, W / 2 - tot / 2); }
        items.forEach(function(it){ var w = D.tw(ctx, it[0], ls, 700) + 22; if (lx + w > W - 16){ lx = 22; yy += 19; } D.raw(ctx, function(){ ctx.fillStyle = it[1]; D.rr(ctx, lx, yy - 6, 12, 12, 3); ctx.fill(); }); D.T(ctx, it[0], lx + 16, yy, {s:ls, w:700, c:D.INK, a:"left"}); lx += w + 8; });
      } else {
        var rg = p === "en" ? rng(3) : p === "ray" ? rng(4) : p === "mas" ? rng(2) : [1, 8], bw = Math.min(260, W - 60), bx = (W - bw) / 2, byy = ly + 14;
        D.raw(ctx, function(){ for (i = 0; i < bw; i++){ ctx.fillStyle = seqColor(i / bw); ctx.fillRect(bx + i, byy - 5, 1.2, 10); } });
        var dec = p === "en" ? 2 : 0; D.T(ctx, p === "en" ? f2(rg[0]) : F(rg[0], dec), bx, byy + 17, {s:11, w:700, c:D.MUT, a:"left"}); D.T(ctx, p === "en" ? f2(rg[1]) : F(rg[1], dec), bx + bw, byy + 17, {s:11, w:700, c:D.MUT, a:"right"});
        D.T(ctx, p === "val" ? "variable : gris" : p === "en" ? "gaz nobles : gris" : PROP[p], bx + bw / 2, byy + 17, {s:11, w:700, c:D.MUT});
        var vz = value(Z, p); if (vz !== null && vz !== undefined){ var mx = bx + bw * (vz - rg[0]) / (rg[1] - rg[0]); ctx.fillStyle = D.INK; ctx.beginPath(); ctx.moveTo(mx, byy - 6); ctx.lineTo(mx - 5, byy - 12); ctx.lineTo(mx + 5, byy - 12); ctx.closePath(); ctx.fill(); }
      }
      st.lhT = legH;
      /* ---- lectures ---- */
      ro.set(0, e[0] + " · " + e[1] + " (Z = " + Z + ")"); ro.set(1, "période " + e[7] + " · groupe " + e[8]); ro.set(2, CAT[e[6]][0]); ro.set(3, metalType(Z));
      var v = valence(Z); ro.set(4, v === null ? "variable" : String(v)); ro.set(5, STATE[e[5]][0]);
      nt.set("<b>Tendance :</b> " + TREND[p] + (p === "en" ? "  <b>" + e[1] + "</b> : " + (e[3] === null ? "pas de valeur (gaz noble)" : f2(e[3])) + "." : "") + (p === "ray" ? "  <b>" + e[1] + "</b> : ≈ " + e[4] + " pm." : "") + (p === "mas" ? "  <b>" + e[1] + "</b> : " + f2(e[2]) + " u." : ""), "");
    }
    k.draw(render);
    var lp = k.loop(function(dt){ st.T += dt; st.fade = Math.min(1, st.fade + dt / 0.35);
      if (st.lhT != null){ st.lh += (st.lhT - st.lh) * Math.min(1, dt * 8); if (Math.abs(st.lh - st.lhT) < 0.3) st.lh = st.lhT; }
      if (demo.on){ st.dt += dt; var seq = DEMO[st.di % DEMO.length];
        if (pr.value !== seq[0]) pr.set(seq[0]);
        var j = st.dt < 0.3 ? -1 : Math.min(seq[1].length - 1, Math.floor((st.dt - 0.3) / STEP));
        if (j >= 0 && Math.round(zs.value) !== seq[1][j]) zs.set(seq[1][j]);
        if (st.dt > 0.3 + seq[1].length * STEP + 0.8){ st.dt = 0.3; st.di++; } }
      render(); });
    lp.play();
  }
});

/* ---------- aides de dessin (refonte 21/11/2026) : sphères ombrées, projection 3D, décor de labo ---------- */
function shadeX(hex,f){ var m=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(hex); if(!m) return hex; var v=[1,2,3].map(function(i){ var x=parseInt(m[i],16); x=f<0?x*(1+f):x+(255-x)*f; return Math.max(0,Math.min(255,Math.round(x))); }); return "rgb("+v.join(",")+")"; }
function ball3(g,x,y,r,hex,al){ if(!(r>0)||!isFinite(x)||!isFinite(y)) return; g.save(); if(al!=null) g.globalAlpha=al; var gr=g.createRadialGradient(x-r*.38,y-r*.42,r*.05,x,y,r*1.05); gr.addColorStop(0,shadeX(hex,.75)); gr.addColorStop(.45,hex); gr.addColorStop(1,shadeX(hex,-.45)); g.fillStyle=gr; g.beginPath(); g.arc(x,y,r,0,6.2832); g.fill(); g.restore(); }
function rot3(p,a,b){ var x=p[0]*Math.cos(a)+p[2]*Math.sin(a), z=-p[0]*Math.sin(a)+p[2]*Math.cos(a), y=p[1]; return [x,y*Math.cos(b)-z*Math.sin(b),y*Math.sin(b)+z*Math.cos(b)]; }
function proj3(p,st,sc,cx,cy){ var r=rot3(p,st.a,st.b), s=1/(1-r[2]*0.12); return {x:cx+r[0]*sc*s, y:cy-r[1]*sc*s, z:r[2], s:s}; }
function mixHex(a,b,t){ function p(h){ return [parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]; } var x=p(a), y=p(b); t=Math.max(0,Math.min(1,t)); return "rgb("+x.map(function(v,i){ return Math.round(v+(y[i]-v)*t); }).join(",")+")"; }
/* mur carrelé de labo + paillasse sombre ; renvoie rien */
function labWall(c, benchY){ var g=c.ctx, W=c.W, H=c.H, gr=g.createLinearGradient(0,0,0,benchY); gr.addColorStop(0,"#eef2f6"); gr.addColorStop(1,"#dde4ec"); g.save(); g.fillStyle=gr; g.fillRect(0,0,W,benchY);
  g.strokeStyle="rgba(255,255,255,.55)"; g.lineWidth=1; for(var y=18;y<benchY;y+=26){ g.beginPath(); g.moveTo(0,y); g.lineTo(W,y); g.stroke(); } for(var x=12;x<W;x+=34){ g.beginPath(); g.moveTo(x,0); g.lineTo(x,benchY); g.stroke(); }
  var gb=g.createLinearGradient(0,benchY,0,H); gb.addColorStop(0,"#4a5566"); gb.addColorStop(.12,"#3a4352"); gb.addColorStop(1,"#2b323d"); g.fillStyle=gb; g.fillRect(0,benchY,W,H-benchY); g.fillStyle="rgba(255,255,255,.18)"; g.fillRect(0,benchY,W,2); g.restore(); }
/* cadre de sorbonne (hotte) avec vitre de protection */
function hood(c,x,y,w,h){ var g=c.ctx; g.save(); var gr=g.createLinearGradient(0,y,0,y+16); gr.addColorStop(0,"#7b8696"); gr.addColorStop(1,"#4d5766"); g.fillStyle=gr; g.fillRect(x,y,w,16); g.fillStyle="#5d6878"; g.fillRect(x,y+16,7,h-16); g.fillRect(x+w-7,y+16,7,h-16);
  g.fillStyle="rgba(200,225,245,.10)"; g.fillRect(x+7,y+16,w-14,h-16); g.strokeStyle="rgba(255,255,255,.35)"; g.lineWidth=6; g.beginPath(); g.moveTo(x+w*.62,y+22); g.lineTo(x+w*.5,y+h*.45); g.stroke(); g.lineWidth=2.5; g.beginPath(); g.moveTo(x+w*.7,y+22); g.lineTo(x+w*.6,y+h*.38); g.stroke();
  g.font="800 9px Mulish, system-ui, sans-serif"; g.fillStyle="rgba(255,255,255,.85)"; g.textAlign="left"; g.textBaseline="middle"; g.fillText("SORBONNE · VITRE BAISSÉE",x+10,y+8); g.restore(); }

/* ---------- 2 · Les alcalins dans l'eau ---------- */
/* mel : teinte du métal ; fl : couleur de la flamme (dihydrogène qui brûle, teinté par le métal) ; zip : vitesse de course à la surface ;
   dur : durée de base de la réaction (s, qualitative) ; v0 : vitesse des éclaboussures ; dr : éclaboussures par seconde ; sh : couches électroniques */
var ALC = {
  li:{n:"Lithium", s:"Li", z:3, r:145, en:0.98, rho:0.53, rate:1, per:2, mel:"#b9c0c9", fl:null, zip:0.35, dur:9, v0:0, dr:0, sh:[2,1], txt:"Le morceau flotte et réagit calmement : bulles régulières de dihydrogène, il ne fond pas."},
  na:{n:"Sodium", s:"Na", z:11, r:180, en:0.93, rho:0.97, rate:2, per:3, mel:"#c9ced6", fl:null, zip:1.5, dur:6, v0:0.55, dr:5, sh:[2,8,1], txt:"Le morceau fond en une petite boule brillante qui file à la surface en sifflant, avec un fort dégagement de dihydrogène."},
  k:{n:"Potassium", s:"K", z:19, r:220, en:0.82, rho:0.86, rate:3, per:4, mel:"#c4c9d2", fl:"#b07ae6", flN:"lilas", zip:2.6, dur:3.6, v0:0.9, dr:14, sh:[2,8,8,1], burst:{at:0.96, n:16}, txt:"Il file encore plus vite et le dihydrogène s'enflamme spontanément : flamme lilas, petite détonation à la fin."},
  rb:{n:"Rubidium", s:"Rb", z:37, r:235, en:0.82, rho:1.53, rate:4, per:5, mel:"#d3d4cf", fl:"#d0457e", flN:"rouge-violet", zip:0, dur:2.2, v0:1.35, dr:40, sh:[2,8,18,8,1], burst:{at:0.22, n:45}, txt:"Plus dense que l'eau, il coule et réagit de façon violente, quasi explosive : gerbe d'eau et flamme rouge-violet."},
  cs:{n:"Césium", s:"Cs", z:55, r:260, en:0.79, rho:1.93, rate:5, per:6, mel:"#e0c88a", fl:"#7d6cf2", flN:"bleu-violet", zip:0, dur:1.5, v0:1.75, dr:70, sh:[2,8,18,18,8,1], burst:{at:0.04, n:90}, txt:"Réaction explosive dès le contact : l'eau est projetée et le récipient peut se fendre. Démonstration impossible en classe."}
};
var AKEYS = ["li","na","k","rb","cs"];
SFA.sim({
  id:"c3-c04-alcalins", ch:"c04", tag:"Famille",
  titre:"Les alcalins dans l'eau : plus on descend, plus c'est vif",
  resume:"Lithium, sodium, potassium, rubidium, césium côte à côte : même réaction, mais de plus en plus violente en descendant la colonne.",
  but:"Lâche un morceau de chaque alcalin dans l'eau (vue « côte à côte ») ou un seul en grand. Compare le morceau qui file à la surface, la flamme et les éclaboussures, et l'atome qui grossit en descendant la colonne. Touche une ligne pour lire ses données ; en vue « en grand », fais tourner l'atome à la souris.",
  aRetenir:"Les alcalins (groupe 1) ont 1 électron de valence et réagissent tous avec l'eau selon 2 M + 2 H₂O → 2 MOH + H₂ : ils forment du dihydrogène et une solution basique (la phénolphtaléine rose le montre). Plus on descend dans la colonne, plus le rayon augmente, plus l'électron de valence est facile à perdre et plus la réaction est violente.",
  piege:"Même famille ne veut pas dire même intensité. ⚠ À ne jamais reproduire : les alcalins réagissent violemment avec l'eau, peuvent s'enflammer et projeter une solution caustique brûlante ; ces démonstrations sont réservées aux laboratoires équipés. Ici, durées, flammes et « intensité » (1 à 5) sont qualitatives : ce ne sont pas des mesures.",
  build:function(k,S){
    var c = k.canvas(0,{ratio:1});
    Object.defineProperty(c,"ratio",{get:function(){ var w=c.cv.parentNode?c.cv.parentNode.clientWidth:600; return w<460?1.36:1.02; }, configurable:true}); c.resize();
    var vue = k.seg("Vue", [["col","Les 5 côte à côte"],["un","Un seul, en grand"]], "col", function(){ restart(); });
    var el = k.select("Alcalin (données · vue en grand)", AKEYS.map(function(i){ return [i,ALC[i].n+" ("+ALC[i].s+")"]; }), "k", function(){ if(vue.value==="un") restart(); });
    var sz = k.slider("Taille du morceau", 0.3, 1, 0.1, 0.6, "(relative)", function(){ restart(); });
    var ph = k.toggle("Ajouter de la phénolphtaléine", true);
    var spd = k.seg("Vitesse", [["1","×1"],["0.35","Ralenti"]], "1");
    k.button("▶ Lâcher les morceaux", function(){ restart(); }, true);
    var ro = k.readouts(["Électrons de valence","Rayon atomique","Électronégativité","Masse volumique","Intensité (1 à 5)"]);
    var nt = k.note("","");
    var R = rng(9), tS = 0, tt = 0, view = {a:0.6, b:0.35, drag:false}, B = {}, TF = 0.28, geo = {rows:[], tiles:[], inset:null};
    function newB(kk){ return {key:kk, drops:[], bub:[], puff:[], trail:[], acc:{b:0,d:0,p:0,t:0}, burst:false, flash:0, heave:0, cracked:false, dep:0.12}; }
    function restart(){ tS = 0; AKEYS.forEach(function(kk){ B[kk] = newB(kk); }); }
    restart();
    function delay(kk){ return vue.value==="col" ? AKEYS.indexOf(kk)*0.25 : 0; }
    function dur(a){ return a.dur*(0.45+0.9*sz.value); }
    /* état du morceau à l'instant tau (unités : largeur de l'eau = 1 ; y > 0 au-dessus de la surface) */
    function piece(a, tau, dep){
      var o = {x:0.5, y:0.2, r:0.012+0.022*sz.value, prog:0, phase:"wait", melt:0};
      if (tau < 0) return o;
      if (tau < TF){ var q = tau/TF; o.y = 0.2*(1-q*q); o.phase = "fall"; return o; }
      var tr = tau-TF, p = Math.min(1, tr/dur(a)); o.prog = p; o.phase = p < 1 ? "react" : "done";
      o.r *= Math.cbrt(Math.max(0, 1-p));
      if (a.rho < 1){ var u = tr*a.zip; o.x = 0.5+0.36*(0.62*Math.sin(1.3*u)+0.38*Math.sin(2.9*u)); o.y = 0; }
      else { var s2 = Math.min(1, tr/0.3); o.x = 0.5+0.02*Math.sin(tr*9); o.y = -(dep-0.03)*s2*s2; }
      o.melt = a.s==="Li" ? 0 : Math.min(1, tr/0.5);
      return o;
    }
    function spawnDrop(b, x, v, spread){ if (b.drops.length >= 170) return; var ang = (R()-.5)*1.3*spread; b.drops.push({x:x+(R()-.5)*0.01, y:0.002, vx:Math.sin(ang)*v*0.6, vy:Math.cos(ang)*v, r:0.004+R()*0.006}); }
    function step(b, dt){
      var a = ALC[b.key], pc = piece(a, tS-delay(b.key), b.dep), s = sz.value, i;
      b.pc = pc;
      if (pc.phase === "react"){
        b.acc.b += dt*(14+10*a.rate);
        while (b.acc.b >= 1){ b.acc.b--; if (b.bub.length < 70) b.bub.push({x:pc.x+(R()-.5)*pc.r*2.6, y:pc.y+(a.rho<1?0:(R()-.5)*pc.r), vy:(a.rho<1?0.04:0.32)+R()*0.1, r:0.003+R()*0.004*(a.rho<1?1:1.8), life:a.rho<1?0.3+R()*0.3:2}); }
        b.acc.d += dt*a.dr*(0.5+s*0.7);
        while (b.acc.d >= 1){ b.acc.d--; spawnDrop(b, pc.x, a.v0*(0.45+0.55*R()), 0.5); }
        if (a.rate >= 2){ b.acc.p += dt*(a.rate-1)*5; while (b.acc.p >= 1){ b.acc.p--; if (b.puff.length < 40) b.puff.push({x:pc.x+(R()-.5)*0.02, y:0.012, r:0.012+R()*0.01, a:0.45, vx:(R()-.5)*0.04}); } }
        b.acc.t += dt; if (b.acc.t > 0.06){ b.acc.t = 0; b.trail.push({x:pc.x, y:Math.min(0,pc.y), age:0}); if (b.trail.length > 60) b.trail.shift(); }
        if (a.burst && !b.burst && pc.prog >= a.burst.at){ b.burst = true; b.flash = 1; b.heave = 1; for (i = 0; i < Math.round(a.burst.n*(0.6+0.6*s)); i++) spawnDrop(b, pc.x, a.v0*(0.8+0.7*R()), 1.1); if (a.s === "Cs") b.cracked = true; }
      }
      b.drops.forEach(function(d){ d.x += d.vx*dt; d.y += d.vy*dt; d.vy -= 3*dt; });
      b.drops = b.drops.filter(function(d){ return d.y > -0.004 && d.x > -0.2 && d.x < 1.2; });
      b.bub.forEach(function(q){ q.y += q.vy*dt; q.life -= dt; }); b.bub = b.bub.filter(function(q){ return q.life > 0 && q.y < 0.015; });
      b.puff.forEach(function(q){ q.y += 0.12*dt; q.x += q.vx*dt; q.r += 0.035*dt; q.a -= 0.33*dt; }); b.puff = b.puff.filter(function(q){ return q.a > 0; });
      b.trail.forEach(function(q){ q.age += dt; });
      b.flash = Math.max(0, b.flash-dt*2.2); b.heave = Math.max(0, b.heave-dt*1.1);
    }
    var lp = k.loop(function(dt){
      var f = parseFloat(spd.value), d = dt*f; tt += dt; tS += d;
      if (vue.value === "col") AKEYS.forEach(function(kk){ step(B[kk], d); }); else step(B[el.value], d);
      if (!view.drag) view.a += dt*0.5;
      k.redraw();
    });
    lp.play();
    c.pointer(function(type, p){
      var g = geo;
      if (type === "down"){
        if (g.inset && p.x > g.inset.x && p.x < g.inset.x+g.inset.w && p.y > g.inset.y && p.y < g.inset.y+g.inset.h){ view.drag = true; view.lx = p.x; view.ly = p.y; return; }
        var hit = null;
        g.rows.concat(g.tiles).forEach(function(r){ if (p.x >= r.x && p.x <= r.x+r.w && p.y >= r.y && p.y <= r.y+r.h) hit = r.key; });
        if (hit && hit !== el.value){ el.set(hit); if (vue.value === "un") restart(); k.redraw(); }
      } else if (type === "drag" && view.drag){ view.a += (p.x-view.lx)*0.012; view.b = Math.max(-1.3, Math.min(1.3, view.b+(p.y-view.ly)*0.012)); view.lx = p.x; view.ly = p.y; }
      else if (type === "up") view.drag = false;
    });
    /* flamme en goutte : base (x, y), hauteur h, demi-largeur w */
    function flame(g, x, y, h, w, wob){ g.beginPath(); g.moveTo(x-w, y); g.bezierCurveTo(x-w, y-h*0.45, x+wob-w*0.25, y-h*0.7, x+wob, y-h); g.bezierCurveTo(x+wob+w*0.25, y-h*0.7, x+w, y-h*0.45, x+w, y); g.arc(x, y, w, 0, Math.PI); g.closePath(); }
    /* un cristallisoir et sa réaction ; X0, Wd : étendue de l'eau ; yW : surface ; dP : profondeur (px) ; sv : échelle verticale au-dessus de l'eau */
    function basin(b, X0, Wd, yW, dP, sv, big){
      var g = c.ctx, a = ALC[b.key], pc = b.pc || piece(a, -1, b.dep), i;
      b.dep = dP/Wd;
      var X = function(x){ return X0+x*Wd; }, Y = function(y){ return y >= 0 ? yW-y*sv : yW-y*Wd; };
      var pr0 = Math.max(2, pc.r*Wd*(big ? 1.45 : 1.1));
      var pad = Math.max(5, Wd*0.02), yT = yW-Math.max(10, dP*0.55), yB = yW+dP, rad = Math.min(14, dP*0.5);
      var dish = function(){ g.beginPath(); g.moveTo(X0-pad, yT); g.lineTo(X0-pad, yB-rad); g.quadraticCurveTo(X0-pad, yB, X0-pad+rad, yB); g.lineTo(X0+Wd+pad-rad, yB); g.quadraticCurveTo(X0+Wd+pad, yB, X0+Wd+pad, yB-rad); g.lineTo(X0+Wd+pad, yT); };
      /* ombre portée et verre */
      g.save(); g.fillStyle = "rgba(15,27,45,.18)"; g.beginPath(); g.ellipse(X0+Wd/2, yB+3, Wd*0.52, 4, 0, 0, 6.2832); g.fill();
      dish(); g.fillStyle = "rgba(255,255,255,.35)"; g.fill(); g.restore();
      /* eau : surface ondulée */
      var reacting = pc.phase === "react", amp = reacting ? 0.0035*a.rate : 0, pcx = pc.x;
      var ws = function(x){ return amp*Math.sin(x*42-tt*11)*Math.exp(-Math.abs(x-pcx)*7)+b.heave*0.035*Math.sin(x*9-tt*14)+0.0015*Math.sin(x*13+tt*2); };
      var gp = ph.value ? (pc.phase === "done" ? 0.7 : 0.7*pc.prog) : 0;
      var top = mixHex("#9fd0f0", "#f08cbf", gp), bot = mixHex("#5ea6dc", "#d9579a", gp);
      g.save(); dish(); g.clip();
      g.beginPath(); g.moveTo(X0-pad-2, yB+2); for (i = 0; i <= 48; i++){ var xx = -pad/Wd+(1+2*pad/Wd)*i/48; g.lineTo(X(xx), yW-ws(xx)*sv); } g.lineTo(X0+Wd+pad+2, yB+2); g.closePath();
      var gw = g.createLinearGradient(0, yW, 0, yB); gw.addColorStop(0, top); gw.addColorStop(1, bot); g.globalAlpha = 0.82; g.fillStyle = gw; g.fill(); g.globalAlpha = 1;
      /* traînée rose de phénolphtaléine (ions OH⁻ formés) */
      if (ph.value){ g.save(); g.beginPath(); g.rect(X0-pad, yW+1, Wd+2*pad, dP+2); g.clip(); b.trail.forEach(function(q){ var rr = Math.min(0.13, 0.012+q.age*0.03)*Wd, al = 0.32*Math.exp(-q.age*0.45); g.fillStyle = "rgba(226,62,146,"+al.toFixed(3)+")"; g.beginPath(); g.ellipse(X(q.x), Math.max(yW+Math.min(rr*0.45, dP*0.4), Y(q.y)), rr, Math.min(rr*0.55, dP*0.6), 0, 0, 6.2832); g.fill(); }); g.restore(); }
      /* bulles de dihydrogène */
      g.strokeStyle = "rgba(255,255,255,.9)"; g.lineWidth = 1;
      b.bub.forEach(function(q){ var r = Math.max(1.2, q.r*Wd); g.beginPath(); g.arc(X(q.x), Y(Math.min(0, q.y)), r, 0, 6.2832); g.fillStyle = "rgba(255,255,255,.35)"; g.fill(); g.stroke(); });
      /* morceau coulé (Rb, Cs) */
      if (pc.y < 0 && pc.phase !== "done") drawPiece(X(pc.x), Y(pc.y), pr0, pc.melt, a, 0.9);
      g.restore();
      /* reflet de surface */
      g.save(); g.strokeStyle = "rgba(255,255,255,.7)"; g.lineWidth = 1.4; g.beginPath(); for (i = 0; i <= 48; i++){ var x2 = i/48; i ? g.lineTo(X(x2), yW-ws(x2)*sv) : g.moveTo(X(x2), yW-ws(x2)*sv); } g.stroke(); g.restore();
      /* morceau en surface ou en chute, pince en attente */
      if (pc.phase === "wait"){ var tx = X(0.5), ty = Y(pc.y); g.save(); g.strokeStyle = "#5b6675"; g.lineWidth = 2.2; g.lineCap = "round"; g.beginPath(); g.moveTo(tx-6, ty-sv*0.22); g.lineTo(tx-2.5, ty-3); g.moveTo(tx+6, ty-sv*0.22); g.lineTo(tx+2.5, ty-3); g.stroke(); g.restore(); }
      /* flamme du dihydrogène */
      if (a.fl && reacting){
        var fx = X(pc.x), fy = yW-(pc.y < 0 ? 0 : pr0*1.1), boost = a.burst && pc.prog < a.burst.at+0.15 && pc.prog > a.burst.at ? 1.8 : 1;
        var hf = (0.045+0.022*a.rate)*sv*boost*(0.85+0.15*Math.sin(tt*23)), wf = Math.max(4, (0.012+0.004*a.rate)*Wd)*boost, wob = Math.sin(tt*17)*Math.min(wf*0.5, 4);
        D.glow(c, fx, fy-hf*0.4, hf*1.3, a.fl, 0.45);
        g.save(); g.globalAlpha = 0.8; g.fillStyle = a.fl; flame(g, fx, fy, hf, wf, wob); g.fill(); g.globalAlpha = 0.75; g.fillStyle = shadeX(a.fl, 0.45); flame(g, fx, fy, hf*0.62, wf*0.6, wob*0.6); g.fill(); g.globalAlpha = 0.9; g.fillStyle = "#fff6e8"; flame(g, fx, fy, hf*0.28, wf*0.3, wob*0.3); g.fill(); g.restore();
      }
      if ((pc.y >= 0 && pc.phase !== "done") || pc.phase === "wait" || pc.phase === "fall") drawPiece(X(pc.x), Y(pc.y)-(pc.phase === "react" ? pr0*0.35 : pr0), pr0, pc.melt, a, 1);
      /* fumée blanche (vapeur et hydroxyde) */
      b.puff.forEach(function(q){ g.fillStyle = "rgba(245,247,250,"+q.a.toFixed(3)+")"; g.beginPath(); g.arc(X(q.x), Y(q.y), q.r*Wd, 0, 6.2832); g.fill(); });
      /* éclaboussures */
      g.fillStyle = gp > 0.2 ? "rgba(232,120,180,.85)" : "rgba(120,180,230,.85)";
      b.drops.forEach(function(d){ var r = Math.max(1.3, d.r*Wd*(big ? 1 : 0.8)); g.beginPath(); g.ellipse(X(d.x), Y(d.y), r*0.8, r*1.15, Math.atan2(d.vx, d.vy), 0, 6.2832); g.fill(); });
      /* contour du verre, reflets, fêlure */
      g.save(); dish(); g.strokeStyle = "rgba(78,92,112,.95)"; g.lineWidth = 2.2; g.lineJoin = "round"; g.stroke();
      g.strokeStyle = "rgba(78,92,112,.95)"; g.beginPath(); g.moveTo(X0-pad-4, yT); g.lineTo(X0-pad+3, yT); g.moveTo(X0+Wd+pad-3, yT); g.lineTo(X0+Wd+pad+4, yT); g.stroke();
      g.strokeStyle = "rgba(255,255,255,.8)"; g.lineWidth = 3; g.lineCap = "round"; g.beginPath(); g.moveTo(X0-pad+6, yT+5); g.lineTo(X0-pad+6, yB-rad); g.stroke();
      if (b.cracked){ g.strokeStyle = "rgba(40,50,64,.75)"; g.lineWidth = 1.2; g.beginPath(); var cx0 = X0+Wd*0.82; dP = Math.min(dP, 70); g.moveTo(cx0, yB); g.lineTo(cx0-5, yB-dP*0.3); g.lineTo(cx0+3, yB-dP*0.55); g.lineTo(cx0-4, yB-dP*0.85); g.moveTo(cx0-5, yB-dP*0.3); g.lineTo(cx0-13, yB-dP*0.45); g.stroke(); }
      g.restore();
      if (b.flash > 0) D.glow(c, X(pc.x), yW-sv*0.05, (0.2+0.25*b.flash)*Wd, "#fff2c2", 0.95*b.flash);
    }
    function drawPiece(x, y, r, melt, a, al){
      var g = c.ctx; g.save(); g.globalAlpha = al;
      var gr = g.createRadialGradient(x-r*0.4, y-r*0.45, r*0.1, x, y, r*1.15); gr.addColorStop(0, "#ffffff"); gr.addColorStop(0.35, a.mel); gr.addColorStop(1, shadeX(a.mel, -0.45));
      g.fillStyle = gr; g.beginPath();
      if (melt >= 1) g.arc(x, y, r, 0, 6.2832); else { var cr = r*(0.15+0.85*melt); if (g.roundRect) g.roundRect(x-r, y-r*0.85, 2*r, 1.7*r, cr); else g.rect(x-r, y-r*0.85, 2*r, 1.7*r); }
      g.fill(); g.strokeStyle = "rgba(40,50,64,.55)"; g.lineWidth = 1; g.stroke(); g.restore();
    }
    /* petit atome : sphère dont la taille suit le rayon atomique + électron de valence en orbite inclinée */
    function miniAtom(x, y, a, ph0){
      var g = c.ctx, rr = 4+(a.r-145)/115*6, R0 = rr+5, w = tt*2.2+ph0, ex = x+R0*Math.cos(w), ey = y+R0*0.38*Math.sin(w), front = Math.sin(w) > 0;
      g.save(); g.strokeStyle = "rgba(194,106,12,.45)"; g.lineWidth = 1; g.beginPath(); g.ellipse(x, y, R0, R0*0.38, 0, 0, 6.2832); g.stroke(); g.restore();
      if (!front) ball3(g, ex, ey, 2.4, "#f08a24");
      ball3(g, x, y, rr, "#7d8fb3");
      if (front) ball3(g, ex, ey, 2.4, "#f08a24");
    }
    function tile(x, y, w, h, a, on){
      var g = c.ctx; g.save(); g.shadowColor = "rgba(15,27,45,.18)"; g.shadowBlur = on ? 8 : 3; g.shadowOffsetY = 1;
      rr(c, x, y, w, h, on ? "#fbe3da" : "#fdf1ec", on ? "#c2502f" : "#e8b7a5", on ? 2 : 1, 7); g.restore();
      T(c, a.s, x+9, y+12, {size:Math.min(15, h*0.3), color:"#8f2f17", align:"left"});
      T(c, String(a.z), x+w-6, y+10, {size:10, color:"#8f2f17", align:"right", weight:700});
      miniAtom(x+w/2, y+h*0.62, a, a.z);
    }
    /* atome de Bohr en 3D (couches inclinées), qu'on fait tourner à la souris */
    function atom3D(x, y, w, h, a){
      var g = c.ctx, cx = x+w/2, cy = y+h/2+6, Rm = Math.min(w, h)*0.4*(a.r/260), n = a.sh.length, items = [], j, i;
      D.panel(c, x, y, w, h, {title:"Atome de "+a.n.toLowerCase(), shadow:true});
      for (j = 0; j < n; j++){
        var rad = Rm*(j+1)/n, ti = 0.55+j*0.95, tz = j*1.15, ne = a.sh[j], val = j === n-1, sp = 1.6/(j+1);
        var pt = function(u){ var p = [Math.cos(u)*rad, Math.sin(u)*rad, 0]; var y1 = p[1]*Math.cos(ti), z1 = p[1]*Math.sin(ti); var x2 = p[0]*Math.cos(tz)-y1*Math.sin(tz), y2 = p[0]*Math.sin(tz)+y1*Math.cos(tz); return proj3([x2/Rm, y2/Rm, z1/Rm], view, Rm, cx, cy); };
        g.save(); g.strokeStyle = val ? "rgba(194,106,12,.55)" : "rgba(95,107,122,.35)"; g.lineWidth = val ? 1.4 : 1; g.beginPath(); for (i = 0; i <= 40; i++){ var q = pt(i/40*6.2832); i ? g.lineTo(q.x, q.y) : g.moveTo(q.x, q.y); } g.stroke(); g.restore();
        for (i = 0; i < ne; i++){ var q2 = pt(i/ne*6.2832+tt*sp); items.push({x:q2.x, y:q2.y, z:q2.z, r:(val ? 4.6 : 2.6)*q2.s, col:val ? "#f08a24" : "#4f7be0"}); }
      }
      items.push({x:cx, y:cy, z:0, r:Math.max(4, Rm*0.12), col:"#c0321d", nuc:true});
      items.sort(function(p, q){ return p.z-q.z; }).forEach(function(it){ ball3(g, it.x, it.y, it.r, it.col); });
      T(c, "r ≈ "+a.r+" pm · "+n+" couches", cx, y+h-10, {size:10.5, color:"#5f6b7a", weight:700});
      T(c, "↻ glisse pour le tourner", cx, y+h-25, {size:9.5, color:P.grey, weight:600});
    }
    k.draw(function(){
      var W = c.W, H = c.H, g = c.ctx, ph1 = W < 460, a = ALC[el.value];
      c.clear(); geo.rows = []; geo.tiles = []; geo.inset = null;
      var benchY = H-26; labWall(c, benchY);
      if (vue.value === "col"){
        hood(c, 4, 4, W-8, benchY-4);
        var top0 = 26, rowH = (benchY-top0-6)/5, tw = ph1 ? 50 : 62;
        AKEYS.forEach(function(kk, i){
          var aa = ALC[kk], y0 = top0+i*rowH, on = kk === el.value;
          geo.rows.push({x:0, y:y0, w:W, h:rowH, key:kk});
          if (on){ g.save(); g.fillStyle = "rgba(231,111,81,.08)"; g.fillRect(9, y0+2, W-18, rowH-4); g.restore(); }
          var X0 = tw+30, Wd = W-X0-24, yW = y0+rowH*0.62, dP = rowH*0.3;
          /* étagère */
          g.save(); g.fillStyle = "rgba(60,70,84,.28)"; g.fillRect(X0-16, yW+dP+2, Wd+32, 3); g.restore();
          basin(B[kk], X0, Wd, yW, dP, rowH*1.05, false);
          tile(14, y0+rowH*0.12, tw, rowH*0.76, aa, on);
          D.label(c, "●".repeat(aa.rate)+"○".repeat(5-aa.rate), W-18, y0+12, {align:"right", size:10, color:aa.rate >= 4 ? P.red : P.amber});
          T(c, aa.rho < 1 ? "flotte" : "coule", W-18, y0+28, {size:10, color:"#4b586a", align:"right", weight:700});
        });
      } else {
        var tw2 = ph1 ? 46 : 58, th = (benchY-30)/5-4;
        AKEYS.forEach(function(kk, i){ var y0 = 22+i*(th+4); geo.tiles.push({x:8, y:y0, w:tw2, h:th, key:kk}); tile(8, y0, tw2, th, ALC[kk], kk === el.value); });
        var hx = tw2+16; hood(c, hx, 4, W-hx-4, benchY-4);
        var X0 = hx+30, Wd = W-X0-26, yW = H*0.54, dP = benchY-12-H*0.54;
        var iw = Math.min(ph1 ? 150 : 190, (W-hx)*0.5), ih = iw*0.95; geo.inset = {x:W-iw-14, y:26, w:iw, h:ih};
        basin(B[el.value], X0, Wd, yW, dP, H*0.5, true);
        atom3D(geo.inset.x, geo.inset.y, iw, ih, a);
        D.label(c, a.n+" ("+a.s+") · "+(a.rho < 1 ? "flotte" : "coule")+(a.fl ? " · flamme "+a.flN : ""), hx+16, 34, {align:"left", size:11.5, color:"#8f2f17"});
      }
      D.label(c, "⚠ Expérience dangereuse : à ne jamais reproduire", W/2, H-13, {size:ph1 ? 10 : 11, color:"#ffd2c8", fill:"rgba(140,30,20,.85)"});
      ro.set(0, "1"); ro.set(1, a.r+" pm"); ro.set(2, F(a.en,2)); ro.set(3, F(a.rho,2)+" g/cm³ ("+(a.rho < 1 ? "flotte" : "coule")+")"); ro.set(4, a.rate+" / 5");
      nt.set("<b>"+a.n+"</b> (période "+a.per+") : "+a.txt+" Équation : 2 "+a.s+" + 2 H₂O → 2 "+a.s+"OH + H₂."+(ph.value ? " La solution rosit : elle devient basique." : ""), a.rate >= 4 ? "warn" : "");
    });
  }
});

/* ---------- 3 · Mendeleïev prédit un élément ---------- */
var MEN = {
  ge:{n:"Case vide sous le silicium (éka-silicium)", up:["Si",28.09,2.33,"SiO₂"], dn:["Sn",118.71,7.31,"SnO₂"], real:["Ge",72.63,5.32,"GeO₂"], pm:72, pd:5.5, grp:"groupe 14", ox:"XO₂", eka:"éka-silicium", sym:"Es", oxP:"EsO₂", nom:"germanium", who:"Clemens Winkler", yr:1886, cell:[5,4]},
  ga:{n:"Case vide sous l'aluminium (éka-aluminium)", up:["Al",26.98,2.70,"Al₂O₃"], dn:["In",114.82,7.31,"In₂O₃"], real:["Ga",69.72,5.91,"Ga₂O₃"], pm:68, pd:5.9, grp:"groupe 13", ox:"X₂O₃", eka:"éka-aluminium", sym:"Ea", oxP:"Ea₂O₃", nom:"gallium", who:"Paul-Émile Lecoq de Boisbaudran", yr:1875, cell:[5,3]}
};
/* tableau de 1871 (lignes « Reihen » 1 à 7, groupes I à VIII), masses telles que publiées ; "—" = case laissée vide */
var T1871 = [
  [["H","1"]],
  [["Li","7"],["Be","9,4"],["B","11"],["C","12"],["N","14"],["O","16"],["F","19"]],
  [["Na","23"],["Mg","24"],["Al","27,3"],["Si","28"],["P","31"],["S","32"],["Cl","35,5"]],
  [["K","39"],["Ca","40"],["—","44"],["Ti","48"],["V","51"],["Cr","52"],["Mn","55"],["Fe Co Ni","56 · 59 · 59"]],
  [["(Cu)","63"],["Zn","65"],["—","68"],["—","72"],["As","75"],["Se","78"],["Br","80"]],
  [["Rb","85"],["Sr","87"],["Yt ?","88"],["Zr","90"],["Nb","94"],["Mo","96"],["—","100"],["Ru Rh Pd","104 · 104 · 106"]],
  [["(Ag)","108"],["Cd","112"],["In","113"],["Sn","118"],["Sb","122"],["Te","125"],["I","127"]]
];
var GRP = [["I","R₂O"],["II","RO"],["III","R₂O₃"],["IV","RO₂"],["V","R₂O₅"],["VI","RO₃"],["VII","R₂O₇"],["VIII","RO₄"]];
/* germanium : maille du diamant (comme le silicium juste au-dessus) */
var GE3 = (function(){ var P0 = [], i, j, k2;
  for (i = 0; i <= 1; i++) for (j = 0; j <= 1; j++) for (k2 = 0; k2 <= 1; k2++) P0.push([i,j,k2]);
  [[.5,.5,0],[.5,.5,1],[.5,0,.5],[.5,1,.5],[0,.5,.5],[1,.5,.5],[.25,.25,.25],[.75,.75,.25],[.75,.25,.75],[.25,.75,.75]].forEach(function(p){ P0.push(p); });
  var at = P0.map(function(p){ return [p[0]-.5, p[1]-.5, p[2]-.5]; }), bd = [];
  for (i = 0; i < at.length; i++) for (j = i+1; j < at.length; j++){ var d = Math.hypot(at[i][0]-at[j][0], at[i][1]-at[j][1], at[i][2]-at[j][2]); if (d < 0.45) bd.push([i,j]); }
  return {at:at, bd:bd}; })();
function bust(c, x, y, s){
  var g = c.ctx; g.save();
  g.fillStyle = "#2f3440"; g.beginPath(); g.moveTo(x-s*0.9, y+s*1.1); g.quadraticCurveTo(x-s*0.85, y+s*0.35, x, y+s*0.3); g.quadraticCurveTo(x+s*0.85, y+s*0.35, x+s*0.9, y+s*1.1); g.closePath(); g.fill();
  g.fillStyle = "#e9c9a6"; g.beginPath(); g.ellipse(x, y-s*0.18, s*0.3, s*0.36, 0, 0, 6.2832); g.fill();
  g.fillStyle = "#8d8177"; g.beginPath(); g.moveTo(x-s*0.32, y-s*0.05); g.quadraticCurveTo(x-s*0.36, y+s*0.75, x, y+s*0.95); g.quadraticCurveTo(x+s*0.36, y+s*0.75, x+s*0.32, y-s*0.05); g.quadraticCurveTo(x, y+s*0.12, x-s*0.32, y-s*0.05); g.fill();
  g.beginPath(); g.moveTo(x-s*0.34, y-s*0.1); g.quadraticCurveTo(x-s*0.5, y-s*0.62, x, y-s*0.6); g.quadraticCurveTo(x+s*0.5, y-s*0.62, x+s*0.34, y-s*0.1); g.quadraticCurveTo(x+s*0.42, y+s*0.25, x+s*0.3, y+s*0.3); g.lineTo(x+s*0.27, y-s*0.3); g.quadraticCurveTo(x, y-s*0.42, x-s*0.27, y-s*0.3); g.lineTo(x-s*0.3, y+s*0.3); g.quadraticCurveTo(x-s*0.42, y+s*0.25, x-s*0.34, y-s*0.1); g.fill();
  g.fillStyle = "#3a2f28"; g.beginPath(); g.arc(x-s*0.1, y-s*0.2, s*0.035, 0, 6.2832); g.arc(x+s*0.1, y-s*0.2, s*0.035, 0, 6.2832); g.fill();
  g.restore();
}
SFA.sim({
  id:"c3-c04-mendeleiev", ch:"c04", tag:"Histoire",
  titre:"Mendeleïev prédit un élément encore inconnu",
  resume:"Le tableau de 1871 et ses cases vides : la prédiction de l'éka-silicium, puis la découverte du germanium.",
  but:"Lance la séquence : Mendeleïev compare les voisins de la case vide et prédit l'élément manquant, puis l'élément réel est révélé (fais tourner son cristal à la souris). Déplace ensuite la masse supposée : la densité interpolée s'affiche sur le graphe.",
  aRetenir:"Mendeleïev a classé les éléments par masse croissante en plaçant dans la même colonne ceux de propriétés voisines, quitte à laisser des trous. En comparant les voisins, il a prédit la masse, la densité et la formule de l'oxyde d'éléments inconnus : ils ont été découverts ensuite (gallium en 1875, germanium en 1886).",
  piege:"L'interpolation linéaire ne donne qu'un ordre de grandeur : la densité réelle diffère de 10 à 20 % (environ 10 % pour le germanium, 16 % pour le gallium). Mendeleïev utilisait aussi les voisins de la même ligne. La formule de l'oxyde, elle, est exacte parce que la colonne partage le nombre d'électrons de valence. Dans le tableau de 1871, les voisins utiles sont deux lignes plus haut et plus bas (sous-groupes alternés).",
  build:function(k,S){
    var c = k.canvas(0,{ratio:1});
    Object.defineProperty(c,"ratio",{get:function(){ var w=c.cv.parentNode?c.cv.parentNode.clientWidth:600; return w<460?1.42:1.0; }, configurable:true}); c.resize();
    var gc = k.canvas(230);
    var st = {seq:-1, t:0}, v3 = {a:0.5, b:0.45, drag:false}, box3 = null;
    var cs = k.select("Trou à combler", Object.keys(MEN).map(function(i){return [i,MEN[i].n];}), "ge", function(){ ms.set(Math.round((MEN[cs.value].up[1]+MEN[cs.value].dn[1])/2)); st.seq = -1; rv.set(false); });
    var ms = k.slider("Masse atomique supposée", 30, 115, 1, 73, "u");
    var rv = k.toggle("Révéler l'élément réel", false, function(v){ st.seq = -1; });
    k.button("▶ Prédire puis révéler", function(){ st.seq = 0; rv.set(false); }, true);
    var ro = k.readouts(["Masse supposée","Densité interpolée","Formule de l'oxyde prévue","Densité réelle"]);
    var nt = k.note("","");
    var lp = k.loop(function(dt){ st.t += dt; if (st.seq >= 0){ st.seq = Math.min(1, st.seq+dt/6.5); if (st.seq >= 0.62 && !rv.value) rv.set(true); if (st.seq >= 1) st.seq = -1; } if (!v3.drag) v3.a += dt*0.45; k.redraw(); });
    lp.play();
    c.pointer(function(type, p){
      if (type === "down" && box3 && p.x > box3.x && p.x < box3.x+box3.w && p.y > box3.y && p.y < box3.y+box3.h){ v3.drag = true; v3.lx = p.x; v3.ly = p.y; }
      else if (type === "drag" && v3.drag){ v3.a += (p.x-v3.lx)*0.012; v3.b = Math.max(-1.3, Math.min(1.3, v3.b+(p.y-v3.ly)*0.012)); v3.lx = p.x; v3.ly = p.y; }
      else if (type === "up") v3.drag = false;
    });
    gc.pointer(function(type, p){ if ((type === "down" || type === "drag") && st.ax){ ms.set(Math.max(30, Math.min(115, Math.round(st.ax.ix(p.x))))); k.redraw(); } });
    function sm(x, a, b){ x = (x-a)/(b-a); x = x < 0 ? 0 : x > 1 ? 1 : x; return x*x*(3-2*x); }
    function typed(s, f){ var n = Math.round(s.length*f); return s.slice(0, n); }
    k.draw(function(){
      var W = c.W, H = c.H, g = c.ctx, m = MEN[cs.value], ph1 = W < 460, M = ms.value, i, j;
      var seq = st.seq, A = seq >= 0 ? sm(seq, 0.02, 0.2) : 1, Pt = seq >= 0 ? sm(seq, 0.18, 0.55) : 1, Fl = seq >= 0 ? sm(seq, 0.6, 0.7) : (rv.value ? 1 : 0), rev = Fl >= 0.5;
      c.clear();
      /* bureau en bois */
      var gb = g.createLinearGradient(0, 0, 0, H); gb.addColorStop(0, "#8a5a36"); gb.addColorStop(1, "#6d4426"); g.fillStyle = gb; g.fillRect(0, 0, W, H);
      g.save(); g.strokeStyle = "rgba(255,255,255,.05)"; g.lineWidth = 2; for (i = 0; i < 14; i++){ g.beginPath(); var yy0 = i*H/14+8; g.moveTo(0, yy0); g.bezierCurveTo(W*0.3, yy0+6, W*0.6, yy0-6, W, yy0+3); g.stroke(); } g.restore();
      /* feuille de 1871 */
      var px = 10, py = 10, pw = W-20, phh = H*(ph1 ? 0.54 : 0.58);
      g.save(); g.shadowColor = "rgba(0,0,0,.35)"; g.shadowBlur = 12; g.shadowOffsetY = 4; g.translate(px+pw/2, py+phh/2); g.rotate(-0.006);
      var gp = g.createLinearGradient(-pw/2, -phh/2, pw/2, phh/2); gp.addColorStop(0, "#f7edd3"); gp.addColorStop(1, "#eadcb6"); g.fillStyle = gp; g.fillRect(-pw/2, -phh/2, pw, phh); g.restore();
      g.save(); var vg = g.createRadialGradient(px+pw/2, py+phh/2, phh*0.3, px+pw/2, py+phh/2, pw*0.7); vg.addColorStop(0, "rgba(120,80,30,0)"); vg.addColorStop(1, "rgba(120,80,30,.18)"); g.fillStyle = vg; g.fillRect(px, py, pw, phh); g.restore();
      var ink = "#3b2a1a", titleH = 30;
      bust(c, px+22, py+19, 13);
      T(c, "D. Mendeleïev, 1871 · Système périodique des éléments", px+40, py+16, {size:ph1 ? 10.5 : 12.5, color:ink, align:"left", math:true, italic:true, weight:600});
      var lc = ph1 ? 22 : 34, gw = (pw-lc-12)/8, hh = ph1 ? 26 : 30, rh = (phh-titleH-hh-8)/7, x0 = px+6+lc, y0 = py+titleH+hh;
      GRP.forEach(function(gr2, j2){ var xx = x0+j2*gw+gw/2; T(c, gr2[0], xx, py+titleH+8, {size:ph1 ? 10 : 11.5, color:ink, math:true}); T(c, gr2[1], xx, py+titleH+21, {size:ph1 ? 8.5 : 10, color:"#6b5434", math:true, weight:600}); });
      g.save(); g.strokeStyle = "rgba(59,42,26,.25)"; g.lineWidth = 1; for (i = 0; i <= 7; i++){ g.beginPath(); g.moveTo(px+6, y0+i*rh); g.lineTo(px+pw-6, y0+i*rh); g.stroke(); } for (j = 0; j <= 8; j++){ g.beginPath(); g.moveTo(x0+j*gw, py+titleH); g.lineTo(x0+j*gw, y0+7*rh); g.stroke(); } g.restore();
      var cellXY = function(r, col){ return [x0+(col-1)*gw+gw/2, y0+(r-1)*rh+rh/2]; };
      var nb = [m.up[0], m.dn[0]], gapC = m.cell;
      T1871.forEach(function(row, r){
        T(c, String(r+1), px+6+lc/2, y0+r*rh+rh/2, {size:ph1 ? 9.5 : 10.5, color:"#6b5434", weight:600});
        row.forEach(function(cell, col){
          var xy = cellXY(r+1, col+1), sym = cell[0], gap = sym === "—", isSel = gap && r+1 === gapC[0] && col+1 === gapC[1], isNb = nb.indexOf(sym) >= 0, multi = sym.indexOf(" ") > 0 && sym.indexOf("?") < 0;
          if (isNb && A > 0){ g.save(); g.fillStyle = "rgba(31,75,158,"+(0.16*A).toFixed(3)+")"; g.fillRect(xy[0]-gw/2+2, xy[1]-rh/2+2, gw-4, rh-4); g.restore(); }
          if (isSel){
            var pulse = 0.5+0.5*Math.sin(st.t*4), sx = Math.abs(Math.cos(Fl*Math.PI));
            g.save(); g.translate(xy[0], xy[1]); g.scale(Math.max(0.04, sx), 1);
            g.fillStyle = rev ? "#d9efe3" : "rgba(192,50,29,"+(0.12+0.12*pulse).toFixed(3)+")"; g.fillRect(-gw/2+2, -rh/2+2, gw-4, rh-4);
            g.strokeStyle = rev ? P.green : P.red; g.lineWidth = 2; g.strokeRect(-gw/2+2, -rh/2+2, gw-4, rh-4);
            T(c, rev ? m.real[0] : "?", 0, -rh*0.14, {size:Math.min(15, gw*0.34), color:rev ? P.green : P.red, math:true});
            T(c, rev ? F(m.real[1], 1) : "= "+cell[1], 0, rh*0.26, {size:ph1 ? 8.5 : 9.5, color:rev ? P.green : P.red, math:true, weight:600});
            g.restore();
          } else {
            var dim = sym.charAt(0) === "(";
            T(c, gap ? "—" : sym, xy[0], xy[1]-(multi ? rh*0.14 : rh*0.14), {size:multi ? (ph1 ? 7.5 : 9.5) : Math.min(14, gw*0.3), color:dim ? "#9a8a70" : isNb ? P.acc : ink, math:true});
            T(c, (gap ? "= " : "")+cell[1], xy[0], xy[1]+rh*0.26, {size:multi ? (ph1 ? 6.5 : 8) : (ph1 ? 8 : 9.5), color:dim ? "#9a8a70" : "#6b5434", math:true, weight:600});
          }
        });
      });
      /* flèches : les voisins de la colonne (deux lignes plus haut et plus bas) */
      if (A > 0){
        var gxy = cellXY(gapC[0], gapC[1]);
        [[3, 1], [7, -1]].forEach(function(q){ var a0 = cellXY(q[0], gapC[1]), sx0 = a0[0]-gw*0.42, sy0 = a0[1]+q[1]*rh*0.3, ex = gxy[0]-gw*0.42, ey = gxy[1]-q[1]*rh*0.3, cxp = sx0-gw*0.55;
          g.save(); g.strokeStyle = P.acc; g.lineWidth = 2; g.setLineDash([4, 3]); g.beginPath(); var N = 24, last = null; for (i = 0; i <= N*A; i++){ var u = i/N, bx = (1-u)*(1-u)*sx0+2*u*(1-u)*cxp+u*u*ex, by = (1-u)*(1-u)*sy0+2*u*(1-u)*((sy0+ey)/2)+u*u*ey; i ? g.lineTo(bx, by) : g.moveTo(bx, by); last = [bx, by]; } g.stroke(); g.restore();
          if (A >= 1) D.arrow(c, ex-6, ey-q[1]*0.5, ex, ey, P.acc, 2); });
      }
      /* fiches : prédiction (1871) et élément réel */
      var cy0 = py+phh+12, chh = H-cy0-10, cw = (W-30)/2, c1x = 10, c2x = 20+cw;
      g.save(); g.shadowColor = "rgba(0,0,0,.3)"; g.shadowBlur = 8; g.shadowOffsetY = 3; rr(c, c1x, cy0, cw, chh, "#fbf6e8", null, 0, 8); rr(c, c2x, cy0, cw, chh, rev ? "#eef8f2" : "#f2f3f5", null, 0, 8); g.restore();
      var fs = ph1 ? 10.5 : 12, lh = fs*1.55;
      T(c, "PRÉDICTION · 1871", c1x+10, cy0+14, {size:9.5, color:"#6b5434", align:"left", weight:800});
      var L1 = [m.eka+" ("+m.sym+")", "masse ≈ "+m.pm, "densité ≈ "+F(m.pd, 1)+" g/cm³", "oxyde "+m.oxP+" ("+m.grp+")", "voisins : "+m.up[0]+" et "+m.dn[0]];
      L1.forEach(function(s, i2){ var f = Math.max(0, Math.min(1, Pt*L1.length-i2)); if (f > 0) T(c, typed(s, f), c1x+12, cy0+36+i2*lh, {size:i2 ? fs : fs+1.5, color:i2 ? ink : P.red, align:"left", math:i2 === 0, italic:i2 === 0, weight:i2 ? 700 : 600}); });
      if (seq >= 0 && Pt < 1){ var cur = Math.floor(Pt*L1.length); if (cur < L1.length && st.t*3%1 < 0.6) T(c, "▍", c1x+14+Math.min(cw-30, 7*typed(L1[cur], Pt*L1.length-cur).length), cy0+36+cur*lh, {size:fs, color:ink}); }
      T(c, (rev ? "DÉCOUVERT EN " + m.yr : "ÉLÉMENT RÉEL"), c2x+10, cy0+14, {size:9.5, color:rev ? P.green : "#5f6b7a", align:"left", weight:800});
      box3 = {x:c2x, y:cy0, w:cw, h:chh};
      if (!rev){
        var pulse2 = 0.5+0.5*Math.sin(st.t*3);
        T(c, "?", c2x+cw/2, cy0+chh*0.48, {size:Math.min(64, chh*0.45), color:"rgba(138,149,163,"+(0.45+0.3*pulse2).toFixed(2)+")"});
        T(c, "encore inconnu en 1871", c2x+cw/2, cy0+chh-16, {size:fs-1, color:"#5f6b7a", weight:700});
      } else {
        var sc = Math.min(cw, chh)*0.3, ccx = c2x+cw*(ph1 ? 0.5 : 0.36), ccy = cy0+chh*(ph1 ? 0.5 : 0.55);
        if (cs.value === "ge"){
          var pr = GE3.at.map(function(p){ return proj3(p, v3, sc, ccx, ccy); });
          g.save(); g.strokeStyle = "rgba(95,107,122,.3)"; g.lineWidth = 1; [[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]].forEach(function(e){ g.beginPath(); g.moveTo(pr[e[0]].x, pr[e[0]].y); g.lineTo(pr[e[1]].x, pr[e[1]].y); g.stroke(); }); g.restore();
          g.save(); g.strokeStyle = "#7a8aa0"; g.lineWidth = 3; g.lineCap = "round"; GE3.bd.forEach(function(e){ g.beginPath(); g.moveTo(pr[e[0]].x, pr[e[0]].y); g.lineTo(pr[e[1]].x, pr[e[1]].y); g.stroke(); }); g.restore();
          pr.map(function(p, i3){ return [p, i3]; }).sort(function(p, q){ return p[0].z-q[0].z; }).forEach(function(q){ ball3(g, q[0].x, q[0].y, sc*0.11*q[0].s, "#6f8aa8"); });
          T(c, "cristal de Ge : même maille que le silicium", c2x+cw/2, cy0+chh-12, {size:ph1 ? 9 : 10, color:"#4b586a", weight:700});
        } else {
          /* gallium : métal qui fond dans une coupelle (29,8 °C) */
          var wob = Math.sin(st.t*2.2)*0.06, dx = ccx, dy = ccy+sc*0.5;
          g.save(); g.fillStyle = "#c9d1dc"; g.beginPath(); g.ellipse(dx, dy+sc*0.35, sc*1.25, sc*0.3, 0, 0, 6.2832); g.fill(); g.strokeStyle = "#8a95a3"; g.stroke();
          var gg = g.createRadialGradient(dx-sc*0.3, dy-sc*0.35, sc*0.05, dx, dy, sc*1.1); gg.addColorStop(0, "#ffffff"); gg.addColorStop(0.4, "#b9c2cc"); gg.addColorStop(1, "#59636f"); g.fillStyle = gg;
          g.beginPath(); g.ellipse(dx, dy, sc*(0.95+wob), sc*(0.48-wob*0.5), 0, Math.PI, 0); g.quadraticCurveTo(dx+sc*1.05, dy+sc*0.32, dx, dy+sc*0.34); g.quadraticCurveTo(dx-sc*1.05, dy+sc*0.32, dx-sc*(0.95+wob), dy); g.fill(); g.restore();
          T(c, "Ga : métal qui fond à 29,8 °C", c2x+cw/2, cy0+chh-12, {size:ph1 ? 9 : 10, color:"#4b586a", weight:700});
        }
        if (!ph1){ var tx = c2x+cw*0.66; T(c, m.real[0], tx, cy0+38, {size:20, color:P.green, align:"left", math:true}); T(c, m.nom, tx, cy0+38+lh, {size:fs-1, color:P.green, align:"left"}); T(c, F(m.real[1], 2)+" u", tx, cy0+38+2*lh, {size:fs, color:ink, align:"left"}); T(c, F(m.real[2], 2)+" g/cm³", tx, cy0+38+3*lh, {size:fs, color:ink, align:"left"}); T(c, m.real[3], tx, cy0+38+4*lh, {size:fs, color:ink, align:"left"}); }
        else T(c, m.real[0]+" · "+F(m.real[1], 1)+" u · "+F(m.real[2], 2), c2x+cw/2, cy0+30, {size:10, color:P.green});
        T(c, "↻", c2x+cw-12, cy0+14, {size:12, color:P.grey});
      }
      if (seq >= 0.62 && seq < 0.95){ var al = Math.min(1, (seq-0.62)*12)*Math.min(1, (0.95-seq)*12); g.save(); g.globalAlpha = al; D.label(c, m.yr+" : "+m.who+" découvre le "+m.nom+" !", W/2, py+phh-14, {size:ph1 ? 10.5 : 12.5, color:P.green, fill:"rgba(236,248,241,.96)"}); g.restore(); }
      /* graphe densité / masse */
      var up = m.up, dn = m.dn;
      gc.clear(); var ax = D.axes(gc, {x0:0, x1:130, y0:0, y1:9, xl:"masse atomique (u)", yl:"densité (g/cm³)", stepX:20, stepY:2, l:46}); st.ax = ax;
      D.line(gc, ax.X(up[1]), ax.Y(up[2]), ax.X(dn[1]), ax.Y(dn[2]), P.grey, 2, [6,4]);
      [up, dn].forEach(function(e){ D.dot(gc, ax.X(e[1]), ax.Y(e[2]), 6, P.acc); T(gc, e[0], ax.X(e[1]), ax.Y(e[2])-14, {size:13, color:P.acc}); });
      var inM = Math.max(up[1], Math.min(dn[1], M)), rho = up[2]+(inM-up[1])/(dn[1]-up[1])*(dn[2]-up[2]);
      D.dot(gc, ax.X(m.pm), ax.Y(m.pd), 5, P.amber); T(gc, "Mendeleïev", ax.X(m.pm)-8, ax.Y(m.pd)-12, {size:11, color:P.amber, align:"right"});
      D.dot(gc, ax.X(inM), ax.Y(rho), 7, P.red); T(gc, "?", ax.X(inM), ax.Y(rho)+17, {size:14, color:P.red});
      if (rev){ D.dot(gc, ax.X(m.real[1]), ax.Y(m.real[2]), 7, P.green); T(gc, m.real[0], ax.X(m.real[1])+14, ax.Y(m.real[2])+4, {size:13, color:P.green, align:"left"}); }
      T(gc, "↔ glisse pour choisir la masse", ax.R-6, ax.B-12, {size:11, color:P.grey, align:"right", weight:600});
      ro.set(0, F(M,0)+" u"); ro.set(1, F(rho,2)+" g/cm³"); ro.set(2, m.grp+" : "+up[3]+" et "+dn[3]+" → "+m.ox); ro.set(3, rev ? F(m.real[2],2)+" g/cm³ ("+m.real[0]+")" : "cachée");
      var out = M < up[1] || M > dn[1];
      nt.set((out ? "La masse supposée est en dehors de l'intervalle des voisins ("+up[0]+" : "+F(up[1],1)+" u ; "+dn[0]+" : "+F(dn[1],1)+" u) : la valeur est limitée aux voisins. " : "")+(rev ? "<b>"+m.real[0]+"</b> : masse "+F(m.real[1],2)+" u, densité "+F(m.real[2],2)+" g/cm³ ; prédiction de Mendeleïev : ≈ "+m.pm+" u et ≈ "+F(m.pd,1)+" g/cm³. Ton interpolation à "+F(M,0)+" u donne "+F(rho,2)+" g/cm³ (écart "+F((rho-m.real[2])/m.real[2]*100,0)+" %). L'oxyde "+m.real[3]+" suit bien la formule prévue."+(cs.value === "ga" ? " Anecdote : Lecoq de Boisbaudran mesura d'abord 4,7 g/cm³ ; Mendeleïev lui écrivit que son métal devait être impur. Après purification : 5,9 g/cm³." : "") : "Les voisins verticaux ont des propriétés semblables : sois prudent, estime la masse au milieu des deux voisins (≈ "+F((up[1]+dn[1])/2,0)+" u) puis révèle l'élément."), "");
    });
  }
});


/* ---------- 4 · Élément mystère ---------- */
/* ---------- petite 3D faite main sur canevas 2D (refonte décembre 2026, même outil que le cours de Seconde) ---------- */
function rnd3(seed){ var s = seed || 1; return function(){ s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }
function adaptH(c, f){ Object.defineProperty(c, "ratio", {configurable:true, get:function(){ var w = Math.max(260, c.cv.parentNode ? c.cv.parentNode.clientWidth : 600); return f(w) / w; }}); c.resize(); }
function ease(t){ t = t < 0 ? 0 : t > 1 ? 1 : t; return t * t * (3 - 2 * t); }
var V3 = (function(){
  function rot(p, a, b){ var ca = Math.cos(a), sa = Math.sin(a), x = p[0] * ca + p[2] * sa, z = -p[0] * sa + p[2] * ca, y = p[1], cb = Math.cos(b), sb = Math.sin(b); return [x, y * cb - z * sb, y * sb + z * cb]; }
  function proj(p, v, sc, cx, cy){ var r = rot(p, v.a, v.b), s = 1 / (1 - r[2] * (v.k == null ? 0.05 : v.k)); return {x:cx + r[0] * sc * s, y:cy - r[1] * sc * s, z:r[2], s:s}; }
  function hex(h){ var n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
  function shade(h, f){ var c = hex(h); function q(v){ v = f < 0 ? v * (1 + f) : v + (255 - v) * f; return Math.max(0, Math.min(255, Math.round(v))); } return "rgb(" + q(c[0]) + "," + q(c[1]) + "," + q(c[2]) + ")"; }
  function rgba(h, a){ var c = hex(h); return "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a + ")"; }
  /* sphère en volume : dégradé, bord sombre, reflet */
  function ball(ctx, x, y, r, col, alpha){
    if (!(r > 0.3)) return;
    ctx.save(); if (alpha != null) ctx.globalAlpha = alpha;
    var g = ctx.createRadialGradient(x - r * .38, y - r * .42, r * .06, x, y, r * 1.04);
    g.addColorStop(0, shade(col, .72)); g.addColorStop(.42, col); g.addColorStop(1, shade(col, -.5));
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.beginPath(); ctx.ellipse(x - r * .36, y - r * .44, r * .2, r * .13, -0.6, 0, 6.2832); ctx.fill();
    ctx.restore();
  }
  /* liaison : petit cylindre (trait sombre + trait clair) */
  function bond(ctx, a, b, w, col){
    ctx.save(); ctx.lineCap = "round";
    ctx.strokeStyle = col || "#7d8a9c"; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,.45)"; ctx.lineWidth = Math.max(1, w * .35); ctx.beginPath(); ctx.moveTo(a.x - w * .15, a.y - w * .15); ctx.lineTo(b.x - w * .15, b.y - w * .15); ctx.stroke();
    ctx.restore();
  }
  function shadow(ctx, x, y, rx, ry, a){
    ctx.save(); ctx.translate(x, y); ctx.scale(1, ry / rx);
    var g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx); g.addColorStop(0, "rgba(15,27,45," + (a == null ? .28 : a) + ")"); g.addColorStop(1, "rgba(15,27,45,0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rx, 0, 6.2832); ctx.fill(); ctx.restore();
  }
  /* rotation de la vue à la souris : à appeler depuis c.pointer */
  function orbit(v, type, p){
    if (type === "down"){ v.lx = p.x; v.ly = p.y; }
    else if (type === "drag" && v.lx != null){ v.a += (p.x - v.lx) * .012; v.b = Math.max(v.bmin == null ? -1.2 : v.bmin, Math.min(v.bmax == null ? 1.2 : v.bmax, v.b + (p.y - v.ly) * .01)); v.lx = p.x; v.ly = p.y; v.user = 3; }
    else if (type === "up") v.lx = null;
  }
  var s3 = 1 / Math.sqrt(3);
  var TET = [[s3, s3, s3], [s3, -s3, -s3], [-s3, s3, -s3], [-s3, -s3, s3]];
  var TRI = [[0, 0, 1], [Math.sin(2.0944), 0, Math.cos(2.0944)], [Math.sin(4.1888), 0, Math.cos(4.1888)]];
  var PYR = [[0, -.33, .94], [.816, -.33, -.47], [-.816, -.33, -.47]];
  /* couleurs (proches des conventions CPK) et rayons d'affichage (Å, échelle du modèle) */
  var COL = {H:"#eef2f6", C:"#4a5568", N:"#3358cc", O:"#d6392f", S:"#e2b11a", P:"#e8862a", Cl:"#38a852", F:"#8fd16a", Br:"#9a2a1c",
    Na:"#8a4fd0", K:"#a061e0", Li:"#c08cf0", Ag:"#b9c0cb", Mg:"#5f9e3a", Ca:"#4f86b0", Zn:"#7d84b8", Ba:"#2fb8a8", Cu:"#c87a35", Fe:"#d0662f", Al:"#a3adbd", Pb:"#5d6270", NH4:"#3358cc"};
  var RION = {Na:.9, K:1.08, Li:.72, Ag:.98, H:.38, Mg:.74, Ca:.92, Zn:.74, Ba:1.1, Cu:.74, Fe:.72, Al:.64, Pb:1.02, Cl:1.15, O:.95, S:1.15, F:.9, Br:1.22};
  var RAT = {H:.3, C:.5, N:.52, O:.56, S:.6, P:.62, Cl:.66};
  function hAt(o, L){ var n = Math.sqrt(o[0] * o[0] + o[1] * o[1] + o[2] * o[2]), u = [o[0] / n, o[1] / n, o[2] / n], rf = Math.abs(u[1]) > .9 ? [1, 0, 0] : [0, 1, 0], dd = rf[0] * u[0] + rf[1] * u[1] + rf[2] * u[2], v = [rf[0] - dd * u[0], rf[1] - dd * u[1], rf[2] - dd * u[2]], m = Math.sqrt(v[0] * v[0] + v[1] * v[1] + v[2] * v[2]); v = [v[0] / m, v[1] / m, v[2] / m]; /* angle X–O–H = 105° */ var ca = .2588, sa = .9659; return [o[0] + (ca * u[0] + sa * v[0]) * L, o[1] + (ca * u[1] + sa * v[1]) * L, o[2] + (ca * u[2] + sa * v[2]) * L]; }
  function grp(center, dirs, out, d, hOn, dbl){
    var atoms = [{p:[0, 0, 0], el:center}], bonds = [];
    dirs.forEach(function(u, i){ atoms.push({p:[u[0] * d, u[1] * d, u[2] * d], el:out}); bonds.push([0, i + 1, (dbl || []).indexOf(i) >= 0 ? 2 : 1]); });
    (hOn || []).forEach(function(i){ atoms.push({p:hAt(atoms[i + 1].p, .95), el:"H"}); bonds.push([i + 1, atoms.length - 1]); });
    return {atoms:atoms, bonds:bonds};
  }
  /* un ion (entrée de C4.CAT ou C4.AN) → atomes et liaisons autour de son centre */
  function ion(it){
    var s = it.s, g;
    if (s === "SO4") g = grp("S", TET, "O", 1.3, null, [2, 3]);
    else if (s === "PO4") g = grp("P", TET, "O", 1.32, null, [3]);
    else if (s === "SO3") g = grp("S", PYR, "O", 1.3, null, [0]);
    else if (s === "NO3") g = grp("N", TRI, "O", 1.18, null, [0]);
    else if (s === "CO3") g = grp("C", TRI, "O", 1.2, null, [0]);
    else if (s === "HCO3") g = grp("C", TRI, "O", 1.2, [1], [0]);
    else if (s === "NH4") g = grp("N", TET, "H", .95);
    else if (s === "OH") g = {atoms:[{p:[0, 0, 0], el:"O"}, {p:[.55, .7, 0], el:"H"}], bonds:[[0, 1]]};
    else if (s === "S2") g = {atoms:[{p:[-.95, 0, 0], el:"S"}, {p:[.95, 0, 0], el:"S"}], bonds:[[0, 1]]};
    else if (s === "ClO") g = {atoms:[{p:[-.55, 0, 0], el:"Cl"}, {p:[.95, .2, 0], el:"O"}], bonds:[[0, 1]]};
    else if (it.mol) g = {atoms:it.mol.atoms.map(function(a){ return {p:a.p, el:a.el}; }), bonds:it.mol.bonds};
    else g = {atoms:[{p:[0, 0, 0], el:s, ion:true}], bonds:[]};
    var R = 0;
    g.atoms.forEach(function(a){ a.r = a.ion ? (RION[a.el] || .8) : (RAT[a.el] || .45); a.col = COL[a.el] || "#8a95a3"; R = Math.max(R, Math.sqrt(a.p[0] * a.p[0] + a.p[1] * a.p[1] + a.p[2] * a.p[2]) + a.r); });
    g.R = R; g.poly = g.atoms.length > 1; return g;
  }
  /* positions d'équilibre d'un petit amas d'ions : attraction / répulsion de Coulomb + contact dur */
  function relax(list, seed){
    var n = list.length, P = [], V = [], rnd = rnd3(seed || 11), i, j, it;
    if (n === 1) return [[0, 0, 0]];
    for (i = 0; i < n; i++){ P.push([(rnd() - .5) * 4, (rnd() - .5) * 4, (rnd() - .5) * 4]); V.push([0, 0, 0]); }
    for (it = 0; it < 700; it++){
      var F = P.map(function(p){ return [-.04 * p[0], -.04 * p[1], -.04 * p[2]]; });
      for (i = 0; i < n; i++) for (j = i + 1; j < n; j++){
        var d = [P[j][0] - P[i][0], P[j][1] - P[i][1], P[j][2] - P[i][2]], r = Math.sqrt(d[0] * d[0] + d[1] * d[1] + d[2] * d[2]) || .01;
        var r0 = list[i].R + list[j].R + .02, f = 3 * list[i].q * list[j].q / (r * r) + (r < r0 ? 40 * (r0 - r) : 0);
        for (var a = 0; a < 3; a++){ var u = d[a] / r * f; F[i][a] -= u; F[j][a] += u; }
      }
      for (i = 0; i < n; i++) for (var b = 0; b < 3; b++){ V[i][b] = (V[i][b] + F[i][b] * .02) * .86; P[i][b] += Math.max(-.2, Math.min(.2, V[i][b])); }
    }
    var cg = [0, 0, 0]; P.forEach(function(p){ cg[0] += p[0] / n; cg[1] += p[1] / n; cg[2] += p[2] / n; });
    return P.map(function(p){ return [p[0] - cg[0], p[1] - cg[1], p[2] - cg[2]]; });
  }
  /* rotation fixe (orientation propre de chaque ion polyatomique) */
  function spin(p, a, b){ return rot(p, a, b); }
  /* garde-fou : un rayon négatif (taille transitoire) ne doit jamais lever d'erreur */
  function safe(ctx){ if (ctx.__safeR) return ctx; ctx.__safeR = true;
    var a = ctx.arc, e = ctx.ellipse, t = ctx.arcTo;
    ctx.arc = function(x, y, r, s, f, ccw){ return a.call(ctx, x, y, Math.max(0, r || 0), s, f, ccw); };
    if (e) ctx.ellipse = function(x, y, rx, ry, rot, s, f, ccw){ return e.call(ctx, x, y, Math.max(0, rx || 0), Math.max(0, ry || 0), rot, s, f, ccw); };
    if (t) ctx.arcTo = function(x1, y1, x2, y2, r){ return t.call(ctx, x1, y1, x2, y2, Math.max(0, r || 0)); };
    return ctx; }
  return {safe:safe, hAt:hAt, rot:rot, proj:proj, shade:shade, rgba:rgba, ball:ball, bond:bond, shadow:shadow, orbit:orbit, ion:ion, relax:relax, spin:spin, COL:COL, RAT:RAT, RION:RION, TET:TET, TRI:TRI, PYR:PYR};
})();
function C4rr(ctx, x, y, w, h, r){ ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(x, y, w, h, r); else ctx.rect(x, y, w, h); }
var MYS = [
  {z:17, d:"gaz jaune-vert dans un flacon", pic:"gaz", cl:[["etat", "g"], ["type", "Non-métal"], ["val", 7], ["per", 3]]},
  {z:26, d:"clou gris attiré par un aimant", pic:"clou", cl:[["aimant", 1], ["etat", "s"], ["per", 4], ["masse", 56]]},
  {z:10, d:"tube lumineux rouge-orangé", pic:"tube", cl:[["etat", "g"], ["fam", "nob"], ["val", 8], ["per", 2]]},
  {z:13, d:"feuille gris argenté très légère", pic:"feuille", cl:[["etat", "s"], ["type", "Métal"], ["val", 3], ["per", 3]]},
  {z:35, d:"liquide rouge-brun dans une ampoule", pic:"ampoule", cl:[["type", "Non-métal"], ["etat", "l"]]},
  {z:20, d:"granulés gris qui réagissent avec l'eau", pic:"granules", cl:[["etat", "s"], ["type", "Métal"], ["fam", "ate"], ["per", 4]]},
  {z:14, d:"disque gris bleuté brillant et cassant", pic:"wafer", cl:[["etat", "s"], ["type", "Métalloïde"], ["val", 4], ["per", 3]]},
  {z:11, d:"métal mou conservé dans l'huile", pic:"huile", cl:[["etat", "s"], ["fam", "alc"], ["val", 1], ["per", 3]]}
];
function lt(h, f){ var n = parseInt(h.slice(1), 16), r = [n >> 16, (n >> 8) & 255, n & 255].map(function(v){ return Math.round(v + (255 - v) * f); }); return "#" + r.map(function(v){ return ("0" + v.toString(16)).slice(-2); }).join(""); }
function clueOk(cl, z){ var e = E[z], v = cl[1];
  switch (cl[0]){ case "etat": return e[5] === v; case "type": return metalType(z) === v; case "fam": return e[6] === v; case "val": return valence(z) === v; case "per": return e[7] === v; case "masse": return Math.abs(e[2] - v) < .6; case "aimant": return z === 26 || z === 27 || z === 28; }
  return true; }
function clueTxt(cl){ var v = cl[1];
  switch (cl[0]){ case "etat": return {g:"Gaz à 20 °C", l:"Liquide à 20 °C", s:"Solide à 20 °C"}[v]; case "type": return v === "Métal" ? "C'est un métal" : v === "Métalloïde" ? "C'est un métalloïde" : "C'est un non-métal"; case "fam": return "Famille : " + CAT[v][0].toLowerCase(); case "val": return v + (v > 1 ? " électrons de valence" : " électron de valence"); case "per": return v + (v === 1 ? "re" : "e") + " période"; case "masse": return "Masse atomique ≈ " + v + " u"; case "aimant": return "Attiré par un aimant"; }
  return ""; }
SFA.sim({
  id:"c3-c04-mystere", ch:"c04", tag:"Enquête",
  titre:"Élément mystère : trouve-le avec le moins d'indices",
  resume:"Un échantillon inconnu sur la paillasse : allume les indices un par un et regarde le tableau périodique en 3D s'éteindre jusqu'au seul élément possible.",
  but:"Choisis un échantillon. Allume les indices (curseur ou clic sur un indice) : les éléments qui ne les respectent pas s'éteignent en gris, les candidats restent en couleur, et la réponse finale passe en vert. Clique sur une case pour examiner un élément et voir quels indices il respecte. Fais glisser le tableau vers le haut ou le bas pour le faire basculer.",
  aRetenir:"La position dans le tableau résume les propriétés : la colonne (groupe) donne la famille et le nombre d'électrons de valence, la ligne (période) donne le nombre de couches occupées. On identifie un élément en croisant des indices physiques (état, aspect) et sa position.",
  piege:"Un seul indice ne suffit presque jamais : « solide à 20 °C » convient à 26 des 36 premiers éléments. Certains indices n'apportent rien de nouveau (tous les gaz de ce tableau sont des non-métaux). À l'inverse, un indice rare peut suffire : le brome est le seul liquide parmi les 36 premiers éléments.",
  build:function(k, S){
    var c = k.canvas(470); V3.safe(c.ctx);
    adaptH(c, function(w){ return w < 460 ? 360 : 392; });
    var sm = k.select("Échantillon mystère", MYS.map(function(m, i){ return [i, (i + 1) + " · " + m.d]; }), 0, function(){ pick(+sm.value, true); });
    var ns = k.slider("Indices allumés", 0, 4, 1, 1, "", function(v){ stopAuto(); st.on = st.on.map(function(x, i){ return i < v; }); });
    var autoT = k.toggle("Démonstration automatique", true, function(v){ st.auto = v; st.tt = 0; });
    var ro = k.readouts(["Indices allumés", "Candidats restants", "Élément examiné"]);
    var nt = k.note("", "");
    var st = {m:0, on:[], h:{}, auto:true, tt:0, t:0, v:{a:0, b:.75, k:0, bmin:.25, bmax:1.3, user:0}, sel:0, chips:[], tiles:[], down:null, flash:0, flashN:0};
    for (var z0 = 1; z0 <= 36; z0++) st.h[z0] = 4;
    function stopAuto(){ if (st.auto){ st.auto = false; autoT.set(false); } }
    function pick(i, user){ st.m = i; sm.set(i); var n = MYS[i].cl.length; st.on = MYS[i].cl.map(function(x, j){ return j < (user ? 1 : 0); }); ns.el.max = n; ns.set(user ? 1 : 0); st.sel = 0; st.tt = 0; if (user) stopAuto(); }
    function cands(){ var M = MYS[st.m], out = []; for (var z = 1; z <= 36; z++){ var ok = true; M.cl.forEach(function(cl, j){ if (st.on[j] && !clueOk(cl, z)) ok = false; }); if (ok) out.push(z); } return out; }
    function lay(){ var W = c.W, H = c.H, mob = W < 460, topH = mob ? 124 : 112, bot = H - 52, tw = (W - (mob ? 6 : 14)) / 18, th = Math.min(tw * (mob ? 2 : 1.65), (bot - topH - 22) / 4); return {W:W, H:H, mob:mob, topH:topH, bot:bot, tw:tw, th:th, x0:mob ? 3 : 7, y0:topH + 14 + (bot - topH - 22 - 4 * th) / 2, picW:mob ? 92 : 120}; }
    c.pointer(function(type, p){
      var L = lay();
      if (type === "move"){ var onChip = st.chips.some(function(r){ return p.x > r.x && p.x < r.x + r.w && p.y > r.y && p.y < r.y + r.h; }); c.cv.style.cursor = onChip || hitTile(p) ? "pointer" : (p.y > L.topH ? "grab" : "default"); return; }
      if (type === "down"){ st.down = {x:p.x, y:p.y, moved:false}; if (p.y > L.topH) V3.orbit(st.v, type, p); return; }
      if (type === "drag"){ if (st.down && Math.hypot(p.x - st.down.x, p.y - st.down.y) > 5) st.down.moved = true; V3.orbit(st.v, type, p); st.v.a = 0; return; }
      if (type === "up"){
        if (st.down && !st.down.moved){
          for (var i = 0; i < st.chips.length; i++){ var r = st.chips[i]; if (p.x > r.x && p.x < r.x + r.w && p.y > r.y && p.y < r.y + r.h){ stopAuto(); st.on[i] = !st.on[i]; ns.set(st.on.filter(Boolean).length); k.redraw(); st.down = null; return; } }
          var z = hitTile(p); if (z){ stopAuto(); st.sel = st.sel === z ? 0 : z; k.redraw(); }
        }
        st.down = null; V3.orbit(st.v, type, p);
      }
    });
    function hitTile(p){ for (var i = st.tiles.length - 1; i >= 0; i--){ var t = st.tiles[i], q = t.poly, inside = false; for (var a = 0, b = q.length - 1; a < q.length; b = a++){ if (((q[a].y > p.y) !== (q[b].y > p.y)) && (p.x < (q[b].x - q[a].x) * (p.y - q[a].y) / (q[b].y - q[a].y) + q[a].x)) inside = !inside; } if (inside) return t.z; } return 0; }
    pick(0, false);
    var lp = k.loop(function(dt){
      st.t += dt; if (st.v.user > 0) st.v.user -= dt; else if (st.v.lx == null) st.v.b = .75 + .25 * Math.sin(st.t * .5);
      var cs = cands();
      if (cs.length !== st.lastN){ if (st.lastN != null) { st.flash = 1.8; st.flashN = cs.length; } st.lastN = cs.length; }
      if (st.flash > 0) st.flash -= dt;
      for (var z = 1; z <= 36; z++){ var tg = cs.indexOf(z) >= 0 ? (cs.length === 1 ? 7 : 4) : 1.5; if (z === st.sel) tg += 3; st.h[z] += (tg - st.h[z]) * Math.min(1, dt * 5); }
      if (st.auto){ st.tt += dt; var M = MYS[st.m], n = st.on.filter(Boolean).length;
        if (n < M.cl.length && st.tt > 2.2){ st.tt = 0; st.on[n] = true; ns.set(n + 1); }
        else if (n >= M.cl.length && st.tt > 3.6){ pick((st.m + 1) % MYS.length, false); } }
      k.redraw();
    });
    function pic(ctx, kind, x, y, w, h){
      var cx = x + w / 2, by = y + h - 6, t = st.t;
      V3.shadow(ctx, cx, by, w * .45, 6, .3);
      ctx.save();
      if (kind === "gaz" || kind === "ampoule"){
        var R = Math.min(w, h) * .3, fy = by - R - 2;
        ctx.beginPath(); ctx.arc(cx, fy, R, 0, 6.2832); ctx.fillStyle = "rgba(230,240,248,.5)"; ctx.fill();
        ctx.save(); ctx.beginPath(); ctx.arc(cx, fy, Math.max(0, R - 1), 0, 6.2832); ctx.clip();
        if (kind === "gaz"){ for (var i = 0; i < 6; i++){ var gx = cx + Math.sin(t * .8 + i * 1.7) * R * .45, gy = fy + Math.cos(t * .6 + i * 2.3) * R * .4; D.glow({ctx:ctx}, gx, gy, R * .8, "#c8d63a", .45); } }
        else { ctx.fillStyle = "rgba(160,60,30,.35)"; ctx.fillRect(cx - R, fy - R, 2 * R, R); var gl = ctx.createLinearGradient(0, fy, 0, fy + R); gl.addColorStop(0, "#9a2a1c"); gl.addColorStop(1, "#5e160e"); ctx.fillStyle = gl; ctx.fillRect(cx - R, fy + R * .15, 2 * R, R); }
        ctx.restore();
        ctx.fillStyle = "rgba(230,240,248,.6)"; ctx.fillRect(cx - R * .28, fy - R * 1.9, R * .56, R * 1.05);
        ctx.strokeStyle = "rgba(70,86,108,.9)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, fy, R, -Math.PI / 2 + .28, -Math.PI / 2 - .28 + 6.2832); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(cx - R * .28, fy - R * .96); ctx.lineTo(cx - R * .28, fy - R * 1.9); ctx.moveTo(cx + R * .28, fy - R * .96); ctx.lineTo(cx + R * .28, fy - R * 1.9); ctx.stroke();
        if (kind === "gaz"){ ctx.fillStyle = "#c9a06a"; ctx.fillRect(cx - R * .34, fy - R * 2.15, R * .68, R * .32); } else { ctx.beginPath(); ctx.moveTo(cx - R * .28, fy - R * 1.9); ctx.quadraticCurveTo(cx, fy - R * 2.5, cx + R * .28, fy - R * 1.9); ctx.stroke(); }
        ctx.strokeStyle = "rgba(255,255,255,.8)"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(cx, fy, R * .75, 3.5, 4.3); ctx.stroke();
      } else if (kind === "clou"){
        var wig = Math.sin(t * 3) * 2;
        ctx.save(); ctx.translate(cx - w * .15, by - h * .3 + wig); ctx.rotate(-.5);
        var gn = ctx.createLinearGradient(0, -4, 0, 4); gn.addColorStop(0, "#e2e6ec"); gn.addColorStop(.5, "#8c96a4"); gn.addColorStop(1, "#4b5563"); ctx.fillStyle = gn; ctx.fillRect(-w * .3, -3, w * .5, 6); ctx.beginPath(); ctx.moveTo(w * .2, -3); ctx.lineTo(w * .3, 0); ctx.lineTo(w * .2, 3); ctx.fill(); ctx.fillRect(-w * .32, -7, 5, 14); ctx.restore();
        ctx.lineCap = "butt"; ctx.lineWidth = w * .12; ctx.strokeStyle = "#c0321d"; ctx.beginPath(); ctx.arc(cx + w * .18, y + h * .35, w * .17, Math.PI * .5, Math.PI * 1.5, true); ctx.stroke();
        ctx.strokeStyle = "#d9dee5"; ctx.beginPath(); ctx.moveTo(cx + w * .18, y + h * .35 - w * .17); ctx.lineTo(cx + w * .02, y + h * .35 - w * .17); ctx.moveTo(cx + w * .18, y + h * .35 + w * .17); ctx.lineTo(cx + w * .02, y + h * .35 + w * .17); ctx.stroke();
      } else if (kind === "tube"){
        var fl = .75 + .25 * Math.sin(t * 9) * Math.sin(t * 3.1);
        ctx.lineCap = "round"; ctx.lineWidth = 9; ctx.strokeStyle = "rgba(255,90,40," + (.3 * fl) + ")"; ctx.beginPath(); ctx.moveTo(x + 10, by - 20); ctx.bezierCurveTo(x + 10, y + 10, x + w - 10, y + 10, x + w - 10, by - 20); ctx.stroke();
        D.glow({ctx:ctx}, cx, y + h * .4, w * .55, "#ff5a28", .35 * fl);
        ctx.lineWidth = 4; ctx.strokeStyle = "rgb(255," + Math.round(120 + 60 * fl) + ",80)"; ctx.stroke();
        ctx.fillStyle = "#3b4656"; ctx.fillRect(x + 4, by - 22, 12, 16); ctx.fillRect(x + w - 16, by - 22, 12, 16);
      } else if (kind === "feuille"){
        var gf = ctx.createLinearGradient(x, y, x + w, y + h); gf.addColorStop(0, "#f4f6f9"); gf.addColorStop(.3, "#aab3c0"); gf.addColorStop(.55, "#eef1f5"); gf.addColorStop(.8, "#9aa4b2"); gf.addColorStop(1, "#dfe4ea");
        ctx.fillStyle = gf; ctx.beginPath(); ctx.moveTo(x + 8, by - 14); ctx.lineTo(x + w * .3, y + h * .35); ctx.lineTo(x + w * .55, y + h * .42); ctx.lineTo(x + w - 6, y + h * .28); ctx.lineTo(x + w - 10, by - 8); ctx.lineTo(x + w * .4, by - 4); ctx.closePath(); ctx.fill(); ctx.strokeStyle = "rgba(70,86,108,.4)"; ctx.lineWidth = 1; ctx.stroke();
        ctx.strokeStyle = "rgba(255,255,255,.8)"; ctx.beginPath(); ctx.moveTo(x + w * .3, y + h * .35); ctx.lineTo(x + w * .42, by - 6); ctx.moveTo(x + w * .55, y + h * .42); ctx.lineTo(x + w * .62, by - 6); ctx.stroke();
      } else if (kind === "granules" || kind === "huile"){
        if (kind === "huile"){ var jw = w * .7, jx = cx - jw / 2, jy = y + h * .25; ctx.fillStyle = "rgba(225,200,90,.35)"; ctx.fillRect(jx, jy + h * .2, jw, by - jy - h * .2); ctx.strokeStyle = "rgba(70,86,108,.9)"; ctx.lineWidth = 2; ctx.strokeRect(jx, jy, jw, by - jy); ctx.fillStyle = "#5d6a7c"; ctx.fillRect(jx - 3, jy - 8, jw + 6, 9); }
        var r = rnd3(kind === "huile" ? 4 : 9), n = kind === "huile" ? 3 : 9;
        for (var j = 0; j < n; j++){ var gx2 = cx + (r() - .5) * w * .5, gy2 = by - 10 - r() * h * (kind === "huile" ? .25 : .2); if (kind === "huile"){ ctx.fillStyle = "#c9ccd2"; ctx.fillRect(gx2 - 9, gy2 - 6, 18, 12); ctx.fillStyle = "#f6f7f9"; ctx.fillRect(gx2 - 9, gy2 - 6, 7, 12); } else V3.ball(ctx, gx2, gy2, 6 + r() * 3, "#a9b1bb"); }
      } else if (kind === "wafer"){
        var R2 = Math.min(w, h) * .38, wy = by - R2 * .45;
        var gw = ctx.createLinearGradient(cx - R2, wy - R2 * .4, cx + R2, wy + R2 * .4); gw.addColorStop(0, "#5f6f8f"); gw.addColorStop(.3, "#9fb2d6"); gw.addColorStop(.5, "#c7a7d8"); gw.addColorStop(.7, "#8fb7c9"); gw.addColorStop(1, "#4d5b78");
        ctx.fillStyle = "#3b4656"; ctx.beginPath(); ctx.ellipse(cx, wy + 3, R2, R2 * .4, 0, 0, 6.2832); ctx.fill(); ctx.fillStyle = gw; ctx.beginPath(); ctx.ellipse(cx, wy, R2, R2 * .4, 0, 0, 6.2832); ctx.fill();
        ctx.fillStyle = "rgba(255,255,255," + (.25 + .2 * Math.sin(t * 2)) + ")"; ctx.beginPath(); ctx.ellipse(cx - R2 * .3, wy - R2 * .1, R2 * .3, R2 * .08, -.2, 0, 6.2832); ctx.fill();
      }
      ctx.restore();
    }
    k.draw(function(){
      var L = lay(), ctx = c.ctx, W = L.W, H = L.H, M = MYS[st.m], cs = cands(), nOn = st.on.filter(Boolean).length;
      c.clear();
      var g = ctx.createLinearGradient(0, 0, 0, L.topH); g.addColorStop(0, "#f4f7fb"); g.addColorStop(1, "#dfe6ef"); ctx.fillStyle = g; ctx.fillRect(0, 0, W, L.topH);
      /* paillasse : plan de travail sous l'échantillon et sous le tableau */
      var gw = ctx.createLinearGradient(0, L.topH - 10, 0, H); gw.addColorStop(0, "#d9d3c7"); gw.addColorStop(1, "#c7bfb0"); ctx.fillStyle = gw; ctx.fillRect(0, L.topH - 10, W, H - L.topH + 10);
      ctx.fillStyle = "rgba(255,255,255,.45)"; ctx.fillRect(0, L.topH - 10, W, 1.5); ctx.fillStyle = "rgba(60,50,35,.12)"; ctx.fillRect(0, L.topH - 8, W, 3);
      pic(ctx, M.pic, 6, L.mob ? 4 : 16, L.picW, L.topH - (L.mob ? 8 : 20));
      T(c, "échantillon " + (st.m + 1), L.picW / 2 + 6, L.topH + 4, {size:12, color:"#4a4034"});
      /* indices : 2 × 2 sur ordinateur, en colonne sur téléphone */
      st.chips = []; var cx0 = L.picW + 16, cols = L.mob ? 1 : 2, chH = L.mob ? 26 : 30, gapC = 6, cw = (W - cx0 - 8 - (cols - 1) * gapC) / cols;
      var acc = []; for (var z = 1; z <= 36; z++) acc.push(z);
      M.cl.forEach(function(cl, j){
        var x = cx0 + (j % cols) * (cw + gapC), y = 8 + Math.floor(j / cols) * (chH + 6), on = st.on[j]; if (on) acc = acc.filter(function(z2){ return clueOk(cl, z2); });
        st.chips.push({x:x, y:y, w:cw, h:chH});
        ctx.save(); ctx.fillStyle = on ? "#1e3f8f" : "rgba(255,255,255,.95)"; C4rr(ctx, x, y, cw, chH, chH / 2); ctx.fill(); ctx.strokeStyle = on ? "#1e3f8f" : "#c3cdd9"; ctx.lineWidth = 1.2; ctx.stroke(); ctx.restore();
        V3.ball(ctx, x + chH / 2, y + chH / 2, 6.5, on ? "#f4c542" : "#c9d1db");
        var ctxt = clueTxt(cl), cmax = cw - chH - (on ? 40 : 10); ctx.save(); ctx.font = "700 12px Mulish, system-ui, sans-serif"; var ctw = ctx.measureText(ctxt).width; ctx.restore();
        if (ctw > cmax) ctxt = ctxt.replace("Masse atomique", "Masse at.").replace("électrons de valence", "é. de valence");
        T(c, ctxt, x + chH, y + chH / 2 + .5, {size:12, color:on ? "#fff" : "#5f6b7a", align:"left"});
        if (on) T(c, "→\u00a0" + acc.length, x + cw - 10, y + chH / 2 + .5, {size:12.5, color:"#ffd27a", align:"right"});
      });
      /* tableau périodique en relief, une seule projection pour toute la grille (vue presque de face) */
      var tw = L.tw, th = L.th, tilt = .6 + .9 * (st.v.b - .25), cs1 = cs.length === 1; st.tiles = [];
      for (var row = 1; row <= 4; row++) for (var z3 = 1; z3 <= 36; z3++){ var e = E[z3]; if (e[7] !== row) continue;
        var isC = cs.indexOf(z3) >= 0, ans = isC && cs1, selz = z3 === st.sel, hp = st.h[z3], fh = hp * tilt;
        var x = L.x0 + (e[8] - 1) * tw + (L.mob ? .5 : 1), yb = L.y0 + (row - 1) * th + th - 2, w = tw - (L.mob ? 1 : 2), hh = th - 4 - 3, yt = yb - hh - hp;
        var col = ans ? "#24775a" : isC ? lt(CAT[e[6]][1], .15) : "#d3d8df";
        ctx.fillStyle = "rgba(40,30,20,.18)"; ctx.fillRect(x + 1, yb - 1, w, 3);
        ctx.fillStyle = V3.shade(col, -.3); ctx.fillRect(x, yb - fh, w, fh + .5);
        var gt = ctx.createLinearGradient(0, yt, 0, yt + hh); gt.addColorStop(0, V3.shade(col, .25)); gt.addColorStop(1, col); ctx.fillStyle = gt; C4rr(ctx, x, yt, w, hh, 3); ctx.fill();
        ctx.strokeStyle = selz ? "#1e3f8f" : isC ? "#2c3a4e" : "rgba(30,40,55,.18)"; ctx.lineWidth = selz ? 2.4 : isC ? 1.6 : .8; ctx.stroke();
        var showZ = tw >= 30, fs = showZ ? Math.max(11, Math.min(15, tw * .46)) : Math.max(11, Math.min(14, tw * .62)), tcol = ans ? "#fff" : isC ? "#0f1b2d" : "#9aa3ae";
        ctx.save(); ctx.font = "800 " + fs + "px Mulish, system-ui, sans-serif"; var sw2 = ctx.measureText(e[0]).width; ctx.restore(); if (sw2 > w - 2) fs = Math.max(11, fs * (w - 2) / sw2);
        T(c, e[0], x + w / 2, yt + hh * (showZ ? .4 : .52), {size:fs, color:tcol, weight:800});
        if (showZ) T(c, String(z3), x + w / 2, yt + hh * .78, {size:11, color:ans ? "#d6f0e4" : isC ? "#3b4656" : "#a3adba", weight:700});
        st.tiles.push({z:z3, poly:[{x:x, y:yt}, {x:x + w, y:yt}, {x:x + w, y:yb}, {x:x, y:yb}]});
      }
      /* nombre de candidats, en grand, quand un indice s'allume */
      if (nOn > 0 && cs.length > 1){ var pop = st.flash > 1.5 ? 1 + (st.flash - 1.5) * .5 : 1, bxc = L.x0 + 7.5 * tw, byc = L.y0 + 1.1 * th;
        T(c, cs.length + " candidats", bxc, byc, {size:(L.mob ? 20 : 26) * pop, color:"#1e3f8f", weight:800, bg:"#ffffff"}); }
      /* bandeau du bas : candidats ou élément examiné */
      var by2 = L.bot;
      D.panel(c, 8, by2, W - 16, H - by2 - 8, {fill:"rgba(255,255,255,.94)"});
      if (st.sel){
        var es = E[st.sel], ok = M.cl.map(function(cl, j){ return st.on[j] ? (clueOk(cl, st.sel) ? "✓" : "✗") : null; }).filter(function(x){ return x; });
        T(c, es[0] + " · " + es[1] + " · Z = " + st.sel + " · période " + es[7] + " · groupe " + es[8], W / 2, by2 + 16, {size:12.5, color:"#0f1b2d"});
        T(c, CAT[es[6]][0] + " · " + STATE[es[5]][0].toLowerCase() + " à 20 °C" + (valence(st.sel) != null ? " · " + valence(st.sel) + " é. de valence" : "") + (ok.length ? " · indices : " + ok.join(" ") : ""), W / 2, by2 + 35, {size:12, color:"#5f6b7a"});
      } else if (cs.length === 1){
        T(c, "Un seul élément possible : " + E[cs[0]][1] + " (" + E[cs[0]][0] + "), Z = " + cs[0], W / 2, by2 + 25, {size:L.mob ? 13 : 15, color:"#24775a", weight:800});
      } else {
        var names = cs.map(function(z){ return E[z][0]; }), txt = cs.length > 12 ? names.slice(0, 12).join(" ") + " …" : names.join(" ");
        T(c, cs.length + " candidats" + (nOn ? "" : " (aucun indice)"), W / 2, by2 + 16, {size:12.5, color:"#1e3f8f"});
        T(c, txt, W / 2, by2 + 35, {size:12.5, color:"#2c3a4e"});
      }
      ro.set(0, nOn + " / " + M.cl.length); ro.set(1, cs.length === 1 ? E[cs[0]][1] + " (" + E[cs[0]][0] + ")" : String(cs.length)); ro.set(2, st.sel ? E[st.sel][1] + " (" + E[st.sel][0] + ")" : "clique sur une case");
      var steps = []; var acc2 = []; for (var z4 = 1; z4 <= 36; z4++) acc2.push(z4);
      M.cl.forEach(function(cl, j){ if (st.on[j]){ var before = acc2.length; acc2 = acc2.filter(function(z5){ return clueOk(cl, z5); }); steps.push("« " + clueTxt(cl) + " » : " + before + " → " + acc2.length); } });
      nt.set(steps.length ? steps.join(" ; ") + "." + (cs.length === 1 ? " Les indices se croisent sur un seul élément : <b>" + E[cs[0]][1] + "</b>." : " Allume un autre indice pour réduire la liste.") : "Aucun indice allumé : les 36 premiers éléments sont possibles.", cs.length === 1 ? "ok" : "");
    });
    lp.play();
  }
});
})();
