/* Chapitre 6 · Solutions et concentration massique */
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
/* bécher : x,y,w,h ; liquide de hauteur fraction f ; couleur */
function beaker(c,x,y,w,h,f,col,label){
  CH.glass(c,x,y,w,h,f,col,{round:9});
  if(label) T(c,label,x+w/2,y+h+14,{size:12,color:P.grey});
}

/* ---------- 1 · Dissolution et saturation ---------- */
var SOL = {
  sel:{n:"Sel de cuisine (NaCl)", s:360, col:"#8ea4bf"},
  kno3:{n:"Nitrate de potassium (KNO₃)", s:316, col:"#c9ccd6"},
  nahco3:{n:"Bicarbonate de sodium (NaHCO₃)", s:96, col:"#d5d0c4"}
};
SFA.sim({
  id:"c3-c06-dissolution", ch:"c06", tag:"Classique",
  titre:"Dissoudre : concentration massique et saturation",
  resume:"Ajoute du soluté dans l'eau : la concentration monte jusqu'à la saturation, puis le solide s'accumule au fond.",
  but:"Choisis un soluté, une masse et un volume d'eau. Observe la concentration massique C<sub>m</sub> = m/V, la masse dissoute et ce qui se dépose quand la solution est saturée.",
  aRetenir:"C<sub>m</sub> = m ÷ V : la concentration massique (g/L) est la masse de soluté dissous par litre de solution. Elle ne peut pas dépasser la solubilité (ici à 20 °C) : au-delà, la solution est saturée et le soluté en excès reste au fond.",
  piege:"Pense à convertir les volumes en litres (500 mL = 0,5 L). Le volume de la solution n'est pas exactement celui de l'eau ajoutée : ici on le prend égal (approximation valable pour des petites masses). Les solubilités à 20 °C sont arrondies : sel ≈ 360 g/L, KNO₃ ≈ 316 g/L, NaHCO₃ ≈ 96 g/L.",
  build:function(k,S){
    var c = k.canvas(320);
    var so = k.select("Soluté", Object.keys(SOL).map(function(i){return [i,SOL[i].n+" · solubilité ≈ "+SOL[i].s+" g/L"];}), "sel");
    var ms = k.slider("Masse de soluté ajoutée", 0, 400, 5, 100, "g");
    var vs = k.slider("Volume d'eau", 0.1, 1, 0.05, 0.5, "L");
    var ro = k.readouts(["Masse dissoute","Concentration C<sub>m</sub>","Solubilité","Dépôt au fond","État"]);
    var nt = k.note("","");
    var R=rng(4), pts=[]; for(var i=0;i<260;i++) pts.push([R(),R()]);
    var lp0 = k.loop(function(){ k.redraw(); });
    k.draw(function(){
      c.clear(); CH.bg(c); var tt=Date.now()/1000, W=c.W,H=c.H,g=c.ctx, s=SOL[so.value], V=vs.value, m=ms.value, lim=s.s*V, diss=Math.min(m,lim), dep=Math.max(0,m-lim), rho=diss/V;
      var bw=W*0.38, bx=W*0.08, by=24, bh=H-60, f=V/1.0*0.9, lvl=by+bh*(1-f);
      var tint=0.1+0.35*Math.min(1,rho/Math.max(s.s,1));
      beaker(c,bx,by,bw,bh,f,"rgba(120,170,220,"+tint.toFixed(2)+")","");
      for(var g2=0;g2<=10;g2++){ var yy=by+bh-bh*0.9*g2/10; if(g2%2===0){ D.line(c,bx+bw,yy,bx+bw+(g2%5===0?10:6),yy,"#8a95a3",1.2); } if(g2%5===0) T(c,String(g2/10).replace(".",",")+" L",bx+bw+14,yy,{size:12,color:P.grey,align:"left"}); }
      var n=Math.round(pts.length*Math.min(1,diss/400)*1.0);
      for(i=0;i<n;i++){ var px=bx+8+pts[i][0]*(bw-16)+Math.sin(tt*1.6+i)*2.2, py=lvl+8+pts[i][1]*(by+bh-lvl-16)+Math.cos(tt*1.3+i*1.7)*2.2; circ(c,px,py,2.6,s.col,"rgba(255,255,255,.7)",0.8); }
      if(dep>0){ var hh=Math.min(bh*0.35,6+dep*0.08); g.save(); g.fillStyle=s.col; g.beginPath(); g.moveTo(bx+3,by+bh-1); g.lineTo(bx+bw*0.2,by+bh-hh*0.9); g.lineTo(bx+bw*0.5,by+bh-hh); g.lineTo(bx+bw*0.8,by+bh-hh*0.9); g.lineTo(bx+bw-3,by+bh-1); g.closePath(); g.fill(); g.restore(); }
      // jauge
      var jx=W*0.66, jw=W*0.3, jy=40; T(c,"Cₘ / solubilité",jx+jw/2,jy-14,{size:12,color:P.grey});
      rr(c,jx,jy,jw,18,"#eef1f5","#b8c2d0",1.2,4); rr(c,jx,jy,jw*Math.min(1,rho/s.s),18,rho>=s.s-1e-9?P.amber:P.acc,null,0,4);
      T(c,F(rho,0)+" g/L",jx+jw/2,jy+34,{size:13,color:P.ink}); T(c,"limite "+s.s+" g/L",jx+jw/2,jy+52,{size:12,color:P.grey});
      T(c,F(m,0)+" g de soluté",jx+jw/2,jy+96,{size:12,color:P.ink}); T(c,"dans "+F(V*1000,0)+" mL d'eau",jx+jw/2,jy+114,{size:12,color:P.ink});
      ro.set(0,F(diss,0)+" g"); ro.set(1,F(rho,0)+" g/L"); ro.set(2,F(lim,0)+" g max");
      if(!lp0.running) lp0.play(); ro.set(3,F(dep,0)+" g"); ro.set(4,dep>0?"saturée":(Math.abs(diss-lim)<1e-9?"juste saturée":"non saturée"));
      /* calcul écrit avec les valeurs affichées : masse au gramme (ou au dixième), résultat arrondi au g/L comme la lecture */
      var nS=Math.abs(diss-Math.round(diss))<1e-9?F(diss,0):F(diss,1), nV=parseFloat(nS.replace(",",".").replace("−","-")), rC=nV/V, eqS=Math.abs(rC-Math.round(rC))<1e-9?" = ":" ≈ ";
      nt.set(dep>0?"Solution saturée : seuls "+nS+" g se dissolvent dans "+F(V*1000,0)+" mL ; les "+F(dep,1)+" g en trop restent au fond. C<sub>m</sub> = "+nS+" ÷ "+F(V,2)+eqS+F(rC,0)+" g/L.":"C<sub>m</sub> = m ÷ V = "+nS+" g ÷ "+F(V,2)+" L"+eqS+"<b>"+F(rC,0)+" g/L</b>.", dep>0?"warn":"ok");
    });
  }
});

