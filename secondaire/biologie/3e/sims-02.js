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
/*B6S-LIB*/
/*B6S-LIB : petites aides de dessin des scènes (lot refonte Terminale), identiques dans chaque fichier qui les utilise */
window.B6S = window.B6S || (function(){
  var D = {}, F = "Mulish, system-ui, -apple-system, 'Segoe UI', sans-serif";
  D.F = F;
  D.cl = function(v, a, b){ return v < a ? a : v > b ? b : v; };
  D.ease = function(t){ t = D.cl(t, 0, 1); return t * t * (3 - 2 * t); };
  D.rgb = function(h){ if (h.indexOf("rgb") === 0) return h.replace(/[^0-9.,]/g, "").split(",").map(Number); h = h.replace("#", ""); if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2]; return [parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)]; };
  /* éclaircit (f > 0) ou assombrit (f < 0) une couleur hex */
  D.sh = function(h, f, a){ var c = D.rgb(h), t = f > 0 ? 255 : 0, k = Math.abs(f); return "rgba(" + Math.round(c[0] + (t - c[0]) * k) + "," + Math.round(c[1] + (t - c[1]) * k) + "," + Math.round(c[2] + (t - c[2]) * k) + "," + (a == null ? 1 : a) + ")"; };
  D.rr = function(ctx, x, y, w, h, r){ r = Math.max(0, Math.min(r, w / 2, h / 2)); ctx.beginPath(); ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r); ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath(); };
  /* texte : o = {s: taille, w: graisse, c: couleur, a: alignement, b: ligne de base, halo: couleur, mono, it} */
  D.T = function(ctx, s, x, y, o){
    o = o || {}; ctx.save(); var sz = Math.max(11, o.s || 12);
    ctx.font = (o.it ? "italic " : "") + (o.w || 700) + " " + sz + "px " + (o.mono ? "'JetBrains Mono', ui-monospace, monospace" : F);
    ctx.textAlign = o.a || "center"; ctx.textBaseline = o.b || "middle";
    if (o.halo){ ctx.lineJoin = "round"; ctx.lineWidth = o.hw || 3.5; ctx.strokeStyle = o.halo; ctx.strokeText(s, x, y); }
    ctx.fillStyle = o.c || "#0f1b2d"; ctx.fillText(s, x, y); ctx.restore();
  };
  D.tw = function(ctx, s, size, w){ ctx.save(); ctx.font = (w || 700) + " " + Math.max(11, size) + "px " + F; var m = ctx.measureText(s).width; ctx.restore(); return m; };
  /* étiquette sobre : texte sombre sur blanc 85 %, sans liseré ; renvoie la largeur */
  D.tag = function(ctx, txt, x, y, o){
    o = o || {}; var sz = Math.max(11, o.s || 11.5), w = D.tw(ctx, txt, sz, o.w || 800) + 14, h = sz + 9, x0 = o.a === "left" ? x : o.a === "right" ? x - w : x - w / 2;
    ctx.save(); D.rr(ctx, x0, y - h / 2, w, h, h / 2); ctx.fillStyle = o.bg || "rgba(255,255,255,.85)"; ctx.fill(); ctx.restore();
    D.T(ctx, txt, x0 + w / 2, y + 0.5, {s: sz, w: o.w || 800, c: o.c || "#1d2a3a"}); return w;
  };
  /* cartouche blanc avec ombre portée */
  D.card = function(ctx, x, y, w, h, o){
    o = o || {}; ctx.save(); ctx.shadowColor = "rgba(15,27,45," + (o.sa == null ? 0.18 : o.sa) + ")"; ctx.shadowBlur = o.blur == null ? 12 : o.blur; ctx.shadowOffsetY = 3;
    D.rr(ctx, x, y, w, h, o.r == null ? 10 : o.r); ctx.fillStyle = o.fill || "rgba(255,255,255,.95)"; ctx.fill();
    ctx.shadowColor = "transparent"; if (o.stroke !== false){ ctx.lineWidth = o.lw || 1; ctx.strokeStyle = o.stroke || "rgba(15,27,45,.12)"; ctx.stroke(); }
    ctx.restore();
  };
  D.shadow = function(ctx, x, y, rx, ry, a){ ctx.save(); var g = ctx.createRadialGradient(x, y, 0, x, y, rx); g.addColorStop(0, "rgba(15,27,45," + (a == null ? 0.28 : a) + ")"); g.addColorStop(1, "rgba(15,27,45,0)"); ctx.translate(x, y); ctx.scale(1, ry / rx); ctx.translate(-x, -y); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, rx, 0, 6.2832); ctx.fill(); ctx.restore(); };
  /* sphère ombrée */
  D.ball = function(ctx, x, y, r, col, a){
    ctx.save(); if (a != null) ctx.globalAlpha = a;
    var g = ctx.createRadialGradient(x - r * 0.35, y - r * 0.4, r * 0.08, x, y, r); g.addColorStop(0, D.sh(col, 0.6)); g.addColorStop(0.55, col); g.addColorStop(1, D.sh(col, -0.42));
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill(); ctx.restore();
  };
  D.cap = function(ctx, x1, y1, x2, y2, w, col){ ctx.save(); ctx.lineCap = "round"; ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.restore(); };
  /* personnage debout, pieds en (x, y), hauteur h, lumière venant de la gauche. o = {shirt, pants, skin, hair, long, child, grey, alpha} */
  D.person = function(ctx, x, y, h, o){
    o = o || {}; ctx.save(); if (o.alpha != null) ctx.globalAlpha = o.alpha;
    var ch = !!o.child, hr = h * (ch ? 0.106 : 0.072), legH = h * (ch ? 0.33 : 0.46), torH = h * (ch ? 0.31 : 0.3), sw = h * (ch ? 0.135 : 0.115);
    var hip = y - legH, sho = hip - torH, hy = sho - hr * 1.12, skin = o.skin || "#e8b996", shirt = o.shirt || "#3d6fb6", pants = o.pants || "#2d3a4f";
    D.shadow(ctx, x + h * 0.03, y, h * 0.2, h * 0.035, 0.34);
    /* jambes et chaussures */
    var lw = sw * 0.6, gp = ctx.createLinearGradient(x - sw, 0, x + sw, 0); gp.addColorStop(0, D.sh(pants, 0.2)); gp.addColorStop(0.55, pants); gp.addColorStop(1, D.sh(pants, -0.35));
    D.cap(ctx, x - sw * 0.36, hip + lw * 0.3, x - sw * 0.4, y - lw * 0.45, lw, gp); D.cap(ctx, x + sw * 0.36, hip + lw * 0.3, x + sw * 0.4, y - lw * 0.45, lw, gp);
    ctx.fillStyle = "#2a221d"; ctx.beginPath(); ctx.ellipse(x - sw * 0.46, y - lw * 0.22, lw * 0.64, lw * 0.3, 0, 0, 6.2832); ctx.ellipse(x + sw * 0.46, y - lw * 0.22, lw * 0.64, lw * 0.3, 0, 0, 6.2832); ctx.fill();
    /* bras, mains */
    var aw = sw * 0.44, gs = ctx.createLinearGradient(x - sw * 1.3, 0, x + sw * 1.3, 0); gs.addColorStop(0, D.sh(shirt, 0.22)); gs.addColorStop(0.5, shirt); gs.addColorStop(1, D.sh(shirt, -0.38));
    D.cap(ctx, x - sw * 0.84, sho + sw * 0.42, x - sw * 1.0, hip - torH * 0.02, aw, gs); D.cap(ctx, x + sw * 0.84, sho + sw * 0.42, x + sw * 1.0, hip - torH * 0.02, aw, gs);
    var gk = function(px){ var g = ctx.createRadialGradient(px - aw * 0.2, hip - aw * 0.1, 0, px, hip + aw * 0.1, aw * 0.6); g.addColorStop(0, D.sh(skin, 0.15)); g.addColorStop(1, D.sh(skin, -0.25)); return g; };
    ctx.fillStyle = gk(x - sw * 1.02); ctx.beginPath(); ctx.ellipse(x - sw * 1.02, hip + aw * 0.15, aw * 0.42, aw * 0.55, 0, 0, 6.2832); ctx.fill();
    ctx.fillStyle = gk(x + sw * 1.02); ctx.beginPath(); ctx.ellipse(x + sw * 1.02, hip + aw * 0.15, aw * 0.42, aw * 0.55, 0, 0, 6.2832); ctx.fill();
    /* torse aux épaules arrondies */
    ctx.beginPath(); ctx.moveTo(x - sw * 0.3, sho); ctx.quadraticCurveTo(x - sw * 1.02, sho - sw * 0.02, x - sw * 1.0, sho + sw * 0.5);
    ctx.lineTo(x - sw * 0.84, hip + 2); ctx.quadraticCurveTo(x, hip + sw * 0.2, x + sw * 0.84, hip + 2); ctx.lineTo(x + sw * 1.0, sho + sw * 0.5); ctx.quadraticCurveTo(x + sw * 1.02, sho - sw * 0.02, x + sw * 0.3, sho); ctx.closePath();
    ctx.fillStyle = gs; ctx.fill();
    ctx.strokeStyle = D.sh(shirt, -0.3, 0.6); ctx.lineWidth = Math.max(0.8, sw * 0.05); ctx.beginPath(); ctx.moveTo(x - sw * 0.3, sho + 1); ctx.quadraticCurveTo(x, sho + sw * 0.32, x + sw * 0.3, sho + 1); ctx.stroke();
    /* cou */
    var gn = ctx.createLinearGradient(x - hr * 0.35, 0, x + hr * 0.35, 0); gn.addColorStop(0, D.sh(skin, -0.05)); gn.addColorStop(1, D.sh(skin, -0.35)); ctx.fillStyle = gn; D.rr(ctx, x - hr * 0.33, hy + hr * 0.6, hr * 0.66, sho - hy - hr * 0.45, hr * 0.15); ctx.fill();
    /* tête */
    var gh = ctx.createRadialGradient(x - hr * 0.4, hy - hr * 0.35, hr * 0.1, x + hr * 0.1, hy, hr * 1.15); gh.addColorStop(0, D.sh(skin, 0.28)); gh.addColorStop(0.6, skin); gh.addColorStop(1, D.sh(skin, -0.3));
    ctx.fillStyle = gh; ctx.beginPath(); ctx.ellipse(x, hy, hr * 0.84, hr, 0, 0, 6.2832); ctx.fill();
    ctx.fillStyle = D.sh(skin, -0.15); ctx.beginPath(); ctx.ellipse(x + hr * 0.84, hy + hr * 0.1, hr * 0.14, hr * 0.22, 0, 0, 6.2832); ctx.ellipse(x - hr * 0.84, hy + hr * 0.1, hr * 0.14, hr * 0.22, 0, 0, 6.2832); ctx.fill();
    /* cheveux en volume */
    var hc = o.grey ? "#b9b4ad" : (o.hair || "#3b2a20"), ghc = ctx.createRadialGradient(x - hr * 0.35, hy - hr * 0.9, hr * 0.05, x, hy - hr * 0.3, hr * 1.2); ghc.addColorStop(0, D.sh(hc, 0.35)); ghc.addColorStop(0.5, hc); ghc.addColorStop(1, D.sh(hc, -0.4));
    ctx.fillStyle = ghc;
    if (o.long){ ctx.beginPath(); ctx.moveTo(x - hr * 0.95, hy + hr * 1.3); ctx.quadraticCurveTo(x - hr * 1.15, hy - hr * 0.4, x - hr * 0.6, hy - hr * 0.95); ctx.quadraticCurveTo(x, hy - hr * 1.3, x + hr * 0.6, hy - hr * 0.95); ctx.quadraticCurveTo(x + hr * 1.15, hy - hr * 0.4, x + hr * 0.95, hy + hr * 1.3); ctx.lineTo(x + hr * 0.62, hy + hr * 1.3); ctx.quadraticCurveTo(x + hr * 0.75, hy - hr * 0.2, x + hr * 0.2, hy - hr * 0.5); ctx.quadraticCurveTo(x - hr * 0.5, hy - hr * 0.35, x - hr * 0.62, hy + hr * 1.3); ctx.closePath(); ctx.fill(); }
    else { ctx.beginPath(); ctx.moveTo(x - hr * 0.86, hy + hr * 0.05); ctx.quadraticCurveTo(x - hr * 0.98, hy - hr * 1.15, x + hr * 0.1, hy - hr * 1.08); ctx.quadraticCurveTo(x + hr * 0.98, hy - hr * 0.95, x + hr * 0.86, hy + hr * 0.05); ctx.quadraticCurveTo(x + hr * 0.6, hy - hr * 0.45, x - hr * 0.1, hy - hr * 0.5); ctx.quadraticCurveTo(x - hr * 0.6, hy - hr * 0.4, x - hr * 0.86, hy + hr * 0.05); ctx.closePath(); ctx.fill(); }
    /* visage */
    ctx.fillStyle = "#1d2430"; ctx.beginPath(); ctx.arc(x - hr * 0.3, hy + hr * 0.1, Math.max(0.8, hr * 0.085), 0, 6.2832); ctx.arc(x + hr * 0.3, hy + hr * 0.1, Math.max(0.8, hr * 0.085), 0, 6.2832); ctx.fill();
    if (hr > 5){ ctx.strokeStyle = D.sh(skin, -0.45); ctx.lineWidth = Math.max(0.8, hr * 0.07); ctx.beginPath(); ctx.arc(x, hy + hr * 0.32, hr * 0.24, 0.6, 2.54); ctx.stroke(); }
    ctx.restore();
    return {head: hy - hr, top: hy - hr * 1.15, hr: hr, sw: sw, chest: sho + torH * 0.35};
  };
  return D;
})();
/*B6S-LIB-END*/
/*B3F-LIB*/
/* B3F : personnage de profil articulé, style planche médicale (lot refonte-bio-b), identique dans chaque fichier qui l'utilise.
   Il regarde vers la droite. Angles en radians : 0 = membre vers le bas, positif = vers l'avant. Nécessite B6S. */
