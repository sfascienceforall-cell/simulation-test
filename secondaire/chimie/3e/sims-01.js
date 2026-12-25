/* Chapitre 1 · Mélanges, corps purs et techniques de séparation */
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
/* ---------- aides graphiques partagées du cours de chimie 3e (chargées avec le chapitre 1) ---------- */
(function(){
var D = SFA.draw, P = D.palette;
var CH = window.CH = {};
CH.lite = function(col,t){ var m=/^#([0-9a-f]{2})([0-9a-f]{2})([0-9a-f]{2})$/i.exec(col); if(!m) return col; var v=[1,2,3].map(function(i){ var x=parseInt(m[i],16); return Math.round(x+(255-x)*t); }); return "rgb("+v.join(",")+")"; };
CH.rng = function(seed){ var a=seed>>>0; return function(){ a|=0; a=a+0x6D2B79F5|0; var t=Math.imul(a^a>>>15,1|a); t=t+Math.imul(t^t>>>7,61|t)^t; return ((t^t>>>14)>>>0)/4294967296; }; };
CH.rr = function(c,x,y,w,h,fill,stroke,lw,r){ var g=c.ctx; g.save(); g.beginPath(); if(g.roundRect) g.roundRect(x,y,w,h,r==null?8:r); else g.rect(x,y,w,h); if(fill){g.fillStyle=fill;g.fill();} if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||1.5;g.stroke();} g.restore(); };
CH.circ = function(c,x,y,r,fill,stroke,lw){ var g=c.ctx; g.beginPath(); g.arc(x,y,r,0,6.2832); if(fill){g.fillStyle=fill;g.fill();} if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||1;g.stroke();} };
/* fond de scène : dégradé doux + plan de paillasse optionnel */
CH.bg = function(c, bench){ var g=c.ctx, gr=g.createLinearGradient(0,0,0,c.H); gr.addColorStop(0,"#f7f9fd"); gr.addColorStop(1,"#eaf0f8"); g.fillStyle=gr; g.fillRect(0,0,c.W,c.H);
  if(bench){ var y=bench; g.fillStyle="#d9e0ea"; g.fillRect(0,y,c.W,c.H-y); g.fillStyle="#c5cedb"; g.fillRect(0,y,c.W,2); } };
/* sphère ombrée (atome, ion, molécule) */
CH.ball = function(c,x,y,r,col,txt,o){ o=o||{}; var g=c.ctx; g.save(); var gr=g.createRadialGradient(x-r*.35,y-r*.4,r*.1,x,y,r); gr.addColorStop(0,CH.lite(col,.5)); gr.addColorStop(1,col);
  g.beginPath(); g.arc(x,y,r,0,6.2832); g.fillStyle=gr; g.fill(); g.lineWidth=o.lw||1.2; g.strokeStyle=o.stroke||"rgba(255,255,255,.9)"; g.stroke(); g.restore();
  if(txt!=null&&txt!=="") D.text(c,txt,x,y+.5,{size:o.size||Math.max(11,Math.min(16,r*.9)),color:o.tc||"#fff",math:o.math,halo:o.halo}); };
/* bécher / éprouvette : liquide à niveau lvl (0-1), graduations */
CH.glass = function(c,x,y,w,h,lvl,col,o){ o=o||{}; var g=c.ctx, tw=o.taper||0; g.save();
  function path(){ g.beginPath(); g.moveTo(x,y); g.lineTo(x+tw,y+h-(o.round||6)); g.quadraticCurveTo(x+tw,y+h,x+tw+(o.round||6),y+h); g.lineTo(x+w-tw-(o.round||6),y+h); g.quadraticCurveTo(x+w-tw,y+h,x+w-tw,y+h-(o.round||6)); g.lineTo(x+w,y); }
  if(lvl>0){ g.save(); path(); g.lineTo(x,y); g.closePath(); g.clip(); var ly=y+h*(1-lvl); var gr=g.createLinearGradient(0,ly,0,y+h); gr.addColorStop(0,col); gr.addColorStop(1,CH.lite(col,.45)); g.fillStyle=gr; g.fillRect(x-2,ly,w+4,h); g.fillStyle="rgba(255,255,255,.35)"; g.fillRect(x-2,ly,w+4,2); g.restore(); }
  path(); g.strokeStyle="#6b7a90"; g.lineWidth=2.4; g.lineCap="round"; g.lineJoin="round"; g.stroke();
  g.beginPath(); g.moveTo(x+5+tw,y+8); g.lineTo(x+5+tw,y+h*.7); g.strokeStyle="rgba(255,255,255,.7)"; g.lineWidth=3; g.stroke();
  if(o.ticks){ for(var i=1;i<=o.ticks;i++){ var ty=y+h-h*i/(o.ticks+1)*.92; D.line(c,x+w-(i%2?10:16),ty,x+w,ty,"#8a95a3",1.2); } }
  g.restore(); };
/* erlenmeyer : x,y = coin haut-gauche de l'encombrement ; lvl = fraction de la hauteur totale remplie de liquide */
CH.flask = function(c,x,y,w,h,lvl,col,o){ o=o||{}; var g=c.ctx, nw=w*.26, nx=x+(w-nw)/2, sy=y+h*.42;
  function path(){ g.beginPath(); g.moveTo(nx-3,y); g.lineTo(nx,y+4); g.lineTo(nx,sy); g.lineTo(x+4,y+h-8); g.quadraticCurveTo(x,y+h,x+12,y+h); g.lineTo(x+w-12,y+h); g.quadraticCurveTo(x+w,y+h,x+w-4,y+h-8); g.lineTo(nx+nw,sy); g.lineTo(nx+nw,y+4); g.lineTo(nx+nw+3,y); }
  g.save();
  if(lvl>0){ g.save(); path(); g.closePath(); g.clip(); var ly=y+h*(1-lvl); var gr=g.createLinearGradient(0,ly,0,y+h); gr.addColorStop(0,col); gr.addColorStop(1,CH.lite(col,.4)); g.fillStyle=gr; g.fillRect(x-2,ly,w+4,h); g.fillStyle="rgba(255,255,255,.4)"; g.fillRect(x-2,ly,w+4,2); g.restore(); }
  path(); g.strokeStyle="#6b7a90"; g.lineWidth=2.4; g.lineJoin="round"; g.lineCap="round"; g.stroke();
  g.beginPath(); g.moveTo(x+w*.2,y+h*.7); g.lineTo(x+w*.3,y+h*.52); g.strokeStyle="rgba(255,255,255,.75)"; g.lineWidth=3; g.stroke(); g.restore(); };
/* balance à plateau avec afficheur : x,y = coin haut-gauche ; renvoie la hauteur du plateau (y du dessus) */
CH.scale = function(c,x,y,w,txt,col){ var g=c.ctx; CH.rr(c,x,y,w,38,"#d3dae4","#6b7a90",2,10); D.line(c,x+w*.08,y,x+w*.92,y,"#8a97a9",5);
  CH.rr(c,x+w*.2,y+8,w*.6,22,"#16212f",null,0,5); D.text(c,txt,x+w/2,y+19.5,{size:14,color:col||"#7cf0a5",mono:true}); return y; };
/* pastille texte avec titre de scène */
CH.title = function(c,s,col){ D.label(c,s,10,14,{align:"left",color:col||P.mat,size:12}); };
/* légende sous la scène */
CH.cap = function(c,s,x,y,col){ D.text(c,s,x==null?c.W/2:x,y==null?c.H-10:y,{size:12,color:col||"#5f6b7a",weight:700}); };
/* bouton dessiné sur le canvas (zone cliquable) : renvoie le rectangle */
CH.chip = function(c,s,x,y,col,on,w){ var g=c.ctx; g.save(); g.font="800 12px Mulish, system-ui"; var ww=w||g.measureText(s).width+22; g.restore();
  CH.rr(c,x,y,ww,28,on?col:"#fff",col,1.6,14); D.text(c,s,x+ww/2,y+14.5,{size:12,color:on?"#fff":col}); return {x:x,y:y,w:ww,h:28}; };
CH.hit = function(r,p){ return p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h; };
/* taille de police adaptée à la largeur (téléphone) */
CH.fs = function(c,a,b){ return c.W<420?a:b; };
})();
(function(){
var D = SFA.draw, P = D.palette, T = D.text, F = SFA.fmt;
function rr(c,x,y,w,h,fill,stroke,lw,r){ var g=c.ctx; g.save(); g.beginPath(); if(g.roundRect) g.roundRect(x,y,w,h,r||6); else g.rect(x,y,w,h); if(fill){g.fillStyle=fill;g.fill();} if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||1.5;g.stroke();} g.restore(); }

/* ---------- 1 · Atelier de séparation ---------- */
var COL = {sable:"#c9a45c", sel:"#9fb4c9", "sel (dissous)":"#9fb4c9", eau:"#6fb1e6", huile:"#e0b832", "éthanol":"#b19cd9", fer:"#555d68"};
function C(n,kind,id,bp){ return {n:n, kind:kind, id:id||"", bp:bp||0}; }
var MIX = {
  a:{t:"Sable + sel de cuisine dissous dans l'eau", make:function(){ return [C("sable","solid"), C("sel (dissous)","diss"), C("eau","liq","aq",100)]; }, hint:"Idée : le sable ne passe pas dans un filtre, le sel dissous oui. Comment récupérer ensuite le sel ?"},
  b:{t:"Huile + eau salée", make:function(){ return [C("huile","liq","org",300), C("eau","liq","aq",100), C("sel (dissous)","diss")]; }, hint:"Idée : l'huile et l'eau ne se mélangent pas. Quelle technique exploite cela ?"},
  c:{t:"Eau + éthanol", make:function(){ return [C("eau","liq","aq",100), C("éthanol","liq","aq",78)]; }, hint:"Idée : les deux liquides se mélangent parfaitement, mais bouillent à des températures différentes."},
  d:{t:"Limaille de fer + sable + sel (poudres sèches)", make:function(){ return [C("fer","mag"), C("sable","solid"), C("sel","sol")]; }, hint:"Idée : un seul des solides est attiré par un aimant, un seul se dissout dans l'eau."}
};
SFA.sim({
  id:"c3-c01-atelier", ch:"c01", tag:"Classique",
  titre:"Atelier de séparation : enchaîne les bonnes techniques",
  resume:"Choisis un mélange puis applique tes techniques dans le bon ordre jusqu'à isoler chaque constituant.",
  but:"Choisis un mélange et clique sur les techniques une à une. Chaque technique ne sépare que ce pour quoi elle est faite : à toi de trouver l'ordre qui isole tous les constituants.",
  aRetenir:"Une technique de séparation exploite une différence de propriété : l'aimant (magnétisme), la filtration (taille des grains / solubilité), la décantation (liquides non miscibles), l'évaporation (un solide dissous reste), la distillation (températures d'ébullition différentes).",
  piege:"Filtrer ne sépare pas un solide dissous de l'eau : le sel dissous traverse le filtre. Et l'évaporation fait perdre le liquide ; seule la distillation le récupère.",
  build:function(k,S){
    var c = k.canvas(330);
    var sel = k.select("Mélange", [["a",MIX.a.t],["b",MIX.b.t],["c",MIX.c.t],["d",MIX.d.t]], "a", function(){ reset(); });
    var st, log, lost;
    var nt = k.note("", "");
    var lg = k.note("", "");
    function reset(){ var m = MIX[sel.value]; st = {cur:m.make(), fr:[]}; log=[]; lost=[]; nt.set(m.hint,""); lg.set("Journal : aucune technique appliquée.",""); }
    function has(arr,f){ return arr.some(f); }
    function act(name){
      var cur = st.cur, out = [];
      var liq = cur.filter(function(x){return x.kind==="liq";});
      var msg = "";
      if (name==="aimant"){ out = cur.filter(function(x){return x.kind==="mag";});
        if(!out.length) msg="L'aimant n'attire rien ici."; else { st.cur = cur.filter(function(x){return x.kind!=="mag";}); st.fr.push({l:"À l'aimant",a:out}); msg="Le fer est attiré et récupéré."; } }
      else if (name==="eau"){
        var sol = cur.filter(function(x){return x.kind==="sol";});
        if(!sol.length) msg="Il n'y a rien à dissoudre.";
        else { sol.forEach(function(x){ x.kind="diss"; x.n="sel (dissous)"; }); if(!has(cur,function(x){return x.n==="eau";})) cur.push(C("eau","liq","aq",100)); msg="Le sel se dissout : il devient invisible mais il est toujours là."; } }
      else if (name==="filtre"){
        if(!liq.length) msg="La filtration a besoin d'un liquide : ajoute d'abord de l'eau.";
        else { out = cur.filter(function(x){return x.kind==="solid";});
          if(!out.length) msg="Le filtre ne retient rien : le sel dissous est passé avec l'eau (filtrat inchangé)."; else { st.cur = cur.filter(function(x){return x.kind!=="solid";}); st.fr.push({l:"Sur le filtre",a:out}); msg="Les solides non dissous restent sur le filtre."; } } }
      else if (name==="decante"){
        var ids = {}; liq.forEach(function(x){ids[x.id]=1;});
        if(Object.keys(ids).length<2) msg="Il n'y a pas deux liquides non miscibles : la décantation ne sépare rien.";
        else { out = cur.filter(function(x){return x.kind==="liq"&&x.id==="org";}); st.cur = cur.filter(function(x){return !(x.kind==="liq"&&x.id==="org");}); st.fr.push({l:"Décanté (dessus)",a:out}); msg="Le liquide le moins dense surnage et est soutiré par le robinet de l'ampoule."; } }
      else if (name==="evap"){
        if(!liq.length) msg="Il n'y a plus de liquide à évaporer.";
        else { liq.forEach(function(x){ lost.push(x.n); }); st.cur = cur.filter(function(x){return x.kind!=="liq";});
          st.cur.forEach(function(x){ if(x.kind==="diss"){ x.kind="sol"; x.n="sel"; } });
          msg="Le liquide part dans l'air (il est perdu) ; les solides dissous cristallisent."; } }
      else if (name==="dist"){
        if(!liq.length) msg="Il n'y a pas de liquide à distiller.";
        else { liq.sort(function(a,b){return a.bp-b.bp;});
          liq.forEach(function(x,i){ st.fr.push({l:"Distillat n°"+(i+1)+" (éb. "+x.bp+" °C)",a:[x]}); });
          st.cur = cur.filter(function(x){return x.kind!=="liq";});
          st.cur.forEach(function(x){ if(x.kind==="diss"){ x.kind="sol"; x.n="sel"; } });
          msg="Les liquides sont recueillis dans l'ordre de leurs températures d'ébullition ; les solides restent dans le ballon."; } }
      pulse=1; log.push(msg); lg.set("<b>Journal.</b> "+log.map(function(x,i){return (i+1)+". "+x;}).join("<br>"), "");
      check();
    }
    function check(){
      var groups = [st.cur].concat(st.fr.map(function(f){return f.a;})), ok = true;
      groups.forEach(function(g){ if(g.length>1) ok=false; });
      var precious = lost.filter(function(n){ return n!=="eau"; });
      if (!st.cur.length && !st.fr.length){
        nt.set("Il ne reste plus rien : tout est parti dans l'air ("+lost.join(", ")+"). Recommence et récupère les constituants avant d'évaporer.","warn");
      } else if (ok && log.length && !precious.length){
        nt.set("<b>Bravo !</b> Chaque constituant est isolé"+(lost.length?" (l'eau évaporée est perdue dans l'air, c'est acceptable ici)":"")+". Essaie un autre mélange.","ok");
      } else if (ok && log.length){
        nt.set("Les constituants restants sont séparés, mais tu as évaporé <i>"+precious.join(", ")+"</i> : il est perdu. Recommence et utilise une technique qui le récupère (décantation, distillation).","warn");
      } else nt.set("Un groupe contient encore plusieurs constituants : continue.","warn");
    }
    [["Aimant","aimant"],["Ajouter de l'eau","eau"],["Filtration","filtre"],["Décantation","decante"],["Évaporation","evap"],["Distillation","dist"]].forEach(function(p){ k.button(p[0], function(){ act(p[1]); }); });
    var pulse=0, nfr=0;
    var lp = k.loop(function(dt){ if(pulse>0){ pulse=Math.max(0,pulse-dt*1.4); k.redraw(); } });
    lp.play();
    k.button("Recommencer", function(){ reset(); pulse=0; }, true);
    var KC = {sable:"#c9a45c", fer:"#3b424d", sel:"#f4f6fa", "sel (dissous)":"#dfe7f2"};
    function grains(g,x,y,w,h,items,seed){ var R=CH.rng(seed); items.forEach(function(it,ii){ var col=KC[it.n]; if(!col||it.kind==="liq"||it.kind==="diss") return; var n=Math.round(w*h/(it.kind==="mag"?60:34)); for(var i=0;i<n;i++){ var gx=x+R()*w, gy=y+h-R()*h*(1-Math.pow(R(),0.7)); g.fillStyle=col; g.globalAlpha=.95; g.beginPath(); g.arc(gx,gy,it.kind==="mag"?1.6:2,0,6.3); g.fill(); if(it.n==="sel"){ g.strokeStyle="#b8c2d0"; g.lineWidth=.6; g.stroke(); } } g.globalAlpha=1; }); }
    function vessel(x,y,w,h,items,seed,label,hi){
      var g=c.ctx, liq=items.filter(function(i){return i.kind==="liq";}), diss=items.filter(function(i){return i.kind==="diss";});
      var lvl=liq.length||diss.length?0.6:0, lc="rgba(111,177,230,.55)";
      var hasOil=liq.some(function(i){return i.id==="org";}), hasAq=liq.some(function(i){return i.id==="aq";}), hasEth=liq.some(function(i){return i.n==="éthanol";}), hasW=liq.some(function(i){return i.n==="eau";});
      if(hasEth&&hasW) lc="rgba(160,150,230,.5)"; else if(hasEth) lc="rgba(177,156,217,.5)"; else if(hasOil&&!hasAq) lc="rgba(224,184,50,.65)"; else if(!liq.length&&diss.length) lc="rgba(111,177,230,.55)";
      if(hi){ D.glow(c,x+w/2,y+h/2,w*.9,P.green,.5); }
      CH.glass(c,x,y,w,h,lvl,lc,{taper:w>90?6:3});
      if(hasOil&&hasAq){ g.save(); g.beginPath(); g.rect(x+3,y+h*(1-lvl),w-6,h*lvl*.36); g.fillStyle="rgba(232,190,40,.8)"; g.fill(); g.restore(); }
      g.save(); g.beginPath(); g.rect(x+2,y+2,w-4,h-4); g.clip(); grains(g,x+4,y+h-h*.22,w-8,h*.2,items,seed);
      if(diss.length&&lvl){ var R=CH.rng(seed+3); g.fillStyle="rgba(255,255,255,.8)"; for(var i=0;i<26;i++){ g.beginPath(); g.arc(x+6+R()*(w-12),y+h*(1-lvl)+8+R()*h*lvl*.7,1.3,0,6.3); g.fill(); } } g.restore();
      D.text(c,label,x+w/2,y+h+11,{size:c.W<420?10.5:11.5,color:hi?P.green:"#4b586a",weight:800});
    }
    reset();
    k.draw(function(){
      c.clear(); CH.bg(c,c.H-8); var W=c.W,H=c.H,g=c.ctx;
      var bw=Math.min(150,W*0.34), bh=H*0.5, bx=14, by=H*0.2;
      CH.title(c,"Paillasse · "+MIX[sel.value].t.split(" (")[0]);
      vessel(bx,by,bw,bh,st.cur,7,"Bécher de départ",false);
      // légende des constituants
      var ly=by+bh+30; st.cur.forEach(function(it,i){ var col=COL[it.n]||"#999"; CH.circ(c,bx+6,ly+i*17,5,col); D.text(c,it.n,bx+16,ly+i*17,{size:11.5,align:"left",color:"#2c3a4e",weight:700}); });
      // fractions
      var fx=bx+bw+22, fw=W-fx-8, cw=Math.min(66,fw/Math.max(2,Math.min(3,st.fr.length||1))-8), per=Math.max(1,Math.floor(fw/(cw+8)));
      if(!st.fr.length){ D.text(c,"Les fractions",fx+fw/2,H*0.4,{size:12.5,color:"#7b8798"}); D.text(c,"séparées arriveront ici",fx+fw/2,H*0.4+17,{size:12.5,color:"#7b8798"}); }
      st.fr.forEach(function(f,i){ var col=i%per, row=Math.floor(i/per), x=fx+col*(cw+8), y=by-6+row*(bh*0.62+26), isN=i===st.fr.length-1; var l=f.l.replace("Distillat n°","Distillat ").replace(" (dessus)","").replace("Sur le filtre","Filtre"); var items=f.a.map(function(a){ return {n:a.n,kind:a.kind,id:a.id}; });
        vessel(x,y,cw,bh*0.62,items,20+i,l.length>16?l.slice(0,15)+"…":l,isN&&pulse>0); });
      if(lost.length){ D.label(c,"Perdu dans l'air : "+lost.join(", "),W-8,H-24,{align:"right",color:P.red,size:11.5}); }
      var ok=log.length>0; if(ok){ D.text(c,"Étape "+log.length,W-10,16,{size:11.5,align:"right",color:P.grey}); }
    });
  }
});

/* ---------- 2 · Courbe de chauffe ---------- */
var SUBS = {
  eau:{n:"Eau pure (glace à −20 °C)", pure:true, segs:function(m){ return [[m*2.1*20,-20,0,"solide"],[m*334,0,0,"fusion"],[m*4.18*100,0,100,"liquide"],[m*2260,100,100,"ébullition"],[m*2.0*40,100,140,"gaz"]]; }},
  eth:{n:"Éthanol pur (liquide à 20 °C)", pure:true, segs:function(m){ return [[m*2.44*58,20,78,"liquide"],[m*850,78,78,"ébullition"],[m*1.7*30,78,108,"gaz"]]; }},
  mel:{n:"Mélange eau + éthanol 50/50 en masse (liquide à 20 °C)", pure:false, segs:function(m){ return [[m*3.3*62,20,82,"liquide"],[m*1550,82,97,"ébullition"]]; }},
  /* eau salée à 10 % en masse : ébullition commençante vers 101,8 °C ; le modèle s'arrête à la saturation (≈ 108,7 °C), quand 69 % de l'eau
     s'est évaporée (solubilité prise égale à 36 g de sel pour 100 g d'eau, comme les 360 g/L du chapitre 6) : le sel commence alors à cristalliser */
  sal:{n:"Eau salée à 10 % en masse (liquide à 20 °C)", pure:false, segs:function(m){ return [[m*3.8*81.8,20,101.8,"liquide"],[m*0.9*(1-1/(9*0.36))*2260,101.8,108.7,"ébullition"]]; }}
};
SFA.sim({
  id:"c3-c01-courbe-chauffe", ch:"c01", tag:"Classique",
  titre:"Courbe de chauffe : palier ou pas palier ?",
  resume:"Un bécher sur une plaque chauffante, un thermomètre, et la courbe de température qui se trace en direct : seul le corps pur garde sa température pendant un changement d'état.",
  but:"Regarde le bécher chauffer : le thermomètre et la courbe donnent la température à chaque instant, la loupe montre les particules (une seule sorte pour un corps pur, deux pour un mélange). Repère les paliers. Change la substance, la masse ou la puissance (tu peux aussi tourner le bouton de la plaque), et glisse le doigt sur la courbe pour revenir à un instant. Pour un mélange, la courbe du corps pur est rappelée en gris.",
  aRetenir:"Un corps pur change d'état à température constante (palier) : cette température est une constante physique qui permet de l'identifier (eau : 0 °C et 100 °C ; éthanol : 78 °C à l'ébullition). Un mélange n'a pas de palier net : sa température continue de monter pendant le changement d'état.",
  piege:"Pendant un palier, on continue à fournir de l'énergie : elle sert à changer l'état (écarter les particules), pas à augmenter la température. Les valeurs d'énergie sont des données de référence arrondies ; l'allure des mélanges est simplifiée, et on suppose que toute l'énergie de la plaque passe dans la substance. L'animation ralentit pendant la fusion et accélère pendant l'ébullition pour qu'on voie tout : les durées réelles sont celles de l'axe du temps.",
  build:function(k,S){
    var D = LABC, c = k.canvas(560, {studio:true});
    D.adapt(c, function(w){ return w < 520 ? 580 : 444; });
    var KEYS = Object.keys(SUBS), DEMO = ["eau", "sal", "eth", "mel"], GH = {sal:"eauL", mel:"eth"};
    /* courbe de comparaison de l'eau salée : eau pure qui part du même état (liquide à 20 °C) */
    var REF = {eauL:{pure:true, segs:function(m){ return [[m * 4.18 * 80, 20, 100, "liquide"], [m * 2260, 100, 100, "ébullition"], [m * 2.0 * 40, 100, 140, "gaz"]]; }}};
    var SN = {eau:"eau pure", eauL:"eau pure", eth:"éthanol pur", mel:"eau + éthanol 50/50", sal:"eau salée à 10 %"}, SATF = 1 - 1 / (9 * 0.36), DURV = {solide:1.4, fusion:4, liquide:3, "ébullition":5, gaz:1.6};
    var st = {v:0, u:0, play:true, hold:0, wait:0.3, T:0, drag:null, zoom:0, ztgt:0}, G = {};
    function stop(){ demo.stop(); }
    function restart(){ st.v = 0; st.u = 0; st.play = true; st.hold = 0; st.wait = 0.3; st.zoom = 0; }
    var sb = k.select("Substance", KEYS.map(function(i){ return [i, SUBS[i].n]; }), "eau", function(){ stop(); restart(); });
    var m = k.slider("Masse", 50, 200, 10, 100, "g", function(){ stop(); st.v = vOf(model(), st.u); });
    var p = k.slider("Puissance de chauffe", 100, 1000, 50, 500, "W", function(){ stop(); });
    var tc = k.slider("Moment observé", 0, 100, 1, 0, "% de la courbe", function(v){ stop(); st.play = false; st.u = v / 100; st.v = vOf(model(), st.u); });
    k.button("▶ Chauffer depuis le début", function(){ stop(); restart(); }, true);
    var demo = D.demo(k, function(){ sb.set("eau"); restart(); });
    var ro = k.readouts(["Temps", "Température", "État", "Énergie reçue"]);
    var nt = k.note("", "");
    var LIQ = {eau:[0.42, 0.66, 0.92, 0.5], eth:[0.80, 0.84, 0.93, 0.5], mel:[0.62, 0.70, 0.93, 0.5], sal:[0.50, 0.70, 0.88, 0.52]};
    var STN = {"solide":"solide", "fusion":"fusion : solide + liquide", "liquide":"liquide", "ébullition":"ébullition : liquide + gaz", "gaz":"gaz"};
    function model(key){ var kk = key || sb.value, s = SUBS[kk] || REF[kk], segs = s.segs(m.value), Q = 0, V = 0, arr = [];
      segs.forEach(function(g){ var vd = DURV[g[3]] || 2; arr.push({q0:Q, q1:Q + g[0], T0:g[1], T1:g[2], ph:g[3], v0:V, v1:V + vd}); Q += g[0]; V += vd; });
      var ib = 0; arr.forEach(function(g, i){ if (g.ph === "ébullition" && !ib) ib = i; });
      return {segs:arr, Qt:Q, Vt:V, pure:s.pure, vStop:arr[ib].v0 + (kk === "sal" ? 1 : s.pure ? 0.92 : 0.8) * (arr[ib].v1 - arr[ib].v0)}; }
    function uOf(M, v){ for (var i = 0; i < M.segs.length; i++){ var s = M.segs[i]; if (v <= s.v1){ var f = D.clamp((v - s.v0) / (s.v1 - s.v0), 0, 1); return (s.q0 + f * (s.q1 - s.q0)) / M.Qt; } } return 1; }
    function vOf(M, u){ var q = u * M.Qt; for (var i = 0; i < M.segs.length; i++){ var s = M.segs[i]; if (q <= s.q1 + 1e-9){ var f = s.q1 > s.q0 ? (q - s.q0) / (s.q1 - s.q0) : 1; return s.v0 + D.clamp(f, 0, 1) * (s.v1 - s.v0); } } return M.Vt; }
    function at(M, q){ for (var i = 0; i < M.segs.length; i++){ var s = M.segs[i]; if (q <= s.q1 + 1e-9){ var f = s.q1 > s.q0 ? (q - s.q0) / (s.q1 - s.q0) : 1; f = D.clamp(f, 0, 1); return {T:s.T0 + (s.T1 - s.T0) * f, ph:s.ph, f:f, i:i, plateau:s.T0 === s.T1}; } }
      var l = M.segs[M.segs.length - 1]; return {T:l.T1, ph:l.ph, f:1, i:M.segs.length - 1, plateau:false}; }
    function frac(r){ var f = r.f; if (sb.value === "sal" && r.ph === "ébullition") return [0, 1 - 0.9 * SATF * f, 0.9 * SATF * f];   /* seule l'eau s'évapore */
      return r.ph === "solide" ? [1, 0, 0] : r.ph === "fusion" ? [1 - f, f, 0] : r.ph === "liquide" ? [0, 1, 0] : r.ph === "ébullition" ? [0, 1 - f, f] : [0, 0, 1]; }
    function f1(v){ var s = (Math.round(v * 10 + (v < 0 ? -1e-7 : 1e-7)) / 10).toFixed(1); if (s === "-0.0") s = "0.0"; return s.replace(".", ",").replace("-", "−"); }
    function nice(r, n){ var raw = r / n, pw = Math.pow(10, Math.floor(Math.log10(raw))), q = [1, 2, 5, 10]; for (var i = 0; i < 4; i++) if (q[i] * pw >= raw) return q[i] * pw; return 10 * pw; }
    function inR(R, pt){ return R && pt.x >= R.x && pt.x <= R.x + R.w && pt.y >= R.y && pt.y <= R.y + R.h; }
    function hsh(i, s){ var x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); }
    function scrub(x){ var A = G.ax; if (!A) return; st.u = D.clamp((x - A.x0) / (A.x1 - A.x0) * A.tMax / A.tEnd, 0, 1); st.v = vOf(model(), st.u); }
    c.pointer(function(type, pt){
      if (type === "move"){ c.cv.style.cursor = st.drag ? "grabbing" : inR(G.graph, pt) ? "ew-resize" : inR(G.plate, pt) ? "grab" : "default"; return; }
      if (type === "down"){
        if (inR(G.graph, pt)){ stop(); st.drag = "g"; st.play = false; scrub(pt.x); }
        else if (inR(G.plate, pt)){ stop(); st.drag = {x:pt.x, p:p.value}; }
      }
      if (type === "drag" && st.drag){ if (st.drag === "g") scrub(pt.x); else p.set(Math.round((st.drag.p + (pt.x - st.drag.x) * 5) / 50) * 50); tc.set(st.u * 100); render(); }
      if (type === "up") st.drag = null;
    });
    function beakerPath(ctx, x, y, w, h){ ctx.beginPath(); ctx.moveTo(x - 5, y - 2); ctx.quadraticCurveTo(x, y, x, y + 6); ctx.lineTo(x, y + h - 9); ctx.quadraticCurveTo(x, y + h, x + 9, y + h); ctx.lineTo(x + w - 9, y + h); ctx.quadraticCurveTo(x + w, y + h, x + w, y + h - 9); ctx.lineTo(x + w, y + 6); ctx.quadraticCurveTo(x + w, y, x + w + 5, y - 2); }
    /* glaçon translucide, coins vifs, sans contour */
    function iceCube(ctx, x, y, s, rot){ if (s < 1.5) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
      D.rr(ctx, -s / 2, -s / 2, s, s, s * 0.09); ctx.fillStyle = D.lin(ctx, -s / 2, -s / 2, s / 2, s / 2, [[0, "rgba(232,244,255,.8)"], [0.55, "rgba(190,218,243,.7)"], [1, "rgba(150,190,228,.78)"]]); ctx.fill();
      ctx.strokeStyle = "rgba(80,120,170,.45)"; ctx.lineWidth = 0.9; ctx.stroke();
      ctx.strokeStyle = "rgba(255,255,255,.95)"; ctx.lineWidth = 1; D.rr(ctx, -s / 2 + 1.5, -s / 2 + 1.5, s - 3, s - 3, s * 0.07); ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,.3)"; D.rr(ctx, -s * 0.36, -s * 0.36, s * 0.42, s * 0.42, s * 0.06); ctx.fill(); ctx.restore(); }
    /* vapeur : 4 volutes d'un seul trait, plus larges en montant (2 → 8 px), qui s'effacent */
    function wisps(ctx, x, y, w, rise, amt, T, dk){ if (amt <= 0.02 || rise < 8) return; var n = 4, a = amt * 0.25, col = dk ? "255,255,255" : "120,140,168";
      for (var i = 0; i < n; i++){ var x0 = x + w * (0.2 + 0.6 * i / (n - 1)), K = 18, C = [], kk;
        for (kk = 0; kk <= K; kk++){ var f = kk / K; C.push([x0 + Math.sin(T * 1.7 - kk * 0.42 + i * 1.9) * 7 * f + f * 9 * Math.sin(i * 2.3), y - rise * f, 1 + 3 * f]); }
        var Lf = [], Rt = [];
        for (kk = 0; kk <= K; kk++){ var p0 = C[Math.max(0, kk - 1)], p1 = C[Math.min(K, kk + 1)], dx = p1[0] - p0[0], dy = p1[1] - p0[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l;
          Lf.push([C[kk][0] + nx * C[kk][2], C[kk][1] + ny * C[kk][2]]); Rt.push([C[kk][0] - nx * C[kk][2], C[kk][1] - ny * C[kk][2]]); }
        D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); Lf.forEach(function(q, j){ if (j) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); for (var j = Rt.length - 1; j >= 0; j--) ctx.lineTo(Rt[j][0], Rt[j][1]); ctx.closePath();
          ctx.fillStyle = D.lin(ctx, 0, y, 0, y - rise, [[0, "rgba(" + col + ",0)"], [0.12, "rgba(" + col + "," + a + ")"], [0.55, "rgba(" + col + "," + (a * 0.6) + ")"], [1, "rgba(" + col + ",0)"]]); ctx.fill(); ctx.restore(); }); } }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 520, wide = W >= 440, dk = D.dk(ctx), M = model(), q = M.Qt * st.u, r = at(M, q), P = p.value, t = q / P, tEnd = M.Qt / P, i;
      var fr = frac(r), heating = st.play && st.v < M.vStop, seg = M.segs[r.i];
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- carte du haut : température, substance, phase ---- */
      var hh = wide ? 74 : 66, bs = wide ? 26 : 22, ss = wide ? 14 : 12.5, big = "T = " + f1(r.T) + " °C", small;
      if (M.pure && r.plateau && st.u > 0) small = (r.ph === "fusion" ? "palier de fusion" : "palier d'ébullition") + " : T reste à " + S.fmt(seg.T0, 0) + " °C";
      else if (sb.value === "sal" && st.u > 0.999) small = "saturation : le sel commence à cristalliser";
      else if (!M.pure && r.ph === "ébullition") small = "mélange : T monte pendant l'ébullition";
      else small = STN[r.ph] + " : la température monte";
      small += " · t = " + S.fmt(t, 0) + " s";
      if (D.tw(ctx, small, ss, 600) > W - 50) small = small.replace(" : la température monte", "");
      D.head(ctx, 10, 10, W - 20, hh, big, small, {bs:bs, ss:ss});
      var nm = SN[sb.value], ns = wide ? 17 : 14;
      if (D.tw(ctx, big, bs, 800) + D.tw(ctx, nm, ns, 800) + 60 > W) nm = sb.value === "mel" ? "eau + éthanol" : sb.value === "sal" ? "eau salée" : nm;
      D.T(ctx, nm, W - 26, 10 + hh * 0.38, {s:ns, w:800, a:"right", c:D.BLUE});
      /* ---- zones ---- */
      var sx = 10, sy = 10 + hh + 10, sw, sh, gx, gy, gw, gh;
      if (mob){ sw = W - 20; sh = 250; gx = 10; gy = sy + sh + 10; gw = W - 20; gh = H - gy - 10; }
      else { sw = Math.round((W - 30) * 0.46); sh = H - sy - 10; gx = sx + sw + 10; gy = sy; gw = W - 10 - gx; gh = sh; }
      D.card(ctx, sx, sy, sw, sh, {fill:"rgba(255,255,255,.9)"});
      var side = sw >= 300, narrow = side && sw < 420;   /* scène large : thermomètre à droite du bécher ; étroite (téléphone) : loupe plus petite, bécher décalé */
      /* ---- plaque chauffante ---- */
      var bench = sy + sh - 14, pw = side ? Math.min(sw * 0.5, 172) : Math.min(sw * 0.62, 190), gcx = side ? sx + sw * 0.42 + (narrow ? 12 : 0) : sx + sw / 2 + 8, px0 = gcx - pw / 2, pBody = 42;
      D.shadow(ctx, px0 + pw / 2, bench + 2, pw * 0.56, 5, 0.25);
      D.box(ctx, px0, bench - pBody, pw, pBody, "#dfe3e9", 7);
      var hot = heating && st.wait <= 0 ? 0.25 + 0.6 * P / 1000 : 0.1, dw = pw * 0.86, dx = px0 + (pw - dw) / 2, dy = bench - pBody - 8;
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, dy, 0, dy + 8, [[0, "#596372"], [1, "#2e3540"]]); D.rr(ctx, dx, dy, dw, 9, 3); ctx.fill();
        ctx.save(); ctx.globalAlpha = hot; ctx.fillStyle = D.lin(ctx, dx, 0, dx + dw, 0, [[0, "rgba(255,90,40,0)"], [0.5, "rgba(255,90,40,1)"], [1, "rgba(255,90,40,0)"]]); D.rr(ctx, dx, dy, dw, 4, 2); ctx.fill(); ctx.restore(); });
      var kx = px0 + 24, ky = bench - pBody / 2, kr = 12, ang = -2.36 + 4.71 * (P - 100) / 900;
      D.shadow(ctx, kx, ky + 3, kr, 4, 0.2);
      ctx.fillStyle = D.rad(ctx, kx - 4, ky - 4, 1, kr + 2, [[0, "#ffffff"], [1, "#9aa3ae"]]); ctx.beginPath(); ctx.arc(kx, ky, kr, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.35)"; ctx.lineWidth = 1; ctx.stroke();
      D.line(ctx, [[kx, ky], [kx + Math.sin(ang) * (kr - 3), ky - Math.cos(ang) * (kr - 3)]], D.RED, 2.5);
      D.lcd(ctx, px0 + pw - 72, ky - 11, 62, 22, S.fmt(P, 0) + " W", 12.5, heating ? "#ffb08a" : "#9ff0b8");
      ctx.fillStyle = heating ? "#ff5a2a" : "#9aa3ae"; ctx.beginPath(); ctx.arc(px0 + pw - 80, ky, 3, 0, 6.2832); ctx.fill();
      G.plate = {x:px0, y:bench - pBody, w:pw, h:pBody};
      /* ---- bécher ---- */
      var bh = Math.min(140, sh - 64 - 60), bw = Math.min(pw * 0.72, bh * 1.0, 132), bx = px0 + pw / 2 - bw / 2, by = dy - bh - 1;
      var inH = bh - 10, lev = 0.62 * fr[1], surf = by + bh - 2 - inH * lev, col = LIQ[sb.value];
      var liqCol = "rgba(" + Math.round(col[0] * 255) + "," + Math.round(col[1] * 255) + "," + Math.round(col[2] * 255) + "," + col[3] + ")";
      ctx.save(); beakerPath(ctx, bx, by, bw, bh); ctx.closePath(); ctx.clip();
      if (dk) D.raw(ctx, function(){ ctx.fillStyle = "rgba(160,190,230,.06)"; ctx.fillRect(bx, by, bw, bh); }); else { ctx.fillStyle = "rgba(246,250,254,.7)"; ctx.fillRect(bx, by, bw, bh); }
      if (fr[1] > 0.002){ ctx.fillStyle = D.lin(ctx, 0, surf, 0, by + bh, [[0, liqCol], [1, D.rgba(D.shade("#" + col.slice(0, 3).map(function(v){ return ("0" + Math.round(v * 255).toString(16)).slice(-2); }).join(""), -0.15), col[3] + 0.1)]]); ctx.fillRect(bx, surf, bw, by + bh - surf);
        ctx.fillStyle = "rgba(255,255,255,.6)"; ctx.fillRect(bx, surf - 0.5, bw, 1.5); }
      var Tb = r.ph === "liquide" ? seg.T1 : 0, rate = r.ph === "ébullition" ? 1 : r.ph === "liquide" && M.segs[r.i + 1] ? D.clamp((r.T - (Tb - 14)) / 14, 0, 1) * 0.3 : 0;
      if (fr[1] > 0.01) for (i = 0; i < 22; i++){ if (i / 22 >= rate) break; var ph2 = (st.T * (0.7 + hsh(i, 1) * 0.8) + hsh(i, 2)) % 1, yb = by + bh - 4 - ph2 * (by + bh - 4 - surf), xb = bx + 8 + hsh(i, 4) * (bw - 16) + Math.sin(st.T * 5 + i) * 2, rb = 1.6 + ph2 * 3.2;
        D.raw(ctx, function(){ ctx.strokeStyle = dk ? "rgba(220,235,255,.75)" : "rgba(255,255,255,.95)"; ctx.fillStyle = dk ? "rgba(220,235,255,.18)" : "rgba(255,255,255,.35)"; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.arc(xb, yb, rb, 0, 6.2832); ctx.fill(); ctx.stroke(); }); }
      if (fr[0] > 0.001){ var NC = 8, s0 = Math.min(bw * 0.27, 30), scI = Math.cbrt(fr[0]);
        for (i = 0; i < NC; i++){ var row = i < 3 ? 0 : i < 6 ? 1 : 2, cl = i < 3 ? i : i < 6 ? i - 3 : i - 6, nr = row < 2 ? 3 : 2, s = s0 * scI * (0.86 + 0.2 * hsh(i, 7));
          var cxI = bx + bw / 2 + (cl - (nr - 1) / 2) * s0 * 1.02 + (hsh(i, 8) - 0.5) * 4, rest = by + bh - 4 - s0 * 0.5 - row * s0 * 0.92, flo = surf + 0.4 * s - (2 - row) * 2;
          iceCube(ctx, cxI, Math.min(rest, fr[1] > 0.02 ? flo : rest), s, (hsh(i, 9) - 0.5) * 0.5); } }
      /* eau salée : à la saturation, les cristaux de sel se déposent au fond (le sel ne disparaît pas) */
      var cry = sb.value === "sal" && r.ph === "ébullition" ? D.clamp((r.f - 0.96) / 0.04, 0, 1) : 0;
      if (cry > 0) for (i = 0; i < 11; i++){ if (i / 11 >= cry) break; var cs2 = 5 + hsh(i, 21) * 3, cxc = bx + 12 + hsh(i, 22) * (bw - 24), cyc = by + bh - 4 - cs2 / 2 - (i % 3 === 2 ? cs2 * 0.8 : 0);
        D.raw(ctx, function(){ ctx.save(); ctx.translate(cxc, cyc); ctx.rotate((hsh(i, 23) - 0.5) * 0.6); ctx.fillStyle = dk ? "#e9eef5" : "#ffffff"; ctx.strokeStyle = dk ? "rgba(200,215,235,.8)" : "rgba(90,105,125,.75)"; ctx.lineWidth = 1; ctx.fillRect(-cs2 / 2, -cs2 / 2, cs2, cs2); ctx.strokeRect(-cs2 / 2, -cs2 / 2, cs2, cs2); ctx.restore(); }); }
      ctx.restore();
      if (cry >= 1){ D.line(ctx, [[bx - 6, by + bh - 14], [bx + 14, by + bh - 6]], "rgba(19,35,58,.45)", 1); var cl1 = "cristaux de sel"; if (bx - 8 - D.tagW(ctx, cl1, {s:11.5}) > sx + 2) D.tag(ctx, cl1, bx - 6, by + bh - 14, {s:11.5, c:D.INK, a:"right"});
        else { var cw2 = D.tw(ctx, "cristaux", 11.5, 800) + 14, cx2 = Math.max(sx + 4, bx - 6 - cw2); D.card(ctx, cx2, by + bh - 31, cw2, 34, {r:9, sh:0.06, stroke:"rgba(15,27,45,.12)"}); D.T(ctx, "cristaux", cx2 + cw2 / 2, by + bh - 21, {s:11.5, w:800, c:D.INK}); D.T(ctx, "de sel", cx2 + cw2 / 2, by + bh - 7, {s:11.5, w:800, c:D.INK}); } }   /* pas assez de place à gauche du bécher : sur deux lignes */
      for (i = 1; i <= 4; i++){ var gyy = by + bh - 4 - inH * 0.62 * i / 4; D.line(ctx, [[bx + 2, gyy], [bx + (i % 2 ? 10 : 15), gyy]], "rgba(91,110,134,.7)", 1.1); }
      beakerPath(ctx, bx, by, bw, bh); ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 2; ctx.stroke();
      if (dk) D.raw(ctx, function(){ D.line(ctx, [[bx + bw - 8, by + 12], [bx + bw - 8, by + bh - 14]], "rgba(220,235,255,.16)", 3); }); else D.line(ctx, [[bx + bw - 8, by + 12], [bx + bw - 8, by + bh - 14]], "rgba(255,255,255,.85)", 3);
      wisps(ctx, bx + 6, by - 2, bw - 12, Math.min(56, by - sy - 10), r.ph === "ébullition" ? 0.55 + 0.45 * Math.min(1, r.f * 3) : rate * 0.5, st.T, dk);
      /* ---- thermomètre numérique ---- */
      var tw = 98, thx = sx + sw - tw - 10, thy = side ? by + 12 : sy + 10, prx = bx + bw * 0.74, prTop = by - 30, prBot = by + bh - 14;
      ctx.strokeStyle = dk ? "#6b7a90" : "#3c4656"; ctx.lineWidth = 2.2; ctx.beginPath(); ctx.moveTo(prx, prTop - 10);
      if (side) ctx.bezierCurveTo(prx, prTop - 44, thx + tw / 2, thy - 46, thx + tw / 2, thy); else ctx.bezierCurveTo(prx, prTop - 40, thx + 14, thy + 76, thx + 18, thy + 52);
      ctx.stroke();
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, prx - 2, 0, prx + 2, 0, [[0, "#7d8796"], [0.5, "#eef1f5"], [1, "#6c7682"]]); ctx.fillRect(prx - 1.8, prTop, 3.6, prBot - prTop); });
      D.box(ctx, prx - 5, prTop - 22, 10, 24, "#2f3742", 3);
      D.box(ctx, thx, thy, tw, 52, "#e9edf2", 8);
      D.lcd(ctx, thx + 6, thy + 6, tw - 12, 26, f1(r.T) + " °C", 15);
      D.T(ctx, "thermomètre", thx + tw / 2, thy + 42, {s:11, w:700, c:D.MUT});
      /* ---- loupe : particules ---- */
      var lr = narrow ? 30 : side ? 34 : 33, lx = sx + lr + 12, ly = narrow ? sy + 36 + lr : sy + lr + 12, N = 25;
      D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(15,27,45,.2)"; ctx.shadowBlur = 8; ctx.fillStyle = dk ? "#101a2b" : "#ffffff"; ctx.beginPath(); ctx.arc(lx, ly, lr, 0, 6.2832); ctx.fill(); ctx.restore(); });
      ctx.save(); ctx.beginPath(); ctx.arc(lx, ly, lr - 2, 0, 6.2832); ctx.clip();
      var vib = 0.03 + 0.05 * D.clamp((r.T + 30) / 160, 0, 1), pr = lr * 0.12, CW = "#2f7fd1", CE = "#8a6fd0", CNa = "#9a7be0", CCl = "#2fa84f";
      /* une sorte de particule pour un corps pur, deux pour un mélange (eau + éthanol ; eau + ions sodium et chlorure, qui restent dans le liquide) */
      function ptype(i){ var k2 = sb.value; if (k2 === "eth") return [CE, pr]; if (k2 === "mel") return i % 2 ? [CE, pr] : [CW, pr]; if (k2 === "sal"){ if (i === 0 || i === 7) return [CNa, pr * 0.8]; if (i === 2 || i === 5) return [CCl, pr * 1.05]; } return [CW, pr]; }
      for (i = 0; i < N; i++){ var u0 = (i + 0.5) / N, gxn = ((i % 5) - 2) * 0.34, gyn = (Math.floor(i / 5) - 2) * 0.34, X0, Y0;
        if (u0 < fr[0]){ X0 = gxn + Math.sin(st.T * 23 + i) * vib; Y0 = gyn + Math.cos(st.T * 19 + i * 1.7) * vib; }
        else if (u0 < fr[0] + fr[1]){ X0 = gxn * 0.95 + 0.13 * Math.sin(st.T * (0.9 + hsh(i, 5)) + i * 2.1) + 0.06 * Math.sin(st.T * 2.3 + i); Y0 = gyn * 0.75 + 0.2 + 0.11 * Math.cos(st.T * (0.8 + hsh(i, 6)) + i); }
        else { var trw = function(v){ v = ((v % 2) + 2) % 2; return v < 1 ? v : 2 - v; }; X0 = -0.75 + 1.5 * trw(st.T * (0.35 + hsh(i, 10) * 0.4) + hsh(i, 11) * 2); Y0 = -0.75 + 1.5 * trw(st.T * (0.3 + hsh(i, 12) * 0.4) + hsh(i, 13) * 2); }
        var pt2 = ptype(i); D.ball(ctx, lx + X0 * lr, ly + Y0 * lr, pt2[1], pt2[0]); }
      ctx.restore();
      ctx.strokeStyle = dk ? "#8a97aa" : "#5b6e86"; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(lx, ly, lr, 0, 6.2832); ctx.stroke();
      D.line(ctx, [[lx + lr * 0.7, ly + lr * 0.7], [lx + lr * 1.02, ly + lr * 1.02]], dk ? "#8a97aa" : "#5b6e86", 4);
      var stl = fr[0] > 0.01 && fr[1] > 0.01 ? "solide + liquide" : fr[1] > 0.01 && fr[2] > 0.01 ? "liquide + gaz" : fr[0] > 0.01 ? "solide" : fr[1] > 0.01 ? "liquide" : "gaz";
      var lgY;
      if (narrow){ D.tag(ctx, stl, sx + 8, sy + 18, {s:11.5, c:D.INK, a:"left"}); lgY = ly + lr + 14; } else { D.tag(ctx, stl, lx + 4, ly + lr + 16, {s:11.5, c:D.INK}); lgY = ly + lr + 36; }
      if (!M.pure){ var lg = sb.value === "sal" ? [[CW, "eau"], [CNa, "Na⁺"], [CCl, "Cl⁻"]] : [[CW, "eau"], [CE, "éthanol"]], lgx = sx + 10;
        if (narrow || !side) lg.forEach(function(q, j){ D.ball(ctx, lgx + 6.5, lgY + j * 15, 4.5, q[0]); D.T(ctx, q[1], lgx + 15, lgY + j * 15, {s:11, w:700, c:D.MUT, a:"left"}); });   /* téléphone : en colonne, à gauche du bécher */
        else lg.forEach(function(q){ D.ball(ctx, lgx + 4.5, lgY, 4.5, q[0]); lgx += 12 + D.T(ctx, q[1], lgx + 12, lgY, {s:11, w:700, c:D.MUT, a:"left"}) + 7; }); }
      /* ---- graphe T(t) qui se trace ; pour un mélange, l'axe des T se resserre sur l'ébullition ---- */
      D.card(ctx, gx, gy, gw, gh);
      var gk = GH[sb.value], GM = gk ? model(gk) : null, tEndG = GM ? GM.Qt / P : 0, bseg = M.segs.filter(function(s){ return s.ph === "ébullition"; })[0];
      var zlo = Math.floor((bseg.T0 - 8) / 5) * 5, zhi = Math.ceil((bseg.T1 + 6) / 5) * 5, z = M.pure ? 0 : D.ease(st.zoom);
      st.ztgt = !M.pure && q >= bseg.q0 - 1e-6 ? 1 : 0;
      var L = gx + 40, R = gx + gw - 12, Tt = gy + 34, B = gy + gh - 28, tMax = Math.max(tEnd, tEndG) * 1.04, y0 = D.lerp(-30, zlo, z), y1 = D.lerp(150, zhi, z);
      function X(v){ return L + v / tMax * (R - L); } function Y(v){ return B - (v - y0) / (y1 - y0) * (B - Tt); }
      G.graph = {x:L - 6, y:Tt - 6, w:R - L + 12, h:B - Tt + 12}; G.ax = {x0:L, x1:R, tMax:tMax, tEnd:tEnd};
      D.T(ctx, "T (°C)", L - 30, gy + 14, {s:11, w:800, c:D.INK, a:"left"});
      var stx = nice(tMax, 4), sty = [5, 10, 20, 30].filter(function(q2){ return q2 >= (y1 - y0) / 7; })[0] || 30, v;
      for (v = Math.ceil(y0 / sty - 1e-9) * sty; v <= y1 + 1e-6; v += sty){ D.line(ctx, [[L, Y(v)], [R, Y(v)]], v === 0 ? "rgba(19,35,58,.28)" : "rgba(19,35,58,.08)", 1); D.T(ctx, S.fmt(v, 0), L - 6, Y(v), {s:11, w:600, c:D.MUT, a:"right"}); }
      for (v = stx; v < tMax; v += stx){ D.line(ctx, [[X(v), Tt], [X(v), B]], "rgba(19,35,58,.06)", 1); D.T(ctx, S.fmt(v, 0), X(v), B + 11, {s:11, w:600, c:D.MUT}); }
      D.line(ctx, [[L, B], [R, B]], "rgba(19,35,58,.45)", 1.4); D.line(ctx, [[L, Tt - 4], [L, B]], "rgba(19,35,58,.45)", 1.4);
      D.T(ctx, "t (s)", R, B - 9, {s:11, w:800, c:D.INK, a:"right"});
      ctx.save(); ctx.beginPath(); ctx.rect(L + 1, Tt - 8, R - L + 4, B - Tt + 7); ctx.clip();
      /* courbe du corps pur en gris (pour un mélange) */
      var gpl = null;
      if (GM){ var gp = [[X(0), Y(GM.segs[0].T0)]]; GM.segs.forEach(function(s){ gp.push([X(s.q1 / P), Y(s.T1)]); }); D.line(ctx, gp, "rgba(120,132,150,.45)", 2.4); gpl = GM.segs.filter(function(s){ return s.ph === "ébullition"; })[0]; }
      var full = [[0, M.segs[0].T0]]; M.segs.forEach(function(s){ full.push([s.q1 / P, s.T1]); });
      var hold = st.play && st.v >= M.vStop - 1e-6;
      if (!st.play || hold) D.line(ctx, full.map(function(a){ return [X(a[0]), Y(a[1])]; }), hold ? "rgba(26,95,168,.38)" : "rgba(26,95,168,.2)", 2.2, [5, 4]);
      var tr2 = [[X(0), Y(M.segs[0].T0)]]; M.segs.forEach(function(s){ if (s.q1 <= q) tr2.push([X(s.q1 / P), Y(s.T1)]); }); tr2.push([X(t), Y(r.T)]);
      D.line(ctx, tr2, D.BLUE, 3);
      M.segs.forEach(function(s){ if (s.q0 >= q || !(M.pure && s.T0 === s.T1)) return; D.line(ctx, [[X(s.q0 / P), Y(s.T0)], [Math.max(X(s.q0 / P) + 1, X(Math.min(q, s.q1) / P)), Y(s.T0)]], D.ORANGE, 5); });
      D.line(ctx, [[X(t), B], [X(t), Y(r.T)]], "rgba(200,55,45,.6)", 1.3, [4, 3]); D.line(ctx, [[L, Y(r.T)], [X(t), Y(r.T)]], "rgba(200,55,45,.6)", 1.3, [4, 3]);
      ctx.restore();
      D.glow(ctx, X(t), Y(r.T), 13, "#ff8a7a", 0.45); D.ball(ctx, X(t), Y(r.T), 5.5, "#d6402e");
      /* étiquettes, dessinées après le pointillé de lecture */
      if (gpl && Y(gpl.T0) > Tt && Y(gpl.T0) < B - 16) D.T(ctx, SN[gk], X((gpl.q0 + gpl.q1) / 2 / P), Y(gpl.T0) + 13, {s:11, w:800, c:D.MUT, halo:"#ffffff"});
      M.segs.forEach(function(s){ if (s.q0 >= q) return; var xa = X(s.q0 / P), xb = X(Math.min(q, s.q1) / P);
        if (M.pure && s.T0 === s.T1){ var lab = "palier " + S.fmt(s.T0, 0) + " °C", lw = D.tagW(ctx, lab, {s:11.5}), lxp = xb - xa > lw + 10 ? (xa + xb) / 2 : D.clamp(xa + 4 + lw / 2, L + lw / 2 + 2, R - lw / 2);
          D.tag(ctx, lab, lxp, Y(s.T0) + 17, {s:11.5, c:D.ORANGE}); }
        if (!M.pure && s.ph === "ébullition" && z < 0.5 && xb - xa > 20) D.tag(ctx, "pas de palier", D.clamp(xb - 40, L + 50, R - 50), Y(s.T1) - 24, {s:11.5, c:D.RED}); });
      if (!M.pure && z > 0.4){ var dT = "+ " + S.fmt(bseg.T1 - bseg.T0, 1) + " °C pendant l'ébullition", dts = W >= 440 ? 16 : 14.5; while (dts > 11.5 && D.tagW(ctx, dT, {s:dts}) > R - L - 12) dts -= 0.5; ctx.save(); ctx.globalAlpha = D.clamp((z - 0.4) / 0.4, 0, 1); D.tag(ctx, dT, (L + R) / 2, Tt + 4, {s:dts, c:D.RED}); ctx.restore(); }
      if (st.u === 0 && !st.drag && !demo.on) D.T(ctx, "↔ glisse sur la courbe", (L + R) / 2, Tt + 10, {s:11, w:700, c:D.MUT});
      /* ---- lectures ---- */
      ro.set(0, S.fmt(t, 0) + " s"); ro.set(1, f1(r.T) + " °C"); ro.set(2, STN[r.ph] + (M.pure && r.plateau && st.u > 0 ? " (palier)" : "")); ro.set(3, S.fmt(q / 1000, 1) + " kJ");
      nt.set(M.pure ? "Corps pur : cherche les paliers horizontaux. Pendant un palier, la plaque fournit toujours " + S.fmt(P, 0) + " J chaque seconde, mais la température ne bouge pas : l'énergie sert à changer d'état. Leur température est une constante physique." : "Mélange : la température monte sans palier net pendant l'ébullition (de " + S.fmt(bseg.T0, 1) + " °C à " + S.fmt(bseg.T1, 1) + " °C ici). La courbe grise est celle du corps pur (" + SN[gk] + ", liquide à 20 °C au départ) pour comparer." + (sb.value === "sal" ? " Seule l'eau s'évapore : le sel reste dans le bécher. Quand environ " + S.fmt(SATF * 100, 0) + " % de l'eau s'est évaporée, l'eau restante est saturée (36 g de sel pour 100 g d'eau) : le sel commence à cristalliser au fond, vers 108,7 °C. Le modèle s'arrête là." : " Le mélange s'appauvrit en éthanol, qui s'évapore plus facilement : sa température d'ébullition monte."), M.pure ? "ok" : "warn");
    }
    k.draw(render);
    var lp = k.loop(function(dt){ st.T += dt; var M = model(); st.zoom += (st.ztgt - st.zoom) * Math.min(1, dt * 2.5); if (Math.abs(st.ztgt - st.zoom) < 0.002) st.zoom = st.ztgt;
      if (st.play && !st.drag){
        if (st.wait > 0) st.wait -= dt;
        else if (st.v < M.vStop) st.v = Math.min(M.vStop, st.v + dt);
        else { st.hold += dt; if (demo.on && st.hold > 3.6){ sb.set(DEMO[(DEMO.indexOf(sb.value) + 1) % DEMO.length]); restart(); } }
        st.u = uOf(M, st.v); }
      tc.set(st.u * 100); render(); });
    lp.play();
  }
});

