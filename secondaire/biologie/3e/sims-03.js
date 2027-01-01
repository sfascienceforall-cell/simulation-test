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
function actT(t){ return t<=37 ? Math.pow(2,(t-37)/10) : Math.max(0,1-Math.pow((t-37)/18,2)); }
function actPH(ph,opt,sd){ return Math.exp(-Math.pow((ph-opt)/sd,2)/2); }

/* ===== 1 · Voyage d'un repas ===== */
/* <v8 b3-c03-voyage-repas> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « labo épuré » : le tube digestif en grand, le repas qu'on suit ou qu'on attrape, et la part digérée dans chaque organe */
var H = 620;
SFA.sim({
  id:"b3-c03-voyage-repas", ch:"c03", tag:"Classique · tombe souvent",
  titre:"Le voyage d'un repas dans le tube digestif",
  resume:"Suis un aliment de la bouche au gros intestin : durée, pH, enzymes, et la part digérée dans chaque organe.",
  but:"Attrape le repas et fais-le avancer dans le tube digestif, ou touche un organe à droite. Change d'aliment : où est-il digéré ? La loupe montre ses molécules.",
  aRetenir:"La digestion mécanique (mastication, brassage de l'estomac) fragmente l'aliment ; la digestion chimique découpe ses molécules (amidon, protéines, lipides) en nutriments plus petits, grâce à des enzymes. Chaque enzyme travaille à un endroit précis, à un pH précis. La plus grande partie de la digestion se fait dans l'intestin grêle.",
  piege:"L'estomac ne fait que commencer la digestion des protéines : ce n'est pas lui qui absorbe l'essentiel des nutriments. Digestion ≠ élimination : les selles sont les restes non digérés, l'urine est une autre voie. (Durées, pH et parts digérées : valeurs indicatives.)",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 26, T0 = 0, G = {}, drag = false, joue = false, pv = 20;
    var food = k.seg("Aliment", [["pain", "Pain (amidon)"], ["viande", "Œuf, viande (protéines)"], ["beurre", "Beurre (lipides)"], ["pomme", "Pomme (sucres, fibres)"]], "pain", stop), pr = k.slider("Avancement dans le tube", 0, 100, 1, 20, "%", stop);
    k.button("▶ Avancer / pause", function(){ var j = joue; stop(); joue = !j; if (joue && pv >= 100){ pv = 0; pr.set(0); } }, true);
    var demo = D.demo(k, function(){ joue = false; food.set("pain"); drive(0); }), ro = k.readouts(["Organe", "pH", "Temps écoulé", "Digéré (nutriments prêts)"]), nt = D.note(k);
    function stop(){ demo.stop(); joue = false; pv = +pr.value; }
    function va(t, L){ var i, r = L[0][1]; for (i = 1; i < L.length; i++) if (t > L[i - 1][0]) r = D.lerp(L[i - 1][1], L[i][1], D.u(t, L[i - 1][0], L[i][0])); return r; }
    function drive(t){ pv = va(t, [[0, 1], [3.4, 7.9], [4.9, 7.96], [6.8, 14], [11.2, 40], [16.6, 69.9], [20.8, 69.95], [21.2, 71], [26, 99]]); pr.set(Math.round(pv)); }
    var OG = [{n:"Bouche", a:0, b:8, pH:6.8, d:"1 min"}, {n:"Œsophage", a:8, b:14, pH:6.8, d:"30 s"}, {n:"Estomac", a:14, b:40, pH:2, d:"3 h"}, {n:"Intestin grêle", a:40, b:70, pH:8, d:"4 h"}, {n:"Gros intestin", a:70, b:100, pH:6.5, d:"17 h"}],
      TIME = [[0, 0], [8, 1], [14, 1.5], [40, 180], [70, 420], [100, 1440]], DIG = {pain:[[0, 0], [8, 5], [14, 5], [40, 6], [70, 100], [100, 100]], viande:[[0, 0], [14, 0], [40, 30], [70, 100], [100, 100]], beurre:[[0, 0], [14, 0], [40, 8], [70, 100], [100, 100]], pomme:[[0, 0], [40, 0], [70, 90], [100, 90]]};
    var FC = {pain:["#d9a04a", "#f0cd8c", "#e8912a"], viande:["#a9503c", "#d99a80", "#7a4fc4"], beurre:["#e3b93a", "#f8e39a", "#c79a12"], pomme:["#9fb54a", "#dbe3a0", "#e8912a"]}, VT = "#0f7a5c";
    var NOM = {pain:["amidon", "glucose"], viande:["protéines", "acides aminés"], beurre:["lipides", "acides gras"], pomme:["fibres", "sucres"]}, QUI = {pain:"pain", viande:"viande", beurre:"beurre", pomme:"pomme"};
    var TXT = {
      pain:["Mastication (digestion mécanique) et amylase de la salive : la découpe de l'amidon commence.", "Transport par des ondes de contraction (péristaltisme) : aucune digestion.", "Brassage ; l'acide arrête l'amylase de la salive : presque plus de digestion de l'amidon.", "Amylase du pancréas puis enzymes de l'intestin : amidon → glucose. Le glucose passe dans le sang.", "Il reste surtout des fibres : absorption d'eau, action des bactéries."],
      viande:["Mastication seulement : aucune enzyme de la bouche ne digère les protéines.", "Transport par des ondes de contraction (péristaltisme).", "Acide (pH ≈ 2) et pepsine : les protéines sont coupées en morceaux.", "Enzymes du pancréas et de l'intestin : morceaux de protéines → acides aminés, qui passent dans le sang.", "Peu de nutriments restants : absorption d'eau, formation des selles."],
      beurre:["Le beurre fond à 37 °C, mais presque aucune digestion chimique ici.", "Transport par des ondes de contraction (péristaltisme).", "Brassage ; très peu de digestion des lipides.", "La bile disperse la graisse en gouttelettes, puis la lipase du pancréas agit : lipides → acides gras et glycérol, absorbés.", "Peu de nutriments restants : absorption d'eau."],
      pomme:["Mastication : les cellules de la pomme sont broyées, glucose et fructose sont libérés.", "Transport par des ondes de contraction (péristaltisme).", "Brassage ; le glucose et le fructose n'ont pas besoin d'être découpés.", "Glucose et fructose, déjà petits, passent directement dans le sang. Les fibres ne sont pas digérées.", "Les fibres nourrissent les bactéries du microbiote ; l'eau est absorbée."]};
    var COURT = {pain:["la salive commence à couper l'amidon", "il descend, sans être digéré", "il est brassé dans l'acide", "les enzymes coupent l'amidon en glucose", "il ne reste que des fibres et de l'eau"], viande:["elle est mâchée, sans être digérée", "elle descend, sans être digérée", "la pepsine commence à couper les protéines", "les protéines deviennent des acides aminés", "il ne reste que peu de chose, et de l'eau"], beurre:["il fond, sans être digéré", "il descend, sans être digéré", "il est brassé, très peu digéré", "la bile le disperse, la lipase le coupe", "il ne reste que peu de chose, et de l'eau"], pomme:["elle est broyée, ses sucres sortent", "elle descend, sans être digérée", "elle est brassée dans l'acide", "ses sucres passent dans le sang", "ses fibres nourrissent les bactéries"]};
    var TI = [[0, "Où ton repas est-il vraiment digéré ?"], [3.4, "La salive commence", "5 % du pain digéré dans la bouche"], [6.8, "L'estomac brasse pendant 3 heures", "son acide arrête l'enzyme de la salive"], [11.2, "L'intestin grêle découpe l'amidon", "avec les enzymes du pancréas"],
      [16.6, [["94 % digérés", VT], [" dans l'intestin grêle"]], "le glucose passe dans le sang"], [21, [["Surtout dans "], ["l'intestin grêle", VT], [""]], "l'estomac n'a digéré que 1 % du pain"]];
    function interp(tab, x){ for (var i = 1; i < tab.length; i++) if (x <= tab[i][0]) return tab[i - 1][1] + (tab[i][1] - tab[i - 1][1]) * (x - tab[i - 1][0]) / (tab[i][0] - tab[i - 1][0] || 1); return tab[tab.length - 1][1]; }
    function fmtT(m){ return m < 1 ? S.fmt(m * 60, 0) + " s" : m < 120 ? S.fmt(m, 0) + " min" : S.fmt(m / 60, 1) + " h"; }
    /* ---- anatomie : lignes lissées (repère du corps : 0 au milieu, y de 0 au sommet du crâne à 490) ---- */
    function lisse(P, n){ var L = [], i, j; n = n || 10; for (i = 0; i < P.length - 1; i++){ var a = P[Math.max(0, i - 1)], b = P[i], d = P[i + 1], e = P[Math.min(P.length - 1, i + 2)]; for (j = 0; j < n; j++){ var u = j / n, u2 = u * u, u3 = u2 * u; L.push([0, 1].map(function(q){ return 0.5 * (2 * b[q] + (d[q] - a[q]) * u + (2 * a[q] - 5 * b[q] + 4 * d[q] - e[q]) * u2 + (3 * b[q] - a[q] - 3 * d[q] + e[q]) * u3); })); } } L.push(P[P.length - 1]); return L; }
    function mes(L){ var s = [0], i; for (i = 1; i < L.length; i++) s.push(s[i - 1] + Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1])); L.s = s; L.l = s[s.length - 1]; return L; }
    function en(L, d){ d = D.clamp(d, 0, L.l); var i = 1; while (i < L.length - 1 && L.s[i] < d) i++; var u = (d - L.s[i - 1]) / (L.s[i] - L.s[i - 1] || 1); return [D.lerp(L[i - 1][0], L[i][0], u), D.lerp(L[i - 1][1], L[i][1], u)]; }
    function part(L, a, b){ a = D.clamp(a, 0, L.l); b = D.clamp(b, 0, L.l); var P = [en(L, a)], i; for (i = 0; i < L.length; i++) if (L.s[i] > a && L.s[i] < b) P.push(L[i]); P.push(en(L, b)); return P; }
    var GR = [[-12, 300], [-34, 302], [-43, 318], [-38, 340], [-18, 346], [12, 338], [36, 344], [52, 356], [42, 371], [22, 366], [0, 374], [-22, 367], [-44, 372], [-53, 385], [-42, 395], [-20, 390], [0, 397], [22, 390], [44, 394], [54, 407], [43, 418], [22, 414], [0, 421], [-20, 414], [-40, 418], [-56, 430], [-74, 432]];
    var CH = [[[-44, 93], [-24, 89], [-4, 92], [6, 106], [7, 120]], [[7, 120], [6, 150], [7, 190], [9, 240]], [[9, 240], [34, 252], [54, 274], [48, 298], [22, 306], [-12, 300]], GR, [[-74, 432], [-86, 418], [-87, 385], [-86, 350], [-74, 327], [-40, 326], [0, 332], [40, 326], [74, 320], [89, 338], [90, 380], [88, 418], [74, 444], [48, 452], [24, 440], [4, 450], [0, 488]]].map(function(p){ return mes(lisse(p)); }), CO = mes(lisse([[-80, 446]].concat([[-87, 418], [-87, 385], [-86, 350], [-74, 327], [-40, 326], [0, 332], [40, 326], [74, 320], [89, 338], [90, 380], [88, 418], [74, 444], [48, 452], [24, 440], [4, 450], [0, 492]])));
    function ou(p){ var i = 0, j; for (j = 0; j < 5; j++) if (p >= OG[j].a) i = j; var o = OG[i]; return {i:i, u:D.clamp((p - o.a) / (o.b - o.a), 0, 1)}; }
    function pos(p){ var o = ou(p), L = CH[o.i]; return en(L, o.u * L.l); }
    function proche(q){ var b = 1e9, r = 0, i, j; for (i = 0; i < 5; i++) for (j = 0; j <= 60; j++){ var z = en(CH[i], j / 60 * CH[i].l), d = Math.hypot(z[0] - q.x, z[1] - q.y); if (d < b){ b = d; r = OG[i].a + (OG[i].b - OG[i].a) * j / 60; } } return [r, b]; }
    /* ---- gestes : le repas s'attrape, les organes se touchent ---- */
    c.pointer(function(type, q){ var p = V.pt(q), z = {x:(p.x - G.cx) / G.f, y:(p.y - G.cy) / G.f}, r = (G.ro || []).filter(function(b){ return D.inBox(b, p, 0); })[0], P = pos(pv), h = Math.hypot(P[0] - z.x, P[1] - z.y) < 30, m = proche(z), pr0 = m[1] < 16;
      if (type === "move"){ c.cv.style.cursor = h ? "grab" : r || pr0 ? "pointer" : "default"; return; } if (type === "down"){ if (r){ stop(); pv = r[4]; pr.set(pv); } else if (h || pr0) drag = true; }
      if (drag && (type === "down" || type === "drag")){ demo.stop(); joue = false; var t = m[0]; if (type === "drag" && Math.abs(t - pv) > 22) t = pv + (t > pv ? 1 : -1); pv = t; pr.set(Math.round(t)); c.cv.style.cursor = "grabbing"; } if (type === "up") drag = false; });
    /* ---- dessin ---- */
    function tr(x, P, col, w, al){ x.save(); if (al != null) x.globalAlpha *= al; x.strokeStyle = col; x.lineWidth = w; x.lineJoin = x.lineCap = "round"; x.beginPath(); P.forEach(function(q, i){ x[i ? "lineTo" : "moveTo"](q[0], q[1]); }); x.stroke(); x.restore(); }
    function tuyau(x, P, w, col, act){ var b = D.shade(col, -0.36); tr(x, P, b, w + 2.6); tr(x, P, D.shade(col, -0.06), w); x.save(); x.translate(-w * 0.1, -w * 0.13); tr(x, P, D.shade(col, 0.20), w * 0.58); x.translate(-w * 0.06, -w * 0.09); tr(x, P, D.shade(col, 0.55), w * 0.17, 0.8); x.restore(); }
    function forme(x, fn, g, b, lw){ x.beginPath(); fn(x); x.closePath(); x.fillStyle = g; x.fill(); if (b){ x.strokeStyle = b; x.lineWidth = lw || 1.5; x.lineJoin = "round"; x.stroke(); } }
    function silhouette(x){ x.moveTo(-114, 640); x.lineTo(-116, 452); x.bezierCurveTo(-116, 404, -102, 372, -102, 330); x.bezierCurveTo(-102, 300, -106, 262, -116, 222); x.bezierCurveTo(-122, 196, -118, 176, -96, 168); x.bezierCurveTo(-62, 156, -26, 160, -25, 138); x.quadraticCurveTo(-26, 128, -32, 121); x.quadraticCurveTo(-46, 121, -51, 113); x.quadraticCurveTo(-53, 106, -51, 102); x.quadraticCurveTo(-57, 99, -52, 94); x.lineTo(-52, 91); x.quadraticCurveTo(-59, 87, -54, 80); x.quadraticCurveTo(-68, 78, -65, 70); x.quadraticCurveTo(-57, 60, -53, 49); x.quadraticCurveTo(-57, 40, -52, 28); x.bezierCurveTo(-42, 4, -14, -4, 8, -1); x.bezierCurveTo(42, 3, 58, 26, 57, 54); x.bezierCurveTo(56, 78, 40, 92, 36, 112); x.bezierCurveTo(33, 128, 32, 142, 42, 149); x.bezierCurveTo(54, 158, 76, 160, 96, 168); x.bezierCurveTo(118, 176, 122, 196, 116, 222); x.bezierCurveTo(106, 262, 102, 300, 102, 330); x.bezierCurveTo(102, 372, 116, 404, 116, 452); x.lineTo(114, 640); }
    function estomac(x, e){ var a = Math.sin(T0 * 2.6) * 3.2 * e, b = Math.sin(T0 * 2.6 + 1.7) * 3.2 * e, d = Math.sin(T0 * 2.6 + 3.2) * 2.6 * e; x.moveTo(2, 236); x.bezierCurveTo(6, 246, 14, 226, 34, 224); x.bezierCurveTo(62, 220, 82 + a, 240, 83 + a, 266); x.bezierCurveTo(84 + b, 294, 64 + b, 322 + d, 32, 322 + d); x.bezierCurveTo(14, 322 + d, 4, 312, -12, 309); x.lineTo(-12, 291); x.bezierCurveTo(4, 292, 22 + d, 294, 27 + d, 281); x.bezierCurveTo(33, 266, 18, 258, 2, 240); }
    function corps(x, dk, o, dg, al2){ var i, j, pi = o.i, u = o.u, L, f = FC[food.value], dim = function(j, col){ return j === pi ? col : D.mix(col, dk ? "#3a4560" : "#dccbc6", dk ? 0.42 : 0.38); };
      forme(x, silhouette, D.lin(x, -110, 0, 116, 0, dk ? [[0, "#22334f"], [0.45, "#2e4264"], [1, "#1c2b46"]] : [[0, "#e9dacf"], [0.42, "#f7ede6"], [1, "#e0cfc3"]]), dk ? "#4a628a" : "#cdb7a9", 1.6);
      x.fillStyle = dk ? "#9fb0cc" : "#8d7769"; x.beginPath(); x.ellipse(-42, 52, 4.2, 2.1, 0.1, 0, 6.2832); x.fill(); x.strokeStyle = dk ? "#4a628a" : "#cdb7a9"; x.lineWidth = 1.6; x.beginPath(); x.ellipse(14, 62, 7, 11, 0.15, -2.2, 1.9); x.stroke();
      /* foie, vésicule, pancréas */
      var li = dim(3, "#9a4a3c"); forme(x, function(x){ x.moveTo(-94, 258); x.bezierCurveTo(-92, 226, -60, 222, -24, 227); x.bezierCurveTo(4, 231, 26, 234, 40, 242); x.bezierCurveTo(22, 262, -10, 268, -34, 282); x.bezierCurveTo(-60, 298, -94, 300, -94, 258); }, D.lin(x, -60, 224, -40, 300, [[0, D.shade(li, 0.26)], [0.5, li], [1, D.shade(li, -0.25)]]), D.shade(li, -0.4), 1.5); x.save(); x.globalAlpha *= 0.3; x.fillStyle = "#ffffff"; x.beginPath(); x.ellipse(-62, 240, 20, 5, -0.25, 0, 6.2832); x.fill(); x.restore();
      forme(x, function(x){ x.ellipse(-48, 289, 7, 12, 0.5, 0, 6.2832); }, dim(3, "#5d9a4a"), dim(3, "#3f6e33"), 1.3);
      /* gros intestin : bosselures, puis bandelette */
      var co = dim(4, "#c98d72"), n = Math.round(CO.l / 15); [3, 0].forEach(function(e){ for (i = 0; i <= n; i++){ var q = en(CO, i / n * CO.l), r = (i > n - 4 ? 9.5 : 13) * (i % 1 ? 1 : 1); x.beginPath(); x.arc(q[0], q[1], r + e / 2, 0, 6.2832); x.fillStyle = e ? D.shade(co, -0.38) : co; x.fill(); } }); x.save(); x.translate(-3.4, -3.8); for (i = 0; i <= n; i++){ var q2 = en(CO, i / n * CO.l); x.beginPath(); x.arc(q2[0], q2[1], i > n - 4 ? 4 : 6.4, 0, 6.2832); x.fillStyle = D.shade(co, 0.20); x.fill(); } x.restore(); tr(x, part(CO, 8, CO.l - 30), D.shade(co, -0.14), 2.2, 0.75);
      for (i = 0; i < n; i++){ q = en(CO, (i + 0.5) / n * CO.l); var q3 = en(CO, (i + 0.5) / n * CO.l + 1.5), an = Math.atan2(q3[1] - q[1], q3[0] - q[0]) + Math.PI / 2, rr = i > n - 5 ? 8 : 11.5; x.save(); x.globalAlpha *= 0.4; x.strokeStyle = D.shade(co, -0.42); x.lineWidth = 1.2; x.beginPath(); x.moveTo(q[0] + Math.cos(an) * rr, q[1] + Math.sin(an) * rr); x.lineTo(q[0] + Math.cos(an) * rr * 0.35, q[1] + Math.sin(an) * rr * 0.35); x.moveTo(q[0] - Math.cos(an) * rr, q[1] - Math.sin(an) * rr); x.lineTo(q[0] - Math.cos(an) * rr * 0.35, q[1] - Math.sin(an) * rr * 0.35); x.stroke(); x.restore(); }
      var pa = dim(3, "#e3b55c"); forme(x, function(x){ x.moveTo(-36, 312); x.bezierCurveTo(-30, 302, -8, 306, 16, 306); x.bezierCurveTo(44, 306, 62, 292, 84, 288); x.bezierCurveTo(88, 296, 70, 312, 44, 318); x.bezierCurveTo(14, 326, -10, 322, -22, 332); x.bezierCurveTo(-34, 332, -40, 322, -36, 312); }, D.lin(x, 0, 296, 0, 330, [[0, D.shade(pa, 0.3)], [1, D.shade(pa, -0.14)]]), D.shade(pa, -0.35), 1.2);
      /* œsophage, estomac, intestin grêle */
      tuyau(x, CH[1].concat([[12, 246]]), 11, dim(1, "#e08f80")); var ec = dim(2, "#e58e80"), sh = function(x){ estomac(x, pi === 2 ? 1 : 0.15); }; forme(x, sh, D.rad(x, 42, 250, 4, 80, [[0, D.shade(ec, 0.36)], [0.55, ec], [1, D.shade(ec, -0.22)]]), D.shade(ec, -0.42), 1.8);
      if (pi === 2 || (pi === 3 && u < 0.16)){ var lv = pi === 2 ? D.lerp(298, 252, Math.min(1, u * 5)) + Math.max(0, u - 0.55) * 90 : 310; x.save(); x.beginPath(); sh(x); x.closePath(); x.clip(); x.beginPath(); x.moveTo(-20, 330); for (i = -20; i <= 90; i += 6) x.lineTo(i, lv + Math.sin(i * 0.12 + T0 * 4) * 2.6); x.lineTo(90, 330); x.closePath(); x.globalAlpha *= 0.9; x.fillStyle = D.lin(x, 0, lv, 0, 325, [[0, D.mix(f[1], "#e9d27a", 0.35)], [1, D.mix(f[0], "#b98b3a", 0.3)]]); x.fill(); for (i = 0; i < 12; i++){ var a = i * 2.4 + T0 * (0.9 + 0.1 * (i % 3)), rx = 22 * Math.sqrt((i + 1) / 12); x.globalAlpha = 0.9; x.fillStyle = i % 2 ? f[0] : f[1]; x.beginPath(); x.arc(46 + Math.cos(a) * rx * 1.15, Math.max(lv + 5, 288 + Math.sin(a) * rx), D.lerp(4.4, 2, u), 0, 6.2832); x.fill(); } x.restore(); forme(x, sh, "rgba(0,0,0,0)", D.shade(ec, -0.42), 1.8); }
      tuyau(x, CH[3], 15, dim(3, "#eda596")); for (i = 1; i < CH[3].l / 9; i++){ var g0 = en(CH[3], i * 9), g1 = en(CH[3], i * 9 + 1), ag = Math.atan2(g1[1] - g0[1], g1[0] - g0[0]) + Math.PI / 2; x.save(); x.globalAlpha *= 0.22; tr(x, [[g0[0] - Math.cos(ag) * 6, g0[1] - Math.sin(ag) * 6], [g0[0] + Math.cos(ag) * 2, g0[1] + Math.sin(ag) * 2]], "#8a3b30", 1.1); x.restore(); }
      /* bouche en coupe : cavité, langue, dents, pharynx */
      forme(x, function(x){ x.moveTo(-51, 92); x.bezierCurveTo(-42, 80, -10, 76, 4, 86); x.bezierCurveTo(13, 94, 13, 108, 13, 122); x.lineTo(1, 122); x.bezierCurveTo(0, 112, -6, 108, -16, 108); x.bezierCurveTo(-34, 110, -46, 104, -51, 94); }, dim(0, "#b04a44"), dim(0, "#7c2f2c"), 1.3); forme(x, function(x){ x.moveTo(-42, 101); x.bezierCurveTo(-36, 94, -12, 92, -3, 102); x.bezierCurveTo(-4, 110, -36, 110, -42, 101); }, dim(0, "#e58e86"), null);
      var mc = pi === 0 ? Math.abs(Math.sin(T0 * 5)) * 2.4 : 0; x.fillStyle = dk ? "#dfe8f4" : "#ffffff"; [[-46, 85.5, 5], [-39, 83, 5], [-32, 81.5, 5]].forEach(function(t){ x.fillRect(t[0], t[1], 5.6, 5); }); [[-45, 99], [-38, 102], [-31, 103]].forEach(function(t){ x.fillRect(t[0], t[1] - mc, 5.6, 5); });
      /* le repas */
      L = CH[pi]; var d = u * L.l, P = pos(pv), rest = D.clamp(1 - dg / 100, 0, 1); if (pi === 0){ for (i = 0; i < 7; i++){ var r0 = D.lerp(5.6, 3.6, u), g = i * 2.4 + T0 * 0.6; x.beginPath(); x.arc(P[0] + Math.cos(g) * 5.4 * Math.sqrt(i / 7), P[1] + Math.sin(g) * 3.6 * Math.sqrt(i / 7), r0, 0, 6.2832); x.fillStyle = i % 2 ? f[0] : f[1]; x.fill(); } }
      else if (pi === 1){ tr(x, part(L, d - 9, d + 9), dim(1, "#e08f80"), 19); tr(x, part(L, d - 9, d + 9), f[0], 11.5); tr(x, part(L, d - 6, d + 4), f[1], 5, 0.8); tr(x, part(L, d - 22, d - 19), "#8a3b30", 7, 0.5); }
      else if (pi === 3){ var hw = 30; tr(x, part(L, d - hw, d + hw), D.shade("#eda596", 0.1), 17.5); tr(x, part(L, d - hw, d + hw), D.mix(f[1], f[0], 0.4), 10.5, 0.45 + 0.55 * rest); for (i = 0; i < 9; i++){ var z = en(L, d - hw + 2 * hw * ((i + 0.5) / 9)); x.beginPath(); x.arc(z[0] + Math.sin(i * 7) * 2.4, z[1] + Math.cos(i * 5) * 2.4, 1 + 2.4 * rest, 0, 6.2832); x.fillStyle = i % 2 ? f[0] : D.shade(f[1], 0.2); x.fill(); }
        for (i = 0; i < 10; i++){ var v = (T0 * 0.55 + i / 10) % 1, z0 = en(L, d - hw + 2 * hw * ((i * 0.37) % 1)), az = i * 2.1; x.save(); x.globalAlpha *= Math.sin(Math.PI * v); x.beginPath(); x.arc(z0[0] + Math.cos(az) * 24 * v, z0[1] + Math.sin(az) * 24 * v, 3, 0, 6.2832); x.fillStyle = f[2]; x.fill(); x.strokeStyle = "#ffffff"; x.lineWidth = 0.9; x.stroke(); x.restore(); }
        if (u < 0.42) for (i = 0; i < 7; i++){ var w = (T0 * 0.6 + i / 7) % 1, de = [D.lerp(60, -36, w), D.lerp(300, 318, w) + Math.sin(w * 3) * 3]; x.save(); x.globalAlpha *= Math.min(1, 4 * w * (1 - w)); x.fillStyle = VT; x.beginPath(); x.arc(de[0], de[1], 2.5, 0, 6.2832); x.fill(); x.restore(); } }
      else if (pi === 4){ for (i = 0; i < 3; i++){ var zz = en(L, d - 11 + i * 11); x.beginPath(); x.arc(zz[0], zz[1], 7.5, 0, 6.2832); x.fillStyle = D.mix(f[0], "#7a5230", 0.45 + 0.5 * u); x.fill(); x.beginPath(); x.arc(zz[0] - 2, zz[1] - 2.4, 3, 0, 6.2832); x.fillStyle = "rgba(255,255,255,.25)"; x.fill(); } for (i = 0; i < 6; i++){ var vv = (T0 * 0.5 + i / 6) % 1, y0 = en(L, d - 16 + 32 * ((i * 0.41) % 1)), ay = i * 2.3; x.save(); x.globalAlpha *= Math.sin(Math.PI * vv) * 0.95; x.fillStyle = "#3d8fd6"; x.beginPath(); x.arc(y0[0] + Math.cos(ay) * 22 * vv, y0[1] + Math.sin(ay) * 22 * vv, 2.6, 0, 6.2832); x.fill(); x.restore(); } }
      /* anneau : on peut l'attraper */
      x.strokeStyle = dk ? "#ffffff" : "#13233a"; x.lineWidth = 2; x.globalAlpha *= 0.85; x.beginPath(); x.arc(P[0], P[1], 15, 0, 6.2832); x.stroke(); if (!demo.on){ var ap = (T0 * 0.8) % 1; x.globalAlpha *= 1 - ap; x.beginPath(); x.arc(P[0], P[1], 15 + 8 * ap, 0, 6.2832); x.stroke(); } }
    /* loupe : les molécules, attachées puis séparées */
    function loupe(ctx, x, y, r, dg, dk){ var f = FC[food.value], po = food.value === "pomme", i, j; D.raw(ctx, function(){ ctx.save(); ctx.shadowColor = dk ? "rgba(0,0,0,.5)" : "rgba(15,27,45,.25)"; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3; D.disc(ctx, x, y, r + 4, dk ? "#8fa5c4" : "#31517a"); ctx.restore(); D.disc(ctx, x, y, r, dk ? "#16243a" : "#fbfcfe"); ctx.save(); ctx.beginPath(); ctx.arc(x, y, r, 0, 6.2832); ctx.clip();
        var N = 5, R = r * 0.125, px = r * 0.37; for (j = 0; j < 3; j++){ var M = []; for (i = 0; i < N; i++){ var id = j * N + i, fib = po && j === 1, cut = po ? (fib ? 0 : 1) : D.clamp((dg / 100 * 1.25 - ((id * 7) % 15) / 15 * 0.25 - ((id * 7) % 15) / 15 * 0.75) * 6, 0, 1), g = T0 * 0.7 + id * 1.9; M.push([x + (i - 2) * px + Math.cos(g) * (1.5 + cut * r * 0.07), y + (j - 1) * r * 0.52 + Math.sin(i * 1.3 + j) * r * 0.08 + Math.sin(g * 1.3) * (1.2 + cut * r * 0.09), cut]); }
          for (i = 1; i < N; i++){ var ct = Math.max(M[i][2], M[i - 1][2]); if (ct < 0.5) D.line(ctx, [M[i - 1], M[i]], dk ? "#c4d2e8" : "#4b5a70", Math.max(2.4, r * 0.05)); }
          M.forEach(function(m){ var fc = po && j === 1 ? "#6f9a4a" : D.mix(f[0], f[2], m[2]); ctx.beginPath(); if (food.value === "pain" || po) for (var a = 0; a < 6; a++) ctx[a ? "lineTo" : "moveTo"](m[0] + Math.cos(a * Math.PI / 3) * R * 1.18, m[1] + Math.sin(a * Math.PI / 3) * R * 1.18); else ctx.arc(m[0], m[1], R, 0, 6.2832); ctx.closePath(); ctx.fillStyle = D.lin(ctx, m[0], m[1] - R, m[0], m[1] + R, [[0, D.shade(fc, 0.3)], [1, D.shade(fc, -0.12)]]); ctx.fill(); ctx.strokeStyle = D.shade(fc, -0.4); ctx.lineWidth = 1.1; ctx.stroke(); }); } ctx.restore(); }); }
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), o = ou(pv), O = OG[o.i], fo = food.value, dg = interp(DIG[fo], pv), tm = interp(TIME, pv), i;
      var f = G.f = mob ? 0.92 : 1.05, cx = G.cx = mob ? 102 : Math.min(W * 0.29, 168), cy = G.cy = mob ? 112 : 96;
      D.raw(ctx, function(){ ctx.save(); D.rr(ctx, 10, 90, W - 20, H - 100, 14); ctx.clip(); ctx.translate(cx, cy); ctx.scale(f, f); corps(ctx, dk, o, dg); ctx.restore(); });
      D.head(ctx, W, on ? h[1] : [[O.n + " : "], [D.fx(dg, 0) + " % digéré", VT]], on ? h[2] || "" : COURT[fo][o.i], null, on ? D.u(t, h[0], h[0] + 0.3) : 1);
      /* colonne de droite : la part digérée dans chaque organe */
      var x0 = mob ? 204 : Math.max(W * 0.57, 300), w0 = W - 12 - x0, y0 = 96, hl = mob ? 62 : 62;
      var ly = y0 + 5 * hl + 32, r = Math.min(mob ? 56 : 62, (w0 - 10) / 2), lx = x0 + w0 / 2, by = ly + r + (mob ? 10 : 12); var P = pos(pv), q0 = [cx + P[0] * f, cy + P[1] * f]; var an = Math.atan2(by - q0[1], lx - q0[0]); D.line(ctx, [[q0[0] + Math.cos(an) * 15 * f, q0[1] + Math.sin(an) * 15 * f], [lx - Math.cos(an) * (r + 3), by - Math.sin(an) * (r + 3)]], dk ? "#8fa5c4" : "#31517a", 1.6, [5, 4]);
      D.card(ctx, x0, y0, w0, 5 * hl + 32, 12); D.T(ctx, mob ? "digéré ici" : "part digérée ici", x0 + 12, y0 + 17, {s:13.5, w:800, c:D.MUT, a:"left"}); G.ro = [];
      OG.forEach(function(g, j){ var y = y0 + 32 + j * hl, act = j === o.i, fait = pv >= g.b - 0.15, da = Math.max(0, interp(DIG[fo], Math.min(pv, g.b)) - interp(DIG[fo], g.a)), vu = pv > g.a + 0.01, su = fait && !(on && j === 3 && t < 16.6); G.ro.push([x0, y, x0 + w0, y + hl, g.b - 0.0001 * 0 - (j < 4 ? 0.02 : 0)]);
        if (act) D.raw(ctx, function(){ D.rr(ctx, x0 + 4, y + 1, w0 - 8, hl - 3, 8); ctx.fillStyle = dk ? "rgba(120,160,230,.16)" : "#eaf2fb"; ctx.fill(); });
        D.T(ctx, g.n, x0 + 12, y + 14, {s:mob ? 14 : 15, w:800, c:act ? D.BLUE : D.INK, a:"left"}); D.fit(ctx, ["pH " + D.nz(g.pH, 1) + " · " + g.d], x0 + 12, y + 31, w0 - 20, {s:13, w:700, c:D.MUT, a:"left"}); var bw = w0 - 24 - 40; D.raw(ctx, function(){ D.rr(ctx, x0 + 12, y + 42, bw, 9, 4.5); ctx.fillStyle = dk ? "#2a3b58" : "#e3e8ef"; ctx.fill(); if (da > 0.2){ D.rr(ctx, x0 + 12, y + 42, Math.max(5, bw * da / 100), 9, 4.5); ctx.fillStyle = dk ? "#35c98f" : VT; ctx.fill(); } });
        D.T(ctx, su ? D.fx(Math.round(interp(DIG[fo], g.b)) - Math.round(interp(DIG[fo], g.a)), 0) + " %" : act ? "…" : "?", x0 + w0 - 10, y + 46, {s:14, w:800, c:su ? VT : D.MUT, a:"right"}); });
      /* loupe et légende des molécules */
      loupe(ctx, lx, by, r, dg, dk);
      var nm = NOM[fo], yy = by + r + 17, LB = fo === "pomme" ? ["sucres", "et fibres"] : dg < 1 ? [nm[0]] : dg > 99 ? [nm[1]] : [nm[0] + " →", nm[1]], un = LB.join(" "); if (D.tw(ctx, un, 13.5, 800) < w0 - 8) LB = [un]; LB.forEach(function(z, q){ D.T(ctx, z, lx, yy + 16 * q - (LB.length > 1 ? 1 : 0), {s:13.5, w:800, c:D.INK}); });
      V.end(); var wait = on && t < 16.6 && o.i === 3; ro.set(0, O.n); ro.set(1, S.fmt(O.pH, 1)); ro.set(2, fmtT(tm)); ro.set(3, wait ? "?" : S.fmt(dg, 0) + " %"); nt("<b>" + O.n + ".</b> " + TXT[fo][o.i], "ok"); }
    k.draw(function(){ if (!demo.on && !joue && !drag && Math.round(pv) !== +pr.value) pv = +pr.value; render(); });
    k.loop(function(){ var dt = Math.min(tick(), 0.4); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else if (joue){ pv = Math.min(100, pv + dt * 7); pr.set(Math.round(pv)); if (pv >= 100) joue = false; } render(); }).play(); drive(0);
  }
});
})();
/* </v8 b3-c03-voyage-repas> */