window.B3F = window.B3F || (function(){
  var F = {}, TAU = 6.2832;
  function sh(h, f, a){ return window.B6S.sh(h, f, a); }
  F.len = function(h){ return {th: 0.245 * h, sn: 0.25 * h, ft: 0.13 * h, to: 0.3 * h, nk: 0.045 * h, hr: 0.066 * h, ua: 0.165 * h, fa: 0.15 * h}; };
  /* articulation intermédiaire (genou, coude) entre a et b, du côté qui maximise pref·x (pref = +1 : vers l'avant) */
  F.ik = function(ax, ay, bx, by, l1, l2, pref, prefY){
    var dx = bx - ax, dy = by - ay, d = Math.sqrt(dx * dx + dy * dy) || 1e-6, dd = Math.max(Math.abs(l1 - l2) + 0.01, Math.min(d, l1 + l2 - 0.01));
    var a = Math.atan2(dy, dx), cc = Math.max(-1, Math.min(1, (l1 * l1 + dd * dd - l2 * l2) / (2 * l1 * dd))), q = Math.acos(cc);
    var p1 = [ax + Math.cos(a + q) * l1, ay + Math.sin(a + q) * l1], p2 = [ax + Math.cos(a - q) * l1, ay + Math.sin(a - q) * l1];
    var s1 = (pref || 0) * p1[0] + (prefY || 0) * p1[1], s2 = (pref || 0) * p2[0] + (prefY || 0) * p2[1];
    return s1 >= s2 ? p1 : p2;
  };
  function dn(a){ return [Math.sin(a), Math.cos(a)]; }
  /* o = {x, y (hanche), h (taille), torso (inclinaison), head, legN:[cuisse, genou], legF, armN:[bras, coude], armF, footN, footF} */
  F.pose = function(o){
    var L = F.len(o.h), J = {h: o.h, L: L, hip: [o.x, o.y]}, t = o.torso || 0;
    function leg(p, ft){ var a = p[0], k = p[1], kn = [o.x + Math.sin(a) * L.th, o.y + Math.cos(a) * L.th], ps = a - k, an = [kn[0] + Math.sin(ps) * L.sn, kn[1] + Math.cos(ps) * L.sn], fa = ps + (ft || 0);
      return {k: kn, a: an, t: [an[0] + Math.cos(fa) * L.ft, an[1] - Math.sin(fa) * L.ft]}; }
    var lN = leg(o.legN || [0, 0], o.footN), lF = leg(o.legF || [0, 0], o.footF);
    J.kN = lN.k; J.aN = lN.a; J.tN = lN.t; J.kF = lF.k; J.aF = lF.a; J.tF = lF.t;
    J.sho = [o.x + Math.sin(t) * L.to, o.y - Math.cos(t) * L.to];
    var ht = t + (o.head || 0); J.neck = [J.sho[0] + Math.sin(t) * L.nk, J.sho[1] - Math.cos(t) * L.nk];
    J.head = [J.neck[0] + Math.sin(ht) * L.hr * 0.85, J.neck[1] - Math.cos(ht) * L.hr * 0.85]; J.ht = ht; J.t = t;
    function arm(p){ var b = p[0], e = p[1], el = [J.sho[0] + Math.sin(b) * L.ua, J.sho[1] + Math.cos(b) * L.ua]; return {e: el, w: [el[0] + Math.sin(b + e) * L.fa, el[1] + Math.cos(b + e) * L.fa]}; }
    var aN = arm(o.armN || [0, 0.15]), aF = arm(o.armF || [0, 0.15]);
    J.eN = aN.e; J.wN = aN.w; J.eF = aF.e; J.wF = aF.w;
    return J;
  };
  /* repère du tronc : point à la fraction s de la hanche à l'épaule, décalé de d (× taille) vers l'avant */
  F.at = function(J, s, d){ var t = J.t, u = [Math.sin(t), -Math.cos(t)], f = [Math.cos(t), Math.sin(t)]; return [J.hip[0] + u[0] * s * J.L.to + f[0] * d * J.h, J.hip[1] + u[1] * s * J.L.to + f[1] * d * J.h]; };
  /* segment effilé en volume, lumière venant du haut à gauche */
  F.seg = function(ctx, p, q, w1, w2, col, dark){
    var dx = q[0] - p[0], dy = q[1] - p[1], L = Math.sqrt(dx * dx + dy * dy) || 1e-6, nx = -dy / L, ny = dx / L;
    if (nx + ny > 0){ nx = -nx; ny = -ny; }   /* n pointe vers le haut / la gauche : côté éclairé */
    var a = Math.atan2(dy, dx), m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], wm = Math.max(w1, w2) / 2;
    var g = ctx.createLinearGradient(m[0] + nx * wm, m[1] + ny * wm, m[0] - nx * wm, m[1] - ny * wm), base = dark ? sh(col, -0.22) : col;
    g.addColorStop(0, sh(base, 0.3)); g.addColorStop(0.45, base); g.addColorStop(1, sh(base, -0.35));
    ctx.fillStyle = g; ctx.beginPath();
    ctx.arc(p[0], p[1], Math.max(0.1, w1 / 2), a + Math.PI / 2, a - Math.PI / 2); ctx.arc(q[0], q[1], Math.max(0.1, w2 / 2), a - Math.PI / 2, a + Math.PI / 2); ctx.closePath(); ctx.fill();
  };
  function lerp(p, q, f){ return [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f]; }
  /* o = {skin, shirt, shorts, pants (jambes longues), sleeves (manches longues), hair, shoe, alpha, gown} */
  F.draw = function(ctx, J, o){
    o = o || {}; var h = J.h, skin = o.skin || "#e3b08c", shirt = o.shirt || "#3f6fa6", shorts = o.shorts || "#2c3546", shoe = o.shoe || "#30343c";
    ctx.save(); if (o.alpha != null) ctx.globalAlpha = o.alpha;
    function leg(k, a, tt, dark){
      var top = J.hip, wT = 0.09 * h, wK = 0.062 * h, wA = 0.044 * h;
      if (o.pants){ F.seg(ctx, top, k, wT, wK, o.pants, dark); F.seg(ctx, k, a, wK, wA * 1.15, o.pants, dark); }
      else { var mid = lerp(top, k, 0.55); F.seg(ctx, lerp(top, k, 0.4), k, wT * 0.86, wK, skin, dark); F.seg(ctx, k, a, wK, wA, skin, dark); F.seg(ctx, top, mid, wT, wT * 0.9, shorts, dark); }
      var fx = tt[0] - a[0], fy = tt[1] - a[1], fl = Math.sqrt(fx * fx + fy * fy) || 1, ux = fx / fl, uy = fy / fl, nx = -uy, ny = ux; if (ny < 0){ nx = -nx; ny = -ny; }
      var P = function(f, d){ return [a[0] + ux * f * h + nx * d * h, a[1] + uy * f * h + ny * d * h]; }, L = fl / h;
      var pts = [P(-0.035, -0.024), P(0.03, -0.016), P(L - 0.015, 0.004), P(L + 0.012, 0.016), P(L + 0.004, 0.026), P(-0.05, 0.026), P(-0.058, 0.004)];
      var g = ctx.createLinearGradient(P(0, -0.02)[0], P(0, -0.02)[1], P(0, 0.03)[0], P(0, 0.03)[1]), sc = dark ? sh(shoe, -0.2) : shoe; g.addColorStop(0, sh(sc, 0.25)); g.addColorStop(0.6, sc); g.addColorStop(1, sh(sc, -0.3));
      ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]); for (var q = 1; q < pts.length; q++){ var m = [(pts[q][0] + pts[(q + 1) % pts.length][0]) / 2, (pts[q][1] + pts[(q + 1) % pts.length][1]) / 2]; ctx.quadraticCurveTo(pts[q][0], pts[q][1], m[0], m[1]); } ctx.closePath(); ctx.fill();
      /* semelle claire et talon */
      var so = [P(-0.06, 0.022), P(L + 0.008, 0.022), P(L + 0.004, 0.034), P(0.02, 0.034), P(0.0, 0.04), P(-0.058, 0.04)];
      ctx.fillStyle = dark ? "#b9bdc3" : "#eceef0"; ctx.beginPath(); so.forEach(function(p, k){ if (k) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); }); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = "rgba(60,65,72,.35)"; ctx.lineWidth = 0.8; ctx.stroke();
    }
    function arm(e, w, dark){
      var wS = 0.06 * h, wE = 0.046 * h, wW = 0.034 * h;
      F.seg(ctx, J.sho, e, wS, wE, o.sleeves || o.gown ? shirt : (o.tee === false ? skin : shirt), dark);
      if (!o.sleeves && !o.gown && o.tee !== false){ F.seg(ctx, lerp(J.sho, e, 0.5), e, wE * 1.02, wE, skin, dark); }
      F.seg(ctx, e, w, wE, wW, o.sleeves ? shirt : skin, dark);
      var dx = w[0] - e[0], dy = w[1] - e[1], L = Math.sqrt(dx * dx + dy * dy) || 1;
      var hc = [w[0] + dx / L * 0.032 * h, w[1] + dy / L * 0.032 * h], gk = ctx.createRadialGradient(hc[0] - 0.008 * h, hc[1] - 0.008 * h, 0.002 * h, hc[0], hc[1], 0.03 * h); gk.addColorStop(0, sh(skin, dark ? 0 : 0.18)); gk.addColorStop(1, sh(skin, dark ? -0.38 : -0.22));
      ctx.fillStyle = gk; ctx.beginPath(); ctx.ellipse(hc[0], hc[1], 0.021 * h, 0.03 * h, Math.atan2(dy, dx) - Math.PI / 2, 0, 6.2832); ctx.fill();
    }
    if (!o.noFarArm){ var bo = o.farArmOff == null ? 0.028 : o.farArmOff, bx2 = -Math.cos(J.t) * bo * h, by2 = -Math.sin(J.t) * bo * h, s0 = J.sho; J.sho = [s0[0] + bx2, s0[1] + by2]; arm([J.eF[0] + bx2, J.eF[1] + by2], [J.wF[0] + bx2, J.wF[1] + by2], true); J.sho = s0; }
    leg(J.kF, J.aF, J.tF, true);
    /* tronc */
    var P = function(s, d){ return F.at(J, s, d); };
    var pts = [[0, 0.062], [0.38, 0.07], [0.72, 0.092], [0.97, 0.06], [1.03, 0], [0.97, -0.064], [0.7, -0.074], [0.32, -0.06], [0.02, -0.076], [-0.12, -0.036], [-0.12, 0.036]];
    ctx.beginPath(); var q0 = P(pts[0][0], pts[0][1]); ctx.moveTo(q0[0], q0[1]);
    for (var i = 1; i < pts.length; i++){ var a = P(pts[i][0], pts[i][1]), b = P(pts[(i + 1) % pts.length][0], pts[(i + 1) % pts.length][1]); ctx.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }
    ctx.closePath();
    var bk = P(0.5, -0.07), fr = P(0.5, 0.08), g = ctx.createLinearGradient(bk[0], bk[1], fr[0], fr[1]);
    g.addColorStop(0, sh(shirt, 0.28)); g.addColorStop(0.5, shirt); g.addColorStop(1, sh(shirt, -0.3)); ctx.fillStyle = g; ctx.fill();
    if (!o.pants && !o.gown){ ctx.save(); ctx.clip(); var w0 = P(0.18, -0.2), w1 = P(0.18, 0.2), w2 = P(-0.3, 0.2), w3 = P(-0.3, -0.2); ctx.fillStyle = shorts; ctx.beginPath(); ctx.moveTo(w0[0], w0[1]); ctx.lineTo(w1[0], w1[1]); ctx.lineTo(w2[0], w2[1]); ctx.lineTo(w3[0], w3[1]); ctx.fill(); ctx.restore(); }
    else if (o.pants && !o.gown){ ctx.save(); ctx.clip(); var v0 = P(0.12, -0.2), v1 = P(0.12, 0.2), v2 = P(-0.3, 0.2), v3 = P(-0.3, -0.2); ctx.fillStyle = sh(o.pants, 0.05); ctx.beginPath(); ctx.moveTo(v0[0], v0[1]); ctx.lineTo(v1[0], v1[1]); ctx.lineTo(v2[0], v2[1]); ctx.lineTo(v3[0], v3[1]); ctx.fill(); ctx.restore(); }
    if (o.pack){ var p1 = P(0.25, -0.06), p2 = P(0.95, -0.06), pw = 0.09 * h; F.seg(ctx, p1, p2, pw, pw * 0.85, o.pack, false); }
    if (o.organs) o.organs(ctx, J);
    leg(J.kN, J.aN, J.tN, false);
    /* cou et tête */
    F.seg(ctx, J.sho, J.neck, 0.05 * h, 0.044 * h, skin, false);
    var hr = J.L.hr, c = J.head, ht = J.ht;
    ctx.save(); ctx.translate(c[0], c[1]); ctx.rotate(ht);
    var gh = ctx.createRadialGradient(-hr * 0.2, -hr * 0.45, hr * 0.1, 0, 0, hr * 1.2); gh.addColorStop(0, sh(skin, 0.25)); gh.addColorStop(0.6, skin); gh.addColorStop(1, sh(skin, -0.3));
    ctx.fillStyle = gh; ctx.beginPath(); ctx.ellipse(-hr * 0.05, 0, hr * 0.95, hr, 0, 0, TAU); ctx.fill();
    ctx.beginPath(); ctx.moveTo(hr * 0.86, -hr * 0.12); ctx.quadraticCurveTo(hr * 1.12, hr * 0.12, hr * 0.84, hr * 0.22); ctx.fill();   /* nez */
    ctx.fillStyle = sh(skin, -0.12); ctx.beginPath(); ctx.ellipse(-hr * 0.12, hr * 0.06, hr * 0.15, hr * 0.22, 0, 0, TAU); ctx.fill();   /* oreille */
    ctx.fillStyle = "#1d2430"; ctx.beginPath(); ctx.arc(hr * 0.5, -hr * 0.1, Math.max(0.8, hr * 0.09), 0, TAU); ctx.fill();
    var hc = o.hair || "#3a2a20", ghc = ctx.createRadialGradient(-hr * 0.3, -hr * 0.8, hr * 0.05, -hr * 0.2, -hr * 0.3, hr * 1.2); ghc.addColorStop(0, sh(hc, 0.3)); ghc.addColorStop(1, sh(hc, -0.35));
    var hk = o.hairK == null ? 1 : o.hairK;
    if (hk > 0.02){ ctx.save(); ctx.globalAlpha *= Math.min(1, 0.25 + 0.75 * hk); ctx.fillStyle = ghc; ctx.beginPath(); ctx.moveTo(hr * 0.62, -hr * 0.62);
      ctx.quadraticCurveTo(hr * 0.1, -hr * (1.08 + 0.1 * hk), -hr * 0.62, -hr * 0.72); ctx.quadraticCurveTo(-hr * 1.12, -hr * 0.2, -hr * 0.82, hr * (0.35 + 0.15 * hk));
      ctx.quadraticCurveTo(-hr * 0.55, hr * 0.1, -hr * 0.35, -hr * 0.18); ctx.quadraticCurveTo(hr * 0.1, -hr * 0.5, hr * 0.62, -hr * 0.62); ctx.fill(); ctx.restore(); }
    if (o.mask){ ctx.fillStyle = "#3b4350"; ctx.beginPath(); ctx.ellipse(hr * 0.78, hr * 0.35, hr * 0.36, hr * 0.42, 0.2, 0, TAU); ctx.fill(); ctx.strokeStyle = "#20252d"; ctx.lineWidth = Math.max(1, hr * 0.1); ctx.beginPath(); ctx.moveTo(hr * 0.5, hr * 0.0); ctx.lineTo(-hr * 0.4, -hr * 0.2); ctx.stroke(); }
    if (o.hat){ var gt = ctx.createLinearGradient(0, -hr * 1.2, 0, -hr * 0.3); gt.addColorStop(0, sh(o.hat, 0.25)); gt.addColorStop(1, sh(o.hat, -0.25)); ctx.fillStyle = gt; ctx.beginPath(); ctx.ellipse(-hr * 0.05, -hr * 0.42, hr * 1.0, hr * 0.72, 0, Math.PI, TAU); ctx.fill(); ctx.fillRect(-hr * 1.05, -hr * 0.46, hr * 2.0, hr * 0.16); }
    ctx.restore();
    if (o.armsAfter) o.armsAfter(ctx, J);
    arm(J.eN, J.wN, false);
    if (o.over) o.over(ctx, J);
    ctx.restore();
  };
  /* étiquette sobre : texte gris foncé sur blanc 85 %, petit repère coloré facultatif (o.dot) ; renvoie {w, x0} */
  F.lab = function(ctx, txt, x, y, o){
    o = o || {}; var D = window.B6S, sz = Math.max(12, o.s || 12), dw = o.dot ? 13 : 0, w = D.tw(ctx, txt, sz, o.w || 800) + 16 + dw, hh = sz + 10, x0 = o.a === "left" ? x : o.a === "right" ? x - w : x - w / 2, cwd = ctx.canvas.clientWidth || 9999;
    x0 = Math.max(3, Math.min(cwd - w - 3, x0));
    ctx.save(); D.rr(ctx, x0, y - hh / 2, w, hh, hh / 2); ctx.fillStyle = o.bg || "rgba(255,255,255,.85)"; ctx.fill(); ctx.restore();
    if (o.dot){ ctx.fillStyle = o.dot; ctx.beginPath(); ctx.arc(x0 + 12, y + 0.5, 4, 0, 6.2832); ctx.fill(); }
    D.T(ctx, txt, x0 + 8 + dw + (w - 16 - dw) / 2, y + 0.5, {s: sz, w: o.w || 800, c: o.c || "#2b3644"}); return {w: w, x0: x0};
  };
  /* ligne de rappel fine */
  F.lead = function(ctx, x1, y1, x2, y2){ ctx.save(); ctx.strokeStyle = "rgba(43,54,68,.45)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); ctx.fillStyle = "rgba(43,54,68,.6)"; ctx.beginPath(); ctx.arc(x2, y2, 2, 0, 6.2832); ctx.fill(); ctx.restore(); };
  return F;
})();
/*B3F-LIB-END*/
(function(){
var D = SFA.draw, P = D.palette, T = D.text, F = SFA.fmt;
function rect(c,x,y,w,h,fill,stroke,lw,r){ var g=c.ctx; g.save(); g.beginPath(); if(g.roundRect&&r) g.roundRect(x,y,w,h,r); else g.rect(x,y,w,h); if(fill){g.fillStyle=fill;g.fill();} if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||1.5;g.stroke();} g.restore(); }
function circ(c,x,y,r,fill,stroke,lw){ var g=c.ctx; g.beginPath(); g.arc(x,y,r,0,6.2832); if(fill){g.fillStyle=fill;g.fill();} if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||2;g.stroke();} }
function clamp(v,a,b){ return Math.max(a,Math.min(b,v)); }
function mix(c1,c2,t){ t=clamp(t,0,1); return "rgb("+Math.round(c1[0]+(c2[0]-c1[0])*t)+","+Math.round(c1[1]+(c2[1]-c1[1])*t)+","+Math.round(c1[2]+(c2[2]-c1[2])*t)+")"; }
function poly(c,pts,fill,stroke,lw){ var g=c.ctx; g.beginPath(); g.moveTo(pts[0][0],pts[0][1]); for(var i=1;i<pts.length;i++) g.lineTo(pts[i][0],pts[i][1]); g.closePath(); if(fill){g.fillStyle=fill;g.fill();} if(stroke){g.strokeStyle=stroke;g.lineWidth=lw||1.5;g.stroke();} }
function rng(seed){ var s=seed>>>0; return function(){ s=(s+0x6D2B79F5)>>>0; var t=s; t=Math.imul(t^(t>>>15),t|1); t^=t+Math.imul(t^(t>>>7),t|61); return ((t^(t>>>14))>>>0)/4294967296; }; }
function nf(x,d){ var a = F(x,d||0).split(","); a[0] = a[0].replace(/\B(?=(\d{3})+(?!\d))/g,"\u202f"); return a.join(","); }