/* ---------- 3 · Chromatographie ---------- */
var RFD = {
  eau:{n:"Eau", rf:{jaune:0.80, rouge:0.55, bleu:0.25}},
  mix:{n:"Eau + éthanol (1 : 1)", rf:{jaune:0.90, rouge:0.70, bleu:0.45}},
  eth:{n:"Éthanol", rf:{jaune:0.95, rouge:0.85, bleu:0.65}}
};
var ENC = [
  {id:"vert", n:"Feutre vert", comp:["jaune","bleu"]},
  {id:"violet", n:"Feutre violet", comp:["rouge","bleu"]},
  {id:"noir", n:"Feutre noir", comp:["jaune","rouge","bleu"]},
  {id:"orange", n:"Feutre orange", comp:["jaune","rouge"]},
  {id:"inc", n:"Encre inconnue", comp:["jaune","rouge"]}
];
var CC = {jaune:"#e8c20a", rouge:"#d33a2c", bleu:"#2058d6"};
SFA.sim({
  id:"c3-c01-chromato", ch:"c01", tag:"Mesure",
  titre:"Chromatographie : fais monter le solvant et mesure Rf",
  resume:"Un solvant monte dans le papier et entraîne les colorants plus ou moins vite : mesure le rapport frontal.",
  but:"Fais monter le front du solvant. Mesure la distance parcourue par une tache et par le solvant, calcule Rf, puis identifie l'encre inconnue en la comparant aux autres.",
  aRetenir:"Rf = distance parcourue par la tache ÷ distance parcourue par le solvant (depuis la ligne de dépôt). Rf ne dépend pas de la hauteur atteinte par le front, mais du colorant, du solvant et du papier : c'est une carte d'identité.",
  piege:"Les distances se mesurent à partir de la ligne de dépôt, pas du bas du papier. Et deux taches de même couleur ne sont pas forcément le même colorant : compare les Rf avec le même solvant.",
  build:function(k,S){
    var c = k.canvas(340);
    var sv = k.select("Solvant", Object.keys(RFD).map(function(i){return [i,RFD[i].n];}), "eau");
    var fr = k.slider("Distance parcourue par le solvant", 0, 8, 0.5, 6, "cm");
    var en = k.select("Encre à mesurer", ENC.map(function(e){return [e.id,e.n];}), "noir");
    var col = k.select("Tache à mesurer", [["jaune","jaune"],["rouge","rouge"],["bleu","bleu"]], "rouge");
    var ro = k.readouts(["Distance du solvant","Distance de la tache","Rf"]);
    var rv = k.toggle("Révéler la composition de l'inconnue", false);
    var nt = k.note("","");
    k.draw(function(){
      c.clear(); var W=c.W, H=c.H, g=c.ctx, rf=RFD[sv.value].rf;
      var top=26, bot=H-40, cm=(bot-top)/10, y0=bot-1.5*cm, left=44, sw=(W-left-10)/ENC.length;
      rr(c,left-4,top,W-left-6,bot-top,"#fbf7ec","#d8cfb8",1.5,4);
      // règle
      for(var i=0;i<=10;i++){ var yy=bot-i*cm; D.line(c,left-10,yy,left-4,yy,P.grey,1); if(i%2===0) T(c,String(i),left-18,yy,{size:12,color:P.grey}); }
      T(c,"cm",14,top-10,{size:12,color:P.grey});
      D.line(c,left-4,y0,W-6,y0,P.grey,1.2,[4,3]); T(c,"dépôt",left+14,y0+10,{size:12,color:P.grey});
      var yf=y0-fr.value*cm; D.line(c,left-4,yf,W-6,yf,P.acc,2); T(c,"front",W-24,yf-9,{size:12,color:P.acc});
      var cur=ENC.filter(function(e){return e.id===en.value;})[0];
      ENC.forEach(function(e,j){
        var cx=left+sw*(j+0.5);
        if (e.id==="inc"&&false) return;
        g.save(); g.fillStyle="#2f3b4d"; g.beginPath(); g.arc(cx,y0,3,0,6.3); g.fill(); g.restore();
        e.comp.forEach(function(cl){
          var d=rf[cl]*fr.value, y=y0-d*cm;
          g.save(); g.fillStyle=CC[cl]; g.globalAlpha=0.85; g.beginPath(); g.ellipse(cx,y,Math.min(15,sw*0.28),5+fr.value*0.4,0,0,6.3); g.fill(); g.restore();
        });
        T(c,e.id==="inc"?"?":e.n.replace("Feutre ",""),cx,bot+14,{size:12,color:e.id==="inc"?P.red:P.ink});
      });
      // repère de la tache mesurée
      var dm=rf[col.value]*fr.value, ym=y0-dm*cm;
      if (cur.comp.indexOf(col.value)>=0){ var j=ENC.indexOf(cur), cx=left+sw*(j+0.5);
        g.save(); g.strokeStyle=P.ink; g.lineWidth=1.5; g.setLineDash([3,3]); g.beginPath(); g.moveTo(left-4,ym); g.lineTo(cx-12,ym); g.stroke(); g.restore(); }
      T(c,"Solvant : "+RFD[sv.value].n,left+4,H-8,{size:12,color:P.grey,align:"left"});
      var has=cur.comp.indexOf(col.value)>=0;
      ro.set(0,F(fr.value,1)+" cm");
      ro.set(1,has?F(dm,2)+" cm":"pas de tache");
      ro.set(2,has&&fr.value>0?F(dm/fr.value,2):"—");
      if (!has) nt.set("Cette encre ne contient pas de colorant "+col.value+" : choisis une autre tache.","warn");
      else if (fr.value===0) nt.set("Le solvant n'a pas encore bougé : fais-le monter.","warn");
      else nt.set("Rf = "+F(dm,2)+" ÷ "+F(fr.value,1)+" = <b>"+F(dm/fr.value,2)+"</b>. Change la distance du solvant : Rf ne bouge pas. Change de solvant : il change.","ok");
      if (rv.value){ nt.set(nt.el.innerHTML+"<br><b>Composition de l'inconnue :</b> "+ENC[4].comp.join(" + ")+" → elle est identique au feutre orange.","ok"); }
    });
  }
});