/* ---------- 2 · Dilution ---------- */
SFA.sim({
  id:"c3-c06-dilution", ch:"c06", tag:"Protocole",
  titre:"Dilution : la même masse dans un plus grand volume",
  resume:"Prélève un volume de solution mère à la pipette jaugée, verse-le dans une fiole jaugée et complète avec de l'eau jusqu'au trait de jauge : la masse de soluté reste la même, la concentration massique baisse.",
  but:"Règle la concentration massique C<sub>m,0</sub> de la solution mère, choisis la pipette jaugée (volume prélevé V<sub>0</sub>) et la fiole jaugée (volume final V<sub>1</sub>). Suis le protocole : prélever, verser, remplir d'eau aux trois quarts et agiter, compléter jusqu'au trait, boucher et agiter. La concentration C<sub>m,1</sub> de la solution fille s'affiche à la fin. Après un réglage, c'est toi qui complètes : appuie sur la pissette et arrête-toi pile au trait de jauge.",
  aRetenir:"Lors d'une dilution, la masse de soluté ne change pas : C<sub>m,0</sub> × V<sub>0</sub> = C<sub>m,1</sub> × V<sub>1</sub>. On prélève V<sub>0</sub> de solution mère avec une pipette jaugée, on le verse dans une fiole jaugée, on ajoute de l'eau distillée jusqu'aux trois quarts et on agite, on complète jusqu'au trait de jauge (volume final V<sub>1</sub>), puis on bouche et on agite. La concentration massique est divisée par le facteur de dilution F = V<sub>1</sub> ÷ V<sub>0</sub>. Pour viser C<sub>m,1</sub>, on prélève V<sub>0</sub> = C<sub>m,1</sub> × V<sub>1</sub> ÷ C<sub>m,0</sub>.",
  piege:"On ne verse pas V<sub>1</sub> d'eau : on complète jusqu'au trait de jauge V<sub>1</sub> (volume final) ; l'eau ajoutée vaut V<sub>1</sub> − V<sub>0</sub>. La solution est plus pâle, mais tout le soluté prélevé dans la pipette se retrouve dans la fiole : il y en a autant qu'avant, dans un plus grand volume. Si on dépasse le trait de jauge, la solution est trop diluée : il faut recommencer. On lit le trait de jauge au bas du ménisque. Respecte les unités : mL avec mL, g/L avec g/L.",
  build:function(k,S){
    var D = LABC, c = k.canvas(600, {studio:true});
    D.adapt(c, function(w){ return 620; });
    var PH = [0, 0.3, 2.3, 3.9, 5.5, 6.1, 10.5, 12.3, 15.8];   /* attente, prélèvement, transfert, vidange, retrait, eau (¾, agiter, compléter), bouchon + agitation, résultat, fin */
    /* remplissage automatique : eau jusqu'aux trois quarts (1,2 s), on agite (1 s), on complète au trait (1,4 s) ; si la pipette remplit déjà ¾ de la fiole, on complète directement */
    function plan(t, V0, V1){ if (V1 - V0 < 0.01) return {vw:0, sq:false, sw:0, st:"n", qtr:false}; var need = V1 - V0, wA = Math.max(0, 0.75 * V1 - V0), t0 = PH[5] + 0.6, t3 = PH[6] - 0.2;
      if (wA <= 0.01 * V1){ var u = D.clamp((t - t0) / (t3 - t0), 0, 1); return {vw:need * (1 - Math.pow(1 - u, 2)), sq:t > t0 && t < t3, sw:0, st:"c", qtr:false}; }
      var t1 = t0 + 1.2, t2 = t1 + 1.0;
      if (t < t1){ var ua = D.clamp((t - t0) / 1.2, 0, 1); return {vw:wA * (1 - Math.pow(1 - ua, 2)), sq:t > t0, sw:0, st:"a", qtr:true}; }
      if (t < t2) return {vw:wA, sq:false, sw:(t - t1) / 1.0, st:"b", qtr:true};
      var uc = D.clamp((t - t2) / (t3 - t2), 0, 1); return {vw:wA + (need - wA) * (1 - Math.pow(1 - uc, 2)), sq:t < t3, sw:0, st:"c", qtr:true}; }
    var st = {t:0, auto:true, vw:0, press:false, done:false, sw:null, T:0, cfg:0, hint:true}, G = {};
    var CFG = [[80, 10, 250], [80, 25, 100], [150, 5, 250], [40, 20, 50]], NG = 10;
    function stop(){ demo.stop(); }
    function restart(auto){ st.t = 0; st.vw = 0; st.auto = auto; st.done = false; st.press = false; st.sw = null; }
    var r0 = k.slider("Concentration massique de la solution mère C<sub>m,0</sub>", 10, 200, 10, 80, "g/L", function(){ stop(); restart(false); });
    var v0 = k.seg("Pipette jaugée : volume prélevé V<sub>0</sub> (mL)", [[1, "1"], [2, "2"], [5, "5"], [10, "10"], [20, "20"], [25, "25"], [50, "50"]], 10, function(){ stop(); restart(false); });
    var vf = k.seg("Fiole jaugée : volume final V<sub>1</sub> (mL)", [[50, "50"], [100, "100"], [200, "200"], [250, "250"], [500, "500"]], 250, function(){ stop(); restart(false); });
    k.button("▶ Refaire la dilution (automatique)", function(){ stop(); restart(true); }, true);
    var demo = D.demo(k, function(){ st.cfg = 0; apply(0); restart(true); });
    var ro = k.readouts(["Masse de soluté prélevée", "Concentration finale C<sub>m,1</sub>", "Facteur de dilution", "Eau ajoutée"]);
    var nt = k.note("", "");
    function apply(i){ r0.set(CFG[i][0]); v0.set(CFG[i][1]); vf.set(CFG[i][2]); }
    function fx(v, d){ return (Math.round(v * Math.pow(10, d) + 1e-7) / Math.pow(10, d)).toFixed(d).replace(".", ","); }
    function fc(v){ return v >= 10 ? fx(v, 1) : v >= 1 ? fx(v, 2) : fx(v, 3); }
    function fm(m){ return fx(m, m >= 1 ? 2 : 3); }
    /* bleu pâle : la mère reste plus foncée que la fille, la fille reste un peu teintée */
    function colA(cm){ return cm <= 0 ? 0.04 : 0.12 + 0.42 * (1 - Math.exp(-cm / 50)); }
    function sol(cm, a){ return "rgba(40,105,205," + (colA(cm) * (a == null ? 1 : a)).toFixed(3) + ")"; }
    function ph(i){ return D.clamp((st.t - PH[i]) / (PH[i + 1] - PH[i]), 0, 1); }
    function inR(R, pt){ return R && pt.x >= R.x && pt.x <= R.x + R.w && pt.y >= R.y && pt.y <= R.y + R.h; }
    function hsh(i, s){ var x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); }
    function manualFill(){ return !st.auto && st.t >= PH[5] && st.t < PH[6] + 0.001 && !st.done; }
    function grain(ctx, x, y, r, dk){ D.raw(ctx, function(){ D.ball(ctx, x, y, r, dk ? "#9cc2ff" : "#163d84"); }); }
    function inPiss(pt){ var g = G.piss; if (!g) return false; var dx = pt.x - g.x, dy = pt.y - g.y, lx = dx * Math.cos(g.r) + dy * Math.sin(g.r), ly = -dx * Math.sin(g.r) + dy * Math.cos(g.r); return lx > -g.w / 2 - 8 && lx < g.w / 2 + 8 && ly > -40 && ly < g.h + 8; }
    c.pointer(function(type, pt){
      var on = inPiss(pt) || inR(G.fiole, pt);
      if (type === "move"){ c.cv.style.cursor = manualFill() && on ? "pointer" : "default"; return; }
      if (type === "down" && on && manualFill()){ st.press = true; st.hint = false; }
      if (type === "up") st.press = false;
    });
    function capH(f){ var h = f; for (var i = 0; i < 18; i++){ var g = h * h * (3 - 2 * h) - f, dg = 6 * h * (1 - h) || 1e-3; h = D.clamp(h - g / dg, 0, 1); } return h; }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, mob = W < 520, wide = W >= 440, dk = D.dk(ctx), C0 = r0.value, V0 = +v0.value, V1 = +vf.value, i;
      var m = C0 * V0 / 1000, C1 = m / (V1 / 1000), Fd = V1 / V0;
      var Vin = st.t >= PH[3] ? V0 * (st.t >= PH[4] ? 1 : D.ease(ph(3))) : 0, Vtot = Vin + st.vw, Creal = Vtot > 0 ? m * (Vin / V0) / (Vtot / 1000) : 0;
      var over = Vtot > V1 * 1.004, mixU = st.t >= PH[6] ? D.ease(ph(6) * 1.4) : 0, fin = st.t >= PH[7], noW = V1 - V0 < 0.01;
      var PL = plan(st.t, V0, V1), q4 = st.auto ? PL.qtr : V0 < 0.74 * V1, q34 = 0.75 * V1;
      var mixQ = !q4 || st.t < PH[5] ? 0 : st.t >= PH[6] ? 1 : st.auto ? (PL.st === "a" ? 0 : PL.st === "b" ? D.ease(PL.sw) : 1) : (st.sw == null ? 0 : D.ease(st.sw));
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- carte du haut : C_m,1 = ? jusqu'à la fin du protocole ---- */
      var hh = wide ? 72 : 66, big = "C_{m,1} = " + (fin ? fc(over ? Creal : C1) + " g/L" : "?"), small = "solution mère : C_{m,0} = " + S.fmt(C0, 0) + " g/L · " + V0 + " mL → " + V1 + " mL";
      var ss = wide ? 14 : 12.5; if (D.tw(ctx, small, ss, 600) > W - 50) small = "solution mère : C_{m,0} = " + S.fmt(C0, 0) + " g/L";
      D.head(ctx, 10, 10, W - 20, hh, big, small, {bs:wide ? 26 : 22, ss:ss, c:fin ? (over ? D.RED : D.GREEN) : D.INK});
      if (fin && !over){ var fdl = noW ? "pas de dilution" : "÷ " + S.fmt(Fd, 2), fds = wide ? 19 : 16; if (D.tw(ctx, big, wide ? 26 : 22, 800) + D.tw(ctx, fdl, fds, 800) + 60 < W) D.T(ctx, fdl, W - 26, 10 + hh * 0.38, {s:fds, w:800, a:"right", c:D.GREEN}); }
      /* ---- paillasse, avec l'étape en titre dans le coin haut gauche ---- */
      var sx = 10, sy = 10 + hh + 8, sw = W - 20, sh = H - sy - 10; D.card(ctx, sx, sy, sw, sh, {fill:"rgba(255,255,255,.9)"});
      var bench = sy + sh - 50; D.line(ctx, [[sx + 10, bench + 1], [sx + sw - 10, bench + 1]], "rgba(19,35,58,.18)", 1.5);
      var step, scol = D.INK, fcx = sx + sw * 0.55;
      if (st.t < PH[2]) step = "① Prélever " + V0 + " mL";
      else if (st.t < PH[5]) step = "② Verser dans la fiole";
      else if (st.t < PH[6]) step = noW ? "③ Déjà au trait : pas d'eau" : manualFill() ? (q4 && st.sw == null ? "③ Appuie : eau aux trois quarts" : q4 && st.sw < 1 ? "③ On agite" : (q4 ? "④" : "③") + " Appuie jusqu'au trait") : q4 && PL.st !== "c" ? "③ Eau aux trois quarts, agiter" : (q4 ? "④" : "③") + " Compléter au trait";
      else if (st.t < PH[7]) step = (q4 ? "⑤" : "④") + " Boucher et agiter";
      else { step = over ? "✗ Trait dépassé : trop dilué" : "✓ Solution fille : " + fc(C1) + " g/L"; scol = over ? D.RED : D.GREEN; }
      var bandW = fcx + 30 - sx - 24, sts = wide ? 17 : 15.5, lines = [step];
      while (sts > 14 && D.tw(ctx, step, sts, 800) > bandW) sts -= 0.5;
      if (D.tw(ctx, step, sts, 800) > bandW){ var wds = step.split(" "), l1 = ""; while (wds.length > 1 && D.tw(ctx, (l1 + " " + wds[0]).trim(), sts, 800) <= bandW) l1 = (l1 + " " + wds.shift()).trim(); lines = [l1, wds.join(" ")]; }
      lines.forEach(function(ln, j){ D.T(ctx, ln, sx + 14, sy + 19 + j * (sts + 5), {s:sts, w:800, c:scol, a:"left"}); });
      var topB = sy + 19 + (lines.length - 1) * (sts + 5) + sts / 2 + 8;   /* sous l'étape : le haut de la pipette ne monte pas plus haut */
      /* ---- fiole jaugée (taille selon V1) ---- */
      var pHb = W < 440 ? 100 : 112;   /* hauteur de la pissette */
      var Lp = 136, bw = W < 440 ? 90 : 110, pW = W < 440 ? 50 : 58, rfB = Math.min((bench - topB - Lp - 10) / 3.34, (sw - bw - pW - 52) / 2, 96), rf = rfB * Math.pow(V1 / 500, 0.22), nw = Math.max(10, rf * 0.33), nl = rf * 1.5, cyb = bench - rf * 0.92, hb = rf * 1.84, top = bench - hb - nl;
      var a0 = Math.asin(nw / 2 / rf), yJ = cyb - Math.sqrt(rf * rf - nw * nw / 4), thb = Math.asin(0.92), yG = top + nl * 0.42, rock = 0;
      /* ---- bécher de solution mère sur un support, bord à hauteur du col ---- */
      var bh = 142, bx = sx + 12, rimT = Math.max(topB + Lp + 14, top + 16), stH = Math.max(0, bench - rimT - bh), by = bench - stH - bh;
      if (stH > 2){ D.shadow(ctx, bx + bw / 2, bench + 2, bw * 0.55, 4, 0.2); D.box(ctx, bx - 2, bench - stH, bw + 4, stH, "#d7dde5", 4); }
      else D.shadow(ctx, bx + bw / 2, bench + 2, bw * 0.55, 4, 0.2);
      var lvB = 0.6 - (st.t >= PH[1] + 0.5 ? 0.06 * V0 / 50 : 0), lyB = by + bh - (bh - 8) * lvB;
      ctx.save(); ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx, by + bh - 8); ctx.quadraticCurveTo(bx, by + bh, bx + 8, by + bh); ctx.lineTo(bx + bw - 8, by + bh); ctx.quadraticCurveTo(bx + bw, by + bh, bx + bw, by + bh - 8); ctx.lineTo(bx + bw, by); ctx.closePath(); ctx.clip();
      ctx.fillStyle = dk ? "rgba(160,190,230,.06)" : "rgba(246,250,254,.75)"; ctx.fillRect(bx, by, bw, bh);
      ctx.fillStyle = sol(C0); ctx.fillRect(bx, lyB, bw, by + bh - lyB); ctx.fillStyle = "rgba(255,255,255,.5)"; ctx.fillRect(bx, lyB - 0.5, bw, 1.5);
      for (i = 0; i < 34; i++) grain(ctx, bx + 7 + hsh(i, 1) * (bw - 14) + Math.sin(st.T * 0.8 + i) * 1.5, lyB + 7 + hsh(i, 2) * (by + bh - lyB - 14), 2.3, dk);
      ctx.restore();
      ctx.beginPath(); ctx.moveTo(bx - 5, by - 2); ctx.quadraticCurveTo(bx, by, bx, by + 6); ctx.lineTo(bx, by + bh - 8); ctx.quadraticCurveTo(bx, by + bh, bx + 8, by + bh); ctx.lineTo(bx + bw - 8, by + bh); ctx.quadraticCurveTo(bx + bw, by + bh, bx + bw, by + bh - 8); ctx.lineTo(bx + bw, by + 6); ctx.quadraticCurveTo(bx + bw, by, bx + bw + 5, by - 2);
      ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 2; ctx.stroke(); D.line(ctx, [[bx + bw - 7, by + 10], [bx + bw - 7, by + bh - 12]], dk ? "rgba(220,235,255,.16)" : "rgba(255,255,255,.85)", 3);
      var lbY = stH > 40 ? bench - stH / 2 : by + bh - 25, lw0 = Math.min(bw - 8, Math.max(D.tw(ctx, "solution mère", 11.5, 800), D.tw(ctx, S.fmt(C0, 0) + " g/L", 12, 800)) + 16);   /* sur le support, ou en bas du bécher s'il est posé sur la paillasse */
      D.raw(ctx, function(){ D.rr(ctx, bx + bw / 2 - lw0 / 2, lbY - 18, lw0, 36, 6); ctx.fillStyle = dk ? "#16243a" : "#ffffff"; ctx.fill(); ctx.strokeStyle = dk ? "rgba(150,180,230,.3)" : "rgba(19,35,58,.25)"; ctx.lineWidth = 1; ctx.stroke(); });
      D.T(ctx, "solution mère", bx + bw / 2, lbY - 7, {s:11.5, w:800, c:D.INK}); D.T(ctx, S.fmt(C0, 0) + " g/L", bx + bw / 2, lbY + 8, {s:12, w:800, c:D.BLUE});
      /* ---- fiole ---- */
      if (st.t >= PH[6] && st.t < PH[7]){ var u6 = ph(6); rock = Math.sin(u6 * Math.PI * 4) * 0.28 * Math.sin(u6 * Math.PI); }
      else { var sw3 = st.auto ? PL.sw : manualFill() && st.sw != null && st.sw < 1 ? st.sw : 0; if (sw3 > 0) rock = Math.sin(sw3 * Math.PI * 3) * 0.12 * Math.sin(sw3 * Math.PI); }   /* on agite à ¾ */
      G.fiole = {x:fcx - rf, y:top, w:2 * rf, h:bench - top};
      function fpath(){ ctx.beginPath(); ctx.moveTo(fcx - nw / 2, top); ctx.lineTo(fcx - nw / 2, yJ); ctx.arc(fcx, cyb, rf, -Math.PI / 2 - a0, Math.PI - thb, true); ctx.lineTo(fcx + rf * Math.cos(thb), bench); ctx.arc(fcx, cyb, rf, thb, -Math.PI / 2 + a0, true); ctx.lineTo(fcx + nw / 2, top); }
      function yOf(v){ var vb = 0.9 * V1; if (v <= vb) return bench - hb * capH(v / vb) * 0.995; return yJ - (yJ - yG) * (v - vb) / (V1 - vb); }
      ctx.save(); ctx.translate(fcx, bench); ctx.rotate(rock); ctx.translate(-fcx, -bench);
      D.shadow(ctx, fcx, bench + 2, rf * 0.8, 4, 0.2);
      var yl = Vtot > 0.01 ? Math.max(top + 2, yOf(Vtot)) : bench, inNeck = yl < yJ - 1;
      ctx.save(); fpath(); ctx.closePath(); ctx.clip();
      ctx.fillStyle = dk ? "rgba(160,190,230,.06)" : "rgba(246,250,254,.75)"; ctx.fillRect(fcx - rf - 2, top - 2, 2 * rf + 4, bench - top + 4);
      if (Vtot > 0.01){ var yIn = yOf(Math.min(Vtot, Vin)), yQ = Math.max(yl, yOf(Math.min(Vtot, Math.max(Vin, q34)))), Cq = m / (Math.min(Vtot, Math.max(V0, q34)) / 1000);
        if (mixU >= 1 || st.vw <= 0.01){ ctx.fillStyle = sol(mixU >= 1 ? Creal : C0); }
        else if (mixQ > 0){   /* agitée à ¾ : même teinte dans tout le liquide ; l'eau ajoutée ensuite, au-dessus, reste claire jusqu'à la dernière agitation */
          var gq = ctx.createLinearGradient(0, yl, 0, bench), fq = D.clamp((yQ - yl) / Math.max(1, bench - yl), 0, 1), cTop = D.lerp(Cq * mixQ, Creal, mixU), cLow = D.lerp(D.lerp(C0, Cq, mixQ), Creal, mixU), cUp = fq > 0.02 ? D.lerp(0.35 * Cq, Creal, mixU) : cTop;
          gq.addColorStop(0, sol(cUp)); gq.addColorStop(D.clamp(fq * 0.7, 0, 1), sol(cUp)); gq.addColorStop(D.clamp(fq + 0.04, 0, 1), sol(cTop)); gq.addColorStop(1, sol(cLow)); ctx.fillStyle = gq; }
        else { var cm2 = C0 * (1 - mixU) + Creal * mixU, fr = D.clamp((yIn - yl) / Math.max(1, bench - yl), 0, 1), gw = ctx.createLinearGradient(0, yl, 0, bench);
          gw.addColorStop(0, sol(Creal * mixU + 0.01)); gw.addColorStop(Math.max(0, fr - 0.12) * (1 - mixU), sol(Creal * mixU + 0.01)); gw.addColorStop(Math.min(1, fr + 0.05), sol(cm2)); gw.addColorStop(1, sol(cm2)); ctx.fillStyle = gw; }
        /* surface : ménisque creusé dans le col */
        ctx.beginPath(); if (inNeck){ ctx.moveTo(fcx - rf - 2, yl - 3.5); ctx.lineTo(fcx - nw / 2 - 1, yl - 3.5); ctx.quadraticCurveTo(fcx, yl + 3.5, fcx + nw / 2 + 1, yl - 3.5); ctx.lineTo(fcx + rf + 2, yl - 3.5); } else { ctx.moveTo(fcx - rf - 2, yl); ctx.lineTo(fcx + rf + 2, yl); }
        ctx.lineTo(fcx + rf + 2, bench + 2); ctx.lineTo(fcx - rf - 2, bench + 2); ctx.closePath(); ctx.fill();
        if (inNeck){ ctx.strokeStyle = dk ? "rgba(150,195,255,.9)" : "rgba(30,80,170,.85)"; ctx.lineWidth = 1.3; ctx.beginPath(); ctx.moveTo(fcx - nw / 2, yl - 3.2); ctx.quadraticCurveTo(fcx, yl + 3.2, fcx + nw / 2, yl - 3.2); ctx.stroke(); }
        else { ctx.fillStyle = "rgba(255,255,255,.55)"; ctx.fillRect(fcx - rf, yl - 0.6, 2 * rf, 1.4); }
        /* grains de soluté : les mêmes NG que dans la pipette, puis répartis (0 ou 1 dans le col) */
        if (Vin > 0.01) for (i = 0; i < NG; i++){ if (i / NG > Vin / V0 + 1e-6) break; var spread = noW ? D.clamp((yJ - yl) / 6, 0, 1) : st.vw > 0 ? D.clamp(mixU, 0, 1) : 0, yb00 = yIn + 4 + hsh(i, 4) * Math.max(2, bench - yIn - 10), ybq = Math.max(yJ + 8, yQ + 6) + hsh(i, 5) * (bench - Math.max(yJ + 8, yQ + 6) - 8), yb0 = D.lerp(yb00, ybq, mixQ), yb1 = (i === 0 && inNeck ? yl + 6 + (yJ - yl) * 0.5 : Math.max(yJ + 8, yl + 4) + hsh(i, 5) * (bench - Math.max(yJ + 8, yl + 4) - 8));
          var yy = D.lerp(yb0, yb1, spread), half = yy > yJ ? Math.sqrt(Math.max(0, rf * rf - (yy - cyb) * (yy - cyb))) : nw / 2, xx = fcx + (hsh(i, 6) - 0.5) * 2 * (half - 6) + Math.sin(st.T + i) * 1.2;
          grain(ctx, xx, Math.min(yy, bench - 4), 2.8, dk); } }
      ctx.restore();
      fpath(); ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 2; ctx.stroke();
      D.line(ctx, [[fcx - nw / 2 - 3, top - 2], [fcx - nw / 2, top]], "#5b6e86", 2); D.line(ctx, [[fcx + nw / 2 + 3, top - 2], [fcx + nw / 2, top]], "#5b6e86", 2);
      D.line(ctx, [[fcx + rf * 0.55, cyb - rf * 0.45], [fcx + rf * 0.72, cyb + rf * 0.1]], dk ? "rgba(220,235,255,.16)" : "rgba(255,255,255,.9)", 3.2);
      ctx.save(); ctx.strokeStyle = "#13233a"; ctx.lineWidth = dk ? 2 : 1.6; ctx.beginPath(); ctx.ellipse(fcx, yG, nw / 2 + 0.5, 2.2, 0, 0, Math.PI); ctx.stroke(); ctx.globalAlpha = 0.4; ctx.beginPath(); ctx.ellipse(fcx, yG, nw / 2 + 0.5, 2.2, 0, Math.PI, 2 * Math.PI); ctx.stroke(); ctx.restore();
      D.T(ctx, V1 + " mL", fcx, cyb + rf * 0.3, {s:rf > 40 ? 14 : 12, w:800, c:dk ? "rgba(19,35,58,.92)" : "rgba(19,35,58,.72)", halo:"#dfe8f6", hw:4});
      if (st.t >= PH[6] && st.t <= PH[8]) D.box(ctx, fcx - nw / 2 - 2, top - 12, nw + 4, 14, "#9fb2c8", 3);
      ctx.restore();
      var gl = "trait de jauge", glw = D.tw(ctx, gl, 11.5, 700), glx = fcx - nw / 2 - 22, gly = yG;
      if (glx - glw < bx + bw + 6 && gly > by - 12) gly = by - 14;
      D.line(ctx, [[fcx - nw / 2 - 4, yG], [glx + 4, gly]], D.RED, 1.4); D.T(ctx, gl, glx, gly, {s:11.5, w:700, c:D.RED, a:"right"});
      /* ---- pipette jaugée ---- */
      var pbw = 12 + 9 * Math.cbrt(V0 / 50), tipRest = by - 14, tipDip = by + bh - 18, tipSafe = Math.min(by, top) - 10, tipPour = top + nl * 0.35;
      var px = bx + bw / 2, ptip = tipRest, lv = 0;
      if (st.t < PH[1]){ ptip = tipRest; }
      else if (st.t < PH[2]){ var u1 = ph(1); ptip = D.lerp(tipRest, tipDip, D.ease(u1 / 0.25)); lv = D.ease((u1 - 0.25) / 0.6); if (u1 > 0.85) ptip = D.lerp(tipDip, tipRest, D.ease((u1 - 0.85) / 0.15)); }
      else if (st.t < PH[3]){ var u2 = ph(2); lv = 1; if (u2 < 0.3) ptip = D.lerp(tipRest, tipSafe, D.ease(u2 / 0.3)); else if (u2 < 0.75){ ptip = tipSafe; px = D.lerp(bx + bw / 2, fcx, D.ease((u2 - 0.3) / 0.45)); } else { px = fcx; ptip = D.lerp(tipSafe, tipPour, D.ease((u2 - 0.75) / 0.25)); } }
      else if (st.t < PH[4]){ px = fcx; ptip = tipPour; lv = 1 - D.ease(ph(3)); }
      else if (st.t < PH[5]){ var u4 = ph(4); px = D.lerp(fcx, bx + bw / 2, D.ease(u4)); ptip = D.lerp(tipPour, tipSafe, D.ease(Math.min(1, u4 * 2))); }
      else { px = bx + bw / 2; ptip = tipSafe; }
      var pTop = ptip - Lp, gY = pTop + 36, bY0 = pTop + 48, bY1 = bY0 + 40;
      if (lv > 0.001){ var yTopL = D.lerp(ptip, gY, lv);
        ctx.save(); ctx.beginPath(); ctx.moveTo(px - 1.3, ptip); ctx.lineTo(px - 2.8, bY1 + 4); ctx.quadraticCurveTo(px - pbw / 2, bY1, px - pbw / 2, (bY0 + bY1) / 2); ctx.quadraticCurveTo(px - pbw / 2, bY0, px - 2.6, bY0 - 4); ctx.lineTo(px - 2.6, pTop + 24); ctx.lineTo(px + 2.6, pTop + 24); ctx.lineTo(px + 2.6, bY0 - 4); ctx.quadraticCurveTo(px + pbw / 2, bY0, px + pbw / 2, (bY0 + bY1) / 2); ctx.quadraticCurveTo(px + pbw / 2, bY1, px + 2.8, bY1 + 4); ctx.lineTo(px + 1.3, ptip); ctx.closePath(); ctx.clip();
        ctx.fillStyle = sol(C0); ctx.fillRect(px - pbw, yTopL, 2 * pbw, ptip - yTopL + 1); ctx.restore();
        var ng = Math.round(NG * (st.t < PH[3] ? D.clamp(lv * 1.1, 0, 1) : lv));
        for (i = 0; i < ng; i++) grain(ctx, px + (hsh(i, 8) - 0.5) * (pbw - 7), D.lerp(Math.max(yTopL, bY0) + 4, bY1 - 4, (i + 0.5) / NG), 2.2, dk); }
      if (st.t >= PH[3] && st.t < PH[4] && lv > 0.02){ ctx.strokeStyle = sol(C0); ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(px, ptip); ctx.lineTo(px, Math.max(ptip, yOf(Math.max(Vtot, 0.5)) - 1)); ctx.stroke(); }
      ctx.save(); ctx.strokeStyle = "#5b6e86"; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(px - 1.3, ptip); ctx.lineTo(px - 2.8, bY1 + 4); ctx.quadraticCurveTo(px - pbw / 2, bY1, px - pbw / 2, (bY0 + bY1) / 2); ctx.quadraticCurveTo(px - pbw / 2, bY0, px - 2.6, bY0 - 4); ctx.lineTo(px - 2.6, pTop + 22);
      ctx.moveTo(px + 1.3, ptip); ctx.lineTo(px + 2.8, bY1 + 4); ctx.quadraticCurveTo(px + pbw / 2, bY1, px + pbw / 2, (bY0 + bY1) / 2); ctx.quadraticCurveTo(px + pbw / 2, bY0, px + 2.6, bY0 - 4); ctx.lineTo(px + 2.6, pTop + 22); ctx.stroke(); ctx.restore();
      D.line(ctx, [[px - 5, gY], [px + 5, gY]], "#13233a", 1.6);
      D.raw(ctx, function(){ ctx.fillStyle = D.lin(ctx, px - 6.5, 0, px + 6.5, 0, [[0, "#9b2b22"], [0.45, "#e05a4c"], [1, "#8a2520"]]); D.rr(ctx, px - 6.5, pTop, 13, 24, 5); ctx.fill(); });
      if (st.t < PH[1] || st.t >= PH[5]) D.T(ctx, "pipette " + V0 + " mL", px + 11, pTop + 12, {s:11.5, w:800, c:D.INK, a:"left"});
      /* étiquette « m » qui suit le soluté : pipette → fiole */
      var mtag = fm(m) + " g de soluté", mtw = D.tagW(ctx, mtag, {s:11.5});
      if (st.t >= PH[2] && st.t < PH[3]){   /* une fois la pipette sortie du bécher */
         var tgx = Math.min(sx + sw - 8 - mtw, px + pbw / 2 + 8); D.tag(ctx, mtag, tgx, (bY0 + bY1) / 2, {s:11.5, c:D.BLUE, a:"left"}); }
      else if (st.t >= PH[3]){ var u3 = D.ease(ph(3)), fx0 = Math.min(sx + sw - 8 - mtw, fcx + pbw / 2 + 8), fy0 = (bY0 + bY1) / 2, fx1 = Math.min(sx + sw - 8 - mtw, fcx + nw / 2 + 14), fy1 = Math.min(yG + 26, bench - pHb - 60);
        var pr0 = !noW && st.t >= PH[5] && st.t < PH[6] + 0.6 ? (st.t < PH[6] ? D.ease(D.clamp((st.t - PH[5]) / 0.6, 0, 1)) : 1 - D.ease((st.t - PH[6]) / 0.6)) : 0, tx3 = D.lerp(fx0, fx1, u3), ty3 = D.lerp(fy0, fy1, u3);
        ctx.save(); ctx.globalAlpha = 1 - pr0;
        if (u3 > 0.98) D.line(ctx, [[tx3 + 4, ty3 + 8], [fcx + rf * 0.28, cyb - rf * 0.3]], dk ? "rgba(150,195,255,.7)" : "rgba(26,95,168,.55)", 1);
        D.tag(ctx, mtag, tx3, ty3, {s:11.5, c:D.BLUE, a:"left"}); ctx.restore(); }
      /* ---- pissette d'eau distillée ---- */
      var pH = pHb, pR = {x:sx + sw - pW / 2 - 12, y:bench - pH - 2}, pour = 0;
      if (noW) pour = 0;
      else if (st.t >= PH[5] && st.t < PH[6] + 0.05) pour = D.ease(D.clamp((st.t - PH[5]) / 0.6, 0, 1));
      else if (st.t >= PH[6] && st.t < PH[6] + 0.6) pour = 1 - D.ease((st.t - PH[6]) / 0.6);
      var squeeze = st.auto ? (PL.sq && st.t < PH[6] ? 1 : 0) : (st.press && !(st.sw != null && st.sw < 1) ? 1 : 0);
      var spX = fcx + nw / 2 + 3, spY = top - 8, rotP = -0.7 * pour, bodyX = D.lerp(pR.x, Math.min(sx + sw - 32, spX + 48), pour), bodyY = D.lerp(pR.y, spY + 10, pour);
      ctx.save(); ctx.translate(bodyX, bodyY); ctx.rotate(rotP); var sq = 1 - 0.1 * squeeze;
      D.raw(ctx, function(){ ctx.save(); ctx.scale(sq, 1); ctx.fillStyle = D.lin(ctx, -pW / 2, 0, pW / 2, 0, dk ? [[0, "rgba(200,220,245,.18)"], [0.5, "rgba(220,235,255,.32)"], [1, "rgba(200,220,245,.16)"]] : [[0, "rgba(232,238,245,.95)"], [0.5, "rgba(255,255,255,.98)"], [1, "rgba(214,222,232,.95)"]]); D.rr(ctx, -pW / 2, 0, pW, pH, 11); ctx.fill();
        ctx.strokeStyle = "rgba(91,110,134,.8)"; ctx.lineWidth = 1.4; ctx.stroke(); ctx.fillStyle = "rgba(150,200,240,.35)"; D.rr(ctx, -pW / 2 + 2, pH * 0.35, pW - 4, pH * 0.63, 9); ctx.fill(); ctx.restore();
        ctx.fillStyle = "#5f8fc8"; D.rr(ctx, -10, -9, 20, 11, 3); ctx.fill(); ctx.strokeStyle = dk ? "#a8b8cc" : "#7d8ea4"; ctx.lineWidth = 3.2; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(0, -9); ctx.lineTo(0, -24); ctx.quadraticCurveTo(0, -33, -11, -33); ctx.lineTo(-28, -33); ctx.stroke(); });
      D.raw(ctx, function(){ var wc = dk ? "#eef4ff" : D.BLUE; D.T(ctx, "eau", 0, pH * 0.6, {s:12, w:800, c:wc}); D.T(ctx, "distillée", 0, pH * 0.6 + 15, {s:11, w:700, c:wc}); });
      ctx.restore();
      var tipA = [bodyX + Math.cos(rotP) * -28 - Math.sin(rotP) * -33, bodyY + Math.sin(rotP) * -28 + Math.cos(rotP) * -33];
      G.piss = {x:bodyX, y:bodyY, r:rotP, w:pW, h:pH};
      if (squeeze && st.t >= PH[5] && st.t < PH[6] + 0.001 && !st.done){ ctx.strokeStyle = dk ? "rgba(150,200,255,.7)" : "rgba(80,150,220,.7)"; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(tipA[0], tipA[1]); ctx.quadraticCurveTo(fcx + 4, tipA[1] - 2, fcx + 1, Math.max(top + 2, yOf(Vtot) - 1)); ctx.stroke(); }
      if (manualFill() && Vtot > V1 * 0.97){ var near = Math.abs(Vtot - V1) <= V1 * 0.004 ? "au trait ✓" : Vtot < V1 ? "encore un peu…" : "trop d'eau !"; D.tag(ctx, near, fcx - nw / 2 - 22, Math.min(yG, by - 14) - 22, {s:11.5, a:"right", c:Vtot < V1 ? D.ORANGE : Math.abs(Vtot - V1) <= V1 * 0.004 ? D.GREEN : D.RED}); }
      /* ---- tableau avant / après (bandeau compact sur téléphone) ---- */
      var qx = fcx + Math.max(nw / 2 + 18, 24), qw = sx + sw - 8 - qx, qh = wide ? 84 : 66, qy = sy + 8, rows = [["V (mL)", S.fmt(V0, 0), S.fmt(V1, 0), D.INK], ["m (g)", fm(m), fm(m), D.GREEN], ["C_m (g/L)", S.fmt(C0, 0), fin ? fc(C1) : "?", D.BLUE]];
      if (qw >= 150){ var fs1 = 12; D.card(ctx, qx, qy, qw, qh, {r:10});
        D.T(ctx, "pipette", qx + qw * 0.6, qy + 12, {s:11, w:700, c:D.MUT}); D.T(ctx, "fiole", qx + qw * 0.86, qy + 12, {s:11, w:700, c:D.MUT});
        rows.forEach(function(rw, j){ var yy = qy + 32 + j * 19; D.T(ctx, rw[0], qx + 8, yy, {s:fs1, w:800, c:rw[3], a:"left"}); D.T(ctx, rw[1], qx + qw * 0.6, yy, {s:fs1, w:800, c:rw[3]}); D.T(ctx, rw[2], qx + qw * 0.86, yy, {s:fs1, w:800, c:rw[3]}); }); }
      else if (qw > 96){ var u4s = ["mL", "g", "g/L"], lab4 = ["V", "m", "C_m"]; D.card(ctx, qx, qy, qw, 58, {r:9});
        rows.forEach(function(rw, j){ D.T(ctx, lab4[j] + " : " + rw[1] + " → " + rw[2] + " " + u4s[j], qx + 6, qy + 13 + j * 16, {s:11, w:800, c:rw[3], a:"left"}); }); }
      /* ---- conservation de la masse ---- */
      var fy = bench + 6, fh = sy + sh - fy - 2;
      var l1 = "m = C_{m,0} × V_0 = " + S.fmt(C0, 0) + " g/L × " + fx(V0 / 1000, 3) + " L = " + fm(m) + " g";
      var l2 = "C_{m,1} = m ÷ V_1 = " + fm(m) + " g ÷ " + fx(V1 / 1000, 3) + " L = " + (fin ? fc(C1) + " g/L" : "?");
      var fs = wide ? 14.5 : 13; while (fs > 11 && Math.max(D.tw(ctx, l1, fs, 800), D.tw(ctx, l2, fs, 800)) > W - 44) fs -= 0.5;
      D.T(ctx, l1, 22, fy + fh * 0.3, {s:fs, w:800, c:D.INK, a:"left"}); D.T(ctx, l2, 22, fy + fh * 0.72, {s:fs, w:800, c:D.BLUE, a:"left"});
      /* ---- lectures ---- */
      ro.set(0, fm(m) + " g"); ro.set(1, fc(C1) + " g/L"); ro.set(2, "÷ " + S.fmt(Fd, 2)); ro.set(3, S.fmt(V1 - V0, 0) + " mL");
      nt.set("Masse de soluté prélevée : " + S.fmt(C0, 0) + " g/L × " + fx(V0 / 1000, 3) + " L = " + fx(m, 3) + " g. Elle se retrouve entièrement dans la fiole de " + V1 + " mL : C<sub>m,1</sub> = " + fx(m, 3) + " g ÷ " + fx(V1 / 1000, 3) + " L = <b>" + fc(C1) + " g/L</b>" + (noW ? " : même concentration, il n'y a pas de dilution. La pipette remplit déjà la fiole jusqu'au trait : on n'ajoute pas d'eau." : ", soit " + S.fmt(Fd, 2) + " fois moins concentrée. On ajoute " + S.fmt(V1 - V0, 0) + " mL d'eau, pas " + V1 + " mL.") + (over && st.t >= PH[6] ? " <b>Trait de jauge dépassé</b> : volume réel ≈ " + S.fmt(Vtot, 0) + " mL, concentration ≈ " + fc(Creal) + " g/L. Recommence (bouton « Refaire »)." : ""), over && st.t >= PH[6] ? "warn" : "ok");
    }
    k.draw(render);
    var lp = k.loop(function(dt){ st.T += dt; var V0 = +v0.value, V1 = +vf.value, need = V1 - V0;
      if (st.t >= PH[5] && st.t < PH[6] && !st.done){
        if (st.auto){ st.vw = D.clamp(plan(st.t, V0, V1).vw, 0, need); st.t += dt; }
        else { if (st.t < PH[5] + 0.6) st.t = Math.min(PH[5] + 0.6, st.t + dt);
          else { var hq = V0 < 0.74 * V1; if (hq && st.sw != null && st.sw < 1) st.sw = Math.min(1, st.sw + dt);
            else if (hq && st.sw == null && V0 + st.vw >= 0.75 * V1) st.sw = 0;
            else if (st.press){ var rem = V1 - (V0 + st.vw), rate = rem > V1 * 0.03 ? V1 * 0.22 : V1 * 0.025; st.vw += rate * dt; st.vw = Math.min(st.vw, V1 * 1.06 - V0); }
            else if (V0 + st.vw >= V1 * 0.996){ st.t = PH[6]; st.done = true; } } }
        if (st.auto && st.t >= PH[6]){ st.vw = need; st.done = true; } }
      else { st.t += dt; }
      if (st.t >= PH[8]){ if (demo.on){ st.cfg = (st.cfg + 1) % CFG.length; apply(st.cfg); restart(true); } else st.t = PH[8]; }
      render(); });
    lp.play();
  }
});