/* ===== 1 · Pyramide énergétique ===== */
/* <v8 b3-c02-pyramide-energie> */
(function(){
var D = SFA.LX8;
/* bêtes et plantes des simulations du chapitre (31/12/2026) : dessins à plat, lumière du haut ; repère de 100 unités, centre (0, 0), regard à droite.
   F.dess(ctx, nom, x, y, taille, {f: -1 pour retourner, t: temps, al, …}) ; F.points : points répartis dans le corps ; servis par SFA.LX8.FA */
if (!D.FA) D.FA = (function(){
  var F = {}, PC = {}, TAU = 6.2832;
  function P(s){ return PC[s] || (PC[s] = new Path2D(s)); }
  function fl(ctx, s, c){ ctx.fillStyle = c; ctx.fill(P(s)); }
  function st(ctx, s, c, w){ ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = "round"; ctx.lineJoin = "round"; ctx.stroke(P(s)); }
  function el(ctx, x, y, a, b, r, c){ ctx.fillStyle = c; ctx.beginPath(); ctx.ellipse(x, y, a, b, r || 0, 0, TAU); ctx.fill(); }
  function vg(ctx, y0, y1, L){ return D.lin(ctx, 0, y0, 0, y1, L); }
  function oeil(ctx, x, y, r, iris){ el(ctx, x, y, r, r, 0, iris); el(ctx, x + r * 0.08, y, r * 0.58, r * 0.58, 0, "#17202c"); el(ctx, x - r * 0.25, y - r * 0.3, r * 0.22, r * 0.22, 0, "#ffffff"); }
  /* contours des corps, pour y répandre des points */
  F.CORPS = {
    gardon: ["M50 1 C40 -11 22 -20 2 -19 C-14 -18 -26 -9 -35 -4 L-35 4 C-26 10 -14 18 2 19 C22 20 40 12 50 4 Z", -35, -20, 50, 20],
    perche: ["M50 3 C42 -9 26 -21 6 -22 C-12 -22 -26 -12 -37 -5 L-37 5 C-24 13 -10 20 6 20 C26 19 42 13 50 7 Z", -37, -22, 50, 20],
    daphnie: ["M26 -31 C43 -22 45 3 31 21 C19 36 3 42 -8 40 L-24 55 L-17 35 C-33 18 -31 -12 -12 -28 C0 -38 15 -38 26 -31 Z", -31, -37, 42, 44],
    heron: ["M-9 -6 C-6 -17 8 -19 19 -12 C29 -5 37 6 44 17 C33 18 20 17 10 13 C-1 9 -11 4 -9 -6 Z", -10, -18, 44, 18]
  };
  var B = {};
  B.gardon = function(ctx, o){ var q = Math.sin((o.t || 0) * 7) * 0.16, R = "#cf5a3c";
    ctx.save(); ctx.translate(-33, 0); ctx.scale(1 - Math.abs(q), 1); fl(ctx, "M2 -4.5 C-6 -10 -13 -18 -20 -20 C-16 -9 -13 -4 -13 0 C-13 4 -16 9 -20 20 C-13 18 -6 10 2 4.5 Z", vg(ctx, -20, 20, [[0, "#b9583f"], [0.5, "#8a6a62"], [1, "#b9583f"]])); ctx.restore();
    fl(ctx, "M8 -18 L-3 -33 C-9 -31 -13 -25 -14 -16 Z", "#8b7f78"); fl(ctx, "M6 18 L-3 29 C-8 27 -10 22 -9 16 Z", R); fl(ctx, "M-16 14 L-26 23 C-29 19 -29 13 -28 8 Z", R);
    fl(ctx, F.CORPS.gardon[0], vg(ctx, -20, 20, [[0, "#4f718c"], [0.32, "#9bb4c4"], [0.62, "#dfe8ec"], [1, "#f6f8f6"]]));
    st(ctx, "M30 -13 C25 -5 25 6 30 13", "rgba(58,84,104,.55)", 1.6); st(ctx, "M24 -2 C8 1 -12 1 -33 0", "rgba(58,84,104,.35)", 1.1);
    for (var i = 0; i < 4; i++) st(ctx, ["M16 -11 q-4 4 0 8", "M5 -12 q-4 4 0 8", "M-6 -11 q-4 4 0 8", "M-16 -8 q-3 3 0 6"][i], "rgba(255,255,255,.55)", 1.2);
    fl(ctx, "M20 4 C12 5 7 9 5 14 C12 14 18 11 21 8 Z", "rgba(207,90,60,.85)"); oeil(ctx, 38.5, -4, 4.2, "#e0872f"); st(ctx, "M50 3 L45 4.5", "#3c566a", 1.4); };
  B.perche = function(ctx, o){ var q = Math.sin((o.t || 0) * 6) * 0.14, R = "#dd5f33";
    ctx.save(); ctx.translate(-35, 0); ctx.scale(1 - Math.abs(q), 1); fl(ctx, "M2 -5.5 C-5 -10 -10 -16 -17 -18 C-14 -8 -11 -4 -11 0 C-11 4 -14 8 -17 18 C-10 16 -5 10 2 5.5 Z", R); ctx.restore();
    fl(ctx, "M23 -18 L17 -33 L11 -30 L7 -35 L1 -30 L-4 -32 L-9 -20 Z", "#56694b"); fl(ctx, "M-11 -19 L-16 -29 C-22 -26 -26 -19 -27 -11 Z", "#8c8a4e"); fl(ctx, "M8 19 L-1 31 C-6 28 -8 23 -7 17 Z", R); fl(ctx, "M-14 16 L-23 25 C-27 21 -27 14 -26 9 Z", R);
    var p = P(F.CORPS.perche[0]); ctx.fillStyle = vg(ctx, -22, 20, [[0, "#4c6a3a"], [0.4, "#93a850"], [0.72, "#dfdfa6"], [1, "#f5f1da"]]); ctx.fill(p);
    ctx.save(); ctx.clip(p); ctx.globalAlpha *= 0.72; [[20, 3.4], [9, 4], [-3, 4], [-15, 3.4], [-26, 2.6]].forEach(function(z){ fl(ctx, "M" + (z[0] - z[1]) + " -24 L" + (z[0] + z[1]) + " -24 L" + (z[0] + 0.6) + " 9 L" + (z[0] - 0.6) + " 9 Z", "#2f4429"); }); ctx.restore();
    st(ctx, "M31 -13 C26 -4 26 7 31 13", "rgba(47,68,41,.6)", 1.7); fl(ctx, "M22 5 C13 6 7 10 5 15 C13 15 19 12 23 9 Z", "rgba(221,95,51,.85)"); oeil(ctx, 38, -4, 4.4, "#e3b13a"); st(ctx, "M50 5 L42 6.5", "#33472c", 1.6); };
  B.brochet = function(ctx, o){ var q = Math.sin((o.t || 0) * 5) * 0.14;
    ctx.save(); ctx.translate(-38, 0); ctx.scale(1 - Math.abs(q), 1); fl(ctx, "M2 -4 C-4 -7 -8 -12 -13 -13 C-11 -6 -8 -3 -8 0 C-8 3 -11 6 -13 13 C-8 12 -4 7 2 4 Z", "#9a7b3d"); ctx.restore();
    fl(ctx, "M-16 -9 L-24 -19 C-30 -17 -33 -11 -33 -5 Z", "#9a7b3d"); fl(ctx, "M-17 9 L-25 18 C-30 16 -33 10 -33 5 Z", "#9a7b3d"); fl(ctx, "M2 10 L-5 18 L-9 9 Z", "#9a7b3d");
    fl(ctx, "M50 0 C42 -3 36 -4 30 -7 C16 -12 -10 -12 -38 -4 L-38 4 C-14 11 12 12 28 8 C36 7 44 6 50 3 Z", vg(ctx, -12, 12, [[0, "#47602f"], [0.5, "#83944c"], [0.8, "#dcd9a4"], [1, "#f1edd2"]]));
    for (var i = 0; i < 13; i++) el(ctx, 18 - i * 4.2, i % 2 ? -4.4 : 0.6, 1.5, 0.95, 0, "rgba(240,238,190,.8)"); st(ctx, "M22 -8 C18 -2 18 3 22 8", "rgba(47,64,31,.6)", 1.3); st(ctx, "M50 1.6 L36 3", "#33472c", 1.3); oeil(ctx, 32.5, -3, 2.7, "#e3c13a"); };
  B.daphnie = function(ctx, o){ var a = Math.sin((o.t || 0) * 9) * 0.22;
    ctx.save(); ctx.translate(17, -25); ctx.rotate(a); st(ctx, "M0 0 C8 -9 16 -13 24 -14 M24 -14 L36 -21 M24 -14 L39 -12 M36 -21 L44 -29 M36 -21 L47 -22 M39 -12 L49 -14 M39 -12 L48 -5", "#a9713f", 2.4); ctx.restore();
    fl(ctx, F.CORPS.daphnie[0], D.rad(ctx, 6, -8, 4, 50, [[0, "rgba(255,247,232,.97)"], [0.65, "rgba(246,215,176,.96)"], [1, "rgba(219,161,104,.97)"]])); st(ctx, F.CORPS.daphnie[0], "#b57c46", 1.8);
    st(ctx, "M24 -13 C10 -20 -8 -14 -11 4 C-13 18 -7 28 0 34", "#7d9d4b", 5); st(ctx, "M20 0 L10 6 M21 7 L9 12 M19 14 L7 18", "rgba(169,113,63,.75)", 2); el(ctx, -17, 0, 6, 8, 0.2, "rgba(204,140,84,.5)"); oeil(ctx, 27, -20, 5.4, "#2b3442"); };
  /* héron debout, tourné vers la gauche ; cou : 0 dressé, 1 le bec plonge */
  B.heron = function(ctx, o){ var c = o.cou || 0, br = "#8a7a4d";
    st(ctx, "M5 11 L3 31 L5 50 M5 50 L-3 51 M5 50 L10 51.5", br, 1.9); st(ctx, "M13 13 L15 32 L13 50 M13 50 L5 51 M13 50 L18 51.5", "#a2915f", 1.9);
    fl(ctx, F.CORPS.heron[0], vg(ctx, -19, 18, [[0, "#b9c4d0"], [0.55, "#93a2b3"], [1, "#76879a"]]));
    fl(ctx, "M2 -9 C13 -13 28 -3 43 16.5 C29 17 11 14 4 5 C1 1 0 -5 2 -9 Z", "#7c8da1"); fl(ctx, "M27 8 C34 10 39 13 44 17 C36 18.5 28 17.5 22 16 Z", "#39465a"); st(ctx, "M9 -3 C19 0 27 6 34 12", "rgba(255,255,255,.35)", 1);
    st(ctx, "M-6 6 L-9 14 M-3 8 L-5 16 M0 10 L-1 17", "#dfe6ee", 1.3);
    ctx.save(); ctx.translate(-3, -5); ctx.rotate(-1.42 * c); ctx.translate(3, 5);
    fl(ctx, "M-9 -1 C-20 -10 -17 -21 -9 -27 C-5 -31 -6 -37 -12 -39 L-9 -46 C2 -44 4 -32 -3 -25 C-10 -19 -10 -14 3 -10 Z", D.lin(ctx, -16, 0, 4, 0, [[0, "#f2f5f8"], [0.6, "#d3dbe4"], [1, "#a9b6c4"]])); st(ctx, "M-11 -8 C-17 -14 -13 -20 -7 -25 M-6 -29 C-4 -32 -5 -35 -8 -37", "rgba(57,70,90,.5)", 0.9);
    fl(ctx, "M-17 -46 L-43 -42 L-17 -40.4 Z", D.lin(ctx, 0, -46, 0, -40, [[0, "#e9a93a"], [1, "#c9801f"]])); el(ctx, -12, -43.2, 7.2, 4.1, -0.06, "#f4f7fa"); fl(ctx, "M-17 -46 C-12 -49 -5 -48 -1 -44 C4 -43 9 -40 13 -34 C6 -38 0 -40 -5 -42 C-9 -44 -13 -45 -17 -46 Z", "#2a3546"); oeil(ctx, -14.6, -43.4, 1.7, "#f2c230"); ctx.restore(); };
  /* algues microscopiques : trois formes */
  B.algue = function(ctx, o){ var k = (o.k || 0) % 3, g = [[0, "#d3ee9c"], [0.55, "#7fbb4a"], [1, "#4a8431"]];
    if (k === 0){ el(ctx, 0, 0, 40, 40, 0, D.rad(ctx, -12, -14, 2, 46, g)); el(ctx, 8, 8, 11, 11, 0, "rgba(44,92,30,.55)"); }
    else if (k === 1){ fl(ctx, "M-50 0 C-30 -21 30 -21 50 0 C30 21 -30 21 -50 0 Z", vg(ctx, -18, 18, [[0, "#e6e79a"], [1, "#a48f35"]])); st(ctx, "M-38 0 L38 0 M-22 -11 L-22 11 M-8 -14 L-8 14 M8 -14 L8 14 M22 -11 L22 11", "rgba(108,88,24,.55)", 3); }
    else [-34, 0, 34].forEach(function(x){ el(ctx, x, Math.sin(x) * 5, 20, 20, 0, D.rad(ctx, x - 6, -7, 1, 23, g)); }); };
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
  /* buse qui plane, vue de dessous ; bat : amplitude des ailes */
  B.buse = function(ctx, o){ var b = 1 - 0.07 * (1 + Math.sin((o.t || 0) * 2.2)); [1, -1].forEach(function(s){ ctx.save(); ctx.scale(s * b, 1);
      fl(ctx, "M3 -12 C12 -19 24 -22 33 -19 L50 -21 L45 -16 L53 -14 L46 -11 L53 -7 L45 -6 L50 -1 L42 -2 C32 2 16 5 4 8 Z", D.lin(ctx, 0, -20, 8, 8, [[0, "#6d4a2c"], [0.55, "#9c7248"], [1, "#c9a67a"]])); fl(ctx, "M5 -5 C16 -11 27 -11 37 -9 C28 -3 16 1 5 3 Z", "rgba(243,228,203,.75)"); el(ctx, 34, -14, 3.6, 2.2, 0.2, "#4b3018"); st(ctx, "M12 3 L13 -2 M19 1.5 L20 -3 M26 -0.5 L27 -4", "rgba(75,48,24,.55)", 1); ctx.restore(); });
    fl(ctx, "M-5 14 L-13 33 C-6 37 6 37 13 33 L5 14 Z", vg(ctx, 14, 36, [[0, "#d8bc93"], [1, "#9c7248"]])); st(ctx, "M-10.5 29 C-4 32 4 32 10.5 29 M-9 24.5 C-4 27 4 27 9 24.5", "rgba(75,48,24,.6)", 1.2);
    fl(ctx, "M0 -26 C6 -25 8 -17 8 -8 C8 6 5 17 0 21 C-5 17 -8 6 -8 -8 C-8 -17 -6 -25 0 -26 Z", D.lin(ctx, -8, 0, 8, 0, [[0, "#e8d2ac"], [0.5, "#f6ead2"], [1, "#d3b588"]])); st(ctx, "M-4 -4 l1 3 M3 -6 l1 3 M-2 4 l1 3 M4 3 l-1 3 M0 -11 l0 3 M-4 -11 l0 2 M1 11 l0 3", "#7c5633", 1.5); fl(ctx, "M-5 -20 C-5 -28 5 -28 5 -20 C3 -17 -3 -17 -5 -20 Z", "#7c5633"); fl(ctx, "M-2 -26 L0 -31 L2 -26 Z", "#e2b33c"); };
  B.chene = function(ctx, o){ var t = o.t || 0; fl(ctx, "M-7 50 C-4 36 -5 22 -9 8 L-20 -4 L-15 -6 L-4 3 L-2 -12 L3 -12 L4 3 L16 -7 L20 -4 L8 10 C5 24 5 36 9 50 C5 48 -3 48 -7 50 Z", D.lin(ctx, -9, 0, 9, 0, [[0, "#8b6846"], [0.5, "#6b4d33"], [1, "#4a3422"]]));
    [[-26, -6, 17, "#3f7a34"], [26, -5, 17, "#35692d"], [0, -2, 17, "#3a7131"], [-32, -20, 15, "#4c8a3c"], [32, -19, 15, "#3f7a34"], [-15, -30, 18, "#5c9d45"], [16, -30, 18, "#4c8a3c"], [0, -40, 14, "#68aa4c"], [-3, -20, 18, "#56953f"], [-26, -31, 10, "#6bae4f"]].forEach(function(z, i){ var d = Math.sin(t * 1.1 + i) * 0.7; ctx.fillStyle = D.rad(ctx, z[0] - z[2] * 0.4 + d, z[1] - z[2] * 0.5, 1, z[2] * 1.5, [[0, D.shade(z[3], 0.28)], [0.6, z[3]], [1, D.shade(z[3], -0.18)]]); ctx.beginPath(); for (var a = 0; a < 9; a++){ var q = a / 9 * TAU + i; ctx.moveTo(z[0] + d, z[1]); ctx.arc(z[0] + d + Math.cos(q) * z[2] * 0.62, z[1] + Math.sin(q) * z[2] * 0.58, z[2] * 0.42, 0, TAU); } ctx.fill(); el(ctx, z[0] + d, z[1], z[2] * 0.74, z[2] * 0.7, 0, ctx.fillStyle); }); };
  B.chenille = function(ctx, o){ var t = (o.t || 0) * 2.6 + (o.k || 0), i, h = 10 + 9 * Math.sin(t); for (i = 0; i < 10; i++){ var u = i / 9, x = -42 + 82 * u, y = 14 - h * Math.sin(u * Math.PI) * 1.5; if (i !== 4 && i !== 5 && i !== 3) st(ctx, "M" + x.toFixed(1) + " " + (y + 8).toFixed(1) + " l0 7", "#6b7f2f", 3); el(ctx, x, y, 10, 10.5, 0, D.rad(ctx, x - 3, y - 4, 1, 12, [[0, "#dcef9f"], [0.6, "#a5cb58"], [1, "#74993a"]])); el(ctx, x, y + 2, 2, 2, 0, "rgba(255,255,255,.75)"); if (i === 9){ el(ctx, x + 6, y - 1, 8.6, 9, 0, "#8a5a2f"); oeil(ctx, x + 9, y - 3, 2.6, "#f3e7c8"); } } };
  B.mesange = function(ctx, o){ var s = Math.sin((o.t || 0) * 3) > 0.86 ? 0.12 : 0;
    st(ctx, "M0 20 L-1 33 M7 21 L7 33 M-1 33 L5 34 M7 33 L13 34", "#4c5d74", 2.4); fl(ctx, "M-14 0 L-53 13 L-50 21 L-12 15 Z", D.lin(ctx, -50, 0, -12, 0, [[0, "#33649c"], [1, "#5b8fc4"]]));
    fl(ctx, "M20 -20 C35 -12 34 10 17 21 C3 28 -14 23 -23 9 C-19 -6 0 -20 20 -20 Z", D.lin(ctx, 0, -18, 6, 25, [[0, "#f6de62"], [0.6, "#f0cb3c"], [1, "#d5a628"]])); fl(ctx, "M7 -13 C-8 -14 -26 1 -44 12 C-24 18 1 15 10 4 C13 -2 12 -9 7 -13 Z", D.lin(ctx, 0, -13, 0, 16, [[0, "#6fa3d4"], [1, "#33649c"]])); st(ctx, "M9 -2 C2 5 -8 8 -17 8", "#f5f8fb", 2.6);
    ctx.save(); ctx.translate(20, -22); ctx.rotate(s); el(ctx, 0, 0, 15, 14, 0, "#fbfcfd"); ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, 15, 14, 0, 0, TAU); ctx.clip(); fl(ctx, "M-18 -5 C-8 -7 6 -8 18 -6 L18 -20 L-18 -20 Z", "#3f7bb8"); ctx.restore(); st(ctx, "M-14 -1.5 L15 -2.5", "#22304a", 2.8); st(ctx, "M9 9 C3 14 -8 13 -14 6", "#22304a", 3.4); fl(ctx, "M14 -4 L22 -0.5 L14 2.5 Z", "#2d3a4e"); el(ctx, 7, -2.2, 2.7, 2.7, 0, "#141c28"); el(ctx, 6.2, -3.1, 0.8, 0.8, 0, "#ffffff"); ctx.restore(); };
  F.dess = function(ctx, n, x, y, s, o){ o = o || {}; D.raw(ctx, function(){ ctx.save(); if (o.al != null) ctx.globalAlpha *= o.al; ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot); ctx.scale(s / 100 * (o.f || 1), s / 100); B[n](ctx, o); ctx.restore(); }); };
  F.noms = Object.keys(B);
  /* n points (partie entière pleine, dernier point à la transparence du reste) dans un rectangle, suite régulière : les points déjà posés ne bougent pas */
  F.pts = function(ctx, x, y, w, h, n, r, col){ var m = Math.floor(n + 1e-9), i, f = n - m; ctx.fillStyle = col; ctx.beginPath(); for (i = 1; i <= m; i++){ var a = x + w * ((0.5 + i * 0.7548776662) % 1), b = y + h * ((0.5 + i * 0.569840291) % 1); ctx.moveTo(a + r, b); ctx.arc(a, b, r, 0, TAU); } ctx.fill();
    if (f > 0.02){ ctx.save(); ctx.globalAlpha *= f; ctx.beginPath(); ctx.arc(x + w * ((0.5 + i * 0.7548776662) % 1), y + h * ((0.5 + i * 0.569840291) % 1), r, 0, TAU); ctx.fill(); ctx.restore(); } };
  /* exactement n points dans un disque (échantillon) */
  var DQ = [[0.14, -0.1]];   /* le premier point tombe près du centre ; les 40 suivants s'en écartent */
  F.disque = function(ctx, x, y, R, n, r, col){ var i, m = Math.floor(n + 1e-9); for (i = DQ.k || 1; DQ.length < Math.min(2601, m + 1); i++){ var a = 2 * ((0.31 + i * 0.7548776662) % 1) - 1, b = 2 * ((0.44 + i * 0.569840291) % 1) - 1; if (a * a + b * b < 1 && (DQ.length > 40 || Math.hypot(a - 0.14, b + 0.1) > 0.3)) DQ.push([a, b]); DQ.k = i + 1; }
    m = Math.min(m, 2600); ctx.fillStyle = col; ctx.beginPath(); for (i = 0; i < m; i++){ ctx.moveTo(x + DQ[i][0] * R + r, y + DQ[i][1] * R); ctx.arc(x + DQ[i][0] * R, y + DQ[i][1] * R, r, 0, TAU); } ctx.fill(); if (n - m > 0.02 && m < 2600){ ctx.save(); ctx.globalAlpha *= n - m; ctx.beginPath(); ctx.arc(x + DQ[m][0] * R, y + DQ[m][1] * R, r, 0, TAU); ctx.fill(); ctx.restore(); } };
  /* points dans le corps : dens = points par px² d'écran */
  F.points = function(ctx, n, x, y, s, dens, r, col, o){ var C = F.CORPS[n], k = s / 100, w = (C[3] - C[1]) * k, h = (C[4] - C[2]) * k; o = o || {}; D.raw(ctx, function(){ ctx.save(); ctx.translate(x, y); if (o.rot) ctx.rotate(o.rot); ctx.scale((o.f || 1) * k, k); ctx.clip(P(C[0])); ctx.scale(1 / k, 1 / k); F.pts(ctx, C[1] * k, C[2] * k, w, h, Math.min(2600, dens * w * h), r, col); ctx.restore(); }); };
  return F;
})();
/* refonte vague 8 (31/12/2026) : mille grains d'énergie dans l'herbe ; le flux se rétrécit d'un étage à l'autre (chaleur, déchets, restes), un seul grain arrive à la buse */
var FA = D.FA, RG = "#c8372d", BR = "#8a5a2c", FOOT = 7140;   /* terrain de football : 105 m × 68 m */
var NIV = [{e: "herbe", n: "Producteurs", le: "L'herbe"}, {e: "criquet", n: "Consommateur I", le: "Le criquet", du: "du criquet"}, {e: "grenouille", n: "Consommateur II", le: "La grenouille", du: "de la grenouille"}, {e: "buse", n: "Consommateur III", le: "La buse", du: "de la buse"}];
SFA.sim({
  id: "b3-c02-pyramide-energie", ch: "c02", tag: "Classique · tombe souvent",
  titre: "Pyramide énergétique : où passe l'énergie ?",
  resume: "Mille grains d'énergie dans l'herbe, un seul dans la buse : suis le flux qui se rétrécit à chaque étage.",
  but: "Glisse le bord du flux pour changer le rendement d'un transfert, clique un animal pour lire ce qu'il reçoit. Règle aussi le Soleil et la part captée par l'herbe, puis lis la surface de prairie qu'il faudrait pour nourrir un humain placé à ce niveau.",
  aRetenir: "Les producteurs ne captent qu'une petite part de la lumière (de l'ordre de 1 % ou moins). À chaque transfert, environ 10 % seulement de l'énergie passe au niveau suivant : le reste est perdu en chaleur (respiration), en déchets et en parties non mangées. L'énergie ne se recycle pas : les chaînes alimentaires dépassent rarement 4 ou 5 maillons.",
  piege: "Les « 10 % » sont un ordre de grandeur : de 5 à 20 % selon les milieux. Et l'énergie « perdue » ne disparaît pas : la chaleur se disperse, les déchets et les restes nourrissent les décomposeurs.",
  build: function(k, S){
    var c = k.canvas(620, {studio: true}), V = D.view(c, 620), tick = D.clock(), G = {}, TF = 24.5;
    var st = {sol: 3600, cap: 0.5, eta: 0.1, lev: 3, p: [1, 1, 1, 1], per: 1, surf: 1, T: 0, drag: null};
    var s1 = k.slider("Énergie solaire reçue", 1000, 8000, 200, 3600, "MJ/m²/an", function(v){ stop(); st.sol = v; });
    var s2 = k.slider("Part captée par les producteurs", 0.2, 2, 0.1, 0.5, "%", function(v){ stop(); st.cap = v; });
    var s3 = k.slider("Rendement d'un transfert", 5, 20, 1, 10, "%", function(v){ stop(); st.eta = v / 100; });
    var sg = k.seg("Humain placé au niveau", [[1, "Consommateur I"], [2, "Consommateur II"], [3, "Consommateur III"]], 3, function(v){ stop(); st.lev = +v; });
    var demo = D.demo(k, start);
    var ro = k.readouts(["Producteurs", "Consommateur III", "Perdu en route", "Surface pour un humain (10 MJ/jour)"]), nt = D.note(k);
    function stop(){ if (demo.on){ demo.stop(); st.lev = 3; sg.set(3); } st.p = [1, 1, 1, 1]; st.per = 1; st.surf = 1; }
    function start(){ st.sol = 3600; st.cap = 0.5; st.eta = 0.1; s1.set(3600); s2.set(0.5); s3.set(10); drive(0); }
    function drive(t){ st.p = [D.ease(D.u(t, 0.2, 1.6)), D.ease(D.u(t, 3.2, 4.3)), D.ease(D.u(t, 6.1, 7)), D.ease(D.u(t, 8.6, 9.4))]; st.per = D.u(t, 3.6, 4.4); st.surf = D.u(t, 16.4, 16.9); var l = t < 16.4 ? t < 6.8 ? 1 : t < 9.3 ? 2 : 3 : t < 20.2 ? 3 : 1; if (l !== st.lev){ st.lev = l; sg.set(l); } }
    function titre(t){ return D.titre(t, [[0, "Où passe l'énergie ?", ["1 000 grains d'énergie dans l'herbe : combien pour la buse ?", "1 000 grains dans l'herbe : et la buse ?"]],
      [1.7, "L'herbe : 1 000 grains", ["elle ne capte que 0,5 % de l'énergie du Soleil", "0,5 % de l'énergie du Soleil"]],
      [4.2, "Le criquet : 100 grains", ["90 % perdus : chaleur, déchets, restes non mangés", "90 % perdus : chaleur, déchets, restes"]],
      [6.9, "La grenouille : 10 grains", ["de nouveau, 10 % seulement passent", "de nouveau 10 % seulement"]],
      [9.3, [["La buse : 1 grain sur 1 000", RG]], ["18 kJ sur 18 000 : 99,9 % de l'énergie perdue en route", "99,9 % de l'énergie perdue en route"]],
      [13, "Où sont les 999 autres ?", ["en chaleur, ou chez les décomposeurs : pas de retour", "en chaleur ou chez les décomposeurs"]],
      [16.4, [["Manger comme la buse : 20,3 ha", RG]], ["de prairie pour un humain, soit 28 terrains de football", "de prairie, soit 28 terrains de foot"]],
      [20.2, [["Manger comme le criquet : 0,2 ha", D.GREEN]], ["s'il mange des plantes : 100 fois moins de prairie", "il mange des plantes : 100 fois moins"]]]); }
    function gr(n){ return D.nz(n, n >= 100 ? 0 : n >= 1 ? 1 : 3); }
    function kj(v){ return D.nz(v, v >= 100 ? 0 : v >= 10 ? 1 : v >= 1 ? 2 : 3) + " kJ"; }
    function pct(v){ return (Math.abs(v * 100 - Math.round(v * 100)) > 1e-6 ? "≈ " : "") + D.nz(v, 2) + " %"; }
    function ha(a){ return a >= 1e6 ? D.nz(a / 1e6, 2) + " km²" : a >= 1e4 ? D.nz(a / 1e4, 1) + " ha" : a >= 1e3 ? D.nz(a / 1e4, 2) + " ha" : D.fx(a, 0) + " m²"; }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), po = G.po && Math.hypot(p.x - G.po[0], p.y - G.po[1]) < 20, h = 0; for (var i = 1; i < 4; i++) if (Math.abs(p.y - G.y[i]) < 40 && !po) h = i; if (p.x > G.cx + 14 && p.x < G.lx - 6) h = 0;
      if (type === "move"){ c.cv.style.cursor = po ? "ew-resize" : h ? "pointer" : "default"; return; }
      if (type === "down"){ if (po){ stop(); st.drag = [p.x, st.eta]; } else if (h){ stop(); st.lev = h; sg.set(h); } }
      if (type === "drag" && st.drag){ st.eta = Math.round(D.clamp(st.drag[1] + 2 * (p.x - st.drag[0]) / G.w0, 0.05, 0.2) * 100) / 100; s3.set(Math.round(st.eta * 100)); }
      if (type === "up") st.drag = null; k.redraw(); });
    function hz(a, b){ var s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return s - Math.floor(s); }
    /* n grains rangés par colonnes de dix, centrés en cx ; le dernier est réduit à la fraction qui reste */
    function bloc(ctx, cx, yb, pas, n, col){ var m = Math.floor(n + 1e-6), f = n - m, nc = Math.max(1, Math.ceil(n / 10 - 1e-6)), x0 = cx - (nc - 1) / 2 * pas, r = pas * 0.41, i; if (nc === 1) yb -= (10 - Math.ceil(n - 1e-6)) / 2 * pas; ctx.fillStyle = col; ctx.beginPath(); for (i = 0; i < m; i++){ var x = x0 + Math.floor(i / 10) * pas, y = yb - (i % 10 + 0.5) * pas; ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, 6.2832); } if (f > 0.004){ x = x0 + Math.floor(m / 10) * pas; y = yb - (m % 10 + 0.5) * pas; ctx.moveTo(x + r, y); ctx.arc(x, y, r * Math.sqrt(f), 0, 6.2832); } ctx.fill(); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, T = st.T, dk = D.dk(ctx), e = st.eta, E0 = st.sol * 10 * st.cap, E = [E0, E0 * e, E0 * e * e, E0 * e * e * e], N = [1000, 1000 * e, 1000 * e * e, 1000 * e * e * e], i, vu = [!on || t >= 1.7, !on || t >= 4.2, !on || t >= 6.9, !on || t >= 9.3], L = st.lev, besoin = 3650000, A = besoin / E[L], perdu = 100 * (1 - e * e * e);
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2]); }
      else { var pl = 100 * (1 - N[L] / 1000); D.head(ctx, W, [[NIV[L].le + " : " + gr(N[L]) + (N[L] >= 2 ? " grains" : " grain") + " sur 1 000", L === 3 ? RG : D.INK]], [kj(E[L]) + " sur " + kj(E0).replace(" kJ", "") + " : " + pct(pl) + " de l'énergie perdue en route", pct(pl) + " de l'énergie perdue en route"]); }
      /* géométrie : largeur du flux proportionnelle à l'énergie */
      var y0 = 90, hs = 438, sol = 488, w0 = mob ? W - 73 : Math.min(440, W - 100), cx = mob ? 19 + w0 / 2 : W * 0.47, pas = w0 / 100, bh = pas * 10, Y = [sol - bh / 2, 352, 262, 174], lx = cx + w0 * 0.1 + (mob ? 22 : 34), xr = mob ? W - 29 : W - 63, xa = mob ? 66 : cx * 0.42, ta = mob ? 92 : 122; G.w0 = w0; G.cx = cx; G.y = Y; G.lx = lx;   /* xr : bord gauche du faisceau de lumière, à droite des valeurs */
      var lp = D.tw(ctx, "90 % perdus", 13.5, 800), lc = D.tw(ctx, "chaleur", 13.5, 800), ligne = lx + lp + 8 + lc < xr - 5, xc = ligne ? lx + lp + 8 : lx, MOTS = [], my = [Y[1] + 40, Y[1] + (ligne ? 40 : 57)], md = Y[1] + 50; if (st.per > 0) MOTS = [[lx, my[0] - 7, lx + lp, my[0] + 7], [xc, my[1] - 7, xc + lc, my[1] + 7], [22, md - 7, 22 + D.tw(ctx, "déchets, restes", 13.5, 800), md + 7]];   /* mots au pied de la pyramide : 10 px libres autour */
      function libre(x, y){ var m = 1e9; MOTS.forEach(function(r){ m = Math.min(m, Math.hypot(Math.max(r[0] - x, 0, x - r[2]), Math.max(r[1] - y, 0, y - r[3]))); }); return D.clamp((m - 11) / 7, 0, 1); }
      D.card(ctx, 10, y0, W - 20, hs);
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, 10, y0, W - 20, hs, 12); ctx.clip();
        ctx.fillStyle = D.lin(ctx, 0, y0, 0, sol, dk ? [[0, "#16243a"], [1, "#1f3a52"]] : [[0, "#f6fbfe"], [1, "#e4f1f7"]]); ctx.fillRect(10, y0, W, hs);
        /* Soleil et lumière */
        var sx = W - 36.5, sy = y0 + 30, i; ctx.fillStyle = D.lin(ctx, 0, sy, 0, sol - bh, [[0, "rgba(255,208,70,0)"], [0.09, dk ? "rgba(255,214,90,.26)" : "rgba(255,208,70,.40)"], [1, "rgba(255,208,70,.05)"]]); ctx.beginPath(); ctx.moveTo(xr, sy); ctx.lineTo(W - 10, sy); ctx.lineTo(W - 10, sol - bh); ctx.lineTo(xr, sol - bh); ctx.closePath(); ctx.fill();
        for (i = 0; i < 26; i++){ var ul = (T * 0.28 + hz(i, 21)) % 1, bx = D.lerp(xr + 4, W - 14, hz(i, 22)); ctx.globalAlpha = Math.min(1, ul * 6, (1 - ul) * 5) * 0.85; D.disc(ctx, bx, D.lerp(sy + 24, sol - bh, ul), 1.8, "#f0a91e"); } ctx.globalAlpha = 1;
        for (i = 0; i < 12; i++){ var a = i / 12 * 6.2832 + T * 0.12, r1 = 19, r2 = 24 + 2 * Math.sin(T * 2 + i); D.line(ctx, [[sx + r1 * Math.cos(a), sy + r1 * Math.sin(a)], [sx + r2 * Math.cos(a), sy + r2 * Math.sin(a)]], "#f0a91e", 2.4); } D.disc(ctx, sx, sy, 15, D.rad(ctx, sx - 4, sy - 5, 1, 19, [[0, "#fff0a8"], [0.6, "#ffcf3d"], [1, "#f0a91e"]]));
        /* sol */
        ctx.fillStyle = D.lin(ctx, 0, sol, 0, y0 + hs, dk ? [[0, "#4d3b26"], [1, "#35291b"]] : [[0, "#d9c39c"], [1, "#c3a675"]]); ctx.fillRect(10, sol, W, 60); ctx.restore(); });
      var ng = Math.round((W - 24) / 21); D.raw(ctx, function(){ ctx.save(); D.rr(ctx, 10, y0, W - 20, sol + 2 - y0, 0); ctx.clip(); }); for (i = 0; i < ng; i++) FA.dess(ctx, "herbe", 22 + i * (W - 44) / (ng - 1), sol - bh * 0.5 - 6 + i % 2 * 5, bh + 34 + i * 7 % 12, {t: T, k: i, al: 0.25 + 0.75 * st.p[0]}); ctx.restore();
      /* flux entre deux étages */
      var HB = N.map(function(q){ return q >= 10 ? bh : Math.ceil(q - 1e-6) * pas; }), haut = [sol - bh, Y[1] - HB[1] / 2, Y[2] - HB[2] / 2], bas = [sol, Y[1] + HB[1] / 2, Y[2] + HB[2] / 2, Y[3] + HB[3] / 2 + 2], or = dk ? "#ffd34d" : "#eda50c";
      D.raw(ctx, function(){ var i, j; ctx.fillStyle = dk ? "rgba(20,32,30,.72)" : "rgba(96,62,8,.88)"; D.rr(ctx, cx - w0 / 2 - 4, sol - bh - 4, w0 + 8, bh + 6, 5); ctx.fill();
        for (i = 0; i < 3; i++){ var q = st.p[i + 1], a = w0 * N[i] / 2000, b = Math.max(0.6, w0 * N[i + 1] / 2000), y1 = haut[i] - (i ? 0 : 4), y2 = bas[i + 1], hh = y1 - y2, ka = i ? 0.5 : 0.3, kb = i ? 0.35 : 0.08; if (q <= 0) continue; ctx.save(); ctx.globalAlpha = q; ctx.beginPath(); ctx.moveTo(cx - a, y1); ctx.bezierCurveTo(cx - a, y1 - hh * ka, cx - b, y1 - hh * kb, cx - b, y2); ctx.lineTo(cx + b, y2); ctx.bezierCurveTo(cx + b, y1 - hh * kb, cx + a, y1 - hh * ka, cx + a, y1); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, y1, 0, y2, [[0, dk ? "rgba(255,205,70,.55)" : "rgba(247,183,38,.62)"], [1, dk ? "rgba(255,205,70,.8)" : "rgba(240,165,20,.85)"]]); ctx.fill();
          /* grains en route : une part e passe, le reste part en chaleur (à droite) ou en déchets et restes (à gauche) */
          var M = [84, 26, 9][i], v = 0.3; for (j = 0; j < M; j++){ var z = T * v + hz(j, i) * 7, cy = Math.floor(z), u = z - cy, r0 = hz(j + cy * 1.37, i + 3), passe = hz(j + cy * 2.11, i + 9) < e, dl, r2 = hz(j, cy + i * 5), xs = cx + (r0 - 0.5) * 2 * Math.max(a, 3), x, y, col, al;
            if (!passe && !i && j % 2) continue;
            if (passe){ var g = D.ease(u); x = D.lerp(xs, cx + (r2 - 0.5) * 2 * b, Math.min(1, g * 1.5)); y = D.lerp(y1, y2, g); col = or; al = 1; }
            else if (r2 < 0.5){ var d = i ? mob ? 10 + 14 * r0 : 16 + 30 * r0 : 0; x = i ? cx + a + d * Math.min(1, u * 2) : cx + Math.abs(xs - cx) * (1 - 0.12 * u) + 16; y = y1 - u * (hh * 0.75) + Math.sin(u * 9 + j) * 3; x += Math.sin(u * 12 + j) * 2.4; col = u > 0.14 ? "#e5502f" : or; al = 1 - D.u(u, 0.55, 1); }
            else { x = i ? cx - a - (8 + 22 * r0) * Math.min(1, u * 2) : cx - Math.abs(xs - cx) * (1 + 0.05 * u) - 10; y = i ? y1 + 60 * u * u : y1 - 34 * Math.sin(Math.min(1, u * 1.25) * 3.1416) + (u > 0.8 ? (u - 0.8) * 5 * bh : 0); col = u > 0.14 ? BR : or; al = 1 - D.u(u, 0.7, 1); if (dk && col === BR) col = "#c58a52"; }
            dl = i || passe ? 1 : libre(x, y); if (al * dl < 0.03) continue; ctx.globalAlpha = q * al * dl; D.disc(ctx, x, y, Math.max(1.5, pas * 0.5), col); }
          /* chaleur : petites ondes qui montent */
          if (st.per > 0) for (j = 0; j < 3; j++){ var xx = i ? cx + a + 12 + j * 7 : ligne ? lx + 20 + j * 9 : lx + lc + 16 + j * 9, yy = i ? y1 + 4 : ligne ? y1 - 6 : y1 - 10, ph = (T * 0.6 + j * 0.3) % 1; ctx.globalAlpha = q * st.per * (1 - ph) * 0.9; ctx.strokeStyle = "#e5502f"; ctx.lineWidth = 2; ctx.lineCap = "round"; ctx.beginPath(); for (var m = 0; m <= 8; m++) ctx.lineTo(xx + Math.sin(m * 1.1) * 2.4, yy - ph * 16 - m * 2.2); ctx.stroke(); }
          ctx.restore(); }
        /* grains reçus par chaque étage */
        ctx.save(); ctx.globalAlpha = st.p[0]; bloc(ctx, cx, sol, pas, 1000, "#ffd34d"); ctx.restore();
        for (i = 1; i < 4; i++) if (st.p[i] > 0){ var ww = Math.max(pas, w0 * Math.ceil(N[i] / 10 - 1e-6) / 100), hb = HB[i]; ctx.save(); ctx.globalAlpha = st.p[i]; ctx.shadowColor = "rgba(255,190,40,.9)"; ctx.shadowBlur = 9; ctx.fillStyle = dk ? "#2b2412" : "#5e3d06"; D.rr(ctx, cx - ww / 2 - 3.5, Y[i] - hb / 2 - 3.5, ww + 7, hb + 7, 4); ctx.fill(); ctx.restore(); ctx.save(); ctx.globalAlpha = st.p[i]; bloc(ctx, cx, Y[i] + bh / 2, pas, N[i], "#ffd34d"); ctx.restore(); } });
      /* animaux et valeurs */
      for (i = 1; i < 4; i++){ var se = i === L && (!on || t >= 16.4), ya = Y[i] + (i === 2 ? 2 : i === 1 ? -2 : -4); if (se) D.raw(ctx, function(){ D.rr(ctx, 16, Y[i] - 41, cx - w0 * 0.1 - 20 - (mob ? 0 : 14), 80, 12); ctx.fillStyle = dk ? "rgba(110,170,240,.16)" : "rgba(26,95,168,.09)"; ctx.fill(); ctx.strokeStyle = dk ? "#6fa8e6" : D.BLUE; ctx.lineWidth = 1.8; ctx.stroke(); }); FA.dess(ctx, NIV[i].e, xa, ya, ta * (i === 2 ? 0.72 : i === 3 ? 0.86 : 0.78), {t: T, al: 0.3 + 0.7 * st.p[i]});
        var mx = xr - 6 - lx; D.fit(ctx, [NIV[i].n], lx, Y[i] - 21, mx, {s: 13, w: 700, a: "left", c: D.MUT}); D.fit(ctx, vu[i] ? gr(N[i]) + (N[i] >= 2 ? " grains" : " grain") : "?", lx, Y[i], mx, {s: mob ? 18 : 21, w: 800, a: "left", c: vu[i] ? i === 3 ? RG : D.INK : D.MUT}); if (vu[i]) D.fit(ctx, kj(E[i]), lx, Y[i] + 20, mx, {s: 14.5, w: 700, a: "left", c: D.MUT}); }
      var pp = D.nz(100 * (1 - e), 0) + " % perdus"; if (st.per > 0){ ctx.save(); ctx.globalAlpha = st.per; for (i = 0; i < 3; i++) if (vu[i + 1]) D.T(ctx, pp, lx, i ? (Y[i] + Y[i + 1]) / 2 : my[0], {s: 13.5, w: 800, a: "left", c: RG}); D.T(ctx, "chaleur", xc, my[1], {s: 13.5, w: 800, a: "left", c: "#c2431f"}); D.T(ctx, "déchets, restes", 22, md, {s: 13.5, w: 800, a: "left", c: BR}); ctx.restore(); }
      D.tag(ctx, "Soleil : " + D.fx(st.sol * 1000, 0) + " kJ", W - 68, y0 + 20, {s: 12.8, a: "right", c: D.OTX});
      D.fit(ctx, vu[0] ? ["Herbe : 1 000 grains, soit " + kj(E0), "1 000 grains = " + kj(E0)] : ["Producteurs : ?"], 22, sol + 20, W - 44 - (mob ? 112 : 130), {s: mob ? 15 : 16, w: 800, a: "left"}); if (vu[0]) D.T(ctx, "1 grain = " + D.nz(E0 / 1000, 1) + " kJ", W - 22, sol + 20, {s: 13.2, w: 700, a: "right"});
      /* poignée : bord du flux */
      G.po = [cx + w0 * e / 2 + 13, Y[1]]; if (!on){ if (!st.drag) D.appel(ctx, G.po[0], G.po[1], 8, D.BLUE, T); D.dot(ctx, G.po[0], G.po[1], D.BLUE, 7); }
      /* surface de prairie */
      var y3 = y0 + hs + 8, n = A / FOOT, xt = mob ? 22 : 190, sv = st.surf; D.card(ctx, 10, y3, W - 20, 612 - y3);
      if (sv > 0){ ctx.save(); ctx.globalAlpha = sv; D.fit(ctx, ["Un humain (10 MJ/jour) au niveau " + NIV[L].du + " :", "Un humain au niveau " + NIV[L].du + " :"], 22, y3 + 17, W - 44, {s: 13.5, w: 700, a: "left"});
        var cm = n > 28.5 ? 0 : Math.min(28, Math.ceil(n - 1e-9)), pc = mob ? 14 : 18, pl2 = pc * 0.68, xi = W - 24 - 14 * pc * (mob ? 0.62 : 1); if (mob){ pc *= 0.62; pl2 = pc * 0.9; xi = W - 24 - 14 * pc; }
        D.raw(ctx, function(){ for (var j = 0; j < cm; j++){ var x = xi + j % 14 * pc, y = y3 + 33 + Math.floor(j / 14) * (pl2 + 3), f = Math.min(1, n - j); if (f < 1){ ctx.strokeStyle = dk ? "#6d9a62" : "#8db981"; ctx.lineWidth = 1; ctx.strokeRect(x + 0.5, y + 0.5, pc - 3, pl2 - 1); } ctx.fillStyle = "#4f9a3c"; ctx.fillRect(x, y, (pc - 2) * f, pl2); if (!mob && f === 1){ ctx.strokeStyle = "rgba(255,255,255,.85)"; ctx.lineWidth = 0.9; ctx.strokeRect(x + 1.5, y + 1.5, pc - 5, pl2 - 3); ctx.beginPath(); ctx.moveTo(x + (pc - 2) / 2, y + 1.5); ctx.lineTo(x + (pc - 2) / 2, y + pl2 - 1.5); ctx.stroke(); } } });
        D.fit(ctx, ["≈ " + ha(A) + " de prairie", "≈ " + ha(A)], 22, y3 + 39, cm ? xi - 34 : W - 44, {s: 19, w: 800, a: "left", c: L === 3 ? RG : L === 1 ? D.GREEN : D.OTX}); var ter = "≈ " + (n >= 28.5 ? D.fx(n, 0) : D.nz(n, n >= 10 ? 0 : n >= 1 ? 1 : 2)) + (n >= 2 ? " terrains" : " terrain") + " de foot"; D.fit(ctx, ["soit " + ter + "ball", "soit " + ter, ter], 22, y3 + 61, cm ? xi - 30 : W - 44, {s: 13.2, w: 700, a: "left", c: D.MUT}); ctx.restore(); }
      else { D.perso(ctx, 44, y3 + 27, 11, "#5b6f8c"); D.fit(ctx, ["Un humain a besoin de 10 MJ par jour"], 78, y3 + 28, W - 100, {s: 14.5, w: 800, a: "left"}); D.fit(ctx, ["quelle surface de prairie, selon ce qu'il mange ?", "quelle surface de prairie pour lui ?"], 78, y3 + 50, W - 100, {s: 13.5, w: 700, a: "left", c: D.MUT}); }
      V.end();
      ro.set(0, vu[0] ? kj(E0) + "/m²/an" : "?"); ro.set(1, vu[3] ? kj(E[3]) + "/m²/an" : "?"); ro.set(2, vu[3] ? pct(perdu) : "?"); ro.set(3, !on || t >= 16.4 ? "≈ " + ha(A) : "?");
      var fin = " Énergies par m² et par an ; la largeur du flux est proportionnelle à l'énergie. Rendement identique à chaque transfert, valeurs d'exemple.";
      if (on && t < 16.4) nt((t < 9.3 ? "Chaque étage ne reçoit que l'énergie contenue dans ce qu'il mange." : "L'énergie perdue ne disparaît pas : la chaleur se disperse, les déchets et les restes nourrissent les décomposeurs. Mais elle ne revient jamais aux plantes.") + fin);
      else nt((A > 1e6 ? "Plus d'un km² de prairie pour un seul individu : voilà pourquoi les grands carnivores sont rares." : A > 1e5 ? "Plus de 10 hectares de prairie pour un seul individu : le sommet de la chaîne est toujours peu nombreux." : "Plus on mange bas dans la chaîne, plus la surface nécessaire est petite.") + fin, "ok");
    }
    start(); k.draw(render);
    k.loop(function(){ var dt = tick(); st.T += dt; if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); } render(); }).play();
  }
});
})();
/* </v8 b3-c02-pyramide-energie> */

