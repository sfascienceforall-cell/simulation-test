/* Chapitre 7 · La réaction chimique : transformation et conservation de la masse */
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

/* ---------- 1 · Vase clos / vase ouvert ---------- */
SFA.sim({
  id:"c3-c07-lavoisier", ch:"c07", tag:"Expérience",
  titre:"Lavoisier : la masse mesurée, flacon fermé ou ouvert",
  resume:"Bicarbonate + vinaigre : le gaz formé s'échappe ou reste dans un ballon, et la balance le montre.",
  but:"Choisis la masse de bicarbonate, ferme (ballon) ou ouvre le flacon, puis lance la réaction. Lis la balance avant et après.",
  aRetenir:"Dans une transformation chimique, la masse totale se conserve : masse des réactifs consommés = masse des produits formés. Si la balance baisse, c'est qu'un produit gazeux s'est échappé : sa masse est la perte observée. Réaction : NaHCO₃ + CH₃COOH → CH₃COONa + H₂O + CO₂.",
  piege:"« La masse a diminué, donc elle n'est pas conservée » est faux : le gaz est parti dans l'air. Les atomes ne sont ni créés ni détruits, ils sont réarrangés. (Dans la simulation, on néglige la poussée d'Archimède du ballon, et le vinaigre est en excès : 100 g de vinaigre à 5 % suffisent jusqu'à 7 g de bicarbonate. Masses molaires arrondies : Na 23, H 1, C 12, O 16.)",
  build:function(k,S){
    var c = k.canvas(360);
    var ms = k.slider("Masse de bicarbonate", 1, 7, 0.5, 4, "g");
    var md = k.seg("Flacon", [["clos","Fermé (ballon)"],["ouvert","Ouvert"]], "clos");
    var ro = k.readouts(["Balance avant","Balance maintenant","CO₂ formé","Avant − après"]);
    var nt = k.note("","");
    var p=0, R=rng(2), bub=[];
    var lp = k.loop(function(dt){ p=Math.min(1,p+dt/5); if(Math.random()<0.7) bub.push({x:R(),y:0,v:25+R()*40,life:1}); bub.forEach(function(b){ b.y+=b.v*dt; b.life-=dt*1.1; }); bub=bub.filter(function(b){return b.life>0;}); if(p>=1){ bub=[]; lp.pause(); } k.redraw(); });
    k.button("Lancer la réaction", function(){ p=0; lp.play(); }, true);
    k.button("Remettre à zéro", function(){ p=0; lp.pause(); bub=[]; });
    ms.el.addEventListener("input", function(){ p=0; });
    md.set && 0;
    k.draw(function(){
      c.clear(); var W=c.W,H=c.H,g=c.ctx, m=ms.value, base=180, M0=base+m, co2=m*44/84, open=md.value==="ouvert", small=W<420;
      CH.bg(c);
      var bal = open ? M0 - co2*p : M0;
      var fw=Math.min(W*0.42,170), fx=Math.max(10,W*0.06), fh=Math.min(H-150,190), fy=H-64-fh;
      CH.scale(c,fx-10,H-58,fw+20,F(bal,2)+" g",open&&p>0?"#ffb15c":"#7cf0a5");
      CH.flask(c,fx,fy,fw,fh,0.34+0.0*p,"rgba(240,226,150,.75)");
      /* bulles */
      bub.forEach(function(b){ var bx=fx+fw*0.2+b.x*fw*0.6, by=fy+fh*0.92-b.y*1.5; if(by>fy+fh*0.62) CH.ball(c,bx,by,2.8+b.x*2,"rgba(255,255,255,"+b.life.toFixed(2)+")","",{lw:.6,stroke:"#8aa0bf"}); });
      /* ballon ou gaz qui s'échappe */
      var vol=co2/44*24*p, r=5+Math.pow(Math.max(vol,0)/2,1/3)*Math.min(38,fw*0.3), nx=fx+fw/2;
      if(!open){ D.line(c,nx,fy+4,nx,fy-4,"#a33",5); D.glow(c,nx,fy-6-r,r*1.3,P.red,.25); CH.ball(c,nx,fy-6-r,r,"#e07b7b","",{lw:2,stroke:"#a33"}); if(r>16) D.text(c,F(vol,1)+" L",nx,fy-6-r,{size:12,color:"#fff"}); }
      else if(p>0&&p<1){ for(var i=0;i<5;i++){ var ph=((Date.now()/900)+i/5)%1, yy=fy-6-ph*70, xx=nx+Math.sin(i*2+Date.now()/400)*12; g.save(); g.globalAlpha=1-ph; D.text(c,"CO₂",xx,yy,{size:11.5,color:P.grey}); g.restore(); } D.label(c,"gaz qui s'échappe",nx,fy-82,{size:11,color:P.red}); }
      /* bilan */
      var tx=W*0.52, tw=W-tx-8, rows=[["NaHCO₃ consommé",m,P.acc],["CH₃COOH consommé",m*60/84,P.acc],["CH₃COONa formé",m*82/84,P.green],["H₂O formée",m*18/84,P.green],["CO₂ formé",co2,P.green]];
      D.panel(c,tx-6,8,tw+6,small?188:196,{shadow:false,title:"Bilan (masses en g)"});
      rows.forEach(function(r2,i){ var yy=44+i*21+(i>1?10:0); D.text(c,r2[0],tx+4,yy,{size:small?11:12,color:r2[2],align:"left"}); D.text(c,F(r2[1]*p,2),W-14,yy,{size:small?11:12,color:r2[2],align:"right",mono:true}); });
      D.line(c,tx+4,152,W-14,152,"#d7dee8",1);
      D.text(c,"Réactifs : "+F((m+m*60/84)*p,2)+" g",tx+4,168,{size:small?11:12,color:P.ink,align:"left",weight:800}); D.text(c,"Produits : "+F((m*82/84+m*18/84+co2)*p,2)+" g",tx+4,186,{size:small?11:12,color:P.ink,align:"left",weight:800});
      D.label(c,"= masse conservée",tx+tw/2,H-24>210?210:206,{size:11,color:P.green});
      ro.set(0,F(M0,2)+" g"); ro.set(1,F(bal,2)+" g"); ro.set(2,F(co2*p,2)+" g"); ro.set(3,F(M0-bal,2)+" g");
      nt.set(open?(p>=1?"Flacon ouvert : le CO₂ est parti dans l'air, la balance a perdu "+F(co2,2)+" g, exactement la masse du gaz formé. La masse totale (flacon + gaz échappé) est conservée.":"Flacon ouvert : le gaz s'échappe, la balance baisse."):"Flacon fermé : le CO₂ reste dans le ballon, la balance indique toujours "+F(M0,2)+" g. Rien n'est perdu.", open&&p>0?"warn":"ok");
    });
  }
});