/* ===== 2 · Activité de l'amylase ===== */
SFA.sim({
  id:"b3-c03-amylase", ch:"c03", tag:"Modèle chiffré",
  titre:"L'amylase : température, pH et vitesse de digestion",
  resume:"Règle la température et le pH d'un tube d'amidon avec de l'amylase : à quelle vitesse l'amidon disparaît-il ?",
  but:"Fais varier la température et le pH, puis lance le film : regarde l'amylase couper les longues chaînes d'amidon en petits sucres (le tube vire du bleu-noir au brun avec l'iode). Les graphes donnent l'activité de l'enzyme et l'amidon restant.",
  aRetenir:"Une enzyme a un optimum de température et de pH (amylase salivaire : environ 37 °C et pH 7). Le froid la ralentit sans la détruire ; la chaleur excessive la détruit pour de bon (dénaturation). Un pH trop acide ou trop basique la rend inefficace.",
  piege:"Une enzyme n'est pas un être vivant et ne « meurt » pas au froid : à 4 °C elle est seulement très lente, et redevient active si on réchauffe. À 60 °C elle est dénaturée : même refroidie, elle ne refonctionne plus. (Courbes simplifiées.)",
  build:function(k,S){
    var cm = k.canvas(0,{ratio:.62}), c1 = k.canvas(170), c2 = k.canvas(170);
    var tt = k.slider("Température", 0, 70, 1, 37, "°C");
    var ph = k.slider("pH du tube", 1, 11, .2, 7, "");
    var vue = k.seg("Courbe du haut", [["T","Selon la température"],["pH","Selon le pH"]], "T");
    k.button("Conditions optimales", function(){ tt.set(37); ph.set(7); });
    var tm = k.slider("Temps du film", 0, 30, .5, 0, "min");
    var play=false, seed=8, EZ=[], BOND=[];
    function rnd(){ seed=(seed*16807)%2147483647; return seed/2147483647; }
    for (var qi=0; qi<14*9; qi++) BOND.push(rnd());
    for (qi=0; qi<6; qi++) EZ.push({x:rnd(),y:rnd(),vx:(rnd()-.5)*.1,vy:(rnd()-.5)*.1});
    k.button("Lancer le film", function(){ if (tm.value>=30) tm.set(0); play=true; lp.play(); }, true);
    var lp = k.loop(function(dt){ if (play){ var nt2=tm.value+dt*3; if (nt2>=30){ nt2=30; play=false; } tm.set(nt2); } EZ.forEach(function(e){ e.vx+=(rnd()-.5)*dt*.6; e.vy+=(rnd()-.5)*dt*.6; e.x+=e.vx*dt; e.y+=e.vy*dt; if(e.x<.05||e.x>.95)e.vx*=-1; if(e.y<.08||e.y>.9)e.vy*=-1; }); k.redraw(); }); lp.play();
    var ro = k.readouts(["Activité de l'enzyme","Temps pour que l'iode ne bleuisse plus","État de l'enzyme"]);
    var nt = k.note("","");
    var K0 = .35;                                 /* 1/min à l'optimum : demi-temps ≈ 2 min */
    function kk(){ return K0*actT(tt.value)*actPH(ph.value,7,1.4); }
    function tube(A,kv,den,part){
      var g=cm.ctx, W=cm.W, H=cm.H, rem=Math.exp(-kv*tm.value); cm.clear();
      var tx=W*.06, ty=H*.06, tw=W*.88, th=H*.88; g.save(); D.rrect(cm,tx,ty,tw,th,16); g.clip();
      var col=rem>.66?"#3b3a78":rem>.2?"#7a6a8a":rem>.05?"#b99a6a":"#d9ad5a"; g.fillStyle=col; g.globalAlpha=.28; g.fillRect(tx,ty,tw,th); g.globalAlpha=1;
      /* chaînes d'amidon */
      for (var r=0;r<14;r++){ var cy=ty+th*(.08+.84*(r+.5)/14), x0=tx+tw*(.08+((r*37)%7)/7*.12);
        for (var j=0;j<9;j++){ var bx=x0+j*tw*.095, by=cy+Math.sin(j*.9+r)*3, cut=BOND[r*9+j]>rem; if (j>0 && !cut){ g.strokeStyle="#b8860b"; g.lineWidth=2.5; g.beginPath(); g.moveTo(bx-tw*.095,cy+Math.sin((j-1)*.9+r)*3); g.lineTo(bx,by); g.stroke(); }
          var off = cut?(rnd()>2?0:0):0; g.beginPath(); g.arc(bx+(cut?((BOND[r*9+j]*13)%1-.5)*14*(1-rem):0),by+(cut?((BOND[r*9+j]*7)%1-.5)*10*(1-rem):0),5,0,6.3); g.fillStyle=cut?"#f6c453":"#e0a526"; g.fill(); g.strokeStyle="#8a5f08"; g.lineWidth=1; g.stroke(); } }
      /* enzymes */
      EZ.forEach(function(e,i){ var ex=tx+e.x*tw, ey=ty+e.y*th, rr=H*.055; g.save(); g.translate(ex,ey); g.fillStyle=den?"#8a8f99":A<.05?"#a9a2c4":"#6236c4"; g.strokeStyle="#2e1a66"; g.lineWidth=1.4; g.beginPath();
        if (den){ for (var q=0;q<10;q++){ var an=q/10*6.283, rv=rr*(q%2?.55:1.15); g.lineTo(Math.cos(an)*rv,Math.sin(an)*rv); } } else { g.arc(0,0,rr,.5,6.283-.5); g.lineTo(0,0); }
        g.closePath(); g.fill(); g.stroke(); g.restore(); });
      g.restore(); D.rrect(cm,tx,ty,tw,th,16); g.strokeStyle="#9fb0c4"; g.lineWidth=3; g.stroke();
      D.label(cm,"amidon : "+S.fmt(rem*100,0)+" %  ·  temps "+S.fmt(tm.value,1)+" min",tx+10,ty+16,{size:11.5,color:P.ink,align:"left",fill:"rgba(255,255,255,.85)"});
      D.label(cm,"iode : "+(rem>.66?"bleu-noir":rem>.2?"bleu-violet":rem>.05?"brun-jaune":"brun-jaune (plus d'amidon)"),tx+10,ty+th-14,{size:11,color:"#3b3a78",align:"left",fill:"rgba(255,255,255,.85)"});
      D.label(cm,den?"enzyme dénaturée":A<.05?"enzyme inactive":"amylase active",tx+tw-10,ty+16,{size:11,color:den?P.red:P.violet,align:"right"});
    }
    k.draw(function(){
      var A = actT(tt.value)*actPH(ph.value,7,1.4);
      var kv0 = K0*actT(tt.value)*actPH(ph.value,7,1.4); tube(A,kv0,tt.value>=55,tt.value>=45&&tt.value<55);
      c1.clear(); var byT = vue.value==="T";
      var ax = D.axes(c1,{x0:byT?0:1,x1:byT?70:11,y0:0,y1:1.1,xl:byT?"température (°C)":"pH",yl:"activité relative",stepY:.25,stepX:byT?10:1,l:50});
      D.fn(c1,ax,function(x){ return byT ? actT(x)*actPH(ph.value,7,1.4) : actT(tt.value)*actPH(x,7,1.4); },P.acc,3);
      D.dot(c1,ax.X(byT?tt.value:ph.value),ax.Y(A),6,P.violet);
      c2.clear(); var kv = kk();
      var bx = D.axes(c2,{x0:0,x1:30,y0:0,y1:100,xl:"temps (min)",yl:"amidon restant (%)",stepX:5,stepY:25,l:50});
      D.fn(c2,bx,function(x){ return 100*Math.exp(-kv*x); },P.amber,3);
      D.dot(c2,bx.X(tm.value),bx.Y(100*Math.exp(-kv*tm.value)),6,P.violet);
      D.line(c2,bx.L,bx.Y(5),bx.R,bx.Y(5),P.grey,1.2,[5,4]); T(c2,"5 % : l'iode ne bleuit plus",bx.R-4,bx.Y(30),{size:12,align:"right",color:P.grey});
      var tdis = kv>0 ? Math.log(20)/kv : Infinity;
      ro.set(0,S.fmt(A*100,0)+" %"); ro.set(1, tdis<1 ? S.fmt(tdis*60,0)+" s" : tdis<=120 ? S.fmt(tdis,1)+" min" : "pratiquement jamais");
      var den = tt.value>=55, part = tt.value>=45 && !den, et = den ? "dénaturée (irréversible)" : part ? "en cours de dénaturation" : A<.05 ? "inactive" : tt.value<15 ? "ralentie (réversible)" : "active";
      ro.set(2, et);
      nt.set(den ? "À partir d'environ 55 °C, l'amylase est <b>dénaturée</b> : sa forme est détruite, même refroidie elle ne refonctionnera plus." : part ? "Entre 45 et 55 °C, l'enzyme se <b>dénature</b> peu à peu : son activité chute, et ce qui est détruit ne revient pas en refroidissant." : tt.value<15 ? "Au froid, l'enzyme est seulement <b>ralentie</b> : elle redeviendra active à 37 °C." : ph.value<4||ph.value>9.5 ? "pH trop éloigné de 7 : l'amylase salivaire ne marche presque plus (comme dans l'estomac, pH ≈ 2)." : Math.abs(tt.value-37)<=2&&Math.abs(ph.value-7)<=.6 ? "Conditions optimales : l'amidon disparaît le plus vite." : "Activité partielle : rapproche-toi de 37 °C et de pH 7.", den||part||ph.value<4||ph.value>9.5 ? "warn" : "ok");
    });
  }
});