/* ===== 2 · Pyramides de nombre, de biomasse, d'énergie ===== */
/* <v8 b3-c02-pyramides> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : on compte, on pèse, puis on mesure l'énergie de trois milieux ; la pyramide se construit étage par étage, en volume, et tourne à la souris */
var FA = D.FA /* défini plus haut dans ce fichier, avec b3-c02-pyramide-energie */, COL = ["#5fa544", "#e0ae35", "#dd7a3a", "#b04a3c"], RG = "#c8372d";
/* e : dessin ; n : pluriel, u : au singulier ; N : nombre ; m : masse d'un individu (g) et son texte ; E : énergie reçue en un an (MJ) */
var MIL = {
  p: {nom: "un pré de 1 000 m²", lv: [{e: "herbe", n: "touffes d'herbe", c: "herbe", u: "1 touffe", N: 20000, m: 25, mt: "25 g", E: 10000}, {e: "criquet", n: "criquets", u: "1 criquet", N: 5000, m: 1, mt: "1 g", E: 1000}, {e: "grenouille", n: "grenouilles", u: "1 grenouille", N: 50, m: 20, mt: "20 g", E: 100}, {e: "couleuvre", n: "couleuvres", u: "1 couleuvre", N: 2, m: 100, mt: "100 g", E: 10}]},
  f: {nom: "un bois de 10 chênes", lv: [{e: "chene", n: "chênes", u: "1 chêne", N: 10, m: 5e6, mt: "5 t", E: 40000}, {e: "chenille", n: "chenilles", u: "1 chenille", N: 20000, m: 0.2, mt: "0,2 g", E: 400}, {e: "mesange", n: "mésanges", u: "1 mésange", N: 10, m: 10, mt: "10 g", E: 20}]},
  o: {nom: "un lac, sur 1 000 m²", lv: [{e: "algue", n: "algues du plancton", c: "algues", u: "1 algue", N: 1.2e13, m: 1e-9, mt: "1 ng", E: 3500}, {e: "daphnie", n: "daphnies", u: "1 daphnie", N: 3e7, m: 0.001, mt: "1 mg", E: 1000}, {e: "gardon", n: "gardons", u: "1 gardon", N: 100, m: 50, mt: "50 g", E: 100}, {e: "brochet", n: "brochet", u: "1 brochet", N: 1, m: 2000, mt: "2 kg", E: 20}]}
};
SFA.sim({
  id: "b3-c02-pyramides", ch: "c02", tag: "Comparaison",
  titre: "Trois pyramides, trois histoires",
  resume: "On compte, on pèse, on mesure l'énergie : quelles pyramides peuvent se renverser, et laquelle jamais ?",
  but: "Choisis un milieu et une pyramide : nombre, biomasse ou énergie. Fais tourner la pyramide à la souris ou au doigt, clique un être vivant ou un étage pour voir son calcul. Repère les pyramides inversées.",
  aRetenir: "La pyramide d'énergie (énergie reçue en un an) est toujours « droite » : en un an, un niveau ne peut pas recevoir plus d'énergie que n'en a reçu celui qu'il mange. Les pyramides de nombre et de biomasse sont des photographies à un instant donné : elles peuvent être inversées. Un arbre porte des milliers de chenilles ; le plancton végétal, vite renouvelé, pèse parfois moins que ceux qui le mangent.",
  piege: "Pyramide de nombre ≠ pyramide d'énergie : quelques arbres portent des milliers de chenilles, mais l'énergie reste bien plus grande au niveau des arbres. Compter ne dit rien de la taille : un chêne et une chenille comptent chacun pour un.",
  build: function(k, S){
    var c = k.canvas(610, {studio: true}), V = D.view(c, 610), tick = D.clock(), G = {}, TF = 29.5;
    /* démo : début, milieu, pyramide, moment de la réponse */
    var PH = [[0, "p", "n", 4.3], [7.4, "f", "n", 9.5], [13.2, "f", "b", 15.3], [18.4, "o", "b", 20.6], [23.8, "o", "e", 25.7]];
    var st = {eco: "p", typ: "n", g: [1, 1, 1, 1], de: null, m: 1, psi: 0.6, tourne: true, sel: -1, T: 0, drag: null, fond: 1, ph: null, t0: 0};
    var sg1 = k.seg("Milieu", [["p", "Pré"], ["f", "Chênes"], ["o", "Lac (plancton)"]], "p", function(v){ stop(); change(v, st.typ); });
    var sg2 = k.seg("Pyramide", [["n", "Nombre"], ["b", "Biomasse"], ["e", "Énergie"]], "n", function(v){ stop(); change(st.eco, v); });
    var demo = D.demo(k, start);
    var ro = k.readouts(["Pyramide", "Étage le plus large", "Producteurs", "Consommateurs I"]), nt = D.note(k);
    function vals(e, y){ return MIL[e].lv.map(function(z){ return y === "n" ? z.N : y === "b" ? z.N * z.m / 1000 : z.E; }); }
    function cotes(e, y){ var v = vals(e, y), M = Math.max.apply(null, v); return v.map(function(x){ return Math.sqrt(x / M); }); }
    function txt(v, y, court){ if (y === "b") return D.nz(v, 1) + " kg"; if (y === "e") return D.fx(v, 0) + " MJ"; return v >= 1e12 ? court ? "1,2 × 10^{13}" : D.fx(v / 1e9, 0) + " milliards" : v >= 1e6 ? D.fx(v / 1e6, 0) + " millions" : D.fx(v, 0); }
    function inverse(e, y){ var v = vals(e, y); return v.some(function(x, i){ return i && x > v[i - 1]; }); }
    function maj(s){ return s.charAt(0).toUpperCase() + s.slice(1); }
    function change(e, y){ st.de = e === st.eco ? G.cot : null; st.m = st.de ? 0 : 1; if (!st.de){ st.g = [0, 0, 0, 0]; st.fond = 0; } st.eco = e; st.typ = y; st.sel = -1; st.t0 = 0; }
    function stop(){ if (demo.on){ demo.stop(); st.sel = -1; } st.ph = null; st.g = [1, 1, 1, 1]; st.de = null; st.m = 1; st.fond = 1; sg1.set(st.eco); sg2.set(st.typ); }
    function start(){ st.tourne = true; drive(0); }
    function drive(t){ var j = 0, i; PH.forEach(function(z, q){ if (t >= z[0]) j = q; }); var z = PH[j], u = t - z[0], pr = PH[j - 1], meme = pr && pr[1] === z[1]; if (st.eco !== z[1]) sg1.set(z[1]); if (st.typ !== z[2]) sg2.set(z[2]); st.eco = z[1]; st.typ = z[2]; st.ph = z;
      st.de = meme ? cotes(pr[1], pr[2]) : null; st.m = meme ? D.ease(D.u(u, 0.5, 1.7)) : 1; st.fond = j && !meme ? D.u(u, 0, 0.4) : 1; st.sel = -1;
      for (i = 0; i < 4; i++){ var a = j ? 0.3 + i * 0.45 : 0.7 + i * 0.85, d = j ? 0.5 : 0.75; st.g[i] = meme ? 1 : D.u(u, a, a + d); if (!meme && u >= a && u < a + d + 0.15 || meme && u >= 0.3 + i * 0.5 && u < 0.8 + i * 0.5) st.sel = i; } st.psi = 0.62 + 0.42 * Math.sin(t * 0.42); }
    function titre(t){ return D.titre(t, [[0, "Toujours plus large en bas ?", ["dans un pré, on compte les êtres vivants", "dans un pré, on compte"]],
      [2.2, "Un étage par niveau", ["l'aire de l'étage représente le nombre d'individus", "son aire représente le nombre"]],
      [4.3, [["Pré : pyramide droite", D.GREEN]], ["20 000 touffes d'herbe en bas, 2 couleuvres en haut", "20 000 touffes, 2 couleuvres"]],
      [7.4, "Et sur 10 chênes ?", ["on compte les arbres, les chenilles, les mésanges", "arbres, chenilles, mésanges"]],
      [9.5, [["10 chênes, 20 000 chenilles", RG]], ["la pyramide des nombres est inversée", "pyramide des nombres inversée"]],
      [13.2, "Au lieu de compter, on pèse", ["1 chêne : 5 t ; 1 chenille : 0,2 g", "chêne : 5 t ; chenille : 0,2 g"]],
      [15.3, [["50 t de chênes, 4 kg de chenilles", D.GREEN]], ["la pyramide des biomasses, elle, est droite", "pyramide des biomasses droite"]],
      [18.4, "Dans un lac, on pèse aussi", ["les algues du plancton, puis ceux qui s'en nourrissent", "algues, daphnies, poissons"]],
      [20.6, [["12 kg d'algues, 30 kg de daphnies", RG]], ["biomasse inversée : les algues se renouvellent très vite", "inversée : algues vite renouvelées"]],
      [23.8, "Et l'énergie reçue en un an ?", ["même lac, mais toute l'année au lieu d'un instant", "même lac, sur toute l'année"]],
      [25.7, [["Énergie : toujours droite", D.GREEN]], ["3 500 → 1 000 → 100 → 20 MJ : chacun reçoit moins", "3 500 → 1 000 → 100 → 20 MJ"]]]); }
    var DIT = {pn: ["20 000 touffes d'herbe, 2 couleuvres : on rétrécit", "20 000 touffes, 2 couleuvres"], pb: ["500 kg d'herbe pour 0,2 kg de couleuvres"], pe: ["10 000 MJ pour l'herbe, 10 MJ pour les couleuvres", "de 10 000 MJ à 10 MJ"], fn: ["10 chênes portent 20 000 chenilles"], fb: ["50 t de chênes, 4 kg de chenilles"], fe: ["40 000 MJ pour les chênes, 400 MJ pour les chenilles", "de 40 000 MJ à 20 MJ"],
      on: ["12 000 milliards d'algues pour 1 brochet", "des milliards d'algues, 1 brochet"], ob: ["12 kg d'algues nourrissent 30 kg de daphnies"], oe: ["3 500 MJ pour les algues, 20 MJ pour le brochet", "de 3 500 MJ à 20 MJ"]};
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), h = -1, bd = 1e9; (G.obj || []).forEach(function(z){ var d = Math.hypot(p.x - z[0], p.y - z[1]) / z[2]; if (d < 1 && d < bd){ bd = d; h = z[3]; } });
      if (p.y > G.py0) for (var i = 0; i < (G.ty || []).length; i++) if (Math.abs(p.y - G.ty[i]) < G.pt / 2 && (p.x > G.lx - 8 || Math.abs(p.x - G.cx) < Math.max(12, G.lar[i] / 2))) h = i;
      if (type === "move"){ c.cv.style.cursor = h >= 0 ? "pointer" : p.y > G.py0 ? "grab" : "default"; return; }
      if (type === "down"){ if (demo.on && (h >= 0 || p.y > G.py0)) stop(); st.drag = p.y > G.py0 ? [p.x, st.psi] : null; if (h >= 0) st.sel = st.sel === h ? -1 : h; }
      if (type === "drag" && st.drag){ st.psi = st.drag[1] + (p.x - st.drag[0]) * 0.012; st.tourne = false; c.cv.style.cursor = "grabbing"; }
      if (type === "up"){ st.drag = null; } k.redraw(); });
    /* ---- décors : chacun rend la liste des êtres vivants [x, y, rayon, niveau] ---- */
    function pre(ctx, W, x, y, w, h, dk){ var T = st.T, O = [], sol = y + h * 0.52, i, n = Math.ceil(w / 34);
      ctx.fillStyle = D.lin(ctx, 0, y, 0, sol, dk ? [[0, "#16243a"], [1, "#20415a"]] : [[0, "#eef7fc"], [1, "#d9edf6"]]); ctx.fillRect(x, y, w, h); ctx.fillStyle = dk ? "#23493c" : "#c3dfae"; ctx.beginPath(); ctx.moveTo(x, sol + 4); ctx.quadraticCurveTo(x + w * 0.25, sol - 36, x + w * 0.55, sol - 6); ctx.quadraticCurveTo(x + w * 0.8, sol - 30, x + w, sol - 8); ctx.lineTo(x + w, sol + 30); ctx.lineTo(x, sol + 30); ctx.fill();
      ctx.fillStyle = D.lin(ctx, 0, sol, 0, y + h, dk ? [[0, "#2f5a35"], [1, "#1d3a24"]] : [[0, "#b5d88f"], [1, "#8fc063"]]); ctx.fillRect(x, sol, w, h);
      for (i = 0; i < n; i++) FA.dess(ctx, "herbe", x + 12 + i * 34, sol + 2 + i % 3 * 5, 42, {t: T, k: i}); for (i = 0; i < n; i++){ var gx = x + 26 + i * 37, gy = sol + 38 + i * 7 % 13; FA.dess(ctx, "herbe", gx, gy, 62, {t: T, k: i * 2}); O.push([gx, gy, 24, 0]); }
      [[0.2, 0.42, 1], [0.5, 0.34, -1], [0.74, 0.5, 1], [0.36, 0.72, 1], [0.9, 0.36, -1]].forEach(function(z, j){ var sa = Math.pow(Math.max(0, Math.sin(T * 1.1 + j * 1.9)), 12) * 14, a = x + z[0] * w, b = y + z[1] * h - sa; FA.dess(ctx, "criquet", a, b, 42, {f: z[2]}); O.push([a, b, 24, 1]); });
      FA.dess(ctx, "grenouille", x + w * 0.63, y + h * 0.79, 54, {t: T, f: -1}); O.push([x + w * 0.63, y + h * 0.79, 30, 2]); var cx = x + w * 0.2 + Math.sin(T * 0.3) * 12; FA.dess(ctx, "couleuvre", cx, y + h * 0.88, 96, {t: T}); O.push([cx, y + h * 0.88, 40, 3]); FA.dess(ctx, "couleuvre", x + w * 0.86, y + h * 0.66, 62, {t: T + 2, f: -1}); O.push([x + w * 0.86, y + h * 0.66, 30, 3]); return O; }
    function bois(ctx, W, x, y, w, h, dk){ var T = st.T, O = [], sol = y + h - 26, gros = w < 420 ? 2 : 3, i, n = 10 - gros, tz = 168;
      ctx.fillStyle = D.lin(ctx, 0, y, 0, sol, dk ? [[0, "#16243a"], [1, "#20415a"]] : [[0, "#f3f9fc"], [1, "#dfeef3"]]); ctx.fillRect(x, y, w, h); ctx.fillStyle = D.lin(ctx, 0, sol - 30, 0, y + h, dk ? [[0, "#2c4d31"], [1, "#1d3322"]] : [[0, "#c5dca4"], [1, "#9fc277"]]); ctx.fillRect(x, sol - 26, w, h);
      for (i = 0; i < n; i++){ var px = x + w * (i + 0.5) / n; FA.dess(ctx, "chene", px, sol - 58, 72, {t: T + i, al: dk ? 0.55 : 0.6}); O.push([px, sol - 58, 18, 0]); }
      for (i = 0; i < gros; i++){ var gx = x + w * (i + 0.5) / gros, L; FA.dess(ctx, "chene", gx, sol - tz / 2 + 12, tz, {t: T + i * 2}); L = [[-0.3, -0.13, 1], [0.02, -0.27, -1], [0.31, -0.13, 1], [-0.11, 0.0, -1], [0.17, 0.02, 1], [-0.24, -0.33, 1], [0.2, -0.38, -1]]; L.forEach(function(z, j){ if ((i * 3 + j) % 7 === 6) return; var a = gx + z[0] * tz, b = sol - tz / 2 + 12 + z[1] * tz; FA.dess(ctx, "chenille", a, b, 27, {t: T, k: j + i * 3, f: z[2]}); O.push([a, b, 16, 1]); }); O.push([gx, sol - 60, 60, 0]); }
      var M = [[0.5, 0.84, 1], [0.1, 0.84, 1], [0.93, 0.8, -1]]; if (w > 420) M.push([0.34, 0.83, -1]); M.forEach(function(z, j){ var a = x + z[0] * w, b = y + z[1] * h - Math.pow(Math.max(0, Math.sin(T * 1.3 + j * 2)), 10) * 8; FA.dess(ctx, "mesange", a, b, 46, {t: T + j, f: z[2]}); O.unshift([a, b, 25, 2]); }); return O; }
    function lac(ctx, W, x, y, w, h, dk){ var T = st.T, O = [], ys = y + 22, i, a, b; ctx.fillStyle = dk ? "#1a2c46" : "#f1f8fb"; ctx.fillRect(x, y, w, h); ctx.fillStyle = D.lin(ctx, 0, ys, 0, y + h, dk ? [[0, "#2a5a78"], [1, "#122e41"]] : [[0, "#cfe9f3"], [0.6, "#aed7e6"], [1, "#8bbed3"]]); ctx.beginPath(); ctx.moveTo(x, y + h); for (i = 0; i <= w; i += 6) ctx.lineTo(x + i, ys + Math.sin(i * 0.05 + T * 1.6) * 1.8); ctx.lineTo(x + w, ys); ctx.lineTo(x + w, y + h); ctx.fill();
      var na = Math.round(w / 7); for (i = 0; i < na; i++){ a = x + 8 + (i * 0.618034 % 1) * (w - 16) + Math.sin(T * 0.4 + i) * 6; b = ys + 12 + Math.pow(i * 0.754878 % 1, 1.4) * (h - 40) + Math.cos(T * 0.5 + i) * 4; FA.dess(ctx, "algue", a, b, 11 + i % 3 * 3, {k: i, rot: i}); O.push([a, b, 9, 0]); }
      for (i = 0; i < Math.round(w / 34); i++){ a = x + 22 + (i * 0.618034 + 0.3) % 1 * (w - 44) + Math.sin(T * 0.6 + i * 2) * 8; b = ys + 26 + (i * 0.569840 + 0.2) % 1 * (h - 70) + Math.sin(T * 2.2 + i) * 4; FA.dess(ctx, "daphnie", a, b, 25, {t: T + i, f: i % 2 ? -1 : 1}); O.unshift([a, b, 15, 1]); }
      [[0.24, 0.42, 1], [0.7, 0.33, -1], [0.47, 0.86, 1]].forEach(function(z, j){ a = x + z[0] * w + Math.sin(T * 0.5 + j * 2) * 14; b = y + z[1] * h + Math.sin(T * 0.8 + j) * 4; FA.dess(ctx, "gardon", a, b, 52, {t: T + j, f: z[2]}); O.unshift([a, b, 28, 2]); }); a = x + w * 0.5 + Math.sin(T * 0.35) * 18; b = y + h * 0.63; FA.dess(ctx, "brochet", a, b, 128, {t: T, f: -1}); O.unshift([a, b, 48, 3]); return O; }
    /* étage carré en volume : côté s, base à la hauteur z, épaisseur e */
    function etage(ctx, cx, yb, s, z, e, col, psi, ep){ var h = s / 2, cp = Math.cos(psi), sp = Math.sin(psi), se = Math.sin(ep), ce = Math.cos(ep), P = [[-h, -h], [h, -h], [h, h], [-h, h]].map(function(q){ return [cx + q[0] * cp - q[1] * sp, (q[0] * sp + q[1] * cp) * se]; }), i, y1 = yb - z * ce, y2 = yb - (z + e) * ce;
      for (i = 0; i < 4; i++){ var a = P[i], b = P[(i + 1) % 4], nx = [[0, -1], [1, 0], [0, 1], [-1, 0]][i], nd = nx[0] * sp + nx[1] * cp, nxx = nx[0] * cp - nx[1] * sp; if (nd <= 0) continue; ctx.fillStyle = D.lin(ctx, a[0], 0, b[0] + 0.01, 0, [[0, D.shade(col, -0.05 - 0.24 * (nxx * 0.5 + 0.5))], [1, D.shade(col, -0.12 - 0.24 * (nxx * 0.5 + 0.5))]]); ctx.beginPath(); ctx.moveTo(a[0], y1 + a[1]); ctx.lineTo(b[0], y1 + b[1]); ctx.lineTo(b[0], y2 + b[1]); ctx.lineTo(a[0], y2 + a[1]); ctx.closePath(); ctx.fill(); }
      ctx.beginPath(); P.forEach(function(q, j){ if (j) ctx.lineTo(q[0], y2 + q[1]); else ctx.moveTo(q[0], y2 + q[1]); }); ctx.closePath(); ctx.fillStyle = D.lin(ctx, cx - h, y2 - h * se, cx + h, y2 + h * se, [[0, D.shade(col, 0.42)], [1, D.shade(col, 0.18)]]); ctx.fill(); ctx.strokeStyle = D.shade(col, 0.55); ctx.lineWidth = Math.min(1, s / 12); ctx.stroke(); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, dk = D.dk(ctx), M = MIL[st.eco], N = M.lv.length, v = vals(st.eco, st.typ), i, inv = inverse(st.eco, st.typ), su = !on || t >= st.ph[3], cle = st.eco + st.typ, cot = cotes(st.eco, st.typ), nomP = {n: "Nombre", b: "Biomasse", e: "Énergie"}[st.typ];
      if (st.de && st.m < 1) cot = cot.map(function(z, j){ return D.lerp(st.de[j], z, D.ease(st.m)); }); G.cot = cot;
      if (on){ var hd = titre(t); D.head(ctx, W, hd[1], hd[2]); }
      else { var z = st.sel >= 0 && st.sel < N ? M.lv[st.sel] : null; D.head(ctx, W, [[nomP + " : pyramide " + (inv ? "inversée" : "droite"), inv ? RG : D.GREEN]], !z ? DIT[cle] : st.typ === "n" ? [maj(z.c || z.n) + " : " + txt(z.N, "n") + (z.N > 1 ? " individus" : " individu")] : st.typ === "b" ? [maj(z.n) + " : " + txt(z.N, "n", 1) + " × " + z.mt + " = " + txt(v[st.sel], "b"), maj(z.c || z.n) + " : " + txt(z.N, "n", 1) + " × " + z.mt + " = " + txt(v[st.sel], "b")] : [(st.sel ? "Énergie de ce que mangent les " + z.n + " : " : "Énergie fixée par photosynthèse : ") + txt(z.E, "e") + " par an", maj(z.c || z.n) + " : " + txt(z.E, "e") + " par an"]); }
      /* milieu */
      var y0 = 90, hs = 188, x = 10, w = W - 20, yf = y0 + hs; D.card(ctx, x, y0, w, hs);
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, x, y0, w, hs, 12); ctx.clip(); ctx.globalAlpha = st.fond; G.obj = (st.eco === "p" ? pre : st.eco === "f" ? bois : lac)(ctx, W, x, y0, w, hs, dk); ctx.restore(); });
      if (st.sel >= 0) G.obj.forEach(function(q){ if (q[3] === st.sel && !(st.eco === "f" && !st.sel && q[2] < 20)) D.raw(ctx, function(){ ctx.save(); ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(q[0], q[1], q[2] * 0.92, 0, 6.2832); ctx.stroke(); ctx.strokeStyle = COL[st.sel]; ctx.lineWidth = 2.4; ctx.stroke(); ctx.restore(); }); });
      var lab = "dans " + M.nom; D.tag(ctx, lab, 20, y0 + 18, {s: 13, a: "left"});
      if (st.typ === "n" && st.sel >= 0 && st.sel < N){ var q0 = M.lv[st.sel], cn = on ? Math.round(q0.N * D.ease(st.g[st.sel])) : q0.N; D.tag(ctx, "comptés : " + txt(q0.N > 1e6 ? q0.N : cn, "n", mob) + (mob || q0.N === 1 ? "" : " " + (q0.c === "herbe" ? "touffes" : q0.c || q0.n)), W - 20, yf - 18, {s: 14, a: "right", bg: D.shade(COL[st.sel], -0.25)}); }
      if (st.typ === "e") D.tag(ctx, "pendant un an", W - 20, yf - 18, {s: 13.5, a: "right", bg: "#b06a00"});
      if (st.typ === "b") balance(ctx, W - 20 - 98, yf - 10 - 100, M.lv[st.sel >= 0 && st.sel < N ? st.sel : 1], dk);
      /* pyramide */
      var y1 = yf + 8, hp = 600 - y1, PW = mob ? 172 : Math.min(280, W * 0.46), K = PW / 1.4142, cx = 20 + PW / 2 + (mob ? 0 : (W - 420) * 0.12), ep = 0.2, yb = 600 - 24 - K * 0.7071 * Math.sin(ep), pt = Math.min(N === 3 ? 68 : 54, (yb - y1 - 40) / N), lx = mob ? 206 : cx + PW / 2 + 28, ic = mob ? 24 : 40; D.card(ctx, 10, y1, W - 20, hp); G.py0 = y1; G.pt = pt; G.cx = cx; G.lx = lx; G.ty = []; G.lar = [];
      D.fit(ctx, st.typ === "n" ? ["aire de l'étage = nombre d'individus", "aire = nombre d'individus"] : st.typ === "b" ? ["aire de l'étage = masse totale des individus", "aire de l'étage = masse totale"] : ["aire de l'étage = énergie reçue en un an", "aire = énergie reçue en un an"], 22, y1 + 17, W - 44, {s: 13.5, w: 800, a: "left"});
      var ps = st.psi, larg = Math.abs(Math.cos(ps)) + Math.abs(Math.sin(ps)), fin = false;
      D.raw(ctx, function(){ ctx.save(); ctx.translate(cx, yb); ctx.scale(1, 0.2); ctx.fillStyle = D.rad(ctx, 0, 0, 0, K * 0.86, dk ? [[0, "rgba(0,0,0,.5)"], [1, "rgba(0,0,0,0)"]] : [[0, "rgba(15,27,45,.26)"], [0.6, "rgba(15,27,45,.14)"], [1, "rgba(15,27,45,0)"]]); ctx.beginPath(); ctx.arc(0, 0, K * 0.86, 0, 6.2832); ctx.fill(); ctx.restore(); });
      for (i = 0; i < N; i++){ var g = D.ease(st.g[i]), s = Math.max(cot[i] * K, 3), yt = yb - (i + 0.5) * pt; if (cot[i] * K < 3) fin = true; G.ty.push(yt); G.lar.push(s * larg); if (g <= 0) continue;
        (function(i, s, g){ D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = D.u(g, 0, 0.3); etage(ctx, cx, yb - (1 - g) * 26, Math.max(3, s * (0.4 + 0.6 * g)), i * pt, pt - 2, COL[i], ps, ep); ctx.restore(); }); })(i, s, g); }
      var calc = !mob && st.typ === "b" && M.lv.every(function(L, j){ return D.tw(ctx, txt(v[j], "b"), 18, 800) + 7 + D.tw(ctx, "= " + txt(L.N, "n", 1) + " × " + L.mt, 12.6, 700) <= W - 21 - lx - ic - 10; });
      for (i = 0; i < N; i++){ var L = M.lv[i], yy = G.ty[i], vis = !on || st.g[i] >= 0.6 && (st.m >= 0.9 || !st.de), se = st.sel === i; if (st.g[i] <= 0) continue; ctx.save(); ctx.globalAlpha = D.u(st.g[i], 0.2, 0.7);
        D.raw(ctx, function(){ D.line(ctx, [[cx + G.lar[i] / 2 + 4, yy], [lx - 5, yy]], se ? COL[i] : dk ? "#4a5d7d" : "#b7c1cd", se ? 2.4 : 1.4, [3, 3]); }); if (se) D.raw(ctx, function(){ D.rr(ctx, lx - 3, yy - 21, W - 17 - lx + 3, 42, 8); ctx.fillStyle = D.rgba(COL[i], dk ? 0.28 : 0.16); ctx.fill(); });
        FA.dess(ctx, L.e, lx + ic / 2, yy - (mob ? 7 : 0), ic * (L.e === "herbe" ? 1.05 : 1), {t: st.T, k: 0}); var tx = lx + ic + (mob ? 5 : 10), mx = W - 21 - tx, nr = i === 0 && inv && su;
        if (calc && vis) D.T(ctx, "= " + txt(L.N, "n", 1) + " × " + L.mt, tx + D.tw(ctx, txt(v[i], "b"), 18, 800) + 7, yy - 7, {s: 12.6, w: 700, a: "left", c: D.MUT});
        D.fit(ctx, vis ? [txt(v[i], st.typ), txt(v[i], st.typ, 1)] : ["?"], tx, yy - 8, mx, {s: mob ? 16 : 18, w: 800, a: "left", c: nr ? RG : D.INK}); if (mob) D.fit(ctx, [L.n, L.c || L.n], lx, yy + 12, W - 21 - lx, {s: 12.8, w: 700, a: "left", c: D.MUT}); else D.fit(ctx, [L.n], tx, yy + 11, mx, {s: 13, w: 700, a: "left", c: D.MUT}); ctx.restore(); }
      D.fit(ctx, fin ? ["étages très fins : épaissis pour rester visibles", "étages fins : épaissis pour être vus"] : on ? ["valeurs d'exemple"] : ["glisse pour faire tourner la pyramide", "glisse pour la faire tourner"], 22, 600 - 13, W - 44, {s: 12.6, w: 600, c: D.MUT, a: "left"});
      V.end();
      var lm = 0; v.forEach(function(q, j){ if (q > v[lm]) lm = j; }); ro.set(0, su ? inv ? "inversée" : "droite" : "?"); ro.set(1, su ? M.lv[lm].c || M.lv[lm].n : "?"); ro.set(2, su ? txt(v[0], st.typ) : "?"); ro.set(3, su ? txt(v[1], st.typ) : "?");
      var ex = " Valeurs d'exemple (ordres de grandeur).";
      if (!su) nt("Chaque étage est un niveau : producteurs en bas, puis consommateurs I, II, III. " + (st.typ === "n" ? "On compte les individus présents." : st.typ === "b" ? "Biomasse = nombre × masse d'un individu." : "On mesure l'énergie qui entre à chaque niveau en un an.") + ex);
      else if (st.typ === "e") nt("Pyramide d'énergie : toujours droite. Un niveau reçoit forcément moins que le niveau qu'il mange. L'énergie reçue est celle de la lumière fixée par les producteurs, puis celle de la nourriture. 1 MJ = 1 000 kJ." + ex, "ok");
      else if (inv) nt((st.eco === "o" ? "Pyramide inversée : à un instant donné, les algues pèsent moins que les daphnies. C'est possible, car elles sont mangées et remplacées en quelques jours : sur un an, il s'en fabrique beaucoup plus." : "Pyramide inversée : un seul arbre, très gros, nourrit des milliers de chenilles minuscules. Compter ne dit rien de la taille : passe à la biomasse.") + ex, "warn");
      else nt("Pyramide droite : chaque étage est plus petit que celui d'en dessous." + (st.typ === "b" ? " Biomasse = nombre × masse d'un individu." : "") + ex, "ok");
    }
    /* balance : la masse d'un individu */
    function balance(ctx, x, y, L, dk){ D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = "rgba(15,27,45,.3)"; ctx.shadowBlur = 8; ctx.shadowOffsetY = 2; D.rr(ctx, x, y, 98, 100, 10); ctx.fillStyle = dk ? "#1b2b45" : "#ffffff"; ctx.fill(); ctx.restore();
        ctx.fillStyle = D.lin(ctx, 0, y + 66, 0, y + 95, [[0, "#dfe5ec"], [1, "#aab5c2"]]); D.rr(ctx, x + 11, y + 68, 76, 26, 5); ctx.fill(); ctx.fillStyle = "#8a96a5"; ctx.fillRect(x + 43, y + 62, 12, 7); ctx.fillStyle = D.lin(ctx, 0, y + 58, 0, y + 64, [[0, "#f4f7fa"], [1, "#9aa7b5"]]); D.rr(ctx, x + 8, y + 58, 82, 5, 2.5); ctx.fill(); D.rr(ctx, x + 23, y + 72, 52, 18, 3); ctx.fillStyle = "#1d2b3a"; ctx.fill(); });
      FA.dess(ctx, L.e, x + 49, y + (L.e === "daphnie" ? 38 : L.e === "chene" || L.e === "herbe" ? 39 : L.e === "gardon" || L.e === "brochet" || L.e === "algue" ? 45 : L.e === "couleuvre" ? 49 : 44), L.e === "algue" ? 18 : L.e === "brochet" || L.e === "couleuvre" ? 66 : L.e === "chene" || L.e === "herbe" ? 38 : L.e === "daphnie" ? 34 : 44, {t: 0.3});
      D.T(ctx, L.u, x + 49, y + 12, {s: 13, w: 800}); D.raw(ctx, function(){ D.T(ctx, L.mt, x + 49, y + 81.5, {s: 14, w: 800, c: "#9df0b4"}); }); }
    start(); k.draw(render);
    k.loop(function(){ var dt = tick(), i; st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); }
      else { st.t0 += dt; if (st.fond < 1) st.fond = Math.min(1, st.fond + dt * 3); if (st.m < 1) st.m = Math.min(1, st.m + dt * 1.4); for (i = 0; i < 4; i++) if (st.g[i] < 1) st.g[i] = D.u(st.t0, 0.1 + i * 0.22, 0.55 + i * 0.22); if (st.tourne && !st.drag) st.psi = 0.62 + 0.42 * Math.sin(st.T * 0.42); }
      render(); }).play();
  }
});
})();
/* </v8 b3-c02-pyramides> */

