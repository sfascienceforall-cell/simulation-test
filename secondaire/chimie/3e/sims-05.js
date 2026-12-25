/* Chapitre 5 · Ions et molécules */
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
var SUBD = "₀₁₂₃₄₅₆₇₈₉";
function sub(n){ return String(n).split("").map(function(d){ return SUBD[+d]; }).join(""); }
function gcd(a,b){ return b?gcd(b,a%b):a; }

/* ---------- 1 · Atome → ion ---------- */
var AT = {
  li:["Li","lithium",3,1], be:["Be","béryllium",4,2], n:["N","azote",7,-3], o:["O","oxygène",8,-2], f:["F","fluor",9,-1], na:["Na","sodium",11,1], mg:["Mg","magnésium",12,2], al:["Al","aluminium",13,3], p:["P","phosphore",15,-3], s:["S","soufre",16,-2], cl:["Cl","chlore",17,-1], k:["K","potassium",19,1], ca:["Ca","calcium",20,2]
};
var GN = {2:"hélium",10:"néon",18:"argon"};
SFA.sim({
  id:"c3-c05-ion", ch:"c05", tag:"Classique",
  titre:"De l'atome à l'ion : gagner ou perdre des électrons",
  resume:"Retire ou ajoute des électrons à un atome : la charge change, les protons jamais.",
  but:"Choisis un élément puis fais varier le nombre d'électrons gagnés ou perdus (curseur, boutons − / + ou clic sur un électron pour l'arracher). Observe la couche externe, la charge et le symbole de l'ion. Trouve l'ion que l'élément forme naturellement.",
  aRetenir:"Un ion est un atome (ou un groupe d'atomes) qui a gagné ou perdu des électrons. Perte d'électrons : cation (charge +). Gain : anion (charge −). Le nombre de protons ne change pas : l'élément reste le même. Les ions courants ont une couche externe pleine (2 ou 8 électrons), comme un gaz noble.",
  piege:"Un ion Na⁺ n'a pas « gagné un proton » : il a perdu un électron. Les métaux donnent des cations, les non-métaux des anions. Les électrons ne se retirent pas au hasard : on cherche la configuration d'un gaz noble.",
  build:function(k,S){
    var c = k.canvas(400);
    var el = k.select("Élément", Object.keys(AT).map(function(i){return [i,AT[i][1]+" ("+AT[i][0]+", Z = "+AT[i][2]+")"];}), "na", function(){ gain.set(0); });
    var gain = k.slider("Électrons gagnés (+) ou perdus (−)", -3, 3, 1, 0, "");
    k.button("Ion naturel", function(){ gain.set(-AT[el.value][3]); }, true);
    var ro = k.readouts(["Protons","Électrons","Charge","Particule"]);
    var nt = k.note("","");
    var chips=[], epos=[], flash=0;
    var lp = k.loop(function(dt){ flash=Math.max(0,flash-dt); k.redraw(); });
    c.pointer(function(type,pt){ if(type!=="down") return;
      for(var i=0;i<chips.length;i++) if(CH.hit(chips[i],pt)){ gain.set(gain.value+chips[i].d); flash=.6; k.redraw(); return; }
      for(var j=epos.length-1;j>=0;j--){ if(Math.hypot(pt.x-epos[j][0],pt.y-epos[j][1])<12){ gain.set(gain.value-1); flash=.6; k.redraw(); return; } } });
    k.draw(function(){
      c.clear(); var W=c.W,H=c.H,g=c.ctx,a=AT[el.value],Z=a[2],E=Z+gain.value, cx=W/2, cy=H/2-26, R=Math.min(W,H-110)/2-6, q=Z-E, t=Date.now()/1000, small=W<420;
      CH.bg(c);
      var shells=[2,8,8,2], rem=Math.max(E,0), ring=[]; shells.forEach(function(cap){ var m=Math.min(cap,rem); ring.push(m); rem-=m; });
      var rad=[0.3,0.55,0.78,0.98].map(function(f){return R*f;});
      var outer=ring[3]>0?ring[3]:(ring[2]>0?ring[2]:(ring[1]>0?ring[1]:ring[0])), li=ring[3]>0?3:(ring[2]>0?2:(ring[1]>0?1:0));
      var full=(li===0&&outer===2)||(li===1&&outer===8)||(li===2&&outer===8);
      ring.forEach(function(m,j){ if(m>0||j===0){ g.save(); g.setLineDash([3,5]); var on=(j===li&&full&&E>0); CH.circ(c,cx,cy,rad[j],null,on?P.green:"#b8c3d3",on?2.4:1.3); g.restore(); } });
      D.glow(c,cx,cy,rad[0]*1.3,q>0?P.red:(q<0?P.acc:P.amber),.35);
      CH.ball(c,cx,cy,rad[0]*0.62,P.red,"+"+Z,{size:15});
      epos=[];
      ring.forEach(function(m,j){ for(var i=0;i<m;i++){ var ang=-1.57+i*6.2832/m+j*0.35+t*0.25*(j%2?-1:1)/(1+j), x=cx+rad[j]*Math.cos(ang), y=cy+rad[j]*Math.sin(ang); epos.push([x,y]); CH.ball(c,x,y,6,P.acc,"",{lw:1}); } });
      var sym=a[0]+(q===0?"":(Math.abs(q)>1?Math.abs(q):"")+(q>0?"+":"−")), sh=q===0?"":(Math.abs(q)>1?Math.abs(q):"")+(q>0?"+":"−");
      /* carte symbole */
      D.panel(c,8,8,small?78:92,small?58:66,{shadow:false});
      D.text(c,a[0],8+(small?32:38),8+(small?32:36),{size:small?30:36,color:P.mat,math:true});
      if(sh) D.text(c,sh,8+(small?64:76),8+14,{size:13,color:q>0?P.red:P.acc});
      D.label(c,q===0?"atome neutre":(q>0?"cation":"anion"),8+(small?39:46),(small?66:74)+10,{size:11,color:q===0?P.green:(q>0?P.red:P.acc)});
      D.legend(c,[[P.red,"proton (+)"],[P.acc,"électron (−)"]],W-8,8,{align:"right"});
      D.label(c,"charge totale : "+Z+" − "+E+" = "+(q>0?"+"+q:(q<0?"−"+Math.abs(q):"0")),W-8,60,{align:"right",size:11,color:q>0?P.red:(q<0?P.acc:P.green)});
      if(full&&GN[E]) D.label(c,"= comme le "+GN[E]+" (couche pleine)",cx,H-66,{size:12,color:P.green});
      /* boutons */
      chips=[]; var bw=Math.min(120,(W-30)/2);
      [[-1,"− 1 électron",P.red],[1,"+ 1 électron",P.acc]].forEach(function(b,i){ var x=W/2+(i?6:-bw-6); CH.rr(c,x,H-48,bw,36,"#fff",b[2],1.8,12); D.text(c,b[1],x+bw/2,H-30,{size:13,color:b[2]}); chips.push({x:x,y:H-48,w:bw,h:36,d:b[0]}); });
      ro.set(0,String(Z)); ro.set(1,String(E)); ro.set(2,q===0?"0":(q>0?"+"+q:"−"+Math.abs(q))); ro.set(3,a[0]+(sh?"<sup>"+sh+"</sup>":"")+(q===0?" (atome)":(q>0?" (cation)":" (anion)")));
      var msg;
      if(E===0) msg="Il ne reste aucun électron : c'est un noyau nu, pas un ion usuel de la chimie. Reviens à un nombre d'électrons plus raisonnable.";
      else if(full&&GN[E]) msg="Couche externe pleine : même nombre d'électrons que le <b>"+GN[E]+"</b> ("+E+" électrons). Configuration stable, c'est l'ion que "+a[1]+" forme naturellement"+(q===-a[3]?".":" (même si d'autres ions existent).");
      else msg="Couche externe : "+outer+" électron"+(outer>1?"s":"")+" (incomplète). Cet ion n'est pas courant : "+a[1]+" forme plutôt l'ion "+a[0]+"<sup>"+(Math.abs(a[3])>1?Math.abs(a[3]):"")+(a[3]>0?"+":"−")+"</sup>.";
      if(q===0) msg="Atome neutre : "+Z+" protons (charges +) et "+E+" électrons (charges −). "+(full?"":"Couche externe incomplète : l'atome peut gagner ou perdre des électrons.");
      nt.set(msg, (full&&q!==0)?"ok":"");
    });
    lp.play();
  }
});

