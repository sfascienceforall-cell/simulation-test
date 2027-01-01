/* <v8 aides> */
/* aides de dessin des simulations refaites en vague 8 (31/12/2026) : style « schéma 2D » et « labo épuré », nuit comprise (mode cinéma) ; servies par SFA.LX8, une seule fois par page */
(function(){
if (SFA.LX8) return;
var LX = (function(){
  var X = {}, FNT = "Mulish, system-ui, sans-serif";
  X.INK = "#13233a"; X.MUT = "#5f6b7a"; X.BLUE = "#1a5fa8"; X.GREEN = "#0f7a5c"; X.RED = "#c8372d"; X.ORANGE = "#e08a1e"; X.OTX = "#a85a00";
  X.font = function(s, w){ return (w || 700) + " " + s + "px " + FNT; };
  X.clamp = function(v, a, b){ return v < a ? a : v > b ? b : v; };
  X.ease = function(u){ u = X.clamp(u, 0, 1); return u * u * (3 - 2 * u); };
  X.lerp = function(a, b, u){ return a + (b - a) * u; };
  X.u = function(t, a, b){ return X.clamp((t - a) / (b - a), 0, 1); };
  X.inBox = function(R, p, m){ m = m || 0; return !!R && p.x >= R[0] - m && p.x <= R[2] + m && p.y >= R[1] - m && p.y <= R[3] + m; };
  /* cadre logique de hauteur VH : largeur bornée à [335 ; 600]. Sous 335 px on réduit l'ensemble, au-delà de 600 px on centre.
     begin() renvoie la largeur logique, end() referme, pt(p) convertit la position du pointeur */
  X.view = function(c, VH){
    var v = {sc:1, ox:0, W:335, H:VH};
    function dims(w){ v.sc = Math.min(1, w / 335); v.W = Math.min(600, w / v.sc); v.ox = (w / v.sc - v.W) / 2; return Math.round(VH * v.sc); }
    Object.defineProperty(c, "ratio", {configurable:true, get:function(){ var w = Math.max(260, c.cv.parentNode ? c.cv.parentNode.clientWidth : 600); return dims(w) / w; }}); c.resize();
    v.begin = function(){ var ctx = c.ctx; dims(c.W); c.clear(); X.bg(ctx, c.W, c.H, 24); ctx.save(); ctx.scale(v.sc, v.sc); ctx.translate(v.ox, 0); return v.W; };
    v.end = function(){ c.ctx.restore(); };
    v.pt = function(p){ return {x:p.x / v.sc - v.ox, y:p.y / v.sc}; };
    return v; };
  X.rr = function(ctx, x, y, w, h, r){ r = Math.max(0, Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2)); ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
  X.lin = function(ctx, x0, y0, x1, y1, st){ var g = ctx.createLinearGradient(x0, y0, x1, y1); st.forEach(function(s){ g.addColorStop(s[0], s[1]); }); return g; };
  X.rad = function(ctx, x, y, r0, r1, st){ var g = ctx.createRadialGradient(x, y, Math.max(0, r0), x, y, Math.max(0.01, r1)); st.forEach(function(s){ g.addColorStop(s[0], s[1]); }); return g; };
  function hex(h){ var m = /^rgba?\((\d+)[ ,]+(\d+)[ ,]+(\d+)/.exec(String(h)); if (m) return [+m[1], +m[2], +m[3]]; var n = parseInt(String(h).slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }
  X.rgba = function(h, a){ var q = hex(h); return "rgba(" + q[0] + "," + q[1] + "," + q[2] + "," + a + ")"; };
  X.shade = function(h, f){ return "rgb(" + hex(h).map(function(v){ return Math.max(0, Math.min(255, Math.round(f < 0 ? v * (1 + f) : v + (255 - v) * f))); }).join(",") + ")"; };
  /* mode studio : dk dit si la palette de nuit est active ; raw dessine sans traduction des couleurs ; nt = couleur traduite, à employer dans raw */
  X.dk = function(ctx){ return !!(window.SFA && SFA.studio && ctx && ctx.canvas && ctx.canvas._night); };
  X.raw = function(ctx, fn){ var o = ctx._raw; ctx._raw = true; try { fn(); } finally { ctx._raw = o; } };
  X.nt = function(ctx, col){ return X.dk(ctx) ? SFA.night(col, "f") : col; };
  X.N = {card:"#16243a", edge:"rgba(150,180,230,.22)", grid:"rgba(130,160,210,.07)", tag:"rgba(22,36,58,.94)"};
  X.bg = function(ctx, W, H, s){ var i, dk = X.dk(ctx); if (dk) ctx.clearRect(0, 0, W, H); else { ctx.fillStyle = X.lin(ctx, 0, 0, 0, H, [[0, "#f5f7fa"], [1, "#e6eaf0"]]); ctx.fillRect(0, 0, W, H); }
    X.raw(ctx, function(){ ctx.strokeStyle = dk ? X.N.grid : "rgba(120,135,160,.10)"; ctx.lineWidth = 1; ctx.beginPath(); for (i = s; i < W; i += s){ ctx.moveTo(i + 0.5, 0); ctx.lineTo(i + 0.5, H); } for (i = s; i < H; i += s){ ctx.moveTo(0, i + 0.5); ctx.lineTo(W, i + 0.5); } ctx.stroke(); }); };
  X.card = function(ctx, x, y, w, h, r){ var dk = X.dk(ctx); r = r || 12;
    X.raw(ctx, function(){ ctx.save(); if (!dk){ ctx.shadowColor = "rgba(15,27,45,.12)"; ctx.shadowBlur = 12; ctx.shadowOffsetY = 3; } X.rr(ctx, x, y, w, h, r); ctx.fillStyle = dk ? X.N.card : "#ffffff"; ctx.fill(); ctx.restore(); X.rr(ctx, x + 0.5, y + 0.5, w - 1, h - 1, r); ctx.strokeStyle = dk ? X.N.edge : "rgba(15,27,45,.07)"; ctx.lineWidth = 1; ctx.stroke(); }); };
  X.halo = function(ctx){ return X.dk(ctx) ? X.N.card : "rgba(255,255,255,.95)"; };
  X.line = function(ctx, P, col, w, dash){ ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 2; ctx.lineJoin = "round"; ctx.lineCap = dash ? "butt" : "round"; if (dash) ctx.setLineDash(dash); ctx.beginPath(); P.forEach(function(q, i){ if (i) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.stroke(); ctx.restore(); };
  X.disc = function(ctx, x, y, r, col){ if (r <= 0) return; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); };
  /* point d'une courbe, poignée à glisser : cercle blanc cerclé */
  X.dot = function(ctx, x, y, col, r){ X.raw(ctx, function(){ X.disc(ctx, x, y, r || 6.5, "#ffffff"); }); ctx.strokeStyle = col; ctx.lineWidth = 2.8; ctx.beginPath(); ctx.arc(x, y, r || 6.5, 0, 6.2832); ctx.stroke(); };
  /* textes : indices « p_{12} », exposants « 10^{4} », écrits avec les vrais chiffres de la police, abaissés ou surélevés */
  var KS = [1, 0.72, 0.74, 1], KY = [0, 0.27, -0.36, 0], RW = 0.62, PC = {}, PN = 0;
  function parts(t){ t = String(t); if (PC[t]) return PC[t]; var out = [], re = /_\{([^}]*)\}|\^\{([^}]*)\}|√\{([^}]*)\}/g, m, last = 0;
    while ((m = re.exec(t))){ if (m.index > last) out.push([t.slice(last, m.index), 0]); out.push(m[1] != null ? [m[1], 1] : m[2] != null ? [m[2], 2] : [m[3], 3]); last = re.lastIndex; }
    if (last < t.length) out.push([t.slice(last), 0]); if (++PN > 3000){ PC = {}; PN = 0; } return (PC[t] = out); }
  X.tw = function(ctx, t, s, w){ var v = 0, f0 = ctx.font; parts(t).forEach(function(p){ ctx.font = X.font(s * KS[p[1]], w); v += ctx.measureText(p[0]).width + (p[1] === 3 ? s * (RW + 0.12) : 0); }); ctx.font = f0; return v; };
  /* racine « √{25} » : signe et barre dessinés */
  function radical(ctx, x, y, s, w){ ctx.beginPath(); ctx.moveTo(x + s * 0.06, y + s * 0.06); ctx.lineTo(x + s * 0.17, y - s * 0.02); ctx.lineTo(x + s * 0.32, y + s * 0.4); ctx.lineTo(x + s * 0.5, y - s * 0.52); ctx.lineTo(x + s * (RW + 0.06) + w, y - s * 0.52); ctx.stroke(); }
  /* o = {s (corps), w (graisse), c (couleur), a (left, right, center), halo, hw} ; renvoie la largeur */
  X.T = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 13, w = o.w || 700, P = parts(t), tw = X.tw(ctx, t, s, w), x0 = o.a === "left" ? x : o.a === "right" ? x - tw : x - tw / 2;
    ctx.save(); ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.lineJoin = "round";
    function pass(st){ var xx = x0; P.forEach(function(p){ var yy = y + s * KY[p[1]]; ctx.font = X.font(s * KS[p[1]], w); if (p[1] === 3){ var wr = ctx.measureText(p[0]).width; ctx.save(); if (!st) ctx.strokeStyle = o.c || X.INK; ctx.lineWidth = Math.max(1.3, s * 0.1) + (st ? (o.hw || 4) : 0); radical(ctx, xx, yy, s, wr); ctx.restore(); xx += s * RW; } if (st) ctx.strokeText(p[0], xx, yy); else ctx.fillText(p[0], xx, yy); xx += ctx.measureText(p[0]).width + (p[1] === 3 ? s * 0.12 : 0); }); }
    if (o.halo) X.raw(ctx, function(){ ctx.lineWidth = o.hw || 4; ctx.strokeStyle = o.halo === true ? X.halo(ctx) : o.halo; pass(1); }); ctx.fillStyle = o.c || X.INK; pass(0); ctx.restore(); return tw; };
  /* la plus longue version qui tient dans la largeur mx (de la plus longue à la plus courte) */
  X.pick = function(ctx, L, s, w, mx){ L = Array.isArray(L) ? L : [L]; for (var i = 0; i < L.length; i++) if (X.tw(ctx, L[i], s, w) <= mx) return L[i]; return L[L.length - 1]; };
  /* texte ajusté : version la plus longue possible, puis corps réduit jusqu'à 12,2 */
  X.fit = function(ctx, L, x, y, mx, o){ o = o || {}; var s = o.s || 13, t = X.pick(ctx, L, s, o.w || 700, mx), q = {}, k; for (k in o) q[k] = o[k]; while (s > 12.2 && X.tw(ctx, t, s, o.w || 700) > mx) s -= 0.2; q.s = s; return X.T(ctx, t, x, y, q); };
  X.segW = function(ctx, P, s, w){ var v = 0; P.forEach(function(p){ v += X.tw(ctx, p[0], s, w || 800); }); return v; };
  X.seg = function(ctx, P, x, y, s, a, w){ var tw = X.segW(ctx, P, s, w), x0 = a === "right" ? x - tw : a === "center" ? x - tw / 2 : x; P.forEach(function(p){ x0 += X.T(ctx, p[0], x0, y, {s:s, w:w || 800, a:"left", c:p[1]}); }); return tw; };
  /* pastille : fond clair cerclé (ou bg plein) */
  X.tagW = function(ctx, t, s){ return X.tw(ctx, t, s || 12.5, 800) + 16; };
  X.tag = function(ctx, t, x, y, o){ o = o || {}; var s = o.s || 12.5, w = X.tagW(ctx, t, s), h = s + 9, x0 = o.a === "left" ? x : o.a === "right" ? x - w : x - w / 2, col = o.c || X.INK;
    X.raw(ctx, function(){ X.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.fillStyle = o.bg || (X.dk(ctx) ? X.N.tag : "rgba(255,255,255,.95)"); ctx.fill(); }); if (!o.bg){ ctx.strokeStyle = col; ctx.lineWidth = 1.2; X.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.stroke(); }
    if (o.bg) X.raw(ctx, function(){ X.T(ctx, t, x0 + 8, y + 0.5, {s:s, w:800, c:"#ffffff", a:"left"}); }); else X.T(ctx, t, x0 + 8, y + 0.5, {s:s, w:800, c:col, a:"left"}); return w; };
  /* bandeau du haut : grande valeur (segments [texte, couleur]), phrase, pastille à droite (chip.t : un texte, ou plusieurs du plus long au plus court) ; al estompe la valeur et la phrase, pas la pastille : si la place manque, c'est alors l'ancienne valeur qui s'efface */
  X.head = function(ctx, W, big, small, chip, al, sc){ var mob = W < 420, s = mob ? 23 : 27, cs = mob ? 12.5 : 13.5, ct = chip ? [].concat(chip.t) : [], cw = 0, ss = mob ? 13.5 : 15; if (typeof big === "string") big = [[big]];
    X.card(ctx, 10, 10, W - 20, 72); var tb = X.segW(ctx, big, 19), t = ct.filter(function(z){ return tb + X.tagW(ctx, z, cs) + 10 <= W - 50; })[0]; if (chip && !t && al < 1){ t = ct[0]; big = []; } if (t) cw = X.tagW(ctx, t, cs) + 10;
    while (s > 15 && X.segW(ctx, big, s) + cw > W - 50) s -= 0.5; if (t) X.tag(ctx, t, W - 22, 37.5, {s:cs, a:"right", c:chip.c || X.MUT});
    ctx.save(); if (al != null) ctx.globalAlpha *= al; X.seg(ctx, big, 24, 37.5, s, "left"); X.fit(ctx, small, 24, 65, W - 46, {s:ss, w:700, a:"left", c:sc}); ctx.restore(); };
  /* formule en ligne. Morceaux : "texte" ou ["texte", couleur] ; {f:[haut, bas]} fraction avec barre ; {p:[morceaux], e:"12"} parenthèses et exposant ; {q:[morceaux]} racine carrée ; {l:"n → ∞"} limite. y = axe des barres de fraction */
  function eqGo(ctx, L, x, y, s, col, on){ var x0 = x; (Array.isArray(L) ? L : [L]).forEach(function(q){
      if (typeof q === "string" || Array.isArray(q)){ var t = typeof q === "string" ? q : q[0], c = typeof q === "string" ? col : q[1]; if (on) X.T(ctx, t, x, y, {s:s, w:800, c:c, a:"left"}); x += X.tw(ctx, t, s, 800); return; }
      var cc = q.c || col, w, a, b, g, i0;
      if (q.f){ a = eqGo(ctx, q.f[0], 0, 0, s, cc, 0); b = eqGo(ctx, q.f[1], 0, 0, s, cc, 0); w = Math.max(a, b) + 5; g = s * 0.64;
        if (on){ eqGo(ctx, q.f[0], x + 1 + (w - a) / 2, y - g - 0.5, s, cc, 1); eqGo(ctx, q.f[1], x + 1 + (w - b) / 2, y + g + 1.5, s, cc, 1); X.line(ctx, [[x + 2, y], [x + w, y]], cc, Math.max(1.3, s * 0.1)); } x += w + 2; return; }
      if (q.l){ a = X.tw(ctx, "lim", s, 800); g = Math.max(12.2, s * 0.72); b = X.tw(ctx, q.l, g, 700); w = Math.max(a, b); if (on){ X.T(ctx, "lim", x + w / 2, y, {s:s, w:800, c:cc}); X.T(ctx, q.l, x + w / 2, y + s * 0.98, {s:g, w:700, c:cc}); } x += w + 5; return; }   /* limite : « lim », et dessous « n → ∞ » */
      var tall = q.tall || (q.p || q.q).some(function(z){ return z && z.f; }), h = s * (tall ? 1.28 : 0.66);
      if (q.p){ a = eqGo(ctx, q.p, 0, 0, s, cc, 0); i0 = s * 0.42;
        if (on){ ctx.save(); ctx.strokeStyle = cc; ctx.lineWidth = Math.max(1.4, s * 0.12); ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x + i0, y - h); ctx.quadraticCurveTo(x - i0 * 0.1, y, x + i0, y + h); ctx.moveTo(x + i0 + a + 3, y - h); ctx.quadraticCurveTo(x + i0 * 2.1 + a + 3, y, x + i0 + a + 3, y + h); ctx.stroke(); ctx.restore(); eqGo(ctx, q.p, x + i0 + 1.5, y, s, cc, 1); }
        x += a + i0 * 2 + 4; if (q.e){ if (on) X.T(ctx, q.e, x, y - h + s * 0.32, {s:s * 0.82, w:800, c:q.ec || cc, a:"left"}); x += X.tw(ctx, q.e, s * 0.82, 800) + 2; } return; }
      a = eqGo(ctx, q.q, 0, 0, s, cc, 0); i0 = s * 0.62; h *= 1.14; x += 2; if (on){ X.line(ctx, [[x + 1, y + h * 0.1], [x + i0 * 0.35, y], [x + i0 * 0.66, y + h * 0.92], [x + i0, y - h], [x + i0 + a + 3, y - h]], cc, Math.max(1.3, s * 0.1)); eqGo(ctx, q.q, x + i0 + 2, y, s, cc, 1); } x += i0 + a + 7; }); return x - x0; }
  X.eqW = function(ctx, L, s){ return eqGo(ctx, L, 0, 0, s, X.INK, 0); };
  /* o = {s, c, a, mx} : corps réduit pour tenir dans mx */
  X.eq = function(ctx, L, x, y, o){ var s = o.s; while (s > 12.2 && o.mx && X.eqW(ctx, L, s) > o.mx) s -= 0.2; var w = X.eqW(ctx, L, s); eqGo(ctx, L, o.a === "right" ? x - w : o.a === "center" ? x - w / 2 : x, y, s, o.c || X.INK, 1); return w; };
  /* graphe : quadrillage léger, axes, graduations [[valeur, texte], …] ; renvoie {X, Y, ix, iy, L, R, T, B} */
  X.plot = function(ctx, o){ var L = o.L, R = o.R, T = o.T, B = o.B, dk = X.dk(ctx), a = {L:L, R:R, T:T, B:B}, g = dk ? "rgba(130,160,210,.16)" : "rgba(19,35,58,.08)";
    a.X = function(v){ return L + (v - o.x0) / (o.x1 - o.x0) * (R - L); }; a.Y = function(v){ return B - (v - o.y0) / (o.y1 - o.y0) * (B - T); }; a.ix = function(p){ return o.x0 + (p - L) / (R - L) * (o.x1 - o.x0); }; a.iy = function(p){ return o.y0 + (B - p) / (B - T) * (o.y1 - o.y0); };
    X.raw(ctx, function(){ o.xt.forEach(function(t){ X.line(ctx, [[a.X(t[0]), T], [a.X(t[0]), B]], g, 1); }); o.yt.forEach(function(t){ X.line(ctx, [[L, a.Y(t[0])], [R, a.Y(t[0])]], g, 1); }); });
    o.xt.forEach(function(t){ if (t[1] != null) X.T(ctx, t[1], a.X(t[0]), B + 11, {s:12.2, w:600, c:X.MUT}); }); o.yt.forEach(function(t){ if (t[1] != null) X.T(ctx, t[1], L - 9, a.Y(t[0]), {s:12.2, w:600, c:X.MUT, a:"right"}); });
    X.raw(ctx, function(){ X.line(ctx, [[L, T - 4], [L, B], [R, B]], dk ? "#8a97aa" : "#5f6b7a", 1.4); }); return a; };
  /* nombres : d décimales, milliers séparés par une espace fine */
  X.fx = function(v, d){ var s = Math.abs(v).toFixed(d).split("."), n = s[0].replace(/\B(?=(\d{3})+(?!\d))/g, "\u202f"); return (v < 0 && +s.join(".") !== 0 ? "−" : "") + n + (s[1] ? "," + s[1] : ""); };
  X.pc = function(v, d){ return X.fx(v * 100, d == null ? 1 : d) + "\u00a0%"; };
  /* pas « rond » (1, 2 ou 5 fois une puissance de dix) */
  X.nice = function(z){ var d = Math.pow(10, Math.floor(Math.log10(z) + 1e-9)), m = z / d; return (m <= 1.0001 ? 1 : m <= 2.0001 ? 2 : m <= 5.0001 ? 5 : 10) * d; };
  /* horloge réelle : la démo garde son rythme même si la page dessine lentement */
  X.clock = function(){ var last = null; return function(){ var n = performance.now(), d = last === null ? 0.016 : Math.min(0.4, (n - last) / 1000); last = n; return d; }; };
  /* démonstration automatique : tourne dès l'ouverture, s'arrête dès qu'on touche une commande */
  X.demo = function(k, start){ var d = {on:true, t:0, stop:function(){ d.on = false; }}; k.button("▶ Relancer la démo", function(){ d.on = true; d.t = 0; start(); }); return d; };
  return X;
})();
/* aides propres à la statistique : personnes, flèches, titres de démo, accolades, poignées */
(function(X){
  X.VI = "#6236c4";
  /* silhouette sobre : tête et épaules ; (x, y) = centre de la tête, r = rayon de la tête ; hauteur totale 3,5 r, largeur 3,5 r */
  X.perso = function(ctx, x, y, r, col, o){ o = o || {}; var cn = X.nt(ctx, col), cd = X.dk(ctx) ? X.N.card : "#ffffff"; X.raw(ctx, function(){ ctx.save(); if (o.al != null) ctx.globalAlpha *= o.al;
      ctx.beginPath(); ctx.moveTo(x - r * 1.75, y + r * 2.5); ctx.bezierCurveTo(x - r * 1.75, y + r * 0.95, x - r * 0.9, y + r * 0.9, x, y + r * 0.9); ctx.bezierCurveTo(x + r * 0.9, y + r * 0.9, x + r * 1.75, y + r * 0.95, x + r * 1.75, y + r * 2.5); ctx.closePath();
      if (!o.nu){ ctx.lineJoin = "round"; ctx.strokeStyle = o.bord || cd; ctx.lineWidth = Math.min(2.4, r * 0.34); ctx.stroke(); } ctx.fillStyle = X.lin(ctx, 0, y + r * 0.9, 0, y + r * 2.5, [[0, X.shade(cn, 0.12)], [1, X.shade(cn, -0.14)]]); ctx.fill();
      if (!o.nu) X.disc(ctx, x, y, r + Math.min(1.2, r * 0.17), o.bord || cd); X.disc(ctx, x, y, r, X.shade(cn, 0.2)); if (r > 5) X.disc(ctx, x - r * 0.3, y - r * 0.32, r * 0.34, "rgba(255,255,255,.22)"); ctx.restore(); }); };
  X.TONS = ["#5b6f8c", "#7186a3", "#4c6180", "#8497b0"];
  X.arrow = function(ctx, x0, y0, x1, y1, col, w, h){ var a = Math.atan2(y1 - y0, x1 - x0), L = Math.hypot(x1 - x0, y1 - y0); h = Math.min(h || 9, L); if (L < 0.5) return; X.line(ctx, [[x0, y0], [x1 - Math.cos(a) * h * 0.8, y1 - Math.sin(a) * h * 0.8]], col, w || 2.4); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 - h * Math.cos(a - 0.45), y1 - h * Math.sin(a - 0.45)); ctx.lineTo(x1 - h * Math.cos(a + 0.45), y1 - h * Math.sin(a + 0.45)); ctx.closePath(); ctx.fill(); };
  /* barre d'erreur horizontale, avec embouts ; hors du cadre [L ; R], une flèche remplace l'embout */
  X.barre = function(ctx, x0, x1, y, L, R, col, w, e){ var a = Math.max(L, x0), b = Math.min(R, x1); e = e || 7; X.line(ctx, [[a, y], [b, y]], col, w || 5); if (x0 >= L) X.line(ctx, [[a, y - e], [a, y + e]], col, 3); else X.arrow(ctx, a + 14, y, a - 6, y, col, w || 5, 13); if (x1 <= R) X.line(ctx, [[b, y - e], [b, y + e]], col, 3); else X.arrow(ctx, b - 14, y, b + 6, y, col, w || 5, 13); };
  /* accolade horizontale sous une pile : de x0 à x1, pointe vers le bas */
  X.accolade = function(ctx, x0, x1, y, h, col, w){ var m = (x0 + x1) / 2, r = Math.min(h / 2, (x1 - x0) / 4); ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = w || 2.4; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(x0, y); ctx.quadraticCurveTo(x0, y + h / 2, x0 + r, y + h / 2); ctx.lineTo(m - r, y + h / 2); ctx.quadraticCurveTo(m, y + h / 2, m, y + h); ctx.quadraticCurveTo(m, y + h / 2, m + r, y + h / 2); ctx.lineTo(x1 - r, y + h / 2); ctx.quadraticCurveTo(x1, y + h / 2, x1, y); ctx.stroke(); ctx.restore(); };
  /* titres d'une démo : [[début, grand, petit, options], …] ; le dernier commencé au temps t */
  X.titre = function(t, L){ var h = L[0]; L.forEach(function(z){ if (t >= z[0]) h = z; }); return h; };
  X.note = function(k){ var n = k.note("", ""), v = ""; return function(h, kd){ kd = kd || ""; if (v !== h + kd){ v = h + kd; n.set(h, kd); } }; };
  X.sg = function(v, d){ return Math.abs(v - +v.toFixed(d)) < 1e-9 ? " = " : " ≈ "; };
  /* nombre sans zéro inutile */
  X.nz = function(v, d){ var s = X.fx(v, d); return s.indexOf(",") < 0 ? s : s.replace(/0+$/, "").replace(/,$/, ""); };
  /* anneau qui signale un objet à attraper */
  X.appel = function(ctx, x, y, r, col, T){ var u = (T * 0.8) % 1; ctx.save(); ctx.strokeStyle = X.rgba(col, 0.6 * (1 - u)); ctx.lineWidth = 2.4; ctx.beginPath(); ctx.arc(x, y, r + 6 * u, 0, 6.2832); ctx.stroke(); ctx.restore(); };
  X.mix = function(a, b, u){ function h(z){ var n = parseInt(z.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; } var p = h(a), q = h(b); u = X.clamp(u, 0, 1); return "#" + p.map(function(v, i){ return ("0" + Math.round(v + (q[i] - v) * u).toString(16)).slice(-2); }).join(""); };
})(LX);
SFA.LX8 = LX;
})();
/* </v8 aides> */
/* <v10 styles> */
/* styles « page de manuel » (X.M) et « maquette isométrique » (X.Q), choisis par Enzo le 01/01/2027 ; X = SFA.LX8. Écrits à la main, sans ressource externe. */
(function(X){
if (!X || (X.M && X.M.v >= 3)) return;
var TAU = 6.283185307, M = {v:3}, Q = {v:3}, SE = '"SFA Math","STIX Two Text",Cambria,Georgia,serif';
/* ---------- police mathématique : fichiers du site (kit/fonts), chargés une fois ---------- */
(function(){ if (!window.FontFace || window.SFA_MATH) return; window.SFA_MATH = 1; var s = [].slice.call(document.scripts).map(function(e){ return e.src || ""; }).filter(function(u){ return /\/(kit|secondaire|universite)\//.test(u); })[0]; if (!s) return;
  var b = s.replace(/\/(kit|secondaire|universite)\/.*$/, "/kit/fonts/stix-two-"), L = []; function ch(f, w, st, r){ var g = new FontFace("SFA Math", "url(" + b + f + ".woff2)", {weight:w, style:st, unicodeRange:r}); document.fonts.add(g); L.push(g.load()["catch"](function(){})); }
  [["latin", "U+0000-00FF,U+2000-206F,U+20AC,U+2212"], ["greek", "U+0370-03FF"]].forEach(function(r){ [["500", "normal"], ["500", "italic"], ["600", "normal"]].forEach(function(f){ ch("text-" + r[0] + "-" + f[0] + "-" + f[1], f[0], f[1], r[1]); }); });
  [["500", "normal"], ["500", "italic"], ["600", "normal"]].forEach(function(f){ ch("math-symboles", f[0], f[1], "U+207A-207B,U+2100-214F,U+2190-2211,U+2213-22FF,U+25B3,U+25E6,U+27E8-27E9,U+27F6"); });
  Promise.all(L).then(function(){ window.dispatchEvent(new Event("resize")); }); })();
function cl(v, a, b){ return v < a ? a : v > b ? b : v; }
/* =====================================================  M : page de manuel  ===================================================== */
/* couleurs par leur nom : EN encre, BL bleu, OR orange, VE vert, RO rouge, GR gris, CL gris clair ; une autre couleur (#rrggbb) passe telle quelle */
var JOUR = {EN:"#15191f", BL:"#1f5fbf", OR:"#d9650f", VE:"#1f7a4d", RO:"#c22f2f", GR:"#6d7480", CL:"#d5dae1", FD:"#ffffff"}, NUIT = {EN:"#eef2f8", BL:"#7db2ff", OR:"#ffa25c", VE:"#5fd39a", RO:"#ff8a80", GR:"#a3aec0", CL:"#3a475c", FD:"#101a2b"};
M.col = function(ctx, c){ c = c || "EN"; if (c[0] === "=") return c.slice(1); var n = X.dk(ctx); return (n ? NUIT : JOUR)[c] || (n ? X.nt(ctx, c) : c); };
M.pale = function(ctx, c, k){ return "=" + X.mix(M.col(ctx, c).slice(0, 7), M.col(ctx, "FD"), k == null ? 0.5 : k); };
if (!X.mix) X.mix = function(a, b, u){ function h(z){ var n = parseInt(z.slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; } var p = h(a), q = h(b); return "#" + p.map(function(v, i){ return ("0" + Math.round(v + (q[i] - v) * u).toString(16)).slice(-2); }).join(""); };
M.font = function(s, st){ st = st || ""; return (st.indexOf("i") >= 0 ? "italic " : "") + (st.indexOf("b") >= 0 && st.indexOf("i") < 0 ? 600 : 500) + " " + s + "px " + SE; };
M.page = function(ctx, W, H){ X.raw(ctx, function(){ if (X.dk(ctx)) ctx.clearRect(-400, -400, W + 1600, H + 1600); else { ctx.fillStyle = "#ffffff"; ctx.fillRect(-400, -400, W + 1600, H + 1600); } }); };
/* texte : *x* met en italique (toutes les variables, aussi dans un texte déjà en italique), _{12} indice, ^{2} exposant. o = {s corps, c couleur, a left|center|right, st "b" gras, "i" tout en italique, mx largeur à ne pas dépasser} ; renvoie la largeur */
var PC = {}, PN = 0;
function mots(t, it){ var k = t + (it ? "|i" : ""); if (PC[k]) return PC[k]; var out = [], re = /_\{([^}]*)\}|\^\{([^}]*)\}|\*([^*]+)\*/g, m, l = 0;
  function add(s, n, i){ if (s) out.push([s, n, i]); } function sous(s, n){ s.split(/\*([^*]+)\*/).forEach(function(q, j){ add(q, n, it || j % 2); }); }
  while ((m = re.exec(t))){ add(t.slice(l, m.index), 0, !!it); if (m[1] != null) sous(m[1], 1); else if (m[2] != null) sous(m[2], 2); else add(m[3], 0, 1); l = re.lastIndex; }
  add(t.slice(l), 0, !!it); if (++PN > 2000){ PC = {}; PN = 0; } return (PC[k] = out); }
var KS = [1, 0.70, 0.70], KY = [0, 0.27, -0.38];
function larg(ctx, t, s, st){ var w = 0, b = (st || "").indexOf("b") >= 0 ? "b" : ""; mots(String(t), (st || "").indexOf("i") >= 0).forEach(function(p){ ctx.font = M.font(s * KS[p[1]], p[2] ? "i" : b); w += ctx.measureText(p[0]).width; }); return w; }
M.w = function(ctx, t, s, st){ ctx.save(); var w = larg(ctx, t, s, st); ctx.restore(); return w; };
M.T = function(ctx, t, x, y, o){ o = o || {}; t = String(t); var s = o.s || 16, st = o.st || "", b = st.indexOf("b") >= 0 ? "b" : "", w; ctx.save(); w = larg(ctx, t, s, st); if (o.mx) while (w > o.mx && s > 12.2){ s -= 0.25; w = larg(ctx, t, s, st); }
  var x0 = o.a === "center" ? x - w / 2 : o.a === "right" ? x - w : x; X.raw(ctx, function(){ ctx.fillStyle = M.col(ctx, o.c); ctx.textAlign = "left"; ctx.textBaseline = "middle"; if (o.fond){ var pc = ctx.fillStyle; ctx.fillStyle = M.col(ctx, "FD"); ctx.fillRect(x0 - 4, y - s * 0.62, w + 8, s * 1.24); ctx.fillStyle = pc; }
    mots(t, st.indexOf("i") >= 0).forEach(function(p){ ctx.font = M.font(s * KS[p[1]], p[2] ? "i" : b); ctx.fillText(p[0], x0, y + s * KY[p[1]] + s * 0.04); x0 += ctx.measureText(p[0]).width; }); }); ctx.restore(); return w; };
/* la plus longue version qui tient */
M.pick = function(ctx, L, s, st, mx){ L = [].concat(L); for (var i = 0; i < L.length; i++) if (M.w(ctx, L[i], s, st) <= mx) return L[i]; return L[L.length - 1]; };
/* titre de la page : grand = texte ou segments [[texte, couleur], …] ; petit = texte, ou versions de la plus longue à la plus courte ; occupe y de 0 à 78 */
M.head = function(ctx, W, big, small, al, sc){ var P = typeof big === "string" ? [[big]] : big, s = W < 420 ? 25 : 29, ss = W < 420 ? 16 : 17.5; function tw(){ return P.reduce(function(a, p){ return a + M.w(ctx, p[0], s, "b"); }, 0); } while (s > 17 && tw() > W - 40) s -= 0.5;
  ctx.save(); if (al != null) ctx.globalAlpha *= al; var x = 20; P.forEach(function(p){ x += M.T(ctx, p[0], x, 34, {s:s, st:"b", c:p[1]}); }); if (small) M.T(ctx, M.pick(ctx, small, ss, "i", W - 40), 20, 62, {s:ss, st:"i", c:sc || "GR", mx:W - 40}); ctx.restore(); };
M.line = function(ctx, P, c, w, dash){ X.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = M.col(ctx, c); ctx.lineWidth = w || 1.6; ctx.lineJoin = "round"; ctx.lineCap = dash ? "butt" : "round"; if (dash) ctx.setLineDash(dash === true ? [5, 4] : dash); ctx.beginPath(); P.forEach(function(p, i){ ctx[i ? "lineTo" : "moveTo"](p[0], p[1]); }); ctx.stroke(); ctx.restore(); }); };
function tete(ctx, x, y, a, h, l){ ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - Math.cos(a) * h - Math.sin(a) * l, y - Math.sin(a) * h + Math.cos(a) * l); ctx.lineTo(x - Math.cos(a) * h * 0.78, y - Math.sin(a) * h * 0.78); ctx.lineTo(x - Math.cos(a) * h + Math.sin(a) * l, y - Math.sin(a) * h - Math.cos(a) * l); ctx.closePath(); ctx.fill(); }
/* flèche (vecteur, sens) ; M.vec ajoute le nom du vecteur (notation SFA : flèche au lycée, barre à l'université, choisie d'après l'adresse de la page) : nom "F", o.i indice, o.dx, o.dy décalage du nom */
M.fl = function(ctx, x0, y0, x1, y1, c, w, h){ var L = Math.hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0); if (L < 1) return; w = w || 2; h = Math.min(h || 6 + w * 2.6, L); X.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = ctx.fillStyle = M.col(ctx, c); ctx.lineWidth = w; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1 - Math.cos(a) * h * 0.75, y1 - Math.sin(a) * h * 0.75); ctx.stroke(); tete(ctx, x1, y1, a, h, h * 0.40); ctx.restore(); }); };
M.nomvec = function(ctx, n, i, x, y, s, c, a){ var w = M.w(ctx, "*" + n + "*", s), wi = i ? M.w(ctx, "_{" + i + "}", s) : 0, x0 = a === "center" ? x - (w + wi) / 2 : a === "right" ? x - w - wi : x; M.T(ctx, "*" + n + "*" + (i ? "_{" + i + "}" : ""), x0, y, {s:s, c:c}); if (/\/secondaire\//.test(location.pathname)) M.fl(ctx, x0 + 1, y - s * 0.56, x0 + w + 1, y - s * 0.56, c, Math.max(1, s * 0.07), s * 0.32); else X.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = M.col(ctx, c); ctx.lineWidth = Math.max(1.1, s * 0.075); ctx.lineCap = "butt"; ctx.beginPath(); ctx.moveTo(x0 + 1, y - s * 0.55); ctx.lineTo(x0 + w + 2, y - s * 0.55); ctx.stroke(); ctx.restore(); }); return w + wi; };
M.vec = function(ctx, x0, y0, x1, y1, c, n, o){ o = o || {}; M.fl(ctx, x0, y0, x1, y1, c, o.w || 2.4); if (!n) return; var a = Math.atan2(y1 - y0, x1 - x0), s = o.s || 19; M.nomvec(ctx, n, o.i, (o.m ? (x0 + x1) / 2 : x1) + (o.dx != null ? o.dx : Math.cos(a) * 14), (o.m ? (y0 + y1) / 2 : y1) + (o.dy != null ? o.dy : Math.sin(a) * 16), s, c, o.a || "center"); };
/* cote d'une longueur : trait interrompu autour du texte, deux pointes */
M.cote = function(ctx, x0, y0, x1, y1, t, c, s){ s = s || 16; var L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, mx = (x0 + x1) / 2, my = (y0 + y1) / 2, w = t ? M.w(ctx, t, s) : 0, g = t ? Math.min(Math.abs(ux) > 1e-3 ? (w / 2 + 5) / Math.abs(ux) : 1e9, Math.abs(uy) > 1e-3 ? (s * 0.68) / Math.abs(uy) : 1e9) : 0, h = L / 2 - g;
  if (h > 7){ M.fl(ctx, mx - ux * g, my - uy * g, x0, y0, c, 1.2, 7); M.fl(ctx, mx + ux * g, my + uy * g, x1, y1, c, 1.2, 7); if (t) M.T(ctx, t, mx, my, {s:s, c:c, a:"center"}); }
  else { M.fl(ctx, x0 - ux * 14, y0 - uy * 14, x0, y0, c, 1.2, 7); M.fl(ctx, x1 + ux * 14, y1 + uy * 14, x1, y1, c, 1.2, 7); if (t) M.T(ctx, t, mx + (Math.abs(uy) > 0.5 ? w / 2 + 9 : 0), my - (Math.abs(uy) > 0.5 ? 0 : s * 0.95), {s:s, c:c, a:"center"}); } };
/* appui hachuré : les hachures sont à gauche du sens (x0, y0) → (x1, y1) ; M.sol = sol de gauche à droite, hachures dessous */
M.appui = function(ctx, x0, y0, x1, y1, c){ var L = Math.hypot(x1 - x0, y1 - y0), ux = (x1 - x0) / L, uy = (y1 - y0) / L, i; M.line(ctx, [[x0, y0], [x1, y1]], c, 2.2); for (i = 4; i < L; i += 8.5) M.line(ctx, [[x0 + ux * i, y0 + uy * i], [x0 + ux * (i - 6) + uy * 8, y0 + uy * (i - 6) - ux * 8]], c, 0.9); };
M.sol = function(ctx, x0, x1, y, c){ M.appui(ctx, x1, y, x0, y, c); };
/* hachures d'une zone : chemin = fonction qui trace le contour */
M.hach = function(ctx, chemin, c, pas, B){ X.raw(ctx, function(){ ctx.save(); ctx.beginPath(); chemin(ctx); ctx.clip(); ctx.strokeStyle = M.col(ctx, c); ctx.globalAlpha *= 0.55; ctx.lineWidth = 1; var i, b = B || [0, 0, 700, 700], h = b[3] - b[1]; ctx.beginPath(); for (i = b[0] - h; i < b[2]; i += pas || 7){ ctx.moveTo(i, b[3]); ctx.lineTo(i + h, b[1]); } ctx.stroke(); ctx.restore(); }); };
M.zone = function(ctx, chemin, c, al){ X.raw(ctx, function(){ ctx.save(); ctx.beginPath(); chemin(ctx); ctx.globalAlpha *= al == null ? 0.16 : al; ctx.fillStyle = M.col(ctx, c); ctx.fill(); ctx.restore(); }); };
/* point plein cerclé de blanc ; M.poi = poignée à glisser (anneau) ; M.cercle = contour */
M.pt = function(ctx, x, y, c, r){ X.raw(ctx, function(){ ctx.beginPath(); ctx.arc(x, y, (r || 6) + 1.6, 0, TAU); ctx.fillStyle = M.col(ctx, "FD"); ctx.fill(); ctx.beginPath(); ctx.arc(x, y, r || 6, 0, TAU); ctx.fillStyle = M.col(ctx, c); ctx.fill(); }); };
M.poi = function(ctx, x, y, c, r, T){ r = r || 8; X.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = M.col(ctx, c); if (T != null){ var u = (T * 0.8) % 1; ctx.globalAlpha *= 0.55 * (1 - u); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, r + 3 + 8 * u, 0, TAU); ctx.stroke(); ctx.restore(); ctx.save(); ctx.strokeStyle = M.col(ctx, c); } ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fillStyle = M.col(ctx, "FD"); ctx.fill(); ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }); };
M.cercle = function(ctx, x, y, r, c, w, fond){ X.raw(ctx, function(){ ctx.beginPath(); ctx.arc(x, y, Math.max(0, r), 0, TAU); if (fond){ ctx.fillStyle = M.col(ctx, fond === true ? "FD" : fond); ctx.fill(); } ctx.strokeStyle = M.col(ctx, c); ctx.lineWidth = w || 1.6; ctx.stroke(); }); };
/* angle marqué de a0 à a1 (radians, y vers le bas), nom au milieu */
M.angle = function(ctx, x, y, r, a0, a1, c, t, s){ X.raw(ctx, function(){ ctx.beginPath(); ctx.arc(x, y, r, a0, a1, a1 < a0); ctx.strokeStyle = M.col(ctx, c); ctx.lineWidth = 1.5; ctx.stroke(); }); if (t){ var m = (a0 + a1) / 2; s = s || 17; M.T(ctx, t, x + Math.cos(m) * (r + s * 0.8), y + Math.sin(m) * (r + s * 0.72), {s:s, c:c, a:"center"}); } };
/* axes fléchés qui passent par zéro s'il est visible. o = {L, R, T, B, x0, x1, y0, y1, xt:[[valeur, texte]…], yt, nx, ny, quad:true} ; renvoie {X, Y, ix, iy, L, R, T, B} */
M.axes = function(ctx, o){ var a = {L:o.L, R:o.R, T:o.T, B:o.B}; a.X = function(v){ return o.L + (v - o.x0) / (o.x1 - o.x0) * (o.R - o.L); }; a.Y = function(v){ return o.B - (v - o.y0) / (o.y1 - o.y0) * (o.B - o.T); }; a.ix = function(p){ return o.x0 + (p - o.L) / (o.R - o.L) * (o.x1 - o.x0); }; a.iy = function(p){ return o.y0 + (o.B - p) / (o.B - o.T) * (o.y1 - o.y0); };
  var ax = a.X(cl(0, o.x0, o.x1)), ay = a.Y(cl(0, o.y0, o.y1)), s = o.s || 14.5; a.ax = ax; a.ay = ay;
  if (o.quad){ (o.xt || []).forEach(function(t){ M.line(ctx, [[a.X(t[0]), o.T], [a.X(t[0]), o.B]], M.pale(ctx, "CL", 0.45), 1); }); (o.yt || []).forEach(function(t){ M.line(ctx, [[o.L, a.Y(t[0])], [o.R, a.Y(t[0])]], M.pale(ctx, "CL", 0.45), 1); }); }
  M.fl(ctx, o.L - 4, ay, o.R + 12, ay, "EN", 1.3, 9); M.fl(ctx, ax, o.B + 4, ax, o.T - 12, "EN", 1.3, 9);
  (o.xt || []).forEach(function(t){ var x = a.X(t[0]); if (Math.abs(x - ax) > 2 || o.x0 === t[0]) M.line(ctx, [[x, ay - 3.5], [x, ay + 3.5]], "EN", 1.2); if (t[1]) M.T(ctx, t[1], x, ay + 15, {s:s, c:"GR", a:"center"}); });
  (o.yt || []).forEach(function(t){ var y = a.Y(t[0]); if (Math.abs(y - ay) > 2 || o.y0 === t[0]) M.line(ctx, [[ax - 3.5, y], [ax + 3.5, y]], "EN", 1.2); if (t[1]) M.T(ctx, t[1], ax - 9, y, {s:s, c:"GR", a:"right"}); });
  if (o.nx) M.T(ctx, o.nx, o.R + 12, ay + (o.nxb ? 16 : -14), {s:17, a:"right"}); if (o.ny) M.T(ctx, o.ny, ax + 10, o.T - 8, {s:17}); return a; };