/* ===== 3 · Manger moins haut ===== */
SFA.sim({
  id:"b3-c02-regime-surface", ch:"c02", tag:"Défi",
  titre:"Manger moins haut : quelle surface pour nourrir une personne ?",
  resume:"Fais varier la part de calories d'origine animale et vois, vue du ciel, la surface agricole nécessaire.",
  but:"Vue du ciel, la parcelle qui nourrit une personne pendant un an : en doré les cultures qu'elle mange directement, en vert celles qui nourrissent les animaux qu'elle mange. Glisse le doigt sur l'assiette (ou règle le curseur) pour changer la part animale du régime ; règle aussi le rendement de conversion plante → animal. Défi : nourrir 1 000 personnes avec 100 hectares, c'est-à-dire tenir dans le carré pointillé de 1 000 m².",
  aRetenir:"Produire une calorie animale demande plusieurs calories végétales, car l'animal perd l'essentiel de l'énergie de ce qu'il mange en vivant (chaleur, mouvement, respiration). Plus la part animale est grande, plus la surface cultivée nécessaire augmente : surface = surface végétale × [(1 − p) + p / rendement].",
  piege:"Modèle simple : énergie alimentaire (calories) seulement, cultures à haut rendement (350 m² par personne pour un régime 100 % végétal), animaux nourris avec des cultures. En réalité, une partie de l'élevage utilise des prairies où l'on ne peut pas cultiver (ces prairies ne sont pas comptées ici), et un régime équilibré demande aussi des protéines et des vitamines. Le rendement varie : environ 3 à 5 % pour le bœuf, 10 à 20 % pour le porc, la volaille ou les œufs, jusqu'à 40 % environ pour le lait.",
  build:function(k,S){
    var D = window.B6S, F = window.B3F, mob = window.innerWidth < 760;
    var c = k.canvas(0, {ratio: mob ? 1.2 : 0.84});
    var demo = true, T = 0, dT = 5.8, drag = false, Ashow = null, kShow = null, plate = null;
    function stop(){ demo = false; }
    var p = k.slider("Part de l'énergie alimentaire (calories) d'origine animale", 0, 100, 5, 40, "%", stop);
    var eta = k.slider("Rendement plante → animal", 3, 25, 1, 10, "%", stop);
    k.button("▶ Démo", function(){ demo = true; dT = 0; });
    var ro = k.readouts(["Surface par personne","Personnes nourries par 100 ha","Comparé au régime 100 % végétal"]);
    var nt = k.note("","");
    var S0m = 350, TG = 1000;
    function area(pp){ return S0m*((1-pp/100)+(pp/100)/(eta.value/100)); }
    function nf(v){ return String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, " "); }
    c.cv.style.touchAction = "pan-y";
    c.pointer(function(t, q){
      if (!plate) return; var d = Math.hypot(q.x - plate.x, q.y - plate.y), on = d < plate.r * 1.15;
      if (t === "move"){ c.cv.style.cursor = drag ? "grabbing" : on ? "grab" : "default"; return; }
      if (t === "down" && on){ drag = true; stop(); }
      if ((t === "down" || t === "drag") && drag){ var a = Math.atan2(q.x - plate.x, -(q.y - plate.y)); if (a < 0) a += 6.2832; p.set(Math.round(a / 6.2832 * 20) * 5); k.redraw(); }
      if (t === "up") drag = false;
    });
    function rnd(i){ var x = Math.sin(i * 91.7 + 13.1) * 43758.5; return x - Math.floor(x); }
    function drawPlate(ctx, x, y, r, pp){
      D.shadow(ctx, x + 4, y + r * 0.92, r * 1.05, r * 0.2, 0.3);
      var g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.35, r * 0.1, x, y, r); g.addColorStop(0, "#ffffff"); g.addColorStop(0.75, "#eef1f4"); g.addColorStop(1, "#c3cad3");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.fill();
      ctx.strokeStyle = "rgba(150,160,175,.55)"; ctx.lineWidth = 1; ctx.beginPath(); ctx.arc(x, y, r * 0.8, 0, 6.2832); ctx.stroke();
      var a0 = -Math.PI / 2, a1 = a0 + 6.2832 * pp / 100, ri = r * 0.78;
      function sector(b0, b1){ ctx.beginPath(); ctx.moveTo(x, y); ctx.arc(x, y, ri, b0, b1); ctx.closePath(); }
      /* part végétale : riz, haricots verts, rondelles de carotte */
      if (pp < 99.5){ ctx.save(); sector(a1, a0 + 6.2832); ctx.clip();
        var gr = ctx.createRadialGradient(x, y, 2, x, y, ri); gr.addColorStop(0, "#f7f0dc"); gr.addColorStop(1, "#e5d8b5"); ctx.fillStyle = gr; ctx.fillRect(x - ri, y - ri, 2 * ri, 2 * ri);
        for (var i = 0; i < 40; i++){ var aa = rnd(i + 200) * 6.2832, rr = ri * Math.sqrt(rnd(i + 300)), px = x + Math.cos(aa) * rr, py = y + Math.sin(aa) * rr;
          if (i % 3 === 0){ ctx.save(); ctx.translate(px, py); ctx.rotate(aa); var gb = ctx.createLinearGradient(0, -2, 0, 2); gb.addColorStop(0, "#8fc062"); gb.addColorStop(1, "#4d7f2f"); ctx.fillStyle = gb; D.rr(ctx, -r * 0.13, -r * 0.03, r * 0.26, r * 0.06, r * 0.03); ctx.fill(); ctx.restore(); }
          else if (i % 3 === 1){ ctx.fillStyle = "#e8873a"; ctx.beginPath(); ctx.ellipse(px, py, r * 0.065, r * 0.055, aa, 0, 6.2832); ctx.fill(); ctx.strokeStyle = "rgba(170,80,20,.5)"; ctx.lineWidth = 0.8; ctx.stroke(); }
          else { ctx.fillStyle = "rgba(255,255,255,.8)"; ctx.beginPath(); ctx.ellipse(px, py, r * 0.03, r * 0.015, aa, 0, 6.2832); ctx.fill(); } }
        ctx.restore(); }
      /* part animale : viande grillée */
      if (pp > 0.5){ ctx.save(); sector(a0, a1); ctx.clip();
        var gm = ctx.createRadialGradient(x - ri * 0.2, y - ri * 0.2, 2, x, y, ri); gm.addColorStop(0, "#b4643f"); gm.addColorStop(1, "#7a3420"); ctx.fillStyle = gm; ctx.fillRect(x - ri, y - ri, 2 * ri, 2 * ri);
        ctx.strokeStyle = "rgba(45,18,8,.45)"; ctx.lineWidth = Math.max(2, r * 0.05); for (var k3 = -3; k3 <= 3; k3++){ ctx.beginPath(); ctx.moveTo(x - ri + k3 * r * 0.28, y - ri); ctx.lineTo(x + ri + k3 * r * 0.28 - r * 0.6, y + ri); ctx.stroke(); }
        ctx.fillStyle = "rgba(255,235,215,.18)"; ctx.beginPath(); ctx.ellipse(x - ri * 0.25, y - ri * 0.3, ri * 0.25, ri * 0.08, -0.5, 0, 6.2832); ctx.fill();
        ctx.restore(); }
      ctx.strokeStyle = "rgba(255,255,255,.95)"; ctx.lineWidth = 2.5; ctx.beginPath(); if (pp > 0.5 && pp < 99.5){ ctx.moveTo(x + Math.cos(a1) * ri, y + Math.sin(a1) * ri); ctx.lineTo(x, y); ctx.lineTo(x, y - ri); } ctx.stroke();
      D.ball(ctx, x + Math.cos(a1) * r * 0.9, y + Math.sin(a1) * r * 0.9, 7, "#2b3644");
    }
    function render(){
      var ctx = c.ctx, W = c.W, H = c.H, pp = p.value, A = area(pp), Ah = S0m * (1 - pp / 100), Aa = A - Ah;
      if (Ashow === null) Ashow = A; Ashow += (A - Ashow) * 0.12; if (Math.abs(A - Ashow) < 0.5) Ashow = A;
      c.clear();
      /* ciel lointain et campagne vue de haut */
      var bg = ctx.createLinearGradient(0, 0, 0, H); bg.addColorStop(0, "#a9c98a"); bg.addColorStop(1, "#8fb46f"); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = "rgba(255,255,255,.05)"; for (var i = 0; i < 6; i++){ ctx.save(); ctx.translate(W * rnd(i), H * rnd(i + 9)); ctx.rotate(0.5); ctx.fillRect(-70, -8, 140, 16); ctx.restore(); }
      /* haies et arbres autour */
      [[0.05, 0.4], [0.95, 0.45], [0.06, 0.92], [0.94, 0.94], [0.2, 0.66]].forEach(function(q, tI){ var txx = W * q[0], tyy = H * q[1], tr = mob ? 14 : 18;
        D.shadow(ctx, txx + tr * 0.8, tyy + tr * 0.7, tr * 1.25, tr * 0.5, 0.32);
        var gt = ctx.createRadialGradient(txx - tr * 0.35, tyy - tr * 0.4, tr * 0.1, txx, tyy, tr); gt.addColorStop(0, "#86b066"); gt.addColorStop(0.6, "#56813d"); gt.addColorStop(1, "#38602a"); ctx.fillStyle = gt; ctx.beginPath(); ctx.arc(txx, tyy, tr, 0, 6.2832); ctx.fill(); });
      /* chemin */
      ctx.strokeStyle = "rgba(205,190,150,.85)"; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-10, H * 0.95); ctx.quadraticCurveTo(W * 0.4, H * 0.82, W + 10, H * 0.98); ctx.stroke();
      /* projection isométrique : (u, v) en mètres */
      var Lmax = Math.sqrt(Math.max(A, TG) * 1.08), topY = mob ? 226 : 112, botY = H - 10;
      var kk = Math.min((W - 12) / (1.732 * Lmax), (botY - topY - 8) / Lmax); if (kShow === null) kShow = kk; kShow += (kk - kShow) * 0.1;
      var ox = W / 2, oy = topY + 4, L = Math.sqrt(Ashow), k2 = kShow, L0 = Math.sqrt(Lmax * Lmax);
      oy = topY + (botY - topY - L0 * k2) / 2;
      function iso(u, v, z){ return [ox + (u - v) * 0.866 * k2, oy + (u + v) * 0.5 * k2 - (z || 0) * k2]; }
      function quad(pts, fill){ ctx.beginPath(); pts.forEach(function(q, j){ if (j) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); }
      /* tranche de terre (épaisseur) */
      var th = 2.2, u1 = L, wHum = L * Ah / Math.max(1, Ashow) ;
      quad([iso(0, L, 0), iso(L, L, 0), iso(L, L, -th), iso(0, L, -th)], "#7a5a3c"); quad([iso(L, 0, 0), iso(L, L, 0), iso(L, L, -th), iso(L, 0, -th)], "#5e442c");
      /* champ de céréales pour la personne (doré) : bande 0 ≤ u ≤ wHum */
      var gh = "#e3c35e";
      quad([iso(0, 0), iso(wHum, 0), iso(wHum, L), iso(0, L)], gh);
      ctx.strokeStyle = "rgba(150,110,25,.3)"; ctx.lineWidth = 1; for (var v = 0.8; v < L; v += 1.6){ var a = iso(0, v), b = iso(wHum, v); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); }
      /* cultures pour les animaux (vert) */
      if (wHum < L - 0.05){ var ga = "#6f9d48";
        quad([iso(wHum, 0), iso(L, 0), iso(L, L), iso(wHum, L)], ga);
        ctx.strokeStyle = "rgba(40,75,25,.28)"; for (var u = wHum + 0.8; u < L; u += 1.4){ var a2 = iso(u, 0), b2 = iso(u, L); ctx.beginPath(); ctx.moveTo(a2[0], a2[1]); ctx.lineTo(b2[0], b2[1]); ctx.stroke(); }
        /* étable et vaches au fond du champ des animaux */
        if (L - wHum > 4){ var bu = L - 3.2, bv = 0.6, bw = Math.min(5, (L - wHum) * 0.5), bd = Math.min(3, L * 0.3), bh = 2.4;
          D.shadow(ctx, iso(bu, bv + bd)[0], iso(bu, bv + bd)[1], bw * k2, bw * k2 * 0.3, 0.3);
          quad([iso(bu - bw, bv + bd, 0), iso(bu, bv + bd, 0), iso(bu, bv + bd, bh), iso(bu - bw, bv + bd, bh)], "#b8473a");
          quad([iso(bu, bv, 0), iso(bu, bv + bd, 0), iso(bu, bv + bd, bh), iso(bu, bv, bh)], "#8e3328");
          quad([iso(bu - bw, bv, bh), iso(bu, bv, bh), iso(bu, bv + bd, bh), iso(bu - bw, bv + bd, bh)], "#6d6f73");
          var nc = Math.max(2, Math.min(6, Math.round(Aa / 300)));
          for (var cI = 0; cI < nc; cI++){ var cu = wHum + 1.5 + ((L - wHum - 3) * rnd(cI + 3) + Math.sin(T * 0.2 + cI) * 0.6), cv = L * (0.35 + 0.55 * rnd(cI + 7)) + Math.cos(T * 0.17 + cI) * 0.6, q = iso(Math.min(L - 1, cu), Math.min(L - 1, cv), 0), lbq = iso((wHum + L) / 2, L * 0.42), lbw = D.tw(ctx, "fourrage pour les animaux : 0000 m²", 12, 800) / 2 + 24;
            if (Math.abs(q[0] - lbq[0]) < lbw && Math.abs(q[1] - lbq[1]) < 26) continue;
            D.shadow(ctx, q[0] + 3, q[1] + 3, Math.max(9, 1.6 * k2), Math.max(3, 0.5 * k2), 0.4);
            ctx.save(); ctx.translate(q[0], q[1] - 0.6 * k2); ctx.rotate(0.4 + cI); var cs = Math.max(8, 1.3 * k2); ctx.fillStyle = "#f4f1ea"; ctx.beginPath(); ctx.ellipse(0, 0, cs, cs * 0.55, 0, 0, 6.2832); ctx.fill(); ctx.fillStyle = "#2c2a28"; ctx.beginPath(); ctx.ellipse(-cs * 0.2, -cs * 0.1, cs * 0.35, cs * 0.25, 0.3, 0, 6.2832); ctx.fill(); ctx.beginPath(); ctx.arc(cs * 1.05, 0, cs * 0.3, 0, 6.2832); ctx.fill(); ctx.restore(); } }
      }
      /* tracteur sur le champ doré */
      if (wHum > 2){ var tu = (T * 1.3) % (2 * L), tv = Math.min(L - 1, 1 + Math.floor(T * 1.3 / L) % Math.max(1, Math.floor(L - 2))), tq = iso(Math.min(wHum - 0.8, wHum * 0.5 + Math.sin(T * 0.5) * wHum * 0.35), tv, 0);
        D.shadow(ctx, tq[0] + 2, tq[1] + 2, Math.max(5, 1.2 * k2), Math.max(2, 0.4 * k2), 0.35); var ts = Math.max(4, 0.9 * k2);
        ctx.fillStyle = "#c63b2c"; D.rr(ctx, tq[0] - ts, tq[1] - ts * 1.2, ts * 2, ts * 1.1, 2); ctx.fill(); ctx.fillStyle = "#2b2b2b"; ctx.beginPath(); ctx.arc(tq[0] - ts * 0.6, tq[1] - ts * 0.1, ts * 0.45, 0, 6.2832); ctx.arc(tq[0] + ts * 0.7, tq[1] - ts * 0.15, ts * 0.32, 0, 6.2832); ctx.fill(); }
      /* carré objectif : 1 000 m² */
      var Lt = Math.sqrt(TG), okD = A <= TG + 1e-9;
      ctx.save(); ctx.setLineDash([7, 5]); ctx.lineWidth = 2.4; ctx.strokeStyle = okD ? "#ffffff" : "rgba(255,255,255,.95)"; ctx.beginPath(); [iso(0, 0, 0.05), iso(Lt, 0, 0.05), iso(Lt, Lt, 0.05), iso(0, Lt, 0.05)].forEach(function(q, j){ if (j) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath(); ctx.stroke(); ctx.restore();
      var tq2 = iso(0, 0); if (!mob) F.lab(ctx, "objectif (pointillés) : 1 000 m²", tq2[0], tq2[1] - 16, {});
      /* nuages (ombres qui passent) */
      for (var n = 0; n < 2; n++){ var cx = ((T * 12 + n * W * 0.6) % (W + 200)) - 100, cy = H * (0.4 + 0.3 * n); ctx.fillStyle = "rgba(30,50,30,.08)"; ctx.beginPath(); ctx.ellipse(cx, cy, 70, 26, 0.3, 0, 6.2832); ctx.ellipse(cx + 40, cy + 8, 50, 20, 0.3, 0, 6.2832); ctx.fill(); }
      /* étiquettes des parties */
      var txh = "cultures que tu manges : " + nf(Ah) + " m²", txa = "fourrage pour les animaux : " + nf(Aa) + " m²";
      if (wHum > 0.05){ ctx.save(); ctx.strokeStyle = "#fff4c2"; ctx.lineWidth = 2.2; ctx.beginPath(); [iso(0, 0, 0.05), iso(wHum, 0, 0.05), iso(wHum, L, 0.05), iso(0, L, 0.05)].forEach(function(q, j){ if (j) ctx.lineTo(q[0], q[1]); else ctx.moveTo(q[0], q[1]); }); ctx.closePath(); ctx.stroke(); ctx.restore(); }
      if (!mob){
        if (wHum > 0.05){ var qh = iso(wHum * 0.4, L * 0.3), qe = iso(0, L * 0.3), twh = D.tw(ctx, txh, 12, 800) + 29, lxh = Math.max(4, qe[0] - 18 - twh), lyh = qe[1] - 22; F.lead(ctx, lxh + twh, lyh, qh[0], qh[1]); F.lab(ctx, txh, lxh, lyh, {a: "left", dot: "#d9b13f"}); }
        if (L - wHum > 0.5){ var qa = iso((wHum + L) / 2, L * 0.42); F.lab(ctx, txa, qa[0], qa[1], {dot: "#5f8f3e"}); }
      }
      /* barre d'échelle */
      var sc0 = iso(L + 1.5, L + 0.8), sc1 = iso(L + 1.5 + 10, L + 0.8); if (sc1[1] < botY + 20 && sc1[0] < W - 10){ D.cap(ctx, sc0[0], sc0[1], sc1[0], sc1[1], 3, "#ffffff"); D.T(ctx, "10 m", (sc0[0] + sc1[0]) / 2 + 12, (sc0[1] + sc1[1]) / 2 + 4, {s: 12, w: 800, c: "#ffffff", a: "left"}); }
      /* cartouche du résultat */
      var persons = 1e6 / A, cw = mob ? W - 20 : Math.min(300, W - 150);
      D.card(ctx, 10, 10, cw, mob ? 76 : 92, {r: 12, fill: "rgba(255,255,255,.94)", stroke: false});
      D.T(ctx, "surface pour nourrir 1 personne", 22, 26, {s: 12, w: 800, c: "#5f6b7a", a: "left"});
      D.T(ctx, nf(A) + " m²", 22, mob ? 52 : 55, {s: mob ? 24 : 28, w: 800, c: okD ? "#1d6a4f" : "#a3281a", a: "left"});
      D.T(ctx, "soit " + nf(persons) + " personnes pour 100 ha", 22, mob ? 74 : 82, {s: 12, w: 700, c: "#3d4b5e", a: "left"});
      D.T(ctx, okD ? "défi réussi" : "défi : ≤ 1 000 m²", 10 + cw - 12, mob ? 52 : 55, {s: 12, w: 800, c: okD ? "#1d6a4f" : "#9a5208", a: "right"});
      /* l'assiette */
      var pr = mob ? 50 : 60, px = W - pr - 14, py = pr + 12;
      if (mob){ px = pr + 12; py = 92 + pr; }
      plate = {x: px, y: py, r: pr}; drawPlate(ctx, px, py, pr, pp);
      F.lab(ctx, Math.round(pp) + " % animal", mob ? px + pr + 10 : px, mob ? 130 : py + pr + 15, {dot: "#9a4a2c", a: mob ? "left" : "center"});
      if (mob){ F.lab(ctx, txh, px + pr + 10, 156, {a: "left", dot: "#d9b13f"}); F.lab(ctx, txa, px + pr + 10, 182, {a: "left", dot: "#5f8f3e"}); F.lab(ctx, "objectif (pointillés) : 1 000 m²", px + pr + 10, 208, {a: "left"}); }
      if (mob) F.lab(ctx, "← glisse sur l'assiette", px + pr + 10, 104, {a: "left"});
      else F.lab(ctx, "glisse sur l'assiette", px, py + pr + 42, {});
      F.lab(ctx, "prairies non comptées", mob ? 6 : W - 6, mob ? topY + 6 : H - 16, {a: mob ? "left" : "right", dot: "#9ab57a"});
      ro.set(0, nf(A) + " m²"); ro.set(1, nf(persons)); ro.set(2, "× " + S.fmt(A / S0m, 1));
      var pmax = (TG / S0m - 1) / (1 / (eta.value / 100) - 1) * 100;
      nt.set(okD ? "Défi réussi : " + nf(persons) + " personnes pour 100 ha (" + nf(A) + " m² chacune, dont " + nf(Aa) + " m² pour nourrir les animaux)." : "Pas encore : avec un rendement de " + eta.value + " %, il faut descendre sous <b>" + S.fmt(pmax, 1) + " %</b> de calories animales (objectif : 1 000 personnes, soit 1 000 m² par personne). Ici, " + nf(Aa) + " m² sur " + nf(A) + " servent à nourrir les animaux, pour seulement " + Math.round(pp) + " % des calories.", okD ? "ok" : "warn");
    }
    k.draw(render);
    var Lp = k.loop(function(dt){ T += dt;
      if (demo){ dT += dt; p.set(50 + 40 * Math.cos(dT / 20 * 6.2832)); }
      render(); });
    Lp.play();
  }
});