/* ---------- 2 · Équilibrage ---------- */
var RX = [
 {n:"Synthèse de l'eau", sp:[["H₂",{H:2}],["O₂",{O:2}],["H₂O",{H:2,O:1}]], nr:2, sol:[2,1,2]},
 {n:"Synthèse de l'ammoniac", sp:[["N₂",{N:2}],["H₂",{H:2}],["NH₃",{N:1,H:3}]], nr:2, sol:[1,3,2]},
 {n:"Combustion du méthane", sp:[["CH₄",{C:1,H:4}],["O₂",{O:2}],["CO₂",{C:1,O:2}],["H₂O",{H:2,O:1}]], nr:2, sol:[1,2,1,2]},
 {n:"Combustion du propane", sp:[["C₃H₈",{C:3,H:8}],["O₂",{O:2}],["CO₂",{C:1,O:2}],["H₂O",{H:2,O:1}]], nr:2, sol:[1,5,3,4]},
 {n:"Rouille du fer", sp:[["Fe",{Fe:1}],["O₂",{O:2}],["Fe₂O₃",{Fe:2,O:3}]], nr:2, sol:[4,3,2]},
 {n:"Oxydation de l'aluminium", sp:[["Al",{Al:1}],["O₂",{O:2}],["Al₂O₃",{Al:2,O:3}]], nr:2, sol:[4,3,2]},
 {n:"Combustion du magnésium", sp:[["Mg",{Mg:1}],["O₂",{O:2}],["MgO",{Mg:1,O:1}]], nr:2, sol:[2,1,2]},
 {n:"Décomposition du chlorate de potassium", sp:[["KClO₃",{K:1,Cl:1,O:3}],["KCl",{K:1,Cl:1}],["O₂",{O:2}]], nr:1, sol:[2,2,3]},
 {n:"Sodium dans l'eau", sp:[["Na",{Na:1}],["H₂O",{H:2,O:1}],["NaOH",{Na:1,O:1,H:1}],["H₂",{H:2}]], nr:2, sol:[2,2,2,1]},
 {n:"Aluminium dans l'acide chlorhydrique", sp:[["Al",{Al:1}],["HCl",{H:1,Cl:1}],["AlCl₃",{Al:1,Cl:3}],["H₂",{H:2}]], nr:2, sol:[2,6,2,3]},
 {n:"Calcaire et acide chlorhydrique", sp:[["CaCO₃",{Ca:1,C:1,O:3}],["HCl",{H:1,Cl:1}],["CaCl₂",{Ca:1,Cl:2}],["H₂O",{H:2,O:1}],["CO₂",{C:1,O:2}]], nr:2, sol:[1,2,1,1,1]}
];
var ELC = {H:"#b6c4d8",O:"#f19a8f",N:"#8fb0f2",C:"#7f8794",Fe:"#c97b4f",Al:"#a9b4c1",Mg:"#b7d8a0",Na:"#a9a0e6",K:"#d6a0e6",Cl:"#7ed1a8",Ca:"#e6d28a"};
SFA.sim({
  id:"c3-c07-equilibrage", ch:"c07", tag:"Classique",
  titre:"Équilibrer une équation : compter les atomes de chaque côté",
  resume:"Ajuste les coefficients : chaque molécule est dessinée autant de fois que son coefficient, et les atomes de chaque élément sont comptés avant et après la flèche.",
  but:"Choisis une réaction et règle les coefficients (touche ▲ ▼ au-dessus et au-dessous de chaque formule, ou curseurs). Chaque formule est dessinée autant de fois que son coefficient ; en bas, les atomes de chaque élément sont comptés à gauche et à droite. Équilibre-les avec les plus petits coefficients entiers. Au début, une démonstration montre la méthode : on repère un élément qui n'est pas équilibré, puis on change un coefficient.",
  aRetenir:"Une équation est équilibrée quand chaque élément a le même nombre d'atomes à gauche et à droite : les atomes se conservent. On ajuste uniquement les <b>coefficients</b> placés devant les formules, avec les plus petits nombres entiers possibles.",
  piege:"On ne change jamais les <b>indices</b> d'une formule : H₂O est de l'eau, H₂O₂ est un autre corps. Un coefficient multiplie toute la formule : 3 H₂O contient 6 atomes H et 3 atomes O. Une équation équilibrée avec des coefficients ayant un diviseur commun (4, 2, 4) n'est pas minimale.",
  build:function(k,S){
    var D = LABC, c = k.canvas(530, {studio:true});
    D.adapt(c, function(w){ return w < 520 ? (w >= 440 ? 552 : 540) : 540; });
    var BC = {H:"#e8edf3", O:"#d6392f", N:"#3b6fd6", C:"#4a5568", Fe:"#b0643a", Al:"#9aa6b6", Mg:"#7bb05f", Na:"#8a63d6", K:"#b25ac8", Cl:"#2fa84f", Ca:"#d9b53a"};
    var RAD = {H:0.28, C:0.36, N:0.36, O:0.36, Cl:0.42, Fe:0.44, Al:0.44, Mg:0.44, Na:0.46, K:0.5, Ca:0.48};
    /* modèles compacts : atomes accolés (distance ≈ 0,78 × somme des rayons) */
    var SHP = {"H₂":[["H", -0.22, 0], ["H", 0.22, 0]], "O₂":[["O", -0.28, 0], ["O", 0.28, 0]], "N₂":[["N", -0.28, 0], ["N", 0.28, 0]],
      "H₂O":[["O", 0, -0.12], ["H", -0.4, 0.18], ["H", 0.4, 0.18]], "NH₃":[["N", 0, 0.04], ["H", -0.45, 0.26], ["H", 0.45, 0.26], ["H", 0, -0.46]],
      "CH₄":[["C", 0, 0], ["H", -0.5, 0], ["H", 0.5, 0], ["H", 0, -0.5], ["H", 0, 0.5]], "CO₂":[["O", -0.56, 0], ["C", 0, 0], ["O", 0.56, 0]],
      "C₃H₈":[["C", -0.56, 0], ["C", 0, 0], ["C", 0.56, 0], ["H", -0.56, -0.48], ["H", -0.56, 0.48], ["H", 0, -0.48], ["H", 0, 0.48], ["H", 0.56, -0.48], ["H", 0.56, 0.48], ["H", -1.06, 0], ["H", 1.06, 0]],
      "Fe":[["Fe", 0, 0]], "Al":[["Al", 0, 0]], "Mg":[["Mg", 0, 0]], "Na":[["Na", 0, 0]],
      "Fe₂O₃":[["Fe", -0.38, 0.3], ["Fe", 0.38, 0.3], ["O", -0.66, -0.24], ["O", 0, -0.32], ["O", 0.66, -0.24]], "Al₂O₃":[["Al", -0.38, 0.3], ["Al", 0.38, 0.3], ["O", -0.66, -0.24], ["O", 0, -0.32], ["O", 0.66, -0.24]],
      "MgO":[["Mg", -0.3, 0], ["O", 0.32, 0]], "KClO₃":[["K", -0.72, 0], ["Cl", 0, 0], ["O", 0.22, -0.56], ["O", 0.6, 0.06], ["O", 0.18, 0.58]], "KCl":[["K", -0.36, 0], ["Cl", 0.36, 0]],
      "NaOH":[["Na", -0.52, 0], ["O", 0.12, 0], ["H", 0.6, 0]], "AlCl₃":[["Al", 0, 0.04], ["Cl", 0, -0.66], ["Cl", -0.58, 0.36], ["Cl", 0.58, 0.36]], "HCl":[["H", -0.32, 0], ["Cl", 0.23, 0]],
      "CaCO₃":[["Ca", -0.76, -0.24], ["C", 0.12, 0], ["O", 0.12, -0.56], ["O", -0.37, 0.28], ["O", 0.6, 0.28]], "CaCl₂":[["Cl", -0.7, 0], ["Ca", 0, 0], ["Cl", 0.7, 0]]};
    var st = {T:0, dt:0, step:0, hold:0, path:null, prev:null, born:{}, cnt:{}, ph:0}, G = {btn:[]}, STEP = 2.0;
    function stop(){ demo.stop(); }
    var rx = k.select("Réaction", RX.map(function(r, i){ return [i, r.n]; }), 0, function(){ stop(); setup(); });
    var sl = []; for (var q = 0; q < 5; q++) sl.push(k.slider("Coefficient " + (q + 1), 1, 8, 1, 1, "", function(){ stop(); }));
    var demo = D.demo(k, function(){ rx.set(0); setup(); st.dt = 0; st.hold = 0; });
    var ro = k.readouts(["Équation", "Bilan"]);
    var nt = k.note("", "");
    function sub(f){ return f.replace(/([₀-₉]+)/g, function(m){ return "_{" + m.split("").map(function(ch){ return "₀₁₂₃₄₅₆₇₈₉".indexOf(ch); }).join("") + "}"; }); }
    function setup(){ var r = RX[+rx.value]; sl.forEach(function(s, i){ var d = s.el.parentNode; d.style.display = i < r.sp.length ? "" : "none"; var lab = d.querySelector("label span"); if (lab) lab.textContent = "Coefficient devant " + (r.sp[i] ? r.sp[i][0] : ""); s.set(1); }); st.path = path(r); st.step = 0; st.hold = 0; st.dt = 0; st.prev = null; st.born = {}; st.cnt = {}; }
    function tally(r, co){ var els = [], L = {}, R = {}; r.sp.forEach(function(s){ Object.keys(s[1]).forEach(function(e){ if (els.indexOf(e) < 0) els.push(e); }); });
      els.forEach(function(e){ L[e] = 0; R[e] = 0; }); r.sp.forEach(function(s, i){ Object.keys(s[1]).forEach(function(e){ if (i < r.nr) L[e] += co[i] * s[1][e]; else R[e] += co[i] * s[1][e]; }); });
      return {els:els, L:L, R:R, ok:els.every(function(e){ return L[e] === R[e]; })}; }
    /* méthode de la démonstration : à chaque étape, un élément non équilibré et le coefficient qu'on augmente */
    function path(r){ var co = r.sp.map(function(){ return 1; }), out = [], guard = 0;
      while (co.some(function(v, i){ return v < r.sol[i]; }) && guard++ < 40){ var best = -1, bs = 1e9, ta0 = tally(r, co);
        co.forEach(function(v, i){ if (v >= r.sol[i]) return; var t = co.slice(); t[i]++; var ta = tally(r, t), sc = 0; ta.els.forEach(function(e){ sc += Math.abs(ta.L[e] - ta.R[e]); }); if (sc < bs){ bs = sc; best = i; } });
        var el = null; Object.keys(r.sp[best][1]).forEach(function(e){ if (!el && ta0.L[e] !== ta0.R[e]) el = e; }); if (!el) el = Object.keys(r.sp[best][1])[0];
        out.push({i:best, e:el}); co[best]++; }
      return out; }
    function gcd(a, b){ return b ? gcd(b, a % b) : a; }
    setup();
    c.pointer(function(type, pt){
      var hit = null; G.btn.forEach(function(b){ if (pt.x >= b.x && pt.x <= b.x + b.w && pt.y >= b.y && pt.y <= b.y + b.h) hit = b; });
      if (type === "move"){ c.cv.style.cursor = hit ? "pointer" : "default"; return; }
      if (type === "down" && hit){ stop(); var s = sl[hit.i]; s.set(s.value + hit.d); render(); }
    });
    function atom(ctx, x, y, r, el){ var col = BC[el]; if (D.dk(ctx) && el === "C") col = "#7d8aa0"; D.raw(ctx, function(){ D.ball(ctx, x, y, r, col); ctx.strokeStyle = "rgba(19,35,58,.2)"; ctx.lineWidth = 0.8; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.stroke(); }); }
    function molecule(ctx, f, cx, cy, s){ var sh = SHP[f] || [["H", 0, 0]], ord = sh.slice().sort(function(a, b){ return RAD[b[0]] - RAD[a[0]]; });
      ord.forEach(function(a){ atom(ctx, cx + a[1] * s, cy + a[2] * s, RAD[a[0]] * s, a[0]); }); }
    function box(f){ var sh = SHP[f] || [["H", 0, 0]], x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; sh.forEach(function(a){ var r = RAD[a[0]]; x0 = Math.min(x0, a[1] - r); x1 = Math.max(x1, a[1] + r); y0 = Math.min(y0, a[2] - r); y1 = Math.max(y1, a[2] + r); }); return [x1 - x0, y1 - y0, (x0 + x1) / 2, (y0 + y1) / 2]; }
    function pop(key, n){ var b = st.born[key]; if (!b) return 1; return n >= b.from ? D.clamp((st.T - b.t) / 0.3, 0, 1) : 1; }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, wide = W >= 440, dk = D.dk(ctx), r = RX[+rx.value], n = r.sp.length, co = r.sp.map(function(s, i){ return Math.round(sl[i].value); }), i;
      var ta = tally(r, co), g0 = co.reduce(function(a, b){ return gcd(a, b); }, 0), min = g0 === 1, good = ta.ok && min;
      /* nouvelles molécules et nouvelles billes : elles apparaissent en 0,3 s */
      if (!st.prev || st.prev.length !== n) st.prev = co.slice();
      co.forEach(function(v, j){ if (v > st.prev[j]) st.born["m" + j] = {from:st.prev[j], t:st.T}; st.prev[j] = v; });
      ta.els.forEach(function(e){ ["L", "R"].forEach(function(sd){ var key = sd + e, v = ta[sd][e]; if (st.cnt[key] != null && v > st.cnt[key]) st.born[key] = {from:st.cnt[key], t:st.T}; st.cnt[key] = v; }); });
      var dstep = demo.on && st.path && st.step < st.path.length ? st.path[st.step] : null, blink = dstep && st.dt >= 0.3 && st.dt < 1.2 ? 0.5 + 0.5 * Math.sin((st.dt - 0.3) * 14) : 0;
      c.clear(); D.paper(ctx, W, H);
      /* ---- équation en grand ---- */
      var hh = wide ? 76 : 70; D.card(ctx, 10, 10, W - 20, hh, {stroke:good ? "rgba(15,122,92,.5)" : "rgba(15,27,45,.09)"});
      var parts = []; r.sp.forEach(function(s, j){ if (j === r.nr) parts.push(["→", D.MUT]); else if (j) parts.push(["+", D.MUT]); parts.push([(co[j] > 1 ? co[j] + " " : "") + sub(s[0]), D.INK, co[j] > 1]); });
      var eqs = wide ? 27 : 23, gap = 8; function eqW(sz){ var w = 0; parts.forEach(function(p){ w += D.tw(ctx, p[0], sz, 800) + gap; }); return w - gap; }
      while (eqs > 14 && eqW(eqs) > W - 44) eqs -= 0.5;
      var ex = W / 2 - eqW(eqs) / 2, ey = 10 + hh * 0.38;
      parts.forEach(function(p){ var tw = D.tw(ctx, p[0], eqs, 800);
        if (p[2]){ var num = p[0].split(" ")[0], nw = D.tw(ctx, num + " ", eqs, 800); D.T(ctx, num, ex, ey, {s:eqs, w:800, c:D.BLUE, a:"left"}); D.T(ctx, p[0].slice(num.length + 1), ex + nw, ey, {s:eqs, w:800, c:p[1], a:"left"}); }
        else D.T(ctx, p[0], ex, ey, {s:eqs, w:800, c:p[1], a:"left"});
        ex += tw + gap; });
      var bad = ta.els.filter(function(e){ return ta.L[e] !== ta.R[e]; }), stt;
      if (good) stt = "équilibrée ✓ : " + ta.els.map(function(e){ return e + " " + ta.L[e] + " = " + ta.R[e]; }).join(" · ");
      else if (ta.ok) stt = "équilibrée, mais pas minimale : divise tout par " + g0;
      else stt = "pas encore : " + bad.map(function(e){ return e + " " + ta.L[e] + " ≠ " + ta.R[e]; }).join(" · ");
      var sts = wide ? 14.5 : 12.5; while (sts > 11 && D.tw(ctx, stt, sts, 700) > W - 44) sts -= 0.5;
      if (D.tw(ctx, stt, sts, 700) > W - 44) stt = good ? "équilibrée ✓" : ta.ok ? "pas minimale : ÷ " + g0 : "pas encore : " + bad.join(", ") + " à revoir";
      D.T(ctx, stt, W / 2, 10 + hh * 0.76, {s:sts, w:800, c:good ? D.GREEN : ta.ok ? D.ORANGE : D.RED});
      /* ---- comptage : carte resserrée, hauteur selon le nombre d'éléments ---- */
      var ne = ta.els.length, rowH = 30, th = 30 + ne * rowH + 6, ty = H - 10 - th;
      /* ---- formules dessinées autant de fois que le coefficient ---- */
      var my = 10 + hh + 10, mh = ty - 10 - my; D.card(ctx, 10, my, W - 20, mh);
      var gP = wide ? 16 : 12, gA = wide ? 56 : 42, totalGap = (n - 2) * gP + gA, cw = (W - 36 - totalGap) / n, x = 18; G.btn = [];
      var bH = 24, aTop = my + 8 + bH + 28, aH = mh - (8 + bH + 28) - (22 + bH + 6);
      r.sp.forEach(function(sp, j){
        if (j === r.nr){ D.arrow(ctx, x + 4, aTop + aH / 2, x + gA - 4, aTop + aH / 2, D.MUT, 2.6, 10); x += gA; }
        else if (j){ D.T(ctx, "+", x + gP / 2, aTop + aH / 2, {s:20, w:800, c:D.MUT}); x += gP; }
        var cx = x + cw / 2, nC = co[j], bx = box(sp[0]), best = null, gp = 0.6;
        for (var cols = 1; cols <= 4; cols++){ var rows = Math.ceil(nC / cols), s = Math.min((cw - 6) / (cols * (bx[0] + gp)), aH / (rows * (bx[1] + gp)), wide ? 52 : 44); if (!best || s > best.s + 0.01) best = {s:s, cols:cols, rows:rows}; }
        var s = best.s, cl = best.cols, rw = best.rows;
        for (i = 0; i < nC; i++){ var ci = i % cl, ri = Math.floor(i / cl), inRow = Math.min(cl, nC - ri * cl), pu = pop("m" + j, i), sp2 = s * (0.2 + 0.8 * D.ease(pu)) * (1 + 0.12 * Math.sin(pu * Math.PI));
          var mx = cx + (ci - (inRow - 1) / 2) * (bx[0] + gp) * s - bx[2] * s, myy = aTop + aH / 2 + (ri - (rw - 1) / 2) * (bx[1] + gp) * s - bx[3] * s;
          ctx.save(); ctx.globalAlpha = Math.min(1, pu * 2); molecule(ctx, sp[0], mx, myy, sp2); ctx.restore(); }
        var cTop = my + 8, cBot = aTop + aH + 22, hl = dstep && dstep.i === j && blink > 0;
        [[1, "▲", cTop], [-1, "▼", cBot]].forEach(function(b){ var bw = Math.min(46, cw - 4), bx0 = cx - bw / 2, dis = b[0] < 0 ? nC <= 1 : nC >= 8;
          if (hl && b[0] > 0) D.glow(ctx, cx, b[2] + bH / 2, 20, "#7fb2ff", 0.4 + 0.5 * blink);
          D.T(ctx, b[1], cx, b[2] + bH / 2 + 0.5, {s:17, w:800, c:dis ? "rgba(19,35,58,.25)" : D.BLUE});
          G.btn.push({x:bx0 - 4, y:b[2] - 4, w:bw + 8, h:bH + 8, i:j, d:b[0]}); });
        var bp = pop("m" + j, nC - 1), cpu = 1 + 0.35 * Math.sin(D.clamp((st.T - (st.born["m" + j] ? st.born["m" + j].t : -9)) / 0.3, 0, 1) * Math.PI);
        D.T(ctx, String(nC), cx, cTop + bH + 13, {s:(wide ? 21 : 19) * cpu, w:800, c:nC > 1 ? D.BLUE : "#a3adba"});
        var fl = sub(sp[0]), fs = wide ? 15 : 13; while (fs > 11 && D.tw(ctx, fl, fs, 800) > cw - 2) fs -= 0.5;
        D.T(ctx, fl, cx, aTop + aH + 10, {s:fs, w:800, c:D.INK});
        x += cw; });
      /* ---- comptage des atomes ---- */
      D.card(ctx, 10, ty, W - 20, th);
      var cxm = W / 2, half = Math.min(150, cxm - 10 - 40 - 32);
      D.T(ctx, "avant (réactifs)", cxm - 32 - Math.min(half, 90) / 2 - 10, ty + 15, {s:11.5, w:800, c:D.MUT}); D.T(ctx, "après (produits)", cxm + 32 + Math.min(half, 90) / 2 + 10, ty + 15, {s:11.5, w:800, c:D.MUT});
      function brOf(cnt){ var perRow = Math.max(1, Math.ceil(cnt / (cnt > 36 ? 4 : cnt > 24 ? 3 : cnt > 12 ? 2 : 1))), nr = Math.ceil(cnt / perRow); return {pr:perRow, nr:nr, br:Math.max(1.8, Math.min(8, half / (perRow * 2.3), (rowH - 6) / (nr * 2.3)))}; }
      var maxLW = 20; ta.els.forEach(function(e){ var q = brOf(ta.L[e]); maxLW = Math.max(maxLW, q.pr * q.br * 2.3); });
      ta.els.forEach(function(e, j){ var yy = ty + 30 + (j + 0.5) * rowH, eq = ta.L[e] === ta.R[e], bl = dstep && dstep.e === e && blink > 0;
        if (bl) D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = 0.5 + 0.5 * blink; ctx.fillStyle = dk ? "rgba(255,122,122,.12)" : "rgba(200,55,45,.08)"; D.rr(ctx, 16, yy - rowH / 2 + 2, W - 32, rowH - 4, 6); ctx.fill(); ctx.fillStyle = dk ? "#ff7a7a" : "#c8372d"; ctx.fillRect(16, yy - rowH / 2 + 3, 3, rowH - 6); ctx.restore(); });
        var ex0 = Math.max(28, cxm - 32 - maxLW - 22); atom(ctx, ex0, yy, 11.5, e); D.raw(ctx, function(){ D.T(ctx, e, ex0, yy + 0.5, {s:11, w:800, c:e === "H" || e === "Ca" || e === "Al" ? "#13233a" : "#ffffff"}); });
        [[ta.L[e], -1, "L"], [ta.R[e], 1, "R"]].forEach(function(sd){ var cnt = sd[0], q = brOf(cnt), perRow = q.pr, nr = q.nr, br = q.br;
          for (var u = 0; u < cnt; u++){ var ci = u % perRow, ri = Math.floor(u / perRow), xx = sd[1] < 0 ? cxm - 32 - br - ci * br * 2.3 : cxm + 32 + br + ci * br * 2.3, yb = yy + (ri - (nr - 1) / 2) * br * 2.3, pu = pop(sd[2] + e, u);
            atom(ctx, xx, yb, br * (0.3 + 0.7 * D.ease(pu)), e); } });
        var pl = ta.L[e] + (eq ? " = " : " ≠ ") + ta.R[e]; D.tag(ctx, pl, cxm, yy, {s:12, c:eq ? D.GREEN : D.RED, bg:dk ? null : eq ? "rgba(15,122,92,.10)" : "rgba(200,55,45,.10)"}); });
      /* ---- lectures ---- */
      var cs = function(j){ return (co[j] === 1 ? "" : co[j] + " ") + r.sp[j][0]; };
      var eqn = r.sp.slice(0, r.nr).map(function(s, j){ return cs(j); }).join(" + ") + " → " + r.sp.slice(r.nr).map(function(s, j){ return cs(j + r.nr); }).join(" + ");
      ro.set(0, eqn); ro.set(1, ta.ok ? (min ? "équilibrée ✓" : "équilibrée, mais pas minimale (÷ " + g0 + ")") : "pas équilibrée");
      nt.set(ta.ok ? (min ? "<b>Équation équilibrée</b> avec les plus petits coefficients entiers. Les atomes se conservent : rien ne se perd, rien ne se crée." : "Les atomes sont conservés, mais les coefficients ont un diviseur commun (" + g0 + ") : divise-les pour obtenir l'équation minimale.") : "Compare les rangées : " + bad.map(function(e){ return "<b>" + e + "</b> (" + ta.L[e] + " ≠ " + ta.R[e] + ")"; }).join(", ") + ". Change un coefficient (pas un indice !).", good ? "ok" : "warn");
    }
    k.draw(render);
    var lp = k.loop(function(dt){ st.T += dt;
      if (demo.on){ st.dt += dt; var P = st.path;
        if (st.step < P.length){ if (st.dt >= 1.2 && !st.did){ var sp = P[st.step]; sl[sp.i].set(sl[sp.i].value + 1); st.did = true; }
          if (st.dt > STEP){ st.step++; st.did = false; st.dt = 0.3; } }
        else { st.hold += dt; if (st.hold > 3){ rx.set((+rx.value + 1) % RX.length); setup(); st.dt = 0; st.did = false; } } }
      render(); });
    lp.play();
  }
});

