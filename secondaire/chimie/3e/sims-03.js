/* Chapitre 3 · Isotopes et masse atomique */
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
var EL = [null,["H","hydrogène"],["He","hélium"],["Li","lithium"],["Be","béryllium"],["B","bore"],["C","carbone"],["N","azote"],["O","oxygène"],["F","fluor"],["Ne","néon"],["Na","sodium"],["Mg","magnésium"],["Al","aluminium"],["Si","silicium"],["P","phosphore"],["S","soufre"],["Cl","chlore"],["Ar","argon"],["K","potassium"],["Ca","calcium"]];
var STAB = [null,[1,2],[3,4],[6,7],[9],[10,11],[12,13],[14,15],[16,17,18],[19],[20,21,22],[23],[24,25,26],[27],[28,29,30],[31],[32,33,34,36],[35,37],[36,38,40],[39,41],[40,42,43,44,46]];
function nota(A,Z){ return "<sup>"+A+"</sup><sub>"+Z+"</sub>"+EL[Z][0]; }

/* ---------- 1 · Carte des nucléides ---------- */
SFA.sim({
  id:"c3-c03-carte", ch:"c03", tag:"Classique",
  titre:"Carte des noyaux : où sont les isotopes stables ?",
  resume:"Clique sur la carte (protons en ordonnée, neutrons en abscisse) : seuls certains noyaux sont stables.",
  but:"Clique sur une case (ou règle les curseurs). Repère la notation du noyau, les isotopes du même élément (même ligne) et la zone de stabilité.",
  aRetenir:"Des isotopes ont le même nombre de protons Z (même ligne) mais un nombre de neutrons différent. Ils ont les mêmes propriétés chimiques. Pour les petits noyaux, les noyaux stables ont à peu près autant de neutrons que de protons (N ≈ Z) ; une case non stable correspond à un noyau radioactif ou qui n'existe pas.",
  piege:"Z identifie l'élément, A ne l'identifie pas : le carbone 12 et le carbone 14 sont le même élément. Ne confonds pas Z (protons) et A (nombre de masse = protons + neutrons).",
  build:function(k,S){
    var c = k.canvas(370);
    var zs = k.slider("Protons Z", 1, 20, 1, 6, "");
    var ns = k.slider("Neutrons N", 0, 24, 1, 6, "");
    var ro = k.readouts(["Noyau","Élément","Protons / neutrons","Statut"]);
    var nt = k.note("","");
    var L=34, B=30, Tt=20, Rr=8;
    function geom(){ var cs=Math.min((c.W-L-Rr-18)/25,(c.H-B-Tt)/20); return {cs:cs}; }
    c.pointer(function(type,pt){ if(type==="up"||type==="move") return; var g=geom(); var n=Math.floor((pt.x-L)/g.cs), z=20-Math.floor((pt.y-Tt)/g.cs); if(n>=0&&n<=24&&z>=1&&z<=20){ ns.set(n); zs.set(z); k.redraw(); } });
    k.draw(function(){
      c.clear(); var g=geom(), cs=g.cs, ctx=c.ctx, Z=zs.value, N=ns.value;
      for(var z=1;z<=20;z++){ for(var n=0;n<=24;n++){ var st=STAB[z].indexOf(z+n)>=0, x=L+n*cs, y=Tt+(20-z)*cs;
        ctx.fillStyle=st?"#2e6b55":"#eef1f5"; ctx.fillRect(x+0.5,y+0.5,cs-1,cs-1); } }
      // ligne N = Z
      D.line(c,L+cs,Tt+20*cs,L+20.5*cs,Tt+0.5*cs,P.amber,1.5,[4,3]);
      ctx.font="600 11px Mulish, system-ui"; ctx.fillStyle="#5f6b7a"; ctx.textAlign="center"; ctx.textBaseline="top";
      for(n=0;n<=24;n+=4) ctx.fillText(String(n),L+(n+0.5)*cs,Tt+20*cs+4);
      ctx.textAlign="right"; ctx.textBaseline="middle"; for(z=2;z<=20;z+=2) ctx.fillText(String(z),L-4,Tt+(20-z+0.5)*cs);
      T(c,"neutrons N →",L+12.5*cs,Tt+20*cs+20,{size:12,color:P.ink});
      T(c,"Z",L-12,Tt-9,{size:12,color:P.ink});
      D.label(c,"N = Z",L+14*cs,Tt+5.5*cs,{size:10.5,color:P.amber});
      ctx.fillStyle="rgba(194,106,12,.13)"; ctx.fillRect(L,Tt+(20-Z)*cs,25*cs,cs);
      for(var zz=1;zz<=20;zz+=1){ if(zz%2===1&&zz!==Z) continue; ctx.font=(zz===Z?"800 ":"600 ")+"10px Mulish, system-ui"; ctx.fillStyle=zz===Z?P.amber:"#8a95a3"; ctx.textAlign="left"; ctx.textBaseline="middle"; if(zz===Z||zz%2===0) ctx.fillText(EL[zz][0],L+25*cs+3,Tt+(20-zz+0.5)*cs); }
      ctx.strokeStyle=P.red; ctx.lineWidth=2.5; ctx.strokeRect(L+N*cs,Tt+(20-Z)*cs,cs,cs);
      var A=Z+N, stable=STAB[Z].indexOf(A)>=0;
      ro.set(0,nota(A,Z)); ro.set(1,EL[Z][1]); ro.set(2,Z+" p / "+N+" n"); ro.set(3,stable?"stable":"instable ou inexistant");
      nt.set("<b>"+EL[Z][1].charAt(0).toUpperCase()+EL[Z][1].slice(1)+"-"+A+"</b> : "+(stable?"isotope stable. ":"pas d'isotope stable naturel avec ce nombre de neutrons. ")+"Isotopes stables de cet élément : "+STAB[Z].map(function(a){return EL[Z][0]+"-"+a;}).join(", ")+". (Vert = noyau stable ; pointillé = N = Z.)", stable?"ok":"warn");
    });
  }
});