/* ===== 3 · Digestion en tube ===== */
/* <v8 b3-c03-tube> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « maquette » : la paillasse de la digestion en tube, qu'on tourne au doigt ; on prélève toutes les 5 minutes, l'eau iodée puis la liqueur de Fehling montrent l'amidon qui devient du sucre */
var Q = D.Q, H = 620, IN = "#3f35a0", BR = "#b0361b", BL = "#1a5fa8", GS = "#66717f";
SFA.sim({
  id:"b3-c03-tube", ch:"c03", tag:"Expérience virtuelle",
  titre:"Digestion en tube : qui digère quoi ? (iode et liqueur de Fehling)",
  resume:"Une paillasse en miniature : deux tubes au bain-marie, un prélèvement toutes les 5 minutes, et deux tests colorés qui montrent l'amidon devenir du sucre.",
  but:"Choisis le substrat, l'enzyme et les conditions, puis laisse digérer. Touche un flacon pour changer de test, ou glisse le point sur la courbe pour changer le temps. La paillasse se tourne au doigt.",
  aRetenir:"Une enzyme est spécifique : l'amylase ne digère que l'amidon. L'eau iodée devient bleu-noir en présence d'amidon ; la liqueur de Fehling, chauffée, devient rouge brique en présence de petits sucres comme le maltose ou le glucose. Quand l'amidon est digéré, l'eau iodée ne bleuit plus et le test de Fehling devient positif.",
  piege:"Un test négatif ne prouve pas qu'il ne s'est rien passé : l'eau iodée et la liqueur de Fehling ne détectent ni les protéines ni les lipides. Il faut toujours un tube témoin sans enzyme, dans les mêmes conditions. Le saccharose (sucre de table) est un sucre qui ne réagit pas à la liqueur de Fehling.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 25, T0 = 0, G = {}, mem = {}, orb = Q.orbite(c), drag = false, bas = null, joue = false, T = 15, fz = 1;
    var sub = k.select("Substrat", [["a", "Empois d'amidon"], ["m", "Maltose (un petit sucre)"], ["p", "Blanc d'œuf cuit (protéines)"], ["l", "Huile (lipides)"]], "a", stop), en = k.select("Enzyme ajoutée", [["am", "Amylase (salive)"], ["pe", "Pepsine (estomac)"], ["li", "Lipase (pancréas)"], ["no", "Aucune : eau (témoin)"]], "am", stop),
      cd = k.select("Conditions", [["opt", "37 °C et pH adapté à l'enzyme"], ["cold", "4 °C (bain de glace)"], ["boil", "Enzyme bouillie, puis remise à 37 °C"], ["ph", "37 °C mais mauvais pH"]], "opt", stop), te = k.seg("Test", [["i", "Eau iodée"], ["f", "Fehling (chauffé)"]], "i", function(){ stop(); fz = 0; }), tm = k.slider("Temps de digestion", 0, 30, 1, 15, "min", stop);
    k.button("▶ Laisser digérer 30 min", function(){ stop(); T = 0; tm.set(0); joue = true; }, true);
    var demo = D.demo(k, function(){ orb.remet(); joue = false; sub.set("a"); en.set("am"); cd.set("opt"); drive(0); }), ro = k.readouts(["Amidon restant", "Sucre formé", "Résultat du test"]), nt = D.note(k);
    var KV = {opt:1, cold:Math.pow(2, -3.3), boil:0, ph:0.003};
    function stop(){ if (demo.on) fz = 1; demo.stop(); joue = false; T = +tm.value; }
    function drive(t){ T = 15 * D.clamp((t - 1) / 7, 0, 1); tm.set(Math.round(T)); var f = t >= 12.4; te.set(f ? "f" : "i"); fz = f ? D.u(t, 12.9, 15.5) : 1; }
    function etat(t, e){ var z; if (sub.value === "a"){ z = Math.exp(-(e === "am" ? 0.35 * KV[cd.value] : 0) * t); return {st:z, su:1 - z}; } return sub.value === "m" ? {st:0, su:1} : {st:0, su:0}; }
    var TI = [[0, "Pourquoi le pain mâché est-il sucré ?"], [3.2, "L'eau iodée bleuit l'amidon du pain", ["on en prélève toutes les 5 minutes", "un test toutes les 5 minutes"]],
      [8.2, [["Avec la salive, "], ["l'amidon disparaît", IN]], "sans salive, rien ne change"], [12.4, "On chauffe avec la liqueur de Fehling", "elle rougit s'il y a du sucre"],
      [15.6, [["Rouge brique : "], ["du sucre est apparu", BR]], "seulement avec la salive"], [19.8, [["La salive change "], ["l'amidon", IN], [" en "], ["sucre", BR]], "grâce à une enzyme : l'amylase"]];
    function nu(W, a, b){ return W.n ? b : a; }
    function colI(s){ return D.mix("#d6892b", "#1d1650", Math.pow(s, 0.5)); }
    function colF(s){ var L = ["#2f72d6", "#5f8f5a", "#d98a2c", "#c1441f", "#a8301a"], u = D.clamp(s, 0, 1) * 4, i = Math.min(3, Math.floor(u)); return D.mix(L[i], L[i + 1], u - i); }
    var PA = function(j){ return -1.02 + 0.34 * j; }, BS = 0.20, BE = 0.52;      /* colonnes de la plaque ; rangée sans enzyme, rangée avec */
    /* ---- gestes ---- */
    c.pointer(function(type, q){ var p = V.pt(q), A = G.A, m = A && p.x > A.L - 14 && p.x < A.R + 16 && p.y > A.T - 16 && p.y < A.B + 24, fl = G.fl && G.fl.filter(function(b){ return D.inBox(b, p, 4); })[0], pu = null, d = 22; (G.pu || []).forEach(function(z){ var e = Math.hypot(p.x - z[1], p.y - z[2]); if (e < d){ d = e; pu = z; } });
      if (type === "down") bas = {x:p.x, y:p.y, m:0}; else if (type === "drag" && bas) bas.m = Math.max(bas.m, Math.hypot(p.x - bas.x, p.y - bas.y));
      if (type === "up" && bas && bas.m < 5){ if (fl && te.value !== fl[4]){ stop(); te.set(fl[4]); fz = 0; } else if (pu && !fl){ stop(); tm.set(pu[0]); T = pu[0]; } }
      if (orb.geste(type, p, m || p.y > 414 || drag)) return; if (type === "move"){ c.cv.style.cursor = m ? "ew-resize" : fl || pu ? "pointer" : p.y < 414 ? "grab" : "default"; return; }
      if (type === "down" && m) drag = true; if (drag && (type === "down" || type === "drag")){ var z = Math.round(D.clamp(A.ix(p.x), 0, 30)); tm.set(z); stop(); } if (type === "up") drag = false; });
    /* ---- objets ---- */
    function bain(z, W, s1, e1){ var a = -1.20, b = -0.68, A = 1.16, B = 0.48, h = 0.40, n = 0.33, froid = cd.value === "cold", eau = froid ? "#a9dcf2" : "#6fb9e6", i;
      W.ombre(z, a + A / 2, b + B / 2 + 0.05, 0.56, 0.16); W.boite(z, a, b, 0, A, B, 0.05, nu(W, "#9fb0c4", "#4b5f80")); W.poly(z, [[a, b, 0.05], [a + A, b, 0.05], [a + A, b, h], [a, b, h]], nu(W, "#dcebf7", "#2b405f")); W.poly(z, [[a, b, 0.05], [a, b + B, 0.05], [a, b + B, h], [a, b, h]], nu(W, "#cfe1f0", "#243753"));
      var tb = [[-0.90, GS, e1.st0], [-0.42, BL, s1]]; tb.forEach(function(t){ W.cyl(z, t[0], b + B / 2, 0.06, 0.105, 0.28, D.mix("#dcecf3", "#fffdf3", t[2])); });
      W.poly(z, [[a, b, n], [a + A, b, n], [a + A, b + B, n], [a, b + B, n]], eau, 0.55);
      if (froid) [[-1.08, -0.56], [-0.66, -0.58], [-0.68, -0.30], [-0.20, -0.56], [-0.24, -0.30], [-1.10, -0.32]].forEach(function(g, j){ W.boite(z, g[0] - 0.05, g[1] - 0.05, n - 0.03 + 0.008 * Math.sin(T0 * 1.5 + j), 0.11, 0.10, 0.08, nu(W, ["#f7fcff", "#d5ecf8", "#bcdcee"], ["#c8e2f2", "#8fb4cc", "#7398b3"])); });
      else for (i = 0; i < 3; i++){ var u = (T0 * 0.35 + i / 3) % 1, p0 = W.I([-1.06, -0.66, -0.2][i], b + 0.26 + 0.1 * (i % 2), n); z.save(); z.globalAlpha *= 0.7 * (1 - u); z.strokeStyle = "#ffffff"; z.lineWidth = 1.3; z.beginPath(); z.ellipse(p0[0], p0[1], W.rx * 0.10 * u, W.ry * 0.10 * u, 0, 0, 6.2832); z.stroke(); z.restore(); }
      tb.forEach(function(t){ var bb = b + B / 2; W.verre(z, t[0], bb, n, 0.11, 0.40, 0.10, D.mix("#dcecf3", "#fffdf3", t[2])); W.cyl(z, t[0], bb, 0.56, 0.116, 0.07, t[1], {haut:"rgba(0,0,0,0)"}); var q = W.I(t[0], bb, 0.63); z.save(); z.beginPath(); z.ellipse(q[0], q[1], 0.116 * W.rx, 0.116 * W.ry, 0, 0, 6.2832); z.fillStyle = D.shade(t[1], -0.35); z.fill(); z.beginPath(); z.ellipse(q[0], q[1], 0.095 * W.rx, 0.095 * W.ry, 0, 0, 6.2832); z.fillStyle = nu(W, "#e9f1f8", "#31496d"); z.fill(); z.restore(); });
      /* thermomètre */
      W.tige(z, [-0.14, -0.58, 0.20], [-0.14, -0.58, 0.78], 0.036, nu(W, "#f4f8fc", "#b7c9e4")); W.tige(z, [-0.14, -0.58, 0.24], [-0.14, -0.58, froid ? 0.42 : 0.64], 0.016, "#d2372c");
      /* parois de devant et eau vue au travers */
      W.poly(z, [[a, b + B, 0.05], [a + A, b + B, 0.05], [a + A, b + B, n], [a, b + B, n]], eau, 0.45); W.poly(z, [[a + A, b, 0.05], [a + A, b + B, 0.05], [a + A, b + B, n], [a + A, b, n]], D.shade(eau, -0.15), 0.50);
      var L = nu(W, "#7c94b0", "#8fa9cc"), e = [[a, b + B], [a + A, b + B], [a + A, b]].map(function(o){ return [W.I(o[0], o[1], 0.05), W.I(o[0], o[1], h)]; }); e.forEach(function(o){ D.line(z, o, L, 1.6); }); D.line(z, [W.I(a, b, h), W.I(a, b + B, h), W.I(a + A, b + B, h), W.I(a + A, b, h), W.I(a, b, h)], L, 2.2); }
    function flacon(z, W, a, b, nom, col, on){ var r = 0.215, p; W.ombre(z, a, b, r * 1.2, 0.22); W.cyl(z, a, b, 0, r, 0.34, col); W.cyl(z, a, b, 0.34, r * 0.48, 0.06, D.shade2(col)); W.cyl(z, a, b, 0.40, r * 0.45, 0.09, nu(W, "#24364e", "#55678a")); p = W.I(a, b, 0.17); var w = r * W.rx * 0.97, yb = p[1] + r * W.ry, hh = W.S * 0.085, e = W.S * 0.01; z.save(); z.beginPath(); z.moveTo(p[0] - w, p[1] - hh + e); z.quadraticCurveTo(p[0], yb - hh + r * W.ry * 0.72, p[0] + w, p[1] - hh + e); z.lineTo(p[0] + w, p[1] + hh); z.quadraticCurveTo(p[0], yb + hh + r * W.ry * 0.72, p[0] - w, p[1] + hh); z.closePath(); z.fillStyle = nu(W, "#ffffff", "#dfe8f4"); z.fill(); z.restore(); D.T(z, nom, p[0], p[1] + r * W.ry * 0.62, {s:Math.max(11.2, Math.min(W.S * 0.14, 2 * w / (nom.length * 0.67))), w:900, c:on ? "#10305c" : "#5f6b7a"}); var t = W.I(a, b, 0.50), q = W.I(a, b, 0); if (!on && !demo.on) D.appel(z, t[0], (t[1] + q[1]) / 2, r * W.rx * 1.25, "#1a5fa8", T0); return [q[0] - w, t[1], q[0] + w, q[1] + r * W.ry]; }
    D.shade2 = function(h){ return D.mix(h, "#101820", 0.25); };
    function pip(z, W, a, b, f, col){ var c0 = 0.27, g, q; W.tige(z, [a, b, c0], [a, b, c0 + 0.10], 0.022, nu(W, "#8fa3b8", "#9fb6d4")); W.tige(z, [a, b, c0 + 0.10], [a, b, c0 + 0.34], 0.054, nu(W, "#c9d6e3", "#9fb6d4")); W.tige(z, [a, b, c0 + 0.11], [a, b, c0 + 0.24], 0.036, col); W.tige(z, [a, b, c0 + 0.37], [a, b, c0 + 0.48], 0.082, nu(W, "#3b4d66", "#6f86aa")); if (f > 0.72 && f < 1){ g = (f - 0.72) / 0.28; q = W.I(a, b, D.lerp(c0 - 0.02, 0.08, g * g)); D.disc(z, q[0], q[1], W.S * 0.024, col); } }
    function plaque(z, W, n){ var j; W.poly(z, [[-1.27, 0.06, 0.001], [1.34, 0.06, 0.001], [1.34, 0.74, 0.001], [-1.27, 0.74, 0.001]], nu(W, "#31496d", "#000814"), 0.14); W.boite(z, -1.30, 0.01, 0, 2.60, 0.68, 0.07, nu(W, ["#ffffff", "#dbe3ec", "#c6d0dc"], ["#c9d6e6", "#8fa3bd", "#7d91ad"]));
      [[BS, GS], [BE, BL]].forEach(function(r){ W.poly(z, [[-1.29, r[0] - 0.13, 0.071], [-1.235, r[0] - 0.13, 0.071], [-1.235, r[0] + 0.13, 0.071], [-1.29, r[0] + 0.13, 0.071]], r[1]); });
      for (j = 0; j < 7; j++) [[BS, "no"], [BE, en.value]].forEach(function(r){ var s = etat(5 * j, r[1]), ok = j <= n, q = W.I(PA(j), r[0], 0.071); z.save(); z.beginPath(); z.ellipse(q[0], q[1], 0.128 * W.rx, 0.128 * W.ry, 0, 0, 6.2832); z.fillStyle = nu(W, "#b3bfcd", "#6b7f9c"); z.fill(); z.beginPath(); z.ellipse(q[0], q[1] + W.S * 0.008, 0.113 * W.rx, 0.113 * W.ry, 0, 0, 6.2832); var co = colI(s.st); z.fillStyle = ok ? D.lin(z, q[0] - 0.11 * W.rx, 0, q[0] + 0.11 * W.rx, 0, [[0, D.shade(co, 0.16)], [1, D.shade(co, -0.12)]]) : nu(W, "#e3e9f0", "#a9b8cc"); z.fill(); if (ok){ z.fillStyle = "rgba(255,255,255,.5)"; z.beginPath(); z.ellipse(q[0] - 0.045 * W.rx, q[1] - 0.035 * W.ry, 0.036 * W.rx, 0.022 * W.ry, -0.3, 0, 6.2832); z.fill(); } z.restore(); }); }
    function cuve(z, W, n){ var j, a = -1.30, b = 0.01, A = 2.60, B = 0.68, h = 0.17; W.poly(z, [[-1.27, 0.06, 0.001], [1.34, 0.06, 0.001], [1.34, 0.74, 0.001], [-1.27, 0.74, 0.001]], nu(W, "#31496d", "#000814"), 0.14); W.boite(z, a, b, 0, A, B, h, nu(W, ["#c3cedb", "#aab8c8", "#8d9db1"], ["#7288a8", "#4b5f80", "#3a4d6c"])); W.poly(z, [[a + 0.05, b + 0.05, h + 0.001], [a + A - 0.05, b + 0.05, h + 0.001], [a + A - 0.05, b + B - 0.05, h + 0.001], [a + 0.05, b + B - 0.05, h + 0.001]], nu(W, "#9fd0ec", "#35648c"));
      W.poly(z, [[a + 0.10, b + B + 0.001, 0.03], [a + A - 0.10, b + B + 0.001, 0.03], [a + A - 0.10, b + B + 0.001, 0.075], [a + 0.10, b + B + 0.001, 0.075]], D.mix("#7d8b9d", "#ff6a2b", Math.min(1, fz * 2.5)));
      var L = []; for (j = 0; j < 7; j++) [[BS, "no", GS], [BE, en.value, BL]].forEach(function(r){ L.push([PA(j), r[0], (function(j, r){ return function(){ var s = etat(5 * j, r[1]), ok = j <= n, co = colF(s.su * fz); W.verre(z, PA(j), r[0], h - 0.01, 0.088, 0.40, ok ? 0.25 : 0, co); if (ok){ W.cyl(z, PA(j), r[0], h - 0.01, 0.080, 0.25, co, {haut:D.shade(co, 0.25)}); } var q = W.I(PA(j), r[0], h + 0.39); z.save(); z.strokeStyle = r[2]; z.lineWidth = Math.max(2, W.S * 0.022); z.beginPath(); z.ellipse(q[0], q[1], 0.09 * W.rx, 0.09 * W.ry, 0, 0, 6.2832); z.stroke(); z.restore(); }; })(j, r)]); }); W.trie(z, L);
      var al = Math.min(1, fz * 1.6); for (j = 0; j < 9; j++){ var u = (T0 * 0.28 + j * 0.37) % 1, p = W.I(-1.1 + (j * 0.61) % 2.2, j % 2 ? 0.36 : 0.05, h + 0.1); D.disc(z, p[0] + Math.sin(T0 + j) * 4, p[1] - u * W.S * 0.50, W.S * (0.05 + 0.09 * u), (W.n ? "rgba(170,195,230," : "rgba(255,255,255,") + (al * 0.42 * Math.sin(Math.PI * u)) + ")"); } }
    /* ---- dessin ---- */
    function render(){ var ctx = c.ctx, W = V.begin(), mob = W < 420, on = demo.on, t = demo.t, h = D.titre(t, TI), dk = D.dk(ctx), iode = te.value === "i", s1 = etat(T, en.value), n = Math.floor(T / 5 + 1e-6), pr = sub.value === "p" || sub.value === "l", no = en.value === "no";
      Q.fond(ctx, c.W, c.H); var sec = {am:"avec amylase", pe:"avec pepsine", li:"avec lipase", no:"eau seule"}[en.value], ou = {opt:"à 37 °C", cold:"à 4 °C", boil:"enzyme bouillie", ph:"au mauvais pH"}[cd.value];
      if (on) Q.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3));
      else Q.head(ctx, W, iode ? (s1.st > 0.5 ? [["Bleu-noir : "], ["amidon présent", IN]] : s1.st > 0.12 ? [["Violet : "], ["un peu d'amidon", IN]] : [["Brun : "], ["pas d'amidon", "#a85a00"]]) : (s1.su * fz > 0.5 ? [["Rouge brique : "], ["sucre présent", BR]] : fz < 1 ? "On chauffe les tubes" : s1.su > 0.12 ? [["Verdâtre à orangé : "], ["un peu de sucre", "#a85a00"]] : [["Bleu : "], ["pas de sucre", BL]]), sec + ", après " + D.nz(T, 0) + " min, " + (no ? (cd.value === "cold" ? "à 4 °C" : "à 37 °C") : ou));
      var EX = [[-1.4, -0.85, 0.3], [1.4, -0.85, 0.3], [1.4, 0.85, -0.2], [-1.4, 0.85, -0.2], [-0.9, -0.44, 0.75], [-0.14, -0.58, 0.79], [1, -0.4, 0.5]], SS = Math.min((W - 10) / 3.9, 116), Y = Q.cadre(SS, W / 2, 410 - 1.32 * SS - (mob ? 20 : 0), dk, orb, EX, W, 84, 410), I3 = Y.I;
      Q.scene(ctx, function(){
        Q.calque(mem, ctx, W, H, "d", function(z){ Y.socle(z, -1.35, 1.35, -0.80, 0.80, {sol:"carrelage", ep:0.13, pas:0.30}); });
        bain(ctx, Y, s1.st, {st0:sub.value === "a" ? 1 : 0}); G.fl = [flacon(ctx, Y, 0.36, -0.44, "IODE", "#9a5a22", iode).concat("i"), flacon(ctx, Y, 0.96, -0.44, "FEHLING", "#2f72d6", !iode).concat("f")];
        if (iode){ plaque(ctx, Y, n); var u = Math.min(6, T / 5), j = Math.floor(u + 1e-6), f = Math.max(0, u - j), a = D.lerp(PA(j), PA(Math.min(6, j + 1)), D.ease(f / 0.6)); [BS, BE].forEach(function(b){ pip(ctx, Y, a, b, f, "#b5651d"); }); } else cuve(ctx, Y, n);
      });
      /* temps des prélèvements, sur le bord de la paillasse */
      G.pu = []; var ze = iode ? 0.07 : 0.17, i; for (i = 0; i < 7; i++){ var q = I3(PA(i), 0.80, 0), e = I3(PA(i), BE, ze), e2 = I3(PA(i), BS, ze); G.pu.push([5 * i, e[0], e[1]], [5 * i, e2[0], e2[1]]); D.T(ctx, (i === 6 ? "30 min" : String(5 * i)), q[0] + (i === 6 ? 8 : 0), q[1] + 3, {s:mob ? 12.5 : 14, w:800, c:i <= n ? "#10305c" : "#66717f", halo:dk ? "#1b2c47" : "#eef3f8", hw:4}); }
      var sz = mob ? 14 : 15.5, p1 = I3(-1.16, BS, ze + (iode ? 0 : 0.3)), p2 = I3(-1.16, BE, ze), pb = I3(-0.2, -0.3, 0.38), tb = no ? ["sans enzyme", "sans enzyme"] : on ? ["sans salive", "avec salive"] : ["sans enzyme", sec];
      Q.tag(ctx, p1[0] - Y.S * 0.5, p1[1] - Y.S * (iode ? 0.58 : 0.30), [[tb[0], GS, sz]], p1[0], p1[1] - 4, W); Q.tag(ctx, p2[0] + Y.S * D.lerp(mob ? 0.1 : 0.2, -1.0, D.clamp(orb.a / 0.65, 0, 1)), I3(-1.16, BE, 0.07)[1] + Y.S * (mob ? 1.2 : 1.04), [[tb[1], no ? GS : BL, sz]], p2[0] + 2, p2[1] + 5, W);
      Q.tag(ctx, pb[0] + Y.S * 0.72, Math.max(108, pb[1] - Y.S * 0.66), [[cd.value === "cold" ? "bain de glace : 4 °C" : "bain à 37 °C", "#10305c", sz]].concat(no || cd.value === "opt" || cd.value === "cold" ? [] : [[cd.value === "boil" ? "enzyme bouillie avant" : "pH inadapté", "#c8372d", sz - 0.5]]), pb[0] + 4, pb[1] - 4, W); if (!SFA.studio) orb.conseil(ctx, 92, 398, T0);
      /* carte : amidon restant et sucre formé */
      var y0 = 418, su = on ? D.u(t, 15.6, 16.2) : 1; Q.carte(ctx, 14, y0, W - 28, H - y0 - 14); var A = G.A = D.plot(ctx, {L:78, R:W - 36, T:y0 + 46, B:H - 52, x0:0, x1:30, y0:0, y1:100, xt:[[0, "0"], [10, "10"], [20, "20"], [30, "30"]], yt:[[0, "0 %"], [50, "50 %"], [100, "100 %"]]}); D.T(ctx, "temps (min)", A.R, A.B + 25, {s:13, w:700, c:D.MUT, a:"right"});
      D.T(ctx, mob ? "amidon restant" : "amidon restant" + (no ? "" : " (" + tb[1] + ")"), 32, y0 + 19, {s:14.5, w:800, c:IN, a:"left"}); ctx.save(); ctx.globalAlpha *= su; D.T(ctx, "sucre formé", A.R + 8, y0 + 19, {s:14.5, w:800, c:BR, a:"right"}); ctx.restore();
      var K = [[], []], kk, pas = 0.25, fin = on ? T : 30; for (kk = 0; kk <= fin + 1e-9; kk += pas){ var s = etat(kk, en.value); K[0].push([A.X(kk), A.Y(100 * s.st)]); K[1].push([A.X(kk), A.Y(100 * s.su)]); } K[0].push([A.X(Math.max(T, fin)), A.Y(100 * etat(Math.max(T, fin), en.value).st)]);
      if (pr) D.T(ctx, mob ? "ni amidon, ni sucre ici" : "ces tests ne voient ni les protéines ni les lipides", (A.L + A.R) / 2, (A.T + A.B) / 2, {s:14.5, w:800, c:D.MUT, halo:true});
      else { if (!no && sub.value === "a"){ D.line(ctx, [[A.L, A.Y(100)], [A.X(fin), A.Y(100)]], "#8a94a3", 2, [6, 5]); if (fin > 11) D.T(ctx, on ? "sans salive" : "sans enzyme", on ? A.X(fin) + 13 : A.R - 4, A.Y(100) + (on ? (su > 0.02 ? 13 : 0) : 13), {s:13, w:800, c:GS, a:on ? "left" : "right", halo:true}); }
        ctx.save(); ctx.globalAlpha *= su; D.line(ctx, K[1], BR, 3); ctx.restore(); D.line(ctx, K[0], IN, 3.2); }
      var hx = A.X(T), hy = A.Y(100 * (iode || su < 0.5 ? s1.st : s1.su)), hc = iode || su < 0.5 ? IN : BR; if (!on){ D.line(ctx, [[hx, A.B], [hx, hy]], hc, 1.5, [4, 4]); D.appel(ctx, hx, hy, 9, hc, T0); } D.dot(ctx, hx, Math.min(hy, A.B - 1.5), hc, 6.5); V.end();
      var qa = on && t < 8.2, qs = on && t < 15.6, pc = function(v){ v *= 100; return v > 0.05 && v < 1 ? "< 1 %" : v > 99 && v < 99.95 ? "> 99 %" : D.fx(v, 0) + " %"; };
      ro.set(0, qa ? "?" : pc(s1.st)); ro.set(1, qs ? "?" : pc(s1.su)); ro.set(2, qa || (on && !iode && qs) ? "?" : iode ? (s1.st > 0.5 ? "bleu-noir : amidon présent" : s1.st > 0.12 ? "violet : un peu d'amidon" : "brun : pas d'amidon") : fz < 1 ? "?" : s1.su > 0.5 ? "rouge brique : sucre présent" : s1.su > 0.12 ? "verdâtre à orangé : un peu de sucre" : "bleu : pas de sucre");
      var m, kd = "ok"; if (on && t < 8.2){ m = "Deux tubes d'amidon au bain-marie, l'un avec de la salive, l'autre sans. Toutes les 5 minutes, une goutte de chaque va dans la plaque, avec de l'eau iodée."; kd = ""; }
      else if (pr){ m = "L'eau iodée et la liqueur de Fehling ne détectent ni les protéines ni les lipides : les deux tests restent négatifs, <b>même si une enzyme les digère</b>. Il faudrait un autre test."; kd = "warn"; }
      else if (sub.value === "m") m = "Le maltose est déjà un petit sucre : test de Fehling positif et eau iodée négative dès le départ, avec ou sans enzyme.";
      else if (no) m = "Sans enzyme, rien ne change en 30 minutes : c'est le tube témoin."; else if (en.value !== "am") m = "Cette enzyme n'agit pas sur l'amidon (elle est <b>spécifique</b> d'un autre aliment) : le tube reste comme le témoin.";
      else if (cd.value === "boil") m = "Enzyme bouillie : elle est <b>détruite</b> (dénaturée), donc inactive, même remise à 37 °C."; else if (cd.value === "ph") m = "Mauvais pH : l'amylase est presque inactive."; else if (cd.value === "cold") m = "À 4 °C, l'amylase est très ralentie, mais pas détruite : il faudrait attendre environ 10 fois plus longtemps.";
      else m = "Amylase, 37 °C, bon pH : l'amidon est découpé en petits sucres. L'eau iodée ne bleuit plus, la liqueur de Fehling rougit. (Vitesse d'exemple.)"; nt(m, kd); }
    k.draw(function(){ if (!demo.on && !joue && !drag) T = +tm.value; render(); });
    k.loop(function(){ var dt = Math.min(tick(), 0.4); T0 += dt; orb.pas(dt); if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); } else { if (fz < 1) fz = Math.min(1, fz + dt / 1.6); if (joue){ T = Math.min(30, T + dt * 3); tm.set(Math.round(T)); if (T >= 30) joue = false; } } render(); }).play(); drive(0);
  }
});
})();
/* </v8 b3-c03-tube> */