/* ---------- 3 · Combustion du magnésium ---------- */
SFA.sim({
  id:"c3-c07-magnesium", ch:"c07", tag:"Expérience",
  titre:"Combustion du magnésium : pourquoi la poudre blanche est plus lourde",
  resume:"Le magnésium brûle avec une lumière blanche éblouissante dans un creuset posé sur une balance : la masse augmente, car il fixe du dioxygène de l'air.",
  but:"Allume le ruban de magnésium (bouton « Enflammer » ou touche le creuset) et lis la balance pendant qu'il brûle. Compare le creuset ouvert (le dioxygène vient de l'air) et l'enceinte fermée (la masse ne bouge pas, et la combustion s'arrête quand le dioxygène est épuisé). Règle la masse de magnésium et le volume d'air.",
  aRetenir:"2 Mg + O₂ → 2 MgO. Les masses se conservent : 3 g de magnésium fixent 2 g de dioxygène et donnent 5 g d'oxyde de magnésium. Dans un creuset ouvert, la masse mesurée augmente (le dioxygène venait de l'air). Dans une enceinte fermée, la masse totale est constante, et la combustion s'arrête quand le dioxygène est épuisé.",
  piege:"« La masse augmente, donc de la matière a été créée » est faux : le dioxygène de l'air est entré dans la matière solide. Modèle simplifié (M(Mg) = 24 g/mol, M(O) = 16 g/mol : rapport 3 : 2 : 5) ; l'air contient environ 0,28 g de dioxygène par litre à 20 °C. En vrai, un peu de fumée blanche d'oxyde s'échappe du creuset ouvert : on la néglige ici. Enceinte fermée : la balance a été tarée avec l'enceinte et son air, elle n'affiche que le magnésium et ce qu'il devient. Le diazote de l'air ne réagit presque pas : le magnésium très chaud peut quand même former un peu de nitrure de magnésium (Mg₃N₂), qu'on néglige ici. Les masses affichées sont arrondies au centième, et la masse d'oxyde affichée est la somme des deux masses affichées. Ne regarde jamais directement la flamme du magnésium.",
  build:function(k,S){
    var D = LABC, c = k.canvas(520, {studio:true});
    D.adapt(c, function(w){ return w >= 440 ? 558 : 542; });
    var st = {burn:false, T:0, dt:0, phase:0, flash:0}, G = {};
    function stop(){ demo.stop(); }
    var ms = k.slider("Masse de magnésium", 0.5, 6, 0.5, 3, "g", function(){ stop(); av.set(0); st.burn = false; });
    var md = k.seg("Dispositif", [["ouvert", "Creuset ouvert"], ["clos", "Enceinte fermée"]], "ouvert", function(){ stop(); av.set(0); st.burn = false; });
    var vs = k.slider("Volume d'air dans l'enceinte (si fermée)", 0.5, 5, 0.5, 2, "L", function(){ stop(); av.set(0); st.burn = false; });
    var av = k.slider("Progression de la combustion", 0, 100, 1, 0, "%", function(){ stop(); st.burn = false; });
    k.button("Enflammer", function(){ stop(); ignite(); }, true);
    var demo = D.demo(k, function(){ md.set("ouvert"); av.set(0); st.dt = 0; st.phase = 0; st.burn = false; });
    var ro = k.readouts(["Mg qui brûle", "O₂ consommé", "MgO formé", "Mg restant"]);
    var nt = k.note("", "");
    function ignite(){ av.set(0); st.burn = true; st.flash = 0.4; }
    function r2(v){ return Math.round(v * 100 + (v < 0 ? -1e-7 : 1e-7)) / 100; }
    function f2(v){ return r2(v).toFixed(2).replace(".", ",").replace("-", "−"); }
    function hsh(i, s){ var x = Math.sin(i * 127.1 + s * 311.7) * 43758.5453; return x - Math.floor(x); }
    function inR(R, pt){ return R && pt.x >= R.x && pt.x <= R.x + R.w && pt.y >= R.y && pt.y <= R.y + R.h; }
    c.pointer(function(type, pt){
      if (type === "move"){ c.cv.style.cursor = inR(G.cru, pt) ? "pointer" : "default"; return; }
      if (type === "down" && inR(G.cru, pt)){ stop(); ignite(); }
    });
    /* valeurs affichées : Mg et O₂ arrondis au centième, MgO = leur somme, Mg restant = m − Mg brûlé (additions toujours justes) */
    function model(){ var m = ms.value, open = md.value === "ouvert", o2av = 0.28 * vs.value, mb = open ? m : Math.min(m, 1.5 * o2av), p = av.value / 100;
      var dMg = r2(mb * p), dO2 = r2(2 / 3 * mb * p);
      return {m:m, open:open, o2av:o2av, mb:mb, p:p, dMg:dMg, dO2:dO2, dMgO:r2(dMg + dO2), dLeft:r2(m - dMg), o2frac:mb > 0 ? 2 / 3 * mb * p / Math.max(1e-9, o2av) : 0, left:m - mb}; }
    function o2pair(ctx, x, y, r, a){ ctx.save(); ctx.globalAlpha = a == null ? 1 : a; D.ball(ctx, x - r * 0.85, y, r, "#d6392f"); D.ball(ctx, x + r * 0.85, y, r, "#d6392f"); ctx.restore(); }
    function n2pair(ctx, x, y, r){ D.ball(ctx, x - r * 0.85, y, r, "#8195b3"); D.ball(ctx, x + r * 0.85, y, r, "#8195b3"); }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, wide = W >= 440, dk = D.dk(ctx), M = model(), i;
      var burning = st.burn && M.p < 1 && M.mb > 0, inten = burning ? 0.85 + 0.15 * Math.sin(st.T * 31) * Math.sin(st.T * 19 + 1) : 0;
      var read = M.open ? r2(M.m + M.dO2) : M.m;
      c.clear(); D.bg(ctx, W, H, 24);
      /* ---- carte du haut ---- */
      var hh = wide ? 76 : 66, big = "m = " + f2(read) + " g", small, ss = wide ? 15.5 : 13;
      if (M.open) small = M.p > 0 ? "creuset ouvert : + " + f2(M.dO2) + " g de dioxygène fixé" : "avant : " + f2(M.m) + " g de magnésium";
      else small = M.p >= 1 && M.left > 0.001 ? "dioxygène épuisé : il reste " + f2(M.dLeft) + " g de Mg" : "enceinte fermée : la masse ne change pas";
      D.head(ctx, 10, 10, W - 20, hh, big, small, {bs:wide ? 27 : 23, ss:ss});
      var dl = M.open ? (M.dO2 > 0 ? "+ " + f2(M.dO2) + " g" : "") : "± 0,00 g", dls = wide ? 19 : 16;
      if (dl && D.tw(ctx, big, wide ? 27 : 23, 800) + D.tw(ctx, dl, dls, 800) + 60 < W) D.T(ctx, dl, W - 26, 10 + hh * 0.38, {s:dls, w:800, a:"right", c:M.open ? D.GREEN : D.BLUE});
      /* ---- scène ---- */
      var sx = 10, sy = 10 + hh + 10, sw = W - 20, sh = wide ? 336 : 330; D.card(ctx, sx, sy, sw, sh, {fill:"rgba(255,255,255,.9)"});
      var bench = sy + sh - 26, bwid = Math.min(290, sw * 0.8), bxc = sx + sw / 2, bTop = bench - 74, panW = Math.min(bwid * 0.66, M.open ? 150 : 200), panY = bTop - 14;
      var cw0 = Math.min(132, sw * 0.34), cw1 = cw0 * 0.6, chh = 62, cTop = panY - chh, cx = bxc;
      var jw = Math.min(206, sw * 0.58), jh = Math.min(184, panY - sy - 44), jTop = panY - jh;
      G.cru = {x:cx - cw0 / 2 - 10, y:cTop - 30, w:cw0 + 20, h:chh + 34};
      /* ruban : front de combustion */
      var turns = 2.6, nseg = 70, rx0 = cw0 * 0.37, cyR = cTop - 6, burnF = M.mb > 0 ? M.mb * M.p / M.m : 0, scaleM = 0.75 + 0.25 * Math.min(1, M.m / 3);
      function coil(u){ var a = u * turns * 6.2832, r = rx0 * (1 - u * 0.55) * scaleM; return [cx + Math.cos(a) * r, cyR + Math.sin(a) * r * 0.32 - u * 28 * scaleM, Math.sin(a)]; }
      var fp = burnF < 1 ? coil(burnF) : [cx, cyR - 10];
      /* vignettage doux autour de la flamme (≤ 12 %, sans bord net) : la lumière paraît plus vive */
      if (inten > 0) D.raw(ctx, function(){ ctx.save(); D.rr(ctx, sx, sy, sw, sh, 12); ctx.clip(); var Rv = Math.hypot(Math.max(fp[0] - sx, sx + sw - fp[0]), Math.max(fp[1] - sy, sy + sh - fp[1]));
        ctx.fillStyle = D.rad(ctx, fp[0], fp[1], 0, Rv, [[0, "rgba(12,18,32,0)"], [0.22, "rgba(12,18,32,0)"], [1, "rgba(12,18,32," + (0.12 * inten).toFixed(3) + ")"]]); ctx.fillRect(sx, sy, sw, sh); ctx.restore(); });
      /* courte traînée qui s'efface derrière une molécule d'O₂ */
      function trail(x0, y0, x1, y1){ var l = Math.hypot(x1 - x0, y1 - y0); if (l < 1) return; var k2 = Math.min(1, 20 / l), xa = x1 + (x0 - x1) * k2, ya = y1 + (y0 - y1) * k2;
        D.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = D.lin(ctx, xa, ya, x1, y1, [[0, "rgba(214,57,47,0)"], [1, "rgba(214,57,47,.45)"]]); ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(xa, ya); ctx.lineTo(x1, y1); ctx.stroke(); ctx.restore(); }); }
      /* air de l'enceinte : N₂ (ne réagit presque pas) et O₂ qui part vers le creuset */
      if (!M.open){
        var nO0 = Math.round(3 + 9 * Math.min(1, M.o2av / 1.4)), nN = Math.round(nO0 * 3.7), used = D.clamp(M.o2frac, 0, 1) * nO0, rO = 5;
        ctx.save(); ctx.beginPath(); ctx.moveTo(cx - jw / 2, panY); ctx.lineTo(cx - jw / 2, jTop + jw * 0.32); ctx.quadraticCurveTo(cx - jw / 2, jTop, cx, jTop); ctx.quadraticCurveTo(cx + jw / 2, jTop, cx + jw / 2, jTop + jw * 0.32); ctx.lineTo(cx + jw / 2, panY); ctx.closePath(); ctx.clip();
        ctx.fillStyle = dk ? "rgba(160,190,230,.05)" : "rgba(220,235,250,.28)"; ctx.fillRect(cx - jw / 2, jTop, jw, jh);
        function wander(i, s){ var ph = st.T * (0.22 + hsh(i, 1 + s) * 0.25) + hsh(i, 2 + s) * 6.28, qx = cx + Math.sin(ph) * (jw / 2 - 16) * (0.35 + 0.65 * hsh(i, 3 + s)), qy = jTop + 22 + (0.5 + 0.5 * Math.sin(ph * 0.7 + i)) * (jh - 40 - chh * 0.7);
          if (Math.abs(qx - cx) < cw0 / 2 + 6 && qy > cTop - 34) qy = cTop - 36 - hsh(i, 4 + s) * 22; return [qx, qy]; }
        for (i = 0; i < nN; i++){ var q = wander(i, 0); n2pair(ctx, q[0], q[1], 3.4); }
        for (i = 0; i < nO0; i++){ var kk = used - i, q2 = wander(i + 50, 7);
          if (kk <= 0) o2pair(ctx, q2[0], q2[1], rO);
          else if (kk < 0.8){ var u = D.ease(kk / 0.8), px = D.lerp(q2[0], fp[0], u), py = D.lerp(q2[1], fp[1], u) - Math.sin(u * Math.PI) * 20;
            var ub = D.ease(Math.max(0, kk - 0.06) / 0.8); trail(D.lerp(q2[0], fp[0], ub), D.lerp(q2[1], fp[1], ub) - Math.sin(ub * Math.PI) * 20, px, py); o2pair(ctx, px, py, rO * (1 - 0.4 * u)); } }
        ctx.restore();
        ctx.strokeStyle = dk ? "rgba(180,205,240,.55)" : "rgba(91,110,134,.75)"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx - jw / 2, panY); ctx.lineTo(cx - jw / 2, jTop + jw * 0.32); ctx.quadraticCurveTo(cx - jw / 2, jTop, cx, jTop); ctx.quadraticCurveTo(cx + jw / 2, jTop, cx + jw / 2, jTop + jw * 0.32); ctx.lineTo(cx + jw / 2, panY); ctx.stroke();
        D.line(ctx, [[cx - jw / 2 + 10, jTop + jw * 0.3], [cx - jw / 2 + 10, panY - 14]], dk ? "rgba(220,235,255,.16)" : "rgba(255,255,255,.9)", 3);
        D.box(ctx, cx - 9, jTop - 10, 18, 12, "#9fb2c8", 4);
        var tX = cx + jw / 2 + 6 > sx + sw - 120 ? null : cx + jw / 2 + 8;
        /* « N₂ : ne réagit (presque) pas ici » sur deux lignes, dans le coin haut droit */
        var n2a = "N₂ : ne réagit", n2b = "(presque) pas ici";
        if (tX){ D.tag(ctx, "O₂ : " + f2(Math.max(0, M.o2av - M.dO2)) + " g", tX, jTop + 30, {s:11.5, c:D.RED, a:"left"}); D.tag(ctx, n2a, tX, jTop + 56, {s:11.5, c:"#5a6f90", a:"left"}); D.tag(ctx, n2b, tX, jTop + 78, {s:11.5, c:"#5a6f90", a:"left"}); }
        else { D.tag(ctx, "O₂ : " + f2(Math.max(0, M.o2av - M.dO2)) + " g", sx + 10, jTop - 3, {s:11.5, c:D.RED, a:"left"}); D.tag(ctx, n2a, sx + sw - 10, jTop - 3, {s:11.5, c:"#5a6f90", a:"right"}); D.tag(ctx, n2b, sx + sw - 10, jTop + 18, {s:11.5, c:"#5a6f90", a:"right"}); }
      } else if (burning){
        /* O₂ de l'air aspiré vers le creuset : trajectoires nettes */
        for (i = 0; i < 6; i++){ var u2 = (st.T * 0.5 + i / 6) % 1, side = i % 2 ? 1 : -1, sx0 = cx + side * (sw * 0.44), sy0 = cTop - 64 - 46 * hsh(i, 5), qx2 = D.lerp(sx0, fp[0], D.ease(u2)), qy2 = D.lerp(sy0, fp[1], D.ease(u2)) - Math.sin(u2 * Math.PI) * 16;
          var ub2 = Math.max(0, u2 - 0.05); trail(D.lerp(sx0, fp[0], D.ease(ub2)), D.lerp(sy0, fp[1], D.ease(ub2)) - Math.sin(ub2 * Math.PI) * 16, qx2, qy2); o2pair(ctx, qx2, qy2, 5 * (1 - 0.3 * u2), Math.min(1, 3 * (1 - u2))); }
        D.tag(ctx, "O₂ de l'air", sx + 54, cTop - 98, {s:11.5, c:D.RED});
      }
      /* plateau et pied de la balance (dessinés avant le creuset) */
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "#3a4658" : D.lin(ctx, bxc - 7, 0, bxc + 7, 0, [[0, "#8d97a5"], [0.5, "#eef1f5"], [1, "#7d8796"]]); ctx.fillRect(bxc - 7, panY + 4, 14, bTop - panY - 4);
        ctx.fillStyle = dk ? "#5d6b80" : D.lin(ctx, 0, panY, 0, panY + 7, [[0, "#f7f9fb"], [1, "#a9b3c0"]]); D.rr(ctx, bxc - panW / 2, panY, panW, 7, 3); ctx.fill(); });
      /* creuset */
      D.shadow(ctx, cx, panY + 1, cw0 * 0.45, 3, 0.25);
      D.raw(ctx, function(){ ctx.beginPath(); ctx.moveTo(cx - cw0 / 2, cTop); ctx.lineTo(cx - cw1 / 2, panY - 2); ctx.quadraticCurveTo(cx, panY + 2, cx + cw1 / 2, panY - 2); ctx.lineTo(cx + cw0 / 2, cTop); ctx.closePath();
        ctx.fillStyle = D.lin(ctx, cx - cw0 / 2, 0, cx + cw0 / 2, 0, dk ? [[0, "#8792a3"], [0.35, "#dfe5ee"], [1, "#6c7788"]] : [[0, "#d9dde3"], [0.35, "#ffffff"], [1, "#b9c0ca"]]); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.35)"; ctx.lineWidth = 1.2; ctx.stroke();
        ctx.beginPath(); ctx.ellipse(cx, cTop, cw0 / 2, 6, 0, 0, 6.2832); ctx.fillStyle = dk ? "#3a4658" : "#c9ced6"; ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.35)"; ctx.stroke(); });
      /* ruban de magnésium ; la partie brûlée devient une poudre blanche mate */
      for (i = 0; i < nseg; i++){ var u0 = i / nseg, u1 = (i + 1) / nseg, p0 = coil(u0), p1 = coil(u1), burnt = u0 < burnF;
        if (burnt){ (function(ii, xm, ym){ D.raw(ctx, function(){ var rr = 4 + hsh(ii, 3) * 2.2, nv = 7; ctx.beginPath(); for (var v = 0; v < nv; v++){ var a = v / nv * 6.2832 + hsh(ii, 9), rv = rr * (0.72 + 0.5 * hsh(ii * 7 + v, 11)); if (v) ctx.lineTo(xm + Math.cos(a) * rv, ym + Math.sin(a) * rv * 0.8); else ctx.moveTo(xm + Math.cos(a) * rv, ym + Math.sin(a) * rv * 0.8); } ctx.closePath();
            ctx.fillStyle = dk ? "#d9dee6" : (hsh(ii, 5) > 0.5 ? "#eceef1" : "#e2e5ea"); ctx.fill(); ctx.strokeStyle = "rgba(120,128,140,.35)"; ctx.lineWidth = 0.7; ctx.stroke(); }); })(i, (p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2); }
        else { D.raw(ctx, function(){ ctx.strokeStyle = p0[2] > 0 ? "#8f9aa8" : "#c8d0da"; ctx.lineWidth = 3.8; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.stroke(); }); } }
      /* ---- flamme : éclair bref, puis cœur blanc vif (≈ 30 px) qui suit le ruban, halo blanc bleuté (≈ 80 px), quelques rayons courts et doux ---- */
      if (st.flash > 0 && st.burn) D.raw(ctx, function(){ var f = st.flash / 0.4, R = Math.min(sw, sh) * 0.5; ctx.save(); ctx.globalCompositeOperation = "lighter"; ctx.fillStyle = D.rad(ctx, fp[0], fp[1], 0, R, [[0, "rgba(255,255,255," + 0.9 * f + ")"], [0.3, "rgba(225,235,255," + 0.45 * f + ")"], [1, "rgba(225,235,255,0)"]]); ctx.beginPath(); ctx.arc(fp[0], fp[1], R, 0, 6.2832); ctx.fill(); ctx.restore(); });
      if (inten > 0) D.raw(ctx, function(){ ctx.save();
        /* reflet blanc sur le flanc du creuset, côté flamme */
        ctx.save(); ctx.beginPath(); ctx.moveTo(cx - cw0 / 2, cTop); ctx.lineTo(cx - cw1 / 2, panY - 2); ctx.quadraticCurveTo(cx, panY + 2, cx + cw1 / 2, panY - 2); ctx.lineTo(cx + cw0 / 2, cTop); ctx.closePath(); ctx.clip();
        ctx.fillStyle = D.rad(ctx, fp[0], cTop, 0, cw0 * 0.6, [[0, "rgba(255,255,255," + 0.85 * inten + ")"], [1, "rgba(255,255,255,0)"]]); ctx.fillRect(cx - cw0 / 2, cTop - 6, cw0, panY - cTop + 8); ctx.restore();
        ctx.globalCompositeOperation = dk ? "lighter" : "source-over"; var R = 80 + 3 * Math.sin(st.T * 23);
        ctx.fillStyle = D.rad(ctx, fp[0], fp[1], 0, R, [[0, "rgba(255,255,255," + 0.95 * inten + ")"], [0.18, "rgba(226,237,255," + 0.85 * inten + ")"], [0.45, "rgba(160,192,255," + 0.38 * inten + ")"], [1, "rgba(160,192,255,0)"]]); ctx.beginPath(); ctx.arc(fp[0], fp[1], R, 0, 6.2832); ctx.fill();
        for (var j = 0; j < 5; j++){ var aj = j / 5 * 6.2832 + st.T * 0.35 + 0.4 * Math.sin(st.T * 1.3 + j), lj = 18 + 9 * (0.5 + 0.5 * Math.sin(st.T * 5.1 + j * 2.3)), aa = 0.5 * inten * (0.6 + 0.4 * Math.sin(st.T * 7 + j)), rcol = dk ? "255,255,255" : "185,210,255";
          var x1 = fp[0] + Math.cos(aj) * 13, y1 = fp[1] + Math.sin(aj) * 13, x2 = fp[0] + Math.cos(aj) * (13 + lj), y2 = fp[1] + Math.sin(aj) * (13 + lj);
          ctx.strokeStyle = D.lin(ctx, x1, y1, x2, y2, [[0, "rgba(" + rcol + "," + aa.toFixed(3) + ")"], [1, "rgba(" + rcol + ",0)"]]); ctx.lineWidth = 3; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); }
        var rc = 15 + 1.2 * Math.sin(st.T * 41);
        ctx.globalCompositeOperation = "source-over"; ctx.fillStyle = D.rad(ctx, fp[0], fp[1], 0, rc, [[0, "rgba(255,255,255,1)"], [0.65, "rgba(255,255,255,.98)"], [1, "rgba(230,240,255,0)"]]); ctx.beginPath(); ctx.arc(fp[0], fp[1], rc, 0, 6.2832); ctx.fill(); ctx.restore(); });
      /* corps de la balance et afficheur, dessinés après la flamme */
      D.shadow(ctx, bxc, bench + 2, bwid * 0.55, 6, 0.25);
      D.box(ctx, bxc - bwid / 2, bTop, bwid, 74, "#e4e8ee", 10);
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "#2c3849" : D.lin(ctx, 0, bTop + 6, 0, bTop + 68, [[0, "#f4f6f9"], [1, "#d7dde5"]]); D.rr(ctx, bxc - bwid / 2 + 8, bTop + 8, bwid - 16, 58, 7); ctx.fill(); });
      var lw2 = Math.min(150, bwid * 0.52); D.lcd(ctx, bxc + bwid / 2 - 16 - lw2, bTop + 16, lw2, 40, f2(read) + " g", wide ? 24 : 21);
      ["TARE", "ON"].forEach(function(t, j){ var kx = bxc - bwid / 2 + 22 + j * 46; D.box(ctx, kx, bTop + 26, 38, 22, j ? "#9fb2c8" : "#c9d1dc", 6); D.T(ctx, t, kx + 19, bTop + 37.5, {s:11, w:800, c:D.INK}); });
      /* légendes */
      if (inten > 0) D.tag(ctx, "ne regarde pas la flamme en face", sx + sw / 2, sy + 16, {s:11.5, c:D.ORANGE});
      else if (M.p === 0) D.T(ctx, "touche le creuset pour l'enflammer", sx + sw / 2, sy + 16, {s:12, w:700, c:D.MUT});
      else if (M.p >= 1) D.tag(ctx, M.open ? "poudre blanche : oxyde de magnésium" : (M.left > 0.001 ? "plus de dioxygène : la combustion s'arrête" : "tout le magnésium a brûlé"), sx + sw / 2, sy + 16, {s:12, c:M.open || M.left <= 0.001 ? D.GREEN : D.RED});
      D.T(ctx, M.open ? "creuset ouvert (air libre)" : "enceinte fermée : " + S.fmt(vs.value, 1) + " L d'air", sx + sw / 2, bench + 14, {s:12, w:700, c:D.MUT});
      /* ---- bilan des masses (valeurs affichées cohérentes) ---- */
      var by0 = sy + sh + 10, bh0 = H - by0 - 10; D.card(ctx, 10, by0, W - 20, bh0);
      var l1 = f2(M.dMg) + " g de Mg + " + f2(M.dO2) + " g de O_2 → " + f2(M.dMgO) + " g de MgO", fs = wide ? 16 : 14;
      while (fs > 11 && D.tw(ctx, l1, fs, 800) > W - 44) fs -= 0.5;
      D.T(ctx, "2 Mg + O_2 → 2 MgO · masses dans le rapport 3 : 2 : 5", 22, by0 + 16, {s:wide ? 12 : 11, w:700, c:D.MUT, a:"left"});
      D.T(ctx, l1, 22, by0 + 39, {s:fs, w:800, c:D.INK, a:"left"});
      var bx = 22, bw = W - 44, byy = by0 + 58, bhh = 20, maxM = Math.max(M.m * 5 / 3, 0.1), sc = bw / maxM, wMg = M.dLeft * sc, wO = M.dMgO * sc;
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, bx, byy, bw, bhh, 6); ctx.fillStyle = dk ? "rgba(160,190,230,.08)" : "rgba(19,35,58,.05)"; ctx.fill();
        ctx.fillStyle = D.lin(ctx, 0, byy, 0, byy + bhh, [[0, "#b7c0cb"], [1, "#8a95a3"]]); D.rr(ctx, bx, byy, Math.max(0, wMg), bhh, 6); ctx.fill();
        ctx.fillStyle = D.lin(ctx, 0, byy, 0, byy + bhh, [[0, "#ffffff"], [1, "#dfe4ea"]]); D.rr(ctx, bx + wMg, byy, Math.max(0, wO), bhh, 6); ctx.fill(); ctx.strokeStyle = "rgba(19,35,58,.3)"; ctx.lineWidth = 1; if (wO > 1) ctx.stroke(); ctx.restore(); });
      var xM = bx + M.m * sc, tMg = "MgO " + f2(M.dMgO) + " g", x0T = bx + wMg + 6, x1T = x0T + D.tw(ctx, tMg, 11.5, 800) + 5;
      if (wO > 84 && xM > x0T && xM < x1T){ D.line(ctx, [[xM, byy - 5], [xM, byy + 1]], D.BLUE, 1.8); D.line(ctx, [[xM, byy + bhh - 1], [xM, byy + bhh + 5]], D.BLUE, 1.8); }   /* le trait ne barre pas le texte */
      else D.line(ctx, [[xM, byy - 4], [xM, byy + bhh + 4]], D.BLUE, 1.6, [3, 3]);
      if (wMg > 78) D.raw(ctx, function(){ D.T(ctx, "Mg " + f2(M.dLeft) + " g", bx + 8, byy + bhh / 2 + 0.5, {s:11.5, w:800, c:"#13233a", a:"left"}); });
      if (wO > 84) D.raw(ctx, function(){ D.T(ctx, "MgO " + f2(M.dMgO) + " g", bx + wMg + 8, byy + bhh / 2 + 0.5, {s:11.5, w:800, c:"#13233a", a:"left"}); });
      D.T(ctx, "Mg au départ", Math.min(xM, W - 22 - D.tw(ctx, "Mg au départ", 11, 700) / 2), byy + bhh + 12, {s:11, w:700, c:D.BLUE});
      /* ---- lectures ---- */
      ro.set(0, f2(M.dMg) + " g"); ro.set(1, f2(M.dO2) + " g"); ro.set(2, f2(M.dMgO) + " g"); ro.set(3, f2(M.dLeft) + " g");
      nt.set(M.open ? "Creuset ouvert : " + f2(M.m) + " g de Mg + " + f2(M.dO2) + " g de O₂ = <b>" + f2(read) + " g</b> dans le creuset. La masse a augmenté de " + f2(M.dO2) + " g : c'est le dioxygène de l'air." : "Enceinte fermée : l'air contient " + f2(M.o2av) + " g de O₂, ce qui permet de brûler au plus " + f2(1.5 * M.o2av) + " g de Mg. " + (M.left > 0.001 ? (M.p < 1 ? "Il restera " + f2(M.m - M.mb) + " g de Mg à la fin : le dioxygène sera épuisé et la combustion s'arrêtera. " : "Il reste " + f2(M.m - M.mb) + " g de Mg : le dioxygène est épuisé, la combustion s'arrête. ") : (M.p < 1 ? "Tout le Mg pourra brûler. " : "Tout le Mg a brûlé. ")) + "Le diazote (N₂) de l'air ne réagit (presque) pas ici. La masse totale ne change pas : la balance (tarée avec l'enceinte et son air) affiche toujours <b>" + f2(M.m) + " g</b>.", M.open ? "ok" : (M.left > 0.001 ? "warn" : "ok"));
    }
    k.draw(render);
    var lp = k.loop(function(dt){ st.T += dt; st.flash = Math.max(0, st.flash - dt);
      if (st.burn){ var v = av.value + dt * 20; if (v >= 100){ v = 100; st.burn = false; } av.set(v); }
      if (demo.on){ st.dt += dt;
        if (st.phase === 0 && st.dt > (md.value === "ouvert" && st.T < 1 ? 0.4 : 0.3)){ ignite(); st.phase = 1; }
        else if (st.phase === 1 && !st.burn && av.value >= 100){ st.phase = 2; st.dt = 0; }
        else if (st.phase === 2 && st.dt > 3.2){ md.set(md.value === "ouvert" ? "clos" : "ouvert"); av.set(0); st.phase = 0; st.dt = 0; } }
      render(); });
    lp.play();
  }
});