/* ---------- 3 · Courbes de solubilité ---------- */
var CS = {
  kno3:{n:"Nitrate de potassium", t:[0,10,20,30,40,50,60,70,80,90,100], s:[13.3,20.9,31.6,45.8,63.9,85.5,110,138,169,202,246], col:P.acc},
  nacl:{n:"Chlorure de sodium (sel)", t:[0,20,40,60,80,100], s:[35.7,35.9,36.4,37.1,38.0,39.2], col:P.green},
  suc:{n:"Saccharose (sucre)", t:[0,20,40,60,80,100], s:[179,204,238,287,362,487], col:P.amber}
};
function interp(cur,x){ var t=cur.t,s=cur.s; if(x<=t[0]) return s[0]; for(var i=1;i<t.length;i++){ if(x<=t[i]) return s[i-1]+(s[i]-s[i-1])*(x-t[i-1])/(t[i]-t[i-1]); } return s[s.length-1]; }
SFA.sim({
  id:"c3-c06-solubilite", ch:"c06", tag:"Graphe",
  titre:"Courbes de solubilité : combien peut-on dissoudre à chaque température ?",
  resume:"Lis la solubilité sur la courbe, refroidis la solution et regarde les cristaux apparaître.",
  but:"Choisis un soluté, une masse ajoutée à 100 g d'eau et une température. Le point (T ; masse) indique si tout est dissous ou si des cristaux se déposent. Refroidis la solution chaude pour provoquer la cristallisation.",
  aRetenir:"La solubilité est la masse maximale de soluté qui se dissout dans une quantité d'eau donnée, à une température donnée. Elle dépend de la température : celle du nitrate de potassium augmente beaucoup, celle du sel presque pas. Sous la courbe : solution non saturée ; au-dessus : excès de soluté qui se dépose.",
  piege:"Toutes les substances ne se comportent pas pareil : refroidir une solution salée ne fait presque pas cristalliser le sel. Ici la solubilité est exprimée en g pour 100 g d'eau (valeurs arrondies de tables). Le sucre dépasse 260 g/100 g d'eau à partir d'environ 50 °C et sort du graphe.",
  build:function(k,S){
    var c = k.canvas(340);
    var su = k.select("Soluté", Object.keys(CS).map(function(i){return [i,CS[i].n];}), "kno3");
    var tm = k.slider("Température", 0, 100, 1, 60, "°C");
    var ma = k.slider("Masse de soluté pour 100 g d'eau", 0, 250, 5, 100, "g");
    var ro = k.readouts(["Solubilité à cette T","Masse dissoute","Cristaux déposés","Température de saturation"]);
    var nt = k.note("","");
    k.draw(function(){
      c.clear(); var cur=CS[su.value], T0=tm.value, m=ma.value, s=interp(cur,T0), diss=Math.min(m,s), dep=Math.max(0,m-s);
      var ax=D.axes(c,{x0:0,x1:100,y0:0,y1:260,xl:"T (°C)",yl:"g / 100 g d'eau",stepX:20,stepY:50,l:50});
      D.fn(c,ax,function(x){ return interp(cur,x); },cur.col,3);
      D.line(c,ax.X(T0),ax.Y(0),ax.X(T0),ax.Y(Math.min(260,Math.max(s,m))),P.grey,1.2,[4,4]);
      D.dot(c,ax.X(T0),ax.Y(Math.min(s,260)),5,cur.col); D.dot(c,ax.X(T0),ax.Y(m),7,dep>0?P.red:P.green); T(c,F(m,0)+" g",ax.X(T0)+10,ax.Y(m)-12,{size:12,color:dep>0?P.red:P.green,align:"left"});
      T(c,dep>0?"excès : cristaux":"non saturée",ax.X(Math.min(80,Math.max(20,T0))),ax.Y(Math.min(250,m))+(dep>0?-30:30),{size:12,color:dep>0?P.red:P.green});
      var ts=null; for(var t=0;t<=100;t+=0.1){ if(interp(cur,t)>=m-1e-9){ ts=t; break; } }
      ro.set(0,F(s,1)+" g"); ro.set(1,F(diss,1)+" g"); ro.set(2,F(dep,1)+" g"); ro.set(3,m===0?"—":(ts===null?"jamais (≤ 100 °C)":(ts<=0.05?"≤ 0 °C":F(ts,0)+" °C")));
      nt.set(dep>0?"À "+F(T0,0)+" °C, 100 g d'eau ne dissolvent que "+F(s,1)+" g : il se dépose "+F(dep,1)+" g de cristaux."+(ts!==null?" Il faudrait chauffer à "+F(ts,0)+" °C pour tout dissoudre.":" Même à 100 °C, tout ne se dissout pas."):"Tout est dissous : "+F(m,0)+" g < "+F(s,1)+" g (solubilité). "+(ts!==null&&ts>0.05&&m>0?"En refroidissant sous "+F(ts,0)+" °C, des cristaux apparaîtraient.":""), dep>0?"warn":"ok");
    });
  }
});