/* courbe de f de x0 à x1 dans les axes a, coupée au cadre */
M.courbe = function(ctx, f, a, x0, x1, c, w, dash, n){ var P = [], i, x, y; n = n || 160; X.raw(ctx, function(){ ctx.save(); ctx.beginPath(); ctx.rect(a.L - 2, a.T - 2, a.R - a.L + 4, a.B - a.T + 4); ctx.clip(); }); for (i = 0; i <= n; i++){ x = x0 + (x1 - x0) * i / n; y = f(x); if (isFinite(y)) P.push([a.X(x), cl(a.Y(y), a.T - 400, a.B + 400)]); else if (P.length){ M.line(ctx, P, c, w || 2.6, dash); P = []; } } if (P.length > 1) M.line(ctx, P, c, w || 2.6, dash); ctx.restore(); };
/* ---- grande formule. Morceaux : "texte" (mêmes signes que M.T) ou ["texte", couleur] ; {f:[haut, bas]} fraction ; {q:[…]} racine ; {p:[…], e:"2"} parenthèses et exposant ; {v:"F", i:"12"} vecteur ;
   {g:"∑" | "∫" | "lim", b:"dessous", h:"dessus"} ; c = couleur du morceau. M.eq(ctx, L, x, y, {s, c, a, mx}), y = axe de la formule ---- */