/* ---------- 4 · Chimie en cuisine : le ballon ---------- */
var CIBLES = [0.5,1,1.5,2,3];
SFA.sim({
  id:"c3-c07-ballon", ch:"c07", tag:"Dans la vraie vie",
  titre:"Chimie en cuisine : gonfler un ballon avec du bicarbonate et du vinaigre",
  resume:"La quantité de gaz formé dépend du réactif qui s'épuise en premier.",
  but:"Règle la masse de bicarbonate et le volume de vinaigre. Observe le volume de CO₂ formé, le réactif qui s'épuise et celui qui reste. Relève le défi : gonfler le ballon au volume demandé.",
  aRetenir:"Les réactifs sont consommés dans des proportions fixes (NaHCO₃ + CH₃COOH → CH₃COONa + H₂O + CO₂). Quand l'un des deux est épuisé, la réaction s'arrête : c'est le réactif limitant ; l'autre reste en excès. Le volume de gaz dépend du réactif limitant, pas du réactif en excès.",
  piege:"Mettre plus de vinaigre ne donne pas plus de gaz si le bicarbonate est épuisé (et réciproquement). Hypothèses : vinaigre à 5 % (masse d'acide = 5 % de la masse de vinaigre, 1 mL ≈ 1 g), gaz à 20 °C et 1 atm (24 L par mole), masses molaires arrondies (NaHCO₃ : 84 ; acide éthanoïque : 60 g/mol).",
  build:function(k,S){
    var c = k.canvas(340);
    var mb = k.slider("Masse de bicarbonate", 0, 20, 0.25, 3.5, "g");
    var vv = k.slider("Volume de vinaigre (5 %)", 50, 500, 10, 100, "mL");
    var ro = k.readouts(["CO₂ formé","Volume de gaz","Réactif limitant","Reste"]);
    var nt = k.note("","");
    var ci=0, dn = k.note("","warn");
    k.button("Défi suivant", function(){ ci=(ci+1)%CIBLES.length; }, true);
    var lp3 = k.loop(function(){ k.redraw(); });
    k.draw(function(){
      c.clear(); var W=c.W,H=c.H,g=c.ctx, nb=mb.value/84, na=0.05*vv.value/60, n=Math.min(nb,na), V=24*n, mco2=44*n;
      var lim = Math.abs(nb-na)<1e-9?"les deux":(nb<na?"bicarbonate":"vinaigre (acide)");
      var rest = nb<na ? "acide : "+F((na-nb)*60,1)+" g" : (nb>na ? "bicarbonate : "+F((nb-na)*84,1)+" g" : "rien");
      CH.bg(c,H-14);
      var fw=Math.min(W*0.3,130), fx=W*0.07, fh=Math.min(H*0.5,150), fy=H-20-fh;
      CH.flask(c,fx,fy,fw,fh,0.1+0.35*Math.min(1,vv.value/500),"rgba(240,226,150,.8)");
      var bxc=fx+fw/2+Math.min(W*0.1,40), rcap=Math.min(W*0.17,H*0.3), ppd=rcap/1.11, rdm=Math.pow(3*V/(4*Math.PI),1/3), rpx=Math.max(rdm*ppd,4);
      var bcy=fy-14-rpx*0.8+Math.sin(Date.now()/700)*1.5;
      D.line(c,fx+fw/2,fy+2,bxc,bcy+rpx*0.9,"#a33",4);
      var tg=CIBLES[ci], ok=Math.abs(V-tg)<=0.04, tr=Math.max(Math.pow(3*tg/(4*Math.PI),1/3)*ppd,4);
      g.save(); g.setLineDash([5,4]); g.strokeStyle=P.green; g.lineWidth=2.2; g.beginPath(); g.arc(bxc,bcy,tr,0,6.28); g.stroke(); g.restore();
      D.glow(c,bxc,bcy,rpx*1.3,P.red,.22); CH.ball(c,bxc,bcy,rpx,"#e07b7b","",{lw:2,stroke:ok?P.green:"#a33"});
      D.text(c,F(V,2)+" L",bxc,bcy,{size:rpx>18?13:11,color:rpx>14?"#fff":P.ink});
      D.label(c,"cible "+F(tg,1)+" L",W-8,16,{align:"right",size:12,color:ok?P.green:P.amber,fill:ok?"rgba(36,119,90,.14)":null});
      // barres de quantités
      var bx=W*0.62, bwid=W*0.34, bh=16, mx=Math.max(nb,na,0.01)*1.1;
      D.label(c,"quantités de matière",bx+bwid/2,H*0.34,{size:11,color:P.grey});
      rr(c,bx,H*0.44,bwid,bh,"#eef1f5",null,0,5); rr(c,bx,H*0.44,Math.max(2,bwid*nb/mx),bh,P.acc,null,0,5); T(c,"NaHCO₃ "+F(nb*1000,0)+" mmol",bx,H*0.44-9,{size:11.5,color:P.acc,align:"left"});
      rr(c,bx,H*0.62,bwid,bh,"#eef1f5",null,0,5); rr(c,bx,H*0.62,Math.max(2,bwid*na/mx),bh,P.amber,null,0,5); T(c,"CH₃COOH "+F(na*1000,0)+" mmol",bx,H*0.62-9,{size:11.5,color:P.amber,align:"left"});
      if(mb.value>0) D.label(c,"limitant : "+lim,bx+bwid/2,H*0.8,{size:11.5,color:P.red});
      ro.set(0,F(mco2,2)+" g"); ro.set(1,F(V,2)+" L"); ro.set(2,mb.value===0?"—":lim); ro.set(3,mb.value===0?"—":rest);
      nt.set(mb.value===0?"Ajoute du bicarbonate.":"n(bicarbonate) = "+F(mb.value,2)+" ÷ 84 = "+F(nb,4)+" mol ; n(acide) = 0,05 × "+vv.value+" ÷ 60 = "+F(na,4)+" mol. Le plus petit est limitant : "+F(n,4)+" mol de CO₂ × 24 L/mol = <b>"+F(V,2)+" L</b>.","");
      dn.set("<b>Défi :</b> gonfle le ballon à <b>"+F(tg,1)+" L</b> (±0,04 L)."+(ok?" ✓ Réussi !"+(Math.abs(nb-na)/Math.max(nb,na)>0.15?" (Mais il reste beaucoup de réactif inutile : essaie de limiter le gaspillage.)":""):""), ok?"ok":"warn");
    });
    lp3.play();
  }
});
})();