/* ---------- 4 · Balance de la dissolution ---------- */
SFA.sim({
  id:"c3-c06-balance", ch:"c06", tag:"Conservation",
  titre:"La balance de la dissolution : rien ne disparaît",
  resume:"Dissous du sucre dans l'eau : la masse totale ne change pas, mais le volume augmente un peu.",
  but:"Fais avancer la dissolution du sucre et lis la balance. Fais ensuite évaporer de l'eau et compare ce qui change (masse totale, concentration) et ce qui ne change pas (masse de sucre).",
  aRetenir:"Dissoudre n'est pas faire disparaître : la masse de la solution est la somme des masses de soluté et de solvant (m = m_soluté + m_eau). La masse se conserve pendant la dissolution. Si l'eau s'évapore, la masse totale diminue mais la masse de soluté reste la même : la solution devient plus concentrée.",
  piege:"Le volume de la solution n'est pas la somme exacte des volumes (le sucre ajoute un peu de volume, ≈ 0,62 mL par gramme) : on ne confond pas masse (qui s'additionne) et volume. Et « le sucre a disparu » est faux : il est dispersé en molécules entre les molécules d'eau. Solubilité du sucre à 20 °C : ≈ 204 g pour 100 g d'eau.",
  build:function(k,S){
    var c = k.canvas(340);
    var ms = k.slider("Masse de sucre", 5, 100, 5, 40, "g");
    var me = k.slider("Masse d'eau", 100, 400, 50, 200, "g");
    var av = k.slider("Avancement de la dissolution", 0, 100, 1, 40, "%");
    var ev = k.slider("Eau évaporée (bécher ouvert, après dissolution)", 0, 60, 5, 0, "g");
    var ro = k.readouts(["Masse sur la balance","Sucre dissous","Volume de la solution","Concentration C<sub>m</sub>"]);
    var nt = k.note("","");
    var R=rng(13), pts=[]; for(var i=0;i<140;i++) pts.push([R(),R()]);
    var lp = k.loop(function(dt){ var v=av.value+dt*25; if(v>=100){ v=100; lp.pause(); } av.set(v); k.redraw(); });
    k.button("Dissoudre", function(){ av.set(0); lp.play(); }, true);
    k.draw(function(){
      c.clear(); CH.bg(c); var W=c.W,H=c.H,g=c.ctx, m=ms.value, we=me.value, e=ev.value, w=we-e, p=av.value/100;
      var evap = p>=0.999 ? e : 0, total=m+we-evap; w=we-evap;   /* l'évaporation n'intervient qu'une fois la dissolution terminée */
      var cap=2.04*w, dissMax=Math.min(m,cap), diss=dissMax*p, left=m-diss;
      var V=(w/0.998)+0.62*diss, rho=diss/V*1000;
      // balance
      var bx=W*0.08, bw=W*0.5, by=H-60;
      rr(c,bx,by,bw,34,"#cfd6e0","#6b7686",2,8); rr(c,bx+bw*0.2,by+6,bw*0.6,22,"#1e2a3a",null,0,4); T(c,F(total,1)+" g",bx+bw/2,by+17,{size:15,color:"#7cf0a5"});
      D.line(c,bx+bw*0.12,by,bx+bw*0.88,by,"#6b7686",5);
      var gx=bx+bw*0.22, gw=bw*0.56, gh=H-110, gy=by-gh, lv=Math.min(0.9,(V/700)+0.08);
      var tint=0.05+0.45*Math.min(1,rho/600);
      beaker(c,gx,gy,gw,gh,lv,"rgba(120,170,220,"+(0.18+tint*0.4).toFixed(2)+")","");
      var lt=gy+gh*(1-lv); pts.forEach(function(q,i){ if(i<diss*1.2){ circ(c,gx+6+q[0]*(gw-12),lt+6+q[1]*(gy+gh-lt-12),2.3,"#f2d9a6","#c9a45c",0.6); } });
      var ncr=Math.min(60,Math.round(left*1.3)); for(var j=0;j<ncr;j++){ var q=pts[j]; circ(c,gx+6+q[0]*(gw-12),gy+gh-5-q[1]*14,2.6,"#fff","#c9a45c",1); }
      // texte à droite
      var tx=W*0.62; T(c,"sucre : "+F(m,0)+" g",tx,28,{size:12,color:P.ink,align:"left"}); T(c,"+ eau : "+F(we,0)+" g",tx,46,{size:12,color:P.ink,align:"left"});
      T(c,"= "+F(m+we,0)+" g au départ",tx,64,{size:12,color:P.acc,align:"left"});
      T(c,"Balance maintenant :",tx,100,{size:12,color:P.ink,align:"left"}); T(c,F(total,1)+" g",tx,122,{size:15,color:p>=0.999&&e>0?P.red:P.green,align:"left"});
      T(c,evap>0?"(−"+F(evap,0)+" g d'eau évaporés)":"masse conservée !",tx,142,{size:12,color:P.grey,align:"left"});
      ro.set(0,F(total,1)+" g"); ro.set(1,F(diss,1)+" g"+(left>0.05?" ("+F(left,1)+" g non dissous)":"")); ro.set(2,F(V,0)+" mL"); ro.set(3,F(rho,0)+" g/L");
      nt.set(evap>0?"L'eau a perdu "+F(evap,0)+" g : la balance baisse, mais le sucre dissous ("+F(diss,0)+" g) n'a pas bougé. Le volume diminue, C<sub>m</sub> = "+F(diss,0)+" ÷ "+F(V/1000,3)+" = "+F(rho,0)+" g/L : plus concentré."+(left>0.05?" Attention : il n'y a plus assez d'eau, il reste "+F(left,1)+" g de sucre non dissous (saturation).":""):(p<0.999?"Pendant la dissolution la balance indique toujours "+F(total,1)+" g : la masse se conserve.":"Dissolution terminée : "+F(total,1)+" g = "+F(m,0)+" g + "+F(we,0)+" g. Le volume est de "+F(V,0)+" mL, un peu plus que "+F(we/0.998,0)+" mL d'eau seule."),evap>0?"warn":"ok");
    });
  }
});
})();