/* ---------- 2 · Formation d'un composé ionique ---------- */
var METAL = {na:["Na","sodium","de sodium",1], li:["Li","lithium","de lithium",1], k:["K","potassium","de potassium",1], mg:["Mg","magnésium","de magnésium",2], ca:["Ca","calcium","de calcium",2], al:["Al","aluminium","d'aluminium",3]};
var NONM = {cl:["Cl","chlore","chlorure",1], f:["F","fluor","fluorure",1], o:["O","oxygène","oxyde",2], s:["S","soufre","sulfure",2]};
SFA.sim({
  id:"c3-c05-transfert", ch:"c05", tag:"Animation",
  titre:"Formation d'un composé ionique : le transfert d'électrons",
  resume:"Un métal donne ses électrons de valence à un non-métal : les ions de charges opposées s'attirent.",
  but:"Choisis un métal et un non-métal, puis fais avancer le transfert d'électrons avec le curseur (ou le bouton). Compte les atomes nécessaires pour que le composé soit neutre.",
  aRetenir:"Le métal perd ses électrons de valence (cation), le non-métal gagne les électrons qui lui manquent pour avoir 8 électrons de valence (anion). Les ions de charges opposées s'attirent et forment un cristal. La charge totale est nulle : formule = autant de charges + que de charges −.",
  piege:"Dans NaCl ou MgCl₂, il n'y a pas de molécules NaCl : la formule donne seulement le rapport entre les ions du cristal. Les électrons transférés ne disparaissent pas : leur nombre perdu égale leur nombre gagné.",
  build:function(k,S){
    var c = k.canvas(330);
    var me = k.select("Métal", Object.keys(METAL).map(function(i){return [i,METAL[i][1]+" ("+METAL[i][0]+", "+METAL[i][3]+" é de valence)"];}), "mg");
    var nm = k.select("Non-métal", Object.keys(NONM).map(function(i){return [i,NONM[i][1]+" ("+NONM[i][0]+", il lui manque "+NONM[i][3]+" é)"];}), "cl");
    var pr = k.slider("Avancement du transfert", 0, 100, 1, 0, "%");
    var ro = k.readouts(["Atomes de métal","Atomes de non-métal","Électrons transférés","Formule"]);
    var nt = k.note("","");
    var lp = k.loop(function(dt){ var v=pr.value+dt*40; if(v>=100){ v=100; lp.pause(); } pr.set(v); k.redraw(); });
    k.button("Animer", function(){ pr.set(0); lp.play(); }, true);
    k.draw(function(){
      c.clear(); var W=c.W,H=c.H,g=c.ctx, M=METAL[me.value], X=NONM[nm.value], v=M[3], w=X[3], gg=gcd(v,w), nM=w/gg, nX=v/gg, tot=nM*v, p=pr.value/100;
      var colX=[W*0.25,W*0.75];
      function ys(n){ var r=[],gap=Math.min(86,(H-60)/n); for(var i=0;i<n;i++) r.push(H/2+(i-(n-1)/2)*gap); return r; }
      var yM=ys(nM), yX=ys(nX), rM=Math.min(30,(H-60)/Math.max(nM,nX)/2.6), rX=rM*1.12;
      function slot(cx,cy,r,i,n,out){ var ang=-1.57+i*6.2832/n; return [cx+(r+0)*Math.cos(ang),cy+(r)*Math.sin(ang)]; }
      var done=p>=0.999;
      CH.bg(c);
      yM.forEach(function(y){ if(done) D.glow(c,colX[0],y,rM*2,P.acc,.35); g.save(); g.setLineDash([3,4]); CH.circ(c,colX[0],y,rM+8,null,"#b8c3d3",1.2); g.restore(); CH.ball(c,colX[0],y,rM,done?P.acc:"#7d93b8",M[0]+(done?["","","²","³"][v]+"⁺":""),{size:15}); });
      yX.forEach(function(y){ if(done) D.glow(c,colX[1],y,rX*2,P.green,.35); g.save(); g.setLineDash([3,4]); CH.circ(c,colX[1],y,rX+8,null,"#b8c3d3",1.2); g.restore(); CH.ball(c,colX[1],y,rX,done?P.green:"#7fae98",X[0]+(done?["","","²","³"][w]+"⁻":""),{size:15}); });
      // électrons
      var e=0;
      for(var im=0;im<nM;im++){ for(var j=0;j<v;j++){ var src=slot(colX[0],yM[im],rM+8,j,v), ix=Math.floor(e/w), jx=e%w, dst=slot(colX[1],yX[ix],rX+8,jx,w), t=Math.max(0,Math.min(1,p*1.25-0.25*(e/Math.max(1,tot-1))));
          var xx=src[0]+(dst[0]-src[0])*t, yy=src[1]+(dst[1]-src[1])*t; CH.ball(c,xx,yy,5.5,P.amber,"",{lw:1.2}); e++; } }
      // cases vides côté non-métal
      for(var ix2=0;ix2<nX;ix2++) for(var jx2=0;jx2<w;jx2++){ var d=slot(colX[1],yX[ix2],rX+8,jx2,w); if(p<0.02){ g.save(); g.strokeStyle=P.grey; g.setLineDash([2,2]); g.beginPath(); g.arc(d[0],d[1],5,0,6.28); g.stroke(); g.restore(); } }
      if(done){ D.label(c,"attraction",W/2,H/2,{size:12,color:P.red}); D.arrow(c,colX[0]+rM+10,H/2-14,colX[1]-rX-10,H/2-14,P.red,1.5); D.arrow(c,colX[1]-rX-10,H/2+14,colX[0]+rM+10,H/2+14,P.red,1.5); }
      D.label(c,"métal : donne",colX[0],16,{size:12,color:P.acc}); D.label(c,"non-métal : reçoit",colX[1],16,{size:12,color:P.green});
      var formula=M[0]+(nM>1?sub(nM):"")+X[0]+(nX>1?sub(nX):"");
      ro.set(0,nM+" "+M[0]); ro.set(1,nX+" "+X[0]); ro.set(2,tot+" é"); ro.set(3,formula);
      nt.set("<b>"+formula+"</b> : "+X[2]+" "+M[2]+". Charges : "+nM+" × (+"+v+") + "+nX+" × (−"+w+") = "+(nM*v)+" − "+(nX*w)+" = <b>0</b>."+(done?" Les ions s'attirent : ils s'organisent en cristal.":""),done?"ok":"");
    });
  }
});