/* ---------- 2 · Masse atomique moyenne : la balance ---------- */
var ISO = {
  cl:{n:"Chlore", s:"Cl", m:[35,37], a:75.8, tab:35.45},
  cu:{n:"Cuivre", s:"Cu", m:[63,65], a:69.2, tab:63.55},
  br:{n:"Brome", s:"Br", m:[79,81], a:50.7, tab:79.90},
  b:{n:"Bore", s:"B", m:[10,11], a:19.9, tab:10.81},
  li:{n:"Lithium", s:"Li", m:[6,7], a:7.6, tab:6.94}
};
SFA.sim({
  id:"c3-c03-balance", ch:"c03", tag:"Modèle",
  titre:"La masse atomique, c'est une moyenne : la balance isotopique",
  resume:"Un échantillon de 100 atomes posé sur une balance à fléau graduée en masse : le point d'équilibre est la masse atomique moyenne.",
  but:"Chaque bille est un atome, posée sur la règle à la graduation de sa masse (35 u ou 37 u pour le chlore). Change l'abondance de l'isotope léger (curseur ou barre colorée) : le fléau penche, puis le pivot glisse jusqu'au point d'équilibre, qui donne la masse atomique moyenne. Tu peux aussi déplacer le pivot toi-même et chercher l'équilibre.",
  aRetenir:"Masse atomique moyenne = (abondance₁ × m₁) + (abondance₂ × m₂) avec des abondances exprimées en fractions de 1. Elle est comprise entre les masses des isotopes et n'est en général pas un nombre entier : elle penche vers l'isotope le plus abondant.",
  piege:"Le chlore ne contient pas d'atome de masse 35,5 : aucun atome n'a cette masse. C'est une moyenne sur un grand nombre d'atomes. Ici on utilise les nombres de masse (35 et 37) comme masses des isotopes : l'écart avec la valeur du tableau est inférieur à 0,1 u. Sur la balance, chaque atome compte pour un même poids et sa position sur la règle représente sa masse : c'est un modèle de calcul de moyenne, pas une pesée d'atomes.",
  build:function(k,S){
    var D = LABC, c = k.canvas(500, {studio:true});
    D.adapt(c, function(w){ return w < 520 ? (w >= 440 ? 502 : 492) : 500; });
    var KEYS = Object.keys(ISO), C1 = "#4f78b8", C2 = "#c0645a";
    var st = {xf:null, th:0, om:0, follow:true, fdel:0, drag:null, T:0, dt:0, hint:true, a0:null, M0:null}, G = {};
    function stop(){ demo.stop(); }
    var el = k.select("Élément", KEYS.map(function(i){ return [i, ISO[i].n + " (" + ISO[i].m[0] + " et " + ISO[i].m[1] + ")"]; }), "cl", function(){ stop(); sl.set(ISO[el.value].a); st.follow = true; st.fdel = 0; st.xf = null; });
    var sl = k.slider("Abondance de l'isotope léger", 0, 100, 0.1, 75.8, "%", function(){ stop(); st.follow = true; st.fdel = 1.0; });
    k.button("Valeur naturelle", function(){ stop(); sl.set(ISO[el.value].a); st.follow = true; st.fdel = 1.0; }, true);
    var demo = D.demo(k, function(){ el.set("cl"); st.dt = 0; demoStart(); });
    var ro = k.readouts(["Masse moyenne", "Valeur du tableau", "Écart", "Isotope dominant"]);
    var nt = k.note("", "");
    function fx(v, d){ var t = (Math.round(v * Math.pow(10, d) + (v < 0 ? -1e-7 : 1e-7)) / Math.pow(10, d)).toFixed(d); if (/^-0[.,]?0*$/.test(t)) t = t.slice(1); return t.replace(".", ",").replace("-", "−"); }
    function meanOf(a){ var e = ISO[el.value]; return a / 100 * e.m[0] + (1 - a / 100) * e.m[1]; }
    function mean(){ return meanOf(sl.value); }
    function inR(R, pt){ return R && pt.x >= R.x && pt.x <= R.x + R.w && pt.y >= R.y && pt.y <= R.y + R.h; }
    /* démonstration : on part d'une abondance éloignée, à l'équilibre ; l'abondance change, pivot bloqué : le fléau penche ; puis le pivot glisse */
    function startA(){ var a = ISO[el.value].a; return Math.max(5, Math.min(85, a > 50 ? a - 35 : a + 35)); }
    function demoStart(){ st.a0 = startA(); sl.set(st.a0); st.M0 = meanOf(st.a0); st.xf = st.M0; st.th = 0; st.om = 0; st.follow = false; }
    demoStart();
    c.pointer(function(type, pt){
      var onF = inR(G.fulc, pt), onB = inR(G.bar, pt);
      if (type === "move"){ c.cv.style.cursor = st.drag ? "grabbing" : onF ? "grab" : onB ? "ew-resize" : "default"; return; }
      if (type === "down"){ if (onF){ stop(); st.drag = "f"; st.follow = false; st.hint = false; } else if (onB){ stop(); st.drag = "b"; st.follow = true; st.fdel = 1.0; } }
      if (type === "drag" && st.drag){ var e = ISO[el.value];
        if (st.drag === "f"){ var v = G.inv(pt.x); v = D.clamp(v, e.m[0], e.m[1]); if (Math.abs(v - mean()) < 0.012) v = mean(); st.xf = v; }
        else { sl.set(Math.round(D.clamp((pt.x - G.bar.x) / G.bar.w, 0, 1) * 1000) / 10); st.fdel = 1.0; }
        render(); }
      if (type === "up") st.drag = null;
    });
    /* tas d'atomes : rangées qui raccourcissent d'une bille toutes les trois rangées */
    function heap(n, rb, w){ var pos = [], N0 = Math.max(4, Math.floor(w / (2 * rb))), j = 0, cnt = 0;
      while (cnt < n){ var cap = Math.max(1, N0 - Math.floor(j / 3)), take = Math.min(cap, n - cnt);
        for (var q = 0; q < take; q++) pos.push([(q - (take - 1) / 2) * 2 * rb, -rb - j * rb * 1.72]);
        cnt += take; j++; }
      return pos; }
    /* rayon des billes : le plus grand pour lequel un tas de 100 atomes tient sous l'étiquette (le même pour les deux plateaux, quelle que soit l'abondance) */
    function heapR(w, hmax){ for (var rb = 6.2; rb > 3; rb -= 0.1){ var H0 = heap(100, rb, w); if (-H0[99][1] + rb <= hmax) return rb; } return 3; }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 520, wide = W >= 440, dk = D.dk(ctx), e = ISO[el.value], m1 = e.m[0], m2 = e.m[1], a = sl.value / 100, M = mean(), i;
      if (st.xf === null) st.xf = M;
      var n1 = Math.round(sl.value), n2 = 100 - n1, bal = Math.abs(st.xf - M) < 0.006 && Math.abs(st.th) < 0.012, moving = st.follow && st.fdel <= 0 && Math.abs(st.xf - M) >= 0.006 || st.drag === "f" || (demo.on && st.dt > 2.6 && st.dt < 4.6);
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- carte du haut : un seul chiffre-clé ---- */
      var hh = wide ? 70 : 64, big = "M = " + fx(M, 2) + " u", small = fx(sl.value, 1) + " % de " + e.s + "-" + m1 + " et " + fx(100 - sl.value, 1) + " % de " + e.s + "-" + m2;
      D.head(ctx, 10, 10, W - 20, hh, big, small, {bs:wide ? 26 : 22, ss:wide ? 14 : 12.5});
      var en = e.n.toLowerCase(), ens = wide ? 17 : 14;
      if (D.tw(ctx, big, wide ? 26 : 22, 800) + D.tw(ctx, en, ens, 800) + 60 < W) D.T(ctx, en, W - 26, 10 + hh * 0.38, {s:ens, w:800, a:"right", c:D.BLUE});
      /* ---- balance à fléau ---- */
      var by0 = 10 + hh + 10, bh0 = mob ? 296 : 290; D.card(ctx, 10, by0, W - 20, bh0, {fill:"rgba(255,255,255,.9)"});
      var lo = m1 - 0.4, hi = m2 + 0.4, x0 = 30, x1 = W - 30;
      function X(v){ return x0 + (v - lo) / (hi - lo) * (x1 - x0); }
      G.inv = function(px){ return lo + (px - x0) / (x1 - x0) * (hi - lo); };
      var bench = by0 + bh0 - 32, baseH = 16, colTop = bench - baseH - 2 - 42, pyv = colTop - 14, pxv = X(st.xf);
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "#2c3849" : D.lin(ctx, 0, bench - 4, 0, bench + 4, [[0, "#c9d1dc"], [1, "#aab4c2"]]); D.rr(ctx, x0 - 6, bench - 3, x1 - x0 + 12, 7, 3); ctx.fill(); });
      D.shadow(ctx, pxv, bench + 3, 44, 5, 0.25);
      D.box(ctx, pxv - 38, bench - baseH - 2, 76, baseH, "#c3cad4", 5);
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, pxv - 5, 0, pxv + 5, 0, dk ? [[0, "#3a4658"], [0.5, "#8a97aa"], [1, "#2c3849"]] : [[0, "#8d97a5"], [0.5, "#f3f5f8"], [1, "#7d8796"]]); ctx.fillRect(pxv - 5, colTop, 10, bench - baseH - 2 - colTop); });
      /* fléau gradué : chiffres dans la moitié haute, traits depuis le bas */
      var th = st.th, bTh = 22, sep = (x1 - x0) / (hi - lo);
      ctx.save(); ctx.translate(pxv, pyv); ctx.rotate(th);
      var bl = X(lo) - pxv - 6, br = X(hi) - pxv + 6;
      D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(15,27,45,.25)"; ctx.shadowBlur = 6; ctx.shadowOffsetY = 3;
        ctx.fillStyle = D.lin(ctx, 0, -bTh, 0, 0, dk ? [[0, "#5d6b80"], [0.45, "#3a4658"], [1, "#253041"]] : [[0, "#f7f9fb"], [0.45, "#d8dee6"], [1, "#b3bcc8"]]); D.rr(ctx, bl, -bTh, br - bl, bTh, 4); ctx.fill(); ctx.restore();
        ctx.strokeStyle = dk ? "rgba(150,180,230,.3)" : "rgba(19,35,58,.3)"; ctx.lineWidth = 1; D.rr(ctx, bl, -bTh, br - bl, bTh, 4); ctx.stroke(); });
      for (var v = Math.ceil(lo * 10); v <= Math.floor(hi * 10); v++){ var vx = X(v / 10) - pxv, mj = v % 10 === 0, md = v % 5 === 0;
        D.line(ctx, [[vx, 0], [vx, -(mj ? 8 : md ? 5.5 : 3.5)]], "rgba(19,35,58," + (mj ? 0.8 : 0.45) + ")", mj ? 1.4 : 1); }
      for (v = Math.ceil(lo); v <= hi; v++) D.T(ctx, String(v), X(v) - pxv, -bTh + 7.5, {s:11.5, w:800, c:D.INK});
      [[m1, n1, C1], [m2, n2, C2]].forEach(function(g){ var gx = X(g[0]) - pxv, cw = Math.min(150, sep * 0.95), rb = heapR(cw - 10, pyv - bTh - 11 - by0 - 36), gy = -bTh - 2; g.top = -bTh - 11;
        D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(160,190,230,.14)" : D.lin(ctx, 0, gy - 10, 0, gy, [[0, "rgba(236,241,247,.95)"], [1, "rgba(196,206,219,.95)"]]); ctx.beginPath(); ctx.moveTo(gx - cw / 2, gy - 9); ctx.lineTo(gx + cw / 2, gy - 9); ctx.lineTo(gx + cw / 2 - 6, gy); ctx.lineTo(gx - cw / 2 + 6, gy); ctx.closePath(); ctx.fill();
          ctx.strokeStyle = dk ? "rgba(150,180,230,.35)" : "rgba(19,35,58,.35)"; ctx.lineWidth = 1.2; ctx.stroke(); });
        heap(g[1], rb, cw - 10).forEach(function(p2){ D.ball(ctx, gx + p2[0], gy - 9 + p2[1] + 1, rb, g[2]); g.top = Math.min(g.top, gy - 9 + p2[1] - rb); }); G["top" + g[0]] = g.top; });
      ctx.restore();
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, 0, pyv, 0, colTop + 2, dk ? [[0, "#8a97aa"], [1, "#3a4658"]] : [[0, "#5f6b7a"], [1, "#2e3540"]]); ctx.beginPath(); ctx.moveTo(pxv, pyv); ctx.lineTo(pxv + 9, colTop + 2); ctx.lineTo(pxv - 9, colTop + 2); ctx.closePath(); ctx.fill(); });
      G.fulc = {x:pxv - 40, y:colTop - 18, w:80, h:bench - colTop + 18};
      [[m1, n1, C1], [m2, n2, C2]].forEach(function(g){ var t1 = e.s + "-" + g[0] + " · " + g[1] + " atome" + (g[1] > 1 ? "s" : ""), lw = D.tagW(ctx, t1, {s:11.5}), gx0 = X(g[0]) - pxv, gt = G["top" + g[0]], gx = pxv + gx0 * Math.cos(th) - gt * Math.sin(th), ly = pyv + gx0 * Math.sin(th) + gt * Math.cos(th) - 15;
        D.tag(ctx, t1, D.clamp(gx, 10 + lw / 2 + 4, W - 10 - lw / 2 - 4), Math.max(by0 + 14, ly), {s:11.5, c:g[2]}); });
      var ptxt = bal ? "équilibre : pivot à " + fx(M, 2) + " u" : moving ? "le pivot glisse…" : "le fléau penche", pw2 = D.tagW(ctx, ptxt, {s:12.5});
      D.tag(ctx, ptxt, D.clamp(pxv, 14 + pw2 / 2, W - 14 - pw2 / 2), bench + 17, {s:12.5, c:bal ? D.GREEN : moving ? D.ORANGE : D.RED});
      if (st.hint && !demo.on && !bal){ var ht = "↔ glisse le pivot", rt = pxv < W / 2; D.T(ctx, ht, rt ? pxv + 44 : pxv - 44, bench - baseH - 9, {s:11, w:700, c:D.MUT, a:rt ? "left" : "right"}); }
      /* ---- barre d'abondance + calcul ---- */
      var cy0 = by0 + bh0 + 10, ch0 = H - cy0 - 10; D.card(ctx, 10, cy0, W - 20, ch0);
      var bx = 26, bw = W - 52, byy = cy0 + 26, bhh = 12, sx = bx + bw * a;
      G.bar = {x:bx, y:byy - 14, w:bw, h:bhh + 24};
      D.T(ctx, e.s + "-" + m1 + " : " + fx(sl.value, 1) + " %", bx, cy0 + 13, {s:12, w:800, c:C1, a:"left"});
      D.T(ctx, e.s + "-" + m2 + " : " + fx(100 - sl.value, 1) + " %", bx + bw, cy0 + 13, {s:12, w:800, c:C2, a:"right"});
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, bx, byy, bw, bhh, 6); ctx.clip(); ctx.fillStyle = C1; ctx.fillRect(bx, byy, sx - bx, bhh); ctx.fillStyle = C2; ctx.fillRect(sx, byy, bx + bw - sx, bhh); ctx.restore(); });
      D.grip(ctx, sx, byy + bhh / 2, D.INK, 7.5);
      var f1 = "M = " + fx(a, 3) + " × " + m1 + " + " + fx(1 - a, 3) + " × " + m2 + " = " + fx(M, 2) + " u", fs = wide ? 15 : 13;
      while (fs > 11 && D.tw(ctx, f1, fs, 800) > W - 44) fs -= 0.5;
      D.T(ctx, f1, W / 2, byy + bhh + 20, {s:fs, w:800, c:D.INK});
      var gl2 = fx(sl.value, 1) + " % ≈ " + n1 + " atome" + (n1 > 1 ? "s" : "") + " sur 100 · tableau : " + fx(e.tab, 2) + " u", gls = 11.5; while (gls > 11 && D.tw(ctx, gl2, gls, 600) > W - 40) gls -= 0.5;
      D.T(ctx, gl2, W / 2, byy + bhh + 40, {s:gls, w:600, c:D.MUT});
      /* ---- lectures ---- */
      ro.set(0, fx(M, 2) + " u"); ro.set(1, fx(e.tab, 2) + " u"); ro.set(2, (M - e.tab >= 0 ? "+" : "") + fx(M - e.tab, 2) + " u");
      ro.set(3, a > 0.5 ? e.s + "-" + m1 + " domine" : a < 0.5 ? e.s + "-" + m2 + " domine" : "égalité");
      nt.set("M = " + fx(a, 3) + " × " + m1 + " + " + fx(1 - a, 3) + " × " + m2 + " = <b>" + fx(M, 2) + " u</b>, entre " + m1 + " u et " + m2 + " u, plus près de l'isotope le plus abondant. Valeur du tableau pour " + e.n.toLowerCase() + " : " + fx(e.tab, 2) + " u (abondance naturelle de " + e.s + "-" + m1 + " : " + fx(e.a, 1) + " %)." + (bal ? "" : " Le pivot n'est pas au point d'équilibre : le fléau penche du côté où il y a le plus d'atomes « en levier »."), bal ? "ok" : "warn");
    }
    k.draw(render);
    var lp = k.loop(function(dt){ st.T += dt; var e = ISO[el.value], M;
      if (demo.on){ st.dt += dt; var tEnd = el.value === "cl" ? 9.6 : 8.6;
        if (st.dt >= 0.3 && st.dt < 0.8) sl.set(Math.round((st.a0 + (e.a - st.a0) * D.ease((st.dt - 0.3) / 0.5)) * 10) / 10);
        else if (st.dt >= 0.8 && Math.abs(sl.value - e.a) > 0.01) sl.set(e.a);
        if (st.dt < 2.6) st.xf = st.M0; else st.xf = D.lerp(st.M0, mean(), D.ease((st.dt - 2.6) / 2));
        if (st.dt > tEnd){ el.set(KEYS[(KEYS.indexOf(el.value) + 1) % KEYS.length]); st.dt = 0; demoStart(); } }
      M = mean();
      if (!demo.on && st.follow && st.drag !== "f" && st.xf !== null){ if (st.fdel > 0) st.fdel -= dt; else { var d = M - st.xf; st.xf += Math.abs(d) < 0.006 ? d : d * Math.min(1, dt * 2.2); } }
      var tgt = D.clamp((M - (st.xf === null ? M : st.xf)) * 0.3, -0.14, 0.14), n = Math.ceil(dt / 0.008), h = dt / n;
      for (var i = 0; i < n; i++){ st.om += (-(st.th - tgt) * 81 - st.om * 4.5) * h; st.th += st.om * h; }
      st.th = D.clamp(st.th, -0.2, 0.2);
      render(); });
    lp.play();
  }
});