function boite(ctx, L, s, col){ var K = (Array.isArray(L) && !(L.length === 2 && typeof L[0] === "string" && typeof L[1] === "string" && /^(EN|BL|OR|VE|RO|GR|CL|#.{6})$/.test(L[1])) ? L : [L]).map(function(q){ return noeud(ctx, q, s, col); }), w = 0, h = 0, d = 0; K.forEach(function(n){ n.x = w; w += n.w; h = Math.max(h, n.h); d = Math.max(d, n.d); }); return {w:w, h:h, d:d, go:function(x, y){ K.forEach(function(n){ n.go(x + n.x, y); }); }}; }
function noeud(ctx, q, s, col){ var a, b, w;
  if (typeof q === "string" || Array.isArray(q)){ var t = typeof q === "string" ? q : q[0], c = typeof q === "string" ? col : q[1]; w = M.w(ctx, t, s); var ex = /\^\{/.test(t), su = /_\{/.test(t); return {w:w, h:s * (ex ? 0.66 : 0.44), d:s * (su ? 0.52 : 0.36), go:function(x, y){ M.T(ctx, t, x, y, {s:s, c:c}); }}; }
  var cc = q.c || col;
  if (q.f){ var k = s * 0.84; a = boite(ctx, q.f[0], k, cc); b = boite(ctx, q.f[1], k, cc); w = Math.max(a.w, b.w) + s * 0.28; return {w:w + s * 0.16, h:a.h + a.d + s * 0.16, d:b.h + b.d + s * 0.16, go:function(x, y){ x += s * 0.08; a.go(x + (w - a.w) / 2, y - s * 0.12 - a.d); b.go(x + (w - b.w) / 2, y + s * 0.14 + b.h); M.line(ctx, [[x, y], [x + w, y]], cc, Math.max(1.3, s * 0.045)); }}; }
  if (q.q){ a = boite(ctx, q.q, s, cc); var H = a.h + s * 0.14, D = a.d + s * 0.04, g = s * 0.52 + (H + D) * 0.06; return {w:a.w + g + s * 0.14, h:H + s * 0.05, d:D, go:function(x, y){ M.line(ctx, [[x + s * 0.03, y + D * 0.30], [x + s * 0.13, y + D * 0.16], [x + g * 0.52, y + D], [x + g * 0.92, y - H], [x + g + a.w + s * 0.10, y - H]], cc, Math.max(1.4, s * 0.05)); a.go(x + g + s * 0.04, y); }}; }
  if (q.p){ a = boite(ctx, q.p, s, cc); var hh = Math.max(a.h, a.d) + s * 0.06, pw = s * 0.30, ew = q.e ? M.w(ctx, q.e, s * 0.68) + 2 : 0; return {w:a.w + pw * 2 + ew, h:hh + (q.e ? s * 0.2 : 0), d:hh, go:function(x, y){ X.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = M.col(ctx, cc); ctx.lineWidth = Math.max(1.4, s * 0.055); ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(x + pw * 0.8, y - hh); ctx.quadraticCurveTo(x - pw * 0.25, y, x + pw * 0.8, y + hh); var z = x + pw * 2 + a.w; ctx.moveTo(z - pw * 0.8, y - hh); ctx.quadraticCurveTo(z + pw * 0.25, y, z - pw * 0.8, y + hh); ctx.stroke(); ctx.restore(); }); a.go(x + pw, y); if (q.e) M.T(ctx, q.e, x + a.w + pw * 2 + 1, y - hh + s * 0.08, {s:s * 0.68, c:cc}); }}; }
  if (q.v){ w = M.w(ctx, "*" + q.v + "*" + (q.i ? "_{" + q.i + "}" : ""), s); return {w:w + 2, h:s * 0.72, d:s * 0.45, go:function(x, y){ M.nomvec(ctx, q.v, q.i, x, y, s, cc); }}; }
  if (q.g){ var lim = q.g.length > 1, bs = lim ? s : s * 1.5, e = s * 0.56, wb = q.b ? M.w(ctx, q.b, e) : 0, wh = q.h ? M.w(ctx, q.h, e) : 0; a = M.w(ctx, q.g, bs); w = Math.max(a, wb, wh) + s * 0.14; return {w:w, h:(lim ? s * 0.44 : s * 0.8) + (q.h ? e * 1.15 : 0), d:(lim ? s * 0.4 : s * 0.72) + (q.b ? e * 1.2 : 0), go:function(x, y){ M.T(ctx, q.g, x + w / 2, y, {s:bs, c:cc, a:"center"}); if (q.b) M.T(ctx, q.b, x + w / 2, y + (lim ? s * 0.72 : s * 1.16), {s:e, c:cc, a:"center"}); if (q.h) M.T(ctx, q.h, x + w / 2, y - (lim ? s * 0.74 : s * 1.12), {s:e, c:cc, a:"center"}); }}; }
  return {w:0, h:0, d:0, go:function(){}}; }
M.eqb = function(ctx, L, s){ var b = boite(ctx, L, s, "EN"); return {w:b.w, h:b.h, d:b.d}; };
M.eq = function(ctx, L, x, y, o){ o = o || {}; var s = o.s || 30, b = boite(ctx, L, s, o.c || "EN"); while (o.mx && b.w > o.mx && s > 13){ s -= 0.5; b = boite(ctx, L, s, o.c || "EN"); } b.go(o.a === "left" ? x : o.a === "right" ? x - b.w : x - b.w / 2, y); return {w:b.w, h:b.h, d:b.d, s:s}; };
/* légende centrée : [["*T* : période", couleur], …], sur une ou deux lignes */
M.leg = function(ctx, W, y, L, s){ s = s || 15.5; var g = 22, w = L.map(function(l){ return M.w(ctx, l[0], s, "i"); }), R = [[]], t = 0; L.forEach(function(l, i){ if (t && t + w[i] + g > W - 32){ R.push([]); t = 0; } R[R.length - 1].push(i); t += w[i] + g; }); R.forEach(function(r, j){ var tt = r.reduce(function(a, i){ return a + w[i]; }, 0) + g * (r.length - 1), x = (W - tt) / 2; r.forEach(function(i){ M.T(ctx, L[i][0], x, y + (j - (R.length - 1) / 2) * s * 1.4, {s:s, st:"i", c:L[i][1]}); x += w[i] + g; }); }); };
/* =====================================================  Q : maquette isométrique  ===================================================== */
/* a va vers la droite et vers toi, b vers la gauche et vers toi, c vers le haut. Dessiner du fond (petits a + b) vers l'avant. Toujours dans Q.scene : les couleurs y gardent leur valeur la nuit. */
Q.scene = function(ctx, fn){ X.raw(ctx, fn); };
Q.fond = function(ctx, W, H){ X.raw(ctx, function(){ if (X.dk(ctx)) ctx.clearRect(-400, -400, W + 1600, H + 1600); else { ctx.fillStyle = X.lin(ctx, 0, 0, 0, H, [[0, "#d3e6f8"], [1, "#aecdeb"]]); ctx.fillRect(-400, -400, W + 1600, H + 1600); } }); };
Q.head = function(ctx, W, big, small, al, sc){ var P = typeof big === "string" ? [[big]] : big, n = X.dk(ctx), s = W < 420 ? 25 : 29, f = function(z, w){ return w + " " + z + "px Mulish, system-ui, sans-serif"; }, ss = W < 420 ? 15 : 16.5, tw, x; X.raw(ctx, function(){ ctx.save(); if (al != null) ctx.globalAlpha *= al; ctx.textBaseline = "middle"; ctx.textAlign = "left";
    do { ctx.font = f(s, 900); tw = P.reduce(function(a, p){ return a + ctx.measureText(p[0]).width; }, 0); s -= 0.5; } while (tw > W - 32 && s > 15); x = (W - tw) / 2; P.forEach(function(p){ ctx.fillStyle = n ? (p[1] ? X.nt(ctx, p[1]) : "#ffffff") : p[1] || "#10305c"; ctx.fillText(p[0], x, 32); x += ctx.measureText(p[0]).width; });
    if (small){ var L = [].concat(small), t = L[L.length - 1], i; for (i = L.length - 1; i >= 0; i--){ ctx.font = f(ss, 700); if (ctx.measureText(L[i]).width <= W - 32) t = L[i]; } while (ss > 12.2 && (ctx.font = f(ss, 700), ctx.measureText(t).width > W - 32)) ss -= 0.25; ctx.textAlign = "center"; ctx.fillStyle = n ? (sc ? X.nt(ctx, sc) : "#b9cdea") : sc || "#2c5d96"; ctx.fillText(t, W / 2, 60); } ctx.restore(); }); };
/* calque gardé en mémoire : Q.calque(mem, ctx, W, H, clé, function(x){ … }), à appeler après Q.vue ; redessiné seulement si la taille, la clé, la nuit ou la vue change */
Q.calque = function(mem, ctx, W, H, cle, fn, orb){ orb = orb || Q._orb; var r = ctx.getTransform().a, k = [Math.round(W), Math.round(H), r.toFixed(3), cle, X.dk(ctx), orb ? orb.a.toFixed(3) + "/" + orb.e.toFixed(3) : ""].join(); if (mem.k !== k){ mem.k = k; mem.cv = document.createElement("canvas"); mem.cv.width = Math.max(1, Math.round(W * r)); mem.cv.height = Math.max(1, Math.round(H * r)); mem.cv._night = ctx.canvas._night; var x = mem.cv.getContext("2d"); x._raw = true; x.scale(r, r); fn(x); } X.raw(ctx, function(){ ctx.drawImage(mem.cv, 0, 0, W, H); }); };
/* vue : S pixels par unité, (CX, CY) = position à l'écran du point (0, 0, 0) ; orb = orbite (Q.orbite) pour que l'élève tourne la maquette.
   V.rx, V.ry : demi-axes à l'écran d'un cercle horizontal de rayon 1 ; V.vz : hauteur à l'écran d'une unité verticale. À employer pour tout dessin fait à la main. */
Q.vue = function(S, CX, CY, nuit, orb){ Q._orb = orb || null; var V = {S:S, CX:CX, CY:CY, n:!!nuit, orb:orb}, al = Math.PI / 4 + (orb ? orb.a : 0), ep = 0.6154797 + (orb ? orb.e : 0), K = 1.2247449, ca = Math.cos(al) * K * S, sa = Math.sin(al) * K * S, se = Math.sin(ep), vz = V.vz = Math.cos(ep) * K * S; V.rx = K * S; V.ry = K * S * se;
  function I(a, b, c){ return [CX + a * ca - b * sa, CY + (a * sa + b * ca) * se - (c || 0) * vz]; } V.I = I;
  /* point du plan horizontal de hauteur c sous le pointeur */
  V.inv = function(x, y, c){ var u = (x - CX) / (K * K * S * S), v = (y - CY + (c || 0) * vz) / (se * K * K * S * S); return [u * ca + v * sa, v * ca - u * sa]; };
  /* profondeur d'un point : dessiner du plus petit au plus grand ; V.trie(ctx, [[a, b, fn], …]) le fait tout seul, quelle que soit la vue */
  V.prof = function(a, b){ return a * sa + b * ca; }; V.trie = function(ctx, L){ L.map(function(o){ return [V.prof(o[0], o[1]), o[2]]; }).sort(function(p, q){ return p[0] - q[0]; }).forEach(function(o){ o[1](ctx); }); };
  function P(ctx, L){ ctx.beginPath(); L.forEach(function(p, i){ var q = I(p[0], p[1], p[2]); ctx[i ? "lineTo" : "moveTo"](q[0], q[1]); }); ctx.closePath(); }
  V.poly = function(ctx, L, c, al){ ctx.save(); if (al != null) ctx.globalAlpha *= al; P(ctx, L); ctx.fillStyle = c; ctx.fill(); if (al == null){ ctx.strokeStyle = c; ctx.lineWidth = 0.7; ctx.lineJoin = "round"; ctx.stroke(); } ctx.restore(); };
  V.col = function(c){ return Array.isArray(c) ? c : [X.shade(c, 0.22), X.shade(c, -0.10), X.shade(c, -0.27)]; };
  /* boîte : coin (a, b, c), côtés A, B, C ; couleur unique (ombrée seule) ou [dessus, face gauche, face droite] */
  V.boite = function(ctx, a, b, c, A, B, C, col){ var k = V.col(col); V.poly(ctx, [[a, b, c + C], [a + A, b, c + C], [a + A, b + B, c + C], [a, b + B, c + C]], k[0]); V.poly(ctx, [[a, b + B, c], [a + A, b + B, c], [a + A, b + B, c + C], [a, b + B, c + C]], k[1]); V.poly(ctx, [[a + A, b, c], [a + A, b + B, c], [a + A, b + B, c + C], [a + A, b, c + C]], k[2]); };
  /* dessin à plat : sur un plan d'origine o et de côtés u, v (vecteurs) ; fn(ctx) dessine dans le carré [0 ; 1] × [0 ; 1] */
  V.plan = function(ctx, o, u, v, fn){ var p = I(o[0], o[1], o[2]), q = I(o[0] + u[0], o[1] + u[1], o[2] + u[2]), r = I(o[0] + v[0], o[1] + v[1], o[2] + v[2]); ctx.save(); ctx.transform(q[0] - p[0], q[1] - p[1], r[0] - p[0], r[1] - p[1], p[0], p[1]); fn(ctx); ctx.restore(); };
  /* disque posé à plat (ombre, flaque, cible) */
  V.disque = function(ctx, a, b, c, r, col, al){ V.plan(ctx, [a, b, c], [1, 0, 0], [0, 1, 0], function(x){ x.globalAlpha *= al == null ? 1 : al; x.fillStyle = col; x.beginPath(); x.arc(0, 0, r, 0, TAU); x.fill(); }); };
  V.ombre = function(ctx, a, b, r, al){ V.disque(ctx, a + r * 0.25, b + r * 0.25, 0, r, V.n ? "#000814" : "#3b2a17", al == null ? 0.22 : al); };
  /* cylindre vertical ; o.haut couleur du dessus, o.al transparence (verre) */
  V.cyl = function(ctx, a, b, c, r, h, col, o){ o = o || {}; var p = I(a, b, c), q = I(a, b, c + h), rx = r * V.rx, ry = r * V.ry; ctx.save(); if (o.al != null) ctx.globalAlpha *= o.al; ctx.fillStyle = X.lin(ctx, p[0] - rx, 0, p[0] + rx, 0, [[0, X.shade(col, -0.08)], [0.32, X.shade(col, 0.28)], [0.6, X.shade(col, -0.04)], [1, X.shade(col, -0.32)]]); ctx.beginPath(); ctx.ellipse(p[0], p[1], rx, ry, 0, 0, Math.PI); ctx.lineTo(q[0] - rx, q[1]); ctx.ellipse(q[0], q[1], rx, ry, 0, Math.PI, 0, true); ctx.closePath(); ctx.fill(); ctx.beginPath(); ctx.ellipse(q[0], q[1], rx, ry, 0, 0, TAU); ctx.fillStyle = o.haut || X.shade(col, 0.34); ctx.fill(); ctx.restore(); };
  /* bille : trois tons et un reflet */
  V.bille = function(ctx, a, b, c, r, col){ var p = I(a, b, c), R = r * S * 1.1; ctx.save(); ctx.beginPath(); ctx.arc(p[0], p[1], R, 0, TAU); ctx.fillStyle = X.shade(col, -0.26); ctx.fill(); ctx.clip(); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(p[0] - R * 0.2, p[1] - R * 0.24, R * 0.98, 0, TAU); ctx.fill(); ctx.fillStyle = X.shade(col, 0.42); ctx.beginPath(); ctx.arc(p[0] - R * 0.34, p[1] - R * 0.42, R * 0.5, 0, TAU); ctx.fill(); ctx.fillStyle = "rgba(255,255,255,.9)"; ctx.beginPath(); ctx.arc(p[0] - R * 0.4, p[1] - R * 0.48, R * 0.17, 0, TAU); ctx.fill(); ctx.restore(); };
  /* barre, tuyau, câble entre deux points ; w en unités ; reflet si plus de 3 px */
  V.tige = function(ctx, p, q, w, col){ var A = I(p[0], p[1], p[2]), B = I(q[0], q[1], q[2]), e = Math.max(0.8, w * S); ctx.save(); ctx.lineCap = "round"; ctx.strokeStyle = X.shade(col, -0.18); ctx.lineWidth = e; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0], B[1]); ctx.stroke(); if (e > 3){ ctx.strokeStyle = X.shade(col, 0.26); ctx.lineWidth = e * 0.36; ctx.beginPath(); ctx.moveTo(A[0] - e * 0.14, A[1] - e * 0.14); ctx.lineTo(B[0] - e * 0.14, B[1] - e * 0.14); ctx.stroke(); } ctx.restore(); };
  V.fleche = function(ctx, p, q, w, col){ var A = I(p[0], p[1], p[2]), B = I(q[0], q[1], q[2]), L = Math.hypot(B[0] - A[0], B[1] - A[1]), a = Math.atan2(B[1] - A[1], B[0] - A[0]), h = Math.min(L, 7 + w * 2.4); if (L < 2) return; ctx.save(); ctx.strokeStyle = ctx.fillStyle = col; ctx.lineWidth = w; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(A[0], A[1]); ctx.lineTo(B[0] - Math.cos(a) * h * 0.75, B[1] - Math.sin(a) * h * 0.75); ctx.stroke(); tete(ctx, B[0], B[1], a, h, h * 0.45); ctx.restore(); };
  /* socle de la maquette, avec son ombre : rectangle [a0 ; a1] × [b0 ; b1], dessus à c = 0. o = {sol : parquet, carrelage, herbe, beton, eau ou une couleur ; ep épaisseur ; tranche couleur} */
  V.socle = function(ctx, a0, a1, b0, b1, o){ o = o || {}; var e = o.ep || 0.16, m = 0.05, n = V.n, sol = o.sol || "parquet", i, k, N;
    ctx.save(); ctx.filter = "blur(" + Math.max(4, S * 0.14).toFixed(1) + "px)"; V.poly(ctx, [[a0 + 0.08, b0 + 0.08, -e - 0.26], [a1 + 0.24, b0 + 0.08, -e - 0.26], [a1 + 0.24, b1 + 0.24, -e - 0.26], [a0 + 0.08, b1 + 0.24, -e - 0.26]], n ? "#000814" : "#1c426e", n ? 0.6 : 0.36); ctx.restore();
    V.boite(ctx, a0 - m, b0 - m, -e, a1 - a0 + 2 * m, b1 - b0 + 2 * m, e, o.tranche || (n ? ["#4d6a93", "#1b3558", "#264a78"] : ["#f4f8fc", "#2c5d96", "#3f79b8"]));
    var C = {parquet:["#e9cda6", "#e4c498", "#ecd2ae"], carrelage:["#eef3f8", "#dfe8f1"], herbe:["#a9d08a", "#9fc87f"], beton:["#d9dee5", "#d3d9e1"], eau:["#7fc4e8", "#76bde4"]}[sol] || [sol, sol]; if (n) C = C.map(function(c){ return X.shade(c, -0.52); });
    if (sol === "parquet"){ N = Math.max(3, Math.round((b1 - b0) / 0.14)); for (i = 0; i < N; i++){ var u = b0 + (b1 - b0) * i / N, v = b0 + (b1 - b0) * (i + 1) / N; V.poly(ctx, [[a0, u, 0], [a1, u, 0], [a1, v, 0], [a0, v, 0]], C[i % 3]); ctx.strokeStyle = X.shade(C[1], -0.14); ctx.lineWidth = 0.8; for (k = 0; k < (a1 - a0) / 0.8; k++){ var z = a0 + (k * 0.8 + i * 0.37) % (a1 - a0), p = I(z, u), q = I(z, v); ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke(); } } }
    else { V.poly(ctx, [[a0, b0, 0], [a1, b0, 0], [a1, b1, 0], [a0, b1, 0]], C[0]); if (sol === "carrelage" || sol === "herbe" || sol === "beton"){ var t = o.pas || 0.25, na = Math.ceil((a1 - a0) / t - 1e-6), nb = Math.ceil((b1 - b0) / t - 1e-6); for (i = 0; i < na; i++) for (k = 0; k < nb; k++) if ((i + k) % 2) V.poly(ctx, [[a0 + i * t, b0 + k * t, 0], [Math.min(a1, a0 + (i + 1) * t), b0 + k * t, 0], [Math.min(a1, a0 + (i + 1) * t), Math.min(b1, b0 + (k + 1) * t), 0], [a0 + i * t, Math.min(b1, b0 + (k + 1) * t), 0]], C[1]); } } };
  /* deux murs du fond, hauteur h : mur A (le long de a, à b = b0, regarde vers la gauche de l'écran) et mur B (le long de b, à a = a0) */
  V.murs = function(ctx, a0, a1, b0, b1, h, o){ o = o || {}; var n = V.n, cA = o.cA || (n ? "#31496d" : "#f7fafd"), cB = o.cB || (n ? "#263b5b" : "#dfeaf5"), pl = o.plinthe || (n ? ["#1b3558", "#16294a"] : ["#3f79b8", "#2c5d96"]), cr = n ? ["#4d6a93", "#3a5580", "#2c4468"] : ["#ffffff", "#e3edf7", "#cfdfef"];
    V.poly(ctx, [[a0, b0, 0], [a1, b0, 0], [a1, b0, h], [a0, b0, h]], cA); V.poly(ctx, [[a0, b0, 0], [a0, b1, 0], [a0, b1, h], [a0, b0, h]], cB); V.poly(ctx, [[a0, b0, 0], [a1, b0, 0], [a1, b0, 0.09], [a0, b0, 0.09]], pl[0]); V.poly(ctx, [[a0, b0, 0], [a0, b1, 0], [a0, b1, 0.09], [a0, b0, 0.09]], pl[1]);
    V.boite(ctx, a0 - 0.06, b0 - 0.06, h, a1 - a0 + 0.06, 0.06, 0.03, cr); V.boite(ctx, a0 - 0.06, b0 - 0.06, h, 0.06, b1 - b0 + 0.06, 0.03, cr); V.poly(ctx, [[a1, b0 - 0.06, 0], [a1, b0, 0], [a1, b0, h + 0.03], [a1, b0 - 0.06, h + 0.03]], cr[2]); V.poly(ctx, [[a0 - 0.06, b1, 0], [a0, b1, 0], [a0, b1, h + 0.03], [a0 - 0.06, b1, h + 0.03]], cr[2]); };
  /* fenêtre sur le mur B (a = a0), de b = u à u + L, de c = v à v + H */
  V.fenetre = function(ctx, a0, u, v, L, H){ function r(x0, y0, x1, y1, c){ V.poly(ctx, [[a0, u + x0, v + y0], [a0, u + x1, v + y0], [a0, u + x1, v + y1], [a0, u + x0, v + y1]], c); } var n = V.n, e = 0.04; r(0, 0, L, H, n ? "#5d7aa3" : "#ffffff"); r(e, e, L - e, H - e, n ? "#0c1830" : "#8fd0f5"); V.poly(ctx, [[a0, u + e, v + e], [a0, u + L - e, v + e], [a0, u + L - e, v + H * 0.24], [a0, u + e, v + H * 0.36]], n ? "#14324a" : "#7cc79a"); r(L / 2 - 0.018, e, L / 2 + 0.018, H - e, n ? "#5d7aa3" : "#ffffff"); r(e, H / 2 - 0.018, L - e, H / 2 + 0.018, n ? "#5d7aa3" : "#ffffff"); V.boite(ctx, a0, u - 0.04, v - 0.04, 0.06, L + 0.08, 0.03, n ? "#5d7aa3" : ["#ffffff", "#d6e3f0", "#c4d8ec"]); };
  /* tableau sur le mur A (b = b0), coin haut gauche en a = u, c = v ; fn(ctx, l, h) écrit dans un cadre de l × h pixels ; formules : M.eq avec c "#f4f8f2" */
  V.tableau = function(ctx, b0, u, v, L, H, fn, vert){ var e = 0.04; V.poly(ctx, [[u - e, b0, v - H - e], [u + L + e, b0, v - H - e], [u + L + e, b0, v + e], [u - e, b0, v + e]], V.n ? "#7d5a35" : "#c58b4e"); V.poly(ctx, [[u, b0, v - H], [u + L, b0, v - H], [u + L, b0, v], [u, b0, v]], vert || "#1d4f46"); V.plan(ctx, [u, b0, v], [L, 0, 0], [0, 0, -H], function(x){ var l = 100 * L, h = 100 * H; x.scale(1 / l, 1 / h); fn(x, l, h); }); };
  /* table : plateau de A × B à la hauteur h, quatre pieds */
  V.table = function(ctx, a, b, A, B, h, col){ col = col || (V.n ? "#6f5638" : "#d9a066"); var p = 0.05, k = X.shade(col, -0.2); [[a + 0.03, b + 0.03], [a + A - 0.08, b + 0.03], [a + 0.03, b + B - 0.08], [a + A - 0.08, b + B - 0.08]].forEach(function(z){ V.boite(ctx, z[0], z[1], 0, p, p, h - 0.05, k); }); V.boite(ctx, a, b, h - 0.05, A, B, 0.05, col); };
  /* récipient en verre de rayon r et hauteur h, rempli jusqu'à nv ; fn(ctx) dessine ce qui est dedans */
  V.verre = function(ctx, a, b, c, r, h, nv, liq, fn){ var p = I(a, b, c), q = I(a, b, c + h), rx = r * V.rx, ry = r * V.ry; ctx.save(); ctx.fillStyle = V.n ? "rgba(160,200,240,.10)" : "rgba(255,255,255,.42)"; ctx.beginPath(); ctx.ellipse(p[0], p[1], rx, ry, 0, 0, Math.PI); ctx.lineTo(q[0] - rx, q[1]); ctx.ellipse(q[0], q[1], rx, ry, 0, Math.PI, TAU); ctx.closePath(); ctx.fill(); ctx.restore(); if (nv > 0.002) V.cyl(ctx, a, b, c, r * 0.94, nv, liq || "#5bb4e6", {al:0.78}); if (fn) fn(ctx);
    ctx.save(); ctx.strokeStyle = V.n ? "rgba(190,215,245,.75)" : "rgba(60,100,140,.75)"; ctx.lineWidth = Math.max(1.2, S * 0.012); ctx.beginPath(); ctx.ellipse(p[0], p[1], rx, ry, 0, 0, Math.PI); ctx.moveTo(p[0] - rx, p[1]); ctx.lineTo(q[0] - rx, q[1]); ctx.moveTo(p[0] + rx, p[1]); ctx.lineTo(q[0] + rx, q[1]); ctx.stroke(); ctx.beginPath(); ctx.ellipse(q[0], q[1], rx, ry, 0, 0, TAU); ctx.stroke(); ctx.strokeStyle = "rgba(255,255,255,.7)"; ctx.lineWidth = Math.max(1.5, S * 0.022); ctx.beginPath(); ctx.moveTo(p[0] - rx * 0.66, p[1] + ry * 0.55); ctx.lineTo(q[0] - rx * 0.66, q[1] + ry + S * 0.03); ctx.stroke(); ctx.restore(); };
  V.arbre = function(ctx, a, b, h, t){ var n = V.n, c = n ? ["#1d4a3a", "#26604a", "#32785b"] : ["#3c9163", "#4fa975", "#6cc08d"], p = I(a, b, h * 0.62), R = h * 0.34 * S, w = t ? Math.sin(t * 1.3 + a * 5) * R * 0.04 : 0; V.ombre(ctx, a, b, h * 0.26, 0.2); V.tige(ctx, [a, b, 0], [a, b, h * 0.45], h * 0.09, n ? "#4b3826" : "#8a5f3b"); [[0, 0, 1, 0], [-0.16, -0.18, 0.78, 1], [-0.26, -0.32, 0.44, 2]].forEach(function(q){ ctx.fillStyle = c[q[3]]; ctx.beginPath(); ctx.arc(p[0] + q[0] * R + w, p[1] + q[1] * R, R * q[2], 0, TAU); ctx.fill(); }); };
  V.plante = function(ctx, a, b, k){ k = k || 1; V.boite(ctx, a - 0.07 * k, b - 0.07 * k, 0, 0.14 * k, 0.14 * k, 0.15 * k, V.n ? "#8a4a28" : ["#7a4a2b", "#e07a3f", "#bf5f2b"]); var c = V.n ? ["#26604a", "#32785b", "#1d4a3a"] : ["#3f9e68", "#57b57e", "#2f8456"]; for (var i = 0; i < 9; i++){ var g = i / 9 * TAU, p = I(a, b, 0.15 * k), q = I(a + 0.15 * k * Math.cos(g), b + 0.15 * k * Math.sin(g), (0.35 + 0.09 * Math.sin(i * 2.1)) * k), x = (p[0] + q[0]) / 2 + (q[1] - p[1]) * 0.18 * (i % 2 ? 1 : -1), y = (p[1] + q[1]) / 2 - S * 0.045 * k, e = S * 0.04 * k; ctx.fillStyle = c[i % 3]; ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.quadraticCurveTo(x - e, y, q[0], q[1]); ctx.quadraticCurveTo(x + e, y, p[0], p[1]); ctx.fill(); } };
  /* bâtiment : base (a, b), côtés A × B, hauteur h ; toit "plat" ou "pente" ; lum = part des fenêtres allumées [0 ; 1] ; ne, nf = étages et fenêtres par étage */
  V.maison = function(ctx, a, b, A, B, h, col, o){ o = o || {}; var n = V.n, ne = o.ne || Math.max(1, Math.round(h / 0.2)), nf = o.nf || Math.max(1, Math.round(A / 0.16)), nb = Math.max(1, Math.round(B / 0.16)), i, j, kk = 0; if (n) col = X.shade(col, -0.45); V.boite(ctx, a, b, 0, A, B, h, col);
    function allume(){ kk++; return (kk * 0.618) % 1 < (o.lum == null ? (n ? 0.7 : 0) : o.lum); } var on = "#ffd75e", off = n ? "#20324f" : "#9db7d3";
    for (i = 0; i < ne; i++){ var z = h * (i + 0.28) / ne, hz = h / ne * 0.46; for (j = 0; j < nf; j++){ var u = a + A * (j + 0.24) / nf, du = A / nf * 0.52; V.poly(ctx, [[u, b + B, z], [u + du, b + B, z], [u + du, b + B, z + hz], [u, b + B, z + hz]], allume() ? on : off); } for (j = 0; j < nb; j++){ var v = b + B * (j + 0.24) / nb, dv = B / nb * 0.52; V.poly(ctx, [[a + A, v, z], [a + A, v + dv, z], [a + A, v + dv, z + hz], [a + A, v, z + hz]], allume() ? on : X.shade(off, -0.12)); } }
    if (o.toit === "pente"){ var t = o.ct || (n ? "#6b3324" : "#d8603c"), e = 0.03, H = Math.min(A, B) * 0.5; V.poly(ctx, [[a - e, b + B / 2, h + H], [a + A + e, b + B / 2, h + H], [a + A + e, b - e, h], [a - e, b - e, h]], X.shade(t, 0.1)); V.poly(ctx, [[a + A, b, h], [a + A, b + B, h], [a + A, b + B / 2, h + H]], V.col(col)[2]); V.poly(ctx, [[a - e, b + B + e, h - 0.01], [a + A + e, b + B + e, h - 0.01], [a + A + e, b + B / 2, h + H], [a - e, b + B / 2, h + H]], t); } };
  return V; };
/* vue qui tient toujours dans le cadre : comme Q.vue, mais réduite et recentrée si la maquette, une fois tournée, dépassait. L = points extrêmes [[a, b, c], …] (coins du socle, haut des objets), W largeur, h0 et h1 = haut et bas permis (en px) */
Q.cadre = function(S, CX, CY, n, orb, L, W, h0, h1, mx){ var Y = Q.vue(S, CX, CY, n, orb), a = 1e9, b = -1e9, u = 1e9, v = -1e9, f, m = mx == null ? 6 : mx; if (!orb || (!orb.a && !orb.e)) return Y; L.forEach(function(p){ var q = Y.I(p[0], p[1], p[2] || 0); a = Math.min(a, q[0]); b = Math.max(b, q[0]); u = Math.min(u, q[1]); v = Math.max(v, q[1]); }); f = Math.min(1, (W - 2 * m) / (b - a), (h1 - h0) / (v - u)); a = CX + (a - CX) * f; b = CX + (b - CX) * f; u = CY + (u - CY) * f; v = CY + (v - CY) * f; return Q.vue(S * f, CX + Math.max(0, m - a) - Math.max(0, b - W + m), CY + Math.max(0, h0 - u) - Math.max(0, v - h1), n, orb); };
/* orbite : orb = Q.orbite(c, redessine) ; la maquette tourne quand on glisse dans le vide (± 40° autour de la vue de départ, penchée de − 20° à + 22°), au doigt comme à la souris, sans arrêter la démo ; double-clic ou double tape : vue de départ.
   Dans le gestionnaire de c.pointer, appeler en premier : if (orb.geste(type, p, pris)) return; où pris = vrai si le doigt est sur une poignée, une courbe ou un objet à glisser. Passer orb à Q.vue (5e argument). orb.conseil(ctx, x, y) dessine « glisse pour tourner » tant que personne ne l'a fait. */
Q.orbite = function(c, redessine){ var o = {a:0, e:0, va:0, ve:0, tient:false, fait:false}, x0, y0, t0 = 0, xt = 0, yt = 0; if (c && c.cv) c.cv.style.touchAction = "pan-y";
  function pose(a, e){ o.a = cl(a, -0.70, 0.70); o.e = cl(e, -0.35, 0.38); }
  o.geste = function(type, p, pris){ var n; if (type === "down"){ if (pris) return false; n = performance.now(); if (n - t0 < 330 && Math.hypot(p.x - xt, p.y - yt) < 24){ o.retour = true; t0 = 0; } else { t0 = n; o.retour = false; } xt = p.x; yt = p.y; o.tient = true; x0 = p.x; y0 = p.y; if (c && c.cv) c.cv.style.cursor = "grabbing"; return true; }
    if (type === "drag" && o.tient){ var dx = p.x - x0, dy = p.y - y0; if (Math.abs(dx) + Math.abs(dy) > 1) o.fait = true; if (o.fait) o.retour = false; pose(o.a - dx * 0.0075, o.e + dy * 0.0055); x0 = p.x; y0 = p.y; if (redessine) redessine(); return true; }
    if (type === "up" && o.tient){ o.tient = false; if (c && c.cv) c.cv.style.cursor = "grab"; if (redessine) redessine(); return true; } return false; };
  /* à appeler à chaque image avec dt : retour en douceur à la vue de départ après un double-clic */
  o.pas = function(dt){ if (!o.retour) return false; var k = Math.min(1, dt * 6); o.a += -o.a * k; o.e += -o.e * k; if (Math.abs(o.a) + Math.abs(o.e) < 0.004){ o.a = o.e = 0; o.retour = false; } return true; };
  o.remet = function(){ o.retour = true; };
  o.conseil = function(ctx, x, y, T){ if (o.fait) return; X.raw(ctx, function(){ ctx.save(); var n = X.dk(ctx), u = Math.sin((T || 0) * 2.2) * 3; ctx.globalAlpha *= 0.9; ctx.font = "800 12.5px Mulish, system-ui, sans-serif"; var t = "glisse pour tourner", w = ctx.measureText(t).width + 50; ctx.fillStyle = n ? "rgba(27,44,71,.92)" : "rgba(255,255,255,.88)"; X.rr(ctx, x - w / 2, y - 12, w, 24, 12); ctx.fill(); ctx.fillStyle = ctx.strokeStyle = n ? "#cfe0f6" : "#2c5d96"; ctx.textAlign = "left"; ctx.textBaseline = "middle"; ctx.fillText(t, x - w / 2 + 38, y + 0.5); ctx.lineWidth = 2; ctx.lineCap = "round"; var z = x - w / 2 + 17 + u; ctx.beginPath(); ctx.ellipse(z, y, 8, 3.6, 0, 0.5, 5.6); ctx.stroke(); tete(ctx, z + 7.6, y + 3.2, 1.9, 6, 3); ctx.restore(); }); };
  return o; };
/* étiquette blanche : lignes [[texte, couleur, corps], …], pointe vers (px, py) si donné ; (x, y) = milieu de l'étiquette ; renvoie [x0, y0, x1, y1] */
Q.tag = function(ctx, x, y, L, px, py, W){ var n = X.dk(ctx), R; X.raw(ctx, function(){ ctx.save(); L = L.map(function(l){ return typeof l === "string" ? [l] : l; }); var w = 0, h = 9; L.forEach(function(l){ ctx.font = "800 " + (l[2] || 14.5) + "px Mulish, system-ui, sans-serif"; w = Math.max(w, ctx.measureText(l[0]).width); h += (l[2] || 14.5) * 1.28; }); w += 20; if (W) x = cl(x, w / 2 + 8, W - w / 2 - 8); var f = n ? "#1b2c47" : "#ffffff";
    ctx.shadowColor = n ? "rgba(0,0,0,.5)" : "rgba(20,60,110,.28)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3; ctx.fillStyle = f; X.rr(ctx, x - w / 2, y - h / 2, w, h, 9); ctx.fill(); ctx.shadowColor = "transparent"; if (px != null){ var hz = Math.abs(px - x) / w > Math.abs(py - y) / h, s; ctx.beginPath(); if (hz){ s = px > x ? 1 : -1; ctx.moveTo(x + s * (w / 2 - 1), y - 6); ctx.lineTo(px, py); ctx.lineTo(x + s * (w / 2 - 1), y + 6); } else { s = py > y ? 1 : -1; var bx = cl(px, x - w / 2 + 16, x + w / 2 - 16); ctx.moveTo(bx - 6, y + s * (h / 2 - 1)); ctx.lineTo(px, py); ctx.lineTo(bx + 6, y + s * (h / 2 - 1)); } ctx.fill(); }
    var yy = y - h / 2 + 4.5; ctx.textAlign = "center"; ctx.textBaseline = "middle"; L.forEach(function(l){ var s = l[2] || 14.5; ctx.font = "800 " + s + "px Mulish, system-ui, sans-serif"; ctx.fillStyle = n ? (l[1] ? X.nt(ctx, l[1]) : "#ffffff") : l[1] || "#10305c"; ctx.fillText(l[0], x, yy + s * 0.68); yy += s * 1.28; }); R = [x - w / 2, y - h / 2, x + w / 2, y + h / 2]; ctx.restore(); }); return R; };
/* carte blanche pour un graphe ou des barres sous la maquette : même allure que Q.tag */
Q.carte = function(ctx, x, y, w, h){ X.raw(ctx, function(){ ctx.save(); ctx.shadowColor = X.dk(ctx) ? "rgba(0,0,0,.45)" : "rgba(20,60,110,.22)"; ctx.shadowBlur = 14; ctx.shadowOffsetY = 4; ctx.fillStyle = X.dk(ctx) ? "#16243a" : "#ffffff"; X.rr(ctx, x, y, w, h, 14); ctx.fill(); ctx.restore(); }); };
X.M = M; X.Q = Q;
})(window.SFA && SFA.LX8);
/* </v10 styles> */
(function(){
var D = SFA.draw, P = D.palette, T = D.text, F = SFA.fmt;
function rect(c,x,y,w,h,fill,stroke,lw,r){ var g=c.ctx; g.save(); g.beginPath(); if(g.roundRect&&r) g.roundRect(x,y,w,h,r); else g.rect(x,y,w,h); if(fill){g.fillStyle=fill;g.fill();} if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||1.5;g.stroke();} g.restore(); }
function circ(c,x,y,r,fill,stroke,lw){ var g=c.ctx; g.beginPath(); g.arc(x,y,r,0,6.2832); if(fill){g.fillStyle=fill;g.fill();} if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||2;g.stroke();} }
function clamp(v,a,b){ return Math.max(a,Math.min(b,v)); }
function mix(c1,c2,t){ t=clamp(t,0,1); return "rgb("+Math.round(c1[0]+(c2[0]-c1[0])*t)+","+Math.round(c1[1]+(c2[1]-c1[1])*t)+","+Math.round(c1[2]+(c2[2]-c1[2])*t)+")"; }
function poly(c,pts,fill,stroke,lw){ var g=c.ctx; g.beginPath(); g.moveTo(pts[0][0],pts[0][1]); for(var i=1;i<pts.length;i++) g.lineTo(pts[i][0],pts[i][1]); g.closePath(); if(fill){g.fillStyle=fill;g.fill();} if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||1.5;g.stroke();} }
function rng(seed){ var s=seed>>>0; return function(){ s=(s+0x6D2B79F5)>>>0; var t=s; t=Math.imul(t^(t>>>15),t|1); t^=t+Math.imul(t^(t>>>7),t|61); return ((t^(t>>>14))>>>0)/4294967296; }; }