/* ---------- 3 · Constructeur de molécules ---------- */
var VE = {H:1,C:4,N:5,O:6,Cl:7};
var MOL = {   /* géométries 3D idéales (Å, VSEPR) : a = [élément, x, y, z], b = [i, j, ordre], l = doublets non liants [atome, direction] */
 "H2":{n:"dihydrogène",a:[["H",-0.37,0,0],["H",0.37,0,0]],b:[[0,1,1]],l:[]},
 "O2":{n:"dioxygène",a:[["O",-0.605,0,0],["O",0.605,0,0]],b:[[0,1,2]],l:[[0,-0.5,0.866,0],[0,-0.5,-0.866,0],[1,0.5,0.866,0],[1,0.5,-0.866,0]]},
 "N2":{n:"diazote",a:[["N",-0.55,0,0],["N",0.55,0,0]],b:[[0,1,3]],l:[[0,-1,0,0],[1,1,0,0]]},
 "Cl2":{n:"dichlore",a:[["Cl",-0.995,0,0],["Cl",0.995,0,0]],b:[[0,1,1]],l:[[0,-0.333,0.943,0],[0,-0.333,-0.471,0.816],[0,-0.333,-0.471,-0.816],[1,0.333,0.943,0],[1,0.333,-0.471,-0.816],[1,0.333,-0.471,0.816]]},
 "HCl":{n:"chlorure d'hydrogène",a:[["H",-0.635,0,0],["Cl",0.635,0,0]],b:[[0,1,1]],l:[[1,0.333,0.943,0],[1,0.333,-0.471,-0.816],[1,0.333,-0.471,0.816]]},
 "H2O":{n:"eau",a:[["O",0,0.392,0],["H",0.759,-0.196,0],["H",-0.759,-0.196,0]],b:[[0,1,1],[0,2,1]],l:[[0,0,0.577,-0.817],[0,0,0.577,0.817]]},
 "H2O2":{n:"peroxyde d'hydrogène (eau oxygénée)",a:[["O",-0.735,-0.153,-0.225],["O",0.735,-0.153,-0.225],["H",-0.816,0.814,-0.225],["H",0.816,-0.507,0.675]],b:[[0,1,1],[0,2,1],[1,3,1]],l:[[0,-0.391,-0.425,0.817],[0,-0.391,-0.425,-0.817],[1,0.391,0.916,-0.096],[1,0.391,-0.604,-0.695]]},
 "CO2":{n:"dioxyde de carbone",a:[["O",-1.16,0,0],["C",0,0,0],["O",1.16,0,0]],b:[[0,1,2],[1,2,2]],l:[[0,-0.5,0.866,0],[0,-0.5,-0.866,0],[2,0.5,0,0.866],[2,0.5,0,-0.866]]},
 "CO":{n:"monoxyde de carbone",a:[["C",-0.564,0,0],["O",0.564,0,0]],b:[[0,1,3]],l:[[0,-1,0,0],[1,1,0,0]]},
 "HCN":{n:"cyanure d'hydrogène",a:[["H",-1.1,0,0],["C",-0.03,0,0],["N",1.13,0,0]],b:[[0,1,1],[1,2,3]],l:[[2,1,0,0]]},
 "NH3":{n:"ammoniac",a:[["N",0,0.282,0],["H",0,-0.094,0.937],["H",-0.812,-0.094,-0.469],["H",0.812,-0.094,-0.469]],b:[[0,1,1],[0,2,1],[0,3,1]],l:[[0,0,1,0]]},
 "CH4":{n:"méthane",a:[["C",0,0,0],["H",0.629,0.629,0.629],["H",0.629,-0.629,-0.629],["H",-0.629,0.629,-0.629],["H",-0.629,-0.629,0.629]],b:[[0,1,1],[0,2,1],[0,3,1],[0,4,1]],l:[]},
 "CH2O":{n:"méthanal (formaldéhyde)",a:[["C",-0.01,0,0],["O",1.2,0,0],["H",-0.595,0.944,0],["H",-0.595,-0.944,0]],b:[[0,1,2],[0,2,1],[0,3,1]],l:[[1,0.5,0.866,0],[1,0.5,-0.866,0]]},
 "CH4O":{n:"méthanol",a:[["C",-0.348,0.151,0],["O",1.082,0.151,0],["H",-0.712,1.179,0],["H",-0.712,-0.363,0.89],["H",-0.712,-0.363,-0.89],["H",1.402,-0.754,0]],b:[[0,1,1],[0,2,1],[0,3,1],[0,4,1],[1,5,1]],l:[[1,0.333,0.471,0.817],[1,0.333,0.471,-0.817]]},
 "C2H2":{n:"éthyne (acétylène)",a:[["H",-1.66,0,0],["C",-0.6,0,0],["C",0.6,0,0],["H",1.66,0,0]],b:[[0,1,1],[1,2,3],[2,3,1]],l:[]},
 "C2H4":{n:"éthène (éthylène)",a:[["C",-0.67,0,0],["C",0.67,0,0],["H",-1.235,0.929,0],["H",-1.235,-0.929,0],["H",1.235,0.929,0],["H",1.235,-0.929,0]],b:[[0,1,2],[0,2,1],[0,3,1],[1,4,1],[1,5,1]],l:[]},
 "C2H6":{n:"éthane",a:[["C",-0.77,0,0],["C",0.77,0,0],["H",-1.133,1.028,0],["H",-1.133,-0.514,0.89],["H",-1.133,-0.514,-0.89],["H",1.133,-1.028,0],["H",1.133,0.514,0.89],["H",1.133,0.514,-0.89]],b:[[0,1,1],[0,2,1],[0,3,1],[0,4,1],[1,5,1],[1,6,1],[1,7,1]],l:[]},
 "C2H6O":{n:"éthanol",a:[["C",-0.949,-0.44,0],["C",0.312,0.443,0],["O",1.484,-0.377,0],["H",-1.836,0.193,0],["H",-0.952,-1.069,0.89],["H",-0.952,-1.069,-0.89],["H",0.312,1.072,0.89],["H",0.312,1.072,-0.89],["H",2.27,0.174,0]],b:[[0,1,1],[1,2,1],[0,3,1],[0,4,1],[0,5,1],[1,6,1],[1,7,1],[2,8,1]],l:[[2,0,-0.577,-0.817],[2,0,-0.577,0.817]]},
 "CH3Cl":{n:"chlorométhane",a:[["C",-0.138,0,0],["Cl",1.642,0,0],["H",-0.501,1.028,0],["H",-0.501,-0.514,0.89],["H",-0.501,-0.514,-0.89]],b:[[0,1,1],[0,2,1],[0,3,1],[0,4,1]],l:[[1,0.333,-0.943,0],[1,0.333,0.471,0.816],[1,0.333,0.471,-0.816]]}
};
function keyOf(cnt){ var s=""; if(cnt.C) s+="C"+(cnt.C>1?cnt.C:""); if(cnt.H) s+="H"+(cnt.H>1?cnt.H:""); if(cnt.N) s+="N"+(cnt.N>1?cnt.N:""); if(cnt.O) s+="O"+(cnt.O>1?cnt.O:""); if(cnt.Cl) s+="Cl"+(cnt.Cl>1?cnt.Cl:""); return s; }
function mkey(cnt){ /* clé de dictionnaire : C, H, N, O, Cl, selon la convention de MOL */
  var order=["C","H","N","O","Cl"], s=""; order.forEach(function(e){ if(cnt[e]) s+=e+(cnt[e]>1?cnt[e]:""); });
  var alt={"HCl":"HCl","H2O":"H2O","NH3":"NH3","HN":"x"}; return s;
}
function lookup(cnt){ var k=mkey(cnt); if(MOL[k]) return k;
  /* variantes d'ordre : H2O (H avant O), NH3 (N avant H) etc. */
  var cands=Object.keys(MOL); for(var i=0;i<cands.length;i++){ var m=cands[i], t={C:0,H:0,N:0,O:0,Cl:0}, re=/([A-Z][a-z]?)(\d*)/g, r; while((r=re.exec(m))) t[r[1]]+=r[2]?+r[2]:1; if(t.C===(cnt.C||0)&&t.H===(cnt.H||0)&&t.N===(cnt.N||0)&&t.O===(cnt.O||0)&&t.Cl===(cnt.Cl||0)) return m; }
  return null; }