/* ===== 4 · Mastication et bile : surface de contact ===== */
/* <v8 b3-c03-surface-contact> */
(function(){
var D = SFA.LX8;
/* refonte du 01/01/2027, style « page de manuel » : un cube au trait qu'on coupe en k³ morceaux ; en vert foncé, les faces créées ; puis la course de digestion (chaque face recule à la même vitesse) */
var M = D.M, H = 620, C6 = 0.8660254;
SFA.sim({
  id:"b3-c03-surface-contact", ch:"c03", tag:"Animation · course de digestion",
  titre:"Mâcher, émulsionner : agrandir la surface pour les enzymes",
  resume:"Coupe un cube de pain de 1 cm en 27 morceaux : la surface passe de 6 à 18 cm² et la digestion va 3 fois plus vite.",
  but:"Glisse le point orange le long de l'arête pour couper l'aliment de plus en plus petit : les faces créées par la coupe sont en vert, et l'équation compte la surface. Lance ensuite la digestion et compare avec l'aliment entier.",
  aRetenir:"Les enzymes n'agissent qu'à la surface des aliments. Si l'on divise l'arête d'un cube par k, le volume total ne change pas mais la surface totale est multipliée par k. La mastication (aliments solides) et la bile (graisses, émulsion) augmentent donc fortement la vitesse de la digestion chimique.",
  piege:"Mâcher ne digère pas chimiquement : c'est de la digestion mécanique, qui prépare la digestion chimique. Et la bile n'est pas une enzyme : elle émulsionne les graisses, ce sont les lipases qui les digèrent. Modèle simplifié : toutes les faces sont attaquées à la même vitesse.",
  build:function(k, S){
    var c = k.canvas(H, {studio:true}), V = D.view(c, H), tick = D.clock(), TF = 26.6, DT = 0.4, fz = 0, T0 = 0, G = {}, drag = null, wake = 5;
    var obj = k.seg("Aliment", [["c", "Cube de pain (mastication)"], ["h", "Goutte d'huile (bile)"]], "c", stop), kc = k.slider("Division de l'arête (ou du diamètre) par", 1, 50, 1, 1, "", stop), sp = k.toggle("Écarter les morceaux", true, stop);
    k.button("Lancer la digestion", function(){ stop(); race = 0; }, true);
    var demo = D.demo(k, function(){ obj.set("c"); sp.set(true); drive(0); }), ro = k.readouts(["Nombre de morceaux", "Surface totale", "Vitesse au départ", "Durée de la digestion"]), nt = D.note(k);
    var n = 1, e = 0, q = 0, race = -1, cut = 0, cm = 2, vis = 1, enz = 0, DR = 7.5;      /* k, écartement, mise en page (0 grand dessin, 1 course), temps de la course (1 = fin de l'aliment entier), trait de coupe */
    function stop(){ demo.stop(); n = Math.round(+kc.value); race = -1; cut = 0; vis = 1; wake = 2; }
    /* ---- démo : tout l'état vient du temps ---- */
    function drive(t){ t -= DT; fz = D.ease(D.u(t, 21.5, 22.4)); n = t < 4.5 ? 1 : t < 7.9 ? 2 : t < 8.8 ? 1 : 3; cm = t < 7 ? 2 : 3; cut = t < 4.5 ? D.u(t, 3.5, 4.4) : t > 7.9 && t < 8.8 ? D.u(t, 7.95, 8.7) : 0;
      e = t < 7.9 ? D.ease(D.u(t, 4.5, 5.4)) * (1 - D.ease(D.u(t, 7.2, 7.85))) : D.ease(D.u(t, 8.8, 9.7)); q = D.ease(D.u(t, 12.6, 13.6)); race = t < 13.9 ? -1 : Math.min(1.02, (t - 13.9) / DR);
      enz = t < 13 ? Math.min(D.u(t, -0.35, 1), 1 - D.u(t, 2.9, 3.4)) : D.u(t, 13.2, 14); vis = Math.min(1, D.u(t, -0.6, -0.4), 1 - D.u(t, 25.8, 26.2)); kc.set(n); }
    var TI = [[-1, "Pourquoi faut-il mâcher ?"],
      [2.7, [["Entier : "], ["6 cm^{2}", "VE"], [" de surface"]]],
      [4.7, [["En 8 morceaux : "], ["12 cm^{2}", "VE"]], "en vert, les faces créées par la coupe"],
      [7.2, "On coupe plus petit"],
      [9, [["En 27 morceaux : "], ["18 cm^{2}", "VE"]], "autant de pain, 3 fois plus de surface"],
      [12.6, "Qui est digéré le premier ?"],
      [16.5, [["Coupé en 27 : "], ["3 fois plus vite", "RO"]], "surface × 3, donc durée ÷ 3"]];
    /* ---- gestes : le point orange glisse le long de l'arête ---- */
    c.cv.style.touchAction = "pan-y"; c.pointer(function(type, z){ var p = V.pt(z), h = G.h, on = h && Math.hypot(p.x - h[0], p.y - h[1]) < 30, s = p.x * C6 + p.y * 0.5; wake = 3;
      if (type === "move"){ c.cv.style.cursor = on ? "grab" : "default"; return; } if (type === "down" && on){ stop(); drag = {s:s, l:1 / n}; }
      if (type === "drag" && drag){ var l = drag.l + (s - drag.s) / G.E; n = D.clamp(Math.round(1 / Math.max(l, 0.09)), 1, 10); kc.set(n); } if (type === "up") drag = null; });
    /* ---- dessin au trait : k³ cubes ou gouttes ; (cx, cy) centre, E arête fermée, ec écartement, f part restante de chaque arête ---- */
    function bloc(ctx, cx, cy, E, m, ec, f, rond){ var cs = E / m, pas = cs * (1 + 0.36 * ec), tot = pas * (m - 1) + cs, o = -tot / 2, plein = m > 8, mm = plein ? 1 : m, al = 1;
      if (rond && m > 20){ m = 20; cs = E / m; pas = cs; o = -E / 2; plein = false; mm = m; } else if (rond) { mm = m; plein = false; } if (rond && m > 8){ pas = cs; o = -E / 2; ec = 0; }
      if (plein){ cs = E; o = -E / 2; pas = E; al = f < 1 ? f * f * f : 1; }
      var g = function(j){ return M.pale(ctx, "VE", j).slice(1); }, nu = D.dk(ctx), ct = function(h){ return nu ? D.shade(h, -0.42) : h; }, O = [ct("#dba45c"), ct("#f6e2b6"), ct("#ecd09a")], HU = ct("#f7dc7a"), N = [g(0.60), g(0.52), g(0.44)], ink = M.col(ctx, "EN"), lw = D.clamp(cs * f * 0.035, 0.7, 1.7), d = plein ? 0 : cs * (1 - f) / 2, a = plein ? cs : cs * f, serre = ec < 0.02 && f > 0.97; if (a < 0.6) return;
      function P(u, v, w){ return [cx + (u - v) * C6, cy + (u + v) * 0.5 - w]; } function face(L, col){ ctx.beginPath(); L.forEach(function(z, i){ ctx[i ? "lineTo" : "moveTo"](z[0], z[1]); }); ctx.closePath(); ctx.fillStyle = col; ctx.fill(); ctx.stroke(); }
      /* face de pain : mie et ses trous, ou croûte sur le dessus */
      function mie(p, pu, pv, col, gr, tr){ face([p, pu, [pu[0] + pv[0] - p[0], pu[1] + pv[1] - p[1]], pv], col); var q = a > 90 ? 15 : a > 45 ? 7 : a > 20 ? 4 : 0, i, x, y, r; if (!q) return; ctx.save(); ctx.transform(pu[0] - p[0], pu[1] - p[1], pv[0] - p[0], pv[1] - p[1], p[0], p[1]); ctx.fillStyle = tr; for (i = 1; i <= q; i++){ x = (i * 0.618 + gr * 0.37) % 1; y = (i * 0.3819 * 1.37 + gr * 0.21) % 1; r = (0.016 + 0.022 * ((i * 0.733 + gr * 0.5) % 1)) * (a > 90 ? 1 : 1.5); ctx.beginPath(); ctx.ellipse(0.09 + 0.82 * x, 0.09 + 0.82 * y, r * 1.5, r, i * 1.1, 0, 6.2832); ctx.fill(); } ctx.restore(); }
      D.raw(ctx, function(){ ctx.save(); ctx.globalAlpha *= al; ctx.strokeStyle = ink; ctx.lineWidth = lw; ctx.lineJoin = "round"; for (var s = 0; s <= 3 * (mm - 1); s++) for (var i = Math.max(0, s - 2 * (mm - 1)); i <= Math.min(mm - 1, s); i++) for (var j = Math.max(0, s - i - mm + 1); j <= Math.min(mm - 1, s - i); j++){ var l = s - i - j, xi = i === mm - 1, xj = j === mm - 1, xl = l === mm - 1; if (serre && !xi && !xj && !xl) continue;
          var u = o + i * pas + d, v = o + j * pas + d, w = o + l * pas + d;
          if (rond){ var z = P(u + a / 2, v + a / 2, w + a / 2), r = a / 2 * 1.2247; ctx.beginPath(); ctx.arc(z[0], z[1], r, 0, 6.2832); ctx.fillStyle = HU; ctx.fill(); ctx.strokeStyle = M.col(ctx, "VE"); ctx.stroke(); if (r > 7){ ctx.save(); ctx.beginPath(); ctx.arc(z[0], z[1], r * 0.74, -2.75, -1.95); ctx.strokeStyle = M.col(ctx, "FD"); ctx.lineWidth = Math.max(1.6, r * 0.09); ctx.lineCap = "round"; ctx.stroke(); ctx.restore(); } }
          else { var gr = i * 5 + j * 3 + l * 7; if (xl) mie(P(u, v, w + a), P(u + a, v, w + a), P(u, v + a, w + a), O[0], gr, ct("#b9793a")); else face([P(u, v, w + a), P(u + a, v, w + a), P(u + a, v + a, w + a), P(u, v + a, w + a)], N[0]); if (xj) mie(P(u, v + a, w + a), P(u + a, v + a, w + a), P(u, v + a, w), O[1], gr + 1, ct("#d9b577")); else face([P(u, v + a, w + a), P(u + a, v + a, w + a), P(u + a, v + a, w), P(u, v + a, w)], N[1]); if (xi) mie(P(u + a, v + a, w + a), P(u + a, v, w + a), P(u + a, v + a, w), O[2], gr + 2, ct("#cda362")); else face([P(u + a, v, w + a), P(u + a, v + a, w + a), P(u + a, v + a, w), P(u + a, v, w)], N[2]); } }
        if (plein){ ctx.lineWidth = 0.6; ctx.globalAlpha *= 0.75; ctx.beginPath(); for (i = 1; i < m; i++){ var y = -E / 2 + E * i / m, h = E / 2; [[P(y, -h, h), P(y, h, h)], [P(-h, y, h), P(h, y, h)], [P(y, h, h), P(y, h, -h)], [P(-h, h, y), P(h, h, y)], [P(h, y, h), P(h, y, -h)], [P(h, -h, y), P(h, h, y)]].forEach(function(z){ ctx.moveTo(z[0][0], z[0][1]); ctx.lineTo(z[1][0], z[1][1]); }); } ctx.stroke(); }
        ctx.restore(); });
      return {P:P, o:o, cs:cs, pas:pas, a:a, d:d, tot:plein ? E : tot}; }
    /* contour de l'aliment de départ, en tirets */
    function fant(ctx, cx, cy, E, rond){ var L = [], i; if (rond) for (i = 0; i <= 40; i++) L.push([cx + E * 0.612 * Math.cos(i * 0.15708), cy + E * 0.612 * Math.sin(i * 0.15708)]); else L = [[0, -E], [C6 * E, -E / 2], [C6 * E, E / 2], [0, E], [-C6 * E, E / 2], [-C6 * E, -E / 2], [0, -E]].map(function(z){ return [cx + z[0], cy + z[1]]; }); M.line(ctx, L, M.pale(ctx, "GR", 0.35), 1.2, [4, 4]); }
    /* traits de coupe qui avancent sur les trois faces visibles */
    function couteau(ctx, cx, cy, E, m, u){ var h = E / 2, P = function(a, b, w){ return [cx + (a - b) * C6, cy + (a + b) * 0.5 - w]; }; for (var i = 1; i < m; i++){ var y = -h + E * i / m, f = -h + E * u; [[P(y, -h, h), P(y, f, h)], [P(-h, y, h), P(f, y, h)], [P(y, h, h), P(y, h, -f)], [P(-h, h, y), P(f, h, y)], [P(h, y, h), P(h, y, -f)], [P(h, h, y), P(h, -f, y)]].forEach(function(L){ M.line(ctx, L, "RO", 2.2); }); } }
    /* enzymes posées sur les faces visibles : ronds entaillés, l'entaille (site actif) contre l'aliment ; ar = arrivée [0 ; 1] */
    function enzymes(ctx, B, m, nb, ar, rond, r){ if (ar <= 0 || !B || B.a < 1.5) return; D.raw(ctx, function(){ ctx.save(); ctx.lineWidth = 1.5; ctx.strokeStyle = M.col(ctx, "EN"); ctx.fillStyle = M.col(ctx, "FD"); ctx.lineJoin = "round"; var mm = B.pas ? Math.round((B.tot - B.cs) / B.pas) + 1 : 1;
      for (var i = 0; i < nb; i++){ var s = i % 3, x = (i * 0.618 + 0.21) % 1, y = (i * 0.3247 * 1.7 + 0.43) % 1, ce = Math.floor(i / 3), pq = mm < 4 ? 1 : mm % 2 ? 2 : 3, i0 = ce * pq % mm, j0 = (Math.floor(ce / mm) * (mm < 4 ? 1 : pq) + (mm < 4 ? 0 : ce)) % mm, es = mm === 1 ? 0.72 : ce >= mm * mm || mm === 2 ? 0.6 : 0.24, fx = 0.5 + es * (x - 0.5), fy = 0.5 + es * (y - 0.5), g = function(t, f){ return B.o + t * B.pas + B.d + B.a * f; }, N = [[0, -1], [-C6, 0.5], [C6, 0.5]][s], p, u = D.ease(D.clamp(ar * 1.5 - (i * 0.37 % 1) * 0.5, 0, 1)), bo = 1.3 * Math.sin(T0 * 7 + i * 2), top = mm - 1;
        if (rond){ var cc = s === 0 ? B.P(g(i0, 0.5), g(j0, 0.5), g(top, 0.5)) : s === 1 ? B.P(g(i0, 0.5), g(top, 0.5), g(j0, 0.5)) : B.P(g(top, 0.5), g(i0, 0.5), g(j0, 0.5)), an = mm === 1 ? i * 6.2832 / nb + 0.3 : Math.atan2(N[1], N[0]) + (fx - 0.5) * 1.9, R = B.a / 2 * 1.2247; N = [Math.cos(an), Math.sin(an)]; p = [cc[0] + N[0] * R, cc[1] + N[1] * R]; }
        else p = s === 0 ? B.P(g(i0, fx), g(j0, fy), g(top, 1)) : s === 1 ? B.P(g(i0, fx), g(top, 1), g(j0, fy)) : B.P(g(top, 1), g(i0, fx), g(j0, fy));
        var dd = r * 0.55 + bo + (1 - u) * 70, ex = p[0] + N[0] * dd, ey = p[1] + N[1] * dd, b = Math.atan2(-N[1], -N[0]); ctx.globalAlpha = vis * u * D.u(B.a, 4, 15); ctx.beginPath(); ctx.arc(ex, ey, r, b + 0.62, b + 5.66); ctx.arc(ex + Math.cos(b) * r * 0.92, ey + Math.sin(b) * r * 0.92, r * 0.58, b - 1.75, b + 1.75, true); ctx.closePath(); ctx.fill(); ctx.stroke(); if (i === 0) G.ez = [ex, ey, u]; } ctx.restore(); }); }
    function nbm(v){ return D.fx(v * v * v, 0); }
    function render(){ var ctx = c.ctx, W = V.begin(), on = demo.on, t = demo.t - DT, h = D.titre(t, TI), mob = W < 420, rond = obj.value === "h", cours = race >= 0, fini = cours && race * n >= 1, sf = rond ? Math.PI * n : 6 * n, st = rond ? D.fx(sf, sf < 100 ? 2 : 1) : D.fx(sf, 0), nom = rond ? "goutte" : "morceau", noms = rond ? "gouttes" : "morceaux";
      M.page(ctx, W, H);
      if (on) M.head(ctx, W, h[1], h[2], D.u(t, h[0], h[0] + 0.3) * (1 - D.u(t, 25.9, 26.2)));
      else if (cours) M.head(ctx, W, n === 1 ? "Coupe d'abord l'aliment" : !fini ? "Qui est digéré le premier ?" : [["Divisé en " + nbm(n) + " : "], [n + " fois plus vite", "RO"]], n === 1 ? ["avec un seul " + nom + ", il n'y a pas d'avance"] : !fini ? [rond ? "les lipases rongent toutes les gouttes à la même vitesse" : "les enzymes rongent toutes les faces à la même vitesse", "la surface est rongée partout à la même vitesse"] : race < 1 ? [(rond ? "la goutte entière" : "l'aliment entier") + " est loin d'être fini" + (rond ? "e" : "")] : ["surface × " + n + ", durée ÷ " + n]);
      else M.head(ctx, W, [[n === 1 ? (rond ? "Une seule goutte : " : "Un seul morceau : ") : nbm(n) + " " + noms + " : "], [st + " cm^{2}", "VE"]], n === 1 ? ["peu de surface : les enzymes ont peu de prise"] : ["le même volume, mais " + n + " fois plus de surface", "même volume, surface × " + n]);
      ctx.save(); ctx.globalAlpha *= vis;
      /* l'équation : nombre de morceaux × surface d'un morceau */
      var fr = n === 1 ? ["1^{2}", "OR"] : {p:[{f:["1", String(n)], c:"OR"}], e:"2", c:"OR"}; M.eq(ctx, [["*S*", "VE"], " = ", [nbm(n), "BL"], rond ? " × π × " : " × 6 × ", fr, rond ? " ≈ " : " = ", [st + " cm^{2}", "VE"]], W / 2, 118, {s:mob ? 32 : 38, mx:W - 36});
      /* grand dessin, ou deux dessins côte à côte pendant la course */
      var Eb = Math.min((W - 48) / 2.36, 148), Ep = Math.min(W * 0.165, 68), E = D.lerp(Eb, Ep, q), X = D.lerp(W / 2, W * 0.73, q), Y = D.lerp(362, 246, q), f = cours ? D.clamp(1 - race * n, 0, 1) : 1, f1 = cours ? D.clamp(1 - race, 0, 1) : 1, B;
      if (f > 0 && q <= 0.02) B = bloc(ctx, X, Y, E, n, e, f, rond); if (cut > 0) couteau(ctx, X, Y, E, cm, cut); if (on && t < 3.5 && !rond){ ctx.save(); ctx.globalAlpha *= 1 - D.u(t, 3, 3.5); M.T(ctx, "pain", X + E * 0.62, Y + E * 0.9, {s:20, st:"i", a:"center"}); ctx.restore(); } G.ez = null; var nb = Math.min(9 * n, 72);
      if (q < 0.5 && on){ enzymes(ctx, B, 1, 12, enz, rond, mob ? 8 : 10); if (G.ez && enz > 0.6) M.T(ctx, "enzymes", X, Y - E - (mob ? 30 : 34), {s:17, st:"i", a:"center"}); }
      if (q > 0.02){ ctx.save(); ctx.globalAlpha *= q; var X1 = W * 0.27, B1, yc = D.lerp(346, 192, fz), v0 = 1 - fz, dig = function(x, col){ if (v0 > 0.02){ ctx.save(); ctx.globalAlpha *= v0; M.T(ctx, "digéré", x, Y, {s:19, st:"i", c:col, a:"center"}); ctx.restore(); } }; if (v0 > 0.02){ ctx.save(); ctx.globalAlpha *= v0; fant(ctx, X1, Y, E, rond); fant(ctx, X, Y, E, rond); ctx.restore(); } if (f1 > 0) B1 = bloc(ctx, X1, Y, E, 1, 0, f1, rond); if (f > 0) B = bloc(ctx, X, Y, E, n, e, f, rond); ctx.restore(); var ae = on ? enz : D.u(race, 0, 0.06) * q; if (f > 0 && B) enzymes(ctx, B, n, nb, ae, rond, mob ? 4.5 : 5.5); if (f1 > 0) enzymes(ctx, B1, 1, 9, ae, rond, mob ? 4.5 : 5.5);
        ctx.save(); ctx.globalAlpha *= q; M.T(ctx, (rond ? "1 goutte" : "1 morceau") + (fz > 0.9 ? " : *T*" : ""), X1, yc, {s:18, c:"GR", a:"center"}); M.T(ctx, nbm(n) + " " + (n > 1 ? noms : nom) + (fz > 0.9 ? " : *T*" + (n > 1 ? "/" + n : "") : ""), X, yc, {s:18, c:"BL", a:"center"}); if (f <= 0) dig(X, "RO"); if (f1 <= 0) dig(X1, "GR");
        /* ce qui reste à digérer, au cours du temps */
        var A = M.axes(ctx, {L:60, R:W - 34, T:D.lerp(388, 242, fz), B:544, x0:0, x1:1.1, y0:0, y1:1.12, quad:true, xt:n === 1 ? [[1, "*T*"]] : (W - 94) / 1.1 * (1 - 1 / n) < 36 ? [[1, "*T*"]] : [[1 / n, "*T*/" + n], [1, "*T*"]], yt:[[0.5, "50 %"], [1, "100 %"]], nx:"*durée*", ny:"*reste à digérer*"}), te = Math.max(0, race), g = function(a){ return function(x){ return Math.pow(D.clamp(1 - a * x, 0, 1), 3); }; };
        if (cours){ var z1 = Math.min(1, te), zn = Math.min(1 / n, te); M.courbe(ctx, g(1), A, 0, z1, "GR", 2.6); M.courbe(ctx, g(n), A, 0, zn, "BL", 3.2); if (n > 1 && te * n >= 1) M.pt(ctx, A.X(1 / n), A.Y(0), "RO", 6); M.pt(ctx, A.X(z1), A.Y(g(1)(z1)), "GR", 5); if (te * n < 1) M.pt(ctx, A.X(zn), A.Y(g(n)(zn)), "BL", 5.5); if (te >= 1 && n > 1 && n < 20) M.cote(ctx, A.X(1 / n) + 6, A.Y(0.24), A.X(1) - 4, A.Y(0.24), "*en avance*", "RO", 16); }
        ctx.restore(); }
      /* cote de l'arête d'un morceau, avec la poignée */
      G.h = null; G.E = E; var ac = (1 - D.u(q, 0, 0.4)) * (cut > 0 ? 0.25 : 1); if (B && ac > 0.02){ var cs = E / n, tt = n > 8 ? E : B.tot, dr = rond ? E * 0.10 : 0, a0 = B.P(-tt / 2, tt / 2, -tt / 2), nx = -0.5 * (18 + dr), ny = C6 * (18 + dr), p0 = [a0[0] + nx, a0[1] + ny], p1 = [p0[0] + cs * C6, p0[1] + cs * 0.5], tx = (n === 1 ? "1 cm" : "1/" + n + " cm"); ctx.save(); ctx.globalAlpha *= ac;
        if (cs > 16){ M.fl(ctx, (p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2, p0[0], p0[1], "OR", 1.6, 8); M.fl(ctx, (p0[0] + p1[0]) / 2, (p0[1] + p1[1]) / 2, p1[0], p1[1], "OR", 1.6, 8); } else M.line(ctx, [p0, p1], "OR", 2.4); M.T(ctx, tx, Math.max(Math.min((p0[0] + p1[0]) / 2 - 12, p1[0] - 20), 15 + M.w(ctx, tx, 20)), (p0[1] + p1[1]) / 2 + (cs < 100 ? 32 : 21), {s:20, c:"OR", a:"right"});
        if (!on){ M.poi(ctx, p1[0], p1[1], "OR", 8, drag ? null : T0); G.h = p1; } ctx.restore(); }
      ctx.restore();
      M.leg(ctx, W, H - 24, [[rond ? "nombre de gouttes" : "nombre de morceaux", "BL"], [rond ? "diamètre" : "arête", "OR"], ["surface", "VE"]], mob ? 14.5 : 16); V.end();
      ro.set(0, nbm(n)); ro.set(1, st + " cm²"); ro.set(2, "× " + n); ro.set(3, n === 1 ? "*T*".replace(/\*/g, "") + " (référence)" : "T ÷ " + n);
      nt(n >= 30 ? "Morceaux de " + D.fx(10 / n, 2) + " mm : impossible à obtenir en mâchant." + (rond ? " Pour les graisses, la bile fait des gouttes bien plus fines encore (émulsion)." : " La digestion mécanique continue dans l'estomac, qui brasse les aliments.") : n === 1 ? (rond ? "Une goutte de 1 cm de diamètre : S = π × 1² ≈ 3,14 cm²." : "Un cube de 1 cm d'arête : S = 6 × 1² = 6 cm². T est la durée pour le digérer entièrement.") : rond ? D.fx(n * n * n, 0) + " gouttes de 1/" + n + " cm : même volume, surface × " + n + ". La bile divise les graisses, les lipases les digèrent." + (n > 20 ? " (Dessin : 20 gouttes par côté au plus.)" : "") : "Volume : " + D.fx(n * n * n, 0) + " × (1/" + n + ")³ = 1 cm³, inchangé. Surface : × " + n + ".", n >= 30 && !rond ? "warn" : ""); }
    k.draw(function(){ if (!demo.on) n = drag ? n : Math.round(+kc.value); wake = 3; render(); });
    k.loop(function(){ var dt = tick(); T0 += dt; if (demo.on){ demo.t += dt; if (demo.t > TF) demo.t = 0; drive(demo.t); render(); return; }
      var e1 = race >= 0 ? 0.85 : sp.value && n > 1 && n <= 8 && !drag ? 1 : 0, q1 = race >= 0 ? 1 : 0, r = Math.min(1, dt * 7), z1 = race >= 1 ? 1 : 0, bf = Math.abs(z1 - fz) > 0.002; fz = race < 0 ? 0 : bf ? D.lerp(fz, z1, r) : z1; var bouge = bf || Math.abs(e1 - e) > 0.002 || Math.abs(q1 - q) > 0.002; e = bouge ? D.lerp(e, e1, r) : e1; q = bouge ? D.lerp(q, q1, r) : q1;
      if (race >= 0 && race < 1.02 && q > 0.97){ race += dt / DR; bouge = true; if (race >= 1.02) race = 1.02; } wake -= dt; if (bouge || race >= 0 && race < 1.02 || race < 0 || drag || wake > 0) render(); }).play(); drive(0);
  }
});
})();
/* </v8 b3-c03-surface-contact> */

})();