/*B3H-KIT*/
window.B3H = (function(){
  var INK = "#2a3340";
  function ell(g,x,y,rx,ry,fill,st,rot){ g.beginPath(); g.ellipse(x,y,Math.max(.1,rx),Math.max(.1,ry),rot||0,0,6.2832); if(fill){g.fillStyle=fill;g.fill();} if(st){g.strokeStyle=st;g.lineWidth=1.2;g.stroke();} }
  function eye(g,x,y,r){ ell(g,x,y,r,r,"#fff",INK); ell(g,x+r*.2,y,r*.5,r*.5,INK); }
  var A = {};
  /* chaque fonction : (c, x, y, s, dir) ; (x,y) = centre, s = largeur approximative, dir = 1 (regarde à droite) ou -1 */
  A.herbe = function(c,x,y,s){ var g=c.ctx; g.save(); g.translate(x,y+s*.3); g.lineCap="round";
    [[-.36,-.55,"#3a8f4f"],[-.2,-.8,"#2f7a43"],[0,-1,"#47a55c"],[.2,-.78,"#2f7a43"],[.36,-.52,"#3a8f4f"],[-.08,-.7,"#6bbf6f"],[.1,-.62,"#6bbf6f"]].forEach(function(b){
      g.strokeStyle=b[2]; g.lineWidth=Math.max(2,s*.07); g.beginPath(); g.moveTo(b[0]*s*.5,0); g.quadraticCurveTo(b[0]*s*.6,b[1]*s*.5,b[0]*s*1.2,b[1]*s*.75); g.stroke(); });
    g.restore(); };
  A.sauterelle = function(c,x,y,s,d){ d=d||1; var g=c.ctx; g.save(); g.translate(x,y); g.scale(d*s/60,s/60); g.lineCap="round"; g.lineJoin="round";
    g.strokeStyle="#4a6a2a"; g.lineWidth=3; g.beginPath(); g.moveTo(-6,4); g.lineTo(-22,-14); g.lineTo(-34,12); g.stroke(); g.beginPath(); g.moveTo(4,6); g.lineTo(0,18); g.stroke(); g.beginPath(); g.moveTo(12,6); g.lineTo(14,18); g.stroke();
    ell(g,-2,0,26,9,"#8cc152",INK,-.05); ell(g,-6,-4,20,5,"#a6d46a"); ell(g,26,-3,9,7,"#7aae44",INK); eye(g,29,-5,3);
    g.strokeStyle=INK; g.lineWidth=1.2; g.beginPath(); g.moveTo(32,-8); g.quadraticCurveTo(44,-26,56,-24); g.stroke(); g.restore(); };
  A.grenouille = function(c,x,y,s,d){ d=d||1; var g=c.ctx; g.save(); g.translate(x,y); g.scale(d*s/60,s/60); g.lineCap="round";
    ell(g,-18,10,18,8,"#3f9a5a",INK,-.3); ell(g,0,2,26,15,"#52b36e",INK); ell(g,4,9,16,8,"#d9efc4"); ell(g,22,-6,13,10,"#52b36e",INK);
    ell(g,22,-15,5,5,"#52b36e",INK); ell(g,28,-14,5,5,"#52b36e",INK); eye(g,22,-16,3); eye(g,28,-15,3);
    g.strokeStyle=INK; g.lineWidth=1.2; g.beginPath(); g.moveTo(28,-4); g.quadraticCurveTo(33,-2,36,-5); g.stroke();
    ell(g,18,16,10,4,"#3f9a5a",INK); g.restore(); };
  A.souris = function(c,x,y,s,d){ d=d||1; var g=c.ctx; g.save(); g.translate(x,y); g.scale(d*s/60,s/60); g.lineCap="round";
    g.strokeStyle="#c58a8a"; g.lineWidth=2.5; g.beginPath(); g.moveTo(-24,6); g.bezierCurveTo(-40,6,-40,-14,-52,-8); g.stroke();
    ell(g,-2,4,24,15,"#b59a82",INK); ell(g,18,0,14,11,"#c4ab93",INK,.2); ell(g,12,-12,7,7,"#e8b9b9",INK); ell(g,28,3,3,2.6,"#d77");
    eye(g,22,-3,2.6); g.strokeStyle="#7a6552"; g.lineWidth=1; for (var i=-1;i<=1;i++){ g.beginPath(); g.moveTo(28,3); g.lineTo(40,3+i*4); g.stroke(); }
    ell(g,-4,18,8,3,"#9c8068",INK); g.restore(); };
  A.couleuvre = function(c,x,y,s,d){ d=d||1; var g=c.ctx; g.save(); g.translate(x,y); g.scale(d*s/80,s/80); g.lineCap="round"; g.lineJoin="round";
    g.strokeStyle=INK; g.lineWidth=13; g.beginPath(); g.moveTo(-38,8); g.bezierCurveTo(-24,-18,-10,24,6,2); g.bezierCurveTo(18,-12,28,-2,34,-8); g.stroke();
    g.strokeStyle="#7cae5a"; g.lineWidth=10.5; g.stroke();
    g.strokeStyle="#4e7f35"; g.lineWidth=2.5; g.setLineDash([2,7]); g.stroke(); g.setLineDash([]);
    ell(g,37,-9,9,6.5,"#7cae5a",INK,-.4); eye(g,39,-11,2.4); g.strokeStyle="#c0321d"; g.lineWidth=1.3; g.beginPath(); g.moveTo(45,-8); g.lineTo(52,-6); g.lineTo(55,-9); g.moveTo(52,-6); g.lineTo(55,-3); g.stroke(); g.restore(); };
  A.buse = function(c,x,y,s,d){ d=d||1; var g=c.ctx; g.save(); g.translate(x,y); g.scale(d*s/90,s/90); g.lineJoin="round";
    g.fillStyle="#8a6a4a"; g.strokeStyle=INK; g.lineWidth=1.2;
    g.beginPath(); g.moveTo(-6,-4); g.bezierCurveTo(-20,-30,-52,-30,-70,-16); g.lineTo(-58,-10); g.lineTo(-64,-2); g.lineTo(-48,0); g.lineTo(-44,6); g.lineTo(-18,6); g.closePath(); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(6,-4); g.bezierCurveTo(20,-30,52,-30,70,-16); g.lineTo(58,-10); g.lineTo(64,-2); g.lineTo(48,0); g.lineTo(44,6); g.lineTo(18,6); g.closePath(); g.fill(); g.stroke();
    ell(g,0,4,13,20,"#a98462",INK); ell(g,0,10,8,12,"#efe3d0"); ell(g,0,-17,8,8,"#a98462",INK); eye(g,-3.5,-18,2.4); eye(g,3.5,-18,2.4);
    g.fillStyle="#f4c542"; g.beginPath(); g.moveTo(-3,-14); g.lineTo(0,-8); g.lineTo(3,-14); g.closePath(); g.fill(); g.stroke();
    g.fillStyle="#6d5238"; g.beginPath(); g.moveTo(-7,22); g.lineTo(0,34); g.lineTo(7,22); g.closePath(); g.fill(); g.stroke(); g.restore(); };
  A.champignon = function(c,x,y,s){ var g=c.ctx; g.save(); g.translate(x,y); g.scale(s/60,s/60);
    g.fillStyle="#f3e8d6"; g.strokeStyle=INK; g.lineWidth=1.2; g.beginPath(); g.moveTo(-6,18); g.quadraticCurveTo(-4,0,-5,-4); g.lineTo(5,-4); g.quadraticCurveTo(4,0,6,18); g.closePath(); g.fill(); g.stroke();
    g.fillStyle="#c9785a"; g.beginPath(); g.moveTo(-26,-3); g.bezierCurveTo(-26,-30,26,-30,26,-3); g.quadraticCurveTo(0,4,-26,-3); g.fill(); g.stroke();
    ell(g,-10,-14,3.2,2.4,"#f6e7d4"); ell(g,6,-19,3,2.2,"#f6e7d4"); ell(g,14,-10,2.6,2,"#f6e7d4"); g.restore(); };
  A.ver = function(c,x,y,s,d){ var g=c.ctx; g.save(); g.translate(x,y); g.scale((d||1)*s/60,s/60); g.lineCap="round";
    g.strokeStyle="#9c5b52"; g.lineWidth=7; g.beginPath(); g.moveTo(-26,4); g.bezierCurveTo(-14,-10,-4,14,8,0); g.bezierCurveTo(16,-8,22,-2,26,-6); g.stroke();
    g.strokeStyle="#d69a8e"; g.lineWidth=4.5; g.stroke(); g.restore(); };
  A.arbre = function(c,x,y,s){ var g=c.ctx; g.save(); g.translate(x,y); g.scale(s/80,s/80);
    g.fillStyle="#7a5a3a"; g.beginPath(); g.moveTo(-6,40); g.lineTo(-4,6); g.lineTo(4,6); g.lineTo(6,40); g.fill();
    [[0,-14,26,"#2f7a43"],[-18,0,18,"#3a8f4f"],[18,0,18,"#3a8f4f"],[0,-2,20,"#47a55c"]].forEach(function(b){ ell(g,b[0],b[1],b[2],b[2]*.9,b[3]); }); g.restore(); };
  A.poisson = function(c,x,y,s,d,col){ d=d||1; var g=c.ctx; g.save(); g.translate(x,y); g.scale(d*s/60,s/60);
    g.fillStyle=col||"#e07a1f"; g.strokeStyle=INK; g.lineWidth=1.2;
    g.beginPath(); g.moveTo(-30,0); g.lineTo(-44,-12); g.lineTo(-44,12); g.closePath(); g.fill(); g.stroke();
    ell(g,-4,0,30,15,col||"#e07a1f",INK); ell(g,2,5,20,6,"rgba(255,255,255,.35)"); eye(g,16,-3,3.2); g.restore(); };
  A.humain = function(c,x,y,s){ var g=c.ctx; g.save(); g.translate(x,y); g.scale(s/60,s/60); g.lineCap="round";
    ell(g,0,-22,9,9,"#f2c9a0",INK); g.fillStyle="#4a7fc1"; g.strokeStyle=INK; g.lineWidth=1.2; g.beginPath(); g.moveTo(-12,-10); g.lineTo(12,-10); g.lineTo(10,16); g.lineTo(-10,16); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle="#3b4a63"; g.lineWidth=6; g.beginPath(); g.moveTo(-5,16); g.lineTo(-5,34); g.moveTo(5,16); g.lineTo(5,34); g.stroke(); g.restore(); };
  /* ciel + prairie */
  A.prairie = function(c,hor){ var g=c.ctx, W=c.W, H=c.H; hor = hor==null ? .62 : hor;
    var s=g.createLinearGradient(0,0,0,H*hor); s.addColorStop(0,"#d6ecfb"); s.addColorStop(1,"#f4fbf2"); g.fillStyle=s; g.fillRect(0,0,W,H*hor+1);
    var p=g.createLinearGradient(0,H*hor,0,H); p.addColorStop(0,"#bfe3a8"); p.addColorStop(1,"#8fcb7e"); g.fillStyle=p; g.fillRect(0,H*hor,W,H*(1-hor)); };
  /* pastille ronde avec l'illustration : badge(c, nom, x, y, r, bord) */
  A.badge = function(c,name,x,y,r,ring){ var g=c.ctx; g.save(); g.shadowColor="rgba(15,27,45,.18)"; g.shadowBlur=6; g.shadowOffsetY=1.5; g.beginPath(); g.arc(x,y,r,0,6.3); g.fillStyle="#fffdf6"; g.fill(); g.restore();
    g.save(); g.beginPath(); g.arc(x,y,r-1,0,6.3); g.clip();
    if (name==="plancton"){ [[-.3,-.2,.14,"#4fae6b"],[.25,-.25,.12,"#6bc37e"],[-.05,.25,.16,"#3f9a5a"],[.3,.2,.1,"#7fd08f"]].forEach(function(q){ ell(g,x+q[0]*r*1.4,y+q[1]*r*1.4,q[2]*r*1.6,q[2]*r*1.6,q[3],INK); }); } else A.draw(name,c,x,y+(name==="herbe"?r*.12:0),r*1.5,1);
    g.restore(); g.beginPath(); g.arc(x,y,r,0,6.3); g.strokeStyle=ring||"#9aa8ba"; g.lineWidth=2.2; g.stroke(); };
  A.draw = function(name,c,x,y,s,d,col){ if (A[name]) A[name](c,x,y,s,d,col); };
  return A;
})();
/*B3H-END*/