function fmtF(m){ return m.replace(/(\d+)/g,function(d){ return sub(d); }); }
SFA.sim({
  id:"c3-c05-molecule", ch:"c05", tag:"Classique",
  titre:"Constructeur de molécules : H, C, N, O, Cl",
  resume:"Choisis le nombre d'atomes de chaque sorte : la molécule apparaît en 3D (boules et bâtons), avec ses liaisons, ses doublets non liants et le nom de sa forme. Fais-la tourner au doigt.",
  but:"Règle le nombre d'atomes de C, H, N, O et Cl, ou charge une molécule d'exemple. Fais tourner la molécule au doigt ou à la souris. Vérifie que chaque atome a le bon nombre de liaisons : H 1, Cl 1, O 2, N 3, C 4 (une double liaison compte pour 2, une triple pour 3). Observe sa forme : coudée, linéaire, pyramidale, tétraédrique…",
  aRetenir:"Dans une molécule, les atomes sont liés par des paires d'électrons partagées (liaisons covalentes). Chaque atome cherche à avoir 8 électrons autour de lui (2 pour H) : H forme 1 liaison, O 2, N 3, C 4, Cl 1. Les doublets non liants restent sur l'atome. Une molécule a une forme dans l'espace : l'eau est coudée, le méthane a la forme d'un tétraèdre, le dioxyde de carbone est droit (linéaire), l'ammoniac est pyramidal.",
  piege:"La formule brute (C₂H₆O) ne dit pas comment les atomes sont liés : il peut exister plusieurs molécules pour la même formule. Ici on ne montre qu'une molécule par formule. Un schéma de Lewis est plat, alors que la vraie molécule est en 3D. Les longueurs des bâtons correspondent aux vraies longueurs de liaison ; ce sont les boules qui sont réduites, pour qu'on voie les liaisons. Quelques molécules réelles (NO, NO₂) ne suivent pas la règle H 1, O 2, N 3, C 4.",
  build:function(k,S){
    var D = LABC, c = k.canvas(470, {studio:true});
    D.adapt(c, function(w){ return w < 520 ? (w >= 440 ? 500 : 486) : 486; });
    var CPK = {H:"#e8edf3", C:"#4a5568", N:"#3b6fd6", O:"#d6392f", Cl:"#2fa84f"}, RADI = {H:0.22, C:0.326, N:0.308, O:0.308, Cl:0.414}, VL = {H:1, C:4, N:3, O:2, Cl:1}, ELS = ["H", "C", "N", "O", "Cl"];
    var DEMO = ["CH4", "H2O", "CO2", "NH3", "C2H4", "HCN", "CH3Cl", "N2"];
    var SHAPE = {H2:"linéaire", O2:"linéaire", N2:"linéaire", Cl2:"linéaire", HCl:"linéaire", CO:"linéaire", CO2:"linéaire", HCN:"linéaire", C2H2:"linéaire",
      H2O:"coudée", H2O2:"coudée autour de chaque O", NH3:"pyramidale", CH4:"tétraédrique", CH3Cl:"tétraédrique", CH2O:"plane (triangle)", C2H4:"plane",
      CH4O:"tétraédrique autour de C", C2H6:"tétraédrique autour de chaque C", C2H6O:"tétraédrique autour des C"};
    var VIEW = {H2O:[0.22, 0.12], CH2O:[0.22, 0.28], C2H4:[0.22, 0.3]};
    /* molécules non planes : orientation de départ (angles d'Euler rx, ry, rz) et inclinaison b0 de l'axe du balancement, calculées hors ligne
       en Python : aucune boule n'en recouvre une autre pendant tout le balancement de ±0,6 rad (NH₃ : doublet vers le haut) */
    var ORI = {CH4:[-2.3562, -0.9553, 1.5708, 0.279], CH3Cl:[-1.5817, 1.2233, 2.3478, -1.0], CH4O:[0.0475, 0.2062, 2.0275, 1.0], C2H6O:[-2.0477, -0.2771, -0.7204, -1.0], C2H6:[0.0327, 0.2419, 2.0903, 1.0], H2O2:[-1.911, 2.6645, 3.0665, -0.6619], NH3:[-1.9164, -2.0931, 2.3517, -1.0]};
    function orient(m, e){ var cx = Math.cos(e[0]), sx = Math.sin(e[0]), cy = Math.cos(e[1]), sy = Math.sin(e[1]), cz = Math.cos(e[2]), sz = Math.sin(e[2]);
      function R(v){ var x = v[0], y = v[1] * cx - v[2] * sx, z = v[1] * sx + v[2] * cx; var x2 = x * cy + z * sy, z2 = -x * sy + z * cy; return [x2 * cz - y * sz, x2 * sz + y * cz, z2]; }
      return {n:m.n, b:m.b, a:m.a.map(function(A){ var q = R([A[1], A[2], A[3]]); return [A[0], q[0], q[1], q[2]]; }), l:m.l.map(function(L){ var q = R([L[1], L[2], L[3]]); return [L[0], q[0], q[1], q[2]]; })}; }
    /* méthane : vue « trépied + une liaison vers le haut », vue un peu d'au-dessus (16°), penchée de 15° ; balancement réduit à ±0,45 rad
       autour de l'axe de la molécule (calcul Python : aucun recouvrement) ; arêtes du tétraèdre en pointillé léger */
    var AMP = {CH4:0.45}, WOB = {CH4:0.05}, ROLL = {CH4:0.26};
    var MOLV = {};
    function molv(key){ if (!MOLV[key]) MOLV[key] = ORI[key] ? orient(MOL[key], ORI[key]) : MOL[key]; return MOLV[key]; }
    var st = {a:0.6, b:0.32, a0:0.6, b0:0.32, amp:0.6, wob:0.12, roll:0, spin:true, drag:null, T:0, dt:0, di:0, key:null, keyT:0, hint:true, sc:60, rockT:0};
    function stop(){ demo.stop(); }
    var ex = k.select("Charger une molécule", [["", "— choisir —"]].concat(Object.keys(MOL).map(function(m){ return [m, fmtF(m) + " · " + MOL[m].n]; })), "", function(v){ stop(); if (!v) return; load(v); });
    var nC = k.slider("Carbone (C)", 0, 2, 1, 1, "", function(){ stop(); ex.set(""); });
    var nH = k.slider("Hydrogène (H)", 0, 8, 1, 4, "", function(){ stop(); ex.set(""); });
    var nN = k.slider("Azote (N)", 0, 2, 1, 0, "", function(){ stop(); ex.set(""); });
    var nO = k.slider("Oxygène (O)", 0, 2, 1, 0, "", function(){ stop(); ex.set(""); });
    var nCl = k.slider("Chlore (Cl)", 0, 2, 1, 0, "", function(){ stop(); ex.set(""); });
    var lpT = k.toggle("Doublets non liants", true, function(){ stop(); st.fit = null; });
    var spT = k.toggle("Rotation automatique", true, function(v){ stop(); st.spin = v; });
    var demo = D.demo(k, function(){ st.dt = 0; st.di = 0; st.spin = true; spT.set(true); load(DEMO[0]); });
    var ro = k.readouts(["Formule brute", "Nom", "Atomes", "Liaisons attendues"]);
    var nt = k.note("", "");
    function load(v){ var t = {C:0, H:0, N:0, O:0, Cl:0}, re = /([A-Z][a-z]?)(\d*)/g, r; while ((r = re.exec(v))) t[r[1]] += r[2] ? +r[2] : 1; nC.set(t.C); nH.set(t.H); nN.set(t.N); nO.set(t.O); nCl.set(t.Cl); }
    load(DEMO[0]);
    c.pointer(function(type, pt){
      if (type === "move"){ c.cv.style.cursor = st.drag ? "grabbing" : "grab"; return; }
      if (type === "down"){ st.drag = {x:pt.x, y:pt.y}; st.hint = false; if (demo.on) stop(); }
      if (type === "drag" && st.drag){ st.a += (pt.x - st.drag.x) * 0.012; st.b = D.clamp(st.b + (pt.y - st.drag.y) * 0.012, -1.45, 1.45); st.drag = {x:pt.x, y:pt.y}; if (st.spin){ st.spin = false; spT.set(false); } render(); }
      if (type === "up") st.drag = null;
    });
    function rotAB(p, a, b){ var x = p[0] * Math.cos(a) + p[2] * Math.sin(a), z = -p[0] * Math.sin(a) + p[2] * Math.cos(a), y = p[1], y2 = y * Math.cos(b) - z * Math.sin(b), z2 = y * Math.sin(b) + z * Math.cos(b), rl = st.roll || 0;
      return rl ? [x * Math.cos(rl) - y2 * Math.sin(rl), x * Math.sin(rl) + y2 * Math.cos(rl), z2] : [x, y2, z2]; }
    function rot3(p){ return rotAB(p, st.a, st.b); }
    function counts(){ return {C:nC.value, H:nH.value, N:nN.value, O:nO.value, Cl:nCl.value}; }
    function sub2(f){ return f.replace(/(\d+)/g, "_{$1}"); }
    function lpDist(A){ return RADI[A[0]] * 0.55 + 0.62; }
    /* points à cadrer : atomes (avec rayon) et bouts des lobes */
    function pts(m){ var out = []; m.a.forEach(function(A){ out.push([A[1], A[2], A[3], RADI[A[0]]]); }); if (lpT.value) m.l.forEach(function(L){ var A = m.a[L[0]], d = lpDist(A) + 0.12; out.push([A[1] + L[1] * d, A[2] + L[2] * d, A[3] + L[3] * d, 0.14]); }); return out; }
    /* échelle : la molécule balance de ±0,75 rad autour de sa vue parlante ; on cadre sur l'encombrement réel */
    function fitScale(m, cw, ch){ var P = pts(m), x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
      [-1, -0.5, 0, 0.5, 1].map(function(f){ return f * st.amp; }).forEach(function(da){ P.forEach(function(q){ var r = rotAB([q[0], q[1], q[2]], st.a0 + da, st.b0); x0 = Math.min(x0, r[0] - q[3]); x1 = Math.max(x1, r[0] + q[3]); y0 = Math.min(y0, r[1] - q[3]); y1 = Math.max(y1, r[1] + q[3]); }); });
      var wx = Math.max(0.8, x1 - x0), wy = Math.max(0.8, y1 - y0);
      return {sc:Math.min(cw * 0.84 / wx, ch * 0.84 / wy, 170), mx:(x0 + x1) / 2, my:(y0 + y1) / 2}; }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, wide = W >= 440, dk = D.dk(ctx), cnt = counts(), i;
      var tot = cnt.C + cnt.H + cnt.N + cnt.O + cnt.Cl, val = cnt.C * 4 + cnt.H + cnt.N * 3 + cnt.O * 2 + cnt.Cl, nb = val / 2;
      var key = tot ? lookup(cnt) : null, form = keyOf(cnt), m = key ? molv(key) : null;
      if (key !== st.key){ st.key = key; st.keyT = st.T; var vw = key && ORI[key] ? [0, ORI[key][3]] : key && VIEW[key] ? VIEW[key] : [0.25, 0.2]; st.a0 = vw[0]; st.b0 = vw[1]; st.a = st.a0; st.b = st.b0; st.rockT = 0; st.fit = null; st.amp = AMP[key] || 0.6; st.wob = WOB[key] || 0.12; st.roll = ROLL[key] || 0; }
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- carte du haut : formule, nom, forme ---- */
      var hh = wide ? 72 : 66, big = key ? sub2(key) + " · " + m.n : tot ? sub2(form) + " · ?" : "aucun atome", bs = wide ? 25 : 22;
      while (bs > 15 && D.tw(ctx, big, bs, 800) > W - 50) bs -= 1;
      D.card(ctx, 10, 10, W - 20, hh); D.T(ctx, big, 26, 10 + hh * 0.36, {s:bs, w:800, c:D.INK, a:"left"});
      var nk = [0, 0, 0, 0]; if (m) m.b.forEach(function(b){ nk[b[2]]++; });
      var NMK = ["", "simple", "double", "triple"], parts = []; [1, 2, 3].forEach(function(o){ if (nk[o]) parts.push(nk[o] + " " + NMK[o] + (nk[o] > 1 ? "s" : "")); });
      var s2 = wide ? 15 : 13, y2 = 10 + hh * 0.74;
      if (key){ var sh = "forme " + SHAPE[key], rest = " · liaisons : " + parts.join(" + "), w1 = D.T(ctx, sh, 26, y2, {s:s2, w:800, c:D.BLUE, a:"left"});
        if (26 + w1 + D.tw(ctx, rest, s2 - 1, 600) < W - 24) D.T(ctx, rest, 26 + w1, y2, {s:s2 - 1, w:600, c:D.MUT, a:"left"}); }
      else D.T(ctx, tot === 1 ? "un atome seul" : tot ? (val % 2 ? "impossible avec la règle H 1, O 2, N 3, C 4" : "pas dans la bibliothèque de la simulation") : "ajoute des atomes avec les curseurs", 26, y2, {s:s2 - 1, w:600, c:D.MUT, a:"left"});
      /* ---- scène 3D ---- */
      var sy = 10 + hh + 10, shh = H - sy - 10 - 72 - 10, scy = sy + 6; D.card(ctx, 10, sy, W - 20, shh, {fill:"rgba(255,255,255,.9)"});
      var cx = W / 2, cy = sy + shh * 0.47, items = [], lpOn = lpT.value, age = st.T - st.keyT;
      if (m){
        if (!st.fit) st.fit = fitScale(m, W - 20, shh - 62);
        var sc = st.fit.sc, ui = function(t0, d){ return D.ease((age - t0) / d); };
        cx = W / 2 - st.fit.mx * sc; cy = sy + (shh - 22) / 2 + st.fit.my * sc;   /* centré sur le contour réel (lobes compris) */
        var zr = 0.3; m.a.forEach(function(A){ zr = Math.max(zr, Math.hypot(A[1], A[2], A[3])); });
        var pr = m.a.map(function(A, ix){ var u = ui(ix * 0.035, 0.45), r = rot3([A[1] * u, A[2] * u, A[3] * u]), s = 1 / (1 - r[2] * 0.06); return {x:cx + r[0] * sc * s, y:cy - r[1] * sc * s, z:r[2], s:s, u:u}; });
        var low = -1e9; pr.forEach(function(p, ix){ low = Math.max(low, p.y + RADI[m.a[ix][0]] * sc * p.s); });
        D.shadow(ctx, W / 2, Math.min(sy + shh - 24, low + 30), Math.min(W * 0.3, sc * 1.2), 7, 0.15 * ui(0, 0.5));
        var bondU = ui(0.3, 0.4);
        /* bâtons : cylindre continu, reflet toujours du côté de la lumière (en haut à gauche) */
        m.b.forEach(function(b){ var A = pr[b[0]], B = pr[b[1]], dx = B.x - A.x, dy = B.y - A.y, l = Math.hypot(dx, dy) || 1, ox = -dy / l, oy = dx / l;
          if (ox * -0.6 + oy * -0.8 < 0){ ox = -ox; oy = -oy; }
          var w = Math.max(3, sc * 0.13) * (A.s + B.s) / 2, offs = b[2] === 1 ? [0] : b[2] === 2 ? [-w * 0.75, w * 0.75] : [-w * 1.25, 0, w * 1.25], lw = b[2] === 1 ? w : w * 0.62;
          [[A, 0, 0.5], [B, 1, 0.5]].forEach(function(h){ var P0 = h[1] ? B : A, P1 = {x:A.x + dx * 0.5, y:A.y + dy * 0.5}, ext = 0.6 / l;
            var x0 = P0.x, y0 = P0.y, x1 = P1.x + (h[1] ? -dx : dx) * ext, y1 = P1.y + (h[1] ? -dy : dy) * ext;
            if (bondU < 1){ var full = bondU * 2 - (h[1] ? 1 : 0); if (full <= 0 && h[1]) return; }
            items.push({z:P0.z - 0.001, f:function(){ offs.forEach(function(of){ var ax0 = x0 + ox * of, ay0 = y0 + oy * of, ax1 = x1 + ox * of, ay1 = y1 + oy * of;
              if (bondU < 1){ var fr = D.clamp(bondU * 2 - (h[1] ? 1 : 0), 0, 1); if (h[1]){ ax0 = ax1 + (ax0 - ax1) * fr; ay0 = ay1 + (ay0 - ay1) * fr; } else { ax1 = ax0 + (ax1 - ax0) * fr; ay1 = ay0 + (ay1 - ay0) * fr; } }
              D.raw(ctx, function(){ var g = ctx.createLinearGradient(ax0 + ox * lw / 2, ay0 + oy * lw / 2, ax0 - ox * lw / 2, ay0 - oy * lw / 2);
                if (dk){ g.addColorStop(0, "#7d8aa0"); g.addColorStop(0.3, "#aeb9c9"); g.addColorStop(0.65, "#5d6b80"); g.addColorStop(1, "#3a4658"); }
                else { g.addColorStop(0, "#b9c2ce"); g.addColorStop(0.28, "#f2f5f8"); g.addColorStop(0.62, "#98a3b2"); g.addColorStop(1, "#6f7b8b"); }
                ctx.save(); ctx.strokeStyle = g; ctx.lineWidth = lw; ctx.lineCap = "butt"; ctx.beginPath(); ctx.moveTo(ax0, ay0); ctx.lineTo(ax1, ay1); ctx.stroke(); ctx.restore(); }); }); }}); }); });
        /* profondeur : atomes de l'arrière désaturés et un peu plus petits, sans changer de couleur d'élément */
        m.a.forEach(function(A, ix){ var p = pr[ix], fd = D.clamp(-p.z / zr, 0, 1), r = Math.max(A[0] === "H" ? 6 : 9, RADI[A[0]] * sc * p.s) * (0.4 + 0.6 * p.u) * (1 - 0.08 * fd);
          items.push({z:p.z, f:function(){ D.raw(ctx, function(){ var col = CPK[A[0]]; if (dk && A[0] === "C") col = "#7d8aa0";
            var h = D.hex(col), gy = 0.3 * h[0] + 0.59 * h[1] + 0.11 * h[2], k2 = 0.45 * fd; col = "rgb(" + h.map(function(v){ return Math.round(v + (gy - v) * k2); }).join(",") + ")";
            ctx.save(); ctx.globalAlpha = Math.min(1, p.u * 1.6);
            ctx.fillStyle = D.rad(ctx, p.x - r * 0.38, p.y - r * 0.42, r * 0.05, r * 1.05, [[0, D.shade(col, 0.75)], [0.45, col], [1, D.shade(col, A[0] === "H" ? -0.28 : -0.45)]]); ctx.beginPath(); ctx.arc(p.x, p.y, r, 0, 6.2832); ctx.fill();
            if (r >= 9) D.T(ctx, A[0], p.x, p.y + 0.5, {s:Math.max(11, Math.min(17, r * 0.8)), w:800, c:A[0] === "H" ? "#13233a" : "#ffffff", halo:A[0] === "H" ? null : "rgba(15,27,45,.45)", hw:2.5}); ctx.restore(); }); }}); });
        /* doublets non liants : lobes (pointe sur l'atome, plus sombres derrière) */
        var lpU = ui(0.6, 0.3);
        if (lpOn && lpU > 0) m.l.forEach(function(L){ var A = m.a[L[0]], pa = pr[L[0]], d = lpDist(A) + 0.12, tipD = RADI[A[0]] * 0.5;
          var e3 = rot3([A[1] + L[1] * d, A[2] + L[2] * d, A[3] + L[3] * d]), t3 = rot3([A[1] + L[1] * tipD, A[2] + L[2] * tipD, A[3] + L[3] * tipD]), s = 1 / (1 - e3[2] * 0.06);
          var ex2 = cx + e3[0] * sc * s, ey2 = cy - e3[1] * sc * s, tx = cx + t3[0] * sc, ty = cy - t3[1] * sc, behind = e3[2] < pa.z - 0.05;
          items.push({z:e3[2] + (behind ? -0.02 : 0.02), f:function(){ var dx = ex2 - tx, dy = ey2 - ty, l = Math.hypot(dx, dy), rl = Math.max(6, sc * 0.2 * s), ux = l > 1 ? dx / l : 0, uy = l > 1 ? dy / l : -1, px = -uy, py = ux;
            D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = lpU * (behind ? 0.55 : 0.95);
              var g = ctx.createRadialGradient(ex2 - rl * 0.3, ey2 - rl * 0.35, rl * 0.1, ex2, ey2, rl * 1.2);
              if (behind){ g.addColorStop(0, dk ? "rgba(130,165,225,.5)" : "rgba(110,140,190,.45)"); g.addColorStop(1, dk ? "rgba(85,120,185,.45)" : "rgba(70,95,140,.35)"); }
              else { g.addColorStop(0, dk ? "rgba(170,200,255,.55)" : "rgba(200,215,245,.75)"); g.addColorStop(1, dk ? "rgba(90,130,210,.4)" : "rgba(95,130,200,.45)"); }
              ctx.fillStyle = g; ctx.beginPath();
              if (l < rl * 0.7){ ctx.arc(ex2, ey2, rl, 0, 6.2832); }
              else { ctx.moveTo(tx, ty); ctx.quadraticCurveTo(tx + ux * l * 0.45 + px * rl * 1.1, ty + uy * l * 0.45 + py * rl * 1.1, ex2 + px * rl, ey2 + py * rl); ctx.arc(ex2, ey2, rl, Math.atan2(py, px), Math.atan2(py, px) + Math.PI, true); ctx.quadraticCurveTo(tx + ux * l * 0.45 - px * rl * 1.1, ty + uy * l * 0.45 - py * rl * 1.1, tx, ty); }
              ctx.fill(); ctx.strokeStyle = dk ? (behind ? "rgba(150,185,240,.45)" : "rgba(180,210,255,.7)") : behind ? "rgba(60,80,120,.25)" : "rgba(60,90,160,.35)"; ctx.lineWidth = 0.8; ctx.stroke(); ctx.restore(); });
            var o2 = (dk ? 3.8 : 3.2) * s, re2 = (dk ? 3.2 : 2.6) * s, ce2 = dk ? "#d6e6ff" : "#1a5fa8"; D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = lpU * (behind ? (dk ? 0.75 : 0.5) : 1); D.ball(ctx, ex2 + px * o2, ey2 + py * o2, re2, ce2); D.ball(ctx, ex2 - px * o2, ey2 - py * o2, re2, ce2); ctx.restore(); }); }}); });
        if (key === "CH4") for (var e1 = 1; e1 <= 4; e1++) for (var e2 = e1 + 1; e2 <= 4; e2++) (function(A2, B2){ items.push({z:(A2.z + B2.z) / 2 - 0.0005, f:function(){ D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = Math.min(A2.u, B2.u) * 0.9; D.line(ctx, [[A2.x, A2.y], [B2.x, B2.y]], dk ? "rgba(200,215,235,.32)" : "rgba(19,35,58,.22)", 1.2, [3, 4]); ctx.restore(); }); }}); })(pr[e1], pr[e2]);
        items.sort(function(u, v){ return u.z - v.z; }); items.forEach(function(it){ it.f(); });
        if (key === "CH4") D.T(ctx, "pointillés : tétraèdre", 24, sy + shh - 14, {s:11, w:700, c:D.MUT, a:"left"});
        if (st.hint && !demo.on) D.T(ctx, "↻ glisse pour tourner", W - 24, sy + 14, {s:11, w:700, c:D.MUT, a:"right"});
        if (lpOn && m.l.length) D.T(ctx, "lobe bleu : doublet non liant", 24, sy + shh - 14, {s:11, w:700, c:D.BLUE, a:"left"});
        D.T(ctx, "bâton = liaison", W - 24, sy + shh - 14, {s:11, w:700, c:D.MUT, a:"right"});
      } else {
        var all = []; ELS.forEach(function(e){ for (var q = 0; q < cnt[e]; q++) all.push(e); });
        all.forEach(function(e, ix){ var ang = ix / Math.max(1, all.length) * 6.2832 + st.T * 0.5, rr = Math.min(W * 0.32, 30 + all.length * 9), x = cx + Math.cos(ang) * rr, y = cy + Math.sin(ang) * rr * 0.45 + Math.sin(st.T * 2 + ix) * 4;
          D.raw(ctx, function(){ D.ball(ctx, x, y, e === "H" ? 11 : 15, dk && e === "C" ? "#7d8aa0" : CPK[e]); D.T(ctx, e, x, y + 0.5, {s:12, w:800, c:e === "H" ? "#13233a" : "#ffffff"}); }); });
        if (tot === 1) D.T(ctx, "un atome seul ne forme pas une molécule", cx, sy + 22, {s:12.5, w:700, c:D.MUT});
        else if (tot && val % 2) D.tag(ctx, "impossible avec la règle H 1, O 2, N 3, C 4", cx, sy + 22, {s:12, c:D.RED});
        else if (tot){ var nl1 = "Cette molécule n'est pas dans la bibliothèque", nl2 = "de la simulation (il peut en exister une)", nfs = 12.5; while (nfs > 11 && D.tw(ctx, nl2, nfs, 700) > W - 50) nfs -= 0.5; D.T(ctx, nl1, cx, sy + 18, {s:nfs, w:700, c:D.MUT}); D.T(ctx, nl2, cx, sy + 18 + nfs + 5, {s:nfs, w:700, c:D.MUT}); }
        else D.tag(ctx, "ajoute des atomes", cx, sy + 22, {s:12, c:D.MUT});
      }
      /* ---- palette : valence de chaque élément (contour seul si absent) ---- */
      var py = sy + shh + 10, ph = H - py - 10; D.card(ctx, 10, py, W - 20, ph);
      var iw = (W - 40) / 5;
      ELS.forEach(function(e, ix){ var x = 20 + iw * (ix + 0.5), used = cnt[e] > 0, col = CPK[e];
        D.raw(ctx, function(){ if (used){ ctx.fillStyle = D.rad(ctx, x - 24, py + 20, 1, 12, [[0, D.shade(col, 0.7)], [0.5, col], [1, D.shade(col, -0.4)]]); ctx.beginPath(); ctx.arc(x - 20, py + 24, 11, 0, 6.2832); ctx.fill(); D.T(ctx, e, x - 20, py + 24.5, {s:11, w:800, c:e === "H" ? "#13233a" : "#ffffff"}); }
          else { ctx.strokeStyle = dk ? "rgba(200,215,235,.45)" : "rgba(19,35,58,.3)"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(x - 20, py + 24, 10.5, 0, 6.2832); ctx.stroke(); D.T(ctx, e, x - 20, py + 24.5, {s:11, w:800, c:dk ? "rgba(200,215,235,.6)" : "rgba(19,35,58,.4)"}); } });
        D.T(ctx, "× " + cnt[e], x - 4, py + 24, {s:13, w:800, c:used ? D.INK : D.MUT, a:"left"});
        D.T(ctx, VL[e] + " liaison" + (VL[e] > 1 ? "s" : ""), x, py + 50, {s:11, w:700, c:used ? D.INK : D.MUT}); });
      /* ---- lectures ---- */
      ro.set(0, tot ? fmtF(key || form) : "—"); ro.set(1, key ? m.n : tot === 1 ? "atome seul" : tot ? (val % 2 ? "impossible (règle des liaisons)" : "pas dans la bibliothèque") : "—"); ro.set(2, String(tot)); ro.set(3, val % 2 === 0 ? String(nb) : "impossible (impair)");
      if (!key) nt.set(!tot ? "Choisis les atomes ou charge une molécule d'exemple." : tot === 1 ? "Un atome seul ne forme pas une molécule : ajoute au moins un autre atome." : val % 2 ? "La somme des liaisons attendues (" + val + ") est impaire : impossible avec la règle H 1, O 2, N 3, C 4, car chaque liaison compte pour deux atomes (quelques molécules réelles, comme NO ou NO₂, font exception)." : "La somme des liaisons attendues est " + val + " (soit " + nb + " liaisons). Cette molécule n'est pas dans la bibliothèque de la simulation (il peut en exister une, par exemple l'acide éthanoïque C₂H₄O₂). Essaie une autre combinaison ou charge un exemple.", tot === 1 || val % 2 ? "warn" : "");
      else nt.set("<b>" + fmtF(key) + "</b> : " + m.n + ", forme " + SHAPE[key] + ". " + nb + " liaison" + (nb > 1 ? "s" : "") + " (en comptant une double liaison pour 2, une triple pour 3). Vérifie : H 1, Cl 1, O 2, N 3, C 4." + (key === "CO" ? " (Le monoxyde de carbone est un cas particulier : son schéma de Lewis exige des charges formelles, hors programme.)" : ""), "ok");
    }
    k.draw(render);
    var lp = k.loop(function(dt){ st.T += dt;
      /* vue parlante tenue 1 s, puis balancement de ±0,75 rad autour d'elle */
      if (st.spin && !st.drag){ var age = st.T - st.keyT; if (age > 1.0){ st.rockT += dt; st.a = st.a0 + st.amp * Math.sin(st.rockT * 0.9); st.b = st.b0 + st.wob * Math.sin(st.rockT * 0.55); } }
      if (demo.on){ st.dt += dt; if (st.dt > 6){ st.dt = 0; st.di = (st.di + 1) % DEMO.length; load(DEMO[st.di]); } }
      render(); });
    lp.play();
  }
});