/* ---------- 3 · Spectromètre de masse ---------- */
var SM = {
  cl:{n:"Chlore", s:"Cl", iso:[[35,75.8],[37,24.2]]},
  br:{n:"Brome", s:"Br", iso:[[79,50.7],[81,49.3]]},
  cu:{n:"Cuivre", s:"Cu", iso:[[63,69.2],[65,30.8]]},
  ne:{n:"Néon", s:"Ne", iso:[[20,90.5],[21,0.3],[22,9.2]]},
  mg:{n:"Magnésium", s:"Mg", iso:[[24,79.0],[25,10.0],[26,11.0]]}
};
SFA.sim({
  id:"c3-c03-spectro", ch:"c03", tag:"Original",
  titre:"Spectromètre de masse : mesurer les isotopes",
  resume:"Des ions sont déviés par un champ magnétique : fais varier le champ pour amener chaque isotope sur le détecteur.",
  but:"Fais varier le champ magnétique (ou lance le balayage). Chaque isotope arrive sur le détecteur pour une valeur précise du champ : la hauteur du pic donne l'abondance.",
  aRetenir:"Plus un ion est lourd, moins il est dévié et plus il atterrit loin. Le spectre de masse a un pic par isotope ; la hauteur du pic mesure l'abondance. On en déduit la masse atomique moyenne, comme dans la balance.",
  piege:"Le spectromètre mesure des ions, pas des atomes neutres (ils sont ionisés avant). Ici le détecteur est fixe et c'est le champ qui varie ; les hauteurs sont des abondances relatives, pas des masses. Modèle simplifié : la relation masse–champ est de la forme m ∝ B², et l'écart entre trajectoires est amplifié sur le schéma.",
  build:function(k,S){
    var c = k.canvas(380);
    var el = k.select("Élément analysé", Object.keys(SM).map(function(i){return [i,SM[i].n];}), "cl", function(){ setup(); });
    var bs = k.slider("Champ magnétique B (unités relatives)", 0.9, 1.1, 0.0005, 1, "");
    var ro = k.readouts(["Masse qui arrive au détecteur","Signal","Isotope détecté","Masse atomique moyenne"]);
    var nt = k.note("","");
    var seen={}, mc=36, bmin=0.9, bmax=1.1;
    function setup(){ var e=SM[el.value], ms=e.iso.map(function(p){return p[0];}), mn=Math.min.apply(null,ms), mx=Math.max.apply(null,ms);
      mc=Math.round((mn+mx)/2); bmin=Math.sqrt((mn-2)/mc); bmax=Math.sqrt((mx+2)/mc);
      var r=bs.el; r.min=bmin; r.max=bmax; r.step=0.0005; bs.set((bmin+bmax)/2); seen={}; }
    function sig(m){ var s=0; SM[el.value].iso.forEach(function(p){ s+=p[1]*Math.exp(-0.5*Math.pow((m-p[0])/0.28,2)); }); return s; }
    setup();
    var bf=0, sweeping=false;
    var lp = k.loop(function(dt){ bf+=(bmax-bmin)*dt/7; if(bf>=bmax){ bf=bmax; sweeping=false; lp.pause(); } bs.set(bf); k.redraw(); });
    k.button("Balayage automatique", function(){ seen={}; bf=bmin; bs.set(bmin); sweeping=true; lp.play(); }, true);
    k.button("Effacer le spectre", function(){ seen={}; });
    bs.el.addEventListener("input", function(){ sweeping=false; lp.pause(); });
    var ICOL=[P.acc,P.red,P.green,P.amber], ions=[];
    var lp2 = k.loop(function(dt,t){ if(Math.random()<dt*9) ions.push({i:Math.floor(Math.random()*1e6),u:0}); ions.forEach(function(q){ q.u+=dt*0.9; }); ions=ions.filter(function(q){ return q.u<1; }); k.redraw(); });
    k.draw(function(){
      c.clear(); var W=c.W,H=c.H,g=c.ctx, e=SM[el.value], B=bs.value, md=mc*B*B;
      CH.bg(c);
      var yTop=H*0.5, xs=44, K=4, fmax=Math.sqrt(Math.max.apply(null,e.iso.map(function(p){return p[0];}))/mc)/bmin, rref=(W-90)/2/(1+K*(fmax-1)), xd=xs+2*rref;
      seen[Math.round(B*4000)]=[md,sig(md)];
      /* champ magnétique : croix sur la zone */
      g.save(); g.fillStyle="rgba(31,75,158,.10)"; g.beginPath(); g.rect(xs-8,24,W-xs-8,yTop-24); g.fill(); g.restore();
      for(var gx=xs+6;gx<W-18;gx+=22) for(var gy=34;gy<yTop-8;gy+=22) D.text(c,"×",gx,gy,{size:11,color:"rgba(31,75,158,.28)"});
      D.label(c,"champ B (entrant)",W-8,14,{align:"right",size:10.5,color:P.acc});
      g.save(); g.lineCap="round"; D.line(c,xs-30,yTop,W-8,yTop,"#5b6677",3.5); g.restore();
      CH.rr(c,6,yTop-12,34,24,"#5b6677",null,0,5); D.text(c,"source",23,yTop+20,{size:10.5,color:P.grey}); D.glow(c,40,yTop,14,P.yellow,.6);
      var hit=-1, arcs=[];
      e.iso.forEach(function(p,i){ var r=rref*(1+K*(Math.sqrt(p[0]/mc)/B-1)), land=xs+2*r, dm=Math.abs(md-p[0]), onD=dm<0.35; if(onD) hit=i;
        arcs.push({r:r,land:land,col:ICOL[i%4],on:onD,m:p[0]});
        g.save(); g.strokeStyle=onD?ICOL[i%4]:"rgba(138,149,163,.55)"; g.lineWidth=onD?3.2:1.6; g.setLineDash(onD?[]:[5,5]); g.beginPath(); g.arc(xs+r,yTop,r,Math.PI,0); g.stroke(); g.restore();
        D.label(c,String(p[0]),land,yTop-12,{size:11,color:onD?ICOL[i%4]:P.grey}); });
      /* ions en vol */
      ions.forEach(function(q){ var ar=arcs[q.i%arcs.length], a=Math.PI+q.u*Math.PI; CH.ball(c,xs+ar.r+ar.r*Math.cos(a),yTop+ar.r*Math.sin(a),4,ar.col,"",{lw:.6}); });
      CH.rr(c,xd-9,yTop-5,18,10,hit>=0?ICOL[hit%4]:P.red,"#fff",1.5,3); if(hit>=0) D.glow(c,xd,yTop,26,ICOL[hit%4],.6); D.text(c,"détecteur",xd,yTop+20,{size:11,color:P.red});
      /* spectre */
      var gx0=44,gx1=W-14,gy0=H-30,gy1=yTop+50, ms=e.iso.map(function(p){return p[0];}), lo=Math.min.apply(null,ms)-2, hi=Math.max.apply(null,ms)+2, ymax=100;
      var X=function(m){ return gx0+(m-lo)/(hi-lo)*(gx1-gx0); }, Y=function(s){ return gy0-(s/ymax)*(gy0-gy1); };
      D.line(c,gx0,gy0,gx1,gy0,"#8a95a3",1.4); D.line(c,gx0,gy0,gx0,gy1,"#8a95a3",1.4);
      for(var m=Math.ceil(lo);m<=hi;m++){ D.line(c,X(m),gy0,X(m),gy0+4,P.grey,1); if((hi-lo)<10||m%2===0) T(c,String(m),X(m),gy0+14,{size:11,color:P.grey}); }
      T(c,"masse (u) →",gx1,H-5,{size:11.5,color:P.ink,align:"right"}); T(c,"signal (%)",gx0+4,gy1-10,{size:11.5,color:P.ink,align:"left"});
      var keys=Object.keys(seen).map(Number).sort(function(a,b){return a-b;});
      g.save(); g.strokeStyle=P.acc; g.lineWidth=2.2; g.lineJoin="round"; g.beginPath(); keys.forEach(function(kk,i){ var q=seen[kk]; if(i&&kk-keys[i-1]<=8) g.lineTo(X(q[0]),Y(q[1])); else g.moveTo(X(q[0]),Y(q[1])); }); g.stroke();
      g.lineTo(X(seen[keys[keys.length-1]][0]),gy0); g.lineTo(X(seen[keys[0]][0]),gy0); g.fillStyle="rgba(31,75,158,.14)"; g.fill(); g.restore();
      D.dot(c,X(md),Y(sig(md)),6,hit>=0?ICOL[hit%4]:P.red);
      var mean=0; e.iso.forEach(function(p){ mean+=p[0]*p[1]/100; });
      ro.set(0,F(md,2)+" u"); ro.set(1,F(sig(md),0)+" %"); ro.set(2,hit>=0?e.s+"-"+e.iso[hit][0]:"aucun"); ro.set(3,F(mean,2)+" u");
      var nseen=keys.length;
      nt.set(hit>=0?"Un pic ! L'isotope de masse "+e.iso[hit][0]+" arrive au détecteur ; sa hauteur est proportionnelle à son abondance (≈ "+F(e.iso[hit][1],1)+" %).":(nseen<6?"Fais varier B ou lance le balayage pour construire le spectre.":"Entre deux pics, aucun ion n'arrive : le signal retombe à zéro."), hit>=0?"ok":"");
    });
    lp2.play(); seen={}; bf=bmin; bs.set(bmin); sweeping=true; lp.play();
  }
});