/* ===== 1 · Construis ton réseau ===== */
/* <v8 b3-c01-reseau> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « schéma 2D » : la prairie en coupe, de vrais êtres vivants, et des flèches où la matière avance vers le mangeur */
var H = 600;
/* bêtes et plantes à plat, lumière du haut : repère de 100 unités, centre (0, 0), regard à droite. FA(ctx, nom, x, y, taille, {f: -1 pour retourner, t: temps, al}) */
var FA = (function(){
  var B = {}, PC = {}, TAU = 6.2832;
  function P(s){ return PC[s] || (PC[s] = new Path2D(s)); }
  function fl(ctx, s, c){ ctx.fillStyle = c; ctx.fill(P(s)); }
  function st(ctx, s, c, w){ ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke(P(s)); }
  function el(ctx, x, y, a, b, r, c){ ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(x, y, a, b, r || 0, 0, TAU); ctx.fill(); }
  function vg(ctx, y0, y1, L){ return D.lin(ctx, 0, y0, 0, y1, L); }
  function oeil(ctx, x, y, r, iris){ el(ctx, x, y, r, r, 0, iris); el(ctx, x + r * 0.08, y, r * 0.58, r * 0.58, 0, "#17202c"); el(ctx, x - r * 0.25, y - r * 0.3, r * 0.22, r * 0.22, 0, "#ffffff"); }
  B.herbe = function(ctx, o){ var t = o.t || 0, i, C = ["#4f8f36", "#6fae45", "#8cc458", "#5c9d3c", "#7dba4e"], L = [[-20, -30, 58], [-12, -12, 82], [-4, -14, 68], [2, 5, 96], [8, 20, 74], [14, 16, 88], [20, 38, 55], [-8, -34, 74], [5, 34, 66]];
    L.forEach(function(z, j){ var w = Math.sin(t * 1.4 + j * 0.9 + (o.k || 0)) * 3.5, x = z[0] * 0.5, tx = z[1] + w, ty = 50 - z[2]; ctx.fillStyle = C[j % 5]; ctx.beginPath(); ctx.moveTo(x - 3.4, 50); ctx.quadraticCurveTo(x - 3, 50 - z[2] * 0.6, tx, ty); ctx.quadraticCurveTo(x + 4.4, 50 - z[2] * 0.5, x + 3.4, 50); ctx.closePath(); ctx.fill(); }); };
  B.criquet = function(ctx, o){ var a = "#4d7a2c";
    st(ctx, "M24 5 L31 14 L25 25 M12 7 L12 16 L4 25", "#5d8a35", 3); st(ctx, "M43 -13 C50 -20 56 -24 64 -25 M41 -14 C46 -23 50 -28 57 -32", a, 1.7);
    fl(ctx, "M22 7 C0 12 -26 10 -50 2 C-46 -3 -30 -7 -10 -8 Z", vg(ctx, -8, 12, [[0, "#c5d488"], [1, "#8fa94c"]])); st(ctx, "M-8 -4 L-7 9 M-18 -4 L-18 9 M-28 -4 L-28 7.5 M-37 -3 L-38 5.5", "rgba(70,96,30,.45)", 1.2);
    fl(ctx, "M20 -14 C-4 -20 -36 -15 -58 -5 C-38 0 -6 3 18 -1 Z", vg(ctx, -18, 2, [[0, "#7fae45"], [1, "#a08a4a"]])); st(ctx, "M14 -8 C-8 -11 -32 -9 -52 -5", "rgba(70,96,30,.5)", 1);
    fl(ctx, "M36 -17 C28 -21 14 -20 8 -15 C9 -5 11 4 16 9 L32 8 C36 0 38 -9 36 -17 Z", vg(ctx, -20, 9, [[0, "#9cc95a"], [1, "#5f9136"]])); fl(ctx, "M34 -16 C44 -18 50 -11 48 -2 C47 6 41 9 34 7 Z", vg(ctx, -17, 9, [[0, "#a8d264"], [1, "#6b9d3d"]])); oeil(ctx, 42.5, -9.5, 3.8, "#5c3f1d");
    st(ctx, "M-19 -31 L-33 24 M-33 24 L-41 26", "#6f8f3a", 3); fl(ctx, "M8 5 C2 -4 -10 -24 -17 -33 C-21 -34 -23 -31 -22 -28 C-16 -12 -4 4 4 10 C8 11 10 8 8 5 Z", vg(ctx, -33, 10, [[0, "#8fbf4e"], [1, "#4f7f2d"]])); };
  B.grenouille = function(ctx, o){ var g = Math.max(0, Math.sin((o.t || 0) * 3.2)) * 2.2;
    fl(ctx, "M-14 26 C-26 24 -34 27 -38 31 C-28 33 -10 33 4 32 C2 28 -6 26 -14 26 Z", "#5f8d36"); el(ctx, 33, 6, 11, 7 + g, 0.3, "#eef0cf");
    fl(ctx, "M48 -12 C43 -25 28 -31 16 -25 C-8 -19 -31 -4 -42 15 C-45 24 -36 29 -20 29 L8 29 C27 27 40 13 47 0 C50 -4 50 -8 48 -12 Z", D.lin(ctx, -10, -30, 14, 32, [[0, "#6f9e3d"], [0.5, "#8cba52"], [0.72, "#cfdc99"], [1, "#eef0cf"]]));
    [[-6, -12, 5, 3.4], [6, -17, 3.4, 2.6], [-20, -2, 4.6, 3.2], [-6, 0, 3.6, 2.6]].forEach(function(z){ el(ctx, z[0], z[1], z[2], z[3], -0.5, "rgba(56,86,28,.6)"); });
    st(ctx, "M48 -6 C40 -1 32 -1 25 -4", "#486c24", 1.8); st(ctx, "M18 12 C22 18 20 24 21 30 M21 30 L31 32 M21 30 L27 33.5", "#6f9e3d", 6);
    el(ctx, -21, 16, 21, 12.5, -0.35, "#76a643"); st(ctx, "M-38 22 C-30 30 -14 28 -4 18", "rgba(56,86,28,.55)", 1.8); [[-27, 12, 4, 2.6], [-15, 14, 3.4, 2.4]].forEach(function(z){ el(ctx, z[0], z[1], z[2], z[3], -0.4, "rgba(56,86,28,.55)"); });
    el(ctx, 27, -25, 9, 8.4, 0, "#8cba52"); oeil(ctx, 28.5, -25.5, 6, "#e6bb35"); };
  B.couleuvre = function(ctx, o){ var t = o.t || 0, i, N = 46, A = [], w; for (i = 0; i <= N; i++){ var u = i / N, x = -50 + 90 * u, am = 13 * (1 - 0.55 * u); A.push([x, 6 + am * Math.sin(u * 11 - t * 3), 0.3 + 7.4 * Math.pow(Math.sin(Math.min(1, u * 1.18) * 1.62), 0.7) * (u > 0.93 ? 0.86 : 1)]); }
    function peau(k, col, dy){ ctx.fillStyle = col; ctx.beginPath(); A.forEach(function(q, j){ if (j) ctx.lineTo(q[0], q[1] - q[2] * k + dy); else ctx.moveTo(q[0], q[1] - q[2] * k + dy); }); for (i = N; i >= 0; i--) ctx.lineTo(A[i][0], A[i][1] + A[i][2] * k + dy); ctx.closePath(); ctx.fill(); }
    peau(1, "#5e6f52", 0); peau(0.55, "#7c8f69", -1.4); for (i = 4; i < N - 5; i += 3) el(ctx, A[i][0], A[i][1] + A[i][2] * 0.55, 1.3, 1.6, 0, "#39452f"); w = A[N]; el(ctx, w[0] - 3.5, w[1], 3.2, 6.4, 0, "#f0d264"); el(ctx, w[0] - 7.5, w[1], 2.2, 6.2, 0, "#2d3727");
    fl(ctx, "M" + (w[0] - 1) + " " + (w[1] - 6).toFixed(1) + " c8 -2 14 2 15 6 c-1 4 -7 7 -15 6 Z", "#66785a"); oeil(ctx, w[0] + 6.5, w[1] - 2.2, 1.9, "#e6bb35"); if (Math.sin(t * 5) > 0.2) st(ctx, "M" + (w[0] + 14) + " " + w[1].toFixed(1) + " l7 0 l4 -2.4 m-4 2.4 l4 2.4", "#c03a2b", 1); };
  B.buse = function(ctx, o){ var b = 1 - 0.07 * (1 + Math.sin((o.t || 0) * 2.2)); [1, -1].forEach(function(s){ ctx.save(); ctx.scale(s * b, 1);
      fl(ctx, "M3 -12 C12 -19 24 -22 33 -19 L50 -21 L45 -16 L53 -14 L46 -11 L53 -7 L45 -6 L50 -1 L42 -2 C32 2 16 5 4 8 Z", D.lin(ctx, 0, -20, 8, 8, [[0, "#6d4a2c"], [0.55, "#9c7248"], [1, "#c9a67a"]])); fl(ctx, "M5 -5 C16 -11 27 -11 37 -9 C28 -3 16 1 5 3 Z", "rgba(243,228,203,.75)"); el(ctx, 34, -14, 3.6, 2.2, 0.2, "#4b3018"); st(ctx, "M12 3 L13 -2 M19 1.5 L20 -3 M26 -0.5 L27 -4", "rgba(75,48,24,.55)", 1); ctx.restore(); });
    fl(ctx, "M-5 14 L-13 33 C-6 37 6 37 13 33 L5 14 Z", vg(ctx, 14, 36, [[0, "#d8bc93"], [1, "#9c7248"]])); st(ctx, "M-10.5 29 C-4 32 4 32 10.5 29 M-9 24.5 C-4 27 4 27 9 24.5", "rgba(75,48,24,.6)", 1.2);
    fl(ctx, "M0 -26 C6 -25 8 -17 8 -8 C8 6 5 17 0 21 C-5 17 -8 6 -8 -8 C-8 -17 -6 -25 0 -26 Z", D.lin(ctx, -8, 0, 8, 0, [[0, "#e8d2ac"], [0.5, "#f6ead2"], [1, "#d3b588"]])); st(ctx, "M-4 -4 l1 3 M3 -6 l1 3 M-2 4 l1 3 M4 3 l-1 3 M0 -11 l0 3 M-4 -11 l0 2 M1 11 l0 3", "#7c5633", 1.5); fl(ctx, "M-5 -20 C-5 -28 5 -28 5 -20 C3 -17 -3 -17 -5 -20 Z", "#7c5633"); fl(ctx, "M-2 -26 L0 -31 L2 -26 Z", "#e2b33c"); };
  B.souris = function(ctx, o){ var t = o.t || 0, m = Math.sin(t * 9) * (Math.sin(t * 1.1) > 0.2 ? 1 : 0), q = Math.sin(t * 1.7) * 3;
    st(ctx, "M-30 17 C-40 24 -46 " + (16 + q).toFixed(1) + " -56 " + (19 + q).toFixed(1) + " C-64 " + (21 + q * 1.4).toFixed(1) + " -68 " + (13 + q).toFixed(1) + " -74 " + (11 - q).toFixed(1), "#b98a72", 2.6); el(ctx, 24, -15, 7, 7.6, 0.2, "#8c6442");
    el(ctx, -14, 23.5, 9, 2.8, 0, "#d9a894"); el(ctx, 19, 21.5, 6, 2.4, 0, "#d9a894");
    fl(ctx, "M-35 14 C-37 -2 -23 -16 -3 -17 C9 -18 20 -16 28 -11 C37 -7 45 1 49 8 C50 12 47 15 41 16 C34 18 28 20 21 20 L-16 23 C-28 24 -34 21 -35 14 Z", vg(ctx, -18, 24, [[0, "#a37449"], [0.55, "#bd8d5f"], [0.74, "#e9d4b8"], [1, "#f4e9d8"]]));
    st(ctx, "M-6 18 C-14 20 -26 17 -28 8 C-29 0 -22 -6 -15 -6", "rgba(96,62,34,.35)", 1.8); el(ctx, 14, -16, 8.6, 9.2, -0.15, "#a37449"); el(ctx, 14.4, -15, 5.6, 6.3, -0.15, "#e2b49c"); el(ctx, 33.5, -2, 3.5, 3.5, 0, "#1c1a1a"); el(ctx, 32.6, -3.2, 1.1, 1.1, 0, "#ffffff");
    el(ctx, 48.6, 8.6 + m * 0.5, 2.4, 2, 0, "#c9796f"); st(ctx, "M44 10 L57 " + (6 + m) + " M44 11 L58 " + (12 + m) + " M43 12 L55 " + (17 + m), "rgba(70,48,30,.55)", 0.9); };
  /* champignons des bois : pied en (0, 0), chapeau vers le haut */
  B.champi = function(ctx, o){ [[14, 0.62], [-8, 1]].forEach(function(z){ ctx.save(); ctx.translate(z[0], 0); ctx.scale(z[1], z[1]); fl(ctx, "M-9 2 C-8 -10 -6 -22 -7 -34 L7 -34 C6 -22 9 -10 10 2 Z", D.lin(ctx, -9, 0, 10, 0, [[0, "#fbf3e4"], [0.6, "#eddcc0"], [1, "#cdb48f"]])); fl(ctx, "M-25 -31 C-27 -52 -13 -62 1 -62 C16 -62 28 -51 26 -31 C12 -26 -12 -26 -25 -31 Z", D.lin(ctx, -14, -62, 10, -28, [[0, "#c98a57"], [0.6, "#a2653a"], [1, "#7d4a28"]])); fl(ctx, "M-25 -31 C-12 -27 12 -27 26 -31 C14 -24 -13 -24 -25 -31 Z", "#e6d3b3"); st(ctx, "M-14 -49 C-10 -55 -4 -57 1 -57", "rgba(255,255,255,.45)", 2.6); ctx.restore(); }); };
  B.ver = function(ctx, o){ var t = o.t || 0, i, N = 22, p, q; for (i = 0; i <= N; i++){ var u = i / N, x = -44 + 88 * u + 2.2 * Math.sin(t * 2.4 - u * 9), y = 9 * Math.sin(u * 7.5 - t * 1.2) * (0.55 + 0.45 * u), r = 5.4 * Math.pow(Math.sin(Math.min(1, 0.10 + u * 0.92) * 3.0), 0.45) || 1; el(ctx, x, y, 3.6, Math.max(2, r), 0, i > 14 && i < 18 ? "#e6a796" : i % 2 ? "#c9786a" : "#d48878"); } };
  return function(ctx, n, x, y, s, o){ o = o || {}; D.raw(ctx, function(){ ctx.save(); if (o.al != null) ctx.globalAlpha *= o.al; ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot); ctx.scale(s / 100 * (o.f || 1), s / 100); B[n](ctx, o); ctx.restore(); }); };
})();
SFA.sim({
  id:"b3-c01-reseau", ch:"c01", tag:"Classique · tombe souvent",
  titre:"Construis ton réseau alimentaire",
  resume:"Dans la prairie, glisse d'un être vivant vers celui qui le mange : la flèche suit la matière, et la page vérifie le sens.",
  but:"Relie les êtres vivants de la prairie : glisse le doigt (ou la souris) de l'être mangé vers celui qui le mange. Pose les 7 flèches essentielles, puis ferme la boucle avec les décomposeurs du sol.",
  aRetenir:"La flèche indique le transfert de matière et d'énergie : elle part de l'être mangé et pointe vers le mangeur (herbe → sauterelle). Les décomposeurs reçoivent la matière morte de tous les êtres vivants et rendent les sels minéraux aux producteurs.",
  piege:"La flèche ne veut pas dire « mange » : écrire sauterelle → herbe est faux. Un animal appartient souvent à plusieurs chaînes, et les décomposeurs ne sont jamais « inutiles ».",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 26, T0 = 0, mem = {}, drag = null, sel = null, dernier = null, W = 335, q = 1;
    /* êtres vivants : x en part de la largeur, y en px ; demi-axes de la zone évitée par les flèches ; étiquette (dx, dy) */
    var VE = "#1d7a46", BR = "#8a5a2b", BE = "#1a5fa8", N = [
      {id:"buse", nom:"buse", fx:0.50, y:152, s:138, rx:50, ry:42, tx:0.50, ty:-38, col:BE, de:"de la buse"},
      {id:"couleuvre", nom:"couleuvre", fx:0.52, y:268, s:124, rx:58, ry:21, tx:0, dx:-18, ty:31, col:BE, de:"de la couleuvre"},
      {id:"grenouille", nom:"grenouille", fx:0.17, y:274, s:88, rx:40, ry:31, tx:0, ty:-42, col:BE, f:1, de:"de la grenouille"},
      {id:"souris", nom:"souris", fx:0.815, y:376, s:92, rx:42, ry:27, tx:0, ty:33, col:BE, f:-1, de:"de la souris"},
      {id:"sauterelle", nom:"sauterelle", fx:0.15, y:386, s:84, rx:42, ry:27, tx:0, ty:35, col:BE, f:1, de:"de la sauterelle"},
      {id:"herbe", nom:"herbe", fx:0.42, y:396, s:102, rx:32, ry:44, tx:0, ty:-55, col:VE, de:"de l'herbe"},
      {id:"decomp", nom:"décomposeurs", fx:0.66, y:502, s:76, rx:46, ry:20, tx:0, ty:31, col:BR, de:"des décomposeurs"}], ID = {};
    N.forEach(function(n){ ID[n.id] = n; n.saut = -9; });
    var REQ = ["herbe>sauterelle", "herbe>souris", "sauterelle>grenouille", "grenouille>couleuvre", "souris>buse", "couleuvre>buse", "souris>couleuvre"], OPT = ["grenouille>buse"], ARC = {"herbe>sauterelle":-0.10, "herbe>souris":0.10, "sauterelle>grenouille":-0.14, "grenouille>couleuvre":-0.16, "souris>buse":0.20, "couleuvre>buse":-0.12, "souris>couleuvre":0.16, "grenouille>buse":-0.16, "souris>decomp":-0.24, "herbe>decomp":0.30, "decomp>herbe":0.12, "sauterelle>decomp":0.26, "buse>decomp":-0.42, "couleuvre>decomp":0.20, "grenouille>decomp":0.30};
    var FIN = {"souris>buse":[36, 15], "grenouille>buse":[-36, 15], "decomp>herbe":[13, 66], "herbe>decomp":[-34, -6]};
    var A = [];      /* flèches posées : [de, vers, instant de pose ou avancée 0 à 1 dans la démo] */
    function sorte(e){ var a = e[0] + ">" + e[1], b = e[1] + ">" + e[0]; if (REQ.indexOf(a) >= 0 || OPT.indexOf(a) >= 0 || e[1] === "decomp" || a === "decomp>herbe") return "ok"; return REQ.indexOf(b) >= 0 || OPT.indexOf(b) >= 0 || e[0] === "decomp" ? "rev" : "bad"; }
    k.button("Montrer le réseau complet", function(){ stop(); A = REQ.concat(OPT, ["souris>decomp", "sauterelle>decomp", "decomp>herbe"]).map(function(s, i){ return s.split(">").concat(T0 + i * 0.12); }); dernier = null; }, true);
    k.button("Retourner les flèches inversées", function(){ stop(); A = A.map(function(e){ return sorte(e) === "rev" ? [e[1], e[0], T0] : e; }).filter(function(e, i, L){ return L.findIndex(function(o){ return o[0] === e[0] && o[1] === e[1]; }) === i; }); dernier = null; });
    k.button("Tout effacer", function(){ stop(); A = []; sel = null; dernier = null; });
    var demo = D.demo(k, function(){ sel = drag = dernier = null; drive(0); }), ro = k.readouts(["Flèches posées", "Essentielles justes", "À retourner", "Plus longue chaîne"]), nt = D.note(k);
    function stop(){ if (!demo.on) return; demo.stop(); A = A.filter(function(e){ return e[2] > 0.5; }).map(function(e){ return [e[0], e[1], -9]; }); }
    /* ---- démo : chaque flèche arrive à son heure ---- */
    var PLAN = [["herbe>sauterelle", 3.6], ["sauterelle>grenouille", 6.3], ["grenouille>couleuvre", 7.2], ["couleuvre>buse", 8.1], ["herbe>souris", 12.5], ["souris>couleuvre", 13.3], ["souris>buse", 14.1], ["souris>decomp", 16.6], ["sauterelle>decomp", 17.1], ["decomp>herbe", 18.2]];
    function drive(t){ A = []; PLAN.forEach(function(p){ if (t > p[1]) A.push(p[0].split(">").concat(D.ease(D.u(t, p[1], p[1] + 0.8)))); }); N.forEach(function(n){ n.saut = -9; PLAN.forEach(function(p){ if (p[0].split(">")[1] === n.id && t > p[1] + 0.8) n.saut = T0 - (t - p[1] - 0.8); }); }); }
    var TI = [[0, "La flèche pointe vers qui ?"],
      [3.4, [["L'herbe "], ["nourrit la sauterelle", VE]], ["un peu de sa matière passe dans la sauterelle", "sa matière passe dans la sauterelle"]],
      [6.2, "On suit la matière"],
      [8.9, [["Une chaîne : "], ["5 maillons", VE]], ["herbe, sauterelle, grenouille, couleuvre, buse"]],
      [12.4, [["Avec la souris : "], ["un réseau", VE]], ["plusieurs chaînes qui se croisent"]],
      [16.5, [["Les restes "], ["retournent au sol", BR]], ["les décomposeurs rendent des sels minéraux à l'herbe", "des sels minéraux retournent à l'herbe"]],
      [20.8, [["La flèche va "], ["vers le mangeur", VE]], ["elle part de l'être mangé et suit la matière"]]];
    /* ---- gestes : glisser d'un être à l'autre, ou toucher l'un puis l'autre ---- */
    function pos(n){ return [n.fx * W, n.y]; } function sous(p){ var b = null, m = 1.45; N.forEach(function(n){ var z = pos(n), d = Math.hypot((p.x - z[0]) / (n.rx * q), (p.y - z[1]) / (n.ry * q)); if (d < m){ m = d; b = n; } }); return b; }
    function relie(a, b){ var i = A.findIndex(function(e){ return e[0] === a && e[1] === b; }); if (i >= 0){ A.splice(i, 1); dernier = null; } else { A = A.filter(function(e){ return !(e[0] === b && e[1] === a) || a === "decomp" || b === "decomp"; }); A.push([a, b, T0]); dernier = [a, b]; if (sorte(dernier) === "ok") ID[b].saut = T0 + 0.5; } }
    c.pointer(function(type, r){ var p = V.pt(r), n = sous(p);
      if (type === "move"){ c.cv.style.cursor = n ? "grab" : "default"; return; }
      if (type === "down"){ if (!n){ sel = null; return; } stop(); if (sel && sel !== n.id){ relie(sel, n.id); sel = null; return; } drag = {de:n.id, x:p.x, y:p.y, b:false}; }
      if (type === "drag" && drag){ drag.x = p.x; drag.y = p.y; var z = pos(ID[drag.de]); if (Math.hypot(p.x - z[0], p.y - z[1]) > 20 && n !== ID[drag.de]) drag.b = true; }
      if (type === "up" && drag){ if (drag.b){ if (n && n.id !== drag.de) relie(drag.de, n.id); sel = null; } else sel = sel === drag.de ? null : drag.de; drag = null; } });
    /* ---- géométrie et dessin d'une flèche : arc entre deux zones, pointe du côté du mangeur ---- */
    function arc(a, b, w){ var p = pos(a), r = pos(b), dx = r[0] - p[0], dy = r[1] - p[1], m = [(p[0] + r[0]) / 2 - dy * w, (p[1] + r[1]) / 2 + dx * w]; m[1] = Math.min(m[1], 560); function bord(n, z){ var ax = m[0] - z[0], ay = m[1] - z[1], l = Math.hypot(ax / (n.rx * q + 3), ay / (n.ry * q + 3)) || 1; return [z[0] + ax / l, z[1] + ay / l]; } var f = FIN[a.id + ">" + b.id]; return [bord(a, p), m, f ? [r[0] + f[0] * q, r[1] + f[1] * (b.id === "herbe" ? 1 : q)] : bord(b, r)]; }
    function pt(B, u){ var v = 1 - u; return [v * v * B[0][0] + 2 * v * u * B[1][0] + u * u * B[2][0], v * v * B[0][1] + 2 * v * u * B[1][1] + u * u * B[2][1]]; }
    function fleche(ctx, B, g, col, w, tir, grains, al){ if (g <= 0.02) return; var P = [], i, n = 26, e = pt(B, g), e1 = pt(B, Math.max(0, g - 0.06)), an = Math.atan2(e[1] - e1[1], e[0] - e1[0]), h = 7 + w * 2.1, L = Math.hypot(B[2][0] - B[0][0], B[2][1] - B[0][1]); for (i = 0; i <= n; i++) P.push(pt(B, g * i / n)); while (P.length > 2 && Math.hypot(P[P.length - 1][0] - e[0], P[P.length - 1][1] - e[1]) < h * 0.72) P.pop();
      ctx.save(); if (al != null) ctx.globalAlpha *= al; function tete(d, cc){ ctx.fillStyle = ctx.strokeStyle = cc; ctx.beginPath(); ctx.moveTo(e[0], e[1]); ctx.lineTo(e[0] - h * Math.cos(an - 0.46), e[1] - h * Math.sin(an - 0.46)); ctx.lineTo(e[0] - h * Math.cos(an + 0.46), e[1] - h * Math.sin(an + 0.46)); ctx.closePath(); if (d){ ctx.lineWidth = d; ctx.lineJoin = "round"; ctx.stroke(); } ctx.fill(); }
      var bl = D.dk(ctx) ? "rgba(14,24,42,.85)" : "rgba(255,255,255,.92)"; D.line(ctx, P, bl, w + 5); tete(5, bl); D.line(ctx, P, col, w, tir); tete(0, col);
      if (grains && g > 0.3){ var m = Math.max(2, Math.round(L / 34)); for (i = 0; i < m; i++){ var u = ((i / m) + T0 * 26 / Math.max(60, L)) % 1; if (u < g - 0.1 && u > 0.03){ var z = pt(B, u); D.disc(ctx, z[0], z[1], w * 0.5 + 2, "#fff6cf"); D.disc(ctx, z[0], z[1], w * 0.5 + 0.7, tir ? "#d9a04a" : "#f2b632"); } } } ctx.restore(); }
    /* ---- décor fixe : ciel, collines, pré vu en coupe, sol et racines ---- */
    function decor(x, W, n){ var i, j, sol = 446, g = function(a, b){ return n ? b : a; }; function pente(y0, a, f, d, col){ x.fillStyle = col; x.beginPath(); x.moveTo(-2, 592); for (i = 0; i <= 40; i++) x.lineTo(W * i / 40, y0 + a * Math.sin(i / 40 * f + d)); x.lineTo(W + 2, 592); x.closePath(); x.fill(); }
      x.fillStyle = D.lin(x, 0, 92, 0, 230, [[0, g("#cfe6f7", "#12233d")], [1, g("#f2f9fd", "#1f3850")]]); x.fillRect(0, 92, W, 150); pente(214, 9, 5.2, 0.6, g("#cbe3cf", "#1e3c3f")); pente(228, 6, 7.1, 2.4, g("#b7d8b0", "#214639"));
      x.fillStyle = D.lin(x, 0, 236, 0, sol, [[0, g("#dcefc6", "#274a35")], [1, g("#b3d892", "#1e3d2a")]]); x.beginPath(); x.moveTo(0, 240); x.quadraticCurveTo(W / 2, 228, W, 242); x.lineTo(W, sol); x.lineTo(0, sol); x.closePath(); x.fill();
      for (i = 0; i < 60; i++){ var a = W * ((i * 0.754878 + 0.2) % 1), b = 250 + 186 * ((i * 0.56984 + 0.1) % 1), h = 4 + 5 * (b - 250) / 186; x.strokeStyle = g("rgba(96,146,66,.5)", "rgba(112,160,96,.35)"); x.lineWidth = 1.4; x.lineCap = "round"; x.beginPath(); for (j = -1; j < 2; j++){ x.moveTo(a + j * 1.5, b); x.lineTo(a + j * 3.6, b - h); } x.stroke(); }
      x.fillStyle = D.lin(x, 0, sol, 0, 592, [[0, g("#a87c50", "#4d3a2a")], [0.3, g("#c09a6c", "#43321f")], [1, g("#a98257", "#33261a")]]); x.fillRect(0, sol - 2, W, 592 - sol + 2); for (i = 0; i < 34; i++){ x.fillStyle = i % 3 ? g("rgba(96,64,36,.24)", "rgba(0,0,0,.28)") : g("rgba(255,240,214,.34)", "rgba(210,180,140,.14)"); x.beginPath(); x.ellipse(W * ((i * 0.754878 + 0.4) % 1), sol + 16 + 120 * ((i * 0.56984 + 0.3) % 1), 2 + i % 4, 1.5 + i % 3, i, 0, 6.2832); x.fill(); }
      /* racines de l'herbe, filaments des champignons */ x.strokeStyle = g("#f1e3c6", "#b9a888"); [[-10, 46], [-4, 34], [3, 50], [9, 36], [-15, 26], [15, 27]].forEach(function(z){ x.lineWidth = 1.7; x.beginPath(); x.moveTo(0.42 * W + z[0] * 0.5, sol); x.quadraticCurveTo(0.42 * W + z[0] * 0.6, sol + z[1] * 0.6, 0.42 * W + z[0] * 1.6, sol + z[1]); x.stroke(); });
      x.strokeStyle = g("rgba(255,250,238,.85)", "rgba(222,212,190,.55)"); x.lineWidth = 1.1; for (i = 0; i < 13; i++){ var u = -1 + i / 6, xx = 0.645 * W + u * 8; x.beginPath(); x.moveTo(xx, sol); x.bezierCurveTo(xx + u * 12, sol + 14, xx + u * 30, sol + 16 + 10 * (i % 3), xx + u * 48 * q, sol + 24 + 11 * ((i * 7) % 4)); x.stroke(); } }
    function etiq(ctx, n, x, y){ var s = W < 420 ? 13.5 : 14.5, w = D.tagW(ctx, n.nom, s); x = D.clamp(x, w / 2 + 12, W - w / 2 - 12); D.tag(ctx, n.nom, x, y, {s:s, c:n.col}); }
    function render(){ var ctx = c.ctx, on = demo.on, t = demo.t, ti = D.titre(t, TI), dk = D.dk(ctx), i; W = V.begin(); q = W < 420 ? 0.82 : 1.06;
      /* lecture des flèches */
      var bon = 0, rev = [], mal = [], adj = {}, L = 0, ch = 0; A.forEach(function(e){ var s = sorte(e), a = e[0] + ">" + e[1]; if (s === "rev") rev.push(e); if (s === "bad") mal.push(e); if (REQ.indexOf(a) >= 0) bon++; if (s === "ok" && e[0] !== "decomp" && e[1] !== "decomp") (adj[e[0]] = adj[e[0]] || []).push(e[1]); });
      function prof(id){ var m = 1; (adj[id] || []).forEach(function(z){ m = Math.max(m, 1 + prof(z)); }); return m; } function voies(id){ return adj[id] ? adj[id].reduce(function(a, z){ return a + voies(z); }, 0) : 1; } N.forEach(function(n){ if (adj[n.id]) L = Math.max(L, prof(n.id)); }); ch = adj.herbe ? voies("herbe") : 0;
      var df = dernier && A.some(function(e){ return e[0] === dernier[0] && e[1] === dernier[1]; }) ? sorte(dernier) : "", nf = bon + " flèche" + (bon > 1 ? "s" : "") + " juste" + (bon > 1 ? "s" : "") + " sur " + REQ.length;
      if (on) D.head(ctx, W, ti[1], ti[2] || "", null, D.u(t, ti[0], ti[0] + 0.3));
      else if (df === "rev") D.head(ctx, W, [["Sens inversé : "], ["retourne la flèche", D.RED]], ["la matière va de l'être mangé vers le mangeur", "elle va vers le mangeur"]);
      else if (df === "bad") D.head(ctx, W, [["Pas de repas ici", D.OTX]], [ID[dernier[0]].nom + " et " + ID[dernier[1]].nom + " ne se mangent pas dans cette prairie", ID[dernier[0]].nom + " et " + ID[dernier[1]].nom + " ne se mangent pas"]);
      else if (bon === REQ.length) D.head(ctx, W, [["Réseau complet : "], [ch + " chaînes", VE]], ["la plus longue a " + L + " maillons"]);
      else if (!A.length) D.head(ctx, W, "Relie chaque être à son mangeur", ["glisse de l'être mangé vers celui qui le mange", "glisse du mangé vers le mangeur"]);
      else D.head(ctx, W, [[nf, VE]], [L ? "plus longue chaîne : " + L + " maillons" : "glisse de l'être mangé vers son mangeur"]);
      /* scène */
      D.card(ctx, 10, 92, W - 20, 498); D.raw(ctx, function(){ ctx.save(); D.rr(ctx, 10, 92, W - 20, 498, 12); ctx.clip(); D.Q.calque(mem, ctx, W, H, "pre", function(x){ decor(x, W, dk); }, {a:0, e:0});
        for (i = 0; i < Math.ceil(W / 22); i++) FA(ctx, "herbe", 10 + i * 22, 437, 25 + i * 7 % 9, {t:T0, k:i, al:dk ? 0.72 : 0.9}); N.forEach(function(n){ if (n.id === "buse" || n.id === "decomp" || n.id === "herbe") return; var z = pos(n); ctx.fillStyle = dk ? "rgba(0,0,0,.34)" : "rgba(56,86,40,.24)"; ctx.beginPath(); ctx.ellipse(z[0], z[1] + n.ry * q * (n.id === "couleuvre" ? 0.75 : 0.88), n.rx * q * 0.86, 4.6, 0, 0, 6.2832); ctx.fill(); }); ctx.restore(); });
      /* bêtes : petit bond quand la matière arrive */ ctx.save(); D.rr(ctx, 10, 92, W - 20, 498, 12); ctx.clip();
      N.forEach(function(n){ var z = pos(n), b = T0 - n.saut, s = b > 0 && b < 0.5 ? Math.sin(b / 0.5 * Math.PI) : 0, e = n.s * q * (1 + 0.09 * s), x = z[0], y = z[1] - (n.id === "herbe" || n.id === "decomp" ? 0 : 7 * s), sl = sel === n.id || drag && drag.de === n.id || drag && drag.b && sous(drag) === n;
        if (sl){ ctx.save(); ctx.strokeStyle = D.VI; ctx.lineWidth = 2.6; ctx.fillStyle = D.rgba(D.VI, 0.10); ctx.beginPath(); ctx.ellipse(z[0], z[1], n.rx * q + 5, n.ry * q + 5, 0, 0, 6.2832); ctx.fill(); ctx.stroke(); ctx.restore(); }
        if (n.id === "decomp"){ FA(ctx, "champi", 0.645 * W, 449, 66 * q, {}); FA(ctx, "ver", x - 12 * q, y + 4, 58 * q, {t:T0}); FA(ctx, "ver", x + 26 * q, y - 9, 40 * q, {t:T0 * 0.8 + 3, f:-1}); return; }
        if (n.id === "buse"){ x += 5 * Math.sin(T0 * 0.5); y += 3 * Math.sin(T0 * 0.83); FA(ctx, "buse", x, y, e, {t:T0, rot:0.06 * Math.sin(T0 * 0.5)}); return; } if (n.id === "herbe"){ FA(ctx, "herbe", x - 15 * q, y + 6, e * 0.8, {t:T0, k:2}); FA(ctx, "herbe", x + 15 * q, y + 7, e * 0.76, {t:T0, k:5}); }
        FA(ctx, n.id === "sauterelle" ? "criquet" : n.id, x, y, e, {t:T0, f:n.f}); }); ctx.restore();
      /* flèches */
      if (on && t < 3.7){ var B0 = arc(ID.herbe, ID.sauterelle, ARC["herbe>sauterelle"]), m0 = pt(B0, 0.5), P0 = [], al = 1 - D.u(t, 3.4, 3.7); for (i = 0; i <= 14; i++) P0.push(pt(B0, i / 14)); ctx.save(); ctx.globalAlpha *= al; D.line(ctx, P0, dk ? "rgba(14,24,42,.85)" : "rgba(255,255,255,.92)", 9); D.line(ctx, P0, VE, 4, [7, 6]); D.tag(ctx, "?", m0[0], m0[1], {s:19, c:VE}); ctx.restore(); }
      A.forEach(function(e){ var s = sorte(e), de = e[0] === "decomp" || e[1] === "decomp", col = s === "rev" ? D.RED : s === "bad" ? D.ORANGE : de ? BR : VE, g = on ? e[2] : D.ease(D.clamp((T0 - e[2]) / 0.5, 0, 1)), w = ARC[e[0] + ">" + e[1]], B; if (w == null) w = ARC[e[1] + ">" + e[0]] != null ? -ARC[e[1] + ">" + e[0]] : 0.18; B = arc(ID[e[0]], ID[e[1]], w); fleche(ctx, B, g, col, W < 420 ? 4 : 4.8, null, s === "ok"); if (g > 0.9 && s !== "ok"){ var z = pt(B, 0.5); D.tag(ctx, s === "rev" ? "à retourner" : "pas de repas", z[0], z[1] - 20, {s:13, c:s === "rev" ? D.RED : D.OTX}); } });
      if (drag && drag.b){ var a = pos(ID[drag.de]); D.line(ctx, [a, [drag.x, drag.y]], D.VI, 3, [7, 6]); D.arrow(ctx, a[0] + (drag.x - a[0]) * 0.9, a[1] + (drag.y - a[1]) * 0.9, drag.x, drag.y, D.VI, 3, 13); }
      /* noms, puis légende des trois rôles */
      N.forEach(function(n){ var z = pos(n); etiq(ctx, n, z[0] + (n.dx || 0) * q + (n.tx ? (n.rx * q + 34) : 0), z[1] + (n.ty > 0 ? n.ty * (W < 420 ? 0.92 : 1.04) : n.ty * (W < 420 ? 0.86 : 1.05))); });
      var LG = [["producteur", VE], ["consommateurs", BE], ["décomposeurs", BR]], sl2 = W < 420 ? 12.4 : 13.5, ec = W < 420 ? 7 : 17, lw = LG.reduce(function(a, l){ return a + D.tw(ctx, l[0], sl2, 800) + 13; }, 0) + 2 * ec, xl = (W - lw) / 2; D.raw(ctx, function(){ ctx.save(); D.rr(ctx, 10, 92, W - 20, 498, 12); ctx.clip(); ctx.fillStyle = dk ? D.N.card : "#ffffff"; ctx.fillRect(10, 560, W - 20, 31); ctx.restore(); }); LG.forEach(function(l){ D.disc(ctx, xl + 4.5, 574.5, 4.5, l[1]); xl += 13 + D.T(ctx, l[0], xl + 13, 575, {s:sl2, w:800, c:l[1], a:"left"}) + ec; }); V.end();
      /* cases et note */
      ro.set(0, String(A.length)); ro.set(1, bon + " / " + REQ.length); ro.set(2, String(rev.length)); ro.set(3, L ? L + " maillons" : "—");
      if (rev.length) nt("Flèche <b>" + ID[rev[0][0]].nom + " → " + ID[rev[0][1]].nom + "</b> : sens inversé. La matière va de l'être mangé vers le mangeur.", "bad");
      else if (mal.length) nt("<b>" + ID[mal[0][0]].nom + " → " + ID[mal[0][1]].nom + "</b> : ces deux espèces n'ont pas de relation alimentaire dans ce milieu.", "warn");
      else if (on && t < 3.4) nt("Réseau simplifié : 5 animaux, une plante et les décomposeurs du sol. Glisse d'un être vivant à un autre pour poser une flèche.");
      else if (on) nt("Une flèche veut dire « est mangé par » : elle suit la matière. Réseau simplifié.");
      else if (bon === REQ.length) nt("Les " + REQ.length + " flèches essentielles sont posées dans le bon sens : " + ch + " chaînes partent de l'herbe, la plus longue a " + L + " maillons. Relie aussi les décomposeurs pour fermer la boucle.", "ok");
      else nt("Glisse d'un <b>être mangé</b> vers <b>celui qui le mange</b> (ou touche les deux l'un après l'autre). Il manque encore " + (REQ.length - bon) + " flèche" + (REQ.length - bon > 1 ? "s" : "") + " essentielle" + (REQ.length - bon > 1 ? "s" : "") + "."); }
    k.draw(render);
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 b3-c01-reseau> */

/* ===== 2 · Retire une espèce ===== */
/* <v8 b3-c01-retire-espece> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : un pré en miniature que l'on tourne ; chaque espèce y est aussi nombreuse que le modèle le dit, et les cinq courbes se tracent dessous */
var Q = D.Q, H = 620, NM = ["herbe", "sauterelles", "souris", "grenouilles", "buses"], COL = ["#2c8a3a", "#c77700", "#8a5a3a", "#0e7f8c", "#6236c4"], BASE = [62, 8, 6, 5, 3];
SFA.sim({
  id:"b3-c01-retire-espece", ch:"c01", tag:"Modèle chiffré",
  titre:"Retire une espèce : que deviennent les autres ?",
  resume:"Un pré en miniature : au bout de 10 ans, retire une espèce et regarde les quatre autres se multiplier ou disparaître.",
  but:"Choisis une espèce (ou touche-la dans le pré) et la part qui disparaît : le film saute à l'année 10, puis les années défilent. Le nombre d'animaux dessinés et la hauteur de l'herbe suivent les effectifs, en % de l'équilibre. Glisse la maquette pour la tourner, glisse sur le graphe pour changer d'année.",
  aRetenir:"Dans un réseau, tout est relié. Sans producteurs, tout s'effondre. Sans le prédateur de tête, ses proies augmentent d'abord, puis épuisent leurs ressources. Une perte partielle est souvent encaissée : les populations reviennent vers l'équilibre.",
  piege:"« Supprimer le prédateur, c'est bon pour les proies » est faux à long terme. Les effets sont indirects et décalés dans le temps. (Modèle simplifié à 5 espèces, valeurs d'exemple.)",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 26, T0 = 0, G = {}, mem = {}, drag = null, orb = Q.orbite(c), HIT = [], O = [], key = "", film = false, part = 0, tap = null, focus = -1;
    var which = k.seg("Espèce touchée", [[-1, "Aucune"], [0, "Herbe"], [1, "Sauterelles"], [2, "Souris"], [3, "Grenouilles"], [4, "Buses"]], -1, lance), frac = k.slider("Part qui disparaît", 10, 100, 10, 100, "%", lance), yr = k.slider("Année affichée", 0, 60, 1, 8, "ans", function(){ stop(); part = yr.value > 10 ? 1 : 0; });
    var bF = k.button("Lancer le film (60 ans)", function(){ if (!demo.on && film){ film = false; return; } stop(); if (yr.value >= 60){ yr.set(6); part = 0; } film = true; }, true);
    var demo = D.demo(k, function(){ frac.set(100); film = false; orb.remet(); drive(0); }), ro = k.readouts(["Herbe", "Sauterelles", "Souris", "Grenouilles", "Buses"]), nt = D.note(k), an = 8;      /* an : année affichée, avec décimales */
    function stop(){ if (demo.on){ demo.stop(); an = Math.round(an); yr.set(an); } film = false; focus = -1; an = yr.value; }
    function lance(){ stop(); an = 7; yr.set(7); part = 0; film = which.value >= 0; }
    function drive(t){ which.set(4); frac.set(100); part = D.ease(D.u(t, 4.2, 5.6)); an = t < 4 ? D.lerp(6, 10, t / 4) : t < 9 ? D.lerp(10, 20, D.ease(D.u(t, 5.8, 9))) : D.lerp(20, 30, D.ease(D.u(t, 12.4, 15.4))); yr.set(Math.round(an)); focus = t < 3.4 ? -1 : t < 5.8 ? 4 : t < 9 ? -1 : t < 12.4 ? 2 : t < 15.4 ? -1 : 1; }
    var TI = [[0, "Sans la buse, qui y perd ?"],
      [3.4, [["On retire "], ["les buses", COL[4]]]],
      [5.8, "Dix ans passent"],
      [9, [["Les souris : "], ["1,7 fois plus", COL[2]]], ["plus personne ne les chasse"]],
      [12.4, "Encore dix ans"],
      [15.4, [["Les sauterelles : "], ["4 fois moins", COL[1]]], ["20 ans avec plus de grenouilles et moins d'herbe", "plus de grenouilles et moins d'herbe"]],
      [19.4, [["La perdante : "], ["la sauterelle", COL[1]]], ["sans la manger, la buse la protégeait des autres", "la buse la protégeait des autres"]]];
    /* ---- modèle : herbe logistique, deux herbivores, grenouille, buse ; Runge-Kutta d'ordre 4, pas 0,05 an ; part retirée à l'année 10 ---- */
    var Kg = 10, r = 1, cS = .1, cM = .15, cF = .15, cB1 = .3, cB2 = .2, e = .6, eB = .5, dS = .09, dM = .24, dF = .03, dB = .35, sS = .03, sM = .03, sF = .05, sB = .1, X0 = [5, 2, 2, 1, .5];
    function der(x){ var g = x[0], a = x[1], m = x[2], f = x[3], b = x[4]; return [g * (r * (1 - g / Kg) - cS * a - cM * m), a * (e * cS * g - cF * f - dS - sS * a), m * (e * cM * g - cB1 * b - dM - sM * m), f * (e * cF * a - cB2 * b - dF - sF * f), b * (eB * (cB1 * m + cB2 * f) - dB - sB * b)]; }
    function calc(){ var q = which.value + "|" + frac.value; if (q === key) return; key = q; var x = X0.slice(), h = .05, n; function add(x, d, h){ return x.map(function(v, i){ return v + d[i] * h; }); } if (which.value >= 0) x[which.value] *= 1 - frac.value / 100; O = [x.map(function(v, i){ return 100 * v / X0[i]; })];
      for (n = 1; n <= 1000; n++){ var a = der(x), b = der(add(x, a, h / 2)), d = der(add(x, b, h / 2)), f = der(add(x, d, h)); x = x.map(function(v, i){ return Math.max(0, v + h * (a[i] + 2 * b[i] + 2 * d[i] + f[i]) / 6); }); if (n % 4 === 0) O.push(x.map(function(v, i){ return 100 * v / X0[i]; })); } }
    /* effectif de l'espèce i à l'année y, en % ; à l'année 10 pile, la part retirée s'en va peu à peu */
    function val(i, y){ if (y < 10) return 100; if (y <= 10) return i === which.value ? 100 - frac.value * part : 100; var u = Math.min((y - 10) * 5, 249.999), j = Math.floor(u); return D.lerp(O[j][i], O[j + 1][i], u - j); }
    /* ---- gestes : tourner, toucher une espèce, parcourir les années ---- */
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, h = A && p.x > A.L - 14 && p.x < A.R + 16 && p.y > A.T - 16 && p.y < A.B + 18;
      if (type === "down" && p.y < G.y0 - 6) tap = [p.x, p.y]; if (type === "up" && tap){ if (Math.hypot(p.x - tap[0], p.y - tap[1]) < 6){ var m = 22, b = -1; HIT.forEach(function(z){ var d = Math.hypot(z[0] - p.x, z[1] - p.y); if (d < m){ m = d; b = z[2]; } }); if (b >= 0){ which.set(b); lance(); } } tap = null; }
      if (orb.geste(type, p, p.y > G.y0 - 6)) return; if (type === "move"){ c.cv.style.cursor = h ? "ew-resize" : p.y < G.y0 - 6 ? "grab" : "default"; return; }
      if (type === "down" && h){ stop(); drag = true; } if (drag && (type === "down" || type === "drag")){ an = D.clamp(Math.round(A.ix(p.x)), 0, 60); yr.set(an); part = an > 10 ? 1 : 0; } if (type === "up") drag = null; });
    /* ---- décor ---- */
    var A1 = 1.12, B1 = 0.92, ARB = [[-0.96, -0.74, 0.50], [-0.50, -0.80, 0.40], [0.94, -0.76, 0.42], [-1.00, 0.10, 0.38]], MA = [-0.52, 0.48, 0.27], OB = ARB.map(function(a){ return [a[0], a[1], 0.10]; }), CEN = [[], [], [], []];
    (function(){ var s = [[0, 0, 0], [0.31, 0.72, 1], [0.64, 0.17, 1], [0.12, 0.43, 0]], j, i; for (j = 1; j < 4; j++) for (i = 0; CEN[j].length < 40 && i < 3000; i++){ var a = -1.0 + 2.0 * ((i * 0.754878 + s[j][0]) % 1), b = -0.80 + 1.62 * ((i * 0.569840 + s[j][1]) % 1); if (OB.some(function(o){ return Math.hypot(a - o[0], b - o[1]) < o[2] + 0.07; }) || Math.hypot(a - MA[0], b - MA[1]) < MA[2] + 0.06) continue; if (j === 3 && CEN[3].length < 8 && Math.hypot(a - MA[0], b - MA[1]) > MA[2] + 0.42) continue; CEN[j].push([a, b]); } })();
    var HER = []; (function(){ for (var i = 0; HER.length < 125; i++){ var a = -1.06 + 2.12 * ((i * 0.754878 + 0.11) % 1), b = -0.86 + 1.72 * ((i * 0.56984 + 0.73) % 1); if (Math.hypot(a - MA[0], b - MA[1]) > MA[2] + 0.05 && Math.hypot(a + 0.5, b + 0.8) > 0.1) HER.push([a, b, 0.8 + 0.4 * ((i * 0.618) % 1)]); } })();
    function decor(x, W, sec){ var n = W.n; W.socle(x, -A1, A1, -B1, B1, {sol:"herbe", ep:0.14, pas:0.184}); if (sec > 0.01) W.poly(x, [[-A1, -B1, 0], [A1, -B1, 0], [A1, B1, 0], [-A1, B1, 0]], n ? "#5b4a2c" : "#d9c08a", 0.86 * sec);
      W.disque(x, MA[0], MA[1], 0, MA[2] + 0.03, n ? "#40553a" : "#d9c79a"); W.disque(x, MA[0], MA[1], 0, MA[2], n ? "#1f4a6b" : "#6fbfe6"); W.disque(x, MA[0] - 0.04, MA[1] - 0.05, 0, MA[2] * 0.6, n ? "#2a5f86" : "#a5daf2", 0.8); }
    /* ---- êtres vivants ---- */
    function bete(a, b, h, s, z){ var ca = Math.cos(h), sa = Math.sin(h); return function(d, l, e){ return [a + (d * ca - l * sa) * s, b + (d * sa + l * ca) * s, e * s + (z || 0)]; }; }
    function rond(x, W, p, r, col){ var q = W.I(p[0], p[1], p[2]); D.disc(x, q[0], q[1], r * W.S, col); }
    function pied(x, W, a, b, r, i, s){ var vif = focus === i ? 1 + 0.22 * Math.sin(T0 * 5) : 0.92; W.disque(x, a, b, 0, r * vif * s, COL[i], focus === i ? 0.62 : 0.34); }
    function sens(W, h){ return [W.prof(Math.cos(h), Math.sin(h)) > 0, W.prof(-Math.sin(h), Math.cos(h)) > 0 ? 1 : -1]; }
    function touffe(x, W, a, b, h, i){ var p = W.I(a, b, 0), y = h * W.vz, n = W.n, C = n ? ["#4f8a45", "#3f7539", "#62a153"] : ["#4f9a3a", "#3c8530", "#74b94e"], j, w = Math.sin(T0 * 1.3 + i) * 0.05 * y; x.lineCap = "round"; for (j = 0; j < 5; j++){ var u = [-1, 1, -0.5, 0.5, 0][j]; x.strokeStyle = C[(j + i) % 3]; x.lineWidth = Math.max(1.3, 0.016 * W.S); x.beginPath(); x.moveTo(p[0] + u * 0.022 * W.S, p[1]); x.quadraticCurveTo(p[0] + u * 0.03 * W.S, p[1] - y * 0.6, p[0] + u * 0.062 * W.S + w, p[1] - y * (1 - 0.3 * Math.abs(u))); x.stroke(); } }
    function sauterelle(x, W, a, b, h, s, z){ var g = bete(a, b, h, s, z), v = sens(W, h), sd = v[1], c1 = W.n ? "#a7ba3f" : "#b9cf3e", c2 = W.n ? "#6d8430" : "#7f9a2b"; pied(x, W, a, b, 0.088, 1, s);
      function patte(q){ W.tige(x, g(0.005, 0.02 * q, 0.055), g(-0.050, 0.032 * q, 0.135), 0.024 * s, c2); W.tige(x, g(-0.050, 0.032 * q, 0.135), g(-0.088, 0.034 * q, 0.005), 0.013 * s, c2); W.tige(x, g(0.045, 0.02 * q, 0.045), g(0.062, 0.04 * q, 0.004), 0.011 * s, c2); }
      patte(-sd); W.tige(x, g(-0.085, 0, 0.058), g(0.035, 0, 0.062), 0.046 * s, c1); W.tige(x, g(0.050, 0, 0.070), g(0.064, 0, 0.066), 0.052 * s, c1); W.tige(x, g(0.070, 0.008, 0.085), g(0.135, 0.030, 0.128), 0.007 * s, c2); W.tige(x, g(0.070, -0.008, 0.085), g(0.140, -0.020, 0.122), 0.007 * s, c2); rond(x, W, g(0.068, 0.022 * sd, 0.078), 0.0095 * s, "#2a1c10"); patte(sd); }
    function souris(x, W, a, b, h, s, z){ var g = bete(a, b, h, s, z), v = sens(W, h), sd = v[1], c1 = W.n ? "#9a7048" : "#b08357", c2 = W.n ? "#c9a589" : "#e3b9a0", m = Math.sin(T0 * 3 + a * 9) * 0.02; pied(x, W, a, b, 0.092, 2, s);
      function queue(){ W.tige(x, g(-0.082, 0, 0.030), g(-0.130, 0.02 + m, 0.014), 0.014 * s, c2); W.tige(x, g(-0.130, 0.02 + m, 0.014), g(-0.190, -0.01 - m, 0.020), 0.010 * s, c2); } function corps(){ W.tige(x, g(-0.040, 0, 0.050), g(0.020, 0, 0.050), 0.096 * s, c1); } function tete(){ W.tige(x, g(0.050, 0, 0.054), g(0.072, 0, 0.050), 0.068 * s, c1); W.tige(x, g(0.084, 0, 0.046), g(0.102, 0, 0.042), 0.030 * s, c1); [-sd, sd].forEach(function(q){ rond(x, W, g(0.046, 0.034 * q, 0.100), 0.024 * s, c1); rond(x, W, g(0.049, 0.035 * q, 0.100), 0.015 * s, c2); }); rond(x, W, g(0.116, 0, 0.042), 0.0085 * s, "#c9786a"); rond(x, W, g(0.082, 0.024 * sd, 0.066), 0.0088 * s, "#1c1512"); }
      if (v[0]){ queue(); corps(); tete(); } else { tete(); corps(); queue(); } }
    function grenouille(x, W, a, b, h, s, z){ var g = bete(a, b, h, s, z), v = sens(W, h), sd = v[1], c1 = W.n ? "#2f8a4f" : "#3aa35c", c2 = W.n ? "#246e3f" : "#2b8549"; pied(x, W, a, b, 0.092, 3, s);
      function cuisse(q){ W.tige(x, g(-0.055, 0.046 * q, 0.030), g(0.000, 0.064 * q, 0.022), 0.040 * s, c2); W.tige(x, g(-0.010, 0.072 * q, 0.008), g(-0.066, 0.076 * q, 0.006), 0.016 * s, c2); } function avant(q){ W.tige(x, g(0.045, 0.034 * q, 0.045), g(0.064, 0.052 * q, 0.006), 0.018 * s, c2); }
      function yeux(){ [-sd, sd].forEach(function(q){ rond(x, W, g(0.050, 0.028 * q, 0.106), 0.020 * s, c1); rond(x, W, g(0.056, 0.031 * q, 0.109), 0.0125 * s, "#f3d36a"); rond(x, W, g(0.059, 0.032 * q, 0.110), 0.0072 * s, "#16202b"); }); }
      cuisse(-sd); avant(-sd); W.tige(x, g(-0.042, 0, 0.046), g(0.034, 0, 0.062), 0.094 * s, c1); if (v[0]) W.tige(x, g(0.060, -0.018, 0.048), g(0.060, 0.018, 0.048), 0.022 * s, "#d9ecb8"); yeux(); cuisse(sd); avant(sd); }
    function buse(x, W, a, b, z, h, s, i){ var g = bete(a, b, h, s, z), f = Math.sin(T0 * 2.1 + i * 2) * 0.030 + 0.022, c1 = W.n ? "#8a6340" : "#9c7048", c2 = W.n ? "#5d4028" : "#6b4a2e", c3 = "#e9d3ab"; [-1, 1].forEach(function(q){ W.poly(x, [g(0.060, 0.02 * q, 0), g(0.078, 0.13 * q, f), g(0.040, 0.27 * q, f * 2.1), g(-0.015, 0.285 * q, f * 2.2), g(-0.040, 0.15 * q, f), g(-0.048, 0.02 * q, 0)], q > 0 ? c1 : D.shade(c1, -0.12)); W.poly(x, [g(0.040, 0.27 * q, f * 2.1), g(-0.015, 0.285 * q, f * 2.2), g(-0.024, 0.225 * q, f * 1.7), g(0.046, 0.215 * q, f * 1.7)], c2); W.poly(x, [g(-0.020, 0.06 * q, 0.004), g(-0.012, 0.19 * q, f * 1.3), g(-0.034, 0.185 * q, f * 1.3), g(-0.044, 0.05 * q, 0.002)], c3); });
      W.poly(x, [g(-0.070, -0.012, 0), g(-0.070, 0.012, 0), g(-0.165, 0.055, 0), g(-0.165, -0.055, 0)], c1); W.poly(x, [g(-0.145, -0.046, 0.001), g(-0.145, 0.046, 0.001), g(-0.165, 0.055, 0), g(-0.165, -0.055, 0)], c2); W.tige(x, g(-0.070, 0, 0.004), g(0.060, 0, 0.004), 0.056 * s, c1); rond(x, W, g(0.088, 0, 0.012), 0.030 * s, c2); rond(x, W, g(0.117, 0, 0.008), 0.0105 * s, "#e8b93c"); }
    /* ---- le pré : chaque espèce garde ses distances ---- */
    function pre(ctx, W, P){ var L = [], A = [], i, j, n; HIT = []; ARB.forEach(function(a){ L.push([a[0], a[1], function(){ W.arbre(ctx, a[0], a[1], a[2], T0); }]); });
      n = BASE[0] * P[0] / 100; HER.forEach(function(z, i){ var s = D.ease(D.clamp(n - i, 0, 1)) * D.clamp(0.55 + 0.45 * P[0] / 100, 0.5, 1.25); if (s > 0.03) L.push([z[0], z[1], function(){ touffe(ctx, W, z[0], z[1], 0.135 * z[2] * s, i); }]); });
      function troupe(t){ var R = []; for (j = 1; j < 4; j++){ n = BASE[j] * P[j] / 100; for (i = 0; i < n; i++){ var q = CEN[j][i % 40], f = i * 2.399 + j * 1.7, v = [0, 0.055, 0.085, 0.05][j]; R.push([q[0] + v * Math.sin(t * 0.42 + f) + v * 0.5 * Math.sin(t * 0.97 + f * 1.7), q[1] + v * Math.cos(t * 0.37 + f * 1.3) + v * 0.5 * Math.cos(t * 0.88 + f), j, i, D.ease(Math.min(1, n - i))]); } }
        for (var z = 0; z < 2; z++) for (i = 1; i < R.length; i++) for (j = 0; j < i; j++){ var dx = R[i][0] - R[j][0], dy = R[i][1] - R[j][1], d = Math.hypot(dx, dy) || 1e-3, m = 0.215; if (d < m){ var w = (m - d) * 0.48 / d * R[i][4] * R[j][4]; R[i][0] += dx * w; R[i][1] += dy * w; R[j][0] -= dx * w; R[j][1] -= dy * w; } }
        R.forEach(function(p){ OB.concat([MA]).forEach(function(o){ var dx = p[0] - o[0], dy = p[1] - o[1], d = Math.hypot(dx, dy) || 1e-3, r = o[2] + 0.07; if (d < r){ p[0] = o[0] + dx / d * r; p[1] = o[1] + dy / d * r; } }); p[0] = D.clamp(p[0], -A1 + 0.11, A1 - 0.11); p[1] = D.clamp(p[1], -B1 + 0.11, B1 - 0.11); }); return R; }
      var R1 = troupe(T0), R2 = troupe(T0 + 0.15); R1.forEach(function(p, i){ var q = R2[i] || p, h = Math.atan2(q[1] - p[1], q[0] - p[0]), s = p[4], saut = p[2] === 2 ? 0 : Math.pow(Math.max(0, Math.sin(T0 * (p[2] === 1 ? 1.5 : 1.1) + p[3] * 2.3 + p[2])), 14) * (p[2] === 1 ? 0.13 : 0.08); if (s < 0.03) return; var F = [0, sauterelle, souris, grenouille][p[2]]; L.push([p[0], p[1], function(){ F(ctx, W, p[0], p[1], h, [0, 1.30, 1.28, 1.24][p[2]] * s * (G.mob ? 1.12 : 1), saut); }]); var e = W.I(p[0], p[1], 0.05); HIT.push([e[0], e[1], p[2]]); });
      /* buses : ombre au sol d'abord, puis le vol au-dessus de tout */
      var BU = []; n = BASE[4] * P[4] / 100; var va = which.value === 4 && an <= 10 ? part : 0; for (i = 0; i < Math.max(n, va > 0 && va < 1 ? BASE[4] : 0); i++){ var s = va > 0 ? (i < BASE[4] * (1 - frac.value / 100) ? 1 : 1 - D.ease(D.u(va, 0.35, 1))) : D.ease(Math.min(1, n - i)), ph = T0 * 0.42 + i * 2.094, rr = 0.46 + 0.16 * (i % 3) + 0.5 * va; if (s > 0.02) BU.push([0.10 + rr * Math.cos(ph), -0.02 + rr * 0.78 * Math.sin(ph), 0.50 + 0.07 * (i % 3) + 0.3 * va, Math.atan2(0.78 * Math.cos(ph), -Math.sin(ph)), s, i]); }
      BU.forEach(function(z){ ctx.save(); ctx.globalAlpha *= z[4]; if (focus === 4) W.disque(ctx, z[0], z[1], 0, 0.15 * (1 + 0.15 * Math.sin(T0 * 5)), COL[4], 0.35); W.disque(ctx, z[0], z[1], 0, 0.105, W.n ? "#000814" : "#274018", 0.24); ctx.restore(); });
      W.trie(ctx, L); BU.forEach(function(z){ ctx.save(); ctx.globalAlpha *= z[4]; buse(ctx, W, z[0], z[1], z[2], z[3], 1.12, z[5]); ctx.restore(); var e2 = W.I(z[0], z[1], z[2]); HIT.push([e2[0], e2[1], 4]); }); }
    /* ---- dessin ---- */
    function maj(z){ return z.charAt(0).toUpperCase() + z.slice(1); } function pct(v){ return v < 0.5 ? "0\u00a0%" : D.fx(v, 0) + "\u00a0%"; }
    function render(){ calc(); var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, dk = D.dk(ctx), ti = D.titre(t, TI), yc = G.y0 = (G.mob = mob) ? 358 : 404, w = which.value, P = NM.map(function(z, i){ return val(i, an); }), i, haut = -1, bas = -1, chute = 0, calme = true; Q.fond(ctx, c.W, c.H);
      for (i = 0; i < 5; i++){ if (i === w) continue; if (haut < 0 || P[i] > P[haut]) haut = i; if (bas < 0 || P[i] < P[bas]) bas = i; if (P[i] < 20) chute++; if (Math.abs(P[i] - 100) > 12) calme = false; }
      var dep = w < 0 ? "" : frac.value === 100 ? "sans " + NM[w] : "après la perte de " + frac.value + " % des " + NM[w], ag = Math.round(an); if (w === 0 && frac.value < 100) dep = "après la perte de " + frac.value + " % de l'herbe";
      if (on) Q.head(ctx, W, ti[1], ti[2], D.u(t, ti[0], ti[0] + 0.3));
      else if (w < 0) Q.head(ctx, W, [["Rien ne bouge : "], ["équilibre", "#0f7a5c"]], ["touche une espèce du pré pour la retirer"]);
      else if (an <= 10) Q.head(ctx, W, part > 0 ? [["On retire "], [frac.value === 100 ? (w ? "les " : "l'") + NM[w] : frac.value + " % " + (w ? "des " : "de l'") + NM[w], COL[w]]] : [["Année " + ag + " : "], ["équilibre", "#0f7a5c"]], part > 0 ? null : ["le changement arrive à l'année 10"]);
      else if (chute >= 3) Q.head(ctx, W, [["Année " + ag + " : "], ["tout s'effondre", "#c8372d"]], [dep + ", plus rien à manger"]);
      else if (calme && Math.abs(P[w] - 100) < 15) Q.head(ctx, W, [["Année " + ag + " : "], ["le choc est encaissé", "#0f7a5c"]], [dep + ", retour vers l'équilibre", "retour vers l'équilibre"]);
      else Q.head(ctx, W, P[haut] > 112 && P[bas] < 88 ? [[maj(NM[haut]) + " " + pct(P[haut]), COL[haut]], [", "], [NM[bas] + " " + pct(P[bas]), COL[bas]]] : P[haut] - 100 > 100 - P[bas] ? [[maj(NM[haut]) + " : "], [pct(P[haut]), COL[haut]]] : [[maj(NM[bas]) + " : "], [pct(P[bas]), COL[bas]]], ["année " + ag + ", " + dep + " (100 % = l'équilibre)", "année " + ag + ", " + dep]);
      /* la maquette, aussi grande que possible */
      var kS = 1.2247449, h0 = 80, h1 = yc - 12, SS = Math.min((W - 24) / (kS * 2 * Math.hypot(A1, B1) * 0.99), (h1 - h0) / 2.62), cy = h1 - (1.02 + 0.16) * SS, COIN = []; [-1, 1].forEach(function(u){ [-1, 1].forEach(function(v){ COIN.push([u * A1, v * B1, -0.2], [u * A1, v * B1, 0.42]); }); }); if (mob) cy = (h0 + h1) / 2 + 0.16 * SS; var M3 = Q.cadre(SS, W / 2 - (A1 - B1) * 0.5 * SS * 0, cy, dk, orb, COIN, W, h0, h1);
      var sec = D.clamp(1 - P[0] / 100, 0, 1); Q.scene(ctx, function(){ Q.calque(mem, ctx, W, H, "pre" + Math.round(sec * 20), function(z){ decor(z, M3, Math.round(sec * 20) / 20); }); pre(ctx, M3, P); });
      Q.tag(ctx, mob ? 56 : 66, mob ? 102 : 106, [["année " + ag, null, mob ? 15 : 17]]); if (!SFA.studio) orb.conseil(ctx, 92, yc - 18, T0);
      /* ---- carte du bas : effectifs du moment, puis les courbes ---- */
      var bx = 14, bw = W - 28, xm = on ? 34 : 60, top = 0, yy, xx, s = mob ? 13.5 : 14.5; Q.carte(ctx, bx, yc, bw, H - yc - 14); O.forEach(function(o, j){ if (10 + j / 5 <= xm) o.forEach(function(v){ top = Math.max(top, v); }); }); top = top <= 145 ? 150 : Math.ceil(top / 50 + 0.1) * 50;
      var deux = W < 520, RG = deux ? [[0, 1, 2], [3, 4]] : [[0, 1, 2, 3, 4]]; RG.forEach(function(L, j){ var g = deux ? (mob ? 14 : 22) : 15, ss = mob ? 14 : deux ? 15 : 13.6, lw = L.map(function(i){ return D.tw(ctx, NM[i] + " " + pct(P[i]), ss, 800); }), tt = lw.reduce(function(a, b){ return a + b; }, 0) + g * (L.length - 1); while (tt > bw - 24 && ss > 12.2){ ss -= 0.2; lw = L.map(function(i){ return D.tw(ctx, NM[i] + " " + pct(P[i]), ss, 800); }); g = Math.max(9, g - 0.4); tt = lw.reduce(function(a, b){ return a + b; }, 0) + g * (L.length - 1); } xx = W / 2 - tt / 2; yy = yc + 20 + j * 21; L.forEach(function(i, m){ if (focus === i){ ctx.save(); D.raw(ctx, function(){ D.rr(ctx, xx - 7, yy - 11, lw[m] + 14, 22, 8); ctx.fillStyle = D.rgba(COL[i], dk ? 0.34 : 0.15); ctx.fill(); }); ctx.restore(); } D.T(ctx, NM[i] + " " + pct(P[i]), xx, yy, {s:ss, w:800, c:COL[i], a:"left"}); xx += lw[m] + g; }); });
      var A = G.A = D.plot(ctx, {L:bx + 50, R:bx + bw - 18, T:yc + (deux ? 64 : 46), B:H - 48, x0:0, x1:xm, y0:0, y1:top, xt:(on ? [0, 10, 20, 30] : [0, 10, 20, 30, 40, 50, 60]).map(function(z){ return [z, String(z)]; }), yt:(top > 220 ? [0, 100, 200, 300].filter(function(z){ return z <= top; }) : top > 150 ? [0, 50, 100, 150, 200].filter(function(z){ return z <= top; }) : [0, 50, 100, 150]).map(function(z){ return [z, z + " %"]; })}); D.T(ctx, "années", A.R, A.B + 27, {s:13.5, w:700, c:D.MUT, a:"right"});
      D.line(ctx, [[A.X(10), A.T - 2], [A.X(10), A.B]], D.MUT, 1.3, [4, 4]); if (w >= 0) D.T(ctx, "retrait", A.X(10), A.B + 27, {s:13.5, w:700, c:D.MUT});
      function trace(i, y1, al, lw){ var R = [], j, f = A.Y(O[0][i]); ctx.save(); ctx.globalAlpha *= al; if (y1 > 10 || i === w && part > 0){ if (i === w) D.line(ctx, [[A.X(10), A.Y(100)], [A.X(10), y1 > 10 ? f : A.Y(val(i, 10))]], COL[i], lw * 0.8, [3, 3]); for (j = 0; j <= (y1 - 10) * 5; j++) R.push([A.X(10 + j / 5), A.Y(O[j][i])]); if (y1 > 10){ R.push([A.X(y1), A.Y(val(i, y1))]); D.line(ctx, R, COL[i], lw); } } ctx.restore(); }
      D.line(ctx, [[A.X(0), A.Y(100)], [A.X(Math.min(10, an)), A.Y(100)]], D.INK, 3); var ORD = [0, 1, 2, 3, 4].sort(function(a, b){ return (a === focus) - (b === focus); }); if (!on && w >= 0) ORD.forEach(function(i){ trace(i, 60, 0.28, 2); }); ORD.forEach(function(i){ trace(i, an, focus >= 0 && focus !== i && on ? 0.45 : 1, focus === i ? 4.2 : 3); });
      if (!on) D.line(ctx, [[A.X(an), A.T - 2], [A.X(an), A.B]], D.INK, 1.5); if (an <= 10) D.dot(ctx, A.X(an), A.Y(100), D.INK, 5); ORD.forEach(function(i){ if (an > 10 || i === w && part > 0) D.dot(ctx, A.X(an), A.Y(P[i]), COL[i], i === focus && i !== w ? 6.5 : 4.4); }); V.end();
      /* cases et note */
      P.forEach(function(v, i){ ro.set(i, pct(v)); }); bF.textContent = film ? "Pause" : an > 0 && an < 60 && !on ? "Lancer le film (jusqu'à 60 ans)" : "Lancer le film (60 ans)";
      var fin = NM.map(function(z, i){ return val(i, 60); }), perdu = NM.filter(function(z, i){ return i !== w && fin[i] < 15; });
      if (on) nt("Effectifs en % de l'équilibre de départ. Modèle simplifié à 5 espèces, valeurs d'exemple.");
      else if (w < 0) nt("Rien ne change : l'écosystème est à l'équilibre (les cinq effectifs restent à 100 %).", "ok");
      else if (an < 60) nt("Année " + ag + ". Le trait pâle montre la suite. Modèle simplifié à 5 espèces, valeurs d'exemple.");
      else if (perdu.length) nt("Effet en cascade après 50 ans : <b>" + perdu.join(", ") + "</b> disparaî" + (perdu.length > 1 || perdu[0] !== "herbe" ? "ssent" : "t") + " aussi, ou presque, alors qu'on n'y a pas touché.", "bad");
      else if (frac.value < 100 && Math.abs(fin[w] - 100) < 15) nt("L'écosystème a <b>encaissé</b> la perte : l'espèce touchée est revenue près de son équilibre.", "ok");
      else nt("Les autres espèces se réorganisent : certaines augmentent, d'autres diminuent. Compare les courbes à 100 %.", "warn"); }
    k.draw(render);
    k.loop(function(){ var dt = tick(); orb.pas(dt); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); }
      else if (film){ if (an < 10) an = Math.min(10, an + dt * 4); else if (part < 1 && which.value >= 0) part = Math.min(1, part + dt / 1.1); else an += dt * 4; if (an >= 60){ an = 60; film = false; } yr.set(Math.round(an)); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 b3-c01-retire-espece> */

/* ===== 3 · Régimes alimentaires ===== */
/* <v8 b3-c01-regimes> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : la matière de trois aliments se mélange à un niveau moyen ; le mangeur se tient un étage au-dessus */
var M = D.M, H = 600;
/* dessins au trait : repère de 100 unités, pieds en y = 0, regard à gauche. Chaque trait : [type, chemin, teinte] ; "c" corps rempli et cerclé, "d" détail au trait, "n" plein encre, "l" pattes du fond */
var TR = {
  vache:[["l", "M30 -30 L31 -16 L30 0 L25 0 L25 -16 L22 -28 Z M-8 -24 L-7 -14 L-7 0 L-12 0 L-13 -14 L-15 -24 Z"], ["d", "M41 -50 C46 -46 46 -36 45 -24 C44 -20 47 -18 46 -14"], ["c", "M-33 -56 C-29 -57 -26 -55 -23 -53 C-16 -51 -11 -54 -5 -54 C6 -52 16 -53 27 -54 C33 -55 39 -54 41 -49 C43 -42 41 -35 39 -29 C38 -24 38 -20 39 -15 L39 0 L33 0 L33 -14 C32 -21 28 -25 24 -27 C23 -20 15 -20 14 -25 C5 -23 -5 -23 -12 -25 L-14 -14 L-14 0 L-20 0 L-20 -15 C-21 -22 -24 -27 -26 -33 C-28 -37 -30 -39 -33 -41 C-37 -39 -41 -36 -45 -35 C-49 -35 -50 -39 -48 -42 C-44 -47 -40 -52 -37 -55 Z"],
    ["t", "M4 -53 C6 -44 14 -40 21 -43 C28 -45 26 -51 29 -54 C20 -53 12 -53 4 -53 Z M-20 -47 C-15 -50 -8 -48 -7 -42 C-8 -35 -16 -34 -20 -38 Z M33 -38 C36 -41 40 -40 41 -38 L39 -29 C36 -28 33 -32 33 -38 Z"], ["c", "M-32 -54 C-27 -58 -22 -57 -20 -54 C-24 -51 -28 -50 -32 -51 Z"], ["d", "M-36 -55 C-38 -58 -38 -61 -36 -63 M-33 -56 C-33 -60 -32 -62 -30 -63 M-47 -38 L-43 -38"], ["n", "M-40 -47 a1.3 1.3 0 1 0 2.6 0 a1.3 1.3 0 1 0 -2.6 0 Z M39 -3 L39 0 L33 0 L33 -3 Z M-14 -3 L-14 0 L-20 0 L-20 -3 Z"]],
  loup:[["l", "M26 -28 C30 -22 29 -18 27 -14 L25 0 L20 0 L21 -15 L17 -26 Z M-8 -24 L-7 0 L-12 0 L-14 -22 Z"], ["c", "M-49 -45 C-45 -48 -42 -50 -39 -52 L-38 -63 L-32 -55 L-29 -62 L-26 -52 C-21 -49 -16 -46 -10 -46 C0 -44 10 -43 20 -45 C28 -46 34 -43 36 -37 C42 -31 47 -22 47 -12 C43 -10 39 -13 37 -18 C36 -23 34 -27 32 -29 C34 -24 37 -20 36 -16 L33 0 L27 0 L29 -15 C25 -18 20 -23 17 -28 C8 -27 0 -25 -9 -23 L-13 0 L-19 0 L-18 -23 C-22 -27 -25 -32 -27 -36 C-31 -39 -34 -39 -38 -39 C-42 -38 -46 -38 -49 -40 C-51 -42 -51 -44 -49 -45 Z"],
    ["t", "M-49 -40 C-46 -38 -42 -38 -38 -39 C-34 -39 -31 -39 -27 -36 C-25 -32 -22 -27 -18 -23 L-10 -23 C-15 -28 -19 -34 -22 -40 C-28 -44 -38 -43 -49 -42 Z M37 -18 C39 -13 43 -10 47 -12 C47 -16 46 -20 44 -24 C42 -21 40 -19 37 -18 Z"], ["d", "M-48 -42 C-45 -41 -43 -41 -41 -42 M-24 -50 C-23 -45 -20 -42 -17 -40 M18 -28 C17 -34 20 -39 25 -40"], ["n", "M-38 -48 a1.3 1.3 0 1 0 2.6 0 a1.3 1.3 0 1 0 -2.6 0 Z M-51 -45 C-50 -47 -47 -47 -46 -45 C-47 -43 -50 -43 -51 -45 Z"]],
  ours:[["l", "M22 -24 L23 0 L13 0 L12 -22 Z M-4 -22 L-2 0 L-11 0 L-14 -20 Z"], ["c", "M-48 -33 C-45 -38 -42 -41 -39 -43 C-40 -49 -34 -51 -31 -46 C-26 -47 -20 -53 -13 -54 C-4 -54 4 -49 14 -49 C27 -49 36 -44 39 -35 C41 -27 39 -20 39 -14 L40 0 L28 0 C28 -7 27 -11 24 -16 C14 -13 3 -13 -6 -15 L-7 0 L-18 0 C-18 -8 -20 -15 -23 -21 C-28 -23 -33 -25 -36 -28 C-40 -27 -45 -27 -48 -29 C-49 -30 -49 -32 -48 -33 Z"],
    ["t", "M-18 0 C-18 -8 -20 -15 -23 -21 C-19 -22 -13 -20 -6 -15 L-7 0 Z M28 0 C28 -7 27 -11 24 -16 C29 -19 35 -18 39 -14 L40 0 Z"], ["d", "M-47 -30 C-45 -30 -43 -30 -42 -31 M-28 -42 C-26 -37 -24 -33 -20 -30 M24 -16 C22 -22 24 -29 29 -32 M-16 -2 l0 2 M-12 -2 l0 2 M31 -2 l0 2 M35 -2 l0 2"], ["n", "M-40 -38 a1.3 1.3 0 1 0 2.6 0 a1.3 1.3 0 1 0 -2.6 0 Z M-50 -32 C-49 -35 -46 -35 -45 -33 C-46 -31 -49 -30 -50 -32 Z"]],
  humain:[["c", "M-4 -80 L-4 -76 C-15 -75 -19 -71 -19 -64 L-20 -42 C-20 -38 -15 -38 -14.5 -42 L-13 -58 L-12 -38 L-11 0 L-2 0 L0 -36 L2 0 L11 0 L12 -38 L13 -58 L14.5 -42 C15 -38 20 -38 20 -42 L19 -64 C19 -71 15 -75 4 -76 L4 -80 Z"], ["t", "M-12 -38 L-11 0 L-2 0 L0 -36 L2 0 L11 0 L12 -38 Z"], ["c", "M0 -97 C6 -97 8 -92.5 8 -88 C8 -83 5 -78 0 -78 C-5 -78 -8 -83 -8 -88 C-8 -92.5 -6 -97 0 -97 Z"], ["d", "M-12 -38 L12 -38"]],
  ble:[["d", "M0 0 C0 -20 1 -34 3 -48 M1 -18 C-8 -22 -14 -30 -18 -40 C-10 -36 -3 -30 1 -18 M1 -10 C8 -14 13 -20 17 -29 C10 -26 4 -20 1 -10"], ["c", "M3 -44 C-4 -46 -7 -51 -6 -56 C0 -55 3 -50 3 -44 Z M4 -44 C11 -47 13 -52 12 -57 C6 -56 4 -50 4 -44 Z M4 -54 C-3 -56 -6 -61 -5 -66 C1 -65 4 -60 4 -54 Z M5 -54 C12 -57 14 -62 13 -67 C7 -66 5 -60 5 -54 Z M5 -64 C-2 -66 -5 -71 -4 -76 C2 -75 5 -70 5 -64 Z M6 -64 C13 -67 15 -72 14 -77 C8 -76 6 -70 6 -64 Z M6 -73 C2 -78 3 -84 7 -88 C11 -84 11 -78 6 -73 Z"], ["d", "M-6 -56 L-13 -72 M12 -57 L21 -72 M-5 -66 L-11 -83 M13 -67 L21 -83 M-4 -76 L-7 -93 M14 -77 L20 -94 M7 -88 L8 -103"]],
  lapin:[["c", "M-38 -33 C-37 -40 -31 -45 -25 -46 L-24 -70 C-23 -78 -15 -77 -15 -69 L-16 -45 C-8 -43 2 -42 11 -37 C25 -30 32 -18 31 -7 C30 -2 27 0 22 0 L-20 0 C-25 0 -25 -4 -20 -5 L-15 -6 C-20 -11 -23 -17 -24 -23 C-32 -23 -38 -27 -38 -33 Z"], ["c", "M29 -16 C34 -20 40 -16 39 -11 C38 -6 33 -5 30 -8 Z"], ["d", "M25 -2 C12 0 2 -6 3 -16 C4 -24 12 -28 19 -27 M-18 -46 L-19 -67 M-37 -31 C-35 -30 -33 -30 -32 -31 M-10 -4 C-4 -6 0 -4 2 0"], ["t", "M3 -16 C4 -24 12 -28 19 -27 C27 -22 32 -14 31 -7 C30 -2 27 0 22 0 L10 -3 C5 -6 2 -10 3 -16 Z"], ["n", "M-31 -36 a1.6 1.6 0 1 0 3.2 0 a1.6 1.6 0 1 0 -3.2 0 Z"]],
  brochet:[["c", "M36 -21 C42 -28 47 -36 52 -37 C50 -29 47 -25 47 -20 C47 -15 50 -11 52 -3 C47 -5 42 -11 36 -17 Z"], ["c", "M16 -28 L23 -41 C30 -39 33 -31 33 -25 Z M18 -11 L25 1 C31 -1 34 -8 33 -14 Z M-3 -9 L3 2 L8 -10 Z"], ["c", "M-52 -20 C-44 -23 -38 -25 -31 -28 C-16 -33 11 -33 39 -24 L39 -15 C14 -8 -12 -7 -29 -11 C-38 -13 -46 -14 -52 -17 Z"], ["t", "M-52 -17 C-46 -14 -38 -13 -29 -11 C-12 -7 14 -8 39 -15 L39 -18 C10 -13 -24 -13 -52 -18 Z"], ["d", "M-51 -18 L-36 -17 M-22 -29 C-18 -23 -18 -17 -22 -11 M-8 -25 l4 3 M2 -26 l4 3 M12 -25 l4 3 M22 -23 l4 2 M-3 -19 l4 3 M7 -19 l4 3 M17 -18 l4 2"], ["n", "M-34 -23 a1.7 1.7 0 1 0 3.4 0 a1.7 1.7 0 1 0 -3.4 0 Z"]]
}, TRP = {};
function trait(ctx, nom, x, y, s, c, o){ o = o || {}; var k = s / 100, lw = (o.lw || 1.5) / k, L = TR[nom]; D.raw(ctx, function(){ ctx.save(); if (o.al != null) ctx.globalAlpha *= o.al; ctx.translate(x, y); ctx.scale(k * (o.f || 1), k); ctx.lineJoin = "round"; ctx.lineCap = "round"; var en = M.col(ctx, c || "EN"), fd = M.col(ctx, "FD"), te = M.pale(ctx, c || "EN", 0.84).slice(1), der = null;
  function bord(P, w){ ctx.strokeStyle = en; ctx.lineWidth = lw * w; ctx.stroke(P); }
  L.forEach(function(q, i){ var id = nom + i, P = TRP[id] || (TRP[id] = new Path2D(q[1])); if (q[0] !== "t" && der){ bord(der, 1); der = null; }
    if (q[0] === "l"){ ctx.fillStyle = te; ctx.fill(P); bord(P, 1); } else if (q[0] === "c"){ ctx.fillStyle = fd; ctx.fill(P); der = P; } else if (q[0] === "t"){ ctx.save(); if (der) ctx.clip(der); ctx.fillStyle = te; ctx.fill(P); ctx.restore(); } else if (q[0] === "n"){ ctx.fillStyle = en; ctx.fill(P); } else bord(P, 0.85); }); if (der) bord(der, 1); ctx.restore(); }); }
SFA.sim({
  id:"b3-c01-regimes", ch:"c01", tag:"Classique · manipulation directe",
  titre:"Régime alimentaire et niveau trophique",
  resume:"Compose un menu : plantes, herbivores, carnivores. Le mangeur monte d'un étage au-dessus de ce qu'il mange, et l'équation donne son niveau trophique.",
  but:"Glisse les deux poignées du menu (ou les curseurs) pour régler la part de végétaux, d'animaux herbivores et d'animaux carnivores. La matière se mélange à un niveau moyen ; le mangeur se place un étage plus haut. Compare une vache, un loup, un ours et un humain.",
  aRetenir:"Niveau trophique = 1 + niveau moyen des aliments (végétal : 1, herbivore : 2, carnivore : 3). Un herbivore strict est consommateur de 1er ordre (niveau 2) ; plus on mange haut, moins il reste d'énergie des producteurs.",
  piege:"Omnivore ne veut pas dire « niveau 3 » : l'humain omnivore se situe entre les niveaux 2 et 3, selon la part de viande dans son assiette. Les menus des animaux sont des ordres de grandeur, des valeurs d'exemple.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 24.6, T0 = 0, G = {}, drag = null, px0 = 0;
    var MENU = {vache:[100, 0], loup:[0, 95], ours:[70, 25], vege:[100, 0], omni:[55, 40], inuit:[0, 40]}, NOM = {vache:"Vache", loup:"Loup", ours:"Ours brun", vege:"Humain végétarien", omni:"Humain", inuit:"Inuit", x:"Ton menu"}, BETE = {vache:["vache", 118], loup:["loup", 104], ours:["ours", 122]};
    var pre = k.select("Espèce type", [["x", "— à toi de jouer —"], ["vache", "Vache"], ["loup", "Loup"], ["ours", "Ours brun"], ["vege", "Humain végétarien"], ["omni", "Humain omnivore"], ["inuit", "Inuit, menu traditionnel (poisson, phoque)"]], "omni", function(v){ stop(); if (MENU[v]){ pv.set(MENU[v][0]); ph.set(MENU[v][1]); } qui = v; });
    var pv = k.slider("Végétaux", 0, 100, 1, 55, "%", function(v){ perso(); if (ph.value > 100 - v) ph.set(100 - v); }), ph = k.slider("Animaux herbivores (bœuf, lapin…)", 0, 100, 1, 40, "%", function(v){ perso(); if (pv.value > 100 - v) pv.set(100 - v); });
    var demo = D.demo(k, function(){ drive(0); }), ro = k.readouts(["Part de carnivores mangés", "Niveau trophique", "Type de régime", "Énergie des producteurs qui arrive"]), nt = D.note(k);
    var qui = "omni", avant = "omni", fondu = 1, v = 55, h = 40, monte = 1, sait = true, vis = 1;      /* mangeur, mangeur précédent et fondu, menu affiché, montée [0 ; 1], résultat connu */
    function stop(){ demo.stop(); avant = qui; fondu = 1; monte = 1; sait = true; vis = 1; }
    function perso(){ stop(); qui = "x"; pre.set("x"); }
    function pose(q, a, b){ if (pre.value !== q) pre.set(q); pv.set(Math.round(a)); ph.set(Math.min(Math.round(b), 100 - Math.round(a))); v = a; h = b; }
    /* ---- démo : tout l'état vient du temps ---- */
    function drive(t){ var u; if (t < 3.6){ qui = avant = "omni"; fondu = 1; pose("omni", 55, 40); monte = 0; }
      else if (t < 9.2){ u = D.ease(D.u(t, 3.6, 4.5)); avant = "omni"; qui = "vache"; fondu = D.u(t, 3.6, 4.1); pose("vache", D.lerp(55, 100, u), D.lerp(40, 0, u)); monte = D.ease(D.u(t, 5.5, 6.2)); }
      else if (t < 14.8){ u = D.ease(D.u(t, 9.2, 10.2)); avant = "vache"; qui = "loup"; fondu = D.u(t, 9.2, 9.7); pose("loup", D.lerp(100, 0, u), D.lerp(0, 95, u)); monte = t < 11 ? 1 - D.ease(D.u(t, 9.2, 9.8)) : D.ease(D.u(t, 11.1, 11.8)); }
      else { u = D.ease(D.u(t, 14.8, 15.8)); avant = "loup"; qui = "omni"; fondu = D.u(t, 14.8, 15.3); pose("omni", D.lerp(0, 55, u), D.lerp(95, 40, u)); monte = t < 16.6 ? 1 - D.ease(D.u(t, 14.8, 15.4)) : D.ease(D.u(t, 17.1, 17.8)); }
      sait = t >= 6.2 && t < 9.2 || t >= 11.8 && t < 14.8 || t >= 17.8; vis = Math.min(1, 1 - D.u(t, TF - 0.4, TF)); }
    var TI = [[0, "Humain : herbivore ou carnivore ?"],
      [3.6, [["Une vache : "], ["que des plantes", "VE"]]],
      [6.2, [["Vache : "], ["niveau 2", "RO"]], ["un étage au-dessus de ce qu'elle mange"]],
      [9.2, [["Un loup : "], ["surtout des herbivores", "OR"]]],
      [11.8, [["Loup : "], ["niveau 3,05", "RO"]], ["un peu plus haut que 3 : il mange aussi du poisson", "il mange aussi un peu de poisson"]],
      [14.8, [["L'humain : "], ["un peu de tout", "BL"]]],
      [17.8, [["Ni l'un ni l'autre : "], ["niveau 2,5", "RO"]], ["il mange des plantes et des animaux : il est omnivore", "plantes et animaux : il est omnivore"]]];
    /* ---- gestes : les deux limites du menu ---- */
    c.cv.style.touchAction = "pan-y"; c.pointer(function(type, q){ var p = V.pt(q), B = G.B; if (!B) return; var x1 = B.x + B.w * pv.value / 100, x2 = B.x + B.w * (pv.value + ph.value) / 100, on = Math.abs(p.y - B.y) < 26 && Math.min(Math.abs(p.x - x1), Math.abs(p.x - x2)) < 22;
      if (type === "move"){ c.cv.style.cursor = on ? "ew-resize" : "default"; return; }
      if (type === "down" && on){ px0 = p.x; drag = Math.abs(x1 - x2) < 16 ? "?" : Math.abs(p.x - x1) < Math.abs(p.x - x2) ? 1 : 2; perso(); }
      if (type === "drag" && drag){ if (drag === "?"){ if (Math.abs(p.x - px0) < 3) return; drag = p.x < px0 ? 1 : 2; } var a = pv.value, b = ph.value, z = D.clamp(Math.round((p.x - B.x) / B.w * 100), 0, 100); if (drag === 1){ z = Math.min(z, a + b); ph.set(a + b - z); pv.set(z); } else ph.set(Math.max(z, a) - a); k.redraw(); }
      if (type === "up") drag = null; });
    /* ---- dessin ---- */
    function bande(ctx, x0, y0, x1, y1, e, col, T){ if (e < 0.4) return; var xm = (x0 + x1) / 2, i, n = Math.max(2, Math.round(Math.hypot(x1 - x0, y1 - y0) / 17)), hx = function(u){ return [3 * (1 - u) * (1 - u) * u * xm + 3 * (1 - u) * u * u * xm + (1 - u) * (1 - u) * (1 - u) * x0 + u * u * u * x1, D.lerp(y0, y1, u * u * (3 - 2 * u))]; };
      D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); ctx.moveTo(x0, y0); ctx.bezierCurveTo(xm, y0, xm, y1, x1, y1); ctx.lineTo(x1, y1 - e); ctx.bezierCurveTo(xm, y1 - e, xm, y0 - e, x0, y0 - e); ctx.closePath(); ctx.fillStyle = M.pale(ctx, col, 0.74).slice(1); ctx.fill(); ctx.strokeStyle = M.col(ctx, col); ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.bezierCurveTo(xm, y0, xm, y1, x1, y1); ctx.moveTo(x0, y0 - e); ctx.bezierCurveTo(xm, y0 - e, xm, y1 - e, x1, y1 - e); ctx.stroke();
        ctx.fillStyle = M.col(ctx, col); var r = Math.min(3, e * 0.36), rang = e > 15 ? 2 : 1; for (i = 0; i < n * rang; i++){ var u = ((i + 0.5 * (i % rang)) / (n * rang) + T * 0.16) % 1, q = hx(u); ctx.globalAlpha = Math.min(1, u * 8, (1 - u) * 8); ctx.beginPath(); ctx.arc(q[0], q[1] - e * (rang === 2 ? (i % 2 ? 0.3 : 0.7) : 0.5), r, 0, 6.2832); ctx.fill(); } ctx.restore(); }); }
    function mangeur(ctx, q, x, y, al){ if (al <= 0.01) return; var b = BETE[q] || ["humain", 78], mob = G.mob; trait(ctx, b[0], x, y, b[1] * (mob ? 0.84 : 1.12), "EN", {al:al, lw:mob ? 1.5 : 1.8}); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = G.mob = W < 420, on = demo.on, t = demo.t; if (!on){ v = pv.value; h = Math.min(ph.value, 100 - v); } var z = 100 - v - h, N = 1 + (v + 2 * h + 3 * z) / 100, a = Math.round(v), b = Math.min(100 - a, Math.round(h)), e = 100 - a - b, kind = a >= 95 ? "Herbivore" : a <= 5 ? "Carnivore" : "Omnivore", tN = D.nz(N, 2), ti = D.titre(t, TI), nom = NOM[qui];
      M.page(ctx, W, H); ctx.save(); ctx.globalAlpha *= vis;
      if (on) M.head(ctx, W, ti[1], ti[2], D.u(t, ti[0], ti[0] + 0.3));
      else M.head(ctx, W, [[nom + " : "], ["niveau " + tN, "RO"]], [kind === "Omnivore" ? "omnivore : ni tout à fait herbivore, ni tout à fait carnivore" : kind === "Herbivore" ? "herbivore : juste au-dessus des plantes" : "carnivore : il mange des animaux, donc plus haut", kind === "Omnivore" ? "omnivore : entre deux étages" : kind === "Herbivore" ? "herbivore : juste au-dessus des plantes" : "carnivore : il mange plus haut"]);
      /* équation */
      M.eq(ctx, ["*N*", " = 1 + ", {f:[[[String(a), "VE"], " × 1 + ", [String(b), "OR"], " × 2 + ", [String(e), "BL"], " × 3"], ["100"]]}, " = ", [sait ? tN : "?", "RO"]], W / 2, 124, {s:34, mx:W - 36});
      /* étages */
      var xa = mob ? 33 : 42, y1 = 472, pas = 83, Y = function(n){ return y1 - (n - 1) * pas; }, xf = xa + (mob ? 43 : 64), fs = mob ? 64 : 84, x0 = xf + fs * 0.60, xg = W * (mob ? 0.575 : 0.60), xm = W - (mob ? 64 : 96), i, ep = mob ? 36 : 44, ym = Y(N - 1), yN = D.lerp(ym, Y(N), monte);
      for (i = 1; i <= 4; i++) M.line(ctx, [[xa, Y(i)], [W - 16, Y(i)]], "CL", 1.1, [3, 4]);
      M.fl(ctx, xa, y1 + 10, xa, Y(4) - 28, "EN", 1.3, 9); M.T(ctx, "niveau", xa + 9, Y(4) - 25, {s:16, st:"i"}); for (i = 1; i <= 4; i++){ M.line(ctx, [[xa - 4, Y(i)], [xa + 4, Y(i)]], "EN", 1.3); M.T(ctx, String(i), xa - 10, Y(i), {s:17, a:"right", c:"EN"}); }
      /* rubans de matière, du niveau de chaque aliment au niveau moyen */
      var L = [["ble", "végétaux", v, "VE", 1], ["lapin", "herbivores", h, "OR", 2], ["brochet", "carnivores", z, "BL", 3]], cum = 0; L.forEach(function(q){ bande(ctx, x0, Y(q[4]), xg, ym - cum, q[2] / 100 * ep, q[3], T0); cum += q[2] / 100 * ep; });
      L.forEach(function(q){ var s = fs * (q[0] === "lapin" ? 0.72 : q[0] === "ble" ? 0.66 : 0.94), y = Y(q[4]) - (q[0] === "brochet" ? (mob ? 9 : 11) + 1.5 * Math.sin(T0 * 2) : 0); trait(ctx, q[0], xf, y, s, q[3], {al:q[2] < 0.5 ? 0.3 : 1, lw:mob ? 1.4 : 1.6, f:q[0] === "ble" ? 1 : -1}); M.T(ctx, q[1], xf, Y(q[4]) + 13, {s:15, st:"i", a:"center", c:q[2] < 0.5 ? "GR" : q[3]}); });
      /* niveau moyen du menu, puis un étage de plus */
      var tm = D.nz(N - 1, 2); M.line(ctx, [[xg, ym], [W - 18, ym]], "EN", 1.6); M.line(ctx, [[xg, ym - ep - 3], [xg, ym + 4]], "EN", 1.6);
      if (monte < 0.02 || !sait) M.T(ctx, "menu : niveau moyen ?", W - 18, ym + 14, {s:15, st:"i", a:"right", c:"EN", mx:W - 18 - xg + 30}); else M.T(ctx, "menu : niveau " + tm, W - 18, ym + 14, {s:15, st:"i", a:"right", c:"EN"});
      if (monte > 0.03){ var xl = xm - (mob ? 48 : 70); M.line(ctx, [[xl - 8, yN], [W - 18, yN]], "RO", 2.2); M.fl(ctx, xl, ym - 1, xl, yN + 1, "RO", 2.4); if (monte > 0.6) M.T(ctx, "+1", xl + 9, (ym + yN) / 2 + 8, {s:21, c:"RO"}); }
      mangeur(ctx, avant, xm, yN - 1, fondu < 1 ? 1 - fondu : 0); mangeur(ctx, qui, xm, yN - 1, fondu);
      if (sait && monte > 0.9){ M.T(ctx, "*N* = " + tN, W - 18, yN + 15, {s:18, a:"right", c:"RO"}); }
      /* menu à régler */
      var B = G.B = {x:22, w:W - 44, y:535}, xx = B.x; M.T(ctx, on ? "son menu" : "menu : glisse les deux poignées", B.x, 506, {s:15.5, st:"i", c:"GR"});
      L.forEach(function(q){ var w = B.w * q[2] / 100; if (w < 0.3) return; M.zone(ctx, function(g){ g.rect(xx, B.y - 13, w, 26); }, q[3], 0.2); if (w > 38) M.T(ctx, Math.round(q[0] === "ble" ? a : q[0] === "lapin" ? b : e) + "\u00a0%", xx + w / 2, B.y, {s:17, a:"center", c:q[3]}); xx += w; });
      M.line(ctx, [[B.x, B.y - 13], [B.x + B.w, B.y - 13], [B.x + B.w, B.y + 13], [B.x, B.y + 13], [B.x, B.y - 13]], "EN", 1.5);
      var h1 = B.x + B.w * v / 100, h2 = B.x + B.w * (v + h) / 100; [h1, h2].forEach(function(x, j){ if (j && Math.abs(h2 - h1) < 1) return; M.line(ctx, [[x, B.y - 15], [x, B.y + 15]], "EN", 2); M.poi(ctx, x, B.y + 15, "EN", 6.5, on || drag ? null : T0 + j * 0.3); });
      M.leg(ctx, W, 578, [["*N* : niveau trophique du mangeur", "RO"]], 16); ctx.restore(); V.end();
      /* cases et note */
      ro.set(0, e + "\u00a0%"); ro.set(1, sait ? tN + (N < 2.02 ? " (consommateur I)" : N < 2.98 ? " (entre I et II)" : N < 3.02 ? " (consommateur II)" : N < 3.98 ? " (entre II et III)" : " (consommateur III)") : "?"); ro.set(2, sait ? kind : "?"); ro.set(3, sait ? "≈ " + D.nz(100 * Math.pow(0.1, N - 1), 2) + "\u00a0%" : "?");
      nt(!sait ? "Chaque aliment apporte sa matière depuis son niveau : végétal 1, herbivore 2, carnivore 3." : (kind === "Omnivore" ? "Omnivore : son niveau tombe <b>entre</b> deux étages. " : kind === "Herbivore" ? "Herbivore : il est au niveau 2, juste au-dessus des producteurs. " : "Carnivore : il mange des animaux, donc il est plus haut dans la chaîne. ") + "Niveau moyen du menu : " + tm + " ; le mangeur est un étage au-dessus : <b>" + tN + "</b>. Énergie comptée à 10 % par étage.", sait ? "ok" : ""); }
    k.draw(render);
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } render(); }).play(); drive(0);
  }
});
})();
/* </v8 b3-c01-regimes> */