/* ---------- 4 · Sel ou sucre : pourquoi des fusions si différentes ---------- */
var MSUB = {
  eau:{n:"Glace (H₂O)", tm:0, tb:100, lab:"molécules d'eau"},
  i2:{n:"Diiode (I₂)", tm:114, tb:184, lab:"molécules I₂"},
  suc:{n:"Sucre (saccharose)", tm:186, tb:null, lab:"grosses molécules"}
};
SFA.sim({
  id:"c3-c05-fusion", ch:"c05", tag:"Comparaison",
  titre:"Pourquoi le sel fond à 801 °C et le sucre vers 186 °C",
  resume:"Chauffe un cristal ionique et un solide moléculaire côte à côte : les forces entre particules expliquent les températures de fusion.",
  but:"Fais monter la température et compare un cristal de sel (ions) avec un solide moléculaire de ton choix. Repère la température à laquelle chacun fond.",
  aRetenir:"Dans un cristal ionique, chaque ion est attiré par tous ses voisins de charge opposée : il faut beaucoup d'énergie pour les séparer (NaCl : 801 °C). Dans un solide moléculaire, ce sont des forces faibles entre molécules qui sont vaincues : la fusion est facile (glace 0 °C, diiode 114 °C), et les molécules restent intactes.",
  piege:"Quand un solide moléculaire fond, les molécules ne sont pas détruites : seules les forces entre molécules sont vaincues. Le sucre ne fond pas proprement : il se décompose (caramélise) vers 186 °C. Les dessins ne sont pas à l'échelle.",
  build:function(k,S){
    var c = k.canvas(300);
    var ms = k.select("Substance moléculaire", Object.keys(MSUB).map(function(i){return [i,MSUB[i].n+" · fusion ≈ "+MSUB[i].tm+" °C"];}), "suc");
    var tp = k.slider("Température", -20, 900, 1, 20, "°C");
    var ro = k.readouts(["NaCl (sel)","État du sel","Substance moléculaire","État"]);
    var nt = k.note("","");
    var N=5, ph=[], R=rng(21), i;
    for(i=0;i<N*N;i++) ph.push({p:R()*6.28,q:R()*6.28,a:R()*6.28,wx:0,wy:0});
    var lp = k.loop(function(dt,t){ ph.forEach(function(o){ o.wx+=(R()-0.5)*dt*60; o.wy+=(R()-0.5)*dt*60; o.wx*=0.97; o.wy*=0.97; }); k.redraw(); });
    function stateOf(tm,tb,t){ if(t<tm) return "s"; if(tb!==null&&t>=tb) return "g"; return "l"; }
    function panel(x0,w,kind,Tc,tm,tb,st,t){
      var g=c.ctx, y0=36, h=c.H-76; rr(c,x0,y0,w,h,"#fbfcfe","#b8c2d0",1.5,8);
      var sp=Math.min(w/(N+0.5),(h)/(N+0.5),38);
      var Tk=Tc+273.15, A=st==="s"?(0.8+3.2*Math.min(1,Tk/(tm+273.15))):(st==="l"?9:16);
      ph.forEach(function(o,idx){ var gx=idx%N, gy=Math.floor(idx/N), cx=x0+w/2+(gx-(N-1)/2)*sp, cy=y0+h/2+(gy-(N-1)/2)*sp+(st==="g"?0:(st==="l"?h*0.12:0));
        if(st!=="s"){ cx+=o.wx*(st==="g"?3:1.2); cy+=o.wy*(st==="g"?3:1.2); cx=Math.max(x0+10,Math.min(x0+w-10,cx)); cy=Math.max(y0+10,Math.min(y0+h-10,cy)); }
        cx+=A*Math.sin(t*7+o.p)*(st==="s"?1:0.6); cy+=A*Math.cos(t*6+o.q)*(st==="s"?1:0.6);
        if(kind==="ion"){ var pos=(gx+gy)%2===0; circ(c,cx,cy,pos?sp*0.27:sp*0.37,pos?"#7ea6e6":"#6fcf9a","#fff",1); T(c,pos?"+":"−",cx,cy,{size:12,color:"#fff"}); }
        else { var d=sp*0.2, ca=Math.cos(o.a+(st==="s"?0:t*1.4)), sa=Math.sin(o.a+(st==="s"?0:t*1.4)); D.line(c,cx-ca*d,cy-sa*d,cx+ca*d,cy+sa*d,"#555",2); circ(c,cx-ca*d,cy-sa*d,sp*0.18,"#e6a75a","#fff",1); circ(c,cx+ca*d,cy+sa*d,sp*0.18,"#e6a75a","#fff",1); } });
    }
    k.draw(function(){
      c.clear(); var W=c.W, t=Date.now()/1000, Tc=tp.value, m=MSUB[ms.value], half=(W-30)/2;
      var s1=stateOf(801,1413,Tc), s2=stateOf(m.tm,m.tb,Tc);
      D.label(c,"Sel NaCl : ions",10+half/2,16,{size:12,color:P.acc}); D.label(c,m.lab,20+half+half/2,16,{size:12,color:P.amber}); var STC={s:P.acc,l:P.teal,g:P.red}, STN={s:"solide",l:"liquide",g:"gaz"}; D.label(c,STN[s1]+" · "+F(Tc,0)+" °C",10+half/2,c.H-30,{size:11,color:STC[s1]}); D.label(c,STN[s2]+" · "+F(Tc,0)+" °C",20+half+half/2,c.H-30,{size:11,color:STC[s2]});
      panel(10,half,"ion",Tc,801,1413,s1,t); panel(20+half,half,"mol",Tc,m.tm,m.tb,s2,t);
      T(c,"forces fortes (+ et −)",10+half/2,c.H-10,{size:11.5,color:P.grey}); T(c,"forces faibles",20+half+half/2,c.H-10,{size:11.5,color:P.grey});
      var nm={s:"solide",l:"liquide",g:"gaz"};
      ro.set(0,"fusion à 801 °C"); ro.set(1,nm[s1]); ro.set(2,"fusion à "+(ms.value==="suc"?"≈ 186 °C (décomposition)":m.tm+" °C")); ro.set(3,ms.value==="suc"&&s2==="l"?"liquide brun (caramel)":nm[s2]);
      var msg;
      if(Tc<m.tm) msg="Les deux sont solides : les particules vibrent sur place. Plus T monte, plus la vibration est grande.";
      else if(s1==="s") msg="Le solide moléculaire a fondu à "+(ms.value==="suc"?"≈ 186":m.tm)+" °C, mais le sel est toujours solide : il faut beaucoup plus d'énergie pour séparer des ions fortement attirés. Continue jusqu'à 801 °C.";
      else msg="À partir de 801 °C, le réseau d'ions s'effondre : le sel est liquide.";
      nt.set(msg,"");
    });
    lp.play();
  }
});
})();