/* ---------- 4 · Désintégrations : demi-vie ---------- */
var RAD = {
  c14:{n:"Carbone 14", u:"ans", T:5730, ex:"datation des restes organiques"},
  cs137:{n:"Césium 137", u:"ans", T:30, ex:"déchets nucléaires"},
  i131:{n:"Iode 131", u:"jours", T:8, ex:"médecine nucléaire"},
  u238:{n:"Uranium 238", u:"milliards d'années", T:4.47, ex:"âge de la Terre"}
};
SFA.sim({
  id:"c3-c03-demivie", ch:"c03", tag:"Aperçu",
  titre:"Demi-vie : des atomes qui se désintègrent au hasard",
  resume:"200 noyaux radioactifs se désintègrent au hasard : la courbe moyenne s'écrase d'un facteur 2 à chaque demi-vie.",
  but:"Lance la simulation. Aucun atome ne sait « quand » il se désintégrera, mais le groupe suit une loi : toutes les demi-vies, il en reste la moitié. Compare la courbe simulée à la courbe théorique.",
  aRetenir:"La demi-vie T est la durée au bout de laquelle la moitié des noyaux radioactifs d'un échantillon s'est désintégrée. Il en reste 1/2 après 1 T, 1/4 après 2 T, 1/8 après 3 T. On peut dater un objet en mesurant la fraction restante.",
  piege:"La demi-vie n'est pas une horloge : à chaque instant, chaque atome a la même probabilité de se désintégrer, quel que soit son âge. Après 2 demi-vies, il reste 1/4 (pas 0) de l'échantillon. Avec peu d'atomes, la courbe fluctue autour de la théorie.",
  build:function(k,S){
    var c = k.canvas(380);
    var el = k.select("Noyau radioactif", Object.keys(RAD).map(function(i){return [i,RAD[i].n+" (T = "+F(RAD[i].T,RAD[i].T%1===0?0:2)+" "+RAD[i].u+")"];}), "c14", function(){ init(); });
    var sp = k.slider("Vitesse", 0.2, 2, 0.1, 0.6, "demi-vies/s");
    var ro = k.readouts(["Temps écoulé","Noyaux restants","Fraction restante","Âge d'après la fraction"]);
    var nt = k.note("","");
    var N0=200, R=rng(5), alive, t, hist, tmax=8, dead={};
    function init(){ dead={}; alive=[]; for(var i=0;i<N0;i++) alive.push(true); t=0; hist=[[0,N0]]; }
    init();
    var lp = k.loop(function(dt){
      if(t>=tmax){ lp.pause(); return; }
      var dh=dt*sp.value; t+=dh; var p=1-Math.pow(2,-dh);
      for(var i=0;i<N0;i++) if(alive[i]&&R()<p){ alive[i]=false; dead[i]=t; }
      var cnt=0; alive.forEach(function(a){ if(a) cnt++; }); hist.push([t,cnt]); k.redraw();
    });
    k.button("Lancer / pause", function(){ if(t>=tmax) init(); if(lp.running) lp.pause(); else lp.play(); }, true);
    k.button("Recommencer", function(){ init(); lp.play(); });
    lp.play();
    k.draw(function(){
      c.clear(); var W=c.W,H=c.H,g=c.ctx, r=RAD[el.value];
      var cols=20, rows=10, gs=Math.min((W-20)/cols,16), gx=(W-gs*cols)/2, gy=8;
      for(var i=0;i<N0;i++){ var cx=gx+(i%cols+0.5)*gs, cy=gy+(Math.floor(i/cols)+0.5)*gs, ag=t-(dead[i]||-9); if(alive[i]) CH.ball(c,cx,cy,gs*0.4,P.acc,"",{lw:.5}); else { if(ag<0.4) D.glow(c,cx,cy,gs*(1.1-ag*.5),P.amber,.4*(1-ag/0.4)); circ(c,cx,cy,gs*0.3,"#e4e9f0","#cfd7e2",1); } }
      var cnt=alive.filter(function(a){return a;}).length;
      var ax=D.axes(c,{x0:0,x1:tmax,y0:0,y1:100,xl:"temps (en demi-vies)",yl:"% restant",stepX:1,stepY:25,l:46,t:gy+rows*gs+10,b:30});
      D.fn(c,ax,function(x){ return 100*Math.pow(2,-x); },P.amber,2.2,[6,4]);
      g.save(); g.strokeStyle=P.acc; g.lineWidth=2.2; g.beginPath(); hist.forEach(function(h,i){ var x=ax.X(h[0]), y=ax.Y(h[1]/N0*100); if(i) g.lineTo(x,y); else g.moveTo(x,y); }); g.stroke(); g.restore();
      T(c,"théorie",ax.X(1.6),ax.Y(100*Math.pow(2,-1.6))-12,{size:12,color:P.amber,align:"left"});
      var frac=cnt/N0;
      ro.set(0,F(t,2)+" T = "+F(t*r.T,r.T>100?0:2)+" "+(r.u==="milliards d'années"?"Ga":r.u)); ro.set(1,cnt+" / "+N0); ro.set(2,F(frac*100,1)+" %");
      ro.set(3,cnt>0&&t>0?F(Math.log(N0/cnt)/Math.LN2*r.T,r.T>100?0:2)+" "+(r.u==="milliards d'années"?"Ga":r.u):"—");
      nt.set(t>=tmax?"Fin : après 8 demi-vies, il reste en théorie 100 ÷ 256 ≈ 0,4 % des noyaux. Utilisation : "+r.ex+".":"Laisse tourner et regarde : à t = 1 la courbe passe près de 50 %, à t = 2 près de 25 %.","");
    });
  }
});
})();