/* ===== 4 · Bioaccumulation ===== */
/* <v8 b3-c02-bioaccumulation> */
(function(){
var D = SFA.LX8;
/* refonte vague 8 (31/12/2026) : une mare en coupe ; le polluant (points rouges) passe de proie en prédateur et se concentre dans le héron */
var FA = D.FA /* défini plus haut dans ce fichier, avec b3-c02-pyramide-energie */, NOM = ["algues", "daphnies", "gardon", "perche", "héron"], NOMS = ["Algues", "Daphnies", "Gardon", "Perche", "Héron"], ESP = ["algue", "daphnie", "gardon", "perche", "heron"], BCF = 1e4, SEUIL = 500, MANGE = 10, RG = "#d22f27";
SFA.sim({
  id: "b3-c02-bioaccumulation", ch: "c02", tag: "Original · niche",
  titre: "Bioaccumulation : un poison de plus en plus concentré",
  resume: "Une mare à peine polluée, et un héron 625 fois plus contaminé que les algues : suis le poison de proie en prédateur.",
  but: "Clique un être vivant : il mange, et son calcul s'affiche. Glisse la vanne du tuyau pour changer la pollution de l'eau, puis règle la part du polluant que le corps garde. Qui dépasse le seuil ?",
  aRetenir: "Un polluant persistant (mercure, PCB, certains pesticides) est peu éliminé : il reste dans le corps, c'est la bioaccumulation. Un prédateur mange beaucoup de proies contaminées et garde une partie de leur polluant : la concentration augmente à chaque maillon (on parle aussi de bioamplification). Les derniers maillons, grands poissons, oiseaux, humains, sont les plus exposés.",
  piege: "Un poison très dilué dans l'eau n'est pas sans danger : tout se joue en haut de la chaîne. Mais tous les polluants ne s'accumulent pas : ceux que l'organisme élimine ou dégrade ne se concentrent pas. Et l'énergie, elle, diminue le long de la chaîne.",
  build: function(k, S){
    var c = k.canvas(600, {studio: true}), V = D.view(c, 600), tick = D.clock(), G = {}, TF = 25;
    var A = [1.2, 3.3, 5.6, 7.9, 10.2], TT = A.map(function(a){ return a + 0.35; });   /* début du repas ; puis titre, étiquette et valeur changent ensemble */
    var st = {eau: 1, r: 0.5, p: [0, 0, 0, 0, 0], sel: 4, rep: -1, tr: 0, T: 0, drag: null, wake: 5};
    var sE = k.slider("Polluant dans l'eau", 0.1, 5, 0.1, 1, "ng/L", function(v){ stop(); st.eau = v; });
    var sR = k.slider("Part du polluant gardée dans le corps", 5, 100, 5, 50, "%", function(v){ stop(); st.r = v / 100; });
    var demo = D.demo(k, start);
    var ro = k.readouts(["À chaque maillon", "Algues (phytoplancton)", "Héron", "Seuil dépassé à partir de"]), nt = D.note(k);
    function first1(t){ for (var i = 4; i > 0; i--) if (t >= TT[i]) return i; return 0; }   /* étape du titre */
    function fac(){ return Math.round(MANGE * st.r * 1000) / 1000; }
    function conc(){ var v = [st.eau * BCF / 1000], i; for (i = 1; i < 5; i++) v.push(v[i - 1] * fac()); return v; }   /* 1 ng/L ≈ 1 ng/kg ; valeurs en µg/kg */
    function fmt(v){ return D.nz(v, v >= 100 ? 0 : v >= 10 ? 1 : v >= 1 ? 2 : v >= 0.1 ? 3 : 4); }
    function val(v){ var s = fmt(v), n = +s.replace(/[\u202f\s]/g, "").replace(",", "."); return (Math.abs(v - n) > 1e-6 * v ? "≈ " : "") + s; }
    function stop(){ if (demo.on){ demo.stop(); st.eau = sE.value; st.r = sR.value / 100; st.sel = 4; st.rep = -1; } for (var i = 0; i < 5; i++) st.p[i] = 1; st.wake = 5; }
    function start(){ st.eau = 1; st.sel = 4; drive(0); }
    function drive(t){ st.rep = -1; for (var i = 0; i < 5; i++) st.p[i] = D.ease(D.u(t, TT[i] - 0.1, TT[i] + 0.5)); st.eau = 1; if (t >= 15.2 && t < 17.3){ st.rep = 4; st.tr = t - 15.2; } st.r = D.lerp(0.5, 0.05, D.ease(D.u(t, 18.9, 20.7))); for (i = 1; i < 5; i++) if (t >= A[i] && t < A[i] + 1.9){ st.rep = i; st.tr = t - A[i]; } sE.set(1); sR.set(Math.max(5, Math.round(st.r * 20) * 5)); }
    function titre(t){ return D.titre(t, [[0, "Un poison dans la mare ?", ["1 ng/L dans l'eau, presque rien. Et dans le héron ?", "l'eau : presque rien. Et le héron ?"]],
      [TT[0], "Algues : 10 µg/kg", ["elles captent le polluant : 10 000 fois plus que l'eau", "déjà 10 000 fois plus que l'eau"]],
      [TT[1], "Daphnies : 50 µg/kg", ["10 kg d'algues mangés pour 1 kg de daphnies : × 5", "elles mangent les algues : × 5"]],
      [TT[2], "Gardon : 250 µg/kg", ["il mange beaucoup de daphnies et garde leur poison", "il mange les daphnies : encore × 5"]],
      [TT[3], [["Perche : 1 250 µg/kg", RG]], ["encore × 5 : le seuil de 500 µg/kg est dépassé", "× 5 : seuil de 500 dépassé"]],
      [TT[4], [["Héron : 6 250 µg/kg", RG]], ["625 fois plus que les algues : × 5, quatre fois de suite", "625 fois plus que les algues"]],
      [15.2, "Pourquoi × 5 ?", ["10 kg de proies mangés, 50 % du poison gardé : 10 × 0,5", "10 kg de proies × 50 % gardés = 5"]],
      [18.6, "Et si le corps l'élimine ?", ["il ne garde plus que 5 % du polluant : 10 × 0,05 = 0,5", "5 % gardés : 10 × 0,05 = 0,5"]],
      [21, [["Héron : 0,625 µg/kg", D.GREEN]], ["polluant éliminé : il ne s'accumule plus dans la chaîne", "éliminé, il ne s'accumule plus"]]]); }
    /* ---- gestes ---- */
    c.pointer(function(type, q){ if (type !== "move") st.wake = 5; var p = V.pt(q), van = G.van && Math.hypot(p.x - G.van[0], p.y - G.van[1]) < 24, h = -1, bd = 1e9;
      (G.pos || []).forEach(function(z, i){ var d = Math.hypot((p.x - z[0]) / z[2], (p.y - z[1]) / z[3]); if (d < 1 && d < bd){ bd = d; h = i; } }); (G.cer || []).forEach(function(z, i){ if (Math.abs(p.x - z[0]) < G.pas / 2 && p.y > z[1] - 34 && p.y < z[1] + 66) h = i; });
      if (type === "move"){ c.cv.style.cursor = van ? "ew-resize" : h >= 0 ? "pointer" : "default"; return; }
      if (type === "down"){ if (van){ stop(); st.drag = [p.x, st.eau]; } else if (h >= 0){ stop(); st.sel = h; if (h > 0){ st.rep = h; st.tr = 0; } } }
      if (type === "drag" && st.drag){ st.eau = Math.round(D.clamp(st.drag[1] + (p.x - st.drag[0]) / 28, 0.1, 5) * 10) / 10; sE.set(st.eau); }
      if (type === "up") st.drag = null; k.redraw(); });
    /* ---- décor de la mare ---- */
    function mare(ctx, W, x0, y0, w, h, ys){ var dk = D.dk(ctx), T = st.T, i, xb = W - (W < 420 ? 132 : 176), yb = y0 + h;
      D.card(ctx, x0, y0, w, h);
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, x0, y0, w, h, 12); ctx.clip();
        ctx.fillStyle = D.lin(ctx, 0, y0, 0, ys, dk ? [[0, "#16243a"], [1, "#1d3350"]] : [[0, "#ffffff"], [1, "#e6f2f8"]]); ctx.fillRect(x0, y0, w, ys - y0);
        /* roseaux derrière le héron */
        for (i = 0; i < 9; i++){ var rx = W - 20 - i * 15 - (i % 3) * 5, sw = Math.sin(T * 0.9 + i) * 3, rt = y0 + 34 + (i * 37 % 46), cr = dk ? "#2f5444" : "#a9c79a"; ctx.strokeStyle = cr; ctx.lineWidth = 2.4; ctx.lineCap = "round"; ctx.beginPath(); ctx.moveTo(rx, ys + 40); ctx.quadraticCurveTo(rx, rt + 60, rx + sw, rt); ctx.stroke(); if (i % 2){ ctx.strokeStyle = dk ? "#6a543c" : "#b79a78"; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(rx + sw, rt); ctx.lineTo(rx + sw * 0.8, rt + 19); ctx.stroke(); } else { ctx.fillStyle = cr; ctx.beginPath(); ctx.moveTo(rx, ys + 20); ctx.quadraticCurveTo(rx - 14, rt + 60, rx - 22 + sw, rt + 34); ctx.quadraticCurveTo(rx - 6, rt + 66, rx + 3, ys + 20); ctx.fill(); } }
        /* eau */
        ctx.beginPath(); ctx.moveTo(x0, ys); for (i = 0; i <= w; i += 6) ctx.lineTo(x0 + i, ys + Math.sin(i * 0.05 + T * 1.6) * 1.6); ctx.lineTo(x0 + w, ys); ctx.lineTo(x0 + w, yb); ctx.lineTo(x0, yb); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, ys, 0, yb, dk ? [[0, "#2a5a78"], [1, "#143347"]] : [[0, "#cfe9f3"], [0.6, "#b2d9e8"], [1, "#94c5d8"]]); ctx.fill();
        ctx.strokeStyle = dk ? "#7fb4d0" : "#ffffff"; ctx.lineWidth = 2; ctx.beginPath(); for (i = 0; i <= w; i += 6) ctx.lineTo(x0 + i, ys + Math.sin(i * 0.05 + T * 1.6) * 1.6); ctx.lineTo(x0 + w, ys); ctx.stroke();
        for (i = 0; i < 4; i++){ var lx = x0 + 60 + i * w * 0.2; ctx.fillStyle = "rgba(255,255,255," + (dk ? 0.03 : 0.13) + ")"; ctx.beginPath(); ctx.moveTo(lx, ys + 3); ctx.lineTo(lx + 24, ys + 3); ctx.lineTo(lx - 6, yb); ctx.lineTo(lx - 54, yb); ctx.fill(); }
        /* berge et fond */
        ctx.beginPath(); ctx.moveTo(x0, yb - 9); ctx.bezierCurveTo(x0 + w * 0.3, yb - 15, xb - 60, yb - 6, xb - 22, yb - 42); ctx.bezierCurveTo(xb - 4, yb - 76, xb - 8, G.sol + 16, xb + 26, G.sol + 2); ctx.lineTo(x0 + w, G.sol - 6); ctx.lineTo(x0 + w, yb); ctx.lineTo(x0, yb); ctx.closePath(); ctx.fillStyle = D.lin(ctx, 0, G.sol, 0, yb, dk ? [[0, "#5d5238"], [1, "#393225"]] : [[0, "#c9b387"], [1, "#a58a5c"]]); ctx.fill();
        for (i = 0; i < 14; i++){ var gx = xb + 6 + i * 13 % (W - xb - 24), gy = G.sol + 26 + i * 41 % (yb - G.sol - 36); ctx.fillStyle = dk ? "rgba(0,0,0,.18)" : "rgba(110,86,50,.22)"; ctx.beginPath(); ctx.ellipse(gx, gy, 5, 3, 0, 0, 6.2832); ctx.fill(); }
        ctx.restore(); }); }
    /* tuyau et vanne : le polluant sort et se dilue */
    function tuyau(ctx, x, y, ys){ var dk = D.dk(ctx), T = st.T, i, n = Math.round(3 + st.eau * 3.4), a = (st.eau - 0.1) / 4.9 * 5.2;
      D.raw(ctx, function(){ ctx.fillStyle = dk ? "rgba(127,180,208,.5)" : "rgba(150,205,225,.85)"; ctx.beginPath(); ctx.moveTo(x + 60, y - 5); ctx.quadraticCurveTo(x + 72, y - 3, x + 73 + st.eau, ys + 1); ctx.lineTo(x + 65 - st.eau, ys + 1); ctx.quadraticCurveTo(x + 66, y + 6, x + 60, y + 5); ctx.fill();
        for (i = 0; i < n; i++){ var u = (T * 0.34 + i / n) % 1, px, py; if (u < 0.18){ px = x + 60 + 9 * u / 0.18; py = y + (ys - y) * Math.pow(u / 0.18, 2); } else { var z = (u - 0.18) / 0.82, an = i * 2.4; px = x + 69 + z * (20 + 34 * Math.cos(an)); py = ys + z * (18 + 26 * Math.abs(Math.sin(an))); } ctx.globalAlpha = 1 - D.u(u, 0.25, 0.95); D.disc(ctx, px, py, 2, RG); } ctx.globalAlpha = 1;
        ctx.fillStyle = D.lin(ctx, 0, y - 9, 0, y + 9, [[0, "#c3ccd6"], [0.4, "#8f9cab"], [1, "#5e6b7b"]]); ctx.fillRect(x, y - 8, 58, 16); D.rr(ctx, x + 53, y - 10, 9, 20, 2); ctx.fill(); ctx.fillStyle = "#5e6b7b"; ctx.fillRect(x + 27, y - 19, 5, 12);
        ctx.strokeStyle = RG; ctx.lineWidth = 3.4; ctx.beginPath(); ctx.arc(x + 29.5, y - 27, 11, 0, 6.2832); ctx.stroke(); ctx.lineWidth = 2.4; for (i = 0; i < 3; i++){ ctx.beginPath(); ctx.moveTo(x + 29.5 - 10 * Math.cos(a + i * 1.047), y - 27 - 10 * Math.sin(a + i * 1.047)); ctx.lineTo(x + 29.5 + 10 * Math.cos(a + i * 1.047), y - 27 + 10 * Math.sin(a + i * 1.047)); ctx.stroke(); } D.disc(ctx, x + 29.5, y - 27, 3.4, "#7d1a14"); });
      G.van = [x + 29.5, y - 27]; if (!demo.on && !st.drag) D.appel(ctx, G.van[0], G.van[1], 14, D.RED, T); }
    function render(){
      var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, T = st.T, v = conc(), f = fac(), i, dk = D.dk(ctx), vu = [], first = -1;
      for (i = 0; i < 5; i++) vu.push(!on || t >= TT[i]); for (i = 4; i >= 0; i--) if (v[i] > SEUIL) first = i;
      /* bandeau */
      if (on){ var h = titre(t); D.head(ctx, W, h[1], h[2], null, 1, h[3]); }
      else { var j = st.sel, rt = Math.pow(f, 4), s2 = j === 0 ? ["elles captent le polluant : 10 000 fois plus que l'eau", "10 000 fois plus que l'eau"] : j === 4 && st.rep < 0 ? f > 1 ? [val(rt) + " fois plus que les algues : × " + D.nz(f, 1) + " à chaque maillon", val(rt) + " fois plus que les algues"] : f === 1 ? ["autant que les algues : × 1 à chaque maillon"] : ["moins que les algues : × " + D.nz(f, 1) + " à chaque maillon"] : ["10 kg mangés × " + D.nz(st.r * 100, 0) + " % gardés × " + val(v[j - 1]) + " µg/kg", "10 × " + D.nz(st.r * 100, 0) + " % × " + val(v[j - 1]).replace("≈ ", "") + " µg/kg"];
        D.head(ctx, W, [[NOMS[j] + " : " + val(v[j]) + " µg/kg", v[j] > SEUIL ? RG : D.GREEN]], s2); }
      /* la mare */
      var y0 = 90, hm = 318, ys = y0 + 122, S4 = 152, xh = W - (mob ? 80 : 100), yh = y0 + 88; G.sol = yh + S4 / 2; mare(ctx, W, 10, y0, W - 20, hm, ys);
      var e = W - 335, pas = (W - 26) / 5, R = Math.min(32, pas / 2 - 4), aire = Math.PI * R * R, RI = R - 8.4, ai2 = Math.PI * RI * RI;   /* dans un échantillon, aucun point à moins de 6 px du bord */
      var taille = [15, 40, 64 + e * 0.06, 92 + e * 0.12, S4], P = [[62 + e * 0.12, ys + 58], [47 + e * 0.1, ys + 118], [102 + e * 0.32, ys + 160], [142 + e * 0.5, ys + 88], [xh, yh]];
      for (i = 1; i < 4; i++){ P[i][0] += Math.sin(T * 0.7 + i * 2) * (i === 1 ? 5 : 7); P[i][1] += Math.sin(T * 0.9 + i) * 3; }
      tuyau(ctx, 10, y0 + 82, ys);
      var rep = st.rep, tr = st.tr, cou = rep === 4 ? D.ease(D.u(tr, 0, 0.3)) * (1 - D.ease(D.u(tr, 1.5, 1.9))) : 0, bouche = [null, [P[1][0] + 8, P[1][1] - 8], [P[2][0] + taille[2] * 0.48, P[2][1]], [P[3][0] - taille[3] * 0.48, P[3][1]], [xh - 0.47 * S4, yh + 0.26 * S4]];
      function dens(n){ return v[n] * st.p[n] / 10 / aire; } function rp(d){ return d > 0 ? D.clamp(0.42 / Math.sqrt(d), 0.8, 2.4) : 1; }
      /* algues : dérivent près de la surface ; un point rouge pour dix unités, à la même densité que les échantillons */
      var NA = 13, da = dens(0) * 13 * 200; for (i = 0; i < NA; i++){ var ax = 24 + (i * 0.618034 % 1) * (92 + e * 0.32) + Math.sin(T * 0.5 + i * 1.7) * 5, ay = ys + 24 + (i * 0.754878 % 1) * 62 + Math.cos(T * 0.6 + i) * 4; FA.dess(ctx, "algue", ax, ay, 16 + i % 3 * 2, {k: i, rot: i * 0.7 + T * 0.1}); var q = D.clamp(da - i, 0, 1); if (q > 0.02){ D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha = q; D.disc(ctx, ax, ay, 2.6, RG); ctx.restore(); }); } }
      /* repas : dix proies filent vers la bouche du prédateur */
      function proies(){ if (rep < 1) return; var n = rep - 1, a = P[n], b = bouche[rep], s0 = [16, 15, 24, 34][n]; for (var m = 0; m < 10; m++){ var u = D.u(tr, m * 0.11, m * 0.11 + 0.72); if (u <= 0 || u >= 1) continue; var an = m * 2.4, sx = a[0] + Math.cos(an) * (18 + n * 5), sy = a[1] + Math.sin(an) * 14, w = u * u, x = D.lerp(sx, b[0], w), y = D.lerp(sy, b[1], w); FA.dess(ctx, ESP[n], x, y, s0 * (1 - 0.35 * w), {k: m, t: T + m, f: n > 0 && b[0] < sx ? -1 : 1, al: D.clamp((1 - u) * 6, 0, 1)}); } }
      for (i = 1; i < 5; i++){ var fc = i === 3 ? -1 : 1, d = dens(i), o = {t: T, f: fc, cou: i === 4 ? cou : 0}; if (i === rep && i < 4) o.rot = Math.sin(tr * 14) * 0.03; FA.dess(ctx, ESP[i], P[i][0], P[i][1], taille[i], o); if (d > 0) FA.points(ctx, ESP[i], P[i][0], P[i][1], taille[i], d, rp(d), RG, o); }
      proies();
      /* pieds du héron dans l'eau */
      D.raw(ctx, function(){ ctx.strokeStyle = dk ? "rgba(160,205,230,.7)" : "rgba(255,255,255,.95)"; ctx.lineWidth = 1.6; [[xh + 6, 9], [xh + 21, 8]].forEach(function(z){ var u = (T * 0.5 + z[1]) % 1; ctx.globalAlpha = 1 - u; ctx.beginPath(); ctx.ellipse(z[0], ys + 2, 4 + 12 * u, 1.4 + 2.6 * u, 0, 0, 6.2832); ctx.stroke(); }); ctx.globalAlpha = 1; });
      G.pos = [[P[0][0] + 8, P[0][1] - 4, 56, 38]]; for (i = 1; i < 4; i++) G.pos.push([P[i][0], P[i][1], Math.max(26, taille[i] * 0.55), Math.max(24, taille[i] * 0.36)]); G.pos.push([xh, yh, 62, 76]);
      if (!on && st.rep < 0 && st.sel < 4 && st.sel > 0) D.appel(ctx, P[st.sel][0], P[st.sel][1], taille[st.sel] * 0.6, D.BLUE, T);
      D.tag(ctx, "eau : " + D.nz(st.eau, 1) + " ng/L", 22, y0 + 20, {s: 13.5, c: D.RED, a: "left"});
      var lab = on ? t >= 15.2 && t < 18.6 ? 4 : t >= TT[4] + 2.6 ? 0 : first1(t) : Math.max(0, rep);
      if (lab > 0){ var L = [[], ["10 kg d'algues", "→ 1 kg de daphnies"], ["10 kg de daphnies", "→ 1 kg de gardon"], ["10 kg de gardons", "→ 1 kg de perche"], ["10 kg de perches", "→ 1 kg de héron"]][lab], ww = Math.max(D.tw(ctx, L[0], 13, 800), D.tw(ctx, L[1], 13, 800)); D.card(ctx, W - 32 - ww, y0 + hm - 58, ww + 14, 46, 8); D.T(ctx, L[0], W - 25, y0 + hm - 45, {s: 13, w: 800, a: "right"}); D.T(ctx, L[1], W - 25, y0 + hm - 25, {s: 13, w: 800, a: "right", c: D.BLUE}); }
      /* échantillons de même masse */
      var y1 = y0 + hm + 8, yc = y1 + 62; D.card(ctx, 10, y1, W - 20, 590 - y1); G.cer = []; G.pas = pas;
      D.fit(ctx, ["échantillons de même masse : 1 point rouge = 10 µg/kg", "même masse, 1 point = 10 µg/kg"], 22, y1 + 17, W - 44, {s: 13.5, w: 800, a: "left"});
      for (i = 0; i < 5; i++){ var x = 13 + pas * (i + 0.5), n = v[i] * st.p[i] / 10, dn = n / ai2, sup = v[i] > SEUIL && vu[i], dep = sup && v[i] * st.p[i] > SEUIL, al = vu[i] ? 1 : 0.55; G.cer.push([x, yc]);
        D.raw(ctx, function(){ ctx.save(); ctx.beginPath(); ctx.arc(x, yc, R, 0, 6.2832); ctx.fillStyle = dk ? "#22344f" : "#f3efe6"; ctx.fill(); if (n > 0){ ctx.clip(); if (n > 700){ ctx.globalAlpha = D.u(n, 700, 1600); ctx.fillStyle = RG; ctx.fill(); ctx.globalAlpha = 1; } FA.disque(ctx, x, yc, RI, n, rp(dn), RG); } ctx.restore(); ctx.strokeStyle = dep ? RG : dk ? "#5b7196" : "#b7c1cd"; ctx.lineWidth = dep ? 3.4 : 1.6; ctx.beginPath(); ctx.arc(x, yc, R, 0, 6.2832); ctx.stroke(); });
        if (!on && i === st.sel){ ctx.strokeStyle = D.BLUE; ctx.lineWidth = 2; ctx.setLineDash([4, 3]); ctx.beginPath(); ctx.arc(x, yc, R + 4.5, 0, 6.2832); ctx.stroke(); ctx.setLineDash([]); }
        if (i && pas - 2 * R > 34 && vu[i]) D.T(ctx, "× " + D.nz(f, 1), x - pas / 2, yc, {s: 13, w: 800, c: D.BLUE});
        D.T(ctx, NOM[i], x, yc + R + 14, {s: 13, w: 700, c: D.MUT}); D.fit(ctx, vu[i] ? fmt(v[i]) : "?", x, yc + R + 32, pas - 3, {s: mob ? 14.5 : 17, w: 800, c: !vu[i] ? D.MUT : sup ? RG : D.INK}); }
      D.fit(ctx, ["en µg/kg. Cercle rouge : au-dessus du seuil d'exemple, " + SEUIL + " µg/kg", "en µg/kg ; cercle rouge : plus de " + SEUIL + " (seuil)"], 22, 590 - 15, W - 44, {s: 13, w: 700, c: D.MUT, a: "left"});
      V.end();
      var fx = !on || t >= TT[1] && t < 18.6 || t >= 21, h4 = !on || t >= TT[4] && t < 18.6 || t >= 21;
      ro.set(0, fx ? "× " + D.nz(f, 1) : "?"); ro.set(1, vu[0] ? val(v[0]) + " µg/kg" : "?"); ro.set(2, h4 ? val(v[4]) + " µg/kg" : "?"); ro.set(3, h4 ? first < 0 ? "aucun maillon" : NOM[first] : "?");
      var mod = " Modèle : 10 kg de proies donnent 1 kg de prédateur. Valeurs et seuil d'exemple (ordre de grandeur du mercure dans les poissons).";
      if (on && !h4) nt("Chaque prédateur mange beaucoup de proies et garde une partie de leur polluant. Compare des échantillons de même masse." + mod);
      else if (f < 1) nt("Le corps élimine presque tout : la concentration baisse à chaque maillon. Un polluant éliminé ne s'accumule pas." + mod, "ok");
      else if (f === 1) nt("Le corps garde 10 % du polluant : 10 × 0,10 = 1. La concentration reste la même à chaque maillon." + mod, "ok");
      else if (first < 0) nt("Aucun maillon ne dépasse le seuil d'exemple, mais la concentration monte à chaque maillon : × " + D.nz(f, 1) + "." + mod, "ok");
      else nt("Le seuil d'exemple est dépassé à partir " + ["des algues", "des daphnies", "du gardon", "de la perche", "du héron"][first] + ", alors que l'eau contient à peine " + D.nz(st.eau, 1) + " ng/L de polluant." + mod, "warn");
    }
    start(); k.draw(function(){ st.wake = 5; render(); });
    k.loop(function(){ var dt = tick(); st.T += dt;
      if (demo.on){ demo.t += dt; if (demo.t > TF){ demo.t = 0; start(); } else drive(demo.t); } else if (st.rep > 0){ st.tr += dt; if (st.tr > 2) st.rep = -1; }
      render(); }).play();
  }
});
})();
/* </v8 b3-c02-bioaccumulation> */
})();