/* ---------- 4 · Distillation fractionnée ---------- */
SFA.sim({
  id:"c3-c01-distillation", ch:"c01", tag:"Original",
  titre:"Distillation fractionnée eau – éthanol",
  resume:"Chauffe un mélange eau-éthanol et recueille cinq fractions : la première est la plus riche en éthanol.",
  but:"Choisis la teneur en éthanol du mélange puis lance le chauffage. Regarde la température en tête de colonne et la composition de chaque tube recueilli.",
  aRetenir:"Le liquide qui bout le plus facilement (éthanol, 78 °C) passe en premier, mais jamais de façon parfaitement pure : on recueille des fractions successives de plus en plus riches en eau. La température en tête monte pendant que le mélange s'appauvrit en éthanol.",
  piege:"Une distillation simple ne donne pas de l'éthanol pur : il reste de l'eau dans la première fraction (limite vers 96 % en réalité). Modèle simplifié : proportions en volume, valeurs qualitatives mais de bon ordre de grandeur.",
  build:function(k,S){
    var c = k.canvas(370);
    var ph0 = k.slider("Éthanol dans le mélange de départ", 10, 70, 5, 30, "%");
    var sp = k.slider("Vitesse de la simulation", 1, 4, 1, 2, "×");
    var ro = k.readouts(["Température en tête","Dans le ballon","Distillat recueilli","Éthanol du tube 1"]);
    var nt = k.note("Lance le chauffage, puis compare la couleur et le pourcentage des tubes.","");
    var V0=200, alpha=7, st;
    function H0(){ return c.H-4; }
    function yOf(x){ return Math.min(0.96, alpha*x/(1+(alpha-1)*x)); }
    function bp(x){ return 100-22*(1-Math.pow(1-x,3)); }
    function init(){ var e=V0*ph0.value/100; st={E:e, V:V0, col:0, tubes:[0,0,0,0,0], vol:[0,0,0,0,0], done:false, head:bp(ph0.value/100)}; }
    init();
    function step(dv){ var x=st.E/st.V, y=yOf(x); if(dv>st.V-5) dv=st.V-5; if(dv<=0){st.done=true;return;}
      var ti=Math.min(4,Math.floor(st.col/20)); st.tubes[ti]+=y*dv; st.vol[ti]+=dv; st.E-=y*dv; st.V-=dv; st.col+=dv; st.head=bp(x); }
    var lp = k.loop(function(dt){ if(st.done){ lp.pause(); return; }
      var tot=4*dt*sp.value, n=Math.ceil(tot/0.25); for(var i=0;i<n;i++){ step(tot/n); if(st.col>=100){ st.done=true; break; } }
      k.redraw(); if(st.done) lp.pause(); });
    k.button("Chauffer / pause", function(){ if(st.done) return; if(lp.running) lp.pause(); else lp.play(); }, true);
    k.button("Recommencer", function(){ lp.pause(); init(); });
    ph0.el.addEventListener("input", function(){ lp.pause(); init(); k.redraw(); });
    k.draw(function(){
      c.clear(); CH.bg(c,H0()); var W=c.W,H=c.H,g=c.ctx, tt=Date.now()/1000;
      var x=st.V>0?st.E/st.V:0, run=lp.running&&!st.done;
      var br=Math.min(44,W*0.11), bx=W*0.15, by=H*0.66, ny=H*0.2, top=ny-4;
      CH.title(c,"Distillation fractionnée · eau + éthanol");
      // plaque chauffante + flamme
      CH.rr(c,bx-br-8,by+br+4,2*br+16,14,"#5b6677",null,0,5);
      if(run){ for(var f=0;f<5;f++){ var fx=bx-br*.6+f*br*.3, fh=7+4*Math.sin(tt*14+f*2); g.fillStyle="rgba(244,160,40,.9)"; g.beginPath(); g.moveTo(fx-4,by+br+4); g.quadraticCurveTo(fx,by+br+4-fh*1.6,fx+4,by+br+4); g.fill(); } D.glow(c,bx,by+br,br*1.3,P.orange,.4); }
      // ballon à fond rond
      g.save(); g.beginPath(); g.arc(bx,by,br,0,6.2832); g.moveTo(bx-br*.28,by-br*.95); g.lineTo(bx-br*.28,top); g.moveTo(bx+br*.28,by-br*.95); g.lineTo(bx+br*.28,top);
      g.strokeStyle="#6b7a90"; g.lineWidth=2.4; g.stroke(); g.restore();
      var lvl=st.V/V0; g.save(); g.beginPath(); g.arc(bx,by,br-1.5,0,6.2832); g.clip(); var gr=g.createLinearGradient(0,by-br,0,by+br); gr.addColorStop(0,"rgba(150,125,225,"+(0.3+0.4*x).toFixed(2)+")"); gr.addColorStop(1,"rgba(110,90,200,"+(0.45+0.4*x).toFixed(2)+")"); g.fillStyle=gr; g.fillRect(bx-br,by+br-2*br*lvl*.9,2*br,2*br); 
      if(run){ for(var q=0;q<7;q++){ var ph=(tt*1.4+q*.37)%1; CH.circ(c,bx+Math.sin(q*5.1)*br*.6,by+br*.8-ph*br*1.4*lvl,1.8+q%3,"rgba(255,255,255,.7)"); } } g.restore();
      D.text(c,"ballon : "+F(st.V,0)+" mL",bx,by+br+30,{size:11.5,color:"#4b586a"});
      // thermomètre dans le col
      var tx=bx+br*.05; var th=Math.max(0,Math.min(1,(st.head-70)/35)); CH.rr(c,tx-3,top-16,6,50,"#fff","#8a95a3",1.2,3); CH.rr(c,tx-1.6,top+34-th*46,3.2,th*46,P.red,null,0,2);
      D.label(c,F(st.head,1)+" °C",tx,top-28,{color:P.red,size:12.5});
      // tuyau + condenseur de Liebig
      var cx0=bx+br*.28, cx1=W*0.62, cy1=H*0.4; D.line(c,cx0,ny,W*.3,ny,"#6b7a90",3);
      var ux=W*.3, uy=ny, dx=cx1-ux, dy=cy1-uy; g.save(); g.translate(ux,uy); g.rotate(Math.atan2(dy,dx)); var L=Math.hypot(dx,dy);
      CH.rr(c,0,-9,L,18,"rgba(120,190,240,.45)","#6b7a90",2,6); D.line(c,0,0,L,0,"#6b7a90",2.4);
      for(var w=0;w<6;w++){ var wx=((tt*40+w*L/6)%L); if(run) D.arrow(c,wx,5.5,wx+8,5.5,"rgba(255,255,255,.9)",1.4); }
      g.restore(); D.label(c,"condenseur (eau froide)",(ux+cx1)/2+30,(uy+cy1)/2-34,{size:10.5,color:"#4b586a"});
      if(run){ for(var v=0;v<L*.9;v+=L*.2){ var pv=((tt*0.5+v/L)%1); } }
      // tubes à essai
      var tx0=W*.34, avail=W-tx0-8, tw=Math.min(40,avail/5-6), gap=(avail-5*tw)/4, tyy=H*.5, th2=H*.36, ti=Math.min(4,Math.floor(st.col/20));
      for(var i=0;i<5;i++){ var xx=tx0+i*(tw+gap), v=st.vol[i], e=v>0?st.tubes[i]/v:0, hh=th2*Math.min(1,v/20);
        CH.glass(c,xx,tyy,tw,th2,0,"#fff",{taper:2,round:tw/2-2});
        if(v>0){ g.save(); CH.rr(c,xx+2,tyy+th2-hh-1,tw-4,hh,"rgba("+Math.round(150-60*e)+","+Math.round(130-50*e)+",230,"+(0.25+0.65*e).toFixed(2)+")",null,0,4); g.restore(); }
        D.text(c,v>0?Math.round(e*100)+" %":"—",xx+tw/2,tyy+th2+12,{size:12,color:v>0?P.violet:P.grey,weight:800});
        D.text(c,String(i+1),xx+tw/2,tyy-9,{size:11.5,color:i===ti&&run?P.mat:P.grey}); }
      // gouttes
      if(run&&st.col<100){ var dxp=tx0+ti*(tw+gap)+tw/2, ph2=(tt*2.2)%1, sy=cy1+4+ph2*(tyy+10-cy1-4); D.line(c,cx1,cy1+9,dxp,cy1+16,"#6b7a90",2.4); CH.circ(c,dxp,cy1+16+ph2*(tyy-cy1-12),2.8,"rgba(150,125,225,.95)"); }
      CH.cap(c,"tubes de 20 mL (violet = éthanol)",W*.66,H-8);
      ro.set(0,F(st.head,1)+" °C"); ro.set(1,F(st.V,0)+" mL ("+F(x*100,0)+" % éth.)"); ro.set(2,F(st.col,0)+" mL");
      ro.set(3,st.vol[0]>0?F(st.tubes[0]/st.vol[0]*100,0)+" %":"—");
      if (st.done) nt.set("Terminé : le tube 1 contient "+F(st.tubes[0]/st.vol[0]*100,0)+" % d'éthanol, le tube 5 seulement "+F(st.tubes[4]/Math.max(st.vol[4],1e-9)*100,0)+" %. La température en tête est montée jusqu'à "+F(st.head,0)+" °C.","ok");
    });
  }
});
})();