/* ===== 4 · Décomposeurs ===== */
SFA.sim({
  id:"b3-c01-decomposeurs", ch:"c01", tag:"Animation · cycle de la matière",
  titre:"Les décomposeurs au travail",
  resume:"Une feuille morte, un cadavre ou une branche : regarde la matière disparaître, le CO₂ s'échapper et les sels minéraux nourrir la plante.",
  but:"Choisis la matière, la température et l'humidité. Lance le temps (ou glisse le curseur « Jour ») et observe la masse restante, le CO₂ rejeté et la croissance de la plante. Puis retire les décomposeurs.",
  aRetenir:"Les décomposeurs (bactéries, champignons, vers) transforment la matière morte en CO₂, eau et sels minéraux, réutilisables par les producteurs. Ils vont plus vite quand il fait chaud et humide. Sans eux, la matière morte s'accumulerait et les sols s'appauvriraient.",
  piege:"Le froid et la sécheresse ralentissent les décomposeurs, mais ne les rendent pas inutiles. Trop d'eau (sol saturé, marais) les ralentit aussi, faute de dioxygène. (Modèle simplifié, valeurs indicatives.)",
  build:function(k,S){
    var c = k.canvas(0,{ratio:.74});
    var gc = k.canvas(170);
    var mat = k.select("Matière morte", [["f","Feuilles de hêtre"],["s","Cadavre de souris"],["b","Branche de chêne"]], "f");
    var tt = k.slider("Température", 0, 35, 1, 15, "°C");
    var hh = k.slider("Humidité du milieu", 0, 100, 5, 60, "%");
    var dd = k.toggle("Décomposeurs présents", true);
    var day = k.slider("Jour", 0, 365, 1, 90, "j");
    var ro = k.readouts(["Masse restante","Matière rendue au milieu","Temps pour perdre la moitié"]);
    var nt = k.note("","");
    var K20 = {f:.0033, s:.05, b:.0004};
    var playing = false, parts = [], seed = 3;
    function rnd(){ seed = (seed*16807)%2147483647; return seed/2147483647; }
    function kk(){
      var f = Math.pow(2,(tt.value-20)/10), w = hh.value, hf = w<=60 ? w/60 : 1 - .5*(w-60)/40;
      return dd.value ? K20[mat.value]*f*hf : 0;
    }
    k.button("Lancer / arrêter le temps", function(){ playing = !playing; if (playing){ if (day.value>=365) day.set(0); lp.play(); } }, true);
    var lp = k.loop(function(dt,t){
      if (playing){ var sp = mat.value==="b" ? 40 : mat.value==="s" ? 10 : 28; var nd = day.value + dt*sp; if (nd>=365){ nd=365; playing=false; } day.set(nd); }
      var kv = kk(), act = Math.min(1, kv/K20[mat.value]/2.8), m = Math.exp(-kv*day.value);
      var rate = act*(mat.value==="s"?7:4)*(m>.03?1:0);
      if (rnd() < rate*dt*3) parts.push({t:"co2", x:.2+rnd()*.2, y:.34, a:0});
      if (rnd() < rate*dt*2.2) parts.push({t:"min", x:.28+rnd()*.12, y:.5, a:0});
      parts.forEach(function(p){ p.a += dt; if (p.t==="co2"){ p.y -= dt*.12; p.x += Math.sin(p.a*3+p.x*9)*.0015; } else { p.x += dt*.07; p.y += (.66-p.y)*dt*.4; } });
      parts = parts.filter(function(p){ return p.a<4 && p.x<.78; });
      k.redraw();
      if (!playing && !parts.length) lp.pause();
    });
    lp.play();
    function item(g,mm,t){
      var x = c.W*.3, y = c.H*.345, s = c.W*.3, q = Math.max(.12, mm);
      g.save(); g.globalAlpha = Math.max(.25, Math.min(1, .3+mm));
      if (mat.value==="f"){ var cols=["#c98a2e","#b4561f","#d9a441","#a3481d","#cf7f26"]; var n=Math.ceil(14*mm); for (var i=0;i<n;i++){ var a=i*2.4, rx=(i%5-2)*s*.17, ry=-Math.floor(i/5)*s*.07; g.save(); g.translate(x+rx,y+ry-4); g.rotate(a); g.fillStyle=cols[i%5]; g.beginPath(); g.ellipse(0,0,s*.13,s*.06,0,0,6.3); g.fill(); g.strokeStyle="#6b3a12"; g.lineWidth=.8; g.beginPath(); g.moveTo(-s*.13,0); g.lineTo(s*.13,0); g.stroke(); g.restore(); } }
      else if (mat.value==="s"){ B3H.souris(c,x,y-s*.14*q,s*(.6+.4*q),1); if (mm<.5){ g.strokeStyle="#efe6d6"; g.lineWidth=2; g.beginPath(); g.moveTo(x-s*.25,y-4); g.lineTo(x+s*.25,y-4); g.stroke(); } }
      else { g.fillStyle="#7a5232"; g.strokeStyle="#4b2f19"; g.lineWidth=1.3; var h=s*.2*q+3; D.rrect(c,x-s*.45,y-h-2,s*.9,h,3); g.fill(); g.stroke(); g.strokeStyle="#9b6e45"; g.beginPath(); g.moveTo(x-s*.3,y-h*.6-2); g.lineTo(x+s*.3,y-h*.6-2); g.stroke(); }
      g.restore();
    }
    k.draw(function(){
      var kv = kk(), m = Math.exp(-kv*day.value), act = Math.min(1, kv/K20[mat.value]/2.8), W=c.W, H=c.H, g=c.ctx, t=Date.now()/1000;
      c.clear();
      var sky=g.createLinearGradient(0,0,0,H*.4); sky.addColorStop(0,"#cfe7f7"); sky.addColorStop(1,"#eef8ee"); g.fillStyle=sky; g.fillRect(0,0,W,H*.4);
      var soil=g.createLinearGradient(0,H*.4,0,H); soil.addColorStop(0,"#8a6340"); soil.addColorStop(.5,"#6d4a2e"); soil.addColorStop(1,"#4a3220"); g.fillStyle=soil; g.fillRect(0,H*.4,W,H*.6);
      g.fillStyle="#5a9a4a"; g.fillRect(0,H*.385,W,H*.02);
      g.fillStyle="rgba(255,255,255,.07)"; for (var i=0;i<26;i++){ var rx=(i*53%97)/97, ry=.45+((i*37)%53)/53*.5; g.beginPath(); g.arc(rx*W,ry*H,2+(i%3),0,6.3); g.fill(); }
      /* plante à droite */
      var rel = (100 - m*100)/100, ph = H*(.12+.2*rel), px = W*.8, py = H*.39;
      g.strokeStyle="#c9a27a"; g.lineWidth=1.5; for (i=0;i<6;i++){ g.beginPath(); g.moveTo(px,py); g.quadraticCurveTo(px-W*.05*(i-2.5)*.4,py+H*.1,px-W*(.28-i*.045),py+H*(.22+.04*(i%3))); g.stroke(); }
      g.strokeStyle="#3f8f4a"; g.lineWidth=4; g.lineCap="round"; g.beginPath(); g.moveTo(px,py); g.lineTo(px,py-ph); g.stroke();
      for (i=0;i<2+Math.round(rel*5);i++){ var yy=py-ph*(i+1)/(3+rel*5), sd=i%2?1:-1; g.fillStyle=i%2?"#4ea65b":"#3a8f4f"; g.beginPath(); g.ellipse(px+sd*14,yy,13,5,sd*-.5,0,6.3); g.fill(); }
      /* matière */
      item(g,m,t);
      /* décomposeurs */
      if (dd.value){ var nF = Math.round(1+act*4); for (i=0;i<nF;i++) B3H.champignon(c,W*.12+i*W*.07,H*.385-2,W*.1*(.8+.2*Math.sin(i)));
        var nV = Math.round(1+act*3); for (i=0;i<nV;i++){ var wx=W*(.2+.07*i)+Math.sin(t*(.8+i*.3)+i)*8; B3H.ver(c,wx,H*(.53+.07*(i%3)),W*.08,i%2?1:-1); }
        g.fillStyle="rgba(255,240,200,.85)"; for (i=0;i<Math.round(6+act*26);i++){ var bx=W*(.14+.3*((i*0.618)%1))+Math.sin(t*2+i)*2, by=H*(.42+.3*((i*0.37)%1)); g.beginPath(); g.arc(bx,by,1.6,0,6.3); g.fill(); } }
      parts.forEach(function(p){ if (p.t==="co2"){ g.globalAlpha=Math.max(0,1-p.a/4); D.label(c,"CO₂",p.x*W,p.y*H,{size:10.5,color:"#5a6675",fill:"rgba(255,255,255,.75)"}); g.globalAlpha=1; } else { D.dot(c,p.x*W,p.y*H,3.3,"#e8c34a"); } });
      D.label(c,"sels minéraux",W*.55,H*.72,{size:10.5,color:"#7a5b00",fill:"rgba(255,246,200,.9)"});
      D.label(c,"CO₂ + eau",W*.3,H*.12,{size:10.5,color:"#5a6675"});
      D.label(c,"Jour "+Math.round(day.value),W-8,12,{size:11.5,color:P.ink,align:"right"});
      if (!dd.value) D.label(c,"aucun décomposeur : rien ne se passe",W*.45,H*.9,{size:11.5,color:P.red});
      /* graphique */
      gc.clear();
      var ax = D.axes(gc,{x0:0,x1:365,y0:0,y1:100,xl:"jour",yl:"masse restante (%)",stepX:50,stepY:25,l:50,t:34});
      D.fn(gc,ax,function(x){ return 100*Math.exp(-kv*x); },P.green,3.2);
      var mm = m*100;
      D.line(gc,ax.X(day.value),ax.B,ax.X(day.value),ax.Y(mm),P.grey,1.5,[4,4]); D.line(gc,ax.L,ax.Y(mm),ax.X(day.value),ax.Y(mm),P.grey,1.5,[4,4]);
      D.dot(gc,ax.X(day.value),ax.Y(mm),6,P.violet);
      ro.set(0,S.fmt(mm,1)+" %"); ro.set(1,S.fmt(100-mm,1)+" %");
      var half = kv>0 ? Math.log(2)/kv : Infinity;
      ro.set(2, kv>0 ? (half<2 ? S.fmt(half*24,0)+" h" : half<1000 ? S.fmt(half,0)+" jours" : "plusieurs années") : "jamais");
      if (!dd.value) nt.set("Sans décomposeurs, rien ne se décompose : la matière s'accumule et ses sels minéraux restent bloqués. Les producteurs finiraient par manquer de minéraux.","bad");
      else if (tt.value<=3 || hh.value<=10) nt.set("Trop froid ou trop sec : les décomposeurs sont presque à l'arrêt. C'est pourquoi on conserve des aliments au frigo ou séchés.","warn");
      else if (hh.value>=95) nt.set("Sol saturé d'eau : peu de dioxygène, décomposition lente (tourbières).","warn");
      else nt.set("La matière restituée ("+S.fmt(100-mm,0)+" %) repart en CO₂, eau et sels minéraux : la plante grandit, le cycle est bouclé.","ok");
    });
  }
});

})();
